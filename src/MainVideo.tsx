import React from "react";
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame} from "remotion";

const C = {bg:"#041426", navy:"#08243b", panel:"#0b2d49", panel2:"#103b5b", cyan:"#43c7ef", blue:"#4b91dc", gold:"#ffc64b", white:"#f5f8fc", muted:"#9cb4c7", line:"rgba(115,196,232,.24)", green:"#55d6ad"};
const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};
const cl = clamp;
const ease = Easing.bezier(.18,.78,.22,1);
const scenes = [
 {from:0,duration:210,id:"intro",caption:"اختيار الأداة المناسبة يوفر وقتك ويقوي النتيجة."},
 {from:210,duration:171,id:"claude",caption:"للكتابة والتحليل وبناء الأفكار والأكواد."},
 {from:381,duration:84,id:"chatgpt",caption:"للعصف الذهني وصناعة النصوص والصور."},
 {from:465,duration:219,id:"gemini",caption:"لتحويل الفكرة إلى مشاهد ومحتوى مرئي."},
 {from:684,duration:81,id:"voice",caption:"لإنشاء تعليق صوتي وموجات صوتية طبيعية."},
 {from:765,duration:126,id:"canva",caption:"لتجميع العناصر وتصميم الشكل النهائي."},
 {from:891,duration:105,id:"compare",caption:"لا تبحث عن أداة واحدة لكل شيء؛ وزع المهام."},
 {from:996,duration:255,id:"end",caption:"ابدأ بالمهمة، ثم اختر الأداة التي تخدمها."}
];
const pop=(f:number,d=0)=>spring({frame:f-d,fps:30,config:{damping:16,stiffness:115,mass:.8}});
const fade=(f:number,d=0)=>interpolate(f,[d,d+12],[0,1],clamp);
const Panel:React.FC<{children:React.ReactNode;style?:React.CSSProperties}> = ({children,style}) => <div style={{background:"linear-gradient(145deg,rgba(17,57,84,.96),rgba(5,25,44,.96))",border:"1px solid rgba(116,199,232,.25)",borderRadius:25,boxShadow:"0 24px 70px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.07)",...style}}>{children}</div>;
const Glow:React.FC<{x:string;y:string;color?:string;size?:number}> = ({x,y,color=C.cyan,size=300})=><div style={{position:"absolute",left:x,top:y,width:size,height:size,borderRadius:"50%",background:color,filter:"blur(100px)",opacity:.12,pointerEvents:"none"}}/>;
const Backdrop:React.FC<{seed:number}> = ({seed})=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{overflow:"hidden",background:"radial-gradient(ellipse at 48% 32%,#123b59 0%,#08253e 38%,#031323 100%)"}}>
  <div style={{position:"absolute",inset:0,opacity:.13,backgroundImage:"linear-gradient(rgba(87,177,219,.28) 1px,transparent 1px),linear-gradient(90deg,rgba(87,177,219,.28) 1px,transparent 1px)",backgroundSize:"72px 72px",transform:"translate("+(f*.12%72)+"px,"+(f*.08%72)+"px)"}}/>
  {Array.from({length:34},(_,i)=><i key={i} style={{position:"absolute",left:((i*139+seed*17)%98)+"%",top:((i*71+seed*29)%98)+"%",width:i%7===0?4:2,height:i%7===0?4:2,borderRadius:10,background:i%6===0?C.gold:C.cyan,opacity:.18+.48*Math.pow(Math.sin(f*.035+i),2),boxShadow:"0 0 12px currentColor"}}/>)}
  <Glow x="-12%" y="24%" color="#168bc1" size={430}/><Glow x="76%" y="68%" color="#c58a32" size={350}/>
  <div style={{position:"absolute",left:"-20%",right:"-20%",bottom:"8%",height:1,background:"linear-gradient(90deg,transparent,rgba(69,174,217,.28),transparent)"}}/>
 </AbsoluteFill>;
};
const Brand:React.FC<{name:string;size?:number}> = ({name,size=76})=>{
 const bg:Record<string,string>={Claude:"#f8f3ed",ChatGPT:"#f7fafb",Gemini:"#f9fbff",Canva:"linear-gradient(135deg,#14c8c5,#2878dc)",ElevenLabs:"#f5f6f7"};
 const fg:Record<string,string>={Claude:"#c46d45",ChatGPT:"#182d2a",Gemini:"#4287e8",Canva:"#ffffff",ElevenLabs:"#17212a"};
 return <div style={{width:size,height:size,flexShrink:0,borderRadius:name==="Canva"?22:19,background:bg[name],color:fg[name],display:"grid",placeItems:"center",boxShadow:"0 9px 30px rgba(0,0,0,.3)",border:"1px solid rgba(255,255,255,.22)",fontWeight:900,position:"relative",overflow:"hidden"}}>
  {name==="Claude"?<svg width={size*.57} height={size*.57} viewBox="0 0 64 64"><g stroke="#c46d45" strokeWidth="4.2" strokeLinecap="round">{Array.from({length:12},(_,i)=><line key={i} x1="32" y1="7" x2="32" y2="23" transform={"rotate("+(i*30)+" 32 32)"}/>)}</g></svg>:null}
  {name==="ChatGPT"?<svg width={size*.66} height={size*.66} viewBox="0 0 64 64" fill="none" stroke="#182d2a" strokeWidth="4" strokeLinecap="round"><path d="M32 9c8-5 19 1 19 10 9 5 9 18 1 23 0 10-11 16-20 10-9 5-20-1-20-10-9-5-9-18-1-23 0-10 11-16 21-10Z"/><path d="m23 17 18 10v19M13 25l18 10 20-11M13 43l18-10 20 11"/></svg>:null}
  {name==="Gemini"?<svg width={size*.66} height={size*.66} viewBox="0 0 64 64"><defs><linearGradient id="gemMark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4e9bfa"/><stop offset=".52" stopColor="#9a6cf4"/><stop offset="1" stopColor="#e7b64c"/></linearGradient></defs><path d="M32 3C36 20 44 28 61 32 44 36 36 44 32 61 28 44 20 36 3 32 20 28 28 20 32 3Z" fill="url(#gemMark)"/></svg>:null}
  {name==="ElevenLabs"?<div style={{display:"flex",gap:3,alignItems:"center",height:size*.48}}>{[.4,.8,1,.66,.92,.5].map((v,i)=><i key={i} style={{width:3,height:size*.48*v,borderRadius:4,background:"#18212b"}}/>)}</div>:null}
  {name==="Canva"?<span style={{fontSize:size*.28,fontFamily:"Georgia,serif",fontStyle:"italic",letterSpacing:-1}}>Canva</span>:null}
 </div>;
};
const Topline:React.FC<{step:number;label:string}> = ({step,label})=><div style={{position:"absolute",top:63,left:62,right:62,display:"flex",alignItems:"center",justifyContent:"space-between",color:"#a9c1d2",fontSize:15,letterSpacing:2}}><span>SMART CONTENT / {label}</span><div style={{display:"flex",gap:7}}>{scenes.map((s,i)=><i key={s.id} style={{width:i===step?22:7,height:7,borderRadius:8,background:i===step?C.gold:"rgba(171,202,220,.28)",boxShadow:i===step?"0 0 12px rgba(255,198,75,.7)":"none"}}/>)}</div></div>;
const Head:React.FC<{eyebrow:string;title:string;accent?:string}> = ({eyebrow,title,accent})=><div style={{position:"absolute",top:165,left:58,right:58,textAlign:"center",direction:"rtl"}}>
 <div style={{fontSize:17,color:C.cyan,fontWeight:800,letterSpacing:1,marginBottom:17}}>{eyebrow}</div>
 <div style={{fontSize:53,lineHeight:1.23,fontWeight:950,color:C.white,textShadow:"0 4px 24px rgba(0,0,0,.35)"}}>{title} {accent?<span style={{color:C.gold}}>{accent}</span>:null}</div>
