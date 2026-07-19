import React, { useState, useEffect } from "react";
import {
  Wallet, ChevronLeft, ChevronRight, Plus, X, Utensils, Car, ShoppingBag,
  Film, HeartPulse, Zap, MoreHorizontal, Briefcase, Laptop, Gift, PlusCircle,
  Home as HomeIcon, History as HistoryIcon, PieChart as PieChartIcon, User,
  Settings as SettingsIcon, ChevronDown, Check, Eye, EyeOff, Bell, Globe,
  CreditCard, Info, LogOut, Crown, FileDown, Sheet, Target, RefreshCw,
  LayoutGrid, BarChart3, Pencil, Trash2, ArrowUpRight, ArrowDownRight,
  Calendar, Tag, Wallet2, StickyNote, Sparkles, ShieldCheck, Cloud,
  TrendingDown, TrendingUp, CheckCircle2, Circle, ListChecks,
  Gamepad2, GraduationCap, PawPrint, Home as HouseIcon,
  HandCoins, KeyRound, Coins, ChevronUp, Ban, PiggyBank, Lock, Minus,
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  LineChart, Line, Tooltip,
} from "recharts";

/* ----------------------------- DATA HELPERS ----------------------------- */

const MONTH_NAMES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

const EXPENSE_CATS = [
  { id: "comida", label: "Comida", icon: Utensils, color: "rose", emoji: "🍔" },
  { id: "transporte", label: "Transporte", icon: Car, color: "amber", emoji: "🚗" },
  { id: "compras", label: "Compras", icon: ShoppingBag, color: "violet", emoji: "🛍️" },
  { id: "entretenimiento", label: "Entretenimiento", icon: Film, color: "pink", emoji: "🎬" },
  { id: "videojuegos", label: "Videojuegos", icon: Gamepad2, color: "indigo", emoji: "🎮" },
  { id: "salud", label: "Salud", icon: HeartPulse, color: "red", emoji: "💊" },
  { id: "servicios", label: "Servicios", icon: Zap, color: "sky", emoji: "⚡" },
  { id: "educacion", label: "Educación", icon: GraduationCap, color: "cyan", emoji: "🎓", extra: true },
  { id: "mascotas", label: "Mascotas", icon: PawPrint, color: "lime", emoji: "🐾", extra: true },
  { id: "hogar", label: "Hogar", icon: HouseIcon, color: "orange", emoji: "🏠", extra: true },
  { id: "otros", label: "Otros", icon: MoreHorizontal, color: "slate", emoji: "🧾", extra: true },
];
const INCOME_CATS = [
  { id: "salario", label: "Salario", icon: Briefcase, color: "emerald", emoji: "💼" },
  { id: "freelance", label: "Freelance", icon: Laptop, color: "teal", emoji: "💻" },
  { id: "regalo", label: "Regalo", icon: Gift, color: "fuchsia", emoji: "🎁" },
  { id: "inversiones", label: "Inversiones", icon: TrendingUp, color: "green", emoji: "📈" },
  { id: "venta", label: "Venta", icon: Tag, color: "amber", emoji: "🏷️" },
  { id: "otro_ingreso", label: "Otro ingreso", icon: PlusCircle, color: "stone", emoji: "➕" },
  { id: "premios", label: "Premios", icon: Crown, color: "amber", emoji: "🏆", extra: true },
  { id: "prestamo", label: "Préstamo", icon: HandCoins, color: "sky", emoji: "🤝", extra: true },
  { id: "dividendos", label: "Dividendos", icon: BarChart3, color: "indigo", emoji: "📊", extra: true },
  { id: "alquiler", label: "Alquiler", icon: KeyRound, color: "orange", emoji: "🏘️", extra: true },
  { id: "cripto", label: "Cripto", icon: Coins, color: "yellow", emoji: "🪙", extra: true },
  { id: "beca", label: "Beca", icon: GraduationCap, color: "blue", emoji: "🎓", extra: true },
];
const ALL_CATS = [...EXPENSE_CATS, ...INCOME_CATS];
const METHODS = ["Efectivo", "Tarjeta débito", "Tarjeta crédito", "Transferencia"];

