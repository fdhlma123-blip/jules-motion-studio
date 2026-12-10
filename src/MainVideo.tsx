import React from "react";
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

const C={bg:"#06182b",panel:"#0b2943",panel2:"#103754",cyan:"#36b8e8",gold:"#ffc23d",white:"#f5f8fc",muted:"#9ab0c3",line:"rgba(87,180,222,.28)"};
const cl={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const ease=Easing.bezier(.2,.78,.2,1);
const beats=[
 {from:0,duration:195,kind:"intro",title:"مو كل أداة",sub:"تصلح لكل مهمة",caption:"إذا كنت تصنع محتوى، فاختيار الأداة المناسبة يصنع الفرق."},
 {from:195,duration:150,kind:"claude",title:"Claude",sub:"للكتابة والتفكير",caption:"Claude يساعدك في الكتابة، ترتيب الأفكار، وصناعة الأكواد."},
 {from:345,duration:165,kind:"chatgpt",title:"ChatGPT",sub:"للنصوص والصور",caption:"واستخدم ChatGPT لتوليد الأفكار والنصوص والصور."},
 {from:510,duration:210,kind:"gemini",title:"Gemini",sub:"للفيديو والمحتوى",caption:"أما Gemini فيساعدك على تحويل الفكرة إلى محتوى مرئي."},
 {from:720,duration:135,kind:"eleven",title:"ElevenLabs",sub:"للصوت والتعليق",caption:"وللتعليق الصوتي، جرّب أدوات توليد الأصوات."},
 {from:855,duration:135,kind:"canva",title:"Canva",sub:"للتصميم والإخراج",caption:"ثم اجمع عناصر تصميمك ورتبها في Canva."},
 {from:990,duration:135,kind:"compare",title:"السر مو في كثرة الأدوات",sub:"بل في اختيارها",caption:"كل أداة لها مهمة، فلا تستخدم أداة واحدة لكل شيء."},
 {from:1125,duration:126,kind:"finish",title:"اصنع محتواك",sub:"بذكاء",caption:"وقت أقل، تركيز أكبر، وجودة أفضل. ابدأ بالأداة التي تخدم هدفك."}
];

const easeIn=(f:number,delay=0)=>spring({frame:f-delay,fps:30,config:{damping:15,stiffness:105}});
const Glass:React.FC<{children:React.ReactNode;style?:React.CSSProperties}> = ({children,style})=><div style={{background:"linear-gradient(145deg,rgba(21,63,91,.94),rgba(5,27,48,.92))",border:"1px solid rgba(110,197,235,.28)",borderRadius:25,boxShadow:"0 22px 65px rgba(0,0,0,.32),inset 0 1px rgba(255,255,255,.07)",...style}}>{children}</div>;
const Logo:React.FC<{name:string;size?:number}> = ({name,size=78})=>{
 const colors:Record<string,string>={Claude:"#f6f1e8",ChatGPT:"#f8fafc",Gemini:"#f8fafc",Canva:"#12c9c0",ElevenLabs:"#f5f5f5"};
 const marks:Record<string,string>={Claude:"✳",ChatGPT:"◎",Gemini:"✦",Canva:"Canva",ElevenLabs:"eleven"};
 const ink:Record<string,string>={Claude:"#c56b45",ChatGPT:"#111827",Gemini:"#3985df",Canva:"#ffffff",ElevenLabs:"#111111"};
 return <div style={{width:size,height:size,borderRadius:name==="Canva"?20:17,background:colors[name]||C.panel,display:"grid",placeItems:"center",color:ink[name]||C.cyan,fontSize:name==="Canva"?size*.28:size*.62,fontWeight:900,boxShadow:"0 8px 28px rgba(0,0,0,.24)",transform:"rotate(-3deg)"}}>{marks[name]}</div>;
};
const Backdrop:React.FC<{seed?:number}>=({seed=0})=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 36%,#123b5a 0%,#09253f 42%,#041426 100%)"}}>
  <div style={{position:"absolute",inset:0,opacity:.18,backgroundImage:"linear-gradient(rgba(72,170,215,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(72,170,215,.18) 1px,transparent 1px)",backgroundSize:"64px 64px",transform:`translate(${(f*.17+seed*9)%64}px,${(f*.12)%64}px)`}}/>
  {Array.from({length:28},(_,i)=><i key={i} style={{position:"absolute",left:((i*137+seed*19)%97)+"%",top:((i*73+seed*31)%96)+"%",width:i%6===0?4:2,height:i%6===0?4:2,borderRadius:10,background:i%5===0?C.gold:C.cyan,opacity:.25+.55*Math.sin(f*.04+i)**2,boxShadow:"0 0 12px currentColor"}}/>)}
  <div style={{position:"absolute",width:460,height:460,left:-190,top:240,borderRadius:"50%",background:"rgba(29,157,213,.11)",filter:"blur(100px)"}}/>
  <div style={{position:"absolute",width:380,height:380,right:-160,bottom:180,borderRadius:"50%",background:"rgba(255,190,57,.08)",filter:"blur(100px)"}}/>
 </AbsoluteFill>;
};
const Header:React.FC<{step:number}> = ({step})=><div style={{position:"absolute",top:76,left:65,right:65,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:17,color:C.muted,letterSpacing:1}}><span>CONTENT TOOLKIT</span><span style={{display:"flex",gap:9,alignItems:"center"}}>{Array.from({length:8},(_,i)=><i key={i} style={{width:7,height:7,borderRadius:10,background:i===step?C.gold:"rgba(160,190,210,.3)",boxShadow:i===step?"0 0 12px "+C.gold:"none"}}/>)}</span></div>;
const Caption:React.FC<{text:string}> = ({text})=>{const f=useCurrentFrame();return <div style={{position:"absolute",bottom:160,left:70,right:70,textAlign:"center",direction:"rtl",fontSize:25,lineHeight:1.55,fontWeight:650,color:"#e5edf5",opacity:interpolate(f,[0,10,100,125],[0,1,1,0],cl),textShadow:"0 3px 18px #00101e"}}>{text}</div>};
const Title:React.FC<{a:string;b:string}> = ({a,b})=><div style={{position:"absolute",top:200,left:55,right:55,textAlign:"center",direction:"rtl",fontSize:61,lineHeight:1.2,fontWeight:900,color:C.white}}>{a}<div style={{color:C.gold,marginTop:9}}>{b}</div></div>;
const Pill:React.FC<{children:React.ReactNode;gold?:boolean}> = ({children,gold})=><span style={{padding:"9px 17px",borderRadius:30,border:"1px solid "+(gold?"rgba(255,194,61,.6)":C.line),background:gold?"rgba(255,194,61,.12)":"rgba(38,147,194,.12)",fontSize:19,color:gold?C.gold:"#b7d8e9",fontWeight:750}}>{children}</span>;

