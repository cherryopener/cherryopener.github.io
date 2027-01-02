# 『고전역학 (대학원)』 집필 가이드

이 책의 모든 장이 따르는 규칙입니다. 장을 쓰기 전에 이 문서, [`templates/textbook.html`](../../templates/textbook.html), 저장소의 [`CLAUDE.md`](../../CLAUDE.md) 1절, [`docs/DECISIONS.md`](../../docs/DECISIONS.md) 7절을 읽습니다. 장 하나를 맡은 에이전트는 **0절, 1-1~1-3절, 3~5절, 6-2~6-4절, 9절, 11절, 그리고 8절의 머리와 자기 장·선수 장의 항목**을 읽으면 됩니다. 나머지(1-4~1-6절, 2절, 6-1절, 7절, 10절)는 메인 세션과 검토자가 봅니다.

- 작성: 2027-01-01 (정식 기획). `data/books.js`의 가목차(3부 13장)를 다듬은 것입니다.
- 절 번호는 바로 앞에 기획한 『상대성이론 (대학원)』의 가이드([`books/relativity/GUIDE.md`](../relativity/GUIDE.md))와 같습니다. 그 가이드와 앞 책들의 가이드가 쌓은 규칙 가운데 이 책에 필요한 것은 결론만 옮겨 적었으므로, 집필 에이전트는 다른 책의 가이드를 읽지 않아도 됩니다. 앞 책의 `id`를 찾을 때만 그 책의 장 파일을 `grep`합니다.
- 이 문서는 합니다체로 씁니다. **책 본문은 한다체**(예: "~이다", "~하자")로 씁니다.
- 줄여 부르는 이름: **학부** = 『수리물리학』(`math-phys`), **대학원 수리** = 『수리물리학 (대학원)』(`math-phys-grad`), **전자기학** = 『전자기학 (대학원)』(`em-grad`), **양자역학** = 『양자역학 (대학원)』(`qm-grad`), **상대성이론** = 『상대성이론 (대학원)』(`relativity`).
- 이 책의 id는 `cm-grad`이고 난이도는 L4입니다. **필수 경로 밖의 선택 책**입니다(DECISIONS.md 7-2절). 다른 책은 이 책을 전제하지 않습니다.
- 같은 때에 다른 세션이 `relativity`(2장부터)와 `qft`(기획과 1장)를 씁니다. 이 책의 에이전트는 그 책들의 파일을 고치지 않고, 아직 쓰이지 않은 장은 링크하지 않습니다(6-4절).

## 0. 이 책이 전제하는 것

독자는 **이 서재의 앞선 책만** 머릿속에 있다고 가정합니다(DECISIONS.md 7-1절). 이 책이 **전제하는 책은 학부 『수리물리학』 하나**입니다(3, 4, 7, 8, 10, 11, 14, 17, 21장). 대학원 책은 하나도 전제하지 않습니다.

**전제를 이렇게 정한 까닭**

- 이 책은 읽는 순서가 자유로운 선택 책입니다. 학부를 마친 독자가 대학원 수리를 읽기 전에도, `qft`까지 읽은 뒤에도 펼 수 있어야 합니다. 그래서 전제는 가장 적게 잡았습니다.
- **심플렉틱 구조(7장)는 행렬의 말로 세웁니다.** 위상 공간의 좌표를 \(\xi = (q, p)\)로 묶고 \(2n \times 2n\) 행렬 \(\mathbb J\)로 해밀턴 방정식, 푸아송 괄호, 정준 변환의 조건 \(M\mathbb JM^{\mathsf T} = \mathbb J\)를 적습니다. 학부 7·8장의 행렬과 행렬식만 있으면 됩니다. 미분 형식의 말(\(\omega = \mathrm dq_i\wedge\mathrm dp_i\), \(\iota_X\omega = \mathrm dH\))은 **7장 마지막 절 하나**에 모으고, 그 절은 "대학원 수리 6·7장을 읽은 독자를 위한 절"이라고 머리에 밝힙니다. 뒤 장(8~13장)은 그 절의 결과를 쓰지 않습니다.
- **강체(4장)의 회전은 학부 7장의 회전 행렬과 생성자로 충분합니다.** \(SO(3)\)가 리 군이라는 사실, \(SU(2)\) 이중 덮개는 쓰지 않고, 대학원 수리 3장은 콜아웃에서 링크만 합니다.
- **장(12장)의 범함수 미분은 학부 21장의 `def-functional-derivative`로 충분합니다.** 대학원 수리 18장의 `def-functional-derivative-field`는 링크만 합니다.
- **뉴턴 역학의 기초는 이 서재에 책이 없습니다.** 힘, 운동량, 각운동량, 일과 에너지, 질점계의 질량 중심은 학부 물리 과정에서 배운 것으로 보고, **1장 1절의 `box math` 하나(`math-newtonian-recap`)로 다시 적습니다.** 뒤 장은 그 상자를 링크합니다. 이것이 DECISIONS.md 7-1절("앞선 책 밖의 지식을 전제하지 않는다")에서 벗어나는 단 한 곳이고, 그 상자가 그 몫을 메웁니다.
- **전자기학은 전제하지 않습니다.** 전자기장 속의 전하(1·6장)는 로런츠 힘과 퍼텐셜 \(\phi\), \(\mathbf A\)의 정의를 두 줄로 다시 적고 전자기학 1장을 링크합니다. 13장 7절(맥스웰 장의 구속)은 그 절 안에서 라그랑지안 밀도를 다시 적고 전자기학 13장을 링크합니다.
- **양자역학, 상대성이론은 전제하지 않습니다.** 링크만 하고, 링크를 따라가지 않아도 읽히게 씁니다. 상대론적 입자(13장 8절)는 작용 \(-m\int\mathrm d\tau\)를 그 자리에서 한 줄로 적습니다.

아래 표에 없는 것은 **이 책 안에서 새로 세웁니다.** "잘 알려져 있듯이"로 넘기지 않습니다. 표에 있는 개념을 처음 쓸 때는 그 `id`로 링크를 겁니다. **번호는 쓰지 않고 이름으로** 가리킵니다(앞 책의 장은 `draft`라 번호가 바뀔 수 있습니다).

- 학부: `<a href="../../math-phys/chapters/ch21.html#thm-hamilton-principle">학부 21장의 해밀턴 원리</a>`. 글에서는 선수 지식 줄에서 "'학부'는 『수리물리학』이다"로 한 번 풉니다.
- 대학원 수리: `<a href="../../math-phys-grad/chapters/ch07.html#def-wedge-product">대학원 수리 7장의 쐐기곱</a>`. "『수리물리학 (대학원)』 7장"으로 한 번 풀어 쓴 뒤 줄입니다.
- 전자기학: `<a href="../../em-grad/chapters/ch13.html#thm-lorentz-force-from-action">전자기학 13장의 작용에서 얻는 로런츠 힘</a>`
- 아래 `id`는 2027-01-01에 장 파일에서 `grep`으로 확인한 것입니다. 이 밖의 `id`를 쓰려면 그 장 파일에서 `grep -o 'id="[a-z]*-[^"]*"'`로 실제로 있는지 확인합니다.

**학부 『수리물리학』에서 가져오는 것 (전제)**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 학부 03 | 르장드르 변환 `def-legendre-transform` `eq-legendre-def` `eq-legendre-derivative` `eq-legendre-involution`, 라그랑주 승수법 `thm-lagrange-multiplier` `eq-lagrange-condition` `eq-multiplier-sensitivity`, 야코비 행렬식 `thm-change-of-variables` `eq-jacobian-def`, 관성 모멘트 `ex-moment-of-inertia` `eq-inertia-sphere` `eq-rolling-speed`, 뒤아멜 응답 `ex-duhamel-response`, 연습문제 `prob-relativistic-hamiltonian` | 1, 4, 5, 6, 7 |
| 학부 04 | 벡터곱과 레비치비타 기호 `def-cross-product` `def-levi-civita` `thm-epsilon-delta` `eq-epsilon-delta`, 삼중곱 `thm-scalar-triple-product` `thm-bac-cab` `eq-bac-cab`, 강체의 각운동량 `ex-rigid-body-angular-momentum` `eq-rigid-angular-momentum`, `eq-inertia-point-mass` | 2, 3, 4, 7 |
| 학부 06 | 구면 좌표 `def-spherical-coords` `eq-spherical-coords` `eq-velocity-spherical` `def-scale-factors` | 1, 3, 8 |
| 학부 07 | 직교 행렬 `def-orthogonal-matrix` `eq-orthogonal-condition`, 좌표축 둘레의 회전 `eq-rotation-xyz` `eq-rotation-noncommute`, 오일러의 회전 정리 `thm-euler-rotation` `eq-rotation-axis`, 생성자 `def-generator` `eq-generator-components` `eq-infinitesimal-rotation` `eq-rotation-generators` `eq-generator-cross`, \(\mathbf v = \boldsymbol\omega\times\mathbf r\) `eq-rotation-velocity` `ex-earth-rotation-velocity`, 회전의 지수 꼴 `eq-rotation-exponential` `eq-rotation-exponential-closed`, 교환 관계 `eq-so3-commutator` `ex-small-rotation-commutator`, 곱의 행렬식 `thm-det-product`, 연습문제 `prob-angular-velocity-matrix` | 2, 4, 7 |
| 학부 08 | 일반화된 고유값 문제 `thm-generalized-eigen` `eq-generalized-eigen` `eq-m-orthonormal`, 정규 모드 `def-normal-mode` `eq-kinetic-potential` `eq-coupled-eom` `eq-normal-coordinates` `eq-normal-mode-general`, 두 물체와 맥놀이 `ex-two-coupled` `eq-two-mass-modes` `eq-beats`, CO₂ 모형 `ex-triatomic-modes`, 이차 형식 `def-quadratic-form` `thm-quadratic-extremes`, 관성 텐서와 주축 `def-inertia-tensor` `eq-inertia-tensor` `eq-inertia-L-T` `eq-principal-axes` `eq-parallel-axis` `ex-cube-inertia` `ex-dumbbell-axes`, 행렬 지수 `def-matrix-exponential` `eq-det-exp-trace`, 스펙트럼 정리 `thm-spectral`, 연습문제 `prob-square-plate-inertia` | 4, 5, 6, 7, 11 |
| 학부 10 | 감쇠·강제 진동 `eq-damped-oscillator` `eq-damping-regimes` `eq-quality-factor` `ex-driven-resonance` `eq-driven-response` `eq-amplitude-resonance`, 충격 응답 `def-impulse-response` `eq-impulse-response-oscillator` `eq-convolution-response`, 1계 연립 방정식 `eq-first-order-system` `eq-matrix-exp-solution`, 평형점의 종류 `def-fixed-point-types` `eq-jacobian-linearization`, 진자의 두 평형점과 분리선 `ex-pendulum-fixed-points` `eq-pendulum-separatrix`, 거꾸로 선 진자 `ex-inverted-pendulum`, 론스키안 `def-wronskian` `eq-abel-formula` | 5, 6, 11 |
| 학부 11 | 제1종 완전 타원 적분 `def-elliptic-integral` `eq-elliptic-k` `eq-elliptic-k-series` `thm-elliptic-k-log`, 진자의 주기 `ex-pendulum-period` `eq-pendulum-period` `eq-pendulum-log-period`, 거듭제곱 퍼텐셜의 주기 `ex-quartic-oscillator` `eq-power-law-period`, 연습문제 `prob-pendulum-near-top` | 2, 5, 6, 9, 10 |
| 학부 14 | 푸리에 급수 `def-fourier-series` `eq-complex-fourier`, 주기적인 힘의 정상 상태 `thm-periodic-response` | 5, 10 |
| 학부 15 | 디랙 델타의 푸리에 표현 `thm-delta-fourier` `eq-delta-fourier` | 12 |
| 학부 16 | 매달린 사슬 `ex-hanging-chain`, 레일리 몫 `thm-rayleigh-min` `eq-rayleigh-quotient`, 튀는 중성자 `ex-quantum-bouncer` | 5, 9, 12 |
| 학부 17 | 파동 방정식 `eq-wave-equation`, 달랑베르 해 `thm-dalembert` `eq-dalembert`, 현의 모드 `eq-string-modes` `ex-plucked-string`, 원형 막 `ex-drum-modes` `eq-membrane-modes` | 5, 12 |
| 학부 19 | 케플러 주기의 유수 계산 `ex-kepler-period-residue` `eq-kepler-integral` | 3, 9 |
| 학부 21 | 범함수와 변분 `def-functional` `def-variation` `thm-fundamental-lemma-cv`, 오일러-라그랑주 방정식 `thm-euler-lagrange` `eq-euler-lagrange` `eq-euler-lagrange-multi`, 범함수 미분 `def-functional-derivative` `eq-functional-derivative`, 순환 좌표 `eq-conserved-momentum`, 벨트라미 항등식 `thm-beltrami-identity` `eq-beltrami`, 페르마 원리 `eq-optical-path` `ex-fermat-snell`, 제약 변분 `thm-constrained-variation` `eq-constrained-el` `ex-catenary`, 작용과 해밀턴 원리 `def-lagrangian-action` `eq-lagrangian` `thm-hamilton-principle` `eq-hamilton-principle` `eq-lagrange-equations`, 일반화 운동량과 에너지 함수 `eq-generalized-momentum` `eq-energy-function`, 중심력 `ex-central-force-lagrangian` `eq-central-force-lagrangian` `eq-angular-momentum-conserved` `eq-effective-potential`, 장의 변분 `eq-field-euler-lagrange` `eq-stretched-string-lagrangian` `ex-string-field` `eq-string-wave-equation`, 연습문제 `prob-bead-hoop` `prob-charge-magnetic` `prob-cycloid-isochrone` | 1, 2, 3, 6, 8, 12 |
| 학부 22 | 관성 텐서의 변환 `ex-inertia-transform` | 4 |

- **학부 21장이 이미 한 것**: 해밀턴 원리에서 라그랑주 방정식을 얻는 유도, 일반화 운동량, 에너지 함수, 중심력의 라그랑지안과 유효 퍼텐셜, 줄의 라그랑지안 밀도에서 파동 방정식. 이 책 1장은 그것을 **다시 유도하지 않고** `box math`로 적은 뒤, 학부가 하지 않은 것(구속의 분류, 달랑베르 원리, 구속력, 속도에 기대는 퍼텐셜, 라그랑지안의 비유일성)을 합니다.
- **학부 8장이 이미 한 것**: 일반화된 고유값 문제의 실수성과 \(M\)-직교성, 정규 좌표, 두 물체와 CO₂ 모형, 관성 텐서와 주축. 이 책 4·5장은 인용하고 그 위에 쌓습니다(6-2절).
- **학부 10·11장이 이미 한 것**: 진자의 위상 평면(두 평형점, 분리선), 정확한 주기 \(T = 4\sqrt{l/g}\,K(\sin\tfrac{\theta_0}2)\). 이 책은 같은 진자를 **꿰는 예 A**로 삼아 작용 변수, 섭동론, 혼돈까지 끌고 갑니다(8절 머리).

**전제가 아닌 책 (링크만. 링크를 따라가지 않아도 읽히게 씁니다)**

| 책과 장 | 링크할 것 (`id`) | 쓰는 장 |
|---|---|---|
| 대학원 수리 03 | 리 대수와 구조 상수 `def-lie-algebra` `def-structure-constants`, \(\mathfrak{so}(4) \cong \mathfrak{su}(2)\oplus\mathfrak{su}(2)\) `ex-so4-su2-su2` `eq-so4-commutator`, 이중 덮개 `thm-su2-so3-double-cover` | 4, 7 (콜아웃) |
| 대학원 수리 06 | 흐름 `def-integral-curve-flow` `thm-flow`, 리 괄호 `def-lie-bracket`, 리 미분 `def-lie-derivative` | 7 (마지막 절) |
| 대학원 수리 07 | 미분 형식 `def-differential-form` `def-wedge-product` `def-exterior-derivative` `thm-d-squared-zero`, 내부곱과 카르탕 공식 `def-interior-product` `thm-cartan-formula`, 푸앵카레 보조정리 `thm-poincare-lemma`, 부피 형식 `def-volume-form`, 스토크스 정리 `thm-stokes-forms` | 6 (콜아웃), 7 (마지막 절) |
| 대학원 수리 16 | 여러 척도 방법 `def-multiple-scales` `eq-duffing-solvability` `eq-duffing-frequency-shift` `ex-secular-terms-rg`, WKB 해 `eq-wkb-solution`, 양자화 조건 `thm-bohr-sommerfeld` `eq-bohr-sommerfeld`, 연습문제 `prob-adiabatic-invariant` | 5, 8, 9, 10 |
| 대학원 수리 18 | 장의 범함수 미분 `def-functional-derivative-field` | 12 |
| 전자기학 01 | 퍼텐셜과 게이지 자유도 `def-em-potentials` `eq-fields-from-potentials` `thm-gauge-freedom` `eq-gauge-transformation-fields` `ex-uniform-fields-gauges` `def-coulomb-gauge`, 로런츠 힘 `post-lorentz-force` | 1, 6, 13 |
| 전자기학 13 | 라그랑주 역학 요약 `math-lagrangian-mechanics`, 하전 입자의 작용 `eq-charged-particle-action` `thm-lorentz-force-from-action` `eq-relativistic-hamiltonian`, 장의 오일러-라그랑주 방정식 `math-field-lagrange-equations` `eq-field-lagrange-equations`, 작용의 대칭과 뇌터 정리 `def-action-symmetry` `thm-noether-translation` `eq-noether-translation-current`, 정준 텐서 `def-canonical-stress-tensor`, 전송선의 에너지와 운동량 `ex-transmission-line-translation` `eq-line-noether-currents`, 연습문제 `prob-gauss-law-constraint` | 1, 2, 12, 13 |
| 양자역학 03 | 푸아송 괄호 요약 `math-poisson-recap` `eq-poisson-evolution`, 하이젠베르크 방정식 `eq-heisenberg-equation`, 에렌페스트 정리 `thm-ehrenfest` | 7 |
| 양자역학 04 | 위상 공간의 작용과 경로적분 `eq-action-phase-space` `eq-phase-space-path-integral`, 진동자의 고전 작용 `eq-oscillator-classical-action`, 끝점 미분 `eq-action-endpoint-derivatives`, 준고전 전파 인자 `thm-semiclassical-propagator` `eq-van-vleck-determinant` | 6, 8 |
| 양자역학 05 | 오일러 각 `def-euler-angles` `eq-euler-angles` | 4 |
| 양자역학 08 | 룽게-렌츠 벡터 `def-runge-lenz-vector` `eq-classical-runge-lenz` `eq-kepler-orbit` `thm-runge-lenz-algebra` `thm-hydrogen-so4`, 비리얼 정리 `thm-virial` | 2, 3, 7 |
| 양자역학 09 | 최소 결합 해밀토니안 `eq-minimal-coupling-hamiltonian` `eq-kinetic-momentum`, 란다우 준위 `thm-landau-levels`, 베리 위상 `thm-adiabatic-berry-phase` | 6, 9, 13 |
| 양자역학 11·12 | 보어-조머펠트 조건 `eq-bohr-sommerfeld-qm`, 선형 퍼텐셜의 WKB `calc-wkb-linear-potential`, 단열 정리 `thm-adiabatic` | 9 |
| 양자역학 13 | 러더퍼드 단면적 `eq-rutherford-cross-section` `ex-gold-foil-rutherford` | 3 |
| 상대성이론 15 (계획 `id`, 아직 쓰이지 않음) | `eq-minisuperspace-lagrangian` `eq-minisuperspace-hamiltonian` `eq-hamiltonian-constraint` `eq-momentum-constraint` `thm-adm-degrees-of-freedom`. 9장의 `eq-perihelion-precession` | 10, 13 (**콜아웃의 `data-later`로만**. 그 장이 쓰이기 전에는 `href`를 걸지 않음) |

**앞 책과 어긋나기 쉬운 곳**(5절에서 정리합니다)

- 학부 21장은 일반화 운동량을 \(p_k\), 에너지 함수를 \(E\), 각운동량을 \(\ell_z\)로 적었습니다. 전자기학 13장은 정준 운동량을 대문자 \(P_k\)로 적었습니다(\(\mathbf p = \gamma m\mathbf v\)와 구별하려고). **이 책은 정준 운동량을 소문자 \(p_i\)로 적고, 에너지 함수는 \(h\)로 적습니다**(5-3절).
- 학부 11장은 진자의 길이를 \(L\)로 적었습니다. 이 책에서 \(L\)은 라그랑지안이므로 길이는 \(l\)입니다.
- 학부 21장은 줄의 장력을 \(T\)로 적었습니다. 이 책에서 \(T\)는 운동 에너지이므로 장력은 \(\tau\)입니다(12장).
- 양자역학 3장은 푸아송 괄호에 첨자를 붙여 \(\{A, B\}_{\mathrm{PB}}\)로 적었습니다(그 책의 \(\{\,,\}\)는 반교환자). 이 책의 \(\{A, B\}\)는 **언제나 푸아송 괄호**이고 부호는 같습니다(\(\{q, p\} = 1\)).
- 양자역학 5장의 오일러 각은 \(R = R_z(\alpha)R_y(\beta)R_z(\gamma)\)입니다. 이 책은 **같은 순서**(zyz, 능동)에 글자만 \((\phi, \theta, \psi)\)로 바꿉니다(5-4절). 많은 고전역학 교재의 zxz와 다릅니다.
- 양자역학 8장의 룽게-렌츠 벡터는 \(\mathbf A = \tfrac1m\mathbf p\times\mathbf L - \kappa\hat{\mathbf r}\)입니다. 이 책도 **같은 규격화**를 씁니다(5-5절). \(\mathbf p\times\mathbf L - m\kappa\hat{\mathbf r}\)로 쓰는 교재와 \(m\)배 다릅니다.
- 전자기학과 상대성이론은 계량 \((-,+,+,+)\)를 씁니다. 이 책에서 계량이 나오는 곳은 13장 8절(상대론적 입자) 하나이고, 거기서 같은 부호를 씁니다.

## 1. 책의 성격

- **무엇을 하는 책인가.** 라그랑주 역학에서 출발해 해밀턴 역학의 구조(위상 공간, 푸아송 괄호, 정준 변환, 해밀턴-야코비 이론, 작용-각 변수)를 대학원 교과 수준에서 세우고, 그 위에서 적분 가능계가 깨지는 모습(섭동론, KAM, 혼돈), 연속계의 해밀턴 형식, **구속계와 디랙 괄호**까지 갑니다.
- **독자.** 물리학과를 나와 석사에서 양자장론과 함수적 재규격화군을 접한 사람입니다. 정준 양자화에서 "푸아송 괄호를 교환자로 바꾼다"고 배웠고 게이지 이론에서 "가우스 법칙은 구속 조건"이라고 들었지만, 그 말이 서 있는 고전역학의 구조(심플렉틱 구조, 생성 함수, 1종·2종 구속)는 제대로 본 적이 없습니다. 이 책은 그 빈자리를 메웁니다.
- **필수 경로와의 관계.** 서재의 끝 목표(함수적 재규격화군과 중력의 점근적 안전성)로 가는 길에 이 책은 없어도 됩니다. 고전장론과 뇌터 정리는 `qft` 1장이, ADM 형식의 구속은 `relativity` 15장이 필요한 만큼 스스로 세웁니다. 이 책은 그 둘을 **더 깊이 보려는 독자를 위한 곁길**이고, 13장이 그 곁길의 끝입니다.
- **이 책이 하지 않는 것.** 특수상대론의 역학(전자기학 11·13장에 있음), 상대론적 장과 장론의 일반 뇌터 정리(`qft` 1장, 전자기학 13장), 유체역학과 탄성론의 본격적인 전개, 천체역학의 섭동론 일반, 에르고딕 이론, 기하학적 역학(심플렉틱 축소, 모멘트 사상)의 일반론, 양자화는 하지 않습니다(1-6절).
- **이 책의 줄기는 하나입니다**: 같은 계를 라그랑지안, 해밀토니안, 해밀턴-야코비 방정식, 작용-각 변수로 **네 번 풀고**, 그 네 풀이가 같은 값을 주는 것을 숫자로 확인합니다. 그래서 진자, 케플러 문제, 대칭 팽이를 여러 장이 **같은 값으로** 씁니다(8절 머리의 꿰는 예).

### 1-1. 구체적인 계산으로 끝낸다

- 정의나 정리 바로 뒤에 **구체적인 계**를 붙입니다. 이 책의 기본 대상은 조화 진동자, 평면 진자, 케플러 문제, 대칭 팽이, 균일한 자기장 속의 전하, 결합 진동자의 사슬, 표준 사상, 헤논-하일스 계, 구면 위의 입자입니다. 첫 예가 다음 정리 뒤에 있으면 순서를 바꿉니다.
- 일반식(\(n\) 자유도, 지수가 달린 식)을 적었으면 **자유도 하나나 둘에서 성분을 실제로 적어** 한 번 확인합니다. 푸아송 괄호의 야코비 항등식을 적었으면 \(L_x, L_y, L_z\)에서 확인합니다.
- **교재마다 부호나 인수가 다른 양을 쓸 때마다** 이 책의 약속이 무엇이고 무엇으로 확인하는지를 적습니다(예: "\(\{q, p\} = +1\)이고 \(L_z\)가 만드는 변환이 반시계 회전이면 이 책의 부호다"). 5-1절의 점검 값을 씁니다.
- 숫자가 있는 장(1, 3, 4, 5, 9, 12장)은 SI 값을 넣어 크기를 아는 값과 견줍니다. 무차원으로 줄인 계산(진자의 \(ml^2 = mgl = 1\), 케플러의 \(m = \kappa = 1\))에는 무엇으로 나누었는지를 그 자리에 적습니다.
- **"풀 수 있다"와 "풀었다"를 가릅니다.** 적분 가능하다고 말했으면 보존량을 적고, 구적으로 풀린다고 말했으면 적분을 적습니다. 닫힌 꼴이 없으면 수치로 한 번 풉니다.

### 1-2. 계산 트랙: 이론 → 손 계산 → 코드

모든 장에 **손 계산 상자**와 그것을 다시 계산하고 넓히는 **코드 상자**가 한 쌍 이상 있습니다(4-2절). 순서는 언제나 이론 → 손 계산 → 같은 값을 파이썬으로 대조 → 더 복잡한 계산으로 넓히기입니다(DECISIONS.md 7-5절. 2027-01-01에 사용자가 다시 확인한 방침).

- 코드는 브라우저의 실행기(Pyodide 314.0.8: Python 3.14.2, NumPy 2.4.6, SciPy 1.18.0, SymPy 1.14.0, mpmath 1.4.1. 2027-01-01에 `assets/js/pyrun-worker.js`의 `VERSION` 줄에서 확인)에서 돕니다. 쓸 수 있는 패키지는 `numpy`, `scipy`, `sympy`, `mpmath`뿐입니다.
- 이 책의 코드가 주로 하는 일은 넷입니다. (1) SymPy로 라그랑지안에서 운동 방정식, 정준 운동량, 해밀토니안, 푸아송 괄호를 **처음부터** 계산, (2) 운동 방정식의 수치 적분(SciPy `solve_ivp`, 또는 직접 짠 심플렉틱 적분기)과 보존량 점검, (3) 사상(표준 사상, 푸앵카레 단면)의 반복, (4) 구적과 근 찾기로 작용 변수와 주기 계산.
- **푸아송 괄호 함수**(SymPy, 5줄 안팎)는 7장에서 처음 쓰고, 뒤 장의 코드 상자는 **그대로 다시 적습니다**(상자 하나가 혼자 돌아야 합니다). 꼴은 4-2절에 미리 정했습니다.
- **심플렉틱 적분기**(도약 개구리, 6장 8절)는 6장에서 처음 쓰고, 9·10·11장이 그대로 다시 적습니다. 오래 적분하는 코드(혼돈, 단열 불변량)는 `solve_ivp`의 기본 방법에 기대지 않고 이것을 쓰거나, `rtol`을 밝히고 에너지 오차를 함께 찍습니다.
- 이 책에는 브라우저에서 돌지 않는 코드(`data-run="local"`)가 없습니다.

### 1-3. 증명의 엄밀성

정리마다 다루는 수준을 셋으로 나눕니다. 장별 수준은 8절의 **증명 수준** 줄에 있습니다.

| 수준 | 다루는 법 | 이 책에서의 예 |
|---|---|---|
| A. 완전 유도 | 본문에 펼치거나 `details.proof`로 접음. 중간 단계를 건너뛰지 않음 | 달랑베르 원리에서 라그랑주 방정식, 뇌터 정리(점 변환과 시간 변환, 전미분 항까지), 비네 방정식과 케플러 궤도, 룽게-렌츠 벡터의 보존, 러더퍼드 단면적, 오일러 방정식, 무거운 대칭 팽이의 유효 퍼텐셜, 해밀턴 방정식, 리우빌 정리, 푸아송 괄호의 성질과 야코비 항등식, 정준 변환의 심플렉틱 조건, 네 가지 생성 함수, 해밀턴-야코비 방정식과 야코비 정리, 작용-각 변수의 구성(1 자유도), 단열 불변량(1 자유도), 정준 섭동론의 1·2차, 표준 사상의 유도와 고정점의 안정성, 장의 해밀턴 방정식, 디랙-베르크만 알고리즘, 디랙 괄호의 성질 |
| B. 진술 + 증명의 생각 + 출처 | 조건을 빠짐없이 적어 진술. `details.proof`의 `summary`를 "증명의 생각"으로. 끝에 증명이 있는 곳 | 베르트랑 정리, 푸앵카레 재귀 정리, 다르부 정리, 리우빌-아르놀트 정리, 하네이 각, KAM 정리, 푸앵카레-버코프 정리, 야코비 항등식이 디랙 괄호에서도 성립함(일반 꼴), 1종 구속이 게이지 변환을 만든다는 디랙 추측의 범위 |
| C. 진술 + 출처 | `callout deep`이나 짧은 `box thm`으로 진술만 | 슈테켈 조건, 네호로셰프 어림, 그린의 잔류 기준과 마지막 KAM 곡선의 값, 멜니코프 방법, 에르고딕 위계, 랙스 쌍과 역산란, 이상 유체의 비정준 괄호, BRST, 휠러-더윗 방정식 |

- **앞 책이 증명한 정리는 수준 표시 없이 "링크"입니다.** 진술을 한두 줄로 다시 적고(조건 포함), 링크하고, 바로 씁니다. 예: 오일러-라그랑주 방정식, 해밀턴 원리, 일반화된 고유값 문제의 실수성과 직교성, 오일러의 회전 정리, 르장드르 변환의 대합성.
- **정리에는 조건을 빠짐없이 적습니다.** 예: "홀로노믹 구속이고 구속력이 가상 일을 하지 않으면", "\(\det(\partial^2L/\partial\dot q_i\partial\dot q_j) \ne 0\)이면", "생성 함수가 \(\det(\partial^2F_1/\partial q\,\partial Q) \ne 0\)을 만족하면", "닫힌 궤도 위에서", "에너지 면이 유계이면", "매개변수가 주기에 견주어 느리게 변하면", "2종 구속의 행렬 \(C_{ab}\)가 구속 면 위에서 가역이면".
- **국소와 전역을 가릅니다.** 정준 변환, 작용-각 변수, 다르부 좌표는 대개 국소 진술입니다. 분리선을 넘으면 작용 변수의 정의가 바뀐다는 것처럼, 어디까지 성립하는지를 적습니다.
- **정확한 식과 어림 식을 섞지 않습니다.** 섭동론의 결과에는 차수를, 평균법의 결과에는 버린 항의 크기를 적습니다(11-0절 9번).
- **B와 C의 출처는 직접 확인한 것만 적습니다.** 유료 교재를 펼쳐 볼 수 없으면 무료 원문(1-5절)에서 확인하고, 확인하지 못한 장·절·식 번호는 적지 않습니다.

### 1-4. 뼈대 교재

교재는 **순서와 주제만** 참고합니다. 문장, 예제, 연습문제, 그림은 새로 씁니다(CLAUDE.md 1절). 아래 책들은 유료이고 **기획 때 본문을 열어 보지 못했습니다.** 확인한 것은 출판사·위키백과·서점의 책 쪽에 있는 서지와 장 제목뿐입니다(2027-01-01).

| 교재 | 쓰임 |
|---|---|
| H. Goldstein, C. Poole, J. Safko, *Classical Mechanics*, 3판 (Addison-Wesley 2002, ISBN 978-0-201-65702-9. 2판 1980, 1판 1950년 무렵) | **뼈대.** 장의 순서와 범위. 이 책의 1~5장이 그 책의 1~6장, 6~9장이 8~10장, 10·11장이 12·11장, 12장이 13장에 해당(13장의 제목만 확인). **관례는 이 책과 여러 곳에서 다를 것으로 기억함**(오일러 각 zxz, 작용 변수에 \(2\pi\) 없음, 수동 회전). 기억이므로 본문에 단정해 적지 않음(5-1절) |
| L. D. Landau, E. M. Lifshitz, *Mechanics* (Course of Theoretical Physics 1권), 3판 (영어판 1976, Butterworth-Heinemann, ISBN 978-0-7506-2896-9) | **받침.** 역학적 닮음, 매개 공명, 비조화 진동, 단열 불변량을 다루는 깊이. 일곱 장의 제목만 확인 |
| J. V. José, E. J. Saletan, *Classical Dynamics: A Contemporary Approach* (Cambridge University Press 1998, ISBN 978-0-521-63636-0) | **받침.** 7장의 심플렉틱 구조, 10·11장(비선형 동역학), 12장(연속계). 아홉 장의 제목만 확인 |
| V. I. Arnold, *Mathematical Methods of Classical Mechanics*, 2판 (Springer 1989, GTM 60, ISBN 978-0-387-96890-2) | **검산.** 증명 수준 B의 출처(리우빌-아르놀트, 푸앵카레 재귀, 다르부). \(\omega\)의 부호가 이 책과 다를 수 있음(확인 필요) |
| M. Henneaux, C. Teitelboim, *Quantization of Gauge Systems* (Princeton University Press 1992, ISBN 978-0-691-03769-1) | **받침.** 13장의 표준 참고서. 서지는 검색 결과와 서점 목록 수준으로만 확인 |
| P. A. M. Dirac, *Lectures on Quantum Mechanics* (Yeshiva University 1964; Dover 재출간) | 13장의 원전. 서지를 확인하지 못함(확인 필요) |

가목차의 참고서 목록에서 바뀐 것: 란다우-리프시츠에 판과 해를 더했고, 13장을 위해 헤노-테이텔보임과 디랙의 강의록을 더했습니다.

### 1-5. 보조 교재와 무료 원문

**무료로 읽을 수 있고 집필자가 직접 열어 확인할 수 있는 글**입니다. B·C 수준의 출처와 부호 대조에 씁니다. 괄호 안이 기획 때 확인한 범위입니다. 이 컨테이너에서는 `damtp.cam.ac.uk`에 `curl`로 닿지 않았고(프록시가 막음), 확인은 웹 가져오기 도구로 했습니다.

| 글 | 쓰임 (확인한 범위) |
|---|---|
| D. Tong, *Classical Dynamics* 강의록 (케임브리지, 2004~2005. `https://www.damtp.cam.ac.uk/user/tong/dynamics.htm`, 장별 PDF는 `https://davidtong.org/pdfs/teaching/classical-dynamics/clas4.pdf` 꼴) | 1·2·4·6~9장의 순서와 부호 대조. (목차: 뉴턴 역학, 라그랑주 형식, 강체, 해밀턴 형식. 4장의 절: 해밀턴 방정식, 리우빌 정리, 푸아송 괄호, 정준 변환, 작용-각 변수, 단열 불변량과 하네이 각, 해밀턴-야코비. **4장 PDF에서 읽은 관례가 이 책과 같음**: 푸아송 괄호의 부호, \(\dot{\mathbf x} = J\,\partial H/\partial\mathbf x\), 1종 생성 함수의 부호, 작용 변수의 \(\tfrac1{2\pi}\). PDF에서 글자를 뽑을 때 빼기 부호 몇 개가 빠져 있어 나머지는 확인 필요) |
| G. J. Sussman, J. Wisdom, *Structure and Interpretation of Classical Mechanics*, 2판 (MIT Press 2015, ISBN 978-0-262-02896-7. 공개본 `https://library.oapen.org/handle/20.500.12657/26048`) | 계산으로 역학을 세우는 방식의 본보기. 6·10·11장의 수치 실험. (공개본이 있는 것만 확인. 이용 허락의 종류는 확인 필요. 본문은 읽지 않음. Scheme 코드는 옮기지 않음) |
| G. Date, *Lectures on Constrained Systems*, arXiv:1010.2062 | **13장의 주 대조본.** (차례: 전기역학의 해밀턴 형식, 구속된 계, 디랙-베르크만 이론, 해밀토니안이 구속인 계. 약한 등호와 1종의 정의, 디랙 괄호의 꼴이 이 책과 같음. **푸아송 괄호의 전체 부호는 이 책과 다를 수 있음**: 심플렉틱 행렬이 \((0, -1; 1, 0)\)으로 읽힘. 확인 필요) |
| A. Wipf, *Hamilton's Formalism for Systems with Constraints*, arXiv:hep-th/9312078 | 13장 6~8절(게이지 이론, 라그랑주 쪽 대칭과 해밀턴 쪽 대칭). (초록만) |
| B. P. Dolan, *Constrained Dynamics in the Hamiltonian formalism*, arXiv:2112.12216 | 13장 5절: 디랙 괄호를 사영으로 보는 관점, 강한 자기장 속의 입자, 상대론적 입자. (초록만) |
| J. Pöschel, *A lecture on the classical KAM theorem*, arXiv:0908.2234 | 10장 7절의 진술(B)의 출처. (초록만: 가장 기본적인 꼴의 정리를 증명과 함께 제시) |
| M. Hénon, C. Heiles, Astron. J. 69, 73 (1964) | 11장 1·2절의 원전. (NASA ADS에 초록 쪽 `https://ui.adsabs.harvard.edu/abs/1964AJ.....69...73H/abstract`가 있는 것만) |