function catInfo(id) { return ALL_CATS.find((c) => c.id === id) || EXPENSE_CATS[6]; }
function fmt(n) {
  const sign = n < 0 ? "-" : "";
  return `${sign}S/ ${Math.abs(n).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
function monthKey(y, m) { return `${y}-${String(m + 1).padStart(2, "0")}`; }
function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("es-PE", { day: "numeric", month: "short" });
}
function todayISO(offset = 0) {
  const d = new Date(2026, 6, 14 - offset);
  return d.toISOString().slice(0, 10);
}
function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function defaultDateForMonth(month) {
  // "Hoy" simulado (día 14) trasladado al mes que se está visualizando, ajustado si el mes tiene menos días.
  const todayDay = 14;
  const day = Math.min(todayDay, daysInMonth(month.y, month.m));
  return `${month.y}-${String(month.m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
let idCounter = 1000;
function nextId() { idCounter += 1; return idCounter; }

const seedTransactions = [
  { id: nextId(), type: "expense", amount: 45.5, category: "comida", date: "2026-07-13", method: "Tarjeta débito", description: "Almuerzo en La Lucha", notes: "" },
  { id: nextId(), type: "expense", amount: 120, category: "transporte", date: "2026-07-12", method: "Transferencia", description: "Recarga tarjeta Metropolitano", notes: "" },
  { id: nextId(), type: "expense", amount: 89.9, category: "compras", date: "2026-07-11", method: "Tarjeta crédito", description: "Polo de algodón", notes: "Saga Falabella" },
  { id: nextId(), type: "income", amount: 2500, category: "salario", date: "2026-07-05", method: "Transferencia", description: "Sueldo julio", notes: "" },
  { id: nextId(), type: "expense", amount: 35, category: "entretenimiento", date: "2026-07-10", method: "Efectivo", description: "Cine con amigos", notes: "" },
  { id: nextId(), type: "expense", amount: 210, category: "servicios", date: "2026-07-03", method: "Transferencia", description: "Luz, agua e internet", notes: "" },
  { id: nextId(), type: "expense", amount: 65, category: "salud", date: "2026-07-08", method: "Efectivo", description: "Farmacia", notes: "" },
  { id: nextId(), type: "income", amount: 300, category: "freelance", date: "2026-07-09", method: "Transferencia", description: "Proyecto de diseño", notes: "" },
  { id: nextId(), type: "expense", amount: 150, category: "comida", date: "2026-06-20", method: "Tarjeta débito", description: "Supermercado", notes: "" },
  { id: nextId(), type: "expense", amount: 80, category: "transporte", date: "2026-06-15", method: "Efectivo", description: "Taxis", notes: "" },
  { id: nextId(), type: "income", amount: 2200, category: "salario", date: "2026-06-05", method: "Transferencia", description: "Sueldo junio", notes: "" },
];

const GOAL_COLORS = ["emerald", "violet", "sky", "amber", "rose", "teal"];
function pctFor(g) { return g.target > 0 ? Math.min(100, (g.saved / g.target) * 100) : 0; }

const seedGoals = [
  { id: nextId(), name: "Viaje a Cusco", target: 3000, saved: 1200, createdDate: "2026-05-02", completed: false },
  { id: nextId(), name: "Laptop nueva", target: 4500, saved: 4500, createdDate: "2026-03-10", completed: true },
];

/* -------------------------------- STYLES -------------------------------- */

function GlobalStyle() {
  return (
    <style>{`
      @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
      @keyframes slideUp { from { opacity:0; transform:translateY(18px) } to { opacity:1; transform:translateY(0) } }
      @keyframes slideInRight { from { opacity:0; transform:translateX(24px) } to { opacity:1; transform:translateX(0) } }
      @keyframes sheetUp { from { transform:translateY(100%) } to { transform:translateY(0) } }
      @keyframes popIn { from { opacity:0; transform:scale(.9) } to { opacity:1; transform:scale(1) } }
      @keyframes ringGrow { from { stroke-dashoffset: 251 } }
      @keyframes toastIn { from { opacity:0; transform:translate(-50%,12px) } to { opacity:1; transform:translate(-50%,0) } }
      @keyframes pulseSoft { 0%,100% { opacity:1 } 50% { opacity:.55 } }
      .an-fade { animation: fadeIn .35s ease both; }
      .an-slideup { animation: slideUp .4s cubic-bezier(.22,1,.36,1) both; }
      .an-slideright { animation: slideInRight .3s cubic-bezier(.22,1,.36,1) both; }
      .an-sheet { animation: sheetUp .32s cubic-bezier(.22,1,.36,1) both; }
      .an-pop { animation: popIn .28s cubic-bezier(.22,1,.36,1) both; }
      .an-pulse { animation: pulseSoft 1.8s ease-in-out infinite; }
      .press:active { transform: scale(.96); }
      .press { transition: transform .12s ease; }
      .no-scrollbar::-webkit-scrollbar { display:none; }
      .no-scrollbar { -ms-overflow-style:none; scrollbar-width:none; }
      .stagger > * { animation: slideUp .4s cubic-bezier(.22,1,.36,1) both; }
      .stagger > *:nth-child(1){animation-delay:.02s} .stagger > *:nth-child(2){animation-delay:.06s}
      .stagger > *:nth-child(3){animation-delay:.1s} .stagger > *:nth-child(4){animation-delay:.14s}
      .stagger > *:nth-child(5){animation-delay:.18s} .stagger > *:nth-child(6){animation-delay:.22s}
      .stagger > *:nth-child(7){animation-delay:.26s} .stagger > *:nth-child(8){animation-delay:.3s}
    `}</style>
  );
}

/* ----------------------------- SMALL WIDGETS ----------------------------- */

function StatusBar({ dark }) {
  const [time, setTime] = useState("9:41");
  return (
    <div className={`flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
      <span>{time}</span>
      <div className="flex items-center gap-1.5">
        <span className="w-4 h-3 rounded-sm border border-current relative">
          <span className={`absolute inset-0.5 rounded-sm ${dark ? "bg-white" : "bg-slate-900"}`} />
        </span>
      </div>
    </div>
  );
}

function HomeIndicator({ dark }) {
  return (
    <div className="flex justify-center pb-2 pt-1">
      <div className={`w-32 h-1 rounded-full ${dark ? "bg-white/40" : "bg-slate-900/25"}`} />
    </div>
  );
}

function Toast({ text }) {
  if (!text) return null;
  return (
    <div
      className="absolute left-1/2 bottom-24 z-50 bg-slate-900 text-white text-sm font-medium px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2"
      style={{ animation: "toastIn .3s cubic-bezier(.22,1,.36,1) both" }}
    >
      <Check size={16} className="text-emerald-400" />
      {text}
    </div>
  );
}

function IconBadge({ Icon, color, size = 44 }) {
  return (
    <div className={`bg-${color}-100 text-${color}-600 rounded-2xl flex items-center justify-center shrink-0`} style={{ width: size, height: size }}>
      <Icon size={size * 0.45} strokeWidth={2.2} />
    </div>
  );
}

function TopBar({ title, onBack, right }) {
  return (
    <div className="flex items-center justify-between px-5 pt-2 pb-4">
      <button onClick={onBack} className="press w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
        <ChevronLeft size={20} className="text-slate-700" />
      </button>
      <h1 className="text-base font-bold text-slate-900">{title}</h1>
      {right || <div className="w-10" />}
    </div>
  );
}

/* --------------------------------- SPLASH -------------------------------- */

function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1600);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="h-full w-full bg-gradient-to-br from-emerald-600 to-teal-700 flex flex-col items-center justify-center">
      <div className="an-pulse w-20 h-20 rounded-3xl bg-white/15 flex items-center justify-center mb-5">
        <Wallet size={38} className="text-white" strokeWidth={2.2} />
      </div>
      <h1 className="text-white text-2xl font-extrabold tracking-tight">Finzo</h1>
      <p className="text-emerald-100 text-xs mt-1 font-medium">Tu presupuesto, bajo control</p>
    </div>
  );
}

/* ------------------------------- ONBOARDING ------------------------------ */

const SLIDES = [
  { Icon: Target, title: "Define tu presupuesto", body: "Establece cuánto quieres gastar cada mes y mantén el control desde el día uno." },
  { Icon: BarChart3, title: "Visualiza tus gastos", body: "Gráficos claros por categoría para saber exactamente en qué se va tu dinero." },
  { Icon: ShieldCheck, title: "Todo en un solo lugar", body: "Ingresos, gastos y ahorros organizados de forma simple y elegante." },
];

function Onboarding({ onFinish }) {
  const [i, setI] = useState(0);
  const s = SLIDES[i];
  return (
    <div className="h-full w-full bg-white flex flex-col">
      <div className="flex justify-end px-5 pt-3">
        <button onClick={onFinish} className="press text-sm font-semibold text-slate-400">Omitir</button>
      </div>
      <div key={i} className="an-fade flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-28 h-28 rounded-full bg-emerald-50 flex items-center justify-center mb-8">
          <s.Icon size={48} className="text-emerald-600" strokeWidth={1.8} />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900 mb-3">{s.title}</h2>
        <p className="text-sm text-slate-500 leading-relaxed">{s.body}</p>
      </div>
      <div className="flex items-center justify-center gap-2 mb-6">
        {SLIDES.map((_, idx) => (
          <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${idx === i ? "w-6 bg-emerald-600" : "w-1.5 bg-slate-200"}`} />
        ))}
      </div>
      <div className="px-6 pb-8">
        <button
          onClick={() => (i === SLIDES.length - 1 ? onFinish() : setI(i + 1))}
          className="press w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center gap-2"
        >
          {i === SLIDES.length - 1 ? "Comenzar" : "Siguiente"} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------- AUTH: REGISTER/LOGIN ------------------------ */

function AuthField({ label, type = "text", value, onChange, placeholder, error, toggle }) {
  const [show, setShow] = useState(false);
  const inputType = type === "password" && !show ? "password" : "text";
  return (
    <div>
      <label className="text-xs font-semibold text-slate-500 mb-1.5 block">{label}</label>
      <div className={`flex items-center bg-slate-50 rounded-xl border ${error ? "border-rose-400" : "border-slate-100"} px-4 py-3.5`}>
        <input
          type={type === "password" ? inputType : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="bg-transparent outline-none flex-1 text-sm text-slate-900 placeholder-slate-400"
        />
        {type === "password" && (
          <button type="button" onClick={() => setShow(!show)} className="text-slate-400 press">
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>
      {error && <p className="text-rose-500 text-xs mt-1 font-medium">{error}</p>}
    </div>
  );
}

function Register({ onRegistered, onGoLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function submit() {
    const e = {};
    if (name.trim().length < 2) e.name = "Ingresa tu nombre completo";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Correo inválido";
    if (pass.length < 6) e.pass = "Mínimo 6 caracteres";
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onRegistered(name); }, 900);
  }

  return (
    <div className="h-full w-full bg-white flex flex-col overflow-y-auto no-scrollbar">
      <div className="px-6 pt-8 pb-4 an-slideup">
        <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center mb-5">
          <Wallet size={22} className="text-white" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Crea tu cuenta</h1>
        <p className="text-sm text-slate-400 mt-1">Empieza a organizar tus finanzas hoy</p>
      </div>
      <div className="px-6 flex flex-col gap-4 mt-2 an-slideup" style={{ animationDelay: ".08s" }}>
        <AuthField label="Nombre completo" value={name} onChange={setName} placeholder="Ana Torres" error={errors.name} />
        <AuthField label="Correo electrónico" value={email} onChange={setEmail} placeholder="ana@correo.com" error={errors.email} />
        <AuthField label="Contraseña" type="password" value={pass} onChange={setPass} placeholder="••••••••" error={errors.pass} />
      </div>
      <div className="px-6 mt-8">
        <button onClick={submit} disabled={loading} className="press w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-70">
          {loading ? <RefreshCw size={18} className="animate-spin" /> : "Crear cuenta"}
        </button>
        <p className="text-center text-sm text-slate-400 mt-5 pb-8">
          ¿Ya tienes cuenta?{" "}
          <button onClick={onGoLogin} className="text-emerald-600 font-bold press">Inicia sesión</button>
        </p>
      </div>
    </div>
  );
}

function Login({ onLoggedIn, onGoRegister }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function submit() {
    if (!email || pass.length < 6) { setError("Verifica tu correo y contraseña"); return; }
    setError("");
    setLoading(true);
    setTimeout(() => { setLoading(false); onLoggedIn(); }, 800);
  }

  return (
    <div className="h-full w-full bg-white flex flex-col justify-center px-6 overflow-y-auto no-scrollbar">
      <div className="an-slideup">
        <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center mb-6">
          <Wallet size={26} className="text-white" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Bienvenido de nuevo</h1>
        <p className="text-sm text-slate-400 mt-1 mb-7">Inicia sesión para continuar</p>
      </div>
      <div className="flex flex-col gap-4 an-slideup" style={{ animationDelay: ".08s" }}>
        <AuthField label="Correo electrónico" value={email} onChange={setEmail} placeholder="ana@correo.com" />
        <AuthField label="Contraseña" type="password" value={pass} onChange={setPass} placeholder="••••••••" />
        {error && <p className="text-rose-500 text-xs font-medium -mt-2">{error}</p>}
        <button className="press text-right text-xs font-semibold text-emerald-600">¿Olvidaste tu contraseña?</button>
      </div>
      <button onClick={submit} disabled={loading} className="press w-full mt-7 bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-70">
        {loading ? <RefreshCw size={18} className="animate-spin" /> : "Iniciar sesión"}
      </button>
      <p className="text-center text-sm text-slate-400 mt-6 pb-6">
        ¿No tienes cuenta?{" "}
        <button onClick={onGoRegister} className="text-emerald-600 font-bold press">Regístrate</button>
      </p>
    </div>
  );
}

/* ------------------------------- SETUP BUDGET ----------------------------- */

function SetupBudget({ onSaved }) {
  const [amount, setAmount] = useState("");
  const now = new Date();
  const monthLabel = `${MONTH_NAMES[now.getMonth()]} ${now.getFullYear()}`;
  return (
    <div className="h-full w-full bg-white flex flex-col px-6 justify-center">
      <div className="an-slideup text-center mb-8">
        <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center mx-auto mb-6">
          <Target size={30} className="text-emerald-600" />
        </div>
        <h1 className="text-xl font-extrabold text-slate-900 mb-2">Bienvenido.</h1>
        <p className="text-sm text-slate-500 leading-relaxed px-2">
          Antes de comenzar necesitamos conocer tu presupuesto para este mes.
        </p>
      </div>
      <div className="an-slideup" style={{ animationDelay: ".1s" }}>
        <p className="text-xs font-semibold text-slate-400 text-center mb-2">{monthLabel}</p>
        <label className="text-xs font-semibold text-slate-500 mb-1.5 block text-center">Presupuesto mensual</label>
        <div className="flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 px-4 py-5">
          <span className="text-slate-400 font-bold text-xl mr-1">S/</span>
          <input
            autoFocus
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0.00"
            className="bg-transparent outline-none text-3xl font-extrabold text-slate-900 text-center w-40"
          />
        </div>
      </div>
      <button
        onClick={() => onSaved(parseFloat(amount) || 0)}
        disabled={!amount || parseFloat(amount) <= 0}
        className="press w-full mt-8 bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 disabled:opacity-40 disabled:shadow-none"
      >
        Comenzar
      </button>
    </div>
  );
}

/* --------------------------------- HOME ----------------------------------- */

function BudgetRing({ pct }) {
  const r = 40, c = 2 * Math.PI * r;
  const clamped = Math.min(pct, 100);
  const dash = c - (clamped / 100) * c;
  const color = pct >= 100 ? "#f43f5e" : pct >= 80 ? "#f59e0b" : "#10b981";
  return (
    <svg width="96" height="96" viewBox="0 0 96 96">
      <circle cx="48" cy="48" r={r} stroke="#e2e8f0" strokeWidth="9" fill="none" />
      <circle
        cx="48" cy="48" r={r} stroke={color} strokeWidth="9" fill="none" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={dash} transform="rotate(-90 48 48)"
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)" }}
      />
      <text x="48" y="53" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">{Math.round(clamped)}%</text>
    </svg>
  );
}

function Home({ user, month, setMonth, budget, spent, income, prevBalance, transactions, onOpenAdd, onOpenDetail, onBulkDelete }) {
  const available = budget + prevBalance + income - spent;
  const pct = budget > 0 ? (spent / budget) * 100 : 0;
  const monthTx = transactions.filter((t) => t.date.startsWith(monthKey(month.y, month.m))).sort((a, b) => (a.date < b.date ? 1 : -1));
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);

  function shiftMonth(d) {
    let m = month.m + d, y = month.y;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setMonth({ y, m });
  }
  function toggleSelectMode() { setSelectMode((v) => !v); setSelected([]); }
  function toggleSelected(id) { setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])); }
  function confirmBulkDelete() { onBulkDelete(selected); setSelected([]); setSelectMode(false); }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
      <div className="px-5 pt-2 pb-1 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 font-medium">Hola,</p>
          <p className="text-base font-extrabold text-slate-900">{user.name.split(" ")[0]} 👋</p>
        </div>
        <button className="press w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center relative">
          <Bell size={18} className="text-slate-600" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-4 mt-2 mb-4">
        <button onClick={() => shiftMonth(-1)} className="press w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
          <ChevronLeft size={16} className="text-slate-600" />
        </button>
        <p className="font-bold text-slate-900 text-sm w-32 text-center">{MONTH_NAMES[month.m]} {month.y}</p>
        <button onClick={() => shiftMonth(1)} className="press w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
          <ChevronRight size={16} className="text-slate-600" />
        </button>
      </div>

      <div key={monthKey(month.y, month.m)} className="an-slideup mx-5 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-5 shadow-xl shadow-emerald-100 flex items-center gap-4">
        <BudgetRing pct={pct} />
        <div className="flex-1">
          <p className="text-emerald-100 text-xs font-semibold">Saldo disponible</p>
          <p className="text-white text-2xl font-extrabold tracking-tight leading-tight">{fmt(available)}</p>
          <p className="text-emerald-100 text-[11px] mt-1">de {fmt(budget)} presupuestado</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 mt-4 stagger">
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-[11px] text-slate-400 font-semibold mb-1">Presupuesto del mes</p>
          <p className="text-base font-extrabold text-slate-900">{fmt(budget)}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-[11px] text-slate-400 font-semibold mb-1">Saldo anterior</p>
          <p className={`text-base font-extrabold ${prevBalance >= 0 ? "text-slate-900" : "text-rose-500"}`}>{fmt(prevBalance)}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-[11px] text-slate-400 font-semibold mb-1">Gastado</p>
          <p className="text-base font-extrabold text-rose-500">{fmt(spent)}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100">
          <p className="text-[11px] text-slate-400 font-semibold mb-1">Ingresos</p>
          <p className="text-base font-extrabold text-emerald-600">{fmt(income)}</p>
        </div>
      </div>

      <div className="px-5 mt-6 mb-2 flex items-center justify-between">
        <p className="font-extrabold text-slate-900 text-sm">Movimientos recientes</p>
        {monthTx.length > 0 && (
          <button onClick={toggleSelectMode} className="press flex items-center gap-1 text-xs font-bold text-emerald-600">
            <ListChecks size={14} />
            {selectMode ? "Cancelar" : "Seleccionar"}
          </button>
        )}
      </div>
      <div className="px-5 flex flex-col gap-2.5 stagger">
        {monthTx.length === 0 && (
          <div className="text-center py-10 text-slate-400 text-sm bg-white rounded-2xl border border-dashed border-slate-200">
            Aún no hay movimientos este mes.
          </div>
        )}
        {monthTx.map((t) => {
          const c = catInfo(t.category);
          const isSel = selected.includes(t.id);
          return (
            <button
              key={t.id}
              onClick={() => (selectMode ? toggleSelected(t.id) : onOpenDetail(t.id))}
              className={`press flex items-center gap-3 bg-white rounded-2xl p-3 border text-left transition-colors ${isSel ? "border-emerald-400 bg-emerald-50" : "border-slate-100"}`}
            >
              {selectMode && (
                isSel ? <CheckCircle2 size={22} className="text-emerald-600 shrink-0" /> : <Circle size={22} className="text-slate-300 shrink-0" />
              )}
              <IconBadge Icon={c.icon} color={c.color} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{t.description || c.label}</p>
                <p className="text-xs text-slate-400">{c.label} · {fmtDate(t.date)}</p>
              </div>
              <p className={`text-sm font-extrabold ${t.type === "expense" ? "text-rose-500" : "text-emerald-600"}`}>
                {t.type === "expense" ? "-" : "+"}{fmt(t.amount)}
              </p>
            </button>
          );
        })}
      </div>

      {selectMode && selected.length > 0 && (
        <div className="absolute left-5 right-5 bottom-36 z-30 an-pop pointer-events-none">
          <div className="bg-slate-900 rounded-2xl p-3.5 flex items-center gap-3 shadow-xl pointer-events-auto">
            <span className="text-white text-sm font-bold flex-1">{selected.length} seleccionado{selected.length > 1 ? "s" : ""}</span>
            <button onClick={confirmBulkDelete} className="press flex items-center gap-1.5 bg-rose-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl">
              <Trash2 size={14} /> Eliminar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ ADD TRANSACTION ---------------------------- */

function AddSheet({ initialType, onClose, onSave, transaction, currentMonth }) {
  const [type, setType] = useState(initialType || transaction?.type || "expense");
  const [amount, setAmount] = useState(transaction ? String(transaction.amount) : "");
  const [category, setCategory] = useState(transaction?.category || (type === "expense" ? "comida" : "salario"));
  const [date, setDate] = useState(transaction?.date || defaultDateForMonth(currentMonth));
  const [method, setMethod] = useState(transaction?.method || "Tarjeta débito");
  const [description, setDescription] = useState(transaction?.description || "");
  const [notes, setNotes] = useState(transaction?.notes || "");
  const [showMethod, setShowMethod] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const cats = type === "expense" ? EXPENSE_CATS : INCOME_CATS;

  useEffect(() => { setCategory(type === "expense" ? "comida" : "salario"); setShowAllCats(false); }, [type]);

  const valid = parseFloat(amount) > 0;

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 an-fade" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl an-sheet max-h-[92%] flex flex-col">
        <div className="flex justify-center pt-3"><div className="w-10 h-1 rounded-full bg-slate-200" /></div>
        <div className="flex items-center justify-between px-5 pt-3 pb-2">
          <h2 className="font-extrabold text-slate-900 text-base">{transaction ? "Editar movimiento" : "Nuevo movimiento"}</h2>
          <button onClick={onClose} className="press w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-600" />
          </button>
        </div>

        {!transaction && (
          <div className="px-5 mt-1 mb-3">
            <div className="bg-slate-100 rounded-xl p-1 flex">
              {["expense", "income"].map((t) => (
                <button key={t} onClick={() => setType(t)} className={`press flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors ${type === t ? (t === "expense" ? "bg-rose-500 text-white shadow" : "bg-emerald-600 text-white shadow") : "text-slate-500"}`}>
                  {t === "expense" ? "Gasto" : "Ingreso"}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="overflow-y-auto no-scrollbar px-5 pb-3 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Monto</label>
            <div className="flex items-center bg-slate-50 rounded-xl border border-slate-100 px-4 py-3.5">
              <span className="text-slate-400 font-bold mr-1">S/</span>
              <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="0.00" className="bg-transparent outline-none flex-1 text-lg font-extrabold text-slate-900" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-500 block">Categoría</label>
              <span className="text-[11px] font-semibold text-slate-400">{cats.find((c) => c.id === category)?.label}</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-3">
              <div className="grid grid-cols-4 gap-3 pb-0.5">
                {cats.filter((c) => showAllCats || !c.extra).map((c) => {
                  const active = category === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setCategory(c.id)}
                      className="press flex flex-col items-center gap-1.5"
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl leading-none bg-${c.color}-100 transition-transform ${active ? `ring-2 ring-${c.color}-500 scale-105 shadow-sm` : ""}`}
                      >
                        <span>{c.emoji}</span>
                      </div>
                      <span className={`text-xs font-bold text-center leading-tight ${active ? `text-${c.color}-600` : "text-slate-500"}`}>
                        {c.label}
                      </span>
                    </button>
                  );
                })}
                {cats.some((c) => c.extra) && (
                  <button onClick={() => setShowAllCats((v) => !v)} className="press flex flex-col items-center gap-1.5">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-300 text-slate-400">
                      {showAllCats ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                    <span className="text-xs font-bold text-center leading-tight text-slate-400">
                      {showAllCats ? "Ver menos" : "Ver más"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Fecha</label>
              <div className="flex items-center gap-2 bg-slate-50 rounded-xl border border-slate-100 px-3 py-3.5">
                <Calendar size={16} className="text-slate-400" />
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-transparent outline-none text-sm font-semibold text-slate-900 w-full" />
              </div>
            </div>
            <div className="relative">
              <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Método de pago</label>
              <button onClick={() => setShowMethod(!showMethod)} className="press w-full flex items-center justify-between gap-2 bg-slate-50 rounded-xl border border-slate-100 px-3 py-3.5">
                <span className="text-sm font-semibold text-slate-900 truncate">{method}</span>
                <ChevronDown size={15} className="text-slate-400 shrink-0" />
              </button>
              {showMethod && (
                <div className="absolute z-10 top-full mt-1 left-0 right-0 bg-white rounded-xl shadow-xl border border-slate-100 p-1 an-pop">
                  {METHODS.map((m) => (
                    <button key={m} onClick={() => { setMethod(m); setShowMethod(false); }} className="press w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">{m}</button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Descripción</label>
            <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ej. Almuerzo con equipo" className="w-full bg-slate-50 rounded-xl border border-slate-100 px-4 py-3.5 outline-none text-sm text-slate-900 placeholder-slate-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Notas (opcional)</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Agrega una nota..." rows={2} className="w-full bg-slate-50 rounded-xl border border-slate-100 px-4 py-3 outline-none text-sm text-slate-900 placeholder-slate-400 resize-none" />
          </div>
        </div>

        <div className="px-5 py-4 flex gap-3 border-t border-slate-100">
          <button onClick={onClose} className="press flex-1 py-3.5 rounded-2xl font-bold text-slate-500 bg-slate-100">Cancelar</button>
          <button
            disabled={!valid}
            onClick={() => onSave({ id: transaction?.id || nextId(), type, amount: parseFloat(amount), category, date, method, description, notes })}
            className={`press flex-1 py-3.5 rounded-2xl font-bold text-white shadow-lg disabled:opacity-40 ${type === "expense" ? "bg-rose-500 shadow-rose-200" : "bg-emerald-600 shadow-emerald-200"}`}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

function AddChooser({ onClose, onPick }) {
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 an-fade" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl an-sheet px-5 pt-3 pb-8">
        <div className="flex justify-center mb-4"><div className="w-10 h-1 rounded-full bg-slate-200" /></div>
        <button onClick={() => onPick("expense")} className="press w-full flex items-center gap-4 bg-rose-50 rounded-2xl p-4 mb-3">
          <div className="w-11 h-11 rounded-xl bg-rose-500 flex items-center justify-center"><ArrowUpRight size={20} className="text-white" /></div>
          <div className="text-left">
            <p className="font-bold text-slate-900 text-sm">Agregar gasto</p>
            <p className="text-xs text-slate-400">Registra un nuevo gasto</p>
          </div>
        </button>
        <button onClick={() => onPick("income")} className="press w-full flex items-center gap-4 bg-emerald-50 rounded-2xl p-4 mb-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center"><ArrowDownRight size={20} className="text-white" /></div>
          <div className="text-left">
            <p className="font-bold text-slate-900 text-sm">Agregar ingreso</p>
            <p className="text-xs text-slate-400">Registra un nuevo ingreso</p>
          </div>
        </button>
        <button onClick={onClose} className="press w-full py-3.5 rounded-2xl font-bold text-slate-500 bg-slate-100 mt-1">Cancelar</button>
      </div>
    </div>
  );
}

/* -------------------------------- HISTORY --------------------------------- */

function History({ transactions, month, onOpenDetail }) {
  const [filter, setFilter] = useState("all");
  const allMonthTx = transactions.filter((t) => t.date.startsWith(monthKey(month.y, month.m)));
  const monthTx = allMonthTx
    .filter((t) => filter === "all" || t.type === filter)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const totalExpense = allMonthTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalIncome = allMonthTx.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);

  const grouped = {};
  monthTx.forEach((t) => { (grouped[t.date] = grouped[t.date] || []).push(t); });

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
      <div className="px-5 pt-3 pb-1">
        <h1 className="text-xl font-extrabold text-slate-900">Historial</h1>
        <p className="text-xs text-slate-400">{MONTH_NAMES[month.m]} {month.y}</p>
      </div>
      <div className="px-5 mt-3 flex gap-2">
        {[["all", "Todos"], ["expense", "Gastos"], ["income", "Ingresos"]].map(([id, label]) => (
          <button key={id} onClick={() => setFilter(id)} className={`press px-4 py-2 rounded-full text-xs font-bold ${filter === id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"}`}>
            {label}
          </button>
        ))}
      </div>

      <div key={filter} className={`px-5 mt-3 grid gap-2.5 an-fade ${filter === "all" ? "grid-cols-2" : "grid-cols-1"}`}>
        {(filter === "all" || filter === "expense") && (
          <div className="flex items-center gap-3 bg-white rounded-2xl p-3.5 border border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center shrink-0">
              <TrendingDown size={17} className="text-rose-600" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-semibold truncate">Total gastado</p>
              <p className="text-sm font-extrabold text-rose-500">{fmt(totalExpense)}</p>
            </div>
          </div>
        )}
        {(filter === "all" || filter === "income") && (
          <div className="flex items-center gap-3 bg-white rounded-2xl p-3.5 border border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
              <TrendingUp size={17} className="text-emerald-600" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-slate-400 font-semibold truncate">Total ingresos</p>
              <p className="text-sm font-extrabold text-emerald-600">{fmt(totalIncome)}</p>
            </div>
          </div>
        )}
      </div>

      <div className="px-5 mt-4">
        {Object.keys(grouped).length === 0 && (
          <div className="text-center py-16 text-slate-400 text-sm bg-white rounded-2xl border border-dashed border-slate-200">
            No hay movimientos con este filtro.
          </div>
        )}
        {Object.entries(grouped).map(([date, items]) => (
          <div key={date} className="mb-4 an-fade">
            <p className="text-xs font-bold text-slate-400 mb-2">{fmtDate(date)}</p>
            <div className="flex flex-col gap-2.5">
              {items.map((t) => {
                const c = catInfo(t.category);
                return (
                  <button key={t.id} onClick={() => onOpenDetail(t.id)} className="press flex items-center gap-3 bg-white rounded-2xl p-3 border border-slate-100 text-left">
                    <IconBadge Icon={c.icon} color={c.color} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{t.description || c.label}</p>
                      <p className="text-xs text-slate-400">{c.label} · {t.method}</p>
                    </div>
                    <p className={`text-sm font-extrabold ${t.type === "expense" ? "text-rose-500" : "text-emerald-600"}`}>
                      {t.type === "expense" ? "-" : "+"}{fmt(t.amount)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- DETAIL ---------------------------------- */

function Detail({ transaction, onBack, onEdit, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  if (!transaction) return null;
  const c = catInfo(transaction.category);
  return (
    <div className="h-full w-full bg-white flex flex-col an-slideright">
      <TopBar title="Detalle" onBack={onBack} />
      <div className="px-6 flex flex-col items-center pt-4 pb-6">
        <IconBadge Icon={c.icon} color={c.color} size={64} />
        <p className={`text-3xl font-extrabold mt-4 ${transaction.type === "expense" ? "text-rose-500" : "text-emerald-600"}`}>
          {transaction.type === "expense" ? "-" : "+"}{fmt(transaction.amount)}
        </p>
        <p className="text-slate-400 text-sm mt-1">{transaction.description || c.label}</p>
      </div>
      <div className="px-6 flex flex-col gap-3">
        {[
          [Tag, "Categoría", c.label],
          [Calendar, "Fecha", fmtDate(transaction.date)],
          [Wallet2, "Método de pago", transaction.method],
          [StickyNote, "Notas", transaction.notes || "Sin notas"],
        ].map(([Icon, label, value]) => (
          <div key={label} className="flex items-center gap-3 bg-slate-50 rounded-2xl p-3.5">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-slate-100"><Icon size={16} className="text-slate-500" /></div>
            <div>
              <p className="text-[11px] text-slate-400 font-semibold">{label}</p>
              <p className="text-sm font-bold text-slate-900">{value}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto px-6 pb-8 pt-4 flex gap-3">
        <button onClick={() => setConfirm(true)} className="press flex-1 py-3.5 rounded-2xl font-bold text-rose-500 bg-rose-50 flex items-center justify-center gap-2">
          <Trash2 size={16} /> Eliminar
        </button>
        <button onClick={onEdit} className="press flex-1 py-3.5 rounded-2xl font-bold text-white bg-slate-900 flex items-center justify-center gap-2">
          <Pencil size={16} /> Editar
        </button>
      </div>

      {confirm && (
        <div className="absolute inset-0 z-40 flex items-center justify-center px-8">
          <div className="absolute inset-0 bg-slate-900/50 an-fade" onClick={() => setConfirm(false)} />
          <div className="relative bg-white rounded-3xl p-6 w-full an-pop">
            <h3 className="font-extrabold text-slate-900 text-base mb-1.5">¿Eliminar movimiento?</h3>
            <p className="text-sm text-slate-500 mb-5">Esta acción no se puede deshacer.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirm(false)} className="press flex-1 py-3 rounded-xl font-bold text-slate-500 bg-slate-100">Cancelar</button>
              <button onClick={() => onDelete(transaction.id)} className="press flex-1 py-3 rounded-xl font-bold text-white bg-rose-500">Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------- REPORTS --------------------------------- */

const CAT_HEX = { rose: "#f43f5e", amber: "#f59e0b", violet: "#8b5cf6", pink: "#ec4899", red: "#ef4444", sky: "#0ea5e9", slate: "#64748b", emerald: "#10b981", teal: "#14b8a6", fuchsia: "#d946ef", indigo: "#6366f1", cyan: "#06b6d4", lime: "#84cc16", orange: "#f97316", green: "#22c55e", stone: "#78716c", yellow: "#eab308", blue: "#3b82f6" };

function Reports({ transactions, month }) {
  const monthTx = transactions.filter((t) => t.date.startsWith(monthKey(month.y, month.m)));
  const expenses = monthTx.filter((t) => t.type === "expense");
  const byCat = {};
  expenses.forEach((t) => { byCat[t.category] = (byCat[t.category] || 0) + t.amount; });
  const pieData = Object.entries(byCat).map(([id, value]) => ({ name: catInfo(id).label, value, color: CAT_HEX[catInfo(id).color] }));
  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);

  const barData = MONTH_NAMES.slice(4, 7).map((name, idx) => {
    const mIdx = idx + 4;
    const key = monthKey(month.y, mIdx);
    const sp = transactions.filter((t) => t.type === "expense" && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    return { name: name.slice(0, 3), gasto: sp };
  });

  const lineData = [1, 6, 11, 16, 21, 26, 31].map((day) => {
    const cutoff = `${monthKey(month.y, month.m)}-${String(day).padStart(2, "0")}`;
    const cum = expenses.filter((t) => t.date <= cutoff).reduce((s, t) => s + t.amount, 0);
    return { day: `${day}`, gasto: cum };
  });

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
      <div className="px-5 pt-3 pb-1">
        <h1 className="text-xl font-extrabold text-slate-900">Reportes</h1>
        <p className="text-xs text-slate-400">{MONTH_NAMES[month.m]} {month.y}</p>
      </div>

      <div className="mx-5 mt-4 bg-white rounded-3xl border border-slate-100 p-4 an-slideup">
        <p className="text-sm font-bold text-slate-900 mb-1">Gastos por categoría</p>
        {pieData.length === 0 ? (
          <p className="text-center text-slate-400 text-sm py-10">Sin datos este mes</p>
        ) : (
          <>
            <div style={{ width: "100%", height: 180 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={3}>
                    {pieData.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
                  </Pie>
                  <Tooltip formatter={(v) => fmt(v)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {pieData.map((e, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: e.color }} />
                  <span className="text-xs text-slate-600 font-medium truncate">{e.name}</span>
                  <span className="text-xs text-slate-400 ml-auto">{totalExpense ? Math.round((e.value / totalExpense) * 100) : 0}%</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mx-5 mt-4 bg-white rounded-3xl border border-slate-100 p-4 an-slideup" style={{ animationDelay: ".05s" }}>
        <p className="text-sm font-bold text-slate-900 mb-2">Gasto por mes</p>
        <div style={{ width: "100%", height: 150 }}>
          <ResponsiveContainer>
            <BarChart data={barData}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip formatter={(v) => fmt(v)} />
              <Bar dataKey="gasto" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mx-5 mt-4 mb-4 bg-white rounded-3xl border border-slate-100 p-4 an-slideup" style={{ animationDelay: ".1s" }}>
        <p className="text-sm font-bold text-slate-900 mb-2">Gasto acumulado</p>
        <div style={{ width: "100%", height: 150 }}>
          <ResponsiveContainer>
            <LineChart data={lineData}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip formatter={(v) => fmt(v)} />
              <Line type="monotone" dataKey="gasto" stroke="#0ea5e9" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- AHORRO (PREMIUM) --------------------------------- */

function SavingsLocked({ onBack, onSeePremium }) {
  return (
    <div className="h-full w-full bg-white flex flex-col an-slideright">
      <TopBar title="Ahorro" onBack={onBack} />
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center an-slideup">
        <div className="w-16 h-16 rounded-3xl bg-amber-50 flex items-center justify-center mb-5">
          <Lock size={26} className="text-amber-500" />
        </div>
        <h2 className="text-lg font-extrabold text-slate-900 mb-2">Función exclusiva Premium</h2>
        <p className="text-sm text-slate-500 leading-relaxed mb-6">
          Crea metas de ahorro, controla tu progreso y alcanza tus objetivos financieros con Finzo Premium.
        </p>
        <button onClick={onSeePremium} className="press bg-amber-400 text-slate-900 font-extrabold px-6 py-3.5 rounded-2xl shadow-lg flex items-center gap-2">
          <Crown size={18} /> Conocer Premium
        </button>
      </div>
    </div>
  );
}

function SavingsList({ goals, onBack, onAdd, onOpen, autoSavings, monthLabel, onAllocate }) {
  const [tab, setTab] = useState("resumen");
  return (
    <div className="h-full w-full bg-white flex flex-col an-slideright">
      <TopBar
        title="Ahorro"
        onBack={onBack}
        right={
          tab === "metas" ? (
            <button onClick={onAdd} className="press w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center">
              <Plus size={18} className="text-white" />
            </button>
          ) : <div className="w-10" />
        }
      />

      <div className="px-5 mb-1">
        <div className="bg-slate-100 rounded-xl p-1 flex">
          {[["resumen", "Ahorro del mes"], ["metas", "Metas"]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`press flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors ${tab === id ? "bg-emerald-600 text-white shadow" : "text-slate-500"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-8">
        {tab === "resumen" && (
          <div key="resumen" className="an-fade">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-5 shadow-xl shadow-emerald-100 an-slideup mt-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles size={14} className="text-emerald-100" />
                <p className="text-emerald-100 text-xs font-bold">Ahorro Inteligente · {monthLabel}</p>
              </div>
              <p className={`text-3xl font-extrabold ${autoSavings >= 0 ? "text-white" : "text-rose-200"}`}>{fmt(autoSavings)}</p>
              <p className="text-emerald-100 text-[11px] mt-1">Presupuesto + Ingresos − Gastos de este mes</p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mt-4 px-1">
              Este es el dinero que te sobró este mes según tu presupuesto, tus ingresos y tus gastos registrados.
              Cámbialo de mes desde el Inicio para ver el ahorro de otros periodos, o pásalo a una de tus metas.
            </p>
          </div>
        )}

        {tab === "metas" && (
          <div key="metas" className="an-fade mt-3">
            {goals.length === 0 && (
              <div className="text-center py-16 px-4 text-slate-400 text-sm bg-slate-50 rounded-2xl border border-dashed border-slate-200 an-fade">
                Aún no tienes metas de ahorro.<br />Crea la primera con el botón +.
              </div>
            )}
            <div className="flex flex-col gap-3 stagger">
              {goals.map((g, i) => {
                const pct = pctFor(g);
                const color = GOAL_COLORS[i % GOAL_COLORS.length];
                return (
                  <button key={g.id} onClick={() => onOpen(g.id)} className="press bg-white border border-slate-100 rounded-2xl p-4 text-left shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-11 h-11 rounded-2xl bg-${color}-100 flex items-center justify-center shrink-0`}>
                        <PiggyBank size={20} className={`text-${color}-600`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{g.name}</p>
                        <p className="text-xs text-slate-400">{g.completed ? "Completada" : "En progreso"}</p>
                      </div>
                      {g.completed && <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />}
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-2">
                      <div className={`h-full bg-${color}-500 rounded-full transition-all duration-700 ease-out`} style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">{fmt(g.saved)} de {fmt(g.target)}</span>
                      <span className={`text-xs font-extrabold text-${color}-600`}>{Math.round(pct)}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GoalPickerSheet({ goals, amount, onClose, onPick }) {
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 an-fade" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl an-sheet px-5 pt-3 pb-8 max-h-[80%] flex flex-col">
        <div className="flex justify-center mb-3"><div className="w-10 h-1 rounded-full bg-slate-200" /></div>
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-extrabold text-slate-900 text-base">Elige una meta</h2>
          <button onClick={onClose} className="press w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-600" />
          </button>
        </div>
        <p className="text-xs text-slate-400 mb-4">Vas a agregar {fmt(amount)} de tu ahorro del mes</p>
        <div className="flex flex-col gap-2.5 overflow-y-auto no-scrollbar">
          {goals.map((g, i) => {
            const pct = pctFor(g);
            const color = GOAL_COLORS[i % GOAL_COLORS.length];
            return (
              <button key={g.id} onClick={() => onPick(g.id)} className="press flex items-center gap-3 bg-slate-50 rounded-2xl p-3.5 text-left">
                <div className={`w-10 h-10 rounded-xl bg-${color}-100 flex items-center justify-center shrink-0`}>
                  <PiggyBank size={18} className={`text-${color}-600`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{g.name}</p>
                  <p className="text-xs text-slate-400">{fmt(g.saved)} de {fmt(g.target)} · {Math.round(pct)}%</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SavingsDetail({ goal, onBack, onEdit, onDelete, onAdd, onWithdraw }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  if (!goal) return null;
  const pct = pctFor(goal);
  const remaining = Math.max(0, goal.target - goal.saved);
  return (
    <div className="h-full w-full bg-white flex flex-col an-slideright">
      <TopBar
        title="Meta de ahorro"
        onBack={onBack}
        right={
          <button onClick={onEdit} className="press w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
            <Pencil size={16} className="text-slate-600" />
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="px-6 flex flex-col items-center text-center pt-2 pb-4">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center mb-4">
            <PiggyBank size={28} className="text-emerald-600" />
          </div>
          <h1 className="text-lg font-extrabold text-slate-900">{goal.name}</h1>
          <span className={`mt-2 text-xs font-bold px-2.5 py-1 rounded-full ${goal.completed ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"}`}>
            {goal.completed ? "Completada" : "En progreso"}
          </span>
        </div>

        <div className="px-6 mt-2">
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-emerald-500 rounded-full transition-all duration-700 ease-out" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400">{Math.round(pct)}% completado</span>
            <span className="text-xs font-semibold text-slate-400">Falta {fmt(remaining)}</span>
          </div>
        </div>

        <div className="px-6 grid grid-cols-2 gap-3 mb-3">
          <div className="bg-slate-50 rounded-2xl p-3.5">
            <p className="text-[11px] text-slate-400 font-semibold mb-1">Ahorrado</p>
            <p className="text-base font-extrabold text-emerald-600">{fmt(goal.saved)}</p>
          </div>
          <div className="bg-slate-50 rounded-2xl p-3.5">
            <p className="text-[11px] text-slate-400 font-semibold mb-1">Meta</p>
            <p className="text-base font-extrabold text-slate-900">{fmt(goal.target)}</p>
          </div>
        </div>

        <div className="px-6 flex items-center gap-3 bg-slate-50 rounded-2xl p-3.5 mb-5">
          <Calendar size={16} className="text-slate-400" />
          <span className="text-sm font-semibold text-slate-600">Creada el {fmtDate(goal.createdDate)}</span>
        </div>

        <div className="px-6 flex gap-3">
          <button onClick={onWithdraw} className="press flex-1 py-3.5 rounded-2xl font-bold text-rose-500 bg-rose-50 flex items-center justify-center gap-2">
            <Minus size={16} /> Retirar
          </button>
          <button onClick={onAdd} className="press flex-1 py-3.5 rounded-2xl font-bold text-white bg-emerald-600 flex items-center justify-center gap-2 shadow-lg shadow-emerald-200">
            <Plus size={16} /> Agregar
          </button>
        </div>

        <button onClick={() => setConfirmDelete(true)} className="press w-full mt-5 mb-6 text-rose-500 text-xs font-bold flex items-center justify-center gap-1.5">
          <Trash2 size={13} /> Eliminar meta
        </button>
      </div>

      {confirmDelete && (
        <div className="absolute inset-0 z-40 flex items-center justify-center px-8">
          <div className="absolute inset-0 bg-slate-900/50 an-fade" onClick={() => setConfirmDelete(false)} />
          <div className="relative bg-white rounded-3xl p-6 w-full an-pop">
            <h3 className="font-extrabold text-slate-900 text-base mb-1.5">¿Eliminar esta meta?</h3>
            <p className="text-sm text-slate-500 mb-5">Se perderá el progreso de ahorro. Esta acción no se puede deshacer.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(false)} className="press flex-1 py-3 rounded-xl font-bold text-slate-500 bg-slate-100">Cancelar</button>
              <button onClick={() => onDelete(goal.id)} className="press flex-1 py-3 rounded-xl font-bold text-white bg-rose-500">Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GoalFormSheet({ goal, onClose, onSave }) {
  const [name, setName] = useState(goal?.name || "");
  const [target, setTarget] = useState(goal ? String(goal.target) : "");
  const [targetMonth, setTargetMonth] = useState(goal?.targetMonth || "");
  const valid = name.trim().length > 0 && parseFloat(target) > 0;
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 an-fade" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl an-sheet px-5 pt-3 pb-8">
        <div className="flex justify-center mb-3"><div className="w-10 h-1 rounded-full bg-slate-200" /></div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-extrabold text-slate-900 text-base">{goal ? "Editar meta" : "Nueva meta de ahorro"}</h2>
          <button onClick={onClose} className="press w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-600" />
          </button>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Nombre de la meta</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Viaje, Moto, Laptop" className="w-full bg-slate-50 rounded-xl border border-slate-100 px-4 py-3.5 outline-none text-sm font-semibold text-slate-900 placeholder-slate-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Monto objetivo</label>
            <div className="flex items-center bg-slate-50 rounded-xl border border-slate-100 px-4 py-3.5">
              <span className="text-slate-400 font-bold mr-1">S/</span>
              <input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="0.00" className="bg-transparent outline-none flex-1 text-lg font-extrabold text-slate-900" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Mes para lograrla (opcional)</label>
            <div className="flex items-center gap-2 bg-slate-50 rounded-xl border border-slate-100 px-3 py-3.5">
              <Target size={16} className="text-slate-400 shrink-0" />
              <input type="month" value={targetMonth} onChange={(e) => setTargetMonth(e.target.value)} className="bg-transparent outline-none text-sm font-semibold text-slate-900 w-full" />
            </div>
          </div>
          <p className="text-[11px] text-slate-400 -mt-2 px-1">Fecha de creación: {fmtDate(goal?.createdDate || todayISO())} (automática)</p>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="press flex-1 py-3.5 rounded-2xl font-bold text-slate-500 bg-slate-100">Cancelar</button>
          <button
            disabled={!valid}
            onClick={() => onSave({
              id: goal?.id || nextId(),
              name: name.trim(),
              target: parseFloat(target),
              saved: goal?.saved || 0,
              createdDate: goal?.createdDate || todayISO(),
              targetMonth: targetMonth || null,
              completed: goal ? goal.completed : false,
            })}
            className="press flex-1 py-3.5 rounded-2xl font-bold text-white bg-emerald-600 shadow-lg shadow-emerald-200 disabled:opacity-40"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

function MoveMoneySheet({ mode, goal, onClose, onConfirm }) {
  const [amount, setAmount] = useState("");
  const [confirming, setConfirming] = useState(false);
  const isAdd = mode === "add";
  const amt = parseFloat(amount) || 0;
  const valid = amt > 0 && (isAdd || amt <= goal.saved);

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 an-fade" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl an-sheet px-5 pt-3 pb-8">
        <div className="flex justify-center mb-3"><div className="w-10 h-1 rounded-full bg-slate-200" /></div>
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-extrabold text-slate-900 text-base">{isAdd ? "Agregar dinero" : "Retirar dinero"}</h2>
          <button onClick={onClose} className="press w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-600" />
          </button>
        </div>
        <p className="text-xs text-slate-400 mb-4">{goal.name} · Ahorrado {fmt(goal.saved)}</p>
        <div className="flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 px-4 py-5 mb-2">
          <span className="text-slate-400 font-bold text-xl mr-1">S/</span>
          <input autoFocus inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="0.00" className="bg-transparent outline-none text-3xl font-extrabold text-slate-900 text-center w-40" />
        </div>
        {!isAdd && amt > goal.saved && (
          <p className="text-rose-500 text-xs font-semibold text-center mb-2">No puedes retirar más de lo ahorrado</p>
        )}
        <button
          disabled={!valid}
          onClick={() => (isAdd ? onConfirm(amt) : setConfirming(true))}
          className={`press w-full mt-4 font-bold py-4 rounded-2xl shadow-lg disabled:opacity-40 ${isAdd ? "bg-emerald-600 text-white shadow-emerald-200" : "bg-rose-500 text-white shadow-rose-200"}`}
        >
          {isAdd ? "Agregar" : "Retirar"}
        </button>
      </div>

      {confirming && (
        <div className="absolute inset-0 z-50 flex items-center justify-center px-8">
          <div className="absolute inset-0 bg-slate-900/50 an-fade" onClick={() => setConfirming(false)} />
          <div className="relative bg-white rounded-3xl p-6 w-full an-pop">
            <h3 className="font-extrabold text-slate-900 text-base mb-1.5">¿Retirar {fmt(amt)}?</h3>
            <p className="text-sm text-slate-500 mb-5">Este monto se descontará de tu meta "{goal.name}".</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirming(false)} className="press flex-1 py-3 rounded-xl font-bold text-slate-500 bg-slate-100">Cancelar</button>
              <button onClick={() => onConfirm(amt)} className="press flex-1 py-3 rounded-xl font-bold text-white bg-rose-500">Retirar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CelebrationOverlay({ goalName, onClose }) {
  if (!goalName) return null;
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center px-8" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-900/60 an-fade" />
      <div className="relative bg-white rounded-3xl p-7 w-full text-center an-pop">
        <div className="text-5xl mb-3 an-pulse">🎉</div>
        <h3 className="font-extrabold text-slate-900 text-lg mb-1.5">¡Meta completada!</h3>
        <p className="text-sm text-slate-500">Alcanzaste tu meta "{goalName}". ¡Felicidades!</p>
      </div>
    </div>
  );
}

/* ------------------------------- SETTINGS/PROFILE -------------------------- */

function Row({ Icon, label, right, onClick, danger }) {
  return (
    <button onClick={onClick} className="press w-full flex items-center gap-3 bg-white rounded-2xl p-4 border border-slate-100">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${danger ? "bg-rose-50" : "bg-slate-50"}`}>
        <Icon size={16} className={danger ? "text-rose-500" : "text-slate-500"} />
      </div>
      <span className={`flex-1 text-left text-sm font-bold ${danger ? "text-rose-500" : "text-slate-900"}`}>{label}</span>
      {right}
    </button>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)} className={`press w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${on ? "bg-emerald-600" : "bg-slate-200"}`}>
      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${on ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );
}

function Settings({ user, budget, isPremium, onEditBudget, onLogout, onProfile, onPremium, onSavings }) {
  const [notif, setNotif] = useState(true);
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
      <div className="px-5 pt-3 pb-1"><h1 className="text-xl font-extrabold text-slate-900">Configuración</h1></div>

      <button onClick={onProfile} className="press mx-5 mt-3 flex items-center gap-3 bg-white rounded-2xl p-4 border border-slate-100 w-[calc(100%-2.5rem)]">
        <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">{user.name[0]}</div>
        <div className="text-left flex-1">
          <p className="font-bold text-slate-900 text-sm">{user.name}</p>
          <p className="text-xs text-slate-400">{user.email}</p>
        </div>
        <ChevronRight size={16} className="text-slate-300" />
      </button>

      <button onClick={onPremium} className="press mx-5 mt-3 flex items-center gap-3 bg-gradient-to-r from-amber-400 to-amber-500 rounded-2xl p-4 w-[calc(100%-2.5rem)]">
        <Crown size={20} className="text-white" />
        <div className="text-left flex-1">
          <p className="font-extrabold text-white text-sm">{isPremium ? "Premium activo" : "Hazte Premium"}</p>
          <p className="text-[11px] text-amber-50">{isPremium ? "Gracias por tu apoyo ✨" : "Desbloquea todas las funciones"}</p>
        </div>
        <ChevronRight size={16} className="text-white" />
      </button>

      <div className="px-5 mt-5 flex flex-col gap-2.5">
        <p className="text-xs font-bold text-slate-400 px-1">General</p>
        <Row Icon={Target} label={`Presupuesto mensual · ${fmt(budget)}`} onClick={onEditBudget} right={<ChevronRight size={16} className="text-slate-300" />} />
        <Row
          Icon={PiggyBank}
          label="Metas de ahorro"
          onClick={onSavings}
          right={isPremium ? <ChevronRight size={16} className="text-slate-300" /> : <span className="text-[10px] font-extrabold text-amber-500 bg-amber-50 px-2 py-1 rounded-full">PRO</span>}
        />
        <Row Icon={Globe} label="Idioma · Español" right={<ChevronRight size={16} className="text-slate-300" />} />
        <Row Icon={Bell} label="Notificaciones" right={<Toggle on={notif} onChange={setNotif} />} />
        <Row Icon={Info} label="Información de la app" right={<ChevronRight size={16} className="text-slate-300" />} />
        <p className="text-xs font-bold text-slate-400 px-1 mt-2">Cuenta</p>
        <Row Icon={LogOut} label="Cerrar sesión" onClick={onLogout} danger />
      </div>
    </div>
  );
}

function EditBudgetSheet({ current, onClose, onSave }) {
  const [amount, setAmount] = useState(String(current));
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <div className="absolute inset-0 bg-slate-900/40 an-fade" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl an-sheet px-6 pt-4 pb-8">
        <div className="flex justify-center mb-4"><div className="w-10 h-1 rounded-full bg-slate-200" /></div>
        <h2 className="font-extrabold text-slate-900 text-base mb-4 text-center">Editar presupuesto mensual</h2>
        <div className="flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 px-4 py-5 mb-5">
          <span className="text-slate-400 font-bold text-xl mr-1">S/</span>
          <input autoFocus inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))} className="bg-transparent outline-none text-3xl font-extrabold text-slate-900 text-center w-40" />
        </div>
        <button onClick={() => onSave(parseFloat(amount) || 0)} className="press w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200">Guardar cambios</button>
      </div>
    </div>
  );
}

function Profile({ user, onBack }) {
  return (
    <div className="h-full w-full bg-white flex flex-col an-slideright">
      <TopBar title="Perfil" onBack={onBack} />
      <div className="flex flex-col items-center pt-2 pb-6">
        <div className="w-24 h-24 rounded-full bg-emerald-600 flex items-center justify-center text-white text-3xl font-extrabold mb-3">{user.name[0]}</div>
        <p className="font-extrabold text-slate-900 text-lg">{user.name}</p>
        <p className="text-sm text-slate-400">{user.email}</p>
      </div>
      <div className="px-6 flex flex-col gap-3">
        <Row Icon={User} label="Editar nombre" right={<ChevronRight size={16} className="text-slate-300" />} />
        <Row Icon={CreditCard} label="Métodos de pago" right={<ChevronRight size={16} className="text-slate-300" />} />
        <Row Icon={ShieldCheck} label="Seguridad y privacidad" right={<ChevronRight size={16} className="text-slate-300" />} />
      </div>
    </div>
  );
}

function Premium({ onBack, isPremium, onUpgrade }) {
  const perks = [
    [FileDown, "Exportar PDF"], [Sheet, "Exportar Excel"], [Target, "Metas ilimitadas"],
    [Cloud, "Sincronización"], [RefreshCw, "Backup automático"], [LayoutGrid, "Widgets"],
    [BarChart3, "Estadísticas avanzadas"], [Ban, "Sin anuncios"], [PiggyBank, "Ahorro"],
  ];
  return (
    <div className="h-full w-full bg-gradient-to-b from-slate-900 to-emerald-900 flex flex-col an-slideright">
      <TopBar title="" onBack={onBack} right={<div className="w-10" />} />
      <div className="px-6 flex flex-col items-center text-center pt-2 pb-6">
        <div className="w-16 h-16 rounded-3xl bg-amber-400 flex items-center justify-center mb-4"><Crown size={28} className="text-white" /></div>
        <h1 className="text-white text-xl font-extrabold">Finzo Premium</h1>
        <p className="text-emerald-100 text-sm mt-1">Sin publicidad. Todo tu potencial financiero.</p>
      </div>
      <div className="px-6 flex flex-col gap-2.5 flex-1 overflow-y-auto no-scrollbar stagger">
        {perks.map(([Icon, label]) => (
          <div key={label} className="flex items-center gap-3 bg-white/10 rounded-2xl p-3.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"><Icon size={16} className="text-amber-300" /></div>
            <span className="text-sm font-semibold text-white">{label}</span>
            <Sparkles size={14} className="text-amber-300 ml-auto" />
          </div>
        ))}
      </div>
      <div className="px-6 pb-8 pt-4">
        <button
          onClick={isPremium ? undefined : onUpgrade}
          disabled={isPremium}
          className={`press w-full font-extrabold py-4 rounded-2xl shadow-lg ${isPremium ? "bg-emerald-500 text-white flex items-center justify-center gap-2" : "bg-amber-400 text-slate-900"}`}
        >
          {isPremium ? (<><CheckCircle2 size={18} /> Ya eres Premium</>) : "Actualizar a Premium"}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------ BOTTOM NAVIGATION --------------------------- */

function BottomNav({ tab, setTab }) {
  const items = [
    ["home", HomeIcon, "Inicio"],
    ["history", HistoryIcon, "Historial"],
    ["reports", PieChartIcon, "Reportes"],
    ["settings", SettingsIcon, "Ajustes"],
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 border-t border-slate-100 flex items-center justify-around pt-2 pb-1 z-20">
      {items.map(([id, Icon, label]) => (
        <button key={id} onClick={() => setTab(id)} className="press flex flex-col items-center gap-0.5 px-3 py-1">
          <Icon size={20} className={tab === id ? "text-emerald-600" : "text-slate-300"} strokeWidth={tab === id ? 2.4 : 2} />
          <span className={`text-[10px] font-bold ${tab === id ? "text-emerald-600" : "text-slate-300"}`}>{label}</span>
        </button>
      ))}
    </div>
  );
}

function FAB({ onClick }) {
  return (
    <button onClick={onClick} className="press absolute bottom-20 right-5 z-20 w-14 h-14 rounded-full bg-emerald-600 shadow-xl shadow-emerald-300 flex items-center justify-center">
      <Plus size={26} className="text-white" strokeWidth={2.6} />
    </button>
  );
}

/* --------------------------------- MAIN APP -------------------------------- */

export default function App() {
  const [stage, setStage] = useState("splash");
  const [user, setUser] = useState({ name: "Ana Torres", email: "ana@correo.com" });
  const [budgets, setBudgets] = useState({ "2026-06": 2000, "2026-07": 2500 });
  const [transactions, setTransactions] = useState(seedTransactions);
  const [month, setMonth] = useState({ y: 2026, m: 6 });
  const [tab, setTab] = useState("home");
  const [overlay, setOverlay] = useState(null);
  const [addType, setAddType] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState("");
  const [isPremium, setIsPremium] = useState(false);
  const [savingsGoals, setSavingsGoals] = useState(seedGoals);
  const [selectedGoalId, setSelectedGoalId] = useState(null);
  const [moveMode, setMoveMode] = useState("add");
  const [celebrateGoal, setCelebrateGoal] = useState(null);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(""), 2200); }

  const mk = monthKey(month.y, month.m);
  const budget = budgets[mk] || 0;
  const monthTx = transactions.filter((t) => t.date.startsWith(mk));
  const spent = monthTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const income = monthTx.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);

  function prevBalanceFor() {
    // Suma presupuesto + ingresos - gastos de TODOS los meses anteriores al actual,
    // en orden cronológico, para que el saldo se arrastre automáticamente mes a mes.
    const monthsWithData = new Set([
      ...Object.keys(budgets),
      ...transactions.map((t) => t.date.slice(0, 7)),
    ]);
    const sortedKeys = Array.from(monthsWithData).sort(); // "YYYY-MM" ordena bien como texto
    let carry = 0;
    for (const k of sortedKeys) {
      if (k >= mk) break;
      const kBudget = budgets[k] || 0;
      const kSpent = transactions.filter((t) => t.type === "expense" && t.date.startsWith(k)).reduce((s, t) => s + t.amount, 0);
      const kIncome = transactions.filter((t) => t.type === "income" && t.date.startsWith(k)).reduce((s, t) => s + t.amount, 0);
      carry += kBudget + kIncome - kSpent;
    }
    return carry;
  }

  function saveTransaction(t) {
    setTransactions((prev) => {
      const exists = prev.some((p) => p.id === t.id);
      return exists ? prev.map((p) => (p.id === t.id ? t : p)) : [t, ...prev];
    });
    setOverlay(null);
    showToast(overlay === "edit" ? "Movimiento actualizado" : "Movimiento guardado");
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((p) => p.id !== id));
    setOverlay(null);
    showToast("Movimiento eliminado");
  }

  function deleteTransactions(ids) {
    if (!ids || ids.length === 0) return;
    setTransactions((prev) => prev.filter((p) => !ids.includes(p.id)));
    showToast(`${ids.length} movimiento${ids.length > 1 ? "s" : ""} eliminado${ids.length > 1 ? "s" : ""}`);
  }

  function saveGoal(g) {
    setSavingsGoals((prev) => {
      const exists = prev.some((p) => p.id === g.id);
      return exists ? prev.map((p) => (p.id === g.id ? g : p)) : [g, ...prev];
    });
    setOverlay("savingsDetail");
    setSelectedGoalId(g.id);
    showToast("Meta guardada");
  }

  function deleteGoal(id) {
    setSavingsGoals((prev) => prev.filter((g) => g.id !== id));
    setOverlay("savings");
    setSelectedGoalId(null);
    showToast("Meta eliminada");
  }

  function addMoneyToGoal(amount, goalId = selectedGoalId) {
    const goal = savingsGoals.find((g) => g.id === goalId);
    if (!goal) return;
    const newSaved = goal.saved + amount;
    const justCompleted = !goal.completed && newSaved >= goal.target;
    setSavingsGoals((prev) => prev.map((g) => (g.id === goal.id ? { ...g, saved: newSaved, completed: newSaved >= g.target } : g)));
    setSelectedGoalId(goal.id);
    setOverlay("savingsDetail");
    if (justCompleted) {
      setCelebrateGoal(goal.name);
      setTimeout(() => setCelebrateGoal(null), 2600);
    } else {
      showToast("Dinero agregado a la meta");
    }
  }

  function withdrawMoneyFromGoal(amount) {
    const goal = savingsGoals.find((g) => g.id === selectedGoalId);
    if (!goal) return;
    const newSaved = Math.max(0, goal.saved - amount);
    setSavingsGoals((prev) => prev.map((g) => (g.id === goal.id ? { ...g, saved: newSaved, completed: newSaved >= g.target } : g)));
    setOverlay("savingsDetail");
    showToast("Dinero retirado de la meta");
  }

  const selectedTx = transactions.find((t) => t.id === selectedId);
  const selectedGoal = savingsGoals.find((g) => g.id === selectedGoalId);
  const autoSavings = budget + income - spent;
  const monthLabel = `${MONTH_NAMES[month.m]} ${month.y}`;
  const isDark = overlay === "premium" || (stage === "splash");

  return (
    <div className="w-full h-full flex items-center justify-center bg-slate-100 font-sans" style={{ fontFamily: "'Roboto','Inter',-apple-system,sans-serif" }}>
      <GlobalStyle />
      <div className="relative bg-black rounded-[3rem] p-2.5 shadow-2xl" style={{ width: 390, height: 800 }}>
        <div className="relative bg-white rounded-[2.3rem] w-full h-full overflow-hidden flex flex-col">
          <StatusBar dark={isDark} />

          {stage === "splash" && <Splash onDone={() => setStage("onboarding")} />}
          {stage === "onboarding" && <Onboarding onFinish={() => setStage("register")} />}
          {stage === "register" && (
            <Register onRegistered={(name) => { setUser((u) => ({ ...u, name: name || u.name })); setStage("login"); }} onGoLogin={() => setStage("login")} />
          )}
          {stage === "login" && (
            <Login onLoggedIn={() => setStage("setup")} onGoRegister={() => setStage("register")} />
          )}
          {stage === "setup" && (
            <SetupBudget onSaved={(amt) => {
              const now = new Date();
              const y = now.getFullYear(), m = now.getMonth();
              setBudgets((b) => ({ ...b, [monthKey(y, m)]: amt }));
              setMonth({ y, m });
              setStage("app");
            }} />
          )}

          {stage === "app" && (
            <div className="relative flex-1 flex flex-col overflow-hidden">
              {overlay === "profile" && <Profile user={user} onBack={() => setOverlay(null)} />}
              {overlay === "premium" && (
                <Premium
                  onBack={() => setOverlay(null)}
                  isPremium={isPremium}
                  onUpgrade={() => { setIsPremium(true); showToast("¡Ahora eres Premium!"); setOverlay(null); }}
                />
              )}
              {overlay === "detail" && (
                <Detail
                  transaction={selectedTx}
                  onBack={() => { setOverlay(null); setSelectedId(null); }}
                  onEdit={() => setOverlay("edit")}
                  onDelete={deleteTransaction}
                />
              )}
              {overlay === "savings" && (
                isPremium ? (
                  <SavingsList
                    goals={savingsGoals}
                    onBack={() => setOverlay(null)}
                    onAdd={() => { setSelectedGoalId(null); setOverlay("savingsForm"); }}
                    onOpen={(id) => { setSelectedGoalId(id); setOverlay("savingsDetail"); }}
                    autoSavings={autoSavings}
                    monthLabel={monthLabel}
                    onAllocate={() => {
                      if (savingsGoals.length === 0) { setSelectedGoalId(null); setOverlay("savingsForm"); }
                      else setOverlay("savingsPicker");
                    }}
                  />
                ) : (
                  <SavingsLocked onBack={() => setOverlay(null)} onSeePremium={() => setOverlay("premium")} />
                )
              )}
              {overlay === "savingsDetail" && (
                <SavingsDetail
                  goal={selectedGoal}
                  onBack={() => { setOverlay("savings"); setSelectedGoalId(null); }}
                  onEdit={() => setOverlay("savingsForm")}
                  onDelete={deleteGoal}
                  onAdd={() => { setMoveMode("add"); setOverlay("savingsMove"); }}
                  onWithdraw={() => { setMoveMode("withdraw"); setOverlay("savingsMove"); }}
                />
              )}

              {!overlay && (
                <>
                  {tab === "home" && (
                    <Home user={user} month={month} setMonth={setMonth} budget={budget} spent={spent} income={income}
                      prevBalance={prevBalanceFor()} transactions={transactions}
                      onOpenAdd={() => setOverlay("chooser")}
                      onOpenDetail={(id) => { setSelectedId(id); setOverlay("detail"); }}
                      onBulkDelete={deleteTransactions} />
                  )}
                  {tab === "history" && (
                    <History transactions={transactions} month={month} onOpenDetail={(id) => { setSelectedId(id); setOverlay("detail"); }} />
                  )}
                  {tab === "reports" && <Reports transactions={transactions} month={month} />}
                  {tab === "settings" && (
                    <Settings user={user} budget={budget} isPremium={isPremium} onEditBudget={() => setOverlay("editBudget")}
                      onLogout={() => { setStage("login"); setTab("home"); }}
                      onProfile={() => setOverlay("profile")} onPremium={() => setOverlay("premium")}
                      onSavings={() => setOverlay("savings")} />
                  )}
                  <BottomNav tab={tab} setTab={setTab} />
                  {tab === "home" && <FAB onClick={() => setOverlay("chooser")} />}
                </>
              )}

              {overlay === "chooser" && (
                <AddChooser onClose={() => setOverlay(null)} onPick={(t) => { setAddType(t); setOverlay("add"); }} />
              )}
              {overlay === "add" && (
                <AddSheet initialType={addType} currentMonth={month} onClose={() => setOverlay(null)} onSave={saveTransaction} />
              )}
              {overlay === "edit" && selectedTx && (
                <AddSheet transaction={selectedTx} onClose={() => setOverlay("detail")} onSave={saveTransaction} />
              )}
              {overlay === "editBudget" && (
                <EditBudgetSheet current={budget} onClose={() => setOverlay(null)} onSave={(amt) => { setBudgets((b) => ({ ...b, [mk]: amt })); setOverlay(null); showToast("Presupuesto actualizado"); }} />
              )}
              {overlay === "savingsForm" && (
                <GoalFormSheet
                  goal={selectedGoal}
                  onClose={() => setOverlay(selectedGoal ? "savingsDetail" : "savings")}
                  onSave={saveGoal}
                />
              )}
              {overlay === "savingsMove" && selectedGoal && (
                <MoveMoneySheet
                  mode={moveMode}
                  goal={selectedGoal}
                  onClose={() => setOverlay("savingsDetail")}
                  onConfirm={(amt) => (moveMode === "add" ? addMoneyToGoal(amt) : withdrawMoneyFromGoal(amt))}
                />
              )}
              {overlay === "savingsPicker" && (
                <GoalPickerSheet
                  goals={savingsGoals}
                  amount={autoSavings}
                  onClose={() => setOverlay("savings")}
                  onPick={(goalId) => addMoneyToGoal(autoSavings, goalId)}
                />
              )}

              <CelebrationOverlay goalName={celebrateGoal} onClose={() => setCelebrateGoal(null)} />
              <Toast text={toast} />
            </div>
          )}

          {stage !== "splash" && stage !== "app" && <HomeIndicator dark={false} />}
        </div>
      </div>
    </div>
  );
}
