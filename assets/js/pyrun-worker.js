/* ==========================================================================
   Python 실행기의 작업자(Web Worker). pyrun.js가 실행 버튼을 처음 눌렀을 때 만든다.
   받는 말:  { id, code, file, packages: ["numpy", …] }
   하는 말:  { id, type: "stage", stage: "python" | "packages" | "run", names }
             { id, type: "out" | "err", text }        표준 출력 · 표준 오류 (조금씩 나누어 보낸다)
             { id, type: "done", ms, error }          error: null | { name, line, text }
             { id, type: "fail", stage, names, text } Python이나 패키지를 받지 못했다. 이 작업자는 버린다
   Pyodide 314부터는 모듈 작업자에서만 돈다 (new Worker(…, { type: "module" })).
   ========================================================================== */
const VERSION = "314.0.8";   // Python 3.14.2 · numpy 2.4.6 · scipy 1.18.0 · sympy 1.14.0 · mpmath 1.4.1. 올릴 때 pyrun.js의 SIZE도 다시 잰다
const CDN = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`;
const MAX_OUT = 100000;      // 한 번 실행에서 보내는 글자 수의 위쪽 한계 (끝없는 print가 페이지를 멈추지 않게)

// 상자마다 새 __main__에서 돌린다. 이름 공간 밖에 남는 설정(mpmath의 자릿수, numpy의 출력 꼴)도 처음으로 되돌린다
const RUNNER = `
import gc, json, linecache, sys, traceback, types
_np = {}

def reset():
    m = sys.modules.get("mpmath")
    if m:
        m.mp.prec, m.mp.pretty, m.mp.trap_complex = 53, False, False
        m.iv.prec = 53
    n = sys.modules.get("numpy")
    if n:
        if not _np:
            _np.update(show=n.get_printoptions(), err=n.geterr())
        n.set_printoptions(**_np["show"])
        n.seterr(**_np["err"])

def run(code, file):
    reset()
    main, old = types.ModuleType("__main__"), sys.modules["__main__"]
    sys.modules["__main__"] = main
    linecache.cache[file] = (len(code), None, code.splitlines(True), file)
    err = None
    try:
        exec(compile(code, file, "exec"), main.__dict__)
    except SystemExit:
        pass
    except BaseException as e:
        tb = e.__traceback__.tb_next        # 이 함수의 줄은 뺀다
        at = [f.lineno for f in traceback.extract_tb(tb) if f.filename == file]
        line = at[-1] if at else getattr(e, "lineno", None)
        err = {"name": type(e).__name__, "line": line,
               "text": "".join(traceback.format_exception(type(e), e, tb))}
        e.__traceback__ = tb = None
    finally:
        sys.stdout.flush()
        sys.stderr.flush()
        sys.modules["__main__"] = old
        linecache.cache.pop(file, None)
    main.__dict__.clear()
    gc.collect()
    return json.dumps(err)
`;

let py = null, runCode = null, job = 0;

/** 표준 출력(또는 오류)을 모았다가 0.05초마다 보낸다 */
function pipe(type) {
  let dec, buf, sent, last;
  const flush = () => { if (buf) postMessage({ id: job, type, text: buf }); buf = ""; last = performance.now(); };
  const add = (s) => {
    if (!s || sent > MAX_OUT) return;
    sent += s.length;
    buf += sent > MAX_OUT ? s.slice(0, s.length - (sent - MAX_OUT)) + "\n… (출력이 너무 길어 여기서 줄였습니다)\n" : s;
    if (performance.now() - last > 50) flush();
  };
  const reset = () => { dec = new TextDecoder(); buf = ""; sent = 0; last = 0; };
  reset();
  return { flush, reset, stream: { isatty: true, write: (bytes) => { add(dec.decode(bytes, { stream: true })); return bytes.length; } } };
}
const out = pipe("out"), err = pipe("err");

async function load() {
  const { loadPyodide } = await import(CDN + "pyodide.mjs");
  py = await loadPyodide({ indexURL: CDN });
  py.setStdout(out.stream);
  py.setStderr(err.stream);
  const ns = py.toPy({});
  py.runPython(RUNNER, { globals: ns });
  runCode = ns.get("run");
}

async function handle({ id, code, file, packages }) {
  job = id;
  let stage = "python", names = [];
  const say = (s) => { stage = s; postMessage({ id, type: "stage", stage, names }); };
  try {
    if (!py) { say("python"); await load(); }
    names = packages.filter((p) => !py.loadedPackages[p]);
    if (names.length) {
      say("packages");
      await py.loadPackage(names, { messageCallback() {}, errorCallback() {} });
      // loadPackage는 받지 못한 패키지가 있어도 오류를 던지지 않을 수 있다
      names = names.filter((p) => !py.loadedPackages[p]);
      if (names.length) throw new Error("not loaded: " + names.join(", "));
    }
    say("run");
    out.reset(); err.reset();
    const t = performance.now();
    const error = JSON.parse(runCode(code, file));
    const ms = performance.now() - t;
    out.flush(); err.flush();
    postMessage({ id, type: "done", ms, error });
  } catch (e) {
    out.flush(); err.flush();
    postMessage({ id, type: "fail", stage, names, text: String((e && e.message) || e) });
  }
}

let chain = Promise.resolve();
onmessage = (e) => { chain = chain.then(() => handle(e.data)); };
