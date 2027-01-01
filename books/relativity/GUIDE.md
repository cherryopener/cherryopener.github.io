# 『상대성이론 (대학원)』 집필 가이드

이 책의 모든 장이 따르는 규칙입니다. 장을 쓰기 전에 이 문서, [`templates/textbook.html`](../../templates/textbook.html), 저장소의 [`CLAUDE.md`](../../CLAUDE.md) 1절, [`docs/DECISIONS.md`](../../docs/DECISIONS.md) 7절을 읽습니다. 장 하나를 맡은 에이전트는 **0절, 1-1~1-3절, 3~5절, 6-3·6-4절, 9절, 11절, 그리고 8절의 머리와 자기 장·선수 장의 항목**을 읽으면 됩니다. 나머지(1-4~1-6절, 2절, 6-1·6-2절, 7절, 10절)는 메인 세션과 검토자가 봅니다.

- 작성: 2027-01-01 (정식 기획). `data/books.js`의 가목차(6부 15장)를 다듬은 것입니다.
- 절 번호는 바로 앞 책 『전자기학 (대학원)』의 가이드([`books/em-grad/GUIDE.md`](../em-grad/GUIDE.md))와 같습니다. 그 가이드의 규칙 가운데 이 책에 필요한 것은 결론만 옮겨 적었으므로, 집필 에이전트는 앞 책의 가이드를 읽지 않아도 됩니다. 앞 책의 `id`를 찾을 때만 그 책의 장 파일을 `grep`합니다.
- 이 문서는 합니다체로 씁니다. **책 본문은 한다체**(예: "~이다", "~하자")로 씁니다.
- 줄여 부르는 이름: **학부** = 『수리물리학』(`math-phys`), **대학원 수리** = 『수리물리학 (대학원)』(`math-phys-grad`), **전자기학** = 『전자기학 (대학원)』(`em-grad`), **양자역학** = 『양자역학 (대학원)』(`qm-grad`).
- 이 책의 id는 `relativity`이고 난이도는 L4입니다.

## 0. 이 책이 전제하는 것

독자는 **이 서재의 앞선 책만** 머릿속에 있다고 가정합니다(DECISIONS.md 7-1절). 이 책이 전제하는 책은 학부(21·22장), 대학원 수리(2부 5~9장과 18·21장), 전자기학(5부 11~13장, 16장) 셋입니다.

- 아래 표에 없는 것은 **이 책 안에서 새로 세웁니다.** "잘 알려져 있듯이"로 넘기지 않습니다.
- **독자는 상대론을 배웠지만 많이 잊었다**고 가정합니다. 지수의 위와 아래가 왜 다른지부터 다시 세웁니다(1장). 반대로 이미 앞 책이 증명한 것(로런츠 변환, 리만 텐서의 대칭, 카르탕 구조 방정식)은 다시 증명하지 않고 **진술을 한두 줄로 다시 적은 뒤 링크**합니다(6-2절).
- **미분기하의 수학은 대학원 수리 6~8장이 세웠습니다.** 이 책은 그 정의와 정리를 링크하고, 물리(등가 원리, 측정, 장 방정식, 해)와 **로런츠 부호에서 달라지는 것**을 맡습니다. 대학원 수리의 예제는 거의 리만 부호(구면)입니다.
- **특수상대론의 물리는 전자기학 11장이 세웠습니다**(공준, 로런츠 변환, 운동학, 동역학). 이 책 2장은 그것을 한 절로 요약하고 넘어갑니다.
- **양자역학 책은 전제하지 않습니다.** 8장(스피너)과 10장(호킹 온도)에서 링크만 하고, 링크를 따라가지 않아도 읽히게 씁니다. 디랙 방정식과 감마 행렬은 대학원 수리 5장이 전제입니다.
- **통계역학은 모른다고 가정합니다.** 10장의 온도와 엔트로피는 "유클리드 시간의 주기가 \(1/T\)"라는 진술을 증명 없이 빌려 쓰고 `frg` 1장과 `black-holes`를 가리킵니다.
- **고전역학 책은 필수 경로에 없습니다.** 라그랑지안과 작용은 학부 21장과 전자기학 13장의 `math-lagrangian-mechanics`를 링크합니다. 구속계의 해밀턴 형식(15장)은 그 장 안에서 필요한 만큼 세웁니다.
- 표에 있는 개념을 처음 쓸 때는 그 `id`로 링크를 겁니다. **번호는 쓰지 않고 이름으로** 가리킵니다(앞 책의 장은 `draft`라 번호가 바뀔 수 있습니다).
  - 학부: `<a href="../../math-phys/chapters/ch22.html#def-metric-tensor">학부 22장의 계량 텐서</a>`
  - 대학원 수리: `<a href="../../math-phys-grad/chapters/ch08.html#def-riemann-tensor">대학원 수리 8장의 리만 텐서</a>`. 글에서는 "『수리물리학 (대학원)』 8장"으로 한 번 풀어 쓴 뒤 "대학원 수리 8장"으로 줄입니다.
  - 전자기학: `<a href="../../em-grad/chapters/ch11.html#thm-lorentz-transformation">전자기학 11장의 로런츠 변환</a>`
- 아래 `id`는 2027-01-01에 장 파일에서 `grep`으로 확인한 것입니다. 이 밖의 `id`를 쓰려면 그 장 파일에서 `grep -o 'id="[a-z]*-[^"]*"'`로 실제로 있는지 확인합니다.

**학부 『수리물리학』에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 학부 21 | 범함수와 범함수 미분 `def-functional` `def-functional-derivative`, 오일러-라그랑주 방정식 `thm-euler-lagrange` `eq-euler-lagrange`, 구면의 측지선 `ex-sphere-geodesic` `eq-great-circle`, 작용과 해밀턴 원리 `def-lagrangian-action` `thm-hamilton-principle`, 장의 오일러-라그랑주 방정식 `eq-field-euler-lagrange`, 순환 좌표의 보존량 `eq-conserved-momentum` | 4, 7, 9 |
| 학부 22 | 데카르트 텐서와 축약 `def-cartesian-tensor` `def-tensor-contraction`, 몫의 법칙 `thm-quotient`, 응력 텐서 `def-stress-tensor` `ex-fluid-stress` `eq-fluid-stress`, 쌍대 기저 `def-dual-basis` `eq-dual-basis`, 반변·공변 성분 `def-contravariant-covariant` `eq-two-components` `eq-contravariant-covariant-law`, 계량 텐서 `def-metric-tensor` `eq-metric-components` `eq-index-lowering` `eq-metric-dot` `eq-metric-line-element` `eq-metric-volume`, 역격자 `ex-reciprocal-lattice`, 크리스토펠 기호 `def-christoffel` `thm-christoffel-metric` `eq-christoffel-metric` `ex-polar-christoffel` `eq-acceleration-christoffel`, 공변 발산과 라플라시안 `thm-covariant-divergence` `eq-covariant-divergence` `eq-laplacian-metric`, 민코프스키 계량 `def-minkowski-metric` `eq-minkowski-metric` `eq-invariant-interval`, 로런츠 조건과 부스트 `eq-lorentz-condition` `eq-lorentz-boost-tensor` `eq-covariant-lorentz`, 4-벡터 `def-four-vector` `eq-four-vector-law` `eq-four-velocity` `eq-energy-momentum` `ex-four-momentum`. 연습문제 `prob-oblique-components` `prob-minkowski-lowering` `prob-doppler-four-vector` `prob-spherical-christoffel` | 1, 2, 4 |

- 학부 22장 5절에는 60° 비스듬한 단위 기저의 그림(반변 성분 (1.6, 1.4), 공변 성분 (2.3, 2.2))이 이미 있습니다. 이 책 1장은 **다른 기저**(8절)를 쓰고, 학부가 하지 않은 것(쌍대 벡터를 등고선 묶음으로 그리기, 단위 바꾸기, 민코프스키 계량에서 내린 성분의 뜻)을 합니다.

**대학원 수리에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 대학원 수리 05 | 로런츠 군 `def-lorentz-group` `eq-lorentz-group-condition` `eq-standard-boost` `thm-lorentz-decomposition` `eq-lorentz-algebra`, 위그너 회전 `calc-wigner-rotation` `eq-wigner-angle`, 클리퍼드 대수와 감마 행렬 `def-clifford-algebra` `eq-clifford-relation` `eq-gamma-weyl-representation` `thm-gamma-lorentz-algebra` `eq-gamma-lorentz-generators` `eq-gamma-covariance`, 디랙 스피너와 방정식 `def-dirac-spinor` `eq-gamma-five` `eq-dirac-adjoint` `eq-dirac-equation`, 푸앵카레 군 `def-poincare-group` `eq-poincare-algebra`, 작은 군 `def-little-group` `thm-wigner-classification` `ex-massless-little-group`, 유클리드 감마 행렬 `eq-euclidean-gamma` `eq-euclidean-gamma-weyl` `eq-euclidean-spin-generator` `thm-spin4-double-cover`, 리만 텐서의 로런츠 내용 `prob-riemann-lorentz-content` | 2, 8, 12 |
| 대학원 수리 06 | 다양체와 접벡터 `def-manifold` `def-tangent-vector` `thm-tangent-space-basis` `eq-coordinate-basis-change` `eq-vector-field-transformation`, 쌍대 벡터 `def-cotangent-vector` `eq-differential-df` `eq-dual-basis-dx` `eq-covector-pairing` `eq-covector-transformation` `ex-galilean-doppler-covector`, 텐서장 `def-tensor-field` `eq-tensor-field-transformation` `eq-symmetrization`, 계량장 `def-metric-field` `eq-line-element-field` `eq-index-lowering-field` `ex-gradient-vector-polar`, 당김과 밀기 `def-pullback-pushforward` `ex-induced-metric-sphere` `eq-sphere-metric`, 리 괄호와 리 미분 `def-lie-bracket` `def-lie-derivative` `eq-lie-derivative-components` `eq-lie-derivative-metric`, 킬링 벡터 `def-killing-vector` `eq-killing-equation` `thm-killing-algebra` `calc-s2-killing-vectors`, 무한소 미분동형 `ex-infinitesimal-diffeomorphism` `eq-delta-g-lie`, 프로베니우스 정리 `thm-frobenius-integrability`, 연습문제 `prob-conformal-killing-york` `prob-de-donder-gauge` `prob-code-s3-so4` | 1, 2, 4, 12, 14, 15 |
| 대학원 수리 07 | 미분 형식 `def-differential-form` `def-wedge-product` `def-exterior-derivative` `thm-d-squared-zero`, 내부곱과 카르탕 공식 `def-interior-product` `thm-cartan-formula`, 부피 형식과 호지 쌍대 `def-volume-form` `eq-volume-form` `eq-epsilon-upper` `def-hodge-star` `eq-hodge-minkowski`, 발산 `eq-divergence-volume` `def-codifferential`, 스토크스 정리와 굽은 공간의 발산 정리 `thm-stokes-forms` `eq-divergence-theorem-curved` `def-boundary-orientation`, 형식으로 쓴 맥스웰 방정식 `def-electromagnetic-two-form` `thm-maxwell-forms` `eq-maxwell-components`, 연습문제 `prob-maxwell-action` `prob-spherical-coframe` | 4, 5, 7, 8 |
| 대학원 수리 08 | 접속과 공변 미분 `def-affine-connection` `eq-connection-coefficients` `eq-covariant-derivative-components` `thm-connection-transformation` `eq-covariant-derivative-tensor`, 평행 이동과 측지선 `def-parallel-transport` `eq-parallel-transport` `eq-geodesic-equation` `ex-sphere-holonomy` `thm-geodesic-stationary`, 비틀림과 레비치비타 접속 `def-torsion` `eq-metric-compatibility` `thm-levi-civita` `eq-levi-civita-coefficients` `eq-koszul-formula`, 정규 좌표 `thm-normal-coordinates`, 킬링 방정식의 공변 꼴 `eq-killing-covariant`, 리만 텐서 `def-riemann-tensor` `eq-riemann-definition` `eq-riemann-components` `eq-ricci-identity` `thm-small-loop-holonomy` `thm-flat-connection` `thm-riemann-symmetries` `eq-riemann-symmetries`, 리치와 바일 `def-ricci-scalar` `eq-ricci-scalar` `eq-weyl-tensor`, 비앙키 항등식 `thm-bianchi-identities` `eq-bianchi-identities` `eq-contracted-bianchi`, \(S^2\)의 곡률 `calc-s2-curvature-christoffel` `code-riemann-tensor`, 최대 대칭 공간 `thm-killing-maximum` `thm-maximally-symmetric` `eq-maximally-symmetric` `eq-maximally-symmetric-invariants` `ex-sphere-n-curvature`, 사다리꼴과 스핀 접속 `def-vielbein` `eq-vielbein-metric` `def-spin-connection` `eq-spin-connection-definition` `eq-vielbein-postulate` `eq-spin-connection-transformation`, 카르탕 구조 방정식 `thm-cartan-structure` `eq-cartan-structure-equations` `eq-spin-connection-solution` `eq-bianchi-forms` `calc-s2-curvature-cartan` `code-cartan-structure`, 정적 구대칭 계량의 곡률 `ex-static-spherical-curvature` `eq-static-spin-connection` `eq-static-curvature-forms` `eq-static-ricci`, 스피너의 공변 미분 `thm-spinor-covariant-derivative` `eq-spinor-covariant-derivative` `eq-spinor-curvature` `eq-spinor-derivative-lorentzian`, 리히네로비츠 공식 `thm-lichnerowicz` `eq-lichnerowicz` `eq-gamma-riemann`, 구면의 디랙 연산자 `ex-dirac-sphere` `eq-dirac-sphere`, 연습문제 `prob-geodesic-conserved` `prob-conformal-curvature` `prob-low-dimension-curvature` `prob-code-weyl-invariants` | 3~11, 14, 15 |
| 대학원 수리 09 | 주다발의 접속 `def-connection-form` `thm-gauge-transformation`, 틀 다발 사전 `ex-frame-bundle-dictionary`, 홀로노미 `def-holonomy` | 8 |
| 대학원 수리 18 | 장의 범함수 미분 `def-functional-derivative-field` `eq-local-functional-derivative`, 헤세 연산자 `def-hessian-operator` `eq-second-variation` `eq-hessian-scalar` `calc-hessian-phi4` | 7, 14 |
| 대학원 수리 19~21 | 1루프 유효 작용 `thm-one-loop-effective-action`, 라플라스형 연산자 `def-laplace-type-operator` `eq-laplace-type-operator`, 구면의 스펙트럼과 부피 `thm-sphere-spectrum` `eq-sphere-laplacian-spectrum` `eq-sphere-volume-curvature`, 열핵 계수 `thm-heat-kernel-expansion` `eq-heat-kernel-coefficients` `eq-s4-heat-coefficients`, 연습문제 `prob-dirac-squared-spheres` `prob-vector-laplacian-s4` | 8, 14 (링크만) |

**전자기학에서 가져오는 것**

| 장 | 가져오는 것 (`id`) | 이 책에서 쓰는 장 |
|---|---|---|
| 전자기학 11 | 상대성 원리 `post-relativity`, 관성계 `def-inertial-frame`, 광속과 간격의 불변 `thm-light-speed-invariance` `thm-interval-invariance`, 로런츠 변환 `thm-lorentz-transformation` `eq-lorentz-boost-x` `eq-lorentz-boost-general`, 시간 팽창과 길이 수축 `eq-time-dilation` `eq-length-contraction`, 속도 합성, 도플러, 광행차 `eq-relativistic-velocity-addition` `eq-doppler-shift` `eq-aberration`, 4-벡터의 규칙 `math-four-vector-rules`, 고유 시간과 4-속도·4-가속도 `def-proper-time` `def-four-velocity` `def-four-acceleration` `eq-four-acceleration-norm`, 쌍곡선 운동 `ex-hyperbolic-motion` `eq-hyperbolic-motion` `calc-hyperbolic-travel`, 4-운동량 `def-four-momentum` `eq-energy-momentum-relation` `eq-relativistic-equation-of-motion`, 토머스 세차 `eq-thomas-precession` | 1, 2, 3 |
| 전자기학 12 | 4-전류와 4-퍼텐셜 `def-four-current` `def-four-potential`, 장 텐서 `def-field-strength-tensor` `eq-field-tensor-components` `eq-field-tensor-matrix` `def-dual-field-tensor`, 공변 맥스웰 방정식 `thm-covariant-maxwell` `eq-covariant-maxwell-source`, 불변량 `thm-field-invariants`, 로런츠 힘 `eq-covariant-lorentz-force` | 2, 4, 7 |
| 전자기학 13 | 라그랑주 역학 요약 `math-lagrangian-mechanics`, 입자의 작용 `def-particle-action` `eq-free-particle-action` `eq-charged-particle-action`, 맥스웰 라그랑지안 `def-maxwell-lagrangian` `eq-maxwell-lagrangian` `thm-maxwell-from-action`, 뇌터 정리와 정준 텐서 `thm-noether-translation` `def-canonical-stress-tensor` `thm-belinfante-symmetrization`, 전자기장의 에너지-운동량 텐서 `eq-maxwell-stress-energy` `eq-stress-energy-components` `eq-stress-energy-traceless` `thm-stress-energy-conservation`, 입자의 \(T^{\mu\nu}\) `eq-particle-stress-energy`, 닫힌 계의 4-운동량 `thm-closed-system-four-momentum` | 2, 4, 7 |
| 전자기학 16 | 자연 단위 `def-natural-units` `eq-maxwell-action-natural`, 질량 차원 `def-mass-dimension` `thm-coupling-dimension` `eq-coupling-dimension-d`, 무차원 뉴턴 결합 `eq-dimensionless-newton-coupling` `ex-gravity-versus-electricity`, 관례 요약 `eq-conventions-for-qft`, 부호 뒤집기 `thm-signature-flip` `calc-signature-flip-fields` `code-signature-dictionary` | 1, 6, 7 |

**양자역학 책(전제가 아님, 링크만)**: 17장이 굽은 시공간의 스피너와 국소 로런츠 대칭을 이 책 8장으로 넘겼습니다. 그 장의 `id`는 쓰기 전에 `grep`으로 확인합니다(기획 때 목록을 만들지 않았습니다).

**앞 책과 어긋나기 쉬운 곳**(5절에서 정리합니다)

- 전자기학 11장의 \(\Lambda\)는 **수동 변환**(좌표를 바꿈), 대학원 수리 5장의 \(B(\boldsymbol\zeta)\)는 **능동 변환**입니다. 이 책은 좌표 변환 \(x'^\mu = \Lambda^\mu{}_\nu x^\nu\)를 수동으로 씁니다.
- 앞 책들은 유클리드 시간을 \(\tau\)로 썼습니다. 이 책에서 \(\tau\)는 **고유 시간**이고 유클리드 시간은 \(t_{\mathrm E}\)입니다(5-2절).
- 대학원 수리 8장은 사다리꼴을 \(e^a{}_\mu\), 역을 \(E_a{}^\mu\)로 쓰고 예제가 리만 부호입니다. 정리는 이미 \(\eta_{ab}\)로 적혀 있습니다. 이 책 8장은 같은 글자를 씁니다.
- 대학원 수리 8장은 de Sitter 공간을 "더시터르 공간"으로 적었습니다. 이 책도 **더시터르**, **반더시터르**로 적습니다(5-9절).

## 1. 책의 성격

- **무엇을 하는 책인가.** 일반상대론을 대학원 교과 수준에서 세우고, 끝에서 **배경 위의 2차 변분(헤세)**, **요크 분해**, **3+1 분해**까지 갑니다. 이 셋은 『점근적 안전성과 양자 중력』이 첫 계산부터 쓰는 도구입니다. 그 책은 이 책의 7·8·14·15장을 다시 세우지 않고 링크합니다.
- **독자.** 물리학과를 나와 석사에서 양자장론을 배웠고 함수적 재규격화군 계산을 하게 되었지만, 상대론과 굽은 공간의 장론을 많이 잊은 사람입니다. 지수 계산이 손에 붙지 않았고, 교재마다 다른 부호 때문에 식을 옮길 때마다 막힙니다. 이 책은 그 두 가지를 없애는 것이 첫 목표입니다.
- **이 책이 하지 않는 것.** 인과 구조의 일반론과 특이점 정리, 펜로즈 도형, 커 해의 유도, 블랙홀 열역학의 유도, 우주론적 섭동, 수치 상대론, 포스트뉴턴 전개는 하지 않습니다(1-6절).
- **중력은 곧 계량**이라는 관점을 3장에서 세운 뒤로는, 모든 물리 진술을 "무엇을 어떤 시계와 자로 재는가"로 적습니다. 좌표 값 자체는 재는 양이 아닙니다.

### 1-1. 구체적인 계산으로 끝낸다

- 정의나 정리 바로 뒤에 **구체적인 계량**을 붙입니다. 이 책의 기본 대상은 구면 \(S^2\), \(S^4\), 린들러 좌표, 약한 장의 계량, 슈바르츠실트, FLRW, 더시터르입니다. 첫 예가 다음 정리 뒤에 있으면 순서를 바꿉니다.
- 지수 식은 **성분을 실제로 적어** 한 번 확인합니다. \(R_{\mu\nu}\)의 식을 적었으면 \(S^2\)나 FLRW에서 성분 하나를 끝까지 계산합니다.
- **교재마다 부호가 다른 양을 쓸 때마다** 이 책의 부호가 무엇이고 무엇으로 확인하는지를 적습니다(예: "\(S^2\)에서 \(R = +2/r_0^2\)이면 이 책의 부호다"). 5-1절의 점검 값을 씁니다.
- 숫자가 있는 장(3, 9, 10, 11, 13장)은 SI로 되돌린 값을 적고 크기를 아는 값과 견줍니다. 측정값은 조건과 출처를 밝힙니다.

### 1-2. 계산 트랙: 이론 → 손 계산 → 코드

모든 장에 **손 계산 상자**와 그것을 다시 계산하고 넓히는 **코드 상자**가 한 쌍 이상 있습니다(4-2절).

- 코드는 브라우저의 실행기(Pyodide 314.0.8: Python 3.14.2, NumPy 2.4.6, SciPy 1.18.0, SymPy 1.14.0, mpmath 1.4.1)에서 돕니다. 쓸 수 있는 패키지는 `numpy`, `scipy`, `sympy`, `mpmath`뿐입니다. 이 값은 앞 책의 가이드에서 옮긴 것이고 이번 기획에서 다시 재지 않았습니다(확인 필요: 집필 전에 메인 세션이 `assets/js/`의 실행기 설정에서 확인).
- 이 책의 코드가 주로 하는 일은 셋입니다. (1) SymPy로 계량에서 \(\Gamma\), 리만, 리치, 아인슈타인 텐서를 **처음부터** 계산, (2) NumPy `einsum`으로 지수 식을 숫자로 확인, (3) 측지선과 프리드만 방정식의 수치 적분.
- **Cadabra2는 브라우저에서 돌지 않습니다.** 14장에서만 `data-run="local"` 상자 하나로 씁니다(4-2절). 같은 결과를 SymPy/NumPy로 확인하는 `data-run="python"` 상자가 반드시 옆에 있어야 합니다.
- 계량에서 곡률을 구하는 함수(약 15줄)는 4장에서 처음 쓰고, 뒤 장의 코드 상자는 **그대로 다시 적습니다**(상자 하나가 혼자 돌아야 합니다). 꼴은 1장과 4장을 쓴 뒤 11-0절에 적습니다.

### 1-3. 증명의 엄밀성

정리마다 다루는 수준을 셋으로 나눕니다. 장별 수준은 8절의 **증명 수준** 줄에 있습니다.

| 수준 | 다루는 법 | 이 책에서의 예 |
|---|---|---|
| A. 완전 유도 | 본문에 펼치거나 `details.proof`로 접음. 중간 단계를 건너뛰지 않음 | 측지선의 뉴턴 극한, 측지선 편차, 아인슈타인 텐서의 발산, 뉴턴 극한의 \(8\pi G\), \(\delta\sqrt{-g}\)와 팔라티니 항등식, 아인슈타인-힐베르트 작용의 변분, \(f(R)\)의 장 방정식, 슈바르츠실트 해, 근일점 이동과 빛의 휨, 프리드만 방정식, 선형화된 아인슈타인 방정식, 사중극 공식, 2차 변분, 요크 분해의 야코비안, 가우스-코다치 방정식, ADM 라그랑지안 |
| B. 진술 + 증명의 생각 + 출처 | 조건을 빠짐없이 적어 진술. `details.proof`의 `summary`를 "증명의 생각"으로. 끝에 증명이 있는 곳 | 러브록 정리, 4차원에서 가우스-보네 항이 위상적이라는 것(수치 확인을 붙임), 버코프 정리의 일반 꼴, 부흐달 한계, 중력파의 에너지(아이작슨 평균), 유클리드 슈바르츠실트의 작용과 엔트로피, 구면 위 디랙 스펙트럼의 겹침수, ADM 에너지의 양수성 |
| C. 진술 + 출처 | `callout deep`이나 짧은 `box thm`으로 진술만 | 특이점 정리, 커 해와 유일성 정리, 블랙홀 역학 법칙, 우주 검열, 급팽창의 섭동, 유클리드 경로 적분의 등각 인자 문제, 포스트뉴턴 전개 |

- **앞 책이 증명한 정리는 수준 표시 없이 "링크"입니다.** 진술을 한두 줄로 다시 적고(조건 포함), 링크하고, 바로 씁니다. 예: 레비치비타 접속의 유일성, 리만 텐서의 대칭과 비앙키 항등식, 정규 좌표, 최대 대칭 공간의 분류, 카르탕 구조 방정식, 리히네로비츠 공식, 로런츠 변환.
- **정리에는 조건을 빠짐없이 적습니다.** 예: "진공이고 구대칭인", "점근적으로 평평한", "경계에서 \(\delta g_{\mu\nu} = 0\)인", "아인슈타인 배경 위에서", "닫힌 다양체에서", "4차원에서".
- **원리, 공준, 유도한 것을 섞지 않습니다.** 이 책의 공준은 둘입니다(4-1절). 나머지는 공준에서 유도하거나, 모형(완전 유체, 우주 원리, 점질량)으로 더합니다. 모형에는 "모형의 가정이다"를 붙입니다.
- **좌표에 기대는 진술과 기하의 진술을 구별합니다.** "\(r = 2GM\)에서 \(g_{rr}\)가 발산한다"는 좌표의 진술이고 "\(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = 48G^2M^2/r^6\)은 유한하다"는 기하의 진술입니다.
- **B와 C의 출처는 직접 확인한 것만 적습니다.** 유료 교재를 펼쳐 볼 수 없으면 무료 원문(1-5절)에서 확인하고, 확인하지 못한 장·절·식 번호는 적지 않습니다.

### 1-4. 뼈대 교재

교재는 **순서와 주제만** 참고합니다. 문장, 예제, 연습문제, 그림은 새로 씁니다(CLAUDE.md 1절). 아래 책들은 유료이고 기획 때 본문을 열어 보지 못했습니다. "확인한 범위"는 서지 정보만입니다.

| 교재 | 쓰임 | 확인한 범위 (2027-01-01) |
|---|---|---|
| S. M. Carroll, *Spacetime and Geometry: An Introduction to General Relativity* (Cambridge University Press 2019 재출간, ISBN 978-1-108-48839-6. 처음에는 Pearson/Addison-Wesley에서 나옴) | **뼈대.** 2~13장의 순서. 부호 관례가 이 책과 같음(아래 강의록으로 확인) | 케임브리지의 판권 쪽: 2019, ISBN, "앞서 Pearson Education에서 출간". 처음 나온 해(2004)는 판권 쪽에 없어 확인 필요. 본문은 열어 보지 못함 |
| R. M. Wald, *General Relativity* (University of Chicago Press 1984, ISBN 978-0-226-87033-5) | **받침.** 증명 수준 B의 출처, 15장(해밀턴 형식)과 부록의 변분 | 검색 결과의 서지 목록에서 출판사·연도·ISBN만 확인. 본문은 열어 보지 못함 |
| C. W. Misner, K. S. Thorne, J. A. Wheeler, *Gravitation* (W. H. Freeman 1973; Princeton University Press 2017 재출간, ISBN 978-0-691-17779-3) | **받침.** 부호 관례의 기준("MTW 부호"), 1장의 그림 언어(쌍대 벡터를 면의 묶음으로) | 검색 결과의 서지 목록에서 출판사·연도·ISBN만 확인. 본문은 열어 보지 못함 |
| B. Schutz, *A First Course in General Relativity*, 3판 (Cambridge University Press 2022, ISBN 978-1-108-49267-6. 1판 1985, 2판 2009) | **점검.** 1~5장의 눈높이. 가목차에 적힌 2판을 3판으로 고침 | 케임브리지의 판권 쪽: 3판 2022, 1판 1985, 2판 2009, ISBN. 본문은 열어 보지 못함 |

### 1-5. 보조 교재와 무료 원문

**무료로 읽을 수 있고 집필자가 직접 열어 확인할 수 있는 글**입니다. B·C 수준의 출처와 부호 대조에 씁니다. "확인한 범위"에 적힌 것만 기획 때 열어 보았습니다.

| 글 | 쓰임 | 확인한 범위 |
|---|---|---|
| S. M. Carroll, *Lecture Notes on General Relativity*, arXiv:gr-qc/9712019 | 뼈대 교재의 바탕이 된 강의록. 부호 대조 | TeX 원문에서 확인: \(\eta_{\mu\nu} = \operatorname{diag}(-1,+1,+1,+1)\), 리만 텐서 \(R^\rho{}_{\sigma\mu\nu} = \partial_\mu\Gamma^\rho_{\nu\sigma} - \partial_\nu\Gamma^\rho_{\mu\sigma} + \cdots\)(이 책과 같음), 아인슈타인 방정식 \(R_{\mu\nu} - \tfrac12Rg_{\mu\nu} = 8\pi GT_{\mu\nu}\). 나머지는 읽지 않음 |
| D. Tong, *General Relativity* 강의록 (`damtp.cam.ac.uk/user/tong/gr.html`, 지금은 `davidtong.org/teaching/general-relativity/`로 넘어감) | 4~7, 9, 10, 12장의 순서 대조 | 목차만 확인: 측지선, 미분기하 입문, 리만 기하 입문, 아인슈타인 방정식, 약한 중력, 블랙홀의 여섯 장. 본문과 부호는 확인 필요 |
| É. Gourgoulhon, *3+1 Formalism and Bases of Numerical Relativity*, arXiv:gr-qc/0703035 | 15장의 순서와 대조 | TeX 원문에서 확인: 외재 곡률의 정의가 \(\mathbf K(\mathbf u, \mathbf v) = -\mathbf u\cdot\nabla_{\mathbf v}\mathbf n\)이고 \(\mathcal L_{\mathbf m}\boldsymbol\gamma = -2N\mathbf K\), 해밀턴 구속이 \(R + K^2 - K_{ij}K^{ij} = 16\pi E\). **이 책과 \(K_{ij}\)의 부호가 반대**(5-5절) |
| R. Arnowitt, S. Deser, C. W. Misner, *The Dynamics of General Relativity*, arXiv:gr-qc/0405109 (1962년 글의 재수록) | 15장의 원전 | 확인함(3.3절 \(K_{ij} = -n_{(i;j)}\), 이 책과 부호가 반대) |
| A. Codello, R. Percacci, C. Rahmede, *Investigating the Ultraviolet Properties of Gravity with a Wilsonian Renormalization Group Equation*, arXiv:0805.2909 (Annals Phys. 324 (2009) 414) | 14장의 헤세, 요크 분해, 게이지 고정, \(f(R)\)의 2차 변분 | TeX 원문(v5)에서 요크 분해의 식, 게이지 고정 뒤의 블록, 유령 연산자, 야코비안, \(f(R)\)의 스칼라 블록을 읽어 **기획 때의 독립 계산과 대조함**(9절). 이 글은 유클리드 부호이고 리만 텐서의 부호 약속은 본문에서 찾지 않았으나, 구면의 \(R > 0\)과 결과 식이 이 책과 맞음 |
| M. Reuter, arXiv:hep-th/9605030 (Phys. Rev. D57 (1998) 971); O. Lauscher, M. Reuter, arXiv:hep-th/0108040 (Phys. Rev. D65 (2002) 025013); D. Dou, R. Percacci, arXiv:hep-th/9707239 (Class. Quant. Grav. 15 (1998) 3449) | 14장 끝의 "다음에 쓰이는 곳"에서 가리킬 원전 | 서지만 확인. 식은 대조하지 않음 |
| D. V. Vassilevich, *Heat kernel expansion: user's manual*, arXiv:hep-th/0306138 (Phys. Rept. 388 (2003) 279) | 8장의 열 대각합 | 서지만 확인. 대학원 수리의 가이드에 "리만 텐서의 부호가 이 서재와 반대, 리치와 \(R\)은 같음"이라고 적혀 있음(이번에 다시 열어 보지 않음) |
| R. Camporesi, A. Higuchi, *On the eigenfunctions of the Dirac operator on spheres and real hyperbolic spaces*, arXiv:gr-qc/9505009 (J. Geom. Phys. 20 (1996) 1) | 8장의 구면 위 디랙 스펙트럼 | 서지만 확인. 고윳값과 겹침수는 기획 때 열 대각합으로 따로 확인(9절) |
| O. Castillo-Felisola, D. T. Price, M. Scomparin, *Cadabra and Python algorithms in General Relativity and Cosmology* I, II, arXiv:2210.00005, arXiv:2210.00007 | 14장의 Cadabra2 상자 | 초록만 확인: I은 일반 사례(미분 형식, 장 방정식의 유도), II는 계량의 섭동 전개와 중력파 |
| C. M. Will, *The Confrontation between General Relativity and Experiment*, arXiv:1403.7377 (Living Rev. Relativity 17 (2014) 4) | 3, 9장의 실험값의 출처 찾기 | 서지만 확인 |
| K. Hinterbichler, *Theoretical Aspects of Massive Gravity*, arXiv:1105.3735 (Rev. Mod. Phys. 84 (2012) 671) | 12장의 피르츠-파울리 작용 대조 | 서지만 확인 |

**실험·관측 값의 출처**(초록에서 확인한 값만 숫자로 적습니다)

| 글 | 초록에서 확인한 값 | 쓰는 장 |
|---|---|---|
| MICROSCOPE 최종 결과, arXiv:2209.15487 (Phys. Rev. Lett. 129, 121102 (2022)) | 티타늄-백금 쌍의 외트뵈시 비 \(\eta = [-1.5 \pm 2.3\,(\text{통계}) \pm 1.5\,(\text{계통})]\times10^{-15}\) | 3 |
| Planck 2018 VI, arXiv:1807.06209 (A&A 641, A6 (2020)) | 기본 ΛCDM에서 \(H_0 = 67.4 \pm 0.5\) km/s/Mpc, \(\Omega_m = 0.315 \pm 0.007\) | 6, 11 |
| J. M. Weisberg, Y. Huang, arXiv:1606.02744 | PSR B1913+16의 질량 \(1.438 \pm 0.001\), \(1.390 \pm 0.001\) \(M_\odot\). 궤도 주기 감소의 관측/예측 비 \(0.9983 \pm 0.0016\) | 13 |
| LIGO·Virgo, GW150914, arXiv:1602.03837 (Phys. Rev. Lett. 116, 061102 (2016)) | 35 Hz에서 250 Hz로 오름, 최대 변형 \(1.0\times10^{-21}\), 광도 거리 \(410^{+160}_{-180}\) Mpc, 질량 \(36^{+5}_{-4}\)과 \(29^{+4}_{-4}\,M_\odot\), 최종 \(62^{+4}_{-4}\,M_\odot\), 복사된 에너지 \(3.0^{+0.5}_{-0.5}\,M_\odot c^2\) | 13 |
| EHT, M87* I, arXiv:1906.11238 (ApJ 875, L1 (2019)) | 고리 지름 \(42 \pm 3\) μas, 질량 \((6.5 \pm 0.7)\times10^9\,M_\odot\) | 10 |

- **초록에 없는 값은 확인 필요입니다**: M87*까지의 거리(8절은 16.8 Mpc를 넣어 계산), PSR B1913+16의 궤도 주기와 이심률(8절은 0.322997448918일, 0.6171340을 넣음), 수성의 궤도 요소, GPS 궤도 반지름, 파운드-레브카 실험의 높이와 정밀도, 카시니의 \(\gamma - 1\), 태양 가장자리 빛의 휨의 측정 정밀도. 집필자가 원문이나 Will의 개설에서 확인하고, 확인되지 않으면 숫자를 빼고 무엇을 시험했는지만 적습니다.
- 2026년 이후의 새 관측은 이 책의 범위가 아닙니다. 예외로 11장 6절은 허블 상수와 암흑 에너지의 2025~2026년 논문을 arXiv 판과 함께 인용합니다(초록과 대조함, 2027-01-01). 최근 1년 안의 연구를 다루는 장은 없습니다.

### 1-6. 이 책이 넘기는 주제

| 주제 | 넘기는 곳 | 이 책에서 하는 만큼 |
|---|---|---|
| 펜로즈 도형, 인과 구조의 일반론, 특이점 정리 | `black-holes` 2·3장 | 10장에서 크러스컬 그림까지 |
| 표면 중력의 일반 정의, 블랙홀 역학 법칙의 증명, 호킹 복사의 유도, 운루 효과 | `black-holes` 4~7장 | 10장에서 유클리드 주기로 온도를 읽는 데까지(B) |
| 커 해의 유도와 궤도 | `black-holes` | 10장에서 계량을 적고 성질을 진술(C) |
| 굽은 공간의 양자장, 배경장 방법, 1루프 유효 작용 | `asymptotic-safety` 1·2장 | 하지 않음. 7·8·14장이 고전 작용과 헤세까지 |
| 게이지 고정한 헤세의 대각합, 열핵 계산, β 함수 | `asymptotic-safety` 7~9장 | 14장이 연산자까지. 대각합은 하지 않음 |
| \(f(R)\) 흐름 방정식 | `asymptotic-safety` 11·12장 | 7장이 장 방정식, 14장이 구면 위 2차 변분 |
| 로런츠 부호의 흐름, ADM 엽층 위의 흐름 | `asymptotic-safety` 18장 | 15장이 고전 3+1 분해 |
| 평평한 시공간의 장론, 로런츠 대칭의 표현, 중력자의 산란 | `qft`(중력자는 `asymptotic-safety` 4장) | 2장과 12장이 고전 장까지 |
| 우주론적 섭동, CMB, 급팽창의 요동 | 책이 정해지지 않음 | 11장에서 진술(C) |
| 수치 상대론, 포스트뉴턴 전개, 중력파 파형 | 책이 정해지지 않음 | 13장에서 사중극 근사까지 |

## 2. 목차

가목차의 **6부 15장, 장 번호, slug, 장 제목을 그대로 둡니다.** 앞 책들이 예고에 장 번호를 적었기 때문입니다(6-1절: 8장 4번, 7장 4번, 12장 4번, 1장 3번 등). 바꾼 것은 절의 구성과 장 사이의 몫입니다.

| 부 | 장 | 제목 | 한 줄 |
|---|---|---|---|
| 1부 평평한 시공간 | 01 | 지수의 위와 아래 | 성분이 두 가지로 변하는 까닭을 단위 바꾸기와 비스듬한 축으로 보고, 민코프스키 계량에서 시간 성분의 부호가 바뀌는 뜻을 익힘. **기준 장** |
| | 02 | 시공간과 로런츠 대칭 | 특수상대론을 한 절로 요약하고 인과 구조, 관측자의 측정, 텐서, 린들러 좌표, 완전 유체의 \(T^{\mu\nu}\) |
| 2부 휘어진 시공간의 기하 | 03 | 등가 원리 | 자유 낙하, 적색편이, 약한 장의 \(g_{00}\), 조석력. **공준 1** |
| | 04 | 계량과 공변 미분 | 계량이 재는 것, 측지선과 뉴턴 극한, 최소 결합, 킬링 벡터와 보존량 |
| | 05 | 곡률 | 측지선 편차, 리치·바일·아인슈타인 텐서, 최대 대칭 공간, 2차 불변량과 가우스-보네 밀도 |
| 3부 아인슈타인 방정식 | 06 | 아인슈타인 방정식 | 장 방정식과 \(8\pi G\), 우주 상수, 더시터르, 자유도와 구속, \(d\)차원의 단위. **공준 2** |
| | 07 | 아인슈타인-힐베르트 작용 | 변분, 경계 항, 물질의 \(T_{\mu\nu}\), \(f(R)\), 가우스-보네, 유클리드 작용의 부호 |
| | 08 | 사다리꼴 형식과 스피너 | 로런츠 부호의 사다리꼴과 스핀 접속, 1차 형식의 작용, 굽은 시공간의 디랙 작용, \(S^4\)의 디랙 스펙트럼 |
| 4부 해와 검증 | 09 | 슈바르츠실트 해 | 유도, 궤도, 근일점 이동, 빛의 휨, 샤피로 지연, 별의 내부 |
| | 10 | 블랙홀 입문 | 지평선, 크러스컬 확장, 표면 중력, 유클리드 주기와 호킹 온도 |
| | 11 | 우주론 | FLRW, 프리드만 방정식, 거리와 지평선, ΛCDM의 숫자, 더시터르와 유클리드 \(S^4\) |
| 5부 섭동과 중력파 | 12 | 선형 중력 | \(g = \eta + h\), 게이지, 피르츠-파울리 작용, 조화 게이지, 자유도, 전파 인자 |
| | 13 | 중력파 | 편광, 사중극 공식, 복사 일률, 쌍성의 처프, 관측 |
| | 14 | 배경 위의 섭동 전개 | \(g = \bar g + h\), 2차 변분(헤세), 게이지 고정과 유령, 요크 분해, \(f(R)\)의 2차 변분 |
| 6부 해밀턴 형식 | 15 | ADM 형식 | 3+1 분해, 외재 곡률, 구속 조건, 미니슈퍼스페이스, ADM 에너지 |

**가목차에서 바꾼 것과 까닭**

1. **1·2장과 전자기학 11장의 몫을 나누었습니다.** 로런츠 변환의 유도, 운동학, 동역학은 전자기학 11장이 이미 했습니다. 1장은 물리가 아니라 **지수의 뜻을 익히는 장**이고(사용자가 요청한 장), 2장은 요약 한 절 뒤에 앞 책에 없는 것(인과 구조, 관측자의 사영, 린들러 좌표, 유체의 \(T^{\mu\nu}\))을 합니다.
2. **4·5·8장과 대학원 수리 6~8장의 몫을 나누었습니다.** 접속, 리만 텐서, 구조 방정식의 정의와 증명은 링크하고, 이 책은 물리의 뜻(뉴턴 극한, 조석력, 보존량), 로런츠 부호의 예, 계산하는 법을 맡습니다(6-2절).
3. **점근적 안전성 계산의 배경을 다음 자리에 넣었습니다.** 가목차의 절 목록에는 없던 것입니다.

| 주제 | 넣은 곳 | 까닭 |
|---|---|---|
| 최대 대칭 공간(구면, 쌍곡 공간, 더시터르, 반더시터르) | **5장 7절**(기하), 6장 5절(Λ가 있는 진공 해), 11장 7절(좌표들과 유클리드 회전으로 \(S^4\)) | 분류 정리는 대학원 수리 8장에 있음. 이 책은 로런츠 부호의 쌍곡면 모형과 물리의 뜻을 더함 |
| 2차 불변량 \(R^2\), \(R_{\mu\nu}R^{\mu\nu}\), \(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}\), 바일 제곱, 가우스-보네 밀도 \(E_4\) | **5장 8절** | 곡률만의 문제이므로 곡률 장에 둠 |
| \(f(R)\) 작용의 변분 | **7장 6절** | 팔라티니 항등식 바로 뒤에 한 번의 부분 적분으로 얻음 |
| 가우스-보네 항이 4차원에서 장 방정식에 기여하지 않음 | **7장 7절** (B, 수치 확인) | 곡률 제곱 작용의 변분과 함께 |
| 유클리드 부호: 회전, 작용의 전체 부호, 구면의 작용 값, 등각 인자의 부호 | **7장 8절**(작용), 10장 5절(슈바르츠실트), 11장 7절(더시터르), **14장 전체**(유클리드 부호로 씀) | 점근적 안전성의 계산은 모두 유클리드 부호 |
| \(f(R)\)의 2차 변분(구면 위) | **14장 8절** | 요크 분해의 블록을 얻은 바로 뒤 |

4. **공준 상자를 둘 두었습니다**(3장 등가 원리, 6장 아인슈타인 방정식. 4-1절). 일반상대론의 물리 내용은 "물질이 계량을 어떻게 느끼는가"와 "계량이 어떻게 정해지는가" 둘이고 나머지는 수학과 모형입니다.
5. **14장은 유클리드 부호로 씁니다.** 이 장을 받는 책이 유클리드 부호로 계산하기 때문입니다. 12장(평평한 배경, 로런츠 부호)과의 대응은 14장 1절에서 한 번 적습니다.
6. 6장에 「\(d\)차원과 단위」 절을 더했습니다. 전자기학 16장이 \([G] = 2 - d\)와 \(g = Gk^{d-2}\)를 예고했고, 14장의 식이 \(d\)에 기대기 때문입니다.
7. 절 수는 장마다 7~8개로 맞추었습니다. 절 목록은 8절에 있습니다.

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
  - **절 하나가 25KB를 넘지 않게** 합니다(보통 12~18KB). 넘을 것 같으면 처음부터 절을 나누는 안을 보고서에 적습니다. 예제 상자가 없는 절은 만들지 않습니다. 연습문제는 약 20KB입니다.
- **동기 문단은 절마다 하나이고 5~6문장입니다. "어디에서 이것이 필요해지는가"로 시작합니다.** 순서는 관측 사실이나 앞 절에서 막힌 곳 → 기대와 어긋나는 점 → 이 절이 답할 질문입니다. 식은 되도록 넣지 않습니다. 셋 중 하나로 시작합니다.
  - 관측이나 장치: "GPS 위성의 시계는 지상의 시계보다 하루에 약 38 μs 빨리 간다."
  - 앞 도구의 한계: "편미분한 벡터 성분은 좌표를 바꾸면 텐서처럼 변하지 않는다."
  - 뒤 책의 계산: "『점근적 안전성과 양자 중력』의 첫 계산은 구면 위에서 작용을 요동의 2차까지 전개하는 것이다."
- **유도는 중간 단계를 건너뛰지 않습니다.** "쉽게 보일 수 있다"로 넘기지 않습니다. **부호와 인수**(\(8\pi G\), \(16\pi G\), \(\tfrac12\), \(\sqrt{-g}\), 지수를 올리고 내릴 때의 부호)가 어디서 오는지 적습니다. 부분 적분을 하면 버린 경계 항을 적습니다.
- 장의 중심 유도는 본문에 펼쳐 쓰고, 곁가지 증명만 `details.proof`로 접습니다.
  - 펼친다: 장의 목표 정리와, 유도 단계가 뒤에서 다시 쓰이는 것. 상자 밖에 `<p><b>증명.</b> …</p>` 또는 `<p><b>유도.</b> …</p>`로 쓰고 단계에 (1)(2)(3)을 붙이며, 증명은 `∎`로 맺습니다. 가정을 쓰는 단계에 "이제 배경이 아인슈타인 공간이라는 가정을 쓴다"처럼 표시합니다.
  - 접는다: 결론만 다시 쓰이는 확인. `details.proof` 안에서는 `∎`를 쓰지 않습니다(CSS가 붙입니다).
  - **뒤에서 참조하는 번호 식은 접은 `details` 안이나 콜아웃 안에 두지 않습니다.**
- 뒤 절에서 정의할 말을 앞에서 써야 하면 "(n.k절)"을 붙이거나 그 자리에서 짧게 풀어 씁니다.
- **연습문제의 구성**: 8~12문제 가운데
  - 손으로 끝까지 계산하는 문제 3개 이상(계량 하나에서 \(\Gamma\)나 곡률 성분을 구하는 문제를 장마다 하나)
  - `[코드]`로 시작하는 문제 1~2개. 본문의 코드 상자를 고치거나 넓히는 문제입니다. 풀이에는 고친 코드와 출력을 `pre`로 넣습니다.
  - 뒤 책이나 뒤 장으로 이어지는 문제 1개 이상. 문제 끝에 "(→ 『점근적 안전성과 양자 중력』 8장)"처럼 적습니다.
  - **부호를 옮기는 문제 1개**(1·2·5·7·8·12·14·15장): 다른 관례로 쓴 식을 이 책의 관례로 옮기는 문제입니다.
  - 풀이도 답만 쓰지 않고 중요한 중간 단계를 씁니다.
- **링크**
  - 이 책의 다른 장: 그 장이 이미 쓰였으면 `<a href="ch05.html#eq-geodesic-deviation">5장 식 (5.12)</a>`처럼 렌더링된 번호를 확인해 씁니다. 아직 쓰이지 않은 장이면 번호 없이 `<a href="ch14.html#eq-york-decomposition">14장의 요크 분해</a>`처럼 8절의 계획 `id`로 씁니다.
  - 앞 책: 0절의 꼴로, 번호 없이 이름으로 씁니다. 선수 지식 줄에서 줄임말을 한 번 풀고, 그 뒤로는 "대학원 수리 8장의 비앙키 항등식"처럼 **책, 장, 대상 이름까지 모두** 링크 글로 씁니다.
- **핵심 정리 뒤에 "다음에 쓰이는 곳"을 둡니다.** `callout deep`에 `data-later="책-id"`를 달고, 이 장의 무엇을 그 책의 몇 장이 쓰는지 2~4문장으로 적습니다. 책마다 하나, 장당 최대 3개입니다. 대상은 6-3절 표입니다. 예고하는 물리 주장(부호, 계수)도 본문처럼 확인하고 씁니다.

## 4. 부품과 번호

번호는 `assets/js/book.js`의 `textbook()`이 자동으로 붙입니다. 손으로 번호를 쓰지 않습니다. 부품 목록은 [`templates/textbook.html`](../../templates/textbook.html) 머리의 주석에 있습니다. 형식의 본보기는 이 책의 1장이 쓰이기 전까지 [`books/em-grad/chapters/ch11.html`](../em-grad/chapters/ch11.html)입니다(필요한 부분만 찾아 읽습니다). **엔진(`assets/`)은 바꾸지 않습니다.** 지금 있는 부품만 씁니다.

### 4-1. 부품 표

| 부품 | HTML | 자동 번호 |
|---|---|---|
| 절 | `<section id="s1"><h2>제목</h2>…</section>` | 1.1, 1.2 … |
| 소제목 | `<h3 id="s1-…">` | 없음 (오른쪽 목차에 들여 표시) |
| 정의 · 정리 · 예제 · 수학 상자 | `<div class="box def\|thm\|ex\|math" id="…"><div class="box-h">이름</div>…</div>` | 정의 1.1, 정리 1.1 … (종류마다 따로 셈) |
| **공준** | `<div class="box post" id="post-…"><div class="box-h">이름</div>…</div>` | 공준 1, 공준 2 (**장 번호 없이 책 전체에서 한 벌**) |
| 손 계산 상자 | `<div class="box calc" id="calc-…"><div class="box-h">이름</div>…</div>` | 손 계산 1.1 … |
| 코드 상자 | `<div class="box code" id="code-…" data-run="python" data-packages="sympy" data-check="calc-…">…</div>` | 코드 1.1 … |
| 번호 식 | `<div class="formula" id="eq-…">\[ … \]</div>` | (1.1), (1.2) … (`id`가 있는 식만) |
| 연습문제 | `<div class="prob" id="prob-…" data-level="1\|2\|3">…</div>` | 문제 1.1 … |
| 참조 | `<a class="ref" href="#eq-…"></a>` (비워 둠) | 위 번호로 채워짐 |
| 증명 · 풀이 접기 | `<details class="proof\|sol"><summary>증명</summary>…</details>`. `summary`는 증명 · 증명의 생각 · 계산의 세부 · 풀이 중 하나 | |
| 콜아웃 | `<div class="callout tip\|warn\|deep">` | 직관 · 흔한 실수 · 심화 |
| 그림 | `<figure class="diagram"><svg …>…</svg><figcaption><b>그림 n-k.</b> …</figcaption></figure>` | 없음. 그림 번호는 손으로 `n-k` 꼴로 씀 |

**공준 상자는 이 책 전체에서 둘입니다.** 엔진은 장마다 1부터 세므로 6장의 공준 상자에는 `data-n="2"`를 답니다. 다른 장은 공준을 만들지 않습니다.

| 번호 | `id` | 내용 | 장·절 |
|---|---|---|---|
| 공준 1 | `post-equivalence-principle` | 아인슈타인 등가 원리: 자유 낙하하는 충분히 작은 실험실에서 중력이 아닌 모든 물리 법칙은 특수상대론의 꼴이다. 수학으로는 "시공간은 로런츠 계량 \(g_{\mu\nu}\)를 가진 다양체이고, 물질은 평평한 시공간의 법칙에서 \(\eta \to g\), \(\partial \to \nabla\)로 바꾼 법칙을 따른다(최소 결합)" | 3장 2절 (수학의 꼴은 4장 5절에서 `def-minimal-coupling`으로 다시 적음) |
| 공준 2 | `post-einstein-equation` | 계량은 \(G_{\mu\nu} + \Lambda g_{\mu\nu} = 8\pi G\,T_{\mu\nu}\)를 만족한다 | 6장 2절 (`data-n="2"`) |

- **공준 상자의 꼴**: 제목은 짧은 이름입니다. 안에는 진술 1~2문장과 번호 식 하나까지만 넣습니다. 상자 앞에는 관측이 이것을 요구하는 까닭을, 뒤에는 `<b>공준이 말하는 것.</b>`과 `<b>공준이 말하지 않는 것.</b>` 두 문단을 이 순서로 둡니다(예: 공준 1은 곡률에 직접 결합하는 항 \(\xi R\phi^2\)가 없다고까지 말하지 않는다. 공준 2는 \(\Lambda\)와 \(G\)의 값을 말하지 않는다).
- **측지선 운동은 공준이 아닙니다.** 공준 1에서 자유 입자의 작용 \(-m\int\mathrm d\tau\)를 통해 유도합니다(4장). 7장은 공준 2를 작용 원리에서 다시 얻지만, 공준의 자리는 6장 그대로입니다.
- 특수상대론의 상대성 원리는 전자기학 11장의 공준 3 `post-relativity`를 링크합니다. 이 책에서 공준으로 다시 세우지 않습니다.
- 머신러닝 콜아웃(`callout ml`)은 쓰지 않습니다. 장 파일에 `<style>`을 두지 않습니다.

### 4-2. 손 계산 상자와 코드 상자

**손 계산 상자**

```html
<div class="box calc" id="calc-oblique-basis-components"><div class="box-h">비스듬한 기저: 두 가지 성분과 계량</div>
  <p>무엇을 계산하는지 한 문단. 어느 정의·정리를 쓰는지 참조로 가리킨다.</p>
  <p><b>계산.</b> (1) <i>소제목.</i> … (2) <i>소제목.</i> … 단계를 건너뛰지 않고 끝까지.</p>
  <p class="calc-result"><b>결과.</b> 코드 상자가 맞춰 볼 값을 모두 한 문단에. 숫자, 표, 닫힌 식.</p>
  <p><b>확인.</b> 극한·대칭·차원 같은 독립된 점검 하나.</p>
</div>
```

- 제목은 "대상: 항목들" 꼴입니다. 엔진이 "손 계산 1.1"을 앞에 붙입니다.
- **가장 작은 경우**를 고릅니다. 독자가 종이에 따라 쓸 수 있는 크기(한 화면 반 이내)이고, 깔끔하게 떨어지는 값을 고릅니다(\(\beta = \tfrac35\), \(S^2\), \(d = 4\), \(\ell = 2\)).
- `p.calc-result`는 상자마다 하나입니다. 코드 상자의 `assert`가 확인하는 값이 여기에 모두 있어야 합니다.
- 예제(`box ex`)와의 차이: 손 계산은 **코드로 다시 계산할 값을 손으로 먼저 얻는 것**입니다. 코드 상자와 짝이 없는 계산은 예제로 씁니다.

**코드 상자**

```html
<div class="box code" id="code-oblique-basis-einsum" data-run="python" data-packages="numpy" data-check="calc-oblique-basis-components">
  <div class="box-h">기저 행렬에서 계량과 두 가지 성분을 계산</div>
  <p>이 코드가 하는 일 한 문단. 손 계산의 어느 값을 다시 얻는지, 그 다음 무엇으로 넓히는지.</p>
  <pre><code class="language-python">import numpy as np

# 1) 손 계산 1.1
...
assert np.allclose(g, [[4, 2], [2, 2]])

# 2) 넓히기: 기저를 돌려도 축약은 같다
...</code></pre>
  <pre class="code-out"><code>…</code></pre>
  <p class="code-note">출력의 줄마다 뜻과 손 계산과의 대응.</p>
</div>
```

| 속성 | 값 | 뜻 |
|---|---|---|
| `data-run` | `"python"` | 브라우저 실행기에서 돌릴 수 있는 코드. 실행 버튼이 붙고, 결과를 `pre.code-out`과 글자 그대로 비교함(끝의 빈 줄은 무시). `pre.code-out`에는 표준 출력만 적음 |
| `data-run` | `"local"` | 브라우저에서 돌릴 수 없거나 무거운 코드. `.py` 받기 버튼이 붙음. 장당 하나까지. 이 책에서는 14장의 Cadabra2 상자 하나만 씀 |
| `data-packages` | `"numpy sympy"`처럼 띄어 쓴 목록 | 코드가 `import`하는 패키지. 표준 라이브러리만 쓰면 속성을 뺌. 쓸 수 있는 것은 `numpy` `scipy` `sympy` `mpmath` 넷뿐. `scipy`는 받는 양이 가장 크므로 NumPy로 충분하면 쓰지 않음(측지선과 프리드만 방정식의 적분에는 씀) |
| `data-check` | `"calc-…"` | 이 코드가 다시 계산하는 손 계산 상자의 `id`. 손 계산 대신 본문의 식을 확인하면 그 식의 `id`(`eq-…`). 여럿이면 띄어 쓴 목록 |

**코드 규칙**

1. **상자 하나가 혼자 돕니다.** 필요한 `import`와 함수 정의를 그 상자 안에 모두 둡니다. 앞 상자의 함수가 필요하면 다시 적습니다.
2. **첫 부분은 손 계산을 다시 합니다.** `data-check`가 가리키는 값을 계산하고 `assert`로 확인합니다. 부동소수점 비교는 허용 오차를 씁니다.
3. **그 다음에 넓힙니다.** 더 높은 차원, 대칭이 없는 계량, 더 큰 \(\ell\), 더 강한 장처럼 손으로는 못 하는 크기로 갑니다. 구획은 `# 1) 손 계산 n.k` → `# 2) …` → `# 3) 넓히기` → `# 검산: …`입니다.
4. **처음부터 짭니다.** 계산의 핵심을 라이브러리 함수 하나에 맡기지 않습니다.
   - 써도 되는 것: 선형대수 기본기(`numpy.linalg.solve`, `inv`, `eigh`, `numpy.einsum`), 기호 미적분(`sympy.diff`, `integrate`, `simplify`, `Matrix.inv`), 수치 적분과 상미분방정식(`scipy.integrate.quad`, `solve_ivp`, `mpmath.quad`), 근 찾기(`scipy.optimize.brentq`, `mpmath.findroot`), 특수 함수의 값.
   - **직접 짜야 하는 것: 그 장의 주제 자체.** 크리스토펠 기호와 리만 텐서(4·5장), 아인슈타인 텐서(6장), 변분(7장. 작은 매개변수로 미분하거나 복소 스텝으로), 스핀 접속과 곡률 2-형식(8장), 측지선 방정식의 우변(9장), 선형화(12장), 2차 변분과 요크 분해(14장), 3+1 분해(15장).
   - 라이브러리의 완성품(`sympy.diffgeom`, `sympy.tensor`, `sympy.physics`, `scipy.constants`)은 **검산에만** 쓰고, 주석을 "검산: …"으로 시작합니다. 물리 상수는 5-2절의 값을 코드에 숫자로 적습니다.
5. **출력은 정해져 있어야 합니다.** 난수를 쓰면 씨앗을 고정합니다(`np.random.default_rng(0)`). 실수는 자릿수를 정해 찍습니다. 출력은 20줄 이내입니다. **마지막 자리가 반올림 경계에 걸리지 않게** 자릿수를 정합니다. 기호 식의 꼴은 SymPy 판에 기대므로 되도록 0인지 아닌지나 숫자로 찍습니다.
6. **길이는 60줄 이내(빈 줄은 세지 않음), 한 줄은 72자 이내**입니다.
7. 그림을 그리지 않습니다(`matplotlib` 금지). 파일과 네트워크를 쓰지 않습니다. `input()`을 쓰지 않습니다.
8. `data-run="python"`인 코드는 로컬에서 **3초 이내**에 끝나야 합니다. 브라우저에서는 몇 배 느립니다. **SymPy의 `simplify`는 느립니다.** 기획 때 이 컨테이너에서 잰 것: 4차원 대각 계량의 \(\Gamma\), 리만, 리치, 아인슈타인 텐서를 성분마다 `simplify`하면 슈바르츠실트 0.8초, FLRW(\(k\) 포함) 1.2초, \(S^4\) 3.1초가 걸립니다(\(S^4\)는 한계를 넘으므로 브라우저 상자에는 \(S^2\)·\(S^3\)를 쓰거나 독립 성분만 계산). 제곱근이 든 식의 `simplify`와 `integrate`는 끝나지 않을 수 있습니다(기획 때 요크 분해의 기호 적분이 10분을 넘겨 수치 구적으로 바꿈). 안전한 길은 (가) 대칭으로 독립 성분만 계산, (나) `simplify` 대신 `cancel`이나 `trigsimp`를 마지막에 한 번, (다) 숫자 점에서 값을 넣어 비교하는 것입니다.
9. 주석과 문서 문자열은 한국어로 씁니다. 변수 이름은 본문의 기호를 따르되 겹치지 않게 합니다(`Gam`, `Riem`, `Ric`, `Rs`, `gi`, `Lam`). 스칼라 곡률과 별의 반지름을 한 상자에서 함께 `R`로 쓰지 않습니다.
10. **단위를 주석으로 밝힙니다.** \(G = c = 1\)로 줄인 코드는 길이와 시간을 무엇으로 나누었는지(\(GM/c^2\), \(1/H_0\))를 첫 주석에 적습니다.
11. **실제로 돌려 본 코드만 넣습니다.** 상자에 넣는 그대로 파일로 저장해 돌리고, 기대 출력은 나온 것을 그대로 붙입니다.
12. `pre` 안의 `<`, `>`, `&`는 `&lt;`, `&gt;`, `&amp;`로 씁니다.
13. 넓힌 결과에 닫힌 식이나 정확한 값이 있으면 코드 안에서 `# 검산:` `assert`로 견줍니다.
14. **지수의 자리를 변수 이름이나 주석에 적습니다.** `Riem[a, b, c, d]`가 \(R^a{}_{bcd}\)인지 \(R_{abcd}\)인지 첫 주석에 적습니다. `einsum`의 글자는 본문의 지수와 맞춥니다.

**Cadabra2 상자(14장만)**

- `data-run="local"`이고 `data-packages`는 달지 않습니다. 설명문 첫 문장에 "이 코드는 브라우저에서 돌지 않는다. `pip install cadabra2`로 설치한 뒤 돌린다"를 적습니다.
- 기획 때 확인한 것은 **PyPI의 `cadabra2` 2.6.1이 Python 모듈로 들어온다는 것**(`from cadabra2 import Ex, Indices, Metric, …`)과, 지수에 `position=fixed`를 주어야 `Metric`이 붙는다는 것, 역계량의 전개 \((\eta - h + hh)(\eta + h) = \delta + O(h^3)\)뿐입니다. 노트북 문법(`.cdb`, `::` 성질 선언)은 Python 모듈에서 그대로 쓸 수 없습니다. 2차 변분 전체를 Cadabra2로 얻는 것은 기획 때 하지 않았습니다(확인 필요). 집필자가 해 보고, 3분 안에 되지 않으면 \(\delta\sqrt g\)와 \(\delta\Gamma\)의 전개까지만 넣고 보고서에 적습니다.

**몇 개를 두나**

- 모든 장에 손 계산 상자와 코드 상자가 **한 쌍 이상** 있습니다. 코드 상자는 장당 최대 3개이고(14장은 Cadabra2 상자를 더해 4개까지), 코드 상자의 수는 손 계산 상자의 수를 넘지 않습니다(14장의 Cadabra2 상자는 세지 않음).
- 모든 코드 상자에는 `data-check`가 있습니다.
- 손 계산 상자는 그것이 쓰는 이론 바로 뒤에, 코드 상자는 짝인 손 계산 상자 바로 뒤에(같은 절 안에) 둡니다.
- 장별 계획은 8절에 있습니다. `id`는 그대로 씁니다. 8절의 **기대 값**은 기획 때 실제로 계산한 것입니다(9절). 집필자의 값과 다르면 고치지 말고 보고서에 적습니다.

### 4-3. 상자와 콜아웃의 쓰임

- `box def`: 새 대상이나 새 용어의 정의, 모형(가정을 적음).
- `box thm`: 정리, 이름이 있는 공식. **정리 상자는 혼자 읽히게 씁니다.** 가정은 진술에 모두 넣고, 상자 밖에서 정의한 기호는 식 참조로 가리킵니다.
- `box ex`: 예제. **상자 제목에는 다루는 대상만 씁니다.**
- `box math`: 앞 책의 정리를 조건까지 한두 줄로 다시 적고 링크할 때 씁니다. 장당 1~3개이고(2·4·5·8장은 앞 책에 많이 기대므로 4개까지), 진술 2~5문장, 식은 하나까지, 앞 책 링크, 끝에 이 책에서 쓰는 뜻이나 표기 차이를 적습니다. 증명은 쓰지 않습니다. 한 문장으로 끝나는 인용은 상자 없이 본문에서 링크합니다.
- `callout tip`: 직관이나 기억하는 법.
- `callout warn`: 흔한 실수와 **교재마다 다른 관례**. 5절 표의 "다른 교재와 다른 점"에 적힌 기호를 처음 쓰는 장은 이것으로 차이를 밝힙니다.
- `callout deep`: 범위 밖 주제, 엄밀성을 줄인 곳, 뒤 책으로 넘기는 주제. 넘기는 주제에는 `data-later="책-id"`를 답니다.
- **콜아웃에는 `id`를 달지 않고, 번호 식도 넣지 않습니다.**
- 상자 제목에는 영어를 넣지 않습니다. 영어는 용어가 본문에 처음 나오는 자리에서 병기합니다. 제목에 수식이 섞이면 제목 전체를 `<span>`으로 감쌉니다.

### 4-4. `id`와 참조

- **`id` 규칙**: 내용을 따서 영어 소문자와 하이픈으로 짓습니다. 접두어는 `def-`, `thm-`, `ex-`, `math-`, `post-`, `calc-`, `code-`, `eq-`, `prob-`입니다.
  - 8절에 장마다 **미리 정한 `id`**가 있습니다. 다른 장과 다른 책이 링크를 걸 약속이므로 **이름을 바꾸지 않고 모두 만듭니다.** 다른 종류(예: 정리 대신 식)가 더 맞으면 보고서에 적습니다.
  - 8절에 없는 `id`는 자유롭게 더합니다. 다만 **책 전체에서 겹치지 않게** 장의 주제를 넣어 짓습니다. **앞 책에 이미 있는 이름과 같은 이름은 짓지 않습니다.** 겹치기 쉬운 이름이 학부 21·22장, 대학원 수리 5~8장, 전자기학 11~13장에 많습니다(`def-metric-tensor`, `eq-geodesic-equation`, `def-riemann-tensor`, `eq-riemann-components`, `def-killing-vector`, `def-vielbein`, `def-spin-connection`, `thm-lichnerowicz`, `def-proper-time`, `def-four-velocity`, `eq-covariant-divergence`, `eq-maxwell-stress-energy` 등). 8절의 계획 `id`는 기획 때 앞 책 네 권의 `id` 전체와 견주어 겹치지 않게 지었습니다(9절).
- 식의 참조는 번호 `(3.5)`만 채워지므로 **앞에 "식"을 씁니다.**
- 상자와 문제의 참조는 종류 이름까지 채워지므로(`정리 3.1`, `손 계산 3.2`, `공준 2`) **앞에 종류 이름을 쓰지 않습니다.**
- 참조 뒤의 조사는 채워질 번호의 끝소리에 맞춥니다(`(3.5)를`, `(3.11)을`). 장을 다 쓴 뒤 다시 확인합니다.
- `.formula` 하나에는 `\[ … \]` 블록 하나만 넣습니다. 여러 줄 식은 `aligned`로 한 블록에 넣습니다.
- 손 계산·코드·예제·정리 번호는 손으로 쓰지 않고 `a.ref`로 겁니다. 예외는 그림 번호와 코드 주석 안의 번호입니다.

### 4-5. 그림

- 그림 속 SVG는 테마 클래스(`t`, `t-dim`, `s-line`, `s-acc`, `s-acc2`, `f-surface`, `f-acc-soft` 등)를 써서 다크 모드에서도 보이게 합니다. **SVG `id`**는 `f{장}{그림}-이름` 꼴입니다(예: `f0103-arrow`).
- 크기: 그래프 한 장은 `viewBox` 너비 약 480, 두 장 나란히는 `div.fig-row` 안에 380×(215~290) 두 개, 작은 그림은 `div.fig-narrow` 안에 약 420×310입니다. 그림 하나만 놓을 때는 svg에 `style`로 최대 폭(640px 안팎)과 가운데 맞춤을 줍니다.
- **곡선은 실제 식으로 계산해 그립니다.** 측지선, 유효 퍼텐셜, 빛원뿔, 크러스컬 그림의 \(r\)·\(t\) 등고선, 눈금 인자 \(a(t)\), 처프 파형을 눈대중으로 그리지 않습니다. 좌표는 스크립트로 계산해 0.1px 단위로 넣고, 곡선은 `<clipPath>`로 자릅니다.
- **시공간 도표의 약속**: 시간 축이 위쪽, 빛은 45°입니다. 세계선은 `s-acc` 실선, 빛원뿔은 회색 점선, 동시선(등고선 묶음)은 `s-acc2` 가는 선입니다. 이 약속은 전자기학 11장과 같습니다.
- **쌍대 벡터는 등간격 평행선의 묶음**으로 그립니다(대학원 수리 6장 그림 6-3의 약속). 선의 간격이 좁을수록 성분이 큽니다. 묶음의 방향(값이 커지는 쪽)은 작은 화살촉 하나로 표시합니다.
- 굽은 면을 평면에 그린 그림(묻기 그림, 깔때기 그림)에는 "이 그림은 시간이 고정된 공간 단면의 모양이고, 입자가 이 면 위를 구르는 것이 아니다"를 캡션에 적습니다.
- SVG 글자의 위·아래 첨자는 `tspan`으로 쓰고, 유니코드 첨자 글자(₁₂₃)와 기본 다국어 평면 밖의 수학 글자는 쓰지 않습니다. 프라임(′)은 `font-family:var(--font)`인 `tspan`으로 씁니다.
- SVG 글자는 실제 글꼴에서 더 넓어지므로 오른쪽 여백을 10px 이상 둡니다. **SVG 안의 선과 글자는 viewBox 밖으로 나가지 않게 합니다.**
- 캡션에서 색 이름을 쓰지 않고 그림 안 글자 표시로 가리킵니다. `aria-label`의 수치는 그림 속 글자, 캡션과 맞춥니다.
- **식의 너비**: 휴대폰(375px)에서 상자 안은 약 256px, 상자 속 접은 증명·풀이 안은 약 225px입니다. 식 두 개를 `\qquad`나 `\quad`로 한 줄에 잇지 않습니다. 긴 등식은 `aligned`로 줄을 나눕니다. **지수가 많은 식(리만 텐서의 성분 식, 2차 작용, ADM 라그랑지안)과 4×4 행렬은 상자 안에서 넘치기 쉽습니다.** 항마다 줄을 나누거나 상자 밖 본문에 둡니다.
- 표는 `div.table-wrap > table`로 감쌉니다.
- 이 책에 자주 나오는 그림: 화살표와 등고선 묶음, 비스듬한 축의 평행사변형, 빛원뿔과 세계선, 린들러 쐐기, 자유 낙하하는 상자, 평행 이동한 벡터의 어긋남, 측지선 편차, 유효 퍼텐셜, 빛의 궤도, 크러스컬 그림, 눈금 인자의 곡선, 중력파가 지나갈 때 시험 입자 고리의 변형, 시공간을 자른 엽층과 경과 함수·이동 벡터.

## 5. 표기와 용어

부호와 기호는 DECISIONS.md 7-4절과 앞 책들이 정한 것을 그대로 잇습니다. **이 절의 식과 어긋나는 결과를 얻으면 본문을 맞추지 말고 보고서에 적습니다.** 다른 교재와 다른 점은 그 기호를 처음 쓰는 장에서 `callout warn`으로 밝힙니다.

### 5-1. 부호 관례 한눈에

"점검 값"은 부호가 맞는지 바로 알 수 있는 가장 작은 계산입니다. 기획 때 모두 계산했습니다(9절). "같은 글, 다른 글"에는 **기획 때 원문을 열어 확인한 것만** 적었습니다.

| 항목 | 이 책의 약속 | 점검 값 | 같은 글, 다른 글 |
|---|---|---|---|
| 계량의 부호 | \((-,+,+,+)\). \(\eta_{\mu\nu} = \operatorname{diag}(-1,1,1,1)\) | \(p_\mu p^\mu = -m^2\), \(U_\mu U^\mu = -1\), \(p_0 = -E\) | 같음: 학부 22장, 전자기학 11~16장, 캐럴의 강의록. \((+,-,-,-)\)로 쓴 식은 전자기학 16장의 `thm-signature-flip`으로 옮김 |
| 공변 미분 | \(\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^\nu_{\mu\lambda}V^\lambda\), \(\nabla_\mu\omega_\nu = \partial_\mu\omega_\nu - \Gamma^\lambda_{\mu\nu}\omega_\lambda\). 아래 첫 지수가 미분 방향 | 극좌표에서 \(\Gamma^r_{\phi\phi} = -r\), \(\Gamma^\phi_{r\phi} = 1/r\) | 같음: 대학원 수리 8장 `eq-covariant-derivative-components` |
| 리만 텐서 | \(R^\rho{}_{\sigma\mu\nu} = \partial_\mu\Gamma^\rho_{\nu\sigma} - \partial_\nu\Gamma^\rho_{\mu\sigma} + \Gamma^\rho_{\mu\lambda}\Gamma^\lambda_{\nu\sigma} - \Gamma^\rho_{\nu\lambda}\Gamma^\lambda_{\mu\sigma}\). \([\nabla_\mu, \nabla_\nu]V^\rho = R^\rho{}_{\sigma\mu\nu}V^\sigma\) | 반지름 \(r_0\)의 \(S^2\): \(R^\theta{}_{\phi\theta\phi} = \sin^2\theta\), \(R = +2/r_0^2\) | 같음: 대학원 수리 8장 `eq-riemann-components`(파일에서 확인), 캐럴의 강의록(원문에서 확인). 다름: 바실레비치의 열핵 개설은 리만 텐서의 부호가 반대이고 리치와 \(R\)은 같다고 대학원 수리의 가이드가 적음 |
| 리치 텐서, 스칼라 | \(R_{\mu\nu} = R^\lambda{}_{\mu\lambda\nu}\), \(R = g^{\mu\nu}R_{\mu\nu}\) | \(S^n\): \(R_{\mu\nu} = \dfrac{n-1}{r_0^2}g_{\mu\nu}\), \(R = \dfrac{n(n-1)}{r_0^2}\). \(S^4\): \(R = 12/r_0^2\) | 같음: 대학원 수리 8장 |
| 아인슈타인 방정식 | \(G_{\mu\nu} + \Lambda g_{\mu\nu} = 8\pi G\,T_{\mu\nu}\), \(G_{\mu\nu} = R_{\mu\nu} - \tfrac12Rg_{\mu\nu}\) | \(ds^2 = -(1+2\Phi)dt^2 + (1-2\Phi)d\mathbf x^2\)에서 1차까지 \(R_{00} = \nabla^2\Phi\), \(G_{00} = 2\nabla^2\Phi\). \(T_{00} = \rho\)이면 \(\nabla^2\Phi = 4\pi G\rho\) | 같음: 캐럴의 강의록(원문에서 \(\Lambda\) 없는 꼴을 확인) |
| 작용 | \(S = \dfrac{1}{16\pi G}\displaystyle\int d^4x\,\sqrt{-g}\,(R - 2\Lambda) + S_{\mathrm m}\). 스칼라 장은 \(S_{\mathrm m} = \displaystyle\int d^4x\sqrt{-g}\,\big[-\tfrac12g^{\mu\nu}\partial_\mu\varphi\,\partial_\nu\varphi - V(\varphi)\big]\) | 미니슈퍼스페이스: \(\sqrt{-g}\,R = -6a\dot a^2/N + \dfrac{d}{dt}\big(6a^2\dot a/N\big)\) (\(k = 0\), 단위 좌표 부피) | 전자기학 13장의 맥스웰 작용과 같은 부호(운동 항이 \(+\tfrac12\dot\varphi^2\)) |
| 에너지-운동량 텐서 | \(T_{\mu\nu} = -\dfrac{2}{\sqrt{-g}}\dfrac{\delta S_{\mathrm m}}{\delta g^{\mu\nu}}\), 곧 \(T^{\mu\nu} = +\dfrac{2}{\sqrt{-g}}\dfrac{\delta S_{\mathrm m}}{\delta g_{\mu\nu}}\) | 위 스칼라 장에서 \(T_{00} = \tfrac12\dot\varphi^2 + \tfrac12(\nabla\varphi)^2 + V\)(평평한 시공간). 완전 유체 \(T^{\mu\nu} = (\rho + p)U^\mu U^\nu + pg^{\mu\nu}\) | 같음: 전자기학 13장 `eq-maxwell-stress-energy`(그 장이 이 정의와 같다고 예고) |
| 레비치비타 텐서 | \(\varepsilon_{\mu\nu\rho\sigma} = \sqrt{\lvert g\rvert}\,[\mu\nu\rho\sigma]\), \([0123] = +1\). 평평한 시공간에서 \(\varepsilon_{0123} = +1\), \(\varepsilon^{0123} = -1\) | | 같음: 대학원 수리 7장 `eq-volume-form` `eq-epsilon-upper` |
| 좌표 변환과 게이지 변환 | 무한소 미분동형 아래 \(\delta_\xi g_{\mu\nu} = (\mathcal L_\xi g)_{\mu\nu} = \nabla_\mu\xi_\nu + \nabla_\nu\xi_\mu\) | 평평한 배경: \(\delta h_{\mu\nu} = \partial_\mu\xi_\nu + \partial_\nu\xi_\mu\) | 같음: 대학원 수리 6장 `eq-delta-g-lie`(\(x' = x - \varepsilon\xi\)이면 \(\delta g = +\varepsilon\mathcal L_\xi g\)) |
| 외재 곡률 | \(K_{\mu\nu} = \gamma_\mu{}^\alpha\gamma_\nu{}^\beta\nabla_\alpha n_\beta = \tfrac12(\mathcal L_n\gamma)_{\mu\nu}\), \(K = \nabla_\mu n^\mu\). 공간꼴 면의 \(n^\mu\)는 **미래를 향함**: \(n_\mu = -N\partial_\mu t\). \(K_{ij} = \dfrac{1}{2N}\big(\partial_t\gamma_{ij} - D_iN_j - D_jN_i\big)\) | 팽창하는 FLRW: \(K_{ij} = (\dot a/(aN))\gamma_{ij}\), \(K = +3\dot a/(aN)\). 평평한 공간 속 반지름 \(r_0\)의 구면(바깥 법선): \(K = +2/r_0\) | **다름: 구르굴롱의 3+1 강의록은 \(\mathbf K(\mathbf u, \mathbf v) = -\mathbf u\cdot\nabla_{\mathbf v}\mathbf n\)으로 부호가 반대**(원문에서 확인). 그 글의 식을 옮길 때 \(K_{ij} \to -K_{ij}\). 월드, 캐럴, MTW, ADM 원전의 부호는 확인 필요 |
| 3+1 분해한 곡률 | \({}^{(4)}R = {}^{(3)}R + K_{ij}K^{ij} - K^2 + 2\nabla_\mu\big(n^\mu\nabla_\nu n^\nu - n^\nu\nabla_\nu n^\mu\big)\) | 기획 때 일반 계량의 한 점에서 수치로 확인(양변의 차 \(3\times10^{-16}\)) | \(K_{ij}\)의 부호에 기대지 않음(2차) |
| 경계 항 | \(S_{\mathrm{GHY}} = \dfrac{1}{8\pi G}\displaystyle\oint d^3y\,(n\cdot n)\sqrt{\lvert\gamma\rvert}\,K\). \(n^\mu\)는 **바깥을 향하는** 단위 법선, \(n\cdot n = +1\)(시간꼴 경계), \(-1\)(공간꼴 경계) | 위 미니슈퍼스페이스의 전미분 항을 정확히 지움(손으로 확인) | 확인 필요: 월드, 푸아송의 꼴과 같은지 |
| 사다리꼴 | \(g_{\mu\nu} = \eta_{ab}\,e^a{}_\mu e^b{}_\nu\). 역은 \(E_a{}^\mu\). 평평한 지수 \(a, b, \dots\)는 \(\eta_{ab}\)로 올리고 내림 | | 같음: 대학원 수리 8장 `def-vielbein`(그 장의 예제는 \(\delta_{ab}\), 이 책은 \(\eta_{ab}\)) |
| 스핀 접속과 구조 방정식 | \(\nabla_\mu V^a = \partial_\mu V^a + \omega_\mu{}^a{}_bV^b\). \(T^a = \mathrm de^a + \omega^a{}_b\wedge e^b = 0\), \(R^a{}_b = \mathrm d\omega^a{}_b + \omega^a{}_c\wedge\omega^c{}_b\), \(R^a{}_b = \tfrac12R^a{}_{b\mu\nu}\,\mathrm dx^\mu\wedge\mathrm dx^\nu\) | 평평한 FLRW, \(e^0 = \mathrm dt\), \(e^i = a\,\mathrm dx^i\): \(\omega^i{}_0 = \dot a\,\mathrm dx^i = \omega^0{}_i\) | 같음: 대학원 수리 8장 `eq-cartan-structure-equations` |
| 감마 행렬 | \(\{\gamma^a, \gamma^b\} = -2\eta^{ab}\) | \((\gamma^0)^2 = +1\), \((\gamma^i)^2 = -1\) | 같음: 대학원 수리 5장 `eq-clifford-relation` |
| 스피너의 공변 미분(로런츠) | \(\nabla_\mu\psi = \partial_\mu\psi - \tfrac14\omega_{\mu ab}\gamma^a\gamma^b\psi\). \((\gamma^\mu\nabla_\mu)^2 = -\nabla^2 + \tfrac14R\) | \([\,-\tfrac14\omega_{cd}\gamma^c\gamma^d,\ \gamma^a] + \omega^a{}_b\gamma^b = 0\)(부호가 \(+\tfrac14\)이면 성립하지 않음. 기획 때 행렬로 확인) | 같음: 대학원 수리 8장 `eq-spinor-derivative-lorentzian` |
| 디랙 작용(로런츠) | \(S = \displaystyle\int d^4x\,e\,\bar\psi\,(i\gamma^\mu\nabla_\mu - m)\psi\), \(e = \det e^a{}_\mu\), \(\gamma^\mu = E_a{}^\mu\gamma^a\). 방정식은 \((-i\gamma^\mu\nabla_\mu + m)\psi = 0\) | 평평한 극한이 대학원 수리 5장 `eq-dirac-equation` | |
| 유클리드 회전 | \(t = -it_{\mathrm E}\), \(iS = -S_{\mathrm E}\). \(S_{\mathrm E} = -\dfrac{1}{16\pi G}\displaystyle\int d^4x\sqrt g\,(R - 2\Lambda) = Z\displaystyle\int d^4x\sqrt g\,(2\Lambda - R)\), \(Z = \dfrac{1}{16\pi G}\). 스칼라 장은 \(S_{\mathrm E} = \displaystyle\int d^4x\sqrt g\,\big[\tfrac12(\partial\varphi)^2 + V\big]\) | \(\Lambda > 0\)의 해 \(S^4\)(\(r_0^2 = 3/\Lambda\)): \(S_{\mathrm E} = -\dfrac{3\pi}{G\Lambda} < 0\) | 같음: CPR(arXiv:0805.2909)의 \(\Gamma_k = \int\sqrt g\,(2\Lambda Z - ZR)\), \(G = 1/(16\pi Z)\)(원문에서 확인) |
| 유클리드 스피너 | \(\{\gamma_{\mathrm E}^a, \gamma_{\mathrm E}^b\} = 2\delta^{ab}\), \(\nabla_\mu\psi = \partial_\mu\psi + \tfrac14\omega_{\mu ab}\gamma_{\mathrm E}^a\gamma_{\mathrm E}^b\psi\), \((\gamma_{\mathrm E}^\mu\nabla_\mu)^2 = \nabla^2 - \tfrac14R\) | \(S^4\): 고윳값 \(\pm i(n+2)/r_0\) | 같음: 대학원 수리 5장 `eq-euclidean-gamma`, 8장 `eq-spinor-covariant-derivative` `eq-lichnerowicz` |
| 요크 분해 | \(h_{\mu\nu} = h^{\mathrm T}_{\mu\nu} + \bar\nabla_\mu\xi_\nu + \bar\nabla_\nu\xi_\mu + \bar\nabla_\mu\bar\nabla_\nu\sigma - \dfrac1d\bar g_{\mu\nu}\bar\nabla^2\sigma + \dfrac1d\bar g_{\mu\nu}h\). \(\bar\nabla^\mu h^{\mathrm T}_{\mu\nu} = 0\), \(\bar g^{\mu\nu}h^{\mathrm T}_{\mu\nu} = 0\), \(\bar\nabla^\mu\xi_\mu = 0\), \(h = \bar g^{\mu\nu}h_{\mu\nu}\) | 5-7절의 노름 식 | 같음: CPR(원문에서 확인). **벡터 부분에 \(\tfrac12\)이 없고 \(\sigma\) 부분의 계수가 1** |
| 푸리에 약속 | 평면파는 \(e^{ik_\mu x^\mu} = e^{i(\mathbf k\cdot\mathbf x - \omega t)}\), \(k^\mu = (\omega, \mathbf k)\). \(2\pi\)는 운동량 쪽 측도에 | | 같음: DECISIONS.md 7-4절, 전자기학(\(e^{-i\omega t}\)) |

- **이 표의 부호를 쓰는 식을 처음 적는 장은 점검 값을 예제나 손 계산으로 실제로 보입니다.** 2, 4, 5, 6, 7, 8, 14, 15장이 해당합니다.
- 다른 교재의 부호를 본문에 적으려면 그 글을 직접 열어 확인합니다. 확인하지 못했으면 "교재마다 부호가 다르다. 옮기기 전에 \(S^2\)의 \(R\)로 점검한다"처럼 **방법만** 적습니다.

### 5-2. 단위와 상수

- **\(c = 1\)로 둡니다**(1장부터). 시간과 길이가 같은 단위입니다. 전자기학 11~15장은 \(c\)를 적었고 16장에서 자연 단위로 넘어왔습니다. 이 책은 그 뒤를 잇습니다.
- **\(G\)는 끝까지 적습니다.** \(G = 1\)로 두지 않습니다. 뒤 책에서 \(G\)가 눈금에 따라 흐르는 결합 상수이기 때문입니다. 질량 \(M\)의 길이는 \(GM\)입니다(SI로는 \(GM/c^2\)).
- **\(\hbar = 1\)은 \(\hbar\)가 나오는 곳(6장 8절, 8장, 10장 5절)에서만** 쓰고, 그 자리에서 밝힙니다. 볼츠만 상수는 \(k_{\mathrm B} = 1\)로 두고 10장에서 한 번 밝힙니다.
- 숫자 예제는 **\(c\)를 되살린 식**을 한 번 적고 SI 값을 넣습니다(\(GM \to GM/c^2\), \(t \to ct\), \(\rho \to \rho/c^2\)(에너지 밀도를 질량 밀도로), \(\Lambda\)는 길이\(^{-2}\)).
- 질량 차원(\(\hbar = c = 1\)): \([g_{\mu\nu}] = 0\), \([x] = -1\), \([R] = 2\), \([\Lambda] = 2\), \([G] = 2 - d\), \([Z] = d - 2\), \([h_{\mu\nu}] = 0\)(이 책은 \(h\)를 \(\sqrt{32\pi G}\)로 다시 재지 않음).
- 유클리드 시간은 \(t_{\mathrm E}\)입니다. **\(\tau\)는 고유 시간**입니다. 앞 책들(양자역학 4·18장 등)은 유클리드 시간을 \(\tau\)로 썼으므로 7장 8절에서 한 번 밝힙니다.

| 상수 | 값 (기획 때 계산에 넣은 값) | 비고 |
|---|---|---|
| \(c\) | 299 792 458 m/s | 정의값 |
| \(\hbar\) | \(1.054\,571\,817\times10^{-34}\) J s | \(h\)의 정의값에서 |
| \(k_{\mathrm B}\) | \(1.380\,649\times10^{-23}\) J/K | 정의값 |
| \(G\) | \(6.674\,30\times10^{-11}\) m³ kg⁻¹ s⁻² | CODATA 값으로 기억한 것. 확인 필요 |
| \(GM_\odot\) | \(1.327\,124\,4\times10^{20}\) m³/s² | IAU 명목값으로 기억한 것. 확인 필요 |
| \(R_\odot\) | \(6.957\times10^8\) m | IAU 명목값으로 기억한 것. 확인 필요 |
| \(GM_\oplus\), \(R_\oplus\) | \(3.986\,004\,418\times10^{14}\) m³/s², \(6.371\times10^6\) m(평균 반지름) | 확인 필요 |
| 천문단위, 파섹, 율리우스년 | \(1.495\,978\,707\times10^{11}\) m, \(3.085\,677\,581\times10^{16}\) m, \(3.155\,76\times10^7\) s | 정의값 |
| 표준 중력 \(g_{\mathrm n}\) | 9.806 65 m/s² | 정의값. \(g\)는 \(\det g_{\mu\nu}\)이므로 \(g_{\mathrm n}\)으로 적음 |

위 값에서 계산한 것(8절의 여러 장이 함께 씀): \(GM_\odot/c^2 = 1476.63\) m, \(GM_\odot/c^3 = 4.9255\) μs, 태양의 \(2GM/c^2 = 2.9533\) km, 지구의 \(2GM/c^2 = 8.870\) mm, \(M_\odot = 1.98841\times10^{30}\) kg. 플랑크 길이 \(\sqrt{\hbar G/c^3} = 1.616255\times10^{-35}\) m, 플랑크 시간 \(5.391246\times10^{-44}\) s, 플랑크 질량 \(\sqrt{\hbar c/G} = 2.176434\times10^{-8}\) kg \(= 1.220890\times10^{19}\) GeV, 환산 플랑크 질량 \((8\pi G)^{-1/2} = 2.4353\times10^{18}\) GeV. \(c^2/g_{\mathrm n} = 9.1648\times10^{15}\) m \(= 0.9687\) 광년.

### 5-3. 평평한 시공간 (1·2장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(\mu, \nu, \rho, \sigma, \lambda, \dots\) | 시공간 지수 0~3 (\(d\)차원이면 0~\(d-1\)) | |
| \(i, j, k, \dots\) | 공간 지수 1~3. 1장의 2차원 예에서는 1~2 | |
| \(a, b, c, \dots\) | 사다리꼴의 평평한 지수(8장부터) | 1장의 기저 벡터는 \(\mathbf e_i\)로 씀 |
| \(x^\mu = (t, \mathbf x)\) | 좌표 | \(c = 1\) |
| \(\mathbf e_i\), \(\boldsymbol\theta^i\) | 기저 벡터와 쌍대 기저. \(\boldsymbol\theta^i(\mathbf e_j) = \delta^i{}_j\) | 학부 22장은 쌍대 기저를 \(\mathbf e^i\)로 썼음. 좌표 기저이면 \(\partial_\mu\), \(\mathrm dx^\mu\)(대학원 수리 6장) |
| \(V^\mu\), \(\omega_\mu\) | 벡터의 성분, 쌍대 벡터의 성분. \(\omega(V) = \omega_\mu V^\mu\) | 대학원 수리 6장과 같은 글자 |
| \(\Lambda^\mu{}_\nu\) | 로런츠 변환(수동). \(x'^\mu = \Lambda^\mu{}_\nu x^\nu\), \(V'^\mu = \Lambda^\mu{}_\nu V^\nu\), \(\omega'_\mu = (\Lambda^{-1})^\nu{}_\mu\omega_\nu\) | **지수 없이 쓴 \(\Lambda\)는 우주 상수** |
| \(\beta\), \(\gamma\), \(\zeta\) | 속도, 로런츠 인자, 빠르기(\(\beta = \tanh\zeta\)) | \(\gamma\)는 1~3·13장에서만 로런츠 인자 |
| \(\tau\) | 고유 시간. \(d\tau^2 = -ds^2\) | |
| \(U^\mu = dx^\mu/d\tau\), \(a^\mu\), \(p^\mu = mU^\mu\) | 4-속도, 4-가속도, 4-운동량 | \(p^\mu = (E, \mathbf p)\), \(p_\mu = (-E, \mathbf p)\) |
| \(k^\mu = (\omega, \mathbf k)\) | 파동 4-벡터. 위상은 \(k_\mu x^\mu\) | 관측자 \(U\)가 재는 진동수는 \(-k_\mu U^\mu\) |
| \(P_{\mu\nu} = g_{\mu\nu} + U_\mu U_\nu\) | 관측자 \(U\)에 수직인 공간으로의 사영 | 15장의 \(\gamma_{\mu\nu} = g_{\mu\nu} + n_\mu n_\nu\)와 같은 꼴 |
| \(T^{\mu\nu}\), \(\rho\), \(p\) | 에너지-운동량 텐서, 정지 틀의 에너지 밀도와 압력 | \(p\)는 압력, \(p^\mu\)는 운동량(지수로 구별). \(T = T^\mu{}_\mu\) |

- **1장의 약속**: 화살표(벡터)는 굵은 글자 없이 \(V\), 성분은 \(V^i\). 쌍대 벡터는 \(\omega\), 성분은 \(\omega_i\). 1장에서 \(\omega\)는 쌍대 벡터이므로 **빛의 진동수는 에너지 \(E = -p_\mu U^\mu\)로 적습니다**(\(\hbar = 1\)이면 진동수와 같다는 것을 한 번 적음).
- 지수를 올리고 내린 성분에 같은 글자를 씁니다(\(V_\mu = g_{\mu\nu}V^\nu\)). 지수의 **좌우 자리도 지킵니다**(\(\Lambda^\mu{}_\nu\), \(R^\rho{}_{\sigma\mu\nu}\), \(T^\mu{}_\nu\)). KaTeX에서는 `{}`로 자리를 비웁니다.
- 대칭화와 반대칭화는 \(T_{(\mu\nu)} = \tfrac12(T_{\mu\nu} + T_{\nu\mu})\), \(T_{[\mu\nu]} = \tfrac12(T_{\mu\nu} - T_{\nu\mu})\)입니다(대학원 수리 6장 `eq-symmetrization`).

### 5-4. 굽은 시공간의 기하 (3~5장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(g_{\mu\nu}\), \(g^{\mu\nu}\), \(g = \det g_{\mu\nu}\) | 계량, 역계량, 행렬식 | 부피 요소 \(\sqrt{-g}\,d^4x\). 유클리드 부호에서는 \(\sqrt g\) |
| \(ds^2\) | 선 요소. 이탤릭 \(d\) | 미분 형식의 외미분과 기저 1-형식은 곧은 \(\mathrm d\)(대학원 수리 7장) |
| \(\Phi\) | 뉴턴 퍼텐셜. 점질량이면 \(\Phi = -GM/r\) | 스칼라 장은 \(\varphi\), 방위각은 \(\phi\) |
| \(\Gamma^\lambda_{\mu\nu}\) | 크리스토펠 기호(레비치비타 접속의 계수) | **항상 지수와 함께** |
| \(\nabla_\mu\), \(\nabla^2 = g^{\mu\nu}\nabla_\mu\nabla_\nu\) | 공변 미분, 그 제곱 | \(\Box\)는 쓰지 않음. 평평한 시공간에서는 \(\partial^2 = \eta^{\mu\nu}\partial_\mu\partial_\nu\) |
| \(D/d\tau = U^\mu\nabla_\mu\) | 세계선을 따른 공변 미분 | 15장의 \(D_i\)(공간 계량의 공변 미분)와 다름 |
| \(R^\rho{}_{\sigma\mu\nu}\), \(R_{\mu\nu}\), \(R\), \(G_{\mu\nu}\), \(C_{\rho\sigma\mu\nu}\) | 리만, 리치, 스칼라 곡률, 아인슈타인, 바일 | **글자 \(R\)은 스칼라 곡률**. 구면의 반지름은 \(r_0\), 별의 반지름은 \(R_\star\), \(R_\odot\), \(R_\oplus\) |
| \(\xi^\mu\) | 킬링 벡터(4·5·9·10장), 게이지 변환의 매개변수(7·12장) | 14장에서는 요크 분해의 벡터이고 게이지 매개변수는 \(\epsilon^\mu\)(5-7절) |
| \(S^\mu\) | 측지선 편차 벡터(이웃한 측지선을 잇는 벡터) | |
| \(E_4\) | 가우스-보네 밀도 \(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} - 4R_{\mu\nu}R^{\mu\nu} + R^2\) | 4차원에서 \(\displaystyle\int d^4x\sqrt g\,E_4 = 32\pi^2\chi\) |
| \(C^2\) | \(C_{\mu\nu\rho\sigma}C^{\mu\nu\rho\sigma}\). 4차원에서 \(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} - 2R_{\mu\nu}R^{\mu\nu} + \tfrac13R^2\) | |
| \(d\), \(n\) | 시공간(또는 유클리드 다양체)의 차원은 \(d\). 구면 \(S^n\)의 \(n\)은 대학원 수리 8장의 글자 | 14장은 \(d\)로 통일 |

- 좌표 이름: 구면 좌표는 \((t, r, \theta, \phi)\), 선 요소의 각 부분은 \(d\Omega^2 = d\theta^2 + \sin^2\theta\,d\phi^2\)입니다. **방위각은 \(\phi\)**(대학원 수리 6~8장과 같음)이고 **스칼라 장은 \(\varphi\)**입니다. 대학원 수리 18장과 뒤 책은 스칼라 장을 \(\phi\)로 쓰므로, 스칼라 장을 처음 쓰는 4장과 7장에서 한 번 밝힙니다.
- 최대 대칭 공간의 식은 대학원 수리 8장 `eq-maximally-symmetric`을 씁니다: \(R_{\rho\sigma\mu\nu} = \dfrac{R}{d(d-1)}(g_{\rho\mu}g_{\sigma\nu} - g_{\rho\nu}g_{\sigma\mu})\), \(R_{\mu\nu} = \dfrac Rd g_{\mu\nu}\).

### 5-5. 장 방정식, 작용, 사다리꼴, 3+1 (6~8·15장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(G\) | 뉴턴 상수 | **\(\kappa\)를 중력 결합으로 쓰지 않음.** 항상 \(8\pi G\), \(16\pi G\)로 적음 |
| \(Z = 1/(16\pi G)\) | 작용 앞의 계수 | 7장 8절과 14장에서만 |
| \(\Lambda\) | 우주 상수 | 진공 에너지 밀도 \(\rho_\Lambda = \Lambda/(8\pi G)\). 자름 눈금은 이 책에 나오지 않음(콜아웃에서 필요하면 \(\Lambda_{\mathrm{UV}}\)) |
| \(S\), \(S_{\mathrm{EH}}\), \(S_{\mathrm m}\), \(S_{\mathrm E}\) | 작용 | \(\mathcal L\)은 라그랑지안 밀도(\(\sqrt{-g}\)를 포함하지 않은 스칼라). 리 미분 \(\mathcal L_\xi\)는 아래 첨자로 구별 |
| \(f(R)\), \(f'\), \(f''\) | \(R\)의 함수와 그 미분 | 프라임은 \(R\)로 미분. 좌표의 프라임과 섞지 않음 |
| \(e^a{}_\mu\), \(E_a{}^\mu\), \(e\) | 사다리꼴, 그 역, 행렬식 | \(e^a = e^a{}_\mu\,\mathrm dx^\mu\)는 1-형식 |
| \(\omega_\mu{}^a{}_b\), \(\omega^a{}_b\) | 스핀 접속과 그 1-형식 | **항상 지수와 함께.** 지수 없는 \(\omega\)는 각진동수(1장에서는 쌍대 벡터) |
| \(\gamma^a\), \(\gamma^\mu = E_a{}^\mu\gamma^a\) | 감마 행렬 | 항상 위 지수 하나 |
| \(\psi\), \(\bar\psi\) | 디랙 스피너와 그 수반(대학원 수리 5장 `eq-dirac-adjoint`) | |
| \(N\), \(N^i\) | 경과 함수, 이동 벡터 | \(ds^2 = -N^2dt^2 + \gamma_{ij}(dx^i + N^idt)(dx^j + N^jdt)\) |
| \(\gamma_{ij}\), \(\gamma = \det\gamma_{ij}\), \(D_i\), \({}^{(3)}R\) | 공간 계량, 행렬식, 그 공변 미분과 곡률 | **유도 계량을 \(h_{ij}\)로 쓰지 않음**(\(h\)는 섭동). 항상 아래 지수 둘 |
| \(n^\mu\) | 초곡면의 단위 법선. \(n_\mu = (-N, 0, 0, 0)\), \(n^\mu = (1/N, -N^i/N)\) | |
| \(K_{ij}\), \(K\) | 외재 곡률과 그 대각합(5-1절) | FLRW의 곡률 상수 \(k\)(소문자)와 구별 |
| \(\pi^{ij}\) | \(\gamma_{ij}\)의 정준 운동량. \(\pi^{ij} = \dfrac{\sqrt\gamma}{16\pi G}(K^{ij} - K\gamma^{ij})\) | 원주율과는 지수로 구별 |
| \(\mathcal H\), \(\mathcal H_i\) | 해밀턴 구속, 운동량 구속(밀도) | 허블 변수는 \(H\) |

- 15장의 식(4차원, 기획 때 대수와 미니슈퍼스페이스로 확인): \(L = \dfrac{1}{16\pi G}\displaystyle\int d^3x\,N\sqrt\gamma\,\big({}^{(3)}R + K_{ij}K^{ij} - K^2 - 2\Lambda\big)\), \(\mathcal H = \dfrac{16\pi G}{\sqrt\gamma}\big(\pi_{ij}\pi^{ij} - \tfrac12\pi^2\big) - \dfrac{\sqrt\gamma}{16\pi G}\big({}^{(3)}R - 2\Lambda\big)\), \(\mathcal H^i = -2D_j\pi^{ij}\), \(H = \displaystyle\int d^3x\,(N\mathcal H + N_i\mathcal H^i)\) + 경계 항.
- \(f(R)\)의 장 방정식(기획 때 FLRW에서 확인): \(S = \displaystyle\int d^4x\sqrt{-g}\,f(R)\)이면 \(\delta S = \displaystyle\int\sqrt{-g}\,E_{\mu\nu}\,\delta g^{\mu\nu}\), \(E_{\mu\nu} = f'R_{\mu\nu} - \tfrac12fg_{\mu\nu} + (g_{\mu\nu}\nabla^2 - \nabla_\mu\nabla_\nu)f'\).

### 5-6. 해와 검증 (9~11장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(M\) | 질량. 슈바르츠실트 반지름은 \(r_{\mathrm s} = 2GM\) | |
| \(\tilde E\), \(\tilde L\) | 단위 질량당 에너지와 각운동량(측지선의 보존량) | \(\ell\)은 구면 조화의 차수(14장) |
| \(b\) | 충돌 매개변수 | |
| \(r_*\) | 거북 좌표 \(r_* = r + 2GM\ln\lvert r/(2GM) - 1\rvert\) | 별의 반지름 \(R_\star\)와 구별 |
| \(v\), \(u\); \(T\), \(X\) | 에딩턴-핀켈슈타인의 빛꼴 좌표; 크러스컬 좌표 | 10장 안에서만 \(T\), \(X\)가 좌표. 온도는 \(T_{\mathrm H}\) |
| \(\kappa\) | **표면 중력**(10장). 슈바르츠실트는 \(\kappa = 1/(4GM)\) | 이 책에서 \(\kappa\)의 유일한 뜻 |
| \(T_{\mathrm H}\), \(S_{\mathrm{BH}}\) | 호킹 온도 \(\kappa/(2\pi)\), 베켄슈타인-호킹 엔트로피 \(A/(4G)\) | \(\hbar = k_{\mathrm B} = 1\) |
| \(a(t)\), \(H = \dot a/a\), \(k\) | 눈금 인자, 허블 변수, 공간 곡률 상수(\(+1, 0, -1\)) | \(H_0\)는 km/s/Mpc로 적고 작은 \(h\)는 쓰지 않음 |
| \(\Omega_m\), \(\Omega_\Lambda\), \(\rho_c = 3H_0^2/(8\pi G)\) | 밀도 변수, 임계 밀도 | \(d\Omega^2\)(구면의 선 요소)와 구별 |
| \(z\) | 적색편이. \(1 + z = a_0/a\) | |
| \(w\) | 상태 방정식 \(p = w\rho\) | |
| \(\gamma_{\mathrm{PPN}}\) | 빛의 휨과 샤피로 지연에 드는 매개변수(일반상대론에서 1) | 9장에서 진술만 |

### 5-7. 섭동과 요크 분해 (12~14장)

| 기호 | 뜻 | 비고 |
|---|---|---|
| \(h_{\mu\nu}\), \(h\) | 계량의 섭동과 그 대각합. 12·13장 \(g = \eta + h\), 14장 \(g = \bar g + h\) | \(h\)를 \(\sqrt{32\pi G}\)로 나누지 않음. 플랑크 상수는 \(\hbar\)만 씀 |
| \(\bar h_{\mu\nu} = h_{\mu\nu} - \tfrac12\eta_{\mu\nu}h\) | 대각합을 뒤집은 섭동(**12·13장에서만**) | **14장에서 윗줄은 배경의 양**(\(\bar g\), \(\bar\nabla\), \(\bar R\))이고 \(\bar h\)는 쓰지 않음 |
| \(h_+\), \(h_\times\) | 중력파의 두 편광 진폭 | |
| \(I_{ij}\), \(\mathcal I_{ij}\) | 질량 2차 모멘트 \(\displaystyle\int\rho\,x_ix_j\,d^3x\)와 그 무대각합 부분 \(I_{ij} - \tfrac13\delta_{ij}I_{kk}\) | 전자기학 4장 `eq-quadrupole-tensor-integral`의 \(Q_{ij} = \int\rho(3x_ix_j - r^2\delta_{ij})d^3r\)와는 \(Q_{ij} = 3\mathcal I_{ij}\). 복사 일률은 \(P = \dfrac G5\langle\dddot{\mathcal I}_{ij}\dddot{\mathcal I}_{ij}\rangle\) |
| \(\mathcal M\) | 처프 질량 \((m_1m_2)^{3/5}/(m_1 + m_2)^{1/5}\) | |
| \(\bar g_{\mu\nu}\), \(\bar\nabla\), \(\bar R\) | 배경 계량과 그 공변 미분, 곡률(14장) | 14장에서 지수는 \(\bar g\)로 올리고 내림 |
| \(\Delta = -\bar\nabla^2\) | 배경의 라플라시안(14장). 고윳값이 0 이상 | 대학원 수리 21장 `eq-laplace-type-operator`의 부호와 같음 |
| \(\Delta_{L}\) | 리히네로비츠 라플라시안. \(\Delta_Lh_{\mu\nu} = -\bar\nabla^2h_{\mu\nu} - 2\bar R_{\mu\rho\nu\sigma}h^{\rho\sigma} + \bar R_{\mu\rho}h^\rho{}_\nu + \bar R_{\nu\rho}h^\rho{}_\mu\) | |
| \(S^{(2)}\) | 2차 변분(헤세). \(S[\bar g + h] = S[\bar g] + S^{(1)}\cdot h + \tfrac12h\cdot S^{(2)}\cdot h + O(h^3)\) | 대학원 수리 18장 `eq-second-variation`과 같은 약속 |
| \(h^{\mathrm T}_{\mu\nu}\), \(\xi_\mu\), \(\sigma\), \(h\) | 요크 분해의 네 성분(5-1절) | **14장에서 \(\xi_\mu\)는 요크 분해의 가로 벡터** |
| \(\epsilon^\mu\) | 14장의 게이지 변환 매개변수. \(\delta h_{\mu\nu} = \bar\nabla_\mu\epsilon_\nu + \bar\nabla_\nu\epsilon_\mu + O(h)\) | `\epsilon`으로 쓰고 항상 지수와 함께. 작은 매개변수는 `\varepsilon`, 레비치비타는 `\varepsilon_{\mu\nu\rho\sigma}` |
| \(\alpha\), \(\rho_{\mathrm{gf}}\) | 게이지 고정의 매개변수. \(S_{\mathrm{gf}} = \dfrac{Z}{2\alpha}\displaystyle\int\sqrt{\bar g}\,\chi_\mu\chi^\mu\), \(\chi_\nu = \bar\nabla^\mu h_{\mu\nu} - \dfrac{1 + \rho_{\mathrm{gf}}}{d}\bar\nabla_\nu h\) | CPR은 \(\rho\)로 씀. 이 책은 밀도와 구별해 \(\rho_{\mathrm{gf}}\). 더돈더르 게이지는 \(\alpha = 1\), \(\rho_{\mathrm{gf}} = d/2 - 1\) |

**14장의 식**(모두 기획 때 두 가지 독립된 방법으로 확인. 방법은 9절)

- 유클리드 작용 \(S = Z\displaystyle\int d^dx\sqrt g\,(2\Lambda - R)\)의 2차 변분(배경은 임의, 부분 적분의 경계 항은 버림):

\[ \begin{aligned} \tfrac12h\cdot S^{(2)}\cdot h = \frac Z2\int d^dx\sqrt{\bar g}\,\Big[&\tfrac12(\bar\nabla_\lambda h_{\mu\nu})^2 - (\bar\nabla^\mu h_{\mu\nu})^2 + \bar\nabla_\mu h^{\mu\nu}\bar\nabla_\nu h - \tfrac12(\bar\nabla_\mu h)^2 \\ &- \bar R_{\mu\rho\nu\sigma}h^{\mu\nu}h^{\rho\sigma} - \bar R_{\mu\nu}h^{\mu\lambda}h^\nu{}_\lambda + h\,\bar R^{\mu\nu}h_{\mu\nu} \\ &+ \big(\tfrac12h_{\mu\nu}h^{\mu\nu} - \tfrac14h^2\big)\bar R + \Lambda\big(\tfrac12h^2 - h_{\mu\nu}h^{\mu\nu}\big)\Big] \end{aligned} \]

- 1차 변분의 재료: \(\delta\sqrt g = \tfrac12\sqrt g\,h\), \(\delta g^{\mu\nu} = -h^{\mu\nu}\), \(\delta\Gamma^\lambda_{\mu\nu} = \tfrac12\bar g^{\lambda\rho}(\bar\nabla_\mu h_{\rho\nu} + \bar\nabla_\nu h_{\rho\mu} - \bar\nabla_\rho h_{\mu\nu})\), \(\delta R_{\mu\nu} = \tfrac12(\bar\nabla^\lambda\bar\nabla_\mu h_{\lambda\nu} + \bar\nabla^\lambda\bar\nabla_\nu h_{\lambda\mu} - \bar\nabla^2h_{\mu\nu} - \bar\nabla_\mu\bar\nabla_\nu h)\), \(\delta R = -\bar R^{\mu\nu}h_{\mu\nu} + \bar\nabla^\mu\bar\nabla^\nu h_{\mu\nu} - \bar\nabla^2h\).
- 요크 분해의 노름(닫힌 아인슈타인 배경 \(\bar R_{\mu\nu} = (\bar R/d)\bar g_{\mu\nu}\)): \(\displaystyle\int h_{\mu\nu}h^{\mu\nu} = \int h^{\mathrm T}_{\mu\nu}h^{\mathrm T\mu\nu} + 2\int\xi_\mu\Big(\Delta - \frac{\bar R}{d}\Big)\xi^\mu + \frac{d-1}{d}\int\sigma\,\Delta\Big(\Delta - \frac{\bar R}{d-1}\Big)\sigma + \frac1d\int h^2\). 야코비안의 연산자는 \(J_V = \Delta - \bar R/d\)(가로 벡터 위), \(J_S = \Delta(\Delta - \bar R/(d-1))\)(스칼라 위)입니다.
- 게이지 고정 전의 블록(구면 배경, \(Z\)로 나눔. \(\tfrac12\int[h^{\mathrm T}\,\cdot\,h^{\mathrm T} + \xi\,\cdot\,\xi + h\,\cdot\,h + 2h\,\cdot\,\sigma + \sigma\,\cdot\,\sigma]\)의 핵):
  - \(h^{\mathrm T}h^{\mathrm T}\): \(\tfrac12\Big[\Delta + \dfrac{d^2 - 3d + 4}{d(d-1)}\bar R - 2\Lambda\Big]\)
  - \(\xi\xi\): \(\Big(\Delta - \dfrac{\bar R}{d}\Big)\Big[\dfrac{d-2}{d}\bar R - 2\Lambda\Big]\)
  - \(hh\): \(-\dfrac{d-2}{4d^2}\big[2(d-1)\Delta + (d-4)\bar R - 2d\Lambda\big]\)
  - \(h\sigma\): \(-\dfrac{d-2}{2d^2}\,\Delta\big[(d-1)\Delta - \bar R\big]\)
  - \(\sigma\sigma\): \(-\dfrac{1}{2d^2}\,\Delta\big[(d-1)\Delta - \bar R\big]\big[(d-2)\Delta - (d-2)\bar R + 2d\Lambda\big]\)
  - \(d = 4\): \(\tfrac12[\Delta + \tfrac23\bar R - 2\Lambda]\), \((\Delta - \tfrac14\bar R)(\tfrac12\bar R - 2\Lambda)\), \(-\tfrac1{16}(3\Delta - 4\Lambda)\), \(-\tfrac3{16}\Delta(\Delta - \tfrac13\bar R)\), \(-\tfrac3{16}\Delta(\Delta - \tfrac13\bar R)(\Delta - \bar R + 4\Lambda)\).
- 운동 방정식 위(\(\bar R = 2d\Lambda/(d-2)\))에서는 \(\xi\xi\) 블록이 0이고, 스칼라 부분은 게이지 불변인 조합 \(s = h + \Delta\sigma\)만으로 쓰입니다: \(-Z\dfrac{(d-1)(d-2)}{4d^2}\displaystyle\int s\Big(\Delta - \frac{\bar R}{d-1}\Big)s\). **부호가 음**입니다(등각 인자 문제).
- 더돈더르 게이지(\(\alpha = 1\), \(\rho_{\mathrm{gf}} = d/2 - 1\))로 고정한 뒤의 블록(\(Z\) 포함, \(h\sigma\) 블록은 0):
  - \(h^{\mathrm T}h^{\mathrm T}\): \(\tfrac Z2\Big[\Delta + \dfrac{d^2 - 3d + 4}{d(d-1)}\bar R - 2\Lambda\Big]\)
  - \(\xi\xi\): \(Z\Big(\Delta - \dfrac{\bar R}{d}\Big)\Big[\Delta + \dfrac{d-3}{d}\bar R - 2\Lambda\Big]\)
  - \(hh\): \(-Z\dfrac{d-2}{4d}\Big[\Delta + \dfrac{d-4}{d}\bar R - 2\Lambda\Big]\)
  - \(\sigma\sigma\): \(Z\dfrac{d-1}{2d}\,\Delta\Big(\Delta - \dfrac{\bar R}{d-1}\Big)\Big[\Delta + \dfrac{d-4}{d}\bar R - 2\Lambda\Big]\)
- 유령: \(C^\mu = c^{\mathrm T\mu} + \bar\nabla^\mu c\)로 나누면 CPR의 연산자는 \(\bar\nabla^2 + \bar R/d\)(가로 부분)와 \(-\bar\nabla^2[\bar\nabla^2 + 2\bar R/d]\)(세로 부분)입니다(원문에서 읽은 것. 전체 부호와 \(\rho_{\mathrm{gf}}\)에 대한 의존은 기획 때 손으로만 유도했으므로 **확인 필요**: \(\mathcal M\epsilon_\nu = -\Delta\epsilon_\nu + \bar R_{\nu\mu}\epsilon^\mu + (1 - 2(1 + \rho_{\mathrm{gf}})/d)\bar\nabla_\nu\bar\nabla\cdot\epsilon\)).
- \(S = \displaystyle\int\sqrt g\,f(R)\)의 구면 위 2차 변분(\(D_1 = \Delta - \bar R/(d-1)\), \(f\)와 그 미분은 \(\bar R\)에서 계산. CPR의 식과 같고 기획 때 직접 전개와 20자리까지 맞음):
  - \(h^{\mathrm T}h^{\mathrm T}\): \(-\tfrac12\Big[f'\Big(\Delta - \dfrac{2(d-2)}{d(d-1)}\bar R\Big) + f\Big]\)
  - \(\xi\xi\): \(\Big(\Delta - \dfrac{\bar R}{d}\Big)\Big[\dfrac{2\bar R}{d}f' - f\Big]\)
  - \(hh\): \(\dfrac{d-2}{4d}\Big[\dfrac{4(d-1)^2}{d(d-2)}f''D_1^2 + \dfrac{2(d-1)}{d}f'D_1 - \dfrac{2\bar R}{d}f' + f\Big]\)
  - \(h\sigma\): \(\dfrac{d-1}{d^2}\Big[(d-1)f''D_1 + \dfrac{d-2}{2}f'\Big]\Delta D_1\)
  - \(\sigma\sigma\): \(\dfrac{d-1}{2d}\Big[\dfrac{2(d-1)}{d}f''\Delta D_1 + \dfrac{d-2}{d}f'\Delta + \dfrac{2\bar R}{d}f' - f\Big]\Delta D_1\)
  - \(f = Z(2\Lambda - R)\)를 넣으면 위의 게이지 고정 전 블록이 됩니다(기획 때 기호로 확인).
- **빼야 하는 모드**: 요크 분해는 \(\xi_\mu\)가 킬링 벡터인 모드, \(\sigma\)가 상수인 모드(\(\ell = 0\))와 등각 킬링 벡터를 주는 모드(\(\ell = 1\), \(\Delta = \bar R/(d-1)\))에서 \(h_{\mu\nu}\)에 기여하지 않습니다. \(S^4\)에서 킬링 벡터는 10개, \(\ell = 1\)의 스칼라는 5개입니다.

### 5-8. KaTeX에서 쓰는 법과 겹치는 글자

- 수식은 `\( … \)`와 `\[ … \]`입니다. `$`는 쓰지 않습니다.
- 벡터의 굵은 글자는 `\mathbf`(로마자), `\boldsymbol`(그리스 글자)입니다. 곧은 글자의 이름표는 `\mathrm`(`t_{\mathrm E}`, `S_{\mathrm{EH}}`, `T_{\mathrm H}`)입니다.
- 지수의 자리를 비울 때는 `R^\rho{}_{\sigma\mu\nu}`, `\omega_\mu{}^a{}_b`, `e^a{}_\mu`처럼 `{}`를 씁니다.
- 윗줄은 `\bar`(글자 하나), 물결은 `\tilde`입니다. 세 번 미분한 점은 `\dddot`가 KaTeX 0.16.9에 없으므로 `\overset{\text{...}}{\mathcal I}`로 적습니다.
- `\epsilon`은 **14장의 게이지 매개변수 \(\epsilon^\mu\)에만** 씁니다. 나머지 장에서는 0건이어야 합니다. 작은 매개변수와 레비치비타는 `\varepsilon`입니다.
- 방위각은 `\phi`, 스칼라 장은 `\varphi`, 뉴턴 퍼텐셜은 `\Phi`입니다.
- 수식 안에 ″, ′ 같은 유니코드 기호를 넣지 않습니다. 각의 초는 수식 밖에 "각초"로 씁니다.

**한 글자가 두 뜻을 가질 수 있는 곳**(위 표들의 요약. 한 절 안에서 두 뜻을 함께 쓰지 않습니다)

| 글자 | 이 책의 정리 |
|---|---|
| \(\kappa\) | 표면 중력만. 중력 결합으로 쓰지 않음 |
| \(\Lambda\) | 지수 없으면 우주 상수, 지수 둘이면 로런츠 변환. 자름 눈금은 쓰지 않음 |
| \(h\) | 섭동 \(h_{\mu\nu}\)와 그 대각합. 유도 계량은 \(\gamma_{ij}\), 플랑크 상수는 \(\hbar\), 허블 상수의 작은 \(h\)는 쓰지 않음 |
| \(\Gamma\) | 지수 셋이면 크리스토펠 기호. 괄호 인수가 있으면 감마 함수. 유효 작용 \(\Gamma_k\)는 뒤 책을 가리키는 콜아웃에서만. 스피너 접속에 \(\Gamma_\mu\)라는 이름을 붙이지 않고 \(-\tfrac14\omega_{\mu ab}\gamma^a\gamma^b\)로 적음 |
| \(\gamma\) | 로런츠 인자(1~3·13장), 감마 행렬 \(\gamma^a\)(8장), 공간 계량 \(\gamma_{ij}\)와 \(\gamma = \det\gamma_{ij}\)(15장, 7·10장의 경계 항) |
| \(R\) | 스칼라 곡률. 반지름은 \(r_0\), \(R_\star\), \(R_\odot\), \(R_\oplus\) |
| \(g\) | \(\det g_{\mu\nu}\). 표준 중력은 \(g_{\mathrm n}\). 무차원 뉴턴 결합은 말로 적고 전자기학 16장 `eq-dimensionless-newton-coupling`을 링크 |
| \(\tau\) | 고유 시간. 유클리드 시간은 \(t_{\mathrm E}\) |
| \(\xi\) | 킬링 벡터(4·5·9·10장), 게이지 매개변수(7·12장), 요크 벡터(14장). 14장의 게이지 매개변수는 \(\epsilon^\mu\) |
| \(\omega\) | 쌍대 벡터(1장), 각진동수(2장부터), 스핀 접속(지수와 함께) |
| \(\sigma\) | 요크 분해의 스칼라(14장). 파울리 행렬은 \(\sigma^i\)(지수와 함께) |
| \(\phi\), \(\varphi\), \(\Phi\) | 방위각, 스칼라 장, 뉴턴 퍼텐셜 |
| \(H\), \(\mathcal H\) | 허블 변수와 해밀토니안(15장 안에서는 해밀토니안만), 구속 밀도 |
| \(k\) | FLRW의 곡률 상수, 파동 벡터 \(k^\mu\). 재규격화 눈금은 콜아웃에서만 |
| \(T\) | \(T_{\mu\nu}\)와 그 대각합, 온도는 \(T_{\mathrm H}\), 크러스컬 시간 좌표(10장 3절 안에서만) |
| \(E\) | 에너지, \(E_4\)(가우스-보네 밀도), \(E_a{}^\mu\)(역사다리꼴), \(E_{\mu\nu}\)(\(f(R)\)의 장 방정식의 좌변) |
| \(a\) | 눈금 인자 \(a(t)\), 평평한 지수, 4-가속도 \(a^\mu\) |
| \(d\) | 차원. 외미분은 곧은 \(\mathrm d\) |
| 윗줄 | 12·13장은 \(\bar h_{\mu\nu}\)(대각합 뒤집기)만, 14장은 배경의 양만, 8장은 \(\bar\psi\) |

### 5-9. 용어

앞 책의 용어를 잇습니다. 영어는 처음 나오는 자리에서 한 번 병기합니다.

| 영어 | 이 책의 말 | 비고 |
|---|---|---|
| index (of a tensor) | 지수 | "첨자"로 쓰지 않음. 위 지수, 아래 지수 |
| contravariant / covariant component | 반변 성분 / 공변 성분 | 학부 22장의 말 |
| dual vector, covector, one-form | 쌍대 벡터 (1-형식) | 대학원 수리 6장의 말 |
| contraction | 축약 | |
| metric | 계량 | |
| line element, interval | 선 요소, 간격 | |
| timelike / spacelike / null | 시간꼴 / 공간꼴 / 빛꼴 | |
| light cone | 빛원뿔 | |
| world line, proper time | 세계선, 고유 시간 | |
| Lorentz transformation, boost, rapidity | 로런츠 변환, 부스트, 빠르기 | "로렌츠 게이지"(Lorenz)와 구별. 전자기학의 약속 |
| equivalence principle | 등가 원리 (약한 등가 원리, 아인슈타인 등가 원리) | |
| tidal force | 조석력 | |
| covariant derivative, connection | 공변 미분, 접속 | |
| parallel transport | 평행 이동 | 대학원 수리 8장 |
| geodesic, geodesic deviation | 측지선, 측지선 편차 | |
| curvature; Riemann / Ricci / Weyl tensor; scalar curvature | 곡률; 리만 / 리치 / 바일 텐서; 스칼라 곡률 | |
| Killing vector | 킬링 벡터 | |
| maximally symmetric space | 최대 대칭 공간 | |
| de Sitter, anti-de Sitter | 더시터르, 반더시터르 | 대학원 수리 8장의 표기. "드 지터"로 쓰지 않음 |
| cosmological constant | 우주 상수 | |
| minimal coupling | 최소 결합 | |
| energy-momentum tensor | 에너지-운동량 텐서 | 전자기학 13장의 말 |
| perfect fluid, dust | 완전 유체, 먼지 | |
| Einstein-Hilbert action | 아인슈타인-힐베르트 작용 | |
| Gibbons-Hawking-York term | 기번스-호킹-요크 항 | |
| Gauss-Bonnet | 가우스-보네 | |
| vielbein, tetrad | 사다리꼴 (4차원이면 테트라드라고도 한다고 한 번 적음) | 대학원 수리 8장의 말 |
| spin connection | 스핀 접속 | |
| event horizon, photon sphere | 사건 지평선, 광자 구 | |
| surface gravity | 표면 중력 | |
| tortoise coordinate | 거북 좌표 | |
| scale factor, redshift | 눈금 인자, 적색편이 | |
| particle horizon | 입자 지평선 | |
| inflation | 급팽창 | |
| gauge fixing, ghost | 게이지 고정, 유령 | |
| harmonic (de Donder) gauge | 조화 게이지 (더돈더르 게이지) | 대학원 수리 6장 `prob-de-donder-gauge` |
| transverse-traceless | 가로-무대각합 (TT) | |
| trace, traceless | 대각합, 무대각합 | |
| polarization | 편광 | |
| quadrupole | 사중극 | |
| chirp | 처프 | |
| background, fluctuation | 배경, 요동 | |
| second variation, Hessian | 2차 변분, 헤세 | 대학원 수리 18장 |
| York decomposition | 요크 분해 | |
| conformal factor | 등각 인자 | |
| foliation, hypersurface | 엽층, 초곡면 | |
| lapse, shift | 경과 함수, 이동 벡터 | |
| induced metric, extrinsic curvature | 유도 계량, 외재 곡률 | |
| constraint | 구속 조건 (해밀턴 구속, 운동량 구속) | |
| minisuperspace | 미니슈퍼스페이스 | |
| propagator | 전파 인자 | 앞 책의 말 |
| translation | 병진 | 앞 책의 말 |
| diffeomorphism | 미분동형 | 대학원 수리 6장 |

- 사람 이름은 국립국어원 외래어 표기를 따릅니다: 아인슈타인, 힐베르트, 리만, 리치, 바일, 비앙키, 크리스토펠, 슈바르츠실트, 버코프, 에딩턴, 핀켈슈타인, 크러스컬, 프리드만, 르메트르, 로버트슨, 워커, 허블, 호킹, 베켄슈타인, 요크, 기번스, 러브록, 팔라티니, 카르탕, 리히네로비츠, 피르츠, 파울리, 아이작슨, 헐스, 테일러, 오펜하이머, 톨먼, 볼코프, 부흐달, 샤피로, 외트뵈시, 파운드, 레브카, 더시터르, 더돈더르, 아노윗, 데서, 마이스너.
- "공변"은 두 뜻으로 쓰입니다(아래 지수의 성분, 좌표를 바꾸어도 꼴이 같은 식). 1장 8절에서 한 번 구별해 적고, 뒤 장에서는 "공변 성분", "공변인 식"처럼 꾸미는 말을 붙입니다.

## 6. 다른 책과의 관계

### 6-1. 앞 책이 이 책으로 넘긴 것

앞 책은 범위 밖 주제를 `callout deep`에 `data-later="relativity"`를 달아 넘겼습니다(2027-01-01에 `grep -rn 'data-later="relativity"' books/*/chapters`로 모은 21개). 본문에서 "『상대성이론』 n장"이라고 장 번호를 적은 곳도 세었습니다(8장 4번, 7장 4번, 12장 4번, 1장 3번, 2·4·5·13장 2번씩, 3·6·9·14장 1번씩 이상). **받는 장은 그 주제를 실제로 다루고, 넘긴 장을 링크합니다.**

| 넘긴 곳 | 주제 | 받는 곳 |
|---|---|---|
| 학부 05 콜아웃 | 미분 형식으로 쓴 맥스웰 방정식을 굽은 시공간에서 | 4장 8절 |
| 학부 21 콜아웃 | 측지선의 일반론과 곡률 | 4장 2·3절, 5장 |
| 학부 22 콜아웃 | 측지선 방정식과 곡률, 공변 미분 | 4장 5절, 5장 2절 |
| 대학원 수리 06 콜아웃(둘) | 쌍대 벡터의 그림을 단위 바꾸기와 비스듬한 축으로 연습 / 킬링 벡터에서 보존량 \(E\), \(L\) / \(\delta h_{\mu\nu} = \partial_\mu\xi_\nu + \partial_\nu\xi_\mu\) / 요크 분해에서 \(\mathcal L_\xi\bar g\) 부분 | 1장 2·3절 / 4장 7절과 9장 3절 / 12장 2절 / 14장 6절 |
| 대학원 수리 07 콜아웃 | 곡률 2-형식을 외미분으로 / 비앙키 항등식은 \(\mathrm d^2 = 0\) / 작용은 부피 형식의 적분이고 경계 항은 스토크스 정리로 | 8장 3·4절 / 5장 5절 / 7장 1·4절 |
| 대학원 수리 08 콜아웃(셋) | 리만 텐서의 부호 약속 / 최대 대칭 공간(더시터르, 반더시터르)의 물리 / 접속과 곡률을 쓰는 곳 전반, 정적 구대칭 계량의 리치 텐서 `eq-static-ricci` | 5장 2절 / 5장 7절, 6장 5절, 11장 7절 / 4~8장, 9장 2절(`eq-static-ricci`를 링크해 슈바르츠실트를 유도) |
| 전자기학 01 콜아웃 | 게이지 자유도와 로렌츠 게이지에 해당하는 조건 / 가우스 법칙처럼 시간 미분이 없는 구속 조건 | 12장 2·4절 / 6장 6절, 15장 6절 |
| 전자기학 02·03 콜아웃 | 구 바깥에서는 전체 전하만 보인다 ↔ 버코프 정리 | 9장 1절 |
| 전자기학 04 콜아웃 | 질량 사중극 \(Q_{ij}\). 규격화(인수 3과 대각합)를 견줄 것 | 13장 2절(5-7절의 \(Q_{ij} = 3\mathcal I_{ij}\)) |
| 전자기학 09 콜아웃 | 같은 파동 방정식과 지연 해 / 쌍극자 복사가 없어 사중극이 첫 항 | 12장 4절, 13장 2절 / 13장 2·4절 |
| 전자기학 11 콜아웃 | 왜 \(A_\mu = \eta_{\mu\nu}A^\nu\)인가 / 2장이 이 장을 한 절로 요약 / "가장 긴 고유 시간"에서 측지선으로 | 1장 5·6절 / 2장 1절 / 2장 2절, 4장 3절 |
| 전자기학 12 콜아웃 | \(F_{\mu\nu}\)는 첫 반대칭 텐서 / \(\mathrm dF = 0\)에는 계량이 없다 | 2장 4절 / 4장 8절, 7장 5절 |
| 전자기학 13 콜아웃(둘) | 입자들의 \(T^{\mu\nu}\)에서 먼지와 유체로 / \(T_{\mu\nu} = -\tfrac{2}{\sqrt{-g}}\delta S/\delta g^{\mu\nu}\), 맥스웰 작용이 첫 예, 좌표 불변성에서 보존 | 2장 6절 / 7장 5절 |
| 전자기학 14 콜아웃 | 낮은 진동수 극한(무른 복사)의 중력판 | 13장 4절의 콜아웃(C) |
| 전자기학 16 콜아웃 | \(c = 1\)과 부호 / 전자기장이 중력의 원천이 되는 법 / \(G = 1\)인 단위 | 1장 7절 / 7장 5절 / 6장 8절(이 책은 \(G\)를 적는다는 것과 까닭) |
| 양자역학 17 콜아웃(둘) | 굽은 시공간의 스피너, 국소 로런츠 대칭 | 8장 1·2·6절 |

### 6-2. 앞 책과 나누는 법

장마다의 경계는 8절의 **경계** 줄에 있고, 원칙은 다섯입니다.

- **미분기하의 정의와 증명은 대학원 수리, 물리와 로런츠 부호의 예는 이 책입니다.** 다양체, 접벡터, 쌍대 벡터, 리 미분, 접속, 리만 텐서의 대칭, 비앙키 항등식, 정규 좌표, 최대 대칭 공간의 분류, 구조 방정식, 스피너의 공변 미분은 **다시 증명하지 않습니다.** 진술을 `box math`로 다시 적고 링크한 뒤, 이 책의 대상(린들러, 슈바르츠실트, FLRW, 더시터르)에서 씁니다.
- **앞 책이 예제로 계산한 것은 다시 계산하지 않습니다.** \(S^2\)의 크리스토펠 기호와 곡률(대학원 수리 8장 `calc-s2-curvature-christoffel` `calc-s2-curvature-cartan`), \(S^2\)의 킬링 벡터(6장 `calc-s2-killing-vectors`), \(S^n\)의 곡률(8장 `ex-sphere-n-curvature`), 정적 구대칭 계량의 곡률(8장 `ex-static-spherical-curvature`), 구면의 홀로노미(8장 `ex-sphere-holonomy`)는 인용하고 그 위에 쌓습니다. 이 책이 새로 계산하는 것은 로런츠 부호의 대상과 \(S^4\)입니다.
- **특수상대론의 물리는 전자기학 11장입니다.** 로런츠 변환의 유도, 시간 팽창, 길이 수축, 도플러, 쌍곡선 운동, 토머스 세차를 다시 유도하지 않습니다. 2장 1절이 `box math` 하나와 표 하나로 요약합니다.
- **1장과 학부 22장·대학원 수리 6장.** 학부 22장은 규칙(쌍대 기저, 계량으로 지수 내리기)을, 대학원 수리 6장은 정의(쌍대 벡터는 접벡터 위의 선형 함수)를 주었습니다. 1장은 둘을 잇는 **직관과 연습**입니다. 새 정리는 거의 없고, 같은 대상을 숫자와 그림으로 여러 번 계산합니다.
- **14장과 대학원 수리 18·21장.** 헤세의 정의와 스칼라 장의 예는 대학원 수리 18장에, 구면의 스펙트럼과 열핵은 21장에 있습니다. 14장은 **중력의 헤세라는 연산자를 얻는 데까지**이고, 그 대각합(흐름 방정식)은 `asymptotic-safety`입니다.

### 6-3. 뒤 책이 가져가는 것

뒤 책의 장 번호는 `data/books.js`의 가목차(2027-01-01에 읽음) 기준이고, 그 책의 정식 기획에서 바뀔 수 있습니다. "다음에 쓰이는 곳"에는 이 표의 장 번호만 씁니다.

| 이 책의 장 | 가져다 쓰는 책 (장) | 그 책이 가져갈 것 | 나누는 법 |
|---|---|---|---|
| 01 지수의 위와 아래 | `qft` (전체) | 지수 계산의 규칙, \(p_\mu = (-E, \mathbf p)\), 부호를 옮기는 법 | `qft`가 \((+,-,-,-)\)를 쓰는 문헌을 인용할 때 1장 7절을 링크 |
| 02 시공간과 로런츠 대칭 | `qft` (1, 2), `black-holes` (2, 5) | 인과 구조, 로런츠 텐서, \(T^{\mu\nu}\)와 보존, 린들러 좌표 | 장의 로런츠 표현과 뇌터 전류의 일반론은 `qft`. 운루 효과는 `black-holes` 5장 |
| 03·04 등가 원리, 계량과 공변 미분 | `asymptotic-safety` (1, 14), `black-holes` (1) | 최소 결합, 굽은 시공간의 스칼라·맥스웰 방정식, 킬링 벡터와 보존량 | 굽은 공간의 양자장은 `asymptotic-safety` 1장 |
| 05 곡률 | `asymptotic-safety` (1, 2, 11), `black-holes` (전체) | 곡률 텐서들, 최대 대칭 공간, 2차 불변량, \(E_4\)와 \(C^2\) | 열핵 계수에 나오는 곡률 제곱 항의 쓰임은 `asymptotic-safety` 2·11장 |
| 06 아인슈타인 방정식 | `asymptotic-safety` (7, 9, 20), `black-holes` | \(G\)와 \(\Lambda\)의 정의와 차원, 무차원 결합으로 가는 길, 더시터르 해 | \(g = Gk^{d-2}\), \(\lambda = \Lambda/k^2\)의 흐름은 `asymptotic-safety` 9장 |
| **07 아인슈타인-힐베르트 작용** | `asymptotic-safety` (7, 8, 11, 12), `black-holes` (7) | 작용과 그 부호, 유클리드 작용, \(T_{\mu\nu}\)의 정의, \(f(R)\)의 장 방정식, 경계 항, 가우스-보네 | 평균 유효 작용의 근사는 `asymptotic-safety` 7장. 유클리드 작용으로 엔트로피를 얻는 것은 `black-holes` 7장 |
| **08 사다리꼴 형식과 스피너** | `asymptotic-safety` (14), `qft` | 사다리꼴, 스핀 접속, 굽은 시공간의 디랙 작용, 리히네로비츠 공식, \(S^4\)의 디랙 스펙트럼 | 페르미온이 흐름에 주는 몫은 `asymptotic-safety` 14장 |
| 09·10 슈바르츠실트, 블랙홀 | `black-holes` (전체), `asymptotic-safety` (20) | 계량, 지평선, 크러스컬 좌표, 표면 중력, 유클리드 주기 | 펜로즈 도형, 호킹 복사의 유도, 역학 법칙의 증명은 `black-holes` |
| 11 우주론 | `asymptotic-safety` (20), `black-holes` | FLRW, 프리드만 방정식, 더시터르와 유클리드 \(S^4\) | 흐르는 \(G\), \(\Lambda\)로 고친 우주론은 `asymptotic-safety` 20장 |
| 12 선형 중력 | `asymptotic-safety` (4, 8) | 피르츠-파울리 작용, 게이지 변환, 더돈더르 게이지, 자유도 세기, 평평한 배경의 전파 인자 | 중력자의 양자화와 산란은 `asymptotic-safety` 4장 |
| 13 중력파 | — (이 책에서 끝남) | | |
| **14 배경 위의 섭동 전개** | `asymptotic-safety` (2, 7, 8, 9, 11, 12) | \(g = \bar g + h\), 2차 변분, 게이지 고정과 유령 연산자, 요크 분해와 야코비안, 블록으로 나눈 헤세, \(f(R)\)의 2차 변분 | 배경장 방법과 그 대칭의 논의, 자름 함수, 대각합, β 함수는 `asymptotic-safety`. **그 책 8장은 이 장의 식을 다시 유도하지 않고 링크** |
| **15 ADM 형식** | `asymptotic-safety` (18), `black-holes`, `cm-grad` (13) | 3+1 분해, 외재 곡률, ADM 작용, 구속 조건, 미니슈퍼스페이스 | 엽층 위의 흐름은 `asymptotic-safety` 18장. 구속계의 일반론은 `cm-grad` 13장 |

- `frg`는 이 책을 직접 쓰지 않습니다.
- 굵게 쓴 네 장(7, 8, 14, 15)은 `asymptotic-safety`의 `plan.prereq`에 적힌 장입니다. 이 네 장의 미리 정한 `id`와 5-1·5-7절의 부호는 그 책이 그대로 씁니다.

### 6-4. 링크를 걸 때

- 이 책에서 앞 책으로: 0절의 꼴. 번호 없이 이름으로 씁니다.
- 뒤 책의 장에서 이 책으로: `<a href="../../relativity/chapters/ch14.html#eq-york-decomposition">상대성이론 14장의 요크 분해</a>`.
- 이 책에서 뒤 책으로는, 그 책의 장이 쓰인 뒤에만 링크를 겁니다. 그 전에는 `callout deep`에 `data-later="책-id"`만 달아 둡니다.
- 이 책의 `id`는 뒤 책이 링크하는 약속입니다. 장을 `draft`로 올린 뒤에는 `id`를 지우거나 바꾸지 않습니다.
- 앞 책의 관례와 다른 것을 쓰게 되면(예: 유클리드 시간 \(t_{\mathrm E}\), 스칼라 장 \(\varphi\)) 이 책 쪽에서 차이를 밝힙니다. 앞 책은 고치지 않습니다.

## 7. 실험

이 책에서 "직접 해 보는" 몫은 **코드 상자**가 맡습니다. 인터랙티브 실험(`assets/sims/`)은 움직여 봐야 감이 오는 곳에만 넣고, 없어도 장이 성립하게 씁니다.

- 장을 쓰는 에이전트는 실험 코드를 쓰지 않습니다. 아직 없는 실험은 **정적인 그림**을 넣고 그 뒤에 `<!-- sim: oblique-axes -->`처럼 주석으로 자리만 표시합니다. 구현된 뒤 메인 세션이 `<div data-sim="oblique-axes"></div>`로 바꿉니다.
- `books.js`의 `sims`에는 구현된 실험만 넣습니다. 새 실험은 `assets/sims/phys.js`에 등록하고, 쓰기 전에 [`docs/SIM-PITFALLS.md`](../../docs/SIM-PITFALLS.md)를 읽습니다(단계는 10-1절: opus/high).
- 2027-01-01에 `assets/sims/`에는 `dl.js`, `math.js`, `phys.js`, `ts.js`가 있습니다. 이 책이 쓸 만한 구현된 실험이 있는지는 기획 때 살펴보지 않았습니다(확인 필요). 아래는 모두 **새로 만들 후보**입니다.

| 장 | 실험 (`id`) | 바꾸는 값 | 보는 것 | 상태 |
|---|---|---|---|---|
| 01 | 비스듬한 축 (`oblique-axes`) | 두 기저 벡터, 화살표, 계량의 종류 | 아래 명세 | **후보 (우선). 1장의 기준 실험** |
| 02, 10 | 린들러 관측자 (`rindler-observer`) | 고유 가속도 | 쌍곡선 세계선, 동시선이 한 점에 모임, 지평선 너머의 신호가 닿지 않음 | 후보 |
| 05 | 측지선 편차 (`geodesic-deviation`) | 구면·안장면·평면, 처음 간격 | 나란히 출발한 두 측지선이 모이거나 벌어짐 | 후보 |
| 09 | 슈바르츠실트 궤도 (`schwarzschild-orbits`) | \(\tilde E\), \(\tilde L\), 빛과 입자 | 유효 퍼텐셜 위의 점과 궤도를 나란히. 근일점 이동, ISCO 안쪽의 추락, 광자 구 | 후보 (우선) |
| 11 | 눈금 인자 (`friedmann-scale-factor`) | \(\Omega_m\), \(\Omega_\Lambda\) | \(a(t)\)의 곡선, 나이, 가속이 시작되는 때 | 후보 |
| 13 | 중력파와 시험 입자 고리 (`gw-ring`) | 편광 \(+\), \(\times\), 위상 | 고리가 타원으로 늘고 줆, 두 편광이 45° 돌아간 모양 | 후보 |

**`oblique-axes`의 명세** (1장 2~6절이 씀. 구현은 1장을 쓴 뒤 따로 맡김)

- **화면**: 왼쪽에 정사각형 평면(모눈 없음, 원점이 가운데), 오른쪽에 판독 칸. 375px에서는 위아래로 놓입니다.
- **끌 수 있는 것**: 기저 벡터 \(\mathbf e_1\), \(\mathbf e_2\)의 끝점, 화살표 \(V\)의 끝점. 쌍대 벡터 \(\omega\)는 등간격 평행선의 묶음으로 그리고, 묶음 위의 손잡이 하나를 끌어 방향과 간격을 바꿉니다(손잡이는 "값이 1 늘어나는 선까지의 수직 변위"의 끝점).
- **그리는 것**
  1. 기저가 만드는 비스듬한 격자(연한 선). 기저를 끌면 격자가 따라 바뀝니다.
  2. \(V\)를 격자의 평행사변형으로 분해한 두 변(점선)과 그 길이의 비 \(V^1\), \(V^2\).
  3. \(\omega\)의 묶음. \(\omega_i = \omega(\mathbf e_i)\)는 "\(\mathbf e_i\)가 뚫는 선의 수"이고, \(\mathbf e_i\)를 강조하면 뚫는 선이 짙어집니다.
  4. 축약 \(\omega(V) = \omega_iV^i\): \(V\)가 뚫는 선의 수. 기저를 끌어도 **이 수가 바뀌지 않는 것**이 실험의 요점입니다.
- **계량 단추**(셋 중 하나): "없음"(묶음과 화살표가 서로 무관), "유클리드", "민코프스키(세로가 시간)".
  - 유클리드: \(V\)에 짝지은 묶음 \(V_i = g_{ij}V^j\)를 함께 그립니다. 선이 \(V\)에 수직이고 간격이 \(1/\lvert V\rvert\)입니다.
  - 민코프스키: 짝지은 묶음의 선이 \(V\)를 **빛원뿔(45° 선)에 대해 뒤집은 방향**과 나란합니다. \(V\)가 시간꼴이면 그 선들이 \(V\)로 움직이는 관측자의 동시선이고, \(V\)가 빛꼴이면 선이 \(V\) 자신과 나란해 \(V\)가 자기 묶음을 하나도 뚫지 않습니다(\(V_\mu V^\mu = 0\)). 빛원뿔을 회색 점선으로 그립니다.
- **판독 칸**: \(g_{ij}\)(2×2), \(V^i\), \(V_i\), \(\omega_i\), \(\omega(V)\), \(g_{ij}V^iV^j\). 값은 소수 둘째 자리까지. 빈자리에는 "—"를 찍습니다(SIM-PITFALLS 5절).
- **미리 놓인 예**(단추): (가) 8절 1장의 손 계산 값 \(\mathbf e_1 = (2, 0)\), \(\mathbf e_2 = (1, 1)\), \(V = (3, 1)\), \(\omega = \mathrm d(x + 2y)\) → \(V^i = (1, 1)\), \(V_i = (6, 4)\), \(\omega_i = (2, 3)\), \(\omega(V) = 5\), \(V\cdot V = 10\). (나) 단위 바꾸기: 기저를 \(\tfrac1{2}\)배 하면 \(V^i\)는 2배, \(\omega_i\)는 \(\tfrac12\)배. (다) 부스트된 축 \(\beta = \tfrac35\): \(\mathbf e'_0 = (\tfrac34, \tfrac54)\), \(\mathbf e'_1 = (\tfrac54, \tfrac34)\)(화면의 (가로, 세로) = \((x, t)\)), 민코프스키 계량에서 \(g'_{ij} = \operatorname{diag}(-1, 1)\).
- **점검**(구현한 사람이 확인): 기저를 아무렇게나 끌어도 \(\omega(V)\)와 \(g_{ij}V^iV^j\)의 판독이 변하지 않는지. 기저 둘이 나란해지면(행렬식이 0에 가까우면) 성분 판독을 "—"로 바꾸는지. 민코프스키에서 \(V\)가 빛원뿔 위에 있을 때 노름이 0.00으로 찍히는지.
- 실험이 없어도 1장이 읽히도록, 같은 세 장면을 정적인 그림(그림 1-2, 1-3, 1-5 자리)으로 넣습니다.

## 8. 장별 정보

장을 병렬로 쓰기 위한 정보입니다. 장을 맡은 에이전트는 자기 장의 항목과 선수 장의 항목을 읽습니다.

- **절**: 장 파일의 `<h2>` 제목입니다. `books.js`의 `desc`와 같습니다. 괄호 안은 그 절이 다룰 것입니다.
- **선수 장**: 굵게 쓴 장은 결과에 크게 기대는 장이고, 그 장이 끝난 뒤에 쓰기 시작합니다(10-3절의 묶음). 굵지 않은 장은 8절의 계획 `id`로 링크만 겁니다. 앞 책의 `id`는 0절 표에 있습니다.
- **`id`**: 이 장이 만드는 미리 정한 `id`입니다. 모두 만들고 이름을 바꾸지 않습니다(4-4절).
- **손 계산·코드**: `→`의 왼쪽이 손 계산, 오른쪽이 그것을 다시 계산하고 넓히는 코드입니다. **기대 값은 기획 때 실제로 계산한 것**입니다(9절). "확인 필요"라고 적은 값은 기획 때 계산하지 않았거나 문헌 값입니다.
- **증명 수준**: 1-3절의 **B와 C만** 적습니다. 여기에 없는 유도는 모두 A(완전 유도)이고, 앞 책이 증명한 정리는 링크입니다.
- **경계**: 이 장에서 하지 않는 것, 다른 장·다른 책과 나누는 법입니다.
- **증명·유도 중심**: "예"인 장은 CLAUDE.md 4-4절에 따라 검토를 한 단계 올립니다(fable/high → fable/xhigh).

**꿰는 예 A: 구면 \(S^4\)와 더시터르 공간.** 반지름 \(r_0\)의 \(S^4\)는 우주 상수가 양수인 유클리드 아인슈타인 방정식의 해이고, 더시터르 공간의 유클리드 회전입니다. 5·6·7·8·11·14장이 함께 씁니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 곡률 | \(R_{\mu\nu} = \dfrac{3}{r_0^2}g_{\mu\nu}\), \(R = \dfrac{12}{r_0^2}\), \(C_{\mu\nu\rho\sigma} = 0\) | 5 |
| 2차 불변량 | \(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = \dfrac{24}{r_0^4}\), \(R_{\mu\nu}R^{\mu\nu} = \dfrac{36}{r_0^4}\), \(R^2 = \dfrac{144}{r_0^4}\), \(E_4 = \dfrac{24}{r_0^4}\) | 5, 7 |
| 부피와 적분 | \(\mathrm{Vol} = \tfrac83\pi^2r_0^4\), \(\displaystyle\int\sqrt g\,R = 32\pi^2r_0^2\), \(\displaystyle\int\sqrt g\,E_4 = 64\pi^2 = 32\pi^2\cdot2\) | 5, 7 |
| 장 방정식 | \(G_{\mu\nu} + \Lambda g_{\mu\nu} = 0\)이면 \(r_0^2 = 3/\Lambda\), \(R = 4\Lambda\) | 6, 11 |
| 유클리드 작용 | 반지름이 자유일 때 \(S_{\mathrm E}(r_0) = -\dfrac{2\pi}{G}r_0^2 + \dfrac{\pi\Lambda}{3G}r_0^4\). 정류점 \(r_0^2 = 3/\Lambda\)에서 \(S_{\mathrm E} = -\dfrac{3\pi}{G\Lambda}\). 그 점에서 \(\dfrac{d^2S_{\mathrm E}}{dr_0^2} = +\dfrac{8\pi}{G}\) | 7, 14 |
| 스칼라 라플라시안 | \(\Delta\)의 고윳값 \(\ell(\ell + 3)/r_0^2\), 겹침수 \(\tfrac16(2\ell + 3)(\ell + 1)(\ell + 2)\) = 1, 5, 14, 30, …(대학원 수리 21장 `eq-sphere-laplacian-spectrum`) | 14 |
| 대칭 | 킬링 벡터 10개(\(SO(5)\)), 킬링이 아닌 등각 킬링 벡터 5개(\(\ell = 1\)인 스칼라의 기울기) | 5, 14 |
| 디랙 연산자 | \(\gamma_{\mathrm E}^\mu\nabla_\mu\)의 고윳값 \(\pm i(n + 2)/r_0\), 부호마다 겹침수 \(\tfrac23(n + 1)(n + 2)(n + 3)\) = 4, 16, 40, …(\(n = 0, 1, 2, \dots\)). \(r_0 = 1\)에서 \(\operatorname{Tr}e^{s(\gamma_{\mathrm E}\cdot\nabla)^2} = \dfrac{2}{3s^2} - \dfrac{2}{3s} + 0.1222\ldots + O(s)\) | 8 |
| 로런츠 부호 | 정적 조각 \(ds^2 = -(1 - r^2/r_0^2)dt^2 + \dfrac{dr^2}{1 - r^2/r_0^2} + r^2d\Omega^2\). 지평선 \(r = r_0\), 표면 중력 \(1/r_0\), 유클리드 시간의 주기 \(2\pi r_0\) | 6, 10, 11 |
| 헤세(\(d = 4\), 운동 방정식 위, \(r_0 = 1\)이면 \(\bar R = 12\), \(\Lambda = 3\)) | \(h^{\mathrm T}h^{\mathrm T}\): \(\tfrac Z2(\Delta + 2)\). \(\ell = 2\)인 스칼라(\(\Delta = 10\)): \(hh = -\tfrac98Z\), \(h\sigma = -\tfrac{45}4Z\), \(\sigma\sigma = -\tfrac{225}2Z\). 게이지 방향 \((h, \sigma) = (-10, 1)\)에서 2차형식이 0 | 14 |

- 디랙 스펙트럼의 고윳값과 겹침수는 문헌(Camporesi-Higuchi)의 것으로 기억한 값이고, 기획 때는 **열 대각합의 앞 두 항이 열핵 계수(\(\operatorname{tr}1 = 4\), \(E = R/4\))와 맞는 것**으로 확인했습니다. 상수항은 \(s = 0.02, 0.01, 0.005\)에서 0.12255, 0.12239, 0.12230으로 줄어 \(11/90 = 0.12222\)에 다가갑니다.
- 상수 모드의 점검: \(h_{\mu\nu} = \varepsilon\bar g_{\mu\nu}\)(반지름을 \(r_0(1 + \varepsilon/2)\)로 바꿈)를 \(hh\) 블록에 넣은 값 \(\tfrac12Z(4\varepsilon)^2(\Lambda/4)\mathrm{Vol} = 3\pi\varepsilon^2/(G\Lambda)\)가 위 \(S_{\mathrm E}(r_0)\)의 2차 미분에서 얻은 값과 같습니다(손으로 확인).

**꿰는 예 B: FLRW 미니슈퍼스페이스.** \(ds^2 = -N(t)^2dt^2 + a(t)^2\big[\dfrac{dr^2}{1 - kr^2} + r^2d\Omega^2\big]\). 4·7·8·11·15장이 함께 씁니다. 아래 식은 단위 좌표 부피당입니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 크리스토펠 기호(\(N = 1\), \(k = 0\)) | \(\Gamma^t_{ij} = a\dot a\,\delta_{ij}\), \(\Gamma^i_{tj} = (\dot a/a)\,\delta^i{}_j\) | 4 |
| 곡률(\(N = 1\)) | \(G_{tt} = \dfrac{3(k + \dot a^2)}{a^2}\), \(G_{rr}/g_{rr} = -\dfrac{k + 2a\ddot a + \dot a^2}{a^2}\), \(R = \dfrac{6(k + a\ddot a + \dot a^2)}{a^2}\) | 5, 11 |
| 스핀 접속(\(k = 0\), \(N = 1\), \(e^0 = \mathrm dt\), \(e^i = a\,\mathrm dx^i\)) | \(\omega^i{}_0 = \dot a\,\mathrm dx^i\), \(\omega^i{}_j = 0\) | 8 |
| 작용의 피적분 함수(\(k = 0\)) | \(\sqrt{-g}\,R = -\dfrac{6a\dot a^2}{N} + \dfrac{d}{dt}\Big(\dfrac{6a^2\dot a}{N}\Big)\) | 7 |
| 외재 곡률 | \(K_{ij} = \dfrac{\dot a}{aN}\gamma_{ij}\), \(K = \dfrac{3\dot a}{aN}\) | 15 |
| 라그랑지안 | \(L = \dfrac{1}{16\pi G}\Big(-\dfrac{6a\dot a^2}{N} + 6kNa - 2\Lambda Na^3\Big)\) | 7, 15 |
| 운동량과 해밀토니안 | \(p_a = -\dfrac{3a\dot a}{4\pi GN}\), \(H = N\Big[-\dfrac{2\pi G}{3}\dfrac{p_a^2}{a} - \dfrac{3}{8\pi G}\Big(ka - \dfrac{\Lambda a^3}{3}\Big)\Big]\) | 15 |
| 구속 | \(\partial L/\partial N = 0\): \(\Big(\dfrac{\dot a}{N}\Big)^2 + k = \dfrac{\Lambda a^2}{3}\)(물질이 있으면 우변에 \(\tfrac{8\pi G}{3}\rho a^2\)) | 7, 11, 15 |
| \(f(R)\) | \(N = 1\)에서 \(\delta S/\delta N = 2a^3E_{tt}\)(\(E_{\mu\nu}\)는 5-5절). \(f = R, R^2, R^3\)에서 확인 | 7 |

**꿰는 예 C: 슈바르츠실트 해와 태양계의 숫자.** \(ds^2 = -\big(1 - \tfrac{2GM}{r}\big)dt^2 + \big(1 - \tfrac{2GM}{r}\big)^{-1}dr^2 + r^2d\Omega^2\). 3·5·9·10·12·15장이 함께 씁니다. 상수는 5-2절의 값입니다.

| 양 | 값 | 쓰는 장 |
|---|---|---|
| 길이와 시간 | \(GM_\odot/c^2 = 1476.63\) m, \(GM_\odot/c^3 = 4.9255\) μs, 태양의 \(r_{\mathrm s} = 2.9533\) km, 지구의 \(r_{\mathrm s} = 8.870\) mm | 9, 10 |
| 곡률 | \(R_{\mu\nu} = 0\), \(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = 48G^2M^2/r^6\). 정적 관측자의 조석 성분 \(R^{\hat r}{}_{\hat t\hat t\hat r} = +2GM/r^3\)(늘임), \(R^{\hat\theta}{}_{\hat t\hat t\hat\theta} = -GM/r^3\)(조임) | 5 |
| 지표의 조석 기울기 | \(2GM_\oplus/R_\oplus^3 = 3.0828\times10^{-6}\) s⁻² | 3, 5 |
| 적색편이 | 태양 표면 \(GM_\odot/(R_\odot c^2) = 2.1225\times10^{-6}\)(속도로 636.3 m/s). 높이 22.5 m에서 \(g_{\mathrm n}h/c^2 = 2.4551\times10^{-15}\) | 3, 9 |
| GPS(궤도 반지름 26 560 km, 지표 6371 km, 지구 자전 무시) | 중력 +45.72, 속도 −7.21, 합 +38.50 μs/일. 보정하지 않으면 하루에 11.54 km. 두 효과가 지워지는 원 궤도 반지름은 1차 어림에서 \(\tfrac32R_\oplus\) | 3 |
| 궤도 | ISCO \(r = 6GM\), \(\tilde E = \sqrt{8/9} = 0.942809\)(결합 에너지 5.719%), \(\tilde L = \sqrt{12}\,GM\). 광자 구 \(r = 3GM\), 임계 충돌 매개변수 \(3\sqrt3\,GM = 5.196152\,GM\) | 9, 10 |
| 근일점 이동 | \(6\pi GM/(c^2a(1 - e^2))\). 수성(\(a = 5.7909\times10^{10}\) m, \(e = 0.2056\), 주기 87.969일): 궤도당 \(5.0186\times10^{-7}\) rad = 0.1035 각초, 100 율리우스년에 42.98 각초 | 9 |
| 빛의 휨 | \(4GM/(c^2b)\). 태양 가장자리 1.7512 각초(등가 원리만 쓴 값은 그 절반 0.8756 각초) | 3, 9, 12 |
| 샤피로 지연 | 지구-화성(\(r_2 = 2.279\times10^{11}\) m), 태양을 스치는 경로: 왕복 \((4GM/c^3)\ln(4r_1r_2/b^2) = 247.2\) μs | 9 |
| ADM 에너지 | 등방 좌표 \(\gamma_{ij} = (1 + GM/(2r))^4\delta_{ij}\)에서 \(E_{\mathrm{ADM}} = M\) | 15 |

- 수성의 궤도 요소, GPS 궤도 반지름, 화성의 궤도 반지름, 높이 22.5 m는 기억한 값을 넣은 것입니다(확인 필요). 집필자가 출처에서 확인하고, 값이 다르면 다시 계산합니다.

### 1부 평평한 시공간

#### 01 지수의 위와 아래

**기준 장입니다.** 단독으로 먼저 쓰고 사용자가 확인합니다(10-3절). 사용자가 직접 요청한 장이고, 목표는 하나입니다: **독자가 \(V^\mu\)와 \(V_\mu\)를 보고 그림이 떠오르고, 지수를 올리고 내리는 계산에서 부호를 틀리지 않게 되는 것.** 새 정리를 세우는 장이 아니라 같은 대상을 숫자, 그림, 코드로 여러 번 계산하는 장입니다.

- **절**: 단위를 바꾸면 성분이 두 가지로 변한다 · 화살표와 등고선 묶음 · 비스듬한 축: 성분을 읽는 두 가지 방법 · 축약과 불변량 · 계량: 화살표를 묶음으로 바꾸는 기계 · 민코프스키 계량과 시간 성분의 부호 · 다른 교재의 부호로 옮기기 · 지수 계산의 규칙과 흔한 실수
  1. **단위를 바꾸면 성분이 두 가지로 변한다**: 변위 (3 m, 4 m)는 (300 cm, 400 cm)이 되고, 온도 기울기 (0.2, 0.1) K/m는 (0.002, 0.001) K/cm가 됩니다. 곱 \(\Delta T = 0.2\cdot3 + 0.1\cdot4 = 1.0\) K는 그대로입니다. 기저를 \(\tfrac1{100}\)배 하면 한 종류는 100배, 다른 종류는 \(\tfrac1{100}\)배가 됩니다. "반변", "공변"이라는 이름이 여기서 옵니다. 식은 거의 쓰지 않습니다.
  2. **화살표와 등고선 묶음**: 벡터는 화살표, 쌍대 벡터는 등간격 평행선의 묶음이고 \(\omega(V)\)는 화살표가 뚫는 선의 수입니다. 함수 \(f\)의 \(\mathrm df\)는 등고선을 한 점 근처에서 곧게 편 묶음입니다. 정의는 대학원 수리 6장 `def-cotangent-vector` `eq-covector-pairing`을 링크하고, 여기서는 그 그림을 그립니다. 예: 지도의 등고선과 걸음, 파동의 위상과 파면(`ex-galilean-doppler-covector` 링크).
  3. **비스듬한 축: 성분을 읽는 두 가지 방법**: 기저 \(\mathbf e_i\)가 직교하지 않을 때 \(V^i\)는 평행사변형 분해로, \(\omega_i = \omega(\mathbf e_i)\)는 기저가 뚫는 선의 수로 읽습니다. 기저를 \(\mathbf e'_j = \mathbf e_iA^i{}_j\)로 바꾸면 \(V'^j = (A^{-1})^j{}_iV^i\), \(\omega'_j = \omega_iA^i{}_j\)입니다. 손 계산 1.1과 코드 1.1. 학부 22장 `def-dual-basis`, `eq-contravariant-covariant-law`를 링크합니다.
  4. **축약과 불변량**: \(\omega_iV^i\)가 기저에 무관한 까닭은 \(A\)와 \(A^{-1}\)이 만나 지워지기 때문입니다. 위 지수 둘을 그냥 더한 \(\sum_iV^iW^i\)는 기저를 바꾸면 값이 바뀝니다(숫자로 보임). \(\delta^i{}_j\), \((1,1)\)형 텐서의 대각합, 학부 22장 `thm-quotient`.
  5. **계량: 화살표를 묶음으로 바꾸는 기계**: 내적 \(g(V, W)\)가 있으면 화살표 \(V\)에 묶음 \(g(V, \cdot)\)가 짝지어집니다. 성분은 \(g_{ij} = g(\mathbf e_i, \mathbf e_j)\), \(V_i = g_{ij}V^j\)이고, 유클리드에서는 \(V_i = V\cdot\mathbf e_i\)(수직 사영에 \(\lvert\mathbf e_i\rvert\)를 곱한 것)입니다. 역계량은 묶음을 화살표로 되돌립니다(기울기 벡터). **정규직교 기저에서만 \(V_i = V^i\)**이고, 그래서 학부 초반에는 구별이 필요 없었습니다.
  6. **민코프스키 계량과 시간 성분의 부호**: \(\eta_{\mu\nu}\)에서는 \(V_0 = -V^0\)입니다. 그림으로는 화살표에 짝지은 묶음의 선이 화살표에 "유클리드 수직"이 아니라 **빛원뿔에 대해 뒤집은 방향과 나란**합니다. 시간꼴 \(U\)에 짝지은 묶음의 선은 \(U\)로 움직이는 관측자의 동시선입니다. 빛꼴 벡터는 자기 묶음과 나란합니다. \(p_\mu = (-E, \mathbf p)\), 관측자가 재는 에너지 \(E = -p_\mu U^\mu\). 부스트된 축은 종이 위에서는 비스듬하지만 \(\eta\)로는 정규직교입니다. 손 계산 1.2와 코드 1.2.
  7. **다른 교재의 부호로 옮기기**: \((+,-,-,-)\)에서는 \(p_\mu = (E, -\mathbf p)\), \(p_\mu p^\mu = +m^2\)입니다. 바뀌지 않는 것(위 지수 성분 \(x^\mu\), \(p^\mu\), 재는 값)과 바뀌는 것(아래 지수 성분, 제곱의 부호, \(\eta\)가 홀수 번 든 식)의 표. 전자기학 16장 `thm-signature-flip`을 링크하고 그 표를 지수의 수로 다시 읽습니다. 예: 클라인-고든 방정식 \((\partial^2 - m^2)\varphi = 0\)이 \((\partial^2 + m^2)\varphi = 0\)으로.
  8. **지수 계산의 규칙과 흔한 실수**: 규칙 여섯(자유 지수는 양변에서 같은 자리, 한 항에 같은 글자는 두 번까지이고 위아래 하나씩, 더미 지수의 이름은 바꿀 수 있음, 올리고 내리기는 계량으로만, 대칭과 반대칭의 축약은 0, \(\partial_\mu\)는 아래 지수). 지수 식을 행렬 곱으로 옮기는 법과 전치가 끼는 자리(\(\Lambda^{\mathsf T}\eta\Lambda = \eta\)), \((\Lambda^{-1})^\mu{}_\nu = \Lambda_\nu{}^\mu\), "공변"의 두 뜻, `numpy.einsum`과의 대응.
- **선수 장**: 없음. 학부 22, 대학원 수리 6, 전자기학 11·16은 링크
- **`id`**: 단위 바꾸기 `ex-unit-change-components` `eq-unit-change-two-laws`, 그림 언어 `def-arrow-and-stack` `eq-stack-piercing-count`, 비스듬한 기저 `def-oblique-basis-components` `eq-oblique-vector-components` `eq-oblique-covector-components` `eq-basis-change-two-laws`, 축약 `thm-contraction-basis-independent` `eq-contraction-basis-independent`, 계량 `def-metric-lowering-machine` `eq-metric-from-basis` `eq-lowered-components-projection` `eq-inverse-metric-raising`, 민코프스키 `eq-minkowski-lowered-time-sign` `thm-minkowski-stack-reflection` `eq-covariant-momentum-components` `eq-observer-measured-energy` `ex-photon-energy-observer`, 부호 옮기기 `thm-signature-translation-rules` `eq-signature-translation-momentum`, 규칙 `thm-index-rules` `eq-lorentz-inverse-index-placement`
- **대표 계산**: 비스듬한 기저 하나에서 두 가지 성분, 계량, 축약을 모두 숫자로 · 부스트된 축이 \(\eta\)로 정규직교임을 성분으로 · 같은 4-운동량을 두 부호 관례로
- **손 계산·코드**:
  - `calc-oblique-basis-components`(\(\mathbf e_1 = (2, 0)\), \(\mathbf e_2 = (1, 1)\). \(g_{ij} = \begin{pmatrix}4&2\\2&2\end{pmatrix}\), \(g^{ij} = \begin{pmatrix}\tfrac12&-\tfrac12\\-\tfrac12&1\end{pmatrix}\), 쌍대 기저 \(\boldsymbol\theta^1 = (\tfrac12, -\tfrac12)\), \(\boldsymbol\theta^2 = (0, 1)\). \(V = (3, 1)\)이면 \(V^i = (1, 1)\), \(V_i = (6, 4)\), \(V_iV^i = 10\). \(\omega = \mathrm d(x + 2y)\)이면 \(\omega_i = (2, 3)\), \(\omega(V) = 5\), 올린 성분 \(\omega^i = (-\tfrac12, 2)\)는 화살표 \((1, 2)\)) → `code-oblique-basis-einsum`(기저 행렬에서 \(g\), \(g^{-1}\), 두 성분을 `einsum`으로. 넓히기: 난수 기저 여럿에서 \(\omega_iV^i\)와 \(g_{ij}V^iV^j\)가 같고 \(\sum_iV^iW^i\)는 다름. 기저를 \(\tfrac1{100}\)배 했을 때 두 성분의 배율 100과 \(\tfrac1{100}\))
  - `calc-boosted-axes-minkowski`(\(\beta = \tfrac35\), \(\gamma = \tfrac54\). \((t, x)\) 성분으로 \(\mathbf e'_0 = (\tfrac54, \tfrac34)\), \(\mathbf e'_1 = (\tfrac34, \tfrac54)\). \(\eta(\mathbf e'_0, \mathbf e'_0) = -1\), \(\eta(\mathbf e'_0, \mathbf e'_1) = 0\), \(\eta(\mathbf e'_1, \mathbf e'_1) = 1\). 종이 위의 유클리드 각은 \(\cos = \tfrac{15}{17}\). 질량 1인 입자 \(p^\mu = (\tfrac54, \tfrac34)\): \(p_\mu = (-\tfrac54, \tfrac34)\), \(p_\mu p^\mu = -1\), 정지한 관측자가 재는 에너지 \(\tfrac54\), 함께 움직이는 관측자는 1, 프라임 기저의 아래 성분 \(p'_\mu = (-1, 0)\). 빛 \(p^\mu = E(1, 1)\)을 \(\beta = \tfrac35\)로 멀어지는 관측자가 재면 \(E/2\)(전자기학 11장 `eq-doppler-shift`의 인자 \(\tfrac12\)과 같음). \((+,-,-,-)\)에서는 \(p_\mu = (\tfrac54, -\tfrac34)\), \(p_\mu p^\mu = +1\)) → `code-minkowski-lowering`(4×4로 넓혀 임의 방향 부스트에서 \(\Lambda^{\mathsf T}\eta\Lambda = \eta\), \(p_\mu U^\mu\)의 불변, 아래 지수 성분이 \((\Lambda^{-1})^{\mathsf T}\)로 변함. 두 부호 관례의 결과를 나란히 찍어 재는 값이 같음을 확인)
- **그림**(5~6개): 1-1 같은 변위와 같은 등온선을 m 눈금과 cm 눈금으로, 1-2 화살표가 묶음을 뚫는 수, 1-3 비스듬한 격자의 평행사변형 분해와 기저가 뚫는 선, 1-4 \(V\)에 짝지은 묶음(유클리드: 수직), 1-5 민코프스키에서 짝지은 묶음(빛원뿔에 대한 반사, 동시선), 1-6 부스트된 축과 그 쌍대 묶음. 1-3, 1-5 뒤에 `<!-- sim: oblique-axes -->`(7절)
- **증명 수준**: B·C 없음. 정리는 셋뿐이고 모두 두세 줄의 대수입니다
- **예제·문제의 방향**: 극좌표 기저 \(\partial_r\), \(\partial_\phi\)에서 같은 연습(대학원 수리 6장 `ex-gradient-vector-polar`와 대조), 결정의 역격자가 쌍대 기저라는 것(학부 22장 `ex-reciprocal-lattice` 링크), 파동 벡터 \(k_\mu\)가 본래 아래 지수인 까닭, \(F_{\mu\nu}\)에서 \(F^{0i}\)와 \(F_{0i}\)의 부호(전자기학 12장 `eq-field-tensor-components` 링크), \(\partial^\mu = (-\partial_t, \nabla)\). 부호 옮기기 문제: \((+,-,-,-)\)로 쓴 디랙 방정식 \((i\gamma^\mu\partial_\mu - m)\psi = 0\)과 이 서재의 \((-i\gamma^\mu\partial_\mu + m)\psi = 0\)(대학원 수리 5장 `eq-dirac-equation`)의 대응. `[코드]` `einsum`으로 \(T^{\mu\nu}\)의 지수 하나와 둘을 내리고 대각합 셋(\(T^\mu{}_\mu\), \(\sum T^{\mu\mu}\), \(\sum T_{\mu\mu}\))을 부스트 전후로 비교. (→ 『양자장론』) 운동량 공간의 \(k\cdot x\)와 \(k^2 = -m^2\)
- **경계**: 로런츠 변환을 유도하지 않습니다(전자기학 11장 링크). 일반 차수 텐서의 변환 법칙과 텐서장은 2장과 4장. 굽은 공간과 좌표 기저의 일반론은 대학원 수리 6장 링크. 이 장의 예는 2차원(6절은 1+1차원)이 기본이고, 4차원은 코드와 7·8절에서만 씁니다
- **증명·유도 중심**: 아니오
- **기준 장으로서 정할 것**: 10-3절

#### 02 시공간과 로런츠 대칭

- **절**: 특수상대론 한 절 요약 · 간격과 인과 구조 · 관측자와 측정 · 시공간의 텐서 · 가속하는 관측자와 린들러 좌표 · 먼지와 완전 유체 · 보존 법칙과 유체의 방정식 · 푸앵카레 대칭과 보존량
  1. 요약: `box math` 하나와 표 하나로 전자기학 11장(공준, 로런츠 변환, 4-벡터, 4-운동량)을 다시 적고 \(c = 1\)로 넘어옴
  2. 간격의 부호에 따른 분류, 빛원뿔, 인과의 순서가 관측자에 무관한 조건, **시간꼴 곡선 가운데 직선의 고유 시간이 가장 길다**(쌍둥이)
  3. 관측자 \(U^\mu\), 사영 \(P_{\mu\nu}\), 재는 에너지·운동량·전기장 \(E_\mu = F_{\mu\nu}U^\nu\)
  4. \((k, l)\)형 텐서의 변환, 대칭·반대칭, \(\varepsilon_{\mu\nu\rho\sigma}\), \(F_{\mu\nu}\)가 첫 반대칭 텐서
  5. 일정한 고유 가속도 → 린들러 좌표 \(ds^2 = -(1 + g_{\mathrm n}\tilde x)^2d\tilde t^2 + d\tilde x^2\)(좌표 글자는 \(\tilde t\), \(\tilde x\). \(\xi\), \(\eta\)는 킬링 벡터와 계량의 글자라 쓰지 않음), 지평선 \(\tilde x = -1/g_{\mathrm n}\), 가속계의 시계
  6. 입자 무리에서 먼지 \(T^{\mu\nu} = \rho U^\mu U^\nu\), 완전 유체 \(T^{\mu\nu} = (\rho + p)U^\mu U^\nu + p\eta^{\mu\nu}\), 상태 방정식
  7. \(\partial_\mu T^{\mu\nu} = 0\)에서 연속 방정식과 상대론적 오일러 방정식, 뉴턴 극한
  8. 민코프스키의 킬링 벡터 10개, \(P^\mu\)와 \(J^{\mu\nu}\)
- **선수 장**: **01**. 전자기학 11·12·13, 대학원 수리 5는 링크
- **`id`**: 요약 `math-special-relativity-summary`, 인과 `def-causal-classification` `thm-proper-time-maximal` `eq-proper-time-functional`, 관측자 `def-observer-projection` `eq-observer-decomposition` `eq-observer-electric-field`, 텐서 `def-lorentz-tensor` `eq-lorentz-tensor-transformation`, 린들러 `def-rindler-coordinates` `eq-rindler-metric` `eq-rindler-horizon`, 유체 `def-dust-stress-energy` `eq-dust-stress-energy` `def-perfect-fluid` `eq-perfect-fluid-stress-energy` `def-equation-of-state`, 보존 `eq-flat-stress-energy-conservation` `thm-relativistic-fluid-equations` `eq-relativistic-euler`, 대칭 `thm-poincare-conserved-charges` `eq-minkowski-killing-vectors`
- **대표 계산**: 쌍둥이의 고유 시간을 작용 \(-m\int d\tau\)의 변분으로 · 완전 유체의 \(T^{\mu\nu}\)를 부스트 · \(\partial_\mu T^{\mu\nu} = 0\)을 \(U\) 방향과 수직 방향으로 사영
- **손 계산·코드**: `calc-perfect-fluid-boost`(정지 틀 \(T^{\mu\nu} = \operatorname{diag}(\rho, p, p, p)\)를 \(\beta = \tfrac35\)로 움직이는 틀에서: \(T^{00} = \tfrac{25\rho + 9p}{16}\), \(T^{0x} = \tfrac{15}{16}(\rho + p)\), \(T^{xx} = \tfrac{9\rho + 25p}{16}\). 복사 \(p = \rho/3\): \(\tfrac74\rho\), \(\tfrac54\rho\), \(\tfrac{13}{12}\rho\). 대각합 \(T^\mu{}_\mu = -\rho + 3p\)는 불변) → `code-perfect-fluid-boost`(일반 방향의 부스트, \(T^{\mu\nu}U_\nu = -\rho U^\mu\)로 \(\rho\)와 \(U\)를 되찾는 고윳값 문제, 먼지 입자 무리의 합으로 \(T^{\mu\nu}\)를 만들어 비교) · `calc-rindler-horizon`(고유 가속도 \(g_{\mathrm n}\): 지평선까지의 거리 \(c^2/g_{\mathrm n} = 9.1648\times10^{15}\) m = 0.9687 광년. 쌍곡선 운동은 전자기학 11장 `calc-hyperbolic-travel`을 링크) → 짝 코드는 두지 않고 예제로 써도 됨(그러면 `calc-` 대신 `ex-rindler-horizon`으로 하고 보고서에 적음)
- **증명 수준**: C — 인과 구조의 일반론(`black-holes` 2장), 점성이 있는 유체
- **예제·문제의 방향**: 빛꼴 좌표 \(u = t - x\), \(v = t + x\)에서 \(\eta\)의 성분, 진공 에너지 \(T^{\mu\nu} = -\rho_\Lambda\eta^{\mu\nu}\)(\(p = -\rho\). 6장 4절이 씀), 전자기장의 \(T^{\mu\nu}\)가 무대각합인 것(전자기학 13장 `eq-stress-energy-traceless`)과 복사의 \(p = \rho/3\), 음속 \(c_s^2 = dp/d\rho\). 부호 옮기기: \((+,-,-,-)\)의 완전 유체 식. `[코드]` 쌍둥이의 세계선 여럿의 고유 시간. (→ 『양자장론』 1장) \(T^{\mu\nu}\)와 병진 대칭
- **경계**: 로런츠 변환의 유도와 운동학은 전자기학 11장. 로런츠 군의 표현은 대학원 수리 5장. 린들러 좌표의 온도(운루)는 `black-holes` 5장. 굽은 시공간의 텐서장은 4장
- **증명·유도 중심**: 아니오

### 2부 휘어진 시공간의 기하

#### 03 등가 원리

- **절**: 관성 질량과 중력 질량 · 자유 낙하하는 상자와 등가 원리 · 중력 적색편이 · 가속 좌표에서 약한 중력장의 계량으로 · 빛의 휨: 등가 원리가 주는 절반 · 조석력: 등가 원리가 닿지 않는 곳 · 중력은 왜 시공간의 기하인가
- **선수 장**: **02**(린들러 좌표). 전자기학 11은 링크
- **`id`**: 공준 `post-equivalence-principle`. `def-weak-equivalence-principle` `eq-eotvos-parameter`, `thm-gravitational-redshift` `eq-gravitational-redshift-weak`, `eq-weak-field-g00`, `eq-light-bending-equivalence`, `def-newtonian-tidal-tensor` `eq-newtonian-tidal-tensor`, `def-local-inertial-frame-physical`
- **대표 계산**: 가속하는 로켓의 위아래 시계(도플러로) · 린들러 계량을 \(g_{\mathrm n}\xi \ll 1\)에서 \(g_{00} = -(1 + 2\Phi)\)로 · 자유 낙하하는 상자 안 두 입자의 상대 가속도
- **손 계산·코드**: `calc-gps-clock-rates`(꿰는 예 C의 GPS 줄: +45.72, −7.21, +38.50 μs/일, 11.54 km/일. 파운드-레브카의 \(2.4551\times10^{-15}\)) → `code-gps-clock-rates`(1차 어림과 슈바르츠실트의 정확한 꼴 \(d\tau/dt = \sqrt{1 - 3GM/(rc^2)}\)(원 궤도), \(\sqrt{1 - 2GM/(Rc^2)}\)(지표)을 비교. 두 효과가 지워지는 반지름 \(\tfrac32R_\oplus = 9556.5\) km. 정확한 꼴은 9장의 결과를 미리 쓰는 것이라고 밝힘) · `calc-tidal-acceleration-earth`(지표에서 세로로 1 m 떨어진 두 입자의 상대 가속도 \(3.08\times10^{-6}\) m/s². 달이 지구에 주는 조석 가속도 \(2GM_{\text{달}}R_\oplus/d^3 = 1.100\times10^{-6}\) m/s², 태양 \(5.051\times10^{-7}\) m/s²(달의 \(GM = 4.9028\times10^{12}\) m³/s², 거리 \(3.844\times10^8\) m는 확인 필요))
- **증명 수준**: C — 강한 등가 원리, 노르트베트 효과
- **예제·문제의 방향**: MICROSCOPE의 \(\eta\)(1-5절의 값), 엘리베이터 안의 빛, 적색편이를 에너지 보존으로 얻는 논증과 그 한계, 태양 표면의 적색편이. (→ 4장) \(g_{00}\)만으로 뉴턴 극한이 나옴
- **경계**: 계량과 측지선의 수학은 4장. 이 장은 "왜 계량인가"까지. 빛의 휨의 나머지 절반은 9장과 12장. 실험값은 1-5절에서 확인한 것만 숫자로 적습니다
- **증명·유도 중심**: 아니오

#### 04 계량과 공변 미분

- **절**: 계량이 재는 것 · 크리스토펠 기호를 얻는 법 · 측지선과 뉴턴 극한 · 국소 관성계 · 공변 미분과 최소 결합 · 공변 발산과 보존 법칙 · 대칭과 보존량 · 굽은 시공간의 스칼라 장과 맥스웰 방정식
- **선수 장**: **03**. 대학원 수리 6·8, 학부 21·22는 링크
- **`id`**: `eq-curved-proper-time` `eq-proper-volume-element`, `thm-christoffel-from-geodesic-lagrangian` `eq-geodesic-lagrangian`, `thm-newtonian-limit-geodesic` `eq-newtonian-limit-geodesic`, `math-normal-coordinates-summary` `def-local-inertial-coordinates`, `def-minimal-coupling` `eq-minimal-coupling-rule`, `eq-divergence-sqrt-g` `eq-curved-stress-energy-conservation`, `thm-killing-conserved-quantity` `eq-killing-conserved-quantity` `eq-static-observer-redshift`, `eq-curved-klein-gordon` `eq-curved-maxwell-equations`
- **대표 계산**: 측지선 라그랑지안 \(\tfrac12g_{\mu\nu}\dot x^\mu\dot x^\nu\)의 오일러-라그랑주 식에서 \(\Gamma\)를 읽기 · 약한 장에서 \(\Gamma^i_{tt} = \partial_i\Phi\)이고 \(d^2x^i/dt^2 = -\partial_i\Phi\) · \(\nabla_\mu V^\mu = \tfrac{1}{\sqrt{-g}}\partial_\mu(\sqrt{-g}V^\mu)\)
- **손 계산·코드**: `calc-flrw-christoffel`(꿰는 예 B의 \(\Gamma^t_{ij} = a\dot a\delta_{ij}\), \(\Gamma^i_{tj} = (\dot a/a)\delta^i{}_j\)를 라그랑지안에서) → `code-christoffel-from-metric`(SymPy로 계량에서 \(\Gamma\)를 만드는 함수. 극좌표 \(\Gamma^r_{\phi\phi} = -r\), \(\Gamma^\phi_{r\phi} = 1/r\)와 FLRW를 `assert`. 넓히기: 슈바르츠실트 \(\Gamma^r_{tt} = GM(r - 2GM)/r^3\). **이 함수의 꼴이 뒤 장 코드의 본보기**) · `calc-weak-field-geodesic`(\(ds^2 = -(1 + 2\Phi)dt^2 + (1 - 2\Phi)d\mathbf x^2\)에서 \(\Gamma^i_{tt} = \partial_i\Phi\)) → `code-geodesic-integration`(약한 장의 측지선을 `solve_ivp`로 적분해 뉴턴 궤도와 비교. 기획 때 계산하지 않음. 집필자가 값을 정하고 보고)
- **증명 수준**: 링크 — 레비치비타 접속의 유일성, 정규 좌표(대학원 수리 8장 `thm-levi-civita` `thm-normal-coordinates`)
- **예제·문제의 방향**: 구면 위 대원(학부 21장 `ex-sphere-geodesic` 링크), 린들러 좌표의 측지선이 직선이라는 것, 정적 계량에서 \(E = -p_\mu\xi^\mu\)와 적색편이 \(\omega \propto 1/\sqrt{-g_{tt}}\), 등각 결합 \(\xi R\varphi^2\)가 공준 1에서 정해지지 않는다는 것. (→ 9장) 슈바르츠실트의 보존량. (→ 『점근적 안전성과 양자 중력』 1장) 굽은 공간의 스칼라 장
- **경계**: 접속의 정의, 변환 법칙, 평행 이동의 수학은 대학원 수리 8장 링크(`box math`로 다시 적음). 이 장은 로런츠 부호의 예와 물리. 곡률은 5장
- **증명·유도 중심**: 아니오

#### 05 곡률

- **절**: 조석력에서 곡률로 · 리만 텐서: 대칭과 성분의 수 · 측지선 편차 · 리치 텐서, 스칼라 곡률, 바일 텐서 · 비앙키 항등식과 아인슈타인 텐서 · 곡률을 실제로 계산하는 법 · 최대 대칭 공간 · 곡률의 2차 불변량과 가우스-보네 밀도
- **선수 장**: **04**. 대학원 수리 8은 링크
- **`id`**: `math-riemann-tensor-summary`, `thm-riemann-component-count` `eq-riemann-component-count`, `thm-geodesic-deviation` `eq-geodesic-deviation`, `eq-ricci-weyl-decomposition`, `def-einstein-tensor` `eq-einstein-tensor` `thm-einstein-tensor-divergence`, `eq-conformal-flat-curvature`, `def-de-sitter-hyperboloid` `eq-de-sitter-hyperboloid` `eq-maximally-symmetric-lorentzian`, `def-curvature-quadratic-invariants` `eq-gauss-bonnet-density` `eq-weyl-squared-4d` `eq-maximally-symmetric-quadratic-invariants` `eq-schwarzschild-kretschmann`
- **대표 계산**: 측지선 편차 \(\dfrac{D^2S^\mu}{d\tau^2} = R^\mu{}_{\nu\rho\sigma}U^\nu U^\rho S^\sigma\) · 성분의 수 \(d^2(d^2 - 1)/12\)(2, 3, 4, 5차원에서 리만 1, 6, 20, 50, 리치 3, 6, 10, 15, 바일 0, 0, 10, 35) · 쌍곡면 \(-X_0^2 + X_1^2 + \cdots + X_4^2 = r_0^2\)의 유도 계량이 더시터르
- **손 계산·코드**: `calc-sphere-geodesic-deviation`(단위 구에서 나란히 출발한 대원의 간격 \(\cos s\). 지구에서 1 km 떨어져 1000 km를 가면 0.98771 km. 슈바르츠실트의 조석 성분 \(+2GM/r^3\), \(-GM/r^3\)(꿰는 예 C)) → `code-riemann-from-metric`(4장의 함수에 리만, 리치, \(R\)을 더함. \(S^2\)의 \(R = 2/r_0^2\)로 부호를 `assert`. 넓히기: 슈바르츠실트 \(R_{\mu\nu} = 0\)과 \(48G^2M^2/r^6\)) · `calc-s4-quadratic-invariants`(꿰는 예 A의 2차 불변량. 일반 \(d\)의 최대 대칭 공간: \(R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma} = \dfrac{2R^2}{d(d-1)}\), \(R_{\mu\nu}R^{\mu\nu} = \dfrac{R^2}{d}\), \(E_4 = \dfrac{(d-2)(d-3)}{d(d-1)}R^2\)) → `code-curvature-invariants`(\(S^2\times S^2\)(반지름 \(a\), \(b\)): \(R = 2/a^2 + 2/b^2\), \(E_4 = 8/(a^2b^2)\), \(C^2 = \dfrac{4(a^2 + b^2)^2}{3a^4b^4}\), \(\displaystyle\int\sqrt g\,E_4 = 128\pi^2 = 32\pi^2\cdot4\)가 \(a\), \(b\)에 무관. 4차원 기호 계산은 느리므로 4-2절 규칙 8을 지킴)
- **증명 수준**: 링크 — 리만 텐서의 대칭, 비앙키 항등식, 최대 대칭 공간의 분류(대학원 수리 8장 `thm-riemann-symmetries` `thm-bianchi-identities` `thm-maximally-symmetric`). B — 가우스-보네-천 정리(4차원에서 \(\int\sqrt g\,E_4 = 32\pi^2\chi\). 두 예에서 값을 확인)
- **예제·문제의 방향**: 2차원과 3차원에서 리만이 리치로 정해짐(대학원 수리 8장 `prob-low-dimension-curvature` 링크), 등각으로 평평한 계량의 곡률(`prob-conformal-curvature` 링크), 반더시터르와 쌍곡 공간, 더시터르의 킬링 벡터 10개. 부호 옮기기: 리만 텐서의 부호가 반대인 글의 열핵 계수를 이 책의 부호로. (→ 『점근적 안전성과 양자 중력』 11장) \(R^2\), \(C^2\), \(E_4\)로 쓴 작용
- **경계**: 리만 텐서의 정의와 대칭의 증명, \(S^2\)·\(S^n\)의 곡률 계산은 대학원 수리 8장. 카르탕 방법은 8장. 더시터르의 좌표들과 물리는 6장 5절과 11장 7절
- **증명·유도 중심**: 아니오

### 3부 아인슈타인 방정식

#### 06 아인슈타인 방정식

- **절**: 장 방정식이 갖추어야 할 것 · 아인슈타인 방정식과 뉴턴 극한 · 이 꼴은 얼마나 유일한가 · 우주 상수와 진공 에너지 · 진공 해: 더시터르와 반더시터르 · 방정식의 구조: 자유도와 구속 · 에너지 조건 · \(d\)차원과 단위
- **선수 장**: **05**. 02(유체의 \(T^{\mu\nu}\))
- **`id`**: 공준 `post-einstein-equation`(`data-n="2"`). `eq-einstein-equation` `eq-einstein-equation-trace-reversed`, `thm-newtonian-limit-coupling` `eq-newtonian-limit-poisson`, `thm-lovelock-uniqueness`, `def-cosmological-constant` `eq-vacuum-energy-density`, `eq-lambda-vacuum-curvature` `eq-de-sitter-static-patch`, `thm-einstein-constraint-equations` `eq-gravity-degrees-of-freedom`, `def-energy-conditions`, `eq-newton-constant-dimension` `eq-einstein-equation-d-dimensions` `eq-planck-scales`
- **대표 계산**: \(T_{\mu\nu} \propto R_{\mu\nu}\)가 안 되는 까닭(발산)에서 \(G_{\mu\nu}\)로 · 약한 정적 장에서 \(R_{00} = \nabla^2\Phi\)를 얻어 비례 상수를 \(8\pi G\)로 · \(G_{0\mu}\)에 시간의 2차 미분이 없음
- **손 계산·코드**: `calc-newtonian-limit-coupling`(5-1절의 점검 값: \(R_{00} = \nabla^2\Phi\), \(G_{00} = 2\nabla^2\Phi\). 대각합을 뒤집은 꼴 \(R_{\mu\nu} = 8\pi G(T_{\mu\nu} - \tfrac12Tg_{\mu\nu}) + \Lambda g_{\mu\nu}\). \(d\)차원: \(R_{\mu\nu} = 8\pi G\big(T_{\mu\nu} - \tfrac{1}{d-2}Tg_{\mu\nu}\big) + \tfrac{2\Lambda}{d-2}g_{\mu\nu}\), 계량 \(-(1 + 2\Phi)dt^2 + (1 - \tfrac{2\Phi}{d-3})d\mathbf x^2\)에서 \(R_{00} = \nabla^2\Phi\), \(G_{00} = \tfrac{d-2}{d-3}\nabla^2\Phi\)이므로 \(\nabla^2\Phi = 8\pi G\tfrac{d-3}{d-2}\rho\). \(d = 3\)이면 우변이 0) → `code-einstein-tensor-check`(5장의 함수에 \(G_{\mu\nu}\)를 더해 약한 장의 1차 항을 확인. 넓히기: 더시터르 정적 조각에서 \(G_{\mu\nu} + \Lambda g_{\mu\nu} = 0\)과 \(R = 4\Lambda\), 진공에서 \(R = \tfrac{2d}{d-2}\Lambda\)를 \(d = 3, 4, 5\)의 구면 꼴 계량으로) · `calc-vacuum-energy-numbers`(1-5절의 플랑크 값 \(H_0 = 67.4\) km/s/Mpc, \(\Omega_m = 0.315\), 평평함을 넣어: \(\Lambda = 3\Omega_\Lambda H_0^2/c^2 = 1.0909\times10^{-52}\) m⁻², \(\rho_\Lambda = 5.845\times10^{-27}\) kg/m³, \(\rho_\Lambda^{1/4} = 2.24\) meV, \(\Lambda\ell_{\mathrm P}^2 = 2.85\times10^{-122}\), \(\sqrt{3/\Lambda} = 1.6583\times10^{26}\) m = 17.53 기가광년. 플랑크 눈금은 5-2절)
- **증명 수준**: B — 러브록 정리(4차원에서 계량과 그 2차 미분까지로 만든, 발산이 0인 대칭 텐서는 \(G_{\mu\nu}\)와 \(g_{\mu\nu}\)의 조합뿐). 출처는 집필자가 확인. C — 초기값 문제의 잘 놓임, 에너지 조건의 위반 예
- **예제·문제의 방향**: 먼지 구름의 \(\nabla_\mu T^{\mu\nu} = 0\)이 측지선 운동을 줌, \(2 + 1\)차원에서 진공이면 평평함(자유도 0), 자유도 \(d(d-3)/2\)(3, 4, 5, 11차원에서 0, 2, 5, 44)를 세는 논증의 개요(12장에서 다시), 진공 에너지가 \(\Lambda\)에 더해짐. (→ 『점근적 안전성과 양자 중력』 9장) \(G\)와 \(\Lambda\)를 무차원으로 만드는 법(전자기학 16장 `eq-coupling-dimension-d` 링크)
- **경계**: 작용에서 얻는 유도는 7장. 해는 9~11장. 구속 조건의 해밀턴 꼴은 15장. 이 책은 \(G = 1\)로 두지 않는다는 것을 8절에서 밝힘
- **증명·유도 중심**: 아니오

#### 07 아인슈타인-힐베르트 작용

- **절**: 작용 원리와 부피 요소 · 곡률의 변분 · 아인슈타인-힐베르트 작용에서 장 방정식으로 · 경계 항 · 물질의 작용과 에너지-운동량 텐서 · \(f(R)\) 작용 · 곡률 제곱 항과 가우스-보네 · 유클리드 작용과 부호
- **선수 장**: **05**, **06**. 대학원 수리 7·18, 전자기학 13은 링크
- **`id`**: `eq-sqrt-g-variation` `eq-inverse-metric-variation`, `thm-palatini-identity` `eq-christoffel-variation` `eq-ricci-tensor-variation` `eq-ricci-scalar-variation`, `def-einstein-hilbert-action` `eq-einstein-hilbert-action` `thm-einstein-hilbert-variation`, `def-gibbons-hawking-york-term` `eq-gibbons-hawking-york-term`, `def-metric-stress-energy` `eq-metric-stress-energy` `ex-scalar-field-stress-energy` `eq-scalar-field-stress-energy` `ex-maxwell-metric-stress-energy` `thm-diffeomorphism-conservation`, `thm-f-of-r-field-equation` `eq-f-of-r-field-equation`, `thm-gauss-bonnet-no-contribution` `eq-gauss-bonnet-variation-tensor`, `def-euclidean-gravity-action` `eq-euclidean-einstein-hilbert` `eq-euclidean-rotation-rule` `eq-euclidean-s4-action`
- **대표 계산**: \(\delta\sqrt{-g} = -\tfrac12\sqrt{-g}\,g_{\mu\nu}\delta g^{\mu\nu}\) · \(\delta R_{\mu\nu} = \nabla_\lambda\delta\Gamma^\lambda_{\mu\nu} - \nabla_\nu\delta\Gamma^\lambda_{\lambda\mu}\) · \(g^{\mu\nu}\delta R_{\mu\nu}\)가 전미분 · \(f(R)\)에서 그 전미분이 \(f'\) 때문에 남아 \((g_{\mu\nu}\nabla^2 - \nabla_\mu\nabla_\nu)f'\)가 됨
- **손 계산·코드**: `calc-minisuperspace-action`(꿰는 예 B: \(\sqrt{-g}R\)의 분해, \(N\)으로 변분해 구속, \(a\)로 변분해 가속 방정식. 경계 항 \(\tfrac{1}{8\pi G}\oint(n\cdot n)\sqrt\gamma K\)가 전미분 항을 지움: \(\sqrt\gamma K = 3a^2\dot a/N\)) → `code-minisuperspace-variation`(SymPy로 \(N(t)\), \(a(t)\)의 계량에서 \(\sqrt{-g}R\)을 만들어 분해와 오일러-라그랑주 식을 확인. 넓히기: \(f = R^2\)에서 \(\delta S/\delta N = 2a^3E_{tt}\)) · `calc-euclidean-s4-action`(꿰는 예 A: \(S_{\mathrm E}(r_0)\), 정류점, \(-3\pi/(G\Lambda)\). 가우스-보네 항 \(\int\sqrt g\,E_4\)는 \(S^4\)에서 \(64\pi^2\), \(S^2\times S^2\)에서 \(128\pi^2\)로 반지름에 무관) → `code-gauss-bonnet-radius-independence`(두 공간에서 \(\int\sqrt g\,E_4\)를 기호 적분해 반지름으로 미분하면 0. 같은 코드로 \(\int\sqrt g\,R^2\)은 반지름에 기댐(\(S^4\): \(384\pi^2\), 반지름에 무관한 것은 4차원에서 눈금 불변이기 때문이라는 것을 함께 밝히고, \(S^2\times S^2\)에서 \(a/b\)에 기대는 것으로 구별: \(\int\sqrt g\,R^2 = 64\pi^2(a/b + b/a)^2\)))
- **기대 값의 주의**: `code-gauss-bonnet-radius-independence`의 \(384\pi^2\)와 \(64\pi^2(a/b + b/a)^2\)는 꿰는 예의 값에서 손으로 얻은 것입니다(\(\tfrac83\pi^2r_0^4\cdot144/r_0^4\), \(16\pi^2a^2b^2(2/a^2 + 2/b^2)^2\)). 집필자가 코드로 확인합니다. 가우스-보네 텐서 \(H_{\mu\nu} = 2(RR_{\mu\nu} - 2R_{\mu\alpha}R^\alpha{}_\nu - 2R_{\mu\alpha\nu\beta}R^{\alpha\beta} + R_{\mu\alpha\beta\gamma}R_\nu{}^{\alpha\beta\gamma}) - \tfrac12g_{\mu\nu}E_4\)는 기획 때 일반 계량의 한 점에서 수치로 4차원에서 0(\(4\times10^{-16}\)), 5차원에서 0이 아님(0.155)을 확인했습니다. 이 수치 확인을 코드 상자에 넣으려면 60줄을 넘기 쉬우므로 본문에는 진술과 위의 반지름 논증만 둡니다
- **증명 수준**: B — 가우스-보네 항이 4차원에서 장 방정식에 기여하지 않음(위 수치 확인과 위상 불변량 논증), 경계 항의 일반 유도(미니슈퍼스페이스에서는 A). C — 유클리드 경로 적분과 등각 인자 문제(14장 7절에서 부호를 실제로 봄)
- **예제·문제의 방향**: 스칼라 장과 맥스웰 장의 \(T_{\mu\nu}\)를 계량 변분으로(전자기학 13장 `eq-maxwell-stress-energy`와 같은 텐서가 나옴), 미분동형 불변성에서 \(\nabla_\mu T^{\mu\nu} = 0\), \(f(R) = R - 2\Lambda\)로 되돌아가는지, 곡률이 상수인 해의 조건 \(Rf' = \tfrac d2f\)(4차원에서 \(Rf' = 2f\)), 그래서 4차원의 \(f = R^2\)에서는 \(R\)이 어떤 상수이든 아인슈타인 공간이 모두 진공 해. 부호 옮기기: 유클리드 작용의 전체 부호가 다른 글의 식을 옮기기. `[코드]` \(R_{\mu\nu}R^{\mu\nu}\) 작용의 미니슈퍼스페이스 변분. (→ 『점근적 안전성과 양자 중력』 7·11장) 근사(truncation)로 쓰는 작용들
- **경계**: 2차 변분은 14장. 1차 형식(팔라티니) 작용은 8장 5절. 경계 항을 쓴 엔트로피 계산은 10장 5절(B)과 `black-holes` 7장. 이 장의 이름 "팔라티니 항등식"은 \(\delta R_{\mu\nu}\)의 식이고, 접속을 독립 변수로 두는 변분과 구별해 적습니다
- **증명·유도 중심**: **예**

#### 08 사다리꼴 형식과 스피너

- **절**: 스피너에는 왜 사다리꼴이 필요한가 · 사다리꼴과 국소 로런츠 변환 · 스핀 접속과 카르탕 구조 방정식 · 곡률 2-형식으로 곡률 계산하기 · 1차 형식의 작용 · 굽은 시공간의 디랙 작용 · 디랙 연산자의 제곱 · 구면 위의 디랙 연산자
- **선수 장**: **05**, **07**. 대학원 수리 5·8·9는 링크. 양자역학 17은 링크만
- **`id`**: `def-lorentzian-tetrad` `eq-lorentzian-tetrad-metric`, `def-local-lorentz-transformation` `eq-tetrad-local-lorentz`, `math-cartan-structure-summary` `eq-lorentzian-structure-equations` `eq-spin-connection-antisymmetry`, `eq-flrw-spin-connection` `eq-curvature-two-form-components`, `def-first-order-gravity-action` `eq-tetrad-einstein-hilbert` `thm-first-order-torsion-free`, `def-curved-dirac-action` `eq-curved-dirac-action` `eq-curved-dirac-equation` `eq-lorentzian-spinor-derivative`, `thm-lichnerowicz-lorentzian` `eq-lichnerowicz-lorentzian`, `thm-dirac-spectrum-s4` `eq-dirac-spectrum-s4` `eq-dirac-heat-trace-s4`
- **대표 계산**: \(\mathrm de^a + \omega^a{}_b\wedge e^b = 0\)을 풀어 \(\omega\)를 읽기 · \(\omega\)로 변분하면 비틀림이 0 · \([\nabla_\mu, \nabla_\nu]\psi = -\tfrac14R_{ab\mu\nu}\gamma^a\gamma^b\psi\)에서 \((\gamma^\mu\nabla_\mu)^2 = -\nabla^2 + \tfrac14R\)
- **손 계산·코드**: `calc-flrw-cartan`(꿰는 예 B: \(\omega^i{}_0 = \dot a\,\mathrm dx^i\), \(R^i{}_0 = \mathrm d\omega^i{}_0 = \ddot a\,\mathrm dt\wedge\mathrm dx^i = (\ddot a/a)\,e^0\wedge e^i\), \(R^i{}_j = \omega^i{}_0\wedge\omega^0{}_j = \dot a^2\,\mathrm dx^i\wedge\mathrm dx^j\). 여기서 \(R_{tt} = -3\ddot a/a\), \(G_{tt} = 3\dot a^2/a^2\). 이 두 2-형식은 기획 때 손으로 얻었고 리치 성분이 꿰는 예 B와 맞는 것까지 확인) → `code-cartan-curvature-forms`(사다리꼴에서 \(\omega\)를 풀고 \(R^a{}_b\)를 만들어 좌표 성분으로 바꾼 뒤 5장의 함수와 비교. 넓히기: 슈바르츠실트. 대학원 수리 8장 `eq-static-spin-connection`과 대조) · `calc-dirac-heat-trace-s4`(꿰는 예 A: 고윳값과 겹침수에서 \(\operatorname{Tr}e^{s(\gamma_{\mathrm E}\cdot\nabla)^2}\)의 앞 두 항 \(\tfrac{2}{3s^2} - \tfrac{2}{3s}\)를 오일러-매클로린으로. 열핵 계수로는 \(\tfrac{\mathrm{Vol}}{16\pi^2s^2}\cdot4\,[1 + s(\tfrac R6 - \tfrac R4)]\)) → `code-dirac-heat-trace-s4`(`mpmath.nsum`으로 \(s = 0.02, 0.01, 0.005\)에서 1633.4559, 6600.1224, 26533.4556. 두 항을 뺀 나머지 0.12255, 0.12239, 0.12230) · 코드 셋째(선택) `code-spinor-connection-sign`(감마 행렬로 \(\{\gamma^a, \gamma^b\} = -2\eta^{ab}\), \([-\tfrac14\omega_{cd}\gamma^c\gamma^d, \gamma^a] + \omega^a{}_b\gamma^b = 0\), \(\gamma^\mu\gamma^\nu\gamma^a\gamma^bR_{ab\mu\nu} = -2R\). `data-check`는 `eq-lorentzian-spinor-derivative`)
- **증명 수준**: 링크 — 구조 방정식, 스피너 공변 미분의 유일성, 리히네로비츠 공식의 유클리드 꼴(대학원 수리 8장). B — \(S^4\) 위 디랙 스펙트럼(고윳값과 겹침수. 출처 Camporesi-Higuchi를 집필자가 열어 확인. 이 책은 열 대각합으로 검산). C — 비틀림이 있는 아인슈타인-카르탕 이론
- **예제·문제의 방향**: 2차원 구면의 디랙 연산자(대학원 수리 8장 `ex-dirac-sphere` 링크), 린들러 공간의 사다리꼴과 국소 부스트, 1차 형식 작용의 미분 형식 꼴 \(\propto\displaystyle\int\varepsilon_{abcd}\,e^a\wedge e^b\wedge R^{cd}\)(계수와 부호는 기획 때 확인하지 않음. 집필자가 FLRW에서 \(\int\sqrt{-g}R\)과 맞추어 정함), 등각 변환 아래 질량 없는 디랙 작용의 불변. 부호 옮기기: \(\{\gamma, \gamma\} = +2\eta\)(\(+,-,-,-\))로 쓴 스피너 접속을 이 책의 꼴로. (→ 『점근적 안전성과 양자 중력』 14장) 페르미온의 헤세 \(-\nabla^2 + R/4\)
- **경계**: 사다리꼴과 스핀 접속의 정의, 구조 방정식의 증명, 유클리드 스피너는 대학원 수리 8장. 이 장이 더하는 것은 로런츠 부호(\(\eta_{ab}\), 국소 로런츠 군), 작용, 디랙 장의 결합, \(S^4\). 게이지 장과 결합한 스피너는 다루지 않음(\(D_\mu = \partial_\mu - iA_\mu\)는 대학원 수리의 약속이라고 한 줄)
- **증명·유도 중심**: **예**

### 4부 해와 검증

#### 09 슈바르츠실트 해

- **절**: 구대칭 진공과 버코프 정리 · 슈바르츠실트 계량의 유도 · 보존량과 유효 퍼텐셜 · 입자의 궤도: 가장 안쪽 안정 원 궤도와 근일점 이동 · 빛의 궤도: 광자 구와 빛의 휨 · 샤피로 지연과 적색편이 · 별의 내부
- **선수 장**: **04**, **06**. 05. 대학원 수리 8은 링크
- **`id`**: `thm-birkhoff`, `def-schwarzschild-metric` `eq-schwarzschild-metric` `eq-schwarzschild-radius`, `eq-schwarzschild-conserved-quantities` `eq-schwarzschild-effective-potential` `eq-schwarzschild-orbit-equation`, `eq-isco-radius` `thm-perihelion-precession` `eq-perihelion-precession`, `eq-photon-sphere-radius` `eq-critical-impact-parameter` `thm-light-deflection` `eq-light-deflection`, `eq-shapiro-delay` `eq-schwarzschild-redshift`, `eq-tov-equation` `thm-buchdahl-bound`
- **대표 계산**: 대학원 수리 8장 `eq-static-ricci`에 \(R_{\mu\nu} = 0\)을 넣어 계량을 얻고 적분 상수를 뉴턴 극한으로 \(2GM\)에 맞춤 · 궤도 방정식 \(u'' + u = GM/\tilde L^2 + 3GMu^2\)(\(u = 1/r\))의 섭동 풀이 · 빛의 \(u'' + u = 3GMu^2\)
- **손 계산·코드**: `calc-mercury-precession`(꿰는 예 C: 42.98 각초/세기. ISCO의 값들) → `code-schwarzschild-orbits`(궤도 방정식을 `solve_ivp`로 적분해 근일점 사이의 각을 잼. \(GM = 1\), \(p = 1000\), \(e = 0.2\)(근일점 \(u = (1 + e)/p\)에서 출발): 수치 0.018993 rad, \(6\pi GM/p = 0.018850\). \(p = 100\): 0.204121과 0.188496) · `calc-light-deflection-sun`(1.7512 각초, 임계 충돌 매개변수 \(3\sqrt3GM\)) → `code-light-deflection-exact`(정확한 휨 각을 구적으로. \(b = 10, 100, 1000\,GM\): 0.590396, 0.041223, 0.004012 rad. 1차 \(4GM/b\): 0.4, 0.04, 0.004. 2차까지 \(4GM/b + \tfrac{15\pi}{4}(GM/b)^2\): 0.517810, 0.041178, 0.004012)
- **증명 수준**: B — 버코프 정리(시간에 기대는 구대칭 진공도 정적임. 정적인 경우는 A), 부흐달 한계 \(R_\star > \tfrac94GM\). 밀도가 일정한 별의 중심 압력 식은 기획 때 확인하지 않음(집필자가 TOV 적분으로 확인). C — 포스트뉴턴 매개변수
- **예제·문제의 방향**: 전자기학 2·3장의 "구 바깥에서는 전체 전하만 보인다"와 버코프 정리의 대응, 샤피로 지연 247.2 μs, 태양 표면의 적색편이, 묻기 그림(플램 포물면)과 그 한계. `[코드]` ISCO 바로 안쪽에서 출발한 궤도의 추락. (→ 10장) \(r = 2GM\)을 지나는 낙하
- **경계**: 지평선 안쪽과 좌표의 확장은 10장. 약한 장의 유도는 12장 5절. 실험값은 1-5절에서 확인한 것만 숫자로 적고, 나머지는 예측값과 "무엇을 시험했는지"만 적습니다
- **증명·유도 중심**: 아니오

#### 10 블랙홀 입문

- **절**: \(r = 2GM\)에서 일어나는 일 · 에딩턴-핀켈슈타인 좌표와 사건 지평선 · 크러스컬 좌표와 최대 확장 · 지평선 근처는 린들러 공간: 표면 중력 · 유클리드 슈바르츠실트와 호킹 온도 · 전하와 회전 · 블랙홀의 관측
- **선수 장**: **09**. 02(린들러), 07(유클리드 작용, 경계 항)
- **`id`**: `eq-schwarzschild-infall-proper-time`, `def-tortoise-coordinate` `eq-eddington-finkelstein-metric` `def-event-horizon-schwarzschild`, `eq-kruskal-coordinates` `eq-kruskal-metric`, `def-surface-gravity-static` `eq-surface-gravity-schwarzschild` `eq-near-horizon-rindler`, `thm-euclidean-schwarzschild-period` `eq-hawking-temperature` `eq-bekenstein-hawking-entropy`, `eq-reissner-nordstrom-metric` `eq-kerr-metric`, `eq-black-hole-shadow-size`
- **대표 계산**: 떨어지는 관측자의 고유 시간은 유한 · 지평선 근처에서 \(\rho^2 = 8GM(r - 2GM)\)로 바꾸면 린들러 · 유클리드 시간으로 돌리면 원뿔 특이점이 없으려면 주기가 \(8\pi GM\)
- **손 계산·코드**: `calc-infall-proper-time`(무한대에서 정지했다 떨어지면 \(r = 2GM\)에서 \(r = 0\)까지 \(\tfrac43GM\): 태양 질량이면 6.567 μs. 지평선 안에서 가능한 가장 긴 고유 시간 \(\pi GM\): 15.474 μs) → `code-infall-geodesic`(측지선을 에딩턴-핀켈슈타인 좌표에서 적분해 지평선을 매끄럽게 지남을 보이고 \(\tfrac43GM\)을 확인. 슈바르츠실트 시간 \(t\)는 발산. 기획 때 적분은 하지 않음) · `calc-hawking-temperature-solar`(\(\kappa = 1/(4GM)\): 태양 질량이면 \(c^4/(4GM) = 1.522\times10^{13}\) m/s². \(T_{\mathrm H} = \hbar c^3/(8\pi GMk_{\mathrm B}) = 6.1703\times10^{-8}\) K. 엔트로피 \(4\pi GM^2/(\hbar c) = 1.0489\times10^{77}\). M87*: 질량 \(6.5\times10^9M_\odot\), 거리 16.8 Mpc(확인 필요)이면 그림자 지름 \(2\sqrt{27}GM/(c^2D) = 39.7\) μas, \(r_{\mathrm s} = 128.3\) 천문단위. 관측된 고리 지름은 \(42 \pm 3\) μas)
- **증명 수준**: B — 유클리드 작용 \(S_{\mathrm E} = \beta M/2 = 4\pi GM^2\)에서 엔트로피 \(A/(4G)\)(경계 항과 평평한 공간의 빼기가 필요. 기획 때 계산하지 않음. 출처를 집필자가 확인), 유클리드 주기와 온도의 대응(통계역학의 진술을 빌림). C — 커 해, 라이스너-노르드스트룀의 인과 구조, 역학 법칙, 유일성 정리, 우주 검열
- **예제·문제의 방향**: 곡률 불변량이 지평선에서 유한, 지평선에서의 조석력이 질량이 클수록 작음, 더시터르 지평선의 표면 중력 \(1/r_0\)과 주기 \(2\pi r_0\)(꿰는 예 A), 라이스너-노르드스트룀의 두 지평선. (→ 『블랙홀』) 펜로즈 도형, 호킹 복사의 유도
- **경계**: 이 장은 입문입니다. 펜로즈 도형, 호킹 복사의 유도, 표면 중력의 일반 정의는 `black-holes`. 커 해는 계량을 적고 성질을 진술. 그림자와 고리의 관계는 단순하지 않다는 것을 한 문장으로 밝힘(관측된 고리 지름과 \(2\sqrt{27}GM/D\)를 같다고 쓰지 않음)
- **증명·유도 중심**: 아니오

#### 11 우주론

- **절**: 우주 원리와 FLRW 계량 · 프리드만 방정식 · 물질, 복사, 우주 상수 · 적색편이와 거리 · 지평선 · ΛCDM의 숫자 · 더시터르 공간과 유클리드 회전 · 가속 팽창과 급팽창
- **선수 장**: **05**, **06**. 02(완전 유체), 07(미니슈퍼스페이스)
- **`id`**: `def-flrw-metric` `eq-flrw-metric`, `thm-friedmann-equations` `eq-friedmann-constraint` `eq-friedmann-acceleration` `eq-flrw-fluid-continuity`, `eq-scale-factor-solutions`, `eq-cosmological-redshift` `eq-luminosity-distance`, `def-particle-horizon` `def-cosmological-event-horizon`, `eq-lcdm-age`, `def-de-sitter-spacetime` `eq-de-sitter-flat-slicing` `eq-de-sitter-global-slicing` `thm-euclidean-de-sitter-sphere` `eq-de-sitter-radius-lambda`, `eq-slow-roll-conditions`
- **대표 계산**: 꿰는 예 B의 \(G_{\mu\nu}\)에서 \(H^2 = \tfrac{8\pi G}{3}\rho - \tfrac{k}{a^2} + \tfrac\Lambda3\), \(\ddot a/a = -\tfrac{4\pi G}{3}(\rho + 3p) + \tfrac\Lambda3\) · \(\nabla_\mu T^{\mu\nu} = 0\)에서 \(\dot\rho + 3H(\rho + p) = 0\) · 더시터르의 전체 좌표 \(ds^2 = -dt^2 + r_0^2\cosh^2(t/r_0)\,d\Omega_3^2\)에서 \(t = -it_{\mathrm E}\)로 \(S^4\)
- **손 계산·코드**: `calc-lcdm-age`(평평하고 복사를 무시: \(H_0t_0 = \tfrac{2}{3\sqrt{\Omega_\Lambda}}\operatorname{arsinh}\sqrt{\Omega_\Lambda/\Omega_m}\). \(H_0 = 67.4\), \(\Omega_m = 0.315\): \(1/H_0 = 14.507\) Gyr, \(H_0t_0 = 0.95099\), \(t_0 = 13.796\) Gyr. 가속이 시작된 적색편이 \((2\Omega_\Lambda/\Omega_m)^{1/3} - 1 = 0.6323\), 물질과 \(\Lambda\)가 같아진 때 0.2956, 감속 변수 \(q_0 = \tfrac12\Omega_m - \Omega_\Lambda = -0.5275\), \(c/H_0 = 4448.0\) Mpc, 임계 밀도 \(8.5329\times10^{-27}\) kg/m³) → `code-friedmann-integration`(프리드만 방정식을 적분해 \(a(t)\)와 나이를 다시 얻고, 입자 지평선 \(3.2402\,c/H_0 = 47.01\) 기가광년과 사건 지평선 \(1.1497\,c/H_0 = 16.68\) 기가광년을 구적으로. 넓히기: \(\Omega_m\)을 바꾸어 나이의 변화) · `calc-de-sitter-euclidean`(꿰는 예 A: \(r_0 = \sqrt{3/\Lambda}\), 정적 조각의 유클리드 주기 \(2\pi r_0\), 평평한 자름 \(a = e^{t/r_0}\)에서 \(H = 1/r_0\). 관측된 \(\Lambda\)를 넣으면 \(r_0 = 1.6583\times10^{26}\) m, 지평선의 온도 \(\hbar c/(2\pi k_{\mathrm B}r_0) = 2.198\times10^{-30}\) K)
- **기대 값의 주의**: 위 숫자는 플랑크 2018 논문 **초록의 반올림한 값**을 넣은 것입니다. 논문의 표에 있는 더 긴 자릿수(기억으로는 \(H_0 = 67.36\), \(\Omega_m = 0.3153\). 확인 필요)를 넣으면 나이가 13.801 Gyr로 셋째 자리에서 달라집니다. 본문은 넣은 값을 밝히고, 복사를 무시했다는 것도 밝힙니다. 논문이 적은 나이와 직접 견주려면 집필자가 원문에서 값을 확인합니다
- **증명 수준**: B — 우주 원리에서 FLRW 계량으로(최대 대칭인 공간 단면. 대학원 수리 8장의 분류를 씀). C — 급팽창의 느린 굴림과 요동, CMB, 암흑 물질의 증거, 허블 상수의 불일치
- **예제·문제의 방향**: 물질만 있는 평평한 우주 \(a \propto t^{2/3}\), 복사 \(a \propto t^{1/2}\), 닫힌 먼지 우주의 사이클로이드, 밀너 우주가 민코프스키의 일부임, 더시터르의 세 자름(\(k = +1, 0, -1\))이 같은 공간, 적색편이를 킬링 벡터 없이 측지선으로. `[코드]` 광도 거리와 \(z\). (→ 『점근적 안전성과 양자 중력』 20장) \(G\)와 \(\Lambda\)가 눈금에 따라 달라지는 우주론
- **경계**: 섭동과 구조 형성은 하지 않음. 더시터르의 기하는 5장 7절, 해로서의 뜻은 6장 5절을 링크하고, 이 장은 좌표들과 유클리드 회전. 관측값은 1-5절에서 확인한 것만 숫자로
- **증명·유도 중심**: 아니오

### 5부 섭동과 중력파

#### 12 선형 중력

- **절**: 약한 장의 전개 · 게이지 변환 · 선형화된 아인슈타인 방정식과 피르츠-파울리 작용 · 조화 게이지와 파동 방정식 · 정적인 원천: 뉴턴 극한과 빛의 휨 · 자유도 세기 · 평면파와 가로-무대각합 게이지 · 전파 인자
- **선수 장**: **06**, **07**. 전자기학 1·9는 링크
- **`id`**: `def-metric-perturbation-flat` `eq-inverse-metric-first-order`, `thm-linearized-gauge-transformation` `eq-linearized-gauge-transformation`, `eq-linearized-riemann` `eq-linearized-einstein-tensor` `def-fierz-pauli-action` `eq-fierz-pauli-lagrangian`, `def-trace-reversed-perturbation` `eq-harmonic-gauge-condition` `eq-linearized-einstein-harmonic`, `eq-weak-field-metric-static` `thm-light-deflection-weak-field`, `thm-graviton-degrees-of-freedom` `eq-svt-decomposition-flat`, `def-transverse-traceless-gauge` `eq-tt-plane-wave`, `eq-de-donder-kinetic-operator` `eq-graviton-propagator-flat`
- **대표 계산**(식은 기획 때 로런츠 부호에서 확인):
  - \(G^{(1)}_{\mu\nu} = \tfrac12\big(-\partial^2h_{\mu\nu} + \partial_\mu\partial^\lambda h_{\lambda\nu} + \partial_\nu\partial^\lambda h_{\lambda\mu} - \partial_\mu\partial_\nu h - \eta_{\mu\nu}\partial^\alpha\partial^\beta h_{\alpha\beta} + \eta_{\mu\nu}\partial^2h\big)\)
  - \(\mathcal L = \dfrac{1}{64\pi G}\big[-\partial_\lambda h_{\mu\nu}\partial^\lambda h^{\mu\nu} + 2\partial_\mu h^{\mu\nu}\partial^\lambda h_{\lambda\nu} - 2\partial_\mu h^{\mu\nu}\partial_\nu h + \partial_\lambda h\,\partial^\lambda h\big]\). 오일러-라그랑주 식은 \(-\tfrac{1}{16\pi G}G^{(1)\mu\nu}\)이고, 원천 항 \(+\tfrac12h_{\mu\nu}T^{\mu\nu}\)를 더하면 \(G^{(1)}_{\mu\nu} = 8\pi GT_{\mu\nu}\)
  - 조화 게이지 \(\partial^\mu\bar h_{\mu\nu} = 0\)에서 \(\partial^2\bar h_{\mu\nu} = -16\pi GT_{\mu\nu}\)
  - 정적 먼지: \(h_{00} = -2\Phi\), \(h_{ij} = -2\Phi\delta_{ij}\)
  - 더돈더르 게이지의 운동 연산자는 \(K = \tfrac12(\mathbb 1 - \tfrac d2P)\)(\(P\)는 대각합으로의 사영 \(\tfrac1d\eta_{\mu\nu}\eta^{\rho\sigma}\))이고 그 역이 \(2\big[\tfrac12(\eta_{\mu\rho}\eta_{\nu\sigma} + \eta_{\mu\sigma}\eta_{\nu\rho}) - \tfrac{1}{d-2}\eta_{\mu\nu}\eta_{\rho\sigma}\big]\)
- **손 계산·코드**: `calc-linearized-static-source`(점질량의 \(h_{\mu\nu}\)와 빛의 휨 \(4GM/b\): 공간 성분 \(h_{ij}\)가 절반을 더함. 3장의 절반 값과 대조) → `code-linearized-einstein-check`(SymPy로 \(g = \eta + \varepsilon h\)의 아인슈타인 텐서를 \(\varepsilon\)로 미분해 위 \(G^{(1)}\)의 식과 비교. 성분 몇 개만 골라 3초 안에. 넓히기: 게이지 변환 \(h \to h + \partial\xi + \partial\xi\)에서 \(G^{(1)}\)이 불변, 선형화된 리만도 불변) · `calc-graviton-polarization-count`(\(d\)차원: 성분 \(\tfrac12d(d+1)\), 게이지 \(d\), 구속 \(d\), 남는 것 \(\tfrac12d(d-3)\). \(d = 3, 4, 5, 11\): 0, 2, 5, 44. \(z\)로 가는 평면파의 TT 성분 \(h_{xx} = -h_{yy} = h_+\), \(h_{xy} = h_\times\)) → `code-de-donder-propagator`(\(d = 4\)에서 10×10 행렬 \(K\)를 만들어 역행렬이 위 꼴인지 확인. 넓히기: \(d = 3, 5\), 그리고 게이지 고정 없이는 \(K\)에 0인 고윳값 \(d\)개가 있음)
- **증명 수준**: C — 질량 있는 중력자와 vDVZ 불연속, 비선형 완성의 유일성(도이저의 논증)
- **예제·문제의 방향**: 전자기학과의 대응표(\(A_\mu \leftrightarrow h_{\mu\nu}\), 로렌츠 게이지 ↔ 조화 게이지, \(F_{\mu\nu} \leftrightarrow R^{(1)}_{\mu\nu\rho\sigma}\)), 조화 게이지에 남는 게이지 자유, 회전하는 원천의 \(h_{0i}\)와 틀 끌림(진술), 운동량 공간에서 두 원천 사이의 교환 \(T_{\mu\nu}T'^{\mu\nu} - \tfrac{1}{d-2}TT'\)에서 빛의 휨의 인자 2. 부호 옮기기: \(g = \eta + \sqrt{32\pi G}\,h\)로 쓴 글의 라그랑지안. (→ 14장) 같은 전개를 굽은 배경에서. (→ 『양자장론』) 중력자
- **경계**: 굽은 배경과 2차 변분의 일반 꼴은 14장. 이 장은 평평한 배경, 로런츠 부호. 파동의 발생과 에너지는 13장. 윗줄은 \(\bar h_{\mu\nu}\)에만 씁니다(5-7절)
- **증명·유도 중심**: **예**

#### 13 중력파

- **절**: 중력파가 시험 입자에 하는 일 · 원천이 있는 풀이와 사중극 공식 · 중력파의 에너지 · 사중극 복사의 일률 · 쌍성: 궤도의 줄어듦과 처프 · 헐스-테일러 펄서 · 간섭계와 첫 검출
- **선수 장**: **12**. 05(측지선 편차). 전자기학 4·9·14는 링크
- **`id`**: `eq-tt-geodesic-deviation` `eq-gw-polarization-tensors`, `thm-quadrupole-formula` `eq-quadrupole-formula` `def-mass-quadrupole-moment`, `eq-isaacson-stress-energy`, `thm-quadrupole-radiated-power` `eq-quadrupole-radiated-power`, `eq-binary-gw-power` `def-chirp-mass` `eq-chirp-frequency-evolution` `eq-time-to-coalescence`, `eq-peters-period-decay`, `eq-interferometer-response`
- **대표 계산**: \(\bar h_{ij}(t, \mathbf x) = \dfrac{2G}{r}\ddot I_{ij}(t - r)\) · \(P = \dfrac G5\langle\dddot{\mathcal I}_{ij}\dddot{\mathcal I}_{ij}\rangle\) · 원 궤도 쌍성 \(P = \dfrac{32}{5}\dfrac{G^4}{c^5}\dfrac{m_1^2m_2^2(m_1 + m_2)}{a^5}\) · \(\dot f = \dfrac{96}{5}\pi^{8/3}\Big(\dfrac{G\mathcal M}{c^3}\Big)^{5/3}f^{11/3}\)
- **손 계산·코드**: `calc-hulse-taylor-decay`(질량 1.438과 1.390 \(M_\odot\)(초록의 값), 궤도 주기 0.322997448918일, 이심률 0.6171340(확인 필요): 처프 질량 \(1.2307\,M_\odot\), 이심률 인자 \(\big(1 + \tfrac{73}{24}e^2 + \tfrac{37}{96}e^4\big)(1 - e^2)^{-7/2} = 11.8568\), \(\dot P_b = -2.4021\times10^{-12}\). 지구-태양 원 궤도의 중력파 일률 196.3 W) → `code-binary-inspiral`(\(\dot f\)의 식을 적분해 병합까지 남은 시간의 닫힌 꼴 \(\tau = \tfrac{5}{256}(G\mathcal M/c^3)^{-5/3}(\pi f)^{-8/3}\)과 비교. \(\mathcal M = 30\,M_\odot\): 35 Hz에서 0.1704 s, 100 Hz에서 10.37 ms, 35 Hz부터의 파동 주기 수 \(\tfrac{1}{32\pi^{8/3}}(G\mathcal Mf/c^3)^{-5/3} = 9.54\)) · `calc-gw150914-strain`(정면으로 본 원 궤도, \(\mathcal M = 30\,M_\odot\), 410 Mpc: \(h = \tfrac{4}{D}(G\mathcal M/c^2)^{5/3}(\pi f/c)^{2/3}\)가 100 Hz에서 \(1.809\times10^{-21}\), 150 Hz에서 \(2.371\times10^{-21}\). 4 km 팔의 길이 변화 \(hL/2 = 4.74\times10^{-18}\) m. \(3M_\odot c^2 = 5.361\times10^{47}\) J)
- **기대 값의 주의**: GW150914의 처프 질량 \(30\,M_\odot\)은 어림으로 넣은 값입니다(초록의 질량 36과 29는 원천 틀의 값이고, 이 둘의 처프 질량은 약 28, 검출기 틀에서는 \(1 + z\)배). 사중극 어림의 진폭(\(1.8\)~\(2.4\times10^{-21}\))은 초록의 최대 변형 \(1.0\times10^{-21}\)과 크기만 같습니다(기울기, 편광, 병합 직전에는 어림이 깨짐). 본문은 "크기의 차수가 맞는다"까지만 말합니다
- **증명 수준**: B — 아이작슨의 평균으로 정의한 중력파의 에너지-운동량(게이지 불변인 것은 평균뿐), 이심률이 있는 궤도의 피터스 공식. C — 무른 중력자 정리와의 관계, 포스트뉴턴 보정
- **예제·문제의 방향**: 쌍극자 복사가 없는 까닭(운동량 보존. 전자기학 9장과 대조), 전자기학 4장의 \(Q_{ij}\)와 규격화 비교(5-7절), 도는 막대의 복사, 검출기의 안테나 무늬. `[코드]` 이심률에 따른 \(\dot P_b\). 부호·규격화 옮기기: \(Q_{ij} = 3\mathcal I_{ij}\)로 쓴 일률 식 \(\tfrac{G}{45}\langle\dddot Q_{ij}\dddot Q_{ij}\rangle\)
- **경계**: 파형의 병합 단계, 수치 상대론, 검출기의 잡음은 하지 않음. 관측값은 1-5절의 초록 값만 숫자로
- **증명·유도 중심**: 아니오

#### 14 배경 위의 섭동 전개

**『점근적 안전성과 양자 중력』 8장(아인슈타인-힐베르트 근사의 헤세)이 그대로 링크하는 장입니다.** 유클리드 부호로 씁니다. 모든 식은 5-7절에 있고, 그 식들은 기획 때 두 가지 독립된 방법으로 확인했습니다(9절). 집필자는 5-7절의 식을 **목표**로 삼아 유도하고, 다른 계수를 얻으면 본문을 맞추지 말고 보고합니다.

- **절**: 배경과 요동 · 크리스토펠 기호와 곡률의 전개 · 작용의 2차 변분 · 아인슈타인 배경과 구면 · 게이지 대칭, 게이지 고정, 유령 · 요크 분해 · 분해된 헤세: 블록, 영모드, 등각 인자 · \(f(R)\)의 2차 변분
  1. \(g = \bar g + h\)(\(h\)는 작지 않아도 되지만 전개는 \(h\)의 차수로), \(g^{\mu\nu} = \bar g^{\mu\nu} - h^{\mu\nu} + h^{\mu\lambda}h_\lambda{}^\nu - \cdots\), \(\sqrt g = \sqrt{\bar g}\big[1 + \tfrac12h + \tfrac18h^2 - \tfrac14h_{\mu\nu}h^{\mu\nu} + \cdots\big]\). 12장(평평한 배경, 로런츠 부호)과의 대응
  2. \(\delta\Gamma\)는 텐서. \(\delta R_{\mu\nu}\), \(\delta R\)(5-7절). 2차 항은 작용 안에서만 필요
  3. 2차 작용(5-7절의 큰 식)의 유도. 부분 적분과 \([\bar\nabla_\mu, \bar\nabla_\nu]\)의 교환에서 곡률 항이 나오는 자리를 모두 적음
  4. \(\bar R_{\mu\nu} = (\bar R/d)\bar g_{\mu\nu}\)를 넣고, 구면에서는 리만 텐서도 넣음. 리히네로비츠 라플라시안
  5. \(\delta h_{\mu\nu} = \mathcal L_\epsilon(\bar g + h)_{\mu\nu}\), 배경 게이지 고정 항 \(S_{\mathrm{gf}}\)(5-7절), 유령 연산자
  6. 요크 분해, 성분 사이의 직교, 노름과 야코비안, 빼야 하는 모드
  7. 블록(5-7절), 운동 방정식 위에서 \(\xi\)가 사라지고 스칼라가 \(s = h + \Delta\sigma\)로만 나타남, **등각 인자의 부호가 음**이라는 것, 게이지 고정 뒤의 대각화
  8. \(\delta^2\!\int\sqrt g\,f(R)\)의 재료와 구면 위의 결과(5-7절)
- **선수 장**: **07**, **12**. 05(최대 대칭 공간). 대학원 수리 6·18·21은 링크
- **`id`**: `def-background-fluctuation-split` `eq-inverse-metric-expansion` `eq-sqrt-g-expansion`, `eq-christoffel-first-variation` `eq-ricci-tensor-first-variation` `eq-ricci-scalar-first-variation`, `thm-einstein-hilbert-second-variation` `eq-einstein-hilbert-second-variation` `def-gravity-hessian`, `def-lichnerowicz-laplacian` `eq-lichnerowicz-laplacian` `eq-hessian-einstein-background`, `eq-background-gauge-transformation` `def-background-gauge-fixing` `eq-background-gauge-fixing` `eq-faddeev-popov-operator-gravity`, `def-york-decomposition` `eq-york-decomposition` `thm-york-decomposition-norms` `eq-york-decomposition-norms` `eq-york-jacobians` `eq-york-excluded-modes`, `thm-hessian-york-blocks` `eq-hessian-tt-block` `eq-hessian-vector-block` `eq-hessian-scalar-blocks` `eq-hessian-on-shell-scalar` `eq-hessian-gauge-fixed-blocks`, `thm-f-of-r-hessian-sphere` `eq-f-of-r-hessian-sphere`
- **대표 계산**: 5-7절의 식 전부. 요크 분해에 쓰는 교환 식(구면, 기획 때 손으로 유도하고 결과가 수치와 맞음): \(\bar\nabla^\mu(\bar\nabla_\mu\xi_\nu + \bar\nabla_\nu\xi_\mu) = -(\Delta - \tfrac{\bar R}{d})\xi_\nu\), \(\bar\nabla^\mu\big(\bar\nabla_\mu\bar\nabla_\nu - \tfrac1d\bar g_{\mu\nu}\bar\nabla^2\big)\sigma = -\tfrac{d-1}{d}\bar\nabla_\nu\big(\Delta - \tfrac{\bar R}{d-1}\big)\sigma\)
- **손 계산·코드**:
  - `calc-hessian-s4-lowest-modes`(꿰는 예 A의 마지막 줄: 단위 \(S^4\), 운동 방정식 위. TT 블록 \(\tfrac Z2(\Delta + 2)\). \(\ell = 2\)인 스칼라의 세 블록 \(-\tfrac98\), \(-\tfrac{45}4\), \(-\tfrac{225}2\)(\(Z\) 단위)와 게이지 방향에서의 0. \(s = h + \Delta\sigma\)로 쓴 값 \(-\tfrac9{16}Zs^2\)과의 일치(\((h, \sigma) = (1, 0)\)이면 \(s = 1\), \((0, 1)\)이면 \(s = 10\)). 상수 모드의 점검 \(3\pi\varepsilon^2/(G\Lambda)\)) → `code-hessian-blocks-symbolic`(SymPy로 5-7절의 블록 식을 \(d\)의 함수로 적고, \(f = Z(2\Lambda - R)\)를 \(f(R)\)의 블록에 넣어 같은지, 운동 방정식 위에서 \(\xi\xi\)가 0이고 게이지 방향이 영벡터인지, 더돈더르 게이지에서 \(h\sigma\)가 0인지 확인. 게이지 고정 항의 몫은 \(\chi_\nu = -(\Delta - \tfrac{\bar R}{d})\xi_\nu - \bar\nabla_\nu\big[\tfrac{d-1}{d}(\Delta - \tfrac{\bar R}{d-1})\sigma + \tfrac{\rho_{\mathrm{gf}}}{d}h\big]\)에서)
  - `calc-second-variation-flat-check`(배경이 평평하면 2차 작용이 \(\tfrac Z4\int[(\partial_\lambda h_{\mu\nu})^2 - 2(\partial^\mu h_{\mu\nu})^2 + 2\partial_\mu h^{\mu\nu}\partial_\nu h - (\partial_\mu h)^2]\), 곧 12장의 피르츠-파울리 작용의 유클리드 꼴) → `code-hessian-complex-step`(NumPy로 한 점에서 \(\sqrt g\,(G^{\mu\nu} + \Lambda g^{\mu\nu})\)를 \(g = \bar g + i\varepsilon h\)의 복소 스텝으로 선형화해, \(\delta R_{\mu\nu}\)의 식으로 만든 값과 비교. 기획 때는 2·3·4차원의 무작위 배경에서 차가 \(4\times10^{-15}\) 이하였음. 60줄 안에 넣으려면 2차원이나 대각 배경으로 줄임. 줄이기 어려우면 이 상자는 빼고 보고)
  - `code-york-scalar-block-numeric`(선택. 구면의 띠 조화 함수 하나로 \(h_{\mu\nu}\)를 만들어 작용을 직접 전개한 값과 블록 식을 비교. 기획 때 `mpmath`로 \(d = 3, 4, 5\), \(\ell = 2, 3\), \(f = 1, R, R^2, R^3\)에서 20자리까지 맞음. 브라우저에서 3초를 넘기면 넣지 않음)
  - Cadabra2 상자 `code-cadabra-metric-expansion`(`data-run="local"`. 4-2절의 조건. `data-check`는 `eq-inverse-metric-expansion eq-sqrt-g-expansion`)
- **\(f(R)\) 블록의 숫자**(단위 \(S^4\), \(\bar R = 12\), \(\ell = 2\)이면 \(\Delta = 10\). \(\tfrac12[\sigma\Gamma_{\sigma\sigma}\sigma + 2h\Gamma_{h\sigma}\sigma + h\Gamma_{hh}h]\)를 \((\sigma, h) = (1, 0), (0, 1), (1, 1)\)에서. 기획 때 직접 전개와 식 양쪽에서 얻음): \(f = 1\): \(-\tfrac{45}4\), \(\tfrac1{16}\), \(-\tfrac{179}{16}\). \(f = R\): \(-\tfrac{45}4\), \(\tfrac{15}{16}\), \(\tfrac{15}{16}\). \(f = R^2\): 3375, \(\tfrac{135}4\), \(\tfrac{16335}4\). \(f = R^3\): 106920, 918, 127278
- **증명 수준**: B — 요크 분해의 존재와 유일성(닫힌 다양체, 타원형 연산자의 풀림 조건. 이 책은 구면에서 조화 함수 전개로 보임), 유령 연산자의 유도(파데예프-포포프 방법의 진술을 빌리고 연산자만 계산. 5-7절의 "확인 필요"를 집필자가 확인). C — 배경장 방법과 배경 게이지 불변성, 등각 인자 문제의 처리
- **예제·문제의 방향**: 평평한 배경의 스칼라-벡터-텐서 분해(12장 6절)와 요크 분해의 대응, \(S^2\)에서는 TT 텐서가 없음, 킬링 벡터와 등각 킬링 벡터가 분해에서 빠지는 까닭(대학원 수리 6장 `prob-conformal-killing-york` 링크), 더돈더르 밖의 게이지(\(\rho_{\mathrm{gf}}\) 일반)에서 \(h\sigma\) 블록, 2차원에서 아인슈타인-힐베르트 작용의 2차 변분이 0이 되는 것. 부호 옮기기: 리만 텐서의 부호가 반대인 글의 리히네로비츠 연산자. `[코드]` \(d\)를 바꾸어 블록의 계수. (→ 『점근적 안전성과 양자 중력』 8·9·11장)
- **경계**: 대각합, 자름 함수, 열핵, β 함수는 하지 않음(`callout deep` 하나로 가리킴). 배경장 방법의 논의도 그 책. \(f(R)\)은 구면 위 결과까지. 윗줄은 배경의 양에만 씁니다
- **증명·유도 중심**: **예**

### 6부 해밀턴 형식

#### 15 ADM 형식

- **절**: 시공간을 자르기: 경과 함수와 이동 벡터 · 초곡면의 기하: 유도 계량과 외재 곡률 · 가우스-코다치 방정식 · 3+1로 쓴 작용 · 정준 운동량과 해밀토니안 · 구속 조건과 자유도 · 미니슈퍼스페이스 · ADM 에너지
- **선수 장**: **07**. 05, 06(구속), 12(자유도). 대학원 수리 6은 링크
- **`id`**: `def-foliation-lapse-shift` `eq-adm-metric` `eq-adm-inverse-metric` `eq-hypersurface-unit-normal`, `def-induced-spatial-metric` `def-extrinsic-curvature` `eq-extrinsic-curvature-definition` `eq-extrinsic-curvature-adm`, `thm-gauss-codazzi` `eq-gauss-equation` `eq-codazzi-equation` `eq-ricci-scalar-3plus1`, `thm-adm-lagrangian` `eq-adm-lagrangian`, `eq-adm-canonical-momentum` `thm-adm-hamiltonian` `eq-adm-hamiltonian` `eq-dewitt-supermetric`, `eq-hamiltonian-constraint` `eq-momentum-constraint` `thm-adm-degrees-of-freedom`, `eq-minisuperspace-lagrangian` `eq-minisuperspace-hamiltonian`, `def-adm-energy` `eq-adm-energy`
- **대표 계산**: \(\sqrt{-g} = N\sqrt\gamma\), \(g^{00} = -1/N^2\) · \(K_{ij} = \tfrac{1}{2N}(\dot\gamma_{ij} - D_iN_j - D_jN_i)\) · \({}^{(4)}R\)의 분해(5-1절)에서 라그랑지안(5-5절) · \(N\)과 \(N^i\)에는 운동량이 없어 구속이 됨 · 자유도 \(\tfrac12(12 - 4 - 4) = 2\)
- **손 계산·코드**: `calc-minisuperspace-hamiltonian`(꿰는 예 B의 \(p_a\), \(H\), 구속) → `code-adm-decomposition-check`(NumPy로 한 점에서 일반적인 \(N\), \(N^i\), \(\gamma_{ij}\)(좌표의 삼각 함수)의 4차원 계량을 만들어 \({}^{(4)}R = {}^{(3)}R + K_{ij}K^{ij} - K^2 + 2\nabla_\mu(\cdots)\)를 확인. 기획 때 양변의 차 \(3\times10^{-16}\), \(K_{ij}\)의 두 식의 차 \(10^{-17}\). 60줄에 넣기 어려우면 FLRW와 \(N(t)\), \(N^i = 0\)인 비앙키 I 계량으로 줄여 SymPy로) · `calc-adm-energy-schwarzschild`(등방 좌표에서 \(E_{\mathrm{ADM}} = \tfrac{1}{16\pi G}\oint(\partial_j\gamma_{ij} - \partial_i\gamma_{jj})n^idS = M\)) → `code-constraint-algebra-check`(무작위 대칭 행렬로 \(K_{ij}K^{ij} - K^2 = \big(\tfrac{16\pi G}{\sqrt\gamma}\big)^2(\pi_{ij}\pi^{ij} - \tfrac12\pi^2)\)를 확인하고 미니슈퍼스페이스의 해밀토니안을 SymPy로 다시 얻음)
- **증명 수준**: B — 구속의 대수가 닫힘(디랙 대수. 진술과 뜻), 경계가 있을 때 해밀토니안의 경계 항에서 ADM 에너지가 나옴, 에너지의 양수성 정리. C — 휠러-더윗 방정식, 엽층에 무관함
- **예제·문제의 방향**: 전자기학의 가우스 법칙과 \(A_0\)가 하는 일의 대응(전자기학 1장 콜아웃), 평평한 공간의 쌍곡면 자름 \(K \ne 0\), 슈바르츠실트의 정적 자름 \(K_{ij} = 0\), 유클리드 부호의 3+1 분해(\(N^2\)의 부호가 바뀜. (→ 『점근적 안전성과 양자 중력』 18장)), 구르굴롱의 부호로 쓴 식을 옮기기(부호 옮기기 문제). `[코드]` 더시터르의 세 자름에서 구속 확인
- **경계**: 구속계의 일반론(디랙 괄호)은 `cm-grad` 13장. 수치 상대론의 등각 분해는 하지 않음. 양자화하지 않음. **\(K_{ij}\)의 부호가 글마다 다르다는 것을 2절의 `callout warn`으로 밝힘**(5-1절)
- **증명·유도 중심**: **예**

## 9. 검증

- **기획 때 한 검산.** 5절의 부호와 8절의 기대 값은 2027-01-01에 클라우드 컨테이너의 Python 3.13.18(NumPy 2.6.0, SciPy 1.18.0, SymPy 1.14.0, mpmath 1.3.0, cadabra2 2.6.1)로 계산했습니다. 스크립트는 세션의 작업 폴더(`rel-plan/`)에 있고 저장소에는 넣지 않았습니다. 집필자는 이 값을 믿고 옮기지 말고 **자기 코드로 다시 얻습니다.** 다르면 본문을 맞추지 말고 보고서에 적습니다.

| 확인한 것 | 방법 1 | 방법 2 | 결과 |
|---|---|---|---|
| 선형화한 장 방정식의 연산자(임의의 배경, \(d = 2, 3, 4\)) | \(\sqrt g(G^{\mu\nu} + \Lambda g^{\mu\nu})\)를 \(g = \bar g + i\varepsilon h\)의 복소 스텝으로 미분 | \(\delta R_{\mu\nu}\), \(\delta R\)의 공변 식(5-7절)으로 조립 | 무작위 배경 여섯에서 차 \(\le 3.6\times10^{-15}\) |
| 2차 작용의 적분 꼴(5-7절의 큰 식) | 위 연산자로 \(\int\sqrt{\bar g}\,h_{\mu\nu}\mathcal H^{\mu\nu}\)를 원환면의 격자 합으로 | 부분 적분한 식을 같은 격자에서 합 | \(d = 2\): \(4\times10^{-11}\), \(d = 4\): 격자 24에서 \(10^{-7}\), 32에서 \(2\times10^{-11}\)(격자를 늘리면 줄어듦) |
| 요크 분해의 스칼라 블록과 \(f(R)\)의 블록 | 구면의 띠 조화 함수로 \(h_{\mu\nu}\)를 만들어 \(\int\sqrt g\,f(R)\)를 60자리 구적과 차분으로 직접 전개 | CPR(arXiv:0805.2909)의 식 | \(d = 3, 4, 5\), \(\ell = 2, 3\), \(f = 1, R, R^2, R^3\)에서 상대 오차 \(\le 2.2\times10^{-20}\) |
| 벡터 블록과 벡터·스칼라의 노름 | \(S^3\), \(S^4\) 위의 가로 벡터로 만든 \(h_{\mu\nu}\)를 연산자에 넣어 수치 적분 | 5-7절의 식 | 10자리까지 같음 |
| TT 블록 | \(S^3\)의 TT 텐서를 연산자에 넣어 점마다 비교 | 5-7절의 식 | 차 \(4\times10^{-14}\) |
| 게이지 고정 뒤의 블록 | 게이지 고정 전 블록에 \(\chi_\nu\)의 제곱을 더해 SymPy로 \(d\)의 함수로 | CPR의 식 | 차가 기호로 0 |
| 상수 모드(\(S^4\)의 반지름) | \(hh\) 블록에 \(h_{\mu\nu} = \varepsilon\bar g_{\mu\nu}\) | \(S_{\mathrm E}(r_0)\)의 2차 미분 | 같음(손) |
| 피르츠-파울리 라그랑지안(로런츠 부호) | SymPy로 오일러-라그랑주 식(성분 넷) | \(G^{(1)}_{\mu\nu}\)의 식. 이 식은 복소 스텝과 \(9\times10^{-16}\)까지 같음 | 차가 기호로 0 |
| 3+1 분해한 \({}^{(4)}R\), \(K_{ij}\)의 두 식 | 일반 계량의 한 점에서 4차원 곡률 | 3차원 곡률과 \(K_{ij}\)로 조립 | \(3\times10^{-16}\), \(10^{-17}\) |
| 가우스-보네 텐서 | 일반 계량의 한 점에서 \(H_{\mu\nu}\) | — | 4차원에서 \(4\times10^{-16}\), 5차원에서 0.155 |
| 스피너 접속의 부호, \((\gamma\cdot\nabla)^2\) | 바일 표현의 4×4 행렬 | — | 5-1절의 점검 값 |
| \(f(R)\)의 장 방정식 | FLRW 미니슈퍼스페이스의 \(\delta S/\delta N\) | \(2a^3E_{tt}\) | \(f = R, R^2, R^3\)에서 차가 0 |
| \(S^4\) 위 디랙 스펙트럼 | 고윳값과 겹침수의 합 | 열핵 계수의 앞 두 항 | 8절 꿰는 예 A |

  - 그 밖에 SymPy로 계산한 것: 5-1절의 점검 값 전부, 꿰는 예 A·B·C의 곡률과 불변량, \(S^2\times S^2\), 더시터르 정적 조각, 슈바르츠실트의 조석 성분, \(d\)차원 뉴턴 극한(\(d = 4, 5, 6\)), 미니슈퍼스페이스의 해밀토니안, ADM 에너지, 완전 유체의 부스트, 1장의 두 손 계산. 숫자(태양계, 우주론, 블랙홀, 중력파)는 5-2절의 상수로 계산했습니다.
  - **확인 필요로 남은 것**(집필자가 확인하고 보고): (가) 5-2절 상수 가운데 정의값이 아닌 것과 8절의 궤도 요소·거리 같은 입력값, (나) 유령 연산자의 전체 부호와 \(\rho_{\mathrm{gf}}\) 의존, (다) 1차 형식 작용의 미분 형식 꼴의 계수와 부호, (라) 유클리드 슈바르츠실트의 작용 \(4\pi GM^2\), (마) 밀도가 일정한 별의 중심 압력, (바) \(S^4\) 위 TT 텐서와 가로 벡터의 스펙트럼(이 문서는 적지 않음. 대학원 수리 21장 `thm-sphere-spectrum`과 `prob-vector-laplacian-s4`를 집필자가 열어 봄), (사) 월드·캐럴·MTW·ADM 원전의 \(K_{ij}\) 부호와 경계 항의 꼴, (아) Cadabra2로 2차 변분 전체를 얻는 것, (자) 브라우저 실행기의 판 번호(1-2절), (차) 플랑크 2018 표의 자세한 값, (카) `code-geodesic-integration`, `code-infall-geodesic`의 기대 값, (타) 캄포레시-히구치 글의 겹침수 식.
- **유도와 공식은 따로 검산합니다.** 기호 계산(SymPy)이나 수치 계산으로 확인합니다. 검산 스크립트는 메인 세션이 준 작업 폴더의 `chNN/` 아래에 둡니다. 보고서의 "검산한 것과 못 한 것"에 무엇을 어떻게 확인했는지 적습니다.
- **코드 상자의 코드는 그대로 실행해 확인합니다**(4-2절의 규칙 11). 실행한 Python과 패키지의 판을 보고서에 적습니다.
- **손 계산 상자의 값은 코드와 독립적으로 한 번 더 확인합니다.** 코드가 손 계산을 따라 쓴 것이면 둘이 같이 틀릴 수 있습니다. 다른 방법(다른 좌표, 카르탕 방법, 8절의 기대 값)으로 대조합니다.
- **부호가 걸린 식은 5-1절의 점검 값으로 확인합니다.** 리만 텐서를 쓰는 코드는 \(S^2\)에서 \(R = +2/r_0^2\)를 `assert`합니다. 아인슈타인 방정식을 쓰는 장은 뉴턴 극한을, \(T_{\mu\nu}\)를 쓰는 장은 \(T_{00} > 0\)을, 외재 곡률을 쓰는 장은 팽창하는 우주에서 \(K > 0\)을 확인합니다.
- **지수 식은 성분으로 한 번 확인합니다.** `einsum`이나 SymPy로 구체적인 계량에 넣어 양변을 비교합니다. 자유 지수의 자리와 수가 양변에서 같은지 눈으로도 봅니다.
- **좌표에 기대는 말과 기하의 말을 가립니다**(1-3절). "발산한다", "특이하다", "멀다"에는 어느 좌표에서인지, 불변량으로는 어떤지를 적습니다.
- **근사는 정확한 값 옆에 놓습니다.** 약한 장, 느린 운동, 사중극 어림, 1차 섭동은 정확한 풀이나 수치 계산과 나란히 적고, 오차가 버린 항의 크기와 맞는지 확인합니다(9장의 표가 본보기).
- **숫자 예제는 \(c\)를 되살린 식과 단위를 붙인 대입을 적습니다.** 결과의 크기를 아는 값과 견줍니다.
- 장의 종류별로 꼭 확인할 것은 다음과 같습니다.
  - **1·2장**: 모든 지수 식을 행렬로. 수동 변환과 능동 변환을 섞지 않았는지. \(p_0 = -E\). 그림 속 묶음의 방향과 간격이 실제 성분과 맞는지(좌표로 계산).
  - **3~6장**: 5-1절의 점검 값. 뉴턴 극한의 부호와 인수. 곡률 성분은 두 가지 방법(직접, 대학원 수리 8장의 결과나 카르탕 방법) 가운데 둘로.
  - **7·14장**: 변분은 작은 매개변수로 직접 전개한 값과 대조. 부분 적분에서 버린 경계 항. 5-7절의 계수. **14장은 5-7절과 한 글자라도 다르면 멈추고 보고**합니다.
  - **8장**: \(\{\gamma^a, \gamma^b\} = -2\eta^{ab}\)에서 모든 부호를 행렬로. 사다리꼴로 얻은 곡률이 좌표 계산과 같은지.
  - **9~11·13장**: 꿰는 예 C와 8절의 숫자. 측정값의 출처(1-5절)와 조건. 예측값과 측정값을 가려 적었는지.
  - **12·15장**: 자유도 세기가 두 장에서 같은 답(2)을 주는지. 15장의 \(K_{ij}\) 부호.
- **연습문제의 풀이도 모두 검산합니다.** 답이 깔끔하게 떨어지지 않으면 문제의 숫자를 바꿉니다. 퀴즈의 정답과 해설도 다시 계산합니다.
- **그림 속 곡선은 실제 식으로 계산해 그립니다**(4-5절).
- **관례가 다른 곳은 본문에 적습니다.** 다만 다른 교재의 관례는 직접 확인한 것만 적습니다(5-1절).
- **출처는 직접 확인한 것만 적습니다**(1-3절, 1-5절). 출처가 주장의 어느 항목까지 덮는지, 그 글의 부호와 단위가 이 책과 다른지도 적습니다.
- **앞 책의 정리를 끌어 쓸 때는 그 장 파일에서 가정과 식을 확인합니다.** 링크한 `id`가 실제로 있고, 그 식이 본문이 쓰는 식과 정말 같은지 봅니다. 앞 책이 이 책의 장으로 넘긴 주제(6-1절)를 자기 장이 실제로 받았는지 확인합니다.
- **끝나면 HTML을 스크립트로 점검합니다.**
  - 태그 짝, `id` 중복, `a.ref`의 대상, `\( \)`·`\[ \]`의 짝, 8절의 미리 정한 `id`가 모두 있는지
  - **종류 이름 중복 0건**: 정규식 `(정리|예제|정의|공준|손 계산|코드|문제|수학 상자) <a class="ref" href="#(thm|ex|def|post|calc|code|prob|math)-`
  - **`eq-` 참조 바로 앞이 "식"**인지
  - 참조 뒤 조사(을/를, 와/과, 은/는)
  - `\qquad`, `\quad`로 식 둘을 한 줄에 잇지 않았는지, `class=\"` 꼴이 0건인지
  - 번호 식이 콜아웃이나 접은 `details` 안에 있지 않은지. `details.proof` 안에 `∎`를 쓰지 않았는지
  - 그리스 글자 명령에 다음 글자가 붙지 않았는지: 정규식 `\\(alpha|beta|gamma|delta|varepsilon|theta|kappa|lambda|mu|nu|pi|rho|sigma|tau|phi|varphi|chi|psi|omega|hbar|cdot|quad|partial|nabla|times)[A-Za-z]`
  - **`\epsilon`이 14장 밖에서 0건**인지. `\Box`가 0건인지. `\kappa`가 10장 밖에서 0건인지
  - 지수의 자리: `\Lambda^\mu_\nu`, `R^\rho_{\sigma\mu\nu}`처럼 `{}` 없이 위아래를 겹쳐 쓴 곳이 없는지(정규식 `(\\Lambda|R|T|\\omega|e|E|\\delta)\^\\?[a-z]+_` 로 찾아 눈으로 봄. \(\Gamma^\lambda_{\mu\nu}\)는 겹쳐 씀)
  - "드 지터", "첨자", "로렌츠 변환"이 0건인지(5-9절)
  - 정리의 가정이 바로 뒤의 예에서 깨지지 않는지. 측정값에 조건과 출처를 적었는지
- **페이지 점검**은 CLAUDE.md 7절을 따릅니다. 렌더링 점검은 메인 세션이 합니다(내장 브라우저나 미리보기 서버가 있으면 쓰고, 없으면 `python3 -m http.server`와 Playwright로 점검합니다).
  - 콘솔 오류 0개, KaTeX 오류(`.katex-error`) 없음, `(참조 오류: …)` 없음
  - 가로 넘침 없음(375px). 지수가 많은 식과 4×4 행렬을 특히 봄
  - 데스크톱, 모바일(375px), 다크 모드
  - 손 계산·코드·공준 상자에 번호가 붙고(6장의 공준이 "공준 2"인지), 실행 버튼을 누르면 "기대 출력과 같습니다"가 나오는지. 이 컨테이너에서는 `cdn.jsdelivr.net`이 막혀 있어 KaTeX와 실행기가 내려받아지지 않을 수 있습니다. 그러면 그 항목은 "점검 못 함"으로 적고 사용자에게 알립니다
- **알려진 함정**: SymPy의 `simplify`는 제곱근과 삼각 함수가 섞이면 매우 느립니다(4-2절 규칙 8). NumPy 2에서 `np.trapz`는 `np.trapezoid`입니다. `mpmath.quad`는 전환점에서 피적분 함수가 복소수가 되면 오류를 냅니다(빛의 휨 적분은 \(u = u_0(1 - s^2)\)로 바꾸어 끝점의 특이성을 없앰). `einsum`에서 같은 글자를 세 번 쓰면 조용히 다른 계산이 됩니다.

## 10. 진행 방식

CLAUDE.md 5절의 병렬 집필 절차를 따릅니다. 이 책에 맞춘 내용은 다음과 같습니다.

### 10-1. 모델과 effort

이 책은 L4이고 L5 장은 없습니다. CLAUDE.md 4절에 따라 다음과 같이 배정합니다.

| 작업 | 단계 | model / effort |
|---|---|---|
| 기획 (이 문서, 목차) | 6 | fable / high |
| 집필 (01~15장) | 5 | opus / xhigh |
| 검토 (보통 장: 01, 02, 03, 04, 05, 06, 09, 10, 11, 13) | 6 | fable / high |
| 검토 (증명·유도 중심 장: 07, 08, 12, 14, 15) | 7 | fable / xhigh |
| 실험 코드(`assets/sims/`) | 4 | opus / high (물리·수치 정확성이 중요한 L4) |
| 책 홈 `index.html` 다시 쓰기 | 2 | sonnet / high |
| 링크·`id`·슬롯 점검, `books.js` 형식 정리 | 0 | haiku / low |

- **코드 상자의 코드는 그 장의 집필 에이전트가 씁니다.**
- **집필 서브에이전트는 동시에 최대 4개, 검토자(6단계 이상)는 동시에 최대 2개입니다.**
- `Agent`를 부를 때마다 `model`과 `effort`를 위 표대로 지정합니다. `max`는 쓰지 않습니다.
- 최근 1년 안의 연구를 다루는 장이 없으므로 집필 보정은 없습니다.
- 1장은 유도 중심은 아니지만 기준 장이므로, 사용자가 원하면 검토를 한 단계 올립니다(사용자에게 묻습니다).

### 10-2. 시작하기 전에 (메인 세션)

1. `data/books.js`의 `relativity` 항목을 기획 결과로 고칩니다(장마다 `desc`를 절 목록으로, `plan.prereq`, `plan.refs`, `plan.notes`). 고친 항목 전체를 기획 때 작업 폴더의 `rel-plan/books-entry.js`에 써 두었습니다.
2. 장 파일은 `templates/textbook.html`을 `books/relativity/chapters/chNN.html`로 복사해 만들고, `<body>`의 `data-book="relativity" data-field="phys" data-chapter="chNN"`과 `<title>`을 채웁니다. 집필 에이전트에게는 이 파일 하나만 고치게 합니다.
3. 장 파일을 만든 뒤 책 `status`를 `"writing"`으로 바꿉니다.
4. 책 홈 `books/relativity/index.html`을 다시 씁니다. 지금 것은 가목차용입니다. 전자기학 책 홈의 구성을 따르고, 0절의 전제 표, 5-1절의 부호 표를 `#notation` 표로, 1-4·1-5절의 교재를 참고 교재 표로 옮깁니다.
5. CLAUDE.md의 "책을 이어 쓸 때" 줄에 `relativity`를 더할지 사용자에게 묻습니다(CLAUDE.md는 사용자의 지시문이라 서브에이전트가 고치지 않습니다). PLAN.md 4-1단계의 표도 같습니다.
6. 검산 환경은 9절 첫머리의 것입니다. 환경이 바뀌면(다른 컴퓨터, 다른 판) 9절에 날짜와 판을 더 적습니다.
7. 엔진이 공준 상자의 `data-n`과 `data-run="local"`을 지원하는지는 앞 책의 가이드가 확인했다고 적었습니다. 이번 기획에서는 다시 확인하지 않았습니다. 1장을 쓰기 전에 `assets/js/book.js`에서 한 번 봅니다.

### 10-3. 순서

- **기준 장은 1장입니다.** 단독으로 먼저 쓰고, 사용자가 문체·분량·부품 쓰는 법을 확인한 뒤에 다음으로 넘어갑니다. 1장에서 확정된 것은 11-0절에 적은 뒤 병렬 집필을 시작합니다. 앞 책 세 권의 기준 장에서 정한 모양은 이미 이 문서(1-1절, 3절, 4절, 11-0절)에 들어 있으므로, 이 책의 1장이 새로 정할 것은 다음입니다.
  - **화살표와 묶음의 그림 언어**: 묶음의 선 수, 방향 표시, 민코프스키에서 뒤집힌 묶음을 그리는 법. 뒤 장(2·4·15장)이 같은 꼴로 그립니다.
  - **시공간 도표의 꼴**: 축, 빛원뿔, 세계선, 동시선의 선 종류와 글자.
  - **`einsum` 코드의 꼴**: 지수 글자와 본문 지수의 대응, 위아래 자리를 변수 이름에 적는 법(`V_up`, `V_dn`, `g_dn`, `g_up` 같은 약속).
  - **부호를 옮기는 표의 꼴**: "이 책 / 다른 관례 / 바꾸는 법" 세 칸. 5·7·8·12·14·15장이 같은 꼴을 씁니다.
  - **앞 책 세 권으로 가는 링크의 글귀**와 `box math`로 앞 책의 정리를 다시 적는 꼴.
  - **\(c = 1\)에서 SI로 되돌리는 숫자 예제의 꼴**.
  - 계량에서 곡률을 만드는 SymPy 함수의 꼴은 **4장**이 정합니다(1-2절). 4장이 끝나면 11-0절에 더합니다.
- 나머지 14장은 선수 장(8절의 굵은 장)이 끝난 순서로 묶어 병렬로 씁니다. 같은 묶음 안의 장끼리는 서로 8절의 계획 `id`로 링크만 겁니다.

| 묶음 | 장 | 앞 묶음에서 필요한 것 | 비고 |
|---|---|---|---|
| 0 (기준) | 01 | — | 사용자 확인 뒤 진행 |
| 1 | 02 | 01 | 혼자. 1부를 닫음 |
| 2 | 03 | 02 | 혼자. 공준 1 |
| 3 | 04 | 03 | 혼자. 곡률 코드의 본보기를 정함. 사용자가 원하면 확인 |
| 4 | 05 | 04 | 혼자 |
| 5 | 06 | 05 | 혼자. 공준 2 |
| 6 | 07, 09, 11 | 05·06 → 07, 04·06 → 09, 05·06 → 11 | 07은 검토 7단계 |
| 7 | 08, 10, 12, 15 | 05·07 → 08, 09 → 10, 06·07 → 12, 07 → 15 | 08·12·15는 검토 7단계 |
| 8 | 13, 14 | 12 → 13, 07·12 → 14 | 14는 검토 7단계. 가장 조심할 장 |

- 2~5장이 한 줄로 이어지는 것은 이 책의 앞부분이 실제로 그렇게 쌓이기 때문입니다. 시간을 줄이려면 **03과 04를 함께**(04는 03의 `post-equivalence-principle`과 `eq-weak-field-g00`을 계획 `id`로만 링크), **05와 06을 함께**(06은 05의 `def-einstein-tensor`를 계획 `id`로만 링크) 쓸 수 있습니다. 그러면 묶음이 0, {02}, {03, 04}, {05, 06}, {07, 09, 11}, {08, 10, 12, 15}, {13, 14}의 일곱입니다. 어느 쪽으로 할지는 1장을 본 뒤 사용자와 정합니다.
- 장마다 검토 서브에이전트를 띄웁니다(10-1절의 단계). 검토자는 고치지 않고 지적만 합니다. 지적은 메인 세션이 반영하거나, 그 장을 쓴 서브에이전트에게 이어서 보냅니다.
- 검토자는 동시에 2개까지이므로 한 묶음의 검토는 두 번에 나누어 돌립니다.
- 검토자에게는 본문과 함께 **코드 상자를 실제로 돌려 보게** 하고, 8절의 기대 값, 5-1절의 점검 값과도 대조하게 합니다.
- 한 묶음의 검토와 반영이 끝나면 메인 세션이 `books.js`의 `desc`를 한두 문장 요약으로 바꾸고 `status`를 `"draft"`로 올린 뒤 페이지를 점검합니다(9절). 11-4절에 그 장의 `id`와 번호를 적고, 검토에서 나온 공통 규칙은 11-0~11-3절에 적습니다.
- 꿰는 예의 값(8절 머리의 표)과 5-1절의 부호는 여러 장이 함께 씁니다. **어느 장이든 다른 값이나 다른 부호를 얻으면 그 묶음을 멈추고 메인 세션이 원인을 찾습니다.** 7장이 5-1절과 다른 부호를 얻으면 8·12·14·15장을 시작하지 않습니다.

### 10-4. 집필 에이전트에게 줄 것

CLAUDE.md 5-2절의 항목에 더해 다음을 프롬프트에 넣습니다(`AGENTS.md`에 적어 두고 그 절을 가리키면 됩니다).

- 이 문서의 경로와 읽을 곳(0~5절, 6-3·6-4절, 9절, 11절, 8절의 머리와 자기 장·선수 장의 항목)
- 등급(L4)과 독자(0절, 1절)
- 선수 장이 이미 쓰였으면 그 장의 파일 경로와 실제로 정의된 `id` 목록. 아직 쓰이지 않은 장은 8절의 계획 `id`만 쓰고 번호 없이 링크한다는 것
- 앞 책의 장 파일 경로(`books/math-phys/chapters/`, `books/math-phys-grad/chapters/`, `books/em-grad/chapters/`)와, 0절 표의 `id`로 링크한다는 것
- 6-1절에서 자기 장이 받을 주제
- 검산 환경: Python을 실행하는 명령과 작업 폴더 경로
- 무료 원문의 목록(1-5절)과, 유료 교재는 펼쳐 볼 수 없으므로 순서와 주제만 참고한다는 것
- 고칠 수 있는 파일은 맡은 장의 HTML 하나뿐이라는 것. 커밋하지 않는다는 것. `assets/`를 고치지 않는다는 것
- 보고 형식: (1) `desc` 요약 1~2문장, (2) 만든 `id` 가운데 뒤 장이 링크할 만한 것과 자동 번호, (3) 앞 장·다른 장과 겹치거나 기대는 곳, (4) 검산한 것과 못 한 것, 코드 상자마다 판과 실제 출력, 8절의 기대 값·5절의 부호와 다른 것, "확인 필요" 값의 출처, (5) GUIDE·`books.js`·`assets` 변경 제안, (6) 파일 크기

### 10-5. 장을 더하거나 바꿀 때

- 장 번호, `id`, 다른 장과 다른 책의 링크가 바뀌지 않도록, 새 장은 기존 장 사이에 끼우지 않고 **16장부터 이어 붙입니다.** 후보는 다음과 같습니다.
  - 인과 구조와 펜로즈 도형(`black-holes`가 쓰인 뒤 그 책에 두는 쪽이 낫습니다)
  - 굽은 시공간의 전기역학과 하전 블랙홀
  - 우주론적 섭동
  - 일반 배경 위 곡률 제곱 작용의 2차 변분(`asymptotic-safety` 11장이 필요로 하면)
- 장을 더할 때는 `books.js`, 이 문서의 2절 표·6절·8절·10-3절, 책 홈을 함께 고칩니다.
- 장을 쓰다가 앞 책에 없는 수학이 필요해지면, 이 책 안에서 길게 세우지 않고 **대학원 수리에 절이나 장을 더하는 쪽을 먼저 검토합니다**(후보: 구면 위 벡터·텐서 조화 함수의 스펙트럼, 초곡면의 기하).
- 5절의 관례를 바꾸면 8절의 기대 값, 뒤 책의 GUIDE, DECISIONS.md 7-4절을 함께 봅니다.
- 커밋, 푸시, 브랜치 만들기는 사용자가 요청할 때만 합니다(CLAUDE.md 1절).

## 11. 집필하며 정한 것

기획 뒤에 정해진 것을 적는 자리입니다. 3절·4절·5절과 겹치면 여기가 기준입니다. 1장을 쓰기 전에는 11-0절의 "이어받는 모양"만 있습니다.

### 11-0. 기준 장(1장)에서 정한 모양

**앞 책 세 권에서 이어받는 모양**(이미 3절과 4절에 들어 있는 것은 되풀이하지 않고, 이 책에서 특히 걸리는 것만 적습니다)

1. 앞 책의 정리에 증명이 걸려 있으면 `box math`로 조건까지 다시 적습니다. 한 문장으로 끝나는 인용은 문장 속 링크로 충분합니다.
2. 유일하지 않은 선택(좌표, 게이지, 사다리꼴의 국소 로런츠 회전, 엽층)은 유일하지 않다고 밝히고, 무엇이 그 선택을 정하는지 적습니다.
3. **모형에는 한 문장이라도 꼬리표를 붙입니다.** 완전 유체, 점질량, 우주 원리, 얇은 껍질처럼 모형을 쓰면 "모형의 가정이다"를 그 자리에 적습니다.
4. 숫자 예제는 기호로 끝까지 푼 식 → (\(c\)를 되살리고) 단위를 붙인 대입과 중간값 → 결과와 크기의 감의 순서입니다. 차원 점검은 `확인`에 한 문장 적습니다.
5. 측정값은 조건과 출처를 밝힙니다. **실험의 숫자는 논문 초록이나 원문의 값**을 씁니다. 확인되지 않으면 숫자를 빼고 무엇을 시험했는지만 적습니다. 다른 글이 인용한 값을 "측정값"이라 부르지 않습니다.
6. 약속이 섞인 진술(동시성, 좌표 시간, 게이지)은 어디까지가 약속이고 어디부터가 잴 수 있는 내용인지 한 문장으로 가릅니다.
7. 그림 속 보조선은 캡션이 말하는 점을 실제로 지나는지 좌표로 확인합니다. 그림 하나만 놓을 때는 svg에 최대 폭과 가운데 맞춤을 줍니다. SVG `<use>`로 복제한 도형에는 클래스가 먹지 않으므로 `style`로 직접 적습니다.
8. 코드 상자의 `data-check`에 식 `id`를 넣었으면 그 식의 값마다 `assert`를 둡니다. 풀이가 코드가 찍지 않은 값을 말로 견주면 실제로 찍어 보고 씁니다.
9. 어림 식에는 **버린 항의 크기**를 적고, 핵심 정리에도 조건을 함께 적습니다. "보정은 0.1%보다 작다" 같은 말은 그 숫자를 계산한 스크립트가 있을 때만 씁니다.
10. 충분조건을 "~이어야 한다"로 쓰지 않습니다. "가장 크다"에는 무엇을 고정하는지를 적습니다.
11. 반올림해 찍은 값을 다시 반올림해 표에 옮기지 않습니다.
12. 상자 제목에 수식이 섞이면 제목 전체를 `<span>`으로 감쌉니다.
13. 수식 안에 유니코드 기호(″ 등)를 넣지 않습니다.
14. 절 번호를 글자로 쓴 곳("1.5절에서")은 절을 나누면 손으로 고쳐야 합니다. 나눈 뒤 `grep '[0-9]\.[0-9]절'`로 다시 봅니다.
15. 앞 책의 예제 제목을 훑어 같은 계산을 되풀이하지 않는지 봅니다(6-2절). 겹치면 인용하고 더한 것을 밝힙니다.

**이 책의 1장에서 정한 것** (2027-01-01. 본보기는 `books/relativity/chapters/ch01.html`)

- **화살표와 묶음**: 벡터는 `s-acc` 굵기 3의 화살표, 쌍대 벡터는 `s-acc2` 굵기 1.6의 평행선 묶음(path 하나)입니다. 꼬리를 O에 둔 화살표의 끝점 가운데 \(\omega_\mu x^\mu = k\)인 직선이 \(k\)번 선이고, 선 끝에 번호를 적습니다. 꼬리는 0번 선 위에 놓고, 뚫는 수는 닿은 선까지 셉니다. 값이 커지는 쪽은 선에 수직인 작은 화살촉 하나로, 뚫는 곳은 `f-acc2` 둥근 점으로 표시합니다.
- **기저**: 기저 화살표는 `s-line` 굵기 2.6, 쌍대 기저의 격자는 `s-line` 굵기 1에 opacity .55입니다.
- **민코프스키에서 짝지은 묶음**: \(V\)를 빛의 선 \(x = t\)에 대해 뒤집은 화살표(파선, 0번 선 위)를 먼저 그리고 선을 그것과 나란히 긋습니다. 시간꼴은 음수 개, 빛꼴은 0, 공간꼴은 양수 개를 뚫습니다.
- **시공간 도표**: \(t\)가 위, \(x\)가 오른쪽이고 눈금이 같습니다. 빛은 `s-line` 점선("2 5"), 동시선은 `s-acc2`, 멈춘 점의 세계선은 연한 `s-line`, 4-속도는 `s-acc` 화살표입니다. 선과 겹치는 글자는 `<g style="paint-order:stroke;stroke:var(--bg-elev)…">`로 묶습니다.
- **`einsum`**: 배열의 축은 지수의 순서이고 \(\mu, \nu, \rho, \sigma\)를 m, n, r, s로 옮깁니다. 이름 끝에 `_up`, `_dn`을 붙이고, 높이가 섞인 양은 주석에 `Lam[m,n] = Lam^m_n`이라 적습니다. 기저 행렬 `E[a,i]`는 열이 기저 벡터입니다.
- **코드의 순서**: 손 계산 재현(`assert`) → 넓히기 → 검산 `assert`. 출력은 `:.4f`나 `set_printoptions(precision=4, suppress=True)`로 고정합니다. 손 계산의 결과 문단(`calc-result`)에 적은 값은 하나도 빠짐없이 `assert`합니다.
- **부호를 옮기는 표**: "이 책 / 다른 관례 / 바꾸는 법" 세 칸이고 셋째 칸에 바꿀 곳과 \(\eta\)(또는 \(g\))의 수를 적습니다. 다른 관례의 양은 그 절에서만 물결을 씌웁니다.
- **앞 책 링크**: 선수 지식 줄에서 줄임말을 한 번 풀고, 그 뒤로는 "전자기학 11장의 로런츠 변환"처럼 책, 장, 대상 전체를 링크 글로 씁니다.
- **`box math`**: 첫 문장에 앞 책 링크, 진술 두세 문장, 번호 없는 식 하나, 이 책에서 쓰는 꼴의 순서이고 증명하지 않습니다.
- **\(c\)를 되살리는 예제**: \(c = 1\)에서 푼다 → 단위를 맞추며 \(c\)를 되살린다 → 넣는다 → `확인`에서 아는 크기와 견줍니다. 예제 제목은 대상만 적습니다.
- **분수 행렬**은 공통 인수를 밖으로 뺍니다.
- **절 크기**: 손 계산과 코드가 함께 든 절은 32KB까지 허용합니다(1장 6절이 31KB).

**4장에서 정한 것: 계량에서 곡률을 만드는 코드**

- 크리스토펠 기호의 함수는 `christoffel(g, x, simp=sp.simplify)`이고 **뒤 장의 코드는 이 함수를 글자 그대로 다시 적습니다.** `g`는 아래 지수 계량(SymPy Matrix), `x`는 좌표의 목록입니다. 돌려주는 `Gam[a, b, c]`는 \(\Gamma^a{}_{bc}\)이고 `b`가 미분 방향입니다. `simp`는 역계량의 성분과 b ≤ c인 성분마다 한 번만 부릅니다. 느린 계량에는 `sp.cancel`이나 `sp.factor`를 넘깁니다.
- 리만 텐서는 `Riem[a, b, c, d]` = \(R^a{}_{bcd}\)로 두고 c < d만 계산해 `sp.cancel`, 리치와 \(R\)에서만 `simplify`를 씁니다(\(R\)까지 슈바르츠실트 0.34초, 팽창 우주 0.94초, \(S^4\) 1.07초).
- 수치판은 `christoffel_at(metric, x, h=1e-20)`(복소 스텝)이고 지수 순서가 같습니다.

```python
def christoffel(g, x, simp=sp.simplify):
    """Gam[a, b, c] = Gam^a_{bc}. g: 아래 지수 계량(Matrix),
    x: 좌표의 목록, simp: 독립 성분마다 한 번 쓰는 정리 함수"""
    n, gi = len(x), g.inv().applyfunc(simp)
    dg = [g.diff(q) for q in x]          # dg[c][a, b] = d_c g_ab
    Gam = sp.MutableDenseNDimArray.zeros(n, n, n)
    for a in range(n):
        for b in range(n):
            for c in range(b, n):        # 아래 두 지수에 대칭
                s = sum(gi[a, e] * (dg[b][e, c] + dg[c][e, b]
                                    - dg[e][b, c]) for e in range(n))
                Gam[a, b, c] = Gam[a, c, b] = simp(s / 2)
    return sp.Array(Gam)
```

**5장에서 정한 것: 곡률 함수** (`christoffel` 뒤에 글자 그대로 잇습니다. `import itertools`, `import sympy as sp`)

- 리만은 `cancel`만 하고 축약한 뒤 `simplify`합니다. 삼각함수가 든 성분을 견줄 때는 `sp.simplify(차) == 0`으로 봅니다(`==`로 견주지 않습니다).
- 느리면 \(z = \cos\theta\) 좌표로 계량을 분수식으로 만들고 `christoffel(g, x, sp.cancel)`을 넘깁니다.
- 셋을 묶어 쓸 때는 6장 코드 6.1의 `einstein(g, x, simp)`(Ric, R, G를 돌려줌)를 따릅니다.

```python
def riemann(Gam, x, simp=sp.cancel):
    """Riem[a, b, c, d] = R^a_{bcd}. c < d만 계산하고 뒤집는다"""
    n = len(x)
    Riem = sp.MutableDenseNDimArray.zeros(n, n, n, n)
    for a, b, d in itertools.product(range(n), repeat=3):
        for c in range(d):
            s = Gam[a, d, b].diff(x[c]) - Gam[a, c, b].diff(x[d])
            s += sum(Gam[a, c, e] * Gam[e, d, b]
                     - Gam[a, d, e] * Gam[e, c, b] for e in range(n))
            Riem[a, b, c, d] = simp(s)
            Riem[a, b, d, c] = -Riem[a, b, c, d]
    return sp.Array(Riem)

def ricci(Riem, simp=sp.simplify):
    """Ric[b, d] = R^a_{bad} (Matrix)"""
    n = Riem.shape[0]
    return sp.Matrix(n, n, lambda b, d: simp(
        sum(Riem[a, b, a, d] for a in range(n))))

def scalar(g, Ric, simp=sp.simplify):
    """R = g^{bd} Ric[b, d]"""
    return simp((g.inv() * Ric).trace())
```

**검토에서 더한 것**

- 정의가 그림의 약속이면 성분만 받고도 그 그림을 그릴 수 있는지 확인합니다(1장).
- 규칙 상자가 금한 꼴을 같은 장이 쓰면 그 자리에서 까닭을 적습니다(1장).
- "이 장에서 \(\omega\)는 언제나 …"처럼 뜻을 못 박은 글자는 연습문제 풀이까지 `grep`으로 확인합니다(1장).
- "\(\eta\)의 수를 센다" 같은 셈 규칙에는 제곱근, 분모, 지수 안일 때의 말을 함께 적습니다(1장).
- 신호가 닿는 때를 구하는 식에는 사건의 위치와 빛의 방향을 조건으로 적습니다(2장).
- 보존량 정리의 조건은 "시각마다 공간의 유계인 영역 밖에서 0"처럼 공간의 조건으로 적고, 충분조건이라는 말과 필요한 감쇠를 덧붙입니다(2장).
- "평평한 시공간"(곡률이 0)과 "민코프스키 시공간"(평평하고 말아 붙이지 않음)을 가려 씁니다(2장).
- 상태 방정식 같은 모형에 기대는 천체의 값에는 꼬리표를 답니다(2장).
- 앞 책의 문제와 같은 숫자를 퀴즈에 되풀이하지 않습니다(2장).
- 공준의 "말하는 것"에는 상자 문장에서 따라 나오는 것만 적습니다(3장).
- "상자를 줄이면 사라진다"(조석)와 "평평한 시공간에서 사라진다"(곡률 결합)를 가려 씁니다(3장).
- 대입식은 **적힌 숫자로** 끝자리까지 다시 계산합니다(3장).
- "초록"이라 적을 때는 그 값이 정말 초록에 있는지 확인합니다(3장).
- "몇 차 항이 필요하다"는 말에는 좌표의 이름을 붙입니다(4장).
- 앞 장이 번호를 정해 넘긴 대상(더시터르의 \(X_A\), 킬링 벡터)은 같은 번호로 잇습니다(6장).
- 참조 뒤 조사는 식을 더하거나 뺀 뒤 렌더링된 번호로 다시 확인합니다(6장).
- 차원을 받는 함수는 `len(x)`로 크기를 정합니다. "증명이 있다"는 출처는 그 자리를 열어 확인합니다(5장).

### 11-1. 관례와 기호

- 2027-01-01, 1장: **프라임은 지수가 아니라 글자에 붙입니다**(\(\mathbf e'_0\), \(p'_\mu\), \(x'^\mu\)). 전자기학 11장과 같습니다.
- 2027-01-01, 1장: 관성계의 3-벡터는 같은 높이의 공간 지수로 합을 쓸 수 있습니다(\(E_iE_i\), \(\varepsilon_{ijk}B_k\)). 굽은 공간의 식에서는 쓰지 않습니다.
- 2027-01-01, 1장: 손 계산 1.1과 코드 1.1은 계량을 쓰므로 3절이 아니라 5절 끝에 있습니다. 정리는 넷입니다.
- 2027-01-01, 2장: 무한소 로런츠 매개변수는 \(\alpha_{\mu\nu}\)입니다. 완전 반대칭 텐서는 \(\varepsilon_{0123} = +1\)이고(전자기학 12장과 같음) \(B_\mu = \tfrac12\varepsilon_{\nu\mu\rho\sigma}U^\nu F^{\rho\sigma}\)입니다.
- 2027-01-01, 2장: 수학 상자 2.1 안의 `eq-interval-natural`은 번호 식을 상자에 둔 예외입니다. `calc-rindler-horizon`의 짝 코드는 `code-rindler-signals`입니다.
- 2027-01-01, 2장: 8절의 "\(\beta = \tfrac35\)로 움직이는 틀"은 유체가 \(+x\)로 흐르는 관성계입니다(\(T^{0x} > 0\)).
- 2027-01-01, 3장: 조석 텐서 \(\mathcal E_{ij} = \partial_i\partial_j\Phi\)(\(R_{0i0j} = +\mathcal E_{ij}\)), 공간 퍼텐셜 \(\Psi\)(\(g_{ij} = (1 - 2\Psi)\delta_{ij}\)). 외트뵈시 비 \(\eta(A, B)\)는 3장에서만 씁니다. `calc-tidal-acceleration-earth`의 짝 코드는 `code-tidal-dust-ball`입니다.
- 2027-01-01, 4장: 등각 시간은 \(u\), 원통 반지름은 \(\varrho\)입니다. 등각 결합 상수 \(\xi\)는 콜아웃과 문제 4.10에서만 씁니다. 1차 계량 \(-(1+2\Phi)\), \(1-2\Phi\)의 근일점 이동은 \(8\pi GM/p\)이고 **공간 성분이 \((1-2\Phi)\delta_{ij}\)인 등방 좌표에서** 바른 값 \(6\pi GM/p\)을 얻으려면 \(g_{tt}\)에 \(2\Phi^2\) 항이 필요합니다. 슈바르츠실트 좌표의 1차 계량은 그 항 없이도 \(6\pi\)를 줍니다(9장. \(r_{\text{슈}} \approx r + GM\)).
- 2027-01-01, 3·4장: 국소 관성계의 좌표는 3장이 \(X^a\), 4장이 \(y^\alpha\)입니다(그대로 둡니다). \(\gamma_{\text{PPN}}\)은 3장에서만 씁니다.
- 2027-01-01, 5장: 단면 곡률 \(\mathcal K_{ab} = R^{ab}{}_{ab}\)(합하지 않음. 15장의 \(K_{ij}\)와 다름), 등각 인자 \(\Omega(x)\). 손 계산 5.1과 코드 5.1은 6절에 있습니다.
- 2027-01-01, 6장: 구속 조건은 위 지수 \(G^{t\nu}\)로 진술합니다. 비기는 반지름 \(r_\Lambda\), 가우스 곡률 \(K_{\mathrm G}\), 구속의 어긋남 \(\mathcal C\), 자유도 \(N\). `calc-vacuum-energy-numbers`의 짝 코드는 `code-vacuum-energy-scales`입니다.
- 2027-01-01, 5장(검토 반영): \(\Upsilon_\mu = \partial_\mu\ln\Omega\), 측지선 족의 이름표 \(\zeta\)(9장의 \(\zeta = e^\Phi\)와 다름).
- 2027-01-01, 6장(검토 반영): 멈춘 먼지의 부피가 느는 비율 \(\vartheta\)(\(= 3H\)), 구속의 어긋남 \(\mathcal C = E_{tt}\), \(\mathcal C_i = E_{ti}\).
- 2027-01-01, 7장: 먼지의 축소 작용에서 변분할 때 고정하는 \(\rho\)는 좌표 부피마다의 질량입니다. 비선형 등각 공식은 \(\ln\Omega\)로 유도합니다.
- 2027-01-01, 8장: 작용은 \(\tfrac{1}{32\pi G}\int\varepsilon_{abcd}\,e^a\wedge e^b\wedge(R^{cd} - \tfrac\Lambda6e^c\wedge e^d)\)입니다. \(S^4\) 디랙 스펙트럼은 인용이 아니라 증명합니다.
- 2027-01-01, 9장: 수학 상자가 없습니다(예외. 유도는 소제목 `s1-curvature`). 비엔탈피는 \(H\), 4-속도 \(u^\mu\)와 \(u = 1/r\)은 본문에서 구별합니다.
- 2027-01-01, 12장: 운동 연산자는 \(\mathsf K\), 사영은 \(\mathsf P\), 항등 연산자는 \(\mathbf 1\)입니다. 전파 인자의 글자는 \(\mathcal D\)입니다(\(\Delta\)는 14장의 \(-\bar\nabla^2\)에만).
- 2027-01-01, 10장: 유클리드 각 \(\vartheta = \kappa t_{\mathrm E}\)(11장 7절과 같음. 6장의 \(\vartheta = 3H\)와 다름), 경계에서 뺄 평평한 값 \(K_0\), 끼운 경과 함수 \(N(r)\), 회전 \(a = J/M\). 『블랙홀』은 10장의 s5-why-area, 문제 10.7·10.8을 "10장이 한 것"으로 보고 링크합니다.
- 2027-01-01, 12장(검토 반영): \(Y_\nu = \partial^\mu h_{\mu\nu}\)(예제 12.4와 12.8절).
- 2027-01-01, 14장: \(\mathcal E = \Lambda - \tfrac{d-2}{2d}\bar R\), \(\mathcal W = \Delta_L + \tfrac{d-4}d\bar R - 2\Lambda\), 블록 \(\mathcal B\)(작용은 \(\tfrac Z2\int\)를 곱한 것), \(s = h + \Delta\sigma\), \(D_1 = \Delta - \tfrac{\bar R}{d-1}\). **유령 작용의 부호는 \(S_{\mathrm{gh}} = -\int\bar C\mathcal MC\)**입니다.
- 2027-01-01, 15장: 짝은 `calc-falling-slice-curvature` → `code-adm-decomposition-check`, `calc-minisuperspace-hamiltonian` → `code-constraint-algebra-check`, `calc-adm-energy-schwarzschild` → `code-adm-energy-surfaces`입니다. 용어: 법선 관측자, 초계량, 점근 평탄.
- 2027-01-01, 8장(검토 반영): 빠르기 \(\zeta\), 8.7절의 진폭 \(\mathcal A\)와 스핀 상태 \(\mathcal S\). 수학 상자 8.1 안의 번호 식은 예외입니다.
- 2027-01-01, 13장: 중력장의 응력 \(t_{\mu\nu}\), 관성 모멘트 \(\mathcal J\), 배경 인자 \(\mathcal A\), 안테나 무늬 \(F_+\)와 \(F_\times\). \(\dot f\)의 적분은 둘째 코드 `code-interferometer-response`에 있습니다.
- 2027-01-01, 15장(검토 반영): \(\psi\)는 등각 인자입니다. 전개 식은 \(R_{ij}\) 꼴과 \(G_{ij}\) 꼴이 구속면 밖에서 \(\tfrac12\mathcal C\gamma_{ij}\)만큼 다르므로 어느 꼴인지 밝힙니다. 점근 평탄의 \(O(1/r)\)은 충분조건입니다.
- 코드의 출력에 반올림 잡음의 크기를 찍지 않습니다. `assert`한 뒤 한계만 글자로 찍습니다.
- **정리의 증명은 정리 상자 밖에 둡니다.** "증명의 생각"만 `details.proof`로 둡니다. 정리의 가정은 인용하는 정리의 가정보다 넓게 적지 않고, 정리가 다루는 영역과 뒤에서 부르는 영역이 같은지 봅니다.
- 통계역학의 낱말(분배 함수, 엔트로피, 열 평형)은 처음 나올 때 한 문장으로 풀어 씁니다. photon은 "광자"입니다.
- 본문이 "0이다"라고 말하는 것은 코드에서 찍기만 하지 않고 `assert`합니다. 큰 수에서 작은 차를 빼 찍는 출력은 셈하는 방식을 바꿔 잡음을 재고 자릿수를 정합니다.
- 장의 id를 없애면 그 id로 들어오는 링크를 모든 책에서 grep합니다.
- 식 둘을 `,\;\;`로 한 줄에 잇는 것도 `\quad`와 같이 쓰지 않습니다(4장 검토).
- 2027-01-01, 6장: 수학 상자 6.1 안의 `eq-ricci-divergence`는 예외입니다. 한 조건을 이루는 두 부등식은 한 줄에 적어도 됩니다. 단위 질량당 에너지는 \(\tilde E\)입니다.
- 2027-01-01, 7장: 작용의 변분 계수 \(E_{\mu\nu}\), 가우스-보네 텐서 \(H_{\mu\nu}\), 곡률 제곱 항의 계수 \(c_1, c_2, c_3\), 등각 변분 \(\omega\). 등각 인자를 곱하기 전의 양은 아래 글자 0(\(g_0\), \(R_0\))으로 적습니다(윗줄은 14장의 배경). 가우스-보네의 수치 확인은 코드 7.2에 있습니다.
- 2027-01-01, 9장: 근일점 공식의 \(p\)는 전환점 \(r = p/(1 \pm e)\)로 정합니다. 그러면 코드의 값은 \(p = 1000GM\)에서 0.018935, \(100GM\)에서 0.197448입니다. 8절의 0.018993, 0.204121은 \(\tilde L^2 = GMp\)로 정한 \(p\)의 값입니다(첫 계수 \(6\pi\)는 같음). 등방 좌표의 반지름 \(r_{\text{iso}}\), 질량 함수 \(m(r)\), PPN의 \(\beta\).
- 실 A의 등각 킬링 벡터 5개는 5장이 아니라 14장이 맡습니다. 6-3절의 5장 줄에는 『점근적 안전성과 양자 중력』 9·13장도 더해 읽습니다.

### 11-2. 장 사이의 몫

(8절의 경계에서 달라진 것을 적습니다.)

### 11-3. 더한 용어

- 1장: 묶음 (stack), 짝지은 묶음, 뚫는 수, 합 규약 (summation convention), 자유 지수 (free index), 더미 지수 (dummy index), 역계량 (inverse metric), 빛의 선, 동시선, 정규직교 (orthonormal. "직교 정규"로 쓰지 않음), 파동 4-벡터
- 2장: 시간꼴, 빛꼴, 공간꼴, 빛원뿔, 사영, 먼지, 완전 유체, 상태 방정식, 지평선
- 3장: 관성 질량, 중력 질량, 시험 물체, 외트뵈시 비, 가속도계, 국소 관성계, 조석 텐서, 정적, 아인슈타인 등가 원리
- 4장: 국소 관성 좌표, 아핀 매개변수, 최소 결합, 등각 시간, 페르미 정규 좌표
- 5장: 편차 벡터, 켤레점, 단면 곡률, 등각 인자, 아인슈타인 공간, 가우스-보네 밀도, 오일러 수
- 6장: 진공 에너지 밀도, 정적 조각, 구속 조건, 빛꼴·약한·지배·강한 에너지 조건, 결손각, 플랑크 단위
- 9장: 유효 퍼텐셜, 가장 안쪽 안정 원 궤도(ISCO), 샤피로 지연, 플램 포물면, TOV 방정식, 부흐달 한계

### 11-4. 장마다 실제로 만든 `id`

(장을 `draft`로 올릴 때 그 장의 `id`와 자동 번호를 적습니다. 뒤 장과 뒤 책은 이 목록으로 링크합니다.)

**1장**

- 예제: `ex-unit-change-components` 1.1, `ex-hill-contour-step` 1.2, `ex-change-one-basis-vector` 1.3, `ex-naive-sum-fails` 1.4, `ex-rotation-mixed-components` 1.5, `ex-polar-velocity-lowering` 1.6, `ex-photon-energy-observer` 1.7, `ex-klein-gordon-signature` 1.8, `ex-electron-momentum-restored-c` 1.9, `ex-spot-wrong-index` 1.10, `ex-lorentz-inverse-two-by-two` 1.11, `ex-field-tensor-time-index-count` 1.12
- 식: `eq-unit-change-two-laws` 1.1, `eq-stack-piercing-count` 1.2, `eq-oblique-vector-components` 1.3, `eq-oblique-covector-components` 1.4, `eq-dual-basis-stacks` 1.5, `eq-dual-basis-from-inverse` 1.6, `eq-basis-change-two-laws` 1.7, `eq-contraction-basis-independent` 1.8, `eq-contraction-cancellation` 1.9, `eq-metric-from-basis` 1.10, `eq-lowered-components-projection` 1.11, `eq-inverse-metric-raising` 1.12, `eq-inner-product-four-ways` 1.13, `eq-minkowski-lowered-time-sign` 1.14, `eq-covariant-momentum-components` 1.15, `eq-momentum-from-action-gradient` 1.16, `eq-observer-measured-energy` 1.17, `eq-signature-translation-momentum` 1.18, `eq-lorentz-inverse-index-placement` 1.19
- 수학 상자: `math-dual-vector-recap` 1.1, `math-lorentz-transformation-recap` 1.2
- 정의: `def-arrow-and-stack` 1.1, `def-oblique-basis-components` 1.2, `def-metric-lowering-machine` 1.3
- 정리: `thm-contraction-basis-independent` 1.1, `thm-minkowski-stack-reflection` 1.2, `thm-signature-translation-rules` 1.3, `thm-index-rules` 1.4
- 손 계산: `calc-oblique-basis-components` 1.1, `calc-boosted-axes-minkowski` 1.2
- 코드: `code-oblique-basis-einsum` 1.1, `code-minkowski-lowering` 1.2
- 문제: `prob-mixed-axis-units` 1.1, `prob-oblique-basis-by-hand` 1.2, `prob-metric-from-three-lengths` 1.3, `prob-relative-gamma-invariant` 1.4, `prob-crystal-planes-stack` 1.5, `prob-code-three-traces` 1.6, `prob-dirac-signature-translation` 1.7, `prob-plane-wave-source` 1.8, `prob-boost-rotation-symmetry` 1.9, `prob-metric-from-light-speeds` 1.10

**2장**

- 수학 상자: `math-special-relativity-summary` 2.1
- 식: `eq-interval-natural` 2.1, `eq-time-difference-observer` 2.2, `eq-proper-time-functional` 2.3, `eq-straight-line-stationary` 2.4, `eq-reversed-inequality` 2.5, `eq-proper-time-bound` 2.6, `eq-small-velocity-proper-time` 2.7, `eq-projection-tensor` 2.8, `eq-observer-decomposition` 2.9, `eq-observer-electric-field` 2.10, `eq-observer-electric-components` 2.11, `eq-lorentz-tensor-transformation` 2.12, `eq-symmetric-antisymmetric-split` 2.13, `eq-epsilon-invariance` 2.14, `eq-observer-magnetic-field` 2.15, `eq-field-tensor-observer-split` 2.16, `eq-rocket-worldline` 2.17, `eq-rindler-coordinates` 2.18, `eq-rindler-differentials` 2.19, `eq-rindler-metric` 2.20, `eq-rindler-signal-reception` 2.21, `eq-rindler-horizon` 2.22, `eq-particle-sum-stress-energy` 2.23, `eq-dust-stress-energy` 2.24, `eq-perfect-fluid-stress-energy` 2.25, `eq-fluid-trace` 2.26, `eq-flat-stress-energy-conservation` 2.27, `eq-fluid-energy-equation` 2.28, `eq-relativistic-euler` 2.29, `eq-fluid-divergence` 2.30, `eq-density-volume-power` 2.31, `eq-newtonian-fluid-limit` 2.32, `eq-accelerated-hydrostatic` 2.33, `eq-flat-killing-equation` 2.34, `eq-minkowski-killing-vectors` 2.35, `eq-killing-charge` 2.36, `eq-poincare-charges` 2.37, `eq-rindler-energy` 2.38
- 예제: `ex-cosmic-proton-crossing` 2.1, `ex-mars-command-order` 2.2, `ex-three-trips` 2.3, `ex-moving-observer-particle` 2.4, `ex-solar-wind-electric-field` 2.5, `ex-moving-dust-box` 2.6, `ex-ball-dropped-in-rocket` 2.7, `ex-mixed-plane-waves` 2.8, `ex-room-air-pressure` 2.9, `ex-accelerated-fluid-column` 2.10, `ex-rocket-frame-energy` 2.11
- 정의: `def-causal-classification` 2.1, `def-observer-projection` 2.2, `def-lorentz-tensor` 2.3, `def-rindler-coordinates` 2.4, `def-dust-stress-energy` 2.5, `def-perfect-fluid` 2.6, `def-equation-of-state` 2.7
- 정리: `thm-causal-order-invariant` 2.1, `thm-proper-time-maximal` 2.2, `thm-relativistic-fluid-equations` 2.3, `thm-poincare-conserved-charges` 2.4
- 손 계산: `calc-rindler-horizon` 2.1, `calc-perfect-fluid-boost` 2.2
- 코드: `code-rindler-signals` 2.1, `code-perfect-fluid-boost` 2.2
- 문제: `prob-null-coordinates` 2.1, `prob-vacuum-energy-tensor` 2.2, `prob-read-fluid-from-components` 2.3, `prob-light-direction-observer` 2.4, `prob-two-rockets-rope` 2.5, `prob-code-proper-times` 2.6, `prob-sound-speed-fluid` 2.7, `prob-perfect-fluid-signature` 2.8, `prob-electromagnetic-field-as-fluid` 2.9, `prob-particle-number-adiabatic` 2.10, `prob-scalar-field-as-fluid` 2.11

**3장**

- 식: `eq-two-masses-free-fall` 3.1, `eq-eotvos-parameter` 3.2, `eq-torsion-balance-torque` 3.3, `eq-falling-box-mechanics` 3.4, `eq-local-inertial-interval` 3.5, `eq-tower-doppler-redshift` 3.6, `eq-gravitational-redshift-weak` 3.7, `eq-clock-rate-potential` 3.8, `eq-redshift-line-integral` 3.9, `eq-clock-rate-moving` 3.10, `eq-orbit-clock-offset` 3.11, `eq-rindler-potential` 3.12, `eq-static-frequency` 3.13, `eq-weak-field-g00` 3.14, `eq-static-observer-frequency` 3.15, `eq-weak-field-metric-unknown-spatial` 3.16, `eq-local-light-bending` 3.17, `eq-light-bending-equivalence` 3.18, `eq-light-bending-half-sun` 3.19, `eq-coordinate-light-speed` 3.20, `eq-light-bending-two-potentials` 3.21, `eq-tidal-relative-acceleration` 3.22, `eq-newtonian-tidal-tensor` 3.23, `eq-point-mass-tidal-tensor` 3.24, `eq-tidal-tensor-trace` 3.25, `eq-dust-ball-volume` 3.26, `eq-metric-from-local-frames` 3.27, `eq-falling-frame-g00` 3.28
- 수학 상자: `math-newton-potential-recap` 3.1
- 정의: `def-weak-equivalence-principle` 3.1, `def-local-inertial-frame-physical` 3.2, `def-newtonian-tidal-tensor` 3.3
- 예제: `ex-binding-energy-falls` 3.1, `ex-drop-tower-residual` 3.2, `ex-pound-rebka-compensation` 3.3, `ex-station-clock-height` 3.4, `ex-earth-core-age` 3.5, `ex-light-across-room` 3.6, `ex-free-fall-lab-size` 3.7, `ex-falling-frame-metric` 3.8, `ex-tossed-clock` 3.9
- 공준: `post-equivalence-principle`
- 정리: `thm-gravitational-redshift` 3.1, `thm-tidal-trace-volume` 3.2
- 손 계산: `calc-gps-clock-rates` 3.1, `calc-tidal-acceleration-earth` 3.2
- 코드: `code-gps-clock-rates` 3.1, `code-tidal-dust-ball` 3.2
- 문제: `prob-clock-height-resolution` 3.1, `prob-slab-line-tidal-tensor` 3.2, `prob-rocket-or-planet` 3.3, `prob-solar-surface-redshift` 3.4, `prob-photon-energy-cycle` 3.5, `prob-galileo-eccentric-clock` 3.6, `prob-newton-from-g00` 3.7, `prob-tunnel-tidal-tensor` 3.8, `prob-saturn-ice-grains` 3.9, `prob-box-of-light-weight` 3.10, `prob-torsion-balance-signal` 3.11

**4장**

- 식: `eq-curved-proper-time` 4.1, `eq-static-observer-ruler` 4.2, `eq-proper-volume-element` 4.3, `eq-rotating-metric` 4.4, `eq-clock-ring-gap` 4.5, `eq-geodesic-lagrangian` 4.6, `eq-geodesic-lowered` 4.7, `eq-geodesic-curved` 4.8, `eq-rindler-christoffel` 4.9, `eq-free-fall-action` 4.10, `eq-proper-time-weak-slow` 4.11, `eq-proper-time-second-variation` 4.12, `eq-newtonian-limit-geodesic` 4.13, `eq-christoffel-itt` 4.14, `eq-weak-field-christoffel` 4.15, `eq-local-inertial-conditions` 4.16, `eq-local-inertial-error` 4.17, `eq-expanding-local-coordinates` 4.18, `eq-covariant-derivative-curved` 4.19, `eq-derivative-along-worldline` 4.20, `eq-static-observer-acceleration` 4.21, `eq-minimal-coupling-rule` 4.22, `eq-contracted-christoffel` 4.23, `eq-divergence-sqrt-g` 4.24, `eq-divergence-two-index` 4.25, `eq-curved-charge` 4.26, `eq-curved-stress-energy-conservation` 4.27, `eq-static-fluid-equilibrium` 4.28, `eq-expanding-fluid-energy` 4.29, `eq-killing-conserved-quantity` 4.30, `eq-static-observer-energy` 4.31, `eq-static-observer-redshift` 4.32, `eq-fall-speed-static` 4.33, `eq-momentum-redshift` 4.34, `eq-curved-scalar-action` 4.35, `eq-curved-klein-gordon` 4.36, `eq-scalar-expanding-universe` 4.37, `eq-curved-maxwell-equations` 4.38, `eq-maxwell-conformal` 4.39, `eq-geometric-optics-null` 4.40
- 예제: `ex-expanding-universe-reading` 4.1, `ex-equator-clock-ring` 4.2, `ex-rindler-christoffel` 4.3, `ex-thrown-ball-proper-time` 4.4, `ex-expanding-local-inertial` 4.5, `ex-static-observer-acceleration` 4.6, `ex-expanding-fluid-energy` 4.7, `ex-fall-from-rest-far-away` 4.8, `ex-expanding-photon-momentum` 4.9, `ex-scalar-expanding-universe` 4.10, `ex-maxwell-expanding-universe` 4.11
- 수학 상자: `math-levi-civita-summary` 4.1, `math-normal-coordinates-summary` 4.2, `math-covariant-derivative-summary` 4.3
- 정리: `thm-christoffel-from-geodesic-lagrangian` 4.1, `thm-newtonian-limit-geodesic` 4.2, `thm-killing-conserved-quantity` 4.3
- 손 계산: `calc-flrw-christoffel` 4.1, `calc-weak-field-geodesic` 4.2
- 코드: `code-christoffel-from-metric` 4.1, `code-geodesic-integration` 4.2
- 정의: `def-local-inertial-coordinates` 4.1, `def-minimal-coupling` 4.2
- 문제: `prob-mercator-map-scale` 4.1, `prob-milne-christoffel` 4.2, `prob-rotating-frame-christoffel` 4.3, `prob-rindler-fall-conserved` 4.4, `prob-static-point-charge` 4.5, `prob-weak-field-light-speed` 4.6, `prob-schwarzschild-radial-equation` 4.7, `prob-code-second-order-metric` 4.8, `prob-code-two-free-falls` 4.9, `prob-conformal-coupling` 4.10

**5장**

- 식: `eq-commutator-local-inertial` 5.1, `eq-riemann-local-inertial` 5.2, `eq-weak-field-tidal-riemann` 5.3, `eq-riemann-component-count` 5.4, `eq-normal-coordinate-metric` 5.5, `eq-normal-volume-element` 5.6, `eq-deviation-vectors` 5.7, `eq-geodesic-deviation` 5.8, `eq-relativistic-tidal-tensor` 5.9, `eq-ricci-and-scalar` 5.10, `eq-dust-volume-ricci` 5.11, `eq-ricci-weyl-decomposition` 5.12, `eq-tidal-tensor-split` 5.13, `eq-weak-field-ricci` 5.14, `eq-small-sphere-area` 5.15, `eq-second-bianchi` 5.16, `eq-contracted-bianchi-ricci` 5.17, `eq-einstein-tensor` 5.18, `eq-einstein-tensor-divergence` 5.19, `eq-einstein-tensor-00` 5.20, `eq-sectional-curvature` 5.21, `eq-sectional-contractions` 5.22, `eq-flrw-sectional` 5.23, `eq-flrw-einstein-tensor` 5.24, `eq-conformal-flat-curvature` 5.25, `eq-maximally-symmetric-lorentzian` 5.26, `eq-de-sitter-hyperboloid` 5.27, `eq-de-sitter-projection-metric` 5.28, `eq-de-sitter-riemann` 5.29, `eq-de-sitter-global` 5.30, `eq-de-sitter-tidal` 5.31, `eq-de-sitter-boost-norm` 5.32, `eq-gauss-bonnet-density` 5.33, `eq-weyl-squared-4d` 5.34, `eq-weyl-squared-general` 5.35, `eq-quadratic-basis-change` 5.36, `eq-maximally-symmetric-quadratic-invariants` 5.37, `eq-quadratic-from-sectional` 5.38, `eq-schwarzschild-kretschmann` 5.39, `eq-gauss-bonnet-chern` 5.40, `eq-warped-sphere-euler` 5.41, `eq-product-spheres-invariants` 5.42
- 수학 상자: `math-riemann-tensor-summary` 5.1, `math-riemann-symmetries-summary` 5.2, `math-maximally-symmetric-summary` 5.3
- 예제: `ex-two-dim-static-curvature` 5.1, `ex-fill-riemann-components` 5.2, `ex-read-curvature-from-galaxies` 5.3, `ex-tool-beside-station` 5.4, `ex-weak-field-ricci-weyl` 5.5, `ex-einstein-space-constant` 5.6, `ex-expanding-universe-six-curvatures` 5.7, `ex-de-sitter-killing-vectors` 5.8, `ex-product-of-spheres` 5.9
- 정리: `thm-riemann-component-count` 5.1, `thm-geodesic-deviation` 5.2, `thm-dust-volume-ricci` 5.3, `thm-einstein-tensor-divergence` 5.4, `thm-gauss-bonnet-chern` 5.5
- 정의: `def-einstein-tensor` 5.1, `def-de-sitter-hyperboloid` 5.2, `def-curvature-quadratic-invariants` 5.3
- 손 계산: `calc-sphere-geodesic-deviation` 5.1, `calc-s4-quadratic-invariants` 5.2
- 코드: `code-riemann-from-metric` 5.1, `code-curvature-invariants` 5.2
- 문제: `prob-torus-curvature` 5.1, `prob-circumference-measures-radius` 5.2, `prob-vanishing-curvature-universe` 5.3, `prob-tide-at-horizon` 5.4, `prob-equal-spheres-einstein` 5.5, `prob-moving-observer-tides` 5.6, `prob-anti-de-sitter-refocus` 5.7, `prob-riemann-sign-translation` 5.8, `prob-code-plane-wave-invariants` 5.9, `prob-weyl-squared-conformal` 5.10

**6장**

- 식: `eq-energy-density-observer` 6.1, `eq-field-equation-ansatz` 6.2, `eq-ricci-divergence` 6.3, `eq-einstein-combination` 6.4, `eq-einstein-equation` 6.5, `eq-einstein-trace` 6.6, `eq-einstein-equation-trace-reversed` 6.7, `eq-static-weak-metric` 6.8, `eq-newtonian-limit-poisson` 6.9, `eq-rtt-laplacian` 6.10, `eq-static-weak-ricci` 6.11, `eq-static-weak-einstein` 6.12, `eq-poisson-with-pressure` 6.13, `eq-ball-volume-einstein` 6.14, `eq-lovelock-tensor` 6.15, `eq-quadratic-divergence` 6.16, `eq-vacuum-energy-density` 6.17, `eq-effective-cosmological-constant` 6.18, `eq-newtonian-with-lambda` 6.19, `eq-turnaround-radius` 6.20, `eq-lambda-vacuum-curvature` 6.21, `eq-static-lambda-solution` 6.22, `eq-de-sitter-static-patch` 6.23, `eq-static-patch-embedding` 6.24, `eq-static-radial-motion` 6.25, `eq-de-sitter-radial-fall` 6.26, `eq-einstein-constraints` 6.27, `eq-bianchi-split` 6.28, `eq-constraint-propagation` 6.29, `eq-expanding-universe-field-equations` 6.30, `eq-gravity-degrees-of-freedom` 6.31, `eq-perfect-fluid-energy-conditions` 6.32, `eq-einstein-equation-d-dimensions` 6.33, `eq-weak-field-d-dimensions` 6.34, `eq-point-mass-d-dimensions` 6.35, `eq-deficit-angle` 6.36, `eq-newton-constant-dimension` 6.37, `eq-planck-scales` 6.38, `eq-einstein-equation-si` 6.39
- 수학 상자: `math-einstein-tensor-recap` 6.1
- 예제: `ex-ricci-proportional-stress` 6.1, `ex-box-of-light-active-mass` 6.2, `ex-earth-radius-excess` 6.3, `ex-ricci-product-candidate` 6.4, `ex-turnaround-radius` 6.5, `ex-de-sitter-free-fall` 6.6, `ex-expanding-universe-constraint` 6.7, `ex-scalar-field-energy-conditions` 6.8, `ex-point-mass-three-dimensions` 6.9, `ex-curvature-of-water` 6.10
- 공준: `post-einstein-equation`
- 정리: `thm-newtonian-limit-coupling` 6.1, `thm-lovelock-uniqueness` 6.2, `thm-einstein-constraint-equations` 6.3, `thm-perfect-fluid-energy-conditions` 6.4
- 손 계산: `calc-newtonian-limit-coupling` 6.1, `calc-vacuum-energy-numbers` 6.2
- 코드: `code-einstein-tensor-check` 6.1, `code-vacuum-energy-scales` 6.2
- 정의: `def-cosmological-constant` 6.1, `def-energy-conditions` 6.2
- 문제: `prob-trace-three-materials` 6.1, `prob-de-sitter-observer-redshift` 6.2, `prob-only-g-tt-slab` 6.3, `prob-domain-wall-and-string` 6.4, `prob-einstein-static-universe` 6.5, `prob-electromagnetic-energy-conditions` 6.6, `prob-code-bianchi-coefficient` 6.7, `prob-code-constraint-violation` 6.8, `prob-dimensionless-g-lambda` 6.9, `prob-zero-point-cutoff` 6.10

**7장**

- 식: `eq-scalar-density-action` 7.1, `eq-divergence-theorem-normal` 7.2, `eq-inverse-metric-variation` 7.3, `eq-sqrt-g-variation` 7.4, `eq-christoffel-variation` 7.5, `eq-ricci-tensor-variation` 7.6, `eq-riemann-variation` 7.7, `eq-ricci-tensor-variation-metric` 7.8, `eq-curvature-boundary-vector` 7.9, `eq-ricci-scalar-variation` 7.10, `eq-conformal-curvature-variation` 7.11, `eq-bump-curvature` 7.12, `eq-einstein-hilbert-action` 7.13, `eq-einstein-hilbert-variation` 7.14, `eq-einstein-equation-from-action` 7.15, `eq-newtonian-reduced-action` 7.16, `eq-mechanics-boundary-term` 7.17, `eq-gibbons-hawking-york-term` 7.18, `eq-action-with-boundary-variation` 7.19, `eq-boundary-normal-derivative` 7.20, `eq-extrinsic-trace-variation` 7.21, `eq-minisuperspace-curvature` 7.22, `eq-minisuperspace-action` 7.23, `eq-reduced-variation-dictionary` 7.24, `eq-metric-stress-energy` 7.25, `eq-stress-energy-from-lagrangian` 7.26, `eq-particle-metric-stress-energy` 7.27, `eq-scalar-field-stress-energy` 7.28, `eq-maxwell-metric-stress-energy` 7.29, `eq-metric-diffeomorphism` 7.30, `eq-f-of-r-field-equation` 7.31, `eq-two-integrations-by-parts` 7.32, `eq-f-of-r-trace` 7.33, `eq-f-of-r-constant-curvature` 7.34, `eq-r-squared-scalar` 7.35, `eq-r-squared-potentials` 7.36, `eq-quadratic-gravity-action` 7.37, `eq-ricci-squared-field-equation` 7.38, `eq-generalized-delta-densities` 7.39, `eq-gauss-bonnet-variation-tensor` 7.40, `eq-gauss-bonnet-p-tensor` 7.41, `eq-gauss-bonnet-mixed` 7.42, `eq-five-index-delta` 7.43, `eq-gauss-bonnet-five-dimensions` 7.44, `eq-gauss-bonnet-friedmann` 7.45, `eq-euclidean-rotation-rule` 7.46, `eq-euclidean-scalar-action` 7.47, `eq-euclidean-einstein-hilbert` 7.48, `eq-conformal-factor-action` 7.49, `eq-euclidean-s4-action` 7.50, `eq-s4-conformal-hessian` 7.51
- 수학 상자: `math-divergence-theorem-normal` 7.1
- 예제: `ex-stretch-clock-and-ruler` 7.1, `ex-volume-only-action` 7.2, `ex-sphere-radius-variation` 7.3, `ex-conformal-bump-curvature` 7.4, `ex-newtonian-reduced-action` 7.5, `ex-free-particle-second-derivative` 7.6, `ex-flat-ball-boundary-term` 7.7, `ex-scalar-field-stress-energy` 7.8, `ex-maxwell-metric-stress-energy` 7.9, `ex-quadratic-f-of-r-scalar` 7.10, `ex-gauss-bonnet-expanding-universe` 7.11, `ex-conformal-factor-action` 7.12
- 정리: `thm-palatini-identity` 7.1, `thm-einstein-hilbert-variation` 7.2, `thm-gibbons-hawking-york-variation` 7.3, `thm-diffeomorphism-conservation` 7.4, `thm-f-of-r-field-equation` 7.5, `thm-gauss-bonnet-no-contribution` 7.6
- 정의: `def-einstein-hilbert-action` 7.1, `def-gibbons-hawking-york-term` 7.2, `def-metric-stress-energy` 7.3, `def-euclidean-gravity-action` 7.4
- 손 계산: `calc-minisuperspace-action` 7.1, `calc-euclidean-s4-action` 7.2
- 코드: `code-minisuperspace-variation` 7.1, `code-gauss-bonnet-radius-independence` 7.2
- 문제: `prob-off-diagonal-metric-variation` 7.1, `prob-scalar-conservation-off-shell` 7.2, `prob-warped-timelike-boundary` 7.3, `prob-static-spherical-reduced-action` 7.4, `prob-kinetic-function-fluid` 7.5, `prob-opposite-signature-action` 7.6, `prob-fixed-volume-variation` 7.7, `prob-cubic-curvature-de-sitter` 7.8, `prob-code-ricci-squared-universe` 7.9, `prob-product-spheres-saddle` 7.10, `prob-conformal-scalar-trace` 7.11

**9장**

- 식: `eq-spherical-metric-general` 9.1, `eq-spherical-metric-two-functions` 9.2, `eq-spherical-einstein-components` 9.3, `eq-spherical-field-equations` 9.4, `eq-schwarzschild-metric` 9.5, `eq-schwarzschild-radius` 9.6, `eq-isotropic-radius` 9.7, `eq-schwarzschild-isotropic` 9.8, `eq-isotropic-expansion` 9.9, `eq-flamm-paraboloid` 9.10, `eq-schwarzschild-conserved-quantities` 9.11, `eq-schwarzschild-radial` 9.12, `eq-schwarzschild-effective-potential` 9.13, `eq-schwarzschild-light-radial` 9.14, `eq-capture-impact-parameter` 9.15, `eq-orbit-first-integral` 9.16, `eq-schwarzschild-orbit-equation` 9.17, `eq-schwarzschild-circular-orbit` 9.18, `eq-schwarzschild-kepler` 9.19, `eq-circular-orbit-speed` 9.20, `eq-epicyclic-ratio` 9.21, `eq-isco-radius` 9.22, `eq-perihelion-precession` 9.23, `eq-perihelion-exact-integral` 9.24, `eq-photon-sphere-radius` 9.25, `eq-critical-impact-parameter` 9.26, `eq-light-deflection` 9.27, `eq-light-orbit-first-order` 9.28, `eq-light-deflection-gamma` 9.29, `eq-strong-deflection` 9.30, `eq-shapiro-delay` 9.31, `eq-shapiro-frequency-shift` 9.32, `eq-schwarzschild-redshift` 9.33, `eq-orbiting-emitter-redshift` 9.34, `eq-tov-equation` 9.35, `eq-constant-density-pressure` 9.36, `eq-buchdahl-bound` 9.37
- 정리: `thm-birkhoff` 9.1, `thm-perihelion-precession` 9.2, `thm-light-deflection` 9.3, `thm-buchdahl-bound` 9.4
- 예제: `ex-hollow-shell-interior` 9.1, `ex-proper-radial-distance` 9.2, `ex-capture-slow-particle` 9.3, `ex-s2-star` 9.4, `ex-deflection-gamma` 9.5, `ex-shapiro-mars` 9.6, `ex-isco-gas-light` 9.7, `ex-neutron-star-compactness` 9.8
- 정의: `def-schwarzschild-metric` 9.1
- 손 계산: `calc-mercury-precession` 9.1, `calc-light-deflection-sun` 9.2, `calc-constant-density-star` 9.3
- 코드: `code-schwarzschild-orbits` 9.1, `code-light-deflection-exact` 9.2, `code-tov-neutron-gas` 9.3
- 문제: `prob-schwarzschild-christoffel` 9.1, `prob-orbiting-and-hovering-clocks` 9.2, `prob-perihelion-other-planets` 9.3, `prob-isotropic-inversion` 9.4, `prob-einstein-ring` 9.5, `prob-light-escape-cone` 9.6, `prob-falling-emitter` 9.7, `prob-code-isco-plunge` 9.8, `prob-uniform-star-binding` 9.9, `prob-ppn-perihelion` 9.10, `prob-running-coupling-orbit` 9.11

**11장**

- 정의: `def-flrw-metric` 11.1, `def-luminosity-distance` 11.2, `def-particle-horizon` 11.3, `def-cosmological-event-horizon` 11.4, `def-de-sitter-spacetime` 11.5
- 식: `eq-flrw-metric` 11.1, `eq-flrw-metric-chi` 11.2, `eq-hubble-law` 11.3, `eq-friedmann-constraint` 11.4, `eq-friedmann-acceleration` 11.5, `eq-flrw-fluid-continuity` 11.6, `eq-friedmann-newtonian-energy` 11.7, `eq-density-parameters` 11.8, `eq-deceleration-parameter` 11.9, `eq-scale-factor-solutions` 11.10, `eq-hubble-function` 11.11, `eq-radiation-temperature` 11.12, `eq-cosmological-redshift` 11.13, `eq-comoving-distance-redshift` 11.14, `eq-luminosity-distance` 11.15, `eq-luminosity-distance-expansion` 11.16, `eq-flrw-conformal` 11.17, `eq-particle-horizon` 11.18, `eq-cosmological-event-horizon` 11.19, `eq-lcdm-scale-factor` 11.20, `eq-lcdm-age` 11.21, `eq-evolving-dark-energy-density` 11.22, `eq-de-sitter-radius-lambda` 11.23, `eq-de-sitter-global-slicing` 11.24, `eq-de-sitter-flat-slicing` 11.25, `eq-euclidean-de-sitter-metrics` 11.26, `eq-euclidean-static-angles` 11.27, `eq-de-sitter-temperature` 11.28, `eq-euclidean-de-sitter-action` 11.29, `eq-comoving-hubble-radius` 11.30, `eq-required-efolds` 11.31, `eq-inflaton-equations` 11.32, `eq-slow-roll-ratios` 11.33, `eq-slow-roll-conditions` 11.34, `eq-efolds-integral` 11.35
- 수학 상자: `math-constant-curvature-slice` 11.1
- 정리: `thm-cosmological-principle-flrw` 11.1, `thm-friedmann-equations` 11.2, `thm-euclidean-de-sitter-sphere` 11.3
- 예제: `ex-counting-galaxies-curved-space` 11.1, `ex-deceleration-dust-lambda` 11.2, `ex-matter-radiation-equality` 11.3, `ex-supernova-dimming` 11.4, `ex-cmb-causal-patches` 11.5, `ex-evolving-dark-energy` 11.6, `ex-euclidean-tip-area` 11.7, `ex-required-efolds` 11.8
- 손 계산: `calc-lcdm-age` 11.1, `calc-de-sitter-euclidean` 11.2, `calc-slow-roll-quadratic` 11.3
- 코드: `code-friedmann-integration` 11.1, `code-de-sitter-slicings` 11.2, `code-inflaton-rolling` 11.3
- 문제: `prob-conformal-christoffel` 11.1, `prob-milne-distances` 11.2, `prob-surface-brightness` 11.3, `prob-closed-dust-cycloid` 11.4, `prob-negative-lambda-universe` 11.5, `prob-redshift-drift` 11.6, `prob-code-supernova-distances` 11.7, `prob-flat-slicing-incomplete` 11.8, `prob-exponential-potential` 11.9, `prob-running-couplings-cosmology` 11.10

**12장**

- 정의: `def-metric-perturbation-flat` 12.1, `def-fierz-pauli-action` 12.2, `def-trace-reversed-perturbation` 12.3, `def-transverse-traceless-gauge` 12.4
- 식: `eq-metric-perturbation` 12.1, `eq-inverse-metric-first-order` 12.2, `eq-linearized-christoffel` 12.3, `eq-linearized-riemann` 12.4, `eq-linearized-riemann-0i0j` 12.5, `eq-linearized-gauge-transformation` 12.6, `eq-linearized-ricci` 12.7, `eq-linearized-einstein-tensor` 12.8, `eq-linearized-bianchi` 12.9, `eq-fierz-pauli-lagrangian` 12.10, `eq-second-order-action` 12.11, `eq-linearized-einstein-equation` 12.12, `eq-trace-reversed-perturbation` 12.13, `eq-linearized-einstein-trace-reversed` 12.14, `eq-harmonic-gauge-condition` 12.15, `eq-linearized-einstein-harmonic` 12.16, `eq-harmonic-gauge-shift` 12.17, `eq-linearized-retarded-solution` 12.18, `eq-weak-field-metric-static` 12.19, `eq-deflection-line-integral` 12.20, `eq-projected-mass-deflection` 12.21, `eq-line-integral-two-over-b` 12.22, `eq-flat-rotation-deflection` 12.23, `eq-gravitomagnetic-potential` 12.24, `eq-svt-decomposition-flat` 12.25, `eq-svt-gauge-transformation` 12.26, `eq-gauge-invariant-potentials` 12.27, `eq-svt-einstein-tensor` 12.28, `eq-tt-wave-equation` 12.29, `eq-graviton-polarization-number` 12.30, `eq-residual-gauge-plane-wave` 12.31, `eq-tt-gauge-conditions` 12.32, `eq-tt-plane-wave` 12.33, `eq-tt-projector` 12.34, `eq-tt-riemann` 12.35, `eq-polarization-rotation` 12.36, `eq-de-donder-gauge-fixing` 12.37, `eq-gauge-fixed-lagrangian` 12.38, `eq-symmetric-identity-trace-projector` 12.39, `eq-de-donder-kinetic-operator` 12.40, `eq-kinetic-operator-inverse` 12.41, `eq-graviton-propagator-flat` 12.42, `eq-sourced-perturbation-momentum` 12.43, `eq-graviton-exchange-amplitude` 12.44, `eq-propagator-residue-two-polarizations` 12.45
- 예제: `ex-two-plane-ripples` 12.1, `ex-rocket-pure-gauge` 12.2, `ex-static-fierz-pauli` 12.3, `ex-gauge-fixes-coefficients` 12.4, `ex-mass-cannot-switch-on` 12.5, `ex-flat-rotation-lens` 12.6, `ex-rotating-source` 12.7, `ex-breathing-star` 12.8, `ex-polarization-rotation` 12.9, `ex-exchange-light-factor-two` 12.10
- 정리: `thm-linearized-gauge-transformation` 12.1, `thm-flat-perturbation-pure-gauge` 12.2, `thm-fierz-pauli-from-einstein-hilbert` 12.3, `thm-harmonic-gauge-reachable` 12.4, `thm-light-deflection-weak-field` 12.5, `thm-graviton-degrees-of-freedom` 12.6
- 수학 상자: `math-closed-one-form-recap` 12.1
- 손 계산: `calc-linearized-static-source` 12.1, `calc-graviton-polarization-count` 12.2
- 코드: `code-linearized-einstein-check` 12.1, `code-de-donder-propagator` 12.2
- 문제: `prob-quadratic-perturbation-curvature` 12.1, `prob-constant-perturbation` 12.2, `prob-trace-reversal-d-dimensions` 12.3, `prob-moving-lens` 12.4, `prob-light-beams` 12.5, `prob-sign-normalization-translation` 12.6, `prob-gyroscope-frame-dragging` 12.7, `prob-massive-graviton-count` 12.8, `prob-general-alpha-propagator` 12.9, `prob-code-quadratic-action-fit` 12.10

**8장**

- 식: `eq-spinor-half-angle` 8.1, `eq-stretch-and-rotation-generators` 8.2, `eq-polar-frame-spinor` 8.3, `eq-lorentzian-tetrad-metric` 8.4, `eq-tetrad-inverse-relations` 8.5, `eq-tetrad-determinant` 8.6, `eq-curved-gamma-matrices` 8.7, `eq-tetrad-local-lorentz` 8.8, `eq-rindler-frame-boost` 8.9, `eq-falling-tetrad` 8.10, `eq-falling-frame-metric` 8.11, `eq-lorentzian-structure-equations` 8.12, `eq-spin-connection-antisymmetry` 8.13, `eq-lorentz-connection-gauge-law` 8.14, `eq-diagonal-tetrad-connection` 8.15, `eq-rindler-spin-connection` 8.16, `eq-curvature-two-form-components` 8.17, `eq-flrw-spin-connection` 8.18, `eq-flrw-curvature-forms` 8.19, `eq-lorentzian-bianchi-forms` 8.20, `eq-four-tetrads-wedge` 8.21, `eq-tetrad-einstein-hilbert` 8.22, `eq-first-order-omega-variation` 8.23, `eq-torsion-field-equation` 8.24, `eq-first-order-tetrad-variation` 8.25, `eq-first-order-minisuperspace` 8.26, `eq-lifted-generator-commutator` 8.27, `eq-lorentzian-spinor-derivative` 8.28, `eq-curved-dirac-action` 8.29, `eq-curved-dirac-equation` 8.30, `eq-symmetric-dirac-lagrangian` 8.31, `eq-dirac-current-conservation` 8.32, `eq-dirac-operator-flrw` 8.33, `eq-dirac-stress-energy` 8.34, `eq-dirac-expanding-energy` 8.35, `eq-lorentzian-spinor-curvature` 8.36, `eq-lichnerowicz-lorentzian` 8.37, `eq-three-gamma-reduction` 8.38, `eq-lorentzian-gamma-riemann` 8.39, `eq-flrw-dirac-squared` 8.40, `eq-electron-geometric-optics` 8.41, `eq-neutron-gravity-phase` 8.42, `eq-euclidean-dirac-action` 8.43, `eq-sphere-killing-spinor` 8.44, `eq-dirac-spectrum-s4` 8.45, `eq-dirac-on-product` 8.46, `eq-shifted-dirac-square` 8.47, `eq-dirac-split-of-harmonics` 8.48, `eq-dirac-degeneracy-recursion` 8.49, `eq-dirac-heat-trace-s4` 8.50, `eq-dirac-operator-diagonal` 8.51
- 정리: `thm-no-spinor-from-coordinates` 8.1, `thm-diagonal-tetrad-connection` 8.2, `thm-first-order-torsion-free` 8.3, `thm-spinor-derivative-covariance` 8.4, `thm-lichnerowicz-lorentzian` 8.5, `thm-dirac-spectrum-s4` 8.6
- 예제: `ex-polar-frame-constant-spinor` 8.1, `ex-rindler-frames` 8.2, `ex-falling-frame-black-hole` 8.3, `ex-rindler-spin-connection` 8.4, `ex-first-order-expanding-universe` 8.5, `ex-dirac-expanding-universe` 8.6, `ex-curvature-versus-electron-mass` 8.7, `ex-neutron-gravity-phase` 8.8, `ex-stereographic-killing-spinor` 8.9
- 정의: `def-lorentzian-tetrad` 8.1, `def-local-lorentz-transformation` 8.2, `def-first-order-gravity-action` 8.3, `def-curved-dirac-action` 8.4
- 수학 상자: `math-cartan-structure-summary` 8.1
- 손 계산: `calc-flrw-cartan` 8.1, `calc-flrw-dirac-square` 8.2, `calc-dirac-heat-trace-s4` 8.3
- 코드: `code-cartan-curvature-forms` 8.1, `code-spinor-connection-sign` 8.2, `code-dirac-heat-trace-s4` 8.3
- 문제: `prob-falling-observer-light` 8.1, `prob-curved-space-flrw-cartan` 8.2, `prob-kasner-cartan` 8.3, `prob-falling-frame-connection` 8.4, `prob-clifford-sign-translation` 8.5, `prob-dirac-conformal-invariance` 8.6, `prob-local-lorentz-symmetric-stress` 8.7, `prob-torsion-equation-rank` 8.8, `prob-symmetric-tetrad-expansion` 8.9, `prob-matter-heat-coefficients` 8.10, `prob-torsion-from-spin` 8.11, `prob-dirac-spectrum-any-dimension` 8.12

**10장**

- 식: `eq-hovering-acceleration` 10.1, `eq-schwarzschild-infall-proper-time` 10.2, `eq-infall-coordinate-time` 10.3, `eq-tortoise-coordinate` 10.4, `eq-ingoing-null-coordinate` 10.5, `eq-eddington-finkelstein-metric` 10.6, `eq-outgoing-light-ef` 10.7, `eq-light-shell-horizon` 10.8, `eq-maximum-interior-time` 10.9, `eq-last-light-redshift` 10.10, `eq-kruskal-coordinates` 10.11, `eq-kruskal-metric` 10.12, `eq-kruskal-relations` 10.13, `eq-kruskal-boost` 10.14, `eq-surface-gravity-static` 10.15, `eq-surface-gravity-schwarzschild` 10.16, `eq-near-horizon-exact` 10.17, `eq-near-horizon-rindler` 10.18, `eq-hover-inverse-distance` 10.19, `eq-euclidean-schwarzschild` 10.20, `eq-hawking-temperature` 10.21, `eq-euclidean-schwarzschild-action` 10.22, `eq-bekenstein-hawking-entropy` 10.23, `eq-euclidean-metric-with-lapse` 10.24, `eq-euclidean-action-two-terms` 10.25, `eq-reissner-nordstrom-metric` 10.26, `eq-reissner-nordstrom-horizons` 10.27, `eq-reissner-nordstrom-surface-gravity` 10.28, `eq-kerr-metric` 10.29, `eq-black-hole-shadow-size` 10.30
- 예제: `ex-distance-to-horizon` 10.1, `ex-light-shell-horizon` 10.2, `ex-lights-from-both-sides` 10.3, `ex-de-sitter-surface-gravity` 10.4, `ex-hover-above-horizon` 10.5, `ex-entropy-of-tea` 10.6, `ex-charged-black-hole` 10.7, `ex-no-standing-still` 10.8, `ex-gw150914-separation` 10.9
- 정의: `def-tortoise-coordinate` 10.1, `def-event-horizon-schwarzschild` 10.2, `def-surface-gravity-static` 10.3
- 정리: `thm-inside-r-decreases` 10.1, `thm-euclidean-schwarzschild-period` 10.2, `thm-euclidean-schwarzschild-action` 10.3
- 손 계산: `calc-infall-proper-time` 10.1, `calc-hawking-temperature-solar` 10.2, `calc-black-hole-shadow-angle` 10.3
- 코드: `code-infall-geodesic` 10.1, `code-euclidean-action-mass` 10.2, `code-ring-versus-shadow` 10.3
- 문제: `prob-painleve-gullstrand` 10.1, `prob-drop-from-rest` 10.2, `prob-area-merger-bound` 10.3, `prob-ef-christoffel` 10.4, `prob-kruskal-exponent` 10.5, `prob-two-temperatures` 10.6, `prob-rotational-energy` 10.7, `prob-evaporation-estimate` 10.8, `prob-last-photon` 10.9, `prob-ringdown-light-ring` 10.10, `prob-code-thick-light-shell` 10.11, `prob-minimum-mass-running-g` 10.12

**14장**

- 정의: `def-background-fluctuation-split` 14.1, `def-gravity-hessian` 14.2, `def-lichnerowicz-laplacian` 14.3, `def-background-gauge-fixing` 14.4, `def-york-decomposition` 14.5, `def-conformal-killing-vector` 14.6
- 식: `eq-background-fluctuation-split` 14.1, `eq-background-euclidean-action` 14.2, `eq-inverse-metric-expansion` 14.3, `eq-sqrt-g-expansion` 14.4, `eq-connection-difference` 14.5, `eq-christoffel-first-variation` 14.6, `eq-curvature-difference` 14.7, `eq-ricci-difference` 14.8, `eq-ricci-tensor-first-variation` 14.9, `eq-ricci-scalar-first-variation` 14.10, `eq-commutator-divergence` 14.11, `eq-gamma-squared-action` 14.12, `eq-christoffel-square-expansion` 14.13, `eq-hessian-convention` 14.14, `eq-einstein-hilbert-second-variation` 14.15, `eq-densitized-inverse-second` 14.16, `eq-crossed-derivative-exchange` 14.17, `eq-first-variation-background` 14.18, `eq-hessian-operator-form` 14.19, `eq-second-variation-flat` 14.20, `eq-einstein-background` 14.21, `eq-background-equation-defect` 14.22, `eq-lichnerowicz-laplacian` 14.23, `eq-hessian-einstein-background` 14.24, `eq-sphere-background` 14.25, `eq-lichnerowicz-sphere` 14.26, `eq-tt-curvature-shift` 14.27, `eq-background-gauge-transformation` 14.28, `eq-fluctuation-gauge-transformation` 14.29, `eq-hessian-ward-identity` 14.30, `eq-gauge-direction-einstein` 14.31, `eq-background-gauge-fixing` 14.32, `eq-hessian-de-donder-gauge` 14.33, `eq-faddeev-popov-operator-gravity` 14.34, `eq-ghost-action` 14.35, `eq-ghost-components` 14.36, `eq-york-decomposition` 14.37, `eq-york-divergence-identities` 14.38, `eq-york-decomposition-norms` 14.39, `eq-conformal-killing-equation` 14.40, `eq-york-excluded-modes` 14.41, `eq-york-jacobians` 14.42, `eq-sphere-tensor-spectrum` 14.43, `eq-york-gauge-split` 14.44, `eq-hessian-block-form` 14.45, `eq-hessian-tt-block` 14.46, `eq-hessian-vector-block` 14.47, `eq-hessian-scalar-blocks` 14.48, `eq-sigma-direction-value` 14.49, `eq-hessian-on-shell-scalar` 14.50, `eq-gauge-condition-york` 14.51, `eq-hessian-gauge-fixed-blocks` 14.52, `eq-f-of-r-euclidean-action` 14.53, `eq-f-of-r-tangent` 14.54, `eq-f-of-r-replacement` 14.55, `eq-ricci-scalar-york` 14.56, `eq-f-of-r-hessian-sphere` 14.57, `eq-f-of-r-on-shell-scalar` 14.58, `eq-r-squared-conformal-operator` 14.59
- 정리: `thm-metric-expansion` 14.1, `thm-connection-difference` 14.2, `thm-curvature-difference` 14.3, `thm-curvature-first-variation` 14.4, `thm-gamma-squared-action` 14.5, `thm-einstein-hilbert-second-variation` 14.6, `thm-hessian-einstein-background` 14.7, `thm-hessian-gauge-direction` 14.8, `thm-hessian-de-donder-gauge` 14.9, `thm-york-decomposition-norms` 14.10, `thm-conformal-killing-sphere` 14.11, `thm-york-existence` 14.12, `thm-hessian-york-blocks` 14.13, `thm-f-of-r-hessian-sphere` 14.14
- 예제: `ex-single-direction-stretch` 14.1, `ex-conformal-fluctuation-curvature` 14.2, `ex-displaced-background-curvature` 14.3, `ex-uniform-dilation-second-order` 14.4, `ex-two-spheres-negative-direction` 14.5, `ex-squashed-three-sphere` 14.6, `ex-pushed-sphere-second-order` 14.7, `ex-york-norm-two-sphere` 14.8, `ex-r-squared-and-conformal-sign` 14.9
- 코드: `code-cadabra-metric-expansion` 14.1, `code-hessian-complex-step` 14.2, `code-hessian-blocks-symbolic` 14.3, `code-york-scalar-block-numeric` 14.4
- 손 계산: `calc-second-variation-flat-check` 14.1, `calc-hessian-s4-lowest-modes` 14.2, `calc-f-of-r-hessian-s4` 14.3
- 수학 상자: `math-faddeev-popov-statement` 14.1
- 문제: `prob-third-order-volume` 14.1, `prob-lichnerowicz-sign-translation` 14.2, `prob-no-tt-on-two-sphere` 14.3, `prob-two-dimensional-einstein-hilbert` 14.4, `prob-diagonal-gauge-family` 14.5, `prob-svt-and-york` 14.6, `prob-on-shell-one-loop-sphere` 14.7, `prob-code-sphere-mode-count` 14.8

**15장**

- 정의: `def-foliation-lapse-shift` 15.1, `def-induced-spatial-metric` 15.2, `def-extrinsic-curvature` 15.3, `def-minisuperspace` 15.4, `def-adm-energy` 15.5
- 식: `eq-hypersurface-unit-normal` 15.1, `eq-time-vector-split` 15.2, `eq-adm-metric` 15.3, `eq-adm-inverse-metric` 15.4, `eq-adm-determinant` 15.5, `eq-induced-metric-projector` 15.6, `eq-spatial-covariant-derivative` 15.7, `eq-extrinsic-curvature-definition` 15.8, `eq-normal-acceleration-lapse` 15.9, `eq-normal-gradient-split` 15.10, `eq-extrinsic-curvature-christoffel` 15.11, `eq-extrinsic-curvature-adm` 15.12, `eq-volume-expansion-rate` 15.13, `eq-gauss-equation` 15.14, `eq-codazzi-equation` 15.15, `eq-gauss-twice-contracted` 15.16, `eq-codazzi-contracted` 15.17, `eq-ricci-scalar-3plus1` 15.18, `eq-adm-lagrangian` 15.19, `eq-adm-boundary-cancel` 15.20, `eq-lapse-variation` 15.21, `eq-dewitt-supermetric` 15.22, `eq-supermetric-signature` 15.23, `eq-adm-canonical-momentum` 15.24, `eq-adm-momentum-inverse` 15.25, `eq-adm-hamiltonian` 15.26, `eq-adm-constraint-densities` 15.27, `eq-kinetic-in-momenta` 15.28, `eq-adm-hamilton-equations` 15.29, `eq-extrinsic-curvature-evolution` 15.30, `eq-hamiltonian-constraint` 15.31, `eq-momentum-constraint` 15.32, `eq-constraints-with-matter` 15.33, `eq-constraint-algebra` 15.34, `eq-constraint-propagation-canonical` 15.35, `eq-conformal-hamiltonian-constraint` 15.36, `eq-two-hole-conformal-factor` 15.37, `eq-minisuperspace-lagrangian` 15.38, `eq-minisuperspace-hamiltonian` 15.39, `eq-minisuperspace-constraint` 15.40, `eq-kasner-lagrangian` 15.41, `eq-asymptotic-flatness` 15.42, `eq-adm-total-hamiltonian` 15.43, `eq-adm-energy` 15.44, `eq-two-hole-binding-energy` 15.45
- 예제: `ex-falling-clock-slices` 15.1, `ex-expanding-universe-extrinsic` 15.2, `ex-hyperboloid-slices-minkowski` 15.3, `ex-expanding-universe-gauss` 15.4, `ex-kinetic-sign-wave-expansion` 15.5, `ex-expanding-universe-momentum` 15.6, `ex-two-black-holes-at-rest` 15.7, `ex-kasner-superspace` 15.8, `ex-binding-energy-two-black-holes` 15.9
- 정리: `thm-gauss-codazzi` 15.1, `thm-adm-lagrangian` 15.2, `thm-adm-hamiltonian` 15.3, `thm-constraint-algebra` 15.4, `thm-adm-degrees-of-freedom` 15.5, `thm-positive-energy` 15.6
- 손 계산: `calc-falling-slice-curvature` 15.1, `calc-minisuperspace-hamiltonian` 15.2, `calc-adm-energy-schwarzschild` 15.3
- 코드: `code-adm-decomposition-check` 15.1, `code-constraint-algebra-check` 15.2, `code-adm-energy-surfaces` 15.3
- 수학 상자: `math-canonical-field-recap` 15.1
- 문제: `prob-read-lapse-shift` 15.1, `prob-rotating-frame-slices` 15.2, `prob-static-star-constraint` 15.3, `prob-k-sign-translation` 15.4, `prob-supermetric-dimension` 15.5, `prob-scalar-field-clock` 15.6, `prob-brown-york-energy` 15.7, `prob-adm-momentum` 15.8, `prob-remaining-six-equations` 15.9, `prob-euclidean-3plus1` 15.10, `prob-code-de-sitter-slicings` 15.11

**13장**

- 식: `eq-tt-wave-metric` 13.1, `eq-tt-proper-separation` 13.2, `eq-tt-geodesic-deviation` 13.3, `eq-tt-separation-solution` 13.4, `eq-gw-polarization-tensors` 13.5, `eq-far-zone-stress-integral` 13.6, `eq-stress-moment-identity` 13.7, `eq-mass-quadrupole-moment` 13.8, `eq-einstein-with-field-stress` 13.9, `eq-matter-field-conservation` 13.10, `eq-newtonian-field-stress` 13.11, `eq-quadrupole-formula` 13.12, `eq-quadrupole-formula-tt` 13.13, `eq-tensor-virial` 13.14, `eq-circular-binary-waveform` 13.15, `eq-averaged-einstein-equation` 13.16, `eq-isaacson-stress-energy` 13.17, `eq-gw-energy-flux` 13.18, `eq-plane-wave-metric-ab` 13.19, `eq-plane-wave-ricci` 13.20, `eq-plane-wave-focusing` 13.21, `eq-quadrupole-angular-power` 13.22, `eq-quadrupole-radiated-power` 13.23, `eq-gw-power-estimate` 13.24, `eq-rotating-rod-power` 13.25, `eq-binary-angular-pattern` 13.26, `eq-binary-gw-power` 13.27, `eq-binary-separation-decay` 13.28, `eq-chirp-mass` 13.29, `eq-chirp-frequency-evolution` 13.30, `eq-time-to-coalescence` 13.31, `eq-chirp-amplitude` 13.32, `eq-standard-siren-distance` 13.33, `eq-kepler-third-derivative` 13.34, `eq-eccentric-power-along-orbit` 13.35, `eq-peters-period-decay` 13.36, `eq-eccentricity-decay` 13.37, `eq-interferometer-response` 13.38, `eq-antenna-pattern` 13.39, `eq-chirp-radiated-energy` 13.40
- 예제: `ex-circular-polarization-ring` 13.1, `ex-gravity-half-of-wave` 13.2, `ex-circular-binary-waveform` 13.3, `ex-plane-wave-focusing` 13.4, `ex-gw150914-energy-flux` 13.5, `ex-rotating-rod-radiation` 13.6, `ex-gw170817-chirp-time` 13.7, `ex-quadrupole-approximation-end` 13.8, `ex-galactic-acceleration-correction` 13.9, `ex-antenna-pattern` 13.10, `ex-gravitational-wave-speed` 13.11
- 정의: `def-mass-quadrupole-moment` 13.1, `def-chirp-mass` 13.2
- 정리: `thm-quadrupole-formula` 13.1, `thm-quadrupole-radiated-power` 13.2, `thm-peters-period-decay` 13.3
- 수학 상자: `math-direction-averages` 13.1
- 손 계산: `calc-hulse-taylor-decay` 13.1, `calc-gw150914-strain` 13.2
- 코드: `code-binary-inspiral` 13.1, `code-interferometer-response` 13.2
- 문제: `prob-tidal-force-on-body` 13.1, `prob-quadrupole-normalization-translation` 13.2, `prob-plane-wave-christoffel` 13.3, `prob-head-on-infall-radiation` 13.4, `prob-pulsar-ellipticity-limit` 13.5, `prob-antenna-pattern-average` 13.6, `prob-radiation-reaction-potential` 13.7, `prob-standard-siren-redshift` 13.8, `prob-code-eccentric-harmonics` 13.9, `prob-gravitational-memory` 13.10