</div>;
const Caption:React.FC<{text:string}> = ({text})=>{const f=useCurrentFrame();return <div style={{position:"absolute",bottom:118,left:65,right:65,textAlign:"center",direction:"rtl",fontSize:22,lineHeight:1.5,fontWeight:700,color:"#f0f6fa",padding:"13px 20px",borderRadius:16,background:"rgba(2,15,27,.68)",border:"1px solid rgba(110,184,219,.17)",opacity:interpolate(f,[0,12,100,120],[0,1,1,.85],cl),textShadow:"0 2px 12px #00101e"}}>{text}</div>};
const BrandTile:React.FC<{name:string;task:string;delay?:number}> = ({name,task,delay=0})=>{const f=useCurrentFrame();return <div style={{display:"flex",alignItems:"center",gap:15,padding:"13px 17px",borderRadius:19,background:"linear-gradient(110deg,rgba(19,62,91,.94),rgba(6,28,48,.9))",border:"1px solid rgba(109,190,225,.22)",opacity:fade(f,delay),transform:"translateY("+(1-pop(f,delay))*20+"px)"}}><Brand name={name} size={52}/><div style={{textAlign:"right",direction:"rtl",flex:1}}><div style={{fontSize:21,color:C.white,fontWeight:900}}>{name}</div><div style={{fontSize:16,color:C.muted,marginTop:4}}>{task}</div></div><span style={{color:C.gold,fontSize:24}}>✦</span></div>};

