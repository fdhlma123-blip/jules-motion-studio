import React from "react";
import {
  AbsoluteFill, Audio, Easing, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig
} from "remotion";

const C = {
  bg: "#061629", bg2: "#0B2943", panel: "rgba(18,59,89,.76)",
  cyan: "#27A9E8", gold: "#FFB51B", white: "#F4F7FC",
  muted: "#9BB5C9", line: "rgba(75,174,224,.34)"
};

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const ease = Easing.bezier(.22, .8, .22, 1);

const Caption: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 10, 70, 84], [0, 1, 1, 0], clamp);
  return <div style={{
    position: "absolute", bottom: 142, left: 64, right: 64, opacity: op,
    textAlign: "center", direction: "rtl", color: C.white, fontSize: 34,
    fontWeight: 700, lineHeight: 1.5, textShadow: "0 3px 22px rgba(0,0,0,.8)",
    background: "linear-gradient(90deg,transparent,rgba(3,18,34,.82),transparent)",
    padding: "16px 20px"
  }}>{text}</div>;
};

const Backdrop: React.FC<{seed?: number}> = ({seed = 0}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 38%, #123b59 0%, #0b2943 32%, #061629 76%)"}}>
    <div style={{position:"absolute",inset:0,opacity:.22,backgroundImage:"linear-gradient(rgba(39,169,232,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(39,169,232,.12) 1px,transparent 1px)",backgroundSize:"72px 72px",transform:`translate(${(f*.18+seed*11)%72}px,${(f*.12)%72}px)`}}/>
    {Array.from({length:22},(_,i)=>{
      const x=(i*137+seed*53)%100;
      const y=(i*71+seed*29)%100;
      const pulse=.35+.65*Math.sin(f*.045+i*2.1)**2;
      return <div key={i} style={{position:"absolute",left:x+"%",top:y+"%",width:i%5===0?7:3,height:i%5===0?7:3,borderRadius:20,background:i%4===0?C.gold:C.cyan,opacity:pulse*.55,boxShadow:`0 0 16px ${i%4===0?C.gold:C.cyan}`}}/>;
    })}
    <div style={{position:"absolute",width:520,height:520,borderRadius:"50%",left:-190,top:280,background:"rgba(39,169,232,.10)",filter:"blur(90px)"}}/>
    <div style={{position:"absolute",width:420,height:420,borderRadius:"50%",right:-170,bottom:220,background:"rgba(255,181,27,.08)",filter:"blur(95px)"}}/>
  </AbsoluteFill>;
};

const Eyebrow: React.FC<{children: React.ReactNode}> = ({children}) =>
  <div style={{fontSize:22,letterSpacing:3,color:C.cyan,fontWeight:800,textTransform:"uppercase"}}>{children}</div>;

const Headline: React.FC<{a:string,b?:string}> = ({a,b}) =>
  <div style={{direction:"rtl",textAlign:"center",fontSize:67,lineHeight:1.28,fontWeight:900,color:C.white}}>
    {a}{b && <><br/><span style={{color:C.gold}}>{b}</span></>}
  </div>;

const Glass: React.FC<{children:React.ReactNode; style?:React.CSSProperties}> = ({children,style}) =>
  <div style={{background:"linear-gradient(145deg,rgba(28,82,117,.78),rgba(8,31,53,.76))",border:"1px solid rgba(112,203,244,.32)",borderRadius:34,boxShadow:"0 28px 80px rgba(0,0,0,.32),inset 0 1px rgba(255,255,255,.10)",backdropFilter:"blur(18px)",...style}}>{children}</div>;

const Lock: React.FC<{color?:string; size?:number}> = ({color=C.cyan,size=190}) =>
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none">
    <path d="M52 88V62a48 48 0 0 1 96 0v26" stroke={color} strokeWidth="13" strokeLinecap="round"/>
    <rect x="31" y="82" width="138" height="102" rx="23" fill="#0D3554" stroke={color} strokeWidth="5"/>
    <circle cx="100" cy="126" r="12" fill={C.gold}/><path d="M100 138v20" stroke={C.gold} strokeWidth="9" strokeLinecap="round"/>
    <path d="M20 100a80 80 0 0 1 160 0" stroke={color} strokeOpacity=".25" strokeWidth="2" strokeDasharray="5 10"/>
  </svg>;

const Shield: React.FC<{size?:number}> = ({size=220}) =>
  <svg width={size} height={size} viewBox="0 0 220 240" fill="none">
    <path d="M110 12 194 45v66c0 56-35 94-84 117-49-23-84-61-84-117V45z" fill="rgba(39,169,232,.14)" stroke={C.cyan} strokeWidth="6"/>
    <path d="m69 119 27 27 57-62" stroke={C.gold} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M110 28v184" stroke="white" strokeOpacity=".08" strokeWidth="2"/>
  </svg>;

