# 『함수적 재규격화군』 집필 가이드

책 id `frg` · 난이도 **L5**(전문. 1부와 14장은 L4) · 22장 · 서재 순서 5(`qft` 다음, `asymptotic-safety` 앞) · 기획 2027-01-02

이 파일은 장을 쓰는 서브에이전트가 읽습니다. 메인 세션은 [PROGRESS.md](PROGRESS.md)부터 읽고, 서브에이전트 지시문은 [AGENTS.md](AGENTS.md)에 있습니다.

**양자장론 GUIDE를 함께 읽습니다.** 장의 구성, 부품, 코드 규칙, KaTeX 쓰는 법, 용어는 `books/qft/GUIDE.md`(아래에서 "양자장론 GUIDE")와 같고, 이 파일은 같은 내용을 되풀이하지 않고 절 번호로 가리킵니다. 두 파일이 다르면 이 책에서는 이 파일이 이깁니다. 읽을 곳은 양자장론 GUIDE의 **1-1~1-3절, 3절, 4절, 5-8절(글머리표만), 5-9절, 9절, 11-0절, 11-1절의 "검토에서 되풀이된 것"과 "더한 규칙"**입니다. 양자장론 GUIDE 5-1절(민코프스키 부호표)은 이 책에 해당하지 않습니다. 이 책은 처음부터 끝까지 유클리드이고, 부호는 이 파일 5절이 정합니다.

## 0. 이 책이 전제하는 것

독자는 이 서재의 주인 한 사람입니다. 물리학과 출신으로 석사에서 양자장론을 Peskin으로 배우고 곧바로 fRG 계산(남이 만든 매스매티카 패키지)에 들어갔으나 원리를 몰라 고생했습니다. **통계역학과 통계장론은 전혀 모릅니다.** 이 책 다음이 『점근적 안전성』이고, 최종 목표는 중력의 점근적 안전성으로 석사 논문급 논문을 쓰는 것입니다(`docs/DECISIONS.md` 7절). 이 서재의 앞 책만 안다고 가정합니다.

### 0-1. 전제하는 책과 장

`id`는 2027-01-02에 장 파일에서 `grep`으로 확인한 것입니다. 링크 꼴은 양자장론 GUIDE 11-0절 17번과 같습니다(선수 지식 줄에서 책 이름을 한 번 풀고, 그 뒤로 "양자장론 12장의 운동량 껍질 흐름", "대학원 수리 21장의 Q-범함수", "양자역학 20장의 …"). 링크하기 전에 그 `id`의 식을 열어 본문이 쓰는 식과 같은지(특히 \(\partial_k\)인지 \(\partial_t\)인지, \(\phi\)로 미분했는지 \(\rho\)로 미분했는지) 확인합니다.

| 책·장 | 이 책이 쓰는 것 | 링크할 `id` (확인한 것) | 쓰는 장 |
|---|---|---|---|
| `qm-grad` 18 | 분배 함수, 깁스 상태, 최대 엔트로피, 자유 에너지, 전달 행렬(시간 한 칸) | `def-partition-function` `def-canonical-density-operator` `thm-maximum-entropy-gibbs` `eq-boltzmann-ratio` `eq-free-energy` `eq-inverse-temperature` `eq-thermal-energy-fluctuation` `def-transfer-matrix` `eq-transfer-matrix` `eq-partition-function-path-integral` | 1, 2, 8 |
| `qft` 20 | 상태 수에서 온도로, 볼츠만 무게, 차원 축소, 임계 온도 | `def-temperature-from-counting` `thm-boltzmann-weight` `def-thermal-partition-function` `eq-free-energy-definition` `def-dimensional-reduction` `eq-critical-temperature` `eq-ginzburg-window` | 1, 3, 8 |
| `qft` 19 | 이징 모형, 상관 길이, 통계역학 사전, 유클리드 생성 범함수, 조절 항 맛보기, 유클리드 디랙·양-밀스 작용 | `def-ising-model` `eq-ising-energy` `eq-correlation-length-definition` `eq-ising-chain-transfer` `thm-statistical-mechanics-dictionary` `eq-lattice-field-to-spin` `eq-boltzmann-weight-correspondence` `eq-correlation-length-mass` `def-euclidean-generating-functional` `eq-euclidean-effective-action-sign` `def-regulator-term-preview` `eq-regulator-term` `eq-regulator-conditions` `eq-effective-average-action` `ex-regulated-coupling-beta` `eq-regulated-coupling-running` `def-euclidean-gamma-matrices` `eq-euclidean-dirac-action` `eq-euclidean-yang-mills-action` | 2, 5, 10, 21, 22 |
| `math-phys-grad` 18 | 범함수 미분, 헤세, O(N)의 헤세, \(W\)·\(\Gamma\)와 르장드르 변환, 꼭짓점 함수, 0차원의 \(\Gamma_k\)와 흐름 | `def-functional-derivative-field` `eq-functional-derivative-momentum` `def-hessian-operator` `calc-hessian-phi4` `eq-on-action` `eq-hessian-on-model` `ex-on-radial-goldstone` `eq-on-propagator` `def-generating-functionals` `thm-w-convexity` `def-effective-action` `thm-legendre-effective-action` `thm-gamma2-inverse` `def-vertex-function` `thm-three-point-identity` `thm-linear-symmetry-effective-action` `def-scale-dependent-legendre` `eq-scale-dependent-effective-action` `thm-zero-dim-flow` `eq-zero-dim-flow` `calc-zero-dim-gaussian-flow` `eq-zero-dim-vertices` `eq-zero-dim-vertex-flow` `eq-zero-dim-polchinski` | 5, 9~11, 13, 15, 19 |
| `math-phys-grad` 19 | 가우스 적분, \(\ln\det = \operatorname{Tr}\ln\), 1루프 유효 작용 | `thm-wick-gaussian` `thm-log-determinant` `thm-one-loop-effective-action` `eq-one-loop-effective-potential` `eq-one-loop-flow` | 5, 10, 11 |
| `math-phys-grad` 20 | 그라스만 적분, 초대각합, 초헤세 | `def-supertrace` `thm-sdet-str-log` `thm-super-gaussian` `def-super-hessian` `thm-super-gamma2-inverse` `eq-one-loop-supertrace` `eq-super-one-loop-flow` `eq-dirac-hessian-momentum` `ex-yukawa-effective-potential` | 11, 21, 22 |
| `math-phys-grad` 21 | 열핵 전개, Q-범함수, 조절 함수의 표기, 리팀·지수형 조절 함수, 평평한 공간의 대각합 | `def-heat-kernel` `thm-heat-kernel-expansion` `eq-heat-kernel-coefficients` `def-q-functional` `thm-trace-q-functional` `eq-trace-q-functional` `def-regulator-notation` `eq-regulator-shape` `eq-flow-time` `eq-regulator-derivative` `eq-wetterich-notation` `eq-litim-regulator` `eq-exponential-regulator` `eq-q-functional-universal` `eq-q-functional-exponential` `calc-q-functional-litim` `eq-q-functional-litim` `eq-flat-flow-trace-litim` | 10~13, 15, 22 |
| `math-phys-grad` 14 | 점근급수, 최적 절단, 보렐 합 | `def-asymptotic-expansion` `def-optimal-truncation` `def-borel-sum` `thm-zero-dim-phi4-bound` | 7, 20 |
| `math-phys-grad` 3·4·5·9 | 리 군, SU(N), 스피너, 게이지장 | 장에서 확인 | 21, 22 |
| `qm-grad` 19 | 생성 범함수, 유효 작용과 1PI, 유효 퍼텐셜의 볼록성, 미분 전개의 꼴 | `def-generating-functional-qm` `def-effective-action-qm` `def-one-particle-irreducible` `thm-effective-action-1pi` `thm-effective-potential-convex` `eq-derivative-expansion-ansatz` | 5, 10, 18 |
| `qm-grad` 20 | 0+1차원의 조절 항, Wetterich 방정식, LPA, 다항식 절단, LPA′의 꼴 | `def-regulator-term-qm` `eq-regulator-conditions-qm` `thm-wetterich-qm` `eq-wetterich-qm` `eq-callan-symanzik-exact` `def-local-potential-approximation` `eq-lpa-flow-litim` `eq-lpa-polynomial-ansatz` `eq-lpa-polynomial-flows` `thm-lpa-second-order` `eq-lpa-perturbative-coefficients` `eq-lpa-convexity` `eq-lpa-flat-region` `eq-lpa-prime-ansatz` `eq-one-loop-kinetic-coefficient` | 10, 11, 13, 15~18 |
| `qm-grad` 4·10·11 | 경로적분, 섭동급수, 변분법 | 장에서 확인 | 3, 5, 7 |
| `qft` 5·7 | 장의 경로적분, 1PI, 유효 퍼텐셜, 콜먼-와인버그, 골드스톤 정리, 유효 작용의 와드 항등식 | `thm-gamma-generates-1pi` `thm-loop-expansion-hbar` `def-effective-potential-field` `thm-coleman-weinberg-one-loop` `eq-on-background-masses` `thm-goldstone` `thm-ward-identity-effective-action` `eq-derivative-expansion-gamma-field` | 5, 10, 11, 15, 19 |
| `qft` 8 | 유카와 이론, 페르미온 고리의 부호, 페르미온 행렬식 | `def-yukawa-theory` `thm-fermion-loop-sign` `eq-fermion-determinant` `eq-fermion-one-loop-effective-action` `eq-yukawa-potential-fermion-loop` `ex-top-quark-pulls-potential` | 21 |
| `qft` 9·10 | 정규화와 재규격화(섭동론) | 장에서 확인 | 7, 12 |
| `qft` 11 | \(\beta\) 함수, 고정점과 안정성 행렬, \(\varepsilon\) 1차의 윌슨-피셔 고정점, O(N), 눈금 차원 | `def-beta-function` `def-anomalous-dimension` `thm-phi4-beta-function` `def-rg-fixed-point` `eq-stability-matrix` `eq-wilson-fisher-fixed-point` `eq-wilson-fisher-nu` `eq-on-beta-function` `eq-on-anomalous-dimensions` `eq-on-fixed-point` `calc-wilson-fisher` `def-asymptotic-freedom-safety` `eq-scaling-dimension` `eq-exponents-from-dimensions` `ex-ising-scaling-dimensions` `ex-fixed-point-two-schemes` `thm-scheme-independence-beta` `eq-lpa-beta-any-dimension` | 4, 6, 7, 12, 15, 16 |
| `qft` 12 | 윌슨 유효 작용, 운동량 껍질의 흐름과 고정점, 관련·한계·무관 | `def-wilsonian-effective-action` `thm-wilsonian-action-properties` `eq-local-potential-shell-flow` `thm-momentum-shell-flow` `eq-dimensionless-flow-equations` `eq-shell-fixed-point` `calc-momentum-shell-flow` `eq-operator-dimension-gaussian` `def-relevant-marginal-irrelevant` `eq-irrelevant-forgetting` | 5~7, 9, 15 |
| `qft` 15 | 양-밀스 작용, 파데예프-포포프, 유령, 1루프 \(\beta\) | `def-yang-mills-lagrangian` `thm-faddeev-popov` `def-ghost-field` `thm-yang-mills-beta-function` `eq-yang-mills-beta-function` `eq-casimir-values-sun` | 22 |
| `qft` 16 | BRST, 슬라브노프-테일러 항등식, 질량 항이 고치는 항등식, 조절 항이 만드는 광자 질량 | `def-brst-transformation` `thm-slavnov-taylor` `eq-zinn-justin-equation` `thm-modified-ward-identity-mass` `eq-modified-slavnov-taylor-form` `eq-regulator-brst-loop` `ex-regulator-photon-mass` `eq-regulator-photon-mass` | 22 |
| `qft` 17 | 배경장 방법, 배경 게이지 불변성, 요동 연산자, \(a_2\) 계수와 \(\tfrac{11}{3}\) | `def-background-field-split` `def-background-gauge-transformation` `def-background-effective-action` `thm-background-gauge-invariance` `thm-background-charge-renormalization` `def-fluctuation-operators-yang-mills` `eq-yang-mills-one-loop-trace-log` `thm-yang-mills-heat-kernel-divergence` `eq-yang-mills-a2-coefficients` `eq-yang-mills-beta-background` `eq-beta-share-vector-ghost` `calc-landau-level-beta` | 22 |

- **앞 책이 증명하거나 계산한 것은 다시 하지 않습니다**(양자장론 GUIDE 6-2절과 같은 규칙). `box math`로 진술을 다시 적고 링크한 뒤, 이 책이 더하는 것만 씁니다. 특히 다음은 이미 있습니다.
  - 0차원의 \(\Gamma_k\)와 흐름, 꼭짓점의 흐름(대학원 수리 18장). 0+1차원의 Wetterich 방정식, LPA, 다항식 절단, 섭동 계수(양자역학 20장). 이 책은 이 값들을 **점검용 장난감**으로 다시 씁니다(8절 머리의 꿰는 예 T).
  - \(d = 4 - \varepsilon\)의 1루프 \(\beta\)와 윌슨-피셔 고정점, O(N)의 \(\varepsilon\) 1차 지수(양자장론 11장). 운동량 껍질의 흐름과 그 고정점(양자장론 12장). 7장은 이것을 통계역학의 말로 다시 읽고 넓힙니다.
  - 리팀 조절 함수의 대각합과 Q-범함수의 보편 값(대학원 수리 21장). 양-밀스의 \(a_2\) 계수(양자장론 17장).
- 앞 책의 식 가운데 `qm-grad` 20장과 `math-phys-grad` 18장의 흐름은 \(\partial_k\)로 적혀 있습니다. 이 책은 \(\partial_t = k\,\partial_k\)로 적습니다. 인용할 때 어느 쪽인지 밝힙니다.
- `qm-grad` 18장은 \(k_B\)를 적습니다. 이 책은 \(k_{\mathrm B} = 1\)로 둡니다(5-2절).

### 0-2. 전제하지 않는 것

- **통계역학의 교과서 지식은 전제하지 않습니다.** 1부가 처음부터 가르칩니다. 앞 책에 이미 있는 것은 위 표의 `qm-grad` 18장과 `qft` 19·20장이 전부이고, 1장은 그것을 링크하며 다시 세웁니다.
- 굽은 공간(계량, 곡률, 공변 미분), 중력의 양자화는 전제하지 않고 링크하지 않습니다. 굽은 공간에 기대는 말은 "다음에 쓰이는 곳" 콜아웃에 예고로만 적고 `data-later="asymptotic-safety"`를 답니다. `relativity`와 `black-holes`로는 링크하지 않습니다.
- 공형 장론, 끈 이론, 응집 물질의 모형(허버드 모형 등)은 전제하지 않습니다. 필요한 진술은 C 수준으로 적습니다.

## 1. 책의 성격

### 1-1. 무엇을 하는 책인가

- 독자가 **남의 패키지로 돌리던 fRG 계산을 원리부터 스스로 하게** 만드는 책입니다. 1부가 통계장론과 윌슨의 재규격화군을 처음부터 세우고, 2부가 Wetterich 방정식을 유도하고, 3부가 계산의 일곱 단계를 손과 Python으로 세우고, 4·5부가 근사와 물질·게이지 이론으로 넓힙니다.
- **이 책의 끝은 『점근적 안전성』의 시작**입니다. 고정점, 안정성 행렬, 임계 지수 \(\theta\), 임계면(6장), \(\Gamma_k\)와 Wetterich 방정식(10·11장), 문턱 함수와 Q-범함수(12장), 배경장 흐름(22장)은 그 책이 링크로 가져다 씁니다(6-3절). 이 개념들을 정의할 때는 스칼라 장에만 맞는 말로 좁혀 쓰지 않습니다.
- 구체적인 계산으로 끝냅니다(양자장론 GUIDE 1-1절). 진술마다 숫자가 따라옵니다: \(K = 1\)인 이징 사슬의 상관 길이 \(3.67a\), 3차원 이징의 \(\nu\)가 근사 차수마다 \(0.5 \to 0.6496 \to 0.6272\)로 움직이는 것, 양-밀스의 \(\tfrac{11}{3}\).
- **근사와 정확한 것을 가려 적습니다.** Wetterich 방정식은 정확하고, 절단한 흐름은 근사입니다. 수치를 적을 때마다 어느 절단, 어느 조절 함수, 어느 차원의 값인지 꼬리표를 붙입니다(11-0절 1번). 고정점의 위치는 조절 함수에 기대고, 임계 지수는 정확한 이론에서는 기대지 않지만 절단하면 기댑니다.
- 모형에는 꼬리표를 붙입니다(양자장론 GUIDE 11-0절 3번). 이징 모형은 한 축 자석과 액체-기체 임계점, O(2)는 초유체 헬륨, O(3)은 등방성 자석, O(4)는 두 맛깔 QCD의 카이랄 전이에 대응합니다. 그로스-네뷰-유카와 모형은 그래핀의 모형이자 중력-물질 계산의 연습장입니다.

### 1-2. 계산 트랙

이론 → **손 계산 상자**(가장 작은 경우) → 같은 값을 **코드 상자**로 대조 → 손으로 못 하는 계산은 코드. 모든 장에 넣습니다. 규칙은 양자장론 GUIDE 1-2절과 4-2절 그대로입니다(Pyodide 314.0.8: NumPy 2.4.6, SciPy 1.18.0, SymPy 1.14.0, mpmath. 로컬 3초, 60줄, 72칸, 출력 20줄 이하. 난수는 `np.random.default_rng(씨앗)`).

- **블랙박스를 쓰지 않습니다.** 독자가 고생한 까닭이 블랙박스이므로 이 책에서는 규칙이 더 엄합니다. \(\beta\) 함수를 만드는 코드는 작용의 가정에서 출발해 헤세, 대각합, 투영을 한 줄씩 합니다. `scipy.optimize`와 `solve_ivp`, `numpy.linalg.eig`는 써도 됩니다(무엇을 푸는지 본문이 밝힌 뒤에). 문턱 함수의 닫힌 꼴은 그 장이 유도했거나 12장을 링크한 뒤에만 씁니다.
- **코드의 일곱 단계**(DECISIONS 7-5절. 13장이 정의합니다): ① 전개 ② 헤세와 블록 ③ 대각합 ④ 투영 ⑤ 고정점 ⑥ 흐름 ⑦ 검증. 15장부터의 코드 상자는 설명(`code-intro`)에 어느 단계의 코드인지 적습니다.
- **⑦ 검증의 표준 점검**(14장이 이름 붙입니다): (가) 손 계산 값, (나) 가우스 고정점의 고윳값 \(d - n(d-2)\), (다) \(d = 4\)의 1루프 \(\beta\), (라) \(d = 4 - \varepsilon\)의 \(\varepsilon\) 1차 값, (마) 큰 \(N\) 극한, (바) 다른 전개나 다른 수치 방법, (사) 문헌 값. 코드 상자는 이 가운데 적어도 하나를 `assert`로 확인합니다.
- 브라우저에서 1초 안팎에 끝나지 않는 계산(높은 차수의 다항식 절단을 SymPy로 만드는 것, 격자 위의 PDE를 긴 시간 흘리는 것)은 작게 줄여 넣고, 큰 결과는 표로 싣되 **집필자가 작업 폴더에서 실제로 돌린 값**만 적습니다. 이 책에는 `data-run="local"`이 없습니다. 내려받는 `.py`는 만들지 않습니다(필요하면 보고서에 제안).

### 1-3. 증명 수준

양자장론 GUIDE 1-3절의 A·B·C를 그대로 씁니다. 이 책의 몫은 다음과 같습니다.

- **A(한 줄씩 유도)**: 전달 행렬 풀이, 평균장과 변분 부등식, 스케일링 관계, 허버드-스트라토노비치 변환, 블록 스핀 RG의 예, 선형화와 지수의 관계, Wetterich 방정식, \(\Gamma_k\)의 두 극한, 문턱 함수의 닫힌 꼴, LPA 흐름, \(\eta\)의 투영, 유카와 계의 흐름, 양-밀스의 1루프 \(\beta\).
- **B(조건을 밝히고 핵심만)**: 폴친스키 방정식과 \(\Gamma_k\)의 관계, 큰 \(N\)의 풀이, 수정된 슬라브노프-테일러 항등식, \(O(\partial^2)\)의 방정식.
- **C(증명 없이 쓴다고 밝힘)**: 온사거 풀이, 머민-바그너 정리의 엄밀한 꼴, 코스털리츠-사울레스 흐름, 높은 차수의 \(\varepsilon\) 전개와 다시 더하기, 공형 부트스트랩, 몬테카를로의 정밀 값, \(O(\partial^4)\) 이상, BMW의 결과.

### 1-4. 뼈대와 보조 문헌

교재는 **순서와 주제만** 참고합니다. 문장, 예제, 연습문제, 그림은 새로 씁니다. "확인"은 기획 때 무엇을 보았는지입니다.

| 문헌 | 쓰는 곳 | 확인 |
|---|---|---|
| P. Kopietz, L. Bartosch, F. Schütz, *Introduction to the Functional Renormalization Group*, Lect. Notes Phys. 798 (Springer 2010) | 책 전체의 순서(1부 통계장론 → 정확한 RG → 근사) | 유료. 서지만(기억). 본문은 열지 못함 |
| B. Delamotte, *An introduction to the nonperturbative renormalization group*, arXiv:cond-mat/0702365 | 1·2부의 순서(블록 스핀 → 선형화 → 윌슨-폴친스키 → \(\Gamma_k\) → LPA → \(O(\partial^2)\)) | 원문 TeX를 읽음 |
| H. Gies, *Introduction to the functional RG and applications to gauge theories*, arXiv:hep-ph/0611146 | 10~12장, 22장(배경장 흐름과 \(\eta\)) | 원문 TeX를 읽음 |
| J. Berges, N. Tetradis, C. Wetterich, Phys. Rep. 363 (2002) 223, arXiv:hep-ph/0005122 | 문턱 함수 \(l_n^d\), \(m_{n,m}^d\)의 정의와 \(\kappa\)·\(\lambda\) 흐름(5-3절이 이 관례를 따름) | 원문 TeX를 읽음 |
| D. F. Litim, Phys. Rev. D 64 (2001) 105007, arXiv:hep-th/0103195. Nucl. Phys. B 631 (2002) 128, arXiv:hep-th/0203006 | 최적화, 리팀 조절 함수, \(d = 3\) LPA 지수의 표 | 원문 TeX를 읽음. 표의 값을 기획 때 재현(★) |
| J. M. Pawlowski, Annals Phys. 322 (2007) 2831, arXiv:hep-th/0512261 | 11·12·22장의 일반 구조 | 서지와 초록 |
| N. Dupuis 외, Phys. Rep. 910 (2021) 1, arXiv:2006.04853 | 18~22장의 개관, 최근 문헌의 길잡이 | 원문 TeX를 받음(부분) |
| T. R. Morris, Int. J. Mod. Phys. A 9 (1994) 2411, arXiv:hep-ph/9308265. Phys. Lett. B 329 (1994) 241, arXiv:hep-ph/9403340. arXiv:hep-th/9802039 | 9장(윌슨 작용과 \(\Gamma_k\)의 관계), 18장 | 서지와 초록 |
| C. Wetterich, Phys. Lett. B 301 (1993) 90, arXiv:1710.05815 | 11장의 원전 | 서지와 초록 |
| C. Bagnuls, C. Bervillier, Phys. Rep. 348 (2001) 91, arXiv:hep-th/0002034. O. J. Rosten, Phys. Rep. 511 (2012) 177, arXiv:1003.1366 | 9장 | 서지와 초록 |
| I. Balog 외, Phys. Rev. Lett. 123 (2019) 240604, arXiv:1907.01829. G. De Polsi 외, Phys. Rev. E 101 (2020) 042113, arXiv:2001.07525 | 20장(미분 전개의 수렴과 오차 막대, O(N) 표) | 원문 TeX를 읽음. 8절 머리의 표 L |
| J. Braun, H. Gies, D. D. Scherer, Phys. Rev. D 83 (2011) 085012, arXiv:1011.1456 | 21장(그로스-네뷰-유카와 흐름과 문턱 함수) | 원문 TeX를 읽음. 표의 값을 기획 때 재현 |
| M. Kardar, *Statistical Physics of Fields* (Cambridge 2007). N. Goldenfeld, *Lectures on Phase Transitions and the Renormalization Group* (1992). J. Cardy, *Scaling and Renormalization in Statistical Physics* (Cambridge 1996) | 1부의 주제 범위 | 유료. 서지만(기억) |
| J. Zinn-Justin, *Quantum Field Theory and Critical Phenomena* | 임계 지수의 섭동 값 | 유료. 서지만(기억) |
| K. G. Wilson, J. Kogut, Phys. Rep. 12 (1974) 75. J. Polchinski, Nucl. Phys. B 231 (1984) 269 | 6·9장의 원전 | arXiv에 없음. 서지만(기억) |

- 정밀 지수와 최근 논문의 출처는 8절 머리의 표 L과 19·20·22장 항목에 있습니다. **존재를 확인한 arXiv 번호만** 적었습니다. 집필자가 본문에 논문을 더 적으려면 arXiv에서 직접 확인하고 보고합니다.
- 유료 교재의 기호와 부호를 본문에서 단정하지 않습니다. "통계역학 교재들은 흔히 \(r\), \(u\)로 적는다"처럼만 씁니다.

### 1-5. 이 책이 넘기는 주제

