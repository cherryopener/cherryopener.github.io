/* ==========================================================================
   물리 실험 모음 (field: "phys")
   projectile · incline · atwood · banked-curve · loop · collision · rolling · damped-spring · pendulum
   oscillator · coupled · orbit · lagrange · coriolis · waves · double-slit · efield · random-walk
   heat · ising · double-pendulum · lorenz3d · standard-map · henon-heiles-section · symmetric-top
   qm-packet · qm-spin
   partial-waves · euclidean-paths · lpa-flow · oblique-axes
   qft-effective-potential · qft-mexican-hat · qft-beta-shares · ising-correlation-length
   ========================================================================== */
(function () {
  "use strict";
  const TAU = Math.PI * 2;
  /** 고전 4차 룽게-쿠타. f(state) → 도함수 배열 */
  function rk4(f, y, dt) {
    const k1 = f(y), y2 = y.map((v, i) => v + (dt / 2) * k1[i]);
    const k2 = f(y2), y3 = y.map((v, i) => v + (dt / 2) * k2[i]);
    const k3 = f(y3), y4 = y.map((v, i) => v + dt * k3[i]);
    const k4 = f(y4);
    return y.map((v, i) => v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
  }
  function wl2rgb(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
    else r = 1;
    const f = nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1;
    return [r, g, b].map((c) => Math.round(255 * Math.pow(Math.max(0, c * f), 0.8)));
  }

  /* ======================================================================
     1. 포물선 운동과 공기 저항
     ====================================================================== */
  Lab.register({
    id: "projectile", field: "phys", thumb: "curve",
    title: "포물선 운동 — 공기 저항이 바꾸는 것",
    desc: "발사 속도와 각도, 공기 저항을 바꿔 진공에서의 포물선과 실제 궤적을 비교합니다. 최적 발사각도 계산합니다.",
    tags: ["역학", "포물선", "공기 저항", "RK4"],
    note: "해볼 것: 진공에서는 45°가 최적이지만, 저항(v²에 비례)이 있으면 최적 각도가 45°보다 작아지고 궤적이 비대칭이 됩니다. 저항이 크면 공이 거의 수직으로 떨어지는 '종단 속도' 구간도 보입니다.",
    mount(S) {
      const G = { earth: 9.81, moon: 1.62, mars: 3.71, jupiter: 24.79 };
      const st = { v0: 30, ang: 45, k: 0.01, g: 9.81, t: 0 };
      function sim(ang, k, dt = 0.005) {
        const a = (ang * Math.PI) / 180;
        let y = [0, 0, st.v0 * Math.cos(a), st.v0 * Math.sin(a)];
        const path = [[0, 0, 0]];
        const f = ([, , vx, vy]) => { const v = Math.hypot(vx, vy); return [vx, vy, -k * v * vx, -st.g - k * v * vy]; };
        for (let i = 1; i < 200000; i++) {
          const n = rk4(f, y, dt);
          if (n[1] < 0) { const fr = y[1] / (y[1] - n[1]); path.push([y[0] + (n[0] - y[0]) * fr, 0, i * dt]); break; }
          y = n;
          if (i % 4 === 0) path.push([y[0], y[1], i * dt, y[2], y[3]]);
        }
        return path;
      }
      let pd = [], pv = [], opt = 45;
      function compute() {
        pd = sim(st.ang, st.k); pv = sim(st.ang, 0);
        let best = 0;
        for (let a = 5; a <= 85; a += 1) { const p = sim(a, st.k, 0.02), r = p[p.length - 1][0]; if (r > best) { best = r; opt = a; } }
      }
      compute();
      const cv = S.canvas({ aspect: 0.52, maxHeight: 380 }, (ctx) => {
        const P = VZ.palette();
        const xr = Math.max(...pv.map((p) => p[0]), ...pd.map((p) => p[0])) * 1.05 || 1, yr = Math.max(...pv.map((p) => p[1]), ...pd.map((p) => p[1])) * 1.2 || 1;
        const C = VZ.chart(ctx, null, {
          x: [0, xr], y: [0, yr], xLabel: "수평 거리 (m)", yLabel: "높이 (m)",
          series: [{ data: pv.map((p) => [p[0], p[1]]), color: P.dim, width: 1.6, dash: [6, 5] }, { data: pd.map((p) => [p[0], p[1]]), color: P.accent, width: 2.6 }],
        });
        // 0.25초마다 위치 점
        ctx.fillStyle = VZ.alpha(P.accent, 0.5);
        let next = 0.25;
        pd.forEach((p) => { if (p[2] >= next) { next += 0.25; ctx.beginPath(); ctx.arc(C.X(p[0]), C.Y(p[1]), 2.2, 0, 7); ctx.fill(); } });
        const i = Math.min(pd.length - 1, pd.findIndex((p) => p[2] >= st.t) < 0 ? pd.length - 1 : pd.findIndex((p) => p[2] >= st.t));
        const b = pd[i];
        if (b) {
          ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(C.X(b[0]), C.Y(b[1]), 7, 0, 7); ctx.fill();
          if (b[3] != null) { ctx.strokeStyle = P.text; ctx.fillStyle = P.text; ctx.lineWidth = 1.6; const s = 1.2; VZ.arrow(ctx, C.X(b[0]), C.Y(b[1]), C.X(b[0]) + b[3] * s, C.Y(b[1]) - b[4] * s, 7); }
        }
      });
      S.legend([{ label: "공기 저항 있음", color: (P) => P.accent }, { label: "진공 (포물선)", color: (P) => P.dim, dash: true }]);
      const set = S.stats([{ k: "r", label: "사거리" }, { k: "rv", label: "진공 사거리" }, { k: "h", label: "최고 높이" }, { k: "t", label: "비행 시간" }, { k: "o", label: "최적 각도" }]);
      function upd() {
        compute(); st.t = 0; cv.redraw();
        const last = pd[pd.length - 1];
        set("r", last[0].toFixed(1) + "<small>m</small>"); set("rv", pv[pv.length - 1][0].toFixed(1) + "<small>m</small>");
        set("h", Math.max(...pd.map((p) => p[1])).toFixed(1) + "<small>m</small>"); set("t", last[2].toFixed(2) + "<small>s</small>"); set("o", opt.toFixed(1) + "°");
      }
      S.range({ label: "발사 속도", min: 5, max: 60, step: 1, value: st.v0, fmt: (v) => v + " m/s", onInput: (v) => { st.v0 = v; upd(); } });
      S.range({ label: "발사 각도", min: 5, max: 85, step: 0.5, value: st.ang, fmt: (v) => v + "°", onInput: (v) => { st.ang = v; upd(); } });
      S.range({ label: "공기 저항 계수 k", min: 0, max: 0.05, step: 0.001, value: st.k, fmt: (v) => v.toFixed(3) + " /m", onInput: (v) => { st.k = v; upd(); } });
      S.seg({ label: "중력", options: [["earth", "지구"], ["moon", "달"], ["mars", "화성"], ["jupiter", "목성"]], value: "earth", onChange: (v) => { st.g = G[v]; upd(); } });
      S.button("다시 발사", () => (st.t = 0), { primary: true });
      S.loop((dt) => { const T = pd[pd.length - 1][2]; if (st.t <= T + 0.6) { st.t += dt * Math.max(1, T / 4); cv.redraw(); } });
      upd();
    },
  });

  /* ======================================================================
     2. 빗면 위의 물체와 마찰
     ====================================================================== */
  Lab.register({
    id: "incline", field: "phys", thumb: "incline",
    title: "빗면과 마찰 — 언제 미끄러지기 시작할까",
    desc: "경사각과 마찰 계수를 바꾸며 빗면 위 블록에 작용하는 중력, 수직항력, 마찰력을 자유물체도로 보고, 미끄러지기 시작하는 임계각과 가속도를 확인합니다.",
    tags: ["역학", "마찰", "자유물체도", "뉴턴 법칙"],
    note: "해볼 것: 경사각을 천천히 올려 보세요. tan θ가 μₛ를 넘는 임계각에서 블록이 미끄러지기 시작하고, 마찰력이 최대 정지 마찰력에서 운동 마찰력으로 뚝 떨어집니다. 미끄러지는 동안 경사를 다시 낮추면 임계각보다 낮아도 계속 미끄러지다가, tan θ가 μₖ보다 작아져야 감속해 멈춥니다. 질량을 바꾸면 모든 힘이 같은 비율로 바뀌므로 가속도 g(sin θ − μₖ cos θ)는 그대로입니다.",
    mount(S) {
      const g = 9.81, L = 4, BL = 0.5, D = L - BL; // 빗면 길이, 블록 길이, 블록이 미끄러질 수 있는 거리 (m)
      const MAT = { ice: [0.1, 0.03], wood: [0.5, 0.2], steel: [0.74, 0.57], rubber: [1, 0.8] }; // [μₛ, μₖ] 대략값
      const st = { th: 15, mus: 0.5, muk: 0.2, m: 2, comp: true };
      const rad = (d) => (d * Math.PI) / 180;
      // 블록: 빗면 위 끝에서 잰 위치 x (m), 속도 v, 미끄러진 시간 t. clean은 출발한 뒤 θ·μₖ를 바꾸지 않았다는 뜻
      let x, v, t, vPeak, sliding, atBottom, clean, hist;
      function reset() { x = 0; v = 0; t = 0; vPeak = 0; sliding = false; atBottom = false; clean = true; hist = []; }
      reset();
      const accel = () => g * (Math.sin(rad(st.th)) - st.muk * Math.cos(rad(st.th)));
      const thC = () => (Math.atan(st.mus) * 180) / Math.PI;
      /** 지금 마찰력. 미끄러지면 운동 마찰 μₖN, 멈춰 있으면 정지 마찰이 mg sin θ만큼 버틴다. 바닥에 닿은 뒤에는 null */
      function friction() {
        if (atBottom) return null;
        const th = rad(st.th);
        return sliding ? { f: st.muk * st.m * g * Math.cos(th), kind: "운동" } : { f: st.m * g * Math.sin(th), kind: "정지" };
      }
      /** 최근 0.25초 동안의 v–t 기울기 */
      function slope() {
        if (hist.length < 2 || (!sliding && !atBottom)) return null;
        const [t1, v1] = hist[hist.length - 1];
        for (let i = hist.length - 2; i >= 0; i--) if (t1 - hist[i][0] >= 0.25) return (v1 - hist[i][1]) / (t1 - hist[i][0]);
        return null;
      }
      const [left, right] = S.split(2);
      const cvS = S.canvas({ parent: left, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), th = rad(st.th), c = Math.cos(th), s = Math.sin(th);
        // 가장 가파른 60°에서도 빗면이 들어가고, 왼쪽에는 마찰력 화살표 자리가 남게 한다
        const xb = w - 24, yb = h - 70, Lpx = Math.min(w - 114, (yb - 30) / Math.sin(rad(60))), k = Lpx / L;
        const T = [xb - Lpx * c, yb - Lpx * s], u = [c, s], n = [s, -c]; // 빗면 위 끝, 빗면 아래 방향, 빗면 바깥 방향
        ctx.fillStyle = VZ.alpha(P.dim, 0.1); ctx.fillRect(0, yb, w, h - yb);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, yb); ctx.lineTo(w, yb); ctx.stroke();
        ctx.fillStyle = VZ.alpha(P.dim, 0.16); ctx.strokeStyle = P.dim;
        ctx.beginPath(); ctx.moveTo(T[0], T[1]); ctx.lineTo(xb, yb); ctx.lineTo(T[0], yb); ctx.closePath(); ctx.fill(); ctx.stroke();
        if (th > 0) { ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(xb, yb, 40, Math.PI, Math.PI + th); ctx.stroke(); }
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12); ctx.textAlign = "right"; ctx.textBaseline = "middle";
        ctx.fillText(`θ = ${st.th}°`, xb - 52 * Math.cos(th / 2), yb - 52 * Math.sin(th / 2));
        // 블록 (가운데 점이 자유물체도의 출발점)
        const bw = BL * k, bh = bw * 0.62, d = x * k + bw / 2;
        const C = [T[0] + u[0] * d + n[0] * (bh / 2), T[1] + u[1] * d + n[1] * (bh / 2)];
        ctx.save(); ctx.translate(C[0], C[1]); ctx.rotate(th);
        ctx.fillStyle = VZ.alpha(P.accent, 0.22); ctx.strokeStyle = P.accent; ctx.lineWidth = 1.6;
        ctx.fillRect(-bw / 2, -bh / 2, bw, bh); ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
        ctx.restore();
        ctx.fillStyle = P.text; ctx.beginPath(); ctx.arc(C[0], C[1], 3, 0, 7); ctx.fill();
        const fr = friction();
        if (fr) {
          const mg = st.m * g, N = mg * c, F = 70; // F: mg 화살표 길이(px). 다른 힘은 mg에 비례해 그린다
          // 옆으로 향한 화살표는 끝 너머에, 위아래로 향한 화살표는 끝 오른쪽에 이름을 단다
          const arrow = (dx, dy, col, label, thin) => {
            const len = Math.hypot(dx, dy);
            if (len < 4) return;
            const ex = C[0] + dx, ey = C[1] + dy, ux = dx / len, uy = dy / len, side = Math.abs(ux) > 0.35;
            ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = thin ? 1.4 : 2.6; ctx.setLineDash(thin ? [5, 4] : []);
            VZ.arrow(ctx, C[0], C[1], ex, ey, thin ? 6 : 9); ctx.setLineDash([]);
            if (!label) return;
            // 블록보다 짧은 화살표도 이름은 블록 바깥에 단다
            const r = Math.max(len, Math.hypot(bw, bh) / 2 + 4), lx = C[0] + ux * r, ly = C[1] + uy * r;
            ctx.font = VZ.font(11.5, false, 700);
            ctx.textAlign = side && ux < 0 ? "right" : "left";
            ctx.textBaseline = side ? (uy > 0.35 ? "top" : uy < -0.35 ? "bottom" : "middle") : "middle";
            ctx.fillText(label, side ? lx + ux * 6 : lx + 8, side ? ly + uy * 6 : ly - 4);
          };
          if (st.comp) {
            const cc = VZ.alpha(P.text, 0.45);
            arrow(u[0] * F * s, u[1] * F * s, cc, "", true);
            arrow(-n[0] * F * c, -n[1] * F * c, cc, "", true);
          }
          arrow(0, F, P.text, `mg = ${mg.toFixed(1)} N`);
          arrow(n[0] * F * c, n[1] * F * c, P.ok, `N = ${N.toFixed(1)} N`);
          arrow((-u[0] * F * fr.f) / mg, (-u[1] * F * fr.f) / mg, P.accent, `f = ${fr.f.toFixed(1)} N`);
        }
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        if (atBottom) {
          ctx.fillText(`도착 ${t.toFixed(2)} s · 도착 속력 ${v.toFixed(2)} m/s`, 10, 8);
          if (clean) ctx.fillText(`이론 √(2d/a) = ${Math.sqrt((2 * D) / accel()).toFixed(2)} s (d = ${D} m)`, 10, 26);
          ctx.fillText("‘다시 놓기’로 처음부터", 10, clean ? 44 : 26);
        } else ctx.fillText(`t = ${t.toFixed(2)} s · v = ${v.toFixed(2)} m/s`, 10, 8);
      });
      const cvG = S.canvas({ parent: right, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), mg = st.m * g, tc = thC(), sinC = mg * Math.sin(rad(tc)), kinC = st.muk * mg * Math.cos(rad(tc));
        const ths = VZ.linspace(0, 60, 241), N = (a) => mg * Math.cos(rad(a)), fr = friction();
        // 경사를 천천히 올릴 때의 마찰력: 임계각까지는 mg sin θ를 따라 오르다가 운동 마찰력으로 떨어진다
        const below = ths.filter((a) => a < tc).concat(tc <= 60 ? [tc] : []), above = tc <= 60 ? [tc].concat(ths.filter((a) => a > tc)) : [];
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.56 }, {
          x: [0, 60], y: [0, mg * Math.max(1.08, st.mus * 1.05)], xLabel: "경사각 θ (°)", title: "경사각에 따른 마찰력 (N)",
          series: [
            { data: ths.map((a) => [a, mg * Math.sin(rad(a))]), color: P.dim, width: 1.4, dash: [6, 4] },
            { data: ths.map((a) => [a, st.mus * N(a)]), color: P.accent2, width: 1.4, dash: [4, 4] },
            { data: ths.map((a) => [a, st.muk * N(a)]), color: VZ.alpha(P.accent2, 0.55), width: 1.4, dash: [2, 3] },
            { data: below.map((a) => [a, mg * Math.sin(rad(a))]), color: P.accent, width: 2.8 },
            { data: above.length ? [[tc, sinC], [tc, kinC]] : [], color: P.accent, width: 1.2, dash: [3, 3] },
            { data: above.map((a) => [a, st.muk * N(a)]), color: P.accent, width: 2.8 },
          ],
          vlines: tc <= 60 ? [{ x: tc, color: P.faint, label: `θc ${tc.toFixed(1)}°` }] : [],
          points: fr ? [{ x: st.th, y: fr.f, color: P.accent, r: 6 }] : [],
        });
        const theory = clean && hist.length ? [{ data: [[0, 0], [t, accel() * t]], color: P.dim, width: 1.4, dash: [5, 4] }] : [];
        VZ.chart(ctx, { x: 0, y: h * 0.56, w, h: h * 0.44 }, {
          x: [0, Math.max(2, t * 1.1)], y: [0, Math.max(1, vPeak * 1.15)], xLabel: "시간 (s)", title: "속도 v (m/s) — 기울기가 가속도",
          series: theory.concat([{ data: hist, color: P.accent, width: 2.2 }]),
          texts: hist.length ? [] : [{ x: 1, y: 0.5, text: "블록이 미끄러지면 여기에 그려집니다", align: "center", sans: true }],
        });
      });
      S.legend([
        { label: "마찰력 f", color: (P) => P.accent },
        { label: "mg sin θ", color: (P) => P.dim, dash: true },
        { label: "최대 정지 마찰력 μₛN", color: (P) => P.accent2, dash: true },
        { label: "운동 마찰력 μₖN", color: (P) => VZ.alpha(P.accent2, 0.55), dash: true },
      ]);
      const set = S.stats([{ k: "st", label: "상태" }, { k: "tc", label: "임계각 tan⁻¹ μₛ" }, { k: "f", label: "마찰력 f" }, { k: "a", label: "가속도 (이론)" }, { k: "am", label: "v–t 기울기 (측정)" }]);
      function readouts() {
        const fr = friction(), a = accel(), am = slope();
        set("st", atBottom ? `바닥 도착 <small>${t.toFixed(2)} s</small>` : !sliding ? "정지 <small>정지 마찰이 버팀</small>" : a > 1e-9 ? "미끄러지며 가속" : a < -1e-9 ? "미끄러지며 감속" : "등속으로 미끄러짐");
        set("tc", thC().toFixed(1) + "°");
        set("f", fr ? `${fr.f.toFixed(2)}<small>N · ${fr.kind}</small>` : "—");
        set("a", atBottom ? "—" : (sliding ? a : 0).toFixed(2) + "<small>m/s²</small>");
        set("am", am == null ? "—" : am.toFixed(2) + "<small>m/s²</small>");
      }
      S.range({ label: "경사각 θ", min: 0, max: 60, step: 0.5, value: st.th, fmt: (v) => v + "°", onInput: (v) => { st.th = v; if (sliding) clean = false; } });
      const mat = S.seg({ label: "재질 (대략값)", options: [["ice", "얼음"], ["wood", "나무"], ["steel", "강철"], ["rubber", "고무·콘크리트"]], value: "wood", onChange: (key) => {
        [st.mus, st.muk] = MAT[key]; rS.set(st.mus, false); rK.set(st.muk, false); if (sliding) clean = false;
      } });
      const rS = S.range({ label: "정지 마찰 계수 μₛ", min: 0, max: 1.2, step: 0.01, value: st.mus, fmt: (v) => v.toFixed(2), onInput: (v) => {
        st.mus = v; mat.set("", false);
        if (st.muk > v) { st.muk = v; rK.set(v, false); if (sliding) clean = false; } // 운동 마찰 계수는 정지 마찰 계수를 넘지 않는다
      } });
      const rK = S.range({ label: "운동 마찰 계수 μₖ", min: 0, max: 1.2, step: 0.01, value: st.muk, fmt: (v) => v.toFixed(2), onInput: (v) => {
        if (v > st.mus) { v = st.mus; rK.set(v, false); }
        st.muk = v; mat.set("", false); if (sliding) clean = false;
      } });
      S.range({ label: "질량 m", min: 0.5, max: 10, step: 0.5, value: st.m, fmt: (v) => v.toFixed(1) + " kg", onInput: (v) => (st.m = v) });
      S.check({ label: "중력의 두 성분(점선) 보기", value: st.comp, onChange: (v) => (st.comp = v) });
      S.button("다시 놓기", () => reset(), { primary: true });
      S.loop((dt) => {
        const th = rad(st.th), sn = Math.sin(th), cs = Math.cos(th);
        if (!atBottom) {
          if (!sliding && sn > st.mus * cs) { sliding = true; if (!hist.length) hist.push([0, 0]); }
          if (sliding) {
            // 뉴턴 제2법칙: 빗면 방향 알짜힘 mg sin θ − μₖN을 질량으로 나눈다. 한 단계 안에서 가속도는 일정하다
            const a = (st.m * g * sn - st.muk * st.m * g * cs) / st.m;
            let h = dt;
            if (x + v * h + 0.5 * a * h * h >= D) h = Math.abs(a) > 1e-12 ? (Math.sqrt(Math.max(0, v * v + 2 * a * (D - x))) - v) / a : (D - x) / v;
            if (a < 0 && v + a * h <= 0) { h = -v / a; sliding = false; } // 감속하다 멈춤
            x += v * h + 0.5 * a * h * h; v = sliding ? v + a * h : 0; t += h;
            if (x >= D - 1e-9) { x = D; atBottom = true; sliding = false; }
            hist.push([t, v]); vPeak = Math.max(vPeak, v);
          }
        }
        cvS.redraw(); cvG.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     3. 애트우드 기계
     ====================================================================== */
  Lab.register({
    id: "atwood", field: "phys", thumb: "atwood",
    title: "애트우드 기계 — 두 추가 만드는 느린 낙하",
    desc: "도르래에 걸린 두 추의 질량과 도르래 질량을 바꾸며 가속도와 양쪽 장력을 보고, a = (m₁ − m₂)g / (m₁ + m₂ + M/2)를 확인합니다.",
    tags: ["역학", "뉴턴 법칙", "장력", "도르래"],
    note: "해볼 것: 두 추의 질량을 거의 같게 하면 가속도가 g보다 훨씬 작아집니다. 낙하를 이렇게 느리게 만들어 관찰하는 것이 이 장치의 원래 목적입니다. 장력은 두 추의 무게 사이 값이라서 무거운 추의 무게보다 항상 작습니다. 도르래에 질량을 주면 두 장력이 달라지고, 그 차이 (M/2)a가 도르래를 돌립니다.",
    mount(S) {
      const g = 9.81, H = 1.5; // 처음 높이 (m). 내려가는 추가 이만큼 내려가면 바닥에 닿는다
      const st = { m1: 1.2, m2: 1, M: 0 };
      // 추 1이 내려간 거리 y (음수면 올라감)와 속도 v. 매개변수를 바꾸면 처음부터 다시 놓으므로 한 번 놓는 동안 가속도는 일정하다
      let y, v, t, done, hist;
      function reset() { y = 0; v = 0; t = 0; done = false; hist = [[0, 0]]; }
      reset();
      // 도르래는 균일한 원판(I = MR²/2)이고 줄은 미끄러지지 않는다: (T₁ − T₂)R = Iα, α = a/R
      const accOf = (m1) => (Math.abs(m1 - st.m2) < 1e-9 ? 0 : ((m1 - st.m2) * g) / (m1 + st.m2 + st.M / 2));
      const acc = () => accOf(st.m1);
      const tens = () => { const a = acc(); return [st.m1 * (g - a), st.m2 * (g + a)]; };
      const tEnd = () => (acc() ? Math.sqrt((2 * H) / Math.abs(acc())) : Infinity);
      function slope() {
        if (hist.length < 2) return null;
        const [t1, v1] = hist[hist.length - 1];
        for (let i = hist.length - 2; i >= 0; i--) if (t1 - hist[i][0] >= 0.25) return (v1 - hist[i][1]) / (t1 - hist[i][0]);
        return null;
      }
      const [left, right] = S.split(2);
      const cvS = S.canvas({ parent: left, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), cx = w / 2, cy = 58, R = 34, yf = h - 44; // 도르래 중심·반지름, 바닥
        const side = (m) => 22 + 14 * Math.cbrt(m); // 추 한 변 (px)
        const s1 = side(st.m1), s2 = side(st.m2);
        // 올라가는 추가 H만큼 올라가도 도르래에 닿지 않게 축척을 정한다
        const k = Math.min(75, (yf - cy - R - 24 - Math.max(s1, s2)) / (2 * H));
        const b1 = yf - (H - y) * k, b2 = yf - (H + y) * k, x1 = cx - R, x2 = cx + R; // 두 추의 아랫면, 두 줄의 x
        ctx.fillStyle = VZ.alpha(P.dim, 0.1); ctx.fillRect(0, yf, w, h - yf);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, yf); ctx.lineTo(w, yf); ctx.stroke();
        ctx.strokeStyle = VZ.alpha(P.dim, 0.5); ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x1 - 50, yf - H * k); ctx.lineTo(x2 + 50, yf - H * k); ctx.stroke(); ctx.setLineDash([]);
        // 천장, 도르래, 줄
        ctx.strokeStyle = P.dim; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - 16, 4); ctx.lineTo(cx + 16, 4); ctx.moveTo(cx, 4); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.strokeStyle = P.text; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x1, b1 - s1); ctx.lineTo(x1, cy); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); ctx.lineTo(x2, b2 - s2); ctx.stroke();
        ctx.fillStyle = VZ.alpha(P.dim, 0.12 + 0.1 * Math.min(1, st.M / 2)); ctx.strokeStyle = P.dim; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, R - 2, 0, 7); ctx.fill(); ctx.stroke();
        const phi = (-y * k) / (R - 2); // 왼쪽 줄이 내려가면 시계 반대 방향으로 돈다
        ctx.lineWidth = 1.4; ctx.beginPath();
        for (let i = 0; i < 3; i++) { const a = phi + (i * 2 * Math.PI) / 3; ctx.moveTo(cx, cy); ctx.lineTo(cx + (R - 4) * Math.cos(a), cy + (R - 4) * Math.sin(a)); }
        ctx.stroke();
        ctx.fillStyle = P.text; ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, 7); ctx.fill();
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11.5, false); ctx.textAlign = "left"; ctx.textBaseline = "middle";
        ctx.fillText(`도르래 M = ${st.M.toFixed(1)} kg`, cx + R + 10, cy - 14);
        // 두 추
        [[x1, b1, s1, P.accent, "m₁"], [x2, b2, s2, P.accent2, "m₂"]].forEach(([xc, b, s, col, name]) => {
          ctx.fillStyle = VZ.alpha(col, 0.25); ctx.strokeStyle = col; ctx.lineWidth = 1.6;
          ctx.fillRect(xc - s / 2, b - s, s, s); ctx.strokeRect(xc - s / 2, b - s, s, s);
          ctx.fillStyle = P.text; ctx.font = VZ.font(11.5, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(name, xc, b - s / 2);
        });
        // 자유물체도: 추 바깥쪽에 장력(위)과 무게(아래). 네 힘을 같은 축척으로 그린다. 바닥에 닿으면 바닥이 받치므로 지운다
        if (!done) {
          const [T1, T2] = tens(), Fpx = 56 / Math.max(st.m1 * g, st.m2 * g, T1, T2);
          [[x1 - s1 / 2 - 12, b1 - s1 / 2, T1, st.m1 * g, "T₁", "m₁g", -1], [x2 + s2 / 2 + 12, b2 - s2 / 2, T2, st.m2 * g, "T₂", "m₂g", 1]].forEach(([ax, ay, T, W, nT, nW, dir]) => {
            ctx.textAlign = dir < 0 ? "right" : "left"; ctx.textBaseline = "middle"; ctx.font = VZ.font(11.5, false, 700);
            [[T * Fpx, -1, P.ok, `${nT} = ${T.toFixed(2)} N`], [W * Fpx, 1, P.text, `${nW} = ${W.toFixed(2)} N`]].forEach(([len, up, col, label]) => {
              ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.4;
              if (len >= 4) VZ.arrow(ctx, ax, ay, ax, ay + up * len, 8);
              ctx.fillText(label, ax + dir * 8, ay + up * Math.max(len - 6, 8));
            });
          });
        }
        // 왼쪽 위 안내 (좁은 화면에서도 도르래 왼쪽에 들어가게 짧은 줄로 나눈다)
        const lines = !acc() ? ["균형: a = 0", "움직이지 않습니다"]
          : done ? [`도착 ${t.toFixed(2)} s`, `이론 √(2h/a) = ${tEnd().toFixed(2)} s`, `h = ${H} m`]
          : [`t = ${t.toFixed(2)} s`, `속력 ${Math.abs(v).toFixed(2)} m/s`];
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        lines.forEach((s, i) => ctx.fillText(s, 10, 8 + i * 18));
      });
      const cvG = S.canvas({ parent: right, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), a = acc(), ms = VZ.linspace(0.1, 5, 246);
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.56 }, {
          x: [0, 5], y: [-g * 1.25, g * 1.25], xLabel: "m₁ (kg)", title: "m₁에 따른 가속도 a (m/s²)",
          series: [{ data: ms.map((m) => [m, accOf(m)]), color: P.accent, width: 2.4 }],
          hlines: [{ y: g, color: P.faint, label: "g" }, { y: -g, color: P.faint, label: "−g" }, { y: 0, color: P.axis, dash: [] }],
          vlines: [{ x: st.m2, color: P.faint, label: "m₁ = m₂" }],
          points: [{ x: st.m1, y: a, color: P.accent, r: 6 }],
        });
        const tE = tEnd(), aa = Math.abs(a);
        VZ.chart(ctx, { x: 0, y: h * 0.56, w, h: h * 0.44 }, {
          x: [0, a ? Math.max(1, tE * 1.05) : 2], y: [0, a ? Math.max(0.5, aa * tE * 1.15) : 1], xLabel: "시간 (s)", title: "속력 (m/s) — 기울기가 가속도의 크기",
          series: a ? [{ data: [[0, 0], [tE, aa * tE]], color: P.dim, width: 1.4, dash: [5, 4] }, { data: hist, color: P.accent, width: 2.2 }] : [],
          texts: a ? [] : [{ x: 1, y: 0.5, text: "a = 0 — 움직이지 않습니다", align: "center", sans: true }],
        });
      });
      const set = S.stats([{ k: "a", label: "가속도 (이론)" }, { k: "am", label: "v–t 기울기 (측정)" }, { k: "T1", label: "장력 T₁ (왼쪽)" }, { k: "T2", label: "장력 T₂ (오른쪽)" }, { k: "dT", label: "T₁ − T₂ = (M/2)a" }]);
      function readouts() {
        const a = acc(), [T1, T2] = tens(), am = slope();
        set("a", Math.abs(a).toFixed(3) + `<small>m/s²${a > 0 ? " · m₁이 내려감" : a < 0 ? " · m₂가 내려감" : ""}</small>`);
        set("am", am == null ? "—" : am.toFixed(3) + "<small>m/s²</small>");
        set("T1", T1.toFixed(2) + "<small>N</small>"); set("T2", T2.toFixed(2) + "<small>N</small>");
        set("dT", (Math.abs(T1 - T2) < 5e-3 ? 0 : T1 - T2).toFixed(2) + "<small>N</small>"); // 반올림 오차로 "-0.00"이 찍히지 않게
      }
      S.range({ label: "추 1 질량 m₁ (왼쪽)", min: 0.1, max: 5, step: 0.1, value: st.m1, fmt: (v) => v.toFixed(1) + " kg", onInput: (v) => { st.m1 = v; reset(); } });
      S.range({ label: "추 2 질량 m₂ (오른쪽)", min: 0.1, max: 5, step: 0.1, value: st.m2, fmt: (v) => v.toFixed(1) + " kg", onInput: (v) => { st.m2 = v; reset(); } });
      S.range({ label: "도르래 질량 M (균일한 원판)", min: 0, max: 5, step: 0.1, value: st.M, fmt: (v) => v.toFixed(1) + " kg", onInput: (v) => { st.M = v; reset(); } });
      S.button("다시 놓기", () => reset(), { primary: true });
      S.loop((dt) => {
        const a = acc();
        if (!done && a) {
          // 정지 상태에서 놓았고 가속도가 일정하므로 y = ½at², v = at. 바닥에 닿는 시각에서 멈춘다
          t = Math.min(t + dt, tEnd()); y = 0.5 * a * t * t; v = a * t;
          if (t >= tEnd()) done = true;
          hist.push([t, Math.abs(v)]);
        }
        cvS.redraw(); cvG.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     4. 원운동과 구심력 (경사 커브)
     ====================================================================== */
  Lab.register({
    id: "banked-curve", field: "phys", thumb: "banked",
    title: "경사 커브 — 원운동의 구심력은 누가 낼까",
    desc: "커브 반지름, 경사각, 노면 마찰 계수, 자동차 속력을 바꾸며 수직항력과 마찰력이 구심력을 어떻게 나눠 내는지 보고, 미끄러지지 않는 속력 범위와 이상 속력 √(gR tan θ)를 확인합니다.",
    tags: ["역학", "원운동", "구심력", "마찰"],
    note: "해볼 것: 경사각을 0°로 두면 평평한 도로라서 구심력을 마찰력만 냅니다. 이때 최대 속력은 √(μgR)입니다. 경사를 주면 수직항력의 안쪽 성분이 구심력을 보태 안전한 속력 범위가 넓어지고, 이상 속력 √(gR tan θ)에서는 마찰 없이도 커브를 돕니다. 빙판에서 경사가 있는 커브를 너무 천천히 돌면 안쪽으로 미끄러져 내려가는 것도 확인해 보세요.",
    mount(S) {
      const g = 9.81, KMH = 3.6, VMAX = 200; // 속력 슬라이더와 그래프의 최대값 (km/h)
      const MU = { dry: 0.8, wet: 0.5, snow: 0.25, ice: 0.1 }; // 노면별 정지 마찰 계수 대략값
      const st = { v: 70, R: 80, th: 15, mu: 0.5 };
      const rad = (d) => (d * Math.PI) / 180;
      let phi = 0; // 위에서 본 궤도 위 자동차의 각도
      // 수평으로 중심을 향하는 구심력 mv²/R을 수직항력 N과 도로 면을 따라 안쪽(아래)으로 향하는 마찰력 f가 함께 낸다:
      //   N sin θ + f cos θ = mv²/R,  N cos θ − f sin θ = mg.  모두 mg 단위로 돌려준다 (ac = v²/gR)
      function need(v, th = rad(st.th)) {
        const ac = (v * v) / (g * st.R);
        return { N: Math.cos(th) + ac * Math.sin(th), f: ac * Math.cos(th) - Math.sin(th), ac };
      }
      /** 미끄러지지 않는 속력 범위 [v_min, v_max] (m/s). |f| ≤ μN에서 나온다. 위쪽 한계가 없으면 Infinity */
      function range(th = rad(st.th)) {
        const s = Math.sin(th), c = Math.cos(th), m = st.mu, eps = 1e-9; // eps: 45°, μ = 1처럼 정확히 0이어야 할 분모의 반올림 오차
        const lo = s - m * c <= eps ? 0 : Math.sqrt((g * st.R * (s - m * c)) / (c + m * s));
        const hi = c - m * s <= eps ? Infinity : Math.sqrt((g * st.R * (s + m * c)) / (c - m * s));
        return [lo, hi];
      }
      const ideal = (th = rad(st.th)) => Math.sqrt(g * st.R * Math.tan(th));
      const state = () => { const n = need(st.v / KMH); return Object.assign(n, { ok: Math.abs(n.f) <= st.mu * n.N + 1e-12 }); };
      const [left, right] = S.split(2);
      const cvS = S.canvas({ parent: left, aspect: 0.95, maxHeight: 440 }, (ctx, w, h) => {
        const P = VZ.palette(), s = state(), th = rad(st.th), c = Math.cos(th), sn = Math.sin(th);
        const slip = s.ok ? 0 : s.f > 0 ? 1 : -1; // 1: 바깥쪽으로, −1: 안쪽으로 미끄러짐
        const carCol = slip ? P.bad : P.accent;
        // 화살표: 길이가 4px 미만이면 생략하고, 이름은 차를 비켜 단다. vpos("above"·"below")를 주면 이름을 화살표 끝의 위·아래에 단다
        const arrow = (C, dx, dy, col, label, dash, clear, vpos) => {
          const len = Math.hypot(dx, dy);
          if (len < 4) return;
          const ux = dx / len, uy = dy / len, side = Math.abs(ux) > 0.35;
          ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = dash ? 1.6 : 2.4; ctx.setLineDash(dash ? [5, 4] : []);
          VZ.arrow(ctx, C[0], C[1], C[0] + dx, C[1] + dy, 8); ctx.setLineDash([]);
          if (!label) return;
          const r = Math.max(len, clear), lx = C[0] + ux * r, ly = C[1] + uy * r;
          ctx.font = VZ.font(11.5, false, 700);
          ctx.textAlign = side && ux < 0 ? "right" : "left";
          if (vpos) { ctx.textBaseline = vpos === "above" ? "bottom" : "top"; ctx.fillText(label, lx, ly + (vpos === "above" ? -5 : 5)); return; }
          ctx.textBaseline = side ? (uy > 0.35 ? "top" : uy < -0.35 ? "bottom" : "middle") : "middle";
          ctx.fillText(label, side ? lx + ux * 6 : lx + 8, side ? ly + uy * 6 : ly - 4);
        };
        // ── 위에서 본 모습: 원 궤도를 시계 반대 방향으로 도는 자동차
        const top = h * 0.38, ox = w / 2, oy = top / 2 + 10, r = Math.min(w * 0.28, top / 2 - 18);
        ctx.strokeStyle = VZ.alpha(P.dim, 0.22); ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(ox, oy, r, 0, 7); ctx.stroke();
        ctx.strokeStyle = VZ.alpha(P.dim, 0.6); ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox - r * 0.707, oy + r * 0.707); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = P.dim; ctx.beginPath(); ctx.arc(ox, oy, 3, 0, 7); ctx.fill();
        ctx.font = VZ.font(11.5, false); ctx.textAlign = "right"; ctx.textBaseline = "bottom";
        ctx.fillText(`R = ${st.R} m`, ox - r * 0.36 - 4, oy + r * 0.36);
        const cp = [ox + r * Math.cos(phi), oy - r * Math.sin(phi)], tv = [-Math.sin(phi), -Math.cos(phi)], tc = [-Math.cos(phi), Math.sin(phi)];
        ctx.save(); ctx.translate(cp[0], cp[1]); ctx.rotate(Math.atan2(tv[1], tv[0]));
        ctx.fillStyle = carCol; ctx.fillRect(-9, -5, 18, 10); ctx.restore();
        if (st.v > 0) {
          arrow(cp, tv[0] * 34, tv[1] * 34, P.text, "v", false, 12);
          arrow(cp, tc[0] * 26, tc[1] * 26, P.accent2, "a", false, 12);
        }
        if (slip) arrow(cp, -tc[0] * slip * 24, -tc[1] * slip * 24, P.bad); // 미끄러지는 쪽
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText("위에서 본 모습 · 4배속", 10, 8);
        ctx.fillText(st.v > 0 ? `한 바퀴 ${((2 * Math.PI * st.R) / (st.v / KMH)).toFixed(1)} s` : "정지", 10, 26);
        // ── 앞에서 본 단면: 도로는 바깥쪽(오른쪽)이 높고, 곡선 중심은 왼쪽에 있다
        const y0 = top + 4;
        ctx.strokeStyle = P.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10, y0); ctx.lineTo(w - 10, y0); ctx.stroke();
        ctx.fillStyle = P.dim; ctx.fillText("앞에서 본 단면 · 자유물체도", 10, y0 + 6);
        ctx.fillText("← 곡선 중심 쪽", 10, y0 + 24);
        const O = [w * 0.56, h - 58], d = [c, -sn], n = [-sn, -c], q = [-c, sn]; // 바퀴가 닿는 점, 도로 방향(바깥쪽 위), 도로 법선, 도로를 따라 안쪽 아래
        ctx.save(); ctx.beginPath(); ctx.rect(0, y0, w, h - y0); ctx.clip();
        ctx.fillStyle = VZ.alpha(P.dim, 0.14); ctx.strokeStyle = P.dim; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(O[0] - d[0] * w, O[1] - d[1] * w); ctx.lineTo(O[0] + d[0] * w, O[1] + d[1] * w); ctx.lineTo(w + 10, h + 10); ctx.lineTo(-10, h + 10); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(O[0] - d[0] * w, O[1] - d[1] * w); ctx.lineTo(O[0] + d[0] * w, O[1] + d[1] * w); ctx.stroke();
        ctx.restore();
        const C = [O[0] + n[0] * 15, O[1] + n[1] * 15]; // 차의 질량 중심
        ctx.save(); ctx.translate(C[0], C[1]); ctx.rotate(-th);
        ctx.fillStyle = VZ.alpha(carCol, 0.25); ctx.strokeStyle = carCol; ctx.lineWidth = 1.6;
        ctx.fillRect(-30, -20, 60, 24); ctx.strokeRect(-30, -20, 60, 24);
        ctx.fillStyle = P.text; [-18, 18].forEach((x) => { ctx.beginPath(); ctx.arc(x, 9, 6, 0, 7); ctx.fill(); });
        ctx.restore();
        ctx.fillStyle = P.text; ctx.beginPath(); ctx.arc(C[0], C[1], 3, 0, 7); ctx.fill();
        // 힘은 mg 단위. 미끄러질 때는 마찰력이 최대 정지 마찰력 μN에서 멈추므로 필요한 구심력에 못 미친다
        const fShow = VZ.clamp(s.f, -st.mu * s.N, st.mu * s.N), unit = Math.min(64, 120 / Math.max(1, s.N, Math.abs(fShow), s.ac));
        arrow(C, 0, unit, P.text, "mg", false, 34);
        arrow(C, n[0] * unit * s.N, n[1] * unit * s.N, P.ok, `N = ${s.N.toFixed(2)} mg`, false, 34);
        // 마찰력과 구심력은 둘 다 왼쪽을 향하기 쉬우니 이름을 아래·위로 나눠 단다
        arrow(C, q[0] * unit * fShow, q[1] * unit * fShow, P.accent, `f = ${Math.abs(fShow).toFixed(2)} mg${slip ? " (최대)" : ""}`, false, 34, "below");
        arrow(C, -unit * s.ac, 0, P.accent2, `mv²/R = ${s.ac.toFixed(2)} mg`, true, 34, "above");
      });
      const cvG = S.canvas({ parent: right, aspect: 0.95, maxHeight: 440 }, (ctx, w, h) => {
        const P = VZ.palette(), s = state(), [lo, hi] = range(), v0 = ideal() * KMH, vs = VZ.linspace(0, VMAX, 201);
        const at = (v) => need(v / KMH), dotCol = s.ok ? P.ok : P.bad;
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.52 }, {
          x: [0, VMAX], y: [-1.5, 1.5], xLabel: "속력 (km/h)", title: "속력에 따른 필요한 마찰력 f (mg 단위)",
          bands: [{ x0: Math.min(lo * KMH, VMAX), x1: Math.min(hi * KMH, VMAX), color: VZ.alpha(P.ok, 0.12) }],
          series: [
            { data: vs.map((v) => [v, st.mu * at(v).N]), color: P.accent2, width: 1.4, dash: [4, 4] },
            { data: vs.map((v) => [v, -st.mu * at(v).N]), color: P.accent2, width: 1.4, dash: [4, 4] },
            { data: vs.map((v) => [v, at(v).f]), color: P.accent, width: 2.4 },
          ],
          hlines: [{ y: 0, color: P.axis, dash: [] }],
          vlines: v0 <= VMAX ? [{ x: v0, color: P.faint, label: "이상 속력" }] : [],
          points: [{ x: st.v, y: s.f, color: dotCol, r: 6 }],
          texts: [{ x: VMAX - 3, y: 1.32, text: "+ 마찰이 안쪽으로", align: "right", sans: true }, { x: VMAX - 3, y: -1.32, text: "− 마찰이 바깥쪽으로", align: "right", sans: true }],
        });
        // 경사각을 훑으며 안전 속력 범위를 칠한다. 위쪽 한계가 없으면 그래프 위끝까지
        const ths = VZ.linspace(0, 45, 181), rr = ths.map((a) => range(rad(a))), cap = (v) => Math.min(v * KMH, VMAX);
        const C = VZ.chart(ctx, { x: 0, y: h * 0.52, w, h: h * 0.48 }, {
          x: [0, 45], y: [0, VMAX], xLabel: "경사각 θ (°)", title: "경사각에 따른 안전 속력 범위 (km/h)",
          series: [
            { data: ths.map((a, i) => [a, cap(rr[i][1])]), color: P.accent2, width: 1.6, dash: [4, 4] },
            { data: ths.map((a, i) => [a, cap(rr[i][0])]), color: P.accent2, width: 1.6, dash: [4, 4] },
            { data: ths.map((a) => [a, cap(ideal(rad(a)))]), color: P.dim, width: 1.4, dash: [6, 4] },
          ],
          vlines: [{ x: st.th, color: P.faint }],
          points: [{ x: st.th, y: Math.min(st.v, VMAX), color: dotCol, r: 6 }],
        });
        ctx.fillStyle = VZ.alpha(P.ok, 0.12); ctx.beginPath();
        ths.forEach((a, i) => (i ? ctx.lineTo(C.X(a), C.Y(cap(rr[i][1]))) : ctx.moveTo(C.X(a), C.Y(cap(rr[i][1])))));
        for (let i = ths.length - 1; i >= 0; i--) ctx.lineTo(C.X(ths[i]), C.Y(cap(rr[i][0])));
        ctx.closePath(); ctx.fill();
      });
      S.legend([
        { label: "필요한 마찰력", color: (P) => P.accent },
        { label: "최대 정지 마찰력 ±μN", color: (P) => P.accent2, dash: true },
        { label: "이상 속력", color: (P) => P.dim, dash: true },
        { label: "미끄러지지 않는 범위", color: (P) => VZ.alpha(P.ok, 0.45) },
      ]);
      const set = S.stats([{ k: "st", label: "상태" }, { k: "v0", label: "이상 속력 √(gR tan θ)" }, { k: "rg", label: "미끄러지지 않는 속력" }, { k: "f", label: "필요한 마찰 / 최대 정지 마찰" }, { k: "ac", label: "구심 가속도 v²/R" }]);
      function readouts() {
        const s = state(), [lo, hi] = range(), kmh = (x) => (x * KMH).toFixed(1);
        set("st", !s.ok ? `<span style="color:var(--bad)">${s.f > 0 ? "바깥쪽" : "안쪽"}으로 미끄러짐</span>`
          : Math.abs(s.f) < 0.005 ? "안전 <small>마찰 없이 돎</small>" : `안전 <small>마찰이 ${s.f > 0 ? "안쪽" : "바깥쪽"}으로</small>`);
        set("v0", kmh(ideal()) + "<small>km/h</small>");
        set("rg", `${kmh(lo)} ~ ${isFinite(hi) ? kmh(hi) : "∞"}<small>km/h</small>`);
        set("f", `${Math.abs(s.f).toFixed(2)} / ${(st.mu * s.N).toFixed(2)}<small>mg</small>`);
        set("ac", (s.ac * g).toFixed(2) + `<small>m/s² · ${s.ac.toFixed(2)} g</small>`);
      }
      S.range({ label: "속력 v", min: 0, max: VMAX, step: 1, value: st.v, fmt: (v) => v + " km/h", onInput: (v) => (st.v = v) });
      S.range({ label: "커브 반지름 R", min: 20, max: 300, step: 5, value: st.R, fmt: (v) => v + " m", onInput: (v) => (st.R = v) });
      S.range({ label: "경사각 θ", min: 0, max: 45, step: 0.5, value: st.th, fmt: (v) => v + "°", onInput: (v) => (st.th = v) });
      const road = S.seg({ label: "노면 (대략값)", options: [["dry", "마른 도로"], ["wet", "젖은 도로"], ["snow", "눈길"], ["ice", "빙판"]], value: "wet", onChange: (key) => { st.mu = MU[key]; rMu.set(st.mu, false); } });
      const rMu = S.range({ label: "정지 마찰 계수 μₛ", min: 0, max: 1.2, step: 0.01, value: st.mu, fmt: (v) => v.toFixed(2), onInput: (v) => { st.mu = v; road.set("", false); } });
      S.loop((dt) => {
        phi += (st.v / KMH / st.R) * dt * 4; // 4배속
        cvS.redraw(); cvG.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     5. 역학적 에너지 보존 (연직 루프)
     ====================================================================== */
  Lab.register({
    id: "loop", field: "phys", thumb: "loop",
    title: "연직 루프 — 꼭대기를 돌려면 얼마나 높이서 출발해야 할까",
    desc: "출발 높이, 루프 반지름, 마찰을 바꾸며 미끄러져 내려온 물체가 연직 루프를 도는지 봅니다. 운동·위치·열 에너지 막대와 꼭대기의 수직항력으로 최소 출발 높이 2.5R을 확인합니다.",
    tags: ["역학", "에너지 보존", "원운동", "수직항력"],
    note: "해볼 것: 마찰이 없을 때 출발 높이가 루프 반지름의 2.5배(2.5R)보다 낮으면 물체가 꼭대기에 닿기 전에 트랙에서 떨어집니다. 꼭대기에서도 원운동을 하려면 중력만으로 구심력이 되는 v² ≥ gR이 필요하기 때문입니다. h = 2R로 놓으면 떨어지는 높이가 5R/3인지 확인해 보세요. 마찰을 주면 열로 빠져나간 에너지만큼 더 높이서 출발해야 합니다. 에너지 막대의 합은 언제나 처음 위치 에너지 mgh와 같습니다. (굴러가는 공이라면 회전 운동 에너지 때문에 2.7R이 필요합니다.)",
    mount(S) {
      const g = 9.81, BETA = Math.PI / 4, RF = 0.6; // 비탈 기울기 45°, 비탈과 바닥을 잇는 오목한 곡선의 반지름 (m)
      const st = { h: 2, R: 1, mu: 0, rate: 0.5 };
      /** 출발 높이 h, 루프 반지름 R인 트랙. 트랙을 따라 잰 길이 s로 위치를 나타낸다.
          45° 비탈 → 오목한 곡선 → 평지 → 루프(시계 반대 방향으로 한 바퀴) → 나가는 평지 */
      function build(h, R) {
        const sb = Math.sin(BETA), cb = Math.cos(BETA);
        const d = (h - RF * (1 - cb)) / sb, xf = d * cb + RF * sb, gap = 0.3 + 0.5 * R, xL = xf + gap;
        // 각 조각은 at(u) → 위치 p, 진행 방향 T, 트랙이 미는 방향 n, 곡률 k (n 쪽으로 휜 정도)
        const line = (p0, T, len) => ({ len, at: (u) => ({ p: [p0[0] + T[0] * u, p0[1] + T[1] * u], T, n: [-T[1], T[0]], k: 0 }) });
        const arc = (c, r, a0, sweep) => ({ len: r * sweep, at: (u) => {
          const a = a0 + u / r, ca = Math.cos(a), sa = Math.sin(a);
          return { p: [c[0] + r * ca, c[1] + r * sa], T: [-sa, ca], n: [-ca, -sa], k: 1 / r }; // 물체는 원의 안쪽에 있다
        } });
        const segs = [
          line([0, h], [cb, -sb], d),
          arc([xf, RF], RF, -Math.PI / 2 - BETA, BETA),
          line([xf, 0], [1, 0], gap),
          arc([xL, R], R, -Math.PI / 2, 2 * Math.PI),
          line([xL, 0], [1, 0], 1.5 * R + 0.5),
        ];
        const starts = [];
        let total = 0;
        segs.forEach((sg) => { starts.push(total); total += sg.len; });
        return {
          segs, total, xL, xf, R, sFlat: starts[2], sTop: starts[3] + Math.PI * R,
          at(s) { let i = segs.length - 1; while (i > 0 && s < starts[i]) i--; return Object.assign(segs[i].at(VZ.clamp(s - starts[i], 0, segs[i].len)), { seg: i }); },
        };
      }
      // 트랙 위 운동 (질량 1 kg당): 수직항력 N = kv² + g nᵧ, 접선 가속도 = −g Tᵧ − μN sgn v. N이 음수면 트랙이 끌어당겨야 한다
      const normal = (q, v) => q.k * v * v + g * q.n[1];
      // 상태 [s, v, Q]. 마찰열 Q도 같은 단계로 적분해야 K + U + Q가 처음 mgh와 맞는다
      const deriv = (tr) => ([s, v]) => {
        const q = tr.at(s), fr = st.mu * Math.max(0, normal(q, v));
        return [v, -g * q.T[1] - fr * Math.sign(v), fr * Math.abs(v)];
      };
      /** 한 단계 적분. 조각 경계(곡률이 갑자기 바뀌어 마찰력이 뛰는 곳)를 넘거나 방향이 바뀌면 잘게 나눠 다시 적분한다.
          마찰이 있을 때 방향이 바뀌면 그 순간에서 멈추고 turned를 알린다 */
      function advance(tr, y, h) {
        const f = deriv(tr), flips = (a, b) => st.mu && a[1] && Math.sign(b[1]) !== Math.sign(a[1]);
        let y1 = rk4(f, y, h);
        if (tr.at(y1[0]).seg === tr.at(y[0]).seg && !flips(y, y1)) return { y: y1, turned: false };
        y1 = y;
        for (let i = 0; i < 64; i++) {
          const y2 = rk4(f, y1, h / 64);
          if (flips(y1, y2)) return { y: [y2[0], 0, y2[2]], turned: true };
          y1 = y2;
        }
        return { y: y1, turned: false };
      }
      /** 출발 높이 h에서 꼭대기를 지날 때의 수직항력 (mg 단위). 꼭대기 높이까지 못 올라가면 null. 떨어지는 것은 따지지 않는다 */
      function topN(h) {
        if (!st.mu) return h >= 2 * st.R ? (2 * h) / st.R - 5 : null; // 에너지 보존: v² = 2g(h − 2R), N/mg = v²/gR − 1
        const tr = build(h, st.R);
        let y = [0, 0, 0];
        for (let i = 0; i < 20000; i++) {
          y = advance(tr, y, 0.002).y;
          if (y[1] <= 0) return null;
          if (y[0] >= tr.sTop) return (y[1] * y[1]) / (g * st.R) - 1;
        }
        return null;
      }
      // 출발 높이에 따른 꼭대기 수직항력 곡선과 그것이 0이 되는 최소 출발 높이. R·μ가 바뀔 때만 다시 계산한다
      let curveKey = "", curve = [], hMin = null;
      function topCurve() {
        const key = st.R + "|" + st.mu;
        if (key === curveKey) return;
        curveKey = key; curve = []; hMin = null;
        for (let i = 0; i <= 90; i++) { const h = 0.5 + i * 0.05; curve.push([h, topN(h)]); }
        for (let i = 1; i < curve.length && hMin == null; i++) {
          const [h0, a] = curve[i - 1], [h1, b] = curve[i];
          if (a != null && b != null && a < 0 && b >= 0) hMin = h0 + (-a / (b - a)) * (h1 - h0);
        }
      }
      // 한 번 출발한 상태: 트랙 위(track) → 트랙을 떠나 날아감(air) → 끝(done: pass·fell·stopped)
      let tr, mode, s, v, p, vel, Q, t, tAir, trail, airPath, result, Ntop, detach;
      function reset() {
        topCurve();
        tr = build(st.h, st.R); mode = "track"; s = 0; v = 0; Q = 0; t = 0; tAir = 0;
        trail = []; airPath = []; result = null; Ntop = null; detach = null;
      }
      reset();
      function step(dt) {
        if (mode === "track") {
          const s0 = s, r = advance(tr, [s, v, Q], dt);
          [s, v, Q] = r.y;
          if (s < 0) { s = 0; v = Math.max(0, v); } // 출발점보다 위로는 못 간다
          const q = tr.at(s), N = normal(q, v);
          if (s0 < tr.sTop && s >= tr.sTop && q.seg === 3) Ntop = N / g;
          // 방향이 바뀌는 순간 정지 마찰이 버티면 멈춘다
          if (r.turned && Math.abs(g * q.T[1]) <= st.mu * Math.max(0, normal(q, 0))) { mode = "done"; result = "stopped"; }
          if (q.seg === 3 && N < 0) { // 루프에서 수직항력이 음수가 되면 트랙을 떠나 포물선 운동을 한다
            mode = "air"; p = q.p.slice(); vel = [q.T[0] * v, q.T[1] * v]; detach = { y: q.p[1] }; airPath = [p.slice()];
          } else if (s >= tr.total) { s = tr.total; mode = "done"; result = "pass"; }
        } else if (mode === "air") {
          p = [p[0] + vel[0] * dt, p[1] + vel[1] * dt - 0.5 * g * dt * dt]; vel[1] -= g * dt; tAir += dt;
          airPath.push(p.slice());
          if (tAir > 0.02 && Math.hypot(p[0] - tr.xL, p[1] - tr.R) >= tr.R) { mode = "done"; result = "fell"; } // 다시 루프에 닿음
        }
        t += dt;
      }
      const flying = () => mode === "air" || result === "fell";
      const pos = () => (flying() ? p : tr.at(s).p);
      const energy = () => (flying() ? { K: 0.5 * (vel[0] ** 2 + vel[1] ** 2), U: g * p[1] } : { K: 0.5 * v * v, U: g * tr.at(s).p[1] });
      const cvS = S.canvas({ aspect: 0.46, minHeight: 240, maxHeight: 330 }, (ctx, w, hc) => {
        const P = VZ.palette(), R = tr.R, xmin = -0.3, xmax = tr.xL + 1.5 * R + 0.7, ymax = Math.max(st.h, 2 * R, hMin || 0) + 0.35;
        // 맨 위 30px는 진행 문구 자리로 남긴다
        const Yg = hc - 24, k = Math.min((w - 20) / (xmax - xmin), (Yg - 34) / ymax), off = (w - 20 - (xmax - xmin) * k) / 2;
        const X = (x) => 10 + off + (x - xmin) * k, Y = (y) => Yg - y * k;
        ctx.fillStyle = VZ.alpha(P.dim, 0.1); ctx.fillRect(0, Yg, w, hc - Yg);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, Yg); ctx.lineTo(w, Yg); ctx.stroke();
        // 비탈 아래의 언덕과 트랙
        const pts = [];
        for (let u = 0; u <= tr.total + 1e-9; u += 0.02) pts.push(tr.at(u).p);
        ctx.fillStyle = VZ.alpha(P.dim, 0.14); ctx.beginPath(); ctx.moveTo(X(0), Y(0));
        for (let u = 0; u <= tr.sFlat + 1e-9; u += 0.02) { const q = tr.at(u).p; ctx.lineTo(X(q[0]), Y(q[1])); }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = P.dim; ctx.lineWidth = 3; ctx.beginPath();
        pts.forEach((q, i) => (i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])))); ctx.stroke();
        // 기준선: 출발 높이와 최소 출발 높이
        ctx.lineWidth = 1; ctx.setLineDash([5, 4]); ctx.font = VZ.font(11.5, false);
        ctx.strokeStyle = P.faint; ctx.beginPath(); ctx.moveTo(X(0), Y(st.h)); ctx.lineTo(X(tr.xL + R), Y(st.h)); ctx.stroke();
        ctx.fillStyle = P.dim; ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText(`출발 h = ${st.h.toFixed(2)} m`, X(0) + 12, Y(st.h) - 3);
        if (hMin) {
          ctx.strokeStyle = P.accent2; ctx.beginPath(); ctx.moveTo(X(tr.xf), Y(hMin)); ctx.lineTo(X(xmax), Y(hMin)); ctx.stroke();
          ctx.fillStyle = P.accent2; ctx.textAlign = "right"; ctx.fillText(`최소 높이 ${hMin.toFixed(2)} m`, X(xmax) - 2, Y(hMin) - 3);
        }
        ctx.setLineDash([]);
        // 지나온 길, 트랙을 떠난 뒤의 포물선, 물체
        ctx.strokeStyle = VZ.alpha(P.accent, 0.35); ctx.lineWidth = 2; ctx.beginPath();
        trail.forEach((q, i) => (i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])))); ctx.stroke();
        if (airPath.length) {
          ctx.strokeStyle = P.bad; ctx.setLineDash([4, 3]); ctx.beginPath();
          airPath.forEach((q, i) => (i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])))); ctx.stroke(); ctx.setLineDash([]);
        }
        const b = pos(), bx = X(b[0]), by = Y(b[1]);
        if (mode === "track") { // 수직항력과 중력 화살표 (mg = 22px)
          const q = tr.at(s), N = Math.max(0, normal(q, v)) / g, len = Math.min(80, 22 * N);
          ctx.lineWidth = 2.2; ctx.font = VZ.font(11.5, false, 700); ctx.textBaseline = "middle";
          ctx.strokeStyle = P.text; ctx.fillStyle = P.text; VZ.arrow(ctx, bx, by, bx, by + 22, 7);
          if (len >= 4) {
            const ex = bx + q.n[0] * len, ey = by - q.n[1] * len;
            ctx.strokeStyle = P.ok; ctx.fillStyle = P.ok; VZ.arrow(ctx, bx, by, ex, ey, 7);
            ctx.textAlign = q.n[0] < -0.3 ? "right" : "left"; ctx.fillText(`N = ${N.toFixed(2)} mg`, ex + (q.n[0] < -0.3 ? -6 : 6), ey - (q.n[1] > 0.3 ? 8 : q.n[1] < -0.3 ? -8 : 0));
          }
        }
        ctx.fillStyle = flying() ? P.bad : P.accent; ctx.beginPath(); ctx.arc(bx, by, 7, 0, 7); ctx.fill();
        const speed = flying() ? Math.hypot(vel[0], vel[1]) : Math.abs(v);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`t = ${t.toFixed(2)} s · 속력 ${speed.toFixed(2)} m/s · ${st.rate === 1 ? "실제 속도" : st.rate + "배속"}`, 10, 8);
      });
      const [bl, br] = S.split(2);
      const cvE = S.canvas({ parent: bl, height: 210 }, (ctx) => {
        const P = VZ.palette(), E0 = g * st.h, { K, U } = energy(), names = ["운동 K", "위치 U", "열 Q", "합"];
        VZ.chart(ctx, null, {
          x: [-0.6, 3.6], y: [0, E0 * 1.18], xTicks: [0, 1, 2, 3], xFmt: (x) => names[Math.round(x)] || "", title: "에너지 (J, 질량 1 kg)",
          series: [[K, P.accent], [U, P.accent2], [Q, P.warn], [K + U + Q, P.dim]].map(([e, col], i) => ({ type: "bar", data: [[i, e]], color: col, barWidth: 0.62 })),
          hlines: [{ y: E0, color: P.faint, label: `처음 mgh = ${E0.toFixed(1)} J` }],
        });
      });
      const cvN = S.canvas({ parent: br, height: 210 }, (ctx) => {
        const P = VZ.palette(), i = Math.round((st.h - 0.5) / 0.05), cur = curve[i] && curve[i][1];
        VZ.chart(ctx, null, {
          x: [0.5, 5], y: [-1, 5], xLabel: "출발 높이 h (m)", title: "꼭대기 수직항력 N/mg",
          hbands: [{ y0: -1, y1: 0, color: VZ.alpha(P.bad, 0.08) }],
          series: [{ data: curve.map(([h, n]) => [h, n == null ? NaN : n]), color: P.accent, width: 2.2 }],
          hlines: [{ y: 0, color: P.axis, dash: [] }],
          vlines: hMin ? [{ x: hMin, color: P.accent2, label: `${(hMin / st.R).toFixed(2)}R`, align: hMin > 3.8 ? "right" : "left" }] : [],
          points: cur != null ? [{ x: st.h, y: VZ.clamp(cur, -1, 5), color: P.accent, r: 5 }] : [],
          // 곡선은 꼭대기에 닿을 수 있는 높이(2R 이상)부터 시작하므로 이 글은 곡선이 없는 왼쪽에 둔다
          texts: [{ x: 0.6, y: -0.5, text: "꼭대기 전에 떨어짐", align: "left", sans: true, color: P.bad }],
        });
      });
      const set = S.stats([{ k: "res", label: "결과" }, { k: "hmin", label: "최소 출발 높이" }, { k: "nt", label: "꼭대기 수직항력" }, { k: "det", label: "트랙을 떠난 높이" }, { k: "E", label: "K + U + Q" }]);
      function readouts() {
        const { K, U } = energy(), bad = (s) => `<span style="color:var(--bad)">${s}</span>`;
        set("res", result === "pass" ? "루프 통과" : result === "fell" ? bad("루프에서 떨어짐") : result === "stopped" ? "마찰로 멈춤"
          : mode === "air" ? bad("트랙을 떠남") : v < 0 ? "되돌아 내려오는 중" : "달리는 중");
        set("hmin", hMin ? `${hMin.toFixed(2)}<small>m · ${(hMin / st.R).toFixed(2)}R</small>` : "5 m 넘음");
        set("nt", Ntop != null ? Ntop.toFixed(2) + "<small>mg</small>" : "—");
        set("det", detach ? `${detach.y.toFixed(2)}<small>m · ${(detach.y / st.R).toFixed(3)}R</small>` : "—");
        set("E", (((K + U + Q) / (g * st.h)) * 100).toFixed(2) + "<small>% (처음 mgh 대비)</small>");
      }
      S.range({ label: "출발 높이 h", min: 0.5, max: 5, step: 0.05, value: st.h, fmt: (x) => x.toFixed(2) + " m", onInput: (x) => { st.h = x; reset(); } });
      S.range({ label: "루프 반지름 R", min: 0.4, max: 1.5, step: 0.05, value: st.R, fmt: (x) => x.toFixed(2) + " m", onInput: (x) => { st.R = x; reset(); } });
      S.range({ label: "운동 마찰 계수 μ", min: 0, max: 0.3, step: 0.01, value: st.mu, fmt: (x) => x.toFixed(2), onInput: (x) => { st.mu = x; reset(); } });
      S.seg({ label: "재생 속도", options: [["0.25", "¼배"], ["0.5", "½배"], ["1", "실제"]], value: "0.5", onChange: (x) => (st.rate = Number(x)) });
      S.button("다시 출발", () => reset(), { primary: true });
      S.loop((dt) => {
        if (mode !== "done") {
          const T = dt * st.rate, n = Math.ceil(T / 0.001); // 1 ms보다 잘게 나눠 적분한다
          for (let i = 0; i < n && mode !== "done"; i++) step(T / n);
        }
        trail.push(pos().slice()); if (trail.length > 600) trail.shift();
        cvS.redraw(); cvE.redraw(); cvN.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     6. 충돌과 운동량 보존
     ====================================================================== */
  Lab.register({
    id: "collision", field: "phys", thumb: "collision",
    title: "충돌 — 운동량은 늘 보존되고, 운동 에너지는 탄성 충돌에서만 보존된다",
    desc: "두 공의 질량, 반발 계수, 처음 속도를 바꾸며 일직선 충돌과 비껴 맞는 2차원 충돌을 봅니다. 충돌 전후의 운동량·운동 에너지 막대와 질량중심의 움직임으로 운동량 보존을 확인합니다.",
    tags: ["역학", "운동량 보존", "충돌", "반발 계수"],
    note: "해볼 것: 질량이 같은 두 공이 탄성 충돌(e = 1)하면 일직선에서는 속도를 맞바꾸고, 비껴 맞으면 직각(90°)으로 갈라집니다. 무거운 공이 멈춰 있는 가벼운 공을 때리면 가벼운 공은 처음 속도의 두 배 가까이로 튀어 나가고, 가벼운 공이 무거운 공을 때리면 거의 같은 속력으로 되튑니다. 반발 계수를 낮추면 운동 에너지는 줄지만 운동량의 합은 그대로이고, 질량중심(점선)은 충돌과 상관없이 같은 속도로 곧게 갑니다. 일직선에서 e = 0이면 두 공이 붙어서 질량중심과 함께 움직입니다. 위치–시간 그래프에서는 선이 많이 기울수록 빠르고, 멈춘 공은 세로선이 됩니다.",
    mount(S) {
      const L = 8, H = 2.2; // 화면의 가로 길이, 2차원 탁자의 세로 반폭 (m)
      const st = { dim: 1, m1: 1, m2: 1, e: 1, v1: 2, v2: 0, b: 0.5, rate: 0.5 };
      const rad = (m) => 0.22 * Math.cbrt(m); // 밀도가 같은 공이라 반지름은 질량의 세제곱근에 비례한다
      const kin = (m, v) => 0.5 * m * (v[0] ** 2 + v[1] ** 2);
      const f2 = (x) => (Math.abs(x) < 5e-3 ? 0 : x).toFixed(2); // 반올림 오차로 "-0.00"이 찍히지 않게
      /** 매끄러운 두 공(마찰·회전 없음)의 충돌. 충격량은 접촉한 두 중심을 잇는 방향 n으로만 작용하고,
          그 방향의 상대 속도가 e배로 줄며 뒤집힌다: J = (1 + e) m₁m₂/(m₁ + m₂) · (u₁ − u₂)·n */
      function bounce(m1, m2, e, n, u1, u2) {
        const J = ((1 + e) * m1 * m2 * ((u1[0] - u2[0]) * n[0] + (u1[1] - u2[1]) * n[1])) / (m1 + m2);
        return [[u1[0] - (J / m1) * n[0], u1[1] - (J / m1) * n[1]], [u2[0] + (J / m2) * n[0], u2[1] + (J / m2) * n[1]]];
      }
      // 2차원: 공 2의 중심이 공 1의 진행선에서 d = b(r₁ + r₂)만큼 아래에 있을 때 접촉 순간 공 1 → 공 2 방향
      const normalOf = (b) => [Math.sqrt(1 - b * b), -b];
      /** 두 속도 벡터 사이의 각 (°). 한쪽이 멈추면 NaN */
      const between = (a, b) => {
        const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
        return la < 1e-6 || lb < 1e-6 ? NaN : (Math.acos(VZ.clamp((a[0] * b[0] + a[1] * b[1]) / (la * lb), -1, 1)) * 180) / Math.PI;
      };
      // 한 번 굴린 상태. 충돌 전후 모두 등속 직선 운동이라 시각 t만 있으면 위치를 식으로 바로 구한다
      let run, t;
      function reset() {
        const two = st.dim === 2, r1 = rad(st.m1), r2 = rad(st.m2), u1 = [st.v1, 0], u2 = [two ? 0 : st.v2, 0];
        run = { u1, u2, n: two ? normalOf(st.b) : [1, 0] };
        if (!two && st.v1 <= st.v2) { // 공 1이 공 2를 따라잡지 못한다
          Object.assign(run, { tc: null, p1: [1.2, 0], p2: [4.4, 0], w1: u1, w2: u2, tEnd: 2.5 });
        } else {
          // 접촉 위치를 화면 가운데쯤에 두고 거슬러 올라가 출발 위치를 정한다. 접촉까지는 1.5 s 이하이고 두 공 모두 화면 안에서 출발한다
          const c2 = [4.2, two ? -st.b * (r1 + r2) : 0], c1 = [c2[0] - (r1 + r2) * run.n[0], c2[1] - (r1 + r2) * run.n[1]];
          let tc = Math.min(1.5, (c1[0] - 0.5) / u1[0]);
          if (u2[0] < 0) tc = Math.min(tc, (L - 0.5 - c2[0]) / -u2[0]);
          const [w1, w2] = bounce(st.m1, st.m2, st.e, run.n, u1, u2);
          Object.assign(run, { tc, w1, w2, p1: [c1[0] - u1[0] * tc, c1[1]], p2: [c2[0] - u2[0] * tc, c2[1]], tEnd: tc + 2.5 });
        }
        // 오른쪽 그래프: 1차원은 질량비 m₂/m₁에 따른 충돌 후 속도와 질량중심 속도, 2차원은 b에 따른 갈라지는 각
        run.curve = two
          ? VZ.linspace(0.005, 0.995, 199).map((b) => [b, between(...bounce(st.m1, st.m2, st.e, normalOf(b), u1, u2))])
          : VZ.linspace(-1, 1, 161).map((l) => { const r = 10 ** l, [w1, w2] = bounce(1, r, st.e, [1, 0], u1, u2); return [r, w1[0], w2[0], (u1[0] + r * u2[0]) / (1 + r)]; });
        t = 0;
      }
      reset();
      const hit = () => run.tc != null && t >= run.tc;
      /** 공 i(0, 1)의 시각 s 위치와 속도 */
      function at(i, s) {
        const p = i ? run.p2 : run.p1, u = i ? run.u2 : run.u1;
        if (run.tc == null || s <= run.tc) return { p: [p[0] + u[0] * s, p[1] + u[1] * s], v: u };
        const w = i ? run.w2 : run.w1, d = s - run.tc;
        return { p: [p[0] + u[0] * run.tc + w[0] * d, p[1] + u[1] * run.tc + w[1] * d], v: w };
      }
      const cm = (s) => {
        const a = at(0, s).p, b = at(1, s).p, M = st.m1 + st.m2;
        return [(st.m1 * a[0] + st.m2 * b[0]) / M, (st.m1 * a[1] + st.m2 * b[1]) / M];
      };
      function ball(ctx, x, y, r, col, name) {
        ctx.fillStyle = VZ.alpha(col, 0.3); ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = VZ.palette().text; ctx.font = VZ.font(11, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(name, x, y + 0.5);
      }
      const path = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
      /** 1차원: 위는 트랙 위의 두 공과 속도 화살표, 아래는 같은 가로축을 쓰는 위치–시간 그래프 */
      function line(ctx, w, h, P, cols, kv) {
        const k = (w - 20) / L, X = (x) => 10 + x * k, Yt = 64 + 2 * rad(5) * k; // 트랙 높이. 가장 큰 공 위에도 화살표와 값이 들어간다
        ctx.fillStyle = VZ.alpha(P.dim, 0.1); ctx.fillRect(0, Yt, w, 6);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5; path(ctx, [[0, Yt], [w, Yt]]);
        const xc = X(cm(t)[0]); // 질량중심 표시
        ctx.fillStyle = P.dim; ctx.beginPath(); ctx.moveTo(xc, Yt + 1); ctx.lineTo(xc - 5, Yt + 10); ctx.lineTo(xc + 5, Yt + 10); ctx.closePath(); ctx.fill();
        [0, 1].forEach((i) => { const r = rad(i ? st.m2 : st.m1) * k; ball(ctx, X(at(i, t).p[0]), Yt - r, r, cols[i], String(i + 1)); });
        // 공 바로 위의 속도 화살표와 값. 두 값이 겹치면 공 1의 값을 공 2의 값보다 한 줄 위로 올린다
        ctx.font = VZ.font(11.5, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.lineWidth = 2.2;
        const tags = [0, 1].map((i) => {
          const { p, v } = at(i, t), x = X(p[0]), ya = Yt - 2 * rad(i ? st.m2 : st.m1) * k - 10, len = v[0] * kv, s = Math.abs(v[0]) < 5e-3 ? "정지" : `${f2(v[0])} m/s`;
          ctx.strokeStyle = cols[i]; ctx.fillStyle = cols[i];
          if (Math.abs(len) >= 4) VZ.arrow(ctx, x, ya, x + len, ya, 7);
          return { x: x + len / 2, y: ya - 5, s, wd: ctx.measureText(s).width };
        });
        if (Math.abs(tags[0].x - tags[1].x) < (tags[0].wd + tags[1].wd) / 2 + 8 && Math.abs(tags[0].y - tags[1].y) < 14) tags[0].y = Math.min(tags[0].y, tags[1].y - 14);
        tags.forEach((g, i) => { ctx.fillStyle = cols[i]; ctx.fillText(g.s, g.x, g.y); });
        // 위치–시간 그래프 (아래로 갈수록 나중)
        const y0 = Yt + 34, y1 = h - 12, T = (s) => y0 + (s / run.tEnd) * (y1 - y0);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText("위치–시간 그래프 · 아래로 갈수록 나중", 10, Yt + 14);
        ctx.strokeStyle = P.grid; ctx.lineWidth = 1; ctx.strokeRect(X(0), y0, L * k, y1 - y0);
        ctx.font = VZ.font(11, false); ctx.fillText("0 s", X(0) + 4, y0 + 3);
        ctx.textBaseline = "bottom"; ctx.fillText(`${run.tEnd.toFixed(1)} s`, X(0) + 4, y1 - 3);
        if (run.tc != null) {
          ctx.strokeStyle = P.faint; ctx.setLineDash([5, 4]); path(ctx, [[X(0), T(run.tc)], [X(L), T(run.tc)]]); ctx.setLineDash([]);
          ctx.textAlign = "right"; ctx.fillText(`충돌 ${run.tc.toFixed(2)} s`, X(L) - 4, T(run.tc) - 2);
        }
        ctx.save(); ctx.beginPath(); ctx.rect(X(0), y0, L * k, y1 - y0); ctx.clip();
        const times = hit() ? [0, run.tc, t] : [0, t];
        ctx.lineWidth = 2.2;
        [0, 1].forEach((i) => { ctx.strokeStyle = cols[i]; path(ctx, times.map((s) => [X(at(i, s).p[0]), T(s)])); });
        ctx.strokeStyle = P.dim; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); path(ctx, [[X(cm(0)[0]), T(0)], [X(cm(t)[0]), T(t)]]); ctx.setLineDash([]);
        [0, 1].forEach((i) => { ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(X(at(i, t).p[0]), T(t), 3.5, 0, 7); ctx.fill(); });
        ctx.restore();
      }
      /** 2차원: 위에서 본 탁자. 지나온 길, 질량중심의 길, 충돌 뒤 두 공이 갈라지는 각 */
      function table(ctx, w, h, P, cols, kv) {
        const k = Math.min((w - 20) / L, (h - 40) / (2 * H)), ox = (w - L * k) / 2, oy = 30 + (h - 30 - 2 * H * k) / 2;
        const X = (x) => ox + x * k, Y = (y) => oy + (H - y) * k;
        ctx.fillStyle = VZ.alpha(P.dim, 0.07); ctx.fillRect(X(0), Y(H), L * k, 2 * H * k);
        ctx.strokeStyle = P.grid; ctx.lineWidth = 1; ctx.strokeRect(X(0), Y(H), L * k, 2 * H * k);
        ctx.save(); ctx.beginPath(); ctx.rect(X(0), Y(H), L * k, 2 * H * k); ctx.clip();
        // 공 1의 진행선과 공 2 중심을 지나는 평행선. 둘 사이 거리가 d = b(r₁ + r₂)
        const d = -run.p2[1];
        ctx.strokeStyle = P.faint; ctx.setLineDash([5, 4]);
        path(ctx, [[X(0), Y(0)], [X(L), Y(0)]]); path(ctx, [[X(0.3), Y(-d)], [X(run.p2[0]), Y(-d)]]); ctx.setLineDash([]);
        if (d * k > 6) {
          ctx.strokeStyle = P.dim; path(ctx, [[X(0.35), Y(0)], [X(0.35), Y(-d)]]);
          ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("d", X(0.35) + 5, Y(-d / 2));
        }
        const times = hit() ? [0, run.tc, t] : [0, t];
        ctx.lineWidth = 2;
        [0, 1].forEach((i) => { ctx.strokeStyle = VZ.alpha(cols[i], 0.5); path(ctx, times.map((s) => { const q = at(i, s).p; return [X(q[0]), Y(q[1])]; })); });
        const c0 = cm(0), c1 = cm(t);
        ctx.strokeStyle = P.dim; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); path(ctx, [[X(c0[0]), Y(c0[1])], [X(c1[0]), Y(c1[1])]]); ctx.setLineDash([]);
        // 충돌 뒤: 접촉 순간 공 1의 중심에서 두 공의 진행 방향과 그 사이 각. 공 2는 두 중심을 잇는 선을 따라 나가므로 같은 점에서 그릴 수 있다
        const phi = between(run.w1, run.w2);
        if (hit() && isFinite(phi)) {
          const c = at(0, run.tc).p, cx = X(c[0]), cy = Y(c[1]), a1 = Math.atan2(-run.w1[1], run.w1[0]), a2 = Math.atan2(-run.w2[1], run.w2[0]);
          let da = a2 - a1;
          if (da > Math.PI) da -= 2 * Math.PI; else if (da < -Math.PI) da += 2 * Math.PI;
          ctx.strokeStyle = P.text; ctx.lineWidth = 1.2;
          [a1, a2].forEach((a) => path(ctx, [[cx, cy], [cx + 64 * Math.cos(a), cy + 64 * Math.sin(a)]]));
          ctx.beginPath(); ctx.arc(cx, cy, 30, a1, a1 + da, da < 0); ctx.stroke();
          const am = a1 + da / 2;
          ctx.fillStyle = P.text; ctx.font = VZ.font(12, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(`${phi.toFixed(1)}°`, cx + 48 * Math.cos(am), cy + 48 * Math.sin(am));
        }
        [0, 1].forEach((i) => {
          const { p, v } = at(i, t), x = X(p[0]), y = Y(p[1]), r = rad(i ? st.m2 : st.m1) * k, sp = Math.hypot(v[0], v[1]);
          ball(ctx, x, y, r, cols[i], String(i + 1));
          if (sp * kv >= 4) { // 공 가장자리에서 시작하는 속도 화살표
            const ux = v[0] / sp, uy = -v[1] / sp;
            ctx.strokeStyle = cols[i]; ctx.fillStyle = cols[i]; ctx.lineWidth = 2.2;
            VZ.arrow(ctx, x + ux * r, y + uy * r, x + ux * (r + sp * kv), y + uy * (r + sp * kv), 7);
          }
        });
        const cx = X(c1[0]), cy = Y(c1[1]); // 질량중심 ×
        ctx.strokeStyle = P.dim; ctx.lineWidth = 2; path(ctx, [[cx - 5, cy - 5], [cx + 5, cy + 5]]); path(ctx, [[cx - 5, cy + 5], [cx + 5, cy - 5]]);
        ctx.restore();
      }
      S.legend([{ label: "공 1", color: (P) => P.accent, dot: true }, { label: "공 2", color: (P) => P.accent2, dot: true }, { label: "질량중심 · 합", color: (P) => P.dim, dash: true }]);
      const cvS = S.canvas({ aspect: 0.5, minHeight: 300, maxHeight: 420 }, (ctx, w, h) => {
        const P = VZ.palette(), cols = [P.accent, P.accent2], kv = Math.min(16, w / 45); // 속도 화살표: 1 m/s당 px
        (st.dim === 2 ? table : line)(ctx, w, h, P, cols, kv);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`t = ${t.toFixed(2)} s · ${st.rate === 1 ? "실제 속도" : st.rate + "배속"}`, 10, 8);
      });
      /** 충돌 전·후 두 묶음의 막대 (공 1, 공 2, 합). 충돌하기 전에는 충돌 후 막대를 옅게 그린다. 점선은 충돌 전의 합 */
      function bars(ctx, box, title, before, after) {
        const P = VZ.palette(), cols = [P.accent, P.accent2, P.dim], all = before.concat(after);
        const lo = Math.min(0, ...all), hi = Math.max(0, ...all), pad = 0.18 * (hi - lo || 1);
        const c = VZ.chart(ctx, box, {
          x: [-0.55, 1.55], y: [lo < 0 ? lo - pad : 0, hi + pad], xTicks: [0, 1], xFmt: () => "", title,
          series: [before, after].flatMap((vals, j) => vals.map((v, i) => ({ type: "bar", data: [[j + (i - 1) * 0.28, v]], color: j && !hit() ? VZ.alpha(cols[i], 0.3) : cols[i], barWidth: 0.24 }))),
          hlines: [{ y: 0, color: P.axis, dash: [] }, { y: before[2], color: P.faint }],
        });
        // 눈금 글꼴은 고정폭이라 한글 묶음 이름은 따로 쓴다
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11.5, false); ctx.textAlign = "center"; ctx.textBaseline = "top";
        ["충돌 전", "충돌 후"].forEach((s, j) => ctx.fillText(s, c.X(j), c.box.y + c.box.h + 5));
      }
      /** 2차원 운동량 벡터: 처음 운동량 p₁(= 합)이 충돌 뒤 p₁′ + p₂′로 나뉜다 (공 2는 처음에 멈춰 있다) */
      function vectors(ctx, box) {
        const P = VZ.palette(), pt = [st.m1 * run.u1[0], st.m1 * run.u1[1]], pa = [st.m1 * run.w1[0], st.m1 * run.w1[1]];
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText("운동량 벡터 p₁ = p₁′ + p₂′", box.x + 44, box.y + 4);
        const xs = [0, pa[0], pt[0]], ys = [0, pa[1], pt[1]], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const s = Math.min((box.w - 80) / Math.max(x1 - x0, 1e-6), (box.h - 70) / Math.max(y1 - y0, 1e-6));
        const cx = box.x + box.w / 2, cy = box.y + 26 + (box.h - 26) / 2;
        const X = (x) => cx + (x - (x0 + x1) / 2) * s, Y = (y) => cy - (y - (y0 + y1) / 2) * s;
        const O = [X(0), Y(0)], A = [X(pa[0]), Y(pa[1])], B = [X(pt[0]), Y(pt[1])], G = [(O[0] + A[0] + B[0]) / 3, (O[1] + A[1] + B[1]) / 3];
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = P.dim; ctx.fillStyle = P.dim; ctx.setLineDash([5, 4]); VZ.arrow(ctx, O[0], O[1], B[0], B[1], 8); ctx.setLineDash([]);
        ctx.globalAlpha = hit() ? 1 : 0.3;
        if (Math.hypot(A[0] - O[0], A[1] - O[1]) > 3) { ctx.strokeStyle = P.accent; ctx.fillStyle = P.accent; VZ.arrow(ctx, O[0], O[1], A[0], A[1], 8); }
        ctx.strokeStyle = P.accent2; ctx.fillStyle = P.accent2; VZ.arrow(ctx, A[0], A[1], B[0], B[1], 8);
        const phi = between(run.w1, run.w2);
        if (Math.abs(phi - 90) < 0.5) { // 직각 표시
          const u = [O[0] - A[0], O[1] - A[1]], v = [B[0] - A[0], B[1] - A[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), q = 9;
          ctx.strokeStyle = P.text; ctx.lineWidth = 1.2;
          path(ctx, [[A[0] + (u[0] / lu) * q, A[1] + (u[1] / lu) * q], [A[0] + (u[0] / lu + v[0] / lv) * q, A[1] + (u[1] / lu + v[1] / lv) * q], [A[0] + (v[0] / lv) * q, A[1] + (v[1] / lv) * q]]);
        }
        // 이름은 선분 바깥쪽(세 꼭짓점의 무게중심 반대편)에. 세 점이 한 줄이면 sgn 쪽(1 아래, −1 위)
        ctx.font = VZ.font(12, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const tag = (p, q, text, col, sgn) => {
          const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
          let nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l;
          const side = (mx - G[0]) * nx + (my - G[1]) * ny;
          if (Math.abs(side) > 1 ? side < 0 : ny * sgn < 0) { nx = -nx; ny = -ny; }
          ctx.fillStyle = col; ctx.fillText(text, mx + nx * 14, my + ny * 14);
        };
        if (Math.hypot(A[0] - O[0], A[1] - O[1]) > 3) tag(O, A, "p₁′", P.accent, -1);
        tag(A, B, "p₂′", P.accent2, -1);
        ctx.globalAlpha = 1;
        tag(O, B, "p₁ (처음)", P.dim, 1);
      }
      const [bl, br] = S.split(2);
      const cvP = S.canvas({ parent: bl, aspect: 0.95, maxHeight: 380 }, (ctx, w, h) => {
        const top = { x: 0, y: 0, w, h: h * 0.52 }, bot = { x: 0, y: h * 0.52, w, h: h * 0.48 };
        if (st.dim === 2) vectors(ctx, top);
        else {
          const pb = [st.m1 * run.u1[0], st.m2 * run.u2[0]], pa = [st.m1 * run.w1[0], st.m2 * run.w2[0]];
          bars(ctx, top, "운동량 (kg·m/s, 오른쪽이 +)", [pb[0], pb[1], pb[0] + pb[1]], [pa[0], pa[1], pa[0] + pa[1]]);
        }
        const kb = [kin(st.m1, run.u1), kin(st.m2, run.u2)], ka = [kin(st.m1, run.w1), kin(st.m2, run.w2)];
        bars(ctx, bot, "운동 에너지 (J)", [kb[0], kb[1], kb[0] + kb[1]], [ka[0], ka[1], ka[0] + ka[1]]);
      });
      const cvG = S.canvas({ parent: br, aspect: 0.95, maxHeight: 380 }, (ctx) => {
        const P = VZ.palette();
        if (st.dim === 2) {
          const cur = between(run.w1, run.w2);
          VZ.chart(ctx, null, {
            x: [0, 1], y: [0, 180], yTicks: [0, 45, 90, 135, 180], xLabel: "비껴 맞는 정도 b = d / (r₁ + r₂)", title: "두 공이 갈라지는 각 (°)",
            series: [{ data: run.curve, color: P.accent, width: 2.4 }],
            hlines: [{ y: 90, color: P.faint }],
            points: isFinite(cur) ? [{ x: st.b, y: cur, color: P.accent, r: 6 }] : [],
            // b → 1이면 질량과 상관없이 곡선이 90°로 모이므로 이름은 왼쪽 끝에 단다
            texts: [{ x: 0.015, y: 90, text: "90°", baseline: "bottom", color: P.dim }],
          });
          return;
        }
        if (run.tc == null) {
          VZ.chart(ctx, null, {
            x: [0.1, 10], logX: true, xTicks: [0.1, 0.2, 0.5, 1, 2, 5, 10], y: [-1, 1], xLabel: "질량비 m₂ / m₁ (로그 눈금)", title: "질량비에 따른 충돌 후 속도 (m/s)",
            texts: [{ x: 1, y: 0, text: "v₁ ≤ v₂라서 부딪히지 않습니다", align: "center", sans: true }],
          });
          return;
        }
        const ys = run.curve.flatMap((c) => c.slice(1)), lo = Math.min(0, ...ys), hi = Math.max(0, ...ys), pad = 0.12 * (hi - lo);
        const first = run.curve[0], last = run.curve[run.curve.length - 1];
        VZ.chart(ctx, null, {
          x: [0.1, 10], logX: true, xTicks: [0.1, 0.2, 0.5, 1, 2, 5, 10], y: [lo - pad, hi + pad], xLabel: "질량비 m₂ / m₁ (로그 눈금)", title: "질량비에 따른 충돌 후 속도 (m/s)",
          series: [
            { data: run.curve.map((c) => [c[0], c[3]]), color: P.dim, width: 1.5, dash: [5, 4] },
            { data: run.curve.map((c) => [c[0], c[1]]), color: P.accent, width: 2.4 },
            { data: run.curve.map((c) => [c[0], c[2]]), color: P.accent2, width: 2.4 },
          ],
          vlines: [{ x: 1, color: P.faint, label: "m₁ = m₂" }], hlines: [{ y: 0, color: P.axis, dash: [] }],
          points: [{ x: st.m2 / st.m1, y: run.w1[0], color: P.accent, r: 6 }, { x: st.m2 / st.m1, y: run.w2[0], color: P.accent2, r: 6 }],
          // 오른쪽 끝에서는 v₂′가 질량중심 속도에 붙으므로 v₁′은 오른쪽 끝, v₂′는 왼쪽 끝에 이름을 단다
          texts: [{ x: 9.4, y: last[1], text: "v₁′", align: "right", baseline: "bottom", color: P.accent, size: 12, sans: true }, { x: 0.107, y: first[2], text: "v₂′", baseline: "bottom", color: P.accent2, size: 12, sans: true }],
        });
      });
      const set = S.stats([{ k: "v1", label: "공 1 충돌 후" }, { k: "v2", label: "공 2 충돌 후" }, { k: "p", label: "운동량 합 (전 → 후)" }, { k: "K", label: "운동 에너지 합 (전 → 후)" }, { k: "cm", label: "질량중심 속도 (전 → 후)" }, { k: "x", label: "" }]);
      const lastLabel = S.el.querySelector(".sim-readout").lastElementChild.querySelector(".k"); // 1차원과 2차원에서 이름이 다르다
      function readouts() {
        const two = st.dim === 2, M = st.m1 + st.m2;
        lastLabel.textContent = two ? "갈라진 각" : "반발 계수 (측정)";
        if (run.tc == null) { set("v1", "부딪히지 않음"); ["v2", "p", "K", "cm", "x"].forEach((k) => set(k, "—")); return; }
        const p0 = [st.m1 * run.u1[0] + st.m2 * run.u2[0], st.m1 * run.u1[1] + st.m2 * run.u2[1]], p1 = [st.m1 * run.w1[0] + st.m2 * run.w2[0], st.m1 * run.w1[1] + st.m2 * run.w2[1]];
        const K0 = kin(st.m1, run.u1) + kin(st.m2, run.u2), K1 = kin(st.m1, run.w1) + kin(st.m2, run.w2), loss = (1 - K1 / K0) * 100;
        const vel = (v) => {
          const sp = Math.hypot(v[0], v[1]), a = (Math.atan2(v[1], v[0]) * 180) / Math.PI;
          if (sp < 5e-3) return "0.00<small>m/s · 멈춤</small>";
          if (!two) return `${f2(v[0])}<small>m/s${v[0] < 0 ? " · 왼쪽으로" : ""}</small>`;
          return `${sp.toFixed(2)}<small>m/s · ${Math.abs(a) < 0.05 ? "곧장 앞으로" : `${Math.abs(a).toFixed(1)}° ${a > 0 ? "위로" : "아래로"}`}</small>`;
        };
        set("v1", vel(run.w1)); set("v2", vel(run.w2));
        set("p", `${f2(p0[0])} → ${f2(p1[0])}<small>kg·m/s${two ? ` · 옆(y) ${f2(p0[1])} → ${f2(p1[1])}` : ""}</small>`);
        set("K", `${K0.toFixed(2)} → ${K1.toFixed(2)}<small>J · ${loss < 0.05 ? "그대로" : loss.toFixed(1) + "% 잃음"}</small>`);
        const vc = (p) => (two ? Math.hypot(p[0], p[1]) : p[0]) / M;
        set("cm", `${f2(vc(p0))} → ${f2(vc(p1))}<small>m/s</small>`);
        if (two) { const phi = between(run.w1, run.w2); set("x", isFinite(phi) ? phi.toFixed(1) + "°" : "—<small>공 1이 멈춤</small>"); }
        else set("x", ((run.w2[0] - run.w1[0]) / (run.u1[0] - run.u2[0])).toFixed(2) + "<small>(v₂′ − v₁′) / (v₁ − v₂)</small>");
      }
      const show = (g, on) => (g.el.closest(".ctrl").style.display = on ? "" : "none");
      let v2c, bc;
      S.seg({ label: "충돌 방식", options: [["1", "일직선 (1차원)"], ["2", "비껴 맞음 (2차원)"]], value: "1", onChange: (x) => { st.dim = Number(x); show(v2c, st.dim === 1); show(bc, st.dim === 2); reset(); } });
      S.range({ label: "공 1 질량 m₁", min: 0.5, max: 5, step: 0.1, value: st.m1, fmt: (x) => x.toFixed(1) + " kg", onInput: (x) => { st.m1 = x; reset(); } });
      S.range({ label: "공 2 질량 m₂", min: 0.5, max: 5, step: 0.1, value: st.m2, fmt: (x) => x.toFixed(1) + " kg", onInput: (x) => { st.m2 = x; reset(); } });
      S.range({ label: "반발 계수 e", min: 0, max: 1, step: 0.05, value: st.e, fmt: (x) => x.toFixed(2) + (x === 1 ? " 탄성" : x === 0 ? " 완전 비탄성" : ""), onInput: (x) => { st.e = x; reset(); } });
      S.range({ label: "공 1 처음 속도 v₁", min: 0.5, max: 5, step: 0.1, value: st.v1, fmt: (x) => x.toFixed(1) + " m/s", onInput: (x) => { st.v1 = x; reset(); } });
      v2c = S.range({ label: "공 2 처음 속도 v₂ (왼쪽이 −)", min: -3, max: 3, step: 0.1, value: st.v2, fmt: (x) => x.toFixed(1) + " m/s", onInput: (x) => { st.v2 = x; reset(); } });
      bc = S.range({ label: "비껴 맞는 정도 b = d / (r₁ + r₂)", min: 0, max: 0.95, step: 0.05, value: st.b, fmt: (x) => x.toFixed(2), onInput: (x) => { st.b = x; reset(); } });
      show(bc, false);
      S.seg({ label: "재생 속도", options: [["0.25", "¼배"], ["0.5", "½배"], ["1", "실제"]], value: "0.5", onChange: (x) => (st.rate = Number(x)) });
      S.button("다시 굴리기", () => reset(), { primary: true });
      S.loop((dt) => {
        t = Math.min(run.tEnd, t + dt * st.rate);
        cvS.redraw(); cvP.redraw(); cvG.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     7. 굴림 경주 (관성 모멘트)
     ====================================================================== */
  Lab.register({
    id: "rolling", field: "phys", thumb: "rolling",
    title: "굴림 경주 — 빗면을 가장 먼저 내려오는 것은 무엇일까",
    desc: "블록, 속 찬 구, 원판, 속 빈 구, 고리를 같은 빗면에서 함께 놓아 도착 순서를 봅니다. 가속도 a = g sin θ / (1 + I/mR²)와 병진·회전 에너지의 나눔을 확인하고, 마찰이 모자라면 미끄러지며 구르는 것도 봅니다.",
    tags: ["역학", "회전", "관성 모멘트", "에너지 보존"],
    note: "해볼 것: 도착 순서는 언제나 블록(마찰 없음) → 속 찬 구 → 원판 → 속 빈 구 → 고리입니다. 가속도가 I/mR², 곧 질량이 회전축에서 얼마나 멀리 퍼져 있는지로만 정해지기 때문입니다. 원판 B의 질량과 반지름을 바꿔도 원판과 나란히 도착하는지 보세요. 구르는 물체는 내려온 위치 에너지의 일부를 회전 에너지로 가져가서 그만큼 느립니다. 고리는 절반을 가져갑니다. 마찰 계수를 낮추거나 경사를 키우면 고리부터 미끄러지기 시작합니다. 미끄러지는 동안에는 가속도가 모양과 상관없이 g(sin θ − μ cos θ)라서 미끄러지는 물체끼리는 함께 도착하고, μ = 0이면 아무것도 돌지 않아 모두 블록과 함께 도착합니다.",
    mount(S) {
      const g = 9.81, L = 2, R0 = 0.1; // 빗면 길이, 원판 B를 뺀 물체의 반지름 (m)
      const st = { th: 20, mu: 0.4, RB: 0.1, mB: 1, rate: 0.5 };
      // k = I/(mR²). fill·lw는 장면에서 모양을 구별하는 채우기 농도와 테두리 굵기. 원판 B는 원판과 모양이 같고 질량·반지름만 다르다
      const OBJ = [
        { name: "블록 (마찰 없음)", short: "블록", k: 0, col: "dim", fill: 0.45, lw: 2 },
        { name: "속 찬 구", short: "속 찬 구", k: 2 / 5, I: "⅖mR²", col: "accent", fill: 0.6, lw: 1.5 },
        { name: "원판", short: "원판", k: 1 / 2, I: "½mR²", col: "accent2", fill: 0.3, lw: 2 },
        { name: "원판 B", short: "원판 B", k: 1 / 2, I: "½mR²", col: "accent2", fill: null, lw: 2, B: true },
        { name: "속 빈 구", short: "속 빈 구", k: 2 / 3, I: "⅔mR²", col: "ok", fill: 0.12, lw: 2.5 },
        { name: "고리", short: "고리", k: 1, I: "mR²", col: "bad", fill: 0, lw: 3.5 },
      ];
      /** 경사각 th(라디안), 마찰 계수 mu에서 물체(k)의 가속도 a와 접점의 회전 가속도 αR.
          미끄러지지 않고 구르려면 정지 마찰 f = kma가 μmg cos θ를 넘지 않아야 한다: μ ≥ k tan θ / (1 + k).
          모자라면 운동 마찰 μmg cos θ를 받으며 미끄러지고, 그 마찰의 토크로만 회전이 빨라진다 */
      function motion(k, th, mu) {
        const s = Math.sin(th), c = Math.cos(th);
        if (!k) return { a: g * s, aR: 0, slip: false }; // 마찰 없는 블록은 돌지 않고 미끄러진다
        if (mu >= (k * Math.tan(th)) / (1 + k)) { const a = (g * s) / (1 + k); return { a, aR: a, slip: false }; }
        return { a: g * (s - mu * c), aR: (mu * g * c) / k, slip: true };
      }
      /** 내려온 위치 에너지가 병진·회전 운동 에너지와 마찰열로 나뉘는 비율. 셋 다 t²에 비례하므로 내려오는 동안 변하지 않는다 */
      function shares(k, m, th) {
        const W = g * Math.sin(th) * m.a;
        return [(m.a * m.a) / W, (k * m.aR * m.aR) / W, m.slip ? (st.mu * g * Math.cos(th) * (m.a - m.aR)) / W : 0];
      }
      // 한 번 굴린 상태. 가속도가 일정하므로 시각 t만 있으면 위치와 굴러간 각을 식으로 바로 구한다
      let mot, tMax, t;
      function reset() {
        const th = (st.th * Math.PI) / 180;
        mot = OBJ.map((o) => { const m = motion(o.k, th, st.mu); m.tEnd = Math.sqrt((2 * L) / m.a); return m; });
        tMax = Math.max(...mot.map((m) => m.tEnd));
        t = 0;
      }
      reset();
      S.legend(OBJ.map((o) => ({ label: o.B ? "원판 B (질량·반지름 조절)" : o.name, color: (P) => P[o.col], dot: true })));
      /** 비스듬히 본 빗면. 레인은 화면 안쪽(오른쪽 위)으로 늘어서고, 앞 레인이 뒤 레인을 가린다 */
      const cvS = S.canvas({ aspect: 0.55, minHeight: 280, maxHeight: 420 }, (ctx, w, h) => {
        const P = VZ.palette(), th = (st.th * Math.PI) / 180, cs = Math.cos(th), sn = Math.sin(th), N = OBJ.length;
        // sp: 레인 사이 깊이 간격, q: 한 레인만큼 안쪽으로 가는 화면 벡터, r0: 원판 B를 뺀 물체의 반지름 (px)
        const sp = VZ.clamp(w / 22, 15, 34), q = [0.819 * sp, -0.574 * sp], r0 = 0.32 * sp, rB = (r0 * st.RB) / R0;
        const dw = N * q[0] + 2 * Math.max(r0, rB), dh = -N * q[1] + 2 * Math.max(r0, rB);
        // 빗면 길이 (px). 위 34px는 진행 문구, 아래 20px는 경사각 글자 자리이고, 빗면은 바닥에 붙인다
        const Lp = Math.min((w - 32 - dw) / cs, (h - 54 - dh) / sn);
        const T = [(w - Lp * cs - dw) / 2, h - 20 - Lp * sn], B = [T[0] + Lp * cs, T[1] + Lp * sn], C = [T[0], B[1]];
        const back = (p) => [p[0] + N * q[0], p[1] + N * q[1]];
        const poly = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
        ctx.fillStyle = VZ.alpha(P.dim, 0.1); ctx.fillRect(0, B[1], w, h - B[1]);
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, B[1]); ctx.lineTo(w, B[1]); ctx.stroke();
        // 빗면(윗면)과 앞쪽 삼각형 면, 레인, 도착선
        ctx.strokeStyle = P.dim; ctx.lineWidth = 1.2;
        poly([T, B, back(B), back(T)]); ctx.fillStyle = VZ.alpha(P.dim, 0.08); ctx.fill(); ctx.stroke();
        poly([T, C, B]); ctx.fillStyle = VZ.alpha(P.dim, 0.2); ctx.fill(); ctx.stroke();
        const lane = (i, u) => [T[0] + (i + 0.5) * q[0] + u * cs, T[1] + (i + 0.5) * q[1] + u * sn]; // 레인 i에서 빗면을 따라 u px 내려온 접점
        ctx.strokeStyle = P.faint; ctx.lineWidth = 1;
        OBJ.forEach((o, i) => { const a = lane(i, 0), b = lane(i, Lp); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
        ctx.strokeStyle = P.text; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(...back(B)); ctx.stroke();
        // 경사각
        ctx.strokeStyle = P.text; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(B[0], B[1], 30, Math.PI, Math.PI + th); ctx.stroke();
        ctx.fillStyle = P.text; ctx.font = VZ.font(12, false, 700); ctx.textAlign = "right"; ctx.textBaseline = "top";
        ctx.fillText(`θ = ${st.th}°`, B[0] - 8, B[1] + 4); // 경사가 작으면 빗면과 겹치므로 바닥선 아래에 쓴다
        // 물체 (뒤 레인부터). 둥근 물체에는 굴러간 각을 보여 주는 선을 긋는다
        for (let i = N - 1; i >= 0; i--) {
          const o = OBJ[i], m = mot[i], tau = Math.min(t, m.tEnd), p = lane(i, ((0.5 * m.a * tau * tau) / L) * Lp), col = P[o.col];
          const r = o.B ? rB : r0, c = [p[0] + r * sn, p[1] - r * cs];
          ctx.strokeStyle = col; ctx.lineWidth = o.lw;
          if (!o.k) {
            ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(th);
            ctx.fillStyle = VZ.alpha(col, o.fill); ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.strokeRect(-r, -r, 2 * r, 2 * r);
            ctx.restore();
            continue;
          }
          const fill = o.B ? VZ.clamp(0.1 + 0.1 * st.mB, 0.12, 0.6) : o.fill; // 원판 B는 무거울수록 진하게
          ctx.beginPath(); ctx.arc(c[0], c[1], r - o.lw / 2, 0, 7);
          if (fill) { ctx.fillStyle = VZ.alpha(col, fill); ctx.fill(); }
          ctx.stroke();
          const phi = (0.5 * m.aR * tau * tau) / (o.B ? st.RB : R0) - Math.PI / 2; // 접점이 굴러간 길이 ÷ 반지름
          ctx.strokeStyle = P.text; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[0] + r * Math.cos(phi), c[1] + r * Math.sin(phi)); ctx.stroke();
        }
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`t = ${t.toFixed(2)} s · ${st.rate === 1 ? "실제 속도" : st.rate + "배속"} · 빗면 길이 ${L} m`, 10, 8);
      });
      const [bl, br] = S.split(2);
      const cvA = S.canvas({ parent: bl, aspect: 0.8, maxHeight: 330 }, (ctx) => {
        const P = VZ.palette(), ths = VZ.linspace(0, 60, 241), series = [], points = [];
        OBJ.forEach((o, i) => {
          if (o.B) return; // 원판과 같은 곡선
          const pts = ths.map((d) => { const m = motion(o.k, (d * Math.PI) / 180, st.mu); return [d, m.a / g, m.slip]; });
          series.push({ data: pts.map(([d, y, s]) => [d, s ? NaN : y]), color: P[o.col], width: 2.2 }, { data: pts.map(([d, y, s]) => [d, s ? y : NaN]), color: P[o.col], width: 2, dash: [5, 4] });
          points.push({ x: st.th, y: mot[i].a / g, color: P[o.col], r: 4.5 });
        });
        VZ.chart(ctx, null, { x: [0, 60], y: [0, 0.9], xLabel: "경사각 θ (°)", title: "경사각에 따른 가속도 a/g (점선: 미끄러짐)", series, vlines: [{ x: st.th, color: P.faint }], points });
      });
      const cvE = S.canvas({ parent: br, aspect: 0.8, maxHeight: 330 }, (ctx, w, h) => {
        const P = VZ.palette(), th = (st.th * Math.PI) / 180, x0 = 70, x1 = w - 14, top = 34, rh = Math.min(32, (h - top - 40) / OBJ.length), bh = rh * 0.66;
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText("내려온 위치 에너지의 나눔 (%)", 14, 8);
        // 막대 한 줄 = 한 물체: 병진(진한 색) + 회전(옅은 색) + 마찰열 = 100%. 마찰열은 연직 루프 실험과 같은 색
        const heat = VZ.alpha(P.warn, 0.55);
        OBJ.forEach((o, i) => {
          const col = P[o.col], y = top + i * rh, sh = shares(o.k, mot[i], th);
          ctx.fillStyle = col; ctx.font = VZ.font(11.5, false, 700); ctx.textAlign = "right"; ctx.textBaseline = "middle";
          ctx.fillText(o.short, x0 - 8, y + bh / 2);
          let x = x0;
          [[sh[0], col], [sh[1], VZ.alpha(col, 0.38)], [sh[2], heat]].forEach(([p, c], j) => {
            const ww = p * (x1 - x0);
            if (ww < 0.5) return;
            ctx.fillStyle = c; ctx.fillRect(x, y, ww, bh);
            if (ww > 30) { ctx.fillStyle = j ? P.text : P.bg; ctx.font = VZ.font(11, true, 600); ctx.textAlign = "center"; ctx.fillText(Math.round(p * 100) + "%", x + ww / 2, y + bh / 2 + 0.5); }
            x += ww;
          });
        });
        const yl = top + OBJ.length * rh + 8;
        ctx.font = VZ.font(11.5, false); ctx.textAlign = "left"; ctx.textBaseline = "middle";
        let xl = 14;
        [["병진", P.text], ["회전 (옅은 색)", VZ.alpha(P.text, 0.38)], ["마찰열", heat]].forEach(([s, c]) => {
          ctx.fillStyle = c; ctx.fillRect(xl, yl - 5, 10, 10); ctx.fillStyle = P.dim; ctx.fillText(s, xl + 14, yl);
          xl += ctx.measureText(s).width + 28;
        });
      });
      const set = S.stats(OBJ.map((o, i) => ({ k: "o" + i, label: o.k ? `${o.name} · I = ${o.I}` : o.name })).concat([{ k: "mu", label: "모두 구르려면 μ ≥" }]));
      function readouts() {
        const th = (st.th * Math.PI) / 180, nSlip = mot.filter((m) => m.slip).length;
        mot.forEach((m, i) => {
          const rank = 1 + mot.filter((n) => n.tEnd < m.tEnd - 1e-9).length, how = !OBJ[i].k ? "" : m.slip ? " · 미끄러지며 구름" : "";
          set("o" + i, (t >= m.tEnd ? `${m.tEnd.toFixed(2)}<small>s · ${rank}등</small>` : "—") + `<br><small>a = ${m.a.toFixed(2)} m/s²${how}</small>`);
        });
        set("mu", `${(Math.tan(th) / 2).toFixed(2)}<small>고리 기준 ½ tan θ${nSlip ? ` · 지금 ${nSlip}개가 미끄러짐` : ""}</small>`);
      }
      S.range({ label: "경사각 θ", min: 5, max: 60, step: 1, value: st.th, fmt: (x) => x + "°", onInput: (x) => { st.th = x; reset(); } });
      S.range({ label: "마찰 계수 μ (정지·운동 같음)", min: 0, max: 1, step: 0.01, value: st.mu, fmt: (x) => x.toFixed(2), onInput: (x) => { st.mu = x; reset(); } });
      S.range({ label: "원판 B 반지름 (나머지 10 cm)", min: 0.05, max: 0.2, step: 0.01, value: st.RB, fmt: (x) => Math.round(x * 100) + " cm", onInput: (x) => { st.RB = x; reset(); } });
      S.range({ label: "원판 B 질량 (나머지 1 kg)", min: 0.2, max: 5, step: 0.1, value: st.mB, fmt: (x) => x.toFixed(1) + " kg", onInput: (x) => { st.mB = x; reset(); } });
      S.seg({ label: "재생 속도", options: [["0.25", "¼배"], ["0.5", "½배"], ["1", "실제"]], value: "0.5", onChange: (x) => (st.rate = Number(x)) });
      S.button("다시 굴리기", () => reset(), { primary: true });
      S.loop((dt) => {
        t = Math.min(tMax + 0.3, t + dt * st.rate);
        cvS.redraw(); cvA.redraw(); cvE.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     8. 단진동과 감쇠 (질량–용수철–감쇠기)
     ====================================================================== */
  Lab.register({
    id: "damped-spring", field: "phys", thumb: "spring",
    title: "단진동과 감쇠 — 진동 없이 가장 빨리 멈추는 임계 감쇠",
    desc: "질량, 용수철 상수, 감쇠비를 바꾸며 용수철에 매인 물체가 진동하다 멈추는 모습을 봅니다. 주기 2π√(m/k), 감쇠 진동수 ω₀√(1 − ζ²), 과소·임계·과대 감쇠, 역학적 에너지가 열로 빠져나가는 과정을 확인합니다.",
    tags: ["진동", "단진동", "감쇠", "에너지"],
    note: "해볼 것: 감쇠가 없으면(ζ = 0) 물체는 주기 2π√(m/k)로 끝없이 진동합니다. 질량을 4배로 하면 주기가 2배가 되고, 주기는 진폭과 상관없습니다. 감쇠비를 키우면 진폭이 e^(−ζω₀t)로 줄고 주기도 조금 길어집니다. ζ = 1(임계 감쇠)이면 진동 없이 제자리로 돌아오는 가장 빠른 경우가 되고, 그보다 크면(과대 감쇠) 오히려 느리게 돌아옵니다. 자동차 완충기를 임계 감쇠 가까이 맞추는 까닭입니다. 에너지 그래프에서는 물체가 빠를 때 열이 많이 생겨 역학적 에너지가 계단처럼 줄어듭니다.",
    mount(S) {
      const X0 = 0.2; // 처음 변위 (m). 멈춘 채로 놓는다
      const st = { m: 1, k: 10, z: 0.1, rate: 1 };
      const w0 = () => Math.sqrt(st.k / st.m), cd = () => 2 * st.z * Math.sqrt(st.m * st.k); // 고유 각진동수, 감쇠 계수 c (N·s/m)
      // 상태 [x, v, Q]. 감쇠력이 빼앗은 열 Q = ∫cv² dt도 같은 단계로 적분해야 K + U + Q가 처음 에너지와 맞는다
      const f = ([x, v]) => { const c = cd(); return [v, (-st.k * x - c * v) / st.m, c * v * v]; };
      // 한 번 놓은 상태. ups: 위로 지나는 0점의 시각, peaks: 오른쪽 봉우리의 변위 (처음 놓은 자리가 첫 봉우리)
      let y, t, Tw, hist, ups, peaks;
      function reset() {
        y = [X0, 0, 0]; t = 0; hist = [[0, X0, 0, 0.5 * st.k * X0 * X0, 0]]; ups = []; peaks = [X0];
        Tw = (10 * Math.PI) / w0(); // 그래프 시간 폭: 고유 주기의 5배
      }
      reset();
      function step(h) {
        const y1 = rk4(f, y, h);
        if (y[0] < 0 && y1[0] >= 0) ups.push(t + (h * -y[0]) / (y1[0] - y[0])); // 선형 보간
        if (y[1] > 0 && y1[1] <= 0) peaks.push(y1[0]);
        y = y1; t += h;
      }
      const under = () => st.z < 1 - 1e-9;
      const wd = () => w0() * Math.sqrt(1 - st.z * st.z); // 감쇠 진동수 (과소 감쇠일 때)
      S.legend([
        { label: "변위", color: (P) => P.accent },
        { label: "임계 감쇠 (ζ = 1)", color: (P) => P.dim, dash: true },
        { label: "포락선 ∝ e^(−ζω₀t)", color: (P) => P.faint, dash: true },
      ]);
      const cvS = S.canvas({ aspect: 0.62, minHeight: 380, maxHeight: 470 }, (ctx, w, h) => {
        const P = VZ.palette(), yF = 114, eq = 0.55 * w, A = 0.11 * w, xs = A / X0; // 바닥 높이, 평형 위치 (px), 축척 (px/m)
        const bs = 32 + 12 * Math.cbrt(st.m), xl = eq + y[0] * xs - bs / 2, De = eq - bs / 2 - 14; // 물체 한 변, 물체 왼쪽 면, 평형일 때 벽–물체 거리
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(14, yF); ctx.lineTo(w - 10, yF); ctx.moveTo(14, yF - 74); ctx.lineTo(14, yF); ctx.stroke();
        ctx.strokeStyle = P.faint; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(eq, yF - 78); ctx.lineTo(eq, yF + 4); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillText("x = 0", eq, yF + 4);
        // 용수철 (굵기는 용수철 상수에 따라)
        const ys = yF - 38, n = 14;
        ctx.strokeStyle = P.dim; ctx.lineWidth = 1.2 + st.k / 30; ctx.beginPath(); ctx.moveTo(14, ys);
        for (let i = 1; i < n; i++) ctx.lineTo(14 + ((xl - 14) * i) / n, ys + (i % 2 ? -9 : 9));
        ctx.lineTo(xl, ys); ctx.stroke();
        // 감쇠기: 벽에 붙은 원통과 물체에 붙은 피스톤. 피스톤 머리는 평형에서 원통 가운데에 온다
        const yd = yF - 14, c0 = 14 + 0.12 * De, c1 = 14 + 0.72 * De, head = xl - 0.6 * De;
        ctx.strokeStyle = P.dim; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(14, yd); ctx.lineTo(c0, yd); ctx.moveTo(c1, yd - 7); ctx.lineTo(c0, yd - 7); ctx.lineTo(c0, yd + 7); ctx.lineTo(c1, yd + 7); ctx.stroke();
        ctx.fillStyle = VZ.alpha(P.warn, 0.12 + 0.25 * Math.min(1, st.z)); ctx.fillRect(c0, yd - 7, c1 - c0, 14); // 감쇠가 클수록 진한 기름
        ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(head, yd - 5); ctx.lineTo(head, yd + 5); ctx.moveTo(head, yd); ctx.lineTo(xl, yd); ctx.stroke();
        // 물체
        ctx.fillStyle = VZ.alpha(P.accent, 0.3); ctx.strokeStyle = P.accent; ctx.lineWidth = 2;
        ctx.fillRect(xl, yF - bs, bs, bs); ctx.strokeRect(xl, yF - bs, bs, bs);
        ctx.fillStyle = P.text; ctx.font = VZ.font(11.5, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("m", xl + bs / 2, yF - bs / 2);
        // 물체에 작용하는 두 힘. 같은 축척으로 그린다
        const Fs = -st.k * y[0], Fd = -cd() * y[1], fpx = 70 / (st.k * X0 * Math.max(1, 2 * st.z)), cx = xl + bs / 2;
        [[Fs, P.accent2, "−kx", yF - bs - 10], [Fd, P.warn, "−cv", yF - bs - 26]].forEach(([F, col, s, ya]) => {
          const len = VZ.clamp(F * fpx, -90, 90);
          ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.2;
          if (Math.abs(len) >= 4) VZ.arrow(ctx, cx, ya, cx + len, ya, 7);
          ctx.font = VZ.font(11.5, false, 700); ctx.textAlign = len < 0 ? "right" : "left"; ctx.textBaseline = "middle";
          ctx.fillText(s, cx + len + (len < 0 ? -5 : 5), ya);
        });
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`t = ${t.toFixed(2)} s · ${st.rate === 1 ? "실제 속도" : st.rate + "배속"}`, 10, 8);
        // 변위 그래프
        const W = w0(), ts = VZ.linspace(0, Tw, 300), env = under() && st.z > 0 ? X0 / Math.sqrt(1 - st.z * st.z) : null;
        VZ.chart(ctx, { x: 0, y: yF + 20, w, h: h - yF - 20 }, {
          x: [0, Tw], y: [-1.2 * X0, 1.2 * X0], xLabel: "시간 (s)", title: "변위 x(t) (m)",
          series: [
            ...(env ? [1, -1].map((s) => ({ data: ts.map((u) => [u, s * env * Math.exp(-st.z * W * u)]), color: P.faint, width: 1.2, dash: [4, 4] })) : []),
            { data: ts.map((u) => [u, X0 * (1 + W * u) * Math.exp(-W * u)]), color: P.dim, width: 1.5, dash: [6, 4] },
            { data: hist.map((p) => [p[0], p[1]]), color: P.accent, width: 2.2 },
          ],
          hlines: [{ y: 0, color: P.axis, dash: [] }],
          points: [{ x: t, y: y[0], color: P.accent, r: 4.5 }],
        });
      });
      const [bl, br] = S.split(2);
      const cvE = S.canvas({ parent: bl, aspect: 0.8, maxHeight: 330 }, (ctx, w, h) => {
        const P = VZ.palette(), E0 = 0.5 * st.k * X0 * X0, pc = (e) => (100 * e) / E0, ts = VZ.linspace(0, Tw, 200);
        VZ.chart(ctx, { x: 0, y: 0, w, h: h - 22 }, {
          x: [0, Tw], y: [0, 108], xLabel: "시간 (s)", title: "에너지 (처음 에너지 대비 %)",
          series: [
            { data: ts.map((u) => [u, 100 * Math.exp(-2 * st.z * w0() * u)]), color: P.faint, width: 1.2, dash: [4, 4] },
            { data: hist.map((p) => [p[0], pc(p[2])]), color: P.accent, width: 1.3 },
            { data: hist.map((p) => [p[0], pc(p[3])]), color: P.accent2, width: 1.3 },
            { data: hist.map((p) => [p[0], pc(p[4])]), color: P.warn, width: 2 },
            { data: hist.map((p) => [p[0], pc(p[2] + p[3])]), color: P.text, width: 2.4 },
          ],
        });
        // 범례: 선이 처음과 끝에서 서로 겹쳐서 이름을 선 옆에 달기 어렵다
        let xl = 14;
        ctx.font = VZ.font(11.5, false); ctx.textAlign = "left"; ctx.textBaseline = "middle";
        [["K + U", P.text, 2.4], ["운동 K", P.accent, 1.3], ["위치 U", P.accent2, 1.3], ["열", P.warn, 2], ["e^(−2ζω₀t)", P.faint, 1.2]].forEach(([s, col, lw]) => {
          ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(xl, h - 9); ctx.lineTo(xl + 12, h - 9); ctx.stroke();
          ctx.fillStyle = P.dim; ctx.fillText(s, xl + 16, h - 9);
          xl += ctx.measureText(s).width + 26;
        });
      });
      const cvZ = S.canvas({ parent: br, aspect: 0.8, maxHeight: 330 }, (ctx) => {
        const P = VZ.palette(), zs = VZ.linspace(0, 2.5, 251), rate = (z) => (z <= 1 ? z : z - Math.sqrt(z * z - 1));
        VZ.chart(ctx, null, {
          x: [0, 2.5], y: [0, 1.15], xLabel: "감쇠비 ζ", title: "감쇠비에 따른 변화 (ω₀ 단위)",
          bands: [{ x0: 0, x1: 1, color: VZ.alpha(P.accent2, 0.06) }],
          series: [
            { data: zs.map((z) => [z, z <= 1 ? Math.sqrt(Math.max(0, 1 - z * z)) : NaN]), color: P.accent2, width: 2.2 },
            { data: zs.map((z) => [z, rate(z)]), color: P.accent, width: 2.4 },
          ],
          vlines: [{ x: 1, color: P.faint, label: "임계" }],
          points: [...(under() ? [{ x: st.z, y: Math.sqrt(1 - st.z * st.z), color: P.accent2, r: 5 }] : []), { x: st.z, y: rate(st.z), color: P.accent, r: 5 }],
          texts: [
            { x: 0.06, y: 1.09, text: "감쇠 진동수 ω_d", color: P.accent2, sans: true, size: 11.5 },
            { x: 1.06, y: 0.95, text: "되돌아오는 빠르기 (감쇠율)", color: P.accent, sans: true, size: 11.5 },
            { x: 0.5, y: 0.07, text: "과소 감쇠", align: "center", sans: true },
            { x: 1.75, y: 0.07, text: "과대 감쇠", align: "center", sans: true },
          ],
        });
      });
      const set = S.stats([
        { k: "T0", label: "고유 주기 2π√(m/k)" }, { k: "T", label: "측정 주기 (이론 2π/ω_d)" }, { k: "kind", label: "감쇠 상태" },
        { k: "r", label: "이웃 봉우리 비 (측정)" }, { k: "E", label: "역학적 에너지 K + U" }, { k: "sum", label: "K + U + 열" },
      ]);
      function readouts() {
        const E0 = 0.5 * st.k * X0 * X0, K = 0.5 * st.m * y[1] * y[1], U = 0.5 * st.k * y[0] * y[0];
        set("T0", ((2 * Math.PI) / w0()).toFixed(3) + `<small>s · ω₀ = ${w0().toFixed(2)} rad/s</small>`);
        const Td = under() ? ((2 * Math.PI) / wd()).toFixed(3) : null, n = ups.length;
        set("T", n >= 2 ? (ups[n - 1] - ups[n - 2]).toFixed(3) + `<small>s · 이론 ${Td}</small>` : Td ? `—<small>이론 ${Td} s</small>` : "—<small>진동하지 않음</small>");
        set("kind", (st.z === 0 ? "감쇠 없음" : under() ? "과소 감쇠" : st.z < 1 + 1e-9 ? "임계 감쇠" : "과대 감쇠") + `<small>c = ${cd().toFixed(2)} N·s/m</small>`);
        const m = peaks.length, rTh = under() ? Math.exp((-2 * Math.PI * st.z) / Math.sqrt(1 - st.z * st.z)) : null;
        const fr = (r) => (r >= 0.1 ? r.toFixed(3) : r >= 1e-3 ? r.toPrecision(3) : r.toExponential(2)); // ζ가 1에 가까우면 비가 아주 작다
        set("r", m >= 2 ? fr(peaks[m - 1] / peaks[m - 2]) + `<small>이론 ${fr(rTh)}</small>` : rTh != null ? `—<small>이론 ${fr(rTh)}</small>` : "—<small>봉우리 없음</small>");
        set("E", ((100 * (K + U)) / E0).toFixed(1) + `<small>% · 처음 ${E0.toFixed(3)} J</small>`);
        set("sum", ((100 * (K + U + y[2])) / E0).toFixed(2) + "<small>%</small>");
      }
      S.range({ label: "질량 m", min: 0.2, max: 5, step: 0.1, value: st.m, fmt: (x) => x.toFixed(1) + " kg", onInput: (x) => { st.m = x; reset(); } });
      S.range({ label: "용수철 상수 k", min: 1, max: 50, step: 1, value: st.k, fmt: (x) => x + " N/m", onInput: (x) => { st.k = x; reset(); } });
      const zr = S.range({ label: "감쇠비 ζ", min: 0, max: 2.5, step: 0.01, value: st.z, fmt: (x) => x.toFixed(2), onInput: (x) => { st.z = x; preset.set("", false); reset(); } });
      // 예시 감쇠비. 슬라이더를 조용히 옮겨야 슬라이더 쪽에서 이 선택을 지우지 않는다
      const preset = S.seg({ label: "감쇠 예시", options: [["0", "없음"], ["0.1", "과소"], ["1", "임계"], ["2", "과대"]], value: "0.1", onChange: (v) => { st.z = Number(v); zr.set(st.z, false); reset(); } });
      // 질량이 크고 용수철이 약하면 주기가 10 s를 넘으므로 빨리 감기도 둔다
      S.seg({ label: "재생 속도", options: [["0.5", "½배"], ["1", "실제"], ["2", "2배"], ["4", "4배"]], value: "1", onChange: (x) => (st.rate = Number(x)) });
      S.button("다시 놓기", () => reset(), { primary: true });
      S.loop((dt) => {
        if (t < Tw) {
          const T = Math.min(dt * st.rate, Tw - t), n = Math.ceil(T / 0.001); // 1 ms보다 잘게 나눠 적분한다
          for (let i = 0; i < n; i++) step(T / n);
          hist.push([t, y[0], 0.5 * st.m * y[1] * y[1], 0.5 * st.k * y[0] * y[0], y[2]]);
        }
        cvS.redraw(); cvE.redraw(); cvZ.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     9. 진자와 위상 공간
     ====================================================================== */
  Lab.register({
    id: "pendulum", field: "phys", thumb: "pendulum",
    title: "진자 — 작은 각 근사와 위상 공간",
    desc: "비선형 진자 방정식을 적분하며 (각도, 각속도) 위상 공간 궤적을 그립니다. 큰 진폭에서 주기가 길어지는 것을 확인합니다.",
    tags: ["진동", "위상 공간", "비선형", "에너지"],
    note: "해볼 것: 추를 마우스로 끌어 놓아 보세요. 작은 각에서는 위상 궤적이 타원이지만, 진폭이 180°에 가까워지면 분리선(separatrix) 근처로 가며 주기가 크게 늘어납니다. 반투명 진자는 작은 각 근사(sin θ ≈ θ)를 따른 결과입니다.",
    mount(S) {
      const st = { th0: 60, L: 1.5, gam: 0.05, ghost: true, drag: false };
      const g = 9.81;
      let s = [0, 0], sl = [0, 0], trail = [], t = 0, lastCross = null, period = NaN;
      const fN = ([th, w]) => [w, -(g / st.L) * Math.sin(th) - st.gam * w];
      const fL = ([th, w]) => [w, -(g / st.L) * th - st.gam * w];
      function reset() { const a = (st.th0 * Math.PI) / 180; s = [a, 0]; sl = [a, 0]; trail = []; t = 0; lastCross = null; period = NaN; }
      const ellipK = (k) => { let a = 1, b = Math.sqrt(1 - k * k); for (let i = 0; i < 20; i++) { const m = (a + b) / 2; b = Math.sqrt(a * b); a = m; } return Math.PI / (2 * a); };
      reset();
      const [left, right] = S.split(2);
      let geo = null;
      const cvP = S.canvas({ parent: left, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), px = w / 2, py = 30, sc = (h - 70) / 3.2;
        geo = { px, py, sc };
        ctx.strokeStyle = P.grid; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(px, py, st.L * sc, 0, Math.PI); ctx.stroke(); ctx.setLineDash([]);
        const drawP = (th, col, alpha) => {
          const x = px + st.L * sc * Math.sin(th), y = py + st.L * sc * Math.cos(th);
          ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        };
        if (st.ghost) drawP(sl[0], P.dim, 0.3);
        drawP(s[0], P.accent, 1);
        ctx.fillStyle = P.text; ctx.fillRect(px - 30, py - 4, 60, 4); ctx.beginPath(); ctx.arc(px, py, 4, 0, 7); ctx.fill();
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "bottom";
        ctx.fillText(`θ = ${((s[0] * 180) / Math.PI).toFixed(1)}°`, 10, h - 8);
      });
      const cvF = S.canvas({ parent: right, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), wmax = 2.2 * Math.sqrt(g / st.L);
        const C = VZ.chart(ctx, null, { x: [-Math.PI, Math.PI], y: [-wmax, wmax], xLabel: "각도 θ (rad)", yLabel: "각속도 ω", title: "위상 공간", xTicks: [-3, -2, -1, 0, 1, 2, 3] });
        // 에너지 등고선과 분리선
        const nx = 80, ny = 60, E = new Float32Array(nx * ny);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const th = -Math.PI + (TAU * i) / (nx - 1), om = wmax - (2 * wmax * j) / (ny - 1); E[j * nx + i] = 0.5 * om * om - (g / st.L) * Math.cos(th); }
        const X = (i) => C.X(-Math.PI + (TAU * i) / (nx - 1)), Y = (j) => C.Y(wmax - (2 * wmax * j) / (ny - 1));
        ctx.strokeStyle = VZ.alpha(P.dim, 0.2); ctx.lineWidth = 1;
        [-0.8, -0.5, -0.2, 0.3, 0.65, 1.6, 2.4].forEach((f) => VZ.contour(ctx, nx, ny, E, f * (g / st.L), X, Y));
        ctx.strokeStyle = VZ.alpha(P.accent2, 0.7); ctx.setLineDash([5, 4]); VZ.contour(ctx, nx, ny, E, g / st.L, X, Y); ctx.setLineDash([]);
        ctx.strokeStyle = P.accent; ctx.lineWidth = 2; ctx.beginPath();
        let prev = null;
        trail.forEach(([th, om]) => { const wr = Math.atan2(Math.sin(th), Math.cos(th)); if (prev != null && Math.abs(wr - prev) > Math.PI) ctx.moveTo(C.X(wr), C.Y(om)); else ctx.lineTo(C.X(wr), C.Y(om)); prev = wr; });
        ctx.stroke();
        const wr = Math.atan2(Math.sin(s[0]), Math.cos(s[0]));
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(C.X(wr), C.Y(s[1]), 5, 0, 7); ctx.fill();
      });
      const set = S.stats([{ k: "T", label: "측정 주기" }, { k: "T0", label: "작은 각 주기 2π√(L/g)" }, { k: "Tth", label: "이론 주기 (현재 진폭)" }, { k: "E", label: "역학적 에너지/m" }]);
      const th0 = S.range({ label: "처음 각도 θ₀", min: 1, max: 179, step: 1, value: st.th0, fmt: (v) => v + "°", onInput: (v) => { st.th0 = v; reset(); } });
      S.range({ label: "줄 길이 L", min: 0.3, max: 3, step: 0.1, value: st.L, fmt: (v) => v.toFixed(1) + " m", onInput: (v) => { st.L = v; reset(); } });
      S.range({ label: "감쇠 γ", min: 0, max: 1, step: 0.01, value: st.gam, fmt: (v) => v.toFixed(2) + " /s", onInput: (v) => { st.gam = v; } });
      S.check({ label: "작은 각 근사 진자 겹쳐 보기", value: true, onChange: (v) => (st.ghost = v) });
      S.button("다시 놓기", () => reset(), { primary: true });
      VZ.drag(cvP.canvas, {
        down(p) { if (!geo) return false; st.drag = true; this.move(p); },
        move(p) { const a = Math.atan2(p.x - geo.px, p.y - geo.py); st.th0 = Math.round((Math.abs(a) * 180) / Math.PI); s = [a, 0]; sl = [a, 0]; trail = []; t = 0; lastCross = null; period = NaN; th0.set(VZ.clamp(st.th0, 1, 179), false); cvP.redraw(); },
        up() { st.drag = false; },
      });
      S.loop((dt) => {
        if (!st.drag) {
          const n = 8, h = dt / n;
          for (let i = 0; i < n; i++) {
            const prev = s[0];
            s = rk4(fN, s, h); sl = rk4(fL, sl, h); t += h;
            if (prev < 0 && s[0] >= 0 && s[1] > 0) { if (lastCross != null) period = t - lastCross; lastCross = t; }
          }
          trail.push([s[0], s[1]]);
          if (trail.length > 900) trail.shift();
        }
        cvP.redraw(); cvF.redraw();
        const amp = Math.min(Math.abs((st.th0 * Math.PI) / 180), Math.PI - 1e-6);
        set("T", isFinite(period) ? period.toFixed(3) + "<small>s</small>" : "—");
        set("T0", (TAU * Math.sqrt(st.L / g)).toFixed(3) + "<small>s</small>");
        set("Tth", (4 * Math.sqrt(st.L / g) * ellipK(Math.sin(amp / 2))).toFixed(3) + "<small>s</small>");
        set("E", (0.5 * (st.L * s[1]) ** 2 + g * st.L * (1 - Math.cos(s[0]))).toFixed(2) + "<small>J/kg</small>");
      });
    },
  });

  /* ======================================================================
     10. 강제 감쇠 진동자와 공명
     ====================================================================== */
  Lab.register({
    id: "oscillator", field: "phys", thumb: "wave",
    title: "강제 진동과 공명",
    desc: "질량-용수철 계를 주기적인 힘으로 흔들 때 과도 응답이 사라지고 정상 상태가 되는 과정, 그리고 공명 곡선을 봅니다.",
    tags: ["진동", "공명", "Q 인자", "위상"],
    note: "해볼 것: 구동 주파수 ω를 고유 진동수 ω₀ 근처로 옮기면 진폭이 크게 커집니다. 감쇠 ζ를 줄이면 공명 봉우리가 높고 좁아집니다(Q = 1/2ζ). 위상 그래프에서 공명점을 지날 때 응답이 힘보다 90° 늦어지는 것도 확인하세요.",
    mount(S) {
      const st = { w0: 2, w: 1.6, z: 0.08, F: 1 };
      // 상태 [x, v, τ] — 시간 τ도 함께 적분해야 구동력이 RK4 각 단계에서 정확하다
      let y = [0, 0, 0], t = 0, hist = [];
      const f = ([x, v, tau]) => [v, st.F * Math.cos(st.w * tau) - 2 * st.z * st.w0 * v - st.w0 * st.w0 * x, 1];
      const amp = (w) => st.F / Math.sqrt((st.w0 ** 2 - w ** 2) ** 2 + (2 * st.z * st.w0 * w) ** 2);
      const phase = (w) => Math.atan2(2 * st.z * st.w0 * w, st.w0 ** 2 - w ** 2);
      function reset() { y = [0, 0, 0]; t = 0; hist = []; }
      const [left, right] = S.split(2);
      const cvT = S.canvas({ parent: left, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), A = Math.max(amp(st.w0) * 1.1, amp(st.w) * 1.3, 0.3);
        const top = 70, cx = w / 2, sc = (w * 0.32) / A, xm = cx + y[0] * sc;
        // 용수철과 질량
        ctx.strokeStyle = P.dim; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(14, top - 20); ctx.lineTo(14, top + 20); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(14, top);
        const coils = 14, x0 = 14, x1 = xm - 22;
        for (let i = 1; i <= coils; i++) ctx.lineTo(x0 + ((x1 - x0) * i) / coils, top + (i % 2 ? -9 : 9) * (i === coils ? 0 : 1));
        ctx.lineTo(x1, top); ctx.stroke();
        ctx.fillStyle = P.accent; ctx.fillRect(xm - 22, top - 20, 44, 40);
        ctx.strokeStyle = P.accent2; ctx.fillStyle = P.accent2; ctx.lineWidth = 2;
        const fx = Math.cos(st.w * t) * 30; VZ.arrow(ctx, xm, top + 32, xm + fx, top + 32, 7);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("구동력 F cos ωt", 10, top + 42);
        VZ.chart(ctx, { x: 0, y: top + 56, w, h: h - top - 56 }, {
          x: [Math.max(0, t - 30), Math.max(30, t)], y: [-A * 1.2, A * 1.2], xLabel: "시간 (s)", title: "변위 x(t)",
          series: [{ data: hist.map((p) => [p[0], p[2] * (A * 0.4) / st.F]), color: VZ.alpha(P.accent2, 0.45), width: 1.2 }, { data: hist.map((p) => [p[0], p[1]]), color: P.accent, width: 2 }],
        });
      });
      const cvR = S.canvas({ parent: right, aspect: 0.95, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette(), ws = VZ.linspace(0.01, 5, 300), Am = Math.max(...ws.map(amp));
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.6 }, { x: [0, 5], y: [0, Am * 1.1], title: "공명 곡선 — 진폭 A(ω)", series: [{ data: ws.map((x) => [x, amp(x)]), color: P.accent, width: 2.4, fill: true }], vlines: [{ x: st.w0, color: P.faint, label: "ω₀" }], points: [{ x: st.w, y: amp(st.w), color: P.accent2, r: 6 }] });
        VZ.chart(ctx, { x: 0, y: h * 0.6, w, h: h * 0.4 }, { x: [0, 5], y: [0, Math.PI], xLabel: "구동 주파수 ω (rad/s)", title: "위상 지연 φ(ω)", yTicks: [0, Math.PI / 2, Math.PI], yFmt: (v) => (v < 0.1 ? "0" : v < 2 ? "π/2" : "π"), series: [{ data: ws.map((x) => [x, phase(x)]), color: P.accent2, width: 2 }], points: [{ x: st.w, y: phase(st.w), color: P.accent2, r: 5 }] });
      });
      const set = S.stats([{ k: "A", label: "정상 상태 진폭" }, { k: "ph", label: "위상 지연" }, { k: "Q", label: "Q 인자" }, { k: "wr", label: "공명 ω_r" }]);
      function upd() {
        set("A", amp(st.w).toFixed(3)); set("ph", ((phase(st.w) * 180) / Math.PI).toFixed(1) + "°"); set("Q", (1 / (2 * st.z)).toFixed(1));
        set("wr", 1 - 2 * st.z * st.z > 0 ? (st.w0 * Math.sqrt(1 - 2 * st.z * st.z)).toFixed(3) : "없음");
        cvR.redraw();
      }
      S.range({ label: "고유 진동수 ω₀", min: 0.5, max: 4, step: 0.05, value: st.w0, fmt: (v) => v.toFixed(2), onInput: (v) => { st.w0 = v; upd(); } });
      S.range({ label: "구동 주파수 ω", min: 0.1, max: 5, step: 0.02, value: st.w, fmt: (v) => v.toFixed(2), onInput: (v) => { st.w = v; upd(); } });
      S.range({ label: "감쇠비 ζ", min: 0.01, max: 1, step: 0.01, value: st.z, fmt: (v) => v.toFixed(2), onInput: (v) => { st.z = v; upd(); } });
      S.button("정지 상태에서 다시", () => reset(), { primary: true });
      S.loop((dt) => {
        const n = 10, h = dt / n;
        for (let i = 0; i < n; i++) { y = rk4(f, y, h); t = y[2]; }
        hist.push([t, y[0], Math.cos(st.w * t)]);
        while (hist.length && hist[0][0] < t - 30) hist.shift();
        cvT.redraw();
      });
      upd();
    },
  });

  /* ======================================================================
     11. 결합 진동자와 정규 모드
     ====================================================================== */
  Lab.register({
    id: "coupled", field: "phys", thumb: "coupled",
    title: "결합 진동자 — 두 물체 사이를 오가는 에너지와 정규 모드",
    desc: "용수철로 이어진 두 물체에서 결합 세기와 처음 조건을 바꾸며, 한 물체의 진동이 이웃으로 옮겨 갔다 돌아오는 맥놀이와 두 정규 모드(같은 방향 ω₀, 반대 방향 √(ω₀² + 2κ))를 봅니다.",
    tags: ["진동", "정규 모드", "맥놀이", "에너지"],
    note: "해볼 것: 한쪽만 당겨 놓으면 진동이 이웃 물체로 옮겨 갔다가 돌아옵니다. 이 움직임은 같은 방향 모드와 반대 방향 모드가 반씩 섞인 것이고, 두 모드의 진동수 차이가 맥놀이를 만들어 에너지가 π/(ω₂ − ω₁)마다 한쪽에서 다른 쪽으로 넘어갑니다. 같은 방향이나 반대 방향으로 놓으면 모드 하나만 들떠서 두 물체가 끝까지 같은 진폭으로 움직이고, 에너지는 옮겨 가지 않습니다. 같은 방향 모드에서는 가운데 용수철이 늘어나지 않으므로 진동수가 결합 세기와 상관없이 ω₀입니다. 결합을 약하게 하면 에너지가 옮겨 가는 데 오래 걸리고, 강하게 하면 가운데 용수철에도 에너지가 꽤 담겨서 한 물체로 다 넘어가지는 않습니다.",
    mount(S) {
      const A = 0.1, w0 = 2 * Math.PI, k = w0 * w0; // 처음 진폭 (m). 질량 1 kg, 바깥 용수철만 있을 때 주기 1 s
      const st = { r: 0.1, init: "one", rate: 1 }; // r = κ/ω₀² = 결합 용수철 상수 ÷ 바깥 용수철 상수
      const kc = () => st.r * k, w2 = () => w0 * Math.sqrt(1 + 2 * st.r), tTr = () => Math.PI / (w2() - w0);
      const f = ([x1, v1, x2, v2]) => { const c = kc(); return [v1, -k * x1 - c * (x1 - x2), v2, -k * x2 - c * (x2 - x1)]; };
      // 물체 1, 물체 2의 에너지(자기 바깥 용수철 포함)와 결합 용수철의 에너지
      const energy = ([x1, v1, x2, v2]) => [0.5 * v1 * v1 + 0.5 * k * x1 * x1, 0.5 * v2 * v2 + 0.5 * k * x2 * x2, 0.5 * kc() * (x1 - x2) ** 2];
      const INIT = { one: [A, 0], same: [A, A], opp: [A, -A] };
      // 한 번 놓은 상태. zc: 정규 모드 좌표 q₁ = (x₁ + x₂)/2, q₂ = (x₁ − x₂)/2가 위로 0을 지나는 시각
      let y, t, Tw, E0, hist, zc;
      function reset() {
        const [a, b] = INIT[st.init];
        y = [a, 0, b, 0]; t = 0; zc = [[], []];
        const e = energy(y); E0 = e[0] + e[1] + e[2]; hist = [[0, a, b, ...e]];
        Tw = VZ.clamp(4 * tTr(), 8, 40); // 그래프 시간 폭: 에너지가 두 번 오가는 동안
      }
      reset();
      function step(h) {
        const y1 = rk4(f, y, h);
        [[y[0] + y[2], y1[0] + y1[2]], [y[0] - y[2], y1[0] - y1[2]]].forEach(([q0, q1], i) => { if (q0 < 0 && q1 >= 0) zc[i].push(t + (h * -q0) / (q1 - q0)); }); // 선형 보간
        y = y1; t += h;
      }
      // 맥놀이 포락선 (이론). 한쪽만 당기면 x₁ = A cos ω̄t cos(Δω t/2), x₂ = A sin ω̄t sin(Δω t/2)
      const env = (i, u) => (st.init !== "one" ? A : A * Math.abs((i ? Math.sin : Math.cos)(((w2() - w0) * u) / 2)));
      const marks = () => (st.init === "one" ? Array.from({ length: Math.floor(Tw / tTr()) }, (_, n) => (n + 1) * tTr()) : []); // 에너지가 다 넘어가는 시각
      function zig(ctx, xa, xb, yc, amp) {
        ctx.beginPath(); ctx.moveTo(xa, yc);
        for (let i = 1; i < 12; i++) ctx.lineTo(xa + ((xb - xa) * i) / 12, yc + (i % 2 ? -amp : amp));
        ctx.lineTo(xb, yc); ctx.stroke();
      }
      S.legend([
        { label: "물체 1", color: (P) => P.accent }, { label: "물체 2", color: (P) => P.accent2 },
        { label: "결합 용수철", color: (P) => P.ok }, { label: "포락선 (이론)", color: (P) => P.faint, dash: true },
      ]);
      const cvS = S.canvas({ aspect: 0.66, minHeight: 400, maxHeight: 500 }, (ctx, w, h) => {
        const P = VZ.palette(), yF = 96, bs = 36, xs = (0.075 * w) / A, e1 = 0.33 * w, e2 = 0.67 * w; // 바닥 높이, 물체 한 변, 축척 (px/m), 평형 위치
        const p1 = e1 + y[0] * xs, p2 = e2 + y[2] * xs, yc = yF - bs / 2;
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5; ctx.beginPath();
        ctx.moveTo(14, yF); ctx.lineTo(w - 14, yF); ctx.moveTo(14, yF - 56); ctx.lineTo(14, yF); ctx.moveTo(w - 14, yF - 56); ctx.lineTo(w - 14, yF); ctx.stroke();
        ctx.strokeStyle = P.faint; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath();
        [e1, e2].forEach((e) => { ctx.moveTo(e, yF - 60); ctx.lineTo(e, yF + 4); }); ctx.stroke(); ctx.setLineDash([]);
        // 바깥 용수철 둘과 결합 용수철 (굵기는 결합 세기에 따라)
        ctx.strokeStyle = P.dim; ctx.lineWidth = 1.6; zig(ctx, 14, p1 - bs / 2, yc, 8); zig(ctx, p2 + bs / 2, w - 14, yc, 8);
        ctx.strokeStyle = P.ok; ctx.lineWidth = 1.2 + 3 * st.r; zig(ctx, p1 + bs / 2, p2 - bs / 2, yc, 8);
        [[p1, P.accent, "1"], [p2, P.accent2, "2"]].forEach(([p, col, s]) => {
          ctx.fillStyle = VZ.alpha(col, 0.3); ctx.strokeStyle = col; ctx.lineWidth = 2;
          ctx.fillRect(p - bs / 2, yF - bs, bs, bs); ctx.strokeRect(p - bs / 2, yF - bs, bs, bs);
          ctx.fillStyle = P.text; ctx.font = VZ.font(12, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, p, yc);
        });
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`t = ${t.toFixed(2)} s · ${st.rate === 1 ? "실제 속도" : st.rate + "배속"}`, 10, 8);
        // 두 물체의 변위. 위아래로 나눠 그린다
        const ts = VZ.linspace(0, Tw, 400), gh = (h - yF - 12) / 2;
        [0, 1].forEach((i) => {
          const col = i ? P.accent2 : P.accent;
          VZ.chart(ctx, { x: 0, y: yF + 12 + i * gh, w, h: gh }, {
            x: [0, Tw], y: [-1.25 * A, 1.25 * A], xLabel: i ? "시간 (s)" : "", title: `물체 ${i + 1}의 변위 x${i ? "₂" : "₁"} (m)`,
            series: [
              ...[1, -1].map((s) => ({ data: ts.map((u) => [u, s * env(i, u)]), color: P.faint, width: 1.2, dash: [4, 4] })),
              { data: hist.map((p) => [p[0], p[1 + i]]), color: col, width: 1.6 },
            ],
            vlines: marks().map((x) => ({ x, color: VZ.alpha(P.ok, 0.6) })),
            hlines: [{ y: 0, color: P.axis, dash: [] }],
          });
        });
      });
      const [bl, br] = S.split(2);
      const cvE = S.canvas({ parent: bl, aspect: 0.8, maxHeight: 330 }, (ctx) => {
        const P = VZ.palette(), pc = (e) => (100 * e) / E0;
        VZ.chart(ctx, null, {
          x: [0, Tw], y: [0, 110], xLabel: "시간 (s)", title: "에너지 몫 (처음 에너지 대비 %)",
          series: [
            { data: hist.map((p) => [p[0], pc(p[5])]), color: P.ok, width: 1.4 },
            // 모드 하나만 들뜨면 두 물체의 몫이 같아 겹치므로 물체 1을 굵게 깔아 둘 다 보이게 한다
            { data: hist.map((p) => [p[0], pc(p[3])]), color: P.accent, width: 3.6 },
            { data: hist.map((p) => [p[0], pc(p[4])]), color: P.accent2, width: 1.8 },
          ],
          vlines: marks().map((x, n) => ({ x, color: VZ.alpha(P.ok, 0.6), label: n ? "" : "π/(ω₂ − ω₁)" })),
        });
      });
      const cvW = S.canvas({ parent: br, aspect: 0.8, maxHeight: 330 }, (ctx, w, h) => {
        const P = VZ.palette(), rs = VZ.linspace(0.005, 1, 200), tr = (r) => Math.PI / (w0 * (Math.sqrt(1 + 2 * r) - 1));
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.52 }, {
          x: [0, 1], y: [0.9, 1.8], title: "정규 모드 진동수 (ω₀ 단위)",
          series: [{ data: rs.map((r) => [r, 1]), color: P.dim, width: 2.2 }, { data: rs.map((r) => [r, Math.sqrt(1 + 2 * r)]), color: P.warn, width: 2.2 }],
          points: [{ x: st.r, y: 1, color: P.dim, r: 5 }, { x: st.r, y: Math.sqrt(1 + 2 * st.r), color: P.warn, r: 5 }],
          texts: [
            { x: 0.98, y: 1.03, text: "같은 방향 ω₁ = ω₀", align: "right", baseline: "bottom", color: P.dim, sans: true, size: 11.5 },
            { x: 0.03, y: 1.62, text: "반대 방향 ω₂ = √(ω₀² + 2κ)", color: P.warn, sans: true, size: 11.5 },
          ],
        });
        VZ.chart(ctx, { x: 0, y: h * 0.52, w, h: h * 0.48 }, {
          x: [0, 1], y: [0, 30], xLabel: "결합 세기 κ/ω₀²", title: "에너지가 옮겨 가는 시간 (s)",
          series: [{ data: rs.map((r) => [r, Math.min(tr(r), 40)]), color: P.ok, width: 2.2 }],
          points: [{ x: st.r, y: Math.min(tTr(), 30), color: P.ok, r: 5 }],
        });
      });
      const set = S.stats([
        { k: "T1", label: "같은 방향 모드 주기 (측정)" }, { k: "T2", label: "반대 방향 모드 주기 (측정)" },
        { k: "tr", label: "에너지가 옮겨 가는 시간 π/(ω₂ − ω₁)" }, { k: "Es", label: "에너지 몫: 물체 1 · 물체 2 · 결합" }, { k: "E", label: "전체 에너지" },
      ]);
      function readouts() {
        const per = (i) => { const z = zc[i], n = z.length; return n >= 2 ? z[n - 1] - z[n - 2] : null; };
        const T1 = per(0), T2 = per(1), th = [1, (2 * Math.PI) / w2()], off = [st.init === "opp", st.init === "same"];
        [T1, T2].forEach((T, i) => set("T" + (i + 1), T != null ? T.toFixed(3) + `<small>s · 이론 ${th[i].toFixed(3)}</small>` : off[i] ? "—<small>이 모드는 들뜨지 않음</small>" : `—<small>이론 ${th[i].toFixed(3)} s</small>`));
        set("tr", tTr().toFixed(2) + `<small>s${st.init !== "one" ? " · 모드 하나만 들떠서 옮겨 가지 않음" : T1 && T2 ? ` · 측정한 모드 주기로 ${((T1 * T2) / (2 * (T1 - T2))).toFixed(2)} s` : ""}</small>`);
        const e = energy(y), pc = (v) => Math.round((100 * v) / E0);
        set("Es", `${pc(e[0])}<small>% · </small>${pc(e[1])}<small>% · </small>${pc(e[2])}<small>%</small>`);
        set("E", ((100 * (e[0] + e[1] + e[2])) / E0).toFixed(2) + "<small>% (처음 대비)</small>");
      }
      S.range({ label: "결합 세기 κ/ω₀² (= k_c/k)", min: 0.02, max: 1, step: 0.01, value: st.r, fmt: (x) => x.toFixed(2), onInput: (x) => { st.r = x; reset(); } });
      S.seg({ label: "처음 조건 (10 cm 당겨 놓기)", options: [["one", "한쪽만"], ["same", "같은 방향"], ["opp", "반대 방향"]], value: "one", onChange: (v) => { st.init = v; reset(); } });
      S.seg({ label: "재생 속도", options: [["0.5", "½배"], ["1", "실제"], ["2", "2배"], ["4", "4배"]], value: "1", onChange: (x) => (st.rate = Number(x)) });
      S.button("다시 놓기", () => reset(), { primary: true });
      S.loop((dt) => {
        if (t < Tw) {
          const T = Math.min(dt * st.rate, Tw - t), n = Math.ceil(T / 0.001); // 1 ms보다 잘게 나눠 적분한다
          for (let i = 0; i < n; i++) step(T / n);
          hist.push([t, y[0], y[2], ...energy(y)]);
        }
        cvS.redraw(); cvE.redraw(); cvW.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     12. 케플러 궤도
     ====================================================================== */
  Lab.register({
    id: "orbit", field: "phys", thumb: "orbit",
    title: "케플러 궤도 — 같은 시간, 같은 면적",
    desc: "중심별 주위를 도는 행성의 초기 속도를 바꿔 원·타원·포물선·쌍곡선 궤도를 만들고, 케플러 제2법칙을 확인합니다.",
    tags: ["중력", "케플러", "궤도", "각운동량"],
    note: "해볼 것: 속도를 원궤도 속도의 √2배(≈1.41)로 올리면 탈출 속도가 되어 궤도가 열립니다. 색칠된 부채꼴은 같은 시간 간격 동안 쓸고 지나간 면적인데, 가까울 때는 짧고 넓게, 멀 때는 길고 좁게 생겨도 넓이는 같습니다.",
    mount(S) {
      const st = { v: 0.75, ang: 0, speed: 3, dT: 0.4 };
      let s, trail, wedges, cur, tAcc, t;
      function reset() {
        const a = (st.ang * Math.PI) / 180;
        s = { x: 1, y: 0, vx: -st.v * Math.sin(a), vy: st.v * Math.cos(a) };
        trail = []; wedges = []; cur = [[s.x, s.y]]; tAcc = 0; t = 0;
      }
      reset();
      const acc = (x, y) => { const r3 = Math.pow(x * x + y * y, 1.5); return [-x / r3, -y / r3]; };
      function step(dt) {
        const [ax, ay] = acc(s.x, s.y);
        s.vx += (ax * dt) / 2; s.vy += (ay * dt) / 2;
        s.x += s.vx * dt; s.y += s.vy * dt;
        const [bx, by] = acc(s.x, s.y);
        s.vx += (bx * dt) / 2; s.vy += (by * dt) / 2;
        t += dt; tAcc += dt;
        cur.push([s.x, s.y]);
        if (tAcc >= st.dT) { wedges.push(cur); if (wedges.length > 16) wedges.shift(); cur = [[s.x, s.y]]; tAcc = 0; }
      }
      const elems = () => {
        const r = Math.hypot(s.x, s.y), v2 = s.vx ** 2 + s.vy ** 2, E = v2 / 2 - 1 / r, h = s.x * s.vy - s.y * s.vx;
        const rv = s.x * s.vx + s.y * s.vy, ex = (v2 - 1 / r) * s.x - rv * s.vx, ey = (v2 - 1 / r) * s.y - rv * s.vy;
        const e = Math.hypot(ex, ey), a = E < 0 ? -1 / (2 * E) : Infinity;
        return { r, E, h, e, ex, ey, a, P: E < 0 ? TAU * Math.pow(a, 1.5) : Infinity };
      };
      const area = (poly) => { let A = 0; for (let i = 1; i < poly.length; i++) A += poly[i - 1][0] * poly[i][1] - poly[i][0] * poly[i - 1][1]; return Math.abs(A) / 2; };
      const cv = S.canvas({ aspect: 0.7, maxHeight: 460 }, (ctx, w, h) => {
        const P = VZ.palette(), el = elems();
        // 묶인 궤도는 타원의 중심(초점에서 −a·e 벡터)을 화면 가운데에 둔다
        const bound = el.E < 0 && el.a < 9;
        const span = bound ? Math.max(el.a * 1.12, 1.2) : 3.5;
        const ccx = bound ? -el.a * el.ex : 0, ccy = bound ? -el.a * el.ey : 0;
        const sc = Math.min(w, h) / (2 * span);
        const X = (x) => w / 2 + (x - ccx) * sc, Y = (y) => h / 2 - (y - ccy) * sc;
        wedges.forEach((poly, i) => {
          ctx.fillStyle = VZ.alpha(i % 2 ? P.accent : P.accent2, 0.22);
          ctx.beginPath(); ctx.moveTo(X(0), Y(0)); poly.forEach(([x, y]) => ctx.lineTo(X(x), Y(y))); ctx.closePath(); ctx.fill();
        });
        ctx.strokeStyle = VZ.alpha(P.dim, 0.7); ctx.lineWidth = 1.4; ctx.beginPath();
        trail.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)))); ctx.stroke();
        const grd = ctx.createRadialGradient(X(0), Y(0), 2, X(0), Y(0), 22);
        grd.addColorStop(0, "#fff6c8"); grd.addColorStop(0.4, "#f5b93a"); grd.addColorStop(1, "rgba(245,185,58,0)");
        ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(X(0), Y(0), 22, 0, 7); ctx.fill();
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(X(s.x), Y(s.y), 7, 0, 7); ctx.fill();
        ctx.strokeStyle = P.text; ctx.fillStyle = P.text; ctx.lineWidth = 1.6;
        VZ.arrow(ctx, X(s.x), Y(s.y), X(s.x + s.vx * 0.5), Y(s.y + s.vy * 0.5), 7);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11.5, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`t = ${t.toFixed(1)} · 부채꼴 하나 = Δt ${st.dT}`, 10, 8);
      });
      const set = S.stats([{ k: "type", label: "궤도" }, { k: "e", label: "이심률 e" }, { k: "P", label: "주기" }, { k: "E", label: "에너지" }, { k: "A", label: "부채꼴 면적 편차" }]);
      function readouts() {
        const el = elems();
        set("type", el.r <= 0.02 ? '<span style="color:var(--bad)">충돌</span>' : el.E >= 0 ? (el.e > 1.01 ? "쌍곡선 (탈출)" : "포물선") : el.e < 0.02 ? "원" : "타원");
        set("e", el.e.toFixed(3)); set("P", isFinite(el.P) ? el.P.toFixed(2) : "∞"); set("E", el.E.toFixed(3));
        if (wedges.length > 2) { const A = wedges.map(area), m = VZ.mean(A); set("A", ((VZ.std(A) / m) * 100).toFixed(2) + "<small>%</small>"); }
      }
      S.range({ label: "속도 / 원궤도 속도", min: 0.3, max: 1.6, step: 0.01, value: st.v, fmt: (v) => v.toFixed(2), onInput: (v) => { st.v = v; reset(); } });
      S.range({ label: "발사 방향 (접선 기준)", min: -60, max: 60, step: 1, value: st.ang, fmt: (v) => v + "°", onInput: (v) => { st.ang = v; reset(); } });
      S.range({ label: "부채꼴 시간 간격 Δt", min: 0.1, max: 1.5, step: 0.05, value: st.dT, fmt: (v) => v.toFixed(2), onInput: (v) => { st.dT = v; wedges = []; } });
      S.range({ label: "재생 속도", min: 1, max: 10, step: 1, value: st.speed, onInput: (v) => (st.speed = v) });
      S.button("다시 출발", () => reset(), { primary: true });
      S.loop((dt) => {
        const n = 20 * st.speed, h = (dt * st.speed * 0.6) / n;
        for (let i = 0; i < n; i++) if (Math.hypot(s.x, s.y) > 0.02 && Math.hypot(s.x, s.y) < 40) step(h);
        trail.push([s.x, s.y]); if (trail.length > 3000) trail.shift();
        cv.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     13. 라그랑주 점 (원 궤도 제한 삼체 문제)
     ====================================================================== */
  Lab.register({
    id: "lagrange", field: "phys", thumb: "lagrange",
    title: "라그랑주 점 — 두 천체와 함께 도는 다섯 개의 평형점",
    desc: "두 천체의 질량비와 시작점(L1~L5)을 바꾸며, 두 천체와 함께 도는 틀에서 가벼운 물체가 머무는지 벗어나는지 봅니다. 유효 퍼텐셜 등고선, L4·L5 둘레의 올챙이·말굽 궤도, 라우스 조건 μ < 0.0385, 야코비 상수 보존을 확인합니다.",
    tags: ["중력", "삼체 문제", "회전 기준계", "안정성"],
    note: "해볼 것: 태양–목성에서 L4 가까이 놓으면 L4 둘레를 천천히 오가는 올챙이 궤도가 그려집니다. 목성의 트로이 소행성들이 이렇게 움직입니다. 어긋난 각을 40°쯤으로 키우면 L3를 돌아 L5 쪽까지 갔다 오는 말굽 궤도가 됩니다. L1·L2·L3에서는 아주 조금만 어긋나도 점점 빨리 멀어지는데, 로그 눈금 그래프에서 곧은 선이 되면 지수적으로 멀어진다는 뜻입니다. 질량비를 0.0385보다 키우면 L4·L5도 불안정해집니다. 초록 점선은 물체의 야코비 상수로 정해지는 영속도 곡선이고, 물체는 이 곡선을 넘어가지 못합니다. 멈춘 틀로 바꾸면 L4의 물체가 작은 천체보다 60° 앞서 같은 궤도를 도는 것이 보입니다.",
    mount(S) {
      // 단위: 두 천체 사이 거리 1, 공전 각속도 1(공전 주기 2π), 전체 질량 1. 큰 천체는 (−μ, 0), 작은 천체는 (1 − μ, 0)에서 함께 돈다
      const PRE = { se: [3.003e-6, "태양", "지구"], sj: [9.54e-4, "태양", "목성"], em: [0.01215, "지구", "달"] };
      const MU_C = (1 - Math.sqrt(23 / 27)) / 2, VIEW = 1.6; // 라우스 한계 0.0385, 보기 범위
      const st = { mu: PRE.sj[0], pre: "sj", L: 3, dphi: 20, frame: "rot", rate: 4 };
      const names = () => (PRE[st.pre] ? PRE[st.pre].slice(1) : ["큰 천체", "작은 천체"]);
      // 회전하는 틀의 유효 퍼텐셜 Ω = (x² + y²)/2 + (1 − μ)/r₁ + μ/r₂. 운동 방정식 ẍ − 2ẏ = ∂Ω/∂x, ÿ + 2ẋ = ∂Ω/∂y
      const grad = (mu, x, y) => {
        const a = (1 - mu) / Math.hypot(x + mu, y) ** 3, b = mu / Math.hypot(x - 1 + mu, y) ** 3;
        return [x - a * (x + mu) - b * (x - 1 + mu), y - a * y - b * y];
      };
      const om2 = (mu, x, y) => x * x + y * y + (2 * (1 - mu)) / Math.hypot(x + mu, y) + (2 * mu) / Math.hypot(x - 1 + mu, y);
      const f = ([x, y, u, v]) => { const [gx, gy] = grad(st.mu, x, y); return [u, v, gx + 2 * v, gy - 2 * u]; };
      /** L1~L5. 일직선 위의 셋은 ∂Ω/∂x = 0을 이분법으로 푼다 */
      function lpoints(mu) {
        const g = (x) => grad(mu, x, 0)[0], root = (a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
        return [[root(-mu + 1e-9, 1 - mu - 1e-9), 0], [root(1 - mu + 1e-9, 3), 0], [root(-3, -mu - 1e-9), 0], [0.5 - mu, Math.sqrt(3) / 2], [0.5 - mu, -Math.sqrt(3) / 2]];
      }
      // L4·L5에 작게 어긋났을 때의 느린 진동(칭동) 각진동수. 27μ(1 − μ) > 1이면 불안정해서 NaN
      const wSlow = (mu) => { const d = 1 - 27 * mu * (1 - mu); return d > 0 ? Math.sqrt((1 - Math.sqrt(d)) / 2) : NaN; };
      // 일직선 L점에서 멀어지는 빠르기 λ. c = (1 − μ)/r₁³ + μ/r₂³일 때 λ² = (c − 2 + √(9c² − 8c))/2
      const lamCol = (mu, x) => { const c = (1 - mu) / Math.abs(x + mu) ** 3 + mu / Math.abs(x - 1 + mu) ** 3; return Math.sqrt((c - 2 + Math.sqrt(9 * c * c - 8 * c)) / 2); };
      const sci = (v) => {
        const e = Math.floor(Math.log10(v));
        return e >= -2 ? v.toPrecision(3) : `${(v / 10 ** e).toFixed(2)}×10${String(e).replace(/./g, (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)])}`;
      };
      // 한 번 놓은 상태. phi: 무게중심에서 잰 각(풀어 쓴 값), trail: 그림용 표본 [x, y, t, 각(°), L점과의 거리],
      // ring: 한 공전에 64번 잰 각과 위치. 최근 한 공전은 칭동 주기 측정용 이동 평균, 최근 두 공전은 멈춘 틀 그림에 쓴다
      let L, y, t, Tw, C0, phi, aPrev, trail, ts, dts, ring, lastAvg, tm, ups, cross, status;
      const isTri = () => st.L >= 3;
      function reset() {
        L = lpoints(st.mu);
        const [lx, ly] = L[st.L];
        if (isTri()) { // L4는 작은 천체 쪽(각이 줄어드는 쪽), L5는 반대로 같은 반지름에서 각만 옮긴다
          const r = Math.hypot(lx, ly), a = Math.atan2(ly, lx) + ((st.L === 3 ? -1 : 1) * st.dphi * Math.PI) / 180;
          y = [r * Math.cos(a), r * Math.sin(a), 0, 0];
        } else y = [lx, 1e-8, 0, 0]; // 일직선 L점은 축에 수직으로 10⁻⁸만 어긋나게 놓는다. 축 방향으로 밀면 불안정 모드 성분이 작아 처음 증가율이 흐려진다
        const ws = wSlow(st.mu);
        // 그래프 시간 폭(공전 횟수): L4·L5는 칭동 3번쯤, 일직선 L점은 10⁻⁸에서 1까지 멀어지는 시간(e배 18번쯤)
        Tw = TAU * (isTri() ? (isFinite(ws) ? VZ.clamp(3.2 / ws, 10, 800) : 20) : VZ.clamp(20 / (TAU * lamCol(st.mu, lx)) + 1, 3, 1500));
        t = 0; C0 = om2(st.mu, y[0], y[1]); aPrev = phi = Math.atan2(y[1], y[0]); status = "";
        trail = []; ts = 0; dts = Math.max(TAU / 64, Tw / 30000); ring = []; lastAvg = null; tm = 0; ups = []; cross = [null, null];
        sample();
      }
      const dist = () => Math.hypot(y[0] - L[st.L][0], y[1] - L[st.L][1]);
      function sample() {
        if (t >= ts) { trail.push([y[0], y[1], t, (((phi * 180) / Math.PI) % 360 + 360) % 360, dist()]); ts += dts; }
        if (t >= tm) { // 한 공전 이동 평균이 L4(L5)의 각을 위로 지나는 시각
          ring.push([phi, y[0], y[1], t]); if (ring.length > 128) ring.shift();
          if (ring.length >= 64) {
            const avg = ring.slice(-64).reduce((s, r) => s + r[0], 0) / 64 - Math.atan2(L[st.L][1], L[st.L][0]);
            if (lastAvg != null && lastAvg < 0 && avg >= 0) ups.push(t);
            lastAvg = avg;
          }
          tm += TAU / 64;
        }
        const d = dist(); // 일직선 L점: 거리가 10⁻⁶과 10⁻⁴을 처음 넘는 시각
        if (cross[0] == null && d >= 1e-6) cross[0] = t;
        if (cross[1] == null && d >= 1e-4) cross[1] = t;
      }
      const rHit = () => 0.1 * Math.cbrt(st.mu / 3); // 작은 천체의 힐 반지름의 1/10까지 다가가면 부딪힌 것으로 본다
      function advance(T) {
        let left = T, n = 0;
        while (left > 1e-12 && !status && t < Tw && n++ < 40000) {
          const r1 = Math.hypot(y[0] + st.mu, y[1]), r2 = Math.hypot(y[0] - 1 + st.mu, y[1]);
          const h = Math.min(left, Tw - t, 0.01, 0.02 * Math.min(r1, r2) ** 1.5); // 천체에 가까우면 간격을 줄인다
          y = rk4(f, y, h); t += h; left -= h;
          const a = Math.atan2(y[1], y[0]); let da = a - aPrev;
          if (da > Math.PI) da -= TAU; else if (da < -Math.PI) da += TAU;
          phi += da; aPrev = a;
          sample();
          if (r2 < rHit() || r1 < 0.02) status = "부딪혀 멈춤"; else if (Math.hypot(y[0], y[1]) > 3) status = "멀리 벗어남";
        }
      }
      reset();
      S.legend([
        { label: "시험 물체", color: (P) => P.accent, dot: true }, { label: "영속도 곡선", color: (P) => P.ok, dash: true }, { label: "유효 퍼텐셜 등고선", color: (P) => VZ.alpha(P.dim, 0.5) },
      ]);
      const [left, right] = S.split(2);
      let grid = null; // 유효 퍼텐셜(2Ω) 격자. 질량비나 캔버스 크기가 바뀔 때만 다시 계산한다
      const cvM = S.canvas({ parent: left, aspect: 1, maxHeight: 480 }, (ctx, w, h) => {
        const P = VZ.palette(), s = Math.min(w, h - 26) / (2 * VIEW), cx = w / 2, cy = 26 + (h - 26) / 2, rot = st.frame === "rot";
        const X = (x) => cx + x * s, Y = (v) => cy - v * s;
        const turn = (p, a) => (rot ? p : [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]); // 멈춘 틀에서는 시각 a만큼 돌려 그린다
        if (rot) {
          const nx = 160, key = st.mu + "|" + w + "|" + h;
          if (!grid || grid.key !== key) {
            const E = new Float64Array(nx * nx);
            for (let j = 0; j < nx; j++) for (let i = 0; i < nx; i++) E[j * nx + i] = om2(st.mu, -VIEW + (2 * VIEW * i) / (nx - 1), VIEW - (2 * VIEW * j) / (nx - 1));
            grid = { key, E };
          }
          const gx = (i) => X(-VIEW + (2 * VIEW * i) / (nx - 1)), gy = (j) => Y(VIEW - (2 * VIEW * j) / (nx - 1)), CL = L.map(([x, v]) => om2(st.mu, x, v));
          ctx.lineWidth = 1; ctx.strokeStyle = VZ.alpha(P.dim, 0.22);
          [CL[3] + 0.3 * (CL[2] - CL[3]), CL[3] + 0.7 * (CL[2] - CL[3]), CL[0] + 0.05, CL[0] + 0.2, 3.6].forEach((lv) => VZ.contour(ctx, nx, nx, grid.E, lv, gx, gy));
          ctx.strokeStyle = VZ.alpha(P.dim, 0.5); [CL[0], CL[1], CL[2]].forEach((lv) => VZ.contour(ctx, nx, nx, grid.E, lv, gx, gy)); // L1·L2·L3를 지나는 등고선
          ctx.strokeStyle = P.ok; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); VZ.contour(ctx, nx, nx, grid.E, C0, gx, gy); ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = P.faint; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(cx, cy, (1 - st.mu) * s, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        }
        // 지나온 길 (멈춘 틀에서는 최근 두 공전만)
        ctx.strokeStyle = VZ.alpha(P.accent, 0.65); ctx.lineWidth = 1.4; ctx.beginPath();
        const pts = rot ? trail : ring.map((r) => [r[1], r[2], r[3]]);
        pts.forEach((p, i) => { const q = turn(p, p[2]); i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])); });
        ctx.stroke();
        // L점과 두 천체
        const [n1, n2] = names();
        ctx.font = VZ.font(11.5, false, 700);
        L.forEach((p, i) => {
          const q = turn(p, t), px = X(q[0]), py = Y(q[1]);
          ctx.strokeStyle = P.text; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px - 4, py - 4); ctx.lineTo(px + 4, py + 4); ctx.moveTo(px - 4, py + 4); ctx.lineTo(px + 4, py - 4); ctx.stroke();
          ctx.fillStyle = i === st.L ? P.accent : P.text; ctx.textAlign = i === 0 ? "right" : i === 1 ? "left" : "center"; ctx.textBaseline = i === 3 ? "bottom" : "top";
          ctx.fillText("L" + (i + 1), px + (i === 0 ? -3 : i === 1 ? 3 : 0), py + (i === 3 ? -6 : 6));
        });
        [[[-st.mu, 0], 8, P.warn, n1], [[1 - st.mu, 0], 5, P.accent2, n2]].forEach(([p, r, col, nm], i) => {
          const q = turn(p, t);
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), r, 0, 7); ctx.fill();
          ctx.fillStyle = P.dim; ctx.font = VZ.font(11.5, false); ctx.textAlign = "center"; ctx.textBaseline = i ? "bottom" : "top";
          ctx.fillText(nm, X(q[0]), Y(q[1]) + (i ? -9 : 11));
        });
        const q = turn(y, t);
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), 4.5, 0, 7); ctx.fill();
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(`${(t / TAU).toFixed(1)}번째 공전 · ${rot ? "함께 도는 틀" : "멈춘 틀"}${status ? " · " + status : ""}`, 10, 6);
      });
      const cvR = S.canvas({ parent: right, aspect: 1, maxHeight: 480 }, (ctx, w, h) => {
        const P = VZ.palette(), top = { x: 0, y: 0, w, h: h * 0.52 }, bot = { x: 0, y: h * 0.52, w, h: h * 0.48 }, T = Tw / TAU;
        if (isTri()) {
          // 각이 0°/360°를 넘어가면 선을 끊는다
          const data = trail.map((p, i) => [p[2] / TAU, i && Math.abs(p[3] - trail[i - 1][3]) > 180 ? NaN : p[3]]);
          VZ.chart(ctx, top, {
            x: [0, T], y: [0, 360], yTicks: [0, 60, 180, 300, 360], yFmt: (v) => ({ 60: "L4", 180: "L3", 300: "L5" })[v] || String(v),
            xLabel: "시간 (공전 횟수)", title: "무게중심에서 잰 각 (작은 천체 = 0°)",
            series: [{ data, color: P.accent, width: 1.6 }], hlines: [60, 180, 300].map((v) => ({ y: v, color: P.faint })),
          });
        } else {
          const lam = lamCol(st.mu, L[st.L][0]);
          VZ.chart(ctx, top, {
            x: [0, T], y: [1e-9, 10], logY: true, xLabel: "시간 (공전 횟수)", title: "L점에서 벗어난 거리 (로그 눈금)",
            series: [
              { data: VZ.linspace(0, Tw, 100).map((u) => [u / TAU, 1e-8 * Math.exp(lam * u)]), color: P.faint, width: 1.3, dash: [5, 4] },
              { data: trail.map((p) => [p[2] / TAU, Math.max(p[4], 1e-12)]), color: P.accent, width: 1.8 },
            ],
            texts: [{ x: T * 0.03, y: 3e-9, text: "점선: 이론 기울기 e^(λt)", sans: true }],
          });
        }
        // 질량비에 따른 L4·L5 칭동 주기. 라우스 한계를 넘으면 불안정
        const ms = VZ.linspace(-6, Math.log10(MU_C) - 1e-4, 160).map((e) => 10 ** e);
        VZ.chart(ctx, bot, {
          x: [1e-6, 0.1], y: [1, 1000], logX: true, logY: true, xLabel: "질량비 μ (로그 눈금)", title: "L4·L5 칭동 주기 (공전 횟수)",
          bands: [{ x0: MU_C, x1: 0.1, color: VZ.alpha(P.bad, 0.1) }],
          series: [{ data: ms.map((m) => [m, 1 / wSlow(m)]), color: P.accent2, width: 2.2 }],
          vlines: [{ x: MU_C, color: P.bad, label: "0.0385", align: "right" }],
          points: Object.values(PRE).map(([m, a, b]) => ({ x: m, y: 1 / wSlow(m), color: P.dim, r: 3.5, label: `${a}–${b}` }))
            .concat(st.mu < MU_C ? [{ x: st.mu, y: 1 / wSlow(st.mu), color: P.accent, r: 5.5 }] : []),
          texts: [{ x: 0.06, y: 3, text: "불안정", align: "center", sans: true, color: P.bad }],
        });
      });
      const set = S.stats([{ k: "mu", label: "질량비 μ = m₂/(m₁ + m₂)" }, { k: "Lp", label: "시작점" }, { k: "stab", label: "L4·L5 안정성" }, { k: "x", label: "" }, { k: "C", label: "야코비 상수 C" }]);
      const xLab = S.el.querySelector(".sim-readout").children[3].querySelector(".k"); // 시작점에 따라 이름이 바뀐다
      function readouts() {
        const [n1, n2] = names(), [lx, ly] = L[st.L], ws = wSlow(st.mu);
        set("mu", sci(st.mu) + `<small>${n1}–${n2}</small>`);
        set("Lp", `L${st.L + 1}<small>(${lx.toFixed(4)}, ${ly.toFixed(4)})</small>`);
        set("stab", isFinite(ws) ? "안정<small>μ < 0.0385 (라우스 조건)</small>" : '<span style="color:var(--bad)">불안정</span><small>μ > 0.0385</small>');
        if (isTri()) {
          xLab.textContent = "칭동 주기 (측정)";
          // 측정한 모든 주기의 평균. μ가 크면 빠른 진동이 한 공전 이동 평균으로 다 걸러지지 않아 주기 하나하나는 조금씩 흔들린다
          const n = ups.length, per = n >= 2 ? (ups[n - 1] - ups[0]) / (n - 1) / TAU : null;
          set("x", !isFinite(ws) ? "—<small>불안정해서 L점을 떠남</small>" : (per ? per.toFixed(2) + "<small>공전" : "—<small>") + ` · 작은 진폭 이론 ${(1 / ws).toFixed(2)}</small>`);
        } else {
          xLab.textContent = "거리가 e배 되는 시간 (측정)";
          const tau = cross[1] != null ? (cross[1] - cross[0]) / Math.log(100) / TAU : null; // 10⁻⁶ → 10⁻⁴ 구간의 기울기
          set("x", (tau ? tau.toPrecision(3) + "<small>공전" : "—<small>") + ` · 이론 ${(1 / (lamCol(st.mu, lx) * TAU)).toPrecision(3)}</small>`);
        }
        const C = om2(st.mu, y[0], y[1]) - y[2] ** 2 - y[3] ** 2;
        set("C", C.toFixed(6) + `<small>처음과 차이 ${Math.abs(C - C0).toExponential(1)}</small>`);
      }
      const show = (g, on) => (g.el.closest(".ctrl").style.display = on ? "" : "none");
      // 눈금이 거칠면 예시 천체의 μ가 둥글려져 판독값과 어긋나므로 잘게 둔다
      const muR = S.range({ label: "질량비 μ (로그 눈금)", min: -6, max: -1, step: 0.0001, value: Math.log10(st.mu), fmt: (x) => sci(10 ** x), onInput: (x) => { st.mu = 10 ** x; st.pre = ""; pre.set("", false); reset(); } });
      // 예시 천체. 슬라이더를 조용히 옮겨야 슬라이더 쪽에서 이 선택을 지우지 않는다
      const pre = S.seg({ label: "두 천체", options: [["se", "태양–지구"], ["sj", "태양–목성"], ["em", "지구–달"]], value: st.pre, onChange: (v) => { st.pre = v; st.mu = PRE[v][0]; muR.set(Math.log10(st.mu), false); reset(); } });
      S.seg({ label: "시작점", options: [0, 1, 2, 3, 4].map((i) => [String(i), "L" + (i + 1)]), value: String(st.L), onChange: (v) => { st.L = Number(v); show(dR, isTri()); reset(); } });
      const dR = S.range({ label: "L4·L5에서 어긋난 각 Δφ (작은 천체 쪽)", min: 0, max: 55, step: 1, value: st.dphi, fmt: (x) => x + "°", onInput: (x) => { st.dphi = x; reset(); } });
      S.seg({ label: "보는 틀", options: [["rot", "함께 도는 틀"], ["inert", "멈춘 틀"]], value: st.frame, onChange: (v) => (st.frame = v) });
      S.seg({ label: "재생 속도 (1초에 공전)", options: [["1", "1번"], ["4", "4번"], ["16", "16번"], ["64", "64번"]], value: String(st.rate), onChange: (v) => (st.rate = Number(v)) });
      S.button("다시 놓기", () => reset(), { primary: true });
      S.loop((dt) => {
        advance(dt * st.rate * TAU);
        cvM.redraw(); cvR.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     14. 회전 기준계와 코리올리 힘 (회전 원판, 푸코 진자)
     ====================================================================== */
  Lab.register({
    id: "coriolis", field: "phys", thumb: "coriolis",
    title: "회전 기준계와 코리올리 힘 — 곧게 던진 공이 휘어 보이는 까닭",
    desc: "회전 원판 위에서 던진 공을 멈춘 틀과 함께 도는 틀에서 나란히 보며 코리올리 힘과 원심력이 만드는 휘어짐을 확인합니다. 푸코 진자 모드에서는 위도에 따라 진동면이 한 바퀴 도는 시간 항성일 / sin(위도)를 봅니다.",
    tags: ["회전 기준계", "코리올리 힘", "원심력", "푸코 진자"],
    note: "해볼 것: 회전 원판에서 공은 멈춘 틀에서 보면 곧게 날아가는데, 함께 도는 틀에서 보면 휘어서 표적을 빗나갑니다. 원판이 시계 반대 방향으로 돌면 공은 진행 방향의 오른쪽으로 휘고, 가운데에서 던졌을 때 빗나간 거리는 ΩR²/v입니다. 함께 도는 틀의 궤적은 코리올리 힘 −2Ω×v와 원심력 Ω²r을 넣어 따로 적분한 것인데, 멈춘 틀의 직선을 돌려 본 것과 정확히 겹칩니다. 푸코 진자에서는 북반구에서 진동면이 시계 방향으로 돌고, 한 바퀴에 항성일(23.93시간) / sin(위도)가 걸립니다. 서울에서는 약 39시간, 북극에서는 하루, 적도에서는 돌지 않습니다.",
    mount(S) {
      const R = 3, LP = 67, A = 3, g = 9.81; // 원판 반지름, 푸코 진자 길이(파리 팡테옹), 진폭 (m)
      const WE = TAU / 86164.1, W0 = Math.sqrt(g / LP), DAY = 86164.1 / 3600; // 지구 자전 각속도(항성일 기준), 진자 각진동수, 항성일 (시간)
      const st = { mode: "disk", Om: 0.8, v: 3, from: "c", rate: 0.5, lat: 37.57, k: 1000 };
      /* ---- 회전 원판: 원판에 붙은 틀에서 a = −2Ω×v + Ω²r를 적분하고, 멈춘 틀의 곧은 길을 돌려 본 것과 비교한다 ---- */
      const fDisk = ([x, y, vx, vy]) => { const O = st.Om; return [vx, vy, 2 * O * vy + O * O * x, -2 * O * vx + O * O * y]; };
      const rot = (p, a) => [Math.cos(a) * p[0] - Math.sin(a) * p[1], Math.sin(a) * p[0] + Math.cos(a) * p[1]];
      // d: 원판 틀의 상태 [x, y, vx, vy], p0·v0: 멈춘 틀의 처음 위치·속도, ang: 원판 틀에서 잰 공의 각(풀어 쓴 값)
      let d, p0, v0, t, trail, done, dev, minR, ang;
      function resetDisk() {
        d = st.from === "c" ? [0, 0, st.v, 0] : [R, 0, -st.v, 0];
        p0 = [d[0], d[1]]; v0 = [d[2] - st.Om * d[1], d[3] + st.Om * d[0]]; // 멈춘 틀의 속도 = 원판 위 속도 + Ω×r
        t = 0; trail = [[d[0], d[1], 0]]; done = false; dev = 0; minR = Math.hypot(d[0], d[1]); ang = 0;
      }
      function stepDisk(h) {
        const r0 = Math.hypot(d[0], d[1]), a0 = Math.atan2(d[1], d[0]), ang0 = ang;
        d = rk4(fDisk, d, h); t += h;
        const a1 = Math.atan2(d[1], d[0]);
        if (r0 < 1e-12) ang = a1; // 가운데에서 출발하면 첫 걸음의 방향에서 잰다
        else { let da = a1 - a0; if (da > Math.PI) da -= TAU; else if (da < -Math.PI) da += TAU; ang += da; }
        const q = rot([p0[0] + v0[0] * t, p0[1] + v0[1] * t], -st.Om * t); // 멈춘 틀의 직선을 원판 틀로 돌린 것
        dev = Math.max(dev, Math.hypot(q[0] - d[0], q[1] - d[1]));
        const r = Math.hypot(d[0], d[1]); minR = Math.min(minR, r);
        if (r >= R && t > 0.05) { // 원판을 떠남. 가장자리를 지나는 순간은 보간해서 구한다
          const fr = (R - r0) / (r - r0);
          ang = ang0 + fr * (ang - ang0); t -= (1 - fr) * h; done = true;
        }
        trail.push([d[0], d[1], t]);
      }
      /* ---- 푸코 진자: 지구에 붙은 틀에서 수평 운동만 본다. 연직 성분 Ω_z = Ω sin(위도)만 진동면을 돌린다 ---- */
      const Oz = () => st.k * WE * Math.sin((st.lat * Math.PI) / 180); // 자전을 k배 빠르게 한 값
      const fFou = ([x, y, vx, vy]) => { const o = Oz(); return [vx, vy, -W0 * W0 * x + 2 * o * vy, -W0 * W0 * y - 2 * o * vx]; };
      // q: 상태, ft: 진자 시간, turns: 가장 멀리 간 점의 [시각, 진동면 각](풀어 쓴 값), fEnd: 진동면이 한 바퀴 돌 때까지(적도 근처는 자전으로 72시간까지)
      let q, ft, turns, ftrail, fEnd, nStep;
      const TF = () => { const s = Math.abs(Math.sin((st.lat * Math.PI) / 180)); return s > 1e-6 ? DAY / s : Infinity; }; // 한 바퀴 도는 시간 (시간, 이론)
      function resetFou() { q = [0, A, 0, 0]; ft = 0; turns = [[0, Math.PI / 2]]; ftrail = [[0, A]]; nStep = 0; fEnd = (Math.min(TF(), 72) * 3600) / st.k; }
      function stepFou(h) {
        const a = q[0] * q[2] + q[1] * q[3];
        q = rk4(fFou, q, h); ft += h;
        if (a > 0 && q[0] * q[2] + q[1] * q[3] <= 0) { // r·v가 +에서 −로: 가장 멀리 간 점. 진동면 각은 π 주기라 앞 값에 가까운 쪽으로 푼다
          let b = Math.atan2(q[1], q[0]); const p = turns[turns.length - 1][1];
          while (b - p > Math.PI / 2) b -= Math.PI;
          while (b - p < -Math.PI / 2) b += Math.PI;
          turns.push([ft, b]);
        }
        if (++nStep % 5 === 0) ftrail.push([q[0], q[1]]);
      }
      /** 가장 멀리 간 점들의 진동면 각을 시간에 대해 직선으로 맞춘 기울기 (rad/s, 진자 시간) */
      function slope() {
        const n = turns.length; if (n < 3) return null;
        let st0 = 0, sa = 0, stt = 0, sta = 0;
        turns.forEach(([u, b]) => { st0 += u; sa += b; stt += u * u; sta += u * b; });
        return (n * sta - st0 * sa) / (n * stt - st0 * st0);
      }
      function reset() { resetDisk(); resetFou(); }
      reset();
      const legendEl = S.legend([
        { label: "공", color: (P) => P.accent, dot: true }, { label: "표적", color: (P) => P.bad, dot: true },
        { label: "코리올리 힘", color: (P) => P.warn }, { label: "원심력", color: (P) => P.accent2 },
      ]);
      const [left, right] = S.split(2);
      /** 회전 원판. inRot이면 원판에 붙은 틀(원판이 멈춰 보임), 아니면 멈춘 틀(원판이 돎) */
      function drawDisk(ctx, w, h, inRot) {
        const P = VZ.palette(), s = (Math.min(w, h - 34) - 30) / (2 * R), cx = w / 2, cy = 34 + (h - 34) / 2;
        const X = (x) => cx + x * s, Y = (v) => cy - v * s, a = inRot ? 0 : st.Om * t, see = (p, u) => (inRot ? p : rot(p, st.Om * u));
        ctx.fillStyle = VZ.alpha(P.dim, 0.08); ctx.strokeStyle = P.dim; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, R * s, 0, 7); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = VZ.alpha(P.dim, 0.3); ctx.lineWidth = 1; ctx.beginPath();
        for (let i = 0; i < 6; i++) { const e = rot([R, 0], a + (i * Math.PI) / 3); ctx.moveTo(cx, cy); ctx.lineTo(X(e[0]), Y(e[1])); }
        ctx.stroke();
        if (!inRot && st.Om) { // 원판이 도는 방향
          const r = R * s + 10, a0 = -Math.PI / 2 - 0.5, a1 = -Math.PI / 2 + 0.5, cw = st.Om < 0;
          ctx.strokeStyle = P.dim; ctx.fillStyle = P.dim; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
          const e = cw ? a1 : a0, hx = cx + r * Math.cos(e), hy = cy + r * Math.sin(e), tx = cw ? -Math.sin(e) : Math.sin(e), ty = cw ? Math.cos(e) : -Math.cos(e);
          VZ.arrow(ctx, hx - tx * 6, hy - ty * 6, hx, hy, 7);
        }
        // 겨눈 방향, 던진 사람, 표적
        const c = st.from === "c", start = c ? [0, 0] : [R, 0], aim = c ? [R, 0] : [0, 0];
        const ps = see(start, t), pa = see(aim, t);
        ctx.strokeStyle = P.faint; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(ps[0]), Y(ps[1])); ctx.lineTo(X(pa[0]), Y(pa[1])); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = P.text; ctx.beginPath(); ctx.arc(X(ps[0]), Y(ps[1]), 5, 0, 7); ctx.fill();
        ctx.strokeStyle = P.bad; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(X(pa[0]), Y(pa[1]), 7, 0, 7); ctx.stroke();
        ctx.fillStyle = P.bad; ctx.beginPath(); ctx.arc(X(pa[0]), Y(pa[1]), 2.5, 0, 7); ctx.fill();
        // 공의 길과 공
        ctx.strokeStyle = P.accent; ctx.lineWidth = 2; ctx.beginPath();
        trail.forEach((p, i) => { const e = see(p, p[2]); i ? ctx.lineTo(X(e[0]), Y(e[1])) : ctx.moveTo(X(e[0]), Y(e[1])); });
        ctx.stroke();
        const b = see(d, t), bx = X(b[0]), by = Y(b[1]);
        if (inRot && !done && st.Om) { // 원판 틀에서 공에 작용하는 겉보기 힘 (질량당)
          const ks = 55 / (2 * Math.abs(st.Om) * st.v + st.Om * st.Om * R), fc = [2 * st.Om * d[3], -2 * st.Om * d[2]], ff = [st.Om * st.Om * d[0], st.Om * st.Om * d[1]];
          ctx.lineWidth = 2.2; ctx.font = VZ.font(11.5, false, 700); ctx.textBaseline = "middle";
          [[fc, P.warn, "코리올리"], [ff, P.accent2, "원심력"]].forEach(([F, col, nm]) => {
            const ex = bx + F[0] * ks, ey = by - F[1] * ks;
            if (Math.hypot(ex - bx, ey - by) < 4) return;
            ctx.strokeStyle = col; ctx.fillStyle = col; VZ.arrow(ctx, bx, by, ex, ey, 7);
            ctx.textAlign = ex >= bx ? "left" : "right"; ctx.fillText(nm, ex + (ex >= bx ? 5 : -5), ey);
          });
        }
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(bx, by, 6, 0, 7); ctx.fill();
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(inRot ? "함께 도는 틀 (원판 위에서 본 것)" : "멈춘 틀 (바깥에서 본 것)", 10, 6);
      }
      // 푸코 진자를 위에서 본 것. 위가 북쪽
      function drawFou(ctx, w, h) {
        const P = VZ.palette(), s = (Math.min(w, h - 34) - 64) / (2 * A), cx = w / 2, cy = 34 + (h - 34) / 2, X = (x) => cx + x * s, Y = (v) => cy - v * s;
        ctx.fillStyle = VZ.alpha(P.dim, 0.06); ctx.strokeStyle = P.grid; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, A * s, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false, 700); ctx.textAlign = "center"; ctx.textBaseline = "middle";
        [["북", 0, 1], ["남", 0, -1], ["동", 1, 0], ["서", -1, 0]].forEach(([nm, ux, uy]) => ctx.fillText(nm, X(ux * (A + 0.35)), Y(uy * (A + 0.35))));
        ctx.strokeStyle = P.faint; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(cx, Y(A)); ctx.lineTo(cx, Y(-A)); ctx.stroke(); // 처음 진동면 (남북)
        const b = turns[turns.length - 1][1];
        ctx.strokeStyle = P.text; ctx.beginPath(); ctx.moveTo(X(A * Math.cos(b)), Y(A * Math.sin(b))); ctx.lineTo(X(-A * Math.cos(b)), Y(-A * Math.sin(b))); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = VZ.alpha(P.accent, 0.45); ctx.lineWidth = 1; ctx.beginPath();
        ftrail.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])))); ctx.stroke();
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), 6, 0, 7); ctx.fill();
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText("푸코 진자를 위에서 본 것 (점선: 처음과 지금의 진동면)", 10, 6);
      }
      const cvL = S.canvas({ parent: left, aspect: 1, maxHeight: 440 }, (ctx, w, h) => (st.mode === "disk" ? drawDisk(ctx, w, h, false) : drawFou(ctx, w, h)));
      const cvR = S.canvas({ parent: right, aspect: 1, maxHeight: 440 }, (ctx, w, h) => {
        if (st.mode === "disk") return drawDisk(ctx, w, h, true);
        const P = VZ.palette(), T = Math.min(TF(), 72);
        // 진동면이 돈 각 (자전으로 따진 시간에 대해). 점: 가장 멀리 간 점에서 잰 값
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.52 }, {
          x: [0, T], y: [0, 380], yTicks: [0, 90, 180, 270, 360], xLabel: "자전으로 따진 시간 (시간)", title: "진동면이 돈 각 (°)",
          series: [
            { data: [[0, 0], [T, (360 * T) / TF()]], color: P.faint, width: 1.4, dash: [5, 4] },
            { type: "scatter", data: turns.map(([u, b]) => [(u * st.k) / 3600, (Math.abs(b - Math.PI / 2) * 180) / Math.PI]), color: P.accent, r: 2 },
          ],
          texts: [{ x: T * 0.03, y: 340, text: "점선: 이론 360° × t / (항성일 / sin φ)", sans: true }],
        });
        const ls = VZ.linspace(5, 90, 171), cities = [[37.57, "서울"], [48.85, "파리"], [90, "북극"]];
        VZ.chart(ctx, { x: 0, y: h * 0.52, w, h: h * 0.48 }, {
          x: [0, 90], y: [0, 200], xLabel: "위도 |φ| (°)", title: "한 바퀴 도는 시간 (시간)",
          series: [{ data: ls.map((l) => [l, DAY / Math.sin((l * Math.PI) / 180)]), color: P.accent2, width: 2.2 }],
          hlines: [{ y: DAY, color: P.faint, label: "항성일 23.93" }],
          points: cities.map(([l, nm]) => ({ x: l, y: DAY / Math.sin((l * Math.PI) / 180), color: P.dim, r: 3.5, label: nm }))
            .concat(Math.abs(st.lat) >= 5 ? [{ x: Math.abs(st.lat), y: Math.min(TF(), 200), color: P.accent, r: 5.5 }] : []),
        });
      });
      const set = S.stats([1, 2, 3, 4, 5].map((i) => ({ k: "s" + i, label: "" })));
      const labs = [...S.el.querySelector(".sim-readout").querySelectorAll(".k")];
      const LABEL = { disk: ["원판 각속도 Ω", "날아간 시간", "빗나간 거리 (측정)", "던질 때 코리올리 가속도 2Ωv", "두 틀에서 구한 궤적의 차이"], fou: ["위도", "진동면이 한 바퀴 도는 시간 (측정)", "도는 방향 (위에서 볼 때)", "진자 주기 2π√(L/g)", "지구 자전을 빠르게"] };
      function readouts() {
        labs.forEach((el, i) => (el.textContent = LABEL[st.mode][i]));
        if (st.mode === "disk") {
          const O = Math.abs(st.Om), c = st.from === "c";
          set("s1", st.Om.toFixed(2) + `<small>rad/s · ${((O * 60) / TAU).toFixed(1)} rpm · ${st.Om > 0 ? "시계 반대 방향" : st.Om < 0 ? "시계 방향" : "멈춤"}</small>`);
          set("s2", t.toFixed(2) + `<small>s${done ? " · 원판을 떠남" : ""}</small>`);
          const th = c ? (O * R * R) / st.v : (O * R * R) / Math.hypot(st.v, st.Om * R), m = c ? R * Math.abs(ang) : minR;
          set("s3", (done ? m.toFixed(3) : "—") + `<small>m · ${c ? "가장자리에서 표적까지 호" : "가운데에서 가장 가까울 때"} · 이론 ${c ? "ΩR²/v" : "ΩR²/√(v² + Ω²R²)"} = ${th.toFixed(3)}</small>`);
          set("s4", (2 * O * st.v).toFixed(2) + "<small>m/s²</small>");
          set("s5", dev.toExponential(1) + "<small>m · 코리올리·원심력 적분과 멈춘 틀의 직선</small>");
        } else {
          const sn = Math.sin((st.lat * Math.PI) / 180), sl = slope();
          set("s1", `${st.lat > 0 ? "북위 " : st.lat < 0 ? "남위 " : ""}${Math.abs(st.lat).toFixed(2)}°<small>sin φ = ${sn.toFixed(3)}</small>`);
          const Tm = sl ? TAU / (Math.abs(sl) / st.k) / 3600 : null;
          set("s2", Math.abs(sn) < 1e-6 ? "돌지 않음<small>적도</small>" : (Tm ? Tm.toFixed(2) + "<small>시간" : "—<small>") + ` · 이론 항성일/sin φ = ${TF().toFixed(2)}</small>`);
          set("s3", Math.abs(sn) < 1e-6 ? "—" : sn > 0 ? "시계 방향<small>북반구</small>" : "시계 반대 방향<small>남반구</small>");
          set("s4", (TAU / W0).toFixed(1) + `<small>s · 길이 ${LP} m (파리 팡테옹)</small>`);
          set("s5", st.k + `배<small>자전으로 따지면 ${((ft * st.k) / 3600).toFixed(1)}시간 지남</small>`);
        }
      }
      // 모드마다 보이는 조절 도구가 다르다. 만든 직후의 마지막 칸을 모드별로 모아 둔다
      const box = { disk: [], fou: [] }, keep = (m) => box[m].push(S.controls.lastElementChild);
      function apply() {
        Object.keys(box).forEach((m) => box[m].forEach((el) => (el.style.display = m === st.mode ? "" : "none")));
        legendEl.style.display = st.mode === "disk" ? "" : "none";
      }
      S.seg({ label: "실험", options: [["disk", "회전 원판"], ["fou", "푸코 진자"]], value: st.mode, onChange: (v) => { st.mode = v; apply(); reset(); } });
      S.range({ label: "원판 각속도 Ω (+: 시계 반대)", min: -2, max: 2, step: 0.05, value: st.Om, fmt: (x) => x.toFixed(2) + " rad/s", onInput: (x) => { st.Om = x; reset(); } }); keep("disk");
      S.range({ label: "던지는 빠르기 v (원판 위에서)", min: 1, max: 10, step: 0.1, value: st.v, fmt: (x) => x.toFixed(1) + " m/s", onInput: (x) => { st.v = x; reset(); } }); keep("disk");
      S.seg({ label: "던지는 곳", options: [["c", "가운데 → 가장자리"], ["e", "가장자리 → 가운데"]], value: st.from, onChange: (v) => { st.from = v; reset(); } }); keep("disk");
      S.seg({ label: "재생 속도", options: [["0.25", "¼배"], ["0.5", "½배"], ["1", "실제"]], value: String(st.rate), onChange: (v) => (st.rate = Number(v)) }); keep("disk");
      const latR = S.range({ label: "위도 φ (+는 북위)", min: -90, max: 90, step: 0.01, value: st.lat, fmt: (x) => (x > 0 ? "북위 " : x < 0 ? "남위 " : "") + Math.abs(x).toFixed(1) + "°", onInput: (x) => { st.lat = x; city.set("", false); reset(); } }); keep("fou");
      // 장소 예시. 슬라이더를 조용히 옮겨야 슬라이더 쪽에서 이 선택을 지우지 않는다
      const city = S.seg({ label: "장소", options: [["37.57", "서울"], ["48.85", "파리"], ["90", "북극"], ["0", "적도"], ["-33.87", "시드니"]], value: "37.57", onChange: (v) => { st.lat = Number(v); latR.set(st.lat, false); reset(); } }); keep("fou");
      S.seg({ label: "지구 자전을 빠르게", options: [["300", "300배"], ["1000", "1000배"], ["3000", "3000배"]], value: String(st.k), onChange: (v) => { st.k = Number(v); reset(); } }); keep("fou");
      S.button("다시 시작", () => reset(), { primary: true });
      apply();
      S.loop((dt) => {
        if (st.mode === "disk") {
          if (!done) { const T = dt * st.rate, n = Math.ceil(T / 0.001); for (let i = 0; i < n && !done; i++) stepDisk(T / n); } // 1 ms보다 잘게 적분한다
        } else if (ft < fEnd) {
          const T = Math.min(dt * 16, fEnd - ft), n = Math.ceil(T / 0.01); // 진자 한 번 왕복(16 s)을 1초쯤에 보여 준다
          for (let i = 0; i < n; i++) stepFou(T / n);
        }
        cvL.redraw(); cvR.redraw(); readouts();
      });
    },
  });

  /* ======================================================================
     15. 파동의 중첩
     ====================================================================== */
  Lab.register({
    id: "waves", field: "phys", thumb: "wave",
    title: "파동의 중첩 — 정상파, 맥놀이, 간섭",
    desc: "두 사인파를 더해 정상파(마디와 배), 맥놀이, 보강·상쇄 간섭을 만들어 봅니다.",
    tags: ["파동", "중첩", "정상파", "맥놀이"],
    note: "해볼 것: <b>정상파</b>는 같은 파동이 반대로 진행할 때 생기며 마디(●)는 움직이지 않습니다. <b>맥놀이</b>는 진동수가 조금 다른 두 파가 같은 방향으로 갈 때 생기는 느린 포락선입니다. 위상차를 π로 두면 같은 파가 완전히 상쇄됩니다.",
    mount(S) {
      const st = { A1: 1, A2: 1, r: 1, dir: -1, ph: 0, speed: 1, preset: "standing" };
      let t = 0;
      const k1 = TAU, w1 = TAU;
      const y1 = (x) => st.A1 * Math.sin(k1 * x - w1 * t);
      const y2 = (x) => st.A2 * Math.sin(k1 * st.r * x - st.dir * w1 * st.r * t + st.ph);
      const xs = VZ.linspace(0, 4, 500);
      const cv = S.canvas({ aspect: 0.5, maxHeight: 380 }, (ctx, w, h) => {
        const P = VZ.palette(), lim = (st.A1 + st.A2) * 1.15;
        const C = VZ.chart(ctx, null, {
          x: [0, 4], y: [-lim, lim], xLabel: "위치 x (파장 λ₁ 단위)",
          series: [{ data: xs.map((x) => [x, y1(x)]), color: VZ.alpha(P.accent, 0.4), width: 1.4 }, { data: xs.map((x) => [x, y2(x)]), color: VZ.alpha(P.accent2, 0.4), width: 1.4 }, { data: xs.map((x) => [x, y1(x) + y2(x)]), color: P.text, width: 2.8 }],
        });
        if (st.dir === -1 && st.r === 1 && Math.abs(st.A1 - st.A2) < 1e-9) {
          ctx.fillStyle = P.bad;
          // y₁+y₂ = 2A·sin(kx + φ/2)·cos(ωt + φ/2) → 마디는 x = n/2 − φ/4π (λ 단위)
          for (let n = 0; n <= 8; n++) { const x = (((n * 0.5 - st.ph / (2 * TAU)) % 4) + 4) % 4; ctx.beginPath(); ctx.arc(C.X(x), C.Y(0), 4.5, 0, 7); ctx.fill(); }
        }
      });
      S.legend([{ label: "파동 1", color: (P) => P.accent }, { label: "파동 2", color: (P) => P.accent2 }, { label: "합 y₁ + y₂", color: (P) => P.text }]);
      const set = S.stats([{ k: "max", label: "합성 최대 변위" }, { k: "beat", label: "맥놀이 진동수" }, { k: "node", label: "마디 간격" }]);
      function upd() {
        set("beat", st.dir === 1 && st.r !== 1 ? (Math.abs(1 - st.r)).toFixed(2) + "<small>f₁</small>" : "—");
        set("node", st.dir === -1 && st.r === 1 ? "λ/2" : "—");
      }
      const PRE = { standing: { r: 1, dir: -1, ph: 0, A2: 1 }, beats: { r: 1.1, dir: 1, ph: 0, A2: 1 }, construct: { r: 1, dir: 1, ph: 0, A2: 1 }, destruct: { r: 1, dir: 1, ph: Math.PI, A2: 1 } };
      let ctrls = {};
      S.seg({ label: "예시", options: [["standing", "정상파"], ["beats", "맥놀이"], ["construct", "보강 간섭"], ["destruct", "상쇄 간섭"]], value: st.preset, onChange: (v) => { Object.assign(st, PRE[v]); ctrls.r.set(st.r, false); ctrls.ph.set(st.ph, false); ctrls.A2.set(st.A2, false); ctrls.dir.set(String(st.dir), false); upd(); } });
      ctrls.A2 = S.range({ label: "파동 2 진폭", min: 0, max: 1.5, step: 0.05, value: st.A2, fmt: (v) => v.toFixed(2), onInput: (v) => { st.A2 = v; upd(); } });
      ctrls.r = S.range({ label: "파동 2 진동수 / 파동 1", min: 0.5, max: 2, step: 0.01, value: st.r, fmt: (v) => v.toFixed(2), onInput: (v) => { st.r = v; upd(); } });
      ctrls.ph = S.range({ label: "위상차", min: 0, max: TAU, step: 0.01, value: st.ph, fmt: (v) => (v / Math.PI).toFixed(2) + "π", onInput: (v) => { st.ph = v; upd(); } });
      ctrls.dir = S.seg({ label: "파동 2 진행 방향", options: [["1", "같은 방향 →"], ["-1", "반대 방향 ←"]], value: "-1", onChange: (v) => { st.dir = +v; upd(); } });
      S.range({ label: "재생 속도", min: 0, max: 2, step: 0.05, value: 1, fmt: (v) => v.toFixed(2) + "×", onInput: (v) => (st.speed = v) });
      S.loop((dt) => {
        t += dt * 0.35 * st.speed;
        cv.redraw();
        set("max", Math.max(...xs.map((x) => Math.abs(y1(x) + y2(x)))).toFixed(2));
      });
      upd();
    },
  });

  /* ======================================================================
     16. 이중 슬릿 간섭
     ====================================================================== */
  Lab.register({
    id: "double-slit", field: "phys", thumb: "heat", layout: "stack",
    title: "이중 슬릿 간섭 — 빛의 파동성",
    desc: "파장, 슬릿 간격, 슬릿 폭을 바꾸며 두 파원의 간섭 무늬와 스크린의 세기 분포를 봅니다.",
    tags: ["광학", "간섭", "회절", "파동"],
    note: "왼쪽 그림은 두 점파원에서 퍼지는 파면을 축척 없이 그린 것이고, 오른쪽 스크린과 아래 그래프는 실제 물리 값으로 계산한 I(y) = cos²(πdy/λL) · sinc²(πay/λL)입니다. 점선은 슬릿 하나의 회절 포락선입니다. 슬릿 간격 d가 클수록 무늬 간격이 좁아집니다.",
    mount(S) {
      const st = { lam: 532, d: 60, a: 12, L: 1.5 };
      let t = 0;
      const I = (y) => { const u = (Math.PI * st.d * 1e-6 * y) / (st.lam * 1e-9 * st.L), v = (Math.PI * st.a * 1e-6 * y) / (st.lam * 1e-9 * st.L); const sinc = Math.abs(v) < 1e-9 ? 1 : Math.sin(v) / v; return Math.cos(u) ** 2 * sinc ** 2; };
      const env = (y) => { const v = (Math.PI * st.a * 1e-6 * y) / (st.lam * 1e-9 * st.L); return Math.abs(v) < 1e-9 ? 1 : (Math.sin(v) / v) ** 2; };
      const Ymax = () => Math.min(0.2, 2.2 * (st.lam * 1e-9 * st.L) / (st.a * 1e-6));
      const cv = S.canvas({ aspect: 0.42, minHeight: 240, maxHeight: 380 }, (ctx, w, h) => {
        const P = VZ.palette(), col = wl2rgb(st.lam), bg = VZ.parse(P.bg);
        const fw = Math.floor(w * 0.72), nx = 150, ny = Math.round((150 * h) / fw);
        const lamPx = VZ.map(st.lam, 380, 750, 0.06, 0.12), dPx = VZ.map(st.d, 10, 200, 0.06, 0.4);
        const sy1 = 0.5 - dPx / 2, sy2 = 0.5 + dPx / 2, aspect = h / fw;
        VZ.field(ctx, 0, 0, fw, h, nx, ny, (i, j) => {
          const x = i / nx + 0.02, y = (j / ny) * aspect, k = TAU / lamPx;
          const r1 = Math.hypot(x, y - sy1 * aspect), r2 = Math.hypot(x, y - sy2 * aspect);
          return (Math.cos(k * r1 - t) / Math.sqrt(r1 + 0.05) + Math.cos(k * r2 - t) / Math.sqrt(r2 + 0.05)) / 4;
        }, (v) => { const f = Math.pow(VZ.clamp(Math.abs(v) * 0.85, 0, 1), 1.4) * 0.85; return bg.map((b, k) => Math.round(b + (col[k] - b) * f)); });
        ctx.fillStyle = P.text; ctx.fillRect(0, 0, 4, h); ctx.fillStyle = P.bg;
        [sy1, sy2].forEach((sy) => ctx.fillRect(0, sy * h - 3, 4, 6));
        // 스크린
        const sx = fw + 16, sw = w - sx - 10, ym = Ymax();
        for (let py = 0; py < h; py++) { const yv = ((py / h) * 2 - 1) * ym, v = I(yv); ctx.fillStyle = `rgb(${col.map((c) => Math.round(c * v + (P.dark ? 8 : 20) * (1 - v))).join(",")})`; ctx.fillRect(sx, py, sw, 1); }
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillText("스크린", sx + sw / 2, 4);
      });
      const cvI = S.canvas({ height: 160 }, (ctx) => {
        const P = VZ.palette(), ym = Ymax() * 1000, ys = VZ.linspace(-ym, ym, 800);
        VZ.chart(ctx, null, { x: [-ym, ym], y: [0, 1.05], xLabel: "스크린 위치 y (mm)", series: [{ data: ys.map((y) => [y, env(y / 1000)]), color: P.dim, width: 1.3, dash: [5, 4] }, { data: ys.map((y) => [y, I(y / 1000)]), color: VZ.rgb(wl2rgb(st.lam)), width: 2.2, fill: VZ.alpha(VZ.rgb(wl2rgb(st.lam)), 0.15) }] });
      });
      const set = S.stats([{ k: "dy", label: "무늬 간격 λL/d" }, { k: "c", label: "중앙 극대 폭 2λL/a" }, { k: "n", label: "포락선 안 밝은 무늬" }]);
      function upd() {
        cvI.redraw(); cv.redraw();
        set("dy", ((st.lam * 1e-9 * st.L) / (st.d * 1e-6) * 1000).toFixed(2) + "<small>mm</small>");
        set("c", ((2 * st.lam * 1e-9 * st.L) / (st.a * 1e-6) * 1000).toFixed(1) + "<small>mm</small>");
        set("n", 2 * Math.floor(st.d / st.a - 1e-9) + 1);
      }
      S.range({ label: "파장 λ", min: 380, max: 750, step: 1, value: st.lam, fmt: (v) => v + " nm", onInput: (v) => { st.lam = v; upd(); } });
      S.range({ label: "슬릿 간격 d", min: 10, max: 200, step: 1, value: st.d, fmt: (v) => v + " µm", onInput: (v) => { st.d = v; upd(); } });
      S.range({ label: "슬릿 폭 a", min: 2, max: 40, step: 0.5, value: st.a, fmt: (v) => v + " µm", onInput: (v) => { st.a = Math.min(v, st.d); upd(); } });
      S.range({ label: "스크린 거리 L", min: 0.3, max: 3, step: 0.05, value: st.L, fmt: (v) => v.toFixed(2) + " m", onInput: (v) => { st.L = v; upd(); } });
      S.loop((dt) => { t += dt * 5; cv.redraw(); });
      upd();
    },
  });

  /* ======================================================================
     17. 전기장과 전위
     ====================================================================== */
  Lab.register({
    id: "efield", field: "phys", thumb: "field",
    title: "점전하의 전기장 — 전기력선과 등전위선",
    desc: "전하를 끌어 옮기며 전기력선, 전위 지도, 등전위선이 어떻게 바뀌는지 봅니다.",
    tags: ["전자기학", "전기장", "전위", "쿨롱"],
    note: "해볼 것: 전하를 끌어 보세요. 전기력선은 +에서 나와 −로 들어가고 등전위선과 항상 수직입니다. 같은 부호 두 전하 사이에는 전기장이 0인 점이 생깁니다. 마우스를 올린 곳의 |E|와 V가 아래에 표시됩니다.",
    mount(S) {
      const PRE = {
        dipole: [{ x: -0.45, y: 0, q: 1 }, { x: 0.45, y: 0, q: -1 }],
        same: [{ x: -0.45, y: 0, q: 1 }, { x: 0.45, y: 0, q: 1 }],
        quad: [{ x: -0.4, y: -0.35, q: 1 }, { x: 0.4, y: -0.35, q: -1 }, { x: 0.4, y: 0.35, q: 1 }, { x: -0.4, y: 0.35, q: -1 }],
        uneven: [{ x: -0.4, y: 0, q: 2 }, { x: 0.5, y: 0.1, q: -1 }],
      };
      let Q = PRE.dipole.map((c) => ({ ...c }));
      const st = { lines: true, pot: true, eq: true, drag: -1 };
      const E = (x, y) => { let ex = 0, ey = 0; Q.forEach((c) => { const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2); ex += (c.q * dx) / r3; ey += (c.q * dy) / r3; }); return [ex, ey]; };
      const V = (x, y) => Q.reduce((s, c) => s + c.q / Math.max(0.02, Math.hypot(x - c.x, y - c.y)), 0);
      let geo = null;
      const cv = S.canvas({ aspect: 0.62, maxHeight: 460 }, (ctx, w, h) => {
        const P = VZ.palette(), sc = w / 2.4, ar = h / w;
        const X = (x) => w / 2 + x * sc, Y = (y) => h / 2 - y * sc, iX = (px) => (px - w / 2) / sc, iY = (py) => (h / 2 - py) / sc;
        geo = { X, Y, iX, iY };
        const nx = 120, ny = Math.round(120 * ar), vals = new Float32Array(nx * ny);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) vals[j * nx + i] = V(iX(((i + 0.5) / nx) * w), iY(((j + 0.5) / ny) * h));
        const sq = (v) => Math.sign(v) * Math.log1p(Math.abs(v)) / Math.log1p(30);
        if (st.pot) VZ.field(ctx, 0, 0, w, h, nx, ny, (i, j) => sq(vals[j * nx + i]), (v) => VZ.diverge(v * 0.85, P.dark));
        if (st.eq) {
          ctx.strokeStyle = VZ.alpha(P.text, 0.3); ctx.lineWidth = 1;
          [-8, -4, -2, -1, -0.5, 0.5, 1, 2, 4, 8].forEach((lv) => VZ.contour(ctx, nx, ny, vals, lv, (i) => ((i + 0.5) / nx) * w, (j) => ((j + 0.5) / ny) * h));
          ctx.setLineDash([4, 4]); ctx.strokeStyle = VZ.alpha(P.text, 0.45); VZ.contour(ctx, nx, ny, vals, 0, (i) => ((i + 0.5) / nx) * w, (j) => ((j + 0.5) / ny) * h); ctx.setLineDash([]);
        }
        if (st.lines) {
          // 전기력선은 양전하와 음전하 모두에서 |q|에 비례하는 개수로 출발시킨다 (docs/SIM-PITFALLS.md 1절).
          //  · 양전하: E 방향으로 추적. 음전하에 닿거나 화면 밖으로 나가면 끝.
          //  · 음전하: −E 방향(거꾸로)으로 추적. 양전하에 닿은 선은 그 양전하가 이미 그렸으므로 버리고,
          //    화면 밖으로 나가는 선만 남긴다. 화면 밖에서 돌아 들어오는 선이 빠지지 않게 하기 위해서다.
          //  · 출발 각도는 음전하에서 거울상(−0.1)으로 잡아, 쌍극자 그림이 좌우 대칭이 되게 한다.
          const xm = 1.2, ym = 1.2 * ar;
          ctx.strokeStyle = P.text; ctx.fillStyle = P.text; ctx.lineWidth = 1.2;
          Q.forEach((c) => {
            const sign = c.q > 0 ? 1 : -1, n = 10 * Math.abs(c.q);
            for (let k = 0; k < n; k++) {
              const a = (k / n) * TAU + sign * 0.1;
              let x = c.x + 0.035 * Math.cos(a), y = c.y + 0.035 * Math.sin(a);
              const pts = [[x, y]];
              let mid = null, hit = null;
              for (let s = 0; s < 700; s++) {
                let [ex, ey] = E(x, y); let m = Math.hypot(ex, ey) || 1;
                const hx = x + sign * 0.006 * (ex / m), hy = y + sign * 0.006 * (ey / m);
                [ex, ey] = E(hx, hy); m = Math.hypot(ex, ey) || 1;
                x += sign * 0.012 * (ex / m); y += sign * 0.012 * (ey / m);
                pts.push([x, y]);
                if (s === 40) mid = [x, y, ex / m, ey / m];
                if (Math.abs(x) > xm || Math.abs(y) > ym) break;
                hit = Q.find((o) => o !== c && Math.hypot(x - o.x, y - o.y) < 0.03);
                if (hit) break;
              }
              if (sign < 0 && hit && hit.q > 0) continue; // 양전하에서 이미 그린 선
              ctx.beginPath();
              pts.forEach(([px, py], i) => (i ? ctx.lineTo(X(px), Y(py)) : ctx.moveTo(X(px), Y(py))));
              ctx.stroke();
              // 화살표는 언제나 E 방향
              if (mid) { const [mx, my, ux, uy] = mid; VZ.arrow(ctx, X(mx), Y(my), X(mx + ux * 0.03), Y(my + uy * 0.03), 6); }
            }
          });
        }
        Q.forEach((c) => {
          ctx.fillStyle = c.q > 0 ? "#e5484d" : "#3e63dd"; ctx.beginPath(); ctx.arc(X(c.x), Y(c.y), 11 + 2 * Math.abs(c.q), 0, 7); ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(c.x) - 5, Y(c.y)); ctx.lineTo(X(c.x) + 5, Y(c.y)); if (c.q > 0) { ctx.moveTo(X(c.x), Y(c.y) - 5); ctx.lineTo(X(c.x), Y(c.y) + 5); } ctx.stroke();
        });
      });
      const set = S.stats([{ k: "n", label: "전하 수 (알짜 전하)" }, { k: "E", label: "가리킨 곳 |E|" }, { k: "V", label: "가리킨 곳 V" }]);
      const upd = () => { cv.redraw(); set("n", `${Q.length} (${Q.reduce((s, c) => s + c.q, 0) > 0 ? "+" : ""}${Q.reduce((s, c) => s + c.q, 0)})`); };
      S.seg({ label: "배치", options: [["dipole", "쌍극자"], ["same", "같은 부호"], ["quad", "사중극자"], ["uneven", "+2와 −1"]], value: "dipole", onChange: (v) => { Q = PRE[v].map((c) => ({ ...c })); upd(); } });
      S.check({ label: "전기력선", value: true, onChange: (v) => { st.lines = v; upd(); } });
      S.check({ label: "전위 색 지도", value: true, onChange: (v) => { st.pot = v; upd(); } });
      S.check({ label: "등전위선", value: true, onChange: (v) => { st.eq = v; upd(); } });
      S.button("+ 전하 추가", () => { Q.push({ x: (Math.random() - 0.5) * 1.4, y: (Math.random() - 0.5) * 0.8, q: 1 }); upd(); });
      S.button("− 전하 추가", () => { Q.push({ x: (Math.random() - 0.5) * 1.4, y: (Math.random() - 0.5) * 0.8, q: -1 }); upd(); });
      VZ.drag(cv.canvas, {
        down(p) { if (!geo) return false; const i = Q.findIndex((c) => Math.hypot(geo.X(c.x) - p.x, geo.Y(c.y) - p.y) < 18); if (i < 0) return false; st.drag = i; },
        move(p) { if (st.drag < 0) return; Q[st.drag].x = VZ.clamp(geo.iX(p.x), -1.15, 1.15); Q[st.drag].y = VZ.clamp(geo.iY(p.y), -0.7, 0.7); upd(); },
        up() { st.drag = -1; },
        hover(p) { if (!geo) return; const x = geo.iX(p.x), y = geo.iY(p.y), [ex, ey] = E(x, y); set("E", VZ.fmt(Math.hypot(ex, ey), 3)); set("V", VZ.fmt(V(x, y), 3)); },
      });
      upd();
    },
  });

  /* ======================================================================
     18. 랜덤 워크와 확산
     ====================================================================== */
  Lab.register({
    id: "random-walk", field: "phys", thumb: "particles",
    title: "랜덤 워크 — 확산은 √t로 퍼진다",
    desc: "입자 600개가 매 단계 왼쪽·오른쪽으로 무작위로 한 칸씩 움직입니다. 위치 분포가 정규분포로 퍼지고 평균제곱변위가 t에 비례함을 확인합니다.",
    tags: ["통계역학", "확산", "브라운 운동", "중심극한정리"],
    note: "해볼 것: 오른쪽으로 갈 확률 p를 0.5에서 벗어나게 하면 분포 중심이 일정한 속도로 움직이는 표류(drift)가 생깁니다. 확산 모델(Diffusion model)의 순방향 과정도 이처럼 작은 무작위 걸음을 누적한 것입니다.",
    mount(S) {
      const M = 600, SHOW = 24, TMAX = 400;
      const st = { p: 0.5, speed: 2 };
      let x, hist, t, msd;
      function reset() { x = new Int32Array(M); hist = Array.from({ length: SHOW }, () => [0]); t = 0; msd = [[0, 0]]; }
      reset();
      function step() {
        for (let i = 0; i < M; i++) x[i] += Math.random() < st.p ? 1 : -1;
        t++;
        for (let i = 0; i < SHOW; i++) hist[i].push(x[i]);
        const mu = (2 * st.p - 1) * t; let s = 0; for (let i = 0; i < M; i++) s += (x[i] - mu) ** 2; msd.push([t, s / M]);
      }
      const cvP = S.canvas({ aspect: 0.4, minHeight: 200, maxHeight: 300 }, (ctx) => {
        const P = VZ.palette(), lim = Math.max(30, Math.sqrt(TMAX) * 3 + Math.abs(2 * st.p - 1) * TMAX), mu = 2 * st.p - 1, sd = 2 * Math.sqrt(st.p * (1 - st.p));
        const ts = VZ.linspace(0, TMAX, 100);
        VZ.chart(ctx, null, {
          x: [0, TMAX], y: [-lim, lim], xLabel: "단계 t", yLabel: "위치 x", title: `입자 ${SHOW}개의 경로와 ±2σ√t 포락선`,
          series: hist.map((h, i) => ({ data: h.map((v, k) => [k, v]), color: VZ.alpha(VZ.cat[i % 10], 0.75), width: 1.1 }))
            .concat([{ data: ts.map((s) => [s, mu * s + 2 * sd * Math.sqrt(s)]), color: P.text, width: 1.6, dash: [5, 4] }, { data: ts.map((s) => [s, mu * s - 2 * sd * Math.sqrt(s)]), color: P.text, width: 1.6, dash: [5, 4] }]),
          vlines: [{ x: t, color: P.faint }],
        });
      });
      const [a, b] = S.split(2);
      const cvH = S.canvas({ parent: a, aspect: 0.62, maxHeight: 240 }, (ctx) => {
        const P = VZ.palette(), mu = (2 * st.p - 1) * t, sd = 2 * Math.sqrt(st.p * (1 - st.p) * Math.max(t, 1));
        const lo = Math.floor(mu - 4 * sd) - 1, hi = Math.ceil(mu + 4 * sd) + 1, bw = Math.max(2, Math.ceil((hi - lo) / 40) * 2), nb = Math.ceil((hi - lo) / bw);
        const bins = new Array(nb).fill(0); for (let i = 0; i < M; i++) { const k = Math.floor((x[i] - lo) / bw); if (k >= 0 && k < nb) bins[k]++; }
        const dens = bins.map((c) => c / (M * bw));
        const gx = VZ.linspace(lo, hi, 200), g = gx.map((v) => Math.exp(-((v - mu) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(TAU)));
        VZ.chart(ctx, null, { x: [lo, hi], y: [0, Math.max(...dens, ...g) * 1.15], xLabel: "위치", title: `t = ${t} 위치 분포`, yFmt: () => "", series: [{ type: "bar", data: dens.map((d, k) => [lo + (k + 0.5) * bw, d]), color: VZ.alpha(P.accent, 0.6), barWidth: bw * 0.9 }, { data: gx.map((v, i) => [v, g[i]]), color: P.accent2, width: 2.2 }] });
      });
      const cvM = S.canvas({ parent: b, aspect: 0.62, maxHeight: 240 }, (ctx) => {
        const P = VZ.palette(), D = 4 * st.p * (1 - st.p);
        VZ.chart(ctx, null, { x: [0, TMAX], y: [0, D * TMAX * 1.2], xLabel: "t", title: "평균제곱변위 ⟨(x−μt)²⟩", series: [{ data: [[0, 0], [TMAX, D * TMAX]], color: P.dim, width: 1.4, dash: [5, 4] }, { data: msd, color: P.accent, width: 2.2 }] });
      });
      const set = S.stats([{ k: "t", label: "단계" }, { k: "m", label: "평균 위치 (이론)" }, { k: "v", label: "분산 측정 / 이론" }]);
      S.range({ label: "오른쪽으로 갈 확률 p", min: 0.3, max: 0.7, step: 0.01, value: st.p, fmt: (v) => v.toFixed(2), onInput: (v) => { st.p = v; reset(); } });
      S.range({ label: "속도 (단계/프레임)", min: 1, max: 10, step: 1, value: st.speed, onInput: (v) => (st.speed = v) });
      S.button("다시 시작", () => reset(), { primary: true });
      S.loop(() => {
        if (t < TMAX) for (let i = 0; i < st.speed && t < TMAX; i++) step();
        cvP.redraw(); cvH.redraw(); cvM.redraw();
        const mu = (2 * st.p - 1) * t;
        set("t", t); set("m", `${VZ.mean(Array.from(x)).toFixed(1)} (${mu.toFixed(1)})`);
        set("v", `${(msd[msd.length - 1][1]).toFixed(0)} / ${(4 * st.p * (1 - st.p) * t).toFixed(0)}`);
      });
    },
  });

  /* ======================================================================
     19. 열 확산 (2D 열방정식)
     ====================================================================== */
  Lab.register({
    id: "heat", field: "phys", thumb: "heat",
    title: "열 확산 — 2D 열방정식 직접 그리기",
    desc: "격자 위에 뜨거운 곳과 차가운 곳을 그리면 ∂u/∂t = D∇²u에 따라 퍼져 나갑니다. 경계 조건에 따라 열이 빠져나가거나 갇힙니다.",
    tags: ["편미분방정식", "확산", "유한차분", "경계 조건"],
    note: "해볼 것: 캔버스에 마우스로 열을 칠해 보세요(오른쪽 버튼 또는 '차갑게' 모드는 음의 온도). <b>단열 경계</b>에서는 총 열량이 보존되고, <b>고정 경계(0°)</b>에서는 벽으로 빠져나갑니다. 확산 계수가 0.25를 넘으면 명시적 차분법이 불안정해지므로 여기서는 0.24로 제한했습니다.",
    mount(S) {
      const NX = 100, NY = 60;
      const st = { D: 0.2, bc: "fixed", mode: "hot", speed: 4, playing: true };
      let u = new Float32Array(NX * NY), v = new Float32Array(NX * NY), t = 0;
      const preset = (k) => {
        u.fill(0); t = 0;
        if (k === "spot") for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if (Math.hypot(i - 30, j - 30) < 6) u[j * NX + i] = 1; if (Math.hypot(i - 70, j - 30) < 6) u[j * NX + i] = -1; }
        if (k === "bar") for (let j = 10; j < 50; j++) for (let i = 46; i < 54; i++) u[j * NX + i] = 1;
        if (k === "random") { const r = VZ.rng(Date.now() & 0xffff); for (let n = 0; n < 14; n++) { const ci = r() * NX, cj = r() * NY, s = r() < 0.6 ? 1 : -1; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (Math.hypot(i - ci, j - cj) < 3.5) u[j * NX + i] = s; } }
      };
      preset("spot");
      function step() {
        const D = st.D;
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
          const k = j * NX + i, c = u[k];
          const g = (ii, jj) => { if (ii < 0 || jj < 0 || ii >= NX || jj >= NY) return st.bc === "fixed" ? 0 : c; return u[jj * NX + ii]; };
          v[k] = c + D * (g(i - 1, j) + g(i + 1, j) + g(i, j - 1) + g(i, j + 1) - 4 * c);
        }
        [u, v] = [v, u]; t++;
      }
      const cv = S.canvas({ aspect: NY / NX, maxHeight: 420 }, (ctx, w, h) => {
        const P = VZ.palette();
        VZ.field(ctx, 0, 0, w, h, NX, NY, (i, j) => u[j * NX + i], (x) => VZ.diverge(x, P.dark));
        ctx.strokeStyle = VZ.alpha(P.text, 0.35); ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke(); ctx.setLineDash([]);
        if (st.bc === "fixed") { ctx.strokeStyle = P.accent2; ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, w - 3, h - 3); }
      });
      const cvL = S.canvas({ height: 130 }, (ctx) => {
        const P = VZ.palette(), j = Math.floor(NY / 2);
        VZ.chart(ctx, null, { x: [0, NX - 1], y: [-1.05, 1.05], title: "가운데 가로줄의 온도 분포", series: [{ data: Array.from({ length: NX }, (_, i) => [i, u[j * NX + i]]), color: P.accent, width: 2.2, fill: true }], hlines: [{ y: 0, color: P.axis, dash: [] }] });
      });
      const set = S.stats([{ k: "t", label: "시간 단계" }, { k: "Q", label: "총 열량 Σu" }, { k: "mx", label: "최고 / 최저 온도" }]);
      const paint = (p, e) => {
        const i0 = (p.x / cv.w) * NX, j0 = (p.y / cv.h) * NY, s = st.mode === "cold" || (e && e.buttons === 2) ? -1 : 1;
        for (let j = Math.floor(j0 - 4); j <= j0 + 4; j++) for (let i = Math.floor(i0 - 4); i <= i0 + 4; i++) if (i >= 0 && j >= 0 && i < NX && j < NY && Math.hypot(i - i0, j - j0) < 3.5) u[j * NX + i] = s;
        cv.redraw();
      };
      cv.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
      VZ.drag(cv.canvas, { down: paint, move: paint });
      S.range({ label: "확산 계수 D·Δt/Δx²", min: 0.02, max: 0.24, step: 0.01, value: st.D, fmt: (v) => v.toFixed(2), onInput: (v) => (st.D = v) });
      S.seg({ label: "경계 조건", options: [["fixed", "고정 0° (열 빠짐)"], ["insul", "단열 (보존)"]], value: st.bc, onChange: (v) => (st.bc = v) });
      S.seg({ label: "붓", options: [["hot", "뜨겁게 +1"], ["cold", "차갑게 −1"]], value: st.mode, onChange: (v) => (st.mode = v) });
      S.range({ label: "속도 (단계/프레임)", min: 1, max: 20, step: 1, value: st.speed, onInput: (v) => (st.speed = v) });
      S.select({ label: "처음 상태", options: [["spot", "뜨거운 점 + 차가운 점"], ["bar", "뜨거운 막대"], ["random", "무작위 얼룩"], ["clear", "비우기"]], value: "spot", onChange: (v) => { preset(v); cv.redraw(); } });
      const pb = S.button("일시정지", () => { st.playing = !st.playing; pb.textContent = st.playing ? "일시정지" : "재생"; }, { primary: true });
      S.loop(() => {
        if (st.playing) for (let i = 0; i < st.speed; i++) step();
        cv.redraw(); cvL.redraw();
        let q = 0, mx = -Infinity, mn = Infinity; for (let k = 0; k < u.length; k++) { q += u[k]; if (u[k] > mx) mx = u[k]; if (u[k] < mn) mn = u[k]; }
        set("t", t); set("Q", q.toFixed(1)); set("mx", `${mx.toFixed(2)} / ${mn.toFixed(2)}`);
      });
    },
  });

  /* ======================================================================
     20. 이징 모형
     ====================================================================== */
  Lab.register({
    id: "ising", field: "phys", thumb: "grid",
    title: "이징 모형 — 온도가 만드는 상전이",
    desc: "2D 격자의 스핀들이 메트로폴리스 몬테카를로로 뒤집히며 임계 온도 근처에서 자화가 사라지는 상전이를 보여 줍니다.",
    tags: ["통계역학", "상전이", "몬테카를로", "볼츠만"],
    note: "해볼 것: 온도를 임계값 T<sub>c</sub> ≈ 2.269 아래로 내리면 같은 방향 스핀의 영역이 자라고 자화 |m|이 커집니다. T<sub>c</sub> 근처에서는 모든 크기의 얼룩이 섞인 프랙털 같은 무늬가 나타납니다. 이 볼츠만 분포 샘플링은 볼츠만 머신과 에너지 기반 모델의 뿌리이기도 합니다.",
    mount(S) {
      const N = 128, TC = 2 / Math.log(1 + Math.SQRT2);
      const st = { T: 2.0, h: 0, speed: 3, playing: true };
      const s = new Int8Array(N * N);
      let hist = [], sweeps = 0;
      const randomize = () => { for (let k = 0; k < s.length; k++) s[k] = Math.random() < 0.5 ? 1 : -1; hist = []; sweeps = 0; };
      const allUp = () => { s.fill(1); hist = []; sweeps = 0; };
      randomize();
      function sweep() {
        const b = 1 / st.T;
        for (let n = 0; n < N * N; n++) {
          const i = (Math.random() * N) | 0, j = (Math.random() * N) | 0, k = j * N + i;
          const nb = s[j * N + ((i + 1) % N)] + s[j * N + ((i + N - 1) % N)] + s[((j + 1) % N) * N + i] + s[((j + N - 1) % N) * N + i];
          const dE = 2 * s[k] * (nb + st.h);
          if (dE <= 0 || Math.random() < Math.exp(-b * dE)) s[k] = -s[k];
        }
        sweeps++;
      }
      const stats = () => {
        let m = 0, e = 0;
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i; m += s[k]; e -= s[k] * (s[j * N + ((i + 1) % N)] + s[((j + 1) % N) * N + i]) + st.h * s[k]; }
        return { m: m / (N * N), e: e / (N * N) };
      };
      const onsager = (T) => (T < TC ? Math.pow(1 - Math.pow(Math.sinh(2 / T), -4), 1 / 8) : 0);
      const [a, b] = S.split(2);
      const cvL = S.canvas({ parent: a, aspect: 1, maxHeight: 420 }, (ctx, w, h) => {
        const P = VZ.palette(), up = VZ.parse(P.accent), dn = P.dark ? [20, 26, 38] : [236, 240, 247], sz = Math.min(w, h) - 16;
        VZ.field(ctx, (w - sz) / 2, (h - sz) / 2, sz, sz, N, N, (i, j) => s[j * N + i], (v) => (v > 0 ? up : dn), false);
      });
      const cvC = S.canvas({ parent: b, aspect: 1, maxHeight: 420 }, (ctx, w, h) => {
        const P = VZ.palette(), Ts = VZ.linspace(0.5, 4, 200);
        VZ.chart(ctx, { x: 0, y: 0, w, h: h * 0.5 }, { x: [0, Math.max(200, hist.length)], y: [-1, 1], title: "자화 m (색) · 에너지/스핀 (점선)", series: [{ data: hist.map((d, i) => [i, d.m]), color: P.accent, width: 1.8 }, { data: hist.map((d, i) => [i, d.e / 2]), color: P.accent2, width: 1.4, dash: [4, 3] }] });
        VZ.chart(ctx, { x: 0, y: h * 0.5, w, h: h * 0.5 }, { x: [0.5, 4], y: [0, 1.05], xLabel: "온도 T", title: "온사거 해 |m|(T)와 현재 상태", series: [{ data: Ts.map((T) => [T, onsager(T)]), color: P.dim, width: 2 }], vlines: [{ x: TC, color: P.accent2, label: "Tc" }], points: hist.length ? [{ x: st.T, y: Math.abs(hist[hist.length - 1].m), color: P.accent, r: 6 }] : [] });
      });
      const set = S.stats([{ k: "T", label: "T / Tc" }, { k: "m", label: "자화 m" }, { k: "e", label: "에너지 / 스핀" }, { k: "th", label: "이론 |m| (h=0)" }, { k: "sw", label: "스윕 수" }]);
      S.range({ label: "온도 T", min: 0.5, max: 4, step: 0.01, value: st.T, fmt: (v) => v.toFixed(2), onInput: (v) => (st.T = v) });
      S.range({ label: "외부 자기장 h", min: -0.5, max: 0.5, step: 0.01, value: st.h, fmt: (v) => v.toFixed(2), onInput: (v) => (st.h = v) });
      S.range({ label: "속도 (스윕/프레임)", min: 1, max: 10, step: 1, value: st.speed, onInput: (v) => (st.speed = v) });
      const pb = S.button("일시정지", () => { st.playing = !st.playing; pb.textContent = st.playing ? "일시정지" : "재생"; }, { primary: true });
      S.button("무작위 (고온) 시작", () => randomize());
      S.button("모두 위로", () => allUp());
      S.loop(() => {
        if (st.playing) { for (let i = 0; i < st.speed; i++) sweep(); const q = stats(); hist.push(q); if (hist.length > 600) hist.shift(); }
        cvL.redraw(); cvC.redraw();
        const q = hist[hist.length - 1] || stats();
        set("T", (st.T / TC).toFixed(3)); set("m", q.m.toFixed(3)); set("e", q.e.toFixed(3)); set("th", onsager(st.T).toFixed(3)); set("sw", sweeps);
      });
    },
  });

  /* ======================================================================
     21. 이중 진자 — 카오스
     ====================================================================== */
  Lab.register({
    id: "double-pendulum", field: "phys", thumb: "pendulum",
    title: "이중 진자 — 초기값 민감성과 카오스",
    desc: "거의 같은 조건에서 출발한 두 이중 진자가 어느 순간 완전히 다른 운동을 하게 되는 과정을 봅니다.",
    tags: ["카오스", "비선형", "리아푸노프 지수", "예측 가능성"],
    note: "아래 그래프는 두 진자 각도 차이의 로그입니다. 처음에는 거의 직선으로(지수적으로) 커지다가 차이가 각도 범위만큼 커지면 포화됩니다. 직선 구간의 기울기가 최대 리아푸노프 지수이고, 이것이 날씨나 금융 시계열을 장기 예측하기 어려운 근본 이유입니다.",
    mount(S) {
      const g = 9.81, L1 = 1, L2 = 1, m1 = 1, m2 = 1;
      const st = { th1: 120, th2: -20, eps: -6, playing: true };
      const f = ([a1, a2, w1, w2]) => {
        const d = a1 - a2, den = 2 * m1 + m2 - m2 * Math.cos(2 * d);
        const A = (-g * (2 * m1 + m2) * Math.sin(a1) - m2 * g * Math.sin(a1 - 2 * a2) - 2 * Math.sin(d) * m2 * (w2 * w2 * L2 + w1 * w1 * L1 * Math.cos(d))) / (L1 * den);
        const B = (2 * Math.sin(d) * (w1 * w1 * L1 * (m1 + m2) + g * (m1 + m2) * Math.cos(a1) + w2 * w2 * L2 * m2 * Math.cos(d))) / (L2 * den);
        return [w1, w2, A, B];
      };
      let P1, P2, tr1, tr2, t, dlog;
      function reset() {
        const a = (st.th1 * Math.PI) / 180, b = (st.th2 * Math.PI) / 180;
        P1 = [a, b, 0, 0]; P2 = [a + Math.pow(10, st.eps), b, 0, 0]; tr1 = []; tr2 = []; t = 0; dlog = [];
      }
      reset();
      const cv = S.canvas({ aspect: 0.62, maxHeight: 420 }, (ctx, w, h) => {
        const P = VZ.palette(), sc = Math.min(w, h) / 4.6, ox = w / 2, oy = h / 2 - 10;
        const pos = (p) => { const x1 = ox + L1 * sc * Math.sin(p[0]), y1 = oy + L1 * sc * Math.cos(p[0]); return [x1, y1, x1 + L2 * sc * Math.sin(p[1]), y1 + L2 * sc * Math.cos(p[1])]; };
        [[tr1, P.accent], [tr2, P.accent2]].forEach(([tr, c]) => { ctx.strokeStyle = VZ.alpha(c, 0.55); ctx.lineWidth = 1.4; ctx.beginPath(); tr.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); });
        [[P1, P.accent], [P2, P.accent2]].forEach(([p, c]) => {
          const [x1, y1, x2, y2] = pos(p);
          ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x1, y1, 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x2, y2, 9, 0, 7); ctx.fill();
        });
        ctx.fillStyle = P.text; ctx.beginPath(); ctx.arc(ox, oy, 4, 0, 7); ctx.fill();
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(`t = ${t.toFixed(1)} s · 처음 차이 10^${st.eps} rad`, 10, 8);
      });
      const cvD = S.canvas({ height: 150 }, (ctx) => {
        const P = VZ.palette();
        VZ.chart(ctx, null, { x: [0, Math.max(20, t)], y: [st.eps - 1, 1], xLabel: "시간 (s)", title: "log₁₀ |Δθ₁|", series: [{ data: dlog, color: P.accent, width: 1.8 }], hlines: [{ y: 0, color: P.faint, label: "1 rad" }] });
      });
      S.legend([{ label: "진자 A", color: (P) => P.accent }, { label: "진자 B (θ₁ + ε)", color: (P) => P.accent2 }]);
      const set = S.stats([{ k: "d", label: "|Δθ₁|" }, { k: "lam", label: "지수 추정 λ" }, { k: "tp", label: "예측 한계 (Δ>0.1 rad)" }]);
      let tPred = null;
      S.range({ label: "처음 θ₁", min: -180, max: 180, step: 1, value: st.th1, fmt: (v) => v + "°", onInput: (v) => { st.th1 = v; reset(); tPred = null; } });
      S.range({ label: "처음 θ₂", min: -180, max: 180, step: 1, value: st.th2, fmt: (v) => v + "°", onInput: (v) => { st.th2 = v; reset(); tPred = null; } });
      S.range({ label: "처음 차이 ε", min: -10, max: -1, step: 1, value: st.eps, fmt: (v) => "10^" + v, onInput: (v) => { st.eps = v; reset(); tPred = null; } });
      const pb = S.button("일시정지", () => { st.playing = !st.playing; pb.textContent = st.playing ? "일시정지" : "재생"; }, { primary: true });
      S.button("다시 시작", () => { reset(); tPred = null; });
      S.loop((dt) => {
        if (st.playing && t < 120) {
          const n = 16, h = Math.min(dt, 0.033) / n;
          for (let i = 0; i < n; i++) { P1 = rk4(f, P1, h); P2 = rk4(f, P2, h); t += h; }
          const sc = Math.min(cv.w, cv.h) / 4.6, ox = cv.w / 2, oy = cv.h / 2 - 10;
          const tip = (p) => [ox + sc * (Math.sin(p[0]) + Math.sin(p[1])), oy + sc * (Math.cos(p[0]) + Math.cos(p[1]))];
          tr1.push(tip(P1)); tr2.push(tip(P2)); if (tr1.length > 500) { tr1.shift(); tr2.shift(); }
          const d = Math.abs(Math.atan2(Math.sin(P1[0] - P2[0]), Math.cos(P1[0] - P2[0])));
          dlog.push([t, Math.log10(Math.max(d, 1e-16))]);
          if (tPred == null && d > 0.1) tPred = t;
        }
        cv.redraw(); cvD.redraw();
        const last = dlog[dlog.length - 1];
        if (last) {
          set("d", VZ.fmt(Math.pow(10, last[1]), 3));
          const lin = dlog.filter((p) => p[1] < -2 && p[0] > 1);
          if (lin.length > 20) { const a = lin[0], b2 = lin[lin.length - 1]; set("lam", (((b2[1] - a[1]) * Math.LN10) / (b2[0] - a[0])).toFixed(2) + "<small>/s</small>"); }
          set("tp", tPred ? tPred.toFixed(1) + "<small>s</small>" : "—");
        }
      });
    },
  });

  /* ======================================================================
     22. 로렌츠 끌개 (3D)
     ====================================================================== */
  Lab.register({
    id: "lorenz3d", field: "phys", thumb: "surface", three: true,
    title: "로렌츠 끌개 — 나비 모양의 카오스",
    desc: "로렌츠 방정식을 적분해 두 궤적을 3D로 그립니다. 아주 작은 차이에서 출발한 두 궤적이 끌개 위에서 결국 갈라집니다.",
    tags: ["카오스", "3D", "미분방정식", "예측 가능성"],
    note: "dx/dt = σ(y − x), dy/dt = x(ρ − z) − y, dz/dt = xy − βz (σ = 10, β = 8/3). 원점이 아닌 두 고정점은 1 < ρ < 24.74에서 안정합니다. 24.74보다 크면 모두 불안정해져 궤적이 나비 모양의 이상한 끌개 위를 돕니다. 24.74 바로 아래의 좁은 구간(약 24.1부터)에서는 안정한 고정점과 끌개가 함께 있어, 어디서 출발하느냐에 따라 한 점으로 가기도 하고 계속 헤매기도 합니다. 그보다 작은 ρ에서도 한 점으로 가기 전에 오래 헤맬 수 있습니다. 시계열 모형의 '예측 가능 구간'을 생각할 때 좋은 예입니다.",
    mount(S) {
      const st = { rho: 28, eps: -5, speed: 1 };
      const sig = 10, beta = 8 / 3, MAXP = 12000;
      const f = ([x, y, z]) => [sig * (y - x), x * (st.rho - z) - y, x * y - beta * z];
      let A, B, t, hist;
      function reset() {
        // 과도 구간을 건너뛰도록 먼저 조용히 적분해 끌개 위에서 출발한다
        A = [1, 1, 1];
        for (let i = 0; i < 1500; i++) A = rk4(f, A, 0.005);
        B = [A[0] + Math.pow(10, st.eps), A[1], A[2]]; t = 0; hist = []; clear && clear();
      }
      let clear = null;
      reset();
      const panel = S.panel();
      const cvP = S.canvas({ parent: panel, height: 150 }, (ctx) => {
        const P = VZ.palette();
        VZ.chart(ctx, null, { x: [Math.max(0, t - 30), Math.max(30, t)], y: [-25, 25], title: "x(t): 두 궤적 (색 / 점선)", series: [{ data: hist.map((h) => [h[0], h[1]]), color: P.accent, width: 1.6 }, { data: hist.map((h) => [h[0], h[2]]), color: P.accent2, width: 1.6, dash: [5, 3] }] });
      });
      const set = S.stats([{ k: "t", label: "시간" }, { k: "d", label: "두 궤적 거리" }, { k: "fp", label: "고정점 안정성" }]);
      S.range({ label: "ρ (레일리 수)", min: 5, max: 40, step: 0.1, value: st.rho, fmt: (v) => v.toFixed(1), onInput: (v) => { st.rho = v; reset(); } });
      S.range({ label: "처음 차이 ε", min: -10, max: -1, step: 1, value: st.eps, fmt: (v) => "10^" + v, onInput: (v) => { st.eps = v; reset(); } });
      S.range({ label: "속도", min: 0.2, max: 3, step: 0.1, value: st.speed, fmt: (v) => v.toFixed(1) + "×", onInput: (v) => (st.speed = v) });
      S.button("다시 시작", () => reset(), { primary: true });
      S.three({ camera: [5.5, 3.2, 6.5], target: [0, 0, 0], autoRotate: true, autoRotateSpeed: 0.6, height: 400 }).then((T) => {
        const { THREE, scene } = T;
        const mk = (color) => {
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAXP * 3), 3));
          geo.setDrawRange(0, 0);
          const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 }));
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.5 }));
          scene.add(line); scene.add(head);
          return { geo, head, n: 0 };
        };
        const LA = mk(0x6366f1), LB = mk(0xf97316);
        const toV = (p) => [p[0] * 0.12, (p[2] - 25) * 0.12, p[1] * 0.12];
        const axes = new THREE.GridHelper(8, 16, 0x888888, 0x888888);
        axes.material.transparent = true; axes.material.opacity = 0.15; axes.position.y = -3.2; scene.add(axes);
        clear = () => { [LA, LB].forEach((L) => { L.n = 0; L.geo.setDrawRange(0, 0); }); };
        const push = (L, p) => {
          const arr = L.geo.attributes.position.array, v = toV(p);
          if (L.n >= MAXP) { arr.copyWithin(0, 3); L.n = MAXP - 1; }
          arr[L.n * 3] = v[0]; arr[L.n * 3 + 1] = v[1]; arr[L.n * 3 + 2] = v[2]; L.n++;
          L.geo.attributes.position.needsUpdate = true; L.geo.setDrawRange(0, L.n);
          L.head.position.set(v[0], v[1], v[2]);
        };
        T.onFrame((dt) => {
          const n = Math.round(6 * st.speed), h = 0.005;
          for (let i = 0; i < n; i++) { A = rk4(f, A, h); B = rk4(f, B, h); t += h; push(LA, A); push(LB, B); }
          hist.push([t, A[0], B[0]]); while (hist.length && hist[0][0] < t - 30) hist.shift();
          cvP.redraw();
          set("t", t.toFixed(1)); set("d", VZ.fmt(Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), 3));
          set("fp", st.rho < 1 ? "원점 안정" : st.rho < 24.06 ? "두 고정점 안정" : st.rho < 24.74 ? "두 고정점 안정, 끌개도 있음" : '<span style="color:var(--bad)">모두 불안정 → 카오스</span>');
        });
      }).catch(() => {});
    },
  });

  /* ======================================================================
     22-1. 표준 사상
     ====================================================================== */
  /* ======================================================================
     표준 사상: 차기 회전자의 단면. p' = p + K sin θ, θ' = θ + p'
     data-preset: scene(기본, K = 0.5) · overlap(0.9716 + 분리선) · pendulum(0.25 + 분리선) · six(1 + 걸음 번호)
     ====================================================================== */
  Lab.register({
    id: "standard-map", field: "phys", thumb: "scatter",
    title: "표준 사상 — 규칙에서 혼돈으로",
    desc: "차기를 받는 회전자의 사상을 되풀이해 위상 평면을 그립니다. 누른 자리에서 궤도가 시작되고, 리아푸노프 지수와 넓이 보존을 함께 계산합니다.",
    tags: ["혼돈", "표준 사상", "KAM", "리아푸노프 지수", "위상 공간"],
    note: "해볼 것: K = 0.5에서 평면의 여러 곳을 눌러 보고, 단추로 K를 0.9716, 2로 올려 곡선이 어디부터 흩어지는지 보세요. 처음 놓인 궤도의 지수는 1만 걸음에서 0.0009인데, 규칙 궤도라도 유한한 걸음에서는 0이 아닙니다. '마지막 궤도 10배 더'를 눌렀을 때 지수가 열 배 가까이 줄면 규칙, 거의 그대로면 혼돈입니다. K = 1 단추는 (π, 0) 둘레를 여섯 걸음에 한 바퀴 도는 궤도를, K = 6.2832 단추는 걸음마다 운동량이 2π씩 쌓이는 궤도를 놓습니다.",
    mount(S) {
      const PI = Math.PI, KC = 0.971635, N1 = 10000, NGRID = 2000, NMAX = 1000000, MAXORB = 120;
      const G = 2.5451817533; // K = 0.9716에서 회전수가 1 − 0.618034인 곡선이 θ = π를 지나는 p
      // 장면: [θ₀, p₀, 황금비 곡선인가]. 마지막 것이 판독되는 궤도
      const SCENES = {
        "0.25": [[PI, 0.3], [PI, 0.62], [PI, 1.15], [PI, -1.3], [PI, 1.65], [PI, -1.8], [PI, 2.2], [PI, -2.4], [PI, 2.75], [0.02, 0.02], [1.5 * PI, 0]],
        "0.5": [[PI, 0.3], [PI, 0.65], [PI, -1.53], [PI, 1.75], [PI, -1.85], [PI, 2.15], [PI, -2.25], [PI, 2.55], [PI, -2.6], [0, 2.95], [0, 2.7], [0.02, 0.02], [0.5, 0.3]],
        "0.9716": [[PI, 0.35], [PI, 0.8], [PI, 1.2], [0, 2.95], [PI, 2.25], [PI, -2.25], [PI, G, 1], [PI, -G, 1], [0.02, 0.02]],
        "1": [[PI, 0.9], [PI, 1.25], [0, 2.95], [0, 2.7], [0.02, 0.02], [PI + 0.4, 0]],
        "2": [[PI, 0.25], [PI, 0.55], [PI, 0.8], [0.02, 0.02]],
        "4": [[PI + 0.12, 0], [PI + 0.3, 0], [0.02, 0.02]],
        "6.2832": [[0.02, 0.02], [1.573, 0]],
      };
      const START = { scene: ["0.5", false], overlap: ["0.9716", true], pendulum: ["0.25", true], six: ["1", false] };
      const first = START[S.el.dataset.preset] || START.scene;
      const st = { K: Number(first[0]), sep: first[1], num: first[0] === "1" };
      let orbs = [], made = 0, lp = null, geo = null, buf = null, bctx = null;

      const neg = (s) => (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−");
      const num = (x, d) => neg(x.toFixed(d)), big = (n) => n.toLocaleString("en-US");
      const lamF = (x) => num(x, x !== 0 && Math.abs(x) < 5e-4 ? 6 : 4); // 규칙 궤도의 지수가 0.0000으로 찍혀 0으로 읽히지 않게

      /* ---------------- 궤도 */
      const reset = (o) => {
        // (x, y): 길이를 1로 되돌리는 접벡터. 처음은 (1, 0)
        Object.assign(o, { th: o.th0, p: o.p0, x: 1, y: 0, s: 0, det: 1, pu: o.p0, mx: Math.abs(o.p0), n: 0, painted: 0, isl: true, w: 0, hist: [], goal: o.base });
        o.a = Math.hypot(o.p0, o.th0 - PI) > 1e-9 ? Math.atan2(o.p0, o.th0 - PI) : NaN;
        if (!o.pts || o.pts.length !== 2 * o.base + 2) o.pts = new Uint16Array(2 * o.base + 2);
        store(o);
      };
      const store = (o) => { o.pts[2 * o.n] = Math.min(65535, (o.th / TAU) * 65536); o.pts[2 * o.n + 1] = Math.min(65535, ((o.p + PI) / TAU) * 65536); };
      function add(th0, p0, base, o = {}) {
        const q = { th0, p0, base, ci: made++, gold: o.gold, slow: o.slow };
        reset(q);
        if (orbs.length >= MAXORB) { orbs.shift(); repaint(); }
        orbs.push(q);
      }
      function run(o, m) {
        const K = st.K;
        for (; m > 0; m--) {
          const c = K * Math.cos(o.th), x = o.x, y = o.y;
          // 접선 사상 [[1 + c, 1], [c, 1]]을 (x, y)와 그에 수직인 (−y, x)에 곱한다. 두 상이 만드는 넓이가 행렬식이다
          const ax = (1 + c) * x + y, ay = c * x + y, bx = -(1 + c) * y + x, by = -c * y + x, r = Math.sqrt(ax * ax + ay * ay);
          o.det *= ax * by - ay * bx;
          o.s += Math.log(r); o.x = ax / r; o.y = ay / r;
          const d = K * Math.sin(o.th);
          let p = o.p + d, th = o.th + p;
          o.pu += d;
          const u = Math.abs(o.pu); if (u > o.mx) o.mx = u;
          // (π, 0)을 가운데 둔 칸을 한 번이라도 나가면 섬 안의 궤도가 아니다
          if (o.isl) {
            if (p >= PI || p < -PI || th <= 0 || th >= TAU) o.isl = false;
            else { const a = Math.atan2(p, th - PI); let da = a - o.a; if (da > PI / 2) da -= TAU; if (da <= -1.5 * PI) da += TAU; o.w -= da; o.a = a; }
          }
          p -= TAU * Math.floor((p + PI) / TAU); th -= TAU * Math.floor(th / TAU);
          o.p = p; o.th = th; o.n++;
          store(o);
          if (o.n === 100 || o.n === 1000 || o.n === 10000 || o.n === 100000) o.hist.push([o.n, o.s / o.n]);
        }
      }
      const busy = () => orbs.some((o) => o.n < o.goal || o.painted <= o.n);
      const wake = () => { if (lp) lp.start(); };
      const last = () => orbs[orbs.length - 1];

      /* ---------------- 그리기: 점은 따로 둔 그림에 쌓고, 화면에는 그 그림을 옮긴다 */
      const colors = (P) => { const s = P.series; return [s[0], s[1], s[2], s[3], s[4], VZ.mix(s[0], s[4], 0.5), VZ.mix(s[3], s[0], 0.5), VZ.mix(s[2], s[4], 0.5), VZ.mix(s[1], P.text, 0.4)]; };
      const colorOf = (o, P, C) => (o.gold && st.K === 0.9716 ? P.text : C[o.ci % C.length]);
      function repaint() { if (bctx) bctx.clearRect(0, 0, buf.width, buf.height); orbs.forEach((o) => (o.painted = 0)); wake(); }
      function paint(o, m, C, P) {
        const B = buf.width, r = Math.max(1, Math.round((o.gold && st.K === 0.9716 ? 2.4 : 1.5) * cv.dpr)), h = r >> 1, e = Math.min(o.n + 1, o.painted + m), q = o.pts;
        bctx.fillStyle = colorOf(o, P, C);
        for (let i = o.painted; i < e; i++) bctx.fillRect(((q[2 * i] * B) >> 16) - h, B - 1 - ((q[2 * i + 1] * B) >> 16) - h, r, r);
        o.painted = e;
      }
      const cv = S.canvas({ aspect: 1, maxHeight: 620 }, (ctx, w, h) => {
        const P = VZ.palette(), C = colors(P), side = Math.min(w, h) - 56, x0 = Math.round((w - side - 56) / 2), nb = Math.round(side * cv.dpr);
        if (!buf) { buf = document.createElement("canvas"); bctx = buf.getContext("2d"); }
        if (buf.width !== nb) { buf.width = buf.height = nb; repaint(); }
        const piF = (v) => ({ "-2": "−π", "-1": "−π/2", 0: "0", 1: "π/2", 2: "π", 3: "3π/2", 4: "2π" })[Math.round(v / (PI / 2))];
        const Q = VZ.chart(ctx, { x: x0, y: 0, w: side + 56, h: side + 56 }, { x: [0, TAU], y: [-PI, PI], xLabel: "각 θ", yLabel: "운동량 p", xTicks: [0, PI / 2, PI, 1.5 * PI, TAU], yTicks: [-PI, -PI / 2, 0, PI / 2, PI], xFmt: piF, yFmt: piF, margin: { l: 46, r: 10, t: 24, b: 32 } });
        const b = Q.box; geo = Q;
        ctx.drawImage(buf, b.x, b.y, b.w, b.h);
        ctx.strokeStyle = P.axis; ctx.strokeRect(b.x, b.y, b.w, b.h);
        if (st.sep && st.K > 0) {
          ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip();
          ctx.beginPath();
          for (let m = -1; m <= 1; m++) [1, -1].forEach((g) => { for (let i = 0; i <= 80; i++) { const t = (TAU * i) / 80, y = Q.Y(TAU * m + g * 2 * Math.sqrt(st.K) * Math.sin(t / 2)); if (i) ctx.lineTo(Q.X(t), y); else ctx.moveTo(Q.X(t), y); } });
          ctx.strokeStyle = P.bg; ctx.lineWidth = 5; ctx.stroke(); // 점이 빽빽해도 점선이 보이게 바탕을 비운다
          ctx.strokeStyle = P.text; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]); ctx.stroke();
          ctx.restore();
        }
        const o = last();
        ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = VZ.font(12, false);
        if (!o) { ctx.fillStyle = P.dim; ctx.fillText("평면을 누르면 그 자리에서 궤도가 시작됩니다", b.x, 12); return; }
        const col = colorOf(o, P, C), at = (i) => [b.x + (o.pts[2 * i] / 65536) * b.w, b.y + b.h - (o.pts[2 * i + 1] / 65536) * b.h];
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(b.x + 4, 12, 4, 0, 7); ctx.fill();
        ctx.fillStyle = P.text; ctx.fillText(`마지막 궤도 (${num(o.th0, 3)}, ${num(o.p0, 3)})` + (o.n ? `, 지수 ${lamF(o.s / o.n)}` : ""), b.x + 13, 12);
        const disc = ([x, y], r, fill, line) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.stroke(); };
        if (o.slow && o.n < o.goal) disc(at(o.n), 4.5, col, P.text);
        disc(at(0), 5.5, P.bg, col);
        if (st.num) {
          const m = Math.min(6, o.n), pts = Array.from({ length: m + 1 }, (_, i) => at(i)), same = m === 6 && Math.hypot(pts[6][0] - pts[0][0], pts[6][1] - pts[0][1]) < 15;
          const cx = pts.reduce((s, q) => s + q[0], 0) / (m + 1), cy = pts.reduce((s, q) => s + q[1], 0) / (m + 1);
          ctx.font = VZ.font(12, false, 700); ctx.textAlign = "center"; ctx.lineJoin = "round";
          pts.forEach((q, i) => {
            if (i) disc(q, 3.5, col, P.bg);
            if (i === 6 && same) return;
            const t = Math.hypot(q[0] - cx, q[1] - cy) || 1, tx = q[0] + (14 * (q[0] - cx)) / t, ty = q[1] + (14 * (q[1] - cy)) / t, s = i === 0 && same ? "0, 6" : String(i), dx = s.length > 1 ? 8 : 0;
            ctx.strokeStyle = P.bg; ctx.lineWidth = 4; ctx.strokeText(s, tx + dx, ty); ctx.fillStyle = P.text; ctx.fillText(s, tx + dx, ty);
          });
        }
      });
      cv.canvas.style.touchAction = "pan-y"; cv.canvas.style.cursor = "crosshair"; // 손가락으로 쓸면 쪽이 넘어가고, 톡 누르면 궤도가 시작된다
      cv.canvas.setAttribute("role", "img"); cv.canvas.setAttribute("aria-label", "표준 사상의 위상 평면. 누른 점에서 궤도를 시작한다");

      /* ---------------- 판독 */
      const set = S.stats([{ k: "K", label: "차기의 세기 K" }, { k: "tr", label: "(π, 0)의 대각합 2 − K" }, { k: "R", label: "(π, 0)의 잔류 K/4" }, { k: "det", label: "행렬식 (접선 사상의 곱)" }, { k: "n", label: "마지막 궤도의 걸음 수 n" }, { k: "lam", label: "리아푸노프 지수 λ(n)" }, { k: "mx", label: "접지 않은 |p|의 최댓값" }, { k: "nu", label: "잰 둘레 회전수" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(140px, 22%), 1fr))";
      S.el.querySelectorAll(".stat").forEach((d) => (d.style.alignContent = "start"));
      const line = (s) => `<small style="display:block;margin:0;font-family:var(--font)">${s}</small>`;
      function stats() {
        const K = st.K, o = last();
        set("K", String(K) + line(K >= 4 ? "ln(K/2) = " + num(Math.log(K / 2), 3) : (K === 0.9716 ? "마지막 곡선이 깨지는 값 K<sub>c</sub> 언저리" : (K < KC ? "&lt;" : "&gt;") + " K<sub>c</sub> ≈ 0.9716")));
        set("tr", num(2 - K, 4) + line(K > 0 && K < 4 ? "타원 고정점" : K > 4 ? "쌍곡 고정점" : "경계"));
        set("R", num(K / 4, 4) + line(K > 0 && K < 4 ? "이론 둘레 회전수 " + (Math.asin(Math.sqrt(K) / 2) / PI).toFixed(4) : "둘레 회전수 없음"));
        if (!o || !o.n) { ["det", "n", "lam", "mx", "nu"].forEach((k) => set(k, "—" + line("&nbsp;"))); return; }
        const h = o.hist.filter((q) => q[0] * 10 <= o.n).pop();
        set("det", o.det.toFixed(9) + line("넓이를 지키면 1"));
        set("n", big(o.n) + line(`처음 점 (${num(o.th0, 3)}, ${num(o.p0, 3)})`));
        set("lam", lamF(o.s / o.n) + line(h ? `n = ${big(h[0])}에서 ${lamF(h[1])}` : "&nbsp;"));
        set("mx", (o.mx < 1000 ? o.mx.toFixed(2) : big(Math.round(o.mx))) + line("2π의 " + (o.mx / TAU < 100 ? (o.mx / TAU).toFixed(2) : big(Math.round(o.mx / TAU))) + "배"));
        set("nu", o.isl && o.n >= 100 && K > 0 && isFinite(o.w) ? (o.w / TAU / o.n).toFixed(4) + line("(π, 0) 둘레, 걸음마다") : "—" + line(o.n >= 100 ? "(π, 0)의 섬 밖" : "&nbsp;"));
      }
      const refresh = () => { stats(); cv.redraw(); };

      /* ---------------- 조절 */
      function scene(k) {
        orbs = []; made = 0; st.K = Number(k);
        (SCENES[k] || []).forEach(([t, p, g]) => add(t, p, N1, { gold: !!g }));
        repaint();
      }
      function setK(K) { st.K = K; orbs.forEach((o) => { o.slow = false; reset(o); }); repaint(); refresh(); upBtn(); }
      const cK = S.range({ label: "차기의 세기 K", min: 0, max: 7, step: 0.01, value: st.K, fmt: (v) => (Math.abs(v - st.K) < 0.005 ? String(st.K) : v.toFixed(2)), onInput: (v) => { seg.set("", false); setK(v); } });
      const seg = S.seg({ label: "미리 놓인 K와 궤도", options: [["0.5", "0.5"], ["0.9716", "0.9716"], ["1", "1"], ["2", "2"], ["4", "4"], ["6.2832", "6.2832"]], value: first[0], onChange: (v) => { scene(v); cK.set(st.K, false); cN.set(v === "1", false); st.num = v === "1"; refresh(); upBtn(); } });
      const sg = S.controls.querySelector(".seg");
      sg.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr)"; sg.querySelectorAll("button").forEach((b) => (b.style.minHeight = "38px"));
      S.check({ label: "공명의 분리선(진자 어림) 겹쳐 보기", value: st.sep, onChange: (v) => { st.sep = v; cv.redraw(); } });
      const cN = S.check({ label: "마지막 궤도의 처음 여섯 걸음에 번호", value: st.num, onChange: (v) => { st.num = v; cv.redraw(); } });
      const more = S.button("마지막 궤도 10배 더", () => {
        const o = last(); if (!o) return;
        o.goal = Math.min(NMAX, o.goal * 10); o.slow = false;
        const q = new Uint16Array(2 * o.goal + 2); q.set(o.pts.subarray(0, 2 * o.n + 2)); o.pts = q;
        upBtn(); wake();
      }, { primary: true });
      S.button("격자로 뿌리기", () => {
        orbs = []; made = 0;
        for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) add((TAU * (i + 0.37)) / 6, -PI + (TAU * (j + 0.43)) / 8, NGRID);
        repaint(); refresh(); upBtn();
      });
      S.button("지우기", () => { orbs = []; made = 0; repaint(); refresh(); upBtn(); });
      const upBtn = () => { const o = last(); more.disabled = !o || o.goal >= NMAX; };
      S.controls.querySelectorAll(".ctrl-row .btn").forEach((b) => (b.style.minHeight = "40px"));
      cv.canvas.addEventListener("click", (e) => {
        if (!geo) return;
        const r = cv.canvas.getBoundingClientRect(), b = geo.box, x = e.clientX - r.left, y = e.clientY - r.top;
        if (x < b.x || x >= b.x + b.w || y <= b.y || y > b.y + b.h) return;
        const o = last(); if (o) o.slow = false;
        add(geo.iX(x), geo.iY(y), N1, { slow: true });
        wake(); refresh(); upBtn();
      });

      VZ.onTheme(repaint);
      scene(first[0]); upBtn(); stats();
      // 계산과 점 찍기를 프레임마다 8 ms씩 나눈다. 할 일이 없으면 멈춘다. 방금 누른 궤도만 처음에 천천히 보인다
      lp = S.loop(() => {
        if (!busy()) { lp.stop(); return; }
        const P = VZ.palette(), C = colors(P), t0 = performance.now();
        orbs.forEach((o) => (o.quota = o.slow ? 1 + Math.floor(o.n * 0.06) : Infinity));
        for (let any = true; any && performance.now() - t0 < 8; ) {
          any = false;
          for (const o of orbs) {
            const m = Math.min(500, o.goal - o.n, o.quota);
            if (m > 0) { run(o, m); o.quota -= m; any = true; }
            if (bctx && o.painted <= o.n) { paint(o, 1000, C, P); any = true; }
            if (performance.now() - t0 >= 8) break;
          }
        }
        refresh();
      });
    },
  });

  /* ======================================================================
     22-2. 헤논-하일스 계의 단면
     ====================================================================== */
  /* ------------------------------------------------------------ 헤논-하일스 계의 푸앵카레 단면 */
  // 4차 심플렉틱(요시다) 걸음. 상태 s = [x, y, px, py, 접벡터(δx, δy, δpx, δpy)]
  const HH = (() => {
    const H = 0.025, PER = 40, c1 = 1 / (2 - Math.cbrt(2)), c0 = 1 - 2 * c1; // PER걸음 = 시간 1
    const D = [c1, c0, c1], K = [c1 / 2, (c1 + c0) / 2, (c1 + c0) / 2, c1 / 2];
    const energy = (x, y, px, py) => (px * px + py * py + x * x + y * y) / 2 + x * x * y - (y * y * y) / 3;
    const px2 = (E, y, py) => 2 * E - py * py - y * y + (2 * y * y * y) / 3;
    const make = (E, y, py) => ({ E, y0: y, py0: py, s: Float64Array.of(0, y, Math.sqrt(Math.max(0, px2(E, y, py))), py, 1, 0, 0, 0), k: 0, log: 0, err: 0, pts: [y, py], dead: false });
    // 걸음 [0, H] 안에서 x = 0이 되는 때를 찾는다. 헛디디면 이분한다. 직선 보간을 쓰지 않고 같은 적분기를 s만큼 돌린다
    function cross(x0, y0, p0, q0, guess) {
      let lo = 0, hi = H, s = guess, x, y, p, q;
      for (let it = 0; it < 40; it++) {
        x = x0; y = y0; p = p0; q = q0;
        for (let i = 0; i < 4; i++) {
          const k = K[i] * s; p -= k * (x + 2 * x * y); q -= k * (y + x * x - y * y);
          if (i < 3) { x += D[i] * s * p; y += D[i] * s * q; }
        }
        if (Math.abs(x) < 1e-14) break;
        if (x < 0) lo = s; else hi = s;
        s -= x / p;
        if (!(s > lo && s < hi)) s = (lo + hi) / 2;
      }
      return [y, q];
    }
    /** n걸음 나아간다. 단면을 지나면 o.pts에 (y, py)를 붙인다 */
    function run(o, n) {
      let [x, y, p, q, a, b, c, d] = o.s;
      for (let j = 0; j < n && !o.dead; j++) {
        const x0 = x, y0 = y, p0 = p, q0 = q;
        for (let i = 0; i < 4; i++) {
          const k = K[i] * H;
          c -= k * (a + 2 * (y * a + x * b)); d -= k * (b + 2 * (x * a - y * b));
          p -= k * (x + 2 * x * y); q -= k * (y + x * x - y * y);
          if (i < 3) { const h = D[i] * H; x += h * p; y += h * q; a += h * c; b += h * d; }
        }
        if (x0 < 0 && x >= 0) { const z = cross(x0, y0, p0, q0, (H * -x0) / (x - x0)); o.pts.push(z[0], z[1]); }
        if (++o.k % PER === 0) { // 시간 1마다 접벡터를 길이 1로
          const g = Math.sqrt(a * a + b * b + c * c + d * d); o.log += Math.log(g); a /= g; b /= g; c /= g; d /= g;
          o.err = Math.max(o.err, Math.abs(energy(x, y, p, q) / o.E - 1));
          if (!(x * x + y * y < 1.02)) o.dead = true; // E = 1/6에서 반올림만큼 열린 안장점으로 새어 나간 궤도
        }
      }
      o.s[0] = x; o.s[1] = y; o.s[2] = p; o.s[3] = q; o.s[4] = a; o.s[5] = b; o.s[6] = c; o.s[7] = d;
    }
    /** ½r² + ⅓σr³ = E의 가장 작은 양의 근. E ≤ 1/6, |σ| ≤ 1이면 [0, 1] 안에 있고 그 안에서 단조롭다 */
    const radius = (sg, E) => { let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const r = (lo + hi) / 2; if (r * r * (0.5 + (sg * r) / 3) < E) lo = r; else hi = r; } return (lo + hi) / 2; };
    // 그림 11-2의 시작점. sel은 왼쪽에 그릴 궤도
    const SEED = [
      { E: 1 / 12, sel: 2, at: [[-0.33, 0], [-0.25, 0], [-0.13, 0], [0, 0], [0.08, 0], [0.17, 0], [0, 0.33], [0, 0.23], [0, -0.33], [0, -0.23]] },
      { E: 1 / 8, sel: 9, at: [[-0.36, 0], [-0.34, 0], [0, 0.44], [0, 0.385], [0.02, 0], [0.12, 0], [0.22, 0], [0.06, 0.24], [0.06, -0.24], [-0.25, 0.1]] },
      { E: 1 / 6, sel: 0, at: [[-0.3, 0], [0.1, 0], [0.2, 0], [0.13, 0]] },
    ];
    const ok = (E, y, py) => y < 1 && px2(E, y, py) >= 0;
    /** 다른 에너지에서는 가까운 것을 √E에 비례해 줄이거나 늘린다 */
    const seeds = (E) => {
      const S = SEED.reduce((a, b) => (Math.abs(Math.log(b.E / E)) < Math.abs(Math.log(a.E / E)) ? b : a)), f = Math.abs(S.E / E - 1) < 1e-9 ? 1 : Math.sqrt(E / S.E);
      return { sel: S.sel, at: S.at.map((q) => q.map((v) => Math.round(v * f * 1000) / 1000)).filter((q) => ok(E, q[0], q[1])) };
    };
    return { H, PER, run, make, radius, seeds, ok };
  })();

  Lab.register({
    id: "henon-heiles-section", field: "phys", thumb: "scatter", layout: "stack",
    title: "헤논-하일스 계의 푸앵카레 단면",
    desc: "궤도를 한 면으로 썰어, 에너지가 커질 때 곡선이 점의 바다로 바뀌는 모습을 봅니다.",
    tags: ["고전역학", "혼돈", "푸앵카레 단면", "리아푸노프 지수"],
    note: "해볼 것: 에너지를 1/12, 1/8, 1/6로 바꾸며 오른쪽 단면을 견주어 봅니다. 1/12에서는 시작점 열 개가 모두 곡선을 그리고, 1/8에서는 곡선들 사이를 궤도 10 하나가 메우며, 1/6에서는 작은 섬 둘만 남습니다. 1/6에서 왼쪽에 그릴 궤도를 1에서 2로 바꾸면 리아푸노프 지수가 0.13 안팎에서 0으로 떨어집니다. 단면의 빈 곳을 누르면 그 점에서 새 궤도가 출발하니, 섬의 안과 밖을 눌러 봅니다. 점이 흩어지는 동안에도 에너지의 상대 오차는 10⁻⁷보다 작으므로 번짐은 계산 오차가 아닙니다.",
    mount(S) {
      const NMAX = 2500, CAP = 24, TRAIL = 1200, RATE = 600, SLOW = 5; // 궤도당 점, 궤도 수, 꼬리의 점(2걸음마다, 시간 60), 시간/초(오른쪽, 왼쪽)
      const PRE = { "1/12": 50, "1/8": 75, "1/6": 100 }; // E = n/600
      const num = (x, d) => { const s = x.toFixed(d); return (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−"); };
      const sup = (v) => String(v).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
      const sci = (x) => { if (!(x > 0)) return "0"; let e = Math.floor(Math.log10(x)), m = (x / 10 ** e).toFixed(1); if (m === "10.0") { m = "1.0"; e++; } return m + "×10" + sup(e); };
      const st = { n: PRE[S.el.dataset.preset] || 50, orb: [], sel: null, serial: 0, slow: 0 };
      const E = () => st.n / 600;
      const colors = () => { const P = VZ.palette(); return VZ.cat.map((c) => VZ.mix(c, P.text, 0.22)); };

      /* ---- 그림. 바뀌지 않는 것과 쌓인 점은 따로 둔 판에 그려 두고, 매 장면에는 판을 옮긴 뒤 움직이는 것만 그린다 */
      const layer = () => { const c = document.createElement("canvas"); return { c, ctx: c.getContext("2d"), dirty: true, C: null }; };
      const L1 = layer(), L2 = layer();
      const paint = (L, v, fn) => {
        if (L.dirty || L.c.width !== v.canvas.width || L.c.height !== v.canvas.height) {
          L.c.width = v.canvas.width; L.c.height = v.canvas.height; L.dirty = false;
          L.ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0); L.ctx.fillStyle = VZ.color("canvas-bg"); L.ctx.fillRect(0, 0, v.w, v.h);
          L.C = fn(L.ctx, v.w, v.h); L.col = colors(); L.text = VZ.color("text"); L.bg = VZ.color("canvas-bg");
          st.orb.forEach((o) => { o.drawn = 0; });
        }
        v.ctx.drawImage(L.c, 0, 0, v.w, v.h);
      };
      const loopPath = (ctx, C, f) => { ctx.beginPath(); for (let i = 0; i <= 360; i++) { const q = f((i / 360) * TAU); ctx.lineTo(C.X(q[0]), C.Y(q[1])); } ctx.closePath(); ctx.stroke(); };
      const ital = (ctx, s, sub, x, y, col) => { ctx.fillStyle = col; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = "italic " + VZ.font(14, false); ctx.fillText(s, x, y); if (sub) { const w = ctx.measureText(s).width; ctx.font = "italic " + VZ.font(10, false); ctx.fillText(sub, x + w, y + 5); } };
      const [left, right] = S.split(2), O = { aspect: 0.88, minHeight: 270, maxHeight: 430 }, M = { l: 42, r: 12, t: 28, b: 38 };
      const tick = (v) => String(v).replace("-", "−");
      const v1 = S.canvas({ ...O, parent: left }, (ctx, w, h) => {
        paint(L1, v1, (g) => {
          const P = VZ.palette(), bw = w - M.l - M.r, bh = h - M.t - M.b, u = Math.max(2.1 / bw, 1.72 / bh); // 가로세로 눈금이 같게
          const C = VZ.chart(g, null, { x: [(-u * bw) / 2, (u * bw) / 2], y: [0.25 - (u * bh) / 2, 0.25 + (u * bh) / 2], margin: M, title: "(가) 궤도 — 최근 구간", xLabel: " ", xTicks: [-1, -0.5, 0, 0.5, 1], yTicks: [-0.5, 0, 0.5, 1], xFmt: tick, yFmt: tick, vlines: [{ x: 0, color: P.dim, dash: [2, 3], width: 1.4 }] });
          ital(g, "x", "", C.box.x + C.box.w / 2 - 4, h - 10, P.text); ital(g, "y", "", 8, C.Y(0.25), P.text);
          const pol = (e) => (t) => { const r = HH.radius(Math.sin(3 * t), e); return [r * Math.cos(t), r * Math.sin(t)]; };
          g.lineWidth = 1.3; g.strokeStyle = P.faint; g.setLineDash([5, 4]); loopPath(g, C, pol(1 / 6)); g.setLineDash([]);
          g.lineWidth = 1.8; g.strokeStyle = P.text; loopPath(g, C, pol(E()));
          return C;
        });
        const o = st.sel, T = o && o.tr;
        if (!T) return;
        const C = L1.C, col = L1.col[o.ci], m = Math.min(T.n, TRAIL), B = 8, per = Math.ceil(m / B);
        ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.lineJoin = "round";
        for (let b = 0; b < B; b++) { // 오래된 쪽부터 옅게
          const i0 = T.n - m + b * per, i1 = Math.min(T.n - 1, i0 + per);
          ctx.globalAlpha = 0.2 + (0.8 * (b + 1)) / B; ctx.beginPath();
          for (let i = i0; i <= i1; i++) { const k = (i % TRAIL) * 2; ctx.lineTo(C.X(T.buf[k]), C.Y(T.buf[k + 1])); }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        // 단면을 지난 자리
        ctx.fillStyle = L1.text;
        T.mark.forEach((q) => { ctx.beginPath(); ctx.arc(C.X(0), C.Y(q[0]), 2.6, 0, TAU); ctx.fill(); });
        ctx.fillStyle = col; ctx.strokeStyle = L1.bg; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C.X(T.o.s[0]), C.Y(T.o.s[1]), 5.5, 0, TAU); ctx.fill(); ctx.stroke();
      });
      const v2 = S.canvas({ ...O, parent: right }, (ctx, w, h) => {
        paint(L2, v2, (g) => {
          const P = VZ.palette();
          const C = VZ.chart(g, null, { x: [-0.61, 1.07], y: [-0.635, 0.635], margin: M, title: "(나) 단면 x = 0, pₓ > 0", xLabel: " ", xTicks: [-0.5, 0, 0.5, 1], yTicks: [-0.5, 0, 0.5], xFmt: tick, yFmt: tick });
          ital(g, "y", "", C.box.x + C.box.w / 2 - 4, h - 10, P.text); ital(g, "p", "y", 8, C.Y(0.25), P.text);
          g.lineWidth = 1.8; g.strokeStyle = P.text;
          loopPath(g, C, (t) => { const r = HH.radius(-(Math.cos(t) ** 3), E()); return [r * Math.cos(t), r * Math.sin(t)]; });
          return C;
        });
        addPts(); ctx.drawImage(L2.c, 0, 0, w, h);
        const o = st.sel, T = o && o.tr;
        if (!T) return;
        // 왼쪽 궤도가 방금 찍은 점에 고리를 두른다
        const C = L2.C, q = T.o.pts, k = q.length - 2;
        ctx.fillStyle = L2.col[o.ci]; ctx.strokeStyle = L2.text; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(C.X(q[k]), C.Y(q[k + 1]), 5.5, 0, TAU); ctx.fill(); ctx.stroke();
      });
      // 새로 생긴 점만 판에 보탠다
      function addPts() {
        const g = L2.ctx, C = L2.C;
        st.orb.forEach((o) => {
          const r = o === st.sel ? 2.1 : 1.6, p = o.pts; g.fillStyle = L2.col[o.ci];
          for (let i = o.drawn; i < p.length; i += 2) g.fillRect(C.X(p[i]) - r / 2, C.Y(p[i + 1]) - r / 2, r, r);
          o.drawn = p.length;
        });
      }
      const draw = () => { v1.redraw(); v2.redraw(); read(); };
      [v1, v2].forEach((v) => { v.canvas.style.touchAction = "pan-y"; }); // 손가락으로 쓸면 화면이 넘어가고, 누를 때만 궤도가 생긴다
      v2.canvas.style.cursor = "crosshair";
      S.onTheme(() => { L1.dirty = L2.dirty = true; draw(); });

      /* ---- 안내 글 */
      right.style.position = "relative";
      const hint = document.createElement("span"); hint.className = "hint"; hint.setAttribute("aria-live", "polite");
      Object.assign(hint.style, { top: "30px", right: "14px", bottom: "auto" }); right.appendChild(hint);
      let hintT = 0;
      const say = (s) => { clearTimeout(hintT); hint.textContent = s || "누른 점에서 궤도 시작"; hint.style.color = s ? "var(--bad)" : ""; if (s) hintT = setTimeout(() => say(""), 2200); };
      say("");

      /* ---- 궤도 */
      const tracer = (o) => { // 왼쪽에 천천히 그리는 짝. 같은 걸음이라 오른쪽의 점과 똑같은 점을 차례로 찍는다
        const T = { o: HH.make(o.E, o.y0, o.py0), buf: new Float32Array(TRAIL * 2), n: 1, mark: [[o.y0, 1]] };
        T.buf[1] = o.y0;
        return T;
      };
      const trace = (T, t) => {
        for (let j = Math.round((t * HH.PER) / 2); j > 0 && !T.o.dead; j--) {
          const c = T.o.pts.length; HH.run(T.o, 2);
          const k = (T.n++ % TRAIL) * 2; T.buf[k] = T.o.s[0]; T.buf[k + 1] = T.o.s[1];
          if (T.o.pts.length > c) T.mark.push([T.o.pts[c], T.n]);
        }
        T.mark = T.mark.filter((q) => q[1] > T.n - TRAIL);
      };
      const live = (o) => !o.dead && o.pts.length < 2 * NMAX;
      const add = (y, py, auto) => { const o = HH.make(E(), y, py); Object.assign(o, { auto, ci: st.serial++ % VZ.cat.length, drawn: 0 }); st.orb.push(o); return o; };
      const choose = (o, warm) => { st.sel = o || null; st.orb.forEach((q) => { if (q !== o) q.tr = null; }); if (o && !o.tr) { o.tr = tracer(o); if (warm) trace(o.tr, 45); } L2.dirty = true; st.slow = 0; list(); };
      // 궤도마다 시간 t만큼. 한 장면에 ms밀리초를 넘기지 않고, 넘기면 남은 몫은 버린다
      function grow(t, ms) {
        const t0 = performance.now();
        for (let left = Math.round(t * HH.PER); left > 0; left -= 400) for (const o of st.orb) if (live(o)) { HH.run(o, Math.min(400, left)); if (performance.now() - t0 > ms) return; }
      }
      const pos = (o) => "(" + num(o.y0, 3) + ", " + num(o.py0, 3) + ")";
      function list() {
        cSel.el.innerHTML = st.orb.length ? st.orb.map((o, i) => `<option value="${i}">궤도 ${i + 1}: ${pos(o)}</option>`).join("") : "<option>없음</option>";
        cSel.el.disabled = !st.orb.length; if (st.sel) cSel.el.value = st.orb.indexOf(st.sel);
      }
      function many() { st.orb = []; st.serial = 0; const s = HH.seeds(E()); s.at.forEach((q) => add(q[0], q[1], true)); go(st.orb[Math.min(s.sel, st.orb.length - 1)]); }
      function go(sel) { grow(500, 14); choose(sel, true); play(true); draw(); }
      // 에너지가 바뀌면 처음부터. 직접 누른 시작점은 허용 영역 안에 있으면 남긴다
      function energy(n) {
        st.n = n; L1.dirty = L2.dirty = true; cPre.set(Object.keys(PRE).find((k) => PRE[k] === n) || "", false);
        const auto = st.orb.some((o) => o.auto), mine = st.orb.filter((o) => !o.auto), keep = mine.filter((o) => HH.ok(E(), o.y0, o.py0));
        st.orb = []; st.serial = 0;
        const s = HH.seeds(E()); if (auto) s.at.forEach((q) => add(q[0], q[1], true));
        keep.forEach((o) => add(o.y0, o.py0, false));
        if (keep.length < mine.length) say("영역 밖이 된 시작점 " + (mine.length - keep.length) + "개를 뺐습니다");
        go(st.orb[auto ? Math.min(s.sel, st.orb.length - 1) : st.orb.length - 1]);
      }
      v2.canvas.addEventListener("click", (e) => {
        const b = v2.canvas.getBoundingClientRect(), C = L2.C; if (!C) return;
        const r3 = (v) => Math.round(v * 1000) / 1000, y = r3(C.iX(e.clientX - b.left)), py = r3(C.iY(e.clientY - b.top));
        if (!HH.ok(E(), y, py)) return say("허용 영역 밖입니다");
        if (st.orb.length >= CAP) return say("궤도는 " + CAP + "개까지입니다. 지우고 다시 누르세요");
        say(""); choose(add(y, py, false), false); play(true); draw();
      });

      /* ---- 조절과 판독 */
      S.legend([{ label: "경계 (가) V = E, (나) p<sub>x</sub> = 0", color: (P) => P.text }, { label: "(가) 탈출 에너지 1/6의 등고선", color: (P) => P.faint, dash: true }, { label: "(가) 단면을 지난 자리 · (나) 고리는 그 마지막 점", color: (P) => P.text, dot: true }]);
      const cPre = S.seg({ label: "에너지 프리셋", options: [["1/12", "E = 1/12"], ["1/8", "E = 1/8"], ["1/6", "E = 1/6"]], value: "", onChange: (v) => { cE.set(PRE[v], false); energy(PRE[v]); } });
      const cE = S.range({ label: "에너지 E (탈출 에너지 1/6까지)", min: 12, max: 100, step: 1, value: st.n, fmt: (v) => (v / 600).toFixed(4), onInput: energy });
      const cSel = S.select({ label: "<span>왼쪽에 그릴 궤도와 시작점 (y, p<sub>y</sub>)</span>", options: [], onChange: (v) => { choose(st.orb[+v], true); draw(); } });
      S.button("여러 점에서 시작", many, { primary: true });
      S.button("지우기", () => { st.orb = []; st.serial = 0; choose(null); draw(); });
      const bPlay = S.button("멈춤", () => { play(!lp.running); });
      bPlay.parentElement.style.gridColumn = "1 / -1";
      S.controls.querySelectorAll(".seg button").forEach((b) => { b.style.minHeight = "36px"; });
      const play = (on) => { bPlay.textContent = on ? "멈춤" : "재생"; if (on) lp.start(); else lp.stop(); };
      const set = S.stats([{ k: "E", label: "에너지 E" }, { k: "n", label: "단면의 점 (모든 궤도)" }, { k: "err", label: "에너지의 상대 오차 (최대)" }, { k: "lam", label: "리아푸노프 지수 (고른 궤도)" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(22%, min(48%, (640px - 100%) * 999)), 1fr))";
      function read() {
        const o = st.sel, t = o ? o.k / HH.PER : 0;
        set("E", E().toFixed(4)); set("n", st.orb.reduce((a, q) => a + q.pts.length / 2, 0) + (st.orb.length ? " <small>궤도 " + st.orb.length + "개</small>" : ""));
        set("err", st.orb.length && t >= 1 ? sci(Math.max(...st.orb.map((q) => q.err))) : "—");
        set("lam", t >= 50 ? num(o.log / t, 3) + " <small>t = " + Math.round(t) + "</small>" : "—");
      }
      const lp = S.loop((dt) => {
        if (!st.orb.length) return;
        grow(RATE * dt, 7);
        if (st.sel) { st.slow += SLOW * dt; const t = Math.floor(st.slow * 20) / 20; st.slow -= t; trace(st.sel.tr, t); }
        draw();
      });
      cPre.set(Object.keys(PRE).find((k) => PRE[k] === st.n) || "", false);
      many();
    },
  });

  /* ======================================================================
     22-3. 무거운 대칭 팽이
     ====================================================================== */
  /* ------------------------------------------------------------ 무거운 대칭 팽이 (symmetric-top)
     단위 I₁ = Mgl = 1. 자취는 sinθ로 나누지 않도록 축의 단위 벡터 n과 각운동량 L로 적분한다.
       ṅ = L × n,  L̇ = ẑ × n   (L_z = p_φ, L·n = p_ψ. 본문의 θ 방정식과 φ̇ 식을 벡터로 쓴 것)
     장동의 범위·주기·평균 세차는 적분하지 않고 3차식의 근과 완전 타원 적분에서 얻는다. */
  const TOP = (() => {
    const RAD = Math.PI / 180;
    const f = (y) => [y[4] * y[2] - y[5] * y[1], y[5] * y[0] - y[3] * y[2], y[3] * y[1] - y[4] * y[0], -y[1], y[0], 0];
    const start = (p, th0, w0) => { const s = Math.sin(th0 * RAD), c = Math.cos(th0 * RAD); return [s, 0, c, p * s - w0 * c * s, 0, w0 * s * s + p * c]; };
    const energy = (y) => { const d = f(y); return 0.5 * (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) + y[2]; };
    /** 불리르슈의 완전 타원 적분 ∫₀^{π/2} (a cos² + b sin²) / [(cos² + p sin²)√(cos² + kc² sin²)] dβ (p > 0) */
    function cel(kc, p, a, b) {
      let k = Math.abs(kc), e = k, em = 1, g;
      p = Math.sqrt(p); b /= p;
      for (let i = 0; i < 40; i++) {
        const a0 = a; a += b / p; g = e / p; b = 2 * (b + a0 * g); p += g;
        g = em; em += k;
        if (Math.abs(g - k) <= g * 1e-9) break;
        k = 2 * Math.sqrt(e); e = k * em;
      }
      return ((Math.PI / 2) * (b + a * em)) / (em * (em + p));
    }
    /** θ̇ = 0으로 출발한 운동. p: p_ψ, th0: 도, w0: 처음의 φ̇ */
    function solve(p, th0, w0) {
      const s0 = Math.sin(th0 * RAD), u0 = Math.cos(th0 * RAD), pf = w0 * s0 * s0 + p * u0, E = 0.5 * w0 * w0 * s0 * s0 + u0;
      // u̇² = 2(E′ − u)(1 − u²) − (p_φ − p_ψu)²은 u₀을 근으로 가진다. 나머지 2차식 2u² + bu + c의 근
      const b = 2 * u0 - 2 * E - p * p, c = b * u0 + 2 * pf * p - 2;
      const u3 = Math.max(1, (-b + Math.sqrt(Math.max(0, b * b - 8 * c))) / 4), ub = VZ.clamp(c / (2 * u3), -1, 1);
      const u1 = Math.min(u0, ub), u2 = Math.max(u0, ub), r = { p, th0, w0, pf, E, u1, u2, u3 };
      r.lo = Math.acos(u2) / RAD; r.hi = Math.acos(u1) / RAD; // 위쪽 끝(작은 각), 아래쪽 끝
      const disc = p * p - 4 * u0, q = Math.sqrt(Math.max(0, disc));
      r.slow = disc >= 0 && p + q > 0 ? 2 / (p + q) : NaN;                       // u₀φ̇² − p_ψφ̇ + 1 = 0
      r.fast = disc >= 0 && Math.abs(u0) > 1e-12 && Math.abs(p + q) > 0 ? (p + q) / (2 * u0) : NaN;
      if (r.hi - r.lo < 1e-6) return Object.assign(r, { kind: "steady", T: NaN, W: w0 });
      const kc2 = (u3 - u2) / (u3 - u1), A = 4 / Math.sqrt(2 * (u3 - u1)), top = 1 - u2 < 1e-12, bottom = 1 + u1 < 1e-12;
      if (kc2 < 1e-11) return Object.assign(r, { kind: "asym", T: Infinity, W: NaN });
      const kc = Math.sqrt(kc2);
      r.T = A * cel(kc, 1, 1, 1);
      if (top || bottom) return Object.assign(r, { kind: top ? "top" : "bottom", W: NaN });
      // φ̇ = (p_φ − p_ψ)/[2(1 − u)] + (p_φ + p_ψ)/[2(1 + u)], u = u₁cos²β + u₂sin²β
      r.W = (A * (((pf - p) / (2 * (1 - u1))) * cel(kc, (1 - u2) / (1 - u1), 1, 1) + ((pf + p) / (2 * (1 + u1))) * cel(kc, (1 + u2) / (1 + u1), 1, 1))) / r.T;
      const wb = (pf - p * ub) / (1 - ub * ub), z = (x) => Math.abs(x) < 1e-9;    // 다른 쪽 끝의 φ̇
      r.kind = z(w0) || z(wb) ? "cusp" : w0 * wb < 0 ? "loop" : "wave";
      return r;
    }
    /** V_eff(θ), θ는 도. p_φ − p_ψcosθ를 (p_φ − p_ψ) + 2p_ψsin²(θ/2)로 써서 0° 근처의 자릿수를 지킨다 */
    const V = (r, d) => { const s = Math.sin(d * RAD), h = Math.sin((d * RAD) / 2), a = r.pf - r.p + 2 * r.p * h * h; return (a * a) / (2 * s * s) + Math.cos(d * RAD); };
    return { RAD, f, start, energy, cel, solve, V };
  })();
  Lab.register({
    id: "symmetric-top", field: "phys", thumb: "orbit", layout: "stack",
    title: "무거운 대칭 팽이 — 물결, 첨점, 고리",
    desc: "팽이 축의 끝이 구면에 그리는 자취와 유효 퍼텐셜 위의 점을 나란히 봅니다. 처음의 세차 속도 하나가 자취의 모양을 바꿉니다.",
    tags: ["고전역학", "강체", "세차와 장동", "유효 퍼텐셜"],
    note: "해볼 것: 첨점에서 시작해 처음 세차 속도를 0의 양쪽으로 조금씩 옮겨 보세요. 양수이면 물결, 음수이면 고리가 됩니다. '손 계산'을 고르면 장동이 60°와 90° 사이를 오가고 주기는 3.371501, 평균 세차 속도는 0.500000입니다. 거기서 '정상 세차로'를 누르면 처음 세차 속도가 0.585786으로 바뀌고 까딱거림이 사라집니다. 단위는 I₁ = Mgl = 1이고, 구면 위의 회색 점은 수직 방향이며, 장동의 폭이 10°보다 좁으면 오른쪽 그림은 그 둘레만 확대합니다.",
    mount(S) {
      const R2 = Math.SQRT2, PRE = {
        cusp: [4, 60, 0, "첨점: pψ = 4, 가만히 놓기"], wave: [4, 60, 0.12, "물결: pψ = 4, 처음 세차 0.12"], loop: [4, 60, -0.35, "고리: pψ = 4, 처음 세차 −0.35"],
        hand: [2, 60, 0, "손 계산: pψ = 2, 가만히 놓기"], steady: [2, 60, 2 - R2, "정상 세차(느린 쪽): pψ = 2"], steadyfast: [2, 60, 2 + R2, "정상 세차(빠른 쪽): pψ = 2"],
        fast: [10, 60, 0, "빠른 팽이: pψ = 10, 가만히 놓기"], awake: [1.4, 3, 0, "쓰러지는 팽이: pψ = 1.4, θ₀ = 3°"], sleep: [2.6, 3, 0, "잠자는 팽이 언저리: pψ = 2.6, 3°"],
      };
      const key0 = PRE[S.el.dataset.preset] ? S.el.dataset.preset : "cusp", st = { p: PRE[key0][0], th: PRE[key0][1], w: PRE[key0][2] };
      // φ 위의 점. 결합 문자는 글꼴에 따라 옆으로 밀리므로 직접 얹는다
      const DOT = '<span style="position:relative;display:inline-block">φ<span style="position:absolute;left:0;right:0;top:-.5em;text-align:center">·</span></span>';
      const SPEED = 1.5, TMAX = 30, num = (x, d) => { const s = x.toFixed(d); return (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−"); };
      const sup = (n) => String(n).replace(/./g, (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)]);
      const KIND = { wave: "물결", cusp: "첨점", loop: "고리", steady: "정상 세차", top: "꼭대기를 지남", bottom: "바닥을 지남", asym: "꼭대기로 다가가기만 함" };
      let r, y, t, h, span, tr, err, rest, curve, view, queued = false;

      /* ---------------------------------------- 운동 */
      const put = () => { tr.push([y[0], y[1], y[2], t]); err = Math.max(err, Math.abs(TOP.energy(y) - r.E)); };
      function reset() { y = TOP.start(st.p, st.th, st.w); t = 0; tr = []; err = 0; rest = 0; put(); }
      function advance(d) {
        rest += d;
        while (rest >= h) { y = rk4(TOP.f, y, h); t += h; rest -= h; if (Math.round(t / h) % (h < 0.008 ? 2 : 1) === 0) put(); }
        let k = 0; while (k < tr.length && tr[k][3] < t - span) k++;
        if (k > 400) tr.splice(0, k);
      }
      /** 조절이 바뀌면 자취를 한 바퀴쯤(길어야 TMAX) 미리 그려 모양이 바로 보이게 한다 */
      function rebuild() {
        queued = false;
        r = TOP.solve(st.p, st.th, st.w);
        h = Math.min(0.015, 0.05 / Math.max(st.p, 2 * Math.abs(st.w), 1));
        const turn = (0.97 * TAU) / Math.abs(r.W);
        span = Math.min(TMAX, isFinite(turn) ? Math.max(turn, isFinite(r.T) ? 2 * r.T : 0) : 20);
        reset(); potential(); advance(span); stats(); draw();
      }
      const later = () => { if (!queued) { queued = true; requestAnimationFrame(rebuild); } };

      /* ---------------------------------------- 유효 퍼텐셜의 곡선과 축의 범위 */
      function potential() {
        let a = r.lo, b = r.hi;
        if (r.kind !== "steady") for (let i = 0; i < 60; i++) { const m = (b - a) / 3; if (TOP.V(r, a + m || 1e-4) < TOP.V(r, b - m)) b -= m; else a += m; }
        const vmin = Math.min(r.E, TOP.V(r, VZ.clamp((a + b) / 2, 1e-4, 179.9999))), D = r.E - vmin, wid = r.hi - r.lo, zoom = r.kind !== "steady" && wid < 10, mid = (r.lo + r.hi) / 2;
        const x = zoom ? [Math.max(0, mid - 4 * wid), Math.min(180, mid + 4 * wid)] : [0, 180], H = zoom ? 4 * D : Math.max(0.9, 1.1 * D);
        view = { x, y: [vmin - (zoom ? D : 0.35 * H), r.E + H], zoom };
        curve = [];
        for (let i = 0; i <= 720; i++) { const d = VZ.clamp(x[0] + ((x[1] - x[0]) * i) / 720, 0.02, 179.98); curve.push([d, Math.min(TOP.V(r, d), view.y[1] + 20 * (view.y[1] - view.y[0]))]); }
      }

      /* ---------------------------------------- 그림 */
      // 그림 4-5와 같은 방향: 수평에서 58° 위에서 내려다보고, 출발점(φ = 0)이 왼쪽에 온다
      const EL = 58 * TOP.RAD, AZ = 172.6 * TOP.RAD, ce = Math.cos(EL), se = Math.sin(EL), ca = Math.cos(AZ), sa = Math.sin(AZ);
      const proj = (x, yy, z) => { const X = x * ca - yy * sa, B = x * sa + yy * ca; return [X, z * ce + B * se, z * se - B * ce]; }; // 오른쪽, 위, 보는 이 쪽
      const split = S.split(2), O = { aspect: 0.86, minHeight: 260, maxHeight: 350 };
      const c1 = S.canvas({ ...O, parent: split[0] }, (ctx, w, hh) => {
        if (!tr) return;
        const P = VZ.palette(), R = Math.min(w / 2 - 16, (hh - 46) / 2), cx = w / 2, cy = 34 + R, XY = (q) => [cx + R * q[0], cy - R * q[1]];
        /** 구면 위의 곡선. 뒤쪽(보는 이에게서 먼 쪽)은 흐리게 */
        const path = (pts, col, lw, back, dash) => [false, true].forEach((front) => {
          ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.globalAlpha = front ? 1 : back; ctx.setLineDash(dash || []); ctx.beginPath();
          let on = false, prev = null;
          for (const v of pts) { const q = proj(v[0], v[1], v[2]), s = XY(q), ok = q[2] >= 0 === front; if (ok) { if (!on) ctx.moveTo(...(prev || s)); ctx.lineTo(...s); } on = ok; prev = s; }
          ctx.stroke(); ctx.globalAlpha = 1; ctx.setLineDash([]);
        });
        const ring = (d) => { const s = Math.sin(d * TOP.RAD), z = Math.cos(d * TOP.RAD); return Array.from({ length: 121 }, (_, i) => [s * Math.cos((TAU * i) / 120), s * Math.sin((TAU * i) / 120), z]); };
        ctx.lineJoin = "round"; ctx.lineCap = "butt";
        ctx.fillStyle = P.surface; ctx.strokeStyle = P.border; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.stroke();
        path(ring(90), P.border, 1, 0.5);
        path(ring(r.lo), P.dim, 1.2, 0.4, [5, 4]);
        if (r.kind !== "steady") path(ring(r.hi), P.dim, 1.2, 0.4, [5, 4]);
        path(tr.filter((q) => q[3] >= t - span), P.accent, 1.9, 0.3);
        const pole = XY(proj(0, 0, 1)); ctx.fillStyle = P.dim; ctx.beginPath(); ctx.arc(pole[0], pole[1], 3.2, 0, TAU); ctx.fill();
        // 팽이: 고정점(구의 중심)에서 축 끝까지의 선과, 축에 수직인 원판
        const n = [y[0], y[1], y[2]], m = Math.abs(n[2]) < 0.9 ? [-n[1], n[0], 0] : [0, -n[2], n[1]], L = Math.hypot(...m), e = m.map((v) => v / L), g = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]];
        const at = (k) => XY(proj(n[0] * k, n[1] * k, n[2] * k)), tip = at(1), up = proj(...n)[2] >= 0, DC = 0.55, DR = 0.24;
        const stick = (a, b) => { ctx.strokeStyle = P.accent2; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(...at(a)); ctx.lineTo(...at(b)); ctx.stroke(); };
        const disk = () => { ctx.beginPath(); for (let i = 0; i <= 48; i++) { const c = DR * Math.cos((TAU * i) / 48), s = DR * Math.sin((TAU * i) / 48); ctx.lineTo(...XY(proj(DC * n[0] + c * e[0] + s * g[0], DC * n[1] + c * e[1] + s * g[1], DC * n[2] + c * e[2] + s * g[2]))); } ctx.fillStyle = VZ.mix(P.surface, P.accent2, 0.35); ctx.strokeStyle = P.accent2; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.9; ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; };
        if (up) { stick(0, DC); disk(); stick(DC, 1); } else { stick(DC, 1); disk(); stick(0, DC); }
        ctx.fillStyle = P.text; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fill();
        ctx.fillStyle = P.accent2; ctx.strokeStyle = P.bg; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(tip[0], tip[1], 5, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.textBaseline = "top"; ctx.textAlign = "left"; ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.fillText("축 끝의 자취", 12, 6);
        ctx.textAlign = "right"; ctx.fillStyle = P.dim; ctx.font = VZ.font(11); ctx.fillText("t = " + t.toFixed(1), w - 12, 7);
      });
      const c2 = S.canvas({ ...O, parent: split[1] }, (ctx) => {
        if (!curve) return;
        const P = VZ.palette(), dy = view.y[1] - view.y[0], dec = Math.max(0, Math.ceil(-Math.log10(dy)) + 2), th = Math.atan2(Math.hypot(y[0], y[1]), y[2]) / TOP.RAD, v = Math.min(r.E, TOP.V(r, VZ.clamp(th, 1e-4, 179.9999)));
        const C = VZ.chart(ctx, null, { x: view.x, y: view.y, xLabel: "기운 각 θ", title: "유효 퍼텐셜과 에너지" + (view.zoom ? " (확대)" : ""), margin: { l: 20 + 7 * Math.max(3, dec + 1), r: 16, t: 28 },
          xTicks: view.zoom ? null : [0, 60, 90, 120, 180], xFmt: (q) => Number(q.toPrecision(6)) + "°", yFmt: (q) => num(q, dec).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, ""),
          hlines: [{ y: r.E, color: P.faint }], series: [{ data: curve, color: P.accent, width: 2.2 }, { data: [[r.lo, r.E], [r.hi, r.E]], color: P.accent2, width: 3 }] });
        const X = C.X(th), Y = C.Y(r.E), Yv = C.Y(v);
        ctx.fillStyle = P.accent2; [r.lo, r.hi].forEach((q) => ctx.fillRect(C.X(q) - 1.25, Y - 6, 2.5, 12));
        ctx.strokeStyle = P.text; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, Yv); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(X, Yv, 3.5, 0, TAU); ctx.fill();
        ctx.fillStyle = P.accent2; ctx.strokeStyle = P.bg; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X, Y, 5, 0, TAU); ctx.fill(); ctx.stroke();
      });
      const draw = () => { c1.redraw(); c2.redraw(); showErr(); };
      S.legend([{ label: "축 끝의 자취 · V<sub>eff</sub>(θ)", color: (P) => P.accent }, { label: "팽이의 축 · 에너지 E′와 장동의 범위", color: (P) => P.accent2 }, { label: "장동의 위아래 끝", color: (P) => P.dim, dash: true }]);

      /* ---------------------------------------- 판독 */
      const set = S.stats([{ k: "pf", label: "p<sub>φ</sub>" }, { k: "E", label: "에너지 E′" }, { k: "kind", label: "자취의 종류" }, { k: "rng", label: "장동의 범위" }, { k: "T", label: "장동 주기 T<sub>θ</sub>" }, { k: "W", label: "평균 세차 ⟨" + DOT + "⟩" }, { k: "st", label: "이 θ₀의 정상 세차 " + DOT }, { k: "err", label: "적분의 에너지 오차" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(140px, 22%), 1fr))";
      function stats() {
        const deg = (x) => Number(x.toFixed(3)) + "°", s = (x) => "<small>" + x + "</small>";
        set("pf", num(r.pf, 6)); set("E", num(r.E, 6)); set("kind", KIND[r.kind]);
        set("rng", r.kind === "steady" ? deg(r.th0) + " " + s("일정") : deg(r.lo) + "~<wbr>" + deg(r.hi));
        set("T", r.kind === "steady" ? "— " + s("장동 없음") : r.T === Infinity ? "∞" : num(r.T, 6));
        set("W", isFinite(r.W) ? num(r.W, 6) : "— " + s(r.kind === "asym" ? "주기 없음" : "φ가 건너뜀"));
        const ok = [r.slow, r.fast].filter((x) => isFinite(x) && Math.abs(x) < 1e4);
        set("st", ok.length ? ok.map((x) => num(x, Math.abs(x) < 100 ? 4 : 1)).join(", ") : "없음");
        bSteady.disabled = !(Math.abs(r.slow) <= 4); bSteady.style.opacity = bSteady.disabled ? 0.45 : 1;
      }
      const showErr = () => { const k = err > 0 ? Math.floor(Math.log10(err)) : -99; set("err", k < -14 ? "&lt; 10" + sup(-14) : (err / 10 ** k).toFixed(1) + "×10" + sup(k)); };

      /* ---------------------------------------- 조절 */
      let exact = null; // 눈금 사이의 정확한 φ̇₀(정상 세차). 슬라이더를 움직이면 버린다
      const pre = S.select({ label: "고르기", options: [["", "직접 조절"]].concat(Object.keys(PRE).map((k) => [k, PRE[k][3]])), value: key0, onChange: (k) => { if (PRE[k]) { [st.p, st.th, st.w] = PRE[k]; sync(); later(); } } });
      const hand = () => { pre.set("", false); later(); };
      const cP = S.range({ label: "<span>각운동량 p<sub>ψ</sub></span>", min: 0, max: 10, step: 0.1, value: st.p, fmt: (v) => v.toFixed(1), onInput: (v) => { st.p = v; hand(); } });
      const cT = S.range({ label: "처음 기울기 θ₀", min: 2, max: 175, step: 1, value: st.th, fmt: (v) => v.toFixed(0) + "°", onInput: (v) => { st.th = v; hand(); } });
      const cW = S.range({ label: "<span>처음 세차 속도 " + DOT + "₀</span>", min: -2, max: 4, step: 0.01, value: st.w, fmt: (v) => (exact !== null ? num(exact, 6) : num(v, 2)), onInput: (v) => { exact = null; st.w = v; cW.set(v, false); hand(); } });
      Object.assign(pre.el.style, { width: "100%", minWidth: 0 });
      [cP, cT, cW].forEach((c) => { c.el.style.height = "32px"; });
      const sync = () => { exact = Math.abs(st.w * 100 - Math.round(st.w * 100)) > 1e-7 ? st.w : null; cP.set(st.p, false); cT.set(st.th, false); cW.set(st.w, false); };
      const label = () => { play.textContent = lp.running ? "멈춤" : "재생"; };
      const play = S.button("멈춤", () => { lp.toggle(); label(); }, { primary: true });
      S.button("처음부터", () => { reset(); lp.start(); label(); draw(); });
      const bSteady = S.button("정상 세차로", () => { st.w = r.slow; pre.set("", false); sync(); rebuild(); });
      sync(); rebuild();
      const lp = S.loop((dt) => { if (queued) return; advance(dt * SPEED); draw(); });
    },
  });

  /* ======================================================================
     23. 1차원 양자 파속 (퍼짐, 계단, 장벽 터널링, 우물)
     ====================================================================== */
  // ħ = m = 1 단위. 크랭크-니콜슨: (1 + iHΔt/2)ψⁿ⁺¹ = (1 − iHΔt/2)ψⁿ, 양 끝은 ψ = 0.
  // 행렬이 삼중 대각이고 비대각 원소가 상수이므로 토마스 알고리즘으로 푼다. 노름이 정확히 보존된다.
  // 페이지에서 <div data-sim="qm-packet" data-preset="free|step|barrier|well"></div>로 처음 퍼텐셜을 고른다.
  Lab.register({
    id: "qm-packet", field: "phys", thumb: "wave",
    title: "1차원 파속 — 퍼짐, 반사, 터널링",
    desc: "가우스 파속이 자유 공간에서 퍼지고, 계단·장벽·우물 퍼텐셜에서 반사하고 투과하는 모습을 슈뢰딩거 방정식을 직접 풀어 보여 줍니다.",
    tags: ["양자역학", "슈뢰딩거 방정식", "터널링", "파속"],
    note: "ħ = m = 1 단위로 슈뢰딩거 방정식을 크랭크-니콜슨 방법으로 풉니다. 회색 띠가 퍼텐셜, 점선이 파속의 평균 에너지 E₀입니다. 투과 확률은 퍼텐셜 오른쪽, 반사 확률은 왼쪽에 있는 |ψ|²의 넓이입니다. 파속은 여러 에너지가 섞여 있으므로 평면파 공식의 T(E₀)와 조금 다르며, 파속 폭 σ를 키울수록(에너지 퍼짐이 작을수록) 가까워집니다. '자유'에서는 σ를 작게 할수록 빨리 퍼집니다. Δx 옆 괄호는 해석해 σ√(1 + (t/σ²)²)/√2이고, 계산 격자 때문에 오래 지나면 1~2% 작게 나옵니다.",
    mount(S) {
      const pre = ["free", "step", "barrier", "well"].includes(S.el.dataset.preset) ? S.el.dataset.preset : "barrier";
      const st = { pot: pre, E0: pre === "free" ? 1.2 : 1.5, V0: 2, a: 1.5, sig: pre === "free" ? 3 : 6 };
      const N = 3000, L = 300, dx = L / N, dt = 0.05, XP = 150; // 폭 a는 Δx의 정수배로 잡아 장벽 폭이 정확하다
      const re = new Float64Array(N), im = new Float64Array(N), V = new Float64Array(N);
      const cpr = new Float64Array(N), cpi = new Float64Array(N), ivr = new Float64Array(N), ivi = new Float64Array(N);
      const dpr = new Float64Array(N), dpi = new Float64Array(N);
      const br = 0, bi = -dt / (4 * dx * dx); // 비대각 원소 b = −iΔt/4Δx²
      let t = 0, done = false, x0 = 0, rho0 = 0;
      const xs = Array.from({ length: N }, (_, j) => (j + 0.5) * dx);
      const region = () => (st.pot === "free" ? [L, L] : st.pot === "step" ? [XP, L] : [XP, XP + st.a]);
      function setup() {
        const [xa, xb] = region();
        for (let j = 0; j < N; j++) V[j] = st.pot === "free" ? 0 : xs[j] >= xa && xs[j] < xb ? (st.pot === "well" ? -st.V0 : st.V0) : 0;
        // 대각 원소 a_j = 1 + iΔt(1/Δx² + V_j)/2 와 토마스 알고리즘의 앞 단계 계수
        for (let j = 0; j < N; j++) {
          let ar = 1, ai = (dt / 2) * (1 / (dx * dx) + V[j]);
          if (j > 0) { // a_j − b·c'_{j−1}
            const pr = br * cpr[j - 1] - bi * cpi[j - 1], pi = br * cpi[j - 1] + bi * cpr[j - 1];
            ar -= pr; ai -= pi;
          }
          const m2 = ar * ar + ai * ai;
          ivr[j] = ar / m2; ivi[j] = -ai / m2;
          cpr[j] = br * ivr[j] - bi * ivi[j]; cpi[j] = br * ivi[j] + bi * ivr[j];
        }
        // 처음 파속
        const k0 = Math.sqrt(2 * st.E0);
        x0 = st.pot === "free" ? 60 : XP - 4 * st.sig - 20;
        const nrm = Math.pow(Math.PI * st.sig * st.sig, -0.25);
        for (let j = 0; j < N; j++) {
          const g = nrm * Math.exp(-((xs[j] - x0) ** 2) / (2 * st.sig * st.sig));
          re[j] = g * Math.cos(k0 * xs[j]); im[j] = g * Math.sin(k0 * xs[j]);
        }
        rho0 = 1 / (Math.sqrt(Math.PI) * st.sig);
        t = 0; done = false;
      }
      function step() {
        // 오른쪽: r = (1 − iHΔt/2)ψ
        for (let j = 0; j < N; j++) {
          const lr = j > 0 ? re[j - 1] : 0, li = j > 0 ? im[j - 1] : 0, rr = j < N - 1 ? re[j + 1] : 0, ri = j < N - 1 ? im[j + 1] : 0;
          const d = (dt / 2) * (1 / (dx * dx) + V[j]), o = dt / (4 * dx * dx);
          // (1 − i d)ψ_j + i o (ψ_{j+1} + ψ_{j−1})
          const r0 = re[j] + d * im[j] - o * (ri + li), i0 = im[j] - d * re[j] + o * (rr + lr);
          // d'_j = (r_j − b d'_{j−1}) / den_j
          let nr = r0, ni = i0;
          if (j > 0) { nr -= br * dpr[j - 1] - bi * dpi[j - 1]; ni -= br * dpi[j - 1] + bi * dpr[j - 1]; }
          dpr[j] = nr * ivr[j] - ni * ivi[j]; dpi[j] = nr * ivi[j] + ni * ivr[j];
        }
        re[N - 1] = dpr[N - 1]; im[N - 1] = dpi[N - 1];
        for (let j = N - 2; j >= 0; j--) {
          re[j] = dpr[j] - (cpr[j] * re[j + 1] - cpi[j] * im[j + 1]);
          im[j] = dpi[j] - (cpr[j] * im[j + 1] + cpi[j] * re[j + 1]);
        }
        t += dt;
      }
      // 평면파 투과 확률 T(E)
      function Tplane(E) {
        const V0 = st.V0, a = st.a;
        if (st.pot === "free") return 1;
        if (st.pot === "step") { if (E <= V0) return 0; const k = Math.sqrt(2 * E), q = Math.sqrt(2 * (E - V0)); return (4 * k * q) / (k + q) ** 2; }
        if (st.pot === "well") { const q = Math.sqrt(2 * (E + V0)); return 1 / (1 + (V0 * V0 * Math.sin(q * a) ** 2) / (4 * E * (E + V0))); }
        if (Math.abs(E - V0) < 1e-9) return 1 / (1 + (V0 * a * a) / 2);
        if (E < V0) { const kap = Math.sqrt(2 * (V0 - E)); return 1 / (1 + (V0 * V0 * Math.sinh(kap * a) ** 2) / (4 * E * (V0 - E))); }
        const q = Math.sqrt(2 * (E - V0)); return 1 / (1 + (V0 * V0 * Math.sin(q * a) ** 2) / (4 * E * (E - V0)));
      }
      const cv = S.canvas({ aspect: 0.5, minHeight: 230, maxHeight: 360 }, (ctx) => {
        const P = VZ.palette();
        const ymax = 1.3 * rho0, [xa, xb] = region();
        const data = [];
        for (let j = 0; j < N; j += 4) data.push([xs[j], re[j] * re[j] + im[j] * im[j]]);
        const ch = VZ.chart(ctx, null, { x: [0, L], y: [0, ymax], xLabel: "위치 x (ħ = m = 1)", yFmt: (v) => v.toFixed(2), series: [] });
        // 퍼텐셜과 평균 에너지 (같은 눈금: V0 또는 E0 가운데 큰 것이 높이의 75%)
        if (st.pot !== "free") {
          const vs = (0.75 * ymax) / Math.max(st.V0, st.E0);
          ctx.fillStyle = VZ.alpha(P.dim, 0.18);
          const top = st.pot === "well" ? ymax : st.V0 * vs;
          ctx.fillRect(ch.X(xa), ch.Y(top), Math.max(2, ch.X(xb) - ch.X(xa)), ch.Y(0) - ch.Y(top));
          ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "left"; ctx.textBaseline = "bottom";
          ctx.fillText(st.pot === "well" ? "우물 −V₀" : "V₀", ch.X(Math.min(xb, L - 20)) + 4, ch.Y(Math.min(top, ymax)) + (st.pot === "well" ? 14 : -2));
          if (st.pot !== "well") {
            ctx.strokeStyle = P.dim; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2; ctx.beginPath();
            ctx.moveTo(ch.X(0), ch.Y(st.E0 * vs)); ctx.lineTo(ch.X(L), ch.Y(st.E0 * vs)); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillText("E₀", ch.X(4), ch.Y(st.E0 * vs) - 2);
          }
        }
        VZ.chart(ctx, null, { x: [0, L], y: [0, ymax], noGrid: true, xTicks: [], yTicks: [], margin: { b: 40 }, series: [{ data, color: P.accent, width: 2, fill: VZ.alpha(P.accent, 0.18) }] });
      });
      const set = S.stats([{ k: "t", label: "시간 t" }, { k: "R", label: "반사 확률" }, { k: "T", label: "투과 확률" }, { k: "Tp", label: "평면파 공식 T(E₀)" }, { k: "dx", label: "위치 퍼짐 Δx (식)" }]);
      function readout() {
        const [xa, xb] = region();
        let Rl = 0, Tr = 0, n = 0, mx = 0, mx2 = 0;
        for (let j = 0; j < N; j++) {
          const p = (re[j] * re[j] + im[j] * im[j]) * dx;
          n += p; mx += p * xs[j]; mx2 += p * xs[j] * xs[j];
          if (xs[j] < xa) Rl += p; else if (xs[j] >= (st.pot === "step" ? xa : xb)) Tr += p;
        }
        set("t", t.toFixed(1));
        if (st.pot === "free") {
          const dxn = Math.sqrt(Math.max(0, mx2 / n - (mx / n) ** 2));
          const th = (st.sig / Math.SQRT2) * Math.sqrt(1 + (t / (st.sig * st.sig)) ** 2);
          set("R", "—"); set("T", "—"); set("Tp", "—"); set("dx", dxn.toFixed(2) + " <small>(" + th.toFixed(2) + ")</small>");
        } else {
          set("R", (Rl * 100).toFixed(1) + "%"); set("T", (Tr * 100).toFixed(1) + "%"); set("Tp", (Tplane(st.E0) * 100).toFixed(1) + "%"); set("dx", "—");
        }
        // 벽에 닿기 전에 멈춘다 (양 끝 15 단위)
        let edge = 0;
        for (let j = 0; j < N; j++) if (xs[j] < 15 || xs[j] > L - 15) edge += (re[j] * re[j] + im[j] * im[j]) * dx;
        if (edge > 2e-3 && !done) { done = true; lp.stop(); playBtn.textContent = "다시 재생"; }
      }
      // 설정을 바꾸면 처음부터 다시 재생한다
      function restart() { setup(); readout(); cv.redraw(); lp.start(); playBtn.textContent = "멈춤"; }
      S.seg({ label: "퍼텐셜", options: [["free", "자유"], ["step", "계단"], ["barrier", "장벽"], ["well", "우물"]], value: st.pot, onChange: (v) => { st.pot = v; restart(); } });
      S.range({ label: "평균 에너지 E₀", min: 0.2, max: 4, step: 0.05, value: st.E0, fmt: (v) => v.toFixed(2), onInput: (v) => { st.E0 = v; restart(); } });
      S.range({ label: "퍼텐셜 크기 V₀", min: 0.5, max: 4, step: 0.05, value: st.V0, fmt: (v) => v.toFixed(2), onInput: (v) => { st.V0 = v; restart(); } });
      S.range({ label: "폭 a (장벽·우물)", min: 0.4, max: 8, step: 0.1, value: st.a, fmt: (v) => v.toFixed(1), onInput: (v) => { st.a = v; restart(); } });
      S.range({ label: "파속 폭 σ", min: 2, max: 12, step: 0.5, value: st.sig, fmt: (v) => v.toFixed(1), onInput: (v) => { st.sig = v; restart(); } });
      const playBtn = S.button("멈춤", () => { if (done) return restart(); playBtn.textContent = lp.toggle() ? "멈춤" : "재생"; }, { primary: true });
      S.button("처음부터", () => restart());
      setup();
      const lp = S.loop(() => { if (done) return; for (let k = 0; k < 4; k++) step(); readout(); cv.redraw(); });
      readout();
    },
  });
  /* ======================================================================
     24. 스핀 1/2의 블로흐 구 (세차 운동, 자기 공명)
     ====================================================================== */
  // 스핀 1/2의 순수 상태는 블로흐 벡터 n = ⟨σ⟩로 정해진다. H = (ħ/2) ω·σ이면 dn/dt = ω × n이고,
  // ω가 일정하면 n은 ω 둘레로 각 |ω|t만큼 돈다(로드리게스 공식). 그래서 수치 적분 없이 정확하다.
  // 자기 공명은 회전 좌표계의 ω_eff = (Ω₁, 0, Δ)가 일정하므로 같은 공식으로 풀고, 실험실 좌표계는 z축 둘레로 ωt를 더 돌린다.
  // 페이지에서 <div data-sim="qm-spin" data-preset="precess|rabi"></div>로 처음 상황을 고른다.
  Lab.register({
    id: "qm-spin", field: "phys", thumb: "orbit",
    title: "블로흐 구 — 스핀의 세차 운동과 자기 공명",
    desc: "스핀 1/2의 상태를 블로흐 구 위의 점으로 그리고, 정자기장 속 세차 운동과 회전 구동장의 라비 진동을 실험실 좌표계와 회전 좌표계에서 보여 줍니다.",
    tags: ["양자역학", "스핀", "블로흐 구", "자기 공명"],
    note: "해볼 것: '세차 운동'에서 자기장을 기울이면 스핀은 자기장 방향을 축으로 원뿔을 그리고, z축 위 확률은 1 − sin²θ_B까지 내려갔다 돌아옵니다. '자기 공명'에서 Δ = 0이면 실험실 좌표계의 스핀은 빠르게 돌며 북극에서 남극까지 나선을 그립니다. '회전 좌표계로 보기'를 켜면 같은 운동이 x축 둘레의 느린 회전이 됩니다. Δ를 키우면 회전축이 z축 쪽으로 기울어 남극에 닿지 못합니다. 블로흐 벡터를 로드리게스 공식으로 돌린 정확한 해이며, 시간 단위는 세차 운동에서 1/|ω|, 자기 공명에서 1/Ω₁입니다.",
    mount(S) {
      const pre = S.el.dataset.preset === "rabi" ? "rabi" : "precess";
      const st = { mode: pre, tilt: 40, det: 0, w0: 8, rot: false, speed: 1 };
      let t = 0;
      const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      // 로드리게스: m을 단위벡터 n 둘레로 각 a만큼 오른손 방향으로 돌린다
      const rod = (n, a, m) => { const c = Math.cos(a), s = Math.sin(a), nm = dot(n, m), x = crs(n, m); return [0, 1, 2].map((i) => c * m[i] + s * x[i] + (1 - c) * nm * n[i]); };
      const fieldDir = () => { const a = (st.tilt * Math.PI) / 180; return [Math.sin(a), 0, Math.cos(a)]; };
      const omega = () => Math.hypot(st.det, 1);
      const kAxis = () => { const O = omega(); return [1 / O, 0, st.det / O]; };
      // 시각 tt의 블로흐 벡터 (처음 상태는 +z)
      function bloch(tt) {
        if (st.mode === "precess") return rod(fieldDir(), tt, [0, 0, 1]);
        const nr = rod(kAxis(), omega() * tt, [0, 0, 1]);
        if (st.rot) return nr;
        const w = st.w0 - st.det, c = Math.cos(w * tt), s = Math.sin(w * tt);
        return [c * nr[0] - s * nr[1], s * nr[0] + c * nr[1], nr[2]];
      }
      const prob = (n) => (st.mode === "precess" ? (1 + n[2]) / 2 : (1 - n[2]) / 2);
      // 정사영: 방위각 25°, 고도 20°에서 본다
      const AZ = (25 * Math.PI) / 180, EL = (20 * Math.PI) / 180;
      const CAM = [Math.cos(EL) * Math.cos(AZ), Math.cos(EL) * Math.sin(AZ), Math.sin(EL)];
      const RT = [-Math.sin(AZ), Math.cos(AZ), 0], UPV = [-Math.sin(EL) * Math.cos(AZ), -Math.sin(EL) * Math.sin(AZ), Math.cos(EL)];
      const cv = S.canvas({ aspect: 0.72, minHeight: 260, maxHeight: 400 }, (ctx, w, h) => {
        const P = VZ.palette();
        const R = Math.min(w * 0.34, h * 0.38), cx = w / 2, cy = h / 2 + 8;
        const pr = (p) => [cx + R * dot(p, RT), cy - R * dot(p, UPV)];
        // 앞쪽(보는 쪽)은 진하게, 뒤쪽은 흐리게 그리는 3차원 꺾은선
        const poly = (pts, color, width, backAlpha, dash) => {
          for (let i = 1; i < pts.length; i++) {
            const front = dot(pts[i], CAM) + dot(pts[i - 1], CAM) >= 0;
            const a = pr(pts[i - 1]), b = pr(pts[i]);
            ctx.strokeStyle = front ? color : VZ.alpha(color, backAlpha);
            ctx.lineWidth = width; ctx.setLineDash(!front && dash ? dash : []);
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          }
          ctx.setLineDash([]);
        };
        const arrow3 = (v, len, color, width, label) => {
          const o = pr([0, 0, 0]), e = pr(v.map((x) => x * len));
          ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
          VZ.arrow(ctx, o[0], o[1], e[0], e[1], 9);
          // 화살표가 왼쪽을 향하면 글자를 끝점 왼쪽 위에 둔다(x축 이름과 겹치지 않게)
          if (label) { const left = e[0] < cx - 4; ctx.font = VZ.font(12, false, "600"); ctx.textAlign = left ? "right" : "left"; ctx.textBaseline = "middle"; ctx.fillText(label, e[0] + (left ? -8 : 6), e[1] - (left ? 14 : 6)); }
        };
        // 구, 적도, 좌표축
        ctx.strokeStyle = VZ.alpha(P.dim, 0.75); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
        const eq = Array.from({ length: 121 }, (_, i) => { const a = (Math.PI * 2 * i) / 120; return [Math.cos(a), Math.sin(a), 0]; });
        poly(eq, VZ.alpha(P.dim, 0.75), 1.1, 0.35, [3, 4]);
        [[[1, 0, 0], "x"], [[0, 1, 0], "y"], [[0, 0, 1], "z"]].forEach(([ax, name]) => {
          poly([ax.map((x) => -x), [0, 0, 0], ax.map((x) => 1.22 * x)], P.dim, 1, 0.45, [3, 3]);
          const q = pr(ax.map((x) => 1.34 * x));
          ctx.fillStyle = P.dim; ctx.font = "italic " + VZ.font(13, false); ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(name, q[0], q[1]);
        });
        // 자기장 화살표
        if (st.mode === "precess") arrow3(fieldDir(), 1.25, P.accent2, 2, "B");
        else if (st.rot) arrow3(kAxis(), 1.25, P.accent2, 2, "유효 축 k");
        else {
          arrow3([0, 0, 1], 1.25, P.dim, 1.6, "B₀");
          const wt = (st.w0 - st.det) * t;
          arrow3([Math.cos(wt), Math.sin(wt), 0], 0.7, P.accent2, 2, "B₁");
        }
        // 지나온 자취 (최근 한 주기)
        const per = st.mode === "precess" ? Math.PI * 2 : (Math.PI * 2) / omega();
        const t0 = Math.max(0, t - per), N = st.mode === "rabi" && !st.rot ? 600 : 240;
        const trail = Array.from({ length: N + 1 }, (_, i) => bloch(t0 + ((t - t0) * i) / N));
        poly(trail, VZ.alpha(P.accent, 0.7), 1.6, 0.3);
        // 스핀 화살표
        const n = bloch(t);
        arrow3(n, 1, P.accent, 2.6, "");
        const tip = pr(n);
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(tip[0], tip[1], 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(st.mode === "precess" ? "실험실 좌표계" : st.rot ? "회전 좌표계 (ω로 함께 돎)" : "실험실 좌표계", 10, 10);
      });
      const TW = 4 * Math.PI;
      const ch = S.canvas({ aspect: 0.3, minHeight: 150, maxHeight: 200 }, (ctx) => {
        const P = VZ.palette();
        const a = Math.max(0, t - TW), data = [];
        for (let i = 0; i <= 300; i++) { const tt = a + ((t - a) * i) / 300; data.push([tt, prob(bloch(tt))]); }
        const hl = st.mode === "precess" ? [{ y: 1 - Math.sin((st.tilt * Math.PI) / 180) ** 2, color: P.accent2, label: "1 − sin²θ_B" }] : [{ y: 1 / omega() ** 2, color: P.accent2, label: "Ω₁²/(Δ²+Ω₁²)" }];
        VZ.chart(ctx, null, {
          x: [a, a + TW], y: [0, 1], yFmt: (v) => v.toFixed(1),
          xLabel: st.mode === "precess" ? "회전각 |ω|t (rad)" : "시간 Ω₁t", hlines: hl,
          series: [{ data, color: P.accent, width: 2 }],
        });
      });
      const set = S.stats([{ k: "t", label: "시간" }, { k: "p", label: "확률" }, { k: "n", label: "블로흐 벡터 n" }]);
      function readout() {
        const n = bloch(t);
        set("t", st.mode === "precess" ? (t / (2 * Math.PI)).toFixed(2) + " 바퀴" : "Ω₁t = " + (t / Math.PI).toFixed(2) + "π");
        set("p", prob(n).toFixed(3) + (st.mode === "precess" ? " <small>(S_z = +ħ/2)</small>" : " <small>(S_z = −ħ/2)</small>"));
        set("n", "(" + n.map((x) => x.toFixed(2)).join(", ") + ")");
      }
      const redraw = () => { cv.redraw(); ch.redraw(); readout(); };
      const restart = () => { t = 0; redraw(); };
      const wrap = (get) => get.el.closest(".ctrl");
      S.seg({ label: "상황", options: [["precess", "세차 운동"], ["rabi", "자기 공명"]], value: st.mode, onChange: (v) => { st.mode = v; vis(); restart(); } });
      const cTilt = S.range({ label: "자기장 기울기 θ_B", min: 0, max: 90, step: 1, value: st.tilt, fmt: (v) => v + "°", onInput: (v) => { st.tilt = v; restart(); } });
      const cDet = S.range({ label: "비공명 Δ/Ω₁", min: -3, max: 3, step: 0.05, value: st.det, fmt: (v) => v.toFixed(2), onInput: (v) => { st.det = v; restart(); } });
      const cW0 = S.range({ label: "준위 간격 ω₀/Ω₁", min: 3, max: 16, step: 1, value: st.w0, fmt: (v) => String(v), onInput: (v) => { st.w0 = v; redraw(); } });
      S.check({ label: "회전 좌표계로 보기", value: st.rot, onChange: (v) => { st.rot = v; redraw(); } });
      const cRot = S.controls.lastElementChild;
      S.range({ label: "재생 속도", min: 0.25, max: 3, step: 0.25, value: st.speed, fmt: (v) => v + "×", onInput: (v) => { st.speed = v; } });
      function vis() {
        const r = st.mode === "rabi";
        wrap(cTilt).style.display = r ? "none" : "";
        [wrap(cDet), wrap(cW0), cRot].forEach((el) => (el.style.display = r ? "" : "none"));
      }
      const playBtn = S.button("멈춤", () => { playBtn.textContent = lp.toggle() ? "멈춤" : "재생"; }, { primary: true });
      S.button("처음부터", () => restart());
      vis();
      const lp = S.loop((dt) => { t += dt * st.speed; redraw(); });
      readout();
    },
  });
  /* ======================================================================
     25. 구형 우물의 부분파 산란 (위상 이동, 단면적, S 행렬의 극)
     ====================================================================== */
  // 산란 단위 ħ = 2m = 1, 우물 V = −K₀² (r < 1). 안쪽 해 φ_l = r j_l(Kr)/K^l (K² = k² + K₀²)과 바깥의 나가는 파 w_l⁺(kr)의
  // 론스키안이 요스트 함수 F_l(k) = k^l W[w_l⁺, φ_l]이다. δ_l = −arg F_l이고, F_l의 영점이 S_l의 극이다(위쪽 허수축: 속박 상태,
  // 아래쪽 허수축: 가상 상태, 아래 반평면의 쌍: 공명). 모두 닫힌 식이라 방정식을 적분하지 않는다.
  // 페이지에서 <div data-sim="partial-waves" data-preset="virtual|bound|resonance|narrow"></div>로 처음 상황을 고른다.
  const PW = (() => {
    const add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], sc = (a, s) => [a[0] * s, a[1] * s];
    const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
    // g_l(z) = j_l(K)/K^l, z = K². 짝함수라 z의 해석 함수다. 돌려주는 값은 [g_l, g_{l+1}]
    function gz(l, z) {
      if (Math.hypot(z[0], z[1]) < 9) {
        const ser = (m) => {
          let t = [1, 0]; for (let i = 1; i <= m; i++) t = sc(t, 1 / (2 * i + 1));
          let s = t;
          for (let n = 1; n < 60; n++) { t = sc(mul(t, z), -1 / (2 * n * (2 * m + 2 * n + 1))); s = add(s, t); if (Math.abs(t[0]) + Math.abs(t[1]) < 1e-18) break; }
          return s;
        };
        return [ser(l), ser(l + 1)];
      }
      const m = Math.hypot(z[0], z[1]), K = [Math.sqrt((m + z[0]) / 2), (z[1] < 0 ? -1 : 1) * Math.sqrt(Math.max(0, m - z[0]) / 2)];
      const s = [Math.sin(K[0]) * Math.cosh(K[1]), Math.cos(K[0]) * Math.sinh(K[1])], c = [Math.cos(K[0]) * Math.cosh(K[1]), -Math.sin(K[0]) * Math.sinh(K[1])];
      let a = div(s, K), b = div(sub(a, c), z);
      for (let n = 1; n <= l; n++) { const d = div(sub(sc(b, 2 * n + 1), a), z); a = b; b = d; }
      return [a, b];
    }
    // 요스트 함수 F_l(k), l = 0, 1, 2. 우물 밖의 k^l w_l⁺(kr)은 e^{ikr}에 다항식을 곱한 꼴이다
    function jost(l, k, K0) {
      const k2 = mul(k, k), z = [k2[0] + K0 * K0, k2[1]], [g, g1] = gz(l, z);
      const dphi = sub(sc(g, l + 1), mul(z, g1)); // φ_l(1) = g_l, φ_l'(1) = (l+1)g_l − K²g_{l+1}
      const ik = [-k[1], k[0]], ex = Math.exp(ik[0]), e = [ex * Math.cos(ik[1]), ex * Math.sin(ik[1])];
      let w, dw;
      if (l === 0) { w = [1, 0]; dw = ik; }
      else if (l === 1) { w = add([1, 0], sc(ik, -1)); dw = add(k2, [-1, 0]); dw = add(dw, ik); }
      else { w = add(sc(k2, -1), sub([3, 0], sc(ik, 3))); dw = add(sc(mul(ik, k2), -1), add(sc(k2, 3), sub(sc(ik, 6), [6, 0]))); }
      return mul(e, sub(mul(w, dphi), mul(dw, g)));
    }
    // 자유 해 x j_l(x)의 위상 θ_l(x): x j_l = A_l sin θ_l, −x y_l = A_l cos θ_l, θ_l(0) = 0
    const theta = (l, x) => (l === 0 ? x : l === 1 ? x - Math.atan(x) : x - Math.atan2(3 * x, 3 - x * x));
    // 위상 이동. π의 배수는 k → ∞에서 0이 되는 약속으로 정한다. δ_l + θ_l(k)와 θ_l(K)는 언제나 같은 [nπ, (n+1)π)에 있다
    function delta(l, k, K0) {
      const F = jost(l, [k, 0], K0), d = -Math.atan2(F[1], F[0]);
      return d + TAU * Math.round((theta(l, Math.hypot(k, K0)) - theta(l, k) - d) / TAU);
    }
    // 부분파의 합 σ = (4π/k²) Σ(2l+1) sin²δ_l. l이 커도 되는 실수 계산
    function sigma(k, K0) {
      const z = k * k + K0 * K0, L = Math.ceil(Math.sqrt(z)) + 12;
      const g = (l, x) => { let t = 1; for (let i = 1; i <= l; i++) t /= 2 * i + 1; let s = t; for (let n = 1; n < 200; n++) { t *= -x / (2 * n * (2 * l + 2 * n + 1)); s += t; if (Math.abs(t) < 1e-18 * Math.abs(s)) break; } return s; };
      const y = [-Math.cos(k) / k, -Math.cos(k) / (k * k) - Math.sin(k) / k];
      for (let l = 1; l <= L; l++) y.push(((2 * l + 1) / k) * y[l] - y[l - 1]);
      let sum = 0;
      for (let l = 0; l < L; l++) {
        const u = g(l, z), du = (l + 1) * u - z * g(l + 1, z), kl = Math.pow(k, l);
        const s = kl * g(l, k * k), ds = (l + 1) * s - k * kl * k * g(l + 1, k * k), c = y[l], dc = (l + 1) * c - k * y[l + 1];
        const a = du * s - u * ds, b = du * c - u * dc;
        sum += ((2 * l + 1) * a * a) / (a * a + b * b);
      }
      return (2 * TAU * sum) / (k * k);
    }
    const scatLen = (K0) => (K0 < 1e-6 ? 0 : 1 - Math.tan(K0) / K0);
    // 속박 상태의 수: s파는 K₀ > (n − ½)π마다, l ≥ 1은 j_{l−1}(K₀)의 영점마다 하나
    const nBound = (l, K0) => (l === 0 ? Math.round(K0 / Math.PI) : Math.floor(theta(l - 1, K0) / Math.PI + 1e-12));
    const WIN = { re: 5, lo: -3, hi: 5 };
    function newton(l, k, K0) {
      const h = 1e-5;
      for (let i = 0; i < 40; i++) {
        const f = jost(l, k, K0), d = sc(sub(jost(l, [k[0] + h, k[1]], K0), jost(l, [k[0] - h, k[1]], K0)), 0.5 / h);
        let s = div(f, d); const m = Math.hypot(s[0], s[1]);
        if (!isFinite(m)) return null;
        if (m > 0.6) s = sc(s, 0.6 / m);
        k = sub(k, s);
        if (m < 1e-11) return k;
        if (Math.abs(k[0]) > 9 || Math.abs(k[1]) > 9) return null;
      }
      return null;
    }
    // F_l의 영점 (Re k ≥ 0인 것만). 허수축에서는 F_l이 실수이므로 부호가 바뀌는 곳을 이분법으로, 나머지는 여러 출발점의 뉴턴법으로 찾는다
    function poles(l, K0, starts) {
      const out = [], put = (k) => {
        if (!k) return;
        if (Math.abs(k[0]) < 1e-7) k = [0, k[1]];
        if (k[0] < 0) k = [-k[0], k[1]];
        if (k[0] > WIN.re || k[1] < WIN.lo || k[1] > WIN.hi) return;
        if (!out.some((p) => Math.hypot(p[0] - k[0], p[1] - k[1]) < 1e-6)) out.push(k);
      };
      const ax = (q) => jost(l, [0, q], K0)[0], dq = starts ? 0.08 : 0.02;
      for (let q = WIN.lo, f = ax(q); q < WIN.hi; q += dq) {
        const f2 = ax(q + dq);
        if (f * f2 < 0) { let a = q, b = q + dq, fa = f; for (let i = 0; i < 50; i++) { const m = (a + b) / 2, fm = ax(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } put([0, (a + b) / 2]); }
        f = f2;
      }
      if (starts) starts.forEach((s) => { put(newton(l, s, K0)); put(newton(l, [s[0] + 0.03, s[1] - 0.01], K0)); });
      else for (let x = 0.15; x < WIN.re; x += 0.7) for (let y = 0; y >= WIN.lo; y -= 0.6) put(newton(l, [x, y], K0));
      return out;
    }
    // 우물이 0에서 5까지 깊어지는 동안 극이 지나는 자리 (배경에 흐리게 그린다)
    const trailCache = {};
    function trail(l) {
      if (trailCache[l]) return trailCache[l];
      const pts = []; let prev = null;
      for (let i = 0; i <= 192; i++) { const K0 = 5 - i * 0.025, p = poles(l, K0, i % 24 ? prev : null); p.forEach((q) => pts.push(q)); prev = p; }
      return (trailCache[l] = pts);
    }
    const kind = (p) => (p[0] > 0 ? "res" : p[1] > 0 ? "bound" : "virt");
    return { jost, delta, sigma, scatLen, nBound, poles, trail, theta, kind, WIN, gz };
  })();
  Lab.register({
    id: "partial-waves", field: "phys", thumb: "wave", layout: "stack",
    title: "부분파와 공명 — 위상 이동과 S 행렬의 극",
    desc: "구형 우물의 깊이를 바꾸며 위상 이동, 부분 단면적, 복소 k 평면의 극을 함께 봅니다. 가상 상태가 속박 상태로, 원심 장벽 뒤의 공명이 속박 상태로 바뀝니다.",
    tags: ["양자역학", "산란", "부분파", "공명", "S 행렬"],
    note: "해볼 것: l = 0에서 K₀를 1에서 2로 올리면 아래쪽 허수축의 극이 K₀ = π/2에서 원점을 지나 위로 올라가고, 그 순간 산란 길이의 부호가 바뀌며 δ₀(0)이 0에서 π로 뜁니다. l = 1에서는 극 두 개가 짝을 이루어 원점으로 모이고(K₀ = π), 가까이 올수록 단면적의 봉우리가 좁아집니다. 단위는 ħ = 2m = 1, 우물의 반지름은 a = 1입니다. 베셀 함수의 닫힌 식으로 계산하므로 격자 오차가 없고, 극은 요스트 함수의 영점을 수치로 찾은 것입니다. 극 그림의 흐린 자취는 K₀가 0에서 5까지 변할 때 극이 지나는 자리이고, 창 밖(|Re k| > 5, Im k < −3)의 극은 그리지 않습니다. 허수축을 벗어난 쌍은 모두 공명으로 적었지만, 실수축에서 멀어 Γ가 E<sub>r</sub>보다 큰 것은 단면적에 봉우리를 만들지 않습니다. δ<sub>l</sub>에서 π의 배수는 k → ∞에서 0이 되도록 정했습니다.",
    mount(S) {
      const PRE = { virtual: [0, 1, 0.5], bound: [0, 2, 0.5], resonance: [1, 3, 0.54], narrow: [2, 4.4, 0.69] };
      const p0 = PRE[S.el.dataset.preset] || PRE.virtual, st = { l: p0[0], K0: p0[1], k: p0[2] };
      const KMAX = 4, SUB = ["₀", "₁", "₂"], num = (x, d) => x.toFixed(d).replace("-", "−");
      const KIND = { bound: "속박 상태", virt: "가상 상태", res: "공명" }, COL = (P, t) => (t === "bound" ? P.ok : t === "virt" ? P.warn : P.accent2);
      let ps = [], dl = [], sl = [], tot = [];
      function compute() {
        ps = PW.poles(st.l, st.K0);
        const ks = []; for (let i = 1; i <= 400; i++) ks.push((i * KMAX) / 400);
        // 좁은 공명의 둘레에는 점을 더 놓는다
        ps.forEach((p) => { if (p[0] > 0 && -p[1] < 0.1) for (let j = -30; j <= 30; j++) { const k = p[0] - p[1] * Math.tan(j * 0.05); if (k > 0.005 && k < KMAX) ks.push(k); } });
        ks.sort((a, b) => a - b);
        dl = ks.map((k) => [k, PW.delta(st.l, k, st.K0) / Math.PI]);
        sl = dl.map(([k, d]) => [k, ((2 * TAU * (2 * st.l + 1)) / (k * k)) * Math.sin(d * Math.PI) ** 2]);
        tot = ks.map((k) => [k, PW.sigma(k, st.K0)]);
      }
      const [a1, a2] = S.split(2), [b1, b2] = S.split(2), O = { aspect: 0.66, minHeight: 220, maxHeight: 290 };
      // (가) 지름 함수. 바깥에서 진폭 1인 sin(kr − lπ/2 + δ_l)로 규격화한다
      const cu = S.canvas({ ...O, parent: a1 }, (ctx) => {
        const P = VZ.palette(), { l, K0, k } = st, R = VZ.clamp((2 * TAU) / k, 4, 14), d = PW.delta(l, k, K0), K2 = k * k + K0 * K0;
        const free = (r, z) => Math.pow(r, l + 1) * PW.gz(l, [z * r * r, 0])[0][0];       // r j_l(κr)/κ^l, κ² = z
        const amp = (r) => { const x = k * r; return l === 0 ? 1 : l === 1 ? Math.hypot(1, 1 / x) : Math.hypot(3 / x, 1 - 3 / (x * x)); };
        const out = (r) => amp(r) * Math.sin(PW.theta(l, k * r) + d), u1 = free(1, K2);
        // 안쪽 배율. u(1)이 0에 가까우면 기울기로 잇는다
        const h = 1e-4, ds = (free(1 + h, K2) - free(1 - h, K2)) / (2 * h), dout = (out(1 + h) - out(1 - h)) / (2 * h);
        const A = Math.abs(u1) > 0.05 * Math.abs(ds) ? out(1) / u1 : dout / ds;
        const u = [], f = []; let m = 1.15;
        for (let i = 0; i <= 420; i++) { const r = (i * R) / 420, v = r < 1 ? A * free(r, K2) : out(r); u.push([r, v]); f.push([r, Math.pow(k, l + 1) * free(r, k * k)]); m = Math.max(m, 1.12 * Math.abs(v)); }
        const ch = VZ.chart(ctx, null, { x: [0, R], y: [-m, m], xLabel: "r", title: "(가) 지름 함수 u" + SUB[l] + "(r)", bands: [{ x0: 0, x1: 1, color: VZ.alpha(P.dim, 0.16) }], hlines: [{ y: 0, color: P.axis, dash: [] }], series: [{ data: f, color: P.dim, width: 1.6, dash: [5, 4] }, { data: u, color: P.accent, width: 2.4 }] });
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "left"; ctx.textBaseline = "bottom";
        ctx.fillText("우물", ch.X(0) + 4, ch.box.y + ch.box.h - 4);
        // 같은 마디가 자유 해에서 옮겨 온 거리: θ_l(kr) + δ = nπ 인 r
        const root = (q) => { let a = 0, b = 60; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; PW.theta(l, k * c) < q ? (a = c) : (b = c); } return a; };
        for (let n = 1; n < 12; n++) {
          const ru = root(n * Math.PI - d), rf = root(n * Math.PI);
          if (n * Math.PI - d <= 0 || ru < 1.05) continue;
          if (rf > R * 0.99 || rf - ru < 0.02 * R) break;
          ctx.strokeStyle = ctx.fillStyle = P.accent2; ctx.lineWidth = 1.8;
          const y = ch.Y(0) - 12; VZ.arrow(ctx, ch.X(rf), y, ch.X(ru), y, 7);
          ctx.setLineDash([2, 3]); ctx.lineWidth = 1; [rf, ru].forEach((r) => { ctx.beginPath(); ctx.moveTo(ch.X(r), y - 4); ctx.lineTo(ch.X(r), ch.Y(0)); ctx.stroke(); }); ctx.setLineDash([]);
          ctx.font = VZ.font(11.5, false, 600); ctx.textAlign = "center"; ctx.textBaseline = "bottom"; const tx = VZ.clamp((ch.X(rf) + ch.X(ru)) / 2, ch.box.x + 28, ch.box.x + ch.box.w - 28), s = "δ" + SUB[l] + "만큼";
          ctx.save(); ctx.strokeStyle = P.bg; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.strokeText(s, tx, y - 7); ctx.restore(); ctx.fillText(s, tx, y - 7);
          break;
        }
      });
      const cd = S.canvas({ ...O, parent: a2 }, (ctx) => {
        const P = VZ.palette(), top = Math.max(1, Math.ceil(Math.max(...dl.map((q) => q[1])) - 0.02)) + 0.08;
        VZ.chart(ctx, null, { x: [0, KMAX], y: [-0.04, top], xLabel: "파수 k", title: "(나) 위상 이동 δ" + SUB[st.l] + "/π", margin: { r: 16 }, yTicks: [0, 0.5, 1, 1.5, 2].filter((v) => v <= top), vlines: [{ x: st.k, color: P.faint }], series: [{ data: dl, color: P.accent, width: 2.4 }], points: [{ x: st.k, y: PW.delta(st.l, st.k, st.K0) / Math.PI, color: P.text, r: 4.5 }] });
      });
      const cs = S.canvas({ ...O, parent: b1 }, (ctx) => {
        const P = VZ.palette(), un = (k) => (2 * TAU * (2 * st.l + 1)) / (k * k), top = VZ.clamp(1.15 * Math.max(...tot.filter((q) => q[0] >= 0.05).map((q) => q[1])), 1, 500);
        const lim = []; for (let i = 1; i <= 200; i++) lim.push([i / 50, un(i / 50)]);
        VZ.chart(ctx, null, { x: [0, KMAX], y: [0, top], xLabel: "파수 k", title: "(다) 단면적", margin: { r: 16 }, vlines: [{ x: st.k, color: P.faint }], series: [{ data: lim, color: P.accent2, width: 1.4, dash: [4, 4] }, { data: tot, color: P.dim, width: 1.4 }, { data: sl, color: P.accent, width: 2.4 }], points: [{ x: st.k, y: un(st.k) * Math.sin(PW.delta(st.l, st.k, st.K0)) ** 2, color: P.text, r: 4.5 }] });
      });
      const cp = S.canvas({ ...O, parent: b2 }, (ctx) => {
        const P = VZ.palette(), near = lead();
        const ch = VZ.chart(ctx, null, { x: [-5, 5], y: [-3, 5], xLabel: "Re k", yLabel: "Im k", title: "(라) S" + SUB[st.l] + "의 극", hbands: [{ y0: 0, y1: 5, color: VZ.alpha(P.accent, 0.07) }], hlines: [{ y: 0, color: P.axis, dash: [] }], vlines: [{ x: 0, color: P.axis, dash: [] }],
          series: [{ type: "scatter", r: 1.1, color: VZ.alpha(P.dim, 0.55), data: PW.trail(st.l).flatMap((q) => (q[0] > 0 ? [q, [-q[0], q[1]]] : [q])) }], points: [{ x: st.k, y: 0, color: P.text, r: 3.5 }] });
        ctx.save(); ctx.beginPath(); ctx.rect(ch.box.x, ch.box.y, ch.box.w, ch.box.h); ctx.clip();
        ps.forEach((p) => {
          const t = PW.kind(p);
          (p[0] > 0 ? [p[0], -p[0]] : [0]).forEach((x) => { ctx.beginPath(); ctx.arc(ch.X(x), ch.Y(p[1]), 5.5, 0, 7); ctx.fillStyle = t === "bound" ? COL(P, t) : P.bg; ctx.fill(); ctx.strokeStyle = COL(P, t); ctx.lineWidth = 2.4; ctx.stroke(); });
        });
        if (near) { ctx.fillStyle = P.text; ctx.font = VZ.font(12, false, 600); ctx.textAlign = "left"; ctx.textBaseline = near[1] > 0 ? "bottom" : "top"; ctx.fillText(KIND[PW.kind(near)], ch.X(near[0]) + 9, ch.Y(near[1]) + (near[1] > 0 ? -2 : 4)); }
        ctx.restore();
      });
      const lead = () => ps.slice().sort((a, b) => Math.hypot(...a) - Math.hypot(...b))[0];
      S.legend([{ label: "퍼텐셜이 있을 때의 u<sub>l</sub>, δ<sub>l</sub>, σ<sub>l</sub>", color: (P) => P.accent }, { label: "자유 해", color: (P) => P.dim, dash: true }, { label: "모든 l을 더한 σ", color: (P) => P.dim }, { label: "유니타리 한계", color: (P) => P.accent2, dash: true }, { label: "속박 상태", color: (P) => P.ok, dot: true }, { label: "가상 상태", color: (P) => P.warn, dot: true }, { label: "공명", color: (P) => P.accent2, dot: true }]);
      const set = S.stats([{ k: "d", label: "위상 이동 δ<sub>l</sub>(k)" }, { k: "s", label: "단면적 σ (부분파의 합)" }, { k: "a", label: "산란 길이 a<sub>s</sub> (l = 0)" }, { k: "n", label: "속박 상태의 수 n<sub>l</sub>" }, { k: "p", label: "원점에 가장 가까운 극" }, { k: "e", label: "그 극의 에너지" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(150px, 30%), 1fr))";
      function readout() {
        const { l, K0, k } = st, d = PW.delta(l, k, K0), s = PW.sigma(k, K0), part = ((2 * TAU * (2 * l + 1)) / (k * k)) * Math.sin(d) ** 2, n = PW.nBound(l, K0), p = lead(), as = PW.scatLen(K0);
        set("d", num(d, 4) + " <small>(" + num(d / Math.PI, 3) + "π)</small>");
        set("s", s.toFixed(s < 100 ? 4 : 2) + (s > 1e-12 ? " <small>l&nbsp;=&nbsp;" + l + "의&nbsp;몫 " + ((100 * part) / s).toFixed(1) + "%</small>" : ""));
        set("a", num(as, Math.abs(as) < 100 ? 4 : 1));
        set("n", n + " <small>δ" + SUB[l] + "(0)&nbsp;=&nbsp;" + (n === 0 ? "0" : n === 1 ? "π" : n + "π") + "</small>");
        if (!p) { set("p", "없음"); set("e", "—"); return; }
        const t = PW.kind(p), small = -p[1] < 5e-4 && p[1] < 0;
        set("p", (p[0] > 0 ? num(p[0], 4) + (small ? " − " + VZ.fmt(-p[1], 3) : " − " + (-p[1]).toFixed(4)) : num(p[1], 4)) + "i <small>" + KIND[t] + "</small>");
        set("e", t === "res" ? "E<sub>r</sub> = " + num(p[0] ** 2 - p[1] ** 2, 4) + " <small>Γ&nbsp;=&nbsp;" + VZ.fmt(-4 * p[0] * p[1], 4) + "</small>" : (Math.abs(p[1]) < 0.03 ? "−" + VZ.fmt(p[1] * p[1], 3) : num(-p[1] * p[1], 4)) + " <small>" + (t === "bound" ? "= −κ²" : "= −κ′²") + "</small>");
      }
      const draw = () => { cu.redraw(); cd.redraw(); cs.redraw(); cp.redraw(); readout(); };
      const all = () => { compute(); draw(); };
      const cL = S.seg({ label: "각운동량 l", options: [["0", "0 (s파)"], ["1", "1 (p파)"], ["2", "2 (d파)"]], value: String(st.l), onChange: (v) => { st.l = Number(v); all(); } });
      const cK0 = S.range({ label: "우물의 깊이 K₀", min: 0, max: 5, step: 0.01, value: st.K0, fmt: (v) => v.toFixed(2), onInput: (v) => { st.K0 = v; all(); } });
      const ck = S.range({ label: "파수 k", min: 0.05, max: KMAX, step: 0.01, value: st.k, fmt: (v) => v.toFixed(2), onInput: (v) => { st.k = v; draw(); } });
      const go = (n) => () => { const [l, K0, k] = PRE[n]; Object.assign(st, { l, K0, k }); cL.set(l, false); cK0.set(K0, false); ck.set(k, false); all(); };
      S.button("가상 상태", go("virtual")); S.button("속박 상태", go("bound")); S.button("p파 공명", go("resonance")); S.button("d파 공명", go("narrow"));
      compute(); readout();
    },
  });
  // 실대칭 행렬의 고유값(오름차순)과 고유벡터. 하우스홀더로 삼중 대각을 만들고 QL 반복을 한다.
  // A는 길이 n인 배열 n개, 돌려주는 V[i][j]는 j번째 고유벡터의 i번째 성분이다
  function eigSym(A) {
    const n = A.length, V = A.map((r) => Float64Array.from(r)), d = Float64Array.from(V[n - 1]), e = new Float64Array(n);
    for (let i = n - 1; i > 0; i--) {
      let scale = 0, h = 0;
      for (let k = 0; k < i; k++) scale += Math.abs(d[k]);
      if (scale === 0) { e[i] = d[i - 1]; for (let j = 0; j < i; j++) { d[j] = V[i - 1][j]; V[i][j] = 0; V[j][i] = 0; } }
      else {
        for (let k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; }
        let f = d[i - 1], g = f > 0 ? -Math.sqrt(h) : Math.sqrt(h);
        e[i] = scale * g; h -= f * g; d[i - 1] = f - g;
        for (let j = 0; j < i; j++) e[j] = 0;
        for (let j = 0; j < i; j++) {
          f = d[j]; V[j][i] = f; g = e[j] + V[j][j] * f;
          for (let k = j + 1; k < i; k++) { g += V[k][j] * d[k]; e[k] += V[k][j] * f; }
          e[j] = g;
        }
        f = 0;
        for (let j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; }
        const hh = f / (h + h);
        for (let j = 0; j < i; j++) e[j] -= hh * d[j];
        for (let j = 0; j < i; j++) { f = d[j]; g = e[j]; for (let k = j; k < i; k++) V[k][j] -= f * e[k] + g * d[k]; d[j] = V[i - 1][j]; V[i][j] = 0; }
      }
      d[i] = h;
    }
    for (let i = 0; i < n - 1; i++) {
      V[n - 1][i] = V[i][i]; V[i][i] = 1;
      const h = d[i + 1];
      if (h !== 0) {
        for (let k = 0; k <= i; k++) d[k] = V[k][i + 1] / h;
        for (let j = 0; j <= i; j++) { let g = 0; for (let k = 0; k <= i; k++) g += V[k][i + 1] * V[k][j]; for (let k = 0; k <= i; k++) V[k][j] -= g * d[k]; }
      }
      for (let k = 0; k <= i; k++) V[k][i + 1] = 0;
    }
    for (let j = 0; j < n; j++) { d[j] = V[n - 1][j]; V[n - 1][j] = 0; }
    V[n - 1][n - 1] = 1; e[0] = 0;
    for (let i = 1; i < n; i++) e[i - 1] = e[i];
    e[n - 1] = 0;
    let f = 0, tst = 0;
    for (let l = 0; l < n; l++) {
      tst = Math.max(tst, Math.abs(d[l]) + Math.abs(e[l]));
      let m = l;
      while (m < n - 1 && Math.abs(e[m]) > 2.3e-16 * tst) m++;
      if (m > l) for (let it = 0; it < 60; it++) {
        let g = d[l], p = (d[l + 1] - g) / (2 * e[l]), r = Math.hypot(p, 1);
        if (p < 0) r = -r;
        d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r);
        const dl1 = d[l + 1]; let h = g - d[l];
        for (let i = l + 2; i < n; i++) d[i] -= h;
        f += h; p = d[m];
        let c = 1, c2 = 1, c3 = 1, s = 0, s2 = 0; const el1 = e[l + 1];
        for (let i = m - 1; i >= l; i--) {
          c3 = c2; c2 = c; s2 = s;
          g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]);
          e[i + 1] = s * r; s = e[i] / r; c = p / r;
          p = c * d[i] - s * g; d[i + 1] = h + s * (c * g + s * d[i]);
          for (let k = 0; k < n; k++) { const v = V[k]; h = v[i + 1]; v[i + 1] = s * v[i] + c * h; v[i] = c * v[i] - s * h; }
        }
        p = (-s * s2 * c3 * el1 * e[l]) / dl1; e[l] = s * p; d[l] = c * p;
        if (Math.abs(e[l]) <= 2.3e-16 * tst) break;
      }
      d[l] += f; e[l] = 0;
    }
    const idx = Array.from(d.keys()).sort((a, b) => d[a] - d[b]);
    return { e: idx.map((i) => d[i]), V: V.map((r) => Float64Array.from(idx, (i) => r[i])) };
  }
  // H = −(ħ²/2)d²/dx² + c₀ + c₂x² + c₄x⁴ 을 길이 b = √(ħ/w)인 진동자 기저 N개로 만든 행렬과 x̂의 부대각 원소.
  // x²과 x⁴은 N + 6차원에서 곱한 뒤 자른다(잘린 행렬끼리 곱하면 모서리가 틀린다)
  function hoMatrix(hb, c0, c2, c4, w, N) {
    const M = N + 6, b2 = hb / w, o = Float64Array.from({ length: M }, (_, n) => Math.sqrt(((n + 1) * b2) / 2)); // ⟨n+1|x|n⟩
    const X2 = Array.from({ length: M }, () => new Float64Array(M)), H = Array.from({ length: N }, () => new Float64Array(N));
    const x = (i, j) => (i === j + 1 ? o[j] : j === i + 1 ? o[i] : 0);
    for (let i = 0; i < M; i++) for (let j = Math.max(0, i - 2); j <= Math.min(M - 1, i + 2); j++) for (let k = Math.max(0, i - 1); k <= Math.min(M - 1, i + 1); k++) X2[i][j] += x(i, k) * x(k, j);
    for (let i = 0; i < N; i++) for (let j = Math.max(0, i - 4); j <= Math.min(N - 1, i + 4); j++) {
      let x4 = 0;
      for (let k = Math.max(0, i - 2); k <= Math.min(M - 1, i + 2); k++) x4 += X2[i][k] * X2[k][j];
      // p²/2 = ħw(n + ½) − w²x²/2
      H[i][j] = (i === j ? hb * w * (i + 0.5) + c0 : 0) + (c2 - (w * w) / 2) * X2[i][j] + c4 * x4;
    }
    return { H, o };
  }

  /* ======================================================================
     26. 유클리드 경로적분의 표본 추출 (조화 진동자, 이중 우물의 순간자)
     ====================================================================== */
  // 간격 a = 0.1인 주기 격자에서 무게 e^{−S_N/ħ}, S_N = Σ[(x_j − x_{j−1})²/2a + aV(x_j)]로 경로를 뽑는다(m = 1).
  // (1) 이어진 m점을 자유 입자의 다리로 새로 뽑고 min(1, e^{−aΔΣV/ħ})로 받아들인다. 제안 분포가 운동 항의 무게와 같으므로
  //     상세 균형에 퍼텐셜만 남는다. 짧은 고리에서는 경로 전체를 옮기는 갱신도
  //     섞는다(제안이 대칭이다). (2) V(−x) = V(x)이므로 |x_j|를 고정하면 부호는 결합이 |x_j x_{j+1}|/(aħ)인 이징 사슬이다.
  //     스벤센-왕 덩어리로 부호를 뒤집는다: 부호가 같은 이웃을 확률 1 − e^{−2x_j x_{j+1}/(aħ)}로 잇고 덩어리마다 ½로 뒤집는다.
  // 정확한 값은 같은 격자의 전달 행렬을 대각화한 것이다. 오차는 표본을 큰 묶음으로 나눈 평균들의 흩어짐으로 잰다(자기상관 포함).
  // 페이지에서 <div data-sim="euclidean-paths" data-preset="oscillator|well|dilute"></div>로 처음 상황을 고른다.
  const EP = (() => {
    const A = 0.1;
    const POT = {
      osc: { V: (x) => 0.5 * x * x, vir: (x) => x * x, c: [0, 0.5, 0] },
      well: { V: (x) => 0.5 * (x * x - 1) ** 2, vir: (x) => 0.5 * (x * x - 1) * (3 * x * x - 1), c: [0.5, -1, 0.5] }, // V + xV'/2
    };
    const halfWidth = (pot, hb, ell) => (pot === "osc" ? 6.5 * Math.sqrt((hb / 2) / Math.tanh(ell / 2)) : Math.min(3.2, 1 + 2.1 * Math.sqrt(Math.max(hb, hb / ell ** 0.5))));
    // 같은 격자의 정확한 값: 위치 분포 T^N(x, x)/Tr T^N 과 두 평균, 격자의 두 준위
    function lattice(pot, hb, ell) {
      const N = Math.round(ell / A), L = halfWidth(pot, hb, ell), M = Math.min(241, 2 * Math.ceil(L / (0.45 * Math.sqrt(A * hb))) + 1), h = (2 * L) / (M - 1);
      const xs = Array.from({ length: M }, (_, i) => -L + i * h), V = xs.map(POT[pot].V);
      const { e, V: U } = eigSym(xs.map((x, i) => xs.map((y, j) => (h * Math.exp((-((x - y) ** 2) / (2 * A) - (A * (V[i] + V[j])) / 2) / hb)) / Math.sqrt(TAU * A * hb))));
      const p = new Float64Array(M), top = e[M - 1];
      let Z = 0;
      for (let n = M - 1; n >= 0 && e[n] > 0; n--) { const w = Math.pow(e[n] / top, N); if (w < 1e-14) break; Z += w; for (let i = 0; i < M; i++) p[i] += w * U[i][n] * U[i][n]; }
      let x2 = 0, E = 0;
      for (let i = 0; i < M; i++) { p[i] /= Z; x2 += p[i] * xs[i] ** 2; E += p[i] * POT[pot].vir(xs[i]); }
      return { xs, rho: Array.from(p, (v) => v / h), x2, E, E0: (-hb * Math.log(top)) / A, E1: (-hb * Math.log(e[M - 2])) / A };
    }
    // a → 0의 값: 해밀토니안의 대각화
    function continuum(pot, hb, ell) {
      if (pot === "osc") { const c = 1 / Math.tanh(ell / 2); return { x2: (hb / 2) * c, E: (hb / 2) * c, gap: hb }; }
      const N = 70, [c0, c2, c4] = POT.well.c, { H, o } = hoMatrix(hb, c0, c2, c4, 2, N), { e, V } = eigSym(H);
      let Z = 0, x2 = 0, E = 0;
      for (let n = 0; n < N; n++) {
        const w = Math.exp((-(e[n] - e[0]) * ell) / hb); if (w < 1e-14) break;
        let s = 0; // ‖x̂ψ‖²
        for (let i = 0; i <= N; i++) { const v = (i > 0 ? o[i - 1] * V[i - 1][n] : 0) + (i < N - 1 ? o[i] * V[i + 1][n] : 0); s += v * v; }
        Z += w; x2 += w * s; E += w * e[n];
      }
      return { x2: x2 / Z, E: E / Z, gap: e[1] - e[0] };
    }
    const rate = (hb) => 4 * Math.sqrt(2 / (Math.PI * hb)) * Math.exp(-4 / (3 * hb)); // 순간자의 밀도 R
    // 건너간 횟수: +½ 위에서 −½ 아래로(또는 그 반대로) 바뀔 때만 센다. 고리 위라서 언제나 짝수다
    function crossings(x, marks) {
      let s = 0, first = 0, j0 = 0, last = 0, n = 0;
      for (let j = 0; j < x.length; j++) {
        const t = x[j] > 0.5 ? 1 : x[j] < -0.5 ? -1 : 0;
        if (!t) continue;
        if (t !== s) { if (s) { n++; if (marks) marks.push((last + j) / 2); } else { first = t; j0 = j; } s = t; }
        last = j;
      }
      if (s !== first) { n++; if (marks) marks.push(((last + j0 + x.length) / 2) % x.length); }
      return n;
    }
    function sampler(pot, hb, ell, seed) {
      const N = Math.round(ell / A), x = new Float64Array(N), y = new Float64Array(N), { V, vir } = POT[pot], r = VZ.rng(seed);
      let spare = null;
      const gauss = () => { if (spare !== null) { const s = spare; spare = null; return s; } const m = Math.sqrt(-2 * Math.log(1 - r())), a = TAU * r(); spare = m * Math.sin(a); return m * Math.cos(a); };
      for (let j = 0; j < N; j++) x[j] = pot === "well" ? 1 : 0;
      const mmax = Math.min(N - 1, 24), nblk = Math.max(4, Math.ceil((2.5 * N) / mmax));
      let acc = 0, tried = 0;
      // 이어진 m점을 두 끝을 고정한 자유 입자의 다리로 바꾼다
      function bridge() {
        const m = 1 + Math.floor(r() * mmax), s = Math.floor(r() * N), end = x[(s + m + 1) % N];
        let prev = x[s], dS = 0;
        for (let i = 1; i <= m; i++) {
          const left = m + 1 - i, j = (s + i) % N; // 남은 칸 수
          prev = prev + (end - prev) / (left + 1) + Math.sqrt((A * hb * left) / (left + 1)) * gauss();
          y[i] = prev; dS += V(prev) - V(x[j]);
        }
        tried++;
        if (dS <= 0 || r() < Math.exp((-A * dS) / hb)) { acc++; for (let i = 1; i <= m; i++) x[(s + i) % N] = y[i]; }
      }
      function flip() {
        const cut = (j) => { const q = x[j] * x[(j + 1) % N]; return q <= 0 || r() < Math.exp((-2 * q) / (A * hb)); }; // j와 j+1 사이를 끊는가
        const c = []; for (let j = 0; j < N; j++) if (cut(j)) c.push(j);
        if (c.length < 2) { if (r() < 0.5) for (let j = 0; j < N; j++) x[j] = -x[j]; return; }
        for (let i = 0; i < c.length; i++) if (r() < 0.5) { const len = (c[(i + 1) % c.length] - c[i] + N) % N; for (let k = 1; k <= len; k++) { const j = (c[i] + k) % N; x[j] = -x[j]; } }
      }
      // 경로 전체를 옮긴다 (고리가 짧으면 가운데가 넓게 움직이는데, 다리만으로는 느리다)
      function shift() {
        const d = 2.4 * (r() - 0.5); let dS = 0;
        for (let j = 0; j < N; j++) dS += V(x[j] + d) - V(x[j]);
        if (dS <= 0 || r() < Math.exp((-A * dS) / hb)) for (let j = 0; j < N; j++) x[j] += d;
      }
      const sweep = () => { for (let b = 0; b < nblk; b++) bridge(); if (N <= 80) { shift(); shift(); } flip(); };
      const measure = () => { let a = 0, b = 0; for (let j = 0; j < N; j++) { a += x[j] * x[j]; b += vir(x[j]); } return [a / N, b / N, crossings(x)]; };
      return { x, sweep, measure, flip, get acc() { return acc / tried; } };
    }
    // 묶음 평균: 묶음이 64개가 되면 둘씩 합쳐 32개로 만들고 묶음의 크기를 두 배로 늘린다
    function binner(nq, size = 50) {
      let bins = [], cur = new Float64Array(nq), n = 0, tot = 0; const sum = new Float64Array(nq);
      return {
        add(q) {
          tot++; n++; for (let i = 0; i < nq; i++) { sum[i] += q[i]; cur[i] += q[i]; }
          if (n === size) {
            bins.push(cur.map((v) => v / size)); cur = new Float64Array(nq); n = 0;
            if (bins.length === 64) { bins = Array.from({ length: 32 }, (_, i) => bins[2 * i].map((v, k) => (v + bins[2 * i + 1][k]) / 2)); size *= 2; }
          }
        },
        get n() { return tot; },
        mean: (i) => sum[i] / tot,
        err(i) { const m = bins.length; if (m < 16) return NaN; let a = 0, b = 0; bins.forEach((v) => { a += v[i]; b += v[i] * v[i]; }); return Math.sqrt(Math.max(0, b / m - (a / m) ** 2) / (m - 1)); },
      };
    }
    return { A, POT, lattice, continuum, rate, crossings, sampler, binner, halfWidth };
  })();
  Lab.register({
    id: "euclidean-paths", field: "phys", thumb: "particles", layout: "stack",
    title: "유클리드 경로적분 — 경로를 직접 뽑아 보기",
    desc: "허수 시간의 고리 위에서 경로를 작용이 작을수록 높은 확률로, 곧 무게 exp(−S/ħ)로 뽑습니다. 위치 분포와 에너지를 정확한 값과 견주고, 이중 우물에서는 순간자가 나타나는 횟수를 셉니다.",
    tags: ["양자역학", "경로적분", "몬테카를로", "순간자"],
    note: "해볼 것: 이중 우물에서 ħ를 0.5에서 0.2로 줄이면 경로가 우물 바닥에 오래 머물고 건너가는 일이 드물어집니다. 간격 a = 0.1인 주기 격자에서 메트로폴리스 방법으로 뽑고(m = 1), 에너지는 비리얼 정리에 따라 V + ½xV′의 평균으로 잽니다. 정확한 값은 같은 격자의 전달 행렬에서 얻으므로 두 값의 차이는 통계 오차뿐입니다. a → 0의 값은 작은 글씨로 적었습니다. ±는 표본을 큰 묶음으로 나누어 잰 표준 오차 하나이므로, 세 번에 한 번쯤은 차이가 이보다 큽니다. 건너간 횟수는 x가 +0.5와 −0.5를 모두 지날 때만 셉니다. 묽은 순간자 기체의 값은 고리 위의 짝수 개를 모두 더한 Rℓ tanh Rℓ이고, 작은 글씨는 R 대신 정확한 갈라짐 (E₁ − E₀)/2ħ를 넣은 것입니다. ħ가 작을 때만 맞는 어림이라 ħ = 0.5에서는 크게 다릅니다. 부호를 덩어리째 뒤집는 갱신을 섞어 경로가 한쪽 우물에 갇히지 않게 했습니다. 화면의 경로는 뽑은 것 가운데 일부입니다.",
    mount(S) {
      const PRE = { oscillator: ["osc", 1, 10], well: ["well", 0.5, 20], dilute: ["well", 0.2, 60] };
      const p0 = PRE[S.el.dataset.preset] || PRE.well, st = { pot: p0[0], hb: p0[1], ell: p0[2] };
      const LIMIT = 200000, NB = 60, num = (x, d) => x.toFixed(d).replace("-", "−");
      let sm, bin, ex, co, hist, nh, shown, marks, X = 2, goal = LIMIT, seed = 1, since = 0;
      function restart() {
        ex = EP.lattice(st.pot, st.hb, st.ell); co = EP.continuum(st.pot, st.hb, st.ell);
        X = st.pot === "osc" ? 4 * Math.sqrt(ex.x2) : 1.25 + 0.95 * Math.sqrt(st.hb);
        sm = EP.sampler(st.pot, st.hb, st.ell, seed); bin = EP.binner(3); hist = new Float64Array(NB); nh = 0; goal = LIMIT; since = 0;
        for (let i = 0; i < 500; i++) sm.sweep(); // 출발점을 잊을 때까지 버린다
        for (let i = 0; i < 20; i++) one();
        snap(); refresh();
      }
      function one() {
        sm.sweep(); bin.add(sm.measure());
        const x = sm.x, w = NB / (2 * X);
        for (let j = 0; j < x.length; j++) { const b = Math.floor((x[j] + X) * w); if (b >= 0 && b < NB) hist[b]++; }
        nh += x.length;
      }
      function snap() { shown = Array.from(sm.x); marks = []; EP.crossings(shown, marks); }
      const cv = S.canvas({ aspect: 0.44, minHeight: S.view.clientWidth < 520 ? 430 : 300, maxHeight: 430 }, (ctx, w, h) => {
        const P = VZ.palette(), narrow = w < 520, N = shown.length, well = st.pot === "well";
        const bA = narrow ? { x: 0, y: 0, w, h: h * 0.52 } : { x: 0, y: 0, w: w * 0.7, h }, bB = narrow ? { x: 0, y: h * 0.52, w, h: h * 0.48 } : { x: w * 0.7, y: 0, w: w * 0.3, h };
        const data = shown.map((v, j) => [j * EP.A, v]); data.push([N * EP.A, shown[0]]);
        const floor = well ? [1, -1] : [0];
        const A = VZ.chart(ctx, bA, { x: [0, st.ell], y: [-X, X], xLabel: "허수 시간 τ", title: "(가) 지금의 경로 x(τ)", yTicks: [-2, -1, 0, 1, 2], hlines: floor.map((y) => ({ y, color: P.accent2, dash: [5, 4] })), series: [{ data, color: P.accent, width: 1.5 }] });
        if (well) marks.forEach((j) => { ctx.fillStyle = P.warn; const x = A.X(j * EP.A), y = A.box.y + A.box.h; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x - 5, y); ctx.lineTo(x + 5, y); ctx.closePath(); ctx.fill(); });
        const dx = (2 * X) / NB, pr = Array.from(hist, (c) => c / nh / dx), top = 1.15 * Math.max(...ex.rho, ...pr), rho = ex.xs.map((x, i) => [x, ex.rho[i]]);
        if (narrow) {
          VZ.chart(ctx, bB, { x: [-X, X], y: [0, top], xLabel: "x", title: "(나) x의 분포", series: [{ type: "bar", barWidth: dx * 0.9, color: VZ.alpha(P.accent, 0.45), data: pr.map((v, i) => [-X + (i + 0.5) * dx, v]) }, { data: rho, color: P.text, width: 1.8 }] });
        } else {
          const B = VZ.chart(ctx, bB, { x: [0, top], y: [-X, X], xLabel: "확률 밀도", title: "(나) x의 분포", margin: { l: 28 }, hlines: floor.map((y) => ({ y, color: P.accent2, dash: [5, 4] })), series: [] });
          ctx.fillStyle = VZ.alpha(P.accent, 0.45);
          pr.forEach((v, i) => { const y0 = B.Y(-X + (i + 0.95) * dx), y1 = B.Y(-X + (i + 0.05) * dx); ctx.fillRect(B.X(0), y0, B.X(v) - B.X(0), y1 - y0); });
          ctx.strokeStyle = P.text; ctx.lineWidth = 1.8; ctx.beginPath();
          rho.filter((q) => Math.abs(q[0]) <= X).forEach(([x, v], i) => (i ? ctx.lineTo(B.X(v), B.Y(x)) : ctx.moveTo(B.X(v), B.Y(x)))); ctx.stroke();
        }
      });
      S.legend([{ label: "뽑은 경로와 히스토그램", color: (P) => P.accent }, { label: "정확한 분포", color: (P) => P.text }, { label: "우물의 바닥", color: (P) => P.accent2, dash: true }, { label: "건너간 자리", color: (P) => P.warn, dot: true }]);
      const set = S.stats([{ k: "n", label: "뽑은 경로의 수" }, { k: "x", label: "⟨x²⟩ 표본" }, { k: "xe", label: "⟨x²⟩ 정확한 값" }, { k: "e", label: "에너지 표본 (비리얼)" }, { k: "ee", label: "에너지 정확한 값" }, { k: "c", label: "건너간 횟수 (평균)" }, { k: "g", label: "묽은 순간자 기체" }, { k: "a", label: "다리를 받아들인 비율" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(150px, 22%), 1fr))";
      function refresh() {
        const pm = (i, d) => { const e = bin.err(i); return num(bin.mean(i), d) + " <small>±&nbsp;" + (isFinite(e) ? e.toFixed(d) : "…") + "</small>"; };
        set("n", bin.n.toLocaleString("en-US")); set("a", (100 * sm.acc).toFixed(0) + "%");
        set("x", pm(0, 4)); set("xe", ex.x2.toFixed(4) + " <small>a&nbsp;→&nbsp;0:&nbsp;" + co.x2.toFixed(4) + "</small>");
        set("e", pm(1, 4)); set("ee", ex.E.toFixed(4) + " <small>a&nbsp;→&nbsp;0:&nbsp;" + co.E.toFixed(4) + "</small>");
        if (st.pot === "osc") { set("c", "—"); set("g", "—"); }
        else { const r = EP.rate(st.hb) * st.ell, q = (co.gap * st.ell) / (2 * st.hb); set("c", pm(2, 3)); set("g", (r * Math.tanh(r)).toFixed(3) + " <small>정확한 갈라짐:&nbsp;" + (q * Math.tanh(q)).toFixed(3) + "</small>"); }
        cv.redraw();
      }
      const reset = () => { restart(); lp.start(); play.textContent = "멈춤"; };
      const PP = { osc: [1, 10], well: [0.5, 20] };
      S.seg({ label: "퍼텐셜", options: [["osc", "조화 진동자 ½x²"], ["well", "이중 우물 ½(x² − 1)²"]], value: st.pot, onChange: (v) => { st.pot = v; [st.hb, st.ell] = PP[v]; cH.set(st.hb, false); cE.set(st.ell, false); reset(); } });
      const cH = S.range({ label: "ħ", min: 0.15, max: 1, step: 0.05, value: st.hb, fmt: (v) => v.toFixed(2), onInput: (v) => { st.hb = v; reset(); } });
      const cE = S.range({ label: "허수 시간의 길이 ℓ = βħ", min: 1, max: 60, step: 1, value: st.ell, fmt: (v) => String(v), onInput: (v) => { st.ell = v; reset(); } });
      const play = S.button("멈춤", () => { if (!lp.running && bin.n >= goal) goal += LIMIT; play.textContent = lp.toggle() ? "멈춤" : "이어서 뽑기"; }, { primary: true });
      S.button("다시 섞기", () => { seed++; reset(); });
      restart();
      const lp = S.loop((dt) => {
        const t0 = performance.now();
        for (let i = 0; i < 80 && performance.now() - t0 < 5; i++) one();
        since += dt;
        if (since > 0.3) { since = 0; snap(); refresh(); } // 한 장씩 볼 수 있게 화면은 천천히 바꾼다
        if (bin.n >= goal) { lp.stop(); play.textContent = "이어서 뽑기"; snap(); refresh(); }
      });
    },
  });
  /* ======================================================================
     27. 국소 퍼텐셜 근사(LPA)의 흐름 (비조화 진동자, 이중 우물)
     ====================================================================== */
  // 리팀 조절 함수의 흐름 ∂_kU = −(ħ/π) U''/(k² + U'')을 k = tan θ로 바꾼 ∂_θU = −(ħ/π) U''/(sin²θ + U''cos²θ)를
  // θ = π/2(k = ∞, U)에서 0(k = 0, U₀)까지 푼다. U는 짝함수라 φ ≥ 0의 151점만 쓰고 U''은 4차 차분(바깥 끝은 한쪽 차분)이다.
  // 뻣뻣한 식이라 L-안정한 음함수 룽게-쿠타(SDIRK 4차, 오차 어림 3차)로 걸음을 조절하고, 단계마다 띠 행렬의 뉴턴법을 쓴다.
  // 정확한 값은 대각화다: E₀, V_eff''(0) = [2Σ|⟨n|x̂|0⟩|²/(E_n − E₀)]⁻¹, V_eff(φ) = E₀(J) + Jφ (H − Jx̂의 바닥 상태, φ = ⟨x̂⟩).
  // 페이지에서 <div data-sim="lpa-flow" data-preset="anharmonic|well|deep"></div>로 처음 상황을 고른다.
  const LPA = (() => {
    const N = 150, KL = 5, KU = 2, W = 2 * KL + KU + 1;
    // SDIRK4 (γ = 1/4). 마지막 단계가 곧 새 값이다. E = b − b̂
    const G = 0.25, C = [1 / 4, 3 / 4, 11 / 20, 1 / 2, 1], E = [-3 / 16, -27 / 32, 25 / 32, 0, 1 / 4];
    const AA = [[], [1 / 2], [17 / 50, -1 / 25], [371 / 1360, -137 / 2720, 15 / 544], [25 / 24, -49 / 48, 125 / 16, -85 / 12]];
    // 4차 차분의 띠 [행마다 [열, 계수], …]
    const ROW = Array.from({ length: N + 1 }, (_, i) => {
      if (i === N) return [45, -154, 214, -156, 61, -10].map((c, j) => [N - j, c]);
      if (i === N - 1) return [10, -15, -4, 14, -6, 1].map((c, j) => [N - j, c]);
      const m = new Map(); [-1, 16, -30, 16, -1].forEach((c, j) => { const q = Math.abs(i + j - 2); m.set(q, (m.get(q) || 0) + c); });
      return [...m];
    });
    function second(U, h, V = new Float64Array(N + 1)) {
      const s = 1 / (12 * h * h);
      for (let i = 0; i <= N; i++) { let a = 0; const r = ROW[i]; for (let q = 0; q < r.length; q++) a += r[q][1] * U[r[q][0]]; V[i] = a * s; }
      return V;
    }
    // 띠 행렬의 가우스 소거 (부분 축 고르기). ab[i·W + j − i + KL] = 행렬의 (i, j)
    function bandSolve(ab, b) {
      const n = b.length;
      for (let p = 0; p < n; p++) {
        let q = p, best = Math.abs(ab[p * W + KL]);
        for (let i = p + 1; i <= Math.min(n - 1, p + KL); i++) { const v = Math.abs(ab[i * W + p - i + KL]); if (v > best) { best = v; q = i; } }
        const last = Math.min(n - 1, p + KL + KU);
        if (q !== p) { for (let j = p; j <= last; j++) { const u = p * W + j - p + KL, v = q * W + j - q + KL, t = ab[u]; ab[u] = ab[v]; ab[v] = t; } const t = b[p]; b[p] = b[q]; b[q] = t; }
        for (let i = p + 1; i <= Math.min(n - 1, p + KL); i++) {
          const f = ab[i * W + p - i + KL] / ab[p * W + KL];
          if (f === 0) continue;
          for (let j = p; j <= last; j++) ab[i * W + j - i + KL] -= f * ab[p * W + j - p + KL];
          b[i] -= f * b[p];
        }
      }
      for (let p = n - 1; p >= 0; p--) { let s = b[p]; for (let j = p + 1; j <= Math.min(n - 1, p + KL + KU); j++) s -= ab[p * W + j - p + KL] * b[j]; b[p] = s / ab[p * W + KL]; }
      return b;
    }
    // s = π/2 − θ를 0에서 π/2까지. 걸음마다 {s, U, F = dU/ds}를 모아 돌려준다
    function solve(U0, h, hb, tol = 1e-8) {
      const n = N + 1, out = [], ab = new Float64Array(n * W), s2h = 1 / (12 * h * h), V = new Float64Array(n);
      // F = (ħ/π) V/(cos²s + V sin²s). 분모가 0 이하이면 false
      const rhs = (s, U, F, dF) => {
        const c = Math.cos(s) ** 2, q = Math.sin(s) ** 2; second(U, h, V);
        for (let i = 0; i < n; i++) { const D = c + V[i] * q; if (!(D > 0)) return false; F[i] = ((hb / Math.PI) * V[i]) / D; if (dF) dF[i] = ((hb / Math.PI) * c) / (D * D); }
        return true;
      };
      const K = C.map(() => new Float64Array(n)), dF = new Float64Array(n), T = Math.PI / 2;
      let s = 0, dt = 1e-3, U = Float64Array.from(U0), F = new Float64Array(n), steps = 0;
      if (!rhs(0, U, F)) return null;
      out.push({ s, U: Float64Array.from(U), F: Float64Array.from(F) });
      while (s < T - 1e-13) {
        if (++steps > 4000 || dt < 1e-12) return null;
        dt = Math.min(dt, T - s);
        let ok = true, Y = U;
        for (let st = 0; st < 5 && ok; st++) {
          const base = Float64Array.from(U), ts = s + C[st] * dt, X = Float64Array.from(Y), f = K[st];
          for (let q = 0; q < st; q++) if (AA[st][q]) for (let i = 0; i < n; i++) base[i] += dt * AA[st][q] * K[q][i];
          let done = false, prev = Infinity;
          for (let it = 0; it < 12; it++) {
            if (!rhs(ts, X, f, dF)) break;
            const g = new Float64Array(n), gd = G * dt; ab.fill(0);
            for (let i = 0; i < n; i++) {
              g[i] = base[i] + gd * f[i] - X[i];
              const r = ROW[i]; ab[i * W + KL] = 1;
              for (let q = 0; q < r.length; q++) ab[i * W + r[q][0] - i + KL] -= gd * dF[i] * r[q][1] * s2h;
            }
            bandSolve(ab, g);
            let m = 0; for (let i = 0; i < n; i++) { X[i] += g[i]; m = Math.max(m, Math.abs(g[i]) / (1 + Math.abs(X[i]))); }
            if (m < tol * 1e-3) { done = true; break; }
            if (it > 3 && m > 0.9 * prev) break;
            prev = m;
          }
          if (done) { for (let i = 0; i < n; i++) f[i] = (X[i] - base[i]) / (G * dt); Y = X; } else ok = false;
        }
        if (!ok) { dt *= 0.3; continue; }
        // 오차: 뻣뻣한 성분이 어림을 부풀리지 않게 (1 − γΔs J)⁻¹을 한 번 건다 (ab는 소거로 망가졌으므로 다시 만든다)
        const er = new Float64Array(n);
        for (let q = 0; q < 5; q++) if (E[q]) for (let i = 0; i < n; i++) er[i] += dt * E[q] * K[q][i];
        if (!rhs(s + dt, Y, F, dF)) { dt *= 0.3; continue; }
        ab.fill(0);
        for (let i = 0; i < n; i++) { const r = ROW[i]; ab[i * W + KL] = 1; for (let q = 0; q < r.length; q++) ab[i * W + r[q][0] - i + KL] -= G * dt * dF[i] * r[q][1] * s2h; }
        bandSolve(ab, er);
        let e = 0; for (let i = 0; i < n; i++) e = Math.max(e, Math.abs(er[i]) / (1 + Math.abs(Y[i])));
        e /= tol;
        if (e <= 1) { s += dt; U = Float64Array.from(Y); out.push({ s, U, F: Float64Array.from(F) }); }
        dt *= VZ.clamp(0.9 * Math.pow(Math.max(e, 1e-10), -0.25), 0.2, 4);
      }
      return out;
    }
    const POT = {
      anh: (g) => ({ U: (x) => 0.5 * x * x + g * x ** 4, c: [0, 0.5, g], L: 4, hb: 1, w: Math.max(1, Math.cbrt(6 * g)), M: 70 }),
      well: (hb) => ({ U: (x) => 0.5 * (x * x - 1) ** 2, c: [0.5, -1, 0.5], L: 3, hb, w: 2, M: hb < 0.2 ? 100 : 80 }),
    };
    // 한 번 풀어 저장한다. at(s)는 저장한 걸음 사이를 3차 에르미트 보간으로 읽는다
    function flow(pot, par, tol) {
      const p = POT[pot](par), h = p.L / N, phi = Array.from({ length: N + 1 }, (_, i) => i * h), S = solve(phi.map(p.U), h, p.hb, tol);
      if (!S) return null;
      const at = (s) => {
        let a = 0, b = S.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (S[m].s <= s) a = m; else b = m; }
        const A = S[a], B = S[b], d = B.s - A.s, t = VZ.clamp((s - A.s) / d, 0, 1), t2 = t * t, t3 = t2 * t;
        const U = A.U.map((u, i) => (2 * t3 - 3 * t2 + 1) * u + (t3 - 2 * t2 + t) * d * A.F[i] + (3 * t2 - 2 * t3) * B.U[i] + (t3 - t2) * d * B.F[i]);
        return read(U);
      };
      const read = (U) => {
        let j = 0; for (let i = 1; i <= N; i++) if (U[i] < U[j]) j = i;
        let m = U[j];
        if (j > 0 && j < N) { const b = (U[j + 1] - U[j - 1]) / 2, c = U[j + 1] - 2 * U[j] + U[j - 1]; if (c > 0) m -= (b * b) / (2 * c); }
        return { U, min: m, curv: (-30 * U[0] + 32 * U[1] - 2 * U[2]) / (12 * h * h) };
      };
      return { phi, h, S, at, end: read(S[S.length - 1].U), pot: p };
    }
    // 대각화로 얻는 정확한 값과 V_eff(φ)의 점들 (φ ≤ top)
    function exact(pot, par, top = 1.7) {
      const p = POT[pot](par), { H, o } = hoMatrix(p.hb, p.c[0], p.c[1], p.c[2], p.w, p.M), n = p.M;
      const ground = (J) => {
        const A = H.map((r) => Float64Array.from(r));
        for (let i = 0; i < n - 1; i++) { A[i][i + 1] -= J * o[i]; A[i + 1][i] -= J * o[i]; }
        const { e, V } = eigSym(A), xv = new Float64Array(n);
        for (let i = 0; i < n; i++) xv[i] = (i > 0 ? o[i - 1] * V[i - 1][0] : 0) + (i < n - 1 ? o[i] * V[i + 1][0] : 0);
        let phi = 0, chi = 0;
        for (let m = 0; m < n; m++) { let a = 0; for (let i = 0; i < n; i++) a += V[i][m] * xv[i]; if (m === 0) phi = a; else chi += (2 * a * a) / (e[m] - e[0]); }
        return { E: e[0], phi, chi, gap: (e[1] - e[0]) / p.hb }; // 19장의 Δ₁ = (E₁ − E₀)/ħ. V_eff″과 차원이 같은 것은 Δ₁²이다
      };
      const g0 = ground(0), pts = [[0, g0.E]], dphi = 0.13;
      let J = 0, g = g0;
      for (let i = 0; i < 40 && g.phi < top; i++) { J += dphi / g.chi; g = ground(J); pts.push([g.phi, g.E + J * g.phi]); }
      return { E0: g0.E, curv: 1 / g0.chi, gap: g0.gap, pts };
    }
    return { N, POT, flow, exact, solve };
  })();
  Lab.register({
    id: "lpa-flow", field: "phys", thumb: "curve", layout: "stack",
    title: "국소 퍼텐셜 근사의 흐름 — 요동을 조금씩 켜기",
    desc: "척도 k를 무한대에서 0까지 내리며 퍼텐셜이 유효 퍼텐셜로 바뀌는 것을 보고, 끝 값을 대각화로 얻은 정확한 값과 견줍니다.",
    tags: ["양자역학", "재규격화군", "유효 퍼텐셜", "이중 우물"],
    note: "해볼 것: 비조화 진동자에서는 k = 0의 곡선이 정확한 점과 겹칩니다. 이중 우물에서는 언덕이 깎여 볼록해지는데, ħ를 줄일수록 원점의 휘어진 정도가 정확한 값보다 커집니다. 터널링이 만드는 지수적으로 작은 값을 이 근사가 따라가지 못하기 때문입니다. U₀″(0)이 어림하는 것은 준위의 간격이 아니라 정확한 유효 퍼텐셜의 V<sub>eff</sub>″(0)입니다. 리팀 조절 함수의 흐름을 k = tan θ로 바꾸어 φ의 격자(간격 0.02~0.027, 4차 차분)에서 음함수 방법으로 풀었고, 수치 오차는 화면에 찍힌 자리보다 작습니다. 정확한 값과의 차이는 근사 자체의 것입니다. 단위는 질량과 진동자의 ω가 1이고, 비조화 진동자는 ħ = 1입니다.",
    mount(S) {
      const PRE = { anharmonic: ["anh", 1, 0.5], well: ["well", 1, 0.5], deep: ["well", 1, 0.2] };
      const p0 = PRE[S.el.dataset.preset] || PRE.anharmonic, st = { pot: p0[0], g: p0[1], hb: p0[2], t: 0 };
      const num = (x, d) => { const s = x.toFixed(d); return (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−"); };
      // 슬라이더 t ∈ [0, 1] → θ = (π/2)(1 − t)², 풀이의 변수는 s = π/2 − θ. 작은 k 쪽을 넓게 쓴다
      const sOf = (t) => (Math.PI / 2) * (1 - (1 - t) ** 2), kOf = (t) => (t <= 0 ? Infinity : Math.tan((Math.PI / 2) * (1 - t) ** 2));
      const kFmt = (k) => (k === Infinity ? "∞" : k >= 100 ? k.toFixed(0) : k >= 10 ? k.toFixed(1) : k >= 0.01 || k === 0 ? k.toFixed(3) : k.toFixed(5));
      let fl = null, ex = null, now = null, cE = [], cC = [], timer = 0;
      const par = () => (st.pot === "anh" ? st.g : st.hb), single = () => st.pot === "anh";
      const cv = (c) => (single() ? Math.sqrt(Math.max(0, c)) : c); // 그림에 그리는 휘어진 정도
      function compute() {
        fl = LPA.flow(st.pot, par()); ex = LPA.exact(st.pot, par());
        cE = []; cC = [];
        if (fl) for (let i = 0; i <= 200; i++) { const k = Math.pow(10, -2 + (4 * i) / 200), r = fl.at(Math.PI / 2 - Math.atan(k)); cE.push([k, r.min]); cC.push([k, cv(r.curv)]); }
        move();
      }
      const move = () => { if (fl) now = fl.at(sOf(st.t)); draw(); };
      const mir = (U, f) => { const a = U.map((u, i) => [f.phi[i], u]).filter((q) => q[0] <= 1.75); return a.slice(1).reverse().map(([x, u]) => [-x, u]).concat(a); };
      const [left, right] = S.split(2), O = { aspect: 0.8, minHeight: 260, maxHeight: 340 };
      const c1 = S.canvas({ ...O, parent: left }, (ctx) => {
        if (!fl) return;
        const P = VZ.palette(), at = (x) => fl.end.U[Math.round(x / fl.h)], top = single() ? 1.25 * at(1.2) : Math.max(0.75, 1.3 * at(1.2));
        VZ.chart(ctx, null, { x: [-1.7, 1.7], y: [0, top], xLabel: "φ", title: "(가) Uₖ(φ)", xTicks: [-1, 0, 1], series: [
          { data: mir(Array.from(fl.S[0].U), fl), color: P.dim, width: 1.6, dash: [6, 4] },
          { data: mir(Array.from(fl.end.U), fl), color: P.accent2, width: 1.8 },
          { data: mir(Array.from(now.U), fl), color: P.accent, width: 2.8 },
          { type: "scatter", r: 3, color: P.text, data: ex.pts.flatMap(([x, v]) => (x > 0 ? [[x, v], [-x, v]] : [[x, v]])) }] });
      });
      const c2 = S.canvas({ ...O, parent: right }, (ctx) => {
        if (!fl) return;
        const P = VZ.palette(), one = single(), vx = cv(ex.curv), y1 = one ? 1.18 * Math.max(1, vx) : 0.95, y0 = one ? 0 : -2.1, k = kOf(st.t), kp = VZ.clamp(k, 0.01, 100);
        const lab = one ? "√Uₖ″(0)" : "Uₖ″(0)", C = VZ.chart(ctx, null, { x: [0.01, 100], y: [y0, y1], logX: true, xFmt: (v) => String(Number(v.toPrecision(1))), xLabel: "척도 k (로그 눈금)", title: "(나) Eₖ와 " + lab, margin: { r: 18 },
          hlines: [{ y: ex.E0, color: P.accent, dash: [3, 4] }, { y: vx, color: P.accent2, dash: [3, 4] }], vlines: [{ x: kp, color: P.faint }],
          series: (one ? [] : [{ data: cE.map((q) => [q[0], -q[0] * q[0]]).filter((q) => q[1] > -3), color: P.dim, width: 1.3, dash: [5, 4] }]).concat([{ data: cC, color: P.accent2, width: 2.2 }, { data: cE, color: P.accent, width: 2.4 }]),
          points: [{ x: 0.01, y: ex.E0, color: P.accent, r: 4 }, { x: 0.01, y: vx, color: P.accent2, r: 4 }, { x: kp, y: now.min, color: P.text, r: 4 }, { x: kp, y: cv(now.curv), color: P.text, r: 4 }] });
        // 두 점선의 이름은 위의 것은 위에, 아래 것은 아래에 둔다
        ctx.font = VZ.font(11, false); ctx.textAlign = "right"; const xr = C.box.x + C.box.w - 4;
        [[ex.E0, "정확한 E₀", P.accent], [vx, one ? "정확한 √V″(0)" : "정확한 V″(0)", P.accent2]].sort((a, b) => b[0] - a[0]).forEach(([y, s, col], i) => { ctx.fillStyle = col; ctx.textBaseline = i ? "top" : "bottom"; ctx.fillText(s, xr, C.Y(y) + (i ? 4 : -3)); });
      });
      S.legend([{ label: "(가) 지금의 U<sub>k</sub> · (나) E<sub>k</sub>", color: (P) => P.accent }, { label: "(가) k = 0의 U₀ · (나) 휘어진 정도", color: (P) => P.accent2 }, { label: "(가) 처음의 U · (나) −k² (이중 우물)", color: (P) => P.dim, dash: true }, { label: "정확한 V<sub>eff</sub>", color: (P) => P.text, dot: true }]);
      const set = S.stats([{ k: "k", label: "척도 k" }, { k: "E", label: "E<sub>k</sub> = U<sub>k</sub>의 최솟값" }, { k: "E0", label: "정확한 E₀" }, { k: "dE", label: "k = 0에서 E의 차이" }, { k: "c", label: "U<sub>k</sub>″(0)" }, { k: "c0", label: "정확한 V<sub>eff</sub>″(0)" }, { k: "dc", label: "k = 0에서 U″(0)의 차이" }, { k: "gap", label: "간격의 제곱 Δ₁² (다른 양)" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(150px, 22%), 1fr))";
      const rel = (a, b) => { const r = a / b; return r > 1.5 ? r.toFixed(r < 10 ? 1 : 0) + "배" : (r >= 1 ? "+" : "") + num(100 * (r - 1), 2) + "%"; };
      function draw() {
        c1.redraw(); c2.redraw();
        if (!fl) { ["k", "E", "c", "dE", "dc"].forEach((q) => set(q, "—")); return; }
        set("k", kFmt(kOf(st.t))); set("E", num(now.min, 6)); set("E0", ex.E0.toFixed(6)); set("dE", num(fl.end.min - ex.E0, 5) + " <small>" + rel(fl.end.min, ex.E0) + "</small>");
        set("c", num(now.curv, 5)); set("c0", ex.curv >= 1e-3 ? ex.curv.toFixed(5) : VZ.fmt(ex.curv, 3)); set("dc", num(fl.end.curv - ex.curv, 5) + " <small>" + rel(fl.end.curv, ex.curv) + "</small>"); set("gap", ex.gap ** 2 >= 1e-3 ? (ex.gap ** 2).toFixed(5) : VZ.fmt(ex.gap ** 2, 3));
      }
      // 풀이는 파라미터가 바뀔 때만, 슬라이더가 잠깐 멈춘 뒤에 한다. k 슬라이더는 저장한 풀이를 읽기만 한다
      const later = () => { clearTimeout(timer); timer = setTimeout(compute, 60); };
      const wrap = (get) => get.el.closest(".ctrl");
      S.seg({ label: "퍼텐셜", options: [["anh", "비조화 ½φ² + gφ⁴"], ["well", "이중 우물 ½(φ² − 1)²"]], value: st.pot, onChange: (v) => { st.pot = v; vis(); compute(); } });
      const cG = S.range({ label: "결합 상수 g", min: 0, max: 2, step: 0.05, value: st.g, fmt: (v) => v.toFixed(2), onInput: (v) => { st.g = v; later(); } });
      const cH = S.range({ label: "ħ", min: 0.1, max: 1, step: 0.05, value: st.hb, fmt: (v) => v.toFixed(2), onInput: (v) => { st.hb = v; later(); } });
      const cK = S.range({ label: "척도 k (오른쪽 끝이 0)", min: 0, max: 1, step: 0.002, value: 0, fmt: (v) => kFmt(kOf(v)), onInput: (v) => { st.t = v; stop(); move(); } });
      const vis = () => { wrap(cG).style.display = single() ? "" : "none"; wrap(cH).style.display = single() ? "none" : ""; };
      const stop = () => { lp.stop(); play.textContent = "재생"; };
      const play = S.button("멈춤", () => { if (lp.running) return stop(); if (st.t >= 1) st.t = 0; lp.start(); play.textContent = "멈춤"; }, { primary: true });
      S.button("k = 0으로", () => { stop(); st.t = 1; cK.set(1, false); move(); });
      vis(); compute();
      const lp = S.loop((dt) => { st.t = Math.min(1, st.t + dt / 8); cK.set(st.t, false); if (st.t >= 1) stop(); move(); });
    },
  });

  /* ######################################################################
     양자장론 (대학원) 실험 — 시작
     qft-effective-potential · qft-mexican-hat · qft-beta-shares · ising-correlation-length
     식과 기호는 books/qft/chapters/ch07, ch17, ch19의 본문과 같다.
     ###################################################################### */
  const QFT = (() => {
    const PI2 = Math.PI * Math.PI;
    const num = (x, d) => { if (!isFinite(x)) return "—"; const s = x.toFixed(d); return (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−"); };
    const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
    const pow10 = (n) => "10" + String(Math.round(n)).replace(/./g, (c) => SUP[c]);
    const sci = (x, d = 2) => { // 화면용 과학 표기
      if (x === 0) return "0";
      const a = Math.abs(x); if (a >= 1e-3 && a < 1e5) return num(x, a < 0.1 ? 5 : a < 10 ? 4 : 2);
      let e = Math.floor(Math.log10(a)), m = x / Math.pow(10, e); if (Math.abs(Number(m.toFixed(d))) >= 10) { m /= 10; e++; }
      return num(m, d) + "&nbsp;×&nbsp;10<sup>" + (e < 0 ? "−" : "") + Math.abs(e) + "</sup>";
    };
    // ---- 7장: 1루프 유효 퍼텐셜. ln φ = L로 받는다(φ가 e^(−500)이어도 셈할 수 있게) ----
    // 질량 없는 이론 (eq-coleman-weinberg-massless): 1루프 항 / 트리. 눈금 M = 1
    const ratio0 = (lam, L) => ((3 * lam) / (32 * PI2)) * (2 * L - 25 / 6);
    const lnMin0 = (lam) => 0.5 * ((-32 * PI2) / (3 * lam) + 11 / 3); // eq-fake-minimum-location
    // 질량이 있는 이론 (eq-one-loop-potential-massive): x = λφ²/2m², 대괄호 (1 + x)² ln(1 + x) − x − (3/2)x²
    const brak = (x) => (x < 1e-2 ? (x * x * x) / 3 - x ** 4 / 12 + x ** 5 / 30 : (1 + x) ** 2 * Math.log1p(x) - x - 1.5 * x * x);
    const ratioM = (lam, m2, L) => { // 트리 = (m⁴/λ)(x + x²/6)
      const lx = Math.log(lam / (2 * m2)) + 2 * L, c = lam / (64 * PI2);
      if (lx > 30) return 6 * c * (lx - 1.5); // x가 아주 크면 1/x를 버린다
      if (lx < -30) return 0; // 비는 λx²/192π²쯤이라 0이다. x가 0이 되어 0/0이 나오지 않게 한다
      const x = Math.exp(lx); return (c * brak(x)) / (x + (x * x) / 6);
    };
    // ---- 7장: O(N) 모형 (v = 1). eq-on-background-masses, eq-on-effective-potential-one-loop, eq-on-potential-slope ----
    // mu2는 로그의 눈금의 제곱. 로그는 실수부만 쓴다
    const masses = (lam, f) => [(lam * (3 * f * f - 1)) / 6, (lam * (f * f - 1)) / 6];
    const t4 = (M2, mu2) => (M2 ? M2 * M2 * (Math.log(Math.abs(M2) / mu2) - 1.5) : 0);
    const t2 = (M2, mu2) => (M2 ? M2 * (Math.log(Math.abs(M2) / mu2) - 1) : 0);
    const potON = (lam, mu2, loop, f, N = 2) => { const [h, g] = masses(lam, f); return (lam * (f * f - 1) ** 2) / 24 + (loop ? (t4(h, mu2) + (N - 1) * t4(g, mu2)) / (64 * PI2) : 0); };
    const slopeON = (lam, mu2, loop, f, N = 2) => { const [h, g] = masses(lam, f), one = loop ? (lam / (32 * PI2)) * (t2(h, mu2) + ((N - 1) / 3) * t2(g, mu2)) : 0; return { tree: g, one, sum: g + one }; }; // V′/φ
    function vacON(lam, mu2, loop, N = 2) {
      if (!loop) return 1;
      let a = 0.9, b = 1.6; // V′/φ가 음수에서 양수로 바뀌는 자리
      for (let i = 0; i < 80; i++) { const c = (a + b) / 2; slopeON(lam, mu2, true, c, N).sum < 0 ? (a = c) : (b = c); }
      return (a + b) / 2;
    }
    // 두 성분의 함수 V(√(φ₁² + φ₂²))를 (f, 0)에서 그대로 두 번 수치 미분한다. dir 0: 지름, 1: 접선
    function curvON(lam, mu2, loop, f, dir, N = 2) {
      const h = 2e-4, V = (s) => potON(lam, mu2, loop, dir ? Math.hypot(f, s) : f + s, N);
      return (-V(2 * h) + 16 * V(h) - 30 * V(0) + 16 * V(-h) - V(-2 * h)) / (12 * h * h);
    }
    // ---- 17장: eq-beta-share-vector-ghost, eq-matter-beta-contributions. 물질은 기본 표현(T = ½)의 디랙장과 복소 스칼라 ----
    const shares = (N, nf, ns) => ({ vec: (10 / 3) * N, gh: N / 3, dir: (4 / 3) * nf * 0.5, sc: (1 / 3) * ns * 0.5, b0: (22 * N - 4 * nf - ns) / 6, six: 22 * N - 4 * nf - ns });
    // ---- 19장: 2차원 이징 모형 (𝒥 = 1, a = 1) ----
    const TC = 2 / Math.log(1 + Math.SQRT2);
    const xiExact = (T) => (T > TC + 1e-9 ? 1 / (Math.log(1 / Math.tanh(1 / T)) - 2 / T) : Infinity); // ln coth K − 2K
    // 스벤센-왕 덩어리 갱신. 나란한 이웃을 확률 1 − e^(−2K)로 잇고 덩어리마다 ½로 뒤집는다.
    // 덩어리를 쓰면 ⟨s_x s_y⟩ = (x와 y가 같은 덩어리일 확률)이므로 스핀의 곱 대신 이것을 평균한다(흩어짐이 훨씬 작다)
    function ising(L, T, seed) {
      const n = L * L, s = new Int8Array(n).fill(1), par = new Int32Array(n), lab = new Int32Array(n), sg = new Int8Array(n), r = VZ.rng(seed), p = 1 - Math.exp(-2 / T), H = L >> 1;
      const head = new Int32Array(n), next = new Int32Array(n), row = new Int32Array(n), cnt = new Int32Array(n);
      const find = (i) => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
      const join = (i, j) => { const a = find(i), b = find(j); if (a !== b) a < b ? (par[b] = a) : (par[a] = b); };
      let nc = 0;
      function sweep() {
        for (let i = 0; i < n; i++) par[i] = i;
        for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) {
          const i = y * L + x, a = y * L + ((x + 1) % L), b = ((y + 1) % L) * L + x;
          if (s[i] === s[a] && r() < p) join(i, a);
          if (s[i] === s[b] && r() < p) join(i, b);
        }
        nc = 0;
        for (let i = 0; i < n; i++) { const q = find(i); if (q === i) { lab[i] = nc; sg[nc++] = r() < 0.5 ? 1 : -1; } else lab[i] = lab[q]; } // 뿌리는 덩어리의 가장 작은 번호라 먼저 나온다
        for (let i = 0; i < n; i++) s[i] *= sg[lab[i]];
      }
      // G[r]: 축을 따라 r칸 떨어진 두 점의 상관, C[r]: 한 줄에 걸쳐 더한 상관. 가로와 세로를 평균해 더한다
      function measure(G, C) {
        const w = 1 / (2 * n);
        if (G) for (let d = 0; d <= H; d++) {
          let c = 0;
          for (let y = 0; y < L; y++) { const o = y * L, o2 = ((y + d) % L) * L; for (let x = 0; x < L; x++) { const q = lab[o + x], x2 = x + d; if (q === lab[o + (x2 < L ? x2 : x2 - L)]) c++; if (q === lab[o2 + x]) c++; } }
          G[d] += c * w;
        }
        for (let dir = 0; dir < 2; dir++) {
          head.fill(-1, 0, nc); let e = 0;
          for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) {
            const q = lab[dir ? x * L + y : y * L + x], h = head[q];
            if (h >= 0 && row[h] === y) cnt[h]++; else { row[e] = y; cnt[e] = 1; next[e] = h; head[q] = e++; }
          }
          for (let q = 0; q < nc; q++) for (let a = head[q]; a >= 0; a = next[a]) {
            C[0] += cnt[a] * cnt[a] * w;
            for (let b = next[a]; b >= 0; b = next[b]) { let d = row[a] - row[b]; if (d > H) d = L - d; C[d] += (2 * d === L ? 2 : 1) * cnt[a] * cnt[b] * w; } // 줄 쌍 (i, i ± d)의 평균
          }
        }
      }
      return { s, sweep, measure, H };
    }
    // C(r) ∝ cosh((L/2 − r)/ξ)이면 [C(r − 1) + C(r + 1)]/2C(r) = cosh(1/ξ)이다. r ≥ 2를 모아 비를 잡는다. 묶음마다 [분자, 분모]
    const pair = (C, H) => { let a = 0, b = 0; for (let d = 2; d <= H; d++) { a += C[d - 1] + C[d < H ? d + 1 : H - 1]; b += 2 * C[d]; } return [a, b]; };
    const xiOf = (a, b) => (a > b && b > 0 ? 1 / Math.acosh(a / b) : Infinity);
    return { num, pow10, sci, ratio0, lnMin0, brak, ratioM, masses, potON, slopeON, vacON, curvON, shares, TC, xiExact, ising, pair, xiOf };
  })();

  /* ======================================================================
     28. 1루프 유효 퍼텐셜과 믿을 수 없는 최소점 (양자장론 7장)
     ====================================================================== */
  Lab.register({
    id: "qft-effective-potential", field: "phys", thumb: "curve", layout: "stack",
    title: "1루프 유효 퍼텐셜 — 새 최소점은 믿을 수 있는가",
    desc: "φ⁴ 이론의 1루프 퍼텐셜을 트리와 견줍니다. 보정이 트리의 절반을 넘어 1루프를 믿을 수 없는 구간을 띠로 칠하고, 질량 없는 이론의 새 최소점이 언제나 그 안에 있음을 봅니다.",
    tags: ["양자장론", "유효 퍼텐셜", "콜먼-와인버그", "1루프"],
    note: "해볼 것: 질량 없는 이론에서 λ를 0.1까지 줄여 봅니다. 새 최소점은 φ = e<sup>−524.5</sup>M까지 밀려나지만 (가)의 그림은 눈금의 숫자만 바뀔 뿐 그대로이고, 최소점은 여전히 띠 안에 있습니다. 질량이 있는 이론에는 새 최소점이 없고, m²을 아주 작게 하면 φ = 0에서 정한 λ로는 로그가 커져 띠가 가까이 다가옵니다. 띠는 1루프 항의 크기가 트리의 절반을 넘는 곳입니다(그림 7-5는 반대로 믿을 수 있는 쪽을 칠했습니다). 질량 없는 이론은 V″(0) = 0, V⁗(M) = λ로, 질량이 있는 이론은 V″(0) = m², V⁗(0) = λ로 정했으므로 두 λ는 같은 수가 아닙니다. φ의 단위는 앞의 이론에서 M이고, 뒤의 이론에서는 m² = 1일 때의 m입니다. m² &lt; 0이면 트리가 최소점에서 0이라 이 비를 쓸 수 없습니다. 그 경우는 다음 절의 실험이 다룹니다.",
    mount(S) {
      const LAM = [0.1, 0.2, 0.3, 0.6, 1, 2, 3, 5, 7, 10, 12, 15], LN10 = Math.LN10, { num, sci, pow10 } = QFT;
      const st = { m: S.el.dataset.preset === "massive" ? "pos" : "zero", lam: S.el.dataset.preset === "massive" ? 0.6 : 10, lm: 0, phi: 2 };
      const zero = () => st.m === "zero", m2 = () => Math.pow(10, st.lm);
      const rat = (L) => (zero() ? QFT.ratio0(st.lam, L) : QFT.ratioM(st.lam, m2(), L));
      // 비가 q가 되는 ln φ (둘 다 φ와 함께 커지는 함수)
      const at = (q) => { let a = -2000, b = 2000; for (let i = 0; i < 70; i++) { const c = (a + b) / 2; rat(c) < q ? (a = c) : (b = c); } return (a + b) / 2; };
      const tree = (p) => (zero() ? 0 : 0.5 * m2() * p * p) + (st.lam * p ** 4) / 24;
      const [left, right] = S.split(2), O = { aspect: 0.8, minHeight: 260, maxHeight: 330 };
      const c1 = S.canvas({ ...O, parent: left }, (ctx) => {
        const P = VZ.palette(), hi = at(0.7) / LN10, hb = at(0.5) / LN10, band = VZ.alpha(P.warn, 0.16);
        const base = zero() ? 0 : Math.log10(Math.sqrt((2 * m2()) / st.lam)), lo = zero() ? at(-1.3) / LN10 : base - 0.22 * (hi - base), lb = zero() ? at(-0.5) / LN10 : null;
        const step = [1, 2, 5, 10, 20, 50, 100, 200].find((s) => (hi - lo) / s <= (S.view.clientWidth < 520 ? 4.5 : 6)) || 500, tk = []; for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) tk.push(v);
        const d = []; for (let i = 0; i <= 200; i++) { const x = lo + ((hi - lo) * i) / 200; d.push([x, 1 + rat(x * LN10)]); }
        const px = Math.log10(st.phi), C = VZ.chart(ctx, null, { x: [lo, hi], y: [-0.45, 1.85], xLabel: "φ (로그 눈금)", title: "(가) 1루프까지의 퍼텐셜 ÷ 트리", margin: { r: 18 }, xTicks: tk, xFmt: pow10, yTicks: [0, 0.5, 1, 1.5],
          bands: [{ x0: hb, x1: hi, color: band }].concat(zero() ? [{ x0: lo, x1: lb, color: band }] : []), hlines: [{ y: 0, color: P.axis, dash: [] }],
          series: [{ data: [[lo, 1], [hi, 1]], color: P.dim, width: 1.8, dash: [7, 5] }, { data: d, color: P.accent, width: 2.6 }],
          points: px >= lo && px <= hi ? [{ x: px, y: 1 + rat(Math.log(st.phi)), color: P.text, r: 4.5 }] : [] });
        ctx.font = VZ.font(11.5, false, 600); ctx.textBaseline = "bottom";
        if (zero()) {
          const L = QFT.lnMin0(st.lam), x = C.X(L / LN10), y = C.Y(1 + rat(L)); ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
          ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("새 최소점", x + 7, y + 5);
        }
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(zero() ? "못 믿는 띠" : "", C.box.x + 5, C.box.y + 4);
        ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText("못 믿는 띠", C.box.x + C.box.w - 4, C.box.y + C.box.h - 5);
      });
      const c2 = S.canvas({ ...O, parent: right }, (ctx) => {
        const P = VZ.palette(), band = VZ.alpha(P.warn, 0.16), T = [], V = [];
        if (zero()) { // u = φ/φ_*, 세로의 단위는 λ²φ_*⁴/256π²: V_eff = u⁴(ln u² − ½)
          const u1 = 1.55, k = (32 * Math.PI ** 2) / (3 * st.lam), L = QFT.lnMin0(st.lam);
          for (let i = 0; i <= 240; i++) { const u = (i * u1) / 240, t = k * u ** 4; T.push([u, t]); V.push([u, i ? t * (1 + rat(L + Math.log(u))) : 0]); }
          const C = VZ.chart(ctx, null, { x: [0, u1], y: [-0.75, 1.25], xLabel: "φ ÷ 새 최소점의 φ", title: "(나) 새 최소점 둘레의 퍼텐셜", margin: { r: 18 }, bands: [{ x0: 0, x1: u1, color: band }], hlines: [{ y: 0, color: P.axis, dash: [] }], series: [{ data: T, color: P.dim, width: 1.8, dash: [7, 5] }, { data: V, color: P.accent, width: 2.6 }], points: [{ x: 1, y: -0.5, color: P.accent2, r: 5 }] });
          ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText("모두 못 믿는 띠 안", C.box.x + C.box.w - 5, C.box.y + C.box.h - 5);
        } else {
          const p1 = 5, hb = Math.exp(Math.min(50, at(0.5)));
          for (let i = 0; i <= 200; i++) { const p = (i * p1) / 200, t = tree(p); T.push([p, t]); V.push([p, i ? t * (1 + rat(Math.log(p))) : 0]); }
          const C = VZ.chart(ctx, null, { x: [0, p1], y: [0, 1.12 * Math.max(T[200][1], Math.min(V[200][1], 1.6 * T[200][1]))], xLabel: "φ", title: "(나) 퍼텐셜", margin: { l: 50, r: 18 }, bands: hb < p1 ? [{ x0: hb, x1: p1, color: band }] : [], series: [{ data: V, color: P.accent, width: 3.4 }, { data: T, color: P.dim, width: 1.8, dash: [7, 5] }], points: [{ x: st.phi, y: tree(st.phi) * (1 + rat(Math.log(st.phi))), color: P.text, r: 4.5 }] });
          if (hb < p1) { ctx.fillStyle = P.dim; ctx.font = VZ.font(11, false); ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText("못 믿는 띠", C.box.x + C.box.w - 4, C.box.y + C.box.h - 5); }
        }
      });
      S.legend([{ label: "1루프까지의 V<sub>eff</sub>", color: (P) => P.accent }, { label: "트리", color: (P) => P.dim, dash: true }, { label: "새 최소점", color: (P) => P.accent2, dot: true }, { label: "고른 φ", color: (P) => P.text, dot: true }, { label: "1루프를 믿을 수 없는 구간", color: (P) => VZ.alpha(P.warn, 0.5) }]);
      const set = S.stats([{ k: "t", label: "고른 φ의 트리 값" }, { k: "v", label: "고른 φ의 V<sub>eff</sub>" }, { k: "r", label: "보정 ÷ 트리" }, { k: "s", label: "새 최소점 φ<sub>*</sub>" }, { k: "sr", label: "φ<sub>*</sub>에서 보정 ÷ 트리" }, { k: "ll", label: "φ<sub>*</sub>에서 λ ln(φ²/M²)" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(140px, 30%), 1fr))";
      function draw() {
        c1.redraw(); c2.redraw();
        const t = tree(st.phi), r = rat(Math.log(st.phi));
        set("t", sci(t)); set("v", Math.abs(t * (1 + r)) < 1e5 && Math.abs(t) >= 1e-3 ? num(t * (1 + r), 8 - Math.max(0, Math.ceil(Math.log10(t)))) : sci(t * (1 + r)));
        set("r", num(100 * r, Math.abs(r) < 0.01 ? 3 : 1) + "%" + (Math.abs(r) > 0.5 ? " <small>띠&nbsp;안</small>" : "") + " <small>보정&nbsp;" + sci(t * r) + "</small>");
        if (zero()) {
          const L = QFT.lnMin0(st.lam);
          set("s", L > -7 ? num(Math.exp(L), 4) + " M" : "e<sup>" + num(L, 1) + "</sup> M <small>=&nbsp;10<sup>" + num(L / LN10, 1) + "</sup>&nbsp;M</small>"); set("sr", num(rat(L), 4) + " <small>띠&nbsp;안</small>"); set("ll", num(2 * L * st.lam, 1));
        } else { set("s", "없음 <small>φ&nbsp;=&nbsp;0뿐</small>"); set("sr", "—"); set("ll", "—"); }
      }
      S.seg({ label: "질량 항", options: [["zero", "m² = 0 (눈금 M)"], ["pos", "m² > 0"]], value: st.m, onChange: (v) => { st.m = v; vis(); draw(); } });
      const cM = S.range({ label: "m²", min: -3, max: 1, step: 0.1, value: st.lm, fmt: (v) => { const x = Math.pow(10, v); return x.toFixed(x < 0.01 ? 4 : x < 0.1 ? 3 : 2); }, onInput: (v) => { st.lm = v; draw(); } });
      S.range({ label: "결합 λ", min: 0, max: LAM.length - 1, step: 1, value: LAM.indexOf(st.lam), fmt: (i) => String(LAM[i]), onInput: (i) => { st.lam = LAM[i]; draw(); } });
      S.range({ label: "고른 φ", min: 0.1, max: 5, step: 0.1, value: st.phi, fmt: (v) => v.toFixed(1), onInput: (v) => { st.phi = v; draw(); } });
      const vis = () => { cM.el.closest(".ctrl").style.display = zero() ? "none" : ""; };
      vis(); draw();
    },
  });

  /* ======================================================================
     29. O(2) 퍼텐셜과 골드스톤 방향 (양자장론 7장)
     ====================================================================== */
  Lab.register({
    id: "qft-mexican-hat", field: "phys", thumb: "orbit", layout: "stack",
    title: "O(2) 퍼텐셜 — 바닥의 원과 골드스톤 방향",
    desc: "바닥의 원에 앉은 장을 지름 방향과 접선 방향으로 조금 밀어 두 진동수가 어디서 오는지 봅니다. 1루프 보정을 켜면 원의 반지름은 바뀌지만 접선 방향의 곡률은 최소점에서 0입니다.",
    tags: ["양자장론", "자발적 대칭 깨짐", "골드스톤 정리", "유효 퍼텐셜"],
    note: "해볼 것: k = 0에서 접선 방향은 밀어 놓은 자리에 그대로 있습니다. 바닥의 원을 따라가면 퍼텐셜이 늘지 않아 되돌리는 힘이 없기 때문입니다. 1루프를 켜고 λ를 12로 올리면 바닥의 원이 커지는데, 접선 곡률의 트리 몫과 1루프 몫이 정확히 지워져 합은 0입니다. 자리 f를 최소점에서 옮기면 지워지지 않습니다. 진동수는 ω² = k² + 곡률이고, 1루프에서는 곡률이 질량의 어림이므로(정확한 질량은 Γ<sup>(2)</sup>의 영점) 지름 방향의 ω도 어림입니다. 곡률은 두 성분의 함수 V<sub>eff</sub>(φ₁, φ₂)를 그대로 수치 미분한 것이라 0을 미리 넣지 않았습니다. 단위는 v = 1이고, 로그의 실수부만 씁니다. (가)의 점은 공간의 한 곳에서 본 장이며 미는 크기는 보이도록 키웠습니다.",
    mount(S) {
      const { num } = QFT, st = { loop: S.el.dataset.preset === "loop", lam: 0.6, mu: 1, k: 0, f: 1, t: 0 }, AMP = 0.2;
      let q = {};
      function compute() {
        const mh2 = st.lam / 3, mu2 = st.mu * st.mu * mh2, a = [st.lam, mu2, st.loop], vac = QFT.vacON(...a), f = st.f * vac;
        q = { mh2, a, vac, f, V0: QFT.potON(...a, vac), Vf: QFT.potON(...a, f), s: QFT.slopeON(...a, f), cr: QFT.curvON(...a, f, 0) / mh2, ct: QFT.curvON(...a, f, 1) / mh2 };
        q.r0 = st.f === 1 ? q.cr : QFT.curvON(...a, vac, 0) / mh2; q.g0 = st.f === 1 ? q.ct : QFT.curvON(...a, vac, 1) / mh2;
        q.wh = Math.sqrt(st.k ** 2 + q.r0); q.wg = Math.sqrt(Math.max(0, st.k ** 2 + (Math.abs(q.g0) < 1e-6 ? 0 : q.g0)));
      }
      const unit = () => st.lam / 24, pot = (x) => QFT.potON(...q.a, x); // 세로 단위 λv⁴/24
      const [left, right] = S.split(2), O = { aspect: 0.82, minHeight: 270, maxHeight: 340 };
      const c1 = S.canvas({ ...O, parent: left }, (ctx, w, h) => {
        const P = VZ.palette(), cx = w / 2, cy = h / 2 + 10, R = Math.min(w / 2 - 14, h / 2 - 24), X = 1.62, k = R / X, bg = VZ.parse(P.bg), hi = VZ.parse(P.accent);
        // 회전 대칭이므로 바깥부터 원을 겹쳐 칠한다. 낮을수록 진하다
        for (let i = 64; i > 0; i--) { const r = (i * X) / 64, z = VZ.clamp((pot(r) - q.V0) / unit(), 0, 2.2), t = 0.5 * Math.exp(-2.2 * z); ctx.fillStyle = `rgb(${bg.map((v, j) => Math.round(v + (hi[j] - v) * t)).join(",")})`; ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, 7); ctx.fill(); }
        ctx.strokeStyle = P.axis; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
        const ring = (r, col, lw, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, 7); ctx.stroke(); ctx.setLineDash([]); };
        if (st.loop) ring(1, P.dim, 1.6, [6, 5]);
        ring(q.vac, P.text, 2, []);
        ctx.lineWidth = 2.4; ctx.strokeStyle = ctx.fillStyle = P.accent; const y0 = cy; VZ.arrow(ctx, cx + q.vac * k, y0, cx + (q.vac + 0.42) * k, y0, 8);
        ctx.strokeStyle = ctx.fillStyle = P.accent2; VZ.arrow(ctx, cx + q.vac * k, y0, cx + q.vac * k, y0 - 0.5 * k, 8);
        if (st.f !== 1) { ctx.strokeStyle = P.warn; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(cx + q.f * k, cy, 6, 0, 7); ctx.stroke(); }
        // 공간의 한 곳에서 본 장: 지름 방향 a cos ω_h t, 접선 방향 a cos ω_G t
        const r = q.vac + AMP * Math.cos(q.wh * st.t), th = (AMP * Math.cos(q.wg * st.t)) / q.vac; ctx.fillStyle = P.text; ctx.strokeStyle = P.bg; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx + r * k * Math.cos(th), cy - r * k * Math.sin(th), 6, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("(가) 위에서 본 퍼텐셜", 10, 4);
        ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "right"; ctx.fillText("φ₁", cx + R - 2, cy + 5); ctx.textAlign = "left"; ctx.fillText("φ₂", cx + 6, cy - R + 2);
      });
      const c2 = S.canvas({ ...O, parent: right }, (ctx) => {
        const P = VZ.palette(), u = unit(), a = [], b = [];
        for (let i = -80; i <= 80; i++) { const s = (i * 0.6) / 80; a.push([s, (pot(q.f + s) - q.Vf) / u]); b.push([s, (pot(Math.hypot(q.f, s)) - q.Vf) / u]); }
        VZ.chart(ctx, null, { x: [-0.6, 0.6], y: [-0.5, 1.5], xLabel: "벗어난 거리 (단위 v)", title: "(나) 늘어난 퍼텐셜 (단위 λv⁴/24)", margin: { r: 16 }, xTicks: [-0.4, 0, 0.4], yTicks: [-0.5, 0, 0.5, 1, 1.5], hlines: [{ y: 0, color: P.axis, dash: [] }], series: [{ data: a, color: P.accent, width: 2.4 }, { data: b, color: P.accent2, width: 2.6 }], points: [{ x: 0, y: 0, color: st.f === 1 ? P.text : P.warn, r: 4.5 }] });
      });
      const TW = 20;
      const c3 = S.canvas({ aspect: 0.26, minHeight: 180, maxHeight: 220 }, (ctx) => {
        const P = VZ.palette(), A = [], B = [], t1 = Math.max(TW, st.t), t0 = t1 - TW;
        for (let i = 0; i <= 300; i++) { const t = t0 + (i * (Math.min(t1, Math.max(st.t, 0.01)) - t0)) / 300; A.push([t, Math.cos(q.wh * t)]); B.push([t, Math.cos(q.wg * t)]); }
        VZ.chart(ctx, null, { x: [t0, t1], y: [-1.25, 1.25], xLabel: "시간 (단위: h의 질량의 역수)", title: "(다) 최소점 둘레의 작은 진동", margin: { r: 16 }, yTicks: [-1, 0, 1], hlines: [{ y: 0, color: P.axis, dash: [] }], series: [{ data: A, color: P.accent, width: 2.2 }, { data: B, color: P.accent2, width: 2.6 }], points: [{ x: st.t, y: Math.cos(q.wh * st.t), color: P.accent, r: 4 }, { x: st.t, y: Math.cos(q.wg * st.t), color: P.accent2, r: 4 }] });
      });
      S.legend([{ label: "지름 방향 h", color: (P) => P.accent }, { label: "접선 방향 π (골드스톤)", color: (P) => P.accent2 }, { label: "바닥의 원", color: (P) => P.text }, { label: "트리의 원 φ = v", color: (P) => P.dim, dash: true }, { label: "옮긴 자리 f", color: (P) => P.warn, dot: true }]);
      const set = S.stats([{ k: "v", label: "바닥의 반지름 φ<sub>*</sub>/v" }, { k: "m", label: "m<sub>h</sub>² = λv²/3" }, { k: "cr", label: "f에서 지름 곡률 ÷ m<sub>h</sub>²" }, { k: "ct", label: "f에서 접선 곡률 ÷ m<sub>h</sub>²" }, { k: "g", label: "접선: 트리의 몫 M<sub>G</sub>² ÷ m<sub>h</sub>²" }, { k: "o", label: "접선: 1루프의 몫 ÷ m<sub>h</sub>²" }, { k: "wh", label: "지름 방향의 ω ÷ m<sub>h</sub>" }, { k: "wg", label: "접선 방향의 ω ÷ m<sub>h</sub>" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(140px, 22%), 1fr))";
      function draw() { c1.redraw(); c2.redraw(); c3.redraw(); }
      function all() {
        compute(); draw();
        set("v", num(q.vac, 6)); set("m", num(q.mh2, 3) + " v²"); set("cr", num(q.cr, 5)); set("ct", num(q.ct, 7)); set("g", num(q.s.tree / q.mh2, 7)); set("o", num(q.s.one / q.mh2, 7));
        set("wh", num(q.wh, 4) + " <small>√(k²&nbsp;+&nbsp;지름&nbsp;곡률)</small>"); set("wg", num(q.wg, 4) + (st.k ? " <small>=&nbsp;k</small>" : " <small>되돌리는&nbsp;힘&nbsp;없음</small>"));
      }
      S.seg({ label: "퍼텐셜", options: [["0", "트리"], ["1", "1루프까지"]], value: st.loop ? "1" : "0", onChange: (v) => { st.loop = v === "1"; vis(); all(); } });
      S.range({ label: "결합 λ", min: 0.2, max: 12, step: 0.2, value: st.lam, fmt: (v) => v.toFixed(1), onInput: (v) => { st.lam = v; all(); } });
      const cMu = S.range({ label: "<i style=\"font-style:normal\">로그의 눈금 μ/m<sub>h</sub></i>", min: 0.7, max: 2, step: 0.05, value: st.mu, fmt: (v) => v.toFixed(2), onInput: (v) => { st.mu = v; all(); } });
      S.range({ label: "<i style=\"font-style:normal\">파수 k/m<sub>h</sub> (진동의 모양)</i>", min: 0, max: 2, step: 0.1, value: st.k, fmt: (v) => v.toFixed(1), onInput: (v) => { st.k = v; st.t = 0; all(); } });
      const cF = S.range({ label: "<i style=\"font-style:normal\">곡률을 재는 자리 f/φ<sub>*</sub></i>", min: 0.7, max: 1.3, step: 0.01, value: 1, fmt: (v) => v.toFixed(2), onInput: (v) => { st.f = v; all(); } });
      const play = S.button("멈춤", () => { play.textContent = lp.toggle() ? "멈춤" : "재생"; }, { primary: true });
      S.button("f를 최소점으로", () => cF.set(1)); S.button("다시 밀기", () => { st.t = 0; draw(); });
      const vis = () => { cMu.el.closest(".ctrl").style.display = st.loop ? "" : "none"; };
      vis(); all();
      const lp = S.loop((dt) => { st.t += 2.2 * dt; c1.redraw(); c3.redraw(); });
    },
  });

  /* ======================================================================
     30. 양-밀스 β 함수의 몫 (양자장론 17장)
     ====================================================================== */
  Lab.register({
    id: "qft-beta-shares", field: "phys", thumb: "bars", layout: "stack",
    title: "β 함수의 몫 — 누가 결합을 줄이고 누가 키우는가",
    desc: "SU(N) 게이지 이론의 b₀를 벡터, 유령, 페르미온, 스칼라의 몫으로 쌓고, b₀의 부호에 따라 결합이 어느 쪽으로 흐르는지 봅니다.",
    tags: ["양자장론", "게이지 이론", "점근적 자유", "β 함수"],
    note: "해볼 것: SU(3)에서 n<sub>f</sub>를 16에서 17로 올리면 b₀의 부호가 바뀌고, (다)의 곡선이 오른쪽으로 갈수록 커지는 쪽으로 뒤집힙니다. 물질은 모두 기본 표현(T = ½)에 있고, n<sub>f</sub>는 디랙장, n<sub>s</sub>는 복소 스칼라의 수입니다. 디랙장 하나는 바일장 둘과 같으므로 약한 SU(2)의 바일 이중항 12개는 n<sub>f</sub> = 6으로 적었습니다. β = −b₀g³/16π²이고, 결합은 α = g²/4π로 그립니다. (다)는 μ = m<sub>Z</sub> = 91.19 GeV의 값에서 출발한 1루프 식이며 모든 눈금에서 장의 수가 같다고 놓았습니다. 실제로는 무거운 입자의 질량을 지날 때 장의 수가 바뀝니다. α가 1에 가까워지면 1루프를 믿을 수 없고, 곡선이 끝나는 자리의 극은 그 경고로 읽습니다.",
    mount(S) {
      const { num, pow10 } = QFT, MZ = 91.19, PRE = { qcd: [3, 6, 0, 0.118], weak: [2, 6, 1, 1 / 29.589] }, p0 = PRE[S.el.dataset.preset] || PRE.qcd, st = { N: p0[0], nf: p0[1], ns: p0[2], a0: p0[3], lmu: 3 };
      const frac = (six) => { let a = Math.abs(six), b = 6; for (const d of [2, 3]) if (a % d === 0 && b % d === 0) { a /= d; b /= d; } return (six < 0 ? "−" : "") + (b === 1 ? a : a + "/" + b); };
      const inv = (b0, lm) => 1 / st.a0 + (b0 / (2 * Math.PI)) * (lm * Math.LN10 - Math.log(MZ)); // 1/α는 ln μ의 일차식
      const COL = (P) => ({ vec: P.accent, gh: VZ.mix(P.accent, P.bg, 0.45), dir: P.accent2, sc: P.warn });
      let q = {};
      const c1 = S.canvas({ height: 150 }, (ctx, w) => {
        const P = VZ.palette(), C = COL(P), R = q.vec + q.gh, L = q.dir + q.sc, x0 = 14, x1 = w - 14, lo = -Math.max(L, 0.3 * R) * 1.06, hi = R * 1.1, X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("(가) b₀의 몫", x0, 5);
        const y = 52, bh = 34, y2 = 108, seg = (a, b, col, s) => { const l = X(Math.min(a, b)), r = X(Math.max(a, b)); if (r - l < 0.3) return; ctx.fillStyle = col; ctx.fillRect(l, y, Math.max(1, r - l - 1), bh); ctx.font = VZ.font(12, true, 600); if (ctx.measureText(s).width + 8 < r - l) { const [cr, cg, cb] = VZ.parse(col); ctx.fillStyle = 0.3 * cr + 0.59 * cg + 0.11 * cb > 140 ? "#111" : "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, (l + r) / 2, y + bh / 2 + 1); } };
        seg(0, q.vec, C.vec, frac(20 * st.N)); seg(q.vec, R, C.gh, frac(2 * st.N)); seg(0, -q.dir, C.dir, frac(4 * st.nf)); seg(-q.dir, -L, C.sc, frac(st.ns));
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11.5, false); ctx.textBaseline = "bottom"; ctx.textAlign = "left"; ctx.fillText(w - X(0) > 110 ? "결합을 줄인다 →" : "줄인다 →", X(0) + 6, y - 6); ctx.textAlign = "right"; if (X(0) - x0 > 90) ctx.fillText("← 키운다", X(0) - 6, y - 6);
        // 합
        const c = q.b0 > 0 ? P.ok : q.b0 < 0 ? P.bad : P.dim, xe = X(q.b0); ctx.fillStyle = c; ctx.fillRect(Math.min(X(0), xe), y2, Math.max(1.5, Math.abs(xe - X(0))), 14);
        ctx.fillStyle = P.text; ctx.font = VZ.font(13, false, 700); ctx.textAlign = xe > w * 0.6 ? "right" : "left"; ctx.textBaseline = "top"; ctx.fillText("합 b₀ = " + frac(q.six), ctx.textAlign === "right" ? xe : Math.max(x0, Math.min(X(0), xe)), y2 + 20);
        ctx.strokeStyle = P.text; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X(0), y - 18); ctx.lineTo(X(0), y2 + 16); ctx.stroke();
      });
      const [left, right] = S.split(2), O = { aspect: 0.72, minHeight: 240, maxHeight: 300 };
      const c2 = S.canvas({ ...O, parent: left }, (ctx) => {
        const P = VZ.palette(), f = (n) => (22 * st.N - 4 * n - st.ns) / 6, z = q.nc, y1 = f(0) * 1.12, y0 = Math.min(-3, f(36) * 1.1);
        const C = VZ.chart(ctx, null, { x: [0, 37], y: [y0, y1], xLabel: "디랙장의 수", title: "(나) 디랙장의 수와 b₀", margin: { r: 16 }, xTicks: [0, 6, 12, 18, 24, 30, 36], hbands: [{ y0, y1: 0, color: VZ.alpha(P.bad, 0.1) }], hlines: [{ y: 0, color: P.axis, dash: [] }], series: [{ data: [[0, f(0)], [36, f(36)]], color: P.accent, width: 2.4 }], points: [{ x: st.nf, y: q.b0, color: P.text, r: 5 }] });
        ctx.fillStyle = P.dim; ctx.font = VZ.font(11.5, false); ctx.textAlign = "left"; ctx.textBaseline = "bottom"; ctx.fillText("점근적 자유가 없다", C.box.x + 6, C.box.y + C.box.h - 5);
        if (z > 0 && z < 36) { ctx.strokeStyle = P.bad; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(C.X(z), C.Y(0), 5.5, 0, 7); ctx.stroke(); ctx.fillStyle = P.text; ctx.font = VZ.font(12, false, 600); const rt = C.X(z) > C.box.x + C.box.w - 80; ctx.textAlign = rt ? "right" : "left"; ctx.fillText(num(z, z % 1 ? (z * 2) % 1 ? 2 : 1 : 0) + "개에서 0", rt ? C.box.x + C.box.w : C.X(z) + 6, C.Y(0) - (rt ? 36 : 9)); }
      });
      const c3 = S.canvas({ ...O, parent: right }, (ctx) => {
        const P = VZ.palette(), d = [], top = Math.max(0.4, 1.6 * st.a0), i0 = inv(q.b0, st.lmu);
        for (let i = 0; i <= 500; i++) { const l = (i * 6) / 500, v = inv(q.b0, l); d.push([l, v > 0 ? 1 / v : NaN]); }
        const lp = Math.log10(MZ) - (2 * Math.PI) / (q.b0 * st.a0 * Math.LN10), inside = isFinite(lp) && lp > 0 && lp < 6;
        const C = VZ.chart(ctx, null, { x: [-0.08, 6.08], y: [0, top], xLabel: "눈금 μ (GeV, 로그 눈금)", title: "(다) 결합의 흐름 α(μ)", margin: { r: 18 }, xTicks: [0, 1, 2, 3, 4, 5, 6], xFmt: pow10, bands: inside ? [q.b0 > 0 ? { x0: 0, x1: lp, color: VZ.alpha(P.bad, 0.12) } : { x0: lp, x1: 6, color: VZ.alpha(P.bad, 0.12) }] : [], vlines: inside ? [{ x: lp, color: P.bad }] : [], series: [{ data: [[0, st.a0], [6, st.a0]], color: P.dim, width: 1.4, dash: [5, 5] }, { data: d, color: P.accent, width: 2.6 }], points: [{ x: Math.log10(MZ), y: st.a0, color: P.accent2, r: 4.5 }].concat(i0 > 0 && 1 / i0 < top ? [{ x: st.lmu, y: 1 / i0, color: P.text, r: 5 }] : []) });
        ctx.fillStyle = P.accent2; ctx.font = VZ.font(11.5, false, 600); ctx.textAlign = "left"; ctx.textBaseline = q.b0 < 0 ? "top" : "bottom"; ctx.fillText("Z의 질량", C.X(Math.log10(MZ)) + 7, C.Y(st.a0) + (q.b0 < 0 ? 6 : -5));
      });
      S.legend([{ label: "벡터 10N/3", color: (P) => COL(P).vec }, { label: "유령 N/3", color: (P) => COL(P).gh }, { label: "디랙장 −2n<sub>f</sub>/3", color: (P) => COL(P).dir }, { label: "복소 스칼라 −n<sub>s</sub>/6", color: (P) => COL(P).sc }]);
      const set = S.stats([{ k: "b", label: "b₀ = −16π²β/g³" }, { k: "g", label: "벡터 + 유령 = 11N/3" }, { k: "m", label: "물질의 몫" }, { k: "c", label: "점근적 자유의 한계" }, { k: "a", label: "α(μ)" }, { k: "i", label: "1/α(μ)" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(140px, 30%), 1fr))";
      function all() {
        q = QFT.shares(st.N, st.nf, st.ns); q.nc = (22 * st.N - st.ns) / 4;
        c1.redraw(); c2.redraw(); c3.redraw();
        const v = inv(q.b0, st.lmu);
        set("b", frac(q.six) + (q.six % 6 ? " <small>=&nbsp;" + num(q.b0, 3) + "</small>" : "")); set("g", frac(22 * st.N)); set("m", frac(-4 * st.nf - st.ns) + (st.ns ? " <small>=&nbsp;−" + frac(4 * st.nf) + "&nbsp;−&nbsp;" + frac(st.ns) + "</small>" : ""));
        set("c", "n<sub>f</sub> ≤ " + (Math.ceil(q.nc) - 1) + " <small>" + (q.b0 > 0 ? "자유롭다" : q.b0 < 0 ? "잃었다" : "b₀&nbsp;=&nbsp;0,&nbsp;흐르지&nbsp;않음") + "</small>");
        set("a", v > 0 ? num(1 / v, 4) : "극 너머"); set("i", v > 0 ? num(v, 3) : "—");
      }
      const cN = S.range({ label: "색의 수 N", min: 2, max: 6, step: 1, value: st.N, fmt: (v) => "SU(" + v + ")", onInput: (v) => { st.N = v; all(); } });
      const cf = S.range({ label: "<i style=\"font-style:normal\">디랙장의 수 n<sub>f</sub></i>", min: 0, max: 36, step: 1, value: st.nf, onInput: (v) => { st.nf = v; all(); } });
      const cs = S.range({ label: "<i style=\"font-style:normal\">복소 스칼라의 수 n<sub>s</sub></i>", min: 0, max: 24, step: 1, value: st.ns, onInput: (v) => { st.ns = v; all(); } });
      const ca = S.range({ label: "<i style=\"font-style:normal\">출발 값 α(m<sub>Z</sub>)</i>", min: 0.01, max: 0.3, step: 0.001, value: st.a0, fmt: (v) => (Math.abs(v - st.a0) < 6e-4 ? st.a0 : v).toFixed(4), onInput: (v) => { st.a0 = v; all(); } });
      S.range({ label: "눈금 μ", min: 0, max: 6, step: 0.1, value: st.lmu, fmt: (v) => { const m = Math.pow(10, v); return m < 1000 ? m.toFixed(m < 10 ? 1 : 0) + " GeV" : (m / 1000).toFixed(m < 1e4 ? 1 : 0) + " TeV"; }, onInput: (v) => { st.lmu = v; all(); } });
      const go = (n) => () => { [st.N, st.nf, st.ns, st.a0] = PRE[n]; cN.set(st.N, false); cf.set(st.nf, false); cs.set(st.ns, false); ca.set(st.a0, false); all(); };
      S.button("강한 SU(3)", go("qcd")); S.button("약한 SU(2)", go("weak"));
      all();
    },
  });

  /* ======================================================================
     31. 이징 모형의 상관 길이 (양자장론 19장)
     ====================================================================== */
  Lab.register({
    id: "ising-correlation-length", field: "phys", thumb: "grid", layout: "stack",
    title: "이징 모형의 상관 길이 — 임계점에 다가가기",
    desc: "2차원 이징 모형의 배치를 온도에 맞추어 뽑고, 거기서 잰 상관 길이를 정확한 식과 견줍니다. 임계점에 가까워지면 상관 길이가 상자보다 길어집니다.",
    tags: ["양자장론", "통계역학", "몬테카를로", "상관 길이", "임계 현상"],
    note: "해볼 것: T를 4, 3, 2.5, 2.3으로 내리면 정확한 ξ가 1.10, 2.14, 5.96, 42.2칸으로 길어지고 (나)의 직선이 눕습니다. T = 2.3에서 상자의 크기를 바꾸어 봅니다. 상자가 ξ의 몇 배가 되지 않으면 잰 값은 정확한 값보다 짧습니다. 계산이 틀린 것이 아니라, 둘레를 이은 작은 상자가 정말로 다른 값을 가지기 때문입니다. (나)의 채운 점은 한 줄에 걸쳐 더한 상관으로, 질량을 읽을 때 쓰는 공간으로 적분한 상관과 같은 것입니다. 빈 점은 축을 따라 떨어진 두 점의 상관이고, 지수 앞의 인자 때문에 가까이서 더 빨리 줄어듭니다. 둘레를 이었으므로 양쪽에서 오는 지수 둘을 더한 꼴 cosh((L/2 − r)/ξ)로 ξ를 읽었습니다. 배치는 나란한 이웃을 확률 1 − e<sup>−2K</sup>로 이은 덩어리를 통째로 뒤집는 방법(스벤센-왕)으로 바꾸므로 임계점 근처에서도 금방 평형에 이릅니다. 처음 200번은 버립니다. 난수의 씨앗이 정해져 있어 같은 온도와 크기에서는 늘 같은 결과로 끝납니다. ±는 표준 오차 하나입니다.",
    mount(S) {
      const { num, TC, xiExact } = QFT, BURN = 200, GOAL = 2000, NB = 25, st = { T: 2.5, L: 64, seed: 19 };
      let sm, burn, n, G, C, cur, bins, shown, since = 0, res = { xi: NaN, err: NaN }, timer = 0;
      function restart() {
        sm = QFT.ising(st.L, st.T, st.seed); burn = BURN; n = 0; G = new Float64Array(sm.H + 1); C = new Float64Array(sm.H + 1); cur = new Float64Array(sm.H + 1); bins = []; since = 0; res = { xi: NaN, err: NaN };
        for (let i = 0; i < 5; i++) { sm.sweep(); burn--; }
        shown = Int8Array.from(sm.s); refresh();
      }
      function one() {
        sm.sweep();
        if (burn > 0) { burn--; return; }
        sm.measure(n % 4 ? null : G, cur); n++; // 두 점의 상관은 셈이 길어 네 번에 한 번만 잰다
        if (n % NB === 0) { bins.push(QFT.pair(cur, sm.H)); for (let i = 0; i <= sm.H; i++) { C[i] += cur[i]; cur[i] = 0; } }
      }
      function estimate() { // 묶음 하나씩 빼며 오차를 잰다
        if (bins.length < 4 || st.T <= TC) return { xi: NaN, err: NaN };
        let a = 0, b = 0; bins.forEach((q) => { a += q[0]; b += q[1]; });
        const m = bins.length, v = bins.map((q) => QFT.xiOf(a - q[0], b - q[1])), av = VZ.mean(v);
        return { xi: QFT.xiOf(a, b), err: Math.sqrt(((m - 1) / m) * v.reduce((s, x) => s + (x - av) ** 2, 0)) };
      }
      const [left, right] = S.split(2), O = { aspect: 0.95, minHeight: 300, maxHeight: 380 };
      const c1 = S.canvas({ ...O, parent: left }, (ctx, w, h) => {
        const P = VZ.palette(), L = st.L, px = Math.floor((Math.min(w - 20, h - 64) * 2) / L) / 2, sz = px * L, x0 = Math.round((w - sz) / 2), y0 = 26, xi = xiExact(st.T);
        ctx.fillStyle = P.text; ctx.font = VZ.font(12.5, false, 700); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("(가) 지금의 배치", x0, 5);
        VZ.field(ctx, x0, y0, sz, sz, L, L, (i, j) => shown[j * L + i], ((up, dn) => (v) => (v > 0 ? up : dn))(VZ.parse(P.accent), VZ.parse(P.elev)), false);
        ctx.strokeStyle = P.border; ctx.lineWidth = 1; ctx.strokeRect(x0 - 0.5, y0 - 0.5, sz + 1, sz + 1);
        const by = y0 + sz + 12, len = Math.min(sz, xi * px), over = xi > L; ctx.strokeStyle = ctx.fillStyle = P.accent2; ctx.lineWidth = 3;
        if (isFinite(xi)) { ctx.beginPath(); ctx.moveTo(x0, by); ctx.lineTo(x0 + len, by); ctx.stroke(); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x0, by - 5); ctx.lineTo(x0, by + 5); if (!over) { ctx.moveTo(x0 + len, by - 5); ctx.lineTo(x0 + len, by + 5); } ctx.stroke(); }
        ctx.fillStyle = P.text; ctx.font = VZ.font(12, false); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(isFinite(xi) ? "정확한 ξ = " + num(xi, xi < 10 ? 2 : 1) + "칸" + (over ? " (상자보다 길다)" : "") : "임계점 아래: 한쪽으로 쏠린다", x0, by + 7);
      });
      const c2 = S.canvas({ ...O, parent: right }, (ctx) => {
        const P = VZ.palette(), H = sm.H, xi = xiExact(st.T), has = n >= NB, xm = Math.max(6, Math.min(H, isFinite(xi) ? Math.ceil(8 * xi) : H));
        const ex = []; if (isFinite(xi)) for (let i = 0; i <= 120; i++) { const r = (i * xm) / 120, e = (x) => Math.exp(-x / xi); ex.push([r, (e(r) + e(st.L - r)) / (1 + e(st.L))]); } // cosh((L/2 − r)/ξ)/cosh(L/2ξ)
        const a = has ? Array.from(C, (v, r) => [r, v / C[0]]).slice(0, xm + 1) : [], b = has ? Array.from(G, (v, r) => [r, v / G[0]]).slice(0, xm + 1) : [], lows = ex.concat(a, b).map((v) => v[1]).filter((v) => v > 0);
        const y0 = VZ.clamp(Math.pow(10, Math.floor(Math.log10(Math.min(0.2, ...lows) * 1.02))), 1e-4, 0.1);
        const Ch = VZ.chart(ctx, null, { x: [0, xm], y: [y0, 1.3], logY: true, xLabel: "떨어진 거리 r (칸)", title: "(나) 상관 함수 (로그 눈금, r = 0에서 1)", margin: { l: 50, r: 16 }, xTicks: xm <= 10 ? [0, 2, 4, 6, 8, 10].filter((v) => v <= xm) : null, yFmt: (v) => (v === 1 ? "1" : QFT.pow10(Math.log10(v))), series: [{ data: ex, color: P.accent2, width: 2.2 }] });
        ctx.save(); ctx.beginPath(); ctx.rect(Ch.box.x - 5, Ch.box.y - 4, Ch.box.w + 10, Ch.box.h + 4); ctx.clip();
        const rad = xm > 40 ? 2.4 : 3.6; b.forEach(([r, v]) => { if (v > y0) { ctx.strokeStyle = P.dim; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(Ch.X(r), Ch.Y(v), rad, 0, 7); ctx.stroke(); } });
        a.forEach(([r, v]) => { if (v > y0) { ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(Ch.X(r), Ch.Y(v), rad, 0, 7); ctx.fill(); } });
        ctx.restore();
        if (!has) { ctx.fillStyle = P.dim; ctx.font = VZ.font(12, false); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("평형에 이를 때까지 버리는 중…", Ch.box.x + Ch.box.w / 2, Ch.box.y + Ch.box.h / 2); }
      });
      S.legend([{ label: "위를 향한 스핀", color: (P) => P.accent }, { label: "한 줄에 걸쳐 더한 상관", color: (P) => P.accent, dot: true }, { label: "축을 따라 잰 두 점의 상관", color: (P) => P.dim, dot: true }, { label: "정확한 ξ로 그은 선", color: (P) => P.accent2 }]);
      const set = S.stats([{ k: "t", label: "T/T<sub>c</sub>" }, { k: "x", label: "정확한 ξ/a" }, { k: "m", label: "재어 얻은 ξ/a" }, { k: "am", label: "질량 am = a/ξ" }, { k: "l", label: "상자 ÷ 상관 길이" }, { k: "n", label: "잰 배치의 수" }]);
      S.el.querySelector(".sim-readout").style.gridTemplateColumns = "repeat(auto-fit, minmax(max(140px, 30%), 1fr))";
      function refresh() {
        const xi = xiExact(st.T), q = st.L / xi; res = estimate();
        set("t", num(st.T / TC, 3)); set("x", isFinite(xi) ? num(xi, xi < 10 ? 2 : 1) : "— <small>식은&nbsp;T&nbsp;&gt;&nbsp;T<sub>c</sub>에서만</small>");
        set("m", isFinite(res.xi) ? num(res.xi, res.xi < 10 ? 3 : 2) + " <small>±&nbsp;" + num(res.err, res.xi < 10 ? 3 : 2) + "</small>" : st.T <= TC ? "— <small>줄지&nbsp;않는다</small>" : "…");
        set("am", isFinite(xi) ? num(1 / xi, 4) : "—");
        set("l", isFinite(xi) ? num(q, 1) + " <small>" + (q >= 6 ? "넉넉하다" : q >= 1 ? "좁다:&nbsp;ξ가&nbsp;짧게&nbsp;나온다" : "상자가&nbsp;ξ보다&nbsp;작다") + "</small>" : "—");
        set("n", n.toLocaleString("en-US") + (burn > 0 ? " <small>버리는&nbsp;중</small>" : n >= GOAL ? " <small>끝</small>" : ""));
        c1.redraw(); c2.redraw();
      }
      const label = () => { play.textContent = n >= GOAL ? "처음부터" : lp.running ? "멈춤" : "이어서 뽑기"; };
      const reset = () => { restart(); lp.start(); label(); };
      S.range({ label: "온도 T (단위 𝒥)", min: 2.1, max: 5, step: 0.01, value: st.T, fmt: (v) => v.toFixed(2), onInput: (v) => { st.T = v; clearTimeout(timer); timer = setTimeout(reset, 50); } });
      S.seg({ label: "상자의 한 변 L (칸)", options: [["16", "16"], ["36", "36"], ["64", "64"], ["128", "128"]], value: String(st.L), onChange: (v) => { st.L = Number(v); reset(); } });
      const play = S.button("멈춤", () => { if (n >= GOAL) return reset(); lp.toggle(); label(); }, { primary: true });
      S.button("다른 씨앗", () => { st.seed++; reset(); });
      restart();
      const lp = S.loop((dt) => {
        const t0 = performance.now();
        while (n < GOAL && performance.now() - t0 < 7) one();
        since += dt;
        if (n >= GOAL) { lp.stop(); shown = Int8Array.from(sm.s); refresh(); label(); return; }
        if (since > 0.35) { since = 0; shown = Int8Array.from(sm.s); refresh(); }
      });
    },
  });
  /* ################### 양자장론 (대학원) 실험 — 끝 ################### */
  /* ======================================================================
     32. 비스듬한 축 (위 지수와 아래 지수, 상대성이론 1장)
     ====================================================================== */
  // 상태는 모두 직교 성분 (가로, 세로)로 들고, 판독 칸의 성분은 기저에서 다시 구한다. 민코프스키에서 (가로, 세로) = (x, t).
  // ω의 손잡이는 "값이 1 늘어나는 선까지의 수직 변위" d이고 ω = d/|d|²이다. 끌 수 있는 값은 0.05 눈금에 맞춘다.
  // 페이지에서 <div data-sim="oblique-axes" data-preset="hand|unit|boost"></div>로 처음 상황을 고른다.
  Lab.register({
    id: "oblique-axes", field: "phys", thumb: "surface", layout: "stack",
    title: "비스듬한 축 — 기저를 끌어도 변하지 않는 수",
    desc: "기저 벡터와 화살표와 묶음을 직접 끌어, 위 지수와 아래 지수의 성분이 반대로 변하는 동안 축약 ω(V)는 그대로인 것을 봅니다. 계량을 바꾸면 화살표에 짝지은 묶음이 어떻게 놓이는지도 보입니다.",
    tags: ["상대성이론", "텐서", "쌍대 벡터", "민코프스키"],
    note: "해볼 것: 기저 벡터 e₁이나 e₂의 끝을 끌어 보세요. V의 성분과 ω의 성분은 모두 바뀌는데 ω(V)는 꿈쩍하지 않습니다. 선의 수를 세는 데에는 기저가 필요 없기 때문입니다. 계량을 민코프스키로 바꾸고 V를 45° 점선 위에 올리면, V에 짝지은 묶음의 선이 V와 나란해져 V가 자기 묶음을 하나도 뚫지 않습니다. 끝점은 0.05 눈금에 맞추어 움직이고, 손잡이를 고른 뒤 화살표 키로도 옮길 수 있습니다.",
    mount(S) {
      const PRE = {
        hand: { L: 4, a: [2, 0], b: [1, 1], V: [3, 1], d: [0.2, 0.4], metric: "euc", pair: false, ix: ["1", "2"], pr: "" },
        unit: { L: 4, a: [1, 0], b: [0.5, 0.5], V: [3, 1], d: [0.2, 0.4], metric: "euc", pair: false, ix: ["1", "2"], pr: "" },
        boost: { L: 3, a: [0.75, 1.25], b: [1.25, 0.75], V: [1, 2], d: [0.5, -0.5], metric: "min", pair: true, om: false, ix: ["0", "1"], pr: "′" },
      };
      const st = { show: { om: true, pair: false, grid: true }, count: "V" }, first = PRE[S.el.dataset.preset] ? S.el.dataset.preset : "hand";
      const load = (k) => { const p = PRE[k]; ["a", "b", "V", "d"].forEach((q) => (st[q] = p[q].slice())); ["L", "metric", "ix", "pr"].forEach((q) => (st[q] = p[q])); st.show.pair = p.pair; st.show.om = p.om !== false; st.tail = null; };
      load(first);
      const num = (x, n = 2) => { const s = (Math.round(x * 1e9) / 1e9).toFixed(n); return (Number(s) === 0 ? s.replace("-", "") : s).replace("-", "−"); };
      const snap = (x) => Math.round(x * 20) / 20, dot = (p, q) => p[0] * q[0] + p[1] * q[1];
      const G = { euc: [1, 1], min: [1, -1], none: null }; // 직교 성분 (가로, 세로)의 계량
      /** 지금 상태에서 나오는 수를 모두 구한다. 기저가 나란하면 ok = false */
      function calc() {
        const { a, b, V, d } = st, det = a[0] * b[1] - a[1] * b[0], la = Math.hypot(...a), lb = Math.hypot(...b), dd = dot(d, d), g = G[st.metric];
        const r = { ok: la > 0.09 && lb > 0.09 && Math.abs(det) > 0.03 * la * lb, om: [d[0] / dd, d[1] / dd], low: g && [g[0] * V[0], g[1] * V[1]] };
        r.val = { V: dot(r.om, V), a: dot(r.om, a), b: dot(r.om, b) };
        if (g) { r.pv = { V: dot(r.low, V), a: dot(r.low, a), b: dot(r.low, b) }; }
        if (!r.ok) return r;
        r.up = [(V[0] * b[1] - V[1] * b[0]) / det, (a[0] * V[1] - a[1] * V[0]) / det];
        if (g) {
          const ip = (p, q) => g[0] * p[0] * q[0] + g[1] * p[1] * q[1];
          r.g = [[ip(a, a), ip(a, b)], [ip(b, a), ip(b, b)]];
          r.dn = r.g.map((row) => dot(row, r.up)); // V_i = g_ij V^j
        }
        return r;
      }
      let R = calc();

      /* ---------------------------------------------------- 화면의 틀: 왼쪽 평면, 오른쪽 판독 칸 */
      const row = document.createElement("div"), left = document.createElement("div"), wrap = document.createElement("div"), cap = document.createElement("div");
      row.style.cssText = "display:flex;flex-wrap:wrap;align-items:stretch";
      left.style.cssText = "flex:3 1 330px;min-width:0;padding:6px 8px 12px;box-sizing:border-box";
      wrap.style.cssText = "position:relative;max-width:560px;margin:0 auto";
      cap.style.cssText = "max-width:560px;min-height:4.7em;margin:2px auto 0;padding:0 10px;font-size:13px;line-height:1.55;color:var(--text-dim);text-align:center";
      cap.setAttribute("aria-live", "polite");
      left.append(wrap, cap); row.append(left); S.view.append(row);

      /* ---------------------------------------------------- 그림 */
      const M = 24; // 평면 둘레의 여백. 선의 번호와 축 이름을 적는다
      let geo = null;
      const TIP = { a: () => st.a, b: () => st.b, V: () => st.V, d: () => [st.tail[0] + st.d[0], st.tail[1] + st.d[1]] };
      /** 묶음 w의 선 가운데 점 q에 가장 가까운 정수 선 위로 q를 옮긴다 */
      const onLine = (w, q) => { const v = dot(w, q), ww = dot(w, w), k = Math.round(v); return [q[0] + ((k - v) * w[0]) / ww, q[1] + ((k - v) * w[1]) / ww]; };
      const cv = S.canvas({ parent: wrap, aspect: 1 }, (ctx, w, h) => {
        const P = VZ.palette(), L = st.L, sc = (w - 2 * M) / (2 * L), X = (x) => w / 2 + x * sc, Y = (y) => h / 2 - y * sc;
        geo = { X, Y, sc, iX: (p) => (p - w / 2) / sc, iY: (p) => (h / 2 - p) / sc };
        const used = []; // 이미 적은 글자의 자리. 겹치는 글자는 적지 않는다
        const text = (parts, spots, color, o = {}) => {
          const size = o.size || 15; let W = 0;
          const run = parts.map(([s, k]) => { ctx.font = k === "b" ? VZ.font(size, false, "700") : k === "i" ? "italic " + VZ.font(size, false) : k === "sub" || k === "sup" ? VZ.font(size * 0.72, false) : k === "m" ? VZ.font(size) : VZ.font(size, false); const q = { s, f: ctx.font, dy: k === "sub" ? size * 0.25 : k === "sup" ? -size * 0.35 : 0, x: W }; W += ctx.measureText(s).width; return q; });
          for (const [cx, cy] of spots) {
            const B = [cx - W / 2 - 2, cy - size * 0.62, cx + W / 2 + 2, cy + size * 0.68];
            if (B[0] < 0 || B[2] > w || B[1] < 0 || B[3] > h || used.some((u) => B[0] < u[2] && u[0] < B[2] && B[1] < u[3] && u[1] < B[3])) continue;
            used.push(B); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
            if (!o.bare) { ctx.strokeStyle = P.bg; ctx.lineWidth = 4; run.forEach((q) => { ctx.font = q.f; ctx.strokeText(q.s, cx - W / 2 + q.x, cy + q.dy); }); }
            ctx.fillStyle = color; run.forEach((q) => { ctx.font = q.f; ctx.fillText(q.s, cx - W / 2 + q.x, cy + q.dy); });
            return true;
          }
          return false;
        };
        ctx.strokeStyle = P.border; ctx.lineWidth = 1; ctx.strokeRect(M, M, w - 2 * M, h - 2 * M);
        const ax = st.metric === "min" ? ["x", "t"] : ["x", "y"];
        text([[ax[0], "i"], [" →"]], [[w - M - 12, h - M / 2]], P.dim, { size: 13, bare: true });
        text([["↑ "], [ax[1], "i"]], [[M + 12, M / 2]], P.dim, { size: 13, bare: true });

        /** 점 p를 지나 방향 u인 직선을 평면의 네모로 자른다 */
        const clip = (p, u) => {
          let t0 = -1e9, t1 = 1e9;
          for (const i of [0, 1]) { if (Math.abs(u[i]) < 1e-12) { if (Math.abs(p[i]) > L) return null; continue; } const s = [(-L - p[i]) / u[i], (L - p[i]) / u[i]].sort((x, y) => x - y); t0 = Math.max(t0, s[0]); t1 = Math.min(t1, s[1]); }
          return t1 - t0 > 1e-6 ? [[p[0] + t0 * u[0], p[1] + t0 * u[1]], [p[0] + t1 * u[0], p[1] + t1 * u[1]]] : null;
        };
        const seg = (p, q) => { ctx.beginPath(); ctx.moveTo(X(p[0]), Y(p[1])); ctx.lineTo(X(q[0]), Y(q[1])); ctx.stroke(); };
        const arrow = (p, q, head) => { if (Math.hypot(q[0] - p[0], q[1] - p[1]) * sc > 2) VZ.arrow(ctx, X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), head); };
        const lines = (om, f) => { const kk = Math.floor((Math.abs(om[0]) + Math.abs(om[1])) * L + 1e-9), n2 = dot(om, om); for (let k = -kk; k <= kk; k++) { const c = clip([(k * om[0]) / n2, (k * om[1]) / n2], [-om[1], om[0]]); if (c) f(k, c); } };
        const pierced = (k, v) => k !== 0 && k * v > 0 && Math.abs(k) <= Math.abs(v) + 1e-9;

        ctx.save(); ctx.beginPath(); ctx.rect(M, M, w - 2 * M, h - 2 * M); ctx.clip();
        // 1. 기저의 격자 (쌍대 기저의 두 묶음)
        if (R.ok && st.show.grid) {
          const { a, b } = st, det = a[0] * b[1] - a[1] * b[0];
          ctx.strokeStyle = VZ.alpha(P.dim, P.dark ? 0.34 : 0.3); ctx.lineWidth = 1;
          [[b[1] / det, -b[0] / det], [-a[1] / det, a[0] / det]].forEach((th) => { if (sc / Math.hypot(...th) > 4) lines(th, (k, c) => seg(c[0], c[1])); });
        }
        // 2. 빛원뿔
        if (st.metric === "min") { ctx.strokeStyle = P.faint; ctx.lineWidth = 1.6; ctx.setLineDash([2, 5]); seg([-L, -L], [L, L]); seg([-L, L], [L, -L]); ctx.setLineDash([]); }
        // 3. 묶음: 고른 화살표가 뚫는 선은 짙게
        const T = { V: st.V, a: st.a, b: st.b }[st.count], stacks = [];
        if (st.show.pair && R.low && Math.hypot(...R.low) > 0.01) stacks.push({ om: R.low, col: P.ok, v: R.pv[st.count], end: 1 });
        if (st.show.om) stacks.push({ om: R.om, col: P.accent2, v: R.val[st.count], end: 0 });
        stacks.forEach((s) => lines(s.om, (k, c) => { const on = pierced(k, s.v); ctx.strokeStyle = on ? s.col : VZ.alpha(s.col, P.dark ? 0.5 : 0.42); ctx.lineWidth = on ? 2.2 : 1.2; seg(c[0], c[1]); }));
        // 4. 평행사변형 분해
        if (R.ok && st.show.grid) {
          const p = [R.up[0] * st.a[0], R.up[0] * st.a[1]], q = [R.up[1] * st.b[0], R.up[1] * st.b[1]];
          ctx.strokeStyle = P.accent; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); seg([0, 0], p); seg([0, 0], q); seg(p, st.V); seg(q, st.V); ctx.setLineDash([]);
        }
        // 5. 손잡이의 고리(화살촉이 가리지 않게 화살표 밑에)와 화살표
        if (!st.tail) st.tail = onLine(R.om, [-0.6 * L, -0.6 * L]);
        Object.keys(TIP).forEach((k) => {
          const q = TIP[k](), hd = H[k], x = X(q[0]), y = Y(q[1]), on = k !== "d" || st.show.om, col = k === "V" ? P.accent : k === "d" ? P.accent2 : P.dim;
          hd.style.display = on ? "" : "none"; hd.style.left = x + "px"; hd.style.top = y + "px"; if (!on) return;
          ctx.beginPath(); ctx.arc(x, y, k === st.drag ? 13 : 11, 0, 7); ctx.fillStyle = P.bg; ctx.fill(); ctx.fillStyle = VZ.alpha(col, 0.2); ctx.fill(); ctx.strokeStyle = VZ.alpha(col, 0.75); ctx.lineWidth = 1.4; ctx.stroke();
          used.push([x - 11, y - 11, x + 11, y + 11]);
        });
        ctx.strokeStyle = ctx.fillStyle = P.dim; ctx.lineWidth = 2.8; arrow([0, 0], st.a, 10); arrow([0, 0], st.b, 10);
        ctx.strokeStyle = ctx.fillStyle = P.accent; ctx.lineWidth = 3.2; arrow([0, 0], st.V, 11);
        // 6. 뚫는 자리
        stacks.forEach((s) => { const n = Math.floor(Math.abs(s.v) + 1e-9); ctx.fillStyle = s.col; ctx.strokeStyle = P.bg; ctx.lineWidth = 1.2; for (let k = 1; k <= n; k++) { const t = k / Math.abs(s.v); ctx.beginPath(); ctx.arc(X(t * T[0]), Y(t * T[1]), s.end ? 3.2 : 4.2, 0, 7); ctx.fill(); ctx.stroke(); } });
        ctx.fillStyle = P.dim; ctx.beginPath(); ctx.arc(X(0), Y(0), 3.6, 0, 7); ctx.fill();
        // 7. 값이 커지는 쪽의 작은 화살표. ω의 것은 손잡이이기도 하다
        stacks.forEach((s) => { const p = s.end ? onLine(s.om, [0.62 * L, -0.62 * L]) : st.tail, n2 = dot(s.om, s.om), q = [p[0] + s.om[0] / n2, p[1] + s.om[1] / n2]; ctx.strokeStyle = ctx.fillStyle = s.col; ctx.lineWidth = 2.4; arrow(p, q, 7); });
        ctx.restore();
        // 이름: 끝점에서 화살표의 방향으로 조금 더 간 자리부터 차례로 빈 곳을 찾는다
        const name = (parts, v, at, color) => { const n = Math.hypot(...v) || 1, u = [v[0] / n, v[1] / n], x = X(at[0]), y = Y(at[1]), s = []; for (const r of [22, 28, 35, 44]) for (const t of [0, 0.7, -0.7, 1.4, -1.4, 2.2, -2.2]) { const c = Math.cos(t), z = Math.sin(t); const px = x + r * (u[0] * c - u[1] * z), py = y - r * (u[0] * z + u[1] * c); if (px > M + 8 && px < w - M - 8 && py > M + 8 && py < h - M - 8) s.push([px, py]); } text(parts, s, color); };
        [st.V, st.a, st.b].forEach((v) => { const n = Math.ceil((Math.hypot(...v) * sc) / 7); for (let i = 0; i < n; i++) { const x = X((i / n) * v[0]), y = Y((i / n) * v[1]); used.push([x - 3, y - 3, x + 3, y + 3]); } });
        name([["V", "i"]], st.V, st.V, P.accent);
        name([["e", "b"], [st.pr], [st.ix[0], "sub"]], st.a, st.a, P.text); name([["e", "b"], [st.pr], [st.ix[1], "sub"]], st.b, st.b, P.text);
        if (st.show.om) name([["ω", "i"]], st.d, TIP.d(), P.accent2);
        // 선의 번호
        stacks.slice().reverse().forEach((s) => {
          const step = [1, 2, 5, 10, 20, 50].find((m) => (m * sc) / Math.abs(s.om[0]) >= 21 && (m * sc) / Math.abs(s.om[1]) >= 15) || 100;
          lines(s.om, (k, c) => {
            if (k % step) return;
            const e = c.slice().sort((p, q) => q[1] - p[1] || p[0] - q[0])[s.end], [x, y] = [X(e[0]), Y(e[1])], o = M / 2;
            const side = Math.abs(Math.abs(e[1]) - L) < 1e-6 ? [x, e[1] > 0 ? y - o : y + o] : [e[0] > 0 ? x + o : x - o, y];
            text([[String(k).replace("-", "−")]], [side], s.col, { size: 11, bare: true });
          });
        });
      });

      /* ---------------------------------------------------- 손잡이: 끌기(마우스·터치)와 화살표 키 */
      // 평면의 나머지 자리에서는 페이지가 스크롤되도록 touch-action은 손잡이에서만 끈다.
      cv.canvas.style.touchAction = "auto";
      const H = {};
      const nm = (k) => (k === "V" ? "화살표 V의 끝점" : k === "d" ? "묶음 ω의 손잡이(값이 1 늘어나는 선까지의 수직 변위)" : "기저 벡터 e" + st.pr + st.ix[k === "a" ? 0 : 1] + "의 끝점");
      function put(k, p) {
        const L = st.L, lim = (x) => VZ.clamp(snap(x), -L, L);
        if (k !== "d") { st[k] = [lim(p[0]), lim(p[1])]; return; }
        let d = [p[0], p[1]]; const n = Math.hypot(...d); if (n < 1e-9) return;
        const m = VZ.clamp(n, 0.25, 0.45 * L) / n; d = [snap(d[0] * m), snap(d[1] * m)]; if (Math.hypot(...d) > 0.19) st.d = d;
      }
      const rest = () => { const n2 = dot(st.d, st.d); st.tail = onLine([st.d[0] / n2, st.d[1] / n2], [-0.6 * st.L, -0.6 * st.L]); };
      const moved = (k) => { ex.set("", false); if (k !== "d" && st.count !== k) cnt.set(k, false), (st.count = k); upd(); };
      let grab = null;
      Object.keys(TIP).forEach((k) => {
        const b = (H[k] = document.createElement("button"));
        b.type = "button"; b.dataset.handle = k;
        b.style.cssText = "position:absolute;width:42px;height:42px;margin:-21px 0 0 -21px;padding:0;border:0;border-radius:50%;background:none;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent";
        const pos = (e) => { const r = wrap.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
        b.addEventListener("pointerdown", (e) => {
          if (!geo || (e.pointerType === "mouse" && e.button !== 0)) return;
          const p = pos(e); let best = k, bd = 1e9; // 손잡이가 겹치면 가장 가까운 것을 잡는다
          Object.keys(TIP).forEach((q) => { if (q === "d" && !st.show.om) return; const t = TIP[q](), D = Math.hypot(geo.X(t[0]) - p[0], geo.Y(t[1]) - p[1]); if (D < bd - 1e-6) { bd = D; best = q; } });
          const t = TIP[best](); grab = { k: best, id: e.pointerId, off: [geo.X(t[0]) - p[0], geo.Y(t[1]) - p[1]] }; st.drag = best;
          b.setPointerCapture(e.pointerId); H[best].focus({ preventScroll: true }); e.preventDefault(); if (best !== "d" && st.count !== best) { cnt.set(best, false); st.count = best; } upd();
        });
        b.addEventListener("pointermove", (e) => {
          if (!grab || e.pointerId !== grab.id) return;
          const p = pos(e), q = [geo.iX(p[0] + grab.off[0]), geo.iY(p[1] + grab.off[1])];
          put(grab.k, grab.k === "d" ? [q[0] - st.tail[0], q[1] - st.tail[1]] : q); moved(grab.k);
        });
        const end = (e) => { if (!grab || e.pointerId !== grab.id) return; if (grab.k === "d") rest(); grab = null; st.drag = null; upd(); };
        b.addEventListener("pointerup", end); b.addEventListener("pointercancel", end);
        b.addEventListener("focus", () => { if (k !== "d" && !grab && st.count !== k) { cnt.set(k, false); st.count = k; upd(); } });
        b.addEventListener("keydown", (e) => {
          const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!s) return;
          e.preventDefault(); const q = k === "d" || e.shiftKey ? 0.05 : 0.25, c = st[k]; put(k, [c[0] + q * s[0], c[1] + q * s[1]]); if (k === "d") rest(); moved(k);
        });
        wrap.appendChild(b);
      });

      /* ---------------------------------------------------- 범례와 판독 칸 */
      S.legend([{ label: "화살표 <i style='all:unset;font-style:italic'>V</i>와 분해한 두 변", color: (P) => P.accent }, { label: "기저와 격자", color: (P) => P.dim }, { label: "묶음 ω", color: (P) => P.accent2 }, { label: "<i style='all:unset;font-style:italic'>V</i>에 짝지은 묶음", color: (P) => P.ok }, { label: "빛원뿔", color: (P) => P.faint, dash: true }]);
      const set = S.stats([
        { k: "c", label: "ω(V) = ω<sub>i</sub>V<sup>i</sup> <b>기저에 무관</b>" }, { k: "n", label: "g<sub>ij</sub>V<sup>i</sup>V<sup>j</sup> <b>기저에 무관</b>" },
        { k: "up", label: "V의 성분 V<sup>i</sup>" }, { k: "om", label: "ω의 성분 ω<sub>i</sub>" },
        { k: "g", label: "계량의 표 g<sub>ij</sub>" }, { k: "dn", label: "짝지은 묶음 V<sub>i</sub>" }]);
      const ro = S.el.querySelector(".sim-readout");
      ro.style.cssText = "flex:2 1 270px;min-width:0;border-top:0;grid-template-columns:1fr 1fr;box-shadow:0 0 0 1px var(--border)";
      ro.querySelectorAll(".stat").forEach((e, i) => { e.style.cssText = "padding:12px 10px 12px 14px;align-content:center;min-width:0;min-height:" + (i > 3 ? 84 : 76) + "px"; e.querySelector(".v").style.cssText = "font-size:" + (i < 2 ? 19 : 14.5) + "px;white-space:nowrap"; });
      row.append(ro);
      const pair = (p) => "(" + num(p[0]) + ", " + num(p[1]) + ")", small = (s) => "<small style='display:block;margin:2px 0 0'>" + s + "</small>";
      const n3 = (x) => num(x, 3).replace(/(\.\d\d)0$/, "$1"); // 두 몫의 합이 반올림 때문에 어긋나 보이지 않게 필요하면 셋째 자리까지
      const plus = (x, y, f = n3, u = "", v = "") => f(x) + u + (/^−/.test(f(y)) ? " − " + f(-y) : " + " + f(y)) + v;
      const ename = (k, html) => (k === "V" ? (html ? "<i>V</i>" : "V") : "<b>e</b>" + st.pr + "<sub style='line-height:0'>" + st.ix[k === "a" ? 0 : 1] + "</sub>");
      function upd() {
        R = calc(); const no = "—", m = !!G[st.metric];
        set("c", num(R.val.V) + small(R.ok ? plus(R.val.a * R.up[0], R.val.b * R.up[1]) : no)); set("n", m ? num(R.ok ? dot(R.dn, R.up) : R.pv.V) + small(R.ok ? plus(R.dn[0] * R.up[0], R.dn[1] * R.up[1]) : no) : no);
        set("up", R.ok ? pair(R.up) : no); set("om", R.ok ? pair([R.val.a, R.val.b]) : no); set("dn", R.ok && m ? pair(R.dn) : no);
        set("g", R.ok && m ? "<span style='display:inline-grid;grid-template-columns:auto auto;gap:1px 12px;text-align:right;padding:0 7px;border:solid var(--text-dim);border-width:0 1px;border-radius:7px'>" + R.g.flat().map((x) => "<span>" + num(x) + "</span>").join("") + "</span>" : no);
        const who = "<b style='color:var(--text)'>" + ename(st.count, true) + "</b>", pv = [], ax2 = st.metric === "min" ? "t" : "y";
        if (st.show.om) pv.push("ω의 선 <b>" + num(R.val[st.count]) + "</b>개"); if (st.show.pair && m) pv.push("짝지은 선 <b>" + num(R.pv[st.count]) + "</b>개");
        const cs = [who + "의 끝 (<i>x</i>, <i>" + ax2 + "</i>) = " + pair(st[st.count]), pv.length ? "뚫는 수: " + pv.join(" · ") : "",
          !R.ok ? "두 기저 벡터가 나란해서 성분을 정할 수 없습니다." : st.show.om ? "ω = " + plus(R.om[0], R.om[1], num, " d<i>x</i>", " d<i>" + ax2 + "</i>") : ""].filter(Boolean).join("<br>");
        if (cs !== cap.innerHTML) cap.innerHTML = cs;
        Object.keys(H).forEach((k) => { const q = st[k]; H[k].setAttribute("aria-label", nm(k) + " (" + num(q[0]) + ", " + num(q[1]) + "). 화살표 키로 옮깁니다"); });
        cv.redraw();
      }

      /* ---------------------------------------------------- 조절 칸 */
      const sync = () => { met.set(st.metric, false); cP.set(st.show.pair, false); cO.set(st.show.om, false); S.controls.querySelectorAll("[data-v=a],[data-v=b]").forEach((b) => (b.innerHTML = ename(b.dataset.v))); cP.el.disabled = !G[st.metric]; };
      const ex = S.seg({ label: "미리 놓인 예", options: [["hand", "손 계산"], ["unit", "기저를 ½배"], ["boost", "부스트한 축 β = ⅗"]], value: first, onChange: (k) => { load(k); cnt.set("V", false); st.count = "V"; sync(); upd(); } });
      const met = S.seg({ label: "계량", options: [["none", "없음"], ["euc", "유클리드"], ["min", "민코프스키 (세로가 시간)"]], value: st.metric, onChange: (v) => { st.metric = v; st.show.pair = v !== "none"; ex.set("", false); sync(); upd(); } });
      const cnt = S.seg({ label: "뚫는 수를 셀 화살표", options: [["V", "<i>V</i>"], ["a", ""], ["b", ""]], value: "V", onChange: (v) => { st.count = v; upd(); } });
      const cO = S.check({ label: "묶음 ω", value: true, onChange: (v) => { st.show.om = v; upd(); } });
      const cP = S.check({ label: "<i>V</i>에 짝지은 묶음", value: st.show.pair, onChange: (v) => { st.show.pair = v; upd(); } });
      const cG = S.check({ label: "격자와 분해", value: true, onChange: (v) => { st.show.grid = v; upd(); } });
      const box = document.createElement("div"); box.className = "ctrl-row"; box.style.cssText = "gap:8px 18px;grid-column:1/-1"; S.controls.style.alignItems = "start"; box.append(...[...S.controls.querySelectorAll(".check")]); S.controls.append(box);
      cP.el = box.querySelectorAll("input")[1]; void cG;
      sync(); upd();
    },
  });
})();
