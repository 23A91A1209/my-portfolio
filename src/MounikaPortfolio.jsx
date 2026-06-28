import { useState, useEffect, useRef } from "react";
import profilePic from "./assets/Profile.jpeg";

const NAV_LINKS = ["About","Skills","Projects","Experience","Certifications","Contact"];

const SKILLS = {
  "Languages":       { icon:"💻", color:"#818CF8", items:["C++","Java","Python"] },
  "Frontend":        { icon:"🎨", color:"#38BDF8", items:["React.js","HTML5","CSS3","Bootstrap"] },
  "Backend":         { icon:"⚙️",  color:"#4ADE80", items:["Node.js","Express.js"] },
  "Database":        { icon:"🗄️", color:"#FBBF24", items:["MongoDB","SQL"] },
  "Tools":           { icon:"🛠️", color:"#F472B6", items:["Git","GitHub","VS Code","Docker"] },
  "CS Fundamentals": { icon:"🧠", color:"#A78BFA", items:["OOPs","DSA","Networking"] },
};

const PROJECTS = [
  {
    name:"MailOra",
    period:"Mar 2026 – Apr 2026",
    tag:"Latest",
    tagColor:"#818CF8",
    desc:"An intelligent web platform that automatically detects and organizes career opportunities from user emails — jobs, internships, hackathons, and interviews.",
    points:[
      "Automated deadline extraction and reminder notifications to prevent missed applications.",
      "Built a clean, responsive dashboard with real-time job recommendations via external APIs.",
    ],
    stack:["React.js","Node.js","Express","MongoDB","SerpAPI"],
    github:"https://github.com/23A91A1209",
    icon:"📬",
  },
  {
    name:"SkillHance",
    period:"Mar 2025 – Apr 2025",
    tag:"Featured",
    tagColor:"#38BDF8",
    desc:"A web platform helping engineering students with curated resources on academic branches, programming fundamentals, and career pathways.",
    points:[
      "Interactive learning modules including subject-wise content, quizzes, and study-abroad guidance.",
      "Responsive, accessible UI using React.js following modern frontend best practices.",
    ],
    stack:["React.js","HTML","CSS"],
    github:"https://github.com/23A91A1209",
    icon:"🎓",
  },
];

const CERTS = [
  { name:"Oracle Certified Foundations Associate (Java)", org:"Oracle",            year:"2025", color:"#F97316", icon:"☕" },
  { name:"MongoDB Developer Certification",               org:"MongoDB",            year:"2026", color:"#22C55E", icon:"🍃" },
  { name:"GitHub Foundations",                           org:"GitHub",             year:"2026", color:"#A78BFA", icon:"🐙" },
  { name:"Oracle Database Foundations (SQL)",            org:"Oracle",             year:"2025", color:"#F97316", icon:"🗄️" },
  { name:"HTML & CSS IT Specialist",                     org:"Certiport / Pearson",year:"2024", color:"#60A5FA", icon:"🌐" },
  { name:"RedHat Administration RHCSA",                  org:"RedHat",             year:"2025", color:"#F87171", icon:"🐧" },
];

const stackColors = {
  "React.js":"#38BDF8","Node.js":"#4ADE80","Express":"#94A3B8",
  "MongoDB":"#4ADE80","SerpAPI":"#A78BFA","HTML":"#FB923C",
  "CSS":"#60A5FA","HTML5":"#FB923C","CSS3":"#60A5FA",
  "Bootstrap":"#C084FC","Git":"#FB923C","GitHub":"#A78BFA",
};

const C = {
  bg0:"#040408",
  bg1:"#07070d",
  card:"rgba(255,255,255,0.028)",
  bdr:"rgba(255,255,255,0.07)",
  txt:"rgba(255,255,255,0.52)",
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Inter',sans-serif;background:${C.bg1};color:#fff;overflow-x:hidden}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:${C.bg0}}
::-webkit-scrollbar-thumb{background:rgba(99,102,241,.45);border-radius:99px}

@keyframes blink {0%,100%{opacity:1}50%{opacity:0}}
@keyframes gpulse{0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,.65)}55%{box-shadow:0 0 0 7px rgba(74,222,128,0)}}
@keyframes bob   {0%,100%{transform:translateY(0)}50%{transform:translateY(-11px)}}
@keyframes o1    {0%,100%{transform:translate(0,0)}50%{transform:translate(22px,-16px)}}
@keyframes o2    {0%,100%{transform:translate(0,0)}50%{transform:translate(-16px,20px)}}
@keyframes spin  {to{transform:rotate(360deg)}}

