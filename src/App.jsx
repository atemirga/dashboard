import React, { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart
} from "recharts";

/* ── THEME ── */
const C = {
  bg: "#F8FAFC", cd: "#FFFFFF", bd: "#E2E8F0",
  tx: "#1E293B", tm: "#64748B", tl: "#94A3B8",
  bl: "#3B82F6", bll: "#DBEAFE",
  gr: "#10B981", grl: "#D1FAE5",
  rd: "#EF4444", rdl: "#FEE2E2",
  am: "#F59E0B", aml: "#FEF3C7",
  pr: "#8B5CF6", prl: "#EDE9FE",
  tl2: "#14B8A6", ac: "#2563EB"
};
const CL = [C.bl, C.pr, C.gr, C.am, C.rd, C.tl2, "#EC4899", "#6366F1"];
const MS = ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"];
const sm = (a, k) => a.reduce((s, d) => s + d[k], 0);
const fm = (v) => v?.toLocaleString("ru-RU") + " M ₸";

/* ── DATA ── */
const md = [
  { m: "Янв", r: 320, c: 224, o: 48, br: 350 },
  { m: "Фев", r: 290, c: 203, o: 45, br: 330 },
  { m: "Мар", r: 410, c: 279, o: 52, br: 400 },
  { m: "Апр", r: 480, c: 317, o: 55, br: 450 },
  { m: "Май", r: 560, c: 364, o: 58, br: 520 },
  { m: "Июн", r: 620, c: 397, o: 62, br: 580 },
  { m: "Июл", r: 590, c: 383, o: 60, br: 560 },
  { m: "Авг", r: 540, c: 356, o: 58, br: 530 },
  { m: "Сен", r: 470, c: 314, o: 55, br: 480 },
  { m: "Окт", r: 380, c: 262, o: 50, br: 400 },
  { m: "Ноя", r: 340, c: 238, o: 48, br: 360 },
  { m: "Дек", r: 360, c: 248, o: 52, br: 370 }
];

let cumVal = 0;
const en = md.map((d) => {
  const gp = d.r - d.c;
  const np = gp - d.o;
  cumVal += d.r;
  return {
    ...d, gp, np,
    gm: +(gp / d.r * 100).toFixed(1),
    nm: +(np / d.r * 100).toFixed(1),
    cum: cumVal
  };
});

const tR = sm(en, "r"), tC = sm(en, "c"), tO = sm(en, "o");
const tGP = tR - tC, tNP = tGP - tO, tBR = sm(en, "br");
const tAm = 120, tEB = tNP + tAm, tTx = Math.round(tNP * 0.2), tNF = tNP - tTx;

const segs = [
  { name: "Сырьё", r: 2150, c: 1806, cl: C.bl },
  { name: "Полуфабрикаты", r: 1480, c: 1110, cl: C.pr },
  { name: "Готовые изделия", r: 1730, c: 969, cl: C.gr }
];
const regs = [
  { name: "Алматы", r: 1850 }, { name: "Астана", r: 1280 },
  { name: "Шымкент", r: 820 }, { name: "Караганда", r: 590 }, { name: "Экспорт", r: 820 }
];
const expD = [
  { name: "Закупка", v: 2240, cl: C.rd }, { name: "Логистика", v: 326, cl: C.am },
  { name: "ФОТ", v: 188, cl: C.bl }, { name: "Аренда", v: 72, cl: C.pr },
  { name: "Маркетинг", v: 34, cl: C.gr }, { name: "Аморт.", v: 120, cl: "#9CA3AF" }
];

