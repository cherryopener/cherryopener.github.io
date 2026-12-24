/* ==========================================================================
   코드 상자의 실행 버튼 — <div class="box code" data-run="python|local" data-packages="numpy sympy">
   - data-run="python": [실행] [중지]와 실행 결과. 기대 출력(pre.code-out) 아래에 붙이고, 둘을 비교한다
   - data-run="local":  [.py 받기]. 상자의 코드로 그 자리에서 파일을 만든다
   book.js가 이런 상자가 있는 페이지에서만 이 파일을 불러온다. 장 HTML은 고치지 않는다.
   Python(Pyodide)은 실행 버튼을 처음 눌렀을 때 pyrun-worker.js가 CDN에서 받는다.
   작업자(Worker)는 한 페이지에 하나다. 여러 상자를 누르면 차례로 돌리고, 중지하면 작업자를 버린다.
   ========================================================================== */
(function () {
  "use strict";
  // 받는 크기(MB, 압축된 전송량). pyrun-worker.js의 VERSION을 바꾸면 다시 잰다
  const SIZE = { python: 6.2, numpy: 2.9, scipy: 13.9, sympy: 4.1, mpmath: 0.4 };
  const NEEDS = { scipy: ["numpy"], sympy: ["mpmath"] };
  const WORKER = new URL("pyrun-worker.js", document.currentScript.src).href;

  const boxes = [];            // 실행할 수 있는 상자들
  const got = new Set();       // 이 페이지에서 이미 받은 것 ("python", "numpy", …)
  const queue = [];            // 기다리는 실행
  let worker = null, now = null, lastId = 0;

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const button = (text, label, onClick) => { const b = el("button", "pyrun-btn", text); b.type = "button"; b.setAttribute("aria-label", label); b.addEventListener("click", onClick); return b; };
  const codeOf = (box) => { const c = box.querySelector("pre:not(.code-out) code"); return c ? c.textContent.replace(/\s*$/, "\n") : ""; };
  const fileOf = (box) => (box.id || "code").replace(/[^A-Za-z0-9]+/g, "_") + ".py";
  const trimEnd = (s) => s.replace(/(\r?\n[ \t]*)+$/, "");   // 끝의 빈 줄 차이는 무시한다

  /* ------------------------------------------------------------ 작업자와 차례 */
  function drop() { if (worker) worker.terminate(); worker = null; }

  function next() {
    if (now || !queue.length) return;
    now = queue.shift();
    now.say("준비하는 중…");
    try {
      if (!worker) {
        worker = new Worker(WORKER, { type: "module" });
        worker.onmessage = (e) => { if (now && e.data.id === now.id) now.on(e.data); };
        // 작업자 파일을 못 불러왔거나 작업자가 통째로 멈춘 경우
        worker.onerror = (e) => { e.preventDefault(); drop(); if (now) now.on({ type: "fail", stage: "worker" }); };
      }
      worker.postMessage({ id: now.id, code: now.code, file: now.file, packages: now.packages });
    } catch (e) { drop(); now.on({ type: "fail", stage: "worker" }); }
  }
  function finish() { now = null; next(); }

  /* ------------------------------------------------------------ 상자 하나 */
  function runnable(box) {
    const name = (box.querySelector(".box-n") || {}).textContent || "코드";
    const asked = (box.dataset.packages || "").split(/[\s,]+/).filter(Boolean);
    const packages = asked.filter((p) => p !== "python" && SIZE[p]), unknown = asked.filter((p) => !packages.includes(p));
    const all = [...new Set(["python", ...packages, ...packages.flatMap((p) => NEEDS[p] || [])])];
    const expected = box.querySelector("pre.code-out");
    let job = null;

    const bar = el("div", "pyrun-bar"), status = el("span", "pyrun-status"), size = el("span", "pyrun-size");
    const run = button("실행", `${name} 실행`, start), stop = button("중지", `${name} 중지`, cancel);
    stop.hidden = true;
    status.setAttribute("role", "status");   // aria-live="polite"
    bar.append(run, stop, status, size);
    const result = el("div", "pyrun-result");
    result.hidden = true;
    (expected || box.querySelector("pre:last-of-type") || box.lastElementChild).after(bar, result);

    const say = (text, kind) => { status.textContent = text; status.className = "pyrun-status" + (kind ? " " + kind : ""); };
    const busy = (on) => {
      if (!on && document.activeElement === stop) run.focus();
      stop.hidden = !on;
      run.setAttribute("aria-disabled", on);   // disabled로 두면 키보드 초점을 잃는다
    };
    const pane = (cls, label) => {
      const p = el("pre", cls), c = el("code");
      p.tabIndex = 0; p.setAttribute("role", "region"); p.setAttribute("aria-label", `${name} ${label}`);
      p.append(c); result.append(p); result.hidden = false;
      return c;
    };

    function start() {
      if (job) return;
      result.textContent = ""; result.hidden = true;
      let out = "", err = "", outEl = null, errEl = null;
      const showErr = (s) => { err += s; errEl = errEl || pane("run-err", "오류 메시지"); errEl.textContent = err; };
      const end = (text, kind) => { say(text, kind); job = null; busy(false); };
      const handlers = {
        stage(m) {
          if (m.stage !== "python") got.add("python");
          if (m.stage === "run") { all.forEach((p) => got.add(p)); boxes.forEach((b) => b.size()); }
          say({ python: "Python을 받는 중…", packages: `${m.names.join(", ")}를 받는 중…`, run: "실행 중…" }[m.stage]);
        },
        out(m) { out += m.text; outEl = outEl || pane("run-out", "실행 결과"); outEl.textContent = out; },
        err(m) { showErr(m.text); },
        done(m) {
          const sec = `${(m.ms / 1000).toFixed(m.ms < 9950 ? 1 : 0)}초`;
          if (m.error) {
            showErr(m.error.text);
            end(`${m.error.line ? `${m.error.line}번째 줄에서 ` : ""}오류가 났습니다: ${m.error.name} (${sec})`, "bad");
          } else if (!expected) end(`끝났습니다 (${sec})`);
          else {
            const a = trimEnd(out).split("\n"), b = trimEnd(expected.textContent).split("\n");
            const n = Math.max(a.length, b.length);
            let k = 0;
            while (k < n && a[k] === b[k]) k++;
            if (k === n) end(`기대 출력과 같습니다 (${sec})`, "ok");
            else end(`기대 출력과 다릅니다. ${k + 1}번째 줄부터 다릅니다 (${sec})`, "bad");
          }
          finish();
        },
        fail(m) {
          drop();
          if (m.stage === "worker") end(location.protocol === "file:"
            ? "파일로 연 페이지에서는 실행할 수 없습니다. 웹 주소로 열면 실행됩니다."
            : "실행기를 시작하지 못했습니다. 인터넷 연결을 확인하거나 최신 브라우저에서 다시 여십시오.", "bad");
          else if (m.stage === "run") { showErr(m.text || ""); end("Python이 멈췄습니다. 실행을 누르면 새로 시작합니다.", "bad"); }
          else end(`${m.stage === "packages" ? m.names.join(", ") : "Python"}를 받지 못했습니다. 인터넷 연결을 확인하고 다시 실행하십시오.`.replace("Python를", "Python을"), "bad");
          finish();
        },
      };
      job = { id: ++lastId, code: codeOf(box), file: fileOf(box), packages, say, on: (m) => handlers[m.type](m), end };
      busy(true);
      if (now) say("앞의 실행이 끝나기를 기다리는 중…");
      queue.push(job);
      next();
    }

    function cancel() {
      if (!job) return;
      const j = job, running = j === now;
      j.end("중지했습니다");
      if (running) { drop(); finish(); } else queue.splice(queue.indexOf(j), 1);
    }

    const self = {
      size() {
        const mb = all.filter((p) => !got.has(p)).reduce((s, p) => s + SIZE[p], 0);
        size.textContent = (mb ? `처음 한 번 약 ${Math.round(mb)} MB를 받습니다.` : "") + (unknown.length ? ` 쓸 수 없는 패키지는 건너뜁니다: ${unknown.join(", ")}` : "");
      },
    };
    self.size();
    boxes.push(self);
  }

  function downloadable(box) {
    const name = (box.querySelector(".box-n") || {}).textContent || "코드", file = fileOf(box);
    const bar = el("div", "pyrun-bar");
    bar.append(button(".py 받기", `${name}을 ${file} 파일로 받기`, () => {
      const a = el("a"), href = URL.createObjectURL(new Blob([codeOf(box)], { type: "text/x-python;charset=utf-8" }));
      a.href = href; a.download = file;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 10000);
    }), el("span", "pyrun-size", "오래 걸리는 계산이라 내 컴퓨터의 Python에서 돌립니다."));
    (box.querySelector("pre.code-out") || box.querySelector("pre") || box.lastElementChild).after(bar);
  }

  /** 상자 하나에 버튼을 붙인다. 이미 붙어 있으면 그대로 둔다 */
  function attach(box) {
    if (box.querySelector(".pyrun-bar")) return;
    if (box.dataset.run === "python") runnable(box);
    else if (box.dataset.run === "local") downloadable(box);
  }

  document.querySelectorAll(".box.code[data-run]").forEach(attach);
  window.PyRun = { attach };
})();
