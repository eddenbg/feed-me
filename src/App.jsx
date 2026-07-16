import { useState, useEffect, useRef } from "react";

// Second Brain color theme: deep navy bg, white borders/accent, high contrast
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  body{background:#001F3F;color:#FFFFFF;font-family:'Inter','Segoe UI',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#001F3F}
  ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.2);border-radius:3px}
  .app{max-width:680px;margin:0 auto;padding:0 0 80px;min-height:100vh}
  .header{position:sticky;top:0;z-index:50;background:rgba(0,31,63,.92);backdrop-filter:blur(12px);
    border-bottom:3px solid #FFFFFF;display:flex;align-items:center;
    justify-content:space-between;padding:14px 20px;gap:12px}
  .logo{font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-.5px;text-transform:uppercase}
  .header-actions{display:flex;gap:10px}
  .icon-btn{background:transparent;border:2px solid #FFFFFF;color:#FFFFFF;
    border-radius:10px;padding:8px 12px;font-size:16px;cursor:pointer;
    display:flex;align-items:center;gap:6px;transition:background .15s,border-color .15s;font-weight:700}
  .icon-btn:hover,.icon-btn:focus-visible{background:rgba(255,255,255,0.15);outline:none}
  .icon-btn .lbl{font-size:13px;font-weight:700}
  .topics{display:flex;gap:8px;padding:14px 20px 0;overflow-x:auto;scrollbar-width:none}
  .topics::-webkit-scrollbar{display:none}
  .tbtn{flex-shrink:0;background:transparent;border:2px solid rgba(255,255,255,0.4);color:rgba(255,255,255,0.65);
    border-radius:999px;padding:6px 16px;font-size:13px;font-weight:700;cursor:pointer;
    transition:all .15s;white-space:nowrap;text-transform:uppercase;letter-spacing:.05em}
  .tbtn.on{background:rgba(255,255,255,0.15);border-color:#FFFFFF;color:#FFFFFF}
  .feed{padding:16px 20px;display:flex;flex-direction:column;gap:14px}
  .card{background:#002B55;border:2px solid #FFFFFF;border-radius:16px;overflow:hidden;position:relative}
  .card:hover{background:#003366}
  .sig{position:absolute;left:0;top:0;bottom:0;width:3px;background:transparent;transition:background .3s}
  .sig.on{background:#FFFFFF;animation:pb 1s ease-in-out infinite}
  @keyframes pb{0%,100%{opacity:1}50%{opacity:.35}}
  .ci{padding:16px 16px 14px 20px}
  .cmeta{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap}
  .sbadge{background:rgba(255,255,255,0.15);color:#FFFFFF;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;border:1px solid rgba(255,255,255,0.3)}
  .tpbadge{background:transparent;color:rgba(255,255,255,0.6);border-radius:6px;padding:2px 8px;font-size:11px;font-weight:600;border:1px solid rgba(255,255,255,0.25)}
  .ctime{color:rgba(255,255,255,0.4);font-size:11px;margin-left:auto}
  .ctitle{font-size:16px;font-weight:700;line-height:1.4;margin-bottom:8px;color:#FFFFFF;text-transform:uppercase;letter-spacing:-.02em}
  .csum{font-size:14px;line-height:1.6;color:rgba(255,255,255,0.75);margin-bottom:14px}
  .cacts{display:flex;gap:8px;flex-wrap:wrap}
  .abtn{display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;
    font-size:13px;font-weight:700;cursor:pointer;border:2px solid rgba(255,255,255,0.4);
    background:transparent;color:rgba(255,255,255,0.75);transition:all .15s;min-height:40px;text-transform:uppercase;letter-spacing:.05em}
  .abtn:hover,.abtn:focus-visible{border-color:#FFFFFF;color:#FFFFFF;background:rgba(255,255,255,0.12);outline:none}
  .abtn.spk{border-color:#FFFFFF;color:#FFFFFF;background:rgba(255,255,255,0.18)}
  .abtn.pri{background:rgba(255,255,255,0.15);border-color:#FFFFFF;color:#FFFFFF}
  .abtn.sv{background:rgba(63,185,80,0.18);border-color:#3fb950;color:#3fb950}
  .overlay{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;background:#001F3F}
  .oh{display:flex;align-items:center;gap:12px;padding:14px 20px;
    border-bottom:3px solid #FFFFFF;background:rgba(0,31,63,.95);backdrop-filter:blur(12px)}
  .otitle{font-size:15px;font-weight:700;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;letter-spacing:-.02em}
  .ob{flex:1;overflow-y:auto;padding:20px}
  .oa{display:flex;gap:8px;padding:12px 20px;border-top:3px solid #FFFFFF;flex-wrap:wrap}
  .rc{font-size:17px;line-height:1.8;color:#FFFFFF}
  .rc p{margin-bottom:1.1em}
  .rload{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;height:200px;color:rgba(255,255,255,0.6)}
  .spin{width:32px;height:32px;border:3px solid rgba(255,255,255,0.2);border-top-color:#FFFFFF;border-radius:50%;animation:sp .8s linear infinite}
  @keyframes sp{to{transform:rotate(360deg)}}
  .msgs{display:flex;flex-direction:column;gap:14px;margin-bottom:16px}
  .msg{padding:12px 16px;border-radius:12px;font-size:15px;line-height:1.6;max-width:92%}
  .msg.user{background:rgba(255,255,255,0.15);color:#FFFFFF;align-self:flex-end;border:2px solid #FFFFFF;border-bottom-right-radius:4px;font-weight:700}
  .msg.assistant{background:#002B55;color:#FFFFFF;align-self:flex-start;border:2px solid rgba(255,255,255,0.35);border-bottom-left-radius:4px}
  .cinrow{display:flex;gap:10px;align-items:flex-end}
  .cin{flex:1;background:transparent;border:2px solid rgba(255,255,255,0.4);border-radius:12px;
    padding:12px 16px;font-size:15px;color:#FFFFFF;font-family:inherit;
    resize:none;min-height:48px;max-height:120px;transition:border-color .15s;font-weight:600}
  .cin:focus{outline:none;border-color:#FFFFFF}
  .cin::placeholder{color:rgba(255,255,255,0.4)}
  .sbtn{background:#FFFFFF;color:#001F3F;border:none;border-radius:12px;
    width:48px;height:48px;font-size:20px;cursor:pointer;flex-shrink:0;
    display:flex;align-items:center;justify-content:center;transition:opacity .15s;font-weight:700}
  .sbtn:disabled{opacity:.35;cursor:not-allowed}
  .srclist{display:flex;flex-direction:column;gap:10px;margin-bottom:20px}
  .srcrow{display:flex;align-items:center;gap:12px;background:#002B55;border:2px solid rgba(255,255,255,0.35);border-radius:12px;padding:14px 16px}
  .sname{font-size:15px;font-weight:700;margin-bottom:2px;text-transform:uppercase;letter-spacing:-.01em}
  .sdesc{font-size:12px;color:rgba(255,255,255,0.6);font-weight:500}
  .tog{position:relative;width:44px;height:26px;flex-shrink:0}
  .tog input{opacity:0;width:0;height:0}
  .ttrack{position:absolute;inset:0;background:rgba(255,255,255,0.15);border:2px solid rgba(255,255,255,0.4);border-radius:999px;cursor:pointer;transition:background .2s,border-color .2s}
  .tog input:checked + .ttrack{background:rgba(255,255,255,0.3);border-color:#FFFFFF}
  .tthumb{position:absolute;top:3px;left:3px;width:16px;height:16px;background:#FFFFFF;border-radius:50%;pointer-events:none;transition:transform .2s}
  .tog input:checked ~ .tthumb{transform:translateX(18px)}
  .addsrc{display:flex;gap:8px;margin-top:8px}
  .tinput{flex:1;background:transparent;border:2px solid rgba(255,255,255,0.4);border-radius:10px;padding:10px 14px;font-size:14px;color:#FFFFFF;font-family:inherit;font-weight:600}
  .tinput:focus{outline:none;border-color:#FFFFFF}
  .tinput::placeholder{color:rgba(255,255,255,0.4)}
  .addbtn{background:rgba(255,255,255,0.15);border:2px solid #FFFFFF;color:#FFFFFF;border-radius:10px;padding:10px 16px;font-size:14px;font-weight:700;cursor:pointer;text-transform:uppercase;letter-spacing:.05em}
  .addbtn:hover{background:rgba(255,255,255,0.25)}
  .fctrls{display:flex;align-items:center;gap:12px;background:#002B55;border:2px solid rgba(255,255,255,0.35);border-radius:12px;padding:14px 16px;margin-bottom:12px}
  .flbl{flex:1;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
  .fbtn{background:transparent;border:2px solid rgba(255,255,255,0.4);color:#FFFFFF;border-radius:8px;width:36px;height:36px;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-weight:700;min-height:unset!important}
  .fbtn:hover{border-color:#FFFFFF;background:rgba(255,255,255,0.12)}
  .toast{position:fixed;bottom:90px;left:50%;transform:translateX(-50%);
    background:#002B55;border:2px solid #FFFFFF;border-radius:10px;
    padding:10px 20px;font-size:14px;font-weight:700;color:#FFFFFF;z-index:200;
    animation:fi .2s ease;white-space:nowrap;text-transform:uppercase;letter-spacing:.05em}
  @keyframes fi{from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
`;

const DEFAULT_SOURCES = [
  {id:"hn",    name:"Hacker News",    desc:"Top tech discussions",           enabled:true, type:"hn"},
  {id:"devto", name:"DEV.to",         desc:"Developer articles & tutorials", enabled:true, type:"devto"},
  {id:"github",name:"GitHub Trending",desc:"Trending repos today",           enabled:true, type:"github"},
  {id:"r_prog",name:"r/programming",  desc:"Reddit programming",             enabled:true, type:"reddit",sub:"programming"},
  {id:"r_os",  name:"r/opensource",   desc:"Reddit open source",             enabled:false,type:"reddit",sub:"opensource"},
  {id:"r_self",name:"r/selfhosted",   desc:"Self-hosted tools & servers",    enabled:false,type:"reddit",sub:"selfhosted"},
];

const TOPICS = ["All","AI","Open Source","Web Dev","Hardware","Security","Tools"];

const FEED = [
  {id:"s1",source:"Hacker News",sourceId:"hn",topic:"AI",
   title:"Ollama 0.4 brings multi-modal models and a new plugin API",
   url:"https://news.ycombinator.com",
   time:new Date(Date.now()-1000*60*42).toISOString(),
   summary:"Ollama's latest release lets you run vision-capable models like LLaVA locally with zero cloud dependency. The new plugin API opens the door to custom tool integrations, making it far more useful as a self-hosted AI backbone. The HN discussion notes Hebrew and RTL text support is still a weak spot worth watching."},
  {id:"s2",source:"DEV.to",sourceId:"devto",topic:"Web Dev",
   title:"Building a PWA that works offline-first with IndexedDB and Workbox",
   url:"https://dev.to",
   time:new Date(Date.now()-1000*60*90).toISOString(),
   summary:"This tutorial walks through turning any React app into a fully offline-capable PWA using IndexedDB for local storage and Workbox for service worker caching. The author covers cache-first strategies and background sync queues so the app works seamlessly without a connection. Especially useful if you want something installable on a phone or tablet that keeps working on the go."},
  {id:"s3",source:"GitHub Trending",sourceId:"github",topic:"Tools",
   title:"openai/whisper-web — real-time speech transcription running entirely in the browser",
   url:"https://github.com",
   time:null,
   summary:"This repo ports OpenAI Whisper to WebAssembly so transcription runs fully client-side with no server required. It supports over 90 languages including Hebrew, and runs at acceptable speed on mid-range Android devices. A strong candidate for adding offline transcription to any web-based note-taking or second-brain app."},
  {id:"s4",source:"r/selfhosted",sourceId:"r_self",topic:"Tools",
   title:"I replaced five cloud subscriptions with a single mini PC running at 8 watts",
   url:"https://reddit.com/r/selfhosted",
   time:new Date(Date.now()-1000*60*60*3).toISOString(),
   summary:"A detailed write-up of consolidating Notion, Dropbox, Google Photos, Bitwarden, and RSS into one always-on mini PC. The power draw is so low it costs roughly 25 ILS a month to run 24 hours a day. The comments contain a solid recommended Docker Compose stack for getting started."},
  {id:"s5",source:"DEV.to",sourceId:"devto",topic:"AI",
   title:"How I built a personal knowledge graph from notes using Claude and 200 lines of Python",
   url:"https://dev.to",
   time:new Date(Date.now()-1000*60*60*5).toISOString(),
   summary:"The author uses the Claude API to extract entities and relationships from plain-text notes, then visualises them as an interactive graph with D3.js. The whole pipeline runs locally and costs under a dollar per thousand notes. The approach starts with text-based connections before any visual layer — a practical phased strategy."},
  {id:"s6",source:"Hacker News",sourceId:"hn",topic:"Open Source",
   title:"Forgejo — the community fork of Gitea — reaches 1.0 with built-in CI",
   url:"https://news.ycombinator.com",
   time:new Date(Date.now()-1000*60*60*7).toISOString(),
   summary:"Forgejo is a fully open source, self-hostable Git platform that now includes its own lightweight CI runner, removing the need for a separate Woodpecker or Act install. It is designed to run comfortably on low-power hardware. The HN thread compares it favourably to GitHub for personal and small-team use."},
  {id:"s7",source:"GitHub Trending",sourceId:"github",topic:"AI",
   title:"microsoft/markitdown — convert any file to Markdown using AI",
   url:"https://github.com",
   time:null,
   summary:"MarkItDown converts PDFs, Word docs, PowerPoints, images, and audio files into clean Markdown, optionally using an LLM to extract structure from complex layouts. It runs from the command line or as a Python library, making it easy to plug into any automation pipeline. Particularly useful for feeding scanned lecture notes or course handouts into a knowledge base."},
  {id:"s8",source:"r/programming",sourceId:"r_prog",topic:"Web Dev",
   title:"SQLite is the only database most apps will ever need",
   url:"https://reddit.com/r/programming",
   time:new Date(Date.now()-1000*60*60*9).toISOString(),
   summary:"A well-argued post making the case that SQLite handles virtually all single-user and small multi-user workloads without any server setup, and outperforms Postgres for read-heavy use cases under a few gigabytes. The comments dig into WAL mode, concurrent writes, and when you would actually need to graduate to a client-server database."},
  {id:"s9",source:"DEV.to",sourceId:"devto",topic:"Tools",
   title:"TalkBack developer mode: testing accessibility without owning a screen reader",
   url:"https://dev.to",
   time:new Date(Date.now()-1000*60*60*11).toISOString(),
   summary:"A practical guide to using Android TalkBack in developer mode to test web app accessibility from within Chrome on any Android device. The author covers which ARIA attributes matter most for single-page apps and how to verify live regions announce correctly. Essential reading before shipping any mobile web app to users who rely on screen readers."},
  {id:"s10",source:"Hacker News",sourceId:"hn",topic:"Security",
   title:"Pi-hole 6.0 released with a built-in WireGuard VPN and HTTPS dashboard",
   url:"https://news.ycombinator.com",
   time:new Date(Date.now()-1000*60*60*14).toISOString(),
   summary:"Pi-hole 6 ships with WireGuard built in, letting you route your phone's DNS through home ad-blocking even on mobile data. The new HTTPS-only dashboard eliminates the longstanding plain-HTTP vulnerability. Running it on a mini PC alongside other home server services requires only about 200 megabytes of RAM."},
  {id:"s11",source:"GitHub Trending",sourceId:"github",topic:"Open Source",
   title:"anthropics/prompt-eng-interactive-tutorial — hands-on Claude prompting course",
   url:"https://github.com",
   time:null,
   summary:"Anthropic released an interactive Jupyter-based course teaching prompt engineering through real exercises using the Claude API. It covers chain-of-thought reasoning, tool use, structured output, and multi-turn conversation patterns. Each lesson is a runnable notebook so you can modify examples and see results immediately."},
  {id:"s12",source:"r/selfhosted",sourceId:"r_self",topic:"Hardware",
   title:"AMD Ryzen mini PCs as always-on home servers: a power and performance guide",
   url:"https://reddit.com/r/selfhosted",
   time:new Date(Date.now()-1000*60*60*18).toISOString(),
   summary:"This community guide benchmarks several AMD Ryzen-based mini PCs including the GMKtec and Beelink lines as 24 hour home servers, measuring idle power draw, thermals under load, and how many Docker containers they handle simultaneously. The conclusion is that DDR5 models handle transcription, local LLM inference, and file serving without issue. Includes a recommended Docker Compose stack for a complete home lab."},
];

function timeAgo(iso){
  if(!iso)return"";
  const d=(Date.now()-new Date(iso))/1000;
  if(d<3600)return`${Math.floor(d/60)}m ago`;
  if(d<86400)return`${Math.floor(d/3600)}h ago`;
  return`${Math.floor(d/86400)}d ago`;
}

let _utt=null;
function speak(text,onEnd){
  if(!window.speechSynthesis)return;
  window.speechSynthesis.cancel();
  _utt=new SpeechSynthesisUtterance(text);
  _utt.rate=0.92;
  _utt.onend=onEnd||null;
  window.speechSynthesis.speak(_utt);
}
function stopSpeak(){window.speechSynthesis?.cancel();_utt=null;}

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || "";

async function callClaude(system, messages) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-allow-browser": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system,
      messages,
    }),
  });
  const d = await r.json();
  return d.content?.[0]?.text || "No response.";
}

export default function App(){
  const[sources,setSources]=useState(()=>{try{return JSON.parse(localStorage.getItem("feedme_src"))||DEFAULT_SOURCES;}catch{return DEFAULT_SOURCES;}});
  const[fs,setFs]=useState(()=>parseInt(localStorage.getItem("feedme_fs")||"17"));
  const[topic,setTopic]=useState("All");
  const[spkId,setSpkId]=useState(null);
  const[saved,setSaved]=useState(()=>{try{return JSON.parse(localStorage.getItem("feedme_saved"))||[];}catch{return[];}});
  const[view,setView]=useState(null);
  const[rtext,setRtext]=useState("");
  const[rload,setRload]=useState(false);
  const[msgs,setMsgs]=useState([]);
  const[inp,setInp]=useState("");
  const[cload,setCload]=useState(false);
  const[showSrc,setShowSrc]=useState(false);
  const[showSv,setShowSv]=useState(false);
  const[newSrc,setNewSrc]=useState("");
  const[toast,setToast]=useState(null);
  const endRef=useRef(null);

  useEffect(()=>{localStorage.setItem("feedme_src",JSON.stringify(sources));},[sources]);
  useEffect(()=>{localStorage.setItem("feedme_fs",fs);},[fs]);
  useEffect(()=>{localStorage.setItem("feedme_saved",JSON.stringify(saved));},[saved]);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);

  function toast_(m){setToast(m);setTimeout(()=>setToast(null),3000);}

  function togSpk(item){
    if(spkId===item.id){stopSpeak();setSpkId(null);}
    else{setSpkId(item.id);speak(`${item.title}. ${item.summary}`,()=>setSpkId(null));}
  }
  function togSave(item){
    const is=saved.includes(item.id);
    setSaved(s=>is?s.filter(i=>i!==item.id):[...s,item.id]);
    toast_(is?"Removed from Second Brain":"Saved to Second Brain");
  }

  async function openReader(item){
    stopSpeak();setSpkId(null);
    setView({mode:"reader",item});setRtext("");setRload(true);
    try{
      const text = await callClaude(
        "Expand the given article title and summary into a well-structured readable article of about 400 words. Write in plain accessible prose — no markdown symbols, no bullet characters. Short paragraphs of 3-4 sentences. Write for a reader who uses TTS.",
        [{role:"user",content:`Title: ${item.title}\nSummary: ${item.summary}`}]
      );
      setRtext(text);
    }catch{setRtext("Could not load article content. Try the original link.");}
    setRload(false);
  }

  function openDive(item){
    stopSpeak();setSpkId(null);
    setView({mode:"dive",item});
    setMsgs([{role:"assistant",text:`Ready to explore "${item.title}" with you. What would you like to know?`}]);
  }

  function closeOv(){stopSpeak();setView(null);setRtext("");setMsgs([]);}

  async function sendChat(){
    if(!inp.trim()||cload)return;
    const u=inp.trim();setInp("");
    const h=[...msgs,{role:"user",text:u}];setMsgs(h);setCload(true);
    try{
      const text = await callClaude(
        `You are a focused research assistant. Topic: "${view?.item?.title}". Summary context: "${view?.item?.summary}". Keep answers clear and concise. No markdown symbols. Screen-reader friendly.`,
        h.map(m=>({role:m.role==="user"?"user":"assistant",content:m.text}))
      );
      setMsgs(m=>[...m,{role:"assistant",text}]);
    }catch{setMsgs(m=>[...m,{role:"assistant",text:"Connection error. Please try again."}]);}
    setCload(false);
  }

  function togSrc(id){setSources(s=>s.map(x=>x.id===id?{...x,enabled:!x.enabled}:x));}
  function addSrc(){
    const v=newSrc.trim();if(!v)return;
    const m=v.match(/r\/(\w+)/);
    if(m){
      const sub=m[1];
      if(sources.find(s=>s.id===`r_${sub}`)){toast_("Already added.");return;}
      setSources(s=>[...s,{id:`r_${sub}`,name:`r/${sub}`,desc:`Reddit: r/${sub}`,enabled:true,type:"reddit",sub}]);
      setNewSrc("");toast_(`Added r/${sub}`);
    }else toast_("Use r/subreddit format, e.g. r/linux");
  }

  function spkReader(){
    if(window.speechSynthesis?.speaking){stopSpeak();return;}
    speak(rtext);
  }

  const filtered=FEED.filter(i=>{
    const tm=topic==="All"||i.topic===topic;
    const se=sources.find(s=>s.id===i.sourceId)?.enabled!==false;
    return tm&&se;
  });
  const savedItems=FEED.filter(i=>saved.includes(i.id));

  return(
    <>
      <style>{css}</style>
      <div className="app" style={{fontSize:fs}}>

        <header className="header" role="banner">
          <span className="logo" aria-label="Feed Me — your personal news feed">⚡ Feed Me</span>
          <div className="header-actions">
            {saved.length>0&&(
              <button className="icon-btn" onClick={()=>setShowSv(true)}
                aria-label={`Second Brain — ${saved.length} saved articles`}>
                <span aria-hidden>🧠</span>
                <span className="lbl" style={{color:"#3fb950"}}>{saved.length}</span>
              </button>
            )}
            <button className="icon-btn" onClick={()=>setShowSrc(true)} aria-label="Sources and settings">
              <span aria-hidden>⚙️</span>
            </button>
          </div>
        </header>

        <nav className="topics" aria-label="Filter by topic">
          {TOPICS.map(t=>(
            <button key={t} className={`tbtn${topic===t?" on":""}`}
              onClick={()=>setTopic(t)} aria-pressed={topic===t}>{t}</button>
          ))}
        </nav>

        <main className="feed" aria-label="Article feed">
          {filtered.length===0&&(
            <div style={{textAlign:"center",padding:"60px 20px",color:"rgba(255,255,255,0.5)"}}>
              <div style={{fontSize:48,marginBottom:16}} aria-hidden>📭</div>
              No articles match this filter.
            </div>
          )}
          {filtered.map(item=>{
            const isSpk=spkId===item.id;
            const isSv=saved.includes(item.id);
            return(
              <article key={item.id} className="card" aria-label={item.title}>
                <div className={`sig${isSpk?" on":""}`} aria-hidden/>
                <div className="ci">
                  <div className="cmeta">
                    <span className="sbadge">{item.source}</span>
                    <span className="tpbadge">{item.topic}</span>
                    {item.time&&<span className="ctime">{timeAgo(item.time)}</span>}
                  </div>
                  <h2 className="ctitle">{item.title}</h2>
                  <p className="csum">{item.summary}</p>
                  <div className="cacts">
                    <button className={`abtn${isSpk?" spk":""}`} onClick={()=>togSpk(item)}
                      aria-label={isSpk?"Stop reading aloud":"Play summary aloud"}>
                      {isSpk?"⏹ Stop":"▶ Play"}
                    </button>
                    <button className="abtn pri" onClick={()=>openReader(item)}
                      aria-label="Open accessible reader">📖 Read</button>
                    <button className="abtn" onClick={()=>openDive(item)}
                      aria-label="Explore topic with AI">🔍 Dig deeper</button>
                    <button className={`abtn${isSv?" sv":""}`} onClick={()=>togSave(item)}
                      aria-label={isSv?"Remove from Second Brain":"Save to Second Brain"}>
                      {isSv?"🧠 Saved":"🧠 Save"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </main>

        {view?.mode==="reader"&&(
          <div className="overlay" role="dialog" aria-modal aria-label="Article reader">
            <div className="oh">
              <button className="icon-btn" onClick={closeOv} aria-label="Close reader">✕</button>
              <span className="otitle">{view.item.title}</span>
            </div>
            <div className="ob">
              {rload?(
                <div className="rload" aria-live="polite" aria-busy="true">
                  <div className="spin" aria-hidden/><span>Formatting article…</span>
                </div>
              ):(
                <div className="rc" style={{fontSize:fs}} role="article">
                  {rtext.split("\n\n").map((p,i)=>p.trim()&&<p key={i}>{p.trim()}</p>)}
                </div>
              )}
            </div>
            <div className="oa">
              <button className="abtn" onClick={spkReader}
                aria-label={window.speechSynthesis?.speaking?"Stop reading":"Read aloud"}>
                {window.speechSynthesis?.speaking?"⏹ Stop":"▶ Read aloud"}
              </button>
              <button className="abtn" onClick={()=>{closeOv();openDive(view.item);}}
                aria-label="Switch to deep dive">🔍 Dig deeper</button>
              <button className={`abtn${saved.includes(view.item.id)?" sv":""}`}
                onClick={()=>togSave(view.item)}
                aria-label={saved.includes(view.item.id)?"Remove from Second Brain":"Save to Second Brain"}>
                {saved.includes(view.item.id)?"🧠 Saved":"🧠 Save"}
              </button>
              <button className="abtn" onClick={()=>window.open(view.item.url,"_blank")}
                aria-label="Open original">🌐 Original</button>
              <button className="abtn" onClick={()=>setFs(f=>Math.min(f+2,26))} aria-label="Increase font">A+</button>
              <button className="abtn" onClick={()=>setFs(f=>Math.max(f-2,13))} aria-label="Decrease font">A−</button>
            </div>
          </div>
        )}

        {view?.mode==="dive"&&(
          <div className="overlay" role="dialog" aria-modal aria-label="Deep dive mode">
            <div className="oh">
              <button className="icon-btn" onClick={closeOv} aria-label="Close">✕</button>
              <span className="otitle">🔍 {view.item.title}</span>
            </div>
            <div className="ob">
              <div className="msgs" aria-live="polite">
                {msgs.map((m,i)=>(
                  <div key={i} className={`msg ${m.role}`}>{m.text}</div>
                ))}
                {cload&&<div className="msg assistant">Thinking…</div>}
                <div ref={endRef}/>
              </div>
              <div className="cinrow">
                <textarea className="cin" value={inp} onChange={e=>setInp(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendChat();}}}
                  placeholder="Ask anything about this topic…" aria-label="Your question" rows={2}/>
                <button className="sbtn" onClick={sendChat}
                  disabled={cload||!inp.trim()} aria-label="Send">➤</button>
              </div>
            </div>
            <div className="oa">
              <button className="abtn" onClick={()=>openReader(view.item)}
                aria-label="Switch to reader">📖 Read article</button>
              <button className={`abtn${saved.includes(view.item.id)?" sv":""}`}
                onClick={()=>togSave(view.item)}
                aria-label={saved.includes(view.item.id)?"Remove from Second Brain":"Save to Second Brain"}>
                {saved.includes(view.item.id)?"🧠 Saved":"🧠 Save"}
              </button>
              <button className="abtn" onClick={()=>window.open(view.item.url,"_blank")}
                aria-label="Open original">🌐 Original</button>
            </div>
          </div>
        )}

        {showSv&&(
          <div className="overlay" role="dialog" aria-modal aria-label="Second Brain saved articles">
            <div className="oh">
              <button className="icon-btn" onClick={()=>setShowSv(false)} aria-label="Close">✕</button>
              <span className="otitle">🧠 Second Brain Queue</span>
            </div>
            <div className="ob">
              {savedItems.length===0?(
                <div style={{color:"rgba(255,255,255,0.5)",fontSize:15,marginTop:32,textAlign:"center"}}>
                  No saved articles yet. Tap Save on any card.
                </div>
              ):savedItems.map(item=>(
                <div key={item.id} style={{background:"#002B55",border:"2px solid rgba(255,255,255,0.35)",
                  borderRadius:"16px",padding:"14px 16px",marginBottom:12}}>
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.6)",fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:".05em"}}>
                    {item.source} · {item.topic}
                  </div>
                  <div style={{fontSize:15,fontWeight:700,marginBottom:10,textTransform:"uppercase",letterSpacing:"-.01em"}}>{item.title}</div>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    <button className="abtn pri" onClick={()=>{setShowSv(false);openReader(item);}}
                      aria-label={`Read ${item.title}`}>📖 Read</button>
                    <button className="abtn" onClick={()=>{setShowSv(false);openDive(item);}}
                      aria-label={`Deep dive ${item.title}`}>🔍 Dig deeper</button>
                    <button className="abtn" onClick={()=>togSave(item)}
                      aria-label={`Remove ${item.title}`}>✕ Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showSrc&&(
          <div className="overlay" role="dialog" aria-modal aria-label="Sources and settings">
            <div className="oh">
              <button className="icon-btn" onClick={()=>setShowSrc(false)} aria-label="Close">✕</button>
              <span className="otitle">Sources & Settings</span>
            </div>
            <div className="ob">
              <div className="fctrls">
                <span className="flbl">Text size</span>
                <button className="fbtn" onClick={()=>setFs(f=>Math.max(f-2,13))} aria-label="Decrease">A−</button>
                <span style={{fontSize:14,color:"rgba(255,255,255,0.6)",minWidth:28,textAlign:"center",fontWeight:700}}>{fs}</span>
                <button className="fbtn" onClick={()=>setFs(f=>Math.min(f+2,26))} aria-label="Increase">A+</button>
              </div>
              <div className="srclist" role="list">
                {sources.map(src=>(
                  <div key={src.id} className="srcrow" role="listitem">
                    <div style={{flex:1}}>
                      <div className="sname">{src.name}</div>
                      <div className="sdesc">{src.desc}</div>
                    </div>
                    <label className="tog" aria-label={`${src.enabled?"Disable":"Enable"} ${src.name}`}>
                      <input type="checkbox" checked={src.enabled} onChange={()=>togSrc(src.id)}/>
                      <span className="ttrack"/><span className="tthumb"/>
                    </label>
                  </div>
                ))}
              </div>
              <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",marginBottom:10,fontWeight:600}}>Add a subreddit (e.g. r/linux):</p>
              <div className="addsrc">
                <input className="tinput" value={newSrc} onChange={e=>setNewSrc(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&addSrc()}
                  placeholder="r/subreddit" aria-label="Add subreddit"/>
                <button className="addbtn" onClick={addSrc}>Add</button>
              </div>
            </div>
            <div className="oa">
              <button className="abtn pri" onClick={()=>setShowSrc(false)} aria-label="Done">✓ Done</button>
            </div>
          </div>
        )}

        {toast&&<div className="toast" role="alert" aria-live="assertive">{toast}</div>}
      </div>
    </>
  );
}
