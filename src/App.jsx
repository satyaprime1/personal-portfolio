import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, ArrowUpRight } from 'lucide-react'

function Planet() {
  const mesh = useRef()
  useFrame((_, delta) => { if (mesh.current) mesh.current.rotation.y += delta * 0.12 })
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
      <mesh ref={mesh}>
        <sphereGeometry args={[1.55, 64, 64]} />
        <meshStandardMaterial color="#243b82" roughness={0.72} metalness={0.25} />
      </mesh>
      <mesh rotation={[1.1, 0.25, 0.2]}>
        <torusGeometry args={[2.15, 0.035, 12, 180]} />
        <meshBasicMaterial color="#a78bfa" />
      </mesh>
    </Float>
  )
}

const projects = [
  {name:'VEYRiX',tag:'Multi-hazard intelligence',desc:'A disaster-risk platform combining weather signals, ML predictions and safer-route concepts.',tech:'React · Flask · ML',link:'https://github.com/satyaprime1/Disaster-management'},
  {name:'WasteWise AI',tag:'Smart waste operations',desc:'Fill-level forecasting and route optimization for smarter waste collection.',tech:'Python · FastAPI · ML',link:'https://github.com/satyaprime1/Waste-wise-AI'},
  {name:'Hindsight Web Agent',tag:'AI website builder',desc:'An agentic workflow for turning prompts into websites with memory and iterative refinement.',tech:'AI Agents · Web',link:'https://github.com/satyaprime1/hindsight-web-agent'},
  {name:'Campus Mind AI',tag:'Campus innovation',desc:'An AI-focused student project exploring useful campus workflows.',tech:'AI · Web',link:'https://github.com/satyaprime1/Campus-Mind-Ai'},
  {name:'Smart File Organizer',tag:'Developer utility',desc:'A Python utility that organizes files into categories with safe handling and logging.',tech:'Python · CLI',link:'https://github.com/satyaprime1/smart-file-organizer'},
  {name:'Weather Extension',tag:'Browser utility',desc:'A lightweight weather extension using Open-Meteo and a city-search interface.',tech:'JavaScript · Chrome',link:'https://github.com/satyaprime1/weather-report-chrome-extension'},
]

const skills = ['Python','Java','Machine Learning','React','JavaScript','Flask','FastAPI','SQL','Git','AI Agents','Three.js','Problem Solving']

function App() {
  return <main>
    <div className="scene"><Canvas camera={{position:[0,0,6.5],fov:45}}><ambientLight intensity={0.6}/><pointLight position={[3,4,4]} intensity={3} color="#8b9cff"/><pointLight position={[-4,-2,-3]} intensity={1.5} color="#a855f7"/><Stars radius={90} depth={55} count={2500} factor={3} saturation={0}/><Planet/><OrbitControls enableZoom={false} enablePan={false} autoRotate={false}/></Canvas></div>
    <nav className="nav"><a className="logo" href="#home">SH<span>.</span></a><div className="navlinks"><a href="#about">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div><a className="nav-cta" href="mailto:yadavallibhavanirao@gmail.com">Let's talk <ArrowUpRight size={15}/></a></nav>
    <section className="hero" id="home"><div className="hero-copy"><motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="eyebrow"><span className="dot"/> AVAILABLE TO LEARN & BUILD</motion.p><motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.15}}>I build things<br/>for the <span className="gradient">future.</span></motion.h1><p className="hero-sub">Satya Harsha Yadavalli · AI/ML student, developer and curious builder.</p><div className="hero-actions"><a className="primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="secondary" href="#about">Discover more <ArrowDown size={17}/></a></div></div><div className="planet-hint">INTERACTIVE ORBIT <span>↗</span></div><div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 / THE UNIVERSE</span></div></section>
    <section id="about" className="section about"><div className="section-label">01 — ABOUT</div><div><h2>Curiosity turns<br/><span className="muted">into creation.</span></h2><p className="about-text">I'm a B.Tech student exploring AI, machine learning and software engineering. I enjoy turning ambitious ideas into practical projects, experimenting with emerging tools and learning by building.</p><p className="about-text">My journey spans intelligent systems, web applications, automation and hackathon projects — always with a focus on solving real problems.</p></div></section>
    <section id="projects" className="section projects"><div className="section-label">02 — SELECTED WORK</div><div className="project-heading"><h2>Built in my<br/><span className="muted">orbit.</span></h2><p>Experiments, systems and ideas<br/>that became real projects.</p></div><div className="project-grid">{projects.map((p,i)=><motion.a href={p.link} target="_blank" rel="noreferrer" className="project-card" key={p.name} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><div className="project-number">0{i+1} / PROJECT</div><div className="project-card-title">{p.name}<ArrowUpRight size={19}/></div><div className="project-tag">{p.tag}</div><p>{p.desc}</p><div className="project-tech">{p.tech}</div></motion.a>)}</div></section>
    <section id="skills" className="section skills"><div className="section-label">03 — TOOLKIT</div><div><h2>Tools of<br/><span className="muted">the trade.</span></h2><p className="skill-intro">A growing collection of tools, technologies and ideas I work with.</p><div className="skill-list">{skills.map(s=><span key={s}>{s}</span>)}</div></div></section>
    <section id="contact" className="contact"><div className="section-label">04 — CONTACT</div><h2>Let's create<br/><span className="gradient">something.</span></h2><p>Open to opportunities, collaboration and interesting ideas.</p><a className="primary" href="mailto:yadavallibhavanirao@gmail.com">Say hello <Mail size={17}/></a><div className="socials"><a href="https://github.com/satyaprime1" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a><a href="mailto:yadavallibhavanirao@gmail.com"><Mail/> Email</a></div><footer>© 2026 SATYA HARsha · BUILT WITH CURIOSITY</footer></section>
  </main>
}
export default App