- **확인하지 못한 서지**(본문에 적으려면 집필자가 확인. 모두 기억한 것): B. V. Chirikov, Phys. Rep. 52, 263 (1979), J. M. Greene, J. Math. Phys. 20, 1183 (1979)(\(K_c \approx 0.9716\)), A. B. Rechester, R. B. White, Phys. Rev. Lett. 44, 1586 (1980), J. H. Hannay, J. Phys. A 18, 221 (1985), E. Noether(1918), J. Bertrand(1873).
- 실험·관측 값을 쓰는 곳은 많지 않습니다(3장의 알파 산란, 4장의 지구의 세차와 챈들러 운동, 5장의 분자 진동, 12장의 음속). **측정값은 출처를 밝히고, 확인되지 않으면 숫자를 빼고 무엇을 재는지만 적습니다**(11-0절 5번).

### 1-6. 이 책이 넘기는 주제

| 주제 | 넘기는 곳 | 이 책에서 하는 만큼 |
|---|---|---|
| 상대론적 장의 라그랑지안 밀도, 장론의 뇌터 정리 일반형, 정준 에너지-운동량 텐서와 대칭화 | `qft` 1장, 전자기학 13장 | 12장이 비상대론적 줄에서 에너지와 파동 운동량의 흐름까지 |
| 정준 양자화, 교환자, 경로적분 | 양자역학 2~4장, `qft` 3·5장 | 7·8·12장의 "다음에 쓰이는 곳" 콜아웃 |
| 게이지 이론의 양자화, 파데예프-포포프, BRST | `qft` 13·15·16장 | 13장이 고전 구속 대수와 게이지 고정까지. BRST는 C |
| ADM 형식과 중력의 구속 대수 | `relativity` 15장 | 13장 8절이 상대론적 입자와 미니슈퍼스페이스의 \(H \approx 0\)까지 |
| 특수상대론의 역학, 하전 입자의 상대론적 작용 | 전자기학 11·13장 | 13장 8절에서 작용을 한 줄로 인용 |
| 통계역학(리우빌 방정식에서 앙상블로, 에르고딕 가설) | `frg` 1장 | 6장 7절이 리우빌 정리까지. 11장 끝의 콜아웃 |
| 유체역학, 탄성론의 본격적인 전개 | 책이 정해지지 않음 | 12장 7절이 탄성파의 두 속력까지 |
| 솔리톤과 역산란 | 책이 정해지지 않음 | 12장 8절이 사인-고든 꺾임 하나까지. 나머지는 C |

## 2. 목차

가목차의 **3부 13장, 장 번호, slug, 장 제목을 그대로 둡니다.** 다른 책이 이미 장 번호로 이 책을 가리키기 때문입니다(전자기학 1장의 콜아웃과 상대성이론의 가이드가 "13장(구속계와 디랙 괄호)"을, DECISIONS.md 7-2절이 `qft` 1장과의 관계를 적음). 바꾼 것은 절의 구성과 장 사이의 몫입니다.

| 부 | 장 | 제목 | 한 줄 |
|---|---|---|---|
| 1부 라그랑주 역학 | 01 | 변분 원리와 라그랑주 방정식 | 구속과 일반화 좌표, 달랑베르 원리, 라그랑주 승수와 구속력, 속도에 기대는 퍼텐셜, 라그랑지안의 비유일성. **기준 장** |
| | 02 | 대칭과 보존량 | 에너지 함수, 뇌터 정리(전미분 항까지), 갈릴레이 부스트, 숨은 대칭, 역학적 닮음과 비리얼 정리 |
| | 03 | 중심력과 산란 | 궤도 방정식, 케플러 문제, 룽게-렌츠 벡터, 닫힌 궤도와 베르트랑 정리, 산란 단면적 |
| | 04 | 강체 | 회전 행렬과 각속도, 오일러 각, 오일러 방정식, 자유 팽이와 무거운 대칭 팽이, 회전 좌표계 |
| | 05 | 미소 진동 | 선형화와 정규 모드, 영 모드, 사슬의 분산 관계, 회전계의 안정성, 매개 공명, 비조화 보정 |
| 2부 해밀턴 역학 | 06 | 해밀턴 방정식과 위상 공간 | 르장드르 변환, 해밀턴 방정식, 위상 흐름, 라우스 함수, 리우빌 정리, 심플렉틱 적분기 |
| | 07 | 푸아송 괄호와 정준 변환 | 푸아송 괄호, 행렬 \(\mathbb J\), 심플렉틱 조건, 생성 함수, 무한소 변환과 보존량, 케플러의 숨은 대칭 대수, 심플렉틱 형식 |
| | 08 | 해밀턴-야코비 이론 | 주함수와 특성 함수, 야코비 정리, 변수 분리, 케플러 문제의 두 가지 분리, 파동 광학과의 유사성 |
| | 09 | 작용-각 변수 | 작용 변수와 각 변수, 진자, 적분 가능계와 불변 원환면, 축퇴, 단열 불변량, 하네이 각 |
| 3부 비선형과 장 | 10 | 정준 섭동론과 KAM | 영년항, 평균과 생성 함수, 2차 섭동, 작은 분모와 공명, KAM 정리, 공명 겹침 |
| | 11 | 혼돈 | 헤논-하일스, 푸앵카레 단면, 표준 사상, 고정점과 얽힘, 마지막 KAM 곡선, 리아푸노프 지수, 흩어지는 계의 끌개 |
| | 12 | 연속계와 장 | 사슬에서 줄로, 운동량 밀도와 해밀토니안 밀도, 장의 푸아송 괄호, 에너지와 파동 운동량의 흐름, 막과 탄성체, 사인-고든 |
| | 13 | 구속계와 디랙 괄호 | 특이 라그랑지안, 1차·2차 구속, 디랙-베르크만 알고리즘, 1종·2종 구속, 디랙 괄호, 게이지 변환, 맥스웰 장, \(H \approx 0\) |

**가목차에서 바꾼 것과 까닭**

1. **1장과 학부 21장의 몫을 나누었습니다.** 해밀턴 원리에서 라그랑주 방정식으로 가는 유도는 학부 21장에 있습니다. 1장은 그것을 요약한 뒤 가목차에 없던 달랑베르 원리, 구속의 분류, 구속력, 속도에 기대는 퍼텐셜, 라그랑지안의 비유일성(\(L \to L + \mathrm dF/\mathrm dt\))을 세웁니다. 마지막 것은 2장의 뇌터 정리(전미분 항), 7장의 생성 함수, 13장의 게이지 변환이 모두 쓰는 사실이라 1장에서 이름을 붙입니다.
2. **라우스 함수를 2장에서 6장으로 옮겼습니다.** 좌표 일부만 르장드르 변환하는 것이므로 르장드르 변환을 세운 뒤에 둡니다.
3. **5장에 매개 공명과 비조화 보정을 더했습니다.** 정규 모드의 수학은 학부 8장이 이미 했으므로 5장은 요약하고, 남는 자리에 (가) 회전계의 평형과 자이로스코프 항, (나) 매개 공명과 플로케 행렬, (다) 진폭에 따라 바뀌는 진동수(린드스테트 방법)를 넣었습니다. (나)의 한 주기 사상은 넓이를 지키는 2×2 행렬이어서 7·11장으로, (다)의 영년항은 10장으로 이어집니다.
4. **6장에 심플렉틱 적분기를 더했습니다.** 이 책의 긴 수치 적분이 모두 이것을 쓰고, 진자에 쓴 도약 개구리의 한 걸음이 곧 표준 사상이어서(8절 꿰는 예 D) 11장의 문이 됩니다.
5. **7장의 마지막 두 절을 정했습니다.** 7절은 케플러 문제의 \(\mathbf L\)과 \(\mathbf A\)가 이루는 푸아송 대수(양자역학 8장의 수소 원자 \(\mathfrak{so}(4)\)의 고전판), 8절은 미분 형식으로 쓴 심플렉틱 구조와 비정준 괄호의 첫 예(강체의 리-푸아송 괄호)입니다. 8절은 대학원 수리 6·7장을 읽은 독자를 위한 절입니다(0절).
6. **11장에 흩어지는 계의 절을 더했습니다.** 학부 10장의 콜아웃이 극한 순환, 로렌츠 계, 흔드는 감쇠 진자를 이 책으로 넘겼기 때문입니다(6-1절). 해밀턴 계의 혼돈과 무엇이 다른지(위상 부피가 줄어 끌개가 생김)를 한 절로 견줍니다.
7. **12장의 범위를 비상대론적 연속계와 장의 해밀턴 형식으로 좁혔습니다.** 같은 때에 기획되는 `qft` 1장 「장의 고전역학」이 상대론적 장의 라그랑지안 밀도, 장론의 뇌터 정리, 정준 에너지-운동량 텐서를 맡습니다. 12장은 그 앞 단계(입자의 사슬이 장이 되는 과정)와 그 책이 길게 하지 않을 것(운동량 밀도, 해밀토니안 밀도, 장의 푸아송 괄호, 모드마다 진동자 하나)을 맡습니다(6-3절의 경계 글).
8. **13장의 절을 여덟으로 정하고 끝을 두 다리로 맺었습니다.** 7절(맥스웰 장)은 `qft`의 게이지 이론으로, 8절(재매개변수 불변성과 \(H \approx 0\))은 `relativity` 15장으로 갑니다.
9. 절 수는 장마다 7~9개입니다. 절 목록은 8절에 있습니다.

## 3. 장 한 편의 구성

| 부분 | 내용 | 분량 기준 |
|---|---|---|
| 머리 | 리드 문단(3문장), 학습 목표, 선수 지식(앞 책의 장과 이 책의 장을 링크로) | 학습 목표 3~5개 |
| 절 n.1 … n.k | 동기 → 정의 → 정리와 유도 → 예제 → 손 계산 → 코드 → (그림, 콜아웃) | 장당 절 7~9개 |
| 핵심 정리 | 장 전체의 요점. 다른 장과 다른 책이 가장 많이 가져다 쓸 식을 포함 | 5~8개 |
| 확인 퀴즈 | 개념 확인용 객관식 문항과 해설. 해설에 흔한 실수를 적음 | 4~6문항 |
| 연습문제 | 난이도 ★1~3, 풀이는 접어 둠 | 8~12문제 |

- **분량**: 장 하나의 HTML이 그림과 코드를 포함해 **130~150KB**이고 **상한은 170KB**입니다. 한국어는 UTF-8에서 글자당 3바이트라 KB가 커 보입니다.
  - 기준: 정의·정리·예제 상자 15~30개, 손 계산 상자 1~3개, 코드 상자 1~3개, 번호 식 30~70개, 그림 3~6개.
  - **절 하나가 25KB를 넘지 않게** 합니다(보통 12~18KB). 손 계산과 코드가 함께 든 절은 32KB까지 허용합니다. 넘을 것 같으면 처음부터 절을 나누는 안을 보고서에 적습니다. 예제 상자가 없는 절은 만들지 않습니다. 연습문제는 약 20KB입니다.
- **동기 문단은 절마다 하나이고 5~6문장입니다. "어디에서 이것이 필요해지는가"로 시작합니다.** 순서는 관측 사실이나 앞 절에서 막힌 곳 → 기대와 어긋나는 점 → 이 절이 답할 질문입니다. 식은 되도록 넣지 않습니다. 셋 중 하나로 시작합니다.
  - 현상이나 장치: "책을 가운데 축 둘레로 돌려 던지면 반 바퀴마다 뒤집힌다."
  - 앞 도구의 한계: "라그랑주 방정식은 좌표만 바꿀 수 있다. 좌표와 운동량을 섞는 변환은 쓸 수 없다."
  - 뒤 책의 계산: "『양자장론』의 정준 양자화는 장과 운동량 밀도의 푸아송 괄호를 교환자로 바꾸는 데서 시작한다."
- **유도는 중간 단계를 건너뛰지 않습니다.** "쉽게 보일 수 있다"로 넘기지 않습니다. **부호와 인수**(생성 함수의 \(\pm\), \(\tfrac1{2\pi}\), 르장드르 변환에서 바뀌는 부호, 부분 적분의 부호)가 어디서 오는지 적습니다. 부분 적분을 하면 버린 끝점 항을 적습니다. **무엇을 고정하고 미분하는지**(\(\partial/\partial q\)에서 \(\dot q\)를 고정하는가 \(p\)를 고정하는가)를 변수가 바뀌는 자리마다 적습니다.
- 장의 중심 유도는 본문에 펼쳐 쓰고, 곁가지 증명만 `details.proof`로 접습니다.
  - 펼친다: 장의 목표 정리와, 유도 단계가 뒤에서 다시 쓰이는 것. 상자 밖에 `<p><b>증명.</b> …</p>` 또는 `<p><b>유도.</b> …</p>`로 쓰고 단계에 (1)(2)(3)을 붙이며, 증명은 `∎`로 맺습니다. 가정을 쓰는 단계에 "이제 구속이 홀로노믹이라는 가정을 쓴다"처럼 표시합니다.
  - 접는다: 결론만 다시 쓰이는 확인. `details.proof` 안에서는 `∎`를 쓰지 않습니다(CSS가 붙입니다).
  - **뒤에서 참조하는 번호 식은 접은 `details` 안이나 콜아웃 안에 두지 않습니다.**
- 뒤 절에서 정의할 말을 앞에서 써야 하면 "(n.k절)"을 붙이거나 그 자리에서 짧게 풀어 씁니다.
- **연습문제의 구성**: 8~12문제 가운데
  - 손으로 끝까지 계산하는 문제 3개 이상(라그랑지안이나 해밀토니안 하나를 세워 끝까지 푸는 문제를 장마다 하나)
  - `[코드]`로 시작하는 문제 1~2개. 본문의 코드 상자를 고치거나 넓히는 문제입니다. 풀이에는 고친 코드와 출력을 `pre`로 넣습니다.
  - 뒤 장이나 다른 책으로 이어지는 문제 1개 이상. 문제 끝에 "(→ 13장)", "(→ 『양자장론』 3장)"처럼 적습니다.
  - **관례를 옮기는 문제 1개**(4·7·8·9·13장): 다른 관례(zxz 오일러 각, \(2\pi\) 없는 작용 변수, 부호가 반대인 생성 함수)로 쓴 식을 이 책의 관례로 옮기는 문제입니다. 다른 관례는 "어떤 교재는"으로 적고 교재 이름은 직접 확인했을 때만 적습니다.
  - 풀이도 답만 쓰지 않고 중요한 중간 단계를 씁니다.
- **링크**
  - 이 책의 다른 장: 그 장이 이미 쓰였으면 `<a href="ch07.html#eq-symplectic-condition">7장 식 (7.12)</a>`처럼 렌더링된 번호를 확인해 씁니다. 아직 쓰이지 않은 장이면 번호 없이 `<a href="ch07.html#eq-symplectic-condition">7장의 심플렉틱 조건</a>`처럼 8절의 계획 `id`로 씁니다. **이 책의 장 파일은 모두 미리 만들어 두므로, 같은 묶음에서 함께 쓰이는 장도 계획 `id`로 링크할 수 있습니다.**
  - 앞 책: 0절의 꼴로, 번호 없이 이름으로 씁니다. 선수 지식 줄에서 줄임말을 한 번 풀고, 그 뒤로는 "학부 21장의 해밀턴 원리"처럼 **책, 장, 대상 이름까지 모두** 링크 글로 씁니다.
- **핵심 정리 뒤에 "다음에 쓰이는 곳"을 둡니다.** `callout deep`에 `data-later="책-id"`를 달고, 이 장의 무엇을 그 책의 몇 장이 쓰는지 2~4문장으로 적습니다. 책마다 하나, 장당 최대 3개입니다. 대상은 6-3절 표입니다. 예고하는 물리 주장(부호, 계수)도 본문처럼 확인하고 씁니다. 이 책은 선택 책이므로 **"이 책을 읽지 않아도 그 책은 읽힌다"는 어조**로 씁니다("그 책이 한 절로 요약하는 것을 여기서 끝까지 했다").

## 4. 부품과 번호

번호는 `assets/js/book.js`의 `textbook()`이 자동으로 붙입니다. 손으로 번호를 쓰지 않습니다. 부품 목록은 [`templates/textbook.html`](../../templates/textbook.html) 머리의 주석에 있습니다. 형식의 본보기는 이 책의 1장이 쓰이기 전까지 [`books/relativity/chapters/ch01.html`](../relativity/chapters/ch01.html)입니다(필요한 부분만 찾아 읽습니다). **엔진(`assets/`)은 바꾸지 않습니다.** 지금 있는 부품만 씁니다.

### 4-1. 부품 표

| 부품 | HTML | 자동 번호 |
|---|---|---|
| 절 | `<section id="s1"><h2>제목</h2>…</section>` | 1.1, 1.2 … |
| 소제목 | `<h3 id="s1-…">` | 없음 (오른쪽 목차에 들여 표시) |
| 정의 · 정리 · 예제 · 수학 상자 | `<div class="box def\|thm\|ex\|math" id="…"><div class="box-h">이름</div>…</div>` | 정의 1.1, 정리 1.1 … (종류마다 따로 셈) |
| 손 계산 상자 | `<div class="box calc" id="calc-…"><div class="box-h">이름</div>…</div>` | 손 계산 1.1 … |
| 코드 상자 | `<div class="box code" id="code-…" data-run="python" data-packages="sympy" data-check="calc-…">…</div>` | 코드 1.1 … |
| 번호 식 | `<div class="formula" id="eq-…">\[ … \]</div>` | (1.1), (1.2) … (`id`가 있는 식만) |
| 연습문제 | `<div class="prob" id="prob-…" data-level="1\|2\|3">…</div>` | 문제 1.1 … |
| 참조 | `<a class="ref" href="#eq-…"></a>` (비워 둠) | 위 번호로 채워짐 |
| 증명 · 풀이 접기 | `<details class="proof\|sol"><summary>증명</summary>…</details>`. `summary`는 증명 · 증명의 생각 · 계산의 세부 · 풀이 중 하나 | |
| 콜아웃 | `<div class="callout tip\|warn\|deep">` | 직관 · 흔한 실수 · 심화 |
| 그림 | `<figure class="diagram"><svg …>…</svg><figcaption><b>그림 n-k.</b> …</figcaption></figure>` | 없음. 그림 번호는 손으로 `n-k` 꼴로 씀 |

- **이 책에는 공준 상자(`box post`)가 없습니다.** 고전역학의 출발점(뉴턴 법칙, 또는 해밀턴 원리)은 학부 21장과 1장 1절의 `math-newtonian-recap`에 있고, 이 책은 그것을 공준으로 다시 세우지 않습니다. 1장 3절은 "달랑베르 원리는 뉴턴 법칙에 **구속력이 가상 일을 하지 않는다는 가정**을 더한 것"이라고 밝히고, 그 가정을 `box def`(이상 구속, `def-ideal-constraint`)로 적습니다.
- 머신러닝 콜아웃(`callout ml`)은 쓰지 않습니다. 장 파일에 `<style>`을 두지 않습니다.

### 4-2. 손 계산 상자와 코드 상자

**손 계산 상자**

```html
<div class="box calc" id="calc-pendulum-multiplier-tension"><div class="box-h">진자: 라그랑주 승수로 구한 줄의 장력</div>
  <p>무엇을 계산하는지 한 문단. 어느 정의·정리를 쓰는지 참조로 가리킨다.</p>
  <p><b>계산.</b> (1) <i>소제목.</i> … (2) <i>소제목.</i> … 단계를 건너뛰지 않고 끝까지.</p>
  <p class="calc-result"><b>결과.</b> 코드 상자가 맞춰 볼 값을 모두 한 문단에. 숫자, 표, 닫힌 식.</p>
  <p><b>확인.</b> 극한·대칭·차원 같은 독립된 점검 하나.</p>
</div>
```

- 제목은 "대상: 항목들" 꼴입니다. 엔진이 "손 계산 1.1"을 앞에 붙입니다.
- **가장 작은 경우**를 고릅니다. 독자가 종이에 따라 쓸 수 있는 크기(한 화면 반 이내)이고, 깔끔하게 떨어지는 값을 고릅니다(\(\theta_0 = 60°\), 이심률 \(\tfrac12\), 관성 모멘트 \((1, 2, 3)\), \(p_\psi = 2\)).
- `p.calc-result`는 상자마다 하나입니다. 코드 상자의 `assert`가 확인하는 값이 여기에 모두 있어야 합니다.
- 예제(`box ex`)와의 차이: 손 계산은 **코드로 다시 계산할 값을 손으로 먼저 얻는 것**입니다. 코드 상자와 짝이 없는 계산은 예제로 씁니다.

**코드 상자**

```html
<div class="box code" id="code-lagrange-equations-sympy" data-run="python" data-packages="sympy scipy" data-check="calc-pendulum-multiplier-tension">
  <div class="box-h">라그랑지안에서 운동 방정식과 구속력을 만들고 적분하기</div>
  <p>이 코드가 하는 일 한 문단. 손 계산의 어느 값을 다시 얻는지, 그 다음 무엇으로 넓히는지.</p>
  <pre><code class="language-python">import sympy as sp

# 1) 손 계산 1.1: 승수로 구한 장력
...
assert sp.simplify(tension - m*g*(3*sp.cos(th) - 2*sp.cos(th0))) == 0

# 2) 넓히기: 운동 방정식을 적분해 장력의 최댓값과 주기를 확인
...</code></pre>
  <pre class="code-out"><code>…</code></pre>
  <p class="code-note">출력의 줄마다 뜻과 손 계산과의 대응.</p>
</div>
```

| 속성 | 값 | 뜻 |
|---|---|---|
| `data-run` | `"python"` | 브라우저 실행기에서 돌릴 수 있는 코드. 실행 버튼이 붙고, 결과를 `pre.code-out`과 글자 그대로 비교함(끝의 빈 줄은 무시). `pre.code-out`에는 표준 출력만 적음. **이 책은 `"python"`만 씁니다** |
| `data-packages` | `"numpy sympy"`처럼 띄어 쓴 목록 | 코드가 `import`하는 패키지. 표준 라이브러리만 쓰면 속성을 뺌. 쓸 수 있는 것은 `numpy` `scipy` `sympy` `mpmath` 넷뿐. `scipy`는 받는 양이 가장 크므로(약 14 MB) NumPy로 충분하면 쓰지 않음. 직접 짠 적분기(도약 개구리, RK4)로 되는 적분은 NumPy만으로 함 |
| `data-check` | `"calc-…"` | 이 코드가 다시 계산하는 손 계산 상자의 `id`. 손 계산 대신 본문의 식을 확인하면 그 식의 `id`(`eq-…`). 여럿이면 띄어 쓴 목록 |

**코드 규칙**

1. **상자 하나가 혼자 돕니다.** 필요한 `import`와 함수 정의를 그 상자 안에 모두 둡니다. 앞 상자의 함수가 필요하면 다시 적습니다.
2. **첫 부분은 손 계산을 다시 합니다.** `data-check`가 가리키는 값을 계산하고 `assert`로 확인합니다. 부동소수점 비교는 허용 오차를 씁니다. 손 계산의 결과 문단에 적은 값은 하나도 빠짐없이 `assert`합니다.
3. **그 다음에 넓힙니다.** 더 큰 진폭, 더 많은 자유도, 적분 가능하지 않은 계, 더 긴 시간처럼 손으로는 못 하는 크기로 갑니다. 구획은 `# 1) 손 계산 n.k` → `# 2) …` → `# 3) 넓히기` → `# 검산: …`입니다.
4. **처음부터 짭니다.** 계산의 핵심을 라이브러리 함수 하나에 맡기지 않습니다.
   - 써도 되는 것: 선형대수 기본기(`numpy.linalg.solve`, `inv`, `eig`, `eigh`, `det`), 기호 미적분(`sympy.diff`, `integrate`, `solve`, `series`, `Matrix`), 수치 적분과 상미분방정식(`scipy.integrate.quad`, `solve_ivp`, `mpmath.quad`), 근 찾기(`scipy.optimize.brentq`, `mpmath.findroot`), 특수 함수의 값(`mpmath.ellipk`, `ellipe`, `scipy.special`).
   - **직접 짜야 하는 것: 그 장의 주제 자체.** 오일러-라그랑주 식의 조립(1장), 뇌터 보존량(2장), 궤도 방정식의 우변과 산란각 적분(3장), 회전 행렬에서 각속도, 오일러 방정식의 우변(4장), 일반화된 고유값 문제의 조립과 플로케 행렬(5장), 르장드르 변환과 심플렉틱 적분기(6장), 푸아송 괄호와 심플렉틱 조건의 점검(7장), 해밀턴-야코비 방정식의 대입 확인(8장), 작용 적분(9장), 평균과 생성 함수(10장), 사상과 접선 사상, 리아푸노프 지수(11장), 격자로 옮긴 장의 괄호(12장), 구속의 괄호 행렬과 디랙 괄호(13장).
   - 라이브러리의 완성품(`sympy.physics.mechanics`, `sympy.physics.vector`, `scipy.spatial.transform.Rotation`, `scipy.linalg.expm`, `scipy.constants`)은 **검산에만** 쓰고, 주석을 "검산: …"으로 시작합니다.
5. **출력은 정해져 있어야 합니다.** 난수를 쓰면 씨앗을 고정합니다(`np.random.default_rng(0)`). 실수는 자릿수를 정해 찍습니다(`:.4f`나 `set_printoptions(precision=4, suppress=True)`). 출력은 20줄 이내입니다. **마지막 자리가 반올림 경계에 걸리지 않게** 자릿수를 정합니다. 기호 식의 꼴은 SymPy 판에 기대므로 되도록 0인지 아닌지나 숫자로 찍습니다.
6. **혼돈 궤도의 값은 찍지 않습니다.** 혼돈 영역의 궤도 좌표, 유한 시간 리아푸노프 지수의 셋째 자리, 혼돈 영역의 점 개수는 부동소수점 연산의 순서에 따라 달라집니다. 실행기(NumPy 2.4)와 검산 환경(NumPy 2.6)의 출력이 글자까지 같아야 하므로, 이런 양은 **문턱과 견준 참·거짓이나 둘째 자리까지**만 찍고, 규칙 궤도의 값과 보존량만 자세히 찍습니다(11장).
7. **길이는 60줄 이내(빈 줄은 세지 않음), 한 줄은 72자 이내**입니다.
8. 그림을 그리지 않습니다(`matplotlib` 금지). 파일과 네트워크를 쓰지 않습니다. `input()`을 쓰지 않습니다.
9. `data-run="python"`인 코드는 로컬에서 **3초 이내**에 끝나야 합니다. 브라우저에서는 몇 배 느립니다.
   - **SymPy의 `simplify`는 느립니다.** 기획 때 오일러 각으로 쓴 비대칭 강체의 각운동량 성분 사이의 푸아송 괄호를 `simplify`했더니 2분 안에 끝나지 않았습니다. 같은 계산을 **무작위 숫자 점에 넣어 비교**하면 1초 안에 끝납니다. 안전한 길은 (가) 숫자 점에서 값을 넣어 0인지 확인, (나) `simplify` 대신 `expand`, `cancel`, `trigsimp`를 마지막에 한 번, (다) 대칭 팽이처럼 \(I_1 = I_2\)로 줄인 경우만 기호로 보는 것입니다.
   - **파이썬의 순수 반복문은 느립니다.** 표준 사상 20만 번 반복은 로컬에서 약 0.3초입니다. 리아푸노프 지수와 푸앵카레 단면은 반복 횟수와 궤도 수를 줄이거나 NumPy 배열로 여러 궤도를 한꺼번에 돌립니다. 헤논-하일스 계를 `solve_ivp`로 \(t = 3000\)까지 적분하는 것은 브라우저 상자에 넣기에 느립니다(기획 때 궤도 하나에 수 초). 직접 짠 도약 개구리와 NumPy 배열로 줄입니다.
10. 주석과 문서 문자열은 한국어로 씁니다. 변수 이름은 본문의 기호를 따르되 겹치지 않게 합니다(`Lag`, `Ham`, `qd`, `pq`, `Jm`(행렬 \(\mathbb J\)), `Jact`(작용 변수), `wang`(각 변수), `Lvec`(각운동량)). 라그랑지안과 각운동량을 한 상자에서 함께 `L`로 쓰지 않습니다.
11. **단위를 주석으로 밝힙니다.** 무차원으로 줄인 코드는 길이·시간·질량을 무엇으로 나누었는지(\(l\), \(\sqrt{l/g}\), \(m\))를 첫 주석에 적습니다.
12. **실제로 돌려 본 코드만 넣습니다.** 상자에 넣는 그대로 파일로 저장해 돌리고, 기대 출력은 나온 것을 그대로 붙입니다.
13. `pre` 안의 `<`, `>`, `&`는 `&lt;`, `&gt;`, `&amp;`로 씁니다.
14. 넓힌 결과에 닫힌 식이나 정확한 값이 있으면 코드 안에서 `# 검산:` `assert`로 견줍니다. **수치 적분에는 보존량(에너지, 각운동량, 심플렉틱 조건)의 오차를 함께 찍거나 `assert`합니다.**
15. **좌표의 순서를 주석에 적습니다.** 위상 공간 벡터가 \((q_1, \dots, q_n, p_1, \dots, p_n)\)인지 \((q_1, p_1, q_2, p_2, \dots)\)인지에 따라 \(\mathbb J\)의 꼴이 달라집니다. **이 책은 언제나 앞의 순서**이고(5-1절), 코드의 첫 주석에 `# xi = (q1..qn, p1..pn)`을 적습니다. 회전 행렬은 능동인지, 오일러 각의 순서가 무엇인지 적습니다.

**여러 장이 그대로 다시 적는 함수의 꼴**(기준 장과 6·7장이 쓴 뒤 11-0절에 실제 꼴을 적습니다. 그 전에는 이 꼴을 따릅니다)

```python
def pb(F, G, qs, ps):
    """푸아송 괄호 {F, G}. {q, p} = +1"""
    return sum(sp.diff(F, q)*sp.diff(G, p) - sp.diff(F, p)*sp.diff(G, q)
               for q, p in zip(qs, ps))

def leapfrog(dV, q, p, h, n, m=1.0):  # 꼴은 11-0절을 따른다
    """도약 개구리 한 걸음 (H = p^2/2 + V(q), force = -dV/dq)"""
    p = p + 0.5*h*force(q)
    q = q + h*p
    p = p + 0.5*h*force(q)
    return q, p
```

**몇 개를 두나**

- 모든 장에 손 계산 상자와 코드 상자가 **한 쌍 이상** 있습니다. 코드 상자는 장당 최대 3개이고, 코드 상자의 수는 손 계산 상자의 수를 넘지 않습니다.
- 모든 코드 상자에는 `data-check`가 있습니다.
- 손 계산 상자는 그것이 쓰는 이론 바로 뒤에, 코드 상자는 짝인 손 계산 상자 바로 뒤에(같은 절 안에) 둡니다.
- 장별 계획은 8절에 있습니다. `id`는 그대로 씁니다. 8절의 **기대 값**은 기획 때 실제로 계산한 것입니다(9절). 집필자의 값과 다르면 고치지 말고 보고서에 적습니다.

### 4-3. 상자와 콜아웃의 쓰임

- `box def`: 새 대상이나 새 용어의 정의, 모형(가정을 적음).
- `box thm`: 정리, 이름이 있는 공식. **정리 상자는 혼자 읽히게 씁니다.** 가정은 진술에 모두 넣고, 상자 밖에서 정의한 기호는 식 참조로 가리킵니다.
- `box ex`: 예제. **상자 제목에는 다루는 대상만 씁니다.**
- `box math`: 앞 책의 정리를 조건까지 한두 줄로 다시 적고 링크할 때 씁니다. 장당 1~3개이고(1·4·5·6장은 학부에 많이 기대므로 4개까지), 첫 문장에 앞 책 링크, 진술 2~5문장, 번호 없는 식 하나까지, 끝에 이 책에서 쓰는 꼴이나 표기 차이를 적습니다. 증명은 쓰지 않습니다. 한 문장으로 끝나는 인용은 상자 없이 본문에서 링크합니다.
- `callout tip`: 직관이나 기억하는 법.
- `callout warn`: 흔한 실수와 **교재마다 다른 관례**. 5-1절 표의 "다른 글"에 적힌 기호를 처음 쓰는 장은 이것으로 차이를 밝힙니다.
- `callout deep`: 범위 밖 주제, 엄밀성을 줄인 곳, 뒤 책으로 넘기는 주제. 넘기는 주제에는 `data-later="책-id"`를 답니다.
- **콜아웃에는 `id`를 달지 않고, 번호 식도 넣지 않습니다.**
- 상자 제목에는 영어를 넣지 않습니다. 영어는 용어가 본문에 처음 나오는 자리에서 병기합니다. 제목에 수식이 섞이면 제목 전체를 `<span>`으로 감쌉니다.

### 4-4. `id`와 참조

- **`id` 규칙**: 내용을 따서 영어 소문자와 하이픈으로 짓습니다. 접두어는 `def-`, `thm-`, `ex-`, `math-`, `calc-`, `code-`, `eq-`, `prob-`입니다.
  - 8절에 장마다 **미리 정한 `id`**가 있습니다. 다른 장과 다른 책이 링크를 걸 약속이므로 **이름을 바꾸지 않고 모두 만듭니다.** 다른 종류(예: 정리 대신 식)가 더 맞으면 보고서에 적습니다.
  - 8절에 없는 `id`는 자유롭게 더합니다. 다만 **책 전체에서 겹치지 않게** 장의 주제를 넣어 짓습니다. **앞 책에 이미 있는 이름과 같은 이름은 짓지 않습니다.** 서재의 장 파일에는 이미 `id`가 6천 개 넘게 있고, 역학의 말이 든 이름이 많습니다: `def-legendre-transform`, `eq-legendre-def`, `thm-lagrange-multiplier`, `thm-hamilton-principle`, `eq-hamilton-principle`, `eq-lagrange-equations`, `eq-generalized-momentum`, `eq-energy-function`, `eq-effective-potential`, `def-normal-mode`, `eq-normal-coordinates`, `def-inertia-tensor`, `eq-inertia-tensor`, `eq-principal-axes`, `def-euler-angles`, `eq-euler-angles`, `thm-euler-rotation`, `def-generator`, `thm-liouville`(복소 해석의 리우빌 정리), `thm-virial`, `eq-virial`, `def-runge-lenz-vector`, `eq-kepler-orbit`, `eq-rutherford-cross-section`, `thm-adiabatic`, `eq-poisson-evolution`, `eq-wave-equation`, `thm-noether-translation`, `def-action-symmetry`, `eq-pendulum-period`, `eq-bohr-sommerfeld`, `def-fixed-point-types`. 8절의 계획 `id`는 기획 때 서재의 `id` 전체(6,676개)와 상대성이론 가이드의 계획 `id`(672개)에 견주어 겹치지 않게 지었습니다(9절). 새 `id`를 지을 때는 `grep -rho 'id="새이름"' books/*/chapters`로 확인합니다.
- 식의 참조는 번호 `(3.5)`만 채워지므로 **앞에 "식"을 씁니다.**
- 상자와 문제의 참조는 종류 이름까지 채워지므로(`정리 3.1`, `손 계산 3.2`) **앞에 종류 이름을 쓰지 않습니다.**
- 참조 뒤의 조사는 채워질 번호의 끝소리에 맞춥니다(`(3.5)를`, `(3.11)을`). 장을 다 쓴 뒤 다시 확인합니다.
- `.formula` 하나에는 `\[ … \]` 블록 하나만 넣습니다. 여러 줄 식은 `aligned`로 한 블록에 넣습니다.
- 손 계산·코드·예제·정리 번호는 손으로 쓰지 않고 `a.ref`로 겁니다. 예외는 그림 번호와 코드 주석 안의 번호입니다.

### 4-5. 그림

- 그림 속 SVG는 테마 클래스(`t`, `t-dim`, `s-line`, `s-acc`, `s-acc2`, `f-surface`, `f-acc-soft` 등)를 써서 다크 모드에서도 보이게 합니다. **SVG `id`**는 `f{장}{그림}-이름` 꼴입니다(예: `f0602-arrow`).
- 크기: 그래프 한 장은 `viewBox` 너비 약 480, 두 장 나란히는 `div.fig-row` 안에 380×(215~290) 두 개, 작은 그림은 `div.fig-narrow` 안에 약 420×310입니다. 그림 하나만 놓을 때는 svg에 `style`로 최대 폭(640px 안팎)과 가운데 맞춤을 줍니다.
- **곡선은 실제 식으로 계산해 그립니다.** 위상 궤적, 분리선, 유효 퍼텐셜, 케플러 궤도, 팽이 축의 자취(장동의 고리), 공명 곡선, 푸앵카레 단면의 점, 분산 관계를 눈대중으로 그리지 않습니다. 좌표는 스크립트로 계산해 0.1px 단위로 넣고, 곡선은 `<clipPath>`로 자릅니다. **푸앵카레 단면과 표준 사상의 그림은 점이 많습니다.** 점은 `<path>` 하나에 `M x y h 0` 꼴로 이어 쓰거나 `<circle>` 수백 개까지로 하고, 그림 하나의 SVG가 25KB를 넘지 않게 점 수를 정합니다.
- **위상 평면의 약속**: 가로가 좌표 \(q\), 세로가 운동량 \(p\)입니다. 궤적은 `s-acc` 실선, 분리선은 `s-acc2` 굵은 선, 흐름의 방향은 작은 화살촉으로 표시합니다(위쪽 절반에서 오른쪽으로). 타원 고정점은 속 찬 점, 쌍곡 고정점은 ×표입니다. 학부 10장의 위상 평면은 세로가 각속도였습니다. 이 책은 운동량이라는 것을 6장에서 한 번 밝힙니다.
- **강체의 그림**: 공간 좌표계의 축은 `s-line`에 \(\hat{\mathbf e}_x, \hat{\mathbf e}_y, \hat{\mathbf e}_z\), 물체 좌표계의 축은 `s-acc`에 \(\hat{\mathbf e}_1, \hat{\mathbf e}_2, \hat{\mathbf e}_3\)입니다. 오일러 각의 그림에는 마디선을 점선으로 그리고 세 각이 어느 축 둘레의 회전인지 화살표로 표시합니다. 3차원 그림은 한 가지 사영(등각 사영에 가까운 것)으로 통일하고, 좌표를 스크립트로 사영해 넣습니다.
- SVG 글자의 위·아래 첨자는 `tspan`으로 쓰고, 유니코드 첨자 글자(₁₂₃)와 기본 다국어 평면 밖의 수학 글자는 쓰지 않습니다. 프라임(′)과 점(시간 미분)은 `font-family:var(--font)`인 `tspan`이나 글자 위에 따로 놓은 작은 원으로 씁니다.
- SVG 글자는 실제 글꼴에서 더 넓어지므로 오른쪽 여백을 10px 이상 둡니다. **SVG 안의 선과 글자는 viewBox 밖으로 나가지 않게 합니다.** 선과 겹치는 글자는 `<g style="paint-order:stroke;stroke:var(--bg-elev)…">`로 묶습니다. SVG `<use>`로 복제한 도형에는 클래스가 먹지 않으므로 `style`로 직접 적습니다.
- 캡션에서 색 이름을 쓰지 않고 그림 안 글자 표시로 가리킵니다. `aria-label`의 수치는 그림 속 글자, 캡션과 맞춥니다.
- **식의 너비**: 휴대폰(375px)에서 상자 안은 약 256px, 상자 속 접은 증명·풀이 안은 약 225px입니다. 식 두 개를 `\qquad`나 `\quad`로 한 줄에 잇지 않습니다. 긴 등식은 `aligned`로 줄을 나눕니다. **이 책에서 넘치기 쉬운 식**: 오일러 각으로 쓴 각속도의 세 성분, 대칭 팽이의 라그랑지안, 네 가지 생성 함수의 관계식 표, 2차 섭동의 식, 3×3 회전 행렬의 곱. 성분마다 줄을 나누거나 상자 밖 본문에 둡니다. 3×3 행렬 둘을 한 줄에 놓지 않습니다.
- 표는 `div.table-wrap > table`로 감쌉니다.
- 이 책에 자주 나오는 그림: 구속면과 가상 변위, 유효 퍼텐셜과 궤도, 산란의 충돌 매개변수와 각, 오일러 각, 팽이 축의 자취, 정규 모드의 모양, 위상 평면의 흐름과 분리선, 위상 공간의 덩어리가 모양을 바꾸며 넓이를 지키는 모습, 불변 원환면과 그 위의 감김, 공명 섬, 푸앵카레 단면, 사슬과 줄, 구속 면과 게이지 궤도.

