import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence } from 'framer-motion'
import './style.css'

const Motion = motion
function Panda({ mood = 'happy' }) {
  const sad = mood === 'sad', shy = mood === 'shy', surprised = mood === 'surprised', excited = mood === 'excited', curious = mood === 'curious'
  return <Motion.div className={'panda panda-' + mood} animate={{ y: [0,-10,0], rotate: [0,1.5,0,-1.5,0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
    <svg viewBox="0 0 300 330" role="img" aria-label={`${mood} cartoon panda`}>
      <ellipse cx="151" cy="310" rx="94" ry="12" fill="#dccee6" opacity=".45"/>
      <ellipse cx="96" cy="266" rx="28" ry="48" fill="#17151c" transform="rotate(10 96 266)"/><ellipse cx="205" cy="266" rx="28" ry="48" fill="#17151c" transform="rotate(-10 205 266)"/>
      <ellipse cx="150" cy="218" rx="88" ry="79" fill="#17151c"/><ellipse cx="150" cy="214" rx="71" ry="62" fill="white"/>
      <ellipse cx={excited ? "55" : shy ? "105" : "66"} cy={excited ? "175" : shy ? "215" : "204"} rx="23" ry="63" fill="#17151c" transform={excited ? "rotate(135 55 175)" : shy ? "rotate(-40 105 215)" : "rotate(36 66 204)"}/><ellipse cx={excited ? "245" : shy ? "195" : "235"} cy={excited ? "175" : shy ? "215" : "204"} rx="23" ry="63" fill="#17151c" transform={excited ? "rotate(-135 245 175)" : shy ? "rotate(40 195 215)" : "rotate(-36 235 204)"}/>
      <circle cx="78" cy={sad ? "80" : "68"} r="33" fill="#17151c"/><circle cx="222" cy={sad ? "80" : "68"} r="33" fill="#17151c"/>
      <ellipse cx="150" cy="123" rx="108" ry="91" fill="white" stroke="#17151c" strokeWidth="5"/>
      <g className="eyes"><ellipse cx="103" cy="116" rx="24" ry="31" fill="#17151c" transform="rotate(22 103 116)"/><ellipse cx="197" cy="116" rx="24" ry="31" fill="#17151c" transform="rotate(-22 197 116)"/><ellipse cx="108" cy="110" rx="5" ry="7" fill="white"/><ellipse cx="192" cy="110" rx="5" ry="7" fill="white"/></g>
      <ellipse cx="75" cy="150" rx="20" ry="13" fill="#ffb7c7" opacity=".85"/><ellipse cx="225" cy="150" rx="20" ry="13" fill="#ffb7c7" opacity=".85"/>
      <path d="M140 148 Q150 143 160 148 Q157 158 150 159 Q143 158 140 148" fill="#17151c"/>
      {surprised ? <ellipse cx="150" cy="174" rx="7" ry="9" fill="#17151c"/> : sad ? <path d="M135 178 Q150 163 165 178" fill="none" stroke="#17151c" strokeWidth="5" strokeLinecap="round"/> : <path d={excited ? 'M130 167 Q150 195 170 167 Q150 181 130 167' : 'M133 164 Q136 176 150 166 Q164 176 167 164'} fill={excited ? '#ef8b9f' : 'none'} stroke="#17151c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>}
      {curious && <><path d="M76 82 Q95 67 111 79" stroke="#17151c" strokeWidth="5" fill="none" strokeLinecap="round"/><text x="238" y="83" fill="#ee7194" fontSize="38" fontWeight="bold">?</text></>}
      {excited && <><path d="M111 40 L147 -7 L181 40 Z" fill="#f7b44c" stroke="#17151c" strokeWidth="3"/><path d="M127 17 L161 17 M119 29 L172 29" stroke="#ed6b8f" strokeWidth="5"/><circle cx="147" cy="-7" r="8" fill="#ed6b8f"/></>}
      {surprised && <><path d="M79 78 L105 73 M195 73 L221 78" stroke="#17151c" strokeWidth="5" strokeLinecap="round"/><path d="M258 93 l9 -12 M265 108 l15 -3" stroke="#ed9b55" strokeWidth="4" strokeLinecap="round"/></>}
      {shy && <><path d="M62 157 l8 -8 M72 160 l8 -8 M218 160 l8 -8 M228 157 l8 -8" stroke="#ef8ea8" strokeWidth="2" strokeLinecap="round"/></>}
      {sad && <path d="M214 144 Q225 157 217 164 Q208 164 214 144" fill="#98d7f2"/>}
    </svg>
  </Motion.div>
}
const particles = Array.from({length: 22},(_,i)=>i)
function Decorations({final=false}) { return <div className={'decorations '+(final?'celebrate':'')} aria-hidden="true">{particles.map(i=><span key={i} style={{'--i':i,'--x':`${(i*47)%100}%`,'--delay':`${(i%7)*-.65}s`,'--duration':`${5+(i%5)}s`}}>{final ? ['✦','♥','✧','●'][i%4] : ['✦','♡','✧','·'][i%4]}</span>)}</div> }
function Button({children,onClick,secondary=false}) { return <Motion.button whileHover={{scale:1.05,y:-2}} whileTap={{scale:.95}} className={'story-button '+(secondary?'secondary':'')} onClick={onClick}><span className={'button-panda '+(secondary?'button-panda-alt':'')} aria-hidden="true"/><span className="button-label">{children}</span></Motion.button> }
function App(){
 const [screen,setScreen]=useState(0), [answer,setAnswer]=useState(''), [shy,setShy]=useState(false), [pokes,setPokes]=useState(0), [photo,setPhoto]=useState('')
 const next=()=>setScreen(s=>s+1)
 const chooseNo=()=>{setShy(true); window.setTimeout(next,700)}
 const mood=screen===0?'happy':screen===1?(answer==='yes'?'excited':answer==='no'?(shy?'shy':'sad'):'curious'):screen===2?'shy':screen===3?'surprised':'excited'
 return <main className={'app screen-'+screen}>
   <Decorations final={screen===4}/>
   <div className="topline"><div className="brand"><span className="brand-icon">✿</span> a little something <span>for you</span></div><div className="chapter">A LITTLE STORY <span>✦</span> {String(screen+1).padStart(2,'0')} / 05</div></div>
   <div className="story-wrap"><AnimatePresence mode="wait"><Motion.section key={screen} className="story" initial={{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-20,scale:.98}} transition={{duration:.45}}>
     <div className="art-side"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-glow"/><span className="art-star star-one">✦</span><span className="art-star star-two">✧</span><span className="art-heart heart-one">♥</span><span className="art-heart heart-two">♡</span>{screen===4&&<><span className="balloon b1">🎈</span><span className="balloon b2">🎈</span><span className="balloon b3">🎈</span><span className="balloon b4">🎈</span><span className="balloon b5">🎈</span><div className="firework fw1">✺</div><div className="firework fw2">✺</div></>}<button className="panda-button" onClick={()=>setPokes(p=>p+1)} aria-label="Say hello to the panda"><Motion.div className={`sheet-panda sheet-${mood}`} role="img" aria-label={`${mood} panda`} animate={{y:[0,-12,0],rotate:[0,2,0,-2,0]}} transition={{duration:3.5,repeat:Infinity}}/></button>{pokes>0&&<Motion.span key={pokes} initial={{opacity:0,y:10,scale:.7}} animate={{opacity:1,y:-15,scale:1}} className="panda-reaction">{["Hehe! ♡","Boop! ✨","You found me! 💕"][pokes%3]}</Motion.span>}<div className="ground-shadow"/>{screen===4&&<><div className="party-cake" aria-label="A birthday cake with candles"><div className="cake-flames">✦ &nbsp; ✦ &nbsp; ✦</div><div className="cake-candles">│ &nbsp; │ &nbsp; │</div><div className="cake-icing">♥ &nbsp; ♥ &nbsp; ♥</div><div className="cake-base">HAPPY DAY!</div></div><div className="mini-panda mini-one"/><div className="mini-panda mini-two"/></>}<div className="panda-caption">{screen===4?'PARTY PANDA!':screen===2?'A LITTLE SHY...':screen===1?'YOUR LITTLE FRIEND':'TAP THE PANDA!'} <span>♡</span></div></div>
     <div className="copy-side"><div className="eyebrow"><span>✦</span> {['A NOTE JUST FOR YOU','A LITTLE QUESTION','ONE MORE THING','WAIT A SECOND...','THE BIG SURPRISE'][screen]} <span>✦</span></div>
     {screen===0&&<><div className="speech">Hii Myyyy Litttleee Paandaaa! <span>👋</span></div><h1>I have something<br/><em>special</em> for you...</h1><p className="description">A tiny story, a little magic, and a whole lot of love. Ready to come along?</p><Button onClick={next}>Let’s begin <span>→</span></Button><div className="small-note">Psst... it’s made just for you ♡</div></>}
     {screen===1&&<><div className="speech small">Hey, you! <span>♡</span></div><h1>Do you want to know<br/><em>what’s inside?</em> 👀</h1><AnimatePresence mode="wait"><Motion.div key={answer||'ask'} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="response">{!answer?<><p className="description">I’ve been keeping a little secret...</p><div className="button-row"><Button onClick={()=>setAnswer('yes')}>YES ❤️</Button><Button secondary onClick={()=>setAnswer('no')}>NO 🙈</Button></div></>:answer==='yes'?<><p className="response-text">Yayyyy! I knew you would say YES! 🥰</p><Button onClick={next}>Next <span>→</span></Button></>:<><p className="response-text">Awww! Don’t say NO! 🥺</p><p className="description">I have planned something even better for you... A special surprise! 💝</p><Button onClick={chooseNo}>Okay, go ahead! ❤️</Button></>}</Motion.div></AnimatePresence></>}
     {screen===2&&<><div className="speech small">Psst... 🙈</div><p className="lead">Umm... Before that, I have one more thing to say...</p><h1 className="new-year">HAPPY NEW<br/><em>YEAR 2027!</em> 🎉</h1><p className="description">May this year bring you endless happiness, smiles and beautiful memories! ❤️</p><Button onClick={next}>Next <span>→</span></Button></>}
     {screen===3&&<><div className="speech small">Ohhhh... Sorry! 😅</div><h1>I almost forgot something <em>VERY IMPORTANT!</em></h1><p className="description">Let’s move to the next surprise! 🎁</p><Button onClick={next}>Show me! <span>→</span></Button></>}
     {screen===4&&<><div className="eyebrow final-label">✦ IT’S YOUR SPECIAL DAY ✦</div><h1 className="birthday">HAPPY<br/><em>BIRTHDAY!</em> 🎂❤️</h1><p className="birthday-sub">Today is all about YOU!</p><label className="photo-frame">{photo ? <img src={photo} alt="Your birthday photo"/> : <><span>♡</span><strong>Add your favourite photo</strong><small>Make this moment yours</small></>}<input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file)setPhoto(URL.createObjectURL(file))}} aria-label="Choose a birthday photo"/></label><p className="description">May your life always be filled with happiness, laughter, love and countless beautiful moments. Keep smiling and stay blessed! 💖</p><Button secondary onClick={()=>{setScreen(0);setAnswer('');setShy(false)}}>Read our story again ↺</Button></>}
     </div></Motion.section></AnimatePresence></div>
   <div className="bottomline"><span>✧ &nbsp; A LITTLE JOY, JUST FOR YOU</span><div className="progress" aria-label={`Page ${screen+1} of 5`}>{[0,1,2,3,4].map(i=><span key={i} className={i===screen?'active':''}/>)}</div><span>MADE WITH LOTS OF LOVE &nbsp; ♡</span></div>
 </main>
}

createRoot(document.getElementById('root')).render(<App />)