const Intro:React.FC=()=>{
 const f=useCurrentFrame();
 const items=[{n:"Claude",x:20,y:32},{n:"ChatGPT",x:70,y:37},{n:"Gemini",x:77,y:69},{n:"Canva",x:23,y:72},{n:"ElevenLabs",x:50,y:84}];
 return <AbsoluteFill><Title a="مو كل أداة" b="تصلح لكل مهمة"/><div style={{position:"absolute",top:640,left:60,right:60,height:610}}>
  <div style={{position:"absolute",left:"50%",top:"48%",width:320,height:320,marginLeft:-160,marginTop:-160,border:"1px solid rgba(67,181,226,.24)",borderRadius:"50%",transform:`rotate(${f*.28}deg)`}}/>
  <div style={{position:"absolute",left:"50%",top:"48%",width:430,height:430,marginLeft:-215,marginTop:-215,border:"1px dashed rgba(255,194,61,.28)",borderRadius:"50%",transform:`rotate(-${f*.35}deg)`}}/>
  {items.map((it,i)=>{const s=easeIn(f,i*5);const bob=Math.sin(f*.055+i*1.7)*11;return <div key={it.n} style={{position:"absolute",left:it.x+"%",top:it.y+"%",transform:`translate(-50%,-50%) translateY(${bob}px) scale(${s})`,display:"flex",flexDirection:"column",alignItems:"center",gap:9}}><Logo name={it.n} size={i===4?72:88}/><span style={{fontSize:17,color:C.white,fontWeight:750,textShadow:"0 2px 10px #000"}}>{it.n}</span></div>})}
 </div></AbsoluteFill>;
};
const Claude:React.FC=()=>{const f=useCurrentFrame();return <div style={{position:"absolute",top:540,left:55,right:55}}>
 <div style={{display:"flex",justifyContent:"center",marginBottom:22}}><Logo name="Claude" size={86}/></div>
 <div style={{textAlign:"center",fontSize:38,color:C.white,fontWeight:850}}>Claude</div><div style={{textAlign:"center",fontSize:20,color:C.muted,marginTop:8}}>الكتابة والتحليل وتوليد الأكواد</div>
 <Glass style={{marginTop:35,padding:24,transform:`translateY(${(1-easeIn(f))*35}px)`}}>
  <div style={{display:"flex",gap:10,alignItems:"center",color:C.muted,fontSize:17}}><i style={{width:8,height:8,borderRadius:9,background:"#54c79c"}}/> محادثة جديدة</div>
  <div style={{marginTop:22,padding:17,borderRadius:15,background:"rgba(3,18,32,.72)",textAlign:"right",fontSize:22,color:C.white}}>اكتب لي مقدمة جذابة لفيديو عن الذكاء الاصطناعي</div>
  <div style={{marginTop:18,display:"flex",gap:10,alignItems:"flex-start"}}><Logo name="Claude" size={37}/><div style={{color:"#d6e5ee",fontSize:21,lineHeight:1.65}}>إليك مقدمة تبدأ بسؤال يلفت الانتباه، ثم تقود المشاهد إلى الفكرة...</div></div>
  <div style={{height:7,background:"#173b54",borderRadius:8,marginTop:22,overflow:"hidden"}}><div style={{height:"100%",width:interpolate(f,[8,65],[0,100],cl)+"%",background:C.cyan}}/></div>
 </Glass>
 </div>};