## 5. 표기와 용어

고전역학은 교재마다 부호와 인수가 다릅니다. 이 절의 약속은 **기획 때 모두 계산으로 확인한 것**이고(9절), 집필 중에 바꾸지 않습니다. 바꿔야 할 까닭이 보이면 보고서에 적습니다. 다른 교재의 식을 참고할 때는 5-1절의 점검 값으로 그 교재의 관례를 먼저 가립니다.

### 5-1. 부호 관례 한눈에

| 항목 | 이 책의 약속 | 점검 값 (이것이 맞으면 이 책의 부호) |
|---|---|---|
| 위상 공간 좌표 | \(\xi = (q_1, \dots, q_n, p_1, \dots, p_n)\). 좌표가 먼저, 운동량이 뒤 | |
| 푸아송 괄호 | \(\{F, G\} = \sum_i\left(\dfrac{\partial F}{\partial q_i}\dfrac{\partial G}{\partial p_i} - \dfrac{\partial F}{\partial p_i}\dfrac{\partial G}{\partial q_i}\right)\). 이 책의 \(\{\,,\}\)는 **언제나** 푸아송 괄호 | \(\{q, p\} = +1\), \(\{x, L_z\} = -y\) |
| 시간 변화 | \(\dfrac{\mathrm dF}{\mathrm dt} = \{F, H\} + \dfrac{\partial F}{\partial t}\) | \(\dot q = \{q, H\} = \partial H/\partial p\), \(\dot p = \{p, H\} = -\partial H/\partial q\) |
| 심플렉틱 행렬 | \(\mathbb J = \begin{pmatrix} 0 & \mathbf 1_n \\ -\mathbf 1_n & 0\end{pmatrix}\), \(\mathbb J^{\mathsf T} = \mathbb J^{-1} = -\mathbb J\), \(\mathbb J^2 = -\mathbf 1\), \(\det\mathbb J = 1\) | \(\dot\xi = \mathbb J\,\nabla_\xi H\). 진동자에서 \(\mathbb J\nabla H = (p/m, -m\omega^2q)\) |
| 괄호의 행렬 꼴 | \(\{F, G\} = (\nabla_\xi F)^{\mathsf T}\,\mathbb J\,\nabla_\xi G\), \(\{\xi_a, \xi_b\} = \mathbb J_{ab}\) | |
| 정준 변환의 조건 | \(M = \partial(Q, P)/\partial(q, p)\)일 때 \(M\mathbb JM^{\mathsf T} = \mathbb J\) (심플렉틱 조건). 같은 말: \(M^{\mathsf T}\mathbb JM = \mathbb J\), \(\{Q_i, P_j\}_{q,p} = \delta_{ij}\) | 1 자유도에서는 \(\det M = 1\)과 같음 |
| 무한소 정준 변환 | 생성자 \(G\)가 만드는 변화는 \(\delta F = \epsilon\{F, G\}\). 곧 \(\delta q_i = \epsilon\,\partial G/\partial p_i\), \(\delta p_i = -\epsilon\,\partial G/\partial q_i\) | \(G = p_x\): \(\delta x = \epsilon\). \(G = L_z\): \(\delta x = -\epsilon y\), \(\delta y = \epsilon x\) (**반시계 방향의 능동 회전**). \(G = H\), \(\epsilon = \mathrm dt\): 시간 흐름 |
| 생성 함수 | \(F_1(q, Q, t)\): \(p = \partial F_1/\partial q\), \(P = -\partial F_1/\partial Q\). \(F_2(q, P, t)\): \(p = \partial F_2/\partial q\), \(Q = \partial F_2/\partial P\). \(F_3(p, Q, t)\): \(q = -\partial F_3/\partial p\), \(P = -\partial F_3/\partial Q\). \(F_4(p, P, t)\): \(q = -\partial F_4/\partial p\), \(Q = \partial F_4/\partial P\). 넷 모두 \(K = H + \partial F/\partial t\) | 항등 변환은 \(F_2 = \sum q_iP_i\). 진동자: \(F_1 = \tfrac12m\omega q^2\cot Q\)가 \(q = \sqrt{2P/m\omega}\sin Q\), \(p = \sqrt{2m\omega P}\cos Q\), \(K = \omega P\)를 줌 |
| 생성 함수 사이의 관계 | \(p\,\mathrm dq - H\,\mathrm dt = P\,\mathrm dQ - K\,\mathrm dt + \mathrm dF_1\). \(F_2 = F_1 + QP\), \(F_3 = F_1 - qp\), \(F_4 = F_1 - qp + QP\) | 무한소 변환: \(F_2 = qP + \epsilon G(q, P)\) |
| 해밀턴-야코비 | 주함수 \(S(q, \alpha, t)\)는 \(K = 0\)으로 보내는 2종 생성 함수: \(\dfrac{\partial S}{\partial t} + H\!\left(q, \dfrac{\partial S}{\partial q}, t\right) = 0\), \(p = \partial S/\partial q\), \(\beta = \partial S/\partial\alpha\). \(H\)가 시간에 기대지 않으면 \(S = W(q, \alpha) - Et\) | 자유 입자의 끝점 함수 \(S_{\mathrm{cl}} = m(q - q_0)^2/(2t)\): \(\partial S/\partial q = p\), \(\partial S/\partial q_0 = -p_0\), \(\partial S/\partial t = -E\) |
| 작용 변수 | \(J = \dfrac1{2\pi}\oint p\,\mathrm dq\). **\(2\pi\)로 나눕니다** | 진동자: \(J = E/\omega\). 위상 평면에서 궤도가 두르는 넓이는 \(2\pi J\) |
| 각 변수 | \(w = \partial W/\partial J\), 한 주기에 \(2\pi\) 늘어남, \(\dot w = \omega(J) = \partial H/\partial J\) | \(\omega\)는 각진동수(rad/s)이고 주기는 \(2\pi/\omega\) |
| 심플렉틱 형식 (7장 8절과 그 뒤의 콜아웃에서만) | \(\omega = \sum_i\mathrm dq_i\wedge\mathrm dp_i = -\mathrm d\theta\), \(\theta = \sum_ip_i\,\mathrm dq_i\)는 정준 1-형식. 해밀턴 벡터장은 \(\iota_{X_H}\omega = \mathrm dH\)로 정의 | \(X_H = \dfrac{\partial H}{\partial p_i}\dfrac{\partial}{\partial q_i} - \dfrac{\partial H}{\partial q_i}\dfrac{\partial}{\partial p_i}\), \(\{F, G\} = \omega(X_F, X_G) = X_G[F]\). \(\omega\)의 성분 행렬은 \(\mathbb J\) |
| 회전 | **능동 회전.** \(R_z(\alpha)\)는 벡터를 \(z\)축 둘레로 반시계로 \(\alpha\)만큼 돌림(학부 7장과 같음). 생성자 \((L_k)_{ij} = -\varepsilon_{kij}\), \(R = e^{\alpha\,\hat{\mathbf n}\cdot\mathbf L}\) | \(R_z(90°)\hat{\mathbf e}_x = \hat{\mathbf e}_y\) |
| 오일러 각 | **zyz**: \(R = R_z(\phi)R_y(\theta)R_z(\psi)\). \(\mathbf r_{\text{공간}} = R\,\mathbf r_{\text{물체}}\) (5-4절) | 물체 3축의 공간 방향이 \((\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)\) |
| 각운동량의 괄호 | 공간 성분 \(\{L_i, L_j\} = +\varepsilon_{ijk}L_k\). 물체 성분 \(\{\Pi_i, \Pi_j\} = -\varepsilon_{ijk}\Pi_k\). \(\{L_i, \Pi_j\} = 0\) | 오일러 방정식 \(\dot\Pi_1 = \{\Pi_1, H\} = \dfrac{I_2 - I_3}{I_2I_3}\Pi_2\Pi_3\) |
| 케플러 문제 | \(V = -\kappa/r\) (\(\kappa > 0\)이 인력). 룽게-렌츠 벡터 \(\mathbf A = \tfrac1m\mathbf p\times\mathbf L - \kappa\hat{\mathbf r}\) (5-5절) | \(\mathbf A\)는 근일점을 향하고 \(\lvert\mathbf A\rvert = \kappa e\) |
| 뇌터 보존량 | \(t \to t + \epsilon\tau\), \(q_i \to q_i + \epsilon\xi_i\)에서 \(\delta(L\,\mathrm dt) = \epsilon\,\mathrm dK\)이면 \(Q = \sum_ip_i\xi_i - h\tau - K\)가 보존 (5-3절) | 공간 병진 \(\xi = 1\): \(Q = p\). 시간 병진 \(\tau = 1\): \(Q = -h\). 갈릴레이 부스트 \(\xi = t\), \(K = mx\): \(Q = pt - mx\) |
| 장 | \(\pi = \partial\mathcal L/\partial\dot u\), \(\mathcal H = \pi\dot u - \mathcal L\), \(\{u(x), \pi(y)\} = \delta(x - y)\) (5-7절) | 줄: \(\pi = \mu\dot u\). 전체 파동 운동량 \(P = -\int\pi u_x\,\mathrm dx\)가 \(\delta u = \epsilon\{u, P\} = -\epsilon u_x\), 곧 **파형을 \(+x\)로 \(\epsilon\)만큼 옮김** |
| 구속계 | 약한 등호 \(\approx\), \(H_T = H_c + u^a\chi_a\), 디랙 괄호 \(\{F, G\}_D = \{F, G\} - \{F, \chi_a\}(C^{-1})^{ab}\{\chi_b, G\}\), \(C_{ab} = \{\chi_a, \chi_b\}\) (5-7절) | 구면 위의 입자: \(\{x_i, p_j\}_D = \delta_{ij} - x_ix_j/r^2\) |
| 계량 (13장 8절에서만) | \((-,+,+,+)\). DECISIONS.md 7-4절 | 상대론적 입자의 구속 \(p_\mu p^\mu + m^2c^2 \approx 0\) |

- **다른 글의 관례**: 기획 때 직접 읽어 확인한 것은 Tong의 강의록 4장뿐이고, 위 표의 푸아송 괄호, \(\mathbb J\), 1종 생성 함수, 작용 변수의 \(\tfrac1{2\pi}\)가 이 책과 같았습니다(1-5절). 그 밖의 교재가 어떤 관례를 쓰는지는 **기억에 기댄 것이므로 본문에 교재 이름을 붙여 단정하지 않습니다.** `callout warn`에는 "오일러 각을 zxz로 잡는 교재가 많다", "작용 변수를 \(\oint p\,\mathrm dq\)로(\(2\pi\) 없이) 정의하고 각 변수의 주기를 1로 잡는 교재가 있다", "푸아송 괄호나 심플렉틱 형식의 부호를 반대로 잡는 글이 있다", "룽게-렌츠 벡터를 \(\mathbf p\times\mathbf L - m\kappa\hat{\mathbf r}\)로 쓰는 글이 있다"처럼 **차이의 내용과 옮기는 법**을 적습니다.
- 부호 약속을 처음 쓰는 장(6장: \(\mathbb J\)와 해밀턴 방정식, 7장: 괄호와 생성 함수, 4장: 오일러 각, 9장: \(2\pi\), 13장: 디랙 괄호)은 점검 값을 본문에서 한 번 실제로 계산해 보입니다.

### 5-2. 단위와 상수

- **SI 단위를 씁니다.** \(c = 1\), \(\hbar = 1\)을 쓰지 않습니다. 3장의 알파 산란만 MeV와 fm을 함께 씁니다(\(e^2/4\pi\varepsilon_0 = 1.439964\ \mathrm{MeV\,fm}\). 양자역학 13장의 `ex-gold-foil-rutherford`가 같은 값을 씁니다).
- **무차원으로 줄일 때**는 그 자리에 무엇으로 나누었는지를 적습니다. 꿰는 예의 약속은 8절 머리에 있습니다(진자: \(ml^2 = mgl = 1\), 케플러: \(m = \kappa = 1\)과 \(a = 1\), 대칭 팽이: \(I_1 = Mgl = 1\)).
- 각은 라디안으로 계산하고, 읽기 쉬운 값은 도를 함께 적습니다(\(\theta_0 = \pi/3 = 60°\)). 진동수는 **각진동수 \(\omega\)(rad/s)**가 기본이고, 헤르츠는 \(f = \omega/2\pi\)로 따로 적습니다.
- 상수: 표준 중력 \(g = 9.80665\ \mathrm{m/s^2}\)(정의값), 지구의 자전 각속도 \(\Omega_\oplus = 7.2921\times10^{-5}\ \mathrm{rad/s}\)(항성일 86164.1 s), 만유인력 상수 \(G = 6.674\times10^{-11}\ \mathrm{m^3kg^{-1}s^{-2}}\). 그 밖의 측정값(행성 자료, 분자 상수, 탄성 상수)은 집필자가 출처를 확인해 적고, 확인하지 못하면 "대표적인 값"이라고 밝혀 어림수로 씁니다.
- 유효 숫자: 손 계산과 코드가 견주는 값은 **여섯 자리 안팎**(8절의 기대 값 그대로), 물리적 크기를 말하는 값은 세 자리입니다.

### 5-3. 라그랑주 역학의 기호 (1·2·5장과 책 전체)

| 대상 | 기호 | 비고 |
|---|---|---|
| 일반화 좌표, 속도 | \(q_i\), \(\dot q_i\) (\(i = 1, \dots, n\)). 자유도 \(n\) | 입자의 번호는 \(a, b\)(\(\mathbf r_a\), \(m_a\)), 입자 수는 \(N\). 합 기호를 적습니다(아인슈타인 규약은 4장의 \(\varepsilon_{ijk}\)와 13장 8절에서만 쓰고, 쓴다고 밝힘) |
| 라그랑지안, 작용 | \(L(q, \dot q, t) = T - V\), \(S[q] = \int_{t_1}^{t_2}L\,\mathrm dt\) | 운동 에너지 \(T\), 퍼텐셜 \(V\)(유효 퍼텐셜 \(V_{\mathrm{eff}}\)). 속도에 기대는 퍼텐셜은 \(U(q, \dot q, t)\) |
| 정준(일반화) 운동량 | \(p_i = \partial L/\partial\dot q_i\) | **소문자.** 전자기장 속에서는 정준 운동량 \(\mathbf p = m\mathbf v + q_e\mathbf A\)와 운동학적 운동량 \(m\mathbf v\)를 말로 가름. 전하는 \(q_e\)(일반화 좌표 \(q\)와 구별) |
| 에너지 함수 | \(h(q, \dot q, t) = \sum_ip_i\dot q_i - L\) | 속도의 함수일 때는 \(h\), 운동량의 함수로 바꾼 것이 \(H(q, p, t)\). 값으로서의 에너지는 \(E\) |
| 일반화 힘 | \(Q_i\). 구속력의 몫은 \(Q_i^{\mathrm c}\) | 뇌터 보존량 \(Q\)와 한 절에 함께 나오면 보존량을 \(\mathcal Q\)로 |
| 구속 | 홀로노믹 \(f_\alpha(q, t) = 0\) (\(\alpha = 1, \dots, k\)), 속도에 선형인 구속 \(\sum_ia_{\alpha i}\dot q_i + a_{\alpha t} = 0\). 승수 \(\lambda_\alpha\) | 승수의 부호: \(\dfrac{\mathrm d}{\mathrm dt}\dfrac{\partial L}{\partial\dot q_i} - \dfrac{\partial L}{\partial q_i} = \sum_\alpha\lambda_\alpha\dfrac{\partial f_\alpha}{\partial q_i}\). 곧 \(L + \sum\lambda_\alpha f_\alpha\)를 변분. 구속력은 \(Q_i^{\mathrm c} = \sum\lambda_\alpha\partial f_\alpha/\partial q_i\) |
| 가상 변위, 변분 | \(\delta\mathbf r_a\), \(\delta q_i\). 무한소 매개변수 \(\epsilon\)(`\epsilon`) | 실제 변위 \(\mathrm d\mathbf r\)와 구별. 레비치비타 기호는 \(\varepsilon_{ijk}\)(`\varepsilon`) |
| 뇌터 정리 | 변환 \(t \to t + \epsilon\tau(q, t)\), \(q_i \to q_i + \epsilon\xi_i(q, t)\), 전미분 함수 \(K(q, t)\) | 5-1절. \(\xi\)는 7장부터 위상 공간 좌표이기도 함(겹침 표) |
| 레일리 흩어지기 함수 | \(\mathcal F = \tfrac12\sum c_{ij}\dot q_i\dot q_j\), 운동 방정식의 우변에 \(-\partial\mathcal F/\partial\dot q_i\) | 에너지 손실률 \(\mathrm dh/\mathrm dt = -2\mathcal F\) |
| 미소 진동 (5장) | 평형 \(q^{(0)}\), 어긋남 \(\eta_i\), \(T = \tfrac12\dot\eta^{\mathsf T}\mathsf M\dot\eta\), \(V = \tfrac12\eta^{\mathsf T}\mathsf K\eta\), \(\mathsf K\mathbf a = \omega^2\mathsf M\mathbf a\), 정규 좌표 \(\zeta_r\), 모드 번호 \(r, s\) | 행렬은 `\mathsf`. 학부 8장은 \(M, K\)를 이탤릭으로 적었음. 자이로 항의 반대칭 행렬은 \(\mathsf G\) |
| 진자 | 길이 \(l\), 질량 \(m\), 각 \(\theta\)(해밀턴 쪽 장에서는 \(q\)), 작은 진폭의 각진동수 \(\omega_0 = \sqrt{g/l}\), 진폭 \(\theta_0\) | 길이를 \(L\)이나 \(\ell\)로 적지 않음 |
| 주기 | \(T\)에 **반드시 아래 첨자**: \(T_0\)(작은 진폭), \(T_{\mathrm{osc}}\), \(T_r\)(지름 운동), \(T_\theta\)(장동) | 아래 첨자가 없는 \(T\)는 언제나 운동 에너지 |

### 5-4. 강체 (4장과 7·9장의 팽이)

