import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Volume2, VolumeX, Shield, Zap, Orbit, Code2, X, ExternalLink, ChevronRight, Sparkles, Cpu, Trophy, GraduationCap, BriefcaseBusiness, Radio, Terminal, RotateCcw } from 'lucide-react';

const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const links = { github:'https://github.com/Xharma-Anurag', linkedin:'https://www.linkedin.com/in/anurag-sharma-284715296/', unstop:'https://unstop.com/u/bestton4142', email:'axharma007@gmail.com' };
const projects = [
 {title:'OfficeTrack', type:'FULL-STACK SYSTEM', desc:'Employee attendance, check-ins, records and role-based workflows for employees, managers and HR administrators.', stack:['React','Node.js','Express','PostgreSQL','Prisma','JWT','Docker'], github:'https://github.com/Xharma-Anurag/officetrack', live:'https://officetrack-gules.vercel.app/', symbol:'01'},
 {title:'ScreenGuardian AI', type:'DESKTOP / DIGITAL WELLNESS', desc:'A desktop wellness companion with 20-20-20 reminders, screen-time tracking and MediaPipe-based eye-state and blink analysis.', stack:['Electron','React','Node.js','MediaPipe'], github:'https://github.com/Xharma-Anurag/screenguardian-ai', live:'https://xharma-anurag.github.io/screenguardian-ai/', symbol:'02'},
 {title:'Credit Card Fraud Detection', type:'MACHINE LEARNING', desc:'A Logistic Regression model for transaction classification, evaluated with precision, recall, F1-score and ROC-AUC.', stack:['Python','Scikit-learn','Pandas','NumPy'], github:'https://github.com/Xharma-Anurag', symbol:'03', metric:'94% accuracy · 0.93 ROC-AUC'},
 {title:'SKY AI', type:'BROWSER ASSISTANT', desc:'A sci-fi browser desktop concept with voice activation and practical mini-tools.', stack:['HTML','CSS','JavaScript','Browser APIs'], github:'https://github.com/Xharma-Anurag/Sky-Ai', live:'https://xharma-anurag.github.io/Sky-Ai/', symbol:'04'},
 {title:'VENOM — NFA to DFA', type:'COMPUTER SCIENCE VISUALIZER', desc:'An interactive visualizer for exploring automata conversion, states and transition mapping.', stack:['JavaScript','Automata Theory','Graph Visualization'], github:'https://github.com/Xharma-Anurag/VENOM--', symbol:'05'},
 {title:'Blinkit Dashboard', type:'DATA EXPLORATION', desc:'A dashboard exploration of retail and quick-commerce data, focused on communicating insights visually.', stack:['Data Analysis','Visualization','Dashboard'], github:'https://github.com/Xharma-Anurag', symbol:'06'}
];
const skills = [
 {name:'C++',kind:'STARK CORE',power:'iron',group:'Programming'},{name:'Python',kind:'GAMMA LAB',power:'hulk',group:'Programming'},{name:'JavaScript',kind:'WEB MATRIX',power:'spider',group:'Programming'},{name:'SQL',kind:'DATABASE VAULT',power:'strange',group:'Programming'},
 {name:'React',kind:'INTERFACE ENGINE',power:'iron',group:'Frontend'},{name:'HTML / CSS',kind:'REALITY LAYER',power:'spider',group:'Frontend'},{name:'Node.js',kind:'SERVER CORE',power:'iron',group:'Backend'},{name:'Express',kind:'API GATEWAY',power:'iron',group:'Backend'},{name:'REST APIs',kind:'COMMUNICATION GRID',power:'strange',group:'Backend'},{name:'PostgreSQL',kind:'DATA VAULT',power:'strange',group:'Backend'},{name:'Prisma',kind:'SCHEMA ENGINE',power:'strange',group:'Backend'},{name:'JWT',kind:'IDENTITY SHIELD',power:'captain',group:'Backend'},
 {name:'Generative AI',kind:'MULTIVERSE MODEL',power:'strange',group:'AI / ML'},{name:'RAG',kind:'KNOWLEDGE PORTAL',power:'strange',group:'AI / ML'},{name:'Prompt Engineering',kind:'CONTROL WORDS',power:'strange',group:'AI / ML'},{name:'Scikit-learn',kind:'PREDICTION ENGINE',power:'hulk',group:'AI / ML'},{name:'NumPy / Pandas',kind:'DATA FABRIC',power:'hulk',group:'AI / ML'},{name:'MediaPipe',kind:'VISION SYSTEM',power:'iron',group:'AI / ML'},
 {name:'Git / GitHub',kind:'TIMELINE CONTROL',power:'captain',group:'Tools'},{name:'Docker',kind:'CONTAINMENT',power:'iron',group:'Tools'},{name:'Linux',kind:'COMMAND DECK',power:'doom',group:'Tools'},{name:'DSA',kind:'TACTICAL LOGIC',power:'thor',group:'Core CS'},{name:'OOP',kind:'OBJECT PROTOCOL',power:'captain',group:'Core CS'},{name:'DBMS / OS / CN',kind:'SYSTEMS KNOWLEDGE',power:'doom',group:'Core CS'}
];
const heroes = [
 {id:'doom',name:'DOCTOR DOOM',sub:'THE ARCHITECT',color:'#a8b878',desc:'Control the universe',glyph:'D'},
 {id:'thor',name:'THOR',sub:'STORM CALLER',color:'#87cfff',desc:'Lightning protocol',glyph:'ÏŸ'},
 {id:'iron',name:'IRON MAN',sub:'STARK TECHNOLOGY',color:'#ff6c4d',desc:'Repulsor systems',glyph:'O'},
 {id:'hulk',name:'HULK',sub:'GAMMA EVENT',color:'#8ee56b',desc:'Gamma surge',glyph:'H'},
 {id:'spider',name:'SPIDER-MAN',sub:'WEB OF REALITIES',color:'#ff6969',desc:'Web anomaly',glyph:'✳'}
];
const heroPortraits = {
 doom:asset('assets/doom-avatar.webp'), thor:asset('assets/thor-avatar.webp'), iron:asset('assets/ironman-avatar.webp'),
 hulk:asset('assets/hulk-avatar.webp'), spider:asset('assets/spiderman-avatar.webp')
};
const milestones = [
 {year:'2026',title:'Naukri Campus Young Turks',detail:'98.36 percentile',kind:'ACHIEVEMENT'},
 {year:'2026',title:'Generative AI Engineer Intern',detail:'Blackbucks Education Pvt. Ltd. · 8-week internship',kind:'EXPERIENCE'},
 {year:'2025',title:'National Space Hackathon',detail:'IIT Delhi · participation',kind:'HACKATHON'},
 {year:'2024',title:'VJ Hackathon',detail:'Marketing Mayhem · participation',kind:'HACKATHON'},
 {year:'2026',title:'QuizOff · IES Innovation Challenge · Tata Imagination Challenge',detail:'Quiz, innovation and challenge participation',kind:'CHALLENGES'},
 {year:'PROFILE',title:'Unstop leaderboard',detail:'Top 1% · self-reported profile achievement',kind:'RECOGNITION'}
];

