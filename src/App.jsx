import { useState } from "react";
import {
  Activity, Trophy, Wallet, UserRound, Home, Radio, ChevronLeft,
  Menu, Bell, ShieldCheck, CircleHelp, ArrowDownToLine, ArrowUpFromLine
} from "lucide-react";

const matches = [
  { league: "الدوري الإنجليزي", time: "20:30", home: "مانشستر سيتي", away: "أرسنال", h: "2.10", d: "3.25", a: "3.40", live: false },
  { league: "الدوري الإسباني", time: "21:00", home: "ريال مدريد", away: "برشلونة", h: "2.35", d: "3.50", a: "2.80", live: false },
  { league: "مباراة تجريبية مباشرة", time: "LIVE 62′", home: "فريق النسر", away: "فريق الصقر", h: "1.85", d: "3.10", a: "4.20", live: true }
];

function Header({ balance }) {
  return <header className="topbar">
    <div className="brand"><span className="brand-mark">R</span><span>ROB <b>BET</b></span></div>
    <div className="top-actions"><span className="balance">{balance.toLocaleString("ar-EG")} نقطة</span><button className="icon-btn" aria-label="الإشعارات"><Bell size={19}/></button></div>
  </header>;
}

function MatchCard({ match, onPick }) {
  return <article className="match-card">
    <div className="match-meta"><span>{match.league}</span><span className={match.live ? "live" : ""}>{match.time}</span></div>
    <div className="teams">
      <div className="team"><span className="team-ball">⚽</span><b>{match.home}</b></div>
      <div className="vs">VS</div>
      <div className="team"><span className="team-ball">⚽</span><b>{match.away}</b></div>
    </div>
    <div className="odds">
      {[["فوز "+match.home, match.h], ["تعادل", match.d], ["فوز "+match.away, match.a]].map(([label, odd]) =>
        <button key={label} className="odd" onClick={() => onPick(match, label, odd)}>
          <small>{label}</small><strong>{odd}</strong>
        </button>
      )}
    </div>
  </article>;
}

function App() {
  const [page, setPage] = useState("home");
  const [balance, setBalance] = useState(10000);
  const [slip, setSlip] = useState(null);
  const [stake, setStake] = useState("100");

  const choose = (match, selection, odd) => setSlip({ match: match.home + " × " + match.away, selection, odd });
  const placeDemo = () => {
    const amount = Number(stake);
    if (!slip || !Number.isFinite(amount) || amount <= 0 || amount > balance) return;
    setBalance(v => v - amount);
    setSlip(null);
    setPage("wallet");
    alert("تم تسجيل التوقع التجريبي وخصم النقاط الافتراضية.");
  };

  const title = page === "home" ? "الرئيسية" : page === "live" ? "مباشر" : page === "wallet" ? "المحفظة" : page === "profile" ? "حسابي" : "لوحة الإدارة";

  return <div className="app-shell">
    <Header balance={balance}/>
    <main className="content">
      <div className="page-heading"><div><p className="eyebrow">مرحبًا بك في</p><h1>ROB BET</h1><p className="muted">منصتك الرياضية التجريبية</p></div><div className="hero-icon">🏆</div></div>
      <div className="demo-notice"><ShieldCheck size={17}/><span>وضع تجريبي — نقاط افتراضية فقط، لا توجد أموال حقيقية أو سحوبات.</span></div>

      {page === "home" || page === "live" ? <>
        <section className="section-head"><div><h2>{page === "live" ? "المباريات المباشرة" : "أبرز المباريات"}</h2><p>اختر نتيجة لتجربة قسيمة التوقعات</p></div><button className="text-btn" onClick={() => setPage("live")}>عرض الكل <ChevronLeft size={16}/></button></section>
        <div className="filters"><button className="filter active">⚽ كرة القدم</button><button className="filter">🏀 كرة السلة</button><button className="filter">🎾 التنس</button></div>
        <div className="match-list">{matches.filter(m => page !== "live" || m.live).map(m => <MatchCard key={m.home} match={m} onPick={choose}/>)}</div>
      </> : null}

      {page === "wallet" && <section className="panel wallet-panel"><div className="wallet-symbol"><Wallet size={26}/></div><p className="muted">رصيدك التجريبي</p><h2>{balance.toLocaleString("ar-EG")} <small>نقطة</small></h2><div className="wallet-actions"><button disabled><ArrowDownToLine size={18}/> إيداع تجريبي</button><button disabled><ArrowUpFromLine size={18}/> سحب تجريبي</button></div><p className="hint">عمليات الإيداع والسحب غير مفعّلة في هذه النسخة.</p></section>}

      {page === "profile" && <section className="panel profile-panel"><div className="avatar">R</div><h2>زائر ROB BET</h2><p className="muted">الحسابات وتسجيل الدخول ستضاف في المرحلة القادمة.</p><div className="profile-row"><span>نوع الحساب</span><b>تجريبي</b></div><div className="profile-row"><span>الرصيد</span><b>{balance.toLocaleString("ar-EG")} نقطة</b></div><button className="admin-link" onClick={() => setPage("admin")}><ShieldCheck size={18}/> معاينة لوحة الإدارة</button></section>}

      {page === "admin" && <section className="panel"><div className="admin-title"><ShieldCheck/><div><h2>لوحة الإدارة</h2><p className="muted">واجهة أولية — الحماية والصلاحيات ستنفذ عبر الخادم لاحقًا.</p></div></div><div className="admin-grid"><div><b>المستخدمون</b><strong>—</strong></div><div><b>المباريات</b><strong>{matches.length}</strong></div><div><b>النقاط الافتراضية</b><strong>{balance.toLocaleString("ar-EG")}</strong></div><div><b>حالة المنصة</b><strong className="green">تجريبية</strong></div></div><p className="hint">هذه ليست لوحة إدارة آمنة بعد؛ لا تستخدمها لإدارة مستخدمين حقيقيين قبل ربط تسجيل دخول الأدمن والتحقق من الصلاحيات في قاعدة البيانات.</p></section>}

      {slip && <section className="slip panel"><div className="slip-head"><h3>قسيمة تجريبية</h3><button className="close" onClick={() => setSlip(null)}>×</button></div><p className="muted">{slip.match}</p><div className="selection">{slip.selection}<b>{slip.odd}</b></div><label htmlFor="stake">قيمة النقاط</label><input id="stake" type="number" min="1" max={balance} value={stake} onChange={e => setStake(e.target.value)}/><p className="hint">الرصيد المتاح: {balance.toLocaleString("ar-EG")} نقطة</p><button className="primary-btn" onClick={placeDemo}>تأكيد التوقع التجريبي</button></section>}
    </main>

    <nav className="bottom-nav">
      {[[Home,"الرئيسية","home"],[Radio,"مباشر","live"],[Trophy,"التوقعات","home"],[Wallet,"المحفظة","wallet"],[UserRound,"حسابي","profile"]].map(([Icon, label, key], i) =>
        <button key={label} className={page === key && (i !== 2) ? "nav-item selected" : "nav-item"} onClick={() => setPage(key)}><Icon size={20}/><span>{label}</span></button>
      )}
    </nav>
  </div>;
}

export default App;