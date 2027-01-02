# 『수리물리학 (학부)』 손 계산·코드 상자 보강 지침

2027-01-02에 사용자가 정했습니다. 이미 완성된 22개 장에 손 계산 상자(`box calc`)와 코드 상자(`box code`)를 **더합니다.** 장을 다시 쓰는 일이 아닙니다.

## 1. 지킬 것

- **기존 본문은 한 글자도 고치지 않습니다.** 새 상자와, 필요하면 상자 앞의 연결 문장 한두 개만 끼워 넣습니다. `git diff`에 지워진 줄이 없어야 합니다. 본문에서 틀린 곳을 찾으면 고치지 말고 보고합니다.
- **새 상자 안에는 번호 식(`.formula`에 `id`)을 두지 않습니다.** 다른 장과 다른 책이 이 책의 식 번호를 손으로 적어 두어서, 번호가 밀리면 모두 틀립니다. 식은 `<div class="formula">\[ … \]</div>`(id 없음)로 씁니다. 새 정의·정리·예제·연습문제·그림도 더하지 않습니다.
- 장마다 짝을 1~2개 둡니다(계산이 중심인 장은 2개). 코드 상자 수는 손 계산 상자 수를 넘지 않습니다.
- 마크업, 속성, 코드 규칙은 `books/math-phys-grad/GUIDE.md` **4-2절**을 그대로 따릅니다(그 절만 읽습니다). 형식의 본보기는 `books/math-phys-grad/chapters/ch14.html`의 `calc-optimal-truncation`과 바로 뒤 코드 상자입니다.
- 표기·관례·용어는 이 책의 `GUIDE.md` 5절을 따릅니다. 문체는 한다체입니다.
- **독자는 학부 2~3학년입니다.** 대학원 책보다 쉽게 씁니다.
  - 손 계산은 종이에 따라 쓸 수 있는 크기입니다. 중간 단계를 건너뛰지 않고, 숫자가 깔끔하게 떨어지는 경우를 고릅니다.
  - 코드는 40줄 안쪽을 목표로 합니다(상한 60줄). 파이썬을 처음 보는 독자를 위해 단계마다 한국어 주석을 답니다. 어려운 문법을 피합니다.
  - 코드는 손 계산 값을 `assert`로 확인하고, 그다음 **손으로는 못 푸는 경우**로 넓힙니다.
- 이 장의 기존 예제·연습문제와 같은 계산을 되풀이하지 않습니다. 기존 예제를 잇거나 숫자를 바꾼 작은 경우는 좋습니다.
- **넣을 자리는 글의 흐름을 보고 고릅니다.** 이 책은 파이썬을 생각하지 않고 쓴 글이라, 아무 데나 끼우면 흐름이 끊깁니다.
  - 이론이 한 번 매듭지어진 곳(정리와 예제가 끝나고 다음 소제목이나 다음 절이 시작되기 전)에 둡니다. 유도 중간, 정리와 증명 사이, 식과 그 식을 풀이하는 문단 사이에는 넣지 않습니다.
  - 바로 뒤 문단이 "위 예제", "이 식", "앞의 그림"처럼 가까운 것을 가리키면 그 자리는 피합니다.
  - 상자 앞에 이어 주는 문장 한두 개를 둡니다. 왜 여기서 손으로, 이어서 컴퓨터로 계산하는지가 드러나야 합니다. 상자를 빼고 읽어도 앞뒤가 이어져야 합니다.
  - 코드 상자는 짝인 손 계산 상자 바로 뒤에 둡니다. 두 짝은 서로 다른 절에 둡니다.
- 가로 375px에서 넘치지 않게 긴 식은 `aligned`로 나눕니다. 인라인 식도 길게 쓰지 않습니다.
- 장의 크기는 170KB를 넘지 않습니다. 보통 한 쌍이 6~9KB입니다.

## 2. 장별 주제

왼쪽이 손 계산, `→` 오른쪽이 코드가 넓히는 것입니다. 장을 읽고 기존 예제와 겹치면 주제를 바꾸고 보고합니다. `id`는 아래 이름을 씁니다.

