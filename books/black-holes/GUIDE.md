# 『블랙홀』 집필 가이드

책 id `black-holes` · 난이도 **L5**(전문) · 9장 · 필수 경로 밖의 선택 책 · 기획 2027-01-01

이 파일은 장을 쓰는 서브에이전트가 읽습니다. 메인 세션은 [PROGRESS.md](PROGRESS.md)부터 읽고, 서브에이전트 지시문은 [AGENTS.md](AGENTS.md)에 있습니다.

**상대성이론 GUIDE를 함께 읽습니다.** 장의 구성, 부품, 코드 규칙, 부호와 용어는 `books/relativity/GUIDE.md`(아래에서 "상대성이론 GUIDE")와 같고, 이 파일은 같은 내용을 되풀이하지 않고 절 번호로 가리킵니다. 이 파일에 적힌 것이 그쪽과 다르면 이 책에서는 이 파일이 이깁니다. 읽을 곳은 상대성이론 GUIDE의 3절, 4절, 5-1·5-2·5-8·5-9절, 9절, 11-0절입니다.

## 0. 이 책이 전제하는 것

독자는 물리학과 출신으로 석사에서 양자장론을 배웠고, 상대론·블랙홀·굽은 공간의 장론은 수강했지만 많이 잊었습니다. **통계역학은 모릅니다.** 이 서재의 앞 책만 안다고 가정합니다(`docs/DECISIONS.md` 7절).

### 0-1. 전제하는 책과 장

`id`는 2027-01-01에 장 파일에서 `grep`으로 확인한 것입니다. 링크 꼴은 상대성이론 GUIDE 0절과 같습니다(책 이름을 한 번 풀고 줄임말을 씀: "상대성이론 2장", "전자기학 11장", "양자역학 18장", "대학원 수리 17장").

| 책·장 | 이 책이 쓰는 것 | 링크할 `id` (확인한 것) | 쓰는 장 |
|---|---|---|---|
| `relativity` 01 | 지수의 위아래, 민코프스키 계량의 부호 | 장 전체 | 전부 |
| `relativity` 02 | 린들러 좌표와 지평선, 쌍곡선 세계선, 인과 분류, 빛꼴 좌표 \(u = t - x\), \(v = t + x\), 부스트 킬링 벡터 | `def-rindler-coordinates` `eq-rindler-coordinates` `eq-rindler-metric` `eq-rindler-horizon` `eq-rocket-worldline` `calc-rindler-horizon` `ex-accelerated-fluid-column` `def-causal-classification` `thm-causal-order-invariant` `thm-proper-time-maximal` `prob-null-coordinates` `eq-minkowski-killing-vectors` `eq-rindler-energy` | 2, 5 |
| `relativity` 03~15 | 아직 쓰이지 않았습니다. 0-3절의 계획 `id`로 링크합니다 | 0-3절 | 1~4, 6, 7 |
| `qm-grad` 01 | 밀도 연산자, 부분 대각합, 슈미트 분해, 폰 노이만 엔트로피(자연로그), 무작위 상태의 평균 얽힘 | `def-density-operator` `thm-pure-state-criterion` `eq-von-neumann-entropy` `thm-entropy-bounds` `eq-partial-trace` `thm-schmidt-decomposition` `eq-schmidt-decomposition` `code-partial-trace-chsh` `prob-code-random-entanglement` | 5, 8, 9 |
| `qm-grad` 03 | 사다리 연산자, 하이젠베르크 묘사, 상호작용 묘사, 다이슨 급수의 첫 항, 결맞음 상태 | `def-ladder-operators` `eq-ladder-commutator` `eq-oscillator-heisenberg-solution` `def-heisenberg-picture` `def-interaction-picture` `eq-dyson-first-terms` `prob-code-squeezed-state` | 5 |
| `qm-grad` 12 | 1차 전이 진폭 | `eq-transition-amplitude-first-order` `eq-first-order-fourier` | 5(검출기) |
| `qm-grad` 11 | WKB 투과 확률 | `eq-wkb-tunneling-probability` | 6 |
| `qm-grad` 16 | 포크 공간, 보손의 교환 관계, 기저를 바꿀 때의 연산자, 장 연산자 | `eq-fock-space` `eq-boson-occupation-state` `eq-boson-ccr` `eq-basis-change-ccr` `eq-field-operator` `eq-field-commutator` `code-fock-space-operators` | 5, 6 |
| `qm-grad` 18 | 유클리드 시간, 분배 함수, 깁스 상태, 역온도, 플랑크 분포, 자유 에너지. **이 책이 쓰는 통계역학은 이 장이 전부입니다** | `eq-wick-rotation-time` `def-euclidean-action` `def-partition-function` `def-canonical-density-operator` `thm-maximum-entropy-gibbs` `eq-boltzmann-ratio` `eq-inverse-temperature` `eq-free-energy` `eq-entropy-energy-slope` `eq-planck-distribution` `eq-black-body-density` `eq-partition-function-path-integral` `eq-thermal-oscillator-correlator` | 5~9 |
| `em-grad` 11 | 쌍곡선 운동 | `eq-hyperbolic-motion` `ex-hyperbolic-motion` `calc-hyperbolic-travel` `prob-accelerated-ship-clocks` | 5 |
| `em-grad` 05·06·14·15 | 자기 회전 비, 단극 발전기, 쌍곡선 운동을 하는 전하의 복사와 반작용 | `eq-gyromagnetic-ratio`, `ex-homopolar-power-balance`, `prob-hyperbolic-charge`, `ex-hyperbolic-no-reaction` | 1, 5 |
| `math-phys-grad` 12 | 분포, \(i\varepsilon\) 처방, 그린 함수 | 장에서 확인 | 5, 6 |
| `math-phys-grad` 16·17 | WKB 투과(균일 근사), 포물선 장벽, 푀슐-텔러 장벽, 시간에 따라 바뀌는 진동수 | `eq-wkb-tunneling-uniform` `prob-parabolic-barrier`, `prob-parametric-oscillator` `prob-poschl-teller-barrier` `ex-poschl-teller-transmission` | 5, 6 |
| `math-phys-grad` 06~08, 21 | 다양체와 미분 형식, 리만 기하, 열핵 | 상대성이론 GUIDE 0절의 `id` | 2~4, 7 |
| `math-phys`(학부) | 복소 적분(유수 정리), 감마 함수 | 장에서 확인 | 5, 6 |

- **앞 책이 증명한 것은 다시 증명하지 않습니다.** `box math`로 진술을 다시 적고 링크합니다. 링크하기 전에 그 `id`의 식을 열어 본문이 쓰는 식과 같은지 확인합니다.
- `qm-grad` 18장의 식은 \(k_B\)로 적혀 있습니다. 이 책은 \(k_{\mathrm B}\)로 적습니다(5-2절).
- **상대성이론 2장의 `id`는 그 책의 최신 작업 사본에서 확인했습니다.** 기획 때 저장소의 `books/relativity/chapters/ch02.html`은 아직 빈 틀이었습니다. 5장을 쓰기 전에 2장이 저장소에 들어왔는지 확인합니다(상대성이론 GUIDE 11-4절에 실제 `id`와 번호가 있습니다).

### 0-2. 전제하지 않는 것

- **`qft`와 `asymptotic-safety`는 전제하지 않습니다.** 두 책은 본문도 가이드도 아직 없습니다. 스칼라 장의 모드 전개와 양자화는 5장이 `qm-grad` 3·16장에서 출발해 스스로 세우고, 굽은 시공간의 양자장론도 이 책이 직접 세웁니다(6-3절).
- 통계역학의 교과서 지식은 전제하지 않습니다. 온도와 엔트로피는 `qm-grad` 18장의 깁스 상태와 `qm-grad` 1장의 폰 노이만 엔트로피에서 출발하고, 열역학 법칙은 4장 8절과 7장 1절에서 필요한 만큼 적습니다.
- 끈 이론과 AdS/CFT는 전제하지 않습니다. 필요한 진술은 C 수준으로 적습니다.

### 0-3. 아직 쓰이지 않은 상대성이론 장

상대성이론은 2027-01-01에 1·2장만 쓰였습니다. 3~15장은 빈 틀이고 상대성이론 GUIDE 8절에 **계획 `id`**가 있습니다. 그 책의 규칙에 따라 계획 `id`는 이름이 바뀌지 않고 모두 만들어집니다. 이 책은 아래 `id`를 **번호 없이 이름으로** 링크합니다. 집필 순서는 {3,4} → {5,6} → {7,9,11} → {8,10,12,15} → {13,14}입니다.

| 상대성이론 장 | 이 책이 기다리는 계획 `id` | 기다리는 장 |
|---|---|---|
| 04 계량과 공변 미분 | `thm-killing-conserved-quantity` `eq-killing-conserved-quantity` `eq-static-observer-redshift` `eq-curved-klein-gordon` `def-minimal-coupling` `eq-divergence-sqrt-g` `def-local-inertial-coordinates` | 1~4, 6 |
| 05 곡률 | `thm-geodesic-deviation` `eq-geodesic-deviation` `eq-ricci-weyl-decomposition` `eq-schwarzschild-kretschmann` `def-de-sitter-hyperboloid` | 1, 2, 3 |
| 06 아인슈타인 방정식 | `eq-einstein-equation` `eq-einstein-equation-trace-reversed` `def-energy-conditions` `eq-de-sitter-static-patch` `eq-planck-scales` | 3, 4, 7 |
| 07 아인슈타인-힐베르트 작용 | `eq-einstein-hilbert-action` `def-gibbons-hawking-york-term` `eq-gibbons-hawking-york-term` `eq-scalar-field-stress-energy` `def-euclidean-gravity-action` `eq-euclidean-einstein-hilbert` `eq-euclidean-rotation-rule` | 6, 7, 9 |
| 09 슈바르츠실트 해 | `thm-birkhoff` `eq-schwarzschild-metric` `eq-schwarzschild-conserved-quantities` `eq-schwarzschild-effective-potential` `eq-isco-radius` `eq-photon-sphere-radius` `eq-critical-impact-parameter` `eq-schwarzschild-redshift` `thm-buchdahl-bound` | 1, 2, 3, 6 |
| 10 블랙홀 입문 | `eq-schwarzschild-infall-proper-time` `def-tortoise-coordinate` `eq-eddington-finkelstein-metric` `def-event-horizon-schwarzschild` `eq-kruskal-coordinates` `eq-kruskal-metric` `def-surface-gravity-static` `eq-surface-gravity-schwarzschild` `eq-near-horizon-rindler` `thm-euclidean-schwarzschild-period` `eq-hawking-temperature` `eq-bekenstein-hawking-entropy` `eq-reissner-nordstrom-metric` `eq-kerr-metric` | 1, 2, 4, 6, 7 |
| 11 우주론 | `eq-flrw-metric` `eq-friedmann-acceleration` `def-particle-horizon` `def-cosmological-event-horizon` `def-de-sitter-spacetime` `eq-de-sitter-global-slicing` `thm-euclidean-de-sitter-sphere` | 2, 3, 7 |
| 15 ADM 형식 | `def-extrinsic-curvature` `eq-hypersurface-unit-normal` `def-adm-energy` `eq-adm-energy` | 4, 7 |

상대성이론 10장은 **입문**입니다. 나누는 법은 6-2절에 있습니다.

## 1. 책의 성격

### 1-1. 무엇을 하는 책인가

- 고전 블랙홀(1부)에서 양자 효과(2부), 정보 문제(3부)로 가는 교재입니다. 서재의 최종 목표는 중력의 점근적 안전성이고 이 책은 그 필수 경로 밖에 있습니다. 뒤 책은 이 책을 전제하지 않고, 이 책도 뒤 책을 전제하지 않습니다.
- **구체적인 계산으로 끝냅니다.** 진술마다 숫자가 따라옵니다: 1 K의 운루 온도에 필요한 가속도, 태양 질량 블랙홀의 수명, 큐비트 10개의 페이지 곡선.
- **확립된 것과 논쟁 중인 것을 가려 적습니다.** 1~7장은 확립된 물리입니다(호킹 복사와 운루 효과는 직접 관측된 적이 없다는 것을 밝힙니다). 8장은 문제의 진술이고, 9장은 2019년 뒤의 결과와 2025~2026년의 논쟁입니다(1-6절).
- 문체, 동기 문단, 유도를 펼치는 법은 상대성이론 GUIDE 1-1절과 3절을 따릅니다.

### 1-2. 계산 트랙

이론 → **손 계산 상자** → 같은 값을 **코드 상자**로 대조 → 손으로 못 하는 계산은 코드. 모든 장에 넣습니다. 규칙은 상대성이론 GUIDE 1-2절과 4-2절 그대로입니다(브라우저의 Pyodide 314.0.8: NumPy 2.4.6, SciPy 1.18.0, SymPy 1.14.0. 3초, 60줄, 72칸, 출력 20줄 이하. 난수는 `np.random.default_rng(씨앗)`).

- 이 책의 코드는 대부분 NumPy·SciPy의 수치 계산입니다(상미분방정식, 구적, 작은 행렬의 고유값).
- 8절의 **기대 값은 기획 때 실제로 계산한 값**입니다(9절의 표). 집필자의 값이 다르면 고치지 말고 보고합니다.

### 1-3. 증명 수준

상대성이론 GUIDE 1-3절의 세 등급을 씁니다. **A**: 본문에서 끝까지 증명하거나 유도. **B**: 핵심 단계와 생각을 보이고 나머지는 출처. **C**: 진술과 출처만. 장별 배정은 8절 각 장의 "증명 수준"에 있습니다. 1~7장의 중심 결과(지평선의 성질, 라이초두리 방정식, 제1법칙, 운루 온도, 호킹 스펙트럼, 유클리드 엔트로피)는 모두 A이고, 대역적인 정리(특이점 정리, 넓이 정리, 유일성)는 B나 C, 8·9장에서 논쟁 중인 주장은 모두 C입니다.

### 1-4. 뼈대 교재

교재는 **순서와 주제만** 참고합니다. 문장, 예제, 연습문제, 그림은 새로 씁니다(`CLAUDE.md` 1절). 아래는 모두 유료라 펼쳐 보지 못했고 서지만 적습니다. 그 책의 쪽·절 번호나 부호를 본문에 적지 않습니다(**확인 필요**).

- 뼈대(1~7장): R. M. Wald, *General Relativity* (University of Chicago Press 1984) 12~14장. 특이점 정리는 8·9장으로 기억
- 뼈대(눈높이): S. M. Carroll, *Spacetime and Geometry* (Addison-Wesley 2004; Cambridge University Press 2019) 6·9장. 상대성이론 책의 뼈대와 같은 책
- 보조: V. P. Frolov, I. D. Novikov, *Black Hole Physics* (Kluwer 1998) · S. W. Hawking, G. F. R. Ellis, *The Large Scale Structure of Space-Time* (Cambridge University Press 1973. 2·3장) · N. D. Birrell, P. C. W. Davies, *Quantum Fields in Curved Space* (Cambridge University Press 1982. 5·6장)

### 1-5. 무료 원문

모두 2027-01-01에 arXiv API로 서지와 판을 확인했습니다. **"원문"**이라고 적은 것만 TeX 원문을 내려받아 해당 내용을 읽었고, 나머지는 서지만 확인했습니다. 다른 글의 부호나 식을 본문에 적으려면 집필자가 그 글을 **직접 열어** 확인합니다.

| 장 | 글 (arXiv, 확인한 판) | 확인한 것 |
|---|---|---|
| 1~4·6 | P. K. Townsend, *Black Holes*, gr-qc/9707012v1 | 원문. 순서: 붕괴, 슈바르츠실트(킬링 지평선, 표면 중력, 펜로즈 도형), 대전, 회전, 에너지와 각운동량, 블랙홀 역학, 호킹 복사. \(\xi\cdot D\xi^\mu = \kappa\xi^\mu\). 계량의 부호는 확인하지 않음 |
| 1 | S. A. Teukolsky, 1410.2130v2 · M. Visser, 0706.0622v3 | |
| 3 | J. M. M. Senovilla, D. Garfinkle, 1410.5226v2 · E. Witten, 1901.03928v6 (Rev. Mod. Phys. 92, 045004) | |
| 4·7 | R. M. Wald, gr-qc/9912119v2 (Living Rev. Relativ.) · R. M. Wald, gr-qc/9307038v1 · V. Iyer, R. M. Wald, gr-qc/9403028v1 | |
| 4 | M. Isi 외, 2012.04486v2 (Phys. Rev. Lett. 127, 011103) · LIGO-Virgo-KAGRA, GW250114, 2509.08054v1 | GW250114는 원문: 신호 대 잡음비 80, 질량 33.6과 32.2 \(M_\odot\), 남은 블랙홀 \(62.7^{+1.0}_{-1.1}\,M_\odot\), 스핀 \(0.68\pm0.01\), 넓이 증가가 분석 조건에 따라 3.4σ~5σ 이상. 학술지 서지는 확인 필요 |
| 5 | L. C. B. Crispino, A. Higuchi, G. E. A. Matsas, 0710.5373v1 (Rev. Mod. Phys. 80, 787) | 원문. **부호 \((+,-,-,-)\)**, \(\hbar = c = G = k = 1\) |
| 5·6 | T. Jacobson, gr-qc/0308048v3 | 원문. **부호 \((+,-,-,-)\)** |
| 6 | S. W. Hawking, Commun. Math. Phys. 43 (1975) 199 · D. N. Page, Phys. Rev. D 13 (1976) 198 | 열지 못함(확인 필요) |
| 6·7 | D. N. Page, hep-th/0409024v3 (New J. Phys. 7, 203) · J. R. M. de Nova 외, 1809.00913v2 (Nature 569, 688) | Page는 원문(수명의 숫자는 없음) |
| 8 | D. N. Page, gr-qc/9305007v2 (Phys. Rev. Lett. 71, 1291) | 원문. 공식은 **추측**으로 제시됨. 증명은 Foong-Kanno(1994), Sánchez-Ruiz(1995), Sen(1996)으로 기억(확인 필요) |
| 8 | D. N. Page, hep-th/9306083v2 · D. N. Page, 1301.4995v3 | 1301.4995는 초록: 페이지 시간이 수명의 53.81%, 그때 엔트로피가 처음의 59.75%, 엔트로피 비 1.4847(광자와 중력자) |
| 8 | S. D. Mathur, 0909.1038v2 · Almheiri-Marolf-Polchinski-Sully, 1207.3123v4 · Susskind-Thorlacius-Uglum, hep-th/9306069v2 · Hayden-Preskill, 0708.4025v2 · Harlow-Hayden, 1301.4504v4 · Maldacena-Susskind, 1306.0533v2 | |
| 8·9 | D. Harlow, 1409.1231v5 (Rev. Mod. Phys. 88, 015002) · J. Polchinski, 1609.04036v1 | |
| 9 | Almheiri-Hartman-Maldacena-Shaghoulian-Tajdini, 2006.06872v1 (Rev. Mod. Phys. 93, 035002) | 원문. 섬 공식 \(S_{\mathrm{Rad}} = \min_X\{\mathrm{ext}_X[\mathrm{Area}(X)/4G_N + S_{\mathrm{semi}}(\Sigma_{\mathrm{Rad}}\cup\Sigma_{\mathrm{Island}})]\}\), 뒤섞임 시간 \(r_s\log S_{\mathrm{BH}}\) |
| 9 | Penington 1905.08255v3 · Almheiri-Engelhardt-Marolf-Maxfield 1905.08762v3 · Almheiri-Mahajan-Maldacena-Zhao 1908.10996v2 · Almheiri-Mahajan-Maldacena 1910.11077 · Penington-Shenker-Stanford-Yang 1911.11977v2 · Almheiri 외 1911.12333v2 | 1910.11077은 원문: 섬이 없으면 \(S = \tfrac c3\ln[\tfrac\pi\beta\cosh\tfrac{2\pi t}{\beta}]\) |
| 9 | Ryu-Takayanagi hep-th/0603001v2 · Hubeny-Rangamani-Takayanagi 0705.0016v3 · Lewkowycz-Maldacena 1304.4926v2 · Faulkner-Lewkowycz-Maldacena 1307.2892v2 · Engelhardt-Wall 1408.3203v3 | |

