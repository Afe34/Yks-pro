"use client";

import { useMemo, useState } from "react";
import {
  Activity, BookOpen, CalendarDays, Check, ChevronRight, CircleHelp,
  Clock3, Flame, LayoutDashboard, ListTodo, LogOut, Menu, Moon,
  Plus, Settings, Sparkles, Target, TrendingUp, Trophy, X
} from "lucide-react";

type Task = { id: number; title: string; subject: string; time: string; done: boolean };

const initialTasks: Task[] = [
  { id: 1, title: "Fonksiyonlar konu tekrarı", subject: "AYT Matematik", time: "09:00 · 60 dk", done: true },
  { id: 2, title: "Paragraf – 30 soru", subject: "TYT Türkçe", time: "11:00 · 35 dk", done: false },
  { id: 3, title: "Elektrik ve manyetizma", subject: "AYT Fizik", time: "14:00 · 75 dk", done: false },
  { id: 4, title: "Problemler – 25 soru", subject: "TYT Matematik", time: "17:00 · 45 dk", done: false }
];

const navItems = [
  { label: "Genel Bakış", icon: LayoutDashboard },
  { label: "Çalışma Planı", icon: CalendarDays },
  { label: "Ders & Konular", icon: BookOpen },
  { label: "Denemeler", icon: Activity },
  { label: "Hata Defteri", icon: CircleHelp },
  { label: "İstatistikler", icon: TrendingUp }
];

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [active, setActive] = useState("Genel Bakış");
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const completed = tasks.filter(t => t.done).length;
  const progress = Math.round((completed / tasks.length) * 100);
  const dateLabel = useMemo(() => new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long" }).format(new Date()), []);

  function addTask() {
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), title: newTask.trim(), subject: "Genel", time: "Planlanmadı", done: false }]);
    setNewTask("");
    setShowAdd(false);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Target size={21} /></div><div><strong>YKS<span>PRO</span></strong><small>ÖĞRENCİ ÇALIŞMA ALANI</small></div><button className="mobile-close" onClick={() => setMobileMenu(false)} aria-label="Menüyü kapat"><X /></button></div>
        <div className="workspace-label">ÇALIŞMA ALANI</div>
        <nav>{navItems.map(item => <button key={item.label} onClick={() => { setActive(item.label); setMobileMenu(false); }} className={`nav-link ${active === item.label ? "active" : ""}`}><item.icon size={18} /><span>{item.label}</span>{item.label === "Genel Bakış" && <i />}</button>)}</nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17} /></div><strong>Hedefine odaklan.</strong><p>Küçük adımlar, büyük sonuçlar.</p><div className="mini-progress"><span /></div></div>
          <button className="nav-link"><Settings size={18} /><span>Ayarlar</span></button>
          <div className="profile"><div className="avatar">A</div><div className="profile-copy"><strong>Öğrencim</strong><small>Kişisel hesap</small></div><button aria-label="Çıkış yap"><LogOut size={17} /></button></div>
        </div>
      </aside>

      {mobileMenu && <button className="scrim" onClick={() => setMobileMenu(false)} aria-label="Menüyü kapat" />}
      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left"><button className="menu-button" onClick={() => setMobileMenu(true)} aria-label="Menüyü aç"><Menu /></button><div className="breadcrumb">Çalışma Alanı <ChevronRight size={14} /> <strong>{active}</strong></div></div>
          <div className="top-actions"><span className="date-pill"><CalendarDays size={15} /> {dateLabel}</span><button className="icon-button" aria-label="Tema"><Moon size={18} /></button><div className="avatar small">A</div></div>
        </header>

        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">KİŞİSEL YKS PANELİN</div><h1>Merhaba, bugün hedeflerine yaklaşma günü. <span>✦</span></h1><p>İstikrarlı ilerle. Her tamamlanan görev seni hedefine biraz daha yaklaştırır.</p></div><button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17} /> Görev ekle</button></div>

          <div className="stat-grid">
            <article className="stat-card"><div className="stat-top"><span>Günlük çalışma</span><div className="stat-icon violet"><Clock3 size={18} /></div></div><div className="stat-value">2 sa 35 dk</div><div className="stat-foot"><span className="positive"><TrendingUp size={14} /> +18%</span> <span>önceki güne göre</span></div><div className="sparkline"><span style={{height:"30%"}}/><span style={{height:"48%"}}/><span style={{height:"38%"}}/><span style={{height:"66%"}}/><span style={{height:"52%"}}/><span style={{height:"82%"}}/><span style={{height:"100%"}}/></div></article>
            <article className="stat-card"><div className="stat-top"><span>Tamamlanan görev</span><div className="stat-icon green"><Check size={18} /></div></div><div className="stat-value">{completed}<small> / {tasks.length}</small></div><div className="stat-foot"><span className="positive">{progress}%</span><span> günlük ilerleme</span></div><div className="progress-track"><span style={{width:`${progress}%`}} /></div></article>
            <article className="stat-card"><div className="stat-top"><span>Çalışma serisi</span><div className="stat-icon orange"><Flame size={18} /></div></div><div className="stat-value">6 <small>gün</small></div><div className="stat-foot"><span className="positive">Harika gidiyorsun!</span></div><div className="streak-dots">{Array.from({length:7},(_,i)=><i key={i} className={i<6?"filled":""}/>)}</div></article>
            <article className="stat-card"><div className="stat-top"><span>Hedef sınava</span><div className="stat-icon blue"><Target size={18} /></div></div><div className="stat-value">174 <small>gün</small></div><div className="stat-foot"><span>YKS 2027 hazırlık takvimi</span></div><div className="countdown-line"><span /></div></article>
          </div>

          <div className="dashboard-grid">
            <section className="panel tasks-panel"><div className="panel-heading"><div><h2>Bugünün planı</h2><p>Bugün için belirlediğin çalışma hedefleri</p></div><button className="text-button" onClick={() => setActive("Çalışma Planı")}>Tümünü gör <ChevronRight size={15}/></button></div>
              <div className="task-summary"><div className="task-summary-copy"><strong>{completed} / {tasks.length}</strong><span> görev tamamlandı</span></div><span className="summary-percent">%{progress}</span></div>
              <div className="progress-track large"><span style={{width:`${progress}%`}} /></div>
              <div className="task-list">{tasks.map(task=><div className={`task-row ${task.done?"task-done":""}`} key={task.id}><button className={`check-button ${task.done?"checked":""}`} onClick={()=>setTasks(prev=>prev.map(t=>t.id===task.id?{...t,done:!t.done}:t))} aria-label="Görevi tamamlandı olarak işaretle">{task.done&&<Check size={14}/>}</button><div className="task-info"><strong>{task.title}</strong><small>{task.subject}</small></div><span className="task-time"><Clock3 size={13}/>{task.time}</span><button className="more-button" aria-label="Görev seçenekleri">···</button></div>)}</div>
              <button className="add-task-row" onClick={()=>setShowAdd(true)}><Plus size={16}/> Yeni görev ekle</button>
            </section>

            <section className="panel focus-panel"><div className="panel-heading"><div><h2>Odaklanma alanın</h2><p>Bugünkü çalışma ritmin</p></div><div className="live-dot" /></div><div className="focus-ring"><div className="ring-inner"><span>25:00</span><small>ODAK SÜRESİ</small></div></div><div className="focus-caption"><strong>Bir oturum başlat</strong><span>25 dakika odaklan, 5 dakika mola ver.</span></div><button className="focus-button" onClick={()=>alert("Pomodoro zamanlayıcısı sonraki geliştirme adımında etkinleştirilecek.")}>Odaklanmaya başla <ChevronRight size={16}/></button><div className="focus-meta"><span><Clock3 size={14}/> 0 oturum bugün</span><span><Trophy size={14}/> 4 oturumluk hedef</span></div></section>
          </div>

          <div className="bottom-grid">
            <section className="panel subject-panel"><div className="panel-heading"><div><h2>Ders ilerlemen</h2><p>Konu tamamlama durumun</p></div><button className="more-button">···</button></div><div className="subject-list"><Subject name="TYT Matematik" detail="18 / 40 konu" percent={45} color="purple"/><Subject name="AYT Matematik" detail="12 / 32 konu" percent={38} color="blue"/><Subject name="TYT Türkçe" detail="24 / 30 konu" percent={80} color="green"/><Subject name="AYT Fizik" detail="8 / 24 konu" percent={33} color="orange"/></div></section>
            <section className="panel coach-panel"><div className="coach-head"><div className="coach-symbol"><Sparkles size={19}/></div><div><span>YKS PRO ASİSTAN</span><h2>Günün önerisi</h2></div></div><p>Bugün AYT Matematik tekrarına öncelik vermen iyi olabilir. Kısa ve düzenli tekrarlar, öğrendiklerini kalıcı hâle getirmene yardımcı olur.</p><div className="coach-tip"><Target size={16}/><span><strong>Mini hedef:</strong> 20 soru çöz ve yanlışlarını hata defterine ekle.</span></div><button className="coach-button" onClick={()=>alert("AI koçu bağlantısı Supabase ve güvenli sunucu API'si kurulduktan sonra eklenecek.")}>Asistanı keşfet <ChevronRight size={15}/></button></section>
          </div>
          <footer>YKS PRO <span>·</span> Kendi temponda, hedefin doğrultusunda.</footer>
        </div>
      </section>

      {showAdd && <div className="modal-backdrop" onClick={()=>setShowAdd(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span>PLANINA EKLE</span><h2>Yeni görev oluştur</h2></div><button className="icon-button" onClick={()=>setShowAdd(false)}><X size={18}/></button></div><label htmlFor="task-title">Görev adı</label><input id="task-title" autoFocus value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder="Örn. AYT Matematik 30 soru"/><div className="modal-actions"><button className="secondary-button" onClick={()=>setShowAdd(false)}>Vazgeç</button><button className="primary-button" onClick={addTask}>Görevi ekle</button></div></div></div>}
    </main>
  );
}

function Subject({name,detail,percent,color}:{name:string;detail:string;percent:number;color:string}) {
  return <div className="subject-row"><div className={`subject-dot ${color}`}/><div className="subject-copy"><strong>{name}</strong><small>{detail}</small></div><div className="subject-progress"><div className="progress-track"><span className={color} style={{width:`${percent}%`}}/></div><small>%{percent}</small></div></div>;
}