const Intro:React.FC=()=>{
 const f=useCurrentFrame();const tools=[["Claude","كتابة"],["ChatGPT","أفكار وصور"],["Gemini","فيديو"],["ElevenLabs","صوت"],["Canva","تصميم"]];
 return <AbsoluteFill><Backdrop seed={1}/><Topline step={0} label="THE RIGHT TOOL"/>
  <div style={{position:"absolute",top:190,left:55,right:55,textAlign:"center",direction:"rtl"}}>
   <div style={{fontSize:20,color:C.cyan,fontWeight:800,letterSpacing:1}}>دليل سريع لصناعة المحتوى</div>
   <div style={{fontSize:66,lineHeight:1.25,fontWeight:950,color:C.white,marginTop:18}}>مو كل أداة</div>
   <div style={{fontSize:70,lineHeight:1.25,fontWeight:950,color:C.gold,textShadow:"0 0 32px rgba(255,190,62,.2)"}}>تصلح لكل مهمة</div>
   <div style={{fontSize:20,color:C.muted,marginTop:14}}>خمس أدوات، وخمس مهام مختلفة</div>
  </div>
  <div style={{position:"absolute",top:650,left:62,right:62,height:570}}>
   <div style={{position:"absolute",left:"50%",top:"45%",width:390,height:390,marginLeft:-195,marginTop:-195,borderRadius:"50%",border:"1px solid rgba(75,187,229,.3)",transform:"rotate("+(f*.18)+"deg)"}}/>
   <div style={{position:"absolute",left:"50%",top:"45%",width:500,height:500,marginLeft:-250,marginTop:-250,borderRadius:"50%",border:"1px dashed rgba(255,198,75,.25)",transform:"rotate(-"+(f*.13)+"deg)"}}/>
   <div style={{position:"absolute",left:"50%",top:"45%",width:190,height:190,marginLeft:-95,marginTop:-95,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%,#286f98,#092b46 68%,#041626)",border:"1px solid rgba(107,207,240,.45)",boxShadow:"0 0 70px rgba(44,172,220,.2)",display:"grid",placeItems:"center",transform:"scale("+(1+Math.sin(f*.06)*.025)+")"}}>
    <div style={{textAlign:"center",direction:"rtl",fontSize:23,color:C.white,fontWeight:900}}>صناعة<br/><span style={{color:C.gold}}>المحتوى</span></div>
   </div>
   {tools.map((t,i)=>{const angle=(-90+i*72+f*.12)*Math.PI/180;const x=50+39*Math.cos(angle);const y=45+39*Math.sin(angle);return <div key={t[0]} style={{position:"absolute",left:x+"%",top:y+"%",transform:"translate(-50%,-50%) scale("+pop(f,i*7)+")",display:"flex",flexDirection:"column",alignItems:"center",gap:8}}><Brand name={t[0]} size={i===4?74:82}/><span style={{fontSize:17,color:C.white,fontWeight:800,textShadow:"0 2px 12px #000"}}>{t[0]}</span></div>})}
  </div>
  <div style={{position:"absolute",bottom:240,left:80,right:80,display:"flex",justifyContent:"center",gap:10}}>{["كتابة","صور","فيديو","صوت","تصميم"].map((x,i)=><span key={x} style={{padding:"9px 14px",borderRadius:30,background:"rgba(30,107,145,.2)",border:"1px solid rgba(90,185,225,.2)",fontSize:15,color:i===2?C.gold:"#c6dce9"}}>{x}</span>)}</div>
 </AbsoluteFill>;
};

const ClaudeScene:React.FC=()=>{
 const f=useCurrentFrame();return <AbsoluteFill><Backdrop seed={2}/><Topline step={1} label="WRITING / REASONING"/><Head eyebrow="01 — THINK & BUILD" title="Claude" accent="للكتابة والتحليل"/>
  <div style={{position:"absolute",top:390,left:55,right:55,display:"flex",alignItems:"center",justifyContent:"center",gap:17}}><Brand name="Claude" size={75}/><div style={{direction:"rtl",fontSize:19,color:C.muted}}>من فكرة أولية إلى مسودة منظمة</div></div>
  <Panel style={{position:"absolute",top:520,left:48,right:48,padding:22,transform:"translateY("+(1-pop(f))*35+"px)"}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",color:C.muted,fontSize:15}}><span>● محادثة جديدة</span><span>CLAUDE / WORKSPACE</span></div>
   <div style={{marginTop:20,padding:18,borderRadius:15,background:"rgba(1,15,27,.72)",textAlign:"right",direction:"rtl",color:C.white,fontSize:22,lineHeight:1.5}}>اكتب خطة لفيديو يشرح فكرة معقدة ببساطة</div>
   <div style={{display:"flex",gap:12,alignItems:"flex-start",marginTop:20}}><Brand name="Claude" size={43}/><div style={{flex:1,direction:"rtl",textAlign:"right",color:"#dceaf2",fontSize:19,lineHeight:1.7}}>ابدأ بتحديد الفكرة الأساسية، ثم قسّمها إلى خطوات قصيرة، واربط كل خطوة بمثال واضح.</div></div>
   <div style={{height:8,borderRadius:8,background:"#183b53",marginTop:20,overflow:"hidden"}}><div style={{height:"100%",width:interpolate(f,[12,75],[0,100],clamp)+"%",background:"linear-gradient(90deg,"+C.cyan+","+C.gold+")"}}/></div>
   <div style={{display:"flex",justifyContent:"space-between",marginTop:19,gap:10}}>{["تحليل الفكرة","ترتيب النقاط","صياغة المسودة"].map((x,i)=><div key={x} style={{flex:1,textAlign:"center",padding:"12px 5px",borderRadius:12,background:"rgba(42,131,170,.13)",color:i===2?C.gold:"#c9dce8",fontSize:15}}>{x}</div>)}</div>
  </Panel>
  <Panel style={{position:"absolute",top:850,left:55,right:55,padding:20}}><div style={{display:"flex",justifyContent:"space-between",color:C.muted,fontSize:14}}><span>OUTPUT / STRUCTURED DRAFT</span><span style={{color:C.green}}>● جاهز للمراجعة</span></div><div style={{display:"flex",gap:14,marginTop:16}}><div style={{flex:1,direction:"rtl",textAlign:"right",color:C.white}}><div style={{fontSize:19,fontWeight:900,marginBottom:9}}>ملخص الفكرة</div><div style={{fontSize:16,color:C.muted,lineHeight:1.7}}>مقدمة واضحة، ثلاث نقاط رئيسية، وخاتمة تدعو للتفاعل.</div></div><div style={{width:190,padding:14,borderRadius:13,background:"rgba(1,15,27,.68)",border:"1px solid rgba(96,180,215,.2)"}}><div style={{height:7,width:"85%",background:C.cyan,borderRadius:8,marginBottom:9}}/><div style={{height:7,width:"66%",background:"#668ba2",borderRadius:8,marginBottom:9}}/><div style={{height:7,width:"76%",background:"#668ba2",borderRadius:8,marginBottom:9}}/><div style={{height:7,width:"48%",background:C.gold,borderRadius:8}}/></div></div></Panel>
  <div style={{position:"absolute",top:1130,left:75,right:75,display:"flex",gap:12}}><Panel style={{flex:1,padding:17,textAlign:"center"}}><div style={{fontSize:28,color:C.cyan}}>✎</div><div style={{fontSize:17,color:C.white}}>كتابة</div></Panel><Panel style={{flex:1,padding:17,textAlign:"center"}}><div style={{fontSize:28,color:C.gold}}>⌘</div><div style={{fontSize:17,color:C.white}}>أكواد</div></Panel><Panel style={{flex:1,padding:17,textAlign:"center"}}><div style={{fontSize:28,color:C.cyan}}>◇</div><div style={{fontSize:17,color:C.white}}>تحليل</div></Panel></div>
  <Caption text={scenes[1].caption}/>
 </AbsoluteFill>;
};

const ChatGPTScene:React.FC=()=>{
 const f=useCurrentFrame();const tiles=[["فكرة","عنوان جذاب"],["صورة","مشهد فضائي"],["نص","مقدمة الفيديو"],["خطة","ترتيب المحتوى"]];
 return <AbsoluteFill><Backdrop seed={3}/><Topline step={2} label="IDEAS / TEXT / IMAGE"/><Head eyebrow="02 — CREATE" title="ChatGPT" accent="للأفكار والصور"/>
  <div style={{position:"absolute",top:380,left:55,right:55,display:"flex",justifyContent:"center",alignItems:"center",gap:16}}><Brand name="ChatGPT" size={72}/><div style={{fontSize:18,color:C.muted}}>من الطلب إلى مخرجات متعددة</div></div>
  <Panel style={{position:"absolute",top:500,left:45,right:45,padding:19}}>
   <div style={{fontSize:15,color:C.muted,textAlign:"right"}}>اكتب طلبك هنا</div><div style={{marginTop:12,padding:16,borderRadius:14,background:"rgba(1,14,25,.75)",textAlign:"right",direction:"rtl",fontSize:20,color:C.white}}>اصنع محتوى بصرياً لفيديو عن الفضاء</div>
   <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:17}}>
    {tiles.map((t,i)=><div key={t[0]} style={{height:220,borderRadius:16,overflow:"hidden",position:"relative",background:["linear-gradient(145deg,#154a70,#071a30)","linear-gradient(145deg,#283f6b,#101d39)","linear-gradient(145deg,#31566c,#0a263a)","linear-gradient(145deg,#614b34,#182b40)"][i],border:"1px solid rgba(100,190,225,.22)",opacity:fade(f,8+i*9),transform:"translateY("+(1-pop(f,8+i*9))*24+"px)"}}>
     <div style={{position:"absolute",width:150,height:150,borderRadius:"50%",background:["#e5b96b","#8c83d9","#4ca7c7","#c18d51"][i],filter:"blur(27px)",opacity:.75,left:i%2?65:5,top:5}}/>
     <div style={{position:"absolute",width:65,height:65,borderRadius:"50%",background:"#f6d99b",right:22,top:35,boxShadow:"0 0 30px rgba(255,220,150,.55)"}}/>
     <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"38px 12px 13px",background:"linear-gradient(transparent,rgba(1,12,23,.92))",textAlign:"right",direction:"rtl"}}><div style={{fontSize:13,color:C.cyan}}>{t[0]}</div><div style={{fontSize:18,color:C.white,fontWeight:850}}>{t[1]}</div></div>
    </div>)}
   </div>
  </Panel>
  <div style={{position:"absolute",top:1140,left:62,right:62,display:"flex",gap:12}}>{[["01","اطلب","حدد المطلوب"],["02","ولّد","أنشئ المخرجات"],["03","حسّن","راجع النتيجة"]].map((x,i)=><Panel key={x[0]} style={{flex:1,padding:17,textAlign:"center",opacity:fade(f,i*8)}}><div style={{fontSize:14,color:C.gold}}>{x[0]}</div><div style={{fontSize:20,color:C.white,fontWeight:900,marginTop:6}}>{x[1]}</div><div style={{fontSize:14,color:C.muted,marginTop:5}}>{x[2]}</div></Panel>)}</div>
  <Caption text={scenes[2].caption}/>
 </AbsoluteFill>;
};