const ddsArr = MS.map((m, i) => ({
  m,
  opI: [295,275,385,460,535,590,565,520,450,360,320,340][i],
  opS: [200,180,250,290,330,360,350,320,280,235,210,225][i],
  opW: [15,15,15,15,16,16,16,16,16,16,16,16][i],
  opT: [8,7,10,12,14,16,15,14,12,9,8,9][i],
  opL: [22,20,28,30,32,34,32,30,28,24,22,24][i],
  opR: [6,6,6,6,6,6,6,6,6,6,6,6][i],
  fL: [0,0,0,0,0,0,0,0,0,0,0,100][i],
  fR: [15,15,15,15,15,15,15,15,15,15,15,65][i],
  fI: [5,5,5,5,5,5,5,5,5,5,5,5][i],
  fD: [0,0,0,0,0,0,0,0,0,0,0,50][i]
}));
let balAcc = 350;
ddsArr.forEach((d) => {
  d.opCF = d.opI - d.opS - d.opW - d.opT - d.opL - d.opR;
  d.invCF = -[20,10,35,25,15,30,20,10,25,15,5,40][MS.indexOf(d.m)];
  d.finCF = d.fL - d.fR - d.fI - d.fD;
  d.tCF = d.opCF + d.invCF + d.finCF;
  balAcc += d.tCF;
  d.bal = balAcc;
});

const deps = [
  { n: "Коммерческий", h: 18, a: 420, b: 15 },
  { n: "Склад/Логистика", h: 32, a: 280, b: 8 },
  { n: "Производство", h: 45, a: 320, b: 10 },
  { n: "Бухгалтерия", h: 6, a: 480, b: 12 },
  { n: "HR/Админ", h: 5, a: 380, b: 10 },
  { n: "Руководство", h: 4, a: 850, b: 25 },
  { n: "IT", h: 3, a: 550, b: 15 }
];
deps.forEach((d) => { d.t = Math.round(d.h * d.a * (1 + d.b / 100) * 12 / 1000); });
const tHC = sm(deps, "h");
const tFOT = sm(deps, "t");
const fotM = MS.map((m, i) => ({
  m,
  f: [15.2,15.2,15.4,15.4,16.1,16.1,16.1,16.5,16.5,16.5,16.8,16.8][i],
  b: [0,0,2.5,0,0,3,0,0,2.8,0,0,8.5][i],
  tot: +([15.2,15.2,15.4,15.4,16.1,16.1,16.1,16.5,16.5,16.5,16.8,16.8][i] + [0,0,2.5,0,0,3,0,0,2.8,0,0,8.5][i]).toFixed(1)
}));

// Balance
const tA = 3200, tL = 1700, tE = 2000, cA = 1627, cL = 880;
const bsA = [
  { name: "Ден.средства", value: 380 }, { name: "Дебиторка", value: 520 },
  { name: "Запасы сырья", value: 430 }, { name: "Запасы гот.", value: 215 },
  { name: "НЗП", value: 82 }, { name: "ОС", value: 1450 }, { name: "Прочие", value: 123 }
];
const bsP = [
  { name: "Кредиторка", value: 410 }, { name: "Краткоср.", value: 350 },
  { name: "Долгоср.", value: 820 }, { name: "Налог.", value: 120 },
  { name: "Уставный", value: 500 }, { name: "Нераспр.", value: 1300 }, { name: "Резервы", value: 200 }
];
const wcQ = [
  { q: "Q1", wc: 750, cr: 1.95 }, { q: "Q2", wc: 890, cr: 2.15 },
  { q: "Q3", wc: 820, cr: 2.05 }, { q: "Q4", wc: 870, cr: 2.13 }
];

/* ── UI COMPONENTS ── */
const ax = { tick: { fontSize: 8, fill: C.tm } };

