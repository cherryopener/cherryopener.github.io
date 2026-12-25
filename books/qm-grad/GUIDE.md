# 『양자역학 (대학원)』 집필 가이드

이 책의 모든 장이 따르는 규칙입니다. 장을 쓰기 전에 이 문서, [`templates/textbook.html`](../../templates/textbook.html), 저장소의 [`CLAUDE.md`](../../CLAUDE.md) 1절, [`docs/DECISIONS.md`](../../docs/DECISIONS.md) 7절을 읽습니다. 장 하나를 맡은 에이전트는 **0절, 1-1~1-3절, 3~5절, 6-3·6-4절, 9절, 11절, 그리고 8절의 머리와 자기 장·선수 장의 항목**을 읽으면 됩니다. 나머지(1-4~1-6절, 2절, 6-1·6-2절, 7절, 10절)는 메인 세션과 검토자가 봅니다.

- 작성: 2026-12-24 (정식 기획). 가목차(2026-11-18)를 다듬은 것입니다.
- 절 번호는 바로 앞 책 『수리물리학 (대학원)』의 가이드([`books/math-phys-grad/GUIDE.md`](../math-phys-grad/GUIDE.md))와 같습니다. 그 가이드의 규칙 가운데 이 책에 필요한 것은 결론만 옮겨 적었으므로, 집필 에이전트는 앞 책의 가이드를 읽지 않아도 됩니다. 앞 책의 `id`를 찾을 때만 그 가이드의 11-4절이나 장 파일을 `grep`합니다.
- 이 문서는 합니다체로 씁니다. **책 본문은 한다체**(예: "~이다", "~하자")로 씁니다.
- 줄여 부르는 이름: **학부** = 『수리물리학』(`math-phys`), **대학원 수리** = 『수리물리학 (대학원)』(`math-phys-grad`).

## 0. 이 책이 전제하는 것

독자는 **이 서재의 앞선 책만** 머릿속에 있다고 가정합니다(DECISIONS.md 7-1절). 앞선 책은 학부(22장)와 대학원 수리(21장) 둘입니다.

- 아래 두 표에 없는 것은 **이 책 안에서 새로 세웁니다.** "잘 알려져 있듯이"로 넘기지 않습니다.
- **이 서재에는 학부 양자역학 책이 없습니다.** 독자는 학부에서 양자역학을 배웠지만 여기서는 그것을 전제하지 않고, 1부(1~4장)가 대학원 수준에서 압축해 다시 세웁니다. 2장 7·8절이 1차원 파동역학(우물, 장벽, 델타 퍼텐셜)을 한 절로 간추립니다.
- **통계역학은 전혀 모른다고 가정합니다.** 분배 함수, 볼츠만 인자, 자유 에너지, 엔트로피, 온도 \(\beta\)는 1장 6절(엔트로피)과 18장 2절(열 평형)에서 처음부터 정의하고, 그 전에는 쓰지 않습니다. 12장의 플랑크 분포는 "18장에서 유도한다"고 밝히고 식만 빌려 씁니다.
- **고전역학 책도 필수 경로에 없습니다.** 라그랑지안, 해밀토니안, 작용, 푸아송 괄호는 처음 쓰는 장(3장, 4장)에서 `box math`로 한 번 적고, 학부 21장의 오일러-라그랑주 방정식에 링크합니다.
- **전자기학**은 SI로 씁니다(5-2절). 맥스웰 방정식과 로런츠 힘은 9장에서 `box math`로 한 번 적습니다. 『전자기학 (대학원)』(`em-grad`)은 이 책과 나란히 읽는 책이라 전제하지 않습니다.
- 표에 있는 개념을 처음 쓸 때는 그 `id`로 링크를 겁니다. **번호는 쓰지 않고 이름으로** 가리킵니다(앞 책의 장은 `draft`라 번호가 바뀔 수 있습니다).
  - 학부: `<a href="../../math-phys/chapters/ch09.html#def-ket-bra">학부 9장의 디랙 표기</a>`
  - 대학원 수리: `<a href="../../math-phys-grad/chapters/ch03.html#thm-su2-irreps">대학원 수리 3장의 \(\mathfrak{su}(2)\) 기약 표현</a>`. 글에서는 "『수리물리학 (대학원)』 3장"으로 한 번 풀어 쓴 뒤 "대학원 수리 3장"으로 줄입니다.
- 아래 `id`는 2026-12-24에 장 파일에서 `grep`으로 확인한 것입니다. 이 밖의 `id`를 쓰려면 그 장 파일에서 `grep -o 'id="[a-z]*-[^"]*"'`로 실제로 있는지 확인합니다.

**학부 『수리물리학』에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 학부 01 | 테일러 전개 `eq-taylor-series` | 전체 |
| 학부 03 | 르장드르 변환 `def-legendre-transform`, 가우스 적분 `eq-gaussian-integral`, 라그랑주 승수 `thm-lagrange-multiplier` | 18, 19 |
| 학부 06 | 디랙 델타 `def-dirac-delta` | 2, 13 |
| 학부 07 | 군 `def-group`, 생성자 `def-generator`, 회전 생성자 `eq-rotation-generators`, \(\mathfrak{so}(3)\) 교환 관계 `eq-so3-commutator`, 회전의 지수 꼴 `eq-rotation-exponential` | 5 |
| 학부 08 | 스펙트럼 정리(유한 차원) `thm-spectral`, 에르미트·유니타리 행렬 `def-hermitian-matrix` `def-unitary-matrix`, 파울리 행렬 `eq-pauli-matrices` `eq-pauli-exponential`, 스핀의 \(2\pi\) 회전 `eq-spin-2pi`, 행렬 지수 `def-matrix-exponential`, 동시 대각화 `thm-simultaneous-diag` | 1, 3, 5 |
| 학부 09 | 내적(왼쪽 켤레 선형) `def-inner-product` `eq-conjugate-linear`, 디랙 표기 `def-ket-bra`, 완비성 관계 `eq-completeness`, 사영 연산자 `def-projector`, \(L^2\) `def-l2`, 수반 `def-adjoint`, 에르미트 연산자 `def-hermitian-operator`, 운동량 연산자 예 `ex-momentum-hermitian` | 1, 2 |
| 학부 11 | 일반 가우스 적분 `eq-gaussian-general`, 감마 함수 `def-gamma`, 라플라스 방법 `thm-laplace-method`, 스털링 공식 `thm-stirling` | 2, 4, 18 |
| 학부 12 | 르장드르 다항식 `def-legendre-polynomial` `eq-legendre-parity`, 구면 조화 함수 `def-spherical-harmonics` `eq-ylm-table` `eq-ylm-eigen` `eq-ylm-orthonormal`, 덧셈 정리 `thm-addition-theorem`, 강체 회전자 `ex-rigid-rotor-levels`, 중력장 속 중성자(에어리 함수) `ex-neutron-gravity-states` | 5, 6, 8, 11, 14 |
| 학부 13 | 구면 베셀 함수 `def-spherical-bessel` `eq-rayleigh-formula`, 구형 우물 `ex-spherical-well`, 에르미트 다항식과 진동자 `def-hermite` `ex-qho-hermite` `eq-qho-eigenfunctions` `ex-oscillator-matrix-elements`, 연관 라게르와 수소 `def-associated-laguerre` `ex-hydrogen-laguerre` `eq-hydrogen-energy` `eq-hydrogen-radial`, 갑자기 옮긴 진동자 `ex-sudden-displacement` | 3, 8, 12, 14 |
| 학부 15 | 푸리에 변환과 관례 `def-fourier-transform` `eq-ft-pair` `eq-ft-conventions`, \(\int e^{ikx}dk = 2\pi\delta\) `thm-delta-fourier`, 플랑슈렐 `thm-plancherel`, 3차원 변환 `eq-ft-3d`, 유카와 변환 `eq-yukawa-ft` | 2, 13 |
| 학부 16 | 스투름-리우빌 문제 `def-sturm-liouville`, 실수 고유값과 직교성 `thm-sl-real-orthogonal`, 레일리 몫 `thm-rayleigh-min` | 2, 8, 11 |
| 학부 19 | 유수 정리 `thm-residue`, 소호츠키-플레멜 `eq-sokhotski` | 12, 13, 14 |
| 학부 20 | 그린 함수 `def-green-function`, 헬름홀츠 그린 함수와 \(i\varepsilon\) `eq-green-helmholtz` `eq-helmholtz-ieps`, 열 핵 `eq-heat-kernel` | 3, 13, 18 |
| 학부 21 | 범함수 `def-functional`, 범함수 미분 `def-functional-derivative`, 오일러-라그랑주 방정식 `thm-euler-lagrange` | 4, 18 |
| 학부 22 | 민코프스키 계량 `def-minkowski-metric`, 4-벡터 `def-four-vector` | 17 |

**『수리물리학 (대학원)』에서 가져오는 것.** 이 책은 아래 정리를 **다시 증명하지 않습니다.** 진술을 한 줄로 다시 적고 링크한 뒤 물리로 넘어갑니다. 나누는 법은 6-2절에 있습니다.

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 대학원 01 | 대칭군 `def-symmetric-group`, 순열의 부호 `def-permutation-sign`, 동일 입자의 순열 `ex-permutation-sign-particles` `eq-particle-permutation` `eq-boson-fermion`, 슬레이터 행렬식 `eq-slater-determinant`, 직접곱 `def-direct-product` | 7, 15 |
| 대학원 02 | 슈어 보조정리 `thm-schur-lemma`, 축퇴와 기약 표현 `thm-degeneracy-irrep` `eq-wigner-block`, \(\mathbb Z_N\)의 표현 `eq-cyclic-irreps`, 사영 `thm-irrep-projector` `eq-irrep-projector`, 선택 규칙 `thm-finite-group-selection-rule` `ex-dipole-selection-rule`, 결정장 `ex-crystal-field-d-orbitals`, 대칭·반대칭 곱 `eq-symmetric-square` | 6, 7, 10, 15 |
| 대학원 03 | 베이커-캠벨-하우스도르프 `eq-bch-formula` `eq-hadamard-lemma`, 이중 덮개 `thm-su2-so3-double-cover` `eq-su2-to-so3`, 사다리 연산자 `eq-ladder-operators`, \(\mathfrak{su}(2)\)의 기약 표현 `thm-su2-irreps` `eq-spin-j-matrices` `calc-spin-one-matrices` `eq-spherical-basis`, 지표와 \(2\pi\) 부호 `eq-su2-character` `eq-two-pi-sign`, 하르 측도 `eq-haar-measure-su2` `eq-su2-character-orthogonality`, 클렙시-고든 `thm-clebsch-gordan-series` `def-clebsch-gordan-coefficient` `eq-clebsch-gordan-orthonormality` `calc-clebsch-gordan-one-half` `code-clebsch-gordan`, 두 스핀 ½ `ex-two-spin-half` `eq-singlet-triplet`, 텐서 연산자 `def-irreducible-tensor-operator` `eq-tensor-operator-su2` `eq-tensor-operator-commutators`, 위그너-에카르트 `thm-wigner-eckart` `eq-wigner-eckart` `ex-reduced-angular-momentum`, \(\mathfrak{so}(4)\) `ex-so4-su2-su2` `eq-so4-ab`, 카시미르 `def-casimir-operator` | 3, 5, 6, 8, 10 |
| 대학원 05 | 클리퍼드 대수 `eq-clifford-relation`, 바일 표현의 감마 행렬 `eq-gamma-weyl-representation`, \(\gamma_5\) `eq-gamma-five`, 디랙 켤레 `eq-dirac-adjoint`, 디랙 스피너 `def-dirac-spinor`, 디랙 방정식 `eq-dirac-equation`, 민 스피너 `calc-dirac-boost`, 감마 행렬 코드 `code-gamma-matrices`, 쌍선형 `ex-dirac-bilinears`, 스피너의 회전과 부스트 `eq-dirac-jk` `eq-gamma-lorentz-generators` `eq-gamma-covariance`, 토머스 세차와 스핀-궤도 `eq-spin-orbit-thomas` | 10, 17 |
| 대학원 09 | \(U(1)\) 공변 미분 `eq-u1-covariant-derivative`, 게이지 변환 `eq-gauge-transformation`, 아하로노프-봄 위상 `ex-aharonov-bohm-holonomy` `eq-aharonov-bohm-phase`, 디랙 양자화 `thm-dirac-quantization` `eq-dirac-quantization` `eq-monopole-potentials`, 체른 수 `def-chern-number` `thm-chern-number-integer`, 베리 접속과 위상 `def-berry-connection` `eq-berry-curvature` `eq-berry-phase` `calc-berry-curvature-spin-half` `eq-spin-half-berry-connection` | 9, 12 |
| 대학원 10 | 정의역 `def-operator-domain`, 대칭·자기수반 `def-symmetric-operator` `def-self-adjoint-operator` `thm-self-adjoint-criterion`, 유계가 아닌 \(x\), \(p\) `thm-hellinger-toeplitz` `ex-position-momentum-unbounded` `eq-gaussian-position-momentum`, 자기수반 확장의 예 `calc-momentum-interval-extensions` `ex-momentum-half-line` `ex-laplacian-half-line-robin` `ex-inverse-square-potential`, 수소 원자의 자기수반성 `thm-kato-rellich` `ex-hydrogen-kato-rellich` | 1, 2, 8 |
| 대학원 11 | 분해능과 스펙트럼 `def-resolvent` `def-spectrum`, 스펙트럼 정리 `thm-spectral-unbounded` `def-projection-valued-measure` `eq-spectral-integral`, 함수 미적분 `def-functional-calculus`, 스톤 정리 `thm-stone` `eq-abstract-schrodinger`, 병진의 생성자 `ex-translation-generator`, 바일 관계와 스톤-폰 노이만 `eq-weyl-relation` `thm-stone-von-neumann`, 허수 시간 반군 `eq-euclidean-semigroup` `eq-ground-state-projection`, 극과 사영 `thm-riesz-projection` `eq-resolvent-pole`, 상태 밀도 `thm-stone-formula` `eq-spectral-density`, 자유 분해능 `ex-free-resolvent` `eq-free-resolvent`, 대각합류 `def-trace-class`, 진동자의 열 대각합과 멜러 핵 `ex-oscillator-heat-trace` `eq-oscillator-heat-trace` `eq-mehler-kernel` | 1, 2, 3, 13, 14, 18 |
| 대학원 12 | 위치·운동량 켓 `eq-position-momentum-kets`, 리그드 힐베르트 공간 `def-rigged-hilbert-space` `def-generalized-eigenvector` `ex-generalized-position-momentum` `eq-generalized-completeness`, \(1/(x \pm i0)\) `eq-sokhotski-distribution`, \(i\varepsilon\) 처방 `ex-ieps-prescriptions` `eq-feynman-oscillator`, 유클리드 전파 함수와 윅 회전 `eq-euclidean-propagator` `eq-wick-rotation-propagator` | 2, 13, 18, 19 |
| 대학원 13 | 노이만 급수 `thm-neumann-series`, 다이슨 급수 `thm-dyson-series` `eq-dyson-series` `eq-evolution-volterra` `ex-time-ordering-two-steps`, 리프만-슈윙거 `eq-lippmann-schwinger`, \(T\) 연산자와 극 `thm-t-operator` `eq-t-matrix-equation` `eq-t-pole`, 보른 급수 `eq-born-series` `eq-born-criterion`, 델타 퍼텐셜 `ex-delta-potential-scattering` `eq-delta-amplitudes`, 분리 가능 퍼텐셜 `calc-separable-potential-bound-state`, 니스트룀 방법 `eq-nystrom-system` | 2, 3, 12, 13, 14 |
| 대학원 14 | 점근 전개 `def-asymptotic-expansion`, 최적 절단 `def-optimal-truncation`, 보렐 합 `def-borel-sum` `eq-lateral-borel-difference`, 파데 `eq-pade-condition`, 큰 차수와 분산 관계 `eq-dispersion-large-order`, 0차원 \(\varphi^4\) 급수 `eq-zero-dim-phi4-series` `code-zero-dim-phi4-borel` | 10, 18 |
| 대학원 15 | 정상 위상 `thm-stationary-phase` `eq-stationary-phase` `eq-fresnel-gaussian`, 자유 전파 인자 `ex-free-propagator-stationary-phase` `eq-free-propagator`, 여러 변수의 라플라스 방법과 고리 전개 `thm-laplace-multidimensional` `eq-zero-dim-loop-expansion` `ex-zero-dim-phi4-diagrams` `math-gaussian-pairing`, 안장점 공식 `thm-saddle-point-formula`, 에어리 함수 `thm-airy-asymptotics` | 4, 11, 18, 19 |
| 대학원 16 | WKB 해 `eq-wkb-solution`, 연결 공식 `thm-wkb-connection` `eq-wkb-connection-formulas`, 양자화 조건 `thm-bohr-sommerfeld` `eq-bohr-sommerfeld` `eq-wkb-wall-phases`, 균일 근사 `thm-langer-uniform`, 터널링 `eq-wkb-tunneling` `ex-gamow-factor`, 이중 우물 `thm-double-well-splitting` `eq-double-well-ground-splitting` `calc-double-well-splitting` `eq-quartic-double-well` `code-double-well-splitting`, 4차 진동자 `calc-wkb-quartic-levels` `code-wkb-vs-diagonalization` | 11, 14, 18, 20 |
| 대학원 17 | 수소 준위(합류 초기하) `calc-hydrogen-kummer` `eq-hydrogen-levels-kummer` `def-confluent-hypergeometric`, 쿨롱 파동함수 `ex-coulomb-wave-asymptotics` `eq-coulomb-wave-function` `eq-coulomb-asymptotics` `eq-gamow-sommerfeld`, 푀슐-텔러 `ex-poschl-teller-transmission` `eq-poschl-teller-reflectionless` | 8, 13, 14 |
| 대학원 18 | 범함수 미분 `def-functional-derivative-field`, 헤세 `def-hessian-operator`, \(Z\)와 \(W\) `def-generating-functionals` `eq-classical-field` `eq-w2-propagator` `thm-w-convexity`, 유효 작용 `def-effective-action` `eq-quantum-equation-of-motion`, \(\Gamma^{(2)} = (W^{(2)})^{-1}\) `thm-gamma2-inverse` `eq-gamma2-momentum`, 꼭짓점 함수 `def-vertex-function` `eq-three-point-identity`, 다이슨-슈윙거 `eq-dyson-schwinger`, 조절 항과 \(\Gamma_k\) `def-scale-dependent-legendre` `eq-scale-dependent-effective-action`, 0차원 흐름 `thm-zero-dim-flow` `eq-zero-dim-flow` `eq-zero-dim-vertex-flow` `code-zero-dim-flow` | 19, 20 |
| 대학원 19 | 범함수 가우스 적분과 측도 `eq-functional-gaussian` `eq-functional-measure`, 윅 정리 `thm-wick-gaussian`, \(\ln\det = \operatorname{Tr}\ln\) `eq-log-det-trace-log`, 겔판트-야글롬 `thm-gelfand-yaglom` `eq-gelfand-yaglom` `eq-discrete-gelfand-yaglom` `calc-gelfand-yaglom-oscillator` `eq-oscillator-determinant` `ex-oscillator-determinant-three-ways`, 영모드와 집단 좌표 `eq-gelfand-yaglom-zero-mode` `eq-collective-coordinate`, 꺾인 해의 행렬식 `ex-poschl-teller-determinant` `eq-kink-determinant`, 원 위의 제타 행렬식 `ex-zeta-circle-oscillator` `eq-zeta-determinant-circle`, 1루프 유효 작용과 유효 퍼텐셜 `thm-one-loop-effective-action` `eq-one-loop-effective-action` `eq-one-loop-effective-potential` `eq-effective-potential-zero-point` `ex-quantum-mechanics-effective-potential`, 1루프 흐름 `eq-one-loop-flow` | 4, 18, 19, 20 |
| 대학원 20 | 페르미온 결맞음 상태와 대각합 `thm-fermion-coherent-states` `eq-fermion-coherent-trace`, 페르미온 진동자 `ex-fermion-oscillator-partition`, 마쓰바라 진동수 `eq-matsubara-frequencies` | 16, 18 |
| 대학원 21 | 조절 함수의 표기 `def-regulator-notation` `eq-regulator-derivative`, 리팀 조절 함수 `eq-litim-regulator`, 흐름 시간 `eq-flow-time`, Wetterich 방정식의 꼴 `eq-wetterich-notation`, 란다우 준위의 열 대각합 `ex-landau-levels-heat-trace` | 9, 20 |

- 대학원 수리 4·6·7·8장은 이 책이 직접 쓰지 않습니다.
- `books.js`의 `plan.prereq`도 위 표에 맞춰 고쳤습니다(2026-12-24).

## 1. 책의 성격

- **가장 먼저 지킬 원칙은 독자에게 내용을 쉽고 정확하게 전달하는 것입니다.** 대학원 책이라고 설명을 줄이지 않습니다. 수준이 올라간 만큼 중간 단계를 더 꼼꼼히 씁니다.
- **이론서**입니다. 각 절은 동기, 정의, 정리와 유도, 구체적인 계산의 순서로 진행합니다.
- **독자**는 사용자 본인입니다(DECISIONS.md 7-1절). 물리학과를 졸업했고, 석사 과정에서 양자장론을 배운 뒤 곧바로 fRG 계산에 투입되었습니다. 그때 쓴 것은 남이 만든 비공개 매스매티카 패키지였습니다. 그래서 "쓰는 법은 아는데 왜 그렇게 되는지는 모르는" 도구가 많고, 통계역학은 배운 적이 없습니다.
- **난이도**는 L4(대학원 교과 과정)입니다. L5 장은 없습니다.
- **끝 목표가 있는 책입니다.** 서재의 대학원 물리 책은 모두 함수적 재규격화군(Wetterich 방정식)과 중력의 점근적 안전성으로 모입니다. 이 책은 그 경로에서 두 가지를 맡습니다.
  1. 『양자장론』이 전제하는 양자역학: 상태와 연산자, 대칭과 표현, 섭동론, 산란, 포크 공간, 디랙 방정식.
  2. **자유도가 하나인 장론**: 6부(18~20장)에서 양자역학을 0+1차원 장론으로 다시 읽고, 유클리드 경로적분 → \(Z[J]\), \(W[J]\), \(\Gamma[\phi]\) → Wetterich 방정식의 순서를 끝까지 계산합니다. 모든 답을 해밀토니안의 수치 대각화로 검산할 수 있다는 것이 장론에는 없는 이점입니다.
- 주제를 고르는 기준은 **뒤 책의 어느 장이 이것을 쓰는가**입니다. 쓰는 곳이 없는 주제는 넣지 않거나 `callout deep`으로 이름만 적습니다(1-6절).
- 수학 도구는 대학원 수리가 이미 증명했습니다. **이 책은 물리에 집중합니다.** 같은 정리를 다시 증명하면 분량이 모자라고, 두 책의 진술이 어긋날 위험만 생깁니다.

### 1-1. 구체적인 계산으로 끝낸다

- **장마다 대표 계산을 1~3개 정하고 끝까지 계산합니다.** 8절에 장별로 정해 두었습니다. 더 넣어도 되지만 이것은 빼지 않습니다.
- **절마다 구체적인 예가 하나 이상 있어야 합니다.** `box ex`나 `box calc`로 씁니다. 정의와 정리만 이어지는 절을 만들지 않습니다.
- **끝은 "확인할 수 있는 결과"로 맺습니다.** 이 책에서는 다음이 많습니다.
  - 단위가 붙은 숫자: 준위 간격(eV), 수명(ns), 자기 길이(nm), 산란 길이(fm). 상수는 5-2절의 값을 씁니다.
  - 무차원 숫자: 준위(\(\hbar\omega\) 단위), 위상 이동, 확률, 클렙시-고든 계수.
  - 닫힌 식과 그 극한.
  - **수치 대각화와의 비교.** 근사법(섭동론, 변분법, WKB, 순간자, LPA)의 결과는 반드시 해밀토니안을 대각화한 값 옆에 놓습니다.
- 예제의 순서는 문제((가)(나)(다)) → `<b>풀이.</b>` → `<b>확인.</b>` → `<b>어디에 쓰이나.</b>`입니다.
  - `확인`은 극한·차원·대칭·알려진 특수한 경우 가운데 하나 이상으로 결과를 점검합니다.
  - `어디에 쓰이나`는 한두 문장입니다. 이 책의 뒤 장은 8절의 계획 `id`로 링크하고, 뒤 책은 『책 이름』 n장으로 글로만 씁니다(뒤 책은 장 파일이 없습니다). 장 번호는 6-3절 표에 있는 것만 씁니다. 그 논법이 실제로 통하는지 확인하고 씁니다.

### 1-2. 계산 트랙: 이론 → 손 계산 → 코드

DECISIONS.md 7-5절의 계산 트랙을 따릅니다. 같은 계산을 세 번 보입니다.

1. **이론**: 유도와 근거 (본문)
2. **손 계산 상자** (`box calc`): 가장 작은 경우를 끝까지 풉니다. 스핀 ½의 2×2, 잘린 진동자의 4×4, \(n = 2\) 껍질의 4×4, 시간 조각 둘.
3. **코드 상자** (`box code`): 같은 계산을 Python으로 **처음부터** 짭니다. 먼저 손 계산 값과 맞는지 `assert`로 확인하고, 그 다음에 손으로는 못 하는 크기로 넓힙니다.

- **블랙박스를 쓰지 않습니다.** 예: 클렙시-고든 계수와 \(D\) 행렬은 각운동량 행렬을 직접 만들어 얻고, `sympy.physics.quantum`의 값은 검산에만 씁니다.
- **모든 장에 손 계산 상자와 코드 상자가 한 쌍 이상 있습니다.** 장별 계획은 8절에 있습니다.
- **이 책의 공통 도구는 해밀토니안의 수치 대각화입니다.** 거의 모든 장의 코드가 "근사 대 정확한 값"의 비교로 끝납니다. 두 가지 이산화를 씁니다. 상자 하나가 혼자 돌아야 하므로 필요한 장은 함수를 다시 적습니다(15줄 안쪽).
  - **조화 진동자 기저**(잘린 포크 공간): \(x = (a + a^\dagger)/\sqrt2\)의 행렬에서 \(x^4\) 같은 다항식 퍼텐셜을 만듭니다. 잘린 차원 \(N\)의 끝에서 생기는 오차는 \(N\)을 바꾸어 확인합니다.
  - **위치 격자의 sinc 이산화**: 운동 에너지 행렬이 \(T_{ii} = \pi^2/3\), \(T_{ij} = 2(-1)^{i-j}/(i-j)^2\)에 \(\hbar^2/(2mh^2)\)을 곱한 것입니다(대학원 수리 16장의 코드 `code-wkb-vs-diagonalization`과 같은 함수).
- 브라우저 실행기(Pyodide 314.0.8: Python 3.14.2, NumPy 2.4.6, SciPy 1.18.0, SymPy 1.14.0, mpmath 1.4.1)가 `data-run="python"` 상자에 실행 버튼을 붙입니다. 그래도 코드 상자는 **실행기 없이도 읽히게**(코드 + 기대 출력) 씁니다.

### 1-3. 증명의 엄밀성

정리마다 다루는 수준을 셋으로 나눕니다. 장별로 어느 정리가 어느 수준인지는 8절의 **증명 수준** 줄에 있습니다.

| 수준 | 다루는 법 | 이 책에서의 예 |
|---|---|---|
| A. 완전 유도 | 본문에 펼치거나 `details.proof`로 접음. 중간 단계를 건너뛰지 않음 | 로버트슨 부등식, 시간 분할 경로적분, 란다우 준위, 크라머스 정리, 룽게-렌츠 대수, 섭동 전개, 황금률, 광학 정리, 한·두 입자 연산자 공식, 디랙 방정식의 비상대론 극한, 묽은 순간자 기체, 0+1차원 Wetterich 방정식 |
| B. 진술 + 증명의 생각 + 출처 | 조건을 빠짐없이 적어 진술. `details.proof`의 `summary`를 "증명의 생각"으로. 끝에 증명이 있는 곳 | 위그너의 대칭 정리, 트로터 곱 공식, 파인만-카츠 공식, 단열 정리의 오차 한계, 레빈슨 정리, 점근 완비성, 스핀-통계 정리 |
| C. 진술 + 출처 | `callout deep`이나 짧은 `box thm`으로 진술만. 무엇에 쓰이는지 한 문장 | 글리슨 정리, 벨 부등식의 일반론, CPT 정리, 양자 홀 효과, 리서전스 |

- **대학원 수리가 증명한 정리는 수준 표시 없이 "링크"입니다.** 진술을 한두 줄로 다시 적고(조건 포함), 링크하고, 바로 씁니다. 예: 스펙트럼 정리, 스톤 정리, \(\mathfrak{su}(2)\) 기약 표현의 분류, 클렙시-고든 급수, 위그너-에카르트 정리, WKB 연결 공식, 겔판트-야글롬 정리, \(\Gamma^{(2)} = (W^{(2)})^{-1}\).
- **정리에는 조건을 빠짐없이 적습니다.** 예: "아래로 유계인 해밀토니안의", "틈이 있는 고립된 준위의", "지수적으로 줄어드는 중심 퍼텐셜의". 조건이 실제로 깨지는 물리 예가 있으면 `callout warn`으로 보입니다(예: 로버트슨 부등식과 원 위의 각 변수).
- **경로적분은 "물리학자의 정의"임을 숨기지 않습니다.** 4장의 실시간 경로적분은 시간 분할의 극한으로 정의하고, 엄밀한 측도가 있는 것은 유클리드 쪽(위너 측도, 18장)뿐이라고 `callout deep`으로 밝힙니다.
- **B와 C의 출처는 직접 확인한 것만 적습니다.** 유료 교재를 펼쳐 볼 수 없으면 무료 원문(1-5절)에서 확인하고, 확인하지 못한 장·절·식 번호는 적지 않습니다.

### 1-4. 뼈대 교재

**뼈대**는 사쿠라이-나폴리타노(J. J. Sakurai, J. Napolitano, *Modern Quantum Mechanics*, 3rd ed., Cambridge University Press 2020)의 주제와 순서입니다. 스핀 ½에서 시작해 대칭과 근사법, 산란, 동일 입자, 상대론적 양자역학으로 가는 순서가 이 서재의 필요(대칭을 앞에, 장론을 향해)와 맞습니다.

**사쿠라이와 다른 점**은 다음과 같습니다.

- **수학을 다시 유도하지 않습니다.** 각운동량의 표현론, 위그너-에카르트 정리, WKB 연결 공식은 대학원 수리에 링크합니다. 그만큼 물리 응용과 계산에 지면을 씁니다.
- **단위가 다릅니다.** 사쿠라이는 가우스 단위(\(\mathbf p - e\mathbf A/c\))이고 이 책은 SI입니다(5-2절).
- **규격화가 다릅니다.** 운동량 켓(\(\langle x\vert k\rangle = e^{ikx}\)), 산란 진폭의 앞 인자, 위그너-에카르트 정리의 환산 행렬 원소, 시간 반전의 위상이 사쿠라이와 다릅니다(5-3절~5-6절에 표로).
- **경로적분을 4장에 두고, 6부 전체를 그 연장에 줍니다.** 사쿠라이는 경로적분을 한 절로 다룹니다. 6부의 뼈대는 진-쥐스탱(*Path Integrals in Quantum Mechanics*)의 주제 순서이고, 20장은 뼈대 교재 밖입니다(Gies의 강의록 2.3절).
- **계량이 다릅니다.** 17장은 계량 \((-,+,+,+)\)와 \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\)를 씁니다(대학원 수리 5장).

**원칙**: 교재의 순서와 주제만 참고합니다. 문장, 예제, 연습문제, 그림은 모두 새로 씁니다. 교재의 문장이나 문제를 옮기거나 숫자만 바꿔 쓰지 않습니다(CLAUDE.md 1절). 교재의 연습문제와 구간·설정·묻는 것이 같은 문제는 쓰지 않습니다.

### 1-5. 보조 교재와 무료 원문

판과 연도는 2026-12-24에 웹에서 확인했습니다. 서브에이전트는 유료 교재를 펼쳐 볼 수 없으므로, **무료로 읽을 수 있는 원문**을 따로 적습니다. "확인한 범위"에 적힌 것만 기획 때 실제로 열어 본 것입니다. 그 밖의 장·절·식 번호를 인용하려면 집필자가 직접 열어 확인합니다.

| 쓰는 곳 | 책·글 | 무료 원문과 확인한 범위 |
|---|---|---|
| 뼈대 (전체) | J. J. Sakurai, J. Napolitano, *Modern Quantum Mechanics*, 3rd ed. (Cambridge University Press 2020, ISBN 978-1-108-47322-4) | 유료. 서지만 확인 |
| 4장, 6부 | J. Zinn-Justin, *Path Integrals in Quantum Mechanics* (Oxford Graduate Texts, Oxford University Press 2005; 고친 보급판 2010) | 유료. 서지만 확인 |
| 4장, 18장 | R. Shankar, *Principles of Quantum Mechanics*, 2nd ed. (Plenum 1994; 지금은 Springer) | 유료. 서지만 확인 |
| 2부 | S. Weinberg, *Lectures on Quantum Mechanics*, 2nd ed. (Cambridge University Press 2015) | 유료. 서지만 확인 |
| 검산 | C. Cohen-Tannoudji, B. Diu, F. Laloë, *Quantum Mechanics*, vol. 1–3 (Wiley-VCH 2019~2020. 3권의 부제는 *Fermions, Bosons, Photons, Correlations, and Entanglement*) | 유료. 3권의 서지만 확인했고 1·2권의 판 표시는 확인하지 못함 |
| 1, 7, 10~15장 | D. Tong, *Topics in Quantum Mechanics* (케임브리지 강의록) | 저자 누리집(damtp.cam.ac.uk/user/tong/topicsinqm.html)에 PDF 공개. 장 구성을 확인: 1 이산 대칭, 2 근사법(변분, WKB, 갑작스러운·단열 근사, 베리 위상), 3 원자, 4 전자기장 속 원자, 5 양자 기초(얽힘, 벨, 밀도 행렬), 6 산란 |
| 1~17장 | R. Littlejohn, *Physics 221AB* 강의록 (버클리, 2021–22) | bohr.physics.berkeley.edu/classes/221/2122/221.html에 Notes 1~52의 PDF 공개. 제목을 확인. 이 책의 장과의 대응: 1장(Notes 1~3), 2장(4, 6), 3장(5, 8), 4장(9), 5장(11~15), 6장(18~20), 7장(21, 22), 8장(16, 17), 9장(10, 14, 39), 10장(23~27), 11장(7, 28, 30), 12장(34, 35, 39, 42), 13장(36~38), 15장(29, 30), 16장(32), 17장(45~50) |
| 4, 18장 | R. MacKenzie, *Path Integral Methods and Applications* | arXiv:quant-ph/0004090 (v1). 초록을 확인: 전파 인자의 경로적분, 자유 입자와 조화 진동자, 유클리드 경로적분과 통계역학, 순간자 |
| 4, 18, 19장 | R. Rosenfelder, *Path Integrals in Quantum Physics* | arXiv:1209.1315 (v4, 영어판, 문제 풀이 포함). 초록을 확인 |
| 18장 | J. Zinn-Justin, U. D. Jentschura, *Multi-instantons and exact results I*, Ann. Phys. 313 (2004) 197 | arXiv:quant-ph/0501136 (v2). 초록만 확인. 이중 우물 갈라짐의 고차 보정(8절 18장 항목)은 이 글의 식 번호를 집필자가 확인 |
| 18장 | G. V. Dunne, M. Ünsal, *Uniform WKB, multi-instantons, and resurgent trans-series*, Phys. Rev. D 89 (2014) 105009 | arXiv:1401.5202 (v2). 초록만 확인. 리서전스 `callout deep`의 출처 |
| 18장 | M. Mariño, *Lectures on non-perturbative effects in large N gauge theories, matrix models and strings* | arXiv:1206.6272 (v2). 초록만 확인(양자역학의 순간자 복습이 있음) |
| **20장** | H. Gies, *Introduction to the functional RG and applications to gauge theories* | arXiv:hep-ph/0611146 (v1). **2.3절 「Euclidean Anharmonic Oscillator」의 식 (31)~(43)을 원문에서 확인.** 이 책 20장의 흐름 식과 인수가 같음(8절 20장 항목) |
| 20장 | A. S. Kapoyannis, N. Tetradis, Phys. Lett. A 276 (2000) 225 | arXiv:hep-th/0010180 (v1). 초록 확인: 흐름 방정식은 장벽이 낮을 때만 정량적으로 맞음 |
| 20장 | D. Zappalà, Phys. Lett. A 290 (2001) 35 | arXiv:quant-ph/0108019 (v1). 초록 확인: 미분 전개 2차로 이중 우물의 간격을 개선 |
| 20장 | K.-I. Aoki, A. Horikoshi, M. Taniguchi, H. Terao, *Non-perturbative renormalization group and quantum tunnelling* | arXiv:hep-th/9812050 (v1). 초록 확인: 강결합에서는 잘 맞고 약결합(깊은 우물)에서는 묽은 순간자 기체가 낫다 |
| 3부·10~12장의 수학 | 대학원 수리 GUIDE 1-5절의 무료 원문(Teschl 1판, Gieres, Bonneau 외) | 그 가이드에서 확인한 것. 이 책은 대학원 수리의 장을 거쳐 인용 |
| 숫자 | CODATA 2022, NIST Atomic Spectra Database, NIST DLMF | 5-2절의 상수는 `scipy.constants`(CODATA 2022)로 계산. 원자 준위의 실험값(헬륨 등)은 기획 때 열어 보지 않았으므로 집필자가 NIST ASD에서 확인하고 적음 |

- 최근 1년 안의 연구를 다루는 장은 없습니다. CLAUDE.md 4-4절의 집필 보정은 해당하지 않습니다.
- 문헌을 근거로 드는 주장은 본문 안에 (저자, 학술지 권, 쪽 (연도)) 꼴로 출처를 적습니다. arXiv 글은 판(v 번호)을 적습니다.

### 1-6. 이 책이 넘기는 주제

| 넘기는 주제 | 이 책에서 하는 만큼 | 넘기는 곳 |
|---|---|---|
| 측정 문제와 해석, 결어긋남, 열린 계(린드블라드 방정식), 일반화된 측정 | 1장에서 사영 측정 공준과 밀도 연산자, 얽힘과 CHSH까지. 나머지는 `callout deep` | — |
| 양자 정보(순간 이동, 오류 정정) | 다루지 않음 | — |
| 띠 이론, 포논, 초전도 | 7장에서 블로흐 정리와 강결합 띠, 16장에서 허버드 이합체까지 | — |
| 원자 구조(다전자 원자, 훈트 규칙, 분자) | 11장의 헬륨과 15장의 교환 상호작용까지 | — |
| 전자기장의 양자화, 광자 | 12장은 반고전(고전 장 + 양자 원자). 자발 방출은 아인슈타인 논법으로 | `qft` 4·13장 |
| 장의 정준 양자화, 스핀-통계 정리 | 16장에서 비상대론적 포크 공간과 장 연산자까지. 스핀-통계는 진술 | `qft` 3·4장 |
| 디랙장, 반입자의 올바른 해석 | 17장에서 한 입자 디랙 방정식과 그 한계까지 | `qft` 2·4·8장 |
| LSZ 공식, 상대론적 단면적 | 13장에서 비상대론적 \(S\)·\(T\) 연산자와 광학 정리까지 | `qft` 6장 |
| 장의 경로적분, 파인만 도형의 일반론, 1PI의 도형 증명 | 19장에서 0+1차원의 도형과 유효 작용까지 | `qft` 5~7장 |
| 재규격화 | 0+1차원에는 자외선 발산이 없음을 19장에서 밝히는 데까지 | `qft` 9~11장 |
| 통계역학(앙상블, 상전이, 임계 현상) | 18장에서 정준 분배 함수와 자유 에너지의 정의, 조화 진동자까지 | `frg` 1~4장 |
| 유한 온도 장론 | 18장에서 주기 \(\beta\)와 마쓰바라 진동수까지 | `qft` 20장 |
| Wetterich 방정식의 일반 유도, 조절 함수의 조건과 최적화, 미분 전개의 다음 차수 | 20장에서 0+1차원 스칼라의 유도와 LPA, 조절 함수 둘의 비교까지 | `frg` 10~12장, 15~18장 |

## 2. 목차

목차의 기준은 [`data/books.js`](../../data/books.js)의 `qm-grad` 항목입니다. 6부 20장입니다.

| 부 | 장 | 이 부가 하는 일 |
|---|---|---|
| 1부 기초 다시 세우기 | 01 상태와 측정 · 02 위치와 운동량 · 03 시간 전개 · 04 경로적분 | 학부 양자역학 책이 없으므로 그 역할을 압축해서 맡는다. 연산자 형식과 경로적분을 같은 무게로 세운다 |
| 2부 대칭 | 05 회전과 각운동량 · 06 각운동량 합성 · 07 이산 대칭 · 08 중심력과 수소 원자 · 09 전자기장 속 입자 | 대학원 수리 1부의 표현론을 물리로 읽는다. 회전, 반전, 시간 반전, 숨은 대칭, 게이지 대칭 |
| 3부 근사법 | 10 시간 무관 섭동론 · 11 변분법과 WKB · 12 시간 의존 섭동론 | 풀리지 않는 문제를 다루는 법. 모든 근사를 수치 대각화와 견준다 |
| 4부 산란 | 13 산란 이론 · 14 부분파와 공명 | 연속 스펙트럼의 물리. \(S\) 행렬의 극으로 속박 상태와 공명을 읽는다 |
| 5부 동일 입자와 상대론으로 | 15 동일 입자 · 16 2차 양자화 · 17 상대론적 양자역학 | 한 입자 양자역학의 끝. 포크 공간과 디랙 방정식에서 장론이 필요한 이유까지 |
| 6부 경로적분과 유효 작용 | 18 유클리드 경로적분과 분배 함수 · 19 생성 범함수와 유효 작용 · 20 양자역학의 함수적 RG | `qft`와 `frg`로 가는 다리. 비조화 진동자 하나로 \(Z\), \(W\), \(\Gamma\), \(\Gamma_k\)를 끝까지 계산한다 |

가목차(2026-11-18)에서 **장 번호, 장 제목, 부의 구성은 바꾸지 않았습니다.** 뒤 책들의 `plan.prereq`가 "qm-grad (18~20장)"처럼 번호로 가리키기 때문입니다. 범위는 다음과 같이 다듬었습니다.

- **더한 것**: 얽힘과 부분 대각합(1장), 1차원 파동역학의 요약 절(2장 7·8절), 연산자 순서와 상관 함수(4장 6·7절), 대칭 팽이(5장 7절), 자기 단극과 파울리 방정식(9장), 갑작스러운 근사와 란다우-제너 전이(12장), 아이코날 근사(13장), 요스트 함수·레빈슨 정리·시간 지연(14장), 허버드 이합체(16장), 통계역학의 첫걸음과 전달 행렬(18장 2·5절), \(\Gamma^{(2)}(p)\)와 스펙트럼(19장 7절).
- **옮긴 것**: 가우스 파속의 퍼짐과 전파 인자는 2장에서 3장으로(시간 전개가 있어야 하므로). 블로흐 정리를 7장 가운데로, 시간 반전을 뒤로(유니타리 대칭을 먼저 끝냄).
- **비조화 진동자 \(H = \tfrac12p^2 + \tfrac12x^2 + gx^4\)를 이 책의 꿰는 예로 삼았습니다.** 10장(섭동급수와 발산), 11장(변분과 WKB), 18장(격자), 19장(도형과 유효 퍼텐셜), 20장(LPA)이 같은 해밀토니안, 같은 숫자를 씁니다(8절 머리의 표).
- **자유 페르미 기체는 \(T = 0\)만 다룹니다(15장).** 온도가 있는 분포는 통계역학이 있어야 하므로 `frg` 1장으로 넘깁니다.
- **19장의 장 변수를 \(\varphi\)·\(\phi\)로 씁니다.** 가목차의 "\(\Gamma[x]\)"는 대학원 수리 18·19장, `qft`, `frg`와 글자를 맞추어 \(\Gamma[\phi]\)가 됩니다(5-7절).
- **20장은 조화 진동자 → 다항식 자르기 → 퍼텐셜 전체 → 이중 우물 → 조절 함수 비교의 순서로 갑니다.** DECISIONS.md 7-5절의 일곱 단계 가운데 ①(헤세), ③(대각합), ④(투영), ⑥(흐름), ⑦(검증)을 가장 작은 계에서 한 번씩 밟습니다. 상전이를 정하는 고정점(⑤)은 0+1차원에 없으므로 `frg` 16장의 몫입니다(\(\phi^4\) 자르기에 나타나는 고정점과 가짜 상전이는 20장 문제 `prob-quartic-false-transition`).

목차를 다룰 때는 다음을 지킵니다.

- 아직 쓰지 않은 장(`status: "slot"`)의 `desc`에는 그 장의 절 목록이 ` · `로 구분되어 있습니다. 장 파일의 절 제목(`<h2>`)은 이 목록을 그대로 옮깁니다. 8절의 절 목록과 같습니다.
- 장을 다 쓰면 메인 세션이 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올립니다. `"done"`은 사용자만 바꿉니다.
- 쓰는 도중 절을 나누거나 합칠 수 있습니다. 그때는 보고서에 제안으로 적고, 메인 세션이 이 문서의 8절과 `books.js`를 함께 고칩니다.

## 3. 장 한 편의 구성

| 부분 | 내용 | 분량 기준 |
|---|---|---|
| 머리 | 리드 문단(2~3문장), 학습 목표, 선수 지식(앞 책의 장과 이 책의 장을 링크로) | 학습 목표 3~5개 |
| 절 n.1 … n.k | 동기 → 정의 → 정리와 유도 → 예제 → 손 계산 → 코드 → (그림, 콜아웃) | 장당 절 6~7개(많아도 8개) |
| 핵심 정리 | 장 전체의 요점. 다른 장과 다른 책이 가장 많이 가져다 쓸 식을 포함 | 5~8개 |
| 확인 퀴즈 | 개념 확인용 객관식 문항과 해설. 해설에 흔한 실수를 적음 | 4~6문항 |
| 연습문제 | 난이도 ★1~3, 풀이는 접어 둠 | 8~12문제 |

- **분량**: 장 하나의 HTML이 그림과 코드를 포함해 **130~150KB**이고 **상한은 170KB**입니다. 한국어는 UTF-8에서 글자당 3바이트라 KB가 커 보입니다.
  - 기준: 정의·정리·예제 상자 15~30개, 손 계산 상자 1~3개, 코드 상자 1~3개, 번호 식 30~70개, 그림 2~5개.
  - **절 하나가 25KB를 넘지 않게** 합니다. 넘을 것 같으면 처음부터 절을 나누는 안을 보고서에 적습니다. 예제 상자가 없는 절도 만들지 않습니다.
- **동기는 3~6문장이고, "어디에서 이것이 필요해지는가"로 시작합니다.** 셋 중 하나를 씁니다.
  - 실험: "은 원자 빔이 불균일한 자기장을 지나면 둘로 갈라진다."
  - 앞 도구의 한계: "10장의 섭동급수는 \(g\)가 아무리 작아도 발산한다."
  - 뒤 책의 계산: "『함수적 재규격화군』의 모든 계산은 \(\Gamma_k\)의 흐름을 적분하는 일이다. 자유도가 하나일 때 그 흐름을 끝까지 풀어 본다."
- **유도는 중간 단계를 건너뛰지 않습니다.** "쉽게 보일 수 있다", "간단한 계산으로"로 넘기지 않습니다. 부호와 인수(\(2\pi\), \(i\), \(\hbar\), \(\tfrac12\))가 어디서 오는지 적습니다.
- 장의 중심 유도는 본문에 펼쳐 쓰고, 곁가지 증명만 `details.proof`로 접습니다.
  - 펼친다: 장의 목표 정리와, 유도 단계가 뒤에서 다시 쓰이는 것. 상자 밖에 `<p><b>증명.</b> …</p>` 또는 `<p><b>유도.</b> …</p>`로 쓰고 단계에 (1)(2)(3)을 붙이며, 증명은 `∎`로 맺습니다.
  - 접는다: 결론만 다시 쓰이는 확인. `details.proof` 안에서는 `∎`를 쓰지 않습니다(CSS가 붙입니다).
  - **뒤에서 참조하는 번호 식은 접은 `details` 안이나 콜아웃 안에 두지 않습니다.**
- 정의 바로 뒤에 구체적인 대상(스핀 ½, 조화 진동자, 수소 원자)을 붙입니다.
- 뒤 절에서 정의할 말을 앞에서 써야 하면 "(n.k절)"을 붙이거나 그 자리에서 짧게 풀어 씁니다. 장 전체에서 쓰는 말은 처음 쓰는 자리에 정의 문단이 있어야 합니다.
- **연습문제의 구성**: 8~12문제 가운데
  - 손으로 끝까지 계산하는 문제 3개 이상
  - `[코드]`로 시작하는 문제 1~2개. 본문의 코드 상자를 고치거나 넓히는 문제입니다. 풀이에는 고친 코드와 출력을 `pre`로 넣습니다. 본문 코드 상자에 덧붙이는 꼴이면 "코드 n.k 끝에 덧붙인다"를 풀이에 적습니다.
  - 뒤 책이나 뒤 장으로 이어지는 문제 1개 이상. 문제 끝에 "(→ 『양자장론』 6장)"처럼 적습니다.
  - 풀이도 답만 쓰지 않고 중요한 중간 단계를 씁니다.
- **링크**
  - 이 책의 다른 장: 그 장이 이미 쓰였으면 `<a href="ch08.html#eq-hydrogen-levels">8장 식 (8.17)</a>`처럼 렌더링된 번호를 확인해 씁니다. 아직 쓰이지 않은 장이면 번호 없이 `<a href="ch19.html#thm-effective-potential-energy">19장의 유효 퍼텐셜 정리</a>`처럼 8절의 계획 `id`로 씁니다.
  - 앞 책: 0절의 꼴로, 번호 없이 이름으로 씁니다.
- **핵심 정리 뒤에 "다음에 쓰이는 곳"을 둡니다.** `callout deep`에 `data-later="책-id"`를 달고, 이 장의 무엇을 그 책의 몇 장이 쓰는지 2~4문장으로 적습니다. 책마다 하나, 장당 최대 3개입니다. 대상은 8절의 "뒤 책이 가져갈 것" 줄입니다.

## 4. 부품과 번호

번호는 `assets/js/book.js`의 `textbook()`이 자동으로 붙입니다. 손으로 번호를 쓰지 않습니다. 부품 목록은 [`templates/textbook.html`](../../templates/textbook.html) 머리의 주석에 있습니다. 형식의 본보기는 이 책의 1장이 쓰이기 전까지 [`books/math-phys-grad/chapters/ch01.html`](../math-phys-grad/chapters/ch01.html)입니다(필요한 부분만 찾아 읽습니다).

### 4-1. 부품 표

| 부품 | HTML | 자동 번호 |
|---|---|---|
| 절 | `<section id="s1"><h2>제목</h2>…</section>` | 1.1, 1.2 … |
| 소제목 | `<h3 id="s1-…">` | 없음 (오른쪽 목차에 들여 표시) |
| 정의 · 정리 · 예제 · 수학 상자 | `<div class="box def\|thm\|ex\|math" id="…"><div class="box-h">이름</div>…</div>` | 정의 1.1, 정리 1.1 … (종류마다 따로 셈) |
| **공준** | `<div class="box post" id="post-…"><div class="box-h">이름</div>…</div>` | 공준 1, 공준 2 … (**장 번호 없이 책 전체에서 한 벌**) |
| 손 계산 상자 | `<div class="box calc" id="calc-…"><div class="box-h">이름</div>…</div>` | 손 계산 1.1 … |
| 코드 상자 | `<div class="box code" id="code-…" data-run="python" data-packages="numpy" data-check="calc-…">…</div>` | 코드 1.1 … |
| 번호 식 | `<div class="formula" id="eq-…">\[ … \]</div>` | (1.1), (1.2) … (`id`가 있는 식만) |
| 연습문제 | `<div class="prob" id="prob-…" data-level="1\|2\|3">…</div>` | 문제 1.1 … |
| 참조 | `<a class="ref" href="#eq-…"></a>` (비워 둠) | 위 번호로 채워짐 |
| 증명 · 풀이 접기 | `<details class="proof\|sol"><summary>증명</summary>…</details>`. `summary`는 증명 · 증명의 생각 · 계산의 세부 · 풀이 중 하나 | |
| 콜아웃 | `<div class="callout tip\|warn\|deep">` | 직관 · 흔한 실수 · 심화 |
| 그림 | `<figure class="diagram"><svg …>…</svg><figcaption><b>그림 n-k.</b> …</figcaption></figure>` | 없음. 그림 번호는 손으로 `n-k` 꼴로 씀 |

- **공준 상자는 이 책에서만 씁니다.** 여섯 개이고 번호가 책 전체에서 이어지므로, 아래 표의 장과 순서를 지킵니다. 엔진은 장마다 1부터 세므로 3장과 15장의 공준 상자에는 `data-n="5"`, `data-n="6"`을 답니다(예: `<div class="box post" id="post-evolution" data-n="5">`). 다른 장은 공준을 새로 만들지 않습니다. 다른 장에서 가리킬 때는 `<a href="ch01.html#post-born">공준 3</a>`처럼 씁니다.

| 번호 | `id` | 내용 | 장 |
|---|---|---|---|
| 공준 1 | `post-state` | 상태는 힐베르트 공간의 반직선(크기 1인 벡터, 위상은 무시) | 1 |
| 공준 2 | `post-observable` | 관측 가능량은 자기수반 연산자, 측정값은 그 스펙트럼의 점 | 1 |
| 공준 3 | `post-born` | 측정값의 확률은 스펙트럼 사영의 기댓값 | 1 |
| 공준 4 | `post-collapse` | 측정 직후의 상태는 사영한 상태 | 1 |
| 공준 5 | `post-evolution` | 닫힌 계의 시간 전개는 유니타리이고 생성자가 해밀토니안 | 3 |
| 공준 6 | `post-symmetrization` | 동일 입자의 상태는 완전 대칭이거나 완전 반대칭 | 15 |

- 머신러닝 콜아웃(`callout ml`)은 쓰지 않습니다. 장 파일에 `<style>`을 두지 않습니다.

### 4-2. 손 계산 상자와 코드 상자

**손 계산 상자**

```html
<div class="box calc" id="calc-d-matrix-spin-one"><div class="box-h">스핀 1의 회전 행렬: \(d^1(\beta)\)의 아홉 성분</div>
  <p>무엇을 계산하는지 한 문단. 어느 정의·정리를 쓰는지 참조로 가리킨다.</p>
  <p><b>계산.</b> (1) <i>소제목.</i> … (2) <i>소제목.</i> … 단계를 건너뛰지 않고 끝까지.</p>
  <p class="calc-result"><b>결과.</b> 코드 상자가 맞춰 볼 값을 모두 한 문단에. 숫자, 표, 닫힌 식.</p>
  <p><b>확인.</b> 극한·대칭·개수 세기 같은 독립된 점검 하나.</p>
</div>
```

- 제목은 "대상: 항목들" 꼴입니다. 엔진이 "손 계산 5.1"을 앞에 붙입니다.
- **가장 작은 경우**를 고릅니다. 독자가 종이에 따라 쓸 수 있는 크기(한 화면 반 이내)이고, 깔끔하게 떨어지는 값을 고릅니다.
- `p.calc-result`는 상자마다 하나입니다. 코드 상자의 `assert`가 확인하는 값이 여기에 모두 있어야 합니다.
- 예제(`box ex`)와의 차이: 손 계산은 **코드로 다시 계산할 값을 손으로 먼저 얻는 것**입니다. 코드 상자와 짝이 없는 계산은 예제로 씁니다.

**코드 상자**

```html
<div class="box code" id="code-wigner-d-matrix" data-run="python" data-packages="numpy" data-check="calc-d-matrix-spin-one">
  <div class="box-h">임의의 \(j\)에 대한 \(d^j(\beta)\)</div>
  <p>이 코드가 하는 일 한 문단. 손 계산의 어느 값을 다시 얻는지, 그 다음 무엇으로 넓히는지.</p>
  <pre><code class="language-python">import numpy as np

# 1) 손 계산 5.1
...
assert abs(d1[0, 0] - 0.882421) &lt; 1e-6

# 2) 넓히기: j = 3/2, 2
...
# 검산: 위그너 공식
...</code></pre>
  <pre class="code-out"><code>0.882421 -0.455531 0.117579
…</code></pre>
  <p class="code-note">출력의 줄마다 뜻과 손 계산과의 대응.</p>
</div>
```

| 속성 | 값 | 뜻 |
|---|---|---|
| `data-run` | `"python"` | 브라우저 실행기에서 돌릴 수 있는 코드. 실행 버튼이 붙고, 결과를 `pre.code-out`과 글자 그대로 비교함(끝의 빈 줄은 무시). `pre.code-out`에는 표준 출력만 적음 |
| `data-run` | `"local"` | 브라우저에서 돌리기에는 무거운 코드(로컬에서 3초를 넘음). `.py` 받기 버튼이 붙음. 장당 하나까지 |
| `data-packages` | `"numpy scipy"` 처럼 띄어 쓴 목록 | 코드가 `import`하는 패키지. 표준 라이브러리만 쓰면 속성을 뺌. 쓸 수 있는 것은 `numpy` `scipy` `sympy` `mpmath` 넷뿐. `scipy`는 받는 양이 가장 크므로(약 14MB) NumPy로 충분하면 쓰지 않음 |
| `data-check` | `"calc-…"` | 이 코드가 다시 계산하는 손 계산 상자의 `id`. 손 계산 대신 본문의 식을 확인하면 그 식의 `id`(`eq-…`). 여럿이면 띄어 쓴 목록 |

**코드 규칙**

1. **상자 하나가 혼자 돕니다.** 필요한 `import`와 함수 정의를 그 상자 안에 모두 둡니다. 앞 상자의 함수가 필요하면 다시 적습니다.
2. **첫 부분은 손 계산을 다시 합니다.** `data-check`가 가리키는 값을 계산하고 `assert`로 확인합니다. 집합·목록까지 `assert`합니다(`print`만으로 끝내지 않음). 부동소수점 비교는 허용 오차를 씁니다.
3. **그 다음에 넓힙니다.** 더 큰 \(j\), 더 강한 결합, 더 많은 입자처럼 손으로는 못 하는 크기로 갑니다. 구획은 `# 1) 손 계산 n.k` → `# 2) …` → `# 3) 넓히기` → `# 검산: …`입니다.
4. **처음부터 짭니다.** 계산의 핵심을 라이브러리 함수 하나에 맡기지 않습니다.
   - 써도 되는 것: 선형대수 기본기(`numpy.linalg.eigh`, `solve`, `det`), 기호 미적분(`sympy.diff`, `integrate`), 수치 적분과 상미분방정식(`scipy.integrate.solve_ivp`, `mpmath.quad`), 근 찾기(`scipy.optimize.brentq`, `mpmath.findroot`), 특수 함수의 값(`scipy.special.spherical_jn`, `mpmath.airyai`).
   - 직접 짜야 하는 것: 그 장의 주제 자체. 예: 각운동량 행렬과 \(D\) 행렬(5장), 3j 기호(6장), 포크 공간의 연산자 행렬(16장), 전달 행렬(18장), 흐름 방정식의 오른쪽(20장). `scipy.linalg.expm`은 고유분해로 직접 만든 것과 견주는 검산에만 씁니다.
   - 라이브러리의 완성품(`sympy.physics.quantum.cg`, `sympy.physics.wigner`, `sympy.physics.hydrogen`, `sympy.physics.secondquant`)은 **검산에만** 쓰고, 주석을 "검산: …"으로 시작합니다.
5. **출력은 정해져 있어야 합니다.** 난수를 쓰면 씨앗을 고정합니다(`np.random.default_rng(0)`). 실수는 `print(f"{x:.6f}")`처럼 자릿수를 정해 찍습니다. 출력은 20줄 이내입니다. **마지막 자리가 반올림 경계에 걸리지 않게** 자릿수를 정합니다(자릿수를 늘려 찍어 확인). 고유벡터의 부호처럼 구현에 따라 달라지는 것은 찍지 않거나 부호를 고정합니다.
6. **길이는 60줄 이내(빈 줄은 세지 않음), 한 줄은 72자 이내**입니다. 더 길어지면 상자를 둘로 나누거나 넓히는 부분을 연습문제로 보냅니다.
7. 그림을 그리지 않습니다(`matplotlib` 금지). 파일과 네트워크를 쓰지 않습니다. `input()`을 쓰지 않습니다.
8. `data-run="python"`인 코드는 로컬에서 **3초 이내**에 끝나야 합니다. 브라우저에서는 몇 배 느립니다. 대각화하는 행렬은 600×600 이하, 상미분방정식의 미지수는 300개 이하가 안전합니다.
9. 주석과 문서 문자열은 한국어로 씁니다. 변수 이름은 본문의 기호를 따르되 본문의 다른 기호와 겹치지 않게 합니다. 변수 `j`가 있는 함수에서 허수 리터럴 `2j`를 쓰지 않고 `2 * 1j`로 씁니다.
10. 인덱스가 0부터 시작해서 본문의 식과 어긋나는 곳, \(m = j, j-1, \ldots\)의 순서는 주석으로 밝힙니다.
11. **실제로 돌려 본 코드만 넣습니다.** 상자에 넣는 그대로 파일로 저장해 `python3`로 돌리고, 기대 출력은 나온 것을 그대로 붙입니다. `code-note`에 적는 개수는 코드가 찍거나 `len`으로 센 값만 씁니다. 본문이나 풀이에서 코드의 동작("오류가 난다")을 말하면 그 경우도 돌려 봅니다.
12. `pre` 안의 `<`, `>`, `&`는 `&lt;`, `&gt;`, `&amp;`로 씁니다.

**몇 개를 두나**

- 모든 장에 손 계산 상자와 코드 상자가 **한 쌍 이상** 있습니다. 코드 상자는 장당 최대 3개이고, 코드 상자의 수는 손 계산 상자의 수를 넘지 않습니다.
- 모든 코드 상자에는 `data-check`가 있습니다.
- 손 계산 상자는 그것이 쓰는 이론 바로 뒤에, 코드 상자는 짝인 손 계산 상자 바로 뒤에(같은 절 안에) 둡니다. 다른 절에 놓일 수밖에 없으면 코드 설명 첫 문장에 손 계산 참조를 넣습니다.
- 장별 계획은 8절에 있습니다. `id`는 그대로 씁니다. 8절의 **기대 값**은 기획 때 실제로 계산한 것입니다(9절). 집필자의 값과 다르면 고치지 말고 보고서에 적습니다.

### 4-3. 상자와 콜아웃의 쓰임

- `box def`: 새 대상이나 새 용어의 정의. 정의에 바로 붙는 동치 조건은 정의 상자 안에 두고 증명을 접어도 됩니다.
- `box thm`: 정리, 보조정리, 이름이 있는 공식. 제목에 "크라머스 정리"처럼 이름을 적습니다.
- `box ex`: 예제. **상자 제목에는 다루는 대상만 씁니다.**
- `box math`: 이 장의 주제 밖에 있는 것을 짧게 다시 적을 때 씁니다. 이 책에서는 (1) 앞 책의 정리를 한두 줄로 다시 적고 링크할 때, (2) 서재에 책이 없는 고전역학·전자기학의 식을 적을 때 씁니다. 아는 독자는 건너뛸 수 있게 본문과 독립적으로 씁니다.
- `callout tip`: 직관이나 기억하는 법.
- `callout warn`: 흔한 실수와 **교재마다 다른 관례**. 5절 표의 "다른 교재와 다른 점"에 적힌 기호를 처음 쓰는 장은 이것으로 차이를 밝힙니다.
- `callout deep`: 범위 밖 주제, 엄밀성을 줄인 곳, 뒤 책으로 넘기는 주제. 넘기는 주제에는 `data-later="책-id"`를 답니다.
- **콜아웃에는 `id`를 달지 않고, 번호 식도 넣지 않습니다.** 링크가 필요한 내용이면 상자(`box`)로 씁니다.

### 4-4. `id`와 참조

- **`id` 규칙**: 내용을 따서 영어 소문자와 하이픈으로 짓습니다. 접두어는 `def-`, `thm-`, `ex-`, `math-`, `post-`, `calc-`, `code-`, `eq-`, `prob-`입니다.
  - 8절에 장마다 **미리 정한 `id`**가 있습니다. 다른 장과 다른 책이 링크를 걸 약속이므로 **이름을 바꾸지 않고 모두 만듭니다.** 다른 종류(예: 정리 대신 식)가 더 맞으면 보고서에 적습니다.
  - 8절에 없는 `id`는 자유롭게 더합니다. 다만 **책 전체에서 겹치지 않게** 장의 주제를 넣어 짓습니다. 앞 책에 이미 있는 이름(예: 대학원 수리 19장의 `eq-oscillator-determinant`)과 같은 이름은 짓지 않습니다.
- 식의 참조는 번호 `(3.5)`만 채워지므로 **앞에 "식"을 씁니다.** "정의 (2.30)", "라비 공식 (3.12)"처럼 쓰면 번호가 정의나 정리 번호로 읽힙니다. "라비 공식의 식 (3.12)" 또는 상자 참조로 씁니다.
- 상자와 문제의 참조는 종류 이름까지 채워지므로(`정리 3.1`, `손 계산 3.2`, `공준 3`) **앞에 종류 이름을 쓰지 않습니다.** 쓰면 "정리 정리 3.1"이 됩니다.
- 참조 뒤의 조사는 채워질 번호의 끝소리에 맞춥니다(`(3.5)를`, `(3.11)을`). 장을 다 쓴 뒤 다시 확인합니다.
- `.formula` 하나에는 `\[ … \]` 블록 하나만 넣습니다. 여러 줄 식은 `aligned`로 한 블록에 넣습니다.
- 손 계산·코드·예제·정리 번호는 손으로 쓰지 않고 `a.ref`로 겁니다. 예외는 그림 번호와 코드 주석 안의 번호입니다.

### 4-5. 그림

- 그림 속 SVG는 테마 클래스(`t`, `t-dim`, `s-line`, `s-acc`, `s-acc2`, `f-surface`, `f-acc-soft` 등)를 써서 다크 모드에서도 보이게 합니다. **SVG `id`**는 `f{장}{그림}-이름` 꼴입니다(예: `f0802-arrow`).
- 크기: 그래프 한 장은 `viewBox` 너비 약 480, 두 장 나란히는 `div.fig-row` 안에 380×(215~290) 두 개, 작은 그림은 `div.fig-narrow` 안에 약 420×310입니다. 선 굵기는 `style="stroke-width:3"`으로 씁니다.
- **곡선은 실제 식으로 계산해 그립니다.** 파동함수, 준위 그림, 위상 이동, 단면적, 퍼텐셜의 흐름을 눈대중으로 그리지 않습니다. 좌표는 스크립트로 계산해 0.1px 단위로 넣고, 곡선은 `<clipPath>`로 자릅니다.
- SVG 글자의 위·아래 첨자는 `tspan`으로 쓰고, 유니코드 첨자 글자(₁₂₃)와 기본 다국어 평면 밖의 수학 글자(𝒮 등)는 쓰지 않습니다. 프라임(′)은 `font-family:var(--font)`인 `tspan`으로 씁니다.
- 캡션에서 색 이름을 쓰지 않고 그림 안 글자 표시로 가리킵니다(이 분야의 강조색은 주황과 보라입니다). `aria-label`의 수치는 그림 속 글자, 캡션과 맞춥니다.
- **SVG 안의 선과 글자는 viewBox 밖으로 나가지 않게 합니다.** 나가면 375px에서 페이지 전체가 가로로 넘칩니다.
- **식의 너비**: 휴대폰(375px)에서 상자 안은 약 256px, 상자 속 접은 증명·풀이 안은 약 225px입니다. 식 두 개를 `\qquad`나 `\quad`로 한 줄에 잇지 않습니다. 긴 등식은 `aligned`로 줄을 나눕니다. 인라인 수식은 줄바꿈되지 않으므로 긴 숫자 목록을 넣지 않습니다.
- 표는 `div.table-wrap > table`로 감쌉니다. 클렙시-고든 표, 지표표처럼 행 머리가 있는 정사각 표는 `table.cayley`를 씁니다(모양은 `book.css`에 있음).
- 이 책에 자주 나오는 그림: 준위 그림(갈라짐과 선택 규칙의 화살표), 퍼텐셜과 파동함수, 블로흐 구, 복소 \(k\) 평면의 극, 위상 이동과 단면적의 곡선, 경로와 시간 격자, 파인만 도형(선은 전파 인자, 점은 꼭짓점. 고리 수가 보이게), 척도 \(k\)에 따라 변하는 퍼텐셜.

## 5. 표기와 용어

이 절의 표기는 **장들 사이의 약속이고, 뒤 책(`qft`, `frg`)과의 약속**입니다. 다른 표기가 필요하면 쓰기 전에 보고서에 제안합니다.

- 표의 "다른 교재와 다른 점"에 적힌 기호를 처음 쓰는 장은 `callout warn`으로 차이를 밝힙니다.
- **부호와 인수가 걸린 관례는 그 장이 명시적인 작은 예로 확인합니다**(2×2 행렬, 스핀 1의 3×3). 이 절의 식과 어긋나는 것을 찾으면 고치지 말고 보고서에 적습니다.
- 앞 책에서 이름 붙인 기호를 다른 뜻으로 다시 쓰지 않습니다. 피할 수 없으면 뜻이 바뀌는 자리에서 밝힙니다.

### 5-1. 앞 책에서 이어받는 것

| 대상 | 표기 |
|---|---|
| 벡터, 단위 벡터 | 3차원 벡터는 굵은 글씨 \(\mathbf A\), 단위 벡터는 \(\hat{\mathbf n}\), \(\hat{\mathbf z}\) |
| 내적 | \(\langle u\vert v\rangle\)는 **왼쪽 자리에 대해 켤레 선형** |
| 전치, 켤레, 수반 | \(A^{\mathsf T}\), \(A^*\), \(A^\dagger\). 유한 행렬의 대각합은 \(\operatorname{tr}\), 무한 차원 연산자의 대각합은 \(\operatorname{Tr}\) |
| 푸리에 변환 | \(\tilde f(k) = \int f(x)\,e^{-ikx}\,dx\), \(f(x) = \int\dfrac{dk}{2\pi}\tilde f(k)\,e^{ikx}\). **\(2\pi\)는 역변환의 측도에.** 시간은 부호가 반대: \(\tilde f(\omega) = \int f(t)\,e^{+i\omega t}\,dt\) |
| 시간 의존성 | \(e^{-i\omega t}\), 평면파 \(e^{i(\mathbf k\cdot\mathbf r - \omega t)}\) |
| 디랙 델타, 계단 함수 | \(\delta(x)\), \(\Theta(x)\). 시간 반전 연산자도 \(\Theta\)이므로(7장) 한 식에 함께 나오면 계단 함수에 인수를 붙여 구별 |
| \(i\varepsilon\) | \(\dfrac{1}{x \pm i0} = \mathcal P\dfrac1x \mp i\pi\delta(x)\) (대학원 수리 12장) |
| 그린 연산자 | \(G(z) = (z - H)^{-1}\), \(G_0(z) = (z - H_0)^{-1}\). 수학의 분해능 \(R_H(z) = (H - z)^{-1} = -G(z)\)와 섞지 않음 |
| 민코프스키 계량 | \(\eta_{\mu\nu} = \operatorname{diag}(-1, +1, +1, +1)\) |
| 생성자 | 에르미트 생성자. 회전은 능동 회전 \(e^{-i\theta\hat{\mathbf n}\cdot\mathbf J/\hbar}\) |
| 구면 조화 함수, 클렙시-고든 계수 | 콘던-쇼틀리 위상. \(Y_l^{m*} = (-1)^mY_l^{-m}\). \(\langle j_1m_1; j_2m_2\vert j\,m\rangle\)는 실수이고 \(\langle j_1j_1; j_2\,(j - j_1)\vert j\,j\rangle > 0\) |
| 근사 기호 | \(\approx\) 근사적으로 같음, \(\sim\) 점근적으로 같음(**방향을 항상 적음**: \(\hbar \to 0^+\), \(r \to \infty\)). \(\simeq\)는 쓰지 않음. 동형은 \(\cong\) |
| 작은 양 | 항상 \(\varepsilon\) (\(\epsilon\)을 쓰지 않음). 레비치비타 기호도 \(\varepsilon_{ijk}\) |
| 투과와 반사 | 진폭은 \(t\), \(r\), 확률은 \(T = \lvert t\rvert^2\), \(R = \lvert r\rvert^2\)이고 "투과 계수", "반사 계수"라고 부름 |
| propagator | 양자역학의 시간 전개 핵과 도형의 선은 **전파 인자**, 장의 2점 함수는 **전파 함수**. "전파자"는 쓰지 않음 |

### 5-2. 단위와 상수

- **1~16장은 \(\hbar\)를 식에 남깁니다.** 고전 극한, 차원 점검, 숫자 계산에 필요하기 때문입니다.
- **전자기 단위는 SI입니다**(9·10·12장). 『전자기학 (대학원)』과 같습니다. 전하 \(q\)인 입자의 해밀토니안은 \(H = (\mathbf p - q\mathbf A)^2/2m + q\phi\)이고, 전자는 \(q = -e\)(\(e > 0\))입니다. 쿨롱 퍼텐셜은 \(-e^2/(4\pi\varepsilon_0r)\), 미세 구조 상수는 \(\alpha = e^2/(4\pi\varepsilon_0\hbar c)\)입니다.
  - 9장은 `callout warn`으로 가우스 단위(\(\mathbf p - q\mathbf A/c\), 사쿠라이)와의 차이를 밝힙니다.
  - 대학원 수리 9장은 \(\hbar = c = 1\)의 헤비사이드-로런츠 단위로 \(D_\mu = \partial_\mu - iqA_\mu\)라고 썼습니다. SI에서 \(\hbar\)를 되살리면 \(D_\mu = \partial_\mu - (iq/\hbar)A_\mu\)이고, \((\hbar/i)\mathbf D = \mathbf p - q\mathbf A\)로 같은 꼴입니다. 9장이 이 대응을 한 번 적습니다.
- **손 계산과 코드는 무차원 단위를 씁니다.** 상자의 첫 문단에서 어느 것인지 밝힙니다.

| 단위 | 정하는 것 | 쓰는 곳 |
|---|---|---|
| 진동자 단위 | \(\hbar = m = \omega = 1\). 길이 \(\sqrt{\hbar/m\omega}\), 에너지 \(\hbar\omega\) | 3, 4, 10, 11장과 6부 |
| 원자 단위 | \(\hbar = m_e = e^2/(4\pi\varepsilon_0) = 1\). 길이 \(a_0\), 에너지 하트리 \(E_h = 2\,\mathrm{Ry}\) | 8, 10, 11, 12, 15장 |
| 산란 단위 | \(\hbar = 2m = 1\), 곧 \(E = k^2\). 대학원 수리 10·11·13장과 같음 | 2장 7·8절, 7, 13, 14장 |

- **17장은 \(\hbar = c = 1\)로 씁니다**(대학원 수리 5장의 관례 그대로). 5절(비상대론 극한)과 6절(미세 구조)에서 \(\hbar\)와 \(c\)를 되살려 10장의 식과 맞춥니다.
- **6부(18~20장)는 \(\hbar = m = 1\)입니다.** 18장 1절에서 한 번 밝힙니다. 18장의 순간자 절과 19장의 고리 전개에서는 \(\hbar\)를 되살려 작은 매개변수로 씁니다(고리 하나에 \(\hbar\) 하나).
- 상수는 CODATA 2022입니다. 숫자 예제는 아래 반올림 값을 씁니다.

| 상수 | 값 | 상수 | 값 |
|---|---|---|---|
| \(\hbar\) | \(1.054\,572 \times 10^{-34}\) J·s \(= 6.582\,120 \times 10^{-16}\) eV·s | \(\alpha^{-1}\) | \(137.035\,999\) |
| \(e\) | \(1.602\,177 \times 10^{-19}\) C | \(a_0\) | \(0.529\,177\) Å |
| \(m_e\) | \(9.109\,384 \times 10^{-31}\) kg, \(m_ec^2 = 0.510\,999\) MeV | \(\mathrm{Ry}\) | \(13.605\,693\) eV |
| \(k_B\) | \(8.617\,333 \times 10^{-5}\) eV/K | \(\mu_B\) | \(5.788\,382 \times 10^{-5}\) eV/T |
| \(\hbar c\) | \(197.327\) MeV·fm | \(h/e\) | \(4.135\,668 \times 10^{-15}\) Wb |

### 5-3. 상태, 연산자, 측정

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 연산자 | 대문자 이탤릭 \(A, H, U\), 벡터 연산자는 굵게 \(\mathbf J, \mathbf L, \mathbf S, \mathbf p, \mathbf r\). **모자를 씌우지 않음** | 모자는 단위 벡터에만 씀. 아래 두 예외 | 1장 |
| 예외 1: 1차원의 위치와 운동량 | 고유값 \(x\), \(p\)나 경로 \(x(t)\)와 한 식에 함께 나올 때만 \(\hat x\), \(\hat p\) | 사쿠라이는 연산자를 \(x\), 고유값을 \(x'\)로 씀 | 2장 |
| 예외 2: 장 연산자 | \(\hat\psi(\mathbf r)\), \(\hat\psi^\dagger(\mathbf r)\). 파동함수 \(\psi(\mathbf r)\)와 구별 | | 16장 |
| 3차원의 위치와 운동량 | 연산자 \(\mathbf r = (x_1, x_2, x_3)\), \(\mathbf p\). 모자 없음. 고유값도 같은 글자이고 문맥으로 구별 | \(\hat{\mathbf x}\)는 대학원 수리 3장에서 \(x\) 방향 단위 벡터 | 2장 |
| 교환자, 반교환자 | \([A, B] = AB - BA\), \(\{A, B\} = AB + BA\) | | 1장 |
| 기댓값, 불확정도 | \(\langle A\rangle\), \(\Delta A = \sqrt{\langle A^2\rangle - \langle A\rangle^2}\) | 에너지 간격 \(\Delta E = E_1 - E_0\)와 구별 | 1장 |
| 사영, 확률 | 고유값 \(a\)의 고유 공간으로의 사영은 \(P_a\)(첨자가 고유값). 측정 확률은 \(\Pr(a) = \langle\psi\vert P_a\vert\psi\rangle\), 전이 확률은 \(P_{i\to f}(t)\) | | 1장, 12장 |
| 스핀 ½ | \(\mathbf S = \tfrac\hbar2\boldsymbol\sigma\). \(S_z\)의 고유 상태는 \(\lvert\pm\rangle\), 방향 \(\hat{\mathbf n}\)이면 \(\lvert{\pm}\hat{\mathbf n}\rangle\). \(\lvert{+}\hat{\mathbf n}\rangle = \cos\tfrac\theta2\lvert+\rangle + e^{i\phi}\sin\tfrac\theta2\lvert-\rangle\) | 학부 8·9장과 같음 | 1장 |
| 밀도 연산자 | \(\rho\). 순수 상태면 \(\rho = \lvert\psi\rangle\langle\psi\rvert\). 블로흐 벡터 \(\rho = \tfrac12(\mathbf 1 + \mathbf a\cdot\boldsymbol\sigma)\). 부분 대각합 \(\rho_A = \operatorname{tr}_B\rho\) | | 1장 |
| 엔트로피 | \(S(\rho) = -\operatorname{tr}\rho\ln\rho\). 볼츠만 상수를 곱하지 않은 무차원 양 | 작용 \(S\)와 한 장에 나오면(18장) \(S_{\mathrm{vN}}\) | 1장 |
| 위치 켓 | \(\langle x\vert x'\rangle = \delta(x - x')\), \(\int dx\,\lvert x\rangle\langle x\rvert = 1\), \(\psi(x) = \langle x\vert\psi\rangle\) | | 2장 |
| **운동량 켓** | 파수로 이름 붙임: \(\langle x\vert k\rangle = e^{ikx}\), \(\langle k\vert k'\rangle = 2\pi\delta(k - k')\), \(\displaystyle\int\frac{dk}{2\pi}\lvert k\rangle\langle k\rvert = 1\), 운동량은 \(p = \hbar k\). 3차원은 \(e^{i\mathbf k\cdot\mathbf r}\), \((2\pi)^3\delta^3\), \(\int d^3k/(2\pi)^3\). \(p\)로 이름 붙일 때는 \(\lvert p\rangle \equiv \lvert k = p/\hbar\rangle\), 측도 \(dp/(2\pi\hbar)\) | **사쿠라이는 \(\langle x\vert p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}\), \(\langle p\vert p'\rangle = \delta(p - p')\).** 이 책은 대학원 수리 12장, 학부 15장, `qft`와 맞춤. 산란 진폭의 인수가 달라짐(5-5절) | 2장 |
| 병진 | \(T(a) = e^{-i\hat pa/\hbar}\), \(T(a)\lvert x\rangle = \lvert x + a\rangle\), \((T(a)\psi)(x) = \psi(x - a)\) | 능동 변환 | 2장 |
| 질량과 자기 양자수 | 5~10장과 12장에서 \(m\)은 자기 양자수. 그 장들에서 질량은 \(m_e\)(전자), \(M\)(일반), 환산 질량은 \(m_r\). 그 밖의 장에서 질량은 \(m\) | 자기 모멘트 \(\boldsymbol\mu\), \(\mu_B\)와 겹치지 않게 환산 질량에 \(\mu\)를 쓰지 않음 | 5장 |
| 시간 전개 | \(U(t, t_0)\), 시간에 기대지 않는 \(H\)면 \(U(t) = e^{-iHt/\hbar}\). 하이젠베르크 묘사는 \(A_H(t) = U^\dagger AU\), 상호작용 묘사는 \(A_I(t)\), \(U_I(t, t_0)\). 시간 순서는 \(\mathcal T\) | | 3장 |
| 사다리 연산자 | \(a = \sqrt{\dfrac{m\omega}{2\hbar}}\Big(\hat x + \dfrac{i\hat p}{m\omega}\Big)\), \([a, a^\dagger] = 1\), \(N = a^\dagger a\), \(a\lvert n\rangle = \sqrt n\lvert n - 1\rangle\) | | 3장 |
| 결맞음 상태 | \(a\lvert\alpha\rangle = \alpha\lvert\alpha\rangle\), \(\lvert\alpha\rangle = e^{-\lvert\alpha\rvert^2/2}\sum_n\dfrac{\alpha^n}{\sqrt{n!}}\lvert n\rangle\) (크기 1) | 대학원 수리 20장의 페르미온 결맞음 상태는 규격화하지 않은 꼴 | 3장 |
| 전파 인자 | \(K(x, t; x', t') = \langle x\vert U(t, t')\vert x'\rangle\). 유클리드는 \(K_E(x, x'; \tau) = \langle x\vert e^{-H\tau/\hbar}\vert x'\rangle\) | 대학원 수리 21장의 열핵 \(K(s; x, y)\)와 같은 종류. 인수의 순서가 다름 | 3장, 18장 |
| 경로적분 | \(K = \displaystyle\int\mathcal Dx\;e^{iS[x]/\hbar}\), \(\mathcal Dx = \lim_{N\to\infty}\Big(\dfrac{m}{2\pi i\hbar\varepsilon}\Big)^{N/2}\prod_{j=1}^{N-1}dx_j\), \(\varepsilon = T/N\). 유클리드는 \(i\hbar \to \hbar\) | 여기서만 \(\varepsilon\)이 시간 간격. 총 시간은 \(T\) | 4장 |
| 섭동 | \(H = H_0 + V\). 차수를 셀 때만 \(V \to \varepsilon V\)로 쓰고 끝에 \(\varepsilon = 1\). 섭동 없는 것은 \(E_n^{(0)}\), \(\lvert n^{(0)}\rangle\), \(k\)차 보정은 \(E_n^{(k)}\) | 차수 세기에 \(\lambda\)를 쓰지 않음(\(\lambda\)는 6부의 결합 상수) | 10장 |
| 비조화 진동자 | \(H = \dfrac{p^2}{2m} + \dfrac12m\omega^2x^2 + g\,x^4\). 진동자 단위에서 \(H = \tfrac12p^2 + \tfrac12x^2 + gx^4\). **\(\lambda/4!\) 규격화는 \(\lambda = 24g\)** | 대학원 수리 14장의 `callout`, 19장의 예제와 같음 | 10장 |
| 전이 | \(\omega_{fi} = (E_f - E_i)/\hbar\), 전이율은 \(w_{i\to f}\), 수명 \(\tau\), 폭 \(\Gamma = \hbar/\tau\) | \(\Gamma\)는 6부에서 유효 작용 | 12장 |

### 5-4. 각운동량과 대칭

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 각운동량 | \([J_i, J_j] = i\hbar\varepsilon_{ijk}J_k\), \(\mathbf J^2\lvert j, m\rangle = \hbar^2j(j+1)\lvert j, m\rangle\), \(J_\pm\lvert j, m\rangle = \hbar\sqrt{j(j+1) - m(m \pm 1)}\,\lvert j, m \pm 1\rangle\) | 대학원 수리 3장은 \(\hbar = 1\). 이 책은 \(\hbar\)를 되살림 | 5장 |
| 회전 연산자 | \(U(R) = e^{-i\theta\hat{\mathbf n}\cdot\mathbf J/\hbar}\). **능동 회전**: \(U(R)\lvert\mathbf r\rangle = \lvert R\mathbf r\rangle\), \((U(R)\psi)(\mathbf r) = \psi(R^{-1}\mathbf r)\), \(U^\dagger\mathbf VU = R\mathbf V\) (벡터 연산자) | 수동 관례(좌표축을 돌림)의 교재는 각의 부호가 반대 | 5장 |
| 오일러 각 | \(R(\alpha, \beta, \gamma) = R_z(\alpha)R_y(\beta)R_z(\gamma)\). 고정된 축에 대해 \(\gamma\)를 먼저 돌림. \(0 \le \alpha &lt; 2\pi\), \(0 \le \beta \le \pi\), \(0 \le \gamma &lt; 4\pi\)(\(SU(2)\)) | 사쿠라이와 같음(zyz). zxz를 쓰는 고전역학 교재가 있음 | 5장 |
| 회전 행렬 | \(D^j_{m'm}(R) = \langle j, m'\vert U(R)\vert j, m\rangle\), \(U(R)\lvert j, m\rangle = \sum_{m'}\lvert j, m'\rangle D^j_{m'm}(R)\). \(D^j_{m'm}(\alpha, \beta, \gamma) = e^{-i(m'\alpha + m\gamma)}d^j_{m'm}(\beta)\), \(d^j_{m'm}(\beta) = \langle j, m'\vert e^{-i\beta J_y/\hbar}\vert j, m\rangle\) (실수) | 대학원 수리 3장의 \(D^{(k)}\)와 같은 것. 윗첨자의 괄호는 뺌 | 5장 |
| 작은 \(d\) 행렬 | \(d^{1/2} = \begin{pmatrix}\cos\frac\beta2 & -\sin\frac\beta2\\ \sin\frac\beta2 & \cos\frac\beta2\end{pmatrix}\). \(d^1_{11} = \tfrac12(1 + \cos\beta)\), \(d^1_{01} = \tfrac{1}{\sqrt2}\sin\beta\), \(d^1_{10} = -\tfrac{1}{\sqrt2}\sin\beta\), \(d^1_{-1,1} = \tfrac12(1 - \cos\beta)\), \(d^1_{00} = \cos\beta\). 행과 열은 \(m = j, j-1, \ldots\) 순서. \(d^j_{m'm}(\pi) = (-1)^{j-m}\delta_{m', -m}\) | 기획 때 행렬 지수로 확인 | 5장 |
| 구면 조화 함수와 \(D\) | \(Y_l^m(\theta, \phi) = \sqrt{\dfrac{2l+1}{4\pi}}\,\big[D^l_{m0}(\phi, \theta, 0)\big]^*\). 회전: \(Y_l^m(R^{-1}\hat{\mathbf n}) = \sum_{m'}Y_l^{m'}(\hat{\mathbf n})\,D^l_{m'm}(R)\) | 기획 때 \(l = 2\)에서 수치로 확인 | 5장 |
| 3j 기호 | \(\begin{pmatrix}j_1 & j_2 & j_3\\ m_1 & m_2 & m_3\end{pmatrix} = \dfrac{(-1)^{j_1 - j_2 - m_3}}{\sqrt{2j_3 + 1}}\langle j_1m_1; j_2m_2\vert j_3, -m_3\rangle\) | 표준 정의 | 6장 |
| 텐서 연산자 | \(U(R)\,T^{(k)}_q\,U(R)^{-1} = \sum_{q'}T^{(k)}_{q'}D^k_{q'q}(R)\). \([J_z, T^{(k)}_q] = \hbar q\,T^{(k)}_q\), \([J_\pm, T^{(k)}_q] = \hbar\sqrt{k(k+1) - q(q \pm 1)}\,T^{(k)}_{q \pm 1}\). 벡터의 구면 성분은 \(V_{\pm1} = \mp(V_x \pm iV_y)/\sqrt2\), \(V_0 = V_z\) | 대학원 수리 3장과 같음 | 6장 |
| 위그너-에카르트 | \(\langle\alpha'j'm'\vert T^{(k)}_q\vert\alpha jm\rangle = \langle j\,m; k\,q\vert j'm'\rangle\,\langle\alpha'j'\Vert T^{(k)}\Vert\alpha j\rangle\). **\(1/\sqrt{2j+1}\) 같은 인수를 떼지 않음.** \(\langle j\Vert\mathbf J\Vert j\rangle = \hbar\sqrt{j(j+1)}\) | **사쿠라이의 환산 행렬 원소는 이 책의 것에 \(\sqrt{2j+1}\)을 곱한 것**(\(j\)는 처음 상태). 3j로 쓰는 교재는 또 다름. 6장에서 표로 비교 | 6장 |
| 패리티 | \(\Pi\). \(\Pi\lvert\mathbf r\rangle = \lvert-\mathbf r\rangle\), \(\Pi^2 = 1\), \(\Pi\,\mathbf r\,\Pi^{-1} = -\mathbf r\), \(\Pi\,\mathbf p\,\Pi^{-1} = -\mathbf p\), \(\Pi\,\mathbf J\,\Pi^{-1} = \mathbf J\). \(\Pi\lvert l, m\rangle = (-1)^l\lvert l, m\rangle\) | 사쿠라이는 \(\pi\). 9장의 운동 운동량은 소문자 굵은 \(\boldsymbol\pi\) | 7장 |
| 격자 병진 | 격자 상수 \(a\), 블로흐 함수 \(\psi_{nK}(x) = e^{iKx}u_{nK}(x)\), 결정 운동량 \(\hbar K\), \(-\pi/a &lt; K \le \pi/a\) | 자유 파수 \(k\)와 구별하려고 대문자 \(K\) | 7장 |
| 시간 반전 | \(\Theta\)(반유니타리). \(\Theta = e^{-i\pi S_y/\hbar}\,\mathcal K\), \(\mathcal K\)는 위치 표현과 \(S_z\) 표준 기저에서의 복소켤레. 스핀이 없으면 \((\Theta\psi)(\mathbf r) = \psi^*(\mathbf r)\), 스핀 ½이면 \(\Theta = -i\sigma_y\mathcal K\). \(\Theta\,\mathbf r\,\Theta^{-1} = \mathbf r\), \(\Theta\,\mathbf p\,\Theta^{-1} = -\mathbf p\), \(\Theta\,\mathbf J\,\Theta^{-1} = -\mathbf J\). \(\Theta\lvert l, m\rangle = (-1)^m\lvert l, -m\rangle\), \(\Theta\lvert s, m\rangle = (-1)^{s-m}\lvert s, -m\rangle\), \(\Theta^2 = (-1)^{2s}\)(전자 \(N\)개면 \((-1)^N\)) | **사쿠라이는 \(\Theta\lvert j, m\rangle = i^{2m}\lvert j, -m\rangle\).** 전체 위상만 다르고 \(\Theta^2\)과 물리는 같음. 기획 때 \(e^{-i\pi J_y}\)의 행렬로 확인 | 7장 |
| 룽게-렌츠 벡터 | \(V = -\kappa/r\)(\(\kappa = e^2/4\pi\varepsilon_0\))에서 \(\mathbf A = \dfrac{1}{2m_e}(\mathbf p\times\mathbf L - \mathbf L\times\mathbf p) - \kappa\,\dfrac{\mathbf r}{r}\). 속박 상태에서 눈금을 바꾼 것은 \(\mathbf K = \sqrt{-m_e/2E}\,\mathbf A\) | 부호가 반대인 정의가 있음. 벡터 퍼텐셜 \(\mathbf A\)는 8장에 나오지 않음. \(\mathbf K\)는 대학원 수리 5장의 부스트와 일부러 같은 글자(대수의 부호만 다름) | 8장 |
| 최소 결합 | 운동 운동량 \(\boldsymbol\pi = \mathbf p - q\mathbf A\), \([\pi_i, \pi_j] = i\hbar q\,\varepsilon_{ijk}B_k\). 게이지 변환 \(\mathbf A \to \mathbf A + \nabla\chi\), \(\phi \to \phi - \partial_t\chi\), \(\psi \to e^{iq\chi/\hbar}\psi\) | 대학원 수리 9장의 \(U = e^{i\alpha}\), \(A \to A + \mathrm d\alpha\)에서 \(\alpha = q\chi/\hbar\) | 9장 |
| 자기장 속 전자 | 사이클로트론 진동수 \(\omega_c = eB/m_e\), 자기 길이 \(l_B = \sqrt{\hbar/eB}\), 플럭스 양자 \(\Phi_0 = h/e\). 스핀 자기 모멘트 \(\boldsymbol\mu = -g_s\mu_B\mathbf S/\hbar\), \(\mu_B = e\hbar/2m_e\), \(H = -\boldsymbol\mu\cdot\mathbf B\) | 초전도의 \(h/2e\)와 구별 | 9장 |
| 베리 위상 | \(\gamma = \oint\mathbf A_{\mathrm B}\cdot d\mathbf R\), \(\mathbf A_{\mathrm B} = i\langle n\vert\nabla_{\mathbf R}n\rangle\). 스핀의 \(m\) 상태는 \(\gamma = -m\Omega\) | 대학원 수리 9장과 같음. 벡터 퍼텐셜과 한 장에 나오므로 첨자 B | 9장 |

### 5-5. 산란

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 점근 꼴 | \(\psi_{\mathbf k}^+(\mathbf r) \sim e^{i\mathbf k\cdot\mathbf r} + f(\mathbf k', \mathbf k)\,\dfrac{e^{ikr}}{r}\) (\(r \to \infty\)), \(\dfrac{d\sigma}{d\Omega} = \lvert f\rvert^2\) | | 13장 |
| 리프만-슈윙거 | \(\lvert\psi_{\mathbf k}^\pm\rangle = \lvert\mathbf k\rangle + G_0(E \pm i0)\,V\lvert\psi_{\mathbf k}^\pm\rangle\), \(E = \hbar^2k^2/2m\). 나가는 그린 함수 \(\langle\mathbf r\vert G_0(E + i0)\vert\mathbf r'\rangle = -\dfrac{m}{2\pi\hbar^2}\dfrac{e^{ik\lvert\mathbf r - \mathbf r'\rvert}}{\lvert\mathbf r - \mathbf r'\rvert}\) | 대학원 수리 13장의 식에 \(\lvert\phi\rangle = \lvert\mathbf k\rangle\)를 넣은 것 | 13장 |
| **산란 진폭** | \(f(\mathbf k', \mathbf k) = -\dfrac{m}{2\pi\hbar^2}\langle\mathbf k'\vert V\vert\psi_{\mathbf k}^+\rangle = -\dfrac{m}{2\pi\hbar^2}\langle\mathbf k'\vert T(E + i0)\vert\mathbf k\rangle\) | **사쿠라이는 켓의 규격화가 달라 \(-\dfrac{1}{4\pi}\dfrac{2m}{\hbar^2}(2\pi)^3\langle\mathbf k'\vert V\vert\psi^+\rangle\).** 같은 양임 | 13장 |
| 보른 근사 | 운동량 전달 \(\mathbf q = \mathbf k' - \mathbf k\), \(q = 2k\sin(\theta/2)\). \(f^{(1)} = -\dfrac{m}{2\pi\hbar^2}\tilde V(\mathbf q)\), 중심 퍼텐셜이면 \(-\dfrac{2m}{\hbar^2q}\displaystyle\int_0^\infty rV(r)\sin qr\,dr\) | | 13장 |
| \(S\) 연산자 | \(\langle\mathbf k'\vert S\vert\mathbf k\rangle = (2\pi)^3\delta^3(\mathbf k' - \mathbf k) - 2\pi i\,\delta(E_{k'} - E_k)\,\langle\mathbf k'\vert T(E_k + i0)\vert\mathbf k\rangle\). 줄여서 \(S = 1 - 2\pi i\,\delta(E - H_0)\,T\) | `qft`는 \(S = 1 + i\mathcal T\)로 부호와 인수가 다른 \(\mathcal T\)를 씀. 13장에서 `data-later="qft"`로 밝힘 | 13장 |
| 광학 정리 | \(\sigma_{\mathrm{tot}} = \dfrac{4\pi}{k}\operatorname{Im}f(\mathbf k, \mathbf k)\) | | 13장 |
| 부분파 | \(f(\theta) = \sum_l(2l+1)\,f_l(k)\,P_l(\cos\theta)\), \(f_l = \dfrac{S_l - 1}{2ik} = \dfrac{e^{i\delta_l}\sin\delta_l}{k}\), \(S_l = e^{2i\delta_l}\). 지름 함수 \(u_l(r) \sim \sin\big(kr - \tfrac{l\pi}{2} + \delta_l\big)\) (\(r \to \infty\)). \(\sigma = \dfrac{4\pi}{k^2}\sum_l(2l+1)\sin^2\delta_l\) | 끌어당기는 퍼텐셜이면 \(\delta_l > 0\) | 14장 |
| 산란 길이 | \(k\cot\delta_0 = -\dfrac{1}{a_s} + \dfrac12r_ek^2 + \cdots\) (\(k \to 0\)). 단단한 구면 \(a_s = +\)반지름. 얕은 끌어당김은 \(a_s &lt; 0\), 얕은 속박 상태가 있으면 \(a_s > 0\)이고 \(\kappa \approx 1/a_s\) | 부호가 반대인 관례(핵물리의 일부)가 있음. 보어 반지름 \(a_0\), 우물의 반지름 \(a\)와 구별하려고 첨자 \(s\) | 14장 |
| 요스트 함수 | \(\mathcal F_l(k)\). \(S_l(k) = \mathcal F_l(-k)/\mathcal F_l(k)\). 속박 상태는 위쪽 반평면의 영점 \(k = i\kappa\) | \(k\)의 부호를 반대로 정의하는 교재가 있음. 쿨롱 파동함수 \(F_l\)(대학원 수리 17장)과 구별하려고 흘림 글씨 | 14장 |
| 공명 | \(k\) 평면 아래쪽(둘째 시트)의 극 \(E = E_r - i\Gamma/2\). 브라이트-위그너 \(\sigma_l \approx \dfrac{4\pi(2l+1)}{k^2}\dfrac{(\Gamma/2)^2}{(E - E_r)^2 + (\Gamma/2)^2}\) | | 14장 |

### 5-6. 여러 입자와 상대론

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 순열과 사영 | 교환 \(P_{12}\), 순열 \(P_\sigma\), 대칭화 \(\mathcal S = \tfrac{1}{N!}\sum_\sigma P_\sigma\), 반대칭화 \(\mathcal A = \tfrac{1}{N!}\sum_\sigma\operatorname{sgn}(\sigma)P_\sigma\) | 대학원 수리 1·2장과 같음 | 15장 |
| 직접·교환 적분 | \(J\), \(K\). \(1s2s\)에서 \(E = E_0 + J \pm K\) (단일항이 \(+\)) | \(J\)는 각운동량, 원천과도 겹침. 15장 안에서만 | 15장 |
| 페르미 기체 | \(k_F = (3\pi^2n)^{1/3}\), \(E_F = \hbar^2k_F^2/2m_e\) (스핀 ½, 밀도 \(n\)) | | 15장 |
| 생성·소멸 연산자 | 보손 \([a_i, a_j^\dagger] = \delta_{ij}\), 페르미온 \(\{a_i, a_j^\dagger\} = \delta_{ij}\), \(\{a_i, a_j\} = 0\). 페르미온의 부호: 모드에 순서를 정하고 \(a_i^\dagger\lvert\ldots n_i\ldots\rangle = (-1)^{\sum_{j&lt;i}n_j}(1 - n_i)\lvert\ldots n_i{+}1\ldots\rangle\). 슬레이터 상태는 \(a_{i_1}^\dagger a_{i_2}^\dagger\cdots\lvert0\rangle\) (\(i_1 &lt; i_2 &lt; \cdots\)) | 순서를 거꾸로 정하는 교재가 있음. 16장이 모드 둘의 4×4 행렬로 확인 | 16장 |
| 장 연산자 | \(\hat\psi(\mathbf r) = \sum_i\phi_i(\mathbf r)\,a_i\), \([\hat\psi(\mathbf r), \hat\psi^\dagger(\mathbf r')]_\mp = \delta^3(\mathbf r - \mathbf r')\). 부피 \(V\)의 주기 상자에서는 \(a_{\mathbf k}\), \(\delta_{\mathbf k\mathbf k'}\)이고 \(\sum_{\mathbf k} \to V\int d^3k/(2\pi)^3\) | | 16장 |
| 한·두 입자 연산자 | \(\sum_{ij}\langle i\vert h\vert j\rangle a_i^\dagger a_j\), \(\tfrac12\sum_{ijkl}\langle ij\vert v\vert kl\rangle\,a_i^\dagger a_j^\dagger a_la_k\) (**\(a_la_k\)의 순서**), \(\langle ij\vert v\vert kl\rangle = \int\!\!\int\phi_i^*(1)\phi_j^*(2)\,v\,\phi_k(1)\phi_l(2)\) | 화학의 \((ik\vert jl)\) 표기와 지수 순서가 다름 | 16장 |
| 허버드 모형 | \(H = -t\sum_{\langle ij\rangle\sigma}(a_{i\sigma}^\dagger a_{j\sigma} + \text{h.c.}) + U\sum_in_{i\uparrow}n_{i\downarrow}\) | \(t\), \(U\)는 16장 안에서만 이 뜻 | 16장 |
| 디랙 방정식 | \((-i\gamma^\mu\partial_\mu + m)\psi = 0\) (\(\hbar = c = 1\)), 해밀토니안 꼴 \(i\partial_t\psi = (\boldsymbol\alpha\cdot\mathbf p + \beta m)\psi\), \(\alpha^i = \gamma^0\gamma^i\), \(\beta = \gamma^0\). 디랙(표준) 표현: \(\beta = \operatorname{diag}(\mathbf 1, -\mathbf 1)\), \(\alpha^i = \begin{pmatrix}0 & \sigma_i\\ \sigma_i & 0\end{pmatrix}\). 전류 \(j^\mu = \bar\psi\gamma^\mu\psi\), 밀도 \(\psi^\dagger\psi\) | 대학원 수리 5장의 바일 표현을 유니타리 변환한 것. \(\{\gamma^\mu, \gamma^\nu\} = -2\eta^{\mu\nu}\)이지만 \(\alpha^i\), \(\beta\)의 행렬은 \((+,-,-,-)\) 교재와 같음. 17장이 4×4 행렬로 확인 | 17장 |
| 클라인-고든 | \((-\partial^2 + m^2)\phi = 0\), \(\partial^2 = -\partial_t^2 + \nabla^2\) | \((+,-,-,-)\) 교재는 \((\partial^2 + m^2)\phi = 0\) | 17장 |

### 5-7. 유클리드 경로적분과 유효 작용 (6부)

6부는 대학원 수리 5-7절(18·19·21장)의 표기를 **글자 그대로** 씁니다. \(d = 1\)이라 달라지는 것만 적습니다.

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 허수 시간 | \(t = -i\tau\). \(e^{iS/\hbar} \to e^{-S_E/\hbar}\), \(S_E[x] = \displaystyle\int d\tau\Big[\tfrac12m\dot x^2 + V(x)\Big]\). 18장 1절에서만 첨자 \(E\)를 쓰고, 그 뒤 6부 끝까지 **\(S\)는 유클리드 작용** | 4장의 \(S\)는 실시간 작용 | 18장 |
| 온도 | \(\beta = 1/k_BT\). 유클리드 시간의 길이는 \(\beta\hbar\)(6부 단위에서 \(\beta\)). 온도는 늘 \(k_BT\)로 붙여 쓰고(맨 \(T\)는 전체 시간), 되도록 \(\beta\)로 씀(18장 검토, 2026-12-25) | 대학원 수리 19장이 구간의 길이로 쓴 \(T\)가 여기서는 \(\beta\). 4장의 총 시간 \(T\)와 구별 | 18장 |
| 분배 함수 | \(Z(\beta) = \operatorname{Tr}e^{-\beta H} = \displaystyle\int_{x(0) = x(\beta)}\mathcal Dx\;e^{-S[x]}\). 자유 에너지 \(F = -\beta^{-1}\ln Z\). 바닥 에너지 \(E_0 = -\lim_{\beta\to\infty}\beta^{-1}\ln Z\) | | 18장 |
| 마쓰바라 진동수 | 보손(주기) \(\omega_n = 2\pi n/\beta\). 페르미온(반주기) \((2n+1)\pi/\beta\)는 대학원 수리 20장 | | 18장 |
| 전달 행렬 | 시간 간격 \(a\), \(\mathsf T = e^{-aV/2}\,e^{-a\hat p^2/2}\,e^{-aV/2}\), \(Z = \operatorname{Tr}\mathsf T^N\), \(\beta = Na\) | 투과 계수 \(T\), 온도 \(T\)와 구별하려고 곧은 글씨 | 18장 |
| 순간자 | 이중 우물 \(V = \tfrac12(x^2 - 1)^2\)(대학원 수리 16장과 같음): \(\omega = 2\), \(x_c(\tau) = \tanh(\tau - \tau_0)\), \(S_0 = \tfrac43\). 갈라짐 \(\Delta E = E_1 - E_0\) | | 18장 |
| **장 변수** | 19장부터 경로를 장으로 읽음: 적분 변수 \(\varphi(\tau) \equiv x(\tau)\) (`\varphi`), 그 기댓값 \(\phi(\tau) = \langle\varphi(\tau)\rangle_J\) (`\phi`). 고전 퍼텐셜은 \(U(\varphi) \equiv V(x)\), 유효 퍼텐셜은 \(V_{\mathrm{eff}}(\phi)\) | 가목차의 \(\Gamma[x]\)가 \(\Gamma[\phi]\). 18장까지는 \(x(\tau)\), \(V(x)\) | 19장 |
| 줄임 | \(\int_\tau \equiv \int d\tau\), \(\int_p \equiv \int\dfrac{dp}{2\pi}\) (\(p\)는 유클리드 진동수), \(J\cdot\varphi \equiv \int_\tau J\varphi\) | 대학원 수리의 \(\int_x\)에서 \(d = 1\), \(x \to \tau\) | 19장 |
| 생성 범함수 | \(Z[J] = \displaystyle\int\mathcal D\varphi\;e^{-S[\varphi] + J\cdot\varphi}\), \(W[J] = \ln Z[J]\), \(\Gamma[\phi] = \sup_J\big(J\cdot\phi - W[J]\big)\), \(\delta\Gamma/\delta\phi = J\). 상수 \(J\)에서 \(W = -\beta E_0(J)\) (\(\beta \to \infty\)), \(E_0(J)\)는 \(H - Jx\)의 바닥 에너지 | 대학원 수리 18장과 같음. \(W\)의 부호가 반대인 교재가 있음 | 19장 |
| 전파 함수 | \(G(\tau) = \langle\varphi(\tau)\varphi(0)\rangle_{\text{연결}}\), \(G(p) = \int_\tau e^{ip\tau}G(\tau)\). 조화 진동자: \(G(\tau) = \dfrac{e^{-\omega\lvert\tau\rvert}}{2\omega}\), \(G(p) = \dfrac{1}{p^2 + \omega^2}\). \(\Gamma^{(2)}(p) = 1/G(p)\) | | 19장 |
| 유효 퍼텐셜 | 상수 \(\phi\)에서 \(\Gamma[\phi] = \beta\,V_{\mathrm{eff}}(\phi)\). 1루프 \(V_{\mathrm{eff}} = U + \tfrac12\sqrt{U''}\) | 대학원 수리 19장 | 19장 |
| 조절 항과 \(\Gamma_k\) | \(\Delta S_k = \tfrac12\int_pR_k(p^2)\lvert\tilde\varphi(p)\rvert^2\), \(\Gamma_k[\phi] = \sup_J(J\cdot\phi - W_k[J]) - \tfrac12\phi\cdot R_k\cdot\phi\). 리팀: \(R_k(p^2) = (k^2 - p^2)\,\Theta(k^2 - p^2)\). 캘런-시만직: \(R_k = k^2\) | 대학원 수리 18·21장과 같음 | 20장 |
| 흐름 방정식 | \(\partial_k\Gamma_k = \tfrac12\operatorname{Tr}\big[(\Gamma_k^{(2)} + R_k)^{-1}\partial_kR_k\big]\). 흐름 시간 \(t = \ln(k/\Lambda)\), \(\partial_t = k\partial_k\). **20장에서 \(t\)는 흐름 시간이고 시간은 \(\tau\)뿐** | 0+1차원은 손 계산이 \(\partial_k\)로 더 간단해 두 꼴을 함께 씀 | 20장 |
| LPA | \(\Gamma_k[\phi] = \int_\tau\big[\tfrac12\dot\phi^2 + U_k(\phi)\big]\). 다항식 자르기: \(U_k = E_k + \tfrac12\omega_k^2\phi^2 + \tfrac{\lambda_k}{24}\phi^4 + \cdots\), \(\lambda_\Lambda = 24g\) | Gies(arXiv:hep-ph/0611146) 2.3절의 \(V_k(x)\), \(E_{0,k}\) | 20장 |

- 같은 글자가 여러 뜻으로 쓰입니다. 한 장에 두 뜻이 함께 나오면 뜻이 바뀌는 자리에서 밝힙니다.

| 글자 | 뜻 | 구별하는 법 |
|---|---|---|
| \(\Gamma\) | 폭(12·14장), 유효 작용(19·20장), 감마 함수 | 유효 작용에는 인수 \([\phi]\)나 첨자 \(k\) |
| \(T\) | 총 시간(4장), 운동 에너지, 투과 계수, \(T\) 연산자(13장), 온도(18장 2절) | 5-7절의 약속. \(T\) 연산자에는 인수 \((z)\) |
| \(S\) | 작용, 스핀 \(\mathbf S\), \(S\) 연산자·\(S_l\)(13·14장), 엔트로피 | 스핀은 굵게, 엔트로피는 \(S(\rho)\)나 \(S_{\mathrm{vN}}\) |
| \(K\) | 전파 인자 \(K(x, t; x', t')\), 결정 운동량, 교환 적분, 눈금 바꾼 룽게-렌츠 벡터 \(\mathbf K\) | 장마다 하나의 뜻만 |
| \(g\) | 비조화 결합 상수, 란데 인자 \(g_j\), 델타 퍼텐셜의 세기 | 란데 인자에는 항상 첨자 |
| \(a\) | 소멸 연산자, 격자 상수·시간 간격, 우물의 반지름 | 산란 길이는 \(a_s\), 보어 반지름은 \(a_0\) |
| \(\phi\) | 방위각, 스칼라 퍼텐셜(9장), 고전장(19·20장), 궤도 함수 \(\phi_i\) | 19·20장에서 \(\phi\)는 고전장뿐 |
| \(k\) | 파수(1~17장), **RG 척도**(20장), 텐서의 차수 \(k\) | 20장에서 유클리드 진동수는 \(p\) |
| \(\mathbf A\) | 벡터 퍼텐셜(9·12·17장), 룽게-렌츠 벡터(8장) | 장이 다름 |

### 5-8. KaTeX에서 쓰는 법

- 이 사이트의 KaTeX(0.16.9)에는 매크로를 따로 정의하지 않았습니다. `physics` 패키지의 명령(`\bra`, `\ket`, `\dv`, `\pdv`, `\abs`)은 **쓰지 않습니다.**
- 디랙 표기는 `\langle u|v\rangle`, `|\psi\rangle`처럼 직접 씁니다. **표 안에서는** 세로줄이 표를 깨므로 `\vert`, `\lvert`, `\rvert`를 씁니다. 환산 행렬 원소는 `\langle j'\Vert T^{(k)}\Vert j\rangle`.
- 자주 쓰는 것: 3j 기호 `\begin{pmatrix} j_1 & j_2 & j_3 \\ m_1 & m_2 & m_3 \end{pmatrix}`, 6j 기호 `\begin{Bmatrix} … \end{Bmatrix}`, 시간 순서 `\mathcal T`, 복소켤레 연산자 `\mathcal K`, 요스트 함수 `\mathcal F_l`, 전달 행렬 `\mathsf T`, 경로적분 측도 `\mathcal Dx`, 확률 `\Pr`, 대각합 `\operatorname{tr}`·`\operatorname{Tr}`, 부호 `\operatorname{sgn}`.
- **KaTeX에 없는 것**: `\slashed`(\(\gamma^\mu p_\mu\)로 풀어 씁니다), `\bm`(`\boldsymbol`을 씁니다), `\cancel` 계열.
- 수식은 HTML이 먼저 읽은 뒤 KaTeX가 읽습니다. 수식 안의 `<`는 `&lt;`로 씁니다(예: `0 &lt; r`, `\sum_{j&lt;i}`). `aligned`의 `&`는 `&= `처럼 기호를 바로 뒤에 둡니다.
- 인라인 분수의 분모에 곱이 있으면 괄호로 묶습니다: `e^2/(4\pi\varepsilon_0r)`, `1/(\sqrt2\,\pi)`.

### 5-9. 용어

- 용어는 한국물리학회 물리학 용어집을 기준으로 합니다. 처음 나올 때 영어를 함께 적습니다: `<span class="term">산란 길이</span> <span class="en">(scattering length)</span>`.
- 사람 이름은 외래어 표기법을 따르고, 두 사람의 이름을 이을 때는 하이픈을 씁니다(리프만-슈윙거, 브라이트-위그너). 한 사람의 이름은 붙여 씁니다.
- **앞 책의 용어를 그대로 잇습니다.** 특히: **고유값**(고윳값이 아님), 대각합(trace는 언제나), 자기수반, 범함수, 축퇴, 준위 갈라짐, 지수(index)와 지표(character), 병진(translation), 반사(reflection), 사영(projection), 순열, 전환점, 터널링, 분해능, 둘째 시트, 가상 상태, 상태 밀도, 전파 인자·전파 함수, 꼭짓점 함수, 고리 전개, 원천, 유효 퍼텐셜, 순간자, 집단 좌표, 영모드, 조절 함수, 평균 유효 작용, 흐름 시간, 이상(anomaly), 정규화(regularization)와 규격화(normalization), 결맞음 상태, 마쓰바라 진동수, 띠(band), 단열 정리, 베리 위상, 디랙 켤레, 카이랄성.
- '급수' 합성어: 앞말이 보통 명사면 붙이고(섭동급수, 점근급수), 사람 이름이면 띄웁니다(다이슨 급수, 보른 급수).
- 군에는 "아벨/비아벨", 연산자의 교환에는 "가환/비가환"을 씁니다. 군 이름 뒤 조사는 영어식 읽기에 맞춥니다(\(SO(3)\)는·를·로·가·와).
- 이 책이 새로 더하는 용어입니다. 여러 에이전트가 같은 말을 다르게 쓰지 않도록 아래로 통일합니다.

| 영어 | 이 책의 용어 | 영어 | 이 책의 용어 |
|---|---|---|---|
| observable | 관측 가능량 | measurement postulate | 측정 공준 |
| pure / mixed state | 순수 / 혼합 상태 | density operator (matrix) | 밀도 연산자 (행렬) |
| expectation value | 기댓값 | uncertainty relation | 불확정성 관계 |
| compatible observables | 양립 가능한 관측 가능량 | complete set of commuting observables | 완전한 가환 관측량 집합 |
| entanglement | 얽힘 | reduced density operator | 환산 밀도 연산자 |
| partial trace | 부분 대각합 | Schmidt decomposition | 슈미트 분해 |
| decoherence | 결어긋남 | von Neumann entropy | 폰 노이만 엔트로피 |
| canonical commutation relation | 정준 교환 관계 | wave packet | 파속 |
| probability current | 확률 흐름 밀도 | bound / scattering state | 속박 / 산란 상태 |
| time-evolution operator | 시간 전개 연산자 | Schrödinger / Heisenberg / interaction picture | 슈뢰딩거 / 하이젠베르크 / 상호작용 묘사 |
| stationary state | 정상 상태 | precession | 세차 |
| path integral | 경로적분 | time slicing | 시간 분할 |
| fluctuation factor | 요동 인자 | classical path | 고전 경로 |
| operator ordering / midpoint rule | 연산자 순서 / 중점 규칙 | caustic / focal point | 초선 / 초점 |
| angular momentum / orbital | 각운동량 / 궤도 각운동량 | Euler angles | 오일러 각 |
| rotation matrix (Wigner D) | 회전 행렬 (위그너 \(D\) 행렬) | symmetric top | 대칭 팽이 |
| addition of angular momenta | 각운동량 합성 | coupled / uncoupled basis | 결합 / 곱 기저 |
| 3j / 6j symbol | 3j / 6j 기호 | projection theorem | 사영 정리 |
| Landé g-factor | 란데 \(g\) 인자 | selection rule | 선택 규칙 |
| parity | 패리티 | time reversal | 시간 반전 |
| antiunitary | 반유니타리 | Kramers degeneracy | 크라머스 축퇴 |
| Bloch theorem / crystal momentum | 블로흐 정리 / 결정 운동량 | band gap / tight binding | 띠틈 / 강결합 |
| central force / radial equation | 중심력 / 지름 방정식 | centrifugal barrier | 원심 장벽 |
| Runge–Lenz vector | 룽게-렌츠 벡터 | hidden (dynamical) symmetry | 숨은 대칭 |
| minimal coupling | 최소 결합 | kinetic / canonical momentum | 운동 / 정준 운동량 |
| Landau level | 란다우 준위 | magnetic length / flux quantum | 자기 길이 / 플럭스 양자 |
| guiding center | 인도 중심 | persistent current | 지속 전류 |
| perturbation theory | 섭동론 | secular equation | 영년 방정식 |
| Stark / Zeeman effect | 슈타르크 / 제이만 효과 | fine / hyperfine structure | 미세 / 초미세 구조 |
| polarizability | 편극률 | variational method / trial function | 변분법 / 시험 함수 |
| transition probability / rate | 전이 확률 / 전이율 | Fermi's golden rule | 페르미 황금률 |
| electric dipole approximation | 전기 쌍극자 근사 | spontaneous / stimulated emission | 자발 / 유도 방출 |
| sudden approximation | 갑작스러운 근사 | avoided crossing | 엇갈림 회피 |
| scattering amplitude | 산란 진폭 | differential / total cross section | 미분 / 전체 단면적 |
| Born approximation | 보른 근사 | form factor | 형상 인자 |
| optical theorem | 광학 정리 | eikonal approximation | 아이코날 근사 |
| partial wave / phase shift | 부분파 / 위상 이동 | scattering length / effective range | 산란 길이 / 유효 범위 |
| resonance / width | 공명 / 폭 | Jost function | 요스트 함수 |
| time delay | 시간 지연 | Levinson's theorem | 레빈슨 정리 |
| identical particles | 동일 입자 | symmetrization postulate | 대칭화 공준 |
| exchange interaction | 교환 상호작용 | direct / exchange integral | 직접 / 교환 적분 |
| exchange hole | 교환 구멍 | Fermi energy / sea | 페르미 에너지 / 바다 |
| degeneracy pressure | 축퇴 압력 | second quantization | 2차 양자화 |
| Fock space | 포크 공간 | occupation number | 점유수 |
| creation / annihilation operator | 생성 / 소멸 연산자 | field operator | 장 연산자 |
| normal ordering | 정규 순서 | Hartree–Fock | 하트리-폭 |
| correlation energy | 상관 에너지 | large / small components | 큰 / 작은 성분 |
| Foldy–Wouthuysen transformation | 폴디-바우트하위선 변환 | Darwin term | 다윈 항 |
| Zitterbewegung | 떨림 운동 | Klein paradox | 클라인 역설 |
| imaginary (Euclidean) time | 허수 (유클리드) 시간 | partition function | 분배 함수 |
| free energy | 자유 에너지 | thermal equilibrium | 열 평형 |
| transfer matrix | 전달 행렬 | continuum limit | 연속 극한 |
| anti-instanton | 반순간자 | dilute instanton gas | 묽은 순간자 기체 |
| bounce | 튕김 해 | connected / vacuum diagram | 연결 / 진공 도형 |
| one-particle irreducible (1PI) | 1PI(선 하나를 잘라도 나뉘지 않는) | self-energy | 자체 에너지 |
| wave-function renormalization | 파동함수 재규격화 | derivative expansion | 미분 전개 |
| local potential approximation (LPA) | 국소 퍼텐셜 근사 | truncation | 자르기 |
| threshold function | 문턱 함수 | regulator dependence | 조절 함수 의존성 |

- 'picture'는 **묘사**입니다("그림"은 figure에만 씁니다). 'addition'은 **합성**, 'coupling'은 문맥에 따라 결합(스핀-궤도 결합, 결합 상수)입니다.
- '전환점'은 고전 운동이 방향을 바꾸는 점, '엇갈림 회피'는 준위가 만나지 않고 비켜 가는 것입니다.
- 새 기호나 용어가 필요하면 쓰기 전에 보고서에 제안하고, 메인 세션이 11-3절에 더합니다. 같은 장 안에서만 쓰는 임시 기호는 그 장에서 정의하고 써도 됩니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

앞 책은 범위 밖 주제를 `callout deep`에 `data-later="qm-grad"`를 달아 넘겼습니다(2026-12-24에 `grep`으로 모두 모음). 아래 표는 **이 책의 어느 장 어느 절이 받는지**입니다. 받는 절은 그 주제를 실제로 다루어야 합니다. 이 책의 장을 쓴 뒤 메인 세션이 앞 책의 콜아웃에 링크를 겁니다.

| 넘긴 곳 | 주제 | 받는 곳 |
|---|---|---|
| 학부 07 "리 대수, \(SU(2)\), 스핀" | 스핀과 각운동량 합성 | 5장 2·3절, 6장 (수학은 대학원 수리 3장) |
| 학부 08 "왜 물리량은 에르미트 행렬인가" | 측정과 확률의 공준 | 1장 3·4절 |
| 학부 09 "스핀과 광자 하나의 편광" | 사영 측정과 확률 | 1장 2·4절 |
| 학부 09 "위치 '기저'", 15 "평면파는 \(L^2\)의 원소가 아니다", 16 "특이 문제와 연속 스펙트럼" | 연속 스펙트럼의 켓과 규격화 | 2장 1·4절 (수학은 대학원 수리 11·12장) |
| 학부 09 "'에르미트'와 '자기수반'의 차이" | 관측 가능량의 정의역 | 1장 3절, 2장 3절 (수학은 대학원 수리 10장) |
| 학부 11·19 "안장점 방법" | 경로적분의 고전 극한 | 4장 5절 (수학은 대학원 수리 15장) |
| 학부 12·13 "초기하 함수" | 수소 원자와 쿨롱 산란 | 8장 3·7절, 13장 6절 (수학은 대학원 수리 17장) |
| 학부 15 "산란 진폭은 퍼텐셜의 변환이다" | 보른 근사, 유카와와 러더퍼드 | 13장 3절 |
| 학부 20 "리프만-슈윙거 방정식" | 산란 진폭과 보른 급수 | 13장 2·4절 |
| 대학원 01 | 패리티의 군 \(\mathbb Z_2\), 동일 입자의 순열과 슬레이터 행렬식 | 7장 2절, 15장 1·2·6절 |
| 대학원 02 | 선택 규칙, 블로흐 정리(\(\mathbb Z_N\)의 표현), 시간 반전이 켤레 표현을 겹치게 함, 축퇴 섭동의 블록, 대칭·반대칭 곱 | 6장 7절, 7장 4·6절, 10장 3절, 15장 3절 |
| 대학원 03 (둘) | 사영 표현과 \(2\pi\) 회전의 부호, \(D^j\)와 오일러 각, 3j 기호, 수소의 \(n^2\) 축퇴, \(\mathbf L\cdot\mathbf S\) | 5장 1·2·5절, 6장 3절, 8장 6절, 10장 5절 |
| 대학원 05 | 디랙 방정식과 비상대론 극한, 스핀-궤도의 \(\tfrac12\) | 17장 2·5절, 10장 5절 |
| 대학원 09 | 최소 결합, 란다우 준위, 아하로노프-봄, 자기장 속 스핀의 베리 위상, 원환면 위 란다우 준위의 겹침 수 | 9장 1~4절, 7절 (겹침 수는 문제 9.5 `prob-landau-torus`) |
| 대학원 10 | 관측 가능량 = 자기수반, 불확정성 관계의 정의역, 지름 방정식의 경계 조건, 수소의 자기수반성 | 1장 3·5절, 2장 3절, 8장 1·3절 |
| 대학원 11 (둘) | 사영으로 쓴 측정 확률, 연속 스펙트럼, 병진의 생성자, 시간 전개, 분해능의 극과 둘째 시트, \(\operatorname{Tr}e^{-\beta H}\) | 1장 4절, 2장 1·2절, 3장 1절, 14장 4·5절, 18장 3절 |
| 대학원 12 | 위치·운동량 켓, 산란 상태는 일반화 고유함수, \(E \pm i0\) | 2장 1·4절, 13장 2절 |
| 대학원 13 | 다이슨 급수, 리프만-슈윙거와 보른 급수, \(T\)의 극 | 12장 1절, 13장 2~5절, 14장 4절 |
| 대학원 14 (셋) | 비조화 진동자의 섭동급수와 발산, 이중 우물과 리서전스 | 10장 2절, 18장 7절 |
| 대학원 15 (둘) | 시간 분할, 고전 극한, 연결 공식, 순간자와 영모드, 안장점이 여럿인 경로적분 | 4장 1·5절, 11장 4절, 18장 6·7절 |
| 대학원 16 | 양자화 조건과 터널링, 공명의 폭, 이중 우물의 갈라짐, 4차 진동자의 준위 | 11장 5·6절, 14장 5절, 18장 7절, 20장 5절 |
| 대학원 17 | 수소의 준위와 연속 상태, 쿨롱 진폭, 극과 속박 상태 | 8장 3·7절, 13장 6절, 14장 4절 |
| 대학원 18 | \(d = 1\)에서 \(Z\), \(W\), \(\Gamma\), 시간에 기대는 장의 흐름 방정식 | 19장 2·5절, 20장 2절 |
| 대학원 19 | 조화 진동자의 전파 인자와 분배 함수, 1루프 유효 퍼텐셜 | 4장 4절, 18장 3절, 19장 6절 |

### 6-2. 대학원 수리와 나누는 법

대학원 수리 GUIDE 6-1절의 "나누는 법"을 따릅니다. 장마다의 경계는 8절의 **경계** 줄에 있고, 원칙은 셋입니다.

- **정리와 그 증명은 대학원 수리, 물리와 응용은 이 책입니다.** 표현의 분류·클렙시-고든·위그너-에카르트(3장), 감마 행렬과 스피너(5장), 게이지 퍼텐셜·홀로노미·베리 접속(9장), 자기수반성·스펙트럼 정리·분포(10~12장), 리프만-슈윙거 방정식의 구조(13장), 점근급수·안장점·WKB 연결 공식·초기하 함수(14~17장), 범함수 항등식·행렬식·1루프 공식(18·19장)은 다시 유도하지 않습니다.
- **다시 적을 때는 `box math`로 한두 줄**(조건 포함)만 적고 링크합니다. 이 책이 \(\hbar\)를 되살리거나 SI로 바꾸어 쓰면 그 차이를 그 자리에서 밝힙니다.
- **대학원 수리가 이미 계산한 숫자는 다시 계산하지 않고 인용합니다.** 4차 진동자의 WKB 준위, 이중 우물 \(V = \tfrac12(x^2 - 1)^2\)의 \(S_0 = \tfrac43\)과 갈라짐 공식, 조화 진동자의 행렬식 비, 꺾인 해의 행렬식 비 \(\tfrac1{48}\), \(\lambda = 0.4\)의 1루프 유효 퍼텐셜이 그렇습니다. 이 책은 그 위에 새 계산(다른 방법, 더 높은 차수, 수치와의 비교)을 더합니다.

### 6-3. 뒤 책이 가져가는 것

뒤 책의 장 번호는 `data/books.js`의 가목차(2026-11-18) 기준이고, 그 책의 정식 기획에서 바뀔 수 있습니다. "어디에 쓰이나"와 "다음에 쓰이는 곳"에는 이 표의 장 번호만 씁니다.

| 이 책의 장 | 가져다 쓰는 책 (장) | 그 책이 가져갈 것 | 나누는 법 |
|---|---|---|---|
| 01 상태와 측정 | `qft` (3), `frg` (1), `black-holes` | 상태·관측 가능량·기댓값의 말, 밀도 연산자, 엔트로피, 얽힘 | 통계역학의 앙상블은 `frg` 1장 |
| 02 위치와 운동량 | `qft` (3, 10, 11) | 켓의 규격화 \((2\pi)^3\delta^3\), 정준 교환 관계 | 장의 정준 교환 관계는 `qft` |
| 03 시간 전개 | `qft` (3, 6) | 세 묘사, 사다리 연산자, 결맞음 상태, 전파 인자 | 장은 진동자의 모임이라는 것은 `qft` 3장 |
| 04 경로적분 | `qft` (5), `frg` (5) | 시간 분할, 측도, 2차 작용의 정확한 풀이, 시간 순서 곱의 표현 | 장의 경로적분은 `qft` 5장 |
| 05·06 각운동량 | `qft` (2), `em-grad` (9) | \(D^j\), 3j 기호, 텐서 연산자, 선택 규칙 | 다중극 복사의 고전론은 `em-grad` |
| 07 이산 대칭 | `qft` (2, 4, 7, 21), `em-grad` (9) | 패리티, 반유니타리 시간 반전, 블로흐 정리 | 장의 \(C\), \(P\), \(T\)는 `qft` |
| 08 중심력과 수소 원자 | `qft` (14), `em-grad` (9) | 수소의 준위와 파동함수, 기댓값 | 램 이동은 `qft` 14장(이름만) |
| 09 전자기장 속 입자 | `qft` (13, 15), `em-grad` (12, 13), `frg` (22) | 최소 결합과 게이지 원리, 란다우 준위, 파울리 항 | 이 책은 SI와 \(\hbar\). 공변 꼴은 `em-grad` 12장, 게이지장의 양자화는 `qft` |
| 10 시간 무관 섭동론 | `qft` (6, 9, 14), `frg` (7) | 섭동 전개, 급수의 발산, 미세 구조의 값 | 재규격화된 섭동론은 `qft` |
| 11 변분법과 WKB | `black-holes` (6), `frg` (3) | 변분 원리, 터널링 | 평균장을 변분으로 읽는 것은 `frg` 3장 |
| 12 시간 의존 섭동론 | `qft` (6, 13), `em-grad` (9) | 다이슨 급수, 황금률, 쌍극자 전이 | 광자를 양자화한 방출률은 `qft` |
| 13·14 산란 | `qft` (6, 12) | 단면적과 진폭의 정의, \(S\)·\(T\) 연산자, 광학 정리, 산란 길이, 극과 공명 | LSZ와 상대론적 규격화는 `qft` 6장. 산란 길이는 유효 장론(`qft` 12장)의 가장 작은 예 |
| 15·16 동일 입자, 2차 양자화 | `qft` (3~8, 14), `frg` (3, 21) | 포크 공간, 생성·소멸 연산자, 장 연산자, 페르미온의 부호 | 이 책은 입자 수가 보존되는 비상대론 꼴. 상대론적 장과 반입자는 `qft` |
| 17 상대론적 양자역학 | `qft` (3, 4, 13, 14, 21), `relativity` (8) | 디랙 해밀토니안, 자유 해, 비상대론 극한, 한 입자 해석의 한계 | 디랙장의 양자화는 `qft` 4장 |
| 18 유클리드 경로적분과 분배 함수 | `qft` (19, 20), `frg` (1, 2, 5), `black-holes` | 윅 회전, \(Z = \operatorname{Tr}e^{-\beta H}\)와 주기 경로, 자유 에너지, 전달 행렬, 순간자 | 통계역학의 일반론은 `frg` 1장, 유한 온도 장론은 `qft` 20장 |
| 19 생성 범함수와 유효 작용 | `qft` (5, 6, 7), `frg` (5, 10) | 0+1차원의 \(Z[J]\), \(W[J]\), \(\Gamma[\phi]\), 도형 규칙, 유효 퍼텐셜의 뜻과 볼록성, \(\Gamma^{(2)}\)의 영점과 간격 | 1PI의 도형 증명과 자외선 발산은 `qft` 7·9장 |
| 20 양자역학의 함수적 RG | `frg` (4, 10, 11, 12, 13, 15, 16, 17, 18, 20) | 0+1차원의 Wetterich 방정식과 유도, LPA 흐름 식, 다항식 자르기, 수치 풀이, 정확한 값과의 비교표, LPA의 한계 | 일반 차원의 유도, 조절 함수의 조건, 고정점, 미분 전개의 다음 차수는 `frg` |

### 6-4. 링크를 걸 때

- 이 책에서 앞 책으로: 0절의 꼴. 번호 없이 이름으로 씁니다.
- 뒤 책의 장에서 이 책으로: `<a href="../../qm-grad/chapters/ch20.html#eq-lpa-flow-litim">양자역학 (대학원) 20장의 LPA 흐름 식</a>`.
- 이 책에서 뒤 책으로는, 그 책의 장이 쓰인 뒤에만 링크를 겁니다. 그 전에는 `callout deep`에 `data-later="책-id"`만 달아 둡니다.
- 이 책의 `id`는 뒤 책이 링크하는 약속입니다. 장을 `draft`로 올린 뒤에는 `id`를 지우거나 바꾸지 않습니다.
- 앞 책의 관례와 다른 것을 쓰게 되면(예: \(\hbar\)를 되살린 식) 이 책 쪽에서 차이를 밝힙니다. 앞 책은 고치지 않습니다.

## 7. 실험

이 책에서 "직접 해 보는" 몫은 **코드 상자**가 맡습니다. 인터랙티브 실험(`assets/sims/`)은 움직여 봐야 감이 오는 곳에만 넣고, 없어도 장이 성립하게 씁니다.

- 장을 쓰는 에이전트는 실험 코드를 쓰지 않습니다. **이미 구현된 실험**은 `<div data-sim="qm-packet" data-preset="barrier"></div>`처럼 넣을 수 있습니다. 아직 없는 실험은 정적인 그림을 넣고 그 뒤에 `<!-- sim: partial-waves -->`처럼 주석으로 자리만 표시합니다.
- `books.js`의 `sims`에는 구현된 실험만 넣습니다. 새 실험은 `assets/sims/phys.js`에 등록하고, 쓰기 전에 [`docs/SIM-PITFALLS.md`](../../docs/SIM-PITFALLS.md)를 읽습니다(단계는 10-1절).

| 장 | 실험 (`id`) | 바꾸는 값 | 보는 것 | 상태 |
|---|---|---|---|---|
| 02, 03, 11 | 파속 (`qm-packet`, `data-preset="free\|step\|barrier\|well"`) | 퍼텐셜, 에너지 | 파속의 퍼짐, 반사와 투과, 터널링 | 구현됨 |
| 03, 05 | 스핀 (`qm-spin`, `data-preset="precess\|rabi"`) | 자기장, 진동수 | 블로흐 구 위의 세차와 라비 진동 | 구현됨 |
| 04 | 이중 슬릿 (`double-slit`) | 슬릿 간격, 파장 | 경로의 위상 차가 만드는 무늬 | 구현됨 |
| 01 | 슈테른-게를라흐 연쇄 (`stern-gerlach`) | 세 장치의 방향 | 갈라지는 빔의 비율 \(\cos^2(\theta/2)\) | 후보 |
| 05 | 스피너의 이중 덮개 (`su2-double-cover`) | 회전축, 각 0~4π | 대학원 수리 3장의 후보와 같은 것 | 후보 |
| 07 | 블로흐 띠 (`bloch-bands`) | 퍼텐셜의 세기 | 자유 포물선이 띠와 띠틈으로 갈라짐 | 후보 |
| 14 | 부분파와 공명 (`partial-waves`, `data-preset="virtual\|bound\|resonance\|narrow"`) | 각운동량 \(l\), 우물의 깊이 \(K_0\), 파수 \(k\) | 위상 이동, 단면적, 복소 \(k\) 평면에서 움직이는 극 | 구현됨 |
| 18 | 유클리드 경로적분 (`euclidean-paths`, `data-preset="oscillator\|well\|dilute"`) | 퍼텐셜, \(\hbar\), 허수 시간의 길이 \(\ell = \beta\hbar\) | 메트로폴리스로 뽑은 경로와 분포, 우물을 건너간 횟수와 묽은 순간자 기체 | 구현됨 |
| 20 | 퍼텐셜의 흐름 (`lpa-flow`, `data-preset="anharmonic\|well\|deep"`) | 퍼텐셜, 결합 상수나 \(\hbar\), 척도 \(k\) | \(U_k(\phi)\)가 \(k\)를 내리며 변하고 이중 우물이 볼록해지는 모습, 정확한 유효 퍼텐셜과의 차이 | 구현됨 |

## 8. 장별 정보

장을 병렬로 쓰기 위한 정보입니다. 장을 맡은 에이전트는 자기 장의 항목과 선수 장의 항목을 읽습니다.

- **절**: 장 파일의 `<h2>` 제목입니다. `books.js`의 `desc`와 같습니다. 괄호 안은 그 절이 다룰 것입니다.
- **선수 장**: 굵게 쓴 장은 결과에 크게 기대는 장이고, 그 장이 끝난 뒤에 쓰기 시작합니다(10-3절의 묶음). 굵지 않은 장은 8절의 계획 `id`로 링크만 겁니다. 앞 책의 `id`는 0절 표에 있습니다.
- **`id`**: 이 장이 만드는 미리 정한 `id`입니다. 모두 만들고 이름을 바꾸지 않습니다(4-4절).
- **손 계산·코드**: `→`의 왼쪽이 손 계산, 오른쪽이 그것을 다시 계산하고 넓히는 코드입니다. **기대 값은 기획 때 `python3`로 계산한 것**입니다(9절). "확인 필요"라고 적은 값은 기획 때 계산하지 않았거나 문헌 값입니다.
- **증명 수준**: 1-3절의 **B와 C만** 적습니다. 여기에 없는 유도는 모두 A(완전 유도)이고, 대학원 수리가 증명한 정리는 링크입니다(0절 표와 선수 장 줄).
- **경계**: 이 장에서 하지 않는 것, 다른 장·다른 책과 나누는 법입니다. 뒤 책이 이 장에서 가져갈 것은 6-3절 표에 있습니다.
- **증명·유도 중심**: "예"인 장은 CLAUDE.md 4-4절에 따라 검토를 한 단계 올립니다(fable/high → fable/xhigh).

**꿰는 예: 비조화 진동자와 이중 우물.** 아래 숫자는 여러 장이 함께 씁니다. 진동자 단위(\(\hbar = m = \omega = 1\))이고, 정확한 값은 기획 때 두 가지 이산화(진동자 기저 200차원, sinc 격자 400점)로 계산해 10자리까지 일치를 확인했습니다. 장마다 필요한 자릿수로 반올림해 씁니다.

| \(H = \tfrac12p^2 + \tfrac12x^2 + gx^4\) | \(g = \tfrac1{60}\) (\(\lambda = 0.4\)) | \(g = 0.1\) (\(\lambda = 2.4\)) | \(g = 1\) (\(\lambda = 24\)) |
|---|---|---|---|
| \(E_0\) (정확) | 0.5118521472 | 0.5591463272 | 0.8037706512 |
| \(E_1\) (정확) | 1.5576672933 | 1.7695026439 | 2.7378922680 |
| 간격 \(E_1 - E_0\) | 1.0458151 | 1.2103563 | 1.9341216 |
| 섭동 1차, 2차, 3차까지의 \(E_0\) | 0.512500, 0.511771, 0.511867 | 0.575000, 0.548750, 0.569562 | 1.25, −1.375, 19.4375 |
| 가우스 시험 함수의 변분 값 | 0.511930 | 0.560307 | 0.812500 |
| \(V_{\mathrm{eff}}''(0) = 1/G(p{=}0)\) (정확) | 1.093923 | 1.467617 | 3.766099 |
| 극의 유수 \(2\Delta E\,\lvert\langle1\vert x\vert0\rangle\rvert^2\) | 0.999803 | 0.998016 | 0.992759 |
| LPA(리팀) \(E_0\) | 0.5118476 | 0.5590839 | 0.8033325 |
| LPA(리팀) \(U_0''(0)\) | 1.093874 | 1.467072 | 3.762087 |

- 섭동급수: \(E_0 = \tfrac12 + \tfrac34g - \tfrac{21}{8}g^2 + \tfrac{333}{16}g^3 - \tfrac{30885}{128}g^4 + \cdots\) (기획 때 SymPy 유리수 점화식으로 확인). \(n\)번째 준위의 1차 보정은 \(\tfrac34g(2n^2 + 2n + 1)\), 간격의 2차 계수는 \(-18\).
- 순수한 4차 진동자 \(\tfrac12p^2 + x^4\): \(E_0 = 0.667986\), \(E_1 = 2.393644\) (대학원 수리 16장과 같은 값).
- 이중 우물 \(H = \tfrac12p^2 + \tfrac12(x^2 - 1)^2\)에 \(\hbar\)를 남긴 것(대학원 수리 16장과 같은 퍼텐셜, \(\omega = 2\), \(S_0 = \tfrac43\)):

| \(\hbar\) | \(E_0\) | 간격 \(E_1 - E_0\) | 순간자 선도 항 \(8\sqrt{2\hbar/\pi}\,e^{-4/3\hbar}\) | 비 | \(V_{\mathrm{eff}}''(0)\) (정확) | LPA \(E_0\) | LPA \(U_0''(0)\) |
|---|---|---|---|---|---|---|---|
| 1 | 0.568893 | 0.787621 | — | — | 0.658449 | 0.566112 | 0.658392 |
| 0.5 | 0.350239 | 0.172946 | — | — | 0.146872 | 0.346492 | 0.152503 |
| 0.2 | 0.186913 | \(3.0176\times10^{-3}\) | \(3.6329\times10^{-3}\) | 0.8306 | \(1.829\times10^{-3}\) | 0.181808 | \(9.04\times10^{-3}\) |
| 0.1 | 0.097337 | \(3.0141\times10^{-6}\) | \(3.2692\times10^{-6}\) | 0.9220 | — | — | — |

### 1부 기초 다시 세우기

#### 01 상태와 측정

- **절**: 슈테른-게를라흐 실험과 두 준위 계 · 상태 공간과 켓 · 관측 가능량과 스펙트럼 분해 · 측정 공준 · 양립 가능한 관측 가능량과 불확정성 관계 · 밀도 연산자 · 합성계와 얽힘 · CHSH 부등식
- **선수 장**: 없음. 학부 08·09. 대학원 수리 10·11장은 링크만(자기수반, 스펙트럼 정리, 사영값 측도)
- **`id`**: 공준 `post-state` `post-observable` `post-born` `post-collapse`(4-1절의 순서대로). 상태와 반직선 `def-quantum-state`, 일반 방향의 스핀 상태 `eq-spin-half-state`, 관측 가능량 `def-observable`, 스펙트럼 분해 `eq-observable-spectral-decomposition`, 기댓값 `eq-expectation-value`, 양립 가능 `def-compatible-observables`, 완전한 가환 관측량 집합 `def-csco`, 로버트슨 부등식 `thm-robertson-uncertainty`, 슈뢰딩거 꼴 `eq-schrodinger-uncertainty`, 밀도 연산자 `def-density-operator`, 순수 상태의 판정 \(\operatorname{tr}\rho^2 = 1\) `thm-pure-state-criterion`, 블로흐 벡터 `eq-bloch-vector`, 폰 노이만 엔트로피 `def-von-neumann-entropy`, 합성계 `def-composite-system`, 부분 대각합 `def-partial-trace`, 슈미트 분해 `thm-schmidt-decomposition`, 벨 상태 `eq-bell-states`, CHSH 부등식과 치렐손 한계 `thm-chsh-bound`
- **대표 계산**: 슈테른-게를라흐 장치 셋을 이은 실험의 확률(가운데 장치가 갈라짐을 되살림) · 스핀 ½에서 \(\Delta S_x\,\Delta S_y \ge \tfrac\hbar2\lvert\langle S_z\rangle\rvert\)가 등호가 되는 상태 · 단일항의 환산 밀도 연산자가 \(\tfrac12\mathbf 1\)이고 엔트로피가 \(\ln2\)임 · 단일항에서 CHSH 값이 \(2\sqrt2\)
- **손 계산·코드**: `calc-stern-gerlach-sequence`(\(\lvert+\rangle\) → \(\hat{\mathbf n}\)(\(\theta = 60°\)) → \(z\): 통과 확률 \(\cos^2 30° = \tfrac34\), 이어서 \(\lvert-\rangle\)가 나올 확률 \(\tfrac34\cdot\tfrac14 = \tfrac3{16}\). 가운데 장치가 없으면 0) → `code-spin-measurement`(파울리 행렬에서 사영과 확률을 만들고, 씨앗을 고정한 표본으로 빈도를 확인. 방향 셋을 임의로 바꾼 연쇄로) · `calc-singlet-reduced-state`(환산 밀도 연산자, \(S = \ln2 = 0.693147\), 상관 \(E(\hat{\mathbf a}, \hat{\mathbf b}) = -\hat{\mathbf a}\cdot\hat{\mathbf b}\), CHSH \(2\sqrt2 = 2.828427\)) (뒤의 상관과 CHSH 값은 1.8절의 새 상자 `calc-singlet-chsh`) → `code-partial-trace-chsh`(부분 대각합을 `reshape`로 직접 구현, 슈미트 계수는 SVD. \(\cos\theta\lvert{+}{-}\rangle - \sin\theta\lvert{-}{+}\rangle\)에서 엔트로피와 최대 CHSH 값이 함께 변함을 확인)
- **증명 수준**: C — 글리슨 정리, 결어긋남, 일반화된 측정
- **예제·문제의 방향**: 편광과 스핀의 대응, 3준위 계의 측정, 양립 가능하지 않은 측정의 순서, 블로흐 구 안쪽의 혼합 상태, 섞는 방법이 달라도 같은 \(\rho\), 원 위의 각 변수에서 로버트슨 부등식이 깨지는 이유(정의역). `[코드]` 임의의 두 큐비트 상태의 얽힘 엔트로피
- **경계**: 연속 스펙트럼의 켓은 2장, 시간 전개는 3장, 각운동량의 일반론은 5장입니다. 1절은 스핀 ½을 "두 준위 계"로만 쓰고 회전은 말하지 않습니다. 엔트로피는 "섞인 정도를 재는 수"로 여기서 처음 정의합니다(통계역학을 전제하지 않음). 해석 문제는 `callout deep` 하나로 둡니다. **기준 장**입니다(10-3절)
- **증명·유도 중심**: 아니오

#### 02 위치와 운동량

- **절**: 연속 스펙트럼과 위치 켓 · 병진과 운동량 · 정준 교환 관계 · 위치 표현과 운동량 표현 · 가우스 파속 · 3차원과 확률 흐름 · 1차원 퍼텐셜: 속박 상태 · 산란 상태와 전달 행렬
- **선수 장**: **01**. 학부 09·15·16. 대학원 수리 10·11·12·13장은 링크만
- **`id`**: 위치 켓 `def-position-ket` `eq-position-completeness`, 병진 연산자 `def-translation-operator`, 운동량은 병진의 생성자 `eq-momentum-generator`, 정준 교환 관계 `eq-canonical-commutation`, 위치 표현의 운동량 `eq-momentum-position-representation`, 평면파 켓과 규격화 `eq-plane-wave-ket`, 두 표현의 푸리에 관계 `eq-wavefunction-fourier`, 가우스 파속 `def-gaussian-wave-packet`, 최소 불확정성 상태는 가우스뿐 `thm-minimum-uncertainty-gaussian`, 확률 흐름 밀도 `eq-probability-current`, 연속 방정식 `eq-continuity-equation`, 1차원 속박 상태는 축퇴가 없고 마디 수로 센다 `thm-one-dim-bound-states`, 유한 우물의 양자화 조건 `eq-finite-well-quantization`, 전달 행렬(공간) `eq-step-transfer-matrix`, 델타 우물의 속박 상태 `eq-delta-well-bound-state`
- **대표 계산**: \(\langle x\vert\hat p\vert\psi\rangle = -i\hbar\,\psi'(x)\)를 병진에서 유도 · 가우스 파속의 \(\Delta x\,\Delta p = \hbar/2\) · 델타 우물 \(V = -g\,\delta(x)\)의 \(E = -mg^2/2\hbar^2\)과 투과 진폭(대학원 수리 13장 `eq-delta-amplitudes`와 대조)
- **손 계산·코드**: `calc-gaussian-packet-moments`(\(\langle x\rangle\), \(\langle p\rangle\), \(\Delta x = \sigma\), \(\Delta p = \hbar/2\sigma\), 운동량 분포) → `code-wave-packet-grid`(격자 위의 파동함수에서 FFT로 운동량 분포와 \(\Delta x\,\Delta p\). 가우스에서 \(\tfrac12\)를 확인하고 상자 꼴·두 봉우리 파속으로 넓힘. FFT의 부호와 \(2\pi\)를 5-1절의 관례와 맞춤) · `calc-finite-well-levels`(산란 단위, 반폭 \(a = 1\), 깊이 \(V_0 = 16\): 속박 상태 셋, \(E = -14.4316, -9.8765, -3.0738\)(우물 바닥이 \(-16\)). 짝·홀·짝) → `code-finite-well-diagonalization`(sinc 격자 대각화로 같은 값, 마디 수, 깊이를 바꾸며 상태 수 \(\lceil 2z_0/\pi\rceil\) 확인)
- **증명 수준**: B·C 없음
- **예제·문제의 방향**: 반직선과 구간에서 운동량이 관측 가능량이 아닌 이유(대학원 수리 10장을 물리로), 운동량 표현의 슈뢰딩거 방정식, 계단과 사각 장벽의 투과 계수, 흐름의 보존. (→ 13장) 1차원 \(S\) 행렬의 유니타리성
- **경계**: 시간 전개와 파속의 퍼짐은 3장입니다. 이 장의 파속은 한 시각의 것입니다. 7절은 결과를 간추리는 절이고 WKB는 11장, 산란의 일반론은 13장입니다. 정의역의 수학은 대학원 수리 10장에 링크하고 다시 하지 않습니다
- **증명·유도 중심**: 아니오

#### 03 시간 전개

- **절**: 시간 전개 연산자와 슈뢰딩거 방정식 · 슈뢰딩거 묘사와 하이젠베르크 묘사 · 두 준위 계의 동역학 · 조화 진동자와 사다리 연산자 · 결맞음 상태 · 전파 인자와 파속의 퍼짐 · 상호작용 묘사
- **선수 장**: **01**, 02. 학부 08·13·20. 대학원 수리 3장(BCH, 아다마르 보조정리), 11장(스톤 정리), 13장(다이슨 급수)
- **`id`**: 공준 `post-evolution`. 시간 전개 연산자 `def-time-evolution-operator`, 슈뢰딩거 방정식 `eq-schrodinger-equation`, 하이젠베르크 방정식 `eq-heisenberg-equation`, 에렌페스트 정리 `thm-ehrenfest`, 에너지-시간 관계(만델스탐-탐) `thm-mandelstam-tamm`, 스핀 세차 `eq-larmor-precession`, 라비 공식 `eq-rabi-formula`, 사다리 연산자 `def-ladder-operators`, 진동자의 스펙트럼 `eq-oscillator-spectrum`, 행렬 원소 `eq-oscillator-matrix-elements`, 결맞음 상태 `def-coherent-state` `eq-coherent-state-expansion`, 결맞음 상태의 시간 전개 `thm-coherent-state-evolution`, 과완비성 `eq-coherent-overcompleteness`, 전파 인자 `def-propagator`, 고유함수 전개 `eq-propagator-eigen-expansion`, 자유 입자의 전파 인자 `eq-free-particle-propagator`, 파속의 퍼짐 `eq-wave-packet-spreading`, 상호작용 묘사 `def-interaction-picture` `eq-interaction-picture-equation`
- **대표 계산**: 자기장 속 스핀 ½의 세차(전자 28.025 GHz/T, 양성자 42.577 MHz/T) · 사다리 연산자로 진동자의 준위와 \(\langle n\vert x^2\vert n\rangle\) · 결맞음 상태가 고전 궤적을 따라가고 \(\Delta x\,\Delta p = \hbar/2\)를 지킴 · 가우스 파속의 \(\sigma(t) = \sigma_0\sqrt{1 + (\hbar t/2m\sigma_0^2)^2}\). 전자, \(\sigma_0 = 0.1\) nm이면 폭이 두 배가 되는 시간 \(2\sqrt3\,m\sigma_0^2/\hbar = 2.99\times10^{-16}\) s
- **손 계산·코드**: `calc-rabi-two-level`(\(H = \tfrac\hbar2(\Delta\,\sigma_z + \Omega\,\sigma_x)\): \(P_{+\to-}(t) = \tfrac{\Omega^2}{\Omega^2 + \Delta^2}\sin^2\big(\tfrac12\sqrt{\Omega^2 + \Delta^2}\,t\big)\). \(\Omega = \Delta = 1\)이면 최댓값 \(\tfrac12\), 주기 \(\sqrt2\,\pi\)) → `code-two-level-evolution`(고유분해로 \(U(t)\)를 만들어 라비 공식을 확인하고, 하이젠베르크 묘사의 \(\langle\boldsymbol\sigma(t)\rangle\)가 세차함을 확인. 넓히기: 시간에 기대는 구동을 작은 시간 조각의 곱으로) · `calc-oscillator-ladder-matrix`(4×4로 자른 \(x\), \(p\): \([x, p]/i\hbar\)의 대각 성분이 \(1, 1, 1, -3\). 잘린 공간의 대각합은 0이어야 하기 때문) → `code-coherent-state`(잘린 포크 공간에서 결맞음 상태의 푸아송 분포, \(\langle x(t)\rangle\), \(\Delta x\,\Delta p\). 잘린 차원에 따른 오차)
- **증명 수준**: B·C 없음
- **예제·문제의 방향**: 중성미자 진동을 두 준위 문제로, 암모니아 분자의 반전, 진동자의 비리얼 정리, 옮긴 진동자(학부 13장 `ex-sudden-displacement`)를 결맞음 상태로, 전파 인자의 합성 성질(→ 4장). `[코드]` 압착 상태
- **경계**: 경로적분은 4장입니다. 상호작용 묘사는 정의와 운동 방정식까지이고 전이 확률은 12장입니다. 해밀토니안과 푸아송 괄호는 `box math`로 한 번 적습니다. 멜러 핵(진동자의 유클리드 전파 인자)은 대학원 수리 11장에 있고 실시간 꼴은 4장이 유도합니다
- **증명·유도 중심**: 아니오

#### 04 경로적분

- **절**: 전파 인자의 합성과 시간 분할 · 위상 공간 경로적분과 배위 공간 경로적분 · 자유 입자 · 2차 작용과 조화 진동자 · 고전 극한과 정상 위상 · 연산자 순서와 중점 규칙 · 상관 함수와 시간 순서 곱
- **선수 장**: **03**, 02. 학부 11·21. 대학원 수리 15장(정상 위상), 19장(겔판트-야글롬, 측도)
- **`id`**: 합성 성질 `eq-propagator-composition`, 짧은 시간의 전파 인자 `eq-short-time-propagator`, 트로터 곱 공식 `thm-trotter-product`, 위상 공간 경로적분 `eq-phase-space-path-integral`, 경로적분의 정의 `def-path-integral`, 측도 `eq-path-integral-measure`, 자유 입자 `eq-free-path-integral`, 2차 작용의 분해 \(K = F(T)\,e^{iS_{\mathrm{cl}}/\hbar}\) `thm-quadratic-action-factorization`, 진동자의 고전 작용 `eq-oscillator-classical-action`, 진동자의 전파 인자 `eq-oscillator-propagator`, 요동 인자와 판 블렉 행렬식 `eq-van-vleck-determinant`, 초점을 지난 뒤의 위상(마슬로프) `eq-maslov-phase`, 준고전 전파 인자 `thm-semiclassical-propagator`, 중점 규칙 `eq-midpoint-rule`, 벡터 퍼텐셜이 있는 경로적분 `eq-path-integral-vector-potential`, 시간 순서 곱의 경로적분 표현 `eq-path-integral-correlator`
- **대표 계산**: 시간 분할에서 \(H = p^2/2m + V\)의 경로적분을 끝까지 유도 · 자유 입자의 전파 인자를 가우스 적분의 되풀이로(대학원 수리 15장 `ex-free-propagator-stationary-phase`와 대조) · 진동자: \(K = \sqrt{\dfrac{m\omega}{2\pi i\hbar\sin\omega T}}\exp\Big\{\dfrac{im\omega}{2\hbar\sin\omega T}\big[(x^2 + x'^2)\cos\omega T - 2xx'\big]\Big\}\) · 고전 극한에서 정상 위상 조건이 오일러-라그랑주 방정식
- **손 계산·코드**: `calc-free-particle-two-slices`(시간 조각 둘: 가운데 점의 가우스 적분 하나로 \(K(2\varepsilon)\)이 정확히 나오고 측도의 인자가 맞음) · `calc-oscillator-fluctuation-factor`(요동 연산자의 이산 행렬식을 3항 점화식으로: \(\varepsilon D_{N-1} \to \sin(\omega T)/\omega\). \(\omega T = 2\), \(N = 4\)에서 \(0.929688\), 연속 극한 \(\sin2 = 0.909297\)) → `code-oscillator-path-integral`(점화식을 \(N = 4, 16, 256, 4096\)으로: \(0.929688, 0.910534, 0.909302, 0.909297\). \(\omega T = 4\)에서는 \(-0.756802\)로 음수가 되어 위상 \(e^{-i\pi/2}\)이 붙음. 이어서 고유함수 전개의 유한 합을 \(T \to T - i\eta\)로 조절해 닫힌 꼴과 비교)
- **증명 수준**: B — 트로터 곱 공식(조건: 두 연산자의 합이 본질적 자기수반), 진동 적분의 뜻(\(T \to T - i\eta\)로 정의), 준고전 전파 인자. C — 굽은 공간과 일반 순서
- **예제·문제의 방향**: 선형 퍼텐셜의 전파 인자, 강제 진동자(→ 19장의 원천), 이중 슬릿과 위상 차, 초점에서 전파 인자가 델타가 됨, 고리 위의 입자와 감긴 수의 합(→ 9장). `[코드]` 이산 작용의 정상 경로를 뉴턴법으로
- **경계**: 유클리드 경로적분과 분배 함수는 18장, 생성 범함수는 19장입니다. 이 장은 실시간입니다. 엄밀한 측도가 없다는 것은 `callout deep`으로 밝히고 18장을 가리킵니다. 페르미온의 경로적분은 대학원 수리 20장과 `qft` 8장입니다. 대학원 수리 19장의 행렬식 비 \(\sinh\omega T/\omega T\)(유클리드)와 이 장의 \(\sin\omega T/\omega T\)의 관계를 한 문단으로 적습니다
- **증명·유도 중심**: 예

### 2부 대칭

#### 05 회전과 각운동량

- **절**: 회전 연산자와 각운동량 · 스핀 ½과 스피너 · 각운동량의 고유 상태 · 궤도 각운동량과 구면 조화 함수 · 오일러 각과 회전 행렬 · 회전 행렬의 직교성과 구면 조화 함수 · 대칭 팽이
- **선수 장**: **01**. 02, 03. 학부 07·08·12. **대학원 수리 3장**(표현의 분류와 스핀 \(j\) 행렬을 다시 유도하지 않음)
- **`id`**: 회전 연산자 `def-rotation-operator`, 각운동량의 교환 관계 `eq-angular-momentum-commutator`, 스칼라·벡터 연산자 `def-vector-operator` `eq-vector-operator-commutator`, 스피너의 회전 `eq-spin-half-rotation`, \(2\pi\) 회전의 부호와 그 관측 `eq-spinor-two-pi`, \(\hbar\)를 되살린 사다리 공식 `eq-angular-momentum-ladder`, 궤도 각운동량의 위치 표현 `eq-orbital-angular-momentum`, 궤도 각운동량이 정수인 이유 `thm-orbital-integer`, 오일러 각 `def-euler-angles`, 회전 행렬 `def-wigner-d-matrix` `eq-wigner-small-d`, \(d^{1/2}\)와 \(d^1\) `eq-d-half` `eq-d-one`, 위그너 공식 `thm-wigner-d-formula`, 직교성 `thm-d-matrix-orthogonality`, 구면 조화 함수와의 관계 `eq-ylm-from-d`, 구면 조화 함수의 회전 `eq-ylm-rotation`, 대칭 팽이의 준위 `eq-symmetric-top-levels`
- **대표 계산**: 벡터 연산자의 교환 관계 \([J_i, V_j] = i\hbar\varepsilon_{ijk}V_k\)를 \(U^\dagger\mathbf VU = R\mathbf V\)에서 · \(\lvert+\rangle\)를 \(y\)축으로 \(\beta\) 돌린 상태와 \(\cos^2(\beta/2)\) · 중성자 간섭계에서 \(2\pi\) 회전의 부호가 보이는 조건 · \(d^1(\beta)\) · 대칭 팽이 \(E = \dfrac{\hbar^2}{2I_\perp}j(j+1) + \dfrac{\hbar^2}{2}\Big(\dfrac1{I_3} - \dfrac1{I_\perp}\Big)k^2\)
- **손 계산·코드**: `calc-d-matrix-spin-one`(\(J_y\)의 3×3 행렬에서 \(e^{-i\beta J_y/\hbar}\)를 닫힌 꼴로. \(\beta = 0.7\)에서 \(d^1_{11} = 0.882421\), \(d^1_{10} = -0.455531\), \(d^1_{1,-1} = 0.117579\), \(d^1_{00} = 0.764842\)) → `code-wigner-d-matrix`(임의의 \(j\)에서 \(J_y\)를 대각화해 \(d^j\). 위그너 공식, 유니타리성, \(d^j(\pi) = (-1)^{j-m}\delta_{m',-m}\), 직교성 적분을 확인) · `calc-ylm-rotation`(\(l = 1\)에서 \(Y_1^m(R^{-1}\hat{\mathbf n}) = \sum_{m'}Y_1^{m'}(\hat{\mathbf n})D^1_{m'm}(R)\)를 \(z\)축 회전과 \(y\)축 \(90°\) 회전으로 확인) → `code-spherical-harmonics-rotation`(\(l = 2\), 오일러 각 \((0.3, 0.7, 1.1)\)에서 같은 식을 수치로. 능동·수동 관례의 시금석)
- **증명 수준**: B — \(D\) 행렬 원소의 직교성(하르 측도의 꼴은 링크, 슈어 보조정리로 유도). C — 페터-바일 정리
- **예제·문제의 방향**: 스핀 1의 슈테른-게를라흐(세 갈래)와 회전, 임의 방향의 스핀 \(j\) 고유 상태, \(J_x\)의 기댓값이 벡터처럼 도는 것, 덧셈 정리를 \(D\)의 유니타리성에서, 이원자 분자의 회전 스펙트럼(학부 12장 `ex-rigid-rotor-levels`). (→ 6장) 두 스핀 ½의 회전
- **경계**: 표현의 분류와 클렙시-고든 급수는 대학원 수리 3장입니다. 여기서는 \(\hbar\)를 되살린 결과를 `box math`로 다시 적고 씁니다. 합성과 텐서 연산자는 6장, 자기장 속 스핀의 동역학은 3·9장입니다. 5-4절의 관례(능동 회전, zyz, 행과 열의 순서)를 첫 절에서 표로 다시 적고 코드로 확인합니다
- **증명·유도 중심**: 아니오

#### 06 각운동량 합성

- **절**: 두 각운동량의 합 · 클렙시-고든 계수의 계산과 대칭성 · 3j 기호와 6j 기호 · 스핀과 궤도의 결합 · 기약 텐서 연산자 · 위그너-에카르트 정리와 사영 정리 · 선택 규칙
- **선수 장**: **05**, 01. 학부 12. **대학원 수리 3장**(클렙시-고든 급수, 계수의 구성, 위그너-에카르트 정리의 증명), 2장(선택 규칙의 군론적 진술)
- **`id`**: 결합 기저 `eq-coupled-basis`, 계수의 점화식 `eq-clebsch-gordan-recursion`, 대칭성 `eq-clebsch-gordan-symmetry`, 3j 기호 `def-three-j-symbol` `eq-three-j-symmetry`, 6j 기호 `def-six-j-symbol`, \(l \otimes \tfrac12\)의 결합 상태 `eq-ls-coupled-states`, 스피너 구면 조화 함수 `eq-spinor-spherical-harmonics`, \(\mathbf L\cdot\mathbf S\)의 고유값 `eq-ls-eigenvalues`, 텐서 연산자(\(\hbar\) 포함) `def-spherical-tensor-operator`, 벡터의 구면 성분 `eq-vector-spherical-components`, 텐서의 곱 `eq-tensor-product-of-tensors`, 3j로 쓴 위그너-에카르트 `eq-wigner-eckart-three-j`, 사영 정리 `thm-projection-theorem`, 란데 \(g\) 인자 `eq-lande-g-factor`, 세 구면 조화 함수의 적분 `eq-gaunt-integral`, 쌍극자 선택 규칙 `thm-dipole-selection-rules`, 사중극 모멘트 `eq-quadrupole-moment`
- **대표 계산**: \(l \otimes \tfrac12\)의 계수 \(\sqrt{(l \pm m + \tfrac12)/(2l+1)}\)(대학원 수리 3장의 \(1 \otimes \tfrac12\) 표를 일반 \(l\)로) · 사영 정리에서 \(g_j = 1 + \dfrac{j(j+1) + s(s+1) - l(l+1)}{2j(j+1)}\) · 쌍극자 전이의 \(\Delta l = \pm1\), \(\Delta m = 0, \pm1\)과 세기의 비
- **손 계산·코드**: `calc-three-j-values`(\(1 \otimes 1\)에서 \(\begin{pmatrix}1&1&2\\0&0&0\end{pmatrix} = \sqrt{2/15}\), \(\begin{pmatrix}1&1&0\\0&0&0\end{pmatrix} = -1/\sqrt3\), \(\begin{pmatrix}1&1&2\\1&-1&0\end{pmatrix} = 1/\sqrt{30}\), \(\begin{pmatrix}1&1&1\\0&0&0\end{pmatrix} = 0\)) → `code-three-j-symbol`(텐서곱 공간에서 \(\mathbf J^2\)을 대각화해 계수를 얻고(대학원 수리 3장 `code-clebsch-gordan`의 방법을 다시 적음) 3j로 바꾸어 대칭성과 직교성을 확인. 검산: `sympy.physics.wigner.wigner_3j`) · `calc-lande-g-factor`(\(2p_{3/2}\): \(\tfrac43\), \(2p_{1/2}\): \(\tfrac23\), \(2s_{1/2}\): 2) → `code-projection-theorem`(\(l = 1 \otimes s = \tfrac12\)의 6차원 공간에서 \(L_z + 2S_z\)를 결합 기저로 옮겨 대각 블록이 \(g_jm\)임을 확인하고, 블록 밖 성분이 0이 아님을 보임. \(l = 2\)로)
- **증명 수준**: B·C — 6j 기호(정의와 세 스핀 ½의 예까지), 9j(이름만)
- **예제·문제의 방향**: 두 스핀 ½과 \(\mathbf S_1\cdot\mathbf S_2\), 세 스핀 ½의 두 가지 결합 순서(6j), 벡터 연산자의 행렬 원소의 비, 전기 사중극 모멘트가 \(j &lt; 1\)에서 0인 이유, 편극된 빛의 \(\Delta m\). (→ 10장) \(n = 2\)의 \(\lvert j, m\rangle\) 상태
- **경계**: 정리의 증명은 대학원 수리 3장입니다. 사쿠라이와 환산 행렬 원소의 규격화가 다르다는 것을 6절에서 표로 밝힙니다(5-4절). 원자에서의 쓰임(미세 구조, 제이만)은 10장, 전이율은 12장입니다
- **증명·유도 중심**: 아니오

#### 07 이산 대칭

- **절**: 대칭, 보존량, 축퇴 · 공간 반전과 패리티 · 패리티 선택 규칙과 패리티 깨짐 · 격자 병진과 블로흐 정리 · 띠와 강결합 모형 · 반유니타리 연산자와 시간 반전 · 크라머스 축퇴
- **선수 장**: **05**, 01, 02. 대학원 수리 1장(\(\mathbb Z_2\), \(\mathbb Z_N\)), 2장(축퇴 정리, 순환군의 표현)
- **`id`**: 대칭과 보존량 `thm-symmetry-conservation`, 위그너의 대칭 정리 `thm-wigner-symmetry`, 패리티 `def-parity-operator` `eq-parity-transformations`, 구면 조화 함수의 패리티 `eq-parity-spherical-harmonics`, 패리티 선택 규칙 `thm-parity-selection-rule`, 이중 우물의 짝·홀 상태 `ex-double-well-parity`, 블로흐 정리 `thm-bloch`, 결정 운동량 `def-crystal-momentum`, 블로흐 함수 `eq-bloch-function`, 델타 빗의 띠 조건 `eq-kronig-penney`, 강결합 띠 `eq-tight-binding-band`, 반유니타리 연산자 `def-antiunitary-operator`, 시간 반전 `def-time-reversal-operator` `eq-time-reversal-transformations` `eq-time-reversal-spin`, \(\Theta^2 = (-1)^{2s}\) `eq-time-reversal-squared`, 크라머스 정리 `thm-kramers-degeneracy`, 실수 파동함수 `thm-time-reversal-real-wavefunction`, 전기 쌍극자 모멘트의 금지 `thm-edm-forbidden`
- **대표 계산**: 패리티로 \(\langle n'l'm'\vert z\vert nlm\rangle\)이 0이 되는 조건 · 델타 빗 \(V = g\sum_n\delta(x - na)\)의 \(\cos Ka = \cos ka + \dfrac{g}{2k}\sin ka\)(산란 단위) · 고리 모양 강결합 사슬 \(E = -2t\cos K\)와 대학원 수리 2장의 \(\mathbb Z_N\) 표현 · 스핀 ½에서 \(\Theta = -i\sigma_y\mathcal K\), \(\Theta^2 = -1\)
- **손 계산·코드**: `calc-kronig-penney-band`(\(g = 3\), \(a = 1\): 첫 띠 \(E \in [2.3800, 9.8696]\), 띠틈 \(5.1808\), 둘째 띠의 아래 끝 \(15.0504\)) → `code-bloch-bands`(평면파 기저 \(e^{i(K + 2\pi n)x}\)에서 해밀토니안을 대각화해 띠 끝을 확인. 넓히기: \(g\)를 키우면 띠가 좁아져 강결합 코사인 띠가 됨) · `calc-kramers-spin-half`(\(\Theta = -i\sigma_y\mathcal K\)로 \(\Theta\lvert+\rangle = \lvert-\rangle\), \(\Theta\lvert-\rangle = -\lvert+\rangle\), \(\langle\psi\vert\Theta\psi\rangle = 0\)) → `code-kramers-degeneracy`(씨앗을 고정한 시간 반전 불변 해밀토니안(스핀 ½ 하나 ⊗ 궤도 3차원: \(H = A + i\sum_kB_k\sigma_k\), \(A\) 실수 대칭, \(B_k\) 실수 반대칭)의 준위가 모두 두 겹임을 확인. 스핀 둘이면 풀리고, 자기장 항을 더하면 풀림)
- **증명 수준**: B — 위그너의 대칭 정리. C — CPT 정리, 공간군
- **예제·문제의 방향**: 암모니아의 반전과 짝·홀 준위, 패리티가 깨진 약한 상호작용(우의 실험, 서술), 유효 질량, 자기장이 시간 반전을 깨는 것, 스핀-궤도 결합이 있어도 크라머스 쌍은 남는 것, 시간 반전과 \(S\) 행렬의 대칭(→ 13장). `[코드]` 코사인 퍼텐셜의 띠
- **경계**: 장론의 \(C\), \(P\), \(T\)는 `qft`입니다. 띠 이론은 블로흐 정리와 두 모형까지입니다. 축퇴 정리의 증명은 대학원 수리 2장에 링크합니다. 5-4절의 위상 관례(사쿠라이와 다름)를 6절에서 `callout warn`으로 밝힙니다
- **증명·유도 중심**: 아니오

#### 08 중심력과 수소 원자

- **절**: 중심력 문제와 지름 방정식 · 자유 입자와 구형 우물 · 쿨롱 문제의 속박 상태 · 수소 원자의 파동함수와 기댓값 · 룽게-렌츠 벡터 · SO(4) 대칭과 n² 축퇴 · 3차원 조화 진동자와 쿨롱 연속 상태
- **선수 장**: **05**, 02, 06. 학부 12·13·16. 대학원 수리 3장(\(\mathfrak{so}(4)\)), 10장(지름 방정식의 경계 조건, 자기수반성), 17장(합류 초기하 함수, 쿨롱 파동함수)
- **`id`**: 지름 방정식 `eq-radial-equation`, 원점의 경계 조건 `eq-radial-boundary-condition`, 자유 지름 해 `eq-free-radial-solutions`, 구형 우물의 속박 조건 `eq-spherical-well-condition`, 보어 반지름과 리드베리 `eq-bohr-radius-rydberg`, 수소의 준위 `eq-hydrogen-levels`, 지름 함수 `eq-hydrogen-radial-functions`, 기댓값 \(\langle r^k\rangle\) `eq-hydrogen-expectation-values`, 비리얼 정리 `thm-virial`, 룽게-렌츠 벡터 `def-runge-lenz-vector`, 그 교환 관계 `eq-runge-lenz-commutators`, \(\mathbf A^2\)의 식 `eq-runge-lenz-square`, 숨은 \(SO(4)\) 대칭 `thm-hydrogen-so4`, 대수에서 얻은 준위 `eq-hydrogen-so4-levels`, 3차원 진동자의 축퇴 `eq-isotropic-oscillator-degeneracy`, 쿨롱 연속 상태 `eq-coulomb-continuum`
- **대표 계산**: 수소의 준위 \(E_n = -\mathrm{Ry}/n^2\)을 지름 방정식에서(풀이의 수학은 학부 13장과 대학원 수리 17장 `calc-hydrogen-kummer`에 링크하고, 여기서는 눈금, 경계 조건, 물리를 씀) · \(\langle r\rangle\), \(\langle1/r\rangle\), \(\langle1/r^2\rangle\), \(\langle1/r^3\rangle\)(10장이 씀) · \(\mathbf M = \tfrac12(\mathbf L + \mathbf K)\), \(\mathbf N = \tfrac12(\mathbf L - \mathbf K)\)가 두 벌의 \(\mathfrak{su}(2)\)이고 \(\mathbf M^2 = \mathbf N^2\)에서 \(n = 2\mu + 1\), 축퇴 \(n^2\)
- **손 계산·코드**: `calc-hydrogen-expectation`(원자 단위, \(2p\): \(\langle r\rangle = 5\), \(\langle1/r\rangle = \tfrac14\), \(\langle1/r^2\rangle = \tfrac1{12}\), \(\langle1/r^3\rangle = \tfrac1{24}\). \(1s\): \(\langle r\rangle = \tfrac32\)) → `code-radial-schrodinger`(지름 방정식을 차분 행렬로 대각화: \(l = 0, 1, 2\)에서 \(E_n = -1/2n^2\)과 위 기댓값. 넓히기: 가려진 쿨롱 \(-e^{-r/D}/r\)에서 \(2s\)와 \(2p\)가 갈라짐 — 숨은 대칭이 \(1/r\)에만 있다는 수치 증거) · `calc-runge-lenz-n2`(\(n = 2\) 껍질에서 \(K_z\)가 \(2s\)와 \(2p_0\)을 섞고 그 고유값이 \(\pm\hbar\)임을 \(\mathbf M\), \(\mathbf N\)의 스핀 ½ 둘로. 행렬 원소의 크기 \(\lvert\langle2s\vert K_z\vert2p_0\rangle\rvert = \hbar\). 부호는 위상 관례에 따르므로 파동함수 적분으로 정함 — 기획 때는 대수로만 확인) → `code-runge-lenz-algebra`(SymPy로 위치 표현의 미분 연산자를 시험 함수에 작용시켜 \([H, \mathbf A] = 0\), \(\mathbf A\cdot\mathbf L = 0\), \(\mathbf A^2 = \kappa^2 + \tfrac{2H}{m_e}(\mathbf L^2 + \hbar^2)\)를 확인. \(n = 2, 3\) 껍질의 행렬로 \(\mathfrak{so}(4)\) 교환 관계)
- **증명 수준**: B·C 없음
- **예제·문제의 방향**: 원심 장벽, 무한 구형 우물(학부 13장 `ex-spherical-well`), 수소꼴 이온과 환산 질량, 뮤온 원자, 고전 케플러 궤도의 이심률 벡터, 포물선 좌표의 상태가 \(K_z\)의 고유 상태임(→ 10장의 슈타르크 효과), 3차원 진동자의 \(SU(3)\) 대칭. (→ 14장) 구형 우물의 첫 속박 상태가 생기는 깊이
- **경계**: 방정식의 풀이법(프로베니우스, 라게르, 쿠머)은 앞 책에 있습니다. 다시 풀지 않고 결과를 `box math`로 적습니다. 미세 구조는 10장, 연속 상태의 산란은 13·14장, 상대론적 수소는 17장입니다. \(\mathbf K\)의 대수가 로런츠 대수와 부호 하나만 다르다는 것을 `callout tip`으로 적습니다(\([K_i, K_j] = +i\hbar\varepsilon_{ijk}L_k\))
- **증명·유도 중심**: 아니오

#### 09 전자기장 속 입자

- **절**: 최소 결합과 게이지 변환 · 균일한 자기장과 란다우 준위 · 란다우 준위의 축퇴 · 아하로노프-봄 효과 · 자기 단극과 전하 양자화 · 스핀과 파울리 방정식 · 단열 변화와 베리 위상
- **선수 장**: 02, 03, 04, 05. 학부 21. **대학원 수리 9장**(게이지 퍼텐셜, 홀로노미, 디랙 양자화, 베리 접속을 다시 유도하지 않음)
- **`id`**: 최소 결합 해밀토니안 `eq-minimal-coupling-hamiltonian`, 운동 운동량 `eq-kinetic-momentum`, 슈뢰딩거 방정식의 게이지 공변성 `thm-gauge-covariance-schrodinger`, 파동함수의 게이지 변환 `eq-gauge-transformation-wavefunction`, 게이지 불변인 흐름 `eq-probability-current-gauge`, 란다우 준위 `eq-landau-levels`, 자기 길이 `def-magnetic-length`, 축퇴 `eq-landau-degeneracy`, 란다우 게이지의 상태 `eq-landau-gauge-states`, 대칭 게이지의 가장 낮은 준위 `eq-symmetric-gauge-lll`, 플럭스 양자 `def-flux-quantum`, 아하로노프-봄 위상 `eq-aharonov-bohm-phase-shift`, 플럭스가 꿰인 고리의 준위 `eq-aharonov-bohm-ring`, 디랙 양자화 조건(SI) `eq-dirac-quantization-si`, 스핀 자기 모멘트 `eq-spin-magnetic-moment`, 파울리 해밀토니안 `eq-pauli-hamiltonian`, 단열 위상 `thm-adiabatic-berry-phase`, 스핀의 베리 위상 `eq-berry-phase-spin`
- **대표 계산**: \(a = \dfrac{l_B}{\sqrt2\hbar}(\pi_x + i\pi_y)\)로 란다우 준위를 대수적으로(전하의 부호에 따라 \(a\)와 \(a^\dagger\)가 바뀌는 것을 밝힘) · \(B = 1\) T의 전자: \(\hbar\omega_c = 1.1577\times10^{-4}\) eV(\(1.343\) K), \(l_B = 25.66\) nm, 넓이당 상태 수 \(eB/h = 2.418\times10^{14}\) m\(^{-2}\) · 플럭스가 꿰인 고리 \(E_n = \dfrac{\hbar^2}{2MR^2}\Big(n - \dfrac{q\Phi}{2\pi\hbar}\Big)^2\) · \((\boldsymbol\sigma\cdot\boldsymbol\pi)^2 = \boldsymbol\pi^2 - q\hbar\,\boldsymbol\sigma\cdot\mathbf B\)에서 \(g = 2\)
- **손 계산·코드**: `calc-landau-level-numbers`(위의 숫자 넷과 \(\Phi_0 = h/e = 4.1357\times10^{-15}\) Wb. 넓이 \(1\ \mu\mathrm m^2\)에 약 242개) → `code-landau-gauge-levels`(란다우 게이지에서 \(k_y\)를 고정한 1차원 문제를 sinc 격자로 대각화: 준위 \(\hbar\omega_c(n + \tfrac12)\)이 \(k_y\)와 무관하고 중심이 \(k_y\)에 비례해 옮겨감(부호는 전하의 부호에 따름). 넓히기: 벽을 세우면 가장자리에서 준위가 \(k_y\)에 기댐) · `calc-aharonov-bohm-ring`(\(q\Phi/2\pi\hbar = \tfrac14\): \(\hbar^2/2MR^2\) 단위로 \(\tfrac1{16}, \tfrac9{16}, \tfrac{25}{16}\). 플럭스를 정수만큼 바꾸면 스펙트럼이 같음) → `code-aharonov-bohm-ring`(자리 \(N\)개의 고리에 파이얼스 위상을 넣어 대각화. 위상을 결합 하나에 몰아도 스펙트럼이 같음(게이지 불변), 플럭스에 대한 주기성, 지속 전류 \(-\partial E_0/\partial\Phi\))
- **증명 수준**: B — 단열 정리(증명은 12장). C — 정수 양자 홀 효과
- **예제·문제의 방향**: 균일한 전기장을 두 게이지로, 대칭 게이지와 각운동량, 인도 중심의 비가환성 \([X, Y] = \mp il_B^2\)(부호는 전하), 아하로노프-봄 산란은 이름만, 초전도 고리의 \(h/2e\), 자기장 속 스핀의 세차와 베리 위상 \(-m\Omega\). (→ 10장) 제이만 항. (→ 대학원 수리 21장) 란다우 준위의 열 대각합 `ex-landau-levels-heat-trace`
- **경계**: 단위는 SI입니다(5-2절). 맥스웰 방정식과 로런츠 힘, 고전 라그랑지안 \(L = \tfrac12m\dot{\mathbf r}^2 + q\dot{\mathbf r}\cdot\mathbf A - q\phi\)는 `box math`로 한 번 적습니다. 올다발의 말은 쓰지 않고 대학원 수리 9장에 링크합니다. 원자 속의 자기장 효과는 10장, 단열 정리의 증명은 12장입니다
- **증명·유도 중심**: 아니오

### 3부 근사법

#### 10 시간 무관 섭동론

- **절**: 레일리-슈뢰딩거 섭동론 · 비조화 진동자와 급수의 발산 · 축퇴가 있을 때 · 슈타르크 효과와 편극률 · 미세 구조 · 제이만 효과와 초미세 구조
- **선수 장**: **06**, **08**, 03, 09. 대학원 수리 2장(축퇴와 블록), 5장(토머스 세차의 \(\tfrac12\)), 14장(최적 절단, 보렐 합)
- **`id`**: 1차·2차 에너지 보정 `eq-perturbation-first-order` `eq-perturbation-second-order`, 1차 상태 보정 `eq-perturbation-state-first-order`, 모든 차수의 점화식 `thm-rayleigh-schrodinger-recursion`, 비조화 진동자의 급수 `eq-anharmonic-series`, 준위의 1차 이동 `eq-anharmonic-level-shift`, 계수의 증가 `eq-anharmonic-large-order`, 축퇴 섭동론 `thm-degenerate-perturbation`, 영년 방정식 `eq-secular-equation`, 2차 유효 해밀토니안 `eq-effective-hamiltonian-second-order`, 선형 슈타르크 효과 `eq-stark-linear`, 수소의 편극률 `eq-hydrogen-polarizability`, 미세 구조의 세 항 `eq-fine-structure-hamiltonian`, 미세 구조의 이동 `eq-fine-structure-shift`, 약한 장의 제이만 효과 `eq-zeeman-weak`, 파셴-바크 극한 `eq-paschen-back`, 초미세 갈라짐 `eq-hyperfine-splitting`
- **대표 계산**: 꿰는 예의 \(E_0 = \tfrac12 + \tfrac34g - \tfrac{21}8g^2 + \cdots\)와 그 발산(계수가 \(\sim(-3)^nn!\)처럼 자람. 정확한 꼴은 대학원 수리 14장의 `callout`에 있는 벤더-우의 결과) · \(n = 2\)의 선형 슈타르크 효과 \(\pm3ea_0\mathcal E\) · 미세 구조 \(E_{nj}^{\mathrm{fs}} = -\dfrac{\alpha^2\,\mathrm{Ry}}{n^3}\Big(\dfrac{1}{j + \frac12} - \dfrac{3}{4n}\Big)\): 세 항(상대론적 운동 에너지, 스핀-궤도, 다윈)을 더하면 \(l\)이 사라짐
- **손 계산·코드**: `calc-anharmonic-second-order`(\(x^4\lvert0\rangle = \tfrac14\big(3\lvert0\rangle + 6\sqrt2\lvert2\rangle + 2\sqrt6\lvert4\rangle\big)\)에서 1차 \(\tfrac34\), 2차 \(-\big(\tfrac{9/2}{2} + \tfrac{3/2}{4}\big) = -\tfrac{21}8\)) → `code-rayleigh-schrodinger-series`(유리수 점화식으로 계수 \(\tfrac12, \tfrac34, -\tfrac{21}8, \tfrac{333}{16}, -\tfrac{30885}{128}, \ldots\)를 높은 차수까지. 이웃한 계수의 비가 \(-3n\)에 가까워짐. \(g = 0.1\)에서 부분합이 2차(0.5488)와 3차(0.5696)에서 정확한 값 0.5591463에 가장 가깝고(오차 약 0.010) 그 뒤로 멀어짐. 3초 안에 끝나는 차수까지만) · `calc-stark-n2`(\(\langle2s\vert z\vert2p_0\rangle = -3a_0\), 고유값 \(0, 0, \pm3ea_0\mathcal E\). \(\mathcal E = 10^7\) V/m에서 \(1.5875\times10^{-3}\) eV) → `code-stark-hydrogen`(SymPy로 수소 파동함수의 \(z\) 행렬 원소를 적분해 \(n = 2\)를 확인하고 \(n = 3\)으로: \(0, \pm\tfrac92, \pm9\) (\(ea_0\mathcal E\) 단위). 검산: `sympy.physics.hydrogen`) · `calc-fine-structure-n2`(\(2p_{1/2}\)·\(2s_{1/2}\): \(-5.660\times10^{-5}\) eV, \(2p_{3/2}\): \(-1.132\times10^{-5}\) eV, 갈라짐 \(4.528\times10^{-5}\) eV \(= 10.949\) GHz. \(1s\): \(-1.811\times10^{-4}\) eV) → `code-zeeman-crossover`(\(2p\)의 6차원 공간에서 \(\xi\,\mathbf L\cdot\mathbf S + \mu_BB(L_z + 2S_z)/\hbar\)를 대각화: \(B = 0\)에서 위 갈라짐, 약한 장에서 란데 기울기, 강한 장에서 파셴-바크. \(\mu_BB = 5.788\times10^{-5}\) eV/T)
- **증명 수준**: B — 급수가 발산하는 이유(\(g &lt; 0\)에서 바닥 상태가 없음), 큰 차수 거동(대학원 수리 14장에 링크). C — 수렴 반경의 일반론
- **예제·문제의 방향**: 두 준위의 정확한 풀이와 전개의 수렴 반경, 유한한 핵의 크기, 판데르발스 힘의 \(1/R^6\), 2차 섭동이 바닥 에너지를 낮춤, 파동함수 재규격화 \(Z = \lvert\langle n^{(0)}\vert n\rangle\rvert^2\)(→ 19장), 21 cm 선(선도 차수 \(5.877\times10^{-6}\) eV \(= 1421.2\) MHz. 측정값은 집필자가 확인해 적음). `[코드]` 파데 근사로 발산하는 급수에서 값을 되찾기(대학원 수리 14장 `code-zero-dim-phi4-borel`의 방법)
- **경계**: 스핀-궤도 항의 \(\tfrac12\)은 대학원 수리 5장 `eq-spin-orbit-thomas`에 링크하고, 디랙 방정식에서의 유도는 17장입니다. 램 이동은 `callout deep`입니다. 편극률의 바닥 상태 이동 \(-2.315\times10^{-8}\) eV(\(10^7\) V/m)를 숫자 예로 씁니다. 변분은 11장입니다
- **증명·유도 중심**: 아니오

#### 11 변분법과 WKB

- **절**: 변분 원리 · 헬륨 원자의 바닥 상태 · 선형 변분법 · WKB 근사와 연결 공식 · 보어-조머펠트 양자화 · 터널링과 준안정 상태
- **선수 장**: **08**, 02, 10. 학부 12·16. **대학원 수리 16장**(WKB 해, 연결 공식, 양자화 조건, 터널링 공식을 다시 유도하지 않음), 15장(에어리 함수)
- **`id`**: 변분 원리 `thm-variational-principle`, 헬만-파인만 정리 `thm-hellmann-feynman`, 헬륨의 해밀토니안 `eq-helium-hamiltonian`, 1차 섭동 값 `eq-helium-first-order`, 변분 값 `eq-helium-variational`, 리츠의 선형 변분법 `thm-ritz-linear-variation`, 일반화 고유값 문제 `eq-generalized-eigenvalue-problem`, 최소-최대 원리 `thm-min-max`, 수소 분자 이온의 LCAO 에너지 `eq-h2plus-lcao`, 물리 문제의 WKB 파동함수 `eq-wkb-wavefunction-qm`, 양자화 조건 `eq-bohr-sommerfeld-qm`, 랭어 보정 `eq-langer-correction`, 장벽의 투과 계수 `eq-wkb-tunneling-probability`, 준안정 상태의 붕괴율 `eq-gamow-decay-rate`, 가이거-너톨 관계 `eq-geiger-nuttall`
- **대표 계산**: 헬륨: 1차 섭동 \(-74.83\) eV, 가려진 전하 \(Z' = \tfrac{27}{16}\)의 변분 값 \(-\tfrac{729}{256}E_h = -77.49\) eV(측정값은 약 \(-79.0\) eV. 집필자가 NIST에서 확인해 적음) · 꿰는 예의 가우스 변분(8절 머리 표) · 바닥에서 튀는 입자의 WKB 준위와 에어리 영점 · 알파 붕괴의 가모프 인자(대학원 수리 16장 `ex-gamow-factor`를 붕괴율과 가이거-너톨 관계로 이음)
- **손 계산·코드**: `calc-helium-variational`(\(\langle H\rangle(Z') = Z'^2 - 4Z' + \tfrac58Z'\) (하트리), 최소 \(Z' = \tfrac{27}{16}\), \(E = -\tfrac{729}{256}\)) → `code-helium-variational`(SymPy로 \(\langle1/r_{12}\rangle = \tfrac58Z'\)을 지름 적분으로 직접 계산하고 최소화. 넓히기: H\(^-\)에서 \(-(\tfrac{11}{16})^2 = -0.472656 > -0.5\)라 이 시험 함수로는 속박을 보이지 못함, Li\(^+\)) · `calc-gaussian-trial-hydrogen`(시험 함수 \(e^{-\alpha r^2}\): \(E(\alpha) = \tfrac32\alpha - 2\sqrt{2\alpha/\pi}\), 최소 \(\alpha = \tfrac{8}{9\pi}\), \(E = -\tfrac{4}{3\pi} = -0.424413\)) → `code-linear-variation`(가우스 함수 여럿의 겹침 행렬과 해밀토니안 행렬을 닫힌 식으로 만들어 일반화 고유값 문제를 \(S^{-1/2}\)로 직접 풂. 함수 수를 늘리면 \(-0.5\)에 위에서 다가가고 들뜬 상태의 위쪽 한계도 함께 나옴) · `calc-wkb-linear-potential`(\(V = Fx\) (\(x > 0\)), 벽: \(E_n = \big[\tfrac{3\pi}{2}(n - \tfrac14)\big]^{2/3}\) (\((\hbar^2F^2/2m)^{1/3}\) 단위). \(n = 1, 2, 3\): \(2.320251, 4.081810, 5.517164\). 정확한 값(에어리 영점) \(2.338107, 4.087949, 5.520560\)) → `code-wkb-quantization`(전환점과 작용 적분을 수치로 구해 일반 퍼텐셜의 WKB 준위. 위 값을 확인하고 꿰는 예(\(g = 0.1, 1\))와 모스 퍼텐셜(WKB가 정확)을 대각화와 비교)
- **증명 수준**: B — 최소-최대 원리(들뜬 상태의 한계). C — 본-오펜하이머 근사의 정당화
- **예제·문제의 방향**: 델타 우물과 가우스 시험 함수, 어떤 얕은 1차원 우물에도 속박 상태가 있음(변분 증명), 수소 분자 이온(LCAO의 평형 거리 약 \(2.49\,a_0\), 결합 에너지 약 \(1.76\) eV. 기획 때 닫힌 식으로 확인), 지름 문제의 랭어 보정과 수소 준위, 장 방출, 중력장 속의 중성자(학부 12장 `ex-neutron-gravity-states`). (→ 18장) 이중 우물의 갈라짐
- **경계**: 4·5절은 대학원 수리 16장의 공식을 `box math`로 다시 적고 물리 조건(어느 쪽이 아는 쪽인가, 벽에서의 위상)과 응용에 집중합니다. 이중 우물의 갈라짐은 인용만 하고 18장이 순간자로 다시 얻습니다. 하트리-폭은 16장입니다
- **증명·유도 중심**: 아니오

#### 12 시간 의존 섭동론

- **절**: 상호작용 묘사와 다이슨 급수 · 전이 확률과 조화 섭동 · 페르미 황금률 · 빛과 원자: 전기 쌍극자 근사 · 자발 방출과 선폭 · 갑작스러운 변화 · 단열 정리와 란다우-제너 전이
- **선수 장**: **03**, 06, 08, 09. 학부 13·19. 대학원 수리 13장(다이슨 급수), 9장(베리 위상)
- **`id`**: 다이슨 급수(물리 꼴) `eq-dyson-series-qm`, 1차 전이 진폭 `eq-transition-amplitude-first-order`, 조화 섭동의 전이 확률 `eq-transition-probability-harmonic`, 페르미 황금률 `thm-fermi-golden-rule`, 자유 입자의 상태 밀도 `eq-density-of-states-free`, 전기 쌍극자 상호작용 `eq-electric-dipole-interaction`, 흡수율 `eq-absorption-rate`, 아인슈타인 계수 `eq-einstein-coefficients`, 자발 방출률 `eq-spontaneous-emission-rate`, 지수 붕괴와 로런츠 선 모양 `eq-decay-lorentzian`, 갑작스러운 근사 `eq-sudden-approximation`, 단열 정리 `thm-adiabatic`, 단열 조건 `eq-adiabatic-condition`, 란다우-제너 공식 `eq-landau-zener`
- **대표 계산**: 황금률을 \(\sin^2(\omega t/2)/\omega^2 \to \tfrac{\pi t}{2}\delta(\omega)\)에서 유도하고 성립 조건(시간의 두 한계)을 적음 · 황금률로 다시 얻는 보른 단면적(상태 밀도 \(d^3k/(2\pi)^3\), 흐름 \(\hbar k/m\). 13장과 같은 식) · 수소 \(2p \to 1s\): \(A = \dfrac{\omega^3\lvert\mathbf d\rvert^2}{3\pi\varepsilon_0\hbar c^3} = 6.268\times10^8\) s\(^{-1}\), 수명 \(1.595\) ns · 란다우-제너: \(H = \begin{pmatrix}vt/2 & \Delta\\ \Delta & -vt/2\end{pmatrix}\)에서 원래 상태에 남을 확률 \(e^{-2\pi\Delta^2/\hbar v}\)
- **손 계산·코드**: `calc-hydrogen-2p-lifetime`(\(\langle100\vert z\vert210\rangle = \tfrac{2^7\sqrt2}{3^5}a_0 = 0.744936\,a_0\), \(\hbar\omega = \tfrac34\mathrm{Ry}\), \(A = \tfrac{4\alpha\omega^3}{3c^2}\lvert\mathbf r_{fi}\rvert^2\)) → `code-dipole-transitions`(SymPy로 수소의 쌍극자 행렬 원소와 \(A\) 계수: \(2p \to 1s\)를 확인하고 \(3p \to 1s\), \(3s \to 2p\), \(3d \to 2p\)로. 선택 규칙으로 0이 되는 것도 적분으로 확인) · `calc-sudden-tritium`(삼중수소의 베타 붕괴: \(Z = 1\)의 \(1s\)가 \(Z = 2\)의 \(1s\)에 남을 확률 \(\big(\tfrac{16\sqrt2}{27}\big)^2 = \tfrac{512}{729} = 0.702332\)) → `code-landau-zener`(`data-check="calc-sudden-tritium eq-landau-zener"`. 두 준위 슈뢰딩거 방정식을 수치 적분: \(\Delta = 0.5\), \(v = 1\)에서 \(e^{-\pi/2} = 0.207880\)(구간이 유한하면 진동하며 다가감. \(\lvert t\rvert \le 200\)에서 0.206). \(v \to \infty\)는 갑작스러운 극한, \(v \to 0\)은 단열 극한. 이어서 겹침 적분 \(\tfrac{512}{729}\)를 수치로)
- **증명 수준**: B — 란다우-제너 공식(포물 기둥 함수로 푸는 길을 밝히고 수치로 확인), 단열 오차의 한계. C — 자발 방출의 양자론(위그너-바이스코프)
- **예제·문제의 방향**: 가우스 펄스를 받은 진동자, 공명에서의 라비 진동(3장)과 섭동의 한계, 광전 효과의 각 분포, \(2s\) 상태가 오래 사는 이유, 선폭과 수명의 관계, 팽창하는 상자, 돌아가는 자기장 속 스핀과 베리 위상(→ 9장). (→ 『양자장론』 6장) 다이슨 급수의 2차 항
- **경계**: 빛은 고전 장입니다(SI, \(-\mathbf d\cdot\mathbf E\)). 광자와 자발 방출의 제대로 된 유도는 `qft`입니다. **플랑크 분포는 18장에서 유도한다고 밝히고 식만 씁니다.** 베리 위상의 기하는 9장과 대학원 수리 9장에 있고, 이 장은 단열 정리의 증명에서 그 위상이 나오는 자리를 보입니다
- **증명·유도 중심**: 아니오

### 4부 산란

#### 13 산란 이론

- **절**: 산란 실험과 단면적 · 리프만-슈윙거 방정식과 산란 진폭 · 보른 근사 · 보른 급수와 근사의 타당성 · T 연산자, S 연산자, 광학 정리 · 쿨롱 산란 · 아이코날 근사
- **선수 장**: 02, 03. 학부 15·20. **대학원 수리 13장**(리프만-슈윙거 방정식의 구조, \(T\) 연산자, 노이만 급수의 수렴), 12장(\(E \pm i0\)), 17장(쿨롱 파동함수)
- **`id`**: 미분 단면적 `def-differential-cross-section`, 산란 진폭과 점근 꼴 `def-scattering-amplitude` `eq-scattering-asymptotic-form`, 3차원의 나가는 그린 함수 `eq-outgoing-green-function-3d`, 진폭과 \(T\) 행렬 원소 `eq-scattering-amplitude-t-matrix`, 보른 진폭 `eq-born-amplitude` `eq-born-central-potential`, 유카와 퍼텐셜 `eq-yukawa-born`, 러더퍼드 단면적 `eq-rutherford-cross-section`, 형상 인자 `def-form-factor`, 보른 근사의 조건 `eq-born-validity`, \(S\) 연산자 `def-s-operator`, 유니타리 관계 `eq-unitarity-relation`, 광학 정리 `thm-optical-theorem`, 쿨롱 진폭 `eq-coulomb-amplitude`, 아이코날 진폭 `eq-eikonal-amplitude`
- **대표 계산**: 리프만-슈윙거 방정식의 점근 꼴에서 \(f = -\tfrac{m}{2\pi\hbar^2}\langle\mathbf k'\vert V\vert\psi^+\rangle\) · 유카와 퍼텐셜 \(V = g\,e^{-\mu r}/r\)의 보른 진폭과 \(\mu \to 0\)의 러더퍼드 단면적 · 유니타리성에서 광학 정리 · 2차 보른 항까지 넣어 광학 정리가 차수마다 맞음을 확인
- **손 계산·코드**: `calc-yukawa-born`(산란 단위: \(f = -\dfrac{g}{q^2 + \mu^2}\), \(\sigma = \dfrac{4\pi g^2}{\mu^2(4k^2 + \mu^2)}\). \(g = 0.5\), \(\mu = 1\), \(k = 2\)에서 \(\sigma = 0.184800\)) → `code-born-cross-section`(지름 적분을 수치로 해서 임의의 중심 퍼텐셜의 보른 진폭과 전체 단면적. 유카와의 닫힌 꼴을 확인하고 가우스 퍼텐셜, 구형 우물로. 우물은 14장의 정확한 부분파 합과 견줄 수 있게 \(K_0\), \(a\)를 14장과 같게) · `calc-delta-shell-amplitude`(델타 껍질 \(V = g\,\delta(r - a)\)의 s파: 리프만-슈윙거 방정식이 대수 방정식이 되어 \(f_0 = -\dfrac{g\sin^2ka/k^2}{1 + (g/k)\,e^{ika}\sin ka}\). 분자가 보른 항이고 분모가 급수 전체의 합. \(\operatorname{Im}f_0 = k\lvert f_0\rvert^2\)) → `code-lippmann-schwinger-radial`(s파 리프만-슈윙거 방정식을 니스트룀 방법(대학원 수리 13장 `eq-nystrom-system`)으로 풀어 매끄러운 퍼텐셜의 \(f_0\). 델타 껍질을 좁은 가우스 껍질의 극한으로 확인하고, 보른 급수가 수렴하는 \(g\)의 범위를 수치로)
- **증명 수준**: B — 뫼러 연산자와 \(S\)의 유니타리성(조건: \(r^{-1}\)보다 빨리 줄어드는 퍼텐셜), 쿨롱 진폭의 정확한 꼴. C — 여러 채널, 역산란
- **예제·문제의 방향**: 1차원의 \(S\) 행렬(2장 8절)을 같은 말로, 실험실계와 질량 중심계, 원자의 형상 인자와 전자 산란, 보른 근사가 끌어당김과 밀어냄을 구별하지 못함, 구형 우물의 보른 단면적, 아이코날로 단단한 구의 \(2\pi a^2\). (→ 『양자장론』 6장) \(S = 1 - 2\pi i\,\delta(E - H_0)\,T\)와 장론의 \(\mathcal M\)
- **경계**: 적분 방정식의 수학은 대학원 수리 13장입니다. 부분파, 위상 이동, 공명은 14장, 동일 입자의 산란은 15장입니다. 켓과 진폭의 규격화가 사쿠라이와 다르다는 것을 2절에서 `callout warn`으로 밝힙니다(5-5절). 쿨롱은 긴 거리 퍼텐셜이라 점근 꼴에 로그 위상이 붙는다는 것을 6절에서 대학원 수리 17장에 링크해 밝힙니다
- **증명·유도 중심**: 아니오

#### 14 부분파와 공명

- **절**: 부분파 전개 · 위상 이동의 계산 · 낮은 에너지: 산란 길이와 유효 범위 · 속박 상태와 S 행렬의 극 · 공명과 브라이트-위그너 공식 · 요스트 함수와 레빈슨 정리 · 시간 지연과 붕괴
- **선수 장**: **13**, 05, 08. 학부 12·13·19. 대학원 수리 11장(분해능의 극, 둘째 시트), 13장(\(T\)의 극), 16장(터널링), 17장(푀슐-텔러)
- **`id`**: 평면파의 부분파 전개 `eq-plane-wave-expansion`, 부분파 진폭 `eq-partial-wave-amplitude`, 부분파 단면적 `eq-partial-wave-cross-section`, 유니타리 한계 `eq-partial-wave-unitarity`, 위상 이동의 맞춤 조건 `eq-phase-shift-matching`, 단단한 구 `eq-hard-sphere-phase-shifts`, 산란 길이 `def-scattering-length`, 유효 범위 전개 `eq-effective-range-expansion`, 구형 우물의 산란 길이 `eq-square-well-scattering-length`, 속박 상태와 극 `thm-s-matrix-poles`, 얕은 속박 상태와 산란 길이 `eq-bound-state-scattering-length`, 공명의 위상 이동 `eq-resonance-phase-shift`, 브라이트-위그너 공식 `eq-breit-wigner`, 요스트 함수 `def-jost-function`, 레빈슨 정리 `thm-levinson`, 위그너의 시간 지연 `eq-wigner-time-delay`
- **대표 계산**: 구형 우물의 s파 위상 이동과 산란 길이 \(a_s = a\big(1 - \tfrac{\tan K_0a}{K_0a}\big)\): 깊이를 키우면 \(K_0a = \pi/2\)에서 발산하고 속박 상태가 생김 · 중양성자: 결합 에너지 \(2.2246\) MeV에서 \(\kappa = 0.2316\) fm\(^{-1}\), \(1/\kappa = 4.318\) fm. 유효 범위 \(1.75\) fm을 넣으면 \(a_s = 5.415\) fm(유효 범위와 측정된 산란 길이는 문헌 값이라 집필자가 출처를 확인) · 델타 껍질의 공명: 극의 위치와 폭
- **손 계산·코드**: `calc-square-well-scattering-length`(산란 단위, \(a = 1\). \(K_0 = 1\): \(a_s = -0.557408\). \(K_0 = 2\): \(a_s = 2.092520\), 속박 상태 \(\kappa = 0.638045\)(\(E = -0.407101\)), 유효 범위 \(r_e = 0.804400\), \(1/a_s = 0.477893\) 대 \(\kappa - \tfrac12r_e\kappa^2 = 0.474309\)) → `code-phase-shifts`(지름 방정식을 바깥으로 적분해 로그 도함수를 구면 베셀 함수에 맞춤. 구형 우물의 닫힌 꼴을 확인. 단단한 구 \(ka = 1\): \(\delta_0 = -1\), \(\delta_1 = -0.214602\), \(\delta_2 = -0.017206\), \(l \le 3\)의 합 \(\sigma/\pi a^2 = 3.382438\). 넓히기: 깊이에 따른 \(\delta_0(k \to 0)\)이 속박 상태 수 × \(\pi\)) · `calc-delta-shell-resonance`(\(V = g\,\delta(r - a)\), \(g = 10\), \(a = 1\). 요스트 함수 \(\mathcal F_0(k) = 1 + \tfrac gke^{ika}\sin ka\). 벽이 뚫리지 않으면 \(k = n\pi\). 첫 극 \(k = 2.877577 - 0.066511i\), \(E_r = 8.2760\), \(\Gamma = 0.7656\). 둘째 극 \(5.841380 - 0.206480i\)) → `code-s-matrix-poles`(`mpmath.findroot`로 극을 찾고 \(\sin^2\delta_0\)의 봉우리(\(k \approx 2.840\))와 브라이트-위그너 꼴을 비교. 봉우리가 \(E_r\)에서 조금 어긋나는 것은 배경 위상 때문. \(g\)를 키우면 폭이 줄어듦. \(g &lt; 0\)이면 극이 양의 허수축으로 올라가 속박 상태가 됨)
- **증명 수준**: B — 유효 범위 전개의 일반 증명, 레빈슨 정리(조건: \(\int_0^\infty r\lvert V\rvert\,dr &lt; \infty\), 문턱에 영에너지 공명이 없을 것), \(S_l(k)\)의 해석성(조건: 지수적으로 줄어드는 퍼텐셜). C — 레제 극, 분산 관계
- **예제·문제의 방향**: 낮은 에너지에서 \(\delta_l \sim k^{2l+1}\), 람자우어-타운센드 효과, 가상 상태(중성자-양성자 단일항), 원심 장벽 뒤의 공명과 WKB 폭(대학원 수리 16장 `eq-wkb-tunneling`), 푀슐-텔러 퍼텐셜의 반사 없는 경우(대학원 수리 17장), 그림자 산란. (→ 『양자장론』 12장) 산란 길이 하나로 낮은 에너지 물리를 모두 적는 것
- **경계**: 리프만-슈윙거 방정식은 13장입니다. 여기서는 지름 방정식에서 직접 풉니다. 쿨롱 위상 이동은 대학원 수리 17장에 링크합니다. 동일 입자의 부분파(짝·홀 \(l\))는 15장입니다. 5-5절의 부호 관례(산란 길이, 요스트 함수)를 3절과 6절에서 밝힙니다
- **증명·유도 중심**: 아니오

### 5부 동일 입자와 상대론으로

#### 15 동일 입자

- **절**: 구별할 수 없는 입자와 교환 · 대칭화 공준 · 두 전자: 스핀과 교환 상호작용 · 헬륨의 들뜬 상태 · 동일 입자의 산란 · 여러 입자: 슬레이터 행렬식 · 자유 페르미 기체
- **선수 장**: 01, 06, 08, 11, 13. 대학원 수리 1장(순열의 부호, 슬레이터 행렬식), 2장(대칭·반대칭 사영), 3장(단일항과 삼중항)
- **`id`**: 공준 `post-symmetrization`. 교환 연산자 `def-exchange-operator`, 대칭화·반대칭화 사영 `def-symmetrizer-antisymmetrizer`, 파울리 배타 원리 `thm-pauli-exclusion`, 두 전자의 공간·스핀 상태 `eq-two-electron-states`, 직접 적분과 교환 적분 `eq-direct-integral` `eq-exchange-integral`, 교환 적분은 음이 아님 `thm-exchange-integral-positive`, 스핀으로 쓴 교환 상호작용 `eq-exchange-spin-form`, 헬륨 \(1s2s\)의 갈라짐 `eq-helium-1s2s-splitting`, 동일 입자의 단면적 `eq-identical-scattering-cross-section`, \(N\)입자 슬레이터 상태 `def-slater-determinant-state`, 페르미 파수와 에너지 `eq-fermi-wavevector` `eq-fermi-energy`, 바닥 상태의 에너지 `eq-fermi-gas-energy`, 축퇴 압력 `eq-degeneracy-pressure`, 교환 구멍 `eq-exchange-hole`
- **대표 계산**: 두 전자의 스핀 단일항·삼중항과 공간 대칭성의 짝짓기 · 헬륨 \(1s2s\): \(E = E^{(0)} + J \pm K\), 삼중항(오르토)이 낮음 · 스핀 ½ 동일 입자의 비편극 산란 \(\tfrac14\lvert f(\theta) + f(\pi - \theta)\rvert^2 + \tfrac34\lvert f(\theta) - f(\pi - \theta)\rvert^2\) · 페르미 기체의 \(E/N = \tfrac35E_F\), \(P = \tfrac25nE_F\)
- **손 계산·코드**: `calc-helium-exchange`(수소꼴 궤도 함수로 \(J = \tfrac{17}{81}Z\), \(K = \tfrac{16}{729}Z\) (하트리). \(Z = 2\): \(J = 11.422\) eV, \(K = 1.194\) eV, 갈라짐 \(2K = 2.389\) eV. 측정값은 약 \(0.80\) eV로 1차 섭동은 부호와 크기의 자릿수만 맞음 — 측정값은 집필자가 NIST에서 확인) → `code-exchange-integrals`(SymPy로 지름 적분 둘(\(r_&lt;\), \(r_>\)로 나눔)을 직접 계산해 위 유리수를 확인하고 \(1s2p\)로) · `calc-fermi-gas-copper`(\(n = 8.47\times10^{28}\) m\(^{-3}\)(문헌 값): \(k_F = 1.359\times10^{10}\) m\(^{-1}\), \(E_F = 7.03\) eV, \(v_F = 1.573\times10^6\) m/s, \(E_F/k_B = 8.16\times10^4\) K, \(P = 38.2\) GPa) → `code-fermi-sea-counting`(주기 상자의 \(\mathbf k\) 격자를 에너지 순서로 채워 \(E/N\)이 \(\tfrac35E_F\)로 다가감을 확인(껍질 효과가 보임). 넓히기: 같은 스핀의 쌍 상관 \(g(r) = 1 - 9\big[j_1(k_Fr)/k_Fr\big]^2\)를 격자 합으로)
- **증명 수준**: B — 스핀-통계 정리(진술과 `qft` 4장). C — 2차원의 애니온, 훈트 규칙의 근거
- **예제·문제의 방향**: 상자 속 두 입자(구별 가능, 보손, 페르미온)의 평균 거리, 오르토·파라 수소 분자와 회전 준위, 같은 핵의 산란에서 \(90°\), 보손 둘의 뭉침, 백색 왜성의 축퇴 압력(크기 어림), 원자의 껍질 구조(서술). (→ 16장) 슬레이터 행렬식 사이의 행렬 원소
- **경계**: 점유수 표현과 연산자 형식은 16장입니다. 온도가 있는 분포(페르미-디랙, 보스-아인슈타인)는 통계역학이 있어야 하므로 다루지 않고 `frg` 1장으로 넘깁니다. 이 장은 \(T = 0\)의 바닥 상태뿐입니다. 헬륨의 바닥 상태는 11장의 결과를 인용합니다
- **증명·유도 중심**: 아니오

#### 16 2차 양자화

- **절**: 점유수와 포크 공간 · 보손의 생성·소멸 연산자 · 페르미온의 생성·소멸 연산자 · 기저 변환과 장 연산자 · 한 입자 연산자와 두 입자 연산자 · 전자 기체와 허버드 모형 · 하트리-폭 근사
- **선수 장**: **15**, 03. 대학원 수리 1장(슬레이터 행렬식), 20장(페르미온 결맞음 상태, 페르미온 진동자)
- **`id`**: 포크 공간 `def-fock-space`, 점유수 상태 `def-occupation-number-state`, 보손의 교환 관계와 작용 `eq-boson-ccr` `eq-boson-ladder-action`, 페르미온의 반교환 관계와 부호 `eq-fermion-car` `eq-fermion-ladder-sign`, 유한 모드의 행렬 표현 `eq-jordan-wigner-matrices`, 기저 변환 `eq-basis-change-operators`, 장 연산자 `def-field-operator` `eq-field-commutator`, 한 입자 연산자 `thm-one-body-operator`, 두 입자 연산자 `thm-two-body-operator`, 다체 해밀토니안 `eq-many-body-hamiltonian`, 밀도 연산자(입자 수 밀도) `eq-number-density-operator`, 슬레이터 상태에서의 기댓값(축약) `thm-wick-slater`, 전자 기체의 1차 에너지 `eq-electron-gas-first-order`, 허버드 모형 `def-hubbard-model`, 하트리-폭 에너지 `eq-hartree-fock-energy`, 하트리-폭 방정식 `eq-hartree-fock-equations`
- **대표 계산**: 1차 양자화의 \(\sum_ih(i)\), \(\tfrac12\sum_{i\ne j}v(i, j)\)가 \(\sum\langle i\vert h\vert j\rangle a_i^\dagger a_j\), \(\tfrac12\sum\langle ij\vert v\vert kl\rangle a_i^\dagger a_j^\dagger a_la_k\)와 같은 행렬 원소를 줌(슬레이터 행렬식 둘 사이에서 대조) · 전자 기체: 전자 하나당 \(\dfrac{2.2099}{r_s^2} - \dfrac{0.9163}{r_s}\) Ry(\(r_s\)는 \(a_0\) 단위의 전자 사이 거리. 최소는 \(r_s = 4.82\), \(-0.0950\) Ry) · 허버드 이합체의 정확한 바닥 상태와 하트리-폭
- **손 계산·코드**: `calc-fermion-two-modes`(모드 둘의 4×4 행렬: 기저 \(\lvert00\rangle, \lvert10\rangle, \lvert01\rangle, \lvert11\rangle\)에서 \(a_1\), \(a_2\)를 쓰고 \(\{a_1, a_2^\dagger\} = 0\), \(\{a_i, a_i^\dagger\} = 1\), \(a_1^\dagger a_2^\dagger\lvert0\rangle = -a_2^\dagger a_1^\dagger\lvert0\rangle\)을 확인. 둘째 모드의 행렬에 붙는 부호 행렬이 어디서 오는지) → `code-fock-space-operators`(모드 \(M\)개의 연산자를 크로네커 곱으로 만들어 반교환 관계 \(M^2\)개를 모두 확인. 한 입자 연산자의 2차 양자화 꼴이 슬레이터 행렬식에서 \(\sum_{\text{채운}}\langle i\vert h\vert i\rangle\)를 줌. 입자 수 보존) · `calc-hubbard-dimer`(자리 둘, 전자 둘, \(S_z = 0\)의 4차원 공간: \(E_0 = \tfrac U2 - \sqrt{\tfrac{U^2}{4} + 4t^2}\). \(t = 1\), \(U = 4\): \(-0.828427\). 제한 하트리-폭은 \(-2t + \tfrac U2 = 0\)이라 상관 에너지 \(-0.828427\). 큰 \(U\)에서 \(-4t^2/U\)) → `code-hubbard-chain`(위의 연산자로 허버드 해밀토니안을 만들어 이합체를 확인하고, 자리 넷·반 채움으로 넓혀 \(U/t\)에 따른 바닥 에너지와 이중 점유 \(\langle n_\uparrow n_\downarrow\rangle\). 모드 8개, \(2^8 = 256\)차원)
- **증명 수준**: B — 일반 윅 정리(진술. 증명은 `qft` 5장), 쿠프만스 정리. C — 밀도 범함수 이론, BCS
- **예제·문제의 방향**: 운동량 공간의 쿨롱 상호작용, 밀도-밀도 상관과 교환 구멍(15장을 연산자로), 강결합 사슬의 대각화, 보손의 결맞음 상태와 고전 장, 보골류보프 변환(두 모드), 스핀 연산자를 페르미온으로. (→ 『양자장론』 3장) 장 연산자의 운동 방정식이 슈뢰딩거 방정식 꼴인 것
- **경계**: 입자 수가 보존되는 비상대론 꼴입니다. 상대론적 장, 반입자, 스핀-통계 정리는 `qft` 3·4장입니다. 페르미온의 경로적분은 대학원 수리 20장에 링크만 합니다. 온도는 넣지 않습니다. **부호가 전부인 장입니다.** 5-6절의 약속(모드의 순서, \(a_la_k\)의 순서)을 첫머리에 표로 다시 적고 모든 부호를 코드로 확인합니다
- **증명·유도 중심**: 예

#### 17 상대론적 양자역학

- **절**: 클라인-고든 방정식과 그 문제 · 디랙 방정식 · 자유 해와 스핀 · 로런츠 공변성과 쌍선형 · 전자기장 속의 디랙 입자와 비상대론 극한 · 수소 원자의 미세 구조 · 클라인 역설과 장론의 필요
- **선수 장**: 05, 09, 10. 학부 22. **대학원 수리 5장**(감마 행렬의 관례, 스피너의 변환, 쌍선형을 다시 유도하지 않음)
- **`id`**: 클라인-고든 방정식과 흐름 `eq-klein-gordon-equation` `eq-klein-gordon-current`, 디랙 해밀토니안 `eq-dirac-hamiltonian`, 디랙 표현으로의 변환 `eq-dirac-standard-representation`, 평면파 해 `eq-dirac-plane-wave-solutions`, 스핀 연산자와 헬리시티 `eq-dirac-spin-operator`, 전 각운동량의 보존 `thm-dirac-total-angular-momentum`, 디랙 흐름 `eq-dirac-current`, 최소 결합 `eq-dirac-minimal-coupling`, 파울리 극한과 \(g = 2\) `eq-pauli-limit`, \(1/m^2\) 차수의 유효 해밀토니안 `thm-foldy-wouthuysen`, 다윈 항 `eq-darwin-term`, 디랙 수소의 준위 `eq-dirac-hydrogen-levels`, 떨림 운동 `eq-zitterbewegung`, 계단 퍼텐셜의 반사 계수 `eq-klein-step-reflection`
- **대표 계산**: 클라인-고든 밀도가 양수가 아님 · \(H^2 = \mathbf p^2 + m^2\)이 되려면 \(\alpha^i\), \(\beta\)가 반교환해야 함 → 4×4 · \([H, \mathbf L] \ne 0\), \([H, \mathbf L + \mathbf S] = 0\) · 큰 성분과 작은 성분을 나누어 \(H \approx \dfrac{\boldsymbol\pi^2}{2m} + q\phi - \dfrac{q\hbar}{2m}\boldsymbol\sigma\cdot\mathbf B\) · 다음 차수의 세 항이 10장의 미세 구조와 같음(스핀-궤도의 \(\tfrac12\)이 저절로 나옴) · \(E_{nj} = mc^2\Big[1 + \Big(\dfrac{\alpha}{n - \delta_j}\Big)^2\Big]^{-1/2}\), \(\delta_j = j + \tfrac12 - \sqrt{(j + \tfrac12)^2 - \alpha^2}\)
- **손 계산·코드**: `calc-dirac-pauli-limit`(작은 성분을 소거해 파울리 방정식과 \(g = 2\). 숫자: 디랙 \(1s\)의 결합 에너지 \(-13.605874\) eV, 비상대론 \(-13.605693\) eV, 차 \(-1.8114\times10^{-4}\) eV(10장의 \(-\tfrac14\alpha^2\mathrm{Ry}\)). \(2p_{3/2} - 2p_{1/2} = 4.5284\times10^{-5}\) eV(10장의 \(4.5283\times10^{-5}\))) → `code-dirac-algebra`(대학원 수리 5장의 바일 표현에서 \(U = \tfrac{1}{\sqrt2}\begin{pmatrix}\mathbf 1 & \mathbf 1\\ -\mathbf 1 & \mathbf 1\end{pmatrix}\)로 디랙 표현을 만들고(기획 때 확인: \(\beta = \operatorname{diag}(1, 1, -1, -1)\), \(\alpha^i\)는 비대각), \(H^2 = \mathbf p^2 + m^2\), 평면파 해 넷의 직교성과 완비성, 정확한 준위 공식의 \(\alpha\) 전개가 10장의 식과 같음을 SymPy로) · `calc-klein-step`(계단 \(V_0 > E + m\). \(m = 1\), \(E = 2\), \(V_0 = 4\): \(p = q = \sqrt3\), \(\kappa = \dfrac qp\dfrac{E + m}{E - V_0 + m} = -3\). 투과파의 군속도가 오른쪽인 해를 고르면 \(R = \big(\tfrac{1 - 3}{1 + 3}\big)^2 = \tfrac14\), \(T = \tfrac34\): 아무리 높은 장벽도 막지 못함. 운동량이 오른쪽인 해를 고르면 \(R = 4\). 기획 때 손으로 계산) → `code-klein-step`(경계에서 스피너의 연속 조건을 풀어 \(R\), \(T\)를 \(V_0\)의 함수로: 보통 영역, 전반사 영역, 클라인 영역. 흐름의 보존을 확인)
- **증명 수준**: B — 디랙 수소의 정확한 풀이(지름 방정식을 세우고 결과를 진술. 풀이는 합류 초기하), 폴디-바우트하위선 변환의 모든 차수. C — 구멍 이론, 램 이동
- **예제·문제의 방향**: 정지한 해와 민 해(대학원 수리 5장 `calc-dirac-boost`), 헬리시티와 카이랄성이 질량 없는 극한에서 같음, 떨림 운동의 진동수 \(2mc^2/\hbar = 1.553\times10^{21}\) s\(^{-1}\)와 크기 \(\hbar/mc = 3.862\times10^{-13}\) m, 균일한 자기장 속의 디랙 준위, 클라인-고든 수소가 미세 구조를 틀리게 주는 것. (→ 『양자장론』 4장) 음의 에너지 해를 반입자로 다시 읽기
- **경계**: 1~4절은 \(\hbar = c = 1\), 5·6절은 \(\hbar\), \(c\)를 되살립니다(5-2절). 감마 행렬과 스피너의 변환 성질은 대학원 수리 5장의 식을 그대로 쓰고 `callout warn`으로 \((+,-,-,-)\) 교재(페스킨, 비요르켄-드렐)와의 차이를 한 번 밝힙니다. 장의 양자화는 하지 않습니다. 7절은 한 입자 해석이 깨지는 자리를 보이고 `qft` 3·4장으로 넘깁니다
- **증명·유도 중심**: 예

### 6부 경로적분과 유효 작용

#### 18 유클리드 경로적분과 분배 함수

- **절**: 허수 시간과 유클리드 작용 · 열 평형과 분배 함수 · 분배 함수의 경로적분 표현 · 바닥 상태와 유클리드 상관 함수 · 격자 위의 경로적분과 전달 행렬 · 이중 우물의 순간자 · 묽은 순간자 기체와 준위 갈라짐
- **선수 장**: **04**, 01, 03, 11. 학부 03·20. 대학원 수리 11장(허수 시간 반군, 멜러 핵), 14장(보렐 합의 모호함), 15장(안장점과 영모드), 16장(이중 우물의 WKB), **19장**(행렬식, 영모드, 꺾인 해의 행렬식 비를 다시 계산하지 않음)
- **`id`**: 허수 시간 `eq-wick-rotation-time`, 유클리드 작용 `def-euclidean-action`, 유클리드 전파 인자 `eq-euclidean-propagator-kernel`, 파인만-카츠 공식 `thm-feynman-kac`, 열 평형의 밀도 연산자 `def-canonical-density-operator`, 최대 엔트로피에서 깁스 상태 `thm-maximum-entropy-gibbs`, 분배 함수 `def-partition-function`, 자유 에너지 `eq-free-energy`, 평균 에너지와 요동 `eq-thermal-energy-fluctuation`, 진동자의 분배 함수 `eq-oscillator-partition-function`, 플랑크 분포 `eq-planck-distribution`, 주기 경로의 적분 `eq-partition-function-path-integral`, 보손의 마쓰바라 진동수 `eq-matsubara-frequencies-boson`, 바닥 에너지 `eq-ground-energy-from-partition`, 상관 함수의 스펙트럼 표현 `eq-euclidean-correlator-spectral`, 진동자의 상관 함수 `eq-oscillator-euclidean-correlator`, 격자 작용 `eq-lattice-action`, 전달 행렬 `def-transfer-matrix`, 격자 진동자의 분배 함수 `eq-lattice-oscillator-partition`, 순간자 `def-instanton` `eq-instanton-solution` `eq-instanton-action`, 순간자 하나의 기여 `eq-single-instanton-amplitude`, 묽은 순간자 기체 `thm-dilute-instanton-gas`, 갈라짐 공식 `eq-instanton-splitting`
- **대표 계산**: 엔트로피를 평균 에너지가 정해진 조건에서 최대로 하면 \(\rho = e^{-\beta H}/Z\)(라그랑주 승수 \(\beta\)가 온도의 역수임은 두 계를 붙여 보인다) · 진동자: \(Z = \dfrac{1}{2\sinh(\beta\hbar\omega/2)}\)를 준위의 합, 주기 경로의 행렬식(대학원 수리 19장), 격자의 세 가지로 · \(\langle x(\tau)x(0)\rangle = \sum_n\lvert\langle n\vert x\vert0\rangle\rvert^2e^{-(E_n - E_0)\tau}\)에서 간격을 읽음 · 이중 우물 \(V = \tfrac12(x^2 - 1)^2\): \(x_c = \tanh(\tau - \tau_0)\), \(S_0 = \tfrac43\), \(\Delta E = 2\hbar\sqrt{\dfrac{S_0}{2\pi\hbar}}\Big(\dfrac{\det'}{\det}\Big)^{-1/2}e^{-S_0/\hbar} = 8\sqrt{\dfrac{2\hbar}{\pi}}\,e^{-4/3\hbar}\). 대학원 수리 16장의 WKB 결과와 같음
- **손 계산·코드**: `calc-oscillator-partition-lattice`(\(\beta\omega = 2\): 연속 \(Z = 1/(2\sinh1) = 0.425459\). 격자 \(Z_N = \dfrac{1}{2\sinh(N\theta/2)}\), \(\cosh\theta = 1 + \tfrac12a^2\omega^2\). \(N = 4\): \(0.431174\), \(N = 16\): \(0.425822\)) → `code-transfer-matrix`(위치 격자 위에서 \(\mathsf T\)의 핵 \(\sqrt{\tfrac{1}{2\pi a}}\,e^{-(x - x')^2/2a - a[V(x) + V(x')]/2}\)를 행렬로 만들어 대각화. 진동자의 \(E_0(a) = \theta/2a\): \(a = 0.4, 0.2, 0.1\)에서 \(0.496725, 0.499170, 0.499792\). 꿰는 예 \(g = 0.1\): \(0.553053, 0.557576, 0.558751\)이고 \(a^2\) 외삽이 \(0.559142\)(정확한 값 \(0.559146\)). \(Z = \operatorname{Tr}\mathsf T^N\)도 확인) · `calc-instanton-double-well`(순간자 해, \(S_0 = \tfrac43\), 영모드의 노름 \(\lVert\dot x_c\rVert^2 = S_0\), 행렬식 비 \(\tfrac1{48}\)(대학원 수리 19장 `eq-kink-determinant`, \(b = 1\))을 모아 위의 \(\Delta E\). \(\hbar = 0.2\): \(3.633\times10^{-3}\), \(\hbar = 0.1\): \(3.269\times10^{-6}\)) → `code-instanton-splitting`(전달 행렬 또는 sinc 격자 대각화의 갈라짐 \(3.0176\times10^{-3}\), \(3.0141\times10^{-6}\)과 비교: 비 \(0.8306\), \(0.9220\). 다음 차수의 보정 \(1 - \tfrac{71}{96}\hbar\)를 넣으면 \(0.852\), \(0.926\). \(\hbar\)를 줄이며 비가 1로 가는 기울기를 읽음)
- **증명 수준**: B — 파인만-카츠 공식(위너 측도), 묽은 기체 근사가 맞는 조건(\(\hbar \ll S_0\)). C — 튕김 해와 붕괴율(음의 모드에서 오는 \(\tfrac12\)), 리서전스
- **보정 계수의 출처**: \(1 - \tfrac{71}{96}\hbar\)는 표준 꼴 \(\tfrac12p^2 + \tfrac12q^2(1 - \sqrt{g_s}\,q)^2\)의 보정 \(1 - \tfrac{71}{12}g_s\)에 \(g_s = \hbar/8\)을 넣은 것입니다(이 대응에서 \(1/6g_s = 4/3\hbar\)). 계수 \(\tfrac{71}{12}\)은 18장 집필자가 원문에서 확인했고(arXiv:quant-ph/0501136 v2의 식 (2.10), (2.13), (2.18a), 2026-12-25) 수치(비 \(0.9220\), \(0.8306\))와 맞습니다.
- **예제·문제의 방향**: 두 준위 계의 \(Z\)와 평균 에너지, 높은 온도의 고전 극한 \(Z \to \int dx\,dp\,e^{-\beta H}/2\pi\hbar\), 자유 입자의 유클리드 전파 인자가 열 핵(학부 20장)임, 유한한 \(\beta\)의 상관 함수(\(\cosh\) 꼴), 주기 퍼텐셜의 순간자와 띠(7장과 이음), 준안정 우물의 튕김 해(서술과 작용 계산). (→ 『함수적 재규격화군』 2장) 전달 행렬로 사슬을 푸는 법. `[코드]` 이중 우물의 격자 상관 함수에서 간격 읽기
- **경계**: 통계역학은 **이 절에서 처음부터** 세웁니다. 정준 앙상블 하나만 쓰고(큰 정준 앙상블, 엔트로피의 열역학, 상전이는 `frg` 1부), 계는 자유도 하나입니다. 행렬식과 영모드의 수학은 대학원 수리 19장에 링크합니다. 원천 \(J\)와 생성 범함수는 19장입니다. 18장 2절부터 \(\hbar = m = 1\)이고 6·7절에서 \(\hbar\)를 되살립니다. 섭동급수의 보렐 합 모호함과 순간자 쌍의 관계는 `callout deep`입니다(대학원 수리 14장의 콜아웃을 받음)
- **증명·유도 중심**: 예

#### 19 생성 범함수와 유효 작용

- **절**: 양자역학은 0+1차원 장론이다 · 원천과 생성 범함수 · 조화 진동자: 전파 함수와 윅 정리 · 섭동 전개와 파인만 도형 · 유효 작용과 1PI · 유효 퍼텐셜 · 두 점 함수의 극과 간격
- **선수 장**: **18**, 04, 10. 학부 03. **대학원 수리 18장**(\(Z\), \(W\), \(\Gamma\)의 정의와 항등식), **19장**(가우스 적분, 1루프 유효 퍼텐셜), 15장(0차원의 도형 전개)
- **`id`**: 사전 표 `math-qm-field-dictionary`, 생성 범함수 `def-generating-functional-qm`, 원천이 있는 바닥 에너지 `eq-w-ground-energy-source`, 연결 상관 함수 `eq-connected-correlators-qm`, 진동자의 \(Z[J]\) `eq-oscillator-generating-functional`, 유클리드 전파 함수 `eq-oscillator-propagator-euclidean`, 도형 규칙 `eq-feynman-rules-qm`, 비조화 진동자의 진공 도형 `eq-vacuum-diagrams-anharmonic`, 연결 도형 정리 `thm-linked-cluster-qm`, 유효 작용 `def-effective-action-qm`, 자체 에너지 `eq-self-energy-qm`, 유효 퍼텐셜은 평균을 묶은 최소 에너지 `thm-effective-potential-energy`, 수치로 얻는 법 `eq-effective-potential-legendre`, 2루프 유효 퍼텐셜 `eq-two-loop-effective-potential`, 볼록성 `thm-effective-potential-convex`, 두 점 함수의 스펙트럼 표현 `eq-two-point-spectral`, \(\Gamma^{(2)}\)의 영점과 간격 `eq-gap-from-gamma2`, 극의 유수 `eq-pole-residue-qm`, 미분 전개의 꼴 `eq-derivative-expansion-ansatz`
- **대표 계산**: 사전: \(x(\tau) \leftrightarrow \varphi(\tau)\), 바닥 상태 ↔ 진공, \(\langle0\vert\mathcal Tx(\tau_1)x(\tau_2)\vert0\rangle\) ↔ 두 점 함수, \(\beta E_0\) ↔ \(-W[0]\) · 진공 도형으로 다시 얻는 \(E_0 = \tfrac12 + \tfrac34g - \tfrac{21}8g^2\): 1차는 8자 도형 \(3g\,G(0)^2\), 2차는 도형 둘(전파 함수의 \(\tau\) 적분을 끝까지) · **\(V_{\mathrm{eff}}(\phi) = \min\{\langle\psi\vert H\vert\psi\rangle : \langle\psi\vert x\vert\psi\rangle = \phi\}\)**: \(H - Jx\)의 바닥 에너지 \(E_0(J)\)의 르장드르 변환 · \(G(p) = \sum_n\dfrac{2\Delta_n\lvert\langle n\vert x\vert0\rangle\rvert^2}{p^2 + \Delta_n^2}\) (\(\Delta_n = E_n - E_0\)), \(\Gamma^{(2)}(p) = 1/G(p)\)의 영점이 \(p^2 = -\Delta_1^2\)
- **손 계산·코드**: `calc-vacuum-diagrams-anharmonic`(\(G(0) = \tfrac1{2\omega}\). 1차: \(3g\,G(0)^2 = \tfrac34g\). 2차: 꼭짓점 둘을 선 넷으로 이은 도형과 선 둘로 이은 도형(양쪽에 고리 하나씩)의 합이 \(-\tfrac{21}8g^2\)(\(\omega = 1\)). 대칭 인자를 대학원 수리 15장 `ex-zero-dim-phi4-diagrams`의 0차원 값과 대조. 두 도형 각각의 값은 기획 때 계산하지 않음 — 집필자가 구하고 합이 \(-\tfrac{21}8\)인지 확인) → `code-effective-potential-exact`(\(H - Jx\)를 진동자 기저에서 대각화해 \(E_0(J)\)와 \(\phi(J) = -dE_0/dJ\)를 얻고 르장드르 변환으로 \(V_{\mathrm{eff}}(\phi)\). \(g = \tfrac1{60}\): \(V_{\mathrm{eff}}(0) = 0.511852\), \(V_{\mathrm{eff}}''(0) = 1.093923\). 1루프 \(U + \tfrac12\sqrt{U''}\)의 값 \(0.5\), \(1.1\)과 견줌. 넓히기: 이중 우물에서 정확한 \(V_{\mathrm{eff}}\)는 볼록하고 1루프 식은 \(U'' &lt; 0\)에서 복소수) · `calc-two-point-one-loop`(1루프 자체 에너지 \(12g\,G(0) = 6g/\omega\): \(\Gamma^{(2)}(p) = p^2 + \omega^2 + 6g/\omega\), 간격 \(\sqrt{1 + 6g} = 1 + 3g - \tfrac92g^2 + \cdots\). 1차는 섭동론과 같고 2차는 \(-18\)과 다름 — 자체 에너지의 \(p\) 의존이 2차에서 들어옴) → `code-two-point-function`(대각화한 스펙트럼으로 \(G(p)\)를 만들어 \(\Gamma^{(2)}(0) = V_{\mathrm{eff}}''(0)\), 영점, 유수를 확인. \(g = 0.1\): \(V_{\mathrm{eff}}''(0) = 1.467617\)(제곱근 \(1.211453\)), 간격 \(1.210356\), 유수 \(0.998016\), \(d\Gamma^{(2)}/dp^2\vert_0 = 1.001652\). \(g = 1\): \(3.766099\)(\(1.940644\)), \(1.934122\), \(0.992759\), \(1.006258\))
- **증명 수준**: B — 연결 도형 정리(0차원의 증명은 대학원 수리 15장, 일반 증명은 `qft` 6장), \(\Gamma\)가 1PI 도형의 합임(`qft` 7장)
- **예제·문제의 방향**: 외력을 받는 진동자의 \(W[J]\)(4장의 강제 진동자와 이음), 네 점 함수와 윅 축약, 유효 퍼텐셜의 2루프 항, 이중 우물에서 "볼록 껍질"과 정확한 \(V_{\mathrm{eff}}\)의 차이(유한한 계에서는 매끈함), 0+1차원에 자외선 발산이 없는 이유(\(G(0)\)이 유한), 다이슨-슈윙거 방정식의 가장 낮은 식. (→ 『양자장론』 7장) 장론에서 같은 계산이 발산하는 곳
- **경계**: **대학원 수리 19장의 예제 `ex-quantum-mechanics-effective-potential`이 \(\lambda = 0.4\)의 1루프 계산을 이미 했습니다.** 다시 하지 않고 링크한 뒤 정확한 값, 2루프, 볼록성, \(p\) 의존으로 나아갑니다. 범함수 항등식의 증명은 대학원 수리 18장입니다. 도형의 일반론은 `qft` 6·7장입니다. 조절 항과 흐름은 20장입니다. **7절의 결론(\(\sqrt{V_{\mathrm{eff}}''(0)}\)는 간격이 아니고, 차이는 \(\Gamma^{(2)}\)의 \(p\) 의존에서 온다)을 20장이 씁니다.** 첫 절에서 5-7절의 글자 약속(\(\varphi\), \(\phi\), \(U\), \(\beta\))을 표로 적습니다
- **증명·유도 중심**: 예

#### 20 양자역학의 함수적 RG

- **절**: 모드를 조금씩 적분하기 · 0+1차원의 Wetterich 방정식 · 국소 퍼텐셜 근사 · 다항식 자르기와 섭동론 · 퍼텐셜 전체의 흐름 · 이중 우물과 LPA의 한계 · 조절 함수 의존성과 다음 근사
- **선수 장**: **19**, 10, 18. **대학원 수리 18장**(0차원 흐름 방정식의 유도를 시간에 기대는 장으로 넓힘), 21장(조절 함수와 흐름 시간의 표기), 16장(4차 진동자와 이중 우물의 값)
- **`id`**: 조절 항 `def-regulator-term-qm`, 조절 함수의 세 조건 `eq-regulator-conditions-qm`, Wetterich 방정식 `thm-wetterich-qm` `eq-wetterich-qm`, 두 극한 `eq-flow-limits-qm`, 국소 퍼텐셜 근사 `def-local-potential-approximation`, 리팀 조절 함수의 LPA 흐름 `eq-lpa-flow-litim`, 진공 에너지를 뺀 꼴 `eq-lpa-flow-subtracted`, 조화 진동자에서 정확함 `eq-lpa-oscillator-exact`, 다항식 자르기의 흐름 `eq-lpa-polynomial-flows`, 섭동 계수 `eq-lpa-perturbative-coefficients`, 변수 바꾸기 \(k = \tan\theta\) `eq-lpa-compactified-variable`, 볼록해지는 흐름 `eq-lpa-convexity`, 캘런-시만직 조절 함수의 흐름 `eq-lpa-flow-callan-symanzik`, 다음 근사 `eq-lpa-prime-ansatz`
- **흐름 식 (기획 때 유도하고 Gies의 식 (34), (37)~(39)와 대조)**: \(\Gamma_k^{(2)}(p) = p^2 + U_k''(\phi)\), \(\partial_tR_k = 2k^2\,\Theta(k^2 - p^2)\)이므로 \(\partial_kU_k = \dfrac1\pi\dfrac{k^2}{k^2 + U_k''}\). \(U'' = 0\)의 값 \(\tfrac1\pi\)를 빼서(자유 입자의 바닥 에너지가 0이 되게)
  \[ \partial_kU_k(\phi) = -\frac1\pi\,\frac{U_k''(\phi)}{k^2 + U_k''(\phi)} \]
  를 \(k = \infty\)(\(U_\infty = U\))에서 \(k = 0\)까지 풉니다. \(E_0 = \min U_0\), \(V_{\mathrm{eff}}''(0) \approx U_0''(0)\)입니다. \(\hbar\)를 되살리면 오른쪽에 \(\hbar\)가 곱해집니다. 다항식 자르기는 \(\partial_kE_k = -\dfrac1\pi\dfrac{\omega_k^2}{k^2 + \omega_k^2}\), \(\partial_k\omega_k^2 = -\dfrac1\pi\dfrac{k^2\lambda_k}{(k^2 + \omega_k^2)^2}\), \(\partial_k\lambda_k = \dfrac6\pi\dfrac{k^2\lambda_k^2}{(k^2 + \omega_k^2)^3}\)(\(\phi^6\) 항을 버림)입니다. 캘런-시만직 조절 함수 \(R_k = k^2\)에서는 \(\partial_kU_k = \dfrac{k}{2\sqrt{k^2 + U_k''}} - \dfrac12\)입니다
- **대표 계산**: Wetterich 방정식을 \(d = 1\)에서 끝까지 유도(대학원 수리 18장의 세 단계를 \(\operatorname{Tr} = \beta\int_p\)로) · 조화 진동자: \(E_0 = \dfrac\omega\pi\displaystyle\int_0^\infty\dfrac{\omega\,dk}{k^2 + \omega^2} = \dfrac\omega2\). 근사 없이 정확 · \(\lambda\)를 고정한 흐름: \(\omega_0^2 = \omega^2 + \dfrac{\lambda}{4\omega}\)(1루프 \(V_{\mathrm{eff}}''(0)\)와 같음), \(E_0 = \dfrac\omega2 + \dfrac{\lambda}{32\omega^2}\)(1차 섭동과 같음) · **LPA의 섭동 계수**: \(E_0 = \tfrac12 + \tfrac34g + c_2g^2 + \cdots\)에서 \(c_2 = -\tfrac{15}{4} + \tfrac{87}{8\pi^2} = -2.648132\)(정확한 값 \(-\tfrac{21}8 = -2.625\)). \(\sqrt{U_0''(0)} = 1 + 3g + d_2g^2\)에서 \(d_2 = -\tfrac{45}{2} + \tfrac{48}{\pi^2} = -17.636583\)(견줄 상대는 간격의 \(-18\)이 아니라 \(\sqrt{V_{\mathrm{eff}}''(0)} = 1 + 3g - \tfrac{35}2g^2\)의 \(-17.5\)입니다. 19장에서 도형, 유리수 섭동, 대각화의 외삽으로 확인했습니다. 함께 쓸 값: \(V_{\mathrm{eff}}''(0) = 1 + 6g - 26g^2\), \(Z(0) = 1 + \tfrac89g^2\), 간격의 무게 \(w_1 = 1 - \tfrac98g^2\)). 기획 때 수치 적분으로 25자리를 얻고 `mpmath.identify`로 닫힌 꼴을 찾았습니다. **닫힌 꼴의 유도는 집필자가 합니다.** \(\lambda\)만 고정하고 \(\omega_k\)를 흘리면 \(-2.0509\)(Gies의 식 (41)은 \(-\tfrac{82}{40}\)으로 적음)
- **손 계산·코드**: `calc-lpa-first-order`(\(\lambda\) 고정: \(\displaystyle\int_0^\infty\dfrac{k^2dk}{(k^2 + \omega^2)^2} = \dfrac{\pi}{4\omega}\)로 위의 두 식. 진동자 단위에서 \(\omega_0^2 = 1 + 6g\), \(E_0 = \tfrac12 + \tfrac34g\)) → `code-lpa-polynomial-flow`(\(E_k\), \(\omega_k^2\), \(\lambda_k\)의 상미분방정식을 \(k = \tan\theta\)로 바꾸어 \(\theta = \pi/2 \to 0\)에서 `solve_ivp`로 풂. \(g = 0.1\): \(E_0 = 0.558921\), \(\sqrt{U_0''} = 1.209214\). \(g = 1\): \(0.801038\), \(1.917543\). \(\phi^6\)까지 넣으면 \(0.559099\), \(1.211452\)와 \(0.803595\), \(1.942147\). 작은 \(g\)에서 \(c_2\)를 읽어 \(-2.648\)과 견줌) · `calc-lpa-oscillator-cutoff`(유한한 \(\Lambda\)에서 시작하면 \(E_0 = \tfrac\omega\pi\arctan\tfrac\Lambda\omega\). \(\Lambda = 100\): \(0.496817\). 오차가 \(\omega^2/\pi\Lambda\)로 천천히 줄어서 \(k = \tan\theta\)로 바꿈) → `code-lpa-grid-flow`(\(U_k(\phi)\)를 \(\phi\) 격자(예: \([-3, 3]\), 121점)에 놓고 4차 차분으로 \(U''\)을 구해 `solve_ivp(method="BDF")`로 풂. 8절 머리 표의 LPA 값 셋(\(0.5118476\), \(0.5590839\), \(0.8033325\))과 \(U_0''(0)\)을 대각화 값과 나란히 찍음. 2차 차분을 쓰면 \(g = 1\), 격자 간격 0.05에서 \(E_0\)이 \(5.6\times10^{-4}\)만큼 어긋나므로 4차 차분을 씀) · `calc-lpa-callan-symanzik`(\(R_k = k^2\)의 흐름 식을 유도하고 조화 진동자에서 \(\tfrac12\displaystyle\int_0^\infty\Big(1 - \dfrac{k}{\sqrt{k^2 + \omega^2}}\Big)dk = \dfrac\omega2\)) → `code-lpa-double-well`(이중 우물 \(\tfrac12(x^2 - 1)^2\)을 \(\hbar = 1, 0.5, 0.2\)에서: 8절 머리 표의 LPA 값. 흐름 도중 \(U_k''(0) > -k^2\)을 지키며 퍼텐셜이 볼록해짐. \(\hbar = 0.2\)에서 곡률이 정확한 값의 약 5배. 이어서 캘런-시만직 조절 함수로 \(g = 0.1, 1\): \(E_0 = 0.558949\), \(0.802405\), \(\sqrt{U_0''} = 1.210603\), \(1.936511\))
- **실행 시간 (기획 때 측정, 로컬)**: 격자 121점의 BDF 풀이 한 번이 0.02초(함수 호출 약 400번), 321점이 0.07초, 이중 우물 \(\hbar = 0.2\)(241점)가 0.12초입니다. 다항식 자르기는 0.01초입니다. 브라우저에서 몇 배 느려도 몇 초 안에 끝납니다. 코드 상자 셋 모두 `data-run="python"`, `data-packages="numpy scipy"`입니다. SymPy로 흐름 식을 높은 차수(\(\phi^{16}\))까지 전개하는 것은 7초가 걸렸으므로 본문 코드에는 넣지 않습니다(\(\phi^6\)까지는 손으로 적은 식을 씀)
- **읽는 법 (본문에 꼭 넣을 것)**: (1) LPA의 \(E_0\)은 \(g = 1\)에서도 상대 오차 \(5\times10^{-4}\)이고, 순수한 4차 진동자(\(\tfrac12p^2 + x^4\))에서 \(0.667325\) 대 \(0.667986\)입니다. (2) \(U_0''(0)\)은 간격의 제곱이 아니라 \(V_{\mathrm{eff}}''(0)\)의 근사입니다(19장 7절). \(g = 1\)에서 LPA \(3.762087\), 정확한 \(V_{\mathrm{eff}}''(0) = 3.766099\), 간격의 제곱 \(3.740826\)입니다. 간격을 얻으려면 \(\Gamma^{(2)}\)의 \(p\) 의존(미분 전개의 다음 차수)이 필요합니다. (3) 얕은 이중 우물(\(\hbar = 1\))에서는 \(U_0''(0) = 0.658392\)가 정확한 값 \(0.658449\)와 네 자리까지 맞지만, 깊어질수록(\(\hbar = 0.5\): \(3.8\%\), \(\hbar = 0.2\): 5배) 어긋납니다. 순간자가 지배하는 영역을 LPA가 놓치기 때문이고(Kapoyannis·Tetradis, Aoki 외의 결론과 같음), 미분 전개의 2차가 이를 고칩니다(Zappalà). (4) 조절 함수를 바꾸면 값이 달라지고(리팀 \(0.803332\) 대 캘런-시만직 \(0.802405\), 정확한 값 \(0.803771\)), 그 차이가 근사의 오차를 재는 자입니다
- **증명 수준**: B — 흐름이 퍼텐셜을 볼록하게 만드는 것(수치로 보이고 논증의 개요), LPA가 2차 섭동에서 틀리는 이유(자체 에너지의 \(p\) 의존). C — 조절 함수의 최적화, 미분 전개의 수렴
- **예제·문제의 방향**: 날카로운 자름 조절 함수의 흐름 식, \(\lambda_k\)의 흐름을 넣은 2차 계수, \(\phi^6\) 항의 흐름 식, 흐름 시간 \(t\)로 다시 쓴 식과 무차원 변수(\(\phi^4\)까지 자르면 고정점이 하나 나타나 깊은 이중 우물에서 가짜 상전이를 만듦), \(k\)를 유한한 값에서 멈춘 \(U_k\)의 뜻, DECISIONS.md 7-5절의 일곱 단계 가운데 이 장이 밟은 것을 표로. `[코드]` 순수한 4차 진동자, `[코드]` 격자 수와 범위에 따른 수렴. (→ 『함수적 재규격화군』 15·18장) \(O(N)\)으로 넓히기, \(Z_k(\phi)\)의 흐름
- **경계**: 유도는 스칼라 하나, \(d = 1\)에 머뭅니다. 일반 차원, 초대각합, 조절 함수의 조건과 최적화, 문턱 함수, 고정점은 `frg` 10~16장입니다. 미분 전개의 다음 차수(\(Z_k\))는 꼴만 적고(`eq-lpa-prime-ansatz`) `frg` 18장으로 넘깁니다. 대학원 수리 21장의 표기(\(R_k\), \(P_k\), \(t\))를 그대로 씁니다. **이 장에서 \(k\)는 RG 척도이고 유클리드 진동수는 \(p\)입니다.** 문헌 값은 Gies의 강의록 2.3절만 인용하고(원문 확인), 나머지 세 논문은 결론을 한 문장씩 인용합니다
- **증명·유도 중심**: 예

## 9. 검증

- **기획 때 한 검산.** 8절의 기대 값은 2026-12-24에 이 컴퓨터의 `python3`(3.15.2, NumPy 2.5.5, SciPy 1.18.1, SymPy 1.14.0, mpmath 1.3.0)로 계산했습니다. 스크립트는 세션의 scratchpad에 있고 저장소에는 넣지 않았습니다. 집필자는 이 값을 믿고 옮기지 말고 **자기 코드로 다시 얻습니다.** 다르면 본문을 맞추지 말고 보고서에 적습니다.
  - 계산한 것: 꿰는 예의 모든 값(두 이산화의 일치), 섭동 계수(유리수), LPA 흐름(격자와 다항식 자르기, 두 조절 함수, 실행 시간)과 그 섭동 계수, 이중 우물의 갈라짐과 순간자 공식의 비, 격자 진동자와 전달 행렬, 실시간 요동 인자, 란다우 준위의 숫자, 미세 구조·슈타르크·초미세 구조의 숫자, 디랙 수소의 준위, 헬륨의 변분 값과 교환 적분, 수소 분자 이온, \(2p \to 1s\) 수명, 란다우-제너 확률, 유카와 보른 단면적, 구형 우물의 산란 길이와 유효 범위, 단단한 구의 위상 이동, 델타 껍질의 극, 델타 빗의 띠, 유한 우물의 준위, 에어리 영점과 WKB 준위, 구리의 페르미 기체, 전자 기체의 계수, 3j 기호, \(d^1\) 행렬, 구면 조화 함수의 회전 식(5-4절의 관례), 시간 반전의 위상, 바일 → 디랙 표현의 변환 행렬.
  - **계산하지 않았거나 문헌 값인 것**(집필자가 확인): 헬륨의 측정값(바닥 상태, \(1s2s\) 갈라짐), 21 cm 선의 측정값, 중양성자의 유효 범위와 측정된 산란 길이, 구리의 전자 밀도, 순간자 보정 계수 \(\tfrac{71}{12}\)의 출처 식 번호, 19장의 2차 진공 도형 각각의 값, \(\lvert\langle2s\vert K_z\vert2p_0\rangle\rvert\)의 부호, LPA 섭동 계수의 닫힌 꼴의 유도(수치와 `identify`로만 얻음).
- **유도와 공식은 따로 검산합니다.** 기호 계산(SymPy)이나 수치 계산으로 확인합니다. 검산 스크립트는 메인 세션이 준 scratchpad의 `chNN/` 아래에 둡니다. 보고서의 "검산한 것과 못 한 것"에 무엇을 어떻게 확인했는지 적습니다.
- **코드 상자의 코드는 그대로 실행해 확인합니다**(4-2절의 규칙 11). 실행한 Python과 패키지의 버전을 보고서에 적습니다. 브라우저의 버전(1-2절)과 로컬 버전이 다르므로, 버전에 따라 달라질 수 있는 출력(고유벡터의 부호, 마지막 자리)은 찍지 않습니다.
- **손 계산 상자의 값은 코드와 독립적으로 한 번 더 확인합니다.** 코드가 손 계산을 따라 쓴 것이면 둘이 같이 틀릴 수 있습니다. 다른 방법(다른 공식, 라이브러리의 완성품, 8절의 기대 값)으로 대조합니다.
- **근사는 정확한 값 옆에 놓습니다.** 섭동론, 변분법, WKB, 보른 근사, 순간자, LPA의 결과는 수치 대각화나 정확한 풀이와 나란히 표로 적고, 오차가 근사의 차수와 맞는지("다음 항의 크기") 확인합니다. 수렴 속도에 대한 말("\(\hbar\)에 비례해 준다")은 실제 값 두 개 이상으로 확인합니다.
- 장의 종류별로 꼭 확인할 것은 다음과 같습니다.
  - **1부(1~4장)**: 유한 차원의 예는 행렬로 직접 확인합니다. 잘린 진동자 공간의 결과는 차원을 바꾸어도 같은지 봅니다. 푸리에 변환과 켓의 규격화는 가우스 함수 하나로 \(2\pi\)의 자리를 확인합니다. 전파 인자는 합성 성질과 \(t \to 0\)의 델타 극한, 슈뢰딩거 방정식을 만족하는지로 확인합니다.
  - **각운동량(5·6장)**: 5-4절의 모든 관례를 스핀 ½과 스핀 1의 행렬로 확인합니다. \(D\) 행렬의 유니타리성과 곱셈 성질, 클렙시-고든 계수의 직교성과 `sympy.physics.quantum.cg`의 값, 3j 기호의 `sympy.physics.wigner` 값, 구면 조화 함수의 회전 식을 수치로 봅니다.
  - **대칭(7~9장)**: 띠의 끝은 두 방법(전달 행렬 조건과 평면파 대각화)으로, 크라머스 축퇴는 무작위 행렬로, 룽게-렌츠 대수는 SymPy로 확인합니다. 게이지를 바꾸어도 스펙트럼이 같은지 수치로 봅니다. SI 숫자는 5-2절의 상수로 다시 계산합니다.
  - **근사법(10~12장)**: 섭동 계수는 유리수로, 원자의 숫자는 eV와 진동수 두 단위로 확인합니다. 수소의 행렬 원소는 SymPy 적분으로, 전이율은 차원 분석으로 한 번 더 봅니다.
  - **산란(13·14장)**: 모든 진폭에서 유니타리성(\(\operatorname{Im}f_l = k\lvert f_l\rvert^2\), 광학 정리)을 확인합니다. 위상 이동은 닫힌 꼴과 수치 적분 두 가지로, 극은 요스트 함수의 영점과 속박 상태 방정식 두 가지로 확인합니다. 낮은 에너지 극한은 \(k\)를 줄여 가며 봅니다.
  - **여러 입자(15·16장)**: 부호가 걸린 식은 모드 둘, 입자 둘의 행렬로 확인합니다. 2차 양자화한 연산자의 행렬 원소를 슬레이터 행렬식으로 직접 계산한 것과 대조합니다. 교환 적분은 유리수로 확인합니다.
  - **디랙 방정식(17장)**: 부호가 걸린 모든 식을 4×4 행렬로 확인합니다. 클리퍼드 대수, \(H^2\), 해의 직교성, 대학원 수리 5장의 관례와의 일치. 비상대론 극한의 각 항은 정확한 준위 공식의 \(\alpha\) 전개와 대조합니다.
  - **6부(18~20장)**: 모든 양을 해밀토니안의 대각화 값과 대조합니다. 격자 결과는 간격을 바꾸어 외삽합니다. 범함수 항등식은 격자(유한 차원)에서 수치로 확인합니다. 흐름 방정식은 (1) 조화 진동자에서 정확한지, (2) 1차 섭동과 맞는지, (3) 격자 풀이와 다항식 자르기가 같은 값으로 가는지, (4) 격자 수·범위·허용 오차를 바꾸어도 같은지의 네 가지를 봅니다.
- **연습문제의 풀이도 모두 검산합니다.** 답이 깔끔하게 떨어지지 않으면 문제의 숫자를 바꿉니다. 퀴즈의 정답과 해설도 다시 계산합니다.
- **그림 속 곡선은 실제 식으로 계산해 그립니다**(4-5절).
- **관례가 다른 곳은 본문에 적습니다.** 5절 표에 "다른 교재와 다른 점"이 있는 기호를 처음 쓰는 장은 `callout warn`으로 차이를 밝힙니다.
- **출처는 직접 확인한 것만 적습니다**(1-3절, 1-5절). 출처가 정리의 어느 항목까지 덮는지, 그 글의 기호가 이 책과 뒤바뀌었는지도 적습니다.
- **앞 책의 정리를 끌어 쓸 때는 그 장 파일에서 가정과 방향을 확인합니다.** 링크한 `id`가 실제로 있고 내용이 맞는지 봅니다.
- **끝나면 HTML을 스크립트로 점검합니다.** 앞 책의 검토에서 되풀이해 나온 것들입니다.
  - 태그 짝, `id` 중복, `a.ref`의 대상, `\( \)`·`\[ \]`의 짝, 8절의 미리 정한 `id`가 모두 있는지
  - **종류 이름 중복 0건**: 정규식 `(정리|예제|정의|공준|손 계산|코드|문제|수학 상자) <a class="ref" href="#(thm|ex|def|post|calc|code|prob|math)-`
  - **`eq-` 참조 바로 앞이 "식"**인지, 정리 이름 뒤에 식 번호를 바로 붙이지 않았는지
  - 참조 뒤 조사(을/를, 와/과, 은/는)
  - `\qquad`, `\quad`로 식 둘을 한 줄에 잇지 않았는지, `class=\"` 꼴(이스케이프된 따옴표)이 0건인지
  - 번호 식이 콜아웃이나 접은 `details` 안에 있지 않은지
  - 점근 뜻의 \(\sim\)에 방향이 있는지(핵심 정리, 문제, 풀이까지)
  - 인라인 분수의 분모에 곱이 있으면 괄호로 묶었는지
  - 정의에서 "A로 정한다"고 한 것이 뒤에서 풀어야 할 방정식으로 다시 나오지 않는지
  - 정리의 가정이 바로 뒤의 예에서 깨지지 않는지. 경계에 있는 예이면 그 사실을 적었는지
  - 절 도입의 한 줄 요약이 정리의 진술과 맞는지
  - 표에 유도하지 않은 값이 있으면 어느 칸인지 표 아래에 밝혔는지
  - 증명 없이 쓴 사실은 "증명 없이 쓴다"고 밝혔는지
  - 결합 상수 글자 하나에 규격화 하나만 썼는지(\(g\)와 \(\lambda = 24g\))
- **페이지 점검**은 CLAUDE.md 7절을 따릅니다. 렌더링 점검은 메인 세션이 합니다.
  - 콘솔 오류 0개, KaTeX 오류(`.katex-error`) 없음, `(참조 오류: …)` 없음
  - 가로 넘침 없음(375px). 코드 블록은 안에서 가로로 스크롤되는지 확인
  - 데스크톱, 모바일(375px), 다크 모드. SVG와 코드 상자가 다크 모드에서 보이는지
  - 손 계산·코드·공준 상자에 번호가 붙고, 실행 버튼을 누르면 "기대 출력과 같습니다"가 나오는지
- **알려진 함정**: SymPy 1.14.0은 `Heaviside`를 두 번 미분해 생긴 `DiracDelta` 도함수의 적분에서 부호가 틀린 값을 냅니다(리팀 조절 함수를 기호로 다룰 때 조심. 끝점 도함수로 직접 계산). `scipy.special.sph_harm`은 이 버전에서 `sph_harm_y(l, m, theta, phi)`로 바뀌었고 인수의 순서가 다릅니다. NumPy 2에서 `np.trapz`는 `np.trapezoid`입니다.

## 10. 진행 방식

CLAUDE.md 5절의 병렬 집필 절차를 따릅니다. 이 책에 맞춘 내용은 다음과 같습니다.

### 10-1. 모델과 effort

이 책은 L4이고 L5 장은 없습니다. CLAUDE.md 4절에 따라 다음과 같이 배정합니다.

| 작업 | 단계 | model / effort |
|---|---|---|
| 기획 (이 문서, 목차) | 6 | fable / high |
| 집필 (01~20장) | 5 | opus / xhigh |
| 검토 (보통 장: 01, 02, 03, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15) | 6 | fable / high |
| 검토 (증명·유도 중심 장: 04, 16, 17, 18, 19, 20) | 7 | fable / xhigh |
| 실험 코드(`assets/sims/`) | 4 | opus / high (물리·수치 정확성이 중요한 L4) |
| 책 홈 `index.html` 다시 쓰기 | 2 | sonnet / high |
| 링크·`id`·슬롯 점검, `books.js` 형식 정리 | 0 | haiku / low |

- **코드 상자의 코드는 그 장의 집필 에이전트가 씁니다.** 본문과 떼어 쓸 수 없기 때문입니다.
- **집필 서브에이전트는 동시에 최대 4개, 검토자(6단계 이상)는 동시에 최대 2개입니다.**
- `Agent`를 부를 때마다 `model`과 `effort`를 위 표대로 지정합니다.
- 최근 1년 안의 연구를 다루는 장이 없으므로 집필 보정은 없습니다.

### 10-2. 시작하기 전에 (메인 세션)

1. `data/books.js`의 `qm-grad` 항목을 기획 결과로 고칩니다(장마다 `desc`를 절 목록으로, `plan.prereq`, `plan.refs`, `plan.notes`). → 2026-12-24에 고쳤습니다.
2. 장 파일은 `templates/textbook.html`을 `books/qm-grad/chapters/chNN.html`로 복사해 만들고, `<body>`의 `data-book="qm-grad" data-field="phys" data-chapter="chNN"`과 `<title>`을 채웁니다. 집필 에이전트에게는 이 파일 하나만 고치게 합니다.
3. 장 파일을 만든 뒤 책 `status`를 `"writing"`으로 바꿉니다(outline 책의 장 링크는 책 홈으로 가기 때문입니다).
4. 책 홈 `books/qm-grad/index.html`을 다시 씁니다. 지금 것은 가목차용입니다. 대학원 수리의 책 홈 구성을 따르고, 0절의 전제 표, 5절의 요약을 `#notation` 표로, 1-4·1-5절의 교재를 참고 교재 표로 옮깁니다.
5. 서브에이전트 지시문 `books/qm-grad/AGENTS.md`와 진행 기록 `books/qm-grad/PROGRESS.md`를 만듭니다. 대학원 수리의 두 파일을 책 `id`와 장 수만 바꾸어 그대로 쓸 수 있습니다. 이 가이드의 절 번호가 같기 때문입니다. 바꿀 곳은 셋입니다: 기준 장의 본보기(이 책 1장이 쓰인 뒤에는 `books/qm-grad/chapters/ch01.html`), 앞 책이 둘이라는 것(학부와 대학원 수리), 공준 상자.
6. CLAUDE.md의 "책을 이어 쓸 때" 줄에 `qm-grad`를 더할지 사용자에게 묻습니다(CLAUDE.md는 사용자의 지시문이라 서브에이전트가 고치지 않습니다).
7. 검산 환경은 9절 첫머리의 것 그대로입니다. 엔진과 실행기는 이미 손 계산·코드·공준 상자를 지원합니다(`book.js`의 `KIND`에 `post`가 있음을 기획 때 확인).

### 10-3. 순서

- **기준 장은 1장입니다.** 단독으로 먼저 쓰고, 사용자가 문체·분량·부품 쓰는 법을 확인한 뒤에 다음으로 넘어갑니다. 1장에서 확정된 것은 11-0절에 적은 뒤 병렬 집필을 시작합니다. 대학원 수리의 1장에서 정한 모양은 이미 이 문서(1-1절, 3절, 4절)에 들어 있으므로, 이 책의 1장이 새로 정할 것은 다음입니다.
  - 물리 책의 문체: 실험에서 시작하는 동기 문단의 길이, 공준 상자의 꼴
  - "링크"로 넘기는 정리를 본문에서 다시 적는 정도(`box math`의 길이)
  - 숫자와 단위가 있는 예제의 꼴, 수치 대각화와 견주는 표의 모양
  - 앞 책 두 권으로 가는 링크의 글귀
- 나머지 19장은 선수 장(8절의 굵은 장)이 끝난 순서로 묶어 병렬로 씁니다. 같은 묶음 안의 장끼리는 서로 8절의 계획 `id`로 링크만 겁니다.

| 묶음 | 장 | 앞 묶음에서 필요한 것 | 비고 |
|---|---|---|---|
| 0 (기준) | 01 | — | 사용자 확인 뒤 진행 |
| 1 | 02, 03, 05, 13 | 01 → 02·03·05. 13은 앞 책만 | 2부와 4부의 첫 장 |
| 2 | 04, 06, 08, 14 | 03 → 04, 05 → 06·08, 13 → 14 | 04는 검토 7단계 |
| 3 | 07, 09, 10, 18 | 05 → 07, 02·03·05 → 09, 06·08 → 10, 04 → 18 | 3부와 6부의 첫 장. 18은 검토 7단계 |
| 4 | 11, 12, 15, 19 | 08 → 11, 03·06·08 → 12, 06·08·13 → 15, 18 → 19 | 5부의 첫 장. 19는 검토 7단계 |
| 5 | 16, 17, 20 | 15 → 16, 09·10 → 17, 19 → 20 | 셋 다 검토 7단계 |

- 장마다 검토 서브에이전트를 띄웁니다(10-1절의 단계). 검토자는 고치지 않고 지적만 합니다. 지적은 메인 세션이 반영하거나, 그 장을 쓴 서브에이전트에게 이어서 보냅니다.
- 검토자는 동시에 2개까지이므로 한 묶음의 검토는 두 번에 나누어 돌립니다.
- 검토자에게는 본문과 함께 **코드 상자를 실제로 돌려 보게** 하고, 8절의 기대 값과도 대조하게 합니다.
- 한 묶음의 검토와 반영이 끝나면 메인 세션이 `books.js`의 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올린 뒤 페이지를 점검합니다(9절). 11-4절에 그 장의 `id`와 번호를 적고, 검토에서 나온 공통 규칙은 11-0~11-3절에 적습니다.
- 사용자가 원하면 묶음이 끝날 때마다 각 부의 첫 장(05, 10, 13, 15, 18)을 확인받고 다음 묶음으로 넘어갑니다.
- 꿰는 예의 숫자(8절 머리의 표)는 10·11·18·19·20장이 함께 씁니다. 어느 장이든 표와 다른 값을 얻으면 그 묶음을 멈추고 메인 세션이 원인을 찾습니다.

### 10-4. 집필 에이전트에게 줄 것

CLAUDE.md 5-2절의 항목에 더해 다음을 프롬프트에 넣습니다(`AGENTS.md`에 적어 두고 그 절을 가리키면 됩니다).

- 이 문서의 경로와 읽을 곳(0~7절, 9절, 11절, 8절의 자기 장과 선수 장 항목, 8절 머리의 꿰는 예 표)
- 등급(L4)과 독자(0절, 1절)
- 선수 장이 이미 쓰였으면 그 장의 파일 경로와 실제로 정의된 `id` 목록. 아직 쓰이지 않은 장은 8절의 계획 `id`만 쓰고 번호 없이 링크한다는 것
- 앞 책 두 권의 장 파일 경로(`books/math-phys/chapters/`, `books/math-phys-grad/chapters/`)와, 0절 표의 `id`로 링크한다는 것
- 검산 환경: Python을 실행하는 명령과 scratchpad 경로
- 무료 원문의 목록(1-5절)과, 유료 교재는 펼쳐 볼 수 없으므로 순서와 주제만 참고한다는 것
- 고칠 수 있는 파일은 맡은 장의 HTML 하나뿐이라는 것. 커밋하지 않는다는 것
- 보고 형식: (1) `desc` 요약 1~2문장, (2) 만든 `id` 가운데 뒤 장이 링크할 만한 것과 자동 번호, (3) 앞 장·다른 장과 겹치거나 기대는 곳, (4) 검산한 것과 못 한 것, 코드 상자마다 버전과 실제 출력, 8절의 기대 값과 다른 것, (5) GUIDE·`books.js`·`assets` 변경 제안과 5절의 관례와 어긋난 것, (6) 파일 크기

### 10-5. 장을 더하거나 바꿀 때

- 장 번호, `id`, 다른 장과 다른 책의 링크가 바뀌지 않도록, 새 장은 기존 장 사이에 끼우지 않고 **21장부터 이어 붙입니다.** 후보는 다음과 같습니다.
  - 열린 계와 결어긋남(밀도 연산자의 동역학): `black-holes`가 필요로 하면
  - 양자 정보의 기초(얽힘의 척도, 순간 이동)
  - 초대칭 양자역학(인수분해 방법, 위튼 지표): 대학원 수리 20장의 초대칭 예와 이어 `qft`로 가는 다리를 하나 더 놓을 때
  - 0+1차원 페르미온과 스핀의 경로적분
- 장을 더할 때는 `books.js`, 이 문서의 2절 표·6절·8절·10-3절, 책 홈을 함께 고칩니다.
- 장을 쓰다가 대학원 수리에 없는 수학이 필요해지면, 이 책 안에서 길게 세우지 않고 **대학원 수리에 절이나 장을 더하는 쪽을 먼저 검토합니다**(그 가이드 10-5절).
- 5절의 관례를 바꾸면 8절의 기대 값, 뒤 책의 GUIDE, DECISIONS.md 7-4절을 함께 봅니다.
- 커밋, 푸시, 브랜치 만들기는 사용자가 요청할 때만 합니다(CLAUDE.md 1절).

## 11. 집필하며 정한 것

집필과 검토에서 정한 것을 적는 절입니다. 앞 절과 겹치면 이 절이 나중 결정입니다. 기획 단계에서는 비워 둡니다.

### 11-0. 기준 장(1장)에서 정한 모양

1장을 쓰고 검토한 뒤에 정한 모양입니다(2026-12-24). 3절·4절과 겹치면 여기가 기준입니다.

**머리와 동기 문단**

1. 리드 문단은 3문장입니다.
2. 절마다 동기 문단이 하나이고 5~6문장입니다. 순서는 실험 사실이나 앞 절에서 막힌 곳 → 기대와 어긋나는 점 → 이 절이 답할 질문입니다. 식은 되도록 넣지 않고, 장치와 기호는 둘째 문단에서 정합니다.
3. 실험으로 시작하면 첫 문장은 관측된 사실 하나이고 출처를 바로 뒤 괄호에 적습니다. 이상화한 실험은 "이상적인 장치로 얻는 결과"라고 밝힙니다.
4. **유도의 출발점으로 삼는 사실에는 꼬리표를 붙입니다.** "실험 사실로 받아들인다", "가정이다", "n장에서 유도한다" 가운데 하나입니다.

**공준 상자** (1·3·15장)

5. 상자 제목은 짧은 이름입니다. 안에는 진술 1~2문장과 번호 식 하나, 일반 꼴(연속 스펙트럼 등)로 넓히는 문장까지만 넣습니다. 이유, 예, 해석, 유도한 식은 상자 밖에 둡니다.
6. 상자 앞에는 실험이 이것을 요구하는 까닭을, 뒤에는 `<b>공준이 말하는 것.</b>`과 `<b>공준이 말하지 않는 것.</b>` 두 문단을 이 순서로 둡니다. 공준에 필요한 새 말은 바로 앞의 `box def`에서 정의합니다.
7. 공준을 가리킬 때 같은 장은 `a.ref`, 다른 장은 `<a href="ch01.html#post-born">공준 3</a>`입니다. 링크 없는 맨 숫자는 쓰지 않습니다. 핵심 정리에서도 같습니다.

**앞 책의 정리를 다시 적기**

8. `box math`는 장당 1~3개입니다. 조건을 포함한 진술 2~5문장, 식은 하나까지, 앞 책 링크, 끝에 이 책에서 쓰는 뜻이나 표기 차이를 적습니다. 증명은 쓰지 않습니다. 한 문장으로 끝나는 인용은 상자 없이 본문에서 링크합니다.
9. 선수 지식 줄에서 "'학부'는 『수리물리학』", "『수리물리학 (대학원)』(줄여서 '대학원 수리')"라고 한 번 풉니다. 그 뒤로는 "학부 9장의 디랙 표기", "대학원 수리 11장의 스펙트럼 정리"처럼 **책, 장, 대상 이름까지 모두** 링크 글로 씁니다. 장 번호만 쓰지 않습니다. 앞 책과 용어나 기호가 다르면 처음 쓰는 자리에서 괄호로 밝힙니다.

**정리와 증명**

10. **정리 상자는 혼자 읽히게 씁니다.** 가정은 진술에 모두 넣고(증명 안에서 처음 나오는 가정이 없게), 상자 밖에서 정의한 기호는 식 참조로 가리킵니다.
11. 장의 중심 정리는 상자 밖에 펼쳐 증명하고, 가정을 쓰는 단계에 "이제 정의역의 가정을 쓴다"처럼 표시합니다. 정리의 가정이 깨지는 물리 예는 `callout warn`에 결론만 쓰고 계산은 연습문제로 보냅니다.
12. 상자 제목에는 영어를 넣지 않습니다. 영어는 용어가 본문에 처음 나오는 자리에서 병기합니다.
13. 정의나 정리 바로 뒤에 구체 예가 와야 합니다. 첫 예가 다음 정리 뒤에 있으면 순서를 바꿉니다.

**예제, 손 계산, 코드**

14. 숫자와 단위가 있는 예제: 문제에 기호와 값을 함께 줍니다("속력 \(v = 660\) m/s"). 풀이는 기호로 끝까지 푼 식 하나 → 대입한 중간값(2~3자리) → 결과 순서입니다. 단위는 수식 밖에 보통 글자로 씁니다. 상수는 5-2절의 값입니다. `확인`에는 차원과 측정값(출처), 근사가 뺀 것과 믿을 수 있는 범위를 적습니다.
15. 이상화한 계의 예제는 분수로 끝까지 쓰고 소수는 마지막에만 붙입니다. 작은 계 하나를 여러 절이 이어 씁니다(1장의 3준위 계).
16. "어디에 쓰이나"는 같은 장의 뒤 절을 가리켜도 되지만, **뒤 장이나 뒤 책을 하나는 함께** 가리킵니다.
17. 넓힌 결과에 닫힌 식이나 정확한 값이 있으면 코드 안에서 `# 검산:` `assert`로 견줍니다. 설명문의 말로 대신하지 않습니다.
18. 표본을 뽑는 코드는 "확률, 빈도, 차이/표준 오차"를 찍고, 맞는지는 표준 오차로 말합니다.
19. **근사와 수치 대각화를 견주는 표**: 열은 매개변수나 준위 → 근사 값(차수나 방법마다 한 열) → 정확한 값(수치 대각화) → 차이나 비의 순서입니다. 자릿수는 근사와 정확한 값이 갈라지는 자리보다 한 자리 더 적습니다. 정확한 값을 얻은 방법(기저나 격자의 크기)은 표 아래 한 줄로 적습니다. 코드가 같은 표를 찍으면 본문에 되풀이하지 않고 `code-note`에서 읽는 법만 적습니다.

**그림, 분량, 그 밖**

20. SVG 글자는 실제 글꼴에서 더 넓어지므로 오른쪽 여백을 10px 이상 둡니다. 그림 속 각 φ는 글자 `ϕ`(U+03D5)를 씁니다.
21. 해석 문제처럼 범위 밖의 논의는 장 끝의 `callout deep` 하나에 모읍니다.
22. `\quad`는 `aligned`에서 이어지는 줄의 들여쓰기(`&\quad +`)와 글자 꼬리표 뒤에만 씁니다.
23. 절은 12~18KB가 보통입니다. 25KB는 그림과 코드를 포함해 잽니다. 1장처럼 주제가 갈리면 절을 하나 늘려 8개까지 둘 수 있습니다. 연습문제는 약 20KB입니다.
24. 인라인의 빗금 분수에서 분모가 곱이면 **늘** 괄호로 묶습니다: `\hat p^2/(2m)`, `dk/(2\pi)`, `\hbar^2/(2m)`, `1/(4\sigma^2)`. 이 가이드의 본문에 `\hat p^2/2m`처럼 적힌 곳이 있어도 장에서는 이 꼴로 씁니다(2장 검토, 2026-12-25).
25. 수식 밖에 보통 글자로 쓰는 단위의 지수는 유니코드 위첨자로 씁니다: `m²`, `nm⁻¹`, `m/s²`. `m\(^2\)` 꼴은 쓰지 않습니다(13장 검토, 2026-12-25).

### 11-1. 관례와 기호

- **첨자**: 고유값은 \(a, b\), 기저 첨자는 \(i, j\), 합성계에서 부분계 \(B\)의 기저 첨자는 \(\mu, \nu\)입니다(1장).
- 부분계의 이름 \(A, B\)와 관측 가능량 \(A, B\)가 같은 글자입니다. 합성계를 다루는 절에서는 관측 가능량을 \(M, M'\)이나 \(A_1, B_1\)로 씁니다. 연산자를 구별할 때는 위첨자 \(P^A_{+1}\)를 씁니다.
- \(\lvert{-}\hat{\mathbf n}\rangle = -e^{-i\phi}\sin\tfrac\theta2\lvert+\rangle + \cos\tfrac\theta2\lvert-\rangle\)입니다(1장 `eq-spin-half-state` 둘째 줄, 학부 8장과 같음). 1장 식 (1.3)의 \(\lvert{-}\hat{\mathbf x}\rangle\)와는 전체 위상 \(-1\)만 다릅니다.
- 슈테른-게를라흐 장치는 SG(\(\hat{\mathbf n}\)), CHSH 연산자는 \(\mathcal C = A_1\otimes(B_1 + B_2) + A_2\otimes(B_1 - B_2)\)입니다.
- 상태의 매개변수가 방향의 각 \(\theta\)와 겹치면 \(\vartheta\)로 씁니다(1장의 \(\cos\vartheta\lvert{+}{-}\rangle - \sin\vartheta\lvert{-}{+}\rangle\)).
- 공간의 전달 행렬은 \(\mathsf M\)입니다(18장의 유클리드 전달 행렬 \(\mathsf T\)와 구별). 양쪽 파수가 다르면 투과 계수는 \(T = (k_2/k_1)\lvert t\rvert^2\)이고, 5-1절의 \(T = \lvert t\rvert^2\)은 파수가 같을 때입니다. 투과 계수 \(T\)와 병진 \(T(a)\)는 인수로 구별합니다(2장).
- 확률 밀도는 밀도 연산자 \(\rho\)와 겹치므로 \(\lvert\psi\rvert^2\)로 씁니다(2장). 가우스 파속의 \(\sigma\)는 \(\Delta x = \sigma\)가 되는 폭입니다(\(\psi \propto e^{-x^2/(4\sigma^2)}\)). 실험 `qm-packet`의 σ는 이것의 \(\sqrt2\)배입니다.
- 회전의 기호(5장): 기울인 축의 각운동량은 \(J_n = \hat{\mathbf n}\cdot\mathbf J\), 물체 축 성분은 \(\bar J_a\)이고 교환 관계의 부호가 반대입니다. 자세를 돌리는 회전은 \(Q\), 물체 축 회전 연산자는 \(W(Q)\), 회전 상수는 \(B, C\)입니다. 상태의 이름표 \(\alpha\)와 오일러 각 \(\alpha\)는 글자가 같으므로 함께 나오는 자리에서 밝힙니다. \(m\)은 자기 양자수이고, 질량과 함께 나오면 질량에 첨자를 붙입니다(5.1절 콜아웃).
- 시간 전개의 기호(3장): 에너지의 불확정도는 \(\Delta H\)(간격 \(\Delta E\)와 구별), 라비 진동수 \(\Omega\)와 어긋남 \(\Delta\)는 수, 일반 회전 벡터는 \(\boldsymbol\omega\), 구동 진동수는 \(\omega_d\), 푸아송 괄호는 \(\{A, B\}_{\mathrm{PB}}\)입니다. 전파 인자 \(K(x, t; x', t')\)의 인수 순서는 대학원 수리 21장의 열 핵과 다르고 3.6절에서 밝혔습니다.
- 산란의 기호(13장): 운동량 전달 \(\mathbf q\), 중간 상태의 파수 \(\mathbf p\), 충돌 변수 \(b\), 아이코날 위상 \(\chi(b)\)(9장의 게이지 함수 \(\chi\)와 글자가 같음), 조머펠트 매개변수 \(\eta = Z_1Z_2\alpha c/v\), 보른 급수의 수렴 상수 \(M_V\)(쿠머 함수 \(M(a, b, z)\)와 구별). 퍼텐셜의 세기 \(g\)는 퍼텐셜마다 부호와 차원이 다르므로 쓸 때마다 정의를 적습니다. \(f_0\)은 방향 평균(s파) 진폭, \(f^{(n)}\)은 보른 급수의 \(n\)번째 항, \(f(0)\)은 앞쪽 진폭입니다.
- 각운동량 합성의 기호(6장): 궤도가 앞, 스핀이 뒤입니다(\(l \otimes \tfrac12\), \(\lvert m_l; \uparrow\rangle\)). 계수 안에 음수가 있으면 쉼표를 씁니다(\(\langle j_1, -m_1; \ldots\rangle\)). 셋을 합친 불변 상태는 \(\lvert\omega\rangle\), 스피너 구면 조화 함수는 \(\mathcal Y_l^{jm}\)(5장 문제 5.7의 \(\mathcal Y\)와 다름), 스핀-궤도 상수는 \(H_{\mathrm{so}} = (\xi/\hbar^2)\mathbf L\cdot\mathbf S\)의 \(\xi\)(에너지 차원), 초미세 상수는 \(A\), 사중극 연산자는 \(Q_{zz}\)이고 그 값이 \(Q\)입니다. 란데 인자는 어디서나 \(g_j\), 스핀의 것은 \(g_s\)입니다.
- 중심력의 기호(8장): \(\kappa\)는 쿨롱의 세기 \(e^2/(4\pi\varepsilon_0)\)뿐이고 감쇠 상수는 \(\gamma\)입니다(2·14장의 \(\kappa\)에 해당. 14장이 8장 식을 쓸 때는 \(\gamma \to \kappa\)로 읽음). 원심력 항을 더한 퍼텐셜은 \(W_l\)(6부의 유효 퍼텐셜과 구별), 이심률은 \(\zeta\), 일반 질량은 \(M\), 굵은 \(\mathbf M, \mathbf N\)은 두 벌의 각운동량(대학원 수리 3장의 \(A_i, B_i\))입니다. \(\langle2p_0\vert K_z\vert2s\rangle = +\hbar\)입니다.
- 이산 대칭의 기호(7장): 7.4~7.5절의 \(j\)는 자리 번호, \(n\)은 띠 번호, \(t\)는 건너뛰기 진폭(투과 진폭과 함께 나오면 \(t(k)\)), 전기장의 크기는 \(\mathcal E\), 유효 질량은 \(M_{\mathrm{eff}}\)입니다. 축퇴의 뜻으로 "겹침"을 쓰지 않습니다("두 겹" 같은 개수는 씀).
- 경로적분의 기호(4장): \(\varepsilon\)은 시간 간격, \(\eta\)는 수렴용(\(e^{-\eta\sum x_j^2}\), \(\eta \to 0^+\)), \(N\)은 조각의 수이고 중간 점은 \(N - 1\)개입니다(대학원 수리 19장은 중간 점이 \(N\)개). 퍼텐셜은 양 끝에 반씩 나누는 대칭 분할이라 18장의 전달 행렬 \(\mathsf T\)와 같은 꼴입니다. 요동 행렬은 \(\mathsf B\), 소행렬식은 \(D_n\), \(f(T) = \lim\varepsilon D_{N-1}\), 요동 인자는 \(F(T)\), 지난 초점의 수는 \(\nu\), 외력은 \(J(t)\)(19장의 원천과 같은 글자), 고리의 둘레는 \(\ell\), 감긴 수는 \(w\)입니다.
- 동일 입자의 기호(15장): 곱 상태는 \(\lvert ab\rangle\)(첫 자리가 1번 입자), 크기 1인 상태는 \(\lvert i_1\cdots i_N\rangle_+ = \sqrt{N!/\prod n_i!}\,\mathcal S\lvert\cdots\rangle\), \(\lvert\cdots\rangle_- = \sqrt{N!}\,\mathcal A\lvert\cdots\rangle\), 슬레이터 상태는 \(i_1 < i_2 < \cdots\) 순서이고 \(a_{i_1}^\dagger\cdots a_{i_N}^\dagger\lvert0\rangle\)과 같습니다. 장 연산자로 쓴 파동함수는 \(\Psi(x_1, \ldots, x_N) = \tfrac1{\sqrt{N!}}\langle0\vert\hat\psi(x_N)\cdots\hat\psi(x_1)\vert\Psi\rangle\)의 순서여야 식 (15.29)와 부호가 같습니다. 교환을 말할 때의 \(J, K\)는 직접·교환 적분, 쌍 상관은 \(g_{ss'}\), 스핀 하나의 밀도는 \(n_s\), 압력은 \(P\)입니다.
- 부분파의 기호(14장): \(\mathcal V = 2mV/\hbar^2\), 우물 안의 파수는 \(K\)(8장의 \(q\)), 감쇠 상수는 \(\kappa\)(8장의 \(\gamma\)), 이 장의 \(\gamma\)는 극 \(k_p = k_r - i\gamma\)의 허수부입니다. 나가는·들어오는 자유 해는 \(w_l^\pm\), 원점에서 \(r^{l+1}\)로 시작하는 해는 \(\varphi_l\), 로그 도함수는 \(\beta_l\)(오일러 각 \(\beta\)와 구별), 론스키안은 \(\mathcal D_l\)(경로적분의 측도와 구별)입니다. \(\pi\)의 배수는 \(\delta_l(\infty) = 0\)으로 정합니다.
- 전자기장의 기호(9장): 전자의 전하는 \(q = -e\), 전하의 부호는 \(s_q\), 운동 운동량은 \(\boldsymbol\pi\), 플럭스 비는 \(f = q\Phi/h\)(전자는 \(-\Phi/\Phi_0\). 13장의 산란 진폭과 글자가 같음), 인도 중심은 \(X, Y\), 자기 전하는 \(g\)(단위 Wb), 자기 병진은 \(\mathcal T_x, \mathcal T_y\)입니다. \(\phi\)는 9.1·9.6절에서 스칼라 퍼텐셜, 나머지 절에서 방위각입니다. 대학원 수리 9장의 \(q\)는 이 장의 \(q/\hbar\)입니다.
- 섭동론의 기호(10장): 환산 그린 연산자는 \(\bar G_n\), 편극률은 \(\alpha_{\mathrm d}\)(미세 구조 상수 \(\alpha\)와 구별), 슈타르크 갈래의 번호는 \(k\)(\(\Delta E = -\tfrac32nk\,ea_0\mathcal E\), \(K_z\)가 양수인 상태가 내려감), 스핀-궤도 상수는 \(\xi_{nl}\), 다윈 항은 \(H_{\mathrm{Dar}}\)(17장의 디랙 해밀토니안 \(H_{\mathrm D}\)와 구별), 핵스핀은 \(\mathbf I\), 전체는 \(\mathbf F\)입니다. 질량은 \(M\)입니다(\(m\)은 자기 양자수).
- 유클리드 경로적분의 기호(18장): 시간 간격은 \(a\)(4장의 \(\varepsilon = -ia\)), 온도는 늘 \(k_BT\)로 붙여 쓰고 맨 \(T\)는 실시간의 전체 시간, 18.6·18.7절의 허수 시간의 길이는 \(\ell = \beta\hbar\), 순간자의 밀도는 \(R\)(\(E_1 - E_0 = 2\hbar R\). 20장의 조절 함수 \(R_k\)와 구별), 열적 폭은 \(w_T\), 엔트로피는 \(S_{\mathrm{vN}}\)입니다. 18장의 푸리에 계수 \(x_n\)은 \(\beta^{-1/2}\) 규격화라 5-7절의 \(\tilde\phi(p)\)와 \(\sqrt\beta\)만큼 다릅니다(\(\int_0^\beta e^{i\omega_n\tau}x\,d\tau = \sqrt\beta\,x_n\)). 18장의 \(G(\tau)\)는 연결 상관 함수가 아닙니다.
- 변분법과 WKB의 기호(11장): \(\kappa(x)\)는 운동량 차원입니다(2장은 파수, 8장은 쿨롱의 세기). 양자화 조건에 더하는 수는 \(\nu\)(대학원 수리 16장의 \(\alpha\). 4장의 \(\nu\)와 다름), 장벽 지수는 \(\theta\), 좌표를 돌리는 각은 \(\vartheta\), 시험 전하는 \(Z'\), H₂⁺의 직접 항과 겹침 항은 \(D, X\), 일함수는 \(W_0\)입니다. 준안정 상태는 \(E = E_r - i\Gamma/2\), \(\Gamma = -2\operatorname{Im}E\)입니다.
- 디랙 방정식의 기호(17장, ħ = c = 1): 디랙 해밀토니안은 \(H_{\mathrm D}\), 다윈 항은 \(H_{\mathrm{Dar}}\), \(K_{\mathrm D} = \beta(\boldsymbol\Sigma\cdot\mathbf L + 1)\)의 고유값은 \(k_j = \pm(j + \tfrac12)\)(교재의 \(\kappa\)는 \(-k_j\)), 큰·작은 성분은 \(\psi_A, \psi_B\), 왼손·오른손은 \(\psi_L, \psi_R\), 헬리시티는 \(h = \pm\tfrac12\), 빠르기는 \(\zeta\)입니다. \(\kappa\)는 17.5~17.6절에서 쿨롱의 세기, 17.7절에서 클라인 계단의 성분비의 비입니다. 굵은 \(\boldsymbol\alpha\)와 \(\alpha^i\)는 행렬, 맨 \(\alpha\)는 미세 구조 상수입니다.
- 2차 양자화의 기호(16장): \(\mathcal S_+ = \mathcal S\), \(\mathcal S_- = \mathcal A\). 겹부호와 \([A, B]_\mp\)는 위가 보손, 아래가 페르미온입니다. 생성 연산자는 새 입자를 첫 자리에 넣고, 스핀이 있으면 모드 순서는 1↑, 1↓, 2↑, 2↓입니다. 행렬 표현의 기저는 첫 모드가 가장 빨리 변합니다(뒤 모드가 크로네커 곱의 왼쪽). 채운 공간으로의 사영은 \(P_\Phi\), 폭 연산자는 \(f\), 밀도 연산자에는 늘 인수를 붙여 \(n(\mathbf r)\)입니다.
- 시간 의존 섭동의 기호(12장): 조화 섭동은 \(\mathcal Ve^{-i\omega t} + \mathcal V^\dagger e^{i\omega t}\), 결합 세기는 \(\mathcal J(E)\), 상태 밀도는 \(\rho(E)\)(밀도 연산자와는 인수로 구별), 빛의 에너지 밀도는 \(u(\omega)\), 12.8절의 \(\Delta\)는 에너지(3장의 어긋남과 다름), 훑는 빠르기는 \(v\)입니다. 위상은 9장과 같이 동역학적 위상과 베리 위상 \(\gamma\)로 나눕니다.
- 유효 작용의 기호(19장): 이 장의 \(G\)는 **연결** 상관 함수, \(G_0(\tau)\)는 자유 전파 함수이고 \(G_0(0)\)은 \(\tau = 0\)의 값입니다. 자체 에너지는 \(\Gamma^{(2)} = p^2 + \omega^2 + \Sigma\)(1PI 도형의 합은 \(-\Sigma\)), 스펙트럼의 무게는 \(w_n\)이고 \(w_1\)이 파동함수 재규격화 상수, 미분 전개의 계수는 \(Z(\phi)\)입니다(\(1 \le Z(\phi_0) \le 1/w_1\)). 분배 함수 \(Z(\beta)\), \(Z[J]\)와는 인수로 구별합니다. \(\hbar\)를 되살리면 \(W = \hbar\ln Z\), \(\Delta_n = (E_n - E_0)/\hbar\)입니다.
- 함수적 RG의 기호(20장): \(k\)는 RG 척도, \(p\)는 유클리드 진동수, \(u_k = k^2 + U_k''\), \(k_c\)는 언덕이 사라지는 척도입니다. \(A_k, B_k, s, X\)는 20.4절에서만 쓰고, 그 절의 \(G_k\)는 자유 전파 함수, 다른 절에서는 완전한 전파 함수입니다.

### 11-2. 장 사이의 몫

- 1장은 CHSH 부등식을 1.8절로 떼어 절이 8개입니다(2026-12-24, 검토 의견). 스핀의 평균이 \(\tfrac\hbar2\cos\theta\)라는 것은 1장에서 실험 사실로 받아들이고 5장 예제 `ex-tilted-arrow`에서 유도합니다.
- 비조화 진동자의 음의 결합에서 생기는 허수부는 10장이 진술하고(`eq-anharmonic-imaginary-part`), 11장이 WKB로(문제 `prob-code-rotated-oscillator`), 18장이 튕김 해로(`eq-bounce-decay-width`) 유도합니다. 부호는 절단 위쪽에서 \(+\)이고 \(\Gamma = -2\operatorname{Im}E\)는 아래쪽 값입니다.
- 17장은 손 계산과 코드를 세 쌍으로 바꾸었습니다: `calc-dirac-plane-wave` → `code-dirac-algebra`(17.3절), `calc-dirac-pauli-limit` → `code-dirac-hydrogen`(17.6절), `calc-klein-step` → `code-klein-step`. 디랙 수소의 준위는 계획(B)과 달리 완전히 유도합니다(2차 방정식으로 바꾸어 8장의 쿨롱 해를 씀).
- 크라머스 정리의 조건은 핵 스핀까지 센 전체 각운동량이 반정수라는 것입니다. 수소의 \(F = 0\) 준위(6장 예제 6.1)는 한 겹입니다(7장 검토).
- 12장은 7절을 「단열 정리」와 12.8 「란다우-제너 전이」로 나누어 절이 8개입니다(2026-12-25, 25KB 규칙). 플랑크 분포와 볼츠만 인자는 식만 빌리고 18장이 유도합니다(`math-thermal-light`).
- 9장 예제 `ex-rotating-field-exact`가 돌아가는 자기장 속 스핀을 정확히 풀고 베리 위상과 견줍니다. 12장은 링크만 하고, 단열 정리의 증명을 맡습니다.
- 3장 예제 3.9 (다)가 1차 전이 확률 `eq-rabi-first-order`를 정확한 라비 공식과 견줍니다. 12장은 이것을 링크하고, 같은 비교를 되풀이하지 않습니다.
- 2장은 2.7절을 「1차원 퍼텐셜: 속박 상태」와 2.8 「산란 상태와 전달 행렬」로 나누어 절이 8개입니다(2026-12-25). 2차원 델타 퍼텐셜에서 결합 상수가 자르기에 따라 바뀌는 예(문제 2.5)는 `qft` 10·11장을 가리킵니다.
- 1장의 공준 4는 집합 \(\Omega\)로 가려낸 측정(\(E_A(\Omega)\)로 사영)까지 적습니다. 2장의 위치 측정은 이 꼴을 가리킵니다.
- 13장은 정확한 단면적 몇 개를 "14장의 부분파 합"으로 구한 값이라며 인용합니다. 14장의 코드가 다시 얻어야 합니다: 구형 우물 \(K_0 = a = 1\)의 \(\sigma(k = 0.5, 1, 2, 4) = 2.920481, 1.504744, 0.380216, 0.096999\), 13.4절의 유카와 표, 13.7절의 아이코날 표(\(y = 2\)), 수소 정적 퍼텐셜의 \(0.502\,a_0^2\). 델타 껍질의 분모(13장 `eq-delta-shell-amplitude`)는 14장 요스트 함수와 같은 식입니다.
- 정리 4.3(준고전 전파 인자)의 가정은 \(V\)의 2계 이상 도함수가 유계라는 것입니다. \(gx^4\)은 가정 밖이므로 뒤 장이 이 정리를 비조화 진동자에 쓰지 않습니다. 문제 4.4 (나)와 4.5는 18장의 분배 함수와 격자 진동자를, 문제 4.9는 19장의 \(Z[J]\)를 미리 가리킵니다.
- 허버드 이합체에서 단일항이 낮은 까닭(건너뛰기, \(-4t^2/U\))은 16장이 설명합니다. 15장 문제 `prob-slater-matrix-elements`의 "바꾼 자리 그대로" 규칙은 \(a_p^\dagger a_i\)와 부호까지 같아 16장이 대조표로 쓸 수 있습니다.
- 헬륨의 하트리-폭 값은 \(E_{\mathrm{HF}} = -2.861680\,E_h\), \(\varepsilon = -0.9180\,E_h\)입니다(16장 문제 `prob-code-helium-hartree-fock`). 일반 윅 정리의 증명은 `qft` 5장입니다.
- 유효 퍼텐셜의 휘어진 정도와 간격은 다릅니다: \(\sqrt{V_{\mathrm{eff}}''(0)} = 1 + 3g - \tfrac{35}2g^2\), 간격은 \(1 + 3g - 18g^2\). 20장의 LPA는 앞의 것을 어림합니다. 고리 전개는 \(U\)가 볼록 껍질과 같은 곳에서만 맞습니다(이중 우물 \(\hbar = 0.1\), \(\phi = 0.8\)에서 2루프 0.1328, 정확한 값 0.0973).
- 20장은 캘런-시만직 조절 함수의 흐름과 손 계산을 3절에 두었습니다. \(g = 1\)의 \(U_0''(0) = 3.762087\)입니다(기획 값 3.762076은 \(\phi^{16}\) 자르기의 값). \(\phi^4\) 자르기의 고정점이 만드는 갈림은 자르기의 가짜이고, 자르지 않은 LPA 고정점 방정식에는 연속족이 있습니다(수치로 본 것).

### 11-3. 더한 용어

- 1장: 확률 진폭(probability amplitude), 반직선(ray), 상태 벡터, 중첩(superposition), 간섭, 두 준위 계(two-level system), 축퇴도, 불확정도, 블로흐 구(Bloch sphere, 순수 상태)와 블로흐 공(Bloch ball, 혼합 상태 포함), 순수도(purity, \(\operatorname{tr}\rho^2\)), 곱 상태(product state), 벨 상태, 얽힘 엔트로피(entanglement entropy).
- 학부의 "투영 연산자"는 이 책에서 "사영"입니다(1장에서 밝힘).
- 2장: 파동함수, 확률 밀도, 위치 켓, 병진, 마디(node), 문턱(threshold), 밀기(\(e^{iq\hat x}\), kick), 반사·투과 진폭, 전달 행렬, 가우스 파속.
- 5장: 능동·수동 회전, 사영 표현, 스칼라·벡터 연산자, 스피너, 초선택 규칙, 자기 양자수, 길쭉한·납작한·구형 팽이, 대칭축, 회전 상수.
- 3장: 닫힌 계, 라머 진동수, 라비 진동수, 어긋남(detuning), 회전파 근사, 회전 기준틀(rotating frame), \(\pi\) 펄스, 스핀 메아리, 보존량, 수 연산자, 과완비, 압착 상태, 되살아남(revival).
- 13장: 산란 상태, 운동량 전달, 충돌 변수, 뫼러 연산자, 점근 완비성, 에너지 껍질 위·밖(on-shell, off-shell), 분리 가능 퍼텐셜, 델타 껍질, 검은 원판, 러더퍼드 단면적, 조머펠트 매개변수.
- 6장: 곱 기저·결합 기저, 삼각형 조건, 환산 행렬 원소, 스피너 구면 조화 함수, 에르미트 텐서, 텐서의 스칼라곱, 벡터 모형, 간격 규칙, 전기 사중극 모멘트, 진동자 세기.
- 8장: 환산 질량, 지름 함수, 지름 방정식, 주양자수, 원자 단위, 껍질, 룽게-렌츠 벡터, 크라머스 점화식(크라머스 정리와 구별), 양자 결손, 원형 상태.
- 7장: 대칭 변환, 극벡터·축벡터, 유사스칼라, 격자 상수, 결정 운동량, 브릴루앙 영역, 띠·띠틈, 델타 빗, 강결합 모형, 건너뛰기 진폭, 유효 질량, 블로흐 진동, 반유니타리, 크라머스 축퇴.
- 4장: 합성 성질, 시간 분할, 이산 작용, 위상 공간 경로적분, 요동 인자, 판 블렉 행렬식, 준고전, 초점·초선, 마슬로프 위상, 바일 순서, 중점 규칙, 시간 순서 곱, 감긴 수.
- 15장: 동일 입자, 교환 연산자, 순열 연산자, 교환 축퇴, 대칭화·반대칭화, 보손·페르미온, 겹침 밀도, 직접 적분·교환 적분, 파라헬륨·오르토헬륨, 훈트 규칙, 모트 단면적, 애니온, 슬레이터 상태, 쌍 상관 함수, 교환 구멍, 페르미 파수·에너지, 축퇴압.
- 14장: 위상 이동, 부분파, s파·p파·d파, 산란 길이, 유효 범위, 가상 상태, 유니타리 한계, 배경 위상, 위상 함수, 요스트 함수, 레빈슨 정리, 브라이트-위그너 공식, 시간 지연, 레제 극, 분산 관계.
- 9장: 정준·운동 운동량, 최소 결합, 사이클로트론 진동수, 자기 길이, 란다우 게이지·대칭 게이지, 플럭스 양자, 인도 중심, 자기 병진, 지속 전류, 동역학적 위상, 베리 위상, 체른 수, 파이얼스 위상.
- 10장: 중간 규격화, 환산 그린 연산자, 유효 해밀토니안, 축퇴 섭동론, 편극률, 다윈 항, 페르미 접촉 항, 파셴-바크 효과, 최적 절단.
- 18장: 허수 시간·유클리드 작용, 분배 함수, 깁스 상태, 자유 에너지, 역온도, 마쓰바라 진동수, 전달 행렬, 열 평균, 열적 폭, 순간자, 묽은 순간자 기체, 영모드·집단 좌표, 튕김 해, 음의 모드.
- 11장: 시험 함수, 변분 원리, 최소-최대 원리, 가림(screening), 겹침 행렬, 본-오펜하이머 근사, 장 방출, 준안정 상태, 가모프 지수, 가이거-너톨 관계, 랭거 보정.
- 17장: 클라인-고든 방정식, 디랙 방정식, 표준 표현·바일 표현, 헬리시티, 스핀 합, 고든 분해, 파울리 극한, 폴디-바우트하위선 변환, 짝수·홀수 연산자, 떨림 운동, 클라인 역설, 구멍 이론, 램 이동.
- 16장: 모드, 점유수, 진공, 포크 공간, 장 연산자, 축약, 정규 순서, 균일 전자 기체(젤리움), 허버드 모형, 이중 점유, 모트 절연체, 폭 연산자, 하트리-폭 방정식, 쿠프만스 정리, 상관 에너지.
- 12장: 전이 진폭, 조화 섭동, 황금률, 상태 밀도, 결합 세기, 유도 방출·자발 방출, 아인슈타인 계수, 자연 선폭, 중간 상태, 갑작스러운 근사, 단열 정리, 피해 가는 교차, 란다우-제너 전이.
- 19장: 원천, 생성 범함수, 연결 상관 함수, 진공 도형, 고리 사슬, 네 가닥, 해넘이, 아령, 대칭 인자, 1PI, 자체 에너지, 유효 작용, 유효 퍼텐셜, 볼록 껍질, 스펙트럼 표현, 파동함수 재규격화 상수, 미분 전개.
- 20장: 평균 유효 작용, 조절 항, 조절 함수, 리팀 조절 함수, 캘런-시만직 조절 함수, 날카로운 자름, 지수형 조절 함수, 흐름 방정식, 국소 퍼텐셜 근사(LPA), 다항식 자르기.

### 11-4. 장마다 실제로 만든 `id`

8절의 계획된 `id`는 쓰인 장에서 모두 만들었습니다. 그 밖에 뒤 장이 링크할 만한 것만 적습니다. 번호는 장을 고치면 바뀔 수 있습니다.

- **01** (8절, 2026-12-24 초안, 158KB. 1.8 「CHSH 부등식」을 뗌): 계획 `id` 모두 + `calc-singlet-chsh`. 공준 1 `post-state`, 2 `post-observable`, 3 `post-born`, 4 `post-collapse`. 정의: `def-quantum-state` 1.1, `def-observable` 1.2, `def-compatible-observables` 1.3, `def-csco` 1.4, `def-density-operator` 1.5, `def-von-neumann-entropy` 1.6, `def-composite-system` 1.7, `def-partial-trace` 1.8. 정리: `thm-compatible-measurement-order` 1.1, `thm-robertson-uncertainty` 1.2, `thm-pure-state-criterion` 1.3, `thm-entropy-bounds` 1.4, `thm-schmidt-decomposition` 1.5, `thm-chsh-bound` 1.6. 식: `eq-spin-half-state` (1.5), `eq-basis-completeness` (1.6), `eq-spin-overlap` (1.8), `eq-spin-projector` (1.10), `eq-spin-half-operator` (1.12), `eq-observable-spectral-decomposition` (1.13), `eq-spin-half-commutator` (1.15), `eq-born-rule` (1.17), `eq-expectation-value` (1.18), `eq-projection-postulate` (1.19), `eq-sequential-probability` (1.20), `eq-amplitude-sum` (1.21, 4장의 경로 합이 씀), `eq-schrodinger-uncertainty` (1.23), `eq-robertson-uncertainty` (1.24), `eq-uncertainty-cauchy` (1.25), `eq-density-operator-rules` (1.29), `eq-nonselective-measurement` (1.30), `eq-bloch-vector` (1.31), `eq-von-neumann-entropy` (1.32), `eq-bell-states` (1.34), `eq-partial-trace` (1.35), `eq-reduced-expectation` (1.36), `eq-schmidt-decomposition` (1.37), `eq-chsh-operator` (1.39), `eq-singlet-correlation` (1.42). 수학 상자: `math-hilbert-dirac-recap` 1.1, `math-spectral-theorem-recap` 1.2. 손 계산 1.1~1.3, 코드 1.1·1.2. 문제: `prob-angle-uncertainty` 1.4, `prob-purification` 1.7
- **02** (8절, 2026-12-25 초안, 149KB. 2.8 「산란 상태와 전달 행렬」을 뗌): 계획 `id` 모두. 정의: `def-position-ket` 2.1, `def-translation-operator` 2.2, `def-momentum-operator` 2.3, `def-momentum-ket` 2.4, `def-gaussian-wave-packet` 2.5, `def-bound-scattering-states` 2.6. 정리: `thm-position-momentum-uncertainty` 2.1, `thm-minimum-uncertainty-gaussian` 2.2, `thm-one-dim-bound-states` 2.3. 식: `eq-position-completeness` (2.4), `eq-position-projector` (2.5), `eq-translated-position` (2.7), `eq-momentum-generator` (2.8), `eq-momentum-position-representation` (2.9), `eq-canonical-commutation` (2.10), `eq-commutator-with-function` (2.11), `eq-momentum-kick` (2.12), `eq-weyl-phase` (2.13), `eq-heisenberg-uncertainty` (2.14), `eq-plane-wave-ket` (2.17), `eq-sakurai-conversion` (2.18), `eq-wavefunction-fourier` (2.19), `eq-momentum-probability` (2.20), `eq-momentum-space-operators` (2.21), `eq-potential-momentum-element` (2.22), `eq-momentum-space-schrodinger` (2.23), `eq-gaussian-wave-packet` (2.25), `eq-gaussian-momentum` (2.26), `eq-canonical-commutation-3d` (2.29), `eq-plane-wave-ket-3d` (2.30), `eq-probability-current` (2.32), `eq-continuity-equation` (2.33), `eq-current-two-waves` (2.35), `eq-finite-well-quantization` (2.39), `eq-finite-well-compact` (2.40), 2.8절의 `eq-step-transfer-matrix` (2.41), `eq-transmission-reflection` (2.42), `eq-delta-jump` (2.43), `eq-delta-well-bound-state` (2.44), `eq-delta-well-amplitudes` (2.45). 손 계산 `calc-gaussian-packet-moments` 2.1, `calc-finite-well-levels` 2.2. 코드 `code-wave-packet-grid` 2.1, `code-finite-well-diagonalization` 2.2. 예제 `ex-exponential-momentum` 2.6, `ex-delta-well` 2.9. 문제 `prob-chirped-packet` 2.4, `prob-delta-well-momentum-space` 2.5, `prob-double-delta-well` 2.6, `prob-rectangular-barrier` 2.7, `prob-one-dim-s-matrix` 2.9, `prob-code-transfer-matrix` 2.10
- **05** (7절, 2026-12-25 초안, 152KB): 계획 `id` 모두. 정의: `def-rotation-operator` 5.1, `def-vector-operator` 5.2, `def-pauli-spinor` 5.3, `def-euler-angles` 5.4, `def-wigner-d-matrix` 5.5, `def-symmetric-top` 5.6. 정리: `thm-vector-operator-criterion` 5.1, `thm-orbital-integer` 5.2, `thm-wigner-d-formula` 5.3, `thm-d-matrix-orthogonality` 5.4. 식: `eq-rotation-operator` (5.2), `eq-rotated-generator` (5.3), `eq-angular-momentum-commutator` (5.5), `eq-vector-operator` (5.6), `eq-vector-operator-commutator` (5.7), `eq-spin-half-rotation` (5.8), `eq-spin-half-y-rotation` (5.9), `eq-spinor-direction-state` (5.10), `eq-spinor-two-pi` (5.11), `eq-spinor-interference` (5.12), `eq-angular-momentum-ladder` (5.13), `eq-spin-one-jx` (5.14), `eq-transverse-fluctuation` (5.15), `eq-wavefunction-rotation` (5.16), `eq-orbital-angular-momentum` (5.17), `eq-orbital-spherical` (5.18), `eq-ylm-ket` (5.19), `eq-ylm-ladder` (5.20), `eq-cartesian-y1` (5.21), `eq-euler-angles` (5.22), `eq-wigner-d-definition` (5.23), `eq-wigner-small-d` (5.24), `eq-d-half` (5.25), `eq-d-one` (5.27), `eq-wigner-d-formula` (5.28), `eq-d-pi` (5.30), `eq-tilted-spin-binomial` (5.31), `eq-haar-euler` (5.33), `eq-d-matrix-orthogonality` (5.34), `eq-small-d-orthogonality` (5.35), `eq-ylm-from-d` (5.37), `eq-ylm-rotation` (5.38), `eq-addition-theorem-d` (5.40), `eq-space-body-rotation` (5.41), `eq-rigid-rotor-hamiltonian` (5.42), `eq-symmetric-top-hamiltonian` (5.43), `eq-top-wavefunction-rotation` (5.44), `eq-symmetric-top-wavefunction` (5.45), `eq-symmetric-top-levels` (5.46). 수학 상자 `math-su2-irreps-hbar` 5.1. 예제 `ex-tilted-arrow` 5.1. 손 계산 `calc-d-matrix-spin-one` 5.1, `calc-ylm-rotation` 5.2. 코드 `code-wigner-d-matrix` 5.1, `code-spherical-harmonics-rotation` 5.2. 문제 `prob-vector-products` 5.4(L·S), `prob-d-matrix-conjugate` 5.7, `prob-two-spin-half-rotation` 5.8, `prob-helicity-angular-distribution` 5.9
- **03** (7절, 2026-12-25 초안, 151KB): 계획 `id` 모두 + `eq-schrodinger-position`. 공준 5 `post-evolution`. 정의: `def-time-evolution-operator` 3.1, `def-heisenberg-picture` 3.2, `def-ladder-operators` 3.3, `def-coherent-state` 3.4, `def-propagator` 3.5, `def-interaction-picture` 3.6. 정리: `thm-ehrenfest` 3.1, `thm-mandelstam-tamm` 3.2, `thm-oscillator-spectrum` 3.3, `thm-coherent-state-evolution` 3.4. 식: `eq-evolution-composition` (3.1), `eq-schrodinger-equation` (3.2), `eq-evolution-operator-equation` (3.3), `eq-schrodinger-position` (3.4, 위치 표현), `eq-evolution-exponential` (3.5), `eq-stationary-expansion` (3.6), `eq-heisenberg-operator` (3.9), `eq-heisenberg-equation` (3.10), `eq-poisson-evolution` (3.11), `eq-uniform-force-heisenberg` (3.12), `eq-ehrenfest` (3.14), `eq-energy-time-observable` (3.15), `eq-survival-bound` (3.16), `eq-two-level-hamiltonian` (3.18), `eq-bloch-equation` (3.19), `eq-two-level-evolution-operator` (3.20), `eq-larmor-precession` (3.21), `eq-rotating-drive-hamiltonian` (3.22), `eq-rotating-frame-hamiltonian` (3.23), `eq-rabi-formula` (3.24), `eq-ladder-definition` (3.25), `eq-ladder-commutator` (3.26), `eq-oscillator-spectrum` (3.27), `eq-oscillator-matrix-elements` (3.28), `eq-oscillator-ground-state` (3.29), `eq-oscillator-heisenberg-solution` (3.30), `eq-oscillator-second-moments` (3.31), `eq-oscillator-fourth-moment` (3.32), `eq-coherent-eigenvalue` (3.33), `eq-coherent-state-expansion` (3.34), `eq-displacement-operator` (3.35), `eq-coherent-overlap` (3.39), `eq-coherent-overcompleteness` (3.40), `eq-propagator-kernel` (3.41), `eq-propagator-eigen-expansion` (3.42), `eq-evolution-to-green` (3.43), `eq-free-particle-propagator` (3.44), `eq-free-gaussian-evolution` (3.45), `eq-wave-packet-spreading` (3.46), `eq-free-position-variance` (3.47), `eq-interaction-picture-equation` (3.49), `eq-interaction-evolution-operator` (3.50), `eq-dyson-first-terms` (3.51), `eq-interaction-drive` (3.52), `eq-rabi-first-order` (3.53). 수학 상자 `math-stone-recap` 3.1, `math-poisson-recap` 3.2, `math-dyson-recap` 3.3. 손 계산 `calc-rabi-two-level` 3.1, `calc-oscillator-ladder-matrix` 3.2. 코드 `code-two-level-evolution` 3.1, `code-coherent-state` 3.2. 문제 `prob-half-line-propagator` 3.8, `prob-coherent-state-trace` 3.9, `prob-forced-oscillator-coherent` 3.10, `prob-code-squeezed-state` 3.11
- **13** (7절, 2026-12-25 초안, 147KB): 계획 `id` 모두. 정의: `def-differential-cross-section` 13.1, `def-scattering-amplitude` 13.2, `def-form-factor` 13.3, `def-s-operator` 13.4. 정리: `thm-scattering-amplitude` 13.1, `thm-born-convergence` 13.2, `thm-moller-operators` 13.3, `thm-s-matrix-elements` 13.4, `thm-optical-theorem` 13.5, `thm-coulomb-scattering` 13.6. 식: `eq-scattering-asymptotic-form` (13.3), `eq-cross-section-amplitude` (13.4), `eq-scattering-lippmann-schwinger` (13.5), `eq-outgoing-green-function-3d` (13.6), `eq-scattering-amplitude-t-matrix` (13.8), `eq-born-amplitude` (13.10), `eq-born-central-potential` (13.11), `eq-yukawa-born` (13.13), `eq-rutherford-cross-section` (13.14), `eq-second-born` (13.18), `eq-born-validity` (13.19), `eq-radial-lippmann-schwinger` (13.23), `eq-s-wave-amplitude` (13.24), `eq-delta-shell-amplitude` (13.25), `eq-moller-operators` (13.26), `eq-s-matrix-elements` (13.29), `eq-unitarity-relation` (13.31), `eq-optical-theorem` (13.32), `eq-sommerfeld-parameter` (13.34), `eq-coulomb-amplitude` (13.37), `eq-eikonal-amplitude` (13.40). 손 계산 `calc-yukawa-born` 13.1, `calc-delta-shell-amplitude` 13.2. 코드 `code-born-cross-section` 13.1, `code-lippmann-schwinger-radial` 13.2. 문제 `prob-delta-shell-threshold` 13.5, `prob-black-disk` 13.7, `prob-field-theory-amplitude` 13.9, `prob-code-yukawa-threshold` 13.10
- **06** (7절, 2026-12-25 초안, 145KB): 계획 `id` 모두. 정의: `def-three-j-symbol` 6.1, `def-six-j-symbol` 6.2, `def-spherical-tensor-operator` 6.3. 정리: `thm-clebsch-gordan-symmetry` 6.1, `thm-tensor-product` 6.2, `thm-projection-theorem` 6.3, `thm-dipole-selection-rules` 6.4. 식: `eq-angular-momentum-sum` (6.1), `eq-total-squared-commutator` (6.2), `eq-coupled-basis` (6.3), `eq-coupled-orthonormality` (6.4), `eq-coupling-eigenvalues` (6.5), `eq-clebsch-gordan-recursion` (6.7), `eq-two-one-top` (6.8), `eq-scalar-pair` (6.9), `eq-clebsch-gordan-symmetry` (6.10), `eq-three-j-definition` (6.12), `eq-three-j-orthogonality` (6.14), `eq-three-j-symmetry` (6.15), `eq-three-d-integral` (6.16), `eq-six-j-definition` (6.17), `eq-three-spin-recoupling` (6.18), `eq-ls-eigenvalues` (6.20), `eq-ls-projectors` (6.21), `eq-ls-coupled-states` (6.22), `eq-spinor-spherical-harmonics` (6.23), `eq-p-state-densities` (6.24), `eq-spherical-tensor-rotation` (6.25), `eq-spherical-tensor-commutator` (6.27), `eq-vector-spherical-components` (6.28), `eq-tensor-product-of-tensors` (6.29), `eq-tensor-scalar-product` (6.30), `eq-two-vector-tensors` (6.31), `eq-dipole-dipole-tensor` (6.32), `eq-wigner-eckart-hbar` (6.33), `eq-wigner-eckart-three-j` (6.34), `eq-reduced-conjugate` (6.35), `eq-projection-theorem` (6.36), `eq-lande-g-factor` (6.37), `eq-tensor-selection-rule` (6.38), `eq-gaunt-integral` (6.39), `eq-reduced-ylm` (6.40), `eq-dipole-selection-rules` (6.41), `eq-dipole-reduced` (6.42), `eq-three-two-one` (6.43), `eq-quadrupole-moment` (6.44), `eq-quadrupole-m-dependence` (6.45). 수학 상자 `math-clebsch-gordan-recap` 6.1, `math-wigner-eckart-recap` 6.2. 손 계산 `calc-three-j-values` 6.1, `calc-lande-g-factor` 6.2. 코드 `code-three-j-symbol` 6.1, `code-projection-theorem` 6.2. 예제 `ex-hydrogen-two-spins` 6.1, `ex-scalar-pair` 6.3, `ex-sodium-doublet` 6.5, `ex-dipole-dipole` 6.8, `ex-sodium-d-intensity` 6.9. 문제 `prob-triplet-projector` 6.2, `prob-spinor-harmonic-parity` 6.4, `prob-lifetime-m-independent` 6.5, `prob-sodium-zeeman-lines` 6.6, `prob-rubidium-interval-rule` 6.8, `prob-tensor-force-deuteron` 6.9
- **08** (7절, 2026-12-25 초안, 150KB): 계획 `id` 모두. 정의: `def-runge-lenz-vector` 8.1. 정리: `thm-radial-bound-states` 8.1, `thm-virial` 8.2, `thm-kramers-recursion` 8.3, `thm-runge-lenz-algebra` 8.4, `thm-hydrogen-so4` 8.5. 식: `eq-two-body-separation` (8.2), `eq-p-squared-decomposition` (8.3), `eq-radial-equation` (8.4), `eq-radial-boundary-condition` (8.5), `eq-free-radial-solutions` (8.7), `eq-free-radial-orthogonality` (8.8), `eq-spherical-well-condition` (8.10), `eq-spherical-well-s-p` (8.11), `eq-spherical-well-threshold` (8.12), `eq-coulomb-strength` (8.13), `eq-bohr-radius-rydberg` (8.14), `eq-hydrogen-dimensionless` (8.15), `eq-hydrogen-levels` (8.17), `eq-hydrogen-degeneracy` (8.18), `eq-hydrogenic-scaling` (8.19), `eq-hydrogen-radial-functions` (8.20), `eq-hydrogen-low-states` (8.21), `eq-hydrogen-origin-density` (8.22), `eq-virial` (8.23), `eq-kramers-recursion` (8.24), `eq-hydrogen-expectation-values` (8.25), `eq-runge-lenz-definition` (8.29), `eq-runge-lenz-on-s` (8.31), `eq-runge-lenz-commutators` (8.32), `eq-runge-lenz-square` (8.33), `eq-scaled-runge-lenz` (8.36), `eq-hydrogen-so4-algebra` (8.37), `eq-hydrogen-mn` (8.38), `eq-hydrogen-so4-levels` (8.39), `eq-hydrogen-casimir` (8.40), `eq-isotropic-oscillator-degeneracy` (8.41), `eq-coulomb-continuum` (8.42), `eq-coulomb-enhancement` (8.43). 수학 상자 `math-spherical-bessel-recap` 8.1, `math-hydrogen-solution-recap` 8.2. 손 계산 `calc-hydrogen-expectation` 8.1, `calc-runge-lenz-n2` 8.2. 코드 `code-radial-schrodinger` 8.1, `code-runge-lenz-algebra` 8.2. 예제 `ex-centrifugal-barrier` 8.1, `ex-deuteron-square-well` 8.2, `ex-muonic-hydrogen` 8.4, `ex-coulomb-threshold` 8.7. 문제 `prob-spherical-well-near-threshold` 8.3, `prob-origin-density-force` 8.4, `prob-inverse-square-shift` 8.5, `prob-parabolic-states` 8.6(⟨2s|z|2p₀⟩ = −3a₀), `prob-circular-states` 8.7, `prob-oscillator-su3` 8.8, `prob-coulomb-oscillator-map` 8.9, `prob-code-quantum-defect` 8.10
- **07** (7절, 2026-12-25 초안, 149KB): 계획 `id` 모두. 정의: `def-symmetry-transformation` 7.1, `def-parity-operator` 7.2, `def-crystal-momentum` 7.3, `def-antiunitary-operator` 7.4, `def-time-reversal-operator` 7.5. 정리: `thm-wigner-symmetry` 7.1, `thm-symmetry-conservation` 7.2, `thm-parity-eigenstates` 7.3, `thm-parity-selection-rule` 7.4, `thm-bloch` 7.5, `thm-time-reversal-real-wavefunction` 7.6, `thm-kramers-degeneracy` 7.7, `thm-edm-forbidden` 7.8. 식: `eq-unitary-antiunitary` (7.1), `eq-hamiltonian-symmetry` (7.2), `eq-parity-action` (7.3), `eq-parity-transformations` (7.4), `eq-parity-spherical-harmonics` (7.5), `eq-double-well-hamiltonian` (7.6), `eq-double-well-oscillation` (7.7), `eq-dipole-delta-l` (7.9), `eq-ammonia-stark` (7.10), `eq-bloch-condition` (7.12), `eq-bloch-function` (7.13), `eq-weak-lattice-gap` (7.14), `eq-band-velocity` (7.16), `eq-kronig-penney` (7.17), `eq-comb-cutoff-coupling` (7.20), `eq-tight-binding-hamiltonian` (7.22), `eq-tight-binding-band` (7.23), `eq-effective-mass` (7.24), `eq-antiunitary-matrix-element` (7.26), `eq-time-reversal-definition` (7.27), `eq-time-reversal-transformations` (7.28), `eq-time-reversal-spin` (7.29), `eq-time-reversal-squared` (7.30), `eq-time-reversed-evolution` (7.31), `eq-time-reversal-invariant-matrix` (7.34). 손 계산 `calc-kronig-penney-band` 7.1, `calc-kramers-spin-half` 7.2. 코드 `code-bloch-bands` 7.1, `code-kramers-degeneracy` 7.2. 예제 `ex-double-well-parity` 7.2, `ex-dipole-parity-rule` 7.3, `ex-ammonia-stark` 7.4, `ex-tight-binding-ring` 7.8, `ex-crystal-field-spin` 7.11. 문제 `prob-band-from-transmission` 7.4, `prob-bloch-oscillation` 7.5, `prob-flux-ring-time-reversal` 7.7, `prob-time-reversal-coupled-state` 7.8, `prob-kramers-band` 7.9, `prob-time-reversal-s-matrix` 7.10
- **04** (7절, 2026-12-25 초안, 149KB): 계획 `id` 모두. 정의: `def-path-integral` 4.1, `def-weyl-ordering` 4.2, `def-time-ordered-product` 4.3. 정리: `thm-trotter-product` 4.1, `thm-quadratic-action-factorization` 4.2, `thm-semiclassical-propagator` 4.3, `thm-weyl-midpoint` 4.4, `thm-time-ordered-path-integral` 4.5. 식: `eq-propagator-composition` (4.1), `eq-time-sliced-composition` (4.2), `eq-short-time-propagator` (4.4), `eq-action-phase-space` (4.5), `eq-phase-space-path-integral` (4.7), `eq-discrete-action` (4.8), `eq-path-integral-measure` (4.9), `eq-path-integral-propagator` (4.10), `eq-step-variance` (4.11), `eq-free-path-integral` (4.12), `eq-double-slit-amplitudes` (4.13), `eq-fluctuation-equation` (4.14), `eq-quadratic-factorization` (4.15), `eq-fluctuation-action` (4.16), `eq-discrete-fluctuation-factor` (4.18), `eq-fluctuation-recursion` (4.19), `eq-linear-classical-action` (4.20), `eq-oscillator-classical-action` (4.21), `eq-oscillator-propagator` (4.22), `eq-oscillator-focus` (4.23), `eq-maslov-phase` (4.24), `eq-discrete-newton` (4.25), `eq-action-endpoint-derivatives` (4.26), `eq-van-vleck-determinant` (4.27), `eq-semiclassical-propagator` (4.29), `eq-semiclassical-sum` (4.30), `eq-ring-winding-sum` (4.31), `eq-midpoint-rule` (4.32), `eq-path-integral-vector-potential` (4.33), `eq-path-integral-minimal-coupling` (4.34), `eq-gauge-transformed-propagator` (4.35), `eq-path-integral-correlator` (4.37), `eq-vacuum-correlator` (4.39), `eq-oscillator-two-point` (4.40), `eq-two-point-green-equation` (4.41), `eq-oscillator-two-point-fourier` (4.42). 수학 상자 `math-action-recap` 4.1. 손 계산 `calc-free-particle-two-slices` 4.1, `calc-oscillator-fluctuation-factor` 4.2. 코드 `code-oscillator-path-integral` 4.1. 예제 `ex-path-roughness` 4.2, `ex-double-slit-paths` 4.3, `ex-ring-winding` 4.7, `ex-midpoint-gauge` 4.8, `ex-oscillator-two-point` 4.10. 문제 `prob-oscillator-levels-from-propagator` 4.4, `prob-sliced-oscillator-exact` 4.5, `prob-gauge-two-slits` 4.6, `prob-fixed-energy-amplitude` 4.8, `prob-forced-oscillator-path-integral` 4.9, `prob-schwinger-dyson-contact` 4.10, `prob-code-classical-path-newton` 4.11
- **15** (7절, 2026-12-25 초안, 150KB): 계획 `id` 모두 + `eq-exchange-integral-radial`, `math-permutation-recap`. 공준 6 `post-symmetrization`. 정의: `def-exchange-operator` 15.1, `def-symmetrizer-antisymmetrizer` 15.2, `def-slater-determinant-state` 15.3. 정리: `thm-spin-statistics` 15.1, `thm-pauli-exclusion` 15.2, `thm-two-electron-symmetry` 15.3, `thm-exchange-integral-positive` 15.4, `thm-identical-scattering` 15.5, `thm-slater-expectation` 15.6. 식: `eq-permutation-operator` (15.1), `eq-identical-observable` (15.2), `eq-identical-hamiltonian` (15.3), `eq-symmetrizer-antisymmetrizer` (15.6), `eq-symmetrizer-absorbs` (15.7), `eq-symmetrized-states` (15.8), `eq-symmetrization-postulate` (15.9), `eq-spin-statistics` (15.10), `eq-pauli-exclusion` (15.11), `eq-beam-splitter-pair` (15.12), `eq-spin-exchange-operator` (15.13), `eq-two-electron-states` (15.14), `eq-direct-integral` (15.15), `eq-exchange-integral` (15.16), `eq-exchange-energies` (15.17), `eq-exchange-integral-fourier` (15.18), `eq-exchange-spin-form` (15.19), `eq-helium-1s2s-splitting` (15.20), `eq-exchange-integral-radial` (15.21), `eq-screened-exchange` (15.22), `eq-exchange-amplitudes` (15.24), `eq-identical-cross-section-spin` (15.25), `eq-identical-scattering-cross-section` (15.26), `eq-mott-cross-section` (15.27), `eq-slater-state` (15.28), `eq-slater-wavefunction` (15.29), `eq-slater-one-body` (15.31), `eq-slater-two-body` (15.32), `eq-open-shell-states` (15.33), `eq-box-sum-integral` (15.34), `eq-fermi-wavevector` (15.35), `eq-fermi-energy` (15.36), `eq-fermi-gas-energy` (15.37), `eq-degeneracy-pressure` (15.38), `eq-slater-pair-density` (15.39), `eq-exchange-hole` (15.40). 손 계산 `calc-helium-exchange` 15.1, `calc-fermi-gas-copper` 15.2. 코드 `code-exchange-integrals` 15.1, `code-fermi-sea-counting` 15.2. 예제 `ex-beam-splitter-pair` 15.2, `ex-equivalent-p-electrons` 15.4, `ex-open-shell-determinants` 15.8. 문제 `prob-j-shell-pairs` 15.2, `prob-ortho-para-hydrogen` 15.5, `prob-slater-matrix-elements` 15.7, `prob-white-dwarf` 15.9, `prob-code-helium-ci` 15.10
- **14** (7절, 2026-12-25 초안, 163KB): 계획 `id` 모두. 정의: `def-phase-shift` 14.1, `def-scattering-length` 14.2, `def-jost-function` 14.3. 정리: `thm-plane-wave-expansion` 14.1, `thm-phase-shift-variation` 14.2, `thm-effective-range` 14.3, `thm-s-matrix-poles` 14.4, `thm-jost-analyticity` 14.5, `thm-levinson` 14.6, `thm-wigner-causality` 14.7. 식: `eq-plane-wave-expansion` (14.1), `eq-phase-shift-definition` (14.3), `eq-partial-wave-amplitude` (14.4), `eq-s-operator-partial-wave` (14.6), `eq-partial-wave-cross-section` (14.7), `eq-partial-wave-unitarity` (14.8), `eq-partial-wave-eikonal` (14.9), `eq-scattering-radial-equation` (14.10), `eq-phase-shift-matching` (14.11), `eq-hard-sphere-phase-shifts` (14.12), `eq-born-phase-shift` (14.15), `eq-variable-phase` (14.16), `eq-square-well-s-wave` (14.17), `eq-threshold-phase-shift` (14.18), `eq-scattering-length` (14.19), `eq-square-well-scattering-length` (14.20), `eq-effective-range-expansion` (14.22), `eq-low-energy-cross-section` (14.23), `eq-bound-state-scattering-length` (14.24), `eq-riccati-hankel` (14.26), `eq-s-matrix-residue` (14.27), `eq-jost-wronskian` (14.28), `eq-zero-range-amplitude` (14.30), `eq-resonance-pole` (14.32), `eq-resonance-phase-shift` (14.34), `eq-breit-wigner` (14.35), `eq-centrifugal-width` (14.37), `eq-jost-function` (14.38), `eq-s-matrix-jost` (14.39), `eq-levinson` (14.40), `eq-square-well-jost` (14.41), `eq-wigner-time-delay` (14.42), `eq-resonance-time-delay` (14.44), `eq-exponential-decay` (14.45), `eq-power-law-decay` (14.47). 손 계산 `calc-square-well-scattering-length` 14.1, `calc-delta-shell-resonance` 14.2. 코드 `code-phase-shifts` 14.1, `code-s-matrix-poles` 14.2. 예제 `ex-neutron-proton-low-energy` 14.4, `ex-delta-shell-decay` 14.7. 문제 `prob-effective-range-bound` 14.5, `prob-barrier-width` 14.7, `prob-poschl-teller-s-wave` 14.8, `prob-contact-interaction` 14.9, `prob-code-exact-cross-sections` 14.10
- **09** (7절, 2026-12-25 초안, 158KB): 계획 `id` 모두. 정의: `def-magnetic-length` 9.1, `def-flux-quantum` 9.2. 정리: `thm-gauge-covariance-schrodinger` 9.1, `thm-landau-levels` 9.2, `thm-adiabatic-berry-phase` 9.3. 식: `eq-minimal-coupling-hamiltonian` (9.3), `eq-kinetic-momentum` (9.4), `eq-kinetic-commutator` (9.5), `eq-lorentz-force-operator` (9.6), `eq-gauge-transformation-potentials` (9.7), `eq-gauge-transformation-wavefunction` (9.8), `eq-probability-current-gauge` (9.9), `eq-landau-ladder` (9.15), `eq-landau-levels` (9.17), `eq-guiding-center-commutator` (9.18), `eq-landau-gauge-hamiltonian` (9.22), `eq-landau-gauge-states` (9.23), `eq-landau-degeneracy` (9.24), `eq-magnetic-translation-phase` (9.27), `eq-symmetric-gauge-lll` (9.30), `eq-aharonov-bohm-phase-shift` (9.33), `eq-aharonov-bohm-ring` (9.36), `eq-persistent-current` (9.37), `eq-dirac-quantization-si` (9.40), `eq-monopole-angular-momentum` (9.42), `eq-monopole-sphere-levels` (9.44), `eq-sigma-dot-pi-squared` (9.46), `eq-pauli-hamiltonian` (9.47), `eq-spin-magnetic-moment` (9.48), `eq-atom-in-magnetic-field` (9.49), `eq-landau-levels-spin` (9.50), `eq-berry-connection-vector` (9.51), `eq-adiabatic-berry-phase` (9.52), `eq-berry-phase-spin` (9.54), `eq-berry-phase-correction` (9.57), `eq-ab-berry-connection` (9.58). 손 계산 `calc-landau-level-numbers` 9.1, `calc-aharonov-bohm-ring` 9.2. 코드 `code-landau-gauge-levels` 9.1, `code-aharonov-bohm-ring` 9.2. 예제 `ex-uniform-field-two-gauges` 9.1, `ex-solenoid-fringe-shift` 9.4, `ex-monopole-sphere` 9.6, `ex-landau-levels-with-spin` 9.7, `ex-rotating-field-exact` 9.8. 문제 `prob-landau-torus` 9.5, `prob-ring-winding-sum` 9.6, `prob-superconducting-ring` 9.7, `prob-zero-modes-nonuniform` 9.9, `prob-berry-precession-angle` 9.10, `prob-code-lattice-landau` 9.11
- **10** (6절, 2026-12-25 초안, 153KB): 계획 `id` 모두. 정의: `def-reduced-green-operator` 10.1. 정리: `thm-rayleigh-schrodinger-recursion` 10.1, `thm-degenerate-perturbation` 10.2. 식: `eq-perturbed-hamiltonian` (10.1), `eq-reduced-green-operator` (10.2), `eq-rayleigh-schrodinger-recursion` (10.4), `eq-perturbation-first-order` (10.5), `eq-perturbation-state-first-order` (10.6), `eq-perturbation-second-order` (10.7), `eq-perturbation-third-order` (10.8), `eq-perturbation-normalization` (10.9), `eq-two-level-expansion` (10.10), `eq-anharmonic-hamiltonian` (10.11), `eq-anharmonic-level-shift` (10.12), `eq-anharmonic-series` (10.14), `eq-x-fourth-elements` (10.15), `eq-anharmonic-second-order-level` (10.16), `eq-anharmonic-gap` (10.17, 1 + 3g − 18g²), `eq-anharmonic-imaginary-part` (10.19), `eq-anharmonic-dispersion` (10.20), `eq-anharmonic-large-order` (10.21), `eq-anharmonic-optimal-error` (10.22), `eq-energy-dependent-hamiltonian` (10.24), `eq-secular-equation` (10.25), `eq-effective-hamiltonian-second-order` (10.26), `eq-stark-hamiltonian` (10.28), `eq-hydrogen-polarizability` (10.30), `eq-stark-linear` (10.31), `eq-stark-shell-operator` (10.32), `eq-fine-structure-hamiltonian` (10.33), `eq-fine-structure-xi` (10.35), `eq-fine-structure-darwin` (10.36), `eq-fine-structure-shift` (10.37), `eq-zeeman-hamiltonian` (10.38), `eq-zeeman-weak` (10.39), `eq-paschen-back` (10.40), `eq-zeeman-crossover` (10.41), `eq-dipole-field-contact` (10.42), `eq-fermi-contact` (10.43), `eq-hyperfine-splitting` (10.44). 손 계산 `calc-anharmonic-second-order` 10.1, `calc-stark-n2` 10.2, `calc-fine-structure-n2` 10.3. 코드 `code-rayleigh-schrodinger-series` 10.1, `code-stark-hydrogen` 10.2, `code-zeeman-crossover` 10.3. 예제 `ex-anharmonic-gap` 10.2, `ex-hydrogen-polarizability` 10.4, `ex-balmer-alpha-doublet` 10.5, `ex-hydrogen-21cm` 10.7. 문제 `prob-level-weight-derivative` 10.3, `prob-morse-second-order` 10.4, `prob-stark-fine-structure` 10.6, `prob-stark-shell-operator` 10.7, `prob-finite-nucleus` 10.8, `prob-van-der-waals` 10.9, `prob-hyperfine-magnetic-field` 10.10, `prob-code-pade-anharmonic` 10.11
- **18** (7절, 2026-12-25 초안, 150KB): 계획 `id` 모두. 정의: `def-euclidean-action` 18.1, `def-partition-function` 18.2, `def-canonical-density-operator` 18.3, `def-transfer-matrix` 18.4, `def-instanton` 18.5. 정리: `thm-feynman-kac` 18.1, `thm-maximum-entropy-gibbs` 18.2, `thm-dilute-instanton-gas` 18.3. 식: `eq-wick-rotation-time` (18.1), `eq-euclidean-short-time` (18.2), `eq-euclidean-action-functional` (18.3), `eq-euclidean-propagator-kernel` (18.4), `eq-free-euclidean-kernel` (18.5), `eq-feynman-kac` (18.6), `eq-bridge-average` (18.7), `eq-partition-function` (18.8), `eq-canonical-density-operator` (18.9), `eq-boltzmann-ratio` (18.10), `eq-gibbs-entropy-maximum` (18.11), `eq-thermal-energy-fluctuation` (18.12), `eq-free-energy` (18.13), `eq-entropy-energy-slope` (18.14), `eq-inverse-temperature` (18.15), `eq-two-level-thermal` (18.16), `eq-oscillator-partition-function` (18.17), `eq-planck-distribution` (18.18), `eq-black-body-density` (18.19), `eq-partition-function-path-integral` (18.20), `eq-classical-partition-function` (18.21), `eq-matsubara-frequencies-boson` (18.22), `eq-matsubara-action` (18.23), `eq-thermal-position-variance` (18.24), `eq-ground-energy-from-partition` (18.25), `eq-thermal-correlator` (18.26), `eq-euclidean-correlator-spectral` (18.27), `eq-oscillator-euclidean-correlator` (18.28), `eq-euclidean-green-equation` (18.29), `eq-thermal-oscillator-correlator` (18.30), `eq-gap-upper-bound` (18.31), `eq-lattice-action` (18.32), `eq-transfer-matrix` (18.33), `eq-lattice-trace` (18.34), `eq-lattice-energy-shift` (18.35), `eq-lattice-mode-eigenvalue` (18.36), `eq-lattice-oscillator-partition` (18.37), `eq-double-well-potential-instanton` (18.38), `eq-instanton-action` (18.39), `eq-instanton-solution` (18.40), `eq-single-instanton-amplitude` (18.45), `eq-instanton-splitting` (18.48), `eq-instanton-splitting-correction` (18.49), `eq-instanton-splitting-scaled` (18.50), `eq-bounce-solution` (18.51), `eq-bounce-decay-width` (18.52). 수학 상자 `math-instanton-zero-mode-recap` 18.1. 손 계산 `calc-oscillator-partition-lattice` 18.1, `calc-instanton-double-well` 18.2. 코드 `code-transfer-matrix` 18.1, `code-instanton-splitting` 18.2. 예제 `ex-black-body-radiation` 18.4, `ex-oscillator-matsubara` 18.6, `ex-euclidean-oscillator-correlator` 18.7, `ex-gap-upper-bound` 18.8, `ex-ammonia-isotope` 18.10, `ex-bounce-inverted-quartic` 18.11. 문제 `prob-jensen-variational` 18.5, `prob-ising-transfer-matrix` 18.7, `prob-kink-determinant-phase-shift` 18.8, `prob-cosine-band` 18.9, `prob-code-double-well-correlator` 18.10
- **11** (6절, 2026-12-25 초안, 157KB): 계획 `id` 모두 + `eq-eigenvalue-shift-bound`(10장이 씀). 정리: `thm-variational-principle` 11.1, `thm-hellmann-feynman` 11.2, `thm-ritz-linear-variation` 11.3, `thm-min-max` 11.4. 식: `eq-variational-overlap` (11.2), `eq-variational-second-order` (11.3), `eq-anharmonic-gaussian-energy` (11.4), `eq-hellmann-feynman` (11.5), `eq-oscillator-source-energy` (11.6), `eq-helium-hamiltonian` (11.7), `eq-helium-cloud-potential` (11.9), `eq-helium-repulsion` (11.10), `eq-helium-first-order` (11.11), `eq-helium-variational` (11.13), `eq-generalized-eigenvalue-problem` (11.15), `eq-symmetric-orthogonalization` (11.16), `eq-min-max` (11.17), `eq-eigenvalue-shift-bound` (11.18), `eq-h2plus-lcao` (11.21), `eq-local-momentum` (11.22), `eq-wkb-wavefunction-qm` (11.23), `eq-wkb-connection-qm` (11.25), `eq-wkb-bound-state-qm` (11.26), `eq-wkb-time-average` (11.27), `eq-bohr-sommerfeld-qm` (11.28), `eq-langer-correction` (11.30), `eq-wkb-tunneling-probability` (11.32), `eq-field-emission` (11.33), `eq-gamow-decay-rate` (11.34), `eq-inverted-oscillator-exponent` (11.35), `eq-gamow-expansion` (11.36), `eq-geiger-nuttall` (11.37). 수학 상자 `math-wkb-connection-recap` 11.1. 손 계산 `calc-helium-variational` 11.1, `calc-gaussian-trial-hydrogen` 11.2, `calc-wkb-linear-potential` 11.3. 코드 `code-helium-variational` 11.1, `code-linear-variation` 11.2, `code-wkb-quantization` 11.3. 예제 `ex-anharmonic-gaussian-trial` 11.1, `ex-oscillator-linear-source` 11.2, `ex-h2plus-bond` 11.4, `ex-inverted-anharmonic-decay` 11.9, `ex-uranium-half-lives` 11.10. 문제 `prob-temple-bound` 11.3, `prob-code-two-exponent-helium` 11.5, `prob-h2plus-tunnel-splitting` 11.6, `prob-code-rotated-oscillator` 11.10
- **17** (7절, 2026-12-25 초안, 146KB): 계획 `id` 모두. 정리: `thm-dirac-matrix-size` 17.1, `thm-dirac-total-angular-momentum` 17.2, `thm-foldy-wouthuysen` 17.3, `thm-dirac-hydrogen` 17.4. 식: `eq-klein-gordon-equation` (17.2), `eq-klein-gordon-current` (17.4), `eq-dirac-alpha-beta-algebra` (17.6), `eq-dirac-hamiltonian` (17.8), `eq-dirac-standard-representation` (17.9), `eq-dirac-current` (17.10), `eq-dirac-plane-wave-solutions` (17.12), `eq-dirac-spinor-normalization` (17.13), `eq-dirac-completeness` (17.14), `eq-dirac-spin-operator` (17.15), `eq-dirac-central-spinor` (17.17), `eq-dirac-lorentz-transformation` (17.18), `eq-dirac-boost-standard` (17.19), `eq-gordon-decomposition` (17.20), `eq-dirac-minimal-coupling` (17.22), `eq-dirac-small-component` (17.24), `eq-pauli-limit` (17.25), `eq-dirac-landau-levels` (17.26), `eq-foldy-wouthuysen-hamiltonian` (17.27), `eq-dirac-spin-orbit` (17.31), `eq-darwin-term` (17.32), `eq-dirac-radial-equations` (17.34), `eq-dirac-hydrogen-levels` (17.36), `eq-dirac-hydrogen-expansion` (17.40), `eq-zitterbewegung` (17.41), `eq-klein-step-reflection` (17.43). 수학 상자 `math-gamma-matrix-recap` 17.1. 손 계산 `calc-dirac-plane-wave` 17.1, `calc-dirac-pauli-limit` 17.2, `calc-klein-step` 17.3. 코드 `code-dirac-algebra` 17.1, `code-dirac-hydrogen` 17.2, `code-klein-step` 17.3. 예제 `ex-klein-gordon-density` 17.1, `ex-gordon-decomposition` 17.4, `ex-dirac-landau-levels` 17.5, `ex-uranium-ground-state` 17.6, `ex-zitterbewegung-rest` 17.7. 문제 `prob-klein-gordon-hydrogen` 17.5, `prob-free-foldy-wouthuysen` 17.6, `prob-klein-gordon-step` 17.7, `prob-dirac-charge-conjugation` 17.8, `prob-square-root-light-cone` 17.9, `prob-code-klein-barrier` 17.10
- **16** (7절, 2026-12-25 초안, 149KB): 계획 `id` 모두. 정의: `def-occupation-number-state` 16.1, `def-fock-space` 16.2, `def-creation-annihilation` 16.3, `def-field-operator` 16.4, `def-hubbard-model` 16.5. 정리: `thm-fermion-anticommutation` 16.1, `thm-one-body-operator` 16.2, `thm-two-body-operator` 16.3, `thm-wick-slater` 16.4, `thm-hartree-fock` 16.5, `thm-koopmans` 16.6. 식: `eq-creation-product` (16.4), `eq-boson-ladder-action` (16.7), `eq-boson-ccr` (16.8), `eq-coherent-collapse-revival` (16.9), `eq-slater-creation` (16.10), `eq-fermion-ladder-sign` (16.11), `eq-fermion-car` (16.12), `eq-jordan-wigner-matrices` (16.13), `eq-basis-change-operators` (16.14), `eq-field-commutator` (16.18), `eq-wavefunction-from-field` (16.19), `eq-field-plane-wave` (16.20), `eq-one-body-operator` (16.21), `eq-bilinear-commutator` (16.23), `eq-number-density-operator` (16.24), `eq-two-body-operator` (16.26), `eq-many-body-hamiltonian` (16.28), `eq-density-normal-order` (16.29), `eq-slater-wick` (16.32), `eq-slater-wick-two` (16.33), `eq-coulomb-momentum-space` (16.35), `eq-electron-gas-first-order` (16.37), `eq-hubbard-hamiltonian` (16.38), `eq-hubbard-dimer-ground` (16.39), `eq-hartree-fock-energy` (16.40), `eq-fock-operator` (16.41), `eq-hartree-fock-equations` (16.43), `eq-correlation-energy` (16.46), `eq-dimer-unrestricted` (16.47). 손 계산 `calc-fermion-two-modes` 16.1, `calc-hubbard-dimer` 16.2. 코드 `code-fock-space-operators` 16.1, `code-hubbard-chain` 16.2. 예제 `ex-beam-splitter-operators` 16.4, `ex-electron-gas-minimum` 16.8, `ex-dimer-broken-symmetry` 16.9. 문제 `prob-schwinger-bosons` 16.3, `prob-field-equation-of-motion` 16.4, `prob-hubbard-superexchange` 16.7, `prob-spin-chain-fermions` 16.8, `prob-bogoliubov-two-mode` 16.9, `prob-code-helium-hartree-fock` 16.11
- **12** (8절, 2026-12-25 초안, 155KB. 12.8 「란다우-제너 전이」를 뗌): 계획 `id` 모두. 정의: `def-transition-probability` 12.1. 정리: `thm-fermi-golden-rule` 12.1, `thm-sudden-approximation` 12.2, `thm-adiabatic` 12.3. 식: `eq-coupled-amplitudes` (12.3), `eq-dyson-series-qm` (12.4), `eq-transition-amplitude-first-order` (12.5), `eq-transition-amplitude-second-order` (12.6), `eq-first-order-fourier` (12.7), `eq-survival-second-order` (12.8), `eq-harmonic-perturbation` (12.10), `eq-transition-probability-harmonic` (12.12), `eq-sine-squared-delta` (12.15), `eq-coupling-spectral-function` (12.17), `eq-golden-rule-rate` (12.18), `eq-golden-rule-delta` (12.19), `eq-density-of-states-free` (12.20), `eq-golden-rule-window` (12.21), `eq-born-from-golden-rule` (12.22), `eq-electric-dipole-interaction` (12.24), `eq-momentum-position-element` (12.25), `eq-absorption-rate` (12.26), `eq-planck-energy-density` (12.27), `eq-einstein-coefficients` (12.29), `eq-spontaneous-emission-rate` (12.30), `eq-decay-rate-shift` (12.32), `eq-decay-lorentzian` (12.33), `eq-sudden-error` (12.34), `eq-sudden-approximation` (12.35), `eq-adiabatic-error-bound` (12.37), `eq-adiabatic-condition` (12.40), `eq-adiabatic-gap-bound` (12.41), `eq-landau-zener-hamiltonian` (12.43), `eq-landau-zener` (12.44). 수학 상자 `math-thermal-light` 12.1. 손 계산 `calc-hydrogen-2p-lifetime` 12.1, `calc-sudden-tritium` 12.2. 코드 `code-dipole-transitions` 12.1, `code-landau-zener` 12.2. 예제 `ex-golden-rule-born` 12.3, `ex-natural-linewidth` 12.5, `ex-sudden-trap-stiffening` 12.6, `ex-adiabatic-trap` 12.7, `ex-ammonia-sweep` 12.8. 문제 `prob-quenching-2s` 12.6, `prob-sweep-endpoints` 12.8, `prob-cascade-linewidth` 12.9, `prob-second-order-golden-rule` 12.10, `prob-code-quasi-continuum` 12.11
- **19** (7절, 2026-12-25 초안, 139KB): 계획 `id` 모두 + `thm-gap-curvature-bounds`. 정의: `def-generating-functional-qm` 19.1, `def-effective-action-qm` 19.2, `def-one-particle-irreducible` 19.3. 정리: `thm-linked-cluster-qm` 19.1, `thm-effective-action-1pi` 19.2, `thm-effective-potential-energy` 19.3, `thm-effective-potential-convex` 19.4, `thm-gap-curvature-bounds` 19.5. 식: `eq-qm-field-action` (19.1), `eq-local-fluctuation-cutoff` (19.2), `eq-quanta-interaction` (19.3), `eq-generating-functional-qm` (19.4), `eq-generating-functional-operator` (19.5), `eq-connected-correlators-qm` (19.6), `eq-connected-spectral-qm` (19.7), `eq-w-ground-energy-source` (19.8), `eq-two-state-source-energy` (19.9), `eq-oscillator-generating-functional` (19.10), `eq-oscillator-propagator-euclidean` (19.11), `eq-wick-four-point-qm` (19.12), `eq-four-point-ladder` (19.13), `eq-perturbative-expansion-qm` (19.14), `eq-feynman-rules-qm` (19.15), `eq-first-order-two-point` (19.16), `eq-linked-cluster-qm` (19.17), `eq-vacuum-diagrams-anharmonic` (19.18), `eq-vacuum-diagram-values` (19.19), `eq-thermal-first-order` (19.20), `eq-effective-action-qm` (19.21), `eq-effective-action-identities` (19.22), `eq-one-loop-effective-action-qm` (19.23), `eq-self-energy-qm` (19.24), `eq-effective-action-1pi` (19.25), `eq-self-energy-two-loop` (19.26), `eq-effective-potential-legendre` (19.27), `eq-effective-potential-energy` (19.28), `eq-effective-potential-curvature` (19.29), `eq-two-state-effective-potential` (19.30), `eq-two-loop-effective-potential` (19.31), `eq-two-point-spectral` (19.32), `eq-gap-from-gamma2` (19.33), `eq-pole-residue-qm` (19.34), `eq-gamma2-slope` (19.35), `eq-gap-curvature-bounds` (19.36), `eq-one-loop-two-point` (19.37), `eq-two-loop-two-point` (19.38), `eq-two-state-gamma2` (19.39), `eq-derivative-expansion-ansatz` (19.40). 수학 상자 `math-qm-field-dictionary` 19.1. 손 계산 `calc-vacuum-diagrams-anharmonic` 19.1, `calc-two-point-one-loop` 19.2. 코드 `code-effective-potential-exact` 19.1, `code-two-point-function` 19.2. 예제 `ex-self-energy-two-loop` 19.7, `ex-two-state-effective-potential` 19.8, `ex-double-well-two-point` 19.9. 문제 `prob-gap-equation-gaussian` 19.5, `prob-gaussian-effective-potential` 19.6, `prob-cubic-reducible` 19.8, `prob-thermal-effective-potential` 19.9, `prob-code-second-order-coefficients` 19.10
- **20** (7절, 2026-12-25 초안, 147KB): 계획 `id` 모두 + `thm-lpa-second-order`. 정의: `def-regulator-term-qm` 20.1, `def-local-potential-approximation` 20.2. 정리: `thm-wetterich-qm` 20.1, `thm-lpa-second-order` 20.2. 식: `eq-regulator-term-qm` (20.1), `eq-effective-average-action-qm` (20.2), `eq-regulator-conditions-qm` (20.3), `eq-litim-regulator-qm` (20.4), `eq-regulated-zero-point` (20.5), `eq-wetterich-qm` (20.6), `eq-average-action-integral` (20.8), `eq-flow-limits-qm` (20.9), `eq-exact-potential-flow-qm` (20.10), `eq-callan-symanzik-exact` (20.11), `eq-lpa-ansatz` (20.12), `eq-lpa-flow-litim` (20.13), `eq-lpa-flow-subtracted` (20.14), `eq-lpa-oscillator-exact` (20.15), `eq-lpa-flow-callan-symanzik` (20.16), `eq-lpa-polynomial-flows` (20.18), `eq-lpa-second-order-general` (20.21), `eq-lpa-sunset-comparison` (20.24), `eq-lpa-perturbative-coefficients` (20.26), `eq-lpa-compactified-variable` (20.28), `eq-lpa-convexity` (20.29), `eq-lpa-flat-region` (20.30), `eq-lpa-prime-ansatz` (20.32), `eq-one-loop-kinetic-coefficient` (20.34). 손 계산 `calc-lpa-callan-symanzik` 20.1, `calc-lpa-first-order` 20.2, `calc-lpa-second-order-litim` 20.3, `calc-lpa-oscillator-cutoff` 20.4. 코드 `code-lpa-polynomial-flow` 20.1, `code-lpa-grid-flow` 20.2, `code-lpa-double-well` 20.3. 예제 `ex-regulated-zero-point` 20.1, `ex-exact-flow-hellmann-feynman` 20.2, `ex-lpa-oscillator` 20.3, `ex-lpa-deep-well-scaling` 20.4, `ex-one-loop-kinetic-coefficient` 20.5. 문제 `prob-lpa-dimensionless` 20.4, `prob-sharp-cutoff-qm` 20.5, `prob-lpa-finite-temperature` 20.6, `prob-quartic-false-transition` 20.8, `prob-code-regulator-coefficients` 20.9, `prob-code-hill-scale` 20.10, `prob-seven-steps` 20.11