const GeminiScene:React.FC=()=>{
 const f=useCurrentFrame();return <AbsoluteFill><Backdrop seed={4}/><Topline step={3} label="VIDEO / VISUAL"/><Head eyebrow="03 — MAKE IT MOVE" title="Gemini" accent="للمحتوى المرئي"/>
  <div style={{position:"absolute",top:380,left:55,right:55,display:"flex",alignItems:"center",justifyContent:"center",gap:15}}><Brand name="Gemini" size={73}/><div style={{fontSize:18,color:C.muted}}>حوّل الوصف إلى مشهد قابل للمعاينة</div></div>
  <Panel style={{position:"absolute",top:500,left:42,right:42,padding:17}}>
   <div style={{display:"flex",justifyContent:"space-between",fontSize:14,color:C.muted}}><span>VIDEO GENERATION</span><span>SCENE 01 / 03</span></div>
   <div style={{height:390,marginTop:14,borderRadius:17,overflow:"hidden",position:"relative",background:"linear-gradient(180deg,#244d69 0%,#172d4a 45%,#081827 100%)"}}>
    <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 52% 35%,rgba(247,198,125,.8),transparent 18%),linear-gradient(180deg,transparent 54%,rgba(2,10,20,.9) 100%)"}}/>
    <div style={{position:"absolute",left:"-8%",right:"-8%",bottom:"-4%",height:"48%",background:"linear-gradient(160deg,#1c5671,#071727 70%)",clipPath:"polygon(0 60%,20% 32%,36% 56%,54% 17%,72% 52%,100% 25%,100% 100%,0 100%)"}}/>
    <div style={{position:"absolute",left:"50%",top:"43%",width:88,height:88,marginLeft:-44,marginTop:-44,borderRadius:"50%",background:"rgba(2,15,28,.58)",border:"1px solid rgba(255,255,255,.55)",display:"grid",placeItems:"center",boxShadow:"0 0 40px rgba(75,195,235,.25)"}}><div style={{marginLeft:7,width:0,height:0,borderTop:"14px solid transparent",borderBottom:"14px solid transparent",borderLeft:"21px solid white"}}/></div>
    <div style={{position:"absolute",left:17,right:17,bottom:15,display:"flex",justifyContent:"space-between",color:"#eaf3f8",fontSize:14}}><span>معاينة المشهد</span><span>00:08 / 00:24</span></div>
   </div>
   <div style={{display:"flex",gap:7,marginTop:14}}>{[0,1,2,3,4,5].map((x)=><div key={x} style={{height:48,flex:1,borderRadius:7,background:"linear-gradient(135deg,"+(x%2?"#23536f":"#31516d")+",#071a2b)",border:"1px solid rgba(110,190,225,.18)",opacity:fade(f,x*5)}}/>)}</div>
   <div style={{height:8,background:"#173b54",borderRadius:8,marginTop:14,overflow:"hidden"}}><div style={{height:"100%",width:interpolate(f,[5,115],[0,100],clamp)+"%",background:"linear-gradient(90deg,"+C.cyan+","+C.gold+")"}}/></div>
   <div style={{display:"flex",justifyContent:"space-between",marginTop:12,fontSize:14,color:C.muted}}><span>توليد المشاهد</span><span style={{color:C.gold}}>معاينة متحركة</span></div>
  </Panel>
  <div style={{position:"absolute",top:1125,left:50,right:50,display:"flex",gap:11}}>{[["01","المشهد الأول","افتتاحية"],["02","المشهد الثاني","تفاصيل"],["03","المشهد الثالث","خاتمة"]].map((x,i)=><Panel key={x[0]} style={{flex:1,padding:15,opacity:fade(f,10+i*9)}}><div style={{height:72,borderRadius:10,background:"linear-gradient(145deg,"+(i===1?"#2a5c78":"#17415d")+",#061a2d)",border:"1px solid rgba(112,194,225,.2)",display:"grid",placeItems:"center",color:C.gold,fontSize:25}}>{i===0?"◉":i===1?"✦":"▶"}</div><div style={{fontSize:16,color:C.white,textAlign:"right",direction:"rtl",marginTop:10,fontWeight:800}}>{x[1]}</div><div style={{fontSize:13,color:C.muted,textAlign:"right",direction:"rtl",marginTop:4}}>{x[2]}</div></Panel>)}</div>
  <Caption text={scenes[3].caption}/>
 </AbsoluteFill>;
};

