(function(){
const events=[{id:1,title:'עידן רייכל',category:'מופעים פופולריים',genre:'מוזיקה',city:'בנימינה',venue:'אמפי שוני',date:'03.08.2026',time:'21:00',price:229,availability:'זמינות גבוהה'},{id:2,title:'אדיר מילר',category:'סטנדאפ',genre:'סטנדאפ',city:'תל אביב',venue:'היכל התרבות',date:'03.08.2026',time:'20:30',price:159,availability:'זמינות גבוהה'},{id:3,title:'פסטיבל קיץ',category:'מופעים קרובים',genre:'תרבות',city:'תל אביב',venue:'היכל התרבות',date:'15.08.2026',time:'19:30',price:129,availability:'זמינות גבוהה',isFullPresale:true,presaleStartAt:'2027-09-12T10:00:00',subtitle:'שלושה ימי מוזיקה, תרבות ואמנות — רכישה מוקדמת לפני פתיחת המכירה.',dates:[{d:'שישי, 15.08.2026',m:'היכל התרבות · תל אביב · 19:30',time:'19:30'},{d:'שבת, 16.08.2026',m:'היכל התרבות · תל אביב · 21:00',time:'21:00'},{d:'ראשון, 17.08.2026',m:'היכל התרבות · תל אביב · 20:30',time:'20:30'}]},{id:4,title:'הכבש השישה עשר',category:'ילדים',genre:'ילדים',city:'חיפה',venue:'תיאטרון חיפה',date:'02.08.2026',time:'17:00',price:99,availability:'זמינות גבוהה'},{id:5,title:'משחק העונה',category:'ספורט',genre:'ספורט',city:'תל אביב',venue:'בלומפילד',date:'04.08.2026',time:'20:45',price:120,availability:'זמינות גבוהה'},{id:6,title:'מחזה ישראלי חדש',category:'תרבות',genre:'תרבות',city:'תל אביב',venue:'הבימה',date:'05.08.2026',time:'20:00',price:145,availability:'זמינות גבוהה'},{id:7,title:'שלמה ארצי',category:'מופעים פופולריים',genre:'מוזיקה',city:'קיסריה',venue:'אמפיתיאטרון',date:'06.08.2026',time:'20:30',price:249,availability:'זמינות גבוהה'},{id:8,title:'נועה קירל',category:'מופעים פופולריים',genre:'מוזיקה',city:'תל אביב',venue:'פארק הירקון',date:'22.08.2026',time:'21:00',price:199,availability:'זמינות גבוהה'},{id:9,title:'עומר אדם',category:'מופעים פופולריים',genre:'מוזיקה',city:'חיפה',venue:'היכל הספורט',date:'28.08.2026',time:'21:30',price:219,availability:'זמינות גבוהה'},{id:10,title:'סטטיק ובן אל',category:'מופעים פופולריים',genre:'מוזיקה',city:'באר שבע',venue:'פארק נחל באר שבע',date:'03.09.2026',time:'20:00',price:189,availability:'זמינות גבוהה'},{id:11,title:'יהונתן רינות',category:'מופעים פופולריים',genre:'מוזיקה',city:'ירושלים',venue:'האנגר 11',date:'07.09.2026',time:'21:00',price:169,availability:'זמינות גבוהה'},{id:12,title:'מרסדס בנד',category:'מופעים פופולריים',genre:'מוזיקה',city:'תל אביב',venue:'זאפה',date:'14.09.2026',time:'22:00',price:159,availability:'זמינות גבוהה'},{id:13,title:'אתניקס',category:'מופעים פופולריים',genre:'מוזיקה',city:'נתניה',venue:'היכל התרבות',date:'20.09.2026',time:'21:00',price:179,availability:'זמינות גבוהה'},{id:14,title:'לילה לבן בתל אביב',category:'מופעים קרובים',genre:'תרבות',city:'תל אביב',venue:'מתחם התחנה',date:'16.08.2026',time:'20:00',price:0,availability:'כניסה חופשית',youtube:'gcRQ2UpenVQ'},{id:15,title:'קונצרט פתוח בפארק',category:'מופעים קרובים',genre:'מוזיקה',city:'רעננה',venue:'פארק רעננה',date:'19.08.2026',time:'19:00',price:99,availability:'זמינות גבוהה'},{id:16,title:'ערב ג׳אז בנמל',category:'מופעים קרובים',genre:'מוזיקה',city:'חיפה',venue:'נמל חיפה',date:'21.08.2026',time:'21:00',price:139,availability:'זמינות גבוהה'},{id:17,title:'פסטיבל אורות',category:'מופעים קרובים',genre:'תרבות',city:'ירושלים',venue:'העיר העתיקה',date:'25.08.2026',time:'18:30',price:79,availability:'זמינות גבוהה'},{id:18,title:'מופע אורחים מיוחד',category:'מופעים קרובים',genre:'מוזיקה',city:'הרצליה',venue:'הבימה',date:'29.08.2026',time:'20:30',price:209,availability:'זמינות גבוהה'},{id:19,title:'ערב פסנתרים',category:'מופעים קרובים',genre:'מוזיקה',city:'תל אביב',venue:'היכל התרבות',date:'02.09.2026',time:'20:00',price:149,availability:'זמינות גבוהה'},{id:20,title:'פסטיבל חוף',category:'מופעים קרובים',genre:'תרבות',city:'אשקלון',venue:'טיילת החוף',date:'06.09.2026',time:'17:00',price:59,availability:'זמינות גבוהה'},{id:21,title:'שחר חסון',category:'סטנדאפ',genre:'סטנדאפ',city:'חיפה',venue:'תיאטרון חיפה',date:'17.08.2026',time:'21:00',price:149,availability:'זמינות גבוהה',youtube:'59-Nlm1-Tms'},{id:22,title:'ליאור שליין',category:'סטנדאפ',genre:'סטנדאפ',city:'ירושלים',venue:'בנייני האומה',date:'24.08.2026',time:'20:00',price:169,availability:'זמינות גבוהה'},{id:23,title:'נורית גפן',category:'סטנדאפ',genre:'סטנדאפ',city:'תל אביב',venue:'זאפה',date:'30.08.2026',time:'22:00',price:139,availability:'זמינות גבוהה'},{id:24,title:'גורי אלפי',category:'סטנדאפ',genre:'סטנדאפ',city:'באר שבע',venue:'המשכן',date:'04.09.2026',time:'21:00',price:129,availability:'זמינות גבוהה'},{id:25,title:'רשף שפי',category:'סטנדאפ',genre:'סטנדאפ',city:'נתניה',venue:'היכל התרבות',date:'09.09.2026',time:'20:30',price:145,availability:'זמינות גבוהה'},{id:26,title:'אורי חזקיה',category:'סטנדאפ',genre:'סטנדאפ',city:'הרצליה',venue:'זאפה',date:'13.09.2026',time:'21:30',price:135,availability:'זמינות גבוהה'},{id:27,title:'דניאל חן',category:'סטנדאפ',genre:'סטנדאפ',city:'תל אביב',venue:'האנגר 2',date:'18.09.2026',time:'22:00',price:119,availability:'זמינות גבוהה'},{id:28,title:'הדב והצייד',category:'ילדים',genre:'ילדים',city:'תל אביב',venue:'תיאטרון הבימה',date:'16.08.2026',time:'11:00',price:89,availability:'זמינות גבוהה'},{id:29,title:'שלושת החזירים',category:'ילדים',genre:'ילדים',city:'ראשון לציון',venue:'המשכן',date:'20.08.2026',time:'16:30',price:79,availability:'זמינות גבוהה',youtube:'r2RALs-uTI0'},{id:30,title:'מופע בובות קסום',category:'ילדים',genre:'ילדים',city:'ירושלים',venue:'תיאטרון החאן',date:'23.08.2026',time:'11:30',price:85,availability:'זמינות גבוהה'},{id:31,title:'קרקס המשפחה',category:'ילדים',genre:'ילדים',city:'פתח תקווה',venue:'היכל התרבות',date:'27.08.2026',time:'18:00',price:109,availability:'זמינות גבוהה'},{id:32,title:'מסע בחלל לילדים',category:'ילדים',genre:'ילדים',city:'תל אביב',venue:'מוזיאון המדע',date:'31.08.2026',time:'12:00',price:95,availability:'זמינות גבוהה'},{id:33,title:'אגדה על יער',category:'ילדים',genre:'ילדים',city:'חולון',venue:'תיאטרון חולון',date:'05.09.2026',time:'17:00',price:88,availability:'זמינות גבוהה'},{id:34,title:'שעת סיפור מוזיקלית',category:'ילדים',genre:'ילדים',city:'רמת גן',venue:'היכל התרבות',date:'10.09.2026',time:'10:30',price:69,availability:'זמינות גבוהה'},{id:35,title:'דרבי תל אביב',category:'ספורט',genre:'ספורט',city:'תל אביב',venue:'אצטדיון בלומפילד',date:'14.08.2026',time:'21:00',price:150,availability:'זמינות גבוהה'},{id:36,title:'גמר הגביע',category:'ספורט',genre:'ספורט',city:'חיפה',venue:'סמי עופר',date:'22.08.2026',time:'20:30',price:180,availability:'זמינות גבוהה',youtube:'h4qC-7oimNM'},{id:37,title:'כדורסל עלית',category:'ספורט',genre:'ספורט',city:'ירושלים',venue:'פיס ארנה',date:'26.08.2026',time:'19:45',price:110,availability:'זמינות גבוהה'},{id:38,title:'טורניר חופים',category:'ספורט',genre:'ספורט',city:'נתניה',venue:'חוף פולג',date:'01.09.2026',time:'16:00',price:70,availability:'זמינות גבוהה'},{id:39,title:'מרוץ הלילה',category:'ספורט',genre:'ספורט',city:'תל אביב',venue:'טיילת',date:'08.09.2026',time:'20:00',price:90,availability:'זמינות גבוהה'},{id:40,title:'אירוע אופניים',category:'ספורט',genre:'ספורט',city:'באר שבע',venue:'פארק הסיירים',date:'12.09.2026',time:'08:00',price:60,availability:'זמינות גבוהה'},{id:41,title:'משחק ידידות',category:'ספורט',genre:'ספורט',city:'פתח תקווה',venue:'המושבה',date:'17.09.2026',time:'19:00',price:100,availability:'זמינות גבוהה'},{id:42,title:'בלט ישראלי',category:'תרבות',genre:'תרבות',city:'תל אביב',venue:'אופרה',date:'15.08.2026',time:'20:00',price:175,availability:'זמינות גבוהה'},{id:43,title:'תזמורת הפילהרמונית',category:'תרבות',genre:'תרבות',city:'תל אביב',venue:'היכל התרבות',date:'19.08.2026',time:'20:30',price:195,availability:'זמינות גבוהה',youtube:'jCPrGOAcrKI'},{id:44,title:'תערוכת אמנות עכשווית',category:'תרבות',genre:'תרבות',city:'ירושלים',venue:'מוזיאון ישראל',date:'21.08.2026',time:'10:00',price:55,availability:'זמינות גבוהה'},{id:45,title:'ערב שירה פתוח',category:'תרבות',genre:'תרבות',city:'חיפה',venue:'בית הספרות',date:'28.08.2026',time:'19:30',price:50,availability:'זמינות גבוהה'},{id:46,title:'הצגת בכורה',category:'תרבות',genre:'תרבות',city:'באר שבע',venue:'המשכן לאמנויות',date:'03.09.2026',time:'20:00',price:130,availability:'זמינות גבוהה'},{id:47,title:'מחול מודרני',category:'תרבות',genre:'תרבות',city:'חולון',venue:'תיאטרון חולון',date:'09.09.2026',time:'20:00',price:125,availability:'זמינות גבוהה'},{id:48,title:'פסטיבל קולנוע',category:'תרבות',genre:'תרבות',city:'תל אביב',venue:'סינמטק',date:'16.09.2026',time:'18:00',price:65,availability:'זמינות גבוהה'},{id:49,title:'פסטיבל התמר — ערב פתיחה',category:'מוזיקה',genre:'מוזיקה',subcategory:'tamar',city:'אילת',venue:'חוף התמר',date:'12.03.2027',time:'20:00',price:189,availability:'זמינות גבוהה',image:'assets/events/17.jpg'},{id:50,title:'פסטיבל התמר — ערב ישראלי',category:'מוזיקה',genre:'מוזיקה',subcategory:'tamar',city:'אילת',venue:'חוף התמר',date:'13.03.2027',time:'21:00',price:199,availability:'זמינות גבוהה',image:'assets/events/16.jpg'},{id:51,title:'פסטיבל התמר — ערב נעילה',category:'מוזיקה',genre:'מוזיקה',subcategory:'tamar',city:'אילת',venue:'חוף התמר',date:'14.03.2027',time:'20:30',price:179,availability:'זמינות גבוהה',image:'assets/events/18.jpg'},{id:52,title:'הרצאה: עתיד התרבות',category:'תרבות',genre:'תרבות',subcategory:'lectures',city:'תל אביב',venue:'בית אריאלה',date:'08.02.2027',time:'19:00',price:45,availability:'זמינות גבוהה',image:'assets/events/44.jpg'},{id:53,title:'מפגש עם יוצרים',category:'תרבות',genre:'תרבות',subcategory:'lectures',city:'ירושלים',venue:'בית הספרים',date:'15.02.2027',time:'18:30',price:40,availability:'זמינות גבוהה',image:'assets/events/45.jpg'},{id:54,title:'הרצאה על מוזיקה ישראלית',category:'תרבות',genre:'תרבות',subcategory:'lectures',city:'חיפה',venue:'בית הספרות',date:'22.02.2027',time:'19:30',price:50,availability:'זמינות גבוהה',image:'assets/events/6.jpg'},{id:55,title:'מופע במכירת קודים',category:'מוזיקה',genre:'מוזיקה',city:'תל אביב',venue:'היכל התרבות',date:'18.02.2027',time:'21:00',price:120,availability:'זמינות גבוהה',saleMode:'codes',saleOpenAt:'2027-01-05T10:00:00',image:'assets/events/8.jpg',subtitle:'הכרטיסים למופע זה נמכרים לפי כמות. לכל כרטיס מונפק קוד כניסה אישי.'}];
const sections=['מופעים פופולריים','מופעים קרובים','סטנדאפ','ילדים','ספורט','תרבות'];
const categoryMeta={music:{label:'מוזיקה',match:e=>e.genre==='מוזיקה'},standup:{label:'סטנדאפ',match:e=>e.genre==='סטנדאפ'||e.category==='סטנדאפ'},culture:{label:'תרבות',match:e=>e.genre==='תרבות'||e.category==='תרבות'},kids:{label:'ילדים',match:e=>e.genre==='ילדים'||e.category==='ילדים'},sports:{label:'ספורט',match:e=>e.genre==='ספורט'||e.category==='ספורט'},popular:{label:'מופעים פופולריים',match:e=>e.category==='מופעים פופולריים'},upcoming:{label:'מופעים קרובים',match:e=>e.category==='מופעים קרובים'},all:{label:'המופעים',match:()=>true}};
const sectionCategoryKey={'מופעים פופולריים':'popular','מופעים קרובים':'upcoming','סטנדאפ':'standup','ילדים':'kids','ספורט':'sports','תרבות':'culture'};
const subcategoryMeta={tamar:{label:'פסטיבל התמר',parent:'music',parentLabel:'מוזיקה'},lectures:{label:'הרצאות / מפגשים',parent:'culture',parentLabel:'תרבות'}};

(function seedFilterDemoDates(){
  const pad=n=>String(n).padStart(2,'0');
  const fmt=d=>`${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()}`;
  const base=new Date();base.setHours(12,0,0,0);
  const weekStart=new Date(base);weekStart.setDate(base.getDate()-base.getDay());
  const dateAt=i=>{const d=new Date(weekStart);d.setDate(weekStart.getDate()+i);return fmt(d)};
  const todayIndex=base.getDay();
  const byId=Object.fromEntries(events.map(e=>[e.id,e]));
  [[1,todayIndex],[2,todayIndex],[21,todayIndex],[4,0],[5,1],[6,2],[7,3],[35,4],[22,5],[28,6]].forEach(([id,i])=>{if(byId[id])byId[id].date=dateAt(i)});
})();
let favorites=normalizeFavorites(JSON.parse(localStorage.getItem('ticketsFavorites')||'[]'));
let cart=JSON.parse(localStorage.getItem('ticketsCartV6')||'[]');
let discount=0;
function normalizeFavorites(list){return[...new Set((list||[]).map(Number).filter(id=>Number.isFinite(id)&&events.some(e=>e.id===id)))]}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)}
function setAccountTab(tab){const t=tab||'tickets';document.querySelectorAll('.account-nav [data-account-tab]').forEach(x=>x.classList.toggle('active',x.dataset.accountTab===t));document.querySelectorAll('.account-panel').forEach(x=>x.classList.add('hidden'));const panel=document.getElementById(t+'Panel');if(panel)panel.classList.remove('hidden')}
function setEventTab(tab){const t=tab||'dates';document.querySelectorAll('.event-tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===t));document.querySelectorAll('.tab-panel').forEach(x=>x.classList.toggle('active',x.dataset.panel===t))}/* tabs moved to seats accordion */
function isHomeRoute(){return(location.hash.replace('#','')||'home').split('/')[0]==='home'}
function lockHomeScrollTop(){if(!isHomeRoute())return;const snap=()=>{window.scrollTo(0,0);if(document.documentElement)document.documentElement.scrollTop=0;if(document.body)document.body.scrollTop=0};snap();requestAnimationFrame(()=>{snap();requestAnimationFrame(snap)});[0,50,100,250].forEach(ms=>setTimeout(snap,ms))}
window.lockHomeScrollTop=lockHomeScrollTop;
function setLoginAuthMode(mode){const loginForm=document.getElementById('loginAuthForm'),registerForm=document.getElementById('registerAuthForm');if(!loginForm||!registerForm)return;const showRegister=mode==='register';loginForm.classList.toggle('hidden',showRegister);registerForm.classList.toggle('hidden',!showRegister)}
function setSeatsPageZoomLock(on){const meta=document.querySelector('meta[name="viewport"]');if(!meta)return;meta.setAttribute('content',on?'width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover':'width=device-width,initial-scale=1,viewport-fit=cover')}
function route(id,fromHash){if(typeof closeEventDatesCalendar==='function')closeEventDatesCalendar();const raw=(id||'home').replace(/^#/,'');let parts=raw.split('/'),screen=parts[0]||'home',tab=parts[1];if(screen==='tickets'){screen='account';tab='tickets'}const prevScreen=(location.hash.replace(/^#/,'')||'home').split('/')[0];if(screen!=='seats'){if(typeof window.releaseSeatsSummaryScrollLock==='function')window.releaseSeatsSummaryScrollLock(0);else if(typeof window.syncSeatsSummaryScrollLock==='function')window.syncSeatsSummaryScrollLock();if(typeof window.exitSeatsFullscreen==='function')window.exitSeatsFullscreen()}document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));const target=document.getElementById(screen)||document.getElementById('home');target.classList.add('active');document.body.classList.toggle('seats-flow-active',screen==='seats');setSeatsPageZoomLock(screen==='seats');if(screen==='account')setAccountTab(tab||'tickets');if(screen==='event'){if(typeof window.setHeaderSearchOpen==='function')window.setHeaderSearchOpen(false);setEventTab(tab||'dates');syncEventPage(getEventById(activeEventId));renderShowDates();renderRelated();startFullPresaleTicker()}if(screen==='seats'){if(typeof window.setHeaderSearchOpen==='function')window.setHeaderSearchOpen(false);if(!activeShowDateLabel){const ev=getEventById(activeEventId);if(ev&&ev.date)setActiveShowDate(ev.date)}if(typeof window.resetSeatsFlow==='function')window.resetSeatsFlow();else if(typeof window.initSeats==='function')window.initSeats()}if(screen==='seats'||screen==='cart'||screen==='login'||screen==='details'||screen==='payment'){syncFlowHeroes(getEventById(activeEventId));syncEventPosters(getEventById(activeEventId))}if(screen==='login')setLoginAuthMode('login');if(screen==='success'){renderSuccessCodes();setTimeout(playSuccessIcon,40)}if(screen==='ticket')renderMobileTicket(tab||'1');document.body.classList.toggle('ticket-view',screen==='ticket');const next=tab?screen+'/'+tab:screen;if(location.hash.replace(/^#/,'')!==next){const url=location.pathname+location.search+'#'+next;try{history[fromHash?'replaceState':'pushState'](null,'',url)}catch(_){location.hash=next}}if(screen==='home')lockHomeScrollTop();else if(prevScreen!==screen){if(!fromHash)window.scrollTo({top:0,behavior:'smooth'});else window.scrollTo(0,0);if(screen!=='seats'&&typeof window.releaseSeatsSummaryScrollLock==='function'){requestAnimationFrame(()=>window.releaseSeatsSummaryScrollLock(0))}}}
function playSuccessIcon(){const icon=document.querySelector('#success lord-icon');if(!icon)return;const colors='primary:#ffffff,secondary:#ffffff,tertiary:#ffffff';icon.setAttribute('colors',colors);const clone=icon.cloneNode(true);clone.setAttribute('colors',colors);icon.replaceWith(clone)}
function eventImage(e){return e&&e.image?e.image:`assets/events/${e&&e.id?e.id:1}.jpg`}
function eventYoutubeId(e){if(!e||!e.youtube)return'';const raw=String(e.youtube).trim();const m=raw.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{6,})/)||raw.match(/^([A-Za-z0-9_-]{6,})$/);return m?m[1]:''}
function eventCardMediaInner(e,opts){const yt=eventYoutubeId(e);if(yt){const title=(e&&e.title?e.title:'').replace(/"/g,'&quot;');return `<button type="button" class="event-video-facade" data-youtube-id="${yt}" aria-label="נגן וידאו של ${title}"><img src="https://i.ytimg.com/vi/${yt}/maxresdefault.jpg" alt="" loading="lazy" draggable="false" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${yt}/mqdefault.jpg'"><span class="event-video-play" aria-hidden="true"></span></button>`}const drag=opts&&opts.draggable===false?' draggable="false"':'';return `<img src="${eventImage(e)}" alt="" loading="lazy"${drag}>`}
function stopEventVideos(scope){const root=scope&&scope.querySelectorAll?scope:document;root.querySelectorAll('.event-video-embed').forEach(embed=>{const fsEl=document.fullscreenElement||document.webkitFullscreenElement;if(fsEl===embed){try{(document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen).call(document)}catch(_){}}const iframe=embed.querySelector('iframe');const src=(iframe&&iframe.getAttribute('src'))||'';const m=src.match(/\/embed\/([^?&/"']+)/);const id=(m&&m[1])||embed.dataset.youtubeId||'';if(!id){embed.remove();return}try{iframe&&iframe.contentWindow&&iframe.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),'*')}catch(_){}const card=embed.closest('.event-card');const title=(card&&card.getAttribute('aria-label'))||'';const facade=document.createElement('button');facade.type='button';facade.className='event-video-facade';facade.dataset.youtubeId=id;facade.setAttribute('aria-label',title?`נגן וידאו של ${title}`:'נגן וידאו');facade.innerHTML=`<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" loading="lazy" draggable="false" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/mqdefault.jpg'"><span class="event-video-play" aria-hidden="true"></span>`;embed.replaceWith(facade)})}
window.stopEventVideos=stopEventVideos;
function eventGalleryImages(e){const ev=e||{id:1};const id=Number(ev.id)||1;const imgs=[eventImage(ev)];for(let step=1;imgs.length<3;step++){const nid=((id-1+step)%48)+1;const src=`assets/events/${nid}.jpg`;if(!imgs.includes(src))imgs.push(src)}return imgs.slice(0,3)}
function getPosterCount(root){return Number(root.dataset.posterCount)||0}
function getPosterIndex(root){return Number(root.dataset.posterIndex)||0}
function setPosterIndex(root,index){root.dataset.posterIndex=String(index)}
function syncPosterDots(root,index){const dots=[...root.querySelectorAll('.event-poster-dot')];dots.forEach((d,i)=>{const on=i===index;d.classList.toggle('is-active',on);d.setAttribute('aria-selected',String(on))})}
function stopPosterAutoplay(root){if(root._posterTimer){clearInterval(root._posterTimer);root._posterTimer=null}}
function startPosterAutoplay(root){stopPosterAutoplay(root);const total=getPosterCount(root);if(total<=1)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;root._posterTimer=setInterval(()=>{if(root.classList.contains('is-dragging')||root.matches(':hover'))return;applyEventPosterIndex(root,getPosterIndex(root)+1)},3000)}
function applyEventPosterIndex(root,index,animate){const slides=[...root.querySelectorAll('.event-poster-slide:not(.is-clone)')];const total=Math.max(1,getPosterCount(root)||slides.length);const target=((index%total)+total)%total;const current=getPosterIndex(root);setPosterIndex(root,target);slides.forEach((slide,i)=>{const on=i===target;if(animate===false){slide.style.transition='none';slide.classList.toggle('is-active',on);void slide.offsetWidth;slide.style.transition=''}else{slide.classList.toggle('is-active',on)}slide.setAttribute('aria-hidden',String(!on))});syncPosterDots(root,target);}
function syncEventPosterSlider(e){const ev=e||getEventById(activeEventId)||{id:1};const imgs=eventGalleryImages(ev);const alt=ev.title||'תמונת מופע';document.querySelectorAll('.event-poster-slider').forEach(root=>{stopPosterAutoplay(root);root.setAttribute('aria-label',`גלריית ${alt}`);let track=root.querySelector('.event-poster-track');let dots=root.querySelector('.event-poster-dots');if(!track){root.innerHTML=`<div class="event-poster-viewport"><div class="event-poster-track"></div></div><div class="event-poster-dots" role="tablist" aria-label="ניווט תמונות"></div>`;track=root.querySelector('.event-poster-track');dots=root.querySelector('.event-poster-dots')}const n=imgs.length;root.dataset.posterCount=String(n);if(track){track.innerHTML=imgs.map((src,i)=>`<div class="event-poster-slide${i?'':' is-active'}" role="img" aria-hidden="${i===0?'false':'true'}" aria-label="${alt} — תמונה ${i+1} מתוך ${n}" style="background-image:url('${src}')"></div>`).join('')}if(dots)dots.innerHTML=imgs.map((_,i)=>`<button type="button" class="event-poster-dot${i?'':' is-active'}" role="tab" aria-selected="${i===0?'true':'false'}" aria-label="תמונה ${i+1}" data-poster-index="${i}"></button>`).join('');applyEventPosterIndex(root,0,false);startPosterAutoplay(root)})}
function bindEventPosterSlider(root){if(!root||root.dataset.bound)return;root.dataset.bound='1';let dragging=false,startX=0,deltaX=0;const endDrag=()=>{if(!dragging)return;dragging=false;root.classList.remove('is-dragging');const idx=getPosterIndex(root);if(Math.abs(deltaX)>40)applyEventPosterIndex(root,deltaX<0?idx+1:idx-1);else applyEventPosterIndex(root,idx);deltaX=0;startPosterAutoplay(root)};root.addEventListener('pointerdown',e=>{if(e.button!==0)return;if(e.target.closest('.event-poster-dot'))return;dragging=true;startX=e.clientX;deltaX=0;root.classList.add('is-dragging');stopPosterAutoplay(root);try{root.setPointerCapture(e.pointerId)}catch(_){}});root.addEventListener('pointermove',e=>{if(!dragging)return;deltaX=e.clientX-startX});root.addEventListener('pointerup',endDrag);root.addEventListener('pointercancel',endDrag);root.addEventListener('click',e=>{const dot=e.target.closest('[data-poster-index]');if(!dot)return;const next=Number(dot.dataset.posterIndex);if(!Number.isFinite(next))return;applyEventPosterIndex(root,next);startPosterAutoplay(root)});root.addEventListener('mouseenter',()=>stopPosterAutoplay(root));root.addEventListener('mouseleave',()=>{if(!dragging)startPosterAutoplay(root)});document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPosterAutoplay(root);else startPosterAutoplay(root)})}
function initEventPosterSlider(){document.querySelectorAll('.event-poster-slider').forEach(bindEventPosterSlider)}
function syncEventPosters(e){const ev=e||getEventById(activeEventId)||{id:1};const src=eventImage(ev);const alt=ev.title||'תמונת מופע';document.querySelectorAll('.event-poster:not(.event-poster-slider)').forEach(el=>{el.textContent='';el.setAttribute('role','img');el.setAttribute('aria-label',alt);el.style.backgroundImage=`url('${src}')`});syncEventPosterSlider(ev);initEventPosterSlider()}

function cardLocation(e){return [e.venue,e.city].filter(Boolean).join(', ')}function cardDateLabel(e){const raw=String(e.date||'');if(!raw)return'';if(/יום\s|שני|שלישי|רביעי|חמישי|שישי|שבת|ראשון/.test(raw))return raw;const m=raw.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(!m)return raw;const dt=new Date(+m[3],+m[2]-1,+m[1]);if(Number.isNaN(dt.getTime()))return raw;const days=['יום ראשון','יום שני','יום שלישי','יום רביעי','יום חמישי','יום שישי','יום שבת'];return `${days[dt.getDay()]}, ${m[1].padStart(2,'0')}.${m[2].padStart(2,'0')}.${m[3]}`}function nearestShowDateLabel(e){if(!e)return'';if(Array.isArray(e.dates)&&e.dates.length){const now=Date.now()-86400000;const parsed=e.dates.map(x=>{const raw=String(x&&x.d||'');const m=raw.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(!m)return{label:raw,t:Number.POSITIVE_INFINITY};const t=new Date(+m[3],+m[2]-1,+m[1]).getTime();return{label:raw,t:Number.isNaN(t)?Number.POSITIVE_INFINITY:t}}).filter(x=>x.label);parsed.sort((a,b)=>a.t-b.t);const upcoming=parsed.find(x=>x.t>=now)||parsed[0];return upcoming?upcoming.label:''}return cardDateLabel(e)||String(e.date||'')}function cardDateParts(e){const keys=collectEventDateKeys(e);const fmt=k=>{const parts=String(k).split('-');return parts.length>=3?`${parts[2]}.${parts[1]}`:''};let start='',end='';if(keys.length>=2){start=fmt(keys[0]);end=fmt(keys[keys.length-1])}else if(keys.length===1){start=fmt(keys[0]);const[y,m,d]=keys[0].split('-').map(Number);const dt=new Date(y,m-1,d+10);end=`${String(dt.getDate()).padStart(2,'0')}.${String(dt.getMonth()+1).padStart(2,'0')}`}else{const raw=String(e&&e.date||'12.08.2026');const m=raw.match(/(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?/);if(m){start=`${m[1].padStart(2,'0')}.${m[2].padStart(2,'0')}`;const year=m[3]?+m[3]:new Date().getFullYear();const dt=new Date(year,+m[2]-1,+m[1]+10);end=`${String(dt.getDate()).padStart(2,'0')}.${String(dt.getMonth()+1).padStart(2,'0')}`}else{start='12.08';end='29.08'}}return{start,end}}function cardDateRangeLabel(e,opts){const{start,end}=cardDateParts(e);if(opts&&opts.startsOn)return `המופע מתחיל ב ${start}`;return `${start}-${end}`}
function cardAvailabilityLevel(e){if(e&&(e.availability==='כניסה חופשית'||Number(e.price)===0&&e.availability&&e.availability.includes('חופש')))return'free';const id=Number(e&&e.id)||0;return id%2===0?'low':'high'}
function cardAvailabilityLabel(e){const level=cardAvailabilityLevel(e);if(level==='free')return e.availability||'כניסה חופשית';return level==='low'?'זמינות נמוכה':'זמינות גבוהה'}
function cardAvailabilityHtml(e){const level=cardAvailabilityLevel(e);const label=cardAvailabilityLabel(e);if(level==='free')return `<div class="event-availability">${label}</div>`;return `<div class="event-availability is-${level}"><i class="card-avail-dot is-${level}" aria-hidden="true"></i><span>${label}</span></div>`}
function cardFactsHtml(e,opts){return `<ul class="event-facts"><li class="event-fact"><img src="assets/icons/location.svg" alt="" aria-hidden="true"><span>${cardLocation(e)}</span></li><li class="event-fact"><img src="assets/icons/calendar.svg" alt="" aria-hidden="true"><span>${cardDateRangeLabel(e,opts)}</span></li></ul>`}
function favoriteBtnHtml(e){const active=favorites.includes(e.id);return `<button class="favorite-btn ${active?'active':''}" data-favorite-id="${e.id}" aria-label="מועדפים"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.3l7.8-7.8 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg></button>`}
function card(e,opts){const full=isFullPresaleActive(e);const presaleBlock=full?cardPresaleBlock(e):'';const btnLabel=full?'להשארת פרטים':'לפרטים ורכישה';const ribbon=full?'<span class="presale-ribbon">המכירה בקרוב</span>':'';const btnCls=full?'btn primary card-presale-btn':'btn primary';const openAttr=full?` data-open-event="${e.id}" tabindex="0" role="link"`:'';const hasVideo=!!eventYoutubeId(e);return `<article class="event-card${full?' is-full-presale':''}${hasVideo?' has-video':''}"${openAttr} aria-label="${e.title}"><div class="event-media">${ribbon}${favoriteBtnHtml(e)}${eventCardMediaInner(e)}</div><div class="event-body"><h3>${e.title}</h3>${full?'':cardFactsHtml(e,opts)}${full?'':cardAvailabilityHtml(e)}${presaleBlock}<div class="event-footer">${cardFooterPriceHtml(e,full)}<button class="${btnCls}" data-open-event="${e.id}">${btnLabel}</button></div></div></article>`}
function flipCard(e,opts){const full=isFullPresaleActive(e);const presaleBlock=full?cardPresaleBlock(e):'';const btnLabel=full?'להשארת פרטים':'לפרטים ורכישה';const ribbon=full?'<span class="presale-ribbon">המכירה בקרוב</span>':'';const btnCls=full?'btn primary card-presale-btn':'btn primary';const openAttr=full?` data-open-event="${e.id}" tabindex="0" role="link"`:'';const frontDate=opts&&opts.showFrontDate?cardDateRangeLabel(e,opts):'';const frontDateHtml=(!full&&frontDate)?`<p class="event-card-front-date">${frontDate}</p>`:'';const hasVideo=!!eventYoutubeId(e);return `<article class="event-card event-card-flip${full?' is-full-presale':''}${hasVideo?' has-video':''}"${openAttr} aria-label="${e.title}"><div class="event-card-inner"><div class="event-card-face event-card-front">${ribbon}${eventCardMediaInner(e,{draggable:false})}<div class="event-card-front-title"><h3>${e.title}</h3>${frontDateHtml}</div></div><div class="event-card-face event-card-back">${favoriteBtnHtml(e)}<div class="event-body"><h3>${e.title}</h3>${full?'':cardFactsHtml(e,opts)}${full?'':cardAvailabilityHtml(e)}${presaleBlock}<div class="event-footer">${cardFooterPriceHtml(e,full)}<button class="${btnCls}" data-open-event="${e.id}">${btnLabel}</button></div></div></div></div></article>`}
function getCardLayout(){const ok=v=>v==='all-flip'||v==='all-simple'||v==='popular'||v==='popular-special'||v==='popular-special-flip';const fromDom=document.body?.dataset?.cardLayout;if(ok(fromDom))return fromDom;try{const raw=localStorage.getItem('ticketsThemeOptions');if(raw){const v=JSON.parse(raw)?.cardLayout;if(ok(v))return v}}catch(_){}return'popular-special'}
function renderHome(){const arrowSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';const starSvg='<svg class="section-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.4 6.1 6.6.4-5.1 4.2 1.7 6.4L12 16.6 6.4 19.9l1.7-6.4L3 9.3l6.6-.4L12 2.8z"/></svg>';document.getElementById('homeSections').innerHTML=sections.map((name,index)=>{const isPopular=name==='מופעים פופולריים';const title=isPopular?'הכי פופולריים':name;const layout=getCardLayout();const useCoverflow=(layout==='popular-special'||layout==='popular-special-flip')&&isPopular&&isCoverflowDesktop();const useFlip=layout==='all-flip'||layout==='popular-special-flip'||(layout!=='all-simple'&&isPopular);const catKey=sectionCategoryKey[name]||'all';let source=events.filter(e=>e.category===name);if(isPopular&&source.length<12){const seen=new Set(source.map(e=>e.id));for(const e of events){if(seen.has(e.id))continue;source.push(e);seen.add(e.id);if(source.length>=12)break}}if(!source.length)return'';const items=source.slice(0,isPopular?12:8);const startsIdx=items.findIndex(e=>!isFullPresaleActive(e));const cards=items.map((e,i)=>{const opts={showFrontDate:true,startsOn:startsIdx>=0&&i===startsIdx};return useFlip?flipCard(e,opts):card(e,opts)}).join('');let flipClass='';if(useCoverflow)flipClass=' popular-coverflow-carousel popular-flip-carousel';else if(useFlip)flipClass=isPopular?' popular-flip-carousel flip-carousel':' flip-carousel';const useBokeh=isPopular&&document.body.classList.contains('popular-bokeh-on');const allBtnIconColors='primary:#ffffff,secondary:#ffffff';return `<section class="section ${index%2?'alt':''}${useCoverflow?' popular-coverflow-section':''}${useFlip?' flip-cards-section':''}${isPopular?' popular-flip-section':''}${useBokeh?' popular-bokeh-section':''}">${useBokeh?'<canvas class="popular-bokeh-canvas" aria-hidden="true"></canvas>':''}<div class="container carousel-shell${useCoverflow?' coverflow-shell':''}"><div class="section-header"><button type="button" class="heading-icon section-title-link" data-category="${catKey}" aria-label="לעמוד ${title}">${starSvg}<h2>${title}</h2></button><button class="btn section-all-btn" data-category="${catKey}"><span class="section-all-btn-label">למופעים בקטגוריה</span><lord-icon class="section-all-btn-icon" src="https://cdn.lordicon.com/nhvkplrv.json" trigger="loop" state="hover-scale" colors="${allBtnIconColors}" stroke="regular" style="width:28px;height:28px" aria-hidden="true"></lord-icon></button></div><button type="button" class="carousel-side-arrow prev" data-carousel-prev aria-label="הקודם">${arrowSvg}</button><div class="event-carousel${flipClass}">${cards}</div><button type="button" class="carousel-side-arrow next" data-carousel-next aria-label="הבא">${arrowSvg}</button></div></section>`}).join('');initPopularBokeh();document.dispatchEvent(new CustomEvent('tickets:homeRendered'))}
function initPopularBokeh(){
  const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.querySelectorAll('.popular-bokeh-section').forEach(section=>{
    const canvas=section.querySelector('.popular-bokeh-canvas');
    if(!canvas)return;
    if(canvas._bokeh && typeof canvas._bokeh.destroy==='function')canvas._bokeh.destroy();
    if(!document.body.classList.contains('popular-bokeh-on'))return;
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    let raf=0,ro=null,bokehs=[];
    const hues=[335,330,320,280,260,250];
    class Bokeh{
      constructor(w,h){
        this.size=Math.random()*90+55;
        this.x=Math.random()*w;
        this.y=Math.random()*h;
        this.H=hues[Math.floor(Math.random()*hues.length)];
        this.S=Math.floor(Math.random()*35+55);
        this.L=Math.floor(Math.random()*28+28);
        this.angleX=Math.random()*4-2;
        this.angleY=Math.random()*4-2;
      }
      update(w,h){
        this.x+=Math.cos(this.angleX)*0.55;
        this.y+=Math.sin(this.angleY)*0.55;
        if(this.x>w+this.size)this.x=-this.size;
        if(this.x<-this.size)this.x=w+this.size;
        if(this.y>h+this.size)this.y=-this.size;
        if(this.y<-this.size)this.y=h+this.size;
        this.angleX+=0.0018;
        this.angleY+=0.0018;
      }
      draw(){
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
        ctx.fillStyle=`hsla(${this.H},${this.S}%,${this.L}%,.72)`;
        ctx.fill();
      }
    }
    function resize(){
      const rect=section.getBoundingClientRect();
      const dpr=Math.min(window.devicePixelRatio||1,2);
      const w=Math.max(1,Math.floor(rect.width));
      const h=Math.max(1,Math.floor(rect.height));
      canvas.width=Math.floor(w*dpr);
      canvas.height=Math.floor(h*dpr);
      canvas.style.width=w+'px';
      canvas.style.height=h+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const count=reduce?8:14;
      bokehs=Array.from({length:count},()=>new Bokeh(w,h));
      if(reduce){
        ctx.clearRect(0,0,w,h);
        bokehs.forEach(b=>b.draw());
      }
    }
    function frame(){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      ctx.clearRect(0,0,w,h);
      bokehs.forEach(b=>{b.update(w,h);b.draw()});
      raf=requestAnimationFrame(frame);
    }
    function destroy(){
      cancelAnimationFrame(raf);
      if(ro)ro.disconnect();
      canvas._bokeh=null;
    }
    resize();
    if(!reduce)raf=requestAnimationFrame(frame);
    if(typeof ResizeObserver!=='undefined'){
      ro=new ResizeObserver(()=>resize());
      ro.observe(section);
    }
    canvas._bokeh={destroy};
  });
}
function carouselScrollState(track){const max=Math.max(0,track.scrollWidth-track.clientWidth),eps=4,sl=track.scrollLeft;if(max<=eps)return{atStart:true,atEnd:true};if(sl<=0)return{atStart:sl>=-eps,atEnd:sl<=-max+eps};return{atStart:sl>=max-eps,atEnd:sl<=eps}}
function syncCarouselArrows(shell){const track=shell.querySelector('.event-carousel');if(!track)return;const prev=shell.querySelector('[data-carousel-prev]'),next=shell.querySelector('[data-carousel-next]');const{atStart,atEnd}=carouselScrollState(track);if(prev){prev.disabled=atStart;prev.setAttribute('aria-disabled',String(atStart))}if(next){next.disabled=atEnd;next.setAttribute('aria-disabled',String(atEnd))}}
let eventsShown=12,eventsRangeFilter='all',eventsCategoryFilter='all',eventsSubcategoryFilter='',eventsSearch={query:'',location:'',category:'',from:'',to:''};

function parseEventDate(e){const m=String(e?.date||'').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(!m)return null;const d=new Date(+m[3],+m[2]-1,+m[1]);return Number.isNaN(d.getTime())?null:d}
function startOfDay(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function eventMatchesRange(e,range){if(range==='tamar')return e.subcategory==='tamar';if(!range||range==='all')return true;const raw=parseEventDate(e);if(!raw)return false;const d=startOfDay(raw),now=startOfDay(new Date());if(range==='today')return d.getTime()===now.getTime();if(range==='week'){const weekStart=new Date(now);weekStart.setDate(now.getDate()-now.getDay());const weekEnd=new Date(weekStart);weekEnd.setDate(weekStart.getDate()+6);return d>=weekStart&&d<=weekEnd}if(range==='month')return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear();return true}
function eventsSearchActive(){return !!(eventsSearch.query||(eventsSearch.location&&eventsSearch.location!=='כל הארץ')||(eventsSearch.category&&eventsSearch.category!=='כל הקטגוריות')||eventsSearch.from||eventsSearch.to)}
function eventRegion(e){const city=String(e&&e.city||'');if(/חיפה/.test(city))return 'צפון';if(/באר שבע|אילת|אשקלון/.test(city))return 'דרום';return 'מרכז'}
function eventSearchText(e){const sub=e&&e.subcategory&&subcategoryMeta[e.subcategory];return [e&&e.title,e&&e.venue,e&&e.city,e&&e.genre,e&&e.category,e&&e.subtitle,sub&&sub.label].filter(Boolean).join(' ').toLowerCase()}
function eventMatchesSearch(e){const q=String(eventsSearch.query||'').trim().toLowerCase();if(q&&!eventSearchText(e).includes(q))return false;if(eventsSearch.category&&eventsSearch.category!=='כל הקטגוריות'&&e.genre!==eventsSearch.category&&e.category!==eventsSearch.category)return false;if(eventsSearch.location&&eventsSearch.location!=='כל הארץ'&&eventRegion(e)!==eventsSearch.location)return false;const d=parseEventDate(e);if(eventsSearch.from){const from=new Date(eventsSearch.from+'T00:00:00');if(!d||d<from)return false}if(eventsSearch.to){const to=new Date(eventsSearch.to+'T23:59:59');if(!d||d>to)return false}return true}
function clearEventsSearch(){eventsSearch={query:'',location:'',category:'',from:'',to:''}}
function readHomeSearch(){const query=(document.getElementById('searchFree')?.value||'').trim();const location=document.getElementById('searchLocation')?.value||'';const category=document.getElementById('searchCategory')?.value||'';let from=document.getElementById('dateFrom')?.value||'';let to=document.getElementById('dateTo')?.value||'';const preset=document.querySelector('#dateRangePanel .date-preset.active')?.dataset.preset;if(!from&&!to&&preset&&preset!=='any'){const now=startOfDay(new Date());const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;if(preset==='today'){from=to=iso(now)}else if(preset==='weekend'){const fri=new Date(now);fri.setDate(now.getDate()+((5-now.getDay()+7)%7));const sat=new Date(fri);sat.setDate(fri.getDate()+1);from=iso(fri);to=iso(sat)}else if(preset==='month'){from=iso(new Date(now.getFullYear(),now.getMonth(),1));to=iso(new Date(now.getFullYear(),now.getMonth()+1,0))}}return{query,location,category,from,to}}
function applyHomeSearch(){eventsSearch=readHomeSearch();eventsCategoryFilter='all';eventsSubcategoryFilter='';eventsRangeFilter='all';eventsShown=12;document.querySelectorAll('#eventsDateFilters .filter-chip').forEach(btn=>btn.classList.toggle('active',btn.dataset.eventsRange==='all'));const catalog=eventsCatalog();if(eventsSearchActive())eventsShown=Math.max(12,catalog.length);syncEventsPageHeader();renderEvents();route('events')}
function eventsCatalog(){let list=events.filter(e=>eventMatchesRange(e,eventsRangeFilter));if(eventsSearchActive())return list.filter(eventMatchesSearch);if(eventsRangeFilter==='tamar')return list;if(eventsSubcategoryFilter)return list.filter(e=>e.subcategory===eventsSubcategoryFilter);const meta=categoryMeta[eventsCategoryFilter];if(meta&&eventsCategoryFilter!=='all')list=list.filter(meta.match);return list}
function syncTamarFilterChip(){const chip=document.querySelector('#eventsDateFilters [data-events-range="tamar"]');if(!chip)return;const show=eventsCategoryFilter==='music'||eventsCategoryFilter==='all';chip.hidden=!show;if(!show&&eventsRangeFilter==='tamar'){eventsRangeFilter='all';document.querySelectorAll('#eventsDateFilters .filter-chip').forEach(btn=>btn.classList.toggle('active',btn.dataset.eventsRange==='all'))}}
function renderEventSubcats(){const box=document.getElementById('eventsSubcats');if(!box)return;if(eventsSearchActive()||eventsSubcategoryFilter||eventsRangeFilter==='tamar'){box.hidden=true;box.innerHTML='';return}const items=Object.entries(subcategoryMeta).filter(([,meta])=>meta.parent===eventsCategoryFilter);if(!items.length){box.hidden=true;box.innerHTML='';return}box.hidden=false;box.innerHTML=items.map(([key,meta])=>{const count=events.filter(e=>e.subcategory===key).length;return `<button type="button" class="subcategory-card" data-subcategory="${key}"><strong>${meta.label}</strong><small>${count} מופעים</small></button>`}).join('')}
function syncEventsPageHeader(){const sub=subcategoryMeta[eventsSubcategoryFilter];const meta=categoryMeta[eventsCategoryFilter]||categoryMeta.all;const label=sub?sub.label:meta.label;const h1=document.querySelector('#events .page-hero h1');const crumb=document.querySelector('#events .page-hero [aria-current="page"]');const nav=document.querySelector('#events .page-hero .breadcrumbs');if(h1)h1.textContent=label;if(crumb)crumb.textContent=label;if(nav){if(sub)nav.innerHTML=`<a href="#home" data-route="home">דף הבית</a><span class="breadcrumb-sep" aria-hidden="true">/</span><a href="#events" data-route="events" data-category="${sub.parent}">${sub.parentLabel}</a><span class="breadcrumb-sep" aria-hidden="true">/</span><span aria-current="page">${sub.label}</span>`;else nav.innerHTML=`<a href="#home" data-route="home">דף הבית</a><span class="breadcrumb-sep" aria-hidden="true">/</span><span aria-current="page">${label}</span>`}}
function openCategory(key){clearEventsSearch();eventsCategoryFilter=categoryMeta[key]?key:'all';eventsSubcategoryFilter='';if(eventsRangeFilter==='tamar'&&eventsCategoryFilter!=='music'&&eventsCategoryFilter!=='all')eventsRangeFilter='all';eventsShown=12;syncEventsPageHeader();renderEvents();route('events')}
function openSubcategory(key){const meta=subcategoryMeta[key];if(!meta)return;clearEventsSearch();eventsCategoryFilter=meta.parent;eventsSubcategoryFilter=key;eventsShown=12;syncEventsPageHeader();renderEvents();route('events')}
function renderEvents(){const catalog=eventsCatalog();const list=catalog.slice(0,Math.min(eventsShown,catalog.length));const layout=getCardLayout();const useFlip=layout==='all-flip'||layout==='popular-special-flip';const grid=document.getElementById('eventsGrid');if(grid){grid.classList.toggle('events-flip-grid',useFlip);grid.innerHTML=list.length?list.map(e=>useFlip?flipCard(e,{showFrontDate:true}):card(e)).join(''):'<p class="events-empty">לא נמצאו מופעים בטווח שנבחר.</p>'}const countEl=document.getElementById('resultsCount');if(countEl)countEl.textContent=list.length;const wrap=document.getElementById('loadMoreEvents')?.closest('.load-more-wrap');if(wrap)wrap.classList.toggle('hidden',eventsShown>=catalog.length||catalog.length===0);renderEventSubcats();syncTamarFilterChip();syncEventsPageHeader()}
function loadMoreEvents(){const catalog=eventsCatalog();if(eventsShown>=catalog.length)return;eventsShown=Math.min(catalog.length,eventsShown+4);renderEvents()}
function loadAllEvents(){const catalog=eventsCatalog();if(eventsShown>=catalog.length)return;eventsShown=catalog.length;renderEvents()}
function setEventsRangeFilter(range){clearEventsSearch();eventsRangeFilter=range||'all';if(eventsRangeFilter==='tamar'){eventsCategoryFilter='music';eventsSubcategoryFilter=''}else eventsSubcategoryFilter='';eventsShown=12;document.querySelectorAll('#eventsDateFilters .filter-chip').forEach(btn=>btn.classList.toggle('active',btn.dataset.eventsRange===eventsRangeFilter));renderEvents()}
function renderRelated(){const current=getEventById(activeEventId);const others=events.filter(e=>e.id!==activeEventId);const same=[...others.filter(e=>current&&(e.category===current.category||e.genre===current.genre)),...others.filter(e=>!current||(e.category!==current.category&&e.genre!==current.genre))];const seen=new Set();const list=[];for(const e of same){if(seen.has(e.id))continue;seen.add(e.id);list.push(e);if(list.length>=4)break}document.getElementById('relatedEvents').innerHTML=list.map(card).join('')}
function renderFavorites(){const list=events.filter(e=>favorites.includes(e.id));document.getElementById('favoritesGrid').innerHTML=list.map(card).join('');document.getElementById('favoritesEmpty').classList.toggle('hidden',list.length>0)}
function qrMarkup(){return `<div class="qr" aria-hidden="true"><svg viewBox="0 0 41 41" xmlns="http://www.w3.org/2000/svg"><rect width="41" height="41" fill="#fff"/><g fill="#111"><rect x="2" y="2" width="9" height="9"/><rect x="3" y="3" width="7" height="7" fill="#fff"/><rect x="4" y="4" width="5" height="5"/><rect x="30" y="2" width="9" height="9"/><rect x="31" y="3" width="7" height="7" fill="#fff"/><rect x="32" y="4" width="5" height="5"/><rect x="2" y="30" width="9" height="9"/><rect x="3" y="31" width="7" height="7" fill="#fff"/><rect x="4" y="32" width="5" height="5"/><rect x="14" y="2" width="2" height="2"/><rect x="18" y="2" width="2" height="2"/><rect x="22" y="2" width="2" height="2"/><rect x="14" y="6" width="2" height="2"/><rect x="20" y="6" width="2" height="2"/><rect x="24" y="6" width="2" height="2"/><rect x="16" y="8" width="2" height="2"/><rect x="22" y="8" width="2" height="2"/><rect x="2" y="14" width="2" height="2"/><rect x="6" y="14" width="2" height="2"/><rect x="10" y="14" width="2" height="2"/><rect x="14" y="14" width="2" height="2"/><rect x="18" y="14" width="2" height="2"/><rect x="22" y="14" width="2" height="2"/><rect x="26" y="14" width="2" height="2"/><rect x="30" y="14" width="2" height="2"/><rect x="34" y="14" width="2" height="2"/><rect x="38" y="14" width="1" height="2"/><rect x="4" y="16" width="2" height="2"/><rect x="8" y="16" width="2" height="2"/><rect x="16" y="16" width="2" height="2"/><rect x="20" y="16" width="2" height="2"/><rect x="28" y="16" width="2" height="2"/><rect x="36" y="16" width="2" height="2"/><rect x="2" y="18" width="2" height="2"/><rect x="6" y="18" width="2" height="2"/><rect x="12" y="18" width="2" height="2"/><rect x="18" y="18" width="2" height="2"/><rect x="24" y="18" width="2" height="2"/><rect x="30" y="18" width="2" height="2"/><rect x="34" y="18" width="2" height="2"/><rect x="8" y="20" width="2" height="2"/><rect x="14" y="20" width="2" height="2"/><rect x="22" y="20" width="2" height="2"/><rect x="26" y="20" width="2" height="2"/><rect x="32" y="20" width="2" height="2"/><rect x="36" y="20" width="2" height="2"/><rect x="2" y="22" width="2" height="2"/><rect x="10" y="22" width="2" height="2"/><rect x="16" y="22" width="2" height="2"/><rect x="20" y="22" width="2" height="2"/><rect x="28" y="22" width="2" height="2"/><rect x="34" y="22" width="2" height="2"/><rect x="4" y="24" width="2" height="2"/><rect x="8" y="24" width="2" height="2"/><rect x="14" y="24" width="2" height="2"/><rect x="24" y="24" width="2" height="2"/><rect x="30" y="24" width="2" height="2"/><rect x="38" y="24" width="1" height="2"/><rect x="2" y="26" width="2" height="2"/><rect x="6" y="26" width="2" height="2"/><rect x="12" y="26" width="2" height="2"/><rect x="18" y="26" width="2" height="2"/><rect x="22" y="26" width="2" height="2"/><rect x="28" y="26" width="2" height="2"/><rect x="34" y="26" width="2" height="2"/><rect x="14" y="30" width="2" height="2"/><rect x="18" y="30" width="2" height="2"/><rect x="24" y="30" width="2" height="2"/><rect x="28" y="30" width="2" height="2"/><rect x="32" y="30" width="2" height="2"/><rect x="36" y="30" width="2" height="2"/><rect x="14" y="34" width="2" height="2"/><rect x="20" y="34" width="2" height="2"/><rect x="26" y="34" width="2" height="2"/><rect x="30" y="34" width="2" height="2"/><rect x="16" y="36" width="2" height="2"/><rect x="22" y="36" width="2" height="2"/><rect x="28" y="36" width="2" height="2"/><rect x="34" y="36" width="2" height="2"/><rect x="18" y="38" width="2" height="1"/><rect x="24" y="38" width="2" height="1"/><rect x="32" y="38" width="2" height="1"/></g></svg></div>`}
function ticketShareUrl(id){return new URL('index.html#ticket/'+id,location.href).href}
function ticketWhatsAppText(title,url){return `לקוח יקר, הכרטיסים שהזמנת למופע ${title} נמצאים כאן\n\n${url}\n\nבילוי נעים. Tickets`}
function sampleTickets(){return [{id:1,title:'עידן רייכל',meta:'12.08.2026 · 21:00 · אמפי שוני',seat:'יציע A · שורה 4 · מושב 12',date:'12.08.2026',time:'21:00',venue:'אמפי שוני, בנימינה',area:'יציע A',row:'4',seatNo:'12',image:'assets/events/1.jpg',url:'tickets/idan-raichel.pdf'},{id:2,title:'אדיר מילר',meta:'18.08.2026 · 20:30 · היכל התרבות',seat:'אולם · שורה 8 · מושב 24',date:'18.08.2026',time:'20:30',venue:'היכל התרבות, תל אביב',area:'אולם',row:'8',seatNo:'24',image:'assets/events/2.jpg',url:'tickets/adir-miller.pdf'},{id:3,title:'שלמה ארצי',meta:'20.01.2027 · 21:00 · קיסריה',seat:'אולם · שורה 6 · מושב 18',date:'20.01.2027',time:'21:00',venue:'אמפיתיאטרון, קיסריה',area:'אולם',row:'6',seatNo:'18',image:'assets/events/7.jpg',url:'tickets/idan-raichel.pdf'}]}
function renderMobileTicket(id){const ticket=sampleTickets().find(item=>String(item.id)===String(id))||sampleTickets()[0];const root=document.getElementById('mobileTicket');if(!root||!ticket)return;const passed=ticketHasPassed(ticket.meta);root.innerHTML=`<div class="mobile-ticket-shell"><div class="mobile-ticket-viewport"><div class="mobile-ticket-track" id="mobileTicketTrack"><article class="mobile-ticket-card mobile-ticket-cover"><img src="${ticket.image}" alt=""><div class="mobile-ticket-cover-copy"><h1>${ticket.title}</h1><p>כרטיס אחד</p></div><p class="mobile-ticket-swipe">החליקו לסריקה ←</p></article><article class="mobile-ticket-card mobile-ticket-scan"><p class="mobile-ticket-order">מס׳ הזמנה: 457812</p><h2>${ticket.title}</h2><p class="mobile-ticket-when"><span>${ticket.date}</span><span>${ticket.time}</span></p><p>${ticket.venue}</p><div class="mobile-ticket-seat"><div><strong>${ticket.area}</strong><span>אזור</span></div><div><strong>${ticket.row}</strong><span>שורה</span></div><div><strong>${ticket.seatNo}</strong><span>מושב</span></div></div>${qrMarkup()}<p class="mobile-ticket-scan-note">* יש להציג את הברקוד לסריקה בכניסה לאירוע.</p><p class="mobile-ticket-status">${passed?'האירוע עבר':'כרטיס לכניסה'}</p></article></div></div><div class="mobile-ticket-dots" role="tablist" aria-label="דפי הכרטיס"><button type="button" class="is-active" data-ticket-slide="0" aria-label="חזית הכרטיס"></button><button type="button" data-ticket-slide="1" aria-label="ברקוד לסריקה"></button></div></div>`;bindMobileTicketSwipe()}
function showMobileTicketSlide(index){const track=document.getElementById('mobileTicketTrack');if(!track)return;const next=index>0?1:0;track.style.transform=`translateX(${next*-100}%)`;document.querySelectorAll('[data-ticket-slide]').forEach(btn=>btn.classList.toggle('is-active',Number(btn.dataset.ticketSlide)===next))}
function bindMobileTicketSwipe(){const track=document.getElementById('mobileTicketTrack');if(!track)return;let startX=0;track.addEventListener('pointerdown',e=>{startX=e.clientX});track.addEventListener('pointerup',e=>{const dx=e.clientX-startX;if(Math.abs(dx)<40)return;showMobileTicketSlide(dx<0?1:0)});document.querySelectorAll('[data-ticket-slide]').forEach(btn=>btn.addEventListener('click',()=>showMobileTicketSlide(Number(btn.dataset.ticketSlide)||0)))}
function ticketHasPassed(meta){const m=String(meta||'').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})\s*·\s*(\d{1,2}):(\d{2})/);if(!m)return false;return Date.now()>=new Date(+m[3],+m[2]-1,+m[1],+m[4],+m[5],0,0).getTime()}
function ticketMarkup(){const tickets=sampleTickets();return tickets.map(t=>{const abs=ticketShareUrl(t.id);const wa=`https://wa.me/?text=${encodeURIComponent(ticketWhatsAppText(t.title,abs))}`;const passed=ticketHasPassed(t.meta);const status=passed?'האירוע עבר':'פעיל';return `<article class="digital-ticket${passed?' is-past':''}"><div class="ticket-main"><span class="badge" style="position:static;display:inline-block">${status}</span><h2>${t.title}</h2><p>${t.meta}</p><strong>${t.seat}</strong></div>${qrMarkup()}<p class="ticket-scan-note">* יש להציג את הברקוד לסריקה בכניסה לאירוע.</p><div class="ticket-actions"><a class="btn ticket-btn ticket-btn-primary" href="${t.url}" target="_blank" rel="noopener noreferrer" aria-label="פתיחת כרטיס PDF"><img src="assets/icons/pdf.svg" alt=""><span>פתח כרטיס PDF</span></a><a class="btn ticket-btn ticket-btn-secondary" href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="שיתוף הכרטיס ב־WhatsApp"><img src="assets/icons/whatsapp.svg" alt=""><span>שתף ב־WhatsApp</span></a></div></article>`}).join('')}
function renderTickets(){document.getElementById('standaloneTickets').innerHTML=ticketMarkup();document.getElementById('accountTickets').innerHTML=ticketMarkup()}
function pad2(n){return String(n).padStart(2,'0')}
let activeEventId=(()=>{const n=Number(sessionStorage.getItem('ticketsActiveEventId'));return Number.isFinite(n)&&n>0?n:1})();
let activeShowDateLabel=(()=>{try{return sessionStorage.getItem('ticketsActiveShowDate')||''}catch(_){return''}})();
function setActiveShowDate(label){activeShowDateLabel=String(label||'').trim();try{sessionStorage.setItem('ticketsActiveShowDate',activeShowDateLabel)}catch(_){}}
function formatSeatsShowDate(label){if(!label)return'';const key=/^\d{4}-\d{2}-\d{2}$/.test(String(label))?String(label):parseShowDateKey(label);if(key){const[y,m,d]=key.split('-');return `${d}.${m}.${y}`}try{const p=parseShowRowParts({d:label});if(p&&p.shortDate)return p.shortDate}catch(_){}return String(label)}
function seatsShowLabel(e){const ev=e||(typeof getEventById==='function'?getEventById(activeEventId):null);const title=ev&&ev.title?ev.title:(typeof defaultEventHero!=='undefined'&&defaultEventHero.title?defaultEventHero.title:'עידן רייכל');const raw=activeShowDateLabel||(ev&&ev.date)||'';const date=formatSeatsShowDate(raw);return date?`${title} | ${date}`:title}
window.seatsShowLabel=seatsShowLabel;window.setActiveShowDate=setActiveShowDate;
const defaultEventHero={title:'עידן רייכל',subtitle:'מופע חדש ומרגש עם הלהיטים האהובים. ערב מוזיקלי עשיר שחוצה סגנונות, עם הפקה מלאה, תאורה חיה ואווירה אינטימית על הבמה. מתאים לקהל רחב — זוגות, משפחות ואוהבי מוזיקה ישראלית שמחפשים חוויית במה חמה ומדויקת. ההפקה משלבת להקה חיה, עיבודים חדשים ונוכחות במה שממלאת את האולם מהשיר הראשון ועד סוף הערב. בחרו מועד והמשיכו לבחירת אזור ומושבים להשלמת חוויית הרכישה.',meta:'12.08.2026 · 21:00 · אמפי שוני, בנימינה',infoTitle:'אודות המופע',infoText:'עידן רייכל במופע חדש המשלב את מיטב הלהיטים, עיבודים חדשים והפקה מלאה. ערב מוזיקלי עשיר שחוצה סגנונות, עם אורחים מיוחדים ואווירה אינטימית על הבמה.'};
function eventHeroBlurbText(e){
  if(e&&e.isFullPresale===true){
    return e.subtitle||'פסטיבל קיץ מציג מועדים של מוזיקה ותרבות. המכירה תיפתח בקרוב לכל המועדים במקביל. השאירו פרטים ונעדכן אתכם ברגע שהכרטיסים יהיו זמינים לרכישה.';
  }
  if(e&&e.id===1) return defaultEventHero.subtitle;
  if(e){
    const place=[e.venue,e.city].filter(Boolean).join(', ');
    const lead=e.subtitle||`מופע ${e.genre||'חדש'} — חוויה חיה על הבמה.`;
    return `${lead} ${e.title}${place?' ב'+place:''} מביא ערב במה מלא עם הפקה מקצועית ואווירה חמה לקהל. בחרו מועד והמשיכו לבחירת אזור ומושבים להשלמת הרכישה.`;
  }
  return defaultEventHero.subtitle;
}
function heroBlurbShort(full){
  if(!full||full.length<80)return full;
  const cut=Math.ceil(full.length/2);
  let end=full.lastIndexOf(' ',cut);
  if(end<cut*0.6)end=cut;
  return full.slice(0,end).trim()+'…';
}
function syncEventHeroBlurb(e){
  const textEl=document.getElementById('eventHeroBlurbText');
  const btn=document.getElementById('eventHeroReadMore');
  const full=eventHeroBlurbText(e);
  if(textEl){
    textEl.dataset.full=full;
    textEl.dataset.state='closed';
    textEl.textContent=heroBlurbShort(full);
  }
  if(btn){
    btn.textContent='קרא עוד';
    btn.setAttribute('aria-expanded','false');
    btn.hidden=!full||heroBlurbShort(full)===full;
  }
}
function toggleEventHeroBlurb(e){
  if(e)e.preventDefault();
  const text=document.getElementById('eventHeroBlurbText');
  const btn=document.getElementById('eventHeroReadMore');
  if(!text||!btn)return;
  const full=text.dataset.full||text.textContent||'';
  if(text.dataset.state==='open'){
    text.textContent=heroBlurbShort(full);
    text.dataset.state='closed';
    btn.textContent='קרא עוד';
    btn.setAttribute('aria-expanded','false');
  }else{
    text.textContent=full;
    text.dataset.state='open';
    btn.textContent='קרא פחות';
    btn.setAttribute('aria-expanded','true');
  }
}
window.toggleEventHeroBlurb=toggleEventHeroBlurb;

function eventInfoBodyHtml(e){
  if(!e){
    return `<p>${defaultEventHero.infoText}</p>
<p>המופע נבנה כמסע בין שנים של יצירה: מהשירים שהפכו לקלאסיקה ישראלית ועד עיבודים עכשוויים שנוצרו במיוחד לערב הזה. ההפקה משלבת תאורה חיה, עיצוב במה מדויק ולהקה חמה שממלאת את האולם בנוכחות.</p>
<h3>מה מחכה לכם בערב</h3>
<ul class="info-points"><li>כ־90 דקות של מוזיקה חיה, כולל שירים מוכרים והפתעות</li><li>להקה מלאה ועיבודים חדשים שנכתבו למופע</li><li>אווירה קרובה לקהל, עם דגש על חוויה מוזיקלית נקייה</li><li>כניסה נוחה לפי אזורים ומושבים מסומנים באולם</li></ul>
<h3>למי זה מתאים</h3>
<p>לאוהבי מוזיקה ישראלית, זוגות, משפחות וקהל שמחפש ערב במה איכותי — בין אם אתם מכירים כל מילה ובין אם זו הפעם הראשונה.</p>
<p class="info-note">טיפ: מומלץ להגיע כ־30–45 דקות לפני תחילת המופע כדי להספיק חניה, כניסה ומציאת המושבים בנחת.</p>`;
  }
  if(e.isFullPresale===true){
    const lead=e.subtitle||'פסטיבל קיץ מציג שלושה מועדים של מוזיקה ותרבות. המכירה תיפתח בקרוב לכל המועדים במקביל.';
    return `<p>${lead}</p>
<p>במסגרת הפסטיבל מחכים לכם ערבים מגוונים של אמנים, הופעות אורח וחוויות תרבות בין הבמות. כל מועד עומד בפני עצמו — אפשר לבחור ערב אחד או כמה, לפי הסגנון והתאריך שנוחים לכם.</p>
<h3>לפני פתיחת המכירה</h3>
<ul class="info-points"><li>השאירו פרטים ונעדכן אתכם ברגע שהמכירה נפתחת</li><li>המכירה צפויה להיפתח לכל המועדים יחד</li><li>מומלץ להתארגן מראש על מועד מועדף כדי לא לפספס</li></ul>
<p class="info-note">פרטי ההפקה, לוחות הזמנים ודרכי ההגעה יתעדכנו כאן לקראת פתיחת המכירה.</p>`;
  }
  const genre=e.genre||'בידור';
  const place=[e.venue,e.city].filter(Boolean).join(', ');
  const lead=e.subtitle||`${e.title} במופע חדש${place?' ב'+place:''}. בחרו מועד והזמינו כרטיסים.`;
  return `<p>${lead}</p>
<p>${e.title} מביא אל הבמה חוויה חיה מקטגוריית ${genre}, עם הפקה מלאה ותשומת לב לקהל מהרגע שנכנסים לאולם ועד סוף המופע.</p>
<h3>פרטי החוויה</h3>
<ul class="info-points"><li>מיקום: ${place||'יפורסם בהמשך'}</li><li>משך משוער: כ־75–90 דקות</li><li>ישיבה לפי אזורים ומושבים נבחרים</li><li>מתאים לקהל רחב — בדקו את סעיף ״על המופע״ לפני ההגעה</li></ul>
<h3>איך מזמינים</h3>
<p>בחרו מועד, המשיכו לבחירת אזור ומושבים, והשלימו את הרכישה במספר שלבים קצרים.</p>
<p class="info-note">טיפ: אם הזמינות מסומנת כנמוכה — כדאי להזמין מוקדם כדי לשמור על מושבים טובים יחד.</p>`;
}
function fillEventInfo(e){
  const titleEl=document.querySelector('#eventInfoCopy h2');
  const body=document.getElementById('eventInfoBody');
  if(titleEl) titleEl.textContent=(e&&e.id===1)?defaultEventHero.infoTitle:'אודות המופע';
  if(body) body.innerHTML=eventInfoBodyHtml(e||null);
}

let fullPresaleTimer=null,fullPresaleEndedIds=new Set();
function getEventById(id){return events.find(e=>e.id===Number(id))}
function formatPresaleStartAt(d){const pad=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`}
function rollPresaleStartAt(e){if(!e||e.isFullPresale!==true||e.presaleStartAt==null||e.presaleStartAt==='')return;const t=Date.parse(e.presaleStartAt);if(!Number.isFinite(t)||t>Date.now())return;const d=new Date(t);while(d.getTime()<=Date.now())d.setFullYear(d.getFullYear()+1);e.presaleStartAt=formatPresaleStartAt(d);fullPresaleEndedIds.delete(e.id)}
function parsePresaleAt(e){if(!e||e.presaleStartAt==null||e.presaleStartAt==='')return null;rollPresaleStartAt(e);const t=Date.parse(e.presaleStartAt);return Number.isFinite(t)?t:null}
function isFullPresaleActive(e){if(!e||e.isFullPresale!==true)return false;const t=parsePresaleAt(e);if(t!=null&&Date.now()<t){fullPresaleEndedIds.delete(e.id);return true}if(fullPresaleEndedIds.has(e.id))return false;if(t==null)return true;return Date.now()<t}
function splitCountdown(ms){const diff=Math.max(0,ms);const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);return{d:pad2(d),h:pad2(h),m:pad2(m),s:pad2(s),done:diff<=0}}
function fullPresaleClockHtml(eventId,size,at){const sizeCls=size==='hero'?'digital-clock digital-clock-hero':size==='large'?'digital-clock digital-clock-large':'digital-clock digital-clock-compact';const atAttr=at?` data-presale-at="${at}"`:'';return `<div class="${sizeCls}" data-full-presale-clock data-event-id="${eventId}"${atAttr} role="timer" aria-live="polite" aria-label="ספירה לאחור לפתיחת המכירה"><div class="clock-unit"><strong data-s>00</strong><small>שניות</small></div><span class="clock-sep" aria-hidden="true">:</span><div class="clock-unit"><strong data-m>00</strong><small>דקות</small></div><span class="clock-sep" aria-hidden="true">:</span><div class="clock-unit"><strong data-h>00</strong><small>שעות</small></div><span class="clock-sep" aria-hidden="true">:</span><div class="clock-unit"><strong data-d>00</strong><small>ימים</small></div></div>`}
function formatPresaleOpenDate(e){const t=parsePresaleAt(e);if(t==null)return'';const d=new Date(t);if(Number.isNaN(d.getTime()))return'';const dd=String(d.getDate()).padStart(2,'0');const mm=String(d.getMonth()+1).padStart(2,'0');return `${dd}.${mm}.${d.getFullYear()}`}
function cardPresaleOpenDateLabel(e){const start=cardDateParts(e).start||formatPresaleOpenDate(e).slice(0,5);return start?`המופע מתחיל ב ${start}`:''}
function eventDisplayPrice(e){const n=Number(e&&e.price);if(!Number.isFinite(n)||n<=0)return null;return Math.max(50,Math.round(n))}
function cardFooterPriceHtml(e,full){if(full){const label=cardPresaleOpenDateLabel(e);if(label)return `<span class="price card-presale-open-date">${label}</span>`}const free=e&&(e.availability==='כניסה חופשית'||Number(e.price)===0);if(free)return `<span class="price">כניסה חופשית</span>`;const price=eventDisplayPrice(e)??50;return `<span class="price">החל מ-${price}&nbsp;₪</span>`}
function cardPresaleBlock(e){const t=parsePresaleAt(e);if(t==null)return`<div class="card-presale-block"><p class="card-presale-line card-presale-soon">מועד פתיחת המכירה יעודכן בקרוב</p></div>`;return`<div class="card-presale-block"><div class="card-presale-clock" data-full-presale-clock data-event-id="${e.id}" role="timer" aria-live="polite" aria-label="ספירה לאחור לפתיחת המכירה"><div class="card-presale-unit"><strong class="card-presale-num" data-d>00</strong><span class="card-presale-unit-label">ימים</span></div><span class="card-presale-colon" aria-hidden="true">:</span><div class="card-presale-unit"><strong class="card-presale-num" data-h>00</strong><span class="card-presale-unit-label">שעות</span></div><span class="card-presale-colon" aria-hidden="true">:</span><div class="card-presale-unit"><strong class="card-presale-num" data-m>00</strong><span class="card-presale-unit-label">דקות</span></div><span class="card-presale-colon" aria-hidden="true">:</span><div class="card-presale-unit"><strong class="card-presale-num" data-s>00</strong><span class="card-presale-unit-label">שניות</span></div></div></div>`}
function fillClockEl(el,parts){const d=el.querySelector('[data-d]'),h=el.querySelector('[data-h]'),m=el.querySelector('[data-m]'),s=el.querySelector('[data-s]');if(d)d.textContent=parts.d;if(h)h.textContent=parts.h;if(m)m.textContent=parts.m;if(s)s.textContent=parts.s;el.setAttribute('aria-label',`ספירה לאחור לפתיחת המכירה: ${parts.s} שניות, ${parts.m} דקות, ${parts.h} שעות, ${parts.d} ימים`)}
function tickFullPresaleClocks(){const clocks=[...document.querySelectorAll('[data-full-presale-clock]')];if(!clocks.length){clearInterval(fullPresaleTimer);fullPresaleTimer=null;return}const ended=new Set();clocks.forEach(el=>{const ev=getEventById(el.dataset.eventId);const custom=el.dataset.presaleAt?Date.parse(el.dataset.presaleAt):NaN;const t=Number.isFinite(custom)?custom:parsePresaleAt(ev);if(t==null)return;const parts=splitCountdown(t-Date.now());fillClockEl(el,parts);if(parts.done)ended.add(Number(el.dataset.eventId))});if(ended.size){ended.forEach(id=>fullPresaleEndedIds.add(id));clearInterval(fullPresaleTimer);fullPresaleTimer=null;renderHome();renderEvents();renderRelated();renderFavorites();if(document.getElementById('event')?.classList.contains('active')&&ended.has(activeEventId)){renderShowDates();syncEventPage(getEventById(activeEventId))}}}
function startFullPresaleTicker(){clearInterval(fullPresaleTimer);tickFullPresaleClocks();if(document.querySelector('[data-full-presale-clock]'))fullPresaleTimer=setInterval(tickFullPresaleClocks,1000)}
function hebrewDayShort(label){const raw=String(label||'').replace(/^יום\s+/,'').trim();const map={ראשון:"יום א'",א:"יום א'","א'":"יום א'",שני:"יום ב'",ב:"יום ב'","ב'":"יום ב'",שלישי:"יום ג'",ג:"יום ג'","ג'":"יום ג'",רביעי:"יום ד'",ד:"יום ד'","ד'":"יום ד'",חמישי:"יום ה'",ה:"יום ה'","ה'":"יום ה'",שישי:"יום ו'",ו:"יום ו'","ו'":"יום ו'",שבת:"יום ש'",ש:"יום ש'","ש'":"יום ש'",'מוצ״ש':'מוצ״ש','מוצ"ש':'מוצ״ש'};return map[raw]||(raw?(/יום/.test(String(label))?String(label).trim():'יום '+raw):'')}
function parseShowRowParts(x){const dRaw=String(x&&x.d||'');const mRaw=String(x&&x.m||'');const dateMatch=dRaw.match(/(\d{1,2})\.(\d{1,2})(?:\.(\d{4}))?/);const shortDate=dateMatch?`${dateMatch[1].padStart(2,'0')}.${dateMatch[2].padStart(2,'0')}`:'';const dayToken=dRaw.split(',')[0].trim();const dayShort=hebrewDayShort(dayToken);const mParts=mRaw.split(/·|\|/).map(s=>s.trim()).filter(Boolean);let time='',venue='';if(mParts.length){const last=mParts[mParts.length-1];if(/^\d{1,2}:\d{2}$/.test(last)){time=last;venue=mParts.slice(0,-1).join(' · ')}else{venue=mRaw}}if(!time&&x&&x.time)time=x.time;const dayTime=[dayShort,time].filter(Boolean).join(' ');return{shortDate:shortDate||dRaw,dayShort,time,venue:venue||mRaw,dayTime:dayTime||dRaw}}
function showAvailLevel(x){if(!x)return'';if(x.sold||x.s==='אזלו הכרטיסים')return'sold';if(x.presale)return'presale';if(x.queue||x.low||x.s==='זמינות נמוכה')return'low';if(x.s==='זמינות גבוהה'||x.s==='זמין'||x.s==='המכירה נפתחה'||x.action==='seats'||x.action==='queue')return'high';return''}function showAvailabilityDot(x){const level=showAvailLevel(x);if(!level)return'';const labels={sold:'אזלו הכרטיסים',presale:'פתיחת מכירה בקרוב',low:'זמינות נמוכה',high:'זמינות גבוהה'};const label=labels[level]||'';const disabled=level==='presale'?' is-disabled':'';return `<span class="show-avail-dot is-${level}${disabled}" title="${label}" aria-hidden="true"></span>`}function showRowMainHtml(x){const p=parseShowRowParts(x);return `<div class="show-row-main">${showAvailabilityDot(x)}<strong class="show-row-date">${p.shortDate}</strong><span class="show-row-when">${p.dayTime}</span><span class="show-row-venue">${p.venue}</span></div>`}
function collectEventDateKeys(e){const keys=[];const push=label=>{const k=parseShowDateKey(label);if(k)keys.push(k)};if(e&&e.isFullPresale===true&&Array.isArray(e.dates)&&e.dates.length){e.dates.forEach(x=>push(x&&x.d))}else{try{buildRegularShowDates().forEach(x=>push(x.d))}catch(_){} if(!keys.length&&e&&Array.isArray(e.dates))e.dates.forEach(x=>push(x&&x.d)); if(!keys.length&&e&&e.date)push(e.date)} return[...new Set(keys)].sort()}
function eventDateRangeLabel(e){const keys=collectEventDateKeys(e);const fmt=k=>{const[y,m,d]=k.split('-');return `${d}/${m}/${y}`};if(!keys.length)return'12/08/2026 - 22/08/2026';if(keys.length===1)return fmt(keys[0]);return `${fmt(keys[0])} - ${fmt(keys[keys.length-1])}`}
function eventHeroMetaHtml(e,opts){const range=eventDateRangeLabel(e||null);if(opts&&opts.calendar){return `<ul class="event-hero-meta-list"><li class="event-hero-meta-item is-cal-trigger"><button type="button" class="event-hero-cal-trigger" id="eventHeroCalTrigger" aria-haspopup="dialog" aria-expanded="false" aria-controls="eventDatesCalendar" aria-label="בחירת מועד לפי לוח שנה"><img src="assets/icons/calendar.svg" alt="" aria-hidden="true"><span>${range}</span></button></li></ul>`}const chip=(icon,text)=>text?`<li class="event-hero-meta-item"><img src="assets/icons/${icon}.svg" alt="" aria-hidden="true"><span>${text}</span></li>`:'';return `<ul class="event-hero-meta-list">${chip('calendar',range)}</ul>`}function eventMetaLine(e){if(!e)return defaultEventHero.meta;const loc=cardLocation(e);const date=cardDateLabel(e)||e.date||'';return [date,e.time,loc].filter(Boolean).join(' · ')}
function syncFlowHeroes(e){const ev=e||getEventById(activeEventId);const title=ev&&ev.title?ev.title:defaultEventHero.title;const metaHtml=eventHeroMetaHtml(ev||null);['seats','cart','login','details','payment'].forEach(id=>{const hero=document.querySelector('#'+id+' .event-hero');if(!hero)return;const h1=hero.querySelector('h1');let meta=hero.querySelector('.event-hero-meta');if(h1)h1.textContent=title;if(!meta){meta=document.createElement('div');meta.className='event-hero-meta';if(h1)h1.insertAdjacentElement('afterend',meta)}meta.innerHTML=metaHtml;hero.querySelectorAll('.breadcrumbs a[data-route="event"]').forEach(a=>{a.textContent=title})});const showName=document.getElementById('seatsShowName');if(showName){showName.textContent=seatsShowLabel(ev);showName.hidden=false}}
function syncEventSidebar(e){const sidebar=document.getElementById('eventSidebar'),interest=document.getElementById('eventInterestBox'),nameEl=document.getElementById('interestShowName'),layout=document.querySelector('#event .event-layout');const showInterest=!!(e&&e.isFullPresale===true&&isFullPresaleActive(e));if(sidebar)sidebar.hidden=!showInterest;if(interest)interest.hidden=!showInterest;if(layout)layout.classList.toggle('has-interest-sidebar',showInterest);if(nameEl)nameEl.textContent=e&&e.title?e.title:''}function syncEventPage(e){syncEventPosters(e||getEventById(activeEventId));const hero=document.querySelector('#event .event-hero');if(!hero)return;const h1=hero.querySelector('h1'),meta=hero.querySelector('.event-hero-meta');const badge=document.getElementById('eventHeroBadge'),countdown=document.getElementById('eventHeroCountdown');const datesTitle=document.getElementById('eventDatesTitle'),crumb=document.getElementById('eventBreadcrumbCurrent');const active=!!(e&&e.isFullPresale===true&&isFullPresaleActive(e));if(e&&e.isFullPresale===true){if(h1)h1.textContent=e.title;syncEventHeroBlurb(e);if(meta)meta.innerHTML=eventHeroMetaHtml(e,{calendar:true});fillEventInfo(e);document.getElementById('event')?.classList.add('event-full-presale');if(datesTitle)datesTitle.textContent=active?'מועדים קרובים':'בחירת מועד';if(crumb&&e.title)crumb.textContent=e.title;if(badge){badge.hidden=!active;badge.textContent='המכירה בקרוב'}if(countdown){if(active){const t=parsePresaleAt(e);countdown.hidden=false;countdown.innerHTML=t==null?'<p class="event-hero-soon">מועד פתיחת המכירה יעודכן בקרוב</p>':`<p class="event-hero-countdown-label">פתיחת המכירה בעוד</p>${fullPresaleClockHtml(e.id,'hero')}`;startFullPresaleTicker()}else{countdown.hidden=true;countdown.innerHTML=''}}syncEventSidebar(e);syncFlowHeroes(e)}else if(e){if(h1)h1.textContent=e.title;syncEventHeroBlurb(e);if(meta)meta.innerHTML=eventHeroMetaHtml(e,{calendar:true});fillEventInfo(e);document.getElementById('event')?.classList.remove('event-full-presale');if(datesTitle)datesTitle.textContent='בחירת מועד';if(crumb)crumb.textContent=e.title;if(badge)badge.hidden=true;if(countdown){countdown.hidden=true;countdown.innerHTML=''}syncEventSidebar(null);syncFlowHeroes(e)}else{if(h1)h1.textContent=defaultEventHero.title;syncEventHeroBlurb(null);if(meta)meta.innerHTML=eventHeroMetaHtml(null,{calendar:true});fillEventInfo(null);document.getElementById('event')?.classList.remove('event-full-presale');if(datesTitle)datesTitle.textContent='בחירת מועד';if(crumb)crumb.textContent=defaultEventHero.title;if(badge)badge.hidden=true;if(countdown){countdown.hidden=true;countdown.innerHTML=''}syncEventSidebar(null);syncFlowHeroes(null)}document.dispatchEvent(new CustomEvent('tickets:presaleBadge'))}
function padShowDate(n){return String(n).padStart(2,'0')}
function showDateLabelAt(offsetDays){const days=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];const start=new Date(2026,7,12);const dt=new Date(start);dt.setDate(start.getDate()+offsetDays);return `${days[dt.getDay()]}, ${padShowDate(dt.getDate())}.${padShowDate(dt.getMonth()+1)}.${dt.getFullYear()}`}
function expandHighShowDates(count){const venues=['אמפי שוני · בנימינה · 21:00','היכל התרבות · תל אביב · 20:30','בנייני האומה · ירושלים · 21:15','היכל התרבות · חיפה · 20:00'];const out=[];for(let i=0;i<count;i++)out.push({d:showDateLabelAt(i),m:venues[i%venues.length],s:'זמינות גבוהה',action:'seats'});return out}
function expandShowDateSeed(seed,count){return expandHighShowDates(count)}
function buildRegularShowDates(){const saleOpen=Date.now()>=saleOpenAt;const mode=getShowDatesQtyMode();const highCount=Math.max(1,getAvailableShowDatesCount()-1);const highs=expandHighShowDates(mode==='medium'?highCount:1);const n=highs.length;const low={d:showDateLabelAt(n),m:'אמפי שוני · בנימינה · 21:00',s:'זמינות נמוכה',queue:true,action:'queue'};const sold={d:showDateLabelAt(n+1),m:'היכל התרבות · תל אביב · 20:30',s:'אזלו הכרטיסים',sold:true,action:'waitlist'};const presale={d:showDateLabelAt(n+2),m:'בנייני האומה · ירושלים · 21:15',s:saleOpen?'המכירה נפתחה':'פתיחת מכירה בעוד',presale:!saleOpen,open:saleOpen,action:saleOpen?'seats':'presale-interest'};return highs.concat(low,sold,presale)}
function parseShowDateKey(label){const m=String(label||'').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(!m)return null;return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`}
function renderFullPresaleDates(e){const box=document.getElementById('showDates');if(!box)return;const active=isFullPresaleActive(e);let dates=e.dates||[];if(!active){const seed=(e.dates||[]).map(x=>({d:x.d,m:x.m,s:'זמין',action:'seats'}));dates=expandShowDateSeed(seed,6)}const datesTitle=document.getElementById('eventDatesTitle');if(datesTitle)datesTitle.textContent=active?'מועדים קרובים':'בחירת מועד';const rows=dates.map((x,i)=>{const delay=` style="--i:${i}"`;const dateAttr=` data-show-date="${String(x.d||'').replace(/"/g,'&quot;')}"`;if(active){return `<div class="show-row full-presale-row show-row-enter"${delay}${dateAttr}>${showRowMainHtml(x)}<span class="presale-status-text">המכירה טרם נפתחה</span></div>`}return `<div class="show-row is-clickable show-row-enter"${delay}${dateAttr} role="button" tabindex="0" data-show-action="seats">${showRowMainHtml(x)}<span class="high-stock-label">זמין</span><button class="btn primary" data-route="seats">בחירת מושבים</button></div>`}).join('');box.innerHTML=rows;if(active)startFullPresaleTicker()}
let saleOpenAt=new Date(2026,7,18,10,0,0).getTime(),countdownTimer=null,queueTimer=null,showCalendarCursor=null;
function clockHtml(){return `<div class="digital-clock" id="saleCountdown" aria-live="polite"><div class="clock-unit"><strong data-s>00</strong><small>שניות</small></div><span class="clock-sep">:</span><div class="clock-unit"><strong data-m>00</strong><small>דקות</small></div><span class="clock-sep">:</span><div class="clock-unit"><strong data-h>00</strong><small>שעות</small></div><span class="clock-sep">:</span><div class="clock-unit"><strong data-d>00</strong><small>ימים</small></div></div>`}
function tickSaleCountdown(){const el=document.getElementById('saleCountdown');if(!el)return;const parts=splitCountdown(saleOpenAt-Date.now());const d=el.querySelector('[data-d]'),h=el.querySelector('[data-h]'),m=el.querySelector('[data-m]'),s=el.querySelector('[data-s]');if(d)d.textContent=parts.d;if(h)h.textContent=parts.h;if(m)m.textContent=parts.m;if(s)s.textContent=parts.s;if(parts.done){clearInterval(countdownTimer);countdownTimer=null;renderShowDates()}}
function startSaleCountdown(){clearInterval(countdownTimer);tickSaleCountdown();countdownTimer=setInterval(tickSaleCountdown,1000)}
function getShowDatesQtyMode(){let m=document.body.dataset.showDatesQty||'medium';if(m!=='medium'&&m!=='calendar'&&m!=='default')m='medium';if(m==='default'&&typeof window.matchMedia==='function'&&window.matchMedia('(max-width:960px)').matches)return'medium';return m}
function getAvailableShowDatesCount(){const m=getShowDatesQtyMode();if(m==='medium')return 6;return 2}
function showDatesByKey(list){const map=new Map();(list||[]).forEach(x=>{const key=parseShowDateKey(x.d);if(!key)return;if(!map.has(key))map.set(key,x)});return map}
function monthLabelHe(y,m){const names=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];return `${names[m]} ${y}`}
function renderShowDatesCalendar(list){const box=document.getElementById('showDates');if(!box)return;box.classList.remove('show-dates-cols');const byKey=showDatesByKey(list);const keys=[...byKey.keys()].sort();let y,mo;if(showCalendarCursor&&Number.isFinite(showCalendarCursor.y)&&Number.isFinite(showCalendarCursor.m)){y=showCalendarCursor.y;mo=showCalendarCursor.m}else if(keys.length){const[yy,mm]=keys[0].split('-').map(Number);y=yy;mo=mm-1}else{const now=new Date();y=now.getFullYear();mo=now.getMonth()}showCalendarCursor={y,mo};const first=new Date(y,mo,1);const startPad=first.getDay();const daysInMonth=new Date(y,mo+1,0).getDate();const weekDays=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];let cells='';for(let i=0;i<startPad;i++)cells+=`<div class="show-cal-cell is-empty" aria-hidden="true"></div>`;for(let day=1;day<=daysInMonth;day++){const key=`${y}-${String(mo+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;const show=byKey.get(key);if(show){const extras=show.action==='waitlist'?` data-waitlist-date="${show.d}" data-waitlist-meta="${show.m||''}"`:'';const stateCls=show.sold?' is-sold':show.presale?' is-presale':show.queue?' is-queue':'';cells+=`<button type="button" class="show-cal-cell is-event${stateCls}" data-show-action="${show.action||'seats'}" data-show-date="${String(show.d||'').replace(/"/g,'&quot;')}"${extras} aria-label="${show.d}${show.m?' · '+show.m:''}"><span class="show-cal-day">${day}</span></button>`}else{cells+=`<div class="show-cal-cell"><span class="show-cal-day">${day}</span></div>`}}box.innerHTML=`<div class="show-calendar" role="group" aria-label="לוח שנה לבחירת מועד"><div class="show-cal-head"><button type="button" class="show-cal-nav" data-cal-nav="-1" aria-label="חודש קודם">‹</button><div class="show-cal-title">${monthLabelHe(y,mo)}</div><button type="button" class="show-cal-nav" data-cal-nav="1" aria-label="חודש הבא">›</button></div><div class="show-cal-weekdays">${weekDays.map(d=>`<div class="show-cal-weekday">${d}</div>`).join('')}</div><div class="show-cal-grid">${cells}</div><p class="show-cal-legend"><span class="show-cal-dot" aria-hidden="true"></span> תאריכים עם מופע — לחצו להמשך</p></div>`}

function openPresaleInterestEvent(){const fest=events.find(e=>e.isFullPresale===true)||getEventById(3);if(!fest)return;activeEventId=fest.id;try{sessionStorage.setItem('ticketsActiveEventId',String(activeEventId))}catch(_){}syncEventPage(fest);route('event/dates');renderShowDates();renderRelated();startFullPresaleTicker()}function isCodeSale(e){return !!(e&&e.saleMode==='codes')}
function codeSaleOpensAt(e){const t=Date.parse(e&&e.saleOpenAt);return Number.isFinite(t)?t:null}
function isCodeSaleOpen(e){const t=codeSaleOpensAt(e);return t==null||Date.now()>=t}
function renderCodeSale(e){const box=document.getElementById('showDates');const title=document.getElementById('eventDatesTitle');const cal=document.getElementById('eventDatesCalBtn');if(cal)cal.hidden=true;if(!box)return;if(!isCodeSaleOpen(e)){if(title)title.textContent='פתיחת המכירה';box.innerHTML=`<div class="code-sale-wait"><p class="code-sale-lead">המכירה למופע זה תיפתח ב־05.01.2027 בשעה 10:00.</p><p class="event-hero-countdown-label">פתיחת המכירה בעוד</p>${fullPresaleClockHtml(e.id,'large',e.saleOpenAt)}</div>`;startFullPresaleTicker();return}if(title)title.textContent='בחירת כרטיסים';box.innerHTML=`<div class="code-sale-buy"><p class="code-sale-lead">הכרטיסים נמכרים לפי כמות, בלי בחירת מושב. לכל כרטיס מונפק קוד כניסה.</p><div class="code-sale-qty"><button type="button" data-code-qty="-1" aria-label="הפחתת כמות">−</button><strong id="codeSaleQty">1</strong><button type="button" data-code-qty="1" aria-label="הוספת כמות">+</button></div><p class="code-sale-price">${e.price} ₪ לכרטיס</p><button type="button" class="btn primary" id="codeSaleAdd">הוספה לסל</button></div>`}
function changeCodeSaleQty(delta){const el=document.getElementById('codeSaleQty');if(!el)return;const next=Math.max(1,Math.min(8,(Number(el.textContent)||1)+delta));el.textContent=String(next)}
function addCodeSaleToCart(){const ev=getEventById(activeEventId);if(!isCodeSale(ev)||!isCodeSaleOpen(ev))return;const qty=Math.max(1,Math.min(8,Number(document.getElementById('codeSaleQty')?.textContent)||1));const img=eventImage(ev);cart=Array.from({length:qty},(_,i)=>({id:Date.now()+i,eventId:ev.id,title:ev.title,image:img,seat:'כרטיס '+(i+1)+' · קוד כניסה',price:Number(ev.price)||0,codeSale:true}));localStorage.setItem('ticketsCartV6',JSON.stringify(cart));startCartHold(false);renderCart();route('cart')}
function rememberCodeOrder(){const items=cart.filter(item=>item.codeSale);if(!items.length){try{sessionStorage.removeItem('ticketsLastCodeOrder')}catch(_){}return}const codes=items.map((item,i)=>({title:item.title,code:'TKT-'+String(240000+i+1)}));try{sessionStorage.setItem('ticketsLastCodeOrder',JSON.stringify({order:'457812',codes}))}catch(_){}}
function renderSuccessCodes(){const box=document.getElementById('successCodes');if(!box)return;let data=null;try{data=JSON.parse(sessionStorage.getItem('ticketsLastCodeOrder')||'null')}catch(_){data=null}if(!data||!Array.isArray(data.codes)||!data.codes.length){box.hidden=true;box.innerHTML='';return}box.hidden=false;box.innerHTML=`<h2>הקודים שרכשתם</h2><ul>${data.codes.map(item=>`<li><span>${item.title}</span><strong dir="ltr">${item.code}</strong></li>`).join('')}</ul>`}
function renderShowDates(){const activeEv=getEventById(activeEventId);const cal=document.getElementById('eventDatesCalBtn');if(cal)cal.hidden=isCodeSale(activeEv);if(isCodeSale(activeEv)){renderCodeSale(activeEv);return}if(activeEv&&activeEv.isFullPresale===true){renderFullPresaleDates(activeEv);return}const saleOpen=Date.now()>=saleOpenAt;const list=buildRegularShowDates();if(getShowDatesQtyMode()==='calendar'){renderShowDatesCalendar(list);if(!saleOpen&&list.some(x=>x.presale))startSaleCountdown();return}const showDatesBox=document.getElementById('showDates');showDatesBox.innerHTML=list.map((x,i)=>{let actionHtml='';if(x.sold)actionHtml=`<button type="button" class="btn secondary">לרשימת המתנה</button>`;else if(x.presale)actionHtml=clockHtml();else if(x.queue)actionHtml=`<button type="button" class="btn primary">בחירת מושבים</button>`;else actionHtml=`<button type="button" class="btn primary">בחירת מושבים</button>`;const cls=x.sold?' sold-out':x.presale?' presale':x.queue?' low-stock':'';const statusCls=x.sold?'sold-out-label':x.presale?'presale-label':x.queue||x.s==='זמינות נמוכה'?'low-stock-label':x.s==='זמינות גבוהה'||x.s==='המכירה נפתחה'||x.s==='זמין'?'high-stock-label':'';const extras=x.action==='waitlist'?` data-waitlist-date="${x.d}" data-waitlist-meta="${x.m}"`:'';return `<div class="show-row is-clickable show-row-enter${cls}" role="button" tabindex="0" data-show-action="${x.action||'seats'}" data-show-date="${String(x.d||'').replace(/"/g,'&quot;')}"${extras} style="--i:${i}">${showRowMainHtml(x)}<span class="${statusCls}">${x.s}</span>${actionHtml}</div>`}).join('');if(!saleOpen&&list.some(x=>x.presale))startSaleCountdown()}
function getActiveShowList(){const e=getEventById(activeEventId);if(e&&e.isFullPresale===true){if(isFullPresaleActive(e))return(e.dates||[]).map(x=>({d:x.d,m:x.m,time:x.time,s:'המכירה טרם נפתחה',presale:true,action:''}));const seed=(e.dates||[]).map(x=>({d:x.d,m:x.m,s:'זמין',action:'seats'}));return expandShowDateSeed(seed,6)}return buildRegularShowDates()}
function showsByDateKey(list){const map=new Map();(list||[]).forEach(x=>{const key=parseShowDateKey(x&&x.d);if(!key||map.has(key))return;map.set(key,x)});return map}
const HEB_CAL_MONTHS=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
let eventCalYear=2026,eventCalMonth=7;
function closeEventDatesCalendar(){const modal=document.getElementById('eventDatesCalendar');if(modal)modal.hidden=true;document.querySelectorAll('#eventHeroCalTrigger,#eventDatesCalBtn,.event-hero-cal-trigger').forEach(el=>el.setAttribute('aria-expanded','false'))}
function renderEventDatesCalendar(){const grid=document.getElementById('eventCalGrid'),monthEl=document.getElementById('eventCalMonth'),prevBtn=document.getElementById('eventCalPrev'),nextBtn=document.getElementById('eventCalNext');if(!grid||!monthEl)return;const showMap=showsByDateKey(getActiveShowList());const keys=[...showMap.keys()].sort();const minKey=keys[0]||null,maxKey=keys[keys.length-1]||null;const y=eventCalYear,m=eventCalMonth;monthEl.textContent=`${HEB_CAL_MONTHS[m]} ${y}`;if(prevBtn){const canPrev=!minKey||`${y}-${String(m+1).padStart(2,'0')}`>minKey.slice(0,7);prevBtn.disabled=!canPrev}if(nextBtn){const canNext=!maxKey||`${y}-${String(m+1).padStart(2,'0')}`<maxKey.slice(0,7);nextBtn.disabled=!canNext}const first=new Date(y,m,1);const startPad=first.getDay();const daysInMonth=new Date(y,m+1,0).getDate();const prevDays=new Date(y,m,0).getDate();const cells=[];for(let i=0;i<startPad;i++){const day=prevDays-startPad+i+1;cells.push(`<span class="event-cal-day is-muted" aria-hidden="true"><span class="event-cal-day-num">${day}</span></span>`)}for(let day=1;day<=daysInMonth;day++){const key=`${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;const show=showMap.get(key);if(show){const level=showAvailLevel(show)||'high';const action=show.action||'';const disabled=!['seats','queue','waitlist'].includes(action);const disCls=disabled?' is-disabled':'';const label=disabled?`מופע ב-${day}/${m+1}`:`מופע ב-${day}/${m+1} — מעבר לבחירת אולם`;cells.push(`<button type="button" class="event-cal-day has-show is-${level}${disCls}" data-date-key="${key}" data-show-action="${action}" ${action==='waitlist'?`data-waitlist-date="${show.d||''}" data-waitlist-meta="${show.m||''}"`:''} ${disabled?'aria-disabled="true" disabled':''} aria-label="${label}"><span class="event-cal-day-num">${day}</span><span class="event-cal-day-dot" aria-hidden="true"></span></button>`)}else{cells.push(`<span class="event-cal-day"><span class="event-cal-day-num">${day}</span></span>`)}}const total=cells.length;const trail=(Math.ceil(total/7)*7)-total;for(let i=1;i<=trail;i++)cells.push(`<span class="event-cal-day is-muted" aria-hidden="true"><span class="event-cal-day-num">${i}</span></span>`);grid.innerHTML=cells.join('')}
function openEventDatesCalendar(){const modal=document.getElementById('eventDatesCalendar');if(!modal)return;const keys=[...showsByDateKey(getActiveShowList()).keys()].sort();if(keys.length){const[y,mo]=keys[0].split('-').map(Number);eventCalYear=y;eventCalMonth=mo-1}else{eventCalYear=2026;eventCalMonth=7}renderEventDatesCalendar();modal.hidden=false;document.querySelectorAll('#eventHeroCalTrigger,#eventDatesCalBtn,.event-hero-cal-trigger').forEach(el=>el.setAttribute('aria-expanded','true'))}
function activateShowFromCalendar(btn){const action=btn.dataset.showAction||'seats';if(btn.dataset.dateKey)setActiveShowDate(btn.dataset.dateKey);else if(btn.dataset.showDate)setActiveShowDate(btn.dataset.showDate);closeEventDatesCalendar();if(action==='seats'){route('seats');return}if(action==='queue'){openQueue();return}if(action==='waitlist'){openWaitlist(btn);return}if(action==='presale-interest'){openPresaleInterestEvent();return}}
function isEventCalTrigger(el){if(!el||el.nodeType!==1)return false;return !!(el.id==='eventHeroCalTrigger'||el.id==='eventDatesCalBtn'||el.classList?.contains('event-hero-cal-trigger')||el.classList?.contains('event-dates-cal-btn'))}
function findEventCalTrigger(e){const t=e.target;if(t&&typeof t.closest==='function'){const hit=t.closest('#eventHeroCalTrigger,#eventDatesCalBtn,.event-hero-cal-trigger,.event-dates-cal-btn');if(hit)return hit}const path=typeof e.composedPath==='function'?e.composedPath():[];for(const el of path){if(isEventCalTrigger(el))return el;if(el&&el.nodeType===1&&typeof el.closest==='function'){const hit=el.closest('#eventHeroCalTrigger,#eventDatesCalBtn,.event-hero-cal-trigger,.event-dates-cal-btn');if(hit)return hit}}return null}
function toggleEventDatesCalendar(e){const modal=document.getElementById('eventDatesCalendar');if(!modal)return;if(e){e.preventDefault();e.stopPropagation()}if(modal.hidden)openEventDatesCalendar();else closeEventDatesCalendar()}
(function initEventDatesCalendar(){const modal=document.getElementById('eventDatesCalendar');if(!modal)return;document.addEventListener('click',e=>{const trigger=findEventCalTrigger(e);if(trigger){toggleEventDatesCalendar(e);return}if(e.target.closest('#eventCalClose')){closeEventDatesCalendar();return}if(e.target===modal){closeEventDatesCalendar();return}const day=e.target.closest('#eventCalGrid .event-cal-day.has-show:not([disabled])');if(day){e.preventDefault();activateShowFromCalendar(day);return}if(e.target.closest('#eventCalPrev')){e.preventDefault();eventCalMonth-=1;if(eventCalMonth<0){eventCalMonth=11;eventCalYear-=1}renderEventDatesCalendar();return}if(e.target.closest('#eventCalNext')){e.preventDefault();eventCalMonth+=1;if(eventCalMonth>11){eventCalMonth=0;eventCalYear+=1}renderEventDatesCalendar();return}},true);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden){closeEventDatesCalendar()}})})();
function openWaitlist(btn){const ev=getEventById(activeEventId);const title=ev&&ev.title?ev.title:'עידן רייכל';document.getElementById('waitlistShowName').textContent=title;document.getElementById('waitlistShowDate').textContent=[btn?.dataset.waitlistDate,btn?.dataset.waitlistMeta].filter(Boolean).join(' · ');const thumb=document.querySelector('#waitlistModal .waitlist-thumb');if(thumb){thumb.style.backgroundImage=`url('${eventImage(ev||{id:activeEventId||1})}')`;thumb.setAttribute('aria-label',title);thumb.removeAttribute('aria-hidden')}document.getElementById('waitlistModal').hidden=false}
function closeWaitlist(){document.getElementById('waitlistModal').hidden=true}
function openQueue(){const overlay=document.getElementById('queueOverlay'),placeEl=document.getElementById('queuePlace'),bar=document.getElementById('queueBarFill');let place=128+Math.floor(Math.random()*40);overlay.hidden=false;placeEl.textContent=place;bar.style.width=Math.max(6,100-place/1.8)+'%';clearInterval(queueTimer);queueTimer=setInterval(()=>{place=Math.max(0,place-Math.floor(3+Math.random()*7));placeEl.textContent=place;bar.style.width=Math.min(100,Math.max(8,100-place/1.8))+'%';if(place<=0){clearInterval(queueTimer);queueTimer=null;overlay.hidden=true;route('seats')}},700)}
function skipQueueToSeats(){const overlay=document.getElementById('queueOverlay');if(!overlay||overlay.hidden)return;clearInterval(queueTimer);queueTimer=null;overlay.hidden=true;route('seats')}
function cartThumbHtml(item){const src=item.image||eventImage({id:item.eventId||activeEventId||1});return `<div class="cart-thumb" role="img" aria-label="${item.title||''}" style="background-image:url('${src}')"></div>`}
const CART_HOLD_MS=10*60*1000;
const CART_HOLD_KEY='ticketsCartHoldEndsV6';
let cartHoldTimerId=null;

function formatCartHold(ms){
  const s=Math.max(0,Math.ceil(ms/1000));
  const m=Math.floor(s/60),sec=s%60;
  return String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');
}

function getCartHoldEnds(){
  const raw=sessionStorage.getItem(CART_HOLD_KEY);
  const n=Number(raw);
  return Number.isFinite(n)&&n>0?n:0;
}

function selectedSeatsCount(){
  return document.querySelectorAll('#hallCanvas .seat.selected, .seat.selected').length;
}

function startCartHold(reset){
  const now=Date.now();
  let ends=getCartHoldEnds();
  if(reset||!ends||ends<=now){
    ends=now+CART_HOLD_MS;
    sessionStorage.setItem(CART_HOLD_KEY,String(ends));
  }
  if(cartHoldTimerId)clearInterval(cartHoldTimerId);
  cartHoldTimerId=setInterval(tickCartHold,250);
  tickCartHold();
}

function clearCartHold(){
  sessionStorage.removeItem(CART_HOLD_KEY);
  if(cartHoldTimerId){clearInterval(cartHoldTimerId);cartHoldTimerId=null}
}

function expireCartHold(){
  clearCartHold();
  cart=[];
  localStorage.setItem('ticketsCartV6',JSON.stringify(cart));
  discount=0;
  document.querySelectorAll('#hallCanvas .seat.selected, .seat.selected').forEach(s=>s.classList.remove('selected'));
  if(typeof window.updateSeatSummary==='function')window.updateSeatSummary();
  renderCart();
  if(typeof toast==='function')toast('הזמן לסיום ההזמנה נגמר. המושבים שוחררו.');
}

function syncHoldVisibility(){
  const active=getCartHoldEnds()>Date.now();
  const hasSeats=selectedSeatsCount()>0;
  const hasCart=cart.length>0;
  const seatsTimer=document.getElementById('seatsHoldTimer');
  const cartTimer=document.getElementById('cartHoldTimer');
  if(seatsTimer)seatsTimer.hidden=!(hasSeats&&active);
  if(cartTimer)cartTimer.hidden=!(hasCart&&active);
}

function syncHoldUrgency(remainingMs){
  let level='ok';
  if(remainingMs<=3*60*1000)level='urgent';
  else if(remainingMs<=6*60*1000)level='warn';
  document.querySelectorAll('.cart-hold-timer').forEach(el=>{
    el.classList.toggle('is-hold-ok',level==='ok');
    el.classList.toggle('is-hold-warn',level==='warn');
    el.classList.toggle('is-hold-urgent',level==='urgent');
  });
}

function tickCartHold(){
  const ends=getCartHoldEnds();
  const remaining=ends-Date.now();
  const hasSeats=selectedSeatsCount()>0;
  const hasCart=cart.length>0;
  if(!ends){
    syncHoldVisibility();
    return;
  }
  if(remaining<=0){
    document.querySelectorAll('.cart-hold-countdown').forEach(el=>{el.textContent='00:00'});
    syncHoldUrgency(0);
    expireCartHold();
    return;
  }
  if(!hasSeats&&!hasCart){
    clearCartHold();
    syncHoldVisibility();
    return;
  }
  const text=formatCartHold(remaining);
  document.querySelectorAll('.cart-hold-countdown').forEach(el=>{el.textContent=text});
  syncHoldUrgency(remaining);
  syncHoldVisibility();
}

function syncCartHoldBanner(){
  if(!cart.length){
    syncHoldVisibility();
    if(!selectedSeatsCount())clearCartHold();
    return;
  }
  if(getCartHoldEnds()>Date.now()){
    if(!cartHoldTimerId)startCartHold(false);
    else tickCartHold();
  }else if(getCartHoldEnds()){
    expireCartHold();
  }else{
    startCartHold(true);
  }
}

window.syncSeatHoldTimer=function syncSeatHoldTimer(hasSelection){
  if(hasSelection){
    startCartHold(false);
  }else{
    tickCartHold();
  }
};

function renderCart(){const subtotal=cart.reduce((s,i)=>s+i.price,0),fees=cart.length*5,total=Math.max(0,subtotal+fees-discount),discountText=discount?'-'+discount+' ₪':'0 ₪',itemsHtml=cart.length?cart.map(item=>`<div class="cart-item">${cartThumbHtml(item)}<div><strong>${item.title}</strong><div class="meta">${item.seat}</div><button class="remove-btn" data-remove-cart="${item.id}"><img src="assets/icons/trash.svg" alt=""> הסרה</button></div><strong>${item.price} ₪</strong></div>`).join(''):'<p>הסל ריק.</p>';const cartItems=document.getElementById('cartItems');if(cartItems)cartItems.innerHTML=itemsHtml;const detailsItems=document.getElementById('detailsCartItems');if(detailsItems)detailsItems.innerHTML=itemsHtml;const set=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val};set('cartSubtotal',subtotal+' ₪');set('detailsSubtotal',subtotal+' ₪');set('feesTotal',fees+' ₪');set('detailsFeesTotal',fees+' ₪');set('discountTotal',discountText);set('detailsDiscountTotal',discountText);set('cartTotal',total+' ₪');set('detailsTotal',total+' ₪');document.querySelectorAll('.dynamic-total').forEach(x=>x.textContent=total+' ₪');document.getElementById('cartHeaderCount').textContent=cart.length;document.getElementById('cartHeaderCount').classList.toggle('hidden',cart.length===0);document.querySelector('.header-cart-wrap')?.classList.toggle('is-empty',cart.length===0);const preview=document.getElementById('cartPreviewList');if(preview)preview.innerHTML=cart.length?cart.map(item=>`<div class="cart-preview-item">${cartThumbHtml(item)}<div><strong>${item.title}</strong><div class="meta">${item.seat}</div><button class="remove-btn" data-remove-cart="${item.id}"><img src="assets/icons/trash.svg" alt=""> הסרה</button></div><strong>${item.price} ₪</strong></div>`).join(''):'<p class="cart-preview-empty">הסל ריק.</p>';syncCartHoldBanner()}
function counts(){favorites=normalizeFavorites(favorites);const n=favorites.length;const btn=document.getElementById('favoritesHeaderBtn');document.getElementById('favoritesHeaderCount').textContent=n;if(btn)btn.classList.toggle('hidden',n===0);localStorage.setItem('ticketsFavorites',JSON.stringify(favorites))}
function initSeats(){const map=document.getElementById('seatMap');if(!map||map.children.length)return;const cols=12;for(let i=1;i<=96;i++){const b=document.createElement('button');b.type='button';b.className='seat';const row=Math.ceil(i/cols),col=((i-1)%cols)+1,block=col<=4?'A':col<=8?'B':'C';b.dataset.seat=String(i);b.dataset.row=String(row);b.dataset.block=block;b.dataset.price='229';b.dataset.tooltip=`גוש ${block}\nשורה ${row}\nמושב ${i}\n229 ₪`;b.setAttribute('aria-label',`גוש ${block}, שורה ${row}, מושב ${i}, 229 שקלים`);if(i%11===0||i%17===0){b.classList.add('taken');b.disabled=true}if(i%13===0)b.classList.add('accessible');map.appendChild(b)}}
function updateSeatSummary(){const sel=[...document.querySelectorAll('.seat.selected')];const summaryPanel=document.getElementById('seatsSummary');if(summaryPanel)summaryPanel.classList.toggle('is-open',sel.length>0);const box=document.getElementById('selectedSeats'),empty=document.getElementById('selectedSeatsEmpty'),showName=document.getElementById('seatsShowName'),btn=document.getElementById('toCart'),total=document.getElementById('seatTotal');if(sel.length){if(empty)empty.hidden=true;if(box){box.hidden=false;box.innerHTML=sel.map(el=>`<div class="selected-seat-row"><div class="selected-seat-lines"><span>${(function(b){b=String(b||'A');if(b.startsWith('גוש')||b==='אורקסטרה'||b==='נגיש')return b;return 'גוש '+b})(el.dataset.block)}</span><span>שורה ${el.dataset.row||'-'}</span><strong>מושב ${el.dataset.seat}</strong></div><strong class="selected-seat-price">${el.dataset.price||229} ₪</strong></div>`).join('')}if(showName)showName.hidden=false}else{if(empty)empty.hidden=false;if(box){box.hidden=true;box.innerHTML=''}if(showName)showName.hidden=true}const sum=sel.reduce((s,el)=>s+Number(el.dataset.price||229),0);if(total)total.textContent=sum+' ₪';if(btn){btn.disabled=!sel.length;btn.textContent=sel.length?'המשך לרכישה':'לא בחרת מושב עדיין'}}
function isCoverflowDesktop(){return window.matchMedia('(min-width:961px)').matches}
function initCoverflowCarousels(){document.querySelectorAll('.popular-coverflow-carousel').forEach(track=>{const shell=track.closest('.carousel-shell');if(!shell)return;const cards=[...track.querySelectorAll('.event-card')];if(!cards.length)return;if(track._coverflow){track._coverflow.refresh();return}const n=cards.length;let active=Math.min(Math.max(0,Math.floor((n-1)/2)),n-1);const maxSide=3;let moveTimer=null;const MOVE_MS=650;function setMoving(on){track.classList.toggle('is-moving',!!on);track.classList.toggle('dragging',!!on);if(!on)return;clearTimeout(moveTimer);moveTimer=setTimeout(()=>{track.classList.remove('is-moving','dragging')},MOVE_MS)}function wrapIndex(i){return((i%n)+n)%n}function circularOffset(i){let offset=i-active;if(offset>n/2)offset-=n;if(offset<-n/2)offset+=n;return offset}function layout(){if(!isCoverflowDesktop()){track.classList.remove('is-coverflow-active','is-moving','dragging');cards.forEach(c=>{c.style.transform='';c.style.zIndex='';c.style.opacity='';c.style.pointerEvents='';c.classList.remove('is-coverflow-center')});syncCarouselArrows(shell);return}track.classList.add('is-coverflow-active');cards.forEach((card,i)=>{const offset=circularOffset(i);const abs=Math.abs(offset);const scale=Math.max(0.7,1-abs*0.1);const x=offset*172;const z=-abs*90;const rotY=offset*-10;card.style.transform=`translate(-50%,-50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`;card.style.zIndex=String(200-abs);card.style.opacity=abs>maxSide?'0':String(Math.max(0.35,1-abs*0.12));card.style.pointerEvents=abs>maxSide?'none':'auto';card.classList.toggle('is-coverflow-center',offset===0)});const prev=shell.querySelector('[data-carousel-prev]'),next=shell.querySelector('[data-carousel-next]');if(prev){prev.disabled=false;prev.setAttribute('aria-disabled','false')}if(next){next.disabled=false;next.setAttribute('aria-disabled','false')}}function goTo(i){const next=wrapIndex(i);if(next===active)return;stopEventVideos(shell);active=next;setMoving(true);layout()}function go(delta){goTo(active+delta)}const prev=shell.querySelector('[data-carousel-prev]'),next=shell.querySelector('[data-carousel-next]');prev?.addEventListener('click',e=>{if(!isCoverflowDesktop())return;e.preventDefault();e.stopPropagation();go(-1)});next?.addEventListener('click',e=>{if(!isCoverflowDesktop())return;e.preventDefault();e.stopPropagation();go(1)});cards.forEach((card,i)=>{card.addEventListener('click',e=>{if(!isCoverflowDesktop())return;if(circularOffset(i)===0)return;if(e.target.closest('button,a'))return;e.preventDefault();e.stopPropagation();goTo(i)},true)});let dragging=false,startX=0,moved=false;track.addEventListener('pointerdown',e=>{if(!isCoverflowDesktop())return;if(e.pointerType==='touch')return;if(e.button!==0)return;if(e.target.closest('button,a,input'))return;dragging=true;moved=false;startX=e.clientX;clearTimeout(moveTimer);track.classList.add('dragging','is-moving');try{track.setPointerCapture(e.pointerId)}catch(_){}});track.addEventListener('pointermove',e=>{if(!dragging||!isCoverflowDesktop())return;if(Math.abs(e.clientX-startX)>8){if(!moved)stopEventVideos(shell);moved=true}});track.addEventListener('pointerup',e=>{if(!dragging)return;dragging=false;if(!isCoverflowDesktop()){track.classList.remove('dragging','is-moving');return}const dx=e.clientX-startX;if(Math.abs(dx)>40){go(dx>0?-1:1)}else{setMoving(true)}moved=false});track.addEventListener('pointercancel',()=>{dragging=false;setMoving(true)});window.addEventListener('resize',layout);layout();track._coverflow={refresh:layout,go,goTo}})}
function initCarousels(){initCoverflowCarousels();document.querySelectorAll('.carousel-shell').forEach(shell=>{const track=shell.querySelector('.event-carousel');if(!track||track.dataset.dragBound)return;track.dataset.dragBound='1';const prev=shell.querySelector('[data-carousel-prev]'),next=shell.querySelector('[data-carousel-next]');prev?.addEventListener('click',()=>{if(track.classList.contains('is-coverflow-active'))return;if(prev.disabled)return;stopEventVideos(shell);track.scrollBy({left:track.clientWidth*.8,behavior:'smooth'})});next?.addEventListener('click',()=>{if(track.classList.contains('is-coverflow-active'))return;if(next.disabled)return;stopEventVideos(shell);track.scrollBy({left:-track.clientWidth*.8,behavior:'smooth'})});let lastScrollLeft=track.scrollLeft;const sync=()=>{if(track.classList.contains('is-coverflow-active'))return;syncCarouselArrows(shell)};track.addEventListener('scroll',()=>{if(track.classList.contains('is-coverflow-active'))return;const sl=track.scrollLeft;if(Math.abs(sl-lastScrollLeft)>16)stopEventVideos(shell);lastScrollLeft=sl;sync()},{passive:true});window.addEventListener('resize',sync);requestAnimationFrame(sync);let dragging=false,startX=0,scrollStart=0,moved=false;const endDrag=()=>{if(!dragging)return;dragging=false;track.classList.remove('dragging');sync()};track.addEventListener('pointerdown',e=>{if(track.classList.contains('is-coverflow-active'))return;if(e.pointerType==='touch')return;if(e.button!==0)return;if(e.target.closest('button,a,input,select,textarea'))return;dragging=true;moved=false;startX=e.clientX;scrollStart=track.scrollLeft;track.classList.add('dragging');try{track.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});track.addEventListener('pointermove',e=>{if(!dragging||track.classList.contains('is-coverflow-active'))return;const dx=e.clientX-startX;if(Math.abs(dx)>5){if(!moved)stopEventVideos(shell);moved=true}track.scrollLeft=scrollStart-dx});track.addEventListener('pointerup',endDrag);track.addEventListener('pointercancel',endDrag);track.addEventListener('click',e=>{if(track.classList.contains('is-coverflow-active'))return;if(!moved)return;e.preventDefault();e.stopPropagation();moved=false},true)})}
(function(){const mq=window.matchMedia('(min-width:961px)');const onChange=()=>{renderHome();setTimeout(initCarousels,0)};if(mq.addEventListener)mq.addEventListener('change',onChange);else if(mq.addListener)mq.addListener(onChange)})();
function renderAll(){renderHome();renderEvents();renderRelated();renderFavorites();renderTickets();renderShowDates();syncEventHeroBlurb(getEventById(activeEventId));if(cart.length)startCartHold(false);renderCart();counts();startFullPresaleTicker();setTimeout(initCarousels,0)}
document.addEventListener('tickets:cardLayout',()=>{renderHome();renderEvents();setTimeout(initCarousels,0)});
document.addEventListener('tickets:palette',()=>{renderHome();setTimeout(initCarousels,0)});
document.addEventListener('tickets:popularBokeh',()=>{renderHome();setTimeout(initCarousels,0)});
document.addEventListener('tickets:showDatesQty',()=>{showCalendarCursor=null;renderShowDates()});
document.addEventListener('click',e=>{const calNav=e.target.closest('#showDates [data-cal-nav]');if(calNav){const dir=Number(calNav.dataset.calNav)||0;if(!showCalendarCursor)showCalendarCursor={y:2026,m:7};let y=showCalendarCursor.y,m=showCalendarCursor.m+dir;while(m<0){m+=12;y--}while(m>11){m-=12;y++}showCalendarCursor={y,m};renderShowDates();return}const videoFs=e.target.closest('.event-video-fs');if(videoFs){e.preventDefault();e.stopPropagation();const box=videoFs.closest('.event-video-embed');if(!box)return;const docFs=document.fullscreenElement||document.webkitFullscreenElement;if(docFs){(document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen).call(document);return}const req=box.requestFullscreen||box.webkitRequestFullscreen||box.msRequestFullscreen;if(req){try{const r=req.call(box);if(r&&typeof r.catch==='function')r.catch(()=>{})}catch(_){ }return}const iframe=box.querySelector('iframe');if(iframe&&iframe.webkitEnterFullscreen){try{iframe.webkitEnterFullscreen()}catch(_){}}return}const videoFacade=e.target.closest('.event-video-facade[data-youtube-id]');if(videoFacade){e.preventDefault();e.stopPropagation();const id=videoFacade.dataset.youtubeId;if(!id)return;const embed=document.createElement('div');embed.className='event-video-embed';embed.dataset.youtubeId=id;embed.innerHTML=`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&fs=1&enablejsapi=1" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen loading="eager"></iframe><button type="button" class="event-video-fs" aria-label="מסך מלא" title="מסך מלא"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg></button>`;videoFacade.replaceWith(embed);return}const showRow=e.target.closest('#showDates .show-row[data-show-action], #showDates .show-cal-cell.is-event[data-show-action]');if(showRow){const action=showRow.dataset.showAction;if(showRow.dataset.showDate)setActiveShowDate(showRow.dataset.showDate);if(action==='seats'){route('seats');return}if(action==='queue'){openQueue();return}if(action==='waitlist'){openWaitlist(showRow);return}if(action==='presale-interest'){openPresaleInterestEvent();return}return}const open=e.target.closest('[data-open-event]');if(open){if(e.target.closest('[data-favorite-id]'))return;const id=Number(open.dataset.openEvent);activeEventId=Number.isFinite(id)?id:1;try{sessionStorage.setItem('ticketsActiveEventId',String(activeEventId))}catch(_){}const ev=getEventById(activeEventId);if(ev){syncEventPage(ev)}else{activeEventId=1;syncEventPage(null)}route('event/dates');renderShowDates();renderRelated();startFullPresaleTicker();return}const fav=e.target.closest('[data-favorite-id]');if(fav){const id=Number(fav.dataset.favoriteId);favorites=normalizeFavorites(favorites.includes(id)?favorites.filter(x=>x!==id):favorites.concat(id));localStorage.setItem('ticketsFavorites',JSON.stringify(favorites));renderAll();toast('המועדפים עודכנו');return}const seat=e.target.closest('.seat');if(seat&&!seat.classList.contains('taken')){seat.classList.toggle('selected');(window.updateSeatSummary||updateSeatSummary)();return}const remove=e.target.closest('[data-remove-cart]');if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.removeCart));localStorage.setItem('ticketsCartV6',JSON.stringify(cart));renderCart();return}const account=e.target.closest('[data-account-tab]');if(account){route('account/'+account.dataset.accountTab);return}const tab=e.target.closest('.event-tab');if(tab){route('event/'+tab.dataset.tab);return}const waitlistBtn=e.target.closest('[data-waitlist]');if(waitlistBtn){openWaitlist(waitlistBtn);return}const queueBtn=e.target.closest('[data-enter-queue]');if(queueBtn){openQueue();return}const subEl=e.target.closest('[data-subcategory]');if(subEl){e.preventDefault();openSubcategory(subEl.dataset.subcategory);return}const codeQty=e.target.closest('[data-code-qty]');if(codeQty){changeCodeSaleQty(Number(codeQty.dataset.codeQty)||0);return}if(e.target.closest('#codeSaleAdd')){addCodeSaleToCart();return}const catEl=e.target.closest('[data-category]');if(catEl){e.preventDefault();openCategory(catEl.dataset.category);return}const authSwitch=e.target.closest('[data-auth-switch]');if(authSwitch){e.preventDefault();setLoginAuthMode(authSwitch.dataset.authSwitch);return}const routeEl=e.target.closest('[data-route]');if(routeEl){e.preventDefault();if(routeEl.dataset.route==='seats'){const row=routeEl.closest('.show-row[data-show-date]');if(row&&row.dataset.showDate)setActiveShowDate(row.dataset.showDate);else if(!activeShowDateLabel){const ev=getEventById(activeEventId);if(ev&&ev.date)setActiveShowDate(ev.date)}}if(routeEl.dataset.route==='events'||routeEl.dataset.route==='events/'){clearEventsSearch();eventsCategoryFilter='all';eventsSubcategoryFilter='';eventsShown=12;syncEventsPageHeader();renderEvents()}route(routeEl.dataset.route);return}if(e.target.closest('[data-logout]')){toast('התנתקתם בהצלחה');return}if(e.target.closest('#whatsappJoin'))toast('נפתחה בקשת הצטרפות לקבוצה');if(e.target.id==='orderDetails')toast('פרטי ההזמנה נפתחו')});
document.getElementById('toCart').addEventListener('click',()=>{const seats=[...document.querySelectorAll('.seat.selected')];if(!seats.length)return;if(typeof window.hasOrphanEmptySeat==='function'&&window.hasOrphanEmptySeat()){toast('הבחירה אינה אפשרית\nלא ניתן להשאיר מושב יחיד ריק');return}const ev=getEventById(activeEventId);const title=ev&&ev.title?ev.title:'עידן רייכל';const img=eventImage(ev||{id:activeEventId||1});cart=seats.map((el,i)=>({id:Date.now()+i,eventId:Number(activeEventId)||1,title,image:img,seat:`${(function(b){b=String(b||'A');if(b.startsWith('גוש')||b==='אורקסטרה'||b==='נגיש')return b;return 'גוש '+b})(el.dataset.block)} · שורה ${el.dataset.row||(4+i)} · מושב ${el.dataset.col||el.dataset.seat}`,price:Number(el.dataset.price||229)}));localStorage.setItem('ticketsCartV6',JSON.stringify(cart));startCartHold(false);renderCart();if(typeof window.releaseSeatsSummaryScrollLock==='function')window.releaseSeatsSummaryScrollLock(0);route('cart')});
document.getElementById('applyCoupon').addEventListener('click',()=>{const code=document.getElementById('couponInput').value.trim();discount=code?Math.round(cart.reduce((s,i)=>s+i.price,0)*.1):0;renderCart();toast(code?'הקופון הוחל בהצלחה':'יש להזין קוד קופון')});
document.getElementById('detailsForm').addEventListener('submit',e=>{e.preventDefault();route('payment')});document.getElementById('paymentForm').addEventListener('submit',e=>{e.preventDefault();rememberCodeOrder();route('success')});document.getElementById('profileForm').addEventListener('submit',e=>{e.preventDefault();toast('הפרטים נשמרו')});document.querySelectorAll('.newsletter-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();toast('נרשמתם לניוזלטר')}));document.getElementById('homeSearch').addEventListener('submit',e=>{e.preventDefault();applyHomeSearch()});
(function initDateRange(){const display=document.getElementById('dateRangeDisplay'),panel=document.getElementById('dateRangePanel'),from=document.getElementById('dateFrom'),to=document.getElementById('dateTo');if(!display||!panel||!from||!to)return;const labels={any:'בכל תאריך',today:'היום',weekend:'סוף השבוע',month:'החודש'};const fmt=v=>{if(!v)return'';const[y,m,d]=v.split('-');return`${d}.${m}.${y}`};const syncPlaceholders=()=>{from.closest('.date-from-field').classList.toggle('is-empty',!from.value);to.closest('.date-to-field').classList.toggle('is-empty',!to.value)};const syncRange=()=>{syncPlaceholders();if(from.value&&to.value){if(from.value>to.value){[from.value,to.value]=[to.value,from.value];syncPlaceholders()}display.textContent=`${fmt(from.value)} – ${fmt(to.value)}`;panel.querySelectorAll('.date-preset').forEach(b=>b.classList.remove('active'))}};const isMobileDatePanel=()=>{try{return window.matchMedia('(max-width:900px)').matches}catch(_){return false}};
const panelHome=panel.parentNode;let datePlacing=false;let dateScrollTimer=0;
const clearDatePanelPos=()=>{panel.style.top='';panel.style.left='';panel.style.width='';panel.style.maxWidth='';panel.style.right='';panel.style.position='';panel.classList.remove('is-portaled');if(panelHome&&panel.parentNode!==panelHome)panelHome.appendChild(panel)};
window.ticketsClearDatePanelPos=clearDatePanelPos;
const placeDatePanel=()=>{if(panel.hidden||datePlacing)return;if(!isMobileDatePanel()){clearDatePanelPos();return}datePlacing=true;try{const anchor=display.closest('.date-search-field')||display;const r=anchor.getBoundingClientRect();const gap=8;const margin=12;const maxW=Math.max(200,window.innerWidth-margin*2);const width=Math.min(290,maxW);/* Fixed 290px; open to the right, keep fully on-screen */let left=r.right-width;if(left<margin)left=margin;if(left+width>window.innerWidth-margin)left=Math.max(margin,window.innerWidth-margin-width);if(panel.parentNode!==document.body)document.body.appendChild(panel);panel.classList.add('is-portaled');const nextW=Math.round(width)+'px';const nextL=Math.round(left)+'px';let top=Math.round(r.bottom+gap);const ph=panel.offsetHeight||0;if(ph&&top+ph>window.innerHeight-margin){const above=Math.round(r.top-ph-gap);if(above>=margin)top=above;else top=Math.max(margin,window.innerHeight-ph-margin)}const nextT=top+'px';if(panel.style.top===nextT&&panel.style.left===nextL&&panel.style.width===nextW)return;panel.style.position='fixed';panel.style.zIndex='420';panel.style.boxSizing='border-box';panel.style.width=nextW;panel.style.maxWidth=maxW+'px';panel.style.left=nextL;panel.style.right='auto';panel.style.top=nextT}finally{requestAnimationFrame(()=>{datePlacing=false})}};
display.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const open=panel.hidden;panel.hidden=!open;display.setAttribute('aria-expanded',String(open));if(open){document.querySelectorAll('.search-select-panel').forEach(p=>{p.hidden=true});requestAnimationFrame(()=>placeDatePanel())}else{clearDatePanelPos()}});
window.addEventListener('resize',()=>{if(!panel.hidden)placeDatePanel()},{passive:true});
window.addEventListener('scroll',()=>{if(panel.hidden||datePlacing)return;window.clearTimeout(dateScrollTimer);dateScrollTimer=window.setTimeout(placeDatePanel,50)},{passive:true});panel.querySelectorAll('.date-preset').forEach(btn=>btn.addEventListener('click',()=>{const wasActive=btn.classList.contains('active');from.value='';to.value='';syncPlaceholders();if(wasActive){btn.classList.remove('active');display.textContent=labels.any;panel.querySelectorAll('.date-preset').forEach(b=>b.classList.remove('active'))}else{display.textContent=labels[btn.dataset.preset]||btn.textContent;panel.querySelectorAll('.date-preset').forEach(b=>b.classList.toggle('active',b===btn))}panel.hidden=true;display.setAttribute('aria-expanded','false');clearDatePanelPos();if(typeof window.ticketsSyncSearchFilterIcons==='function')window.ticketsSyncSearchFilterIcons()}));from.addEventListener('change',syncRange);from.addEventListener('input',syncPlaceholders);to.addEventListener('change',()=>{syncRange();if(from.value&&to.value){panel.hidden=true;display.setAttribute('aria-expanded','false');clearDatePanelPos()}});to.addEventListener('input',syncPlaceholders);syncPlaceholders();document.addEventListener('click',e=>{if(e.target.closest('.date-search-field')||e.target.closest('#dateRangePanel'))return;if(panel.hidden)return;panel.hidden=true;display.setAttribute('aria-expanded','false');clearDatePanelPos()})})();
(function initSearchFilterIcons(){
  const form=document.getElementById('homeSearch');
  if(!form)return;
  const loc=document.getElementById('searchLocation');
  const cat=document.getElementById('searchCategory');
  const display=document.getElementById('dateRangeDisplay');
  const dateField=form.querySelector('.date-search-field');
  const locField=loc&&loc.closest('.search-field');
  const catField=cat&&cat.closest('.search-field');
  const defaultDate='בכל תאריך';
  const defaultLoc=(loc&&loc.options[0]&&loc.options[0].textContent)||'כל הארץ';
  const defaultCat=(cat&&cat.options[0]&&cat.options[0].textContent)||'כל הקטגוריות';
  function sync(){
    if(locField&&loc){
      const v=(loc.options[loc.selectedIndex]&&loc.options[loc.selectedIndex].textContent||loc.value||'').trim();
      locField.classList.toggle('is-active',!!v&&v!==defaultLoc);
    }
    if(catField&&cat){
      const v=(cat.options[cat.selectedIndex]&&cat.options[cat.selectedIndex].textContent||cat.value||'').trim();
      catField.classList.toggle('is-active',!!v&&v!==defaultCat);
    }
    if(dateField&&display){
      const v=(display.textContent||'').trim();
      dateField.classList.toggle('is-active',!!v&&v!==defaultDate);
    }
  }
  loc&&loc.addEventListener('change',sync);
  cat&&cat.addEventListener('change',sync);
  // date presets / custom updates rewrite display text — observe + hook clicks
  if(display){
    const mo=new MutationObserver(sync);
    mo.observe(display,{characterData:true,childList:true,subtree:true});
  }
  form.querySelectorAll('.date-preset').forEach(btn=>btn.addEventListener('click',()=>setTimeout(sync,0)));
  const from=document.getElementById('dateFrom'),to=document.getElementById('dateTo');
  from&&from.addEventListener('change',()=>setTimeout(sync,0));
  to&&to.addEventListener('change',()=>setTimeout(sync,0));
  sync();
  window.ticketsSyncSearchFilterIcons=sync;
})();

document.addEventListener('keydown',e=>{const showRow=e.target.closest('#showDates .show-row[data-show-action]');if(showRow&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showRow.click();return}const card=e.target.closest('.event-card[data-open-event]');if(!card||e.target.closest('button,a,input,select,textarea'))return;if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const btn=card.querySelector('button[data-open-event]');if(btn)btn.click();else card.click();});
document.getElementById('waitlistClose').addEventListener('click',closeWaitlist);
document.getElementById('waitlistModal').addEventListener('click',e=>{if(e.target.id==='waitlistModal')closeWaitlist()});
document.getElementById('queueOverlay')?.addEventListener('click',e=>{if(e.target.id==='queueOverlay')skipQueueToSeats()});
document.getElementById('eventInterestForm')?.addEventListener('submit',e=>{e.preventDefault();e.target.reset();toast('פרטיכם התקבלו — נעדכן אתכם לקראת פתיחת המכירה')});
document.getElementById('contactForm')?.addEventListener('submit',e=>{e.preventDefault();e.target.reset();toast('פנייתכם התקבלה — נחזור אליכם בהקדם')});

document.querySelector('#faq .faq-accordion')?.addEventListener('toggle',e=>{
  const item=e.target;
  if(!(item instanceof HTMLDetailsElement)||!item.open)return;
  item.parentElement.querySelectorAll('details.faq-item[open]').forEach(d=>{if(d!==item)d.open=false});
},true);
document.querySelectorAll('#contact .contact-info-card').forEach(card=>{card.addEventListener('pointerenter',()=>{const icon=card.querySelector('lord-icon');if(!icon)return;try{if(icon.playerInstance){icon.playerInstance.playFromBeginning()}else if(typeof icon.play==='function'){icon.play()}}catch(_){}})});
document.getElementById('waitlistForm').addEventListener('submit',e=>{e.preventDefault();closeWaitlist();toast('נרשמתם לרשימת ההמתנה')});
document.getElementById('eventsDateFilters')?.addEventListener('click',e=>{const chip=e.target.closest('[data-events-range]');if(!chip)return;setEventsRangeFilter(chip.dataset.eventsRange)});
document.getElementById('loadMoreEvents').addEventListener('click',loadMoreEvents);
document.getElementById('loadAllEvents').addEventListener('click',loadAllEvents);
document.getElementById('footerBackTop')?.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'})});
window.initSeats=window.initSeats||initSeats;window.updateSeatSummary=window.updateSeatSummary||updateSeatSummary;renderAll();initEventPosterSlider();syncEventPosters(getEventById(activeEventId));(window.initSeats)();(window.updateSeatSummary)();if('scrollRestoration' in history)history.scrollRestoration='manual';route(location.hash.replace('#','')||'home',true);lockHomeScrollTop();document.fonts?.ready?.then(lockHomeScrollTop);window.addEventListener('load',lockHomeScrollTop);const onHashRoute=()=>{route(location.hash.replace('#','')||'home',true);lockHomeScrollTop()};window.addEventListener('hashchange',onHashRoute);window.addEventListener('popstate',onHashRoute);
(function initMegaMenuCloseOnNavigate(){
  const item=document.querySelector('.nav-item.has-mega');
  const menu=item&&item.querySelector('.mega-menu');
  const trigger=item&&item.querySelector('.nav-trigger');
  if(!item||!menu)return;
  const close=()=>{
    item.classList.add('is-mega-closed');
    if(trigger)trigger.setAttribute('aria-expanded','false');
    const ae=document.activeElement;
    if(ae&&item.contains(ae)&&typeof ae.blur==='function')ae.blur();
  };
  const arm=()=>item.classList.remove('is-mega-closed');
  menu.addEventListener('click',e=>{
    if(e.target.closest('a,[data-route]'))close();
  });
  item.addEventListener('pointerleave',e=>{
    if(e.relatedTarget&&item.contains(e.relatedTarget))return;
    arm();
  });
})();
(function initMobileNav(){
  const toggle=document.querySelector('.nav-toggle');
  const panel=document.getElementById('mobileNav');
  if(!toggle||!panel)return;
  const indexAccLinks=acc=>{
    const sub=acc.querySelector('.mobile-nav-acc-panel');
    if(!sub)return;
    let i=0;
    // Main category titles first (per group), then their subs — right→left stagger
    sub.querySelectorAll('.mobile-nav-acc-group').forEach(group=>{
      const main=group.querySelector('a:not(.mobile-nav-sub)');
      if(main){main.style.setProperty('--nav-i',String(i));i+=1}
      group.querySelectorAll('a.mobile-nav-sub').forEach(a=>{
        a.style.setProperty('--nav-i',String(i));
        i+=1;
      });
    });
  };
  const setOpen=open=>{
    if(open){
      panel.classList.remove('is-open');
      void panel.offsetWidth; /* restart top-level stagger */
      /* Search must not sit above the menu */
      if(typeof window.setHeaderSearchOpen==='function')window.setHeaderSearchOpen(false);
      document.querySelectorAll('.search-select-panel,.date-range-panel').forEach(p=>{p.hidden=true});
      if(typeof window.ticketsClearDatePanelPos==='function')window.ticketsClearDatePanelPos();
    }
    panel.classList.toggle('is-open',open);
    panel.setAttribute('aria-hidden',String(!open));
    toggle.setAttribute('aria-expanded',String(open));
    document.body.classList.toggle('mobile-nav-open',open);
  };
  toggle.addEventListener('click',()=>setOpen(!panel.classList.contains('is-open')));
  panel.addEventListener('click',e=>{if(e.target.closest('a,[data-route]'))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  window.addEventListener('hashchange',()=>setOpen(false));

  panel.querySelectorAll('.mobile-nav-accordion').forEach(acc=>{
    const btn=acc.querySelector('.mobile-nav-acc-toggle');
    const sub=acc.querySelector('.mobile-nav-acc-panel');
    if(!btn||!sub)return;
    btn.addEventListener('click',e=>{
      e.preventDefault();
      e.stopPropagation();
      const next=!acc.classList.contains('is-open');
      if(next){
        indexAccLinks(acc);
        sub.hidden=false;
        acc.classList.remove('is-open');
        void acc.offsetWidth; /* restart stagger each open */
        acc.classList.add('is-open');
      }else{
        acc.classList.remove('is-open');
        sub.hidden=true;
      }
      btn.setAttribute('aria-expanded',String(next));
    });
  });
})();

(function initSeatsEventAccordion(){
  const root=document.getElementById('seatsEventAccordion');
  if(!root)return;

  function loadAccIframes(panel){
    if(!panel)return;
    panel.querySelectorAll('iframe[data-src]').forEach(f=>{
      if(!f.getAttribute('src')||f.getAttribute('src')==='about:blank'){
        f.setAttribute('src',f.getAttribute('data-src'));
      }
    });
  }

  function setAccOpen(acc, open){
    const btn=acc.querySelector('.seats-acc-toggle');
    const panel=acc.querySelector('.seats-acc-panel');
    if(!btn||!panel)return;
    if(open){
      root.querySelectorAll('.seats-acc.is-open').forEach(other=>{
        if(other===acc)return;
        other.classList.remove('is-open');
        const ob=other.querySelector('.seats-acc-toggle');
        const op=other.querySelector('.seats-acc-panel');
        if(ob)ob.setAttribute('aria-expanded','false');
        if(op)op.hidden=true;
      });
    }
    acc.classList.toggle('is-open',open);
    btn.setAttribute('aria-expanded',String(open));
    panel.hidden=!open;
    if(open) loadAccIframes(panel);
  }

  function openSeatsAccordion(key){
    const acc=root.querySelector('.seats-acc[data-acc="'+key+'"]');
    if(!acc)return;
    const mobile=window.matchMedia('(max-width:960px)').matches;
    if(mobile&&typeof window.collapseSeatsSummary==='function')window.collapseSeatsSummary();
    setAccOpen(acc,true);
    const go=()=>acc.scrollIntoView({behavior:'smooth',block:'start'});
    if(mobile)setTimeout(go,420);
    else requestAnimationFrame(go);
  }
  window.openSeatsAccordion=openSeatsAccordion;

  root.querySelectorAll('.seats-acc').forEach(acc=>{
    const btn=acc.querySelector('.seats-acc-toggle');
    const panel=acc.querySelector('.seats-acc-panel');
    if(!btn||!panel)return;
    btn.addEventListener('click',()=>{
      setAccOpen(acc,!acc.classList.contains('is-open'));
    });
  });

  document.addEventListener('click',(e)=>{
    const jump=e.target.closest('[data-acc-jump]');
    if(!jump)return;
    const key=jump.getAttribute('data-acc-jump');
    if(!key)return;
    e.preventDefault();
    openSeatsAccordion(key);
  });
})();

})();