### 1-6. 확립된 것과 논쟁 중인 것 (8·9장)

2027-01-01에 arXiv에서 초록을 읽어 정리한 것입니다. **9장을 쓸 때 다시 검색합니다**(그 사이 새 글이 나옵니다). 9장 집필자는 인용하는 글의 본문을 직접 읽습니다.

| 주제 | 상태 | 출처 (확인한 판) |
|---|---|---|
| 무작위 순수 상태의 평균 얽힘 엔트로피(페이지 공식) | **확립**(수학 정리) | gr-qc/9305007v2. 기획 때 작은 차원에서 수치로 확인(9절) |
| 유니타리 증발이면 복사의 미세 엔트로피가 페이지 곡선을 따른다 | **확립**(전제가 참이면) | hep-th/9306083v2, 1301.4995v3 |
| 준고전 중력의 경로적분으로 페이지 곡선을 얻는다(섬 공식, 복제 웜홀) | **모형 안에서 확립**: JT 중력과 2차원 물질, 욕조와 붙인 AdS 블랙홀. 4차원 점근적으로 평평한 블랙홀은 근거가 간접적 | 2006.06872v1과 그 참고 문헌 |
| 섬은 중력자에 질량이 있을 때만 있는가 | **논쟁 중** | 질량이 필요하다: Geng-Karch 2006.02438v2, Geng 외 2012.04671v2, 2107.03390v2, Geng 2509.22775v1, Geng 외 6인 2602.06543v1. 필요 없다: Antonini-Chen-Maxfield-Penington 2506.04311v1. 관련: Laddha-Prabhu-Raju-Shrivastava 2002.02448v2, Raju 2012.05770v2 |
| 닫힌 우주의 힐베르트 공간은 1차원인가, 관측자를 넣으면 어떻게 되는가 | **논쟁 중** | Marolf-Maxfield 2002.08950v1, Harlow-Usatyuk-Zhao 2501.02359v2, Abdalla-Antonini-Iliesiu-Levine 2501.02632v2, Engelhardt-Gesteau-Harlow 2507.06046v1, Harlow 2602.03835v2, Nomura-Ugajin 2602.13387v4 |
| 정보가 어떻게 나오는가(동역학), 안쪽의 기술, 방화벽이 있는가 | **미해결** | AMPS 1207.3123v4, Akers-Engelhardt-Harlow-Penington-Vardhan 2207.06536v2 |
| 앙상블 평균과 인수분해 문제 | **미해결** | Saad-Shenker-Stanford 1903.11115v1, Marolf-Maxfield 2002.08950v1 |
| 운루 효과, 호킹 복사 | **직접 관측된 적 없음.** 유사계(응축, 갇힌 이온)의 실험과 제안만 있음 | 1809.00913v2, Luo 외 2510.24163v1(갇힌 이온의 유사 실험), Danielson-Engelhardt-Winslow 2607.17744v2(제안) |

### 1-7. 이 책이 다루지 않는 것

- 커 해의 유도, 튜콜스키 방정식, 준정규 모드의 계산, 수치 상대론.
- 굽은 시공간 양자장론의 일반론(아다마르 상태, 재규격화된 \(\langle T_{\mu\nu}\rangle\)의 계산)과 스피너·게이지 장의 양자화. 이 책의 양자장은 **실수 스칼라 장 하나**이고 나머지는 진술합니다.
- 끈 이론의 상태 수 세기, AdS/CFT의 사전. 점근적 안전성에서 본 블랙홀은 뒤 책의 몫이고 9장 끝의 콜아웃에서 예고만 합니다.

## 2. 목차

장 번호가 읽는 순서입니다. **쓰는 순서는 다릅니다**(10-3절): 5장이 기준 장이고 가장 먼저 씁니다.

| 부 | 장 | 제목 | 절 |
|---|---|---|---|
| 1 고전 블랙홀 | 01 | 커 해와 커-뉴먼 해 | 도는 블랙홀은 무엇이 다른가 · 커 계량과 대칭 · 지평선과 고리 특이점 · 에르고 영역과 펜로즈 과정 · 적도면의 궤도 · 지평선의 각속도, 넓이, 비가역 질량 · 전하를 더하면: 커-뉴먼 해 · 유일성 정리와 관측 |
| | 02 | 인과 구조와 펜로즈 도형 | 무한대를 종이 위에 · 인과적 미래와 코시 곡면 · 민코프스키 시공간의 등각 조임 · 슈바르츠실트의 펜로즈 도형 · 사건 지평선의 정의 · 안쪽 지평선과 코시 지평선 · 더시터르와 우주론의 지평선 · 킬링 지평선과 표면 중력 |
| | 03 | 특이점 정리 | 특이점은 대칭 탓인가 · 오펜하이머-스나이더 붕괴 · 측지선 다발: 팽창, 층밀림, 회전 · 라이초두리 방정식 · 에너지 조건과 초점 정리 · 갇힌 곡면과 겉보기 지평선 · 펜로즈의 특이점 정리 · 호킹-펜로즈 정리와 우주 검열 |
| | 04 | 블랙홀 역학의 네 법칙 | 블랙홀이 할 수 없는 일 · 질량과 각운동량: 코마 적분 · 제0법칙 · 스마르 공식 · 제1법칙 · 제2법칙: 넓이 정리 · 넓이 정리가 금하는 것 · 열역학과의 대응과 제3법칙 |
| 2 양자 블랙홀 | 05 | 운루 효과 | 가속하는 관측자에게 진공은 비어 있는가 · 스칼라 장의 모드 전개와 양자화 · 클라인-고든 내적과 양의 진동수 · 보골류보프 변환 · 린들러 모드 · 민코프스키 진공은 린들러 관측자에게 열적이다 · 운루-드윗 검출기 · 해석과 검증 |
| | 06 | 호킹 복사 | 블랙홀은 왜 검지 않은가 · 굽은 시공간의 스칼라 장 · 슈바르츠실트 배경의 모드와 퍼텐셜 장벽 · 붕괴하는 별을 지나는 빛 · 보골류보프 계수와 플랑크 스펙트럼 · 회색체 인자 · 세 진공 상태와 에너지 흐름 · 증발 |
| | 07 | 블랙홀 열역학 | 엔트로피가 있어야 하는 까닭 · 유클리드 슈바르츠실트와 온도 · 유클리드 작용과 분배 함수 · 엔트로피 \(A/(4G)\) · 음의 열용량과 안정성 · 일반화된 제2법칙 · 엔트로피는 무엇을 세는가 |
| 3 정보 역설 | 08 | 정보 역설 | 순수 상태가 혼합 상태로 · 미세 엔트로피와 거친 엔트로피 · 무작위 상태의 부분계: 페이지 정리 · 페이지 곡선과 페이지 시간 · 작은 보정으로는 고쳐지지 않는다 · 정보는 얼마나 빨리 나오는가 · 상보성과 방화벽 · 무엇을 포기할 것인가 |
| | 09 | 섬 공식과 최근 진전 | 2019년에 무엇이 바뀌었나 · 일반화 엔트로피와 양자 극값 곡면 · 섬 공식 · 장난감 모형에서 섬 찾기 · 복제 웜홀 · 얽힘 쐐기와 블랙홀의 안쪽 · 논쟁 중인 것 · 남은 질문 |

가목차(`books.js`)의 장 제목과 번호는 그대로이고 용어 둘만 바꿨습니다(5-8절).

## 3. 장 한 편의 구성

**상대성이론 GUIDE 3절을 그대로 따릅니다**(머리 · 절 7~8개 · 핵심 정리 5~8개 · 확인 퀴즈 4~6문항 · 연습문제 8~12개. 분량 130~150KB, 상한 170KB, 절 하나 25KB 이하. 동기 문단, 유도를 펼치는 법, 링크 꼴). 이 책에서 다른 점만 적습니다.

- **손 계산 상자 1~3개, 코드 상자 1~3개**이고 코드 상자 수는 손 계산 상자 수를 넘지 않습니다. 짝은 8절에 정해 두었습니다.
- **연습문제**: 손으로 끝까지 계산하는 문제 3개 이상, `[코드]` 문제 1~2개, 이 책의 뒤 장으로 이어지는 문제 1개 이상. 계량에서 \(\Gamma\)나 곡률을 구하는 문제는 1~4장에만 둡니다.
  - **부호를 옮기는 문제 1개**(5·6장): \((+,-,-,-)\)로 쓴 글(1-5절의 Jacobson, Crispino 외)의 식 하나를 이 책의 부호로 옮깁니다. 그 글에서 직접 확인한 식만 씁니다.
- **"다음에 쓰이는 곳"**: 이 책의 뒤 장은 본문 링크로 가리키고, `data-later` 콜아웃은 `asymptotic-safety`를 가리킬 때만 씁니다(6-3절. 6·7·9장에 하나씩).
- **8·9장**: 인용하는 글마다 arXiv 번호와 **판(v)**을 적고, 주장마다 "확립 / 모형 안에서 확립 / 논쟁 중 / 미해결" 가운데 하나를 붙입니다. 날짜가 드는 말에는 날짜를 적습니다.
- **단위**: 장 머리에서 그 장의 단위를 한 문장으로 밝힙니다(5-2절).
- **이 책 안의 다른 장 링크**: 대상이 `draft` 이상이면 렌더링된 번호를 확인해 `<a href="ch05.html#eq-unruh-temperature">5장 식 (5.31)</a>`처럼, 아직 빈 틀이면 번호 없이 `<a href="ch06.html#eq-hawking-flux">6장의 호킹 흐름</a>`처럼 8절의 계획 `id`로 겁니다. 이 책은 장을 번호 순서로 쓰지 않아 **번호 없는 링크가 많습니다.** 집필자는 그 목록을 보고서에 적고, 메인 세션이 대상 장이 `draft`가 된 뒤 번호를 채웁니다.

## 4. 부품과 번호

**상대성이론 GUIDE 4절(4-1~4-5)과 11-0절을 그대로 따릅니다.** 상자와 콜아웃의 종류, `id` 접두어, `a.ref`(같은 장 안에서만 번호를 채움), 손 계산 상자와 코드 상자의 꼴, 그림 규칙이 모두 같습니다. 다른 점은 다음뿐입니다.

- **공준 상자(`box post`)는 이 책에 없습니다.** 가정은 정리의 조건으로 적습니다(에너지 조건, 우주 검열, 중심 가정).
- **펜로즈 도형**(2·3·6·8·9장)은 SVG로 직접 그립니다. 빛꼴선은 45도, 시간은 위쪽, 특이점은 톱니선, 지평선은 파선, 정칙 중심 \(r = 0\)은 실선입니다. 캡션에 "각 점은 2-구"처럼 읽는 법을 적습니다.
  - 무한대는 본문에서 \(\mathscr I^\pm\)(`\mathscr{I}`), \(i^\pm\), \(i^0\)입니다. SVG 안에서는 `ℐ`(U+2110)에 `<tspan baseline-shift="super">+</tspan>`를 붙이고, 유니코드 위 첨자 글자는 쓰지 않습니다.
- 코드 상자의 상수는 5-2절을 씁니다.

## 5. 표기와 용어

### 5-1. 그대로 따르는 것

상대성이론 GUIDE 5절 전체입니다. 요점: 계량 \((-,+,+,+)\), \(c = 1\), **\(G\)는 끝까지 적음**, 리만 텐서는 \(S^2\)에서 \(R = +2/r_0^2\), \(G_{\mu\nu} + \Lambda g_{\mu\nu} = 8\pi GT_{\mu\nu}\), 고유 시간 \(\tau\), 유클리드 시간 \(t_{\mathrm E}\), 방위각 \(\phi\), 스칼라 장 \(\varphi\), 뉴턴 퍼텐셜 \(\Phi\), 킬링 벡터 \(\xi^\mu\), \(\nabla^2 = g^{\mu\nu}\nabla_\mu\nabla_\nu\)(`\Box`는 쓰지 않음. 평평하면 \(\partial^2\)), 거북 좌표 \(r_*\), 에딩턴-핀켈슈타인의 빛꼴 좌표 \(u = t - r_*\), \(v = t + r_*\), 크러스컬 좌표 \(T\), \(X\), \(\kappa\)는 **표면 중력**의 뜻으로만(\(8\pi G\)를 \(\kappa\)로 줄이지 않음), \(T_{\mathrm H} = \kappa/(2\pi)\), \(S_{\mathrm{BH}} = A/(4G)\), 외재 곡률 \(K = \nabla_\mu n^\mu\), 유클리드 중력 작용의 부호. 작은 양은 \(\varepsilon\)이고 `\epsilon`은 쓰지 않습니다. "지수"(첨자 아님), "더시터르", "로런츠".

### 5-2. 단위와 상수

- **\(c = 1\)은 전부, \(G\)는 끝까지 적습니다.** \(G = 1\)로 두는 곳은 없습니다. 길이를 \(GM\)으로 잰 수(\(r/(GM)\), \(GM\omega\))는 그렇게 적습니다.
- **1~4장**: \(\hbar\)가 나오지 않습니다(4장 8절에서만 한 번). 전하는 헤비사이드-로런츠 단위(`em-grad` 16장)입니다: \(r_Q^2 = GQ^2/(4\pi)\)(SI로는 \(GQ^2/(4\pi\varepsilon_0c^4)\)). 상대성이론 10장이 다르게 적었으면 차이를 밝힙니다.
- **5~9장**: 장 머리에서 밝히고 \(\hbar = k_{\mathrm B} = 1\)로 둡니다. 다음 자리에서 **\(\hbar\), \(c\), \(k_{\mathrm B}\)를 되살립니다.**
  - 장의 목표 식을 얻은 바로 뒤에 SI 꼴을 번호 식으로 한 번 적습니다(예: \(T_{\mathrm U} = \hbar a/(2\pi ck_{\mathrm B})\), \(T_{\mathrm H} = \hbar c^3/(8\pi GMk_{\mathrm B})\), \(S_{\mathrm{BH}} = k_{\mathrm B}c^3A/(4G\hbar)\)).
  - 손 계산 상자의 숫자 대입은 언제나 SI입니다.
  - \(\hbar \to 0\)에서 무엇이 사라지는지를 말할 때(온도는 0으로, 엔트로피는 무한대로).
- **엔트로피는 자연로그**로 정의하고 단위 없이 적습니다(nat). \(k_{\mathrm B} = 1\)이므로 온도는 에너지의 단위입니다. 비트로 말할 때만 \(\ln 2\)로 나눕니다. `qm-grad` 1장의 `eq-von-neumann-entropy`와 같은 약속입니다.
- 플랑크 눈금은 \(\ell_{\mathrm{Pl}}^2 = G\hbar\)(\(c = 1\))입니다. 글자는 상대성이론 6장의 `eq-planck-scales`가 쓰인 뒤 그쪽에 맞춥니다.
- 코드의 상수는 상대성이론 GUIDE 5-2절의 표 그대로입니다: `c = 299792458.0`, `hbar = 1.054571817e-34`, `kB = 1.380649e-23`, `G = 6.67430e-11`, `GMsun = 1.3271244e20`, `g_n = 9.80665`. 더하는 것: `Msun = GMsun/G`(\(1.98841\times10^{30}\) kg), `yr = 365.25*86400`, `Rsun = 6.957e8`(IAU 공칭값), 전자 질량 `9.1093837015e-31`, 기본 전하 `1.602176634e-19`. 우주의 나이는 138억 년, \(H_0 = 67.4\) km/s/Mpc(상대성이론 11장과 같음).

### 5-3. 장의 양자화 (5·6장)