const VoiceScene:React.FC=()=>{
 const f=useCurrentFrame();return <AbsoluteFill><Backdrop seed={5}/><Topline step={4} label="VOICE / AUDIO"/><Head eyebrow="04 — GIVE IT A VOICE" title="ElevenLabs" accent="للصوت والتعليق"/>
  <div style={{position:"absolute",top:390,left:55,right:55,display:"flex",alignItems:"center",justifyContent:"center",gap:15}}><Brand name="ElevenLabs" size={72}/><div style={{fontSize:18,color:C.muted}}>نص يتحول إلى أداء صوتي</div></div>
  <Panel style={{position:"absolute",top:530,left:45,right:45,padding:24}}>
   <div style={{fontSize:15,color:C.cyan,textAlign:"right"}}>VOICE STUDIO / ARABIC</div>
   <div style={{marginTop:18,padding:20,borderRadius:15,background:"rgba(1,15,27,.72)",textAlign:"right",direction:"rtl",fontSize:23,lineHeight:1.7,color:C.white}}>مرحباً بك في عالم صناعة المحتوى الذكي. صوتك يضيف الحياة إلى الفكرة.</div>
   <div style={{height:155,display:"flex",alignItems:"center",justifyContent:"center",gap:5,marginTop:18}}>{Array.from({length:49},(_,i)=>{const h=14+Math.abs(Math.sin(i*.61+f*.19))*95;return <i key={i} style={{width:5,height:h,borderRadius:5,background:i<interpolate(f,[0,105],[0,49],clamp)?C.gold:C.cyan,opacity:.9,boxShadow:i%4===0?"0 0 10px rgba(65,195,235,.25)":"none"}}/>})}</div>
   <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",color:C.muted,fontSize:15}}><span>00:08</span><span style={{color:C.gold}}>▶ تشغيل العينة</span><span>00:24</span></div>
   <div style={{height:1,background:"rgba(125,194,223,.18)",margin:"20px 0"}}/>
   <div style={{display:"flex",justifyContent:"space-between",fontSize:16,color:C.white}}><span>العربية</span><span>نبرة واضحة • إيقاع متوازن</span></div>
  </Panel>
  <div style={{position:"absolute",top:1080,left:55,right:55,display:"flex",gap:12}}><Panel style={{flex:1,padding:18}}><div style={{fontSize:14,color:C.cyan,textAlign:"right"}}>VOICE SETTINGS</div><div style={{display:"flex",justifyContent:"space-between",marginTop:17,color:C.white,fontSize:15}}><span>السرعة</span><span>طبيعي</span></div><div style={{height:6,background:"#1b4059",borderRadius:8,marginTop:9}}><div style={{width:"62%",height:"100%",background:C.gold,borderRadius:8}}/></div><div style={{display:"flex",justifyContent:"space-between",marginTop:17,color:C.white,fontSize:15}}><span>وضوح الصوت</span><span>مرتفع</span></div><div style={{height:6,background:"#1b4059",borderRadius:8,marginTop:9}}><div style={{width:"84%",height:"100%",background:C.cyan,borderRadius:8}}/></div></Panel><Panel style={{width:230,padding:18,textAlign:"center"}}><div style={{fontSize:28,color:C.gold}}>♫</div><div style={{fontSize:17,color:C.white,fontWeight:900,marginTop:8}}>معاينة الصوت</div><div style={{fontSize:14,color:C.muted,marginTop:7}}>استمع ثم اعتمد</div><div style={{marginTop:12,padding:9,borderRadius:20,background:"rgba(65,184,221,.14)",color:C.cyan}}>▶ تشغيل</div></Panel></div>
  <Caption text={scenes[4].caption}/>
 </AbsoluteFill>;
};