| 장 | 손 계산 → 코드 |
|---|---|
| 01 | `calc-log2-partial-sums` 교대급수 \(\ln 2\)의 부분합과 오차 한계 → `code-series-acceleration` 오차가 줄어드는 빠르기, 이웃 부분합의 평균으로 가속 · `calc-pendulum-series-terms` 진자 주기 급수의 처음 몇 항을 한 진폭에서 → `code-pendulum-series` 큰 진폭에서 항의 수와 정확도(산술-기하 평균과 비교) |
| 02 | `calc-cube-roots` 복소수의 세제곱근을 극형식으로 → `code-newton-roots` 복소 뉴턴 방법으로 다항식의 모든 근 · `calc-rc-ladder` 한두 단 RC 사다리의 임피던스 → `code-ac-network` 여러 단으로, 주파수에 따른 전달비와 위상 |
| 03 | `calc-lagrange-box` 제약 아래의 극값을 작은 경우에서 → `code-constrained-newton` 라그랑주 조건을 뉴턴 방법으로 풀고 손으로 안 풀리는 제약으로 · `calc-partial-fixed-variable` 무엇을 고정하느냐에 따라 달라지는 편미분 → `code-van-der-waals-partials` 반데르발스 기체에서 순환 관계를 수치 미분으로 |
| 04 | `calc-epsilon-delta` \(\varepsilon\)-\(\delta\) 항등식을 몇 성분에서 → `code-epsilon-tensor` 81개 성분 전부와 벡터 항등식 · `calc-curl-finite-difference` 다항식 벡터장의 회전·발산 → `code-grid-derivatives` 격자 차분과 오차의 차수 |
| 05 | `calc-flux-cube` 정육면체에서 플럭스와 발산의 적분 비교 → `code-divergence-theorem` 치우친 점전하의 구면 플럭스를 수치 적분으로 · `calc-circulation-square` 정사각형 순환과 회전 → `code-stokes-loop` 일반 곡선으로 |
| 06 | `calc-spherical-scale-factors` 척도 인자와 간단한 함수의 라플라시안 → `code-curvilinear-laplacian` SymPy로 척도 인자에서 라플라시안을 만들어 다른 좌표계로 · `calc-delta-sequence` 상자 함수열의 델타 → `code-delta-sequences` 가우스·로런츠 함수열의 수렴 빠르기 |
| 07 | `calc-gauss-elimination` 3×3 소거와 행렬식 → `code-gauss-elimination` 부분 피벗 소거를 직접 짜서 큰 저항 회로망으로 · `calc-rotation-composition` 90도와 180도 회전의 합성에서 축과 각 → `code-rotation-axis` 임의의 회전의 축과 각, 작은 회전의 교환자 |
| 08 | `calc-power-iteration` 2×2 대칭 행렬의 고유값과 거듭제곱법 몇 단계 → `code-power-iteration` 큰 행렬로, 수렴 비 · `calc-three-mass-chain` 벽에 매인 질량 셋의 정규 모드 → `code-mass-chain` \(N\)개 사슬의 모드와 분산 관계 |
| 09 | `calc-gram-schmidt-c3` 복소 벡터의 그람-슈미트 → `code-gram-schmidt` 함수 내적으로 직교 다항식, 라이브러리와 대조 · `calc-best-approximation` 직선으로 하는 최소제곱 근사 → `code-projection-approximation` 차수를 올린 투영의 오차 |
| 10 | `calc-euler-two-steps` 오일러법과 룽게-쿠타 한두 걸음 → `code-runge-kutta` 오차의 차수, 감쇠 강제 진자 · `calc-rk-pendulum`은 만들지 않아도 됩니다 |
| 11 | `calc-stirling-ten` \(10!\)과 스털링 공식의 보정항 → `code-gamma-stirling` 점화식과 스털링 급수로 감마 함수 직접 계산 · `calc-agm-elliptic` 산술-기하 평균 두세 단계 → `code-agm-elliptic` 타원 적분과 진자 주기 |
| 12 | `calc-legendre-recurrence` 점화식으로 \(P_2, P_3\)과 한 점의 값 → `code-legendre-gauss` 점화식, 영점, 가우스 구적 · `calc-dipole-expansion` 두 점전하의 다중극 전개 몇 항 → `code-multipole-expansion` 수렴 비 |
| 13 | `calc-bessel-zero` 급수로 \(J_0\)의 첫 영점을 대략 → `code-bessel-zeros` 급수와 이분법으로 \(J_m\)의 영점 · `calc-hermite-recurrence` 에르미트 점화식과 규격화 → `code-oscillator-matrix` 사다리 행렬로 비조화 진동자 |
| 14 | `calc-triangle-wave` 네 표본 또는 삼각파의 계수 몇 개 → `code-fourier-series` 임의 파형의 계수를 수치로, 깁스 튐과 계수 감소 |
| 15 | `calc-dft-four` 네 점 이산 푸리에 변환 → `code-fft` DFT와 FFT를 직접 짜고 잡음 속 신호의 진동수 찾기 · `calc-triangle-width` 삼각형 펄스의 폭의 곱 → `code-packet-width` |
| 16 | `calc-fd-eigenvalues` 불균일한 줄을 세 토막으로 나눈 차분 행렬의 고유값 → `code-sturm-liouville-fd` 비균일 현, 가중 직교성 · `calc-shooting` 튀는 중성자를 걸음 1로 쏘기 → `code-shooting` |
| 17 | `calc-laplace-relaxation` 내부 점 네 개의 라플라스 방정식 → `code-laplace-relaxation` 이완법을 급수 해와 비교 · `calc-heat-step` 확산 방정식의 차분 한두 걸음과 안정 조건 → `code-heat-equation` |
| 18 | `calc-cr-check` 간단한 함수의 코시-리만과 도함수 → `code-complex-derivative` 방향마다 다른 차분, 해석 함수와 아닌 함수 · `calc-joukowski-points` 원의 몇 점을 주코프스키 사상으로 → `code-conformal-map` 각의 보존 |
| 19 | `calc-residue-quartic` 유수로 실적분 하나 → `code-contour-integral` 윤곽 적분을 수치로 하고 유수를 읽기, 손으로 어려운 적분 · `calc-argument-count` 영점 세기 → `code-zero-counting` |
| 20 | `calc-green-two-loads` 줄의 그린 함수로 하중 두 개 → `code-green-matrix` 차분 행렬의 역행렬이 그린 함수임을 보고 임의 하중으로 · `calc-kk-band` 네모난 흡수 띠의 주값 적분 → `code-kk-refraction` 유리와 색소의 굴절률 |
| 21 | `calc-two-segment-path` 꺾인 경로 하나의 작용 또는 시간을 매개변수로 최소화 → `code-discrete-variation` 여러 마디로 최속 강하선이나 최소 작용 경로 |
| 22 | `calc-rotated-grains` 방향이 다른 세 결정의 평균 전도도 → `code-tensor-transform` 불변량, 등방 텐서 · `calc-christoffel-paraboloid` 그릇 면의 크리스토펠 기호 → `code-christoffel-geodesic` SymPy로 계량에서, 측지선 수치 적분 |

