import {useState, useLayoutEffect} from 'react'
import {ArrowUpRight,ArrowDown,ArrowUp, Github, Linkedin, Download, MapPin, GitPullRequest, ScanBarcode, BookOpen, Check, Search, Mountain, Trees, Sun, Mail} from 'lucide-react'
import emailjs from '@emailjs/browser'

const git='https://github.com/maliksaadnaeem937'
const email='maliksaadnaeem937@gmail.com'
const linked='https://www.linkedin.com/in/malik-saad-naeem-a84060264'
const projects=[
 ['Kahuta Community Portal','A local guide where neighbors can find businesses, review places and share news. I built publishing and moderation tools for local editors.','Next.js · TypeScript · FastAPI · PostgreSQL','https://kahuta-community.vercel.app/','Visit site'],
 ['AI Pull Request Reviewer','My reviewer checks files in parallel, using the pull request title and commit history for context. It posts one consolidated review on GitHub.','Python · LangGraph · Gemini · GitHub MCP',git+'/ai-pr-reviewer','View code'],
 ['SpecimenSafe','Our hackathon team saw staff labeling tubes by hand. We prototyped a system that prints labels from a patient barcode and flags mismatches before dispatch.','Next.js · TypeScript · FastAPI · Docker',git+'/Aspire-Hackathon','View code'],
 ['Deep Search','Edit a research plan before agents search the web, rank passages by relevance and draft a report from the strongest sources.','LangGraph · BM25 · ChromaDB · Cohere','https://colab.research.google.com/drive/1K3Og7hw5df2ALTqpP1yFEA9MM-Zp0X1a?usp=sharing','Open notebook']
]
const more=[
 ['Video Search','Find scenes by description with BLIP and FAISS.','chat-with-videos'],
 ['Tiny-GPT','Train a small transformer in PyTorch for next-word prediction.','Tiny-GPT'],
 ['Adaptive Video Streaming','Process uploads into multiple HLS quality levels with FFmpeg and RabbitMQ.','Adaptive-Bit-Rate-Streaming']
]
function Art({i}){
 return <div className={'art a'+i} aria-hidden="true"><div className="paper">
 {[
 <div key="k" className="land"><Sun/><Trees size={68}/><Mountain size={110}/><h3>Explore Kahuta</h3><span><MapPin/> Find a place</span></div>,
 <div key="p"><strong><GitPullRequest/> Review complete</strong><code>− return users[id]</code><code>+ return users.get(id)</code><small><Check/> Files reviewed</small></div>,
 <div key="s"><strong><ScanBarcode/> SpecimenSafe</strong><div className="bars"/><small><Check/> Sample matched</small></div>,
 <div key="d"><strong><BookOpen/> Research plan</strong><span><Search/> Search sources</span><small><Check/> Rank passages</small><small><Check/> Draft report</small></div>
 ][i]}</div></div>
}
const {VITE_EMAILJS_SERVICE_ID:service,VITE_EMAILJS_TEMPLATE_ID:template,VITE_EMAILJS_PUBLIC_KEY:key}=import.meta.env
function Contact(){
 const [status,set]=useState('')
 async function send(e){
 e.preventDefault()
 const form=e.currentTarget
 set('Sending…')
 try{
 await emailjs.send(service,template,{to_name:'Malik Saad Naeem',from_phone:'',...Object.fromEntries(new FormData(form))},key)
 form.reset()
 set('Message sent. Thank you!')
 }catch{set('Unable to send. Please use the email link above.')}
 }
 return <footer id="contact"><div className="wrap"><div className="label">Contact</div><h2>Let’s work together.</h2>
 <a href={'mailto:'+email}><Mail/>{email}</a>
 {service&&template&&key&&<form onSubmit={send}><input required name="from_name" placeholder="Name" aria-label="Name"/><input required type="email" name="from_email" placeholder="Email" aria-label="Email"/><textarea required name="message" aria-label="Message" placeholder="Tell me about your project"/><button disabled={status==='Sending…'}>Send message</button><div role="status">{status}</div></form>}
 <nav><a href={git}><Github/> GitHub</a><a href={linked}><Linkedin/> LinkedIn</a><a href="#top">Back to top <ArrowUp/></a></nav></div></footer>
}
export default function App(){
 useLayoutEffect(()=>{
   document.getElementById(window.location.hash.slice(1))?.scrollIntoView({behavior:"instant"})
 },[])
 return <><div className="wrap" id="top"><header><a className="logo" href="#top">saad<span>.</span></a><nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact <ArrowUpRight/></a></nav></header>
 <main><section className="hero"><div><div className="label"><i/> Open to opportunities</div>
 <h1>Malik Saad<br/>Naeem<span>.</span></h1>
 <h3>Full-stack AI engineer</h3><p>I build web apps and AI tools that help people review code, research questions and find local services.</p>
 <div className="actions"><a className="btn" href="#work">View work <ArrowDown/></a><a href="./MalikSaadNaeem(CV).pdf" download><Download/> Résumé</a></div></div>
 <div className="portrait"><img src="./Image.jpg" alt="Illustrated portrait of Malik Saad Naeem"/><b aria-hidden="true">✳</b></div></section>
 <section id="work"><div className="label">01 / Portfolio</div><h2>Selected work<span>.</span></h2>
 <div className="grid">{projects.map(([title,desc,stack,url,label],i)=><article key={title}><Art i={i}/><h3>{title}</h3><p>{desc}</p><small>{stack}</small><div className="links"><a href={url}>{label} <ArrowUpRight/></a>{i===2&&<a href="https://cdn.jsdelivr.net/gh/maliksaadnaeem937/Aspire-Hackathon@707d59df0a0f67053a4cc61e7ad389548e9a6ca8/SpecimenSafe-Final.mp4">Watch demo <ArrowUpRight/></a>}</div></article>)}</div>
 <h3>More on GitHub</h3>{more.map(([name,desc,path])=><a className="row" key={path} href={git+'/'+path}>{name}<p>{desc}</p><ArrowUpRight/></a>)}</section>
 <section id="about"><div><div className="label">02 / About</div><h2>My background<span>.</span></h2><p>I work across React interfaces, Python APIs and language models. For my final-year project, my team and I built a digital twin that analyzes simulated web traffic and reports unusual activity in a controlled lab.</p></div>
 <div>{[['May – July 2026','Seeq Studio','Software Engineering Intern','Integrated language models with Python services and built Django features.'],['July – August 2025','Texinity Technologies','Web Development Intern','Built employee management features with React, Node.js and MongoDB. Received the Best Intern certificate.'],['2023 – 2026','Institute of Space Technology','BS Computer Science','']].map(([date,name,role,desc])=><div className="job" key={name}><small>{date}</small><h3>{name}</h3>{role}<p>{desc}</p></div>)}</div></section>
 </main></div><Contact/></>
}

