import { useMemo, useState } from 'react'
import { Activity, Atom, BookOpen, Bot, ChevronRight, CircleHelp, FlaskConical, Gauge, GraduationCap, Lightbulb, Menu, Play, RotateCcw, Sparkles, Zap } from 'lucide-react'

const experiments = [
  { name: "Ohm's Law", type: 'Physics', level: 'Beginner', duration: '8 min', icon: Zap, description: 'Discover how voltage, current and resistance are connected.' },
  { name: 'Pendulum Motion', type: 'Physics', level: 'Beginner', duration: '12 min', icon: Activity, description: 'Explore how length affects the period of a pendulum.' },
  { name: 'Atomic Structure', type: 'Chemistry', level: 'Intermediate', duration: '10 min', icon: Atom, description: 'Explore protons, neutrons and electrons in a 3D atom.' },
]

export default function App() {
  const [voltage, setVoltage] = useState(9)
  const [resistance, setResistance] = useState(3)
  const [activeTab, setActiveTab] = useState('Overview')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [completedExperiments, setCompletedExperiments] = useState<string[]>([])
  const current = useMemo(() => voltage / resistance, [voltage, resistance])
  const tabs = ['Overview', 'Virtual Labs', 'My Progress']
  const ask = async () => {
    if (!question.trim() || loading) return
    setLoading(true)
    setAnswer('')
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, voltage, resistance }),
      })
      if (!response.ok) throw new Error('AI service unavailable')
      const data = await response.json()
      setAnswer(data.answer || 'I could not generate an answer. Please try again.')
    } catch {
      setAnswer(question.toLowerCase().includes('resistance') || question.toLowerCase().includes('current')
        ? 'Demo explanation: Ohm’s Law says I = V / R. When voltage stays constant, increasing resistance decreases current. Try moving the resistance slider to see it happen.'
        : `Demo explanation: Current is voltage divided by resistance. With your current settings, I = ${voltage} V / ${resistance} Ω = ${current.toFixed(2)} A. Add a Gemini API key in Vercel to enable the live AI instructor.`)
    } finally {
      setLoading(false)
    }
  }

  return <div className="app-shell">
    <aside className={mobileOpen ? "sidebar open" : "sidebar"}>
      <a className="brand" href="#"><span className="brand-mark"><FlaskConical size={21}/></span><span>labverse<span className="brand-ai">.ai</span></span></a>
      <div className="workspace-label">LEARNING SPACE</div>
      <nav>{tabs.map((tab, i) => <button key={tab} className={activeTab === tab ? 'nav-item active' : 'nav-item'} onClick={() => { setActiveTab(tab); setMobileOpen(false) }}>{i === 0 ? <BookOpen/> : i === 1 ? <FlaskConical/> : <Activity/>}{tab}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><strong>Need a hand?</strong><p>Your AI lab instructor is always ready to help.</p><button onClick={() => document.getElementById('instructor')?.scrollIntoView({behavior:'smooth'})}>Ask instructor <ChevronRight size={14}/></button></div><div className="profile"><div className="avatar">RD</div><div><strong>Student workspace</strong><span>Free learner account</span></div></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><button className="mobile-menu" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}><Menu/></button><div className="breadcrumb">Learning space <ChevronRight size={14}/> <b>{activeTab}</b></div><div className="top-actions"><span className="streak"><span>✦</span> Learning mode</span><div className="avatar small">RD</div></div></header>
      <div className="page">
        {activeTab === 'Overview' && <>
        <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR VIRTUAL SCIENCE CAMPUS</div><h1>Learn by doing<span className="period">.</span></h1><p className="subheading">Curiosity is your superpower. Pick an experiment and start exploring.</p></div><div className="welcome-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="atom-core"><Atom size={43}/></div><span className="orbit-dot dot-one"></span><span className="orbit-dot dot-two"></span></div></section>
        <section className="stats-grid"><div className="stat-card"><span className="stat-icon purple"><FlaskConical/></span><div><strong>03</strong><span>Available experiments</span></div></div><div className="stat-card"><span className="stat-icon cyan"><GraduationCap/></span><div><strong>STEM</strong><span>Learning pathway</span></div></div><div className="stat-card"><span className="stat-icon amber"><Zap/></span><div><strong>∞</strong><span>Ways to experiment</span></div></div></section>
        <section className="section-heading"><div><div className="eyebrow">HANDS-ON LEARNING</div><h2>Explore the virtual lab</h2><p>Real concepts. Interactive experiments. Zero lab equipment needed.</p></div><span className="live-pill"><span></span> SIMULATOR LIVE</span></section>
        <section className="lab-layout">
          <div className="experiment-card"><div className="experiment-top"><div><span className="tag">FEATURED EXPERIMENT</span><h3>Ohm's Law Simulator</h3><p>See electricity in action. Adjust the circuit and watch the current respond instantly.</p></div><div className="experiment-symbol"><Zap size={27}/></div></div>
            <div className="circuit-stage"><div className="circuit-label"><span className="pulse"></span> LIVE CIRCUIT MODEL</div><svg viewBox="0 0 560 190" role="img" aria-label="Interactive circuit diagram with battery, resistor and ammeter"><path d="M95 54 H210 M300 54 H465 V142 H95 V54" fill="none" stroke="#53627d" strokeWidth="3" strokeLinecap="round"/><path d="M95 54 H210 M300 54 H465 V142 H95 V54" fill="none" stroke="#7c5cff" strokeWidth="2" strokeDasharray="7 10" className="flow-line"/><rect x="210" y="35" width="90" height="38" rx="8" fill="#202b43" stroke="#9a83ff" strokeWidth="2"/><text x="255" y="59" textAnchor="middle" fill="#e8e2ff" fontSize="13">R = {resistance} Ω</text><circle cx="465" cy="98" r="22" fill="#202b43" stroke="#36d6cb" strokeWidth="2"/><text x="465" y="103" textAnchor="middle" fill="#a4fff4" fontSize="15">A</text><path d="M95 77 V119 M83 85 H107 M87 96 H103" stroke="#ffbd69" strokeWidth="3" strokeLinecap="round"/><text x="62" y="145" fill="#aab6cc" fontSize="12">Battery</text><text x="255" y="19" textAnchor="middle" fill="#aab6cc" fontSize="11">RESISTOR</text><text x="465" y="139" textAnchor="middle" fill="#aab6cc" fontSize="11">AMMETER</text><text x="280" y="173" textAnchor="middle" fill="#aab6cc" fontSize="11">CLOSED CIRCUIT · IDEAL COMPONENTS</text></svg></div>
            <div className="controls-grid"><div className="control"><div className="control-head"><label htmlFor="voltage">Voltage</label><output>{voltage} V</output></div><input id="voltage" type="range" min="1" max="24" value={voltage} onChange={e=>setVoltage(Number(e.target.value))}/><div className="range-labels"><span>1 V</span><span>24 V</span></div></div><div className="control"><div className="control-head"><label htmlFor="resistance">Resistance</label><output>{resistance} Ω</output></div><input id="resistance" type="range" min="1" max="12" value={resistance} onChange={e=>setResistance(Number(e.target.value))}/><div className="range-labels"><span>1 Ω</span><span>12 Ω</span></div></div></div>
            <div className="result-row"><div><span className="result-label">CALCULATED CURRENT</span><strong>{current.toFixed(2)} <small>A</small></strong></div><div className="formula"><span>OHM'S LAW</span><b>I = V / R</b><small>{voltage} ÷ {resistance} = {current.toFixed(2)} A</small></div><button className="reset-btn" onClick={()=>{setVoltage(9);setResistance(3)}} aria-label="Reset experiment"><RotateCcw size={17}/></button><button className="complete-btn" onClick={()=>setCompletedExperiments(items => items.includes("Ohm's Law") ? items : [...items, "Ohm's Law"])}>{completedExperiments.includes("Ohm's Law") ? "Completed ✓" : "Mark complete"}</button></div>
          </div>
          <aside className="instructor-card" id="instructor"><div className="instructor-head"><div className="bot-avatar"><Bot size={22}/><span></span></div><div><strong>Your AI instructor</strong><span><i></i> READY TO HELP</span></div></div><div className="chat-body"><div className="ai-message"><span className="mini-spark"><Sparkles size={13}/></span><p>Hey, scientist! 👋 Welcome to your lab. I'm here to make tricky concepts feel simple.</p></div><div className="tip-box"><Lightbulb size={17}/><div><b>Try this experiment</b><p>Keep voltage constant and increase resistance. What happens to the current?</p></div></div>{answer && <div className="ai-message answer"><p>{answer}</p></div>}{loading && <div className="ai-message answer"><p>Thinking through your experiment…</p></div>}</div><div className="ask-box"><input value={question} onChange={e=>{setQuestion(e.target.value);setAnswer('')}} onKeyDown={e=>e.key==='Enter'&&ask()} placeholder="Ask about this experiment…"/><button onClick={ask} aria-label="Send question"><Play size={15} fill="currentColor"/></button></div><span className="demo-note">DEMO MODE · AI responses are currently rule-based</span></aside>
        </section>
        <section className="section-heading experiments-heading"><div><div className="eyebrow">KEEP DISCOVERING</div><h2>More experiments</h2><p>Your next discovery is one click away.</p></div><button className="text-button" onClick={()=>setActiveTab('Virtual Labs')}>View all labs <ChevronRight size={16}/></button></section>
        <section className="experiment-list">{experiments.slice(1).map((experiment,index)=><article className="mini-experiment" key={experiment.name}><div className={index===0?'mini-icon cyan':'mini-icon purple'}><experiment.icon size={21}/></div><div className="mini-info"><span>{experiment.type} · {experiment.level}</span><h3>{experiment.name}</h3><p>{experiment.description}</p></div><span className="duration">{experiment.duration}</span><span className="coming-soon">Coming soon</span></article>)}</section>
        </>}
        {activeTab === 'Virtual Labs' && <section className="tab-panel">
          <div className="eyebrow">EXPERIMENT LIBRARY</div><h1>Virtual Labs</h1><p className="subheading">Choose an available simulation and learn by experimenting.</p>
          <div className="lab-catalog">
            <article className="catalog-card"><div className="mini-icon cyan"><Zap size={21}/></div><div className="mini-info"><span>PHYSICS · BEGINNER · 8 MIN</span><h3>Ohm's Law Simulator</h3><p>Adjust voltage and resistance to see current change in real time.</p></div><button className="catalog-action" onClick={() => { setActiveTab('Overview'); window.scrollTo({top:0,behavior:'smooth'}) }}>Open simulator</button></article>
            <article className="catalog-card"><div className="mini-icon cyan"><Activity size={21}/></div><div className="mini-info"><span>PHYSICS · BEGINNER · 12 MIN</span><h3>Pendulum Motion</h3><p>Explore how pendulum length affects its period.</p></div><span className="coming-soon">Coming soon</span></article>
            <article className="catalog-card"><div className="mini-icon purple"><Atom size={21}/></div><div className="mini-info"><span>CHEMISTRY · INTERMEDIATE · 10 MIN</span><h3>Atomic Structure</h3><p>Explore protons, neutrons and electrons in an atom.</p></div><span className="coming-soon">Coming soon</span></article>
          </div>
        </section>}
        {activeTab === 'My Progress' && <section className="tab-panel">
          <div className="eyebrow">YOUR LEARNING JOURNEY</div><h1>My Progress</h1><p className="subheading">Your activity is stored in this session only.</p>
          <div className="progress-grid"><div className="stat-card"><span className="stat-icon purple"><FlaskConical/></span><div><strong>{completedExperiments.length}</strong><span>Experiments completed</span></div></div><div className="stat-card"><span className="stat-icon cyan"><GraduationCap/></span><div><strong>{completedExperiments.length ? 'In progress' : 'Just started'}</strong><span>Learning status</span></div></div></div>
          <div className="progress-card"><h2>Experiment checklist</h2><p>Complete an experiment from its simulator to track it here.</p><div className="progress-item"><span>Ohm's Law Simulator</span><strong>{completedExperiments.includes("Ohm's Law") ? 'Completed' : 'Not completed'}</strong></div></div>
        </section>}
        <footer>Built for curious minds, everywhere. <span>LABVERSE AI · LEARN WITHOUT LIMITS</span></footer>
      </div>
    </main>
  </div>
}