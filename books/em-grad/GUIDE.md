# 『전자기학 (대학원)』 집필 가이드

이 책의 모든 장이 따르는 규칙입니다. 장을 쓰기 전에 이 문서, [`templates/textbook.html`](../../templates/textbook.html), 저장소의 [`CLAUDE.md`](../../CLAUDE.md) 1절, [`docs/DECISIONS.md`](../../docs/DECISIONS.md) 7절을 읽습니다. 장 하나를 맡은 에이전트는 **0절, 1-1~1-3절, 3~5절, 6-3·6-4절, 9절, 11절, 그리고 8절의 머리와 자기 장·선수 장의 항목**을 읽으면 됩니다. 나머지(1-4~1-6절, 2절, 6-1·6-2절, 7절, 10절)는 메인 세션과 검토자가 봅니다.

- 작성: 2026-12-25 (정식 기획). 가목차(2026-11-18)를 다듬은 것입니다.
- 절 번호는 바로 앞 책 『양자역학 (대학원)』의 가이드([`books/qm-grad/GUIDE.md`](../qm-grad/GUIDE.md))와 같습니다. 그 가이드의 규칙 가운데 이 책에 필요한 것은 결론만 옮겨 적었으므로, 집필 에이전트는 앞 책의 가이드를 읽지 않아도 됩니다. 앞 책의 `id`를 찾을 때만 그 책의 장 파일을 `grep`합니다.
- 이 문서는 합니다체로 씁니다. **책 본문은 한다체**(예: "~이다", "~하자")로 씁니다.
- 줄여 부르는 이름: **학부** = 『수리물리학』(`math-phys`), **대학원 수리** = 『수리물리학 (대학원)』(`math-phys-grad`), **양자역학** = 『양자역학 (대학원)』(`qm-grad`).

## 0. 이 책이 전제하는 것

독자는 **이 서재의 앞선 책만** 머릿속에 있다고 가정합니다(DECISIONS.md 7-1절). 이 책이 전제하는 책은 학부(22장)와 대학원 수리(21장) 둘입니다.

- 아래 두 표에 없는 것은 **이 책 안에서 새로 세웁니다.** "잘 알려져 있듯이"로 넘기지 않습니다.
- **이 서재에는 학부 전자기학 책이 없습니다**(취소했습니다). 독자는 학부에서 전자기학을 배웠지만 여기서는 그것을 전제하지 않고, 1장이 실험 법칙에서 맥스웰 방정식까지를 대학원 수준에서 압축해 다시 세웁니다. 각 부의 첫 장(5장, 7장, 9장, 11장)은 첫 절에서 그 부에 필요한 기초(정상 전류, 평면파, 지연, 상대성 원리)를 같은 방식으로 다시 세웁니다.
- **『양자역학 (대학원)』은 이 책과 나란히 읽는 책이라 전제하지 않습니다.** 이어지는 곳에서만 링크하고(세 번째 표), 그 링크를 따라가지 않아도 읽히게 씁니다. 양자역학의 결과(준위, 전이율, \(\hbar\))가 필요하면 값과 식을 그 자리에 적습니다.
- **통계역학은 전혀 모른다고 가정합니다.** 온도, 볼츠만 인자, 열 평형은 쓰지 않습니다. 흑체 복사와 열 잡음은 이 책의 범위 밖입니다. 꼭 필요하면(랑주뱅의 방향 편극, 4장) "증명 없이 빌려 쓴다"고 밝히고 `frg` 1장을 가리킵니다.
- **고전역학 책도 필수 경로에 없습니다.** 라그랑지안, 작용, 정준 운동량, 해밀토니안은 13장 1절에서 `box math`로 한 번 적고 학부 21장의 해밀턴 원리에 링크합니다.
- **특수상대론은 11장이 이 서재에서 처음 체계적으로 세웁니다.** 학부 22장(민코프스키 계량과 4-벡터)과 대학원 수리 5장(로런츠 군)의 수학은 링크하고, 물리(공준, 운동학, 동역학)를 이 책이 맡습니다. 1~10장은 상대론을 쓰지 않습니다(\(\mathbf p = m\mathbf v\)).
- 표에 있는 개념을 처음 쓸 때는 그 `id`로 링크를 겁니다. **번호는 쓰지 않고 이름으로** 가리킵니다(앞 책의 장은 `draft`라 번호가 바뀔 수 있습니다).
  - 학부: `<a href="../../math-phys/chapters/ch20.html#eq-green-poisson">학부 20장의 푸아송 방정식의 그린 함수</a>`
  - 대학원 수리: `<a href="../../math-phys-grad/chapters/ch07.html#thm-maxwell-forms">대학원 수리 7장의 형식으로 쓴 맥스웰 방정식</a>`. 글에서는 "『수리물리학 (대학원)』 7장"으로 한 번 풀어 쓴 뒤 "대학원 수리 7장"으로 줄입니다.
- 아래 `id`는 2026-12-25에 장 파일에서 `grep`으로 확인한 것입니다. 이 밖의 `id`를 쓰려면 그 장 파일에서 `grep -o 'id="[a-z]*-[^"]*"'`로 실제로 있는지 확인합니다.
- **앞 책과 글자가 다른 곳이 둘 있습니다.** 학부는 스칼라 퍼텐셜을 \(V\), 방위각을 \(\phi\)로 썼습니다. 이 책은 퍼텐셜이 \(\phi\), 방위각이 \(\varphi\)입니다(5-1절). 학부의 식을 옮길 때 글자를 바꾸고, 장마다 처음 옮기는 자리에서 한 번 밝힙니다.

**학부 『수리물리학』에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 학부 01 | 테일러 전개 `eq-taylor-series`, 이항 급수 `eq-binomial-series`, 쌍극자와 사중극의 먼 퍼텐셜 `ex-dipole-far-field` `eq-dipole-potential` `eq-quadrupole-potential` | 전체, 4 |
| 학부 02 | 복소 진폭 `def-phasor`, 시간 평균 `thm-time-average` `eq-time-average`, 임피던스 `def-impedance` `eq-series-rlc` `eq-rlc-resonance` `eq-ac-power` | 6, 7, 8, 9 |
| 학부 03 | 르장드르 변환 `def-legendre-transform`, 라그랑주 승수 `thm-lagrange-multiplier`, 안장점인 정전 평형 `ex-earnshaw-saddle` | 2, 6, 13 |
| 학부 04 | 로런츠 힘과 사이클로트론 운동 `eq-lorentz-force` `ex-lorentz-force` `eq-cyclotron`, 쌍극자가 받는 토크 `eq-dipole-torque`, 레비치비타 기호 `def-levi-civita` `thm-epsilon-delta`, BAC-CAB `thm-bac-cab`, 기울기·발산·회전·라플라시안 `def-gradient` `def-divergence` `def-curl` `def-laplacian`, \(\nabla\times\nabla f = 0\)과 \(\nabla\cdot(\nabla\times\mathbf A) = 0\) `thm-curl-grad` `thm-div-curl`, 곱의 미분 법칙 `thm-product-rules` `eq-product-rules`, 회전의 회전 `eq-curl-curl`, 진공의 파동 방정식 `ex-em-wave-equation` `eq-em-wave-equation` `eq-speed-of-light`, 쌍극자의 장 `ex-dipole-field-gradient` `eq-dipole-electric-field` | 전체 |
| 학부 05 | 보존장과 스칼라 퍼텐셜 `def-conservative-field` `thm-conservative-equiv`, 단순 연결 `def-simply-connected`, 플럭스 `def-flux`, 발산 정리 `thm-divergence`, 쿨롱 법칙에서 가우스 법칙으로 `ex-coulomb-to-gauss` `eq-gauss-integral` `eq-gauss-differential`, 그린 항등식 `thm-green-identities` `eq-green-first-identity`, 스토크스 정리 `thm-stokes`, 패러데이 법칙의 미분형 `eq-faraday-differential` `ex-solenoid-induced-field`, 연속 방정식 `eq-continuity` `eq-charge-conservation-integral`, 변위 전류 `ex-capacitor-displacement` `eq-ampere-maxwell`, 직선 전류의 순환 `ex-wire-not-conservative`, 헬름홀츠 정리 `thm-helmholtz` `eq-helmholtz-decomposition` | 1, 2, 5, 6 |
| 학부 06 | 원통·구면 좌표 `def-cylindrical-coords` `def-spherical-coords`, 구면·원통 좌표의 미분 연산자 `eq-grad-spherical` `eq-div-spherical` `eq-curl-spherical` `eq-laplacian-spherical` `eq-laplacian-cylindrical` `eq-vector-laplacian`, 입체각 `eq-solid-angle`, 디랙 델타 `def-dirac-delta` `thm-delta-properties` `eq-delta-composition`, 계단 함수 `def-step-function`, 점·선·면 전하의 밀도 `ex-point-charge-density` `eq-point-line-surface-densities`, \(\nabla^2(1/r) = -4\pi\delta^3\) `thm-inverse-square-delta` `eq-laplacian-inverse-r`, 쿨롱 퍼텐셜의 중첩 `eq-poisson-superposition`, 동축 축전기 `ex-coax-capacitance`, 쌍극자 장의 구면 성분 `ex-earth-dipole-field` `eq-dipole-field-spherical` | 전체 |
| 학부 10 | 감쇠 진동자와 \(Q\) `eq-damped-oscillator` `eq-quality-factor`, 강제 진동의 응답과 흡수 `eq-driven-response` `eq-power-absorbed` `eq-resonance-width` | 7, 8, 10, 15 |
| 학부 11 | 타원 적분 `def-elliptic-integral` `eq-elliptic-k`, 오차 함수와 확산 `def-erf` `ex-diffusion-erf`, 감마 함수 `def-gamma` | 5, 6, 14 |
| 학부 12 | 르장드르 다항식 `def-legendre-polynomial` `eq-legendre-table` `thm-legendre-orthogonality` `eq-legendre-norm` `eq-legendre-series`, 생성 함수와 \(1/\lvert\mathbf r - \mathbf r'\rvert\)의 전개 `thm-legendre-generating` `eq-multipole-expansion`, 축대칭 다중극 `ex-multipole-moments` `eq-axial-multipole`, 고리의 퍼텐셜 `ex-ring-potential`, 연관 르장드르 함수 `def-associated-legendre`, 구면 조화 함수(콘던-쇼틀리 위상) `def-spherical-harmonics` `eq-spherical-harmonics` `eq-ylm-table` `eq-ylm-orthonormal` `eq-ylm-expansion`, 덧셈 정리 `thm-addition-theorem` `eq-addition-theorem` `eq-multipole-ylm`, 구면 다중극 모멘트 `eq-multipole-moments-ylm` `ex-nuclear-quadrupole`, 지름 방정식의 두 해 `eq-radial-laplace-solutions` | 3, 4, 5, 9, 10 |
| 학부 13 | 베셀 함수 `def-bessel-j` `def-bessel-y` `def-hankel` `def-modified-bessel`, 영점 `eq-bessel-zeros`, 직교성과 푸리에-베셀 급수 `thm-bessel-orthogonality` `eq-fourier-bessel`, 점화식과 점근 꼴 `thm-bessel-recurrence` `thm-bessel-asymptotic`, 야코비-앙거 전개 `eq-jacobi-anger` `eq-bessel-integral`, 원통 공동 `ex-cylindrical-cavity`, 에어리 무늬 `ex-airy-disk` `eq-airy-pattern`, 구면 베셀 함수 `def-spherical-bessel` `eq-rayleigh-formula` `eq-spherical-bessel-limits`, 차폐된 선전하 `ex-screened-line-charge` | 3, 6, 8, 10, 14 |
| 학부 14 | 푸리에 급수 `def-fourier-series`, 파세발 `thm-parseval-series`, 주기 구동의 응답 `thm-periodic-response` | 3, 7 |
| 학부 15 | 변환과 관례 `def-fourier-transform` `eq-ft-pair` `eq-ft-conventions`, \(\int e^{ikx}dk = 2\pi\delta\) `thm-delta-fourier`, 합성곱 `thm-convolution`, 플랑슈렐 `thm-plancherel`, 폭-대역폭 `thm-width-bandwidth`, 3차원 변환 `eq-ft-3d`, 쿨롱·유카와 변환 `eq-coulomb-ft` `eq-yukawa-ft` `eq-poisson-kspace`, 디바이 차폐 `ex-yukawa` `eq-debye-length`, 프라운호퍼 회절 `eq-fraunhofer` `ex-slit-diffraction`, 로런츠 선 모양 `ex-lorentzian-line`, 가우스 파속 `ex-gaussian-packet` | 7, 9, 10, 14 |
| 학부 16 | 스투름-리우빌 문제 `def-sturm-liouville`, 직교성과 완비성 `thm-sl-real-orthogonal` `thm-sl-completeness`, 레일리 몫 `thm-rayleigh-min` | 3, 8 |
| 학부 17 | 경계 조건의 분류 `def-boundary-conditions`, 직사각형과 상자의 퍼텐셜 `eq-rectangle-potential` `ex-box-potential` `eq-box-potential`, 원통 좌표의 일반해 `eq-laplace-cylindrical-general`, 구면 좌표의 일반해 `eq-laplace-spherical-general` `eq-laplace-spherical-ylm` `eq-sphere-interior`, 유일성 정리 `thm-uniqueness-laplace` `eq-neumann-compatibility`, 평균값 성질과 최대값 원리 `thm-mean-value-harmonic` `thm-maximum-principle`, 언쇼 정리 `ex-earnshaw`, 달랑베르 해 `thm-dalembert`, 확산·파동·헬름홀츠 방정식 `eq-diffusion-equation` `eq-wave-equation` `eq-helmholtz-equation`, 막의 모드 `eq-membrane-modes` `ex-drum-modes` | 2, 3, 6, 8 |
| 학부 18 | 복소 퍼텐셜 `def-complex-potential` `ex-line-charge-complex` `eq-two-wire-capacitance`, 등각 사상 `def-conformal-map` `thm-harmonic-invariance`, 모서리의 장 `ex-edge-field` `eq-edge-field` | 2, 3 |
| 학부 19 | 유수 정리 `thm-residue`, 조르당 보조정리 `thm-jordan`, 주값 `eq-principal-value`, 소호츠키-플레멜 `eq-sokhotski`, 프레넬 적분 `ex-fresnel-integral` `eq-fresnel-result`, 진동자 응답의 극 `ex-oscillator-response-contour`, 코시 적분 공식 `thm-cauchy-integral` | 7, 9, 10 |
| 학부 20 | 그린 함수와 관례(\(\mathcal LG = +\delta\)) `def-green-function` `eq-green-defining` `eq-green-solution`, 고유함수 전개와 상반성 `thm-green-eigen` `eq-green-eigen-expansion` `eq-green-reciprocity`, 푸아송 방정식 `eq-green-poisson`, 제2 항등식과 표현 정리 `thm-green-second-identity` `thm-green-representation` `eq-green-representation`, 평면과 구의 영상 `eq-image-plane` `eq-poisson-kernel-plane` `eq-image-sphere` `ex-image-sphere`, 헬름홀츠 방정식 `eq-green-helmholtz` `eq-helmholtz-ieps`, 지연 그린 함수와 지연 퍼텐셜 `eq-green-wave-retarded` `eq-retarded-potential`, 인과율과 해석성 `eq-causal-analytic`, 크라머스-크로니히 관계 `thm-kramers-kronig` `eq-kramers-kronig` `eq-kk-even-odd`, 합 규칙 `eq-high-frequency-chi` `eq-oscillator-sum-rule`, 로런츠 매질 `ex-lorentz-medium-kk` `eq-lorentz-epsilon` | 2, 3, 7, 9, 10, 14 |
| 학부 21 | 범함수와 범함수 미분 `def-functional` `def-functional-derivative`, 오일러-라그랑주 방정식 `thm-euler-lagrange`, 해밀턴 원리 `def-lagrangian-action` `thm-hamilton-principle`, 일반화 운동량과 에너지 함수 `eq-generalized-momentum` `eq-energy-function`, 장의 오일러-라그랑주 방정식 `eq-field-euler-lagrange` `ex-string-field`, 페르마 원리와 스넬 법칙 `ex-fermat-snell` `eq-snell-law`, 구속 조건이 있는 변분 `thm-constrained-variation` | 2, 7, 13 |
| 학부 22 | 텐서 `def-cartesian-tensor`, 사중극 텐서 `ex-quadrupole-tensor` `eq-quadrupole-tensor`, 응력 텐서 `def-stress-tensor` `eq-cauchy-stress`, 유사 텐서와 자기장 `def-pseudotensor` `eq-antisymmetric-dual` `eq-lorentz-force-tensor` `ex-mirror-magnetic-force`, 이방성 전도도 `ex-anisotropic-conductivity`, 반변·공변 성분과 계량 `def-contravariant-covariant` `def-metric-tensor` `eq-index-lowering`, 민코프스키 계량과 간격 `def-minkowski-metric` `eq-minkowski-metric` `eq-invariant-interval` `eq-lorentz-condition`, 부스트 `eq-lorentz-boost-tensor` `eq-covariant-lorentz`, 4-벡터와 4-속도·4-운동량 `def-four-vector` `eq-four-vector-law` `eq-four-velocity` `eq-energy-momentum`, 문턱 에너지 `ex-four-momentum` `eq-threshold-condition` | 1, 4, 11, 12, 13 |

- 학부 07(회전 행렬 `eq-rotation-axis`), 08, 09는 이 책이 직접 기대지 않습니다. 필요하면 그 장에서 `grep`합니다.

**『수리물리학 (대학원)』에서 가져오는 것.** 이 책은 아래 정리를 **다시 증명하지 않습니다.** 진술을 한 줄로 다시 적고 링크한 뒤 물리로 넘어갑니다. 나누는 법은 6-2절에 있습니다.

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 대학원 05 | 로런츠 군 `def-lorentz-group` `eq-lorentz-group-condition`, 능동 부스트 `eq-standard-boost`, 부스트와 회전으로의 분해 `thm-lorentz-decomposition`, 위그너 회전 `calc-wigner-rotation` `eq-wigner-angle` `eq-wigner-angle-general` `code-lorentz-algebra`, \(F_{\mu\nu}\)와 \(\mathbf E \mp i\mathbf B\) `ex-field-strength-self-dual` `eq-em-boost`, 토머스 세차와 스핀-궤도의 \(\tfrac12\) `eq-spin-orbit-thomas`, 푸앵카레 군 `def-poincare-group`, 질량 없는 입자의 작은 군과 게이지 `ex-massless-little-group` `eq-little-group-gauge` | 7, 11, 12 |
| 대학원 06 | 쌍대 벡터 `def-cotangent-vector`, 텐서장과 변환 `def-tensor-field` `eq-tensor-field-transformation`, 계량과 지수 내리기 `def-metric-field` `eq-index-lowering-field`, 리 미분과 킬링 벡터 `def-lie-derivative` `def-killing-vector` | 12, 13 |
| 대학원 07 | 미분 형식과 쐐기곱 `def-differential-form` `def-wedge-product`, 외미분과 \(\mathrm d^2 = 0\) `def-exterior-derivative` `thm-d-squared-zero`, 벡터 해석의 사전 `eq-vector-form-dictionary` `ex-vector-calculus-as-forms`, 부피 형식과 레비치비타 텐서 `def-volume-form` `eq-epsilon-upper`, 호지 별 `def-hodge-star` `eq-hodge-minkowski` `thm-hodge-star`, 스토크스 정리 `thm-stokes-forms`, 전자기장의 2-형식 `def-electromagnetic-two-form` `eq-field-strength-form`, 형식으로 쓴 맥스웰 방정식 `thm-maxwell-forms` `eq-maxwell-forms` `eq-maxwell-components` `calc-maxwell-components` `eq-star-faraday` `eq-star-current` `code-maxwell-forms`, \(c = 1\) 단위의 벡터 꼴 `eq-maxwell-vector`, 점전하의 플럭스 `ex-point-charge-flux-form`, 푸앵카레 보조정리와 푸앵카레 게이지 `thm-poincare-lemma` `eq-poincare-gauge`, 구멍 뚫린 평면 `ex-punctured-plane-dtheta`, 운동 기전력 `eq-motional-emf` | 1, 5, 6, 12, 13 |
| 대학원 09 | \(U(1)\) 공변 미분 `eq-u1-covariant-derivative`, 게이지 변환 `thm-gauge-transformation` `eq-gauge-transformation`, 장 세기 `def-field-strength`, 아하로노프-봄 위상 `ex-aharonov-bohm-holonomy`, 자기 단극과 디랙 양자화 `eq-monopole-field` `thm-dirac-quantization` | 1, 5, 12, 16 |
| 대학원 12 | 분포의 미분 `def-distribution-derivative`, 쿨롱 퍼텐셜의 라플라시안 `ex-coulomb-laplacian-distribution`, \(\partial_i\partial_j(1/r)\)의 접촉 항 `eq-second-derivative-coulomb`, 유한 부분과 자르기 `def-finite-part` `eq-cutoff-powers` `eq-finite-part-scaling`, 지지와 해석성 `thm-support-analyticity` `eq-kramers-kronig-convolution`, 소호츠키 공식 `thm-sokhotski-distribution`, 기본해 `def-fundamental-solution`, \(i\varepsilon\) 처방 넷 `ex-ieps-prescriptions`, 자르기 척도와 접촉 항의 흐름 `eq-differential-renormalization` `eq-contact-running` | 4, 5, 7, 9, 15 |
| 대학원 14 | 점근 전개 `def-asymptotic-expansion`, 평행판의 카시미르 에너지 `ex-casimir-zeta` `eq-casimir-energy` | 8, 9 |
| 대학원 15 | 정상 위상 방법 `thm-stationary-phase` `eq-stationary-phase` `eq-fresnel-gaussian`, 베셀 함수의 점근 꼴 `ex-bessel-stationary-phase`, 에어리 함수 `def-airy-function` `thm-airy-asymptotics` | 7, 10, 14 |
| 대학원 17 | 에어리 함수와 변형 베셀 함수의 관계 `eq-airy-tricomi` | 14(6절의 수학 상자만) |
| 대학원 18 | 장의 범함수 미분 `def-functional-derivative-field` `eq-local-functional-derivative`, 스칼라 작용의 변분 `ex-scalar-action-variation` | 13 |

- 대학원 수리 1~4, 8, 10, 11, 13, 16, 19~21장은 이 책이 직접 쓰지 않습니다.
- `books.js`의 `plan.prereq`를 위 표에 맞춰 고치는 안은 메인 세션에 넘겼습니다(2026-12-25).

**『양자역학 (대학원)』과 이어지는 곳** (전제가 아닙니다. 링크만 겁니다.)

| 양자역학의 장 | 이어지는 것 (`id`) | 이 책의 장 |
|---|---|---|
| 05, 06 | 구면 조화 함수의 회전 `eq-ylm-rotation`, 쌍극자 선택 규칙 `thm-dipole-selection-rules` `eq-tensor-selection-rule`, 사중극 모멘트 `eq-quadrupole-moment` | 4, 9 |
| 08 | 큰 \(n\)의 원형 상태와 궤도 진동수 `prob-circular-states` | 9, 15 |
| 09 | 맥스웰 방정식 상자 `math-maxwell-lorentz`, 전하의 라그랑지안과 최소 결합 `eq-charged-particle-lagrangian` `eq-minimal-coupling-hamiltonian`, 게이지 변환 `eq-gauge-transformation-potentials`, 아하로노프-봄 위상 `eq-aharonov-bohm-phase-shift`, 디랙 양자화(SI) `eq-dirac-quantization-si`, 스핀 자기 모멘트 `eq-spin-magnetic-moment`, 사이클로트론 진동수 `eq-cyclotron-frequency` | 1, 5, 12, 13, 16 |
| 10 | 수소의 편극률 `eq-hydrogen-polarizability`, 21 cm 선 `ex-hydrogen-21cm`, 스핀-궤도 상수 `eq-fine-structure-xi` | 4, 5, 9, 11 |
| 12 | 전기 쌍극자 상호작용 `eq-electric-dipole-interaction`, 자발 방출률 `eq-spontaneous-emission-rate`, \(2p\)의 수명 `calc-hydrogen-2p-lifetime`, 자연 선폭 `ex-natural-linewidth` | 9, 10, 15 |
| 13 | 광학 정리 `thm-optical-theorem`, 러더퍼드 단면적 `eq-rutherford-cross-section`, 형상 인자 `def-form-factor` | 10 |
| 17 | 파울리 극한의 \(g = 2\) `eq-pauli-limit`, 클라인-고든 방정식 `eq-klein-gordon-equation` | 12, 15, 16 |

## 1. 책의 성격

- **가장 먼저 지킬 원칙은 독자에게 내용을 쉽고 정확하게 전달하는 것입니다.** 대학원 책이라고 설명을 줄이지 않습니다. 수준이 올라간 만큼 중간 단계를 더 꼼꼼히 씁니다.
- **이론서**입니다. 각 절은 동기, 정의, 정리와 유도, 구체적인 계산의 순서로 진행합니다.
- **독자**는 사용자 본인입니다(DECISIONS.md 7-1절). 물리학과를 졸업했고, 석사 과정에서 양자장론을 배운 뒤 곧바로 fRG 계산에 투입되었습니다. 그때 쓴 것은 남이 만든 비공개 매스매티카 패키지였습니다. 그래서 "쓰는 법은 아는데 왜 그렇게 되는지는 모르는" 도구가 많고, 통계역학은 배운 적이 없습니다.
- **난이도**는 L4(대학원 교과 과정)입니다. L5 장은 없습니다.
- **끝 목표가 있는 책입니다.** 서재의 대학원 물리 책은 모두 함수적 재규격화군(Wetterich 방정식)과 중력의 점근적 안전성으로 모입니다. 이 책은 그 경로에서 세 가지를 맡습니다.
  1. **첫 번째 장론.** 전자기장은 독자가 가장 잘 아는 장입니다. 5부에서 이 장을 4-퍼텐셜, 작용, 게이지 불변성, 뇌터 정리, 에너지-운동량 텐서의 말로 다시 씁니다. 『상대성이론』의 물질 작용과 『양자장론』의 게이지장이 모두 여기서 출발합니다.
  2. **발산과 재규격화의 고전적 원형.** 점전하의 장 에너지는 \(1/a\)로 발산합니다. 15장은 자르기 반지름 \(a\)를 바꾸면서 맨 질량 \(m_0(a)\)를 맞추어 관측 질량을 고정하는 계산을 끝까지 하고, 같은 문제의 양자 결과(로그 발산)와 어떻게 다른지 밝힙니다.
  3. **단위와 차원.** SI로 쓴 모든 식을 16장에서 헤비사이드-로런츠 자연 단위로 다시 쓰고, 결합 상수의 질량 차원을 세어 『양자장론』과 『함수적 재규격화군』의 표기로 넘깁니다.
- 주제를 고르는 기준은 **뒤 책의 어느 장이 이것을 쓰는가**입니다. 쓰는 곳이 없는 주제는 줄이거나 `callout deep`으로 이름만 적습니다(1-6절). 다만 1~4부의 경계값 문제, 파동, 복사는 대학원 전자기학의 본체이고 그린 함수·고유함수 전개·다중극·인과율을 실제 물리에 쓰는 훈련이므로 온전히 다룹니다.
- 수학 도구는 앞 책 두 권이 이미 유도했습니다. **이 책은 물리에 집중합니다.** 곡선 좌표, 델타 함수, 르장드르·구면 조화·베셀 함수, 푸리에 변환, 변수 분리, 유수 정리, 그린 함수, 크라머스-크로니히 관계, 미분 형식과 호지 별, 점근 해석, 분포를 다시 유도하면 분량이 모자라고, 두 책의 진술이 어긋날 위험만 생깁니다.

### 1-1. 구체적인 계산으로 끝낸다

- **장마다 대표 계산을 1~3개 정하고 끝까지 계산합니다.** 8절에 장별로 정해 두었습니다. 더 넣어도 되지만 이것은 빼지 않습니다.
- **절마다 구체적인 예가 하나 이상 있어야 합니다.** `box ex`나 `box calc`로 씁니다. 정의와 정리만 이어지는 절을 만들지 않습니다.
- **끝은 "확인할 수 있는 결과"로 맺습니다.** 이 책에서는 다음이 많습니다.
  - 단위가 붙은 숫자: 전기 용량(pF), 표피 두께(μm), 차단 진동수(GHz), 복사 저항(Ω), 단면적(m²), 임계 광자 에너지(keV). 상수는 5-2절의 값을 씁니다.
  - 무차원 숫자: \(C/(4\pi\varepsilon_0a)\), 반사율, \(Q\), 지향성, 미 산란 효율.
  - 닫힌 식과 그 극한(정적 극한, 먼 거리, 느린 속도, 작은 \(ka\)).
  - **근사와 정확한 값의 비교.** 다중극 절단, 준정적 근사, 레일리 근사, 키르히호프 근사, 쌍극자 근사의 결과는 반드시 정확한 풀이나 수치 계산 옆에 놓습니다.
- 예제의 순서는 문제((가)(나)(다)) → `<b>풀이.</b>` → `<b>확인.</b>` → `<b>어디에 쓰이나.</b>`입니다.
  - `확인`은 극한·차원·대칭·알려진 특수한 경우 가운데 하나 이상으로 결과를 점검합니다. **SI 식은 차원 점검을 한 번씩 합니다**(\(\varepsilon_0\)와 \(\mu_0\)가 빠지기 쉽습니다).
  - `어디에 쓰이나`는 한두 문장입니다. 이 책의 뒤 장은 8절의 계획 `id`로 링크하고, 뒤 책은 『책 이름』 n장으로 글로만 씁니다(뒤 책은 장 파일이 없습니다). 장 번호는 6-3절 표에 있는 것만 씁니다. 그 논법이 실제로 통하는지 확인하고 씁니다.

### 1-2. 계산 트랙: 이론 → 손 계산 → 코드

DECISIONS.md 7-5절의 계산 트랙을 따릅니다. 같은 계산을 세 번 보입니다.

1. **이론**: 유도와 근거 (본문)
2. **손 계산 상자** (`box calc`): 가장 작은 경우를 끝까지 풉니다. 격자점 아홉 개, 판 조각 하나, 다중극 \(l \le 2\), 2×2 연립 경계 조건, 4×4 로런츠 행렬.
3. **코드 상자** (`box code`): 같은 계산을 Python으로 **처음부터** 짭니다. 먼저 손 계산 값과 맞는지 `assert`로 확인하고, 그 다음에 손으로는 못 하는 크기로 넓힙니다.

- **블랙박스를 쓰지 않습니다.** 예: 미 산란 계수는 구면 베셀 함수의 값에서 직접 만들고, 장 세기 텐서의 변환은 4×4 행렬 곱으로 합니다. 전자기 해석 패키지는 쓰지 않습니다.
- **모든 장에 손 계산 상자와 코드 상자가 한 쌍 이상 있습니다.** 장별 계획은 8절에 있습니다.
- **이 책의 공통 도구는 셋입니다.** 상자 하나가 혼자 돌아야 하므로 필요한 장은 함수를 다시 적습니다(15줄 안쪽).
  - **잔차 검사**: 닫힌 꼴의 답(퍼텐셜, 장)을 SymPy로 방정식과 경계 조건에 넣어 0이 되는지 봅니다. 데카르트 좌표의 `div`, `curl`을 `sympy.diff`로 직접 짭니다. 1장의 코드 `code-maxwell-residual`이 본보기입니다.
  - **직접 적분**: 쿨롱 적분, 비오-사바르 적분, 노이만 공식, 복사 무늬의 각 적분, 장 에너지의 적분을 수치 구적으로 계산해 닫힌 식과 견줍니다.
  - **격자와 조각**: 라플라스 방정식의 격자 완화(2장), 도체 표면을 조각낸 모멘트법(2장), 단면의 유한 차분 고유값 문제(8장).
- 브라우저 실행기(Pyodide 314.0.8: Python 3.14.2, NumPy 2.4.6, SciPy 1.18.0, SymPy 1.14.0, mpmath 1.4.1)가 `data-run="python"` 상자에 실행 버튼을 붙입니다. 그래도 코드 상자는 **실행기 없이도 읽히게**(코드 + 기대 출력) 씁니다.

### 1-3. 증명의 엄밀성

정리마다 다루는 수준을 셋으로 나눕니다. 장별로 어느 정리가 어느 수준인지는 8절의 **증명 수준** 줄에 있습니다.

| 수준 | 다루는 법 | 이 책에서의 예 |
|---|---|---|
| A. 완전 유도 | 본문에 펼치거나 `details.proof`로 접음. 중간 단계를 건너뛰지 않음 | 포인팅 정리, 톰슨 정리, 영상 전하, 다중극 전개, 클라우지우스-모소티 관계, 노이만 공식, 표피 두께, 프레넬 식, 도파 모드의 분해, 쌍극자 복사, 광학 정리, 로런츠 변환, 장의 변환, 맥스웰 작용의 변분, 벨린판테 대칭화, 리에나르-비헤르트 퍼텐셜, 아브라함-로런츠 방정식 |
| B. 진술 + 증명의 생각 + 출처 | 조건을 빠짐없이 적어 진술. `details.proof`의 `summary`를 "증명의 생각"으로. 끝에 증명이 있는 곳 | 거시 평균(미시 장에서 \(\mathbf D\), \(\mathbf H\)로), 벡터 구면 조화 함수로 쓴 다중극 복사의 일반론, 미 급수의 계수, 싱크로트론 스펙트럼의 베셀 함수 꼴, 디랙의 유도(세계선을 둘러싼 가는 관. 아브라함-로런츠-디랙) |
| C. 진술 + 출처 | `callout deep`이나 짧은 `box thm`으로 진술만. 무엇에 쓰이는지 한 문장 | 조머펠트-브릴루앙 선행파, 숨은 운동량, 전이 복사, 양자 전기역학의 질량 보정(로그 발산), 슈윙거 한계장, 런던 방정식 |

- **앞 책이 증명한 정리는 수준 표시 없이 "링크"입니다.** 진술을 한두 줄로 다시 적고(조건 포함), 링크하고, 바로 씁니다. 예: 발산 정리와 스토크스 정리, 헬름홀츠 정리, 라플라스 방정식의 유일성, 그린 표현 정리, 덧셈 정리, 스투름-리우빌 완비성, 크라머스-크로니히 관계, 정상 위상 방법, \(\mathrm dF = 0\)·\(\mathrm d\star F = \star J\).
- **정리에는 조건을 빠짐없이 적습니다.** 예: "유계인 영역의", "경계에서 퍼텐셜이 주어진", "원천이 유한한 영역에 갇힌", "\(kd \ll 1\)인", "선형이고 등방적인 매질의". 조건이 실제로 깨지는 물리 예가 있으면 `callout warn`으로 보입니다(예: 무한 직선 전하의 퍼텐셜은 무한대에서 0이 아니다).
- **실험 법칙, 공준, 유도한 것을 섞지 않습니다.** 유도의 출발점으로 삼는 사실에는 "실험 사실로 받아들인다", "공준이다", "모형의 가정이다", "n장에서 유도한다" 가운데 하나를 꼬리표로 붙입니다(4-1절의 공준 표, 11-0절).
- **모형과 법칙을 구별합니다.** 맥스웰 방정식은 법칙이고, \(\mathbf D = \varepsilon\mathbf E\), 옴의 법칙, 로런츠 진동자, 드루데 모형, 완전 도체는 물질의 모형입니다. 모형은 `box def`로 가정을 적고, 어디서 깨지는지 한 문장을 붙입니다.
- **B와 C의 출처는 직접 확인한 것만 적습니다.** 유료 교재를 펼쳐 볼 수 없으면 무료 원문(1-5절)에서 확인하고, 확인하지 못한 장·절·식 번호는 적지 않습니다.

### 1-4. 뼈대 교재

**뼈대**는 잭슨(J. D. Jackson, *Classical Electrodynamics*, 3rd ed., Wiley 1999)의 주제와 범위입니다. 경계값 문제 → 다중극과 매질 → 정자기 → 파동 → 복사 → 상대론 → 움직이는 전하의 복사 → 복사 반작용의 순서가 이 서재의 필요(수학 도구를 물리에 쓰는 훈련을 먼저, 장론을 향한 공변 형식을 뒤에)와 맞습니다. **설명의 방식과 SI 표기**는 장윌(A. Zangwill, *Modern Electrodynamics*)을, **5부의 작용 원리와 공변 형식**은 란다우-리프시츠 2권의 주제 순서를 참고합니다.

**잭슨과 다른 점**은 다음과 같습니다.

- **단위가 끝까지 SI입니다.** 잭슨 3판은 1~10장이 SI이고 11장부터 가우스 단위입니다. 이 책은 11~15장도 SI로 쓰고(\(F^{0i} = E_i/c\), 5-6절), 16장에서만 헤비사이드-로런츠 자연 단위로 다시 씁니다. 잭슨의 가우스 식을 옮길 때는 SI로 바꾸고 바꿨다고 적습니다.
- **계량이 다릅니다.** 잭슨과 란다우-리프시츠는 \((+,-,-,-)\)이고 이 책은 \((-,+,+,+)\)입니다(DECISIONS.md 7-4절). 불변량의 부호, \(F^{\mu\nu}\)의 성분, 에너지-운동량 텐서의 부호가 달라지므로 5-6절의 표를 따릅니다.
- **그린 함수의 부호가 다릅니다.** 잭슨은 \(\nabla^2G = -4\pi\delta^3\)이고 이 책은 학부 20장과 같이 \(\mathcal LG = +\delta\)입니다(5-3절).
- **수학을 다시 유도하지 않습니다.** 잭슨 2·3장의 절반은 특수 함수의 성질입니다. 이 책은 학부에 링크하고, 그만큼 물리 응용과 수치 계산에 지면을 씁니다.
- **1장이 다릅니다.** 잭슨의 서론 장 대신, 실험 법칙에서 맥스웰 방정식을 세우고 퍼텐셜, 에너지·운동량 보존, 단위까지 한 장에 모읍니다(잭슨 6장의 보존 법칙을 앞으로 당깁니다).
- **5부가 깁니다.** 작용 원리와 에너지-운동량 텐서에 장 하나(13장)를, 복사 반작용과 질량 재규격화에 장 하나(15장)를, 단위에 장 하나(16장)를 줍니다. 잭슨의 자기 유체 역학, 충돌과 에너지 손실, 제동 복사의 상세는 넣지 않습니다(1-6절).

**원칙**: 교재의 순서와 주제만 참고합니다. 문장, 예제, 연습문제, 그림은 모두 새로 씁니다. 교재의 문장이나 문제를 옮기거나 숫자만 바꿔 쓰지 않습니다(CLAUDE.md 1절). 교재의 연습문제와 구간·설정·묻는 것이 같은 문제는 쓰지 않습니다. 잭슨의 문제는 널리 알려져 있으므로 특히 조심합니다.

### 1-5. 보조 교재와 무료 원문

판과 연도는 2026-12-25에 웹에서 확인했습니다. 서브에이전트는 유료 교재를 펼쳐 볼 수 없으므로, **무료로 읽을 수 있는 원문**을 따로 적습니다. "확인한 범위"에 적힌 것만 기획 때 실제로 열어 본 것입니다. 그 밖의 장·절·식 번호를 인용하려면 집필자가 직접 열어 확인합니다.

| 쓰는 곳 | 책·글 | 무료 원문과 확인한 범위 |
|---|---|---|
| 뼈대 (전체) | J. D. Jackson, *Classical Electrodynamics*, 3rd ed. (Wiley, ©1999. 발행은 1998년 8월. ISBN 978-0-471-30932-1) | 유료. 서지와 "1~10장은 SI, 뒤 장은 가우스 단위"라는 출판사 소개만 확인 |
| 설명과 SI 표기 (전체) | A. Zangwill, *Modern Electrodynamics* (Cambridge University Press 2013, ISBN 978-0-521-89697-9. 24장) | 유료. 서지와 앞 장의 제목(수학 준비, 맥스웰 방정식, 정전기, 전기 다중극, 도체, 유전체, 라플라스 방정식)만 확인. 다중극 규격화가 이 책과 다르므로(5-4절) 식을 옮기지 않음 |
| 5부 | L. D. Landau, E. M. Lifshitz, *The Classical Theory of Fields* (Course of Theoretical Physics vol. 2), 4th revised English ed. (Pergamon 1975; 지금은 Butterworth-Heinemann, ISBN 0-7506-2768-9. M. Hamermesh 옮김) | 유료. 서지만 확인. 가우스 단위이고 계량이 \((+,-,-,-)\)라는 것은 원문으로 확인하지 못함(집필자는 식을 옮기지 말고 이 책의 관례로 직접 유도) |
| 검산 | A. Garg, *Classical Electromagnetism in a Nutshell* (Princeton University Press 2012, ISBN 978-0-691-13018-7) | 유료. 서지만 확인 |
| 검산 | J. Schwinger, L. L. DeRaad Jr., K. A. Milton, W.-y. Tsai, *Classical Electrodynamics* (Perseus 1998). 2판은 K. A. Milton이 고쳐 CRC Press 2024 | 유료. 서지만 확인 |
| 1~10장의 눈높이 | D. J. Griffiths, *Introduction to Electrodynamics*, 5th ed. (Cambridge University Press 2023, ISBN 978-1-009-39775-9) | 유료. 서지만 확인. 학부의 글자(\(V\), 원통 반지름 \(s\))가 이 책과 같은 계열 |
| 1, 5, 6, 7, 9, 11~14장 | D. Tong, *Electromagnetism* (케임브리지 강의록, 약 230쪽) | 저자 누리집(damtp.cam.ac.uk/user/tong/em.html)에 PDF 공개. 장 구성을 확인: 1 서론과 정전기, 2 정자기, 3 전기역학(유도, 변위 전류, 빛, 포인팅 벡터), 4 전자기학과 상대론(공변형, 게이지 변환, 입자와 맥스웰의 작용, 에너지-운동량 텐서), 5 복사(지연 퍼텐셜, 쌍극자, 라머, 톰슨·레일리 산란, 리에나르-비헤르트, 싱크로트론), 6 물질 속의 전자기학(프레넬, 분산, 크라머스-크로니히, 드루데, 플라스마, 차폐). SI |
| 1~10, 14장 | K. K. Likharev, *Essential Graduate Physics*, Part EM: Classical Electrodynamics | 스토니브룩 대학 공개 저장소(commons.library.stonybrook.edu/egp)에 PDF 공개(CC BY-NC-SA). 장 제목을 확인: 1 전하의 상호작용, 2 전하와 도체, 3 유전체의 편극, 4 직류, 5 자기, 6 시간에 기대는 전자기 현상, 7 전자기파의 전파, 8 복사·산란·간섭·회절, 9 특수상대론, 10 상대론적 전하의 복사. 단위는 확인하지 못함 |
| 문제의 발상 | K. T. McDonald, *Ph501 Electrodynamics* 강의록과 예제 모음 | kirkmcd.princeton.edu/examples/ph501/ 에 강의록 PDF 26개(ph501lecture1~26.pdf)와 문제지 공개. 파일 목록만 확인. 내용과 단위는 열어 보지 못함 |
| 1, 12장 | J. D. Jackson, L. B. Okun, *Historical roots of gauge invariance*, Rev. Mod. Phys. 73 (2001) 663 | arXiv:hep-ph/0012061 (v5). 초록 확인: 게이지 조건의 역사, 로렌츠(L. Lorenz) 조건이 로런츠(H. A. Lorentz)의 것으로 잘못 알려진 경위 |
| 1, 9장 | J. D. Jackson, *From Lorenz to Coulomb and other explicit gauge transformations*, Am. J. Phys. 70 (2002) 917 | arXiv:physics/0204034 (v2). 초록 확인: 퍼텐셜은 게이지마다 다르게 퍼지지만 장은 늘 인과적. 쿨롱 게이지의 순간적인 스칼라 퍼텐셜 |
| 13장 | D. N. Blaschke, F. Gieres, M. Reboud, M. Schweda, *The energy-momentum tensor(s) in classical gauge theories*, Nucl. Phys. B 912 (2016) 192 | arXiv:1605.01121 (v2). 초록 확인: 정준 텐서의 개선과 게이지 불변인 대칭 텐서, 아인슈타인-힐베르트 텐서와의 관계 |
| 15장 | E. Poisson, *An introduction to the Lorentz-Dirac equation* | arXiv:gr-qc/9912045 (v1). 초록 확인: 두 가지 유도(란다우-리프시츠 식의 절반 지연 − 절반 선행, 디랙 식의 에너지-운동량 보존)와 점전하 운동 방정식으로서의 어려움 |
| 15장 | S. E. Gralla, A. I. Harte, R. M. Wald, *A rigorous derivation of electromagnetic self-force*, Phys. Rev. D 80 (2009) 024031 | arXiv:0905.2391 (v2). 초록 확인: 크기·전하·질량을 함께 0으로 보내는 극한에서의 자체 힘, 차수를 낮춘 방정식의 정당화 |
| 15장 | E. Poisson, A. Pound, I. Vega, *The motion of point particles in curved spacetime*, Living Rev. Relativ. 14 (2011) 7 | arXiv:1102.0529 (v3). 초록 확인. `callout deep`의 출처(굽은 시공간의 자체 힘) |
| 15장 | H. Spohn, *Dynamics of charged particles and their radiation field* | arXiv:math-ph/9908024 (v1). 초록만 확인(단열 극한) |
| 15장 | 본문이 값이나 식의 출처로 쓴 논문 | 검토자가 초록이나 원문으로 확인(2026-12-26): Nielsen 외(CERN NA63) arXiv:2008.10411 (v1), Poder 외 arXiv:1709.01861 (v4), Hanneke 외 arXiv:1009.4831 (v1), Silagadze arXiv:2309.03205 (v2) 2절, Neubert arXiv:1901.06573 (v2) 식 (1.25), Dunne arXiv:hep-th/0406216 (v1) 식 (1.10), Weisskopf Phys. Rev. 56, 72 (1939)의 초록 |
| 15장 | R. P. Feynman, R. B. Leighton, M. Sands, *The Feynman Lectures on Physics*, vol. II, 28장 「Electromagnetic Mass」 | feynmanlectures.caltech.edu/II_28.html 에 공개. 검색 결과로 절 제목 둘(28-1 점전하의 장 에너지, 28-3 전자기 질량)만 확인. 본문은 자동 접근이 막혀 열지 못함 |
| 2장 | J. Helsing, K.-M. Perfekt, *On the polarizability and capacitance of the cube* | arXiv:1203.5997 (v3). 초록 확인. 정육면체의 전기 용량 값 \(0.660\,678\,15 \times 4\pi\varepsilon_0a\)는 이 글을 인용한 arXiv:2505.13148 (v4)의 본문으로 확인 |
| 숫자 | P. J. Mohr, D. B. Newell, B. N. Taylor, E. Tiesinga, *CODATA recommended values of the fundamental physical constants: 2022*, Rev. Mod. Phys. 97 (2025) 025002 | arXiv:2409.03787 (v1). 서지 확인. \(\mu_0\)의 값은 NIST 상수 누리집(physics.nist.gov/cuu/Constants)에서 확인: \(1.256\,637\,061\,27(20)\times10^{-6}\) N/A², 상대 불확도 \(1.6\times10^{-10}\) |
| 수학 | 앞 책 두 권의 GUIDE 1-5절의 무료 원문, NIST DLMF | 이 책은 앞 책의 장을 거쳐 인용 |

- 최근 1년 안의 연구를 다루는 장은 없습니다. CLAUDE.md 4-4절의 집필 보정은 해당하지 않습니다.
- 문헌을 근거로 드는 주장은 본문 안에 (저자, 학술지 권, 쪽 (연도)) 꼴로 출처를 적습니다. arXiv 글은 판(v 번호)을 적습니다.
- 물질 상수(전도도, 굴절률, 유전율, 편극률)와 실험값(광자 질량의 한계, 가속기의 제원)은 기획 때 문헌으로 확인하지 않았습니다. 8절에 "확인 필요"로 적은 값은 집필자가 출처를 확인하고 적습니다.

### 1-6. 이 책이 넘기는 주제

| 넘기는 주제 | 이 책에서 하는 만큼 | 넘기는 곳 |
|---|---|---|
| 회로 이론, 전송선의 공학 | 6장에서 장에서 회로 방정식이 나오는 것까지, 8장에서 TEM 모드와 특성 임피던스까지 | — |
| 물질의 미시 이론(띠, 강자성의 기원, 초전도) | 편극률·자화율을 주어진 값으로 쓰고, 로런츠 진동자와 드루데 모형까지. 강자성은 주어진 \(\mathbf M\), 초전도는 완전 반자성의 경계 조건까지 | — |
| 자기 유체 역학, 플라스마의 운동론 | 7장에서 차가운 플라스마의 유전 함수까지 | — |
| 비선형 광학, 결정 광학(복굴절) | 다루지 않음. 이방성 매질은 `callout deep` | — |
| 열 복사, 흑체, 열 잡음 | 다루지 않음(통계역학이 필요) | `frg` 1장, `qft` 20장 |
| 빛의 양자화, 광자, 자발 방출의 양자론 | 고전 복사와 감쇠까지. 대응은 양자역학 12장에 링크 | `qft` 4·13장 |
| 물질을 지나는 입자의 에너지 손실, 제동 복사의 상세, 전이 복사 | 14장에서 낮은 진동수 극한과 체렌코프 복사까지 | — |
| 인과 구조, 텐서 해석의 일반론, 완전 유체의 에너지-운동량 텐서 | 11장에서 운동학과 동역학, 13장에서 전자기장과 점입자의 \(T^{\mu\nu}\)까지 | `relativity` 1·2장 |
| 굽은 시공간의 맥스웰 방정식, 계량에 대한 변분으로 얻는 \(T_{\mu\nu}\) | 12장 7절의 형식 표현과 13장 5절의 진술까지 | `relativity` 7장 |
| 장의 고전역학의 일반론(임의의 장, 내부 대칭), 정준 양자화 | 13장에서 전자기장과 병진 대칭의 뇌터 정리까지 | `qft` 1·4장 |
| 양자 전기역학의 질량·전하 재규격화, 흐르는 \(\alpha\) | 15장에서 고전 질량 재규격화와 양자 결과의 진술까지, 16장에서 \(\alpha\)와 결합 상수의 차원까지 | `qft` 9~11·13·14장 |
| 재규격화군과 고정점 | 15장 5절의 "자르기에 따라 달라지는 매개변수"와 16장 6절의 차원 세기까지 | `frg` 6장, `asymptotic-safety` 5장 |

## 2. 목차

목차의 기준은 [`data/books.js`](../../data/books.js)의 `em-grad` 항목입니다. 5부 16장입니다.

| 부 | 장 | 이 부가 하는 일 |
|---|---|---|
| 1부 정전기와 경계값 문제 | 01 맥스웰 방정식 다시 세우기 · 02 정전기의 경계값 문제 · 03 직교 함수 전개 · 04 다중극과 유전체 | 학부 전자기학 책이 없으므로 1장이 그 역할을 압축해서 맡는다. 이어서 그린 함수, 영상법, 고유함수 전개, 다중극이라는 도구를 정전기에서 익힌다 |
| 2부 정자기와 준정적 장 | 05 정자기 · 06 유도와 준정적 장 | 벡터 퍼텐셜과 자기 쌍극자, 자성체, 그리고 느리게 변하는 장(유도, 에너지, 표피 효과) |
| 3부 전자기파 | 07 평면파와 매질 · 08 도파관과 공진기 | 매질의 응답 \(\varepsilon(\omega)\)와 인과율, 경계가 파동을 가두는 법 |
| 4부 복사 | 09 국소 원천의 복사 · 10 산란과 회절 | 지연 퍼텐셜에서 다중극 복사로, 복사를 되쏘는 물체의 산란으로 |
| 5부 상대론적 전기역학 | 11 특수상대론 · 12 공변 전기역학 · 13 작용 원리와 에너지-운동량 텐서 · 14 움직이는 전하의 복사 · 15 복사 반작용과 고전론의 한계 · 16 자연 단위로 넘어가기 | `relativity`와 `qft`로 가는 다리. 전자기장을 장론의 말로 다시 쓰고, 점전하에서 고전론이 깨지는 자리를 계산하고, 단위를 바꾼다 |

가목차(2026-11-18)에서 **장 번호, 장 제목, 부의 구성은 바꾸지 않았습니다.** 앞 책의 본문과 콜아웃이 "『전자기학 (대학원)』 9장", "12장", "13장", "16장"처럼 번호로 가리키고, 뒤 책의 `plan.prereq`도 "em-grad (5부)"로 가리키기 때문입니다. 범위는 다음과 같이 다듬었습니다.

- **1장의 범위를 정했습니다.** 순서는 전하와 로런츠 힘 → 쿨롱 → 비오-사바르와 앙페르 → 패러데이 → 변위 전류와 맥스웰 방정식 → 퍼텐셜과 게이지 → 에너지와 운동량 → 단위입니다. 실험 사실로 받는 것, 유도하는 것, 공준으로 삼는 것을 8절의 1장 항목에 나누어 적었습니다. 1장은 대칭이 높은 배치(무한 직선, 평면, 구, 솔레노이드, 평행판)만 예로 쓰고, 경계값 문제와 다중극과 매질은 2~6장에 남깁니다.
- **더한 것**: 수치 풀이의 절(2장 7절: 완화법과 모멘트법), 쐐기와 모서리의 특이성(3장 2절), 도체 원판(3장 7절), 접촉 항과 쌍극자 사이의 에너지(4장 2·3절), 영구 자석과 자기 차폐(5장 6·7절), 준정적 근사의 조건(6장 4절), 전반사와 감쇠파(7장 4절), 미 급수(10장 4절), 많은 산란체와 하늘의 색(10장 5절), 토머스 세차(11장 7절), 등속 운동하는 전하의 장(12장 5절), 형식 표현의 SI 사전(12장 7절), 장의 각운동량과 \(\tfrac43\) 문제(13장 6·7절), 진동수 분포와 낮은 진동수 극한(14장 6절), 자르기 척도와 질량 재규격화(15장 5절), 결합 상수의 차원(16장 6절).
- **줄인 것**: 유전체의 미시 이론과 거시 평균은 진술과 증명의 생각까지(4장 4절). 벡터 구면 조화 함수로 쓴 다중극 복사의 일반론은 진술까지(9장 5절). 광섬유는 평판 도파로와 단일 모드 조건까지(8장 7절).
- **꿰는 예를 둘 정했습니다**(8절 머리의 표). **A. 껍질 전자**: 전하 \(e\)가 반지름 \(a\)의 구 껍질에 퍼진 모형입니다. 1장(장 에너지), 12장(움직이는 전하의 장), 13장(장의 에너지와 운동량, \(\tfrac43\)), 15장(전자기 질량과 맨 질량), 16장(자연 단위의 길이 사다리)이 같은 숫자를 씁니다. **B. 편극률 하나로 요약되는 작은 물체**: 균일한 장 속의 구(2·3·4·5·6장)와 탄성력으로 묶인 전자(7·9·10·15장)입니다. 유도된 쌍극자 \(\mathbf p = \alpha_{\mathrm e}\mathbf E\)가 정전기에서 산란과 복사 감쇠까지 이어집니다.
- **11장과 『상대성이론』 1·2장의 몫을 나누었습니다**(6-3절). 11장은 전자기학이 요구하는 만큼의 특수상대론을 물리와 계산으로 세우고, 지수의 위·아래에 대한 직관 수업과 인과 구조는 『상대성이론』에 남깁니다.
- **13장과 『양자장론』 1장의 몫을 나누었습니다**(6-3절). 13장은 전자기장과 점전하라는 구체적인 계에서 작용, 게이지 불변성, 병진의 뇌터 정리를 끝까지 계산하고, 임의의 장과 내부 대칭의 일반론은 『양자장론』 1장에 남깁니다.

목차를 다룰 때는 다음을 지킵니다.

- 아직 쓰지 않은 장(`status: "slot"`)의 `desc`에는 그 장의 절 목록이 ` · `로 구분되어 있습니다. 장 파일의 절 제목(`<h2>`)은 이 목록을 그대로 옮깁니다. 8절의 절 목록과 같습니다.
- 장을 다 쓰면 메인 세션이 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올립니다. `"done"`은 사용자만 바꿉니다.
- 쓰는 도중 절을 나누거나 합칠 수 있습니다. 그때는 보고서에 제안으로 적고, 메인 세션이 이 문서의 8절과 `books.js`를 함께 고칩니다.

## 3. 장 한 편의 구성

| 부분 | 내용 | 분량 기준 |
|---|---|---|
| 머리 | 리드 문단(3문장), 학습 목표, 선수 지식(앞 책의 장과 이 책의 장을 링크로) | 학습 목표 3~5개 |
| 절 n.1 … n.k | 동기 → 정의 → 정리와 유도 → 예제 → 손 계산 → 코드 → (그림, 콜아웃) | 장당 절 7~8개 |
| 핵심 정리 | 장 전체의 요점. 다른 장과 다른 책이 가장 많이 가져다 쓸 식을 포함 | 5~8개 |
| 확인 퀴즈 | 개념 확인용 객관식 문항과 해설. 해설에 흔한 실수를 적음 | 4~6문항 |
| 연습문제 | 난이도 ★1~3, 풀이는 접어 둠 | 8~12문제 |

- **분량**: 장 하나의 HTML이 그림과 코드를 포함해 **130~150KB**이고 **상한은 170KB**입니다. 한국어는 UTF-8에서 글자당 3바이트라 KB가 커 보입니다.
  - 기준: 정의·정리·예제 상자 15~30개, 손 계산 상자 1~3개, 코드 상자 1~3개, 번호 식 30~70개, 그림 3~6개.
  - **절 하나가 25KB를 넘지 않게** 합니다(그림과 코드를 포함해 잽니다. 보통 12~18KB). 넘을 것 같으면 처음부터 절을 나누는 안을 보고서에 적습니다. 예제 상자가 없는 절도 만들지 않습니다. 연습문제는 약 20KB입니다.
- **동기 문단은 절마다 하나이고 5~6문장입니다. "어디에서 이것이 필요해지는가"로 시작합니다.** 순서는 실험 사실이나 앞 절에서 막힌 곳 → 기대와 어긋나는 점 → 이 절이 답할 질문입니다. 식은 되도록 넣지 않고, 장치와 기호는 둘째 문단에서 정합니다. 셋 중 하나로 시작합니다.
  - 실험이나 장치: "구리 도선에 60 Hz의 전류를 흘리면 전류가 단면에 고르게 흐르지만, 1 GHz에서는 표면의 몇 μm에만 흐른다."
  - 앞 도구의 한계: "영상법은 경계가 평면이나 구일 때만 통한다."
  - 뒤 책의 계산: "『양자장론』의 전자 질량 보정은 발산한다. 같은 발산이 고전론에서는 어떤 모습인지 끝까지 계산해 본다."
- 실험으로 시작하면 첫 문장은 관측된 사실 하나이고 출처를 바로 뒤 괄호에 적습니다. 이상화한 실험은 "이상적인 장치로 얻는 결과"라고 밝힙니다.
- **유도는 중간 단계를 건너뛰지 않습니다.** "쉽게 보일 수 있다", "간단한 계산으로"로 넘기지 않습니다. 부호와 인수(\(4\pi\), \(\varepsilon_0\), \(\mu_0\), \(c\), \(\tfrac12\))가 어디서 오는지 적습니다.
- 장의 중심 유도는 본문에 펼쳐 쓰고, 곁가지 증명만 `details.proof`로 접습니다.
  - 펼친다: 장의 목표 정리와, 유도 단계가 뒤에서 다시 쓰이는 것. 상자 밖에 `<p><b>증명.</b> …</p>` 또는 `<p><b>유도.</b> …</p>`로 쓰고 단계에 (1)(2)(3)을 붙이며, 증명은 `∎`로 맺습니다. 가정을 쓰는 단계에 "이제 원천이 유한한 영역에 있다는 가정을 쓴다"처럼 표시합니다.
  - 접는다: 결론만 다시 쓰이는 확인. `details.proof` 안에서는 `∎`를 쓰지 않습니다(CSS가 붙입니다).
  - **뒤에서 참조하는 번호 식은 접은 `details` 안이나 콜아웃 안에 두지 않습니다.**
- 정의나 정리 바로 뒤에 구체적인 대상(점전하, 평행판, 구, 솔레노이드, 평면파, 진동하는 쌍극자)을 붙입니다. 첫 예가 다음 정리 뒤에 있으면 순서를 바꿉니다.
- 뒤 절에서 정의할 말을 앞에서 써야 하면 "(n.k절)"을 붙이거나 그 자리에서 짧게 풀어 씁니다. 장 전체에서 쓰는 말은 처음 쓰는 자리에 정의 문단이 있어야 합니다.
- **연습문제의 구성**: 8~12문제 가운데
  - 손으로 끝까지 계산하는 문제 3개 이상
  - `[코드]`로 시작하는 문제 1~2개. 본문의 코드 상자를 고치거나 넓히는 문제입니다. 풀이에는 고친 코드와 출력을 `pre`로 넣습니다. 본문 코드 상자에 덧붙이는 꼴이면 "코드 n.k 끝에 덧붙인다"를 풀이에 적습니다.
  - 뒤 책이나 뒤 장으로 이어지는 문제 1개 이상. 문제 끝에 "(→ 『양자장론』 14장)"처럼 적습니다.
  - 풀이도 답만 쓰지 않고 중요한 중간 단계를 씁니다.
- **링크**
  - 이 책의 다른 장: 그 장이 이미 쓰였으면 `<a href="ch04.html#eq-dielectric-sphere-field">4장 식 (4.31)</a>`처럼 렌더링된 번호를 확인해 씁니다. 아직 쓰이지 않은 장이면 번호 없이 `<a href="ch15.html#eq-bare-mass-cutoff">15장의 맨 질량 식</a>`처럼 8절의 계획 `id`로 씁니다.
  - 앞 책: 0절의 꼴로, 번호 없이 이름으로 씁니다. 선수 지식 줄에서 "'학부'는 『수리물리학』", "『수리물리학 (대학원)』(줄여서 '대학원 수리')"라고 한 번 풀고, 그 뒤로는 "학부 20장의 그린 표현 정리"처럼 **책, 장, 대상 이름까지 모두** 링크 글로 씁니다.
  - 양자역학: `<a href="../../qm-grad/chapters/ch12.html#eq-spontaneous-emission-rate">『양자역학 (대학원)』 12장의 자발 방출률</a>`. 전제가 아니므로 링크한 식의 내용을 그 자리에 한 줄로 적습니다.
- **핵심 정리 뒤에 "다음에 쓰이는 곳"을 둡니다.** `callout deep`에 `data-later="책-id"`를 달고, 이 장의 무엇을 그 책의 몇 장이 쓰는지 2~4문장으로 적습니다. 책마다 하나, 장당 최대 3개입니다. 대상은 6-3절 표입니다. 예고하는 물리 주장(부호, 어느 항이 주된 몫인지)도 본문처럼 확인하고 씁니다.

## 4. 부품과 번호

번호는 `assets/js/book.js`의 `textbook()`이 자동으로 붙입니다. 손으로 번호를 쓰지 않습니다. 부품 목록은 [`templates/textbook.html`](../../templates/textbook.html) 머리의 주석에 있습니다. 형식의 본보기는 이 책의 1장이 쓰이기 전까지 [`books/qm-grad/chapters/ch01.html`](../qm-grad/chapters/ch01.html)입니다(필요한 부분만 찾아 읽습니다). **엔진(`assets/`)은 이번에 바꾸지 않습니다.** 지금 있는 부품만 씁니다.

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

- **공준 상자는 이 책 전체에서 셋입니다.** 고전 전기역학의 내용은 "장이 전하에 주는 힘", "전하가 장을 만드는 법", "관성계를 바꾸어도 이 둘의 꼴이 같다"의 셋이고, 나머지는 모두 여기서 유도하거나 물질의 모형으로 더합니다. 번호가 책 전체에서 이어지므로 아래 표의 장과 순서를 지킵니다. 엔진은 장마다 1부터 세므로 11장의 공준 상자에는 `data-n="3"`을 답니다(`<div class="box post" id="post-relativity" data-n="3">`). 다른 장은 공준을 새로 만들지 않습니다. 다른 장에서 가리킬 때는 `<a href="ch01.html#post-maxwell-equations">공준 2</a>`처럼 씁니다. 링크 없는 맨 숫자("공준 2에서")는 쓰지 않습니다.

| 번호 | `id` | 내용 | 장·절 |
|---|---|---|---|
| 공준 1 | `post-lorentz-force` | 전하 \(q\), 속도 \(\mathbf v\)인 입자가 받는 힘은 \(\mathbf F = q(\mathbf E + \mathbf v\times\mathbf B)\). 장 \(\mathbf E\), \(\mathbf B\)의 조작적 정의이기도 함 | 1장 1절 |
| 공준 2 | `post-maxwell-equations` | 진공의 맥스웰 방정식 넷(원천은 모든 전하와 전류 \(\rho\), \(\mathbf J\)) | 1장 5절 |
| 공준 3 | `post-relativity` | 상대성 원리: 공준 1과 2를 포함한 물리 법칙은 모든 관성계에서 같은 꼴 | 11장 1절 |

- **실험 법칙(쿨롱, 비오-사바르, 패러데이)과 전하 보존, 광속의 불변은 공준이 아닙니다.** 1장 2~4절에서는 "실험 사실로 받아들인다"는 꼬리표를 붙인 번호 식으로 적어 공준 2로 가는 길잡이로 쓰고, 공준 2를 세운 뒤에는 거기서 유도되는 `box thm`으로 다시 적습니다(8절의 1장 항목). 광속의 불변은 공준 2와 3에서 나오는 정리입니다(11장).
- **공준 상자의 꼴**: 제목은 짧은 이름입니다. 안에는 진술 1~2문장과 번호 식 하나만 넣습니다. 상자 앞에는 실험이 이것을 요구하는 까닭을, 뒤에는 `<b>공준이 말하는 것.</b>`과 `<b>공준이 말하지 않는 것.</b>` 두 문단을 이 순서로 둡니다(예: 공준 2는 물질 속의 \(\mathbf D\), \(\mathbf H\)를 말하지 않고, 점전하 자신의 장이 그 전하에 주는 힘도 말하지 않는다 → 15장).
- 머신러닝 콜아웃(`callout ml`)은 쓰지 않습니다. 장 파일에 `<style>`을 두지 않습니다.

### 4-2. 손 계산 상자와 코드 상자

**손 계산 상자**

```html
<div class="box calc" id="calc-image-sphere-induced-charge"><div class="box-h">접지된 구 앞의 점전하: 영상 전하, 유도 전하, 힘</div>
  <p>무엇을 계산하는지 한 문단. 어느 정의·정리를 쓰는지 참조로 가리킨다.</p>
  <p><b>계산.</b> (1) <i>소제목.</i> … (2) <i>소제목.</i> … 단계를 건너뛰지 않고 끝까지.</p>
  <p class="calc-result"><b>결과.</b> 코드 상자가 맞춰 볼 값을 모두 한 문단에. 숫자, 표, 닫힌 식.</p>
  <p><b>확인.</b> 극한·대칭·차원 같은 독립된 점검 하나.</p>
</div>
```

- 제목은 "대상: 항목들" 꼴입니다. 엔진이 "손 계산 2.1"을 앞에 붙입니다.
- **가장 작은 경우**를 고릅니다. 독자가 종이에 따라 쓸 수 있는 크기(한 화면 반 이내)이고, 깔끔하게 떨어지는 값을 고릅니다(\(d = 2a\), \(\beta = \tfrac35\), \(\varepsilon_r = \tfrac94\)).
- `p.calc-result`는 상자마다 하나입니다. 코드 상자의 `assert`가 확인하는 값이 여기에 모두 있어야 합니다.
- 예제(`box ex`)와의 차이: 손 계산은 **코드로 다시 계산할 값을 손으로 먼저 얻는 것**입니다. 코드 상자와 짝이 없는 계산은 예제로 씁니다.

**코드 상자**

```html
<div class="box code" id="code-image-sphere-check" data-run="python" data-packages="numpy" data-check="calc-image-sphere-induced-charge">
  <div class="box-h">구 표면의 유도 전하를 적분해 영상 전하와 힘을 확인</div>
  <p>이 코드가 하는 일 한 문단. 손 계산의 어느 값을 다시 얻는지, 그 다음 무엇으로 넓히는지.</p>
  <pre><code class="language-python">import numpy as np

# 1) 손 계산 2.1
...
assert abs(Q_ind + 0.5) &lt; 1e-10

# 2) 넓히기: 절연된 구, 두 구
...
# 검산: 표면 압력을 적분한 힘
...</code></pre>
  <pre class="code-out"><code>-0.500000 0.222222
…</code></pre>
  <p class="code-note">출력의 줄마다 뜻과 손 계산과의 대응.</p>
</div>
```

| 속성 | 값 | 뜻 |
|---|---|---|
| `data-run` | `"python"` | 브라우저 실행기에서 돌릴 수 있는 코드. 실행 버튼이 붙고, 결과를 `pre.code-out`과 글자 그대로 비교함(끝의 빈 줄은 무시). `pre.code-out`에는 표준 출력만 적음 |
| `data-run` | `"local"` | 브라우저에서 돌리기에는 무거운 코드(로컬에서 3초를 넘음). `.py` 받기 버튼이 붙음. 장당 하나까지 |
| `data-packages` | `"numpy scipy"` 처럼 띄어 쓴 목록 | 코드가 `import`하는 패키지. 표준 라이브러리만 쓰면 속성을 뺌. 쓸 수 있는 것은 `numpy` `scipy` `sympy` `mpmath` 넷뿐. `scipy`는 받는 양이 가장 크므로(약 14MB) NumPy로 충분하면 쓰지 않음. 특수 함수(베셀, 타원 적분, 프레넬 적분)의 값이 필요한 장은 씀 |
| `data-check` | `"calc-…"` | 이 코드가 다시 계산하는 손 계산 상자의 `id`. 손 계산 대신 본문의 식을 확인하면 그 식의 `id`(`eq-…`). 여럿이면 띄어 쓴 목록 |

**코드 규칙**

1. **상자 하나가 혼자 돕니다.** 필요한 `import`와 함수 정의를 그 상자 안에 모두 둡니다. 앞 상자의 함수가 필요하면 다시 적습니다.
2. **첫 부분은 손 계산을 다시 합니다.** `data-check`가 가리키는 값을 계산하고 `assert`로 확인합니다. 집합·목록까지 `assert`합니다(`print`만으로 끝내지 않음). 부동소수점 비교는 허용 오차를 씁니다.
3. **그 다음에 넓힙니다.** 더 고운 격자, 더 높은 다중극, 대칭이 없는 모양, 더 큰 \(\beta\)처럼 손으로는 못 하는 크기로 갑니다. 구획은 `# 1) 손 계산 n.k` → `# 2) …` → `# 3) 넓히기` → `# 검산: …`입니다.
4. **처음부터 짭니다.** 계산의 핵심을 라이브러리 함수 하나에 맡기지 않습니다.
   - 써도 되는 것: 선형대수 기본기(`numpy.linalg.solve`, `eigh`, `eigvalsh`), 기호 미적분(`sympy.diff`, `integrate`, `simplify`), 수치 적분과 상미분방정식(`scipy.integrate.quad`, `solve_ivp`, `mpmath.quad`), 근 찾기(`scipy.optimize.brentq`, `numpy.roots`), 특수 함수의 값(`scipy.special.jv`, `kv`, `spherical_jn`, `ellipk`, `fresnel`, `sph_harm_y`, `numpy.polynomial.legendre.leggauss`).
   - 직접 짜야 하는 것: 그 장의 주제 자체. 예: 완화법의 갱신과 모멘트법의 행렬(2장), 르장드르 계수의 사영(3장), 다중극 모멘트(4장), 비오-사바르 구적(5장), 프레넬 계수와 층의 전달 행렬(7장), 단면의 유한 차분 행렬(8장), 미 계수(10장), 부스트 행렬과 \(F^{\mu\nu}\)의 변환(11·12장), \(T^{\mu\nu}\)(13장), 지연 시각 풀이(14장).
   - 라이브러리의 완성품(`sympy.vector`, `sympy.physics`, `scipy.constants`의 조합 상수)은 **검산에만** 쓰고, 주석을 "검산: …"으로 시작합니다. 물리 상수는 5-2절의 값을 코드에 숫자로 적습니다(브라우저와 로컬의 `scipy.constants` 판이 다를 수 있습니다).
5. **출력은 정해져 있어야 합니다.** 난수를 쓰면 씨앗을 고정합니다(`np.random.default_rng(0)`). 실수는 `print(f"{x:.6f}")`처럼 자릿수를 정해 찍습니다. 출력은 20줄 이내입니다. **마지막 자리가 반올림 경계에 걸리지 않게** 자릿수를 정합니다(자릿수를 늘려 찍어 확인). 반복 횟수처럼 구현과 판에 따라 달라질 수 있는 수는 찍지 않습니다.
6. **길이는 60줄 이내(빈 줄은 세지 않음), 한 줄은 72자 이내**입니다. 더 길어지면 상자를 둘로 나누거나 넓히는 부분을 연습문제로 보냅니다.
7. 그림을 그리지 않습니다(`matplotlib` 금지). 파일과 네트워크를 쓰지 않습니다. `input()`을 쓰지 않습니다.
8. `data-run="python"`인 코드는 로컬에서 **3초 이내**에 끝나야 합니다. 브라우저에서는 몇 배 느립니다. 안전한 크기는 다음과 같습니다(기획 때 이 컴퓨터에서 잰 것): 꽉 찬 연립방정식과 고유값 문제는 600×600 이하(모멘트법 조각 576개, 단면 격자 36×15), 벡터화한 완화법은 65×65 격자에서 수백 번 반복, 3차원 격자 합은 61³ 점, 구적은 점 2000개 안쪽의 이중 합. 파이썬 `for` 문으로 도는 이중 반복은 10⁴번을 넘기지 않습니다.
9. 주석과 문서 문자열은 한국어로 씁니다. 변수 이름은 본문의 기호를 따르되 본문의 다른 기호와 겹치지 않게 합니다(`eps0`, `mu0`, `er`, `sig_c`). 변수 `j`가 있는 함수에서 허수 리터럴 `2j`를 쓰지 않고 `2 * 1j`로 씁니다.
10. **단위를 주석으로 밝힙니다.** SI 값을 넣는 코드는 변수마다 단위를, 무차원으로 줄인 코드는 무엇으로 나누었는지(\(a\), \(4\pi\varepsilon_0a\), \(\mu_0I/a\))를 첫 주석에 적습니다.
11. **실제로 돌려 본 코드만 넣습니다.** 상자에 넣는 그대로 파일로 저장해 `python3`로 돌리고, 기대 출력은 나온 것을 그대로 붙입니다. `code-note`에 적는 개수는 코드가 찍거나 `len`으로 센 값만 씁니다. 본문이나 풀이에서 코드의 동작("수렴하지 않는다")을 말하면 그 경우도 돌려 봅니다.
12. `pre` 안의 `<`, `>`, `&`는 `&lt;`, `&gt;`, `&amp;`로 씁니다.
13. 넓힌 결과에 닫힌 식이나 정확한 값이 있으면 코드 안에서 `# 검산:` `assert`로 견줍니다. 설명문의 말로 대신하지 않습니다. 격자나 조각을 줄여 가며 얻은 값은 한 단계 더 고운 것으로 한 번 더 구해, 적은 자릿수까지 서는지 봅니다.

**몇 개를 두나**

- 모든 장에 손 계산 상자와 코드 상자가 **한 쌍 이상** 있습니다. 코드 상자는 장당 최대 3개이고, 코드 상자의 수는 손 계산 상자의 수를 넘지 않습니다.
- 모든 코드 상자에는 `data-check`가 있습니다.
- 손 계산 상자는 그것이 쓰는 이론 바로 뒤에, 코드 상자는 짝인 손 계산 상자 바로 뒤에(같은 절 안에) 둡니다. 다른 절에 놓일 수밖에 없으면 코드 설명 첫 문장에 손 계산 참조를 넣습니다.
- 장별 계획은 8절에 있습니다. `id`는 그대로 씁니다. 8절의 **기대 값**은 기획 때 실제로 계산한 것입니다(9절). 집필자의 값과 다르면 고치지 말고 보고서에 적습니다.

### 4-3. 상자와 콜아웃의 쓰임

- `box def`: 새 대상이나 새 용어의 정의, 물질의 모형(가정을 적음). 정의에 바로 붙는 동치 조건은 정의 상자 안에 두고 증명을 접어도 됩니다.
- `box thm`: 정리, 보조정리, 이름이 있는 법칙과 공식. 제목에 "톰슨 정리", "포인팅 정리"처럼 이름을 적습니다. **정리 상자는 혼자 읽히게 씁니다.** 가정은 진술에 모두 넣고(증명 안에서 처음 나오는 가정이 없게), 상자 밖에서 정의한 기호는 식 참조로 가리킵니다.
- `box ex`: 예제. **상자 제목에는 다루는 대상만 씁니다.**
- `box math`: 이 장의 주제 밖에 있는 것을 짧게 다시 적을 때 씁니다. 이 책에서는 (1) 앞 책의 정리를 한두 줄로 다시 적고 링크할 때, (2) 서재에 책이 없는 고전역학의 식을 적을 때 씁니다. 장당 1~3개이고, 조건을 포함한 진술 2~5문장, 식은 하나까지, 앞 책 링크, 끝에 이 책에서 쓰는 뜻이나 표기 차이(예: \(V \to \phi\), \(\phi \to \varphi\), SI로 바꿈)를 적습니다. 증명은 쓰지 않습니다. 한 문장으로 끝나는 인용은 상자 없이 본문에서 링크합니다.
- `callout tip`: 직관이나 기억하는 법.
- `callout warn`: 흔한 실수와 **교재마다 다른 관례**. 5절 표의 "다른 교재와 다른 점"에 적힌 기호를 처음 쓰는 장은 이것으로 차이를 밝힙니다.
- `callout deep`: 범위 밖 주제, 엄밀성을 줄인 곳, 뒤 책으로 넘기는 주제. 넘기는 주제에는 `data-later="책-id"`를 답니다. 범위 밖의 긴 논의는 장 끝의 `callout deep` 하나에 모읍니다.
- **콜아웃에는 `id`를 달지 않고, 번호 식도 넣지 않습니다.** 링크가 필요한 내용이면 상자(`box`)로 씁니다.
- 상자 제목에는 영어를 넣지 않습니다. 영어는 용어가 본문에 처음 나오는 자리에서 병기합니다.

### 4-4. `id`와 참조

- **`id` 규칙**: 내용을 따서 영어 소문자와 하이픈으로 짓습니다. 접두어는 `def-`, `thm-`, `ex-`, `math-`, `post-`, `calc-`, `code-`, `eq-`, `prob-`입니다.
  - 8절에 장마다 **미리 정한 `id`**가 있습니다. 다른 장과 다른 책이 링크를 걸 약속이므로 **이름을 바꾸지 않고 모두 만듭니다.** 다른 종류(예: 정리 대신 식)가 더 맞으면 보고서에 적습니다.
  - 8절에 없는 `id`는 자유롭게 더합니다. 다만 **책 전체에서 겹치지 않게** 장의 주제를 넣어 짓습니다. **앞 책에 이미 있는 이름과 같은 이름은 짓지 않습니다.** 전자기 예제가 많은 학부 4·5·6·12·17·20·22장, 대학원 수리 7·9장, 양자역학 9장에 겹치기 쉬운 이름이 있습니다(`eq-lorentz-force`, `eq-continuity`, `eq-ampere-maxwell`, `eq-retarded-potential`, `eq-maxwell-forms`, `eq-gauge-transformation`, `eq-cyclotron-frequency`, `eq-dipole-potential` 등). 8절의 계획 `id`는 기획 때 앞 책 세 권의 `id` 전체와 견주어 겹치지 않게 지었습니다.
- 식의 참조는 번호 `(3.5)`만 채워지므로 **앞에 "식"을 씁니다.** "정의 (2.30)", "가우스 법칙 (1.12)"처럼 쓰면 번호가 정의나 정리 번호로 읽힙니다. "가우스 법칙의 식 (1.12)" 또는 상자 참조로 씁니다.
- 상자와 문제의 참조는 종류 이름까지 채워지므로(`정리 3.1`, `손 계산 3.2`, `공준 2`) **앞에 종류 이름을 쓰지 않습니다.** 쓰면 "정리 정리 3.1"이 됩니다.
- 참조 뒤의 조사는 채워질 번호의 끝소리에 맞춥니다(`(3.5)를`, `(3.11)을`). 장을 다 쓴 뒤 다시 확인합니다.
- `.formula` 하나에는 `\[ … \]` 블록 하나만 넣습니다. 여러 줄 식은 `aligned`로 한 블록에 넣습니다. `aligned` 안에서도 식 둘을 `&`로 나란히 놓지 않습니다.
- 손 계산·코드·예제·정리 번호는 손으로 쓰지 않고 `a.ref`로 겁니다. 예외는 그림 번호와 코드 주석 안의 번호입니다.

### 4-5. 그림

- 그림 속 SVG는 테마 클래스(`t`, `t-dim`, `s-line`, `s-acc`, `s-acc2`, `f-surface`, `f-acc-soft` 등)를 써서 다크 모드에서도 보이게 합니다. **SVG `id`**는 `f{장}{그림}-이름` 꼴입니다(예: `f0203-arrow`).
- 크기: 그래프 한 장은 `viewBox` 너비 약 480, 두 장 나란히는 `div.fig-row` 안에 380×(215~290) 두 개, 작은 그림은 `div.fig-narrow` 안에 약 420×310입니다. 선 굵기는 `style="stroke-width:3"`으로 씁니다.
- **곡선은 실제 식으로 계산해 그립니다.** 장선과 등전위선, 유도 전하 밀도, 반사율 곡선, 분산 곡선, 복사 무늬, 회절 무늬, 싱크로트론 스펙트럼을 눈대중으로 그리지 않습니다. 좌표는 스크립트로 계산해 0.1px 단위로 넣고, 곡선은 `<clipPath>`로 자릅니다. **장선은 장의 방향을 적분한 곡선**(또는 플럭스 함수의 등고선)으로 그리고, 선의 밀도가 장의 세기와 맞지 않으면 캡션에 "선의 밀도는 세기를 나타내지 않는다"고 적습니다.
- SVG 글자의 위·아래 첨자는 `tspan`으로 쓰고, 유니코드 첨자 글자(₁₂₃)와 기본 다국어 평면 밖의 수학 글자(𝒮 등)는 쓰지 않습니다. 프라임(′)은 `font-family:var(--font)`인 `tspan`으로 씁니다. 그림 속 스칼라 퍼텐셜은 글자 `ϕ`(U+03D5), 방위각은 `φ`(U+03C6)로 써서 본문의 \(\phi\), \(\varphi\)와 맞춥니다.
- SVG 글자는 실제 글꼴에서 더 넓어지므로 오른쪽 여백을 10px 이상 둡니다. **SVG 안의 선과 글자는 viewBox 밖으로 나가지 않게 합니다.** 나가면 375px에서 페이지 전체가 가로로 넘칩니다.
- 캡션에서 색 이름을 쓰지 않고 그림 안 글자 표시로 가리킵니다(이 분야의 강조색은 주황과 보라입니다). `aria-label`의 수치는 그림 속 글자, 캡션과 맞춥니다.
- **식의 너비**: 휴대폰(375px)에서 상자 안은 약 256px, 상자 속 접은 증명·풀이 안은 약 225px입니다. 식 두 개를 `\qquad`나 `\quad`로 한 줄에 잇지 않습니다. `\quad`는 `aligned`에서 이어지는 줄의 들여쓰기(`&\quad +`)와 글자 꼬리표 뒤에만 씁니다. 긴 등식은 `aligned`로 줄을 나눕니다. 맥스웰 방정식 넷, 장의 변환 식, \(F^{\mu\nu}\)의 4×4 행렬은 상자 안에서 넘치기 쉬우므로 `aligned`의 줄로 나누거나 행렬을 상자 밖 본문에 둡니다. 인라인 수식은 줄바꿈되지 않으므로 긴 숫자 목록을 넣지 않습니다.
- 표는 `div.table-wrap > table`로 감쌉니다.
- 이 책에 자주 나오는 그림: 장선과 등전위선, 영상 전하의 배치, 경계면의 가우스 상자와 앙페르 고리, 좌표와 각(관측점 \(\mathbf r\), 원천점 \(\mathbf r'\), \(\mathbf R\)), 유도 전하·표면 전류의 분포, 반사율과 분산의 곡선, 도파 모드의 단면 무늬, 복사 무늬의 극좌표 그림, 시공간 도표(세계선과 빛원뿔, 지연 시각), 전자기 질량과 맨 질량을 자르기 반지름에 대해 그린 곡선.

## 5. 표기와 용어

이 절의 표기는 **장들 사이의 약속이고, 뒤 책(`relativity`, `qft`)과의 약속**입니다. 다른 표기가 필요하면 쓰기 전에 보고서에 제안합니다.

- 표의 "다른 교재와 다른 점"에 적힌 기호를 처음 쓰는 장은 `callout warn`으로 차이를 밝힙니다.
- **부호와 인수가 걸린 관례는 그 장이 명시적인 작은 예로 확인합니다**(점전하, 균일한 장, 4×4 행렬). 이 절의 식은 기획 때 SymPy로 확인했습니다(9절). 어긋나는 것을 찾으면 고치지 말고 보고서에 적습니다.
- 앞 책에서 이름 붙인 기호를 다른 뜻으로 다시 쓰지 않습니다. 피할 수 없으면 뜻이 바뀌는 자리에서 밝힙니다.

### 5-1. 앞 책에서 이어받는 것

| 대상 | 표기 |
|---|---|
| 벡터, 단위 벡터 | 3차원 벡터는 굵은 글씨 \(\mathbf E\), 단위 벡터는 \(\hat{\mathbf n}\), \(\hat{\mathbf z}\). 성분은 \(E_i\)(\(i, j, k = 1, 2, 3\)), 되풀이된 지수는 합함 |
| 좌표 | 데카르트 \((x, y, z)\), 구면 \((r, \theta, \varphi)\), 원통 \((s, \varphi, z)\). **방위각은 `\varphi`**입니다. 학부 6·12장은 방위각을 \(\phi\)로 썼으므로 학부의 식(\(Y_l^m(\theta, \phi)\) 등)을 옮길 때 글자를 바꿉니다. 원통 반지름은 학부와 같이 \(s\)(\(\rho\)는 전하 밀도) |
| 관측점과 원천점 | 관측점 \(\mathbf r\), 원천점 \(\mathbf r'\), 적분은 \(d^3r'\). \(\mathbf R = \mathbf r - \mathbf r'\), \(R = \lvert\mathbf R\rvert\), \(\hat{\mathbf R} = \mathbf R/R\). \(\nabla\)는 \(\mathbf r\)에, \(\nabla'\)은 \(\mathbf r'\)에 작용. 표면 요소는 \(d\mathbf a = \hat{\mathbf n}\,da\), 선 요소는 \(d\mathbf l\)(학부 5장) |
| 푸리에 변환 | \(\tilde f(\mathbf k) = \int f(\mathbf r)\,e^{-i\mathbf k\cdot\mathbf r}d^3r\), \(f(\mathbf r) = \int\dfrac{d^3k}{(2\pi)^3}\tilde f(\mathbf k)\,e^{i\mathbf k\cdot\mathbf r}\). **\(2\pi\)는 역변환의 측도에.** 시간은 부호가 반대: \(\tilde f(\omega) = \int f(t)\,e^{+i\omega t}dt\), \(f(t) = \int\dfrac{d\omega}{2\pi}\tilde f(\omega)\,e^{-i\omega t}\) |
| 시간 의존성 | \(e^{-i\omega t}\), 평면파 \(e^{i(\mathbf k\cdot\mathbf r - \omega t)}\). 공학 교재의 \(e^{+j\omega t}\)와는 \(i \to -j\) |
| 디랙 델타, 계단 함수 | \(\delta(x)\), \(\delta^3(\mathbf r)\), \(\Theta(x)\) |
| 작은 양 | **\(\epsilon\)(`\epsilon`)은 쓰지 않습니다.** \(\varepsilon\)은 유전율에 내주었으므로(5-4절), 앞 책이 \(\varepsilon \to 0\)으로 쓴 일반적인 작은 양은 이 책에서 \(\eta \to 0^+\)입니다. 점전하 둘레를 도려내는 반지름은 \(a\)(꿰는 예 A). 처방은 \(\omega + i0\)으로 씀 |
| 레비치비타 기호 | \(\varepsilon_{ijk}\), \(\varepsilon_{\mu\nu\rho\sigma}\). **언제나 지수가 붙어 있고**, 지수 없는 \(\varepsilon\)은 유전율. \(\varepsilon_{123} = +1\), \(\varepsilon_{0123} = +1\), \(\varepsilon^{0123} = -1\)(대학원 수리 7장) |
| 주값과 \(i0\) | \(\dfrac{1}{x \pm i0} = \mathcal P\dfrac1x \mp i\pi\delta(x)\) |
| 민코프스키 계량 | \(\eta_{\mu\nu} = \operatorname{diag}(-1, +1, +1, +1)\), 그리스 지수 \(\mu, \nu = 0, 1, 2, 3\), \(x^0 = ct\) |
| 구면 조화 함수 | 콘던-쇼틀리 위상. \(Y_l^{m*} = (-1)^mY_l^{-m}\), \(\int Y_l^{m*}Y_{l'}^{m'}d\Omega = \delta_{ll'}\delta_{mm'}\) |
| 근사 기호 | \(\approx\) 근사적으로 같음, \(\sim\) 점근적으로 같음(**방향을 항상 적음**: \(r \to \infty\), \(ka \to 0\)). \(\simeq\)는 쓰지 않음. 비례는 \(\propto\) |
| 전치, 켤레 | \(A^{\mathsf T}\), \(A^*\). 대각합은 \(\operatorname{tr}\) |

### 5-2. 단위와 상수

- **1~15장은 SI입니다.** \(\varepsilon_0\), \(\mu_0\), \(c\)를 식에 모두 남깁니다. \(\mu_0\varepsilon_0 = 1/c^2\), \(Z_0 = \sqrt{\mu_0/\varepsilon_0} = \mu_0c\).
- **16장에서만** 헤비사이드-로런츠 단위와 \(\hbar = c = 1\)로 다시 씁니다(5-7절). 그 전에는 가우스 단위의 식을 쓰지 않습니다. 다른 교재의 가우스 식과 견줄 필요가 있으면 `callout warn`에서 "16장의 변환표"를 가리킵니다.
- **2019년에 SI가 바뀌었습니다.** \(c\), \(h\), \(e\), \(k_B\)가 정의값이 되었고, \(\mu_0\)는 더 이상 \(4\pi\times10^{-7}\) N/A²가 아니라 \(\mu_0 = 2\alpha h/(ce^2)\)로 **측정되는 값**입니다. 차이는 \(10^{-10}\) 수준이라 숫자 예제에는 영향이 없지만, 본문에서 "\(\mu_0 = 4\pi\times10^{-7}\)"을 정의처럼 쓰지 않습니다. 1장 8절과 16장 1절이 이것을 설명합니다.
- **손 계산과 코드는 무차원으로 줄여 씁니다.** 상자의 첫 문단에서 무엇으로 나누었는지 밝힙니다(길이는 \(a\), 퍼텐셜은 \(q/(4\pi\varepsilon_0a)\), 전기 용량은 \(4\pi\varepsilon_0a\), 자기장은 \(\mu_0I/a\), 진동수는 \(\omega_0\)나 \(c/a\)). 숫자와 단위가 있는 예제는 SI 값을 넣습니다.
- 상수는 CODATA 2022입니다(기획 때 `scipy.constants`로 계산). 숫자 예제는 아래 반올림 값을 씁니다.

| 상수 | 값 | 상수 | 값 |
|---|---|---|---|
| \(c\) | \(299\,792\,458\) m/s (정의값) | \(e\) | \(1.602\,177\times10^{-19}\) C (정의값) |
| \(\mu_0\) | \(1.256\,637\times10^{-6}\) N/A² (측정값. \(4\pi\times10^{-7}\)과의 상대 차이 \(1.3\times10^{-10}\)) | \(\varepsilon_0\) | \(8.854\,188\times10^{-12}\) F/m |
| \(1/(4\pi\varepsilon_0)\) | \(8.987\,552\times10^{9}\) N·m²/C² | \(Z_0\) | \(376.730\) Ω |
| \(m_e\) | \(9.109\,384\times10^{-31}\) kg, \(m_ec^2 = 0.510\,999\) MeV | \(m_p\) | \(1.672\,622\times10^{-27}\) kg, \(m_pc^2 = 938.272\) MeV |
| \(\hbar\) | \(1.054\,572\times10^{-34}\) J·s | \(\alpha^{-1}\) | \(137.035\,999\) |
| \(\hbar c\) | \(197.327\) MeV·fm \(= 197.327\) eV·nm | \(e^2/(4\pi\varepsilon_0)\) | \(1.439\,965\) eV·nm |
| \(a_0\) | \(5.291\,772\times10^{-11}\) m | \(\bar\lambda_C = \hbar/(m_ec)\) | \(3.861\,593\times10^{-13}\) m |
| \(r_e\) | \(2.817\,940\times10^{-15}\) m | \(\tau_0 = 2r_e/(3c)\) | \(6.266\,425\times10^{-24}\) s |
| \(\sigma_{\mathrm T} = \tfrac{8\pi}{3}r_e^2\) | \(6.652\,459\times10^{-29}\) m² | \(\mu_B\) | \(5.788\,382\times10^{-5}\) eV/T |
| \(k_B\) | \(1.380\,649\times10^{-23}\) J/K (정의값) | \(N_A\) | \(6.022\,141\times10^{23}\) /mol (정의값) |

- \(a_0 : \bar\lambda_C : r_e = 1 : \alpha : \alpha^2\)입니다. 15·16장의 "길이 사다리"입니다.
- 물질 값은 다음을 씁니다(문헌으로 확인하지 않은 대표값입니다. 처음 쓰는 장이 출처를 확인해 적고, 다른 값을 쓰게 되면 보고서에 적습니다): 구리의 전도도 \(\sigma_{\mathrm c} = 5.96\times10^7\) S/m, 구리의 전도 전자 밀도 \(8.49\times10^{28}\) m⁻³(밀도 8.96 g/cm³, 원자량 63.546, 원자당 전자 하나), 유리의 굴절률 \(n = 1.5\)(\(\varepsilon_r = \tfrac94\)), 물의 굴절률 1.33, 공기의 \(n - 1 = 2.78\times10^{-4}\)(15 ℃, 1기압, 550 nm), 15 ℃·1기압의 분자 수 밀도 \(2.547\times10^{25}\) m⁻³.

### 5-3. 장, 원천, 퍼텐셜, 그린 함수 (1~6장)

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 장 | \(\mathbf E\) 전기장(V/m), \(\mathbf B\) **자기장**(T). \(\mathbf D\)는 전기 변위, \(\mathbf H\)는 "\(\mathbf H\) 장"(처음에 '자기장 세기'를 병기) | \(\mathbf B\)를 '자기 선속 밀도', \(\mathbf H\)를 '자기장'이라 부르는 교재가 있음. 이 책에서 "자기장"은 늘 \(\mathbf B\) | 1장, 4장, 5장 |
| 원천 | 전하 \(q\)(점), \(Q\)(전체). 전자는 \(q = -e\)(\(e > 0\)). 전하 밀도 \(\rho\), 표면 전하 밀도 \(\sigma\), 선전하 밀도 \(\lambda\). 전류 \(I\), 전류 밀도 \(\mathbf J\), 표면 전류 밀도 \(\mathbf K\) | 양자역학 9장은 확률 밀도와 구별하려고 \(\varrho\), \(\mathbf J_{\mathrm e}\)로 씀. 파장 \(\lambda\)와 한 장에 나오면 선전하 밀도는 \(\lambda_q\) | 1장 |
| 전도도 | \(\sigma_{\mathrm c}\) (\(\mathbf J = \sigma_{\mathrm c}\mathbf E\)) | 대부분의 교재는 \(\sigma\). 표면 전하 밀도 \(\sigma\), 단면적 \(\sigma\)와 구별 | 6장 |
| 맥스웰 방정식 | \(\nabla\cdot\mathbf E = \rho/\varepsilon_0\), \(\nabla\cdot\mathbf B = 0\), \(\nabla\times\mathbf E = -\partial_t\mathbf B\), \(\nabla\times\mathbf B = \mu_0\mathbf J + \mu_0\varepsilon_0\partial_t\mathbf E\). 이 순서로 적음 | 양자역학 9장의 `math-maxwell-lorentz`와 같은 순서 | 1장 |
| **스칼라 퍼텐셜** | \(\phi\)(`\phi`). \(\mathbf E = -\nabla\phi - \partial_t\mathbf A\), \(\mathbf B = \nabla\times\mathbf A\) | **학부는 \(V\).** 대학원 수리 7·9장과 양자역학 9장은 \(\phi\). 이 책에서 \(V\)는 전위차(전압)와 적분 영역의 이름 | 1장 |
| 전위차, 기전력 | 도체 사이의 전위차 \(V\)(\(Q = CV\)), 기전력 \(\mathcal E\)(1·6장에서만. 11장부터 \(\mathcal E\)는 입자의 에너지) | 적분 영역 \(V\)는 적분 기호의 아래 첨자로만 쓰고(\(\int_V\)), 경계는 \(S = \partial V\) | 2장, 6장 |
| 게이지 변환 | \(\mathbf A \to \mathbf A + \nabla\chi\), \(\phi \to \phi - \partial_t\chi\). 공변 꼴은 \(A_\mu \to A_\mu + \partial_\mu\chi\) | 양자역학 9장, 대학원 수리 9장(\(\alpha = q\chi/\hbar\))과 같은 부호 | 1장 |
| 게이지 조건 | **쿨롱 게이지** \(\nabla\cdot\mathbf A = 0\). **로렌츠 게이지** \(\nabla\cdot\mathbf A + c^{-2}\partial_t\phi = 0\), 곧 \(\partial_\mu A^\mu = 0\) | 로렌츠 게이지는 덴마크의 L. Lorenz의 것(로런츠 변환의 H. A. Lorentz와 다른 사람). 한글 표기도 다르게 씀(5-9절) | 1장 |
| 에너지 밀도, 포인팅 벡터 | \(u = \tfrac12\varepsilon_0E^2 + \tfrac{1}{2\mu_0}B^2\), \(\mathbf S = \tfrac{1}{\mu_0}\mathbf E\times\mathbf B\). 매질에서는 \(\mathbf S = \mathbf E\times\mathbf H\) | | 1장 |
| 운동량 밀도 | \(\mathbf g = \varepsilon_0\mathbf E\times\mathbf B = \mathbf S/c^2\) | 매질 속의 운동량(아브라함·민코프스키)은 다루지 않음 | 1장 |
| **맥스웰 응력 텐서** | 곧은 글씨 \(\mathsf T_{ij} = \varepsilon_0\big(E_iE_j - \tfrac12\delta_{ij}E^2\big) + \tfrac{1}{\mu_0}\big(B_iB_j - \tfrac12\delta_{ij}B^2\big)\). 부피 안의 전하가 받는 힘은 \(F_i = \oint_S\mathsf T_{ij}n_j\,da - \dfrac{d}{dt}\int_Vg_i\,d^3r\). 학부 22장의 응력 텐서와 같은 부호(바깥이 안에 주는 힘) | 13장의 에너지-운동량 텐서 \(T^{\mu\nu}\)(기울인 글씨)와는 \(T^{ij} = -\mathsf T_{ij}\) | 1장 |
| 그린 함수 | **\(\mathcal LG = +\delta\)** (학부 20장). \(\nabla^2G_0 = \delta^3(\mathbf r - \mathbf r')\), \(G_0 = -\dfrac{1}{4\pi R}\). 푸아송 방정식 \(\nabla^2\phi = -\rho/\varepsilon_0\)의 풀이는 \(\phi = -\dfrac{1}{\varepsilon_0}\int G\rho\,d^3r' + \oint_S\big(\phi\,\partial_{n'}G - G\,\partial_{n'}\phi\big)da'\). 디리클레 \(G_D\), 노이만 \(G_N\) | **잭슨은 \(\nabla'^2G = -4\pi\delta^3\), \(G = 1/R + \cdots\).** 이 책의 \(G\)는 잭슨의 것에 \(-1/(4\pi)\)을 곱한 것. 2장이 표로 견줌 | 2장 |
| 헬름홀츠·파동 방정식의 그린 함수 | \((\nabla^2 + k^2)G = \delta^3\)의 나가는 해 \(G_+ = -\dfrac{e^{ikR}}{4\pi R}\). \(\big(\nabla^2 - c^{-2}\partial_t^2\big)G = \delta^3(\mathbf R)\delta(t - t')\)의 지연 해 \(G_{\mathrm{ret}} = -\dfrac{\delta(t - t' - R/c)}{4\pi R}\). 지연 시각 \(t_r = t - R/c\), 지연 시각의 값은 \([\;\cdot\;]_{\mathrm{ret}}\) | 대학원 수리 12장의 전파 함수 \((-\partial^2 + m^2)\Delta = +\delta\)와는 부호가 반대 | 9장 |
| 전기 용량 | \(Q_i = \sum_jC_{ij}V_j\) (용량 계수). 고립된 도체 하나는 \(C = Q/V\), 두 도체는 \(C = Q/(V_1 - V_2)\). 무차원 값은 \(C/(4\pi\varepsilon_0a)\) | 퍼텐셜 계수 \(P_{ij} = (C^{-1})_{ij}\) | 2장 |
| 인덕턴스 | \(\Phi_i = \sum_jL_{ij}I_j\), \(M = L_{12}\). 자기 플럭스 \(\Phi\)(스칼라 퍼텐셜 \(\phi\)와 구별) | 대학원 수리 7장의 플럭스 2-형식 \(\Phi_{\mathbf B}\)와 같은 글자 | 6장 |

### 5-4. 다중극과 매질 (4~8장)

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 전기 쌍극자 모멘트 | \(\mathbf p = \int\rho\,\mathbf r\,d^3r\) | 양자역학 12장은 \(\mathbf d\). 입자의 운동량 \(\mathbf p\)는 11장부터 나오고, 한 장에 함께 나오면(13·14장) 쌍극자를 \(\mathbf d\)로 씀 | 4장 |
| **사중극 모멘트** | \(Q_{ij} = \int\rho\,(3x_ix_j - r^2\delta_{ij})\,d^3r\) (대칭, 대각합 0). \(\phi_{\text{사중극}} = \dfrac{1}{4\pi\varepsilon_0}\dfrac{Q_{ij}x_ix_j}{2r^5}\). 학부 22장, 잭슨과 같음 | **장윌과 그리피스 계열은 \(\tfrac12\)이나 \(\tfrac13\)이 붙은 다른 규격화.** 원자핵의 "사중극 모멘트 \(Q\)"는 \(Q_{zz}/e\) | 4장 |
| **구면 다중극 모멘트** | \(q_{lm} = \int\rho\,r^l\,Y_l^{m*}(\theta, \varphi)\,d^3r\), \(\phi = \dfrac{1}{\varepsilon_0}\sum_{l,m}\dfrac{q_{lm}}{2l+1}\dfrac{Y_l^m(\theta, \varphi)}{r^{l+1}}\). 학부 12장, 잭슨과 같음 | \(q_{10} = \sqrt{\tfrac{3}{4\pi}}\,p_z\), \(q_{11} = -\sqrt{\tfrac{3}{8\pi}}(p_x - ip_y)\), \(q_{20} = \tfrac12\sqrt{\tfrac{5}{4\pi}}\,Q_{33}\), \(q_{21} = -\tfrac13\sqrt{\tfrac{15}{8\pi}}(Q_{13} - iQ_{23})\), \(q_{22} = \tfrac1{12}\sqrt{\tfrac{15}{2\pi}}(Q_{11} - 2iQ_{12} - Q_{22})\). 기획 때 수치로 확인 | 4장 |
| 외부 장 속의 에너지 | \(W = q\phi(0) - \mathbf p\cdot\mathbf E(0) - \tfrac16Q_{ij}\partial_iE_j(0) + \cdots\) | | 4장 |
| 자기 쌍극자 모멘트 | \(\mathbf m = \tfrac12\int\mathbf r\times\mathbf J\,d^3r\) (고리는 \(I\mathbf a\)). \(\mathbf A = \dfrac{\mu_0}{4\pi}\dfrac{\mathbf m\times\mathbf r}{r^3}\), \(W = -\mathbf m\cdot\mathbf B\) | 자화 \(\mathbf M\)은 대문자. 질량 \(m\)과 한 식에 나오면 질량에 첨자(\(m_e\)) | 5장 |
| 쌍극자의 장과 접촉 항 | \(\mathbf E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{3(\mathbf p\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf p}{r^3} - \dfrac{1}{3\varepsilon_0}\mathbf p\,\delta^3(\mathbf r)\), \(\mathbf B = \dfrac{\mu_0}{4\pi}\dfrac{3(\mathbf m\cdot\hat{\mathbf r})\hat{\mathbf r} - \mathbf m}{r^3} + \dfrac{2\mu_0}{3}\mathbf m\,\delta^3(\mathbf r)\) | 대학원 수리 12장 문제의 접촉 항을 SI로 옮긴 것 | 4장, 5장 |
| 편극과 자화 | \(\mathbf P\)(쌍극자 모멘트 밀도), \(\mathbf M\). 속박 전하 \(\rho_b = -\nabla\cdot\mathbf P\), \(\sigma_b = \mathbf P\cdot\hat{\mathbf n}\). 속박 전류 \(\mathbf J_b = \nabla\times\mathbf M + \partial_t\mathbf P\), \(\mathbf K_b = \mathbf M\times\hat{\mathbf n}\). 자유 전하·전류는 \(\rho_f\), \(\mathbf J_f\) | 일률 \(P\), 르장드르 다항식 \(P_l\)과는 굵기와 첨자로 구별 | 4장, 5장 |
| 매질 속의 장 | \(\mathbf D = \varepsilon_0\mathbf E + \mathbf P\), \(\mathbf H = \mathbf B/\mu_0 - \mathbf M\). \(\nabla\cdot\mathbf D = \rho_f\), \(\nabla\times\mathbf H = \mathbf J_f + \partial_t\mathbf D\) | | 4장, 5장 |
| **유전율** | 선형 매질 \(\mathbf D = \varepsilon\mathbf E\), \(\varepsilon = \varepsilon_r\varepsilon_0\), \(\mathbf P = \varepsilon_0\chi_e\mathbf E\), \(\varepsilon_r = 1 + \chi_e\). 투자율 \(\mathbf B = \mu\mathbf H\), \(\mu = \mu_r\mu_0\), \(\mathbf M = \chi_m\mathbf H\) | **지수 없는 \(\varepsilon\)은 유전율, \(\varepsilon_0\)은 진공의 값, \(\varepsilon_r\)은 무차원 비.** 식에는 되도록 \(\varepsilon_r\varepsilon_0\)으로 풀어 씀 | 4장 |
| 경계 조건 | 법선 \(\hat{\mathbf n}\)은 매질 1에서 2로. \(\hat{\mathbf n}\cdot(\mathbf D_2 - \mathbf D_1) = \sigma_f\), \(\hat{\mathbf n}\times(\mathbf E_2 - \mathbf E_1) = 0\), \(\hat{\mathbf n}\cdot(\mathbf B_2 - \mathbf B_1) = 0\), \(\hat{\mathbf n}\times(\mathbf H_2 - \mathbf H_1) = \mathbf K_f\) | | 1장(진공), 4장, 5장 |
| **편극률** | 전기 편극률 \(\alpha_{\mathrm e}\): \(\mathbf p = \alpha_{\mathrm e}\mathbf E\) (단위 C·m²/V). 부피로 쓴 값은 \(\alpha_{\mathrm e}/(4\pi\varepsilon_0)\) (m³). 자기 편극률 \(\alpha_{\mathrm m}\): \(\mathbf m = \alpha_{\mathrm m}\mathbf H\) (m³) | 맨 \(\alpha\)는 미세 구조 상수. 양자역학 10장의 \(\alpha_{\mathrm d}\)와 같은 양 | 2장 |
| 수 밀도 | \(N\)(단위 부피당 분자·전자의 수) | 굴절률 \(n\)과 구별. 학부 20장과 같음 | 4장 |
| 복소 진폭과 시간 평균 | 물리량은 \(\operatorname{Re}[\mathbf E(\mathbf r)e^{-i\omega t}]\). 복소 진폭에 물결표를 붙이지 않음. 시간 평균은 \(\langle\;\rangle\): \(\langle\mathbf S\rangle = \tfrac12\operatorname{Re}(\mathbf E\times\mathbf H^*)\), \(\langle u\rangle = \tfrac14\operatorname{Re}(\mathbf E\cdot\mathbf D^* + \mathbf B\cdot\mathbf H^*)\)(분산이 없을 때) | 학부 2장의 시간 평균 정리 | 6장, 7장 |
| **분산과 감쇠의 부호** | \(e^{-i\omega t}\)이므로 흡수하는 매질은 \(\operatorname{Im}\varepsilon_r > 0\), \(\operatorname{Im}n > 0\). 실수부와 허수부는 프라임으로: \(\varepsilon_r = \varepsilon_r' + i\varepsilon_r''\), \(n = n' + in''\), \(k = k' + ik''\). 파동은 \(e^{ik'z - k''z}\)로 줄고, 세기의 감쇠 길이는 \(1/(2k'')\) | \(e^{+j\omega t}\) 교재는 \(\varepsilon' - j\varepsilon''\). 감쇠 상수에 \(\alpha\)나 \(\kappa\)를 쓰지 않음 | 7장 |
| 도체의 유전 함수 | \(\varepsilon_r(\omega) = \varepsilon_b + \dfrac{i\sigma_{\mathrm c}(\omega)}{\varepsilon_0\omega}\). 표피 두께 \(\delta = \sqrt{\dfrac{2}{\mu_0\sigma_{\mathrm c}\omega}}\), 표면 저항 \(R_s = \dfrac{1}{\sigma_{\mathrm c}\delta}\), 표면 임피던스 \(Z_s = (1 - i)R_s\) | 델타 함수와는 인수로 구별 | 6장, 7장 |
| **로런츠 진동자** | \(\ddot{\mathbf x} + \Gamma\dot{\mathbf x} + \omega_0^2\mathbf x = -\dfrac{e}{m_e}\mathbf E\). \(\alpha_{\mathrm e}(\omega) = \dfrac{e^2/m_e}{\omega_0^2 - \omega^2 - i\Gamma\omega}\), \(\varepsilon_r(\omega) = 1 + \omega_p^2\sum_j\dfrac{f_j}{\omega_j^2 - \omega^2 - i\Gamma_j\omega}\), \(\omega_p^2 = \dfrac{Ne^2}{\varepsilon_0m_e}\) | **학부 10·20장은 감쇠 항을 \(2\gamma\dot x\)로 썼음. \(\Gamma = 2\gamma\).** \(\Gamma\)는 에너지가 줄어드는 비율이고 선의 반치폭. 로런츠 인자 \(\gamma\)와 겹치지 않게 대문자 | 7장 |
| 드루데 모형 | \(\sigma_{\mathrm c}(\omega) = \dfrac{\sigma_0}{1 - i\omega\tau_{\mathrm c}}\), \(\sigma_0 = \dfrac{Ne^2\tau_{\mathrm c}}{m_e}\), \(\varepsilon_r = 1 - \dfrac{\omega_p^2}{\omega(\omega + i/\tau_{\mathrm c})}\) | 충돌 시간은 \(\tau_{\mathrm c}\)(고유 시간 \(\tau\), 복사 시간 \(\tau_0\)와 구별) | 7장 |
| 편광 | 단위 벡터 \(\hat{\mathbf e}_1\), \(\hat{\mathbf e}_2\), 원편광 \(\hat{\mathbf e}_\pm = (\hat{\mathbf e}_1 \pm i\hat{\mathbf e}_2)/\sqrt2\). \(e^{i(kz - \omega t)}\)에서 \(\hat{\mathbf e}_+\)가 헬리시티 \(+1\)(광학의 왼 원편광) | 잭슨의 \(\boldsymbol\epsilon\). 대학원 수리 3장의 구면 기저 \(V_{\pm1} = \mp(V_x \pm iV_y)/\sqrt2\)와는 \(+\) 성분의 부호가 다름 | 7장 |
| 반사와 투과 | 진폭 반사·투과 계수 \(r_s, r_p, t_s, t_p\)(\(s\): 입사면에 수직, \(p\): 평행), 반사율 \(R = \lvert r\rvert^2\), 투과율 \(T = \dfrac{n_2\cos\theta_2}{n_1\cos\theta_1}\lvert t\rvert^2\) | \(r_p\)의 부호는 교재마다 다름. 이 책은 수직 입사에서 \(r_p = r_s\)가 되는 쪽(둘 다 \(\mathbf E\)의 접선 성분의 비)으로 정하고 7장이 그림으로 밝힘 | 7장 |
| 도파 모드 | 진행 방향 \(z\), \(e^{i(k_zz - \omega t)}\). 가로 고유값 \(\gamma_\lambda^2\): \((\nabla_t^2 + \gamma_\lambda^2)\psi = 0\), \(k_z^2 = \omega^2/c^2 - \gamma_\lambda^2\), 차단 진동수 \(\omega_\lambda = c\gamma_\lambda\). 직사각 단면은 \(a \times b\)(\(a > b\)), 모드는 TE\(_{mn}\), TM\(_{mn}\) | 로런츠 인자 \(\gamma\)와 구별하려고 늘 첨자를 붙임 | 8장 |
| 품질 인자 | \(Q = \omega_0U/P_{\text{손실}}\) (\(U\)는 저장된 에너지의 시간 평균) | 전하 \(Q\), 사중극 \(Q_{ij}\)와 문맥으로 구별. 한 식에 나오면 \(Q_{\text{품질}}\) | 8장 |

### 5-5. 복사와 산란 (9·10·14장)

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 관측 방향 | \(\hat{\mathbf n}\): 원천에서 관측점으로 가는 단위 벡터(먼 영역에서는 \(\hat{\mathbf r}\), 움직이는 전하에서는 \(\hat{\mathbf R}\)의 지연 값) | 면의 법선도 \(\hat{\mathbf n}\). 한 식에 함께 나오면(10장의 회절) 법선을 \(\hat{\boldsymbol\nu}\)로 씀 | 9장 |
| 복사 일률 | \(P\), 각분포 \(dP/d\Omega\). 원천의 크기 \(d\), 파수 \(k = \omega/c\), 전개의 작은 수는 \(kd\) | | 9장 |
| **전기 쌍극자 복사** | \(\mathbf p(t) = \operatorname{Re}[\mathbf p\,e^{-i\omega t}]\)일 때 \(\dfrac{dP}{d\Omega} = \dfrac{c^2Z_0k^4}{32\pi^2}\lvert(\hat{\mathbf n}\times\mathbf p)\times\hat{\mathbf n}\rvert^2\), \(P = \dfrac{\omega^4\lvert\mathbf p\rvert^2}{12\pi\varepsilon_0c^3}\) | 양자역학 12장의 콜아웃이 쓴 식(\(\mathbf d_0\cos\omega t\)의 일률)과 같음 | 9장 |
| 라머 공식 | \(P = \dfrac{q^2\dot{\mathbf v}^2}{6\pi\varepsilon_0c^3} = \dfrac{\mu_0q^2\dot{\mathbf v}^2}{6\pi c}\) (\(v \ll c\)) | 가우스 단위에서는 \(2q^2\dot v^2/(3c^3)\) | 9장 |
| 자기 쌍극자·전기 사중극 복사 | \(P_{\mathrm{M1}} = \dfrac{\mu_0\omega^4\lvert\mathbf m\rvert^2}{12\pi c^3}\), \(P_{\mathrm{E2}} = \dfrac{c^2Z_0k^6}{1440\pi}\sum_{ij}\lvert Q_{ij}\rvert^2\) (5-4절의 \(Q_{ij}\)) | \(P_{\mathrm{E2}}\)의 인수는 \(Q_{ij}\)의 규격화에 달림. 9장 식 `eq-quadrupole-radiation`이 유도하고 각분포의 적분과 정확한 풀이로 확인함 | 9장 |
| 복사 저항 | \(P = \tfrac12R_{\mathrm{rad}}\lvert I_0\rvert^2\) (\(I_0\)는 전류의 최댓값) | 급전점 전류로 정하는 교재가 있음 | 9장 |
| 단면적 | 미분 단면적 \(d\sigma/d\Omega\), 산란·흡수·전체 \(\sigma_{\mathrm{sc}}\), \(\sigma_{\mathrm{abs}}\), \(\sigma_{\mathrm{tot}}\). 톰슨 \(\sigma_{\mathrm T}\). 효율은 \(Q_{\mathrm{sc}} = \sigma_{\mathrm{sc}}/(\pi a^2)\) | 단면적에는 늘 첨자를 붙임(표면 전하 밀도와 구별) | 10장 |
| 산란 진폭 | 입사파 \(\mathbf E_0\hat{\mathbf e}_0e^{ikz}\)에 대해 먼 곳에서 \(\mathbf E_{\mathrm{sc}} \sim E_0\,\mathbf f(\hat{\mathbf n})\,\dfrac{e^{ikr}}{r}\) (\(r \to \infty\)), \(\dfrac{d\sigma}{d\Omega} = \lvert\mathbf f\rvert^2\). 광학 정리 \(\sigma_{\mathrm{tot}} = \dfrac{4\pi}{k}\operatorname{Im}\big[\hat{\mathbf e}_0^*\cdot\mathbf f(\hat{\mathbf z})\big]\) | 양자역학 13장의 \(f\)와 같은 규격화(스칼라 대신 벡터) | 10장 |
| 리에나르-비헤르트 | 전하의 자취 \(\mathbf r_q(t)\), \(\boldsymbol\beta = \dot{\mathbf r}_q/c\), \(\mathbf R = \mathbf r - \mathbf r_q(t_r)\), \(\kappa \equiv 1 - \hat{\mathbf n}\cdot\boldsymbol\beta\). \(\phi = \dfrac{q}{4\pi\varepsilon_0}\Big[\dfrac{1}{\kappa R}\Big]_{\mathrm{ret}}\), \(\mathbf A = \dfrac{\mu_0q}{4\pi}\Big[\dfrac{c\boldsymbol\beta}{\kappa R}\Big]_{\mathrm{ret}}\) | 학부 20장의 \(\mathbf r_q\), \(t_r\)를 그대로 씀. 3-가속도는 \(\dot{\mathbf v} = c\dot{\boldsymbol\beta}\)(글자 \(a\)는 반지름) | 14장 |
| 움직이는 전하의 장 | \(\mathbf E = \dfrac{q}{4\pi\varepsilon_0}\Big[\dfrac{\hat{\mathbf n} - \boldsymbol\beta}{\gamma^2\kappa^3R^2} + \dfrac{\hat{\mathbf n}\times\big((\hat{\mathbf n} - \boldsymbol\beta)\times\dot{\boldsymbol\beta}\big)}{c\,\kappa^3R}\Big]_{\mathrm{ret}}\), \(\mathbf B = \dfrac1c\big[\hat{\mathbf n}\big]_{\mathrm{ret}}\times\mathbf E\) | | 14장 |
| 리에나르 공식 | \(P = \dfrac{q^2\gamma^6}{6\pi\varepsilon_0c}\Big[\dot{\boldsymbol\beta}^2 - (\boldsymbol\beta\times\dot{\boldsymbol\beta})^2\Big] = \dfrac{q^2}{6\pi\varepsilon_0c^3}\,w^\mu w_\mu\) | \((+,-,-,-)\) 교재는 \(-w^\mu w_\mu\) | 14장 |
| 진동수 분포 | \(\dfrac{d^2I}{d\omega\,d\Omega}\): 단위 입체각, 단위 각진동수(\(\omega > 0\))당 복사 에너지. \(\dfrac{d^2I}{d\omega\,d\Omega} = \dfrac{q^2}{16\pi^3\varepsilon_0c}\Big\lvert\displaystyle\int\dfrac{\hat{\mathbf n}\times[(\hat{\mathbf n} - \boldsymbol\beta)\times\dot{\boldsymbol\beta}]}{\kappa^2}\,e^{i\omega(t - \hat{\mathbf n}\cdot\mathbf r_q/c)}dt\Big\rvert^2\) | 잭슨은 대칭 푸리에 관례. 이 식은 적분을 풀어 쓴 꼴이라 관례에 기대지 않음 | 14장 |
| 싱크로트론 복사 | 굽은 반지름 \(R_{\mathrm b}\), 임계 진동수 \(\omega_c = \tfrac32\gamma^3c/R_{\mathrm b}\), \(F(x) = x\displaystyle\int_x^\infty K_{5/3}(\xi)\,d\xi\), \(\dfrac{dP}{d\omega} = \dfrac{9\sqrt3}{8\pi}\dfrac{P}{\omega_c}F\Big(\dfrac{\omega}{\omega_c}\Big)\) | 임계 진동수를 \(3\gamma^3c/R_{\mathrm b}\)로 정하는 교재가 있음(잭슨 2판). 전하 밀도 \(\rho\)와 겹치지 않게 반지름은 \(R_{\mathrm b}\) | 14장 |

### 5-6. 상대론과 공변 형식 (11~15장)

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 좌표와 간격 | \(x^\mu = (ct, \mathbf r)\), \(ds^2 = -c^2dt^2 + d\mathbf r^2\), \(\partial_\mu = (c^{-1}\partial_t, \nabla)\), \(\partial^2 = \partial_\mu\partial^\mu = -c^{-2}\partial_t^2 + \nabla^2\) | \((+,-,-,-)\) 교재의 \(\Box\)와 부호가 반대. 이 책은 \(\Box\)를 쓰지 않고 \(\partial^2\)로 씀 | 11장 |
| **로런츠 변환** | **수동**: 관성계 S′이 S에 대해 \(\mathbf v\)로 움직일 때 같은 사건의 좌표가 \(x'^\mu = \Lambda^\mu{}_\nu x^\nu\). \(x\) 방향이면 \(ct' = \gamma(ct - \beta x)\), \(x' = \gamma(x - \beta ct)\). 학부 22장과 같음. \(\beta = v/c\), \(\gamma = (1 - \beta^2)^{-1/2}\), 빠르기 \(\zeta = \tanh^{-1}\beta\) | **대학원 수리 5장의 \(B(\boldsymbol\zeta)\)는 능동 부스트**(입자를 밀어 줌)이고 이 책의 \(\Lambda(\boldsymbol\beta)\)는 그 역: \(\Lambda(\boldsymbol\beta) = B(-\boldsymbol\zeta)\). 11장이 밝힘 | 11장 |
| 고유 시간, 4-속도 | \(d\tau = dt/\gamma\), \(U^\mu = dx^\mu/d\tau = \gamma(c, \mathbf v)\), \(U^\mu U_\mu = -c^2\) | | 11장 |
| 4-가속도 | \(w^\mu = dU^\mu/d\tau\), \(w^\mu U_\mu = 0\), \(w^\mu w_\mu = \gamma^6\big[\dot{\mathbf v}^2 - (\mathbf v\times\dot{\mathbf v})^2/c^2\big] \ge 0\) | 글자 \(a\)는 반지름이라 란다우-리프시츠의 \(w\)를 씀 | 11장 |
| 4-운동량 | \(p^\mu = mU^\mu = (\mathcal E/c, \mathbf p)\), \(p^\mu p_\mu = -m^2c^2\). **입자의 에너지는 \(\mathcal E\)**(\(E\)는 전기장의 크기), 운동 에너지는 \(T_{\mathrm k} = (\gamma - 1)mc^2\) | 6장의 기전력 \(\mathcal E\)와 같은 글자(장이 다름) | 11장 |
| 파동 4-벡터 | \(k^\mu = (\omega/c, \mathbf k)\), 위상 \(k_\mu x^\mu = \mathbf k\cdot\mathbf r - \omega t\) | | 11장 |
| 4-전류, 4-퍼텐셜 | \(J^\mu = (c\rho, \mathbf J)\), \(\partial_\mu J^\mu = 0\). \(A^\mu = (\phi/c, \mathbf A)\), \(A_\mu = (-\phi/c, \mathbf A)\) | 대학원 수리 7장의 \(A_\mu = (-\phi, \mathbf A)\)에서 \(c\)를 되살린 것 | 12장 |
| **장 세기 텐서** | \(F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu\). \(F_{i0} = E_i/c\), \(F_{ij} = \varepsilon_{ijk}B_k\). 올린 성분은 \(F^{0i} = E_i/c\), \(F^{ij} = \varepsilon_{ijk}B_k\). 12장 2절이 4×4 행렬로 적음 | 대학원 수리 7장(\(c = 1\), 헤비사이드-로런츠)의 \(F_{i0} = E_i\)에서 \(E \to E/c\). **\((+,-,-,-)\) 교재(잭슨)는 \(F^{i0} = E^i/c\)로 \(F^{0i}\)의 부호가 반대** | 12장 |
| 쌍대 텐서 | \(\tilde F^{\mu\nu} = \tfrac12\varepsilon^{\mu\nu\rho\sigma}F_{\rho\sigma}\): \(\tilde F^{0i} = -B_i\), \(\tilde F^{ij} = \varepsilon_{ijk}E_k/c\). 곧 \(\mathbf E/c \to -\mathbf B\), \(\mathbf B \to \mathbf E/c\)(대학원 수리 7장의 \(\star F\)와 같음) | \(\varepsilon^{0123} = +1\)인 교재는 부호가 반대 | 12장 |
| 불변량 | \(F_{\mu\nu}F^{\mu\nu} = 2\big(B^2 - E^2/c^2\big)\), \(F_{\mu\nu}\tilde F^{\mu\nu} = 4\,\mathbf E\cdot\mathbf B/c\) | 대학원 수리 7장의 \(F\wedge F = -2\mathbf E\cdot\mathbf B\,\mathrm{vol}\)(\(c = 1\))과 같은 내용 | 12장 |
| **공변 맥스웰 방정식** | \(\partial_\mu F^{\nu\mu} = \mu_0J^\nu\) (**지수의 순서에 주의**: \(\partial_\mu F^{\mu\nu} = -\mu_0J^\nu\)), \(\partial_\mu\tilde F^{\mu\nu} = 0\). 로렌츠 게이지에서 \(\partial^2A^\nu = -\mu_0J^\nu\) | 대학원 수리 7장의 \(\partial_\mu F^{\nu\mu} = J^\nu\)에 \(\mu_0\)를 되살린 것. \((+,-,-,-)\) 교재는 \(\partial_\mu F^{\mu\nu} = \mu_0J^\nu\) | 12장 |
| 형식 표현 | SI에서 \(F = \tfrac12F_{\mu\nu}\,\mathrm dx^\mu\wedge\mathrm dx^\nu\)(\(\mathrm dx^0 = c\,\mathrm dt\))이고 \(\mathrm dF = 0\), \(\mathrm d\star F = \mu_0\star J\) | 대학원 수리 7장은 \(\mu_0 = c = 1\) | 12장 |
| 장의 변환 | S′이 S에 대해 \(\mathbf v\)로 움직일 때 \(\mathbf E'_\parallel = \mathbf E_\parallel\), \(\mathbf B'_\parallel = \mathbf B_\parallel\), \(\mathbf E'_\perp = \gamma(\mathbf E + \mathbf v\times\mathbf B)_\perp\), \(\mathbf B'_\perp = \gamma(\mathbf B - \mathbf v\times\mathbf E/c^2)_\perp\) | 대학원 수리 5장의 \(\delta\mathbf E = -\boldsymbol\zeta\times\mathbf B\)는 능동 변환이라 부호가 반대 | 12장 |
| 로런츠 힘 | \(\dfrac{dp^\mu}{d\tau} = qF^{\mu\nu}U_\nu\) | 학부 22장의 \(qF^\mu{}_\nu U^\nu\)와 같음 | 12장 |
| **작용** | \(S = \displaystyle\int\Big(-mc^2\sqrt{1 - v^2/c^2} + q\,\mathbf v\cdot\mathbf A - q\phi\Big)dt + \int\mathcal L\,d^3r\,dt\), \(\mathcal L = -\dfrac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu} + J^\mu A_\mu = \tfrac12\varepsilon_0E^2 - \tfrac{1}{2\mu_0}B^2 - \rho\phi + \mathbf J\cdot\mathbf A\). 입자의 상호작용 항은 \(q\int A_\mu\,dx^\mu\). **결합 항은 한 번만 셉니다**: 점전하의 \(q\mathbf v\cdot\mathbf A - q\phi\)와 \(\mathcal L\)의 \(J^\mu A_\mu\)는 같은 항이므로 전체 작용에는 하나만 넣습니다(13장 식 `eq-electrodynamics-action`) | 대학원 수리 7장의 \(\int(-\tfrac12F\wedge\star F + A\wedge\star J)\)를 SI로 옮긴 것. \((+,-,-,-)\) 교재는 \(-J^\mu A_\mu\). 라그랑지안 밀도 \(\mathcal L\)은 에너지 밀도의 차원 | 13장 |
| 정준 운동량 | \(\mathbf P = \mathbf p + q\mathbf A\)(대문자). \(H = \sqrt{(\mathbf P - q\mathbf A)^2c^2 + m^2c^4} + q\phi\) | 양자역학 9장은 정준 운동량이 \(\mathbf p\), 운동 운동량이 \(\boldsymbol\pi\). 편극 \(\mathbf P\)와는 장이 다름 | 13장 |
| **에너지-운동량 텐서** | 대칭 텐서 \(T^{\mu\nu} = \dfrac{1}{\mu_0}\Big(F^{\mu\alpha}F^\nu{}_\alpha - \tfrac14\eta^{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\Big)\). \(T^{00} = u\), \(T^{0i} = S_i/c\), \(T^{ij} = -\mathsf T_{ij}\), \(T^\mu{}_\mu = 0\). 보존은 \(\partial_\mu T^{\mu\nu} = -F^{\nu\alpha}J_\alpha\) | \((+,-,-,-)\) 교재는 첫 항의 부호가 반대. 『상대성이론』의 \(T_{\mu\nu} = -\tfrac{2}{\sqrt{-g}}\dfrac{\delta S}{\delta g^{\mu\nu}}\)와 같은 텐서 | 13장 |
| 정준 텐서 | \(\Theta^{\mu\nu} = -\dfrac{\partial\mathcal L}{\partial(\partial_\mu A_\alpha)}\partial^\nu A_\alpha + \eta^{\mu\nu}\mathcal L = \dfrac{1}{\mu_0}F^{\mu\alpha}\partial^\nu A_\alpha + \eta^{\mu\nu}\mathcal L\). 원천이 없을 때 \(T^{\mu\nu} = \Theta^{\mu\nu} + \dfrac{1}{\mu_0}\partial_\alpha\big(F^{\alpha\mu}A^\nu\big)\) | **잭슨은 글자가 반대**(정준이 \(T\), 대칭이 \(\Theta\)). 이 책은 『상대성이론』·『양자장론』에 맞춰 대칭 텐서를 \(T\)로 씀 | 13장 |
| 리에나르-비헤르트의 공변 꼴 | \(A^\mu(x) = -\dfrac{\mu_0qc}{4\pi}\Big[\dfrac{U^\mu}{U_\nu R^\nu}\Big]_{\mathrm{ret}}\), \(R^\mu = x^\mu - r_q^\mu(\tau)\), \(R^\mu R_\mu = 0\), \(R^0 > 0\). \(U_\nu R^\nu = -\gamma c\kappa R &lt; 0\) | \((+,-,-,-)\)에서는 앞의 부호가 \(+\) | 14장 |

### 5-7. 복사 반작용과 자연 단위 (15·16장)

| 대상 | 이 책의 표기 | 다른 교재와 다른 점 | 처음 나오는 장 |
|---|---|---|---|
| 고전 전자 반지름, 복사 시간 | \(r_e = \dfrac{e^2}{4\pi\varepsilon_0m_ec^2}\), \(\tau_0 = \dfrac{e^2}{6\pi\varepsilon_0m_ec^3} = \dfrac{2r_e}{3c}\). 일반 입자는 \(e \to q\), \(m_e \to m\) | 잭슨의 \(\tau\). 고유 시간 \(\tau\)와 구별하려고 늘 첨자 0 | 9장, 15장 |
| 아브라함-로런츠 방정식 | \(m\dot{\mathbf v} = \mathbf F_{\mathrm{ext}} + m\tau_0\ddot{\mathbf v}\) | | 15장 |
| 복사 감쇠율 | 진동수 \(\omega_0\)로 묶인 전자의 \(\Gamma_{\mathrm{rad}} = \omega_0^2\tau_0\) (5-4절의 \(\Gamma\)) | 양자역학 12장의 폭 \(\Gamma = \hbar/\tau\)는 에너지 차원 | 9장, 15장 |
| **껍질 전자** | 전하 \(e\)가 반지름 \(a\)의 구 껍질에 고르게 퍼진 모형. 장 에너지 \(U(a) = \dfrac{e^2}{8\pi\varepsilon_0a}\), 전자기 질량 \(m_{\mathrm{em}}(a) = \dfrac{4}{3}\dfrac{U(a)}{c^2} = \dfrac{e^2}{6\pi\varepsilon_0ac^2}\), 맨 질량 \(m_0(a) = m - m_{\mathrm{em}}(a) = m\Big(1 - \dfrac{c\tau_0}{a}\Big)\) | 고르게 찬 공이면 \(U\)의 인수가 \(\tfrac35\cdot2 = \tfrac65\)배. 13장과 15장이 \(\tfrac43\)의 뜻을 밝힘 | 1장, 13장, 15장 |
| 아브라함-로런츠-디랙 방정식 | \(mw^\mu = F^\mu_{\mathrm{ext}} + m\tau_0\Big(\dfrac{dw^\mu}{d\tau} - \dfrac{w^\nu w_\nu}{c^2}U^\mu\Big)\) | \((+,-,-,-)\)에서는 둘째 항의 부호가 반대 | 15장 |
| 헤비사이드-로런츠 단위 | \(\mathbf E_{\mathrm{HL}} = \sqrt{\varepsilon_0}\,\mathbf E\), \(\mathbf B_{\mathrm{HL}} = \mathbf B/\sqrt{\mu_0}\), \(q_{\mathrm{HL}} = q/\sqrt{\varepsilon_0}\). 가우스는 여기에 \(\sqrt{4\pi}\)가 더 붙음: \(\mathbf E_{\mathrm G} = \sqrt{4\pi\varepsilon_0}\,\mathbf E\), \(q_{\mathrm G} = q/\sqrt{4\pi\varepsilon_0}\) | 16장에서만 씀 | 16장 |
| 자연 단위 | \(\hbar = c = 1\). \(\alpha = \dfrac{e^2}{4\pi\varepsilon_0\hbar c}\)(SI) \(= \dfrac{e^2}{4\pi}\)(헤비사이드-로런츠) \(= e^2\)(가우스). \(e = \sqrt{4\pi\alpha} = 0.302\,822\) | | 16장 |
| 넘기는 작용 | \(S = \displaystyle\int d^4x\Big(-\tfrac14F_{\mu\nu}F^{\mu\nu} + J^\mu A_\mu\Big)\), \(\partial_\mu F^{\nu\mu} = J^\nu\), 공변 미분 \(D_\mu = \partial_\mu - iqA_\mu\)(대학원 수리 9장) | 『양자장론』이 그대로 받음 | 16장 |

- 같은 글자가 여러 뜻으로 쓰입니다. 한 장에 두 뜻이 함께 나오면 뜻이 바뀌는 자리에서 밝힙니다.

| 글자 | 뜻 | 구별하는 법 |
|---|---|---|
| \(\varepsilon\) | 유전율, 레비치비타 기호 | 레비치비타에는 늘 지수. 작은 양은 \(\eta\) |
| \(\phi\), \(\varphi\), \(\Phi\) | 스칼라 퍼텐셜, 방위각, 플럭스 | 글자가 다름. 자기 스칼라 퍼텐셜은 \(\phi_{\mathrm m}\)(단위 A, 5장) |
| \(\sigma\) | 표면 전하 밀도, 단면적, (전도도) | 단면적에는 첨자, 전도도는 \(\sigma_{\mathrm c}\) |
| \(\alpha\) | 미세 구조 상수, (편극률) | 편극률은 \(\alpha_{\mathrm e}\), \(\alpha_{\mathrm m}\) |
| \(\gamma\) | 로런츠 인자, 가로 고유값 \(\gamma_\lambda\), 오일러 상수 \(\gamma_E\) | 감쇠율은 \(\Gamma\) |
| \(\delta\) | 디랙 델타, 표피 두께, 크로네커 \(\delta_{ij}\), 변분 | 인수와 지수 |
| \(\lambda\) | 파장, 선전하 밀도 | 함께 나오면 \(\lambda_q\) |
| \(\tau\) | 고유 시간(11~15장), 시간 상수(6·8장) | 복사 시간 \(\tau_0\), 충돌 시간 \(\tau_{\mathrm c}\) |
| \(a\) | 구·도선·껍질의 반지름, 도파관의 긴 변 | 가속도는 \(\dot{\mathbf v}\), \(w^\mu\). 보어 반지름은 \(a_0\) |
| \(\mathbf p\), \(\mathbf P\), \(P\) | 쌍극자 모멘트·입자의 운동량, 편극·정준 운동량, 일률 | 5-4·5-6절 |
| \(T\) | 에너지-운동량 텐서 \(T^{\mu\nu}\), 응력 텐서 \(\mathsf T_{ij}\), 투과율, 주기 | 글꼴과 지수 |
| \(Q\) | 전하, 사중극 \(Q_{ij}\), 품질 인자, 효율 \(Q_{\mathrm{sc}}\) | 지수와 첨자 |
| \(k\) | 파수 | 이 책에는 RG 척도 \(k\)가 나오지 않음. 15장 5절은 자르기를 길이 \(a\)로 쓰고, "『함수적 재규격화군』의 \(k\)는 \(1/a\)에 해당한다"고만 적음 |
| \(S\) | 포인팅 벡터 \(\mathbf S\), 작용, 닫힌 곡면 | 굵기와 문맥 |
| \(U\), \(u\) | 장의 에너지, 에너지 밀도. 4-속도 \(U^\mu\) | 지수. **배치를 만드는 데 든 일(도체·회로·쌍극자의 에너지)은 \(W\)**이고, 둘이 같은 양이면 처음 자리에서 밝힘 |

### 5-8. KaTeX에서 쓰는 법

- 이 사이트의 KaTeX(0.16.9)에는 매크로를 따로 정의하지 않았습니다. `physics` 패키지의 명령(`\dv`, `\pdv`, `\abs`, `\curl`, `\div`)은 **쓰지 않습니다.**
- 자주 쓰는 것: `\nabla\cdot`, `\nabla\times`, `\partial_t`, `\hat{\mathbf n}`, `\boldsymbol\beta`(굵은 그리스 글자), `\mathsf T_{ij}`, `\mathcal L`, `\mathcal E`, `\mathcal P`(주값), `\varepsilon_0`, `\varphi`, `\bar\lambda`, `\operatorname{Re}`, `\operatorname{Im}`, `\tilde F^{\mu\nu}`, `F^\mu{}_\nu`(지수의 자리를 `{}`로 비움), `[\,\cdot\,]_{\mathrm{ret}}`.
- **KaTeX에 없는 것**: `\dddot`(`\tfrac{d^3x}{dt^3}`로 씁니다), `\lambdabar`(환산 콤프턴 파장은 `\bar\lambda_C`로 씁니다. 빨간 글자가 됩니다), `\bm`(`\boldsymbol`을 씁니다), `\slashed`, `\cancel` 계열, `\mathscr`은 있으나 쓰지 않습니다. `\Box`는 쓰지 않고 \(\partial^2\)로 씁니다.
- 수식은 HTML이 먼저 읽은 뒤 KaTeX가 읽습니다. 수식 안의 `<`는 `&lt;`로 씁니다(예: `r &lt; a`, `r_&lt;`). `aligned`의 `&`는 `&= `처럼 기호를 바로 뒤에 둡니다. **표 안에서는** 세로줄이 표를 깨므로 `\lvert`, `\rvert`, `\vert`를 씁니다.
- 인라인의 빗금 분수에서 분모가 곱이면 **늘** 괄호로 묶습니다: `q/(4\pi\varepsilon_0r^2)`, `e^2/(8\pi\varepsilon_0a)`, `\mu_0I/(2\pi s)`, `1/(\sigma_{\mathrm c}\delta)`. 이 가이드의 본문에 괄호 없이 적힌 곳이 있어도 장에서는 이 꼴로 씁니다.
- 수식 밖에 보통 글자로 쓰는 단위의 지수는 유니코드 위첨자로 씁니다: `m²`, `m⁻³`, `N/A²`. `m\(^2\)` 꼴은 쓰지 않습니다. 단위는 수식 밖에 보통 글자로 쓰고, `\text{}` 안에 가운뎃점(·)을 넣지 않습니다(빨간 글자가 됩니다).
- `\betaR`처럼 그리스 글자 명령에 다음 글자가 붙으면 KaTeX가 오류 없이 빨간 글자로 찍습니다. `\beta R`로 띄웁니다.

### 5-9. 용어

- 용어는 한국물리학회 물리학 용어집을 기준으로 합니다. 처음 나올 때 영어를 함께 적습니다: `<span class="term">표피 두께</span> <span class="en">(skin depth)</span>`.
- 사람 이름은 외래어 표기법을 따르고, 두 사람의 이름을 이을 때는 하이픈을 씁니다(비오-사바르, 크라머스-크로니히, 리에나르-비헤르트). 한 사람의 이름은 붙여 씁니다.
- **Lorentz와 Lorenz는 다른 사람입니다.** H. A. Lorentz(네덜란드)는 **로런츠**: 로런츠 힘, 로런츠 변환, 로런츠 진동자, 로런츠 인자, 아브라함-로런츠 방정식, 헤비사이드-로런츠 단위. L. V. Lorenz(덴마크)는 **로렌츠**: 로렌츠 게이지, 로렌츠 조건. 굴절률의 식은 둘의 이름을 함께 써서 "로런츠-로렌츠 식"입니다. 본문에서 처음 쓸 때 한 번 밝힙니다(1장 6절).
- **앞 책의 용어를 그대로 잇습니다.** 특히: 고유값(고윳값이 아님), 대각합(trace는 언제나), 범함수, 지수(index), 원천(source), 관측점·원천점, 그린 함수, 기본해, 지연·선행 그린 함수, 영상법, 변수 분리, 구면 조화 함수, 덧셈 정리, 다중극 전개, 쌍극자·사중극, 분산 관계, 인과율, 주값, 정상 위상, 미분 형식, 쐐기곱, 외미분, 호지 별, 게이지 퍼텐셜, 게이지 변환, 장 세기, 반변·공변, 빠르기(rapidity), 고유 시간, 4-벡터, 최소 결합, 편극률, 정규화(regularization)와 규격화(normalization), 자르기(cutoff), 재규격화, 결합 상수, 유효 장론.
- 이 책이 새로 더하는 용어입니다. 여러 에이전트가 같은 말을 다르게 쓰지 않도록 아래로 통일합니다.

| 영어 | 이 책의 용어 | 영어 | 이 책의 용어 |
|---|---|---|---|
| charge conservation | 전하 보존 | continuity equation | 연속 방정식 |
| displacement current | 변위 전류 | electromotive force (emf) | 기전력 |
| scalar / vector potential | 스칼라 / 벡터 퍼텐셜 | gauge condition | 게이지 조건 |
| Poynting vector / theorem | 포인팅 벡터 / 정리 | Maxwell stress tensor | 맥스웰 응력 텐서 |
| field momentum | 장의 운동량 | radiation pressure | 복사압 |
| boundary-value problem | 경계값 문제 | uniqueness theorem | 유일성 정리 |
| Dirichlet / Neumann condition | 디리클레 / 노이만 조건 | grounded conductor | 접지된 도체 |
| induced charge | 유도 전하 | image charge | 영상 전하 |
| capacitance (coefficients) | 전기 용량 (용량 계수) | relaxation method | 완화법 |
| method of moments | 모멘트법 | wedge / edge singularity | 쐐기 / 모서리 특이성 |
| multipole moment | 다중극 모멘트 | contact term | 접촉 항 |
| polarization (of matter) | 편극 | polarization (of a wave) | 편광 |
| bound / free charge | 속박 / 자유 전하 | electric displacement | 전기 변위 |
| permittivity / susceptibility | 유전율 / 감수율 | permeability | 투자율 |
| dielectric | 유전체 | depolarization factor | 감극 인자 |
| local field | 국소장 | Clausius–Mossotti relation | 클라우지우스-모소티 관계 |
| magnetization | 자화 | bound current | 속박 전류 |
| magnetic scalar potential | 자기 스칼라 퍼텐셜 | magnetic shielding | 자기 차폐 |
| diamagnet / paramagnet / ferromagnet | 반자성체 / 상자성체 / 강자성체 | hysteresis | 이력 |
| self / mutual inductance | 자체 / 상호 인덕턴스 | motional emf | 운동 기전력 |
| quasistatic approximation | 준정적 근사 | magnetic diffusion | 자기 확산 |
| skin effect / depth | 표피 효과 / 두께 | eddy current | 와전류 |
| surface resistance / impedance | 표면 저항 / 임피던스 | plane wave | 평면파 |
| linear / circular / elliptical polarization | 선 / 원 / 타원 편광 | helicity | 헬리시티 |
| refractive index | 굴절률 | wave impedance | 파동 임피던스 |
| reflectance / transmittance | 반사율 / 투과율 | Brewster angle | 브루스터 각 |
| total internal reflection | 전반사 | evanescent wave | 감쇠파 |
| dispersion | 분산 | anomalous dispersion | 이상 분산 |
| phase / group velocity | 위상 / 군속도 | plasma frequency | 플라스마 진동수 |
| oscillator strength | 진동자 세기 | sum rule | 합 규칙 |
| waveguide | 도파관 | cavity resonator | 공진기 |
| cutoff frequency | 차단 진동수 | guided mode | 도파 모드 |
| quality factor | 품질 인자 (\(Q\)) | attenuation | 감쇠 |
| retarded potential / time | 지연 퍼텐셜 / 지연 시각 | near / intermediate / far zone | 가까운 / 중간 / 먼 영역 |
| radiation zone | 복사 영역 | radiation pattern | 복사 무늬 |
| radiation resistance | 복사 저항 | directivity | 지향성 |
| Larmor formula | 라머 공식 | antenna array | 안테나 배열 |
| scattering cross section | 산란 단면적 | Thomson / Rayleigh scattering | 톰슨 / 레일리 산란 |
| Mie scattering | 미 산란 | extinction | 소광 |
| optical theorem | 광학 정리 | diffraction | 회절 |
| Fraunhofer / Fresnel diffraction | 프라운호퍼 / 프레넬 회절 | Babinet's principle | 바비네 원리 |
| principle of relativity | 상대성 원리 | inertial frame | 관성계 |
| time dilation / length contraction | 시간 팽창 / 길이 수축 | relativity of simultaneity | 동시성의 상대성 |
| aberration | 광행차 | Doppler effect | 도플러 효과 |
| proper time / proper acceleration | 고유 시간 / 고유 가속도 | hyperbolic motion | 쌍곡선 운동 |
| four-current / four-potential | 4-전류 / 4-퍼텐셜 | field-strength tensor | 장 세기 텐서 |
| dual tensor | 쌍대 텐서 | Lorentz invariant | 로런츠 불변량 |
| Thomas precession | 토머스 세차 | action principle | 작용 원리 |
| Lagrangian density | 라그랑지안 밀도 | Noether's theorem | 뇌터 정리 |
| canonical energy–momentum tensor | 정준 에너지-운동량 텐서 | Belinfante symmetrization | 벨린판테 대칭화 |
| Liénard–Wiechert potentials | 리에나르-비헤르트 퍼텐셜 | velocity / acceleration field | 속도 장 / 가속도 장 |
| beaming | 빔 모임 | synchrotron radiation | 싱크로트론 복사 |
| critical frequency | 임계 진동수 | bremsstrahlung | 제동 복사 |
| Cherenkov radiation | 체렌코프 복사 | radiation reaction | 복사 반작용 |
| self-force | 자체 힘 | self-energy | 자체 에너지 |
| electromagnetic mass | 전자기 질량 | bare mass | 맨 질량 |
| mass renormalization | 질량 재규격화 | runaway solution | 폭주 해 |
| preacceleration | 선가속 | Poincaré stress | 푸앵카레 응력 |
| classical electron radius | 고전 전자 반지름 | natural units | 자연 단위 |
| fine-structure constant | 미세 구조 상수 | mass dimension | 질량 차원 |

- 'polarization'은 물질의 **편극**과 파동의 **편광**으로 나누어 씁니다. 'field'는 **장**(전기장, 자기장), 'flux'는 **플럭스**(앞 책과 같음), 'potential'은 **퍼텐셜**입니다("전위"는 전위차를 말할 때만).
- 'reflection coefficient'는 진폭의 비(\(r\))이고 **반사 계수**, 세기의 비(\(R\))는 **반사율**입니다. 양자역학 책은 확률 \(R\)을 "반사 계수"라 불렀으므로 7장이 처음 쓸 때 밝힙니다.
- 새 기호나 용어가 필요하면 쓰기 전에 보고서에 제안하고, 메인 세션이 11-3절에 더합니다. 같은 장 안에서만 쓰는 임시 기호는 그 장에서 정의하고 써도 됩니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

앞 책은 범위 밖 주제를 `callout deep`에 `data-later="em-grad"`를 달아 넘겼습니다(2026-12-25에 `grep`으로 모은 12개). 본문의 "어디에 쓰이나"와 연습문제 끝의 "(→ 『전자기학 (대학원)』 n장)"도 모았습니다. 학부의 가이드가 취소된 학부 전자기학(`em`)으로 넘긴 것(접지 도체, 유전체 구, 영상법의 응용, 가우스·앙페르 법칙의 물리)도 이제 이 책이 받습니다. 아래 표는 **이 책의 어느 장 어느 절이 받는지**입니다. 받는 절은 그 주제를 실제로 다루어야 합니다. 이 책의 장을 쓴 뒤 메인 세션이 앞 책의 콜아웃에 링크를 겁니다.

| 넘긴 곳 | 주제 | 받는 곳 |
|---|---|---|
| 학부 05의 예제들(가우스 법칙, 패러데이 법칙, 변위 전류), 학부 가이드의 `em` 몫 | 가우스·앙페르·패러데이 법칙의 물리 | 1장 2~5절 |
| 학부 17 콜아웃 "경계값 문제의 분업" | 균일한 장 속의 도체 구와 유전체 구(표면값을 물리 조건에서 찾는 문제) | 3장 3절, 4장 5절 |
| 학부 20 본문(구의 영상) | 구 표면의 유도 전하 분포와 그 물리 | 2장 5절 |
| 학부 20 콜아웃 "그린 함수의 부호와 \(4\pi\)" | 잭슨의 관례와의 차이 | 2장 3절 |
| 학부 20 콜아웃 "움직이는 점전하와 복사" | 리에나르-비헤르트 퍼텐셜, \(1/\kappa\) 인자, 가속하는 전하의 \(1/R\) 장 | 14장 1·2절 |
| 학부 20 예제(로런츠 매질)와 합 규칙 | \(\varepsilon_r(\omega)\)의 인과율과 분산 관계 | 7장 5·8절 |
| 학부 22 콜아웃 "장 세기 텐서" | \(F^{\mu\nu}\), 부스트에서 \(\mathbf E\)와 \(\mathbf B\)가 섞임, \(dp^\mu/d\tau = qF^\mu{}_\nu U^\nu\) | 12장 2·4·6절 |
| 대학원 05 예제(\(\mathbf E \mp i\mathbf B\)), 토머스 세차 | 장의 변환과 불변량, 스핀-궤도의 \(\tfrac12\) | 12장 4절, 11장 7절 |
| 대학원 06 콜아웃 | \(A_\mu\)는 쌍대 벡터, \(F_{\mu\nu}\)는 반대칭 \((0, 2)\)형 텐서, 성분의 변환 | 12장 2·4절 |
| 대학원 07 콜아웃(단위)과 본문 | 헤비사이드-로런츠 식의 SI 꼴, 변환표 | 12장 3·7절, 16장 2절 |
| 대학원 07 콜아웃 "다음에 쓰이는 곳" | \(\mathrm dF = 0\), \(\mathrm d\star F = \star J\)를 SI로. 작용 \(\int(-\tfrac12F\wedge\star F + A\wedge\star J)\)에서 에너지-운동량 텐서 | 12장 7절, 13장 2·5절 |
| 대학원 07 문제 `prob-maxwell-action` | 작용의 변분과 게이지 불변 조건 | 13장 2·3절 |
| 대학원 07 식 `eq-motional-emf`, 예제 `ex-punctured-plane-dtheta` | 움직이는 회로의 기전력, 무한 직선 전류와 솔레노이드 바깥의 \(\mathbf A\) | 1장 4절(정리 `thm-flux-rule`)과 6장 1절, 5장 2절 |
| 대학원 12 콜아웃 | 네 그린 함수 가운데 지연을 고르는 근거, 점 쌍극자의 접촉 항 | 9장 1절, 4장 2절(자기 쌍극자는 5장 3절) |
| 대학원 12 예제 `ex-ieps-prescriptions`, 문제 `prob-dipole-contact-term` | 지연 퍼텐셜, 원점까지 포함한 쌍극자의 장 | 9장 1절, 4장 2절 |
| 양자역학 05 콜아웃 | 다중극 모멘트가 회전에서 섞이는 법, 방향 평균 | 4장 1절, 9장 5절 |
| 양자역학 06 콜아웃과 예제 | 전기 쌍극자·자기 쌍극자·전기 사중극 복사의 고전론 | 9장 3·4절 |
| 양자역학 07 예제 | 다중극마다 정해진 패리티 | 9장 5절 |
| 양자역학 08 콜아웃 | 도는 전하가 에너지를 잃는 빠르기, 고전 원자의 붕괴 | 9장 3절, 15장 7절 |
| 양자역학 09 콜아웃, 04 본문 | 4-퍼텐셜, 상대론적 작용, 게이지 불변성에서 전하 보존 | 12장 2절, 13장 1·3절 |
| 양자역학 10 예제(21 cm 선) | 자기 쌍극자 복사 | 9장 4절 |
| 양자역학 12 콜아웃과 예제 | 진동하는 쌍극자의 복사 일률 \(\omega^4\lvert\mathbf p\rvert^2/(12\pi\varepsilon_0c^3)\) | 9장 3절(`eq-dipole-radiated-power`) |

### 6-2. 앞 책과 나누는 법

장마다의 경계는 8절의 **경계** 줄에 있고, 원칙은 넷입니다.

- **수학과 그 증명은 앞 책, 물리와 응용은 이 책입니다.** 벡터 해석의 정리(학부 4~6장), 특수 함수의 성질(12·13장), 변수 분리와 유일성(17장), 그린 함수의 구성과 영상법의 수학(20장), 분산 관계(20장), 텐서와 4-벡터의 정의(22장), 로런츠 군(대학원 수리 5장), 미분 형식(7장), 분포(12장), 정상 위상(15장)은 다시 유도하지 않습니다.
- **학부가 예제로 이미 계산한 것은 다시 계산하지 않고 인용한 뒤 그 위에 쌓습니다.** 쿨롱에서 가우스로(학부 5장), 상자와 구의 변수 분리(17장), 평면·구의 디리클레 그린 함수(20장), 축대칭 다중극과 핵의 사중극(12장), 에어리 무늬(13장), 단일·이중 슬릿(15장), 로런츠 매질의 합 규칙(20장)이 그렇습니다. 이 책은 물리 조건에서 경계값을 찾는 문제, 유도 전하와 힘, 숫자, 수치 풀이를 더합니다.
- **다시 적을 때는 `box math`로 한두 줄**(조건 포함)만 적고 링크합니다. 글자(\(V \to \phi\), \(\phi \to \varphi\), \(2\gamma \to \Gamma\))와 단위(\(c = 1\) → SI)를 바꾸어 쓰면 그 차이를 그 자리에서 밝힙니다.
- **양자역학 책과는 같은 물리를 두 쪽에서 봅니다.** 이 책은 고전 장과 고전 원천을, 양자역학 책은 고전 장 속의 양자 입자를 다룹니다. 겹치는 곳(게이지 변환, 쌍극자 전이와 복사, 광학 정리, 편극률)에서는 식을 다시 유도하되 끝에 대응을 한 문장으로 적고 링크합니다.

### 6-3. 뒤 책이 가져가는 것

뒤 책의 장 번호는 `data/books.js`의 가목차(2026-11-18) 기준이고, 그 책의 정식 기획에서 바뀔 수 있습니다. "어디에 쓰이나"와 "다음에 쓰이는 곳"에는 이 표의 장 번호만 씁니다.

| 이 책의 장 | 가져다 쓰는 책 (장) | 그 책이 가져갈 것 | 나누는 법 |
|---|---|---|---|
| 01 맥스웰 방정식 다시 세우기 | `qft` (4), `relativity` (12, 15), `cm-grad` (13) | 퍼텐셜과 게이지 자유도, 쿨롱 게이지에서 가우스 법칙이 구속 조건이라는 것, 에너지·운동량 밀도 | 게이지장의 양자화는 `qft` 4장. 중력의 게이지(좌표) 자유도와 구속 조건은 `relativity` 12·15장 |
| 02·03 경계값 문제 | `relativity` (9), `asymptotic-safety` (2) | 그린 함수와 고유함수 전개를 실제 경계에 쓰는 법, 유일성 | 곡률 공간의 그린 함수와 열핵은 `asymptotic-safety` |
| 04 다중극과 유전체 | `relativity` (13), `qft` (12, 14) | 다중극 전개와 모멘트의 규격화, 접촉 항, "매질은 장을 가린다"는 그림 | 중력파의 사중극 공식은 `relativity` 13장. 진공 편극을 유전체로 읽는 것은 `qft` 14장 |
| 05·06 정자기, 준정적 장 | `qft` (13), `black-holes` (1) | 자기 모멘트와 \(g\) 인자의 고전적 뜻, 벡터 퍼텐셜, 자기 에너지 | 스핀의 자기 모멘트는 양자역학 9장과 `qft` 14장 |
| 07 평면파와 매질 | `qft` (2, 4, 7, 14), `frg` (4) | 편광과 헬리시티 둘, 응답 함수의 해석성과 분산 관계, 합 규칙 | 스펙트럼 표현과 양자 응답은 `qft`. 통계역학의 응답 함수는 `frg` 1·4장 |
| 08 도파관과 공진기 | `qft` (3, 20) | 상자 속 모드의 셈, 차단과 감쇠파 | 모드를 진동자로 양자화하는 것은 `qft` 3·4장 |
| 09 국소 원천의 복사 | `relativity` (12, 13), `qft` (3, 6) | 지연 그린 함수와 복사 영역, 다중극 복사의 차수 세기(쌍극자가 없으면 사중극) | 선형 중력의 지연 해와 사중극 공식은 `relativity` 12·13장 |
| 10 산란과 회절 | `qft` (6, 12, 13) | 단면적과 진폭, 광학 정리, 톰슨 단면적(콤프턴 산란의 낮은 에너지 극한), 레일리의 \(\omega^4\)(유효 장론의 차원 세기) | 양자 산란은 양자역학 13장과 `qft` 6·13장 |
| 11 특수상대론 | `relativity` (1, 2), `qft` (1, 2, 6), `black-holes` (5) | 공준과 로런츠 변환, 4-벡터와 고유 시간, 4-운동량과 문턱, 쌍곡선 운동(운루 효과의 궤적) | 아래 "11장과 『상대성이론』" |
| 12 공변 전기역학 | `relativity` (2, 7), `qft` (4, 13, 14, 15, 21), `asymptotic-safety` (14) | \(A_\mu\), \(F_{\mu\nu}\), \(\tilde F^{\mu\nu}\), 불변량 \(F^2\)과 \(F\tilde F\), 공변 맥스웰 방정식, 형식 표현 | 비아벨 장 세기는 `qft` 15장. 굽은 시공간은 `relativity` 7장. \(F\tilde F\)와 이상은 `qft` 21장 |
| 13 작용 원리와 에너지-운동량 텐서 | `relativity` (2, 7), `qft` (1, 4, 17), `frg` (22), `asymptotic-safety` (3, 14) | 입자와 장의 작용, 게이지 불변성과 전하 보존, 병진의 뇌터 정리, 정준·대칭 \(T^{\mu\nu}\), \(T^\mu{}_\mu = 0\) | 아래 "13장과 뒤 책" |
| 14 움직이는 전하의 복사 | `relativity` (13), `qft` (13), `black-holes` (5) | 리에나르-비헤르트 장, 빔 모임, 낮은 진동수 극한(적외선 문제의 고전판) | 무른 광자의 적외선 발산은 `qft` 13·14장 |
| 15 복사 반작용과 고전론의 한계 | `qft` (9, 10, 11, 12, 14), `frg` (6, 10), `asymptotic-safety` (4, 5), `black-holes` (5) | 자체 에너지의 발산, 자르기와 맨 질량, "매개변수가 자르기에 따라 달라진다"는 생각, 고전론이 깨지는 척도, 쌍곡선 운동과 복사 | 로그 발산과 재규격화 조건, 흐르는 결합은 `qft` 9~11·14장. 고정점과 임계면은 `frg` 6장 |
| 16 자연 단위로 넘어가기 | `qft` (전체, 특히 1, 9, 11~15), `relativity` (7), `frg` (6), `asymptotic-safety` (4, 5, 10, 15) | 헤비사이드-로런츠 자연 단위의 식, \(\alpha\)와 \(e\), 질량 차원 세기(\([e]\)와 \([G]\)), 넘기는 표기의 표 | \(d\) 차원의 차원 세기와 관련·무관 연산자는 `qft` 12장, `frg` 6장 |

**11장과 『상대성이론』 1·2장.** 『상대성이론』 1장은 "지수의 위와 아래"를 그림과 숫자로 푸는 직관 수업이고, 2장은 민코프스키 시공간의 인과 구조, 텐서의 일반론, 먼지와 완전 유체의 에너지-운동량 텐서입니다. 이 책의 11장은 그보다 먼저 읽히므로 다음과 같이 나눕니다.

- 11장이 하는 것: 맥스웰 방정식이 갈릴레이 변환과 맞지 않는다는 데서 출발해 상대성 원리(공준 3)를 세우고, 로런츠 변환을 유도하고, 운동학(동시성, 시간 팽창, 길이 수축, 속도 합성, 광행차, 도플러)과 동역학(4-운동량, 충돌, 문턱, 쌍곡선 운동), 토머스 세차를 계산으로 끝냅니다.
- 11장이 하지 않는 것: 지수의 위·아래가 무엇을 뜻하는지의 직관(학부 22장의 규칙을 링크해서 쓰고, "왜"는 `data-later="relativity"`), 인과 구조와 펜로즈 도형, 일반 좌표, 유체의 \(T^{\mu\nu}\).
- 『상대성이론』 2장은 11장을 한 절로 간추린 뒤 그 위에 쌓으면 됩니다. 두 책의 계량, \(U^\mu\), \(p^\mu\), \(\Lambda\)의 관례는 같습니다(5-6절).

**13장과 뒤 책.** 에너지-운동량 텐서는 세 책이 다룹니다.

- 이 책 13장: 전자기장과 점전하의 계에서 정준 텐서를 뇌터 정리로 얻고, 그것이 대칭도 게이지 불변도 아님을 보인 뒤 벨린판테의 방법으로 대칭 텐서를 만들어 \(u\), \(\mathbf S\), \(\mathsf T_{ij}\)와 맞춥니다. 뇌터 정리는 **1계 도함수까지 든 라그랑지안 밀도와 시공간 병진**에 대해서만 증명합니다.
- `qft` 1장: 임의의 장, 내부 대칭과 뇌터 전류, 로런츠 대칭과 각운동량 텐서의 일반론. 이 책의 13장을 "벡터장의 예"로 링크합니다.
- `relativity` 2·7장: 유체의 \(T^{\mu\nu}\), 그리고 계량에 대한 변분 \(T_{\mu\nu} = -\tfrac{2}{\sqrt{-g}}\,\delta S/\delta g^{\mu\nu}\). 이 책은 그 정의를 13장 5절의 `callout deep`으로 진술하고, 맥스웰 작용에 대해 같은 텐서가 나온다는 것을 연습문제(평평한 계량 근처의 1차 변분)로 확인하는 데까지 합니다.

### 6-4. 링크를 걸 때

- 이 책에서 앞 책으로: 0절의 꼴. 번호 없이 이름으로 씁니다.
- 뒤 책의 장에서 이 책으로: `<a href="../../em-grad/chapters/ch13.html#eq-maxwell-stress-energy">전자기학 (대학원) 13장의 에너지-운동량 텐서</a>`.
- 이 책에서 뒤 책으로는, 그 책의 장이 쓰인 뒤에만 링크를 겁니다. 그 전에는 `callout deep`에 `data-later="책-id"`만 달아 둡니다.
- 이 책의 `id`는 뒤 책이 링크하는 약속입니다. 장을 `draft`로 올린 뒤에는 `id`를 지우거나 바꾸지 않습니다.
- 앞 책의 관례와 다른 것을 쓰게 되면(예: 수동 부스트, \(\Gamma = 2\gamma\)) 이 책 쪽에서 차이를 밝힙니다. 앞 책은 고치지 않습니다.

## 7. 실험

이 책에서 "직접 해 보는" 몫은 **코드 상자**가 맡습니다. 인터랙티브 실험(`assets/sims/`)은 움직여 봐야 감이 오는 곳에만 넣고, 없어도 장이 성립하게 씁니다.

- 장을 쓰는 에이전트는 실험 코드를 쓰지 않습니다. **이미 구현된 실험**은 `<div data-sim="efield"></div>`처럼 넣을 수 있습니다. 아직 없는 실험은 정적인 그림을 넣고 그 뒤에 `<!-- sim: image-charges -->`처럼 주석으로 자리만 표시합니다.
- `books.js`의 `sims`에는 구현된 실험만 넣습니다. 새 실험은 `assets/sims/phys.js`에 등록하고, 쓰기 전에 [`docs/SIM-PITFALLS.md`](../../docs/SIM-PITFALLS.md)를 읽습니다(단계는 10-1절). 엔진은 다른 세션이 고치는 중이므로 이번 집필에서는 새 실험을 만들지 않습니다.
- 구현된 실험은 2026-12-25에 `assets/sims/phys.js`에서 확인했습니다(`math.js`에는 이 책이 쓸 것이 없습니다). `efield`, `waves`, `double-slit`, `oscillator`는 `data-preset`을 읽지 않고, 예시는 실험 안의 단추로 고릅니다.

| 장 | 실험 (`id`) | 바꾸는 값 | 보는 것 | 상태 |
|---|---|---|---|---|
| 01, 02, 04 | 점전하의 전기장 (`efield`. 예시: 쌍극자, 같은 부호, 사중극, 크기가 다른 두 전하) | 전하의 위치 | 전기력선과 등전위선, 장이 0인 점, 다중극의 먼 모양 | 구현됨 |
| 07, 08 | 파동의 중첩 (`waves`. 예시: 정상파, 맥놀이, 보강·상쇄 간섭) | 진폭, 진동수 비, 방향 | 반사파와 만드는 정상파(7장 3절), 군속도와 맥놀이(7장 7절) | 구현됨 |
| 07, 10, 15 | 강제 진동과 공명 (`oscillator`) | 구동 진동수, 감쇠 | 로런츠 진동자의 진폭과 위상이 공명을 지나며 바뀌는 모습 | 구현됨 |
| 10 | 이중 슬릿 간섭 (`double-slit`) | 파장, 슬릿 간격과 폭 | 프라운호퍼 회절의 무늬 | 구현됨 |
| 02 | 영상 전하 (`image-charges`) | 전하의 위치, 평면·구 | 유도 전하 밀도와 영상 전하가 따라 움직임 | 후보 (우선) |
| 03 | 격자 완화 (`laplace-relax`) | 경계의 퍼텐셜, 완화 계수 | 반복마다 퍼텐셜이 퍼지는 모습 | 후보 |
| 07 | 프레넬 반사 (`fresnel`) | 입사각, 굴절률 | \(R_s\), \(R_p\), 브루스터 각, 전반사의 감쇠파 | 후보 |
| 08 | 도파 모드 (`waveguide-modes`) | 모드 번호, 진동수 | 단면의 장 무늬, 차단 아래에서 감쇠 | 후보 |
| 09 | 쌍극자 복사 (`dipole-radiation`) | 진동수, 시각 | 가까운 영역의 장선이 끊겨 나가 복사가 되는 모습 | 후보 (우선) |
| 11, 12 | 움직이는 전하의 장 (`moving-charge-field`) | \(\beta\) | 장선이 가로 방향으로 몰림, 갑자기 멈춘 전하의 꺾인 장선 | 후보 |
| 14 | 싱크로트론 빔 (`synchrotron-beam`) | \(\gamma\) | 복사 무늬가 \(1/\gamma\)의 원뿔로 모임, 관측자가 받는 펄스 | 후보 (우선) |
| 15 | 맨 질량의 흐름 (`bare-mass-flow`) | 자르기 반지름 \(a\) | \(m_0(a)\)가 0을 지나 음수가 되고 폭주 해가 생기는 자리 | 후보 |

## 8. 장별 정보

장을 병렬로 쓰기 위한 정보입니다. 장을 맡은 에이전트는 자기 장의 항목과 선수 장의 항목을 읽습니다.

- **절**: 장 파일의 `<h2>` 제목입니다. `books.js`의 `desc`와 같습니다. 괄호 안은 그 절이 다룰 것입니다.
- **선수 장**: 굵게 쓴 장은 결과에 크게 기대는 장이고, 그 장이 끝난 뒤에 쓰기 시작합니다(10-3절의 묶음). 굵지 않은 장은 8절의 계획 `id`로 링크만 겁니다. 앞 책의 `id`는 0절 표에 있습니다.
- **`id`**: 이 장이 만드는 미리 정한 `id`입니다. 모두 만들고 이름을 바꾸지 않습니다(4-4절).
- **손 계산·코드**: `→`의 왼쪽이 손 계산, 오른쪽이 그것을 다시 계산하고 넓히는 코드입니다. **기대 값은 기획 때 `python3`로 계산한 것**입니다(9절). "확인 필요"라고 적은 값은 기획 때 계산하지 않았거나 문헌 값입니다.
- **증명 수준**: 1-3절의 **B와 C만** 적습니다. 여기에 없는 유도는 모두 A(완전 유도)이고, 앞 책이 증명한 정리는 링크입니다.
- **경계**: 이 장에서 하지 않는 것, 다른 장·다른 책과 나누는 법입니다. 앞 책에서 받을 것은 6-1절, 뒤 책이 가져갈 것은 6-3절 표에 있습니다.
- **증명·유도 중심**: "예"인 장은 CLAUDE.md 4-4절에 따라 검토를 한 단계 올립니다(fable/high → fable/xhigh).

**꿰는 예 A: 껍질 전자.** 전하 \(e\)가 반지름 \(a\)의 구 껍질에 고르게 퍼져 있습니다(5-7절). 아래 숫자는 1·12·13·15·16장이 함께 씁니다. 기획 때 CODATA 2022 값으로 계산했습니다.

| 자르기 반지름 \(a\) | \(a_0\) | \(\bar\lambda_C\) | \(r_e\) | \(c\tau_0 = \tfrac23r_e\) | \(10^{-18}\) m |
|---|---|---|---|---|---|
| \(a\) (m) | \(5.2918\times10^{-11}\) | \(3.8616\times10^{-13}\) | \(2.8179\times10^{-15}\) | \(1.8786\times10^{-15}\) | \(10^{-18}\) |
| 장 에너지 \(U(a) = e^2/(8\pi\varepsilon_0a)\) | 13.6057 eV (\(= \mathrm{Ry}\)) | 1.86447 keV | 0.255499 MeV | 0.383249 MeV | 719.982 MeV |
| \(U/(m_ec^2)\) | \(2.6626\times10^{-5}\) (\(= \alpha^2/2\)) | \(3.6487\times10^{-3}\) (\(= \alpha/2\)) | \(\tfrac12\) | \(\tfrac34\) | 1408.97 |
| 전자기 질량 \(m_{\mathrm{em}}/m_e = c\tau_0/a\) | \(3.5501\times10^{-5}\) | \(4.8649\times10^{-3}\) (\(= 2\alpha/3\)) | \(\tfrac23\) | 1 | 1878.63 |
| 맨 질량 \(m_0/m_e = 1 - c\tau_0/a\) | 0.999964 | 0.995135 | \(\tfrac13\) | 0 | \(-1877.63\) |
| 양자 결과 \(\dfrac{3\alpha}{2\pi}\ln\dfrac{\bar\lambda_C}{a}\) (15장 5절, 진술) | — | 0 | 0.017143 | 0.018556 | 0.044821 |

- 속도 \(\beta\)로 움직이는 껍질의 바깥 장이 가진 에너지와 운동량(기획 때 수치 적분으로 확인): \(\mathcal E_{\text{장}}/U = \gamma(1 + \beta^2/3)\), \(P_{\text{장}}c/U = \tfrac43\gamma\beta\). \(\beta = 0.6\)이면 1.4와 1.0이고 \(\mathcal E^2 - P^2c^2 = 0.96\,U^2 \ne U^2\)입니다(4-벡터가 아님 → 13장 7절).
- 맨 질량이 0이 되는 반지름 \(a = c\tau_0\)가 껍질 모형에서 폭주 해가 생기기 시작하는 반지름과 같습니다(15장 5절, 기획 때 특성 방정식의 근으로 확인).
- 양자 결과의 줄은 \(\delta m/m = (3\alpha/2\pi)\ln(\Lambda/m_e)\)에 \(\Lambda = \hbar/(ac)\)를 넣은 값입니다. 이 식은 기획 때 유도하지 않은 **문헌의 진술**입니다(V. Weisskopf 1939의 결과로 알려짐). 15장 집필자가 출처를 확인하고, 유한한 상수항은 자르는 방법에 달렸다는 것을 함께 적습니다.

**꿰는 예 B: 편극률 하나로 요약되는 작은 물체.** 균일한 장 \(\mathbf E_0\)(또는 \(\mathbf H_0\)) 속에서 쌍극자 \(\mathbf p = \alpha_{\mathrm e}\mathbf E_0\)가 유도됩니다.

| 물체 | 결과 | 숫자 | 쓰는 장 |
|---|---|---|---|
| 반지름 \(a\)의 도체 구 | \(\alpha_{\mathrm e} = 4\pi\varepsilon_0a^3\), \(\sigma = 3\varepsilon_0E_0\cos\theta\), 극에서 장이 \(3E_0\) | | 2, 3 |
| 유전체 구 | \(\alpha_{\mathrm e} = 4\pi\varepsilon_0a^3\dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}\), 안의 장 \(\dfrac{3}{\varepsilon_r + 2}\mathbf E_0\) | \(\varepsilon_r = \tfrac94\): \(\tfrac{5}{17} = 0.294118\), \(\tfrac{12}{17} = 0.705882\) | 4, 7, 10 |
| 자성체 구 | \(\mathbf B_{\text{안}} = \dfrac{3\mu_r}{\mu_r + 2}\mathbf B_0\), \(\alpha_{\mathrm m} = 4\pi a^3\dfrac{\mu_r - 1}{\mu_r + 2}\). 완전 반자성(\(\mu_r \to 0\)): \(\alpha_{\mathrm m} = -2\pi a^3\) | \(\mu_r = 100\): 2.941176 | 5 |
| 진동하는 \(\mathbf H_0e^{-i\omega t}\) 속의 도체 구 | \(\alpha_{\mathrm m} = -2\pi a^3\Big[1 - \dfrac{3}{(ka)^2} + \dfrac{3\cot ka}{ka}\Big]\), \(k = (1 + i)/\delta\) | \(a/\delta = 1, 3, 10\): \(\alpha_{\mathrm m}/(2\pi a^3) = -0.024411 + 0.128454i\), \(-0.496919 + 0.335023i\), \(-0.850000 + 0.135000i\) | 6 |
| 작은 유전체 구의 레일리 산란 | \(\sigma_{\mathrm{sc}} = \dfrac{8\pi}{3}k^4a^6\Big(\dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}\Big)^2\) | \(a = 20\) nm, 진공 파장 500 nm, \(\varepsilon_r = \tfrac94\): \(ka = 0.251327\), \(\sigma_{\mathrm{sc}} = 1.15659\times10^{-18}\) m², \(Q_{\mathrm{sc}} = 9.20387\times10^{-4}\). 미 급수의 정확한 값 \(9.24097\times10^{-4}\) | 10 |
| 탄성력으로 묶인 전자(로런츠 진동자), 공명 파장 589.0 nm | \(\alpha_{\mathrm e}(\omega)\)는 5-4절. \(\Gamma_{\mathrm{rad}} = \omega_0^2\tau_0\) | \(\omega_0 = 3.19805\times10^{15}\) rad/s, \(\omega_0\tau_0 = 2.0040\times10^{-8}\), \(\Gamma_{\mathrm{rad}} = 6.4090\times10^7\) s⁻¹(\(1/\Gamma_{\mathrm{rad}} = 15.60\) ns), \(\alpha_{\mathrm e}(0)/(4\pi\varepsilon_0) = r_ec^2/\omega_0^2 = 2.4763\times10^{-29}\) m³, 공명 단면적 \(3\lambda_0^2/(2\pi) = 1.6564\times10^{-13}\) m², 고전 선폭 \(2\pi c\tau_0 = 1.1804\times10^{-14}\) m(파장에 무관) | 7, 9, 10, 15 |

- 589 nm는 나트륨 D선에 가까운 값으로 고른 모형의 숫자입니다. 나트륨의 측정된 수명(약 16 ns)과 편극률은 집필자가 문헌에서 확인하고 견줍니다("확인 필요").

### 1부 정전기와 경계값 문제

#### 01 맥스웰 방정식 다시 세우기

- **절**: 전하, 전류, 로런츠 힘 · 쿨롱 법칙과 가우스 법칙 · 정상 전류와 앙페르 법칙 · 패러데이의 유도 법칙 · 변위 전류와 맥스웰 방정식 · 퍼텐셜과 게이지 · 장의 에너지와 운동량 · SI 단위와 상수 · 점전하의 장 에너지
- **선수 장**: 없음. 학부 04·05·06·22. 대학원 수리 7·9장은 링크만
- **세우는 순서**(이 장의 뼈대입니다):
  1. 1절: 전하와 전류를 정의하고 **전하 보존을 실험 사실로** 받습니다(연속 방정식은 그 국소 꼴). 공준 1(`post-lorentz-force`)을 세웁니다. 이 식이 \(\mathbf E\)와 \(\mathbf B\)를 재는 법을 정합니다.
  2. 2~4절: 세 실험 법칙을 차례로 받아 미분형으로 옮깁니다. **쿨롱 법칙**(역제곱과 중첩) → \(\nabla\cdot\mathbf E = \rho/\varepsilon_0\), \(\nabla\times\mathbf E = 0\)(유도는 학부 5장 `ex-coulomb-to-gauss`를 링크하고 결과와 물리만). **비오-사바르 법칙**(정상 전류) → \(\nabla\cdot\mathbf B = 0\), \(\nabla\times\mathbf B = \mu_0\mathbf J\)(이 유도는 이 장에서 펼침). **패러데이의 실험** → \(\nabla\times\mathbf E = -\partial_t\mathbf B\). 각 법칙에 "실험 사실로 받아들인다"는 꼬리표를 붙이고, 얼마나 정밀하게 확인되었는지 한 문장을 적습니다(역제곱 법칙의 검증과 광자 질량의 한계는 "확인 필요").
  3. 5절: 정상 전류의 앙페르 법칙이 전하 보존과 어긋남을 보이고 변위 전류를 더합니다. **"이것이 유일한 고침은 아니고 가장 단순한 고침이며, 옳다는 근거는 전자기파의 예측"**이라고 밝힙니다. 공준 2(`post-maxwell-equations`)를 세웁니다.
  4. 방향을 뒤집습니다. 공준 2에서 전하 보존, 쿨롱 법칙, 비오-사바르 법칙, 패러데이의 플럭스 규칙, 경계면의 건너뜀 조건, 파동 방정식과 \(c = 1/\sqrt{\mu_0\varepsilon_0}\)이 **정리로** 나옵니다.
  5. 6~9절: 퍼텐셜과 게이지, 보존 법칙, 단위, 그리고 껍질 전자의 장 에너지(\(\alpha\)와 상수를 8절에서 세운 뒤에 씀).
- **`id`**: 공준 `post-lorentz-force` `post-maxwell-equations`. 연속 방정식 `eq-charge-continuity`, 쿨롱 법칙(실험) `eq-coulomb-law`, 가우스 법칙 `thm-gauss-law`, 비오-사바르 법칙(실험) `eq-biot-savart-law`, 앙페르 법칙 `thm-ampere-law`, 패러데이 법칙 `eq-faraday-law`, 플럭스 규칙 `thm-flux-rule`, 맥스웰 방정식의 미분형 `eq-maxwell-differential`, 적분형 `eq-maxwell-integral`, 공준에서 전하 보존 `thm-charge-conservation`, 진공의 건너뜀 조건 `eq-jump-conditions-vacuum`, 파동 방정식과 광속 `eq-vacuum-wave-speed`, 퍼텐셜 `def-em-potentials`, 게이지 변환 `eq-gauge-transformation-fields`, 로렌츠 게이지 `def-lorenz-gauge`, 쿨롱 게이지 `def-coulomb-gauge`, 퍼텐셜의 파동 방정식 `eq-potential-wave-equations`, 장의 에너지 밀도 `def-field-energy-density`, 포인팅 벡터 `def-poynting-vector`, 포인팅 정리 `thm-poynting`, 장의 운동량 밀도 `def-field-momentum-density`, 맥스웰 응력 텐서 `def-maxwell-stress-tensor`, 운동량 보존 `thm-field-momentum-conservation`, 껍질 전자의 장 에너지 `eq-shell-field-energy`, 진공 임피던스 `eq-vacuum-impedance`
- **대표 계산**: 비오-사바르 법칙에서 \(\nabla\cdot\mathbf B = 0\)과 앙페르 법칙을 유도 · 충전 중인 평행판 축전기에서 변위 전류가 만드는 자기장과 옆면으로 들어오는 포인팅 플럭스 · 껍질 전자의 장 에너지 \(U(a)\)와 \(a \to 0\)의 발산(꿰는 예 A의 첫 줄)
- **손 계산·코드**: `calc-capacitor-displacement-current`(반지름 \(R = 5\) cm인 원형 평행판에 \(I = 1\) A: 판 사이 \(B(s) = \mu_0Is/(2\pi R^2)\), 가장자리에서 4.000 μT. 변위 전류 밀도 127.3 A/m², \(dE/dt = 1.438\times10^{13}\) V/(m·s). 곡면을 달리 잡아도 같은 값) → `code-maxwell-residual`(SymPy로 `div`, `curl`을 짜서 이 준정적 장을 네 방정식에 넣음: 셋은 정확히 0, 패러데이 법칙의 잔차는 \((\omega s/c)^2\) 차수. 진동하는 정확한 해 \(E_z \propto J_0(\omega s/c)\)의 급수 첫 보정과 맞음을 확인. \(J_0\)의 첫 영점 \(\omega R/c = 2.404826\)이 8장의 공진기라는 것을 예고. 넓히기: 평면파, 균일하게 대전된 공) · `calc-shell-field-energy`(꿰는 예 A의 \(U(a)\) 줄: \(a = a_0\)에서 13.6057 eV, \(a = r_e\)에서 \(m_ec^2/2 = 0.255499\) MeV) → `code-field-energy-integral`(에너지 밀도를 수치 적분해 껍질 \(\tfrac12\), 고르게 찬 공 \(\tfrac35\)(단위 \(e^2/(4\pi\varepsilon_0a)\))를 확인. 저항 도선의 옆면으로 들어오는 포인팅 플럭스이 \(I^2R\)임을 SymPy로 확인)
- **증명 수준**: C — 역제곱 법칙의 정밀 검증과 광자 질량, 자기 단극이 있을 때의 맥스웰 방정식, 숨은 운동량
- **예제·문제의 방향**: 무한 직선·평면·공의 장(대칭과 가우스 법칙), 무한 솔레노이드와 토로이드(앙페르 법칙), 나란한 두 선전하가 함께 움직일 때 자기력과 전기력의 비 \(v^2/c^2\)(구리 도선의 표류 속력으로 숫자. 12장 1절이 다시 봄), 움직이는 막대와 변하는 자기장의 기전력(플럭스 규칙이 통하는 범위), 균일한 \(\mathbf B\)의 두 게이지, 쿨롱 게이지에서 \(\phi\)가 순간적으로 정해지는데도 장은 인과적인 까닭(진술과 출처), 햇빛의 복사압(1361 W/m²에서 4.54 μPa), 정전기장과 정자기장이 겹친 곳의 장 운동량과 각운동량. `[코드]` 주어진 장이 진공의 해인지 판정. (→ 『양자장론』 4장) 쿨롱 게이지에서 독립인 자유도는 둘
- **경계**: **경계값 문제를 풀지 않습니다**(2·3장). 다중극(4장), 매질 속의 \(\mathbf D\)·\(\mathbf H\)(4·5장. 공준 2는 모든 전하와 전류를 원천으로 삼는 진공의 방정식이고, 매질의 식은 거기서 유도됨을 한 문단으로 예고), 벡터 퍼텐셜의 계산과 자기 쌍극자(5장), 인덕턴스와 준정적 근사(6장), 평면파의 편광과 반사(7장), 지연 해(9장), 공변 형식(12장)은 하지 않습니다. 이 장의 예는 대칭이 높은 배치(무한 직선, 평면, 구, 솔레노이드, 평행판)로 한정합니다. 1~10장은 \(\mathbf p = m\mathbf v\)이고 상대론은 11장부터입니다. 8절은 SI의 구조(2019년 개정, \(\mu_0\)가 측정값)까지이고 다른 단위계는 16장입니다. **기준 장**입니다(10-3절)
- **증명·유도 중심**: 아니오

#### 02 정전기의 경계값 문제

- **절**: 도체와 정전기 문제의 꼴 · 유일성 정리와 톰슨 정리 · 그린 정리와 그린 함수 · 영상법: 평면 · 영상법: 구와 원기둥 · 전기 용량과 정전 에너지 · 수치 풀이: 완화법과 모멘트법
- **선수 장**: **01**. 학부 05·17·18·20
- **`id`**: 도체의 정전 평형 `def-conductor-equilibrium`, 표면의 장과 압력 `eq-conductor-surface-field`, 정전 에너지 `eq-electrostatic-energy`, 유일성(도체가 있는 꼴) `thm-uniqueness-conductors`, 톰슨 정리 `thm-thomson`, 디리클레·노이만 그린 함수 `def-dirichlet-green-function`, 푸아송 방정식의 그린 풀이 `eq-green-solution-poisson`, 그린 상반 정리 `thm-green-reciprocation`, 평면의 영상과 유도 전하 `eq-plane-induced-charge`, 영상 힘과 에너지의 \(\tfrac12\) `eq-image-force-plane`, 구의 영상 전하 `eq-sphere-image-charge`, 구의 유도 전하 밀도 `eq-sphere-induced-charge`, 균일한 장 속의 도체 구(영상의 극한) `ex-conducting-sphere-images`, 도체 구의 편극률 `eq-conducting-sphere-polarizability`, 용량 계수 `def-capacitance-coefficients`, 용량 계수의 대칭성 `thm-capacitance-symmetric`, 완화법의 갱신 `eq-relaxation-update`, 모멘트법의 연립방정식 `eq-moment-method-system`
- **대표 계산**: 접지된 구 앞의 점전하(유도 전하 분포, 힘, 한 일) · 톰슨 정리(도체 위의 전하는 에너지가 최소가 되게 퍼진다)의 증명 · 정사각 도체판과 정육면체의 전기 용량을 모멘트법으로
- **손 계산·코드**: `calc-image-sphere-induced-charge`(반지름 \(a\), 전하 \(q\)가 중심에서 \(d = 2a\): 영상 \(q' = -q/2\), 위치 \(a/2\). 유도 전하의 합 \(-q/2\). 가까운 극과 먼 극의 \(\sigma a^2/q = -0.238732\), \(-0.008842\). 끄는 힘 \(\tfrac29\,q^2/(4\pi\varepsilon_0a^2)\)) → `code-image-sphere-check`(\(\sigma\)를 구 위에서 구적해 합 \(-0.500000\), 표면 압력 \(\sigma^2/(2\varepsilon_0)\)을 적분한 힘 0.222222. 넓히기: 절연된 구, 두 구의 영상 급수) · `calc-relaxation-nine-points`(한 변만 \(\phi = 1\)인 정사각형, 안쪽 격자점 3×3: 연립방정식을 대칭으로 줄여 풀면 위에서부터 \(\tfrac37, \tfrac{59}{112}, \tfrac37\) / \(\tfrac3{16}, \tfrac14, \tfrac3{16}\) / \(\tfrac1{14}, \tfrac{11}{112}, \tfrac1{14}\). 가운데 \(\tfrac14\)은 중첩으로 정확한 값) → `code-laplace-relaxation`(야코비와 SOR. 65×65 격자에서 가운데 0.250000, 학부 17장의 급수 해와 비교: 정확한 값 \((x, y) = (\tfrac14, \tfrac12)\)에서 0.182028, \((\tfrac12, \tfrac14)\)에서 0.095414(\(\phi = 1\)인 변이 \(y = 1\)). 격자 오차가 \(h^2\)로 줆) · `calc-square-plate-one-panel`(변 \(a\)인 정사각판을 조각 하나로: 고르게 대전된 정사각형 중심의 퍼텐셜 \(4\ln(1 + \sqrt2)\,\sigma a/(4\pi\varepsilon_0)\)에서 \(C/(4\pi\varepsilon_0a) = 1/(4\ln(1 + \sqrt2)) = 0.283648\)) → `code-capacitance-moments`(조각 \(N \times N\)개, 조각의 퍼텐셜은 직사각형의 닫힌 식. 고른 격자 \(N = 16\): 0.359254. 가장자리로 촘촘해지는 코사인 격자 \(N = 16\): 0.365472, \(N = 24\): 0.366190. 정육면체는 면마다 \(n \times n\), 코사인 격자 \(n = 8\)(조각 384개): 0.659670, \(n = 12\): 0.660310. 0.2초 안쪽)
  - 문헌 값: 정육면체 \(0.660\,678 \times 4\pi\varepsilon_0a\)(1-5절), 정사각판 \(0.36679 \times 4\pi\varepsilon_0a\)(F. H. Read의 두 값, arXiv:0805.1462 (v1) 표 3에서 확인). 견줄 값: 넓이가 같은 원판 \(8\varepsilon_0a/\sqrt\pi\)는 0.359174, 겉넓이가 같은 구는 0.690988
- **증명 수준**: B·C 없음
- **예제·문제의 방향**: 속 빈 도체의 차폐(유일성), 평면 앞 전하를 무한히 멀리 옮기는 일(영상 에너지의 \(\tfrac12\)), 직각으로 만나는 두 평면, 선전하와 원기둥, 나란한 두 도선의 전기 용량(학부 18장 `eq-two-wire-capacitance`와 대조), 상반 정리로 구하는 유도 전하, 일정한 \(Q\)와 일정한 \(V\)에서의 힘. `[코드]` 직사각판의 전기 용량이 변의 비에 따라 변하는 모습. (→ 3장) 그린 함수를 고유함수로 전개
- **경계**: 변수 분리와 고유함수 전개는 3장, 유전체 경계의 영상은 4장입니다. 5절의 "균일한 장 속의 도체 구"는 먼 두 전하의 영상으로 얻고, 3장 3절이 르장드르 급수로 다시 얻습니다(같은 `eq-conducting-sphere-polarizability`를 링크). 그린 함수의 정의와 평면·구의 \(G_D\)는 학부 20장이 만들었으므로 인용하고, 이 장은 유도 전하·힘·에너지와 수치 풀이를 맡습니다. 3절에서 잭슨의 그린 함수 관례와의 차이를 표나 `callout warn`으로 밝힙니다
- **증명·유도 중심**: 아니오

#### 03 직교 함수 전개

- **절**: 직교 좌표의 상자 · 쐐기와 모서리의 특이성 · 축대칭 문제와 르장드르 급수 · 구면 조화 함수와 덧셈 정리 · 원통 좌표와 베셀 함수 · 그린 함수의 고유함수 전개 · 대전된 도체 원판
- **선수 장**: **02**. 학부 12·13·16·17·20
- **`id`**: 상자 속 퍼텐셜의 이중 급수 `eq-box-double-series`, 쐐기의 해와 모서리 지수 `eq-wedge-solution` `thm-edge-singularity`, 축대칭 일반해에서 계수 정하기 `eq-legendre-coefficients`, 균일한 장 속의 도체 구(급수) `ex-conducting-sphere-legendre`, 두 반구 `ex-hemispheres-potential` `eq-hemispheres-series`, 축 위의 값으로 온 공간의 해를 정하는 법 `thm-axis-continuation`, 구면 조화 함수로 쓴 경계값 문제 `eq-sphere-dirichlet-ylm`, 원통의 푸리에-베셀 해 `eq-cylinder-bessel-series`, 자유 공간 그린 함수의 구면 전개 `eq-free-green-spherical`, 구 바깥의 디리클레 그린 함수 전개 `eq-sphere-green-expansion`, 두 구 껍질 사이의 그린 함수 `eq-shell-green-function`, 원판의 전하 밀도와 전기 용량 `eq-disk-charge-density` `eq-disk-capacitance`
- **대표 계산**: 균일한 장 속의 도체 구를 르장드르 급수로(꿰는 예 B의 첫 줄) · \(\pm V\)인 두 반구의 퍼텐셜 · 쐐기 각 \(\beta\)의 모서리에서 장이 \(s^{\pi/\beta - 1}\)로 변함 · 그린 함수의 \(r_&lt;\), \(r_>\) 구성
- **손 계산·코드**: `calc-hemispheres-coefficients`(안쪽 해 \(\phi = V\sum A_l(r/a)^lP_l\)의 계수 \(A_1 = \tfrac32\), \(A_3 = -\tfrac78\), \(A_5 = \tfrac{11}{16}\), \(A_7 = -\tfrac{75}{128}\). 바깥 축 위의 닫힌 꼴 \(\phi(z) = V\big[1 - (z^2 - a^2)/(z\sqrt{z^2 + a^2})\big]\), \(z = 2a\)에서 \(0.329180\,V\)) → `code-legendre-boundary-fit`(가우스-르장드르 구적으로 임의의 경계값을 \(P_l\)에 사영. 반구의 계수와 축 위의 값을 확인하고, 띠 모양 전극과 균일한 장 속의 구로 넓힘) · `calc-cube-center-potential`(한 면만 \(V\)인 정육면체의 중심: 중첩으로 정확히 \(V/6\). 이중 급수의 첫 항만으로는 \(0.173773\,V\)) → `code-box-series`(이중 급수를 더해 0.166667로 수렴하는 빠르기, 면 가까이에서 느려지는 까닭)
- **증명 수준**: C — 원뿔 끝의 비정수 차수 르장드르 함수, 혼합 경계 조건의 일반론(이중 적분 방정식)
- **예제·문제의 방향**: 모서리 지수와 피뢰침, 고리 전하의 퍼텐셜을 축 위의 값에서(학부 12장 `ex-ring-potential`과 대조), 구 표면에 \(Y_2^m\) 꼴 퍼텐셜, 접지된 원통의 한쪽 뚜껑, 원판의 \(C = 8\varepsilon_0a\)를 2장의 모멘트법 값과 견주기(넓이가 같은 정사각판보다 2% 작음). `[코드]` 쐐기 각을 바꾸며 모서리 지수를 수치 해에서 읽기. (→ 9장) 헬름홀츠 그린 함수의 구면 전개
- **경계**: 특수 함수의 성질과 변수 분리의 절차는 학부 12·13·17장에 링크합니다. 다중극 모멘트의 정의와 에너지는 4장입니다(이 장은 \(1/R\)의 전개를 그린 함수의 재료로만 씀). 헬름홀츠 방정식의 전개는 8~10장입니다. 7절의 원판은 타원체 좌표를 쓰지 않고, 답을 제시한 뒤 그것이 경계 조건을 만족함을 확인하는 길로 갑니다
- **증명·유도 중심**: 아니오

#### 04 다중극과 유전체

- **절**: 다중극 전개: 데카르트와 구면 · 쌍극자와 사중극의 장 · 외부 장 속의 에너지와 힘 · 편극과 전기 변위 · 유전체의 경계값 문제 · 분자 편극률과 클라우지우스-모소티 관계 · 유전체의 에너지와 힘
- **선수 장**: **02**, 03(계획 `id`만). 학부 01·12·22. 대학원 수리 12장은 링크만
- **`id`**: 전기 쌍극자 모멘트 `def-electric-dipole-moment`, 사중극 텐서 `def-quadrupole-tensor`, 데카르트 전개 `eq-multipole-cartesian`, 구면 모멘트와 데카르트 모멘트의 관계 `eq-multipole-spherical-cartesian`, 모멘트의 원점 의존성 `thm-multipole-origin`, 쌍극자의 장과 접촉 항 `eq-electric-dipole-field-contact`, 외부 장 속의 에너지 `eq-multipole-energy`, 쌍극자가 받는 힘과 토크 `eq-dipole-force-torque`, 두 쌍극자의 에너지 `eq-dipole-dipole-energy`, 편극과 속박 전하 `def-polarization` `eq-bound-charge`, 전기 변위 `def-electric-displacement`, 선형 유전체 `def-linear-dielectric`, 유전체 경계 조건 `eq-dielectric-boundary-conditions`, 유전체 평면의 영상 `eq-dielectric-image`, 유전체 구 `ex-dielectric-sphere` `eq-dielectric-sphere-field` `eq-dielectric-sphere-polarizability`, 감극 인자 `def-depolarization-factor`, 국소장 `eq-lorentz-local-field`, 클라우지우스-모소티 관계 `thm-clausius-mossotti`, 유전체의 에너지 `eq-dielectric-energy`
- **대표 계산**: 구면 모멘트 \(q_{lm}\)과 \(\mathbf p\), \(Q_{ij}\)의 관계(5-4절의 다섯 식) · 균일한 장 속의 유전체 구(꿰는 예 B) · 국소장 \(\mathbf E + \mathbf P/(3\varepsilon_0)\)와 클라우지우스-모소티 관계
- **손 계산·코드**: `calc-linear-quadrupole`(\(z = \pm d\)에 \(+q\), 원점에 \(-2q\): \(q = 0\), \(\mathbf p = 0\), \(Q_{33} = 4qd^2\), \(q_{20} = \sqrt{5/(4\pi)}\cdot2qd^2\). 축 위 \(z = 3d\)에서 정확한 퍼텐셜은 사중극 항의 \(\tfrac98\)배) → `code-multipole-expansion`(씨앗을 고정한 점전하 여섯 개의 \(q_{lm}\)과 데카르트 모멘트를 계산해 5-4절의 관계를 확인. 절단 차수 \(L\)의 오차가 \((d/r)^{L+1}\)로 줆) · `calc-dielectric-sphere-field`(\(\varepsilon_r = \tfrac94\): 안의 장 \(\tfrac{12}{17}E_0\), \(\mathbf p = 4\pi\varepsilon_0a^3\cdot\tfrac5{17}\mathbf E_0\), 속박 표면 전하 \(3\varepsilon_0\tfrac5{17}E_0\cos\theta\)) → `code-dielectric-layered-sphere`(껍질을 입힌 구의 경계 조건 4×4 연립방정식. 한 겹의 값과 \(\varepsilon_r \to \infty\)의 도체 극한을 확인) · `calc-lorentz-cavity-lattice`(단순 입방 격자의 가장 가까운 이웃 여섯 쌍극자가 가운데에 만드는 장의 합은 0) → `code-lorentz-local-field`(반지름 30 격자 상수의 구 안에서 합이 0. 바늘 모양과 원판 모양 영역에서는 \(+4\pi/3\), \(-8\pi/3\)(단위 \(p/(4\pi\varepsilon_0d^3)\))으로 다가감: 감극 인자)
  - 숫자: 아르곤의 편극률 \(\alpha_{\mathrm e}/(4\pi\varepsilon_0) = 1.641\times10^{-30}\) m³("확인 필요")를 쓰면 0 ℃·1기압의 기체는 \(\varepsilon_r - 1 = 5.54\times10^{-4}\), 액체(밀도 1.395 g/cm³)는 \(N\alpha_{\mathrm e}/(3\varepsilon_0) = 0.1446\)에서 \(\varepsilon_r = 1.507\)
- **증명 수준**: B — 미시 장의 거시 평균에서 \(\mathbf D\)가 나옴(조건: 분자 크기 ≪ 평균 길이 ≪ 장이 변하는 길이). C — 영구 쌍극자의 방향 편극(랑주뱅. 온도가 필요하므로 식만 빌림), 전기 변형
- **예제·문제의 방향**: 물 분자의 쌍극자 모멘트와 장, 원자핵의 사중극과 장 기울기(학부 12장, 양자역학 6장과 대조), 전하가 0이 아닐 때 쌍극자 모멘트가 원점에 달린 것, 유전체 속의 구형 공동, 유전체 판을 축전기에 끌어들이는 힘(일정 \(Q\)와 일정 \(V\)), 물(\(\varepsilon_r \approx 80\))에서 클라우지우스-모소티가 깨지는 까닭. `[코드]` 타원체의 감극 인자. (→ 7장) 로런츠-로렌츠 식. (→ 『양자장론』 14장) 진공도 전하를 가리는 매질이다
- **경계**: \(\varepsilon_r\)의 진동수 의존과 모형은 7장입니다(이 장은 정적 값). 자화는 5장이 같은 틀로 다룹니다. 접촉 항의 수학은 대학원 수리 12장에 링크하고 SI로 옮겨 씁니다. 다중극 복사는 9장입니다. 수소의 편극률을 양자역학으로 구한 값은 양자역학 10장에 링크만 합니다
- **증명·유도 중심**: 아니오

### 2부 정자기와 준정적 장

#### 05 정자기

- **절**: 정상 전류와 비오-사바르 법칙 · 벡터 퍼텐셜 · 자기 쌍극자 · 자화와 \(\mathbf H\) · 자성체의 경계값 문제 · 영구 자석 · 자기 차폐와 완전 반자성체
- **선수 장**: **01**. 03·04(계획 `id`만). 학부 05·11·12. 대학원 수리 7·9·12장은 링크만
- **`id`**: 정상 전류의 조건 `eq-steady-current`, 전류 사이의 힘 `eq-force-between-currents`, 벡터 퍼텐셜의 적분 `eq-vector-potential-integral`, 원형 고리의 장(축 위) `eq-loop-axis-field`, 고리의 벡터 퍼텐셜(타원 적분) `eq-loop-vector-potential`, 솔레노이드 바깥의 \(\mathbf A\) `ex-solenoid-vector-potential`, 자기 쌍극자 모멘트 `def-magnetic-dipole-moment`, 쌍극자의 \(\mathbf A\)와 \(\mathbf B\)(접촉 항 포함) `eq-magnetic-dipole-field`, 쌍극자가 받는 힘·토크·에너지 `eq-magnetic-dipole-force`, 자기 회전 비 `eq-gyromagnetic-ratio`, 자화와 속박 전류 `def-magnetization` `eq-bound-current`, \(\mathbf H\) `def-h-field`, 자성체 경계 조건 `eq-magnetic-boundary-conditions`, 자기 스칼라 퍼텐셜 `def-magnetic-scalar-potential`, 균일하게 자화된 구 `ex-magnetized-sphere` `eq-magnetized-sphere-field`, 투자율이 있는 구 `eq-permeable-sphere-field`, 구 껍질의 차폐 `eq-shell-shielding-factor`, 완전 반자성 구 `eq-perfect-diamagnet-sphere`
- **대표 계산**: 원형 고리의 장(축 위는 닫힌 꼴, 축 밖은 타원 적분과 수치 구적) · 균일하게 자화된 구 안의 \(\mathbf B = \tfrac23\mu_0\mathbf M\), \(\mathbf H = -\tfrac13\mathbf M\) · 구 껍질의 차폐 인자
- **손 계산·코드**: `calc-helmholtz-coil`(반지름 \(a\), 간격 \(a\)인 한 쌍: 중심의 \(B = (4/5)^{3/2}\mu_0I/a = 0.715542\,\mu_0I/a\), 2계 도함수가 0, 축 위에서 \(B(z)/B(0) = 1 - \tfrac{144}{125}(z/a)^4 + \cdots\). \(z = 0.1a\)에서 0.999886, \(0.2a\)에서 0.998237) → `code-biot-savart-loop`(고리 하나의 축 밖 장을 구적으로: \((s, z) = (0.5a, 0.3a)\)에서 \(B_s = 0.130405\), \(B_z = 0.480319\)(단위 \(\mu_0I/a\)), 타원 적분의 닫힌 꼴과 일치. 헬름홀츠 쌍의 균일한 정도, 먼 곳에서 쌍극자 장으로 다가감) · `calc-magnetized-sphere-fields`(안의 \(\mathbf B\), \(\mathbf H\), 바깥의 쌍극자 \(\mathbf m = \tfrac43\pi a^3\mathbf M\). 투자율 \(\mu_r\)인 구는 \(B_{\text{안}} = 3\mu_rB_0/(\mu_r + 2)\), \(\mu_r = 100\)에서 2.941176) → `code-magnetic-shell-shielding`(안 반지름 \(a\), 바깥 \(b\)인 껍질의 경계 조건 4×4. \(B_{\text{안}}/B_0 = 9\mu_r/[(2\mu_r + 1)(\mu_r + 2) - 2(a/b)^3(\mu_r - 1)^2]\)과 일치. \(\mu_r = 5000\), \(a/b = 0.9\): \(3.31136\times10^{-3}\). 큰 \(\mu_r\)의 어림 \(9/[2\mu_r(1 - a^3/b^3)]\)은 \(3.32103\times10^{-3}\))
- **증명 수준**: C — 강자성의 미시 기원과 이력 곡선, 런던 방정식과 침투 깊이, 보어-판레이우언 정리
- **예제·문제의 방향**: 나란한 두 도선의 힘과 옛 암페어의 정의, 솔레노이드 바깥에서 \(\mathbf B = 0\)인데 \(\mathbf A \ne 0\)(대학원 수리 7장 `ex-punctured-plane-dtheta`, 양자역학 9장의 아하로노프-봄에 링크), 도는 대전 구의 \(\mathbf m\)과 자기 회전 비 \(q/(2m)\)(전자의 \(g = 2\)는 양자역학 9장), 지구 자기장의 쌍극자 모멘트(학부 6장 `ex-earth-dipole-field`와 대조), 접촉 항과 21 cm 선(양자역학 10장), 막대자석의 \(\mathbf B\)와 \(\mathbf H\)의 선, 자기 단극이 있다면(대학원 수리 9장). `[코드]` 유한한 솔레노이드의 끝 효과
- **경계**: 4장의 \(\mathbf P\)·\(\mathbf D\)와 나란한 구조로 씁니다(같은 순서, 같은 예). 꿰는 예 B의 자성체 구는 4장의 유전체 구와 대응표로 견줍니다. 인덕턴스와 자기 에너지는 패러데이 법칙이 있어야 하므로 6장입니다. 시간에 기대는 장 속의 도체는 6장입니다
- **증명·유도 중심**: 아니오

#### 06 유도와 준정적 장

- **절**: 패러데이 법칙과 운동 기전력 · 인덕턴스 · 자기 에너지 · 준정적 근사 · 자기 확산과 표피 효과 · 도선의 교류 저항 · 와전류
- **선수 장**: **05**, 01. 학부 02·11·13·17. 대학원 수리 7장은 링크만
- **`id`**: 물질 회로의 플럭스 규칙 `thm-flux-rule-moving`(1장 `thm-flux-rule`을 링크하고 "전하의 속도 = 도선의 속도 + 도선을 따라 흐르는 속도"의 한 단계만 더함. 고리가 물질의 점을 따라 움직일 때만 기전력이 \(-d\Phi/dt\)라는 진술), 인덕턴스 `def-inductance`, 노이만 공식 `eq-neumann-formula`, 인덕턴스 행렬의 대칭 `thm-inductance-symmetric`, 동축선의 인덕턴스 `ex-coax-inductance`, 자기 에너지 `eq-magnetic-energy` `eq-magnetic-energy-circuits`, 일정한 전류와 일정한 플럭스에서의 힘 `eq-magnetic-force-energy`, 준정적 근사의 조건 `def-quasistatic-approximation`, 전하 완화 시간 `eq-charge-relaxation-time`, 자기 확산 방정식 `eq-magnetic-diffusion`, 표피 두께 `def-skin-depth` `eq-skin-depth`, 표면 저항 `eq-surface-resistance`, 둥근 도선의 전류 분포 `eq-wire-current-bessel`, 교류 저항의 비 `eq-ac-resistance-ratio`, 진동하는 장 속의 도체 구 `ex-conducting-sphere-ac` `eq-sphere-magnetic-polarizability`
- **대표 계산**: 노이만 공식과 \(L_{12} = L_{21}\) · 표피 두께와 표면 저항 · 둥근 도선의 교류 저항
- **손 계산·코드**: `calc-skin-depth-copper`(\(\sigma_{\mathrm c} = 5.96\times10^7\) S/m: 50 Hz에서 9.220 mm, 1 MHz에서 65.19 μm, 1 GHz에서 2.062 μm, 10 GHz에서 0.6519 μm. 1 GHz의 \(R_s = 8.139\) mΩ. 두께 1 cm인 판의 확산 시간 \(\mu_0\sigma_{\mathrm c}L^2/\pi^2 = 0.7589\) ms. 전하 완화 시간 \(\varepsilon_0/\sigma_{\mathrm c} = 1.49\times10^{-19}\) s) → `code-wire-ac-resistance`(복소 인수의 \(J_0\), \(J_1\)로 \(R_{\mathrm{ac}}/R_{\mathrm{dc}}\): \(a/\delta = 1, 2, 5, 10\)에서 1.020492, 1.264643, 2.768108, 5.259302. 낮은 쪽 어림 \(1 + (a/\delta)^4/48\), 높은 쪽 \(a/(2\delta) + \tfrac14\)과 견줌. 반지름 1 mm 구리선은 10 kHz에서 1.10568, 1 MHz에서 7.92570) · `calc-coaxial-loops-mutual`(반지름 \(a\)인 두 동축 고리가 \(d \gg a\)만큼 떨어지면 \(M \approx \mu_0\pi a^4/(2d^3)\)) → `code-neumann-inductance`(노이만 공식의 이중 구적과 타원 적분 꼴. \(a = b\), \(d/a = 0.5, 1, 2, 5\)에서 \(M/(\mu_0a) = 0.885388, 0.393175, 0.112889, 0.011225\). \(d = 5a\)에서 쌍극자 어림은 0.012566)
  - 꿰는 예 B의 진동하는 장 속 도체 구: 8절 머리 표의 \(\alpha_{\mathrm m}\) 값. 허수부가 흡수(와전류 가열)이고 \(a/\delta \approx 2.4\) 근처에서 가장 큼
- **증명 수준**: C — 이력 손실, 변압기의 실제, 초전도체의 플럭스 양자화
- **예제·문제의 방향**: 베타트론 조건, 단극 발전기의 전류·제동 토크·일률의 수지(1장 `prob-homopolar-disk`에 이어), 미끄럼 접점, 솔레노이드와 토로이드의 \(L\), 도선 고리의 \(L \approx \mu_0a[\ln(8a/\rho_w) - 2]\), RLC 회로가 맥스웰 방정식에서 나오는 과정(학부 2장의 임피던스에 링크), 바닷물 속의 전파(\(\sigma_{\mathrm c} = 4\) S/m, 10 kHz에서 \(\delta = 2.52\) m), 구리관 속을 떨어지는 자석의 종단 속력 어림. `[코드]` 판에 스며드는 자기장을 고유 모드로
- **경계**: 1장 4절이 임의로 움직이는 닫힌 곡선의 플럭스 규칙(`thm-flux-rule`)을 이미 증명했습니다. 이 장은 그것을 다시 증명하지 않고, 물질 회로에서 그것이 언제 기전력이 되는지와 미끄럼 접점·넓은 도체의 경우, 인덕턴스를 맡습니다. 파동(변위 전류가 중요한 경우)은 7장, 도파관 벽의 손실은 8장이 이 장의 `eq-surface-resistance`를 가져다 씁니다. 준정적 근사의 조건은 "크기 ≪ 파장"과 "관심 있는 시간 ≫ 전하 완화 시간" 둘로 적습니다
- **증명·유도 중심**: 아니오

### 3부 전자기파

#### 07 평면파와 매질

- **절**: 진공의 평면파와 편광 · 매질 속의 파동과 복소 굴절률 · 경계면의 반사와 굴절: 프레넬 식 · 전반사와 감쇠파 · 로런츠 진동자 모형 · 금속과 플라스마 · 군속도와 파속의 퍼짐 · 인과율과 크라머스-크로니히 관계
- **선수 장**: **04**, **05**, **06**, 01. 학부 02·10·15·19·20·21. 대학원 수리 5·12·15장은 링크만
- **`id`**: 평면파와 횡파 조건 `eq-plane-wave-fields`, 시간 평균한 에너지 흐름 `eq-time-averaged-poynting`, 편광의 기저와 스토크스 매개변수 `def-polarization-basis` `def-stokes-parameters`, 매질의 분산 식 `eq-medium-dispersion`, 복소 굴절률과 감쇠 `def-complex-refractive-index`, 도체의 유전 함수 `eq-conductor-dielectric-function`, 스넬 법칙(경계 조건에서) `eq-snell-from-boundary`, 프레넬 식 `thm-fresnel-equations` `eq-fresnel-coefficients`, 브루스터 각 `eq-brewster-angle`, 전반사의 감쇠파 `eq-evanescent-wave`, 층의 전달 행렬 `eq-layer-transfer-matrix`, 로런츠 진동자의 편극률 `def-lorentz-oscillator` `eq-lorentz-oscillator-polarizability`, 유전 함수 `eq-lorentz-dielectric-function`, 로런츠-로렌츠 식 `eq-lorentz-lorenz`, 드루데 모형 `def-drude-model` `eq-drude-conductivity`, 플라스마 진동수 `eq-plasma-frequency`, 군속도 `def-group-velocity`, 유전 함수의 분산 관계 `thm-dielectric-kramers-kronig`, 합 규칙 `eq-dielectric-sum-rule`
- **대표 계산**: 경계 조건에서 프레넬 식을 유도하고 에너지 보존 \(R + T = 1\)을 확인 · 로런츠 진동자의 \(\varepsilon_r(\omega)\)가 분산 관계와 합 규칙을 만족함 · 플라스마 진동수 아래에서 파동이 반사됨
- **손 계산·코드**: `calc-fresnel-glass`(\(n = 1.5\). 이 책의 관례(5-4절): \(r_s = \dfrac{n_1\cos\theta_1 - n_2\cos\theta_2}{n_1\cos\theta_1 + n_2\cos\theta_2}\), \(r_p = \dfrac{n_1\cos\theta_2 - n_2\cos\theta_1}{n_1\cos\theta_2 + n_2\cos\theta_1}\). 수직 입사 \(R = 0.04\), 브루스터 각 56.310°, 임계각 41.810°. 45°에서 \(R_s = 0.092013\), \(R_p = 0.008466\). 60°에서 0.176571, 0.001802) → `code-fresnel-multilayer`(각에 따른 \(R\), \(T\)와 \(R + T = 1\). 층의 전달 행렬로 사분의 일 파장 막: \(n_1 = \sqrt{1.5}\)이면 \(R = 0\), \(n_1 = 1.38\)이면 0.014110. 전반사에서 \(\lvert r\rvert = 1\)과 위상) · `calc-lorentz-sum-rule`(\(\varepsilon_r - 1 = \omega_p^2/(\omega_0^2 - \omega^2 - i\Gamma\omega)\): \(\varepsilon_r(0) - 1 = \omega_p^2/\omega_0^2\), \(\int_0^\infty\omega\,\varepsilon_r''\,d\omega = \tfrac\pi2\omega_p^2\)을 유수로) → `code-kramers-kronig-numeric`(\(\varepsilon_r''\)에서 주값 적분으로 \(\varepsilon_r'\)을 되찾음. \(\omega_0 = \omega_p = 1\), \(\Gamma = 0.2\)에서 \(\varepsilon_r' - 1\)이 \(\omega = 0, 0.5, 0.9, 1.5\)에서 1.000000, 1.310044, 2.773723, \(-0.756430\). 합 규칙 1.570796)
  - 숫자: 전리층 \(f_p = 8.979\sqrt{N}\) Hz(\(N = 10^{12}\) m⁻³에서 8.979 MHz). 구리의 \(\hbar\omega_p = 10.82\) eV(파장 114.6 nm), \(\tau_{\mathrm c} = 2.49\times10^{-14}\) s. 하겐-루벤스 식은 \(\omega\tau_{\mathrm c} \ll 1\)에서만 맞음: 구리의 파장 10 μm는 \(\omega\tau_{\mathrm c} = 4.7\)이라 식의 0.0150이 아니라 드루데 모형의 \(4.85\times10^{-3}\)(7장 예제 `ex-copper-drude-reflectance`가 둘을 나란히 놓음). 유리에서 공기로 45° 전반사할 때 감쇠파의 길이(진공 파장 500 nm) 225.1 nm
- **증명 수준**: A — 신호 속도와 인과율(수동적인 매질에서 \(\varepsilon_r(\omega)\)가 위 반평면에서 해석적이면 파면은 \(c\)를 넘지 못함. 이득 매질은 가정 밖이고, 거기서는 \(\operatorname{Im}n \ge 0\)이 아니라 \(\operatorname{Re}n > 0\)인 근을 씀). C — 조머펠트-브릴루앙 선행파, 패러데이 회전
- **예제·문제의 방향**: 원편광과 헬리시티(질량 없는 입자의 자유도 둘, 대학원 수리 5장), 페르마 원리와의 관계(학부 21장), 물속에서 본 하늘의 원, 금속 거울의 반사율과 표피 두께(6장과 잇기), 꿰는 예 B의 묶인 전자가 만드는 굴절률, 공기의 \(n - 1\)에서 분자의 편극률(10장 5절이 씀), 가우스 파속이 분산 매질에서 퍼지는 빠르기(학부 15장), 위상 속도가 \(c\)보다 큰 플라스마. `[코드]` 드루데 금속의 반사율 곡선. (→ 『양자장론』 7·14장) 응답 함수의 해석성과 스펙트럼 표현
- **경계**: 크라머스-크로니히 관계 자체는 학부 20장이 증명했습니다. 이 장은 그것이 \(\varepsilon_r(\omega) - 1\)에 적용되는 조건(인과율, 높은 진동수에서 \(-\omega_p^2/\omega^2\))을 확인하고 물리(합 규칙, 흡수가 있으면 분산이 있다)를 읽습니다. 학부의 감쇠 \(2\gamma\)가 이 책의 \(\Gamma\)임을 5절에서 밝힙니다. 묶인 전자의 **산란**은 10장, 복사 감쇠 \(\Gamma_{\mathrm{rad}}\)는 9·15장입니다. 이방성·비선형 매질은 다루지 않습니다
- **증명·유도 중심**: 아니오

#### 08 도파관과 공진기

- **절**: 도체 벽의 경계 조건과 손실 · 도파 모드: TEM, TE, TM · 직사각 도파관 · 원형 도파관과 동축선 · 감쇠와 에너지 흐름 · 공진기와 \(Q\) · 유전체 도파로와 광섬유
- **선수 장**: **07**, 06. 학부 13·16·17
- **`id`**: 완전 도체의 경계 조건 `eq-perfect-conductor-conditions`, 벽의 손실 일률 `eq-wall-power-loss`, 가로·세로 성분의 분해 `eq-transverse-longitudinal`, 가로 고유값 문제 `thm-waveguide-eigenvalue-problem`, 차단 진동수와 분산 `def-cutoff-frequency` `eq-waveguide-dispersion`, TEM 모드가 있을 조건 `thm-tem-mode-condition`, 직사각 도파관의 모드 `eq-rectangular-modes` `eq-te10-fields`, 원형 도파관의 모드 `eq-circular-modes`, 동축선의 특성 임피던스 `eq-coax-impedance`, 모드의 에너지 속도 `thm-waveguide-energy-velocity`, 감쇠 상수 `eq-waveguide-attenuation`, 공진 진동수 `eq-cavity-frequencies`, 품질 인자 `def-quality-factor` `eq-pillbox-q`, 평판 도파로의 모드 조건 `eq-slab-waveguide-modes`
- **대표 계산**: 맥스웰 방정식을 가로 고유값 문제로 줄임 · TE\(_{10}\) 모드의 장, 에너지 흐름, 벽 손실 · 원통 공진기 TM\(_{010}\)의 \(Q\)
- **손 계산·코드**: `calc-wr90-waveguide`(\(a = 22.86\) mm, \(b = 10.16\) mm: 차단 진동수 TE\(_{10}\) 6.5571, TE\(_{20}\) 13.1143, TE\(_{01}\) 14.7536, TE\(_{11}\)·TM\(_{11}\) 16.1451 GHz. 10 GHz에서 관내 파장 39.707 mm, \(v_p/c = 1.32449\), \(v_g/c = 0.75501\), 구리 벽의 감쇠 \(k'' = 0.01231\) Np/m(0.1069 dB/m), 이때 \(R_s = 0.02574\) Ω) → `code-waveguide-modes`(단면 \(-\nabla_t^2\)의 유한 차분 고유값. 36×15 격자(540차)에서 TM\(_{11}\), TM\(_{21}\), TM\(_{31}\)이 16.1226, 19.7114, 24.5326 GHz(정확한 값 16.1451, 19.7396, 24.5893). 격자를 줄이면 \(h^2\)로 수렴. 넓히기: 한쪽에 턱이 있는 단면처럼 닫힌 식이 없는 모양) · `calc-pillbox-q`(반지름과 길이가 10 cm인 구리 원통의 TM\(_{010}\): \(f = 2.404826\,c/(2\pi R) = 1.14743\) GHz, \(\delta = 1.9246\) μm, \(Q = Rd/[\delta(R + d)] = 25980\)) → `code-cavity-q`(저장 에너지와 벽 손실을 수치 적분해 같은 \(Q\). \(Q\,R_s = 226.49\) Ω은 모양만의 수. 길이를 바꾼 값과 TE\(_{011}\)로 넓힘)
  - 숫자: 베셀 영점 \(x_{01} = 2.404826\), \(x'_{11} = 1.841184\), \(x'_{21} = 3.054237\). 반지름 10 mm 원형관의 TE\(_{11}\) 8.7849, TM\(_{01}\) 11.4743 GHz. 동축선 \(Z = (Z_0/2\pi)\ln(b/a)\): \(b/a = 2.3\)에서 49.94 Ω. 광섬유 \(n_1 = 1.450\), \(n_2 = 1.445\): 개구수 0.1203, 1550 nm에서 단일 모드 조건 \(a &lt; 4.93\) μm
- **증명 수준**: B — 모드의 완비성과 직교성(스투름-리우빌에 링크), 섭동으로 구한 감쇠 상수의 타당 범위. C — 평행판의 카시미르 힘(대학원 수리 14장 `ex-casimir-zeta`에 링크), 슈만 공명
- **예제·문제의 방향**: 1장의 충전 중인 축전기를 TM\(_{010}\) 공진기로 다시 읽기, 차단 아래의 감쇠파(7장 4절과 같은 수학), \(v_pv_g = c^2\), 속 빈 도체관에 TEM이 없는 까닭(2장의 유일성), 직사각 공진기의 모드 수 세기, 평판 도파로의 모드 조건을 그래프로. `[코드]` 원형 단면의 차분 고유값을 베셀 영점과 견주기. (→ 『양자장론』 3장) 상자 속 모드의 수
- **경계**: 표피 두께와 표면 저항은 6·7장에서 가져옵니다. 베셀 함수의 성질은 학부 13장입니다. 광섬유는 평판 도파로의 모드 조건과 계단형 광섬유의 단일 모드 조건(진술)까지입니다. 안테나와 복사는 9장입니다
- **증명·유도 중심**: 아니오

### 4부 복사

#### 09 국소 원천의 복사

- **절**: 지연 퍼텐셜 · 진동하는 원천과 세 영역 · 전기 쌍극자 복사 · 자기 쌍극자와 전기 사중극 복사 · 다중극 복사의 일반 구조 · 안테나 · 복사가 가져가는 것: 에너지, 운동량, 각운동량
- **선수 장**: **01**. 04·05(계획 `id`만). 학부 12·13·15·20. 대학원 수리 12장은 링크만
- **`id`**: 로렌츠 게이지의 지연 풀이 `thm-retarded-potentials` `eq-retarded-potentials-lorenz`, 조화 원천의 벡터 퍼텐셜 `eq-harmonic-vector-potential`, 세 영역 `def-radiation-zones`, 먼 영역의 장과 복사 무늬 `eq-far-field-radiation`, 진동하는 쌍극자의 모든 영역의 장 `eq-oscillating-dipole-fields`, 쌍극자 복사의 각분포 `eq-dipole-angular-distribution`, 쌍극자 복사 일률 `thm-dipole-radiation` `eq-dipole-radiated-power`, 라머 공식 `eq-larmor-formula`, 자기 쌍극자 복사 `eq-magnetic-dipole-radiation`, 전기 사중극 복사 `eq-quadrupole-radiation`, 다중극의 차수와 패리티 `thm-multipole-radiation-order`, 중심 급전 안테나의 복사 무늬 `eq-linear-antenna-pattern`, 복사 저항 `def-radiation-resistance` `eq-half-wave-resistance`, 배열 인자 `eq-array-factor`, 복사 감쇠율 `eq-radiative-damping-rate`
- **대표 계산**: 지연 퍼텐셜을 \(kd \ll 1\)로 전개해 전기 쌍극자, 자기 쌍극자, 전기 사중극 항을 가름 · 쌍극자 복사의 일률을 모든 영역의 장에서 직접(가까운 영역의 에너지는 오갈 뿐 나가지 않음) · 반파장 안테나의 복사 저항
- **손 계산·코드**: `calc-dipole-radiation-numbers`(인수 \(1/(12\pi\varepsilon_0c^3) = 1.11188\times10^{-16}\)(SI). 수소의 바닥 궤도를 고전적으로 도는 전자: 라머 일률 \(4.669\times10^{-8}\) W, 한 바퀴에 잃는 에너지는 Ry의 \(3.26\times10^{-6}\)배, 핵으로 떨어지는 시간 \(a_0^3/(4r_e^2c) = 1.556\times10^{-11}\) s. 꿰는 예 B의 묶인 전자: \(\Gamma_{\mathrm{rad}} = 6.409\times10^7\) s⁻¹) → `code-dipole-exact-fields`(SymPy로 진동하는 쌍극자의 정확한 장이 맥스웰 방정식을 만족하는지 잔차 검사. 반지름이 다른 구면에서 시간 평균 포인팅 플럭스을 구적해 \(kr\)에 무관하게 같은 \(P\)) · `calc-half-wave-antenna`(전류 \(I_0\cos kz\): 복사 무늬 \(\cos^2(\tfrac\pi2\cos\theta)/\sin^2\theta\), \(R_{\mathrm{rad}} = \dfrac{Z_0}{4\pi}\operatorname{Cin}(2\pi)\), \(\operatorname{Cin}(2\pi) = 2.437653\)에서 73.08 Ω, 지향성 1.6409(2.15 dB)) → `code-antenna-pattern`(길이 \(L\)의 무늬를 구적: \(L = \lambda/2, \lambda, 3\lambda/2\)에서 73.079, 198.950, 105.421 Ω. 짧은 안테나는 \((\pi/6)Z_0(L/\lambda)^2\)로 다가감(급전 전류 기준, \(L = 0.1\lambda\)에서 1.9989 대 1.9726). 두 안테나의 배열 인자)
  - \(Z_0 = 120\pi\) Ω으로 어림한 교재의 73.13 Ω과는 \(Z_0\)의 값만큼 다릅니다. \(P_{\mathrm{E2}}\)의 인수(5-5절)는 이 장이 유도로 확인했습니다(2026-12-25)
- **증명 수준**: B — 벡터 구면 조화 함수로 쓴 일반 다중극 장과 그 각운동량(진술: \((l, m)\) 다중극이 광자 하나당 \(m\hbar\)의 \(z\) 각운동량에 해당하는 비 \(m/\omega\)). C — 예피멘코 식, 양자역학의 자발 방출과의 대응
- **예제·문제의 방향**: 네 그린 함수 가운데 지연을 고르는 까닭(대학원 수리 12장), 도는 쌍극자(원편광과 각운동량), 양자역학 12장의 자발 방출률과의 대응(\(\mathbf p \to 2\mathbf d_{fi}\), \(\hbar\omega\)로 나눔)을 식으로 확인, 21 cm 선이 느린 까닭(자기 쌍극자, \((kd)^2\)), 펄서의 감속(게 성운 펄서: 주기 0.0335 s, 주기 변화율 \(4.21\times10^{-13}\)에서 \(4.4\times10^{31}\) W, 관성 모멘트 \(10^{38}\) kg·m², 반지름 10 km로 어림하면 극의 자기장 약 \(8\times10^8\) T. 모두 "확인 필요"), 전하와 질량의 비가 같은 입자들의 계에는 쌍극자 복사가 없음(→ 『상대성이론』 13장의 사중극 공식). `[코드]` 배열 안테나의 빔 조향
- **경계**: 지연 그린 함수는 학부 20장이 구성했으므로 인용하고, 이 장은 로렌츠 게이지의 퍼텐셜에 적용합니다. 움직이는 점전하(리에나르-비헤르트)는 14장입니다. 이 장의 라머 공식은 \(v \ll c\)입니다. 산란은 10장, 복사 반작용의 힘은 15장입니다(이 장은 에너지 수지에서 \(\Gamma_{\mathrm{rad}}\)까지). 원자의 전이는 양자역학 6·12장에 링크만 합니다
- **증명·유도 중심**: 아니오

#### 10 산란과 회절

- **절**: 단면적과 톰슨 산란 · 묶인 전자: 레일리 산란과 공명 · 작은 입자의 산란 · 구의 정확한 풀이: 미 급수 · 많은 산란체와 하늘의 색 · 광학 정리 · 키르히호프 회절 이론 · 프라운호퍼 회절과 프레넬 회절
- **선수 장**: **09**. 04·07(계획 `id`만). 학부 13·15·19·20. 대학원 수리 15장은 링크만
- **`id`**: 산란 단면적 `def-scattering-cross-section`, 톰슨 단면적 `thm-thomson-cross-section` `eq-thomson-differential`, 묶인 전자의 단면적 `eq-bound-electron-cross-section`, 레일리 극한 `eq-rayleigh-limit`, 공명 단면적 `eq-resonant-cross-section`, 작은 유전체 구 `eq-small-sphere-cross-section`, 작은 도체 구(전기+자기 쌍극자) `eq-conducting-sphere-scattering`, 미 계수 `eq-mie-coefficients`, 미 효율 `eq-mie-efficiencies`, 결맞는 합과 구조 인자 `def-structure-factor`, 기체의 감쇠 길이 `eq-rayleigh-attenuation`, 광학 정리 `thm-optical-theorem-em`, 키르히호프 적분 `thm-kirchhoff-integral`, 프라운호퍼 극한 `eq-fraunhofer-aperture`, 모서리의 프레넬 회절 `eq-fresnel-edge-intensity`, 바비네 원리 `thm-babinet`
- **대표 계산**: 자유 전자와 묶인 전자의 산란 단면적(한 식에서 톰슨, 레일리, 공명의 세 극한) · 광학 정리를 쌍극자 산란체에서 확인(복사 감쇠를 넣어야 맞음) · 곧은 모서리의 프레넬 회절
- **손 계산·코드**: `calc-rayleigh-sphere`(꿰는 예 B: \(\sigma_{\mathrm T} = 6.652459\times10^{-29}\) m². \(a = 20\) nm 유리 구의 \(Q_{\mathrm{sc}} = 9.20387\times10^{-4}\). 같은 크기 도체 구는 \(\tfrac{10}{3}(ka)^4 = 1.32996\times10^{-2}\)이고 뒤쪽이 앞쪽의 9배) → `code-mie-sphere`(구면 베셀 함수에서 미 계수 \(a_n\), \(b_n\)을 만들어 \(Q_{\mathrm{sc}}\), \(Q_{\mathrm{ext}}\). 굴절률 1.5, \(x = ka = 0.1, 0.251327, 0.5, 1, 2, 5, 10\)에서 \(Q_{\mathrm{sc}} = 2.308409\times10^{-5}\), \(9.240968\times10^{-4}\), \(1.456663\times10^{-2}\), 0.2150976, 1.798418, 3.927827, 2.881999. 레일리 값과의 비 1.0007, 1.0040, 1.0103, 0.9324, 0.4873. 큰 \(x\)에서 2로 다가감(\(x = 50\)에서 2.171). 흡수가 없으면 \(Q_{\mathrm{ext}} = Q_{\mathrm{sc}}\)) · `calc-fresnel-edge`(기하학적 그림자 경계에서 세기 \(\tfrac14\). 첫 극대 1.37044(\(w = 1.2172\)), 첫 극소 0.77825(\(w = 1.8725\)). \(w\)는 프레넬 적분의 인수) → `code-fresnel-diffraction`(프레넬 적분으로 모서리 무늬, 원형 구멍의 축 위 세기 \(4\sin^2(\pi N_F/2)\), 원판 뒤의 밝은 점. 프레넬 수가 작으면 에어리 무늬로)
  - 숫자: 공기(5-2절의 값, 550 nm)의 감쇠 계수 \(32\pi^3(n - 1)^2/(3N\lambda^4) = 1.095\times10^{-5}\) m⁻¹, 감쇠 길이 91.3 km, 분자당 \(4.30\times10^{-31}\) m². \((650/450)^4 = 4.353\). 에어리 무늬의 첫 영점 \(1.21967\,\lambda/D\), 그 안의 에너지 83.78%
- **증명 수준**: B — 미 급수의 계수(경계 조건의 꼴과 결과를 진술하고, 작은 \(x\) 극한이 3절과 맞음을 확인). C — 임계 단백광, 키르히호프 경계 조건의 모순과 레일리-조머펠트 꼴, 큰 구의 소광 역설
- **예제·문제의 방향**: 산란된 빛의 편광(90°에서 완전 편광), 저녁놀, 균일한 매질은 옆으로 산란하지 않는다(밀도 요동이 필요), X선의 형상 인자(양자역학 13장 `def-form-factor`에 링크), 광학 정리와 굴절률의 허수부, 원형 구멍(학부 13장 `ex-airy-disk`를 인용하고 분해능으로), 상보적인 가리개. `[코드]` 금속 구(복소 굴절률)의 미 효율. (→ 『양자장론』 13장) 콤프턴 산란의 낮은 에너지 극한. (→ 『양자장론』 12장) \(\omega^4\)는 가장 낮은 차원의 연산자가 정한다
- **경계**: 묶인 전자의 편극률은 7장의 것이고 여기서는 산란에 씁니다. 복사 감쇠 \(\Gamma_{\mathrm{rad}}\)는 9장의 에너지 수지로 넣고, 힘으로서의 유도는 15장입니다. 스칼라 회절의 수학(프레넬 적분, 정상 위상, 베셀 함수)은 앞 책에 링크합니다. 벡터 회절 이론은 `callout deep`입니다. 양자역학 13장의 광학 정리와는 같은 구조임을 한 문장으로 잇습니다
- **증명·유도 중심**: 아니오

### 5부 상대론적 전기역학

#### 11 특수상대론

- **절**: 맥스웰 방정식과 상대성 원리 · 로런츠 변환 · 동시성, 시간 팽창, 길이 수축 · 속도의 합성, 광행차, 도플러 효과 · 4-벡터와 고유 시간 · 상대론적 동역학 · 토머스 세차
- **선수 장**: **01**. 학부 22. 대학원 수리 5·6장은 링크만
- **`id`**: 공준 `post-relativity`(`data-n="3"`). 광속의 불변 `thm-light-speed-invariance`, 간격의 불변 `thm-interval-invariance`, 로런츠 변환 `thm-lorentz-transformation` `eq-lorentz-boost-x`, 일반 방향의 부스트 `eq-lorentz-boost-general`, 시간 팽창과 길이 수축 `eq-time-dilation` `eq-length-contraction`, 속도의 합성 `eq-relativistic-velocity-addition`, 광행차와 도플러 `eq-aberration` `eq-doppler-shift`, 고유 시간 `def-proper-time`, 4-속도와 4-가속도 `def-four-velocity` `def-four-acceleration` `eq-four-acceleration-norm`, 쌍곡선 운동 `ex-hyperbolic-motion` `eq-hyperbolic-motion`, 4-운동량 `def-four-momentum` `eq-energy-momentum-relation`, 상대론적 운동 방정식 `eq-relativistic-equation-of-motion`, 문턱 에너지 `eq-threshold-energy`, 두 부스트의 합성 `thm-boost-composition`, 토머스 세차 `eq-thomas-precession`
- **대표 계산**: 상대성 원리와 등방성·균질성에서 로런츠 변환을 유도 · 수직인 두 부스트의 합성에서 회전이 나옴 · 일정한 고유 가속도의 운동
- **손 계산·코드**: `calc-boost-composition`(\(x\) 방향 \(\beta = \tfrac35\) 다음 \(y\) 방향 \(\beta = \tfrac35\): 합친 \(\gamma = \tfrac{25}{16}\), S에서 본 S″의 속도 \((0.60, 0.48)c\)(\(\Lambda(\boldsymbol\beta_2)\Lambda(\boldsymbol\beta_1) = R\,\Lambda(\boldsymbol\beta)\)의 \(\boldsymbol\beta\). \((0.48, 0.60)\)은 \(R\boldsymbol\beta\)), 크기 \(0.768375\,c\). 남는 회전의 각은 \(\tan(\theta/2) = \tfrac19\), 곧 \(\cos\theta = \tfrac{40}{41}\), \(\theta = 12.680°\). 같은 방향이면 \(0.6 \oplus 0.6 = \tfrac{15}{17}\), 빠르기는 \(\ln2\)씩 더해짐) → `code-lorentz-kinematics`(4×4 부스트 행렬로 \(\Lambda^{\mathsf T}\eta\Lambda = \eta\), 합성에서 회전을 뽑아 12.680°. \(k^\mu\)를 변환해 도플러 인자 2(\(\beta = 0.6\), 정면)와 90°의 광행차 53.130°. 작은 속도에서 토머스 세차의 식으로) · `calc-hyperbolic-travel`(고유 가속도 \(g = 9.80665\) m/s²: \(c/g = 0.9687\)년, \(c^2/g = 0.9687\)광년. 4.37광년을 절반은 가속, 절반은 감속: 고유 시간 3.582년, 지구 시간 6.003년, 최대 \(\gamma = 3.2556\)) → `code-hyperbolic-motion`(운동 방정식을 수치 적분해 닫힌 꼴과 견주고 \(U^\mu U_\mu = -c^2\)을 확인)
  - 숫자: 뮤온(\(v = 0.9994c\), \(\gamma = 28.87\), 평균 수명 2.197 μs("확인 필요"))의 평균 진행 거리 19.0 km 대 \(c\tau = 659\) m. \(pp \to ppp\bar p\)의 문턱 운동 에너지 \(6m_pc^2 = 5.630\) GeV
- **증명 수준**: C — 마이컬슨-몰리 실험과 현대의 등방성 검증의 정밀도, 쌍둥이 역설의 여러 풀이
- **예제·문제의 방향**: 파동 방정식이 갈릴레이 변환에서 꼴이 바뀜, 시공간 도표의 동시선, 피조의 흐르는 물 실험, 헤드라이트 효과(14장이 씀), 콤프턴 산란의 파장 변화, 질량 중심계의 에너지, 붕괴 운동학. `[코드]` 임의 방향 부스트 둘의 위그너 회전(대학원 수리 5장 `eq-wigner-angle-general`과 대조). (→ 『상대성이론』 2장) 세계선의 길이와 쌍둥이
- **경계**: 6-3절의 "11장과 『상대성이론』"대로 나눕니다. 지수 계산의 규칙은 학부 22장을, 로런츠 군의 구조는 대학원 수리 5장을 링크합니다. **이 책의 \(\Lambda\)는 수동 변환이고 대학원 수리 5장의 \(B(\boldsymbol\zeta)\)는 능동 변환**이라는 것을 2절의 `callout warn`으로 밝힙니다. 전하와 장은 이 장에 나오지 않습니다(12장). 토머스 세차의 스핀-궤도 \(\tfrac12\)은 대학원 수리 5장의 결과를 링크하고 이 장은 세차 각속도를 운동학으로 유도합니다
- **증명·유도 중심**: 아니오

#### 12 공변 전기역학

- **절**: 4-전류와 전하의 불변 · 4-퍼텐셜과 장 세기 텐서 · 맥스웰 방정식의 공변형 · 장의 변환과 불변량 · 등속 운동하는 전하의 장 · 로런츠 힘의 공변형과 장 속의 운동 · 미분 형식으로 쓴 맥스웰 방정식
- **선수 장**: **11**, **01**. 학부 22. 대학원 수리 5·6·7·9장
- **`id`**: 4-전류 `def-four-current` `eq-four-current-continuity`, 4-퍼텐셜 `def-four-potential`, 공변 게이지 변환 `eq-covariant-gauge-transformation`, 장 세기 텐서 `def-field-strength-tensor` `eq-field-tensor-components`, 쌍대 텐서 `def-dual-field-tensor`, 공변 맥스웰 방정식 `thm-covariant-maxwell` `eq-covariant-maxwell-source` `eq-covariant-maxwell-bianchi`, 로렌츠 게이지의 파동 방정식 `eq-covariant-wave-equation`, 장의 변환 `thm-field-transformation` `eq-field-transformation`, 두 불변량 `thm-field-invariants` `eq-field-invariants`, 등속 전하의 장 `eq-uniform-charge-field`, 공변 로런츠 힘 `eq-covariant-lorentz-force`, 균일한 장 속의 운동 `ex-uniform-field-motion`, SI의 형식 표현 `eq-maxwell-forms-si`
- **대표 계산**: \(F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu\)의 성분을 \(\mathbf E\), \(\mathbf B\)로 읽고, \(\partial_\mu F^{\nu\mu} = \mu_0J^\nu\)이 벡터 꼴 둘과 같음을 성분으로 확인 · \(F'^{\mu\nu} = \Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta F^{\alpha\beta}\)에서 장의 변환 식 · 정지한 전하의 쿨롱 장을 부스트해 움직이는 전하의 장
- **손 계산·코드**: `calc-field-tensor-boost`(S에서 \(\mathbf E = E_0\hat{\mathbf y}\), \(\mathbf B = 0\). \(x\) 방향 \(\beta = \tfrac35\)인 S′에서 \(E'_y = \tfrac54E_0\), \(B'_z = -\tfrac34E_0/c\). 불변량 \(E^2 - c^2B^2 = E_0^2\), \(\mathbf E\cdot\mathbf B = 0\)) → `code-field-tensor`(NumPy로 \(F^{\mu\nu}\)를 만들고 \(\Lambda F\Lambda^{\mathsf T}\)에서 \(\mathbf E'\), \(\mathbf B'\)을 읽어 변환 식과 대조. 무작위 장에서 두 불변량. SymPy로 공변 방정식이 5-3절의 벡터 꼴 넷과 같음) · `calc-moving-charge-field`(\(\mathbf E = \dfrac{q}{4\pi\varepsilon_0}\dfrac{(1 - \beta^2)\hat{\mathbf R}}{R^2(1 - \beta^2\sin^2\psi)^{3/2}}\): 가로 방향은 \(\gamma\)배, 진행 방향은 \(1/\gamma^2\)배. \(\beta = 0.6\)에서 1.25와 0.64, \(\beta = 0.99\)에서 7.0888과 0.0199) → `code-moving-charge-flux`(닫힌 곡면의 플럭스가 \(\beta\)와 무관하게 \(q/\varepsilon_0\): \(\beta = 0, 0.6, 0.9, 0.99\)에서 1.00000000. 1장 문제의 두 선전하를 틀을 바꾸어 다시 계산)
- **증명 수준**: C — 매질 속의 공변 구성 관계, 스핀의 BMT 방정식, 자기 단극이 있을 때의 쌍대 대칭
- **예제·문제의 방향**: 전하의 불변과 원자의 중성, 중성인 전류 도선을 움직이며 보면 전하를 띰(자기력은 전기력의 상대론적 보정), \(\mathbf E\cdot\mathbf B = 0\)이고 \(E &lt; cB\)이면 전기장이 사라지는 틀이 있음(\(\mathbf E\times\mathbf B\) 표류), 균일한 \(\mathbf E\) 속의 쌍곡선 운동(11장), 사이클로트론 진동수 \(qB/(\gamma m)\), \(F_{\mu\nu}\tilde F^{\mu\nu}\)가 전체 도함수임(→ 『양자장론』 21장). `[코드]` 엇갈린 장 속의 궤도
- **경계**: 5-6절의 부호를 그대로 씁니다. 2절에 \(F^{\mu\nu}\)와 \(F_{\mu\nu}\)의 4×4 행렬을 적고, `callout warn`으로 대학원 수리 7장(\(c = 1\), \(F_{i0} = E_i\))과 \((+,-,-,-)\) 교재와의 대응표를 둡니다. 형식 표현의 수학은 대학원 수리 7장에 링크하고, 7절은 SI의 \(c\)와 \(\mu_0\)가 어디에 붙는지와 적분 법칙을 스토크스 정리 하나로 읽는 데까지 합니다. 작용과 에너지-운동량 텐서는 13장, 가속하는 전하는 14장입니다
- **증명·유도 중심**: 예

#### 13 작용 원리와 에너지-운동량 텐서

- **절**: 상대론적 입자의 작용 · 장의 작용과 맥스웰 방정식 · 게이지 불변성과 전하 보존 · 뇌터 정리 · 정준 텐서와 벨린판테의 대칭화 · 에너지, 운동량, 각운동량의 보존 · 점전하의 장과 4/3 문제
- **선수 장**: **12**, 11, 01. 학부 21·22. 대학원 수리 7·18장
- **`id`**: 자유 입자의 작용 `def-particle-action`, 전하의 작용 `eq-charged-particle-action`, 정준 운동량과 해밀토니안 `eq-canonical-momentum-relativistic` `eq-relativistic-hamiltonian`, 맥스웰 라그랑지안 밀도 `def-maxwell-lagrangian` `eq-maxwell-lagrangian`, 작용에서 맥스웰 방정식 `thm-maxwell-from-action`, 게이지 불변성과 전하 보존 `thm-gauge-invariance-charge-conservation`, 뇌터 정리(병진) `thm-noether-translation`, 정준 텐서 `def-canonical-stress-tensor` `eq-canonical-stress-tensor`, 대칭 텐서 `thm-belinfante-symmetrization` `eq-maxwell-stress-energy`, 성분 `eq-stress-energy-components`, 대각합이 0 `eq-stress-energy-traceless`, 원천이 있을 때의 보존 `thm-stress-energy-conservation`, 점입자의 \(T^{\mu\nu}\) `eq-particle-stress-energy`, 각운동량 밀도 `eq-angular-momentum-density`, 평면파의 \(T^{\mu\nu}\) `ex-plane-wave-stress-energy`, 움직이는 껍질의 장 에너지와 운동량 `eq-shell-field-four-momentum`, 4/3 문제 `thm-four-thirds-problem`
- **대표 계산**: \(S = -mc\int ds + q\int A_\mu dx^\mu\)의 변분에서 로런츠 힘, 비상대론 극한이 양자역학 9장의 라그랑지안 · 맥스웰 작용의 변분 · 정준 텐서에 전체 도함수를 더해 \(u\), \(\mathbf S\), \(\mathsf T_{ij}\)를 얻음 · 움직이는 껍질의 장이 가진 에너지와 운동량
- **손 계산·코드**: `calc-stress-energy-components`(\(z\) 방향의 순수한 전기장: \(T^{\mu\nu} = u\operatorname{diag}(1, 1, 1, -1)\), 곧 장선을 따라 당기고 옆으로 민다. \(z\)로 가는 평면파: \(T^{00} = T^{03} = T^{33} = u\)이고 나머지는 0, \(T^{\mu\nu} \propto k^\mu k^\nu\)) → `code-energy-momentum-tensor`(NumPy로 \(F\)에서 \(T\)를 만들어 대칭, 대각합 0, \(T^{00} \ge \lvert T^{0i}\rvert\), 부스트 공변성 \(T' = \Lambda T\Lambda^{\mathsf T}\)을 무작위 장에서 확인. SymPy로 일반 퍼텐셜에서 \(\partial_\mu T^{\mu\nu} = -F^{\nu\alpha}J_\alpha\)와 \(T^{\mu\nu} = \Theta^{\mu\nu} + \mu_0^{-1}\partial_\alpha(F^{\alpha\mu}A^\nu)\)(원천 없을 때)) · `calc-shell-four-thirds`(느린 껍질: 장의 운동량 \(\tfrac43(U/c^2)\mathbf v\). 빠르기가 임의이면 8절 머리의 식) → `code-shell-energy-momentum`(수축한 껍질 바깥의 \(T^{00}\), \(T^{0i}\)를 적분: \(\beta = 0.6\)에서 \(\mathcal E/U = 1.400000\), \(Pc/U = 1.000000\), \(\mathcal E^2 - P^2c^2 = 0.96\,U^2\). \(\beta = 0.8\)에서 2.022222, 1.777778)
- **증명 수준**: B — 계량에 대한 변분으로 얻는 \(T_{\mu\nu}\)가 대칭 텐서와 같음(진술과 연습문제). C — 등각 불변성과 대각합 이상(→ `qft` 21장, `asymptotic-safety` 3장), 숨은 운동량, 매질 속의 아브라함-민코프스키 논쟁
- **예제·문제의 방향**: 작용이 게이지 변환에서 경계 항만큼만 변함, 정적인 쿨롱 장에서 정준 텐서의 \(\Theta^{00}\)이 음수(대칭화가 필요한 까닭), 복사압을 \(T^{ij}\)로, 원편광 빛의 각운동량과 헬리시티, 질량 항을 더한 프로카 작용에서는 게이지 불변성이 깨짐, 대학원 수리 7장 문제 `prob-maxwell-action`을 SI로. (→ 『양자장론』 1장) 내부 대칭의 뇌터 전류. (→ 『상대성이론』 7장) \(\delta S/\delta g^{\mu\nu}\)
- **경계**: 6-3절의 "13장과 뒤 책"대로 나눕니다. 1절에서 라그랑지안·작용·정준 운동량을 `box math`로 한 번 적습니다(학부 21장 링크). 뇌터 정리는 1계 도함수 라그랑지안과 병진에 대해서만 증명하고 로런츠 대칭의 각운동량 텐서는 결과를 적습니다. 7절은 "닫힌 계가 아니면 장의 \(\int T^{0\mu}d^3r\)은 4-벡터가 아니다"와, 정지한 닫힌 계의 응력 적분이 0이라는 정리(`thm-static-stress-integral`), 거기서 나오는 묶는 응력의 적분값까지입니다. 껍질 표면의 응력으로 그것을 실제로 만드는 것(푸앵카레 응력)과 질량 재규격화는 15장입니다. 묶는 물체의 정지 에너지 \(Mc^2\)에는 두 장 모두 장의 에너지를 넣지 않습니다(13장 검토). 12장의 코드와 겹치지 않게 이 장의 코드는 \(T^{\mu\nu}\)만 다룹니다
- **증명·유도 중심**: 예

#### 14 움직이는 전하의 복사

- **절**: 리에나르-비헤르트 퍼텐셜 · 움직이는 전하의 장 · 라머 공식과 리에나르의 일반화 · 복사의 각분포와 빔 모임 · 싱크로트론 복사 · 진동수 분포와 낮은 진동수 극한 · 체렌코프 복사
- **선수 장**: **09**, **12**, 11. 학부 06·13·15·20. 대학원 수리 15장은 링크만
- **`id`**: 리에나르-비헤르트 퍼텐셜 `thm-lienard-wiechert` `eq-lienard-wiechert-potentials` `eq-lienard-wiechert-covariant`, 지연 시각의 도함수 `eq-retarded-time-derivatives`, 속도 장과 가속도 장 `thm-lienard-wiechert-fields` `eq-velocity-field` `eq-acceleration-field`, 리에나르 공식 `thm-lienard-formula` `eq-lienard-power`, 가속기의 복사 손실 `eq-synchrotron-energy-loss`, 각분포 `eq-radiation-angular-distribution`, 빔 모임 `eq-beaming-angle`, 임계 진동수 `def-critical-frequency`, 싱크로트론 스펙트럼 `eq-synchrotron-spectrum` `eq-synchrotron-universal-function`, 진동수 분포의 일반식 `eq-radiation-spectrum-integral`, 낮은 진동수 극한 `eq-soft-radiation-limit`, 체렌코프 각 `eq-cherenkov-angle`, 프랑크-탐 식 `eq-frank-tamm`
- **대표 계산**: 지연 그린 함수에 점전하를 넣어 \(1/\kappa\)가 나오는 과정(학부 20장의 콜아웃을 받음) · 퍼텐셜을 미분해 속도 장과 가속도 장 · 리에나르 공식과 직선·원 가속기의 차이
- **손 계산·코드**: `calc-uniform-motion-retarded`(등속 전하의 지연 시각을 2차 방정식으로 풀어 리에나르-비헤르트 퍼텐셜이 12장의 부스트한 쿨롱 장과 같음) → `code-lienard-wiechert`(원운동 \(\beta = 0.9\)의 지연 시각을 `brentq`로 풀고 장을 식으로 계산. 퍼텐셜의 차분으로 얻은 장과 대조. 먼 구면에서 포인팅 플럭스을 적분해 리에나르 공식의 \(\gamma^4\)를 확인) · `calc-synchrotron-numbers`(전자 3 GeV, 자기장 1.2 T: \(\gamma = 5870.9\), \(R_{\mathrm b} = 8.339\) m, \(\hbar\omega_c = 7.182\) keV, 한 바퀴 손실 859.3 keV, 열린 각 \(1/\gamma = 1.70\times10^{-4}\) rad. 실용 식 \(\Delta\mathcal E\,[\text{keV}] = 88.46\,\mathcal E^4[\text{GeV}]/R_{\mathrm b}[\text{m}]\), \(\hbar\omega_c\,[\text{keV}] = 0.6650\,\mathcal E^2[\text{GeV}]\,B[\text{T}]\)) → `code-synchrotron-spectrum`(\(F(x) = x\int_x^\infty K_{5/3}\)을 수치 적분: \(\int_0^\infty F\,dx = 8\pi/(9\sqrt3) = 1.612266\), 최댓값 0.918012(\(x = 0.285812\)), \(F(1) = 0.651423\), \(\omega_c\) 아래에 일률의 절반(0.500005), 작은 \(x\)에서 \(2.149528\,x^{1/3}\))
  - 숫자: 전자 100 GeV, \(R_{\mathrm b} = 3026\) m에서 한 바퀴 2.923 GeV. 양성자 7 TeV, 2804 m에서 6.664 keV, \(\hbar\omega_c = 43.83\) eV(가속기의 제원은 "확인 필요"). 직선 가속의 최대 방향: \(\beta = 0.5, 0.9, 0.99\)에서 38.16°, 13.42°, 4.07°(\(1/(2\gamma)\)는 24.81°, 12.49°, 4.04°). 물(\(n = 1.33\))의 체렌코프 각 41.25°, 문턱 \(\beta = 0.7519\)(전자의 운동 에너지 0.2641 MeV), 400~700 nm에서 1 cm당 광자 213.5개
- **증명 수준**: B — 싱크로트론 스펙트럼의 \(K_{2/3}\), \(K_{5/3}\) 꼴(펄스 길이의 논법으로 \(\omega_c\)를 얻고, 정상 위상 전개의 생각과 결과를 진술. 에어리 함수는 대학원 수리 15장), 프랑크-탐 식의 유도 가운데 매질의 분산을 다루는 부분. C — 전이 복사, 자유 전자 레이저, 양자 보정이 필요해지는 \(\hbar\omega_c \sim \gamma mc^2\)
- **예제·문제의 방향**: 갑자기 멈춘 전하의 꺾인 장선에서 라머 공식을 읽기, 같은 힘이면 직선 가속의 복사는 원운동의 \(1/\gamma^2\), 헤드라이트 효과와 도플러로 본 빔 모임(11장), 속도가 갑자기 바뀔 때 낮은 진동수 스펙트럼이 평평함(적외선 문제의 고전판), 게 성운의 싱크로트론 빛, 공기 속의 체렌코프 문턱. `[코드]` 직선 감속의 각분포를 적분해 리에나르 공식과 대조. (→ 『양자장론』 13장) 무른 광자
- **경계**: 9장은 \(v \ll c\)인 국소 원천, 이 장은 점전하의 임의의 운동입니다. 장을 주는 식까지이고 그 장이 전하 자신에게 주는 힘은 15장입니다. 등속 전하의 장은 12장 5절의 결과와 견주기만 합니다. 물질 속의 에너지 손실과 제동 복사의 단면적은 다루지 않습니다
- **증명·유도 중심**: 예

#### 15 복사 반작용과 고전론의 한계

- **절**: 복사 반작용이 필요한 까닭 · 아브라함-로런츠 방정식 · 폭주 해와 선가속 · 점전하의 자체 에너지와 전자기 질량 · 자르기 척도와 질량 재규격화 · 아브라함-로런츠-디랙 방정식 · 고전 전기역학의 한계
- **선수 장**: **13**, **14**, 09·10·12. 대학원 수리 12장
- **`id`**: 복사 시간 `def-radiation-time`, 아브라함-로런츠 방정식 `thm-abraham-lorentz` `eq-abraham-lorentz`, 복사 감쇠와 자연 선폭 `eq-radiation-damping-linewidth`, 폭주 해 `eq-runaway-solution`, 선가속 `eq-preacceleration`, 차수를 낮춘 방정식 `eq-landau-lifshitz-reduced`, 껍질의 자체 힘 `thm-shell-self-force` `eq-shell-self-force`, 전자기 질량 `def-electromagnetic-mass` `eq-electromagnetic-mass`, 맨 질량 `def-bare-mass` `eq-bare-mass-cutoff`, 자르기에 따른 변화 `eq-bare-mass-flow`, 폭주 해가 없을 조건 `thm-runaway-criterion`, 고전 발산과 양자 발산 `eq-classical-vs-quantum-divergence`, 아브라함-로런츠-디랙 방정식 `thm-abraham-lorentz-dirac` `eq-abraham-lorentz-dirac`, 길이의 사다리 `eq-length-scale-ladder`, 한계장 `eq-schwinger-field`
- **5절의 줄거리**(이 책에서 뒤 책으로 가는 가장 중요한 다리입니다. 과장하지 않습니다):
  1. 껍질 모형의 운동 방정식은 \(\big[m_0 + m_{\mathrm{em}}(a)\big]\dot{\mathbf v} = \mathbf F_{\mathrm{ext}} + m\tau_0\ddot{\mathbf v} + O(a)\)입니다. 실험이 재는 것은 합 \(m = m_0 + m_{\mathrm{em}}(a)\)뿐입니다.
  2. 그래서 \(a\)를 바꾸면 \(m_0(a) = m - e^2/(6\pi\varepsilon_0ac^2)\)를 함께 바꾸어 \(m\)을 고정합니다. \(a\,dm_0/da = m_{\mathrm{em}}(a)\)입니다. **"자르기 척도에 따라 이론의 매개변수가 달라지고 관측량은 그대로"**라는 구조가 여기 처음 나옵니다. 낮은 에너지의 운동(\(O(a)\) 항을 버린 것)은 \(a\)에 기대지 않습니다.
  3. \(a &lt; c\tau_0\)이면 \(m_0 &lt; 0\)이고, 바로 그때 껍질의 운동 방정식(4절의 지연 미분 방정식)에 폭주 해가 생깁니다.
  4. **양자 결과와 다른 점**을 밝힙니다. 고전 발산은 \(1/a\)(선형)이고 양자 전기역학의 1고리 결과는 \(\ln(1/a)\)입니다(진술, 8절 머리의 표). \(a \lesssim \bar\lambda_C = 137\,r_e\)에서는 고전론 자체가 성립하지 않으므로 \(a \to r_e\)의 고전 계산을 문자 그대로 믿을 수 없습니다. 또 고전 계산의 \(m_0(a)\)는 거듭제곱으로 변하고, 뒤 책의 "흐르는 결합"은 로그로 변하는 무차원 결합입니다. 같은 것은 **논리의 뼈대**(자르기, 맨 매개변수, 고정한 관측량)뿐입니다.
  5. 뒤 책의 말로 옮기면 \(k \sim 1/a\)이고, 16장 6절의 차원 세기가 왜 질량이 거듭제곱으로 변하는지 설명합니다.
- **대표 계산**: 에너지 수지에서 아브라함-로런츠 힘 · 껍질의 자체 힘을 \(a\)의 급수로(첫 항이 \(-m_{\mathrm{em}}\dot{\mathbf v}\), 둘째 항이 \(m\tau_0\ddot{\mathbf v}\)) · 맨 질량 표와 폭주 조건
- **손 계산·코드**: `calc-radiation-damping-oscillator`(\(\ddot x + \omega_0^2x = \tau_0\dddot x\)의 특성 방정식 \(\tau_0s^3 - s^2 - \omega_0^2 = 0\): 감쇠하는 근 \(s \approx -\tfrac12\omega_0^2\tau_0 \pm i\omega_0\), 폭주하는 근 \(s \approx 1/\tau_0\). \(\omega_0\tau_0 = 0.1\)이면 \(s/\omega_0 = -0.049034 \pm 0.993924i\)와 10.098067. 꿰는 예 B: \(\omega_0\tau_0 = 2.004\times10^{-8}\), \(\Gamma_{\mathrm{rad}} = 6.409\times10^7\) s⁻¹) → `code-abraham-lorentz-solutions`(3차 방정식의 근을 `numpy.roots`로. 아브라함-로런츠 방정식을 앞으로 적분하면 작은 오차가 \(e^{t/\tau_0}\)로 자라고, 차수를 낮춘 방정식은 감쇠율 \(\omega_0^2\tau_0\)로 안정함) · `calc-bare-mass-table`(8절 머리 표의 \(m_{\mathrm{em}}/m_e\), \(m_0/m_e\) 줄) → `code-bare-mass-flow`(표를 다시 계산. 껍질의 운동 방정식 \(m_0\dot v(t) = F + \dfrac{e^2}{12\pi\varepsilon_0ca^2}\big[v(t - 2a/c) - v(t)\big]\)에서 \(v \propto e^{st}\), \(x = 2as/c\)로 두면 \(m_0x = m_{\mathrm{em}}(e^{-x} - 1)\). 양의 실근은 \(a/(c\tau_0) = 2\)에서 없고 \(0.5\)에서 \(x = 1.593624\). 고전 \(m_{\mathrm{em}}/m\)과 양자 \((3\alpha/2\pi)\ln(\bar\lambda_C/a)\)를 나란히 찍음)
  - 숫자: 1 T에서 도는 전자의 에너지 감쇠 시간 \(1/(2\tau_0\omega_{\mathrm B}^2) = 2.579\) s. 한계장 \(m_e^2c^3/(e\hbar) = 1.3233\times10^{18}\) V/m, \(4.414\times10^9\) T
- **증명 수준**: B — 디랙의 유도(세계선을 둘러싼 가는 관에서 에너지-운동량 보존으로 얻는 아브라함-로런츠-디랙 방정식. Poisson, arXiv:gr-qc/9912045 (v1)의 순서로 생각을 적고 결과를 진술). A — 껍질 자체 힘의 지연 미분 방정식 꼴(쿨롱 게이지에서 모든 차수를 유도함. 검토가 로렌츠 게이지와 \(k\) 공간 적분으로 다시 얻음). C — 양자 전기역학의 질량 보정, 엄밀한 자체 힘의 유도(Gralla-Harte-Wald), 굽은 시공간의 자체 힘, 한결같이 가속하는 전하가 복사하는가
- **예제·문제의 방향**: 복사 반작용이 중요해지는 조건(시간이 \(\tau_0\)만큼 짧거나 거리가 \(c\tau_0\)만큼 짧을 때), 자연 선폭과 양자역학 12장의 값, 10장의 광학 정리가 복사 감쇠로 맞아떨어짐, 일정한 힘에서는 반작용 힘이 0인데도 복사함(에너지는 어디서 오는가), 푸앵카레 응력을 넣으면 \(\tfrac43\)이 1이 됨, 대학원 수리 12장의 "자르기와 접촉 항의 흐름"(`eq-contact-running`)과 구조를 견주기. `[코드]` 고르게 찬 공으로 바꾸면 인수만 달라짐. (→ 『양자장론』 10·14장) 전자의 자체 에너지. (→ 『함수적 재규격화군』 6장) 척도와 매개변수
- **경계**: 13장 7절이 "\(\tfrac43\)이 나온다"까지, 이 장이 그 뜻과 질량 재규격화를 맡습니다. 양자 결과는 **진술과 출처**이고 유도는 `qft` 14장입니다. "재규격화군"이라는 말은 쓰되 이 계산을 재규격화군이라고 부르지 않습니다. 고전 원자의 붕괴 시간은 9장의 값을 링크합니다
- **증명·유도 중심**: 예

#### 16 자연 단위로 넘어가기

- **절**: 단위계가 정하는 것 · SI, 가우스, 헤비사이드-로런츠 · \(\hbar = c = 1\) · 미세 구조 상수 · 이 책의 식을 다시 쓰기 · 결합 상수의 차원 · 뒤 책으로 넘기는 표기
- **선수 장**: **12**, **13**, 15, 01
- **`id`**: 단위계의 세 상수 `def-unit-system-constants`, 세 단위계의 맥스웰 방정식 `eq-maxwell-three-systems`, 변환 규칙 `thm-unit-conversion-rules` `eq-si-to-heaviside-lorentz`, 자연 단위 `def-natural-units`, 환산 인수 `eq-natural-unit-conversions`, 미세 구조 상수 `def-fine-structure-constant` `eq-fine-structure-three-systems`, 자연 단위의 맥스웰 작용 `eq-maxwell-action-natural`, 자연 단위로 쓴 이 책의 결과 `eq-natural-unit-dictionary`, 질량 차원 `def-mass-dimension`, 결합 상수의 차원 `thm-coupling-dimension` `eq-coupling-dimension-d`, 넘기는 표기 `eq-conventions-for-qft`
- **대표 계산**: SI의 맥스웰 방정식과 로런츠 힘에서 장과 전하의 눈금을 바꾸어 헤비사이드-로런츠 꼴과 가우스 꼴을 얻음 · 이 책의 주요 결과를 \(\alpha\)와 \(m\)으로: \(a_0 = 1/(\alpha m)\), \(\mathrm{Ry} = \alpha^2m/2\), \(r_e = \alpha/m\), \(\tau_0 = 2\alpha/(3m)\), \(\sigma_{\mathrm T} = 8\pi\alpha^2/(3m^2)\), 라머 \(P = \tfrac23\alpha\,\dot{\mathbf v}^2\) · \(d\) 차원에서 \([A_\mu] = (d - 2)/2\), \([e] = (4 - d)/2\), \([G] = 2 - d\)
- **손 계산·코드**: `calc-natural-unit-conversions`(1 m \(= 5.067731\times10^6\) eV⁻¹, 1 s \(= 1.519267\times10^{15}\) eV⁻¹, 1 kg \(= 5.609589\times10^{35}\) eV, 1 GeV⁻¹ \(= 0.197327\) fm \(= 6.582120\times10^{-25}\) s, 1 GeV⁻² \(= 0.389379\) mb. 헤비사이드-로런츠 자연 단위에서 1 T \(= 195.3528\) eV², 1 V/m \(= 6.516267\times10^{-7}\) eV², \(e = 0.302822\). 가우스 자연 단위에서는 1 T \(= 692.5075\) eV², \(e = 0.085425\)) → `code-unit-converter`(질량 차원을 지수로 들고 다니는 작은 변환기를 짜서 \(\alpha/m\), \(2\alpha/(3m)\), \(8\pi\alpha^2/(3m^2)\), \(m^2/e\)에서 SI 값 \(r_e\), \(\tau_0\), \(\sigma_{\mathrm T}\), 한계장을 되찾음: \(2.817940\times10^{-15}\) m, \(6.266425\times10^{-24}\) s, \(6.652459\times10^{-29}\) m², \(1.323285\times10^{18}\) V/m)
  - 숫자: 플랑크 질량 \(1.2209\times10^{19}\) GeV, 플랑크 길이 \(1.6163\times10^{-35}\) m. 두 양성자의 중력과 전기력의 비 \(8.09\times10^{-37}\)
- **증명 수준**: C — 흐르는 \(\alpha\)(낮은 에너지의 1/137에서 \(Z\) 보손 질량 근처의 약 1/128로. 값은 "확인 필요"), 란다우 극
- **6절의 줄거리**: 작용이 무차원이라는 것에서 장과 결합 상수의 질량 차원을 셉니다. 4차원에서 \(e\)는 무차원이고(그래서 \(\alpha\)가 순수한 수), 뉴턴 상수는 질량 차원이 \(-2\)입니다. 무차원 조합 \(G\mathcal E^2\)이 에너지에 따라 자란다는 데서 "중력은 왜 다른가"를 한 문단으로 예고하고 `data-later="asymptotic-safety"`를 답니다. 15장 5절의 맨 질량이 \(1/a\)로 변한 것은 질량이 차원 있는 매개변수이기 때문임을 잇습니다. 관련·무관 연산자의 분류는 하지 않습니다(`qft` 12장, `frg` 6장).
- **예제·문제의 방향**: 가우스 단위로 쓰인 식(다른 교재의 라머 공식, 사이클로트론 진동수)을 SI로 옮기기, "\(4\pi\)는 어디에 있는가"(방정식인가 쿨롱 법칙인가), 테슬라와 가우스, 2019년 SI에서 \(\mu_0\)가 측정값이 된 뜻, \(\alpha\)가 작아서 고전론이 통하는 범위(길이의 사다리), 계량 부호가 다른 교재의 식을 이 책의 꼴로 옮기는 규칙. (→ 『양자장론』 1·13장) \(D_\mu = \partial_\mu - iqA_\mu\)
- **경계**: 새 물리는 없고 다시 쓰는 장입니다. 7절은 표 하나로 끝냅니다: 계량, \(x^\mu\), \(A_\mu\), \(F_{\mu\nu}\), \(\tilde F^{\mu\nu}\), \(J^\mu\), 작용의 부호, \(T^{\mu\nu}\), 푸리에 관례, 전자의 전하 \(q = -e\)를 이 책의 SI 꼴과 넘기는 자연 단위 꼴로 나란히 적습니다. 대학원 수리 7·9장이 이미 헤비사이드-로런츠 \(c = 1\)로 쓴 식과 글자 그대로 같아지는지 확인합니다. 분량이 130KB에 못 미칠 수 있으므로, 모자라면 3·5절의 다시 쓰기 예제와 연습문제를 늘립니다
- **증명·유도 중심**: 아니오

## 9. 검증

- **기획 때 한 검산.** 8절의 기대 값과 5절의 부호는 2026-12-25에 이 컴퓨터의 `python3`(3.15.2, NumPy 2.5.5, SciPy 1.18.1, SymPy 1.14.0, mpmath 1.3.0)로 계산했습니다. 스크립트는 세션의 scratchpad에 있고 저장소에는 넣지 않았습니다. 집필자는 이 값을 믿고 옮기지 말고 **자기 코드로 다시 얻습니다.** 다르면 본문을 맞추지 말고 보고서에 적습니다.
  - 계산한 것: 상수와 꿰는 예의 모든 값, 5-6절의 관례(SymPy로 \(F_{\mu\nu}\)의 성분, 공변 맥스웰 방정식, 쌍대 텐서와 불변량, \(T^{\mu\nu}\)의 성분·대각합·보존 식, 정준 텐서와의 차이, 라그랑지안), 5-4절의 구면·데카르트 모멘트의 관계, 구의 영상, 9점 격자와 완화법의 수렴 차수, 모멘트법의 전기 용량(실행 시간 포함), 반구와 정육면체의 급수, 격자 쌍극자 합, 헬름홀츠 코일과 고리의 장, 자기 차폐, 표피 두께와 교류 저항, 상호 인덕턴스, 진동하는 장 속 구의 \(\alpha_{\mathrm m}\), 프레넬 식과 막, 분산 관계와 합 규칙, 도파관과 공진기의 숫자, 차분 고유값, 안테나의 복사 저항, 고전 원자의 붕괴 시간, 레일리·미 산란, 공기의 감쇠 길이, 프레넬 회절의 극값, 부스트의 합성, 쌍곡선 운동, 움직이는 전하의 플럭스, 움직이는 껍질의 에너지와 운동량, 싱크로트론의 숫자와 \(F(x)\), 체렌코프 복사, 아브라함-로런츠 방정식의 근, 껍질 방정식의 폭주 근, 단위 환산.
  - **계산하지 않았거나 문헌 값인 것**(집필자가 확인): 물질 상수(5-2절), 정사각판 전기 용량의 문헌 값, 아르곤과 나트륨의 편극률, 나트륨의 수명, 공기의 굴절률, 뮤온의 수명, 가속기와 펄서의 제원, 역제곱 법칙의 검증 한계, \(Z\) 보손 질량 근처의 \(\alpha\), 전기 사중극 복사의 인수(유도로 확인할 것), 미 계수의 식(코드로 레일리 극한과 \(Q \to 2\)만 확인), 싱크로트론 스펙트럼의 유도.
- **유도와 공식은 따로 검산합니다.** 기호 계산(SymPy)이나 수치 계산으로 확인합니다. 검산 스크립트는 메인 세션이 준 scratchpad의 `chNN/` 아래에 둡니다. 보고서의 "검산한 것과 못 한 것"에 무엇을 어떻게 확인했는지 적습니다.
- **코드 상자의 코드는 그대로 실행해 확인합니다**(4-2절의 규칙 11). 실행한 Python과 패키지의 버전을 보고서에 적습니다. 브라우저의 버전(1-2절)과 로컬 버전이 다르므로, 버전에 따라 달라질 수 있는 출력(마지막 자리, 반복 횟수)은 찍지 않습니다.
- **손 계산 상자의 값은 코드와 독립적으로 한 번 더 확인합니다.** 코드가 손 계산을 따라 쓴 것이면 둘이 같이 틀릴 수 있습니다. 다른 방법(다른 공식, 잔차 검사, 8절의 기대 값)으로 대조합니다.
- **근사는 정확한 값 옆에 놓습니다.** 다중극 절단, 준정적 근사, 큰 \(\mu_r\)의 어림, 레일리 근사, 쌍극자 어림, 낮은·높은 진동수의 점근 꼴은 정확한 풀이나 수치 계산과 나란히 표로 적고, 오차가 버린 항의 크기와 맞는지 확인합니다. 수렴 속도에 대한 말("\(h^2\)로 준다", "\((d/r)^{L+1}\)로 준다")은 실제 값 두 개 이상으로 확인합니다.
- **SI 식은 차원을 한 번씩 점검합니다.** \(\varepsilon_0\), \(\mu_0\), \(c\), \(4\pi\)가 빠지거나 겹치기 쉽습니다. 숫자 예제는 단위를 붙여 대입하고, 결과의 크기를 아는 값(지구 자기장, 가시광선의 진동수, 원자의 크기)과 견줍니다.
- 장의 종류별로 꼭 확인할 것은 다음과 같습니다.
  - **1장**: 공준 2에서 되찾은 쿨롱·비오-사바르 법칙의 인수가 2~3절의 실험 법칙과 같은지. 포인팅 정리와 운동량 보존 식을 구체적인 장(평면파, 충전 중인 축전기)에 넣어 SymPy로 확인합니다.
  - **경계값 문제(2~5장)**: 모든 닫힌 꼴의 답을 잔차 검사로(라플라스 방정식, 경계 조건, 무한대의 조건). 유도 전하는 적분해 전체 전하와, 힘은 표면 압력의 적분과 견줍니다. 급수는 항 수를 바꾸어 수렴을 봅니다. 유전체와 자성체의 답은 \(\varepsilon_r \to 1\), \(\varepsilon_r \to \infty\)(도체), \(\mu_r \to 0\)(완전 반자성)의 극한을 봅니다.
  - **준정적 장과 파동(6~8장)**: \(e^{-i\omega t}\) 관례에서 흡수가 \(\operatorname{Im} > 0\)인지. 반사와 투과는 에너지 보존을, 모드는 경계 조건과 직교성을, 손실은 두 방법(벽의 전류와 포인팅 플럭스)으로 확인합니다.
  - **복사와 산란(9·10·14장)**: 일률은 각분포의 적분과 닫힌 식 두 가지로. 정적 극한과 느린 속도의 극한이 앞 장과 맞는지. 산란은 광학 정리로 점검합니다. 지연 시각이 든 미분은 차분과 견줍니다.
  - **공변 형식(11~13장)**: 부호가 걸린 모든 식을 4×4 행렬로 확인합니다. \(\Lambda^{\mathsf T}\eta\Lambda = \eta\), 수동과 능동의 구별, \(F^{0i}\)의 부호, \(\partial_\mu F^{\nu\mu}\)의 지수 순서, \(T^{00} > 0\). 5-6절의 식과 어긋나면 고치지 말고 보고합니다.
  - **15·16장**: 꿰는 예 A의 표와 맞는지. 자연 단위로 쓴 식은 SI 값으로 되돌려 숫자가 같은지 봅니다. 양자 결과를 진술할 때 출처와 타당 범위를 적었는지 봅니다.
- **연습문제의 풀이도 모두 검산합니다.** 답이 깔끔하게 떨어지지 않으면 문제의 숫자를 바꿉니다. 퀴즈의 정답과 해설도 다시 계산합니다.
- **그림 속 곡선은 실제 식으로 계산해 그립니다**(4-5절).
- **관례가 다른 곳은 본문에 적습니다.** 5절 표에 "다른 교재와 다른 점"이 있는 기호를 처음 쓰는 장은 `callout warn`으로 차이를 밝힙니다.
- **출처는 직접 확인한 것만 적습니다**(1-3절, 1-5절). 출처가 주장의 어느 항목까지 덮는지, 그 글의 단위와 계량이 이 책과 다른지도 적습니다.
- **앞 책의 정리를 끌어 쓸 때는 그 장 파일에서 가정과 식을 확인합니다.** 링크한 `id`가 실제로 있고, 그 식이 본문이 쓰는 식과 정말 같은지 봅니다(이름이 비슷한 `id`가 있습니다). 앞 책이 "『전자기학 (대학원)』 n장에서 다룬다"고 가리킨 곳(6-1절)을 자기 장이 실제로 받았는지 확인합니다.
- **끝나면 HTML을 스크립트로 점검합니다.** 앞 책 두 권의 검토에서 되풀이해 나온 것들입니다.
  - 태그 짝, `id` 중복, `a.ref`의 대상, `\( \)`·`\[ \]`의 짝, 8절의 미리 정한 `id`가 모두 있는지
  - **종류 이름 중복 0건**: 정규식 `(정리|예제|정의|공준|손 계산|코드|문제|수학 상자) <a class="ref" href="#(thm|ex|def|post|calc|code|prob|math)-`
  - **`eq-` 참조 바로 앞이 "식"**인지, 정리 이름 뒤에 식 번호를 바로 붙이지 않았는지
  - 참조 뒤 조사(을/를, 와/과, 은/는)
  - `\qquad`, `\quad`로 식 둘을 한 줄에 잇지 않았는지, `class=\"` 꼴(이스케이프된 따옴표)이 0건인지
  - 번호 식이 콜아웃이나 접은 `details` 안에 있지 않은지. `details.proof` 안에 `∎`를 쓰지 않았는지
  - 점근 뜻의 \(\sim\)에 방향이 있는지(핵심 정리, 문제, 풀이까지)
  - 인라인 분수의 분모에 곱이 있으면 괄호로 묶었는지
  - 그리스 글자 명령에 다음 글자가 붙지 않았는지: 정규식 `\\(alpha|beta|gamma|delta|varepsilon|theta|kappa|lambda|mu|nu|pi|rho|sigma|tau|phi|varphi|chi|psi|omega|hbar|cdot|quad|partial|nabla|times)[A-Za-z]`
  - **`\epsilon`이 0건**인지, 방위각에 `\phi`를 쓰지 않았는지(학부의 식을 옮긴 곳), 지수 없는 `\varepsilon`이 유전율로만 쓰였는지
  - "로렌츠 게이지"와 "로런츠 변환"의 표기를 섞지 않았는지
  - 정의에서 "A로 정한다"고 한 것이 뒤에서 풀어야 할 방정식으로 다시 나오지 않는지
  - 정리의 가정이 바로 뒤의 예에서 깨지지 않는지(무한 직선 전하에 "무한대에서 0"인 정리를 쓰는 식). 경계에 있는 예이면 그 사실을 적었는지
  - 절 도입의 한 줄 요약이 정리의 진술과 맞는지. 표를 말로 요약한 문장을 표에 없는 값까지 계산해 확인했는지
  - 표에 유도하지 않은 값이 있으면 어느 칸인지 표 아래에 밝혔는지. 증명 없이 쓴 사실은 "증명 없이 쓴다"고 밝혔는지
  - 측정값을 인용할 때 조건(온도, 압력, 파장, 진동수)을 적었는지
- **페이지 점검**은 CLAUDE.md 7절을 따릅니다. 렌더링 점검은 메인 세션이 합니다.
  - 콘솔 오류 0개, KaTeX 오류(`.katex-error`) 없음, `(참조 오류: …)` 없음
  - 가로 넘침 없음(375px). 코드 블록은 안에서 가로로 스크롤되는지 확인
  - 데스크톱, 모바일(375px), 다크 모드. SVG와 코드 상자가 다크 모드에서 보이는지
  - 손 계산·코드·공준 상자에 번호가 붙고, 실행 버튼을 누르면 "기대 출력과 같습니다"가 나오는지
- **알려진 함정**: `scipy.special.sph_harm`은 이 버전에서 `sph_harm_y(l, m, theta, phi)`로 바뀌었고 인수의 순서가 다릅니다(극각이 먼저). NumPy 2에서 `np.trapz`는 `np.trapezoid`입니다. `scipy.constants.mu_0`는 판에 따라 값이 다르므로(CODATA 2018 이전은 \(4\pi\times10^{-7}\)) 상수를 코드에 숫자로 적습니다. `scipy.special.ellipk(m)`의 인수는 \(m = k^2\)입니다. 복소 인수의 베셀 함수는 `scipy.special.jv`가 받습니다. SymPy의 `DiracDelta` 도함수가 든 적분은 부호가 틀릴 수 있으니 끝점 계산으로 직접 확인합니다.

## 10. 진행 방식

CLAUDE.md 5절의 병렬 집필 절차를 따릅니다. 이 책에 맞춘 내용은 다음과 같습니다.

### 10-1. 모델과 effort

이 책은 L4이고 L5 장은 없습니다. CLAUDE.md 4절에 따라 다음과 같이 배정합니다.

| 작업 | 단계 | model / effort |
|---|---|---|
| 기획 (이 문서, 목차) | 6 | fable / high |
| 집필 (01~16장) | 5 | opus / xhigh |
| 검토 (보통 장: 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 16) | 6 | fable / high |
| 검토 (증명·유도 중심 장: 12, 13, 14, 15) | 7 | fable / xhigh |
| 실험 코드(`assets/sims/`) | 4 | opus / high (물리·수치 정확성이 중요한 L4) |
| 책 홈 `index.html` 다시 쓰기 | 2 | sonnet / high |
| 링크·`id`·슬롯 점검, `books.js` 형식 정리 | 0 | haiku / low |

- **코드 상자의 코드는 그 장의 집필 에이전트가 씁니다.** 본문과 떼어 쓸 수 없기 때문입니다.
- **집필 서브에이전트는 동시에 최대 4개, 검토자(6단계 이상)는 동시에 최대 2개입니다.**
- `Agent`를 부를 때마다 `model`과 `effort`를 위 표대로 지정합니다.
- 최근 1년 안의 연구를 다루는 장이 없으므로 집필 보정은 없습니다.

### 10-2. 시작하기 전에 (메인 세션)

1. `data/books.js`의 `em-grad` 항목을 기획 결과로 고칩니다(장마다 `desc`를 절 목록으로, `plan.prereq`, `plan.refs`, `plan.notes`). 고친 항목 전체를 기획 때 scratchpad의 `em-plan/books-entry.js`에 써 두었습니다.
2. 장 파일은 `templates/textbook.html`을 `books/em-grad/chapters/chNN.html`로 복사해 만들고, `<body>`의 `data-book="em-grad" data-field="phys" data-chapter="chNN"`과 `<title>`을 채웁니다. 집필 에이전트에게는 이 파일 하나만 고치게 합니다.
3. 장 파일을 만든 뒤 책 `status`를 `"writing"`으로 바꿉니다(outline 책의 장 링크는 책 홈으로 가기 때문입니다).
4. 책 홈 `books/em-grad/index.html`을 다시 씁니다. 지금 것은 가목차용입니다. 양자역학 책 홈의 구성을 따르고, 0절의 전제 표, 5절의 요약을 `#notation` 표로, 1-4·1-5절의 교재를 참고 교재 표로 옮깁니다.
5. 서브에이전트 지시문 `books/em-grad/AGENTS.md`와 진행 기록 `books/em-grad/PROGRESS.md`를 만듭니다. 양자역학 책의 두 파일을 책 `id`와 장 수만 바꾸어 거의 그대로 쓸 수 있습니다. 이 가이드의 절 번호가 같기 때문입니다. 바꿀 곳은 다음입니다: 기준 장의 본보기(이 책 1장이 쓰인 뒤에는 `books/em-grad/chapters/ch01.html`), 전제하는 책이 둘이고 양자역학 책은 링크만 한다는 것, 공준 상자가 셋(1장 둘, 11장 하나)이라는 것, 통계역학 대신 "학부 전자기학을 전제하지 않는다"는 것, 9절의 이 책 고유 점검(`\epsilon` 0건, 방위각 `\varphi`, 로렌츠·로런츠, SI 차원 점검, 상수를 코드에 숫자로)을 검산 목록에 더하는 것.
6. CLAUDE.md의 "책을 이어 쓸 때" 줄에 `em-grad`를 더할지 사용자에게 묻습니다(CLAUDE.md는 사용자의 지시문이라 서브에이전트가 고치지 않습니다).
7. 검산 환경은 9절 첫머리의 것 그대로입니다. 엔진과 실행기는 이미 손 계산·코드·공준 상자를 지원합니다(`book.js`의 `KIND`에 `post`, `calc`, `code`가 있고 공준의 `data-n`을 읽는 것을 기획 때 확인). **엔진은 다른 세션이 고치는 중이므로 이 책의 집필에서는 `assets/`를 건드리지 않습니다.**

### 10-3. 순서

- **기준 장은 1장입니다.** 단독으로 먼저 쓰고, 사용자가 문체·분량·부품 쓰는 법을 확인한 뒤에 다음으로 넘어갑니다. 1장에서 확정된 것은 11-0절에 적은 뒤 병렬 집필을 시작합니다. 앞 책 두 권의 기준 장에서 정한 모양은 이미 이 문서(1-1절, 3절, 4절)에 들어 있으므로, 이 책의 1장이 새로 정할 것은 다음입니다.
  - **실험 법칙 → 공준 → 정리의 세 층을 적는 꼴**: 실험 법칙의 식에 붙이는 꼬리표, 공준 상자 앞뒤 문단의 길이, 공준에서 실험 법칙을 되찾는 정리의 진술 꼴
  - **SI 숫자 예제의 꼴**: 기호로 끝까지 푼 식 → 단위를 붙인 대입 → 결과와 크기의 감, 차원 점검을 적는 자리
  - **잔차 검사 코드의 꼴**: SymPy의 `div`·`curl` 도우미 함수(다른 장이 그대로 다시 적을 15줄), 기대 출력에 0을 찍는 법
  - **장선 그림의 꼴**: 장선과 등전위선을 계산해 그리는 법, 가우스 상자와 앙페르 고리의 그림
  - **학부의 글자를 바꾸어 옮기는 글귀**(\(V \to \phi\), \(\phi \to \varphi\))와 앞 책 두 권으로 가는 링크의 글귀, 양자역학 책으로 가는 링크의 글귀
  - 꿰는 예 A를 처음 꺼내는 방식(1장 9절에서 "이 발산은 15장까지 따라온다"를 어떻게 말할지)
- 나머지 15장은 선수 장(8절의 굵은 장)이 끝난 순서로 묶어 병렬로 씁니다. 같은 묶음 안의 장끼리는 서로 8절의 계획 `id`로 링크만 겁니다.

| 묶음 | 장 | 앞 묶음에서 필요한 것 | 비고 |
|---|---|---|---|
| 0 (기준) | 01 | — | 사용자 확인 뒤 진행 |
| 1 | 02, 05, 09, 11 | 모두 01만 | 2·4·5부의 첫 장과 1부의 둘째 장 |
| 2 | 03, 04, 06, 12 | 02 → 03·04, 05 → 06, 11 → 12 | 12는 검토 7단계 |
| 3 | 07, 10, 13, 14 | 04·05·06 → 07, 09 → 10, 12 → 13, 09·12 → 14 | 3부의 첫 장. 13·14는 검토 7단계 |
| 4 | 08, 15, 16 | 07 → 08, 13·14 → 15, 12·13 → 16 | 15는 검토 7단계. 16은 15의 계획 `id`와 8절 머리의 표만 씀 |

- 장마다 검토 서브에이전트를 띄웁니다(10-1절의 단계). 검토자는 고치지 않고 지적만 합니다. 지적은 메인 세션이 반영하거나, 그 장을 쓴 서브에이전트에게 이어서 보냅니다.
- 검토자는 동시에 2개까지이므로 한 묶음의 검토는 두 번에 나누어 돌립니다.
- 검토자에게는 본문과 함께 **코드 상자를 실제로 돌려 보게** 하고, 8절의 기대 값과도 대조하게 합니다.
- 한 묶음의 검토와 반영이 끝나면 메인 세션이 `books.js`의 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올린 뒤 페이지를 점검합니다(9절). 11-4절에 그 장의 `id`와 번호를 적고, 검토에서 나온 공통 규칙은 11-0~11-3절에 적습니다.
- 사용자가 원하면 묶음이 끝날 때마다 각 부의 첫 장(05, 07, 09, 11)을 확인받고 다음 묶음으로 넘어갑니다.
- 꿰는 예의 숫자(8절 머리의 표)는 여러 장이 함께 씁니다. 어느 장이든 표와 다른 값을 얻으면 그 묶음을 멈추고 메인 세션이 원인을 찾습니다. 5-6절의 부호도 같습니다(12장이 다른 부호를 얻으면 13~16장을 시작하지 않습니다).
- 묶음 1의 05장과 09장은 03·04장보다 먼저 쓰입니다. 구 문제의 풀이 방식과 다중극 모멘트의 정의는 8절 머리의 표와 5-4절로 맞춥니다.

### 10-4. 집필 에이전트에게 줄 것

CLAUDE.md 5-2절의 항목에 더해 다음을 프롬프트에 넣습니다(`AGENTS.md`에 적어 두고 그 절을 가리키면 됩니다).

- 이 문서의 경로와 읽을 곳(0~5절, 6-3·6-4절, 9절, 11절, 8절의 머리와 자기 장·선수 장의 항목)
- 등급(L4)과 독자(0절, 1절)
- 선수 장이 이미 쓰였으면 그 장의 파일 경로와 실제로 정의된 `id` 목록. 아직 쓰이지 않은 장은 8절의 계획 `id`만 쓰고 번호 없이 링크한다는 것
- 앞 책 두 권의 장 파일 경로(`books/math-phys/chapters/`, `books/math-phys-grad/chapters/`)와, 0절 표의 `id`로 링크한다는 것. 양자역학 책(`books/qm-grad/chapters/`)은 전제가 아니고 0절 셋째 표의 `id`로 링크만 한다는 것
- 6-1절에서 자기 장이 받을 주제
- 검산 환경: Python을 실행하는 명령과 scratchpad 경로
- 무료 원문의 목록(1-5절)과, 유료 교재는 펼쳐 볼 수 없으므로 순서와 주제만 참고한다는 것
- 고칠 수 있는 파일은 맡은 장의 HTML 하나뿐이라는 것. 커밋하지 않는다는 것. `assets/`를 고치지 않는다는 것
- 보고 형식: (1) `desc` 요약 1~2문장, (2) 만든 `id` 가운데 뒤 장이 링크할 만한 것과 자동 번호, (3) 앞 장·다른 장과 겹치거나 기대는 곳, (4) 검산한 것과 못 한 것, 코드 상자마다 버전과 실제 출력, 8절의 기대 값과 다른 것, "확인 필요" 값의 출처, (5) GUIDE·`books.js`·`assets` 변경 제안과 5절의 관례와 어긋난 것, (6) 파일 크기

### 10-5. 장을 더하거나 바꿀 때

- 장 번호, `id`, 다른 장과 다른 책의 링크가 바뀌지 않도록, 새 장은 기존 장 사이에 끼우지 않고 **17장부터 이어 붙입니다.** 후보는 다음과 같습니다.
  - 플라스마와 자기 유체 역학의 기초: `black-holes`나 천체물리 쪽 책이 필요로 하면
  - 벡터 구면 조화 함수와 다중극 복사의 완전한 이론, 미 이론의 유도
  - 굽은 시공간의 전기역학(`relativity`가 쓰인 뒤 그 책에 두는 쪽이 낫습니다)
  - 초전도체의 전기역학(런던 방정식, 플럭스 양자화): 양자역학 책의 게이지 장과 이어
- 장을 더할 때는 `books.js`, 이 문서의 2절 표·6절·8절·10-3절, 책 홈을 함께 고칩니다.
- 장을 쓰다가 앞 책에 없는 수학이 필요해지면, 이 책 안에서 길게 세우지 않고 **대학원 수리에 절이나 장을 더하는 쪽을 먼저 검토합니다**(후보: 벡터 구면 조화 함수, 타원체 좌표).
- 5절의 관례를 바꾸면 8절의 기대 값, 뒤 책의 GUIDE, DECISIONS.md 7-4절을 함께 봅니다.
- 커밋, 푸시, 브랜치 만들기는 사용자가 요청할 때만 합니다(CLAUDE.md 1절).

## 11. 집필하며 정한 것

집필과 검토에서 정한 것을 적는 절입니다. 앞 절과 겹치면 이 절이 나중 결정입니다. 기획 단계에서는 비워 둡니다.

### 11-0. 기준 장(1장)에서 정한 모양

1장을 쓰고 검토한 뒤에 정한 모양입니다(2026-12-25). 앞 책 기준 장의 모양 25가지는 이미 3절과 4절에 들어 있고, 여기에는 이 책에서 더하거나 구체화한 것을 적습니다. 3절·4절과 겹치면 여기가 기준입니다.

**세 층: 실험 법칙, 공준, 정리**

1. 실험 법칙은 상자 없이 `<b>실험 법칙: 쿨롱.</b>`(법칙이 아니면 `<b>실험 사실: 전하 보존.</b>`)으로 시작하는 문단입니다. "실험 사실로 받아들인다"를 한 번 쓰고 바로 번호 식을 둡니다. 상수의 값은 `where`에 적습니다. **2~16장은 실험 법칙의 층을 새로 만들지 않습니다.** 새 실험 사실을 받을 때만 이 꼴을 씁니다.
2. 이어서 `<b>어디까지 확인되었나.</b>` 문단을 1~3문장 둡니다. 정밀도와 출처, 그리고 **그 실험이 세 층 가운데 무엇을 시험하는지**를 적습니다(키블 저울이 시험하는 것은 패러데이 법칙이 아니라 공준 1이고, 천천히 충전하는 축전기 속의 자기장이 시험하는 것은 쿨롱 장의 변위 전류입니다). 출처는 적어도 초록에서 숫자를 확인한 것만 적습니다.
3. 실험 법칙에서 방정식을 뽑는 유도는 `box thm`으로 진술하고 상자 밖에 증명합니다. 가정을 쓰는 단계는 굵은 글씨로 "이제 정상 전류라는 가정을 쓴다"처럼 표시합니다.
4. 공준에서 되찾는 정리의 제목은 "공준에서 되찾은 ○○"입니다. 진술은 조건(유계인 원천, 정적, 멀리서 0, 유일성의 근거) → 결론 → "실험 법칙의 식 (n.k)과 같다"의 순서입니다.
5. "가우스 법칙", "앙페르 법칙"을 일반적인 경우에 쓸 때는 **공준 2**(식 `eq-maxwell-differential`, `eq-maxwell-integral`의 해당 줄)를 가리킵니다. 정리 `thm-gauss-law`, `thm-ampere-law`는 "쿨롱 적분·비오-사바르 적분에서 미분형으로"라는 정적인 진술입니다.
6. 유일하지 않은 선택(변위 전류, 포인팅 벡터, 게이지)은 유일하지 않다고 밝히고, 무엇이 그 선택을 정하는지 적습니다.
7. **모형에는 한 문장이라도 꼬리표를 붙입니다.** 옴의 법칙, 완전 도체, 고르게 감은 코일처럼 뒤 장에서 세울 모형을 미리 쓰면 "물질의 모형이다(n장)"를 그 자리에 적습니다.

**SI 숫자 예제**

8. 기호로 끝까지 푼 식 → 단위를 붙인 대입과 중간값 → 결과와 크기의 감(아는 값과 비교)의 순서입니다. 차원 점검은 `확인`에 "차원은 (A)(m)(T) = N이다" 꼴로 한 문장 적습니다.
9. 측정값은 `확인`에서 조건과 출처를 밝힙니다. 모형에서 온 값은 모형의 가정이라고 적습니다.
10. 정리의 가정 밖에 있는 이상화(무한 직선, 무한 평면, 점전하)를 예로 쓰면 그 사실을 밝히고, 적분이나 극한으로 따로 확인합니다.

**잔차 검사 코드**

11. 1장 `code-maxwell-residual`의 첫 부분을 그대로 다시 적습니다. `x, y, z, t`를 전역 기호로 두고 `div(F)`, `curl(F)`, `residual(E, B, rho, J)`를 정의합니다. `residual`은 (왼쪽 − 오른쪽)을 `[가우스, div B, [패러데이 셋], [앙페르 셋]]`로 돌려줍니다. 기호는 `positive=True`, `mu0 = 1 / (eps0 * c**2)`입니다.
12. 0은 `[0, 0, [0, 0, 0], [0, 0, 0]]`을 이름표와 함께 그대로 찍고, **넓힌 경우마다 `# 검산`과 `assert`**를 둡니다. 정확한 풀이만 보이지 말고 어긋나는 근사의 잔차도 하나 찍어 크기를 읽습니다. 기호 식의 꼴은 SymPy 판에 기대므로 되도록 0인지 아닌지나 숫자로 찍습니다.
13. 원통·구면 대칭의 장도 데카르트 성분(`-y/s`, `x/s`)으로 넣습니다. 베셀 함수는 `besselj(2, u)`를 점화식으로 바꾼 뒤 `simplify`합니다.
14. 코드의 변수 이름과 출력의 꼬리표가 본문의 글자와 겹치지 않게 합니다(반지름 \(R\)과 저항을 한 상자에서 함께 `R`로 쓰지 않음).

**장선 그림**

15. 장선은 방향장을 룽게-쿠타법으로 적분합니다. 가닥 수를 전하에 비례하게 하고(1장은 \(q\)마다 여덟), 축대칭이면 출발각의 \(\cos\)을 고르게 나눕니다(3차원에서 같은 플럭스). 평면에 그린 3차원 장선에는 "선의 간격은 세기를 나타내지 않는다"고 적습니다.
16. 자기장선이 평면 문제이면 \(A_z\)의 등간격 등고선으로 그리고 "이웃한 선 사이의 플럭스가 같다"고 적습니다.
17. 장선은 `s-acc` 실선, 등전위선은 회색 점선, 가우스 곡면과 앙페르 고리는 `s-acc2` 파선에 \(S_1\), \(C_1\) 이름표입니다. 캡션에는 가닥 수나 순환의 값을 적습니다. 경계면 그림은 (가) 납작한 상자, (나) 좁은 고리를 `fig-row`로 나란히 놓습니다.
18. 곡선은 몇 점만 뽑아 접선을 아는 3차 베지에로 이으면 그림 하나가 3~7KB입니다. SVG `<use>`로 복제한 도형에는 `svg .s-acc` 같은 클래스가 먹지 않아 검게 칠해집니다. 복제할 그룹에 `style="stroke:var(--accent)"`처럼 직접 적습니다.
19. 그림 하나만 놓을 때(viewBox 폭 480 안팎)는 svg에 `style`로 최대 폭(640px 안팎)과 가운데 맞춤을 줍니다. 그러지 않으면 데스크톱에서 화면 높이를 다 채웁니다.

**글자와 링크의 글귀**

20. 학부의 글자를 바꾸는 자리에서 장마다 한 번 적습니다. "학부는 스칼라 퍼텐셜을 \(V\)로 적었다. 이 책은 \(\phi\)로 적고, \(V\)는 전위차와 적분 영역에 쓴다." "학부는 방위각을 \(\phi\)로 적었다. 이 책은 퍼텐셜과 겹치지 않게 \(\varphi\)로 적는다."
21. 양자역학 책은 "『양자역학 (대학원)』 9장의 아하로노프-봄 위상"으로 걸고, 식의 내용을 괄호 안에 한 줄로 적습니다. 아직 없는 장은 "9장의 지연 퍼텐셜"처럼 번호 없이 이름으로 겁니다.
22. 앞 책의 정리에 증명이 걸려 있으면 `box math`로 조건까지 다시 적습니다. 본보기는 1장 2절의 헬름홀츠 정리입니다. 한 문장으로 끝나는 인용은 문장 속 링크로 충분합니다.

**꿰는 예 A와 분량**

23. 1장 9절이 "점전하 하나의 장 에너지는?"이라는 물음에서 발산을 먼저 보이고 `def-shell-electron`에서 모형을 정했습니다. \(a\)는 "전자의 크기가 아니라 자르기 반지름"입니다. 뒤 장은 `def-shell-electron`과 `eq-shell-field-energy`를 링크하고 다시 정의하지 않습니다.
24. **1장의 분량(약 160KB, 절 아홉)은 학부 전자기학을 대신하는 장이라는 예외입니다.** 다른 장은 130~150KB, 절 7~8개를 지킵니다.
**검토에서 더한 것** (장마다의 검토에서 늘어남)

- 상자 제목(`box-h`)에 수식이나 `<sub>`가 섞이면 제목 전체를 `<span>`으로 감쌉니다. 그러지 않으면 엔진의 배치가 글자 사이를 벌립니다(8장).
- 문헌의 "굴절률에서 계산한" 레일리 단면적에는 비등방성(킹) 인수가 들어 있습니다. 이 책의 식과 견줄 때는 인수를 뺀 값과 넣은 값을 나란히 적습니다(10장).
- 반올림해 찍은 값을 다시 반올림해 표에 옮기지 않습니다. 격자에서 찾은 극값의 자리는 격자 간격과 같은 자릿수로 찍습니다(10장).
- 다른 글이 인용한 값을 "측정값"이라 부르지 않습니다. 원래 잰 글을 못 봤으면 "문헌이 쓰는 값"입니다. "정적인 값"에는 잰 진동수를 적습니다(4장).
- "상대 오차"는 무엇에 견준 것인지 밝히고 한 절에서 두 기준을 섞지 않습니다(4장).
- "뒤 절에서 다시 쓴다"고 적은 정리는 정말 그 절에서 씁니다(4장).
- 유일성 정리는 **경계값이 표면마다 상수인 도체**(2장)와 **임의의 경계값**(학부 17장 `thm-uniqueness-laplace`)을 가려 링크합니다. 끝없는 관과 기둥도 가정 밖입니다(3장).
- "거의 반비례한다" 같은 비례 관계는 한 자릿수 이상에서 확인하고 씁니다(3장).
- 앞 책의 예제 제목을 훑어 같은 계산을 되풀이하지 않는지 봅니다. 겹치면 인용하고 더한 것을 밝힙니다(3장).
- "가장 크다"에는 **무엇을 고정하는지**를 적습니다(흡수가 가장 큰 것이 단위 부피인지 구 하나인지, 진동수를 바꾸는지 반지름을 바꾸는지. 6장).
- 에너지 식을 대칭의 근거로 쓸 때 그 에너지 식이 이미 대칭을 쓰지 않았는지 봅니다(6장).
- 복소 진폭은 장마다 처음 쓰는 자리에 관례 한 문장을 둡니다. 닫힌 꼴을 `assert`의 기준으로 쓰면 유도나 링크를 붙입니다(6장).
- 출처의 표와 끝자리가 다르면 "역수다"처럼 같은 값인 듯 쓰지 않습니다(6장).
- 어림 식에는 **버린 항의 크기**를 적고, 핵심 정리에도 조건을 함께 적습니다. "수치로 구했다"는 표에는 무엇을 계산했는지 식을 적습니다(5장).
- 극한으로 얻은 모형(\(\mu_r \to 0\), \(\varepsilon_r \to \infty\))에 원래 정리를 그대로 쓰지 않습니다. 가정이 그 극한을 덮는지 봅니다(5장).
- 최근 논문의 물질 값은 시료와 맞춘 모형을 함께 적습니다(5장).
- "가장 낮은 차수의 식"에는 그 모멘트가 **0이 아니라는 조건**을 붙입니다. 교차항 하나만 계산한 식에는 "○○의 몫"이라고 적습니다(9장).
- 충분조건을 "~이어야 한다"로 쓰지 않습니다(9장).
- 풀이가 코드가 찍지 않은 값을 말로 견주면("더 세다", "더 가깝다") 실제로 찍어 보고 씁니다(9장의 치명 지적).
- 그린 함수를 쓰는 장은 부호와 \(4\pi\)가 잭슨, 대학원 수리 12장과 다르다는 것을 한 번 밝힙니다(9장).
- **무한 평면·원기둥·선전하는 유일성 정리(2장 `thm-uniqueness-conductors`)의 가정 밖**입니다. 그런 배치를 풀 때는 그 사실과 무엇이 해를 정하는지(대칭, 유한한 배치의 극한)를 한 번 밝힙니다(2장).
- "보정은 0.1%보다 작다" 같은 말은 그 숫자를 계산한 스크립트가 있을 때만 씁니다(2장의 치명 지적).
- 실험의 숫자는 FAQ나 백과사전의 요약이 아니라 **논문 초록이나 원문의 값**을 씁니다. 확인되지 않으면 숫자를 빼고 무엇을 시험했는지만 적습니다(11장).
- 시계 맞춤, 게이지처럼 약속이 섞인 진술은 어디까지가 약속이고 어디부터가 측정할 수 있는 내용인지 한 문장으로 가릅니다(11장).
- 그림 속 보조선은 캡션이 말하는 점을 실제로 지나는지 좌표로 확인합니다(11장).
- 코드 상자의 `data-check`에 식 `id`를 넣었으면 그 식의 값마다 `assert`를 둡니다(11장).
- 수식 안에 ″(U+2033) 같은 유니코드 기호를 넣지 않습니다. 각의 초는 수식 밖에 씁니다(11장).

25. 절 번호를 글자로 쓴 곳("1.5절에서")은 절을 나누면 손으로 고쳐야 합니다. 나눈 뒤 `grep '[0-9]\.[0-9]절'`로 다시 봅니다.

### 11-1. 관례와 기호

- **정상 전류**는 \(\rho\)와 \(\mathbf J\)가 **모두** 시간에 따라 변하지 않는 흐름입니다. \(\nabla\cdot\mathbf J = 0\)이어도 \(\mathbf J\)가 변하면 비오-사바르 법칙은 근사입니다(1장 3절. 5장이 이어받음).
- 자기 전하는 Wb로 재는 관례입니다(\(\nabla\cdot\mathbf B = \rho_{\mathrm m}\), \(qg = 2\pi\hbar n\)). 5장과 12장이 같은 관례를 씁니다.
- **법선의 방향**: 도체 표면의 \(\hat{\mathbf n}\)은 도체에서 진공으로 향합니다(\(\sigma = \varepsilon_0E_n\)). 그린 정리의 \(\hat{\mathbf n}'\)은 적분 영역 \(V\)의 바깥, 곧 도체 속으로 향합니다(2장. 3장도 같음).
- 5장이 정한 글자: 자기 스칼라 퍼텐셜 \(\phi_{\mathrm m}\)(\(\mathbf H = -\nabla\phi_{\mathrm m}\)), 유효 자기 전하 \(\rho_M = -\mu_0\nabla\cdot\mathbf M\)·\(\sigma_M = \mu_0\mathbf M\cdot\hat{\mathbf n}\)(Wb로 잼. 진짜 단극 \(\rho_{\mathrm m}\)과 다름), 잔류 자기장 \(B_{\mathrm r}\). **감자 인자와 감극 인자는 둘 다 필기체 \(\mathcal N\)**입니다(4장과 5장).
- 6장이 정한 글자: 전하 완화 시간 \(\tau_\rho\), 자기 확산 계수 \(D_{\mathrm m}\), 확산 모드의 시간 \(\tau_n\), 도선의 반지름 \(\rho_w\), 판과 벽의 두께 \(w\)(인덕턴스 \(L\)과 구별), 결합 계수 \(k_{12}\), 도선을 따라 흐르는 속도 \(\mathbf u\).
- 10장이 정한 글자: 전체 효율 \(Q_{\mathrm{tot}}\)(광학의 \(Q_{\mathrm{ext}}\)), 산란체 수 \(N_{\mathrm s}\), 감쇠 길이 \(\ell_{\mathrm s}\), 가리개 법선과의 각 \(\vartheta\).
- 12장이 정한 글자: 표류 속도 \(\mathbf v_{\mathrm D} = \mathbf E\times\mathbf B/B^2\)(1장의 표류 속력 \(v_{\mathrm d}\)와 구별), 자기 4-전류 \(\partial_\mu\tilde F^{\mu\nu} = J_{\mathrm m}^\nu/c\). 행렬 안에서는 `\tfrac` 대신 `E_x/c` 꼴로 씁니다(줄이 겹침).
- **부스트의 합성**: \(\Lambda(\boldsymbol\beta_2)\Lambda(\boldsymbol\beta_1) = R\,\Lambda(\boldsymbol\beta) = \Lambda(R\boldsymbol\beta)\,R\). \(R\)은 성분을 돌리는 행렬이고 관성계의 축은 그 반대로 돕니다. 토머스 세차의 \(\boldsymbol\omega_{\mathrm T}\)는 실험실에서 곧바로 부스트한 축에 대한 자이로스코프 축의 각속도(실험실 시간)입니다. 12장과 14장이 같은 뜻으로 씁니다(11장).
- \(\kappa\)는 14장의 \(1 - \hat{\mathbf n}\cdot\boldsymbol\beta\)입니다. 다른 장은 다른 글자를 씁니다.
- 8장이 정한 글자: \(\xi = f_{10}/f\), 규격화 진동수 \(\mathcal V\)(문헌의 \(V\)), 벽의 손실 \(P'_{\text{벽}}\), 단위 길이의 에너지 \(U'\). 베셀 함수의 영점은 8장이 \(x_{mn}\), 3장과 학부 13장이 \(\alpha_{mn}\)입니다. 8장이 그 차이를 밝힙니다.
- 7장이 정한 글자: 어드미턴스 \(q\)(\(q_s = n\cos\theta\), \(q_p = n/\cos\theta\)), 군굴절률 \(n_{\mathrm g}\). 유전 함수의 \(N\)은 전자의 수 밀도, 로런츠-로렌츠 식의 \(N\)은 분자의 수 밀도입니다(본문이 밝힘).
- 15장이 정한 글자: \(\chi\)는 정지틀의 장 ÷ 한계장(게이지 함수 \(\chi\)와 다름), \(W\)는 껍질의 에너지 함수, \(T = 2a/c\), 한계장 \(E_{\mathrm c}\)·\(B_{\mathrm c}\), 순간 정지틀의 장 \(\mathbf E'\)·\(\mathbf B'\)(15.6절).
- **사이클로트론 진동수는 책 전체에서 \(\omega_{\mathrm B} = eB/m_e\)입니다**(7·9·15·16장). \(\omega_c\)는 14장의 임계 진동수에만 씁니다. 『양자역학 (대학원)』 9장은 사이클로트론 진동수를 \(\omega_c\)로 적으니 링크할 때 밝힙니다(15장 검토).
- 16장이 정한 글자: 단위계의 세 상수 \(\kappa_{\mathrm E}\), \(\kappa_{\mathrm B}\), \(\kappa_{\mathrm L}\)(늘 첨자. 14장의 \(\kappa\)와 다름), 전하의 눈금 \(\xi\), 플랑크 질량 \(M_{\mathrm P}\), 가우스 단위의 전도도 \(\sigma_{\mathrm G}\). 한계장은 15장과 같은 \(E_{\mathrm c}\), 에너지는 16장에서도 \(\mathcal E\), 선전하 밀도는 \(\lambda_q\)입니다.
- 13장이 정한 글자: 일반적인 장 \(\psi_k\)(\(k\)는 성분 번호. 스칼라 퍼텐셜 \(\phi\), 병진의 \(a^\nu\)와 구별), 정지틀 응력의 적분 \(\Sigma\), 원천 없는 라그랑지안 \(\mathcal L_0\), 전송선의 단위 길이 상수 \(C_\ell\)·\(L_\ell\).
- 14장이 정한 글자: 궤도면에서 잰 각 \(\vartheta\)와 \(w = \gamma\vartheta\)(14.4절의 \(w = \gamma\theta\)도 같은 "γ × 각". 제곱을 \(w\)로 적지 않습니다), 도플러 인자 \(\mathcal D = 1/(\gamma\kappa)\). 14.7절에서 굵지 않은 \(n\)은 굴절률, \(\hat{\mathbf n}\)은 방향. 15·16장이 14장의 `id` 여덟 개를 링크하므로 이름을 바꾸지 않습니다. \(\omega_{\mathrm c}\) 아래의 일률은 꼭 절반이 아니라 0.500005입니다.
- **프라임의 뜻**: 11장부터 프라임은 다른 관성계입니다. 게이지 변환은 화살표(\(A_\mu \to A_\mu + \partial_\mu\chi\))로 적습니다. 퍼텐셜은 "4-벡터로 고를 수 있다"고 씁니다(다른 선택과는 게이지 변환만큼 다름. 12장).
- 9장이 정한 글자: 유효 쌍극자 \(\mathbf p_{\mathrm{eff}}(\hat{\mathbf n})\), \(Q(\hat{\mathbf n})_i = Q_{ij}n_j\), 자기 다중극 모멘트 \(M_{lm}\)(자화 \(\mathbf M\)과 다름), 배열 인자 \(F\)와 가중치 \(w_j\), 원천의 각속도 \(\omega_{\mathrm r}\).
- 1장이 정한 글자: 가로 전류 \(\mathbf J_{\mathrm T} = \mathbf J - \varepsilon_0\nabla\partial_t\phi\), 쿨롱 장 \(\mathbf E_{\mathrm C}\), 표류 속력 \(v_{\mathrm d}\), 토로이드의 감은 수 \(N_{\mathrm t}\)(수 밀도 \(N\)과 구별), 역제곱 지수의 어긋남 \(\eta\).

### 11-2. 장 사이의 몫

- **5장**: 정상 전류의 \(\mathbf A\) 적분과 \(\nabla\cdot\mathbf A = 0\)은 1장 3절(`eq-steady-current-potential`, `thm-ampere-law`의 증명)에 있습니다. 다시 유도하지 않고 링크한 뒤 계산으로 갑니다. 무한 직선, 솔레노이드, 토로이드의 \(\mathbf B\)도 1장이 구했습니다.
- **6장**: 움직이는 고리의 플럭스 규칙은 1장이 증명했습니다. 6장은 물질 회로, 미끄럼 접점, 단극 발전기의 일률 수지, 인덕턴스를 맡습니다(8절 6장 항목). 정상이 아닌 전류에 비오-사바르 적분을 쓰면 쿨롱 장의 변위 전류까지 들어 있다는 것은 1장 `prob-finite-wire-displacement-current`입니다.
- **7·8장**: 옴의 법칙은 6장 `def-ohms-law`, 표면 저항은 6장 `eq-surface-resistance`입니다. 다시 유도하지 않습니다. 전하 완화 시간의 모형 한계(드루데 모형의 \(e^{-t/(2\tau_{\mathrm c})}\))는 7장이 받습니다.
- **3장이 뒤 장에 주는 것**: 표면 전하의 계수 `eq-sphere-surface-charge-legendre`, 원천을 안팎으로 가르는 `eq-inside-outside-separation`, 헬름홀츠 그린 함수의 구면 전개 `prob-helmholtz-green-spherical`(9장).
- **유전체의 평면 경계**는 4장 정리 `thm-uniqueness-dielectrics`의 가정 안입니다(조각이 유계일 것을 요구하지 않음). 도체의 무한 평면이 2장 정리의 가정 밖인 것과 다릅니다.
- **2장**: 도체 표면의 압력 \(\sigma^2/(2\varepsilon_0)\)은 1장 `prob-sheet-force-average-field`가 평균 장의 논법으로 예고했습니다.
- **8장**: 1장 `prob-strip-line-power`(띠 두 장)가 특성 임피던스의 예고입니다.
- **9장의 `id`**: 10장이 `thm-far-field-radiation`, `eq-effective-dipole`, `ex-sodium-classical-lifetime`을 링크합니다. 바꾸지 않습니다.
- **15장**: 10장 `eq-frequency-dependent-damping`이 광학 정리에서 \(\Gamma_{\mathrm{rad}}(\omega) = \omega^2\tau_0\)을 이미 얻었습니다. 15장은 힘에서 같은 값을 얻습니다.
- **12장과 13장**: 움직이는 껍질의 장은 12장 `eq-moving-shell-field`, 그 에너지와 운동량은 13장입니다. 전하의 불변은 12장이 실험 사실로 받습니다.
- **13장**: 1장 `prob-solenoid-axis-charge-angular-momentum`이 장의 각운동량이 물체로 건너가는 것을 계산했습니다.

### 11-3. 더한 용어

| 한국어 | 영어 | 메모 |
|---|---|---|
| 껍질 전자 | — | 전하 \(e\)가 반지름 \(a\)인 구 껍질에 퍼진 모형. 꿰는 예 A |
| 면전류, 표면 전류 밀도 | surface current, surface current density | 면 위를 흐르는 전류가 면전류, 그 밀도 \(\mathbf K\)가 표면 전류 밀도 |
| 포인팅 벡터의 플럭스(포인팅 플럭스) | Poynting flux | "선속"은 쓰지 않음 |
| 건너뜀 조건 | jump condition | 경계면 양쪽 장의 차이 |
| 가로 전류 | transverse current | 쿨롱 게이지에서 \(\mathbf A\)의 원천 |
| 중첩 원리 | superposition principle | |
| 표류 속력 | drift speed | |
| 숨은 운동량 | hidden momentum | 진술까지만 |
| 렌츠 법칙 | Lenz's law | |
| 퍼텐셜 계수, 용량 계수 | potential coefficient, capacitance coefficient | 2장 |
| 과완화법 | successive over-relaxation (SOR) | 2장 |
| 상반 정리, 무게 퍼텐셜 | reciprocation theorem, weighting potential | 2장 |
| 이중 적분 방정식 | dual integral equations | 3장 |
| 모서리 지수 | edge exponent | 3장 |
| 국소장 | local field | 4장 |
| 비유전율, 전기 감수율 | relative permittivity, electric susceptibility | 4장 |
| 유효 자기 전하 | effective magnetic charge | 5장 |
| 감자장, 감자 인자 | demagnetizing field, demagnetizing factor | 5장. 4장의 감극 인자와 짝 |
| 잔류 자기장, 보자력, 이력 | remanence, coercivity, hysteresis | 5장 |
| 완전 반자성체 | perfect diamagnet | 5장 |
| 옴의 법칙, 저항 | Ohm's law, resistance | 6장 |
| 노이만 공식 | Neumann formula | 6장 |
| 내부 인덕턴스, 결합 계수 | internal inductance, coupling coefficient | 6장 |
| 단극 발전기 | homopolar generator | 6장 |
| 편광도, 자연광 | degree of polarization, natural light | 7장 |
| 군굴절률 | group index | 7장 |
| 앞머리, 선행파 | front, precursor | 신호의 앞머리는 \(c\)를 넘지 못함. 7장 |
| 관내 파장, 특성 임피던스 | guide wavelength, characteristic impedance | 8장 |
| 턱 도파관 | ridge waveguide | 8장 |
| 개구수, 코어와 클래딩 | numerical aperture, core and cladding | 8장 |
| 선행 풀이 | advanced solution | 지연 풀이의 짝. 9장 |
| 예피멘코 식 | Jefimenko's equations | 9장 |
| 전기·자기 다중극 장 | electric/magnetic multipole field | 9장 |
| 지향성, 급전점 | directivity, feed point | 9장 |
| 배열 인자 | array factor | 9장 |
| 산란 진폭, 효율 | scattering amplitude, efficiency | 10장 |
| 구조 인자 | structure factor | 10장 |
| 크기 변수, 산란면, 광학 두께 | size parameter, scattering plane, optical depth | 10장 |
| 프레넬 수, 기울기 인수 | Fresnel number, obliquity factor | 10장 |
| 상보적인 가리개 | complementary screens | 바비네 원리. 10장 |
| 사건, 세계선 | event, world line | 11장 |
| 전하의 불변 | invariance of charge | 12장 |
| 가우스 단위, 헤비사이드-로런츠 단위 | Gaussian units, Heaviside-Lorentz units | 16장 |
| 질량 차원, 플랑크 질량, 란다우 극 | mass dimension, Planck mass, Landau pole | 16장 |
| 묶는 응력 | binding stress (Poincaré stress) | 껍질을 묶는 응력. 13·15장이 같은 말을 씀 |
| 작용의 대칭, 닫힌 계, 동시면 | symmetry of the action, closed system, simultaneity surface | 13장 |
| 속도 장, 가속도 장 | velocity field, acceleration field | 14장 |
| 휨 자석, 언듈레이터 | bending magnet, undulator | 14장 |
| 임계 광자 에너지, 자유 전자 레이저, 전이 복사 | critical photon energy, free-electron laser, transition radiation | 14장 |
| 쇼트 에너지 | Schott energy | \(-m\tau_0\mathbf v\cdot\dot{\mathbf v}\). 15장 |
| 차수 낮추기, 란다우-리프시츠 방정식 | reduction of order, Landau-Lifshitz equation | 15장 |
| 한계장, 저장 고리 | critical field, storage ring | 14·15장 |
| 쌍대 회전 | duality rotation | 진술까지. 12장 |
| 등가 광자 근사 | equivalent photon approximation | 이름만. 12장 |
| 순간 정지틀 | instantaneous rest frame | 11장 |
| 고유 길이, 시계 가정 | proper length, clock hypothesis | 11장 |
| 표준 배치 | standard configuration | 두 관성계의 축이 나란하고 \(x\) 방향으로 움직이는 배치. 11장 |
| 키블 저울 | Kibble balance | |

### 11-4. 장마다 실제로 만든 `id`

뒤 장이 번호를 붙여 링크할 때 쓰는 표입니다(렌더링된 번호). 장을 `draft`로 올린 뒤에는 `id`를 바꾸지 않습니다.

**01 맥스웰 방정식 다시 세우기** (2026-12-25, 절 9개, 164KB)

- 공준: 1 `post-lorentz-force`, 2 `post-maxwell-equations`
- 정의: 1.1 `def-charge-current-density`, 1.2 `def-em-potentials`, 1.3 `def-lorenz-gauge`, 1.4 `def-coulomb-gauge`, 1.5 `def-field-energy-density`, 1.6 `def-poynting-vector`, 1.7 `def-field-momentum-density`, 1.8 `def-maxwell-stress-tensor`, 1.9 `def-shell-electron`
- 정리: 1.1 `thm-gauss-law`, 1.2 `thm-ampere-law`, 1.3 `thm-flux-rule`, 1.4 `thm-charge-conservation`, 1.5 `thm-static-laws-recovered`, 1.6 `thm-jump-conditions-vacuum`, 1.7 `thm-gauge-freedom`, 1.8 `thm-poynting`, 1.9 `thm-field-momentum-conservation`
- 식: (1.1) `eq-point-charge-sources`, (1.2) `eq-charge-continuity`, (1.3) `eq-lorentz-force-postulate`, (1.4) `eq-lorentz-force-density`, (1.5) `eq-coulomb-law`, (1.6) `eq-coulomb-field`, (1.7) `eq-coulomb-potential`, (1.8) `eq-gauss-law-static`, (1.9) `eq-symmetric-charge-fields`, (1.10) `eq-biot-savart-law`, (1.11) `eq-ampere-law-static`, (1.12) `eq-steady-current-potential`, (1.13) `eq-symmetric-current-fields`, (1.14) `eq-faraday-law`, (1.15) `eq-emf-moving-loop`, (1.16) `eq-flux-rule`, (1.17) `eq-displacement-current`, (1.18) `eq-maxwell-differential`, (1.19) `eq-maxwell-integral`, (1.20) `eq-jump-conditions-vacuum`, (1.21) `eq-vacuum-wave-speed`, (1.22) `eq-capacitor-magnetic-field`, (1.23) `eq-fields-from-potentials`, (1.24) `eq-potential-equations-general`, (1.25) `eq-gauge-transformation-fields`, (1.26) `eq-lorenz-condition`, (1.27) `eq-potential-wave-equations`, (1.28) `eq-coulomb-gauge-equations`, (1.29) `eq-field-energy-density`, (1.30) `eq-poynting-vector`, (1.31) `eq-poynting-theorem`, (1.32) `eq-field-momentum-density`, (1.33) `eq-maxwell-stress-tensor-fields`, (1.34) `eq-field-momentum-balance`, (1.35) `eq-absorbed-light-pressure`, (1.36) `eq-si-defining-constants`, (1.37) `eq-mu0-from-alpha`, (1.38) `eq-vacuum-impedance`, (1.39) `eq-shell-field-energy`
- 예제: 1.1 `ex-copper-wire-drift`, 1.2 `ex-symmetric-charge-fields`, 1.3 `ex-symmetric-current-fields`, 1.4 `ex-sliding-rod-changing-field`, 1.5 `ex-uniform-fields-gauges`, 1.6 `ex-capacitor-energy-inflow`, 1.7 `ex-sunlight-field-pressure`
- 수학 상자 1.1 `math-helmholtz-uniqueness`. 손 계산 1.1 `calc-capacitor-displacement-current`, 1.2 `calc-shell-field-energy`. 코드 1.1 `code-maxwell-residual`, 1.2 `code-field-energy-integral`
- 문제: 1.1 `prob-moving-line-charges`, 1.2 `prob-coulomb-exponent-null-test`, 1.3 `prob-homopolar-disk`, 1.4 `prob-finite-wire-displacement-current`, 1.5 `prob-sheet-force-average-field`, 1.6 `prob-lorenz-gauge-plane-wave-modes`, 1.7 `prob-strip-line-power`, 1.8 `prob-solenoid-axis-charge-angular-momentum`, 1.9 `prob-uniform-ball-self-energy`, 1.10 `prob-code-vacuum-field-test`

**11 특수상대론** (2026-12-25, 절 7개, 139KB)

- 공준: `post-relativity`
- 정의: 11.1 `def-inertial-frame`, 11.2 `def-proper-time`, 11.3 `def-four-velocity`, 11.4 `def-four-acceleration`, 11.5 `def-four-momentum`
- 정리: 11.1 `thm-light-speed-invariance`, 11.2 `thm-lorentz-transformation`, 11.3 `thm-interval-invariance`, 11.4 `thm-relativistic-momentum`, 11.5 `thm-boost-composition`
- 예제: 11.1 `ex-galilean-wave-equation`, 11.2 `ex-michelson-fringe-shift`, 11.3 `ex-lorentz-wave-operator`, 11.4 `ex-oblique-boost`, 11.5 `ex-atmospheric-muon`, 11.6 `ex-rod-in-garage`, 11.7 `ex-water-light-drag`, 11.8 `ex-ion-doppler-test`, 11.9 `ex-hyperbolic-motion`, 11.10 `ex-electron-speed-limit`, 11.11 `ex-antiproton-threshold`, 11.12 `ex-thomas-circular-orbit`
- 수학 상자: 11.1 `math-four-vector-rules`
- 손 계산: 11.1 `calc-hyperbolic-travel`, 11.2 `calc-boost-composition`
- 코드: 11.1 `code-hyperbolic-motion`, 11.2 `code-lorentz-kinematics`
- 식: (11.1) `eq-galilean-transformation`, (11.2) `eq-galilean-wave-equation`, (11.3) `eq-relativity-principle`, (11.4) `eq-lorentz-boost-x`, (11.5) `eq-linear-ansatz`, (11.6) `eq-interval-em`, (11.7) `eq-wave-operator-invariance`, (11.8) `eq-lorentz-boost-general`, (11.9) `eq-boost-matrix-components`, (11.10) `eq-lorentz-differences`, (11.11) `eq-time-dilation`, (11.12) `eq-length-contraction`, (11.13) `eq-relativistic-velocity-addition`, (11.14) `eq-gamma-composition`, (11.15) `eq-fresnel-drag`, (11.16) `eq-wave-vector-boost`, (11.17) `eq-doppler-shift`, (11.18) `eq-aberration`, (11.19) `eq-doppler-product`, (11.20) `eq-proper-time-em`, (11.21) `eq-four-velocity-components`, (11.22) `eq-four-acceleration-components`, (11.23) `eq-four-acceleration-norm`, (11.24) `eq-hyperbolic-motion`, (11.25) `eq-four-momentum-components`, (11.26) `eq-energy-momentum-relation`, (11.27) `eq-relativistic-equation-of-motion`, (11.28) `eq-relativistic-power`, (11.29) `eq-force-acceleration`, (11.30) `eq-threshold-energy`, (11.31) `eq-boost-composition`, (11.32) `eq-thomas-precession`, (11.33) `eq-thomas-circular`
- 문제: 11.1 `prob-event-order`, 11.2 `prob-doppler-rapidity`, 11.3 `prob-sticking-collision`, 11.4 `prob-force-not-parallel`, 11.5 `prob-beamed-photon-density`, 11.6 `prob-twin-worldlines`, 11.7 `prob-pion-decay-muon`, 11.8 `prob-laser-backscatter`, 11.9 `prob-accelerated-ship-clocks`, 11.10 `prob-code-general-rotation`

**02 정전기의 경계값 문제** (2026-12-25, 절 7개, 138KB)

- 정의: 2.1 `def-conductor-equilibrium`, 2.2 `def-dirichlet-green-function`, 2.3 `def-capacitance-coefficients`
- 정리: 2.1 `thm-conductor-properties`, 2.2 `thm-uniqueness-conductors`, 2.3 `thm-thomson`, 2.4 `thm-green-solution-poisson`, 2.5 `thm-green-reciprocation`, 2.6 `thm-capacitance-symmetric`
- 예제: 2.1 `ex-charged-sphere-air`, 2.2 `ex-hollow-conductor-shielding`, 2.3 `ex-two-spheres-wire`, 2.4 `ex-parallel-plates-induced-current`, 2.5 `ex-electron-image-states`, 2.6 `ex-conducting-sphere-images`, 2.7 `ex-two-spheres-capacitance`
- 수학 상자: 2.1 `math-green-representation-poisson`
- 손 계산: 2.1 `calc-image-sphere-induced-charge`, 2.2 `calc-relaxation-nine-points`, 2.3 `calc-square-plate-one-panel`
- 코드: 2.1 `code-image-sphere-check`, 2.2 `code-laplace-relaxation`, 2.3 `code-capacitance-moments`
- 식: (2.1) `eq-conductor-surface-field`, (2.2) `eq-conductor-problem`, (2.3) `eq-electrostatic-energy`, (2.4) `eq-thomson-difference`, (2.5) `eq-green-representation-potential`, (2.6) `eq-green-boundary-conditions`, (2.7) `eq-green-solution-poisson`, (2.8) `eq-green-kernel-induced-charge`, (2.9) `eq-green-reciprocation`, (2.10) `eq-induced-charge-weighting`, (2.11) `eq-plane-image-potential`, (2.12) `eq-plane-induced-charge`, (2.13) `eq-image-force-plane`, (2.14) `eq-sphere-image-charge`, (2.15) `eq-sphere-induced-charge`, (2.16) `eq-charged-sphere-force`, (2.17) `eq-conducting-sphere-polarizability`, (2.18) `eq-conducting-sphere-uniform-field`, (2.19) `eq-cylinder-image-line`, (2.20) `eq-capacitance-coefficients`, (2.21) `eq-capacitance-energy`, (2.22) `eq-force-from-capacitance`, (2.23) `eq-relaxation-update`, (2.24) `eq-moment-method-system`, (2.25) `eq-rectangle-panel-potential`
- 문제: 2.1 `prob-sphere-halves-force`, 2.2 `prob-force-charge-or-voltage`, 2.3 `prob-schottky-lowering`, 2.4 `prob-corner-images`, 2.5 `prob-equal-charge-sphere`, 2.6 `prob-two-wires-by-images`, 2.7 `prob-thomson-capacitance-bound`, 2.8 `prob-concentric-spheres-reciprocation`, 2.9 `prob-code-rectangle-capacitance`, 2.10 `prob-plates-green-eigenfunctions`, 2.11 `prob-relaxation-two-sides`

**09 국소 원천의 복사** (2026-12-25, 절 7개, 153KB)

- 정의: 9.1 `def-radiation-zones`, 9.2 `def-electric-magnetic-multipole`, 9.3 `def-thin-antenna-model`, 9.4 `def-radiation-resistance`
- 정리: 9.1 `thm-retarded-potentials`, 9.2 `thm-far-field-radiation`, 9.3 `thm-dipole-radiation`, 9.4 `thm-magnetic-quadrupole-radiation`, 9.5 `thm-multipole-radiation-order`, 9.6 `thm-rotating-source-angular-momentum`
- 예제: 9.1 `ex-current-sheet-switch-on`, 9.2 `ex-breathing-sphere`, 9.3 `ex-antiparallel-dipoles-exact`, 9.4 `ex-crossed-dipoles`, 9.5 `ex-hydrogen-21cm-rate`, 9.6 `ex-general-power-check`, 9.7 `ex-sodium-classical-lifetime`
- 수학 상자: 9.1 `math-retarded-green-function`
- 손 계산: 9.1 `calc-dipole-radiation-numbers`, 9.2 `calc-half-wave-antenna`
- 코드: 9.1 `code-dipole-exact-fields`, 9.2 `code-antenna-pattern`
- 식: (9.1) `eq-retarded-green-em`, (9.2) `eq-retarded-potentials-lorenz`, (9.3) `eq-jefimenko-fields`, (9.4) `eq-current-sheet-fields`, (9.5) `eq-complex-poynting-average`, (9.6) `eq-harmonic-vector-potential`, (9.7) `eq-harmonic-fields`, (9.8) `eq-current-integral-dipole`, (9.9) `eq-oscillating-dipole-fields`, (9.10) `eq-current-fourier`, (9.11) `eq-far-field-radiation`, (9.12) `eq-dipole-angular-distribution`, (9.13) `eq-dipole-radiated-power`, (9.14) `eq-dipole-complex-flux`, (9.15) `eq-dipole-field-time-domain`, (9.16) `eq-larmor-formula`, (9.17) `eq-classical-atom-collapse`, (9.18) `eq-radiative-damping-rate`, (9.19) `eq-effective-dipole`, (9.20) `eq-magnetic-dipole-radiation`, (9.21) `eq-quadrupole-radiation`, (9.22) `eq-four-direction-average`, (9.23) `eq-antiparallel-dipole-power`, (9.24) `eq-crossed-dipole-pattern`, (9.25) `eq-21cm-emission-rate`, (9.26) `eq-radiation-multipole-moments`, (9.27) `eq-multipole-power-general`, (9.28) `eq-antenna-current`, (9.29) `eq-linear-antenna-pattern`, (9.30) `eq-directivity`, (9.31) `eq-half-wave-resistance`, (9.32) `eq-array-factor`, (9.33) `eq-radiation-recoil-force`, (9.34) `eq-rotating-source-ratio`, (9.35) `eq-dipole-torque-rate`
- 문제: 9.1 `prob-retarded-advanced-difference`, 9.2 `prob-dipole-switching-pulse`, 9.3 `prob-rotating-dipole-pattern`, 9.4 `prob-cyclotron-radiation-loss`, 9.5 `prob-classical-quantum-emission`, 9.6 `prob-equal-charge-mass-ratio`, 9.7 `prob-pulsar-braking`, 9.8 `prob-small-loop-antenna`, 9.9 `prob-monopole-over-ground`, 9.10 `prob-code-beam-steering`

**05 정자기** (2026-12-25, 절 7개, 155KB)

- 정의: 5.1 `def-magnetic-dipole-moment`, 5.2 `def-magnetization`, 5.3 `def-h-field`, 5.4 `def-linear-magnetic-material`, 5.5 `def-magnetic-scalar-potential`, 5.6 `def-permanent-magnet`, 5.7 `def-perfect-diamagnet`
- 정리: 5.1 `thm-steady-current-integrals`, 5.2 `thm-magnetic-dipole-potential`, 5.3 `thm-ball-average-field`, 5.4 `thm-magnetic-dipole-force`, 5.5 `thm-bound-current`, 5.6 `thm-magnetostatic-uniqueness`, 5.7 `thm-magnet-bh-integral`
- 예제: 5.1 `ex-parallel-busbars`, 5.2 `ex-solenoid-vector-potential`, 5.3 `ex-earth-magnetic-moment`, 5.4 `ex-electromagnet-gap`, 5.5 `ex-magnetized-sphere`, 5.6 `ex-cylinder-magnet-axis`, 5.7 `ex-magnet-forces`, 5.8 `ex-superconducting-sphere-currents`
- 손 계산: 5.1 `calc-helmholtz-coil`, 5.2 `calc-magnetized-sphere-fields`
- 코드: 5.1 `code-biot-savart-loop`, 5.2 `code-magnetic-shell-shielding`
- 식: (5.1) `eq-steady-current`, (5.2) `eq-steady-current-integrals`, (5.3) `eq-force-between-currents`, (5.4) `eq-loop-axis-field`, (5.5) `eq-vector-potential-integral`, (5.6) `eq-flux-circulation`, (5.7) `eq-wire-vector-potential`, (5.8) `eq-solenoid-vector-potential`, (5.9) `eq-loop-vector-potential`, (5.10) `eq-loop-field-elliptic`, (5.11) `eq-magnetic-moment-integral`, (5.12) `eq-current-first-moment`, (5.13) `eq-magnetic-dipole-potential`, (5.14) `eq-ball-average-field`, (5.15) `eq-magnetic-dipole-field`, (5.16) `eq-magnetic-dipole-force`, (5.17) `eq-gyromagnetic-ratio`, (5.18) `eq-bound-current`, (5.19) `eq-h-field`, (5.20) `eq-h-field-sources`, (5.21) `eq-magnetic-boundary-conditions`, (5.22) `eq-linear-magnetic-material`, (5.23) `eq-magnetic-scalar-potential`, (5.24) `eq-effective-magnetic-charge`, (5.25) `eq-magnetic-charge-potential`, (5.26) `eq-magnetized-sphere-field`, (5.27) `eq-permeable-sphere-field`, (5.28) `eq-magnet-bh-integral`, (5.29) `eq-cylinder-magnet-axis`, (5.30) `eq-coaxial-dipole-force`, (5.31) `eq-shell-potential-ansatz`, (5.32) `eq-shell-shielding-factor`, (5.33) `eq-perfect-diamagnet-boundary`, (5.34) `eq-perfect-diamagnet-sphere`, (5.35) `eq-cylindrical-shielding-factor`
- 문제: 5.1 `prob-two-wire-potential`, 5.2 `prob-field-line-refraction`, 5.3 `prob-iron-ball-susceptibility`, 5.4 `prob-rotating-charged-shell`, 5.5 `prob-cylindrical-shell-shielding`, 5.6 `prob-dipole-over-superconductor`, 5.7 `prob-diamagnetic-levitation`, 5.8 `prob-solenoid-end-monopole`, 5.9 `prob-hyperfine-contact-models`, 5.10 `prob-code-finite-solenoid`

**10 산란과 회절** (2026-12-25, 절 8개, 144KB)

- 정의: 10.1 `def-scattering-cross-section`, 10.2 `def-structure-factor`, 10.3 `def-kirchhoff-approximation`
- 정리: 10.1 `thm-thomson-cross-section`, 10.2 `thm-mie-series`, 10.3 `thm-independent-scatterers`, 10.4 `thm-optical-theorem-em`, 10.5 `thm-kirchhoff-integral`, 10.6 `thm-babinet`
- 예제: 10.1 `ex-thomson-electron-count`, 10.2 `ex-sodium-model-scattering`, 10.3 `ex-cloud-droplet-white`, 10.4 `ex-sky-optical-depth`, 10.5 `ex-optical-theorem-absorber`, 10.6 `ex-circular-aperture-axis`, 10.7 `ex-shadow-optical-theorem`
- 손 계산: 10.1 `calc-rayleigh-sphere`, 10.2 `calc-fresnel-edge`
- 코드: 10.1 `code-mie-sphere`, 10.2 `code-fresnel-diffraction`
- 식: (10.1) `eq-scattering-amplitude-em`, (10.2) `eq-differential-cross-section-em`, (10.3) `eq-thomson-differential`, (10.4) `eq-thomson-cross-section`, (10.5) `eq-free-electron-dipole`, (10.6) `eq-dipole-scattering-amplitude`, (10.7) `eq-scattered-polarization`, (10.8) `eq-dipole-scatterer-cross-section`, (10.9) `eq-bound-electron-cross-section`, (10.10) `eq-rayleigh-limit`, (10.11) `eq-resonant-cross-section`, (10.12) `eq-resonance-line-shape`, (10.13) `eq-dipole-total-cross-section`, (10.14) `eq-small-object-amplitude`, (10.15) `eq-small-sphere-cross-section`, (10.16) `eq-small-sphere-absorption`, (10.17) `eq-conducting-sphere-scattering`, (10.18) `eq-riccati-bessel`, (10.19) `eq-mie-coefficients`, (10.20) `eq-mie-efficiencies`, (10.21) `eq-mie-small-x`, (10.22) `eq-structure-factor`, (10.23) `eq-independent-structure-factor`, (10.24) `eq-fluctuation-scattering`, (10.25) `eq-rayleigh-attenuation`, (10.26) `eq-optical-theorem-em`, (10.27) `eq-optical-energy-balance`, (10.28) `eq-forward-endpoint`, (10.29) `eq-polarizability-bound`, (10.30) `eq-frequency-dependent-damping`, (10.31) `eq-resonant-absorption`, (10.32) `eq-kirchhoff-integral`, (10.33) `eq-kirchhoff-diffraction`, (10.34) `eq-rayleigh-sommerfeld`, (10.35) `eq-aperture-axis-fields`, (10.36) `eq-babinet`, (10.37) `eq-fresnel-diffraction-integral`, (10.38) `eq-fraunhofer-aperture`, (10.39) `eq-large-object-cross-section`, (10.40) `eq-fresnel-edge-intensity`
- 문제: 10.1 `prob-double-scattering-polarization`, 10.2 `prob-thomson-validity`, 10.3 `prob-conducting-sphere-polarizer`, 10.4 `prob-hydrogen-xray-form-factor`, 10.5 `prob-uniform-medium-transparent`, 10.6 `prob-forward-amplitude-index`, 10.7 `prob-lowest-dimension-scattering`, 10.8 `prob-pinhole-camera`, 10.9 `prob-large-sphere-efficiency`, 10.10 `prob-code-drude-sphere`

**06 유도와 준정적 장** (2026-12-25, 절 7개, 142KB)

- 정의: 6.1 `def-ohms-law`, 6.2 `def-inductance`, 6.3 `def-quasistatic-approximation`, 6.4 `def-skin-depth`
- 정리: 6.1 `thm-flux-rule-moving`, 6.2 `thm-inductance-symmetric`, 6.3 `thm-magnetic-force-energy`
- 예제: 6.1 `ex-homopolar-power-balance`, 6.2 `ex-coax-inductance`, 6.3 `ex-coaxial-loops-force`, 6.4 `ex-quasistatic-solenoid`, 6.5 `ex-thin-tube-shielding`, 6.6 `ex-busbar-ac-resistance`, 6.7 `ex-conducting-sphere-ac`
- 손 계산: 6.1 `calc-coaxial-loops-mutual`, 6.2 `calc-skin-depth-copper`
- 코드: 6.1 `code-neumann-inductance`, 6.2 `code-wire-ac-resistance`
- 식: (6.1) `eq-ohms-law-moving`, (6.2) `eq-material-emf`, (6.3) `eq-loop-velocity-mismatch`, (6.4) `eq-motional-power-balance`, (6.5) `eq-homopolar-circuit`, (6.6) `eq-inductance-matrix`, (6.7) `eq-coupled-circuits`, (6.8) `eq-neumann-formula`, (6.9) `eq-coaxial-mutual-integral`, (6.10) `eq-coaxial-mutual-far`, (6.11) `eq-coax-inductance`, (6.12) `eq-magnetic-energy-circuits`, (6.13) `eq-magnetic-energy`, (6.14) `eq-internal-inductance`, (6.15) `eq-magnetic-force-energy`, (6.16) `eq-coaxial-loops-force`, (6.17) `eq-magnetic-pressure`, (6.18) `eq-quasistatic-error`, (6.19) `eq-quasistatic-equations`, (6.20) `eq-solenoid-exact-field`, (6.21) `eq-charge-relaxation-time`, (6.22) `eq-magnetic-diffusion`, (6.23) `eq-magnetic-diffusion-time`, (6.24) `eq-skin-depth`, (6.25) `eq-skin-field`, (6.26) `eq-surface-impedance`, (6.27) `eq-surface-resistance`, (6.28) `eq-thin-tube-shielding`, (6.29) `eq-wire-current-bessel`, (6.30) `eq-ac-resistance-ratio`, (6.31) `eq-ac-resistance-limits`, (6.32) `eq-lamination-loss`, (6.33) `eq-sphere-ac-radial`, (6.34) `eq-sphere-magnetic-polarizability`, (6.35) `eq-sphere-polarizability-limits`, (6.36) `eq-sphere-absorbed-power`
- 문제: 6.1 `prob-toroid-inductance`, 6.2 `prob-seawater-radio`, 6.3 `prob-betatron-condition`, 6.4 `prob-loop-self-inductance`, 6.5 `prob-inductance-positive`, 6.6 `prob-rlc-from-maxwell`, 6.7 `prob-electron-magnetic-self-energy`, 6.8 `prob-magnet-falling-tube`, 6.9 `prob-code-slab-diffusion`, 6.10 `prob-code-sphere-absorption`

**04 다중극과 유전체** (2026-12-25, 절 7개, 154KB)

- 정의: 4.1 `def-electric-dipole-moment`, 4.2 `def-quadrupole-tensor`, 4.3 `def-polarization`, 4.4 `def-electric-displacement`, 4.5 `def-linear-dielectric`, 4.6 `def-depolarization-factor`
- 정리: 4.1 `thm-multipole-origin`, 4.2 `thm-ball-integral-field`, 4.3 `thm-macroscopic-average`, 4.4 `thm-dielectric-boundary-conditions`, 4.5 `thm-uniqueness-dielectrics`, 4.6 `thm-clausius-mossotti`, 4.7 `thm-dielectric-insertion-energy`
- 예제: 4.1 `ex-cosine-surface-charge`, 4.2 `ex-water-ion-energy`, 4.3 `ex-quadrupole-field-gradient`, 4.4 `ex-uniformly-polarized-sphere`, 4.5 `ex-point-charge-in-dielectric`, 4.6 `ex-dielectric-plane-image`, 4.7 `ex-dielectric-sphere`, 4.8 `ex-argon-dielectric-constant`, 4.9 `ex-slab-in-capacitor-force`
- 수학 상자: 4.1 `math-spherical-multipole-moments`
- 손 계산: 4.1 `calc-linear-quadrupole`, 4.2 `calc-dielectric-sphere-field`, 4.3 `calc-lorentz-cavity-lattice`
- 코드: 4.1 `code-multipole-expansion`, 4.2 `code-dielectric-layered-sphere`, 4.3 `code-lorentz-local-field`
- 식: (4.1) `eq-dipole-moment-integral`, (4.2) `eq-quadrupole-tensor-integral`, (4.3) `eq-multipole-cartesian`, (4.4) `eq-multipole-truncation-bound`, (4.5) `eq-multipole-spherical`, (4.6) `eq-multipole-spherical-cartesian`, (4.7) `eq-multipole-origin-shift`, (4.8) `eq-dipole-field-polar`, (4.9) `eq-ball-integral-field`, (4.10) `eq-electric-dipole-field-contact`, (4.11) `eq-cosine-shell-field`, (4.12) `eq-quadrupole-field`, (4.13) `eq-multipole-energy`, (4.14) `eq-dipole-force-torque`, (4.15) `eq-dipole-dipole-energy`, (4.16) `eq-quadrupole-gradient-energy`, (4.17) `eq-macroscopic-average`, (4.18) `eq-averaged-charge`, (4.19) `eq-bound-charge`, (4.20) `eq-polarized-sphere-field`, (4.21) `eq-gauss-displacement`, (4.22) `eq-linear-dielectric`, (4.23) `eq-dielectric-screened-charge`, (4.24) `eq-dielectric-boundary-conditions`, (4.25) `eq-dielectric-image`, (4.26) `eq-dielectric-plane-bound-charge`, (4.27) `eq-dielectric-sphere-field`, (4.28) `eq-dielectric-sphere-polarizability`, (4.29) `eq-depolarization-trace`, (4.30) `eq-ellipsoid-inner-field`, (4.31) `eq-lorentz-local-field`, (4.32) `eq-clausius-mossotti`, (4.33) `eq-susceptibility-from-polarizability`, (4.34) `eq-dielectric-work`, (4.35) `eq-dielectric-energy`, (4.36) `eq-dielectric-insertion-energy`, (4.37) `eq-dielectric-force-energy`, (4.38) `eq-slab-pull-force`
- 문제: 4.1 `prob-water-three-charges`, 4.2 `prob-tetrahedral-octupole`, 4.3 `prob-dipole-near-dielectric`, 4.4 `prob-slab-partial-gap`, 4.5 `prob-coated-conductor-energy`, 4.6 `prob-spherical-cavity`, 4.7 `prob-water-clausius-mossotti`, 4.8 `prob-air-molecular-polarizability`, 4.9 `prob-code-ellipsoid-depolarization`, 4.10 `prob-code-crystal-sphere`, 4.11 `prob-vacuum-as-dielectric`

**03 직교 함수 전개** (2026-12-25, 절 7개, 149KB)

- 정리: 3.1 `thm-edge-singularity`, 3.2 `thm-axis-continuation`, 3.3 `thm-radial-green-construction`, 3.4 `thm-charged-disk`
- 예제: 3.1 `ex-wall-pattern-decay`, 3.2 `ex-box-lid-gap`, 3.3 `ex-conducting-sphere-legendre`, 3.4 `ex-hemispheres-potential`, 3.5 `ex-four-segment-sphere`, 3.6 `ex-inside-outside-sources`, 3.7 `ex-can-shielding`, 3.8 `ex-two-tube-lens`, 3.9 `ex-charge-between-spheres`, 3.10 `ex-disk-numbers`
- 수학 상자: 3.1 `math-eigenfunction-expansion`
- 손 계산: 3.1 `calc-cube-center-potential`, 3.2 `calc-hemispheres-coefficients`
- 코드: 3.1 `code-box-series`, 3.2 `code-legendre-boundary-fit`
- 식: (3.1) `eq-box-double-series`, (3.2) `eq-comb-electrode-potential`, (3.3) `eq-wedge-solution`, (3.4) `eq-edge-field-exponent`, (3.5) `eq-gap-edge-field`, (3.6) `eq-legendre-coefficients`, (3.7) `eq-sphere-surface-charge-legendre`, (3.8) `eq-charged-sphere-uniform-field`, (3.9) `eq-hemispheres-series`, (3.10) `eq-hemispheres-axis`, (3.11) `eq-sphere-dirichlet-ylm`, (3.12) `eq-four-segment-quadrupole`, (3.13) `eq-inside-outside-separation`, (3.14) `eq-sphere-poisson-integral`, (3.15) `eq-cylinder-bessel-series`, (3.16) `eq-can-attenuation`, (3.17) `eq-two-tube-lens`, (3.18) `eq-radial-green-construction`, (3.19) `eq-free-green-spherical`, (3.20) `eq-sphere-green-expansion`, (3.21) `eq-shell-green-function`, (3.22) `eq-shell-induced-charge`, (3.23) `eq-green-full-eigen`, (3.24) `eq-dual-integral-equations`, (3.25) `eq-disk-potential`, (3.26) `eq-disk-normal-field`, (3.27) `eq-disk-charge-density`, (3.28) `eq-disk-capacitance`
- 문제: 3.1 `prob-comb-average`, 3.2 `prob-quadrupole-surface-potential`, 3.3 `prob-lightning-rod`, 3.4 `prob-polar-cap-electrode`, 3.5 `prob-ring-in-grounded-sphere`, 3.6 `prob-cylinder-side-voltage`, 3.7 `prob-box-green-two-forms`, 3.8 `prob-disk-and-square-plate`, 3.9 `prob-code-corner-exponent`, 3.10 `prob-helmholtz-green-spherical`

**12 공변 전기역학** (2026-12-25, 절 7개, 155KB)

- 정의: 12.1 `def-four-current`, 12.2 `def-four-potential`, 12.3 `def-field-strength-tensor`, 12.4 `def-dual-field-tensor`
- 정리: 12.1 `thm-total-charge-invariant`, 12.2 `thm-covariant-maxwell`, 12.3 `thm-field-transformation`, 12.4 `thm-field-invariants`, 12.5 `thm-uniform-charge-field`
- 예제: 12.1 `ex-neutral-wire-two-frames`, 12.2 `ex-line-charges-two-frames`, 12.3 `ex-plane-wave-field-tensor`, 12.4 `ex-lorenz-gauge-every-frame`, 12.5 `ex-crossed-fields-simplest-frame`, 12.6 `ex-passing-charge-pulse`, 12.7 `ex-uniform-field-motion`, 12.8 `ex-crossed-field-drift`, 12.9 `ex-flux-rule-spacetime`
- 수학 상자: 12.1 `math-stokes-spacetime`
- 손 계산: 12.1 `calc-field-tensor-boost`, 12.2 `calc-moving-charge-field`
- 코드: 12.1 `code-field-tensor`, 12.2 `code-moving-charge-flux`
- 식: (12.1) `eq-four-current-worldline`, (12.2) `eq-four-current`, (12.3) `eq-four-current-boost`, (12.4) `eq-four-current-continuity`, (12.5) `eq-wire-moving-frame-charge`, (12.6) `eq-line-charge-net-force`, (12.7) `eq-total-charge-invariant`, (12.8) `eq-four-potential`, (12.9) `eq-covariant-gauge-transformation`, (12.10) `eq-field-strength-definition`, (12.11) `eq-field-tensor-components`, (12.12) `eq-field-tensor-matrix`, (12.13) `eq-field-tensor-on-velocity`, (12.14) `eq-plane-wave-field-tensor`, (12.15) `eq-dual-field-tensor`, (12.16) `eq-duality-substitution`, (12.17) `eq-covariant-maxwell-source`, (12.18) `eq-covariant-maxwell-bianchi`, (12.19) `eq-bianchi-cyclic`, (12.20) `eq-four-potential-general`, (12.21) `eq-covariant-wave-equation`, (12.22) `eq-field-tensor-law`, (12.23) `eq-field-transformation`, (12.24) `eq-field-transformation-x`, (12.25) `eq-field-invariants`, (12.26) `eq-crossed-field-frames`, (12.27) `eq-uniform-charge-field`, (12.28) `eq-uniform-charge-cartesian`, (12.29) `eq-moving-charge-flux`, (12.30) `eq-moving-shell-field`, (12.31) `eq-passing-charge-pulse`, (12.32) `eq-passing-charge-impulse`, (12.33) `eq-covariant-lorentz-force`, (12.34) `eq-covariant-force-density`, (12.35) `eq-uniform-field-exponential`, (12.36) `eq-uniform-electric-motion`, (12.37) `eq-relativistic-cyclotron`, (12.38) `eq-exb-drift`, (12.39) `eq-crossed-field-period`, (12.40) `eq-field-two-form-si`, (12.41) `eq-star-field-si`, (12.42) `eq-maxwell-forms-si`, (12.43) `eq-maxwell-integral-forms`, (12.44) `eq-flux-rule-from-forms`
- 문제: 12.1 `prob-satellite-motional-field`, 12.2 `prob-cyclotron-phase-slip`, 12.3 `prob-moving-loop-electric-dipole`, 12.4 `prob-classify-fields`, 12.5 `prob-parallel-field-frame`, 12.6 `prob-plane-wave-boost`, 12.7 `prob-bianchi-and-determinant`, 12.8 `prob-theta-term-total-derivative`, 12.9 `prob-catenary-orbit`, 12.10 `prob-code-crossed-field-orbit`, 12.11 `prob-forms-ampere-and-shell-charge`

**13 작용 원리와 에너지-운동량 텐서** (2026-12-26, 절 7개, 150KB)

- 정의: 13.1 `def-particle-action`, 13.2 `def-maxwell-lagrangian`, 13.3 `def-action-symmetry`, 13.4 `def-canonical-stress-tensor`
- 정리: 13.1 `thm-lorentz-force-from-action`, 13.2 `thm-maxwell-from-action`, 13.3 `thm-gauge-invariance-charge-conservation`, 13.4 `thm-noether-translation`, 13.5 `thm-belinfante-symmetrization`, 13.6 `thm-stress-energy-uniqueness`, 13.7 `thm-stress-energy-conservation`, 13.8 `thm-closed-system-four-momentum`, 13.9 `thm-four-thirds-problem`, 13.10 `thm-static-stress-integral`
- 예제: 13.1 `ex-magnetic-insulation`, 13.2 `ex-cavity-trial-function`, 13.3 `ex-vanishing-charge`, 13.4 `ex-transmission-line-translation`, 13.5 `ex-canonical-tensor-coulomb`, 13.6 `ex-plane-wave-stress-energy`, 13.7 `ex-charge-monopole-angular-momentum`
- 수학 상자: 13.1 `math-lagrangian-mechanics`, 13.2 `math-field-lagrange-equations`
- 손 계산: 13.1 `calc-stress-energy-components`, 13.2 `calc-shell-four-thirds`
- 코드: 13.1 `code-energy-momentum-tensor`, 13.2 `code-shell-energy-momentum`
- 식: (13.1) `eq-free-particle-action`, (13.2) `eq-charged-particle-action`, (13.3) `eq-lorentz-force-from-action`, (13.4) `eq-particle-action-variation`, (13.5) `eq-canonical-momentum-relativistic`, (13.6) `eq-relativistic-hamiltonian`, (13.7) `eq-magnetic-insulation-field`, (13.8) `eq-field-lagrange-equations`, (13.9) `eq-coupling-as-density`, (13.10) `eq-maxwell-lagrangian`, (13.11) `eq-electrodynamics-action`, (13.12) `eq-maxwell-from-action`, (13.13) `eq-field-momentum-tensor`, (13.14) `eq-cavity-rayleigh-quotient`, (13.15) `eq-gauge-variation-of-action`, (13.16) `eq-gauge-identity`, (13.17) `eq-worldline-gauge-variation`, (13.18) `eq-noether-translation-current`, (13.19) `eq-noether-four-momentum`, (13.20) `eq-local-translation-variation`, (13.21) `eq-line-noether-currents`, (13.22) `eq-canonical-stress-tensor`, (13.23) `eq-belinfante-term`, (13.24) `eq-maxwell-stress-energy`, (13.25) `eq-field-gradient-identity`, (13.26) `eq-stress-energy-components`, (13.27) `eq-stress-energy-traceless`, (13.28) `eq-stress-energy-divergence`, (13.29) `eq-two-budgets-from-tensor`, (13.30) `eq-plane-wave-stress-energy`, (13.31) `eq-particle-stress-energy`, (13.32) `eq-particle-stress-divergence`, (13.33) `eq-closed-system-four-momentum`, (13.34) `eq-angular-momentum-density`, (13.35) `eq-charge-monopole-angular-momentum`, (13.36) `eq-static-system-boosted`, (13.37) `eq-shell-field-four-momentum`, (13.38) `eq-shell-field-invariant-fails`, (13.39) `eq-static-stress-integral`, (13.40) `eq-slice-momentum-difference`, (13.41) `eq-spin-orbit-split`
- 문제: 13.1 `prob-oblique-radiation-pressure`, 13.2 `prob-magnetized-cathode-electron`, 13.3 `prob-proca-action`, 13.4 `prob-gauss-law-constraint`, 13.5 `prob-photon-box-center-of-energy`, 13.6 `prob-moving-capacitor-momentum`, 13.7 `prob-code-stress-tensor-square`, 13.8 `prob-circular-wave-spin`, 13.9 `prob-metric-variation-stress-tensor`, 13.10 `prob-charged-scalar-current`

**14 움직이는 전하의 복사** (2026-12-26, 절 7개, 146KB)

- 정의: 14.1 `def-critical-frequency`
- 정리: 14.1 `thm-lienard-wiechert`, 14.2 `thm-lienard-wiechert-fields`, 14.3 `thm-lienard-formula`, 14.4 `thm-synchrotron-spectrum`, 14.5 `thm-radiation-spectrum`, 14.6 `thm-frank-tamm`
- 예제: 14.1 `ex-moving-rod-charge-count`, 14.2 `ex-velocity-field-present-position`, 14.3 `ex-linear-vs-circular-accelerator`, 14.4 `ex-linear-pattern-maximum`, 14.5 `ex-sudden-start-spectrum`, 14.6 `ex-water-cherenkov`
- 수학 상자: 14.1 `math-airy-modified-bessel`
- 손 계산: 14.1 `calc-uniform-motion-retarded`, 14.2 `calc-synchrotron-numbers`
- 코드: 14.1 `code-lienard-wiechert`, 14.2 `code-synchrotron-spectrum`
- 식: (14.1) `eq-retarded-time-condition`, (14.2) `eq-kappa-definition`, (14.3) `eq-lienard-wiechert-potentials`, (14.4) `eq-swept-charge`, (14.5) `eq-velocity-null-contraction`, (14.6) `eq-lienard-wiechert-covariant`, (14.7) `eq-light-cone-integral`, (14.8) `eq-uniform-kappa-r`, (14.9) `eq-retarded-time-derivatives`, (14.10) `eq-retarded-chain-rule`, (14.11) `eq-velocity-field`, (14.12) `eq-acceleration-field`, (14.13) `eq-moving-charge-magnetic-field`, (14.14) `eq-kappa-r-derivative`, (14.15) `eq-acceleration-numerator`, (14.16) `eq-velocity-field-present`, (14.17) `eq-power-two-clocks`, (14.18) `eq-lienard-power`, (14.19) `eq-power-from-force`, (14.20) `eq-linac-radiation-ratio`, (14.21) `eq-synchrotron-energy-loss`, (14.22) `eq-radiation-angular-distribution`, (14.23) `eq-pattern-numerator-expanded`, (14.24) `eq-kappa-angular-integral`, (14.25) `eq-kappa-tensor-integrals`, (14.26) `eq-lienard-from-pattern`, (14.27) `eq-linear-acceleration-pattern`, (14.28) `eq-beaming-angle`, (14.29) `eq-linear-pattern-maximum`, (14.30) `eq-synchrotron-time-map`, (14.31) `eq-synchrotron-pulse`, (14.32) `eq-critical-frequency`, (14.33) `eq-synchrotron-practical`, (14.34) `eq-synchrotron-spectrum`, (14.35) `eq-synchrotron-universal-function`, (14.36) `eq-synchrotron-function-limits`, (14.37) `eq-radiation-spectrum-integral`, (14.38) `eq-amplitude-total-derivative`, (14.39) `eq-spectrum-velocity-form`, (14.40) `eq-soft-radiation-limit`, (14.41) `eq-sudden-start-spectrum`, (14.42) `eq-soft-slow-limit`, (14.43) `eq-synchrotron-phase`, (14.44) `eq-airy-modified-bessel`, (14.45) `eq-synchrotron-amplitudes`, (14.46) `eq-synchrotron-angle-integral`, (14.47) `eq-cherenkov-angle`, (14.48) `eq-frank-tamm`, (14.49) `eq-medium-spectrum`, (14.50) `eq-cherenkov-photon-yield`
- 문제: 14.1 `prob-apparent-superluminal`, 14.2 `prob-ring-particle-choice`, 14.3 `prob-air-cherenkov-threshold`, 14.4 `prob-kinked-field-larmor`, 14.5 `prob-photons-per-turn`, 14.6 `prob-crab-synchrotron-electrons`, 14.7 `prob-hyperbolic-charge`, 14.8 `prob-undulator-wavelength`, 14.9 `prob-code-linear-deceleration`, 14.10 `prob-soft-photon-current`

**15 복사 반작용과 고전론의 한계** (2026-12-26, 절 7개, 144KB)

- 정의: 15.1 `def-radiation-time`, 15.2 `def-electromagnetic-mass`, 15.3 `def-bare-mass`
- 정리: 15.1 `thm-abraham-lorentz`, 15.2 `thm-nonrunaway-solution`, 15.3 `thm-shell-self-force`, 15.4 `thm-runaway-criterion`, 15.5 `thm-abraham-lorentz-dirac`
- 예제: 15.1 `ex-reaction-size-estimate`, 15.2 `ex-classical-linewidth`, 15.3 `ex-poincare-stress`, 15.4 `ex-cutoff-independence`, 15.5 `ex-hyperbolic-no-reaction`, 15.6 `ex-synchrotron-cooling`, 15.7 `ex-classical-domain`
- 손 계산: 15.1 `calc-radiation-damping-oscillator`, 15.2 `calc-bare-mass-table`
- 코드: 15.1 `code-abraham-lorentz-solutions`, 15.2 `code-bare-mass-flow`
- 식: (15.1) `eq-radiation-time`, (15.2) `eq-larmor-radiation-time`, (15.3) `eq-radiated-fraction`, (15.4) `eq-local-self-force-ansatz`, (15.5) `eq-abraham-lorentz`, (15.6) `eq-schott-balance`, (15.7) `eq-radiation-damping-linewidth`, (15.8) `eq-driven-reaction-response`, (15.9) `eq-runaway-solution`, (15.10) `eq-preacceleration`, (15.11) `eq-landau-lifshitz-reduced`, (15.12) `eq-nonrunaway-series`, (15.13) `eq-damping-cubic`, (15.14) `eq-rigid-self-force`, (15.15) `eq-shell-self-force`, (15.16) `eq-shell-delay-average`, (15.17) `eq-electromagnetic-mass`, (15.18) `eq-poincare-pressure`, (15.19) `eq-total-shell-inertia`, (15.20) `eq-shell-motion-expanded`, (15.21) `eq-bare-mass-cutoff`, (15.22) `eq-bare-mass-flow`, (15.23) `eq-shell-delay-motion`, (15.24) `eq-runaway-root`, (15.25) `eq-shell-lyapunov`, (15.26) `eq-classical-vs-quantum-divergence`, (15.27) `eq-abraham-lorentz-dirac`, (15.28) `eq-ald-energy-balance`, (15.29) `eq-ald-rectilinear`, (15.30) `eq-landau-lifshitz-covariant`, (15.31) `eq-synchrotron-cooling`, (15.32) `eq-length-scale-ladder`, (15.33) `eq-schwinger-field`, (15.34) `eq-reaction-vs-quantum`
- 문제: 15.1 `prob-radiation-time-particles`, 15.2 `prob-macroscopic-sphere`, 15.3 `prob-cyclotron-reaction-root`, 15.4 `prob-constant-force-ledger`, 15.5 `prob-reaction-optical-theorem`, 15.6 `prob-nonrunaway-pulse`, 15.7 `prob-radiationless-shell`, 15.8 `prob-code-ball-self-force`, 15.9 `prob-quantum-mass-size`, 15.10 `prob-dimensionless-bare-mass`, 15.11 `prob-landau-lifshitz-circular`

**07 평면파와 매질** (2026-12-26, 절 8개, 151KB)

- 정의: 7.1 `def-polarization-basis`, 7.2 `def-stokes-parameters`, 7.3 `def-complex-refractive-index`, 7.4 `def-lorentz-oscillator`, 7.5 `def-drude-model`, 7.6 `def-group-velocity`
- 정리: 7.1 `thm-fresnel-equations`, 7.2 `thm-dielectric-kramers-kronig`, 7.3 `thm-signal-front`
- 예제: 7.1 `ex-quarter-wave-plate`, 7.2 `ex-water-copper-attenuation`, 7.3 `ex-puddle-glare`, 7.4 `ex-frustrated-total-reflection`, 7.5 `ex-bound-electron-vapor`, 7.6 `ex-liquid-nitrogen-index`, 7.7 `ex-copper-drude-reflectance`, 7.8 `ex-ionosphere-radio`, 7.9 `ex-gps-ionosphere-delay`, 7.10 `ex-silica-pulse`, 7.11 `ex-absorption-line-advance`
- 손 계산: 7.1 `calc-fresnel-glass`, 7.2 `calc-lorentz-sum-rule`
- 코드: 7.1 `code-fresnel-multilayer`, 7.2 `code-kramers-kronig-numeric`
- 식: (7.1) `eq-plane-wave-fields`, (7.2) `eq-time-averaged-poynting`, (7.3) `eq-circular-basis`, (7.4) `eq-stokes-parameters`, (7.5) `eq-medium-dispersion`, (7.6) `eq-damped-plane-wave`, (7.7) `eq-index-permittivity-parts`, (7.8) `eq-wave-impedance-medium`, (7.9) `eq-absorbed-power-density`, (7.10) `eq-conductor-dielectric-function`, (7.11) `eq-snell-from-boundary`, (7.12) `eq-fresnel-coefficients`, (7.13) `eq-wave-admittance`, (7.14) `eq-fresnel-admittance`, (7.15) `eq-fresnel-energy`, (7.16) `eq-normal-reflectance`, (7.17) `eq-brewster-angle`, (7.18) `eq-evanescent-wave`, (7.19) `eq-total-reflection-phase`, (7.20) `eq-layer-transfer-matrix`, (7.21) `eq-stack-reflection`, (7.22) `eq-gap-transmission`, (7.23) `eq-lorentz-oscillator-motion`, (7.24) `eq-lorentz-oscillator-polarizability`, (7.25) `eq-lorentz-dielectric-function`, (7.26) `eq-high-frequency-permittivity`, (7.27) `eq-lorentz-lorenz`, (7.28) `eq-drude-motion`, (7.29) `eq-drude-conductivity`, (7.30) `eq-drude-dielectric-function`, (7.31) `eq-plasma-frequency`, (7.32) `eq-plasma-charge-oscillation`, (7.33) `eq-hagen-rubens`, (7.34) `eq-plasma-dispersion`, (7.35) `eq-packet-envelope`, (7.36) `eq-group-index`, (7.37) `eq-pulse-spreading`, (7.38) `eq-causal-susceptibility`, (7.39) `eq-dielectric-kramers-kronig`, (7.40) `eq-dielectric-sum-rule`, (7.41) `eq-upper-half-plane-permittivity`, (7.42) `eq-absorption-line-transfer`
- 문제: 7.1 `prob-stokes-from-intensities`, 7.2 `prob-snell-window`, 7.3 `prob-glass-plate-stack`, 7.4 `prob-fresnel-rhomb`, 7.5 `prob-xray-grazing-mirror`, 7.6 `prob-plasma-energy-velocity`, 7.7 `prob-faraday-rotation-plasma`, 7.8 `prob-transparent-group-velocity`, 7.9 `prob-code-drude-copper`, 7.10 `prob-permittivity-imaginary-axis`

**16 자연 단위로 넘어가기** (2026-12-26, 절 7개, 140KB)

- 정의: 16.1 `def-unit-system-constants`, 16.2 `def-natural-units`, 16.3 `def-fine-structure-constant`, 16.4 `def-mass-dimension`
- 정리: 16.1 `thm-unit-rescaling`, 16.2 `thm-unit-conversion-rules`, 16.3 `thm-restoring-hbar-c`, 16.4 `thm-coupling-dimension`, 16.5 `thm-signature-flip`
- 예제: 16.1 `ex-two-forces-one-speed`, 16.2 `ex-gaussian-conductivity`, 16.3 `ex-light-in-natural-units`, 16.4 `ex-synchrotron-flash-alpha`, 16.5 `ex-practical-formula-coefficient`, 16.6 `ex-multipole-couplings-dimension`, 16.7 `ex-gravity-versus-electricity`, 16.8 `ex-translate-covariant-derivative`
- 손 계산: 16.1 `calc-gaussian-formula-to-si`, 16.2 `calc-natural-unit-conversions`, 16.3 `calc-signature-flip-fields`
- 코드: 16.1 `code-gaussian-to-si`, 16.2 `code-unit-converter`, 16.3 `code-signature-dictionary`
- 식: (16.1) `eq-maxwell-general-units`, (16.2) `eq-unit-rescaling`, (16.3) `eq-unit-invariants`, (16.4) `eq-two-forces-general`, (16.5) `eq-maxwell-three-systems`, (16.6) `eq-si-to-heaviside-lorentz`, (16.7) `eq-si-to-gaussian`, (16.8) `eq-restoring-hbar-c`, (16.9) `eq-natural-unit-conversions`, (16.10) `eq-fine-structure-three-systems`, (16.11) `eq-length-ladder-alpha`, (16.12) `eq-flash-energy-alpha`, (16.13) `eq-maxwell-action-natural`, (16.14) `eq-maxwell-natural`, (16.15) `eq-natural-unit-dictionary`, (16.16) `eq-loss-per-turn-natural`, (16.17) `eq-coupling-dimension-d`, (16.18) `eq-dimensionless-newton-coupling`, (16.19) `eq-conventions-for-qft`
- 문제: 16.1 `prob-earth-field-units`, 16.2 `prob-four-pi-three-systems`, 16.3 `prob-restore-hbar-c`, 16.4 `prob-magnetic-moment-systems`, 16.5 `prob-mu0-two-alphas`, 16.6 `prob-coulomb-other-dimensions`, 16.7 `prob-light-by-light-dimension`, 16.8 `prob-translate-mostly-minus`, 16.9 `prob-code-restore-exponents`, 16.10 `prob-gravity-self-energy`

**08 도파관과 공진기** (2026-12-26, 절 7개, 151KB)

- 정의: 8.1 `def-perfect-conductor`, 8.2 `def-cutoff-frequency`, 8.3 `def-quality-factor`
- 정리: 8.1 `thm-waveguide-eigenvalue-problem`, 8.2 `thm-waveguide-mode-orthogonality`, 8.3 `thm-tem-mode-condition`, 8.4 `thm-waveguide-energy-velocity`
- 예제: 8.1 `ex-wall-normal-incidence`, 8.2 `ex-parallel-plate-modes`, 8.3 `ex-te10-zigzag`, 8.4 `ex-circular-guide-single-mode`, 8.5 `ex-coax-fifty-ohm`, 8.6 `ex-te10-attenuation-band`, 8.7 `ex-cylindrical-cavity-spectrum`, 8.8 `ex-silica-slab-waveguide`, 8.9 `ex-single-mode-fiber`
- 손 계산: 8.1 `calc-wr90-waveguide`, 8.2 `calc-pillbox-q`
- 코드: 8.1 `code-waveguide-modes`, 8.2 `code-cavity-q`
- 식: (8.1) `eq-perfect-conductor-conditions`, (8.2) `eq-wall-power-loss`, (8.3) `eq-guided-ansatz`, (8.4) `eq-transverse-longitudinal`, (8.5) `eq-transverse-helmholtz`, (8.6) `eq-transverse-rayleigh`, (8.7) `eq-waveguide-dispersion`, (8.8) `eq-waveguide-velocities`, (8.9) `eq-tem-fields`, (8.10) `eq-tem-uniqueness`, (8.11) `eq-rectangular-modes`, (8.12) `eq-te10-fields`, (8.13) `eq-te-wave-impedance`, (8.14) `eq-te10-power`, (8.15) `eq-te10-wall-loss`, (8.16) `eq-circular-modes`, (8.17) `eq-coax-tem-fields`, (8.18) `eq-coax-impedance`, (8.19) `eq-tem-line-relations`, (8.20) `eq-waveguide-energy-velocity`, (8.21) `eq-waveguide-attenuation`, (8.22) `eq-te10-attenuation`, (8.23) `eq-lossy-plane-condition`, (8.24) `eq-cavity-frequencies`, (8.25) `eq-tm010-fields`, (8.26) `eq-cavity-quality-factor`, (8.27) `eq-cavity-q-geometry`, (8.28) `eq-pillbox-q`, (8.29) `eq-pillbox-energy`, (8.30) `eq-pillbox-loss`, (8.31) `eq-slab-wavenumbers`, (8.32) `eq-slab-waveguide-modes`, (8.33) `eq-fiber-single-mode`
- 문제: 8.1 `prob-cutoff-shielding`, 8.2 `prob-te10-zigzag`, 8.3 `prob-te10-power-limit`, 8.4 `prob-two-wire-line`, 8.5 `prob-coax-minimum-loss`, 8.6 `prob-circular-te01-loss`, 8.7 `prob-capacitor-as-cavity`, 8.8 `prob-cubic-cavity-q`, 8.9 `prob-cavity-mode-count`, 8.10 `prob-slab-tm-modes`, 8.11 `prob-code-circular-section`