const CanvaScene:React.FC=()=>{
 const f=useCurrentFrame();return <AbsoluteFill><Backdrop seed={6}/><Topline step={5} label="DESIGN / EXPORT"/><Head eyebrow="05 — PUT IT TOGETHER" title="Canva" accent="للتصميم والإخراج"/>
  <div style={{position:"absolute",top:390,left:55,right:55,display:"flex",alignItems:"center",justifyContent:"center",gap:15}}><Brand name="Canva" size={73}/><div style={{fontSize:18,color:C.muted}}>رتّب العناصر في تصميم واحد</div></div>
  <Panel style={{position:"absolute",top:515,left:38,right:38,padding:15}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:14,color:C.muted,marginBottom:13}}><span>DESIGN EDITOR</span><span style={{color:C.gold}}>● حفظ تلقائي</span></div>
   <div style={{display:"flex",gap:11}}>
    <div style={{width:64,display:"flex",flexDirection:"column",gap:9}}>{["▦","T","◈","✦","◉"].map((x,i)=><div key={x} style={{height:52,borderRadius:11,display:"grid",placeItems:"center",background:"rgba(49,143,181,.16)",border:"1px solid rgba(98,188,222,.18)",color:i===1?C.gold:C.cyan,fontSize:25}}>{x}</div>)}</div>
    <div style={{flex:1,height:440,borderRadius:13,background:"#0b2b45",position:"relative",overflow:"hidden",border:"1px solid rgba(100,191,226,.25)"}}>
     <div style={{position:"absolute",inset:0,background:"linear-gradient(145deg,#184a69,#071a2c)"}}/>
     <div style={{position:"absolute",width:220,height:220,borderRadius:"50%",background:"#e5a94c",right:-38,top:-55,filter:"blur(2px)",opacity:.88}}/>
     <div style={{position:"absolute",left:24,right:24,top:75,height:170,borderRadius:15,background:"linear-gradient(135deg,rgba(44,116,155,.65),rgba(5,22,39,.25))",border:"1px solid rgba(255,255,255,.25)"}}/>
     <svg style={{position:"absolute",left:"50%",top:88,transform:"translateX(-50%)",filter:"drop-shadow(0 9px 12px rgba(0,0,0,.3))"}} width="190" height="160" viewBox="0 0 190 160"><path d="M68 22 C55 7 80 2 72 -10 M99 22 C86 7 111 2 103 -10 M130 22 C117 7 142 2 134 -10" fill="none" stroke="#f4d7a1" strokeWidth="5" strokeLinecap="round" opacity={.75+.2*Math.sin(f*.08)}/><path d="M42 45 H133 L124 108 Q88 135 52 108 Z" fill="#f7ead2" stroke="#d49a4b" strokeWidth="5"/><path d="M133 57 C170 48 174 96 126 96" fill="none" stroke="#e8c38b" strokeWidth="11" strokeLinecap="round"/><path d="M50 113 Q88 134 126 113" fill="none" stroke="#b87b37" strokeWidth="4"/><ellipse cx="88" cy="133" rx="68" ry="10" fill="#e7c58d" stroke="#f7ead2" strokeWidth="4"/><path d="M62 63 H114" stroke="#d5a86c" strokeWidth="3" opacity=".65"/></svg>
     <div style={{position:"absolute",left:35,right:28,bottom:88,textAlign:"right",direction:"rtl",fontSize:34,lineHeight:1.35,fontWeight:950,color:C.white}}>اصنع محتواك<br/><span style={{color:C.gold}}>بإبداع</span></div>
     <div style={{position:"absolute",left:22,bottom:26,padding:"8px 14px",borderRadius:20,background:C.gold,color:"#172332",fontSize:14,fontWeight:900}}>ابدأ الآن</div>
     <div style={{position:"absolute",left:13,top:13,width:45,height:45,border:"2px solid "+C.gold,borderRadius:8,transform:"rotate("+(f*.12)+"deg)"}}/>
    </div>
   </div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:15}}><span style={{fontSize:14,color:C.muted}}>قوالب • ألوان • خطوط</span><span style={{padding:"10px 18px",borderRadius:25,background:C.gold,color:"#172333",fontSize:15,fontWeight:900}}>تصدير التصميم ↗</span></div>
  </Panel>
  <div style={{position:"absolute",top:1110,left:50,right:50}}><div style={{fontSize:15,color:C.cyan,textAlign:"right",marginBottom:12}}>عناصر التصميم</div><div style={{display:"flex",gap:11}}>{["صورة","عنوان","أيقونة","لون"].map((x,i)=><Panel key={x} style={{flex:1,padding:14,textAlign:"center",opacity:fade(f,8+i*7)}}><div style={{height:60,borderRadius:10,background:["linear-gradient(135deg,#1b5473,#0a263d)","linear-gradient(135deg,#c58d40,#17374e)","linear-gradient(135deg,#225b77,#0a263d)","linear-gradient(135deg,#d7a34c,#225b77)"][i],marginBottom:9}}/><div style={{fontSize:15,color:C.white}}>{x}</div></Panel>)}</div></div>
  <Caption text={scenes[5].caption}/>
 </AbsoluteFill>;
};