| 주제 | 넘기는 곳 |
|---|---|
| 굽은 배경 위의 열핵과 배경장 흐름, 중력의 \(\Gamma_k[g, \bar g]\), 아인슈타인-힐베르트 절단 | 『점근적 안전성』 2, 7~10장 |
| 폼팩터의 실제 계산, 분리 와드 항등식의 풀이, 로런츠 부호의 흐름 | 『점근적 안전성』 13, 17, 18장 |
| 비평형과 동역학의 fRG, 응집 물질의 페르미온 fRG(채널 분해), QCD의 상도표 | 다루지 않음. 8·19·21장의 콜아웃에 한 문장 |
| 엄밀한 통계역학(열역학적 극한의 존재, 상전이의 증명) | 다루지 않음. C 수준의 진술만 |

## 2. 목차

가목차(2026-11)의 **22장과 장 번호를 그대로 지킵니다.** 앞 책의 본문 약 80곳이 이 책의 장 번호를 적어 두었기 때문입니다(21장 12곳, 1장 11곳, 22장 8곳, 15장 7곳 등). 바꾼 것은 제목 둘과 절의 구성입니다.

| 바꾼 것 | 이유 |
|---|---|
| 7장 제목 "ε 전개와 Wilson-Fisher 고정점" → "**ε 전개와 윌슨-피셔 고정점**" | 앞 책들이 "윌슨-피셔"로 적습니다(17곳. 원어 표기는 2곳). `qm-grad` 10장의 콜아웃 한 곳이 옛 제목을 인용하므로 메인 세션이 맞춥니다 |
| 19장 제목 "버텍스 전개와 운동량 의존성" → "**꼭짓점 전개와 운동량 의존성**" | 양자장론 GUIDE 5-9절의 용어가 "꼭짓점"입니다. 앞 책의 콜아웃도 "꼭짓점 전개"로 예고했습니다 |
| 7장에 큰 \(N\) 극한과 \(2 + \varepsilon\) 전개의 절을 더함 | 큰 \(N\)은 15·16·18·21장의 점검 값(LPA가 정확해지는 극한)이고, \(2 + \varepsilon\)의 자외 고정점은 『점근적 안전성』 5장의 본보기입니다 |
| 4장에 유한 크기 스케일링을 더하고, 정밀 지수의 표를 4장에 둠(8장은 그 값을 얻는 방법만 요약) | 띠 격자의 전달 행렬로 \(K_c\)와 \(\nu\)를 직접 얻는 계산이 6장의 블록 스핀으로 가는 다리이고, 4장의 보편성 표에 3차원 값이 있어야 합니다 |
| 13장의 본보기를 O(N) \(\varphi^4\)의 원점 절단(결합 둘)으로 정함 | 일곱 단계가 모두 손으로 끝나고(고정점이 유리수), 15·16장이 그 위에 쌓습니다 |
| 9장(윌슨-폴친스키)은 자리를 지키되 집필은 뒤로 미룸 | 10·11장은 9장에 기대지 않고 앞 책의 0차원·양자역학 흐름에서 출발합니다. 9장은 역사적 다리이고 뒤 책이 쓰지 않습니다 |

나누거나 합치지 않은 이유: 15·16·17장(LPA, 다항식, 수치)은 합치면 한 장이 300KB를 넘고, 10·11장(정의와 유도)은 뒤 책이 따로 링크합니다. 1부 여덟 장은 통계역학을 모르는 독자에게 필요한 최소입니다.

| 부 | 장 | 제목 | 등급 |
|---|---|---|---|
| **1부 통계장론 처음부터** | 01 | 통계역학 속성 | L4 |
| | 02 | 격자 모형과 상전이 | L4 |
| | 03 | 평균장과 란다우 이론 | L4 |
| | 04 | 임계 현상과 보편성 | L4 |
| | 05 | 장론으로서의 통계역학 | L4 (유도 중심) |
| | 06 | 윌슨의 재규격화군 | L4 (유도 중심) |
| | 07 | ε 전개와 윌슨-피셔 고정점 | L4 (유도 중심) |
| | 08 | 양자 중력에 덜 쓰이는 것들 | L4 |
| **2부 정확한 재규격화군** | 09 | 윌슨-폴친스키 방정식 | L5 |
| | 10 | 평균 유효 작용 Γ_k | L5 |
| | 11 | Wetterich 방정식 | L5 |
| | 12 | 조절 함수 | L5 |
| **3부 계산의 원리** | 13 | 손 계산에서 코드로 | L5 |
| | 14 | Claude와 함께 계산하기 | L4 |
| **4부 근사** | 15 | 국소 퍼텐셜 근사 | L5 |
| | 16 | 다항식 근사와 고정점 | L5 |
| | 17 | 퍼텐셜 전체의 수치 흐름 | L5 |
| | 18 | 미분 전개 | L5 |
| | 19 | 꼭짓점 전개와 운동량 의존성 | L5 (최근 연구) |
| | 20 | 근사와 오차의 검산 | L5 |
| **5부 페르미온과 게이지 이론** | 21 | 페르미온과 유카와 계 | L5 |
| | 22 | 게이지 이론의 FRG | L5 (최근 연구) |

절의 목록은 8절의 장별 정보에 있습니다. 등급은 CLAUDE.md 4-1절로 정했습니다. 1부는 대학원 통계역학 교과의 내용이라 L4이고, 14장은 물리가 아니라 검증의 방법을 다루므로 L4입니다. 나머지는 연구 문헌을 직접 재현하는 수준이라 L5입니다.

## 3. 장 한 편의 구성

양자장론 GUIDE 3절 그대로입니다(분량 130~150KB, 상한 170KB. 절 하나 25KB, 손 계산과 코드가 함께 든 절은 32KB까지. 동기 문단, 학습 목표, 핵심 정리 5~8개, 퀴즈 4~6개, 연습문제 8~12개, "다음에 쓰이는 곳" 콜아웃). 다른 점만 적습니다.

- **장의 첫 절은 "왜 이것이 필요한가"를 독자의 경험에 잇습니다.** 독자는 패키지가 내놓은 \(\beta\) 함수와 고정점을 본 적이 있고, 그 뜻을 몰랐습니다. 1부의 장은 "이 개념이 fRG 계산의 어느 자리에서 다시 나오는가"를 동기 문단에 한 문장으로 적습니다(예: 6장의 안정성 행렬 → 16장과 『점근적 안전성』 10장).
- 1부에서 통계역학의 말이 처음 나오면 그 자리에서 정의합니다. "자유 에너지", "앙상블", "질서 변수", "상관 길이", "임계점"을 이미 아는 말처럼 쓰지 않습니다. 양자장론의 말로 옮길 수 있으면 옮긴 것도 적습니다(상관 길이 = 질량의 역수).
- **도형 계산의 일곱 단계(양자장론 GUIDE 3절) 대신 이 책은 1-2절의 "계산의 일곱 단계"를 씁니다.** 흐름 방정식의 오른쪽을 도형으로 그릴 때는 조절 함수의 삽입을 ⊗가 든 작은 원으로 그립니다(4절).
- 연습문제에는 (가) 손 계산을 다른 \(N\)이나 \(d\)로 되풀이하는 문제, (나) 코드 문제(`prob-code-…`) 둘 이상, (다) 뒤 장이나 『점근적 안전성』으로 잇는 "(→ …)" 문제가 하나는 있어야 합니다.

## 4. 부품과 번호

양자장론 GUIDE 4절 그대로입니다(부품 표 4-1, 손 계산·코드 상자의 꼴과 코드 규칙 4-2, `id`와 참조 4-4, 그림 4-5). 이 책에도 `box post`, `callout ml`, `data-sim`, `data-run="local"`, `<style>`은 없습니다. 다른 점만 적습니다.

- `data-later`의 값은 **`asymptotic-safety`뿐**입니다.
- 코드 상자의 `data-packages`는 `numpy`, `scipy`, `sympy`, `mpmath` 가운데 쓰는 것만 적습니다. SymPy를 부르면 브라우저에서 불러오는 데만 몇 초가 걸리므로, 수치만 필요한 상자는 NumPy·SciPy로 씁니다.
- 검사 스크립트는 `python3 books/qft/codecheck.py books/frg/chapters/chNN.html`입니다(경로를 인자로 받습니다).
- **그림**: 흐름도(결합 공간의 화살표), 퍼텐셜의 모양, 고정 함수, 지수가 차수에 따라 수렴하는 그림은 집필자가 계산한 값으로 SVG를 그립니다(곡선의 점은 60개 이내). 흐름도의 화살표는 **\(k\)가 줄어드는 쪽(적외 방향)**을 가리키고 캡션에 그렇게 적습니다. 흐름 방정식의 도형은 선 하나가 \(G_k = (\Gamma_k^{(2)} + R_k)^{-1}\), ⊗가 \(\partial_tR_k\)입니다.
- 실험(`assets/sims/`)은 쓰지 않습니다. 자리만 `<!-- sim: 이름 -->`으로 표시합니다(7절).

## 5. 표기와 용어

KaTeX 쓰는 법은 양자장론 GUIDE 5-8절의 글머리표 그대로입니다(`\varepsilon`만, `\Box`·`\slashed`·`\epsilon` 없음, `\operatorname{tr}`와 `\operatorname{Tr}`, 슬래시는 `{\mathrlap{/}p}`). 부호와 정규화는 아래 표가 정합니다. **이 표와 다른 부호나 계수를 얻으면 본문을 맞추지 말고 보고합니다.**

### 5-1. 부호와 정규화 한눈에

**(가) 유클리드 장론** — 대학원 수리 18장, 양자역학 19장, 양자장론 19장과 같습니다. 이 책의 양은 모두 유클리드이므로 E를 붙이지 않습니다.

| 양 | 이 책 |
|---|---|
| 차원, 적분 | 공간(유클리드) \(d\)차원. \(\int_x = \int d^dx\), \(\int_p = \int\frac{d^dp}{(2\pi)^d}\). \(2\pi\)는 운동량 쪽에만 |
| 푸리에 변환 | \(\phi(x) = \int_pe^{ip\cdot x}\tilde\phi(p)\). 병진 불변인 핵은 \(K(p, q) = (2\pi)^d\delta^d(p + q)K(p)\) |
| 장의 글자 | 적분 변수 \(\varphi\), 평균(고전 장) \(\phi = \langle\varphi\rangle\). O(N)은 \(\varphi_a\), \(\phi_a\)(\(a = 1, \ldots, N\)) |
| 작용 | \(S[\varphi] = \int_x\big[\tfrac12(\partial_\mu\varphi)^2 + \tfrac12m^2\varphi^2 + \tfrac{\lambda}{24}\varphi^4\big]\). O(N)은 \(\tfrac{\lambda}{24}(\varphi_a\varphi_a)^2\). 양자장론 책과 같은 \(\lambda\) |
| 생성 범함수 | \(Z[J] = \int\mathcal D\varphi\,e^{-S[\varphi] + J\cdot\varphi}\), \(W[J] = \ln Z[J]\), \(J\cdot\varphi = \int_xJ\varphi\) |
| 유효 작용 | \(\Gamma[\phi] = \sup_J(J\cdot\phi - W[J])\), \(\delta\Gamma/\delta\phi = +J\), \(\Gamma^{(2)}W^{(2)} = 1\) |
| 1루프 | \(\Gamma = S + \tfrac12\operatorname{Tr}\ln S^{(2)} + \cdots\). 상수 장에서 \(\Gamma = \mathrm{Vol}\cdot V_{\mathrm{eff}}\) |
| \(\hbar\) | 1. 고리를 셀 때만 되살립니다 |

**(나) 평균 유효 작용과 흐름** — 대학원 수리 21장의 `def-regulator-notation`, 양자장론 19장의 `eq-effective-average-action`과 같습니다.