| 기호·약속 | 내용 | 비고 |
|---|---|---|
| \(\varphi\), \(\hat\varphi\) | 실수 스칼라 장과 그 연산자. 작용 \(S = -\tfrac12\displaystyle\int d^4x\sqrt{-g}\,(g^{\mu\nu}\partial_\mu\varphi\,\partial_\nu\varphi + m^2\varphi^2)\), 방정식 \((\nabla^2 - m^2)\varphi = 0\) | 곡률 결합 \(R\varphi^2\)는 넣지 않음. 5·6장의 계산은 대부분 \(m = 0\) |
| 클라인-고든 내적 | \((f, g) = i\displaystyle\int_\Sigma d^3x\sqrt{\gamma}\;n^\mu\,(f^*\partial_\mu g - g\,\partial_\mu f^*)\). \(n^\mu\)는 \(\Sigma\)의 **미래를 향한** 단위 법선, 첫 자리에 대해 반선형 | 평평한 \(t\) = 일정 면에서 \(i\int d^3x\,(f^*\partial_tg - g\,\partial_tf^*)\). 방정식의 해이면 \(\Sigma\)에 기대지 않음 |
| **양의 진동수** | 시간꼴 킬링 벡터 \(\xi\)에 대해 \(\xi^\mu\partial_\mu f = -i\omega f\), \(\omega > 0\). 곧 \(e^{-i\omega t}\) | 양의 진동수 모드는 노름이 양수: \((f, f) > 0\), \((f^*, f^*) < 0\), \((f, f^*) = 0\) |
| 모드 전개 | \(\hat\varphi = \sum_i(a_if_i + a_i^\dagger f_i^*)\), \([a_i, a_j^\dagger] = \delta_{ij}\), \(a_i = (f_i, \hat\varphi)\) | 모드 연산자에는 모자를 씌우지 않고 **언제나 아래 글자**를 붙임(\(a_{\mathbf k}\), \(b_\omega\)). `qm-grad` 16장과 같음 |
| 평면파의 정규화 | 3+1차원 \(f_{\mathbf k} = e^{i\mathbf k\cdot\mathbf x - i\omega t}/\sqrt{(2\pi)^32\omega}\), 1+1차원 \(f_k = e^{ikx - i\omega t}/\sqrt{4\pi\omega}\). \((f_{\mathbf k}, f_{\mathbf k'}) = \delta^3(\mathbf k - \mathbf k')\) | \([a_{\mathbf k}, a^\dagger_{\mathbf k'}] = \delta^3(\mathbf k - \mathbf k')\). 로런츠 불변 정규화는 쓰지 않음 |
| **보골류보프 계수** | 둘째 모드 집합 \(F_J\)와 연산자 \(b_J\): \(F_J = \sum_i(\alpha_{Ji}f_i + \beta_{Ji}f_i^*)\), \(\alpha_{Ji} = (f_i, F_J)\), \(\beta_{Ji} = -(f_i^*, F_J)\) | \(b_J = \sum_i(\alpha^*_{Ji}a_i - \beta^*_{Ji}a_i^\dagger)\). 정규화 \(\sum_i(\alpha_{Ji}\alpha^*_{Ki} - \beta_{Ji}\beta^*_{Ki}) = \delta_{JK}\). \(\langle0_a\vert b_J^\dagger b_J\vert0_a\rangle = \sum_i\lvert\beta_{Ji}\rvert^2\). 글마다 \(\alpha\), \(\beta\)의 지수 순서와 켤레가 다르니 옮길 때 이 줄과 견줌 |
| 진공의 이름 | \(\vert0_{\mathrm M}\rangle\) 민코프스키, \(\vert0_{\mathrm R}\rangle\) 린들러, \(\vert0_{\mathrm{in}}\rangle\) 붕괴 전. 블랙홀의 세 상태는 \(\vert\mathrm B\rangle\)(불웨어), \(\vert\mathrm H\rangle\)(하틀-호킹), \(\vert\mathrm U\rangle\)(운루) | |
| 고유 가속도 | \(a\). 상대성이론 2장은 같은 양을 \(g_{\mathrm n}\)으로 적었습니다(표준 중력가속도의 값까지 뜻함). 5장 1절에서 차이를 밝힘 | 커 매개변수 \(a\)와는 장이 다름(5-7절) |
| 린들러 좌표 | 상대성이론 2장의 \((\tilde t, \tilde x)\)에서 출발: \(ds^2 = -(1 + a\tilde x)^2d\tilde t^2 + d\tilde x^2\). **등각 좌표** \(\tilde x_*\)를 \(1 + a\tilde x = e^{a\tilde x_*}\)로 정의(거북 좌표 \(r_*\)를 흉내 낸 이름): \(ds^2 = e^{2a\tilde x_*}(-d\tilde t^2 + d\tilde x_*^2)\). 빛꼴 좌표 \(\tilde u = \tilde t - \tilde x_*\), \(\tilde v = \tilde t + \tilde x_*\) | 민코프스키의 \(u = t - x\), \(v = t + x\)(원점을 지평선의 교점으로 옮김)와 \(u = -a^{-1}e^{-a\tilde u}\), \(v = a^{-1}e^{a\tilde v}\). 왼쪽 쐐기는 \((\bar t, \bar x_*)\)이고 \(u = a^{-1}e^{a(\bar t + \bar x_*)}\). **\(\xi\), \(\eta\)를 린들러 좌표로 쓰지 않음** |
| 린들러 모드 | 오른쪽 쐐기의 오른쪽으로 가는 모드 \(F^{\mathrm R}_\omega = (4\pi\omega)^{-1/2}e^{-i\omega\tilde u} = (4\pi\omega)^{-1/2}(-au)^{i\omega/a}\) (\(u < 0\)), 왼쪽 쐐기 \(F^{\mathrm L}_\omega = (4\pi\omega)^{-1/2}(au)^{-i\omega/a}\) (\(u > 0\)). 연산자 \(b^{\mathrm R}_\omega\), \(b^{\mathrm L}_\omega\) | \(F^{\mathrm R}_\omega + e^{-\pi\omega/a}(F^{\mathrm L}_\omega)^*\)는 \(u\)의 아래 반평면에서 해석적이라 민코프스키의 양의 진동수만 가짐 |
| 와이트먼 함수 | \(W(x, x') = \langle0\vert\hat\varphi(x)\hat\varphi(x')\vert0\rangle\). 3+1차원 질량 없는 장: \(W = \dfrac{1}{4\pi^2\big(\lvert\Delta\mathbf x\rvert^2 - (\Delta t - i\varepsilon)^2\big)}\) | |
| 검출기 | 에너지 간격 \(E\)(들뜸이 \(E > 0\)), 결합 \(\lambda\,\hat m(\tau)\,\hat\varphi(x(\tau))\), 단위 고유 시간당 응답 함수 \(\mathcal F(E) = \displaystyle\int_{-\infty}^\infty d\Delta\tau\,e^{-iE\Delta\tau}\,W(\Delta\tau)\) | 켜고 끄는 함수는 쓰지 않고 전이율만 다룸 |
| 회색체 인자 | \(\Gamma_\ell(\omega)\): 지평선에서 나온 모드가 무한대에 닿는 확률 = 무한대에서 들어온 파가 흡수될 확률. \(\langle N_{\omega\ell m}\rangle = \Gamma_\ell(\omega)/(e^{2\pi\omega/\kappa} - 1)\) | 퍼텐셜 \(V_\ell(r) = \big(1 - \tfrac{2GM}{r}\big)\Big(\dfrac{\ell(\ell+1)}{r^2} + \dfrac{2GM}{r^3}\Big)\), 방정식 \(\dfrac{d^2\psi}{dr_*^2} + (\omega^2 - V_\ell)\psi = 0\) |

### 5-4. 인과 구조, 다발, 지평선 (2~4장)

| 기호·약속 | 내용 | 비고 |
|---|---|---|
| \(I^\pm(S)\), \(J^\pm(S)\) | 시간적 미래·과거(시간꼴 곡선으로 닿는 점), 인과적 미래·과거(시간꼴이거나 빛꼴인 곡선으로) | 상대성이론 2장의 `def-causal-classification`을 시공간 전체로 넓힌 것 |
| \(D^\pm(S)\), \(D(S)\) | 미래·과거 의존 영역, \(D = D^+\cup D^-\). **코시 곡면**: \(D(\Sigma)\)가 시공간 전체인 공간꼴 곡면 \(\Sigma\). 코시 곡면이 있으면 **대역 쌍곡** | 코시 지평선은 \(D^\pm(\Sigma)\)의 경계 |
| \(\mathscr I^\pm\), \(i^\pm\), \(i^0\) | 미래·과거 빛꼴 무한대, 시간꼴 무한대, 공간꼴 무한대 | |
| 사건 지평선 | \(\mathcal H^+ = \partial J^-(\mathscr I^+)\)(미래 사건 지평선). 블랙홀 영역은 \(J^-(\mathscr I^+)\)의 여집합 | 상대성이론 10장의 `def-event-horizon-schwarzschild`를 일반화 |
| 도형 좌표 | 빛꼴 좌표의 쌍 \((u, v)\)(민코프스키) 또는 \((U, V) = (T - X, T + X)\)(크러스컬)에 \(p = \arctan u\), \(q = \arctan v\). 도형의 좌표는 \(T_{\mathrm c} = q + p\), \(R_{\mathrm c} = q - p\) | 민코프스키: \(\tilde g_{\mu\nu} = \Omega^2g_{\mu\nu}\), \(\Omega = \cos T_{\mathrm c} + \cos R_{\mathrm c} = 2\cos p\cos q\), \(d\tilde s^2 = -dT_{\mathrm c}^2 + dR_{\mathrm c}^2 + \sin^2R_{\mathrm c}\,d\Omega^2\), \(r\,\Omega = \sin R_{\mathrm c}\). 크러스컬의 \(T\), \(X\)와 글자가 겹치지 않게 아래 글자 c(조인)를 붙임 |
| 다발의 접선과 매개변수 | 빛꼴 다발의 접선 \(k^\mu\), **아핀 매개변수** \(\lambda\)(\(k^\nu\nabla_\nu k^\mu = 0\)). 시간꼴 다발은 \(u^\mu\)와 \(\tau\) | 아핀이 아니면 \(k^\nu\nabla_\nu k^\mu = \kappa_kk^\mu\)이고 팽창은 \(\nabla_\mu k^\mu - \kappa_k\) |
| **팽창** | \(\vartheta\). 빛꼴 다발: 단면 넓이 \(\delta A\)에 대해 \(\vartheta = \dfrac{1}{\delta A}\dfrac{d\,\delta A}{d\lambda}\). 시간꼴 다발: \(\vartheta = \nabla_\mu u^\mu\) | **교재들은 \(\theta\)로 씁니다.** 이 책은 극각 \(\theta\)와 겹치지 않게 \(\vartheta\)(`\vartheta`)로 적고 3장에서 한 번 밝힘. 층밀림 \(\sigma_{\mu\nu}\), 회전 \(\omega_{\mu\nu}\) |
| 라이초두리 방정식 | 빛꼴: \(\dfrac{d\vartheta}{d\lambda} = -\tfrac12\vartheta^2 - \sigma_{\mu\nu}\sigma^{\mu\nu} + \omega_{\mu\nu}\omega^{\mu\nu} - R_{\mu\nu}k^\mu k^\nu\). 시간꼴: \(-\tfrac13\vartheta^2\)와 \(-R_{\mu\nu}u^\mu u^\nu\) | 점검: FLRW의 먼지에서 \(\vartheta = 3H\), \(R_{\mu\nu}u^\mu u^\nu = -3\ddot a/a\) |
| 갇힌 곡면 | 닫힌 공간꼴 2-곡면에서 미래를 향한 두 빛꼴 법선 \(k^\mu\)(바깥), \(\bar k^\mu\)(안)의 팽창 \(\vartheta_+\), \(\vartheta_-\)가 **둘 다 음수** | 정규화 \(k\cdot\bar k = -1\). 슈바르츠실트(들어오는 에딩턴-핀켈슈타인 좌표)의 2-구: \(\vartheta_+ = (1 - 2GM/r)/r\), \(\vartheta_- = -2/r\). 겉보기 지평선은 \(\vartheta_+ = 0\)인 곡면 |
| **표면 중력** | 킬링 지평선(킬링 벡터 \(\xi\)가 빛꼴인 빛꼴 초곡면) 위에서 \(\xi^\nu\nabla_\nu\xi^\mu = \kappa\,\xi^\mu\). 같은 말: \(\nabla_\mu(\xi^\nu\xi_\nu) = -2\kappa\,\xi_\mu\), \(\kappa^2 = -\tfrac12(\nabla^\mu\xi^\nu)(\nabla_\mu\xi_\nu)\) | \(\xi\)의 크기를 정해야 값이 정해짐: 정적이면 무한대에서 \(\xi^2 \to -1\), 커는 \(\xi = \partial_t + \Omega_{\mathrm H}\partial_\phi\). 린들러에서 고유 가속도 \(a\)인 관측자에게 맞춘 부스트 킬링 벡터는 \(\kappa = a\) |

### 5-5. 커와 커-뉴먼 (1·4장)

- 보이어-린드퀴스트 좌표 \((t, r, \theta, \phi)\). \(a = J/M\)(길이. \(a \le GM\)), \(\rho^2 = r^2 + a^2\cos^2\theta\), \(\Delta = r^2 - 2GMr + a^2 + r_Q^2\). 캐럴과 같은 글자입니다. 상대성이론 10장의 `eq-kerr-metric`이 다른 글자를 썼으면 1장 2절에서 차이를 밝힙니다.
- \(r_\pm = GM \pm\sqrt{G^2M^2 - a^2 - r_Q^2}\), \(\Omega_{\mathrm H} = \dfrac{a}{r_+^2 + a^2}\), \(A = 4\pi(r_+^2 + a^2)\), \(\kappa = \dfrac{r_+ - r_-}{2(r_+^2 + a^2)}\), \(\Phi_{\mathrm H} = \dfrac{Qr_+}{4\pi(r_+^2 + a^2)}\).
- 비가역 질량 \(M_{\mathrm{irr}}\): \(A = 16\pi G^2M_{\mathrm{irr}}^2\). 무차원 스핀 \(\chi = a/(GM) = J/(GM^2)\).
- 측지선의 보존량은 상대성이론 9장을 따라 \(\tilde E\), \(\tilde L\)(단위 질량당)입니다. 구면 조화의 차수는 \(\ell\), 방위 양자수는 \(m\)입니다.
- 제1법칙의 꼴: \(dM = \dfrac{\kappa}{8\pi G}dA + \Omega_{\mathrm H}dJ + \Phi_{\mathrm H}dQ\). 스마르 공식: \(M = \dfrac{\kappa A}{4\pi G} + 2\Omega_{\mathrm H}J + \Phi_{\mathrm H}Q\).

### 5-6. 엔트로피와 정보 (7~9장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(S_{\mathrm{BH}}\) | 베켄슈타인-호킹 엔트로피 \(A/(4G)\)(\(\hbar = 1\)). **거친 엔트로피**(열역학 엔트로피) | |
| \(S_{\mathrm{vN}}(\rho) = -\operatorname{tr}\rho\ln\rho\) | 폰 노이만 엔트로피. **미세 엔트로피** | 부분계의 것은 \(S_{\mathrm R}\)처럼 아래 글자로 |
| \(S_{\mathrm{gen}}\) | 일반화 엔트로피 \(A/(4G) + S_{\mathrm{vN}}(\text{바깥의 장})\) | |
| 부분계의 이름 | 곧은 글자로: \(\mathrm B\)(남은 블랙홀), \(\mathrm R\)(복사), \(\mathrm E\)(이른 복사), \(\mathrm L\)(늦은 모드), \(\mathrm P\)(지평선 안의 짝) | 넓이 \(A\)와 겹치지 않게 부분계를 A라고 부르지 않음. 다른 글의 (A, B, \(R_B\))는 이 책의 (P, L, E)로 기억(Harlow 1409.1231에서 확인 필요) |
| \(S_{m,n}\) | 차원 \(m \le n\)인 두 부분계의 무작위 순수 상태에서 작은 쪽의 평균 엔트로피. \(S_{m,n} = \displaystyle\sum_{k=n+1}^{mn}\frac1k - \frac{m-1}{2n}\) | `qm-grad` 1장 `prob-code-random-entanglement`와 같은 식 |
| \(t_{\mathrm{ev}}\), \(t_{\mathrm{Page}}\), \(t_{\mathrm{scr}}\) | 증발 시간, 페이지 시간, 뒤섞임 시간 \((\beta/2\pi)\ln S_{\mathrm{BH}}\) | 플랑크 시간은 \(t_{\mathrm{Pl}}\) |
| \(I(\mathrm X\!:\!\mathrm Y)\) | 상호 정보 \(S_{\mathrm X} + S_{\mathrm Y} - S_{\mathrm{XY}}\) | |
| 섬 공식 | \(S_{\mathrm R} = \min\,\operatorname*{ext}_{\partial\mathrm{Isl}}\Big[\dfrac{A(\partial\mathrm{Isl})}{4G} + S_{\mathrm{vN}}(\mathrm R\cup\mathrm{Isl})\Big]\) | 극값을 먼저 찾고 그 가운데 가장 작은 것 |

### 5-7. 겹치는 글자

| 글자 | 뜻들 | 가르는 법 |
|---|---|---|
| \(a\) | 고유 가속도(5장) / 커 매개변수 \(J/M\)(1·4·6장) / 눈금 인자 | 모드 연산자는 \(a_i\), \(a_{\mathbf k}\)처럼 언제나 아래 글자. 눈금 인자는 \(a(t)\). 9장의 섬의 끝은 \(a_{\mathrm q}\) |
| \(\theta\), \(\vartheta\) | 극각 / 팽창 | 5-4절 |
| \(\rho\) | 밀도 연산자(5·8·9장) / 에너지 밀도(3장) / 커의 \(\rho^2\)(1·4장) / 지평선 근처의 고유 거리(7장) | 한 절에서 두 뜻을 쓰지 않음 |
| \(\Omega\) | 등각 인자(2장) / \(\Omega_{\mathrm H}\) 지평선의 각속도 / \(d\Omega^2\) | 각속도는 언제나 아래 글자 H |
| \(\omega\), \(\sigma\) | 진동수 / 다발의 회전 \(\omega_{\mu\nu}\). 층밀림 \(\sigma_{\mu\nu}\) / \(\sigma_{\mathrm{abs}}\), \(\sigma_{\mathrm{SB}}\) | 지수와 아래 글자 |
| \(\lambda\) | 아핀 매개변수(2~4장) / 검출기의 결합 상수(5장 7절) | 장이 다름 |
| \(\beta\) | 역온도 / 보골류보프 계수 \(\beta_{Ji}\) / 8장의 엔트로피 비 \(\beta_{\mathrm r}\) | 계수는 언제나 지수를 붙임. 5·6장의 역온도는 \(2\pi/a\), \(2\pi/\kappa\)로 풀어 씀 |
| \(F\) | 둘째 모드 집합 \(F_J\) / 자유 에너지(7장) / \(F_{\mu\nu}\)(1장) / 응답 함수 \(\mathcal F\) | 지수와 글꼴 |
| \(T\), \(R\) | 온도(\(T_{\mathrm U}\), \(T_{\mathrm H}\)) / 크러스컬의 \(T\) / 도형의 \(T_{\mathrm c}\), \(R_{\mathrm c}\) / 곡률 \(R\) / 부분계 \(\mathrm R\) / 오른쪽 쐐기의 위 글자 \(\mathrm R\) | 온도는 아래 글자를 붙인 것만. 부분계는 곧은 글자 |
| \(A\), \(E\), \(N\) | 넓이 / 검출기의 에너지 간격, 에너지, 부분계 \(\mathrm E\) / 입자 수, 큐비트 수 | 부분계를 A라고 부르지 않음 |
| \(S\), \(I\) | 엔트로피 / 작용. 유클리드 작용은 \(I\)(7·9장), 상호 정보는 \(I(\mathrm X\!:\!\mathrm Y)\) | 상대성이론 7장은 유클리드 작용을 \(S_{\mathrm E}\)로 적음. 7장 3절에서 밝힘 |

### 5-8. 용어

상대성이론 GUIDE 5-9절의 표를 따르고 다음을 더합니다. 처음 나올 때 `<span class="term">`과 영어를 붙입니다.

| 우리말 | 영어 | 우리말 | 영어 |
|---|---|---|---|
| 에르고 영역, 정적 한계 | ergoregion, static limit | 틀 끌림 | frame dragging |
| 비가역 질량 | irreducible mass | 초방사 | superradiance |
| 등각 조임 | conformal compactification | 빛꼴 무한대 | null infinity |
| 의존 영역 | domain of dependence | 코시 곡면·지평선 | Cauchy surface / horizon |
| 대역 쌍곡 | globally hyperbolic | 킬링 지평선, 겉보기 지평선 | Killing / apparent horizon |
| 측지선 다발 | geodesic congruence | 팽창, 층밀림, 회전 | expansion, shear, twist |
| 라이초두리 방정식 | Raychaudhuri equation | 초점 정리, 켤레점 | focusing theorem, conjugate point |
| 갇힌 곡면 | trapped surface | 우주 검열 | cosmic censorship |
| 보골류보프 변환 | Bogoliubov transformation | 두 모드 압착 상태 | two-mode squeezed state |
| 와이트먼 함수 | Wightman function | 세부 균형, KMS 조건 | detailed balance, KMS condition |
| 회색체 인자 | greybody factor | 일반화 엔트로피 | generalized entropy |
| 미세·거친 엔트로피 | fine- / coarse-grained entropy | 페이지 곡선·시간 | Page curve / time |
| 뒤섞임 시간 | scrambling time | 상보성, 방화벽 | complementarity, firewall |
| 양자 극값 곡면 | quantum extremal surface | 섬, 복제 웜홀 | island, replica wormhole |
| 얽힘 쐐기 | entanglement wedge | 중심 가정 | central dogma (2006.06872의 말) |

- 가목차의 "레이쇼두리"는 "라이초두리"로, "양자 극대 곡면"은 "양자 극값 곡면"으로 바꿉니다. "에르고 구"는 경계면을 가리킬 때만 씁니다.
- "빛꼴"(null)과 "두 모드 압착 상태"는 집필 때 앞 책의 말(상대성이론 2장, `qm-grad` 3장 `prob-code-squeezed-state`)을 확인해 그쪽에 맞춥니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

`grep -rn 'data-later="[^"]*black-holes' books`(2027-01-01)로 찾은 콜아웃 11개와 본문의 언급입니다. **받는 장은 그 약속을 본문에서 실제로 지키고**, 앞 책의 해당 `id`를 링크합니다.

| 넘긴 곳 | 약속 | 받는 장·절 |
|---|---|---|
| `em-grad` 05 (콜아웃) | 도는 대전 블랙홀은 자기 쌍극자이고 \(g = 2\)(`eq-gyromagnetic-ratio`) | 1장 7절 |
| `em-grad` 06 (콜아웃) | 도는 블랙홀의 지평선은 저항이 있는 막처럼 행동하고(면 저항 \(\mu_0c \approx 377\,\Omega\)) 회전 에너지를 내놓음(`ex-homopolar-power-balance`) | 1장 7절에서 C 수준으로. 출처 Parikh-Wilczek gr-qc/9712077v2(앞 책이 적은 것. 집필 때 열어 확인) |
| `em-grad` 11 (콜아웃) | 쌍곡선 운동을 하는 관측자가 운루 효과의 관측자이고, 신호가 닿지 않는 경계가 지평선 | 5장 1절 |
| `em-grad` 14 (콜아웃), 15 (콜아웃·예제) | 쌍곡선 운동을 하는 전하는 복사하지만 반작용 힘은 0(`prob-hyperbolic-charge`, `ex-hyperbolic-no-reaction`). 가속 관측자가 보는 것과의 관계 | 5장 8절 |
| `qm-grad` 01 (콜아웃·문제) | 환산 밀도 연산자, 슈미트 분해, 무작위 순수 상태의 평균 얽힘 엔트로피가 정보 역설과 페이지 곡선의 바탕(`prob-code-random-entanglement`) | 5장 6절, 8장 3·4절 |
| `qm-grad` 11 (콜아웃·문제) | 회색체 인자는 장벽의 투과 계수(`eq-wkb-tunneling-probability`, 꼭대기 근처 \(1/(1 + e^{2\theta})\)), 지평선 근처 모드의 WKB | 6장 6절 |
| `qm-grad` 18 (콜아웃) | 허수 시간의 주기가 역온도라는 것이 호킹 온도로 가는 가장 짧은 길 | 7장 2절(6장 5절에서 예고) |
| `math-phys-grad` 16 (콜아웃·문제) | 회색체 인자 = 장벽 투과 계수(`eq-wkb-tunneling-uniform`, `prob-parabolic-barrier`) | 6장 6절 |
| `math-phys-grad` 17 (콜아웃·문제) | 회색체 인자의 연결 공식(`prob-poschl-teller-barrier`), 시간에 따라 바뀌는 배경의 입자 생성(`prob-parametric-oscillator`: "→ 『블랙홀』 6장") | 6장 6절. 입자 생성은 **5장 4절이 먼저 받고** 6장 2절이 다시 가리킴 |
| `math-phys-grad` 21 (콜아웃) | 유클리드 시간이 둘레 \(\beta\)인 원일 때의 열핵 | 7장 3절(진술) |
| `relativity` 02 (콜아웃 둘) | 인과 구조의 일반론 / `def-causal-classification`을 시공간 전체로 / 운루 온도가 린들러 좌표에서 \(1/(1 + g_{\mathrm n}\tilde x)\)로 변해 `ex-accelerated-fluid-column`과 맞음 | 2장 2절 / 5장 8절 |

### 6-2. 앞 책과 나누는 법

- **상대성이론 2장**: 린들러 좌표, 지평선, 쌍곡선 세계선은 링크만 합니다. 5장은 등각 좌표와 빛꼴 좌표만 새로 만듭니다.
- **상대성이론 9·10장**: 슈바르츠실트 해, 에딩턴-핀켈슈타인과 크러스컬 좌표, 정적 표면 중력, 유클리드 주기는 그 장의 결과를 씁니다. 그 장이 **진술**만 한 것을 이 책이 맡습니다: 커 해의 성질(1장), 펜로즈 도형과 사건 지평선·표면 중력의 일반 정의(2장), 역학 법칙(4장), 호킹 복사의 유도(6장), 유클리드 작용의 경계 항(7장).
- **`qm-grad` 1·18장**: 밀도 연산자, 엔트로피, 슈미트 분해, 분배 함수, 깁스 상태, 플랑크 분포는 링크합니다. 이 책은 "허수 시간의 주기 = 역온도"를 장(5장 7절)과 중력(7장)으로 옮기고, 문제로만 나온 페이지 공식을 8장 본문에서 다룹니다.
- **`math-phys-grad` 16·17장**: WKB와 연결 공식은 링크하고 회색체 인자에 적용만 합니다.

### 6-3. 굽은 시공간의 양자장론을 어디서 세우는가

가목차는 `asymptotic-safety` 1부(굽은 공간의 장)를 전제한다고 적었지만 그 책은 이 책보다 뒤에 쓰입니다. **이 의존을 없앱니다.** 이 책에 필요한 것은 이 책이 세웁니다.

| 세우는 것 | 장·절 | 수준 |
|---|---|---|
| 자유 스칼라 장의 모드 전개와 정준 양자화(평평한 시공간) | 5장 2절 | A |
| 클라인-고든 내적, 양의 진동수, 진공이 모드의 선택에 달렸다는 것 | 5장 3절 | A |
| 보골류보프 변환, 입자 수, 두 모드 압착 상태와 그 환산 상태 | 5장 4·6절 | A |
| 와이트먼 함수, 검출기의 응답, KMS 조건 | 5장 7절 | A |
| 굽은 시공간의 클라인-고든 방정식과 내적(코시 곡면에 기대지 않음), 대역 쌍곡성이 필요한 까닭, in/out 진공 | 6장 2절 | A |
| 블랙홀 배경의 세 진공 상태, \(\langle T_{\mu\nu}\rangle\)의 성질 | 6장 7절 | B·C |
| 유클리드 방법: 주기와 온도, 중력의 분배 함수 | 7장 2·3절 | A·B |

- **뒤 책은 이 책을 전제하지 않습니다.** `qft`와 `asymptotic-safety`가 같은 주제(모드 전개, 굽은 공간의 장, 운루 효과의 맛보기)를 자기 눈높이로 다시 세워도 됩니다. 이 책은 선택 책이라 겹쳐도 괜찮습니다. 뒤 책이 원하면 이 책의 `id`를 링크할 수 있고, 그래서 `draft` 뒤에는 `id`를 바꾸지 않습니다.
- 이 책에서 뒤 책으로는 그 책의 장이 쓰인 뒤에만 링크합니다. 그 전에는 `callout deep`에 `data-later="asymptotic-safety"`만 답니다: 6장(양자 보정으로 고친 계량과 증발의 끝), 7장(유클리드 경로적분과 작용의 부호), 9장(양자 중력 이론마다 블랙홀 엔트로피를 어떻게 세는가). 장 번호는 `data/books.js`의 가목차로 확인합니다.

### 6-4. 링크를 걸 때

상대성이론 GUIDE 6-4절과 이 파일 3절을 따릅니다. 아직 빈 틀인 상대성이론 장은 0-3절의 계획 `id`로 번호 없이 겁니다(`<a href="../../relativity/chapters/ch10.html#eq-kruskal-coordinates">상대성이론 10장의 크러스컬 좌표</a>`). **0-3절에 없는 `id`를 지어내 링크하지 않습니다.** 필요한 것이 없으면 보고서에 적습니다.

## 7. 실험

상대성이론 GUIDE 7절을 따릅니다(집필 에이전트는 실험 코드를 쓰지 않고 정적인 그림 뒤에 `<!-- sim: 이름 -->`만 남김. 구현은 opus/high이고 먼저 `docs/SIM-PITFALLS.md`를 읽음). 2027-01-01에 `assets/sims/phys.js`에는 이 책이 쓸 실험이 없습니다. 아래는 모두 **새로 만들 후보**이고, 없어도 장이 성립하게 씁니다.

| 장 | 실험 (`id`) | 바꾸는 값 | 보는 것 |
|---|---|---|---|
| 2 | `penrose-diagram` | 점 \((t, r)\)을 끌기, 민코프스키/슈바르츠실트 전환 | 같은 점과 빛원뿔이 도형의 어디로 가는지 |
| 1 | `kerr-equator` | 스핀 \(\chi\)(0~0.998) | 적도면의 \(r_\pm\), 정적 한계, 광자 궤도, ISCO, \(1 - M_{\mathrm{irr}}/M\) |
| 5 | `rindler-modes` | 가속도 \(a\), 진동수 \(\omega\) | 모드의 위상이 지평선 쪽에 쌓이는 모습, \(e^{-2\pi\omega/a}\)와 \(\langle N\rangle\) |
| 8 | `page-curve` | 큐비트 수 \(N\)(4~12), 표본 수 | 무작위 상태의 엔트로피 표본과 페이지 공식, 호킹의 직선 |
| 6 | `hawking-scales` | 질량(로그 눈금) | 온도, 봉우리 파장, 수명, 지평선 반지름 |

조심할 것(SIM-PITFALLS): 단위를 섞지 않기(길이는 \(GM\), 엔트로피는 nat인지 비트인지 판독 칸에), 0에 가까운 값의 백분율, 격자점이 특이점 선에 걸리는 것, 빈 판독 칸. 난수는 씨앗을 고정합니다.

우선순위는 `penrose-diagram`, `page-curve`입니다.

## 8. 장별 정보

- 절의 제목과 순서는 2절의 표를 그대로 따릅니다. **미리 정한 `id`는 이름을 바꾸지 않고 모두 만듭니다.** 절마다 `def-`·`thm-`·`ex-`를 더 만드는 것은 자유입니다.
- **기대 값은 기획 때 실제로 계산한 값**입니다(스크립트와 방법은 9절). "계산하지 않음"과 "확인 필요"는 집필자가 직접 확인하고 보고합니다. 수는 \(G = c = 1\)로 줄인 것이 아니라 \(GM\)을 단위로 잰 값입니다(예: \(r_+ = 1.8\,GM\)).
- 집필은 fable/high, 검토는 fable/xhigh입니다. **8·9장은 집필도 fable/xhigh**입니다(10-1절).

### 지금 쓸 수 있는가

| 장 | 지금? | 기다리는 것 | 까닭 (절 수준) |
|---|---|---|---|
| 05 | **지금** (기준 장, 단독) | 없음 | 평평한 시공간. 전제하는 장(상대성이론 1·2, `qm-grad` 1·3·12·16·18, `em-grad` 11, `math-phys-grad` 12·17)이 모두 쓰였음 |
| 08 | **지금도 가능** (5장과 함께, 또는 5장 확인 뒤) | 내용으로는 없음 | 5장에서 쓰는 것은 두 모드 상태 하나(`eq-minkowski-vacuum-two-mode`, `thm-rindler-reduced-thermal`)이고 그 꼴은 5-3절에 정해져 있어 계획 `id`로 링크하면 됨. 나머지는 `qm-grad` 1장. 블랙홀의 온도·엔트로피·수명은 상자 하나에 진술. 5장과 함께 쓰면 모양의 본보기는 상대성이론 1장 |
| 03 | 상대성이론 5·6장 뒤 | 상대성이론 4·5·6 | 공변 미분(4), 리치 텐서와 측지선 편차(5), 에너지 조건과 장 방정식(6). 보기의 계량(슈바르츠실트, FLRW)은 계획 `id`로 링크하고 팽창은 직접 계산. 2장의 정의는 5-4절에 글자까지 정해 두어 2장을 기다리지 않음 |
| 01, 02 | 상대성이론 9·10·11장 뒤 | 상대성이론 9, 10, (2장은) 11 | 1장은 슈바르츠실트의 궤도(9)와 `eq-kerr-metric`(10), 2장은 크러스컬 좌표(10)와 더시터르(11). 두 장은 서로의 계획 `id`만 링크하므로 함께 씀 |
| 04, 06 | 위의 장들 뒤 | 04: 이 책 1·2·3, 상대성이론 15. 06: 이 책 2·5, 상대성이론 4·9·10 | 6장은 3·4장을 기다리지 않음(표면 중력의 일반 정의를 2장 8절에 둔 까닭) |
| 07 | 그 뒤 | 이 책 4·6, 상대성이론 7·10 | 유클리드 작용과 경계 항, 제1법칙, 호킹 온도 |
| 09 | 마지막 | 이 책 7·8 | 쓰기 직전에 1-6절을 다시 검색 |

### 1부 고전 블랙홀

#### 01 커 해와 커-뉴먼 해

- **선수 장**: 상대성이론 **9·10**, 4(킬링 벡터와 보존량). `em-grad` 5·6·16
- **`id`**: `eq-kerr-metric-boyer-lindquist` `eq-kerr-killing-vectors` `eq-zamo-angular-velocity`, `eq-kerr-horizons` `def-ring-singularity` `eq-kerr-kretschmann`, `def-ergoregion` `eq-static-limit` `thm-penrose-process-bound` `eq-penrose-energy-bound`, `eq-kerr-equatorial-potential` `eq-kerr-isco` `eq-kerr-photon-orbits`, `def-horizon-angular-velocity` `eq-horizon-angular-velocity` `eq-kerr-horizon-area` `def-irreducible-mass` `eq-irreducible-mass`, `eq-kerr-newman-metric` `eq-kerr-newman-potential` `ex-kerr-newman-gyromagnetic`, `thm-black-hole-uniqueness`
- **대표 계산**: \(\Delta = 0\)에서 \(r_\pm\) · \(g_{tt} = 0\)에서 정적 한계 \(r = GM + \sqrt{G^2M^2 - a^2\cos^2\theta}\) · 지평선에서 빛꼴이 되는 킬링 벡터 \(\partial_t + \Omega_{\mathrm H}\partial_\phi\) · 에르고 영역에서 \(\tilde E < 0\)인 궤도 · \(\tilde E - \Omega_{\mathrm H}\tilde L \ge 0\)에서 \(\delta M_{\mathrm{irr}} \ge 0\)
- **손 계산·코드**
  - `calc-kerr-horizon-numbers`(\(a = 0.6\,GM\): \(r_+ = 1.8\,GM\), \(r_- = 0.2\,GM\), \(\Omega_{\mathrm H} = 1/(6GM)\), \(A = 14.4\pi(GM)^2\), \(M_{\mathrm{irr}} = 0.948683M\)이라 뽑을 수 있는 몫 5.1317%. \(\chi = 0.9\): 15.2684%, 0.998: 27.0886%, 1: \(1 - 1/\sqrt2 = 29.2893\%\). 태양 질량이면 \(r_+ = 2657.9\) m, \(\Omega_{\mathrm H} = 33\,837.6\) rad/s. \(J_{\max} = GM^2/c = 8.802\times10^{41}\) kg m²/s) → `code-kerr-vacuum-check`(계량과 1·2차 미분을 한 점 \((r, \theta) = (3GM, 1.1)\)에서 값으로 만들어 곡률을 조립: \(\max\lvert R_{\mu\nu}\rvert \sim 10^{-16}\), 크레치만 불변량 \(0.0550092527/(GM)^4\) = 닫힌 꼴 \(48G^2M^2(r^2 - a^2\cos^2\theta)(\rho^4 - 16a^2r^2\cos^2\theta)/\rho^{12}\). \(S^2\)에서 \(R = +2/r_0^2\)를 `assert`. 로컬 0.28초(SymPy 미분 + 수치 대입). 브라우저에서 3초를 넘으면 NumPy 차분으로 바꿈)
  - `calc-penrose-process`(적도 \(r = 1.9\,GM\): \(g_{tt} = +0.052632\), 시간꼴 궤도의 각속도는 \(0.050419 < GM\,\Omega < 0.240033\), 국소 무회전 관측자 0.145226. \(GM\,\Omega = 0.054211\)이면 \(\tilde E = -0.332249\), \(\tilde L = -7.149987\,GM\), \(\tilde E - \Omega_{\mathrm H}\tilde L = 0.859416 > 0\). 극한 커에서 한 번 쪼개 얻는 최대 이득 \((\sqrt2 - 1)/2 = 20.7107\%\))
  - `calc-kerr-isco`(\(a = 0.6\,GM\): 순행 \(3.829069\,GM\), 결합 에너지 9.1213%. 역행 \(7.850686\,GM\), 4.3401%. \(a = 0\): \(6\,GM\), 5.7191%. 극한: 순행 \(1 - 1/\sqrt3 = 42.2650\%\), 역행 3.7750%. 광자 궤도 \(2.188914\,GM\), \(3.629850\,GM\)) → `code-kerr-equatorial-orbits`(원 궤도 에너지 \(\tilde E(r)\)의 최솟값을 수치로 찾아 닫힌 공식과 대조)
- **증명 수준**: A — 지평선, 에르고 영역, \(\Omega_{\mathrm H}\), 넓이, 적도 궤도, 펜로즈 과정의 부등식. B — 진공 해라는 것(코드), 카터 상수와 일반 궤도, 커-뉴먼이 아인슈타인-맥스웰 해라는 것(문제에서 수치로: \(\max\lvert G_{\mu\nu} - 8\pi GT_{\mu\nu}\rvert \sim 10^{-16}\), 퍼텐셜 \(A = -\dfrac{Qr}{4\pi\rho^2}(dt - a\sin^2\theta\,d\phi)\)). C — 유일성 정리, 우주 검열, 스핀의 관측값(출처를 집필자가 확인)
- **예제·문제의 방향**: \(a \to 0\)과 \(M \to 0\)(타원체 좌표의 평평한 공간) 극한, 틀 끌림, 지평선 넓이를 유도 계량에서, 극한 전하 \(Q = 1.714\times10^{20}\) C(태양 질량), \(g = 2\)(먼 곳의 \(A_\phi \to Qa\sin^2\theta/(4\pi r)\)에서 \(\mu = Qa\)), 막 그림(C). (→ 4장) \(dM\)과 \(dA\)의 관계
- **경계**: 표면 중력은 2장 8절이 정의하고 커의 값은 4장 3절이 계산. 펜로즈 도형은 2장 6절. 초방사는 4장 7절. 커의 호킹 복사는 6장에서 진술

#### 02 인과 구조와 펜로즈 도형

- **선수 장**: 상대성이론 **2·10**, 9, 11
- **`id`**: `def-causal-future` `def-domain-of-dependence` `def-cauchy-surface` `def-global-hyperbolicity`, `eq-compactified-null-coordinates` `eq-minkowski-conformal-metric` `def-conformal-infinity`, `eq-kruskal-compactified` `thm-schwarzschild-singularity-spacelike`, `def-future-event-horizon` `def-black-hole-region` `thm-horizon-null-generators`, `def-cauchy-horizon` `eq-reissner-nordstrom-horizons`, `eq-de-sitter-conformal-diagram`, `def-killing-horizon` `def-surface-gravity` `eq-surface-gravity-definition` `eq-surface-gravity-gradient` `eq-surface-gravity-formula` `thm-bifurcate-killing-horizon`
- **대표 계산**: \(\arctan\)로 조이면 \(\Omega = \cos T_{\mathrm c} + \cos R_{\mathrm c}\) · 크러스컬의 특이점 \(T^2 - X^2 = 1\)이 도형에서 수평선 \(p + q = \pi/2\) · 붕괴하는 별의 도형을 두 도형을 이어 붙여 · \(\nabla_\mu(\xi^2) = -2\kappa\xi_\mu\)로 \(\kappa = 1/(4GM)\)
- **손 계산·코드**
  - `calc-minkowski-compactification`(\((t, r) \to (T_{\mathrm c}, R_{\mathrm c})/\pi\): \((0,1) \to (0, 0.5)\), \((1,0) \to (0.5, 0)\), \((1,1) \to (0.3524, 0.3524)\), \((3,1) \to (0.7744, 0.0696)\), \((0,10) \to (0, 0.9365)\)) → `code-penrose-minkowski`(\(r\) = 일정, \(t\) = 일정 곡선의 도형 좌표와 \(r\,\Omega = \sin R_{\mathrm c}\) 확인)
  - `calc-kruskal-to-diagram`(\(r = 3GM\)에 머무는 관측자: \(t = 0,\ 4GM,\ 20GM\)에서 \((T, X) = (0, 1.4969)\), \((1.7592, 2.3099)\), \((111.08, 111.09)\), 도형 좌표 \((T_{\mathrm c}, R_{\mathrm c})/\pi = (0, 0.6251)\), \((0.2631, 0.5835)\), \((0.4954, 0.5018)\)로 \(i^+\)에 다가감. 크러스컬의 정규화는 \(X = \sqrt{r/(2GM) - 1}\,e^{r/(4GM)}\cosh(t/(4GM))\)로 가정. 상대성이론 10장의 `eq-kruskal-coordinates`와 다르면 값을 다시 계산) → `code-penrose-schwarzschild`(머무는 관측자와 떨어지는 관측자의 세계선을 도형 좌표로. 특이점 위에서 \(p + q = \pi/2\))
  - `calc-surface-gravity-killing`(슈바르츠실트 \(1/(4GM)\). 라이스너-노르드스트룀 \(r_Q = 0.8\,GM\): \(r_\pm = 1.6,\ 0.4\,GM\), \(\kappa_+ = 0.234375/(GM)\), \(\kappa_- = 3.75/(GM)\). 더시터르 \(1/r_0\). 린들러 \(a\))
- **증명 수준**: A — 등각 조임, 특이점이 공간꼴이라는 것, 표면 중력의 세 꼴이 같다는 것. B — 라이스너-노르드스트룀과 커의 도형(좌표 조각을 잇는 법), 지평선의 생성선이 빛꼴 측지선이라는 것. C — 대역 쌍곡성의 정리(게로크), 코시 지평선의 불안정성, 우주 검열
- **예제·문제의 방향**: 2차원 민코프스키의 도형(마름모), 린들러 쐐기를 도형에, 붕괴하는 별에서 사건 지평선이 별 표면보다 먼저 생기는 것, FLRW의 입자 지평선과 사건 지평선(상대성이론 11장 링크), 더시터르의 정사각 도형. (→ 6장) 붕괴 도형에서 \(\mathscr I^-\)의 마지막 광선
- **경계**: 갇힌 곡면과 겉보기 지평선은 3장. 제0법칙(표면 중력이 일정)은 4장. 인과 구조의 정리는 진술만. 상대성이론 10장이 이미 보인 크러스컬 확장은 다시 유도하지 않음

#### 03 특이점 정리

- **선수 장**: 상대성이론 **4·5·6**. 9~11은 계획 `id`로 링크만. 이 책 2장의 정의는 5-4절의 글자로 쓰고 번호 없이 링크
- **`id`**: `eq-oppenheimer-snyder-interior` `eq-oppenheimer-snyder-collapse-time`, `def-geodesic-congruence` `def-expansion-shear-twist` `eq-expansion-area`, `thm-raychaudhuri-null` `eq-raychaudhuri-null` `eq-raychaudhuri-timelike`, `thm-focusing` `eq-focusing-bound`, `def-trapped-surface` `eq-schwarzschild-sphere-expansions` `def-apparent-horizon`, `def-geodesic-incompleteness` `thm-penrose-singularity`, `thm-hawking-penrose` `def-cosmic-censorship`
- **대표 계산**: \(B_{\mu\nu} = \nabla_\nu k_\mu\)를 팽창·층밀림·회전으로 나누고 \(k^\lambda\nabla_\lambda\)를 걸어 라이초두리 방정식 · \(R_{\mu\nu}k^\mu k^\nu = 8\pi GT_{\mu\nu}k^\mu k^\nu \ge 0\)이면 \(\vartheta_0 < 0\)에서 \(\lambda \le 2/\lvert\vartheta_0\rvert\) 안에 \(\vartheta \to -\infty\) · 들어오는 에딩턴-핀켈슈타인 좌표의 2-구에서 \(k = \partial_v + \tfrac12f\,\partial_r\), \(\bar k = -\partial_r\), \(\vartheta_+ = \nabla_\mu k^\mu - \tfrac12f' = f/r\)
- **손 계산·코드**
  - `calc-oppenheimer-snyder-time`(먼지 공: \(\tau = \tfrac\pi2\sqrt{R_0^3/(2GM)}\). 태양의 질량과 반지름이면 1769.2 s = 29.49분. \(R_0 = 5r_{\mathrm s}\): 전체 \(35.1241\,GM\), 표면이 \(r = 2GM\)을 지난 뒤 \(1.4232\,GM\)(\(R_0 \to \infty\)이면 \(\tfrac43GM\)). 태양 질량에서 \(\pi GM/c^3 = 15.474\) μs) → `code-collapse-trapped-surfaces`(사이클로이드 \(R = \tfrac12R_0(1 + \cos\eta)\), \(\tau = \sqrt{R_0^3/(8GM)}(\eta + \sin\eta)\). 공변 반지름 비 \(x\)인 껍질이 갇히는 조건 \(\tfrac12(1 + \cos\eta) = (r_{\mathrm s}/R_0)x^2\): \(R_0 = 5r_{\mathrm s}\)에서 \(x = 1,\ 0.5,\ 0.1\)이 \(\eta = 2.2143,\ 2.6906,\ 3.0521\)(\(\tau = 33.7009,\ 34.9548,\ 35.1227\,GM\))에 갇힘. 겉보기 지평선은 표면에서 생겨 안으로 들어감)
  - `calc-sphere-expansions`(\(r = 4,\ 2,\ 1\,GM\): \((\vartheta_+, \vartheta_-) = (+0.125, -0.5)\), \((0, -1)\), \((-1, -2)\), 단위 \(1/(GM)\)) → `code-raychaudhuri-focusing`(\(\vartheta_0 = -0.5\): 진공이고 층밀림이 없으면 정확히 \(\lambda = 4\)에서 발산. \(R_{\mu\nu}k^\mu k^\nu = 0.3e^{-\lambda}\)를 넣으면 2.9958)
  - `calc-cosmological-focusing`(\(\vartheta = 3H\). 과거로 \(3/\vartheta_0 = 1/H_0 = 14.507\) Gyr 안에 발산. 물질만 있는 평평한 우주의 나이 \(2/(3H_0) = 9.672\) Gyr. \(H_0 = 67.4\))
- **증명 수준**: A — 라이초두리 방정식(빛꼴은 끝까지, 시간꼴은 같은 길로 요약), 초점 정리, 슈바르츠실트와 먼지 공의 갇힌 곡면. B — 펜로즈 정리(1965): 가정(빛꼴 에너지 조건, 콤팩트하지 않은 코시 곡면, 갇힌 곡면)과 결론(빛꼴 측지선 불완비), 증명의 얼개(\(\partial J^+\)의 생성선이 켤레점 너머로 갈 수 없음 → \(\partial J^+\)가 콤팩트 → 코시 곡면과 모순). C — 호킹-펜로즈 정리, 켤레점의 정리, 우주 검열
- **예제·문제의 방향**: 평평한 공간의 빛원뿔(\(\vartheta = 2/\lambda\)), 회전이 있으면 초점이 늦어짐(뉴턴의 도는 먼지), 정리가 말하지 않는 것(곡률의 발산이 아니라 측지선 불완비), 에너지 조건을 어기는 보기(인플레이션, 호킹 복사 → 6장). (→ 4장) 지평선의 생성선에 초점 정리를 쓰면 넓이 정리
- **경계**: 인과 구조의 정의는 2장. 넓이 정리는 4장 6절. 2장을 기다리지 않도록 이 장이 쓰는 2장의 개념(\(J^\pm\), 코시 곡면, \(\mathscr I^+\))은 5-4절의 꼴로 한 번씩 되짚음
- **증명·유도 중심**: 예

#### 04 블랙홀 역학의 네 법칙

- **선수 장**: 이 책 **1·2·3**. 상대성이론 10·15, 4
- **`id`**: `def-komar-mass` `eq-komar-mass` `eq-komar-angular-momentum`, `thm-zeroth-law` `eq-kerr-surface-gravity`, `thm-smarr-formula` `eq-smarr-formula`, `thm-first-law` `eq-first-law`, `thm-area-theorem` `eq-area-theorem`, `eq-merger-energy-bound` `eq-superradiance-condition`, `thm-third-law`
- **대표 계산**: 코마 적분으로 슈바르츠실트의 \(M\)(질량의 인수 \(1/(8\pi G)\)와 각운동량의 인수 \(1/(16\pi G)\)가 2배 다른 까닭. 전체 부호는 면 요소의 방향 약속에 달렸으므로 슈바르츠실트에서 \(M\)이 나오는지로 정함. 기획 때 계산하지 않음) · 커의 \(\kappa = (r_+ - r_-)/(2(r_+^2 + a^2))\)가 \(\theta\)에 기대지 않음 · \(A(M, J, Q)\)를 미분해 제1법칙 · 동차 함수의 오일러 정리로 스마르 공식
- **손 계산·코드**
  - `calc-first-law-kerr`(\(a = 0.6\,GM\): \(\kappa = 2/(9GM)\), \(8\pi/\kappa = 36\pi\,GM = 113.097336\,GM\), \((\partial A/\partial J)_M = -8\pi G\,\Omega_{\mathrm H}/\kappa = -6\pi G = -18.849556\,G\). 스마르: \(\kappa A/(4\pi G) + 2\Omega_{\mathrm H}J = 0.8M + 0.2M\)) → `code-first-law-kerr-newman`(\(GM = 1\), \(J = 0.5\), \(Q = 2\)(\(r_Q^2 = 0.3183\)): \(r_+ = 1.657031\), \(\kappa = 0.219321\), \(\Omega_{\mathrm H} = 0.166903\), \(\Phi_{\mathrm H} = 0.088033\). 차분으로 \(\partial A/\partial M = 114.59344\), \(\partial A/\partial J = -19.12599\), \(\partial A/\partial Q = -10.08799\)가 \(8\pi/\kappa\), \(-8\pi\Omega_{\mathrm H}/\kappa\), \(-8\pi\Phi_{\mathrm H}/\kappa\)와 같음. 스마르 합 1.000000000000)
  - `calc-merger-area-bound`(같은 질량의 슈바르츠실트 둘: 방출 \(\le 1 - 1/\sqrt2 = 29.2893\%\). 질량비 0.5: 25.4644%. 스핀이 반대인 극한 커 둘: 50%) → `code-area-theorem-mergers`(GW150914: \(36 + 29 \to 62\,M_\odot\), \(\chi = 0.67\)이면 처음 넓이 \(2.3422\times10^5\) km²(스핀 0 가정), 나중 \(3.6703\times10^5\) km², 비 1.5671, 방출 4.62%. GW250114: \(33.6 + 32.2 \to 62.7\), \(\chi = 0.68\): \(2.3737\times10^5 \to 3.7339\times10^5\) km², 비 1.5730, 방출 4.71%. GW150914의 입력값은 기억한 값이라 arXiv:1602.03837에서 확인 필요)
- **증명 수준**: A — 정적 구대칭과 커에서 제0법칙, 스마르 공식, 커-뉴먼의 제1법칙(해의 모임 안에서), 넓이 정리에서 오는 부등식들. B — 넓이 정리(초점 정리 + 우주 검열 + 빛꼴 에너지 조건: \(\vartheta < 0\)이면 생성선이 끝나야 하는데 지평선의 생성선은 미래로 끝나지 않음), 제1법칙의 물리 과정 꼴. C — 제0법칙의 일반 증명(우세 에너지 조건), 제3법칙, 월드의 뇌터 전하 방법
- **예제·문제의 방향**: 1장의 음의 에너지 입자로 \(\delta A/(8\pi G\mu) = (\tilde E - \Omega_{\mathrm H}\tilde L)/\kappa = 3.86737\,GM > 0\), 초방사 조건 \(\omega < m\Omega_{\mathrm H}\)(\(a = 0.6\,GM\), \(m = 1\)이면 \(GM\omega < 1/6\)), 태양 질량의 \(A = 1.0960\times10^8\) m²와 \(\kappa = 1.5216\times10^{13}\) m/s², 극한 블랙홀에 던져 넣어도 극한을 넘지 못함. (→ 7장) \(T = \kappa/2\pi\), \(S = A/4G\)로 읽기
- **경계**: 8절은 대응표와 "고전적으로는 온도가 0이라 유비일 뿐"까지. 온도의 유도는 5·6장, 엔트로피는 7장. GW250114의 숫자는 1-5절의 것만
- **증명·유도 중심**: 예

### 2부 양자 블랙홀

#### 05 운루 효과 (기준 장)

이 책의 **기준 장**입니다. 모양은 상대성이론 1장(`books/relativity/chapters/ch01.html`)과 상대성이론 GUIDE 11-0절에서 출발합니다. 이 장이 새로 정하는 것(단위를 장 머리에서 밝히는 문장, 연속 지수의 모드 합을 적는 법, 발산하는 양을 다루는 말투, 확립 여부를 밝히는 문장)은 보고서에 적고 메인 세션이 11-0절에 옮깁니다.

- **선수 장**: 상대성이론 **2**(린들러). `qm-grad` **3·16**, 1, 12, 18. `em-grad` 11. `math-phys-grad` 12, 17. **굽은 시공간은 쓰지 않습니다**(5절의 린들러 계량은 평평한 공간의 좌표)
- **절마다 할 일**
  1. *가속하는 관측자에게 진공은 비어 있는가*: `em-grad` 11장의 쌍곡선 운동과 상대성이론 2장의 린들러 지평선을 되짚고(링크), 답 \(T_{\mathrm U} = a/(2\pi)\)를 예고. 단위(\(\hbar = k_{\mathrm B} = 1\))와 \(a\)·\(g_{\mathrm n}\)의 차이를 밝힘
  2. *스칼라 장의 모드 전개와 양자화*: 길이 \(L\)인 1+1차원 상자의 장 → 모드마다 독립인 조화 진동자(`qm-grad` 3장의 사다리 연산자, 16장의 포크 공간 링크) → 연속 극한과 3+1차원. 동시각 교환 관계를 모드의 교환 관계에서 확인. 진공 에너지의 발산은 한 문단(정규 순서)
  3. *클라인-고든 내적과 양의 진동수*: 내적의 정의와 보존(흐름 \(f^*\partial_\mu g - g\,\partial_\mu f^*\)의 발산이 0), \(a_i = (f_i, \hat\varphi)\), 양의 진동수가 시간 좌표의 선택에 달렸다는 것
  4. *보골류보프 변환*: 5-3절의 식 전부를 유도. 보기는 **진동수가 바뀌는 진동자 하나**(0+1차원의 장)
  5. *린들러 모드*: 등각 좌표, 1+1차원 질량 없는 장의 오른쪽으로 가는 모드, 두 쐐기, 린들러 진공. 3+1차원은 가로 운동량이 유효 질량이 되고 모드가 \(K_{i\omega/a}\)라는 것을 B 수준으로
  6. *민코프스키 진공은 린들러 관측자에게 열적이다*: (가) 겹침 적분을 감마 함수로 계산해 \(\lvert\beta/\alpha\rvert^2 = e^{-2\pi\omega/a}\), 정규화에서 플랑크 분포. (나) 해석 접속 논증으로 \((b^{\mathrm R}_\omega - e^{-\pi\omega/a}b^{\mathrm L\dagger}_\omega)\vert0_{\mathrm M}\rangle = 0\), 진공이 두 모드 압착 상태 \(\propto\sum_ne^{-n\pi\omega/a}\vert n\rangle_{\mathrm R}\vert n\rangle_{\mathrm L}\), 왼쪽을 대각합하면 깁스 상태. 연속 정규화의 \(\delta(0)\)는 파속으로 풀이
  7. *운루-드윗 검출기*: 1차 섭동(`qm-grad` 12장)으로 전이율 = 와이트먼 함수의 푸리에 변환, 쌍곡선 위에서 \(W = -\dfrac{a^2}{16\pi^2\sinh^2(a(\Delta\tau - i\varepsilon)/2)}\), 유수 합으로 \(\mathcal F(E) = \dfrac{E}{2\pi}\dfrac{1}{e^{2\pi E/a} - 1}\), 세부 균형 \(\mathcal F(-E)/\mathcal F(E) = e^{2\pi E/a}\), 허수 시간의 주기 \(2\pi/a\)(KMS)와 `qm-grad` 18장의 연결
  8. *해석과 검증*: 국소 온도 \(T(\tilde x) = a/(2\pi(1 + a\tilde x))\)(상대성이론 2장의 약속), 관성 관측자가 보는 같은 과정(검출기가 들뜨며 입자를 **방출**. C), 가속 전하의 복사와의 관계(`em-grad` 14·15장의 약속. C), 필요한 가속도의 크기와 실험 현황(직접 관측 없음. 1-6절), 블랙홀 지평선 근처가 린들러라는 것에서 6장으로
- **`id`**: `eq-klein-gordon-action` `eq-klein-gordon-equation` `eq-mode-expansion` `eq-field-canonical-commutator` `def-fock-vacuum`, `def-klein-gordon-inner-product` `eq-klein-gordon-inner-product` `thm-klein-gordon-product-conserved` `def-positive-frequency` `eq-mode-operator-projection`, `def-bogoliubov-transformation` `eq-bogoliubov-modes` `eq-bogoliubov-operators` `eq-bogoliubov-normalization` `thm-bogoliubov-particle-number` `eq-bogoliubov-particle-number`, `def-conformal-rindler-coordinates` `eq-conformal-rindler-metric` `eq-rindler-null-coordinates` `def-rindler-modes` `eq-rindler-modes` `def-rindler-vacuum`, `eq-rindler-bogoliubov-integral` `thm-rindler-bogoliubov-ratio` `eq-rindler-bogoliubov-ratio` `thm-unruh-effect` `eq-unruh-planck-spectrum` `eq-unruh-temperature` `eq-unruh-temperature-si` `eq-minkowski-vacuum-two-mode` `thm-rindler-reduced-thermal` `eq-rindler-reduced-state`, `def-wightman-function` `eq-wightman-massless` `def-unruh-dewitt-detector` `eq-detector-response` `eq-wightman-accelerated` `thm-detector-thermal-response` `eq-detector-planck-response` `eq-kms-condition`, `eq-unruh-local-temperature`
- **손 계산·코드**
  - `calc-sudden-frequency-jump`(진동수가 \(t = 0\)에 \(\omega_1 \to \omega_2 = 4\omega_1\)로 뛰면 \(\alpha = (\omega_2 + \omega_1)/(2\sqrt{\omega_1\omega_2}) = 5/4\), \(\beta = -(\omega_2 - \omega_1)/(2\sqrt{\omega_1\omega_2}) = -3/4\), \(\lvert\alpha\rvert^2 - \lvert\beta\rvert^2 = 1\), 만들어진 양자 수 \(9/16\)) → `code-smooth-frequency-change`(\(\omega^2(t) = \omega_1^2 + (\omega_2^2 - \omega_1^2)/(1 + e^{-t/\tau})\)를 `solve_ivp`로 풀어 \(\lvert\beta\rvert^2\): \(\omega_1 = 1\), \(\omega_2 = 4\)에서 \(\tau = 0.02,\ 0.1,\ 0.25,\ 0.5\)이면 \(0.544479,\ 0.288088,\ 0.044358,\ 0.001871\). 닫힌 꼴 \(\sinh^2(\pi(\omega_2 - \omega_1)\tau)/(\sinh2\pi\omega_1\tau\,\sinh2\pi\omega_2\tau)\)와 같고 \(\tau \to 0\)에서 \(0.5625\). 대학원 수리 17장 `prob-parametric-oscillator`의 식이므로 링크. \(e^{-t/\tau}\)의 넘침 경고를 피하도록 적분 구간을 \(\lvert t\rvert \le 40\tau\)쯤으로)
  - `calc-unruh-temperature`(\(T_{\mathrm U} = \hbar a/(2\pi ck_{\mathrm B})\). \(a = g_{\mathrm n}\): \(3.9766\times10^{-20}\) K. 1 K에 필요한 가속도 \(2.4661\times10^{20}\) m/s² \(= 2.515\times10^{19}g_{\mathrm n}\), 그때 지평선까지 \(c^2/a = 0.3644\) mm. 전자가 이 가속도를 얻는 전기장 \(1.402\times10^9\) V/m. 슈윙거 장의 전자: \(a = 2.327\times10^{29}\) m/s², \(T_{\mathrm U} = mc^2/(2\pi k_{\mathrm B}) = 9.438\times10^8\) K)
  - `calc-two-mode-thermal`(\(e^{-2\pi\omega/a} = 1/4\), 곧 \(\omega/a = \ln4/(2\pi) = 0.22064\): \(\langle N\rangle = 1/3\), \(p_n = \tfrac34(\tfrac14)^n = 0.75,\ 0.1875,\ 0.046875,\ 0.01171875\), 순수도 \(3/5\), 엔트로피 \(\tfrac43\ln\tfrac43 + \tfrac13\ln3 = 0.749780\)) → `code-two-mode-reduced-state`(모드마다 40준위쯤에서 자른 포크 공간에 상태를 만들고 부분 대각합. 깁스 상태 \(e^{-\beta\omega N}/Z\), \(\beta\omega = \ln4\)와의 차가 \(10^{-15}\)쯤, 소멸 조건의 잔차 0, 위의 값 전부 재현. `qm-grad` 1장 `code-partial-trace-chsh`의 부분 대각합을 링크)
  - `code-detector-response`(\(\Delta\tau \to s - i\pi/a\)로 적분 길을 내리면 피적분 함수가 \(a^2/(16\pi^2\cosh^2(as/2))\)가 되어 수치 적분이 쉬움. \(a = 1\): \(\mathcal F(0.5) = 0.00359417\), \(\mathcal F(1) = 0.00029777\), \(\mathcal F(-0.5) = 0.08317164\), 비 \(e^\pi = 23.140693\). \(E = 0.22064\)이면 \(E/(6\pi) = 0.01170508\)). 짝이 되는 손 계산은 7절 본문의 유수 합
- **더 확인한 값**(문제에 쓸 수 있음): 조절 인자 \(e^{\varepsilon u}\)를 넣은 겹침 적분에서 \(\lvert\beta/\alpha\rvert^2 = e^{-4\nu\arctan(k/\varepsilon)}\), \(\nu = \omega/a = 0.7\): \(\varepsilon/k = 0.2,\ 0.05,\ 0.01\)에서 \(0.021375,\ 0.014146,\ 0.012648 \to e^{-2\pi\nu} = 0.0122991\). \(\lvert\Gamma(i\nu)\rvert^2 = \pi/(\nu\sinh\pi\nu)\). 3+1차원 와이트먼 함수의 모드 합이 닫힌 꼴과 같음(\(\Delta t = 0.3\), \(\lvert\Delta\mathbf x\rvert = 1.1\), \(\varepsilon = 0.05\): \(0.02254986 - 0.00060267i\))
- **증명 수준**: A — 1~7절 전부(1+1차원 질량 없는 장). B — 3+1차원의 린들러 모드와 질량 있는 장, 파속을 쓴 정규화. C — 비소냐노-위치만 정리(일반 상호작용 장에서 진공이 부스트에 대해 KMS 상태), 관성 관측자의 기술, 실험 제안
- **예제·문제의 방향**: 평면파의 내적, 두 관성계의 모드는 \(\beta = 0\)(로런츠 부스트는 양의 진동수를 지킴), 느리게 바뀌면 \(\beta\)가 지수로 작아짐(단열), \((-au)^{i\omega/a}\)의 가지 자르기, 일정 속도의 검출기는 들뜨지 않음(\(\mathcal F(E > 0) = 0\)), 부호를 옮기는 문제(Crispino 외 0710.5373v1의 식 하나). `[코드]` 조절한 겹침 적분의 수렴, 자르는 준위 수에 따른 오차. (→ 6장) \(a \to \kappa\)로 바꾸면 호킹 온도. (→ 8장) 두 모드 상태의 얽힘 엔트로피
- **경계**: 굽은 시공간의 장은 6장. 유클리드 경로적분으로 보는 온도는 7장 2절(이 장은 검출기의 KMS까지). 에너지-운동량 텐서의 기댓값은 진술만. 스피너 장과 맥스웰 장의 운루 효과는 진술만. 린들러 좌표와 지평선은 다시 유도하지 않음
- **증명·유도 중심**: 예

#### 06 호킹 복사

- **선수 장**: 이 책 **5**, 2(붕괴의 도형, \(\mathscr I^\pm\), 표면 중력). 상대성이론 **10**, 4, 9. `math-phys-grad` 16·17, `qm-grad` 11·18
- **`id`**: `eq-curved-field-inner-product` `thm-inner-product-surface-independent` `def-in-out-vacua`, `eq-schwarzschild-mode-separation` `eq-regge-wheeler-scalar` `eq-scalar-potential-barrier`, `eq-null-shell-metric` `thm-null-shell-ray-tracing` `eq-null-shell-ray-tracing` `eq-late-time-redshift`, `thm-hawking-bogoliubov-ratio` `eq-hawking-bogoliubov-ratio` `thm-hawking-radiation` `eq-hawking-spectrum` `eq-hawking-temperature-si`, `def-greybody-factor` `eq-greybody-low-frequency` `eq-hawking-flux`, `def-black-hole-vacua`, `eq-hawking-luminosity` `eq-evaporation-time`
- **대표 계산**: \(\varphi = r^{-1}\psi(r_*)Y_{\ell m}e^{-i\omega t}\)로 분리하면 5-3절의 장벽 방정식 · 빛꼴 껍질(\(v = v_{\mathrm s}\))이 붕괴할 때 중심에서 되튄 빛의 \(u(v) = v - 4GM\ln\dfrac{v_0 - v}{4GM}\), \(v_0 = v_{\mathrm s} - 4GM\)(껍질에서 \(r\)이 이어진다는 것만 씀) · 늦은 시간에 \(v_0 - v \propto e^{-\kappa u}\)라 \(\mathscr I^+\)의 모드 \(e^{-i\omega u}\)가 \(\mathscr I^-\)에서 \((v_0 - v)^{i\omega/\kappa}\): 5장 6절의 적분과 글자만 다름(\(a \to \kappa\)) · \(\langle N\rangle = \Gamma/(e^{2\pi\omega/\kappa} - 1)\)
- **손 계산·코드**
  - `calc-null-shell-ray-tracing`(\(GM = 1\), \(v_{\mathrm s} = 0\), \(v_0 = -4\): \(v = -5,\ -4.5,\ -4.1,\ -4.01\)이면 \(u = 0.545177,\ 3.817766,\ 10.655518,\ 19.955858\), \(du/dv = 1 + 4GM/(v_0 - v) = 5,\ 9,\ 41,\ 401\)) → `code-null-shell-ray-tracing`(바이디아 계량에서 나가는 빛 \(dr/dv = \tfrac12(1 - 2GM/r)\)를 적분해 먼 곳에서 \(u = v - 2r_*\)를 읽음. 위 값과 여섯 자리까지 같음. 0.03초)
  - `calc-hawking-temperature-scales`(\(T_{\mathrm H}M = 1.2269\times10^{23}\) K kg. 태양 질량 \(6.1703\times10^{-8}\) K, 봉우리 파장 47.0 km(\(r_{\mathrm s} = 2.95\) km). 우주 배경 복사의 2.725 K와 같아지는 질량 \(4.5024\times10^{22}\) kg(달의 0.613배). \(k_{\mathrm B}T_{\mathrm H} = 1\) GeV인 질량 \(1.057\times10^{10}\) kg. \(e^{-8\pi GM\omega}\): \(GM\omega = 0.05,\ 0.1,\ 0.2\)에서 \(0.28461,\ 0.08100,\ 0.00656\)) → `code-greybody-s-wave`(\(r(r_*) = 2GM(1 + W(e^{r_*/(2GM) - 1}))\)로 \(r_*\)에서 적분. \(\Gamma_0\): \(GM\omega = 0.05,\ 0.1,\ 0.2\)에서 \(0.0593,\ 0.3245,\ 0.9089\), 반사와 합해 1. 저진동수에서 \(\Gamma_0/(16G^2M^2\omega^2) = 1.071,\ 1.034,\ 1.013\)(\(GM\omega = 0.01,\ 0.005,\ 0.002\)). \(\ell = 0\)의 일률 \(6.69\times10^{-5}\,\hbar c^6/(G^2M^2)\)(진동수 18점, 로컬 0.30초. 촘촘히 하면 \(6.699\times10^{-5}\)). \(r_* > 1400\,GM\)에서 `exp`가 넘치므로 적분 끝을 그 안으로)
  - `calc-evaporation-time`(광자만, 흑체, 넓이 \(16\pi G^2M^2\)로 어림: \(P = \hbar c^6/(15360\pi G^2M^2)\), \(t_{\mathrm{ev}} = 5120\pi G^2M^3/(\hbar c^4)\). 태양 질량 \(9.008\times10^{-29}\) W, \(2.095\times10^{67}\)년. \(10^{12}\) kg: \(2.665\times10^{12}\)년. 수명이 138억 년인 질량 \(1.730\times10^{11}\) kg(온도 61.1 MeV, \(r_{\mathrm s} = 2.57\times10^{-16}\) m). 마지막 1초에 남은 질량 \(2.282\times10^5\) kg. **어림임을 밝힘**: 2006.06872v1은 \(10^{12}\) kg이 지금쯤 증발한다고 적음. 실제 방출률은 Page(1976)의 값으로 유료 원문이라 확인 필요)
- **더 확인한 값**: 스칼라 한 자유도의 일률은 \(\ell = 0, 1, 2\)에서 \(6.699\times10^{-5}\), \(7.186\times10^{-6}\), \(1.930\times10^{-7}\)이고 합 \(7.44\times10^{-5}\,\hbar c^6/(G^2M^2)\)(로컬 16초. 본문의 코드 상자로는 너무 큼). 같은 자유도의 흑체 어림(넓이 \(16\pi G^2M^2\))은 \(1.036\times10^{-5}\). \(\Gamma_1(GM\omega = 0.2) = 0.0344\)
- **증명 수준**: A — 굽은 시공간의 내적이 곡면에 기대지 않음, 껍질 붕괴의 광선 추적, 기하 광학 근사에서 계수의 비와 플랑크 스펙트럼. B — 장벽과 회색체 인자(수치와 저진동수 극한 \(\Gamma_0 \to A\omega^2/\pi\). 유도는 출처), 파속을 쓴 늦은 시간의 논증, 일반 붕괴에서 결과가 \(\kappa\)에만 기댄다는 것, \(\langle T_{\mu\nu}\rangle\)(지평선으로 음의 에너지가 들어감). C — 플랑크 너머 문제, 스핀별 방출률, 커 블랙홀(\(\omega - m\Omega_{\mathrm H}\)), 유사 중력 실험(1809.00913v2)
- **예제·문제의 방향**: 영원한 블랙홀에서 크러스컬 모드와 슈바르츠실트 모드(5장과 같은 구조, 하틀-호킹 상태), 장벽 꼭대기 근처의 포물선 근사(대학원 수리 16장 `prob-parabolic-barrier`, 양자역학 11장 `eq-wkb-tunneling-probability` 링크), 푀슐-텔러 근사(대학원 수리 17장 `prob-poschl-teller-barrier`), 넓이 정리가 깨지는 까닭(3장의 에너지 조건), 쌍생성 그림이 어디까지 맞는가. (→ 7장) \(dM = T\,dS\), (→ 8장) 나간 복사는 어떤 상태인가
- **경계**: 엔트로피와 유클리드 방법은 7장. 정보 문제는 8장. 재규격화된 \(\langle T_{\mu\nu}\rangle\)의 계산, 스피너·게이지 장의 양자화는 하지 않음
- **증명·유도 중심**: 예

#### 07 블랙홀 열역학

- **선수 장**: 이 책 **4·6**, 5(KMS). 상대성이론 **7·10**, 11. `qm-grad` 18
- **`id`**: `eq-generalized-entropy` `thm-generalized-second-law`, `thm-euclidean-period-temperature` `eq-euclidean-schwarzschild`, `eq-gravitational-partition-function` `thm-euclidean-schwarzschild-action` `eq-euclidean-schwarzschild-action`, `thm-bekenstein-hawking-entropy` `eq-bekenstein-hawking-entropy-si` `eq-euclidean-entropy-relation`, `eq-black-hole-heat-capacity` `thm-box-equilibrium-stability` `eq-box-stability-condition`, `eq-wald-entropy`, `eq-bekenstein-bound`
- **대표 계산**: \(r = 2GM\) 근처에서 \(\rho^2 = 8GM(r - 2GM)\)로 바꾸면 평평한 원판, 주기 \(\beta = 2\pi/\kappa = 8\pi GM\) · 벌크 항은 \(R = 0\)이라 0이고 경계 항에서 \(\displaystyle\int K\sqrt h = 4\pi\beta(2r - 3GM)\), 평평한 공간에 묻은 같은 경계의 \(4\pi\beta(2r - 2GM + \dots)\)를 빼면 \(I = \beta M/2 = \beta^2/(16\pi G)\) · \(E = \partial I/\partial\beta = M\), \(S = \beta E - I = 4\pi GM^2 = A/(4G)\)
- **손 계산·코드**
  - `calc-euclidean-action-entropy`(위의 유도를 숫자 없이 끝까지: \(I = 4\pi GM^2\), \(S = 4\pi GM^2\), \(C = dM/dT = -8\pi GM^2\). 태양 질량: \(S = 1.0489\times10^{77}\), \(C/k_{\mathrm B} = -2.0978\times10^{77}\). 기획 때 SymPy로 경계 항의 극한을 확인) → `code-euclidean-action-check`(SymPy로 \(K\) 적분과 빼기의 \(r \to \infty\) 극한, \(\beta\)로 미분해 \(E\), \(S\), \(C\))
  - `calc-box-equilibrium`(부피 \(V\)인 상자에 에너지 \(E\): \(S = 4\pi GM^2 + \tfrac43(a_{\mathrm r}V)^{1/4}(E - M)^{3/4}\). 평형은 \(T_{\mathrm{rad}} = T_{\mathrm H}\), 안정 조건은 \(E_{\mathrm{rad}} < M/4\). \(G = \hbar = 1\), \(E = 1\)로 잰 값: 임계 \(a_{\mathrm r}V_{\mathrm c} = (2^{20}\pi^4/3125)E^5 = 32685.07E^5\)) → `code-box-equilibrium`(엔트로피를 \(M\)의 함수로 그려 극대를 찾음. \(V/V_{\mathrm c} = 0.25\): \(M/E = 0.97758\), \(E_{\mathrm{rad}}/M = 0.0229\), 전체 엔트로피 12.7437 > 복사만 12.6768. \(V/V_{\mathrm c} = 0.9\): \(M/E = 0.87316\), 13.2920 < 복사만 17.4617(국소 극대일 뿐). 두 엔트로피가 같아지는 \(V/V_{\mathrm c} = 0.25565\). \(V > V_{\mathrm c}\)이면 극대가 없음). \(a_{\mathrm r}\)은 복사 상수(`qm-grad` 18장 `eq-black-body-density`)
- **더 확인한 값**: 라이스너-노르드스트룀 \(r_Q = 0.8\,GM\): \(T = 0.037302/(GM)\)(슈바르츠실트 0.039789), \(S = \pi r_+^2/G = 8.0425\,GM^2\)(슈바르츠실트 12.5664). 더시터르(\(H_0 = 67.4\)): \(T = \hbar H/(2\pi k_{\mathrm B}) = 2.655\times10^{-30}\) K, 지평선 엔트로피 \(2.265\times10^{122}\). \(2\pi ER/(\hbar c)\)(태양의 질량과 반지름) \(= 2.471\times10^{82}\). 자유 흑체 복사로 내보내면 \(dS_{\mathrm{rad}}/(-dS_{\mathrm{BH}}) = 4/3\)
- **증명 수준**: A — 유클리드 주기, 작용, 엔트로피, 열용량, 상자 속 평형. B — 일반화된 제2법칙(사고 실험과 진술), 월드 엔트로피(\(f(R)\)에서 \(S = \tfrac{1}{4G}\oint f'(R)\) 꼴. 계수는 gr-qc/9307038에서 확인 필요), 커-뉴먼과 더시터르의 유클리드 계산. C — 베켄슈타인 한계와 홀로그래피 한계, 얽힘 엔트로피의 넓이 법칙, 끈 이론의 상태 수 세기, 유클리드 경로적분의 등각 인자 문제
- **예제·문제의 방향**: 극한 라이스너-노르드스트룀(\(T = 0\), \(S \ne 0\)), 더시터르의 온도(상대성이론 11장 `thm-euclidean-de-sitter-sphere` 링크), 엔트로피로 본 합병(넓이 정리), 태양의 엔트로피와 같은 질량 블랙홀의 엔트로피 비(태양의 값은 확인 필요), 열핵과의 연결(대학원 수리 21장의 약속. 진술). (→ 8장) 증발하면 \(S_{\mathrm{BH}}\)가 줄어든다, (→ 9장) \(S_{\mathrm{gen}}\)을 극값으로
- **경계**: 상대성이론 10장이 이미 보인 유클리드 주기는 한 줄로 되짚고 링크. 미세 엔트로피와 페이지 곡선은 8장. 호킹-페이지 전이와 AdS는 콜아웃으로만
- **증명·유도 중심**: 예

### 3부 정보 역설

#### 08 정보 역설

5장과 함께 또는 바로 뒤에, 6·7장이 아직 없을 때 씁니다. 블랙홀에서 빌리는 것은 1절의 `math-black-hole-inputs` 상자 하나에 진술하고 6·7장과 상대성이론 10장의 계획 `id`로 번호 없이 링크합니다. **이 장의 수학은 유한 차원 양자역학**입니다.

- **선수 장**: 이 책 **5**(두 모드 압착 상태). `qm-grad` **1**, 18. 6·7장은 진술만 빌림
- **절마다 할 일**
  1. *순수 상태가 혼합 상태로*: 빌리는 세 결과를 `math-black-hole-inputs`에: \(T_{\mathrm H} = 1/(8\pi GM)\), \(S_{\mathrm{BH}} = 4\pi GM^2\), \(dM/dt \propto -1/M^2\)이라 \(M(t) = M_0(1 - t/t_{\mathrm{ev}})^{1/3}\). 5장의 두 모드 상태를 지평선의 안팎 모드로 읽으면 바깥은 깁스 상태. 별이 순수 상태에서 붕괴했는데 다 증발한 뒤 복사만 남으면 그 상태는 무엇인가(호킹 1976)
  2. *미세 엔트로피와 거친 엔트로피*: 폰 노이만 엔트로피는 유니타리 변화에서 그대로(`qm-grad` 1장 링크), 순수 상태의 두 부분계는 엔트로피가 같음(슈미트 분해), 거친 엔트로피는 최대 엔트로피(`qm-grad` 18장 `thm-maximum-entropy-gibbs`). 부등식 \(S_{\mathrm R} \le \min(S_{\mathrm{rad}}^{\text{열}}, S_{\mathrm{BH}})\)
  3. *무작위 상태의 부분계: 페이지 정리*: 하르 무작위 상태(가우스 난수 벡터를 정규화), 평균 순수도 \((m + n)/(mn + 1)\)를 A로 유도, 페이지 공식과 \(n \gg m\)에서 \(\ln m - m/(2n)\)(B: 증명의 길과 출처. 이 공식이 gr-qc/9305007에서는 **추측**이었다는 것)
  4. *페이지 곡선과 페이지 시간*: 블랙홀과 복사를 차원 \(e^{S_{\mathrm{BH}}}\), \(e^{S_{\mathrm{rad}}}\)인 두 부분계로 보는 모형, 호킹의 곡선과 페이지 곡선, 페이지 시간. 모형의 가정(블랙홀의 상태 수가 \(e^{S_{\mathrm{BH}}}\), 동역학이 충분히 무작위)을 밝힘
  5. *작은 보정으로는 고쳐지지 않는다*: 쌍마다 상태가 호킹의 것에서 \(\varepsilon\)만큼만 다르면 강한 준가법성에서 \(S_{\mathrm R}\)이 쌍마다 \(\ln2 - 2\varepsilon\) 이상 늘어난다는 부등식(0909.1038v2. 식을 원문에서 확인하고 A로 유도. 기획 때 유도하지 않음)
  6. *정보는 얼마나 빨리 나오는가*: 헤이든-프레스킬(페이지 시간 뒤에 던진 \(k\) 큐비트는 \(k\)보다 조금 많은 큐비트가 나오면 복원 가능), 뒤섞임 시간
  7. *상보성과 방화벽*: 복제 불가(선형성에서 한 줄 증명), 상보성의 주장, AMPS: 늦은 모드 L이 이른 복사 E와도, 안쪽 짝 P와도 최대로 얽힐 수 없음(얽힘의 일부일처. 강한 준가법성으로 한 줄)
  8. *무엇을 포기할 것인가*: 전제 넷(유니타리, 지평선 밖의 준고전 물리, 엔트로피 = 상태 수, 지평선에서 아무 일 없음)과 제안들의 표(정보 손실, 잔해, 상보성, 방화벽, ER = EPR, 퍼즈볼). 제안마다 한두 문장과 출처, 평가는 하지 않음. 9장으로
- **`id`**: `math-black-hole-inputs` `eq-horizon-pair-state` `ex-pure-to-mixed`, `def-fine-grained-entropy` `def-coarse-grained-entropy` `eq-pure-state-subsystem-entropy` `eq-radiation-entropy-bound`, `def-haar-random-state` `thm-average-purity` `eq-average-purity` `thm-page-formula` `eq-page-formula` `eq-page-formula-asymptotic`, `def-page-curve` `def-page-time` `eq-page-time-fraction`, `thm-small-corrections` `eq-small-corrections-bound`, `thm-hayden-preskill` `def-scrambling-time` `eq-scrambling-time`, `thm-no-cloning` `def-complementarity` `eq-strong-subadditivity` `thm-entanglement-monogamy` `ex-amps-argument`
- **손 계산·코드**
  - `calc-page-small-dimensions`(페이지 공식의 값: \(S_{2,2} = \tfrac13\), \(S_{2,3} = \tfrac9{20}\), \(S_{2,4} = \tfrac{107}{210} = 0.509524\), \(S_{3,3} = \tfrac{1669}{2520} = 0.662302\), \(S_{4,4} = \tfrac{664789}{720720} = 0.922396\). 평균 순수도 \(\tfrac45,\ \tfrac57,\ \tfrac23,\ \tfrac35,\ \tfrac8{17}\). 큐비트 둘의 \(\tfrac13\)은 `qm-grad` 1장 문제의 값과 같음) → `code-page-random-states`(`default_rng(0)`의 복소 가우스 벡터 20000개: 표본 평균이 위 값과 표준 오차(셋째~넷째 자리) 안에서 같음. 기획 때 \(0.3334,\ 0.4497,\ 0.5095,\ 0.6613,\ 0.9234\). 난수를 쓰는 순서가 다르면 끝자리가 달라지므로 `assert`는 오차 범위로)
  - `calc-page-time`(\(S_{\mathrm{BH}} \propto M^2\), \(dS_{\mathrm{rad}} = -\beta_{\mathrm r}\,dS_{\mathrm{BH}}\)이면 만나는 때 \(S_{\mathrm{BH}}/S_0 = \beta_{\mathrm r}/(1 + \beta_{\mathrm r})\). \(\beta_{\mathrm r} = 1\): \(M/M_0 = 0.7071\), \(t/t_{\mathrm{ev}} = 1 - 2^{-3/2} = 0.6464\). \(\beta_{\mathrm r} = 4/3\)(자유 흑체): \(0.5714,\ 0.7559,\ 0.5680\). \(\beta_{\mathrm r} = 1.4847\)(1301.4995v3의 값): \(0.5975,\ 0.7730,\ 0.5381\)로 그 글의 59.75%, 53.81%와 같음. 태양 질량: \(0.5975S_0 = 6.267\times10^{76}\), 광자 흑체 어림으로 \(0.5381t_{\mathrm{ev}} = 1.128\times10^{67}\)년) → `code-page-curve-qubits`(큐비트 \(N = 10\)의 페이지 곡선: 앞의 \(k = 1,\dots,5\)개가 부분계일 때 \(0.691683,\ 1.378971,\ 2.048685,\ 2.648097,\ 2.966305\)(nat)이고 대칭. 최대 \(k\ln2\)에서 모자란 양 \(0.001465,\ 0.007323,\ 0.030757,\ 0.124491,\ 0.499430\). \(5\ln2 - \tfrac12 = 2.965736\). 무작위 상태 하나를 특잇값 분해로 잘라 같은 곡선 위에 찍음. \(N = 12\)의 정확한 합까지 0.1초)
  - `calc-scrambling-time`(\(t_{\mathrm{scr}} = (\beta/2\pi)\ln S_{\mathrm{BH}} = (4GM/c^3)\ln S_{\mathrm{BH}}\). 태양 질량: \(\ln S_{\mathrm{BH}} = 177.35\), \(t_{\mathrm{scr}} = 3.494\) ms. 견줄 것: \(r_{\mathrm s}/c = 9.85\) μs, \(t_{\mathrm{ev}} \sim 10^{67}\)년) → `code-hayden-preskill`(참조 큐비트 하나와 최대로 얽힌 전갈 1큐비트 + 블랙홀 5큐비트에 하르 유니타리(6큐비트, `default_rng(1)`, QR 분해의 위상 보정)를 걸고 \(s\)큐비트를 내보낸 뒤 참조와 남은 블랙홀의 상호 정보 \(I/\ln2\), 표본 8개 평균. 오래된 블랙홀(이른 복사 5큐비트와 최대 얽힘): \(s = 0,\dots,6\)에서 \(2.0000,\ 0.5961,\ 0.1385,\ 0.0323,\ 0.0077,\ 0.0014,\ 0\). 젊은 블랙홀(순수 상태): \(2.0000,\ 1.9481,\ 1.7413,\ 1.0079,\ 0.2509,\ 0.0464,\ 0\). 한 번에 1 ms. 표본 값은 난수 순서에 달렸으므로 경향과 어림값으로 확인)
- **증명 수준**: A — 평균 순수도, 작은 차원의 페이지 공식(\(m = 2\)는 직접 적분으로 확인할 수 있는지 집필자가 판단. 기획 때는 공식과 표본의 일치만 확인), 페이지 시간, 복제 불가, 일부일처 부등식. B — 페이지 공식의 일반 증명, 헤이든-프레스킬의 복원 정리(디커플링 부등식의 진술과 수치), 작은 보정 정리의 세부. C — 상보성, AMPS의 전제 논쟁, 계산 복잡도 논증(1301.4504v4), ER = EPR(1306.0533v2), 퍼즈볼
- **예제·문제의 방향**: 열적 상태의 순수화(열장 이중 상태 = 5장의 두 모드 상태), 석탄 덩어리를 태우면 왜 역설이 아닌가, 레니-2 엔트로피 \(-\ln\) 순수도와 폰 노이만 엔트로피의 차이, 자유도 수에 따른 \(\beta_{\mathrm r}\). `[코드]` 큐비트 수를 바꾼 페이지 곡선, 무작위 회로로 바꾼 헤이든-프레스킬. (→ 9장) 같은 곡선을 중력 계산에서
- **경계**: 해법의 계산(섬, 복제 웜홀)은 9장. 2019년 뒤의 글은 8절에서 이름만. 이 장은 "문제가 무엇인가"까지
- **증명·유도 중심**: 아니오

#### 09 섬 공식과 최근 진전

쓰기 직전에 1-6절의 주제를 arXiv에서 다시 검색하고, 인용하는 글은 본문을 직접 읽습니다. 확인하지 못한 주장은 쓰지 않습니다.

- **선수 장**: 이 책 **7·8**, 2(도형), 6. 상대성이론 7(유클리드 작용)
- **`id`**: `def-central-dogma`, `def-quantum-extremal-surface` `eq-ryu-takayanagi` `eq-quantum-extremal-surface`, `thm-island-formula` `eq-island-formula`, `eq-toy-generalized-entropy` `eq-toy-extremal-surface` `eq-eternal-no-island-entropy` `eq-eternal-page-time`, `def-replica-trick` `eq-replica-purity-saddles` `def-replica-wormhole`, `def-entanglement-wedge`
- **대표 계산**: 영온 모형의 일반화 엔트로피 \(S_{\mathrm{gen}}(a_{\mathrm q}) = S_0 + \dfrac c6\Big[\dfrac{K}{a_{\mathrm q}} + \ln\dfrac{(a_{\mathrm q} + b)^2}{a_{\mathrm q}}\Big]\)(섬의 끝이 \(-a_{\mathrm q}\), 복사 영역의 끝이 \(b\), \(K = 3\phi_r/(2Gc)\). 꼴의 출처는 1911.12333으로 기억하며 **원문에서 확인 필요**. 섬의 끝을 커 매개변수와 가르려고 \(a_{\mathrm q}\)로 적음)를 미분하면 \(a_{\mathrm q}^2 - (K + b)a_{\mathrm q} - Kb = 0\) · 순수도의 두 안장 \(\operatorname{tr}\rho_{\mathrm R}^2 \approx 1/k + 1/d\)(끊어진 것과 이어진 것)
- **손 계산·코드**
  - `calc-toy-island`(\(K = b = 1\): \(a_{\mathrm q} = 1 + \sqrt2 = 2.414214\), 대괄호의 값 1.988734. \(K = 0.1\): 1.184429, \(K = 10\): 11.844289) → `code-toy-island`(수치 최소화로 같은 값)
  - `calc-eternal-page-time`(1910.11077의 식: 섬이 없으면 \(S = \tfrac c3\ln\cosh(2\pi t/\beta)\) + 상수, 섬이 있으면 \(2S_{\mathrm{BH}}\). 만나는 때 \(t \approx 3\beta S_{\mathrm{BH}}/(\pi c) + (\beta/2\pi)\ln2\). \(c = 12\), \(\beta = 2\pi\), \(S_{\mathrm{BH}} = 100\)이면 50.6931) → `code-replica-purity`(블랙홀 상태 수 \(d\), 복사 상태 수 \(k\)인 무작위 상태에서 평균 순수도 \((k + d)/(kd + 1)\): \(d = 64\)에서 \(k = 4,\ 64,\ 1024\)이면 \(0.264591,\ 0.031242,\ 0.016601\), 두 안장의 합 \(0.265625,\ 0.031250,\ 0.016602\). \(k = 8\), \(d = 4\)의 표본 4000개(`default_rng(2)`) 평균 \(0.3624 \pm 0.0006\), 정확한 값 \(0.36364\). 8장의 `eq-average-purity`와 같은 식이라는 것이 요점)
- **증명 수준**: A — 장난감 모형의 극값, 두 안장의 순수도. B — RT·HRT·양자 극값 곡면의 진술과 근거, 섬 공식, 복제 웜홀(복제 요령 \(S = -\partial_n\ln\operatorname{tr}\rho^n\vert_{n=1}\)과 안장의 교체), 얽힘 쐐기 재구성. C — 1-6절의 "논쟁 중"과 "미해결" 전부. 글마다 주장과 반론을 한 문단씩, 편들지 않음
- **예제·문제의 방향**: 섬이 없을 때(자명한 극값)와 있을 때의 엔트로피 비교, 페이지 시간에서 최솟값이 갈아타는 것, 뒤섞임 시간이 섬의 위치에 나타나는 것(2006.06872v1), 레니 엔트로피와 폰 노이만 엔트로피의 차이. (→ `asymptotic-safety`) 콜아웃 하나
- **경계**: AdS/CFT의 사전, JT 중력의 풀이, 복제 다양체의 구성은 진술. 장 끝(핵심 정리 앞)에 확립/논쟁 표(1-6절을 다시 확인한 것)와 확인한 날짜를 둠
- **증명·유도 중심**: 아니오

## 9. 검증

상대성이론 GUIDE 9절의 점검 목록을 그대로 쓰고, AGENTS.md A절에 이 책 고유의 항목을 더해 두었습니다.

### 기획 때 확인한 것

로컬 Python 3.13.18, NumPy 2.4.6, SciPy 1.18.1, SymPy 1.14.0, mpmath 1.3.0. 스크립트는 저장소 밖의 작업 폴더 `bh/plan/`에 있습니다(컨테이너가 바뀌면 없어집니다). 8절에 적은 기대 값은 모두 이 스크립트들이 찍은 값입니다.

| 장 | 방법 |
|---|---|
| 1 | 계량의 1·2차 미분을 SymPy로 만들어 한 점에서 수치로 곡률을 조립(\(S^2\)에서 \(R = +2/r_0^2\) 확인). 닫힌 공식과 수치 최소화의 대조 |
| 2 | SymPy의 당긴 계량(삼각 항등식은 손으로), 수치 대입 |
| 3 | SymPy 발산, `solve_ivp`, 사이클로이드 식 |
| 4 | 닫힌 공식의 차분 |
| 5 | `solve_ivp`와 닫힌 꼴, mpmath 구적, 자른 포크 공간의 행렬, 내린 적분 길의 구적 |
| 6 | 바이디아 계량의 광선 적분, 장벽 방정식의 적분(\(r\)과 \(r_*\) 두 좌표로), 구적 |
| 7 | SymPy 극한, 수치 최대화 |
| 8 | `fractions`의 정확한 합, 무작위 상태 20000개, 하르 유니타리 |
| 9 | 수치 최소화, 표본 4000개, `brentq` |

### 확인하지 못한 것

- 유료 교재의 본문과 부호. Hawking(1975), Page(1976)의 원문.
- 코마 적분의 부호와 인수, 월드 엔트로피의 계수, 작은 보정 정리의 부등식, 9장 장난감 모형의 출처 식, 페이지 공식의 증명을 한 글들의 서지, 태양의 엔트로피, GW150914의 입력값, GW250114의 학술지 서지.
- 브라우저(Pyodide)에서의 실행 시간. 로컬 시간만 쟀습니다. 브라우저는 몇 배 느리다고 보고 로컬 0.5초 안쪽으로 잡았습니다(1장의 SymPy 상자는 0.28초라 가장 위험).
- 상대성이론 3~15장의 계획 `id`가 실제로 어떤 꼴의 식으로 쓰일지(크러스컬의 정규화, 커 계량의 글자, 전하의 단위).

## 10. 진행 방식

### 10-1. 모델과 effort

`CLAUDE.md` 4절을 L5에 적용한 값입니다.

| 일 | 단계 | 비고 |
|---|---|---|
| 기획 | 7 · fable/xhigh | 이 파일 |
| 집필 | 6 · fable/high | **8·9장은 7 · fable/xhigh**(4-4절 보정. `docs/DECISIONS.md` 7-3절과 옛 가목차가 정보 역설의 장들을 최근 연구로 분류함). 이 기획은 최근 1년의 연구를 9장에 모았으므로 사용자가 원하면 8장은 fable/high로 내릴 수 있음(PROGRESS.md 1절) |
| 검토 | 7 · fable/xhigh | 이미 가장 높은 단계라 "증명·유도 중심" 보정으로 더 오르지 않음 |
| 실험 코드 | opus/high | 7절 |
| 책 홈(`index.html`) | sonnet/high | |
| 링크·`id`·번호 채우기 점검 | haiku/low | 본문을 쓰지 않음 |

- **집필과 검토는 각각 동시에 최대 2개**입니다(6단계 이상). `max` effort는 쓰지 않습니다.

### 10-2. 시작하기 전에 (메인 세션)

1. `data/books.js`의 `black-holes` 항목을 기획이 만든 것으로 바꿉니다(사용자 확인 뒤).
2. `templates/textbook.html`을 복사해 `books/black-holes/chapters/ch01.html`~`ch09.html`의 빈 틀을 만듭니다(`<body>` 속성과 `<title>`을 채움. 상대성이론의 빈 틀과 같은 모양).
3. 책 홈 `books/black-holes/index.html`을 목차에 맞게 고칩니다(sonnet/high).

### 10-3. 순서

**묶음 0** {05}(지금, 기준 장) → **1** {08} → **2** {03} → **3** {01, 02} → **4** {04, 06} → **5** {07} → **6** {09}. 시작 조건은 8절 "지금 쓸 수 있는가"의 표입니다. 묶음 2는 상대성이론 4·5·6장이 `draft`가 되면 묶음 1과 겹쳐 돌려도 됩니다(동시에 2개까지).

- **묶음 0과 1을 함께 돌릴 수 있습니다.** `CLAUDE.md` 5-1절의 절차(기준 장을 단독으로 쓰고 사용자가 확인한 뒤 다음)를 따르면 05 → 확인 → 08입니다. 사용자가 "가이드가 끝나면 기준 장만 먼저 쓰지 말고 여러 장을 바로 병렬로"라고 정했으면 {05, 08}을 함께 돌립니다(어느 쪽인지는 메인 세션이 사용자 지시로 확인). 함께 돌리면 8장도 상대성이론 1장의 모양에서 출발하고, 5장이 `draft`가 된 뒤 8장의 링크에 번호를 채우며 11-0절에 맞춰 모양을 고릅니다.

- `CLAUDE.md` 5-1절은 "각 부의 첫 장을 단독으로 먼저"라고 적습니다. 이 책은 상대성이론을 기다리는 장이 많아 **5장 하나를 책 전체의 기준 장**으로 삼고, 8장(3부의 첫 장)은 단독으로, 1장(1부의 첫 장)은 2장과 함께 씁니다. 사용자가 부마다 기준 장을 따로 확인하려 하면 묶음 2·3의 순서를 바꿉니다.
- 장이 `draft`가 될 때마다 그 장을 번호 없이 링크한 곳을 찾아 번호를 채웁니다(haiku/low): `grep -n 'chNN.html#' books/black-holes/chapters/*.html`.
- 상대성이론 장이 쓰인 뒤 이 책이 가정한 것(0-3절의 `id`, 크러스컬의 정규화, 커 계량의 글자, 전하의 단위)과 다르면 해당 장의 8절 항목을 먼저 고치고 시작합니다.

### 10-4. 집필 에이전트에게 줄 것

AGENTS.md A절과 장 번호, 저장소 루트, 작업 폴더, Python 명령입니다. 8장에는 5장의 11-4절 목록(실제 `id`와 번호)이, 9장에는 1-6절을 다시 검색하라는 지시가 더 필요합니다.

### 10-5. 장을 더하거나 바꿀 때

장 번호와 `id`가 바뀌지 않도록 새 장은 10장부터 이어 붙입니다(후보: 준정규 모드, AdS 블랙홀과 호킹-페이지 전이).

## 11. 집필하며 정한 것

장을 쓰면서 정한 것을 메인 세션이 여기에 적습니다. 집필·검토 에이전트는 이 절 전체를 읽습니다.

### 11-0. 기준 장(5장)에서 정한 모양

2027-01-01, 5장의 집필과 검토에서 정했습니다. 본보기는 `chapters/ch05.html`입니다.

- **단위 문장**: `p.prereq` 끝에 그 장의 단위 약속을 한 문장으로 적습니다.
- **연속 지수**: 일반론은 \(\sum_i\), 구체 모드는 \(\int dk\)와 \(\delta(k - k')\). \(\delta(0)\)은 파속으로 읽는다고 한 번 밝힙니다.
- **발산**: "어느 합이 어느 극한에서 발산하는가 / 잴 수 있는 것은 무엇인가 / 이 장은 어떻게 다루는가"의 세 마디로 적습니다. "0이 된다"에도 어느 극한인지(시간, 모드의 수, \(\omega \to 0\))를 적습니다.
- **`<b>확립된 정도.</b>` 문단**: 이론의 지위 → 관측의 상태와 날짜 → 출처(arXiv 판). 관측을 주장한 글이 있으면 꼬리표를 붙여 반드시 적고, 유사 실험은 무엇을 흉내 냈는지 적습니다.
- **지평선이 둘이면 어느 쪽인지** 적습니다(미래·과거).
- **인라인 분수** `X/2\pi` 꼴은 쓰지 않습니다. `X/(2\pi)`로 적습니다.
- **인용**: "증명이 그 글에 있다", "이 값은 아무개의 것이다", "몇 절"은 원문을 열어 확인한 것만 적습니다. 옛 글은 권과 쪽까지 적습니다.
- **조사**: `a.ref` 뒤의 조사는 상자와 식을 다 넣은 뒤 번호를 매겨 스크립트로 봅니다.
- **분량**: 130~150KB. 5장 6절(약 32KB)은 온도와 얽힘이 한 흐름이라 나누지 않은 예외입니다. 다른 절은 25KB를 지킵니다. SVG의 음수 부호는 U+2212입니다.

### 11-1. 관례와 기호

- 2027-01-01, 5장: 두 모드 상태의 \(q\)는 **진폭의 비** \(q = e^{-\pi\omega/a}\)(지평선에서는 \(e^{-\pi\omega/\kappa}\))입니다. 볼츠만 인자는 \(q^2\)로 적습니다. 8장도 이것을 따릅니다.
- 2027-01-01, 5장: \(\hbar = c = k_{\mathrm B} = 1\)을 5장부터 둡니다. 장의 선수 지식 끝에 단위 문장을 적고, 목표 식은 상수를 되살려 한 번 더 적으며, 숫자는 SI로 넣습니다.
- 2027-01-01, 5장: 왼쪽 쐐기의 시간 좌표는 미래 방향으로 잡습니다.
- 2027-01-01: 용어는 앞 책을 따라 "순수도", "고유값", "유니타리", "포크 공간", "두 모드 압착 상태"입니다.
- 2027-01-01, 8장: 플랑크 길이와 시간은 부분계 \(\mathrm P\)와 겹치지 않게 \(\ell_{\mathrm{Pl}}\), \(t_{\mathrm{Pl}}\)로 적습니다.
- 2027-01-01, 8장: 엔트로피 비와 증발 시간은 **같은 모형의 값끼리** 짝짓습니다. 흑체 어림은 \(\beta_{\mathrm r} = \tfrac43\)과 \(5120\pi\)(태양 질량의 페이지 시간 \(1.190\times10^{67}\)년), 페이지의 수치 계산은 \(1.4847\)과 \(8895\)(\(6.236\times10^{66}\)년)입니다. 8절 08의 \(1.128\times10^{67}\)년은 둘을 섞은 값이라 쓰지 않습니다.
- 2027-01-01, 8장: 작은 보정 한계는 \(\ln2 - 4\varepsilon^2 - h(\varepsilon^2)\)로 증명하고 마투르의 \(\ln2 - 2\varepsilon\)를 나란히 적습니다. 복사 상수는 \(a_{\mathrm r}\), 섞임각은 \(\chi\)입니다(\(\vartheta\)는 팽창에만).
- 2027-01-01, 3장: 가로 계량은 \(q_{\mu\nu} = g_{\mu\nu} + k_\mu\bar k_\nu + \bar k_\mu k_\nu\), 가로 부분은 \(\hat B_{\mu\nu}\), \(B_{\mu\nu} = \nabla_\nu k_\mu\)입니다.
- 2027-01-01, 3장: 편차 벡터는 \(\zeta^\mu\)(상대성이론 5장의 \(S^\mu\)), 겉보기 지평선은 "갇힌 영역의 경계"이고 안쪽·바깥쪽 경계를 가려 부릅니다. \(\Lambda\)는 상대성이론 6장의 약속대로 \(T_{\mu\nu}\)에 넣습니다. 수학 상자 안의 번호 식 `eq-convergence-conditions`는 예외로 둡니다. `np.isclose`로 자릿수를 볼 때 `rtol=0`을 씁니다.
- 2027-01-01: conformal은 상대성이론을 따라 "등각"입니다.

### 11-2. 장 사이의 몫

- 2장은 3장 7절이 증명 없이 쓴 두 사실(\(\partial J^+(S)\)의 점은 \(S\)에 수직인 빛꼴 측지선 위에 초점 앞에 있음, \(\partial J^+(S)\)는 비시간적이고 가장자리 없는 3차원 곡면)을 진술하거나 증명합니다. 사건 지평선이 별 표면보다 먼저 생기는 것은 3장 2절과 문제 3.9가 계산했으므로 링크합니다.
- 2장은 \(\mathscr I^+\), \(J^-\), "시공간이 이어져 있으면 코시 곡면도 이어져 있다"도 진술합니다.
- 4장의 넓이 정리는 3장의 `thm-focusing`, `eq-expansion-area`, `thm-normal-congruence-twist-free`, `prob-horizon-generators-area`를 씁니다.

### 11-3. 더한 용어

- 정규직교, 뒤섞임 시간 (scrambling time), 펼쳐진 지평선 (stretched horizon), 방화벽 (firewall), 상보성, 얽힘의 일부일처 (monogamy), 잔해 (remnant), 퍼즈볼 (fuzzball), 대각합 노름, 충실도 (fidelity), 분리 (decoupling), 비시간적 (achronal), 벌거벗은 특이점, 넓이 반지름, 빛꼴·시간꼴 수렴 조건

### 11-4. 장마다 실제로 만든 `id`와 번호

(2027-01-01, 렌더링한 쪽에서 뽑은 번호입니다.)

**3장**

- 정의: `def-oppenheimer-snyder-model` 3.1, `def-geodesic-congruence` 3.2, `def-expansion-shear-twist` 3.3, `def-trapped-surface` 3.4, `def-apparent-horizon` 3.5, `def-geodesic-incompleteness` 3.6, `def-cosmic-censorship` 3.7
- 정리: `thm-expansion-area` 3.1, `thm-raychaudhuri-null` 3.2, `thm-normal-congruence-twist-free` 3.3, `thm-focusing` 3.4, `thm-penrose-singularity` 3.5, `thm-hawking-cosmological` 3.6, `thm-hawking-penrose` 3.7
- 식: `eq-newtonian-closest-approach` 3.1, `eq-interior-maximal-proper-time` 3.2, `eq-collapse-surface-equation` 3.3, `eq-collapse-cycloid` 3.4, `eq-oppenheimer-snyder-collapse-time` 3.5, `eq-oppenheimer-snyder-interior` 3.6, `eq-collapse-friedmann` 3.7, `eq-collapse-matching` 3.8, `eq-collapse-inner-shell` 3.9, `eq-collapse-event-horizon` 3.10, `eq-collapse-trapping-condition` 3.11, `eq-deviation-first-order` 3.12, `eq-gradient-transverse` 3.13, `eq-transverse-metric` 3.14, `eq-gradient-decomposition` 3.15, `eq-expansion-divergence` 3.16, `eq-gradient-square` 3.17, `eq-expansion-area` 3.18, `eq-expansion-non-affine` 3.19, `eq-gradient-evolution` 3.20, `eq-raychaudhuri-null` 3.21, `eq-raychaudhuri-timelike` 3.22, `eq-convergence-conditions` 3.23, `eq-focusing-bound` 3.24, `eq-area-root-equation` 3.25, `eq-ingoing-eddington-finkelstein` 3.26, `eq-schwarzschild-null-normals` 3.27, `eq-schwarzschild-sphere-expansions` 3.28, `eq-expansion-product` 3.29, `eq-collapse-interior-expansions` 3.30
- 예제: `ex-newton-versus-schwarzschild-miss` 3.1, `ex-expansion-two-congruences` 3.2, `ex-raychaudhuri-hubble-flow` 3.3, `ex-collapse-trapped-spheres` 3.4, `ex-penrose-theorem-three-spacetimes` 3.5
- 수학 상자: `math-covector-commutator` 3.1, `math-convergence-conditions` 3.2, `math-causal-structure-recap` 3.3
- 손 계산: `calc-oppenheimer-snyder-time` 3.1, `calc-cosmological-focusing` 3.2, `calc-sphere-expansions` 3.3
- 코드: `code-collapse-trapped-surfaces` 3.1, `code-raychaudhuri-focusing` 3.2
- 문제: `prob-flat-light-cone-expansion` 3.1, `prob-timelike-focusing-bound` 3.2, `prob-eddington-finkelstein-christoffel` 3.3, `prob-newtonian-rotating-dust` 3.4, `prob-horizon-crossing-density` 3.5, `prob-flrw-antitrapped` 3.6, `prob-reissner-nordstrom-trapped` 3.7, `prob-code-energy-condition-violation` 3.8, `prob-code-event-horizon-in-star` 3.9, `prob-horizon-generators-area` 3.10

**5장**

- 정의: `def-fock-vacuum` 5.1, `def-klein-gordon-inner-product` 5.2, `def-positive-frequency` 5.3, `def-bogoliubov-transformation` 5.4, `def-conformal-rindler-coordinates` 5.5, `def-rindler-modes` 5.6, `def-rindler-vacuum` 5.7, `def-wightman-function` 5.8, `def-unruh-dewitt-detector` 5.9
- 정리: `thm-klein-gordon-product-conserved` 5.1, `thm-inner-product-commutator` 5.2, `thm-bogoliubov-particle-number` 5.3, `thm-rindler-bogoliubov-ratio` 5.4, `thm-unruh-effect` 5.5, `thm-rindler-reduced-thermal` 5.6, `thm-detector-thermal-response` 5.7
- 식: `eq-klein-gordon-action` 5.1, `eq-klein-gordon-equation` 5.2, `eq-field-as-oscillators` 5.3, `eq-mode-expansion` 5.4, `eq-plane-wave-modes` 5.5, `eq-field-canonical-commutator` 5.6, `eq-two-point-mode-sum` 5.7, `eq-klein-gordon-inner-product` 5.8, `eq-inner-product-properties` 5.9, `eq-mode-orthonormality` 5.10, `eq-mode-operator-projection` 5.11, `eq-bogoliubov-modes` 5.12, `eq-bogoliubov-operators` 5.13, `eq-bogoliubov-normalization` 5.14, `eq-bogoliubov-particle-number` 5.15, `eq-oscillator-inner-product` 5.16, `eq-conformal-rindler-coordinates` 5.17, `eq-conformal-rindler-metric` 5.18, `eq-rindler-null-coordinates` 5.19, `eq-left-wedge-coordinates` 5.20, `eq-right-mover-inner-product` 5.21, `eq-rindler-modes` 5.22, `eq-rindler-mode-orthonormality` 5.23, `eq-rindler-mode-expansion` 5.24, `eq-rindler-transverse-equation` 5.25, `eq-rindler-bogoliubov-integral` 5.26, `eq-rindler-bogoliubov-ratio` 5.27, `eq-rindler-bogoliubov-coefficients` 5.28, `eq-unruh-planck-spectrum` 5.29, `eq-unruh-temperature` 5.30, `eq-unruh-temperature-si` 5.31, `eq-unruh-modes` 5.32, `eq-minkowski-vacuum-annihilation` 5.33, `eq-minkowski-vacuum-two-mode` 5.34, `eq-rindler-reduced-state` 5.35, `eq-wightman-massless` 5.36, `eq-detector-response` 5.37, `eq-wightman-accelerated` 5.38, `eq-detector-planck-response` 5.39, `eq-detector-detailed-balance` 5.40, `eq-kms-condition` 5.41, `eq-unruh-local-temperature` 5.42
- 예제: `ex-unruh-dimensional-analysis` 5.1, `ex-vacuum-two-point-mode-sum` 5.2, `ex-plane-wave-inner-product` 5.3, `ex-boost-preserves-positive-frequency` 5.4, `ex-rindler-mode-horizon-phase` 5.5, `ex-planck-from-annihilation` 5.6, `ex-inertial-detector` 5.7, `ex-unruh-local-temperature` 5.8
- 수학 상자: `math-gibbs-state-recap` 5.1, `math-positive-frequency-analyticity` 5.2, `math-gamma-complex-scaling` 5.3
- 손 계산: `calc-sudden-frequency-jump` 5.1, `calc-unruh-temperature` 5.2, `calc-two-mode-thermal` 5.3
- 코드: `code-smooth-frequency-change` 5.1, `code-two-mode-reduced-state` 5.2, `code-detector-response` 5.3
- 문제: `prob-signature-translation-scalar` 5.1, `prob-rectangular-pulse` 5.2, `prob-branch-cut-upper` 5.3, `prob-code-regulated-overlap` 5.4, `prob-two-mode-entropy` 5.5, `prob-hawking-temperature-preview` 5.6, `prob-kms-thermal-oscillator` 5.7, `prob-detector-2plus1` 5.8

**8장**

- 정의: `def-fine-grained-entropy` 8.1, `def-coarse-grained-entropy` 8.2, `def-haar-random-state` 8.3, `def-page-curve` 8.4, `def-page-time` 8.5, `def-scrambling-time` 8.6, `def-complementarity` 8.7
- 정리: `thm-radiation-entropy-bound` 8.1, `thm-average-purity` 8.2, `thm-page-formula` 8.3, `thm-small-corrections` 8.4, `thm-hayden-preskill` 8.5, `thm-no-cloning` 8.6, `thm-entanglement-monogamy` 8.7
- 식: `eq-black-hole-inputs` 8.1, `eq-evaporation-law` 8.2, `eq-black-hole-inputs-si` 8.3, `eq-mode-gibbs-state` 8.4, `eq-mode-purity-entropy` 8.5, `eq-horizon-pair-state` 8.6, `eq-late-mode-thermal` 8.7, `eq-hawking-radiation-purity` 8.8, `eq-unitary-preserves-purity` 8.9, `eq-pure-state-subsystem-entropy` 8.10, `eq-coarse-grained-entropy` 8.11, `eq-subadditivity` 8.12, `eq-mutual-information` 8.13, `eq-radiation-entropy-bound` 8.14, `eq-haar-moments` 8.15, `eq-average-purity` 8.16, `eq-entropy-from-purity` 8.17, `eq-page-bounds` 8.18, `eq-schmidt-eigenvalue-distribution` 8.19, `eq-page-formula` 8.20, `eq-page-formula-asymptotic` 8.21, `eq-page-trace-distance` 8.22, `eq-page-curve-model` 8.23, `eq-entropy-ratio` 8.24, `eq-page-time-fraction` 8.25, `eq-strong-subadditivity` 8.26, `eq-pair-qubit-states` 8.27, `eq-small-correction-state` 8.28, `eq-small-correction-size` 8.29, `eq-small-corrections-bound` 8.30, `eq-small-correction-example` 8.31, `eq-decoupling-criterion` 8.32, `eq-hayden-preskill-bound` 8.33, `eq-scrambling-time` 8.34, `eq-scrambling-time-si` 8.35, `eq-cloning-map` 8.36, `eq-cloning-time-window` 8.37, `eq-entanglement-monogamy` 8.38, `eq-amps-old-black-hole` 8.39
- 예제: `ex-pure-to-mixed` 8.1, `ex-entropy-from-first-law` 8.2, `ex-bell-pair-coarse` 8.3, `ex-extra-qubits` 8.4, `ex-information-in-radiation` 8.5, `ex-small-corrections-numbers` 8.6, `ex-hayden-preskill-counting` 8.7, `ex-cloning-timing` 8.8, `ex-amps-argument` 8.9, `ex-which-premise` 8.10
- 수학 상자: `math-black-hole-inputs` 8.1, `math-entropy-inequalities` 8.2, `math-strong-subadditivity` 8.3
- 손 계산: `calc-page-small-dimensions` 8.1, `calc-page-time` 8.2, `calc-scrambling-time` 8.3
- 코드: `code-page-random-states` 8.1, `code-page-curve-qubits` 8.2, `code-hayden-preskill` 8.3
- 문제: `prob-page-formula-small` 8.1, `prob-thermofield-double` 8.2, `prob-primordial-numbers` 8.3, `prob-monogamy-saturation` 8.4, `prob-small-corrections-general` 8.5, `prob-burning-coal` 8.6, `prob-renyi-page-curve` 8.7, `prob-code-random-circuit` 8.8