const CompareScene:React.FC=()=>{
 const f=useCurrentFrame();const rows=[["Claude","كتابة وتحليل"],["ChatGPT","أفكار ونصوص وصور"],["Gemini","محتوى مرئي"],["ElevenLabs","تعليق صوتي"],["Canva","تصميم وإخراج"]];
 return <AbsoluteFill><Backdrop seed={7}/><Topline step={6} label="THE RIGHT WORKFLOW"/><Head eyebrow="ONE TOOL ≠ EVERY TASK" title="السر ليس في كثرة الأدوات" accent="بل في توزيع المهام"/>
  <Panel style={{position:"absolute",top:440,left:48,right:48,padding:18}}>
   {rows.map((r,i)=><div key={r[0]} style={{display:"flex",alignItems:"center",gap:14,padding:"13px 12px",marginBottom:10,borderRadius:15,background:"rgba(2,17,31,.64)",border:"1px solid rgba(103,184,219,.13)",opacity:fade(f,i*8),transform:"translateX("+(1-pop(f,i*8))*35+"px)"}}>
    <Brand name={r[0]} size={48}/><div style={{flex:1,textAlign:"right",direction:"rtl"}}><div style={{fontSize:20,color:C.white,fontWeight:900}}>{r[0]}</div><div style={{fontSize:15,color:C.muted,marginTop:3}}>{r[1]}</div></div><div style={{width:38,height:38,borderRadius:12,background:"rgba(255,198,75,.12)",display:"grid",placeItems:"center",color:C.gold,fontSize:22}}>✓</div>
   </div>)}
  </Panel>
  <div style={{position:"absolute",top:1130,left:70,right:70,display:"flex",justifyContent:"center",alignItems:"center",gap:10}}><span style={{color:C.cyan,fontSize:17}}>المهمة</span><span style={{color:C.gold,fontSize:25}}>←</span><span style={{color:C.white,fontSize:17,fontWeight:900}}>الأداة المناسبة</span><span style={{color:C.gold,fontSize:25}}>←</span><span style={{color:C.green,fontSize:17}}>نتيجة أفضل</span></div>
  <Caption text={scenes[6].caption}/>
 </AbsoluteFill>;
};