.nb:hover{background:rgba(99,102,241,.12)!important;color:#818CF8!important}
.cl{transition:transform .24s,box-shadow .24s,border-color .24s}
.cl:hover{transform:translateY(-4px);box-shadow:0 16px 44px rgba(99,102,241,.14);border-color:rgba(99,102,241,.3)!important}
.sl{transition:transform .2s,border-color .2s,box-shadow .2s}
.sl:hover{transform:translateY(-3px);border-color:rgba(99,102,241,.35)!important;box-shadow:0 8px 26px rgba(99,102,241,.1)}
.chip{transition:transform .17s,box-shadow .17s;cursor:default}
.chip:hover{transform:translateY(-2px) scale(1.06)}
.bp{transition:opacity .2s,transform .2s,box-shadow .2s}
.bp:hover{opacity:.85;transform:translateY(-2px);box-shadow:0 8px 26px rgba(99,102,241,.38)}
.bg_{transition:background .2s,transform .2s,border-color .2s}
.bg_:hover{background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.2)!important;transform:translateY(-2px)}
.sc{transition:background .2s,color .2s,border-color .2s}
.sc:hover{background:rgba(99,102,241,.1)!important;color:#818CF8!important;border-color:rgba(99,102,241,.3)!important}

.skcard{transition:transform .22s,box-shadow .22s,border-color .22s}
.skcard:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(99,102,241,.14);border-color:rgba(99,102,241,.28)!important}

.pjcard{transition:transform .24s,box-shadow .24s,border-color .24s}
.pjcard:hover{transform:translateY(-5px);box-shadow:0 18px 48px rgba(99,102,241,.16);border-color:rgba(99,102,241,.3)!important}

.ci{
  width:100%;background:rgba(255,255,255,.032)!important;
  border:1px solid rgba(255,255,255,.09)!important;color:#fff!important;
  border-radius:10px;padding:13px 16px;font-size:14px;
  font-family:Inter,sans-serif;outline:none;transition:border-color .2s,background .2s;
}
.ci:focus{border-color:rgba(99,102,241,.55)!important;background:rgba(99,102,241,.035)!important}
.ci::placeholder{color:rgba(255,255,255,.22)}