const Scene: React.FC<{kind:number; title:string; sub:string; caption:string}> = ({kind,title,sub,caption}) => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const enter=spring({frame:f,fps,config:{damping:16,stiffness:92}});
  const drift=Math.sin(f*.035)*13;
  const pop=(delay:number)=>spring({frame:f-delay,fps,config:{damping:13,stiffness:125}});
  const base={position:"absolute" as const,left:0,right:0,top:0,bottom:0,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column" as const};
  const tag=<Eyebrow>دليل الحماية الرقمية / 2026</Eyebrow>;
  let visual:React.ReactNode=null;

  if(kind===0) visual=<div style={{position:"relative",width:650,height:700,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div style={{position:"absolute",width:530,height:530,border:"1px solid rgba(39,169,232,.25)",borderRadius:"50%",transform:`rotate(${f*.35}deg)`}}/>
    <div style={{position:"absolute",width:420,height:420,border:"1px dashed rgba(255,181,27,.4)",borderRadius:"50%",transform:`rotate(-${f*.5}deg)`}}/>
    <div style={{transform:`scale(${enter}) translateY(${drift}px)`,filter:"drop-shadow(0 0 45px rgba(39,169,232,.4))"}}><Lock size={290}/></div>
    <Glass style={{position:"absolute",bottom:36,right:0,padding:"20px 30px",transform:`translateY(${(1-pop(12))*40}px)`,opacity:pop(12)}}><span style={{color:C.gold,fontSize:26,fontWeight:800}}>تنبيه أمني</span><div style={{color:C.white,fontSize:22}}>حسابك يبدأ بكلمة مرور</div></Glass>
  </div>;

  if(kind===1) visual=<div style={{width:720,position:"relative",height:580}}>
    <Glass style={{position:"absolute",left:25,top:40,width:670,padding:34,transform:`scale(${enter}) rotate(-2deg)`}}>
      <div style={{color:C.muted,fontSize:23,textAlign:"right"}}>محاولة تسجيل دخول</div>
      <div style={{fontSize:44,color:C.white,fontWeight:900,textAlign:"right",marginTop:20}}>••••••</div>
      <div style={{height:12,borderRadius:20,background:"#16364E",marginTop:22,overflow:"hidden"}}><div style={{width:interpolate(f,[8,45],[8,100],clamp)+"%",height:"100%",background:"linear-gradient(90deg,#F05B61,#FFB51B)"}}/></div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:20,color:"#FFB66D",fontSize:23}}><span>ضعيفة</span><span>سهلة التخمين</span></div>
    </Glass>
    {["123456","password","qwerty"].map((v,i)=><div key={v} style={{position:"absolute",top:350+i*60,left:100+i*150,opacity:pop(18+i*7),transform:`translateY(${(1-pop(18+i*7))*24}px)`,color:"#FF9B7A",fontSize:26,fontWeight:800,textDecoration:"line-through"}}>{v}</div>)}
    <div style={{position:"absolute",right:35,bottom:0,transform:`scale(${pop(35)})`}}><span style={{fontSize:78,color:"#FF6B70"}}>×</span></div>
  </div>;

  if(kind===2) visual=<div style={{position:"relative",width:720,height:600,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <Glass style={{width:630,padding:34,transform:`translateY(${(1-enter)*80}px) scale(${enter})`}}>
      <div style={{textAlign:"right",fontSize:24,color:C.muted}}>عبارة مرور طويلة</div>
      <div style={{textAlign:"center",fontSize:43,fontWeight:900,color:C.white,margin:"30px 0",letterSpacing:3}}>قمر • كتاب • بحر • 27</div>
      <div style={{display:"flex",gap:9}}>{[1,2,3,4,5,6].map((v)=><div key={v} style={{height:12,flex:1,borderRadius:20,background:v<6?C.cyan:C.gold,boxShadow:"0 0 12px rgba(39,169,232,.5)"}}/>)}</div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:22,color:C.gold,fontSize:23,fontWeight:800}}><span>قوية</span><span>طويلة وفريدة</span></div>
    </Glass>
    {["Aa","#!","27"].map((v,i)=><div key={v} style={{position:"absolute",top:20+i*45,left:20+i*230,width:74,height:74,borderRadius:22,display:"grid",placeItems:"center",background:"rgba(39,169,232,.13)",border:"1px solid rgba(39,169,232,.5)",color:C.cyan,fontSize:27,fontWeight:900,opacity:pop(20+i*6)}}>{v}</div>)}
  </div>;

  if(kind===3) visual=<div style={{position:"relative",width:720,height:620}}>
    <Glass style={{position:"absolute",left:45,top:25,width:630,padding:30,transform:`scale(${enter})`}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:23,color:C.muted}}>خزنة كلمات المرور</span><span style={{color:C.gold,fontSize:27}}>● مشفرة</span></div>
      {["البريد الإلكتروني","التسوق","التواصل"].map((v,i)=><div key={v} style={{marginTop:22,padding:18,borderRadius:18,background:"rgba(5,24,42,.55)",display:"flex",justifyContent:"space-between",alignItems:"center",opacity:pop(12+i*8),transform:`translateX(${(1-pop(12+i*8))*35}px)`}}><span style={{fontSize:24,color:C.white}}>{v}</span><span style={{fontSize:23,color:C.cyan}}>••••••••</span></div>)}
    </Glass>
    <div style={{position:"absolute",right:8,bottom:0,transform:`scale(${pop(28)})`}}><Lock size={150} color={C.gold}/></div>
  </div>;

  if(kind===4) visual=<div style={{position:"relative",width:720,height:620,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div style={{position:"absolute",width:460,height:460,border:"2px dashed rgba(39,169,232,.5)",borderRadius:"50%",transform:`rotate(${f*.25}deg)`}}/>
    <div style={{transform:`scale(${enter})`}}><Shield size={280}/></div>
    {[0,1,2,3].map(i=><div key={i} style={{position:"absolute",width:92,height:92,borderRadius:24,background:"linear-gradient(145deg,#17496B,#09233D)",border:"1px solid rgba(39,169,232,.6)",display:"grid",placeItems:"center",fontSize:36,color:i===1?C.gold:C.cyan,left:interpolate(f,[0,50],[300+Math.cos(i*Math.PI/2)*220,300+Math.cos(i*Math.PI/2)*220],clamp),top:interpolate(f,[0,50],[260+Math.sin(i*Math.PI/2)*220,260+Math.sin(i*Math.PI/2)*220],clamp),opacity:pop(10+i*5)}}>{["✓","⌁","●","✦"][i]}</div>)}
    <svg style={{position:"absolute",inset:0}} viewBox="0 0 720 620"><path d="M360 65V555M110 310H610" stroke={C.cyan} strokeOpacity=".22" strokeWidth="2" strokeDasharray="8 12"/></svg>
  </div>;

  if(kind===5) visual=<div style={{width:720,height:600,position:"relative"}}>
    <Glass style={{position:"absolute",left:30,top:40,width:660,padding:30,transform:`scale(${enter})`}}>
      <div style={{fontSize:22,color:C.muted,textAlign:"right"}}>تحقق من عنوان الموقع</div>
      <div style={{marginTop:28,padding:22,borderRadius:18,background:"rgba(3,18,32,.72)",color:C.white,fontSize:26,textAlign:"center"}}>secure-login.example</div>
      <div style={{display:"flex",justifyContent:"space-around",marginTop:28}}>
        <div style={{color:C.gold,fontSize:23,fontWeight:800}}>رابط مشبوه</div><div style={{color:C.cyan,fontSize:23}}>افحص النطاق</div>
      </div>
    </Glass>
    <div style={{position:"absolute",right:55,bottom:0,transform:`scale(${pop(24)})`}}><div style={{width:110,height:110,borderRadius:28,background:"rgba(255,181,27,.13)",border:"2px solid "+C.gold,display:"grid",placeItems:"center",fontSize:60,color:C.gold}}>!</div></div>
    <div style={{position:"absolute",left:70,bottom:35,color:C.cyan,fontSize:24,opacity:pop(36)}}>لا تدخل بياناتك قبل التحقق</div>
  </div>;

  if(kind===6) visual=<div style={{position:"relative",width:720,height:650,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div style={{position:"absolute",width:570,height:570,borderRadius:"50%",border:"1px solid rgba(39,169,232,.24)"}}/>
    <div style={{position:"absolute",width:450,height:450,borderRadius:"50%",border:"1px dashed rgba(255,181,27,.42)",transform:`rotate(${f*.3}deg)`}}/>
    <div style={{transform:`scale(${enter})`,filter:"drop-shadow(0 0 55px rgba(39,169,232,.35))"}}><Shield size={300}/></div>
    <div style={{position:"absolute",top:0,left:20,opacity:pop(12),transform:`translateY(${(1-pop(12))*30}px)`}}><Eyebrow>حسابك أكثر أماناً</Eyebrow></div>
    <Glass style={{position:"absolute",bottom:8,padding:"22px 34px",display:"flex",gap:24,alignItems:"center",opacity:pop(22),transform:`scale(${pop(22)})`}}>
      <span style={{fontSize:27,color:C.white}}>قوة</span><span style={{color:C.gold,fontSize:28}}>+</span><span style={{fontSize:27,color:C.white}}>تفرد</span><span style={{color:C.gold,fontSize:28}}>+</span><span style={{fontSize:27,color:C.white}}>تحقق</span>
    </Glass>
  </div>;

  return <AbsoluteFill style={{backgroundColor:C.bg}}>
    <Backdrop seed={kind}/>
    <div style={base}>
      <div style={{position:"absolute",top:155,left:0,right:0,textAlign:"center"}}>{tag}</div>
      <div style={{position:"absolute",top:265,left:55,right:55,transform:`translateY(${(1-enter)*45}px)`,opacity:enter}}>
        <Headline a={title} b={sub}/>
      </div>
      <div style={{position:"absolute",top:590,left:0,right:0,display:"flex",justifyContent:"center",transform:`translateY(${drift}px)`}}>{visual}</div>
      <div style={{position:"absolute",top:1330,left:65,right:65,textAlign:"center",color:C.muted,fontSize:25,lineHeight:1.6,opacity:interpolate(f,[0,15,65,85],[0,1,1,0],clamp)}}>{caption}</div>
      <div style={{position:"absolute",top:90,left:70,right:70,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:20,color:C.cyan,fontWeight:800}}>SECURITY / LAB</span>
        <span style={{fontSize:19,color:C.muted}}>JMS • 01</span>
      </div>
      <Caption text={caption}/>
    </div>
  </AbsoluteFill>;
};

const beats = [
  {from:0,duration:180,kind:0,title:"كلمة مرور واحدة",sub:"قد تفتح كل شيء",caption:"كلمة مرور واحدة ضعيفة قد تفتح الباب لكل حساباتك."},
  {from:180,duration:195,kind:1,title:"تجنب الكلمات",sub:"السهلة والمتوقعة",caption:"لكن الحماية لا تحتاج إلى تعقيد."},
  {from:375,duration:225,kind:2,title:"اختر عبارة مرور",sub:"طويلة وفريدة",caption:"ابدأ بعبارة مرور طويلة، مميزة، وسهلة التذكر لك وحدك."},
  {from:600,duration:210,kind:3,title:"لا تكررها",sub:"بين المواقع",caption:"لا تعِد استخدام كلمة المرور نفسها في أكثر من موقع."},
  {from:810,duration:210,kind:4,title:"أضف طبقة ثانية",sub:"من التحقق",caption:"استخدم مدير كلمات المرور، ثم أضف رمز تحقق أو مفتاح أمان."},
  {from:1020,duration:210,kind:5,title:"احذر الروابط",sub:"المزيفة",caption:"افحص عنوان الموقع قبل أن تكتب أي بيانات."},
  {from:1230,duration:270,kind:6,title:"احمِ حساباتك",sub:"بثلاث خطوات",caption:"كلمة قوية، استخدام فريد، وتحقق إضافي. ثلاث خطوات تجعل اختراق حسابك أصعب."}
];

export const MainVideo: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const scene=beats.findIndex((b)=>frame>=b.from && frame<b.from+b.duration);
  const active=beats[Math.max(0,scene)];
  const local=frame-active.from;
  const transition=interpolate(local,[0,16],[0,1],{...clamp,easing:ease});
  const zoom=interpolate(frame,[0,1500],[1,1.045],clamp);
  return <AbsoluteFill style={{backgroundColor:C.bg,fontFamily:"Arial, 'Noto Sans Arabic', sans-serif",transform:`scale(${zoom})`}}>
    <Audio src={staticFile("voice.mp3")} volume={1}/>
    {beats.map((b,i)=><Sequence key={i} from={b.from} durationInFrames={b.duration}>
      <Scene kind={b.kind} title={b.title} sub={b.sub} caption={b.caption}/>
    </Sequence>)}
    <div style={{position:"absolute",left:54,right:54,top:42,height:5,background:"rgba(255,255,255,.12)",borderRadius:10,overflow:"hidden"}}>
      <div style={{height:"100%",width:(frame/1500*100)+"%",background:`linear-gradient(90deg,${C.cyan},${C.gold})`,boxShadow:"0 0 16px "+C.cyan}}/>
    </div>
    <div style={{position:"absolute",left:60,right:60,bottom:55,display:"flex",justifyContent:"space-between",fontSize:17,color:"rgba(180,211,231,.65)"}}>
      <span>JULES MOTION STUDIO</span><span>STAY SECURE • 2026</span>
    </div>
  </AbsoluteFill>;
};
