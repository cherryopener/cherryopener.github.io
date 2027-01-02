# 『양자장론 (대학원)』 집필 가이드

이 책의 모든 장이 따르는 규칙입니다. 장을 쓰기 전에 이 문서, [`templates/textbook.html`](../../templates/textbook.html), 저장소의 [`CLAUDE.md`](../../CLAUDE.md) 1절, [`docs/DECISIONS.md`](../../docs/DECISIONS.md) 7절을 읽습니다. 장 하나를 맡은 에이전트는 **0절, 1-1~1-3절, 3~5절, 6-3·6-4절, 9절, 11절, 그리고 8절의 머리와 자기 장·선수 장의 항목**을 읽으면 됩니다. 나머지(1-4~1-6절, 2절, 6-1·6-2절, 7절, 10절)는 메인 세션과 검토자가 봅니다.

- 작성: 2027-01-01 (정식 기획). `data/books.js`의 가목차(5부 21장)를 다듬은 것입니다.
- 절 번호는 바로 앞 책 『상대성이론 (대학원)』의 가이드([`books/relativity/GUIDE.md`](../relativity/GUIDE.md))와 같습니다. 그 가이드와 앞 책들의 가이드에서 이 책에 필요한 규칙은 결론만 옮겨 적었으므로, 집필 에이전트는 앞 책의 가이드를 읽지 않아도 됩니다. 앞 책의 `id`를 찾을 때만 그 책의 장 파일을 `grep`합니다.
- 이 문서는 합니다체로 씁니다. **책 본문은 한다체**(예: "~이다", "~하자")로 씁니다.
- 줄여 부르는 이름: **학부** = 『수리물리학』(`math-phys`), **대학원 수리** = 『수리물리학 (대학원)』(`math-phys-grad`), **양자역학** = 『양자역학 (대학원)』(`qm-grad`), **전자기학** = 『전자기학 (대학원)』(`em-grad`), **상대성이론** = 『상대성이론 (대학원)』(`relativity`).
- 이 책의 id는 `qft`이고 난이도는 L4입니다.
- **이 책은 상대성이론 책과 병행해서 씁니다**(2027-01-01 사용자 지시). 상대성이론에서 전제해도 되는 것은 **1장과 2장뿐**입니다. 3장 이후의 내용(계량 \(g_{\mu\nu}\), 공변 미분 \(\nabla_\mu\), 곡률, 아인슈타인-힐베르트 작용, 사다리꼴)에 기대는 대목은 본문에서 세우지 않고 `callout deep`으로 예고만 하거나 『점근적 안전성과 양자 중력』으로 넘깁니다(1-6절). 상대성이론 3~15장의 `id`는 링크하지 않습니다.

## 0. 이 책이 전제하는 것

독자는 **이 서재의 앞선 책만** 머릿속에 있다고 가정합니다(DECISIONS.md 7-1절). 이 책이 전제하는 책은 학부(11·15·20~22장), 대학원 수리(1부 2~5장, 2부의 7·9장, 3·4부의 11~15장, 5부 18~21장), 양자역학(1부, 3부의 12~14장, 5부 15~17장, 6부 18·19장), 전자기학(5부 11~13·16장), 상대성이론(1·2장) 다섯입니다.

- 아래 표에 없는 것은 **이 책 안에서 새로 세웁니다.** "잘 알려져 있듯이"로 넘기지 않습니다.
- **독자는 양자장론을 Peskin–Schroeder로 배웠고 곧바로 fRG 계산에 들어갔습니다.** 파인만 규칙으로 계산해 본 기억은 있지만, 유효 작용 \(\Gamma\)가 왜 1PI 도형의 합인지, 재규격화군이 무엇을 말하는지, 유령과 BRST가 왜 필요한지, 유클리드 부호로 옮길 때 무엇이 바뀌는지는 손에 붙지 않았습니다. 그리고 **배운 책의 계량이 \((+,-,-,-)\)**라, 이 서재의 \((-,+,+,+)\)로 쓴 식을 볼 때마다 부호가 걸립니다. 이 책은 그 둘을 없애는 것이 첫 목표입니다.
- **통계역학과 통계장론은 전혀 모른다고 가정합니다.** 분배 함수, 자유 에너지, 상관 길이, 임계 현상 같은 말을 설명 없이 쓰지 않습니다. 19장과 20장에서 필요한 만큼은 양자역학 18장의 \(Z = \operatorname{Tr}e^{-\beta H}\)에서 출발해 그 자리에서 세우고, 나머지는 `frg` 1부로 넘깁니다.
- **범함수의 수학은 대학원 수리 18~21장이 유클리드 부호로 세웠습니다**(범함수 미분, \(Z\)·\(W\)·\(\Gamma\)의 항등식, 가우스 적분과 행렬식, 그라스만 적분, 열핵). 이 책은 그 정의와 정리를 링크하고, **민코프스키 부호의 꼴**, 도형으로 읽는 법, 발산과 재규격화를 맡습니다.
- **0+1차원의 장론은 양자역학 18~20장이 끝까지 계산했습니다**(유클리드 경로적분, 생성 범함수, 도형 규칙, 유효 퍼텐셜, 0+1차원 fRG). 이 책은 그 계산을 4차원으로 옮기면서 **새로 생기는 것**(자외선 발산, 로런츠 대칭, 입자와 산란)에 힘을 씁니다.
- **로런츠 군의 표현과 감마 행렬의 대수는 대학원 수리 5장, 한 입자 디랙 방정식은 양자역학 17장**이 세웠습니다. 이 책 2장과 4장은 그것을 장의 작용과 양자화로 잇습니다.
- **고전역학 책(`cm-grad`)은 필수 경로에 없습니다.** 라그랑지안과 작용은 학부 21장과 전자기학 13장의 `math-lagrangian-mechanics`를 링크하고, 장의 고전역학과 뇌터 정리는 이 책 1장이 직접 세웁니다.
- 표에 있는 개념을 처음 쓸 때는 그 `id`로 링크를 겁니다. **번호는 쓰지 않고 이름으로** 가리킵니다(앞 책의 장은 `draft`라 번호가 바뀔 수 있습니다).
  - 학부: `<a href="../../math-phys/chapters/ch21.html#eq-field-euler-lagrange">학부 21장의 장의 오일러-라그랑주 방정식</a>`
  - 대학원 수리: `<a href="../../math-phys-grad/chapters/ch18.html#def-effective-action">대학원 수리 18장의 유효 작용</a>`. 글에서는 "『수리물리학 (대학원)』 18장"으로 한 번 풀어 쓴 뒤 "대학원 수리 18장"으로 줄입니다.
  - 양자역학: `<a href="../../qm-grad/chapters/ch19.html#thm-effective-action-1pi">양자역학 19장의 1PI 정리</a>`
  - 전자기학: `<a href="../../em-grad/chapters/ch13.html#thm-noether-translation">전자기학 13장의 병진 뇌터 정리</a>`
  - 상대성이론: `<a href="../../relativity/chapters/ch01.html#thm-signature-translation-rules">상대성이론 1장의 부호 옮기기 규칙</a>`
- 아래 `id`는 2027-01-01에 장 파일에서 스크립트로 확인한 것입니다(표 자체를 장 파일의 `id`와 상자 제목에서 만들었습니다. 상자 `id` 앞의 글은 그 상자의 실제 제목입니다). 이 밖의 `id`를 쓰려면 그 장 파일에서 `grep -o 'id="[a-z]*-[^"]*"'`로 실제로 있는지 확인합니다.
- "이 책에서 쓰는 장"의 **굵은 숫자**는 그 장이 크게 기대는 곳입니다.

**학부 『수리물리학』에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 11 | `def-gamma`, `def-beta`, `thm-beta-gamma`, `thm-sphere-volume`. 식 `eq-gamma-recursion` `eq-gamma-near-zero` `eq-gamma-poles` `eq-beta-gamma` `eq-sphere-area` | 9, 10, 14 |
| 15 | `def-fourier-transform`, `thm-fourier-inversion`, `thm-delta-fourier`, `thm-plancherel`. 식 `eq-ft-conventions` `eq-delta-fourier` | 3, 5, 6 |
| 20 | `def-green-function`, `thm-kramers-kronig`. 식 `eq-helmholtz-ieps` `eq-green-wave-retarded` | 3, 6 |
| 21 | `def-functional`, `def-functional-derivative`, `thm-euler-lagrange`, `def-lagrangian-action`, `thm-hamilton-principle`, `ex-string-field`. 식 `eq-field-euler-lagrange` | 1 |
| 22 | `def-minkowski-metric`, `def-four-vector`. 식 `eq-minkowski-metric` `eq-lorentz-condition` `eq-four-vector-law` | 1, 2 |

**대학원 수리에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 02 | `def-representation`, `def-irreducible-representation`, `thm-schur-lemma`, `thm-compact-group-representations`, `def-tensor-product-representation` | 2 |
| 03 | `def-structure-constants`, `def-adjoint-representation`, `def-casimir-operator`, `ex-so4-su2-su2`, `thm-su2-so3-double-cover`, `thm-su2-irreps`, `thm-clebsch-gordan-series`, `ex-two-spin-half`. 식 `eq-structure-constants` `eq-jacobi-structure` `eq-generator-normalization` `eq-adjoint-generators` `eq-casimir-value` `eq-clebsch-gordan-series` `eq-two-pi-sign` | 2, 15 |
| 04 | `def-gell-mann-matrices`, `calc-su3-commutator`, `code-su3-structure-constants`, `ex-conjugate-representation`, `def-dynkin-index`, `thm-dynkin-index-rules`, `ex-color-factors`. 식 `eq-su3-structure-constants` `eq-sun-completeness` `eq-dynkin-index` `eq-sun-casimir-values` `eq-qcd-color-factors` `eq-casimir-pair` | 15, 16, 17, 18, 21 |
| 05 | `def-lorentz-group`, `thm-lorentz-decomposition`, `thm-lorentz-algebra-split`, `def-lorentz-irrep`, `thm-lorentz-irreps`, `thm-no-finite-unitary-lorentz`, `thm-sl2c-double-cover`, `def-weyl-spinor`, `def-clifford-algebra`, `thm-gamma-lorentz-algebra`, `def-dirac-spinor`, `def-poincare-group`, `def-little-group`, `thm-wigner-classification`, `thm-spin4-double-cover`. 식 `eq-lorentz-group-condition` `eq-standard-boost` `eq-lorentz-algebra` `eq-lorentz-n-definition` `eq-lorentz-su2-su2` `eq-pauli-four-vector` `eq-sigma-clifford` `eq-vector-as-matrix` `eq-weyl-generators` `eq-spinor-epsilon-invariant` `eq-spinor-index-raising` `eq-two-tensor-decomposition` `eq-parity-swaps-n` `eq-clifford-relation` `eq-gamma-weyl-representation` `eq-gamma-lorentz-generators` `eq-gamma-covariance` `eq-gamma-five` `eq-dirac-adjoint` `eq-dirac-equation` `eq-poincare-algebra` `eq-pauli-lubanski` `eq-massless-little-generators` `eq-little-group-gauge` `eq-euclidean-gamma` `eq-euclidean-gamma-weyl` `eq-euclidean-spin-generator` `eq-euclidean-boost-relation` `eq-so4-lorentz-map` `eq-euclidean-dirac-inverse` `eq-euclidean-dirac-determinant` | **2**, **4**, 8, 13, 19, 21 |
| 07 | `def-volume-form`, `def-hodge-star`, `thm-stokes-forms`, `thm-maxwell-forms`. 식 `eq-volume-form` `eq-epsilon-upper` `eq-hodge-minkowski` `eq-maxwell-forms` `eq-maxwell-components` `prob-maxwell-action` | 4, 15, 21 |
| 09 | `def-connection-form`, `thm-gauge-transformation`, `thm-connection-affine`, `def-field-strength`, `thm-field-strength`, `ex-constant-su2-field`, `def-holonomy`, `thm-wilson-line`, `thm-nonabelian-stokes`, `thm-dirac-quantization`, `def-chern-number`, `thm-chern-number-integer`. 식 `eq-gauge-transformation` `eq-gauge-covariant-derivative` `eq-covariance-of-derivative` `eq-adjoint-covariant-derivative` `eq-u1-covariant-derivative` `eq-field-strength` `eq-field-strength-components` `eq-covariant-derivative-commutator` `eq-field-strength-transformation` `eq-bianchi-gauge` `eq-wilson-line` `eq-wilson-loop` `eq-pure-gauge` `eq-chern-number` `eq-instanton-number` | 13, **15**, 16, **17**, 21 |
| 11 | `def-resolvent`, `thm-stone`, `thm-stone-von-neumann`, `thm-stone-formula`, `ex-free-resolvent`, `def-trace-class`, `ex-regulator-functional-calculus` | 3, 6, 19 |
| 12 | `thm-sokhotski-distribution`, `def-finite-part`, `ex-analytic-regularization`, `def-fundamental-solution`, `ex-ieps-prescriptions`, `thm-euclidean-propagator`, `ex-euclidean-propagator-limits`. 식 `eq-sokhotski-distribution` `eq-feynman-oscillator` `eq-feynman-propagator` `eq-euclidean-propagator` `eq-euclidean-proper-time` `eq-massless-propagator` `eq-coincident-propagator` `eq-wick-rotation-propagator` `eq-homogeneous-distribution-poles` `eq-power-law-propagator` `eq-differential-renormalization` `eq-contact-running` | **3**, 9, 19 |
| 13 | `thm-neumann-series`, `thm-dyson-series`, `def-fredholm-determinant`, `thm-t-operator`. 식 `eq-dyson-series` `eq-born-series` | 6 |
| 14 | `def-asymptotic-expansion`, `def-optimal-truncation`, `def-borel-sum`, `thm-euler-maclaurin`, `calc-regulated-sum-minus-twelfth`, `ex-casimir-zeta`, `thm-zero-dim-phi4-bound`, `calc-zero-dim-phi4-borel`, `code-zero-dim-phi4-borel` | 6, 9, 10, 20 |
| 15 | `thm-laplace-multidimensional`, `math-gaussian-pairing`, `ex-zero-dim-phi4-diagrams`, `calc-stirling-second-term`, `thm-stationary-phase`, `ex-free-propagator-stationary-phase`, `thm-saddle-point-formula` | 5, 6, 7 |
| 18 | `def-functional-derivative-field`, `thm-functional-chain-rule`, `def-hessian-operator`, `def-generating-functionals`, `thm-w-convexity`, `def-effective-action`, `thm-legendre-effective-action`, `thm-gamma2-inverse`, `def-vertex-function`, `thm-three-point-identity`, `thm-total-derivative-identity`, `thm-linear-symmetry-effective-action`, `def-scale-dependent-legendre`, `thm-zero-dim-flow`. 식 `eq-functional-derivative-field` `eq-functional-taylor` `eq-phi4-action` `eq-phi4-vertices` `eq-second-variation` `eq-hessian-scalar` `eq-on-action` `eq-hessian-on-model` `eq-generating-functionals` `eq-classical-field` `eq-w2-propagator` `eq-w4-connected` `eq-effective-action` `eq-quantum-equation-of-motion` `eq-gamma2-inverse` `eq-vertex-function` `eq-three-point-identity` `eq-schwinger-dyson-general` `eq-dyson-schwinger` `eq-dyson-schwinger-gamma` `eq-scale-dependent-effective-action` `eq-zero-dim-flow` | 1, **5**, 6, **7**, 17, 19 |
| 19 | `thm-wick-gaussian`, `thm-log-determinant`, `def-functional-determinant`, `thm-gelfand-yaglom`, `def-spectral-zeta`, `def-zeta-determinant`, `thm-zeta-determinant-ratio`, `thm-one-loop-effective-action`. 식 `eq-gaussian-integral-matrix` `eq-wick-operator` `eq-log-det-trace-log` `eq-log-det-expansion` `eq-functional-gaussian` `eq-functional-measure` `eq-functional-trace` `eq-functional-determinant` `eq-spectral-zeta` `eq-zeta-determinant` `eq-zeta-determinant-mu` `eq-one-loop-effective-action` `eq-background-field-integral` `eq-one-loop-effective-potential` | **5**, **7**, 8, 17 |
| 20 | `def-grassmann-algebra`, `def-grassmann-derivative`, `thm-grassmann-derivative-rules`, `def-berezin-integral`, `thm-berezin-properties`, `thm-grassmann-gaussian`, `thm-fermion-wick`, `def-pfaffian`, `thm-pfaffian`, `thm-fermion-coherent-states`, `def-supermatrix`, `def-supertrace`, `thm-supertrace-cyclic`, `def-superdeterminant`, `thm-sdet-multiplicative`, `thm-sdet-str-log`, `thm-super-gaussian`, `def-super-hessian`, `thm-super-gamma2-inverse`. 식 `eq-grassmann-anticommute` `eq-berezin-rules` `eq-berezin-ordering` `eq-berezin-change-of-variables` `eq-grassmann-gaussian-determinant` `eq-grassmann-gaussian-sources` `eq-fermion-propagator` `eq-fermion-wick` `eq-fermion-coherent-state` `eq-fermion-path-integral` `eq-matsubara-frequencies` `eq-antiperiodic-determinant` `eq-supertrace` `eq-superdeterminant` `eq-sdet-str-log` `eq-super-hessian` `eq-fermion-block` `eq-super-gamma2-inverse` `eq-one-loop-supertrace` `eq-one-loop-boson-fermion` `eq-dirac-hessian-momentum` `eq-yukawa-effective-potential` `eq-brst-toy` | 4, **8**, 15, 16, 20, 21 |
| 21 | `def-heat-kernel`, `def-laplace-type-operator`, `ex-laplace-type-examples`, `thm-heat-kernel-expansion`, `ex-landau-levels-heat-trace`, `ex-zeta-zero-values`, `ex-proper-time-cutoff-flat`, `def-q-functional`. 식 `eq-heat-kernel-flat` `eq-schwinger-proper-time` `eq-log-det-proper-time` `eq-laplace-type-operator` `eq-bundle-curvature` `eq-complete-square` `eq-dirac-gauge-endomorphism` `eq-heat-trace-expansion` `eq-heat-kernel-coefficients` `eq-landau-heat-trace` `eq-bundle-curvature-traces` `eq-zeta-zero-coefficient` `eq-zeta-scale-dependence` `eq-one-loop-divergences` `eq-one-loop-divergences-d4` `eq-proper-time-cutoff-flat` | 9, 14, **17**, **21** |

- 대학원 수리 1·6·8·10·16·17장은 이 책이 직접 쓰지 않습니다. 6·8장(다양체, 접속과 곡률)은 상대성이론 3장 이후와 함께 `asymptotic-safety`의 몫입니다.
- 대학원 수리 18장 4절의 콜아웃 「민코프스키 부호와의 대응」이 이 책의 \(Z = e^{iW}\), \(\Gamma_{\mathrm M} = W_{\mathrm M} - J\cdot\phi\)를 이미 예고했습니다. 5-1절의 약속은 그 표와 같습니다.

**양자역학에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 02 | `def-translation-operator`, `def-momentum-ket`. 식 `eq-canonical-commutation` `eq-canonical-commutation-3d` `eq-position-completeness` | 3 |
| 03 | `def-time-evolution-operator`, `def-heisenberg-picture`, `def-ladder-operators`, `thm-oscillator-spectrum`, `def-coherent-state`, `def-propagator`, `def-interaction-picture`, `math-dyson-recap`. 식 `eq-heisenberg-equation` `eq-ladder-commutator` `eq-oscillator-heisenberg-solution` `eq-interaction-picture-definition` `eq-interaction-evolution-operator` | **3**, 6 |
| 04 | `thm-trotter-product`, `math-action-recap`, `def-path-integral`, `thm-quadratic-action-factorization`, `thm-semiclassical-propagator`, `def-weyl-ordering`, `thm-weyl-midpoint`, `def-time-ordered-product`, `thm-time-ordered-path-integral` | **5** |
| 05 | `def-rotation-operator`, `def-vector-operator`, `def-pauli-spinor`, `def-wigner-d-matrix` | 2 |
| 07 | `def-symmetry-transformation`, `thm-wigner-symmetry`, `thm-symmetry-conservation`, `def-parity-operator`, `def-antiunitary-operator`, `def-time-reversal-operator` | 2, 4 |
| 09 | `thm-gauge-covariance-schrodinger`, `thm-landau-levels`. 식 `eq-gauge-transformation-potentials` `eq-gauge-transformation-wavefunction` | 13, 21 |
| 10 | `thm-rayleigh-schrodinger-recursion` | 6 |
| 12 | `thm-fermi-golden-rule`, `calc-hydrogen-2p-lifetime`. 식 `eq-dyson-series-qm` `eq-golden-rule-rate` | 6, 13 |
| 13 | `def-differential-cross-section`, `def-scattering-amplitude`, `calc-yukawa-born`, `thm-moller-operators`, `def-s-operator`, `thm-s-matrix-elements`, `thm-optical-theorem`, `thm-coulomb-scattering`. 식 `eq-cross-section-definition` `eq-born-amplitude` `eq-yukawa-born` `eq-rutherford-cross-section` `eq-s-operator-definition` `eq-s-matrix-elements` `eq-unitarity-relation` `eq-optical-theorem` | **6**, 12, 13 |
| 14 | `def-scattering-length`, `thm-effective-range`, `thm-s-matrix-poles`. 식 `eq-effective-range-expansion` `eq-resonance-pole` `eq-breit-wigner` | 6, 12 |
| 15 | `thm-spin-statistics`, `thm-pauli-exclusion` | 3, 4 |
| 16 | `def-occupation-number-state`, `def-fock-space`, `def-creation-annihilation`, `thm-fermion-anticommutation`, `def-field-operator`, `thm-one-body-operator`, `thm-two-body-operator`, `thm-wick-slater`, `def-hubbard-model`, `thm-hartree-fock`, `thm-koopmans`. 식 `eq-fock-space` `eq-boson-ccr` `eq-fermion-car` `eq-field-operator` `eq-field-commutator` `eq-one-body-operator` `eq-slater-wick` | **3**, **4**, 8 |
| 17 | `thm-dirac-matrix-size`, `math-gamma-matrix-recap`, `thm-dirac-total-angular-momentum`, `thm-foldy-wouthuysen`, `thm-dirac-hydrogen`. 식 `eq-relativistic-notation` `eq-klein-gordon-equation` `eq-klein-gordon-current` `eq-weyl-gamma-recap` `eq-dirac-hamiltonian` `eq-dirac-current` `eq-dirac-plane-wave-solutions` `eq-dirac-spinor-normalization` `eq-dirac-completeness` `eq-dirac-spin-operator` `eq-dirac-lorentz-transformation` `eq-gordon-decomposition` `eq-dirac-minimal-coupling` `eq-pauli-limit` `eq-klein-step-reflection` | 2, **4**, 13, 14, 21 |
| 18 | `def-euclidean-action`, `thm-feynman-kac`, `def-partition-function`, `def-canonical-density-operator`, `thm-maximum-entropy-gibbs`, `def-transfer-matrix`, `def-instanton`, `math-instanton-zero-mode-recap`, `thm-dilute-instanton-gas`. 식 `eq-wick-rotation-time` `eq-euclidean-action-functional` `eq-feynman-kac` `eq-partition-function` `eq-partition-function-path-integral` `eq-matsubara-frequencies-boson` `eq-matsubara-action` `eq-thermal-correlator` `eq-euclidean-correlator-spectral` `eq-oscillator-partition-function` `eq-planck-distribution` `eq-transfer-matrix` `eq-instanton-action` | **19**, **20** |
| 19 | `math-qm-field-dictionary`, `def-generating-functional-qm`, `thm-linked-cluster-qm`, `def-effective-action-qm`, `def-one-particle-irreducible`, `thm-effective-action-1pi`, `thm-effective-potential-energy`, `thm-effective-potential-convex`, `thm-gap-curvature-bounds`. 식 `eq-generating-functional-qm` `eq-connected-correlators-qm` `eq-feynman-rules-qm` `eq-linked-cluster-qm` `eq-effective-action-qm` `eq-effective-action-identities` `eq-one-loop-effective-action-qm` `eq-self-energy-qm` `eq-effective-action-1pi` `eq-effective-potential-legendre` `eq-effective-potential-energy` `eq-two-point-spectral` `eq-gap-from-gamma2` `eq-pole-residue-qm` | 5, **6**, **7**, 10 |
| 20 | `def-regulator-term-qm`, `thm-wetterich-qm`, `def-local-potential-approximation`, `calc-lpa-callan-symanzik` | 11, 12 (링크만) |

- 양자역학 6·8·11장은 링크만 합니다(클렙시-고든 분해, 수소 준위와 램 이동의 자리, WKB).

**전자기학에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 01 | `thm-gauge-freedom`, `def-lorenz-gauge`, `def-coulomb-gauge`. 식 `eq-gauge-transformation-fields` `eq-coulomb-gauge-equations` | 4 |
| 10 | `def-scattering-cross-section`, `thm-thomson-cross-section`, `thm-optical-theorem-em`. 식 `eq-thomson-cross-section` `eq-rayleigh-limit` | 6, 12, 13 |
| 11 | `post-relativity`, `thm-lorentz-transformation`, `math-four-vector-rules`, `def-four-momentum`, `ex-antiproton-threshold`. 식 `eq-lorentz-boost-general` `eq-energy-momentum-relation` `eq-threshold-energy` | 1, 2, 6 |
| 12 | `def-four-current`, `def-four-potential`, `def-field-strength-tensor`, `def-dual-field-tensor`, `thm-covariant-maxwell`, `thm-field-invariants`. 식 `eq-four-current-continuity` `eq-covariant-gauge-transformation` `eq-field-strength-definition` `eq-field-tensor-components` `eq-dual-field-tensor` `eq-covariant-maxwell-source` `eq-covariant-maxwell-bianchi` `eq-field-invariants` | 1, 4, 13, 21 |
| 13 | `math-lagrangian-mechanics`, `math-field-lagrange-equations`, `def-maxwell-lagrangian`, `thm-maxwell-from-action`, `thm-gauge-invariance-charge-conservation`, `def-action-symmetry`, `thm-noether-translation`, `def-canonical-stress-tensor`, `thm-belinfante-symmetrization`, `thm-stress-energy-conservation`, `thm-closed-system-four-momentum`. 식 `eq-field-lagrange-equations` `eq-maxwell-lagrangian` `eq-electrodynamics-action` `eq-field-momentum-tensor` `eq-gauge-variation-of-action` `eq-noether-translation-current` `eq-noether-four-momentum` `eq-canonical-stress-tensor` `eq-belinfante-term` `eq-maxwell-stress-energy` `eq-angular-momentum-density` | **1**, 4 |
| 14 | 식 `eq-soft-radiation-limit` `eq-soft-slow-limit` | 14 |
| 15 | `def-electromagnetic-mass`, `def-bare-mass`, `calc-bare-mass-table`, `code-bare-mass-flow`. 식 `eq-electromagnetic-mass` `eq-bare-mass-cutoff` `eq-bare-mass-flow` | 9, 10, 14 |
| 16 | `def-natural-units`, `thm-restoring-hbar-c`, `calc-natural-unit-conversions`, `def-fine-structure-constant`, `def-mass-dimension`, `thm-coupling-dimension`, `ex-multipole-couplings-dimension`, `ex-gravity-versus-electricity`, `thm-signature-flip`, `calc-signature-flip-fields`, `code-signature-dictionary`, `ex-translate-covariant-derivative`. 식 `eq-restoring-hbar-c` `eq-natural-unit-conversions` `eq-maxwell-action-natural` `eq-natural-unit-dictionary` `eq-coupling-dimension-d` `eq-dimensionless-newton-coupling` `eq-conventions-for-qft` | **1**, 9, 12, 13 |

- 전자기학 1~10·14·15장은 SI로 쓰였습니다. 그 식을 가져올 때는 전자기학 16장의 `eq-natural-unit-dictionary`로 옮긴 꼴을 적고 링크합니다.

**상대성이론에서 가져오는 것 (1·2장만)**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 01 | `math-dual-vector-recap`, `def-arrow-and-stack`, `def-oblique-basis-components`, `thm-contraction-basis-independent`, `def-metric-lowering-machine`, `thm-minkowski-stack-reflection`, `math-lorentz-transformation-recap`, `thm-signature-translation-rules`, `thm-index-rules`. 식 `eq-minkowski-lowered-time-sign` `eq-covariant-momentum-components` `eq-momentum-from-action-gradient` `eq-observer-measured-energy` `eq-signature-translation-momentum` `eq-lorentz-inverse-index-placement` | **1**, 2 (책 전체) |
| 02 | `math-special-relativity-summary`, `def-causal-classification`, `thm-causal-order-invariant`, `def-observer-projection`, `def-lorentz-tensor`, `def-rindler-coordinates`, `def-perfect-fluid`, `thm-poincare-conserved-charges`. 식 `eq-interval-natural` `eq-lorentz-tensor-transformation` `eq-epsilon-invariance` `eq-flat-stress-energy-conservation` `eq-flat-killing-equation` `eq-minkowski-killing-vectors` `eq-killing-charge` `eq-poincare-charges` | 1, 2, 3 |

- **상대성이론 2장은 2027-01-01에 아직 저장소의 main에 없습니다.** 위 2장의 `id`는 집필 중인 원고에서 읽은 것이고, 원고가 들어온 뒤 메인 세션이 다시 확인합니다(PROGRESS.md의 확인 필요 목록). 2장의 `id`를 링크하는 장(1·2·3장)은 그 장 파일에 실제로 있는지 `grep`하고, 없으면 글로만 가리킨 뒤 보고서에 적습니다.
- 상대성이론 1장의 `thm-signature-translation-rules`(부호 옮기기 규칙)과 전자기학 16장의 `thm-signature-flip`은 이 책의 모든 "Peskin 식에서 옮기기"의 바탕입니다(5-1절 끝의 표).

**앞 책과 어긋나기 쉬운 곳**(5절에서 정리합니다)

- **앞 책의 범함수는 유클리드, 이 책의 1~18장은 민코프스키입니다.** 대학원 수리 18~21장과 양자역학 18~20장의 \(Z = \int e^{-S + J\cdot\varphi}\), \(W = \ln Z\), \(\Gamma = J\cdot\phi - W\)는 유클리드 꼴입니다. 이 책은 5장에서 \(Z = \int e^{i(S + J\cdot\varphi)} = e^{iW}\), \(\Gamma = W - J\cdot\phi\)를 세우고, 19장에서 두 꼴을 \(iS_{\mathrm M} = -S_{\mathrm E}\), \(iW_{\mathrm M} = W_{\mathrm E}\), \(i\Gamma_{\mathrm M} = -\Gamma_{\mathrm E}\)로 잇습니다. 19~21장은 유클리드 꼴로 씁니다.
- **유클리드 시간의 글자.** 앞 책(대학원 수리 18장, 양자역학 18장)은 유클리드 시간을 \(\tau\)로, 상대성이론은 \(t_{\mathrm E}\)로 썼습니다(그 책에서 \(\tau\)는 고유 시간). **이 책은 \(\tau\)**로 씁니다(\(t = -i\tau\)). 고유 시간이 나오는 곳(1장의 입자 작용 한 곳)에서는 \(\tau\)를 고유 시간으로 쓰고 그 자리에서 밝힙니다. 19장 1절에서 "상대성이론의 \(t_{\mathrm E}\)가 이 책의 \(\tau\)"라고 한 번 적습니다.
- **스칼라 장의 글자.** 대학원 수리 18~21장과 양자역학 19·20장은 적분 변수인 장을 \(\varphi\), 그 평균(유효 작용의 변수)을 \(\phi\)로 썼습니다. **이 책도 같습니다**: 장 연산자와 경로적분의 변수는 \(\varphi\), 고전 장(\(\langle\varphi\rangle_J\))은 \(\phi\). 전자기학의 스칼라 퍼텐셜 \(\phi\)는 이 책에서 \(A^0\)로만 적습니다. 상대성이론은 스칼라 장을 \(\varphi\), 방위각을 \(\phi\)로 썼으므로 충돌하지 않습니다.
- **생성·소멸 연산자의 크기.** 양자역학 16장의 \([a_{\mathbf k}, a^\dagger_{\mathbf k'}] = (2\pi)^3\delta^3(\mathbf k - \mathbf k')\)는 비상대론 규격화입니다. 이 책은 로런츠 불변 규격화 \([a(\mathbf k), a^\dagger(\mathbf k')] = (2\pi)^32\omega_{\mathbf k}\,\delta^3(\mathbf k - \mathbf k')\)를 씁니다(\(a(\mathbf k) = \sqrt{2\omega_{\mathbf k}}\,a_{\mathbf k}\)). 3장 2절에서 한 번 밝힙니다.
- **\(S\)와 \(T\).** 양자역학 13장은 \(S = 1 - 2\pi i\,\delta(E - H_0)\,T\)였습니다. 이 책은 \(\langle f\vert i\rangle = (2\pi)^4\delta^4(k_f - k_i)\,i\mathcal M\)으로 진폭 \(\mathcal M\)을 정합니다(양자역학 13장의 콜아웃이 예고한 꼴). 6장 7절에서 비상대론 극한으로 두 약속을 잇습니다(보른 진폭의 부호: 끌어당기는 퍼텐셜이면 \(\mathcal M > 0\)).
- **자체 에너지의 부호.** 양자역학 19장은 유클리드에서 \(\Gamma^{(2)}(p) = p^2 + \omega^2 + \Sigma(p)\)로 정했습니다. 이 책도 **\(\Sigma\)가 질량 제곱에 더해지는 부호**입니다: 정확한 전파 함수의 분모가 \(k^2 + m^2 + \Sigma(k^2)\). 뼈대 교재 스레드니키의 \(\Pi\)는 \(\Pi_{\text{스레드니키}} = -\Sigma\)입니다(5-1절).
- **레비치비타 텐서.** 이 서재는 \(\varepsilon_{0123} = +1\), \(\varepsilon^{0123} = -1\)입니다(대학원 수리 7장, 전자기학 12장, 상대성이론 2장). 뼈대 교재는 \(\varepsilon^{0123} = +1\)이라 \(\gamma_5\)가 든 대각합과 이상의 식에서 부호가 반대로 적힙니다(5-1절, 21장).
- **차원 정규화의 \(\varepsilon\).** 학부 11장의 콜아웃은 \(d = 4 - 2\varepsilon\)을 한 번 썼습니다. 이 책은 **\(d = 4 - \varepsilon\)**입니다(5-1절). 9장 4절에서 `callout warn`으로 밝힙니다.

## 1. 책의 성격

『양자장론 (대학원)』은 대학원 첫 학기와 둘째 학기의 양자장론을 다루는 교과서입니다. 이 서재의 물리 경로에서 **『상대성이론』 다음, 『함수적 재규격화군』 앞**에 놓입니다. 목표는 둘입니다.

- **독자가 이미 한 번 배운 양자장론을 이 서재의 부호로 처음부터 다시 세워, fRG 논문의 첫 쪽에 나오는 말(\(\Gamma\), 1PI, \(\beta\) 함수, 이상 차원, 관련·무관 연산자, 유령, BRST, 배경장, 유클리드 작용)을 모두 자기 손으로 계산해 본 것으로 만드는 것.**
- **뒤 두 책이 그대로 가져다 쓸 도구를 남기는 것.** `frg`는 7·8·11·12·15~17·19장을, `asymptotic-safety`는 12·15~17·18·21장을 링크합니다(6-3절). 그 책들은 이 책이 증명한 것을 다시 증명하지 않습니다.

이 책은 입자물리 현상론의 교과서가 아닙니다. 표준 모형의 과정들을 폭넓게 계산하지 않고, **이론의 구조를 드러내는 계산 몇 개를 끝까지** 합니다(8절의 꿰는 예 넷). 강입자, 부분자 분포, 제트, 맛깔 물리, 중성미자는 다루지 않습니다(1-6절).

### 1-1. 구체적인 계산으로 끝낸다

- **모든 절은 숫자나 닫힌 식이 나오는 계산으로 끝납니다.** "이 도형은 로그로 발산한다"로 끝내지 않고 \(\dfrac{1}{8\pi^2\varepsilon}\)을 얻습니다. "\(\beta\) 함수가 양수다"로 끝내지 않고 \(\beta = \dfrac{3\lambda^2}{16\pi^2}\)과, \(\lambda = 1\)에서 란다우 극까지의 거리 \(\ln(\mu/\mu_0) = 52.6\)을 적습니다.
- **같은 이론을 여러 장이 다시 씁니다.** 꿰는 예 A(실수 스칼라 \(\varphi^4\)), B(\(O(N)\) 선형 시그마 모형), C(QED), D(\(SU(N)\) 양-밀스와 페르미온)입니다(8절 머리). 새 개념을 넣을 때마다 새 모형을 만들지 않습니다.
- **측정과 만나는 숫자를 장마다 하나 이상 둡니다.** \(e^+e^- \to \mu^+\mu^-\)의 \(86.85\ \mathrm{nb}/s[\mathrm{GeV}^2]\), 톰슨 단면적 0.6652 b, 전자의 \(a_e = \alpha/2\pi = 0.0011614\)(측정 0.00115965), 윌링 이동 \(-27.1\) MHz, 뮤온 수명, \(\alpha_s\)의 흐름, \(\pi^0 \to \gamma\gamma\)의 7.75 eV, 힉스 질량 125 GeV에서 읽는 \(\lambda\). 측정값은 조건과 출처를 밝힙니다(11-0절 5).
- **독자가 배운 책의 식과 나란히 놓습니다.** 부호가 걸리는 식(전파 함수, 디랙 방정식, 대각합, 공변 미분, 이상)은 처음 나오는 자리에서 "이 책 / \((+,-,-,-)\) 관례 / 바꾸는 법" 표로 적습니다(5-1절, 상대성이론 1장 `thm-signature-translation-rules`의 꼴).
- **뒤 책의 계산을 미리 가장 작은 꼴로 해 봅니다.** 7장의 1루프 유효 퍼텐셜은 fRG 흐름 방정식의 우변과 같은 대각합이고, 12장의 운동량 껍질 흐름은 \(t = \ln k\)로 쓴 흐름 방정식의 첫 모습이며, 17장의 열핵 계산은 점근적 안전성 책이 곡률에 대해 되풀이할 계산입니다. 이런 자리에는 "다음에 쓰이는 곳" 콜아웃(3절)을 둡니다.

### 1-2. 계산 트랙: 이론 → 손 계산 → 코드

DECISIONS.md 7-5절의 약속입니다. 모든 장이 세 단계를 갖습니다.

1. **이론**: 정의, 정리, 유도.
2. **손 계산 상자**(`box calc`): 가장 작은 경우를 종이에 따라 쓸 수 있게 끝까지 계산합니다. 도형 하나, 대각합 하나, \(SU(2)\)의 색 인자, \(\varepsilon\) 전개의 첫 두 항.
3. **코드 상자**(`box code`): 먼저 손 계산의 값을 `assert`로 다시 얻고, 그 다음 손으로 못 하는 크기로 넓힙니다(질량이 있는 경우, 임의의 운동량, \(SU(3)\), 수치 적분, 흐름 방정식의 적분).

- **블랙박스를 쓰지 않습니다.** 감마 행렬은 4×4 배열로 직접 만들고 대각합은 `numpy.einsum`이나 행렬 곱으로 계산합니다. 파인만 매개변수 적분은 직접 세워 1차원 구적으로 계산합니다. 대칭 인자는 짝짓기를 세어 얻습니다. 파인만 도형을 자동으로 만드는 꾸러미(FeynCalc, FORM, `sympy.physics.hep`의 완성품)는 쓰지 않거나 검산에만 씁니다(4-2절 규칙 4).
- **실행 환경**은 브라우저의 Pyodide입니다(앞 책들과 같은 실행기. 쓸 수 있는 꾸러미는 `numpy` `scipy` `sympy` `mpmath`). 실행기의 판 번호는 이번 기획에서 다시 확인하지 않았습니다(확인 필요. 10-2절).
- **기획 때 잰 시간**(이 컨테이너, Python 3.13): SymPy 불러오기 0.37초, 감마 함수의 \(\varepsilon\) 전개 0.2~0.5초, 4×4 감마 행렬 대각합(`einsum`) 0.15초, `mpmath.quad` 1차원 적분 0.002초, SymPy 로그 적분 0.19초, `simplify` 한 번 0.3초. **운동량 공간의 2차원 이상 수치 적분(`dblquad`)은 수십 초가 걸려 브라우저 상자에 넣지 못합니다.** 고리 적분은 파인만 매개변수로 1차원까지 줄인 뒤 구적합니다.
- 코드가 다시 얻는 **기대 값**은 8절에 장마다 적었습니다. 기획 때 두 가지 방법으로 계산한 값과 그렇지 못한 값을 9절에서 가립니다.

### 1-3. 증명의 엄밀성

물리학과 대학원 교재의 수준입니다. 장론의 수학적 존재(연속 극한, 범함수 측도)는 증명하지 않고, **섭동론 안에서 할 수 있는 유도는 모두 합니다.** 유도를 세 등급으로 나눕니다.

| 등급 | 뜻 | 쓰는 법 |
|---|---|---|
| A | 완전 유도 | 본문에 펼쳐 쓰고 단계를 건너뛰지 않음. 8절에 따로 적지 않은 유도는 모두 A |
| B | 핵심 단계만 | 무엇을 가정했고 어느 단계를 줄였는지 밝힘. 줄인 단계가 있는 무료 원문을 1-5절에서 골라 적음 |
| C | 진술만 | 정리의 조건과 결론을 정확히 적고, 왜 이 책에서 증명하지 않는지와 어디에 증명이 있는지 적음 |

- **A로 하는 것**(이 책의 뼈): 뇌터 정리, 자유장의 양자화와 전파 함수, 윅 정리, 연결 도형의 지수화, \(\Gamma\)가 1PI 도형의 생성 범함수라는 것, 1루프 유효 퍼텐셜, 골드스톤 정리, LSZ 공식(스칼라), 1루프 적분 전부, \(\varphi^4\)와 QED의 1루프 재규격화, \(\beta\) 함수, 와드-다카하시 항등식, 파데예프-포포프 행렬식, BRST의 멱영성, 슬라브노프-테일러 항등식, 배경장 유효 작용의 게이지 불변성, 양-밀스 \(\beta\) 함수(배경장 방법과 열핵), 힉스 기구의 질량 공식, 마쓰바라 합, 후지카와 방법의 야코비안.
- **B로 하는 것**: 스핀-통계 정리(4장), 셸렌-레만 표현과 커트코스키 규칙(6장), 2루프 \(\varphi^4\)(10장), BPHZ와 재규격화 가능성(10장), 적외선 발산의 상쇄(14장), \(q\bar q \to gg\)의 유니타리성(15장), 쿠고-오지마의 4중항 기구와 게이지 이론의 재규격화 가능성(16장), 보통 게이지의 양-밀스 \(\beta\)(15장), 골드스톤 동등 정리(18장), 반사 양수성(19장), 비가환 이상과 이상 상쇄(21장).
- **C로 하는 것**: CPT 정리(4장), 하그 정리(6장), 와인버그의 수렴 정리(10장), 애플퀴스트-카라조네 분리 정리(12장), 오스터발더-슈라더 재구성 정리(19장), 아티야-싱어 지표 정리와 아들러-바딘 정리(21장), 콜먼-맨둘라 정리(2장의 콜아웃).
- **범함수 적분의 뜻.** \(\int\mathcal D\varphi\)는 대학원 수리 18장의 약속대로 **격자 적분의 줄임**입니다. 이 책은 그 약속 위에서 형식 조작을 하고, 조작이 발산을 숨기는 자리(같은 점의 곱, 측도의 야코비안, 대각합의 순서)를 그때마다 짚습니다.
- **근사와 모형에는 꼬리표를 붙입니다**(11-0절 3). 섭동론의 몇 차인지, 어느 정규화인지, 어느 게이지인지, 질량을 버렸는지를 식 옆에 적습니다.
- **관례에 기대는 말과 관측량을 가립니다.** \(Z\) 인자, 게이지 매개변수 \(\xi\), 재규격화 눈금 \(\mu\), 스킴에 기대는 양과 그렇지 않은 양(S-행렬 원소, 극의 위치, \(\beta\)의 첫 계수)을 가려 적습니다.
- **출처는 직접 확인한 것만 적습니다.** 유료 교재의 본문은 펼쳐 볼 수 없으므로 "스레드니키 28장의 식 (28.x)" 같은 쪽·식 번호를 본문에 쓰지 않습니다. 논문은 arXiv 초록이나 원문을 열어 본 것만 인용합니다.

### 1-4. 뼈대 교재

뼈대는 **M. Srednicki, *Quantum Field Theory* (Cambridge University Press, 2007, ISBN 978-0-521-86449-7)**입니다. 계량이 \((-,+,+,+)\)이고 \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\)라 이 서재와 같으며, 경로적분과 유효 작용을 일찍 다룹니다. **순서와 주제만 참고하고 문장, 예제, 연습문제, 그림은 새로 씁니다**(CLAUDE.md 1절).

- **확인한 범위**: 서지는 도서관 목록에서 확인했습니다. 본문은 유료라 볼 수 없었고, 저자가 arXiv에 올린 **초고**(1부 hep-th/0409035, 2부 hep-th/0409036)의 TeX 원문에서 1·2부의 장 구성과 부호 관례(모드 전개의 규격화, \(\Delta(x)\)의 정의, \(i\Pi\)가 1PI 도형의 합, \(\gamma_5\)와 \(\varepsilon^{0123} = +1\), 스피너 관계)를 확인했습니다. **3부(스핀 1)는 arXiv에 없어 장 번호와 관례를 기억에 기댔습니다(확인 필요).** 초고와 출판본이 다른 곳이 있을 수 있습니다.
- 이 책이 뼈대와 **다르게 하는 것**: (가) 자체 에너지의 부호(\(\Sigma = -\Pi_{\text{스레드니키}}\). 양자역학 19장과 맞춤), (나) \(\varepsilon^{0123} = -1\)(서재 공통), (다) 꿰는 예가 6차원 \(\varphi^3\)이 아니라 **4차원 \(\varphi^4\)**(fRG의 기본 모형이고 독자가 Peskin에서 본 모형), (라) 유효 작용과 유효 퍼텐셜을 재규격화보다 **앞**에 둠(7장), (마) 유클리드 장론과 유한 온도(19·20장), 유효 장론의 윌슨 관점(12장), 배경장 방법의 열핵 계산(17장)을 독립된 장으로 둠, (바) 2성분 스피너 표기는 2장에서만 쓰고 그 뒤로는 4성분 디랙 표기.

| 스레드니키의 장(초고 기준. 3부는 기억) | 주제 | 이 책의 장 |
|---|---|---|
| 1부 1~4 | 로런츠 불변성, 스칼라장의 정준 양자화, 스핀-통계 | 1, 2, 3 |
| 1부 5~11 | LSZ, 경로적분, 자유장·상호작용장의 \(Z[J]\), 파인만 규칙, 단면적과 붕괴율 | 5, 6 |
| 1부 12~20 | 차원 세기, 셸렌-레만, 전파 함수와 꼭짓점의 고리 보정, 재규격화 가능성, 1루프 탄성 산란 | 1(차원 세기), 6, 9, 10 |
| 1부 21~24 | 양자 작용, 연속 대칭과 전류, 이산 대칭, 비가환 대칭 | 7, 1, 2, 4 |
| 1부 25~29 | 불안정 입자, 적외선 발산, 다른 스킴, 재규격화군, 유효 장론 | 6, 14, 10, 11, 12 |
| 1부 30~32 | 자발적 대칭 깨짐과 고리 보정, 연속 대칭의 깨짐 | 7 |
| 2부 33~36 | 로런츠 군의 표현, 왼손·오른손 스피너, 스피너 지수, 스피너장의 라그랑지안 | 2 |
| 2부 37~42 | 스피너장의 정준 양자화, P·T·C, 스핀 ½의 LSZ, 페르미온 전파 함수 | 4 |
| 2부 43~53 | 페르미온 경로적분, 디랙장의 규칙, 스핀 합, 감마 행렬 기술, 유카와 이론의 고리와 \(\beta\), 범함수 행렬식 | 8 (유카와의 \(\beta\)는 11장 문제) |
| 3부 54~61 | 맥스웰 방정식, 쿨롱 게이지, 광자의 경로적분, 스피너·스칼라 전기역학 | 4, 13 |
| 3부 62~68 | QED의 고리 보정, 꼭짓점 함수, 자기 모멘트, \(\beta\) 함수, 와드 항등식 | 13, 14 |
| 3부 69~74 | 비가환 게이지 이론, 군 표현, 경로적분, 규칙, \(\beta\) 함수, BRST | 15, 16 |
| 3부 75~77 | 카이랄 게이지 이론과 이상, 전역 대칭의 이상, 페르미온 측도 | 21 |
| 3부 78 | 배경장 게이지 | 17 |
| 3부 84~89 | 게이지 대칭의 자발적 깨짐, 표준 모형 | 18 |
| (뼈대에 없음) | 윅 회전·OS 조건·통계역학과의 대응, 유한 온도, 윌슨의 운동량 껍질, 중력의 유효 장론 | 12, 19, 20 |

- 뼈대에 있지만 이 책이 다루지 않는 것: 스피너 헬리시티 방법(50·60장), 마요라나 장의 규칙(49장. 2장에서 정의만), \(N\times N\) 행렬장과 게르베-느뵈 게이지(79·80장), 윌슨 고리와 가둠(82장), 카이랄 대칭 깨짐과 강입자(83·90장), 솔리톤·순간자·\(\theta\) 진공(92~94장), 초대칭과 대통일(95~97장).

### 1-5. 보조 교재와 무료 원문

**보조 교재**(유료. 순서와 주제만 참고. 서지 가운데 "기억"이라 적은 것은 확인 필요)

| 책 | 쓰는 곳 | 확인한 범위 |
|---|---|---|
| M. E. Peskin, D. V. Schroeder, *An Introduction to Quantum Field Theory* (Addison-Wesley, 1995) | **독자가 배운 책.** 5-1절의 "옮기는 표"가 이 책의 관례를 기준으로 함. 계산의 검산 | 서지와 ISBN은 기억(확인 필요). 계량 \((+,-,-,-)\), \(D_\mu = \partial_\mu + ieA_\mu\)(전자 \(e = -\lvert e\rvert\)), \(d = 4 - \varepsilon\)은 널리 알려진 것. **\(\varepsilon^{0123}\)의 부호와 \(\gamma_5\) 대각합 식의 부호는 확인하지 못함** |
| M. D. Schwartz, *Quantum Field Theory and the Standard Model* (Cambridge University Press, ISBN 978-1-107-03473-0) | 유효 장론의 관점, 적외선 발산, 힉스 | 출판사 쪽에서 ISBN과 출간(2013년 12월)을 확인. 판권의 해는 2014로 적히는 일이 많음. 관례는 Peskin과 같다고 기억 |
| J. Zinn-Justin, *Quantum Field Theory and Critical Phenomena*, 5th ed. (Oxford University Press, 2021) | 유클리드 형식, 유효 작용, RG, BRST와 진-쥐스탱 방정식 | 도서관 목록에서 5판(2021)과 전자책 ISBN 978-0-19-257161-8을 확인. 인쇄본 ISBN은 확인 필요 |
| S. Weinberg, *The Quantum Theory of Fields*, vol. 1–2 (Cambridge University Press, 1995–96) | 깊이(위그너 분류, 유효 장론, 배경장 방법, BRST). 계량이 \((-,+,+,+)\) | 서지는 기억(확인 필요) |
| A. Zee, *Quantum Field Theory in a Nutshell*, 2nd ed. (Princeton University Press, 2010) | 직관과 검산 | 서지는 기억(확인 필요) |

**무료 원문**(2027-01-01에 arXiv의 서지를 확인한 것. 집필자는 자기 장의 것을 직접 열어 봅니다. 열리지 않으면 보고서에 적습니다)

| 글 | arXiv | 쓰는 장 | 무엇에 |
|---|---|---|---|
| M. Srednicki, *Quantum Field Theory* 초고 1·2부 | hep-th/0409035, hep-th/0409036 | 1~11 | 뼈대의 순서와 관례 확인 |
| S. Coleman(정리: B. G. Chen 외), *Notes from Sidney Coleman's Physics 253a* | 1110.5013 | 3, 5, 6 | 정준 양자화, 윅 정리, 산란의 직관 |
| H. K. Dreiner, H. E. Haber, S. P. Martin, 2성분 스피너 기술 | 0812.1594 | 2, 4, 8 | 두 계량 관례의 스피너 식 대조 |
| B. Delamotte, *A hint of renormalization* | hep-th/0212049 | 9, 10 | 재규격화의 논리를 가장 작은 예로 |
| G. P. Lepage, *What is renormalization?* | hep-ph/0506330 | 9, 12 | 자르기와 유효 이론 |
| A. Grozin, *Lectures on QED and QCD* | hep-ph/0508242 | 9, 14, 15 | 차원 정규화의 1루프 계산(재규격화 상수의 대조) |
| T. J. Hollowood, *6 Lectures on QFT, RG and SUSY* | 0909.0859 | 11, 12 | RG의 윌슨 관점 |
| J. Polchinski, *Effective field theory and the Fermi surface* | hep-th/9210046 | 12 | 유효 장론의 논리 |
| A. V. Manohar, *Effective field theories* / *Introduction to EFT* | hep-ph/9606222, 1804.05863 | 12 | 맞추기와 멱세기 |
| C. P. Burgess, *Introduction to EFT* | hep-th/0701053 | 12 | 맞추기 |
| D. B. Kaplan, *Five lectures on EFT* | nucl-th/0510023 | 12 | 관련·무관 연산자 |
| J. F. Donoghue, 중력의 유효 장론 | gr-qc/9405057, gr-qc/9512024 | 12 | 8절 "중력은 유효 장론이다" |
| C. Becchi, *Introduction to BRS symmetry* | hep-th/9607181 | 16 | BRST와 ST 항등식 |
| J. W. van Holten, *Aspects of BRST quantization* | hep-th/0201124 | 16 | BRST 코호몰로지 |
| A. Denner, S. Dittmaier, G. Weiglein, 배경장 방법의 적용 | hep-ph/9410338 | 17 | 배경장 규칙과 항등식 |
| D. V. Vassilevich, *Heat kernel expansion: user's manual* | hep-th/0306138 | 9, 17, 21 | 열핵 계수. **원문은 \(D = -(g^{\mu\nu}\nabla_\mu\nabla_\nu + E)\)**(TeX 원문에서 확인)라 \(E\)의 부호가 대학원 수리 21장(\(\Delta = -D^2 + E\))과 반대 |
| A. Djouadi, *The anatomy of electroweak symmetry breaking I* | hep-ph/0503172 | 18 | 힉스의 결합과 붕괴 |
| F. Guerra, *Euclidean field theory* | math-ph/0510087 | 19 | 유클리드 장론과 OS 조건 |
| A. Jaffe, *Reflection positivity then and now* | 1802.07880 | 19 | 반사 양수성 |
| M. Quiros, *Finite temperature field theory and phase transitions* | hep-ph/9901312 | 7, 20 | 유효 퍼텐셜과 높은 온도 전개 |
| M. Laine, A. Vuorinen, *Basics of thermal field theory* | 1701.01554 | 20 | 마쓰바라 합, 차원 축소 |
| A. Bilal, *Lectures on anomalies* | 0802.0634 | 21 | 이상 전체. **계량은 \((-,+,+,+)\)이지만 \(\varepsilon^{0123} = +1\)**(원문에서 확인)이라 이 책과 \(\varepsilon\)의 부호가 반대 |
| J. A. Harvey, *TASI lectures on anomalies* | hep-th/0509097 | 21 | 이상과 지표 |
| H. Leutwyler, 유효 라그랑지안의 기초 | hep-ph/9311274 | 12, 21 | \(\pi^0 \to \gamma\gamma\)의 맥락 |
| H. Gies, *Introduction to the functional RG and applications to gauge theories* | hep-ph/0611146 | 7, 12, 16, 17 | 뒤 책의 표기와 맞추는 데 |
| J. Berges, N. Tetradis, C. Wetterich / J. M. Pawlowski | hep-ph/0005122, hep-th/0512261 | 12, 19 | "다음에 쓰이는 곳"의 근거 |
| X. Fan 외, 전자 자기 모멘트 측정 | 2209.13084 | 14 | \(g/2 = 1.001\,159\,652\,180\,59(13)\)(초록에서 확인) |
| ATLAS·CMS, 힉스 질량 결합 측정 | 1503.07589 | 18 | \(125.09 \pm 0.21 \pm 0.11\) GeV(초록에서 확인) |

- **arXiv에 없어 확인하지 못한 원전**(이름과 해만 적고, 쪽이나 식을 인용하지 않습니다): 콜먼-와인버그(1973), 't Hooft-Veltman의 차원 정규화(1972)와 중력의 1루프 발산(1974), Abbott의 배경장 방법(1981·1982), 후지카와(1979), 아들러와 벨-재키브(1969), 파데예프-포포프(1967), BRS(1975·76)와 튜틴(1975).
- **호스트가 막혀 열지 못한 것**: D. Tong의 강의록(케임브리지), 스레드니키의 홈페이지(출판본과 같은 초고 PDF). 집필 환경에서 열리면 보조로 쓰고, 열리지 않으면 쓰지 않습니다. 막힌 호스트를 돌아가지 않습니다.
- 상수와 측정값은 5-2절에 모았습니다. CODATA와 PDG의 값은 이번 기획에서 원문을 열지 못한 것이 많습니다(확인 필요).

### 1-6. 이 책이 넘기는 주제

| 주제 | 넘기는 곳 | 이 책에서 하는 만큼 |
|---|---|---|
| 굽은 시공간 위의 장, 에너지-운동량 텐서의 힐베르트 정의 | `relativity` 7장, `asymptotic-safety` | 1장에서 콜아웃으로 예고만(상대성이론 3장 이후를 전제할 수 없음) |
| 중력의 양자화, 아인슈타인-힐베르트 작용의 1루프 발산 | `asymptotic-safety` 4장 | 12장 8절에서 차원 분석과 진술 |
| 중력의 배경장 방법, 미분동형 BRST | `asymptotic-safety` 2·7장 | 16·17장에서 게이지 이론으로 세우고 콜아웃으로 예고 |
| 호킹 복사, 굽은 공간의 대각합 이상 | `black-holes`, `asymptotic-safety` | 20장의 운루 온도(린들러), 21장의 평평한 공간 대각합 이상 |
| 통계역학, 임계 현상, 임계 지수 | `frg` 1부 | 19장의 사전과 11장의 윌슨-피셔 고정점 한 번 |
| 정확한 RG 방정식(폴친스키, 베터리히) | `frg` 2부 | 12장의 운동량 껍질 1루프 흐름, 19장의 \(\Delta S_k\) 한 문단 |
| 비섭동 현상(가둠, 카이랄 대칭 깨짐, 순간자, 격자) | 이 서재에 아직 없음 | 이름과 콜아웃 |
| 표준 모형 현상론, 강입자, 중성미자 질량 | 이 서재에 아직 없음 | 18장의 구조 개요 |
| 초대칭, 대통일, 끈 | 다루지 않음 | — |
| 스피너 헬리시티와 온셸 방법 | 다루지 않음 | — |
| 엄밀한 구성적 장론 | 다루지 않음 | 19장의 OS 조건 진술 |

## 2. 목차

5부 21장입니다. **장 번호, slug, 제목은 가목차 그대로**입니다(앞 책 73곳의 예고와 뒤 책의 `plan`이 장 번호와 제목으로 이 책을 가리킵니다). 절 목록은 8절에 있습니다.

| 부 | 장 | 제목 | 절 | 꿰는 예 | 유도 중심 | 묶음 |
|---|---|---|---|---|---|---|
| 1 고전장론과 자유장 | 01 | 장의 고전역학 | 8 | A, B | | 0 (기준) |
| | 02 | 로런츠 군의 표현과 장 | 9 | | 예 | 1 |
| | 03 | 스칼라장의 정준 양자화 | 8 | A | | 1 |
| | 04 | 디랙장과 벡터장의 양자화 | 9 | C | 예 | 2 |
| 2 경로적분과 섭동론 | 05 | 장의 경로적분 | 8 | A | | 1 |
| | 06 | 상호작용과 파인만 도형 | 9 | A | | 2 |
| | 07 | 유효 작용과 1PI | 9 | A, B | 예 | 2 |
| | 08 | 페르미온 경로적분 | 8 | C(유카와) | 예 | 3 |
| 3 재규격화 | 09 | 발산과 정규화 | 8 | A | | 1 |
| | 10 | 재규격화 | 8 | A | 예 | 2 |
| | 11 | 재규격화군 | 8 | A, B | | 3 |
| | 12 | 유효 장론과 윌슨의 관점 | 8 | A | | 3 |
| 4 게이지 이론 | 13 | 양자 전기역학 | 9 | C | | 3 |
| | 14 | QED의 1루프 | 9 | C | 예 | 4 |
| | 15 | 비가환 게이지 이론 | 9 | D | 예 | 4 |
| | 16 | BRST와 슬라브노프-테일러 항등식 | 8 | D | 예 | 5 |
| | 17 | 배경장 방법 | 8 | D | 예 | 5 |
| | 18 | 힉스 기구 | 8 | B, D | | 5 |
| 5 유클리드 장론으로 | 19 | 유클리드 장론 | 8 | A | | 4 |
| | 20 | 유한 온도 장론 맛보기 | 8 | A, B | | 4 |
| | 21 | 이상 | 9 | C, D | 예 | 5 |

- **난이도**는 모든 장이 L4입니다. L5 장은 없습니다.
- **"유도 중심"**인 열 장(02, 04, 07, 08, 10, 14, 15, 16, 17, 21)은 검토를 한 단계 올립니다(10-1절).
- **묶음**은 함께 쓰는 장의 모임입니다(10-3절). 1장 뒤로 다섯 묶음입니다.

**가목차에서 바꾼 것과 구멍을 메운 곳**

가목차는 장마다 한 줄의 주제만 있었습니다. 장 수와 순서는 그대로 두고 절을 정하면서 다음을 더했습니다.

| 주제 | 가목차 | 이 가이드 |
|---|---|---|
| 자연 단위와 결합 상수의 차원 세기 | 12장에만 | **1장 3절**에서 세우고 9·10·12장이 씀 |
| 자발적 대칭 깨짐의 고전 그림, \(O(N)\) 모형 | 없음 | 1장 8절(꿰는 예 B의 출발) |
| C, P, T | 없음 | 2장 8절(고전 장), 4장 5절(연산자와 CPT 정리 진술) |
| 스핀-통계 정리 | 4장에 이름 | 4장 3절(B 수준 증명) |
| 진공 에너지와 카시미르 효과 | 없음 | 3장 4절 |
| 원천이 있는 자유장(유카와 퍼텐셜, 방출 확률) | 없음 | 3장 8절. 5장의 \(Z_0[J]\)와 같은 답 |
| 자발 방출과 결맞음 상태 | 없음 | 4장 9절(양자역학 12장의 예고를 받음) |
| 슈윙거-다이슨 방정식 | 없음 | 5장 7절 |
| 셸렌-레만 표현, 광학 정리, 불안정 입자 | 없음 | 6장 3·8·9절 |
| 유카와 퍼텐셜과 비상대론 극한 | 없음 | 6장 7절 |
| 골드스톤 정리 | 7장에 이름 | 7장 8절(유효 작용으로 증명) |
| 대칭과 유효 작용(와드 항등식의 일반 꼴) | 없음 | 7장 9절 |
| **운동량 공간 적분 공식**(파인만 매개변수, 윅 회전, \(d\)차원 적분 표, 텐서 적분) | 없음 | **9장 2·3·6절**. 뒤 장은 이 표를 링크 |
| 열핵·고유 시간 정규화 | 21장에만 | 9장 8절에서 정규화의 하나로 소개(대학원 수리 21장 링크) |
| **2루프** | 없음 | **10장 6절**: 해넘이 도형과 \(Z_\varphi\)는 계산, 2루프 \(\beta\)는 진술 |
| 1루프 산란 진폭의 에너지 의존 | 없음 | 10장 5절 |
| BPHZ, 재규격화 가능성의 분류 | 없음 | 10장 7절(B·C) |
| \(\overline{\mathrm{MS}}\)의 콜먼-와인버그 퍼텐셜 | 7장 | 7장 6절은 자르기로, 10장 8절이 \(\overline{\mathrm{MS}}\)로 다시 |
| 윌슨-피셔 고정점, \(O(N)\)의 \(\beta\) | 없음 | 11장 4·5절 |
| **복합 연산자**의 재규격화와 이상 차원 | 없음 | **11장 6절**. 연산자의 눈금 차원은 12장 3절 |
| RG로 개선한 유효 퍼텐셜 | 없음 | 11장 7절 |
| 윌슨의 운동량 껍질 RG | 12장에 이름 | 12장 1·2절(1루프 흐름 방정식까지) |
| 맞추기, 페르미 이론, 자연스러움 | 없음 | 12장 4·5·7절 |
| 중력의 유효 장론 | "복선" | 12장 8절(차원 분석과 진술. 곡률은 쓰지 않음) |
| **스칼라 QED** | 없음 | **13장 9절**(규칙과 트리), 14장 9절(\(\beta\)), 18장 1절(아벨 힉스) |
| **적외선 발산** | 없음 | **14장 7절**(무른 광자와 상쇄, B 수준) |
| 램 이동의 구조 | 없음 | 14장 8절(양자역학 8·10장의 예고를 받음) |
| 유령과 유니타리성 | 없음 | 15장 7절 |
| 보통 게이지의 \(\beta\) 함수 | 15장? | 15장 8·9절은 구조와 결과, **완전한 계산은 17장**(배경장 방법과 열핵) |
| 반괄호와 BV 형식 | 없음 | 16장 7절(맛보기) |
| 조절 함수가 BRST를 깨는 법 | "준비" | 16장 8절(아벨 이론에서 손으로) |
| \(R_\xi\) 게이지, 골드스톤 동등 정리, 진공 안정성 | 없음 | 18장 2·7·8절 |
| 유클리드 페르미온과 유클리드 게이지 이론 | 없음 | 19장 4·5절 |
| 유효 평균 작용으로 가는 한 걸음 | 없음 | 19장 8절(개념만) |
| 유한 온도 유효 퍼텐셜과 대칭 회복, 차원 축소, 운루 온도 | 없음 | 20장 6·7·8절 |
| 란다우 준위로 보는 이상, 삼각형 도형, 지표 정리, 이상 상쇄, \(\pi^0 \to \gamma\gamma\) | "카이랄 이상" | 21장 2·3·6·7·8절 |

- **이 책 밖으로 둔 것**: 2루프 이상의 실제 계산(해넘이 도형의 극 말고는 진술), 스피너 헬리시티, 강입자와 부분자, 격자 게이지 이론, 순간자와 \(\theta\) 진공, 굽은 시공간의 장(1-6절).
- 부의 제목과 설명은 가목차 그대로입니다.

## 3. 장 한 편의 구성

| 부분 | 내용 | 분량 기준 |
|---|---|---|
| 머리 | 리드 문단(3문장), 학습 목표, 선수 지식(앞 책의 장과 이 책의 장을 링크로) | 학습 목표 3~5개 |
| 절 n.1 … n.k | 동기 → 정의 → 정리와 유도 → 예제 → 손 계산 → 코드 → (그림, 콜아웃) | 장당 절 8~9개 |
| 핵심 정리 | 장 전체의 요점. 다른 장과 뒤 책이 가장 많이 가져다 쓸 식을 포함 | 5~8개 |
| 확인 퀴즈 | 개념 확인용 객관식 문항과 해설. 해설에 흔한 실수를 적음 | 4~6문항 |
| 연습문제 | 난이도 ★1~3, 풀이는 접어 둠 | 8~12문제 |

- **분량**: 장 하나의 HTML이 그림과 코드를 포함해 **130~150KB**이고 **상한은 170KB**입니다. 한국어는 UTF-8에서 글자당 3바이트라 KB가 커 보입니다.
  - 기준: 정의·정리·예제 상자 15~30개, 손 계산 상자 2~3개, 코드 상자 2~3개, 번호 식 35~80개, 그림 3~6개.
  - **절 하나가 25KB를 넘지 않게** 합니다(보통 12~18KB. 손 계산과 코드가 함께 든 절은 32KB까지). 넘을 것 같으면 절을 나누는 안을 보고서에 적습니다. 예제 상자가 없는 절은 만들지 않습니다. 연습문제는 약 20KB입니다.
  - 절이 9개인 장(2·4·6·7·13·14·15·21장)은 절마다 분량을 줄여 상한을 지킵니다. 넘치면 8절의 "경계"에 적은 순서로 덜어 문제나 콜아웃으로 보냅니다.
- **동기 문단은 절마다 하나이고 5~6문장입니다. "어디에서 이것이 필요해지는가"로 시작합니다.** 식은 되도록 넣지 않습니다. 셋 중 하나로 시작합니다.
  - 측정이나 장치: "전자의 자기 모멘트는 디랙 방정식의 값보다 0.116% 크다."
  - 앞 도구의 한계: "\(\varphi^4\) 이론의 4점 함수를 1루프까지 계산하면 적분이 로그로 발산한다."
  - 뒤 책의 계산: "『함수적 재규격화군』의 흐름 방정식은 \(\Gamma_k^{(2)}\)의 역을 대각합하는 식이다. 그 \(\Gamma^{(2)}\)가 무엇인지가 이 절의 주제다."
- **유도는 중간 단계를 건너뛰지 않습니다.** "쉽게 보일 수 있다"로 넘기지 않습니다. **부호와 인수**(\(i\), \(-i\), \(\tfrac12\), 대칭 인자, \((2\pi)^4\), \(-1\)(페르미온 고리), 계량에서 오는 부호)가 어디서 오는지 적습니다. 부분 적분을 하면 버린 경계 항을 적습니다. 윅 회전을 하면 극의 위치와 회전 방향을 적습니다.
- **도형 계산은 언제나 같은 순서**로 씁니다: (1) 도형과 운동량 배정(그림), (2) 규칙으로 쓴 식(대칭 인자와 부호 포함), (3) 파인만 매개변수, (4) 운동량 이동과 윅 회전, (5) \(d\)차원 적분(9장의 표 링크), (6) \(\varepsilon\) 전개, (7) 극과 유한 부분.
- 장의 중심 유도는 본문에 펼쳐 쓰고, 곁가지 증명만 `details.proof`로 접습니다.
  - 펼친다: 장의 목표 정리와, 유도 단계가 뒤에서 다시 쓰이는 것. 상자 밖에 `<p><b>증명.</b> …</p>` 또는 `<p><b>유도.</b> …</p>`로 쓰고 단계에 (1)(2)(3)을 붙이며, 증명은 `∎`로 맺습니다. 가정을 쓰는 단계에 "이제 측도가 변환에서 불변이라는 가정을 쓴다"처럼 표시합니다.
  - 접는다: 결론만 다시 쓰이는 확인(감마 행렬 항등식의 증명, 적분 공식의 유도 가운데 9장에 이미 있는 것). `details.proof` 안에서는 `∎`를 쓰지 않습니다(CSS가 붙입니다).
  - **뒤에서 참조하는 번호 식은 접은 `details` 안이나 콜아웃 안에 두지 않습니다.**
- 뒤 절에서 정의할 말을 앞에서 써야 하면 "(n.k절)"을 붙이거나 그 자리에서 짧게 풀어 씁니다.
- **연습문제의 구성**: 8~12문제 가운데
  - 손으로 끝까지 계산하는 문제 3개 이상(도형 하나의 인자, 대각합, 색 인자, 적분의 극을 장마다 하나)
  - `[코드]`로 시작하는 문제 1~2개. 본문의 코드 상자를 고치거나 넓히는 문제입니다. 풀이에는 고친 코드와 출력을 `pre`로 넣습니다.
  - 뒤 책이나 뒤 장으로 이어지는 문제 1개 이상. 문제 끝에 "(→ 『함수적 재규격화군』 11장)"처럼 적습니다.
  - **부호를 옮기는 문제 1개**(1~4·6·8·13·15·19·21장): \((+,-,-,-)\) 관례로 쓴 식(Peskin의 꼴)을 이 책의 관례로, 또는 민코프스키 식을 유클리드 식으로 옮기는 문제입니다.
  - 풀이도 답만 쓰지 않고 중요한 중간 단계를 씁니다.
- **링크**
  - 이 책의 다른 장: 그 장이 이미 쓰였으면 `<a href="ch09.html#eq-bubble-integral-pole">9장 식 (9.21)</a>`처럼 렌더링된 번호를 확인해 씁니다. 아직 쓰이지 않은 장이면 번호 없이 `<a href="ch11.html#eq-phi4-beta-function">11장의 \(\varphi^4\) \(\beta\) 함수</a>`처럼 8절의 계획 `id`로 씁니다.
  - 앞 책: 0절의 꼴로, 번호 없이 이름으로 씁니다. 선수 지식 줄에서 줄임말을 한 번 풀고, 그 뒤로는 "대학원 수리 18장의 유효 작용"처럼 **책, 장, 대상 이름까지 모두** 링크 글로 씁니다.
  - **상대성이론은 1·2장만** 링크합니다. 3장 이후는 링크하지 않고 "『상대성이론』 7장에서 다룬다"처럼 글로만 적습니다.
- **핵심 정리 뒤에 "다음에 쓰이는 곳"을 둡니다.** `callout deep`에 `data-later="책-id"`를 달고, 이 장의 무엇을 그 책의 몇 장이 쓰는지 2~4문장으로 적습니다. 책마다 하나, 장당 최대 3개입니다. 대상은 6-3절 표입니다(`frg`, `asymptotic-safety`, `black-holes`). 예고하는 물리 주장(부호, 계수)도 본문처럼 확인하고 씁니다.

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

- **공준 상자(`box post`)는 이 책에서 쓰지 않습니다.** 양자역학의 공준(상태, 관측량, 시간 변화)은 양자역학 1장이 세웠고, 특수상대론의 공준은 전자기학 11장이 세웠습니다. 장론은 그 위에 "자유도가 장이다"를 더할 뿐이라 새 공준을 세우지 않습니다. 경로적분의 정의(`def-field-path-integral`)와 게이지 원리는 **정의 상자**로 씁니다.
- 머신러닝 콜아웃(`callout ml`)과 실험 부품(`data-sim`)은 쓰지 않습니다(실험은 7절의 후보로만 둡니다). 장 파일에 `<style>`을 두지 않습니다.

### 4-2. 손 계산 상자와 코드 상자

**손 계산 상자**

```html
<div class="box calc" id="calc-bubble-integral-pole"><div class="box-h">거품 적분: 극과 유한 부분</div>
  <p>무엇을 계산하는지 한 문단. 어느 정의·정리를 쓰는지 참조로 가리킨다.</p>
  <p><b>계산.</b> (1) <i>소제목.</i> … (2) <i>소제목.</i> … 단계를 건너뛰지 않고 끝까지.</p>
  <p class="calc-result"><b>결과.</b> 코드 상자가 맞춰 볼 값을 모두 한 문단에. 숫자, 표, 닫힌 식.</p>
  <p><b>확인.</b> 극한·대칭·차원 같은 독립된 점검 하나.</p>
</div>
```

- 제목은 "대상: 항목들" 꼴입니다. 엔진이 "손 계산 9.1"을 앞에 붙입니다.
- **가장 작은 경우**를 고릅니다. 독자가 종이에 따라 쓸 수 있는 크기(한 화면 반 이내)이고 깔끔하게 떨어지는 값을 고릅니다: 질량 0, 바깥 운동량 0, \(SU(2)\), \(z\)축 운동량 \((E, 0, 0, p) = (5, 0, 0, 4)\)와 \(m = 3\), \(\theta = \pi/2\), \(\lambda = 1\).
- `p.calc-result`는 상자마다 하나입니다. 코드 상자의 `assert`가 확인하는 값이 여기에 모두 있어야 합니다.
- 예제(`box ex`)와의 차이: 손 계산은 **코드로 다시 계산할 값을 손으로 먼저 얻는 것**입니다. 코드 상자와 짝이 없는 계산은 예제로 씁니다.

**코드 상자**

```html
<div class="box code" id="code-bubble-three-regulators" data-run="python" data-packages="sympy mpmath" data-check="calc-bubble-integral-pole">
  <div class="box-h">거품 적분을 세 가지 정규화로 계산</div>
  <p>이 코드가 하는 일 한 문단. 손 계산의 어느 값을 다시 얻는지, 그 다음 무엇으로 넓히는지.</p>
  <pre><code class="language-python">import sympy as sp

# 1) 손 계산 9.1: d = 4 - eps에서 극의 계수
...
assert sp.simplify(pole - 1/(8*sp.pi**2)) == 0

# 2) 넓히기: 운동량 자르기의 로그 계수
...</code></pre>
  <pre class="code-out"><code>…</code></pre>
  <p class="code-note">출력의 줄마다 뜻과 손 계산과의 대응.</p>
</div>
```

| 속성 | 값 | 뜻 |
|---|---|---|
| `data-run` | `"python"` | 브라우저 실행기에서 도는 코드. 실행 버튼이 붙고, 결과를 `pre.code-out`과 글자 그대로 비교함(끝의 빈 줄은 무시). `pre.code-out`에는 표준 출력만 적음. **이 책은 `"local"`을 쓰지 않음** |
| `data-packages` | `"numpy sympy"`처럼 띄어 쓴 목록 | 코드가 `import`하는 꾸러미. 표준 라이브러리만 쓰면 속성을 뺌. 쓸 수 있는 것은 `numpy` `scipy` `sympy` `mpmath` 넷뿐. `scipy`는 받는 양이 가장 크므로 NumPy나 mpmath로 충분하면 쓰지 않음 |
| `data-check` | `"calc-…"` | 이 코드가 다시 계산하는 손 계산 상자의 `id`. 손 계산 대신 본문의 식을 확인하면 그 식의 `id`(`eq-…`). 여럿이면 띄어 쓴 목록 |

**코드 규칙**

1. **상자 하나가 혼자 돕니다.** 필요한 `import`와 함수 정의(감마 행렬 만들기 포함)를 그 상자 안에 모두 둡니다.
2. **첫 부분은 손 계산을 다시 합니다.** `data-check`가 가리키는 값을 계산하고 `assert`로 확인합니다. 부동소수점 비교는 허용 오차를 씁니다.
3. **그 다음에 넓힙니다.** 구획은 `# 1) 손 계산 n.k` → `# 2) …` → `# 3) 넓히기` → `# 검산: …`입니다.
4. **처음부터 짭니다.** 계산의 핵심을 라이브러리 함수 하나에 맡기지 않습니다.
   - 써도 되는 것: 선형대수 기본기(`numpy.linalg.solve`, `inv`, `eigh`, `det`, `numpy.einsum`, `numpy.kron`), 기호 미적분(`sympy.diff`, `integrate`, `series`, `gamma`, `simplify`), 수치 적분과 상미분방정식(`scipy.integrate.quad`, `solve_ivp`, `mpmath.quad`, `mpmath.nsum`), 근 찾기, 특수 함수의 값(`scipy.special.kv`, `mpmath.besselk`, `zeta`).
   - **직접 짜야 하는 것: 그 장의 주제 자체.** 감마 행렬과 대각합(2·4·8·13·14·21장), 윅 짝짓기와 대칭 인자(5·6장), 파인만 매개변수 적분과 \(\varepsilon\) 전개의 조립(9·10·14장), \(\beta\) 함수의 흐름 적분(11·12장. 룽게-쿠타를 한 번은 직접 짬), 구조 상수와 색 인자(15장), 그라스만 대수(8·16장), 요동 연산자와 열핵 계수의 조립(17·21장), 질량 행렬의 대각화(18장), 마쓰바라 합(20장).
   - 라이브러리의 완성품(`sympy.physics.hep.gamma_matrices`, `sympy.physics.quantum`, `sympy.liealgebras`, `scipy.constants`)은 **검산에만** 쓰고, 주석을 "검산: …"으로 시작합니다. 물리 상수는 5-2절의 값을 코드에 숫자로 적습니다.
5. **출력은 정해져 있어야 합니다.** 난수를 쓰면 씨앗을 고정합니다(`np.random.default_rng(0)`). 실수는 자릿수를 정해 찍습니다. 출력은 20줄 이내입니다. **마지막 자리가 반올림 경계에 걸리지 않게** 자릿수를 정합니다. 기호 식의 꼴은 SymPy 판에 기대므로 되도록 0인지 아닌지나 숫자로 찍습니다. **복소수는 실수부와 허수부를 따로 찍고 `-0.0000`이 찍히지 않게 `+ 0.0`을 더하거나 `abs`가 작으면 0으로 둡니다.**
6. **길이는 60줄 이내(빈 줄은 세지 않음), 한 줄은 72자 이내**입니다.
7. 그림을 그리지 않습니다(`matplotlib` 금지). 파일과 네트워크를 쓰지 않습니다. `input()`을 쓰지 않습니다.
8. `data-run="python"`인 코드는 로컬에서 **3초 이내**에 끝나야 합니다. 브라우저에서는 몇 배 느립니다. 기획 때 잰 시간은 1-2절에 있습니다. **느린 것**: 2차원 이상의 수치 적분, 감마 함수와 초기하 함수가 섞인 식의 `simplify`, 기호 매개변수가 든 로그의 `integrate`(기획 때 `PolynomialDivisionFailed`가 난 적이 있어 수치 구적으로 바꿈), 8×8 이상의 기호 행렬식. 안전한 길은 (가) 파인만 매개변수로 1차원까지 줄여 `mpmath.quad`, (나) `series`는 \(\varepsilon\)의 차수를 필요한 만큼만, (다) 기호 대신 숫자 점에서 비교입니다.
9. 주석과 문서 문자열은 한국어로 씁니다. 변수 이름은 본문의 기호를 따르되 겹치지 않게 합니다(`lam`(결합 상수), `Lam`(자르기), `eps`, `mu`, `gam[mu]`, `g5`, `eta`, `sl(p)`(슬래시)). `lambda`는 예약어입니다.
10. **단위와 관례를 첫 주석에 밝힙니다.** `# 계량 (-,+,+,+), {gam^mu, gam^nu} = -2 eta^{mu nu}, hbar = c = 1`. 유클리드 코드는 `# 유클리드`로 시작합니다.
11. **실제로 돌려 본 코드만 넣습니다.** 상자에 넣는 그대로 파일로 저장해 돌리고, 기대 출력은 나온 것을 그대로 붙입니다.
12. `pre` 안의 `<`, `>`, `&`는 `&lt;`, `&gt;`, `&amp;`로 씁니다.
13. 넓힌 결과에 닫힌 식이나 정확한 값이 있으면 코드 안에서 `# 검산:` `assert`로 견줍니다.
14. **지수의 자리와 행렬의 지수 순서를 주석에 적습니다.** `gam[mu]`가 \(\gamma^\mu\)(위 지수)인지, `p_up`과 `p_dn` 가운데 무엇을 넣는지 적습니다(상대성이론 1장의 약속: 이름 끝에 `_up`, `_dn`. \(\mu, \nu, \rho, \sigma\)는 `einsum`에서 m, n, r, s).
15. **감마 행렬을 만드는 함수는 책 전체에서 같은 꼴**로 씁니다(기준은 이 책에서 감마 행렬을 처음 쓰는 2장이고, 2장이 쓰이기 전에는 11-0절의 꼴). 만든 직후 \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\)를 `assert`합니다.

**몇 개를 두나**

- 모든 장에 손 계산 상자와 코드 상자가 **두 쌍 이상** 있습니다(8절). 코드 상자는 장당 최대 3개이고, 코드 상자의 수는 손 계산 상자의 수를 넘지 않습니다.
- 모든 코드 상자에는 `data-check`가 있습니다.
- 손 계산 상자는 그것이 쓰는 이론 바로 뒤에, 코드 상자는 짝인 손 계산 상자 바로 뒤에(같은 절 안에) 둡니다.
- 장별 계획은 8절에 있습니다. `id`는 그대로 씁니다. 8절의 **기대 값**은 기획 때 계산한 것이고, "확인 필요"라고 적은 것은 기억한 값이거나 손으로만 얻은 값입니다(9절). 집필자의 값과 다르면 본문을 맞추지 말고 보고서에 적습니다.

### 4-3. 상자와 콜아웃의 쓰임

- `box def`: 새 대상이나 새 용어의 정의, 모형(라그랑지안과 가정을 적음), **파인만 규칙의 묶음**(이론 하나의 규칙 전체를 정의 상자 하나에 표로).
- `box thm`: 정리, 이름이 있는 공식, 항등식. **정리 상자는 혼자 읽히게 씁니다.** 가정(몇 루프인지, 어느 게이지·스킴인지)은 진술에 모두 넣습니다.
- `box ex`: 예제. **상자 제목에는 다루는 대상만 씁니다.**
- `box math`: 앞 책의 정리를 조건까지 한두 줄로 다시 적고 링크할 때 씁니다. 장당 1~3개이고(2·5·7·8·19·21장은 앞 책에 많이 기대므로 4개까지), 진술 2~5문장, 식은 하나까지, 앞 책 링크, 끝에 이 책에서 쓰는 뜻이나 부호 차이(유클리드 ↔ 민코프스키)를 적습니다. 증명은 쓰지 않습니다.
- `callout tip`: 직관이나 기억하는 법.
- `callout warn`: 흔한 실수와 **교재마다 다른 관례**. 5-1절 표의 "다른 글"에 적힌 항목을 처음 쓰는 장은 이것으로 차이를 밝힙니다.
- `callout deep`: 범위 밖 주제, 엄밀성을 줄인 곳(B·C 수준), 뒤 책으로 넘기는 주제. 넘기는 주제에는 `data-later="책-id"`를 답니다.
- **콜아웃에는 `id`를 달지 않고, 번호 식도 넣지 않습니다.**
- 상자 제목에는 영어를 넣지 않습니다. 영어는 용어가 본문에 처음 나오는 자리에서 병기합니다. 제목에 수식이 섞이면 제목 전체를 `<span>`으로 감쌉니다.

### 4-4. `id`와 참조

- **`id` 규칙**: 내용을 따서 영어 소문자와 하이픈으로 짓습니다. 접두어는 `def-`, `thm-`, `ex-`, `math-`, `calc-`, `code-`, `eq-`, `prob-`입니다.
  - 8절에 장마다 **미리 정한 `id`**가 있습니다. 다른 장과 다른 책이 링크를 걸 약속이므로 **이름을 바꾸지 않고 모두 만듭니다.** 다른 종류(예: 정리 대신 식)가 더 맞으면 보고서에 적습니다.
  - 8절에 없는 `id`는 자유롭게 더합니다. 다만 **책 전체에서 겹치지 않게** 장의 주제를 넣어 짓습니다. **앞 책에 이미 있는 이름과 같은 이름은 짓지 않습니다.** 겹치기 쉬운 이름이 대학원 수리 5·9·18~21장, 양자역학 16~20장, 전자기학 12·13·16장에 많습니다(`def-generating-functionals`, `def-effective-action`, `thm-wick-gaussian`, `eq-self-energy-qm`, `eq-dirac-equation`, `eq-gamma-five`, `eq-gauge-covariant-derivative`, `def-field-strength`, `thm-fermion-wick`, `eq-brst-toy`, `thm-noether-translation`, `def-creation-annihilation`, `eq-feynman-propagator`, `eq-matsubara-frequencies` 등). 8절의 계획 `id`는 기획 때 앞 책 다섯 권의 `id` 전체와 견주어 겹치지 않게 지었습니다(9절).
- 식의 참조는 번호 `(3.5)`만 채워지므로 **앞에 "식"을 씁니다.**
- 상자와 문제의 참조는 종류 이름까지 채워지므로(`정리 3.1`, `손 계산 3.2`) **앞에 종류 이름을 쓰지 않습니다.**
- 참조 뒤의 조사는 채워질 번호의 끝소리에 맞춥니다(`(3.5)를`, `(3.11)을`). 장을 다 쓴 뒤 다시 확인합니다.
- `.formula` 하나에는 `\[ … \]` 블록 하나만 넣습니다. 여러 줄 식은 `aligned`로 한 블록에 넣습니다.
- 손 계산·코드·예제·정리 번호는 손으로 쓰지 않고 `a.ref`로 겁니다. 예외는 그림 번호와 코드 주석 안의 번호입니다.

### 4-5. 그림

- 그림 속 SVG는 테마 클래스(`t`, `t-dim`, `s-line`, `s-acc`, `s-acc2`, `f-surface`, `f-acc-soft` 등)를 써서 다크 모드에서도 보이게 합니다. **SVG `id`**는 `f{장}{그림}-이름` 꼴입니다(예: `f0603-arrow`).
- 크기: 그래프 한 장은 `viewBox` 너비 약 480, 두 장 나란히는 `div.fig-row` 안에 380×(215~290) 두 개, 작은 그림은 `div.fig-narrow` 안에 약 420×310입니다. 그림 하나만 놓을 때는 svg에 `style`로 최대 폭(640px 안팎)과 가운데 맞춤을 줍니다.
- **파인만 도형의 약속**(같은 묶음의 5장과 9장이 서로 보지 않고 그리므로 이 약속을 그대로 씁니다. 실제로 그린 꼴은 끝난 뒤 11-0절에 더합니다):
  - 시간은 **왼쪽에서 오른쪽**으로 흐릅니다. 들어오는 입자는 왼쪽, 나가는 입자는 오른쪽입니다.
  - 스칼라는 `s-line` 실선(굵기 2), 페르미온은 `s-acc` 실선에 전하(입자 수)가 흐르는 방향의 화살촉, 광자와 글루온은 `s-acc2` 물결선과 고리선(`path`로 계산해 그림. 물결의 반 파장 수는 정수), 유령은 `s-line` 점선에 화살촉, 배경장은 끝에 ⊗ 표시를 단 물결선입니다.
  - 운동량은 선 옆에 작은 화살표와 글자로 따로 표시합니다(입자 수의 화살촉과 운동량의 방향을 섞지 않습니다). 꼭짓점은 `f-acc` 작은 원, 반대항 꼭짓점은 ×표, 1PI 덩어리는 빗금 친 원, 연결된 덩어리는 회색 원입니다.
  - 한 그림에 도형이 여럿이면 사이에 "+"와 대칭 인자를 글자로 적습니다.
- **곡선은 실제 식으로 계산해 그립니다.** 유효 퍼텐셜, 흐르는 결합 상수, RG 흐름의 화살표, 스펙트럼 밀도, 단면적의 각 분포, 윤곽과 극의 위치를 눈대중으로 그리지 않습니다. 좌표는 스크립트로 계산해 0.1px 단위로 넣고, 곡선은 `<clipPath>`로 자릅니다.
- **복소 평면의 그림**(\(k^0\) 평면의 극과 윤곽, 윅 회전)은 실수축이 가로, 극은 ×표, 윤곽은 `s-acc` 화살표, 가지 자름은 굵은 톱니선입니다. \(i\varepsilon\)이 극을 어느 쪽으로 옮기는지 화살표로 표시합니다.
- SVG 글자의 위·아래 첨자는 `tspan`으로 쓰고, 유니코드 첨자 글자(₁₂₃)와 기본 다국어 평면 밖의 수학 글자는 쓰지 않습니다. 프라임(′)은 `font-family:var(--font)`인 `tspan`으로 씁니다.
- SVG 글자는 실제 글꼴에서 더 넓어지므로 오른쪽 여백을 10px 이상 둡니다. **SVG 안의 선과 글자는 viewBox 밖으로 나가지 않게 합니다.**
- 캡션에서 색 이름을 쓰지 않고 그림 안 글자 표시로 가리킵니다. `aria-label`의 수치는 그림 속 글자, 캡션과 맞춥니다.
- **식의 너비**: 휴대폰(375px)에서 상자 안은 약 256px, 상자 속 접은 증명·풀이 안은 약 225px입니다. 식 두 개를 `\qquad`나 `\quad`로 한 줄에 잇지 않습니다. 긴 등식은 `aligned`로 줄을 나눕니다. **고리 적분의 식(분모 둘에 분자의 대각합), 3-글루온 꼭짓점, 4×4 행렬, 스핀 합이 든 진폭 제곱은 상자 안에서 넘치기 쉽습니다.** 항마다 줄을 나누거나 상자 밖 본문에 둡니다.
- 표는 `div.table-wrap > table`로 감쌉니다. 파인만 규칙의 표는 "그림(작은 SVG) / 인자" 두 칸입니다.
- 이 책에 자주 나오는 그림: 사슬에서 장으로, 퍼텐셜(멕시코 모자의 단면), \(k^0\) 평면의 극과 윤곽, 빛원뿔과 교환자의 받침, 파인만 도형(트리, 올챙이, 거품, 해넘이, 삼각형), 연결·1PI 도형의 분해, 유효 퍼텐셜의 곡선, RG 흐름(결합 상수 평면의 화살표와 고정점), 흐르는 \(\alpha\)와 \(\alpha_s\), 게이지 궤도와 게이지 고정 면, 운동량 껍질, 유클리드 시간의 원통, 란다우 준위의 스펙트럼 흐름.

## 5. 표기와 용어

DECISIONS.md 7-4절의 공통 관례와 앞 책 다섯 권의 표기를 그대로 잇습니다. **이 절의 부호는 이 책 전체, 그리고 `frg`와 `asymptotic-safety`가 함께 씁니다.** 다른 부호를 얻으면 본문을 고치지 말고 멈추어 보고합니다(10-3절).

### 5-1. 부호 관례 한눈에

"점검 값"은 그 약속을 쓰는 코드가 `assert`할 수 있는 값입니다. "근거"의 `id`는 앞 책의 장 파일에서 확인한 것입니다. ★는 기획 때 두 가지 방법으로 계산해 확인한 것, ☆는 한 가지 방법이나 손으로만 확인한 것입니다(9절).

**(가) 시공간, 작용, 전파 함수**

| 항목 | 이 책의 약속 | 점검 값 | 근거·다른 글 |
|---|---|---|---|
| 계량 | \(\eta_{\mu\nu} = \mathrm{diag}(-1, +1, +1, +1)\). \(x^\mu = (t, \mathbf x)\), \(p^\mu = (E, \mathbf p)\), \(p_\mu = (-E, \mathbf p)\), \(p^2 = -m^2\) | 시간꼴이면 \(p^2 < 0\) | 상대성이론 1장 `eq-covariant-momentum-components`. Peskin·Schwartz는 \((+,-,-,-)\) |
| 단위 | \(\hbar = c = 1\). 질량 차원 \([\varphi] = \tfrac{d-2}{2}\), \([\psi] = \tfrac{d-1}{2}\), \([A_\mu] = \tfrac{d-2}{2}\), \([\lambda] = 4 - d\), \([e] = \tfrac{4-d}{2}\) | \(d = 4\)에서 \(\lambda\), \(e\), \(g\), 유카와 결합은 무차원 | 1장 3절 |
| 푸리에 변환 | \(f(x) = \displaystyle\int\frac{d^4k}{(2\pi)^4}\,e^{ikx}\tilde f(k)\), \(kx = -k^0t + \mathbf k\cdot\mathbf x\). \(2\pi\)는 운동량 측도에 | 평면파 \(e^{ikx}\)에 \(-i\partial_\mu \to k_\mu\) | 학부 15장, DECISIONS 7-4. Peskin의 \(e^{-ik\cdot x}\)와 같은 함수 |
| 스칼라 작용 | \(\mathcal L = -\tfrac12\partial^\mu\varphi\,\partial_\mu\varphi - \tfrac12m^2\varphi^2 - \tfrac{\lambda}{24}\varphi^4\). 적분 변수는 \(\varphi\), 그 기댓값(고전 장)은 \(\phi\) | \(\mathcal H = \tfrac12\dot\varphi^2 + \tfrac12(\nabla\varphi)^2 + \tfrac12m^2\varphi^2 + \dots \ge 0\) | 대학원 수리 18장과 같은 글자. 운동 방정식 \((-\partial^2 + m^2)\varphi = -\tfrac\lambda6\varphi^3\) |
| 복소 스칼라 | \(\mathcal L = -\partial^\mu\varphi^\dagger\partial_\mu\varphi - m^2\varphi^\dagger\varphi\). \(O(N)\): \(-\tfrac12\partial\varphi_i\partial\varphi_i - \tfrac12m^2\varphi_i\varphi_i - \tfrac{\lambda}{24}(\varphi_i\varphi_i)^2\) | \(N = 1\)이면 위와 같음 | 꿰는 예 B |
| 에너지-운동량 텐서 | \(T^{\mu\nu} = -\dfrac{\partial\mathcal L}{\partial(\partial_\mu\varphi_a)}\partial^\nu\varphi_a + \eta^{\mu\nu}\mathcal L\). 스칼라에서 \(T^{\mu\nu} = \partial^\mu\varphi\,\partial^\nu\varphi + \eta^{\mu\nu}\mathcal L\) | \(T^{00} = \mathcal H > 0\), \(T^{0i} = -\dot\varphi\,\partial_i\varphi\)(운동량 밀도) | 전자기학 13장 `thm-noether-translation`, 상대성이론 2장과 같은 부호 |
| 뇌터 전류 | \(j^\mu = \dfrac{\partial\mathcal L}{\partial(\partial_\mu\varphi_a)}\delta\varphi_a - K^\mu\)(\(\delta\mathcal L = \partial_\mu K^\mu\)). \(Q = \int d^3x\,j^0\) | \(U(1)\) 전류(아래 (다))의 \(J^0\)가 입자에서 \(q\)와 같은 부호 | 1장 5절 |
| 전파 함수 | \(\Delta_F(x) = \displaystyle\int\frac{d^4k}{(2\pi)^4}\frac{e^{ikx}}{k^2 + m^2 - i\varepsilon}\), \((-\partial^2 + m^2)\Delta_F = \delta^4\). \(\langle0\vert T\varphi(x)\varphi(y)\vert0\rangle = -i\Delta_F(x - y)\) | 공간꼴 \(r\)에서 \(-i\Delta_F = \dfrac{m}{4\pi^2r}K_1(mr)\). \(mr = 1\)이면 \(0.015246\,m^2\) ★ | 대학원 수리 12장 `eq-feynman-propagator`. Peskin의 \(D_F = \int\frac{i\,e^{-ip\cdot x}}{p^2 - m^2 + i\epsilon}\)과 같은 함수 |
| 운동량 공간 규칙 (\(\varphi^4\)) | 안쪽 선 \(\dfrac{-i}{k^2 + m^2 - i\varepsilon}\), 꼭짓점 \(-i\lambda\), 고리마다 \(\displaystyle\int\frac{d^4\ell}{(2\pi)^4}\), 대칭 인자로 나눔, 바깥 선 1 | 트리 \(2 \to 2\): \(\mathcal M = -\lambda\) | 6장 2절. 규칙은 \(i\mathcal M\)을 줌 |
| 산란 진폭 | \(\langle f\vert i\rangle = (2\pi)^4\delta^4(k_f - k_i)\,i\mathcal M\)(\(f \ne i\)). 한 입자 상태 \(\langle k\vert k'\rangle = (2\pi)^32\omega\,\delta^3(\mathbf k - \mathbf k')\) | 끌어당기는 퍼텐셜이면 비상대론 극한에서 \(\mathcal M > 0\) | 양자역학 13장의 콜아웃. Peskin과 같음 |
| 만델스탐 변수 | \(s = -(k_1 + k_2)^2\), \(t = -(k_1 - k_1')^2\), \(u = -(k_1 - k_2')^2\) | \(s + t + u = \sum m_i^2\), \(s \ge (m_1 + m_2)^2\) | 모두 "양수가 물리 영역"이 되게 |
| 단면적과 붕괴율 | \(d\sigma = \dfrac{\lvert\mathcal M\rvert^2}{4\lvert\mathbf k_1\rvert_{\mathrm{CM}}\sqrt s}\,d\mathrm{LIPS}\), \(d\Gamma = \dfrac{\lvert\mathcal M\rvert^2}{2m}\,d\mathrm{LIPS}\). 2체: \(d\mathrm{LIPS}_2 = \dfrac{\lvert\mathbf k_1'\rvert}{16\pi^2\sqrt s}\,d\Omega\) | \(\varphi^4\) 질량 0: \(\sigma = \dfrac{\lambda^2}{32\pi s}\)(같은 입자라 \(\tfrac12\)) ☆ | 6장 6절 |
| 모드 전개 | \(\varphi(x) = \displaystyle\int\widetilde{dk}\,\big[a(\mathbf k)e^{ikx} + a^\dagger(\mathbf k)e^{-ikx}\big]\), \(\widetilde{dk} = \dfrac{d^3k}{(2\pi)^32\omega}\), \([a(\mathbf k), a^\dagger(\mathbf k')] = (2\pi)^32\omega\,\delta^3(\mathbf k - \mathbf k')\) | \([\varphi(\mathbf x, t), \dot\varphi(\mathbf y, t)] = i\delta^3(\mathbf x - \mathbf y)\) | 스레드니키와 같음. 양자역학 16장·Peskin의 \(a_{\mathbf k}\)와는 \(a(\mathbf k) = \sqrt{2\omega}\,a_{\mathbf k}\) |

**(나) 범함수: 민코프스키와 유클리드**

| 항목 | 민코프스키 (1~18·21장) | 유클리드 (19~21장, 뒤 책) | 근거 |
|---|---|---|---|
| 생성 범함수 | \(Z[J] = \displaystyle\int\mathcal D\varphi\,e^{i(S + J\cdot\varphi)} = e^{iW[J]}\), \(J\cdot\varphi = \int d^4x\,J\varphi\) | \(Z[J] = \displaystyle\int\mathcal D\varphi\,e^{-S_{\mathrm E} + J\cdot\varphi} = e^{W_{\mathrm E}[J]}\) | 대학원 수리 18장 `def-generating-functionals`(유클리드) |
| 상관 함수 | \(\langle T\varphi_1\cdots\varphi_n\rangle = \dfrac{1}{Z}\Big(\dfrac{1}{i}\dfrac{\delta}{\delta J_1}\Big)\cdots\Big(\dfrac{1}{i}\dfrac{\delta}{\delta J_n}\Big)Z\,\Big\vert_{J=0}\) | \(\langle\varphi_1\cdots\varphi_n\rangle = \dfrac1Z\dfrac{\delta^nZ}{\delta J_1\cdots\delta J_n}\) | |
| 자유장 | \(Z_0[J] = \exp\big[\tfrac i2\int J\Delta_FJ\big]\) | \(Z_0[J] = \exp\big[\tfrac12\int J\Delta_{\mathrm E}J\big]\), \(\Delta_{\mathrm E} = (-\partial^2 + m^2)^{-1}\) | 5장 3절, 대학원 수리 19장 |
| 고전 장과 유효 작용 | \(\phi = \dfrac{\delta W}{\delta J}\), \(\Gamma[\phi] = W - J\cdot\phi\), \(\dfrac{\delta\Gamma}{\delta\phi} = -J\) | \(\phi = \dfrac{\delta W_{\mathrm E}}{\delta J}\), \(\Gamma_{\mathrm E} = J\cdot\phi - W_{\mathrm E}\), \(\dfrac{\delta\Gamma_{\mathrm E}}{\delta\phi} = +J\) | 대학원 수리 18장 `def-effective-action` |
| 두 점 함수 | \(\Gamma^{(2)}\cdot W^{(2)} = -1\). 트리에서 \(\Gamma = S\), \(\Gamma^{(2)}(k) = -(k^2 + m^2)\) | \(\Gamma_{\mathrm E}^{(2)}\cdot W_{\mathrm E}^{(2)} = +1\), \(\Gamma_{\mathrm E}^{(2)}(p) = p^2 + m^2\) | 7장 2절 |
| 1루프 | \(\Gamma = S + \tfrac i2\operatorname{Tr}\ln S^{(2)} + O(\hbar^2)\). 페르미온은 \(-i\operatorname{Tr}\ln\) | \(\Gamma_{\mathrm E} = S_{\mathrm E} + \tfrac12\operatorname{Tr}\ln S_{\mathrm E}^{(2)}\). 페르미온은 \(-\operatorname{Tr}\ln\) | 대학원 수리 19장 `thm-one-loop-effective-action` |
| 유효 퍼텐셜 | \(\Gamma[\phi = \text{상수}] = -\int d^4x\,V_{\mathrm{eff}}(\phi)\) | \(\Gamma_{\mathrm E}[\text{상수}] = +\int d^4x\,V_{\mathrm{eff}}(\phi)\) | 같은 \(V_{\mathrm{eff}}\) |
| 대응 | \(t = -i\tau\), \(d^4x = -i\,d^4x_{\mathrm E}\). \(iS = -S_{\mathrm E}\), \(iW = W_{\mathrm E}\), \(i\Gamma = -\Gamma_{\mathrm E}\). 고리 운동량은 \(k^0 = ik_{\mathrm E}^4\), \(d^4k = i\,d^4k_{\mathrm E}\), \(k^2 = k_{\mathrm E}^2\) | \(\Delta_F(t = -i\tau) = i\Delta_{\mathrm E}(\tau)\) | 대학원 수리 18장 4절의 콜아웃, 12장 `eq-wick-rotation-propagator` |
| 자체 에너지 | \(-i\Sigma(k^2)\) = 1PI 두 점 도형의 합. 정확한 전파 함수 \(\dfrac{-i}{k^2 + m^2 + \Sigma(k^2) - i\varepsilon}\). \(\Gamma^{(2)}(k) = -(k^2 + m^2 + \Sigma)\) | \(\Gamma_{\mathrm E}^{(2)}(p) = p^2 + m^2 + \Sigma(p^2)\) | 양자역학 19장 `eq-self-energy-qm`과 같은 부호. **스레드니키의 \(\Pi = -\Sigma\)** |
| 1루프 \(\varphi^4\) | \(\Sigma = \tfrac\lambda2I_1(m^2)\), \(I_1(D) = \displaystyle\int\frac{d^dk_{\mathrm E}}{(2\pi)^d}\frac{1}{k^2 + D}\). 4점: \(\mathcal M = -\lambda + \tfrac{\lambda^2}{2}\sum_{s,t,u}I_2 + \dots\) | \(\Sigma\)가 양수이면 질량이 커짐 | 9·10장 ★ |

**(다) 스피너**

| 항목 | 이 책의 약속 | 점검 값 | 근거·다른 글 |
|---|---|---|---|
| 클리퍼드 대수 | \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\). \((\gamma^0)^2 = +1\), \((\gamma^i)^2 = -1\) | `assert`: 4×4 행렬 16쌍 ★ | 대학원 수리 5장 `def-clifford-algebra`, DECISIONS 7-4. **위 지수 \(\gamma^\mu\)는 Peskin과 같은 행렬** |
| 바일 표현 | \(\gamma^\mu = \begin{pmatrix}0 & \sigma^\mu\\ \bar\sigma^\mu & 0\end{pmatrix}\), \(\sigma^\mu = (1, \boldsymbol\sigma)\), \(\bar\sigma^\mu = (1, -\boldsymbol\sigma)\). 위 두 성분이 왼손 | \(\gamma^0\gamma^i = \mathrm{diag}(-\sigma_i, +\sigma_i)\) | 대학원 수리 5장 |
| \(\gamma_5\) | \(\gamma_5 = i\gamma^0\gamma^1\gamma^2\gamma^3 = \mathrm{diag}(-1, -1, +1, +1)\). \(P_{L} = \tfrac12(1 - \gamma_5)\), \(P_R = \tfrac12(1 + \gamma_5)\) | \(\gamma_5^2 = 1\), \(\{\gamma_5, \gamma^\mu\} = 0\) ★ | 대학원 수리 5장 `eq-gamma-five` |
| 슬래시와 켤레 | \({\mathrlap{/}a} = \gamma^\mu a_\mu\), \({\mathrlap{/}a}{\mathrlap{/}a} = -a^2\). \(\bar\psi = \psi^\dagger\gamma^0\). \(S^{\mu\nu} = \tfrac i4[\gamma^\mu, \gamma^\nu]\) | \({\mathrlap{/}p}{\mathrlap{/}p} = +m^2\)(질량 껍질 위) ★ | **\({\mathrlap{/}p} = -{\mathrlap{/}p}_{\text{Peskin}}\)**(\(p_\mu\)의 부호가 다르므로) |
| 디랙 작용 | \(\mathcal L = i\bar\Psi\gamma^\mu\partial_\mu\Psi - m\bar\Psi\Psi\). 방정식 \((-i\gamma^\mu\partial_\mu + m)\Psi = 0\) | 평면파 \(u\,e^{ipx}\)에 \(({\mathrlap{/}p} + m)u = 0\) | 양자역학 17장 `eq-dirac-plane-wave-solutions`. Peskin의 \((i{\mathrlap{/}\partial} - m)\psi = 0\)과 같은 방정식 |
| 평면파 스피너 | \(({\mathrlap{/}p} + m)u_s(\mathbf p) = 0\), \((-{\mathrlap{/}p} + m)v_s(\mathbf p) = 0\). \(\bar u_su_{s'} = 2m\delta_{ss'}\), \(\bar v_sv_{s'} = -2m\delta_{ss'}\), \(u^\dagger u = 2E\) | \(\sum_su\bar u = -{\mathrlap{/}p} + m\), \(\sum_sv\bar v = -{\mathrlap{/}p} - m\) ★ | 양자역학 17장 |
| 디랙 모드 전개 | \(\Psi = \sum_s\displaystyle\int\widetilde{dp}\,\big[b_s(\mathbf p)u_se^{ipx} + d_s^\dagger(\mathbf p)v_se^{-ipx}\big]\), \(\{b, b^\dagger\} = \{d, d^\dagger\} = (2\pi)^32\omega\,\delta^3\) | \(\{\Psi_\alpha(\mathbf x), \Psi^\dagger_\beta(\mathbf y)\} = \delta_{\alpha\beta}\delta^3\) | 4장 2절 |
| 페르미온 선 | \(\langle0\vert T\Psi\bar\Psi\vert0\rangle \to \dfrac{-i(-{\mathrlap{/}p} + m)}{p^2 + m^2 - i\varepsilon}\)(운동량 \(p\)는 화살표 방향). 닫힌 고리마다 \(-1\)과 대각합 | \(({\mathrlap{/}p} + m)(-{\mathrlap{/}p} + m) = p^2 + m^2\) | Peskin의 \(\dfrac{i({\mathrlap{/}p} + m)}{p^2 - m^2 + i\epsilon}\)과 같은 행렬 |
| 바깥 선 | 들어오는 입자 \(u\), 나가는 입자 \(\bar u\), 들어오는 반입자 \(\bar v\), 나가는 반입자 \(v\). 광자 \(\varepsilon^\mu\)(들어옴), \(\varepsilon^{\mu*}\)(나감) | | |
| 대각합 | \(\operatorname{tr}(\gamma^\mu\gamma^\nu) = -4\eta^{\mu\nu}\). \(\operatorname{tr}({\mathrlap{/}a}{\mathrlap{/}b}) = -4\,ab\). \(\operatorname{tr}({\mathrlap{/}a}{\mathrlap{/}b}{\mathrlap{/}c}{\mathrlap{/}d}) = 4[(ab)(cd) - (ac)(bd) + (ad)(bc)]\). 홀수 개는 0 | ★ | \(\gamma\)가 \(2n\)개면 \((-1)^n\times\)(Peskin의 꼴에 \(g \to \eta\)) |
| 축약(\(d\)차원) | \(\gamma^\mu\gamma_\mu = -d\). \(\gamma^\mu{\mathrlap{/}a}\gamma_\mu = (d - 2){\mathrlap{/}a}\). \(\gamma^\mu{\mathrlap{/}a}{\mathrlap{/}b}\gamma_\mu = 4\,ab - (d - 4){\mathrlap{/}a}{\mathrlap{/}b}\). \(\gamma^\mu{\mathrlap{/}a}{\mathrlap{/}b}{\mathrlap{/}c}\gamma_\mu = 2{\mathrlap{/}c}{\mathrlap{/}b}{\mathrlap{/}a} + (d - 4){\mathrlap{/}a}{\mathrlap{/}b}{\mathrlap{/}c}\) | \(d = 2, 4, 6\)의 행렬로 확인 ★ | |
| 레비치비타 | \(\varepsilon_{0123} = +1\), \(\varepsilon^{0123} = -1\). \(\tilde F^{\mu\nu} = \tfrac12\varepsilon^{\mu\nu\rho\sigma}F_{\rho\sigma}\), \(F_{\mu\nu}\tilde F^{\mu\nu} = 4\,\mathbf E\cdot\mathbf B\) | | 대학원 수리 7장, 전자기학 12장 `thm-field-invariants`, 상대성이론 2장. **스레드니키와 Bilal은 \(\varepsilon^{0123} = +1\)** |
| \(\gamma_5\) 대각합 | \(\operatorname{tr}(\gamma_5\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = +4i\,\varepsilon^{\mu\nu\rho\sigma}\) | 관례와 무관한 값: \(\operatorname{tr}(\gamma_5\gamma^0\gamma^1\gamma^2\gamma^3) = -4i\) ★ | 스레드니키는 \(-4i\varepsilon\)(그의 \(\varepsilon\)이 반대). Peskin의 꼴은 **확인 필요** |
| 고든 분해 | \(\bar u'\gamma^\mu u = \bar u'\Big[\dfrac{(p + p')^\mu}{2m} - \dfrac{i}{m}S^{\mu\nu}k_\nu\Big]u\), \(k = p' - p\) | 숫자 스피너로 `assert` ☆ | 13장 6절 |
| 꼭짓점 함수 | \(\bar u'\Gamma^\mu u = \bar u'\Big[F_1(k^2)\gamma^\mu - \dfrac{i}{m}F_2(k^2)S^{\mu\nu}k_\nu\Big]u\). \(g = 2[F_1(0) + F_2(0)]\) | \(F_2(0) = \dfrac{\alpha}{2\pi} = 0.0011614\) ☆(크기는 행렬 계산으로, 부호는 측정과) | 14장 5·6절 |
| 유카와 | \(\mathcal L_{\mathrm{Y}} = -g\varphi\bar\Psi\Psi\) → 꼭짓점 \(-ig\). 가짜 스칼라는 \(\mathcal L = -g\varphi\bar\Psi i\gamma_5\Psi\) → \(g\gamma_5\) | \(\varphi \to \bar\Psi\Psi\): \(\Gamma = \dfrac{g^2M}{8\pi}\beta^3\), \(\sum\lvert\bar uv\rvert^2 = 2M^2\beta^2\) ★ | 8장 4절 |

**(라) 게이지 이론**

| 항목 | 이 책의 약속 | 점검 값 | 근거·다른 글 |
|---|---|---|---|
| 전자기장 | \(A^\mu = (\phi, \mathbf A)\), \(F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu\), \(E_i = F_{i0}\), \(B_i = \tfrac12\varepsilon_{ijk}F_{jk}\). \(\mathcal L = -\tfrac14F_{\mu\nu}F^{\mu\nu} + J^\mu A_\mu\). 헤비사이드-로런츠 단위 | \(-\tfrac14F^2 = \tfrac12(\mathbf E^2 - \mathbf B^2)\) | 전자기학 12장 `def-field-strength-tensor`, 16장 `eq-conventions-for-qft` |
| 공변 미분(아벨) | \(D_\mu = \partial_\mu - iqA_\mu\), \([D_\mu, D_\nu] = -iqF_{\mu\nu}\). 게이지 변환 \(\psi \to e^{iq\lambda}\psi\), \(A_\mu \to A_\mu + \partial_\mu\lambda\). **전자는 \(q = -e\), \(e > 0\)** | \(e = \sqrt{4\pi\alpha} = 0.302822\) ★ | 전자기학 16장 `ex-translate-covariant-derivative`. Peskin의 \(\partial_\mu + ieA_\mu\)(\(e = -\lvert e\rvert\), 아래 지수의 부호가 반대)와 같은 연산자 |
| QED | \(\mathcal L = -\tfrac14F^2 + i\bar\Psi\gamma^\mu D_\mu\Psi - m\bar\Psi\Psi\). 꼭짓점 \(+iq\gamma^\mu\). 전류 \(J^\mu = q\bar\Psi\gamma^\mu\Psi\) | \(J^0 = q\Psi^\dagger\Psi\) | 13장. 스레드니키의 \(ie\gamma^\mu\)(\(e < 0\))와 같음 |
| 광자 선 | 게이지 고정 \(-\dfrac{1}{2\xi}(\partial^\mu A_\mu)^2\). \(\dfrac{-i}{k^2 - i\varepsilon}\Big[\eta_{\mu\nu} - (1 - \xi)\dfrac{k_\mu k_\nu}{k^2}\Big]\). \(\xi = 1\) 파인만, \(\xi = 0\) 란다우 | \(k^\mu k^\nu D_{\mu\nu} = -i\xi\) | 13장 2절 |
| 진공 편극 | \(i\Pi^{\mu\nu}(k)\) = 1PI 두 점 도형의 합, \(\Pi^{\mu\nu} = (k^2\eta^{\mu\nu} - k^\mu k^\nu)\Pi(k^2)\). 가로 부분의 전파 함수 \(\propto \dfrac{1}{k^2(1 - \Pi(k^2))}\) | \(\overline{\mathrm{MS}}\): \(\Pi(k^2) = \dfrac{q^2}{2\pi^2}\displaystyle\int_0^1dx\,x(1 - x)\ln\dfrac{m^2 + x(1 - x)k^2}{\mu^2}\) ★ | Peskin의 \(\Pi_2\)와 같은 함수(\(q_{\mathrm P}^2 = -k^2\)) |
| 스칼라 QED | \(\mathcal L = -(D^\mu\varphi)^\dagger D_\mu\varphi - m^2\varphi^\dagger\varphi\). 꼭짓점 \(iq(p + p')^\mu\)(\(p\) 들어옴, \(p'\) 나감), 갈매기 \(-2iq^2\eta^{\mu\nu}\). \(J^\mu = iq[(D^\mu\varphi)^\dagger\varphi - \varphi^\dagger D^\mu\varphi]\) | 평면파 \(ae^{ikx}\)에서 \(J^0 = 2q\omega\lvert a\rvert^2\) ☆ | 1장 7절, 13장 9절 |
| 생성자 | 에르미트 \(T_a\), \([T_a, T_b] = if_{abc}T_c\), \(\operatorname{tr}(T_aT_b) = \tfrac12\delta_{ab}\)(기본 표현). \((T_a^{\mathrm{adj}})_{bc} = -if_{abc}\) | \(SU(N)\): \(C_F = \tfrac{N^2 - 1}{2N}\), \(C_A = N\), \(T_F = \tfrac12\). \(f_{acd}f_{bcd} = N\delta_{ab}\) ★ | 대학원 수리 3·4·9장 |
| 비가환 공변 미분 | \(D_\mu = \partial_\mu - igA_\mu^aT^a\). \(F^a_{\mu\nu} = \partial_\mu A^a_\nu - \partial_\nu A^a_\mu + gf^{abc}A^b_\mu A^c_\nu\), \([D_\mu, D_\nu] = -igF^a_{\mu\nu}T^a\). \(\delta A^a_\mu = (D_\mu\theta)^a = \partial_\mu\theta^a + gf^{abc}A^b_\mu\theta^c\) | \(\mathcal L = -\tfrac14F^a_{\mu\nu}F^{a\mu\nu}\) | 대학원 수리 9장 `eq-gauge-covariant-derivative` `eq-field-strength-components`(그 장은 결합 상수를 넣은 에르미트 행렬 \(A_\mu = gA^a_\mu T^a\)로 \(D_\mu = \partial_\mu - iA_\mu\)라 씀. 같은 약속). **Peskin의 식은 \(g_{\mathrm P} = -g\)로 옮김**(아래 옮기는 표) |
| 유령과 게이지 고정 | \(\mathcal L_{\mathrm{gf}} = -\dfrac{1}{2\xi}(\partial^\mu A^a_\mu)^2\), \(\mathcal L_{\mathrm{gh}} = -\partial^\mu\bar c^a\,D_\mu^{ab}c^b\). 유령 선 \(\dfrac{-i\delta^{ab}}{k^2 - i\varepsilon}\), 닫힌 유령 고리마다 \(-1\) | | 15장 4절 |
| 비가환 꼭짓점 | 쿼크-글루온 \(+igT^a\gamma^\mu\). 3-글루온(운동량 \(p, q, r\) 모두 들어옴, \((a\mu), (b\nu), (c\rho)\)): \(gf^{abc}[(q - p)_\rho\eta_{\mu\nu} + (r - q)_\mu\eta_{\nu\rho} + (p - r)_\nu\eta_{\rho\mu}]\). 유령-글루온: \(-gf^{abc}q^\mu\)(\(a\)는 나가는 유령, \(q\)는 그 운동량, \(b\mu\)는 글루온, \(c\)는 들어오는 유령). 4-글루온: \(-ig^2[f^{abe}f^{cde}(\eta_{\mu\rho}\eta_{\nu\sigma} - \eta_{\mu\sigma}\eta_{\nu\rho}) + f^{ace}f^{bde}(\eta_{\mu\nu}\eta_{\rho\sigma} - \eta_{\mu\sigma}\eta_{\nu\rho}) + f^{ade}f^{bce}(\eta_{\mu\nu}\eta_{\rho\sigma} - \eta_{\mu\rho}\eta_{\nu\sigma})]\) | ☆ 기획 때 라그랑지안에서 손으로만 유도. **15장 집필자가 다시 유도**하고, 글루온 자체 에너지의 가로성으로 확인 | 교재마다 운동량의 방향과 \(g\)의 부호가 달라 전체 부호가 다르게 적힘 |
| BRST | \(\delta_{\mathrm B}A^a_\mu = (D_\mu c)^a\), \(\delta_{\mathrm B}c^a = -\tfrac12gf^{abc}c^bc^c\), \(\delta_{\mathrm B}\bar c^a = B^a\), \(\delta_{\mathrm B}B^a = 0\), \(\delta_{\mathrm B}\psi = igc^aT^a\psi\). \(\delta_{\mathrm B}\)는 왼쪽에서 작용하는 반미분 | \(\delta_{\mathrm B}^2 = 0\)(야코비 항등식) ☆ | 대학원 수리 20장 `eq-brst-toy`는 유클리드 장난감이고 \(\mathsf s\bar c = ib\)로 적음. 16장 1절에서 대응을 밝힘 |
| BRST 꼴의 게이지 고정 | \(\mathcal L_{\mathrm{gf}} + \mathcal L_{\mathrm{gh}} = \delta_{\mathrm B}\big[\bar c^a\big(\tfrac\xi2B^a - \partial^\mu A^a_\mu\big)\big]\). \(B^a = \tfrac1\xi\partial^\mu A^a_\mu\)를 넣으면 위의 두 항 | 유령 수: \(c\)는 \(+1\), \(\bar c\)는 \(-1\) | 16장 2절 |
| 배경장 | \(A = \bar A + a\). \(\mathcal L_{\mathrm{gf}} = -\dfrac{1}{2\xi}(\bar D^\mu a^a_\mu)^2\), \(\mathcal L_{\mathrm{gh}} = -\bar D^\mu\bar c^a\,(D_\mu c)^a\). \(Z_gZ_{\bar A}^{1/2} = 1\) | \(\xi = 1\)의 요동 연산자: 열핵 계수 \(\tfrac12\operatorname{tr}a_2^{\text{벡터}} - \operatorname{tr}a_2^{\text{유령}} = \tfrac{11}{12}C_AF^a_{\mu\nu}F^a_{\mu\nu}\) ★ | 17장 |
| 힉스 | \(V = \tfrac{\lambda}{24}(\varphi_i\varphi_i - v^2)^2\)(\(O(N)\) 규격화). 표준 모형의 \(\lambda_H(H^\dagger H - \tfrac{v^2}{2})^2\)와는 \(\lambda = 6\lambda_H\). \(m_h^2 = \tfrac13\lambda v^2 = 2\lambda_Hv^2\) | \(m_H = 125.09\), \(v = 246.22\) GeV: \(\lambda_H = 0.1291\), \(\lambda = 0.7743\) ★ | 18장. \(m_W = \tfrac12gv\) |

**(마) 재규격화와 재규격화군**

| 항목 | 이 책의 약속 | 점검 값 | 근거·다른 글 |
|---|---|---|---|
| 차원 정규화 | **\(d = 4 - \varepsilon\)**. 결합 상수는 \(\lambda \to \lambda\tilde\mu^\varepsilon\), \(e \to e\tilde\mu^{\varepsilon/2}\) | \(I_2(D) = \displaystyle\int\frac{d^dk_{\mathrm E}}{(2\pi)^d}\frac{1}{(k^2 + D)^2} = \dfrac{1}{16\pi^2}\Big[\dfrac2\varepsilon - \ln\dfrac{D}{\mu^2}\Big] + O(\varepsilon)\) ★ | 스레드니키·Peskin과 같음. 학부 11장 콜아웃의 \(4 - 2\varepsilon\)과 다름 |
| \(\overline{\mathrm{MS}}\) | \(\mu^2 = 4\pi e^{-\gamma}\tilde\mu^2\). 반대항은 \(\dfrac1\varepsilon\)의 극만 | \(I_1(D) = \dfrac{D}{16\pi^2}\Big[-\dfrac2\varepsilon + \ln\dfrac{D}{\mu^2} - 1\Big]\) ★ | \(\gamma = 0.5772\ldots\)는 오일러 상수. \(\gamma\)와 겹치는 글자는 5-8절 |
| 재규격화 상수 | \(\mathcal L = -\tfrac12Z_\varphi(\partial\varphi)^2 - \tfrac12Z_mm^2\varphi^2 - \tfrac{1}{24}Z_\lambda\lambda\tilde\mu^\varepsilon\varphi^4\). 맨 양: \(\varphi_0 = Z_\varphi^{1/2}\varphi\), \(m_0^2 = Z_mZ_\varphi^{-1}m^2\), \(\lambda_0 = Z_\lambda Z_\varphi^{-2}\lambda\tilde\mu^\varepsilon\) | 1루프: \(Z_\varphi = 1\), \(Z_m = 1 + \dfrac{\lambda}{16\pi^2\varepsilon}\), \(Z_\lambda = 1 + \dfrac{3\lambda}{16\pi^2\varepsilon}\) ★ | 스레드니키의 이름. Peskin의 \(\delta_Z, \delta_m, \delta_\lambda\)는 \(Z - 1\)에 해당 |
| QED의 상수 | \(\mathcal L = -\tfrac14Z_3F^2 + iZ_2\bar\Psi{\mathrlap{/}\partial}\Psi - Z_mm\bar\Psi\Psi + Z_1q\tilde\mu^{\varepsilon/2}\bar\Psi{\mathrlap{/}A}\Psi\). \(Z_1 = Z_2\) | \(Z_3 = 1 - \dfrac{e^2}{6\pi^2\varepsilon}\) ★. \(Z_1 = Z_2 = 1 - \dfrac{e^2}{8\pi^2\varepsilon}\), \(Z_m = 1 - \dfrac{e^2}{2\pi^2\varepsilon}\)(파인만 게이지. 확인 필요) | 14장 |
| \(\beta\) 함수와 이상 차원 | \(\beta(\lambda) = \dfrac{d\lambda}{d\ln\mu}\), \(\gamma_\varphi = \dfrac12\dfrac{d\ln Z_\varphi}{d\ln\mu}\), \(\gamma_m = \dfrac{d\ln m}{d\ln\mu}\). 맨 양을 고정하고 미분 | 아래 | fRG의 \(\eta = 2\gamma_\varphi\)(고정점에서), \(t = \ln(k/\Lambda)\)는 \(\ln\mu\)와 같은 방향 |
| \(\varphi^4\) | \(\beta = \dfrac{3\lambda^2}{16\pi^2}\), \(\gamma_m = \dfrac{\lambda}{32\pi^2}\), \(\gamma_\varphi = \dfrac{\lambda^2}{12(16\pi^2)^2}\). \(O(N)\): \(\beta = \dfrac{(N + 8)\lambda^2}{48\pi^2}\) | \(\beta\)와 \(\gamma_m\)은 ★(극, 콜먼-와인버그의 \(\mu\) 무관성, 자르기 적분). \(\gamma_\varphi\)는 확인 필요 | 11장 |
| QED | \(\beta(e) = \dfrac{e^3}{12\pi^2}\)(디랙 페르미온 하나, 전하 \(e\)). 스칼라 하나: \(\dfrac{e^3}{48\pi^2}\). \(\gamma_m = -\dfrac{3e^2}{8\pi^2}\)(확인 필요) | 페르미온 \(\beta\)는 ★(진공 편극의 직접 적분, 열핵). 스칼라는 ★(열핵과 란다우 준위) | 14장 |
| 양-밀스 | \(\beta(g) = -\dfrac{g^3}{16\pi^2}\Big[\dfrac{11}{3}C_A - \dfrac43T(R)n_f - \dfrac13T(R)n_s\Big]\)(\(n_f\)는 디랙 페르미온, \(n_s\)는 복소 스칼라) | 배경 게이지 \(\xi = 1\): 벡터 고리 \(\tfrac{10}{3}\) + 유령 \(\tfrac13\) ★(열핵과 란다우 준위 합) | 17장. 보통 게이지의 \(Z_1, Z_2, Z_3\) 값은 확인 필요(8절 15장) |
| 유효 퍼텐셜 | 1루프 \(\overline{\mathrm{MS}}\): \(V_1 = \sum_i(\pm)n_i\dfrac{M_i^4(\phi)}{64\pi^2}\Big[\ln\dfrac{M_i^2(\phi)}{\mu^2} - \dfrac32\Big]\)(보손 \(+\), 페르미온 \(-\). 게이지 보손은 란다우 게이지에서 \(-\tfrac56\)) | \(\varphi^4\): \(M^2 = m^2 + \tfrac\lambda2\phi^2\) ★. 질량 없는 콜먼-와인버그(\(V''''(M) = \lambda\) 조건): \(V = \tfrac{\lambda}{24}\phi^4 + \tfrac{\lambda^2\phi^4}{256\pi^2}\big(\ln\tfrac{\phi^2}{M^2} - \tfrac{25}{6}\big)\) ★ | 7·10장. 자르기 꼴: \(V_1 = \dfrac{\Lambda^2M^2}{32\pi^2} + \dfrac{M^4}{64\pi^2}\big(\ln\dfrac{M^2}{\Lambda^2} - \dfrac12\big)\) ★ |

**(바) 유클리드, 유한 온도, 이상**

| 항목 | 이 책의 약속 | 점검 값 | 근거·다른 글 |
|---|---|---|---|
| 유클리드 시간 | \(t = -i\tau\), \(x_{\mathrm E}^\mu = (\mathbf x, \tau)\), \(\mu = 1, \ldots, 4\). 유클리드 지수는 위아래를 가리지 않음 | | 양자역학 18장. **상대성이론의 \(t_{\mathrm E}\)와 같은 것**(19장 1절에서 밝힘) |
| 유클리드 감마 | \(\gamma_{\mathrm E}^4 = \gamma^0\), \(\gamma_{\mathrm E}^i = -i\gamma^i\). \(\{\gamma_{\mathrm E}^\mu, \gamma_{\mathrm E}^\nu\} = 2\delta^{\mu\nu}\), 모두 에르미트. \(\gamma_5 = -\gamma_{\mathrm E}^1\gamma_{\mathrm E}^2\gamma_{\mathrm E}^3\gamma_{\mathrm E}^4\)(같은 행렬) | \(\operatorname{tr}(\gamma_5\gamma_{\mathrm E}^\mu\gamma_{\mathrm E}^\nu\gamma_{\mathrm E}^\rho\gamma_{\mathrm E}^\sigma) = -4\varepsilon_{\mathrm E}^{\mu\nu\rho\sigma}\), \(\varepsilon_{\mathrm E}^{1234} = +1\) ★ | 대학원 수리 5·20장, DECISIONS 7-4 |
| 유클리드 작용 | \(S_{\mathrm E} = \displaystyle\int d^4x\,\big[\tfrac12(\partial\varphi)^2 + \tfrac12m^2\varphi^2 + \tfrac\lambda{24}\varphi^4\big]\). 디랙: \(\displaystyle\int\bar\psi(\gamma_{\mathrm E}^\mu D_\mu + m)\psi\). 게이지: \(\displaystyle\int\tfrac14F^a_{\mu\nu}F^a_{\mu\nu}\). \(A^{\mathrm E}_4 = -iA_0 = iA^0\) | 페르미온의 운동량 공간 핵 \(-i\gamma_{\mathrm E}\cdot p + m\)(\(\psi \sim e^{-ipx}\)) 또는 \(i\gamma_{\mathrm E}\cdot p + m\)(\(e^{ipx}\)). 대학원 수리 20장 `eq-dirac-hessian-momentum`은 \(K(p) = -i\gamma_{\mathrm E}^\mu p_\mu + m\)로 적음. 19장이 그 약속에 맞춤 | 대학원 수리 20장 |
| 열핵 | \(\Delta = -D^2 + E\), \(\Omega_{\mu\nu} = [D_\mu, D_\nu]\). 평평한 공간에서 \(a_2 = \tfrac12E^2 + \tfrac1{12}\Omega_{\mu\nu}\Omega_{\mu\nu} - \tfrac16\partial^2E\). \(\tfrac12\operatorname{Tr}\ln\Delta\)의 4차원 로그 발산 \(-\dfrac{1}{32\pi^2}\ln\dfrac{\Lambda^2}{\mu^2}\displaystyle\int\operatorname{tr}a_2\) | 디랙: \(-(\gamma_{\mathrm E}D)^2 = -D^2 + E\), \(E = \tfrac i2\gamma_{\mathrm E}^\mu\gamma_{\mathrm E}^\nu F_{\mu\nu}\)(\(D = \partial - iA\), 결합 상수는 \(A\)에 넣음). \(\operatorname{tr}a_2 = \tfrac23q^2F_{\mu\nu}F_{\mu\nu}\) ★ | 대학원 수리 21장 `eq-heat-kernel-coefficients` `eq-one-loop-divergences-d4` `eq-dirac-gauge-endomorphism`. **Vassilevich는 \(E\)의 부호가 반대** |
| 유한 온도 | \(\beta = 1/T\)(볼츠만 상수 \(k_{\mathrm B} = 1\)). 보손 \(\omega_n = 2\pi nT\), 페르미온 \(\omega_n = (2n + 1)\pi T\). \(\displaystyle\int\frac{d^4k_{\mathrm E}}{(2\pi)^4} \to T\sum_n\int\frac{d^3k}{(2\pi)^3}\) | \(m_{\mathrm{th}}^2 = \dfrac{\lambda T^2}{24}\), \(F/V = -\dfrac{\pi^2T^4}{90}\) ★ | 20장. 역온도 \(\beta\)와 \(\beta\) 함수는 5-8절 |
| 축 전류와 이상 | \(j^\mu = \bar\Psi\gamma^\mu\Psi\), \(j_5^\mu = \bar\Psi\gamma^\mu\gamma_5\Psi\). \(\partial_\mu j_5^\mu = 2im\bar\Psi\gamma_5\Psi + \dfrac{q^2}{8\pi^2}F_{\mu\nu}\tilde F^{\mu\nu}\) | \(= \dfrac{q^2}{2\pi^2}\mathbf E\cdot\mathbf B = +\dfrac{q^2}{16\pi^2}\varepsilon^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma}\) ★(란다우 준위의 스펙트럼 흐름과 열핵의 \(\operatorname{tr}\gamma_5a_2\)). 질량 항은 ☆ | 21장. \(\varepsilon\)만 반대인 관례는 \(-\tfrac{1}{16\pi^2}\), Bilal은 \(\gamma_5\)도 반대라 \(+\tfrac{1}{16\pi^2}\)로 적힘 |
| 지표 | 유클리드에서 \(n_+ - n_- = \dfrac{q^2}{32\pi^2}\displaystyle\int d^4x\,\varepsilon_{\mathrm E}^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma}\)(\(n_\pm\)는 \(\gamma_5 = \pm1\)인 영모드 수) | \(F_{12} = B_1\), \(F_{34} = B_2\)(둘 다 양수)이면 영모드는 \(\gamma_5 = +1\) ★ | 대학원 수리 9·21장 |


**Peskin–Schroeder의 식을 이 책으로 옮기는 표**

독자가 배운 책의 관례는 계량 \((+,-,-,-)\), \(\{\gamma^\mu, \gamma^\nu\} = 2g^{\mu\nu}\)입니다. 옮기는 원리는 상대성이론 1장 `thm-signature-translation-rules`와 같습니다. **자연스러운 자리의 성분(\(x^\mu\), \(p^\mu\), \(A^\mu\), \(J^\mu\), \(\partial_\mu\), \(\gamma^\mu\), \(\gamma_5\))은 두 관례에서 같은 숫자·같은 행렬**이고, 식을 그것들로 적을 때 **계량이 홀수 번 들면 부호가 바뀝니다.** 아래 첨자 P는 Peskin의 양입니다.

| Peskin의 꼴 | 이 책의 꼴 | 바꾸는 법 |
|---|---|---|
| \(p\cdot q\), \(p^2 = m^2\), \(g^{\mu\nu}\) | \(-p\,q\), \(p^2 = -m^2\), \(-\eta^{\mu\nu}\) | 점곱과 계량마다 \(-1\) |
| \(p_\mu\), \(A_\mu\), \(\partial^\mu\), \(\gamma_\mu\) | \(-p_\mu\), \(-A_\mu\), \(-\partial^\mu\), \(-\gamma_\mu\) | 자연스럽지 않은 자리의 지수마다 \(-1\) |
| \({\mathrlap{/}p}_{\mathrm P} = \gamma^\mu p^{\mathrm P}_\mu\) | \(-{\mathrlap{/}p}\) | 슬래시마다 \(-1\). \({\mathrlap{/}\partial} = \gamma^\mu\partial_\mu\)는 그대로 |
| \(e^{-ip\cdot x}\) | \(e^{ipx}\) | 같은 함수 |
| \(\mathcal L = \tfrac12(\partial\phi)^2 - \tfrac12m^2\phi^2 - \tfrac{\lambda}{4!}\phi^4\) | \(-\tfrac12(\partial\varphi)^2 - \tfrac12m^2\varphi^2 - \tfrac{\lambda}{24}\varphi^4\) | 운동 항만 부호가 바뀜. \(\lambda\)는 같음 |
| \(\dfrac{i}{p^2 - m^2 + i\epsilon}\) | \(\dfrac{-i}{p^2 + m^2 - i\varepsilon}\) | 같은 함수 |
| \((i{\mathrlap{/}\partial} - m)\psi = 0\), \(({\mathrlap{/}p} - m)u = 0\), \(({\mathrlap{/}p} + m)v = 0\) | \((-i{\mathrlap{/}\partial} + m)\Psi = 0\), \(({\mathrlap{/}p} + m)u = 0\), \((-{\mathrlap{/}p} + m)v = 0\) | 같은 방정식, 같은 \(u\), \(v\) |
| \(\sum u\bar u = {\mathrlap{/}p} + m\), \(\sum v\bar v = {\mathrlap{/}p} - m\) | \(-{\mathrlap{/}p} + m\), \(-{\mathrlap{/}p} - m\) | |
| \(\dfrac{i({\mathrlap{/}p} + m)}{p^2 - m^2 + i\epsilon}\) | \(\dfrac{-i(-{\mathrlap{/}p} + m)}{p^2 + m^2 - i\varepsilon}\) | 같은 행렬 |
| \(\operatorname{tr}({\mathrlap{/}a}{\mathrlap{/}b}) = 4a\cdot b\) | \(\operatorname{tr}({\mathrlap{/}a}{\mathrlap{/}b}) = -4ab\) | 양변에서 \(-1\)의 수를 셈: 좌변 2개, 우변 1개 |
| \(\operatorname{tr}({\mathrlap{/}a}{\mathrlap{/}b}{\mathrlap{/}c}{\mathrlap{/}d}) = 4[(a\cdot b)(c\cdot d) - \dots]\) | 같은 꼴(부호 그대로) | 좌변 4개, 우변 2개 |
| \(\gamma^\mu{\mathrlap{/}a}\gamma_\mu = -2{\mathrlap{/}a}\) | \(\gamma^\mu{\mathrlap{/}a}\gamma_\mu = +2{\mathrlap{/}a}\) | |
| \(\operatorname{tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^5)\)의 식 | \(+4i\varepsilon^{\mu\nu\rho\sigma}\)(\(\varepsilon^{0123} = -1\)) | **Peskin의 \(\epsilon^{0123}\)의 부호를 확인하지 못함.** 옮기지 말고 \(\operatorname{tr}(\gamma_5\gamma^0\gamma^1\gamma^2\gamma^3) = -4i\)에서 다시 세움 |
| \(D_\mu = \partial_\mu + ieA_\mu\)(전자 \(e = -\lvert e\rvert\)), 꼭짓점 \(-ie\gamma^\mu\) | \(D_\mu = \partial_\mu - iqA_\mu\)(\(q = e_{\mathrm P}\)), 꼭짓점 \(+iq\gamma^\mu\) | \(A_\mu\)가 아래 지수라 부호가 바뀜. 같은 연산자 |
| 광자 선 \(\dfrac{-ig_{\mu\nu}}{k^2 + i\epsilon}\) | \(\dfrac{-i\eta_{\mu\nu}}{k^2 - i\varepsilon}\) | 분자와 분모가 함께 바뀌어 같은 값 |
| \(D_\mu = \partial_\mu - igA^a_\mu t^a\), \(F^a_{\mu\nu} = \dots + gf^{abc}A^b_\mu A^c_\nu\) | 글자로는 같은 꼴 | 아래 지수 \(A_\mu\)의 부호가 반대라 **\(g_{\mathrm P} = -g\)**. \(g\)의 홀수 차 식(3-글루온 꼭짓점)을 옮길 때만 걸림. \(F^{\mathrm P}_{\mu\nu} = -F_{\mu\nu}\) |
| 유령 \(\bar c^a(-\partial^\mu D_\mu^{ac})c^c\) | \(-\partial^\mu\bar c^aD_\mu^{ab}c^b\) | 부분 적분과 계량 한 번 |
| \(Z[J] = e^{-iE[J]}\), \(\Gamma[\phi_{\mathrm{cl}}]\), \(V_{\mathrm{eff}}\) | \(W = -E\). \(\Gamma\), \(V_{\mathrm{eff}}\)는 같음 | |
| \(-iM^2(p^2)\), \(-i\Sigma({\mathrlap{/}p})\), \(i\Pi^{\mu\nu}\) | \(-i\Sigma(k^2)\), \(-i\Sigma({\mathrlap{/}p})\), \(i\Pi^{\mu\nu}\) | 같은 뜻. \(\Sigma({\mathrlap{/}p})\)의 인수만 \({\mathrlap{/}p}_{\mathrm P} = -{\mathrlap{/}p}\) |
| \(\ell^0 = i\ell^0_{\mathrm E}\), \(\ell^2 = -\ell_{\mathrm E}^2\) | \(\ell^0 = i\ell^4_{\mathrm E}\), \(\ell^2 = +\ell_{\mathrm E}^2\) | |
| \(d = 4 - \epsilon\), \(\tfrac2\epsilon - \gamma + \ln4\pi\) | 같음 | |
| \(\phi = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E}}(a_{\mathbf p}e^{-ip\cdot x} + \dots)\) | \(a(\mathbf k) = \sqrt{2\omega}\,a_{\mathbf k}\) | 상태의 규격화는 같음 |
| \(\mathcal M\), \(d\sigma\), \(d\Gamma\)의 공식 | 같음 | \(s, t, u\)는 값이 같음 |

- 이 표의 Peskin 쪽은 **기억한 것**입니다(본문을 펼쳐 보지 못함). 장에 옮겨 적을 때는 "독자가 배운 관례 \((+,-,-,-)\)에서는"이라고 쓰고, 식 번호나 쪽을 인용하지 않습니다. 옮긴 식은 성분이나 행렬로 한 번 확인합니다.
- **뼈대 교재(스레드니키)와 다른 곳**: (1) \(\Sigma = -\Pi_{\mathrm S}\), (2) \(\varepsilon^{0123}\)의 부호, (3) 그의 꿰는 예는 6차원 \(\varphi^3\)(\(\varepsilon = 6 - d\)), (4) 그는 \(D_\mu = \partial_\mu - ieA_\mu\)에서 전자의 \(e\)를 음수로 둠(이 책은 \(q = -e\), \(e > 0\)), (5) 보통의 \(\overline{\mathrm{MS}}\)는 같음. 나머지 부호(계량, 감마, 스피너, 모드 전개, \(Z = e^{iW}\), \(\Gamma\))는 같습니다.

### 5-2. 단위와 상수

- 본문의 식은 \(\hbar = c = 1\)입니다. 에너지·질량·운동량은 eV 계열, 길이와 시간은 그 역수입니다. **숫자 예제는 끝에서 SI나 실험 단위로 되돌립니다**(단면적은 바른, 수명은 초, 진동수는 Hz).
- 전자기 단위는 헤비사이드-로런츠이고 \(\alpha = e^2/4\pi\)입니다(전자기학 16장 `eq-conventions-for-qft`).
- 코드에는 아래 값을 숫자로 적습니다. "정의"는 SI 정의값에서 온 것, "초록"은 기획 때 arXiv 초록에서 확인한 것, 나머지는 **기억한 값이라 확인 필요**입니다(집필자가 CODATA·PDG에서 확인하고, 다르면 숫자를 바꾸어 다시 계산한 뒤 보고).

| 양 | 값 | 확인 |
|---|---|---|
| \(\hbar c\) | 197.326 980 4 MeV fm | 정의 |
| \((\hbar c)^2\) | 0.389 379 4 GeV² mb | 정의 |
| \(\hbar\) | \(6.582\,119\,569\times10^{-25}\) GeV s | 정의 |
| \(\alpha^{-1}\) | 137.035 999 | 초록(137.035 999 166(15), 2209.13084) |
| \(e = \sqrt{4\pi\alpha}\) | 0.302 822 | 계산 |
| 전자 \(g/2\) | 1.001 159 652 180 59(13) | 초록 |
| \(m_e\), \(m_\mu\), \(m_\tau\) | 0.510 998 95 MeV, 105.658 4 MeV, 1776.9 MeV | 확인 필요 |
| \(m_{\pi^0}\), \(f_\pi\) | 134.977 MeV, 92.3 MeV(PDG의 \(130.56/\sqrt2\)) | ★ |
| \(G_{\mathrm F}\) | \(1.166\,378\,8\times10^{-5}\) GeV⁻² | 확인 필요 |
| \(v = (\sqrt2G_{\mathrm F})^{-1/2}\) | 246.22 GeV | 계산 |
| \(m_W\), \(m_Z\), \(m_t\) | 80.3625(77) GeV(PDG 2026), 91.1876 GeV, 172.52(33) GeV(arXiv:2402.08713) | ★ |
| \(m_H\) | 125.09 ± 0.24 GeV | 초록(1503.07589. 최신 값은 집필자가 확인) |
| \(\alpha_s(m_Z)\) | 0.118 | 확인 필요 |
| 고전 전자 반지름 \(r_e = \alpha/m_e\) | 2.8179 fm | 계산 |

- 이 표로 계산한 값(기획 때): \(\sigma_{\mathrm T} = \tfrac{8\pi}{3}r_e^2 = 0.6652\) b. \(\sigma(e^+e^- \to \mu^+\mu^-) = 4\pi\alpha^2/3s = 86.85\ \mathrm{nb}/s[\mathrm{GeV}^2]\). \(\alpha/2\pi = 0.001\,161\,41\). 윌링 \(2s\) 이동 \(-4\alpha^5m_e/(15\pi n^3)\) = \(-27.13\) MHz. 뮤온 \(\Gamma = G_{\mathrm F}^2m_\mu^5/192\pi^3 = 3.009\times10^{-19}\) GeV, \(\tau = 2.187\) μs. \(g = 2m_W/v = 0.6529\), \(\cos\theta_W = m_W/m_Z = 0.8814\), \(\sin^2\theta_W = 0.2231\), \(g' = 0.3498\), \(y_t = \sqrt2m_t/v = 0.9912\), \(\lambda_H = 0.1291\). 1루프 \(\alpha_s(10\ \mathrm{GeV}) = 0.1731\)(\(n_f = 5\)). 1루프 렙톤만의 \(\alpha^{-1}(m_Z)\): 전자만 134.47, 세 렙톤 132.20(앞선 로그만). QED 란다우 극 \(\ln(\Lambda/m_e) = 3\pi/2\alpha = 645.8\). \(\Gamma(\pi^0 \to \gamma\gamma) = \alpha^2m_\pi^3/(64\pi^3f_\pi^2) = 7.75\) eV.

### 5-3. 장과 상태 (1~4장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(\varphi\), \(\varphi_i\), \(\phi\) | 스칼라장(적분 변수·연산자), \(O(N)\) 성분, 고전 장(기댓값) | 전자기학의 스칼라 퍼텐셜 \(\phi\)는 \(A^0\)로 씀 |
| \(\Pi(x)\) 대신 \(\pi(x)\) | 켤레 운동량 \(\pi = \partial\mathcal L/\partial\dot\varphi\) | 원주율과 겹치면 \(\pi_\varphi\) |
| \(\mathcal L\), \(\mathcal H\), \(S\) | 라그랑지안 밀도, 해밀토니안 밀도, 작용 | \(L = \int d^3x\,\mathcal L\) |
| \(\psi_a\), \(\chi_a\), \(\xi_a\), \(\psi^\dagger_{\dot a}\) | 왼손 바일 스피너와 그 켤레(오른손) | 2장에서만. 지수 \(a, \dot a\)는 2장 밖에서는 쓰지 않음 |
| \(\Psi\), \(\bar\Psi\) | 디랙장 | 2성분과 함께 나오지 않는 장에서는 소문자 \(\psi\)를 써도 됨(장 첫머리에 밝힘) |
| \(a(\mathbf k), a^\dagger(\mathbf k)\); \(b_s, d_s\); \(a_\lambda(\mathbf k)\) | 스칼라, 디랙(입자·반입자), 광자(헬리시티 \(\lambda\))의 소멸 연산자 | 결합 상수 \(\lambda\)와 겹치는 장에서는 헬리시티를 \(h\)로 |
| \(\omega_{\mathbf k} = \sqrt{\mathbf k^2 + m^2}\) | 에너지 | \(E\)와 섞어 쓰지 않음(한 입자의 에너지는 \(\omega\), 계 전체는 \(E\)) |
| \(M^{\mu\nu}\), \(J_i\), \(K_i\), \(W^\mu\) | 로런츠 생성자, 회전, 부스트, 파울리-루반스키 벡터 | 대학원 수리 5장의 부호 |
| \(\mathcal C, \mathcal P, \mathcal T\) | 이산 대칭의 연산자 | 행렬은 \(C\)(전하 켤레 행렬) |
| \(\Delta_F\), \(\Delta_R\), \(S_F\), \(D_{\mu\nu}\) | 파인만·지연 전파 함수, 디랙, 광자 | \(\Delta\)는 라플라스형 연산자(9·17·21장)와 겹침. 5-8절 |

### 5-4. 범함수와 도형 (5~8장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(Z[J]\), \(W[J]\), \(\Gamma[\phi]\) | 생성 범함수, 연결, 유효 작용 | 부호는 5-1절 (나) |
| \(G^{(n)}\), \(G_c^{(n)}\), \(\Gamma^{(n)}\) | \(n\)점 함수, 연결, 1PI 꼭짓점 | \(G^{(2)}\)의 운동량 공간 꼴이 "정확한 전파 함수" |
| \(\Sigma\), \(\Pi\), \(\Gamma^\mu\) | 자체 에너지, 진공 편극, 꼭짓점 함수 | |
| \(V_{\mathrm{eff}}\), \(V_0\), \(V_1\) | 유효 퍼텐셜, 트리, 1루프 | |
| \(\eta, \bar\eta\) | 그라스만 원천 | 계량 \(\eta_{\mu\nu}\)와 겹침(지수로 가림). 이상 차원은 이 책에서 \(\gamma_\varphi\) |
| \(\mathcal M\), \(\mathcal T\) | 산란 진폭, 전이 연산자(\(S = 1 + i\mathcal T\)) | |
| \(\rho(\mu^2)\) | 스펙트럼 밀도(6장) | |

### 5-5. 재규격화 (9~12장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(\varepsilon\) | \(4 - d\) | \(i\varepsilon\) 처방의 \(\varepsilon\)과 같은 글자. 한 식에 함께 나오면 처방은 \(i0\)으로 씀 |
| \(\tilde\mu\), \(\mu\) | 차원 정규화의 눈금, \(\overline{\mathrm{MS}}\)의 눈금 | \(\mu^2 = 4\pi e^{-\gamma}\tilde\mu^2\) |
| \(\Lambda\) | 운동량 자르기 | 우주 상수와 겹치지 않음(이 책에 없음). QCD의 \(\Lambda_{\mathrm{QCD}}\)는 아래 첨자를 붙임 |
| \(Z_\varphi, Z_m, Z_\lambda\); \(Z_1, Z_2, Z_3\) | 재규격화 상수 | 5-1절 (마) |
| \(\beta(\lambda)\), \(\gamma_\varphi\), \(\gamma_m\), \(\gamma_{\mathcal O}\) | \(\beta\) 함수, 장·질량·연산자의 이상 차원 | |
| \(D\) | 겉보기 발산 차수. 파인만 매개변수 뒤의 분모 \(D = m^2 + x(1 - x)k^2\) | 둘이 한 절에 나오면 발산 차수는 \(D_{\mathrm{div}}\). 공변 미분은 \(D_\mu\) |
| \(I_1, I_2\) | 올챙이와 거품의 기본 적분(5-1절) | |
| \(b\), \(t = \ln(\mu/\mu_0)\) | 운동량 껍질의 비율, RG 시간 | fRG의 \(t = \ln(k/\Lambda)\)와 같은 방향 |
| \(\Delta_{\mathcal O}\) | 연산자의 눈금 차원 | |

### 5-6. 게이지 이론 (13~18장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(q\), \(e\), \(\alpha\) | 전하(부호 있음), 기본 전하(양수), 미세 구조 상수 | 전자 \(q = -e\) |
| \(\xi\) | 게이지 매개변수 | |
| \(F_1, F_2\) | 형상 인자 | |
| \(g\), \(T^a\), \(f^{abc}\), \(C_F, C_A, T_F\), \(N\), \(n_f\) | 결합 상수, 생성자, 구조 상수, 카시미르, 색의 수, 맛깔 수 | 색 지수 \(a, b, c\)는 위아래를 가리지 않음 |
| \(A^a_\mu\), \(\bar A^a_\mu\), \(a^a_\mu\) | 게이지장, 배경장, 요동 | 17장 |
| \(c^a, \bar c^a, B^a\) | 유령, 반유령, 나카니시-라우트루프 장 | 자기장 \(\mathbf B\)와 겹치면 \(B^a\)에 색 지수를 꼭 붙임 |
| \(\delta_{\mathrm B}\), \(Q_{\mathrm B}\), \(K^\mu_a, L_a\) | BRST 변환과 전하, BRST 원천(반장) | |
| \(H\), \(h\), \(v\), \(\theta_W\), \(W^\pm_\mu, Z_\mu\) | 힉스 이중항, 힉스 입자, 진공 기댓값, 약한 섞임각, 약한 보손 | |

### 5-7. 유클리드, 유한 온도, 이상 (19~21장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(\tau\), \(x_{\mathrm E}\), \(S_{\mathrm E}\) | 유클리드 시간, 좌표, 작용 | 아래 첨자 E는 19장 밖의 민코프스키 장에서만 붙이고, 19·20장 안에서는 장 첫머리에 밝히고 뗌 |
| \(T\), \(\beta = 1/T\), \(\omega_n\), \(n_B, n_F\) | 온도, 역온도, 마쓰바라 진동수, 보스·페르미 분포 | \(\beta\) 함수와 한 장에 나오면 역온도는 \(1/T\)로 풀어 씀 |
| \(F\), \(\mathcal F = F/V\) | 자유 에너지와 그 밀도 | 장 세기 \(F_{\mu\nu}\)와 겹침(지수로 가림) |
| \(j_5^\mu\), \(\mathcal A(x)\) | 축 전류, 이상 함수 | |
| \({\mathrlap{/}D}\), \(a_n\), \(E\), \(\Omega_{\mu\nu}\) | 디랙 연산자, 열핵 계수, 자기준동형, 다발 곡률 | 대학원 수리 21장의 글자 |

### 5-8. KaTeX에서 쓰는 법과 겹치는 글자

- `\varepsilon`만 씁니다(`\epsilon`은 쓰지 않음). 레비치비타도 `\varepsilon`입니다. `\phi`는 고전 장, `\varphi`는 적분 변수입니다.
- 슬래시는 `{\mathrlap{/}p}`, `{\mathrlap{/}\partial}`, `{\mathrlap{/}D}`로 씁니다(2027-01-01 확정. `\not p`는 사선이 글자 왼쪽으로 벗어나 쓰지 않는다. 아래 괄호는 옛 메모다: KaTeX 0.16.9에서 렌더링되는지 2장이 확인하고, 모양이 나쁘면 `\slashed`가 없으므로 `p\!\!\!/`를 매크로 없이 쓰는 안을 11-1절에 적습니다).
- 대각합은 `\operatorname{tr}`(유한한 행렬 지수)과 `\operatorname{Tr}`(함수 공간까지)로 가립니다.
- 지수가 위아래로 섞이면 `{}`로 자리를 잡습니다: `\Lambda^\mu{}_\nu`, `F^a{}_{\mu\nu}` 대신 `F^a_{\mu\nu}`(색 지수와 로런츠 지수는 겹쳐 써도 됨).
- 그리스 글자 명령 뒤에 글자가 바로 붙지 않게 합니다(`\lambda v` ○, `\lambdav` ×).
- `\Box`는 쓰지 않고 `\partial^2`로 씁니다(\(\partial^2 = \partial^\mu\partial_\mu = -\partial_t^2 + \nabla^2\)).
- `\bar\psi`, `\bar c`, `\bar A`는 `\bar`로, 넓은 것은 `\overline{\mathrm{MS}}`로 씁니다.

| 글자 | 뜻 1 | 뜻 2 | 가리는 법 |
|---|---|---|---|
| \(\gamma\) | 감마 행렬 \(\gamma^\mu\) | 이상 차원 \(\gamma_\varphi\), 오일러 상수, 광자 | 지수와 아래 첨자로. 오일러 상수는 \(\gamma_{\mathrm E}\)로 쓰면 유클리드 감마와 겹치므로 **\(\gamma\) 그대로 두고 그 자리에서 말로** 밝힘 |
| \(\beta\) | \(\beta\) 함수 | 역온도, 속도 \(v/c\) | 20장은 \(1/T\). 속도는 6·13장의 위상 공간 인자에서만 |
| \(\lambda\) | \(\varphi^4\) 결합 | 헬리시티, 게이지 매개변수 | 헬리시티는 \(h\)나 \(\pm\). 게이지 변환의 함수는 \(\lambda(x)\)(아벨)과 \(\theta^a(x)\)(비가환) |
| \(\varepsilon\) | \(4 - d\) | \(i\varepsilon\), 편극 벡터 \(\varepsilon^\mu\), 레비치비타 | 5-5절. 편극 벡터는 지수 하나, 레비치비타는 지수 넷(또는 셋) |
| \(\Delta\) | 전파 함수 \(\Delta_F\) | 라플라스형 연산자, 눈금 차원 | 아래 첨자로 |
| \(\mu\) | 로런츠 지수 | 재규격화 눈금, 뮤온 | 뮤온은 \(m_\mu\), \(\mu^\pm\)로만 |
| \(Z\) | 생성 범함수 | 재규격화 상수, \(Z\) 보손, 분배 함수 | \(Z[J]\), \(Z_\varphi\), \(Z_\mu\)(보손은 로런츠 지수), 분배 함수는 \(Z(\beta)\) 대신 \(\mathcal Z\) |
| \(e\) | 기본 전하 | 자연로그의 밑 | 밑은 지수 함수로만 |
| \(S\) | 작용 | S-행렬, 스피너 표현 \(S^{\mu\nu}\), 페르미온 전파 함수 \(S_F\) | |
| \(T\) | 시간 순서 | 온도, 생성자 \(T^a\), \(T^{\mu\nu}\) | 시간 순서는 \(\mathrm T\)(곧은 글자) |
| \(\pi\) | 원주율 | 켤레 운동량, 파이온 | |
| \(\Gamma\) | 유효 작용 | 붕괴율, 감마 함수, 꼭짓점 함수 \(\Gamma^\mu\) | 인수로 가림: \(\Gamma[\phi]\), \(\Gamma(\varphi \to \psi\bar\psi)\), \(\Gamma(z)\). 한 절에 함께 나오면 붕괴율은 \(\Gamma_{\mathrm{dec}}\) |
| \(k\) | 운동량 | fRG의 눈금(19장 8절) | 19장 8절에서만 눈금 |

### 5-9. 용어

처음 나오는 자리에서 `<span class="term">한국어</span> <span class="en">(English)</span>`로 병기합니다. 앞 책의 용어를 그대로 잇습니다.

| 한국어 | 영어 | 비고 |
|---|---|---|
| 장, 양자장 | field, quantum field | "필드"라 쓰지 않음 |
| 생성 범함수 | generating functional | |
| 전파 함수 | propagator | 대학원 수리 12장과 같음. "전파 인자"라 쓰지 않음 |
| 꼭짓점 | vertex | "정점"이라 쓰지 않음 |
| 고리, 1루프 | loop, one-loop | 도형의 닫힌 선은 "고리", 차수를 말할 때는 "1루프" "2루프" |
| 파인만 도형 | Feynman diagram | "다이어그램"이라 쓰지 않음 |
| 연결 도형, 1PI 도형 | connected, one-particle irreducible | |
| 올챙이, 거품, 해넘이 | tadpole, bubble, sunset | |
| 자체 에너지 | self-energy | 양자역학 19장과 같음 |
| 유효 작용, 유효 퍼텐셜 | effective action, effective potential | |
| 자발적 대칭 깨짐 | spontaneous symmetry breaking | |
| 진공 기댓값 | vacuum expectation value | |
| 겉보기 발산 차수 | superficial degree of divergence | |
| 정규화 | regularization | 상태의 "규격화"(normalization)와 가림 |
| 재규격화, 재규격화군 | renormalization, renormalization group | DECISIONS 7-4 |
| 반대항 | counterterm | |
| 맨 (결합 상수, 질량) | bare | |
| 자르기 | cutoff | "컷오프"는 괄호 병기로 한 번만 |
| 이상 차원 | anomalous dimension | |
| 고정점 | fixed point | |
| 점근적 자유, 점근적 안전성 | asymptotic freedom, asymptotic safety | |
| 관련·한계·무관 연산자 | relevant, marginal, irrelevant operator | |
| 유효 장론 | effective field theory | |
| 맞추기 | matching | |
| 게이지 고정 | gauge fixing | |
| 유령, 반유령 | ghost, antighost | |
| 배경장 방법 | background field method | |
| 진공 편극 | vacuum polarization | |
| 비정상 자기 모멘트 | anomalous magnetic moment | "이상"은 anomaly에만 씀 |
| 이상 | anomaly | |
| 무른 광자 | soft photon | |
| 힉스 기구 | Higgs mechanism | "메커니즘"이라 쓰지 않음 |
| 윅 회전 | Wick rotation | |
| 반사 양수성 | reflection positivity | |
| 마쓰바라 진동수 | Matsubara frequency | |
| 열적 질량 | thermal mass | |
| 대각합 이상 | trace anomaly | |
| 지표 | index | 지수(index of a tensor)와 가림 |
| 눈금 | scale | 재규격화 눈금, 눈금 차원, 눈금 변환 |
| 쌍소멸, 쌍생성 | pair annihilation, pair creation | |
| 붕괴율, 수명, 폭 | decay rate, lifetime, width | |

- 사람 이름은 한글로 적고 처음 한 번 원어를 병기합니다: 파인만 (Feynman), 다이슨 (Dyson), 슈윙거 (Schwinger), 윅 (Wick), 뇌터 (Noether), 셸렌 (Källén), 레만 (Lehmann), 콜먼 (Coleman), 와인버그 (Weinberg), 골드스톤 (Goldstone), 캘런 (Callan), 시만직 (Symanzik), 윌슨 (Wilson), 란다우 (Landau), 와드 (Ward), 다카하시 (Takahashi), 파데예프 (Faddeev), 포포프 (Popov), 슬라브노프 (Slavnov), 테일러 (Taylor), 진-쥐스탱 (Zinn-Justin), 나카니시 (Nakanishi), 라우트루프 (Lautrup), 쿠고 (Kugo), 오지마 (Ojima), 토프트 ('t Hooft), 펠트만 (Veltman), 힉스 (Higgs), 오스터발더 (Osterwalder), 슈라더 (Schrader), 마쓰바라 (Matsubara), 후지카와 (Fujikawa), 아들러 (Adler), 벨 (Bell), 재키브 (Jackiw), 윌링 (Uehling), 베테 (Bethe).
- 콜먼-와인버그 퍼텐셜의 와인버그(E. Weinberg)와 수렴 정리·교재의 와인버그(S. Weinberg)는 둘 다 "와인버그"로 적습니다(앞 책들의 표기). "자르기"는 전자기학 15장의 말이고, 대학원 수리 21장의 "고유 시간 자름"과 같은 뜻입니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

앞 책 다섯 권의 본문에 `data-later="qft"`를 단 콜아웃이 **74곳** 있습니다(저장소의 73곳과, 아직 main에 없는 상대성이론 2장 원고의 1곳. 2027-01-01에 `grep -rn 'data-later="qft"' books --include=*.html`로 셈). 아래 표는 그 전부를 받는 장과 절에 배정한 것입니다. **받는 장은 그 주제를 실제로 다루고, 다루는 자리에서 앞 책의 그 장을 링크합니다.** 8절의 "받는 예고"의 번호가 이 표의 번호입니다.

| 번호 | 앞 책의 자리 | 넘긴 주제 | 받는 곳 |
|---|---|---|---|
| 1 | 전자기학 1장 9절 (예고) | 퍼텐셜을 양자화하려면 게이지 자유를 먼저 다룬다. 쿨롱 게이지의 순간 쿨롱 항 | 4장 6절 |
| 2 | 전자기학 4장 7절 (예고) | 진공 편극은 진공을 유전체로 읽는 것. 먼 곳의 전하는 가려진 값 | 14장 3절, 12장 5절 |
| 3 | 전자기학 5장 7절 (예고) | 자기 모멘트의 단위 \(q/2m\)와 \(g\) 인자 | 13장 6절, 14장 6절 |
| 4 | 전자기학 6장 7절 (예고) | 두 전류가 광자 하나를 주고받는 진폭의 정적 극한(쿨롱 에너지와 자기 에너지) | 13장 6절 |
| 5 | 전자기학 7장 8절 (예고) | 광자의 상태는 헬리시티 \(\pm1\) 둘. 고리 보정이 가로성을 지킴 | 2장 9절, 4장 6절, 14장 2절 |
| 6 | 전자기학 8장 7절 (예고) | 상자 속 모드마다 진동자 하나, 모드 세기. 흑체 복사 | 3장 1절, 20장 4절 |
| 7 | 전자기학 9장 7절 (예고) | 전파 함수는 질량을 넣은 그린 함수이고 파인만 처방을 고른다 | 3장 7절, 6장 7절 |
| 8 | 전자기학 10장 8절 (예고) | 산란 진폭과 단면적의 양자장 정의, 광학 정리. 톰슨과 레일리 산란 | 6장 6절, 6장 8절, 13장 5절, 12장 5절 |
| 9 | 전자기학 11장 7절 (예고) | 작용의 로런츠 불변성, \(p^2 = -m^2\)로 입자 분류, 불변 위상 공간 | 1장 2절, 2장 9절, 6장 6절 |
| 10 | 전자기학 12장 7절 (예고) | \(A_\mu\)와 게이지 자유의 양자화, \(-\tfrac14F^2\), 비가환 \(F\), \(F\tilde F\) | 4장 7절, 13장 1절, 15장 2절, 21장 1절 |
| 11 | 전자기학 13장 7절 (예고) | 뇌터 정리를 내부·로런츠 대칭으로 넓힘. \(\Theta^{\mu\nu}\)와 \(T^{\mu\nu}\)를 벡터장에 | 1장 5절, 1장 6절, 4장 6절 |
| 12 | 전자기학 14장 7절 (예고) | 낮은 에너지 광자를 붙이는 무른 광자 인자와 고전 복사 | 13장 5절, 14장 7절 |
| 13 | 전자기학 15장 7절 (예고) | 자르기를 두고 맨 매개변수를 관측량으로 다시 적는 논리. 전자의 자체 에너지 | 9장 1절, 10장 1절, 14장 4절 |
| 14 | 전자기학 16장 7절 (예고) | \(D_\mu\)와 단위의 약속, 자연 단위와 차원, \(\alpha\) | 1장 7절, 13장 1절, 9장 4절, 12장 3절, 14장 3절 |
| 15 | 대학원 수리 2장 7절 (예고) | 장은 로런츠 군의 표현이고 입자는 기약 표현이다 | 2장 2절 |
| 16 | 대학원 수리 3장 7절 (예고) | \(\mathfrak{su}(2)\oplus\mathfrak{su}(2)\)의 이름표. \(SU(N)\)의 표현 | 2장 2절, 15장 6절 |
| 17 | 대학원 수리 4장 7절 (예고) | 생성자, 구조 상수, 카시미르. 배경장 계산의 색 인자. 깨진 생성자 | 15장 6절, 17장 6절, 18장 3절 |
| 18 | 대학원 수리 5장 5절 (콜아웃) | 감마 행렬의 부호 관례(계량과 반교환자) | 2장 5절, 4장 2절 |
| 19 | 대학원 수리 5장 6절 (콜아웃) | 스핀-통계 정리 | 4장 3절 |
| 20 | 대학원 수리 5장 7절 (예고) | 스피너 표현으로 장을 고름. \(u, v\)의 부스트. 감마 행렬의 대각합 | 2장 5절, 4장 2절, 8장 6절, 13장 4절 |
| 21 | 대학원 수리 7장 6절 (예고) | 양-밀스 작용은 \(\operatorname{tr}F\wedge\star F\), 이상은 \(\operatorname{tr}F\wedge F\) | 15장 2절, 21장 6절 |
| 22 | 대학원 수리 8장 8절 (콜아웃) | 스피너 접속 항의 부호는 감마 관례를 따른다(이 책은 평평한 경우만. 굽은 쪽은 `asymptotic-safety`) | 2장 5절 |
| 23 | 대학원 수리 9장 4절 (콜아웃) | 양-밀스 방정식과 작용 | 15장 2절 |
| 24 | 대학원 수리 9장 6절 (콜아웃) | 순간자 수와 디랙 연산자의 지표 | 21장 6절 |
| 25 | 대학원 수리 9장 7절 (예고) | 접속·곡률의 식을 그대로. BRST 변환은 유령을 매개변수로 한 게이지 변환. 배경 공변 미분 | 15장 1절, 16장 1절, 17장 2절, 21장 6절 |
| 26 | 대학원 수리 11장 4절 (콜아웃) | 자유도가 무한하면 교환 관계의 표현이 유일하지 않다(하그 정리) | 3장 3절, 6장 1절 |
| 27 | 대학원 수리 11장 6절 (예고) | \(i\varepsilon\)은 분해능을 절단의 어느 쪽에서 읽는지. 허수부가 상태를 셈 | 3장 7절, 6장 3절, 19장 1절 |
| 28 | 대학원 수리 12장 2절 (콜아웃) | 장론의 발산은 분포의 곱 | 9장 1절 |
| 29 | 대학원 수리 12장 6절 (예고) | 파인만 전파 함수의 꼴, 미시 인과율, 해석 접속과 차원 정규화, 윅 회전 | 3장 6절, 3장 7절, 9장 4절, 19장 1절 |
| 30 | 대학원 수리 13장 4절 (콜아웃) | 대각합이 발산하는 연산자의 행렬식(\(\operatorname{Tr}\ln\)의 정규화) | 7장 4절, 9장 8절 |
| 31 | 대학원 수리 13장 6절 (예고) | 다이슨 급수와 시간 순서 기호를 장의 상호작용으로 | 6장 1절 |
| 32 | 대학원 수리 14장 6절 (콜아웃) | 리노말론(이름만) | 11장 8절 |
| 33 | 대학원 수리 14장 6절 (예고) | \(\varphi^4\) 섭동 전개와 도형 수의 계승 증가 | 5장 5절, 6장 2절, 10장 7절 |
| 34 | 대학원 수리 15장 7절 (예고) | 자유장은 가우스 적분의 무한 차원 판. 고리 전개 | 5장 3절, 7장 4절 |
| 35 | 대학원 수리 18장 4절 (콜아웃) | \(\int\mathcal D\varphi\)는 격자 적분의 줄임. 연속 극한의 발산과 재규격화 | 5장 1절, 9장 1절, 10장 1절 |
| 36 | 대학원 수리 18장 4절 (콜아웃) | 유클리드와 민코프스키 범함수의 부호 대응 | 5장 2절, 7장 1절, 19장 2절 |
| 37 | 대학원 수리 18장 5절 (콜아웃) | \(\Gamma^{(n)}\)은 1PI 도형의 합 | 7장 2절 |
| 38 | 대학원 수리 18장 7절 (예고) | \(Z\), \(W\), \(\Gamma\)의 민코프스키 판. \(W\)는 연결 도형 | 5장 2절, 6장 2절, 7장 2절 |
| 39 | 대학원 수리 19장 7절 (콜아웃) | 1루프 퍼텐셜의 발산은 상수, \(U''\), \((U'')^2\)뿐 | 7장 6절, 10장 7절 |
| 40 | 대학원 수리 19장 7절 (예고) | 가우스 적분과 1루프 공식을 4차원에. \((\det)^{\pm}\) | 5장 3절, 7장 6절, 8장 8절 |
| 41 | 대학원 수리 20장 7절 (예고) | 그라스만 적분을 디랙장에. 페르미온 고리의 부호. 유령과 BRST. 반주기 조건 | 8장 1절, 8장 5절, 15장 4절, 16장 1절, 20장 2절 |
| 42 | 대학원 수리 21장 5절 (콜아웃) | \(a_{d/2}\)가 이상을 준다(카이랄, 대각합) | 21장 5절, 21장 9절 |
| 43 | 대학원 수리 21장 8절 (예고) | 열핵의 발산 계수를 도형 계산으로 다시. 이상 계산의 \(E\) | 10장 7절, 11장 1절, 21장 5절 |
| 44 | 학부 1장 6절 (콜아웃) | 발산하지만 쓸모 있는 급수(점근 급수로서의 섭동론) | 6장 2절, 10장 7절 |
| 45 | 학부 11장 3절 (콜아웃) | 차원 정규화 | 9장 4절 |
| 46 | 학부 20장 6절 (콜아웃) | 전파 함수와 파인만의 \(i\varepsilon\) | 3장 7절 |
| 47 | 학부 21장 7절 (콜아웃) | 장의 라그랑지안 | 1장 1절, 1장 2절 |
| 48 | 학부 22장 7절 (콜아웃) | 텐서가 아닌 것: 스피너 | 2장 3절 |
| 49 | 양자역학 1장 8절 (예고) | 장의 상태는 켓, 장은 자기수반 연산자. 진공 기댓값 | 3장 3절 |
| 50 | 양자역학 2장 8절 (예고) | 교환 관계에서 좌표 번호를 공간의 점으로 | 3장 2절 |
| 51 | 양자역학 3장 7절 (예고) | 자유장은 파수마다 하나씩 있는 진동자 | 3장 1절, 3장 3절, 6장 1절 |
| 52 | 양자역학 4장 7절 (예고) | 시간 분할을 공간의 점마다 되풀이 | 5장 1절 |
| 53 | 양자역학 5장 7절 (예고) | 회전에 부스트를 더함. 장의 변환 규칙 | 2장 1절 |
| 54 | 양자역학 6장 7절 (예고) | \((A, B)\)를 회전으로 좁히면 클렙시-고든 급수 | 2장 2절 |
| 55 | 양자역학 7장 7절 (예고) | 대칭으로 입자를 분류. 패리티와 시간 반전. 양자에서 깨지는 대칭 | 2장 8절, 2장 9절, 4장 5절, 21장 1절 |
| 56 | 양자역학 8장 7절 (예고) | 램 이동 | 14장 8절 |
| 57 | 양자역학 9장 7절 (예고) | 게이지 변환을 전자의 장에. 게이지 원리와 그 비가환 꼴 | 13장 1절, 15장 1절 |
| 58 | 양자역학 10장 5절 (콜아웃) | \(2s_{1/2}\)과 \(2p_{1/2}\)의 1057.8 MHz. 한 입자 섭동론의 끝 | 14장 8절, 12장 5절 |
| 59 | 양자역학 10장 6절 (예고) | 진공 도형과 연결 도형. 높은 차수 섭동론의 발산 | 5장 6절, 6장 1절, 9장 1절, 14장 8절 |
| 60 | 양자역학 12장 5절 (콜아웃) | 빛이 없어도 원자가 떨어진다: 양자화한 복사장의 자발 방출 | 4장 9절, 13장 3절 |
| 61 | 양자역학 12장 8절 (예고) | 상호작용 묘사에서 \(t_0 \to -\infty\). S 행렬 | 6장 1절, 13장 3절 |
| 62 | 양자역학 13장 5절 (콜아웃) | 장론의 \(S = 1 + i\mathcal T\)와 \(\mathcal M\)의 약속 | 6장 5절, 6장 7절 |
| 63 | 양자역학 13장 7절 (예고) | 단면적과 \(S\)에서 출발해 도형으로. 유카와 퍼텐셜. 낮은 에너지 전개 | 6장 4절, 6장 7절, 12장 4절 |
| 64 | 양자역학 14장 7절 (예고) | 불안정한 입자는 진폭의 극. 눈금의 분리 | 6장 9절, 12장 5절 |
| 65 | 양자역학 15장 7절 (예고) | 여러 입자 상태의 대칭성. 반교환 관계. 유령의 통계 | 3장 3절, 4장 1절, 8장 1절, 16장 3절 |
| 66 | 양자역학 16장 7절 (예고) | 운동량마다 보손·페르미온 모드 하나. 규격화의 관계 | 3장 2절, 4장 2절, 8장 3절 |
| 67 | 양자역학 17장 7절 (콜아웃) | 클라인 계단과 쌍 생성(4장의 문제로 받음) | 4장 2절 |
| 68 | 양자역학 17장 7절 (예고) | \(u_s\), \(v_s\)를 그대로 씀. \(v_s\) 앞은 생성 연산자 | 4장 2절, 13장 3절 |
| 69 | 양자역학 18장 5절 (콜아웃) | 공간이 있으면 \(a \to 0\)이 어렵다: 발산, 재규격화, 흐름 | 9장 1절, 10장 1절, 11장 1절 |
| 70 | 양자역학 18장 7절 (예고) | 유클리드 경로적분을 장의 작용에. 통계역학과의 대응. 유한 온도 | 19장 1절, 19장 7절, 20장 1절 |
| 71 | 양자역학 19장 7절 (예고) | 0+1차원의 생성 범함수와 도형 규칙을 4차원으로 | 5장 3절, 6장 2절, 7장 2절 |
| 72 | 양자역학 20장 7절 (예고) | 0+1차원 fRG의 흐름과 섭동 재규격화군의 대응 | 11장 8절, 12장 2절 |
| 73 | 상대성이론 1장 8절 (예고) | 책 전체가 상대성이론 1장의 부호를 씀(\(p_\mu = (-E, \mathbf p)\), \(e^{ipx}\)). 5-1절 | 1장 2절 |
| 74 | 상대성이론 2장 8절 (예고) | 병진 대칭에서 \(\partial_\mu T^{\mu\nu} = 0\)과 \(P^\nu\). 로런츠 군 | 1장 6절, 2장 1절 |

- 앞 책의 콜아웃이 이 책의 장 번호와 제목을 적어 두었으므로 **장 번호와 제목을 바꾸지 않습니다**(2절).
- 앞 책의 예고 가운데 이 책의 절 배치와 어긋나는 것이 둘 있습니다. (가) 대학원 수리 5장과 전자기학 12장은 감마 행렬의 대각합을 "13장"에서 쓴다고 적었는데, 대각합 공식의 증명은 **8장 6절**이고 13장은 그것을 씁니다. (나) 대학원 수리 18장은 범함수 적분의 연속 극한을 "9·10장"으로 넘겼고, 이 책은 5장 1·8절에서 격자의 뜻을 다시 밝힌 뒤 9·10장에서 발산을 다룹니다. 어느 쪽도 앞 책을 고칠 필요는 없습니다.
- 앞 책의 가이드가 이 책으로 넘긴다고 적은 주제(대학원 수리 GUIDE 6절, 양자역학 GUIDE 6절·11-4절, 전자기학 GUIDE 5-6·5-7·6-3·11-4절)는 모두 위 표의 콜아웃으로 본문에 나타나 있습니다(기획 때 세 가이드에서 `qft`가 든 줄을 모두 읽어 대조). 표에 없는 것이 하나 있습니다: **학부 15장의 푸리에 관례**(\(2\pi\)는 운동량 측도)는 5-1절에 넣었습니다.

### 6-2. 앞 책과 나누는 법

**이미 증명하거나 계산한 것은 다시 하지 않고 링크합니다.** 같은 내용을 이 책의 말로 한두 줄 다시 적을 때는 `box math`를 씁니다(4-3절).

| 주제 | 앞 책이 한 것 | 이 책이 하는 것 |
|---|---|---|
| 범함수 미분, \(Z\)·\(W\)·\(\Gamma\)의 정의와 항등식 | 대학원 수리 18장(유클리드, 격자 위에서 증명): `def-generating-functionals` `def-effective-action` `thm-legendre-effective-action` `thm-gamma2-inverse` `thm-linear-symmetry-effective-action` `eq-schwinger-dyson-general` | 민코프스키 부호의 꼴(5·7장), 도형으로 읽는 법, 4차원의 계산. 증명은 부호가 달라지는 단계만 |
| 가우스 적분, 윅 정리, 1루프 공식 | 대학원 수리 15·19장: `thm-wick-gaussian` `thm-one-loop-effective-action` | 장론의 윅 정리와 대칭 인자(5장), 1루프 퍼텐셜의 4차원 계산(7장) |
| 그라스만 적분, 페르미온 가우스 적분, 초대각합 | 대학원 수리 20장: `def-berezin-integral` `thm-grassmann-gaussian` `thm-fermion-wick` `thm-fermion-coherent-states` | 디랙장의 \(Z\)와 규칙(8장). 그라스만 대수의 증명은 하지 않음 |
| 열핵과 그 계수 | 대학원 수리 21장: `def-laplace-type-operator` `eq-heat-kernel-coefficients` `eq-one-loop-divergences-d4` | 계수를 **쓰는** 계산(9·17·21장). 계수의 유도는 하지 않음 |
| 로런츠 군, 클리퍼드 대수, 스피너 표현 | 대학원 수리 5장: `def-clifford-algebra` `eq-gamma-five` `eq-dirac-equation` | 장의 작용과 쌍선형(2장), 양자화(4장), 대각합 공식(8장) |
| 리 대수, 표현, 카시미르 | 대학원 수리 3·4장 | 색 인자의 실제 계산(15장) |
| 접속과 곡률, 게이지 변환 | 대학원 수리 9장: `eq-gauge-covariant-derivative` `eq-field-strength-components` | 작용, 양자화, 규칙(15장) |
| 분포와 그린 함수, 전파 함수의 해석 구조 | 대학원 수리 12장: `eq-feynman-propagator` `eq-wick-rotation-propagator` | 연산자로 얻는 전파 함수(3장), 고리 적분(9장) |
| 0+1차원의 경로적분, 생성 범함수, 유효 퍼텐셜, fRG | 양자역학 4·18·19·20장: `thm-effective-action-1pi` `thm-effective-potential-energy` `eq-self-energy-qm` | 4차원에서 새로 생기는 것(자외선 발산, 재규격화, 산란). 0+1차원의 예를 되풀이하지 않음 |
| 제2양자화, 진동자의 연산자 | 양자역학 3·16장: `def-creation-annihilation` | 상대론적 규격화와 장의 모드 전개(3·4장) |
| 한 입자 디랙 방정식과 평면파 해 | 양자역학 17장: `eq-dirac-plane-wave-solutions` | 같은 \(u, v\)로 장을 전개(4장) |
| 시간에 기대는 섭동론, 산란 이론, 공명 | 양자역학 12·13·14장 | 장론의 S 행렬, LSZ, 단면적(6장). 비상대론 극한에서 이음 |
| 공변 전자기학, 장의 뇌터 정리, 부호 옮기기 | 전자기학 12·13·16장: `thm-field-invariants` `thm-noether-translation` `eq-conventions-for-qft` `ex-translate-covariant-derivative` | 일반 장의 뇌터 정리(1장), QED(13장) |
| 지수의 위아래, 부호 관례 옮기기, 린들러 좌표 | 상대성이론 1·2장: `thm-signature-translation-rules` `def-rindler-coordinates` | 옮기는 표(5-1절)와 20장 8절 |

- 앞 책의 예제 제목을 훑어 같은 계산을 되풀이하지 않는지 봅니다(11-0절 15). 겹치기 쉬운 곳: 0차원 \(\varphi^4\) 적분의 전개(대학원 수리 14·15장), 비조화 진동자의 진공 도형과 유효 퍼텐셜(양자역학 19장), 그라스만 변수 둘의 적분(대학원 수리 20장), \(S^4\) 위의 열핵(대학원 수리 21장), 수소의 미세 구조(양자역학 8·17장), 톰슨 산란과 복사 반작용(전자기학 10·15장).
- 장을 쓰다가 앞 책에 없는 수학이 필요해지면 이 책 안에서 길게 세우지 않고 보고서에 적습니다(10-5절).

### 6-3. 뒤 책이 가져가는 것

뒤 책의 `plan`(2027-01-01의 `data/books.js`)이 이 책의 장을 가리킵니다. 아래는 뒤 책의 장이 이 책에서 가져갈 것입니다. **굵은 `id`는 뒤 책이 링크할 약속이므로 이름을 바꾸지 않습니다.** 뒤 책은 아직 가목차라 장 번호가 바뀔 수 있습니다.

**『함수적 재규격화군』(`frg`)**

| frg의 장 | 가져가는 것 | 이 책의 장과 `id` |
|---|---|---|
| 5 장론으로서의 통계역학 | 유클리드 작용과 볼츠만 무게의 대응, 부호 사전 | 19장 **`thm-statistical-mechanics-dictionary`** **`thm-minkowski-euclidean-dictionary`** |
| 6 윌슨의 재규격화군 | 운동량 껍질의 1루프 흐름, 관련·무관 연산자 | 12장 **`thm-momentum-shell-flow`** **`def-relevant-marginal-irrelevant`** |
| 7 \(\varepsilon\) 전개와 윌슨-피셔 고정점 | \(\beta\) 함수, 윌슨-피셔 고정점, \(O(N)\) | 11장 **`eq-phi4-beta-function`** **`eq-wilson-fisher-fixed-point`** **`eq-on-beta-function`** |
| 9 윌슨-폴친스키 방정식 | 윌슨의 유효 작용 | 12장 **`def-wilsonian-effective-action`** |
| 10 평균 유효 작용 | \(\Gamma\)의 정의와 1PI, 조절 항의 미리보기 | 7장 **`def-effective-action-minkowski`** **`thm-gamma-generates-1pi`**, 19장 **`def-regulator-term-preview`** **`eq-euclidean-effective-action-sign`** |
| 11 베터리히 방정식 | 1루프 공식 \(\tfrac12\operatorname{Tr}\ln\)(흐름 방정식의 1루프 꼴) | 7장 **`eq-one-loop-effective-action-minkowski`**, 19장 **`eq-euclidean-one-loop-effective-action`** |
| 12 조절 함수 | 자르기·고유 시간 정규화, 적분 공식 | 9장 **`thm-d-dimensional-integrals`** **`eq-proper-time-representation`** |
| 15~17 국소 퍼텐셜 근사 | 유효 퍼텐셜, 콜먼-와인버그, 자발적 대칭 깨짐, 골드스톤 | 7장 **`def-effective-potential-field`** **`thm-coleman-weinberg-one-loop`** **`thm-goldstone`**, 10장 **`eq-msbar-effective-potential`** |
| 18 미분 전개 | 이상 차원 \(\eta = 2\gamma_\varphi\), 장 세기 재규격화 | 11장 **`def-anomalous-dimension`**, 10장 `eq-phi4-field-renormalization-two-loop` |
| 19 꼭짓점 전개 | 1PI 꼭짓점 함수, 자체 에너지, 슈윙거-다이슨 방정식 | 7장 **`def-self-energy-field`**, 5장 **`thm-schwinger-dyson-field`** |
| 20 근사와 오차의 검산 | 섭동 \(\beta\)의 보편 계수, 스킴 의존성 | 11장 **`thm-scheme-independence-beta`** |
| 21 페르미온과 유카와 계 | 페르미온 경로적분, 고리의 부호, 유카와 규칙, 유클리드 페르미온 | 8장 **`thm-fermion-loop-sign`** **`def-yukawa-theory`** **`eq-fermion-one-loop-effective-action`**, 19장 **`eq-euclidean-dirac-action`** |
| 22 게이지 이론의 FRG | 유령, BRST, ST 항등식, 조절 함수가 만드는 수정 항, 배경장 방법, 양-밀스 \(\beta\) | 15장 **`thm-faddeev-popov`** **`eq-ghost-lagrangian`**, 16장 **`thm-brst-nilpotency`** **`thm-slavnov-taylor`** **`eq-zinn-justin-equation`** **`thm-modified-ward-identity-mass`**, 17장 **`thm-background-gauge-invariance`** **`eq-yang-mills-beta-function`** |
| (1부 전체) | 유한 온도와 통계역학의 다리 | 20장 **`thm-matsubara-sum`** **`def-dimensional-reduction`** |

**『점근적 안전성과 양자 중력』(`asymptotic-safety`)**

| 그 책의 장 | 가져가는 것 | 이 책의 장과 `id` |
|---|---|---|
| 2 배경장 방법과 1루프 유효 작용 | 배경장 분해, 배경 게이지 불변성, 요동 연산자와 열핵으로 발산을 읽는 법 | 17장 **`def-background-field-split`** **`thm-background-gauge-invariance`** **`def-fluctuation-operators-yang-mills`** **`thm-yang-mills-heat-kernel-divergence`** |
| 3 대각합 이상 | 평평한 공간의 대각합 이상, 후지카와 방법 | 21장 **`thm-trace-anomaly-flat`** **`thm-fujikawa-jacobian`** **`eq-anomaly-heat-kernel`** |
| 4 중력의 섭동적 양자화 | 재규격화 가능성의 분류, 유효 장론으로서의 중력, 파데예프-포포프와 BRST | 10장 **`thm-renormalizability-power-counting`**, 12장 **`eq-gravity-dimensionless-coupling`** **`eq-eft-power-counting`**, 15장 **`thm-faddeev-popov`**, 16장 **`def-brst-transformation`** |
| 5 와인버그의 점근적 안전성 | 고정점, 관련 방향의 수, 점근적 자유와 안전성의 정의 | 11장 **`def-rg-fixed-point`** **`def-asymptotic-freedom-safety`**, 12장 **`def-relevant-marginal-irrelevant`** |
| 7 중력의 평균 유효 작용 | 배경장 형식, 게이지 고정과 유령의 BRST 꼴, 수정된 항등식 | 16장 **`eq-gauge-fixing-brst-exact`** **`eq-modified-slavnov-taylor-form`**, 17장 **`eq-background-gauge-fixing`** |
| 8·9 아인슈타인-힐베르트 근사 | 열핵 대각합으로 \(\beta\)를 읽는 절차의 본보기 | 17장 **`eq-yang-mills-a2-coefficients`** **`eq-beta-from-background-z`** |
| 13 바일 제곱과 고차 미분 | 유령 극과 반사 양수성, 유니타리성 | 19장 **`def-reflection-positivity`**, 6장 **`thm-optical-theorem-qft`** **`thm-kallen-lehmann`** |
| 14 최소 결합된 물질 | 물질이 \(\beta\)에 주는 몫을 세는 법, 유클리드 페르미온 | 17장 **`eq-matter-beta-contributions`**, 19장 **`def-euclidean-gamma-matrices`** |
| 15 표준 모형과의 결합 | 힉스 기구, \(\lambda\)와 유카와의 흐름, 진공 안정성, QED의 란다우 극 | 18장 **`eq-higgs-mass`** **`eq-higgs-quartic-sm-relation`** **`eq-top-yukawa-quartic-running`**, 14장 **`eq-qed-landau-pole`** |
| 16 표준 모형 너머 | 이상 상쇄 조건 | 21장 **`thm-anomaly-cancellation-sm`** |
| 17 배경 독립성 | 배경 변환과 양자 변환의 구별 | 17장 **`def-background-gauge-transformation`** |
| 18 로런츠 부호와 실시간 흐름 | 윅 회전, 스펙트럼 표현 | 19장 **`def-wick-rotation`**, 6장 **`eq-spectral-representation`** |

**『블랙홀』(`black-holes`)**

| 그 책의 장 | 가져가는 것 | 이 책의 장과 `id` |
|---|---|---|
| 5 운루 효과 | 유클리드 시간의 주기와 온도, 운루 온도, 진공의 위트만 함수 | 20장 **`thm-unruh-temperature`** **`eq-kms-condition`**, 3장 **`eq-wightman-function`** |
| 6 호킹 복사 | 자유장의 모드 전개와 진공의 정의 | 3장 **`eq-scalar-mode-expansion`** **`def-fock-space-field`** |
| 7 블랙홀 열역학 | 분배 함수와 유클리드 경로적분 | 20장 **`def-thermal-partition-function`** |

- 뒤 책의 `plan`이 적은 장 번호: `frg`는 "7·8·11·12·15~17·19장", `asymptotic-safety`는 "12·15~17·21장". 위 표에 따르면 `frg`에는 **5·9·10·20장**, `asymptotic-safety`에는 **6·10·11·14·18·19장**도 더해야 합니다(`books.js`의 뒤 책 `plan.prereq`를 고치자는 제안. 10-2절).
- "다음에 쓰이는 곳" 콜아웃(3절)은 이 표에서 자기 장의 줄을 골라 씁니다.

### 6-4. 링크를 걸 때

- 앞 책으로 가는 링크는 0절의 꼴입니다. **앞 책의 장은 `draft`라 번호가 바뀔 수 있으므로 번호를 쓰지 않고 이름으로** 가리킵니다.
- 같은 대상에 링크를 여러 번 걸지 않습니다. 절마다 처음 한 번이면 충분합니다.
- 뒤 책(`frg`, `asymptotic-safety`, `black-holes`)은 아직 장 파일이 없거나 가목차이므로 **링크하지 않고** 책 이름과 장 번호를 글로만 적습니다: "『함수적 재규격화군』 11장". 그 책의 장 번호가 바뀌면 메인 세션이 `grep`으로 고칩니다.
- 상대성이론 3~15장도 링크하지 않습니다(머리말). 그 책의 내용에 기대야 하는 문장은 `callout deep` 안에만 둡니다.
- 외부 링크는 arXiv 초록 주소(`https://arxiv.org/abs/…`)만 씁니다. 유료 교재는 서지만 적습니다.

## 7. 실험

**본문을 쓰는 동안에는 실험(`assets/sims/`)을 만들지 않습니다.** 장 파일에는 `data-sim`을 넣지 않고, 실험이 들어갈 만한 자리를 보고서에 적습니다. 실험은 책이 다 쓰인 뒤 메인 세션이 따로 맡깁니다(opus/high, 10-1절. 쓰기 전에 `docs/SIM-PITFALLS.md`를 읽습니다). 이해에 꼭 필요한 곳에만 둡니다. 후보는 다음과 같습니다.

| 후보 id | 장 | 보여 주는 것 | 조절하는 것 |
|---|---|---|---|
| `qft-chain-to-field` | 1 | 용수철 사슬의 기준 모드와 분산 관계가 연속 극한으로 가는 모습 | 질점의 수, 질량 항 |
| `qft-mexican-hat` | 1, 7 | \(O(2)\) 퍼텐셜의 단면과 작은 진동의 두 방향(지름, 골드스톤). 1루프 보정을 켜고 끔 | \(\lambda\), \(v\), 눈금 \(\mu\) |
| `qft-propagator-contour` | 3 | \(k^0\) 평면의 극과 윤곽. 지연·선행·파인만 전파 함수의 받침 | \(i\varepsilon\)의 부호, 윤곽 |
| `qft-wick-pairings` | 5 | \(2n\)점의 짝짓기와 도형, 대칭 인자 | 점의 수, 꼭짓점의 수 |
| `qft-effective-potential` | 7, 20 | 트리와 1루프 유효 퍼텐셜, 온도를 올리면 대칭이 회복됨 | \(m^2\), \(\lambda\), \(T\) |
| `qft-regulators` | 9 | 거품 적분의 피적분 함수를 세 정규화로. 로그의 계수는 같음 | 자르기 \(\Lambda\), \(d\) |
| `qft-rg-flow` | 11, 12 | \((\tilde m^2, \lambda)\) 평면의 흐름과 고정점. \(d\)를 4에서 3으로 | \(\varepsilon\), \(N\), 출발점 |
| `qft-running-couplings` | 14, 15 | \(\alpha(\mu)\)와 \(\alpha_s(\mu)\)의 흐름, 란다우 극과 점근적 자유 | 맛깔 수, 출발 값 |
| `qft-ee-mumu` | 13 | \(1 + \cos^2\theta\) 분포와 질량 효과 | \(\sqrt s\) |
| `qft-beta-shares` | 17 | 양-밀스 \(\beta\)의 몫(벡터, 유령, 페르미온, 스칼라)을 쌓은 막대 | \(N\), \(n_f\), \(n_s\) |
| `qft-landau-spectral-flow` | 21 | 가장 낮은 란다우 준위에서 \(\mathbf E\)가 입자를 한 방향으로 미는 모습 | \(E\), \(B\) |

- 실험의 물리는 장의 코드 상자와 같은 식을 씁니다. 새 식을 실험에서 처음 쓰지 않습니다.
- 그림으로 충분한 것은 그림으로 둡니다(4-5절). 위 후보 가운데 앞의 넷과 `qft-rg-flow`가 우선입니다.

## 8. 장별 정보

장을 병렬로 쓰기 위한 정보입니다. 장을 맡은 에이전트는 자기 장의 항목과 선수 장의 항목을 읽습니다.

- **절**: 장 파일의 `<h2>` 제목입니다. `books.js`의 `desc`와 같습니다. 번호 목록은 그 절이 다룰 것입니다.
- **선수 장**: **굵게 쓴 장**은 결과에 크게 기대는 장이고, 그 장이 끝난 뒤에 쓰기 시작합니다(10-3절의 묶음). "링크만"인 장은 8절의 계획 `id`로 링크만 겁니다(같은 묶음이거나 뒤 묶음일 수 있음). 앞 책의 `id`는 0절 표에 있습니다.
- **`id`**: 이 장이 만드는 미리 정한 `id`입니다. 모두 만들고 이름을 바꾸지 않습니다(4-4절).
- **손 계산·코드**: `→`의 왼쪽이 손 계산, 오른쪽이 그것을 다시 계산하고 넓히는 코드입니다. **기대 값**에 ★를 붙인 것은 기획 때 두 가지 방법으로, ☆는 한 가지 방법이나 손으로 확인한 것입니다. "확인 필요"는 기억한 값이거나 문헌 값입니다(9절).
- **증명 수준**: 1-3절의 **B와 C만** 적습니다. 여기에 없는 유도는 모두 A(완전 유도)이고, 앞 책이 증명한 정리는 링크입니다.
- **받는 예고**: 앞 책이 이 장으로 넘긴 주제입니다(6-1절의 번호).
- **경계**: 이 장에서 하지 않는 것, 다른 장·다른 책과 나누는 법, 분량이 넘칠 때 덜어 낼 순서입니다.
- **유도 중심**: "예"인 장은 검토를 한 단계 올립니다(fable/high → fable/xhigh).

**꿰는 예 A: 실수 스칼라 \(\varphi^4\).** \(\mathcal L = -\tfrac12(\partial\varphi)^2 - \tfrac12m^2\varphi^2 - \tfrac\lambda{24}\varphi^4\). 1·3·5·6·7·9·10·11·12·19·20장이 함께 씁니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 규칙 | 선 \(-i/(k^2 + m^2 - i\varepsilon)\), 꼭짓점 \(-i\lambda\) | 6 |
| 대칭 인자 | 진공 도형: 8자 \(\tfrac18\); \(O(\lambda^2)\) 연결 \(\tfrac1{16}\), \(\tfrac1{48}\). 두 점: 올챙이 \(\tfrac12\); \(O(\lambda^2)\) \(\tfrac14\), \(\tfrac14\), 해넘이 \(\tfrac16\). 네 점 1루프: 채널마다 \(\tfrac12\) | 5, 6, 10 |
| 0차원 장난감(\(S = \tfrac12\varphi^2 + \tfrac\lambda{24}\varphi^4\)) | \(\ln(Z/Z_0) = -\tfrac\lambda8 + \tfrac{\lambda^2}{12} + \dots\), \(\langle\varphi^2\rangle = 1 - \tfrac\lambda2 + \tfrac23\lambda^2 + \dots\) ★ | 5 (대학원 수리 14·15장 링크) |
| 트리 산란 | \(\mathcal M = -\lambda\). 질량 0에서 \(\sigma = \lambda^2/(32\pi s)\) ☆ | 6 |
| 기본 적분(\(d = 4 - \varepsilon\), \(\overline{\mathrm{MS}}\)) | \(I_1(D) = \tfrac{D}{16\pi^2}[-\tfrac2\varepsilon + \ln\tfrac{D}{\mu^2} - 1]\), \(I_2(D) = \tfrac{1}{16\pi^2}[\tfrac2\varepsilon - \ln\tfrac{D}{\mu^2}]\) ★ | 9, 10 |
| 자르기 | \(I_2 = \tfrac{1}{16\pi^2}[\ln\tfrac{\Lambda^2}{D} - 1]\)(\(\Lambda^2 \gg D\)) ★. \(d = 3\)의 차원 정규화: \(I_1 = -\sqrt D/4\pi\)(선형 발산이 보이지 않음) ☆ | 9 |
| 1루프 | \(\Sigma = \tfrac\lambda2I_1(m^2)\). \(\mathcal M = -\lambda - \tfrac{\lambda^2}{32\pi^2}\sum_{s,t,u}\int_0^1dx\ln\tfrac{m^2 - x(1 - x)s_i - i\varepsilon}{\mu^2}\)(\(\overline{\mathrm{MS}}\)). \(\operatorname{Im}\mathcal M(\theta = 0) = \tfrac{\lambda^2}{32\pi}\sqrt{1 - 4m^2/s}\) ☆ | 6, 10 |
| 재규격화 상수 | \(Z_\varphi = 1\), \(Z_m = 1 + \tfrac{\lambda}{16\pi^2\varepsilon}\), \(Z_\lambda = 1 + \tfrac{3\lambda}{16\pi^2\varepsilon}\) ★. 2루프 \(Z_\varphi = 1 - \tfrac{\lambda^2}{12(16\pi^2)^2\varepsilon}\)(확인 필요) | 10 |
| RG | \(\beta = \tfrac{3\lambda^2}{16\pi^2}\) ★, \(\gamma_m = \tfrac{\lambda}{32\pi^2}\) ★, \(\gamma_\varphi = \tfrac{\lambda^2}{12(16\pi^2)^2}\), 2루프 \(\beta\)의 다음 항 \(-\tfrac{17}{3}\tfrac{\lambda^3}{(16\pi^2)^2}\)(둘 다 확인 필요). \(\lambda(\mu) = \lambda_0/[1 - \tfrac{3\lambda_0}{16\pi^2}\ln\tfrac\mu{\mu_0}]\), \(\lambda_0 = 1\)이면 극이 \(\ln(\mu/\mu_0) = 16\pi^2/3 = 52.64\) | 11 |
| \(d = 4 - \varepsilon\) | \(\beta = -\varepsilon\lambda + \tfrac{3\lambda^2}{16\pi^2}\), 윌슨-피셔 \(\lambda_* = \tfrac{16\pi^2}{3}\varepsilon\), \(\beta'(\lambda_*) = +\varepsilon\), \(1/\nu = 2 - \tfrac\varepsilon3\), \(\eta = \tfrac{\varepsilon^2}{54}\)(\(\eta\)는 확인 필요) | 11 |
| 유효 퍼텐셜 | \(M^2(\phi) = m^2 + \tfrac\lambda2\phi^2\). \(\overline{\mathrm{MS}}\): \(V_1 = \tfrac{M^4}{64\pi^2}(\ln\tfrac{M^2}{\mu^2} - \tfrac32)\) ★. 자르기: \(\tfrac{\Lambda^2M^2}{32\pi^2} + \tfrac{M^4}{64\pi^2}(\ln\tfrac{M^2}{\Lambda^2} - \tfrac12)\) ★. 질량 없는 꼴의 상수 \(-\tfrac{25}{6}\) ★ | 7, 10, 11 |
| 운동량 껍질 | \(\dfrac{dm^2}{d\ln\Lambda} = -\dfrac{\lambda}{16\pi^2}\dfrac{\Lambda^4}{\Lambda^2 + m^2}\), \(\dfrac{d\lambda}{d\ln\Lambda} = \dfrac{3\lambda^2}{16\pi^2}\dfrac{\Lambda^4}{(\Lambda^2 + m^2)^2}\) ☆ | 12 |
| 유클리드 전파 함수 | \(\Delta_{\mathrm E}(r) = \tfrac{m}{4\pi^2r}K_1(mr)\), \(r \to 0\)에서 \(\tfrac{1}{4\pi^2r^2}\). \(mr = 1\)이면 \(0.015246\,m^2\) ★ | 3, 19 |
| 유한 온도 | \(m_{\mathrm{th}}^2 = \tfrac{\lambda T^2}{24}\) ★. 자유 에너지 밀도 \(-\tfrac{\pi^2T^4}{90}\) ★. 높은 온도 전개 \(J_B(y^2) = -\tfrac{\pi^4}{45} + \tfrac{\pi^2}{12}y^2 - \tfrac\pi6y^3 - \tfrac{y^4}{32}\ln\tfrac{y^2}{a_b}\), \(a_b = 16\pi^2e^{3/2 - 2\gamma}\)(\(y = 0.3\)에서 수치 적분과 \(2\times10^{-7}\)까지 같음 ☆) | 20 |
| 꼬임(1+1차원, \(V = \tfrac\lambda{24}(\varphi^2 - v^2)^2\)) | \(\varphi = v\tanh(\tfrac12mx)\), \(m^2 = \tfrac13\lambda v^2\), 에너지 \(2m^3/\lambda\) ★ | 1 |

**꿰는 예 B: \(O(N)\) 선형 시그마 모형.** \(\mathcal L = -\tfrac12\partial\varphi_i\partial\varphi_i - \tfrac\lambda{24}(\varphi_i\varphi_i - v^2)^2\)(깨진 꼴). 깨지지 않은 꼴은 \(-\tfrac12m^2\varphi_i\varphi_i - \tfrac\lambda{24}(\varphi_i\varphi_i)^2\)이고 \(m^2 = -\tfrac16\lambda v^2\)로 이어집니다. 1·7·11·18·20장이 함께 씁니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 진공과 질량 | \(\langle\varphi\rangle = (0, \ldots, 0, v)\). 지름 방향 \(m_h^2 = \tfrac13\lambda v^2\) 하나, 골드스톤 \(N - 1\)개(질량 0). 깨지지 않은 대칭 \(O(N - 1)\) | 1, 7, 18 |
| 장에 기대는 질량 | \(M_h^2(\phi) = m^2 + \tfrac\lambda2\phi^2\)(1개), \(M_G^2(\phi) = m^2 + \tfrac\lambda6\phi^2\)(\(N - 1\)개). 최솟값에서 \(M_G^2 = 0\) | 7, 20 |
| 1루프 퍼텐셜 | \(V_1 = \tfrac{1}{64\pi^2}\big[M_h^4(\ln\tfrac{M_h^2}{\mu^2} - \tfrac32) + (N - 1)M_G^4(\ln\tfrac{M_G^2}{\mu^2} - \tfrac32)\big]\) | 7, 10 |
| RG | \(\beta = \tfrac{(N + 8)\lambda^2}{48\pi^2}\) ★. \(\tfrac{dm^2}{d\ln\mu} = \tfrac{(N + 2)\lambda}{48\pi^2}m^2\). \(\lambda_* = \tfrac{48\pi^2\varepsilon}{N + 8}\), \(1/\nu = 2 - \tfrac{N + 2}{N + 8}\varepsilon\) ☆ | 11 |
| 유한 온도 | \(m_{\mathrm{th}}^2 = \tfrac{(N + 2)\lambda T^2}{72}\), \(T_c^2 = \tfrac{12v^2}{N + 2}\)(높은 온도의 앞선 항) ☆ | 20 |
| 표준 모형과의 대응(\(N = 4\)) | \(H^\dagger H = \tfrac12\varphi_i\varphi_i\), \(\lambda = 6\lambda_H\). \(m_H = 125.09\), \(v = 246.22\) GeV에서 \(\lambda = 0.7743\) ★ | 18 |

**꿰는 예 C: QED.** \(\mathcal L = -\tfrac14F^2 + i\bar\Psi\gamma^\mu D_\mu\Psi - m\bar\Psi\Psi\), \(D_\mu = \partial_\mu - iqA_\mu\), 전자 \(q = -e\). 4·8·13·14·21장이 함께 씁니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 규칙 | 꼭짓점 \(iq\gamma^\mu\), 광자 선과 페르미온 선은 5-1절 | 13 |
| \(e^+e^- \to \mu^+\mu^-\)(질량 0) | \(\tfrac14\sum\lvert\mathcal M\rvert^2 = e^4(1 + \cos^2\theta)\) ★, \(\sigma = \tfrac{4\pi\alpha^2}{3s} = 86.85\ \mathrm{nb}/s[\mathrm{GeV}^2]\). 질량이 있으면 \(\sigma = \tfrac{4\pi\alpha^2}{3s}\sqrt{1 - \tfrac{4m_\mu^2}{s}}\,(1 + \tfrac{2m_\mu^2}{s})\)(확인 필요) | 13 |
| 스칼라 쌍 | \(\sigma = \tfrac{\pi\alpha^2}{3s}\beta^3\)(높은 에너지에서 뮤온의 \(\tfrac14\). 확인 필요) | 13 |
| 콤프턴 | 낮은 에너지에서 \(\sigma_{\mathrm T} = \tfrac{8\pi}{3}r_e^2 = 0.6652\) b. 클라인-니시나 식은 집필자가 유도(확인 필요) | 13 |
| 진공 편극 | \(\Pi(k^2) = \tfrac{e^2}{2\pi^2}\int_0^1dx\,x(1 - x)\ln\tfrac{m^2 + x(1 - x)k^2}{\mu^2}\) ★, \(Z_3 = 1 - \tfrac{e^2}{6\pi^2\varepsilon}\) ★ | 14 |
| 흐르는 전하 | \(\beta(e) = \tfrac{e^3}{12\pi^2}\) ★. \(\alpha^{-1}(\mu) = \alpha^{-1}(m) - \tfrac{2}{3\pi}\ln\tfrac\mu m\). 전자만으로 \(\alpha^{-1}(m_Z) = 134.47\), 세 렙톤 132.20(측정에 맞춘 값은 강입자까지 넣어 약 128. 확인 필요) | 14 |
| 윌링 | \(2s\) 준위 \(-\tfrac{4\alpha^5m}{15\pi n^3} = -27.13\) MHz ☆ | 14 |
| 자기 모멘트 | \(F_2(0) = \tfrac\alpha{2\pi} = 0.001\,161\,41\)(측정 \(a_e = 0.001\,159\,652\,180\,59\)) | 14 |
| 상수 | \(Z_1 = Z_2 = 1 - \tfrac{e^2}{8\pi^2\varepsilon}\), \(Z_m = 1 - \tfrac{e^2}{2\pi^2\varepsilon}\)(파인만 게이지. 확인 필요). 일반 \(\xi\)에서 \(Z_2 = 1 - \tfrac{\xi e^2}{8\pi^2\varepsilon}\)(확인 필요) | 14 |
| 이상 | \(\partial_\mu j_5^\mu = \tfrac{e^2}{2\pi^2}\mathbf E\cdot\mathbf B\)(\(m = 0\)) ★. \(\Gamma(\pi^0 \to \gamma\gamma) = 7.75\) eV | 21 |

**꿰는 예 D: \(SU(N)\) 양-밀스와 페르미온.** \(\mathcal L = -\tfrac14F^a_{\mu\nu}F^{a\mu\nu} + i\bar\Psi\gamma^\mu D_\mu\Psi\), 게이지 고정과 유령은 5-1절 (라). 15·16·17·18·21장이 함께 씁니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 색 인자 | \(SU(2)\): \(C_F = \tfrac34\), \(C_A = 2\). \(SU(3)\): \(C_F = \tfrac43\), \(C_A = 3\). \(T_F = \tfrac12\). \(f^{acd}f^{bcd} = N\delta^{ab}\), \(T^aT^bT^a = (C_F - \tfrac12C_A)T^b\) ★ | 15 |
| 요동 연산자(배경 게이지 \(\xi = 1\), 유클리드) | 벡터 \((\Delta_{\mathrm{vec}})^{ab}_{\mu\nu} = -(\bar D^2)^{ab}\delta_{\mu\nu} + 2gf^{abc}\bar F^c_{\mu\nu}\)(\(= -2\Omega_{\mu\nu}\), 17장이 두 방법으로 확인 ★), 유령 \(-\bar D^2\) | 17 |
| 열핵 | \(\operatorname{tr}E^2 = 4C_A\bar F^2\), 벡터 \(\operatorname{tr}a_2 = \tfrac53C_A\bar F^2\)(\(= 2C_A - \tfrac4{12}C_A\)), 유령 \(\operatorname{tr}a_2 = -\tfrac1{12}C_A\bar F^2\), \(\tfrac12a_2^{\mathrm{vec}} - a_2^{\mathrm{gh}} = \tfrac{11}{12}C_A\bar F^2\). \(\bar F^2 = g^2\bar F^a_{\mu\nu}\bar F^a_{\mu\nu}\) ★(\(SU(2)\), \(SU(3)\)의 수반 행렬로) | 17 |
| \(\beta\) 함수 | \(\beta = -\tfrac{g^3}{16\pi^2}[\tfrac{11}3C_A - \tfrac43T_Fn_f]\). 몫: 벡터 \(\tfrac{10}{3}\), 유령 \(\tfrac13\) ★. 스핀으로 나누면 \(\tfrac{11}{3} = 4 - \tfrac13\)(상자성 − 반자성) ★ | 15, 17 |
| 보통 게이지(파인만)의 극 | 글루온 고리 \(\tfrac{19}{12}k^2\eta_{\mu\nu} - \tfrac{11}{6}k_\mu k_\nu\), 유령 고리 \(\tfrac1{12}k^2\eta_{\mu\nu} + \tfrac16k_\mu k_\nu\)(공통 인수 \(\tfrac{g^2C_A\delta^{ab}}{16\pi^2}\tfrac2\varepsilon\), 전체 부호는 \(\Pi^{\mu\nu}\)의 정의를 따름). 합 \(\tfrac53(k^2\eta_{\mu\nu} - k_\mu k_\nu)\). **확인 필요**(기억한 값. 합이 가로라는 것만 일관) | 15 |
| \(\alpha_s\) | 1루프 \(n_f = 5\): \(\alpha_s(m_Z) = 0.118\)에서 \(\alpha_s(10\ \mathrm{GeV}) = 0.1731\), \(\Lambda^{(5)} = 0.088\) GeV | 15, 17 |
| 이상 상쇄(한 세대, 왼손 바일로) | \(Q_L(3, 2, \tfrac16)\), \(u^c(\bar3, 1, -\tfrac23)\), \(d^c(\bar3, 1, \tfrac13)\), \(L(1, 2, -\tfrac12)\), \(e^c(1, 1, 1)\): \(\sum Y = 0\), \(\sum Y^3 = 0\), \(SU(2)^2U(1)\): \(3\cdot\tfrac16 - \tfrac12 = 0\), \(SU(3)^2U(1)\): \(2\cdot\tfrac16 - \tfrac23 + \tfrac13 = 0\) ☆ | 21 |
| 전기약 | \(m_W = \tfrac12gv\), \(m_Z = \tfrac12\sqrt{g^2 + g'^2}\,v\), \(e = g\sin\theta_W\). 트리 값 \(g = 0.6528\), \(g' = 0.3500\), \(\sin^2\theta_W = 0.2233\) ★ | 18 |

### 1부 고전장론과 자유장

#### 01 장의 고전역학

**기준 장입니다.** 단독으로 먼저 쓰고 사용자가 확인합니다(10-3절). 목표: 독자가 \((-,+,+,+)\)로 쓴 라그랑지안을 보고 에너지가 양수인지, 어느 항이 질량이고 어느 항이 상호작용인지, 결합 상수의 차원이 무엇인지 바로 읽게 되는 것.

- **절**:
  1. **점에서 장으로**: 용수철로 이은 사슬의 연속 극한에서 라그랑지안 밀도가 나옵니다. 격자 분산 \(\omega^2 = m^2 + \tfrac{4}{a^2}\sin^2\tfrac{ka}{2}\)와 연속 극한 \(\omega^2 = k^2 + m^2\). 학부 21장 `eq-field-euler-lagrange` 링크.
  2. **작용 원리와 장 방정식**: 부호 \(-\tfrac12\partial^\mu\varphi\partial_\mu\varphi\)가 왜 맞는지(운동 에너지가 양수), 오일러-라그랑주 방정식, 경계 항, 클라인-고든 방정식과 그 해. \((+,-,-,-)\)로 옮기는 표.
  3. **자연 단위와 차원 세기**: \(\hbar = c = 1\), 질량 차원, \(d\)차원에서 \([\varphi]\), \([\lambda_n]\)의 표. 결합 상수의 차원이 양수·0·음수인 항의 이름(12장의 복선)을 한 문단.
  4. **해밀턴 형식과 에너지**: \(\pi = \dot\varphi\), \(\mathcal H\), 푸아송 괄호(3장의 교환 관계로 가는 길). 에너지의 양수성과 안정성.
  5. **뇌터 정리**: 연속 대칭과 보존 전류(증명). 복소 스칼라의 \(U(1)\), \(O(N)\). 대칭이 전체 미분만큼만 변하는 경우.
  6. **에너지-운동량 텐서와 각운동량**: 병진에서 \(T^{\mu\nu}\), 로런츠 변환에서 \(M^{\mu\nu\rho}\), 벨린판테 대칭화. 전자기학 13장의 결과 링크. 힐베르트 정의는 `callout deep`(상대성이론 7장, 점근적 안전성).
  7. **내부 대칭과 게이지장 결합**: 위상 대칭을 국소로 올리면 \(D_\mu = \partial_\mu - iqA_\mu\). 스칼라 전기역학의 고전 작용과 전류. 전자기학 16장 링크.
  8. **퍼텐셜과 대칭 깨짐의 고전 그림**: 이중 우물과 멕시코 모자, 진공 다양체, 작은 진동의 질량 행렬(꿰는 예 B), 1+1차원 꼬임 해.
- **선수 장**: 없음. 학부 21장, 전자기학 11·13·16장, 상대성이론 1·2장은 링크
- **`id`**: `def-lagrangian-density` `eq-scalar-field-lagrangian` `eq-klein-gordon-field-equation` `thm-field-euler-lagrange-covariant` `def-mass-dimension-counting` `eq-field-mass-dimensions` `eq-coupling-mass-dimension` `def-conjugate-momentum-field` `eq-scalar-hamiltonian-density` `thm-noether-field-theory` `eq-noether-current-general` `eq-u1-scalar-current` `eq-canonical-energy-momentum-tensor` `eq-scalar-stress-tensor` `thm-belinfante-tensor` `eq-field-angular-momentum-density` `def-gauge-covariant-derivative-scalar` `eq-scalar-qed-lagrangian` `eq-scalar-qed-current` `def-on-sigma-model` `eq-on-broken-potential` `eq-on-classical-masses` `ex-kink-solution` `eq-kink-energy`
- **손 계산·코드**:
  - `calc-chain-normal-modes`(질점 3개 고리의 기준 진동수) → `code-chain-continuum-limit`(질점 64개의 고유 진동수를 행렬로 구해 격자 분산, 연속 분산과 비교). 기대 값: \(N = 3\), \(a = 1\), \(m = 0\)에서 \(\omega^2 = 0, 3, 3\).
  - `calc-on-mass-matrix`(\(O(2)\) 퍼텐셜의 헤세 행렬: 고유값 \(\tfrac13\lambda v^2\), 0) → `code-on-mass-matrix`(\(N = 4\)에서 수치 헤세 행렬, 진공을 돌려도 고유값이 같음, 꼬임의 에너지 수치 적분). 기대 값: 꼬임 에너지 \(2m^3/\lambda\) ★.
- **증명 수준**: 모두 A
- **받는 예고**(6-1절의 번호): 9, 11, 14, 47, 73, 74
- **문제 방향**: 사인-고든 방정식, 복소 스칼라의 전하와 에너지, \(\varphi^3\)의 차원(6차원), 벨린판테 텐서를 맥스웰장에(전자기학 13장과 대조), 눈금 변환의 전류와 \(T^\mu{}_\mu\)(21장으로), 부호 옮기기.
- **경계**: 스피너와 벡터장의 라그랑지안은 2장. 양자화는 3장. 자발적 깨짐의 양자 보정과 골드스톤 정리의 증명은 7장. 굽은 시공간은 하지 않습니다. 넘치면 꼬임 해를 문제로.
- **그림·실험**: 사슬과 장, 이중 우물과 멕시코 모자의 단면, 꼬임의 모양과 에너지 밀도, 뇌터 전류의 흐름. 실험 후보는 7절.
- **함정**: \(T^{\mu\nu}\)의 부호는 5-1절(\(T^{00} > 0\))로 확인합니다. \(J^0\)의 부호는 양의 진동수 해에서 \(q\)와 같아야 합니다.
- **유도 중심**: 아니오

#### 02 로런츠 군의 표현과 장

- **절**:
  1. **로런츠 군과 푸앵카레 군**: 생성자와 교환 관계(대학원 수리 5장 링크), 장의 변환 규칙 \(U^{-1}\varphi_a(x)U = S_a{}^b\varphi_b(\Lambda^{-1}x)\), 능동·수동의 구별.
  2. **\((A, B)\) 표현과 장의 목록**: \(N_i = \tfrac12(J_i - iK_i)\), \(N_i^\dagger = \tfrac12(J_i + iK_i)\)로 \(\mathfrak{su}(2)\oplus\mathfrak{su}(2)\). \((0,0)\), \((\tfrac12,0)\), \((0,\tfrac12)\), \((\tfrac12,\tfrac12)\), \((1,0)\oplus(0,1)\)과 회전으로 좁힐 때의 스핀(양자역학 6장 링크).
  3. **왼손과 오른손 바일 스피너**: 점 없는 지수와 점 있는 지수, \(\varepsilon_{ab}\), \(\sigma^\mu_{a\dot a}\), 불변 쌍선형 \(\psi\chi\), \((\tfrac12,\tfrac12)\)이 벡터라는 것.
  4. **바일장의 라그랑지안과 마요라나 질량**: \(i\psi^\dagger\bar\sigma^\mu\partial_\mu\psi\), 질량 항 \(-\tfrac12m(\psi\psi + \psi^\dagger\psi^\dagger)\), 에르미트성과 부호.
  5. **디랙장과 감마 행렬**: 바일 둘을 묶은 4성분, \(\mathcal L = i\bar\Psi\gamma^\mu\partial_\mu\Psi - m\bar\Psi\Psi\), 쌍선형 공변량 16개, 카이랄 사영과 카이랄 대칭. 양자역학 17장의 한 입자 방정식과의 관계.
  6. **마요라나장과 전하 켤레**: 전하 켤레 행렬 \(C\), \(\Psi^{\mathrm C}\), 마요라나 조건.
  7. **벡터장: 프로카와 맥스웰**: \((\tfrac12,\tfrac12)\) 장의 작용, 자유도 세기(3과 2), 게이지 불변성이 왜 필요한가.
  8. **이산 대칭 P, C, T**: 고전 장의 변환과 쌍선형의 변환 표. 양자역학 7장의 반유니타리 연산자 링크.
  9. **위그너의 분류: 질량과 스핀**: 작은 군, 파울리-루반스키 벡터(\(W^2 = m^2s(s + 1)\)), 질량 없는 입자의 헬리시티. 콜먼-맨둘라 정리는 콜아웃(C).
- **선수 장**: 01(링크만). 대학원 수리 2·3·5장, 양자역학 5·6·7·17장, 전자기학 7·11장은 링크
- **`id`**: `eq-field-lorentz-transformation` `def-ab-representation` `eq-lorentz-su2-su2-generators` `thm-field-representation-list` `def-weyl-spinor-fields` `eq-spinor-invariant-product` `eq-sigma-matrices-index` `eq-weyl-lagrangian` `eq-majorana-mass-term` `def-dirac-field` `eq-dirac-lagrangian` `eq-dirac-field-equation` `thm-dirac-bilinears` `eq-chiral-projectors-field` `def-charge-conjugation-matrix` `def-majorana-field` `eq-proca-lagrangian` `eq-proca-equation` `thm-vector-degrees-of-freedom` `thm-discrete-bilinear-table` `def-pauli-lubanski-vector` `thm-one-particle-classification` `eq-pauli-lubanski-casimir`
- **손 계산·코드**:
  - `calc-weyl-boost`(왼손 스피너를 \(z\)축으로 \(\eta = \ln3\) 부스트: \(e^{\mp\eta/2}\) 인자, \(S^{-1}\gamma^\mu S = \Lambda^\mu{}_\nu\gamma^\nu\)의 한 성분) → `code-lorentz-representations`(\((\tfrac12,0)\), \((0,\tfrac12)\), \((\tfrac12,\tfrac12)\)의 생성자 행렬을 만들어 교환 관계, 카시미르, \((\tfrac12,\tfrac12)\)과 벡터 표현의 닮음 변환을 확인). 기대 값: \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\), \(\gamma_5 = \mathrm{diag}(-1,-1,1,1)\) ★.
  - `calc-proca-degrees`(프로카 방정식에서 \(\partial_\mu A^\mu = 0\)이 나오고 정지틀에서 편극 셋) → `code-bilinear-transformations`(16개 쌍선형이 부스트와 회전에서 스칼라·벡터·텐서로 변하는지 숫자 스피너로, 패리티의 부호 표). 기대 값: \(\bar\Psi\Psi\)와 \(\bar\Psi\gamma_5\Psi\)는 불변, \(\bar\Psi\gamma^\mu\Psi\)는 \(\Lambda\)로.
- **증명 수준**: C: 콜먼-맨둘라. B: 위그너 분류의 질량 없는 경우(연속 스핀 표현을 버리는 이유는 진술)
- **받는 예고**(6-1절의 번호): 5, 9, 15, 16, 18, 20, 22, 48, 53, 54, 55, 74
- **문제 방향**: \((1,0)\)이 자기쌍대 텐서임, \(\sigma^\mu\) 항등식, 디랙 라그랑지안의 실수성, 마요라나 표현, 질량 있는 스핀 1의 편극 합(4장으로), 부호 옮기기(\(\bar\psi(i{\mathrlap{/}\partial} - m)\psi\)).
- **경계**: 감마 행렬의 대수와 \(SL(2,\mathbb C)\)는 대학원 수리 5장이 증명했으므로 `box math`로 링크. 한 입자 디랙 방정식의 풀이는 양자역학 17장. 양자화는 4장. 대각합 기술은 8장. 2성분 표기는 이 장에서만 쓰고 넘치면 6절을 줄입니다.
- **그림·실험**: \((A, B)\) 표의 격자, 헬리시티와 카이랄성, 작은 군의 궤도(질량 껍질과 빛원뿔).
- **함정**: 스피너 지수의 올림·내림 부호(\(\varepsilon^{12} = +1\)인지)를 장 첫머리에 고정합니다. 대학원 수리 5장의 \(S^{\mu\nu} = \tfrac i4[\gamma^\mu, \gamma^\nu]\)와 어긋나지 않게 합니다.
- **유도 중심**: 예

#### 03 스칼라장의 정준 양자화

- **절**:
  1. **장은 진동자의 모임이다**: 상자 속 모드마다 진동자 하나(양자역학 3·16장 링크), 모드 세기(전자기학 8장).
  2. **등시간 교환 관계와 모드 전개**: \([\varphi, \pi] = i\delta^3\), \(\widetilde{dk}\), 규격화 약속과 양자역학 16장·Peskin과의 관계.
  3. **포크 공간과 입자**: \(H = \int\widetilde{dk}\,\omega\,a^\dagger a\), \(P^\mu\), 한 입자 상태의 규격화, 보스 통계(양자역학 15장). 자유도가 무한할 때의 표현의 비유일성은 콜아웃(대학원 수리 11장).
  4. **진공 에너지와 카시미르 효과**: 영점 에너지, 정규 순서, 1+1차원 디리클레 벽 사이의 \(-\pi/24L\), 평행판.
  5. **복소 스칼라장과 반입자**: 두 종류의 연산자, 전하 \(Q\), 반입자가 왜 있어야 하는가.
  6. **미시 인과율**: 교환자 함수, 공간꼴 분리에서 0, 위트만 함수는 0이 아님.
  7. **파인만 전파 함수와 \(i\varepsilon\)**: 시간 순서 곱, \(k^0\) 평면의 극과 윤곽, 지연·선행·파인만의 비교(대학원 수리 12장, 학부 20장 링크).
  8. **원천이 있는 장**: 고전 원천 \(J\)에 결합한 자유장의 정확한 풀이. \(\langle0\vert0\rangle_J = \exp[\tfrac i2\int J\Delta_FJ]\), 정적 원천 둘 사이의 에너지 \(-\tfrac{e^{-mr}}{4\pi r}\), 방출된 입자 수의 푸아송 분포.
- **선수 장**: 01(링크만). 양자역학 1·2·3·15·16장, 대학원 수리 11·12장, 전자기학 8·9장은 링크
- **`id`**: `eq-equal-time-commutators` `def-lorentz-invariant-measure` `eq-scalar-mode-expansion` `eq-ladder-commutator-relativistic` `eq-ladder-normalization-relation` `def-fock-space-field` `eq-free-hamiltonian-modes` `eq-one-particle-normalization` `def-normal-ordering` `thm-casimir-energy` `eq-casimir-one-dimension` `eq-complex-scalar-mode-expansion` `eq-scalar-charge-operator` `thm-microcausality` `eq-commutator-function` `eq-wightman-function` `def-time-ordered-field-product` `thm-feynman-propagator-scalar` `eq-feynman-propagator-momentum` `eq-feynman-propagator-time-ordering` `thm-source-vacuum-amplitude` `eq-yukawa-static-energy` `eq-source-poisson-distribution`
- **손 계산·코드**:
  - `calc-casimir-one-dimension`(지수 자르기로 \(\tfrac12\sum_n\tfrac{n\pi}{L}e^{-\epsilon n\pi/L} = \tfrac{L}{2\pi\epsilon^2} - \tfrac{\pi}{24L} + O(\epsilon^2)\)) → `code-casimir-regulators`(지수·가우스 자르기와 제타 함수가 같은 유한 부분을 줌. 3+1차원 스칼라 평행판 \(-\pi^2/1440a^3\)). 기대 값: \(-\pi/24 = -0.130900\), \(-\pi^2/1440 = -0.006854\) ★.
  - `calc-wightman-massless`(질량 0, 공간꼴 분리에서 \(\tfrac{1}{4\pi^2r^2}\)) → `code-wightman-commutator`(질량이 있을 때 모드 적분을 수치로 계산해 \(\tfrac{m}{4\pi^2r}K_1(mr)\)와 비교, 교환자가 0인지). 기대 값: \(mr = 1\)에서 \(0.015246\,m^2\) ★. 진동 적분은 `mpmath.quadosc`.
- **증명 수준**: 모두 A(하그 정리는 6장)
- **받는 예고**(6-1절의 번호): 6, 7, 26, 27, 29, 46, 49, 50, 51, 65, 66
- **문제 방향**: 상자 규격화와 연속 규격화의 관계, \([\varphi(x), \varphi(y)]\)의 로런츠 불변성, 1+1차원 전파 함수, 결맞음 상태, 부호 옮기기(Peskin의 \(D_F\)).
- **경계**: 스피너와 광자는 4장. 상호작용은 6장. 경로적분으로 같은 전파 함수를 얻는 것은 5장. 굽은 배경과 운루 효과는 20장 8절. 넘치면 평행판을 문제로.
- **그림·실험**: \(k^0\) 평면의 극과 세 가지 윤곽, 빛원뿔과 교환자의 받침, 카시미르 모드, 유카와 퍼텐셜.
- **함정**: \(\langle0\vert T\varphi\varphi\vert0\rangle = -i\Delta_F\)의 \(-i\). 8절의 유카와 에너지가 음수(끌어당김)인지.
- **유도 중심**: 아니오

#### 04 디랙장과 벡터장의 양자화

- **절**:
  1. **왜 반교환자인가**: 교환자로 양자화하면 에너지가 아래로 유계가 아님을 계산으로 보입니다.
  2. **디랙장의 모드 전개**: \(u_s, v_s\)(양자역학 17장 링크), \(b, d\) 연산자, \(\{\Psi, \Psi^\dagger\} = \delta^3\).
  3. **해밀토니안, 전하, 스핀-통계 정리**: \(H\), \(Q\), 디랙 바다 없이 읽는 법. 스핀-통계는 "스칼라를 반교환자로, 스피너를 교환자로 양자화하면 인과율이나 양수성이 깨진다"까지(B).
  4. **디랙 전파 함수**: 페르미온 시간 순서 곱의 부호, \(S_F = (i{\mathrlap{/}\partial} + m)\Delta_F\)의 꼴과 운동량 공간 규칙.
  5. **C, P, T와 CPT**: 연산자의 작용, 쌍선형 표(2장 링크), CPT 정리 진술(C).
  6. **자유 전자기장: 쿨롱 게이지**: 가로 모드 둘, 편극 합 \(\delta_{ij} - \hat k_i\hat k_j\), 순간 쿨롱 항(전자기학 1장 링크).
  7. **공변 양자화와 부정 계량**: 로렌츠 게이지의 굽타-블로일러 조건, 공변 전파 함수. 보존 전류 사이에서는 쿨롱 게이지와 같은 답. 16장의 BRST 예고.
  8. **질량 있는 벡터장**: 프로카장의 편극 합 \(\eta_{\mu\nu} + k_\mu k_\nu/m^2\)와 전파 함수, 세로 모드의 높은 에너지 행동(18장 예고).
  9. **자발 방출과 결맞음 상태**: 양자화한 복사장으로 \(2p \to 1s\) 방출률(양자역학 12장의 결과와 같은 값), 고전 전류가 내는 광자의 푸아송 분포.
- **선수 장**: **02**, **03**. 양자역학 12·15·16·17장, 대학원 수리 5장, 전자기학 1·7·12장은 링크
- **`id`**: `thm-dirac-anticommutator-necessity` `eq-dirac-mode-expansion` `eq-dirac-anticommutators` `eq-dirac-hamiltonian-modes` `eq-dirac-charge-operator` `thm-spin-statistics-fields` `thm-dirac-propagator` `eq-dirac-propagator-momentum` `eq-fermion-time-ordering-sign` `thm-cpt` `eq-cpt-bilinear-table` `eq-coulomb-gauge-mode-expansion` `eq-transverse-polarization-sum` `eq-photon-propagator-coulomb` `def-gupta-bleuler-condition` `eq-photon-propagator-feynman-gauge` `thm-polarization-sum-replacement` `eq-proca-polarization-sum` `eq-proca-propagator` `eq-spontaneous-emission-qft` `eq-classical-current-photon-number`
- **손 계산·코드**:
  - `calc-spin-sum-explicit`(\(m = 3\), \(p^\mu = (5, 0, 0, 4)\)에서 \(u_\pm\)를 적고 \(\sum_su\bar u = -{\mathrlap{/}p} + m\)을 행렬로) → `code-dirac-spinor-algebra`(임의의 \(\mathbf p\)에서 \(u, v\)를 만들어 직교성, 스핀 합, \(\sum_s[u u^\dagger + v(-\mathbf p)v(-\mathbf p)^\dagger] = 2E\cdot\mathbf 1\), 고든 항등식을 확인). 기대 값 ★.
  - `calc-polarization-sum`(\(\mathbf k \parallel \hat z\)에서 가로 편극 합과, 보존 전류 사이에서 \(\eta_{\mu\nu}\)로 바꿀 수 있음) → `code-polarization-sum-current`(무작위 보존 전류 둘로 \(J^{\mu*}[\sum\varepsilon_\mu\varepsilon^*_\nu]J'^\nu = J^{\mu*}\eta_{\mu\nu}J'^\nu\), 프로카의 편극 합). 기대 값: 차가 \(10^{-12}\) 이하.
- **증명 수준**: B: 스핀-통계. C: CPT 정리
- **받는 예고**(6-1절의 번호): 1, 5, 10, 11, 18, 19, 20, 55, 60, 65, 66, 67, 68
- **문제 방향**: 마요라나장의 모드 전개, 헬리시티 스피너, \(\xi\) 게이지의 전파 함수(13장으로), 진공 요동 \(\langle\mathbf E^2\rangle\), 클라인 계단의 쌍 생성(양자역학 17장의 예고를 문제로 받음), 부호 옮기기.
- **경계**: 광자의 경로적분과 게이지 고정은 13장. 유령은 15장. 대각합 기술은 8장. 넘치면 9절을 예제 하나로 줄입니다.
- **그림·실험**: 디랙 스펙트럼과 입자·반입자, 가로 편극, 굽타-블로일러의 상태 공간(양·음·영 노름).
- **함정**: \(v\) 스피너의 운동량 부호와 \(d^\dagger\) 앞의 \(e^{-ipx}\). 스핀 합의 \(-{\mathrlap{/}p}\). 자발 방출률은 양자역학 12장의 값과 같아야 합니다(그 장 파일에서 숫자를 확인).
- **유도 중심**: 예


### 2부 경로적분과 섭동론

#### 05 장의 경로적분

대학원 수리 18·19장(유클리드, 격자)과 양자역학 4·19장(0+1차원)이 세운 것을 4차원 민코프스키 장으로 옮기는 장입니다. 새로 증명하는 것은 \(i\varepsilon\)이 진공을 고르는 법, 윅 정리의 장론 꼴, 지수화 정리, 슈윙거-다이슨 방정식입니다.

- **절**:
  1. **양자역학의 경로적분에서 장으로**: 시간 분할을 공간의 점마다 되풀이합니다(양자역학 4장). \(\int\mathcal D\varphi\)는 격자 적분의 줄임(대학원 수리 18장의 콜아웃을 받음). 해밀턴 꼴에서 \(\pi\)를 적분해 라그랑주 꼴로.
  2. **시간 순서 곱과 생성 범함수**: \(Z[J]\)의 정의, \(m^2 \to m^2 - i\varepsilon\)이 \(\lvert0\rangle\)을 골라내는 까닭, 상관 함수를 \(\tfrac1i\tfrac{\delta}{\delta J}\)로.
  3. **자유장의 정확한 풀이**: 완전 제곱으로 \(Z_0[J] = \exp[\tfrac i2\int J\Delta_FJ]\). 3장 8절의 연산자 계산과 같은 답. 대학원 수리 15·19장의 가우스 적분 링크.
  4. **윅 정리**: \(2n\)점 함수는 짝짓기의 합, 짝짓기의 수 \((2n - 1)!!\). 연산자 꼴(정규 순서)과의 관계.
  5. **상호작용과 섭동 전개**: \(Z[J] = \exp[i\int\mathcal L_1(\tfrac1i\tfrac{\delta}{\delta J})]Z_0[J]\), 도형과 대칭 인자가 어디서 오는지. 0차원 적분(대학원 수리 14장)과 0+1차원(양자역학 19장)의 결과 링크.
  6. **연결 도형과 \(W[J]\)**: \(Z = e^{iW}\)의 지수화 정리(증명), 진공 거품이 상관 함수에서 지워짐.
  7. **슈윙거-다이슨 방정식**: 적분 변수를 옮겨도 적분이 같다는 것에서 \(\langle\tfrac{\delta S}{\delta\varphi(x)}\varphi(y)\cdots\rangle\)의 식. 접촉 항. 대칭이 있으면 와드 항등식(7·13장 예고). 대학원 수리 18장 `eq-schwinger-dyson-general`의 민코프스키 꼴.
  8. **격자 위의 장과 연속 극한**: 유한한 격자에서 전파 함수는 행렬의 역. 격자 간격이 자르기 \(\Lambda \sim \pi/a\). 같은 점의 곱이 발산하는 모습을 숫자로(9장 예고). 수치는 수렴하는 유클리드 꼴로 하고 5-1절 (나)의 대응을 적습니다.
- **선수 장**: 01, 03(링크만). 양자역학 4·19장, 대학원 수리 14·15·18·19장은 링크
- **`id`**: `def-field-path-integral` `eq-field-path-integral-hamiltonian` `def-generating-functional-minkowski` `eq-correlators-from-z` `thm-free-generating-functional` `eq-free-generating-functional` `thm-wick-field-theory` `eq-four-point-free` `eq-interacting-generating-functional` `def-symmetry-factor` `thm-exponentiation-connected` `eq-w-connected-minkowski` `eq-vacuum-bubbles-cancel` `thm-schwinger-dyson-field` `eq-schwinger-dyson-phi4` `eq-contact-term` `eq-lattice-propagator-inverse` `eq-lattice-coincident-divergence`
- **손 계산·코드**:
  - `calc-symmetry-factors-first-order`(\(O(\lambda)\)에서 범함수 미분을 세어 진공 8자 \(\tfrac18\), 두 점 올챙이 \(\tfrac12\)) → `code-wick-pairing-count`(짝짓기를 모두 만들어 위상이 같은 것끼리 세는 코드. \(O(\lambda^2)\)의 진공 도형 \(\tfrac1{16}, \tfrac1{48}\)과 두 점 도형 \(\tfrac14, \tfrac14, \tfrac16\)). 기대 값: 꿰는 예 A. 검산으로 0차원의 \(\ln(Z/Z_0) = -\tfrac\lambda8 + \tfrac{\lambda^2}{12}\) ★. 대학원 수리 19장 `code-wick-pairings`와 겹치지 않게 위상 분류를 더합니다.
  - `calc-two-site-gaussian`(두 점 격자의 유클리드 자유장: \(2\times2\) 행렬의 역이 전파 함수, 4점 함수는 짝짓기 셋) → `code-lattice-propagator`(1차원 64점 고리에서 행렬 역과 \(\tfrac{1}{2m}e^{-m\lvert x\rvert}\)의 비교, 4차원 격자의 같은 점 값 \(\Delta(0)\)이 \(a^{-2}\)로 커짐). 기대 값: \(N = 2\), \(a = 1\), \(m^2 = 1\)에서 행렬 \(\begin{pmatrix}3 & -2\\ -2 & 3\end{pmatrix}\)의 역 \(\tfrac15\begin{pmatrix}3 & 2\\ 2 & 3\end{pmatrix}\)(고리라 이웃이 두 번 이어짐. 집필자가 격자 약속을 정하고 다시 계산).
- **증명 수준**: 모두 A. 연속 극한의 존재는 가정이라고 밝힘
- **받는 예고**(6-1절의 번호): 33, 34, 35, 36, 38, 40, 52, 59, 71
- **문제 방향**: 복소 스칼라의 \(Z_0[J, J^\dagger]\), \(\varphi^3\)의 도형과 대칭 인자, 슈윙거-다이슨에서 \(O(\lambda)\) 두 점 함수, 유클리드 꼴로 옮기기(부호 옮기기 문제), `[코드]` 6점 함수의 짝짓기 15개.
- **경계**: 운동량 공간 규칙과 산란은 6장. \(\Gamma\)는 7장. 페르미온은 8장. 게이지장은 13·15장. 대학원 수리 18·19장이 증명한 항등식(르장드르 변환, 가우스 적분)은 다시 증명하지 않습니다.
- **그림·실험**: 시공간 격자, 짝짓기 셋, \(O(\lambda^2)\)까지의 도형 표(대칭 인자와 함께), 지수화(연결 도형의 곱).
- **함정**: 미분 \(\tfrac1i\tfrac{\delta}{\delta J}\)의 \(i\) 세기. 파인만 도형의 약속(4-5절)은 이 장과 6장이 처음 그리므로 두 장이 같은 꼴을 쓰는지 메인 세션이 맞춥니다.
- **유도 중심**: 아니오

#### 06 상호작용과 파인만 도형

- **절**:
  1. **상호작용 묘사와 다이슨 급수**: 양자역학 12장·대학원 수리 13장의 다이슨 급수를 장으로. 겔만-로 공식. 5장의 경로적분 전개와 같은 도형. 하그 정리는 콜아웃(C).
  2. **운동량 공간의 파인만 규칙**: 위치 공간에서 푸리에 변환해 규칙 상자로. 운동량 보존, 고리 적분, 대칭 인자.
  3. **정확한 전파 함수와 스펙트럼 표현**: 셸렌-레만 표현 \(\int d\mu^2\rho(\mu^2)\tfrac{-i}{k^2 + \mu^2 - i\varepsilon}\), 극의 위치가 물리적 질량, 잔류가 장 세기 \(Z\)(B: 상태 합과 로런츠 불변성만 씀).
  4. **LSZ 환원 공식**: 들어오는·나가는 장, 스칼라에서 완전 유도. 바깥 선을 떼고 질량 껍질에 놓는 규칙과 \(\sqrt Z\).
  5. **산란 진폭과 트리 도형**: \(\mathcal M\)의 정의, \(\varphi^4\)의 \(\mathcal M = -\lambda\), 두 스칼라 모형(\(-\tfrac12g\Phi\varphi^2\))의 \(s, t, u\) 채널, 만델스탐 변수.
  6. **단면적과 붕괴율**: 파동 묶음에서 유도, 유속 인자, 로런츠 불변 위상 공간, 2체와 3체. 같은 입자의 \(\tfrac{1}{n!}\).
  7. **비상대론 극한과 유카와 퍼텐셜**: \(\mathcal M\)과 양자역학 13장의 보른 진폭의 관계, 스칼라 교환은 끌어당김. 전자기학 10장의 단면적 정의 링크.
  8. **유니타리성과 광학 정리**: \(S^\dagger S = 1\)에서 \(2\operatorname{Im}\mathcal M\)의 식, 1루프 거품의 허수부와 \(\sigma_{\mathrm{tot}}\)(적분은 9장의 결과를 계획 `id`로 링크). 자르기 규칙은 진술(B).
  9. **불안정 입자와 공명**: 자체 에너지의 허수부가 폭, 브라이트-위그너 꼴(양자역학 14장 링크).
- **선수 장**: **05**. 03, 09(링크만). 양자역학 12·13·14장, 대학원 수리 13장, 전자기학 9·10장은 링크
- **`id`**: `eq-dyson-series-field` `thm-gell-mann-low` `def-phi4-feynman-rules` `eq-momentum-space-propagator-rule` `thm-kallen-lehmann` `eq-spectral-representation` `eq-pole-residue-field-strength` `thm-lsz-reduction` `eq-lsz-scalar` `def-invariant-amplitude` `eq-phi4-tree-amplitude` `def-mandelstam-variables` `eq-mandelstam-sum` `eq-two-scalar-tree-amplitude` `thm-cross-section-formula` `eq-two-body-phase-space` `eq-differential-cross-section-cm` `eq-decay-rate-formula` `eq-born-amplitude-relation` `eq-yukawa-potential-exchange` `thm-optical-theorem-qft` `eq-bubble-imaginary-part` `eq-breit-wigner-field`
- **손 계산·코드**:
  - `calc-phi4-cross-section`(질량 0인 \(\varphi^4\)의 \(\tfrac{d\sigma}{d\Omega} = \tfrac{\lambda^2}{64\pi^2s}\), \(\sigma = \tfrac{\lambda^2}{32\pi s}\)) → `code-phase-space-integrals`(2체 위상 공간의 수치 적분, 질량이 있을 때, 질량 없는 3체 위상 공간의 부피 \(s/256\pi^3\)을 달리츠 적분으로). 기대 값: \(\lambda = 1\), \(\sqrt s = 10\) GeV에서 \(\sigma = 9.947\times10^{-5}\) GeV⁻² = 38.73 nb ☆. \(s/256\pi^3\)은 문헌 식(확인 필요).
  - `calc-heavy-scalar-decay`(\(\Phi \to \varphi\varphi\): \(\Gamma = \tfrac{g^2}{32\pi M}\sqrt{1 - 4m^2/M^2}\)) → `code-optical-theorem-check`(파인만 매개변수 적분 \(\int_0^1dx\ln(m^2 - x(1 - x)s - i\varepsilon)\)의 허수부를 수치로 구해 \(\operatorname{Im}\mathcal M = \tfrac{\lambda^2}{32\pi}\sqrt{1 - 4m^2/s}\)와, 그것이 \(2\sqrt s\lvert\mathbf k\rvert\sigma_{\mathrm{tot}}\)와 같은지). 기대 값 ☆.
- **증명 수준**: B: 셸렌-레만, 자르기 규칙. C: 하그 정리
- **받는 예고**(6-1절의 번호): 7, 8, 9, 26, 27, 31, 33, 38, 44, 51, 59, 61, 62, 63, 64, 71
- **문제 방향**: \(\varphi^3\)의 트리 진폭과 극, 실험실 틀의 단면적, 3체 붕괴의 달리츠 그림, 유카와 퍼텐셜에서 보른 단면적(양자역학 13장과 대조), 부호 옮기기(\(s, t, u\)와 \(\mathcal M\)).
- **경계**: 고리 적분의 계산은 9장. \(Z\)의 값과 재규격화는 10장. 스핀이 있는 LSZ와 규칙은 8·13장. 넘치면 9절을 줄입니다.
- **그림·실험**: 규칙 표, \(s, t, u\) 채널 도형, 위상 공간, 스펙트럼 밀도(극과 연속), 잘린 거품.
- **함정**: 같은 입자의 \(\tfrac12\). \(\mathcal M\)의 부호(끌어당기면 양수). 단면적의 단위 변환(5-2절).
- **유도 중심**: 아니오

#### 07 유효 작용과 1PI

뒤 두 책이 가장 많이 링크할 장입니다. 대학원 수리 18·19장이 유클리드에서 증명한 항등식(`thm-legendre-effective-action`, `thm-gamma2-inverse`, `thm-one-loop-effective-action`)과 양자역학 19장의 `thm-effective-action-1pi`(0+1차원)를 링크하고, **민코프스키 부호의 꼴, 4차원에서의 계산, 대칭**을 맡습니다.

- **절**:
  1. **고전 장과 르장드르 변환**: 민코프스키 부호의 정의와 유클리드와의 대응표(5-1절 (나)). \(\delta\Gamma/\delta\phi = -J\)가 양자 운동 방정식.
  2. **\(\Gamma\)는 1PI 도형의 생성 범함수다**: \(W\)의 연결 도형을 \(\Gamma\)의 꼭짓점으로 만든 트리로 분해(3점, 4점까지 식으로, 일반 증명은 \(\hbar\) 세기). \(\Gamma^{(2)}W^{(2)} = -1\).
  3. **자체 에너지와 다이슨 합**: \(-i\Sigma\)의 정의, 기하급수, 극의 이동. 부호 약속.
  4. **고리 전개와 1루프 공식**: \(\varphi = \phi + \chi\)로 나누어 2차까지(배경장 분해. 17장의 복선), \(\Gamma = S + \tfrac i2\operatorname{Tr}\ln S^{(2)}\). \(\hbar\)가 고리 수를 셈.
  5. **유효 퍼텐셜**: 상수 장에서의 \(\Gamma\), 에너지 밀도의 뜻(양자역학 19장 `thm-effective-potential-energy` 링크), 볼록성과 맥스웰 구성은 콜아웃.
  6. **콜먼-와인버그 계산**: \(V_1 = \tfrac12\int\tfrac{d^4k_{\mathrm E}}{(2\pi)^4}\ln(k^2 + V_0''(\phi))\)를 자르기로 끝까지. 발산이 \(\phi^2\)과 \(\phi^4\) 꼴뿐임(대학원 수리 19장의 콜아웃을 받음). 조건을 걸어 \(\Lambda\)를 지움. 질량 없는 경우의 \(-\tfrac{25}{6}\)과 로그가 커지는 곳의 한계.
  7. **자발적 대칭 깨짐**: \(O(N)\) 모형의 진공 기댓값과 1루프 보정, 올챙이 조건 \(V_{\mathrm{eff}}'(v) = 0\).
  8. **골드스톤 정리**: \(\Gamma\)의 대칭에서 질량 행렬의 영 고유벡터(증명). 전류로 하는 증명은 개요(B). 1루프에서 골드스톤 질량이 0으로 남는 것을 꿰는 예 B로 확인.
  9. **대칭과 유효 작용**: 선형 대칭이면 \(\Gamma\)도 대칭(대학원 수리 18장 `thm-linear-symmetry-effective-action` 링크), 비선형 변환이면 항등식에 \(\langle\delta\varphi\rangle\)가 남음(16장 예고). 조절 항을 더하면 항등식이 어떻게 바뀌는지 한 문단(frg 예고).
- **선수 장**: **05**. 06, 09, 10(링크만). 대학원 수리 18·19장, 양자역학 19장은 링크
- **`id`**: `def-classical-field-minkowski` `def-effective-action-minkowski` `eq-effective-action-legendre-minkowski` `eq-quantum-equation-of-motion-minkowski` `eq-minkowski-euclidean-dictionary` `thm-gamma-generates-1pi` `eq-gamma2-w2-inverse-minkowski` `eq-connected-three-point-tree` `def-self-energy-field` `eq-dyson-resummation` `eq-exact-propagator-self-energy` `thm-loop-expansion-hbar` `eq-one-loop-effective-action-minkowski` `eq-background-split-scalar` `def-effective-potential-field` `eq-effective-potential-from-gamma` `thm-coleman-weinberg-one-loop` `eq-one-loop-potential-integral` `eq-coleman-weinberg-cutoff` `eq-coleman-weinberg-massless` `eq-on-effective-potential-one-loop` `eq-tadpole-condition` `thm-goldstone` `eq-goldstone-mass-matrix` `thm-ward-identity-effective-action` `eq-nonlinear-symmetry-identity`
- **손 계산·코드**:
  - `calc-coleman-weinberg-cutoff`(\(\tfrac{1}{16\pi^2}\int_0^\Lambda dk\,k^3\ln(1 + M^2/k^2)\)를 닫힌 꼴로, \(\Lambda \gg M\)에서 \(\tfrac{\Lambda^2M^2}{32\pi^2} + \tfrac{M^4}{64\pi^2}(\ln\tfrac{M^2}{\Lambda^2} - \tfrac12)\)) → `code-coleman-weinberg-potential`(수치 적분과 닫힌 꼴의 비교, 재규격화 조건을 건 뒤 \(\Lambda\)를 두 배로 바꾸어도 퍼텐셜이 같음, 질량 없는 꼴의 \(-\tfrac{25}{6}\)). 기대 값 ★.
  - `calc-on-goldstone-one-loop`(\(O(2)\)의 1루프 퍼텐셜에서 \(V_{\mathrm{eff}}'(v)/v\)가 골드스톤 질량 제곱이고 최솟값에서 0) → `code-on-effective-potential`(\(N = 4\)에서 퍼텐셜의 최솟값을 찾아 두 질량을 수치 미분으로). 기대 값: 골드스톤 방향의 곡률이 수치 오차 안에서 0. 골드스톤 고리의 \(\ln M_G^2\)가 최솟값에서 \(M_G^4\ln M_G^2 \to 0\)으로 사라짐을 적습니다.
- **증명 수준**: B: 전류를 쓰는 골드스톤 증명, 볼록성. 나머지 A
- **받는 예고**(6-1절의 번호): 30, 34, 36, 37, 38, 39, 40, 71
- **문제 방향**: \(\varphi^3\)의 \(\Gamma^{(3)}\), 1루프 \(\Gamma^{(2)}\)를 \(\operatorname{Tr}\ln\)의 전개에서, 유카와 결합이 퍼텐셜에 주는 음의 기여(8장으로), 스칼라 QED의 콜먼-와인버그(18장으로), 유클리드 꼴로 옮기기, "(→ 『함수적 재규격화군』 11장) \(\tfrac12\operatorname{Tr}\ln(S^{(2)} + R_k)\)를 \(k\)로 미분하라".
- **경계**: 차원 정규화와 \(\overline{\mathrm{MS}}\)의 퍼텐셜은 10장 8절(이 장은 자르기만). RG 개선은 11장 7절. 게이지 이론의 \(\Gamma\)는 16·17장. 유한 온도는 20장. 넘치면 9절을 줄이고 5절의 볼록성을 콜아웃으로.
- **그림·실험**: 연결 도형의 1PI 분해, 다이슨 합, 1루프 퍼텐셜의 곡선(트리와 비교), 멕시코 모자와 골드스톤 방향. 실험 후보는 7절.
- **함정**: 민코프스키의 \(\tfrac i2\operatorname{Tr}\ln\)과 유클리드의 \(\tfrac12\operatorname{Tr}\ln\). \(\Gamma[\text{상수}] = -\int V\). 깨진 상에서 \(M_G^2 < 0\)인 구간의 로그(허수부의 뜻을 콜아웃으로).
- **유도 중심**: 예

#### 08 페르미온 경로적분

- **절**:
  1. **그라스만 수와 베레진 적분**: 대학원 수리 20장의 정의와 정리(`def-berezin-integral`, `thm-grassmann-gaussian`, `thm-fermion-wick`)를 `box math`로 다시 적고 링크. 새 증명 없음.
  2. **페르미온 진동자의 경로적분**: 두 상태 계의 결맞음 상태(`thm-fermion-coherent-states` 링크)에서 \(\int d\bar\psi\,d\psi\,e^{iS}\). 대각합에서 반주기 조건이 나옴(20장 예고).
  3. **디랙장의 생성 범함수**: \(Z_0[\bar\eta, \eta] = \exp[i\int\bar\eta S_F\eta]\), 그라스만 원천으로 미분할 때의 부호, 4장의 전파 함수와 같은 답.
  4. **유카와 이론의 파인만 규칙**: 규칙 상자(꼭짓점, 선, 바깥 스피너, 화살표를 거슬러 쓰는 순서, 상대 부호).
  5. **페르미온 고리의 음의 부호**: 행렬식이 분자에 오는 데서(\(\det\) 대 \(\det^{-1/2}\)), 그리고 윅 정리의 부호에서. 스칼라 자체 에너지의 페르미온 고리.
  6. **대각합 기술과 스핀 합**: 이 책 관례의 공식 표(5-1절 (다))를 모두 증명. \(\sum_{\text{스핀}}\lvert\bar u\Gamma u\rvert^2\)을 대각합으로. \(d\)차원의 축약.
  7. **유카와 산란과 붕괴**: \(\varphi \to \bar\Psi\Psi\)의 폭, \(\Psi\Psi \to \Psi\Psi\)의 두 도형과 상대 부호, 비상대론 극한에서 끌어당김.
  8. **페르미온 행렬식과 유효 작용**: \(\Gamma \supset -i\operatorname{Tr}\ln(i{\mathrlap{/}\partial} - m - g\phi)\), 스칼라 퍼텐셜에 주는 기여 \(-4\times\)(보손 하나의 꼴)(대학원 수리 20장 `eq-yukawa-effective-potential`의 4차원 판). 힉스 퍼텐셜의 안정성 복선(18장).
- **선수 장**: **04**, **05**. 06, 07, 09(링크만). 대학원 수리 5·20장, 양자역학 17장은 링크
- **`id`**: `eq-fermion-oscillator-path-integral` `eq-fermion-antiperiodic-trace` `def-dirac-generating-functional` `eq-dirac-free-generating-functional` `eq-grassmann-source-derivative-sign` `def-yukawa-theory` `def-yukawa-feynman-rules` `thm-fermion-loop-sign` `eq-fermion-determinant` `eq-scalar-self-energy-fermion-loop` `thm-trace-identities` `eq-trace-two-gammas` `eq-trace-four-gammas` `eq-trace-gamma-five` `eq-gamma-contractions-d` `thm-spin-sum-trace` `eq-yukawa-decay-rate` `eq-yukawa-scattering-relative-sign` `eq-fermion-one-loop-effective-action` `eq-yukawa-potential-fermion-loop`
- **손 계산·코드**:
  - `calc-yukawa-decay-trace`(\(\sum\lvert\bar u(p_1)v(p_2)\rvert^2 = \operatorname{tr}[(-{\mathrlap{/}p}_1 + m)(-{\mathrlap{/}p}_2 - m)] = 2M^2\beta^2\), \(\Gamma = \tfrac{g^2M}{8\pi}\beta^3\)) → `code-trace-versus-spinors`(명시적 스피너로 스핀 합을 직접 더해 대각합 식과 비교. 가짜 스칼라 결합에서는 \(\beta^1\). 5-1절의 대각합·축약 공식 전부를 4×4 행렬로 `assert`). 기대 값: \(M = 5\), \(m = 1.5\)에서 대각합 32 ★.
  - `calc-grassmann-wick-sign`(그라스만 변수 두 쌍에서 \(\langle\psi_1\bar\psi_1\psi_2\bar\psi_2\rangle\)의 두 짝짓기와 상대 부호, 닫힌 고리의 \(-1\)) → `code-grassmann-determinant`(그라스만 대수를 비트 마스크 사전으로 직접 짜서 \(\int d\bar\psi\,d\psi\,e^{-\bar\psi A\psi} = \det A\)와 4점 함수의 부호를 3×3 행렬까지). 기대 값: \(\det A\)와의 차 0. 대학원 수리 20장 `code-grassmann-algebra`를 열어 보고 겹치지 않게 고리의 부호에 초점을 둡니다.
- **증명 수준**: 모두 A(스핀 ½의 LSZ는 스칼라와 다른 점만)
- **받는 예고**(6-1절의 번호): 20, 40, 41, 65, 66
- **문제 방향**: \(\gamma^\mu\gamma^\nu\gamma^\rho\)의 분해, 피어츠 항등식 하나, 유카와 이론의 겉보기 발산 차수(9장으로), 페르미온 고리가 셋인 도형의 부호, 부호 옮기기(Peskin의 대각합 식 둘).
- **경계**: 유카와 이론의 1루프 재규격화와 \(\beta\)는 11장의 문제(결과는 확인 필요로 두고 집필자가 계산). QED의 규칙은 13장. 유클리드 페르미온은 19장. \(\gamma_5\)와 차원 정규화는 21장.
- **그림·실험**: 규칙 표, 화살표를 거슬러 쓰는 순서, 페르미온 고리, 두 도형의 교환.
- **함정**: 대각합의 부호는 모두 5-1절과 `assert`로 맞춥니다. \(\operatorname{tr}(\gamma_5\cdots)\)는 \(\operatorname{tr}(\gamma_5\gamma^0\gamma^1\gamma^2\gamma^3) = -4i\)에서 세웁니다.
- **유도 중심**: 예


### 3부 재규격화

#### 09 발산과 정규화

**뒤 장이 모두 링크하는 적분 표를 만드는 장입니다.** 규칙으로 쓴 식에서 숫자까지 가는 길(3절의 일곱 단계)의 본보기를 정합니다.

- **절**:
  1. **고리 적분은 왜 발산하는가**: 같은 점에서 전파 함수를 곱하는 것(대학원 수리 12장의 콜아웃을 받음), 전자기학 15장의 고전 자체 에너지와의 비교, 겉보기 발산 차수 \(D = 4 - E\)(\(\varphi^4\), \(d = 4\))와 일반 꼴.
  2. **파인만 매개변수와 윅 회전**: \(\tfrac{1}{AB} = \int_0^1\tfrac{dx}{[xA + (1 - x)B]^2}\)와 \(n\)개 꼴, 운동량 이동, 극의 위치와 회전 방향(\(k^0 = ik_{\mathrm E}^4\)).
  3. **\(d\)차원 적분 공식**: 구의 넓이 \(\Omega_d = 2\pi^{d/2}/\Gamma(\tfrac d2)\), \(\int\tfrac{d^dk_{\mathrm E}}{(2\pi)^d}\tfrac{(k^2)^a}{(k^2 + D)^b}\)의 표, 텐서 적분(\(k^\mu k^\nu \to \tfrac1dk^2\delta^{\mu\nu}\)). 감마 함수는 학부 11장 링크.
  4. **차원 정규화**: \(d = 4 - \varepsilon\), \(\tilde\mu\), \(\Gamma(\tfrac\varepsilon2)\)의 전개, \(\overline{\mathrm{MS}}\)의 \(\mu\). 눈금이 없는 적분은 0. \(4 - 2\varepsilon\) 관례와의 차이(`callout warn`).
  5. **운동량 자르기와 파울리-빌라스**: 같은 적분을 세 방법으로. 로그의 계수는 같고 멱 발산과 상수는 다름.
  6. **\(\varphi^4\)의 1루프 적분**: 올챙이 \(I_1\)과 거품 \(I_2(k^2)\)를 일곱 단계로 끝까지. 유한 부분 \(\int_0^1dx\ln D\)의 닫힌 꼴과 문턱 \(s = 4m^2\).
  7. **정규화에 기대는 것과 기대지 않는 것**: 운동량의 다항식(국소 항)은 정규화에 기대고 비해석적인 항(로그, 문턱)은 기대지 않습니다. 반대항의 예고(10장).
  8. **열핵과 고유 시간**: \(\tfrac1A = \int_0^\infty ds\,e^{-sA}\)로 같은 적분을 다시. 대학원 수리 21장의 \(a_n\)과 로그 발산의 대응(`eq-one-loop-divergences-d4`). 뒤 책의 조절 함수가 이 꼴의 일반화임을 한 문단.
- **선수 장**: 01, 03, 06(링크만). 학부 11장, 대학원 수리 12·21장, 전자기학 15장은 링크
- **`id`**: `def-superficial-degree-divergence` `eq-superficial-degree-phi4` `eq-superficial-degree-general` `thm-feynman-parameters` `eq-feynman-parameter-two` `eq-feynman-parameter-general` `eq-wick-rotation-loop-momentum` `eq-sphere-area-d` `thm-d-dimensional-integrals` `eq-d-dimensional-integral-master` `eq-tensor-integral-reduction` `def-dimensional-regularization` `eq-gamma-function-epsilon-expansion` `def-msbar-scale` `eq-scaleless-integral-vanishes` `eq-cutoff-bubble` `eq-pauli-villars-bubble` `eq-tadpole-integral-result` `eq-bubble-integral-result` `eq-bubble-integral-pole` `eq-bubble-finite-part-closed` `thm-regulator-independence-logs` `eq-proper-time-representation` `eq-heat-kernel-log-divergence`
- **손 계산·코드**:
  - `calc-bubble-integral-pole`(바깥 운동량 0의 \(I_2\): \(d = 4 - \varepsilon\)에서 \(\tfrac{1}{16\pi^2}[\tfrac2\varepsilon - \ln\tfrac{D}{\mu^2}]\), 자르기에서 \(\tfrac{1}{16\pi^2}[\ln\tfrac{\Lambda^2}{D} - 1]\)) → `code-bubble-three-regulators`(SymPy로 \(\varepsilon\) 전개, 자르기 적분의 수치 값, 파울리-빌라스. \(\ln\Lambda\)의 계수가 셋에서 \(\tfrac{1}{8\pi^2} = 0.012665\)로 같음) ★.
  - `calc-tadpole-integral`(\(I_1 = \tfrac{\Gamma(1 - d/2)}{(4\pi)^{d/2}}D^{d/2 - 1}\): \(d = 4 - \varepsilon\)의 극 \(-\tfrac{D}{8\pi^2\varepsilon}\)과 유한 부분, \(d = 3\)에서 \(-\tfrac{\sqrt D}{4\pi}\)) → `code-bubble-momentum-dependence`(\(I_2(k^2)\)의 유한 부분을 1차원 구적으로, 닫힌 꼴과 비교, 문턱 위에서 허수부 \(\pi\sqrt{1 - 4m^2/s}\)) ★☆.
- **증명 수준**: 모두 A. 차원 정규화가 게이지 대칭을 지킨다는 것은 진술(14·15장에서 확인)
- **받는 예고**(6-1절의 번호): 13, 14, 28, 29, 30, 35, 45, 59, 69
- **문제 방향**: \(n\)개 파인만 매개변수, 6차원 \(\varphi^3\)의 자체 에너지, 2차원 거품(유한), 제타 함수 정규화와의 관계(3장의 카시미르), `[코드]` \(d\)를 연속으로 바꾸며 \(I_1\)의 극 위치(\(d = 2, 4, 6\)) 보기, "(→ 『함수적 재규격화군』 12장) 조절 함수 \(R_k = (k^2 - p^2)\theta(k^2 - p^2)\)를 넣은 거품".
- **경계**: 반대항과 재규격화 조건은 10장. 스핀이 있는 적분(분자의 대각합)은 14장. \(\gamma_5\)는 21장. 열핵 계수의 증명은 대학원 수리 21장. 2루프 적분은 10장 6절.
- **그림·실험**: 올챙이와 거품, \(k^0\) 평면의 윅 회전, \(\Gamma(z)\)의 극, 세 정규화의 피적분 함수, 문턱에서의 실수부·허수부.
- **함정**: \(d^4k = i\,d^4k_{\mathrm E}\)의 \(i\). \(\tfrac2\varepsilon\)(이 책)과 \(\tfrac1\varepsilon\)(\(4 - 2\varepsilon\) 관례). \(\mu\)와 \(\tilde\mu\). 2차원 수치 적분은 브라우저에서 너무 느립니다(4-2절 규칙 8).
- **유도 중심**: 아니오

#### 10 재규격화

- **절**:
  1. **맨 매개변수와 재규격화된 매개변수**: 전자기학 15장의 논리(자르기를 두고, 맨 양을 관측량으로 다시 적고, 자르기를 치움)를 \(\varphi^4\)로. \(Z_\varphi, Z_m, Z_\lambda\)의 정의.
  2. **반대항과 재규격화된 섭동론**: \(\mathcal L = \mathcal L_{\text{재규격화}} + \mathcal L_{\text{반대항}}\), 반대항 꼭짓점의 규칙.
  3. **\(\varphi^4\)의 1루프 재규격화**: 자체 에너지와 4점 함수의 극을 반대항으로 지움. \(Z_m\), \(Z_\lambda\), \(Z_\varphi = 1\)(1루프).
  4. **재규격화 조건과 스킴**: 온셸, 운동량 빼기, MS, \(\overline{\mathrm{MS}}\). 스킴 사이는 유한한 재규격화이고 관측량은 같음. \(\overline{\mathrm{MS}}\)의 \(m\)과 극 질량의 관계(1루프).
  5. **1루프 산란 진폭과 예측**: \(\mathcal M(s, t, u)\) 전체(꿰는 예 A). 한 에너지에서 잰 값으로 다른 에너지의 값을 예측. 큰 로그(11장 예고).
  6. **2루프 맛보기**: 해넘이 도형의 극에서 \(Z_\varphi\), 겹친 발산과 하위 도형의 반대항이 비국소 극 \(\tfrac1\varepsilon\ln k^2\)를 지움(B). 2루프 \(\beta\)는 진술.
  7. **재규격화 가능성**: 결합 상수의 차원에 따른 분류(초재규격화 가능·가능·불가능), 필요한 반대항의 수. BPHZ(B)와 와인버그의 수렴 정리(C). 대학원 수리 21장의 열핵 발산과의 대응(그 장의 예고를 받음).
  8. **유효 퍼텐셜의 재규격화**: \(\overline{\mathrm{MS}}\)의 \(V_1 = \tfrac{M^4}{64\pi^2}(\ln\tfrac{M^2}{\mu^2} - \tfrac32)\), 7장의 자르기 결과와의 대응, \(O(N)\)과 페르미온이 있을 때의 일반 꼴.
- **선수 장**: **09**. 06, 07(링크만). 전자기학 15장, 대학원 수리 21장은 링크
- **`id`**: `def-bare-and-renormalized` `eq-phi4-renormalized-lagrangian` `eq-bare-renormalized-relations` `def-counterterm-rules` `thm-phi4-one-loop-renormalization` `eq-phi4-self-energy-one-loop` `eq-phi4-z-factors-one-loop` `def-renormalization-schemes` `eq-on-shell-conditions` `eq-msbar-pole-mass-relation` `eq-phi4-one-loop-amplitude` `eq-scheme-conversion-coupling` `eq-sunset-pole` `eq-phi4-field-renormalization-two-loop` `thm-renormalizability-power-counting` `def-renormalizable-classes` `thm-bphz` `eq-msbar-effective-potential` `eq-effective-potential-general-msbar`
- **손 계산·코드**:
  - `calc-phi4-z-factors`(올챙이와 세 채널의 극에서 \(Z_m = 1 + \tfrac{\lambda}{16\pi^2\varepsilon}\), \(Z_\lambda = 1 + \tfrac{3\lambda}{16\pi^2\varepsilon}\)) → `code-phi4-renormalization`(SymPy로 맨 양의 \(\mu\) 무관성에서 \(\tfrac{d\lambda}{d\ln\mu} = \tfrac{3\lambda^2}{16\pi^2}\), \(\tfrac{dm^2}{d\ln\mu} = \tfrac{\lambda m^2}{16\pi^2}\)을 얻음. 11장의 결과를 미리 확인) ★.
  - `calc-amplitude-scheme-relation`(문턱 \(s = 4m^2\), \(t = u = 0\)에서 정한 \(\lambda_{\mathrm{th}} = -\mathcal M\)과 \(\overline{\mathrm{MS}}\)의 \(\lambda(\mu)\)의 관계) → `code-one-loop-amplitude`(\(\mathcal M(s, \theta)\)의 실수부·허수부를 1차원 구적으로, \(\mu\)를 바꾸고 \(\lambda(\mu)\)를 함께 바꾸면 진폭이 \(O(\lambda^3)\)까지 같음, 큰 \(s\)에서 \(-\mathcal M \approx \lambda + \tfrac{3\lambda^2}{32\pi^2}\ln\tfrac{s}{\mu^2}\)). 기대 값: 문턱에서 \(D_s = m^2(1 - 2x)^2\), \(D_t = D_u = m^2\)이므로 \(\lambda_{\mathrm{th}} = \lambda + \tfrac{\lambda^2}{32\pi^2}[3\ln\tfrac{m^2}{\mu^2} - 2]\) ☆.
- **증명 수준**: B: 2루프의 겹친 발산, BPHZ. C: 와인버그 정리
- **받는 예고**(6-1절의 번호): 13, 33, 35, 39, 43, 44, 69
- **문제 방향**: \(\varphi^3\)(6차원)의 1루프 상수, 온셸 스킴의 \(Z_\varphi\)(2루프에서만), 자르기 정규화로 같은 \(\beta\), 스칼라 둘의 섞임, "(→ 11장) \(\lambda_0\)의 \(\mu\) 무관성".
- **경계**: \(\beta\) 함수와 그 풀이는 11장(이 장의 코드가 값만 미리 확인). QED의 재규격화는 14장. 유효 장론의 관점은 12장. 해넘이 도형의 유한 부분은 하지 않습니다. 넘치면 6절을 줄입니다.
- **그림·실험**: 반대항 도형, 세 채널, 해넘이와 그 하위 발산, 스킴에 따른 \(\lambda\)의 눈금 의존.
- **함정**: \(\lambda_0 = Z_\lambda Z_\varphi^{-2}\lambda\tilde\mu^\varepsilon\)의 \(\tilde\mu^\varepsilon\)에서 \(-\varepsilon\lambda\) 항이 나옵니다. 2루프 값은 확인 필요이므로 집필자가 극을 직접 계산하거나 무료 원문(1-5절)과 대조하고 보고합니다.
- **유도 중심**: 예

#### 11 재규격화군

- **절**:
  1. **눈금을 바꾸어도 물리는 같다**: 맨 양이 \(\mu\)에 무관하다는 것에서 \(\beta\), \(\gamma\)의 정의. \(\tfrac1\varepsilon\) 극의 계수에서 바로 읽는 공식.
  2. **\(\varphi^4\)의 \(\beta\) 함수와 이상 차원**: \(\beta\), \(\gamma_m\), \(\gamma_\varphi\)(꿰는 예 A). 부호의 뜻(결합이 높은 에너지에서 커짐).
  3. **캘런-시만직 방정식**: 꼭짓점 함수의 방정식, 특성 곡선으로 풀기, 흐르는 결합, 큰 로그의 재합. 10장 5절의 진폭에 적용.
  4. **고정점과 흐름**: 란다우 극과 자명성, 점근적 자유, 자외선·적외선 고정점의 그림. \(d = 4 - \varepsilon\)의 윌슨-피셔 고정점과 \(\nu\)(임계 지수의 뜻은 frg 1부로). **점근적 안전성의 정의를 한 문단**(콜아웃, asymptotic-safety).
  5. **\(O(N)\) 모형**: \(\beta = \tfrac{(N + 8)\lambda^2}{48\pi^2}\)의 색 인자 세기, 고정점의 \(N\) 의존.
  6. **복합 연산자와 이상 차원**: \([\varphi^2]\)의 재규격화(\(Z_{\varphi^2}\)와 \(Z_m\)의 관계), 연산자 섞임 행렬, 눈금 차원 \(\Delta = \Delta_{\text{정준}} + \gamma\).
  7. **RG로 개선한 유효 퍼텐셜**: 콜먼-와인버그의 로그를 흐르는 결합으로 재합. 퍼텐셜이 큰 장에서 어떻게 되는가(18장의 진공 안정성 예고).
  8. **스킴 의존성과 보편성**: \(\beta\)의 처음 두 계수(결합이 하나일 때), 고정점에서의 지수는 스킴에 무관. 질량에 기대는 스킴과 분리(12장 예고). fRG의 \(t = \ln(k/\Lambda)\)와의 대응(양자역학 20장 링크). 리노말론은 이름만(대학원 수리 14장의 예고).
- **선수 장**: **10**. 07, 09, 12(링크만). 양자역학 20장, 대학원 수리 14·21장은 링크
- **`id`**: `def-beta-function` `def-anomalous-dimension` `eq-beta-from-pole` `thm-phi4-beta-function` `eq-phi4-beta-function` `eq-phi4-mass-anomalous-dimension` `eq-phi4-field-anomalous-dimension` `thm-callan-symanzik` `eq-callan-symanzik-equation` `eq-running-coupling-phi4` `eq-landau-pole-phi4` `def-rg-fixed-point` `eq-wilson-fisher-fixed-point` `eq-wilson-fisher-nu` `def-asymptotic-freedom-safety` `eq-on-beta-function` `eq-on-fixed-point` `def-composite-operator-renormalization` `eq-phi2-anomalous-dimension` `eq-operator-mixing-matrix` `eq-scaling-dimension` `eq-rg-improved-potential` `thm-scheme-independence-beta`
- **손 계산·코드**:
  - `calc-running-coupling`(\(\beta\) 방정식을 풀어 \(\lambda(\mu)\)와 극의 위치) → `code-rg-flow-integration`(4차 룽게-쿠타를 직접 짜서 적분, 닫힌 꼴과 비교, 2루프 항을 넣었을 때의 차이, \(m^2(\mu)\)의 흐름). 기대 값: \(\lambda_0 = 1\)에서 \(\ln(\mu/\mu_0) = 52.638\)에서 극, \(\ln(\mu/\mu_0) = 10\)에서 \(\lambda = 1.2345\)(\(= 1/(1 - 10\cdot\tfrac{3}{16\pi^2})\)) ☆.
  - `calc-wilson-fisher`(\(\lambda_* = \tfrac{16\pi^2}{3}\varepsilon\), \(\beta'(\lambda_*) = \varepsilon\), \(1/\nu = 2 - \tfrac\varepsilon3\)) → `code-on-fixed-points`(\(N = 1, 2, 3, 4\)와 큰 \(N\)에서 \(\lambda_*\), \(\nu\)의 표, \((\tilde m^2, \lambda)\) 평면의 흐름을 적분해 고정점으로 모이는지). 기대 값: \(\varepsilon = 1\)의 1차 어림 \(\nu = 0.6\)(\(N = 1\)), \(0.625\)(\(N = 2\)), \(0.647\)(\(N = 3\))(\(1/\nu = 2 - \tfrac{N + 2}{N + 8}\)) ☆. 실제 3차원 값과는 다르다는 꼬리표.
- **증명 수준**: A. 캘런-시만직의 질량 있는 꼴은 질량에 무관한 스킴에서만
- **받는 예고**(6-1절의 번호): 32, 43, 69, 72
- **문제 방향**: 유카와 이론의 \(\beta\)(8장의 규칙으로. 결과는 집필자가 계산), 6차원 \(\varphi^3\)의 점근적 자유, 두 결합의 흐름과 고정점의 안정성 행렬, \(\gamma_\varphi\)가 2점 함수의 멱을 바꿈, "(→ 『함수적 재규격화군』 15장) 국소 퍼텐셜 어림의 \(\beta\)와 비교".
- **경계**: 윌슨의 운동량 껍질은 12장. QED와 양-밀스의 \(\beta\)는 14·17장. 임계 현상과 \(\varepsilon\) 전개의 높은 차수는 frg. 2루프 계수는 확인 필요로 진술.
- **그림·실험**: \(\beta(\lambda)\)의 그래프와 화살표(네 가지 경우), 흐르는 \(\lambda\), \((\tilde m^2, \lambda)\) 평면의 흐름과 윌슨-피셔 고정점. 실험 후보는 7절.
- **함정**: \(\gamma_m\)(질량)과 \(\gamma_{m^2} = 2\gamma_m\). \(\eta = 2\gamma_\varphi\). 흐름의 방향(\(\mu\)가 커지는 쪽)과 fRG의 \(k\)를 낮추는 방향을 섞지 않습니다.
- **유도 중심**: 아니오

#### 12 유효 장론과 윌슨의 관점

- **절**:
  1. **자르기가 있는 이론과 윌슨의 유효 작용**: 빠른 모드를 적분해 느린 모드의 작용을 얻음. 자르기는 없앨 것이 아니라 이론의 일부.
  2. **운동량 껍질 재규격화군**: 껍질 \([\Lambda - d\Lambda, \Lambda]\)를 1루프로 적분해 \(m^2\)과 \(\lambda\)의 흐름 방정식. 무차원 변수와 \(t = \ln\Lambda\). 11장의 \(\beta\)와 같은 로그 계수. 양자역학 20장의 0+1차원 흐름과의 대응.
  3. **관련, 한계, 무관 연산자**: 가우스 고정점 근처의 선형화, 눈금 차원, 왜 낮은 에너지에서 재규격화 가능한 이론만 보이는가. \(\varphi^6\)의 흐름.
  4. **무거운 입자의 분리와 맞추기**: 두 스칼라 모형에서 무거운 \(\Phi\)를 트리로 적분(운동 방정식), 진폭을 맞춤. 분리 정리는 진술(C). 1루프 맞추기는 개요.
  5. **유효 장론의 예**: 페르미 이론(\(G_{\mathrm F}/\sqrt2 = g^2/8m_W^2\), 뮤온 수명), 빛-빛 산란(오일러-하이젠베르크의 꼴과 차원 세기), 레일리 산란의 \(\omega^4\)(전자기학 10장 링크), 램 이동의 눈금 분리(양자역학 10·14장의 예고).
  6. **재규격화 불가능한 이론의 고리**: \(\varphi^4 + \tfrac{c_6}{\Lambda^2}\varphi^6\)의 1루프. 새 반대항이 필요하지만 \(E/\Lambda\)의 차수마다 유한 개라 예측력이 있음.
  7. **자연스러움과 미세 조정**: 스칼라 질량의 \(\Lambda^2\) 민감성(2절의 흐름으로 숫자), 위계 문제의 진술. 차원 정규화에서는 어떻게 보이는가.
  8. **중력은 유효 장론이다**: 뉴턴 상수의 질량 차원 \(-2\), 무차원 결합 \(GE^2\), 1루프 발산이 곡률의 제곱 꼴이라는 진술(C), 낮은 에너지에서는 잘 정의된 양자 이론. 섭동적 재규격화 불가능성과 자외선 고정점의 가능성(`callout deep data-later="asymptotic-safety"`). **곡률 텐서의 식은 쓰지 않습니다.**
- **선수 장**: **10**. 06, 07, 11(링크만). 양자역학 20장, 전자기학 10·15·16장은 링크
- **`id`**: `def-wilsonian-effective-action` `eq-mode-splitting` `thm-momentum-shell-flow` `eq-shell-flow-mass` `eq-shell-flow-coupling` `eq-dimensionless-flow-equations` `def-relevant-marginal-irrelevant` `eq-operator-scaling-gaussian` `thm-tree-level-matching` `eq-heavy-scalar-eft-lagrangian` `eq-matching-amplitude-expansion` `thm-decoupling` `eq-fermi-constant-matching` `eq-muon-decay-rate` `eq-euler-heisenberg-form` `eq-eft-power-counting` `eq-phi6-one-loop-mixing` `def-naturalness` `eq-scalar-mass-fine-tuning` `eq-gravity-dimensionless-coupling`
- **손 계산·코드**:
  - `calc-heavy-scalar-matching`(\(\mathcal L_1 = -\tfrac12g\Phi\varphi^2\)에서 \(\Phi = -\tfrac{g}{2M^2}\varphi^2 + \dots\), \(\mathcal L_{\mathrm{eff}} \supset +\tfrac{g^2}{8M^2}\varphi^4\), 즉 \(\lambda_{\mathrm{eff}} = -\tfrac{3g^2}{M^2}\). 전체 이론의 \(\mathcal M = g^2[\tfrac{1}{M^2 - s} + \tfrac{1}{M^2 - t} + \tfrac{1}{M^2 - u}]\)의 낮은 에너지 극한과 같음) → `code-eft-matching-error`(전체 진폭과 유효 이론의 진폭(차원 6, 8까지)의 차가 \((s/M^2)^2\), \((s/M^2)^3\)로 줄어드는지). 기대 값 ☆(손).
  - `calc-momentum-shell-flow`(껍질 적분으로 꿰는 예 A의 두 흐름 방정식) → `code-wilson-flow-fine-tuning`(룽게-쿠타로 \(\Lambda_{\mathrm{UV}}\)에서 아래로 적분. \(m^2_{\text{물리}} = (0.01\Lambda_{\mathrm{UV}})^2\)을 얻으려면 \(m^2(\Lambda_{\mathrm{UV}})\)를 몇 자리까지 맞춰야 하는지, \(\lambda\)는 로그로만 변함). 기대 값: \(\lambda = 1\), \(m \ll \Lambda\)에서 \(m^2(\Lambda_{\mathrm{UV}}) \approx m^2_{\text{물리}} - \tfrac{\lambda}{32\pi^2}\Lambda_{\mathrm{UV}}^2\)(\(\lambda\)의 흐름을 무시한 앞선 항) ☆.
- **증명 수준**: C: 분리 정리, 중력의 1루프 발산. B: 1루프 맞추기
- **받는 예고**(6-1절의 번호): 2, 8, 14, 58, 63, 64, 72
- **문제 방향**: 차원 8 연산자까지 맞추기, 운동 방정식으로 연산자 줄이기, 뮤온 수명의 수치(측정값과의 차이는 보정 때문. 값은 확인 필요), \(d = 3\)에서 \(\varphi^6\)이 한계, "(→ 『함수적 재규격화군』 9·12장) 껍질을 매끄러운 조절 함수로 바꾸면", "(→ 『점근적 안전성과 양자 중력』 5장) \(G\)의 무차원 꼴 \(g = Gk^2\)의 흐름이 \(\beta_g = 2g + \dots\)로 시작함".
- **경계**: 정확한 RG 방정식은 frg. 카이랄 섭동론과 HQET는 이름만. 중력의 실제 계산은 점근적 안전성 책. 페르미 이론의 \(V - A\) 구조는 18장이 게이지 이론으로 설명(이 장은 결합의 크기만).
- **그림·실험**: 운동량 껍질, 무차원 평면의 흐름(관련·무관 방향), 전체 이론과 유효 이론의 진폭, 눈금의 사다리.
- **함정**: "무관"은 "중요하지 않다"가 아닙니다(낮은 에너지에서 작아진다는 뜻). 뮤온 붕괴율의 식은 전자 질량을 버린 트리 값입니다.
- **유도 중심**: 아니오

### 4부 게이지 이론

#### 13 양자 전기역학

- **절**:
  1. **게이지 원리와 QED의 라그랑지안**: 위상 대칭을 국소로(양자역학 9장, 전자기학 16장 링크). \(D_\mu = \partial_\mu - iqA_\mu\)와 Peskin의 꼴의 대응.
  2. **광자의 경로적분과 게이지 고정**: 게이지 궤도를 한 번씩만 세기, 아벨에서는 행렬식이 장에 무관, \(\xi\) 게이지의 전파 함수. 4장의 연산자 결과와 같은 답.
  3. **QED의 파인만 규칙**: 규칙 상자. 부호 규칙과 스핀·편극 합.
  4. **전자-양전자 쌍소멸에서 뮤온 쌍으로**: 대각합으로 \(1 + \cos^2\theta\), 전체 단면적과 숫자, 질량이 있을 때.
  5. **콤프턴 산란**: 두 도형, 편극 합, 클라인-니시나 식, 톰슨 극한(전자기학의 고전 결과와 같은 값).
  6. **쿨롱 산란과 자기 모멘트**: 비상대론 극한에서 쿨롱 퍼텐셜의 부호(같은 전하는 밀어냄), 모트 공식, 고든 분해로 \(g = 2\)(전자기학 5장의 자기 모멘트 링크).
  7. **와드-다카하시 항등식**: 경로적분의 변수 바꾸기로 유도. \(k_\mu\mathcal M^\mu = 0\), 꼭짓점과 전파 함수의 관계(\(Z_1 = Z_2\)의 씨앗), 광자가 질량을 얻지 않음.
  8. **전하 켤레와 교차 대칭**: 퍼리 정리, 콤프턴에서 쌍소멸 \(e^+e^- \to \gamma\gamma\)로.
  9. **스칼라 전기역학**: 규칙(3점과 갈매기), 스칼라 쌍 생성, 갈매기가 없으면 와드 항등식이 깨짐.
- **선수 장**: **04**, **06**. 08(링크만. 대각합 공식은 5-1절과 8장의 계획 `id`). 양자역학 9장, 전자기학 5·10·14·16장은 링크
- **`id`**: `def-qed-lagrangian` `eq-qed-lagrangian` `eq-qed-gauge-transformation` `thm-abelian-gauge-fixing` `eq-photon-propagator-xi-gauge` `def-qed-feynman-rules` `eq-ee-mumu-amplitude-squared` `eq-ee-mumu-cross-section` `eq-compton-amplitude` `eq-klein-nishina` `eq-thomson-limit-qed` `eq-coulomb-potential-sign` `eq-mott-cross-section-qed` `thm-gordon-decomposition` `eq-g-factor-tree` `thm-ward-takahashi` `eq-ward-identity-amplitude` `eq-ward-takahashi-vertex` `thm-furry` `eq-crossing-compton-annihilation` `def-scalar-qed-feynman-rules` `eq-scalar-pair-cross-section`
- **손 계산·코드**:
  - `calc-ee-mumu-trace`(질량 0에서 두 대각합의 곱 \(\to\) \(\tfrac14\sum\lvert\mathcal M\rvert^2 = e^4(1 + \cos^2\theta)\)) → `code-ee-mumu-helicity`(명시적 스피너와 감마 행렬로 16개 헬리시티 진폭을 더함, 질량이 있을 때의 각 분포, \(\sigma\)의 숫자). 기대 값: \(\theta = \pi/2\)에서 \(e^4\), \(\sigma\,s = 86.85\) nb GeV² ★.
  - `calc-compton-ward-check`(콤프턴의 두 도형에 \(\varepsilon_\mu \to k_\mu\)를 넣으면 도형 하나씩은 0이 아니고 합이 0) → `code-compton-ward-thomson`(숫자 운동량에서 \(k_\mu\mathcal M^\mu\)의 합이 0, 낮은 에너지에서 \(\sigma \to 0.6652\) b, \(\xi\)를 바꾸어도 진폭이 같음). 기대 값: 합의 크기 \(< 10^{-12}\), \(\sigma_{\mathrm T} = 0.665246\) b.
- **증명 수준**: 모두 A(광자의 LSZ는 스칼라와 다른 점만)
- **받는 예고**(6-1절의 번호): 3, 4, 8, 10, 12, 14, 20, 57, 60, 61, 68
- **문제 방향**: 바바 산란의 구조, \(e^-\mu^-\) 산란과 교차, 헬리시티 보존, 스칼라 QED의 콤프턴, 무른 광자 인자(전자기학 14장의 예고. 14장 7절로 이어짐), 부호 옮기기(Peskin의 QED 규칙).
- **경계**: 고리 보정은 14장. 비가환 게이지 고정과 유령은 15장. \(\gamma_5\)와 약한 상호작용은 18·21장. 넘치면 8절을 줄입니다.
- **그림·실험**: 규칙 표, \(s\) 채널 도형과 각 분포, 콤프턴의 두 도형, 클라인-니시나 곡선, 갈매기 도형.
- **함정**: 전자의 \(q = -e\). 꼭짓점 \(+iq\gamma^\mu\)와 광자 선 \(\eta_{\mu\nu}\)의 부호는 함께 바뀌므로 Peskin과 진폭이 같습니다. 클라인-니시나와 질량 있는 단면적은 확인 필요이므로 유도한 식을 수치와 대조합니다.
- **유도 중심**: 아니오

#### 14 QED의 1루프

- **절**:
  1. **세 개의 1루프 도형**: 겉보기 발산 차수, 재규격화된 라그랑지안과 \(Z_1, Z_2, Z_3, Z_m\), 게이지 대칭이 허락하는 반대항.
  2. **진공 편극**: 일곱 단계로 끝까지. 가로성(차원 정규화), \(\Pi(k^2)\), \(Z_3\).
  3. **흐르는 전하와 윌링 퍼텐셜**: 유효 결합 \(\alpha_{\mathrm{eff}}(k^2)\), \(\beta(e)\), 란다우 극, 가까운 거리에서 쿨롱 퍼텐셜의 보정과 \(2s\) 준위의 이동. 진공을 유전체로 읽기(전자기학 4장 링크).
  4. **전자의 자체 에너지**: \(\Sigma({\mathrlap{/}p})\), \(Z_2\), \(Z_m\). 질량 이동이 \(m\ln\Lambda\)인 까닭(카이랄 대칭). 전자기학 15장의 고전 값 \(\propto 1/r\)과의 비교.
  5. **꼭짓점 보정과 형상 인자**: 로런츠 구조의 분해, \(F_1\)의 발산과 \(Z_1 = Z_2\)의 확인.
  6. **비정상 자기 모멘트**: \(F_2(0) = \alpha/2\pi\)를 파인만 매개변수로 끝까지. 측정값과의 비교.
  7. **적외선 발산과 무른 광자**: \(F_1\)의 적외선 로그(광자 질량으로 정규화), 제동 복사와의 상쇄를 앞선 로그에서(B). 검출기의 분해능이 들어옴. 전자기학 14장 링크.
  8. **램 이동의 구조**: 세 조각(자체 에너지의 베테 로그, 비정상 모멘트, 윌링)의 크기와 부호. 숫자는 윌링 항만 계산하고 나머지는 진술. 12장의 눈금 분리로 읽기.
  9. **재규격화 상수와 스칼라 전기역학**: \(\xi\) 의존(\(Z_2\)는 기대고 \(Z_3\)는 기대지 않음), \(\gamma_m\), 스칼라 QED의 \(\beta = e^3/48\pi^2\).
- **선수 장**: **09**, **10**, **13**. 08, 11(링크만). 양자역학 8·10장, 전자기학 4·14·15장은 링크
- **`id`**: `eq-qed-renormalized-lagrangian` `eq-qed-superficial-degree` `thm-vacuum-polarization-one-loop` `eq-vacuum-polarization-tensor` `eq-vacuum-polarization-function` `eq-qed-z3` `eq-effective-charge` `thm-qed-beta-function` `eq-qed-beta-function` `eq-qed-landau-pole` `eq-uehling-potential` `eq-uehling-shift` `eq-electron-self-energy` `eq-qed-z2-zm` `def-form-factors` `eq-vertex-form-factor-decomposition` `thm-z1-equals-z2` `thm-schwinger-anomalous-moment` `eq-f2-feynman-parameter` `eq-anomalous-magnetic-moment` `eq-soft-photon-factor` `thm-infrared-cancellation` `eq-lamb-shift-pieces` `eq-qed-mass-anomalous-dimension` `eq-scalar-qed-beta-function`
- **손 계산·코드**:
  - `calc-vacuum-polarization-pole`(대각합과 \(\int_0^1dx\,x(1 - x) = \tfrac16\)에서 \(Z_3 = 1 - \tfrac{e^2}{6\pi^2\varepsilon}\), \(\beta = \tfrac{e^3}{12\pi^2}\)) → `code-running-alpha`(\(\Pi(k^2)\)를 1차원 구적으로, 작은 \(k^2\)와 큰 \(k^2\)의 극한, 렙톤 셋으로 \(\alpha^{-1}(m_Z)\), 란다우 극). 기대 값: 꿰는 예 C ★.
  - `calc-anomalous-moment`(\(F_2(0) = \tfrac\alpha\pi\int_0^1dz\int_0^{1 - z}dy\,\tfrac{z}{1 - z} = \tfrac\alpha{2\pi}\)) → `code-anomalous-moment-numeric`(분자의 감마 행렬 대수를 4×4 행렬로 직접 줄여 \((p + p')^\mu\)의 계수를 뽑고 매개변수 적분을 수치로). 기대 값: \(F_2(0)/e^2 = 1/8\pi^2 = 0.012665\)(기획 때 0.0126643) ☆, \(a_e = 0.001\,161\,41\).
  - `calc-uehling-shift`(\(\delta V\)의 델타 함수 어림으로 \(\Delta E_{ns} = -\tfrac{4\alpha^5m}{15\pi n^3}\)) → 짝 코드는 `code-running-alpha`에 넣습니다. 기대 값: \(2s\)에서 \(-27.13\) MHz ☆.
- **증명 수준**: B: 적외선 상쇄, 램 이동의 베테 로그. 나머지 A
- **받는 예고**(6-1절의 번호): 2, 3, 5, 12, 13, 14, 56, 58, 59
- **문제 방향**: \(\Pi^{\mu\nu}\)의 가로성을 자르기로 하면 깨짐, 뮤온의 \(a_\mu\)에 전자 고리가 주는 로그(진술과 차수), 포지트로늄, 일반 \(\xi\)의 \(Z_2\), `[코드]` 스칼라 고리의 진공 편극, 부호 옮기기.
- **경계**: 2루프와 강입자 기여는 진술. 오일러-하이젠베르크의 계수 계산은 문제(값은 확인 필요). 이상은 21장. 넘치면 8절을 콜아웃으로, 9절의 스칼라 QED를 문제로.
- **그림·실험**: 세 도형, \(\Pi(k^2)\)와 흐르는 \(\alpha\), 윌링 퍼텐셜, 꼭짓점 보정, 무른 광자 방출. 실험 후보는 7절.
- **함정**: \(F_2\)의 부호는 5-1절의 분해 식과 고든 분해에서 \(g > 2\)가 되게 확인합니다. \(Z_1, Z_2, Z_m\)의 값은 확인 필요이므로 극을 직접 계산하고 \(Z_1 = Z_2\)로 점검합니다. 페르미온 고리의 \(-1\).
- **유도 중심**: 예


#### 15 비가환 게이지 이론

- **절**:
  1. **비가환 게이지 대칭**: 대학원 수리 9장의 접속과 곡률(`eq-gauge-covariant-derivative`, `eq-field-strength-components`)을 성분으로 옮김. 결합 상수를 밖으로 뺀 꼴과 5-1절의 약속.
  2. **양-밀스 작용과 고전 방정식**: \(-\tfrac14F^aF^a\), \(D_\mu F^{a\mu\nu} = -J^{a\nu}\)(부호는 집필자가 이 책의 약속에서 유도), 비앙키 항등식, 자체 상호작용(3점과 4점). 대학원 수리 9장의 양-밀스 방정식 콜아웃을 받음.
  3. **게이지 궤도와 파데예프-포포프 방법**: 게이지 부피를 떼어 내는 유도(유한 차원 장난감은 대학원 수리 20장 `eq-brst-toy` 링크), 행렬식이 장에 기대는 까닭. 그리보프 복사는 콜아웃.
  4. **유령장**: 행렬식을 그라스만 적분으로. 유령 작용, 유령은 스핀 0인데 반교환하므로 물리 상태가 아님.
  5. **비가환 파인만 규칙**: 규칙 상자(5-1절 (라)). 3-글루온 꼭짓점을 라그랑지안에서 유도해 부호를 고정.
  6. **색 인자의 계산**: 카시미르, \(f^{acd}f^{bcd}\), \(T^aT^bT^a\), 피어츠 꼴(대학원 수리 4장 링크). 진폭에서 색과 운동학을 나누는 법.
  7. **유령과 유니타리성**: \(q\bar q \to gg\)에서 세로 편극이 지워지지 않고, 자른 고리에서 유령이 그것을 뺌(B: 구조와 수치 확인).
  8. **글루온의 자체 에너지**: 글루온 고리, 유령 고리, 4점 올챙이(0), 페르미온 고리. 유령이 있어야 가로. \(Z_3\)의 극.
  9. **점근적 자유**: 보통 게이지에서 \(Z_1, Z_2, Z_3\)로 \(\beta\)를 얻는 구조와 결과. **완전한 계산은 17장.** \(\alpha_s\)의 흐름과 숫자, 가둠은 범위 밖.
- **선수 장**: **08**, **13**. 09, 10, 11, 14(링크만). 대학원 수리 3·4·9·20장, 전자기학 12장은 링크
- **`id`**: `def-nonabelian-gauge-transformation` `eq-nonabelian-covariant-derivative` `eq-nonabelian-field-strength` `eq-infinitesimal-gauge-transformation` `def-yang-mills-lagrangian` `eq-yang-mills-lagrangian` `eq-yang-mills-field-equation` `thm-faddeev-popov` `eq-faddeev-popov-determinant` `def-ghost-field` `eq-ghost-lagrangian` `def-nonabelian-feynman-rules` `eq-three-gluon-vertex` `eq-four-gluon-vertex` `eq-ghost-gluon-vertex` `thm-color-factor-identities` `eq-casimir-values-sun` `thm-ghost-unitarity` `eq-gluon-self-energy-pole` `eq-yang-mills-z3-feynman-gauge` `thm-yang-mills-beta-function` `eq-yang-mills-beta-function` `eq-running-alpha-s`
- **손 계산·코드**:
  - `calc-color-factors-su2`(\(SU(2)\)에서 \(T^a = \sigma^a/2\), \(f^{abc} = \varepsilon^{abc}\)로 \(C_F = \tfrac34\), \(C_A = 2\), \(T^aT^bT^a = -\tfrac14T^b\)) → `code-color-algebra-su3`(겔만 행렬에서 \(f^{abc}\)를 계산해 야코비 항등식, \(C_F = \tfrac43\), \(C_A = 3\), \(T^aT^bT^a = -\tfrac16T^b\), \(f^{acd}f^{bcd} = 3\delta^{ab}\)) ★.
  - `calc-ghost-loop-pole`(유령 고리의 극 부분을 일곱 단계로) → `code-gluon-self-energy-transversality`(글루온 고리와 유령 고리의 극을 텐서 적분 규칙으로 조립해 \(k^\mu\Pi_{\mu\nu}\)가 각각은 0이 아니고 합이 0임, 계수 \(\tfrac53C_A\)) . 기대 값: 꿰는 예 D의 "보통 게이지의 극"(**확인 필요**. 집필자의 값과 다르면 보고). `code-running-alpha-s`(1루프 \(\alpha_s\)의 흐름: \(\alpha_s(10\ \mathrm{GeV}) = 0.1731\), \(\Lambda^{(5)} = 0.088\) GeV ★)는 셋째 코드 상자이고 `data-check`는 `eq-yang-mills-beta-function`.
- **증명 수준**: B: 유니타리성, 보통 게이지의 \(\beta\)(세 상수 가운데 \(Z_3\)만 계산하고 \(Z_1/Z_2\)는 결과를 인용. 인용한 값에는 "확인 필요" 대신 17장의 결과와 맞는다는 점검을 적음)
- **받는 예고**(6-1절의 번호): 10, 16, 17, 21, 23, 25, 41, 57
- **문제 방향**: \(SU(N)\)의 \(d^{abc}\), 수반 표현의 공변 미분, 축 게이지에서는 유령이 분리됨, 쿼크 자체 에너지의 색 인자, 부호 옮기기(Peskin의 3-글루온 꼭짓점. \(g_{\mathrm P} = -g\)).
- **경계**: BRST는 16장. 배경장과 \(\beta\)의 완전한 계산은 17장. 힉스는 18장. 격자와 가둠, 순간자는 하지 않습니다. 넘치면 7절을 줄입니다.
- **그림·실험**: 게이지 궤도와 게이지 고정 면, 규칙 표, 글루온 자체 에너지의 네 도형, \(\alpha_s\)의 흐름.
- **함정**: 유령 고리의 \(-1\)과 글루온 고리의 대칭 인자 \(\tfrac12\). 3-글루온 꼭짓점의 전체 부호는 가로성 점검으로 잡습니다.
- **유도 중심**: 예

#### 16 BRST와 슬라브노프-테일러 항등식

- **절**:
  1. **게이지 고정 뒤에 남는 대칭**: 보조장 \(B^a\)를 넣은 작용, BRST 변환(5-1절). 유한 차원 장난감(대학원 수리 20장)과의 대응.
  2. **멱영성과 게이지 고정의 BRST 꼴**: \(\delta_{\mathrm B}^2 = 0\)의 증명(야코비 항등식), \(\mathcal L_{\mathrm{gf}} + \mathcal L_{\mathrm{gh}} = \delta_{\mathrm B}\Psi\), 물리량이 게이지 고정 함수에 무관함.
  3. **BRST 전하와 물리 상태**: \(Q_{\mathrm B}\), 유령 수, 물리 상태는 코호몰로지. 4중항 기구로 가로 편극만 남음(B). 아벨에서는 굽타-블로일러(4장)로 돌아감.
  4. **슬라브노프-테일러 항등식**: BRST 원천 \(K, L\)을 넣은 \(Z\), \(W\)와 \(\Gamma\)의 항등식, 진-쥐스탱 방정식 \(\int\big[\tfrac{\delta\Gamma}{\delta A}\tfrac{\delta\Gamma}{\delta K} + \tfrac{\delta\Gamma}{\delta c}\tfrac{\delta\Gamma}{\delta L} + \dots\big] = 0\).
  5. **항등식의 귀결**: 글루온 전파 함수의 세로 부분은 고리 보정을 받지 않음, 결합의 보편성 \(Z_1/Z_2 = \tilde Z_1/\tilde Z_2 = Z_{3g}/Z_3\), QED의 와드 항등식으로의 환원.
  6. **재규격화 가능성의 개요**: 발산의 꼴이 항등식의 선형화된 연산자의 코호몰로지로 제한됨(B).
  7. **반괄호와 BV 형식 맛보기**: 장과 반장, 반괄호, 주 방정식 \((S, S) = 0\). 게이지 대수가 열려 있을 때와 중력의 미분동형 BRST는 콜아웃(asymptotic-safety).
  8. **조절 함수와 수정된 항등식**: 질량 꼴의 항 \(\tfrac12m^2A^2\)(조절 함수의 가장 간단한 꼴)을 넣으면 항등식에 우변이 생기는 것을 아벨 이론에서 손으로. \(k \to 0\)에서 원래 항등식으로 돌아감(frg 22장 예고).
- **선수 장**: **15**. 07, 13, 14(링크만). 대학원 수리 4·9·20장은 링크
- **`id`**: `def-nakanishi-lautrup-field` `def-brst-transformation` `eq-brst-transformation-yang-mills` `thm-brst-nilpotency` `eq-gauge-fixing-brst-exact` `thm-gauge-fixing-independence` `def-brst-charge` `def-ghost-number` `thm-physical-states-cohomology` `def-brst-sources` `thm-slavnov-taylor` `eq-slavnov-taylor-generating` `eq-zinn-justin-equation` `eq-gluon-propagator-longitudinal` `thm-coupling-universality` `eq-z-factor-relations-yang-mills` `thm-gauge-theory-renormalizability` `def-antibracket` `eq-master-equation` `thm-modified-ward-identity-mass` `eq-massive-photon-longitudinal` `eq-modified-slavnov-taylor-form`
- **손 계산·코드**:
  - `calc-brst-nilpotency-su2`(\(SU(2)\)에서 \(\delta_{\mathrm B}^2c^a = 0\)과 \(\delta_{\mathrm B}^2A^a_\mu = 0\)을 성분으로) → `code-brst-nilpotency`(그라스만 대수를 직접 짜서 \(SU(2)\), \(SU(3)\)의 상수 장 모형에서 \(\delta_{\mathrm B}^2 = 0\)과 \(\delta_{\mathrm B}(\text{게이지 고정된 작용}) = 0\)을 확인. \(-\tfrac12\) 대신 다른 계수를 넣으면 깨짐). 기대 값: 잔차 0 ☆.
  - `calc-massive-photon-longitudinal`(\(\mathcal L = -\tfrac14F^2 - \tfrac1{2\xi}(\partial A)^2 - \tfrac12m^2A^2\)에서 \(k^\mu k^\nu D_{\mu\nu} = \tfrac{-i\xi k^2}{k^2 + \xi m^2}\)) → `code-longitudinal-propagator`(4×4 핵을 수치로 뒤집어 확인, \(m \to 0\)에서 \(-i\xi\), 14장의 \(\Pi^{\mu\nu}\)를 더해도 세로 부분이 그대로). 기대 값 ☆(손).
- **증명 수준**: B: 4중항 기구, 재규격화 가능성. 나머지 A
- **받는 예고**(6-1절의 번호): 25, 41, 65
- **문제 방향**: 물질장의 BRST 변환과 멱영성, 반유령 방정식, 아벨 ST 항등식에서 \(Z_1 = Z_2\), 란다우 게이지의 유령-글루온 꼭짓점이 재규격화되지 않음(진술과 이유), "(→ 『함수적 재규격화군』 22장) \(\Delta S_k\)의 BRST 변분".
- **경계**: 배경장은 17장. 중력의 BRST는 점근적 안전성 책. BV의 일반 이론과 이상은 하지 않습니다(이상은 21장). 넘치면 7절을 콜아웃으로.
- **그림·실험**: BRST 복합체(유령 수와 \(Q_{\mathrm B}\)의 화살표), 4중항, 항등식의 도형 꼴.
- **함정**: \(\delta_{\mathrm B}\)가 그라스만 홀수라 곱의 미분에서 부호가 생깁니다. 대학원 수리 20장의 장난감은 유클리드이고 \(ib\)를 씁니다. BRST 원천의 글자 \(K\)는 이 장에서만 씁니다.
- **유도 중심**: 예

#### 17 배경장 방법

점근적 안전성 책이 곡률에 대해 그대로 되풀이할 계산입니다. **유클리드 부호로 계산**하고(19장의 대응을 계획 `id`로 링크) 결과를 민코프스키 \(\beta\)로 읽습니다.

- **절**:
  1. **왜 배경장인가**: 보통 게이지의 \(\Gamma\)는 게이지 불변이 아니고 ST 항등식만 만족. 7장 4절의 분해를 게이지장에.
  2. **배경 게이지와 두 가지 게이지 변환**: \(A = \bar A + a\). 양자 변환(\(\bar A\) 고정)과 배경 변환(\(a\)가 수반 표현으로). 게이지 고정 \(-\tfrac1{2\xi}(\bar D^\mu a_\mu)^2\)와 유령.
  3. **배경장 유효 작용의 게이지 불변성**: \(\Gamma[\bar A]\)가 배경 변환에 불변임(증명). 보통의 유효 작용과의 관계는 진술(B).
  4. **\(\beta\) 함수는 배경장의 두 점 함수에서**: \(g\bar A\)가 재규격화되지 않으므로 \(Z_gZ_{\bar A}^{1/2} = 1\), \(\beta = \tfrac12g\,\tfrac{d\ln Z_{\bar A}}{d\ln\mu}\)(부호는 집필자가 확인).
  5. **요동 연산자**: 2차 작용에서 벡터 연산자(스핀 항 \(\propto F\) 포함)와 유령 연산자. 라플라스형 \(-\bar D^2 + E\)의 \(E\)와 \(\Omega\)를 읽음.
  6. **열핵으로 1루프 발산 계산**: 대학원 수리 21장 `eq-heat-kernel-coefficients` `eq-one-loop-divergences-d4`에 넣어 \(\tfrac{11}{12}C_A\). \(Z_{\bar A}\)와 \(\beta = -\tfrac{11}{3}C_A\tfrac{g^3}{16\pi^2}\).
  7. **도형과 물리적 그림**: 배경장 규칙으로 같은 답(개요). 몫: 벡터 \(\tfrac{10}3\), 유령 \(\tfrac13\). 자기장 속 란다우 준위로 읽기: 스핀의 상자성 \(4\)와 궤도의 반자성 \(-\tfrac13\).
  8. **물질과 중력으로 넓히기**: 디랙 페르미온 \(-\tfrac43T_F\), 복소 스칼라 \(-\tfrac13T\). \(g_{\mu\nu} = \bar g_{\mu\nu} + h_{\mu\nu}\)의 예고와, 조절 함수가 배경에 기댈 때 생기는 문제(`callout deep data-later="asymptotic-safety"`). 곡률은 쓰지 않습니다.
- **선수 장**: **11**, **15**. 07, 16, 19(링크만). 대학원 수리 4·9·21장은 링크
- **`id`**: `def-background-field-split` `eq-background-gauge-fixing` `eq-background-ghost-lagrangian` `def-background-gauge-transformation` `thm-background-gauge-invariance` `def-background-effective-action` `thm-background-charge-renormalization` `eq-zg-za-relation` `eq-beta-from-background-z` `def-fluctuation-operators-yang-mills` `eq-vector-fluctuation-operator` `eq-ghost-fluctuation-operator` `eq-yang-mills-one-loop-trace-log` `thm-yang-mills-heat-kernel-divergence` `eq-yang-mills-a2-coefficients` `eq-background-z-factor` `eq-beta-share-vector-ghost` `eq-paramagnetic-diamagnetic` `eq-matter-beta-contributions`
- **손 계산·코드**:
  - `calc-yang-mills-a2-su2`(\(SU(2)\), \(\xi = 1\): 벡터에서 \(\operatorname{tr}E^2 = 4C_A\bar F^2\), \(\tfrac1{12}\operatorname{tr}\Omega^2 = -\tfrac{4}{12}C_A\bar F^2\), 유령 \(-\tfrac1{12}C_A\bar F^2\). 합 \(\tfrac12\cdot\tfrac53 + \tfrac1{12} = \tfrac{11}{12}\)) → `code-yang-mills-heat-kernel`(\(SU(2)\)와 \(SU(3)\)의 수반 행렬과 무작위 상수 \(\bar F^a_{\mu\nu}\)로 대각합을 직접 계산. 페르미온과 스칼라의 몫도) ★.
  - `calc-landau-level-beta`(상수 색 자기장에서 스핀 \(s\) 모드의 에너지 \((2n + 1 - 2s_z)gB\), 제타 함수 합으로 로그 계수 \((2s)^2 - \tfrac13\)) → `code-landau-level-sum`(스칼라 \(-\tfrac13\)(부호 포함), 스핀 ½, 스핀 1의 계수를 후르비츠 제타로. 벡터의 \(\tfrac{10}{3}\)과 유령의 \(\tfrac13\)으로 다시 나눔) ★. 불안정 모드(\(n = 0\), \(s_z = +1\))의 뜻은 콜아웃.
- **증명 수준**: B: 보통 유효 작용과의 동등성, 배경장 도형 계산. 나머지 A
- **받는 예고**(6-1절의 번호): 17, 25
- **문제 방향**: 일반 \(\xi\)에서도 \(\beta\)가 같음(이유), \(SU(N)\) 수반 스칼라의 몫, QED를 배경장으로 다시(14장과 같은 \(\tfrac43\)), 2차원 \(\mathbb{CP}^1\)은 하지 않음, "(→ 『점근적 안전성과 양자 중력』 7장) 배경 미분동형 불변성".
- **경계**: 열핵 계수의 증명은 대학원 수리 21장. 2루프는 하지 않습니다. 중력의 실제 계산과 분할 대칭의 항등식은 점근적 안전성 책.
- **그림·실험**: 배경장과 요동의 도형, 란다우 준위와 스핀 갈라짐, \(\beta\)의 몫을 쌓은 막대.
- **함정**: 열핵의 \(E\) 부호(대학원 수리 21장은 \(-D^2 + E\), Vassilevich는 반대). \(\Omega_{\mu\nu}\)는 수반 표현에서. 벡터의 대각합은 로런츠 지수 4와 색 지수의 곱. 유령은 \(-2\times\tfrac12\)의 무게.
- **유도 중심**: 예

#### 18 힉스 기구

- **절**:
  1. **아벨 힉스 모형**: 스칼라 QED에 깨진 퍼텐셜. \(m_A = \lvert q\rvert v\), 골드스톤이 세로 성분이 됨, 자유도 \(2 + 2 = 3 + 1\). 초전도와의 비유는 콜아웃.
  2. **유니타리 게이지와 \(R_\xi\) 게이지**: 게이지 고정 함수 \(\partial A - \xi m_A\chi\), 전파 함수, 골드스톤과 유령의 질량 \(\xi m_A^2\), 물리량의 \(\xi\) 무관성(트리 예).
  3. **비가환 힉스 기구**: 질량 행렬 \(m^2_{ab} = g^2v^{\mathsf T}\{T_a, T_b\}v\)(규격화는 집필자가 확정), 깨지지 않은 부분군, 골드스톤의 수. \(SU(2)\) 이중항에서 \(m_W = \tfrac12gv\).
  4. **전기약 이론의 구조**: \(SU(2)\times U(1)\), \(W^\pm, Z, \gamma\)의 질량 고유 상태, \(\theta_W\), \(e = g\sin\theta_W\), 전하 공식 \(Q = T_3 + Y\). 숫자는 트리 값.
  5. **페르미온 질량과 유카와 결합**: 카이랄 게이지 이론에서 질량 항이 금지됨, 유카와 결합으로 \(m_f = y_fv/\sqrt2\). 페르미 이론과의 맞추기(12장 링크). 섞임 행렬은 이름만.
  6. **힉스 입자**: \(m_h^2 = \tfrac13\lambda v^2\), 결합이 질량에 비례, \(h \to f\bar f\)의 폭(8장의 식을 씀).
  7. **세로 벡터 보손과 골드스톤 동등 정리**: 세로 편극 \(\varepsilon_L^\mu \approx k^\mu/m\), 높은 에너지에서 골드스톤 진폭과 같음(B), 힉스가 없으면 유니타리성이 깨지는 눈금.
  8. **힉스 질량과 진공 안정성**: \(\lambda\)의 흐름에 톱 쿼크가 주는 음의 기여(8장 8절의 부호), 안정성의 경계, 점근적 안전성이 힉스 질량을 예측하려는 맥락(`callout deep data-later="asymptotic-safety"`). 1루프 \(\beta_\lambda\)의 전체 식은 문헌 값으로 진술(확인 필요).
- **선수 장**: **07**, **15**. 08, 11, 12, 13, 16(링크만). 대학원 수리 3·4장은 링크
- **`id`**: `def-abelian-higgs-model` `eq-abelian-higgs-lagrangian` `eq-abelian-higgs-masses` `thm-higgs-mechanism-counting` `def-r-xi-gauge` `eq-r-xi-gauge-fixing` `eq-r-xi-propagators` `thm-vector-mass-matrix` `eq-vector-mass-matrix` `eq-w-mass` `def-electroweak-theory` `eq-electroweak-covariant-derivative` `eq-weinberg-angle` `eq-z-mass` `eq-electric-charge-formula` `eq-fermion-mass-yukawa` `eq-higgs-mass` `eq-higgs-fermion-width` `thm-goldstone-equivalence` `eq-longitudinal-polarization` `eq-higgs-quartic-sm-relation` `eq-top-yukawa-quartic-running`
- **손 계산·코드**:
  - `calc-abelian-higgs-spectrum`(\(\varphi = \tfrac{1}{\sqrt2}(v + h + i\chi)\)를 넣어 2차까지: \(m_A = \lvert q\rvert v\), \(m_h\), 섞임 항 \(qvA^\mu\partial_\mu\chi\)) → `code-r-xi-propagator`(\(R_\xi\) 게이지의 벡터 전파 함수를 4×4 핵의 역으로, \(\xi = 0, 1, 10^6\)에서 보존 전류 사이의 값이 같음, \(\xi \to \infty\)가 유니타리 게이지). 기대 값: 차 \(< 10^{-10}\).
  - `calc-electroweak-mass-matrix`(\(SU(2)\times U(1)\) 이중항의 4×4 질량 행렬: 고유값 \(0\), \(\tfrac14(g^2 + g'^2)v^2\), \(\tfrac14g^2v^2\) 둘) → `code-vector-mass-matrix`(생성자에서 질량 행렬을 조립. 이중항에서 \(\rho = m_W^2/(m_Z^2\cos^2\theta_W) = 1\), 실수 삼중항을 더하면 \(\rho \ne 1\). 숫자: \(g = 0.6528\), \(g' = 0.3500\), \(\sin^2\theta_W = 0.2233\)) ★.
- **증명 수준**: B: 골드스톤 동등 정리, 유니타리성 한계. \(\beta_\lambda\)는 진술
- **받는 예고**(6-1절의 번호): 17
- **문제 방향**: \(SU(2) \to U(1)\)(수반 힉스), \(SO(3)\)의 깨짐, 스칼라 QED의 콜먼-와인버그(차원 변환. 7장의 문제와 이어짐), \(h \to b\bar b\)의 폭 숫자, \(W_LW_L\) 산란의 \(E^2\) 항, "(→ 『점근적 안전성과 양자 중력』 15장)".
- **경계**: 전기약 이론의 고리 보정, CKM, 중성미자 질량, QCD 현상론은 하지 않습니다. 이상 상쇄는 21장. 유한 온도의 상전이는 20장.
- **그림·실험**: 멕시코 모자와 먹힌 골드스톤, 질량 고유 상태의 회전(\(\theta_W\)), 힉스 결합과 질량의 직선, \(\lambda\)의 흐름 개략(꼬리표를 붙임).
- **함정**: \(\lambda\)의 규격화(꿰는 예 B: \(\lambda = 6\lambda_H\)). \(v = 246\) GeV의 약속(\(\langle H\rangle = v/\sqrt2\)). \(D_\mu\)의 부호(\(-ig\)). 하이퍼전하의 규격화(\(Q = T_3 + Y\)).
- **유도 중심**: 아니오

### 5부 유클리드 장론으로

#### 19 유클리드 장론

뒤 두 책의 출발점입니다. 19장이 끝나면 독자는 이 책의 어느 식이든 유클리드 꼴로 옮길 수 있어야 합니다. 대학원 수리 18~21장과 양자역학 18·19장이 유클리드에서 세운 것과 **합류**하는 장이므로, 그 장들의 식을 다시 유도하지 않고 대응표로 잇습니다.

- **절**:
  1. **윅 회전**: \(t = -i\tau\), 회전 방향과 \(i\varepsilon\), \(iS = -S_{\mathrm E}\). 상대성이론의 \(t_{\mathrm E}\)와 같은 것. 양자역학 18장 링크.
  2. **유클리드 생성 범함수와 부호 사전**: 5-1절 (나)의 표를 유도하고, 5·7장의 모든 식을 옮김. 대학원 수리 18장의 정의와 같아짐을 확인.
  3. **슈윙거 함수**: 유클리드 상관 함수, \(O(4)\) 대칭, \(\Delta_{\mathrm E}(r)\), 질량 간극과 지수 감소, 셸렌-레만 표현의 유클리드 꼴.
  4. **유클리드 페르미온**: \(\gamma_{\mathrm E}\), \(\bar\psi\)와 \(\psi\)가 독립 변수, \(S_{\mathrm E} = \int\bar\psi(\gamma_{\mathrm E}D + m)\psi\), 전파 함수. 대학원 수리 5·20장 링크.
  5. **유클리드 게이지 이론**: \(A_4^{\mathrm E} = -iA_0\), \(\tfrac14F^aF^a \ge 0\), 전기장이 허수로 보이는 것, \(\theta\) 항은 회전해도 허수. 순간자는 이름만.
  6. **반사 양수성과 재구성**: 자유장에서 확인(B), 재구성 정리 진술(C). 유령 극이 있는 전파 함수는 양수성을 깸(고차 미분 이론의 문제. asymptotic-safety 콜아웃).
  7. **통계역학과 같은 꼴**: \(e^{-S_{\mathrm E}}\)와 볼츠만 무게. **통계역학을 모르는 독자에게** 이징 모형을 한 문단으로 소개하고 사전(결합 ↔ 온도, 질량 ↔ 상관 길이의 역수, 연속 극한 ↔ 임계점)을 만듦. 본격적인 내용은 frg 1부.
  8. **유클리드에서 다시 보는 유효 작용과 재규격화군**: \(\Gamma_{\mathrm E} = S_{\mathrm E} + \tfrac12\operatorname{Tr}\ln S_{\mathrm E}^{(2)}\), 12장의 윌슨 작용, 그리고 \(\Delta S_k = \tfrac12\int\varphi R_k\varphi\)를 더해 \(\Gamma_k\)를 정의하는 한 걸음(개념만. 흐름 방정식은 쓰지 않고 frg 10·11장으로).
- **선수 장**: **05**, **07**, **08**. 03, 12, 15(링크만). 양자역학 18·19장, 대학원 수리 5·12·18·19·20장, 상대성이론 2장은 링크
- **`id`**: `def-wick-rotation` `eq-wick-rotation-action` `eq-euclidean-scalar-action` `def-euclidean-generating-functional` `thm-minkowski-euclidean-dictionary` `eq-euclidean-effective-action-sign` `def-schwinger-functions` `eq-euclidean-propagator-position` `eq-mass-gap-decay` `def-euclidean-gamma-matrices` `eq-euclidean-dirac-action` `eq-euclidean-fermion-propagator` `eq-euclidean-gauge-field` `eq-euclidean-yang-mills-action` `def-reflection-positivity` `thm-osterwalder-schrader` `eq-reflection-positivity-free` `thm-statistical-mechanics-dictionary` `eq-boltzmann-weight-correspondence` `eq-correlation-length-mass` `eq-euclidean-one-loop-effective-action` `def-regulator-term-preview`
- **손 계산·코드**:
  - `calc-euclidean-propagator`(질량 0에서 \(\Delta_{\mathrm E} = \tfrac{1}{4\pi^2r^2}\)를 4차원 각 적분으로, 질량이 있을 때 \(\tfrac{m}{4\pi^2r}K_1(mr)\)) → `code-euclidean-propagator`(반지름 푸리에 적분의 수치 값과 베셀 함수, 3장의 공간꼴 위트만 함수와 같은 값, 큰 \(r\)에서 \(e^{-mr}\)) ★.
  - `calc-reflection-positivity`(\(0+1\)차원 \(C(\tau) = \tfrac{1}{2m}e^{-m\lvert\tau\rvert}\)에서 \(\tau_i > 0\)인 점들의 행렬 \(C(\tau_i + \tau_j)\)는 계수 1이고 양의 준정부호) → `code-reflection-positivity`(그람 행렬의 고유값. 파울리-빌라스 꼴 \(\tfrac{1}{p^2 + m_1^2} - \tfrac{1}{p^2 + m_2^2}\)에서는 음의 고유값). 기대 값: \(\tau = (0.3, 0.7, 1.1, 1.9)\), \(m_1 = 1\), \(m_2 = 2\)에서 가장 작은 고유값 \(-0.00791\) ☆.
- **증명 수준**: B: 반사 양수성. C: 재구성 정리
- **받는 예고**(6-1절의 번호): 27, 29, 36, 70
- **문제 방향**: QED 작용의 유클리드 꼴, 유카와 이론의 유클리드 규칙, \(\operatorname{tr}\)의 부호가 바뀌는 곳 세기(부호 옮기기), 2차원 이징 사슬의 전이 행렬(가장 작은 통계역학), "(→ 『함수적 재규격화군』 12장) \(R_k\)의 조건 셋".
- **경계**: 유한 온도는 20장. 통계역학 본론, 격자 장론, 흐름 방정식은 frg. 굽은 공간의 유클리드 작용은 점근적 안전성 책. 넘치면 5절을 줄입니다.
- **그림·실험**: 복소 시간 평면과 회전, \(\Delta_{\mathrm E}(r)\)의 곡선, 반사(\(\tau \to -\tau\)), 사전의 표, 격자 스핀과 장.
- **함정**: 유클리드 \(\gamma_5\)와 \(\varepsilon_{\mathrm E}\)의 부호(5-1절 (바)). 페르미온 핵의 \(\mp i\gamma_{\mathrm E}p\)는 대학원 수리 20장과 맞춥니다. 아래 첨자 E를 붙이는 규칙(5-7절).
- **유도 중심**: 아니오

#### 20 유한 온도 장론 맛보기

- **절**:
  1. **분배 함수는 주기적인 경로적분이다**: \(\mathcal Z = \operatorname{Tr}e^{-H/T}\)(양자역학 18장 링크). 통계역학의 최소한(볼츠만 무게, 자유 에너지 \(F = -T\ln\mathcal Z\), 압력)을 이 자리에서 정의.
  2. **주기와 반주기**: 보손은 \(\varphi(\tau + 1/T) = \varphi(\tau)\), 페르미온은 반주기(8장 2절, 대학원 수리 20장 `eq-antiperiodic-determinant` 링크). KMS 조건.
  3. **마쓰바라 진동수와 진동수 합**: \(T\sum_n\tfrac{1}{\omega_n^2 + \omega^2} = \tfrac{1}{2\omega}[1 + 2n_B(\omega)]\)를 윤곽 적분으로 유도. 진공 부분과 열 부분의 분리.
  4. **자유 기체**: \(F/V = -\tfrac{\pi^2}{90}T^4\)(보손 자유도 하나), 페르미온은 \(\tfrac78\). 흑체 복사(광자 둘).
  5. **열적 질량**: 올챙이의 열 부분에서 \(m_{\mathrm{th}}^2 = \tfrac{\lambda T^2}{24}\). 자외선 발산은 \(T = 0\)의 반대항으로 지워짐. 고리 사슬의 재합이 필요한 까닭은 진술.
  6. **유한 온도 유효 퍼텐셜과 대칭 회복**: \(V(\phi, T)\), 높은 온도 전개, 임계 온도(꿰는 예 B). 상전이의 차수는 콜아웃.
  7. **차원 축소**: 높은 온도에서 \(n = 0\) 모드만 가벼움, 4차원 열적 이론이 3차원 유클리드 이론으로. 적외선 문제의 진술. 통계장론과의 다리(frg).
  8. **가속 관측자의 온도**: 린들러 좌표(상대성이론 2장 `def-rindler-coordinates` 링크)에서 유클리드 시간이 각도가 되고 주기 \(2\pi/a\)에서 \(T = a/2\pi\). 호킹 온도는 `callout deep data-later="black-holes"`.
- **선수 장**: **07**, **09**. 08, 10, 19(링크만). 양자역학 18장, 대학원 수리 20장, 전자기학 8장, 상대성이론 2장은 링크
- **`id`**: `def-thermal-partition-function` `eq-thermal-path-integral` `eq-free-energy-definition` `thm-periodicity-boson-fermion` `eq-kms-condition` `def-matsubara-frequencies-field` `thm-matsubara-sum` `eq-matsubara-sum-boson` `eq-matsubara-sum-fermion` `eq-free-boson-free-energy` `eq-free-fermion-free-energy` `thm-thermal-mass-phi4` `eq-thermal-mass-phi4` `eq-thermal-tadpole-integral` `eq-thermal-effective-potential` `eq-high-temperature-expansion` `eq-critical-temperature` `def-dimensional-reduction` `thm-unruh-temperature` `eq-unruh-temperature`
- **손 계산·코드**:
  - `calc-thermal-mass`(\(\int\tfrac{d^3p}{(2\pi)^3}\tfrac{n_B(p)}{p} = \tfrac{T^2}{12}\)에서 \(m_{\mathrm{th}}^2 = \tfrac\lambda2\cdot\tfrac{T^2}{12}\)) → `code-matsubara-sum`(진동수 합을 직접 더해 닫힌 꼴과 비교, 질량이 있을 때의 열 적분. \(m/T = 0.05\)에서 \(0.07953\,T^2\)이고 전개 \(\tfrac1{12} - \tfrac{m}{4\pi T} = 0.07935\)) ★.
  - `calc-free-energy-boson`(\(T\int\tfrac{d^3p}{(2\pi)^3}\ln(1 - e^{-p/T}) = -\tfrac{\pi^2T^4}{90}\)) → `code-thermal-potential`(\(J_B(y^2)\)의 수치 적분과 높은 온도 전개, \(O(N)\) 퍼텐셜의 최솟값이 \(T_c\)에서 0으로, 페르미온의 \(\tfrac78\)). 기대 값: 꿰는 예 A·B ★☆.
- **증명 수준**: B: KMS, 차원 축소. 고리 사슬의 재합은 진술
- **받는 예고**(6-1절의 번호): 6, 41, 70
- **문제 방향**: 페르미온 진동수 합, 화학 퍼텐셜이 있는 복소 스칼라, 슈테판-볼츠만 상수(전자기학 8장과 대조), 3차 항 \(-\tfrac{M^3T}{12\pi}\)의 출처(영 모드), 데바이 질량(스칼라 QED. 진술과 차수), "(→ 『블랙홀』)".
- **경계**: 실시간 형식, 수송, 게이지 이론의 열역학은 하지 않습니다. 호킹 복사는 black-holes. 임계 현상은 frg.
- **그림·실험**: 유클리드 시간의 원통, 윤곽 적분, \(V(\phi, T)\)의 온도별 곡선, 린들러 쐐기의 유클리드 회전.
- **함정**: 역온도 \(\beta\)를 쓰지 않습니다(5-8절). 높은 온도 전개는 \(M \ll T\)에서만. 깨진 상의 골드스톤 고리는 \(M_G^2 < 0\) 구간에서 허수부가 생깁니다(앞선 항만 쓴다고 밝힘).
- **유도 중심**: 아니오

#### 21 이상

- **절**:
  1. **고전 대칭이 양자에서 깨질 때**: 벡터와 축 대칭, 고전 보존 법칙 \(\partial_\mu j_5^\mu = 2im\bar\Psi\gamma_5\Psi\), 정규화가 두 대칭을 함께 지킬 수 없음.
  2. **란다우 준위로 보는 이상**: 나란한 \(\mathbf E\)와 \(\mathbf B\)에서 가장 낮은 준위의 스펙트럼 흐름으로 \(\tfrac{q^2}{2\pi^2}\mathbf E\cdot\mathbf B\). 1+1차원의 같은 그림.
  3. **삼각형 도형**: 선형 발산 적분의 이동이 표면 항을 남김. 벡터 전류를 지키면 축 전류가 깨짐. 차원 정규화의 \(\gamma_5\).
  4. **후지카와 방법**: 유클리드에서 카이랄 변환의 야코비안, 디랙 연산자의 고유 함수로 정규화, \(\lim_{M\to\infty}\operatorname{tr}\gamma_5e^{{\mathrlap{/}D}^2/M^2}\).
  5. **열핵으로 계산**: \(-{\mathrlap{/}D}^2 = -D^2 + E\)(대학원 수리 21장 `eq-dirac-gauge-endomorphism`)에서 \(\tfrac{1}{16\pi^2}\operatorname{tr}(\gamma_5a_2)\). 조절 함수에 무관. 민코프스키 식으로 되돌리며 \(\varepsilon\)의 부호를 확인.
  6. **지표 정리와의 연결**: \(n_+ - n_-\)와 \(\int F\tilde F\). 아티야-싱어 정리는 진술(C), 대학원 수리 9장 `eq-instanton-number` 링크.
  7. **게이지 이상과 상쇄**: \(\operatorname{tr}(T^a\{T^b, T^c\})\), 게이지 이상이 있으면 ST 항등식이 깨져 이론이 성립하지 않음(B). 표준 모형 한 세대의 상쇄를 셈.
  8. **중성 파이온의 붕괴**: 이상이 진폭을 정함, \(\Gamma = \tfrac{\alpha^2m_\pi^3}{64\pi^3f_\pi^2}\), 색의 수 3. 아들러-바딘 정리와 't Hooft의 이상 맞춤은 진술(C).
  9. **대각합 이상 맛보기**: 눈금 대칭의 전류와 \(T^\mu{}_\mu\), 양자에서는 \(\beta\) 함수에 비례. 굽은 공간의 꼴은 \(a_2\)의 적분이라는 진술(대학원 수리 21장의 콜아웃을 받음)과 `callout deep`(asymptotic-safety, black-holes).
- **선수 장**: **08**, **14**, **19**. 15, 17, 18(링크만). 대학원 수리 7·9·21장, 양자역학 7장, 전자기학 12장은 링크
- **`id`**: `def-axial-current` `eq-classical-axial-divergence` `thm-chiral-anomaly` `eq-chiral-anomaly` `eq-anomaly-e-dot-b` `eq-landau-level-spectral-flow` `thm-triangle-anomaly` `eq-triangle-shift-surface-term` `thm-fujikawa-jacobian` `eq-fujikawa-jacobian` `eq-fujikawa-regulated-trace` `eq-anomaly-heat-kernel` `thm-anomaly-index-relation` `eq-index-density` `def-gauge-anomaly-coefficient` `thm-anomaly-cancellation-sm` `eq-anomaly-cancellation-conditions` `eq-pion-decay-rate` `thm-trace-anomaly-flat` `eq-trace-anomaly-beta`
- **손 계산·코드**:
  - `calc-anomaly-heat-kernel`(유클리드에서 상수 \(F_{12} = B_1\), \(F_{34} = B_2\): \(\tfrac12\operatorname{tr}(\gamma_5E^2) = 4q^2B_1B_2\), 지표 밀도 \(\tfrac{q^2}{4\pi^2}B_1B_2 = \tfrac{q^2}{32\pi^2}\varepsilon_{\mathrm E}^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma}\)) → `code-anomaly-trace-landau`(유클리드 감마 행렬로 대각합을 직접, 영모드의 카이랄성이 \(+1\), 민코프스키의 오른손 해밀토니안 \(+\boldsymbol\sigma\cdot\boldsymbol\pi\)에서 가장 낮은 란다우 준위의 에너지가 \(+p_z\)) ★.
  - `calc-anomaly-cancellation`(꿰는 예 D의 네 합) → `code-anomaly-cancellation`(유리수 계산으로 네 조건, 색의 수를 바꾸면 쿼크 전하가 어떻게 바뀌어야 하는지, \(\Gamma(\pi^0 \to \gamma\gamma) = 7.75\) eV와 \(N_c^2\) 의존) ☆.
- **증명 수준**: B: 삼각형 도형의 완전한 계산(표면 항까지는 A), 게이지 이상과 일관성. C: 아티야-싱어, 아들러-바딘, 이상 맞춤
- **받는 예고**(6-1절의 번호): 10, 21, 24, 25, 42, 43, 55
- **문제 방향**: 1+1차원의 이상(거품 하나), \(\gamma_5\)를 반교환시키는 차원 정규화가 왜 0을 주는가, 비가환 꼴의 계수, 중입자 수와 렙톤 수의 이상(진술), 부호 옮기기(\(\varepsilon^{0123} = +1\) 관례의 식. Bilal·스레드니키의 꼴), "(→ 『점근적 안전성과 양자 중력』) 굽은 공간의 대각합 이상".
- **경계**: 순간자와 \(\theta\) 진공, 카이랄 섭동론, 중력 이상은 하지 않습니다. 굽은 공간의 대각합 이상 계수는 진술만(곡률을 쓰지 않음). 넘치면 9절을 콜아웃으로, 3절의 계산을 줄입니다.
- **그림·실험**: 삼각형 도형, 란다우 준위와 스펙트럼 흐름, 고유값의 짝과 영모드, 이상 상쇄의 표.
- **함정**: **\(\varepsilon\)과 \(\gamma_5\)의 부호가 이 책에서 가장 걸리는 곳입니다.** 5-1절 (바)의 세 꼴(\(\mathbf E\cdot\mathbf B\), \(F\tilde F\), \(\varepsilon FF\))이 서로 맞는지 성분으로 확인합니다. 대각합 이상의 부호(\(T^\mu{}_\mu = \pm\tfrac{\beta(e)}{2e}F^2\))는 기획 때 확인하지 못했으므로 눈금 변환에서 직접 유도합니다. \(f_\pi\)의 규격화(92 MeV).
- **유도 중심**: 예

## 9. 검증

- **기획 때 한 검산.** 5절의 부호와 8절의 기대 값은 2027-01-01에 클라우드 컨테이너의 Python 3.13(NumPy 2.6, SciPy 1.18, SymPy 1.14, mpmath)로 계산했습니다. 스크립트는 세션의 작업 폴더(`qft-plan/verify1_gamma.py`~`verify6_misc.py`)에 있고 저장소에는 없습니다. 집필자는 이 값을 옮기지 말고 **자기 코드로 다시 얻습니다.** 다르면 본문을 맞추지 말고 보고합니다.

| 확인한 것 | 방법 1 | 방법 2 | 결과 |
|---|---|---|---|
| 감마 행렬의 대수와 대각합(5-1절 (다) 전부) | 바일 표현의 4×4 행렬로 직접 | \(d = 2, 4, 6\)의 클리퍼드 행렬로 \(d\) 의존을 맞춤 | 모두 일치. \(\operatorname{tr}(\gamma_5\gamma^0\gamma^1\gamma^2\gamma^3) = -4i\) |
| 스피너 관계(\(\bar uu = 2m\), 스핀 합) | 명시적 스피너 | 사영 연산자 \(-{\mathrlap{/}p} \pm m\) | 일치 |
| \(\varphi^4\)의 \(\beta = 3\lambda^2/16\pi^2\) | \(\overline{\mathrm{MS}}\)의 극(SymPy \(\varepsilon\) 전개) | 콜먼-와인버그 퍼텐셜의 \(\mu\) 무관성. 그리고 자르기 수치 적분의 로그 계수(0.0126649 대 \(1/8\pi^2 = 0.0126651\)) | 세 방법 일치 |
| \(\gamma_m = \lambda/32\pi^2\), \(Z_m\), \(Z_\lambda\) | 극 | 퍼텐셜의 \(\mu\) 무관성 | 일치 |
| 콜먼-와인버그: \(\overline{\mathrm{MS}}\)의 \(-\tfrac32\), 자르기의 \(-\tfrac12\), 질량 없는 꼴의 \(-\tfrac{25}{6}\) | \(I_1\)을 적분(SymPy) | 자르기 적분의 닫힌 꼴과 수치 적분(차 0, 큰 \(\Lambda\)에서 \(10^{-7}\)) | 일치 |
| \(O(N)\)의 \(\beta = (N + 8)\lambda^2/48\pi^2\) | 퍼텐셜의 \(\mu\) 무관성 | \(N = 1\)에서 위 값 | 일치 |
| 진공 편극 \(\Pi(k^2)\)와 QED \(\beta = e^3/12\pi^2\) | 유클리드 4차원 운동량의 직접 수치 적분(대각합을 행렬로, \(\Pi(k_2) - \Pi(k_1) = 0.007009\)) | 파인만 매개변수 식(0.007009). 그리고 열핵 \(\operatorname{tr}a_2 = \tfrac23q^2F^2\) | 일치 |
| \(g - 2\): \(F_2(0) = \alpha/2\pi\) | 분자의 감마 대수를 행렬로 줄여 수치 적분(\(\lvert F_2\rvert/e^2 = 0.0126643\)) | 닫힌 값 \(1/8\pi^2 = 0.0126651\) | **크기만 확인.** 부호는 측정(\(g > 2\))과 교과서 결과에 기댐 |
| \(e^+e^- \to \mu^+\mu^-\)의 \(1 + \cos^2\theta\) | 명시적 스피너의 헬리시티 합 | 대각합 공식 | 일치 |
| 양-밀스 \(\beta\)의 \(\tfrac{11}{3}C_A\), 몫 \(\tfrac{10}{3} + \tfrac13\) | 배경 게이지 \(\xi = 1\)의 열핵 계수를 \(SU(2)\), \(SU(3)\)의 수반 행렬로 | 상수 색 자기장의 란다우 준위 합(제타 함수, SymPy) | 일치. **보통 게이지의 도형 계산은 하지 않음** |
| 물질의 몫(디랙 \(-\tfrac43T\), 복소 스칼라 \(-\tfrac13T\)) | 열핵 | 란다우 준위 합 | 일치 |
| 카이랄 이상의 계수와 부호 | 열핵의 \(\tfrac12\operatorname{tr}(\gamma_5E^2) = 4B_1B_2\)와 영모드의 카이랄성 | 오른손 해밀토니안 \(+\boldsymbol\sigma\cdot\boldsymbol\pi\)의 가장 낮은 란다우 준위(에너지 \(+p_z\), 잔차 0) | \(\partial_\mu j_5^\mu = +\tfrac{q^2}{2\pi^2}\mathbf E\cdot\mathbf B\) |
| 열적 질량 \(\lambda T^2/24\), 자유 에너지 \(-\pi^2T^4/90\) | 수치 적분 | 닫힌 값(제타 함수). 질량 있는 경우 높은 온도 전개 | 일치 |
| 유클리드 전파 함수 \(\tfrac{m}{4\pi^2r}K_1(mr)\) | 진동 적분(`mpmath.quadosc`. 4.7초라 본문 코드는 반주기 가우스 구적을 씀) | 베셀 함수 | \(0.0152465\) |
| 0차원 \(\varphi^4\)의 \(-\tfrac\lambda8 + \tfrac{\lambda^2}{12}\) | 모멘트 전개 | 대칭 인자의 합(\(\tfrac18\); \(\tfrac1{16} + \tfrac1{48}\)) | 일치 |
| 꼬임의 에너지 \(2m^3/\lambda\), 카시미르 \(-\pi/24L\), 높은 온도 전개, 반사 양수성의 고유값, 유카와 붕괴의 대각합, 전기약 숫자 | 수치 | 닫힌 식 | 일치(`verify6_misc.py`) |

  - **한 가지 방법이나 손으로만 확인한 것**(☆): 3-글루온·유령·스칼라 QED 꼭짓점의 부호(라그랑지안에서 손으로), BRST의 멱영성 부호, 고든 분해, 맞추기 \(\lambda_{\mathrm{eff}} = -3g^2/M^2\), 운동량 껍질의 두 흐름 방정식, 문턱에서의 스킴 관계, 윌슨-피셔의 \(\nu\), \(T_c\), 이상 상쇄의 합, 질량 항 \(2im\bar\Psi\gamma_5\Psi\), 세로 전파 함수.
  - **확인 필요로 남은 것**은 `PROGRESS.md`의 "확인 필요" 목록에 장 번호와 함께 모았습니다(상수와 측정값, 보통 게이지의 양-밀스 \(Z\) 상수, QED의 \(Z_1, Z_2, Z_m\), \(F_2\)의 부호 추적, 2루프 \(\varphi^4\), 단면적 공식 몇, 오일러-하이젠베르크, 대각합 이상, Peskin의 \(\epsilon^{0123}\), 스레드니키 3부의 장 번호, 실행기의 판). 8절에는 그 자리에 "확인 필요"나 ☆로 표시했습니다. 집필자는 자기 장의 것을 직접 확인하고 출처나 방법을 보고합니다.
- **유도와 공식은 기호 계산(SymPy)이나 수치 계산으로 따로 검산합니다.** 스크립트는 메인 세션이 준 작업 폴더의 `chNN/`에 두고, 무엇을 어떻게 확인했는지 보고합니다. 코드 상자의 코드는 그대로 실행합니다(4-2절의 규칙 11).
- **손 계산의 값은 코드와 독립적으로 한 번 더 확인합니다.** 코드가 손 계산을 따라 쓴 것이면 둘이 같이 틀립니다. 다른 정규화, 다른 게이지, 수치 적분, 8절의 기대 값 가운데 하나로 대조합니다.
- **부호가 걸린 식은 5-1절의 점검 값으로 확인합니다.** 감마 행렬을 쓰는 코드는 \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\)를, 전파 함수를 쓰는 장은 \((-\partial^2 + m^2)\Delta_F = \delta^4\)를, 에너지-운동량 텐서는 \(T^{00} > 0\)을, 자체 에너지는 "\(\Sigma > 0\)이면 질량이 커진다"를, \(\beta\) 함수는 5-1절 (마)의 부호를 확인합니다.
- **도형 계산은 대칭 인자, 페르미온 고리의 \(-1\), \(i\)의 수를 따로 셉니다.** "(규칙의 \(i\)) × (윅 회전의 \(i\)) × (대칭 인자) × (고리의 부호)"를 한 줄에 적고 적분으로 넘어갑니다.
- **게이지 이론의 계산은 게이지 불변성으로 점검합니다**: \(k_\mu\mathcal M^\mu = 0\), \(k_\mu\Pi^{\mu\nu} = 0\), \(Z_1 = Z_2\), \(\xi\)를 바꾸어도 물리량이 같음. **발산하는 계산은 두 정규화로 로그의 계수를 한 번 대조합니다**(9·10·14장).
- **근사는 정확한 값 옆에 놓습니다**(높은 온도 전개, 앞선 로그, 비상대론 극한, 질량을 버린 식). 오차가 버린 항의 크기와 맞는지 봅니다.
- **숫자 예제는 단위를 붙인 대입을 적고**(5-2절) 결과를 아는 크기와 견줍니다. 측정값에는 조건과 출처를 적고 트리 값과 가려 적습니다.
- 장의 종류별로 꼭 확인할 것은 다음과 같습니다.
  - **1~4장**: 모든 부호를 5-1절 (가)·(다)와. 에너지의 양수성. 교환·반교환 관계가 모드 전개와 맞는지. 수동 변환과 능동 변환.
  - **5~8장**: 대칭 인자는 짝짓기를 세는 코드로. \(\Gamma\)의 부호 사전. 대각합 공식은 4×4 행렬로 전부.
  - **9~12장**: 꿰는 예 A의 값과 한 글자라도 다르면 멈추고 보고합니다. \(\varepsilon\)의 약속. \(\mu\) 무관성.
  - **13·14장**: 와드 항등식. \(q = -e\). 측정값의 출처. \(Z\) 상수는 확인 필요이므로 극을 직접 계산.
  - **15~18장**: 색 인자는 행렬로. 가로성. \(\beta\)의 몫은 꿰는 예 D와. 17장은 열핵의 \(E\)와 \(\Omega\)의 부호를 대학원 수리 21장의 장 파일에서 확인.
  - **19~21장**: 부호 사전의 모든 줄을 예 하나로 확인. 유클리드 감마. **21장은 \(\varepsilon\)과 \(\gamma_5\)의 부호를 성분으로 확인.**
- **연습문제의 풀이와 퀴즈의 정답도 모두 검산합니다.** 답이 깔끔하지 않으면 숫자를 바꿉니다. 그림 속 곡선은 실제 식으로 계산합니다(4-5절).
- **다른 교재의 관례와 출처는 직접 확인한 것만 적습니다**(5-1절, 1-5절). Peskin의 식을 옮길 때는 "\((+,-,-,-)\) 관례에서는"이라고만 쓰고, 옮긴 식은 성분으로 확인합니다. 출처가 주장의 어디까지 덮는지와 그 글의 부호·단위가 이 책과 다른지도 적습니다.
- **앞 책의 정리를 끌어 쓸 때는 그 장 파일에서 `id`, 가정, 식을 확인합니다**(특히 유클리드와 민코프스키의 부호). 6-1절에서 자기 장이 받을 주제를 실제로 받았는지 확인합니다.
- **끝나면 HTML을 스크립트로 점검합니다.**
  - 태그 짝, `id` 중복, `a.ref`의 대상, `\( \)`·`\[ \]`의 짝, 8절의 미리 정한 `id`가 모두 있는지
  - **종류 이름 중복 0건**: 정규식 `(정리|예제|정의|손 계산|코드|문제|수학 상자) <a class="ref" href="#(thm|ex|def|calc|code|prob|math)-`
  - **`eq-` 참조 바로 앞이 "식"**인지
  - 참조 뒤 조사(을/를, 와/과, 은/는)
  - `\qquad`, `\quad`로 식 둘을 한 줄에 잇지 않았는지, `class=\"` 꼴이 0건인지
  - 번호 식이 콜아웃이나 접은 `details` 안에 있지 않은지. `details.proof` 안에 `∎`를 쓰지 않았는지
  - 그리스 글자 명령에 다음 글자가 붙지 않았는지: 정규식 `\\(alpha|beta|gamma|delta|varepsilon|eta|theta|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|phi|varphi|chi|psi|omega|hbar|cdot|quad|partial|nabla|times)[A-Za-z]`(`\eta`와 `\beta`가 `\etaX`, `\betaX`로 붙는지. `\theta`, `\zeta`가 잘못 잡히면 눈으로 가림)
  - **`\epsilon`이 0건**인지. `\Box`가 0건인지. `\slashed`가 0건인지(KaTeX에 없음)
  - `box post`, `callout ml`, `data-sim`, `data-run="local"`, `<style`이 0건인지
  - `data-later`의 값이 `frg`, `asymptotic-safety`, `black-holes`뿐인지. `relativity/chapters/ch0[3-9]`와 `ch1[0-5]`로 가는 링크가 0건인지
  - "필드", "다이어그램", "정점", "메커니즘", "전파 인자", "바인베르크"가 0건인지(5-9절)
  - 코드 상자마다 `data-check`가 있고 그 대상이 있는지. 코드가 60줄·72자 이내인지
- **페이지 점검**은 CLAUDE.md 7절을 따릅니다. 렌더링 점검은 메인 세션이 합니다.
  - 가로 넘침(375px)은 고리 적분의 식, 꼭짓점 규칙, 4×4 행렬을 특히 봅니다. **파인만 도형의 선이 다크 모드에서 보이는지** 봅니다
  - 손 계산·코드 상자에 번호가 붙고, 실행 버튼을 누르면 "기대 출력과 같습니다"가 나오는지. 컨테이너에서 `cdn.jsdelivr.net`이 막혀 KaTeX와 실행기가 내려받아지지 않으면 그 항목은 "점검 못 함"으로 적고 사용자에게 알립니다
  - `{\mathrlap{/}p}`, `{\mathrlap{/}\partial}`의 모양(5-8절)
- **알려진 함정**: SymPy의 `integrate`는 기호 매개변수가 든 로그에서 실패하거나 끝나지 않을 수 있습니다(수치 구적으로). `gamma`는 SymPy에서 감마 함수의 이름이라 감마 행렬 변수와 겹칩니다(`sp.gamma`로만 부름). NumPy 2에서 `np.trapz`는 `np.trapezoid`입니다. 작업 폴더에 `numbers.py`, `random.py`, `json.py` 같은 표준 라이브러리와 같은 이름의 파일을 두면 NumPy가 불러와지지 않습니다(기획 때 실제로 겪음). 절단한 진동자 기저의 "가장 작은 고유값"은 가짜 상태일 수 있습니다(21장. 정확한 고유 상태에 연산자를 작용해 잔차를 봄). `einsum`에서 같은 글자를 세 번 쓰면 조용히 다른 계산이 됩니다. 복소수의 `-0.0`이 출력에 찍힙니다(4-2절 규칙 5).

## 10. 진행 방식

CLAUDE.md 5절의 병렬 집필 절차를 따릅니다. 이 책에 맞춘 내용은 다음과 같습니다.

### 10-1. 모델과 effort

이 책은 L4이고 L5 장은 없습니다. CLAUDE.md 4절에 따라 다음과 같이 배정합니다.

| 작업 | 단계 | model / effort |
|---|---|---|
| 기획 (이 문서, 목차) | 6 | fable / high |
| 집필 (01~21장) | 5 | opus / xhigh |
| 검토 (보통 장: 01, 03, 05, 06, 09, 11, 12, 13, 18, 19, 20) | 6 | fable / high |
| 검토 (증명·유도 중심 장: 02, 04, 07, 08, 10, 14, 15, 16, 17, 21) | 7 | fable / xhigh |
| 실험 코드(`assets/sims/`) | 4 | opus / high (물리·수치 정확성이 중요한 L4) |
| 책 홈 `index.html` 다시 쓰기 | 2 | sonnet / high |
| 링크·`id`·슬롯 점검, `books.js` 형식 정리 | 0 | haiku / low |

- 유도 중심 장을 고른 기준은 "장의 절반 이상이 여러 쪽짜리 유도이거나 부호 하나가 뒤 장 전체를 흔드는 장"입니다. 2장(표현과 스피너의 부호), 4장(반교환과 스핀 합), 7장(범함수 항등식), 8장(대각합 공식 전부), 10장(반대항과 2루프), 14장(QED 1루프 넷), 15장(꼭짓점과 \(\beta\)), 16장(BRST와 항등식), 17장(배경장 \(\beta\)), 21장(이상)입니다. 9·11·12장은 계산이 많지만 꿰는 예 A의 값으로 곧바로 대조되므로 보통 검토입니다.
- **코드 상자의 코드는 그 장의 집필 에이전트가 씁니다.**
- **집필 서브에이전트는 동시에 최대 4개, 검토자(6단계 이상)는 동시에 최대 2개입니다.**
- `Agent`를 부를 때마다 `model`과 `effort`를 위 표대로 지정합니다. `max`는 쓰지 않습니다.
- 최근 1년 안의 연구를 다루는 장이 없으므로 집필 보정은 없습니다.
- 1장은 유도 중심은 아니지만 기준 장이므로, 사용자가 원하면 검토를 한 단계 올립니다(사용자에게 묻습니다).

### 10-2. 시작하기 전에 (메인 세션)

할 일의 목록은 `PROGRESS.md`의 "다음 할 일"에 있습니다. 요점은 다음과 같습니다.

- `data/books.js`의 `qft` 항목을 기획 결과로 바꿉니다(기획 때 작업 폴더의 `qft-plan/books-entry.js`. 장의 번호, slug, 제목은 그대로). 장 파일은 `templates/textbook.html`을 `books/qft/chapters/chNN.html`로 복사해 `<body>`의 `data-book="qft" data-field="phys" data-chapter="chNN"`과 `<title>`을 채웁니다. 책 홈을 다시 씁니다.
- **상대성이론은 1장과 2장만 전제합니다**(0절). 2장이 저장소에 들어왔는지 확인하고, 들어왔으면 0절 표의 `id`를 그 파일에서 다시 확인합니다.
- CLAUDE.md의 "책을 이어 쓸 때" 줄, 뒤 책의 `plan.prereq`, DECISIONS.md 7-4절은 사용자에게 물은 뒤에 고칩니다.
- 브라우저 실행기(Pyodide)의 판은 기획 때 확인하지 못했습니다. 1장을 쓰기 전에 확인해 1-2절에 적습니다.

### 10-3. 순서

- **기준 장은 1장입니다.** 다만 2027-01-01에 사용자가 "1장만 만들지 말고 여러 장을 병렬로 바로 시작하라"고 정해, 1장과 묶음 1을 함께 시작합니다. 1장이 아직 없는 동안 모양의 본보기는 `books/relativity/chapters/ch01.html`입니다. 1장에서 확정된 것은 11-0절에 적은 뒤 병렬 집필을 시작합니다. 앞 책 네 권의 기준 장에서 정한 모양은 이미 이 문서(3절, 4절, 11-0절)에 들어 있으므로, 이 책의 1장이 새로 정할 것은 다음입니다.
  - **"Peskin에서 옮기기" 표의 꼴**: "이 책 / \((+,-,-,-)\) 관례 / 바꾸는 법" 세 칸. 2·4·8·13·15·21장이 같은 꼴을 씁니다.
  - **자연 단위 숫자 예제의 꼴**: 질량 차원을 세고 \(\hbar c\)로 SI 값을 되살리는 순서(전자기학 16장을 잇습니다).
  - **범함수 미분을 하는 SymPy 코드의 꼴**과, 격자에 올린 장을 NumPy 배열로 적는 약속(축의 순서, 주기 경계, 격자 간격의 이름).
  - **퍼텐셜 그림의 꼴**(축, 진공의 표시, 대칭이 깨진 쪽의 색). 7·18·20장이 같은 꼴로 그립니다.
  - **앞 책 네 권으로 가는 링크의 글귀**와 `box math`로 앞 책의 정리를 다시 적는 꼴.
  - 뒤 책으로 가는 `callout deep`의 글귀(`data-later`의 값과 첫 문장).
- **1장이 정하지 않는 것**은 이 문서가 미리 정했습니다. 감마 행렬 코드의 기본 꼴은 11-0절, 파인만 도형을 그리는 법은 4-5절, 도형 계산의 일곱 단계는 3절입니다. 같은 묶음의 장들이 이것을 서로 보지 않고 쓰기 때문입니다. 2장(감마 행렬), 5·9장(도형)이 끝나면 실제로 쓴 꼴을 11-0절에 더합니다.
- 나머지 20장은 선수 장(8절의 굵은 장)이 끝난 순서로 묶어 병렬로 씁니다. 같은 묶음 안의 장끼리는 서로 8절의 계획 `id`로 링크만 겁니다.

| 묶음 | 장 | 앞 묶음에서 필요한 것 | 비고 |
|---|---|---|---|
| 0 (기준) | 01 | — | 묶음 1과 함께 시작(2027-01-01 사용자 지시) |
| 1 | 02, 03, 05, 09 | 모두 01과 앞 책만 | 02는 검토 7단계. 09가 적분 표를, 05가 \(Z[J]\)와 도형 규칙의 꼴을 정함 |
| 2 | 04, 06, 07, 10 | 02·03 → 04, 05 → 06, 05 → 07, 09 → 10 | 04·07·10은 검토 7단계. 꿰는 예 A의 값이 10장에서 확정 |
| 3 | 08, 11, 12, 13 | 04·05 → 08, 10 → 11, 10 → 12, 04·06 → 13 | 08은 검토 7단계 |
| 4 | 14, 15, 19, 20 | 09·10·13 → 14, 08·13 → 15, 05·07·08 → 19, 07·09 → 20 | 14·15는 검토 7단계. 가장 조심할 묶음 |
| 5 | 16, 17, 18, 21 | 15 → 16, 11·15 → 17, 07·15 → 18, 08·14·19 → 21 | 16·17·21은 검토 7단계 |

- 기준 장 뒤의 묶음은 다섯이고, 이보다 줄일 수 없습니다. 01 → 03 → 04 → 13 → 14 → 21처럼 앞 장이 끝나야 하는 사슬의 길이가 여섯이기 때문입니다.
- **같은 묶음 안에서 기대는 곳**은 계획 `id`와 이 문서의 값으로 씁니다.
  - 묶음 1: 03과 05는 같은 전파 함수를 두 길로 얻습니다(5-1절 (가)의 식을 그대로). 09는 06의 도형 규칙이 아니라 5-1절의 규칙으로 올챙이와 거품을 적습니다.
  - 묶음 2: 06의 자체 에너지와 07의 \(\Gamma^{(2)}\), 10의 반대항은 5-1절 (나)의 부호로 맞춥니다. 07의 자르기 콜먼-와인버그와 10의 \(\overline{\mathrm{MS}}\) 콜먼-와인버그는 꿰는 예 A의 값으로 맞춥니다.
  - 묶음 3: 11과 12는 \(\beta\)와 \(\gamma_m\)을 10장의 실제 `id`로, 서로는 계획 `id`로 링크합니다. 13은 08의 대각합 공식을 5-1절 (다)의 식으로 씁니다(08의 `thm-trace-identities`는 계획 `id`로 링크).
  - 묶음 4: 14와 15는 서로 기대지 않습니다. 19는 20의 마쓰바라 합을 계획 `id`로만, 20은 19의 부호 사전을 5-1절 (바)로 씁니다.
  - 묶음 5: 17의 \(\beta\)는 15의 실제 `id`와 대조합니다. 16·17·18·21은 서로 계획 `id`로만 링크합니다.
- 장마다 검토 서브에이전트를 띄웁니다(10-1절의 단계). 검토자는 고치지 않고 지적만 합니다. 지적은 메인 세션이 반영하거나, 그 장을 쓴 서브에이전트에게 이어서 보냅니다.
- 검토자는 동시에 2개까지이므로 한 묶음의 검토는 두 번에 나누어 돌립니다. 다음 묶음의 집필은 앞 묶음의 **검토 반영이 끝난 뒤**에 시작합니다(다음 묶음이 앞 묶음의 실제 `id`와 식 번호로 링크하기 때문입니다). 시간을 줄이려면 선수 장의 검토가 끝난 장부터 먼저 띄웁니다.
- 검토자에게는 본문과 함께 **코드 상자를 실제로 돌려 보게** 하고, 8절의 기대 값, 5-1절의 점검 값과도 대조하게 합니다.
- 한 묶음의 검토와 반영이 끝나면 메인 세션이 `books.js`의 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올린 뒤 페이지를 점검합니다(9절). 11-4절에 그 장의 `id`와 번호를 적고, 검토에서 나온 공통 규칙은 11-0~11-3절에 적습니다.
- 꿰는 예의 값(8절 머리의 표)과 5-1절의 부호는 여러 장이 함께 씁니다. **어느 장이든 다른 값이나 다른 부호를 얻으면 그 묶음을 멈추고 메인 세션이 원인을 찾습니다.** 특히 10장이 꿰는 예 A와 다른 \(Z\) 상수를 얻으면 11·12장을, 15장이 꿰는 예 D와 다른 \(\beta\)를 얻으면 17장을 시작하지 않습니다.
- `PROGRESS.md`의 "확인 필요" 표 가운데 나·다·마는 장이 실제로 계산해야 채워집니다. 그 장의 보고서가 값을 확정하면 메인 세션이 5-1절과 8절에 옮겨 적고 ☆를 ★로 바꿉니다.

### 10-4. 집필 에이전트에게 줄 것

CLAUDE.md 5-2절의 항목(읽을 곳, 선수 장의 파일과 `id`, 검산 환경, 고칠 수 있는 파일, 보고 형식)은 `AGENTS.md`의 A절에 적어 두었습니다. 메인 세션은 "`books/qft/AGENTS.md`의 A절을 읽고 따르라"와 장 번호, 작업 폴더 경로, Python 경로, 이미 쓰인 선수 장의 목록만 줍니다.

### 10-5. 장을 더하거나 바꿀 때

- 장 번호, `id`, 다른 장과 다른 책의 링크가 바뀌지 않도록, 새 장은 기존 장 사이에 끼우지 않고 **22장부터 이어 붙입니다.** 후보는 다음과 같습니다.
  - 스피너 헬리시티와 진폭의 현대적 계산
  - 순간자와 \(\theta\) 진공(21장 6절의 뒤)
  - 2루프 계산의 실제(겹친 발산, 10장 6절의 뒤)
  - 전기약 이론의 1루프(18장의 뒤. `asymptotic-safety` 15장이 필요로 하면)
  - 곡률이 있는 배경 위의 장(쓰지 않습니다. `asymptotic-safety` 1~3장의 몫입니다)
- 장을 더할 때는 `books.js`, 이 문서의 2절 표·6절·8절·10-3절, 책 홈을 함께 고칩니다.
- 장을 쓰다가 앞 책에 없는 수학이 필요해지면, 이 책 안에서 길게 세우지 않고 **대학원 수리에 절이나 장을 더하는 쪽을 먼저 검토합니다**(후보: 로런츠 군의 무한 차원 유니타리 표현, 분산 관계).
- 5절의 관례를 바꾸면 8절의 기대 값, 뒤 책의 GUIDE, DECISIONS.md 7-4절을 함께 봅니다.

## 11. 집필하며 정한 것

장을 쓰거나 검토하면서 이 문서에 없던 것을 정하면 여기에 날짜, 장과 함께 적습니다. 뒤 장의 집필자는 쓰기 전에 이 절을 읽습니다.

### 11-0. 기준 장에서 확정한 모양

**앞 책 네 권에서 이어받는 것** (대학원 수리 1·5장, 대학원 양자역학 1장, 대학원 전자기학 1장, 상대성이론 1장의 검토에서 정한 것입니다. 본보기는 `books/relativity/chapters/ch01.html`과 `books/math-phys-grad/chapters/ch18.html`~`ch21.html`)

1. 앞 책의 정리에 증명이 걸려 있으면 `box math`로 조건까지 다시 적습니다(첫 문장에 앞 책 링크, 진술 두세 문장, 번호 없는 식 하나, 이 책에서 쓰는 꼴의 순서. 증명하지 않음). 한 문장으로 끝나는 인용은 문장 속 링크로 충분합니다.
2. 유일하지 않은 선택(게이지, 재규격화 스킴, \(\mu\), 장의 다시 정의, 정규화)은 유일하지 않다고 밝히고, 무엇이 그 선택을 정하는지와 **물리량이 그 선택에 기대지 않음**을 적습니다.
3. **모형에는 한 문장이라도 꼬리표를 붙입니다.** \(\varphi^4\), 유카와 모형, 선형 시그마 모형, 질량 없는 QED처럼 모형을 쓰면 "모형이다"를 그 자리에 적고, 자연의 무엇에 대응하는지(또는 대응하지 않는지)를 적습니다.
4. 숫자 예제는 기호로 끝까지 푼 식 → (\(\hbar\), \(c\)를 되살리고) 단위를 붙인 대입과 중간값 → 결과와 크기의 감의 순서입니다. 차원 점검은 `확인`에 한 문장 적습니다.
5. 측정값은 조건과 출처를 밝힙니다. **실험의 숫자는 논문 초록이나 원문, 입자 자료집(PDG)의 값**을 씁니다. 확인되지 않으면 숫자를 빼고 무엇을 쟀는지만 적습니다. 트리 수준의 예측을 "측정값"이라 부르지 않습니다.
6. 약속이 섞인 진술(결합 상수의 값, 질량의 정의, 게이지에 기대는 그린 함수)은 어디까지가 약속이고 어디부터가 잴 수 있는 내용인지 한 문장으로 가릅니다.
7. 그림 속 보조선은 캡션이 말하는 점을 실제로 지나는지 좌표로 확인합니다. SVG `<use>`로 복제한 도형에는 클래스가 먹지 않으므로 `style`로 직접 적습니다.
8. 코드 상자의 `data-check`에 식 `id`를 넣었으면 그 식의 값마다 `assert`를 둡니다. 손 계산의 결과 문단(`calc-result`)에 적은 값은 하나도 빠짐없이 `assert`합니다. 풀이가 코드가 찍지 않은 값을 말로 견주면 실제로 찍어 보고 씁니다.
9. 어림 식에는 **버린 항의 크기**(다음 차수의 결합 상수, \(m^2/s\), \(E/\Lambda\))를 적고, 핵심 정리에도 조건을 함께 적습니다. "보정은 0.1%보다 작다" 같은 말은 그 숫자를 계산한 스크립트가 있을 때만 씁니다.
10. 충분조건을 "~이어야 한다"로 쓰지 않습니다. "가장 크다"에는 무엇을 고정하는지를 적습니다.
11. 반올림해 찍은 값을 다시 반올림해 표에 옮기지 않습니다.
12. 상자 제목에 수식이 섞이면 제목 전체를 `<span>`으로 감쌉니다. 수식 안에 유니코드 기호를 넣지 않습니다.
13. 절 번호를 글자로 쓴 곳("1.5절에서")은 절을 나누면 손으로 고쳐야 합니다. 나눈 뒤 `grep '[0-9]\.[0-9]절'`로 다시 봅니다.
14. 앞 책의 예제 제목을 훑어 같은 계산을 되풀이하지 않는지 봅니다(6-2절). 겹치면 인용하고 더한 것을 밝힙니다.
15. **코드의 순서**는 손 계산 재현(`assert`) → 넓히기 → 검산 `assert`입니다. 출력은 `:.4f`나 `set_printoptions(precision=4, suppress=True)`로 고정합니다.
16. **부호를 옮기는 표**는 "이 책 / 다른 관례 / 바꾸는 법" 세 칸이고, 셋째 칸에 바꿀 곳과 \(\eta\)의 수를 적습니다. 다른 관례의 양은 그 절에서만 물결을 씌우거나 아래 글자 P를 붙입니다(\(g_{\mathrm P}\), \({\mathrlap{/}p}_{\mathrm P}\)).
17. **앞 책 링크**는 선수 지식 줄에서 줄임말을 한 번 풀고, 그 뒤로는 "대학원 수리 18장의 르장드르 변환"처럼 책, 장, 대상 전체를 링크 글로 씁니다.
18. 절 크기는 손 계산과 코드가 함께 든 절에서 32KB까지 허용합니다.

**이 책이 미리 정한 것** (같은 묶음의 장이 서로 보지 않고 쓰므로 기획 때 정했습니다. 2장이 끝나면 실제 코드로 바꿔 적습니다)

- **감마 행렬을 만드는 코드의 기본 꼴.** 감마 행렬을 쓰는 코드 상자(2·4·8·13·14·19·21장)는 모두 아래 줄로 시작하고 첫 `assert`로 클리퍼드 대수를 확인합니다. 배열 `gam[m]`은 위 지수 \(\gamma^\mu\)이고, 아래 지수 벡터는 이름 끝에 `_dn`을 붙입니다.

```python
import numpy as np
# 계량 (-,+,+,+), {gam^mu, gam^nu} = -2 eta^{mu nu}, 바일 표현
s0 = np.eye(2)
sig = [np.array([[0, 1], [1, 0]]), np.array([[0, -1j], [1j, 0]]),
       np.diag([1, -1])]
Z2 = np.zeros((2, 2))
gam = [np.block([[Z2, s0], [s0, Z2]])]            # gam[mu] = gamma^mu
gam += [np.block([[Z2, s], [-s, Z2]]) for s in sig]
eta = np.diag([-1, 1, 1, 1])
gam5 = 1j * gam[0] @ gam[1] @ gam[2] @ gam[3]
for m in range(4):
    for n in range(4):
        anti = gam[m] @ gam[n] + gam[n] @ gam[m]
        assert np.allclose(anti, -2 * eta[m, n] * np.eye(4))
assert np.allclose(gam5, np.diag([-1, -1, 1, 1]))

def slash(p_up):                                  # gamma^mu p_mu
    p_dn = eta @ p_up
    return sum(gam[m] * p_dn[m] for m in range(4))
```

- **`einsum`**: 배열의 축은 지수의 순서이고 \(\mu, \nu, \rho, \sigma\)를 m, n, r, s로, 색 지수 \(a, b, c\)를 a, b, c로 옮깁니다. 이름 끝에 `_up`, `_dn`을 붙입니다(상대성이론 1장과 같음).
- **SymPy**: 감마 함수는 `sp.gamma`로만 부르고 감마 행렬은 `gam`, \(\gamma_5\)는 `gam5`입니다. \(\varepsilon\)은 `eps`, 오일러 상수는 `sp.EulerGamma`, \(\mu\)와 \(\tilde\mu\)는 `mu`, `mut`입니다.
- **파인만 도형**은 4-5절의 약속을 그대로 씁니다. **도형 계산**은 3절의 일곱 단계를 따르고 단계의 이름을 본문에 적습니다.
- **격자와 운동량의 약속**: 격자 간격 `a`, 점의 수 `N`, 주기 경계, 운동량 `k = 2*np.pi*np.fft.fftfreq(N, d=a)`입니다. 유클리드 격자 작용의 부호는 5-1절 (바)입니다.

**이 책의 1장에서 정한 것**

(2027-01-01. 본보기는 `books/qft/chapters/ch01.html`입니다.)

1. **옮기기 표**: "이 책 / \((+,-,-,-)\) 관례 / 바꾸는 법(\(\eta\)의 수)" 세 칸. 다른 관례로 지수를 옮긴 양에는 물결을 붙이고, 표 뒤에서 숫자 하나로 확인합니다.
2. **숫자 예제의 순서**: 기호로 끝까지 계산 → 질량 차원 세기 → \(\hbar c\), \(\hbar\), \((\hbar c)^2\) 붙이기 → 단위째 대입하고 크기 비교.
3. **코드의 꼴**: SymPy 함수 이름은 `d_dn`, `d_up`, `momenta`, `field_eq`, `canonical`이고 \(\varphi\)와 \(\varphi^\dagger\)는 `f`, `g`로 따로 둡니다. 격자에서 `phi[n]`은 \(x = na\)의 값, `np.roll(phi, -1)`은 \(\varphi_{n+1}\)이고, \(\delta/\delta\varphi \leftrightarrow a^{-d}\partial\)입니다.
4. **퍼텐셜 그림**: 깨진 퍼텐셜은 `s-acc` 굵은 실선, 대칭 상은 `s-line` 긴 점선, 접하는 포물선은 `s-acc2` 짧은 점선. 채운 점은 진공, 빈 점은 불안정한 꼭대기입니다.
5. **앞 책 인용**: 선수 지식 줄에서 줄임말을 풀고, 그 뒤로는 "전자기학 13장의 병진 뇌터 정리"처럼 책, 장, 대상 전체를 링크 글로 씁니다.
6. **뒤 책 콜아웃**: 제목은 "다음에 쓰이는 곳: 『책 이름』", 첫 문장은 "그 책의 N장은 이 장의 …을 …로 쓴다"입니다.

**도형의 모양**(5장. 6장 이후가 따릅니다): 꼭짓점은 강조색 원, 바깥 점은 흐린 원, 원천은 둘째 강조색 네모, 선 굵기는 2입니다. 이름은 8자, 고리 사슬, 네 가닥, 올챙이, 겹친 올챙이, 해넘이, 거품입니다.

**검토에서 더한 것**

- **출력 줄의 끝에 공백을 찍지 않습니다.** 실행기가 줄을 글자 그대로 견줍니다(2장). `python3 books/qft/codecheck.py <장>`으로 확인합니다.
- 코드 주석의 손 계산 번호는 다 쓴 뒤 다시 셉니다(2장).
- 주기 격자에서 \(\int x\,\rho\)를 잴 때는 묶음을 이음매에서 멀리 둡니다. 허용 오차는 실제 오차의 몇 배 안으로 잡습니다(1장).
- 풀이 안의 출력도 `pre.code-out`입니다.
- 학습 목표마다 퀴즈나 문제가 하나는 있어야 합니다(1·5장).
- 본문이 앞 책의 결과를 다시 적는 자리에는 그 자리에 링크를 답니다(1장).
- "다음에 쓰이는 곳"에는 그 책의 장 번호를 적습니다(2장).
- \(\varepsilon\)은 차원 정규화와 \(i\varepsilon\)에만 씁니다. 시간 격자 간격은 \(a_t\)입니다(5장).
- 발산 차수의 주장에는 "1PI 도형"이라는 조건을 적습니다(9장). 윅 회전에는 극의 위치와 돌리는 방향을 한 문장으로 적습니다(6장).
- 정의 상자의 새 용어에는 `class="term"`을 답니다. 사람 이름은 처음 한 번 원어를 병기합니다(4장).
- 앞 책 링크는 대상 식을 열어 보고 겁니다(4장). `aligned` 한 줄에 식 둘을 두지 않습니다.
- 링크 글은 "N장"만 쓰지 않고 "N장의 무엇"으로 씁니다. 연습문제에는 뒤 장이나 뒤 책으로 잇는 "(→ …)"가 하나는 있어야 합니다(3장).
- 본문 가운데의 콜아웃에는 `data-later`를 달지 않습니다. "다음에 쓰이는 곳" 자리에만 답니다.
- 그림의 곡선은 점을 60개 안으로 찍어 파일 크기를 줄입니다.

### 11-1. 관례와 기호

- 1·2·5장: **\(U(1)\) 전류를 얻을 때의 변환은 \(\delta\varphi = -iq\varphi\), \(\delta\Psi = -iq\Psi\)**입니다. 그래야 \(J^0\)이 입자에서 \(q\)와 같은 부호이고 \(j^\mu = +\bar\Psi\gamma^\mu\Psi\)입니다. 게이지 변환은 \(e^{+iq\lambda}\)입니다(1장의 콜아웃).
- 2장: 빠르기는 \(\zeta\)입니다(\(\eta\)가 아님). 1장의 \(\Sigma^{\rho\sigma}\)는 대학원 수리 5장 생성자의 \(i\)배입니다.
- 3장: 위트만 함수 \(\Delta_+\), 지연 함수 \(\Delta_R = i\Theta(t)[\varphi(x), \varphi(0)]\), \(\tilde J(k) = \int d^4x\,e^{-ikx}J\).
- **용어의 통일(2027-01-01)**: 앞 책을 따라 유니타리, 생성자(generator), 고유값으로 씁니다. 편극(벡터장과 광자 모두. "편광"은 쓰지 않음), 왼손/오른손, 로렌츠 게이지(L. Lorenz), 꼬임(kink. 앞 책의 "꺾인 해"), 결맞음 상태, 파울리-빌라스.
- **번호**: 다른 장으로 가는 링크 글에는 번호를 쓰지 않고 이름을 씁니다.
- 4장: \(v_s = C\bar u_s^{\mathsf T}\)로 위상을 정했고 \(s\)는 양전자의 스핀입니다. 바깥 선은 \(\langle0\vert\Psi(x)\vert p, s\rangle = u_se^{ipx}\)에서 옵니다.
- 6장: \(Z^{-1} = 1 + \Sigma'(-m^2)\), 프라임은 \(k^2\)의 미분입니다.
- 7장: 운동량 공간의 사전은 `eq-vertex-function-dictionary`(\(\Gamma^{(n)} = -\Gamma_{\mathrm E}^{(n)}\))입니다.
- 9장: \(\mathcal B(k^2) = \int_0^1dx\ln\frac{m^2 + x(1-x)k^2}{m^2}\), 발산 차수는 \(D_{\mathrm{div}}\). **9.4절부터 \(I_b^{(a)}\)에는 \(\tilde\mu^\varepsilon\)이 이미 들어 있으니 두 번 곱하지 않습니다.** 적분의 전개표는 `eq-one-loop-integrals-msbar`, \(O(\varepsilon)\) 항은 `eq-one-loop-integrals-order-epsilon`입니다.
- **2루프 확인(10장, 2027-01-01)**: \(Z_\varphi = 1 - \lambda^2/(12(16\pi^2)^2\varepsilon)\), \(\gamma_\varphi = \lambda^2/(12(16\pi^2)^2)\), \(\beta\)의 둘째 계수 \(-17/3\)(\(\hat\lambda = \lambda/16\pi^2\)), \(d\ln m^2/d\ln\mu = \hat\lambda - \tfrac56\hat\lambda^2\). 5·8절의 "확인 필요"는 풀렸습니다.
- 13장: 클라인-니시나와 질량 있는 \(e^+e^- \to \mu^+\mu^-\)는 행렬 계산과 맞습니다(★). 정확한 전자 전파 함수는 \(-i\mathcal S\), \(\mathcal S^{-1} = {\mathrlap{/}p} + m + \Sigma\), 꼭짓점은 \(q\Gamma^\mu\), \(k = p' - p\), \(g = 2(1 + a)\).
- 8장: 스핀 ½ LSZ는 `eq-lsz-dirac`, 벡터 전류의 대각합은 `eq-vector-current-trace`.
- 20장: 역온도 글자를 쓰지 않고 \(1/T\)로만 적습니다. 엔트로피 \(\mathcal S\), 부피 \(\mathcal V\).
- **더 통일한 용어**: 반대항(상쇄항 아님), 고리(루프 아님. "1루프", "2루프"는 씀), 유수(잔류 아님), 채널(통로 아님), 배경장, 파동 묶음, 미시 인과율, 톱 쿼크, 시만직, 결맞음 상태. 교재 이름은 Peskin으로 적되 본문에서 그 책의 기호를 단정하지 않고 "\((+,-,-,-)\) 관례"라 부릅니다.
- **예제와 수학 상자**: 손 계산 상자가 있는 절은 예제 상자가 없어도 됩니다. `box math`는 필요할 때만 씁니다(개수 규칙 없음).
- 용어는 앞 책을 따라 "상호작용 묘사", "하이젠베르크 묘사"입니다("그림"이 아님).
- 슬래시는 `{\mathrlap{/}p}`로 씁니다. `\not`은 쓰지 않습니다.
- 대학원 수리 1장의 `thm-orbit-stabilizer`는 5장의 대칭 인자 증명에서 한 번 링크합니다(0절의 예외).
- **15장(2027-01-02)**: 3·4-글루온과 유령 꼭짓점의 부호는 라그랑지안의 대칭화와 가로 조건으로 확인했습니다(★). 보통 게이지의 극도 확인했습니다: \(\xi = 1\)에서 글루온 고리 19/12와 −11/6, 유령 고리 1/12와 1/6, 합 5/3. 상수의 이름은 \(Z_1/Z_2 = \tilde Z_1/\tilde Z_2 = Z_{3g}/Z_3\)이고 \(\tilde Z_2\)가 유령장의 상수입니다. 운동 방정식은 \(D_\mu F^{\mu\nu} = -J^\nu\)입니다. 5·8절의 "확인 필요"는 풀렸습니다.
- **14장(2027-01-02)**: \(Z_1 = Z_2 = 1 - \xi e^2/8\pi^2\varepsilon\), \(Z_m = 1 - (3+\xi)e^2/8\pi^2\varepsilon\), \(\gamma_m = -3e^2/8\pi^2\)(\(\xi\)와 무관), \(F_2(0) = +\alpha/2\pi\), 오일러-하이젠베르크의 자기장 쪽 계수 \(2\alpha^2/45m^4\)(★). 계수 7은 유도하지 않고 증명 없이 씁니다.
- **11장(2027-01-02)**: \(\gamma_m = \hat\lambda/2 - 5\hat\lambda^2/12\), \(1/\nu = 2 - \varepsilon/3 - 19\varepsilon^2/162\). 고정점의 질량은 방법마다 다릅니다: MS-bar 0, 운동량 껍질 \(m^2/k^2 = -\varepsilon/6\), LPA(리팀) \(-\varepsilon/12\). 12장의 흐름 \(dm^2/d\ln\Lambda = -\lambda\Lambda^4/(16\pi^2(\Lambda^2+m^2))\)이 가운데 값과 맞아야 합니다.
- **19장**: 시각의 반사는 \(\vartheta\), 반사한 범함수는 \(\Theta F\), 이징 결합은 \(\mathcal J\)와 \(K\), 격자 \(\varphi^4\)는 \(\kappa, g, \chi\). 용어는 질량 간극, 유효 질량, 상관 길이, 임계점, 부호 문제입니다. \(R_k\)는 앞 책을 따라 **조절 함수**, 그 항은 조절 항입니다("조절자"는 쓰지 않음).
- **20장**: 유클리드 시간의 격자 간격은 \(a_\tau\)입니다(실시간은 \(a_t\)).
- **검토에서 되풀이된 것**: (가) 감마 행렬 코드의 클리퍼드 `assert`를 빼지 않습니다. (나) 한 장에서 한 글자를 두 뜻으로 쓰지 않습니다(특히 \(q\) 전하/운동량, \(\beta\) 속력/온도의 역수, \(s\)). (다) code-note의 "몇째 줄"은 출력과 맞춰 셉니다. (라) 뒤로 이어지는 연습문제에는 "(→ …)"를 답니다. (마) "빠르기"는 신속도 \(\zeta\)에만 쓰고 보통은 속력입니다. (바) 다른 장이 하지 않는 일을 그 장의 몫으로 예고하지 않습니다(GUIDE 8절로 확인). (사) 링크 글은 "N장"만으로 끝내지 않고 무엇인지 적습니다. (아) 처음 쓰는 용어와 쓰지 않던 통계역학의 말(열용량, 상관 길이, 화학 퍼텐셜 등)은 한 줄로 풉니다.
- **출처 확인**: 스핀-통계는 arXiv:2304.11394와 1603.01036, CPT는 1204.4674입니다. hep-th/0409035는 스핀 0만 증명하고 0812.1594에는 두 증명이 없습니다.
- **16장**: \(\delta_B\bar\psi = -igc^a\bar\psi T^a\). \(\delta_Bc\)의 계수 −½은 \(\delta_B^2A = 0\)이 정합니다(\(\delta_B^2c = 0\)은 계수와 무관). \(\zeta\)는 그라스만 상수, \(\Psi_{\mathrm{gf}}\)는 게이지 고정 페르미온, \(\hat K = K - \partial\bar c\).
- **17장**: \(\Omega^{ab}_{\mu\nu} = gf^{acb}\bar F^c_{\mu\nu}\), 벡터 연산자의 스핀 항은 \(+2gf^{abc}\bar F^c_{\mu\nu} = -2\Omega_{\mu\nu}\)(★). \(\beta = +\tfrac12g\,d\ln Z_{\bar A}/d\ln\mu\), \(Z_{\bar A} = 1 + b_0g^2/8\pi^2\varepsilon\), 장의 몫은 \(b_0 = 4w\operatorname{tr}a_2/\bar F^2\). 함수적 재규격화군 문헌의 \(Z_k\)는 이와 반대로 움직입니다.
- **18장**: 벡터 질량 행렬은 복소 장이면 \(g^2\Phi_0^\dagger\{T_a,T_b\}\Phi_0\), 실수 장이면 그 절반입니다(★). \(\beta_\lambda\)는 유효 퍼텐셜로 유도해 arXiv:1307.3536의 식과 맞췄습니다(★). 용어는 하이퍼전하.
- **12장**: 운동량 껍질의 흐름과 \(\lambda_{\mathrm{eff}} = -3g^2/M^2\), 오일러-하이젠베르크의 4와 7을 확인했습니다(★).
- **11장의 유카와(행렬로 확인 ★)**: \(\beta_g = 5g^3/16\pi^2\), \(\beta_\lambda = (3\lambda^2 + 8g^2\lambda - 48g^4)/16\pi^2\).
- **더한 규칙**: 강입자(하드론 아님). 뒤 장을 이미 읽은 것처럼 쓰지 않습니다. 통계역학의 기초(볼츠만 인자, 분배 함수, 자유 에너지)는 양자역학 18장을 링크합니다. 눈금 인자와 시각 차에 \(s\)를 쓰지 않습니다. 앞 책의 흐름 식은 \(\partial_k\)인지 \(k\,\partial_k\)인지 밝힙니다.
- **21장**: 이 책의 계량에서 대각합 이상은 \(T^\mu{}_\mu = -\tfrac{\beta(e)}{2e}F^2\)입니다(★). 비가환 공변 꼴의 계수는 \(-g^2/64\pi^2\), 일관된 꼴은 \(-g^2/24\pi^2\)(★). Bilal의 강의록은 \(\varepsilon\)과 \(\gamma_5\)가 둘 다 반대라 발산이 같은 모양의 \(+\tfrac1{16\pi^2}\)입니다. \(\pi^0\)의 폭은 \(f_\pi = 92.3\) MeV로 7.75 eV입니다.
- **이름**: 토프트, 펠트만, 라우트루프, 딘킨 지수, 리팀, 베스, 추미노. 힉스 질량은 11·12·20장이 125.09(\(\lambda = 0.774\)), 8·18장이 125.11 GeV(0.775)를 씁니다.

### 11-2. 장 사이의 몫

(8절의 경계에서 달라진 것을 적습니다.)

### 11-3. 더한 용어

(5-9절에 없던 용어를 장과 함께 적습니다.)

### 11-4. 장마다 실제로 만든 `id`

이 책은 목록을 옮겨 적지 않습니다. 쓰인 장의 `id`는 그 장의 파일에서 바로 뽑습니다: `grep -o 'id="[a-z]*-[^"]*"' books/qft/chapters/chNN.html`. 번호를 글로 쓸 때는 그 장에서 같은 종류의 상자를 차례로 셉니다.