- **두 좌표계**: 공간 좌표계(관성계)의 축은 \(\hat{\mathbf e}_x, \hat{\mathbf e}_y, \hat{\mathbf e}_z\), 물체 좌표계(물체에 붙은 주축)의 축은 \(\hat{\mathbf e}_1, \hat{\mathbf e}_2, \hat{\mathbf e}_3\)입니다. 한 벡터의 공간 성분(세로 벡터 \(\mathbf r_{\mathrm s}\))과 물체 성분(\(\mathbf r_{\mathrm b}\))은 \(\mathbf r_{\mathrm s} = R\,\mathbf r_{\mathrm b}\)로 이어집니다. \(R\)의 열이 물체 축의 공간 성분입니다.
- **각속도**: \(\dot RR^{\mathsf T} = [\boldsymbol\omega_{\mathrm s}]_\times\), \(R^{\mathsf T}\dot R = [\boldsymbol\omega_{\mathrm b}]_\times\), \(([\mathbf a]_\times)_{ij} = -\varepsilon_{ijk}a_k\)(곧 \([\mathbf a]_\times\mathbf b = \mathbf a\times\mathbf b\)), \(\boldsymbol\omega_{\mathrm s} = R\,\boldsymbol\omega_{\mathrm b}\). 물체 성분은 \(\omega_1, \omega_2, \omega_3\), 공간 성분은 \(\omega_x, \omega_y, \omega_z\)로 적습니다.
- **오일러 각**(zyz, 능동): \(R = R_z(\phi)R_y(\theta)R_z(\psi)\), \(0 \le \phi < 2\pi\), \(0 \le \theta \le \pi\), \(0 \le \psi < 2\pi\). \(\phi\)는 세차각, \(\theta\)는 장동각(물체 3축이 공간 \(z\)축에서 기운 각), \(\psi\)는 자전각입니다. 마디선은 \(\hat{\mathbf e}_z\times\hat{\mathbf e}_3\) 방향, 곧 \(\hat{\mathbf e}_{y'} = (-\sin\phi, \cos\phi, 0)\)이고 \(\dot\theta\)는 이 축 둘레의 회전입니다(zyz에서는 마디선이 가운데 회전의 \(y\)축, zxz에서는 \(x\)축). 기획 때 SymPy로 확인한 각속도:
  - 물체 성분: \(\omega_1 = \dot\theta\sin\psi - \dot\phi\sin\theta\cos\psi\), \(\omega_2 = \dot\theta\cos\psi + \dot\phi\sin\theta\sin\psi\), \(\omega_3 = \dot\psi + \dot\phi\cos\theta\)
  - 공간 성분: \(\omega_x = -\dot\theta\sin\phi + \dot\psi\sin\theta\cos\phi\), \(\omega_y = \dot\theta\cos\phi + \dot\psi\sin\theta\sin\phi\), \(\omega_z = \dot\phi + \dot\psi\cos\theta\)
  - 어느 순서든 \(\omega_1^2 + \omega_2^2 = \dot\theta^2 + \dot\phi^2\sin^2\theta\)이고 \(\omega_3\)는 같으므로, **대칭 팽이의 라그랑지안은 zxz와 같은 꼴**입니다: \(L = \tfrac12I_1(\dot\theta^2 + \dot\phi^2\sin^2\theta) + \tfrac12I_3(\dot\psi + \dot\phi\cos\theta)^2 - Mgl\cos\theta\).
  - 양자역학 5장의 \((\alpha, \beta, \gamma)\)와 같은 순서이고 글자만 다릅니다. 4장 3절이 `callout warn`으로 zxz와의 대응을 적습니다: \(R_y(\theta) = R_z(\tfrac\pi2)R_x(\theta)R_z(-\tfrac\pi2)\)이므로 \(\phi_{zxz} = \phi + \tfrac\pi2\), \(\psi_{zxz} = \psi - \tfrac\pi2\)이고 \(\theta\)는 같습니다(기획 때 행렬을 곱해 확인).
- **관성**: 관성 텐서 \(\mathsf I\)(성분 \(I_{ij}\)), 주 관성 모멘트 \(I_1, I_2, I_3\). 대칭 팽이는 \(I_1 = I_2 \ne I_3\). 질량 \(M\), 고정점에서 질량 중심까지의 거리 \(l\).
- **각운동량**: 벡터 \(\mathbf L\), 공간 성분 \(L_x, L_y, L_z\)(괄호 관계에서는 \(L_i\)), **물체 성분은 \(\Pi_i = I_i\omega_i\)**, 크기는 \(\ell\). 라그랑지안 \(L\)과 한 식에 함께 나오면 각운동량의 성분에 반드시 첨자를 붙이고, 크기는 \(\ell\)로 적습니다. 진자의 길이 \(l\)과 \(\ell\)이 한 절에 나오면 각운동량을 \(p_\phi\)로 적습니다.
- **오일러 방정식**: \(I_1\dot\omega_1 = (I_2 - I_3)\omega_2\omega_3 + N_1\)과 순환. 토크는 \(\mathbf N\). 물체 좌표계에서 본 벡터의 변화율은 \((\mathrm d\mathbf G/\mathrm dt)_{\mathrm s} = (\mathrm d\mathbf G/\mathrm dt)_{\mathrm b} + \boldsymbol\omega\times\mathbf G\).
- **대칭 팽이의 보존량**: \(p_\psi = I_3(\dot\psi + \dot\phi\cos\theta) = I_3\omega_3\), \(p_\phi = I_1\dot\phi\sin^2\theta + p_\psi\cos\theta\), \(E' = E - p_\psi^2/2I_3 = \tfrac12I_1\dot\theta^2 + V_{\mathrm{eff}}(\theta)\), \(V_{\mathrm{eff}} = \dfrac{(p_\phi - p_\psi\cos\theta)^2}{2I_1\sin^2\theta} + Mgl\cos\theta\). \(u = \cos\theta\).
- **회전 좌표계**(4장 8절): 좌표계의 각속도 \(\boldsymbol\Omega\), 코리올리 힘 \(-2m\boldsymbol\Omega\times\mathbf v'\), 원심력 \(-m\boldsymbol\Omega\times(\boldsymbol\Omega\times\mathbf r')\), 위도 \(\lambda_{\mathrm{lat}}\)(승수 \(\lambda\)와 구별).

### 5-5. 중심력과 케플러 문제 (3장과 2·7·8·9·10장)

| 대상 | 기호 | 비고 |
|---|---|---|
| 두 물체 | 질량 \(m_1, m_2\), 전체 \(M = m_1 + m_2\), 환산 질량 \(\mu = m_1m_2/M\). **환산한 뒤의 한 물체 문제에서는 질량을 \(m\)으로 적음** | \(\mu\)는 12장에서 선밀도. 3장 1절에서 "뒤로는 \(m\)"이라고 밝힘 |
| 평면 극좌표 | \((r, \phi)\). 각운동량의 크기 \(\ell = mr^2\dot\phi\) | 학부 21장은 \(\ell_z\)로 적었음 |
| 유효 퍼텐셜 | \(V_{\mathrm{eff}}(r) = V(r) + \ell^2/(2mr^2)\) | |
| 비네 방정식 | \(u = 1/r\): \(\dfrac{\mathrm d^2u}{\mathrm d\phi^2} + u = -\dfrac{m}{\ell^2}\dfrac{\mathrm dV}{\mathrm du}\) | 12장의 변위 \(u(x, t)\), 팽이의 \(u = \cos\theta\)와 글자가 겹침. 장이 달라 부딪히지 않음 |
| 케플러 퍼텐셜 | \(V = -\kappa/r\). 중력이면 \(\kappa = Gm_1m_2\), 쿨롱 척력이면 \(\kappa = -q_1q_2/4\pi\varepsilon_0 < 0\) | 용수철 상수 \(k\), 파수 \(k\)와 구별하려고 \(\kappa\) |
| 궤도 | \(r = \dfrac{p}{1 + e\cos(\phi - \phi_0)}\), 반통경 \(p = \ell^2/(m\kappa)\), 이심률 \(e = \sqrt{1 + 2E\ell^2/(m\kappa^2)}\), 긴반지름 \(a = -\kappa/(2E)\), 짧은반지름 \(b = a\sqrt{1 - e^2}\), 주기 \(T_{\mathrm{orb}} = 2\pi\sqrt{ma^3/\kappa}\) | 반통경 \(p\)는 운동량과 글자가 겹침. 3장 밖에서는 \(\ell^2/(m\kappa)\)로 풀어 씀. \(\phi_0 = 0\)이면 근일점이 \(+x\)축 |
| 근점각 | 진근점각 \(\phi - \phi_0\), 이심 근점각 \(\psi_E\), 평균 근점각 \(M_{\mathrm a} = \omega t\). 케플러 방정식 \(M_{\mathrm a} = \psi_E - e\sin\psi_E\) | |
| 룽게-렌츠 벡터 | \(\mathbf A = \tfrac1m\mathbf p\times\mathbf L - \kappa\hat{\mathbf r}\) | 양자역학 8장과 같은 규격화. \(\lvert\mathbf A\rvert = \kappa e\), \(\mathbf A\cdot\mathbf L = 0\), \(A^2 = \kappa^2 + 2H\ell^2/m\) |
| \(\mathbf L\)과 \(\mathbf A\)의 괄호 (7장 7절) | \(\{L_i, A_j\} = \varepsilon_{ijk}A_k\), \(\{A_i, A_j\} = -\dfrac{2H}m\varepsilon_{ijk}L_k\). \(E < 0\)에서 \(\mathbf D = \mathbf A\sqrt{m/(-2H)}\)로 놓으면 \(\{D_i, D_j\} = \varepsilon_{ijk}L_k\) | \(H = -\dfrac{m\kappa^2}{2(L^2 + D^2)}\). 양자역학 8장은 \(\mathbf K\)로 적었음(이 책의 \(K\)는 새 해밀토니안이라 \(\mathbf D\)) |
| 산란 | 충돌 매개변수 \(b\), 산란각 \(\Theta\)(질량 중심계), 실험실계 산란각 \(\vartheta_{\mathrm{lab}}\), 미분 단면적 \(\dfrac{\mathrm d\sigma}{\mathrm d\Omega} = \dfrac{b}{\sin\Theta}\left\lvert\dfrac{\mathrm db}{\mathrm d\Theta}\right\rvert\) | 러더퍼드: \(b = \dfrac{\lvert\kappa\rvert}{2E}\cot\dfrac\Theta2\), \(\dfrac{\mathrm d\sigma}{\mathrm d\Omega} = \left(\dfrac{\kappa}{4E}\right)^2\dfrac1{\sin^4(\Theta/2)}\). 가장 가까운 거리(정면 충돌) \(d = \lvert\kappa\rvert/E\) |

### 5-6. 해밀턴 역학의 기호 (6~11장)

| 대상 | 기호 | 비고 |
|---|---|---|
| 해밀토니안, 새 해밀토니안 | \(H(q, p, t)\), \(K(Q, P, t)\) | 라우스 함수는 \(\mathcal R\)(순환 좌표만 르장드르 변환: \(\mathcal R = \sum_{\text{순환}}p_i\dot q_i - L\)) |
| 위상 공간의 작용 | \(S[q, p] = \int(\sum_ip_i\dot q_i - H)\,\mathrm dt\) | \(q\)의 끝점만 고정 |
| 위상 흐름 | \(\Phi_t\): \(\xi(0) \mapsto \xi(t)\). 위상 부피 \(\mathrm d^nq\,\mathrm d^np\), 분포 \(\rho(q, p, t)\), 리우빌 방정식 \(\partial\rho/\partial t = -\{\rho, H\}\) | |
| 적분기 | 걸음 크기 \(h\)(이 절에서 에너지 함수 \(h\)는 나오지 않음), \(n\)번째 값 \(q_n, p_n\) | |
| 새 변수, 상수 | \(Q_i, P_i\). 해밀턴-야코비의 분리 상수 \(\alpha_i\), 그 짝 \(\beta_i = \partial S/\partial\alpha_i\) | |
| 주함수, 특성 함수 | \(S(q, \alpha, t)\), \(W(q, \alpha)\). 끝점의 함수로 본 작용은 \(S_{\mathrm{cl}}(q, t; q_0, t_0)\) | 양자역학 4장은 같은 것을 \(S_{\mathrm{cl}}\)로 적었음 |
| 작용-각 변수 | \(J_i\), \(w_i\), \(\omega_i = \partial H/\partial J_i\). 분리선의 작용 \(J_{\mathrm{sx}}\) | 각 변수를 \(\theta\)나 \(\phi\)로 적지 않음(좌표와 겹침). 작용을 \(I\)로 적지 않음(관성 모멘트). 타원 적분은 \(K(k)\), \(E(k)\), 모듈러스 \(k\)(매개변수 \(m = k^2\) 꼴은 쓰지 않음. `mpmath.ellipk(k**2)`임을 코드 주석에 적음) |
| 단열 불변량 | 느린 매개변수 \(\lambda(t)\), 변화의 시간 척도 \(T_\lambda\) | 하네이 각 \(\Delta w_{\mathrm H}\) |
| 섭동론 (10장) | \(H = H_0(J) + \epsilon H_1(w, J) + \dots\), 새 변수 \(\bar w, \bar J\), 생성 함수 \(F_2 = w\cdot\bar J + \epsilon S_1(w, \bar J) + \epsilon^2S_2\), 새 해밀토니안 \(K = K_0 + \epsilon K_1 + \epsilon^2K_2\), 각에 대한 평균 \(\langle\,\cdot\,\rangle\), 푸리에 성분 \(H_{1,\mathbf k}\), 공명 조건 \(\mathbf k\cdot\boldsymbol\omega = 0\) | 1차: \(K_1 = \langle H_1\rangle\), \(\boldsymbol\omega\cdot\partial S_1/\partial\mathbf w = -(H_1 - \langle H_1\rangle)\), \(S_1 = \sum_{\mathbf k \ne 0}\dfrac{\mathrm i\,H_{1,\mathbf k}}{\mathbf k\cdot\boldsymbol\omega}e^{\mathrm i\mathbf k\cdot\mathbf w}\). 2차(1 자유도): \(K_2 = \left\langle\dfrac{\partial H_1}{\partial J}\dfrac{\partial S_1}{\partial w} + \dfrac12\dfrac{\partial\omega}{\partial J}\left(\dfrac{\partial S_1}{\partial w}\right)^2\right\rangle\) |
| 사상 (11장) | 표준 사상 \(p_{n+1} = p_n + K\sin\theta_n\), \(\theta_{n+1} = \theta_n + p_{n+1}\) (둘 다 \(\bmod 2\pi\)). 접선 사상(야코비 행렬) \(\mathsf M\), 잔류 \(R = (2 - \operatorname{tr}\mathsf M)/4\), 리아푸노프 지수 \(\lambda_{\mathrm L}\), 회전수 \(\nu\) | 이 장에서 \(K\)는 사상의 매개변수. 새 해밀토니안은 나오지 않음. \(0 < R < 1\)이면 타원 |
| 헤논-하일스 | \(H = \tfrac12(p_x^2 + p_y^2) + \tfrac12(x^2 + y^2) + x^2y - \tfrac13y^3\). 단면은 \(x = 0\), \(p_x > 0\)에서 \((y, p_y)\) | 탈출 에너지 \(\tfrac16\) |

### 5-7. 장과 구속계의 기호 (12·13장)

| 대상 | 기호 | 비고 |
|---|---|---|
| 사슬 | 입자 질량 \(m\), 용수철 상수 \(k\), 간격 \(a\), \(j\)번째 변위 \(u_j\). \(\omega(k_{\mathrm w}) = 2\sqrt{k/m}\,\lvert\sin(k_{\mathrm w}a/2)\rvert\) | 용수철 상수와 파수가 함께 나오는 5·12장에서는 **파수를 \(k_{\mathrm w}\)**로 적음. 줄만 나오는 절에서는 \(k\)를 파수로 써도 되지만 첫머리에 밝힘 |
| 줄 | 변위 \(u(x, t)\), 선밀도 \(\mu\), 장력 \(\tau\), 파동 속력 \(c = \sqrt{\tau/\mu}\)(빛의 속력이 아님), 길이 \(\ell_{\mathrm s}\) | 연속 극한: \(m/a \to \mu\), \(ka \to \tau\). 학부 21장은 장력을 \(T\)로 적었음 |
| 밀도 | 라그랑지안 밀도 \(\mathcal L = \tfrac12\mu u_t^2 - \tfrac12\tau u_x^2\), 운동량 밀도 \(\pi = \partial\mathcal L/\partial u_t = \mu u_t\), 해밀토니안 밀도 \(\mathcal H = \dfrac{\pi^2}{2\mu} + \tfrac12\tau u_x^2\) | 편미분은 \(u_t, u_x\) 또는 \(\partial_tu, \partial_xu\). 일반 장은 \(\varphi\)(`\varphi`). 범함수 미분은 \(\delta F/\delta u(x)\) |
| 장의 괄호 | \(\{F, G\} = \displaystyle\int\mathrm dx\left(\frac{\delta F}{\delta u(x)}\frac{\delta G}{\delta\pi(x)} - \frac{\delta F}{\delta\pi(x)}\frac{\delta G}{\delta u(x)}\right)\), \(\{u(x), \pi(y)\} = \delta(x - y)\) | 해밀턴 방정식 \(\dot u = \delta H/\delta\pi\), \(\dot\pi = -\delta H/\delta u\) |
| 흐름 | 에너지 밀도 \(\mathcal E = \mathcal H\), 에너지 흐름 \(S_{\mathcal E} = -\tau u_tu_x\), 파동 운동량 밀도 \(g = -\pi u_x = -\mu u_tu_x\) | \(\partial_t\mathcal E + \partial_xS_{\mathcal E} = 0\), \(\partial_tg + \partial_x\mathcal E = 0\). 오른쪽으로 가는 파동에서 \(S_{\mathcal E} = c\,\mathcal E\), \(g = \mathcal E/c\). 전자기학 13장의 정준 텐서로는 \(\Theta^{00} = \mathcal E\), \(\Theta^{0x} = g\)에 해당(그 장의 부호 약속에서) |
| 모드 | \(u = \sum_nq_n(t)\sqrt{2/\ell_{\mathrm s}}\sin(n\pi x/\ell_{\mathrm s})\), \(H = \sum_n\left(\dfrac{p_n^2}{2\mu} + \tfrac12\mu\omega_n^2q_n^2\right)\), \(\omega_n = n\pi c/\ell_{\mathrm s}\) | 양 끝 고정 |
| 탄성체 | 변위 \(\mathbf u(\mathbf x, t)\), 변형 \(e_{ij} = \tfrac12(\partial_iu_j + \partial_ju_i)\), 라메 상수 \(\lambda_{\mathrm e}, \mu_{\mathrm e}\), 밀도 \(\rho\), \(c_L = \sqrt{(\lambda_{\mathrm e} + 2\mu_{\mathrm e})/\rho}\), \(c_T = \sqrt{\mu_{\mathrm e}/\rho}\) | 영률 \(Y\)(에너지 \(E\)와 구별), 푸아송 비 \(\nu_{\mathrm P}\) |
| 사인-고든 | \(\mathcal L = \tfrac12u_t^2 - \tfrac12u_x^2 - (1 - \cos u)\) (무차원), 꺾임 \(u = 4\arctan e^{(x - vt)/\sqrt{1 - v^2}}\) | 정지 꺾임의 에너지 8 |
| 구속 | 구속 함수 \(\chi_a(q, p) \approx 0\). 라그랑지안에서 바로 나오는 것이 **1차 구속**(primary), 일관성 조건에서 나오는 것이 **2차 구속**(secondary). 다른 모든 구속과의 괄호가 약하게 0이면 **1종**(first class), 아니면 **2종**(second class) | "1차/2차"와 "1종/2종"은 서로 다른 분류. 본문에서 처음 쓸 때 영어를 병기하고 표로 견줌. 1종 구속의 수 \(F\), 2종의 수 \(S\)(짝수), 물리적 자유도 \(\tfrac12(2n - 2F - S)\) |
| 약한 등호 | \(F \approx G\): 구속 면 위에서 같음. **괄호를 모두 계산한 뒤에** 구속을 넣음 | `\approx`. 어림의 뜻으로는 `\simeq`나 말("약")을 씀(13장 안에서만의 규칙) |
| 해밀토니안 | 정준 \(H_c = \sum p\dot q - L\), 전체 \(H_T = H_c + u^a\chi_a\)(1차 구속만 더함, \(u^a\)는 정해지지 않은 승수), 확장 \(H_E\)(1종 2차 구속까지 더함) | 헤세 행렬 \(W_{ij} = \partial^2L/\partial\dot q_i\partial\dot q_j\) |
| 괄호 행렬, 디랙 괄호 | \(C_{ab} = \{\chi_a, \chi_b\}\)(2종 구속끼리), \(\{F, G\}_D\) (5-1절) | \(\{F, \chi_a\}_D = 0\)이 모든 \(F\)에 성립 |
| 게이지 | 게이지 생성자 \(G[\epsilon] = \epsilon^a\chi_a\)(1종), 게이지 고정 조건 \(\gamma_a \approx 0\) | |
| 맥스웰 장 (13장 7절, SI) | \(\mathcal L = \tfrac{\varepsilon_0}2\mathbf E^2 - \tfrac1{2\mu_0}\mathbf B^2 - \rho\phi + \mathbf j\cdot\mathbf A\), \(\mathbf E = -\nabla\phi - \partial_t\mathbf A\). 운동량 밀도 \(\boldsymbol\Pi = \partial\mathcal L/\partial\dot{\mathbf A} = -\varepsilon_0\mathbf E\), \(\pi_\phi \approx 0\)(1차 구속), \(\nabla\cdot\boldsymbol\Pi + \rho \approx 0\)(2차 구속, 가우스 법칙) | \(G[\Lambda] = \int\boldsymbol\Pi\cdot\nabla\Lambda\,\mathrm d^3x\)가 \(\delta\mathbf A = \nabla\Lambda\)를 만듦. 이 절의 \(\mu_0\)는 진공 투자율, \(\boldsymbol\Pi\)는 4장의 \(\Pi_i\)와 다른 것 |
| 상대론적 입자 (13장 8절) | \(S = -mc\int\sqrt{-\eta_{\mu\nu}\dot x^\mu\dot x^\nu}\,\mathrm d\lambda\), \(p_\mu p^\mu + m^2c^2 \approx 0\), \(H_c = 0\), \(H_T = \dfrac{N}{2m}(p^2 + m^2c^2)\) | \(N(\lambda)\)는 승수(상대성이론 15장의 경과 함수에 해당) |

### 5-8. KaTeX에서 쓰는 법과 겹치는 글자

- 벡터는 `\mathbf`(그리스 글자는 `\boldsymbol`), 단위 벡터는 `\hat{\mathbf e}`, 행렬은 `\mathsf`, 심플렉틱 행렬은 `\mathbb J`, 단위 행렬은 `\mathbf 1`, 밀도는 `\mathcal`(\(\mathcal L, \mathcal H, \mathcal E\)), 전치는 `^{\mathsf T}`, 미분의 d는 `\mathrm d`, 허수 단위는 `\mathrm i`, 자연 상수는 `e`(이심률과 한 식에 나오면 `\exp`).
- 시간 미분은 점(`\dot q`, `\ddot q`), 자리 미분은 프라임이나 아래 첨자. 평균은 `\langle\,\rangle`, 시간 평균과 각 평균을 가려야 하면 아래 첨자(\(\langle\,\rangle_t\), \(\langle\,\rangle_w\)).
- 푸아송 괄호는 `\{F, G\}`, 디랙 괄호는 `\{F, G\}_D`. 리 괄호와 교환자는 `[\,,]`.
- `\tag`를 쓰지 않습니다. `\label`, `\ref`, `\eqref`도 쓰지 않습니다(번호는 엔진이 붙임). 인라인 식에 `\displaystyle`은 표 안에서만 씁니다. 마크다운이 아니라 HTML이므로 `<` 는 `\lt`나 `&lt;`로 씁니다.

**겹치는 글자**(한 절 안에서 두 뜻이 만나면 오른쪽 칸대로 가릅니다)

| 글자 | 뜻 | 가르는 법 |
|---|---|---|
| \(L\) | 라그랑지안 / 각운동량 | 각운동량은 \(\mathbf L\), \(L_i\), 크기 \(\ell\). 길이는 \(l\), \(\ell_{\mathrm s}\) |
| \(T\) | 운동 에너지 / 주기 | 주기에는 아래 첨자(5-3절). 장력은 \(\tau\), 온도는 나오지 않음 |
| \(\omega\) | 각진동수 / 각속도 벡터의 성분 / 심플렉틱 형식 | 각속도는 \(\boldsymbol\omega\), \(\omega_i\). 심플렉틱 형식은 7장 8절 안에서만 \(\omega\)이고, 그 절에서 진동수는 나오지 않게 함 |
| \(J\) | 작용 변수 / 심플렉틱 행렬 / 베셀 함수 | 행렬은 \(\mathbb J\), 베셀 함수는 \(J_n(\cdot)\)로 인수를 붙임 |
| \(K\) | 새 해밀토니안 / 표준 사상의 매개변수 / 완전 타원 적분 / 뇌터의 전미분 함수 | 타원 적분은 \(K(k)\)로 인수를 붙임. 나머지는 장이 다름(7~10장 / 11장 / 2장) |
| \(h\) | 에너지 함수 / 적분기의 걸음 / 매개 공명의 세기 | 5장의 매개 공명 세기는 \(h\)(란다우와 같음)이고 그 절에서 에너지 함수는 \(E\)로 |
| \(H\) | 해밀토니안 | 하네이 각의 첨자 H는 로만체 |
| \(S\) | 작용·주함수 / 2종 구속의 수 / 에너지 흐름 | 에너지 흐름은 \(S_{\mathcal E}\). 섭동 생성 함수는 \(S_1, S_2\) |
| \(W\) | 특성 함수 / 헤세 행렬 / 일 | 헤세 행렬은 \(W_{ij}\)로 첨자. 일은 \(\delta W\)로 1장에서만 |
| \(Q\) | 새 좌표 / 일반화 힘 / 뇌터 보존량 / 품질 인자 | 5-3절. 품질 인자는 5장에서만 |
| \(P\) | 새 운동량 / 전체 파동 운동량 | 12장에서는 정준 변환이 나오지 않음 |
| \(p\) | 운동량 / 반통경 | 5-5절 |
| \(q\) | 일반화 좌표 / 전하 | 전하는 \(q_e\) |
| \(E\) | 에너지 / 제2종 타원 적분 / 전기장 | 타원 적분은 \(E(k)\), 전기장은 \(\mathbf E\), 영률은 \(Y\) |
| \(\phi, \theta, \psi\) | 오일러 각 / 극좌표·구면 좌표의 각 / 스칼라 퍼텐셜 | 구면 좌표는 \((r, \theta, \phi)\)(학부 6장과 같음). 스칼라 퍼텐셜 \(\phi\)는 1·6·13장의 전자기 절에서만이고 그 절에서 방위각은 나오지 않게 함. 일반 장은 \(\varphi\) |
| \(\lambda\) | 라그랑주 승수 / 느린 매개변수 / 리아푸노프 지수 / 라메 상수 / 위도 / 세계선 매개변수 | \(\lambda_\alpha\) / \(\lambda(t)\) / \(\lambda_{\mathrm L}\) / \(\lambda_{\mathrm e}\) / \(\lambda_{\mathrm{lat}}\) / 13장 8절 |
| \(\mu\) | 환산 질량 / 선밀도 / 질량비(라그랑주 점) / 라메 상수 / 진공 투자율 | 5-5·5-7절. 질량비는 \(\mu_{\mathrm m}\) |
| \(\kappa\), \(k\) | 케플러 세기 / 용수철 상수 / 파수 / 타원 모듈러스 | 5-5·5-7절 |
| \(\epsilon\), \(\varepsilon\), \(e\) | 무한소·섭동 매개변수 / 레비치비타·진공 유전율 / 이심률 | `\epsilon` / `\varepsilon` / \(e\) |
| \(\xi\) | 뇌터 변환의 좌표 변화 / 위상 공간 좌표 | 2장 / 6장 뒤. 7장 6절(해밀턴판 뇌터)은 \(\delta q = \epsilon\{q, G\}\)로 쓰고 \(\xi_i\)를 다시 쓰지 않음 |
| \(\alpha, \beta\) | 분리 상수와 그 짝 / 구속 번호 / 빗면의 각 | 구속 번호는 1장에서 \(\alpha\), 13장에서 \(a, b\) |
| \(\tau\) | 장력 / 뇌터의 시간 변화 / 고유 시간 | 13장 8절의 고유 시간은 말로 풀고 매개변수는 \(\lambda\) |
| \(A\) | 룽게-렌츠 벡터 / 벡터 퍼텐셜 / 진폭 | 진폭은 \(a\)나 \(\theta_0\), \(q_{\max}\)로. \(\mathbf A\) 둘은 한 절에서 만나지 않음 |
| \(N\) | 입자 수 / 토크 / 승수(13장 8절) | 토크는 \(\mathbf N\) |
| \(M\) | 전체 질량 / 야코비 행렬 / 평균 근점각 | 행렬은 \(M\)(7장), \(\mathsf M\)(5·11장). 근점각은 \(M_{\mathrm a}\) |
| \(R\) | 회전 행렬 / 반지름 / 잔류 / 라우스 함수 | 라우스 함수는 \(\mathcal R\) |
| \(c\) | 파동 속력 / 빛의 속력 | 12장은 파동 속력. 13장 8절은 빛의 속력 |
| \(\Omega\) | 좌표계의 각속도 / 입체각 / 외부 진동수 | \(\mathrm d\Omega\)는 입체각. 구동 진동수는 \(\Omega_{\mathrm d}\) |
| \(g\) | 중력 가속도 / 파동 운동량 밀도 | 12장에서 중력은 나오지 않게 함 |
| \(I\) | 관성 모멘트 | 작용 변수로 쓰지 않음 |
| \(u\) | \(1/r\) / \(\cos\theta\) / 줄의 변위 / 구속의 승수 \(u^a\) | 3장 / 4장 / 12장 / 13장 |

### 5-9. 용어

처음 나올 때 영어를 괄호로 병기합니다. 앞 책이 쓴 말을 그대로 씁니다.

| 용어 | 영어 | 비고 |
|---|---|---|
| 일반화 좌표, 자유도, 배위 공간 | generalized coordinate, degree of freedom, configuration space | "짜임새 공간"이라 쓰지 않음 |
| 홀로노믹 구속, 비홀로노믹 구속 | holonomic, nonholonomic | 시간에 기대면 "시간에 기대는 구속"(rheonomic을 번역하지 않음) |
| 가상 변위, 가상 일, 이상 구속 | virtual displacement, virtual work, ideal constraint | |
| 달랑베르 원리, 해밀턴 원리 | d'Alembert's principle, Hamilton's principle | "최소 작용의 원리"는 학부 21장의 콜아웃대로 "정지 작용"임을 밝힘 |
| 순환 좌표 | cyclic coordinate | 학부 21장과 같음. "무시 가능 좌표"는 쓰지 않음 |
| 에너지 함수 | energy function | "야코비 적분"은 콜아웃에서 이름만 |
| 역학적 닮음, 비리얼 정리 | mechanical similarity, virial theorem | |
| 환산 질량, 유효 퍼텐셜, 충돌 매개변수, 산란각, 미분 단면적 | reduced mass, effective potential, impact parameter | 양자역학 13장과 같은 말 |
| 근일점, 원일점, 이심률, 반통경, 긴반지름 | perihelion, aphelion, eccentricity, semi-latus rectum, semi-major axis | 일반 중심력에서는 "근점, 원점" |
| 세차, 장동, 자전 | precession, nutation, spin | 근일점 "이동" 또는 "전진"(세차와 구별) |
| 공간 좌표계, 물체 좌표계, 주축, 마디선 | space frame, body frame, principal axes, line of nodes | |
| 대칭 팽이, 잠자는 팽이 | symmetric top, sleeping top | "자유 팽이"는 토크 없는 강체 |
| 미소 진동, 정규 모드, 정규 좌표, 영 모드 | small oscillations, normal mode, normal coordinate, zero mode | 본문에서는 "작은 진동"도 씀(학부와 같음) |
| 매개 공명, 영년항 | parametric resonance, secular term | 대학원 수리 16장과 같음 |
| 위상 공간, 위상 흐름, 위상 초상, 분리선 | phase space, phase flow, phase portrait, separatrix | 학부 10장과 같음 |
| 정준 변환, 생성 함수, 생성자 | canonical transformation, generating function, generator | 생성 "함수"(유한 변환)와 "생성자"(무한소 변환)를 가름 |
| 심플렉틱 행렬, 심플렉틱 조건, 심플렉틱 형식 | symplectic | "사교"라 쓰지 않음 |
| 해밀턴 주함수, 특성 함수 | Hamilton's principal function, characteristic function | |
| 작용 변수, 각 변수, 불변 원환면, 감김수 | action variable, angle variable, invariant torus, winding number | "토러스"는 병기만 |
| 적분 가능(계), 포합 | integrable, in involution | "서로의 푸아송 괄호가 0"이라고 풀어 쓰고 "포합"은 한 번 병기 |
| 축퇴, 공명, 작은 분모 | degenerate, resonance, small denominators | |
| 단열 불변량 | adiabatic invariant | |
| 푸앵카레 단면, 되돌이 사상 | Poincaré section, return map | |
| 타원 고정점, 쌍곡 고정점, 안정·불안정 다양체, 얽힘 | elliptic, hyperbolic, stable/unstable manifold, homoclinic tangle | |
| 리아푸노프 지수, 끌개, 극한 순환 | Lyapunov exponent, attractor, limit cycle | 극한 순환은 학부 10장과 같은 말 |
| 라그랑지안 밀도, 운동량 밀도, 해밀토니안 밀도 | Lagrangian density, momentum density | \(\pi\)는 "운동량 밀도"(정준), \(g\)는 "파동 운동량 밀도" |
| 꺾임 | kink | 양자역학 4장(순간자)과 같은 말 |
| 특이 라그랑지안 | singular Lagrangian | 헤세 행렬식이 0 |
| 1차 구속, 2차 구속 / 1종 구속, 2종 구속 | primary, secondary / first class, second class | 5-7절 |
| 약한 등호, 전체 해밀토니안, 디랙 괄호, 게이지 고정 | weak equality, total Hamiltonian, Dirac bracket, gauge fixing | |
| 재매개변수 불변성 | reparametrization invariance | |

- **인명**: 라그랑주, 해밀턴, 달랑베르, 뇌터, 야코비, 푸아송, 리우빌, 오일러, 르장드르, 케플러, 룽게-렌츠, 베르트랑, 비네, 러더퍼드, 코리올리, 푸코, 라우스, 레일리, 플로케, 마티외, 린드스테트, 더핑, 카피차, 푸앵카레, 다르부, 아르놀트, 콜모고로프, 모저, 치리코프, 헤논, 하일스, 리아푸노프, 판데르폴, 하네이, 보어, 조머펠트, 슈테켈, 디랙, 베르크만, 챈들러.
- **로렌츠(Lorenz, 끌개)와 로런츠(Lorentz, 힘과 변환)는 다른 사람**이고 서재가 이미 이렇게 가려 씁니다.
- 문체: 본문은 한다체, 수동태와 번역 투("~에 의해", "~되어진다")를 피하고, "우리는"을 주어로 쓰지 않습니다. 한 문장에 주장 하나를 담습니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

앞 책은 범위 밖 주제를 `callout deep`에 `data-later="cm-grad"`를 달아 넘겼습니다(2027-01-01에 `grep -rn 'cm-grad' books --include=*.html --include=GUIDE.md`로 모음). **받는 장은 그 주제를 실제로 다루고, 넘긴 장을 링크합니다.**

| 넘긴 곳 | 주제 | 받는 곳 |
|---|---|---|
| 학부 03 콜아웃 | 라그랑지안에서 해밀토니안으로: \(H = p\dot q - L\)이 르장드르 변환이라는 것 | 6장 1절 |
| 학부 08 콜아웃 | 가운데 축은 불안정하다(\(I_1 < I_2 < I_3\), 오일러 방정식의 선형화) | 4장 6절 |
| 학부 10 콜아웃 | 극한 순환과 혼돈: 판데르폴 진동자, 푸앵카레-벤딕손 정리, 로렌츠 계, 흔드는 감쇠 진자 | 11장 8절(해밀턴 계의 혼돈은 11장 1~7절) |
| 학부 21 콜아웃(둘) | 뇌터 정리와 해밀턴 역학(해밀턴 방정식, 정준 변환, 푸아송 괄호, 뇌터 정리의 일반형) / 정지는 최소가 아니다: 2차 변분 | 2장 3절, 6장 2절, 7장 1·3·6절 / 1장 4절(진동자에서 반 주기를 넘으면 최소가 아님을 예제로) |
| 전자기학 01 콜아웃 | \(\phi\)에 시간 미분이 없다는 것을 해밀턴 역학의 말로, 가우스 법칙은 구속, 게이지 변환은 구속이 만드는 변환 | 13장 7절 |
| 전자기학 13 `prob-gauss-law-constraint` | 가우스 법칙이 운동 방정식이 아니라 구속임을 라그랑지안에서 보는 문제 | 13장 7절이 링크하고 해밀턴 쪽에서 끝냄 |
| 양자역학 03 `math-poisson-recap` | 푸아송 괄호를 한 상자로 요약하고 교환자로 바꿈 | 7장 1절(정의와 성질의 증명) |
| 양자역학 05 콜아웃 | 오일러 각을 zxz로 잡는 고전역학 교재와의 차이 | 4장 3절 |
| 상대성이론 가이드 (15장) | "구속계의 일반론은 `cm-grad` 13장" | 13장 전체, 8절 |
| 학부·전자기학 가이드의 언급 | 학부 3장(르장드르 변환, 승수), 7장(회전과 생성자), 8장(정규 모드, 관성 텐서), 10·11장(진동, 진자), 21장(변분 원리), 22장(관성 텐서의 변환)이 이 책의 바탕 | 0절 표 |

### 6-2. 앞 책과 나누는 법

장마다의 경계는 8절의 **경계** 줄에 있고, 원칙은 다섯입니다.

- **학부가 유도한 것은 다시 유도하지 않습니다.** 오일러-라그랑주 방정식, 해밀턴 원리, 벨트라미 항등식, 르장드르 변환의 성질, 일반화된 고유값 문제의 실수성과 직교성, 관성 텐서의 대각화, 오일러의 회전 정리, 진자의 정확한 주기, 달랑베르 해는 `box math`로 다시 적고 링크한 뒤 그 위에 쌓습니다.
- **학부가 예제로 계산한 것은 값을 그대로 이어 씁니다.** 학부 8장의 두 물체와 CO₂ 모형, 학부 10장의 진자 위상 평면, 학부 11장의 진자 주기, 학부 17장의 현의 모드를 다시 풀지 않고, 이 책의 꿰는 예가 같은 값에서 출발합니다(진자의 90° 주기 비 1.18은 학부 11장의 실험이 이미 보인 값이고 8절 꿰는 예 A의 \(7.416299/2\pi = 1.18034\)와 같습니다).
- **전자기학 13장과의 몫.** 그 장은 라그랑주 역학을 `math-lagrangian-mechanics` 한 상자로 요약하고 상대론적 입자와 장으로 갔습니다. 이 책 1·2장은 비상대론적 역학의 **일반론**이고, 하전 입자는 비상대론 꼴(\(L = \tfrac12mv^2 - q_e\phi + q_e\mathbf v\cdot\mathbf A\))만 다룹니다. 장의 뇌터 정리와 에너지-운동량 텐서는 다시 하지 않습니다.
- **양자역학과의 몫.** 같은 대상의 고전판과 양자판이 짝을 이룹니다: 푸아송 괄호 ↔ 교환자(3장), 끝점의 함수로 본 작용 ↔ 전파 인자의 위상(4장), 룽게-렌츠 벡터의 괄호 대수 ↔ 수소 원자의 \(\mathfrak{so}(4)\)(8장), 작용 변수 ↔ 보어-조머펠트 조건(11장), 단열 불변량과 하네이 각 ↔ 단열 정리와 베리 위상(9·12장), 러더퍼드 단면적(13장). 이 책은 고전 쪽을 끝까지 하고 양자 쪽은 링크합니다. **양자화 규칙을 이 책에서 유도하려 들지 않습니다.**
- **대학원 수리 16장과의 몫.** 여러 척도 방법과 더핑 진동자의 진동수 이동, WKB는 그 장에 있습니다. 이 책 5장 8절(린드스테트)과 10장(정준 섭동론)은 **같은 값을 다른 방법으로** 얻고 링크합니다(더핑의 1차 이동 \(3\epsilon a^2/8\)이 같아야 함).

### 6-3. 옆 책과 뒤 책이 가져가는 것

이 책은 선택 책이라 **아무 책도 이 책을 전제하지 않습니다.** 아래는 "그 책이 한 절로 요약하는 것을 이 책이 끝까지 한 곳"의 표이고, "다음에 쓰이는 곳" 콜아웃의 대상입니다. 장 번호는 `data/books.js`의 가목차(2027-01-01) 기준이고 그 책의 정식 기획에서 바뀔 수 있습니다.

| 이 책의 장 | 이어지는 책 (장) | 이어지는 것 | 나누는 법 |
|---|---|---|---|
| 02 대칭과 보존량 | `qft` (1), 전자기학 (13) | 뇌터 정리의 입자판, 전미분 항이 있는 대칭 | 장론판은 그 책들 |
| 03 중심력과 산란 | 양자역학 (8, 13), `relativity` (9) | 룽게-렌츠 벡터, 러더퍼드 단면적, 근일점 이동의 섭동 계산 | 슈바르츠실트 궤도는 `relativity` 9장. 이 책은 \(1/r^3\) 퍼텐셜의 1차 섭동까지 |
| 04 강체 | 양자역학 (5) | 오일러 각(같은 순서), 회전 행렬 | 위그너 \(D\) 행렬은 양자역학 |
| 06·07 해밀턴 방정식, 푸아송 괄호 | 양자역학 (2~4), `qft` (3), `frg` (1) | 정준 구조, 위상 공간의 작용, 리우빌 정리 | 양자화와 통계역학은 그 책들 |
| 08 해밀턴-야코비 | 양자역학 (4, 11), 대학원 수리 (16) | 끝점의 함수로 본 작용, 아이코날 | WKB는 그 책들 |
| 09·10 작용-각, 섭동론 | 양자역학 (11, 12), `frg` | 단열 불변량, 영년항을 없애는 평균(재규격화군의 생각과 닮은 점은 대학원 수리 16장 `ex-secular-terms-rg`에 있음) | |
| **12 연속계와 장** | `qft` (1, 3) | 사슬의 연속 극한, 운동량 밀도, 장의 푸아송 괄호, 모드 = 진동자 | 아래 경계 글 |
| **13 구속계와 디랙 괄호** | `qft` (게이지 이론의 장들), `relativity` (15) | 1종 구속과 게이지 변환, 맥스웰 장의 구속 대수, \(H \approx 0\) | 아래 |

**12장과 `qft` 1장 「장의 고전역학」의 경계** (`qft` 쪽 기획에 그대로 전달하는 글)

1. `cm-grad` 12장은 **비상대론적 연속계**만 다룹니다: 용수철 사슬의 연속 극한으로 얻는 줄, 막, 등방 탄성체, 그리고 진자 사슬의 연속 극한인 사인-고든 방정식. 단위는 SI이고 \(c\)는 파동 속력입니다. 로런츠 공변성, 계량, \(\hbar = c = 1\)은 쓰지 않습니다.
2. `cm-grad` 12장이 끝까지 하는 것은 **장의 해밀턴 형식**입니다: 운동량 밀도 \(\pi = \partial\mathcal L/\partial\dot u\), 해밀토니안 밀도, 범함수 미분으로 쓴 해밀턴 방정식, 같은 시각 푸아송 괄호 \(\{u(x), \pi(y)\} = \delta(x - y)\)(부호는 \(\{q, p\} = +1\)), 모드로 풀면 진동자의 모임이 된다는 것. `qft` 1장은 이것을 다시 세워도 되고 링크만 해도 됩니다(전제가 아니므로 스스로 읽히게).
3. **`qft` 1장의 몫**: 상대론적 스칼라 장의 라그랑지안 밀도, 장의 오일러-라그랑주 방정식의 공변 꼴, **장론의 뇌터 정리 일반형**(내부 대칭, 시공간 대칭), **정준 에너지-운동량 텐서와 그 대칭화**, 로런츠 대칭의 전류. `cm-grad`는 이것들을 하지 않습니다. 줄에서 시간·공간 병진의 두 보존 법칙(에너지 흐름 \(-\tau u_tu_x\), 파동 운동량 밀도 \(-\mu u_tu_x\))만 운동 방정식에서 직접 유도하고, 일반 정리는 `qft` 1장과 전자기학 13장(`thm-noether-translation`, `def-canonical-stress-tensor`)으로 넘깁니다.
4. 두 책이 함께 쓰는 약속: 계량이 나오면 \((-,+,+,+)\), 정준 텐서는 전자기학 13장의 \(\Theta^{\mu\nu} = -\dfrac{\partial\mathcal L}{\partial(\partial_\mu\psi)}\partial^\nu\psi + \eta^{\mu\nu}\mathcal L\). 이 약속에서 \(\Theta^{00} = \pi\dot\psi - \mathcal L\)이 에너지 밀도, \(\Theta^{0i} = -\pi\,\partial_i\psi\)가 운동량 밀도이고, `cm-grad` 12장의 \(\mathcal H\)와 \(g = -\pi u_x\)가 이것과 같은 부호입니다.
5. `cm-grad` 13장은 맥스웰 장을 **구속계의 예**로만 다룹니다(SI, \(\boldsymbol\Pi = -\varepsilon_0\mathbf E\), \(\pi_\phi \approx 0\), 가우스 법칙이 게이지 변환의 생성자). 게이지 고정한 뒤의 양자화, 파데예프-포포프, BRST는 `qft`의 몫입니다. `qft`가 게이지 장의 정준 구조를 말할 때 `cm-grad` 13장의 `thm-first-class-generates-gauge`, `calc-maxwell-constraint-algebra`를 링크할 수 있습니다(그 장이 쓰인 뒤에).

**13장과 `relativity` 15장의 경계**

- `relativity` 15장은 ADM 분해, 해밀토니안 구속과 운동량 구속, 미니슈퍼스페이스를 **스스로** 세웁니다. 이 책 13장 8절은 그 앞 단계인 **상대론적 입자**(세계선의 재매개변수 불변성 → \(H_c = 0\), 구속 \(p^2 + m^2c^2 \approx 0\)이 곧 동역학)를 끝까지 하고, 미니슈퍼스페이스는 "같은 구조"라고 `callout deep`(`data-later="relativity"`)으로만 가리킵니다. 중력의 구속 대수는 쓰지 않습니다.
- 계량 부호는 \((-,+,+,+)\), 경과 함수에 해당하는 승수는 \(N\)으로 그 책과 맞춥니다.

### 6-4. 링크를 걸 때

- 이 책에서 앞 책으로: 0절의 꼴. 번호 없이 이름으로 씁니다.
- 다른 책의 장에서 이 책으로: `<a href="../../cm-grad/chapters/ch13.html#def-dirac-bracket">고전역학 13장의 디랙 괄호</a>`.
- **아직 쓰이지 않은 다른 책의 장(`qft` 전체, `relativity` 2장 뒤, `frg`)에는 `href`를 걸지 않습니다.** `callout deep`에 `data-later="책-id"`만 달고 글로 "『양자장론』 1장"이라고 적습니다. 집필 시점에 그 장 파일에 실제로 `id`가 있는지 `grep`으로 확인한 경우에만 링크합니다.
- 이 책의 `id`는 다른 책이 링크할 수 있는 약속입니다. 장을 `draft`로 올린 뒤에는 `id`를 지우거나 바꾸지 않습니다.
- 앞 책의 관례와 다른 것을 쓰게 되면(0절의 "어긋나기 쉬운 곳") 이 책 쪽에서 차이를 밝힙니다. 앞 책은 고치지 않습니다.

## 7. 실험

이 책에서 "직접 해 보는" 몫은 **코드 상자**가 맡습니다. 인터랙티브 실험(`assets/sims/`)은 움직여 봐야 감이 오는 곳에만 넣고, 없어도 장이 성립하게 씁니다.

- 장을 쓰는 에이전트는 실험 코드를 쓰지 않습니다. **이미 구현된 실험**은 `<div data-sim="pendulum" data-title="…" data-note="해볼 것: …"></div>`로 넣습니다(`data-title`은 이 장의 맥락에 맞는 제목, `data-note`는 이 장의 값으로 해 볼 것). 넣기 전에 `assets/sims/phys.js`에서 그 실험의 조절 값과 판독 값을 읽어 `data-note`의 숫자가 실제로 나오는지 확인합니다. 확인하지 못하면 넣지 않고 보고서에 적습니다.
- 아직 없는 실험은 **정적인 그림**을 넣고 그 뒤에 `<!-- sim: standard-map -->`처럼 주석으로 자리만 표시합니다. 구현된 뒤 메인 세션이 바꿉니다.
- `books.js`의 `sims`에는 구현된 실험만 넣습니다. 새 실험은 `assets/sims/phys.js`에 등록하고, 쓰기 전에 [`docs/SIM-PITFALLS.md`](../../docs/SIM-PITFALLS.md)를 읽습니다(단계는 10-1절: opus/high).

**이미 있는 실험 가운데 쓸 수 있는 것**(2027-01-01에 `phys.js`에 이름이 있는 것을 확인. 세부 동작은 기획 때 돌려 보지 않았으므로 집필자가 확인)

| 실험 | 쓸 장 | 이 책에서 보일 것 |
|---|---|---|
| `pendulum` | 6장 3절, 9장 3절 | 위상 궤적과 분리선, 진폭에 따라 길어지는 주기(꿰는 예 A의 값) |
| `double-pendulum` | 1장 8절, 11장 | 라그랑지안에서 나온 운동 방정식, 처음 조건에 민감함 |
| `atwood`, `rolling` | 1장 | 구속과 일반화 좌표 |
| `orbit` | 3장 4절 | 케플러 궤도, 꿰는 예 B |
| `coriolis` | 4장 8절 | 회전 좌표계, 푸코 진자 |
| `coupled`, `oscillator` | 5장 2·4절 | 정규 모드와 맥놀이, 공명 |
| `lagrange` | 5장 6절 | 라그랑주 점과 라우스 조건 |
| `waves` | 12장 | 진행파와 정상파 |
| `lorenz3d` | 11장 8절 | 로렌츠 끌개 |

**새로 만들 후보**

| 장 | 실험 (`id`) | 바꾸는 값 | 보는 것 | 상태 |
|---|---|---|---|---|
| 11 (6, 10) | 표준 사상 (`standard-map`) | \(K\), 누른 자리에서 궤도 시작 | 아래 명세 | 구현함(2027-01-02). `data-preset`: `scene`(기본), `overlap`, `pendulum`, `six` |
| 11 | 헤논-하일스의 푸앵카레 단면 (`henon-heiles-section`) | 에너지, 단면 위의 처음 점 | 왼쪽에 \((x, y)\) 궤도, 오른쪽에 \((y, p_y)\) 단면. \(E = \tfrac1{12}\)에서 닫힌 곡선, \(\tfrac18\)에서 섬과 점의 바다, \(\tfrac16\)에서 거의 바다 | 구현함(2027-01-02). `data-preset`: `1/12`(기본), `1/8`, `1/6` |
| 04 | 대칭 팽이 (`symmetric-top`) | \(p_\psi\), 처음 기울기, 처음 세차 속도 \(\dot\phi_0\)(\(p_\phi\)는 판독) | 팽이 축 끝이 구면에 그리는 자취(고리, 첨점, 물결)와 \(V_{\mathrm{eff}}(\theta)\) 위의 점을 나란히. 꿰는 예 C의 값에서 첨점 | 구현함(2027-01-02). `data-preset`: `cusp`(기본), `wave`, `loop`, `hand`, `steady`, `steadyfast`, `fast`, `awake`, `sleep` |
| 06 | 위상 흐름과 넓이 (`phase-flow-area`) | 처음 덩어리의 자리와 크기, 감쇠 | 진자의 위상 평면에서 덩어리가 가늘게 늘어나며 넓이를 지킴. 감쇠를 켜면 넓이가 \(e^{-\gamma t}\)로 줆 | 후보 |
| 09 | 줄이 짧아지는 진자 (`adiabatic-pendulum`) | 길이가 바뀌는 빠르기 | \(E\)와 \(\omega\)는 변하고 \(E/\omega\)는 거의 그대로. 빠르게 바꾸면 깨짐 | 후보 |

**`standard-map`의 명세** (11장 3~7절이 씀. 6장 8절과 10장 8절이 가리킴)

- **화면**: 정사각형 \([0, 2\pi)\times[-\pi, \pi)\)의 \((\theta, p)\) 평면과 판독 칸. 375px에서는 위아래로 놓입니다.
- **조작**: 평면을 누르면 그 점에서 궤도를 시작해 \(p_{n+1} = p_n + K\sin\theta_n\), \(\theta_{n+1} = \theta_n + p_{n+1}\)을 수천 번 반복한 점을 찍습니다(궤도마다 색을 바꿈). \(K\) 미끄럼 막대(0~6, 기본 0.5), "지우기", "격자로 뿌리기"(처음 점 여럿).
- **판독**: \(K\), 마지막으로 누른 궤도의 반복 수와 유한 시간 리아푸노프 지수(접선 사상을 함께 반복해 계산), 고정점 \((\pi, 0)\)의 대각합 \(2 - K\)와 잔류 \(K/4\).
- **미리 놓인 값**(단추): \(K = 0.5\)(거의 다 곡선), \(0.9716\)(마지막 곡선이 깨지는 언저리), \(2\), \(4\)(가운데 섬이 불안정해지는 값), \(6.2832\)(가속기 모드).
- **점검**: \(K = 0\)에서 모든 궤도가 수평선인지. \((\pi, 0)\) 근처 궤도가 \(0 < K < 4\)에서 닫힌 곡선인지. \(K = 1\)에서 그 곡선의 점이 6번에 한 바퀴 도는지(회전수 \(\tfrac16\)). 넓이 보존(접선 사상의 행렬식이 1)이 판독에 찍히는지.
- 실험이 없어도 장이 읽히도록, \(K = 0.5, 0.97, 2\)의 세 장면을 정적인 그림으로 넣습니다(4-5절의 점 수 제한).

## 8. 장별 정보

장마다 아래 항목이 있습니다.

- **절**: 절의 제목과 순서. 그대로 씁니다(제목의 글자는 다듬어도 됩니다). 절을 나누거나 합치려면 보고서에 적습니다.
- **선수**: 이 장이 기대는 이 책의 장(괄호 안은 쓰는 것). 앞 책은 0절 표에 있습니다. "약한 선수"는 그 장이 아직 쓰이지 않았어도 이 가이드의 식과 계획 `id`만으로 쓸 수 있다는 뜻입니다.
- **미리 정한 `id`**: 모두 만들고 이름을 바꾸지 않습니다(4-4절).
- **손 계산 · 코드**: 내용과 **기대 값**. 기대 값은 기획 때 계산한 것입니다(9절). 다르게 나오면 고치지 말고 보고합니다.
- **증명 수준**: 1-3절의 A, B, C.
- **경계**: 앞뒤 장, 다른 책과 나누는 곳.
- **흔한 오류**: `callout warn`과 퀴즈 해설의 재료이자 검토자의 점검 목록.
- **유도 중심**: "예"인 장은 검토를 한 단계 올립니다(10-1절).

### 꿰는 예

여러 장이 **같은 계를 같은 값으로** 씁니다. 아래 값은 모두 기획 때 계산했습니다. 장마다 무차원화를 다시 밝히고 값을 그대로 씁니다.

**A. 평면 진자** (1, 5, 6, 8, 9, 10, 11, 12장). \(H = \tfrac12p^2 - \cos q\). 단위: 길이 \(l\), 시간 \(\sqrt{l/g}\), 질량 \(m\)(\(ml^2 = mgl = 1\), \(\omega_0 = 1\)). 진동은 \(-1 < E < 1\), 분리선은 \(E = 1\), 회전은 \(E > 1\). \(k = \sin(\theta_0/2)\), \(k^2 = (1 + E)/2\).

| 진폭 \(\theta_0\) | \(E\) | 주기 \(T_{\mathrm{osc}} = 4K(k)\) | \(\omega = \pi/2K(k)\) | \(J = \tfrac8\pi[E(k) - (1 - k^2)K(k)]\) |
|---|---|---|---|---|
| 30° | \(-0.866025\) | 6.392568 | 0.982889 | 0.135126 |
| **60°** (기준) | \(-0.5\) | **6.743001** | **0.931808** | **0.517316** |
| 90° | 0 | 7.416299 | 0.847213 | 1.078705 |
| 120° | 0.5 | 8.626063 | 0.728396 | 1.711048 |
| 170° | 0.984808 | 15.326968 | 0.409943 | 2.504608 |

- 60°에서 \(K(\tfrac12) = 1.685750\), \(E(\tfrac12) = 1.467462\). 작은 진폭 어림 \(\omega \simeq 1 - \theta_0^2/16 = 0.931461\).
- 분리선: \(p = \pm2\cos(q/2)\), 두르는 넓이 16, \(J_{\mathrm{sx}} = 8/\pi = 2.546479\). 분리선 바로 위의 회전은 \(J \to 4/\pi\)(회전의 작용은 \(\tfrac1{2\pi}\int_0^{2\pi}p\,\mathrm dq\)로 정의하므로 분리선에서 절반으로 뜀).
- 작은 작용의 급수(9·10장): \(H(J) = -1 + J - \dfrac{J^2}{16} - \dfrac{J^3}{256} - \dfrac{5J^4}{8192} - \dots\), \(\omega(J) = 1 - \dfrac J8 - \dfrac{3J^2}{256} - \dots\). \(J = 0.1\): \(H + 1 = 0.09937103\)(정확한 값과 여덟 자리 일치). \(J = 0.5\): 급수 0.48384857, 정확 0.48384410.
- 줄의 장력(1장): \(\mathcal T = mg(3\cos\theta - 2\cos\theta_0)\). 60°에서 놓으면 바닥에서 \(2mg\), 놓는 순간 \(\tfrac12mg\).
- 심플렉틱 오일러의 한 걸음 \(p' = p - h\sin q\), \(q' = q + hp'\)는 \(P = hp\), \(\theta = q + \pi\)로 놓으면 **표준 사상**(\(K = h^2\))입니다(6장 8절 → 11장 3절).
- 진자 사슬의 연속 극한이 사인-고든 방정식이고, 정지한 꺾임의 모양이 분리선입니다(12장 8절).

**B. 케플러 궤도** (2, 3, 7, 8, 9, 10장). \(m = \kappa = 1\), \(a = 1\), \(e = \tfrac12\). 근일점이 \(+x\)축.

| 양 | 값 | 양 | 값 |
|---|---|---|---|
| \(E = -\kappa/2a\) | \(-0.5\) | \(\ell = \sqrt{m\kappa a(1 - e^2)}\) | 0.866025 |
| \(r_{\min}\), \(r_{\max}\) | 0.5, 1.5 | 반통경 \(\ell^2/m\kappa\), 짧은반지름 \(b\) | 0.75, 0.866025 |
| 주기 \(T_{\mathrm{orb}}\) | \(2\pi\) | 근일점, 원일점의 속력 | 1.732051, 0.577350 |
| \(\lvert\mathbf A\rvert = \kappa e\) | 0.5 (방향 \(+x\)) | \(J_r = -\ell + \kappa\sqrt{m/(-2E)}\) | 0.133975 (\(J_r + \ell = 1\)) |
| 시간 평균 \(\langle1/r\rangle\), \(\langle1/r^2\rangle\) | 1, \(1/ab = 1.154701\) | \(\langle1/r^3\rangle\), \(\langle r^2\rangle\) | 1.539601, 1.375 |
| \(\langle T\rangle\), \(\langle V\rangle\) | 0.5, \(-1\) | \(M_{\mathrm a} = \pi/2\)일 때 \(\psi_E\), \(r\), 진근점각 | 2.020980, 1.217565, 140.178° |

- 섭동 \(\delta V = \beta/r^2\)(\(\beta = 0.01\)): 궤도는 정확히 \(u'' + \nu^2u = m\kappa/\ell^2\), \(\nu = \sqrt{1 + 2m\beta/\ell^2}\). 한 바퀴의 근일점 이동은 **정확히** \(2\pi(1/\nu - 1) = -0.082137\)(뒤로 감), 1차 어림 \(-2\pi m\beta/\ell^2 = -0.083776\). 3장이 정확한 값을, 10장이 평균법으로 1차 값을 얻습니다.
- 섭동 \(\delta V = -\varepsilon_3/r^3\)(\(\varepsilon_3 = 0.002\)): 1차 어림 \(+6\pi m^2\kappa\varepsilon_3/\ell^4 = 0.067021\)(앞으로 감), 수치 적분 0.068942. 일반상대론의 근일점 이동과 같은 꼴이라는 말은 `data-later="relativity"` 콜아웃으로만 합니다.
- 알파 산란(3장 8절): 양자역학 13장과 같은 입력(7.69 MeV 알파 입자와 금, \(Z = 79\)). \(\kappa_{\mathrm C} = 2\cdot79\cdot1.439964 = 227.514\ \mathrm{MeV\,fm}\), \(d = 29.586\) fm, \(b(90°) = 14.793\) fm, \(b(60°) = 25.622\) fm, \(\sigma(\Theta > 90°) = 687.5\ \mathrm{fm^2}\), \(\mathrm d\sigma/\mathrm d\Omega(90°) = d^2/4 = 218.83\ \mathrm{fm^2/sr}\).

**C. 무거운 대칭 팽이** (4, 6, 7, 9장). \(I_1 = 1\), \(Mgl = 1\), \(p_\psi = 2\). \(\theta_0 = 60°\)에서 \(\dot\theta = \dot\phi = 0\)으로 놓습니다.

- \(p_\phi = p_\psi\cos\theta_0 = 1\), \(E' = Mgl\cos\theta_0 = 0.5\). \(u = \cos\theta\)의 방정식이 **정확히 인수분해**됩니다: \(\dot u^2 = u(1 - 2u)(2 - u)\). 그래서 장동은 \(u \in [0, \tfrac12]\), 곧 **60°와 90° 사이**이고 위쪽 끝에서 첨점을 그립니다.
- 장동 주기 \(T_\theta = 2K(\tfrac12) = 3.371501\)(\(u = \tfrac12s^2\)로 치환하면 진자 60°의 타원 적분과 같음), 한 장동 동안 \(\phi\)의 전진 1.685750, 평균 세차 각속도 0.500000(빠른 팽이 어림 \(Mgl/p_\psi = 0.5\)와 같음).
- 60°에서의 정상 세차: \(I_1\dot\phi^2\cos\theta - p_\psi\dot\phi + Mgl = 0\)에서 \(\dot\phi = 2 \pm \sqrt2 = 0.585786,\ 3.414214\).
- 잠자는 팽이의 조건 \(p_\psi^2 > 4I_1Mgl\): 이 값(\(p_\psi = 2\))이 꼭 경계입니다.
- 빠른 팽이(\(p_\psi = 10\), 같은 처음 조건): \(\theta\)가 60°~61.007°, \(\Delta u = 0.015301\)(어림 \(2MglI_1\sin^2\theta_0/p_\psi^2 = 0.015\)), 장동 한 번의 평균 세차 0.100489(어림 0.1. 기획 때의 0.100158은 \(\phi(30)/30\)이라 장동이 정수 번이 아니었음).
- 해밀토니안(6장): \(H = \dfrac{p_\theta^2}{2I_1} + \dfrac{(p_\phi - p_\psi\cos\theta)^2}{2I_1\sin^2\theta} + \dfrac{p_\psi^2}{2I_3} + Mgl\cos\theta\).
- 자유 비대칭 팽이(4장 6절, 7장 8절): \((I_1, I_2, I_3) = (1, 2, 3)\). 가운데 축 둘레 회전의 성장률 \(\omega/\sqrt3 = 0.577350\,\omega\), 1축 둘레의 흔들림 진동수 \(0.577350\,\omega\), 3축 둘레 \(1.000000\,\omega\).

**D. 표준 사상과 헤논-하일스 계** (6, 10, 11장). 사상은 5-6절의 꼴. 접선 사상 \(\mathsf M = \begin{pmatrix}1 + K\cos\theta & 1\\ K\cos\theta & 1\end{pmatrix}\)(순서 \((\theta, p)\)), \(\det\mathsf M = 1\).

- 고정점 \((0, 0)\): \(\operatorname{tr} = 2 + K\)(쌍곡. \(K = 1\)에서 고유값 2.618034, 0.381966). 고정점 \((\pi, 0)\): \(\operatorname{tr} = 2 - K\), 잔류 \(K/4\), \(0 < K < 4\)에서 타원(\(K = 1\)에서 회전수 \(\tfrac16\)). 주기 2 궤도 \((0, \pi) \leftrightarrow (\pi, \pi)\): \(\operatorname{tr} = 2 - K^2\)(\(K < 2\)에서 타원).
- 공명 겹침 어림(10장 8절): 공명의 간격 \(2\pi\), 반폭 \(2\sqrt K\)에서 \(K \simeq \pi^2/4 = 2.467\). 마지막 KAM 곡선이 깨지는 값은 \(K_c \approx 0.9716\)(문헌 값. 확인 필요).
- 리아푸노프 지수(처음 점 \((0.5, 0.3)\), 20만 번): \(K = 0.5\): 0.0001(규칙), \(K = 5\): 0.979, \(10\): 1.621, \(20\): 2.306. 큰 \(K\) 어림 \(\ln(K/2)\) = 0.916, 1.609, 2.303.
- 헤논-하일스(5-6절): 안장점 \((0, 1)\), \((\pm\tfrac{\sqrt3}2, -\tfrac12)\), 탈출 에너지 \(\tfrac16\). 유한 시간 리아푸노프 지수(\(t = 3000\)): \(E = \tfrac1{12}\)에서 0.002 이하(규칙), \(E = \tfrac18\)에서 규칙 궤도 0.002와 혼돈 궤도 0.05가 함께, \(E = \tfrac16\)에서 0.12~0.14. **이 값들은 둘째 자리까지만 믿습니다**(4-2절 코드 규칙 6).

**E. 구면 위의 입자** (1장의 구속 → 13장의 디랙 괄호). 구속 \(\chi_1 = \mathbf x^2 - R^2\), \(\chi_2 = \mathbf x\cdot\mathbf p\). \(C_{12} = 2R^2\), \(\{x_i, x_j\}_D = 0\), \(\{x_i, p_j\}_D = \delta_{ij} - x_ix_j/R^2\), \(\{p_i, p_j\}_D = (p_ix_j - p_jx_i)/R^2 = -\varepsilon_{ijk}L_k/R^2\).

### 장 사이에 주고받는 식

같은 묶음에서 함께 쓰이는 장도 있으므로, **받는 장은 주는 장이 쓰이지 않았어도 이 표와 5절의 식만으로 씁니다.** 링크는 계획 `id`로 겁니다(3절).

| 주는 장과 `id` | 내용 | 받는 장 |
|---|---|---|
| 1 `thm-lagrangian-total-derivative` | \(L\)과 \(L + \mathrm dF(q, t)/\mathrm dt\)는 같은 운동 방정식 | 2(뇌터의 \(K\)), 7(생성 함수), 13(게이지) |
| 1 `eq-charged-particle-lagrangian-nr` | \(L = \tfrac12m\mathbf v^2 - q_e\phi + q_e\mathbf v\cdot\mathbf A\) | 6, 13 |
| 2 `eq-energy-function-h`, `thm-noether-mechanics`, `eq-noether-charge-mechanics` | \(h\), 뇌터 보존량(5-1절) | 6, 7, 12 |
| 3 `eq-effective-potential-central`, `eq-kepler-conic`, `eq-runge-lenz-mechanics` | 5-5절의 식 | 4, 7, 8, 9, 10 |
| 4 `eq-euler-equations-rigid`, `eq-symmetric-top-lagrangian`, `eq-top-conserved-momenta` | 5-4절의 식 | 6, 7, 9 |
| 5 `eq-chain-dispersion`, `def-floquet-matrix`, `eq-duffing-frequency-lindstedt` | 사슬의 분산, 한 주기 사상, \(\omega = 1 + \tfrac38\epsilon a^2\) | 12, 11, 10 |
| 6 `eq-hamilton-equations`, `def-symplectic-matrix-j`, `eq-pendulum-hamiltonian-scaled`, `thm-liouville-phase-volume`, `eq-leapfrog-step` | 5-1절, 꿰는 예 A, 4-2절의 `leapfrog` | 7~13 |
| 7 `eq-poisson-bracket`, `eq-symplectic-condition`, `eq-generating-functions-table`, `eq-infinitesimal-canonical`, `eq-kepler-poisson-algebra` | 5-1·5-5절 | 8, 9, 10, 12, 13 |
| 8 `eq-hamilton-jacobi-equation`, `def-characteristic-function` | 5-1절 | 9 |
| 9 `eq-action-variable`, `eq-pendulum-hamiltonian-series`, `eq-kepler-hamiltonian-actions`, `thm-liouville-arnold` | 5-1절, 꿰는 예 A·B | 10, 11 |
| 10 `eq-resonance-half-width`, `eq-chirikov-overlap`, `thm-kam` | 공명의 반폭 \(2\sqrt{\epsilon V/\lvert H_0''\rvert}\), 겹침 기준 | 11 |
| 11 `eq-standard-map` | 5-6절 | 6(예고), 10(예고) |
| 12 `def-canonical-momentum-density`, `eq-field-canonical-bracket` | 5-7절 | 13 |

### 1부 라그랑주 역학

#### 01 변분 원리와 라그랑주 방정식 (기준 장)

- **절**: 1 뉴턴 역학에서 남는 질문 · 2 구속과 일반화 좌표 · 3 달랑베르 원리에서 라그랑주 방정식으로 · 4 해밀턴 원리 다시 보기 · 5 라그랑주 승수와 구속력 · 6 속도에 기대는 퍼텐셜: 전자기장 속의 전하 · 7 마찰과 레일리 흩어지기 함수 · 8 라그랑지안을 세우는 법과 수치 풀이
- **선수**: 없음(학부 3·6·21장, 0절)
- **미리 정한 `id`**: `math-newtonian-recap` · `def-holonomic-constraint` `def-generalized-coordinates` `def-virtual-displacement` `def-ideal-constraint` · `thm-dalembert-principle` `eq-dalembert-principle` `thm-lagrange-from-dalembert` `eq-lagrange-generalized-force` `eq-lagrange-mechanics` · `math-hamilton-principle-recap` `thm-point-transformation-covariance` `thm-lagrangian-total-derivative` `eq-lagrangian-total-derivative` `ex-second-variation-oscillator` · `thm-multiplier-constraint-force` `eq-lagrange-multiplier-eom` `calc-pendulum-multiplier-tension` `ex-hoop-rolling-incline` `ex-nonholonomic-rolling-disk` · `def-velocity-dependent-potential` `eq-charged-particle-lagrangian-nr` `calc-gauge-lagrangian-total-derivative` · `def-rayleigh-dissipation` `eq-rayleigh-dissipation` · `ex-double-pendulum-lagrangian` `code-lagrange-equations-sympy`
- **손 계산**
  - `calc-pendulum-multiplier-tension`: 극좌표 \((r, \theta)\)에 구속 \(f = r - l = 0\)을 승수로 붙여 \(r\) 방정식에서 \(\lambda = -mg(3\cos\theta - 2\cos\theta_0)\). 장력은 \(-\lambda\). **기대 값**: \(\theta_0 = 60°\)에서 바닥 \(2mg\)(1 kg이면 19.6133 N), 놓는 순간 \(\tfrac12mg\). \(\theta_0 = 90°\)면 바닥 \(3mg\), 놓는 순간 0. 확인: 원운동의 구심력으로 다시 계산.
  - `calc-gauge-lagrangian-total-derivative`: 균일한 \(\mathbf B = B\hat{\mathbf z}\)를 주는 두 퍼텐셜 \(\mathbf A_1 = (0, Bx, 0)\), \(\mathbf A_2 = \tfrac B2(-y, x, 0)\). **기대 값**: \(\mathbf A_1 - \mathbf A_2 = \nabla(\tfrac12Bxy)\), \(L_1 - L_2 = \dfrac{\mathrm d}{\mathrm dt}\left(\tfrac12q_eBxy\right)\). 정준 운동량은 다르고(\(p_x\): \(m\dot x\) 대 \(m\dot x - \tfrac12q_eBy\)) 운동 방정식은 같음. 회전 각진동수 \(q_eB/m\)(전자, 1 T: \(1.7588\times10^{11}\) rad/s).
- **코드** `code-lagrange-equations-sympy`(`data-check` 위 둘, `sympy numpy`): SymPy로 \(\partial L/\partial\dot q\)를 미분해 오일러-라그랑주 식을 **직접 조립**하는 함수. (1) 승수 붙인 진자에서 \(\lambda\)를 풀어 손 계산과 `assert`. (2) 두 게이지의 라그랑지안이 같은 운동 방정식을 주는지. (3) 넓히기: 진자를 60°에서 놓아 직접 짠 RK4로 적분 → **주기 6.743001**(\(\omega_0 = 1\)), 장력의 최댓값 2.000000 \(mg\), 에너지 오차. 이중 진자의 운동 방정식 조립은 예제와 연습문제로.
- **다른 예**: 빗면을 구르는 고리 `ex-hoop-rolling-incline`(가속도 \(\tfrac12g\sin\alpha\), 구름 구속의 승수 \(-\tfrac12mg\sin\alpha\) = 마찰력의 크기. 미끄러지지 않으려면 \(\mu_s \ge \tfrac12\tan\alpha\)), 2차 변분 `ex-second-variation-oscillator`(진동자에서 시간 간격이 반 주기 \(\pi/\omega\)를 넘으면 작용이 최소가 아님. 학부 21장 콜아웃을 받음), 비홀로노믹의 예(굴러가는 원판: 구속이 적분되지 않음을 보이는 데까지)
- **그림**: 구속면과 가상 변위, 진자의 극좌표와 장력, 구르는 고리, 두 게이지의 \(\mathbf A\) 화살표, 이중 진자
- **증명 수준**: 달랑베르 → 라그랑주 A(두 보조 식 \(\partial\dot{\mathbf r}/\partial\dot q = \partial\mathbf r/\partial q\)와 미분 순서 바꾸기를 밝힘), 점 변환 불변 A, 전미분 항 A(역: 같은 운동 방정식을 주는 라그랑지안이 이것뿐은 아님을 콜아웃으로), 승수와 구속력 A, 비홀로노믹 계에 변분 원리를 그대로 쓸 수 없다는 것 C
- **연습문제 방향**: 구면 진자, 돌아가는 막대 위의 구슬, 애트우드 기계 변형, 포물면 위의 입자와 수직 항력, 균일한 전기장·자기장 속 전하, `[코드]` 이중 진자·용수철 진자, (→ 2장) 순환 좌표 찾기, (→ 13장) 구면 위의 입자의 승수
- **경계**: 해밀턴 원리에서 오일러-라그랑주 방정식으로 가는 유도는 학부 21장(다시 하지 않음). 보존 법칙은 2장. 해밀토니안은 6장(여기서는 말하지 않음). 상대론적 입자는 전자기학 13장
- **흔한 오류**: 구속을 넣은 뒤의 좌표로는 구속력을 볼 수 없음 / 승수의 부호와 구속 함수의 규격화(\(f\)를 \(2f\)로 바꾸면 \(\lambda\)가 반) / 가상 변위와 실제 변위(시간에 기대는 구속) / \(\partial L/\partial q\)에서 \(\dot q\)를 고정 / 정준 운동량 \(m\mathbf v + q_e\mathbf A\)는 게이지에 기댐 / 회전 좌표에서 세운 라그랑지안에 원심 항이 저절로 들어감
- **유도 중심**: 아니오(기준 장. 메인 세션과 사용자가 확인)

#### 02 대칭과 보존량

- **절**: 1 순환 좌표와 보존되는 운동량 · 2 에너지 함수와 시간 병진 · 3 뇌터 정리 · 4 병진과 회전: 운동량과 각운동량 · 5 갈릴레이 부스트와 질량 중심 · 6 전미분 항이 있는 대칭과 숨은 대칭 · 7 역학적 닮음 · 8 비리얼 정리
- **선수**: 1장(라그랑주 방정식, `thm-lagrangian-total-derivative`)
- **미리 정한 `id`**: `thm-cyclic-coordinate` · `eq-energy-function-h` `thm-energy-function-conservation` `ex-bead-rotating-hoop` `calc-bead-hoop-energy-function` · `def-noether-symmetry-mechanics` `thm-noether-mechanics` `eq-noether-condition` `eq-noether-charge-mechanics` · `ex-noether-translation-rotation` `ex-helical-symmetry` · `thm-galilean-boost-charge` `eq-galilean-boost-charge` · `ex-damped-oscillator-noether` `ex-kepler-hidden-symmetry-preview` · `thm-mechanical-similarity` `eq-similarity-scaling` · `thm-virial-mechanics` `eq-virial-mechanics` `calc-kepler-virial-averages` · `code-noether-charge-check`
- **손 계산**
  - `calc-bead-hoop-energy-function`: 각속도 \(\omega\)로 도는 반지름 \(R\)의 고리 위 구슬(\(\theta\)는 바닥에서 잼). \(L = \tfrac12mR^2(\dot\theta^2 + \omega^2\sin^2\theta) + mgR\cos\theta\). **기대 값**: \(h = \tfrac12mR^2(\dot\theta^2 - \omega^2\sin^2\theta) - mgR\cos\theta\)는 보존되고 \(E = T + V\)는 보존되지 않음(\(E - h = mR^2\omega^2\sin^2\theta\)). 평형 \(\cos\theta_0 = g/\omega^2R\). \(\omega^2 = 2g/R\)이면 \(\theta_0 = 60°\), 작은 진동 \(\Omega = \omega\sin\theta_0 = 0.866025\,\omega\), 평형에서 \(h = -\tfrac58mR^2\omega^2\), \(E = +\tfrac18mR^2\omega^2\). \(\omega^2 < g/R\)이면 바닥만 평형.
  - `calc-kepler-virial-averages`: 꿰는 예 B에서 이심 근점각으로 시간 평균. **기대 값**: \(\langle1/r\rangle = 1/a = 1\), \(\langle V\rangle = -1\), \(\langle T\rangle = 0.5\), \(2\langle T\rangle = -\langle V\rangle\).
- **코드** `code-noether-charge-check`(`sympy numpy`): \((\tau, \xi, K)\)를 받아 \(Q = \sum p\xi - h\tau - K\)를 만들고 운동 방정식을 넣어 \(\mathrm dQ/\mathrm dt = 0\)을 확인하는 함수. (1) 고리 위 구슬의 \(h\)와 평형 값. (2) 회전 → \(L_z\), 부스트 → \(pt - mx\), 나선 대칭 \(V(\rho, \phi - k_hz)\) → \(p_\phi + p_z/k_h\). (3) 넓히기: 감쇠 진동자 \(L = e^{\gamma t}(\tfrac12m\dot x^2 - \tfrac12kx^2)\)의 대칭 \(\tau = 1\), \(\xi = -\tfrac12\gamma x\), \(K = 0\) → 보존량 \(e^{\gamma t}(\tfrac12m\dot x^2 + \tfrac12kx^2 + \tfrac12\gamma mx\dot x)\). 케플러 궤도의 \(\langle T\rangle = 0.500000\), \(\langle V\rangle = -1.000000\)을 수치 평균으로.
- **그림**: 도는 고리와 유효 퍼텐셜의 쌍갈래, 대칭 변환이 경로를 옮기는 모습, 닮은 궤도 두 개
- **증명 수준**: 뇌터 정리 A(시간 변환과 전미분 항까지. 조건 \(\delta(L\,\mathrm dt) = \epsilon\,\mathrm dK\)를 성분으로 풀어 쓴 `eq-noether-condition`을 먼저 유도), 역 정리(보존량 → 대칭)는 7장으로, 비리얼 정리 A(유계 운동의 조건), 역학적 닮음 A
- **연습문제 방향**: 병진·회전 대칭의 조합, 균일한 중력장의 부스트 대칭, 균일한 자기장 속의 병진 대칭(전미분 항이 생김 → 보존량 \(m\mathbf v + q_e\mathbf B\times\mathbf r\)), 닮음으로 주기의 진폭 의존성, `[코드]` 주어진 변환이 대칭인지 판정, (→ 7장) 같은 보존량이 변환을 만든다는 것, (→ `qft` 1장) 장의 경우
- **경계**: 해밀턴 쪽의 뇌터 정리(생성자)는 7장 6절. 룽게-렌츠 벡터의 보존은 3장, 그 대칭 대수는 7장 7절(6절은 예고만). 장의 뇌터 정리는 전자기학 13장과 `qft`
- **흔한 오류**: \(h \ne E\)인 경우(시간에 기대는 구속, 회전계) / \(\partial L/\partial t = 0\)과 \(\mathrm dL/\mathrm dt = 0\)의 혼동 / 라그랑지안이 변하지 않아야만 대칭이라는 오해(전미분만큼 변해도 됨) / 보존량의 전체 부호와 \(K\)의 부호 / 비리얼 정리를 유계가 아닌 운동에 씀
- **유도 중심**: **예**

#### 03 중심력과 산란

- **절**: 1 두 물체 문제와 환산 질량 · 2 유효 퍼텐셜과 궤도의 분류 · 3 궤도 방정식 · 4 케플러 문제 · 5 룽게-렌츠 벡터 · 6 닫힌 궤도와 베르트랑 정리 · 7 산란각과 단면적 · 8 러더퍼드 산란과 실험실계
- **선수**: 1장. 약한 선수 2장(순환 좌표, 비리얼)
- **미리 정한 `id`**: `thm-two-body-reduction` `eq-reduced-mass-lagrangian` · `eq-effective-potential-central` `eq-orbit-integral` `ex-orbit-classification` · `thm-binet-equation` `eq-binet-equation` · `thm-kepler-conic-orbit` `eq-kepler-conic` `eq-kepler-elements` `eq-kepler-third-law` `eq-kepler-equation` `calc-kepler-orbit-half-eccentricity` · `thm-runge-lenz-conservation` `eq-runge-lenz-mechanics` `eq-runge-lenz-magnitude` · `thm-apsidal-angle` `eq-apsidal-angle` `thm-bertrand` `calc-precession-inverse-square-perturbation` · `def-classical-cross-section` `eq-scattering-angle-integral` `eq-cross-section-impact` `ex-hard-sphere-scattering` · `thm-rutherford-classical` `eq-rutherford-classical` `calc-rutherford-alpha-gold` `eq-lab-cm-angle` · `code-orbit-scattering-integrals`
- **손 계산**
  - `calc-kepler-orbit-half-eccentricity`: 꿰는 예 B의 표 전체(\(\ell\), \(E\), 끝점, 속력, 케플러 방정식의 한 점, \(\mathbf A\)).
  - `calc-precession-inverse-square-perturbation`: \(\beta/r^2\) 섭동의 **정확한** 근일점 이동 \(-0.082137\)과 1차 어림 \(-0.083776\).
  - `calc-rutherford-alpha-gold`: 꿰는 예 B의 알파 산란 값.
- **코드** `code-orbit-scattering-integrals`(`numpy scipy`): 궤도 적분 \(\Delta\phi = 2\int_{r_{\min}}^{r_{\max}}\dfrac{\ell\,\mathrm dr/r^2}{\sqrt{2m(E - V_{\mathrm{eff}})}}\)를 **끝점의 특이성을 치환으로 없애고** 직접 구적. (1) 케플러에서 \(2\pi\), 케플러 방정식을 뉴턴법으로 풀어 2.020980. (2) \(\beta/r^2\)에서 \(-0.082137\). 산란각 적분으로 쿨롱의 \(b(\Theta)\) 대조. (3) 넓히기: \(-\varepsilon_3/r^3\) 섭동의 이동 0.068942(1차 0.067021), 힘이 \(r^n\)에 비례할 때 원 궤도 근처의 근점각 \(\pi/\sqrt{3 + n}\)을 수치로(\(n = 1\): 90°, \(n = -2\): 180°).
- **그림**: 유효 퍼텐셜과 궤도의 종류, 타원과 \(\mathbf A\), 닫히지 않는 장미꼴 궤도, 충돌 매개변수와 산란각, 질량 중심계와 실험실계의 속도 그림
- **증명 수준**: 비네·케플러·룽게-렌츠·러더퍼드 A, 근점각 공식 A(원 궤도 근처), 베르트랑 정리 B(1차 조건에서 \(n\)이 유리수 조건을 만족해야 함까지 유도하고 나머지는 생각만), 무지개 산란과 궤도 돌기 C
- **연습문제 방향**: 등방 진동자의 궤도(중심이 타원의 가운데), 유카와 꼴 퍼텐셜의 원 궤도 안정성, 단단한 구(\(\mathrm d\sigma/\mathrm d\Omega = R^2/4\), 전체 \(\pi R^2\)), \(1/r^2\) 척력의 단면적, 같은 질량의 실험실계 각(\(\vartheta_{\mathrm{lab}} = \Theta/2\)), `[코드]` 산란각 적분, (→ 7장) \(\mathbf A\)의 괄호, (→ 9장) 지름 작용
- **경계**: \(\mathbf A\)의 보존을 운동 방정식에서 직접 보이는 데까지(괄호는 7장, 해밀턴-야코비 분리는 8장, 작용 변수는 9장, 평균법은 10장). 양자 산란은 양자역학 13장. 일반상대론의 궤도는 `relativity` 9장
- **흔한 오류**: 환산 질량과 실제 질량의 혼동(주기, 각운동량) / \(\kappa\)의 부호와 척력에서의 쌍곡선 가지 / 산란각 적분의 끝점 특이성 / 단면적의 \(\lvert\mathrm db/\mathrm d\Theta\rvert\) 절댓값 / 러더퍼드의 전체 단면적은 발산 / 근일점 이동의 부호
- **유도 중심**: 아니오

#### 04 강체

- **절**: 1 강체의 자리: 회전 행렬과 두 좌표계 · 2 각속도 · 3 오일러 각 · 4 관성 텐서와 운동 에너지 · 5 오일러 방정식 · 6 자유 팽이 · 7 무거운 대칭 팽이 · 8 회전 좌표계
- **선수**: 1장. 약한 선수 2장(순환 좌표), 3장(유효 퍼텐셜의 쓰임)
- **미리 정한 `id`**: `def-body-space-frames` `eq-space-body-relation` · `def-angular-velocity-matrix` `eq-angular-velocity-space-body` `thm-angular-velocity-addition` · `def-euler-angles-zyz` `eq-euler-angles-zyz` `eq-omega-body-euler` `eq-omega-space-euler` `calc-euler-angle-angular-velocity` · `math-inertia-tensor-recap` `eq-rigid-kinetic-energy` · `thm-euler-equations-rigid` `eq-euler-equations-rigid` · `ex-free-symmetric-top` `eq-free-top-precession` `thm-intermediate-axis` `eq-free-top-stability` · `eq-symmetric-top-lagrangian` `eq-top-conserved-momenta` `eq-top-effective-potential` `calc-top-nutation-bounds` `eq-fast-top-precession` `thm-sleeping-top` `eq-sleeping-top-condition` · `thm-rotating-frame-forces` `eq-rotating-frame-eom` `ex-foucault-pendulum` · `code-rigid-body-top`
- **손 계산**
  - `calc-euler-angle-angular-velocity`: \(R^{\mathsf T}\dot R\)에서 \(\boldsymbol\omega_{\mathrm b}\)를 읽는 과정을 \(\psi = 0\)에서 손으로. **기대 값**: \((\phi, \theta, \psi) = (0, 60°, 0)\), \((\dot\phi, \dot\theta, \dot\psi) = (1, 0, 2)\)에서 \(\boldsymbol\omega_{\mathrm b} = (-0.866025, 0, 2.5)\), \(\boldsymbol\omega_{\mathrm s} = (1.732051, 0, 2)\), 둘 다 \(\lvert\boldsymbol\omega\rvert^2 = 7\).
  - `calc-top-nutation-bounds`: 꿰는 예 C. \(\dot u^2 = u(1 - 2u)(2 - u)\), 60°~90°, 정상 세차 \(2 \pm \sqrt2\), 잠자는 조건의 경계.
- **코드** `code-rigid-body-top`(`numpy scipy`): (1) 오일러 각에서 \(R\)을 만들고 수치 미분한 \(R^{\mathsf T}\dot R\)에서 \(\boldsymbol\omega_{\mathrm b}\)를 읽어 손 계산과 `assert`. (2) 팽이의 \(u\) 방정식의 근 0, 0.5, 2와 구적으로 \(T_\theta = 3.371501\), \(\phi\) 전진 1.685750. (3) 넓히기: \(p_\psi = 10\)에서 \(\Delta u = 0.015301\), 평균 세차 0.100489(장동 한 번의 평균). 오일러 방정식을 적분해 \((1, 2, 3)\) 팽이의 가운데 축 성장률 0.577(둘째 자리까지)과 \(2T\), \(\lvert\boldsymbol\Pi\rvert^2\)의 보존.
- **다른 값**: 푸코 진자(서울 37.57°N): 진동면이 한 바퀴 도는 데 39.25 h, 시간당 9.17°, 한 항성일에 219.50°. 자이로스코프(반지름 5 cm 원판, 축 길이 5 cm, 초당 50회전): 세차 주기 5.03 s, 잠자는 조건은 초당 9.97회전 이상. 지구의 오일러 주기(약 305일)와 챈들러 운동(약 433일)은 **확인 필요**라 집필자가 출처를 확인하거나 숫자 없이 말로만.
- **그림**: 두 좌표계, 오일러 각(마디선), 자유 대칭 팽이의 두 원뿔, 관성 타원체 위의 궤적(가운데 축 근처의 안장), 팽이 축의 자취 세 가지(고리·첨점·물결), \(V_{\mathrm{eff}}(\theta)\), 푸코 진자
- **증명 수준**: \(\dot RR^{\mathsf T}\)의 반대칭성과 각속도 A, 오일러 각의 각속도 A, 오일러 방정식 A, 가운데 축 정리 A(선형화)와 관성 타원체의 그림, 대칭 팽이 A, 회전 좌표계의 힘 A, 테니스 라켓의 뒤집힘(분리선 위의 운동) C
- **연습문제 방향**: 원뿔·원판·직육면체의 자유 운동, 마디선을 쓴 각속도의 분해, zxz로 쓴 식을 zyz로 옮기기(관례 문제), 정상 세차의 두 갈래와 안정성, 코리올리 힘에 따른 낙하 편향, `[코드]` 팽이 축의 자취 분류, (→ 7장) \(\{\Pi_i, \Pi_j\}\), (→ 9장) 팽이의 작용 변수
- **경계**: 관성 텐서의 정의와 주축은 학부 8·22장(요약만). 회전군의 일반론은 대학원 수리 3장. 팽이의 해밀토니안은 6장, 리-푸아송 괄호는 7장 8절. 라그랑주 점은 5장
- **흔한 오류**: 공간 성분과 물체 성분의 혼동(\(\boldsymbol\omega\), \(\mathbf L\)) / 능동·수동 회전 / 오일러 각의 순서(zxz 교재의 \(\omega_1, \omega_2\)와 다름. \(\omega_3\)와 대칭 팽이의 \(L\)은 같음) / \(\boldsymbol\omega\)는 어떤 각의 시간 미분이 아님 / \(p_\phi \ne I\dot\phi\) / 오일러 방정식은 물체 좌표계의 식 / 코리올리 힘의 부호와 인수 2
- **유도 중심**: 아니오

#### 05 미소 진동

- **절**: 1 평형과 선형화 · 2 정규 모드와 정규 좌표 · 3 영 모드와 대칭 · 4 강제 진동과 감쇠: 모드별 응답 · 5 사슬과 분산 관계 · 6 회전계의 평형과 자이로 항 · 7 매개 공명 · 8 비조화 보정: 진폭에 기대는 진동수
- **선수**: 1장. 약한 선수 2장(대칭과 영 모드), 4장(회전 좌표계)
- **미리 정한 `id`**: `thm-linearized-lagrangian` `eq-small-oscillation-lagrangian` · `math-generalized-eigen-recap` `eq-mode-eigen-problem` `calc-double-pendulum-modes` · `thm-zero-mode-symmetry` `ex-linear-triatomic-zero-mode` · `eq-modal-response` · `thm-chain-dispersion` `eq-chain-dispersion` `eq-chain-modes-fixed` · `thm-gyroscopic-stability` `eq-gyroscopic-eom` `ex-lagrange-points-routh` `eq-routh-mass-condition` · `def-floquet-matrix` `thm-parametric-resonance` `eq-parametric-growth-rate` `calc-parametric-resonance-growth` `ex-kapitza-pendulum` `eq-kapitza-condition` · `thm-lindstedt-frequency-shift` `eq-duffing-frequency-lindstedt` · `code-small-oscillations`
- **손 계산**
  - `calc-double-pendulum-modes`: 같은 \(m\), \(l\)의 이중 진자. \(\mathsf M = ml^2\begin{pmatrix}2&1\\1&1\end{pmatrix}\), \(\mathsf K = mgl\begin{pmatrix}2&0\\0&1\end{pmatrix}\). **기대 값**: \(\omega^2 = (2 \mp \sqrt2)g/l\), \(\omega = 0.765367,\ 1.847759\ \sqrt{g/l}\), 모드 모양 \(\theta_2/\theta_1 = \pm\sqrt2\). 확인: \(\mathsf M\)-직교.
  - `calc-parametric-resonance-growth`: \(\ddot x + \omega_0^2[1 + h\cos((2\omega_0 + \varepsilon_{\mathrm d})t)]x = 0\)을 느리게 변하는 진폭으로. **기대 값**: 성장률 \(s = \tfrac12\sqrt{(h\omega_0/2)^2 - \varepsilon_{\mathrm d}^2}\). \(\omega_0 = 1\), \(h = 0.1\), 정확한 공명에서 \(s = 0.025\), 불안정 띠 \(\lvert\varepsilon_{\mathrm d}\rvert < 0.05\).
- **코드** `code-small-oscillations`(`numpy sympy`): (1) 라그랑지안의 2차 미분으로 \(\mathsf M\), \(\mathsf K\)를 **조립**하고 \(\mathsf M^{-1}\mathsf K\)의 고유값에서 0.765367, 1.847759. (2) 한 주기(\(\pi\))를 RK4로 적분해 플로케 행렬: \(\det = 1\), \(\operatorname{tr} = -2.0062\), 성장률 0.0250. 띠의 끝(\(\varepsilon_{\mathrm d} = 0.04, 0.06\))에서 \(\lvert\operatorname{tr}\rvert\)가 2보다 큰지 작은지. (3) 넓히기: 양 끝을 고정한 \(N = 8\) 사슬의 진동수가 \(2\omega_0\sin(n\pi/18)\)(0.3473 … 1.9696)인지, 더핑 \(\ddot x + x + 0.1x^3 = 0\)(진폭 1)의 주기 6.060657 → \(\omega = 1.03672\)(1차 1.0375, 2차 \(1 + \tfrac38\epsilon - \tfrac{21}{256}\epsilon^2 = 1.03668\)).
- **다른 값**: \(N = 3\) 사슬 \(\omega_n = 2\omega_0\sin(n\pi/8) = 0.765367,\ 1.414214,\ 1.847759\)(이중 진자와 **우연히 같은 수**이므로 한 절에 나란히 두지 않음). 카피차 진자(\(g = l = 1\), 받침점 진폭 0.1, 진동수 20): 조건 \(a^2\Omega_{\mathrm d}^2 > 2gl\), 거꾸로 선 평형 둘레의 느린 주기 예측 6.283, 수치 6.248(작은 진폭), 6.27(진폭 0.1 rad). 라우스 조건 \(\mu_{\mathrm m}(1 - \mu_{\mathrm m}) < \tfrac1{27}\) → \(\mu_{\mathrm m} < 0.038521\)(질량비 24.96 이상).
- **그림**: 퍼텐셜의 2차 어림, 이중 진자의 두 모드, 사슬의 분산 곡선과 첫 브릴루앙 영역, 회전계 유효 퍼텐셜의 등고선과 다섯 평형점, 매개 공명의 불안정 혀, 진폭-진동수 곡선
- **증명 수준**: 선형화 A, 고유값 문제는 링크, 영 모드 정리 A(연속 대칭 하나에 영 모드 하나), 사슬의 분산 A, 자이로 항이 있을 때의 안정성 A(2 자유도. 퍼텐셜의 극대가 안정해질 수 있음), 매개 공명 A(첫 띠), 플로케 정리 B, 린드스테트 1차 A·2차는 결과와 코드
- **연습문제 방향**: 세 원자 분자의 굽힘 없는 모형과 영 모드, 두 진자와 용수철, 감쇠가 있는 모드, 단위 세포에 질량이 둘인 사슬(광학 가지), 푸코 진자를 자이로 항으로, 그네의 매개 공명, `[코드]` 플로케 행렬로 안정 지도, (→ 10장) 영년항, (→ 12장) 연속 극한
- **경계**: 고유값 문제의 수학은 학부 8장. 여러 척도 방법은 대학원 수리 16장(같은 \(\tfrac38\epsilon a^2\)를 링크). 정준 섭동론은 10장. 사슬의 연속 극한은 12장. 플로케 행렬이 넓이를 지키는 사상이라는 것은 7·11장에서 다시
- **흔한 오류**: 평형이 아닌 점에서 전개 / \(\mathsf M\)이 단위 행렬이 아닐 때 보통의 고유값 문제로 푸는 것 / 모드 벡터의 직교성은 \(\mathsf M\)에 대한 것 / 영 모드를 버리면 안 되는 경우 / 퍼텐셜의 극대는 언제나 불안정하다는 오해 / 매개 공명은 구동 진동수가 \(2\omega_0\) 근처 / 급수에 남은 영년항
- **유도 중심**: 아니오

### 2부 해밀턴 역학

#### 06 해밀턴 방정식과 위상 공간

- **절**: 1 르장드르 변환과 해밀토니안 · 2 해밀턴 방정식 · 3 위상 공간과 위상 흐름: 진자 · 4 전자기장 속의 전하 · 5 위상 공간의 변분 원리 · 6 순환 좌표와 라우스 함수 · 7 리우빌 정리 · 8 심플렉틱 적분기
- **선수**: 1장(라그랑주 방정식, 하전 입자의 라그랑지안). 약한 선수 2장(\(h\)), 4장(팽이의 라그랑지안. 5-4절의 식으로 충분)
- **미리 정한 `id`**: `math-legendre-recap-mechanics` `def-hamiltonian-legendre` `eq-hamiltonian-legendre` `calc-hamiltonian-from-lagrangian` · `thm-hamilton-equations` `eq-hamilton-equations` `eq-hamiltonian-time-derivative` `def-symplectic-matrix-j` `eq-hamilton-symplectic-form` · `def-phase-flow` `ex-pendulum-phase-portrait` `eq-pendulum-hamiltonian-scaled` · `eq-charged-particle-hamiltonian-nr` `ex-landau-gauge-guiding-center` · `thm-phase-space-action-principle` `eq-phase-space-action-mechanics` · `def-routhian` `eq-routhian` `ex-routhian-central-force` · `thm-liouville-phase-volume` `eq-liouville-equation` `thm-poincare-recurrence` · `def-symplectic-integrator` `eq-leapfrog-step` `calc-symplectic-euler-area` `code-symplectic-integrators`
- **손 계산**
  - `calc-hamiltonian-from-lagrangian`: 대칭 팽이의 라그랑지안에서 \(p_\theta, p_\phi, p_\psi\)를 구하고 속도를 풀어 \(H\)를 얻음(꿰는 예 C의 식). **기대 값**: 꿰는 예 C의 처음 점에서 \(H - p_\psi^2/2I_3 = 0.5\). 해밀턴 방정식 \(\dot p_\phi = \dot p_\psi = 0\), \(\dot\phi = (p_\phi - p_\psi\cos\theta)/(I_1\sin^2\theta)\).
  - `calc-symplectic-euler-area`: 진자에서 한 걸음의 야코비 행렬식. **기대 값**: 보통의 오일러 \(\det = 1 + h^2\cos q\)(\(h = 0.1\), \(q = 0\)에서 1.01), 심플렉틱 오일러 \(\det = 1\), 도약 개구리 \(\det = 1\). 진동자에서 보통의 오일러는 걸음마다 에너지가 \(1 + h^2\)배, 심플렉틱 오일러는 \(q^2 + p^2 - hqp\)를 정확히 지킴.
- **코드** `code-symplectic-integrators`(`numpy`): 진자 \(q_0 = \pi/2\), \(p_0 = 0\)(\(E = 0\)), \(h = 0.1\). 네 방법을 직접 구현. (1) 한 걸음의 야코비 행렬을 수치 미분해 행렬식 1.01, 1, 1. (2) \(10^4\)걸음 뒤: 보통의 오일러 \(E > 40\)(48.45. 찍을 때는 문턱과 견줌), 심플렉틱 오일러 \(\max\lvert E\rvert = 0.0453\), 도약 개구리 \(\max\lvert E\rvert = 0.00208\), RK4 \(\lvert E\rvert = 7.9\times10^{-5}\). (3) 넓히기: \(10^5\)걸음에서 RK4는 \(7.9\times10^{-4}\)로 **걸음 수에 비례해 자라고** 도약 개구리는 0.00208에 머묾. 처음 조건의 원(중심 \((1.0, 0.5)\), 반지름 0.3, 꼭짓점 2000개)을 \(t = 10\)까지 흘려 넓이 0.28274가 지켜지는지(감쇠 \(\gamma = 0.1\)을 켜면 \(e^{-1} = 0.3679\)배).
- **그림**: 르장드르 변환(접선의 절편), 진자의 위상 초상과 분리선, 덩어리가 늘어나며 넓이를 지키는 모습, 네 적분기의 에너지 오차, 자기장 속 전하의 원운동과 인도 중심
- **증명 수준**: 해밀턴 방정식 A(조건 \(\det W_{ij} \ne 0\). 깨지면 13장), 위상 공간의 변분 원리 A(끝점 조건), 리우빌 정리 A(흐름의 발산이 0, 그리고 야코비 행렬식의 시간 미분), 푸앵카레 재귀 B, 심플렉틱 적분기가 지키는 것(심플렉틱 조건은 7장에서 이름 붙임) A, 고친 해밀토니안의 존재 C
- **연습문제 방향**: 구면 진자·중심력의 해밀토니안, 회전 좌표계의 \(H\)(\(= h\)), 상대론적 자유 입자(학부 3장 문제를 이어서), 라우스 함수로 팽이를 1 자유도로, 감쇠 진동자의 위상 넓이, `[코드]` 걸음 크기와 오차의 차수, (→ 7장) 해밀턴 흐름이 정준 변환, (→ 11장) 심플렉틱 오일러가 표준 사상, (→ `frg`) 리우빌 방정식에서 앙상블로
- **경계**: 르장드르 변환의 성질은 학부 3장(그 장의 콜아웃을 받음). 푸아송 괄호와 정준 변환은 7장(이 장은 괄호를 쓰지 않음). 특이 라그랑지안은 13장. 통계역학은 하지 않음
- **흔한 오류**: \(H\)를 속도로 적어 둔 채 미분 / \(H = T + V\)가 아닌 경우 / \(\partial H/\partial t = -\partial L/\partial t\)의 부호 / 정준 운동량과 \(m\mathbf v\)(게이지에 기대는 쪽이 어느 것인가) / 리우빌 정리는 넓이를 지키지 모양을 지키지 않음 / 흩어지는 계에는 성립하지 않음 / RK4가 차수가 높으니 오래 적분해도 낫다는 오해
- **유도 중심**: 아니오

#### 07 푸아송 괄호와 정준 변환

- **절**: 1 푸아송 괄호 · 2 심플렉틱 행렬로 쓴 역학 · 3 정준 변환과 심플렉틱 조건 · 4 생성 함수 · 5 무한소 정준 변환과 생성자 · 6 대칭과 보존량: 해밀턴 쪽의 뇌터 정리 · 7 케플러 문제의 숨은 대칭 · 8 심플렉틱 형식과 비정준 괄호 (선택 절)
- **선수**: 6장(해밀턴 방정식, \(\mathbb J\)). 약한 선수 2장(뇌터 정리), 3장(\(\mathbf A\)), 4장(오일러 방정식)
- **미리 정한 `id`**: `def-poisson-bracket` `eq-poisson-bracket` `thm-poisson-bracket-properties` `eq-jacobi-identity-poisson` `eq-poisson-time-evolution` `thm-poisson-conserved-bracket` `eq-fundamental-brackets` · `eq-poisson-matrix-form` · `def-canonical-transformation` `thm-symplectic-condition` `eq-symplectic-condition` `thm-bracket-invariance` `ex-hamiltonian-flow-canonical` · `def-generating-function` `thm-generating-function-f1` `eq-generating-functions-table` `calc-oscillator-generating-function` `ex-point-transformation-f2` · `thm-infinitesimal-canonical` `eq-infinitesimal-canonical` · `thm-noether-hamiltonian` `eq-angular-momentum-brackets` `calc-angular-momentum-brackets` · `thm-kepler-poisson-algebra` `eq-kepler-poisson-algebra` `eq-kepler-so4-hamiltonian` · `def-symplectic-form` `eq-hamiltonian-vector-field` `thm-darboux` `ex-lie-poisson-rigid-body` `eq-lie-poisson-bracket` · `code-poisson-brackets`
- **손 계산**
  - `calc-oscillator-generating-function`: \(F_1 = \tfrac12m\omega q^2\cot Q\)에서 변환과 \(K = \omega P\). **기대 값**: \(m = \omega = 1\), \((q, p) = (1, 1)\)에서 \(Q = \pi/4 = 0.785398\), \(P = 1\), \(H = K = 1\). 야코비 행렬 \(M\)의 행렬식 1, \(M\mathbb JM^{\mathsf T} = \mathbb J\).
  - `calc-angular-momentum-brackets`: \(\{x, L_z\} = -y\), \(\{y, L_z\} = x\), \(\{p_x, L_z\} = -p_y\), \(\{L_x, L_y\} = L_z\), \(\{L_z, \mathbf r^2\} = 0\)를 성분으로. 확인: 5-1절의 점검 값(반시계 회전).
- **코드** `code-poisson-brackets`(`sympy numpy`): 4-2절의 `pb`. (1) 기본 괄호, \(\{L_x, L_y\} = L_z\), 세 성분의 야코비 항등식, 진동자 변환의 \(M\mathbb JM^{\mathsf T} - \mathbb J = 0\). (2) 네 생성 함수의 관계를 진동자에서 대조(\(F_2 = F_1 + QP\)). (3) 넓히기: 케플러 문제에서 \(\{A_x, H\}\), \(\{L_x, A_y\} - A_z\), \(\{A_x, A_y\} + \tfrac{2H}mL_z\), \(A^2 - \kappa^2 - 2H\ell^2/m\), \(\mathbf A\cdot\mathbf L\)를 **무작위 숫자 점에서**(씨앗 고정) 계산해 \(10^{-12}\) 아래인지. 오일러 각으로 쓴 \(\Pi_i\)(대칭 팽이)의 \(\{\Pi_1, \Pi_2\} + \Pi_3\)도 같은 식으로.
- **그림**: 정준 변환이 위상 평면의 넓이를 지키는 모습(진동자의 원 → 띠), 네 생성 함수의 변수 짝, \(L_z\)가 만드는 흐름, \(\mathbf L\)과 \(\mathbf D\)가 만드는 두 구면
- **증명 수준**: 괄호의 성질과 야코비 항등식 A(행렬 꼴로), 푸아송의 정리 A, 심플렉틱 조건 ⇔ 괄호 보존 ⇔ 해밀턴 방정식의 꼴 보존 A(시간에 기대는 경우는 무한소 변환을 거쳐), 생성 함수 A, 해밀턴 흐름이 정준 변환 A, 해밀턴판 뇌터(양방향) A, 케플러 대수 A(계산은 접어도 됨), 다르부 정리 B, 리-푸아송 괄호 A(정의와 오일러 방정식의 재현)·일반론 C
- **연습문제 방향**: 주어진 변환이 정준인지 판정, \(Q = \ln(\sin p/q)\) 같은 변환의 생성 함수 찾기, 부호가 반대인 관례로 쓴 생성 함수를 옮기기(관례 문제), 균일한 자기장에서 운동학적 운동량의 괄호 \(\{mv_x, mv_y\} = q_eB\), 부스트의 생성자, `[코드]` 2 자유도 변환의 심플렉틱 조건, (→ 양자역학 3·8장) 교환자와 수소 원자, (→ 13장) 괄호의 행렬이 뒤집히지 않을 때
- **경계**: 라그랑주 쪽 뇌터 정리는 2장(다시 증명하지 않고 잇기만). 해밀턴-야코비는 8장(\(K = 0\)인 생성 함수는 예고만). 8절은 대학원 수리 6·7장을 읽은 독자를 위한 절이고 **뒤 장의 본문은 8절에 기대지 않음**. 모멘트 사상과 심플렉틱 축소는 C
- **흔한 오류**: 괄호의 부호와 \(\delta F = \epsilon\{F, G\}\)의 순서 / \(F_1\)~\(F_4\)의 부호 / \(K \ne H\)(시간에 기대는 변환) / 정준 변환이면 \(\det M = 1\)이지만 역은 1 자유도에서만 / 점 변환은 언제나 정준이지만 운동량도 함께 바뀜 / 공간 성분과 물체 성분의 괄호 부호가 반대 / \(\mathbf D\)는 \(E < 0\)에서만
- **유도 중심**: **예**

#### 08 해밀턴-야코비 이론

- **절**: 1 운동을 멈추는 변환 · 2 해밀턴-야코비 방정식과 야코비 정리 · 3 작용은 끝점의 함수 · 4 특성 함수와 에너지가 보존되는 계 · 5 변수 분리 · 6 케플러 문제: 구면 좌표와 포물선 좌표 · 7 파동 광학과의 유사성 · 8 해밀턴-야코비 방정식에서 슈뢰딩거 방정식으로
- **선수**: 7장(2종 생성 함수). 약한 선수 3장(케플러), 6장
- **미리 정한 `id`**: `def-hamilton-principal-function` `thm-hamilton-jacobi-equation` `eq-hamilton-jacobi-equation` `thm-jacobi-complete-integral` `eq-jacobi-beta-equations` `calc-hj-free-fall` · `thm-action-endpoint-function` `eq-action-endpoint-variation` `calc-oscillator-endpoint-action` · `def-characteristic-function` `eq-hj-time-independent` · `thm-hj-separation` `eq-hj-central-separated` `ex-hj-central-force` · `ex-hj-kepler-spherical` `ex-hj-kepler-parabolic` `eq-parabolic-coordinates-mechanics` · `eq-eikonal-mechanics-analogy` `thm-wavefront-trajectory-orthogonal` · `eq-schrodinger-to-hamilton-jacobi` · `code-hamilton-jacobi-check`
- **손 계산**
  - `calc-hj-free-fall`: \(H = p^2/2m + mgz\). \(W = -\dfrac{(2m(E - mgz))^{3/2}}{3m^2g}\), \(\beta = \partial S/\partial E\)에서 \(z = E/mg - \tfrac12g(t + \beta)^2\). 확인: 뉴턴의 답.
  - `calc-oscillator-endpoint-action`: \(S_{\mathrm{cl}} = \dfrac{m\omega}{2\sin\omega T}\left[(q^2 + q_0^2)\cos\omega T - 2qq_0\right]\). **기대 값**: \(m = \omega = 1\), \(q_0 = 0\), \(q = 1\), \(T = \pi/4\)에서 \(S_{\mathrm{cl}} = 0.5\), \(p = \partial S/\partial q = 1\), \(p_0 = -\partial S/\partial q_0 = 1.414214\), \(\partial S/\partial T = -1 = -E\). \(T \to \pi/\omega\)에서 발산(초점. 1장의 2차 변분과 이어짐).
- **코드** `code-hamilton-jacobi-check`(`sympy numpy scipy`): (1) 자유 입자와 진동자의 \(S_{\mathrm{cl}}\)을 해밀턴-야코비 방정식에 **대입**해 0인지, 끝점 미분이 운동량인지. (2) 진동자의 \(\partial W/\partial E = \tfrac1\omega\arcsin(q\sqrt{m\omega^2/2E})\)에서 \(q(t)\). (3) 넓히기: 진자(꿰는 예 A, \(q_0 = 0\), \(p_0 = 1\), \(T = 1\)): \(q(1) = 0.847799\), \(p(1) = 0.568569\), \(S_{\mathrm{cl}} = 1.235950\). 끝점을 조금 옮겨 다시 쏘아 맞춘 작용의 수치 미분이 \(\partial S/\partial q = 0.568569\), \(\partial S/\partial T = -E = 0.5\), \(\partial S/\partial q_0 = -1\)인지.
- **그림**: 한 점에서 나온 궤적 다발과 \(S\)의 등위선, 초점에서 궤적이 다시 모이는 모습, 포물선 좌표의 좌표선, 파면과 광선
- **증명 수준**: 해밀턴-야코비 방정식과 야코비 정리 A(조건 \(\det(\partial^2S/\partial q\,\partial\alpha) \ne 0\)), 끝점 변분 A, 분리의 절차 A, 케플러의 구면 좌표 분리 A, 포물선 좌표 분리 A(분리 상수가 \(A_z\)와 이어진다는 것은 **집필자가 계산해 확인**. 기획 때 하지 않음), 슈테켈 조건 C, 아이코날 유사성 A(식의 대응)·역사적 서술은 짧게, \(\psi = e^{\mathrm iS/\hbar}\)에서 \(\hbar \to 0\) A
- **연습문제 방향**: 균일한 힘, 비탈의 포물선 운동, 2차원 등방 진동자의 두 가지 분리(직교·극), 균일한 자기장, 스타르크 꼴 퍼텐셜이 포물선 좌표에서 분리됨, \(S_{\mathrm{cl}}\)에서 판플렉 행렬식(→ 양자역학 4장), `[코드]` 완전해에서 궤도 다시 그리기, (→ 9장) \(W\)에서 작용 변수
- **경계**: 작용-각 변수는 9장(닫힌 궤도의 적분은 하지 않음). WKB와 양자화 조건은 양자역학 11장·대학원 수리 16장. 양자역학 4장의 `eq-action-endpoint-derivatives`와 같은 식임을 링크
- **흔한 오류**: 완전해와 일반해의 혼동(상수 \(n\)개가 본질적으로 들어가야 함) / \(S\)의 두 얼굴(생성 함수 \(S(q, \alpha, t)\)와 끝점 함수 \(S_{\mathrm{cl}}\)) / \(\partial S/\partial q_0\)의 부호 / 분리 상수의 부호와 이름 / \(W\)의 제곱근 부호(전환점에서 가지가 바뀜) / 분리 가능성은 좌표에 기댐
- **유도 중심**: **예**

#### 09 작용-각 변수

- **절**: 1 닫힌 궤도와 작용 변수 · 2 각 변수 · 3 조화 진동자와 진자 · 4 적분 가능계와 불변 원환면 · 5 분리 가능계와 축퇴: 케플러 문제 · 6 단열 불변량 · 7 하네이 각 · 8 보어-조머펠트 양자화
- **선수**: 7장(정준 변환). 약한 선수 8장(\(W\). 5-1절의 식으로 충분), 3장(케플러), 6장(진자)
- **미리 정한 `id`**: `def-action-variable` `eq-action-variable` · `def-angle-variable` `eq-angle-variable-frequency` `thm-action-angle-canonical` · `ex-oscillator-action-angle` `calc-pendulum-action` `eq-pendulum-action-elliptic` `eq-pendulum-hamiltonian-series` `ex-bouncing-ball-action` · `def-integrable-system` `thm-liouville-arnold` `def-invariant-torus` · `ex-kepler-action-variables` `eq-kepler-radial-action` `eq-kepler-hamiltonian-actions` `def-degenerate-frequencies` · `thm-adiabatic-invariance` `eq-adiabatic-invariant` `calc-adiabatic-sudden-vs-slow` · `def-hannay-angle` `eq-hannay-angle` · `eq-bohr-sommerfeld-action` · `code-action-variables`
- **손 계산**
  - `calc-pendulum-action`: 꿰는 예 A. \(J(E)\)의 타원 적분 꼴을 유도하고 60°에서 \(J = \tfrac8\pi(1.467462 - 0.75\times1.685750) = 0.517316\), \(\omega = \pi/2K = 0.931808\). 급수 \(H(J)\)에 넣어 \(-0.499995\)(정확히는 \(-0.5\)). 분리선 \(J_{\mathrm{sx}} = 8/\pi\).
  - `calc-adiabatic-sudden-vs-slow`: 진동자의 \(\omega\)를 1에서 2로. 갑자기(\(x = 1\), \(p = 0\)인 순간): \(E_1/E_0 = 4\), \(J_1/J_0 = 2\). 느리게: \(E_1/E_0 \to 2\), \(J_1/J_0 \to 1\).
- **코드** `code-action-variables`(`numpy scipy mpmath`): (1) \(J = \tfrac1{2\pi}\oint p\,\mathrm dq\)를 전환점 특이성을 치환으로 없애고 구적: 진자 60° → 0.517316, \(\mathrm dE/\mathrm dJ\)의 수치 미분 → 0.931808. (2) 튀는 공(\(m = g = E = 1\)): \(J = \tfrac{2\sqrt2}{3\pi} = 0.300105\), \(\omega = \pi/\sqrt2 = 2.221441\). 케플러(꿰는 예 B): \(J_r = 0.133975\), \(-m\kappa^2/2(J_r + \ell)^2 = -0.5\). (3) 넓히기: \(\omega(t) = 1.5 - 0.5\cos(\pi t/T_\lambda)\)로 1에서 2까지 올릴 때 \(J_1/J_0\) = 0.945338(\(T_\lambda = 5\)), 0.985567(10), 0.999461(50), 0.999973(200).
- **그림**: 위상 평면에서 \(2\pi J\)가 넓이라는 것(진동과 회전), 진자의 \(J(E)\)와 \(\omega(J)\)(분리선에서 \(\omega \to 0\)), 원환면과 그 위의 감김(닫힘과 촘촘히 채움), 느리게 변하는 진동자의 위상 궤적, 보어-조머펠트의 넓이 조건
- **증명 수준**: 1 자유도의 구성 A(\(w\)가 한 주기에 \(2\pi\) 늘어남), 리우빌-아르놀트 B, 분리 가능계의 작용 변수 A, 케플러의 \(J_r\) A(학부 19장의 유수 계산 `ex-kepler-period-residue`를 링크), 단열 불변성 A(1 자유도, 평균법. 오차가 지수적으로 작다는 것은 C), 하네이 각 B(정의와 한 예. **공식과 예의 값은 집필자가 확인**. 푸코 진자의 하루 회전각 219.50°와 이어짐), 보어-조머펠트는 진술과 링크
- **연습문제 방향**: \(V \propto \lvert q\rvert^n\)의 \(E(J)\), 등방 진동자의 축퇴, 자기장 속 전하의 자기 모멘트(단열 불변량), 길이가 줄어드는 진자의 진폭, 2 자유도의 감김수, `[코드]` 진자의 \(J\)가 분리선을 넘을 때, (→ 10장) \(H(J)\)의 급수, (→ 양자역학 11·12장) 양자화 조건과 베리 위상
- **경계**: 섭동론은 10장. KAM은 10·11장. 양자화는 양자역학 11장(`eq-bohr-sommerfeld-qm`)과 대학원 수리 16장. 학부 11장의 주기 공식은 링크
- **흔한 오류**: \(2\pi\)(5-1절. \(2\pi\) 없는 관례에서는 \(\nu = \partial H/\partial J\)가 진동수) / 회전의 작용을 진동처럼 넓이 전체로 정의 / 분리선을 넘으면 \(J\)가 이어지지 않음 / 각 변수는 좌표의 각이 아님 / 케플러에서 세 진동수가 같다는 것과 궤도가 닫힌다는 것 / 단열 불변은 정확한 보존이 아님 / 공명을 지나면 깨짐
- **유도 중심**: 아니오

### 3부 비선형과 장

#### 10 정준 섭동론과 KAM

- **절**: 1 풀 수 없는 문제와 영년항 · 2 1차 섭동: 각에 대한 평균 · 3 생성 함수로 각을 지우기 · 4 2차 섭동 · 5 작은 분모와 공명 · 6 공명 근처의 운동: 진자 어림 · 7 KAM 정리 · 8 공명 겹침과 혼돈의 문턱
- **선수**: 9장(작용-각 변수. 약한 선수: 5-1·5-6절과 꿰는 예 A·B로 충분), 7장(생성 함수)
- **미리 정한 `id`**: `ex-secular-term-naive` · `thm-first-order-averaging` `eq-first-order-averaging` · `eq-homological-equation` `eq-perturbation-generating-function` · `thm-second-order-perturbation` `eq-second-order-perturbation` `calc-quartic-oscillator-perturbation` `calc-pendulum-perturbation-series` · `ex-kepler-precession-averaging` · `def-small-denominator` `eq-resonance-condition` · `thm-resonance-pendulum` `eq-resonance-pendulum-hamiltonian` `eq-resonance-half-width` · `def-diophantine-condition` `thm-kam` · `thm-chirikov-overlap` `eq-chirikov-overlap` · `code-canonical-perturbation`
- **손 계산**
  - `calc-quartic-oscillator-perturbation`: \(H = \tfrac12p^2 + \tfrac12q^2 + \tfrac14\epsilon q^4\). \(H_1 = J^2\sin^4w\), \(K_1 = \tfrac38J^2\), \(K_2 = -\tfrac{17}{64}J^3\), \(\omega(J) = 1 + \tfrac34\epsilon J - \tfrac{51}{64}\epsilon^2J^2\). **기대 값**(\(\epsilon = 0.1\)): \(J = 0.5\)에서 1차 0.509375, 2차 0.50904297, 정확 0.50906401. \(J = 1\)에서 1.0375, 1.03484375, 1.03515566. 확인: \(J \simeq a^2/2\)로 5장의 \(\tfrac38\epsilon a^2\).
  - `calc-pendulum-perturbation-series`: 꿰는 예 A. \(-q^4/24\)의 1차가 \(-J^2/16\), \(J^3\)의 계수는 \(q^6/720\)의 1차 \(+\tfrac1{288}\)과 \(q^4\) 항의 2차 \(-\tfrac{17}{2304}\)의 합 \(-\tfrac1{256}\). 9장의 정확한 값과 대조(\(J = 0.5\): 급수 0.48384857 대 정확 0.48384410).
- **코드** `code-canonical-perturbation`(`sympy numpy scipy`): (1) 푸리에 평균을 SymPy 적분으로 **직접** 해서 \(K_1\), \(S_1\), \(K_2\)를 만드는 함수 → \(\tfrac38J^2\), \(-\tfrac{17}{64}J^3\). (2) 구적과 근 찾기로 정확한 \(E(J)\)를 구해 위 값과 대조. (3) 넓히기: 진자의 급수, 케플러의 \(\beta/r^2\) 섭동에서 \(\langle\delta V\rangle = \beta/ab\)의 \(\ell\) 미분으로 근일점 이동 \(-0.083776\)(3장의 정확한 값 \(-0.082137\)과의 차이가 2차의 크기인지).
- **그림**: 영년항이 자라는 어림해와 정확한 해, 평균의 뜻(빠른 각을 지움), 공명 근처의 진자 꼴 섬과 폭, 작은 분모의 분포, 깨진 원환면과 살아남은 원환면, 겹치는 두 공명
- **증명 수준**: 1·2차 공식 A(차수별 식 `eq-homological-equation`을 세우고 평균으로 풂), 공명의 진자 어림 A(공명 각으로 옮기는 정준 변환, 반폭 \(2\sqrt{\epsilon V/\lvert H_0''\rvert}\)), KAM B(조건: 비축퇴 \(\det\partial^2H_0/\partial J^2 \ne 0\), 디오판토스 진동수, 작은 \(\epsilon\), 충분히 매끈한 섭동. 출처는 1-5절의 Pöschel), 네호로셰프 C, 겹침 기준 A(어림이라는 것을 밝힘. 표준 사상에서 \(K \simeq 2.47\), 실제 문턱은 그보다 낮음)
- **연습문제 방향**: \(q^3\) 섭동(1차는 0, 2차가 첫 보정), 결합된 두 진동자의 비공명 섭동, 1:1 공명에서 깨지는 곳, 달·행성 문제의 맛보기(평균된 사중극 항), 리 변환 방법과의 대응은 C로 소개, `[코드]` 3차까지 자동으로, (→ 11장) 겹침 뒤에 무슨 일이 생기는가, (→ `relativity` 9장) \(1/r^3\) 섭동
- **경계**: 작용-각 변수의 구성은 9장. 린드스테트와 여러 척도는 5장·대학원 수리 16장(같은 수를 링크). 사상과 혼돈의 수치는 11장. 천체역학의 일반론은 하지 않음
- **흔한 오류**: 옛 변수와 새 변수의 혼동(\(S_1(w, \bar J)\)) / 평균이 0이 아닌 항을 \(S_1\)에 넣음 / 2차에서 \(\partial\omega/\partial J\) 항을 빠뜨림 / 축퇴된 \(H_0\)(케플러, 등방 진동자)에 비축퇴 공식을 그대로 씀 / 급수가 수렴한다는 오해(점근 급수) / KAM이 "모든 원환면이 산다"는 뜻이 아님 / 겹침 기준을 정확한 문턱으로 씀
- **유도 중심**: **예**

#### 11 혼돈

- **절**: 1 적분 가능성이 깨질 때: 헤논-하일스 계 · 2 푸앵카레 단면 · 3 넓이를 지키는 사상과 표준 사상 · 4 고정점과 그 안정성 · 5 안정·불안정 다양체와 얽힘 · 6 마지막 KAM 곡선 · 7 리아푸노프 지수 · 8 흩어지는 계와 끌개
- **선수**: 6장(위상 흐름, 리우빌, 도약 개구리). 약한 선수 10장(공명 폭, KAM. 8절 머리의 표로 충분), 9장(원환면)
- **미리 정한 `id`**: `ex-henon-heiles` `eq-henon-heiles-hamiltonian` · `def-poincare-section` `thm-section-area-preserving` · `def-standard-map` `eq-standard-map` `thm-kicked-rotor-standard-map` · `def-tangent-map` `thm-fixed-point-residue` `eq-greene-residue` `calc-standard-map-fixed-points` · `thm-poincare-birkhoff` `def-homoclinic-tangle` · `eq-golden-kam-threshold` · `def-lyapunov-exponent` `eq-lyapunov-exponent` `eq-standard-map-lyapunov-large-k` · `eq-phase-volume-contraction` `ex-van-der-pol-limit-cycle` `ex-lorenz-attractor` `ex-driven-damped-pendulum` `def-strange-attractor` · `code-standard-map`
- **손 계산** `calc-standard-map-fixed-points`: 꿰는 예 D. 접선 사상과 \(\det = 1\), 두 고정점의 대각합과 고유값, \(K = 1\)에서 회전수 \(\tfrac16\)과 쌍곡점의 고유값 2.618034, 0.381966, 주기 2 궤도의 대각합 \(2 - K^2\).
- **코드** `code-standard-map`(`numpy`): (1) 접선 사상을 수치 미분으로 만들어 손 계산과 `assert`, 궤도를 따라 곱한 접선 사상의 행렬식이 1. (2) 접선 벡터를 다시 규격화하며 리아푸노프 지수: \(K = 0.5\)의 규칙 궤도는 0.01 아래(참·거짓으로 찍음), \(K = 10\)은 1.62(둘째 자리, \(\ln5 = 1.61\)과 견줌). (3) 넓히기: 헤논-하일스를 도약 개구리로 적분해 에너지 오차와 \(E = \tfrac1{12}\) 궤도의 규칙성(지수가 0.01 아래), \(E = \tfrac16\) 궤도의 지수가 0.05 위인지. **혼돈 궤도의 좌표와 셋째 자리는 찍지 않습니다.**
- **다른 값**: 탈출 에너지 \(\tfrac16\)과 세 안장점. 로렌츠 계 \((\sigma, r, b) = (10, 28, \tfrac83)\)의 위상 부피 수축률 \(-(\sigma + 1 + b) = -13.667\). 판데르폴의 극한 순환 진폭은 약한 비선형에서 2(평균법으로 유도). 확산 \(\langle(\Delta p)^2\rangle/n\)은 큰 \(K\)에서 \(K^2/2\) 근처(수치: \(K = 10\)에서 31.7, 20에서 279. 진동하는 보정이 있음. 보정식의 서지는 확인 필요)
- **그림**: 헤논-하일스의 퍼텐셜 등고선, 세 에너지의 단면(계산한 점), 표준 사상 \(K = 0.5, 0.97, 2\)(계산한 점. 4-5절의 점 수 제한), 쌍곡점의 다양체와 얽힘(도식), 리아푸노프 지수 대 \(K\), 로렌츠 끌개의 사영
- **증명 수준**: 단면 사상이 넓이를 지킴 A(2 자유도, 푸앵카레-카르탕 불변량을 쓰지 않고 리우빌 정리와 에너지 보존으로 설명하는 수준. 엄밀한 증명은 B), 찬 회전자에서 표준 사상 A, 고정점의 분류 A, 푸앵카레-버코프 B, 얽힘 B(그림과 생각), 마지막 KAM 곡선 C(값과 출처), 리아푸노프 지수의 정의와 셈법 A, 푸앵카레-벤딕손 C(학부 10장 콜아웃을 받아 진술), 이상한 끌개 C
- **연습문제 방향**: 다른 넓이 보존 사상(헤논의 2차 사상)의 고정점, 가속기 모드(\(K = 2\pi\)), 접선 사상의 곱과 잔류, 당구(원과 경기장)의 맛보기, 감쇠를 넣은 표준 사상의 넓이 수축, `[코드]` 단면 그리기와 회전수 재기, (→ `frg`) 통계적 서술로
- **경계**: KAM 정리의 진술은 10장. 흩어지는 계는 8절 하나(학부 10장이 넘긴 것만). 에르고딕 이론과 기호 동역학은 하지 않음. 양자 혼돈은 하지 않음
- **흔한 오류**: 혼돈은 무작위가 아니라 결정론 / 해밀턴 계에는 끌개가 없음 / 유한 시간 지수는 수렴이 느림 / 넓이 보존과 에너지 보존의 혼동(사상에는 에너지가 없음) / 수치 오차로 생긴 가짜 혼돈(심플렉틱 적분기를 쓰는 까닭) / 리아푸노프 지수 하나가 양이면 다른 하나는 음(합이 0)
- **유도 중심**: 아니오

#### 12 연속계와 장

- **절**: 1 사슬에서 줄로: 연속 극한 · 2 라그랑지안 밀도와 장의 운동 방정식 · 3 운동량 밀도와 해밀토니안 밀도 · 4 장의 푸아송 괄호 · 5 에너지와 파동 운동량의 흐름 · 6 모드로 본 장: 진동자의 모임 · 7 막과 탄성체 · 8 비선형 파동: 사인-고든 방정식
- **선수**: 6·7장(해밀턴 방정식, 괄호). 약한 선수 5장(사슬의 분산. 5-7절의 식으로 충분), 2장(뇌터)
- **미리 정한 `id`**: `thm-chain-continuum-limit` `eq-stretched-string-lagrangian` `calc-chain-dispersion-continuum` · `math-field-euler-lagrange-recap` `eq-field-el-higher-derivative` `ex-beam-equation` · `def-canonical-momentum-density` `eq-string-hamiltonian-density` `thm-field-hamilton-equations` `eq-field-hamilton-equations` · `def-field-poisson-bracket` `eq-field-poisson-bracket` `eq-field-canonical-bracket` `calc-string-bracket-wave-equation` · `thm-string-energy-momentum-flow` `eq-string-energy-continuity` `eq-wave-momentum-density` `ex-traveling-wave-power` · `thm-string-mode-oscillators` `eq-string-mode-hamiltonian` · `ex-membrane-lagrangian` `eq-elastic-lagrangian-density` `eq-elastic-wave-speeds` · `eq-sine-gordon` `ex-sine-gordon-kink` `eq-sine-gordon-kink` · `code-chain-to-string`
- **손 계산**
  - `calc-chain-dispersion-continuum`: 사슬의 \(\omega(k_{\mathrm w})\)와 줄의 \(ck_{\mathrm w}\)의 비. **기대 값**: \(k_{\mathrm w}a = 0.5\)에서 \(2\sin(0.25)/0.5 = 0.989616\), 어림 \(1 - (k_{\mathrm w}a)^2/24 = 0.989583\). \(c = a\sqrt{k/m}\).
  - `calc-string-bracket-wave-equation`: \(\dot u = \{u, H\} = \pi/\mu\), \(\dot\pi = \{\pi, H\} = \tau u_{xx}\), \(\{u(x), P\} = -u_x\)를 델타 함수의 부분 적분으로. 진행파 `ex-traveling-wave-power`의 **기대 값**: \(\mu = 0.01\) kg/m, \(\tau = 100\) N(\(c = 100\) m/s), 진폭 1 mm, 100 Hz에서 \(\langle\mathcal E\rangle = 1.974\times10^{-3}\) J/m, 일률 0.1974 W, \(\langle g\rangle = 1.974\times10^{-5}\) kg/s.
- **코드** `code-chain-to-string`(`numpy`): 양 끝을 고정한 \(N\)개 입자의 사슬. (1) 행렬을 조립해 고유 진동수가 \(2\sqrt{k/m}\sin(n\pi/2(N + 1))\)인지, 분산의 비 0.989616. (2) 격자에서 \(\pi_j = p_j/a\)로 놓으면 \(\{u_i, \pi_j\} = \delta_{ij}/a\)이고 \(\sum_ja\,(\delta_{ij}/a) = 1\)임을 확인(델타 함수의 격자판). (3) 넓히기: 오른쪽으로 가는 가우스 펄스를 도약 개구리로 보내 에너지 보존과 \(cP/E \to 1\)(격자를 촘촘히 할수록). 진자 사슬에 꺾임을 놓아 에너지가 연속 값 8에 다가가는지(속력 0.6이면 10).
- **다른 값**: 강철의 대표 값(\(Y = 200\) GPa, \(\nu_{\mathrm P} = 0.3\), \(\rho = 7850\ \mathrm{kg/m^3}\). **출처 확인 필요**)에서 \(\lambda_{\mathrm e} = 115.4\) GPa, \(\mu_{\mathrm e} = 76.92\) GPa, \(c_L = 5856\) m/s, \(c_T = 3130\) m/s, 가는 막대 \(\sqrt{Y/\rho} = 5048\) m/s, \(c_L/c_T = \sqrt{3.5} = 1.8708\)
- **그림**: 사슬과 줄(\(a \to 0\)), 분산 곡선의 직선 어림, 펄스와 에너지 흐름, 모드마다 진동자 하나, 세로파와 가로파, 진자 사슬의 꺾임과 그 모양
- **증명 수준**: 연속 극한 A(무엇을 고정하고 \(a \to 0\)인가), 장의 해밀턴 방정식 A(범함수 미분은 학부 21장 링크), 괄호에서 파동 방정식 A, 두 연속 방정식 A(운동 방정식에서 직접), 모드 분해 A, 탄성체의 두 속력 A(평면파 대입)·탄성론의 일반론은 넘김, 꺾임 해 A(1계 방정식으로 낮추기)·다중 솔리톤과 역산란 C, 이상 유체의 비정준 괄호 C
- **연습문제 방향**: 밀도가 고르지 않은 줄, 빔 방정식의 분산, 끝이 자유로운 줄의 모드, 막의 해밀토니안, 클라인-고든 꼴의 줄(탄성 바닥 위의 줄)의 분산과 군속도, 꺾임의 에너지를 분리선으로, `[코드]` 격자의 군속도, (→ `qft` 1·3장) 모드마다 진동자 하나가 양자화의 출발점, (→ 13장) 운동량 밀도가 0인 장
- **경계**: 6-3절의 경계 글(상대론적 장, 장의 뇌터 정리 일반형, 에너지-운동량 텐서는 `qft` 1장과 전자기학 13장). 파동 방정식의 해법은 학부 17장(다시 풀지 않음). 맥스웰 장은 13장 7절
- **흔한 오류**: 줄의 파동 운동량과 줄 조각의 실제 운동량의 혼동(가로파에서 실제 세로 운동량은 0. \(g\)는 파형의 병진에 짝인 양) / \(\pi\)(운동량 밀도)와 \(g\)(파동 운동량 밀도) / 범함수 미분에서 부분 적분의 부호와 경계 항 / 괄호는 같은 시각에서만 / 연속 극한에서 \(k\)와 \(m\)을 함께 보내는 법 / \(c\)는 빛의 속력이 아님
- **유도 중심**: 아니오

#### 13 구속계와 디랙 괄호

- **절**: 1 특이 라그랑지안 · 2 1차 구속과 전체 해밀토니안 · 3 일관성 조건과 디랙-베르크만 알고리즘 · 4 1종 구속과 2종 구속 · 5 디랙 괄호 · 6 1종 구속과 게이지 변환 · 7 전자기장: 가우스 법칙은 구속이다 · 8 재매개변수 불변성과 \(H \approx 0\)
- **선수**: 6·7장(르장드르 변환, 괄호, 생성자). 약한 선수 12장(장의 괄호. 5-7절의 식으로 충분), 1장(승수와 게이지)
- **미리 정한 `id`**: `def-singular-lagrangian` `eq-hessian-singular` `ex-singular-lagrangian-first` · `def-primary-constraint` `def-weak-equality` `def-total-hamiltonian` `eq-total-hamiltonian` · `thm-dirac-bergmann-algorithm` `eq-consistency-condition` `def-secondary-constraint` · `def-first-second-class` `eq-constraint-bracket-matrix` `eq-dof-count-constraints` · `def-dirac-bracket` `eq-dirac-bracket` `thm-dirac-bracket-properties` `calc-sphere-dirac-bracket` `ex-first-order-lagrangian-bracket` · `thm-first-class-generates-gauge` `eq-gauge-generator` `calc-gauged-rotor-constraints` `def-gauge-fixing` `def-extended-hamiltonian` · `eq-maxwell-canonical-momentum` `eq-gauss-law-constraint` `eq-maxwell-gauge-generator` `calc-maxwell-constraint-algebra` · `ex-relativistic-particle-constraint` `eq-mass-shell-constraint` `thm-reparametrization-zero-hamiltonian` · `code-dirac-bracket`
- **손 계산**
  - `calc-sphere-dirac-bracket`: 꿰는 예 E. \(L = \tfrac12m\dot{\mathbf x}^2 + \lambda(\mathbf x^2 - R^2)\)에서 알고리즘을 끝까지 돌려 구속 넷(\(p_\lambda\), \(\mathbf x^2 - R^2\), \(\mathbf x\cdot\mathbf p\), \(\lambda\)를 정하는 식)이 모두 2종임을 보이고(자유도 \(\tfrac12(8 - 4) = 2\)), \((\mathbf x, \mathbf p)\)만의 디랙 괄호를 \(\chi_1, \chi_2\)로 계산. **기대 값**: 꿰는 예 E의 세 괄호. 확인: \(\{F, \chi_a\}_D = 0\), 그리고 \(H = \mathbf p^2/2m\)과 디랙 괄호로 얻은 운동 방정식이 1장의 승수 풀이와 같음.
  - `calc-gauged-rotor-constraints`: 평면의 입자 \(L = \tfrac12(\dot x + Ay)^2 + \tfrac12(\dot y - Ax)^2 - U(r)\)(\(A(t)\)도 좌표). **기대 값**: \(H_c = \tfrac12\mathbf p^2 + AL_z + U\), 1차 구속 \(p_A \approx 0\), 2차 구속 \(\{p_A, H_c\} = -L_z \approx 0\), 둘 다 1종, 자유도 \(\tfrac12(6 - 4) = 1\). \(L_z\)가 만드는 변환이 시간에 기대는 회전(게이지 변환 \(\mathbf x \to R(\alpha(t))\mathbf x\), \(A \to A + \dot\alpha\)).
  - `calc-maxwell-constraint-algebra`: 5-7절의 맥스웰 장. \(\boldsymbol\Pi = -\varepsilon_0\mathbf E\), \(\mathcal H_c = \dfrac{\boldsymbol\Pi^2}{2\varepsilon_0} + \dfrac{\mathbf B^2}{2\mu_0} - \boldsymbol\Pi\cdot\nabla\phi + \rho\phi - \mathbf j\cdot\mathbf A\), \(\{\pi_\phi, H_c\} = -(\nabla\cdot\boldsymbol\Pi + \rho) \approx 0\), 두 구속의 괄호가 모두 0(1종), 한 점마다 자유도 \(\tfrac12(8 - 4) = 2\). \(G[\Lambda]\)가 \(\delta\mathbf A = \nabla\Lambda\)를 만듦.
- **코드** `code-dirac-bracket`(`sympy`): `pb`, 구속의 괄호 행렬 \(C\), 디랙 괄호 함수를 **직접** 구현. (1) 구면 위 입자의 세 괄호와 \(\{F, \chi_a\}_D = 0\). (2) 1차 라그랑지안 \(L = \tfrac B2(x\dot y - y\dot x) - V\): \(C = \begin{pmatrix}0 & B\\-B & 0\end{pmatrix}\), \(\{x, y\}_D = -1/B\), 운동 방정식 \(\dot x = -V_y/B\), \(\dot y = V_x/B\)가 오일러-라그랑주 식과 같은지. (3) 넓히기: 게이지 회전자의 구속 대수와 자유도 세기를 자동으로(구속의 괄호 행렬의 계수에서 \(F\), \(S\)를 셈), 상대론적 입자의 헤세 행렬식이 0이고 \(H_c = 0\)임.
- **그림**: 특이 르장드르 변환(위상 공간의 면으로 떨어짐), 알고리즘의 흐름도, 구속 면과 그 위의 게이지 궤도·게이지 고정 면, 구면 위의 운동, 세계선의 재매개변수
- **증명 수준**: 알고리즘 A, 1종·2종의 분리 A, 디랙 괄호의 성질 A(반대칭, 구속과의 괄호 0, 라이프니츠)·야코비 항등식 B, 2종 구속을 풀어 줄인 위상 공간의 괄호와 같다는 것 A(구면의 예)·일반 B, 1종 1차 구속이 게이지 변환을 만듦 A·2차 구속까지(디랙 추측)는 B(범위와 반례의 존재를 밝힘), 맥스웰 A, 상대론적 입자 A, BRST와 휠러-더윗 C
- **연습문제 방향**: 특이 라그랑지안 둘의 알고리즘, 평면 위 원에 묶인 입자, 강한 자기장 극한(란다우 준위의 고전판 → 양자역학 9장), 쿨롱 게이지로 고정한 맥스웰 장의 디랙 괄호(횡 델타 함수. 진술과 확인), 상대론적 입자의 게이지 고정 \(x^0 = \lambda\), 일반 곡선 매개변수 작용의 \(H = 0\), `[코드]` 구속의 종류 판정, (→ `qft`) 게이지 고정과 유령, (→ `relativity` 15장) 미니슈퍼스페이스의 해밀토니안 구속
- **경계**: 6-3절의 두 경계 글. 맥스웰 장의 라그랑지안과 게이지 불변성은 전자기학 1·13장(링크). 양자화(디랙 괄호 → 교환자)는 말로만. 중력의 구속은 `relativity` 15장
- **흔한 오류**: 괄호를 계산하기 전에 구속을 넣음(약한 등호의 뜻) / "1차·2차"와 "1종·2종"의 혼동 / 2종 구속의 수는 짝수 / 자유도 세기에서 1종은 둘씩 지움 / \(H_T\)의 승수 가운데 정해지는 것과 남는 것 / 게이지 고정 조건은 1종 구속과 함께 2종이 되어야 함 / \(\boldsymbol\Pi\)의 부호(\(-\varepsilon_0\mathbf E\)) / \(H \approx 0\)이 "운동이 없다"는 뜻이 아님
- **유도 중심**: **예**

## 9. 검증

- **기획 때 한 검산.** 5절의 부호와 8절의 기대 값은 2027-01-01에 클라우드 컨테이너의 Python 3.13.18(NumPy 2.6.0, SciPy 1.18.1, SymPy 1.14.0, mpmath 1.3.0)로 계산했습니다. 스크립트는 세션의 작업 폴더(`cm-plan/`의 `c1_conv.py`~`c9_more.py`)에 있고 저장소에는 넣지 않았습니다. 집필자는 이 값을 믿고 옮기지 말고 **자기 코드로 다시 얻습니다.** 다르면 본문을 맞추지 말고 보고서에 적습니다.

| 확인한 것 | 방법 | 결과 |
|---|---|---|
| 5-1절의 괄호, \(\mathbb J\), 심플렉틱 조건, 해밀턴 벡터장, 무한소 변환의 부호 | SymPy로 정의에서 직접 | 점검 값 전부 |
| 네 생성 함수와 진동자의 \(F_1\) | SymPy | \(K = \omega P\), \(M\mathbb JM^{\mathsf T} = \mathbb J\) |
| zyz 오일러 각의 \(\boldsymbol\omega_{\mathrm b}\), \(\boldsymbol\omega_{\mathrm s}\), 팽이의 \(T\), zxz와의 대응 | SymPy로 \(R^{\mathsf T}\dot R\), \(\dot RR^{\mathsf T}\). 대응은 행렬 곱 | 5-4절의 식. 대응의 차 \(3\times10^{-16}\) |
| \(\{L_i, L_j\}\), \(\{\Pi_i, \Pi_j\}\), \(\{L_i, \Pi_j\}\), 오일러 방정식의 부호, 케플러 대수 다섯 식 | 오일러 각의 정준 변수로 쓴 식을 무작위 숫자 점에 넣음 | \(10^{-15}\) 수준 |
| 꿰는 예 A(주기, \(J\), 급수의 계수) | `mpmath`의 타원 적분, 구적, 급수의 역 | 표의 값. 급수는 \(J = 0.1\)에서 여덟 자리 |
| 꿰는 예 B(궤도 요소, 평균, 두 섭동의 근일점 이동) | 닫힌 식, 구적, `solve_ivp` | 표의 값. \(\beta/r^2\)는 닫힌 식과 수치가 \(-0.0821367\)로 같음 |
| 알파 산란 | 닫힌 식 | 양자역학 13장 예제의 값(29.6 fm, 687 fm²)과 같음 |
| 꿰는 예 C(인수분해, 장동 주기, 세차, 빠른 팽이, 가운데 축) | `solve_ivp`, 구적, 치환으로 \(2K(\tfrac12)\) | 표의 값. 성장률은 수치 0.575(이론 0.577) |
| 1장의 장력·구르는 고리, 2장의 고리 위 구슬·감쇠 진동자의 보존량 | SymPy | 8절의 값 |
| 5장(이중 진자, 사슬, 매개 공명, 더핑, 카피차, 라우스) | 고유값, RK 적분, 구적 | 8절의 값. 카피차는 예측 6.283 대 수치 6.269 |
| 6장의 네 적분기, 넓이 보존 | 순수 파이썬 반복, 다각형 넓이 | 8절의 값. 넓이 0.282743 → 0.282743(\(t = 10\)), 감쇠에서 0.36788배 |
| 8장의 \(S_{\mathrm{cl}}\)(자유 입자, 진동자, 진자) | SymPy 대입, 쏘아 맞추기와 수치 미분 | 8절의 값(일곱 자리 이상) |
| 9장(튀는 공, 케플러의 \(J_r\), 단열 램프) | 구적, `solve_ivp`(rtol \(10^{-11}\)) | 8절의 값 |
| 10장의 \(K_1\), \(K_2\)(4차 진동자, 진자) | 손 계산과 정확한 \(E(J)\)(구적 + 근 찾기) | 8절의 값 |
| 꿰는 예 D(고정점, 리아푸노프 지수, 확산, 헤논-하일스) | 반복, `solve_ivp` | 8절의 값. 혼돈 영역의 값은 둘째 자리까지만 |
| 12장(분산의 비, 두 연속 방정식, 꺾임의 에너지, 탄성파 속력) | 손, 구적 | 8절의 값 |
| 13장(구면, 1차 라그랑지안, 게이지 회전자, 상대론적 입자) | SymPy로 괄호 행렬과 디랙 괄호 | 8절의 값 |

- **확인 필요로 남은 것**(집필자가 확인하고 보고. 확인하지 못하면 본문에서 단정하지 않음)
  - (가) 유료 교재의 본문 전부. 특히 다른 교재의 관례(오일러 각 zxz, \(2\pi\) 없는 작용 변수, 수동 회전, \(\omega\)의 부호)는 기억에 기댄 것
  - (나) 1-5절의 Date 강의록에서 푸아송 괄호의 전체 부호, Tong 강의록 PDF에서 추출 때 빠진 빼기 부호, SICM 공개본의 이용 허락
  - (다) 서지: 디랙의 강의록, 치리코프(1979), 그린(1979)의 \(K_c \approx 0.9716\), 확산 계수의 보정식, 하네이(1985), 뇌터(1918), 베르트랑(1873)
  - (라) 측정값: 지구의 오일러 주기와 챈들러 운동, 강철의 탄성 상수, 행성·분자 자료
  - (마) 계산하지 않은 것: 포물선 좌표에서 케플러 문제의 분리와 분리 상수(8장 6절), 하네이 각의 공식과 예의 값(9장 7절), 맥스웰 구속 대수의 격자 검산(13장 7절), 12장 코드의 격자 값(펄스의 \(cP/E\), 격자 꺾임의 에너지), 10장 2차 섭동의 다자유도 꼴
  - (바) 브라우저의 실행 단추(이 컨테이너에서는 CDN이 막힘), 이미 있는 실험의 세부 동작(7절)
  - (사) `relativity` 9·15장과 `qft`의 실제 `id`(아직 쓰이지 않음)
- **유도와 공식은 따로 검산합니다.** 기호 계산이나 수치 계산으로 확인합니다. 검산 스크립트는 메인 세션이 준 작업 폴더의 `chNN/` 아래에 둡니다. 보고서에 무엇을 어떻게 확인했는지 적습니다.
- **코드 상자의 코드는 그대로 실행해 확인합니다**(4-2절 규칙 12). 실행한 Python과 패키지의 판을 보고서에 적습니다. 검산 환경(NumPy 2.6)과 실행기(NumPy 2.4)가 달라도 출력이 같도록 자릿수를 정합니다(규칙 5·6).
- **손 계산 상자의 값은 코드와 독립적으로 한 번 더 확인합니다.** 코드가 손 계산을 따라 쓴 것이면 둘이 같이 틀릴 수 있습니다. 다른 방법(다른 좌표, 보존 법칙, 극한, 8절의 기대 값)으로 대조합니다.
- **부호가 걸린 식은 5-1절의 점검 값으로 확인합니다.** 괄호를 쓰는 코드는 \(\{q, p\} = 1\)과 \(\{x, L_z\} = -y\)를, 회전을 쓰는 코드는 \(R_z(90°)\hat{\mathbf e}_x = \hat{\mathbf e}_y\)를, 작용 변수를 쓰는 코드는 진동자의 \(J = E/\omega\)를 `assert`합니다.
- **같은 계를 두 형식으로 풀었으면 같은 답인지 봅니다.** 라그랑주 방정식과 해밀턴 방정식, 해밀턴-야코비의 완전해와 직접 적분, 작용 변수에서 얻은 진동수와 주기 적분, 디랙 괄호의 운동 방정식과 승수 풀이.
- **수치 적분에는 보존량의 오차를 함께 봅니다.** 에너지, 각운동량, 심플렉틱 조건, 구속(\(\mathbf x^2 = R^2\)).
- **근사는 정확한 값 옆에 놓습니다.** 작은 진폭, 빠른 팽이, 1·2차 섭동, 평균법, 겹침 기준은 정확한 풀이나 수치 계산과 나란히 적고, 오차가 버린 항의 크기와 맞는지 확인합니다.
- 장의 종류별로 꼭 확인할 것은 다음과 같습니다.
  - **1·2장**: 승수와 구속력의 부호. \(h\)와 \(E\). 뇌터 보존량은 운동 방정식을 넣어 \(\mathrm dQ/\mathrm dt = 0\)을 SymPy로.
  - **3장**: 꿰는 예 B의 값. \(\kappa\)의 부호(인력과 척력). 근일점 이동의 부호. 단면적의 차원.
  - **4장**: 5-4절의 각속도 식을 \(R\)에서 다시. 공간 성분과 물체 성분을 섞지 않았는지. 꿰는 예 C.
  - **5장**: 고유 벡터의 \(\mathsf M\)-직교. 플로케 행렬의 행렬식 1.
  - **6·7장**: 5-1절의 점검 값 전부. 정준 변환마다 \(M\mathbb JM^{\mathsf T} = \mathbb J\). **7장이 5-1절과 다른 부호를 얻으면 멈추고 보고**합니다.
  - **8·9·10장**: 꿰는 예 A·B의 값. \(2\pi\). 옛 변수와 새 변수. 급수의 차수.
  - **11장**: 접선 사상의 행렬식 1. 혼돈 궤도의 값을 자세히 찍지 않았는지.
  - **12·13장**: 부분 적분의 부호와 경계 항. 자유도 세기(구면 2, 게이지 회전자 1, 맥스웰 장 2). 괄호를 계산한 뒤에 구속을 넣었는지.
- **연습문제의 풀이도 모두 검산합니다.** 답이 깔끔하게 떨어지지 않으면 문제의 숫자를 바꿉니다. 퀴즈의 정답과 해설도 다시 계산합니다.
- **그림 속 곡선은 실제 식으로 계산해 그립니다**(4-5절).
- **관례가 다른 곳은 본문에 적습니다.** 다만 다른 교재의 관례는 직접 확인한 것만 교재 이름을 붙여 적습니다(5-1절).
- **출처는 직접 확인한 것만 적습니다**(1-3·1-5절).
- **앞 책의 정리를 끌어 쓸 때는 그 장 파일에서 가정과 식을 확인합니다.** 링크한 `id`가 실제로 있고, 그 식이 본문이 쓰는 식과 정말 같은지(기호가 다른 곳은 0절의 목록) 봅니다. 앞 책이 넘긴 주제(6-1절)를 자기 장이 실제로 받았는지 확인합니다.
- **끝나면 HTML을 스크립트로 점검합니다.**
  - 태그 짝, `id` 중복, `a.ref`의 대상, `\( \)`·`\[ \]`의 짝, 8절의 미리 정한 `id`가 모두 있는지, 다른 장으로 건 링크의 `id`가 8절이나 11-4절에 있는지
  - **종류 이름 중복 0건**: 정규식 `(정리|예제|정의|손 계산|코드|문제|수학 상자) <a class="ref" href="#(thm|ex|def|calc|code|prob|math)-`
  - **`eq-` 참조 바로 앞이 "식"**인지. 참조 뒤 조사(을/를, 와/과, 은/는)
  - `\qquad`, `\quad`로 식 둘을 한 줄에 잇지 않았는지, `class=\"` 꼴이 0건인지
  - 번호 식이 콜아웃이나 접은 `details` 안에 있지 않은지. `details.proof` 안에 `∎`를 쓰지 않았는지
  - 그리스 글자 명령에 다음 글자가 붙지 않았는지: 정규식 `\\(alpha|beta|gamma|delta|epsilon|varepsilon|theta|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|phi|varphi|chi|psi|omega|cdot|quad|partial|nabla|times|approx)[A-Za-z]`
  - **이 책 고유**: `\mathbb J` 밖에서 심플렉틱 행렬을 \(J\)로 쓴 곳이 없는지(`J\s*\\nabla`, `MJM`으로 찾음) / 괄호에 첨자 `_{\mathrm{PB}}`를 붙인 곳 0건 / `\approx`가 13장 밖에서는 어림의 뜻, 13장에서는 약한 등호로만 쓰였는지 / "사교", "토러스"(병기 밖), "로런츠 끌개", "짜임새 공간"이 0건인지 / 아래 첨자 없는 \(T\)가 주기로 쓰인 곳(`T = 2\pi`, `주기 \(T\)`로 찾아 눈으로 봄) / 진자의 길이가 \(L\)이나 \(\ell\)로 쓰인 곳 0건 / `box post` 0건 / `data-run="local"` 0건 / `matplotlib` 0건
  - 정리의 가정이 바로 뒤의 예에서 깨지지 않는지. 측정값에 조건과 출처를 적었는지
- **페이지 점검**은 CLAUDE.md 7절을 따릅니다. 렌더링 점검은 메인 세션이 합니다(내장 브라우저나 미리보기 서버가 있으면 쓰고, 없으면 `python3 -m http.server`와 Playwright로 점검합니다).
  - 콘솔 오류 0개, KaTeX 오류(`.katex-error`) 없음, `(참조 오류: …)` 없음
  - 가로 넘침 없음(375px). 오일러 각의 식, 3×3 행렬, 생성 함수의 표, 2차 섭동의 식을 특히 봄
  - 데스크톱, 모바일(375px), 다크 모드
  - 손 계산·코드 상자에 번호가 붙고, 실행 버튼을 누르면 "기대 출력과 같습니다"가 나오는지. 이 컨테이너에서는 `cdn.jsdelivr.net`이 막혀 있어 KaTeX와 실행기가 내려받아지지 않을 수 있습니다. 그러면 그 항목은 "점검 못 함"으로 적고 사용자에게 알립니다
- **알려진 함정**: SymPy의 `simplify`는 오일러 각의 삼각 함수가 섞인 괄호에서 끝나지 않습니다(4-2절 규칙 9. 숫자 점 대입으로 바꿈). `mpmath.quad`와 `findroot`는 전환점 밖에서 제곱근이 복소수가 되면 오류를 내거나 복소수 근을 돌려줍니다(전환점 적분은 \(q = q_{\max}\sin s\) 같은 치환으로 끝점의 특이성을 없애고, 근은 `scipy.optimize.brentq`로 구간을 주어 찾음). `mpmath.ellipk`의 인수는 \(k\)가 아니라 \(m = k^2\)입니다. NumPy 2에서 `np.trapz`는 `np.trapezoid`입니다. 헤논-하일스의 \(E = \tfrac16\) 에너지 면에도 규칙 섬이 있어서 처음 조건 하나로 "혼돈"을 보이려다 지수 0을 얻을 수 있습니다(여러 처음 조건을 씀). RK4는 \(10^5\)걸음에서 에너지가 눈에 띄게 흐릅니다.

## 10. 진행 방식

CLAUDE.md 5절의 병렬 집필 절차를 따릅니다. 이 책에 맞춘 내용은 다음과 같습니다.

### 10-1. 모델과 effort

이 책은 L4이고 L5 장은 없습니다. CLAUDE.md 4절에 따라 다음과 같이 배정합니다.

| 작업 | 단계 | model / effort |
|---|---|---|
| 기획 (이 문서, 목차) | 6 | fable / high |
| 집필 (01~13장) | 5 | opus / xhigh |
| 검토 (보통 장: 01, 03, 04, 05, 06, 09, 11, 12) | 6 | fable / high |
| 검토 (증명·유도 중심 장: 02, 07, 08, 10, 13) | 7 | fable / xhigh |
| 실험 코드(`assets/sims/`) | 4 | opus / high |
| 책 홈 `index.html` 다시 쓰기 | 2 | sonnet / high |
| 링크·`id`·슬롯 점검, `books.js` 형식 정리 | 0 | haiku / low |

- **코드 상자의 코드는 그 장의 집필 에이전트가 씁니다.**
- **집필 서브에이전트는 동시에 최대 4개, 검토자(6단계 이상)는 동시에 최대 2개입니다.**
- `Agent`를 부를 때마다 `model`과 `effort`를 위 표대로 지정합니다. `max`는 쓰지 않습니다.
- 최근 1년 안의 연구를 다루는 장이 없으므로 집필 보정은 없습니다.
- 유도 중심 장을 다섯으로 잡은 까닭: 2장(뇌터 정리), 7장(정준 변환), 8장(해밀턴-야코비), 10장(섭동론), 13장(구속계)은 장의 대부분이 부호와 인수가 걸린 유도이고, 다른 장과 다른 책이 그 결과를 가져다 씁니다. 나머지 장은 유도와 계산 예가 반반입니다.

### 10-2. 시작하기 전에 (메인 세션)

1. `data/books.js`의 `cm-grad` 항목을 기획 결과로 고칩니다. 고친 항목 전체를 기획 때 작업 폴더의 `cm-plan/books-entry.js`에 써 두었습니다. **다른 세션(`relativity`, `qft`)이 같은 파일을 고치고 있으므로 이 항목의 줄만 바꿉니다.**
2. 장 파일은 `templates/textbook.html`을 `books/cm-grad/chapters/chNN.html`로 복사해 만들고, `<body>`의 `data-book="cm-grad" data-field="phys" data-chapter="chNN"`과 `<title>`을 채웁니다. **13개를 한꺼번에 만들어 둡니다**(같은 묶음의 장끼리 계획 `id`로 링크하므로). 집필 에이전트에게는 자기 파일 하나만 고치게 합니다.
3. 책 홈 `books/cm-grad/index.html`을 다시 씁니다. 지금 것은 가목차용입니다. 0절의 전제 표, 5-1절의 부호 표를 `#notation` 표로, 1-4·1-5절의 교재를 참고 교재 표로 옮기고, "선택 책"이라는 것을 머리에 적습니다.
4. CLAUDE.md의 "책을 이어 쓸 때" 줄에 `cm-grad`를 더할지 사용자에게 묻습니다(CLAUDE.md는 사용자의 지시문이라 서브에이전트가 고치지 않습니다).
5. 검산 환경은 9절 첫머리의 것입니다. 환경이 바뀌면 9절에 날짜와 판을 더 적습니다.
6. 6-3절의 경계 글을 `qft` 쪽 세션에 전합니다.

### 10-3. 순서

- **기준 장은 1장입니다.** 처음 계획은 단독으로 먼저 쓰는 것이었지만, 2027-01-01 사용자 지시에 따라 1장도 묶음 1과 함께 씁니다(1장이 정할 것은 11-0절에 미리 적었습니다). 1장에서 확정된 것은 11-0절에 적은 뒤 병렬 집필을 시작합니다. 앞 책들의 기준 장에서 정한 모양은 이미 이 문서(1-1절, 3절, 4절, 11-0절)에 들어 있으므로, 이 책의 1장이 새로 정할 것은 다음입니다.
  - **역학 그림의 언어**: 질점, 줄, 용수철, 받침, 각, 힘 화살표, 일반화 좌표 표시의 선 종류와 글자.
  - **SymPy로 라그랑지안을 다루는 코드의 꼴**: 좌표와 속도 기호를 만드는 법(`sp.Function`으로 \(q(t)\)를 쓸지, `q`, `qd`를 따로 둘지), 오일러-라그랑주 식을 조립하는 함수의 이름과 인수. 뒤 장이 그대로 다시 적습니다.
  - **직접 짠 RK4의 꼴**(NumPy만). 6장이 도약 개구리를 더합니다.
  - **학부로 가는 링크의 글귀**와 `box math`로 학부의 정리를 다시 적는 꼴.
  - **무차원화를 밝히는 문장의 꼴**과 SI 값을 넣는 예제의 꼴.
  - **"다른 관례"를 적는 `callout warn`의 꼴**(교재 이름 없이 차이와 옮기는 법).
- 나머지 12장은 **세 묶음**으로 씁니다. 묶음 안의 넷은 동시에 씁니다.

| 묶음 | 장 | 앞 묶음에서 필요한 것 | 같은 묶음 안에서 계획 `id`로만 잇는 것 | 비고 |
|---|---|---|---|---|
| 0 (기준) | 01 | — | | 사용자 확인 뒤 진행 |
| 1 | 02, 04, 06, 07 | 모두 01 | 07 → 06(\(\mathbb J\), 해밀턴 방정식), 07 → 02(뇌터), 07 → 04(오일러 방정식), 06 → 04(팽이의 \(L\)) | 02·07은 검토 7단계. 06이 도약 개구리의 꼴을, 07이 `pb`의 꼴을 정함 |
| 2 | 03, 05, 08, 09 | 01·02 → 03, 01·04 → 05, 07 → 08, 07 → 09 | 09 → 08(\(W\)), 08·09 → 03(케플러) | 08은 검토 7단계 |
| 3 | 10, 11, 12, 13 | 09 → 10, 06 → 11, 06·07 → 12, 06·07 → 13 | 11 → 10(공명 폭, KAM), 13 → 12(장의 괄호), 12 → 05(사슬) | 10·13은 검토 7단계 |

- **같은 묶음 안의 의존을 이렇게 풀었습니다.** 받는 장이 쓰는 식은 모두 5절과 8절 머리("장 사이에 주고받는 식", 꿰는 예)에 값과 부호까지 적혀 있고, 링크할 `id`는 미리 정해져 있습니다. 그래서 07은 06의 본문 없이 \(\mathbb J\)와 해밀턴 방정식을, 09는 08 없이 \(W\)를, 11은 10 없이 공명 폭을 쓸 수 있습니다. 받는 장은 그 식을 **다시 유도하지 않고** 한두 줄로 적은 뒤 계획 `id`로 링크합니다.
- **묶음을 나누어야 하는 곳은 셋뿐입니다**: 모든 장이 1장의 모양을 따르고(0 → 1), 8·9장이 7장의 생성 함수 **유도**를 딛고 서며(1 → 2), 10장이 9장의 작용-각 변수 **구성**을 딛고 섭니다(2 → 3). 3·5장은 1장만 있으면 쓸 수 있지만 묶음 1이 이미 넷이라 묶음 2에 두었습니다. 토큰이 넉넉하지 않으면 3·5장을 뒤로 미루지 말고 묶음 2를 둘씩(08·09 먼저) 나눕니다.
- **더 조심스러운 대안**(같은 묶음 안의 강한 의존을 없앰): {02, 04, 06, 07} → {03, 05, 08, 12} → {09, 13} → {10} → {11}. 다섯 묶음이고 시간이 더 걸립니다. 묶음 1의 검토에서 07이 5-1절과 다른 부호를 얻는 것 같은 문제가 나오면 이쪽으로 바꿉니다.
- 장마다 검토 서브에이전트를 띄웁니다(10-1절의 단계). 검토자는 고치지 않고 지적만 합니다. 지적은 메인 세션이 반영하거나, 그 장을 쓴 서브에이전트에게 이어서 보냅니다. 검토자는 동시에 2개까지이므로 한 묶음의 검토는 두 번에 나누어 돌립니다.
- 검토자에게는 본문과 함께 **코드 상자를 실제로 돌려 보게** 하고, 8절의 기대 값, 5-1절의 점검 값과도 대조하게 합니다.
- **묶음의 검토가 끝나면 메인 세션이 장 사이의 이음매를 봅니다**: 같은 묶음의 장들이 서로 건 링크의 `id`가 실제로 있는지, 같은 식을 서로 다른 꼴로 적지 않았는지(`grep`으로 "주고받는 식" 표의 `id`를 찾아 양쪽을 견줌), 꿰는 예의 값이 같은지.
- 그 뒤 `books.js`의 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올린 뒤 페이지를 점검합니다(9절). 11-4절에 그 장의 `id`와 번호를 적고, 검토에서 나온 공통 규칙은 11-0~11-3절에 적습니다.
- 꿰는 예의 값과 5-1절의 부호는 여러 장이 함께 씁니다. **어느 장이든 다른 값이나 다른 부호를 얻으면 그 묶음을 멈추고 메인 세션이 원인을 찾습니다.**

### 10-4. 집필 에이전트에게 줄 것

지시문은 같은 폴더의 [`AGENTS.md`](AGENTS.md)에 있습니다(A 집필, B 검토, C 반영). 메인 세션은 그 절을 가리키고 다음만 더합니다: 맡은 장의 번호와 파일, 선수 장 가운데 이미 쓰인 것의 파일 경로와 실제 `id` 목록(11-4절), 같은 묶음에서 함께 쓰이는 장의 목록(계획 `id`로만 링크), 작업 폴더의 경로.

### 10-5. 장을 더하거나 바꿀 때

- 장 번호, `id`, 다른 장과 다른 책의 링크가 바뀌지 않도록, 새 장은 기존 장 사이에 끼우지 않고 **14장부터 이어 붙입니다.** 후보: 비홀로노믹 역학, 천체역학의 섭동론(세 물체 문제), 유체의 해밀턴 형식과 소용돌이, 솔리톤과 적분 가능한 장(KdV, 역산란), 기하학적 역학(모멘트 사상과 축소).
- 장을 더할 때는 `books.js`, 이 문서의 2절 표·6절·8절·10-3절, 책 홈을 함께 고칩니다.
- 5절의 관례를 바꾸면 8절의 기대 값과, 이 책을 링크하는 책(`qft`, `relativity`)의 가이드를 함께 봅니다.
- 커밋, 푸시, 브랜치 만들기는 사용자가 요청할 때만 합니다(CLAUDE.md 1절).

## 11. 집필하며 정한 것

기획 뒤에 정해진 것을 적는 자리입니다. 3절·4절·5절과 겹치면 여기가 기준입니다. 1장을 쓰기 전에는 11-0절의 "이어받는 모양"만 있습니다.

### 11-0. 기준 장(1장)에서 정한 모양

**앞 책들에서 이어받는 모양**(3절과 4절에 든 것은 되풀이하지 않고, 이 책에서 특히 걸리는 것만 적습니다)

1. 앞 책의 정리에 증명이 걸려 있으면 `box math`로 조건까지 다시 적습니다. 한 문장으로 끝나는 인용은 문장 속 링크로 충분합니다.
2. 유일하지 않은 선택(일반화 좌표, 라그랑지안의 전미분 항, 게이지, 생성 함수의 종류, 작용-각 변수의 원점, 단면의 자리)은 유일하지 않다고 밝히고, 무엇이 그 선택을 정하는지 적습니다.
3. **모형에는 한 문장이라도 꼬리표를 붙입니다.** 질점, 늘어나지 않는 줄, 미끄러지지 않는 구름, 강체, 마찰 없는 받침, 균일한 장을 쓰면 "모형의 가정이다"를 그 자리에 적습니다.
4. 숫자 예제는 기호로 끝까지 푼 식 → 단위를 붙인 대입과 중간값 → 결과와 크기의 감의 순서입니다. 차원 점검은 `확인`에 한 문장 적습니다.
5. 측정값은 조건과 출처를 밝힙니다. 확인되지 않으면 숫자를 빼고 무엇을 재는지만 적습니다. 다른 글이 인용한 값을 "측정값"이라 부르지 않습니다.
6. 약속이 섞인 진술(좌표의 선택, 게이지, 정준 운동량의 값, 에너지의 영점)은 어디까지가 약속이고 어디부터가 잴 수 있는 내용인지 한 문장으로 가릅니다.
7. 그림 속 보조선은 캡션이 말하는 점을 실제로 지나는지 좌표로 확인합니다.
8. 코드 상자의 `data-check`에 식 `id`를 넣었으면 그 식의 값마다 `assert`를 둡니다. 풀이가 코드가 찍지 않은 값을 말로 견주면 실제로 찍어 보고 씁니다.
9. 어림 식에는 **버린 항의 크기**를 적고, 핵심 정리에도 조건을 함께 적습니다. "보정은 0.1%보다 작다" 같은 말은 그 숫자를 계산한 스크립트가 있을 때만 씁니다.
10. 충분조건을 "~이어야 한다"로 쓰지 않습니다. "가장 크다", "안정하다"에는 무엇을 고정하고 무엇에 대해서인지를 적습니다.
11. 반올림해 찍은 값을 다시 반올림해 표에 옮기지 않습니다.
12. 상자 제목에 수식이 섞이면 제목 전체를 `<span>`으로 감쌉니다. 수식 안에 유니코드 기호(″ 등)를 넣지 않습니다.
13. 절 번호를 글자로 쓴 곳("1.5절에서")은 절을 나누면 손으로 고쳐야 합니다. 나눈 뒤 `grep '[0-9]\.[0-9]절'`로 다시 봅니다.
14. 학부의 예제 제목을 훑어 같은 계산을 되풀이하지 않는지 봅니다(6-2절). 겹치면 인용하고 더한 것을 밝힙니다.
15. "이 장에서 \(K\)는 언제나 …"처럼 뜻을 못 박은 글자(5-8절)는 연습문제 풀이까지 `grep`으로 확인합니다.

**이 책의 1장에서 정한 것**

2027-01-01에 사용자가 1장의 확인을 기다리지 말고 여러 장을 한꺼번에 쓰라고 지시했습니다. 그래서 1장이 정하기로 했던 것을 여기에 미리 못 박습니다. 1장도 이것을 따릅니다.

- **형식의 본보기**는 `books/relativity/chapters/ch01.html`입니다(1장이 아직 없을 때).
- **역학 그림의 언어**: 질점은 채운 원(`f-acc`), 줄과 막대는 실선, 용수철은 지그재그 `path`, 받침은 짧은 빗금을 친 선, 힘과 속도는 화살표(`marker`), 각과 일반화 좌표는 점선 호와 기울인 글자.
- **SymPy 코드**: 시간의 함수는 `q = sp.Function("q")(t)`로 만들고, 오일러-라그랑주 식은 `def euler_lagrange(L, q, t): return sp.diff(sp.diff(L, q.diff(t)), t) - sp.diff(L, q)`로 조립합니다. 해밀턴 쪽(6장 이후)은 `q, p`를 독립 기호로 둡니다.
- **RK4**(NumPy만): `def rk4(f, y, h, n)`. `f(y)`가 도함수 배열을 돌려주고, 모든 시각의 배열(모양 `(n+1, len(y))`)을 돌려줍니다. 시간에 직접 기대면 `t`를 상태에 넣습니다.
- **도약 개구리**(NumPy만): `def leapfrog(dV, q, p, h, n, m=1.0)`. 차기-흐르기-차기(반 걸음 `p`, 한 걸음 `q`, 반 걸음 `p`)입니다.
- **푸아송 괄호**: `def pb(F, G, q, p)`. `q`, `p`는 같은 길이의 리스트이고 `sum(F_q G_p - F_p G_q)`를 돌려줍니다.
- **학부 링크의 글귀**: 처음 한 번 "『수리물리학』 21장", 그 뒤로 "학부 21장의 ○○".
- **무차원화**: "길이를 \(l\), 시간을 \(\sqrt{\ell/g}\)로 잰다"처럼 무엇으로 나누었는지 코드 앞 문장에 적습니다. SI 값을 넣는 예제는 결과에 단위를 붙입니다.
- **다른 관례**: `callout warn`에 제목 "다른 관례", 교재 이름 없이 차이와 옮기는 법을 적습니다.

**묶음 1을 쓰며 정한 것**(2027-01-01)

- 단위 행렬은 \(\mathbf 1\)(KaTeX 0.16.9는 `\mathbb 1`을 보통 글자로 그립니다).
- 뇌터 보존량은 \(\mathcal Q\), 일반화 힘은 \(Q_i\). 점 변환의 새 좌표는 \(q_i'\). 속도가 없는 운동 에너지 항은 \(T^{(0)}\). 오일러-라그랑주 식은 \(\mathcal E_i[L]\).
- 감쇠 계수는 \(\gamma = b/m\)이고 학부 10장 감쇠율의 두 배입니다. 처음 쓰는 곳에 밝힙니다.
- `leapfrog(dV, q, p, h, n, m=1.0)`은 모든 시각의 `q`, `p` 배열을 돌려줍니다(6장의 꼴).
- 코드 상자는 짝인 손 계산과 같은 절에 두되, 여러 절의 결과를 묶는 코드는 마지막 절에 둘 수 있습니다.
- 장은 150KB를 넘기지 않도록 씁니다. 처음 네 장은 143~164KB였습니다.

**묶음 2와 검토를 거치며 정한 것**(2027-01-01)

- 수직 항력은 \(F_N\)(입자 수 \(N\), 토크 \(\mathbf N\)과 가림). 질량 행렬은 \(\mathsf M\), 플로케 행렬은 \(\mathsf F\), 괄호 행렬은 \(\mathsf B\). 비리얼 함수는 \(\mathcal G\), 닮음의 크기 비는 \(\sigma\).
- 게이지 함수는 1·6장이 \(\chi\)입니다. 13장은 \(\chi_a\)를 구속에 쓰므로 게이지 함수를 \(\Lambda\)로 쓰고 그 차이를 밝힙니다.
- 2차 변분의 켤레점은 학부 21장처럼 "공액점", charged particle은 "하전 입자", limit cycle은 학부 10장처럼 "극한 순환".
- 새 정준 변수의 묶음은 \(\Xi = (Q, P)\), 3장의 근점각은 \(\Phi_a\), 산란의 꺾임각은 \(\chi(b)\)(밀려나면 양수), \(1/r^3\) 인력의 세기는 \(\gamma_3\).
- 근일점 이동 0.068942는 근일점 ½과 \(\ell^2 = ¾\)를 고정한 값입니다. \(E = -½\)과 \(\ell^2 = ¾\)를 고정하면 0.068950입니다.
- 카피차 진자의 작은 진폭 느린 주기는 6.248입니다(기획의 6.27은 진폭 0.1 rad의 값). 표준 사상 확산은 32.7/271(궤도 100만 개, 100걸음)입니다.
- 7장의 코드는 `code-oscillator-generating-function`(7.4절)과 `code-poisson-brackets`(7.7절) 둘입니다. 2장에는 `code-virial-time-averages`가 더 있습니다.
- 모형의 꼬리표, 단위를 붙인 대입, 버린 항의 크기는 검토에서 거듭 지적되었습니다. 쓰면서 바로 답니다.
- 검산 스크립트의 파일 이름이 표준 모듈(`timeit`, `random`, `json` 등)과 같으면 안 됩니다. 프로세스를 여럿 띄우지 않습니다.

**묶음 3을 쓰며 정한 것**(2027-01-01)

- guiding center는 양자역학 9장처럼 "인도 중심"입니다.
- 학부 21장의 줄 라그랑지안 `id`는 `eq-string-lagrangian-density`입니다. 꺾임(kink)은 대학원 수리 16장 `ex-kink-interior-layer`와 18장에 있습니다.
- 더한 코드 상자: 9장 `code-adiabatic-ramp`, 12장 `code-pendulum-chain-kink`, 13장 `code-gauged-rotor-evolution`과 `code-maxwell-lattice-constraints`.
- 8장의 포물선 좌표 분리(분리 상수가 정확히 \(A_z\)), 9장의 하네이 각(\(-8\pi^2\mathcal A/\mathcal L^2\), 반축 2·1 타원에서 −5.285197 rad), 13장의 맥스웰 격자 검산(3³ 격자에서 1종 구속 53, 자유도 55)은 확인했습니다.
- 13장의 기호: 1차 구속의 수 \(M_1\), 1종 1차 구속 \(\varphi_A\), 정해지지 않는 함수 \(v^A\).
- 긴 RK4 실행은 코드에서 한 번만 합니다(3초 규칙).

**검토에서 더한 것**

- 11장: 궤도 자신의 회전수는 \(\nu\), 고정점 둘레의 회전수는 \(\nu_*\). 혼돈에 기대는 걸음 수나 개수는 다시 얻어지지 않으므로 숫자로 적지 않습니다(10·11장).
- 13장: 1종 구속 전부는 \(\zeta_I\), 고정 조건은 \(\gamma_I\), 1종인 1차 구속만 \(\varphi_A\). 시간에 직접 기대는 구속은 그 자리에서 밝힙니다.
- 9장: 회전 운동의 \(J\)는 \(q\)가 늘어나는 쪽으로 적분하고, \(p < 0\)이면 \(J < 0\)입니다. 매끄러움을 가정한 정리 바로 뒤에 벽 튕김 예제를 두면 단서를 답니다.
- B 수준 정리(증명 없이 쓰는 정리)의 가정은 출처와 한 줄씩 견줍니다(10장 KAM).

- "~만", "~뿐" 같은 진술은 앞 장의 정리와 견줍니다(7장이 베르트랑 정리와 어긋났습니다). 특정한 처음 값에서만 맞는 일치는 일반 검산처럼 적지 않습니다(4장).
- 측정값과 상수에는 판까지 적습니다(CODATA 2022). arXiv 인용에는 판 번호를 적습니다.
- 표와 결과 문단의 값은 코드가 `assert`합니다. 60줄 상한을 넘길 것 같으면 결과 문단의 값을 줄입니다.
- 장 안에서 크기를 견주는 말("h²만큼만 바뀐다")은 무엇이 그렇게 바뀌는지까지 적습니다(5장).
- 더한 코드 상자: 10장 `code-resonance-overlap`. 용어: 차기(kick), 흐르기(drift), 고친 해밀토니안(modified Hamiltonian). 기호: \(\Psi_h\), \(S_{\mathrm G}\).

(검토에서 나온 공통 규칙을 장 번호와 함께 적습니다.)

### 11-1. 관례와 기호

(5절에서 달라지거나 더 정한 것을 날짜, 장과 함께 적습니다.)

### 11-2. 장 사이의 몫

(8절의 경계에서 달라진 것을 적습니다.)

### 11-3. 더한 용어

(5-9절에 없는 용어를 장마다 적습니다.)

### 11-4. 장마다 실제로 만든 `id`

- **01장**: `eq-pendulum-newton-cartesian` 1.1, `eq-pendulum-tension-newton` 1.2, `def-holonomic-constraint` 1.1, `eq-holonomic-constraint` 1.3, `def-generalized-coordinates` 1.2, `eq-generalized-coordinates` 1.4, `eq-velocity-generalized` 1.5, `eq-kinetic-energy-quadratic` 1.6, `def-virtual-displacement` 1.3, `eq-virtual-displacement` 1.7, `def-ideal-constraint` 1.4, `eq-ideal-constraint` 1.8, `thm-dalembert-principle` 1.1, `eq-dalembert-principle` 1.9, `thm-lagrange-from-dalembert` 1.2, `eq-generalized-force-definition` 1.10, `eq-lagrange-generalized-force` 1.11, `eq-lagrange-mechanics` 1.12, `eq-dot-cancellation` 1.13, `eq-dot-exchange` 1.14, `eq-inertial-term-rewrite` 1.15, `eq-lagrange-mass-matrix-form` 1.16, `eq-dalembert-to-hamilton` 1.17, `eq-euler-lagrange-expression` 1.18, `thm-point-transformation-covariance` 1.3, `eq-euler-lagrange-covariance` 1.19, `thm-lagrangian-total-derivative` 1.4, `eq-lagrangian-total-derivative` 1.20, `eq-momentum-shift-total-derivative` 1.21, `eq-oscillator-second-variation` 1.22, `thm-multiplier-constraint-force` 1.5, `eq-lagrange-multiplier-eom` 1.23, `eq-constraint-force-multiplier` 1.24, `calc-pendulum-multiplier-tension` 1.1, `eq-hoop-multiplier` 1.25, `eq-constraint-linear-velocity` 1.26, `eq-multiplier-velocity-constraint` 1.27, `eq-rolling-disk-constraint` 1.28, `def-velocity-dependent-potential` 1.5, `eq-velocity-dependent-potential` 1.29, `thm-lorentz-force-velocity-potential` 1.6, `eq-charged-particle-lagrangian-nr` 1.30, `eq-canonical-momentum-charge` 1.31, `eq-lorentz-force-derivation` 1.32, `eq-gauge-lagrangian-shift` 1.33, `calc-gauge-lagrangian-total-derivative` 1.2, `eq-larmor-from-rest` 1.34, `eq-drag-generalized-force` 1.35, `def-rayleigh-dissipation` 1.6, `eq-rayleigh-function` 1.36, `eq-rayleigh-dissipation` 1.37, `eq-rayleigh-energy-loss` 1.38, `eq-damped-pendulum` 1.39, `eq-double-pendulum-lagrangian` 1.40, `eq-double-pendulum-eom` 1.41, `eq-state-form-lagrange` 1.42, `code-lagrange-equations-sympy` 1.1
- **02장**: `thm-cyclic-coordinate` 2.1, `eq-cyclic-momentum-constant` 2.1, `eq-cone-radial-equation` 2.2, `eq-energy-function-h` 2.3, `thm-energy-function-conservation` 2.2, `eq-energy-function-rate` 2.4, `eq-energy-function-derivative` 2.5, `thm-energy-function-decomposition` 2.3, `eq-energy-function-homogeneous` 2.6, `eq-bead-hoop-lagrangian` 2.7, `eq-bead-hoop-effective-potential` 2.8, `eq-bead-hoop-motor-power` 2.9, `calc-bead-hoop-energy-function` 2.1, `eq-noether-transformation` 2.10, `eq-noether-velocity-change` 2.11, `def-noether-symmetry-mechanics` 2.1, `eq-noether-symmetry-definition` 2.12, `eq-noether-condition` 2.13, `thm-noether-mechanics` 2.4, `eq-noether-charge-mechanics` 2.14, `eq-noether-broken-rate` 2.15, `eq-noether-identity` 2.16, `eq-dilation-charge-inverse-square` 2.17, `eq-noether-same-time-variation` 2.18, `thm-momentum-symmetry-directions` 2.5, `eq-rotation-charge` 2.19, `eq-helical-charge` 2.20, `eq-busch-canonical-momentum` 2.21, `eq-boost-finite-lagrangian` 2.22, `thm-galilean-boost-charge` 2.6, `eq-galilean-boost-charge` 2.23, `eq-total-derivative-shifts` 2.24, `thm-noether-charge-gauge-independent` 2.7, `eq-noether-gauge-shift` 2.25, `eq-damped-oscillator-lagrangian` 2.26, `eq-damped-oscillator-charge` 2.27, `eq-noether-velocity-dependent` 2.28, `eq-kepler-hidden-variation` 2.29, `code-noether-charge-check` 2.1, `eq-homogeneous-potential` 2.30, `thm-mechanical-similarity` 2.8, `eq-similarity-scaling` 2.31, `eq-dilation-rate` 2.32, `thm-virial-mechanics` 2.9, `eq-virial-finite-time` 2.33, `eq-virial-mechanics` 2.34, `eq-virial-energy-shares` 2.35, `calc-kepler-virial-averages` 2.2, `code-virial-time-averages` 2.2, `eq-virial-pressure` 2.36, `eq-virial-cluster-mass` 2.37
- **03장**: `eq-two-body-coordinates` 3.1, `thm-two-body-reduction` 3.1, `eq-reduced-mass-lagrangian` 3.2, `eq-effective-potential-central` 3.3, `eq-radial-time-integral` 3.4, `eq-orbit-integral` 3.5, `eq-kepler-circular-minimum` 3.6, `eq-inverse-cube-barrier` 3.7, `thm-binet-equation` 3.2, `eq-binet-equation` 3.8, `eq-binet-velocity` 3.9, `eq-orbit-energy-u` 3.10, `eq-inverse-fifth-force` 3.11, `thm-kepler-conic-orbit` 3.3, `eq-kepler-conic` 3.12, `eq-kepler-conic-repulsive` 3.13, `eq-kepler-elements` 3.14, `eq-kepler-energy-eccentricity` 3.15, `eq-kepler-third-law` 3.16, `eq-eccentric-anomaly` 3.17, `eq-kepler-equation` 3.18, `calc-kepler-orbit-half-eccentricity` 3.1, `thm-runge-lenz-conservation` 3.4, `eq-runge-lenz-mechanics` 3.19, `eq-runge-lenz-magnitude` 3.20, `eq-runge-lenz-orbit` 3.21, `eq-kepler-hodograph` 3.22, `eq-runge-lenz-rate` 3.23, `eq-apsidal-angle` 3.24, `thm-apsidal-angle` 3.5, `eq-near-circular-beta` 3.25, `calc-precession-inverse-square-perturbation` 3.2, `eq-perihelion-shift-first-order` 3.26, `eq-precession-inverse-cube` 3.27, `thm-bertrand` 3.6, `eq-impact-angular-momentum` 3.28, `eq-scattering-angle-integral` 3.29, `def-classical-cross-section` 3.1, `eq-cross-section-impact` 3.30, `thm-rutherford-classical` 3.7, `eq-rutherford-classical` 3.31, `eq-coulomb-deflection` 3.32, `eq-rutherford-closest-approach` 3.33, `calc-rutherford-alpha-gold` 3.3, `eq-lab-cm-angle` 3.34, `eq-lab-cross-section` 3.35, `eq-lab-max-angle` 3.36, `code-orbit-scattering-integrals` 3.1
- **04장**: `def-rigid-body-model` 4.1, `thm-rigid-configuration` 4.1, `eq-rigid-configuration` 4.1, `def-body-space-frames` 4.2, `eq-space-body-relation` 4.2, `eq-space-body-rotation-order` 4.3, `eq-cross-product-matrix` 4.4, `def-angular-velocity-matrix` 4.3, `eq-angular-velocity-space-body` 4.5, `eq-rigid-velocity-field` 4.6, `thm-angular-velocity-addition` 4.2, `eq-angular-velocity-addition` 4.7, `thm-vector-rate-two-frames` 4.3, `eq-vector-rate-two-frames` 4.8, `def-euler-angles-zyz` 4.4, `eq-euler-angles-zyz` 4.9, `eq-node-line` 4.10, `eq-euler-rotation-matrix` 4.11, `eq-euler-angular-velocity-vector` 4.12, `eq-omega-space-euler` 4.13, `eq-omega-body-euler` 4.14, `eq-euler-angular-speed-squared` 4.15, `eq-omega-perp-euler` 4.16, `calc-euler-angle-angular-velocity` 4.1, `eq-euler-rates-inverse` 4.17, `eq-body-angular-momentum` 4.18, `eq-rigid-kinetic-energy` 4.19, `eq-symmetric-body-kinetic-euler` 4.20, `eq-euler-momenta-projection` 4.21, `eq-torque-law-rigid` 4.22, `thm-euler-equations-rigid` 4.4, `eq-euler-equations-rigid` 4.23, `eq-euler-equations-momentum` 4.24, `eq-free-body-invariants` 4.25, `eq-free-top-precession` 4.26, `thm-intermediate-axis` 4.5, `eq-free-top-stability` 4.27, `eq-axis-stability-invariant` 4.28, `eq-symmetric-top-lagrangian` 4.29, `eq-top-conserved-momenta` 4.30, `eq-top-precession-rate` 4.31, `eq-top-effective-potential` 4.32, `eq-top-theta-equation` 4.33, `eq-top-cubic-u` 4.34, `calc-top-nutation-bounds` 4.2, `eq-steady-precession` 4.35, `eq-two-precession-branches` 4.36, `eq-fast-top-precession` 4.37, `eq-sleeping-top-potential` 4.38, `thm-sleeping-top` 4.6, `eq-sleeping-top-condition` 4.39, `code-rigid-body-top` 4.1, `thm-rotating-frame-forces` 4.7, `eq-rotating-frame-eom` 4.40, `eq-rotating-frame-lagrangian` 4.41
- **05장**: `thm-linearized-lagrangian` 5.1, `eq-small-oscillation-lagrangian` 5.1, `thm-lagrange-dirichlet` 5.2, `eq-mode-eigen-problem` 5.2, `eq-modal-expansion` 5.3, `calc-double-pendulum-modes` 5.1, `eq-rayleigh-quotient-modes` 5.4, `thm-zero-mode-symmetry` 5.3, `eq-zero-mode-condition` 5.5, `eq-zero-mode-proof` 5.6, `eq-forced-damped-matrix` 5.7, `thm-modal-damping` 5.4, `eq-modal-damping-condition` 5.8, `eq-modal-response` 5.9, `eq-absorber-response` 5.10, `eq-chain-eom` 5.11, `thm-chain-dispersion` 5.5, `eq-chain-dispersion` 5.12, `eq-chain-modes-fixed` 5.13, `eq-chain-group-velocity` 5.14, `eq-gyroscopic-eom` 5.15, `thm-gyroscopic-stability` 5.6, `eq-gyroscopic-two-dof` 5.16, `eq-gyroscopic-condition` 5.17, `eq-gyroscopic-characteristic` 5.18, `eq-cr3bp-effective-potential` 5.19, `eq-routh-mass-condition` 5.20, `def-floquet-matrix` 5.1, `eq-floquet-matrix` 5.21, `thm-parametric-resonance` 5.7, `eq-parametric-growth-rate` 5.22, `calc-parametric-resonance-growth` 5.2, `eq-parametric-amplitudes` 5.23, `eq-parametric-threshold` 5.24, `eq-kapitza-eom` 5.25, `eq-kapitza-condition` 5.26, `thm-lindstedt-frequency-shift` 5.8, `eq-lindstedt-frequency` 5.27, `eq-duffing-frequency-lindstedt` 5.28, `eq-lindstedt-second-order` 5.29, `eq-lindstedt-solvability` 5.30, `code-small-oscillations` 5.1
- **06장**: `def-hamiltonian-legendre` 6.1, `eq-hamiltonian-legendre` 6.1, `thm-hamiltonian-quadratic-kinetic` 6.1, `eq-hamiltonian-quadratic` 6.2, `eq-hamiltonian-spherical` 6.3, `thm-hamilton-equations` 6.2, `eq-hamilton-equations` 6.4, `eq-hamiltonian-time-derivative` 6.5, `eq-legendre-partials-mechanics` 6.6, `def-symplectic-matrix-j` 6.2, `eq-symplectic-matrix-j` 6.7, `eq-hamilton-symplectic-form` 6.8, `calc-hamiltonian-from-lagrangian` 6.1, `eq-hamiltonian-symmetric-top` 6.9, `code-legendre-transform-sympy` 6.1, `def-phase-flow` 6.3, `eq-phase-flow` 6.10, `eq-pendulum-hamiltonian-scaled` 6.11, `eq-pendulum-separatrix-momentum` 6.12, `thm-hamiltonian-equilibrium-types` 6.3, `thm-charged-particle-hamiltonian` 6.4, `eq-charged-particle-hamiltonian-nr` 6.13, `thm-gauge-canonical-momentum` 6.5, `eq-canonical-momentum-gauge` 6.14, `eq-landau-gauge-classical` 6.15, `thm-phase-space-action-principle` 6.6, `eq-phase-space-action-mechanics` 6.16, `eq-discrete-phase-space-action` 6.17, `eq-symplectic-euler-step` 6.18, `thm-cyclic-hamiltonian` 6.7, `def-routhian` 6.4, `eq-routhian` 6.19, `thm-routh-equations` 6.8, `eq-routh-equations` 6.20, `thm-liouville-phase-volume` 6.9, `eq-liouville-volume` 6.21, `eq-variational-equation` 6.22, `eq-phase-volume-rate` 6.23, `eq-damped-area` 6.24, `eq-liouville-equation` 6.25, `thm-poincare-recurrence` 6.10, `eq-explicit-euler-step` 6.26, `def-symplectic-integrator` 6.5, `eq-symplectic-step-condition` 6.27, `thm-splitting-symplectic` 6.11, `eq-leapfrog-step` 6.28, `calc-symplectic-euler-area` 6.2, `code-symplectic-integrators` 6.2, `eq-leapfrog-oscillator-invariant` 6.29, `eq-modified-hamiltonian-leapfrog` 6.30, `eq-symplectic-euler-as-map` 6.31
- **07장**: `def-poisson-bracket` 7.1, `eq-poisson-bracket` 7.1, `eq-poisson-time-evolution` 7.2, `eq-fundamental-brackets` 7.3, `thm-poisson-bracket-properties` 7.1, `eq-jacobi-identity-poisson` 7.4, `thm-poisson-conserved-bracket` 7.2, `eq-bracket-rate-leibniz` 7.5, `eq-poisson-matrix-form` 7.6, `eq-bracket-jacobian-one` 7.7, `eq-oscillator-three-charges` 7.8, `def-canonical-transformation` 7.2, `eq-canonical-brackets` 7.9, `thm-symplectic-condition` 7.3, `eq-symplectic-condition` 7.10, `eq-new-variable-velocity` 7.11, `thm-bracket-invariance` 7.4, `eq-bracket-invariance` 7.12, `thm-canonical-new-hamiltonian` 7.5, `eq-new-hamiltonian` 7.13, `eq-star-shaped-potential` 7.14, `eq-generating-condition` 7.15, `def-generating-function` 7.3, `eq-generating-functions-legendre` 7.16, `thm-generating-function-f1` 7.6, `eq-generating-function-f1` 7.17, `eq-generating-one-form` 7.18, `eq-generating-functions-table` 7.19, `eq-point-transformation-momentum` 7.20, `calc-oscillator-generating-function` 7.1, `eq-oscillator-canonical-map` 7.21, `eq-generating-function-step` 7.22, `code-oscillator-generating-function` 7.1, `thm-infinitesimal-canonical` 7.7, `eq-infinitesimal-canonical` 7.23, `eq-finite-canonical-series` 7.24, `thm-noether-hamiltonian` 7.8, `eq-noether-hamiltonian-form` 7.25, `eq-angular-momentum-brackets` 7.26, `eq-vector-rotation-bracket` 7.27, `calc-angular-momentum-brackets` 7.2, `thm-kepler-poisson-algebra` 7.9, `eq-kepler-poisson-algebra` 7.28, `eq-kepler-scaled-algebra` 7.29, `eq-kepler-so4-hamiltonian` 7.30, `eq-kepler-two-spheres` 7.31, `code-poisson-brackets` 7.2, `def-symplectic-form` 7.4, `eq-symplectic-form-canonical` 7.32, `eq-hamiltonian-vector-field` 7.33, `thm-darboux` 7.10, `eq-noncanonical-jacobi` 7.34, `eq-lie-poisson-bracket` 7.35, `eq-body-momentum-euler-angles` 7.36
- **08장**: `def-hamilton-principal-function` 8.1, `eq-principal-function-relations` 8.1, `eq-gravity-principal-momentum` 8.2, `thm-hamilton-jacobi-equation` 8.1, `eq-hamilton-jacobi-equation` 8.3, `def-complete-integral` 8.2, `eq-complete-integral-condition` 8.4, `thm-jacobi-complete-integral` 8.2, `eq-jacobi-beta-equations` 8.5, `eq-jacobi-proof-motion` 8.6, `eq-jacobi-proof-alpha` 8.7, `calc-hj-free-fall` 8.1, `eq-free-fall-characteristic` 8.8, `eq-free-fall-motion` 8.9, `thm-action-endpoint-function` 8.3, `eq-action-endpoint-variation` 8.10, `eq-uniform-force-endpoint-action` 8.11, `eq-principal-function-two-faces` 8.12, `calc-oscillator-endpoint-action` 8.2, `eq-oscillator-endpoint-momenta` 8.13, `eq-oscillator-endpoint-action` 8.14, `def-characteristic-function` 8.3, `eq-hj-time-independent` 8.15, `eq-characteristic-time-orbit` 8.16, `eq-abbreviated-action` 8.17, `eq-oscillator-characteristic-function` 8.18, `eq-oscillator-time-from-w` 8.19, `code-hamilton-jacobi-check` 8.1, `thm-hj-separation` 8.4, `eq-hj-central-separated` 8.20, `eq-hj-central-orbit-time` 8.21, `eq-kepler-constants` 8.22, `eq-parabolic-coordinates-mechanics` 8.23, `eq-parabolic-kepler-hamiltonian` 8.24, `eq-parabolic-kepler-separated` 8.25, `calc-kepler-parabolic-tilted` 8.3, `eq-kepler-period-parabolic` 8.26, `code-kepler-parabolic-stark` 8.2, `eq-eikonal-from-waves` 8.27, `eq-eikonal-mechanics-analogy` 8.28, `thm-wavefront-trajectory-orthogonal` 8.5, `eq-abbreviated-action-inequality` 8.29, `eq-projectile-characteristic-function` 8.30, `eq-projectile-flight-time` 8.31, `eq-schrodinger-to-hamilton-jacobi` 8.32
- **09장**: `thm-area-period` 9.1, `eq-area-period` 9.1, `def-action-variable` 9.1, `eq-action-variable` 9.2, `eq-frequency-from-action` 9.3, `eq-box-particle-action` 9.4, `def-angle-variable` 9.2, `eq-angle-variable-definition` 9.5, `eq-angle-elapsed-time` 9.6, `eq-angle-variable-frequency` 9.7, `thm-action-angle-canonical` 9.2, `eq-oscillator-action-angle` 9.8, `calc-pendulum-action` 9.1, `eq-pendulum-action-elliptic` 9.9, `eq-pendulum-hamiltonian-series` 9.10, `eq-pendulum-rotation-action` 9.11, `eq-bouncing-ball-action` 9.12, `code-action-variables` 9.1, `def-integrable-system` 9.3, `thm-torus-loop-integral` 9.3, `thm-liouville-arnold` 9.4, `eq-action-variables-torus` 9.13, `def-invariant-torus` 9.4, `thm-torus-winding` 9.5, `thm-separable-actions` 9.6, `eq-separable-actions` 9.14, `eq-kepler-radial-action` 9.15, `eq-kepler-hamiltonian-actions` 9.16, `def-degenerate-frequencies` 9.5, `eq-degeneracy-condition` 9.17, `eq-precession-frequency-ratio` 9.18, `eq-action-rate` 9.19, `thm-adiabatic-invariance` 9.7, `eq-adiabatic-invariant` 9.20, `eq-oscillator-action-rate` 9.21, `eq-moving-wall-invariant` 9.22, `calc-adiabatic-sudden-vs-slow` 9.2, `eq-sudden-frequency-jump` 9.23, `code-adiabatic-ramp` 9.2, `def-hannay-angle` 9.6, `eq-hannay-angle-definition` 9.24, `thm-hannay-angle-formula` 9.8, `eq-hannay-angle` 9.25, `eq-moving-action-angle-hamiltonian` 9.26, `eq-rotating-hoop-hamiltonian` 9.27, `eq-hannay-hoop` 9.28, `eq-foucault-hannay` 9.29, `eq-bohr-sommerfeld-action` 9.30, `eq-level-spacing-frequency` 9.31, `eq-hydrogen-levels-action` 9.32
- **10장**: `def-nearly-integrable` 10.1, `eq-nearly-integrable` 10.1, `def-angle-average` 10.2, `eq-angle-average` 10.2, `thm-first-order-averaging` 10.1, `eq-first-order-averaging` 10.3, `eq-perihelion-drift-average` 10.4, `eq-perturbation-generating-function` 10.5, `thm-first-order-canonical` 10.2, `eq-homological-equation` 10.6, `eq-first-order-orbit` 10.7, `thm-second-order-perturbation` 10.3, `eq-second-order-perturbation` 10.8, `eq-second-order-variance` 10.9, `calc-quartic-oscillator-perturbation` 10.1, `calc-pendulum-perturbation-series` 10.2, `eq-fast-rotor-second-order` 10.10, `code-canonical-perturbation` 10.1, `def-small-denominator` 10.3, `eq-resonance-condition` 10.11, `eq-second-order-fourier` 10.12, `eq-resonance-angle` 10.13, `thm-resonance-pendulum` 10.4, `eq-resonance-pendulum-hamiltonian` 10.14, `eq-resonance-half-width` 10.15, `def-diophantine-condition` 10.4, `thm-kam` 10.5, `eq-two-wave-hamiltonian` 10.16, `thm-chirikov-overlap` 10.6, `eq-chirikov-overlap` 10.17, `code-resonance-overlap` 10.2
- **11장**: `eq-henon-heiles-hamiltonian` 11.1, `eq-henon-heiles-polar` 11.2, `eq-henon-heiles-eom` 11.3, `def-poincare-section` 11.1, `thm-section-area-preserving` 11.1, `eq-section-jacobian` 11.4, `def-standard-map` 11.2, `eq-standard-map` 11.5, `thm-kicked-rotor-standard-map` 11.2, `eq-kicked-rotor-hamiltonian` 11.6, `eq-rotation-number-map` 11.7, `def-tangent-map` 11.3, `eq-tangent-map-product` 11.8, `eq-standard-map-tangent` 11.9, `thm-fixed-point-residue` 11.3, `eq-greene-residue` 11.10, `calc-standard-map-fixed-points` 11.1, `thm-poincare-birkhoff` 11.4, `def-homoclinic-tangle` 11.4, `eq-manifold-slope` 11.11, `thm-no-circle-large-k` 11.5, `eq-golden-continued-fraction` 11.12, `eq-golden-kam-threshold` 11.13, `eq-standard-map-diffusion` 11.14, `def-lyapunov-exponent` 11.5, `eq-lyapunov-exponent` 11.15, `eq-standard-map-lyapunov-large-k` 11.16, `code-standard-map` 11.1, `eq-prediction-horizon` 11.17, `def-strange-attractor` 11.6, `thm-phase-volume-contraction` 11.6, `eq-phase-volume-contraction` 11.18, `eq-van-der-pol-energy-balance` 11.19, `eq-lorenz-system` 11.20
- **12장**: `eq-bead-string-chain` 12.1, `thm-chain-continuum-limit` 12.1, `eq-stretched-string-lagrangian` 12.2, `eq-chain-limit-wave-equation` 12.3, `eq-chain-string-error` 12.4, `calc-chain-dispersion-continuum` 12.1, `eq-chain-string-ratio` 12.5, `eq-field-lagrange-functional` 12.6, `eq-field-el-higher-derivative` 12.7, `eq-beam-equation` 12.8, `def-canonical-momentum-density` 12.1, `eq-momentum-density` 12.9, `eq-string-hamiltonian-density` 12.10, `thm-field-hamilton-equations` 12.2, `eq-field-hamilton-equations` 12.11, `def-field-poisson-bracket` 12.2, `eq-field-poisson-bracket` 12.12, `eq-field-canonical-bracket` 12.13, `eq-field-time-evolution` 12.14, `calc-string-bracket-wave-equation` 12.2, `eq-wave-momentum-translation` 12.15, `eq-smeared-bracket` 12.16, `eq-wave-momentum-density` 12.17, `thm-string-energy-momentum-flow` 12.3, `eq-string-energy-continuity` 12.18, `eq-string-balance` 12.19, `eq-one-way-wave` 12.20, `eq-string-mode-expansion` 12.21, `thm-string-mode-oscillators` 12.4, `eq-string-mode-hamiltonian` 12.22, `eq-wave-action-momentum` 12.23, `code-chain-to-string` 12.1, `eq-elastic-lagrangian-density` 12.24, `eq-elastic-wave-equation` 12.25, `eq-elastic-wave-speeds` 12.26, `eq-pendulum-chain` 12.27, `eq-sine-gordon` 12.28, `eq-kink-static` 12.29, `eq-sine-gordon-kink` 12.30, `eq-kink-energy-momentum` 12.31, `code-pendulum-chain-kink` 12.2
- **13장**: `eq-singular-acceleration` 13.1, `def-singular-lagrangian` 13.1, `eq-hessian-singular` 13.2, `eq-massless-joint-lagrangian` 13.3, `def-primary-constraint` 13.2, `eq-primary-constraint` 13.4, `eq-canonical-hamiltonian-differential` 13.5, `def-weak-equality` 13.3, `eq-weak-equality` 13.6, `def-total-hamiltonian` 13.4, `eq-total-hamiltonian` 13.7, `thm-constrained-hamilton-equations` 13.1, `eq-constrained-hamilton-equations` 13.8, `eq-massless-joint-hamiltonian` 13.9, `eq-consistency-condition` 13.10, `def-secondary-constraint` 13.5, `thm-dirac-bergmann-algorithm` 13.2, `eq-multiplier-solution` 13.11, `eq-solvability-secondary` 13.12, `eq-massless-joint-consistency` 13.13, `def-first-second-class` 13.6, `eq-constraint-bracket-matrix` 13.14, `thm-constraint-splitting` 13.3, `eq-dof-count-constraints` 13.15, `eq-massless-beads-matrix` 13.16, `eq-starred-function` 13.17, `def-dirac-bracket` 13.7, `eq-dirac-bracket` 13.18, `thm-dirac-bracket-properties` 13.4, `eq-dirac-jacobi-step` 13.19, `calc-sphere-dirac-bracket` 13.1, `eq-sphere-constraint-chain` 13.20, `eq-sphere-dirac-brackets` 13.21, `eq-sphere-dirac-eom` 13.22, `eq-strong-field-constraints` 13.23, `eq-strong-field-bracket` 13.24, `code-dirac-bracket` 13.1, `eq-gauge-generator` 13.25, `thm-first-class-generates-gauge` 13.5, `eq-gauge-difference` 13.26, `eq-gauge-generator-condition` 13.27, `eq-gauge-proof-step` 13.28, `eq-gauge-generator-chain` 13.29, `calc-gauged-rotor-constraints` 13.2, `eq-gauged-rotor-hamiltonian` 13.30, `eq-gauged-rotor-transformation` 13.31, `code-gauged-rotor-evolution` 13.2, `def-gauge-fixing` 13.8, `eq-gauge-fixing-condition` 13.32, `eq-rotor-gauge-fixed` 13.33, `def-extended-hamiltonian` 13.9, `eq-extended-hamiltonian` 13.34, `eq-maxwell-lagrangian-constraint-form` 13.35, `eq-maxwell-field-brackets` 13.36, `eq-maxwell-canonical-momentum` 13.37, `calc-maxwell-constraint-algebra` 13.3, `eq-maxwell-hamiltonian` 13.38, `eq-gauss-law-constraint` 13.39, `eq-gauss-consistency` 13.40, `eq-maxwell-gauge-generator` 13.41, `eq-point-charge-gauss` 13.42, `code-maxwell-lattice-constraints` 13.3, `eq-relativistic-particle-lagrangian` 13.43, `eq-mass-shell-constraint` 13.44, `eq-relativistic-hamiltonian-zero` 13.45, `eq-relativistic-total-hamiltonian` 13.46, `thm-reparametrization-zero-hamiltonian` 13.6, `eq-reparametrization-total-hamiltonian` 13.47, `eq-parametrized-newton-constraint` 13.48