const ChatGPT:React.FC=()=>{const f=useCurrentFrame();return <div style={{position:"absolute",top:510,left:50,right:50}}>
 <div style={{display:"flex",justifyContent:"center"}}><Logo name="ChatGPT" size={82}/></div><div style={{textAlign:"center",fontSize:38,color:C.white,fontWeight:850,marginTop:10}}>ChatGPT</div><div style={{textAlign:"center",fontSize:20,color:C.muted,marginTop:5}}>نصوص وأفكار وصور</div>
 <Glass style={{marginTop:27,padding:22}}>
  <div style={{padding:16,borderRadius:15,background:"rgba(3,18,32,.72)",fontSize:20,color:C.white,textAlign:"right"}}>أنشئ صورة مصغرة لفيديو عن الفضاء</div>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:17}}>
   {[0,1].map(i=><div key={i} style={{height:230,borderRadius:17,overflow:"hidden",background:"linear-gradient(145deg,#123c62,#06172b)",border:"1px solid rgba(80,175,220,.25)",opacity:easeIn(f,10+i*10),transform:`scale(${.8+.2*easeIn(f,10+i*10)})`,position:"relative"}}>
    <div style={{position:"absolute",width:150,height:150,borderRadius:"50%",background:i===0?"#287eb1":"#a36c37",filter:"blur(28px)",left:20,top:15,opacity:.7}}/><div style={{position:"absolute",width:70,height:70,borderRadius:"50%",background:"#f4d99a",right:30,top:45,boxShadow:"0 0 35px #f4d99a"}}/><div style={{position:"absolute",bottom:20,left:10,right:10,textAlign:"center",fontSize:19,color:"white",fontWeight:900}}>رحلة إلى الفضاء</div>
   </div>)}
  </div>
 </Glass></div>};