## 3. 확인

- 코드는 `/tmp/v/bin/python`(numpy 2.4.6, scipy 1.18.0, sympy 1.14.0, mpmath 1.4.1. 브라우저 실행기와 같은 판)으로 돌립니다.
- 기대 출력은 실행 결과를 그대로 붙입니다. `-0.000`이나 반올림 경계에 걸린 값처럼 환경에 따라 달라질 출력은 피합니다.
- `/tmp/v/bin/python /tmp/calc/check.py NN`이 오류 없이 끝나야 합니다(태그, `id`, 참조, 코드 재실행, 지운 줄 0).
- 손 계산의 모든 중간 숫자를 따로 검산합니다.

- 여러 장을 한꺼번에 돌릴 때는 `OPENBLAS_NUM_THREADS=1`을 둡니다. 없으면 작은 행렬 계산이 몇 배 느려질 수 있습니다.

## 4. 상태

- 22개 장 모두 집필(opus/high), 검토(opus/xhigh), 반영을 마쳤습니다(2027-01-02). 손 계산 41개, 코드 41개입니다. 10·14·21장은 한 쌍, 나머지는 두 쌍입니다.
- 기존 본문에서 고친 곳은 하나입니다. 16.5절 "고유함수의 마디"에서 사격법의 영점이 들어오는 방향을 "왼쪽"에서 "오른쪽 끝"으로 바로잡았습니다.
- 1.6절, 4.2절 등의 예전 코드(`pre`)는 번호 없는 본문 코드로 그대로 둡니다.
- 점검 스크립트 `/tmp/calc/check.py`는 세션의 임시 파일이라 저장소에 없습니다.
