import React, {useEffect, useRef, useState} from 'react';
import quran from './quran.json';
import ornament from './photos/ramadan-pattern.png';
import lightOrnament from './photos/ramadan-light.png';
const digits = (n:number) => n.toLocaleString('ar-EG', {useGrouping:false});
export const displayName=(name:string)=>name.normalize('NFC').replace(/[\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/ٱ/g,'ا').replace(/\s+/g,' ').trim();
const verseCount=(n:number)=>`${digits(n)} ${n>=3&&n<=10?'آيات':'آية'}`;
const normalize = (s:string) => s.normalize('NFD').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\uFEFF]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي');
const names = {minshawi:'محمد صديق المنشاوي', husary:'محمود خليل الحصري'};
type Reciter = keyof typeof names;
export function QuranReader({hosted=false,theme:hostedTheme='light',onThemeChange,themeReady=true,themeMessage=''}:{hosted?:boolean;theme?:string;onThemeChange?:(value:string)=>void;themeReady?:boolean;themeMessage?:string}) {
 const [localTheme,setLocalTheme]=useState('light'),[storageMessage,setStorageMessage]=useState('');
 const theme=hosted?hostedTheme:localTheme;
 useEffect(()=>{if(!hosted){try{const saved=localStorage.getItem('quran.theme.v1');if(saved==='dark'||saved==='light')setLocalTheme(saved);}catch{setStorageMessage('لن يُحفظ وضع القراءة بعد إغلاق الصفحة في هذا المتصفح.');}}},[]);
 useEffect(()=>{document.documentElement.dataset.quranTheme=theme;return()=>{delete document.documentElement.dataset.quranTheme;};},[theme]);
 function changeTheme(){const next=theme==='dark'?'light':'dark';if(hosted){if(themeReady)onThemeChange?.(next);}else{setLocalTheme(next);try{localStorage.setItem('quran.theme.v1',next);}catch{setStorageMessage('لن يُحفظ وضع القراءة بعد إغلاق الصفحة في هذا المتصفح.');}}}
 const [surah,setSurah]=useState(1), [query,setQuery]=useState(''), [opened,setOpened]=useState<number[]>([]), [reciter,setReciter]=useState<Reciter>('minshawi'), [active,setActive]=useState(0), [status,setStatus]=useState(''), [playing,setPlaying]=useState(false), [continuous,setContinuous]=useState(false), [font,setFont]=useState(30), [jump,setJump]=useState('1');
 const [jumpError,setJumpError]=useState('');
 const loaded=useRef('');
 const audio=useRef<HTMLAudioElement>(null), version=useRef(0), blob=useRef('');
 const current=quran[surah-1];
 const firstPrefix=current.ayahs[0].text.match(/^(\S+\s+\S+\s+\S+\s+\S+)\s+/)?.[1]||'';
 const basmala=surah!==1&&surah!==9&&normalize(firstPrefix)===normalize('بسم الله الرحمن الرحيم')?firstPrefix:'';
 const visible=quran.filter(s=>normalize(s.name+' '+s.englishName+' '+s.number+' '+digits(s.number)).includes(normalize(query.trim())));
 const select=(id:number)=>{ version.current++; loaded.current='';setJumpError('');audio.current?.pause(); setPlaying(false);setStatus('');setActive(0);setContinuous(false);setOpened([]);setSurah(id);setJump('1'); };
 useEffect(()=>()=>{version.current++; if(blob.current) URL.revokeObjectURL(blob.current);},[]);
 async function play(n:number,r:Reciter=reciter,all=continuous) {
  const token=++version.current; const a=current.ayahs[n-1]; if(!a) return;
  loaded.current='';audio.current?.pause();setPlaying(false);setActive(n);setStatus('جارٍ تحميل التلاوة…');setContinuous(all);
  try {
   let src=a.audio[r];
   if(hosted){ const response=await fetch(a.mirror[r]); if(!response.ok) throw new Error('audio'); const content=await response.blob(); if(token!==version.current)return; if(blob.current)URL.revokeObjectURL(blob.current); blob.current=URL.createObjectURL(content);src=blob.current; }
   if(token!==version.current||!audio.current)return;
   audio.current.src=src;loaded.current=`${surah}:${n}:${r}`;await audio.current.play(); if(token===version.current){setPlaying(true);setStatus('');}
  }catch{if(token===version.current){setPlaying(false);setStatus('تعذّر تشغيل التلاوة. تحقّق من اتصالك ثم حاول مرة أخرى.');}}
 }
 function canResume(n:number,r:Reciter=reciter){const el=audio.current;return loaded.current===`${surah}:${n}:${r}`&&!!el&&el.readyState>0&&!el.ended&&!el.error;}
 async function startOrResume(n:number,all=continuous){
  if(!canResume(n)){void play(n,reciter,all);return;}
  setContinuous(all);setStatus('');const token=version.current;
  try{await audio.current!.play();if(token===version.current)setPlaying(true);}catch{if(token===version.current)setStatus('تعذّر استئناف التلاوة. حاول مرة أخرى.');}
 }
 function pause(){audio.current?.pause();setPlaying(false);setStatus('التلاوة متوقفة مؤقتًا');}
 function toggle(n:number){if(active===n&&playing)pause();else void startOrResume(n);}
 function changeReciter(r:Reciter){setReciter(r);if(active)void play(active,r);}
 function go(){
  const n=Number(jump.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
  if(!Number.isInteger(n)||n<1||n>current.ayahs.length){setJumpError(`أدخل رقم آية من ${digits(1)} إلى ${digits(current.ayahs.length)} لهذه السورة.`);return;}
  setJumpError('');document.getElementById('ayah-'+n)?.scrollIntoView({behavior:'smooth',block:'center'});setOpened(o=>o.includes(n)?o:[...o,n]);
 }

 return <div className="qr-app" data-hosted={hosted?'true':'false'} data-theme={theme} lang="ar" dir="rtl">
  <header className="qr-hero"><span className="qr-string-lights" aria-hidden="true"><svg viewBox="0 0 1000 120" preserveAspectRatio="none"><path d="M-20 7 Q250 105 520 9 T1020 12" />{[[10,17],[70,35],[130,49],[190,56],[250,58],[310,55],[370,44],[430,28],[490,12],[550,1],[610,1],[670,7],[730,20],[790,35],[850,47],[910,50],[970,38]].map(([x,y],i)=><g key={i}><line x1={x} y1={y} x2={x} y2={y+10}/><circle cx={x} cy={y+13} r="3.3" className={i%3===0?'qr-bulb-soft':''}/></g>)}</svg></span><div><p className="qr-eyebrow">قراءة · تفسير · تلاوة</p><h1>القرآن الكريم</h1><p className="qr-subtitle">اقرأ الآيات، وتدبّر معانيها<br />مع التفسير الميسّر.</p></div><img src={theme==='dark'?ornament:lightOrnament} className="qr-hero-art" alt="" /></header>
  <div className="qr-displaybar"><span>وضع القراءة</span><button type="button" onClick={changeTheme} disabled={!themeReady} aria-pressed={theme==='dark'}>{theme==='dark'?'☀ الوضع النهاري':'☾ الوضع الليلي'}</button></div>{(themeMessage||storageMessage)&&<p className="qr-storage-note" role="status">{themeMessage||storageMessage}</p>}
  <div className="qr-layout">
   <aside className="qr-index"><h2>فهرس السور <span>{digits(quran.length)}</span></h2><label className="qr-search"><span>ابحث عن سورة</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="اسم السورة أو رقمها" /></label><nav className="qr-surahs" aria-label="سور القرآن">{visible.map(s=><button type="button" key={s.number} className={'qr-surah '+(surah===s.number?'qr-selected':'')} onClick={()=>select(s.number)} aria-current={surah===s.number?'true':undefined}><span className="qr-surah-number">{digits(s.number)}</span><span className="qr-surah-name">{displayName(s.name).replace(/^سورة\s+/,'')}</span><span className="qr-count">{verseCount(s.ayahs.length)}</span></button>)}{visible.length===0&&<p role="status">لا توجد سورة بهذا الاسم. جرّب اسمًا آخر.</p>}</nav></aside>
   <main className="qr-reader" id="reader"><div className="qr-surah-heading"><p className="qr-eyebrow">{current.revelationType==='Meccan'?'مكية':'مدنية'} · {verseCount(current.ayahs.length)} · السورة {digits(surah)}</p><h2>{displayName(current.name)}</h2></div>
    <section className="qr-controls" aria-label="إعدادات القراءة والتلاوة"><div><span className="qr-label">القارئ</span><div className="qr-reciters">{(Object.keys(names) as Reciter[]).map(r=><button type="button" aria-pressed={reciter===r} key={r} className={reciter===r?'qr-reciter-active':''} onClick={()=>changeReciter(r)}>{names[r]}</button>)}</div></div><div className="qr-tools"><button type="button" className="qr-primary" onClick={()=>{if(playing&&continuous)pause();else void startOrResume(active||1,true);}}>{playing&&continuous?'إيقاف مؤقت':active&&canResume(active)?'▷ استئناف متتابع':'▷ استماع متتابع'}</button><label className="qr-jump">الآية<input aria-label="رقم الآية" inputMode="numeric" aria-invalid={!!jumpError} aria-describedby={jumpError?"qr-jump-error":undefined} value={jump} onChange={e=>{setJump(e.target.value);setJumpError('');}} onKeyDown={e=>{if(e.key==='Enter')go();}}/><button type="button" onClick={go}>انتقل</button></label><div className="qr-font" aria-label="حجم الخط"><button type="button" aria-label="تصغير خط الآيات" disabled={font<=24} onClick={()=>setFont(f=>Math.max(24,f-2))}>أ−</button><button type="button" aria-label="تكبير خط الآيات" disabled={font>=42} onClick={()=>setFont(f=>Math.min(42,f+2))}>أ+</button></div></div>{jumpError&&<p id="qr-jump-error" className="qr-status" role="alert">{jumpError}</p>}<p className="qr-player-note">{active?`الآية ${digits(active)} · ${names[reciter]}`:'اختر آية للاستماع، أو شغّل التلاوة المتتابعة.'}</p><audio ref={audio} controls={active>0} dir="ltr" preload="none" onPlay={()=>{setPlaying(true);setStatus('');}} onPause={()=>setPlaying(false)} onEnded={()=>{setPlaying(false);if(continuous&&active<current.ayahs.length)void play(active+1);else {setContinuous(false);setStatus('انتهت التلاوة.');}}} onError={()=>{setPlaying(false);setStatus('تعذّر تحميل الصوت. حاول مرة أخرى.');}}/><p className="qr-status" role="status">{status}</p></section>
    {basmala&&<p className="qr-basmala">{basmala}</p>}
    <div className="qr-ayahs">{current.ayahs.map(a=><article id={'ayah-'+a.n} key={a.id} className={'qr-ayah '+(active===a.n?'qr-ayah-active':'')}><div className="qr-ayah-top"><span className="qr-verse-num">{digits(a.n)}</span><div className="qr-ayah-actions"><button type="button" onClick={()=>toggle(a.n)} aria-label={`${active===a.n&&playing?'إيقاف مؤقت':active===a.n&&canResume(a.n)?'استئناف':'استماع إلى'} الآية ${digits(a.n)}`}>{active===a.n&&playing?'Ⅱ إيقاف مؤقت':active===a.n&&canResume(a.n)?'▷ استئناف':'▷ استماع'}</button><button type="button" aria-expanded={opened.includes(a.n)} aria-controls={'tafsir-'+a.n} onClick={()=>setOpened(o=>o.includes(a.n)?o.filter(n=>n!==a.n):[...o,a.n])}>{opened.includes(a.n)?'إخفاء التفسير':'التفسير'}</button></div></div><p className="qr-quran-text" style={{fontSize:font}}>{a.n===1&&basmala?a.text.slice(basmala.length).trimStart():a.text}</p>{opened.includes(a.n)&&<div className="qr-tafsir" id={'tafsir-'+a.n}><h3>التفسير الميسّر</h3><p>{a.tafsir}</p></div>}</article>)}</div>
    <nav className="qr-paging" aria-label="التنقل بين السور"><button type="button" disabled={surah===1} onClick={()=>select(surah-1)}>السورة السابقة</button><span>{digits(surah)} من {digits(quran.length)}</span><button type="button" disabled={surah===114} onClick={()=>select(surah+1)}>السورة التالية</button></nav>
   </main>
  </div>
  <footer className="qr-footer" lang="en" dir="ltr"><h2>Sources & credits</h2><p>Quran text in Uthmani script is supplied by <a href="https://alquran.cloud/api" target="_blank" rel="noopener noreferrer">Al Quran Cloud</a>. Al-Tafsir Al-Muyassar is the work of the King Fahd Glorious Quran Printing Complex, used unchanged from the <a href="https://tafsir.net" target="_blank" rel="noopener noreferrer">Tafsir Center for Quranic Studies</a> data edition (<a href="https://huggingface.co/datasets/tafsircenter/tafsir-mcp-data" target="_blank" rel="noopener noreferrer">tafsir-mcp-data</a>), licensed CC BY 4.0. The text and tafsir are reproduced without rewriting; no new interpretation has been added.</p><p>Recitations by Muhammad Siddiq Al-Minshawi and Mahmoud Khalil Al-Husary. {hosted?'This preview uses ':'Audio is served by '}{hosted?<a href="https://everyayah.com/recitations_ayat.html" target="_blank" rel="noopener noreferrer">EveryAyah</a>:<a href="https://alquran.cloud/api" target="_blank" rel="noopener noreferrer">Islamic Network</a>}. Audio requires an internet connection.</p><p className="qr-fine">No ads or tracking. Quran text snapshot: 21 November 2026. Tafsir edition: 22 November 2026.</p><div className="qr-dedication-frame"><span className="qr-dedication-ornament" aria-hidden="true"><i></i><b></b><i></i></span><p className="qr-dedication" lang="ar" dir="rtl">خالصًا لوجه الله تعالى وصدقة جارية عن م/ مصطفى الريس .</p><span className="qr-dedication-ornament" aria-hidden="true"><i></i><b></b><i></i></span></div><p className="qr-author">Built by <a href="https://www.linkedin.com/in/bassem-sayed-05115a11b/" target="_blank" rel="noopener noreferrer">Bassem Sayed</a></p></footer>
 </div>;
}