const Gemini:React.FC=()=>{const f=useCurrentFrame();return <div style={{position:"absolute",top:480,left:50,right:50}}>
 <div style={{display:"flex",justifyContent:"center"}}><Logo name="Gemini" size={83}/></div><div style={{textAlign:"center",fontSize:38,color:C.white,fontWeight:850,marginTop:9}}>Gemini</div><div style={{textAlign:"center",fontSize:20,color:C.muted,marginTop:5}}>المساعدة والفيديو</div>
 <Glass style={{marginTop:25,padding:18}}>
  <div style={{fontSize:19,color:C.white,textAlign:"right"}}>حوّل هذه الفكرة إلى مشهد فيديو قصير</div>
  <div style={{marginTop:15,height:260,borderRadius:17,overflow:"hidden",position:"relative",background:"linear-gradient(155deg,#133c5c,#071629)"}}>
   <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 40%,rgba(75,178,220,.6),transparent 35%),linear-gradient(160deg,transparent 55%,#020a14 56%)"}}/>
   <div style={{position:"absolute",left:"12%",right:"12%",top:"46%",height:2,background:"rgba(255,255,255,.45)",transform:"rotate(-12deg)"}}/>
   <div style={{position:"absolute",left:"50%",top:"42%",width:90,height:90,borderRadius:"50%",background:"#d9b77b",boxShadow:"0 0 35px #d9b77b",opacity:.8}}/>
   <div style={{position:"absolute",bottom:12,left:14,right:14,display:"flex",justifyContent:"space-between",color:"white",fontSize:15}}><span>▶ معاينة الفيديو</span><span>00:08</span></div>
  </div>
  <div style={{display:"flex",alignItems:"center",gap:12,marginTop:17}}><div style={{flex:1,height:10,borderRadius:10,background:"#183c55",overflow:"hidden"}}><div style={{height:"100%",width:interpolate(f,[8,110],[0,100],cl)+"%",background:"linear-gradient(90deg,"+C.cyan+","+C.gold+")"}}/></div><Pill gold>توليد الفيديو</Pill></div>
  <div style={{display:"flex",justifyContent:"space-between",marginTop:15}}><Pill>فكرة إلى فيديو</Pill><Pill>مشاهد متتابعة</Pill></div>
 </Glass></div>};
const Eleven:React.FC=()=>{const f=useCurrentFrame();return <div style={{position:"absolute",top:550,left:55,right:55}}>
 <div style={{display:"flex",justifyContent:"center"}}><Logo name="ElevenLabs" size={83}/></div><div style={{textAlign:"center",fontSize:36,color:C.white,fontWeight:850,marginTop:10}}>ElevenLabs</div><div style={{textAlign:"center",fontSize:20,color:C.muted,marginTop:6}}>تحويل النص إلى صوت</div>
 <Glass style={{marginTop:38,padding:25}}>
  <div style={{fontSize:18,color:C.muted,textAlign:"right"}}>النص الصوتي</div><div style={{fontSize:23,color:C.white,textAlign:"right",marginTop:12,lineHeight:1.6}}>مرحباً بك في عالم صناعة المحتوى الذكي.</div>
  <div style={{height:115,display:"flex",alignItems:"center",justifyContent:"center",gap:5,marginTop:16}}>{Array.from({length:42},(_,i)=>{const h=12+Math.abs(Math.sin(i*.67+f*.15))*70;return <i key={i} style={{width:5,height:h,borderRadius:5,background:i<interpolate(f,[0,100],[0,42],cl)?C.gold:C.cyan,opacity:.9}}/>})}</div>
  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",color:C.muted,fontSize:17}}><span>00:12</span><span>▶ تشغيل الصوت</span><span>00:42</span></div>
 </Glass></div>};
