import { useEffect, useState } from 'react'
import Starfield from './components/Starfield'
import Reveal from './components/Reveal'
import Counter from './components/Counter'
import ChatBot from './components/ChatBot'
import { planets, missions, stats } from './data'

export default function App() {
  const [active, setActive] = useState(2)
  const [scrolled, setScrolled] = useState(false)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const p = planets[active]

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <>
      <Starfield />
      <div className="nebula n1" /><div className="nebula n2" />

      <nav className={scrolled ? 'nav solid' : 'nav'}>
        <a href="#top" className="logo">◉ ORBITAL</a>
        <div className="links">
          <a href="#planets">Planets</a>
          <a href="#timeline">Missions</a>
          <a href="#stats">Numbers</a>
          <a href="#join" className="btn small">Join</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="planet-hero"><div className="ring" /></div>
        <p className="eyebrow">Explore the universe</p>
        <h1>Beyond the <span className="grad">blue horizon</span></h1>
        <p className="lead">A journey through planets, missions and the endless dark between the stars.</p>
        <div className="cta">
          <a href="#planets" className="btn">Start exploring</a>
          <a href="#timeline" className="btn ghost">See the missions</a>
        </div>
        <div className="scroll">scroll ↓</div>
      </header>

      <section id="planets" className="section">
        <Reveal><h2>Meet the <span className="grad">worlds</span></h2></Reveal>
        <Reveal delay={100}>
          <div className="planets">
            <div className="tabs">
              {planets.map((pl, i) => (
                <button key={pl.name} className={i === active ? 'tab on' : 'tab'} onClick={() => setActive(i)}>
                  <i style={{ background: pl.color }} />{pl.name}
                </button>
              ))}
            </div>
            <div className="card glass" key={p.name}>
              <div className="orb" style={{ '--c': p.color }} />
              <div className="info">
                <span className="tagline">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.fact}</p>
                <div className="meta">
                  <div><b>{p.day}</b><small>Rotation</small></div>
                  <div><b>{p.moons}</b><small>Moons</small></div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="timeline" className="section">
        <Reveal><h2>Milestones in <span className="grad">history</span></h2></Reveal>
        <div className="timeline">
          {missions.map((m, i) => (
            <Reveal key={m.year} delay={i * 60} className={i % 2 ? 'row right' : 'row'}>
              <div className="glass mission">
                <span className="year">{m.year}</span>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="stats" className="section">
        <Reveal><h2>The scale of <span className="grad">everything</span></h2></Reveal>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="glass stat">
                <strong><Counter to={s.n} suffix={s.s} /></strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="join" className="section">
        <Reveal>
          <div className="glass join">
            <h2>Get <span className="grad">launch updates</span></h2>
            <p>One email a month. Zero space junk.</p>
            {sent ? (
              <p className="ok">🚀 You're on the crew list!</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); email && setSent(true) }}>
                <input type="email" required placeholder="you@earth.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className="btn">Subscribe</button>
              </form>
            )}
          </div>
        </Reveal>
      </section>

      <footer>© 2026 ORBITAL · Built with React</footer>
      <ChatBot />
    </>
  )
}