const EndScene:React.FC=()=>{
 const f=useCurrentFrame();const items=[["Claude","كتابة"],["ChatGPT","أفكار"],["Gemini","فيديو"],["ElevenLabs","صوت"],["Canva","تصميم"]];
 return <AbsoluteFill><Backdrop seed={8}/><Topline step={7} label="CREATE SMARTER"/>
  <div style={{position:"absolute",top:175,left:50,right:50,textAlign:"center",direction:"rtl"}}>
   <div style={{fontSize:19,color:C.cyan,fontWeight:850}}>من الفكرة إلى النتيجة</div>
   <div style={{fontSize:59,lineHeight:1.3,fontWeight:950,color:C.white,marginTop:18}}>اصنع محتواك</div>
   <div style={{fontSize:68,lineHeight:1.25,fontWeight:950,color:C.gold}}>بذكاء</div>
   <div style={{fontSize:20,color:C.muted,marginTop:12}}>كل خطوة لها أداتها المناسبة</div>
  </div>
  <Panel style={{position:"absolute",top:510,left:45,right:45,padding:18}}>
   <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:8,marginBottom:19}}>{items.map((it,i)=><div key={it[0]} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:7,opacity:fade(f,i*7),transform:"scale("+pop(f,i*7)+")"}}><Brand name={it[0]} size={51}/><span style={{fontSize:12,color:C.muted}}>{it[1]}</span></div>)}</div>
   <div style={{height:1,background:"rgba(120,194,224,.18)",margin:"10px 0 20px"}}/>
   <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:9,direction:"rtl"}}>{["فكرة","كتابة","صوت","تصميم"].map((x,i)=><React.Fragment key={x}><div style={{padding:"13px 12px",borderRadius:13,background:"rgba(35,117,153,.18)",border:"1px solid rgba(104,189,224,.2)",color:C.white,fontSize:15}}>{x}</div>{i<3?<span style={{color:C.gold,fontSize:19}}>←</span>:null}</React.Fragment>)}</div>
  </Panel>
  <div style={{position:"absolute",top:920,left:75,right:75,display:"flex",gap:12}}>
   {[["وقت أقل","⌛"],["تركيز أكبر","◎"],["جودة أفضل","✦"]].map((x,i)=><div key={x[0]} style={{flex:1,padding:"18px 8px",borderRadius:17,textAlign:"center",background:"rgba(11,48,73,.85)",border:"1px solid rgba(105,190,224,.2)",opacity:fade(f,20+i*10)}}><div style={{fontSize:27,color:C.gold}}>{x[1]}</div><div style={{fontSize:17,color:C.white,fontWeight:850,marginTop:7}}>{x[0]}</div></div>)}
  </div>
  <div style={{position:"absolute",top:1110,left:100,right:100,textAlign:"center",padding:17,borderRadius:25,background:"linear-gradient(90deg,rgba(28,117,153,.2),rgba(255,198,75,.18))",border:"1px solid rgba(255,198,75,.4)",color:C.white,fontSize:21,fontWeight:900,opacity:fade(f,30)}}>ابدأ بالمهمة، واختر أداتها</div>
  <Caption text={scenes[7].caption}/>
 </AbsoluteFill>;
};

const Scene:React.FC<{id:string;caption:string}> = ({id,caption})=>{
 const f=useCurrentFrame();const Comp=id==="intro"?Intro:id==="claude"?ClaudeScene:id==="chatgpt"?ChatGPTScene:id==="gemini"?GeminiScene:id==="voice"?VoiceScene:id==="canva"?CanvaScene:id==="compare"?CompareScene:EndScene;
 return <AbsoluteFill style={{opacity:interpolate(f,[0,9,scenes.find(s=>s.id===id)!.duration-10,scenes.find(s=>s.id===id)!.duration],[0,1,1,0],cl)}}><Comp/><Caption text={caption}/></AbsoluteFill>;
};
export const MainVideo:React.FC=()=>{
 const frame=useCurrentFrame();const active=Math.max(0,scenes.findIndex(s=>frame>=s.from&&frame<s.from+s.duration));
 const scene=scenes[active];const local=frame-scene.from;
 const wipe=interpolate(local,[0,8,19],[0,1,0],clamp);
 return <AbsoluteFill style={{background:C.bg,fontFamily:"'Noto Sans Arabic','Noto Naskh Arabic',Arial,sans-serif"}}>
  <Audio src={staticFile("voice.mp3")} volume={1}/>
  {scenes.map((s,i)=><Sequence key={s.id} from={s.from} durationInFrames={s.duration}><Scene id={s.id} caption={s.caption}/></Sequence>)}
  <div style={{position:"absolute",top:0,bottom:0,left:interpolate(local,[0,18],[0,1080],clamp),width:5,background:C.gold,opacity:wipe,boxShadow:"0 0 32px 9px rgba(255,198,75,.85)"}}/>
  <div style={{position:"absolute",left:0,right:0,top:0,height:5,background:"rgba(255,255,255,.1)"}}><div style={{height:"100%",width:(frame/1251*100)+"%",background:"linear-gradient(90deg,"+C.cyan+","+C.gold+")"}}/></div>
 </AbsoluteFill>;
};