const Canva:React.FC=()=>{const f=useCurrentFrame();return <div style={{position:"absolute",top:520,left:45,right:45}}>
 <div style={{display:"flex",justifyContent:"center"}}><Logo name="Canva" size={83}/></div><div style={{textAlign:"center",fontSize:37,color:C.white,fontWeight:850,marginTop:10}}>Canva</div><div style={{textAlign:"center",fontSize:20,color:C.muted,marginTop:5}}>التصميم والإخراج</div>
 <Glass style={{marginTop:27,padding:18}}>
  <div style={{display:"flex",gap:12}}>
   <div style={{width:72,display:"flex",flexDirection:"column",gap:9}}>{["▦","T","◈","✦"].map((x,i)=><div key={x} style={{height:48,borderRadius:11,background:"rgba(41,135,181,.2)",display:"grid",placeItems:"center",color:i===1?C.gold:C.cyan,fontSize:25}}>{x}</div>)}</div>
   <div style={{flex:1,height:290,borderRadius:13,background:"linear-gradient(150deg,#17486b,#071b30)",position:"relative",overflow:"hidden",border:"1px solid rgba(93,189,228,.25)"}}>
    <div style={{position:"absolute",width:180,height:180,borderRadius:"50%",background:"#f1b44c",right:-25,top:-35,opacity:.8}}/>
    <div style={{position:"absolute",left:22,bottom:35,fontSize:29,fontWeight:900,color:"white",textAlign:"right",right:18}}>اصنع محتواك<br/><span style={{color:C.gold}}>بإبداع</span></div>
    <div style={{position:"absolute",left:18,top:22,width:80,height:80,border:"2px solid rgba(255,255,255,.5)",borderRadius:15,transform:`rotate(${f*.15}deg)`}}/>
   </div>
  </div>
  <div style={{display:"flex",justifyContent:"space-between",marginTop:14}}><Pill>قوالب جاهزة</Pill><Pill>ألوان وخطوط</Pill><Pill gold>تصدير</Pill></div>
 </Glass></div>};
const Compare:React.FC=()=>{const f=useCurrentFrame();const rows=[["Claude","كتابة","✎"],["ChatGPT","نصوص وصور","◎"],["Gemini","فيديو","✦"],["ElevenLabs","صوت","≋"],["Canva","تصميم","▧"]];return <div style={{position:"absolute",top:485,left:55,right:55}}>
 <div style={{display:"flex",justifyContent:"center",marginBottom:22}}><div style={{width:88,height:88,borderRadius:50,border:"2px solid "+C.gold,display:"grid",placeItems:"center",fontSize:43,color:C.gold}}>✦</div></div>
 <div style={{fontSize:34,textAlign:"center",fontWeight:900,color:C.white,marginBottom:25}}>كل أداة لها دور</div>
 <Glass style={{padding:17}}>{rows.map((r,i)=><div key={r[0]} style={{height:73,marginBottom:9,borderRadius:14,background:"rgba(4,22,39,.58)",display:"flex",alignItems:"center",padding:"0 15px",gap:14,opacity:easeIn(f,i*7),transform:`translateX(${(1-easeIn(f,i*7))*45}px)`}}>
  <span style={{fontSize:25,color:i===2?C.gold:C.cyan,width:36,textAlign:"center"}}>{r[2]}</span><span style={{flex:1,fontSize:21,color:C.white,fontWeight:800}}>{r[0]}</span><span style={{fontSize:20,color:C.muted}}>{r[1]}</span><span style={{fontSize:19,color:C.gold}}>←</span>
 </div>)}</Glass>
 </div>};
