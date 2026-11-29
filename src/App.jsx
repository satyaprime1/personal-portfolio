import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Github, Mail, ArrowDown, ArrowUpRight, ShieldAlert, Recycle, Bot, BrainCircuit, FolderSync, CloudSun } from 'lucide-react'

function Atmosphere() {
  return <mesh scale={1.13}>
    <sphereGeometry args={[1.58, 48, 48]} />
    <shaderMaterial transparent depthWrite={false} blending={2} vertexShader={`varying vec3 vNormal; void main(){vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`} fragmentShader={`varying vec3 vNormal; void main(){float glow=pow(1.0-abs(dot(normalize(vNormal),vec3(0.0,0.0,1.0))),2.2);gl_FragColor=vec4(0.35,0.48,1.0,glow*0.42);}`} />
  </mesh>
}

function Planet() {
  const mesh = useRef()
  const ring = useRef()
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.12
    if (ring.current) ring.current.rotation.z += delta * 0.035
  })
  return <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.5}>
    <group>
      <mesh ref={mesh}>
        <sphereGeometry args={[1.55, 96, 96]} />
        <meshStandardMaterial color="#293b83" roughness={0.8} metalness={0.18} />
      </mesh>
      <Atmosphere/>
      <mesh ref={ring} rotation={[1.12,0.28,0.12]}>
        <torusGeometry args={[2.04,0.022,8,220]} />
        <meshBasicMaterial color="#9c8aff" transparent opacity={0.8}/>
      </mesh>
      <mesh rotation={[1.12,0.28,0.12]}>
        <torusGeometry args={[2.22,0.008,8,220]} />
        <meshBasicMaterial color="#6b8fff" transparent opacity={0.45}/>
      </mesh>
    </group>
  </Float>
}



function ScrollProgress() {
 const [progress,setProgress]=useState(0)
 useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max*100:0)};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)},[])
 return <div className="scroll-progress"><span style={{width:progress+'%'}}/></div>
}

function CursorGlow() {
  const [pos,setPos]=useState({x:0,y:0})
  useEffect(()=>{const move=e=>setPos({x:e.clientX,y:e.clientY});window.addEventListener('pointermove',move);return()=>window.removeEventListener('pointermove',move)},[])
  return <div className="cursor-glow" style={{left:pos.x,top:pos.y}}/>
}

const projects = [
  {name:'VEYRiX',icon:ShieldAlert,tag:'Multi-hazard intelligence',desc:'A disaster-risk platform combining weather signals, ML predictions and safer-route concepts.',tech:'React · Flask · ML',link:'https://github.com/satyaprime1/Disaster-management'},
  {name:'WasteWise AI',icon:Recycle,tag:'Smart waste operations',desc:'Fill-level forecasting and route optimization for smarter waste collection.',tech:'Python · FastAPI · ML',link:'https://github.com/satyaprime1/Waste-wise-AI'},
  {name:'Hindsight Web Agent',icon:Bot,tag:'AI website builder',desc:'An agentic workflow for turning prompts into websites with memory and iterative refinement.',tech:'AI Agents · Web',link:'https://github.com/satyaprime1/hindsight-web-agent'},
  {name:'Campus Mind AI',icon:BrainCircuit,tag:'Campus innovation',desc:'An AI-focused student project exploring useful campus workflows.',tech:'AI · Web',link:'https://github.com/satyaprime1/Campus-Mind-Ai'},
  {name:'Smart File Organizer',icon:FolderSync,tag:'Developer utility',desc:'A Python utility that organizes files into categories with safe handling and logging.',tech:'Python · CLI',link:'https://github.com/satyaprime1/smart-file-organizer'},
  {name:'Weather Extension',icon:CloudSun,tag:'Browser utility',desc:'A lightweight weather extension using Open-Meteo and a city-search interface.',tech:'JavaScript · Chrome',link:'https://github.com/satyaprime1/weather-report-chrome-extension'},
]
const skills = ['Python','Java','Machine Learning','React','JavaScript','Flask','FastAPI','SQL','Git','AI Agents','Three.js','Problem Solving']

