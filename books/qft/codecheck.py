"""장의 코드 상자와 풀이 코드를 꺼내 돌리고, 바로 뒤의 pre.code-out과 줄 단위로 견준다.
쓰는 법: python books/qft/codecheck.py books/qft/chapters/ch01.html ..."""
import concurrent.futures as cf
import html
import re
import subprocess
import sys
import tempfile
import time

PAT = re.compile(r'<pre><code class="language-python">(.*?)</code></pre>'
                 r'(?:(?:(?!<pre).)*?<pre class="code-out">(?:<code>)?(.*?)(?:</code>)?</pre>)?',
                 re.S)


def strip_tags(s):
    return html.unescape(re.sub(r'</?[a-zA-Z][^>]*>', '', s))


def run(job):
    name, code, want = job
    t = time.time()
    r = subprocess.run([sys.executable, '-c', html.unescape(code)], capture_output=True,
                       text=True, cwd=tempfile.gettempdir(), timeout=120)
    dt = time.time() - t
    if r.returncode:
        return f'실패 {name} {r.stderr[-400:]}'
    if want is None:
        return f'출력 상자 없음 {name} {dt:.1f}s'
    a, b = r.stdout.rstrip('\n').split('\n'), strip_tags(want).strip('\n').split('\n')
    for i in range(max(len(a), len(b))):
        x, y = (v[i] if i < len(v) else None for v in (a, b))
        if x != y:
            return f'다름 {name} {i + 1}번째 줄\n  실제 {x!r}\n  본문 {y!r}'
    return f'같음 {name} {dt:.1f}s'


if __name__ == '__main__':
    jobs = []
    for f in sys.argv[1:]:
        for k, m in enumerate(PAT.finditer(open(f, encoding='utf-8').read()), 1):
            jobs.append((f'{f.split("/")[-1]} #{k}', m[1], m[2]))
    with cf.ThreadPoolExecutor(3) as ex:
        print('\n'.join(ex.map(run, jobs)))