const Finish:React.FC=()=>{const f=useCurrentFrame();return <div style={{position:"absolute",top:420,left:45,right:45}}>
 <div style={{display:"flex",justifyContent:"center",marginBottom:20}}><div style={{width:350,height:330,borderRadius:26,border:"2px solid rgba(255,194,61,.65)",background:"linear-gradient(145deg,#16415f,#071b30)",position:"relative",boxShadow:"0 0 55px rgba(255,194,61,.12)",transform:`scale(${easeIn(f)})`}}>
  <div style={{position:"absolute",left:25,right:25,top:35,height:155,borderRadius:16,background:"radial-gradient(circle at 50% 45%,#f3c77e 0%,#a46d43 18%,#133b59 65%,#07182b 100%)"}}/>
  <div style={{position:"absolute",left:0,right:0,bottom:70,textAlign:"center",fontSize:25,color:C.white,fontWeight:900}}>محتواك جاهز</div>
  <div style={{position:"absolute",left:35,right:35,bottom:38,height:5,background:C.gold,borderRadius:5}}/>
 </div></div>
 <div style={{display:"flex",justifyContent:"center",gap:13,marginBottom:25}}><Logo name="Canva" size={54}/><Logo name="ElevenLabs" size={54}/><Logo name="ChatGPT" size={54}/><Logo name="Gemini" size={54}/></div>
 <div style={{textAlign:"center",fontSize:56,lineHeight:1.3,fontWeight:950,color:C.white}}>اصنع محتواك <span style={{color:C.gold,textDecoration:"underline",textUnderlineOffset:8}}>بذكاء</span></div>
 <div style={{textAlign:"center",fontSize:23,color:C.muted,marginTop:17}}>الذكاء الاصطناعي في صناعة المحتوى</div>
 </div>};
const SceneBody:React.FC<{kind:string;step:number}> = ({kind,step})=><AbsoluteFill><Backdrop seed={step}/><Header step={step}/>
 {kind==="intro"?<Intro/>:kind==="claude"?<><Title a="Claude" b="للكتابة والتفكير"/><Claude/></>:kind==="chatgpt"?<><Title a="ChatGPT" b="للنصوص والصور"/><ChatGPT/></>:kind==="gemini"?<><Title a="Gemini" b="للفيديو والمحتوى"/><Gemini/></>:kind==="eleven"?<><Title a="ElevenLabs" b="للصوت والتعليق"/><Eleven/></>:kind==="canva"?<><Title a="Canva" b="للتصميم والإخراج"/><Canva/></>:kind==="compare"?<><Title a="السر مو في كثرة الأدوات" b="بل في اختيارها"/><Compare/></>:<><Finish/></>}
 <Caption text={beats[step].caption}/>
 </AbsoluteFill>;

export const MainVideo:React.FC=()=>{
 const frame=useCurrentFrame();
 const active=beats.findIndex(b=>frame>=b.from&&frame<b.from+b.duration);
 const step=Math.max(0,active);
 const local=frame-beats[step].from;
 const wipe=interpolate(local,[0,8,20],[1,0,0],cl);
 const gold=interpolate(local,[0,12,22],[0,1,0],cl);
 return <AbsoluteFill style={{background:C.bg,fontFamily:"Arial,'Noto Sans Arabic',sans-serif"}}>
  <Audio src={staticFile("voice.mp3")} volume={1}/>
  {beats.map((b,i)=><Sequence key={b.kind} from={b.from} durationInFrames={b.duration}><SceneBody kind={b.kind} step={i}/></Sequence>)}
  <div style={{position:"absolute",top:0,bottom:0,width:5,left:interpolate(local,[0,18],[0,1080],cl),opacity:gold,background:C.gold,boxShadow:"0 0 28px 8px rgba(255,194,61,.9)"}}/>
  <div style={{position:"absolute",top:0,bottom:0,left:0,right:0,background:"linear-gradient(90deg,rgba(255,194,61,.22),transparent 38%)",opacity:gold*.7}}/>
  <div style={{position:"absolute",left:50,right:50,top:37,height:4,background:"rgba(255,255,255,.12)",borderRadius:5,overflow:"hidden"}}><div style={{height:"100%",width:(frame/1251*100)+"%",background:"linear-gradient(90deg,"+C.cyan+","+C.gold+")"}}/></div>
  <div style={{position:"absolute",left:58,right:58,bottom:65,display:"flex",justifyContent:"space-between",fontSize:15,color:"rgba(170,199,217,.58)"}}><span>SMART CONTENT WORKFLOW</span><span>01 / STUDIO</span></div>
 </AbsoluteFill>;
};