function KPI({ title, value, sub, change, cl, color = C.bl }) {
  const pos = parseFloat(change) >= 0;
  return (
    <div style={{ background: C.cd, borderRadius: 12, padding: "12px 14px", boxShadow: "0 1px 2px rgba(0,0,0,.05)", border: `1px solid ${C.bd}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: color }} />
      <div style={{ fontSize: 9, color: C.tm, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 3 }}>{title}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: C.tx }}>{value}</div>
      {sub && <div style={{ fontSize: 9, color: C.tm, marginTop: 1 }}>{sub}</div>}
      {change !== undefined && (
        <div style={{ marginTop: 4 }}>
          <span style={{ fontSize: 9, fontWeight: 600, padding: "1px 5px", borderRadius: 6, background: pos ? C.grl : C.rdl, color: pos ? "#059669" : "#DC2626" }}>
            {pos ? "▲" : "▼"} {change}
          </span>
          {cl && <span style={{ fontSize: 8, color: C.tl, marginLeft: 3 }}>{cl}</span>}
        </div>
      )}
    </div>
  );
}

function Cd({ children, title, style: s }) {
  return (
    <div style={{ background: C.cd, borderRadius: 12, padding: 16, boxShadow: "0 1px 2px rgba(0,0,0,.05)", border: `1px solid ${C.bd}`, ...s }}>
      {title && <div style={{ fontSize: 11, fontWeight: 700, color: C.tx, marginBottom: 10 }}>{title}</div>}
      {children}
    </div>
  );
}

function Sc({ children, sub }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700, color: C.tx, margin: 0 }}>{children}</h2>
      {sub && <p style={{ fontSize: 10, color: C.tm, margin: "2px 0 0" }}>{sub}</p>}
    </div>
  );
}

function TT({ active, payload, label, sfx = " M ₸" }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#fff", border: `1px solid ${C.bd}`, borderRadius: 7, padding: "6px 9px", boxShadow: "0 3px 8px rgba(0,0,0,.1)", fontSize: 10 }}>
      <div style={{ fontWeight: 600, marginBottom: 2 }}>{label}</div>
      {payload.filter((p) => p.value != null).map((p, i) => (
        <div key={i} style={{ color: C.tm }}>
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: 3, background: p.color, marginRight: 4 }} />
          {p.name}: <strong style={{ color: C.tx }}>{typeof p.value === "number" ? p.value.toLocaleString("ru-RU") : p.value}{sfx}</strong>
        </div>
      ))}
    </div>
  );
}

function Bul({ name, value, target, max }) {
  const pV = parseFloat(value) / max * 100;
  const pT = target / max * 100;
  return (
    <div style={{ marginBottom: 9 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginBottom: 2 }}>
        <span style={{ fontWeight: 600 }}>{name}</span>
        <span style={{ fontWeight: 700, color: C.bl }}>{value}</span>
      </div>
      <div style={{ position: "relative", height: 12, background: "#F1F5F9", borderRadius: 6 }}>
        <div style={{ position: "absolute", height: "100%", width: `${Math.min(pV, 100)}%`, background: pV >= pT ? C.gr : pV >= pT * 0.8 ? C.am : C.rd, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: `${pT}%`, top: -1, bottom: -1, width: 2, background: C.tx, borderRadius: 1 }} />
      </div>
    </div>
  );
}

/* ── PAGES ── */

function P1() {
  return (
    <div>
      <Sc sub="КазМатериалы ТОО · 2025">📊 Executive Summary</Sc>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginBottom: 14 }}>
        <KPI title="Выручка" value={fm(tR)} change="+11.7%" cl="vs 2024" color={C.bl} />
        <KPI title="Себестоимость" value={fm(tC)} sub={`${(tC / tR * 100).toFixed(1)}%`} color={C.am} />
        <KPI title="Вал.прибыль" value={fm(tGP)} change={`${(tGP / tR * 100).toFixed(1)}%`} cl="маржа" color={C.gr} />
        <KPI title="EBITDA" value={fm(tEB)} change="+9.3%" color={C.pr} />
        <KPI title="Чист.прибыль" value={fm(tNF)} change={`${(tNF / tR * 100).toFixed(1)}%`} color={C.tl2} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10, marginBottom: 10 }}>
        <Cd title="📈 Выручка и прибыль">
          <ResponsiveContainer width="100%" height={190}>
            <ComposedChart data={en}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="m" {...ax} />
              <YAxis {...ax} />
              <Tooltip content={<TT />} />
              <Legend wrapperStyle={{ fontSize: 9 }} />
              <Bar dataKey="r" name="Выручка" fill={C.bl} radius={[3, 3, 0, 0]} opacity={0.8} />
              <Line dataKey="np" name="Чист.прибыль" stroke={C.gr} strokeWidth={2} dot={{ r: 2 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </Cd>
        <Cd title="🍩 Расходы">
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={expD} cx="50%" cy="50%" innerRadius={35} outerRadius={65} paddingAngle={2} dataKey="v">
                {expD.map((e, i) => <Cell key={i} fill={e.cl} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v} M ₸`} />
              <Legend wrapperStyle={{ fontSize: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </Cd>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Cd title="🏢 По сегментам">
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={segs} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis type="number" {...ax} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 9, fill: C.tx }} width={100} />
              <Tooltip content={<TT />} />
              <Bar dataKey="r" name="Выручка" radius={[0, 5, 5, 0]}>
                {segs.map((s, i) => <Cell key={i} fill={s.cl} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 8, marginTop: 4, fontSize: 9, color: C.tm }}>
            {segs.map((s) => (
              <span key={s.name}>
                <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: 3, background: s.cl, marginRight: 2 }} />
                {s.name}: {((s.r - s.c) / s.r * 100).toFixed(0)}%
              </span>
            ))}
          </div>
        </Cd>
        <Cd title="🗺 По регионам">
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={regs}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="name" tick={{ fontSize: 7, fill: C.tm }} />
              <YAxis {...ax} />
              <Tooltip content={<TT />} />
              <Bar dataKey="r" fill={C.ac} radius={[3, 3, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </Cd>
      </div>
    </div>
  );
}

function P2() {
  const rows = [
    { l: "Выручка от реализации", v: tR, b: true },
    { l: "  Сырьё", v: 2150 }, { l: "  Полуфабрикаты", v: 1480 }, { l: "  Готовые изделия", v: 1730 },
    { l: "Себестоимость", v: -tC, c: C.rd },
    { l: "ВАЛОВАЯ ПРИБЫЛЬ", v: tGP, b: true, c: "#059669" },
    { l: "  Вал. маржа", v: `${(tGP / tR * 100).toFixed(1)}%`, p: true },
    { l: "OPEX:", v: "", b: true },
    { l: "  Логистика", v: -326 }, { l: "  ФОТ", v: -188 }, { l: "  Аренда", v: -72 },
    { l: "  Маркетинг", v: -34 }, { l: "  Прочие", v: -23 },
    { l: "Итого OPEX", v: -(326 + 188 + 72 + 34 + 23), b: true, c: C.rd },
    { l: "ОПЕРАЦ. ПРИБЫЛЬ", v: tGP - tO, b: true, c: "#059669" },
    { l: "+ Амортизация", v: tAm },
    { l: "EBITDA", v: tEB, b: true, c: C.pr },
    { l: "Проценты", v: -60 }, { l: "Прочие доходы", v: 15 },
    { l: "КПН 20%", v: -tTx, c: C.rd },
    { l: "ЧИСТАЯ ПРИБЫЛЬ", v: tNF, b: true, c: "#059669" },
    { l: "  Чистая маржа", v: `${(tNF / tR * 100).toFixed(1)}%`, p: true }
  ];
  return (
    <div>
      <Sc sub="Полная форма · метод начисления">📋 ОПиУ / P&L</Sc>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <Cd title="📋 ОПиУ (M ₸)">
          <div style={{ maxHeight: 400, overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 9 }}>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} style={{ fontWeight: r.b ? 700 : 400, borderBottom: r.b ? `1px solid ${C.bd}` : "none", background: r.b && !r.p ? "#F8FAFC" : "transparent" }}>
                    <td style={{ padding: "4px 5px", color: r.p ? C.tm : C.tx }}>{r.l}</td>
                    <td style={{ padding: "4px 5px", textAlign: "right", color: r.c || (typeof r.v === "number" && r.v < 0 ? C.rd : C.tx) }}>
                      {r.p ? r.v : typeof r.v === "number" ? r.v.toLocaleString("ru-RU") : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Cd>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Cd title="📈 Маржинальность (%)">
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={en}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="m" {...ax} />
                <YAxis {...ax} domain={[0, 50]} />
                <Tooltip content={<TT sfx="%" />} />
                <Legend wrapperStyle={{ fontSize: 8 }} />
                <Line dataKey="gm" name="Валовая" stroke={C.gr} strokeWidth={2} dot={{ r: 2 }} />
                <Line dataKey="nm" name="Чистая" stroke={C.pr} strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </Cd>
          <Cd title="Факт vs Бюджет">
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={en}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="m" {...ax} />
                <YAxis {...ax} />
                <Tooltip content={<TT />} />
                <Legend wrapperStyle={{ fontSize: 8 }} />
                <Bar dataKey="r" name="Факт" fill={C.bl} radius={[2, 2, 0, 0]} />
                <Bar dataKey="br" name="Бюджет" fill="#CBD5E1" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Cd>
        </div>
      </div>
    </div>
  );
}

function P3() {
  const tOp = sm(ddsArr, "opCF");
  const tInv = sm(ddsArr, "invCF");
  const tFin = sm(ddsArr, "finCF");
  const rows = [
    { l: "ОПЕРАЦИОННАЯ", b: true, bg: "#F0F9FF" },
    { l: "Поступления", v: sm(ddsArr, "opI") },
    { l: "Поставщикам", v: -sm(ddsArr, "opS"), n: true },
    { l: "ФОТ", v: -sm(ddsArr, "opW"), n: true },
    { l: "Логистика", v: -sm(ddsArr, "opL"), n: true },
    { l: "Аренда", v: -sm(ddsArr, "opR"), n: true },
    { l: "Налоги", v: -sm(ddsArr, "opT"), n: true },
    { l: "Итого операц.", v: tOp, b: true, c: "#059669" },
    { l: "ИНВЕСТИЦИОННАЯ", b: true, bg: "#FFF7ED" },
    { l: "CAPEX", v: sm(ddsArr, "invCF"), n: true },
    { l: "Итого инвест.", v: tInv, b: true, c: C.am },
    { l: "ФИНАНСОВАЯ", b: true, bg: "#F5F3FF" },
    { l: "Кредиты получ.", v: sm(ddsArr, "fL") },
    { l: "Погашение", v: -sm(ddsArr, "fR"), n: true },
    { l: "Проценты", v: -sm(ddsArr, "fI"), n: true },
    { l: "Дивиденды", v: -sm(ddsArr, "fD"), n: true },
    { l: "Итого фин.", v: tFin, b: true, c: C.pr },
    { l: "" },
    { l: "ИТОГО CF", v: tOp + tInv + tFin, b: true, c: C.bl },
    { l: "Остаток нач.", v: 350 },
    { l: "Остаток кон.", v: ddsArr[11].bal, b: true, c: "#059669" }
  ];
  return (
    <div>
      <Sc sub="Прямой метод · 3 раздела">💸 ДДС / Cash Flow</Sc>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 12 }}>
        <KPI title="Операц." value={fm(tOp)} change="+14.2%" color={C.gr} />
        <KPI title="Инвест." value={fm(tInv)} color={C.am} />
        <KPI title="Финанс." value={fm(tFin)} color={C.pr} />
        <KPI title="Остаток" value={fm(ddsArr[11].bal)} sub="31.12.2025" color={C.bl} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Cd title="📋 ДДС (M ₸)">
          <div style={{ maxHeight: 340, overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 9 }}>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} style={{ fontWeight: r.b ? 700 : 400, background: r.bg || "transparent", borderBottom: r.b ? `1px solid ${C.bd}` : "none" }}>
                    <td style={{ padding: "3px 4px" }}>{r.l}</td>
                    <td style={{ padding: "3px 4px", textAlign: "right", color: r.c || (r.n ? C.rd : C.tx) }}>
                      {typeof r.v === "number" ? r.v.toLocaleString("ru-RU") : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Cd>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Cd title="📈 CF по месяцам">
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart data={ddsArr}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="m" {...ax} />
                <YAxis {...ax} />
                <Tooltip content={<TT />} />
                <Legend wrapperStyle={{ fontSize: 8 }} />
                <Area dataKey="opCF" name="Операц." stroke={C.gr} fill={C.grl} fillOpacity={0.5} strokeWidth={1.5} />
                <Area dataKey="invCF" name="Инвест." stroke={C.am} fill={C.aml} fillOpacity={0.3} strokeWidth={1.5} />
                <Area dataKey="finCF" name="Финанс." stroke={C.pr} fill={C.prl} fillOpacity={0.3} strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </Cd>
          <Cd title="💰 Остаток ДС">
            <ResponsiveContainer width="100%" height={130}>
              <AreaChart data={ddsArr}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="m" {...ax} />
                <YAxis {...ax} />
                <Tooltip content={<TT />} />
                <Area dataKey="bal" name="Баланс" stroke={C.bl} fill={C.bll} fillOpacity={0.4} strokeWidth={2} dot={{ r: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </Cd>
        </div>
      </div>
    </div>
  );
}

function P4() {
  const aColors = ["#3B82F6","#60A5FA","#93C5FD","#BFDBFE","#DBEAFE","#1D4ED8","#E2E8F0"];
  const pColors = [C.rd,"#F87171","#FCA5A5","#FECACA",C.gr,"#34D399","#6EE7B7"];
  return (
    <div>
      <Sc sub="Активы · Обязательства · Капитал">🏦 Баланс</Sc>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 12 }}>
        <KPI title="Активы" value={fm(tA)} color={C.bl} />
        <KPI title="Обязат." value={fm(tL)} color={C.rd} />
        <KPI title="Капитал" value={fm(tE)} color={C.gr} />
        <KPI title="WC" value={fm(cA - cL)} sub={`CR: ${(cA / cL).toFixed(2)}`} color={C.tl2} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <Cd title="Активы">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={bsA} cx="50%" cy="50%" innerRadius={35} outerRadius={70} paddingAngle={2} dataKey="value">
                {bsA.map((_, i) => <Cell key={i} fill={aColors[i]} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v} M ₸`} />
              <Legend wrapperStyle={{ fontSize: 7 }} />
            </PieChart>
          </ResponsiveContainer>
        </Cd>
        <Cd title="Пассивы">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={bsP} cx="50%" cy="50%" innerRadius={35} outerRadius={70} paddingAngle={2} dataKey="value">
                {bsP.map((_, i) => <Cell key={i} fill={pColors[i]} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v} M ₸`} />
              <Legend wrapperStyle={{ fontSize: 7 }} />
            </PieChart>
          </ResponsiveContainer>
        </Cd>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Cd title="📏 Коэффициенты">
          <Bul name="Current Ratio" value={(cA / cL).toFixed(2)} target={2} max={3.5} />
          <Bul name="Quick Ratio" value={((cA - 430 - 215 - 82) / cL).toFixed(2)} target={1} max={2.5} />
          <Bul name="Debt/Equity" value={(tL / tE).toFixed(2)} target={0.8} max={2} />
          <Bul name="DSO" value={32} target={30} max={60} />
          <Bul name="DPO" value={28} target={25} max={60} />
        </Cd>
        <Cd title="WC по кварталам">
          <ResponsiveContainer width="100%" height={180}>
            <ComposedChart data={wcQ}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="q" {...ax} />
              <YAxis yAxisId="l" {...ax} />
              <YAxis yAxisId="r" orientation="right" {...ax} domain={[1.5, 2.5]} />
              <Tooltip content={<TT />} />
              <Legend wrapperStyle={{ fontSize: 8 }} />
              <Bar yAxisId="l" dataKey="wc" name="WC" fill={C.bl} radius={[3, 3, 0, 0]} opacity={0.8} />
              <Line yAxisId="r" dataKey="cr" name="CR" stroke={C.gr} strokeWidth={2} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </Cd>
      </div>
    </div>
  );
}