| 양 | 이 책 |
|---|---|
| 조절 항 | \(\Delta S_k[\varphi] = \tfrac12\int_p\varphi(-p)\,R_k(p^2)\,\varphi(p)\) |
| 조절 함수 | \(R_k(z) = Z_k\,k^2\,r(y)\), \(y = z/k^2\). \(r\)는 모양 함수. LPA에서는 \(Z_k = 1\). \(P_k(z) = z + R_k(z)/Z_k\) |
| 리팀 | \(r(y) = (1 - y)\Theta(1 - y)\). \(Z_k = 1\)이면 \(\partial_tR_k = 2k^2\Theta(k^2 - z)\), \(P_k = k^2\)(\(z < k^2\)) |
| 지수형 | \(r(y) = y/(e^y - 1)\) |
| 눈금과 흐름 시간 | \(k\)는 적외 눈금. \(t = \ln(k/\Lambda)\), \(\partial_t = k\,\partial_k\). 흐름은 \(k = \Lambda\)(\(t = 0\))에서 \(k \to 0\)(\(t \to -\infty\))으로 갑니다 |
| \(W_k\), \(\Gamma_k\) | \(Z_k[J] = \int\mathcal D\varphi\,e^{-S - \Delta S_k + J\cdot\varphi}\), \(W_k = \ln Z_k[J]\), \(\Gamma_k[\phi] = \sup_J(J\cdot\phi - W_k[J]) - \Delta S_k[\phi]\) |
| 항등식 | \(\delta\Gamma_k/\delta\phi = J - R_k\phi\), \(G_k \equiv W_k^{(2)} = (\Gamma_k^{(2)} + R_k)^{-1}\) |
| 흐름 방정식 | \(\partial_t\Gamma_k = \tfrac12\operatorname{STr}\big[(\Gamma_k^{(2)} + R_k)^{-1}\,\partial_tR_k\big]\). 왼쪽은 \(\phi\)를 고정한 미분 |
| 두 극한 | \(k \to \Lambda \to \infty\)에서 \(\Gamma_k \to S\), \(k \to 0\)에서 \(\Gamma_k \to \Gamma\) |
| 이상 차원 | \(\eta = -\partial_t\ln Z_k\). 고정점에서 \(G(p) \propto p^{-2+\eta}\). \(\partial_tR_k = Z_kk^2\big[2r - 2yr' - \eta\,r\big]\) |
| 분배 함수와 겹침 | 생성 범함수 \(Z_k[J]\)는 항상 인수 \([J]\)를 달고, 인수 없는 \(Z_k\)는 파동함수 재규격화입니다. 통계역학의 분배 함수는 \(\mathcal Z\) |

**(다) O(N) 모형과 퍼텐셜** — 대학원 수리 18장의 `eq-on-action`, `eq-hessian-on-model`과 같습니다.

| 양 | 이 책 |
|---|---|
| 불변량 | \(\rho = \tfrac12\phi_a\phi_a\). \(U_k(\rho)\)의 프라임은 **\(\rho\) 미분** |
| \(\phi\)로 쓴 퍼텐셜 | \(N = 1\)에서 \(\phi\)의 함수로 쓸 때는 글자를 바꿔 \(V_k(\phi) = U_k(\phi^2/2)\). \(V_k'' = U_k' + 2\rho U_k''\) |
| 헤세의 고윳값 | 반지름 모드 \(p^2 + U' + 2\rho U''\)(1개), 골드스톤 모드 \(p^2 + U'\)(\(N - 1\)개) |
| 절단: 원점 전개 | \(U_k = \sum_{n=1}^{M}\bar\lambda_n\rho^n/n!\). "\(M\)차 원점 절단". 결합 \(M\)개 |
| 절단: 최솟값 전개 | \(U_k = \sum_{n=2}^{M}\bar\lambda_n(\rho - \rho_0)^n/n!\). "\(M\)차 최솟값 절단". 결합은 \(\rho_0, \bar\lambda_2, \ldots, \bar\lambda_M\)의 \(M\)개 |
| 무차원 변수 | \(\tilde\rho = Z_kk^{2-d}\rho\), \(u(\tilde\rho) = k^{-d}U_k(\rho)\), \(\kappa = Z_kk^{2-d}\rho_0\), \(\lambda_n = Z_k^{-n}k^{n(d-2)-d}\bar\lambda_n = u^{(n)}\). 막대가 있으면 차원이 있는 결합 |
| 양자장론 책과의 사전 | \(V = \tfrac12m^2\phi^2 + \tfrac{\lambda}{24}\phi^4 + \tfrac{c}{720}\phi^6\)이면 \(\bar\lambda_1 = m^2\), \(\bar\lambda_2 = \lambda/3\), \(\bar\lambda_3 = c/15\). **지수 없는 \(\lambda\)는 양자장론 책의 결합, 지수 달린 \(\lambda_n\)은 \(\rho\)로 미분한 결합**입니다 |
| \(N = 1\)의 사격법 변수 | \(v(\tilde\phi) = u(\tilde\phi^2/2)\), \(\sigma \equiv v''(0) = u'(0) = \lambda_1\) |

**(라) 문턱 함수** — Berges-Tetradis-Wetterich의 정의를 따릅니다.

| 양 | 이 책 |
|---|---|
| 각도 인수 | \(v_d^{-1} = 2^{d+1}\pi^{d/2}\Gamma(d/2)\). \(v_3 = 1/(8\pi^2)\), \(v_4 = 1/(32\pi^2)\). \(\int_pf(p^2) = 2v_d\int_0^\infty dz\,z^{d/2-1}f(z)\) |
| 다른 이름의 같은 수 | \(K_d = \Omega_d/(2\pi)^d = 4v_d\)(양자장론 12장). \(C_d = 4v_d/d = 1/((4\pi)^{d/2}\Gamma(d/2 + 1))\)(양자장론 11장, 대학원 수리 21장). \(C_3 = 1/(6\pi^2)\), \(C_4 = 1/(32\pi^2)\) |
| 문턱 함수 | \(l_n^d(w; \eta) = \dfrac{n + \delta_{n0}}{4}\,v_d^{-1}\,k^{2n-d}\displaystyle\int_p\frac{Z_k^{-1}\partial_tR_k(p^2)}{\big(P_k(p^2) + wk^2\big)^{n+1}}\). \(\eta = 0\)이면 \(l_n^d(w)\)로 씁니다 |
| 점화식 | \(l_1^d = -\partial_wl_0^d\), \(l_{n+1}^d = -\tfrac1n\partial_wl_n^d\)(\(n \ge 1\)) |
| 리팀의 닫힌 꼴 | \(l_n^d(w; \eta) = \dfrac2d\,(n + \delta_{n0})\Big(1 - \dfrac{\eta}{d+2}\Big)\dfrac{1}{(1 + w)^{n+1}}\) |
| 보편 값 | \(l_n^{2n}(0) = 1\)(\(n \ge 1\), 모양 함수와 무관). \(d = 4\)의 1루프 \(\beta\)가 조절 함수에 기대지 않는 까닭 |
| Q-범함수와의 관계 | \(l_n^d(w) = \tfrac12(n + \delta_{n0})\,\Gamma(d/2)\,k^{2n-d}\,Q_{d/2}\big[\partial_tR_k/(P_k + wk^2)^{n+1}\big]\)(\(Z_k = 1\)). 대학원 수리 21장의 `def-q-functional` |
| 이상 차원용 | 리팀에서 \(m_{2,2}^d(0, w) = 1/(1 + w)^2\), \(m_{4,0}^d(w) = 1/(1 + w)^4\)(\(\eta\)에 기대지 않음). 일반 정의는 18장이 BTW를 따라 적습니다 |

**(마) 흐름의 방향, 안정성 행렬, 임계 지수** — 『점근적 안전성』과 맞춘 것입니다.

| 양 | 이 책 |
|---|---|
| \(\beta\) 함수 | \(\beta_i \equiv \partial_tg_i = k\,\partial_kg_i\). \(g_i\)는 **무차원** 결합. 양자장론 11장의 \(d\lambda/d\ln\mu\)와 같은 방향(\(\mu \leftrightarrow k\)) |
| 거칠게 보기 | 길이를 \(b > 1\)배로 다시 잴 때 \(k \to k/b\). \(\ell = \ln b = -t\). 통계역학 교재의 \(dg/d\ell\)은 \(-\beta\) |
| 안정성 행렬 | \(B_{ij} = \partial\beta_i/\partial g_j\big|_{g_*}\)(양자장론 11장의 `eq-stability-matrix`와 같음) |
| **임계 지수** | \(\theta_a = -(B\text{의 고윳값})\). \(g_i - g_{*i} = \sum_ac_a(v_a)_i(k/k_0)^{-\theta_a}\) |
| 관련·무관 | \(\operatorname{Re}\theta_a > 0\)이면 **관련**(적외로 갈수록 고정점에서 멀어짐, 자외로 가면 고정점에 끌려감). \(< 0\)이면 무관. \(= 0\)이면 한계 |
| 앞 책과의 사전 | 양자장론 11·12장의 \(\omega_a\)(\(B\)의 고윳값) \(= -\theta_a\). 통계역학 교재의 \(y_a\)(블록 스핀에서 \(g_a' = b^{y_a}g_a\)) \(= \theta_a\) |
| 가우스 고정점 | 연산자 \(\rho^n\)의 결합은 \(\theta = d - n(d - 2)\). \(d = 3\)에서 \(2, 1, 0, -1, \ldots\) |
| 윌슨-피셔 고정점 | 관련 방향 하나. \(\nu = 1/\theta_1\), 첫 보정 지수 \(\omega = -\theta_2 > 0\), \(\omega_2 = -\theta_3\). **지수 \(\omega\)는 이 뜻으로만 쓰고 양자장론 책의 \(\omega_a\)는 쓰지 않습니다** |
| 복소 지수 | \(\theta = \theta' \pm i\theta''\)(『점근적 안전성』 10장). 이 책에서는 3차 최솟값 절단에서 한 번 나옵니다(표 P) |

**(바) 초대각합의 부호** — 대학원 수리 20장의 `def-supertrace`와 같습니다.

| 장 | 흐름 방정식의 몫 |
|---|---|
| 실수 스칼라 | \(+\tfrac12\operatorname{Tr}\big[(\Gamma^{(2)} + R)^{-1}\partial_tR\big]\) |
| 복소 스칼라 | \(+\operatorname{Tr}[\cdots]\) |
| 디랙 페르미온(\(\psi\), \(\bar\psi\) 한 벌) | \(-\operatorname{Tr}[\cdots]\). 대각합에는 스피너 지수(\(d_\gamma\))와 맛깔(\(N_f\))이 들어갑니다 |
| 파데예프-포포프 유령(\(c\), \(\bar c\)) | \(-\operatorname{Tr}[\cdots]\) |
| 게이지장 \(A^a_\mu\) | \(+\tfrac12\operatorname{Tr}[\cdots]\). 대각합에는 로런츠 지수와 색 지수 |

**(사) 페르미온과 유카와 계(21장)** — 양자장론 19장의 유클리드 디랙 작용을 따릅니다.

| 양 | 이 책 |
|---|---|
| 절단 | \(\Gamma_k = \int_x\big[\tfrac12Z_\sigma(\partial_\mu\sigma)^2 + U_k(\rho) + \bar\psi(Z_\psi\gamma_{\mathrm E}^\mu\partial_\mu + \bar h\,\sigma)\psi\big]\), \(\rho = \tfrac12\sigma^2\). 맛깔 \(N_f\), 스피너 \(d_\gamma\) 성분(\(d = 3\)에서 가약 표현 \(d_\gamma = 4\)) |
| 무차원 결합 | \(h^2 = Z_\sigma^{-1}Z_\psi^{-2}k^{d-4}\bar h^2\). 배경에서 페르미온의 질량 제곱은 \(2h^2\tilde\rho\) |
| 이상 차원 | \(\eta_\sigma = -\partial_t\ln Z_\sigma\), \(\eta_\psi = -\partial_t\ln Z_\psi\) |
| 조절 함수 | 보손 \(R_k = Z_\sigma k^2r(y)\), 페르미온 \(R_k^\psi = Z_\psi\,i{\mathrlap{/}p}\,r_\psi(y)\), \((1 + r_\psi)^2 = 1 + r/y\). 리팀: \(r_\psi = (1/\sqrt y - 1)\Theta(1 - y)\) |
| 문헌과의 사전 | Braun-Gies-Scherer는 보손 부분 전체에 \(N_f\)를 곱합니다. \(h^2_{\mathrm{BGS}} = N_fh^2\), \(\lambda_{2n}^{\mathrm{BGS}}\)의 \(\rho^n\) 계수는 \(N_f^{\,n-1}\)배. 질량 항의 계수(\(\lambda_1\))와 두 이상 차원, 임계 지수는 같습니다 |

**(아) 게이지 이론(22장)** — 양자장론 15~17·19장을 따릅니다.

| 양 | 이 책 |
|---|---|
| 공변 미분 | \(D_\mu = \partial_\mu - igA^a_\mu T^a\), \(\operatorname{tr}(T^aT^b) = \tfrac12\delta^{ab}\), \(C_A = N\) |
| 유클리드 작용 | \(\tfrac14F^a_{\mu\nu}F^a_{\mu\nu} + \tfrac{1}{2\xi}(\bar D_\mu a_\mu)^2 + \text{유령}\). 네 항 모두 \(+\) |
| 배경장 절단 | \(\Gamma_k[\bar A] = \tfrac{Z_k}{4}\int_x\bar F^a_{\mu\nu}\bar F^a_{\mu\nu}\)(맨 결합 \(\bar g\)가 \(\bar F\) 안에), \(g^2 = \bar g^2/Z_k\), \(\eta_A = -\partial_t\ln Z_k\), \(\partial_tg^2 = \eta_Ag^2\) |
| 부호의 함정 | 양자장론 17장의 \(Z_{\bar A}\)(반대항)와 이 책의 \(Z_k\)는 반대로 움직입니다(양자장론 GUIDE 11-1절 17장). \(\beta\)는 같습니다 |

### 5-2. 단위

- \(\hbar = 1\), \(k_{\mathrm B} = 1\). 온도는 에너지의 단위입니다. 1장이 한 번 밝히고, 숫자 예제에서 켈빈으로 옮길 때만 \(k_{\mathrm B} = 1.380649\times10^{-23}\) J/K(정의 값)를 씁니다.
- 격자 간격 \(a\). 격자 모형의 길이는 \(a\)의 단위, 에너지는 결합 \(\mathcal J\)의 단위로 적습니다(\(T_c = 2.269\,\mathcal J\)).
- 2부부터는 무차원 결합이 기본입니다. 차원이 있는 양에는 막대(\(\bar\lambda_n\), \(\bar h\), \(\bar g\))를 씌우거나 \(U_k\), \(\rho\)처럼 대문자·물결 없는 글자를 씁니다.

### 5-3. 통계역학의 글자 (1부)

| 양 | 글자 | 비고 |
|---|---|---|
| 온도, 역온도 | \(T\). 역온도 글자는 쓰지 않고 \(1/T\) | \(\beta\)는 임계 지수와 \(\beta\) 함수에만(5-4절) |
| 분배 함수 | \(\mathcal Z = \sum_{\text{배위}}e^{-E/T}\) | 양자장론 19·20장과 같음 |
| 에너지 | 배위의 에너지 \(E[s]\), 평균 \(\langle E\rangle\) | 해밀토니안 글자 \(H\)는 양자 계에만 |
| 자유 에너지 | \(F = -T\ln\mathcal Z\), 자리 하나당 \(f = F/N_{\mathrm s}\) | 헬름홀츠. 깁스 쪽은 \(G(T, M)\) |
| 엔트로피, 부피 | \(\mathcal S\), \(\mathcal V\) | \(S\)는 작용, \(V\)는 퍼텐셜 |
| 자리의 수, 격자의 변 | \(N_{\mathrm s} = L^d\) | \(N\)은 O(N)의 성분 수 |
| 스핀, 결합 | \(s_x = \pm1\), \(E = -\mathcal J\sum_{\langle xy\rangle}s_xs_y - h\sum_xs_x\), \(K = \mathcal J/T\) | 양자장론 19장의 `def-ising-model` |
| 이웃의 수 | \(z_{\mathrm c}\)(초입방 격자에서 \(2d\)) | \(z\)는 동역학 지수와 열핵의 변수 |
| 바깥 장 | \(h\)(에너지 단위) | 유카와 결합은 항상 \(h^2\), \(\bar h\)로 나오고 21장에서만 |
| 자기화(자리당) | \(M = \langle s_x\rangle\) | 장론에서는 \(\phi\). \(m\)은 질량 |
| 환산 온도 | \(\tau = (T - T_c)/T_c\) | **\(t\)는 흐름 시간**이므로 쓰지 않습니다 |
| 비열, 감수율 | \(C = \partial\langle E\rangle/\partial T\), \(\chi = \partial M/\partial h\) | |
| 상관 함수, 상관 길이 | \(G(r) = \langle s_xs_{x+r}\rangle - M^2\), \(\xi\) | 장론에서 \(\xi = 1/m\) |
| 임계 지수 | \(C \sim \lvert\tau\rvert^{-\alpha}\), \(M \sim (-\tau)^{\beta}\), \(\chi \sim \lvert\tau\rvert^{-\gamma}\), \(M \sim h^{1/\delta}\)(\(\tau = 0\)), \(\xi \sim \lvert\tau\rvert^{-\nu}\), \(G(r) \sim r^{-(d-2+\eta)}\)(\(\tau = 0\)) | \(\sim\)에는 방향(\(\tau \to 0\))을 적습니다 |
| 스케일링 관계 | \(\gamma = \nu(2 - \eta)\), \(\beta = \tfrac12\nu(d - 2 + \eta)\), \(\alpha = 2 - d\nu\), \(\delta = (d + 2 - \eta)/(d - 2 + \eta)\) | 독립인 지수는 둘(\(\nu\), \(\eta\)) |
| RG 고윳값 | \(y_a\)(6장에서 정의) \(= \theta_a\). \(y_\tau = 1/\nu\), \(y_h = (d + 2 - \eta)/2\) | 6장 뒤로는 \(\theta_a\) |
| 눈금 차원 | \(\Delta_\sigma = (d - 2 + \eta)/2\), \(\Delta_\varepsilon = d - 1/\nu\) | 부트스트랩 문헌의 값을 옮길 때. 이 \(\varepsilon\)은 에너지 연산자의 이름 |
| 장론의 매개변수 | \(m^2\)(\(\propto \tau\), 음수도 됨), \(\lambda\) | 통계역학 교재의 \(r\), \(u\)는 쓰지 않고 한 번 병기만 |
| 차원 전개 | \(\varepsilon = 4 - d\). \(2 + \varepsilon\) 전개에서는 \(\varepsilon_2 = d - 2\) | 양자장론 책과 같음 |

### 5-4. 겹치는 글자

| 글자 | 뜻 1 | 뜻 2 | 가리는 법 |
|---|---|---|---|
| \(\beta\) | \(\beta\) 함수 | 자기화의 임계 지수 | 함수는 항상 아래 첨자(\(\beta_\lambda\), \(\beta_i\)), 지수는 "지수 \(\beta\)"라고 말로. 역온도로는 쓰지 않음 |
| \(\eta\) | 이상 차원 | — | 통계역학의 \(\eta\)와 \(-\partial_t\ln Z_k\)의 고정점 값은 같은 양입니다(18장이 보임). 빠르기나 계량으로 쓰지 않음 |
| \(\nu\), \(\omega\) | 임계 지수 | 진동수 | 진동수는 이 책에 거의 없음. 양자역학의 장난감을 인용할 때만 \(\omega_k\) |
| \(\lambda\) | 양자장론 책의 \(\varphi^4\) 결합 | \(\rho\) 미분 결합 \(\lambda_n\), 전달 행렬의 고윳값 | 5-1 (다). 전달 행렬의 고윳값은 \(\Lambda_\pm\)가 아니라 \(\mu_\pm\) |
| \(\kappa\) | 퍼텐셜의 최솟값(무차원) | 양자역학 20장의 \(\varphi^6\) 결합 \(\kappa_k\) | 앞 책의 \(\kappa_k\)는 인용할 때 \(\bar\lambda_3 = \kappa_k/15\)로 옮김 |
| \(\rho\) | \(\tfrac12\phi_a\phi_a\) | 밀도 | 밀도는 8장에서만, 그때는 \(n\) |
| \(Z\) | 파동함수 재규격화 \(Z_k\) | 생성 범함수 \(Z_k[J]\), 분배 함수 | 5-1 (나). 분배 함수는 \(\mathcal Z\) |
| \(k\) | 적외 눈금 | 운동량 | 고리 운동량은 \(q\), 바깥 운동량은 \(p\) |
| \(t\) | 흐름 시간 | 시간, 환산 온도 | 환산 온도는 \(\tau\). 실시간은 8장에서만 \(t_{\mathrm r}\) |
| \(\Lambda\) | 자외 자르기(흐름의 출발 눈금) | — | |
| \(d\) | 유클리드 차원 | — | 양자 계의 공간 차원은 \(d - 1\)이라고 말로 |
| \(N\) | O(N)의 성분 수 | 자리의 수, 색의 수 | 자리의 수는 \(N_{\mathrm s}\). SU(N)의 \(N\)은 22장에서만, 그 장에는 O(N)이 없음 |
| \(M\) | 자기화 | 절단의 차수 | 절단의 차수는 2부부터. 한 절에 함께 나오지 않음 |
| \(h\) | 바깥 장 | 유카와 결합 | 5-3절 |
| \(u\) | 무차원 퍼텐셜 \(u(\tilde\rho)\) | 통계역학 교재의 \(\varphi^4\) 결합 | 뒤의 뜻으로 쓰지 않음 |
| \(G\) | 전파 함수 \(G_k\), 상관 함수 | 깁스 자유 에너지, 뉴턴 상수 | 깁스 쪽은 1장에서만 \(G(T, M)\). 뉴턴 상수는 콜아웃에서 \(G_{\mathrm N}\) |
| \(\theta\) | 임계 지수 | 계단 함수 | 계단 함수는 \(\Theta\) |
| \(\Delta\) | 눈금 차원 | 라플라스형 연산자, 조절 항 \(\Delta S_k\) | 아래 첨자와 인수로 |
| \(b\) | 블록의 눈금 인자 | — | |

### 5-5. 문헌의 관례를 옮기는 법

문헌의 식을 본문에 옮길 때는 그 글을 직접 열어 확인하고, 아래 표대로 옮긴 뒤 **성분이나 숫자로 확인**합니다. 표의 "문헌" 칸은 기획 때 원문 TeX에서 확인한 것입니다.

| 문헌 | 그쪽 관례 | 이 책으로 옮기는 법 |
|---|---|---|
| BTW(hep-ph/0005122) | \(\rho = \tfrac12\phi_a\phi_a\), \(u = \tfrac12\lambda(\tilde\rho - \kappa)^2\), \(\eta = -\partial_t\ln Z_k\), \(v_d\), \(l_n^d\). \(t = \ln(k/\Lambda)\) | 그대로. \(\lambda_{\mathrm{BTW}} = \lambda_2\) |
| Litim(hep-th/0203006) | \(u(\rho) = \sum\lambda_n\rho^n/n!\)에 \(C_d\)를 흡수하지 않음. 안정성 행렬 \(M_{ij} = \partial\beta_i/\partial\lambda_j\), \(\nu = -1/\omega_0\) | \(\theta_1 = -\omega_0\). 보정 지수 \(\omega\)는 같은 뜻 |
| Gies(hep-ph/0611146) | \(t = \ln(k/\Lambda)\), 유클리드, \(\eta = -\partial_t\ln Z_k\) | 그대로. 게이지 결합의 \(\hat g^2 = g^2/(4\pi)^2\) 표기에 주의 |
| Delamotte(cond-mat/0702365) | 식마다 \(\partial_t\)와 \(k\,\partial_k\), 퍼텐셜의 규격화를 확인 | 성분으로 확인 |
| De Polsi 외(2001.07525), Balog 외(1907.01829) | 조절 함수에 진폭 \(\alpha\): \(W = \alpha Zk^2y/(e^y - 1)\), \(\Theta^n = \alpha Zk^2(1 - y)^n\theta(1 - y)\), \(E = \alpha Zk^2e^{-y}\) | 이 책의 지수형은 \(W\)(\(\alpha = 1\)), 리팀은 \(\Theta^1\)(\(\alpha = 1\)) |
| Braun-Gies-Scherer(1011.1456) | 보손 부분에 \(N_f\), 작용에 \(i\)가 든 \(\bar\psi(i{\mathrlap{/}\partial} + i\bar h\sigma)\psi\) | 5-1 (사) |
| 통계역학 교재 | \(\beta = 1/T\), 환산 온도 \(t\), \(r\)·\(u\), \(dg/d\ell\), \(y_a\) | 5-3절과 5-1 (마). \(dg/d\ell = -\beta_g\) |
| 부트스트랩 문헌 | \(\Delta_\sigma\), \(\Delta_\varepsilon\)(O(N)은 \(\Delta_\phi\), \(\Delta_s\)) | \(\eta = 2\Delta_\sigma - (d - 2)\), \(\nu = 1/(d - \Delta_\varepsilon)\) |
| 점근적 안전성 문헌 | \(\theta = -\operatorname{eig}(\partial\beta/\partial g)\), 관련이면 \(\operatorname{Re}\theta > 0\) | 그대로 |

같은 양의 값이 문헌마다 다른 이유는 대개 셋입니다: (1) \(\lambda\)의 규격화(\(\lambda_2 = \lambda/3\)), (2) \(v_d\)나 \(C_d\)를 결합에 흡수했는지, (3) 조절 함수. **고정점의 좌표는 이 셋에 모두 기대고, 임계 지수는 (1)·(2)에 기대지 않습니다.** 문헌의 고정점 좌표와 견줄 때는 이 셋을 밝힙니다.

### 5-6. 용어

양자장론 GUIDE 5-9절의 표를 그대로 잇습니다(장, 꼭짓점, 고리와 1루프, 도형, 전파 함수, 자르기, 눈금, 이상 차원, 고정점, 관련·한계·무관, 유령, 배경장 방법). 이 책이 더하는 용어입니다. 처음 나오는 자리에서 `<span class="term">한국어</span> <span class="en">(English)</span>`로 병기합니다.

| 한국어 | 영어 | 비고 |
|---|---|---|
| 미시 상태, 거시 상태 | microstate, macrostate | |
| 정준 앙상블 | canonical ensemble | "모둠"으로 풀어 쓰지 않음 |
| 분배 함수, 자유 에너지 | partition function, free energy | 양자역학 18장과 같음 |
| 비열, 감수율, 자기화 | specific heat, susceptibility, magnetization | |
| 질서 변수 | order parameter | |
| 상전이, 연속 상전이, 1차 상전이 | phase transition, continuous, first-order | "2차 상전이"는 병기만 |
| 임계점, 임계 지수, 임계면 | critical point, critical exponent, critical surface | |
| 상관 함수, 상관 길이 | correlation function, correlation length | 양자장론 19장과 같음 |
| 보편성, 보편성 부류 | universality, universality class | |
| 스케일링 가설, 스케일링 관계 | scaling hypothesis, scaling relation | "눈금"은 scale, "스케일링"은 scaling law의 이름으로만 |
| 유한 크기 스케일링 | finite-size scaling | |
| 평균장 근사 | mean-field approximation | |
| 상위·하위 임계 차원 | upper, lower critical dimension | |
| 전달 행렬 | transfer matrix | 양자역학 18장과 같음 |
| 블록 스핀, 솎아 내기, 거칠게 보기 | block spin, decimation, coarse-graining | |
| 이론 공간 | theory space | |
| 안정성 행렬 | stability matrix | 양자장론 11장과 같음 |
| 조절 함수, 조절 항, 모양 함수 | regulator, regulator term, shape function | **"조절자"라 쓰지 않음**. "리팀 조절 함수", "지수형 조절 함수" |
| 평균 유효 작용 | effective average action | |
| 흐름 방정식, 흐름 시간 | flow equation, RG time | 방정식의 이름은 **"Wetterich 방정식"**(앞 책 17곳의 표기). 사람은 베테리히 (Wetterich) |
| 절단, \(M\)차 절단 | truncation | 자외 "자르기"(cutoff)와 가림. 동사는 "자른다" |
| 투영 | projection | |
| 문턱 함수 | threshold function | |
| 국소 퍼텐셜 근사 | local potential approximation | 두 번째부터 LPA, LPA′ |
| 미분 전개, 꼭짓점 전개 | derivative expansion, vertex expansion | |
| 파동함수 재규격화 | wave-function renormalization | \(Z_k\) |
| 고정 함수 | fixed function | 고정점의 퍼텐셜 \(u_*(\tilde\rho)\) |
| 고유 섭동 | eigenperturbation | |
| 사격법 | shooting method | |
| 가짜 고정점 | spurious fixed point | |
| 최소 민감도 원리 | principle of minimal sensitivity | |
| 반지름 모드, 골드스톤 모드 | radial mode, Goldstone mode | 대학원 수리 18장과 같음 |
| 허버드-스트라토노비치 변환, 부분 보손화 | Hubbard-Stratonovich transformation, partial bosonization | |
| 배경장 근사 | background-field approximation | |
| 분리 와드 항등식 | split Ward identity | |
| 수정된 슬라브노프-테일러 항등식 | modified Slavnov-Taylor identity | |
| 폼팩터 | form factor | 가목차와 『점근적 안전성』의 표기 |

- 사람 이름은 한글로 적고 처음 한 번 원어를 병기합니다: 이징 (Ising), 온사거 (Onsager), 파이얼스 (Peierls), 긴즈부르크 (Ginzburg), 위덤 (Widom), 카다노프 (Kadanoff), 미그달 (Migdal), 피셔 (Fisher), 폴친스키 (Polchinski), 베테리히 (Wetterich), 리팀 (Litim), 모리스 (Morris), 머민 (Mermin), 바그너 (Wagner), 코스털리츠 (Kosterlitz), 사울레스 (Thouless), 허버드 (Hubbard), 스트라토노비치 (Stratonovich), 그로스 (Gross), 네뷰 (Neveu), 라이터 (Reuter). 앞 책에 나온 이름(윌슨, 란다우, 골드스톤, 와인버그, 슬라브노프, 테일러)은 그 표기를 따릅니다.
- "필드", "다이어그램", "정점", "버텍스", "메커니즘", "전파 인자", "조절자", "컷오프 함수", "레귤레이터"는 쓰지 않습니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

앞 책의 "다음에 쓰이는 곳" 콜아웃(`data-later="frg"`) 47곳이 이 책의 장을 예고합니다. 집필자는 `grep -rn 'data-later="frg"' books`로 **자기 장 번호가 적힌 콜아웃을 모두 열어** 그 약속(무엇을 보인다, 어떤 식을 쓴다)을 지킵니다. 장별 목록입니다(괄호 안은 넘긴 장).

| 받는 장 | 넘긴 곳 |
|---|---|
| 01 | `cm-grad` 6·11(위상 공간의 부피, 분포), `em-grad` 4(랑주뱅 식과 볼츠만 인자), `qm-grad` 1·15·18(밀도 연산자, 양자 통계, 분배 함수), `qft` 20 |
| 02 | `qm-grad` 18(전달 행렬로 이징 사슬) |
| 03 | `qm-grad` 11·16(변분법과 평균장) |
| 04 | `em-grad` 7·10(응답 함수, 임계 단백광), `qft` 20 |
| 05 | `qm-grad` 4·18·19, `qft` 19(통계역학 사전) |
| 06 | `em-grad` 15·16(차원을 뺀 결합과 흐름), `math-phys-grad` 19, `qft` 1·12, `cm-grad` 11(고정점의 선형화. 장 번호 없이 예고) |
| 07 | `math-phys-grad` 14(점근급수와 \(\varepsilon = 1\)), `qm-grad` 10, `qft` 11·12 |
| 09 | `qft` 12 |
| 10 | `math-phys-grad` 18·21, `qm-grad` 19·20, `qft` 5·7·19 |
| 11 | `math-phys-grad` 18·19·20, `qm-grad` 20, `qft` 5·7·9·19 |
| 12 | `math-phys-grad` 21(조절 함수의 조건과 문턱 함수의 관례), `qm-grad` 20, `qft` 9 |
| 13 | `math-phys-grad` 21(대각합 단계) |
| 15 | `math-phys-grad` 3·18·19·21, `qm-grad` 20, `qft` 1·7·10·12·20 |
| 16 | `math-phys-grad` 18, `qft` 12 |
| 15~17 | `qm-grad` 20, `qft` 1·7 |
| 18 | `qm-grad` 20(LPA′), `qft` 10·11(이상 차원) |
| 19 | `qft` 5·7(꼭짓점 전개) |
| 20 | `math-phys-grad` 14(다시 더하기), `qm-grad` 10·20, `qft` 11 |
| 21 | `math-phys-grad` 4·5·20, `qm-grad` 15·16, `qft` 2·8·19 |
| 22 | `math-phys-grad` 4·9·20, `qm-grad` 9, `qft` 8·13·15·16·17 |

### 6-2. 앞 책과 나누는 법

- 0-1절의 "이미 있습니다" 목록을 되풀이하지 않습니다. 같은 계산이 필요하면 결과를 `box math`로 적고 링크한 뒤 **더 나아간 것**(다른 차원, O(N), 높은 차수, 다른 조절 함수)만 계산합니다.
- 양자장론 11·12장의 \(\varepsilon\) 전개와 이 책 7장: 양자장론 책은 \(\overline{\mathrm{MS}}\)와 운동량 껍질로 \(\beta\)와 고정점을 얻었습니다. 7장은 그 결과를 통계역학의 지수로 읽고, 고정점의 위치가 방법마다 다름(\(\tilde m_*^2\)이 \(0\), \(-\varepsilon/6\), \(-\varepsilon/12\))과 지수는 같음을 6장의 말로 설명하고, \(\varepsilon^2\), 큰 \(N\), \(2 + \varepsilon\)으로 넓힙니다.
- 양자역학 20장과 이 책 10·11·15장: 양자역학 책은 \(d = 1\)의 한 성분에서 모든 것을 했습니다. 이 책은 \(d\)차원의 장, O(N), 무차원 변수와 고정점이 새로 나오는 것입니다. \(d = 1\)로 가져가면 양자역학 20장의 식이 되는지를 검산으로 씁니다.
- 대학원 수리 21장과 이 책 12장: Q-범함수의 보편 값과 리팀의 대각합은 인용하고, 12장은 문턱 함수 \(l_n^d\)와 그 성질, 다른 조절 함수의 값, 최적화를 더합니다.
- 양자장론 16·17장과 이 책 22장: BRST, 슬라브노프-테일러 항등식, 배경장 방법, \(a_2\) 계수는 인용합니다. 22장은 조절 항이 들어왔을 때 달라지는 것만 씁니다.

### 6-3. 뒤 책이 가져가는 것

『점근적 안전성』이 링크로 가져갈 `id`입니다. 8절의 장별 정보에서 **굵게** 적었습니다. 이름을 바꾸지 않고 반드시 만듭니다. 그 책의 장 번호는 `data/books.js`의 가목차입니다.

| 이 책 | `id` | 그 책의 장 |
|---|---|---|
| 06 | `def-rg-transformation` `def-rg-fixed-point-general` `def-stability-matrix-general` `def-critical-exponent-theta` `def-relevant-irrelevant-direction` `def-critical-surface` `thm-exponents-from-eigenvalues` | 5, 10, 11 |
| 07 | `thm-large-n-exponents` `eq-nonlinear-sigma-beta` | 5, 6 |
| 10 | `def-regulator-term` `def-effective-average-action` `thm-average-action-limits` | 7 |
| 11 | `thm-wetterich-equation` `eq-wetterich-equation` `def-theory-space` `def-truncation` | 7, 9 |
| 12 | `def-threshold-function` `eq-threshold-litim` `eq-threshold-q-functional` `thm-threshold-universal-values` `def-optimized-regulator` | 7, 9, 10 |
| 13 | `def-seven-steps` | 8, 9, 21 |
| 14 | `def-verification-checklist` | 21 |
| 15 | `thm-lpa-flow` `eq-lpa-dimensionless` | 11, 12 |
| 16 | `calc-minimum-truncation-fixed-point` `def-spurious-fixed-point` | 10, 11 |
| 17 | `calc-shooting-fixed-function` `code-fixed-function-shooting` `code-potential-flow-grid` | 12 |
| 18 | `def-anomalous-dimension-flow` `thm-lpa-prime-flow` | 9, 14 |
| 19 | `def-vertex-expansion` `def-form-factor` | 13, 17 |
| 20 | `def-principle-of-minimal-sensitivity` `def-truncation-error-estimate` | 10, 19 |
| 21 | `thm-supertrace-sign-rule` `thm-yukawa-flow` | 14, 15 |
| 22 | `thm-modified-slavnov-taylor-flow` `def-background-average-action` `def-background-field-approximation` `thm-split-ward-identity` `thm-yang-mills-flow-one-loop` | 7, 17 |

### 6-4. 링크를 걸 때

양자장론 GUIDE 6-4절과 같습니다. 이 책 안에서는 이미 쓰인 장은 실제 `id`로, **아직 쓰이지 않은 장과 같은 묶음의 장은 8절의 계획 `id`로 번호 없이** 링크합니다. 앞 책은 0-1절의 `id`로 이름을 써서 링크합니다. 뒤 책(`asymptotic-safety`)은 본문이 없으므로 링크하지 않고 장 번호와 제목만 적습니다.

## 7. 실험

이 책의 장은 실험(`assets/sims/`) 없이 완결됩니다. 집필자는 자리만 `<!-- sim: 이름 -->`으로 표시하고, 만들지는 않습니다. 후보는 셋입니다: `ising-metropolis`(2·8장, 온도를 바꾸며 보는 스핀 배위), `rg-flow-diagram`(6·16장, \((\kappa, \lambda)\) 평면의 흐름과 임계 조율), `potential-flow`(15·17장, \(k\)를 내리며 보는 \(U_k\)). 만들 때는 `docs/SIM-PITFALLS.md`를 먼저 읽고 CLAUDE.md 4-5절의 단계(opus/high)를 씁니다.

## 8. 장별 정보

- 장마다 **절**(제목과 순서를 그대로 따릅니다), **미리 정한 `id`**(이름을 바꾸지 않고 모두 만듭니다. **굵은 것**은 뒤 책이 가져갑니다), 손 계산과 코드의 내용과 **기대 값**, 함정을 적었습니다. 미리 정한 것 밖의 `id`는 집필자가 양자장론 GUIDE 4-4절의 규칙으로 짓습니다.
- 값의 표시: **★** 기획 때 서로 다른 두 방법으로 계산해 맞은 값, **☆** 한 방법으로 계산했거나 손으로 확인한 값, **문헌** 원문에서 읽은 값(계산하지 않음), **확인 필요** 기억이거나 미확인. 집필자는 모든 값을 다시 계산하고, 다르면 **본문을 맞추지 말고 보고**합니다(9절).
- 같은 묶음의 장은 서로의 파일을 보지 않고 씁니다. 서로 기대는 값은 아래 표와 5절에서 가져옵니다.

### 꿰는 예

| 이름 | 무엇 | 나오는 장 |
|---|---|---|
| **I** | 이징 모형: 1차원 사슬(전달 행렬), 2차원 정사각 격자(정확한 값, 띠 격자) | 1~8 |
| **W** | \(d = 3\)의 O(N) 윌슨-피셔 고정점. 기본은 \(N = 1\), 리팀 조절 함수. \(\nu\)가 평균장 \(0.5\) → \(\varepsilon\) 1차 \(0.6\) → 다항식 절단 → LPA \(0.6496\) → LPA′ \(0.6272\) → 미분 전개(문헌) \(0.6300\) → 부트스트랩 \(0.62997\)로 가는 사다리 | 3, 4, 6, 7, 13~20 |
| **T** | 장난감: 0차원 \(\tfrac12m^2\varphi^2 + \tfrac{\lambda}{24}\varphi^4\)(대학원 수리 18장)과 0+1차원 \(\tfrac12x^2 + gx^4\)(양자역학 20장). 정확한 답이 있는 점검용 | 9~11, 13, 14, 17, 19 |
| **G** | \(d = 3\) 그로스-네뷰-유카와, \(N_f = 2\)(4성분) | 21 |
| **Y** | SU(N) 양-밀스의 배경장 흐름과 \(\tfrac{11}{3}\) | 12, 22 |

### 표 I. 이징 모형과 1부의 값

| 양 | 값 | 표시 |
|---|---|---|
| 사슬의 전달 행렬 고윳값 | \(\mu_\pm = 2\cosh K,\ 2\sinh K\). \(K = 1\): \(3.0862\), \(2.3504\) | ★ |
| 사슬의 상관 길이 | \(\xi/a = 1/\ln\coth K\). \(K = 1\): \(3.6719\), \(K = 2\): \(27.296\) | ★ |
| 사슬의 솎아 내기(\(b = 2\)) | \(\tanh K' = \tanh^2K\), 곧 \(K' = \tfrac12\ln\cosh2K\). \(\xi(K') = \xi(K)/2\)가 정확히 성립 | ★ |
| 2차원 임계점 | \(\sinh2K_c = 1\), \(K_c = \tfrac12\ln(1 + \sqrt2) = 0.440687\), \(T_c = 2.269185\,\mathcal J\) | ☆ |
| 2차원의 자발 자기화(인용) | \(M = (1 - \sinh^{-4}2K)^{1/8}\). \(T = 2\mathcal J\): \(0.911319\) | ☆ (공식은 C 수준) |
| 2차원의 정확한 지수 | \(\alpha = 0\)(로그), \(\beta = \tfrac18\), \(\gamma = \tfrac74\), \(\delta = 15\), \(\nu = 1\), \(\eta = \tfrac14\). 스케일링 관계 넷을 만족 | ☆ |
| 평균장 | \(T_c = z_{\mathrm c}\mathcal J\), \(M = \tanh(z_{\mathrm c}KM)\). \(T/T_c = 0.99\): \(M = 0.172511\)(어림 \(\sqrt{3(1 - T/T_c)} = 0.173205\)). 지수 \(\alpha = 0\), \(\beta = \tfrac12\), \(\gamma = 1\), \(\delta = 3\), \(\nu = \tfrac12\), \(\eta = 0\) | ★ |
| 상자성체(1장) | \(h/T = 0.5\): \(M = \tanh0.5 = 0.462117\), \(T\chi = 0.786448\). 두 준위 계의 비열 최댓값 \(0.439229\)(\(T = 0.416778\,\Delta\)) | ☆ |
| 띠 격자의 유한 크기 스케일링(폭 \(L\), 주기 경계) | \(\xi_L/L = \xi_{L'}/L'\)의 교점: \((4,6)\) \(K^* = 0.437101\), \(y_\tau = 1.0308\). \((6,8)\) \(0.439570\), \(1.0136\). \((8,10)\) \(0.440201\), \(1.0077\). 정확한 값 \(0.440687\), \(1\) | ☆ |
| 미그달-카다노프(\(d = 2\), \(b = 2\)) | \(K' = \tfrac12\ln\cosh4K\). \(K^* = 0.304689\), \(dK'/dK = 1.678574\), \(\theta_1 = 0.747236\), \(\nu = 1.338266\) | ☆ |
| 삼각 격자 블록 스핀(1차 누적 전개) | \(K' = 2K\big[(e^{3K} + e^{-K})/(e^{3K} + 3e^{-K})\big]^2\). \(K^* = 0.335614\), \(\theta_1 = 0.882203\). 정확한 값 \(K_c = \tfrac14\ln3 = 0.274653\), \(\theta_1 = 1\) | ☆ (점화식은 집필자가 유도해 확인) |
| 3차원 이징(부트스트랩에서) | \(\nu = 0.62997097(12)\), \(\eta = 0.036297612(48)\)에서 \(\gamma = 1.2370755\), \(\beta = 0.326419\), \(\alpha = 0.110087\), \(\delta = 4.789843\) | ☆ (표 L의 값으로 계산) |

### 표 E. ε 전개와 큰 N

| 양 | 값 | 표시 |
|---|---|---|
| 고정점(\(\overline{\mathrm{MS}}\)) | \(\lambda_* = 48\pi^2\varepsilon/(N + 8)\), 곧 \(\lambda_{2*} = 16\pi^2\varepsilon/(N + 8)\) | ★ (양자장론 11장) |
| 지수 | \(1/\nu = 2 - \tfrac{N+2}{N+8}\varepsilon\), \(\omega = \varepsilon\), \(\eta = \tfrac{N+2}{2(N+8)^2}\varepsilon^2\) | ★ |
| \(N = 1\), \(\varepsilon = 1\) | \(\nu = 0.6\)(\(1/\nu\)를 자름) 또는 \(0.5833\)(\(\nu\)를 자름). 2차: \(1/\nu = 2 - \tfrac13 - \tfrac{19}{162}\)에서 \(0.6454\), \(\nu = \tfrac12 + \tfrac1{12} + \tfrac7{162}\)에서 \(0.6265\). \(\eta = \tfrac1{54} = 0.0185\) | ★ |
| 고정점의 질량 항(1차) | \(\overline{\mathrm{MS}}\) \(0\), 운동량 껍질 \(\tilde m_*^2 = -\varepsilon/6\), LPA(리팀) \(\lambda_{1*} = -\tfrac{N+2}{4(N+8)}\varepsilon\)(\(N = 1\): \(-\varepsilon/12\)) | ★ |
| LPA(리팀)의 \(\varepsilon \to 0\) 극한(수치) | \(\varepsilon = 0.001\), \(N = 1\): \(\lambda_{2*}/(16\pi^2\varepsilon) = 0.11103\), \((2 - \theta_1)/\varepsilon = 0.33350\), \(\omega/\varepsilon = 0.9990\) | ★ |
| 큰 \(N\) | \(\nu = 1/(d - 2)\), \(\eta = 0\), \(\theta_n = d - 2n\). \(d = 3\): \(\nu = 1\), \(\omega = 1\), \(\omega_2 = 3\) | ☆ (Litim의 표와 같음) |
| \(2 + \varepsilon\)(비선형 시그마 모형) | 자외 고정점 \(T_* \propto \varepsilon_2/(N - 2)\), \(\nu = 1/\varepsilon_2\) | 확인 필요(7장이 유도) |

### 표 P. 다항식 절단 (\(d = 3\), 리팀, LPA)

원점 절단의 \(M = 2\)는 일반 \(N\), \(d\)에서 \(\beta_1 = -2\lambda_1 - C_d(N + 2)\lambda_2/(1 + \lambda_1)^2\), \(\beta_2 = (d - 4)\lambda_2 + 2C_d(N + 8)\lambda_2^2/(1 + \lambda_1)^3\)입니다. \(d = 3\)의 고정점은 \(\lambda_{1*} = -\tfrac{N+2}{5N+34}\), \(\lambda_{2*} = \tfrac{3\pi^2}{N+8}(1 + \lambda_{1*})^3\)이고, 안정성 행렬은 \(B_{11} = -\tfrac{N+14}{N+8}\), \(B_{22} = 1\), \(B_{12}B_{21} = \tfrac{3(N+2)}{2(N+8)}\)이어서 \(\theta_{1,2} = \big[3 \pm \sqrt{9 + (5N + 34)(N + 8)/2}\,\big]/(N + 8)\)입니다(★ 손과 수치).

| \(N = 1\) 원점 절단 \(M\) | \(\lambda_{1*}\) | \(\lambda_{2*}\) | \(\nu\) | \(\omega\) | 표시 |
|---|---|---|---|---|---|
| 2 | \(-\tfrac1{13} = -0.076923\) | \(\tfrac{\pi^2}{3}(\tfrac{12}{13})^3 = 2.58757\) | \(6/(2 + \sqrt{82}) = 0.542722\) | \((\sqrt{82} - 2)/6 = 1.1759\) | ★ |
| 3 | \(-\tfrac17 = -0.142857\) | \(4.14351\)(\(\lambda_{3*} = 36.0542\)) | \(0.593218\) | \(1.1327\) | ★ |
| 4 | \(-0.175979\) | | \(0.630711\) | \(0.957\) | ☆ |
| 5, 6, 7 | | | \(0.650547\), \(0.654883\), \(0.651887\) | \(0.781\), \(0.661\), \(0.619\) | ☆ |
| 8, 9, 10, 11 | | | \(0.649136\), \(0.648617\), \(0.649169\), \(0.649665\) | \(0.633\), \(0.658\), \(0.667\), \(0.662\) | ☆ |
| 12 | \(-0.186170\) | \(4.86784\) | \(0.649776\) | \(0.655\) | ☆ |

| \(N = 1\) 최솟값 절단 \(M\) | \(\kappa_*\) | \(\lambda_{2*}\) | \(\nu\) | 표시 |
|---|---|---|---|---|
| 2 | \(2/(9\pi^2) = 0.022516\) | \(9\pi^2/8 = 11.10330\) | \(\tfrac12\)(\(B\)의 고윳값 \(-2\), \(+\tfrac13\). \(\omega = \tfrac13\)) | ★ |
| 3 | \(0.032877\) | \(6.24182\) | \(0.728992\)(무관 방향은 복소 쌍 \(\theta = -1.075 \pm 0.902i\)) | ☆ |
| 4 | \(0.030601\) | \(7.51002\) | \(0.650574\) | ☆ |
| 5, 6, 7, 8 | | | \(0.644691\), \(0.649847\), \(0.650031\), \(0.649481\) | ☆ |
| 9 | \(0.030648\) | \(7.47153\)(\(\lambda_{3*} = 104.564\)) | \(0.649519\)(\(\omega = 0.6558\)) | ☆ |

- \(M = 2\) 최솟값 절단의 흐름(\(w = 2\kappa\lambda_2\)): \(\beta_\kappa = -\kappa + \tfrac{1}{6\pi^2}\big[\tfrac{3}{(1+w)^2} + N - 1\big]\), \(\beta_{\lambda_2} = -\lambda_2 + \tfrac{\lambda_2^2}{3\pi^2}\big[\tfrac{9}{(1+w)^3} + N - 1\big]\). \(N = 1\)에서 \(w_* = \tfrac12\). \(N = 2\): \(w_* = \sqrt3 - 1\), \(\kappa_* = 0.033774\), \(\lambda_{2*} = 10.83758\), \(\nu = 0.620854\). \(N = 3\): \(\nu = 0.729811\). \(N = 4\): \(\nu = 0.796434\)(☆).
- \(N = 2\) 원점 절단: \(M = 2\)에서 \(\lambda_{1*} = -\tfrac1{11}\), \(\nu = 0.551488\)(★). \(M = 10\): \(0.708036\), \(M = 11\): \(0.709258\)(☆. 정확한 LPA 값 \(0.708211\) 둘레를 오르내림).
- **가짜 고정점**: 원점 절단은 \(M = 4\)부터 윌슨-피셔 고정점 말고도 실수 해가 더 나옵니다(관련 방향이 둘 이상이거나 \(\lambda_n\)의 부호가 차수마다 바뀝니다). 16장이 가려내는 기준을 줍니다.
- 수렴은 단조롭지 않습니다. 원점 전개는 수렴 반지름이 유한해 \(M\)을 올려도 셋째 자리에서 오르내립니다.

### 표 W. 고정 함수와 LPA, LPA′ (\(d = 3\), 리팀)

무차원 흐름(5-1절의 변수): \(\partial_tu = -du + (d - 2 + \eta)\tilde\rho u' + C_d\big(1 - \tfrac{\eta}{d+2}\big)\Big[\dfrac{1}{1 + u' + 2\tilde\rho u''} + \dfrac{N - 1}{1 + u'}\Big]\). LPA는 \(\eta = 0\). \(N = 1\)의 사격법 꼴(\(v(\tilde\phi)\), \(d = 3\), LPA): \(v'' = C_3/(3v - \tfrac12\tilde\phi v') - 1\), \(v(0) = C_3/(3(1 + \sigma))\).

| 양(\(N = 1\)) | 값 | 표시 |
|---|---|---|
| LPA 고정 함수 | \(\sigma_* = u_*'(0) = -0.186064249\), \(v_*(0) = 0.0069157236\), 최솟값 \(\tilde\phi_0 = 0.24758006\), \(\kappa_* = 0.03064794\), \(\lambda_{2*} = u_*''(\kappa_*) = 7.471158\) | ★ (사격법, 두 다항식 전개) |
| LPA 지수 | \(\nu = 0.649562\), \(\omega = 0.655746\), \(\omega_2 = 3.180007\), \(\omega_3 = 5.912231\) | ★ (Litim의 표와 같음) |
| 사격법의 성질 | \(\sigma < \sigma_*\)이면 \(\tilde\phi \approx 0.4\) 근처에서 \(v' > 0\)으로 발산, \(\sigma > \sigma_*\)이면 \(v' < 0\)으로 끝남. 끝날 때의 \(v'\) 부호로 이분법 | ☆ |
| LPA′ 고정점 | \(\eta_* = 0.11198\), \(\kappa_* = 0.030525\), \(\lambda_{2*} = 5.06896\), \(\lambda_{3*} \approx 43.63\), \(u_*'(0) = -0.135661\) | ★ (최솟값 절단 \(M = 11\)과 \(\eta\)를 되먹인 사격법) |
| LPA′ 지수 | \(\nu = 0.62721\), \(\omega = 0.8484\) | ☆ (최솟값 절단만) |
| LPA′ 절단별 | \(M = 2\): \(\kappa_* = 0.025885\), \(\lambda_{2*} = 6.19996\), \(\eta = 0.099328\), \(\nu = 0.552678\). \(M = 3\): \(0.107538\), \(0.643337\). \(M = 4\): \(0.112275\), \(0.629140\). \(M = 6\): \(0.111948\), \(0.627124\) | ☆ |

- **\(\eta\)의 식(리팀)**. \(N = 1\)(반지름 모드의 \(Z_k\)): \(\eta = \dfrac{4v_d}{d}\cdot\dfrac{2\kappa(3\lambda_2 + 2\kappa\lambda_3)^2}{(1 + 2\kappa\lambda_2)^4}\). \(M = 2\) 절단이면 \(\dfrac{72v_d}{d}\dfrac{\kappa\lambda_2^2}{(1 + 2\kappa\lambda_2)^4}\), \(d = 3\)에서 \(\dfrac{3}{\pi^2}\dfrac{\kappa\lambda_2^2}{(1 + w)^4}\). \(N \ge 2\)(골드스톤 모드의 \(Z_k\). BTW의 식): \(\eta = \dfrac{16v_d}{d}\dfrac{\kappa\lambda_2^2}{(1 + 2\kappa\lambda_2)^2}\). **두 식은 \(N \to 1\)에서 이어지지 않습니다**(정의가 다릅니다). ☆
- 핵의 점검(\(d = 3\), \(k = 1\), 질량 제곱 \(0.7\)): \(I(p) = \int_q\partial_tR_k(q)\,G(q)^2G(q + p)\)에서 \((I(p) - I(0))/p^2\)이 \(p = 0.08, 0.04, 0.02\)에서 \(-0.0020055\), \(-0.0020142\), \(-0.0020182\)이고 \(p \to 0\)의 값은 \(-\tfrac{4v_3}{3}G_0^4 = -0.0020219\)(★). 리팀 조절 함수는 \(p^3\) 꼴의 비해석 항을 남깁니다.
- LPA′ \(M = 2\)의 흐름(\(N = 1\), \(d = 3\)): \(\beta_\kappa = -(1 + \eta)\kappa + \tfrac{1}{2\pi^2}\tfrac{1 - \eta/5}{(1 + w)^2}\), \(\beta_{\lambda_2} = (-1 + 2\eta)\lambda_2 + \tfrac{3\lambda_2^2}{\pi^2}\tfrac{1 - \eta/5}{(1 + w)^3}\).

| O(N) (\(d = 3\), 리팀) | LPA: \(\sigma_*\) | LPA: \(\nu\), \(\omega\) | LPA′(\(M = 9\)): \(\eta\), \(\nu\), \(\omega\) |
|---|---|---|---|
| \(N = 2\) | \(-0.230185500\) | \(0.708211\), \(0.671221\) | \(0.043707\), \(0.685879\), \(0.7346\) |
| \(N = 3\) | \(-0.263517268\) | \(0.761123\), \(0.699837\) | \(0.040900\), \(0.731791\), \(0.7496\) |
| \(N = 4\) | \(-0.287784621\) | \(0.804348\), \(0.733753\) | \(0.037320\), \(0.771745\), \(0.7696\) |
| \(N = 5\) | \(-0.305345787\) | \(0.837741\), \(0.766735\) | |
| \(N = 10\) | \(-0.34602610\) | \(0.918605\), \(0.871311\) | |
| 표시 | ☆ | ★ (사격법. Litim의 표와 여섯 자리 같음) | ☆ |

O(N)의 사격법은 \(\tilde\rho\)의 급수로 \(\tilde\rho_0 \le 0.005\)까지 나간 뒤 적분해야 여섯 자리가 맞습니다(\(0.02\)에서 시작하면 \(N = 1\)의 \(\nu\)가 \(0.649610\)으로 어긋납니다).

### 표 T. 장난감의 값 (앞 책에서)

| 양 | 값 | 출처 |
|---|---|---|
| 0차원 꼭짓점 | \(\Gamma^{(2)} = m^2 + \tfrac{\lambda}{2m^2} - \tfrac{5\lambda^2}{12m^6}\), \(\Gamma^{(4)} = \lambda - \tfrac{3\lambda^2}{2m^4}\) | 대학원 수리 18장 `eq-zero-dim-vertices` |
| 0차원 흐름 | \(\partial_k\Gamma_k = \tfrac12\partial_kR_k/(\Gamma_k'' + R_k)\), \(R_k = k^2\) | 같은 장 `eq-zero-dim-flow` |
| 0+1차원 LPA(리팀) | \(\partial_tU_k = \tfrac1\pi k^3/(k^2 + U_k'')\)(\(\phi\) 미분). 이 책의 \(d = 1\), \(N = 1\), \(C_1 = 1/\pi\) | 양자역학 20장 `eq-lpa-flow-litim` |
| \(\tfrac12x^2 + gx^4\)의 바닥 에너지 | \(g = 0.1\): 정확 \(0.559146\), LPA \(0.559084\), \(\phi^4\) 절단 \(0.558921\), \(\phi^6\) 절단 \(0.559099\). \(g = 1\): \(0.803771\), \(0.803332\) | 양자역학 20장의 코드 출력 |
| 섭동 계수 | \(E_0\)의 \(g^2\) 계수: LPA \(-2.648\)(정확한 섭동 계수 \(-\tfrac{21}{8}\)과 다름은 그 장이 설명), \(\sqrt{U_0''(0)}\)의 \(g^2\) 계수 \(-17.64\) | 같은 장 `eq-lpa-perturbative-coefficients` |

### 표 R. 조절 함수와 문턱 함수

| 양 | 리팀 | 지수형 | 표시 |
|---|---|---|---|
| \(l_0^d(0)\), \(d = 2, 3, 4\) | \(1\), \(\tfrac23\), \(\tfrac12\) | \(\tfrac{\pi^2}{6} = 1.644934\), \(1.783293\), \(2\zeta(3) = 2.404114\) | ★ |
| \(l_1^d(0)\), \(d = 2, 3, 4\) | \(1\), \(\tfrac23\), \(\tfrac12\) | \(1\), \(\tfrac{\sqrt\pi}{2} = 0.886227\), \(1\) | ★ |
| \(l_2^d(0)\), \(d = 2, 3, 4\) | \(2\), \(\tfrac43\), \(1\) | \(2\ln2 = 1.386294\), \(1.038279\), \(1\) | ★ |
| \(l_0^3(0.5)\) | \(\tfrac49\) | \(1.438356\) | ☆ |
| \(Q_0[\partial_tR_k/P_k]\) | \(2\) | \(2\) | ★ (대학원 수리 21장) |
| \(Q_1\), \(Q_2\) of \(\partial_tR_k/P_k\) | \(2k^2\), \(k^4\) | \(\tfrac{\pi^2}{3}k^2\), \(4\zeta(3)k^4\) | ★ |

### 표 G. 그로스-네뷰-유카와 (\(d = 3\), 리팀, \(d_\gamma = 4\), 대칭 상의 원점 절단)

흐름(이 책의 규격화. 5-1 (사)): \(\partial_tu = -du + (d - 2 + \eta_\sigma)\tilde\rho u' - 2d_\gamma N_fv_d\,l_0^{(F)d}(2h^2\tilde\rho; \eta_\psi) + 2v_d\,l_0^d(u' + 2\tilde\rho u''; \eta_\sigma)\), \(\partial_th^2 = (d - 4 + 2\eta_\psi + \eta_\sigma)h^2 + 8v_dh^4\,l_{1,1}^{(FB)d}(0, \lambda_1; \eta_\psi, \eta_\sigma)\), \(\eta_\sigma = \tfrac{8d_\gamma N_fv_d}{d}h^2m_4^{(F)d}(0; \eta_\psi)\), \(\eta_\psi = \tfrac{8v_d}{d}h^2m_{1,2}^{(FB)d}(0, \lambda_1; \eta_\psi, \eta_\sigma)\). 리팀의 문턱 함수: \(l_0^{(F)d}(w; \eta_\psi) = \tfrac2d\big(1 - \tfrac{\eta_\psi}{d+1}\big)\tfrac{1}{1+w}\), \(l_{1,1}^{(FB)d}(w_1, w_2) = \tfrac2d\tfrac{1}{(1+w_1)(1+w_2)}\Big[\tfrac{1 - \eta_\psi/(d+1)}{1 + w_1} + \tfrac{1 - \eta_\sigma/(d+2)}{1 + w_2}\Big]\), \(m_4^{(F)d}(w; \eta_\psi) = \tfrac{1}{(1+w)^4} + \tfrac{1 - \eta_\psi}{d - 2}\tfrac{1}{(1+w)^3} - \big(\tfrac{1 - \eta_\psi}{2d - 4} + \tfrac14\big)\tfrac{1}{(1+w)^2}\), \(m_{1,2}^{(FB)d}(w_1, w_2) = \big(1 - \tfrac{\eta_\sigma}{d+1}\big)\tfrac{1}{(1+w_1)(1+w_2)^2}\). (Braun-Gies-Scherer의 식을 5-1 (사)로 옮긴 것. 그 논문의 \(\lambda_2\)는 질량 항의 계수이고 이 책의 \(\lambda_1\)입니다.)

| \(N_f\) | \(h_*^2\)(이 책) | \(N_fh_*^2\)(BGS) | \(\lambda_{1*}\) | \(\eta_\sigma\) | \(\eta_\psi\) | \(\theta_1, \theta_2, \theta_3\) | 표시 |
|---|---|---|---|---|---|---|---|
| 2, \(\rho^2\)까지 | \(2.278818\) | \(4.5576\) | \(0.396561\) | \(0.759801\) | \(0.031965\) | \(0.9928\), \(-0.8687\), \(-1.5743\) | ☆ + 문헌과 같음 |
| 2, \(\rho^3\)까지 | \(2.276897\) | \(4.5538\) | \(0.393325\) | \(0.759121\) | \(0.032094\) | \(0.9766\), \(-0.8743\), \(-1.0624\) | ☆ + 문헌과 같음 |
| 2, \(\rho^7\)까지 | \(2.278270\) | \(4.5565\) | \(0.395635\) | \(0.759607\) | \(0.032002\) | \(0.9821\), \(-0.8722\), \(-1.0911\) | ☆ + 문헌(\(\rho^{11}\): \(0.9821\), \(-0.8722\), \(-1.0916\)) |
| 4, \(\rho^7\)까지 | \(1.320511\) | \(5.2820\) | \(0.584616\) | \(0.887040\) | \(0.013822\) | \(0.9775\), \(-0.9240\), \(-1.1010\) | ☆ + 문헌과 같음 |
| 12, \(\rho^7\)까지 | \(0.476716\) | \(5.7206\) | \(0.726303\) | \(0.964445\) | \(0.004100\) | \(0.9903\), \(-0.9735\), \(-1.0506\) | ☆ + 문헌과 같음 |
| \(\infty\) | \(N_fh_*^2 = 3\pi^2/5 = 5.92176\) | | \(0.8\)(문헌) | \(1 = 4 - d\) | \(0\) | \(1, -1, -1, -3, \ldots\) | ☆ (손) |

- \(N_f \le 1\)에서는 고정 함수의 최솟값이 원점을 벗어나(\(N_f = \tfrac12\)에서 \(\lambda_{1*} < 0\)) 원점 절단이 느리게 수렴합니다. 21장은 \(N_f = 2\)를 꿰는 예로 쓰고, 작은 \(N_f\)의 값은 적지 않거나 문헌을 인용합니다.

### 표 Y. 양-밀스의 배경장 흐름 (\(d = 4\), SU(N))

| 양 | 값 | 표시 |
|---|---|---|
| 1루프 흐름 | \(\partial_t\Gamma_k[\bar A] = \tfrac{1}{16\pi^2}Q_0\big[\tfrac{\partial_tR_k}{P_k}\big]\int_x\big(\tfrac12\operatorname{tr}a_2^{\text{벡터}} - \operatorname{tr}a_2^{\text{유령}}\big) = \tfrac{2}{16\pi^2}\cdot\tfrac{11}{12}C_A\bar g^2\int_x\bar F^2\) | ★ (양자장론 17장의 \(a_2\) + \(Q_0 = 2\)) |
| \(\eta_A\)와 \(\beta\) | \(\partial_tZ_k = \tfrac{22}{3}C_A\tfrac{\bar g^2}{16\pi^2}\), \(\eta_A = -\tfrac{22N}{3}\tfrac{g^2}{16\pi^2}\), \(\partial_tg^2 = \eta_Ag^2\), 곧 \(\beta_g = -\tfrac{11}{3}C_A\tfrac{g^3}{16\pi^2}\) | ★ |
| 몫 | 벡터 \(\tfrac{10}{3}C_A\), 유령 \(\tfrac13C_A\) | ★ (양자장론 17장 `eq-beta-share-vector-ghost`) |
| \(\eta_A\)를 오른쪽에 되먹이면(Gies의 강의록) | \(\beta_{g^2} = -\tfrac{22N}{3}\tfrac{g^4}{16\pi^2}\Big[1 - \tfrac{10N}{3}\tfrac{g^2}{16\pi^2}\Big]^{-1}\). \(g^6\)의 계수 \(\tfrac{220}{9}N^2\)은 정확한 2루프 \(\tfrac{204}{9}N^2\)의 \(108\%\) | 문헌(원문에서 읽음). 22장이 유도해 확인 |

### 표 L. 문헌의 값 (견줄 때 쓰는 값)

모두 \(d = 3\). 출처는 arXiv 원문이나 초록에서 읽었습니다. 괄호는 마지막 자리의 오차입니다.

| \(N\) | 방법(출처) | \(\nu\) | \(\eta\) | \(\omega\) |
|---|---|---|---|---|
| 1 | 공형 부트스트랩(Chang 외, arXiv:2411.15300, JHEP 03 (2025) 136): \(\Delta_\sigma = 0.518148806(24)\), \(\Delta_\varepsilon = 1.41262528(29)\) | \(0.62997097(12)\) | \(0.036297612(48)\) | — |
| 1 | 부트스트랩(De Polsi 외의 표에 실린 값) | \(0.629971(4)\) | \(0.0362978(20)\) | \(0.82968(23)\) |
| 1 | 몬테카를로(Hasenbusch, arXiv:1004.4486) | \(0.63002(10)\) | \(0.03627(10)\) | \(0.832(6)\) |
| 1 | 미분 전개: LPA / \(O(\partial^2)\) / \(O(\partial^4)\)(De Polsi 외, arXiv:2001.07525) | \(0.64956\) / \(0.6308(27)\) / \(0.62989(25)\) | \(0\) / \(0.0387(55)\) / \(0.0362(12)\) | \(0.654\) / \(0.870(55)\) / \(0.832(14)\) |
| 1 | 미분 전개 \(O(\partial^6)\)(Balog 외, arXiv:1907.01829. De Polsi 외의 표에 실린 값) | \(0.63012(16)\) | \(0.0361(11)\) | — |
| 1 | \(\varepsilon^6\) 다시 더하기(De Polsi 외의 표) | \(0.6292(5)\) | \(0.0362(6)\) | \(0.820(7)\) |
| 2 | 부트스트랩(Chester 외, arXiv:1912.03324) / 몬테카를로(Hasenbusch, arXiv:1910.05916) | \(0.6718(1)\) / \(0.67169(7)\) | \(0.03818(4)\) / \(0.03810(8)\) | \(0.794(8)\) / \(0.789(4)\) |
| 2 | 미분 전개 \(O(\partial^4)\) / 초유체 헬륨의 비열(De Polsi 외의 표) | \(0.6716(6)\) / \(0.6709(1)\) | \(0.0380(13)\) / — | \(0.791(8)\) / — |
| 3 | 부트스트랩(Chester 외, arXiv:2011.14647): \(\Delta_\phi = 0.518942(51)\), \(\Delta_s = 1.59489(59)\) / 몬테카를로(Hasenbusch, arXiv:2005.04448) | \(0.71169(30)\) / \(0.71164(10)\) | \(0.03788(10)\) / \(0.03784(5)\) | — / \(0.759(2)\) |
| 3 | 미분 전개 \(O(\partial^4)\) | \(0.7114(9)\) | \(0.0376(13)\) | \(0.769(11)\) |
| 4 | 미분 전개 \(O(\partial^4)\) / 몬테카를로(De Polsi 외의 표) | \(0.7478(9)\) / \(0.7477(8)\) | \(0.0360(12)\) / \(0.0360(4)\) | \(0.761(12)\) / \(0.765\) |
| 0 | 미분 전개 \(O(\partial^4)\) / 몬테카를로(De Polsi 외의 표) | \(0.5876(2)\) / \(0.58759700(40)\) | \(0.0312(9)\) / \(0.0310434(30)\) | \(0.901(24)\) / \(0.899(14)\) |

- LPA의 \(\nu\)는 조절 함수에 기댑니다(Balog 외의 표, 진폭 \(\alpha\)를 최소 민감도로 고른 값): \(\Theta^1\)(리팀) \(0.64956\), \(W\)(지수형) \(0.65059\), \(E\) \(0.65103\).
- 미분 전개의 오차 막대(De Polsi 외): 이웃한 차수의 차가 \(\tfrac19\)~\(\tfrac14\)배로 준다고 보고 \(\bar\Delta Q^{(s)} = \lvert\bar Q^{(s)} - \bar Q^{(s-2)}\rvert/4\). 조절 함수 족 안의 흩어짐도 함께 봅니다. 예: \(\nu\)의 \(O(\partial^2)\)와 \(O(\partial^4)\)의 차 \(0.00091\)의 \(\tfrac14\)은 \(0.00023\)이고 표의 오차 \(0.00025\)와 맞습니다(☆).
- **주의 1**: arXiv:2011.14647의 초록은 세 눈금 차원의 이름표 순서가 값과 어긋나 있습니다(\(\Delta_\phi \approx 0.519\)이어야 함). 위 표는 값의 크기로 바로잡은 것입니다. 20장 집필자가 본문에서 확인합니다.
- **주의 2**: arXiv:1907.01829의 원문 묶음에는 \(O(\partial^6)\)의 \(\nu\)를 \(0.63012(5)\)에서 \(0.63029(5)\)로 고치는 정정문 초안이 들어 있습니다. 게재된 정정인지, 어느 값이 최종인지는 확인하지 못했습니다. 20장 집필자가 확인하고 보고합니다.
- **확인 필요**: \(N \ge 4\)의 최신 몬테카를로(Hasenbusch, arXiv:2112.03783)의 수치, 그로스-네뷰-유카와의 부트스트랩(arXiv:2210.02492)과 4루프 \(\varepsilon\) 전개(arXiv:1709.05057)의 수치, 윌슨-폴친스키 LPA의 \(\nu\)가 리팀 LPA와 같다는 것.

### 1부 통계장론 처음부터

독자는 통계역학을 모릅니다. 1부는 요약이 아니라 **처음부터 가르칩니다.** 다만 목적지는 6장의 고정점·안정성 행렬·임계면이고, 그것은 『점근적 안전성』의 정의 그 자체입니다. 각 장은 "이 장의 무엇이 fRG 계산에서 다시 나오는가"를 밝힙니다.

#### 01 통계역학 속성

- **등급·모델**: L4 · 집필 opus/xhigh · 검토 fable/high · 묶음 1
- **선수**: 앞 책(`qm-grad` 18, `qft` 20). 이 책의 첫 장
- **절**: 1. 미시 상태를 세는 일 / 2. 정준 앙상블과 분배 함수 / 3. 자유 에너지와 열역학 / 4. 요동과 응답 / 5. 바깥 장과 르장드르 변환 / 6. 열역학적 극한 / 7. 고전 통계역학과 양자 통계역학
- **미리 정한 `id`**: `def-microstate-macrostate` `def-canonical-ensemble` `def-partition-function-classical` `eq-partition-function-classical` `def-free-energy-helmholtz` `eq-free-energy-derivatives` `thm-fluctuation-response` `eq-fluctuation-response` `def-gibbs-free-energy-magnet` `eq-legendre-free-energies` `def-thermodynamic-limit` `calc-paramagnet` `code-paramagnet-enumeration`
- **새 용어·기호**: 5-3절의 글자 전부(\(\mathcal Z\), \(F\), \(f\), \(\mathcal S\), \(M\), \(h\), \(C\), \(\chi\), \(N_{\mathrm s}\)). \(k_{\mathrm B} = 1\)
- **내용의 뼈대**: 온도는 상태 수의 기울기(양자장론 20장을 링크), 볼츠만 무게, \(\mathcal Z\)가 모든 것을 낳음(\(\langle E\rangle = T^2\partial_T\ln\mathcal Z\), \(C = \operatorname{var}(E)/T^2\), \(\chi = N_{\mathrm s}\operatorname{var}(M)/T\)). 5절에서 \(F(T, h)\)와 \(G(T, M)\)의 르장드르 변환이 **\(W[J]\)와 \(\Gamma[\phi]\)의 관계와 같은 꼴**임을 표로 보입니다(5장이 받음). 6절은 유한한 계의 \(\mathcal Z\)가 해석적이어서 상전이가 극한에서만 생김을 말합니다.
- **손 계산**: 스핀 \(N_{\mathrm s}\)개의 상자성체. \(\mathcal Z = (2\cosh(h/T))^{N_{\mathrm s}}\), \(M = \tanh(h/T)\), \(T\chi = \operatorname{sech}^2(h/T)\). 표 I의 값
- **코드**: 스핀 10개의 배위 1024개를 직접 더해 \(M\), \(\chi\), 요동-응답 관계를 확인. 두 준위 계의 비열 곡선과 최댓값(표 I)
- **연습문제**: 조화 진동자와 이상 기체의 \(\mathcal Z\)(양자역학 18장의 결과를 씀), 엔트로피의 두 정의가 같음, 르장드르 변환의 볼록성, 켈빈으로 옮기기
- **받을 콜아웃**: `cm-grad` 6(위상 공간의 부피로 재는 까닭)·11, `em-grad` 4(랑주뱅 식), `qm-grad` 1·15·18, `qft` 20
- **함정**: 역온도에 \(\beta\)를 쓰지 않습니다. 양자역학 18장의 최대 엔트로피 유도를 되풀이하지 않습니다. 열역학 법칙은 필요한 만큼만(한 절을 넘기지 않음)

#### 02 격자 모형과 상전이

- **등급·모델**: L4 · opus/xhigh · fable/high · 묶음 1
- **선수**: 1장(같은 묶음. 5-3절의 글자와 표 I만 씀), `qft` 19, `qm-grad` 18
- **절**: 1. 이징 모형 / 2. 1차원 사슬과 전달 행렬 / 3. 에너지와 엔트로피의 다툼 / 4. 2차원 이징 모형의 정확한 결과 / 5. 자발적 대칭 깨짐 / 6. 띠 격자의 전달 행렬 / 7. O(N) 모형과 연속 대칭
- **미리 정한 `id`**: `def-ising-model-lattice` `eq-ising-energy-field` `thm-ising-chain-solution` `eq-ising-chain-free-energy` `eq-ising-chain-correlation` `calc-ising-chain-transfer` `thm-peierls-argument` `eq-kramers-wannier-point` `eq-onsager-magnetization` `def-order-parameter` `def-spontaneous-symmetry-breaking-lattice` `def-on-lattice-model` `code-ising-strip-transfer`
- **새 용어·기호**: \(K\), \(\mu_\pm\)(전달 행렬의 고윳값), 질서 변수, 도메인 벽
- **내용의 뼈대**: 사슬은 \(T > 0\)에서 질서가 없음(정확한 풀이와 도메인 벽의 엔트로피 논증 둘 다), 2차원에는 있음(파이얼스 논증은 B 수준, 쌍대성으로 \(K_c\), 온사거와 양의 결과는 C 수준). 5절: \(h \to 0\)과 \(N_{\mathrm s} \to \infty\)의 순서. 6절: 폭 \(L\)인 띠의 \(2^L\times2^L\) 전달 행렬로 자유 에너지와 \(\xi_L\)을 구해 2차원으로 다가감(4장의 유한 크기 스케일링이 이어받음)
- **손 계산**: \(2\times2\) 전달 행렬의 고윳값과 \(\xi\)(표 I: \(K = 1\)에서 \(3.6719a\))
- **코드**: (1) 사슬의 상관 함수를 행렬 곱으로 구해 \(e^{-r/\xi}\)와 견줌 (2) 띠 격자 \(L = 2 \ldots 8\)의 \(\ln\mu_0/L\)이 온사거 값으로 다가감(\(K_c\)에서 \(L = 4\): \(0.946784\), \(L = 8\): \(0.933825\), 극한 \(\tfrac12\ln2 + 2G/\pi = 0.929695\), \(G\)는 카탈란 상수. ☆)
- **연습문제**: 바깥 장이 있는 사슬, 열린 경계, \(4\times4\) 격자의 전수 합, 쌍대성, 포츠 모형 맛보기
- **받을 콜아웃**: `qm-grad` 18(전달 행렬로 이징 사슬을 푼다는 약속)
- **경계**: 양자장론 19장이 사슬의 \(\xi\)를 이미 적었습니다(`eq-ising-chain-transfer`). 링크하고 자유 에너지, 상관 함수, 바깥 장을 더합니다. 평균장은 3장, 블록 스핀은 6장의 몫
- **함정**: 온사거의 자유 에너지 식을 적으려면 띠 격자의 수치와 맞는지 확인합니다. 머민-바그너 정리는 이름과 진술만(유도는 5장 7절)

#### 03 평균장과 란다우 이론

- **등급·모델**: L4 · opus/xhigh · fable/high · 묶음 2
- **선수**: 1, 2장
- **절**: 1. 평균장 근사 / 2. 변분 원리로 본 평균장 / 3. 평균장의 임계 지수 / 4. 란다우 자유 에너지 / 5. 란다우-긴즈부르크: 공간에 따라 변하는 질서 변수 / 6. 긴즈부르크 기준과 상위 임계 차원 / 7. 평균장이 틀리는 곳
- **미리 정한 `id`**: `def-mean-field-approximation` `eq-mean-field-self-consistency` `thm-gibbs-bogoliubov-inequality` `eq-mean-field-free-energy` `thm-mean-field-exponents` `def-landau-free-energy` `eq-landau-free-energy` `def-landau-ginzburg-functional` `eq-ornstein-zernike` `thm-ginzburg-criterion` `def-upper-critical-dimension` `calc-mean-field-critical-temperature` `code-mean-field-solution`
- **새 용어·기호**: \(z_{\mathrm c}\), \(\tau\), 평균장, 상위 임계 차원
- **내용의 뼈대**: 2절의 부등식 \(F \le F_0 + \langle E - E_0\rangle_0\)를 증명하고 평균장을 가장 좋은 독립 스핀 근사로 읽음(양자역학 11장의 변분법과 같은 꼴). 5절: 기울기 항을 넣어 \(G(p) = 1/(p^2 + \xi^{-2})\), \(\nu = \tfrac12\), \(\eta = 0\). 6절: 요동의 크기를 평균장 값과 견주어 \(d > 4\)에서만 스스로 모순이 없음. **이것이 윌슨-피셔 사다리(꿰는 예 W)의 첫 칸 \(\nu = 0.5\)**
- **손 계산**: \(M = \tanh(z_{\mathrm c}KM)\)을 전개해 \(T_c = z_{\mathrm c}\mathcal J\), \(\beta = \tfrac12\), \(\gamma = 1\), \(\delta = 3\)(표 I)
- **코드**: 자기 일관 방정식을 풀어 \(M(T)\)와 어림 \(\sqrt{3(1 - T/T_c)}\)를 견줌. 평균장의 \(T_c\)(\(4\mathcal J\))와 2차원의 정확한 값(\(2.269\mathcal J\)), 사슬(전이 없음)을 나란히
- **연습문제**: 베테 근사(확인 필요: 집필자가 유도), \(\varphi^6\)이 있는 란다우 이론과 1차 전이(8장으로 이음), 비열의 뜀, 긴즈부르크 수의 차원 의존
- **받을 콜아웃**: `qm-grad` 11·16
- **경계**: 양자장론 20장의 `eq-ginzburg-window`(유한 온도의 적외 문제)를 링크합니다. 장의 적분으로서의 란다우-긴즈부르크 범함수는 5장의 몫이고 여기서는 자유 에너지의 어림으로만 씁니다

#### 04 임계 현상과 보편성

- **등급·모델**: L4 · opus/xhigh · fable/high · 묶음 2
- **선수**: 2장, 3장(같은 묶음. 평균장 지수는 표 I에서)
- **절**: 1. 상관 함수와 상관 길이 / 2. 여섯 임계 지수 / 3. 스케일링 가설 / 4. 스케일링 관계 / 5. 보편성 부류 / 6. 유한 크기 스케일링 / 7. 눈금 차원의 말로
- **미리 정한 `id`**: `def-correlation-function-connected` `eq-susceptibility-sum-rule` `def-critical-exponents` `eq-critical-exponents-table` `def-scaling-hypothesis` `eq-free-energy-homogeneity` `thm-scaling-relations` `eq-scaling-relations` `def-universality-class` `eq-exponent-values-table` `def-finite-size-scaling` `eq-scaling-dimensions-exponents` `calc-exponents-from-nu-eta` `code-finite-size-scaling-strips`
- **새 용어·기호**: \(\alpha, \beta, \gamma, \delta, \nu, \eta\), \(\Delta_\sigma\), \(\Delta_\varepsilon\), 보편성 부류
- **내용의 뼈대**: 4절은 동차 함수 가설에서 스케일링 관계 넷을 유도(가설의 근거는 6장 7절이 줌). 5절의 표: 평균장, 2차원 이징(정확), 3차원 O(N)(표 L). 실험의 대응(액체-기체, 한 축 자석, 헬륨)은 1-1절의 꼬리표. 7절: 양자장론 11장의 `eq-exponents-from-dimensions`와 이음
- **손 계산**: \((\nu, \eta)\)에서 나머지 넷을 구함. 2차원의 정확한 값으로 검산하고, 3차원 이징의 값(표 I)을 구함
- **코드**: 띠 격자 두 폭의 \(\xi_L/L\)이 만나는 점으로 \(K_c\)와 \(y_\tau\)를 구함(표 I: \((8, 10)\)에서 \(0.440201\), \(1.0077\)). 로컬 0.8초. 브라우저에서는 \((6, 8)\)까지로 줄임
- **연습문제**: 자료 겹치기(data collapse), 평균장 지수도 스케일링 관계를 만족하는가(\(d\)가 든 관계는 \(d = 4\)에서만), 보정 지수 \(\omega\)
- **받을 콜아웃**: `em-grad` 7·10, `qft` 20
- **함정**: 실험 값은 출처가 확인된 것만(표 L의 헬륨 값은 De Polsi 외의 표에서). \(\sim\)에 방향을 적습니다. 지수 \(\beta\)와 \(\beta\) 함수

#### 05 장론으로서의 통계역학

- **등급·모델**: L4 (유도 중심) · opus/xhigh · fable/xhigh · 묶음 3
- **선수**: 3, 4장. `qft` 19, `math-phys-grad` 18
- **절**: 1. 거칠게 보기와 연속 극한 / 2. 허버드-스트라토노비치 변환 / 3. 유클리드 장론과의 사전 / 4. W는 자유 에너지, Γ는 깁스 자유 에너지 / 5. 가우스 모형 / 6. 차원 세기 / 7. O(N) 모형과 하위 임계 차원
- **미리 정한 `id`**: `def-landau-ginzburg-wilson-action` `eq-landau-ginzburg-wilson-action` `thm-hubbard-stratonovich-ising` `eq-hubbard-stratonovich` `eq-statistical-field-dictionary` `thm-gamma-gibbs-free-energy` `eq-equation-of-state-gamma` `def-gaussian-model` `eq-gaussian-model-exponents` `eq-engineering-dimensions` `def-lower-critical-dimension` `eq-goldstone-fluctuation-integral` `calc-hubbard-stratonovich-two-spins` `code-lattice-gaussian-correlator`
- **새 용어·기호**: \(S[\varphi]\)(5-1 (가)), \(m^2 \propto \tau\), \([\varphi] = (d - 2)/2\), \([\lambda] = 4 - d\)
- **내용의 뼈대**: 2절은 이징 모형을 **정확히** 격자 위의 연속 변수 적분으로 바꾸고 \(\ln\cosh\)를 전개해 \(\varphi^4\)를 얻음. 4절: \(W = \ln Z = -F/T\), \(\Gamma\)는 자기화를 고정한 자유 에너지, 상수 장에서 상태 방정식 \(\partial V_{\mathrm{eff}}/\partial\phi = h\), 볼록성과 맥스웰 작도(양자역학 19장 `thm-effective-potential-convex`). 5절: 가우스 모형의 지수는 평균장 값, 자유 에너지의 특이 부분 \(\propto m^d\)에서 \(\alpha = 2 - d/2\). 7절: 골드스톤 요동 \(\int_p1/p^2\)이 \(d \le 2\)에서 발산
- **손 계산**: 스핀 둘의 허버드-스트라토노비치 변환을 직접 적분해 \(\mathcal Z = 2e^{K} + 2e^{-K}\)를 되찾음
- **코드**: 격자 가우스 모형의 \(G(r)\)를 푸리에 합으로 구해 연속 극한의 꼴(\(d = 1\)에서 \(e^{-mr}/(2m)\))과 견줌
- **연습문제**: 차원 세기로 \(\varphi^6\)의 임계 차원 3, 이징의 쌍대 변환 없이 \(\lambda\)의 맨 값 어림, O(N)의 골드스톤 수 세기(대학원 수리 18장 `ex-on-radial-goldstone`)
- **받을 콜아웃**: `qm-grad` 4·18·19, `qft` 19
- **경계**: 사전 자체는 양자장론 19장의 `thm-statistical-mechanics-dictionary`가 했습니다. 이 장은 열역학 함수 쪽(자유 에너지, 상태 방정식, 지수)을 더합니다. \(\Gamma\)의 정의와 르장드르 변환은 대학원 수리 18장을 링크
- **함정**: \(m^2\)이 음수일 수 있음을 처음에 밝힙니다. 통계역학 교재의 \(r\), \(u\)는 병기만

#### 06 윌슨의 재규격화군

- **등급·모델**: L4 (유도 중심) · opus/xhigh · fable/xhigh · 묶음 3
- **선수**: 4장, 5장(같은 묶음. 5-1 (가)의 작용과 5-3절의 차원 세기만 씀)
- **절**: 1. 카다노프의 블록 스핀 / 2. 풀리는 예: 사슬의 솎아 내기 / 3. 2차원의 근사 재규격화 / 4. 결합 공간의 흐름과 고정점 / 5. 고정점 둘레의 선형화 / 6. 임계면과 보편성 / 7. 고윳값에서 임계 지수로 / 8. 운동량 껍질과 가우스 고정점
- **미리 정한 `id`**: `def-block-spin` **`def-rg-transformation`** `calc-ising-chain-decimation` `eq-chain-decimation` `eq-migdal-kadanoff-recursion` **`def-rg-fixed-point-general`** **`def-stability-matrix-general`** **`def-critical-exponent-theta`** **`def-relevant-irrelevant-direction`** **`def-critical-surface`** **`thm-exponents-from-eigenvalues`** `eq-free-energy-rg-homogeneity` `eq-gaussian-fixed-point-exponents` `code-real-space-rg-fixed-point`
- **새 용어·기호**: \(b\), \(\ell\), \(y_a = \theta_a\), \(\beta_i = \partial_tg_i\), \(B_{ij}\)(5-1 (마))
- **내용의 뼈대**: 이 장이 책의 축입니다. 4~6절의 정의는 **어떤 이론 공간에도 맞게**(스칼라에 좁히지 않고) 씁니다. 5절: \(B\)와 \(\theta_a = -\operatorname{eig}(B)\), 통계역학의 \(y_a\)와 같음, 양자장론 11·12장의 \(\omega_a = -\theta_a\)를 표로. 6절: 임계면은 무관 방향들이 이루는 면이고 여차원이 관련 방향의 수. 같은 그림을 거꾸로(자외로) 읽으면 자외 임계면이고 그 차원이 자유 매개변수의 수임을 콜아웃으로 예고(『점근적 안전성』 5장). 7절: \(f(\tau, h) = b^{-d}f(b^{y_\tau}\tau, b^{y_h}h)\)에서 4장의 가설과 지수를 유도. 8절: 가우스 고정점의 \(\theta = d - n(d - 2)\)(양자장론 12장 `eq-operator-dimension-gaussian`)
- **손 계산**: 사슬의 솎아 내기(표 I). 고정점은 \(K = 0\)과 \(\infty\)뿐이고 \(\xi\)가 반으로 줆
- **코드**: 미그달-카다노프 점화식의 고정점과 \(\nu\)(표 I: \(K^* = 0.304689\), \(\nu = 1.338\)). 삼각 격자 블록 스핀(\(K^* = 0.335614\), \(\theta_1 = 0.8822\))과 정확한 값의 비교. 두 근사가 **틀린 정도**도 적습니다
- **연습문제**: \(b = 3\)의 솎아 내기, 바깥 장 방향의 고윳값, 한계 방향의 로그 보정, 두 결합의 흐름도 그리기(→ 16장의 \((\kappa, \lambda)\) 흐름도)
- **받을 콜아웃**: `em-grad` 15·16, `math-phys-grad` 19, `qft` 1·12, `cm-grad` 11
- **경계**: 운동량 껍질의 1루프 계산은 양자장론 12장이 했고 7장이 읽습니다. 8절은 나무 수준(눈금 바꿈)만
- **함정**: 흐름의 방향. 이 장의 블록 스핀은 \(\ell\)이 늘어나는 쪽(적외), \(\beta_i\)는 \(t\)로 적습니다. 그림의 화살표는 적외 방향. 삼각 격자 점화식은 유도해서 확인합니다

#### 07 ε 전개와 윌슨-피셔 고정점

- **등급·모델**: L4 (유도 중심) · opus/xhigh · fable/xhigh · 묶음 4
- **선수**: 5, 6장. `qft` 11·12, `math-phys-grad` 14
- **절**: 1. 4차원 가까이에서만 되는 일 / 2. 1루프 흐름을 통계역학의 말로 / 3. 윌슨-피셔 고정점과 안정성 행렬 / 4. 임계 지수의 ε 전개 / 5. 고정점의 좌표는 약속, 지수는 물리 / 6. 높은 차수와 다시 더하기 / 7. 큰 N 극한 / 8. 2 + ε 전개 맛보기
- **미리 정한 `id`**: `eq-one-loop-flow-on` `thm-wilson-fisher-fixed-point` `eq-wilson-fisher-stability` `eq-epsilon-exponents-on` `eq-epsilon-second-order` `calc-wilson-fisher-exponents` `eq-fixed-point-scheme-table` **`thm-large-n-exponents`** `eq-large-n-gap-equation` **`eq-nonlinear-sigma-beta`** `code-epsilon-series-resummation`
- **새 용어·기호**: \(\varepsilon = 4 - d\), \(\varepsilon_2 = d - 2\)
- **내용의 뼈대**: 2·3절은 양자장론 11장(`eq-on-beta-function`, `eq-on-fixed-point`)과 12장(`eq-dimensionless-flow-equations`)의 결과를 `box math`로 받아 O(N)의 두 결합 흐름을 6장의 말로 읽음. 5절: \(\tilde m_*^2\)이 방법마다 다르고 \(\theta\)는 같음(표 E, 양자장론 11장 `ex-fixed-point-two-schemes`). 6절: \(\varepsilon^2\)까지의 값(표 E), 급수는 점근급수, 다시 더한 값은 표 L. 7절: 안장점으로 \(\nu = 1/(d - 2)\), \(\eta = 0\)(B 수준). 8절: 비선형 시그마 모형의 \(\beta\)와 자외 고정점(B 수준. 부호와 계수를 유도로 확인), 『점근적 안전성』 5장의 본보기
- **손 계산**: \(N = 1, 2, 3\)에서 \(\varepsilon = 1\)의 \(\nu\), \(\eta\)(표 E). 꿰는 예 W의 둘째 칸 \(\nu = 0.6\)
- **코드**: \(1/\nu\)와 \(\nu\)의 급수를 차수별로 더해 표 L과 견주고, 작은 파데 근사를 손으로 만든 함수로 계산
- **연습문제**: 입방 이방성이 있는 고정점, 감수율 지수 \(\gamma\)의 1차 값, 큰 \(N\)의 \(1/N\) 보정(문헌 인용), \(d = 2\)에서 \(N > 2\)인 모형의 점근적 자유(→ 22장)
- **받을 콜아웃**: `math-phys-grad` 14, `qm-grad` 10, `qft` 11·12
- **경계**: \(\beta\) 함수의 도형 계산을 되풀이하지 않습니다. fRG로 같은 값을 얻는 것은 15장 5절의 몫
- **함정**: \(\lambda\)(양자장론 책)와 \(\lambda_2 = \lambda/3\). 높은 차수의 계수는 확인한 것만(\(\tfrac{19}{162}\)는 양자장론 11장이 확인)

#### 08 양자 중력에 덜 쓰이는 것들

- **등급·모델**: L4 · opus/xhigh · fable/high · 묶음 5
- **선수**: 4, 6장
- **절**: 1. 1차 상전이와 상도표 / 2. 삼중 임계점과 다중 임계점 / 3. 코스털리츠-사울레스 전이 / 4. 양자 상전이 / 5. 동역학적 임계 현상 / 6. 몬테카를로 / 7. 고온 전개와 공형 부트스트랩
- **미리 정한 `id`**: `def-first-order-transition` `eq-landau-first-order` `def-tricritical-point` `eq-kosterlitz-thouless-estimate` `def-quantum-phase-transition` `eq-quantum-classical-mapping` `def-dynamic-exponent` `def-metropolis-algorithm` `eq-bootstrap-exponents` `calc-vortex-free-energy` `code-metropolis-ising`
- **새 용어·기호**: 동역학 지수 \(z\), 잠열
- **내용의 뼈대**: 절마다 (가) 무엇인가 (나) 가장 작은 계산 하나 (다) fRG나 양자 중력과 닿는 곳 한 문장. 2절: \(\varphi^6\)의 상위 임계 차원 3과 \(d < 3\)의 다중 임계 고정점(15·16장의 LPA가 봄). 4절: \(d\)차원 양자 계 ↔ \(d + z\)차원 고전 계. 6·7절: 표 L의 값이 **어떻게** 얻어지는지(유한 크기 스케일링, 눈금 차원의 범위를 좁히는 부등식). 7절의 부트스트랩은 C 수준
- **손 계산**: 소용돌이 하나의 에너지 \(\pi\mathcal J\ln(L/a)\)와 엔트로피 \(2\ln(L/a)\)에서 \(T_{\mathrm{KT}} \approx \pi\mathcal J/2\)
- **코드**: \(16\times16\) 이징 격자의 메트로폴리스(씨앗 고정, 바둑판 갱신). \(T = 2\mathcal J\)와 \(3\mathcal J\)에서 \(\lvert M\rvert\). 표 I의 정확한 값 \(0.9113\)과 통계 오차 안에서 견줌. **난수에 기대는 출력은 자리수를 낮춰 찍고 `assert`는 느슨하게**(판이 바뀌면 난수열이 달라질 수 있음)
- **연습문제**: 가로 장 이징 사슬과 2차원 이징의 대응(양자역학 18장의 전달 행렬), 임계 느려짐과 자기 상관 시간, 부트스트랩 값에서 지수 구하기
- **경계**: 정밀 값의 표 자체는 4장(보편성)과 20장(비교)에 있습니다. 이 장은 방법의 요약입니다
- **함정**: 분량은 다른 장과 같게 하되 절마다 완결되게. 코스털리츠-사울레스의 흐름 방정식은 적으려면 유도하거나 C 수준임을 밝힙니다

### 2부 정확한 재규격화군

#### 09 윌슨-폴친스키 방정식

- **등급·모델**: L5 · 집필 fable/high · 검토 fable/xhigh · 묶음 6
- **선수**: 6, 10, 11장. `qft` 12, `math-phys-grad` 18
- **절**: 1. 껍질을 얇게: 미분 꼴의 윌슨 RG / 2. 매끄러운 자르기와 윌슨 유효 작용 / 3. 폴친스키 방정식의 유도 / 4. 0차원에서 확인하기 / 5. 국소 퍼텐셜 근사 / 6. 윌슨 작용과 Γ_k의 관계 / 7. 왜 1PI 쪽으로 가는가
- **미리 정한 `id`**: `def-wilson-action-smooth-cutoff` `thm-polchinski-equation` `eq-polchinski-equation` `eq-wegner-houghton` `calc-polchinski-zero-dim` `eq-polchinski-lpa` `thm-wilson-action-legendre-relation` `eq-wilson-action-legendre-relation` `code-polchinski-zero-dim`
- **새 용어·기호**: 윌슨 작용 \(S_\Lambda^{\mathrm W}\)(이 장에서만), 자르기 함수 \(K_\Lambda(p^2)\)
- **내용의 뼈대**: 1절은 양자장론 12장의 `eq-local-potential-shell-flow`(날카로운 자르기)에서 출발. 3절: 분배 함수가 \(\Lambda\)에 기대지 않는다는 조건에서 유도(A 수준). 4절: 대학원 수리 18장 `eq-zero-dim-polchinski`를 링크하고 수치로 확인. 6절: \(\Gamma_k\)가 윌슨 작용의 르장드르 변환이라는 관계(B 수준, 0차원에서 수치 확인). 7절: 절단이 1PI 쪽에서 더 잘 듣는 까닭(나무 도형의 몫이 없다, 퍼텐셜의 뜻이 직접적이다)
- **손 계산**: 0차원 가우스 작용에서 폴친스키 방정식의 풀이
- **코드**: 0차원 4차 작용의 윌슨 작용을 적분으로 구해 방정식의 양변을 견줌(대학원 수리 18장의 코드와 같은 짜임)
- **받을 콜아웃**: `qft` 12
- **함정**: 폴친스키 LPA의 \(\nu\)를 적으려면 직접 계산하거나 원문에서 확인합니다(표 L의 "확인 필요"). 웨그너-호턴 방정식은 식과 이름만. 이 장은 10·11장이 쓰인 뒤에 쓰므로 \(\Gamma_k\)를 안다고 보고 씁니다(읽는 순서로는 9장이 먼저이므로 6절에서 10장을 "뒤에서 정의한다"고 링크)

#### 10 평균 유효 작용 Γ_k

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 1
- **선수**: 앞 책(`math-phys-grad` 18·19·21, `qm-grad` 19·20, `qft` 19). 5장은 없어도 됨(통계역학 쪽 읽기는 7절에서 5·6장을 계획 `id`로 링크)
- **절**: 1. 느린 모드에만 질량을 주는 법 / 2. W_k와 눈금에 기대는 평균 / 3. 고친 르장드르 변환 / 4. Γ_k의 적분 방정식과 두 극한 / 5. 볼록성과 대칭 / 6. 0차원과 양자역학에서 보기 / 7. Γ_k를 어떻게 읽는가
- **미리 정한 `id`**: **`def-regulator-term`** `eq-regulator-term-general` `thm-regulator-conditions` `def-scale-dependent-generating-functional` **`def-effective-average-action`** `eq-effective-average-action-definition` `eq-average-action-identities` `eq-average-action-integral-equation` **`thm-average-action-limits`** `thm-average-action-convexity` `thm-average-action-symmetry` `calc-free-field-average-action` `code-zero-dim-average-action`
- **새 용어·기호**: \(\Delta S_k\), \(R_k\), \(W_k\), \(\Gamma_k\), \(G_k\)(5-1 (나) 그대로)
- **내용의 뼈대**: 1절: 조절 함수의 세 조건과 각 조건이 보장하는 것(적외 정규화, \(k \to 0\)에서 \(\Gamma\), \(k \to \Lambda\)에서 \(S\)). 4절: \(e^{-\Gamma_k[\phi]} = \int\mathcal D\chi\,\exp\big(-S[\phi + \chi] + \int\tfrac{\delta\Gamma_k}{\delta\phi}\chi - \Delta S_k[\chi]\big)\)를 유도하고 \(R_k \to \infty\)에서 \(\chi\)가 얼어붙음을 보임. \(\Gamma_\Lambda = S\)에 붙는 단서(유한한 \(\Lambda\)에서의 보정)도 적음. 5절: 볼록한 것은 \(\Gamma_k + \Delta S_k\). \(\Delta S_k\)가 대칭이면 \(\Gamma_k\)도 대칭(대학원 수리 18장 `thm-linear-symmetry-effective-action`). 게이지 대칭은 그렇지 않음(→ 22장). 7절: \(\Gamma_k\)는 \(1/k\)보다 짧은 요동만 넣은 자유 에너지라는 읽기와 그 한계(블록 스핀과 정확히 같지는 않음)
- **손 계산**: 자유장에서 \(\Gamma_k = S + \tfrac12\operatorname{Tr}\ln(S^{(2)} + R_k) + \text{상수}\)이고 장에 기대는 부분은 \(k\)와 무관함
- **코드**: 0차원 \(\tfrac12\varphi^2 + \tfrac{\lambda}{24}\varphi^4\)에서 \(\Gamma_k(\phi)\)를 정의대로(적분과 르장드르 변환) 구해 \(k\)가 클 때 \(S\)로, \(k \to 0\)에서 \(\Gamma\)로 감을 확인(대학원 수리 18장 `def-scale-dependent-legendre`의 값과 같아야 함)
- **연습문제**: \(\delta\Gamma_k/\delta\phi = J - R_k\phi\), 상수 \(R_k = k^2\)(질량 항)일 때의 \(\Gamma_k\), 두 극한의 순서, 복소 장과 O(N)으로 넓히기
- **받을 콜아웃**: `math-phys-grad` 18·21, `qm-grad` 19·20, `qft` 5·7·19
- **경계**: 흐름 방정식은 11장의 몫입니다(같은 묶음). 이 장은 정의와 성질까지. 조절 함수의 모양과 문턱 함수는 12장
- **함정**: 앞 책 셋(대학원 수리 18장, 양자역학 20장, 양자장론 19장)이 같은 정의를 이미 적었습니다. 셋을 링크하고 \(d\)차원의 장에서 새로 나오는 것(적분 방정식, 극한의 조건, 대칭)에 분량을 씁니다

#### 11 Wetterich 방정식

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 1
- **선수**: 10장(같은 묶음. 5-1 (나)의 정의와 항등식을 그대로 씀). `math-phys-grad` 18·20, `qm-grad` 20
- **절**: 1. W_k의 흐름 / 2. Wetterich 방정식의 유도 / 3. 1루프 꼴이지만 정확하다 / 4. 초대각합: 여러 장과 페르미온 / 5. 도형으로 읽기와 Γ⁽ⁿ⁾의 위계 / 6. 이론 공간과 절단 / 7. 풀리는 예로 확인하기 / 8. 다른 정확한 흐름 방정식
- **미리 정한 `id`**: `eq-w-flow` **`thm-wetterich-equation`** **`eq-wetterich-equation`** `eq-one-loop-from-flow` `thm-wetterich-supertrace` `eq-flow-two-point` `eq-flow-four-point` **`def-theory-space`** **`def-truncation`** `def-projection-rule` `calc-zero-dim-vertex-flow` `code-zero-dim-vertex-hierarchy` `eq-callan-symanzik-limit`
- **새 용어·기호**: \(\operatorname{STr}\), \(\tilde\partial_t\)(조절 함수에만 듣는 미분. 쓰면 정의를 적음), 이론 공간, 절단, 투영
- **내용의 뼈대**: 2절은 한 줄씩(A 수준). 3절: 오른쪽에서 \(\Gamma_k^{(2)} \to S^{(2)}\)로 바꾸면 \(\partial_t\)의 1루프 유효 작용이 됨, 정확한 전파 함수가 들어가므로 모든 차수가 담김, 섭동 전개로 1루프를 되찾음. 4절: 장의 벌 \(\Phi\)와 5-1 (바)의 부호 표. 5절: \(\Gamma^{(2)}\)와 \(\Gamma^{(4)}\)의 흐름을 도형과 함께, \(\Gamma^{(n)}\)의 흐름에 \(\Gamma^{(n+2)}\)가 들어감. 6절: 이론 공간, 흐름의 궤적, 절단과 투영의 정의(**스칼라에 좁히지 않음**), 절단의 종류(미분 전개, 꼭짓점 전개)의 지도. 7절: 꿰는 예 T로 절단의 오차를 실제로 봄. 8절: 폴친스키(9장), 캘런-시만직 극한(\(R_k = k^2\). 양자역학 20장 `eq-callan-symanzik-exact`)
- **손 계산**: 0차원에서 \(u_2\), \(u_4\)의 흐름을 \(\lambda^2\)까지 풀어 표 T의 \(\Gamma^{(2)}\), \(\Gamma^{(4)}\)를 되찾음(대학원 수리 18장 `eq-zero-dim-vertex-flow`에서 출발)
- **코드**: 0차원 꼭짓점 위계를 \(\varphi^4\), \(\varphi^6\), \(\varphi^8\)에서 잘라 흘린 값과 적분으로 구한 정확한 값의 비교(\(\lambda\)가 작을 때와 클 때)
- **연습문제**: 복소 장의 흐름 방정식, \(\Gamma^{(3)}\)의 흐름, 2루프가 담겨 있음을 0차원에서 확인, 상수 이동 \(\Gamma_k \to \Gamma_k + c_k\)
- **받을 콜아웃**: `math-phys-grad` 18·19·20, `qm-grad` 20, `qft` 5·7·9·19
- **경계**: 0+1차원의 유도는 양자역학 20장 `thm-wetterich-qm`(\(\partial_k\)로 적힘)에 있습니다. 이 장은 \(d\)차원과 초대각합으로 넓힌 유도를 하고, 같은 줄을 되풀이하지 않도록 차이를 밝힙니다. 조절 함수의 선택과 문턱 함수는 12장, 실제 절단 계산은 13·15장
- **함정**: 방정식의 이름은 "Wetterich 방정식". 대각합 안의 순서와 \(\partial_tR_k\)의 자리. \(\phi\)를 고정한 미분

#### 12 조절 함수

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 2
- **선수**: 10, 11장. `math-phys-grad` 21
- **절**: 1. 세 조건과 모양 함수 / 2. 자주 쓰는 조절 함수 / 3. 문턱 함수 / 4. 리팀 조절 함수의 닫힌 꼴 / 5. 보편적인 것과 그렇지 않은 것 / 6. 최적화 / 7. 조절 함수와 대칭
- **미리 정한 `id`**: `def-shape-function` `eq-regulator-with-z` `eq-regulator-catalogue` **`def-threshold-function`** `eq-threshold-recursion` **`eq-threshold-litim`** **`eq-threshold-q-functional`** **`thm-threshold-universal-values`** **`def-optimized-regulator`** `eq-optimization-gap` `calc-threshold-litim` `code-threshold-exponential`
- **새 용어·기호**: \(r(y)\), \(l_n^d(w; \eta)\), \(v_d\), \(C_d\)(5-1 (라) 그대로)
- **내용의 뼈대**: 2절의 목록: 리팀, 지수형, 날카로운 자르기(극한으로), 거듭제곱 꼴, 질량 꼴 \(R_k = k^2\)(캘런-시만직. 자외를 자르지 못함). 표로 장단점. 3절: 정의, 점화식, \(w \to \infty\)에서 \(l_n^d \to 0\)(무거운 모드의 분리), \(\eta\)가 들어가는 자리. 4절: 5-1 (라)의 닫힌 꼴과 Q-범함수와의 관계(『점근적 안전성』이 Q-범함수로 계산하므로 두 말을 잇는 식이 꼭 있어야 함). 5절: \(l_n^{2n}(0) = 1\)에서 \(d = 4\) 1루프 \(\beta\)의 보편성(양자장론 19장 `ex-regulated-coupling-beta`가 한 조절 함수로 한 것을 일반화), 고정점의 좌표는 비보편. 6절: 리팀의 기준(간극 \(\min_z P_k(z)/k^2\)을 가장 크게)과 최소 민감도 원리의 예고(20장). 7절: 조절 항과 게이지·카이랄 대칭(21·22장), \(Z_k\)를 곱한 조절 함수와 배경에 기대는 조절 함수의 예고
- **손 계산**: 리팀의 \(l_0^d\), \(l_1^d\), \(l_2^d\)를 적분으로(표 R). \(\eta \ne 0\)의 인수 \(1 - \eta/(d + 2)\)
- **코드**: 지수형의 \(l_n^d(0)\)를 수치 적분해 표 R의 닫힌 값(\(\pi^2/6\), \(\sqrt\pi/2\), \(2\ln2\), \(2\zeta(3)\))과 보편 값 \(l_1^2 = l_2^4 = 1\)을 확인. mpmath나 `scipy.integrate.quad`
- **연습문제**: 날카로운 자르기의 \(l_0^d\)와 로그(양자장론 12장의 껍질 흐름과 같은 꼴), 거듭제곱 조절 함수, \(d = 1\)로 가져가 양자역학 20장의 식 되찾기, \(Q_{d/2}\)로 쓴 대각합(→ 『점근적 안전성』 9장)
- **받을 콜아웃**: `math-phys-grad` 21(조건의 근거, 모양을 고르는 기준, 문턱 함수의 관례), `qm-grad` 20, `qft` 9
- **경계**: Q-범함수의 정의와 보편 값의 증명은 대학원 수리 21장. 최적화의 수치 비교는 20장
- **함정**: \(v_d\), \(C_d\), \(K_d\) 세 이름(5-1 (라)). BTW의 \(l_n^d\)에는 \(n + \delta_{n0}\)이 들어 있습니다. \(R_k = Z_kk^2r\)에서 \(\partial_tR_k\)의 \(-\eta\) 항

### 3부 계산의 원리

#### 13 손 계산에서 코드로

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 3
- **선수**: 11, 12장. `math-phys-grad` 18·21
- **절**: 1. 계산의 일곱 단계 / 2. 전개와 헤세 / 3. 블록으로 나누기 / 4. 대각합 / 5. 투영 / 6. 고정점과 안정성 행렬 / 7. 흐름을 적분하기 / 8. 검증과 코드의 틀
- **미리 정한 `id`**: **`def-seven-steps`** `eq-on-quartic-ansatz` `calc-hessian-blocks-on` `eq-radial-goldstone-projectors` `eq-trace-litim-on` `eq-beta-functions-quartic` `calc-fixed-point-quartic` `eq-fixed-point-quartic` `eq-stability-quartic` `code-beta-functions-sympy` `code-fixed-point-stability` `code-flow-integration`
- **새 용어·기호**: 일곱 단계의 이름(1-2절), \(M\)차 절단
- **내용의 뼈대**: 본보기는 **O(N) \(\varphi^4\)의 원점 절단**(\(U_k = \bar\lambda_1\rho + \tfrac12\bar\lambda_2\rho^2\), \(d = 3\), 리팀)입니다. 2절: 대학원 수리 18장의 `calc-hessian-phi4`, `eq-hessian-on-model`에서 출발. 3절: \(N = 2\)의 \(2\times2\) 헤세를 손으로 대각화하고 반지름·골드스톤 사영 연산자로 일반화. 4절: 대학원 수리 21장 `eq-flat-flow-trace-litim`. 5절: \(\rho\)의 거듭제곱으로 읽어 표 P의 \(\beta_1\), \(\beta_2\). 6절: 표 P의 닫힌 고정점과 \(\theta\). 7절: `solve_ivp`로 흐름, 대칭 상과 깨진 상, 임계 조율. 8절: 1-2절의 표준 점검(가우스 고정점에서 \(\theta = 2, 1\). \(d = 4\)에서 \(\partial_t\lambda_2 = (N + 8)\lambda_2^2/(16\pi^2)\), 곧 양자장론 11장의 \(\beta\)), SymPy와 NumPy의 몫 나누기, 브라우저와 로컬
- **손 계산**: \(N = 1\): \(\lambda_{1*} = -\tfrac1{13}\), \(\lambda_{2*} = 2.58757\), \(\nu = 0.542722\). \(N = 2\): \(-\tfrac1{11}\), \(0.551488\)(표 P)
- **코드**: (1) 작용의 가정에서 SymPy로 헤세 → 대각합 → 투영을 해 \(\beta_1\), \(\beta_2\)를 만들고 손 계산의 식과 같음을 `assert` (2) 고정점과 안정성 행렬의 수치(NumPy만) (3) 흐름의 적분과 임계 조율
- **연습문제**: \(d = 4 - \varepsilon\)로 가져가 표 E의 값, \(\varphi^6\)을 더한 절단(→ 16장), 지수형 조절 함수로 바꾸면 달라지는 것(→ 20장), 같은 단계가 중력에서 무엇이 되는가(→ 『점근적 안전성』 8·9장. 말로만)
- **받을 콜아웃**: `math-phys-grad` 21(대각합 단계)
- **경계**: LPA의 일반 유도와 성질은 15장, 높은 차수와 수렴은 16장. 이 장은 가장 작은 절단으로 **단계의 원리**를 보입니다
- **함정**: 이 절단의 \(\nu = 0.54\)는 나쁜 근사입니다(정확한 값 0.63). "단계를 보이려는 것이지 좋은 값이 아니다"를 밝힙니다. 코드 상자의 SymPy는 `series`로 작게

#### 14 Claude와 함께 계산하기

- **등급·모델**: L4 · opus/xhigh · fable/high · 묶음 4
- **선수**: 13장
- **절**: 1. 짠 사람이 누구든 검증 없는 코드는 블랙박스다 / 2. 유도를 작은 함수로 쪼개기 / 3. 손 계산 값으로 단위 시험 / 4. 서로 다른 두 방법 / 5. 극한 점검 / 6. 문헌 수치 대조 / 7. 흔한 실수 목록 / 8. 사례: φ⁶ 절단을 맡겨 보기
- **미리 정한 `id`**: **`def-verification-checklist`** `eq-unit-test-values` `def-cross-validation` `eq-limit-checks` `eq-literature-conversion` `calc-unit-test-design` `code-beta-function-tests` `code-planted-bug`
- **새 용어·기호**: 단위 시험, 교차 검증(일반 용어. 병기)
- **내용의 뼈대**: 1-2절의 표준 점검 (가)~(사)를 정의하고 하나씩 실제 값으로 보입니다. 3절: 표 P의 유리수 값이 시험 값. 4절: 원점 전개와 최솟값 전개, 다항식과 사격법. 5절: 가우스 고정점, 1루프, \(\varepsilon \to 0\), 큰 \(N\). 6절: 5-5절의 사전(\(\lambda_2 = \lambda/3\), \(C_d\)의 흡수, 조절 함수). 7절: \(\rho = \tfrac12\phi^2\)의 2, \(\partial_k\)와 \(k\,\partial_k\), \(t\)의 부호, \(v_d\)와 \(C_d\), \(\partial_tR_k\)의 \(\eta\), 가짜 고정점, 수렴하지 않은 뉴턴 방법, 반올림. 8절: 실제로 일을 맡기고 시험으로 심어 둔 오류(인수 2)를 잡는 과정을 보임
- **손 계산**: 시험 값의 설계: \(M = 3\) 원점 절단에서 \(\lambda_{1*} = -\tfrac17\)(표 P)
- **코드**: \(\beta\) 함수를 만드는 함수에 대한 `assert` 묶음. 오류를 심은 함수가 어느 시험에서 걸리는지
- **연습문제**: 독자가 직접 AI에게 맡겨 볼 과제(→ 16·18장의 계산), 시험이 놓치는 오류의 예
- **경계**: 새 물리 결과를 내지 않습니다. 13장의 결과와 표 P·E의 값만 씁니다. AI 도구의 이름과 사용법은 금방 낡으므로 적지 않고, 검증의 원리만 씁니다
- **함정**: 대화 예시는 지어낸 것임을 밝히고 짧게. 이 장도 코드 출력은 실제 실행 결과여야 합니다

### 4부 근사

#### 15 국소 퍼텐셜 근사

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 2
- **선수**: 11장, 12장(같은 묶음. 5-1 (라)의 문턱 함수만 씀). `math-phys-grad` 18·21, `qm-grad` 20, `qft` 11·12
- **절**: 1. LPA의 가정 / 2. 퍼텐셜의 흐름 방정식 / 3. 무차원 변수와 고정점 방정식 / 4. 가우스 고정점과 그 둘레 / 5. 약한 결합: 1루프와 ε 전개 / 6. 큰 N 극한 / 7. 윌슨-피셔 고정 함수의 모습 / 8. 깨진 상과 볼록성
- **미리 정한 `id`**: `def-lpa-ansatz` **`thm-lpa-flow`** `eq-lpa-flow-threshold` `eq-lpa-flow-litim-on` **`eq-lpa-dimensionless`** `eq-lpa-fixed-point-equation` `thm-gaussian-fixed-point-spectrum` `eq-lpa-one-loop-limit` `eq-lpa-epsilon-limit` `thm-lpa-large-n` `eq-fixed-function-asymptotics` `calc-lpa-hessian-on` `code-gaussian-eigenperturbations` `code-lpa-large-n`
- **새 용어·기호**: \(U_k(\rho)\), \(u(\tilde\rho)\), \(\tilde\rho\)(5-1 (다)), 고정 함수
- **내용의 뼈대**: 2절: \(\partial_tU_k = 2v_dk^d\big[(N - 1)\,l_0^d\big(\tfrac{U_k'}{k^2}\big) + l_0^d\big(\tfrac{U_k' + 2\rho U_k''}{k^2}\big)\big]\), 리팀이면 \(C_dk^{d+2}\big[\tfrac{N-1}{k^2 + U_k'} + \tfrac{1}{k^2 + U_k' + 2\rho U_k''}\big]\). \(d = 1\), \(N = 1\)이면 양자역학 20장의 `eq-lpa-flow-litim`. 3절: 표 W 머리의 식. 4절: 선형화의 고유 함수는 다항식이고 \(\theta_n = d - n(d - 2)\). 5절: \(d = 4\)에서 \(\partial_t\lambda_2 = (N + 8)\lambda_2^2/(16\pi^2)\)(조절 함수와 무관), \(d = 4 - \varepsilon\)에서 표 E. 6절: \(N \to \infty\)에서 \(u'\)의 흐름이 1계 PDE가 되어 특성 곡선으로 풀림, \(\nu = 1/(d - 2)\). 7절: \(2 < d < 4\)에서 고정 함수의 모습, \(\tilde\rho \to \infty\)에서 \(u \propto \tilde\rho^{d/(d-2)}\), 해가 왜 띄엄띄엄 있는지(수치는 17장). 8절: \(u' \to -1\)의 극을 넘지 못하고 안쪽이 평평해짐(양자역학 20장 `eq-lpa-convexity`)
- **손 계산**: \(N = 2\)의 헤세와 대각합(13장의 것을 함수 \(U_k\)로 일반화). 가우스 고정점의 첫 두 고유 함수
- **코드**: (1) 가우스 고정점 둘레의 고유 다항식과 \(\theta_n\)을 수치로 확인 (2) 큰 \(N\)의 고정점 방정식을 풀어 \(\nu = 1\) 확인(\(d = 3\))
- **연습문제**: \(d = 2.5\)의 다중 임계 고정점이 있는 까닭(→ 16장), 날카로운 자르기의 LPA(양자장론 12장의 식과 같음), \(d = 4\)의 자명성, LPA가 \(\eta = 0\)인 까닭(→ 18장)
- **받을 콜아웃**: `math-phys-grad` 3·18·19·21, `qm-grad` 20, `qft` 1·7·10·12·20
- **경계**: 다항식 절단의 수치와 수렴은 16장, 고정 함수의 수치와 PDE는 17장. 13장(같은 책의 앞 장, 다음 묶음)이 가장 작은 절단을 하므로 이 장은 함수 전체의 방정식과 극한에 분량을 씁니다
- **함정**: \(U'\)는 \(\rho\) 미분. 양자장론 11장의 `eq-lpa-beta-any-dimension`은 \(\lambda = 3\lambda_2\)로 쓴 같은 식(\(6C_d\lambda^2 \leftrightarrow 18C_d\lambda_2^2\), \(N = 1\))

#### 16 다항식 근사와 고정점

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 3
- **선수**: 15장. 13장(같은 묶음. 표 P의 \(M = 2\) 원점 절단만 씀)
- **절**: 1. 원점 둘레의 전개 / 2. 가장 작은 경우를 손으로 / 3. 최솟값 둘레의 전개 / 4. 안정성 행렬과 임계 지수 / 5. 차수를 올리면 / 6. 가짜 고정점 / 7. O(N)과 차원 / 8. 흐름도
- **미리 정한 `id`**: `eq-origin-expansion` `eq-beta-functions-origin` `eq-minimum-expansion` `eq-beta-functions-minimum` **`calc-minimum-truncation-fixed-point`** `eq-minimum-truncation-fixed-point` `eq-truncation-exponents-table` **`def-spurious-fixed-point`** `eq-on-truncation-table` `code-polynomial-truncation` `code-truncation-convergence` `code-flow-diagram-kappa-lambda`
- **새 용어·기호**: \(\lambda_n\), \(\kappa\), \(w = 2\kappa\lambda_2\), 가짜 고정점
- **내용의 뼈대**: 1절: \(\beta_n\)에 \(\lambda_{n+1}\)이 들어가는 구조, \(\beta_n = 0\)을 차례로 풀어 \(\lambda_{M+1}(\lambda_1) = 0\)의 근을 찾는 법(뉴턴 방법이 가우스 고정점으로 떨어지는 것을 피함). 3절: \(\kappa\)의 흐름은 \(u'(\kappa) = 0\)을 \(t\)로 미분해 얻음. 5절: 표 P 전체. 6절: 가려내는 기준(차수를 올려도 남는가, 관련 방향의 수, 결합의 크기). 7절: \(N = 2, 3, 4\)(표 P·W), 큰 \(N\), \(d\)를 바꾸면. 8절: \((\kappa, \lambda_2)\) 평면의 흐름도와 임계선. **이 그림이 『점근적 안전성』 10장의 \((g, \lambda)\) 흐름도의 본보기**
- **손 계산**: \(M = 2\) 최솟값 절단: \(w_* = \tfrac12\), \(\kappa_* = 2/(9\pi^2)\), \(\lambda_{2*} = 9\pi^2/8\), \(B\)의 고윳값 \(-2\)와 \(\tfrac13\), \(\nu = \tfrac12\)(표 P). \(M = 3\) 원점 절단의 \(\lambda_{1*} = -\tfrac17\)
- **코드**: (1) \(\beta_n\)을 급수 연산으로 만드는 함수(SymPy 없이 NumPy의 급수 곱과 역수) (2) \(M = 2 \ldots 8\)의 \(\nu\)(표 P. 브라우저에서 1초 안) (3) 흐름도의 화살표 자료
- **연습문제**: \(N = 2\)에서 \(w_* = \sqrt3 - 1\), 3차 최솟값 절단의 복소 지수(→ 『점근적 안전성』 10장의 \(\theta' \pm i\theta''\)), 가짜 고정점 하나를 찾아 기준으로 가려내기
- **받을 콜아웃**: `math-phys-grad` 18, `qft` 12
- **경계**: 정확한 LPA 값(\(0.649562\))은 17장이 사격법으로 얻습니다. 이 장은 표 W의 값을 "17장의 값"으로 인용
- **함정**: 수렴은 단조롭지 않습니다. "차수를 올리면 좋아진다"고 쓰지 않습니다. 높은 \(M\)의 \(\lambda_n\)은 매우 커지므로 배정밀도의 한계를 밝힙니다

#### 17 퍼텐셜 전체의 수치 흐름

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 4
- **선수**: 15, 16장. `qm-grad` 20
- **절**: 1. 고정점 방정식은 경곗값 문제다 / 2. 사격법 / 3. 고유 섭동과 임계 지수 / 4. 흐름 PDE를 격자에서 풀기 / 5. 임계 조율과 스케일링 / 6. 깨진 상과 볼록성의 수치 / 7. 스펙트럼 방법 / 8. 수치 안정성과 요즘의 방법
- **미리 정한 `id`**: `eq-fixed-point-ode` **`calc-shooting-fixed-function`** **`code-fixed-function-shooting`** `eq-eigenperturbation-ode` `thm-eigenperturbation-quantization` `code-eigenperturbation-shooting` **`code-potential-flow-grid`** `eq-critical-tuning-scaling` `code-chebyshev-fixed-function` `eq-flow-conservative-form`
- **새 용어·기호**: \(v(\tilde\phi)\), \(\sigma\), 사격법, 고유 섭동
- **내용의 뼈대**: 1절: 2계 상미분 방정식이지만 끝까지 가는 해는 띄엄띄엄(매개변수 세기). 2절: 표 W의 식으로 \(\sigma\)를 이분법. 3절: 고유 섭동의 방정식(\(N = 1\), \(d = 3\): \(\delta'' = \tfrac{(1 + v_*'')^2}{C_3}\big[(\theta - 3)\delta + \tfrac12\tilde\phi\,\delta'\big]\), \(\delta v \propto k^{-\theta}\delta(\tilde\phi)\)로 적을 때), 큰 \(\tilde\phi\)에서 거듭제곱으로 자라는 해만 허용. 4절: 선의 방법, \(u'\)의 방정식으로 쓰면 보존 꼴. 5절: \(\kappa_\Lambda\)를 조율해 고정점 곁에 머무는 시간과 \(\lvert\delta\kappa\rvert^{\nu}\)로 \(\nu\)를 다시 얻음(셋째 방법). 7절: 체비쇼프 점 위의 풀이. 8절: 불연속 갤러킨(arXiv:1903.09503, 2108.02504), 유사 스펙트럼(arXiv:1502.07511)의 요약(C 수준)
- **손 계산**: 원점 둘레의 급수 첫 항들(\(v(0)\), \(v''(0) = \sigma\), \(v''''(0)\)의 관계)
- **코드**: (1) \(N = 1\) 사격법: \(\sigma_* = -0.186064\)(표 W) (2) 고유 섭동: \(\nu = 0.649562\), \(\omega = 0.655746\) (3) 격자 위의 흐름과 임계 조율. 상자마다 로컬 3초 안(이분법의 횟수와 허용 오차를 줄여 맞춤)
- **연습문제**: O(N)의 사격법(표 W. 시작점 \(\tilde\rho_0 \le 0.005\)), 큰 \(\tilde\phi\) 쪽에서 쏘기, 양자역학 20장의 격자 흐름과 견주기, 같은 방법으로 \(f(R)\)의 고정 함수(→ 『점근적 안전성』 12장. 말로만)
- **받을 콜아웃**: `qm-grad` 20, `qft` 1·7
- **함정**: 사격법의 분류는 끝날 때 \(v'\)의 부호(표 W). 사건 검출로 나누면 양쪽이 같은 부호가 나옵니다. 최근 방법의 논문은 확인한 번호만

#### 18 미분 전개

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 4
- **선수**: 12, 15, 16장. `qm-grad` 19·20
- **절**: 1. 미분의 수로 전개하기 / 2. 이상 차원 η / 3. LPA′ / 4. η를 구하는 투영 / 5. 가장 작은 경우: (κ, λ₂) 절단 / 6. LPA′의 결과 / 7. O(∂²)와 그 위 / 8. 미분 전개가 듣지 않는 곳
- **미리 정한 `id`**: `def-derivative-expansion` `eq-derivative-expansion-ansatz-on` **`def-anomalous-dimension-flow`** `eq-eta-definition` **`thm-lpa-prime-flow`** `eq-lpa-prime-dimensionless` `thm-eta-projection` `eq-eta-litim-ising` `eq-eta-litim-goldstone` `calc-eta-quartic-truncation` `eq-lpa-prime-results-table` `code-eta-kernel-check` `code-lpa-prime-fixed-point`
- **새 용어·기호**: \(Z_k\), \(\eta\), \(Z_k(\rho)\), \(Y_k(\rho)\), LPA′, \(m_{n,m}^d\)
- **내용의 뼈대**: 1절: \(\Gamma_k = \int_x\big[U_k(\rho) + \tfrac12Z_k(\rho)(\partial\phi_a)^2 + \tfrac14Y_k(\rho)(\partial\rho)^2\big] + O(\partial^4)\), 조절 함수가 \(p \lesssim k\)만 남기므로 전개가 들음. 2절: \(\eta = -\partial_t\ln Z_k\)가 고정점에서 통계역학의 \(\eta\)임(\(G(p) \propto p^{-2+\eta}\))을 눈금 바꿈으로 보임. 3절: 표 W 머리의 흐름(인수 \(1 - \eta/(d + 2)\)와 \(d - 2 + \eta\)). 4절: \(\partial_t\Gamma_k^{(2)}(p)\)의 \(p^2\) 계수. \(N = 1\)은 반지름 모드, \(N \ge 2\)는 골드스톤 모드에서 \(Z_k\)를 정의(표 W의 두 식. 이어지지 않음). 7절: \(O(\partial^2)\) 방정식의 짜임(B 수준)과 표 L의 값(C 수준). 8절: 큰 운동량(→ 19장), 리팀 조절 함수의 비해석성과 \(O(\partial^4)\), 2차원
- **손 계산**: \(M = 2\) 절단의 \(\eta = \tfrac{3}{\pi^2}\kappa\lambda_2^2/(1 + w)^4\)와 고정점 \(\eta = 0.099328\)(표 W)
- **코드**: (1) 핵 \(I(p)\)의 수치 적분으로 \(p^2\) 계수를 확인(표 W의 점검 값. 1차원 적분 둘로 줄여 1초 안) (2) LPA′ 고정점과 지수(표 W: \(\eta_* = 0.11198\), \(\nu = 0.62721\))
- **연습문제**: O(N)의 LPA′(표 W), 큰 \(N\)에서 \(\eta \to 0\), \(\varepsilon\) 전개의 \(\eta\)와 견주기(LPA′은 \(\varepsilon^2\) 계수를 정확히 주지 않음을 확인), 꿰는 예 W의 사다리 그리기
- **받을 콜아웃**: `qm-grad` 20(`eq-lpa-prime-ansatz`, `eq-one-loop-kinetic-coefficient`), `qft` 10·11
- **함정**: LPA′의 \(\eta = 0.112\)는 정확한 값 \(0.0363\)의 세 배입니다. "\(\nu\)는 좋아지고 \(\eta\)는 거칠다"를 숨기지 않습니다. \(N = 1\)과 \(N \ge 2\)의 식을 섞지 않습니다

#### 19 꼭짓점 전개와 운동량 의존성

- **등급·모델**: L5 (최근 연구) · 집필 **fable/xhigh** · 검토 fable/xhigh · 묶음 7
- **선수**: 11, 18장
- **절**: 1. 꼭짓점 전개 / 2. 두 점 함수의 흐름 / 3. 운동량에 기대는 자체 에너지 / 4. BMW 근사 / 5. 폼팩터 / 6. 실시간과 스펙트럼 함수 맛보기 / 7. 최근 동향
- **미리 정한 `id`**: **`def-vertex-expansion`** `eq-vertex-expansion` `eq-two-point-flow-momentum` `calc-two-point-flow-diagrams` `eq-self-energy-kernel` `def-bmw-approximation` **`def-form-factor`** `eq-form-factor-ansatz` `code-self-energy-momentum`
- **새 용어·기호**: \(\Gamma_k^{(n)}(p_1, \ldots)\), \(\Sigma_k(p)\), 폼팩터 \(f_k(-\partial^2)\)
- **내용의 뼈대**: 1절: \(\Gamma_k\)를 장의 거듭제곱으로 전개, 위계를 닫는 법. 2·3절: 깨진 상에서 \(\partial_t\Gamma_k^{(2)}(p)\)의 두 도형, 핵 \(I(p)\)를 모든 \(p\)에서 수치로(작은 \(p\)에서 18장의 \(\eta\), 큰 \(p\)에서 줄어듦). 4절: BMW의 생각(고리 운동량이 \(k\) 아래로 잘리므로 꼭짓점의 고리 운동량을 0으로 둠)과 결과(C 수준, arXiv:hep-th/0512317, 0901.0128, 1110.2665에서 확인한 값만). 5절: \(\tfrac12\phi\,f_k(-\partial^2)\,\phi\) 꼴의 절단이 미분 전개를 모두 더한 것임, 중력의 \(R\,f(\Box)R\)로 이어짐(arXiv:1907.02903). 6절: 해석적 연속의 어려움(C 수준). 7절: 최근 2~3년의 arXiv. 기획 때 존재를 확인한 것: 2611.18025, 2608.25103, 2412.16388, 1801.03118, 1903.07388. **집필자가 원문을 직접 읽고** 고릅니다
- **손 계산**: \(\partial_t\Gamma_k^{(2)}\)의 도형과 조합 인수(0차원 `eq-zero-dim-vertex-flow`와 맞춤)
- **코드**: \(d = 3\)에서 \(I(p)\)의 수치 적분과 작은 \(p\) 극한(표 W의 점검 값)
- **받을 콜아웃**: `qft` 5·7
- **함정**: 최근 논문은 초록만 보고 쓰지 않습니다. 수치를 인용하면 판(v 번호)을 적습니다. "폼팩터"의 뜻이 산란의 폼팩터와 다름을 밝힙니다

#### 20 근사와 오차의 검산

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 6
- **선수**: 16, 17, 18장. `math-phys-grad` 14
- **절**: 1. 무엇이 오차를 만드는가 / 2. 다항식 차수와 수치 정밀도 / 3. 조절 함수 의존성과 최소 민감도 원리 / 4. 미분 전개는 수렴하는가 / 5. 오차 막대를 붙이는 법 / 6. O(N) 모형의 성적표 / 7. 점근적 안전성 계산에 주는 교훈
- **미리 정한 `id`**: `eq-error-sources` **`def-principle-of-minimal-sensitivity`** `eq-regulator-family-alpha` `eq-derivative-expansion-convergence` **`def-truncation-error-estimate`** `eq-on-exponents-comparison` `calc-error-bar-estimate` `code-regulator-dependence-lpa`
- **새 용어·기호**: 진폭 \(\alpha\), 최소 민감도
- **내용의 뼈대**: 3절: \(R_k = \alpha k^2r(y)\)로 \(\nu(\alpha)\)를 그려 극값을 고름. 표 L의 조절 함수별 LPA 값. 4·5절: De Polsi 외의 논거(이웃 차수의 비 \(\tfrac19\)~\(\tfrac14\))와 오차 막대의 규칙(표 L 아래). 6절: 표 L 전체에 이 책이 직접 계산한 LPA, LPA′(표 W)을 나란히. 꿰는 예 W의 사다리를 그림으로. 7절: 옮겨 갈 수 있는 것(절단의 사다리, 조절 함수와 게이지 의존성을 재는 습관)과 없는 것(견줄 정확한 값이 없음). 『점근적 안전성』 10·19장
- **손 계산**: \(\nu\)의 \(O(\partial^2)\)와 \(O(\partial^4)\) 값에서 오차 막대(표 L 아래의 예)
- **코드**: 리팀 족 \(\alpha(1 - y)\Theta(1 - y)\)에서 \(M = 2\) 최솟값 절단이나 사격법으로 \(\nu(\alpha)\)를 구해 극값을 찾음. 기대 값은 집필자가 계산(표 L: 최소 민감도에서 \(0.64956\). 극값이 \(\alpha = 1\)인지는 **확인 필요**)
- **받을 콜아웃**: `math-phys-grad` 14, `qm-grad` 10·20(섭동급수에 기대지 않는 방법의 첫 시험), `qft` 11
- **함정**: 표 L 아래의 주의 1·2를 반드시 확인합니다. 문헌 값은 원문에서 다시 읽고 판을 적습니다. 이 책이 계산하지 않은 값(\(O(\partial^2)\) 이상)을 계산한 것처럼 쓰지 않습니다

### 5부 페르미온과 게이지 이론

#### 21 페르미온과 유카와 계

- **등급·모델**: L5 · fable/high · fable/xhigh · 묶음 5
- **선수**: 11, 12, 15, 18장. `math-phys-grad` 20, `qft` 8·19
- **절**: 1. 그라스만 장과 초대각합의 부호 / 2. 페르미온의 조절 함수 / 3. 그로스-네뷰 모형과 부분 보손화 / 4. 유카와 계의 절단과 초헤세 / 5. 퍼텐셜, 유카와 결합, 이상 차원의 흐름 / 6. 큰 N_f 극한 / 7. 그로스-네뷰 고정점 / 8. 물질이 있는 흐름이 가르치는 것
- **미리 정한 `id`**: **`thm-supertrace-sign-rule`** `def-fermion-regulator` `eq-fermion-regulator-litim` `def-gross-neveu-model` `eq-gross-neveu-yukawa-ansatz` `calc-fermion-loop-potential` **`thm-yukawa-flow`** `eq-yukawa-potential-flow` `eq-yukawa-coupling-flow` `eq-yukawa-anomalous-dimensions` `eq-large-nf-fixed-point` `eq-gross-neveu-fixed-point-table` `code-gross-neveu-fixed-point`
- **새 용어·기호**: 5-1 (사) 전부. \(N_f\), \(d_\gamma\), \(h^2\), \(\eta_\sigma\), \(\eta_\psi\), \(l_0^{(F)d}\), \(l_{1,1}^{(FB)d}\), \(m_4^{(F)d}\), \(m_{1,2}^{(FB)d}\)
- **내용의 뼈대**: 1절: 대학원 수리 20장의 `def-supertrace`, `thm-super-gamma2-inverse`와 양자장론 8장의 `thm-fermion-loop-sign`을 받아 5-1 (바)의 표를 정리로. 2절: 질량 꼴의 조절 항은 카이랄 대칭을 깨므로 \(i{\mathrlap{/}p}\,r_\psi\) 꼴. 3절: \((\bar\psi\psi)^2\)를 \(\sigma\)로 바꿈(5장의 허버드-스트라토노비치와 같은 손질), 이산 카이랄 대칭. 5절: 표 G의 흐름. 페르미온 고리의 몫 \(-2d_\gamma N_fv_d\,l_0^{(F)d}\)는 A 수준으로 유도, \(h^2\)과 \(\eta\)의 흐름은 B 수준(문턱 함수의 꼴은 표 G, 유도의 길을 적음). 6절: \(\eta_\sigma = 4 - d\), \(N_fh_*^2 = 3\pi^2/5\). 7절: 표 G(\(N_f = 2\)), 문헌과의 비교는 확인한 값만. 8절: 페르미온은 퍼텐셜을 보손과 반대로 민다(양자장론 8장 `ex-top-quark-pulls-potential`), 중력-물질 계산의 예고(『점근적 안전성』 14·15장)
- **손 계산**: 상수 \(\sigma\) 배경에서 페르미온의 대각합: \(d = 3\), 리팀에서 \(\partial_tu \ni -\tfrac{d_\gamma N_f}{6\pi^2}\big(1 - \tfrac{\eta_\psi}{4}\big)\tfrac{1}{1 + 2h^2\tilde\rho}\)
- **코드**: \(\rho^2\)까지의 절단에서 고정점과 \(\theta\)(표 G의 첫 줄)를 풀고, \(\rho^3\)으로 넓힘
- **받을 콜아웃**: `math-phys-grad` 4·5·20, `qm-grad` 15·16, `qft` 2·8·19
- **함정**: 이 책의 \(h^2\)과 Braun 외의 \(h^2\)은 \(N_f\)배 다릅니다. 그 논문의 \(\lambda_2\)는 이 책의 \(\lambda_1\). \(d = 3\)의 감마 행렬(4성분 가약 표현)과 유클리드 부호는 양자장론 19장 `def-euclidean-gamma-matrices`. 작은 \(N_f\)의 원점 절단은 수렴이 느립니다(표 G)

#### 22 게이지 이론의 FRG

- **등급·모델**: L5 (최근 연구) · 집필 **fable/xhigh** · 검토 fable/xhigh · 묶음 5
- **선수**: 11, 12장. `qft` 15~17·19, `math-phys-grad` 21
- **절**: 1. 조절 함수는 게이지 대칭을 깬다 / 2. 수정된 슬라브노프-테일러 항등식 / 3. 배경장 방법과 Γ_k[a, Ā] / 4. 배경장 근사와 분리 와드 항등식 / 5. 양-밀스의 1루프 β / 6. 1루프 너머 / 7. 다른 길들 / 8. 중력으로
- **미리 정한 `id`**: `eq-regulator-gauge-variation` **`thm-modified-slavnov-taylor-flow`** `eq-gluon-mass-msti` **`def-background-average-action`** `eq-background-regulator` **`def-background-field-approximation`** **`thm-split-ward-identity`** `calc-yang-mills-flow-trace` **`thm-yang-mills-flow-one-loop`** `eq-yang-mills-eta` `eq-yang-mills-beta-resummed` `code-yang-mills-flow-coefficients`
- **새 용어·기호**: 5-1 (아). 요동장 \(a_\mu\), 배경장 \(\bar A_\mu\), \(\eta_A\)
- **내용의 뼈대**: 1·2절: 양자장론 16장의 `thm-modified-ward-identity-mass`, `eq-modified-slavnov-taylor-form`, `ex-regulator-photon-mass`를 받아, 조절 항이 만드는 오른쪽 변이 \(k \to 0\)에서 사라짐과 흐름이 항등식을 지킴을 적음(B 수준). 3절: 배경 게이지와 \(R_k(-\bar D^2)\)로 배경 게이지 불변성을 지킴(양자장론 17장). 4절: \(\Gamma_k[a, \bar A]\)는 두 장에 따로 기대고, 흐름에 들어가는 것은 요동장의 헤세. 둘을 같게 두는 것이 배경장 근사. 분리 와드 항등식의 진술(B 수준). **이 절이 『점근적 안전성』 17장의 배경 독립성 문제의 원형**. 5절: 표 Y의 첫 세 줄(A 수준. 열핵과 \(Q_0 = 2\)). 6절: 표 Y의 넷째 줄을 유도(B 수준). 7절: 게이지 불변 흐름(arXiv:1607.02989), BRST 불변 흐름(arXiv:1811.03615), 란다우 게이지의 꼭짓점 전개(C 수준). 8절: 계량이 게이지장 자리에 오면 무엇이 같고 다른가(말로). 최근 동향은 기획 때 존재를 확인한 arXiv:1605.01856, 1706.06326, 2202.11123, 2408.08413, 2510.04896에서 **원문을 읽고** 고름
- **손 계산**: \(\tfrac12\operatorname{tr}a_2^{\text{벡터}} - \operatorname{tr}a_2^{\text{유령}} = \tfrac{11}{12}C_A\bar F^2\)(양자장론 17장 `eq-yang-mills-a2-coefficients`)에서 \(\eta_A\)와 \(\beta_g\)
- **코드**: 세 조절 함수에서 \(Q_0 = 2\)를 수치로 확인하고 \(\beta\)의 계수와 표 Y의 2루프 비율을 계산
- **받을 콜아웃**: `math-phys-grad` 4·9·20, `qm-grad` 9, `qft` 8·13·15·16·17
- **경계**: BRST와 배경장 방법 자체는 양자장론 16·17장. 굽은 공간과 중력의 흐름은 『점근적 안전성』 7장
- **함정**: \(Z_k\)의 방향(5-1 (아)). 배경장 근사의 \(\beta\)가 1루프에서만 보편임을 밝힙니다. 표 Y의 넷째 줄은 특정 조절 함수와 근사의 결과이지 정확한 2루프가 아닙니다

## 9. 검증

양자장론 GUIDE 9절의 규칙과 HTML 점검 목록을 그대로 씁니다(태그 짝, `id` 중복, `a.ref` 대상, 수식 구분자, 종류 이름 중복, `\qquad`, 그리스 글자 뒤 글자, 기대 출력의 글자 그대로 일치). 이 책의 것만 적습니다.

- **값을 맞추지 않습니다.** 8절 머리의 표와 5절의 식과 다른 값이나 부호를 얻으면 본문을 표에 맞추지도, 표를 무시하지도 말고 **바로 보고**합니다. ★ 값은 여러 장과 뒤 책이 함께 씁니다.
- **두 방법.** 손 계산 상자의 값은 그것을 따라 쓴 코드 말고 다른 방법으로 한 번 더 확인합니다. 이 책에서 쓸 수 있는 "다른 방법"은 1-2절의 표준 점검 (가)~(사)입니다.
- **꼬리표.** 고정점이나 지수의 수치에는 절단(LPA, LPA′, \(M\)차 원점·최솟값 절단), 조절 함수, \(d\), \(N\)을 함께 적습니다. 문헌 값에는 출처와 방법을 적습니다.
- **이 책 고유의 HTML 점검**
  - `\epsilon`, `\Box`, `\slashed`, `box post`, `callout ml`, `data-sim`, `data-run="local"`, `<style`이 0건. `data-later`의 값은 `asymptotic-safety`뿐
  - "필드", "다이어그램", "정점"("고정점" 안의 글자는 빼고 셉니다), "버텍스", "메커니즘", "전파 인자", "조절자", "레귤레이터", "컷오프 함수", "베터리히"가 0건. 방정식의 이름은 "Wetterich 방정식"
  - 역온도의 \(\beta\)가 0건(`1/T`로). 환산 온도의 \(t\)가 0건(\(\tau\)로). 지수 \(\beta\)와 \(\beta\) 함수가 한 절에 함께 나오면 가려 적었는지
  - \(U'\)가 \(\rho\) 미분인지 \(\phi\) 미분인지 절마다 분명한지. \(\lambda\)와 \(\lambda_n\)을 섞지 않았는지. 막대(차원 있음)와 막대 없음(무차원)을 섞지 않았는지
  - 흐름 식이 \(\partial_t\)인지 \(\partial_k\)인지. 앞 책의 \(\partial_k\) 식을 인용할 때 밝혔는지
  - \(\theta\)의 부호(관련이면 양수)와 \(\nu = 1/\theta_1\). 흐름도의 화살표가 적외 방향이고 캡션에 적혔는지
  - \(v_d\), \(C_d\), \(K_d\)를 섞지 않았는지. \(\eta \ne 0\)일 때 \(\partial_tR_k\)의 \(-\eta\) 항과 \(d - 2 + \eta\)를 빠뜨리지 않았는지
  - 페르미온과 유령의 대각합에 \(-1\)이 붙었는지(5-1 (바))
  - `relativity`, `black-holes`로 가는 링크가 0건. 앞 책으로 가는 링크의 `id`가 그 파일에 실제로 있는지
- **기획 때 확인한 방법**(스크립트는 작업 폴더 `frg-plan/calc/`에 있고 저장소 밖입니다. 다시 필요하면 아래 방법으로 새로 짭니다)

| 값 | 방법 1 | 방법 2 |
|---|---|---|
| LPA 고정 함수와 지수(\(N = 1\)) | \(\tilde\phi\)의 사격법(이분법)과 고유 섭동의 사격법 | 원점 전개(급수 연산, \(M \le 12\))와 최솟값 전개(\(M \le 9\)). Litim의 표 |
| O(N) LPA 지수 | \(\tilde\rho\)의 사격법 | Litim의 표(여섯 자리) |
| \(M = 2, 3\) 절단의 고정점 | 손(닫힌 꼴) | 수치 풀이(SymPy `nsolve`, SciPy) |
| LPA′ 고정점(\(N = 1\)) | 최솟값 전개(\(M \le 11\)) | \(\eta\)를 되먹인 사격법 |
| \(\eta\)의 핵 | 닫힌 꼴 | 운동량 적분의 수치 차분 |
| \(\varepsilon \to 0\) 극한 | \(d = 4 - \varepsilon\)의 LPA 수치 | 양자장론 11장의 식 |
| 문턱 함수(지수형) | mpmath 수치 적분 | 닫힌 값과 점화식 |
| 그로스-네뷰-유카와 | 원점 절단의 수치 풀이 | Braun-Gies-Scherer의 표(네 자리). 큰 \(N_f\)는 손 |
| 이징 사슬, 평균장 | 닫힌 꼴 | 행렬의 수치 대각화, 방정식의 수치 풀이 |
| 띠 격자, 블록 스핀 | 수치 한 가지(정확한 값과 견줌) | — |

- **확인하지 못한 것**: 유료 교재의 본문(1-4절), 표 L 아래의 "확인 필요"와 주의 2, \(2 + \varepsilon\) 전개의 계수, 폴친스키 LPA의 값, 삼각 격자 점화식의 유도, 리팀 족의 최소 민감도 위치, 19·22장의 최근 논문의 내용(존재와 제목만 확인), 브라우저(Pyodide)에서의 실행 시간.

## 10. 진행 방식

### 10-1. 모델과 effort

CLAUDE.md 4-3·4-4절에 따른 배정입니다. `Agent`를 부를 때마다 `model`과 `effort`를 지정합니다. `max`는 쓰지 않습니다.

| 작업 | 장 | model · effort |
|---|---|---|
| 집필 L4 | 01~08, 14 | opus · xhigh |
| 집필 L5 | 09~13, 15~18, 20, 21 | fable · high |
| 집필 L5, 최근 1년 안의 연구 | 19, 22 | fable · xhigh |
| 검토 L4 | 01~04, 08, 14 | fable · high |
| 검토 L4, 유도 중심 | 05, 06, 07 | fable · xhigh |
| 검토 L5 | 09~13, 15~22 | fable · xhigh |
| 책 홈, 엔진 | — | sonnet · high |
| 링크·`id` 점검, `books.js` 정리 | — | haiku · low |
| 실험 코드 | — | opus · high |

동시에 띄우는 수: 집필은 묶음당 최대 4개이고 그 가운데 fable 집필은 최대 2개입니다. 검토(fable)는 동시에 2개까지입니다.

### 10-2. 시작하기 전에 (메인 세션)

1. 사용 한도를 확인합니다(PROGRESS.md 4절. **주간 80%에서 멈춤**).
2. 이 파일의 0-1절 `id`가 지금도 있는지 PROGRESS.md 5절의 점검 스크립트로 확인합니다.
3. 묶음의 장과 모델을 사용자에게 한 번 보여 주고 시작합니다(이미 승인된 묶음 순서를 따르면 다시 묻지 않습니다).

### 10-3. 순서

**기준 장을 따로 기다리지 않습니다**(사용자 지시). 모양의 본보기는 이미 쓰인 `books/qft/chapters/ch11.html`·`ch12.html`·`ch19.html`과 `books/math-phys-grad/chapters/ch18.html`~`ch21.html`이고, 이 책이 새로 정하는 모양은 11-0절에 미리 적었습니다. 묶음은 **어디서 멈추어도 독자에게 쓸모 있게** 짰습니다.

| 묶음 | 장 (집필 모델) | 끝나면 독자가 얻는 것 |
|---|---|---|
| 1 | 01, 02 (opus) · 10, 11 (fable) | 통계역학의 첫걸음과 이징 모형. \(\Gamma_k\)의 정의와 Wetterich 방정식의 유도(패키지가 풀던 방정식의 정체) |
| 2 | 03, 04 (opus) · 12, 15 (fable) | 평균장과 임계 지수. 조절 함수와 문턱 함수, LPA의 흐름 방정식 |
| 3 | 05, 06 (opus) · 13, 16 (fable) | 장론으로서의 통계역학과 윌슨 RG(1부의 축). 일곱 단계로 \(\beta\) 함수와 고정점을 스스로 계산. **여기까지가 첫 목표** |
| 4 | 07, 14 (opus) · 17, 18 (fable) | \(\varepsilon\) 전개, 검증의 방법. 고정 함수의 수치와 \(\eta\) |
| 5 | 08 (opus) · 21 (fable) · 22 (fable/xhigh) | 1부 완결. 페르미온과 게이지 이론(『점근적 안전성』의 물질과 배경장으로 가는 다리) |
| 6 | 09, 20 (fable) | 윌슨-폴친스키(2부 완결), 오차의 검산(4부의 맺음) |
| 7 | 19 (fable/xhigh) | 꼭짓점 전개와 최근 동향 |

- **앞 장이 끝나야 시작하는 관계**(검토 반영까지): 03←01·02, 04←02, 05←03·04, 06←04, 07←05·06, 08←04·06, 12←10·11, 15←11, 13←11·12, 16←15, 14←13, 17←15·16, 18←12·15·16, 21←11·12·15·18, 22←11·12, 09←06·10·11, 20←16·17·18, 19←11·18.
- **같은 묶음 안에서 기대는 곳**(서로의 파일을 보지 않고, 아래의 것만 씁니다)

| 묶음 | 기대는 장 → 기대는 것 | 어디서 가져오나 |
|---|---|---|
| 1 | 02 → 01의 \(\mathcal Z\), \(F\), \(M\), \(\chi\), 요동-응답 | 5-3절, 01의 계획 `id`(`def-partition-function-classical`, `thm-fluctuation-response`) |
| 1 | 11 → 10의 \(\Delta S_k\), \(W_k\), \(\Gamma_k\), 항등식, 두 극한 | 5-1 (나), 10의 계획 `id`(`def-effective-average-action`, `eq-average-action-identities`, `thm-average-action-limits`) |
| 2 | 04 → 03의 평균장 지수, 란다우 자유 에너지 | 표 I, 03의 계획 `id`(`thm-mean-field-exponents`, `def-landau-free-energy`) |
| 2 | 15 → 12의 \(l_n^d\), 리팀의 닫힌 꼴, 보편 값 | 5-1 (라), 표 R, 12의 계획 `id`(`def-threshold-function`, `eq-threshold-litim`, `thm-threshold-universal-values`) |
| 3 | 06 → 05의 작용, 차원 세기, 가우스 모형 | 5-1 (가), 5-3절, 05의 계획 `id`(`def-landau-ginzburg-wilson-action`, `eq-engineering-dimensions`, `def-gaussian-model`) |
| 3 | 16 → 13의 \(M = 2\) 원점 절단과 일곱 단계 | 표 P, 13의 계획 `id`(`def-seven-steps`, `eq-beta-functions-quartic`, `eq-fixed-point-quartic`) |
| 4 | 17 ↔ 18 | 서로 기대지 않음. 둘 다 표 W |
| 5 | 21 ↔ 22 | 서로 기대지 않음 |

- 어느 장이든 5절이나 8절 머리의 표와 다른 부호·값을 얻으면 그 묶음의 반영을 멈추고 메인 세션이 원인을 찾습니다. 특히 **13장이 표 P와 다른 \(\beta\)를 얻으면 16장을, 15장이 표 W 머리의 식과 다른 흐름을 얻으면 16~18장을** 고치기 전에 확인합니다.
- ☆와 "확인 필요" 값은 장의 계산이 확정하면 메인 세션이 이 파일에 옮겨 적고 표시를 바꿉니다.

### 10-4. 집필 에이전트에게 줄 것

AGENTS.md A절과 장 번호, 저장소 루트, 작업 폴더, Python 명령, 이미 쓰인 장의 목록, 같은 묶음의 장 목록입니다(PROGRESS.md 3절의 틀).

### 10-5. 장을 더하거나 바꿀 때

- 앞 책이 이 책의 장 번호를 적어 두었으므로 **번호를 바꾸지 않습니다.** 장을 더하면 23장부터 잇습니다.
- 절을 나누거나 옮기면 이 파일의 8절과 `data/books.js`의 `desc`를 함께 고칩니다. 미리 정한 `id`의 이름은 바꾸지 않습니다.
- 5절의 관례를 바꾸려면 메인 세션이 직접 확인하고, 이미 쓰인 장과 『점근적 안전성』의 계획에 미치는 곳을 모두 찾은 뒤에 바꿉니다.

## 11. 집필하며 정한 것

장을 쓰고 검토하며 정한 것을 메인 세션이 여기에 적습니다. 집필자는 이 절 전체를 읽습니다.

### 11-0. 미리 정한 모양

양자장론 GUIDE 11-0절(1~18번과 "검토에서 더한 것")을 그대로 잇습니다. 이 책이 더하는 것입니다.

1. **수치에는 꼬리표.** "윌슨-피셔 고정점의 \(\nu = 0.6496\)"이 아니라 "\(d = 3\), \(N = 1\), LPA, 리팀 조절 함수에서 \(\nu = 0.6496\)". 표의 머리나 캡션에 한 번 적으면 됩니다.
2. **꿰는 예 W의 사다리**(평균장 → \(\varepsilon\) → 절단 → LPA → LPA′ → 문헌 → 부트스트랩)에 값을 더하는 장은 그 장의 값이 사다리의 몇째 칸인지 한 문장으로 적습니다.
3. **손 계산 상자의 "가장 작은 경우"**는 결합 둘 이하, 행렬은 \(2\times2\) 이하로 잡습니다. 유리수나 닫힌 꼴로 끝나는 경우를 고릅니다(표 P의 \(-\tfrac1{13}\), \(\tfrac{2}{9\pi^2}\)).
4. **코드 상자의 이름**: 무차원 결합의 배열은 `g`, \(\beta\) 함수는 `beta(g)`, 안정성 행렬은 `stability(g)`, 임계 지수의 배열은 `theta`(큰 것부터), 흐름의 오른쪽은 `rhs(t, g)`. 차원과 성분 수는 `d`, `N`. \(C_d\)는 `Cd`, \(v_d\)는 `vd`.
5. **안정성 행렬의 수치 미분**은 가운데 차분이고 폭을 적습니다. 고윳값은 `theta = np.sort(-np.linalg.eigvals(B).real)[::-1]`처럼 부호를 한 줄에서 바꿉니다.
6. **흐름의 적분**은 `solve_ivp`에 `rtol`, `atol`을 적고 \(t\)가 줄어드는 쪽으로 풉니다(`t_span = (0, -T)`).
7. **문헌의 값을 표에 실을 때**는 출처 칸을 두고, 이 책이 계산한 값과 글꼴로 가리지 않고 칸으로 가릅니다.
8. **1부의 정의 상자**는 통계역학의 말과 양자장론의 말을 나란히 적습니다(있으면).

### 11-1. 관례와 기호

- (10·11장) 조절 함수의 조건 (ii)는 "\(p^2 > 0\) 고정, \(k \to 0\)에서 \(R_k \to 0\)"으로 읽습니다. "\(k\) 고정, \(p \to \infty\)에서 충분히 빨리 0"은 세 조건과 따로 세는 **넷째 요구**입니다(10장 `p-regulator-uv-decay`). 질량 꼴 \(R_k = k^2\)은 세 조건을 지키고 넷째만 어깁니다.
- (10·11장) 질량까지 넣은 역전파 함수 전체는 \(D_k(p) = p^2 + m^2 + R_k\), 부피는 \(\mathrm{Vol}\), 투영 사상은 \(\mathcal P_i\). \(P_k(z) = z + R_k/Z_k\)는 5-1절의 뜻으로만 씁니다.
- 등간격 격자로 적분할 때 간격은 가장 좁은 가우스 폭 \(1/\sqrt{S'' + R}\)의 1/5 이하로 하고, 큰 \(R\)을 도로 빼는 계산은 가우스-에르미트 구적으로 한 번 더 확인합니다.
- 앞 책 코드의 수를 인용할 때는 그 코드가 그 수를 어떻게 얻었는지(정의에서, 흐름에서) 확인하고 적습니다.
- (1·2장) 비열 \(C\)는 1장에서는 계 전체, 2장부터 격자 모형에서는 자리 하나당입니다. 임계 온도의 첨자는 \(T_c\)입니다.
- \(\phi\)의 함수로 적은 퍼텐셜은 \(V_k(\phi)\), \(\rho\)의 함수는 \(U_k(\rho)\)입니다. \(U_k(\phi)\), \(U_k''(\phi)\)로 적지 않습니다.
- 용어: 재규격화의 scheme은 "스킴", scaling relation은 "스케일링 관계"("눈금 관계"로 쓰지 않음), magnetization은 "자기화", \(h\)는 "바깥 장"입니다. 임계 지수 \(\beta\)와 \(\beta\) 함수가 함께 나오면 "지수 \(\beta\)"로 가려 적습니다.
- 문턱 함수의 보편 값 \(l_n^{2n}(0) = 1\)의 조건은 12장 `thm-threshold-universal-values`의 문구를 따릅니다.
- 이름과 용어: "오른스테인-제르니커", "깁스", "공형 부트스트랩"("등각"으로 쓰지 않음), "1루프"("한 고리"로 쓰지 않음), "적외·자외", kink는 "꼬임".
- \(O(2)\), \(O(3)\)의 부트스트랩 \(\nu\)는 엄밀한 오차 쪽 \(0.67175(10)\), \(0.71168(41)\)을 씁니다. 표 L의 LPA \(\omega = 0.654\)는 지수형 조절 함수의 값이고, 리팀은 \(0.6557\)입니다. 문헌 값을 적을 때 조절 함수를 꼬리표로 답니다.
- 지수의 전체 표는 4장 `eq-exponent-values-table`이 갖습니다. 다른 장은 필요한 줄만 적고 링크합니다.
- 리팀 족에서 LPA의 \(\nu\)의 극값은 정확히 \(\alpha = 1\)입니다(12장 검토에서 유도. 20장이 쓸 수 있습니다).
- 15장의 큰 장 계수 \(A = 28.06\)(\(d = 3\), \(N = 1\), LPA, 리팀)은 17장의 시험 값으로 씁니다.
- 안정성 행렬의 고윳값을 차분으로 구할 때 절단 차수 \(M \ge 9\)에서는 배정밀도가 모자랍니다. 차분의 폭을 바꾸거나 mpmath로 확인하고 확인 방법을 표에 적습니다(16장 검토에서 세 값이 틀렸습니다).
- 사격법에서 끝점 기울기의 부호가 바뀌는 것만으로는 고정점이 아닙니다. 끝점이 솟는지를 봅니다(16장. 17장이 씁니다).
- 13장의 \(M = 2\) 원점 절단은 큰 \(N\)에서 \(\nu \to \sqrt{2/5}\)(정확한 값은 1)입니다. 큰 \(N\) 점검을 통과하지 못하는 것이 옳습니다. 14장이 같은 설명을 씁니다.
- "눈금 법칙"도 쓰지 않고 "스케일링 법칙"으로 적습니다.
- (5·6장) 차원 있는 결합은 \(\bar g_i\), 차원 없는 결합은 \(g_i = k^{-d_i}\bar g_i\)로 적습니다(\(d_i\)는 차원). 물결표는 같은 장에서 \(\bar g\)를 배경장에 쓸 때만 씁니다.
- (6장) \(B\)의 고윳값은 따로 이름을 두지 않고 \(-\theta_a\), \(M(b)\)의 고윳값은 \(b^{\theta_a}\)로 적습니다.
- (5·6장의 몫) 가우스 모형의 눈금 바꾸기와 \(y_\tau = 2\), \(y_h = (d+2)/2\)의 유도는 5장 6절 `eq-gaussian-rescaling`이 갖고, 6장은 링크해 고정점의 말로 다시 읽습니다.
- \(\Gamma_k\)의 이름은 "평균 유효 작용"입니다("유효 평균 작용"으로 쓰지 않음). "유관" 대신 "관련". 유효 퍼텐셜은 \(V_{\mathrm{eff}}\)입니다.
- `data-level`은 최대 3입니다. 4를 쓰면 `book.js`가 멈추어 뒤의 번호와 참조가 그려지지 않습니다.
- 절마다 예제 상자나 손 계산 상자가 적어도 하나 있어야 합니다(검토에서 세 장이 걸렸습니다).
- 코드 점검은 numpy·scipy·sympy·mpmath가 있는 Python으로 `books/qft/codecheck.py`를 돌립니다.


(장을 쓰며 정한 것을 장 번호와 함께 적습니다.)

### 11-2. 장 사이의 몫

(8절의 경계에서 달라진 것을 적습니다.)

### 11-3. 더한 용어

- 분리(decoupling), 평균 유효 퍼텐셜(effective average potential), 평균 장(10장)
- 1차 상전이의 정의는 2장 `def-phase-transition-lattice`(정의 2.2)가 갖습니다. 8장은 새로 정의하지 않고 링크합니다.


(5-6절에 없던 용어를 장과 함께 적습니다.)

### 11-4. 장마다 실제로 만든 `id`와 번호

(장이 `draft`가 되면 뒤 장과 뒤 책이 링크할 `id`와 렌더링된 번호를 적습니다. 예: `thm-wetterich-equation` 정리 11.1)

| 장 | `id`와 번호 | 계획과 달라진 것 |
|---|---|---|
| 01 | | |
| 02 | | |
| 03 | | |
| 04 | | |
| 05 | | |
| 06 | | |
| 07 | | |
| 08 | | |
| 09 | | |
| 10 | | |
| 11 | | |
| 12 | | |
| 13 | | |
| 14 | | |
| 15 | | |
| 16 | | |
| 17 | | |
| 18 | | |
| 19 | | |
| 20 | | |
| 21 | | |
| 22 | | |