@media(max-width:860px){
  .dnav{display:none!important}
  .mbtn{display:flex!important}
  .hrow{flex-direction:column!important;align-items:center!important;gap:36px!important}
  .htxt{align-items:center!important;text-align:center!important;width:100%!important;max-width:100%!important}
  .hcta{justify-content:center!important}
  .hstat{justify-content:center!important}
  .skgrid{grid-template-columns:repeat(2,1fr)!important}
  .pjgrid{grid-template-columns:1fr!important}
  .ctgrid{grid-template-columns:1fr!important}
}
@media(max-width:500px){
  .skgrid{grid-template-columns:1fr!important}
}
@media(min-width:861px){
  .mbtn{display:none!important}
  .mdd{display:none!important}
}
`;

/* ── hooks ── */
function useScrollSpy(){
  const[a,setA]=useState("About");
  useEffect(()=>{
    const els=NAV_LINKS.map(l=>document.getElementById(l.toLowerCase())).filter(Boolean);
    const ob=new IntersectionObserver(
      es=>es.forEach(e=>{if(e.isIntersecting){const l=NAV_LINKS.find(l=>l.toLowerCase()===e.target.id);if(l)setA(l);}}),
      {rootMargin:"-40% 0px -55% 0px"}
    );
    els.forEach(el=>ob.observe(el));
    return()=>ob.disconnect();
  },[]);
  return[a,setA];
}

function useTyping(words,spd=80,pause=2100){
  const[txt,setTxt]=useState("");
  const r=useRef({wi:0,ci:0,del:false,tm:null});
  useEffect(()=>{
    function tick(){
      const s=r.current,w=words[s.wi];
      if(!s.del){
        s.ci++;setTxt(w.slice(0,s.ci));
        if(s.ci===w.length){s.tm=setTimeout(()=>{s.del=true;tick();},pause);return;}
      }else{
        s.ci--;setTxt(w.slice(0,s.ci));
        if(s.ci===0){s.del=false;s.wi=(s.wi+1)%words.length;}
      }
      s.tm=setTimeout(tick,s.del?spd/2:spd);
    }
    r.current.tm=setTimeout(tick,spd);
    return()=>clearTimeout(r.current.tm);
  },[]);// eslint-disable-line
  return txt;
}

function FadeIn({children,delay=0,style={}}){
  const ref=useRef(null);const[v,setV]=useState(false);
  useEffect(()=>{
    const ob=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);ob.disconnect();}},{threshold:.07});
    if(ref.current)ob.observe(ref.current);
    return()=>ob.disconnect();
  },[]);
  return(
    <div ref={ref} style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(22px)",
      transition:`opacity .6s ease ${delay}s,transform .6s ease ${delay}s`,...style}}>
      {children}
    </div>
  );
}

function StackBadge({tech}){
  const c=stackColors[tech]||"#818CF8";
  return(
    <span className="chip" style={{
      background:c+"14",color:c,border:`1px solid ${c}30`,
      borderRadius:20,padding:"4px 13px",fontSize:12,fontWeight:600,
    }}>{tech}</span>
  );
}

function Tag({label,color}){
  return(
    <span style={{
      background:color+"1a",color,border:`1px solid ${color}40`,
      borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700,letterSpacing:.5,
    }}>{label}</span>
  );
}

function SectionHead({eyebrow,title}){
  return(
    <FadeIn>
      <p style={{color:"#818CF8",fontWeight:700,fontSize:11,letterSpacing:3.5,textTransform:"uppercase",margin:"0 0 10px"}}>{eyebrow}</p>
      <h2 style={{color:"#fff",fontSize:"clamp(26px,4vw,40px)",fontWeight:900,margin:"0 0 48px",letterSpacing:-1.1}}>{title}</h2>
    </FadeIn>
  );
}

/* ════════ NAVBAR ════════ */
function Navbar({active,setActive}){
  const[open,setOpen]=useState(false);
  const[sc,setSc]=useState(false);
  useEffect(()=>{
    const fn=()=>setSc(window.scrollY>20);
    window.addEventListener("scroll",fn);
    return()=>window.removeEventListener("scroll",fn);
  },[]);
  const go=l=>{setActive(l);setOpen(false);document.getElementById(l.toLowerCase())?.scrollIntoView({behavior:"smooth"});};
  return(
    <>
      <style>{CSS}</style>
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:300,
        background:sc?"rgba(4,4,8,.97)":"rgba(4,4,8,.72)",
        backdropFilter:"blur(22px)",
        borderBottom:sc?"1px solid rgba(99,102,241,.2)":"1px solid rgba(255,255,255,.05)",
        padding:"0 max(20px,calc((100% - 1140px)/2))",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        height:64,transition:"all .3s",
      }}>
        <span style={{fontWeight:900,fontSize:22,letterSpacing:-1}}><span style={{color:"#818CF8"}}>.</span></span>
        <div className="dnav" style={{display:"flex",gap:2}}>
          {NAV_LINKS.map(l=>(
            <button key={l} className="nb" onClick={()=>go(l)} style={{
              background:active===l?"rgba(99,102,241,.14)":"transparent",
              color:active===l?"#818CF8":"rgba(255,255,255,.5)",
              border:"none",cursor:"pointer",padding:"7px 14px",
              borderRadius:8,fontSize:13.5,fontWeight:active===l?700:500,fontFamily:"Inter,sans-serif",
            }}>{l}</button>
          ))}
        </div>
        <button className="mbtn" onClick={()=>setOpen(o=>!o)} style={{
          background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",
          color:"#fff",cursor:"pointer",padding:"8px 14px",borderRadius:8,
          fontSize:18,display:"none",alignItems:"center",
        }}>{open?"✕":"☰"}</button>
      </nav>
      {open&&(
        <div className="mdd" style={{
          position:"fixed",top:64,left:0,right:0,zIndex:299,
          background:"rgba(4,4,8,.99)",borderBottom:"1px solid rgba(255,255,255,.07)",
          padding:"10px 20px 16px",
        }}>
          {NAV_LINKS.map(l=>(
            <button key={l} onClick={()=>go(l)} style={{
              display:"block",width:"100%",textAlign:"left",
              background:active===l?"rgba(99,102,241,.1)":"transparent",
              color:active===l?"#818CF8":"rgba(255,255,255,.68)",
              border:"none",cursor:"pointer",padding:"13px 16px",
              borderRadius:8,fontSize:15,fontWeight:500,fontFamily:"Inter,sans-serif",marginBottom:3,
            }}>{l}</button>
          ))}
        </div>
      )}
    </>
  );
}

/* ════════ HERO ════════ */
function Hero(){
  const typed=useTyping(["Frontend Developer","Full-Stack Engineer","React Specialist","DSA Problem Solver","Open to Internships"]);
  return(
    <section id="about" style={{
      minHeight:"100vh",display:"flex",alignItems:"center",
      padding:"100px max(24px,calc((100% - 1100px)/2)) 80px",
      background:C.bg1,position:"relative",overflow:"hidden",
    }}>
      <div style={{position:"absolute",top:"14%",right:"4%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(99,102,241,.09) 0%,transparent 70%)",pointerEvents:"none",animation:"o1 10s ease-in-out infinite"}}/>
      <div style={{position:"absolute",bottom:"12%",left:"2%",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(168,85,247,.07) 0%,transparent 70%)",pointerEvents:"none",animation:"o2 13s ease-in-out infinite"}}/>

      <div className="hrow" style={{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        gap:56,
        width:"100%",
        position:"relative",
      }}>

        {/* photo — FadeIn carries flexShrink:0 so the wrapper itself is constrained */}
        <FadeIn delay={.06} style={{flexShrink:0,marginLeft:"4%"}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:16}}>
            <div style={{position:"relative",width:"clamp(180px,20vw,240px)",height:"clamp(180px,20vw,240px)"}}>
              <div style={{
                position:"absolute",inset:-10,borderRadius:"50%",
                background:"conic-gradient(from 0deg,#6366F1,#A855F7,#EC4899,#6366F1)",
                animation:"spin 7s linear infinite",opacity:.28,filter:"blur(5px)",
              }}/>
              <div style={{
                position:"relative",width:"100%",height:"100%",
                borderRadius:"50%",overflow:"hidden",
                border:"2.5px solid rgba(99,102,241,.5)",
                boxShadow:"0 0 0 8px rgba(99,102,241,.07),0 0 55px rgba(99,102,241,.17)",
                animation:"bob 6s ease-in-out infinite",
              }}>
                <img src={profilePic} alt="Mounika" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
              </div>
            </div>
            <div style={{background:"rgba(99,102,241,.08)",border:"1px solid rgba(99,102,241,.2)",borderRadius:10,padding:"9px 20px",textAlign:"center"}}>
              <p style={{color:"#a5b4fc",fontWeight:700,fontSize:13,margin:0}}>Aditya University</p>
              <p style={{color:"rgba(255,255,255,.32)",fontSize:11,margin:"3px 0 0"}}>B.Tech IT · 2027</p>
            </div>
          </div>
        </FadeIn>

        {/* text — flex:1 so it grows into remaining space; minWidth:0 prevents overflow */}
        <div className="htxt" style={{
          display:"flex",
          flexDirection:"column",
          alignItems:"flex-start",
          flex:1,
          minWidth:0,
          maxWidth:520,
        }}>
          <FadeIn delay={.1}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(74,222,128,.07)",border:"1px solid rgba(74,222,128,.27)",borderRadius:99,padding:"5px 16px",marginBottom:22}}>
              <span style={{width:7,height:7,borderRadius:"50%",background:"#4ADE80",flexShrink:0,animation:"gpulse 2.2s infinite"}}/>
              <span style={{color:"#86efac",fontSize:12.5,fontWeight:600,whiteSpace:"nowrap"}}>Available for Opportunities</span>
            </div>
          </FadeIn>
          <FadeIn delay={.16}>
            <h1 style={{fontSize:"clamp(32px,4.8vw,60px)",fontWeight:900,lineHeight:1.06,margin:"0 0 10px",letterSpacing:-2}}>
              Chilakapati<br/>
              <span style={{background:"linear-gradient(90deg,#818CF8,#C084FC,#F472B6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Mounika</span>
            </h1>
          </FadeIn>
          <FadeIn delay={.22}>
            <div style={{fontSize:"clamp(15px,1.9vw,19px)",color:"#818CF8",fontWeight:700,margin:"0 0 18px",minHeight:26}}>
              {typed}<span style={{borderRight:"2px solid #818CF8",marginLeft:1,animation:"blink 1s step-end infinite"}}/>
            </div>
          </FadeIn>
          <FadeIn delay={0.28}>
            <p style={{
              fontSize:"clamp(13px,1.3vw,15px)",
              color:C.txt,
              lineHeight:1.9,
              margin:"0 0 30px",
              maxWidth:460,
            }}>
              Pursuing a <span style={{color:"#a5b4fc",fontWeight:600}}>B.Tech in Information Technology</span> ·
              Enthusiastic <span style={{color:"#4ADE80",fontWeight:700}}>Full-Stack Developer</span> with practical
              experience in designing responsive user interfaces and developing scalable backend applications · Passionate
              about solving problems through <span style={{color:"#FBBF24",fontWeight:700}}>Data Structures & Algorithms</span>.
            </p>
          </FadeIn>
          <FadeIn delay={.34}>
            <div className="hcta" style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:34}}>
              <a href="mailto:chilakapatimouni8052@gmail.com" className="bp" style={{background:"linear-gradient(135deg,#6366F1,#A855F7)",color:"#fff",padding:"11px 24px",borderRadius:10,textDecoration:"none",fontWeight:700,fontSize:14}}>✉ Get in Touch</a>
              <a href="https://github.com/23A91A1209" target="_blank" rel="noreferrer" className="bg_" style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.12)",color:"rgba(255,255,255,.85)",padding:"11px 24px",borderRadius:10,textDecoration:"none",fontWeight:600,fontSize:14}}>⚡ GitHub</a>
              <a href="https://linkedin.com/in/chilakapati-mounika" target="_blank" rel="noreferrer" className="bg_" style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.12)",color:"rgba(255,255,255,.85)",padding:"11px 24px",borderRadius:10,textDecoration:"none",fontWeight:600,fontSize:14}}>💼 LinkedIn</a>
            </div>
          </FadeIn>
          <FadeIn delay={.4}>
            <div className="hstat" style={{display:"flex",gap:22,flexWrap:"wrap"}}>
              {[{val:"8.89",label:"CGPA",color:"#4ADE80"},{val:"500+",label:"LeetCode",color:"#FBBF24"},{val:"6",label:"Certifications",color:"#818CF8"},{val:"2+",label:"Projects",color:"#F472B6"}].map(s=>(
                <div key={s.label} style={{borderLeft:`2px solid ${s.color}42`,paddingLeft:12}}>
                  <p style={{color:s.color,fontSize:"clamp(18px,2.1vw,24px)",fontWeight:900,margin:0}}>{s.val}</p>
                  <p style={{color:"rgba(255,255,255,.32)",fontSize:11,margin:"2px 0 0"}}>{s.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ════════ SKILLS ════════ */
function Skills(){
  return(
    <section id="skills" style={{padding:"100px max(24px,calc((100% - 1140px)/2))",background:C.bg0}}>
      <SectionHead eyebrow="Technical Arsenal" title="Skills & Technologies"/>
      <div className="skgrid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
        {Object.entries(SKILLS).map(([cat,{icon,color,items}],i)=>(
          <FadeIn key={cat} delay={i*0.07}>
            <div className="skcard" style={{
              background:C.card,border:`1px solid ${C.bdr}`,
              borderRadius:16,padding:"22px 20px",height:"100%",
            }}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{
                  width:38,height:38,borderRadius:9,flexShrink:0,
                  background:color+"14",border:`1px solid ${color}28`,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,
                }}>{icon}</div>
                <p style={{color:color,fontWeight:700,fontSize:13,margin:0,letterSpacing:.3}}>{cat}</p>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {items.map(s=>(
                  <span key={s} className="chip" style={{
                    background:color+"12",color,
                    border:`1px solid ${color}26`,
                    borderRadius:8,padding:"6px 14px",
                    fontSize:13,fontWeight:600,
                  }}>{s}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
      <FadeIn delay={.3}>
        <div style={{
          background:"linear-gradient(135deg,rgba(251,191,36,.06),rgba(251,191,36,.015))",
          border:"1px solid rgba(251,191,36,.2)",borderRadius:13,
          padding:"18px 24px",display:"flex",alignItems:"center",gap:16,flexWrap:"wrap",
        }}>
          <span style={{fontSize:36}}>🏆</span>
          <div style={{flex:1,minWidth:160}}>
            <p style={{color:"#FBBF24",fontWeight:800,fontSize:16,margin:"0 0 3px"}}>500+ LeetCode Problems Solved</p>
            <p style={{color:"rgba(255,255,255,.38)",fontSize:13,margin:0}}>Java & C++ · Strong DSA & algorithmic thinking</p>
          </div>
          <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="bp" style={{
            background:"rgba(251,191,36,.1)",border:"1px solid rgba(251,191,36,.28)",
            color:"#FBBF24",padding:"8px 18px",borderRadius:9,
            textDecoration:"none",fontWeight:700,fontSize:13,whiteSpace:"nowrap",
          }}>View Profile →</a>
        </div>
      </FadeIn>
    </section>
  );
}

/* ════════ PROJECTS ════════ */
function Projects(){
  return(
    <section id="projects" style={{padding:"100px max(24px,calc((100% - 1140px)/2))",background:C.bg1}}>
      <SectionHead eyebrow="Portfolio" title="Featured Projects"/>
      <div className="pjgrid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,460px),1fr))",gap:22}}>
        {PROJECTS.map((p,i)=>(
          <FadeIn key={p.name} delay={i*.12}>
            <div className="pjcard" style={{
              background:C.card,border:`1px solid ${C.bdr}`,
              borderRadius:20,padding:"28px",height:"100%",
              display:"flex",flexDirection:"column",gap:16,
            }}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10}}>
                <div style={{display:"flex",alignItems:"center",gap:14}}>
                  <div style={{
                    width:52,height:52,borderRadius:14,flexShrink:0,
                    background:"rgba(99,102,241,.1)",border:"1px solid rgba(99,102,241,.22)",
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,
                  }}>{p.icon}</div>
                  <div>
                    <h3 style={{color:"#fff",fontWeight:800,fontSize:20,margin:0,letterSpacing:-.3}}>{p.name}</h3>
                    <p style={{color:"rgba(255,255,255,.32)",fontSize:12,margin:"3px 0 0"}}>{p.period}</p>
                  </div>
                </div>
                <Tag label={p.tag} color={p.tagColor}/>
              </div>
              <p style={{color:"rgba(255,255,255,.55)",fontSize:14,lineHeight:1.8,margin:0}}>{p.desc}</p>
              <ul style={{paddingLeft:18,margin:0,display:"flex",flexDirection:"column",gap:6}}>
                {p.points.map((pt,j)=>(
                  <li key={j} style={{color:"rgba(255,255,255,.4)",fontSize:13,lineHeight:1.72}}>{pt}</li>
                ))}
              </ul>
              <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                {p.stack.map(t=><StackBadge key={t} tech={t}/>)}
              </div>
              <div style={{borderTop:`1px solid ${C.bdr}`,paddingTop:16,marginTop:"auto"}}>
                <a href={p.github} target="_blank" rel="noreferrer" style={{
                  color:"#818CF8",fontWeight:700,fontSize:14,textDecoration:"none",
                  display:"inline-flex",alignItems:"center",gap:6,
                }}>⚡ View on GitHub →</a>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ════════ EXPERIENCE ════════ */
function Experience(){
  return(
    <section id="experience" style={{padding:"100px max(24px,calc((100% - 1140px)/2))",background:C.bg0}}>
      <SectionHead eyebrow="Work History" title="Experience"/>
      <div style={{position:"relative",paddingLeft:32,borderLeft:"2px solid rgba(99,102,241,.18)"}}>
        <div style={{position:"absolute",left:-9,top:10,width:16,height:16,borderRadius:"50%",background:"#6366F1",border:`3px solid ${C.bg0}`,boxShadow:"0 0 0 5px rgba(99,102,241,.18)"}}/>
        <FadeIn delay={.1}>
          <div className="cl" style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:18,overflow:"hidden"}}>
            <div style={{height:3,background:"linear-gradient(90deg,#6366F1,#A855F7,#EC4899)"}}/>
            <div style={{padding:"24px 28px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10,marginBottom:12}}>
                <div>
                  <h3 style={{color:"#fff",fontWeight:800,fontSize:"clamp(17px,2.4vw,21px)",margin:0}}>Frontend Developer</h3>
                  <p style={{color:"#818CF8",fontWeight:600,fontSize:14,margin:"5px 0 0"}}>Technical Hub · Aditya University</p>
                </div>
                <span style={{background:"rgba(74,222,128,.07)",border:"1px solid rgba(74,222,128,.25)",color:"#4ADE80",borderRadius:8,padding:"5px 13px",fontSize:12,fontWeight:700,whiteSpace:"nowrap"}}>May 2025 – July 2025</span>
              </div>
              <span style={{display:"inline-flex",alignItems:"center",gap:6,marginBottom:18,background:"rgba(99,102,241,.07)",border:"1px solid rgba(99,102,241,.16)",borderRadius:6,padding:"2px 10px"}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"#4ADE80",display:"inline-block"}}/>
                <span style={{color:"rgba(255,255,255,.36)",fontSize:11}}>Internship</span>
              </span>
              <ul style={{paddingLeft:17,margin:"0 0 20px"}}>
                {[
                  <span>Built <strong style={{color:"#c7d2fe"}}>SkillHance</strong> — a web app delivering structured academic, programming & career resources for engineering students.</span>,
                  "Developed fully responsive interfaces using React, HTML, and CSS with accessibility and performance best practices.",
                  "Collaborated with mentors & peers using Git version control and agile deployment workflows.",
                ].map((item,i)=>(
                  <li key={i} style={{color:"rgba(255,255,255,.54)",fontSize:14,lineHeight:1.85,marginBottom:8}}>{item}</li>
                ))}
              </ul>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {["React","HTML","CSS","Git","GitHub"].map(t=><StackBadge key={t} tech={t}/>)}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ════════ CERTIFICATIONS ════════ */
function Certifications(){
  return(
    <section id="certifications" style={{padding:"100px max(24px,calc((100% - 1140px)/2))",background:C.bg1}}>
      <SectionHead eyebrow="Credentials" title="Certifications"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:11}}>
        {CERTS.map((c,i)=>(
          <FadeIn key={c.name} delay={i*.07}>
            <div className="sl" style={{
              background:C.card,border:`1px solid ${C.bdr}`,
              borderRadius:12,padding:"16px 18px",
              display:"flex",alignItems:"center",gap:13,
              borderLeft:`3px solid ${c.color}`,
            }}>
              <div style={{width:44,height:44,borderRadius:10,flexShrink:0,background:c.color+"14",border:`1px solid ${c.color}26`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:21}}>{c.icon}</div>
              <div style={{minWidth:0}}>
                <p style={{color:"#dde4ff",fontWeight:600,fontSize:13,margin:0,lineHeight:1.35}}>{c.name}</p>
                <p style={{color:"rgba(255,255,255,.32)",fontSize:11.5,margin:"4px 0 0"}}>{c.org} · <span style={{color:c.color,fontWeight:700}}>{c.year}</span></p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ════════ CONTACT ════════ */
function Contact(){
  const[form,setForm]=useState({name:"",email:"",message:""});
  const[sent,setSent]=useState(false);
  const[busy,setBusy]=useState(false);
  const submit=e=>{
    e.preventDefault();setBusy(true);
    const{name,email,message}=form;
    const sub=encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body=encodeURIComponent(`Hi Mounika,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.open(`mailto:chilakapatimouni8052@gmail.com?subject=${sub}&body=${body}`);
    setTimeout(()=>{setSent(true);setBusy(false);setForm({name:"",email:"",message:""});},500);
    setTimeout(()=>setSent(false),5000);
  };
  return(
    <section id="contact" style={{padding:"100px max(24px,calc((100% - 1140px)/2)) 120px",background:C.bg0}}>
      <SectionHead eyebrow="Let's Connect" title="Ready to Collaborate"/>
      <p style={{color:C.txt,fontSize:15,lineHeight:1.85,margin:"-36px 0 50px",maxWidth:460}}>
        Actively seeking internships & full-time roles in frontend & full-stack development. Drop a message — I reply within 24 hours!
      </p>
      <div className="ctgrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:36}}>
        <FadeIn delay={.08}>
          <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:15}}>
            {[{label:"Your Name",key:"name",type:"text",ph:"Mounika"},{label:"Email Address",key:"email",type:"email",ph:"xyzz@company.com"}].map(f=>(
              <div key={f.key}>
                <label style={{color:"rgba(255,255,255,.4)",fontSize:11,fontWeight:700,display:"block",marginBottom:6,letterSpacing:.6,textTransform:"uppercase"}}>{f.label}</label>
                <input className="ci" required type={f.type} placeholder={f.ph} value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))}/>
              </div>
            ))}
            <div>
              <label style={{color:"rgba(255,255,255,.4)",fontSize:11,fontWeight:700,display:"block",marginBottom:6,letterSpacing:.6,textTransform:"uppercase"}}>Message</label>
              <textarea className="ci" required rows={5} placeholder="Hi Mounika, I'd love to discuss an opportunity..." value={form.message} onChange={e=>setForm(p=>({...p,message:e.target.value}))} style={{resize:"vertical"}}/>
            </div>
            <button type="submit" className="bp" disabled={busy} style={{
              background:sent?"linear-gradient(135deg,#15803D,#4ADE80)":"linear-gradient(135deg,#6366F1,#A855F7)",
              color:"#fff",padding:"13px",borderRadius:10,border:"none",
              cursor:busy?"wait":"pointer",fontWeight:700,fontSize:15,fontFamily:"Inter,sans-serif",transition:"background .3s",
            }}>{sent?"✓ Message Sent!":busy?"Sending…":"Send Message →"}</button>
          </form>
        </FadeIn>
        <FadeIn delay={.16}>
          <div style={{display:"flex",flexDirection:"column",gap:15}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
              {[{val:"8.89",label:"CGPA",sub:"Aditya University",color:"#4ADE80"},{val:"500+",label:"DSA Problems",sub:"LeetCode",color:"#FBBF24"},{val:"6",label:"Certifications",sub:"Industry Verified",color:"#818CF8"},{val:"2027",label:"Graduating",sub:"B.Tech IT",color:"#F472B6"}].map(s=>(
                <div key={s.label} style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:12,padding:"16px 12px",textAlign:"center"}}>
                  <p style={{color:s.color,fontSize:"clamp(20px,2vw,24px)",fontWeight:900,margin:0}}>{s.val}</p>
                  <p style={{color:"#fff",fontWeight:700,fontSize:11,margin:"4px 0 2px"}}>{s.label}</p>
                  <p style={{color:"rgba(255,255,255,.28)",fontSize:10,margin:0}}>{s.sub}</p>
                </div>
              ))}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {[
                {icon:"✉", text:"chilakapatimouni8052@gmail.com",     href:"mailto:chilakapatimouni8052@gmail.com"},
                {icon:"⚡",text:"github.com/23A91A1209",              href:"https://github.com/23A91A1209"},
                {icon:"💼",text:"linkedin.com/in/chilakapati-mounika",href:"https://linkedin.com/in/chilakapati-mounika"},
                {icon:"📞",text:"+91 9849742367",                     href:"tel:+919849742367"},
              ].map(s=>(
                <a key={s.text} href={s.href} target={s.href.startsWith("http")?"_blank":undefined} rel="noreferrer" className="sc" style={{background:C.card,border:`1px solid ${C.bdr}`,color:"rgba(255,255,255,.52)",borderRadius:9,padding:"11px 14px",textDecoration:"none",fontSize:13,display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontSize:16,flexShrink:0}}>{s.icon}</span>
                  <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.text}</span>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ════════ ROOT ════════ */
export default function Portfolio(){
  const[active,setActive]=useScrollSpy();
  return(
    <div style={{fontFamily:"Inter,-apple-system,sans-serif",background:C.bg0,minHeight:"100vh"}}>
      <Navbar active={active} setActive={setActive}/>
      <Hero/>
      <Skills/>
      <Projects/>
      <Experience/>
      <Certifications/>
      <Contact/>
      <footer style={{textAlign:"center",padding:"22px",background:C.bg0,borderTop:`1px solid ${C.bdr}`,color:"rgba(255,255,255,.17)",fontSize:12}}>
        © 2026 Chilakapati Mounika · Crafted with ❤️ in React
      </footer>
    </div>
  );
}