function Starfield(){useEffect(()=>{const canvas=document.getElementById('starfield');if(!canvas)return;const ctx=canvas.getContext('2d');let w=0,h=0,raf=0;let stars=[];const resize=()=>{w=canvas.width=window.innerWidth*devicePixelRatio;h=canvas.height=window.innerHeight*devicePixelRatio;canvas.style.width=window.innerWidth+'px';canvas.style.height=window.innerHeight+'px';stars=Array.from({length:Math.min(105,Math.floor(window.innerWidth/11))},()=>({x:Math.random()*w,y:Math.random()*h,z:Math.random()*1.8+.2,alpha:Math.random()*.7+.15,phase:Math.random()*6.28}))};const draw=()=>{ctx.clearRect(0,0,w,h);const t=Date.now()*.0005;for(const s of stars){s.y+=s.z*.12*devicePixelRatio;if(s.y>h){s.y=0;s.x=Math.random()*w}const a=s.alpha*(.65+.35*Math.sin(t+s.phase));ctx.fillStyle=`rgba(190,211,191,${a})`;ctx.beginPath();ctx.arc(s.x,s.y,s.z*devicePixelRatio,0,Math.PI*2);ctx.fill()}raf=requestAnimationFrame(draw)};resize();draw();window.addEventListener('resize',resize);return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}},[]);return <canvas id="starfield" aria-hidden="true"/>}
function Loader({onComplete,onToggleSound,soundOn}){const [progress,setProgress]=useState(0);const [phase,setPhase]=useState(0);const debris=useMemo(()=>Array.from({length:16},(_,i)=>({angle:Math.round(Math.random()*360),delay:(Math.random()*.18).toFixed(3)+'s',size:(1+Math.random()*2.5).toFixed(1)+'px',length:(12+Math.random()*28).toFixed(0)+'px',spin:Math.round(Math.random()*80-40)})),[]);const logs=['PLANETARY ORBITS DESTABILIZED','GRAVITATIONAL COLLISION IMMINENT','ATMOSPHERIC SHEAR DETECTED','REALITY ENGINE REBOOTING','IDENTITY VERIFIED: ANURAG SHARMA'];useEffect(()=>{const start=Date.now();let finishTimer;const timer=setInterval(()=>{const p=Math.min(100,((Date.now()-start)/2600)*100);setProgress(p);setPhase(Math.min(logs.length-1,Math.floor(p/21)));if(p>=100){clearInterval(timer);finishTimer=setTimeout(onComplete,180)}},60);return()=>{clearInterval(timer);if(finishTimer)clearTimeout(finishTimer)}},[]);return <motion.div className="intro-sequence" exit={{opacity:0,scale:1.025}} transition={{duration:.42}}><div className="intro-grid"/><div className="collapse-rift"><div className="collision-worlds" aria-hidden="true"><span className="collision-planet planet-earth"/><span className="collision-planet planet-earth planet-earth-alt"/><span className="collision-fire"/><span className="collision-shockwave shockwave-a"/><span className="collision-shockwave shockwave-b"/><span className="collision-plasma"/>{debris.map((d,i)=><i key={i} className="collision-debris" style={{'--angle':`${d.angle}deg`,'--delay':d.delay,'--size':d.size,'--length':d.length,'--spin':`${d.spin}deg`}}/>)}</div><div className="rift-ring ring-one"/><div className="rift-ring ring-two"/><div className="rift-ring ring-three"/><div className="rift-core"><span>IMPACT</span></div><i className="rift-fracture f1"/><i className="rift-fracture f2"/><i className="rift-fracture f3"/><i className="rift-fracture f4"/></div><div className="intro-top"><span>AVENGERS INITIATIVE <b>//</b> MULTIVERSE DEFENCE</span><span className="alert-live"><i/> COLLISION EVENT</span></div><div className="intro-copy"><p className="eyebrow">MULTIVERSE COLLAPSE · FINAL TRANSMISSION</p><h1>THE UNIVERSE<br/><em>IS NOT</em> SAFE.</h1><p className="intro-sub">One mind. Multiple realities. A portfolio beyond the ordinary.</p></div><div className="intro-terminal"><div className="terminal-head"><span/><span/><span/> <b>REALITY_ENGINE.exe</b></div><div className="terminal-logs">{logs.slice(0,phase+1).map((l,i)=><p key={l} className={i===phase?'log-current':''}><span>{String(i+1).padStart(2,'0')}</span>{l}{i===phase&&<i className="cursor"/>}</p>)}</div><div className="load-meta"><span>RESTORING REALITY</span><b>{Math.round(progress).toString().padStart(3,'0')}%</b></div><div className="load-line"><i style={{width:`${progress}%`}}/></div></div><div className="intro-bottom"><span>DOOMSDAY PROTOCOL</span><span>BUILD · BREAK · REBUILD</span><span>ANURAG SHARMA <b>↗</b></span></div><div className="intro-warning">PLANETARY COLLISION DETECTED</div><button className="intro-sound" onClick={onToggleSound} type="button">{soundOn ? "Ⅱ  MUTE THEME" : "▶  UNMUTE THEME"}</button></motion.div>}

function DoomMask(){return <svg className="doom-mask-svg" viewBox="0 0 220 240" aria-label="Doctor Doom inspired removable mask" role="img"><defs><linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e4e1d3"/><stop offset=".22" stopColor="#7d817b"/><stop offset=".48" stopColor="#d1d0c4"/><stop offset=".7" stopColor="#555b57"/><stop offset="1" stopColor="#b6b6a9"/></linearGradient><linearGradient id="edge" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f0e8c9"/><stop offset="1" stopColor="#3b403a"/></linearGradient><filter id="maskglow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path d="M25 40 L55 14 L110 5 L165 14 L195 40 L184 130 L157 190 L110 226 L63 190 L36 130Z" fill="#233024" stroke="#7e8b5b" strokeWidth="3"/><path d="M36 42 L65 23 L110 15 L155 23 L184 42 L171 124 L149 178 L110 210 L71 178 L49 124Z" fill="url(#metal)" stroke="url(#edge)" strokeWidth="4"/><path d="M40 62 L82 72 L73 92 L45 89Z" fill="#272e2a" stroke="#9da18f" strokeWidth="2"/><path d="M180 62 L138 72 L147 92 L175 89Z" fill="#272e2a" stroke="#9da18f" strokeWidth="2"/><path d="M47 72 L78 78 L72 86 L49 83Z" fill="#f5b95b" filter="url(#maskglow)"/><path d="M173 72 L142 78 L148 86 L171 83Z" fill="#f5b95b" filter="url(#maskglow)"/><path d="M91 55 L110 45 L129 55 L139 112 L110 145 L81 112Z" fill="#777c73" stroke="#d9d6c8" strokeWidth="3"/><path d="M110 51 L110 138 M91 67 L101 105 M129 67 L119 105" fill="none" stroke="#454c47" strokeWidth="3"/><path d="M62 117 L83 125 L110 143 L137 125 L158 117 L146 166 L110 194 L74 166Z" fill="#656a62" stroke="#d5d2c4" strokeWidth="3"/><path d="M82 143 L98 152 L98 176 L86 166Z M138 143 L122 152 L122 176 L134 166Z" fill="#292f2b" stroke="#a4a79b" strokeWidth="2"/><path d="M100 153 L120 153 L120 185 L110 191 L100 185Z" fill="#424842" stroke="#b6b8aa" strokeWidth="2"/><path d="M101 160 L119 160 M101 168 L119 168 M102 176 L118 176 M105 184 L115 184" stroke="#1c211e" strokeWidth="3"/><path d="M50 53 L59 45 M170 53 L161 45 M59 120 L69 123 M161 120 L151 123" stroke="#f1d89a" strokeWidth="3"/><circle cx="54" cy="103" r="3" fill="#c6c8b8"/><circle cx="166" cy="103" r="3" fill="#c6c8b8"/></svg>}

function ThemeCursor({hero,point}){
 if(!point.visible || window.matchMedia('(pointer: coarse)').matches) return null;
 return <div className={`theme-cursor cursor-${hero}`} style={{left:point.x,top:point.y}} aria-hidden="true">
 <span className="cursor-aura"/><span className="cursor-reticle"/>
 {hero==='doom' ? <svg viewBox="0 0 64 64" className="cursor-object doom-pointer" aria-hidden="true">
  <defs><linearGradient id="doomPointerMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0ead6"/><stop offset=".35" stopColor="#858d82"/><stop offset=".62" stopColor="#d0d4c8"/><stop offset="1" stopColor="#424b43"/></linearGradient></defs>
  <path d="M32 3 46 8 57 22 53 43 42 57 32 62 22 57 11 43 7 22 18 8Z" fill="url(#doomPointerMetal)" stroke="#e0e5d3" strokeWidth="1.8"/>
  <path d="M12 20 25 24 22 31 13 29ZM52 20 39 24 42 31 51 29Z" fill="#111a15" stroke="#c5d0bd" strokeWidth="1"/>
  <path d="M26 18 32 13 38 18 41 38 32 45 23 38Z" fill="#747d73" stroke="#e5e5d8" strokeWidth="1.4"/>
  <path d="M22 40 29 44 29 52 24 48ZM42 40 35 44 35 52 40 48Z" fill="#202922" stroke="#b5beb0" strokeWidth="1.2"/>
  <path d="M29 47H35L34 57 32 60 30 57Z" fill="#3e4940" stroke="#d1d8c8" strokeWidth="1"/>
  <path d="M30 49H34M30 52H34M30 55H34" stroke="#111713" strokeWidth="1.5"/>
 </svg> : <img className="cursor-object cursor-artifact" src={asset(`assets/cursor-${hero}.png`)} alt="" draggable="false"/>}
 </div>
}
function AmbientPower({hero,burst}){
 if(!burst.visible)return null;
 return <div className={`ambient-power ambient-${hero}`} style={{left:`${burst.x}%`,top:`${burst.y}%`}} aria-hidden="true">
 {hero==='thor' ? <svg viewBox="0 0 150 230"><path d="M89 0L48 69L76 72L29 142L60 135L42 225L111 111L82 115L121 49L91 53Z"/><path d="M0 58L37 81L20 103M113 146L145 128L131 167"/></svg> : hero==='spider' ? <svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="78"/><circle cx="90" cy="90" r="51"/><circle cx="90" cy="90" r="25"/>{Array.from({length:12},(_,i)=><line key={i} x1="90" y1="90" x2={90+82*Math.cos(i*Math.PI/6)} y2={90+82*Math.sin(i*Math.PI/6)}/>)}</svg> : hero==='hulk' ? <div className="gamma-ring"/> : hero==='iron' ? <div className="laser-sweep"/> : <div className="doom-fracture"/>}
 </div>
}

function App(){
 const [loading,setLoading]=useState(true);const [panel,setPanel]=useState('');const [hero,setHero]=useState('doom');const [revealIdentity,setRevealIdentity]=useState(false);const [identityWarning,setIdentityWarning]=useState(false);const [soundOn,setSoundOn]=useState(false);const musicRef=useRef(null);const [filter,setFilter]=useState('All');const [query,setQuery]=useState('');const [mobileMenu,setMobileMenu]=useState(false);const [power,setPower]=useState(false);const [typed,setTyped]=useState('');const [copied,setCopied]=useState(false);const [scroll,setScroll]=useState(0);const [pointer,setPointer]=useState({x:-100,y:-100,visible:false});const [burst,setBurst]=useState({x:50,y:35,visible:false});const activeHero=heroes.find(h=>h.id===hero)||heroes[0];
 useEffect(()=>{const roles=['SOFTWARE DEVELOPER','CSE STUDENT','GENERATIVE AI ENTHUSIAST'];let r=0,pos=0,del=false;const t=setInterval(()=>{const word=roles[r];if(!del){pos++;setTyped(word.slice(0,pos));if(pos>=word.length){del=true;setTimeout(()=>{},650)}}else{pos--;setTyped(word.slice(0,pos));if(pos<=0){del=false;r=(r+1)%roles.length}}},90);return()=>clearInterval(t)},[]);
 useEffect(()=>{const fn=()=>setScroll(Math.min(100,window.scrollY/(document.documentElement.scrollHeight-window.innerHeight||1)*100));window.addEventListener('scroll',fn);return()=>window.removeEventListener('scroll',fn)},[]);
 useEffect(()=>{const move=e=>setPointer({x:e.clientX,y:e.clientY,visible:true});window.addEventListener('mousemove',move,{passive:true});return()=>window.removeEventListener('mousemove',move)},[]);
 useEffect(()=>{if(!['thor','spider','hulk','iron','doom'].includes(hero))return;let hide;const fire=()=>{setBurst({x:8+Math.random()*84,y:10+Math.random()*76,visible:true});clearTimeout(hide);hide=setTimeout(()=>setBurst(b=>({...b,visible:false})),hero==='thor'?520:850)};const interval=setInterval(fire,hero==='thor'?2300:hero==='spider'?3200:3900);return()=>{clearInterval(interval);clearTimeout(hide);setBurst(b=>({...b,visible:false}))}},[hero]);
 const toggleThemeMusic=async()=>{
  const audio=musicRef.current;
  if(!audio)return;
  try{
    if(audio.paused || audio.ended){
      audio.muted=false;
      audio.volume=0.58;
      await audio.play();
      setSoundOn(true);
    }else if(audio.muted){
      audio.muted=false;
      setSoundOn(true);
    }else{
      audio.muted=true;
      setSoundOn(false);
    }
  }catch(error){
    setSoundOn(false);
    console.warn('Audio playback failed:',error);
  }
};
 
useEffect(() => {
  const audio = musicRef.current;
  if (!audio) return;

  let alive = true;
  audio.loop = true;
  audio.volume = 0.58;

  const startMusic = async () => {
    try {
      audio.muted = false;
      await audio.play();
      if (alive) setSoundOn(true);
    } catch {
      try {
        audio.muted = true;
        await audio.play();
      } catch {
        // Browser may block autoplay entirely.
      }
      if (alive) setSoundOn(false);
    }
  };

  const unlock = async (event) => {
    if (event?.target?.closest?.('.sound-toggle, .intro-sound')) return;

    if (audio.paused || audio.muted) {
      try {
        audio.muted = false;
        audio.volume = 0.58;
        await audio.play();
        if (alive) setSoundOn(true);
      } catch (error) {
        console.warn('Audio playback blocked:', error);
      }
    }
  };

  const onPause = () => {
    if (alive) setSoundOn(false);
  };

  const onPlay = () => {
    if (alive) setSoundOn(!audio.muted);
  };

  startMusic();
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);
  audio.addEventListener('pause', onPause);
  audio.addEventListener('play', onPlay);

  return () => {
    alive = false;
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
    audio.removeEventListener('pause', onPause);
    audio.removeEventListener('play', onPlay);
  };
}, []);

useEffect(() => {
  const key = (e) => {
    if (e.key === 'Escape') {
      setPanel('');
      setIdentityWarning(false);
    }
  };

  window.addEventListener('keydown', key);
  return () => window.removeEventListener('keydown', key);
}, []);

 const shown=useMemo(()=>projects.filter(p=>(filter==='All'||(filter==='Browser'?p.title==='SKY AI':p.type.includes(filter.toUpperCase())))&&(`${p.title} ${p.desc} ${p.stack.join(' ')}`).toLowerCase().includes(query.toLowerCase())),[filter,query]);
 const copyEmail=async()=>{try{await navigator.clipboard.writeText(links.email);setCopied(true);setTimeout(()=>setCopied(false),1500)}catch{location.href=`mailto:${links.email}`}};
 const launch=(p)=>{setPanel('');setMobileMenu(false);const target=document.getElementById(`section-${p}`);if(target)target.scrollIntoView({behavior:'smooth',block:'start'})};
 return <div className={`universe app power-${hero} ${power?'power-active':''}`} style={{'--hero-color':activeHero.color}}><ThemeCursor hero={hero} point={pointer}/><AmbientPower hero={hero} burst={burst}/><Starfield/><div className="nebula nebula-a"/><div className="nebula nebula-b"/><div className="world-grid"/><div className="scanline"/><div className="top-progress" style={{width:`${scroll}%`}}/>
 <audio ref={musicRef} src={asset('assets/avengers-theme.mp3')} preload="metadata" loop aria-label="Uploaded Avengers theme music"/><AnimatePresence>{loading&&<Loader onComplete={()=>setLoading(false)} onToggleSound={toggleThemeMusic} soundOn={soundOn}/>}</AnimatePresence>
 <header className="universe-nav"><a className="sigil" href="#home" aria-label="Return to universe"><span>A</span><i/></a><div className="nav-coordinates"><small>DEVELOPER ARCHIVE</small><b>ANURAG <em>SHARMA</em></b></div><div className="nav-right"><span className="status"><i/> REALITY STABLE</span><button className="nav-chip" onClick={()=>launch('about')}>IDENTITY <ArrowUpRight size={13}/></button><button className="nav-menu" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">{mobileMenu?'CLOSE':'MENU'}</button></div></header>
 <AnimatePresence>{mobileMenu&&<motion.div className="mobile-drawer" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{[['ABOUT','about'],['SKILLS','skills'],['PROJECTS','projects'],['JOURNEY','journey'],['CONTACT','contact']].map(([x,y])=><button key={y} onClick={()=>launch(y)}>{x}<ArrowUpRight size={14}/></button>)}</motion.div>}</AnimatePresence>
 <main id="home" className="universe-stage"><div className="stage-corner corner-tl">MULTIVERSE ARCHIVE <span>AN-01</span></div><div className="stage-corner corner-tr">SYSTEM TIME <span>∞</span></div><div className="stage-corner corner-bl"><span className="live-dot"/> PERSONAL REALITY / ONLINE</div><div className="stage-corner corner-br">SCROLL TO NAVIGATE <span>↓</span></div>
 <div className="dimension-ring ring-back"/><div className="dimension-ring ring-front"/><div className="rift-vertical"><div className="rift-ribbon rr1"/><div className="rift-ribbon rr2"/><div className="rift-ribbon rr3"/><div className="rift-heart"/></div>
 <section className="hero-copy"><p className="hero-overline"><span/> AN ENGINEER IN THE MAKING <span className="overline-line"/></p><h1>THE FUTURE<br/>IS <em>BUILT.</em></h1><div className="hero-name">ANURAG SHARMA <span>/// 2027</span></div><p className="hero-description">I turn ideas into working software — across full-stack systems, AI experiments and practical tools built to solve real problems.</p><div className="typed-line"><span className="typed-caret">█</span>{typed}</div><div className="hero-actions"><button className="action-primary" onClick={()=>launch('projects')}>ENTER MY WORK <ArrowUpRight size={17}/></button><button className="action-ghost" onClick={()=>launch('contact')}>ESTABLISH CONTACT <span>↗</span></button></div><div className="hero-socials"><a href={links.github} target="_blank" rel="noreferrer"><Github size={16}/> SOURCE CODE</a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> NETWORK</a><a href={links.unstop} target="_blank" rel="noreferrer"><Trophy size={15}/> CHALLENGES</a></div></section>
 <section className="avatar-orbit" aria-label="Anurag's coding avatar"><div className="avatar-aura"/><div className="avatar-halo halo-1"/><div className="avatar-halo halo-2"/><div className="orbit-path orbit-path-1"/><div className="orbit-path orbit-path-2"/><div className="orbit-tag tag-top">{activeHero.glyph} <span>{activeHero.sub}</span></div><div className="orbit-tag tag-side">{hero==='thor'?'STORM ACTIVE':hero==='iron'?'REPULSOR READY':hero==='hulk'?'GAMMA LEVEL: HIGH':hero==='spider'?'WEB MATRIX ONLINE':hero==='strange'?'PORTAL OPEN':'ARMOUR SYSTEM ONLINE'}</div><div className="portrait-stage"><AnimatePresence mode="wait"><motion.img key={`${hero}-${revealIdentity?'identity':'masked'}`} className={`coder-avatar themed-portrait portrait-${hero} ${revealIdentity?'identity-revealed':''}`} src={revealIdentity?asset('assets/coding-avatar.webp'):heroPortraits[hero]} alt={revealIdentity?'Anurag Sharma identity revealed, unmasked coding avatar':`${activeHero.name} themed masked coding avatar`} initial={{opacity:0,scale:.96,filter:'blur(10px) saturate(.8)'}} animate={{opacity:1,scale:1,filter:'blur(0px) saturate(1)',y:[0,-5,0]}} exit={{opacity:0,scale:.98,filter:'blur(8px)'}} transition={{opacity:{duration:.5},scale:{duration:.7},filter:{duration:.5},y:{duration:6,repeat:Infinity,ease:'easeInOut'}}}/></AnimatePresence></div><div className="avatar-base"/><button className={`mask-toggle ${revealIdentity?'mask-equipped':''} ${!revealIdentity?'mask-reveal-ready':''}`} onClick={()=>revealIdentity?setRevealIdentity(false):setIdentityWarning(true)} aria-label={revealIdentity?'Put the mask back on':'Reveal identity after warning'}><Shield size={15}/>{revealIdentity?'RE-MASK AVATAR':'REVEAL IDENTITY'}<span>{revealIdentity ? <Shield size={13}/> : <ArrowUpRight size={13}/>}</span></button><div className="avatar-id"><span>SUBJECT 001</span><b>{revealIdentity?'ANURAG / HUMAN':`${activeHero.name} / MASKED`}</b></div></section>
 <div className="power-flash" key={hero}><i/><i/><i/><i/><i/></div><div className={`hero-selector theme-tray-${hero}`} style={{'--hero-color':activeHero.color}}><div className="selector-label"><span>CHOOSE YOUR UNIVERSE</span><small>SELECT A REALITY</small></div><div className="hero-list">{heroes.map((h,i)=><button key={h.id} className={`hero-token ${hero===h.id?'selected':''}`} style={{'--token-color':h.color,'--i':i}} onClick={()=>{setHero(h.id);setPower(true);setTimeout(()=>setPower(false),950)}} aria-label={`Activate ${h.name}`} title={h.name}><span className="token-glyph">{h.id === 'thor' ? <Zap size={18}/> : h.id === 'iron' ? <Cpu size={18}/> : h.id === 'hulk' ? <Shield size={18}/> : h.id === 'spider' ? <Orbit size={18}/> : 'D'}</span><span className="token-name">{h.name}</span></button>)}</div><div className="active-power"><i/> {activeHero.desc.toUpperCase()} <span>//</span> {activeHero.name}</div></div>
 <div className="universe-side-note">A PERSONAL UNIVERSE OF SOFTWARE <span>✦</span> CODE IS THE SUPERPOWER</div>
 </main>
 <div className="below-universe"><div className="quick-readout"><span><i/> SYSTEMS ONLINE</span><span>GEHU · HALDWANI</span><span>B.TECH CSE / 2023—2027</span><button onClick={()=>launch('about')}>SCROLL TO IDENTITY <ChevronRight size={13}/></button></div><div className="portal-dock"><span className="dock-heading">YOUR UNIVERSE, ALL IN ONE SCROLL — JUMP TO A SECTION OR KEEP EXPLORING</span>{[{id:'about',n:'01',title:'IDENTITY',sub:'Who I am',icon:GraduationCap},{id:'skills',n:'02',title:'ARSENAL',sub:'Skills & tools',icon:Zap},{id:'projects',n:'03',title:'MISSIONS',sub:'Selected builds',icon:Code2},{id:'journey',n:'04',title:'TIMELINE',sub:'Milestones',icon:Orbit},{id:'contact',n:'05',title:'TRANSMISSION',sub:'Get in touch',icon:Radio}].map((p)=><button key={p.id} className="portal-card" onClick={()=>launch(p.id)}><span className="portal-number">{p.n}</span><span className="portal-icon"><p.icon size={20}/></span><span className="portal-title">{p.title}</span><span className="portal-sub">{p.sub}</span><ArrowUpRight className="portal-arrow" size={16}/><i className="portal-beam"/></button>)}</div></div>
 <footer className="universe-footer"><span>© {new Date().getFullYear()} ANURAG SHARMA</span><span>BUILT BEYOND BOUNDARIES <b>✦</b> POWERED BY CURIOSITY</span><a href={links.github} target="_blank" rel="noreferrer">VIEW SOURCE <ArrowUpRight size={12}/></a></footer>

 <div className="longform-archive">
  <section className="archive-section" id="section-about">
   <div className="section-rail"><span>01 / IDENTITY FILE</span><i/></div>
   <div className="archive-heading"><p className="panel-kicker">THE PERSON BEHIND THE ARMOUR</p><h2>ENGINEER IN<br/><em>THE MAKING.</em></h2><p className="panel-lead">I'm Anurag Sharma, a Computer Science undergraduate at Graphic Era Hill University, Haldwani. I enjoy building practical software, exploring AI and learning by shipping projects—not just collecting tutorials.</p></div>
   <div className="archive-cards identity-grid">
    <div><small>EDUCATION</small><b>B.Tech · Computer Science</b><span>Graphic Era Hill University, Haldwani</span></div>
    <div><small>TIMEFRAME</small><b>August 2023 — May 2027</b><span>Expected graduation: 2027</span></div>
    <div><small>FOCUS AREAS</small><b>Software · Full-stack · Generative AI</b><span>From user interface to API and data layer</span></div>
    <div><small>ENGINEERING STYLE</small><b>Build, test, improve</b><span>Practical problem-solving and iteration</span></div>
   </div>
   <a className="panel-cta" href={asset('Anurag-Sharma-Resume.pdf')} target="_blank" rel="noreferrer">OPEN RESUME <ArrowUpRight size={15}/></a>
  </section>
  <section className="archive-section" id="section-skills">
   <div className="section-rail"><span>02 / TECH ARSENAL</span><i/></div>
   <div className="archive-heading"><p className="panel-kicker">TOOLS, NOT POWER LEVELS</p><h2>THE STACK<br/><em>IN MY ORBIT.</em></h2><p className="panel-lead">Hover over a technology to trigger its energy field. No invented proficiency scores—just the tools and concepts I use or continue to learn.</p></div>
   <div className="skill-groups">{['Programming','Frontend','Backend','AI / ML','Tools','Core CS'].map(group=><div className="skill-group" key={group}><h3>{group}<span> / {skills.filter(s=>s.group===group).length.toString().padStart(2,'0')}</span></h3><div className="skill-bubbles">{skills.filter(s=>s.group===group).map((sk,i)=><motion.div key={sk.name} className={`skill-bubble power-${sk.power}`} whileHover={{scale:1.08,y:-7,rotate:(i%2?2:-2)}} title={sk.kind}><span className="bubble-orbit"/><span className="bubble-name">{sk.name}</span><span className="bubble-kind">{sk.kind}</span><i className="bubble-spark">✦</i></motion.div>)}</div></div>)}</div>
  </section>
  <section className="archive-section" id="section-projects">
   <div className="section-rail"><span>03 / MISSION LOG</span><i/></div>
   <div className="archive-heading"><p className="panel-kicker">REAL BUILDS · REAL LINKS</p><h2>BUILT IN<br/><em>THIS REALITY.</em></h2><p className="panel-lead">Selected software, AI and technical experiments. The details are right here on the page—no popups or hidden archive panels.</p></div>
   <div className="project-toolbar"><div className="project-filters">{['All','Full-stack','AI','Browser','Machine','Data'].map(f=><button className={filter===f?'filter-active':''} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search mission archive..." aria-label="Search projects"/></div>
   <div className="mission-list">{shown.map(p=><article className="mission" key={p.title}><div className="mission-number">{p.symbol}</div><div className="mission-copy"><small>{p.type}</small><h3>{p.title}</h3><p>{p.desc}</p><div className="mission-tags">{p.stack.map(tag=><span key={tag}>{tag}</span>)}</div>{p.metric&&<b className="mission-metric">{p.metric}</b>}</div><div className="mission-links">{p.github&&<a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} source`}><Github size={17}/></a>}{p.live&&<a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`}><ExternalLink size={17}/></a>}</div></article>)}</div>
  </section>
  <section className="archive-section" id="section-journey">
   <div className="section-rail"><span>04 / CHRONICLES</span><i/></div>
   <div className="archive-heading"><p className="panel-kicker">MILESTONES & EXPERIENCE</p><h2>EVERY BUILD<br/><em>LEAVES A TRACE.</em></h2><p className="panel-lead">A running record of learning, technical challenges and participation experiences.</p></div>
   <div className="chronicle">{milestones.map((m,i)=><article className="chronicle-item" key={m.title}><div className="chronicle-marker">{String(i+1).padStart(2,'0')}</div><div><div className="chronicle-meta"><span>{m.kind}</span><time>{m.year}</time></div><h3>{m.title}</h3><p>{m.detail}</p></div></article>)}</div>
   <article className="experience-strip"><div><span>INTERNSHIP / JUL — SEP 2026</span><h3>Generative AI Engineer Intern</h3><p>Blackbucks Education Pvt. Ltd. · 8-week internship with practical exposure to Generative AI, prompt engineering and structured technical assignments.</p></div><span className="experience-mark">GEN·AI</span></article>
   <div className="profile-links"><a href={links.unstop} target="_blank" rel="noreferrer"><Trophy size={17}/> UNSTOP PROFILE <ArrowUpRight size={14}/></a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ArrowUpRight size={14}/></a></div>
  </section>
  <section className="archive-section" id="section-contact">
   <div className="section-rail"><span>05 / OPEN CHANNEL</span><i/></div>
   <div className="archive-heading"><p className="panel-kicker">TRANSMISSION / CONTACT</p><h2>LET'S BUILD<br/><em>SOMETHING REAL.</em></h2><p className="panel-lead">Have an opportunity, a useful idea or a challenging problem? Reach out through one of the channels below.</p></div>
   <div className="contact-address"><span>DIRECT CHANNEL</span><b>{links.email}</b><button onClick={copyEmail}>{copied?'COPIED':'COPY ADDRESS'} <ChevronRight size={14}/></button></div>
   <div className="contact-routes"><a href={`mailto:${links.email}?subject=${encodeURIComponent('Portfolio contact — Anurag Sharma')}`}><Mail size={18}/><span><b>EMAIL</b><small>Open your mail app</small></span><ArrowUpRight size={16}/></a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/><span><b>LINKEDIN</b><small>Professional network</small></span><ArrowUpRight size={16}/></a><a href={links.github} target="_blank" rel="noreferrer"><Github size={18}/><span><b>GITHUB</b><small>Source code & projects</small></span><ArrowUpRight size={16}/></a><a href={links.unstop} target="_blank" rel="noreferrer"><Trophy size={18}/><span><b>UNSTOP</b><small>Challenges & participation</small></span><ArrowUpRight size={16}/></a></div>
  </section>
 </div>
 <AnimatePresence>{identityWarning&&<motion.div className="identity-warning-backdrop" role="presentation" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setIdentityWarning(false)}}><motion.section className="identity-warning-card" role="dialog" aria-modal="true" aria-labelledby="identity-warning-title" initial={{opacity:0,y:18,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:10,scale:.98}} transition={{duration:.22}}><div className="warning-sigil"><Shield size={25}/></div><p className="warning-kicker">IDENTITY PROTOCOL / CONFIRMATION REQUIRED</p><h2 id="identity-warning-title">REVEAL THE PERSON<br/><em>BEHIND THE MASK?</em></h2><p>This will replace the selected hero mask with your unmasked coding avatar. Your selected universe theme will remain active.</p><div className="warning-actions"><button className="warning-cancel" onClick={()=>setIdentityWarning(false)}>KEEP MASK ON</button><button className="warning-confirm" onClick={()=>{setRevealIdentity(true);setIdentityWarning(false)}}>REVEAL IDENTITY <ArrowUpRight size={15}/></button></div></motion.section></motion.div>}</AnimatePresence>
 <button className={`sound-toggle ${soundOn?'sound-playing':''}`} onClick={toggleThemeMusic} title={soundOn?"Mute Avengers theme":"Unmute Avengers theme"} aria-label={soundOn?"Mute Avengers theme":"Unmute Avengers theme"}>{soundOn?<Volume2 size={16}/>:<VolumeX size={16}/>}<span>{soundOn?'MUTE THEME':'UNMUTE THEME'}</span></button>
 </div>
}
export default App;