function App() {
  const [loading, setLoading] = useState(true)
  const [activePage, setActivePage] = useState('home')
  useEffect(() => {
    document.querySelectorAll('main > section').forEach(section => {
      section.style.display = section.id === activePage ? '' : 'none'
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activePage])
  useEffect(() => { const timer = setTimeout(() => setLoading(false), 1600); return () => clearTimeout(timer) }, [])
  return <main>
    <ScrollProgress/>
    <CursorGlow/>
    {loading && <motion.div className="loader"><div className="loader-core">SH<span>.</span></div><p>ENTERING THE UNIVERSE</p><div className="loader-line"><span/></div></motion.div>}
    <div className="scene"><Canvas dpr={[1,1.5]} camera={{position:[0,0,6.5],fov:45}}><ambientLight intensity={0.45}/><pointLight position={[3,4,4]} intensity={3.5} color="#9baeff"/><pointLight position={[-4,-2,-3]} intensity={2} color="#a855f7"/><Stars radius={100} depth={60} count={3200} factor={3} saturation={0}/><Planet/><OrbitControls enableZoom={false} enablePan={false} autoRotate={false}/></Canvas></div>
    <nav className="nav"><a className="logo" href="#" onClick={e=>{e.preventDefault();setActivePage("home")}}>SH<span>.</span></a><div className="navlinks"><a className={activePage==="education"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("education")}}>Education</a><a className={activePage==="experience"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("experience")}}>Experience</a><a className={activePage==="about"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("about")}}>About</a><a className={activePage==="projects"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("projects")}}>Projects</a><a className={activePage==="skills"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("skills")}}>Skills</a><a className={activePage==="achievements"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("achievements")}}>Achievements</a><a className={activePage==="certifications"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("certifications")}}>Certifications</a><a className={activePage==="resume"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("resume")}}>Resume</a><a className={activePage==="contact"?"active":""} href="#" onClick={e=>{e.preventDefault();setActivePage("contact")}}>Contact</a></div><a className="nav-cta" href="mailto:yadavallibhavanirao@gmail.com">Let's talk <ArrowUpRight size={15}/></a></nav>
    <section className="hero" id="home"><div className="hero-copy"><motion.p initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="eyebrow"><span className="dot"/> AVAILABLE TO LEARN & BUILD</motion.p><motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.15}}>I build things<br/>for the <span className="gradient">future.</span></motion.h1><p className="hero-sub">Satya Harsha Yadavalli · CSE student, developer and curious builder.</p><div className="hero-actions"><a className="primary" href="#" onClick={e=>{e.preventDefault();setActivePage("projects")}}>Explore my work <ArrowUpRight size={17}/></a><a className="secondary" href="#" onClick={e=>{e.preventDefault();setActivePage("about")}}>Discover more <ArrowDown size={17}/></a></div></div><div className="planet-hint">INTERACTIVE ORBIT <span>↗</span></div><div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 / THE UNIVERSE</span></div></section>
    <section id="education" className="section education"><div className="section-label">01 — EDUCATION</div><div><h2>Learning<br/><span className="muted">in motion.</span></h2><div className="milestone-list"><article className="milestone"><span className="milestone-year">2025 — NOW</span><div><h3>B.Tech — Computer Science and Engineering</h3><p>Computer Science and Engineering student at IARE, Hyderabad.</p></div></article></div></div></section>
    <section id="experience" className="section achievements"><div className="section-label">02 — EXPERIENCE</div><div><h2>Growing through<br/><span className="muted">experience.</span></h2><p className="skill-intro">Internships and hands-on learning.</p><div className="milestone-list"><article className="milestone"><span className="milestone-year">MAY 2026</span><div><h3>Frontend Web Development Intern — Spurti Technologies</h3><p>Frontend development internship experience, building and refining web interfaces.</p></div></article><article className="milestone"><span className="milestone-year">AUG 2026</span><div><h3>Full Stack Development Intern — Thiranex</h3><p>Full-stack development internship experience, learning and working across application layers.</p></div></article></div></div></section>
    <section id="about" className="section about"><div className="section-label">02 — ABOUT</div><div><h2>Curiosity turns<br/><span className="muted">into creation.</span></h2><p className="about-text">I'm a B.Tech student exploring AI, machine learning and software engineering. I enjoy turning ambitious ideas into practical projects, experimenting with emerging tools and learning by building.</p><p className="about-text">My journey spans intelligent systems, web applications, automation and hackathon projects — always with a focus on solving real problems.</p></div></section>
    <section id="projects" className="section projects"><div className="section-label">03 — SELECTED WORK</div><div className="project-heading"><h2>Built in my<br/><span className="muted">orbit.</span></h2><p>Experiments, systems and ideas<br/>that became real projects.</p></div><div className="project-grid">{projects.map((p,i)=><motion.a href={p.link} target="_blank" rel="noreferrer" className="project-card" key={p.name} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><div className="project-visual"><div className="project-visual-orbit"/><p className="project-number">0{i+1} / PROJECT</p><p.icon size={34} strokeWidth={1.4}/><span className="visual-code">SYSTEM // {String(i+1).padStart(2,"0")}</span></div><div className="project-card-title">{p.name}<ArrowUpRight size={19}/></div><div className="project-tag">{p.tag}</div><p>{p.desc}</p><div className="project-tech">{p.tech.split(" · ").map((tag,j)=><span className="tech-chip" key={j}>{tag}</span>)}<span className="project-open">VIEW PROJECT <ArrowUpRight size={13}/></span></div></motion.a>)}</div></section>
    <section id="skills" className="section skills"><div className="section-label">04 — TOOLKIT</div><div><h2>Tools of<br/><span className="muted">the trade.</span></h2><p className="skill-intro">A growing collection of tools, technologies and ideas I work with.</p><div className="skill-list">{skills.map(s=><span key={s}>{s}</span>)}</div></div></section>

    <section id="resume" className="section resume"><div className="section-label">05 — RESUME</div><div className="resume-panel"><div className="resume-orb">SH<span>.</span></div><h2>Curious mind.<br/><span className="muted">Builder mindset.</span></h2><p>Explore my technical journey, projects, skills and experiences in one place. My resume is being prepared for this portfolio.</p><div className="resume-actions"><a className="primary" href="mailto:yadavallibhavanirao@gmail.com?subject=Request%20for%20Resume">Request resume <ArrowUpRight size={17}/></a><a className="secondary" href="https://github.com/satyaprime1" target="_blank" rel="noreferrer">Explore GitHub <Github size={17}/></a></div></div></section>
        <section id="achievements" className="section achievements"><div className="section-label">06 — ACHIEVEMENTS</div><div><h2>Moments of<br/><span className="muted">momentum.</span></h2><p className="skill-intro">Hackathons, competitions and milestones.</p><div className="milestone-list"><article className="milestone"><span className="milestone-year">2026</span><div><h3>Top 75 — Hack With Hyderabad 3.0</h3><p>Selected among 3,500+ teams.</p></div></article><article className="milestone"><span className="milestone-year">AUG 2026</span><div><h3>5th Place — Agent X National Level Hackathon</h3><p>Vasavi College of Engineering.</p></div></article><article className="milestone"><span className="milestone-year">2026</span><div><h3>Tech Horizon 2.0</h3><p>Hackathon participation.</p></div></article></div></div></section>
    <section id="certifications" className="section achievements"><div className="section-label">07 — CERTIFICATIONS</div><div><h2>Knowledge<br/><span className="muted">earned.</span></h2><p className="skill-intro">Courses and certifications completed.</p><div className="milestone-list"><article className="milestone"><span className="milestone-year">ORACLE</span><div><h3>Oracle Agentic AI Certified Foundations Associate</h3><p>Oracle.</p></div></article><article className="milestone"><span className="milestone-year">HARVARD</span><div><h3>CS50x: Introduction to Computer Science</h3><p>Harvard University.</p></div></article><article className="milestone"><span className="milestone-year">MICROSOFT</span><div><h3>Applied Skills: Get started with Azure management tasks</h3><p>Microsoft.</p></div></article><article className="milestone"><span className="milestone-year">FREECODECAMP</span><div><h3>Legacy Responsive Web Design V8</h3><p>freeCodeCamp.</p></div></article><article className="milestone"><span className="milestone-year">SIMPLILEARN</span><div><h3>Introduction to Generative AI</h3><p>Simplilearn · Aug 2026.</p></div></article><article className="milestone"><span className="milestone-year">SIMPLILEARN</span><div><h3>Introduction to Prompt Engineering with GitHub Copilot</h3><p>Simplilearn · Aug 2026.</p></div></article><article className="milestone"><span className="milestone-year">INFOSYS</span><div><h3>Programming Fundamentals using Python — Foundation Program</h3><p>Infosys Springboard · Aug 2026.</p></div></article><article className="milestone"><span className="milestone-year">FORAGE</span><div><h3>Tata — Data Visualisation: Empowering Business with Effective Insights</h3><p>Job Simulation · Forage · Aug 2026.</p></div></article><article className="milestone"><span className="milestone-year">HP LIFE</span><div><h3>Critical Thinking in the AI Era</h3><p>HP LIFE · Jul 2026.</p></div></article><article className="milestone"><span className="milestone-year">HACKERRANK</span><div><h3>Java (Basic)</h3><p>HackerRank · Jul 2026.</p></div></article><article className="milestone"><span className="milestone-year">FORAGE</span><div><h3>Mastercard — Cybersecurity Job Simulation</h3><p>Forage · Jul 2026.</p></div></article><article className="milestone"><span className="milestone-year">INFOSYS</span><div><h3>Programming Fundamentals using Python — Part 1</h3><p>Infosys Springboard.</p></div></article><article className="milestone"><span className="milestone-year">EDAM</span><div><h3>Head of Designing Department</h3><p>Student leadership experience, IARE.</p></div></article></div></div></section>
    <section id="contact" className="contact"><div className="section-label">07 — CONTACT</div><h2>Let's create<br/><span className="gradient">something.</span></h2><p>Open to opportunities, collaboration and interesting ideas.</p><a className="primary" href="mailto:yadavallibhavanirao@gmail.com">Say hello <Mail size={17}/></a><div className="socials"><a href="https://github.com/satyaprime1" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="mailto:yadavallibhavanirao@gmail.com"><Mail/> Email</a></div><footer>© 2026 SATYA HARSHA · BUILT WITH CURIOSITY</footer></section>
  </main>
}
export default App