function P5() {
  const tOp = sm(ddsArr, "opCF");
  const fcf = tOp + sm(ddsArr, "invCF");
  return (
    <div>
      <Sc sub="Free CF · Cash Runway · CCC">💹 Cash Flow Analytics</Sc>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 12 }}>
        <KPI title="Операц.CF" value={fm(tOp)} change="+14.2%" color={C.gr} />
        <KPI title="Free CF" value={fm(fcf)} change="+8.5%" color={C.bl} />
        <KPI title="Runway" value={`${Math.round(380 / (tO / 12))} мес`} color={C.tl2} />
        <KPI title="CCC" value="4 дня" sub="DSO 32 - DPO 28" color={C.pr} />
      </div>
      <Cd title="📈 CF + Остаток ДС">
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={ddsArr}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="m" {...ax} />
            <YAxis yAxisId="l" {...ax} />
            <YAxis yAxisId="r" orientation="right" {...ax} />
            <Tooltip content={<TT />} />
            <Legend wrapperStyle={{ fontSize: 8 }} />
            <Bar yAxisId="l" dataKey="opCF" name="Операц." fill={C.gr} radius={[3, 3, 0, 0]} opacity={0.7} />
            <Bar yAxisId="l" dataKey="tCF" name="Итого CF" fill={C.bl} radius={[3, 3, 0, 0]} opacity={0.5} />
            <Line yAxisId="r" dataKey="bal" name="Остаток" stroke={C.am} strokeWidth={2} dot={{ r: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </Cd>
    </div>
  );
}

function P6() {
  return (
    <div>
      <Sc sub="Штатка · По отделам · Динамика">👥 ФОТ / Персонал</Sc>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 12 }}>
        <KPI title="Штат" value={`${tHC} чел`} color={C.bl} />
        <KPI title="Год.ФОТ" value={fm(tFOT)} color={C.gr} />
        <KPI title="ФОТ/Выр." value={`${(tFOT / tR * 100).toFixed(1)}%`} sub="цель < 5%" color={C.am} />
        <KPI title="Ср.ЗП" value={`${Math.round(tFOT / tHC / 12 * 1000)} тыс`} sub="gross/мес" color={C.pr} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
        <Cd title="🏢 По отделам">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 9 }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.bd}` }}>
                <th style={{ padding: 4, textAlign: "left", color: C.tm }}>Отдел</th>
                <th style={{ textAlign: "right", color: C.tm, padding: 4 }}>Штат</th>
                <th style={{ textAlign: "right", color: C.tm, padding: 4 }}>Ср.ЗП</th>
                <th style={{ textAlign: "right", color: C.tm, padding: 4 }}>Год.ФОТ</th>
              </tr>
            </thead>
            <tbody>
              {deps.map((d, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.bd}` }}>
                  <td style={{ padding: 4, fontWeight: 600 }}>{d.n}</td>
                  <td style={{ textAlign: "right", padding: 4 }}>{d.h}</td>
                  <td style={{ textAlign: "right", padding: 4 }}>{d.a}</td>
                  <td style={{ textAlign: "right", padding: 4, fontWeight: 600, color: C.bl }}>{d.t}</td>
                </tr>
              ))}
              <tr style={{ background: "#F0F9FF", fontWeight: 700 }}>
                <td style={{ padding: 4 }}>ИТОГО</td>
                <td style={{ textAlign: "right", padding: 4 }}>{tHC}</td>
                <td style={{ textAlign: "right", padding: 4 }}>{Math.round(deps.reduce((s, d) => s + d.a * d.h, 0) / tHC)}</td>
                <td style={{ textAlign: "right", padding: 4, color: "#059669" }}>{tFOT}</td>
              </tr>
            </tbody>
          </table>
        </Cd>
        <Cd title="📊 Структура ФОТ">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={deps.map((d) => ({ name: d.n, value: d.t }))} cx="50%" cy="50%" innerRadius={35} outerRadius={70} paddingAngle={2} dataKey="value">
                {deps.map((_, i) => <Cell key={i} fill={CL[i % 8]} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v} M ₸`} />
              <Legend wrapperStyle={{ fontSize: 7 }} />
            </PieChart>
          </ResponsiveContainer>
        </Cd>
      </div>
      <Cd title="📈 ФОТ помесячно (оклад + бонус)">
        <ResponsiveContainer width="100%" height={170}>
          <ComposedChart data={fotM}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="m" {...ax} />
            <YAxis {...ax} />
            <Tooltip content={<TT />} />
            <Legend wrapperStyle={{ fontSize: 8 }} />
            <Bar dataKey="f" name="Оклад" fill={C.bl} stackId="a" />
            <Bar dataKey="b" name="Бонус" fill={C.am} stackId="a" radius={[3, 3, 0, 0]} />
            <Line dataKey="tot" name="Итого" stroke={C.tx} strokeWidth={1.5} dot={{ r: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </Cd>
    </div>
  );
}

/* ── PAGES LIST ── */
const PAGES = [
  { id: "ov", l: "Обзор", i: "📊", C: P1 },
  { id: "op", l: "ОПиУ", i: "📋", C: P2 },
  { id: "dd", l: "ДДС", i: "💸", C: P3 },
  { id: "bs", l: "Баланс", i: "🏦", C: P4 },
  { id: "cf", l: "Cash Flow", i: "💹", C: P5 },
  { id: "ft", l: "ФОТ/HR", i: "👥", C: P6 }
];

/* ── MAIN ── */
export default function App() {
  const [pg, setPg] = useState("ov");
  const Act = PAGES.find((p) => p.id === pg)?.C || P1;

  return (
    <div style={{ fontFamily: "'Segoe UI', -apple-system, sans-serif", background: C.bg, minHeight: "100vh", color: C.tx }}>
      {/* Header */}
      <div style={{ background: "#fff", borderBottom: `1px solid ${C.bd}`, padding: "8px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: "linear-gradient(135deg, #2563EB, #7C3AED)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>КМ</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>КазМатериалы ТОО</div>
            <div style={{ fontSize: 8, color: C.tm }}>Финансовый дашборд · Сырьё и готовые изделия · 2025</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          <div style={{ padding: "3px 8px", borderRadius: 5, background: C.grl, fontSize: 9, fontWeight: 600, color: "#059669" }}>● Live</div>
          <div style={{ padding: "3px 8px", borderRadius: 5, border: `1px solid ${C.bd}`, fontSize: 9, color: C.tm }}>15.03.2026</div>
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div style={{ width: 145, background: "#fff", borderRight: `1px solid ${C.bd}`, padding: "8px 4px", minHeight: "calc(100vh - 50px)", position: "sticky", top: 50, alignSelf: "flex-start" }}>
          <div style={{ fontSize: 7, fontWeight: 700, color: C.tl, textTransform: "uppercase", letterSpacing: 1, padding: "4px 7px", marginBottom: 2 }}>Часть 1: Финансы</div>
          {PAGES.map((p) => (
            <button
              key={p.id}
              onClick={() => setPg(p.id)}
              style={{
                display: "flex", alignItems: "center", gap: 5, width: "100%",
                padding: "6px 7px", border: "none", borderRadius: 6, cursor: "pointer",
                background: pg === p.id ? C.bll : "transparent",
                color: pg === p.id ? C.ac : C.tm,
                fontWeight: pg === p.id ? 700 : 500,
                fontSize: 10, marginBottom: 1, textAlign: "left"
              }}
            >
              <span style={{ fontSize: 12 }}>{p.i}</span>{p.l}
            </button>
          ))}
          <div style={{ margin: "8px 7px 0", padding: "6px 0", borderTop: `1px solid ${C.bd}` }}>
            <div style={{ fontSize: 8, color: C.tl, marginBottom: 3 }}>Сводка</div>
            <div style={{ fontSize: 8, color: C.tm, lineHeight: 1.6 }}>
              Выручка: <b>{(tR / 1000).toFixed(1)} млрд</b><br />
              Прибыль: <b style={{ color: "#059669" }}>{(tNF / 1000).toFixed(1)} млрд</b><br />
              EBITDA: <b style={{ color: C.pr }}>{(tEB / 1000).toFixed(1)} млрд</b><br />
              Штат: <b>{tHC} чел</b><br />
              Рост: <b style={{ color: "#059669" }}>+{((tR - 4800) / 4800 * 100).toFixed(1)}%</b>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: 14, maxWidth: "calc(100% - 145px)" }}>
          <Act />
          <div style={{ marginTop: 16, padding: "8px 0", borderTop: `1px solid ${C.bd}`, textAlign: "center" }}>
            <span style={{ fontSize: 8, color: C.tl }}>
              КазМатериалы ТОО · Часть 1: Обзор · ОПиУ · ДДС · Баланс · Cash Flow · ФОТ
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
