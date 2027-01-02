'use strict';
const $=s=>document.querySelector(s),root=$('#root'),ov=$('#overlay');
const icons={chat:'M4 5h16v12H9l-5 4z M8 9h8 M8 13h5',users:'M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7 M16 4a3.5 3.5 0 0 1 0 7 M17 15a4 4 0 0 1 4 4v1',settings:'M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M11 15v6',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',search:'M21 21l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',plus:'M12 5v14 M5 12h14',edit:'M13 5l6 6 M4 20l5-1 12-12-5-5L4 14z',more:'M5 12h.01 M12 12h.01 M19 12h.01',back:'M19 12H5l7-7 M5 12l7 7',chevron:'m9 6 6 6-6 6',phone:'M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z',bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',palette:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4c-1-1 0-2 2-2h1a4 4 0 0 0 4-4 9 9 0 0 0-9-8z M7 11h.01 M11 7h.01 M16 7h.01',lock:'M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4',folder:'M3 5h7l2 3h9v12H3z',star:'m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',smile:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M8 10h.01 M16 10h.01 M8 14q4 5 8 0',device:'M7 3h10v18H7z M11 18h2',data:'M5 6h14v4H5z M5 14h14v4H5z M8 8h.01 M8 16h.01',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M3 12h18 M12 3q8 9 0 18 M12 3q-8 9 0 18',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M12 11v5 M12 7h.01',logout:'M10 3H4v18h6 M10 12h11 M17 8l4 4-4 4',send:'M3 4l18 8-18 8 4-8z M7 12h14',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1 M12 19v3',clip:'M8 13l7-7a3 3 0 0 1 4 4l-9 9a5 5 0 0 1-7-7l9-9 M7 15l8-8',share:'M12 15V3 M7 8l5-5 5 5 M4 13v8h16v-8',archive:'M4 8h16v13H4z M3 3h18v5H3z M9 12h6',pin:'M7 4h10 M8 4l1 7-4 4h14l-4-4 1-7 M12 15v6',check:'m5 12 4 4L19 6',close:'M6 6l12 12 M18 6 6 18',group:'M4 4h16v14H4z M8 8h.01 M16 8h.01 M8 13q4 4 8 0',channel:'M4 9h4l12-5v16L8 15H4z M8 15l2 5',bolt:'M13 2 4 14h7l-1 8 10-13h-7z',reply:'M9 5 3 11l6 6 M3 11h10a7 7 0 0 1 7 7',copy:'M8 8h12v12H8z M16 8V4H4v12h4',trash:'M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7',shield:'M12 3l8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z M9 12l2 2 4-4',sort:'M7 4v16 M4 17l3 3 3-3 M17 20V4 M14 7l3-3 3 3',camera:'M3 8h4l2-3h6l2 3h4v12H3z M12 11a3 3 0 1 0 0 6 3 3 0 0 0 0-6',image:'M3 4h18v16H3z M7 9h.01 M3 17l5-5 4 4 4-5 5 6'};
icons.video='M3 7h12v10H3z M15 10l6-4v12l-6-4';
const ico=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]||icons.info}" ${n==='more'?'stroke-width="3.4"':''}/></svg>`;
const h=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const btn=(i,action,label,cls='')=>`<button class="round ${cls}" type="button" data-act="${action}" aria-label="${h(label)}" title="${h(label)}">${ico(i)}</button>`;
const row=(i,label,act,detail='',color='')=>`<button class="row" data-act="${act}"><span class="tile ${color}">${ico(i)}</span><span class="label">${h(label)}</span><span class="trail">${h(detail)}${ico('chevron')}</span></button>`;
const group=(label,content)=>`${label?`<div class="section-label">${h(label)}</div>`:''}<div class="group">${content}</div>`;
const empty=(icon,title,desc,action='',label='')=>`<div class="empty"><div class="symbol">${ico(icon)}</div><h3>${h(title)}</h3><p>${h(desc)}</p>${action?`<button class="small-button" data-act="${action}">${h(label)}</button>`:''}</div>`;
const time=ts=>{let d=new Date(ts);return isNaN(+d)?'':d.toDateString()===new Date().toDateString()?d.toLocaleTimeString(activeLocale(),{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString(activeLocale(),{day:'numeric',month:'short'})};
const date=ts=>new Date(ts).toLocaleDateString(activeLocale(),{day:'numeric',month:'long'});
const safeImg=v=>{try{let u=new URL(v);return u.protocol==='https:'?h(u.href):''}catch{return ''}};
const name=p=>p?.display_name||p?.username||tr('Пользователь');
const contactDisplayName=p=>state.contacts.find(c=>c.id===p?.id)?.nickname||name(p);
let contactNameVersion=0;
const initials=n=>String(n||'Z').trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join('');
function avatar(p,cls=''){let own=p===state.user?.profile,local=own&&state.local.profileImage;let photo=typeof local==='string'&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(local)?h(local):safeImg(p?.avatar_url);return `<span class="avatar ${cls}">${photo?`<img src="${photo}" alt="" loading="lazy">`:h(initials(name(p)))}</span>`}
const state={user:null,client:null,demo:false,route:'chats',stack:[],filter:'all',search:'',contacts:[],inbox:[],rooms:[],peer:null,room:null,msgs:[],reactions:[],receipts:[],reply:null,prefs:{},local:{},busy:false,sort:'name',authMode:'login',blocked:false};
let toastTimer,refreshTimer,typingTimer,sessionLoading=false,restoringSession=false,authEpoch=0;
let chatChannel=null,chatRefreshTimer=null,messageSeq=0,activeMessageLoad=null,roomLoad=false,contactLoad=false,savedLoad=false,mediaBusy=false,voiceCapture=null;
let cloudSaved=[],messageLimit=100,messageHasMore=false,chatLoadError=false;
const sendLocks=new Set(),mediaKinds=new Set(['image','video','voice','file']);
const currentChatKey=()=>state.user&&state.peer?'dm:'+state.user.id+':'+state.peer.id:state.user&&state.room?'room:'+state.user.id+':'+state.room.id:'';
const isChat=()=>['chat','roomchat'].includes(state.route)&&!!currentChatKey();
function draftKey(){return 'zippy:draft:'+currentChatKey()}
function restoreDraft(){try{return isChat()?localStorage.getItem(draftKey())||'':''}catch{return ''}}
function storeDraft(value){try{if(isChat()){if(value)localStorage.setItem(draftKey(),value);else localStorage.removeItem(draftKey())}}catch{}}
function messageLabel(m){return m?.kind==='image'?tr('Фото'):m?.kind==='video'?tr('Видео'):m?.kind==='voice'?tr('Голосовое сообщение'):m?.kind==='file'?(m.media_name||tr('Файл')):String(m?.body||'')}
function stopVoice(){if(voiceCapture){const v=voiceCapture;voiceCapture=null;v.cancelled=true;clearInterval(v.timer);try{if(v.recorder?.state!=='inactive')v.recorder.stop()}catch{}v.stream?.getTracks().forEach(t=>t.stop())}}
function stopRealtime(){clearTimeout(chatRefreshTimer);chatRefreshTimer=null;if(chatChannel){try{state.client?.removeChannel(chatChannel)}catch{}chatChannel=null}stopVoice();messageSeq++;activeMessageLoad=null;cloudSaved=[]}
function queueChatRefresh(){clearTimeout(chatRefreshTimer);chatRefreshTimer=setTimeout(()=>{if(!state.user||document.hidden)return;if(isChat())loadMessages();refreshInbox();refreshRooms();if(state.route==='saved')refreshSaved()},180)}
function startRealtime(){
 if(!state.user||state.demo||!state.client?.channel)return;
 if(chatChannel){try{state.client.removeChannel(chatChannel)}catch{}}
 const u=state.user.id,epoch=authEpoch,c=state.client;
 try{
  let ch=c.channel('zippy-web-'+u+'-'+Math.random().toString(36).slice(2));
  const update=()=>{if(state.user?.id===u&&authEpoch===epoch)queueChatRefresh()};
  for(const event of ['INSERT','UPDATE']){
   ch=ch.on('postgres_changes',{event,schema:'public',table:'zippy_messages',filter:'recipient_id=eq.'+u},payload=>{if(state.user?.id!==u||epoch!==authEpoch)return;if(event==='INSERT')notifyIncoming(payload.new);update()});
   ch=ch.on('postgres_changes',{event,schema:'public',table:'zippy_messages',filter:'sender_id=eq.'+u},update);
   for(const table of ['zippy_room_posts','zippy_receipts','zippy_reactions','zippy_room_reactions','zippy_typing'])ch=ch.on('postgres_changes',{event,schema:'public',table},update);
   ch=ch.on('postgres_changes',{event,schema:'public',table:'zippy_room_members',filter:'user_id=eq.'+u},update);
   ch=ch.on('postgres_changes',{event,schema:'public',table:'zippy_saved_entries',filter:'owner_id=eq.'+u},()=>{if(state.user?.id===u)refreshSaved()});
   ch=ch.on('postgres_changes',{event,schema:'public',table:'zippy_contacts',filter:'owner_id=eq.'+u},()=>{if(state.user?.id===u)syncContacts()});
  }
  chatChannel=ch.subscribe(status=>{if(status==='SUBSCRIBED')update()});
 }catch{chatChannel=null}
}
function notifyIncoming(m){
 if(!m||m.recipient_id!==state.user?.id||state.route==='chat'&&state.peer?.id===m.sender_id||state.local.chatPrefs[m.sender_id]?.mute||document.hidden)return;
 const p=findPeer(m.sender_id);toast(state.prefs.notificationPreview?((p?contactDisplayName(p)+': ':'')+messageLabel(m).slice(0,90)):tr('Новое сообщение'),2400);
 if(state.local.vibration===true)try{navigator.vibrate?.(80)}catch{}
}

const storageKey=()=>`zippy:rebuild:${state.user?.id||'guest'}`;
function readLocal(){try{state.local=JSON.parse(localStorage.getItem(storageKey())||'{}')}catch{state.local={}}state.local.contacts??=[];state.local.folders??=[];state.local.chatPrefs??={};state.local.saved??=[];state.contacts=state.local.contacts}
function saveLocal(){try{localStorage.setItem(storageKey(),JSON.stringify(state.local))}catch{toast(tr('Не удалось сохранить на устройстве'))}}
function clearToast(){clearTimeout(toastTimer);const el=$('#toast');el.classList.remove('show','auto-login')}
function toast(t,duration=3000,automatic=false){const el=$('#toast');clearToast();el.textContent=t;el.classList.toggle('auto-login',automatic);el.classList.add('show');toastTimer=setTimeout(clearToast,duration)}
// Presets and private user photos. Photos are decoded and stored only on this device.
const WALLPAPERS=[['zippy','Zippy'],['cosmos','Космос'],['nature','Природа'],['geometry','Геометрия'],['waves','Волны'],['dots','Точки'],['solid','Однотонные'],['custom','Свои обои']];
let wallpaperRequest=0;
function customWallpaper(){
 const p=state.local.customWallpaper;
 return p&&typeof p.data==='string'&&p.data.length<=1200000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.data)&&['stretch','cover'].includes(p.fit)?p:null;
}
function currentWallpaper(){
 const v=state.local.wallpaper;
 if(v==='glow')return 'solid';
 if(v==='custom'&&!customWallpaper())return 'solid';
 return WALLPAPERS.some(([id])=>id===v)?v:state.local.pattern===false?'solid':'zippy';
}
function wallpaperName(){return tr(WALLPAPERS.find(([id])=>id===currentWallpaper())[1])}
function wallpaperPage(){
 const selected=currentWallpaper(),photo=customWallpaper();
 const tiles=WALLPAPERS.map(([id,label])=>{
  const own=id==='custom';
  const thumb='<span class="wallpaper-thumb'+(own&&!photo?' custom-empty':'')+'" data-wallpaper="'+id+'">'+(own?'<span class="wallpaper-upload-mark" '+(photo?'hidden':'')+' aria-hidden="true">'+ico('camera')+'</span>':'')+'<span class="wallpaper-check" aria-hidden="true">'+ico('check')+'</span></span>';
  const choice='<button type="button" class="wallpaper-choice '+(id===selected?'selected':'')+'" data-act="wallpaper-set:'+id+'" aria-pressed="'+(id===selected)+'">'+thumb+'<span class="wallpaper-name">'+h(tr(label))+'</span></button>';
  return own?'<div class="wallpaper-custom">'+choice+'<button type="button" class="wallpaper-replace" data-act="wallpaper-replace" aria-label="'+h(tr('Выбрать изображение'))+'" title="'+h(tr('Выбрать изображение'))+'" '+(!photo?'hidden':'')+'>'+ico('camera')+'</button></div>':choice;
 }).join('');
 return '<div class="wallpaper-preview" aria-hidden="true"><span class="pmsg">'+h(tr('Привет! Как тебе новый Zippy?'))+'</span><span class="pmsg out">'+h(tr('Здорово, теперь всё по-новому ⚡'))+'</span><span class="pmsg">'+h(tr('На связи!'))+'</span></div><div class="wallpaper-grid">'+tiles+'</div><input class="wallpaper-file" type="file" accept="image/*" hidden aria-label="'+h(tr('Выбрать изображение'))+'">';
}
function refreshWallpaperChoices(){
 const id=currentWallpaper(),photo=customWallpaper();
 applyTheme();
 for(const button of document.querySelectorAll('.wallpaper-choice')){
  const selected=button.dataset.act==='wallpaper-set:'+id;
  button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));
 }
 for(const thumb of document.querySelectorAll('.wallpaper-thumb[data-wallpaper="custom"]'))thumb.classList.toggle('custom-empty',!photo);
 for(const mark of document.querySelectorAll('.wallpaper-upload-mark'))mark.hidden=!!photo;
 for(const button of document.querySelectorAll('.wallpaper-replace'))button.hidden=!photo;
}
function saveWallpaper(id,photo){
 const next={...state.local,wallpaper:id,pattern:id!=='solid'};
 if(photo)next.customWallpaper=photo;
 try{localStorage.setItem(storageKey(),JSON.stringify(next));state.local=next}
 catch{toast(tr('Не удалось сохранить на устройстве'),2000,true);return false}
 refreshWallpaperChoices();return true;
}
function setWallpaper(id){
 if(!WALLPAPERS.some(([k])=>k===id)||!state.user)return;
 if(id==='custom'&&!customWallpaper()){chooseCustomWallpaper();return}
 wallpaperRequest++;saveWallpaper(id);
}
function wallpaperFit(width,height){
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<1||height<1||width>height)return null;
 return height/width<=1.15?'stretch':'cover';
}
async function decodeWallpaperImage(file){
 if(!file||file.size<1||file.size>40*1024*1024||(file.type&&!file.type.startsWith('image/'))||/svg/i.test(file.type)||/\.svgz?$/i.test(file.name||''))throw Error('format');
 let source=null,url=null;
 try{
  if(typeof createImageBitmap==='function'){
   try{source=await createImageBitmap(file,{imageOrientation:'from-image'})}catch{}
  }
  if(!source){
   url=URL.createObjectURL(file);
   source=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url});
  }
  const width=source.naturalWidth||source.width,height=source.naturalHeight||source.height,fit=wallpaperFit(width,height);
  if(!fit)throw Error('orientation');
  const canvas=document.createElement('canvas'),scale=Math.min(1,1920/Math.max(width,height));
  canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('canvas');
  ctx.fillStyle='#0d0b14';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(source,0,0,canvas.width,canvas.height);
  let data=canvas.toDataURL('image/jpeg',.86);
  if(data.length>1200000)data=canvas.toDataURL('image/jpeg',.65);
  if(data.length>1200000)data=canvas.toDataURL('image/jpeg',.42);
  if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(data)||data.length>1200000)throw Error('encoding');
  return {data,fit};
 }finally{if(source&&typeof source.close==='function')source.close();if(url)URL.revokeObjectURL(url)}
}
function chooseCustomWallpaper(){
 if(!state.user)return;
 const scope=ov.querySelector('.wallpaper-file')?ov:root,input=scope.querySelector('.wallpaper-file');
 if(!input)return;
 const request=++wallpaperRequest,owner=state.user.id,epoch=authEpoch;
 input.value='';
 input.onchange=async()=>{
  const file=input.files?.[0];if(!file)return;
  try{
   const photo=await decodeWallpaperImage(file);
   if(request!==wallpaperRequest||owner!==state.user?.id||epoch!==authEpoch)return;
   saveWallpaper('custom',photo);
  }catch{
   if(request===wallpaperRequest&&owner===state.user?.id&&epoch===authEpoch)toast(tr('Фото не подходит для обоев'),2000,true);
  }finally{input.value=''}
 };
 input.click();
}
function applyTheme(){let mode=state.local.theme||'dark';document.documentElement.classList.toggle('light',mode==='light'||mode==='system'&&matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.classList.toggle('no-pattern',currentWallpaper()==='solid');document.documentElement.setAttribute('data-chat-wallpaper',currentWallpaper());const custom=customWallpaper();if(custom){document.documentElement.style.setProperty('--wp-custom-image','url("'+custom.data+'")');document.documentElement.style.setProperty('--wp-custom-size',custom.fit==='stretch'?'100% 100%':'cover')}else{document.documentElement.style.removeProperty('--wp-custom-image');document.documentElement.style.removeProperty('--wp-custom-size')}document.documentElement.style.setProperty('--font',`${state.local.font||16}px`);let ac=state.local.accent;if(/^#[0-9a-f]{6}$/i.test(ac||'')){document.documentElement.style.setProperty('--accent',ac);document.documentElement.style.setProperty('--accent-soft',ac+'25');document.documentElement.style.setProperty('--out',document.documentElement.classList.contains('light')?'color-mix(in srgb, '+ac+' 26%, #ffffff)':'color-mix(in srgb, '+ac+' 62%, #261742)')}else{document.documentElement.style.removeProperty('--accent');document.documentElement.style.removeProperty('--accent-soft');document.documentElement.style.removeProperty('--out')}document.querySelector('meta[name=theme-color]').content=document.documentElement.classList.contains('light')?'#f7f6fa':'#08090b'}
function go(route){closeSheet();if(route==='language')languageQuery='';if(state.route!==route)state.stack.push(state.route);state.route=route;state.search='';state.peer=null;state.room=null;state.reply=null;render();if(route==='chats'||route==='contacts'||route==='search')refreshInbox();if(route==='chats'||route==='search')refreshRooms();if(route==='search')scheduleGlobalSearch()}
function tab(route){globalSearchHtml='';searchSeq++;searchHits.clear();searchPeople.clear();closeSheet();state.stack=[];state.route=route;state.search='';state.peer=null;state.room=null;state.reply=null;render();if(route==='chats'||route==='contacts'||route==='search')refreshInbox();if(route==='chats'||route==='search')refreshRooms();if(route==='search')scheduleGlobalSearch()}
function back(){if(ov.children.length){closeSheet();return}if(state.route==='conversation-profile'){const ctx=conversationProfileReturn;if(profileActive(ctx)&&ctx.photoStage===2)return setConversationPhotoStage(ctx,1);return closeConversationProfile()}state.route=state.stack.pop()||'chats';state.peer=null;state.room=null;state.reply=null;state.search='';render();if(state.route==='chats'){refreshInbox();refreshRooms()}}
function closeSheet(){stopVoice();ov.replaceChildren()}
function sheet(title,content){ov.innerHTML=`<div class="overlay ${title===tr('Действия с сообщением')?'context-sheet':''}"><section class="sheet" role="dialog" aria-modal="true" aria-label="${h(title)}"><div class="handle"></div><header class="sheet-head"><h2>${h(title)}</h2>${btn('close','close',tr('Закрыть'),'flat')}</header>${content}</section></div>`;ov.firstElementChild.onclick=e=>{if(e.target===ov.firstElementChild)closeSheet()};return $('.sheet')}
function head(title,actions='',sub=false){return `<header class="top ${sub?'sub':''}">${sub?btn('back','back',tr('Назад')):''}<h1>${h(title)}</h1>${actions}</header>`}
function nav(){let r=state.route,active=['contacts','calls','chats','profile','search'].includes(r)?r:'profile';return `${trMarkup("<div class=\"nav-shell\"><nav class=\"nav\" aria-label=\"Основные разделы\">")}${[['contacts','users',tr('Контакты')],['calls','phone',tr('Звонки')],['chats','chat',tr('Чаты')],['profile','user',tr('Профиль')]].map(([key,i,label])=>`<button class="${key==='profile'?'nav-profile ':''}${active===key?'active':''}" data-act="tab:${key}" aria-label="${label}" title="${label}" aria-current="${active===key?'page':'false'}">${key==='profile'?avatar(state.user.profile,'gold'):ico(i)}</button>`).join('')}</nav><button class="nav-search ${active==='search'?'active':''}${trMarkup("\" data-act=\"tab:search\" aria-label=\"Поиск\" title=\"Поиск\">")}${ico('search')}</button></div>`}
function searchBox(placeholder=tr('Поиск')){return `<label class="search">${ico('search')}<input id="page-search" type="search" placeholder="${h(placeholder)}" value="${h(state.search)}" autocomplete="off" aria-label="${h(placeholder)}"></label>`}
function tabs(items){return `<div class="tabs">${items.map(([id,label])=>`<button class="tab ${state.filter===id?'active':''}" data-act="filter:${h(id)}">${h(label)}</button>`).join('')}</div>`}
function personRow(p,preview='',ts='',action='peer:'+p.id){const pref=state.local.chatPrefs[p.id]||{};return `<button class="chat-row" data-act="${h(action)}" data-peer="${h(p.id)}">${avatar(p)}<div class="copy"><b>${pref.pin?'⌖ ':''}${h(contactDisplayName(p))}</b><p>${h(preview||(p.username?'@'+p.username:tr('Контакт Zippy')))}</p></div><div class="end"><time>${h(time(ts))}</time>${p.unread?`<span class="count">${p.unread}</span>`:''}</div></button>`}
function findPeer(id){return state.contacts.find(p=>p.id===id)||state.inbox.find(p=>p.id===id)||searchPeople.get(id)||state.demo&&demoPeople.find(p=>p.id===id)}
function inboxAction(icon,title,detail,action,style='violet',service=false){return `<button class="inbox-action ${service?'service-action':''}" data-act="${action}"><span class="inbox-icon ${style}">${ico(icon)}</span><span class="inbox-copy"><strong>${h(title)}</strong>${detail?`<small>${h(detail)}</small>`:''}</span>${service?trMarkup('<span class="service-open">Открыть</span>'):ico('chevron')}</button>`}
function inboxServices(){let apps=[['folder',tr('Папки с чатами'),tr('Собери свои подборки'),'go:folders','violet'],['group',tr('Создать группу'),tr('Общение с участниками'),'create:group','indigo'],['channel',tr('Создать канал'),tr('Публикации и новости'),'create:channel','rose'],['palette',tr('Оформление'),tr('Темы и цвет сообщений'),'go:appearance','teal'],['search',tr('Найти пользователя'),tr('По телефону или имени'),'contact','orange']];return `${trMarkup("<section class=\"inbox-services\"><h2>Сервисы Zippy</h2>")}${apps.map(x=>inboxAction(...x,true)).join('')}</section>`}
function listChats(){let q=state.search.toLowerCase(),items=state.inbox.filter(p=>!q||[contactDisplayName(p),name(p),p.username,messageLabel(p.last)].some(v=>String(v||'').toLowerCase().includes(q)));let f=state.local.folders.find(f=>f.id===state.filter);if(f)items=items.filter(p=>f.peers.includes(p.id));if(state.filter==='groups'||state.filter==='channels'){let kind=state.filter==='groups'?'group':'channel';return roomsHtml(state.rooms.filter(r=>r.kind===kind))||empty('group',tr('Пока ничего нет'),tr('Создай группу или канал.'),'new',tr('Создать'))}items=items.filter(p=>!!state.local.chatPrefs[p.id]?.archive===(state.filter==='archive'));items.sort((a,b)=>Number(!!state.local.chatPrefs[b.id]?.pin)-Number(!!state.local.chatPrefs[a.id]?.pin));const personal=items.map(p=>personRow(p,messageLabel(p.last),p.last?.created_at)).join('');if(state.filter==='all'&&!state.search){let rooms=state.rooms.filter(r=>r.kind==='group');let channels=state.rooms.filter(r=>r.kind==='channel');return `<section class="inbox-conversations">${personal}${roomsHtml(rooms)}${inboxAction('star',tr('Избранное'),savedItems().length?`${savedItems().length}${trMarkup(" сохранённых сообщений")}`:'','go:saved','blue')}${inboxAction('users',tr('Пригласить друзей'),tr('Поделиться ссылкой на Zippy'),'invite','violet')}</section>${inboxServices()}${channels.length?`${trMarkup("<section class=\"inbox-services\"><h2>Мои каналы</h2>")}${roomsHtml(channels)}</section>`:''}`;}return personal||empty('chat',state.search?tr('Ничего не найдено'):tr('Здесь будут твои чаты'),state.search?tr('Попробуй другой запрос.'):tr('Найди пользователя Zippy и начни переписку.'),'new',tr('Новое сообщение'))}
function roomsHtml(rooms){return rooms.map(r=>`<button class="chat-row" data-act="room:${h(r.id)}"><span class="avatar">${ico(r.kind==='group'?'group':'channel')}</span><div class="copy"><b>${h(r.title)}</b><p>${r.kind==='group'?tr('Группа'):tr('Канал')}</p></div>${ico('chevron')}</button>`).join('')}
function listContacts(){const q=state.search.toLowerCase();let ps=state.contacts.filter(p=>[contactDisplayName(p),name(p),p.username].some(x=>String(x||'').toLowerCase().includes(q)));if(state.sort==='name')ps.sort((a,b)=>contactDisplayName(a).localeCompare(contactDisplayName(b),activeLocale()));return ps.length?ps.map(p=>personRow(p,p.username?'@'+p.username:tr('Контакт Zippy'))).join(''):empty('users',q?tr('Ничего не найдено'):tr('Контактов пока нет'),q?tr('Измени поисковый запрос.'):tr('Добавь зарегистрированных пользователей по имени или телефону.'),'contact',tr('Новый контакт'))}
function listSearch(){let q=state.search.trim().toLowerCase(),kind=state.local.searchKind||'all';let unique=[...new Map([...state.contacts,...state.inbox].map(x=>[x.id,x])).values()];let ps=unique.filter(p=>(kind==='messages'?[p.last?.body]:[contactDisplayName(p),name(p),p.username,p.last?.body]).some(v=>String(v||'').toLowerCase().includes(q)));let rs=state.rooms.filter(r=>(kind!=='groups'||r.kind==='group')&&(kind!=='channels'||r.kind==='channel')&&String(r.title||'').toLowerCase().includes(q));let people=['all','people','messages'].includes(kind)?ps.map(p=>personRow(p,kind==='messages'?messageLabel(p.last):p.username?'@'+p.username:messageLabel(p.last))).join(''):'';let rooms=['all','groups','channels'].includes(kind)?roomsHtml(rs):'';let contents=people+rooms;if(!contents)contents=empty('search',tr('Ничего не найдено'),q?tr('Попробуй изменить запрос.'):tr('Введи имя или текст сообщения.'));return (globalSearchHtml||['media','files','voice','video','links'].includes(kind)?globalSearchHtml:contents)+((kind==='all'||kind==='people')?`${trMarkup("<button class=\"small-button\" style=\"margin:12px auto;display:block\" data-act=\"contact\">Найти аккаунт Zippy</button>")}`:'')}
// CP services: first-party features and a server-owned fixed-price catalog.
// No billing processor or payment credentials are present in the browser.
icons.crown='M3 6l4.5 5L12 4l4.5 7L21 6l-2 13H5L3 6z M5 21h14';
icons.stars='m12 2 2.9 6.1 6.7.9-4.8 4.8 1.2 6.8-6-3.2-6 3.2 1.2-6.8L2.4 9l6.7-.9L12 2z';
icons.store='M3 10v10h18V10 M2 9l2-6h16l2 6 M2 9q2.5 4 5 0 2.5 4 5 0 2.5 4 5 0 2.5 4 5 0 M9 20v-6h6v6';
icons.gift='M3 8h18v4H3z M5 12h14v9H5z M12 8v13 M12 8C2 8 6 0 10 4l2 4 M12 8c10 0 6-8 2-4l-2 4';
icons.heart='M12 20C9 17 3 13 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5-6 9-9 12z';
icons.gem='m3 9 4-6h10l4 6-9 12L3 9z M3 9h18 M7 3l5 18 5-18';
icons.comet='M21 3c-8 0-13 5-13 10l3 3c5 0 10-5 10-13z M8 13l-4-1 1-4 8-4 M11 16l1 4 4-1 4-8 M7 17l-4 4 M17 7h.01';
icons.aurora='M3 17c5-11 8-13 11-6s4 4 7-4 M3 12c5-11 8-13 11-6s4 4 7-4 M3 22c5-11 8-13 11-6s4 4 7-4';
icons.orbit='M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16 M3 8c4-3 16 2 18 6s-8 5-15 1 M12 9h.01';
icons.history='M3 11a9 9 0 1 1 2.6 6.4 M3 4v7h7 M12 7v5l4 3';
icons.wallet='M4 5h15v4H4z M4 9h17v12H4z M16 13h5v4h-5z';
const STORE_META={"spark":{"title":"Spark","collection":"space","kind":"star","art":0,"price":0},"thanks":{"title":"Thank You","collection":"love","kind":"heart","art":1,"price":0},"winter_globe":{"title":"Winter Globe","collection":"winter","kind":"globe","art":2,"price":80},"winter_ornament":{"title":"Crimson Ornament","collection":"winter","kind":"ornament","art":3,"price":45},"gold_ornament":{"title":"Golden Ornament","collection":"winter","kind":"ornament","art":4,"price":50},"winter_tree":{"title":"Evergreen Tree","collection":"winter","kind":"tree","art":5,"price":75},"winter_ginger":{"title":"Gingerbread Buddy","collection":"winter","kind":"ginger","art":6,"price":35},"winter_stocking":{"title":"Holiday Stocking","collection":"winter","kind":"stocking","art":7,"price":55},"winter_parcel":{"title":"Midnight Parcel","collection":"winter","kind":"parcel","art":8,"price":90},"snow_parcel":{"title":"Snow Day Parcel","collection":"winter","kind":"parcel","art":9,"price":70},"winter_cane":{"title":"Candy Cane","collection":"winter","kind":"candy","art":10,"price":25},"winter_flake":{"title":"Snowflake Charm","collection":"winter","kind":"snowflake","art":11,"price":65},"rose_bouquet":{"title":"Rose Bouquet","collection":"love","kind":"bouquet","art":12,"price":65},"tulip_bouquet":{"title":"Tulip Bouquet","collection":"love","kind":"bouquet","art":13,"price":45},"lavender_bouquet":{"title":"Lavender Bouquet","collection":"love","kind":"bouquet","art":14,"price":55},"rose_heart":{"title":"Rose Heart","collection":"love","kind":"heart","art":15,"price":40},"ruby_heart":{"title":"Ruby Heart","collection":"love","kind":"heart","art":16,"price":90},"love_letter":{"title":"Love Letter","collection":"love","kind":"letter","art":17,"price":30},"strawberry_cupcake":{"title":"Strawberry Cupcake","collection":"sweets","kind":"cupcake","art":18,"price":30},"blueberry_cupcake":{"title":"Blueberry Cupcake","collection":"sweets","kind":"cupcake","art":19,"price":35},"cocoa_cupcake":{"title":"Cocoa Cupcake","collection":"sweets","kind":"cupcake","art":20,"price":45},"cherry_cake":{"title":"Cherry Cake","collection":"sweets","kind":"cake","art":21,"price":65},"lemon_cake":{"title":"Lemon Cake","collection":"sweets","kind":"cake","art":22,"price":60},"choco_box":{"title":"Chocolate Box","collection":"sweets","kind":"chocolate","art":23,"price":75},"honey_bear":{"title":"Honey Bear","collection":"plush","kind":"bear","art":24,"price":65},"snow_bear":{"title":"Snow Bear","collection":"plush","kind":"bear","art":25,"price":80},"mint_bunny":{"title":"Mint Bunny","collection":"plush","kind":"bunny","art":26,"price":60},"peach_bunny":{"title":"Peach Bunny","collection":"plush","kind":"bunny","art":27,"price":60},"lavender_bunny":{"title":"Lavender Bunny","collection":"plush","kind":"bunny","art":28,"price":75},"cloud_cat":{"title":"Cloud Cat","collection":"plush","kind":"cat","art":29,"price":95},"comet":{"title":"Violet Comet","collection":"space","kind":"comet","art":30,"price":50},"aurora":{"title":"Aurora Star","collection":"space","kind":"star","art":31,"price":100},"orbit":{"title":"Saturn Charm","collection":"space","kind":"planet","art":32,"price":150},"moon_charm":{"title":"Moon Charm","collection":"space","kind":"moon","art":33,"price":70},"ocean_planet":{"title":"Ocean Planet","collection":"space","kind":"planet","art":34,"price":100},"crystal":{"title":"Amethyst Crystal","collection":"keepsakes","kind":"gem","art":35,"price":25},"emerald":{"title":"Emerald Crystal","collection":"keepsakes","kind":"gem","art":36,"price":75},"golden_crown":{"title":"Golden Crown","collection":"keepsakes","kind":"crown","art":37,"price":250},"amber_lantern":{"title":"Amber Lantern","collection":"keepsakes","kind":"lantern","art":38,"price":80},"ruby_lantern":{"title":"Ruby Lantern","collection":"keepsakes","kind":"lantern","art":39,"price":100}};
const STORE_COLLECTIONS=[["all","Все"],["winter","New Year"],["love","Flowers & Love"],["sweets","Sweet Treats"],["plush","Plush Friends"],["space","Space"],["keepsakes","Keepsakes"]];
const STORE_COLLECTION_ALIASES={winter:'новый год новогодний новогодние рождество зимние зима',love:'цветы любовь',sweets:'сладости десерты',plush:'мягкие игрушки',space:'космос',keepsakes:'сувениры украшения'};
const STORE_TYPES={"globe":"Снежные шары","ornament":"Ёлочные украшения","tree":"Ёлочки","ginger":"Пряники","stocking":"Рождественские носки","parcel":"Подарочные коробки","candy":"Леденцы","snowflake":"Снежинки","bouquet":"Букеты","heart":"Сердца","letter":"Письма","cupcake":"Капкейки","cake":"Торты","chocolate":"Шоколад","bear":"Медвежата","bunny":"Зайчики","cat":"Котики","comet":"Кометы","star":"Звёзды","planet":"Планеты","moon":"Луна","gem":"Кристаллы","crown":"Короны","lantern":"Фонари"};
const STORE_LABELS={'cp-premium':'Zippy Premium','cp-stars':'Звёзды Zippy','cp-market':'Рынок подарков','cp-send':'Отправить подарок','cp-gifts':'Мои подарки','cp-topup':'Пополнение Zippy Stars'};
const STORE_PACKS=[50,100,250,500,1000,2500];
const STORE_PLANS=[['two_year','24 месяца'],['year','12 месяцев'],['month','1 месяц']];
const STORE_ACCENTS=['#b882ff','#79a9ff','#77d8c7','#ffb660'];
const isStoreRoute=r=>Object.prototype.hasOwnProperty.call(STORE_LABELS,r);
function hasStorePremium(){return !!(state.user?.premium||state.user?.role==='owner')}
let cpStore={owner:null,status:'idle',data:null,loadedAt:0,marketFilter:'all',marketKind:'all',marketPrice:'all',marketSort:'default',marketQuery:'',giftFilter:'received',ledgerFilter:'all',plan:'month',pack:100};
function storeSession(){
 const u=state.user?.id||null;
 if(cpStore.owner!==u)cpStore={owner:u,status:'idle',data:null,loadedAt:0,marketFilter:'all',marketKind:'all',marketPrice:'all',marketSort:'default',marketQuery:'',giftFilter:'received',ledgerFilter:'all',plan:'month',pack:100};
 return cpStore;
}
function resetStoreSession(){cpStore.owner=null;cpStore.data=null;cpStore.status='idle'}
function storeAmount(n){return new Intl.NumberFormat(activeLocale()).format(Number(n)||0)}
function storeCoin(large=false){return '<span class="'+(large?'cp-big-coin':'cp-coin')+'" aria-hidden="true">'+ico('stars')+'</span>'}
function storePrice(n){return '<span class="cp-price" aria-label="'+h(storeAmount(n)+' Zippy Stars')+'">'+storeCoin()+h(storeAmount(n))+'</span>'}
function storeCollectionName(id){return tr(STORE_COLLECTIONS.find(x=>x[0]===id)?.[1]||'Подарок')}
function storeGiftType(m){return m?tr(STORE_TYPES[m.kind]||'Подарок'):tr('Подарок')}
function storeArt(sku,large=false){
 const m=STORE_META[sku];
 if(!m)return '<span class="cp-art cp-art-fallback'+(large?' cp-art-large':'')+'" aria-hidden="true">'+ico('gift')+'</span>';
 const x=(m.art%5)*25,y=Math.floor(m.art/5)*100/7;
 return '<span class="cp-art'+(large?' cp-art-large':'')+'" aria-hidden="true"><span class="cp-gift-illustration" style="--gift-x:'+x+'%;--gift-y:'+y+'%"></span></span>';
}
function storePopularRows(){
 return '<section class="cp-popular">'+group('Zippy Premium',
 row('crown','Zippy Premium','go:cp-premium','','cp-premium-tile')+
 row('stars',tr('Звёзды Zippy'),'go:cp-stars','','cp-stars-tile')+
 row('store',tr('Рынок подарков'),'go:cp-market','','cp-market-tile')+
 row('gift',tr('Отправить подарок'),'go:cp-send','','cp-gifts-tile'))+'</section>';
}
async function loadStoreData(force=false){
 const s=storeSession(),u=state.user?.id,c=state.client,epoch=authEpoch;
 if(!u)return;if(s.status==='loading'){if(force)s.refreshAfterLoad=true;return}if(!force&&s.status==='ready'&&Date.now()-s.loadedAt<15000)return;
 s.status='loading';
 try{
  let data;
  if(state.demo){
   data={catalog:Object.entries(STORE_META).map(([sku,m],i)=>({sku,stars_price:m.price,sort_order:i,active:m.price>0})),balance:0,gifts:[],ledger:[],names:new Map()};
  }else{
   const [catalog,wallet,gifts,ledger]=await Promise.all([
    c.from('zippy_store_catalog').select('sku,stars_price,sort_order,active').order('sort_order',{ascending:true}),
    c.from('zippy_store_wallets').select('balance').eq('user_id',u).maybeSingle(),
    c.from('zippy_store_gifts').select('id,sender_id,recipient_id,sku,stars_paid,note,created_at').order('created_at',{ascending:false}).limit(150),
    c.from('zippy_store_ledger').select('id,amount,reason,created_at,gift_id').eq('user_id',u).order('created_at',{ascending:false}).limit(150)
   ]);
   const bad=[catalog,wallet,gifts,ledger].find(x=>x.error);if(bad)throw bad.error;
   const ids=[...new Set((gifts.data||[]).flatMap(x=>[x.sender_id,x.recipient_id]))].filter(x=>x&&x!==u);
   let names=new Map();if(ids.length){try{const ps=await getProfiles(ids);names=new Map(ps.map(p=>[p.id,p]))}catch{}}
   data={catalog:(catalog.data||[]).filter(x=>Object.prototype.hasOwnProperty.call(STORE_META,x.sku)),balance:Number(wallet.data?.balance??0),gifts:gifts.data||[],ledger:ledger.data||[],names};
   if(!Number.isSafeInteger(data.balance)||data.balance<0)throw Error('Invalid balance');
  }
  if(state.user?.id!==u||authEpoch!==epoch||cpStore!==s)return;
  s.data=data;s.status='ready';s.loadedAt=Date.now();
 }catch{if(state.user?.id!==u||authEpoch!==epoch||cpStore!==s)return;s.status='error'}
 if(isStoreRoute(state.route)&&cpStore===s)renderStorePreservingScroll();
 if(s.refreshAfterLoad&&cpStore===s){s.refreshAfterLoad=false;loadStoreData(true)}
}
function storeDataStatus(s){
 return s.status==='error'?'<div class="cp-state"><p>'+h(tr('Не удалось загрузить данные магазина.'))+'</p><button class="small-button" data-act="cp-retry">'+h(tr('Повторить'))+'</button></div>':s.status==='loading'||s.status==='idle'?'<p class="cp-state" role="status">'+h(tr('Загрузка…'))+'</p>':'';
}
function storeTabs(items,current,action){
 return '<div class="cp-tabs" role="tablist">'+items.map(([id,label])=>'<button type="button" role="tab" aria-selected="'+(id===current)+'" class="'+(id===current?'active':'')+'" data-act="'+action+':'+h(id)+'">'+h(tr(label))+'</button>').join('')+'</div>';
}
function storeBenefit(icon,title,description,status=''){
 return '<div class="cp-benefit"><span class="cp-benefit-icon">'+ico(icon)+'</span><div><b>'+h(tr(title))+'</b><small>'+h(tr(description))+'</small></div>'+(status?'<span class="cp-benefit-state">'+h(tr(status))+'</span>':'')+'</div>';
}
function storePlanName(id){return tr(STORE_PLANS.find(p=>p[0]===id)?.[1]||'1 месяц')}
function storePremiumPage(s){
 const active=hasStorePremium();
 return '<div class="cp-page cp-premium-page"><section class="cp-premium-hero" aria-label="'+h(tr(active?'Premium активен':'Premium не подключён'))+'"><div class="cp-premium-mark" aria-hidden="true">'+ico('bolt')+'</div><h2>Zippy Premium</h2><p>'+h(tr('Больше возможностей в твоём Zippy.'))+'</p>'+(active?'<span class="cp-status active">'+ico('check')+h(tr('Premium активен'))+'</span>':'')+'</section>'+
 '<section class="cp-section cp-plan-section"><h2>'+h(tr('Выбрать подписку'))+'</h2><div class="cp-plans">'+STORE_PLANS.map(([id,label])=>'<button type="button" class="cp-plan '+(s.plan===id?'selected':'')+'" data-act="cp-plan:'+id+'" aria-pressed="'+(s.plan===id)+'"><i aria-hidden="true">'+(s.plan===id?ico('check'):'')+'</i><span>'+h(tr(label))+'</span></button>').join('')+'</div><p class="cp-plan-note">'+h(tr(active?'Твой Premium уже активен':'Оплата подписки пока не подключена. Стоимость будет указана до оплаты.'))+'</p></section>'+
 '<section class="cp-section"><h2>'+h(tr('Возможности'))+'</h2><div class="cp-benefit-list">'+
 storeBenefit('crown','Значок Premium','Особая отметка в твоём профиле',active?'Активен':'Premium')+
 storeBenefit('palette','Премиум-цвета','Дополнительные цвета оформления',active?'Активен':'Premium')+
 storeBenefit('clip','Увеличенные лимиты файлов','Планируется после обновления хранилища','В разработке')+
 storeBenefit('mic','Расшифровка голосовых','Планируется в будущей версии','В разработке')+'</div></section>'+
 '<section class="cp-section"><h2>'+h(tr('Премиум-цвета'))+'</h2><div class="cp-accent-grid">'+STORE_ACCENTS.map((c,i)=>'<button class="cp-accent-choice" style="--preview-accent:'+c+'" type="button" '+(!active?'disabled ':'')+'data-act="cp-accent:'+c+'" aria-label="'+h(tr(['Сиреневый','Голубой','Мятный','Золотой'][i]))+'" aria-pressed="'+(state.local.accent===c)+'"><span></span>'+h(tr(['Сиреневый','Голубой','Мятный','Золотой'][i]))+'</button>').join('')+'</div>'+(!active?'<p class="caption">'+h(tr('Доступно с активным Premium.'))+'</p>':'')+'</section></div>';
}
function storePremiumFooter(s){
 const active=hasStorePremium();
 return '<footer class="cp-premium-footer">'+(active?'<button type="button" class="cp-primary cp-premium-button" data-act="back">'+ico('check')+h(tr('Готово'))+'</button>':'<button type="button" class="cp-primary cp-premium-button" data-act="cp-billing:premium">'+h(tr('Подключить Premium'))+' · '+h(storePlanName(s.plan))+'</button>')+'</footer>';
}
function storeLedgerHTML(s){
 if(!s.data||s.status==='error')return storeDataStatus(s);
 const entries=s.data.ledger.filter(x=>s.ledgerFilter==='all'||s.ledgerFilter==='in'&&x.amount>0||s.ledgerFilter==='out'&&x.amount<0);
 if(!entries.length)return '<div class="cp-empty">'+ico('history')+'<b>'+h(tr('Операций пока нет'))+'</b></div>';
 return '<div class="cp-list">'+entries.map(x=>'<div class="cp-list-row"><span class="cp-list-icon">'+(x.amount<0?ico('gift'):storeCoin())+'</span><div><b>'+h(tr(x.amount<0?'Подарок':'Пополнение'))+'</b><small>'+h(date(x.created_at))+'</small></div><b class="'+(x.amount>0?'cp-positive':'')+'">'+(x.amount>0?'+':'−')+h(storeAmount(Math.abs(x.amount)))+' '+storeCoin()+'</b></div>').join('')+'</div>';
}
function storeStarsPage(s){
 const balance=s.data&&s.status!=='error'?storeAmount(s.data.balance):'—';
 return '<div class="cp-page cp-stars-page"><section class="cp-balance-hero">'+storeCoin(true)+'<p>'+h(tr('Твой баланс'))+'</p><h2>'+h(balance)+' <span>Zippy Stars</span></h2><div class="cp-balance-buttons"><button class="cp-primary cp-gold-button" data-act="go:cp-topup">'+ico('plus')+h(tr('Пополнить'))+'</button><button class="cp-outline" data-act="go:cp-market">'+ico('store')+h(tr('Рынок'))+'</button></div></section>'+
 '<section class="cp-section"><h2>'+h(tr('История операций'))+'</h2>'+storeTabs([['all','Все'],['in','Пополнения'],['out','Расходы']],s.ledgerFilter,'cp-ledger-filter')+'<div id="cp-ledger">'+storeLedgerHTML(s)+'</div></section>'+
 '<p class="cp-payment-notice">'+h(tr('Zippy Stars предназначены только для цифровых предметов внутри Zippy. Обмен на деньги не предусмотрен.'))+'</p></div>';
}
function storeTopupPage(s){
 return '<div class="cp-page cp-topup-page"><section class="cp-topup-intro">'+storeCoin(true)+'<h2>'+h(tr('Выбери количество Zippy Stars'))+'</h2><p>'+h(tr('Используй Zippy Stars для подарков в каталоге.'))+'</p></section>'+
 '<div class="cp-pack-grid">'+STORE_PACKS.map(n=>'<button class="cp-pack '+(s.pack===n?'selected':'')+'" data-act="cp-pack:'+n+'" aria-pressed="'+(s.pack===n)+'"><span>'+storeCoin()+'</span><b>'+h(storeAmount(n))+'</b><small>Zippy Stars</small><i aria-hidden="true">'+(s.pack===n?ico('check'):'')+'</i></button>').join('')+'</div><section class="cp-panel cp-pay-summary"><div><span>'+h(tr('Выбрано'))+'</span><b>'+h(storeAmount(s.pack))+' Zippy Stars</b></div><button class="cp-primary cp-gold-button" data-act="cp-billing:stars">'+h(tr('Продолжить'))+'</button><p class="cp-payment-notice">'+h(tr('Платёжная система пока не подключена. Денежные средства не списываются.'))+'</p></section></div>';
}
const STORE_PRICE_FILTERS=[['all','Любая цена'],['under50','До 50 Stars'],['mid','51–100 Stars'],['over100','Больше 100 Stars'],['affordable','По моему балансу']];
const STORE_SORTS=[['default','По умолчанию'],['low','Сначала дешевле'],['high','Сначала дороже'],['az','По названию (A–Z)']];
function storeMarketItems(s){
 if(!s.data)return [];
 const q=s.marketQuery.trim().toLocaleLowerCase();
 let items=s.data.catalog.filter(x=>{
  const m=STORE_META[x.sku],n=Number(x.stars_price);
  if(!m||!x.active||!Number.isInteger(n)||n<=0)return false;
  if(s.marketFilter!=='all'&&s.marketFilter!==m.collection)return false;
  if(s.marketKind!=='all'&&s.marketKind!==m.kind)return false;
  if(s.marketPrice==='under50'&&n>50||s.marketPrice==='mid'&&(n<=50||n>100)||s.marketPrice==='over100'&&n<=100||s.marketPrice==='affordable'&&n>s.data.balance)return false;
  return !q||[m.title,storeCollectionName(m.collection),storeGiftType(m),m.kind,STORE_COLLECTION_ALIASES[m.collection]||''].some(v=>v.toLocaleLowerCase().includes(q));
 });
 if(s.marketSort==='low')items.sort((a,b)=>a.stars_price-b.stars_price||a.sort_order-b.sort_order);
 else if(s.marketSort==='high')items.sort((a,b)=>b.stars_price-a.stars_price||a.sort_order-b.sort_order);
 else if(s.marketSort==='az')items.sort((a,b)=>STORE_META[a.sku].title.localeCompare(STORE_META[b.sku].title,'en'));
 else items.sort((a,b)=>a.sort_order-b.sort_order);
 return items;
}
function storeMarketGrid(s){
 if(!s.data||s.status==='error')return storeDataStatus(s);
 const items=storeMarketItems(s);
 return items.length?'<div class="cp-catalog-count" role="status">'+h(tr('Подарки'))+' · '+h(storeAmount(items.length))+'</div><div class="cp-catalog-grid">'+items.map(x=>'<button class="cp-product" type="button" data-act="cp-item:'+h(x.sku)+'">'+storeArt(x.sku)+'<div class="cp-product-title"><b>'+h(STORE_META[x.sku].title)+'</b><small>'+h(storeCollectionName(STORE_META[x.sku].collection))+'</small>'+storePrice(x.stars_price)+'</div></button>').join('')+'</div>':'<div class="cp-empty">'+ico('search')+'<b>'+h(tr('Ничего не найдено'))+'</b><button class="small-button" data-act="cp-reset-filters">'+h(tr('Сбросить фильтры'))+'</button></div>';
}
function storeMarketKinds(s){
 const active=s.data?.catalog||Object.entries(STORE_META).map(([sku,m])=>({sku,active:m.price>0,stars_price:m.price}));
 const kinds=[...new Set(active.filter(x=>x.active&&x.stars_price>0&&STORE_META[x.sku]&&(s.marketFilter==='all'||STORE_META[x.sku].collection===s.marketFilter)).map(x=>STORE_META[x.sku].kind))];
 return [['all','Все виды'],...kinds.map(k=>[k,STORE_TYPES[k]])];
}
function storeFilterSelect(id,label,options,value){return '<label class="cp-filter-field"><span>'+h(tr(label))+'</span><select id="'+id+'" aria-label="'+h(tr(label))+'">'+options.map(([k,v])=>'<option value="'+h(k)+'" '+(value===k?'selected':'')+'>'+h(tr(v))+'</option>').join('')+'</select></label>'}
function storeMarketPage(s){
 const sending=state.route==='cp-send';
 return '<div class="cp-page cp-market-page"><section class="cp-market-banner"><span><h2>'+h(tr(sending?'Выбери подарок':'Рынок подарков'))+'</h2><p>'+h(tr(sending?'Выбери подарок, затем укажи получателя.':'Цифровые подарки за Zippy Stars.'))+'</p></span><button class="cp-market-balance" data-act="go:cp-stars" aria-label="'+h(tr('Звёзды Zippy'))+'">'+storeCoin()+'<b>'+h(s.data&&s.status!=='error'?storeAmount(s.data.balance):'—')+'</b>'+ico('chevron')+'</button></section>'+
 '<div class="cp-gift-shortcuts"><button class="cp-outline" data-act="go:cp-gifts">'+ico('gift')+h(tr('Мои подарки'))+'</button>'+(sending?'':'<button class="cp-outline" data-act="go:cp-send">'+ico('send')+h(tr('Отправить подарок'))+'</button>')+'</div>'+
 '<label class="search cp-market-search">'+ico('search')+'<input id="cp-market-search" type="search" autocomplete="off" value="'+h(s.marketQuery)+'" placeholder="'+h(tr('Поиск подарков'))+'" aria-label="'+h(tr('Поиск подарков'))+'"></label>'+
 '<div class="cp-market-category" role="tablist" aria-label="'+h(tr('Коллекции'))+'">'+STORE_COLLECTIONS.map(([id,label])=>'<button type="button" class="'+(s.marketFilter===id?'active':'')+'" role="tab" aria-selected="'+(s.marketFilter===id)+'" data-act="cp-market-filter:'+id+'">'+h(tr(label))+'</button>').join('')+'</div>'+
 '<div class="cp-market-filters">'+storeFilterSelect('cp-market-kind','Вид подарка',storeMarketKinds(s),s.marketKind)+storeFilterSelect('cp-market-price','Цена',STORE_PRICE_FILTERS,s.marketPrice)+storeFilterSelect('cp-market-sort','Сортировка',STORE_SORTS,s.marketSort)+'</div><div id="cp-market-grid">'+storeMarketGrid(s)+'</div></div>';
}
function storeGiftPerson(id,s){
 if(id===state.user?.id)return tr('Ты');
 if(!id)return tr('Удалённый аккаунт');
 const p=findPeer(id)||s.data?.names.get(id);
 return p?contactDisplayName(p):tr('Пользователь');
}
function storeGiftEntries(s){
 if(!s.data||s.status==='error')return storeDataStatus(s);
 const u=state.user?.id,items=s.data.gifts.filter(x=>s.giftFilter==='sent'?x.sender_id===u:x.recipient_id===u);
 return items.length?'<div class="cp-received-grid">'+items.map(x=>'<button type="button" class="cp-product" data-act="cp-gift-view:'+h(x.id)+'">'+storeArt(x.sku)+'<div class="cp-product-title"><b>'+h(STORE_META[x.sku]?.title||tr('Подарок'))+'</b><small>'+h(storeGiftPerson(s.giftFilter==='sent'?x.recipient_id:x.sender_id,s))+'</small></div></button>').join('')+'</div>':'<div class="cp-empty cp-gift-empty">'+ico('gift')+'<b>'+h(tr(s.giftFilter==='sent'?'Нет отправленных подарков':'Подарков пока нет'))+'</b><button class="cp-primary" data-act="go:cp-market">'+h(tr('Открыть рынок'))+'</button></div>';
}
function storeGiftsPage(s){
 return '<div class="cp-page cp-gifts-page">'+storeTabs([['received','Полученные'],['sent','Отправленные']],s.giftFilter,'cp-gift-filter')+'<div id="cp-gift-list">'+storeGiftEntries(s)+'</div></div>';
}
function storePage(r){
 const s=storeSession();
 const pages={'cp-premium':storePremiumPage,'cp-stars':storeStarsPage,'cp-topup':storeTopupPage,'cp-market':storeMarketPage,'cp-send':storeMarketPage,'cp-gifts':storeGiftsPage};
 return {title:tr(STORE_LABELS[r]),html:pages[r](s)};
}
function bindStorePage(r){
 const s=storeSession();
 if(r==='cp-market'||r==='cp-send'){
  const input=$('#cp-market-search'),sort=$('#cp-market-sort'),kind=$('#cp-market-kind'),price=$('#cp-market-price');
  const refresh=()=>updateStorePanel('#cp-market-grid',storeMarketGrid(s));
  if(input)input.oninput=()=>{s.marketQuery=input.value;refresh()};
  if(sort)sort.onchange=()=>{s.marketSort=STORE_SORTS.some(x=>x[0]===sort.value)?sort.value:'default';refresh()};
  if(kind)kind.onchange=()=>{s.marketKind=storeMarketKinds(s).some(x=>x[0]===kind.value)?kind.value:'all';refresh()};
  if(price)price.onchange=()=>{s.marketPrice=STORE_PRICE_FILTERS.some(x=>x[0]===price.value)?price.value:'all';refresh()};
  const category=$('.cp-market-category');if(category&&category.querySelector){const active=category.querySelector('.active');if(active&&active.scrollIntoView)active.scrollIntoView({block:'nearest',inline:'center'});}
 }
 if(r==='cp-stars'||r==='cp-market'||r==='cp-send'||r==='cp-gifts')if(s.status==='idle'||s.status==='ready'&&Date.now()-s.loadedAt>=15000)loadStoreData();
}
function renderStorePreservingScroll(){const old=$('.body')?.scrollTop||0;render();const body=$('.body');if(body)body.scrollTop=old}
function updateStorePanel(selector,html){const el=$(selector);if(el)el.innerHTML=html}
function updateStoreTabs(action,value){document.querySelectorAll('[data-act^="'+action+':"]').forEach(b=>{const sel=b.dataset.act===action+':'+value;b.classList.toggle('active',sel);b.setAttribute('aria-selected',String(sel))})}
function storeBilling(kind){
 const s=storeSession();
 const desc=kind==='premium'?storePlanName(s.plan):storeAmount(s.pack)+' Zippy Stars';
 sheet(tr('Оплата пока недоступна'),'<div class="cp-billing-sheet"><div class="cp-list-icon">'+(kind==='premium'?ico('crown'):storeCoin())+'</div><b>'+h(desc)+'</b><p>'+h(tr('Платёжная система ещё не подключена. Никаких платежей не создано и деньги не списаны.'))+'</p><button class="cp-primary" data-act="close">'+h(tr('Понятно'))+'</button></div>');
}
function storeItemSheet(sku){
 const session=storeSession(),item=session.data?.catalog.find(x=>x.sku===sku&&x.active&&x.stars_price>0),meta=STORE_META[sku],u=state.user?.id;
 if(!item||!meta||!u||session.status==='error'){toast(tr('Не удалось загрузить данные магазина.'));return}
 if(item.stars_price>session.data.balance){
  sheet(meta.title,'<div class="cp-item-sheet">'+storeArt(sku,true)+'<h2>'+h(meta.title)+'</h2><p>'+h(storeCollectionName(meta.collection)+' · '+storeGiftType(meta))+'</p>'+storePrice(item.stars_price)+'<p class="cp-payment-notice">'+h(tr('Недостаточно Zippy Stars.'))+'</p><button class="cp-primary cp-gold-button" data-act="go:cp-stars">'+h(tr('Открыть Zippy Stars'))+'</button></div>');return;
 }
 const contacts=state.contacts.filter(p=>p.id&&p.id!==u);
 const options='<option value="'+h(u)+'">'+h(tr('Себе'))+'</option>'+contacts.map(p=>'<option value="'+h(p.id)+'">'+h(contactDisplayName(p))+(p.username?' (@'+h(p.username)+')':'')+'</option>').join('');
 const dialog=sheet(meta.title,'<div class="cp-item-sheet">'+storeArt(sku,true)+'<h2>'+h(meta.title)+'</h2><p>'+h(storeCollectionName(meta.collection)+' · '+storeGiftType(meta))+'</p>'+storePrice(item.stars_price)+'</div><form id="cp-gift-form"><label class="field-label">'+h(tr('Кому отправить'))+'</label><select name="recipient" required>'+options+'</select><p class="caption">'+h(tr('Другому человеку можно отправить подарок, если вы добавили друг друга в контакты.'))+'</p><label class="field-label">'+h(tr('Сообщение к подарку'))+'</label><textarea name="note" rows="2" maxlength="160" placeholder="'+h(tr('Необязательно'))+'"></textarea><button type="submit" class="cp-primary">'+h(tr('Отправить за Zippy Stars'))+' · '+h(storeAmount(item.stars_price))+'</button><div class="error" role="alert"></div></form>');
 const form=dialog.querySelector('#cp-gift-form'),button=form.querySelector('button'),err=form.querySelector('.error');let key='',request='';
 form.onsubmit=async e=>{
  e.preventDefault();if(button.disabled||state.user?.id!==u||cpStore!==session||state.demo)return;
  const fd=new FormData(form),recipient=String(fd.get('recipient')),note=String(fd.get('note')||'').trim();
  if(!validUuid(recipient)||note.length>160)return;
  const payload=JSON.stringify([sku,recipient,note]);
  if(payload!==key){if(!globalThis.crypto?.randomUUID){err.textContent=tr('Не удалось отправить подарок.');return}key=payload;request=crypto.randomUUID()}
  button.disabled=true;err.textContent='';
  try{
   const {data,error}=await state.client.rpc('zippy_send_store_gift',{p_sku:sku,p_recipient:recipient,p_note:note,p_request:request});
   if(error)throw error;if(!data)throw Error('gift_not_saved');
   if(cpStore===session&&state.user?.id===u){if(dialog.isConnected)closeSheet();toast(tr('Подарок отправлен'));session.loadedAt=0;await loadStoreData(true)}
  }catch(error){
   if(dialog.isConnected){const messages={recipient_unavailable:'Подарок доступен только взаимным контактам без блокировки.',insufficient_stars:'Недостаточно Zippy Stars.',gift_limit:'Достигнут дневной лимит подарков.',gift_unavailable:'Этот подарок больше недоступен.'};err.textContent=tr(messages[error.message]||'Не удалось отправить подарок.')}
  }finally{button.disabled=false}
 };
}
function storeGiftDetails(id){
 const s=storeSession(),gift=s.data?.gifts.find(x=>String(x.id)===id);if(!gift)return;
 const own=gift.recipient_id===state.user?.id;
 sheet(STORE_META[gift.sku]?.title||tr('Подарок'),'<div class="cp-item-sheet">'+storeArt(gift.sku,true)+'<h2>'+h(STORE_META[gift.sku]?.title||tr('Подарок'))+'</h2><div>'+h(tr(own?'От кого':'Кому'))+': <b>'+h(storeGiftPerson(own?gift.sender_id:gift.recipient_id,s))+'</b></div><small>'+h(date(gift.created_at))+'</small>'+(gift.note?'<p class="cp-gift-note" dir="auto">'+h(gift.note)+'</p>':'')+storePrice(gift.stars_paid)+'</div>');
}
async function handleStoreAction(op,v){
 const s=storeSession();switch(op){
 case'cp-retry':await loadStoreData(true);break;
 case'cp-billing':if(['premium','stars'].includes(v))storeBilling(v);break;
 case'cp-plan':if(STORE_PLANS.some(p=>p[0]===v)){s.plan=v;renderStorePreservingScroll()}break;
 case'cp-pack':if(STORE_PACKS.includes(Number(v))){s.pack=Number(v);renderStorePreservingScroll()}break;
 case'cp-accent':if(hasStorePremium()&&STORE_ACCENTS.includes(v)){state.local.accent=v;saveLocal();applyTheme();render();toast(tr('Сохранено'))}break;
 case'cp-market-filter':if(STORE_COLLECTIONS.some(x=>x[0]===v)){s.marketFilter=v;s.marketKind='all';renderStorePreservingScroll()}break;
 case'cp-reset-filters':s.marketFilter='all';s.marketKind='all';s.marketPrice='all';s.marketSort='default';s.marketQuery='';renderStorePreservingScroll();break;
 case'cp-gift-filter':if(['received','sent'].includes(v)){s.giftFilter=v;updateStoreTabs(op,v);updateStorePanel('#cp-gift-list',storeGiftEntries(s))}break;
 case'cp-ledger-filter':if(['all','in','out'].includes(v)){s.ledgerFilter=v;updateStoreTabs(op,v);updateStorePanel('#cp-ledger',storeLedgerHTML(s))}break;
 case'cp-item':storeItemSheet(v);break;
 case'cp-gift-view':storeGiftDetails(v);break;
 }
}

function settingsRows(){
 const communication=group(tr('Общение'),row('star',tr('Избранное'),'go:saved','','purple')+row('folder',tr('Папки с чатами'),'go:folders')+row('channel',tr('Создать канал'),'create:channel','','blue'));
 const appearance=group(tr('Настройки'),row('bell',tr('Уведомления и звуки'),'go:notifications','','pink')+row('palette',tr('Оформление'),'go:appearance','','blue')+row('smile',tr('Стикеры и эмодзи'),'go:stickers','','pink')+row('globe',tr('Язык'),'go:language',languageName(zippyLanguage),'purple'));
 const account=group(tr('Безопасность'),row('lock',tr('Конфиденциальность'),'go:privacy','','gray')+row('shield',tr('Способы входа'),'login-methods','','purple')+row('device',tr('Устройства'),'go:devices','','green')+row('data',tr('Данные и память'),'go:data','','orange'));
 const other=group('',row('info',tr('О приложении'),'go:about')+(state.user.role==='owner'||state.user.role==='admin'?row('shield',tr('Управление'),'go:staff'):'')+row('logout',tr('Выйти из аккаунта'),'logout','','orange'));
 return communication+appearance+account+storePopularRows()+other;
}
function render(){if(!state.user)return renderAuth();applyTheme();if(state.route==='chat'||state.route==='roomchat')return renderChat();if(state.route==='saved')return renderSavedChat();if(state.route==='conversation-profile')return renderConversationProfile();let r=state.route,p=state.user.profile,content='',header='',sub=!['chats','contacts','calls','profile','search'].includes(r);
if(r==='chats'){header=head(tr('Чаты'),btn('edit','new',tr('Новое сообщение'),'flat')+btn('more','chat-options',tr('Меню'),'flat'));content=`<div class="inbox-filter">${tabs([['all',tr('Все')],['personal',tr('Личные')],['groups',tr('Группы')],['channels',tr('Каналы')]])}</div>${!['all','personal','groups','channels'].includes(state.filter)?`<div class="inbox-subfilter"><span>${state.filter==='archive'?tr('Архив'):h(state.local.folders.find(x=>x.id===state.filter)?.name||tr('Папка'))}${trMarkup("</span><button class=\"small-button\" data-act=\"filter:all\">Все чаты</button></div>")}`:''}<div id="list" class="inbox-page">${listChats()}</div>`}
else if(r==='contacts'){header=head(tr('Контакты'),btn('sort','sort',tr('Сортировка'),'flat')+btn('plus','contact',tr('Новый контакт'),'flat'));content=searchBox(tr('Поиск'))+`<button class="contact-link" data-act="invite"><span class="tile">${ico('share')}${trMarkup("</span>Пригласить друзей</button><div class=\"contact-list\" id=\"list\">")}${listContacts()}</div>`}
else if(r==='calls'){header=head(tr('Звонки'),btn('more','calls-options',tr('Меню'),'flat'));content=`<div class="call-body"><button class="contact-link" data-act="call"><span class="tile">${ico('phone')}${trMarkup("</span>Начать новый звонок</button>")}${empty('phone',tr('Звонков пока нет'),tr('Аудио- и видеозвонки пока не подключены.'))}</div>`}
else if(r==='search'){header=head(tr('Поиск'));let k=state.local.searchKind||'all';content=searchBox(tr('Поиск в Zippy'))+`<div class="tabs search-tabs">${[['all',tr('Все')],['people',tr('Люди')],['messages',tr('Сообщения')],['groups',tr('Группы')],['channels',tr('Каналы')],['media',tr('Медиа')],['files',tr('Файлы')],['voice',tr('Голосовые')],['video',tr('Видео')],['links',tr('Ссылки')]].map(([x,label])=>`<button class="tab ${x===k?'active':''}" data-act="search-kind:${x}">${label}</button>`).join('')}</div><div id="list">${listSearch()}</div>`}
else if(r==='profile'){header='';content=`${trMarkup("<section class=\"profile-cover\"><div class=\"cover-controls\"><button class=\"cover-share\" data-act=\"invite\" aria-label=\"Поделиться профилем\">")}${ico('share')}${trMarkup("</button><button class=\"cover-edit\" data-act=\"edit-profile\">Изменить</button></div><div class=\"cover-pattern-text\" aria-hidden=\"true\">")}${ico('bolt')}</div><div class="profile-id"><div class="profile-portrait">${avatar(p,'big gold')}${trMarkup("<button class=\"photo-edit\" data-act=\"avatar-edit\" aria-label=\"Изменить фото\">")}${ico('camera')}</button></div><button class="status-pill" data-act="status-edit">${ico('smile')}<span>${h(state.local.profileStatus||tr('Установить статус'))}</span></button></div></section><section class="profile-info"><h1>${h(name(p))} ${state.user.verified||state.user.role==='owner'?'<span class="verified">✦</span>':''}</h1><div class="profile-identifiers"><button class="profile-username" data-act="edit-profile">${p.username?'@'+h(p.username):tr('@ Добавить имя пользователя')}</button>${state.user.phone?`<span class="profile-phone">${h(state.user.phone)}</span>`:''}</div>${state.user.premium||state.user.role==='owner'?'<button type="button" class="premium" data-act="go:cp-premium">✦ Zippy Premium</button>':''}${p.bio?`<p class="profile-bio">${h(p.bio)}</p>`:''}</section><div class="profile-groups">${settingsRows()}</div>`}
else if(r==='settings'){header=head(tr('Настройки'),'',true);content=settingsRows()}
else{let x=subpage(r);header=r==='cp-premium'?'<header class="top sub cp-premium-top">'+btn('back','back',tr('Назад'))+'</header>':head(x.title,'',true);content=x.html}root.innerHTML=`<div class="app">${state.demo?trMarkup('<div class="demo-mark">Демонстрация · данные на устройстве</div>'):''}${header}<main class="body ${r==='profile'?'profile-body':r==='cp-premium'?'cp-premium-body':''}">${content}</main>${r==='cp-premium'?storePremiumFooter(storeSession()):nav()}</div>`;if(r==='language'){const field=$('#language-search');if(field)field.oninput=()=>{languageQuery=field.value;$('#languages-list').innerHTML=languageRows()}}let input=$('#page-search');if(input)input.oninput=()=>{state.search=input.value;renderList();if(state.route==='search')scheduleGlobalSearch()};if(r==='privacy'||r==='notifications'||r==='appearance')bindSettings();if(r==='privacy'){const d=$('#phone-discovery');if(d)d.onchange=saveDiscovery}if(r==='devices'&&!state.demo)loadDevices();if(r==='staff'&&!state.demo)loadStaff();if(isStoreRoute(r))bindStorePage(r);updateUnreadBadge()}
function renderList(){const l=$('#list');if(l)l.innerHTML=state.route==='chats'?listChats():state.route==='contacts'?listContacts():listSearch()}
function toggle(label,k,def=false,server=false){let v=server?state.prefs[k]:state.local[k];return `<label class="row"><span class="label">${h(label)}</span><input type="checkbox" class="toggle" data-${server?'pref':'local'}="${k}" ${v??def?'checked':''}></label>`}
function selectRow(label,key,options,def,server=false){let v=(server?state.prefs[key]:state.local[key])??def;return `<label class="row"><span class="label">${h(label)}</span><select data-${server?'pref':'local'}="${key}">${options.map(([a,b])=>`<option value="${h(a)}" ${String(v)===String(a)?'selected':''}>${h(b)}</option>`).join('')}</select></label>`}

let languageQuery='';
function languageRows(){
 const q=languageQuery.trim().toLocaleLowerCase();
 return ZIPPY_LANGUAGE_ORDER.filter(code=>!q||[code,languageName(code),languageName(code,'ru'),languageName(code,'en'),languageName(code,activeLocale())].some(x=>x.toLocaleLowerCase().includes(q))).map(code=>{
 const native=languageName(code),local=languageName(code,activeLocale()),sel=zippyLanguage===code;
 return '<button class="row language-row" data-act="language-set:'+h(code)+'" aria-pressed="'+sel+'"><span class="language-names"><b dir="auto">'+h(native)+'</b><small dir="auto" '+(native===local?'hidden':'')+'>'+h(local)+'</small></span><span class="language-radio '+(sel?'selected':'')+'" aria-hidden="true">'+(sel?ico('check'):'')+'</span></button>'
 }).join('')||'<p class="caption">'+h(tr('Ничего не найдено'))+'</p>'
}
function languagePage(){
 return '<label class="search language-search">'+ico('search')+'<input id="language-search" type="search" value="'+h(languageQuery)+'" autocomplete="off" placeholder="'+h(tr('Поиск языков'))+'" aria-label="'+h(tr('Поиск языков'))+'"></label><div class="section-label" id="language-label">'+h(tr('Язык Zippy'))+'</div><div class="group" id="languages-list">'+languageRows()+'</div><p class="caption" id="language-caption" '+(['ru','en'].includes(activeLocale())?'hidden':'')+'>'+h(tr('Некоторые второстепенные тексты отображаются на английском.'))+'</p>'
}
// Change language without rebuilding the scrolling container, reordering rows,
// losing the search query, or moving the selected language out from under a tap.
function setLanguageInPage(code){
 const body=$('.body'),list=$('#languages-list'),scroll=body?.scrollTop||0;
 if(!chooseLanguage(code))return;
 if(state.route!=='language'||!body||!list){render();return;}
 const title=$('.top h1'),backButton=$('.top [data-act="back"]'),search=$('#language-search'),label=$('#language-label'),caption=$('#language-caption'),demo=$('.demo-mark'),navigation=$('.nav-shell');
 if(title)title.textContent=tr('Язык');
 if(backButton){backButton.setAttribute('aria-label',tr('Назад'));backButton.title=tr('Назад')}
 if(search){search.placeholder=tr('Поиск языков');search.setAttribute('aria-label',tr('Поиск языков'))}
 if(label)label.textContent=tr('Язык Zippy');
 if(caption){caption.textContent=tr('Некоторые второстепенные тексты отображаются на английском.');caption.hidden=['ru','en'].includes(activeLocale())}
 if(demo)demo.textContent=tr('Демонстрация · данные на устройстве');
 for(const button of list.querySelectorAll('.language-row')){
  const id=button.dataset.act.slice('language-set:'.length),native=languageName(id),local=languageName(id,activeLocale()),selected=zippyLanguage===id;
  button.setAttribute('aria-pressed',String(selected));
  const main=button.querySelector('b'),sub=button.querySelector('small'),radio=button.querySelector('.language-radio');
  main.textContent=native;sub.textContent=local;sub.hidden=native===local;
  radio.classList.toggle('selected',selected);radio.innerHTML=selected?ico('check'):'';
 }
 if(navigation)navigation.outerHTML=nav();
 body.scrollTop=scroll;
}
function authLanguagePicker(){
 return '<label class="auth-language">'+ico('globe')+'<select id="auth-language" aria-label="'+h(tr('Язык'))+'">'+ZIPPY_LANGUAGE_ORDER.map(code=>'<option value="'+h(code)+'" '+(zippyLanguage===code?'selected':'')+'>'+h(languageName(code))+'</option>').join('')+'</select></label>'
}

function subpage(r){if(isStoreRoute(r))return storePage(r);switch(r){case'wallpapers':return{title:tr('Обои чата'),html:wallpaperPage()};case'appearance':return{title:tr('Оформление'),html:`${trMarkup("<div class=\"preview\"><span class=\"pmsg\">Привет! Как тебе новый Zippy?</span><span class=\"pmsg out\">Здорово, теперь всё по-новому ⚡</span><span class=\"pmsg\">На связи!</span></div>")}${group(tr('Цвет акцента'),`<div class="swatches">${['','#78a7ff','#86c6d9','#8cb85b','#ed91be','#ffad69'].map((c,i)=>`<button title="${[tr('Фиолетовый'),tr('Голубой'),tr('Бирюзовый'),tr('Зелёный'),tr('Розовый'),tr('Персиковый')][i]}" aria-label="${[tr('Фиолетовый'),tr('Голубой'),tr('Бирюзовый'),tr('Зелёный'),tr('Розовый'),tr('Персиковый')][i]}" data-act="accent:${c||'default'}" class="swatch ${(state.local.accent||'')===c?'sel':''}" style="background:${c||'#aa83ff'}">${(state.local.accent||'')===c?'✓':''}</button>`).join('')}</div>`)}${group(tr('Тема'),`<div class="theme-picker">${[['system',tr('Системная')],['light',tr('Светлая')],['dark',tr('Тёмная')]].map(([k,label])=>`<button class="${(state.local.theme||'dark')===k?'selected':''}" data-act="theme:${k}">${label}</button>`).join('')}</div>`+row('palette',tr('Обои чата'),'go:wallpapers',wallpaperName()))}${group(tr('Текст'),selectRow(tr('Размер сообщений'),'font',[['14',tr('Маленький')],['16',tr('Обычный')],['18',tr('Большой')],['20',tr('Очень большой')]],'16'))}`};case'privacy':return{title:tr('Конфиденциальность'),html:group(tr('Безопасность'),row('shield',tr('Чёрный список'),'blocks')+row('device',tr('Устройства'),'go:devices'))+group(tr('Видимость профиля'),selectRow(tr('Время захода'),'lastSeen',[['everyone',tr('Все')],['nobody',tr('Никто')]],'nobody',true)+selectRow(tr('Кто может писать'),'messagesFrom',[['everyone',tr('Все')],['contacts',tr('Мои контакты')],['nobody',tr('Никто')]],'everyone',true)+selectRow(tr('Кто может добавлять в группы'),'groupInvites',[['everyone',tr('Все')],['contacts',tr('Мои контакты')],['nobody',tr('Никто')]],'everyone',true)+'<label class="row"><span class="label">'+h(tr('Разрешить поиск по моему номеру телефона'))+'</span><input type="checkbox" class="toggle" id="phone-discovery" '+(state.user.profile.discover_by_phone?'checked':'')+'></label>')+`${trMarkup("<p class=\"caption\">Настройки, поддерживаемые сервером, сохраняются в аккаунте. Номер телефона не показывается в публичном профиле.</p>")}`};case'notifications':return{title:tr('Уведомления и звуки'),html:group(tr('Уведомления'),toggle(tr('Предпросмотр сообщений'),'notificationPreview',false,true)+toggle(tr('Звук уведомлений'),'notificationSound',true,true)+toggle(tr('Вибрация в приложении'),'vibration',false))+`${trMarkup("<p class=\"caption\">Системные push-уведомления пока не подключены.</p><button class=\"secondary danger\" data-act=\"reset-notifications\">Сбросить уведомления</button>")}`};case'folders':return{title:tr('Папки с чатами'),html:empty('folder',tr('Организуй переписку'),tr('Распредели чаты по своим папкам.'))+group(tr('Твои папки'),state.local.folders.map(f=>row('folder',f.name,'folder-edit:'+f.id,`${f.peers.length}`)).join('')+row('plus',tr('Создать папку'),'folder-new'))};case'calls':return{title:tr('Звонки'),html:empty('phone',tr('Звонков пока нет'),tr('Аудио- и видеозвонки пока не подключены.'))};case'devices':return{title:tr('Устройства'),html:group(tr('Текущий сеанс'),row('device',navigator.userAgent.includes('Android')?'Android':tr('Веб-браузер'),'noop',tr('Этот сеанс'),'green'))+trMarkup('<div id="devices"></div><button class="secondary danger" data-act="other-sessions">Завершить остальные сеансы</button>')};case'data':return{title:tr('Данные и память'),html:group(tr('Хранилище'),row('data',tr('Использование памяти'),'storage-usage')+row('trash',tr('Очистить кеш приложения'),'cache'))+trMarkup('<p class="caption">Очистка кеша не удаляет сообщения и аккаунт.</p>')};case'stickers':return{title:tr('Стикеры и эмодзи'),html:empty('smile',tr('Эмодзи доступны в чатах'),tr('Наборы стикеров пока не подключены.'),'tab:chats',tr('Открыть чаты'))};case'language':return{title:tr('Язык'),html:languagePage()};case'saved':return{title:tr('Избранное'),html:state.local.saved.length?group('',state.local.saved.map(x=>`<div class="row"><span class="label" style="white-space:pre-wrap;overflow-wrap:anywhere">${h(x)}</span></div>`).join('')):empty('star',tr('Пока ничего нет'),tr('Сохраняй сообщения через меню сообщения.'))};case'about':return{title:tr('О Zippy'),html:`<div class="empty"><img src="icon.svg" width="84" height="84" alt="Zippy"><h2>Zippy</h2><p>Zippy · Rebuild 1.3</p></div>`};case'staff':return{title:tr('Управление'),html:group(tr('Аккаунт'),`${trMarkup("<div class=\"row\"><span class=\"label\">Роль подтверждена сервером</span><span class=\"trail\">")}${h(state.user.role)}</span></div>`)+`<div id="staff"></div>`};default:return{title:'Zippy',html:empty('info',tr('Раздел ещё не готов'),tr('Вернись на главную.'))}}}
function bindSettings(){document.querySelectorAll('[data-local],[data-pref]').forEach(x=>x.onchange=async()=>{let value=x.type==='checkbox'?x.checked:x.value;if(x.dataset.local){state.local[x.dataset.local]=value;saveLocal();applyTheme()}else{let k=x.dataset.pref,old=state.prefs[k];state.prefs[k]=value;if(!await savePrefs()){state.prefs[k]=old;render()}}})}
async function saveDiscovery(e){
 const field=e.currentTarget,enabled=field.checked,u=state.user?.id;if(!u)return;field.disabled=true;
 try{if(!state.demo){const {error}=await state.client.from('zippy_profiles').update({discover_by_phone:enabled}).eq('id',u);if(error)throw error}if(state.user?.id===u){state.user.profile.discover_by_phone=enabled;toast(tr('Сохранено'))}}
 catch{field.checked=!enabled;toast(tr('Не удалось сохранить'))}finally{field.disabled=false}
}
async function savePrefs(){if(state.demo){state.local.demoPrefs=state.prefs;saveLocal();return true}try{let {error}=await state.client.from('zippy_privacy').upsert({user_id:state.user.id,settings:state.prefs,updated_at:new Date().toISOString()});if(error)throw error;toast(tr('Сохранено'));return true}catch{toast(tr('Не удалось сохранить настройки'));return false}}
async function refreshPrefs(){if(state.demo){state.prefs=state.local.demoPrefs||{};return}const {data,error}=await state.client.from('zippy_privacy').select('settings').eq('user_id',state.user.id).maybeSingle();if(!error)state.prefs=data?.settings||{}}
const demoPeople=[{id:'d1',display_name:'Алекс',username:'alex_demo'},{id:'d2',display_name:'Саша',username:'sasha_demo'},{id:'d3',display_name:'Команда Zippy',username:'zippy_demo'}];
function demoStart(){state.demo=true;state.user={id:'demo',profile:{display_name:'Мой профиль',username:'demo'},role:'user',premium:false};readLocal();if(state.local.demoProfile)state.user.profile=state.local.demoProfile;state.local.demoMessages??=[{id:'m1',sender_id:'d1',recipient_id:'demo',body:'Привет! Проверяем новый дизайн?',created_at:new Date(Date.now()-60000).toISOString(),kind:'text'},{id:'m2',sender_id:'demo',recipient_id:'d1',body:'Да, всё готово ⚡',created_at:new Date().toISOString(),kind:'text'},{id:'m3',sender_id:'d2',recipient_id:'demo',body:'До встречи!',created_at:new Date(Date.now()-1800000).toISOString(),kind:'text'}];if(!state.local.demoInitialized){state.local.contacts=[...demoPeople];state.contacts=state.local.contacts;state.local.demoInitialized=true;saveLocal()}state.route='chats';state.stack=[];refreshPrefs();refreshInbox();render()}
// Only explicitly configured providers may be shown.
const OAUTH_LABELS=Object.freeze({'google':'Google','custom:yandex':'Яндекс ID'});
let oauthPending=false,linkPending=false;
const LINK_INTENT_KEY='zippy:oauth-link-intent';
function linkIntent(){
 try{
  const v=JSON.parse(sessionStorage.getItem(LINK_INTENT_KEY)||'null');
  return v&&typeof v.id==='string'&&Object.hasOwn(OAUTH_LABELS,v.provider)&&Number.isFinite(v.at)&&Date.now()-v.at>=0&&Date.now()-v.at<15*60*1000?v:null;
 }catch{return null}
}
function clearLinkIntent(){try{sessionStorage.removeItem(LINK_INTENT_KEY)}catch{}}
function setLinkIntent(id,provider){try{sessionStorage.setItem(LINK_INTENT_KEY,JSON.stringify({id,provider,at:Date.now()}))}catch{}}
function userProviders(user){
 return Array.isArray(user?.identities)?[...new Set(user.identities.map(i=>i?.provider).filter(p=>typeof p==='string'))]:[];
}
function canLinkProvider(provider){
 return !!state.user&&!state.demo&&!state.user.blocked&&!linkPending&&!restoringSession&&window.ZIPPY_CONFIG?.oauthLinkEnabled===true&&enabledOAuthProviders().includes(provider)&&!state.user.providers?.includes(provider);
}
function loginMethods(){
 const connected=state.user?.providers||[];
 const methods=[];
 if(state.user?.phone)methods.push('<div class="row"><span class="tile green">'+ico('phone')+'</span><span class="label">'+h(tr('Номер телефона'))+'</span><span class="trail">'+h(tr('Подключён'))+'</span></div>');
 if(state.user?.emailConfirmed)methods.push('<div class="row"><span class="tile">'+ico('user')+'</span><span class="label">'+h(tr('Электронная почта'))+'</span><span class="trail">'+h(tr('Подключён'))+'</span></div>');
 for(const [provider,label] of Object.entries(OAUTH_LABELS))if(connected.includes(provider))methods.push('<div class="row"><span class="tile purple">'+ico('shield')+'</span><span class="label">'+h(label)+'</span><span class="trail">'+h(tr('Подключён'))+'</span></div>');
 const available=enabledOAuthProviders().filter(canLinkProvider);
 const choices=available.map(provider=>'<button class="row" data-act="link-provider:'+h(provider)+'"><span class="tile purple">'+ico('plus')+'</span><span class="label">'+h(OAUTH_LABELS[provider])+'</span><span class="accent">'+h(tr('Привязать'))+'</span></button>').join('');
 sheet(tr('Способы входа'),(methods.length?group(tr('Подключённые способы'),methods.join('')):'')+(choices?group(tr('Добавить способ входа'),choices):(!state.demo?'<p class="caption">'+h(tr('Другие способы входа пока не подключены.'))+'</p>':''))+'<p class="caption">'+h(tr('Привязка сохраняет текущий профиль и переписки.'))+'</p>');
}
function linkProviderSheet(provider){
 if(!canLinkProvider(provider))return;
 const reauth=!!state.user.phone;
 const s=sheet(OAUTH_LABELS[provider],'<p class="caption">'+h(tr('Подключи этот сервис к текущему аккаунту.'))+'</p><form id="link-form">'+(reauth?'<input type="password" name="password" placeholder="'+h(tr('Пароль'))+'" aria-label="'+h(tr('Пароль'))+'" autocomplete="current-password" required>':'')+'<button class="primary" type="submit">'+h(tr('Привязать'))+'</button><p class="error" role="status"></p></form>');
 s.querySelector('form').onsubmit=async e=>{
  e.preventDefault();
  const b=e.currentTarget.querySelector('button'),status=e.currentTarget.querySelector('.error');
  const password=reauth?String(new FormData(e.currentTarget).get('password')||''):'';
  b.disabled=true;status.textContent='';
  try{await startProviderLink(provider,password)}
  catch{status.textContent=tr('Не удалось привязать способ входа. Проверь пароль и настройки подключения.');b.disabled=false}
 };
}
async function startProviderLink(provider,password=''){
 if(!canLinkProvider(provider)||!state.client)throw new Error('Unavailable');
 const id=state.user.id,epoch=authEpoch,c=state.client,redirect=window.ZIPPY_CONFIG.oauthRedirect;
 if(redirect!=='https://grishakov66.github.io/Zippy/')throw new Error('Invalid callback');
 linkPending=true;
 try{
  // Reverify the current account and reauthenticate phone users. Never look up
  // or select a profile using a phone supplied by an outside provider.
  const verified=await c.auth.getUser(),u=verified.data?.user;
  if(verified.error||!u||u.id!==id||epoch!==authEpoch||state.user?.id!==id||userProviders(u).includes(provider))throw new Error('Identity check failed');
  if(u.phone){
   if(!password)throw new Error('Password required');
   const r=await c.auth.signInWithPassword({phone:normalizePhone(u.phone.startsWith('+')?u.phone:'+'+u.phone),password});
   if(r.error||!r.data?.session||r.data.user?.id!==id||epoch!==authEpoch||state.user?.id!==id)throw new Error('Reauthentication failed');
  }
  setLinkIntent(id,provider);
  const r=await c.auth.linkIdentity({provider,options:{redirectTo:redirect}});
  if(r.error)throw r.error;
 }catch(e){clearLinkIntent();linkPending=false;throw e}
}

function enabledOAuthProviders(){
 const configured=window.ZIPPY_CONFIG?.oauthProviders;
 return Array.isArray(configured)?[...new Set(configured)].filter(p=>Object.hasOwn(OAUTH_LABELS,p)):[];
}
function oauthButtons(){
 if(state.authMode==='reset')return '';
 const providers=enabledOAuthProviders();
 if(!providers.length)return '';
 return '<div class="oauth-options">'+providers.map(p=>'<button class="secondary oauth-button" type="button" data-act="oauth:'+h(p)+'" '+(restoringSession||oauthPending?'disabled':'')+'>'+h(tr('Войти'))+' · '+h(OAUTH_LABELS[p])+'</button>').join('')+'<p class="oauth-note">'+h(tr('Уже есть аккаунт? Войди по номеру и привяжи сервис в профиле.'))+'</p></div>';
}
async function startOAuth(provider){
 if(state.user||restoringSession||oauthPending||state.authMode==='reset'||!state.client||!enabledOAuthProviders().includes(provider))return;
 const status=$('#auth-status');
 const redirect=window.ZIPPY_CONFIG.oauthRedirect;
 if(redirect!=='https://grishakov66.github.io/Zippy/'){if(status)status.textContent=tr('Ошибка входа');return;}
 oauthPending=true;
 document.querySelectorAll('.auth button').forEach(b=>b.disabled=true);
 if(status)status.textContent=tr('Подключение…');
 try{
  const result=await state.client.auth.signInWithOAuth({provider,options:{redirectTo:redirect}});
  if(result.error)throw result.error;
  // Supabase's browser client validates the provider callback and navigates to it.
  // Never identify a user by their display name or an unverified phone number.
 }catch{
  oauthPending=false;
  renderAuth(tr('Ошибка входа'));
 }
}
// The MAX deep link opens this bot's mini-app; no phone, password or session is sent.
function maxLoginLink(){
 if(state.authMode==='reset')return '';
 return '<a class="secondary max-login-link" href="https://max.ru/id540700634379_1_bot?startapp">'+h(tr('Регистрация через MAX'))+'</a>';
}
let maxReturnLoginId='';
try{
 const match=/^#zippy-login=(ZP-[0-9A-F]{16})$/.exec(location.hash);
 if(match){maxReturnLoginId=match[1];history.replaceState(null,'',location.pathname+location.search)}
}catch{}
function renderAuth(message=''){
 if(state.authMode==='register')state.authMode='login';
 const reset=state.authMode==='reset';
 const input=reset?'<input name="phone" type="tel" autocomplete="tel" required placeholder="'+h(tr('Номер телефона'))+'">':'<input name="phone" type="text" autocomplete="username" required placeholder="'+h(tr('Номер телефона или Zippy ID'))+'" aria-label="'+h(tr('Номер телефона или Zippy ID'))+'">';
 root.innerHTML=`<main class="auth"><div class="title"><img class="brand" src="icon.svg" alt="Zippy"><h1>${tr(reset?'Восстановление':'Привет, это Zippy')}</h1><p>${tr(reset?'Для восстановления нужен доступ к номеру.':'Войди, чтобы продолжить общение.')}</p></div><form id="auth-form">${input}${reset?'':'<input name="password" type="password" minlength="8" autocomplete="current-password" required placeholder="'+h(tr('Пароль'))+'">'}<button class="primary" type="submit">${tr(reset?'Отправить код':'Войти')}</button><div class="status" id="auth-status" role="status">${h(message)}</div></form>${maxLoginLink()}<div class="split">${reset?'<button class="link" data-act="auth:login">'+h(tr('Вход'))+'</button>':'<button class="link" data-act="auth:reset">'+h(tr('Забыл пароль?'))+'</button>'}</div></main>`;
 $('.auth').insertAdjacentHTML('beforeend',authLanguagePicker());$('#auth-form').onsubmit=authSubmit;if(!reset&&maxReturnLoginId){const field=$('#auth-form').querySelector('input[name=phone]');if(field){field.value=maxReturnLoginId;field.oninput=()=>{maxReturnLoginId=field.value}}}$('#auth-form').querySelector('button').disabled=restoringSession;const lang=$('#auth-language');if(lang)lang.onchange=()=>{if(chooseLanguage(lang.value))renderAuth()}
}
function normalizePhone(raw){let s=String(raw).trim().replace(/[\s()-]/g,'');if(/^8\d{10}$/.test(s))s='+7'+s.slice(1);if(/^7\d{10}$/.test(s))s='+'+s;return /^\+[1-9]\d{7,14}$/.test(s)?s:null}
function zippyIdEmail(value){const match=/^ZP-([0-9a-f]{16})$/i.exec(String(value||'').trim());return match?'zippy-'+match[1].toLowerCase()+'@zippy.invalid':null}
async function authSubmit(e){
 e.preventDefault();if(restoringSession||oauthPending)return;
 const f=e.currentTarget,fd=new FormData(f),identity=fd.get('phone'),phone=normalizePhone(identity),email=zippyIdEmail(identity),status=$('#auth-status'),b=f.querySelector('button');
 if(!phone&&!email){status.textContent=tr('Укажи номер с кодом страны или Zippy ID.');return}
 if(!state.client){status.textContent=tr('Не удалось подключиться к серверу. Проверь интернет.');return}
 b.disabled=true;status.textContent=tr('Подключение…');
 try{
  const c=state.client;
  if(state.authMode==='reset'){
   if(!phone){status.textContent=tr('Для восстановления по SMS нужен номер телефона.');return}
   const result=await c.auth.signInWithOtp({phone,options:{shouldCreateUser:false}});
   if(result.error)throw result.error;await otpFlow(phone,true);return
  }
  const password=String(fd.get('password')||'');
  const result=await c.auth.signInWithPassword(email?{email,password}:{phone,password});
  if(result.error)throw result.error;
  if(!result.data.session)throw new Error(tr('Ошибка входа'));
  if(email&&(result.data.user?.email!==email||result.data.user?.app_metadata?.zippy_auth_method!=='max')){
   await c.auth.signOut({scope:'local'});throw new Error(tr('Неверный логин или пароль.'))
  }
  maxReturnLoginId='';await openAccount();
 }catch(err){status.textContent=/invalid login credentials/i.test(err.message)?tr('Неверный логин или пароль.'):/fetch|network/i.test(err.message)?tr('Нет соединения с сервером.'):err.message||tr('Ошибка входа')}
 finally{b.disabled=false}
}
async function otpFlow(phone,reset){const s=sheet(tr('Подтверждение номера'),`${trMarkup("<form id=\"otp-form\"><p class=\"muted\">Введи код из SMS.</p><input name=\"otp\" inputmode=\"numeric\" autocomplete=\"one-time-code\" placeholder=\"Код подтверждения\" required>")}${reset?trMarkup('<input name="password" type="password" minlength="8" autocomplete="new-password" placeholder="Новый пароль" required>'):''}<label class="muted">${reset?'':trMarkup('<input type="checkbox" required name="consent"> Я согласен на обработку данных для создания аккаунта.')}${trMarkup("</label><button class=\"primary\">Подтвердить</button><div class=\"error\" id=\"otp-error\"></div></form>")}`);s.querySelector('form').onsubmit=async e=>{e.preventDefault();let fd=new FormData(e.target),b=e.target.querySelector('button');b.disabled=true;try{let c=state.client,r=await c.auth.verifyOtp({phone,token:String(fd.get('otp')).trim(),type:'sms'});if(r.error)throw r.error;r=reset?await c.auth.updateUser({password:fd.get('password')}):await c.auth.updateUser({data:{privacy_accepted_at:new Date().toISOString(),privacy_version:'1'}});if(r.error){await c.auth.signOut();throw r.error}closeSheet();await openAccount()}catch(err){s.querySelector('#otp-error').textContent=err.message||tr('Не удалось подтвердить номер')}finally{b.disabled=false}}}
async function openAccount(savedSession=null){
 if(sessionLoading)return false;
 sessionLoading=true;
 const epoch=authEpoch,c=state.client;
 try{
  // Data requests can run concurrently with server authentication; nothing is
  // shown until the user, role, block status and profile have all been verified.
  const userCheck=c.auth.getUser();
  const id=savedSession?.user?.id||(await userCheck).data?.user?.id;
  if(!id){const result=await userCheck;throw result.error||new Error(tr('Нет активного аккаунта'))}
  const [verified,role,profile,prefs]=await Promise.all([
   userCheck,
   c.from('zippy_roles').select('role,blocked,premium,verified').eq('user_id',id).single(),
   c.from('zippy_profiles').select('*').eq('id',id).single(),
   c.from('zippy_privacy').select('settings').eq('user_id',id).maybeSingle()
  ]);
  if(epoch!==authEpoch)return false;
  if(verified.error||!verified.data.user||verified.data.user.id!==id)throw verified.error||new Error(tr('Нет активного аккаунта'));
  if(role.error||profile.error)throw role.error||profile.error;
  if(role.data.blocked){await c.auth.signOut();throw new Error(tr('Аккаунт заблокирован.'))}
  const u=verified.data.user;
  const intent=savedSession?linkIntent():null;
  if(intent){clearLinkIntent();if(intent.id!==u.id){await c.auth.signOut({scope:'local'});throw new Error(tr('Не удалось привязать способ входа.'))}}
  const providers=userProviders(u);
  state.user={id:u.id,phone:u.phone,providers,emailConfirmed:!!u.email_confirmed_at,profile:profile.data,...role.data};state.demo=false;
  state.prefs=prefs.error?{}:prefs.data?.settings||{};
  readLocal();try{let old=JSON.parse(localStorage.getItem('zippy-account:'+u.id+':zippy_fixed_v01')||'{}');let contacts=old.contacts?.personal||[];if(!state.local.migrated){for(const x of contacts)if(x.serverId&&!state.contacts.some(p=>p.id===x.serverId))state.contacts.push({id:x.serverId,display_name:x.name,username:x.username});state.local.migrated=true;saveLocal()}}catch{}
  state.route='chats';state.stack=[];state.filter='all';cloudSaved=[];
  render();
  if(intent)toast(tr(providers.includes(intent.provider)?'Способ входа привязан':'Не удалось привязать способ входа.'),2000,true);
  else if(savedSession)toast(tr('Вход выполнен автоматически'),2000,true);
  startRealtime();syncContacts();refreshSaved();refreshInbox();refreshRooms();refreshOwnProfilePhoto();beat();return true;
 }finally{sessionLoading=false}
}
async function initialize(){
 restoringSession=true;renderAuth();let failure='';
 try{
  if(window.supabase&&window.ZIPPY_CONFIG){
   state.client=window.supabase.createClient(ZIPPY_CONFIG.url,ZIPPY_CONFIG.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
   state.client.auth.onAuthStateChange(event=>{
    if(event==='SIGNED_OUT'&&!state.demo){
     authEpoch++;resetStoreSession();disposeProfilePhotoUI(conversationProfileReturn);conversationProfileReturn=null;stopRealtime();clearToast();clearLinkIntent();linkPending=false;
     if(state.user){state.user=null;state.inbox=[];state.rooms=[];state.contacts=[];state.local={};state.prefs={};closeSheet();renderAuth()}
    }
   });
   const epoch=authEpoch,r=await state.client.auth.getSession();
   if(r.error)throw r.error;
   if(epoch===authEpoch&&r.data.session&&!state.demo)await openAccount(r.data.session);
  }
 }catch(err){if(!state.user)failure=tr('Не удалось восстановить сеанс. Войди снова.')}
 finally{
  restoringSession=false;
  if(!state.user){const f=$('#auth-form');if(f)f.querySelector('button').disabled=false;document.querySelectorAll('.oauth-button').forEach(b=>b.disabled=false);if(failure){const status=$('#auth-status');if(status)status.textContent=failure}}
 }
 clearInterval(refreshTimer);refreshTimer=setInterval(()=>{if(!state.user||document.hidden)return;if(isChat())loadMessages();else if(['chats','search','contacts'].includes(state.route)){refreshInbox();refreshRooms();if(state.route==='contacts')syncContacts()}else if(state.route==='saved')refreshSaved()},4000);setInterval(beat,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state.user){queueChatRefresh();beat();syncContacts()}})
}
async function beat(){if(!state.user||state.demo||document.hidden)return;refreshOwnProfilePhoto();try{let c=state.client;await c.from('zippy_presence').upsert({user_id:state.user.id,last_seen:new Date().toISOString()});let {data,error}=await c.from('zippy_roles').select('role,blocked,premium,verified').eq('user_id',state.user.id).single();if(!error&&data){if(data.blocked){await c.auth.signOut();return}const changed=state.user.premium!==data.premium||state.user.role!==data.role;Object.assign(state.user,data);if(changed&&state.route==='cp-premium')render()}}catch{}}
// Refresh cached contacts as well as chat participants; server identities always win.

async function getProfiles(ids){
 if(!ids.length)return [];
 const batches=[];for(let i=0;i<ids.length;i+=100)batches.push(ids.slice(i,i+100));
 const r=await Promise.all(batches.map(batch=>state.client.from('zippy_profiles').select('id,display_name,username,avatar_url').in('id',batch)));
 const bad=r.find(x=>x.error);if(bad)throw bad.error;return r.flatMap(x=>x.data||[]);
}
const validUuid=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
async function syncContacts(){
 if(!state.user||state.demo||contactLoad)return;contactLoad=true;const u=state.user.id,c=state.client,epoch=authEpoch;
 try{
  if(!state.local.contactsSynced){
   const ids=[...new Set(state.contacts.map(x=>x.id))].filter(x=>validUuid(x)&&x!==u);
   if(ids.length){const profiles=await getProfiles(ids);if(state.user?.id!==u||epoch!==authEpoch)return;const rows=profiles.map(x=>({owner_id:u,contact_id:x.id}));if(rows.length){const r=await c.from('zippy_contacts').upsert(rows,{onConflict:'owner_id,contact_id',ignoreDuplicates:true});if(r.error)throw r.error}}
   if(state.user?.id!==u||epoch!==authEpoch)return;state.local.contactsSynced=true;saveLocal()
  }
  const nickVersion=contactNameVersion,r=await c.from('zippy_contacts').select('contact_id,created_at,nickname').order('created_at',{ascending:true}).limit(1000);
  if(r.error||!Array.isArray(r.data))throw r.error||Error('contacts');
  const ps=await getProfiles(r.data.map(x=>x.contact_id)),map=new Map(ps.map(p=>[p.id,p]));
  if(state.user?.id!==u||epoch!==authEpoch||nickVersion!==contactNameVersion)return;
  const next=r.data.filter(x=>map.has(x.contact_id)).map(x=>({...map.get(x.contact_id),nickname:x.nickname||null}));
  if(JSON.stringify(next)!==JSON.stringify(state.contacts)){state.contacts=next;state.local.contacts=next;saveLocal();renderList()}
 }catch{}finally{contactLoad=false}
}
async function refreshInbox(){
 if(!state.user||state.busy)return;state.busy=true;const u=state.user.id,epoch=authEpoch;
 try{
  let data,people;
  if(state.demo){data=[...state.local.demoMessages].sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at));people=demoPeople}
  else{
   let res;try{res=await state.client.rpc('zippy_inbox_summary')}catch{}
   if(res&&!res.error&&Array.isArray(res.data)&&res.data.every(x=>x.peer_id)){
    data=res.data.map(x=>({id:x.last_id,peer_id:x.peer_id,body:x.body,kind:x.kind,created_at:x.created_at,unread:Number(x.unread)||0}));
   }else{
    const r=await state.client.from('zippy_messages').select('sender_id,recipient_id,body,created_at,kind').or('sender_id.eq.'+u+',recipient_id.eq.'+u).order('created_at',{ascending:false}).limit(500);
    if(r.error)throw r.error;data=r.data||[];
   }
   const ids=[...new Set([...state.contacts.map(p=>p.id),...data.map(m=>m.peer_id||(m.sender_id===u?m.recipient_id:m.sender_id))])].filter(Boolean);
   people=await getProfiles(ids);
  }
  if(state.user?.id!==u||epoch!==authEpoch)return;
  const byId=new Map(people.map(p=>[p.id,p]));
  const updated=state.contacts.map(p=>({...p,...byId.get(p.id)}));
  const contactChanged=JSON.stringify(updated)!==JSON.stringify(state.contacts);
  if(contactChanged){state.contacts=updated;state.local.contacts=updated;saveLocal()}
  const latest=new Map();for(const x of data){const id=x.peer_id||(x.sender_id===u?x.recipient_id:x.sender_id);if(id&&!latest.has(id))latest.set(id,x)}
  const next=Array.from(latest).map(([id,last])=>({...state.contacts.find(x=>x.id===id),...byId.get(id),id,last,unread:last.unread||0}));
  if(contactChanged||JSON.stringify(next)!==JSON.stringify(state.inbox)){state.inbox=next;renderList();updateUnreadBadge()}
 }catch{if(state.user?.id===u&&state.route==='chats'&&!state.inbox.length&&$('#list'))$('#list').innerHTML=empty('info',tr('Не удалось загрузить чаты'),tr('Проверь подключение к интернету.'),'refresh',tr('Повторить'))}
 finally{state.busy=false}
}
function updateUnreadBadge(){
 const b=document.querySelector('[data-act="tab:chats"]'),n=state.inbox.reduce((sum,p)=>sum+(Number(p.unread)||0),0);
 if(!b)return;b.querySelector('.nav-unread')?.remove?.();if(n){const badge=document.createElement('span');badge.className='nav-unread';badge.textContent=n>99?'99+':String(n);b.append(badge)}
}
async function refreshRooms(){
 if(!state.user||state.demo||roomLoad)return;roomLoad=true;const u=state.user.id,epoch=authEpoch;
 try{const {data,error}=await state.client.from('zippy_rooms').select('*').order('created_at',{ascending:false});if(!error&&Array.isArray(data)&&state.user?.id===u&&epoch===authEpoch&&JSON.stringify(state.rooms)!==JSON.stringify(data)){state.rooms=data;renderList()}}catch{}finally{roomLoad=false}
}
function usernamePattern(value){return String(value).trim().replace(/^@/,'').replace(/[_%\\]/g,'\\$&')}

function contactSheet(){
 const s=sheet(tr('Новый контакт'),'<div class="tabs mode-tabs"><button class="tab active" data-mode="username">'+h(tr('Имя пользователя'))+'</button><button class="tab" data-mode="phone">'+h(tr('Телефон'))+'</button></div><form id="find-account"><input id="account-query" placeholder="'+h(tr('Имя пользователя или имя'))+'" autocomplete="off" required><button class="primary">'+h(tr('Найти'))+'</button></form><p class="caption" id="search-help">'+h(tr('Поиск только среди зарегистрированных аккаунтов Zippy.'))+'</p><div id="account-result"></div>');
 let mode='username',serial=0;const input=s.querySelector('#account-query'),res=s.querySelector('#account-result');
 s.querySelectorAll('[data-mode]').forEach(x=>x.onclick=()=>{mode=x.dataset.mode;serial++;s.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b===x));input.placeholder=mode==='username'?tr('Имя пользователя или имя'):tr('Номер с кодом страны');input.value='';res.textContent='';s.querySelector('#search-help').textContent=mode==='phone'?tr('По номеру находятся только пользователи, разрешившие поиск.'):tr('Поиск только среди зарегистрированных аккаунтов Zippy.')});
 s.querySelector('form').onsubmit=async e=>{
  e.preventDefault();const val=input.value.trim(),stamp=++serial,u=state.user?.id;res.textContent=tr('Поиск…');if(!u)return;
  try{
   let people=[];
   if(state.demo)people=mode==='username'?demoPeople.filter(x=>x.username===val.replace(/^@/,'')):[];
   else if(mode==='phone'){
    const phone=normalizePhone(val);if(!phone){res.textContent=tr('Введи номер с кодом страны.');return}
    const r=await state.client.rpc('zippy_find_phone',{p_phone:phone});if(r.error)throw r.error;people=Array.isArray(r.data)?r.data:r.data?[r.data]:[];
   }else{
    const q=val.replace(/^@/,'');if(q.length<3||q.length>80){res.textContent=tr('Введи не менее 3 символов.');return}
    const pattern=usernamePattern(q);
    const [a,b]=await Promise.all([state.client.from('zippy_profiles').select('id,display_name,username,avatar_url').ilike('username',pattern+'%').limit(12),state.client.from('zippy_profiles').select('id,display_name,username,avatar_url').ilike('display_name','%'+pattern+'%').limit(12)]);
    if(a.error||b.error)throw a.error||b.error;people=[...new Map([...(a.data||[]),...(b.data||[])].map(p=>[p.id,p])).values()];
   }
   if(stamp!==serial||!s.isConnected||state.user?.id!==u)return;
   people=people.filter(p=>p.id!==u).slice(0,20);if(!people.length){res.textContent=tr('Доступный аккаунт не найден.');return}
   res.innerHTML=people.map(p=>personRow(p,p.username?'@'+p.username:tr('Найден аккаунт'),'','found:'+p.id)).join('');
   res.querySelectorAll('button').forEach(button=>button.onclick=async e=>{e.stopPropagation();const p=people.find(p=>p.id===button.dataset.peer);if(!p)return;button.disabled=true;if(await addContact(p)){closeSheet();openChat(p)}else button.disabled=false});
  }catch{if(stamp===serial&&s.isConnected)res.textContent=tr('Не удалось выполнить поиск.')}
 };
}
async function addContact(p){
 if(!state.user||!p?.id||p.id===state.user.id)return false;if(state.contacts.some(x=>x.id===p.id))return true;
 const u=state.user.id;
 try{if(!state.demo){const {error}=await state.client.from('zippy_contacts').upsert({owner_id:u,contact_id:p.id},{onConflict:'owner_id,contact_id',ignoreDuplicates:true});if(error)throw error}
  if(state.user?.id!==u)return false;state.contacts.push({id:p.id,display_name:name(p),username:p.username,avatar_url:p.avatar_url});state.local.contacts=state.contacts;saveLocal();return true
 }catch{toast(tr('Не удалось добавить контакт'));return false}
}
function newSheet(){sheet(tr('Новое сообщение'),group('',row('plus',tr('Новый контакт'),'contact')+row('group',tr('Новая группа'),'create:group')+row('channel',tr('Новый канал'),'create:channel'))+(state.contacts.length?`${trMarkup("<div class=\"section-label\">Контакты Zippy</div>")}${state.contacts.map(p=>personRow(p)).join('')}`:empty('users',tr('Контактов пока нет'),tr('Найди пользователя по имени или телефону.'),'contact',tr('Найти'))))}
function openChat(p){if(!p||p.id===state.user?.id)return;clearTimeout(typingTimer);messageSeq++;activeMessageLoad=null;messageLimit=100;messageHasMore=false;chatLoadError=false;closeSheet();state.stack.push(state.route);state.route='chat';state.peer=p;state.room=null;state.msgs=[];state.reply=null;state.blocked=false;state.reactions=[];state.receipts=[];renderChat();loadMessages();checkBlock();loadPresence()}
function openRoom(r){if(!r)return;clearTimeout(typingTimer);messageSeq++;activeMessageLoad=null;messageLimit=100;messageHasMore=false;chatLoadError=false;state.blocked=false;state.reactions=[];state.receipts=[];closeSheet();state.stack.push(state.route);state.route='roomchat';state.room=r;state.peer=null;state.msgs=[];state.reply=null;renderChat();loadMessages()}
// Compact title capsule, with separate actions pinned to the opposite edge.
function conversationHeader(title,portrait,subtitle='',action='',actions=''){
 const label='<span class="chat-info"><b dir="auto">'+h(title)+'</b>'+(subtitle?'<small id="presence" dir="auto">'+h(subtitle)+'</small>':'')+'</span>';
 const capsule=action?'<button class="conversation-title'+(action==='saved-info'?' saved-title':'')+'" data-act="'+h(action)+'" type="button" aria-label="'+h(title)+'">'+portrait+label+'</button>':'<div class="conversation-title saved-title">'+portrait+'<h1 dir="auto">'+h(title)+'</h1></div>';
 return '<header class="chat-top conversation-top">'+btn('back','back',tr('Назад'),'conversation-back')+capsule+(actions?'<div class="conversation-actions">'+actions+'</div>':'')+'</header>'
}
function savedSearch(){
 const panel=sheet(tr('Поиск в переписке'),'<label class="search">'+ico('search')+'<input id="saved-search" type="search" autocomplete="off" placeholder="'+h(tr('Текст сообщения'))+'" aria-label="'+h(tr('Поиск'))+'"></label><div id="saved-results"></div>');
 const input=panel.querySelector('#saved-search'),results=panel.querySelector('#saved-results');
 function update(){const q=input.value.trim().toLocaleLowerCase(),items=savedItems().map(x=>x.body).filter(x=>String(x).toLocaleLowerCase().includes(q));results.innerHTML=items.length?group('',items.map(x=>'<div class="row"><span class="label" style="white-space:pre-wrap;overflow-wrap:anywhere">'+h(x)+'</span></div>').join('')):'<p class="caption">'+h(tr('Нет совпадений'))+'</p>'}
 input.oninput=update;update()
}
// Saved messages retain their existing account-specific local storage format.
// Notes written here are not sent to another user or to a backend.
function persistSaved(next){
 const previous=state.local.saved;
 state.local.saved=next;
 try{localStorage.setItem(storageKey(),JSON.stringify(state.local));return true}
 catch{state.local.saved=previous;toast(tr('Не удалось сохранить на устройстве'));return false}
}
function appendSavedText(body){return persistSaved([...state.local.saved,body])}
function drawSavedChat(scroll=false){
 const history=$('#saved-history');if(!history)return;
 const items=savedItems().map(x=>x.body);
 history.innerHTML=items.length?items.map((body,index)=>'<button type="button" class="msg me saved-note" data-act="saved-message:'+index+'" dir="auto">'+h(body)+'</button>').join(''):
 '<div class="saved-empty-card"><div class="saved-empty-icon">'+ico('chat')+'</div><h3>'+h(tr('Здесь пока нет сообщений'))+'</h3><p>'+h(tr('Отправь первое сообщение.'))+'</p></div>';
 if(scroll)history.scrollTop=history.scrollHeight;
}
function renderSavedChat(){
 const header=conversationHeader(tr('Избранное'),'<span class="avatar small saved-avatar">'+ico('star')+'</span>','','saved-info',btn('search','saved-search',tr('Поиск в переписке'),'flat')+btn('more','saved-options',tr('Меню'),'flat'));
 root.innerHTML='<div class="app">'+(state.demo?trMarkup('<div class="demo-mark">Демонстрация · данные на устройстве</div>'):'')+'<div class="chat-screen saved-conversation">'+header+
 '<div class="history saved-history" id="saved-history" role="log" aria-live="polite"></div><div id="emoji-panel" hidden class="emoji-panel">'+['😀','😂','😍','❤️','👍','🔥','👏','🎉','😎','🤔','😢','😮','⚡','✨','🎈','💙'].map(e=>'<button type="button" data-act="emoji:'+h(e)+'">'+e+'</button>').join('')+'</div>'+
 '<form class="composer saved-composer" id="composer">'+btn('clip','attach',tr('Вложения'))+'<div class="compose-field"><textarea id="message" placeholder="'+h(tr('Сообщение'))+'" aria-label="'+h(tr('Сообщение'))+'" rows="1" maxlength="6000" dir="auto"></textarea>'+btn('smile','emoji-panel',tr('Эмодзи'),'flat')+'</div><button class="round send" id="send-btn" type="button" data-act="mic" aria-label="'+h(tr('Голосовое сообщение'))+'">'+ico('mic')+'</button></form></div></div>';
 drawSavedChat(true);refreshSaved();
 const form=$('#composer'),input=$('#message'),send=$('#send-btn');
 input.oninput=()=>{
  input.style.height='auto';input.style.height=Math.min(120,input.scrollHeight)+'px';
  const filled=!!input.value.trim();send.type=filled?'submit':'button';send.dataset.act=filled?'':'mic';send.setAttribute('aria-label',filled?tr('Отправить'):tr('Голосовое сообщение'));send.innerHTML=ico(filled?'send':'mic');
 };
 form.onsubmit=async e=>{
  e.preventDefault();if(state.route!=='saved'||!state.user||send.disabled)return;const raw=input.value,body=raw.trim();
  if(!body||body.length>6000)return;if(state.demo){if(appendSavedText(body)){input.value='';input.oninput();drawSavedChat(true)}return}send.disabled=true;
  try{if(await cloudAppendSaved(body)&&input.isConnected){if(input.value===raw){input.value='';input.oninput()}drawSavedChat(true)}}finally{send.disabled=false}
 };
 input.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();form.requestSubmit()}};
}
function savedMessageMenu(index){
 if(!Number.isInteger(index)||index<0||index>=savedItems().length)return;
 const item=savedItems()[index],body=item.body;
 sheet(tr('Действия с сообщением'),'<div class="preview" style="white-space:pre-wrap;overflow-wrap:anywhere">'+h(body)+'</div>'+group('',row('copy',tr('Копировать'),'saved-copy:'+index)+(!item.local?row('edit',tr('Редактировать'),'saved-edit:'+index):'')+row('trash',tr('Удалить'),'saved-delete:'+index)))
}
function renderChat(){let p=state.peer,r=state.room,room=state.route==='roomchat';if(!p&&!r){back();return}const title=room?r.title:contactDisplayName(p),known=room||state.contacts.some(x=>x.id===p.id);root.innerHTML=`<div class="app">${state.demo?trMarkup('<div class="demo-mark">Демонстрация · данные на устройстве</div>'):''}<div class="chat-screen">${conversationHeader(title,room?`<span class="avatar small">${ico(r.kind==='channel'?'channel':'group')}</span>`:avatar(p,'small'),room?(r.kind==='channel'?tr('Канал'):tr('Группа')):tr('Статус скрыт'),'peer-info',btn('search','chat-search',tr('Поиск в переписке'),'flat')+btn('more','peer-menu',tr('Меню'),'flat'))}${!known?trMarkup('<div class="notice" id="unknown">Пользователя нет в контактах.<div class="actions"><button class="text-button danger" data-act="block">Заблокировать</button><button class="text-button" data-act="add-contact">Добавить</button></div></div>'):''}<div class="history" id="history"></div><div id="reply"></div><div id="emoji-panel" hidden class="emoji-panel">${['😀','😂','😍','❤️','👍','🔥','👏','🎉','😎','🤔','😢','😮','⚡','✨','🎈','💙'].map(e=>`<button data-act="emoji:${e}">${e}</button>`).join('')}</div>${room&&r.kind==='channel'&&r.owner_id!==state.user.id?trMarkup('<div class="notice">Только администратор канала может публиковать сообщения</div>'):`<form class="composer" id="composer">${btn('clip','attach',tr('Вложения'))}${trMarkup("<div class=\"compose-field\"><textarea id=\"message\" placeholder=\"Сообщение\" aria-label=\"Сообщение\" rows=\"1\" maxlength=\"6000\"></textarea>")}${btn('smile','emoji-panel',tr('Эмодзи'),'flat')}${trMarkup("</div><button class=\"round send\" id=\"send-btn\" type=\"button\" data-act=\"mic\" aria-label=\"Голосовое сообщение\">")}${ico('mic')}</button></form>`}</div></div>`;drawMessages(true);const f=$('#composer');if(f){const inp=$('#message');f.onsubmit=sendMessage;inp.oninput=()=>{storeDraft(inp.value);inp.style.height='auto';inp.style.height=Math.min(120,inp.scrollHeight)+'px';const b=$('#send-btn');let filled=!!inp.value.trim();b.type=filled?'submit':'button';b.dataset.act=filled?'':'mic';b.setAttribute('aria-label',filled?tr('Отправить'):tr('Голосовое сообщение'));b.innerHTML=ico(filled?'send':'mic');if(!room&&!state.demo){clearTimeout(typingTimer);const c=state.client,to=p.id,from=state.user.id,key=currentChatKey();if(filled)typingTimer=setTimeout(()=>{if(currentChatKey()===key)c.from('zippy_typing').upsert({sender_id:from,recipient_id:to,expires_at:new Date(Date.now()+7000).toISOString()},{onConflict:'sender_id,recipient_id'}).then(()=>{})},250);else c.from('zippy_typing').delete().eq('sender_id',from).eq('recipient_id',to).then(()=>{})}};inp.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();f.requestSubmit()}};const draft=restoreDraft();if(draft){inp.value=draft;inp.oninput()}if(state.blocked){inp.disabled=true;inp.placeholder=tr('Пользователь заблокирован')}}}

function drawMessages(scroll=false){
 const el=$('#history');if(!el)return;const near=el.scrollHeight-el.scrollTop-el.clientHeight<100,old=el.scrollTop;
 const messages=state.msgs;let current='';
 if(!messages.length){el.innerHTML='<div class="spacer"></div>'+empty(chatLoadError?'info':'chat',chatLoadError?tr('Не удалось загрузить переписку'):tr('Здесь пока нет сообщений'),chatLoadError?tr('Попробуй снова.'):tr('Отправь первое сообщение.'),chatLoadError?'refresh-chat':'',chatLoadError?tr('Повторить'):'')+'<div class="spacer"></div>';return}
 el.innerHTML=(messageHasMore?'<button class="history-more small-button" data-act="older-messages">'+h(tr('Загрузить ещё сообщения'))+'</button>':'')+messages.map(m=>{
  const my=m.sender_id===state.user.id,d=date(m.created_at),section=d===current?'':'<div class="date">'+h(d)+'</div>';current=d;
  const q=messages.find(x=>x.id===m.reply_to),rr=state.reactions.filter(x=>x.message_id===m.id),read=state.receipts.includes(m.id),media=mediaKinds.has(m.kind);
  return section+'<button type="button" class="msg '+(my?'me':'')+(media?' media-msg':'')+'" data-message="'+h(m.id)+'" data-act="'+(media?'media:':'message:')+h(m.id)+'">'+
   (q?'<div class="quote">'+h(messageLabel(q))+'</div>':m.reply_to?'<div class="quote">'+h(tr('Ответ на сообщение'))+'</div>':'')+
   (state.room&&!my?'<b class="message-author">'+h(m.sender_name||tr('Участник'))+'</b>':'')+
   (m.kind==='forward'?'<small>'+h(tr('Переслано'))+'</small><br>':'')+
   (media?'<span class="attachment-line">'+ico(m.kind==='image'?'image':m.kind==='voice'?'mic':m.kind==='video'?'camera':'clip')+'<span><b>'+h(messageLabel(m))+'</b><small>'+h(m.media_size?formatBytes(m.media_size):tr('Открыть'))+'</small></span></span>':h(m.body))+
   (rr.length?'<div class="reactions">'+h(rr.map(x=>x.emoji).join(' '))+'</div>':'')+
   '<footer>'+(m.edited_at?'<span>'+h(tr('изм.'))+'</span>':'')+h(time(m.created_at))+(my&&!state.room?'<span class="receipt '+(read?'read':'')+'" aria-label="'+h(read?tr('Прочитано'):tr('Отправлено'))+'">'+(read?'✓✓':'✓')+'</span>':'')+'</footer></button>'
 }).join('');
 el.scrollTop=scroll||near?el.scrollHeight:old
}
async function messageRelations(c,table,fields,ids){const chunks=[];for(let i=0;i<ids.length;i+=100)chunks.push(ids.slice(i,i+100));const rs=await Promise.all(chunks.map(chunk=>c.from(table).select(fields).in('message_id',chunk)));const error=rs.find(r=>r.error)?.error;return{data:rs.flatMap(r=>r.data||[]),error}}
function conversationQuery(c,p,r,u,fields='*'){
 return r?c.from('zippy_room_posts').select(fields).eq('room_id',r.id):c.from('zippy_messages').select(fields).or('and(sender_id.eq.'+u+',recipient_id.eq.'+p.id+'),and(sender_id.eq.'+p.id+',recipient_id.eq.'+u+')');
}
async function loadMessages({older=false,force=false}={}){
 const p=state.peer,r=state.room,u=state.user?.id,key=currentChatKey(),epoch=authEpoch;
 if(!u||(!p&&!r)||!isChat())return;
 if(activeMessageLoad===key&&!older&&!force)return;activeMessageLoad=key;const seq=++messageSeq,oldEl=$('#history'),oldHeight=oldEl?.scrollHeight||0,oldTop=oldEl?.scrollTop||0;
 try{
  let data,rx=[],receipts=[];
  if(state.demo){data=state.local.demoMessages.filter(m=>p?(m.sender_id===u&&m.recipient_id===p.id)||(m.sender_id===p.id&&m.recipient_id===u):m.room_id===r.id);rx=state.local.demoReactions||[]}
  else{
   const c=state.client,limit=messageLimit;
   const x=await conversationQuery(c,p,r,u).order('created_at',{ascending:false}).order('id',{ascending:false}).limit(limit);
   if(x.error)throw x.error;data=(x.data||[]).slice().reverse();messageHasMore=data.length>=limit&&limit<1000;
   const ids=data.map(m=>m.id);
   if(ids.length){
    if(r){const [profiles,reactions]=await Promise.all([getProfiles([...new Set(data.map(m=>m.sender_id))]),messageRelations(c,'zippy_room_reactions','message_id,emoji,user_id',ids)]);data=data.map(m=>({...m,sender_name:name(profiles.find(y=>y.id===m.sender_id))}));rx=reactions.data||[]}
    else{
     const [r1,r2,r3]=await Promise.all([messageRelations(c,'zippy_reactions','message_id,emoji,user_id',ids),messageRelations(c,'zippy_receipts','message_id',ids),messageRelations(c,'zippy_hidden_messages','message_id',ids)]);
     rx=r1.data||[];receipts=(r2.data||[]).map(x=>x.message_id);const hidden=new Set((r3.data||[]).map(x=>x.message_id));data=data.filter(m=>!hidden.has(m.id));
     if(currentChatKey()===key&&epoch===authEpoch&&seq===messageSeq&&!document.hidden){
      const unseen=data.filter(x=>x.recipient_id===u&&!receipts.includes(x.id));
      if(unseen.length){let changed=false;for(let i=0;i<unseen.length;i+=100){if(currentChatKey()!==key||seq!==messageSeq)break;const chunk=unseen.slice(i,i+100),mark=await c.from('zippy_receipts').upsert(chunk.map(x=>({message_id:x.id})),{onConflict:'message_id',ignoreDuplicates:true});if(!mark.error){receipts.push(...chunk.map(x=>x.id));changed=true}}if(changed)refreshInbox()}
     }
    }
   }
  }
  if(currentChatKey()!==key||state.user?.id!==u||epoch!==authEpoch||seq!==messageSeq)return;
  chatLoadError=false;rx.sort((a,b)=>String(a.message_id+a.user_id).localeCompare(String(b.message_id+b.user_id)));receipts.sort();
  if(JSON.stringify([data,rx,receipts])!==JSON.stringify([state.msgs,state.reactions,state.receipts])||older||oldEl?.querySelector('.empty')){state.msgs=data;state.reactions=rx;state.receipts=receipts;drawMessages();if(older&&oldEl?.isConnected)oldEl.scrollTop=oldTop+oldEl.scrollHeight-oldHeight}
  if(p)loadPresence()
 }catch{if(currentChatKey()===key&&epoch===authEpoch&&seq===messageSeq){chatLoadError=true;if(!state.msgs.length)drawMessages()}}
 finally{if(activeMessageLoad===key&&seq===messageSeq)activeMessageLoad=null}
}
async function loadPresence(){
 if(!state.peer||state.demo)return;
 const p=state.peer.id,u=state.user.id,c=state.client,epoch=authEpoch;
 try{
  const [res,typing]=await Promise.all([c.rpc('zippy_presence_status',{target:p}),c.from('zippy_typing').select('expires_at').eq('sender_id',p).eq('recipient_id',u).gt('expires_at',new Date().toISOString()).maybeSingle()]);
  if(state.peer?.id!==p||state.user?.id!==u||epoch!==authEpoch||!$('#presence'))return;
  const x=Array.isArray(res.data)?res.data[0]:res.data;
  const labels={online:'в сети',just:'был(а) только что',recent:'был(а) недавно',old:'был(а) давно',hidden:'Статус скрыт',unknown:'Статус скрыт'};
  $('#presence').textContent=typing.data?tr('печатает…'):labels[x]?tr(labels[x]):typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)?tr('был(а) ')+new Date(x+'T12:00:00Z').toLocaleDateString(activeLocale()):tr('Статус скрыт');
 }catch{}
}
async function checkBlock(){
 if(!state.peer||state.demo)return;const id=state.peer.id,u=state.user.id;
 try{const {data}=await state.client.from('zippy_blocks').select('blocked_id').eq('owner_id',u).eq('blocked_id',id).maybeSingle();if(state.peer?.id===id&&state.user?.id===u){state.blocked=!!data;const field=$('#message');if(field){field.disabled=state.blocked;field.placeholder=state.blocked?tr('Пользователь заблокирован'):tr('Сообщение')}}}catch{}
}
function messageContext(){return {key:currentChatKey(),u:state.user?.id,p:state.peer,r:state.room,c:state.client,reply:state.reply?.id||null,epoch:authEpoch}}
const contextCurrent=x=>x.key&&currentChatKey()===x.key&&state.user?.id===x.u&&authEpoch===x.epoch;
async function insertMessage(ctx,attrs){
 const id=crypto.randomUUID();
 if(state.demo){state.local.demoMessages.push({...attrs,id,sender_id:ctx.u,created_at:new Date().toISOString(),...(ctx.r?{room_id:ctx.r.id}:{recipient_id:ctx.p.id})});saveLocal();return id}
 const table=ctx.r?'zippy_room_posts':'zippy_messages';
 const row=ctx.r?{...attrs,id,room_id:ctx.r.id}:{...attrs,id,sender_id:ctx.u,recipient_id:ctx.p.id};
 const result=await ctx.c.from(table).insert(row);if(result.error)throw result.error;return id;
}
async function sendMessage(e){
 e.preventDefault();const inp=$('#message'),raw=inp?.value||'',body=raw.trim(),b=$('#send-btn'),ctx=messageContext();
 if(!body||body.length>6000||state.blocked||!ctx.key||!b||sendLocks.has(ctx.key))return;
 sendLocks.add(ctx.key);b.disabled=true;
 try{
  await insertMessage(ctx,{body,kind:'text',reply_to:ctx.reply});
  clearTimeout(typingTimer);
  if(ctx.p&&!state.demo)ctx.c.from('zippy_typing').delete().eq('sender_id',ctx.u).eq('recipient_id',ctx.p.id).then(()=>{});
  if(contextCurrent(ctx)&&inp.isConnected){if(inp.value===raw){inp.value='';inp.dispatchEvent(new Event('input'))}state.reply=null;const el=$('#reply');if(el)el.innerHTML='';await loadMessages({force:true});const hist=$('#history');if(hist)hist.scrollTop=hist.scrollHeight}
  else{try{const k='zippy:draft:'+ctx.key;if(localStorage.getItem(k)===raw)localStorage.removeItem(k)}catch{}}
  refreshInbox()
 }catch(err){toast(err?.code==='42501'?tr('Отправка недоступна. Проверь настройки приватности.'):tr('Не удалось отправить сообщение'))}
 finally{sendLocks.delete(ctx.key);if(b.isConnected)b.disabled=false}
}
function replyTo(m,focus=true){state.reply=m;let el=$('#reply');if(el)el.innerHTML=`${trMarkup("<div class=\"notice\" style=\"display:flex;align-items:center;text-align:left;gap:12px\"><div class=\"reply\" style=\"flex:1;margin:0\">Ответ: ")}${h(messageLabel(m))}</div>${btn('close','cancel-reply',tr('Отменить ответ'),'flat')}</div>`;if(focus)$('#message')?.focus()}

function messageMenu(m){
 if(!m||!state.user)return;const own=m.sender_id===state.user.id,media=mediaKinds.has(m.kind),room=!!state.room,ctx=messageContext();
 const actions=row('reply',tr('Ответить'),'reply:'+m.id)+(media?row('clip',tr('Открыть вложение'),'media:'+m.id):row('copy',tr('Копировать'),'copy:'+m.id)+row('star',tr('В избранное'),'save:'+m.id)+row('share',tr('Переслать'),'forward:'+m.id))+
  (own&&!media?row('edit',tr('Редактировать'),'edit-msg:'+m.id):'')+
  (!room?row('trash',tr('Удалить у меня'),'hide-msg:'+m.id):'')+
  (own||room&&state.room.owner_id===state.user.id?row('trash',tr('Удалить у всех'),'delete-msg:'+m.id):'')+
  (!own?row('shield',tr('Пожаловаться'),'report-msg:'+m.id):'');
 const s=sheet(tr('Действия с сообщением'),'<div class="react">'+['👍','❤️','😂','🔥','😮','😢'].map(e=>'<button data-react="'+e+'">'+e+'</button>').join('')+'</div><div class="preview message-preview">'+h(messageLabel(m))+'</div>'+group('',actions));
 s.querySelectorAll('[data-react]').forEach(b=>b.onclick=async()=>{
  if(!contextCurrent(ctx))return;closeSheet();const emoji=b.dataset.react;
  try{
   if(state.demo){let a=state.local.demoReactions??=[],old=a.find(x=>x.message_id===m.id&&x.user_id===ctx.u);state.local.demoReactions=a.filter(x=>x!==old);if(old?.emoji!==emoji)state.local.demoReactions.push({message_id:m.id,user_id:ctx.u,emoji});saveLocal()}
   else{const tab=room?'zippy_room_reactions':'zippy_reactions',old=state.reactions.find(x=>x.message_id===m.id&&x.user_id===ctx.u);let result;
    if(old?.emoji===emoji)result=await ctx.c.from(tab).delete().eq('message_id',m.id).eq('user_id',ctx.u);
    else if(old)result=await ctx.c.from(tab).update({emoji}).eq('message_id',m.id).eq('user_id',ctx.u);
    else result=await ctx.c.from(tab).insert({message_id:m.id,user_id:ctx.u,emoji});
    if(result.error)throw result.error
   }
   if(contextCurrent(ctx))loadMessages()
  }catch{toast(tr('Не удалось добавить реакцию'))}
 })
}
function reportMessage(m){
 if(!m||m.sender_id===state.user?.id||state.demo)return;const ctx=messageContext(),s=sheet(tr('Пожаловаться'),'<form><p class="caption">'+h(tr('Выбери причину жалобы.'))+'</p><select name="reason" required>'+[['spam','Спам'],['harassment','Оскорбления или травля'],['unsafe','Опасный контент'],['other','Другое']].map(([v,l])=>'<option value="'+v+'">'+h(tr(l))+'</option>').join('')+'</select><button class="primary">'+h(tr('Отправить жалобу'))+'</button><p class="error"></p></form>');
 s.querySelector('form').onsubmit=async e=>{e.preventDefault();if(!contextCurrent(ctx))return;const b=e.target.querySelector('button');b.disabled=true;try{const reason=String(new FormData(e.target).get('reason'));const {error}=await ctx.c.from('zippy_message_reports').insert({[ctx.r?'room_post_id':'message_id']:m.id,reason});if(error&&error.code!=='23505')throw error;closeSheet();toast(tr(error?'Жалоба уже отправлена':'Жалоба отправлена'))}catch{s.querySelector('.error').textContent=tr('Не удалось отправить жалобу');b.disabled=false}}
}
async function hideMessage(m){
 if(!m||state.room||!confirm(tr('Удалить сообщение только у меня?')))return;const ctx=messageContext();
 try{if(state.demo){state.local.demoMessages=state.local.demoMessages.filter(x=>x.id!==m.id);saveLocal()}else{const {error}=await ctx.c.from('zippy_hidden_messages').upsert({owner_id:ctx.u,message_id:m.id},{onConflict:'owner_id,message_id',ignoreDuplicates:true});if(error)throw error}closeSheet();if(contextCurrent(ctx))loadMessages();refreshInbox()}catch{toast(tr('Не удалось удалить сообщение'))}
}
function statusEdit(){let sp=sheet(tr('Статус'),`${trMarkup("<form><input name=\"status\" maxlength=\"40\" placeholder=\"Например: На связи\" value=\"")}${h(state.local.profileStatus||'')}${trMarkup("\"><p class=\"caption\">Статус пока сохраняется только на этом устройстве.</p><button class=\"primary\">Сохранить</button><button class=\"secondary\" type=\"button\" data-act=\"status-clear\">Убрать статус</button></form>")}`);sp.querySelector('form').onsubmit=e=>{e.preventDefault();state.local.profileStatus=String(new FormData(e.target).get('status')||'').trim();saveLocal();closeSheet();render()}}
function manageFolder(id){let f=state.local.folders.find(x=>x.id===id);let ps=[...new Map([...state.contacts,...state.inbox].map(x=>[x.id,x])).values()];let s=sheet(f?tr('Изменить папку'):tr('Новая папка'),`${trMarkup("<form id=\"folder-form\"><label class=\"field-label\">Название папки</label><input name=\"name\" value=\"")}${h(f?.name)}${trMarkup("\" placeholder=\"Название\" maxlength=\"30\" required><label class=\"field-label\">Добавленные чаты</label><div class=\"group\">")}${ps.length?ps.map(p=>`<label class="row">${avatar(p,'small')}<span class="label">${h(name(p))}</span><input class="toggle" type="checkbox" name="peer" value="${h(p.id)}" ${f?.peers.includes(p.id)?'checked':''}></label>`).join(''):trMarkup('<p class="caption">Пока нет доступных чатов.</p>')}</div><button class="primary">${f?tr('Сохранить'):tr('Создать')}</button>${f?`<button type="button" class="secondary danger" data-act="folder-delete:${h(id)}${trMarkup("\">Удалить папку</button>")}`:''}</form>`);s.querySelector('form').onsubmit=e=>{e.preventDefault();let fd=new FormData(e.target),v={id:f?.id||'f'+Date.now(),name:String(fd.get('name')).trim(),peers:fd.getAll('peer')};if(!v.name)return;if(!f&&state.local.folders.length>=15){toast(tr('Можно создать до 15 папок'));return}if(f)state.local.folders=state.local.folders.map(x=>x.id===id?v:x);else state.local.folders.push(v);saveLocal();closeSheet();render();toast(tr('Папка сохранена'))}}
function chatOptions(p){let pref=state.local.chatPrefs[p.id]||{};sheet(contactDisplayName(p),group('',row('chat',tr('Открыть чат'),'peer:'+p.id)+row('pin',pref.pin?tr('Открепить'):tr('Закрепить'),'pin:'+p.id)+row('archive',pref.archive?tr('Из архива'):tr('В архив'),'archive:'+p.id)+row('bell',pref.mute?tr('Включить уведомления'):tr('Без уведомлений'),'mute:'+p.id)+row('users',tr('Удалить из контактов'),'contact-remove:'+p.id)))}
// Profile field preferences and avatar photos are scoped to the signed-in account.
const PROFILE_BUCKET='zippy-profile-photos';
let ownPhotoRefresh={user:null,at:0,path:null};
async function ownProfileDetails(){
 const u=state.user?.id;if(!u||state.demo)return {};
 const {data,error}=await state.client.from('zippy_profile_details').select('*').eq('user_id',u).maybeSingle();
 if(error)throw error;return data||{};
}
async function saveProfileDetails(patch,u=state.user?.id){
 if(!u||state.user?.id!==u||state.demo)throw Error('account');
 const c=state.client,old=await ownProfileDetails();
 if(state.user?.id!==u)throw Error('account');
 let result;
 if(old.user_id)result=await c.from('zippy_profile_details').update(patch).eq('user_id',u);
 else{result=await c.from('zippy_profile_details').insert({user_id:u,...patch});if(result.error?.code==='23505')result=await c.from('zippy_profile_details').update(patch).eq('user_id',u)}
 if(result.error)throw result.error;return old;
}
async function signedProfilePhoto(path,c=state.client){
 if(!path)return '';
 const {data,error}=await c.storage.from(PROFILE_BUCKET).createSignedUrl(path,300);if(error)throw error;
 const url=new URL(data.signedUrl),base=new URL(ZIPPY_CONFIG.url);
 if(url.protocol!=='https:'||url.origin!==base.origin)throw Error('invalid photo URL');return url.href;
}
async function refreshOwnProfilePhoto(force=false){
 if(!state.user||state.demo||!state.client)return;
 const u=state.user.id,e=authEpoch,c=state.client;
 if(!force&&ownPhotoRefresh.user===u&&Date.now()-ownPhotoRefresh.at<4*60*1000)return;
 ownPhotoRefresh={user:u,at:Date.now(),path:ownPhotoRefresh.user===u?ownPhotoRefresh.path:null};
 try{const details=await ownProfileDetails();
  if(state.user?.id!==u||authEpoch!==e)return;
  if(details.avatar_path){const url=await signedProfilePhoto(details.avatar_path,c);if(state.user?.id!==u||e!==authEpoch)return;
   ownPhotoRefresh.path=details.avatar_path;state.user.profile.avatar_url=url;
   // Fresh explicit cloud image wins over a legacy local-only crop.
   if(state.local.profileImage){delete state.local.profileImage;saveLocal()}
   document.querySelectorAll('.nav-profile .avatar,.profile-portrait .avatar').forEach(n=>{n.outerHTML=avatar(state.user.profile,n.classList.contains('big')?'big gold':'gold')});
  }else if(ownPhotoRefresh.path){ownPhotoRefresh.path=null;state.user.profile.avatar_url=null}
 }catch{}
}
function validBirthday(day,month){return Number.isInteger(day)&&Number.isInteger(month)&&month>=1&&month<=12&&day>=1&&day<=new Date(Date.UTC(2000,month,0)).getUTCDate()}
function formattedBirthday(day,month){return validBirthday(Number(day),Number(month))?new Date(Date.UTC(2000,Number(month)-1,Number(day),12)).toLocaleDateString(activeLocale(),{day:'numeric',month:'long',timeZone:'UTC'}):''}
function profileExtraFields(details,channels){
 const shareBirth=details.birthdays_for_contacts!==false;
 const opts='<option value="">'+h(tr('Не показывать канал'))+'</option>'+channels.map(r=>'<option value="'+h(r.id)+'" '+(details.featured_channel_id===r.id?'selected':'')+'>'+h(r.title)+'</option>').join('');
 return '<label class="field-label">'+h(tr('День рождения'))+'</label><div class="birthday-inputs"><input type="number" inputmode="numeric" name="birth_day" min="1" max="31" placeholder="'+h(tr('День'))+'" aria-label="'+h(tr('День'))+'" value="'+h(details.birth_day||'')+'"><select name="birth_month" aria-label="'+h(tr('Месяц'))+'"><option value="">'+h(tr('Месяц'))+'</option>'+Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'" '+(Number(details.birth_month)===i+1?'selected':'')+'>'+h(new Date(Date.UTC(2000,i,1)).toLocaleDateString(activeLocale(),{month:'long',timeZone:'UTC'}))+'</option>').join('')+'</select></div>'+
 '<label class="row profile-check"><input type="checkbox" class="toggle" name="birthday_share" '+(shareBirth?'checked':'')+'><span class="label">'+h(tr('Показывать день рождения взаимным контактам'))+'</span></label>'+
 '<label class="row profile-check"><input type="checkbox" class="toggle" name="phone_share" '+(details.phone_for_contacts?'checked':'')+'><span class="label">'+h(tr('Показывать подтверждённый телефон взаимным контактам'))+'</span></label>'+
 '<label class="field-label">'+h(tr('Канал в профиле'))+'</label><select name="featured_channel">'+opts+'</select><p class="caption">'+h(tr('Выбранный канал видят зарегистрированные пользователи. Они смогут подписаться.'))+'</p>';
}
function editProfile(){
 const p=state.user.profile,u=state.user.id,c=state.client,s=sheet(tr('Редактировать профиль'),'<form id="profile-form"><label class="field-label">'+h(tr('Имя'))+'</label><input name="name" value="'+h(name(p))+'" maxlength="60" required><label class="field-label">'+h(tr('Имя пользователя'))+'</label><input name="username" value="'+h(p.username)+'" maxlength="32" pattern="[A-Za-z0-9_]{3,32}" required><label class="field-label">'+h(tr('О себе'))+'</label><textarea name="bio" maxlength="160" rows="3" placeholder="'+h(tr('Расскажи о себе'))+'">'+h(p.bio)+'</textarea><div id="profile-extra">'+h(tr('Загрузка…'))+'</div><button class="primary">'+h(tr('Сохранить'))+'</button><div class="error"></div></form>');
 const form=s.querySelector('form'),extra=s.querySelector('#profile-extra'),save=form.querySelector('.primary');save.disabled=true;
 let extrasReady=false;
 (async()=>{try{const [details,rooms]=state.demo?[{},[]]:await Promise.all([ownProfileDetails(),c.from('zippy_rooms').select('id,title,kind').eq('owner_id',u).eq('kind','channel').order('created_at',{ascending:false})]);if(!s.isConnected||state.user?.id!==u)return;if(rooms?.error)throw rooms.error;extra.innerHTML=profileExtraFields(details,rooms?.data||[]);extrasReady=true}catch{if(s.isConnected)extra.textContent=tr('Не удалось загрузить дополнительные сведения.')}finally{if(s.isConnected)save.disabled=false}})();
 form.onsubmit=async e=>{e.preventDefault();if(state.user?.id!==u||save.disabled)return;let fd=new FormData(form),v={display_name:String(fd.get('name')).trim(),username:String(fd.get('username')).trim(),bio:String(fd.get('bio')).trim()};if(!v.display_name||!/^[A-Za-z0-9_]{3,32}$/.test(v.username))return;
 const day=Number(fd.get('birth_day'))||null,month=Number(fd.get('birth_month'))||null;
 if(extrasReady&&(day!==null||month!==null)&&!validBirthday(day,month)){form.querySelector('.error').textContent=tr('Укажи правильные день и месяц.');return}
 save.disabled=true;
 try{
  if(!state.demo){const result=await c.from('zippy_profiles').update(v).eq('id',u).select('display_name,username,bio').single();if(result.error)throw result.error;v=result.data;
   if(extrasReady)await saveProfileDetails({birth_day:day,birth_month:month,birthdays_for_contacts:!!fd.get('birthday_share'),phone_for_contacts:!!fd.get('phone_share'),featured_channel_id:String(fd.get('featured_channel')||'')||null},u)
  }
  if(state.user?.id!==u)return;Object.assign(p,v);if(state.demo){state.local.demoProfile=p;saveLocal()}closeSheet();render();toast(tr('Профиль сохранён'))
 }catch{if(s.isConnected)form.querySelector('.error').textContent=tr('Не удалось сохранить профиль. Проверь имя пользователя.')}finally{save.disabled=false}
 };
}
function avatarEdit(){
 const u=state.user.id,c=state.client,sp=sheet(tr('Фото профиля'),'<div class="avatar-picker-preview">'+avatar(state.user.profile,'big gold')+'</div><form><label class="field-label">'+h(tr('Выбрать изображение'))+'</label><input id="profile-photo" type="file" accept="image/png,image/jpeg,image/webp" required><p class="caption">'+h(tr('Новое фото будет видно зарегистрированным пользователям, которым доступен твой профиль.'))+'</p><button class="primary">'+h(tr('Сохранить'))+'</button><button class="secondary" type="button" data-act="photo-clear">'+h(tr('Удалить фото'))+'</button><div class="error"></div></form>');
 const form=sp.querySelector('form'),button=form.querySelector('.primary');
 form.onsubmit=async e=>{e.preventDefault();if(button.disabled||state.user?.id!==u)return;const file=sp.querySelector('#profile-photo').files[0],err=sp.querySelector('.error');if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024){err.textContent=tr('Выбери PNG, JPEG или WebP до 10 МБ.');return}button.disabled=true;let path='',linked=false;
  try{const bitmap=await createImageBitmap(file);const ratio=Math.min(1,1024/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));const ctx=canvas.getContext('2d');ctx.fillStyle='#171723';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
   if(state.user?.id!==u)throw Error('account');
   if(state.demo){state.local.profileImage=canvas.toDataURL('image/jpeg',.82);saveLocal();closeSheet();render();return}
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.84));if(!blob||blob.size>2*1024*1024)throw Error('size');
   path=u+'/'+crypto.randomUUID()+'.jpg';const bucket=c.storage.from(PROFILE_BUCKET),uploaded=await bucket.upload(path,blob,{contentType:'image/jpeg',upsert:false,cacheControl:'60'});if(uploaded.error)throw uploaded.error;
   const old=await saveProfileDetails({avatar_path:path},u);linked=true;
   if(old.avatar_path&&old.avatar_path!==path)bucket.remove([old.avatar_path]).catch(()=>{});
   if(state.user?.id!==u)return;delete state.local.profileImage;saveLocal();ownPhotoRefresh={user:u,path,at:0};await refreshOwnProfilePhoto(true);
   if(state.user?.id===u){closeSheet();render();toast(tr('Профиль сохранён'))}
  }catch{if(path&&!linked&&state.user?.id===u)c.storage.from(PROFILE_BUCKET).remove([path]).catch(()=>{});if(sp.isConnected)err.textContent=tr('Не удалось сохранить фото.')}finally{button.disabled=false}
 };
}
async function clearAccountPhoto(){
 if(!state.user||!confirm(tr('Удалить фото профиля?')))return;const u=state.user.id,c=state.client;
 try{if(!state.demo){const old=await saveProfileDetails({avatar_path:null},u);if(old.avatar_path)c.storage.from(PROFILE_BUCKET).remove([old.avatar_path]).catch(()=>{});
  // Remove any legacy remote avatar URL as well.
  const cleared=await c.from('zippy_profiles').update({avatar_url:null}).eq('id',u);if(cleared.error)throw cleared.error;
 }
 if(state.user?.id!==u)return;delete state.local.profileImage;state.user.profile.avatar_url=null;ownPhotoRefresh={user:u,path:null,at:Date.now()};saveLocal();closeSheet();render()
 }catch{toast(tr('Не удалось сохранить фото.'))}
}
// Rich conversation detail screen; the previous chat remains in memory.
let conversationProfileReturn=null;
function profileActive(ctx){return !!ctx&&conversationProfileReturn===ctx&&state.route==='conversation-profile'&&state.user?.id===ctx.userId&&ctx.epoch===authEpoch}
function openConversationProfile(){
 const route=state.route;if(!['chat','roomchat','saved'].includes(route)||!state.user)return;
 if(route==='chat'&&!state.peer||route==='roomchat'&&!state.room)return;
 const history=$(route==='saved'?'#saved-history':'#history'),input=$('#message');if(isChat()&&input)storeDraft(input.value||'');
 const ctx={route,userId:state.user.id,epoch:authEpoch,scroll:history?.scrollTop||0,draft:input?.value||'',reply:state.reply,expanded:false,photoStage:0,details:null,avatarUrl:'',presence:'',mediaKind:'media',media:[],mediaUrls:new Map(),mediaLoading:false,mediaError:false,mediaSeq:0};
 conversationProfileReturn=ctx;closeSheet();state.route='conversation-profile';renderConversationProfile();
 if(route==='chat'&&!state.demo)loadConversationProfileDetails(ctx);
 if(route!=='saved')loadConversationProfileMedia(ctx);
}
function closeConversationProfile(){
 const prev=conversationProfileReturn;disposeProfilePhotoUI(prev);conversationProfileReturn=null;
 if(!prev||state.user?.id!==prev.userId){state.route='chats';state.peer=null;state.room=null;render();return}
 state.route=prev.route;state.reply=prev.reply;render();const input=$('#message');
 if(prev.route==='saved'&&input&&prev.draft&&input.value!==prev.draft){input.value=prev.draft;input.oninput?.()}
 if(prev.reply&&isChat()&&$('#reply'))replyTo(prev.reply,false);
 const hist=$(prev.route==='saved'?'#saved-history':'#history');if(hist)hist.scrollTop=prev.scroll;
 if(isChat()){loadMessages({force:true});checkBlock()}else refreshSaved();
}
function profileStatus(value){
 const x=Array.isArray(value)?value[0]:value,labels={online:'в сети',just:'был(а) только что',recent:'был(а) недавно',old:'был(а) давно',hidden:'Статус скрыт',unknown:'Статус скрыт'};
 return labels[x]?tr(labels[x]):typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)?tr('был(а) ')+new Date(x+'T12:00:00Z').toLocaleDateString(activeLocale()):tr('Статус скрыт');
}
async function loadConversationProfileDetails(ctx){
 const p=state.peer,c=state.client;if(!p)return;
 try{const [res,pres]=await Promise.all([c.rpc('zippy_profile_view',{target:p.id}),c.rpc('zippy_presence_status',{target:p.id})]);
  if(!profileActive(ctx))return;ctx.presence=profileStatus(pres.data);
  if(!res.error&&Array.isArray(res.data)&&res.data[0]){ctx.restricted=false;ctx.details=res.data[0];if(ctx.details.avatar_path){
    try{const url=await signedProfilePhoto(ctx.details.avatar_path,c);if(!profileActive(ctx))return;ctx.avatarUrl=url;state.peer.avatar_url=url}catch{}
   }}else if(!res.error){ctx.restricted=true;ctx.details=null;ctx.avatarUrl=''}
  if(profileActive(ctx))renderConversationProfile(true);
 }catch{}
}
function profileInitial(p){
 const translit={'А':'A','Б':'B','В':'V','Г':'G','Д':'D','Е':'E','Ё':'E','Ж':'Zh','З':'Z','И':'I','Й':'Y','К':'K','Л':'L','М':'M','Н':'N','О':'O','П':'P','Р':'R','С':'S','Т':'T','У':'U','Ф':'F','Х':'Kh','Ц':'Ts','Ч':'Ch','Ш':'Sh','Щ':'Sh','Ы':'Y','Э':'E','Ю':'Yu','Я':'Ya'};
 const first=Array.from(String(contactDisplayName(p)).trim())[0]?.toUpperCase()||'Z';return translit[first]||first;
}
function profilePortrait(p,r,saved,ctx,viewer=false){
 // The full-screen photo is its own art surface, not an avatar grid item.
 // Percentage sizes in the old implicit grid collapsed to the width of a letter.
 const cls=viewer?'profile-viewer-art':'avatar big';
 if(saved)return '<span class="'+cls+' saved-avatar">'+ico('star')+'</span>';
 if(r)return '<span class="'+cls+' room-profile-avatar">'+ico(r.kind==='channel'?'channel':'group')+'</span>';
 const photo=!ctx.restricted&&safeImg(ctx.avatarUrl||ctx.details?.avatar_url||p?.avatar_url);
 return '<span class="'+cls+' rich-contact-avatar'+(photo?' has-profile-photo':'')+'">'+(photo?'<img src="'+photo+'" alt="" decoding="async">':h(profileInitial(p)))+'</span>';
}
function profileField(label,value){return '<div class="conversation-profile-field"><div dir="auto">'+h(value)+'</div><small>'+h(label)+'</small></div>'}
function profileQuick(icon,label,action,pressed=null){return '<button type="button" class="profile-quick" data-act="profile-action:'+action+'" '+(pressed===null?'':'aria-pressed="'+pressed+'"')+'>'+ico(icon)+'<span>'+h(label)+'</span></button>'}
function profileMoreMenu(){
 const ctx=conversationProfileReturn;if(!profileActive(ctx))return;const p=state.peer,r=state.room;
 let rows='';
 if(p)rows=row('edit',tr('Изменить имя контакта'),'profile-action:rename-contact')+row('phone',tr('Позвонить'),'profile-action:call')+row('users',state.contacts.some(x=>x.id===p.id)?tr('В контактах'):tr('Добавить в контакты'),'profile-action:add-contact')+row('shield',state.blocked?tr('Разблокировать'):tr('Заблокировать'),'profile-action:block');
 else if(r)rows=row('users',tr('Участники'),'profile-action:room-members')+row('info',tr('Опросы'),'profile-action:polls')+(r.owner_id===state.user.id?row('users',tr('Добавить участника'),'profile-action:room-add')+row('edit',tr('Изменить название'),'profile-action:room-rename')+row('plus',tr('Создать опрос'),'profile-action:poll-new'):(r.kind==='group'?row('plus',tr('Создать опрос'),'profile-action:poll-new'):'')+row('logout',tr('Покинуть чат'),'profile-action:room-leave'));
 else rows=row('palette',tr('Обои чата'),'profile-action:wallpaper-picker');
 sheet(tr('Меню'),group('',rows));
}
function channelCard(channel){
 if(!channel||!validUuid(channel.id)||!channel.title)return '';
 const n=Math.max(0,Number(channel.subscribers)||0);
 return '<button type="button" class="profile-channel-card" data-act="profile-channel"><div class="profile-channel-top"><span>'+h(tr('Канал'))+'</span><small>'+h(n.toLocaleString(activeLocale()))+' · '+h(tr('Подписчики'))+'</small></div><div class="profile-channel-main"><span class="avatar profile-channel-avatar">'+ico('channel')+'</span><strong dir="auto">'+h(channel.title)+'</strong><span class="profile-channel-action">'+h(tr(channel.can_open?'Открыть':'Подписаться'))+'</span>'+ico('chevron')+'</div></button>';
}
function profileMediaHTML(ctx){
 const types=[['media','Медиа'],['voice','Голосовые'],['files','Файлы']];
 let head='<div class="profile-media-tabs" role="tablist">'+types.map(([id,label])=>'<button type="button" role="tab" aria-selected="'+(ctx.mediaKind===id)+'" class="'+(ctx.mediaKind===id?'active':'')+'" data-act="profile-media-tab:'+id+'">'+h(tr(label))+'</button>').join('')+'</div>';
 if(ctx.mediaError)return head+'<p class="profile-media-empty">'+h(tr('Не удалось загрузить вложения'))+'</p><button class="small-button" data-act="profile-media-tab:'+ctx.mediaKind+'">'+h(tr('Повторить'))+'</button>';
 if(ctx.mediaLoading&&!ctx.media.length)return head+'<p class="profile-media-empty">'+h(tr('Загрузка…'))+'</p>';
 if(!ctx.media.length)return head+'<p class="profile-media-empty">'+h(tr('Пока нет вложений'))+'</p>';
 if(ctx.mediaKind==='media')return head+'<div class="profile-media-grid">'+ctx.media.map(m=>{
  const url=safeImg(ctx.mediaUrls.get(m.id)),isImage=m.kind==='image',validImage=['image/png','image/jpeg','image/webp','image/gif','image/avif'].includes(m.media_type),validVideo=/^video\/(mp4|webm|quicktime|ogg)$/.test(m.media_type||'');
  return '<button type="button" class="profile-media-tile" data-act="profile-media-open:'+h(m.id)+'" aria-label="'+h(m.media_name||messageLabel(m))+'">'+(url&&isImage&&validImage?'<img src="'+url+'" alt="" loading="lazy" decoding="async">':url&&!isImage&&validVideo?'<video muted playsinline preload="metadata" src="'+url+'"></video>':ico(isImage?'image':'video'))+(!isImage?'<span class="profile-media-play">▶</span>':'')+'</button>'
 }).join('')+'</div>';
 return head+group('',ctx.media.map(m=>row(m.kind==='voice'?'mic':'clip',m.media_name||messageLabel(m),'profile-media-open:'+m.id,formatBytes(m.media_size))).join(''));
}
function renderConversationProfile(preserve=false){
 const ctx=conversationProfileReturn;if(!profileActive(ctx))return closeConversationProfile();
 const saved=ctx.route==='saved',r=ctx.route==='roomchat'?state.room:null,p=saved||r?null:state.peer;
 if(!saved&&!r&&!p)return closeConversationProfile();
 if(preserve&&(ctx.gestureActive||ctx.photoAnimating)){ctx.pendingRender=true;return}
 const old=preserve?($('.conversation-profile-scroll')?.scrollTop||0):0,d=ctx.details||p||{},title=saved?tr('Избранное'):r?r.title:contactDisplayName({...p,...d});
 const stage=ctx.photoStage||0;
 const subtitle=r?tr(r.kind==='channel'?'Канал':'Группа'):p?(ctx.presence||tr('Статус скрыт')):'';
 let fields='',quick='';
 if(saved){const ownPhone=String(state.user.phone||'').trim();if(/^\+?\d{7,15}$/.test(ownPhone))fields+=profileField(tr('Телефон'),ownPhone.startsWith('+')?ownPhone:'+'+ownPhone);else if(state.user.profile?.username)fields+=profileField(tr('Имя пользователя'),'@'+state.user.profile.username)}
 else if(p){
  if(ctx.details?.phone)fields+=profileField(tr('Телефон'),ctx.details.phone);
  if(d.username)fields+=profileField(tr('Имя пользователя'),'@'+d.username);
  if(d.bio&&!ctx.restricted)fields+=profileField(tr('О себе'),d.bio);
  const birthday=formattedBirthday(ctx.details?.birth_day,ctx.details?.birth_month);if(birthday)fields+=profileField(tr('День рождения'),birthday);
  const muted=!!state.local.chatPrefs[p.id]?.mute;
  quick=profileQuick('chat',tr('Чат'),'chat')+profileQuick('bell',tr(muted?'Без звука':'Звук'),'mute',muted)+profileQuick('search',tr('Поиск'),'chat-search')+profileQuick('users',state.contacts.some(x=>x.id===p.id)?tr('В контактах'):tr('Добавить'),'add-contact');
 }else if(r)quick=profileQuick('chat',tr('Чат'),'chat')+profileQuick('users',tr('Участники'),'room-members')+profileQuick('search',tr('Поиск'),'chat-search');
 disposeProfilePhotoUI(ctx);
 const portrait=profilePortrait(p,r,saved,ctx);
 const caption='<h1 dir="auto">'+h(title)+'</h1>'+(subtitle?'<p>'+h(subtitle)+'</p>':'');
 root.innerHTML='<main class="app conversation-profile-page rich-profile-page fluid-profile-page'+(saved?' saved-profile-page':'')+'" data-photo-stage="'+stage+'">'+
 '<div class="conversation-profile-toolbar profile-fluid-toolbar">'+btn('back','back',tr('Назад'),'conversation-profile-back')+
 '<div class="profile-sticky-identity" aria-hidden="true">'+portrait+'<div><b dir="auto">'+h(title)+'</b>'+(subtitle?'<small>'+h(subtitle)+'</small>':'')+'</div></div>'+
 btn('more','profile-more',tr('Меню'),'conversation-profile-back')+'</div>'+
 '<div class="conversation-profile-scroll"><header class="conversation-profile-cover rich-profile-cover"><div class="conversation-profile-identity">'+
 '<button type="button" data-act="profile-expand" aria-expanded="'+(stage>=1)+'" aria-label="'+h(tr(stage>=1?'Открыть фото полностью':'Развернуть фото'))+'" class="profile-portrait-trigger'+(stage>=1?' expanded':'')+'">'+portrait+'</button>'+
 '<div class="profile-identity-caption">'+caption+'</div></div></header><section class="conversation-profile-content">'+
 (quick?'<div class="profile-quick-actions">'+quick+'</div>':'')+(p?channelCard(ctx.details?.channel):'')+(fields?'<div class="conversation-profile-details">'+fields+'</div>':'')+(!saved?'<section id="profile-media-section">'+profileMediaHTML(ctx)+'</section>':'')+'</section></div>'+
 '<section class="zippy-profile-photo-view" role="dialog" aria-label="'+h(tr('Фото профиля'))+'" aria-hidden="'+(stage!==2)+'" '+(stage!==2?'inert':'aria-modal="true"')+'><div class="profile-photo-full-toolbar">'+btn('back','profile-photo-close',tr('Назад'),'profile-full-back')+'<b dir="auto">'+h(title)+'</b></div><div class="profile-full-portrait">'+profilePortrait(p,r,saved,ctx,true)+'</div></section></main>';
 const page=$('.fluid-profile-page'),scroll=$('.conversation-profile-scroll'),viewer=$('.zippy-profile-photo-view'),trigger=$('.profile-portrait-trigger');
 if(scroll)scroll.scrollTop=old;
 ctx.photoUI={page,scroll,viewer,trigger,toolbar:$('.profile-fluid-toolbar'),image:trigger?.querySelector?.('img')};
 ctx.photoProgress=stage;updateProfilePhotoVisual(ctx,stage);
 setProfilePhotoStageDOM(ctx,stage);
 if(scroll)scroll.addEventListener('scroll',()=>{if(profileActive(ctx))updateProfilePhotoVisual(ctx,ctx.photoProgress)},{passive:true});
 if(ctx.photoUI.image)ctx.photoUI.image.addEventListener('load',()=>{if(profileActive(ctx))updateProfilePhotoVisual(ctx,ctx.photoProgress)},{once:true});
 if(typeof ResizeObserver==='function'&&page){ctx.photoResize=new ResizeObserver(()=>{if(profileActive(ctx))updateProfilePhotoVisual(ctx,ctx.photoProgress)});ctx.photoResize.observe(page)}
 bindProfilePhotoGestures(scroll,ctx,false);bindProfilePhotoGestures(viewer,ctx,true);
}
const profileClamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
const profileMix=(a,b,p)=>a+(b-a)*p;
// Geometry is shared by live touch tracking and the release animation. The
// portrait stays in one element, so neither image nor layout flashes on release.
function profilePhotoGeometry(width,height,amount,scrollTop=0,imageRatio=0){
 const p=profileClamp(amount),v=profileClamp(amount-1),size=profileClamp(width*.24,86,112);
 const compactTop=48,compactCaption=compactTop+size+9,compactHeight=compactCaption+78;
 const fullWidth=imageRatio>0?Math.min(width,height*imageRatio):Math.min(width,height);
 const fullHeight=imageRatio>0?fullWidth/imageRatio:fullWidth;
 const sc=profileClamp((scrollTop-22)/105)*(1-p),bar=profileClamp((scrollTop-35)/85);
 return {progress:p,viewer:v,heroSize:profileMix(size,width,p),heroTop:profileMix(compactTop,0,p),
  radius:profileMix(size/2,0,p),headerHeight:profileMix(compactHeight,width,p),
  captionTop:profileMix(compactCaption,Math.max(48,width-90),p),
  scrollScale:1-.57*sc,scrollFade:1-sc,toolbar:bar,
  viewerWidth:profileMix(width,fullWidth,v),viewerHeight:profileMix(width,fullHeight,v),
  viewerTop:profileMix(0,(height-fullHeight)/2,v)};
}
function updateProfilePhotoVisual(ctx,amount){
 if(!profileActive(ctx)||!ctx.photoUI?.page)return;
 const {page,scroll,image}=ctx.photoUI,style=page.style;
 const width=page.clientWidth||window.innerWidth||393,height=page.clientHeight||window.innerHeight||852;
 const ratio=image?.naturalWidth>0&&image?.naturalHeight>0?image.naturalWidth/image.naturalHeight:0;
 const g=profilePhotoGeometry(width,height,amount,scroll?.scrollTop||0,ratio);
 ctx.photoProgress=amount;ctx.photoGeometry=g;
 const vars={'photo-size':g.heroSize+'px','photo-top':g.heroTop+'px','photo-radius':g.radius+'px','photo-header-height':g.headerHeight+'px','photo-caption-top':g.captionTop+'px','photo-expand-p':g.progress,'photo-expand-percent':g.progress*100+'%','photo-scroll-scale':g.scrollScale,'photo-scroll-opacity':g.scrollFade,'photo-toolbar-p':g.toolbar,'photo-toolbar-fill':g.toolbar*100+'%','photo-viewer-p':g.viewer,'photo-viewer-width':g.viewerWidth+'px','photo-viewer-height':g.viewerHeight+'px','photo-viewer-top':g.viewerTop+'px','photo-viewer-fit':g.viewer>=.999?'contain':'cover'};
 for(const [key,value] of Object.entries(vars))style?.setProperty('--'+key,String(value));
}
function setProfilePhotoStageDOM(ctx,stage){
 const ui=ctx.photoUI;if(!ui)return;
 if(ui.page?.dataset)ui.page.dataset.photoStage=String(stage);
 if(ui.scroll)ui.scroll.inert=stage===2;if(ui.toolbar)ui.toolbar.inert=stage===2;
 if(ui.viewer){ui.viewer.inert=stage!==2;ui.viewer.setAttribute?.('aria-hidden',String(stage!==2));if(stage===2)ui.viewer.setAttribute?.('aria-modal','true');else ui.viewer.removeAttribute?.('aria-modal')}
 ui.trigger?.classList?.toggle('expanded',stage>=1);
 ui.trigger?.setAttribute?.('aria-expanded',String(stage>=1));
 ui.trigger?.setAttribute?.('aria-label',tr(stage>=1?'Открыть фото полностью':'Развернуть фото'));
}
function disposeProfilePhotoUI(ctx){
 if(!ctx)return;
 if(ctx.photoFrame!=null&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(ctx.photoFrame);
 ctx.photoFrame=null;ctx.photoAnimating=false;ctx.photoResize?.disconnect?.();ctx.photoResize=null;ctx.photoUI=null;
}
function settleProfilePhoto(ctx,stage){
 if(!profileActive(ctx))return;
 if(ctx.photoFrame!=null&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(ctx.photoFrame);
 ctx.photoFrame=null;
 const start=Number.isFinite(ctx.photoProgress)?ctx.photoProgress:stage;
 ctx.photoStage=stage;ctx.expanded=stage>0;ctx.gestureActive=false;
 setProfilePhotoStageDOM(ctx,stage);
 const complete=()=>{
  if(!profileActive(ctx))return;
  ctx.photoAnimating=false;ctx.photoFrame=null;updateProfilePhotoVisual(ctx,stage);
  if(ctx.pendingRender){ctx.pendingRender=false;renderConversationProfile(true)}
 };
 if(Math.abs(start-stage)<.001||typeof requestAnimationFrame!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches){complete();return}
 ctx.photoAnimating=true;
 const duration=profileClamp(185+Math.abs(stage-start)*110,185,295);let initial=null;
 const frame=now=>{
  if(!profileActive(ctx)){ctx.photoAnimating=false;return}
  initial??=now;const t=profileClamp((now-initial)/duration),eased=1-Math.pow(1-t,3);
  updateProfilePhotoVisual(ctx,profileMix(start,stage,eased));
  if(t<1)ctx.photoFrame=requestAnimationFrame(frame);else complete();
 };
 ctx.photoFrame=requestAnimationFrame(frame);
}
function setConversationPhotoStage(ctx,stage){
 if(!profileActive(ctx))return;stage=profileClamp(stage,0,2);
 if(stage===ctx.photoStage&&!ctx.gestureActive)return;
 ctx.ignoreClickUntil=Date.now()+350;settleProfilePhoto(ctx,stage);
}
const profileHeroDragDistance=width=>profileClamp(width*.60,105,245);
function profileDragProgress(stage,dy,width,height){
 const heroDistance=profileHeroDragDistance(width),viewerDistance=profileClamp(height*.29,100,255);
 const range=dy>=0?(stage===1?viewerDistance:heroDistance):(stage===2?viewerDistance:heroDistance);
 return profileClamp(stage+dy/range,Math.max(0,stage-1),Math.min(2,stage+1));
}
function bindProfilePhotoGestures(area,ctx,full){
 if(!area||typeof area.addEventListener!=='function')return;
 let g=null;
 const stop=()=>{if(!g)return;const {stage,excess}=g;g=null;if(excess&&!full)area.scrollTop=0;ctx.gestureActive=false;settleProfilePhoto(ctx,stage)};
 const begin=(x,y,target,id)=>{
  if(!profileActive(ctx)||ctx.photoAnimating||(!full&&area.scrollTop>2)||target?.closest?.('a,input,textarea,select'))return;
  g={x,y,id,stage:ctx.photoStage||0,claimed:false};ctx.gestureActive=true;
 };
 const track=(x,y,e)=>{
  if(!g)return;
  const dx=x-g.x,dy=y-g.y;
  if(!g.claimed&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){stop();return}
  if(!g.claimed&&Math.abs(dy)>4&&Math.abs(dy)>Math.abs(dx)){
   if((dy>0&&g.stage<2)||(dy<0&&g.stage>0))g.claimed=true;
   else{stop();return}
  }
  if(g.claimed){
   if(e.cancelable!==false)e.preventDefault();
   const ui=ctx.photoUI,width=ui?.page?.clientWidth||window.innerWidth||393,height=ui?.page?.clientHeight||window.innerHeight||852;
   const progress=profileDragProgress(g.stage,dy,width,height);
   updateProfilePhotoVisual(ctx,progress);
   // A long upward pull continues naturally into the media list after the photo shrinks.
   if(!full&&g.stage===1){const excess=Math.max(0,-dy-profileHeroDragDistance(width));if(excess||g.excess){area.scrollTop=excess;g.excess=excess;updateProfilePhotoVisual(ctx,progress)}}
  }
 };
 const finish=(x,y,e)=>{
  if(!g)return;
  const {stage,claimed}=g,dx=x-g.x,dy=y-g.y,next=stage+(dy>0?1:-1);
  const valid=(claimed||Math.abs(dy)>=45)&&Math.abs(dy)>=45&&Math.abs(dy)>Math.abs(dx)*1.25&&next>=0&&next<=2;
  if(claimed&&e.cancelable!==false)e.preventDefault();
  if(valid){if(e.cancelable!==false)e.preventDefault();g=null;setConversationPhotoStage(ctx,next)}
  else stop();
 };
 area.addEventListener('touchstart',e=>{if(e.touches.length!==1){stop();return}const t=e.touches[0];begin(t.clientX,t.clientY,e.target,t.identifier)},{passive:true});
 area.addEventListener('touchmove',e=>{if(e.touches.length!==1){stop();return}const t=e.touches[0];if(g&&g.id===t.identifier)track(t.clientX,t.clientY,e)},{passive:false});
 area.addEventListener('touchend',e=>{if(!g)return;const t=Array.from(e.changedTouches).find(t=>t.identifier===g.id);if(t)finish(t.clientX,t.clientY,e);else stop()},{passive:false});
 area.addEventListener('touchcancel',stop,{passive:true});
 area.onpointerdown=e=>{if(e.pointerType==='touch'||e.button>0)return;begin(e.clientX,e.clientY,e.target,e.pointerId)};
 area.onpointermove=e=>{if(e.pointerType!=='touch'&&g?.id===e.pointerId){track(e.clientX,e.clientY,e);if(g?.claimed)try{area.setPointerCapture(e.pointerId)}catch{}}};
 area.onpointerup=e=>{if(e.pointerType!=='touch'&&g?.id===e.pointerId)finish(e.clientX,e.clientY,e)};
 area.onpointercancel=e=>{if(e.pointerType!=='touch')stop()};
 area.addEventListener('wheel',e=>{
  if(!profileActive(ctx)||ctx.photoAnimating||!full&&area.scrollTop>2||Math.abs(e.deltaY)<25||Math.abs(e.deltaY)<Math.abs(e.deltaX)||ctx.ignoreClickUntil>Date.now())return;
  const next=(ctx.photoStage||0)+(e.deltaY<0?1:-1);
  if(next<0||next>2)return;e.preventDefault();setConversationPhotoStage(ctx,next);
 },{passive:false});
}

async function loadConversationProfileMedia(ctx){
 if(!profileActive(ctx))return;const seq=++ctx.mediaSeq;ctx.mediaLoading=true;ctx.mediaError=false;ctx.media=[];ctx.mediaUrls.clear();renderConversationProfile(true);
 try{
  let data;if(state.demo){data=(state.msgs||[]).filter(m=>ctx.mediaKind==='media'?['image','video'].includes(m.kind):ctx.mediaKind==='voice'?m.kind==='voice':m.kind==='file')}
  else data=await findServerMessages('',ctx.mediaKind,messageContext());
  if(!profileActive(ctx)||ctx.mediaSeq!==seq)return;ctx.media=data.slice(0,60);ctx.mediaLoading=false;renderConversationProfile(true);
  const visible=ctx.mediaKind==='media'&&!state.demo?ctx.media.slice(0,30):[];
  if(visible.length){
   const c=state.client,storage=c.storage.from('zippy-media'),{data:signed,error}=await storage.createSignedUrls(visible.map(m=>m.body),300);
   if(error||!profileActive(ctx)||ctx.mediaSeq!==seq)return;
   const origin=new URL(ZIPPY_CONFIG.url).origin;
   for(const item of signed||[]){try{const url=new URL(item.signedUrl);if(url.origin!==origin||url.protocol!=='https:')continue;const m=visible.find(v=>v.body===item.path);if(m)ctx.mediaUrls.set(m.id,url.href)}catch{}}
   if(profileActive(ctx)&&ctx.mediaSeq===seq)renderConversationProfile(true);
  }
 }catch{if(profileActive(ctx)&&ctx.mediaSeq===seq){ctx.mediaLoading=false;ctx.mediaError=true;renderConversationProfile(true)}}
}
async function openFeaturedChannel(){
 const ctx=conversationProfileReturn,ch=ctx?.details?.channel;if(!profileActive(ctx)||!ch||!validUuid(ch.id))return;
 const c=state.client;if(ctx.joining)return;ctx.joining=true;
 try{
  if(!ch.can_open){if(!ch.can_join)return;const {data,error}=await c.rpc('zippy_join_profile_channel',{channel_id:ch.id});if(error||!data)throw error||Error('join denied')}
  const {data,error}=await c.from('zippy_rooms').select('*').eq('id',ch.id).single();if(error||!data)throw error||Error('channel');
  if(!profileActive(ctx))return;disposeProfilePhotoUI(ctx);conversationProfileReturn=null;tab('chats');if(!state.rooms.some(r=>r.id===data.id))state.rooms.unshift(data);openRoom(data);
 }catch{if(profileActive(ctx))toast(tr('Не удалось открыть канал'))}finally{ctx.joining=false}
}
async function saveContactNickname(p,value){
 const u=state.user?.id,c=state.client,epoch=authEpoch,nickname=String(value??'').trim()||null;
 if(!u||!p?.id||p.id===u||nickname&&Array.from(nickname).length>60)throw Error('invalid nickname');
 if(!await addContact(p)||state.user?.id!==u||epoch!==authEpoch)throw Error('add contact');
 if(!state.demo){
  const res=await c.from('zippy_contacts').update({nickname}).eq('owner_id',u).eq('contact_id',p.id).select('contact_id,nickname').single();
  if(res.error||res.data?.contact_id!==p.id)throw res.error||Error('rename denied');
 }
 if(state.user?.id!==u||epoch!==authEpoch)return false;
 contactNameVersion++;
 const contact=state.contacts.find(x=>x.id===p.id);
 if(contact){contact.nickname=nickname;state.local.contacts=state.contacts;saveLocal()}
 return true;
}
function editContactName(){
 const ctx=conversationProfileReturn,p=state.peer;if(!profileActive(ctx)||!p)return;
 const known=state.contacts.some(x=>x.id===p.id);
 const s=sheet(tr('Изменить имя контакта'),'<form><label class="field-label">'+h(tr('Имя'))+'</label><input name="nickname" value="'+h(contactDisplayName(p))+'" maxlength="60" autocomplete="off" dir="auto"><p class="caption">'+h(tr('Это имя видно только тебе. Настоящий @username не изменится.'))+'</p>'+(!known?'<p class="caption">'+h(tr('Контакт будет добавлен в твой список.'))+'</p>':'')+'<button type="submit" class="primary">'+h(tr('Сохранить'))+'</button><button type="button" class="secondary" data-reset-name>'+h(tr('Вернуть исходное имя'))+'</button><div class="error" role="status"></div></form>');
 const form=s.querySelector('form'),input=form.querySelector('input'),save=form.querySelector('.primary'),reset=form.querySelector('[data-reset-name]');
 let busy=false;
 const persist=async value=>{
  if(busy||!profileActive(ctx))return;busy=true;save.disabled=reset.disabled=true;
  try{if(!await saveContactNickname(p,value))return;if(profileActive(ctx)){closeSheet();renderConversationProfile(true);toast(tr('Имя контакта сохранено'))}}
  catch{if(s.isConnected)form.querySelector('.error').textContent=tr('Не удалось сохранить имя контакта.')}
  finally{busy=false;save.disabled=reset.disabled=false}
 };
 form.onsubmit=e=>{e.preventDefault();persist(input.value)};
 reset.onclick=()=>persist(null);
}
async function conversationProfileAction(action){
 const ctx=conversationProfileReturn;if(!profileActive(ctx))return;
 if(action==='chat'){closeConversationProfile();return}
 if(action==='rename-contact'){closeSheet();editContactName();return}
 if(action==='call'){toast(tr('Звонки пока не подключены'));return}
 if(action==='mute'&&state.peer){const id=state.peer.id,pref=state.local.chatPrefs[id]??={};pref.mute=!pref.mute;saveLocal();renderConversationProfile(true);return}
 if(action==='add-contact'){if(state.peer&&await addContact(state.peer)){if(profileActive(ctx)){closeSheet();renderConversationProfile(true);loadConversationProfileDetails(ctx)}toast(tr('Контакт добавлен'))}return}
 if(action==='block'){await changeBlock();if(profileActive(ctx)){ctx.details=null;ctx.avatarUrl='';ctx.restricted=state.blocked;renderConversationProfile(true);loadConversationProfileDetails(ctx)}return}
 const allowed=['chat-search','room-members','room-add','room-rename','room-leave','polls','poll-new','wallpaper-picker'];
 if(allowed.includes(action)){closeSheet();closeConversationProfile();await onAction(action)}
}
function peerInfo(){openConversationProfile()}
async function changeBlock(){let p=state.peer;if(!p)return;if(!confirm(state.blocked?tr('Разблокировать пользователя?'):tr('Заблокировать пользователя?')))return;try{if(!state.demo){let q=state.blocked?state.client.from('zippy_blocks').delete().eq('owner_id',state.user.id).eq('blocked_id',p.id):state.client.from('zippy_blocks').insert({blocked_id:p.id});let {error}=await q;if(error)throw error}state.blocked=!state.blocked;closeSheet();if($('#message')){$('#message').disabled=state.blocked;$('#message').placeholder=state.blocked?tr('Пользователь заблокирован'):tr('Сообщение')}toast(state.blocked?tr('Пользователь заблокирован'):tr('Пользователь разблокирован'))}catch{toast(tr('Не удалось изменить блокировку'))}}
async function blockedList(){let s=sheet(tr('Чёрный список'),trMarkup('<div id="block-list" class="caption">Загрузка…</div>'));if(state.demo){s.querySelector('#block-list').textContent=tr('В демонстрации нет заблокированных аккаунтов');return}try{let {data,error}=await state.client.from('zippy_blocks').select('blocked_id').eq('owner_id',state.user.id);if(error)throw error;let box=s.querySelector('#block-list');box.innerHTML=data.length?data.map(x=>`<button class="row" data-act="unblock:${h(x.blocked_id)}${trMarkup("\"><span class=\"label\">Аккаунт ")}${h(x.blocked_id.slice(0,8))}${trMarkup("</span><span class=\"accent\">Разблокировать</span></button>")}`).join(''):tr('Нет заблокированных аккаунтов')}catch{s.querySelector('#block-list').textContent=tr('Не удалось загрузить список')}}
function createRoom(kind){
 if(state.demo){toast(tr('Создание групп доступно после входа в аккаунт'));return}
 const channel=kind==='channel',s=sheet(tr(channel?'Новый канал':'Новая группа'),'<form><input name="title" placeholder="'+h(tr('Название'))+'" maxlength="80" required>'+(channel?'<label class="row profile-check"><input class="toggle" type="checkbox" name="feature" checked><span class="label">'+h(tr('Показывать канал в профиле'))+'</span></label><p class="caption">'+h(tr('Выбранный канал видят зарегистрированные пользователи. Они смогут подписаться.'))+'</p>':'')+'<button class="primary">'+h(tr('Создать'))+'</button><p class="error"></p></form>');
 s.querySelector('form').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target),title=String(fd.get('title')||'').trim();if(!title||title.length>80||!['group','channel'].includes(kind))return;const b=e.target.querySelector('button'),u=state.user.id;b.disabled=true;
 try{const {data,error}=await state.client.from('zippy_rooms').insert({title,kind}).select().single();if(error)throw error;
  if(channel&&fd.get('feature')&&state.user?.id===u){try{await saveProfileDetails({featured_channel_id:data.id},u)}catch{toast(tr('Канал создан, но не удалось добавить его в профиль'))}}
  if(state.user?.id===u&&s.isConnected){state.rooms.unshift(data);openRoom(data)}
 }catch{if(s.isConnected)e.target.querySelector('.error').textContent=tr('Не удалось создать чат')}finally{b.disabled=false}
 };
}
async function pollList(){let r=state.room;if(!r||state.demo)return;let s=sheet(tr('Опросы'),trMarkup('<div id="poll-list" class="caption">Загрузка…</div>'));try{let {data,error}=await state.client.from('zippy_room_polls').select('*').eq('room_id',r.id).order('created_at',{ascending:false}).limit(30);if(error)throw error;let list=s.querySelector('#poll-list');list.innerHTML='';for(let p of data){let {data:votes,error:err}=await state.client.from('zippy_room_votes').select('user_id,choice').eq('poll_id',p.id);if(err)continue;let mine=votes.find(v=>v.user_id===state.user.id),box=document.createElement('div');box.className='group';box.innerHTML=`<div class="row"><b>${h(p.question)}</b></div>${p.options.map((o,i)=>`<button class="row" data-vote="${i+1}" ${mine?'disabled':''}><span class="label">${h(o)}</span><span class="trail">${votes.filter(v=>v.choice===i+1).length}${mine?.choice===i+1?' ✓':''}</span></button>`).join('')}`;box.querySelectorAll('[data-vote]').forEach(b=>b.onclick=async()=>{let {error}=await state.client.from('zippy_room_votes').insert({poll_id:p.id,choice:Number(b.dataset.vote)});if(error)toast(tr('Не удалось проголосовать'));else pollList()});list.append(box)}if(!data.length)list.textContent=tr('Опросов пока нет')}catch{s.querySelector('#poll-list').textContent=tr('Ошибка загрузки')}}
async function loadDevices(){const el=$('#devices');if(el)el.innerHTML=trMarkup('<p class="caption">Список других устройств не предоставляется текущим сервером. Можно завершить остальные сеансы.</p>')}
async function loadStaff(){const el=$('#staff');if(!el)return;try{let {data,error}=await state.client.from('zippy_roles').select('role,blocked,premium,verified');if(error)throw error;if(el.isConnected)el.innerHTML=group(tr('Доступные записи'),`${trMarkup("<div class=\"row\"><span class=\"label\">Аккаунты, доступные по политике сервера</span><b>")}${data.length}</b></div><div class="row"><span class="label">Premium</span><b>${data.filter(x=>x.premium).length}</b></div>`)}catch{el.textContent=tr('Статистика недоступна')}}
async function editMessage(m){let s=sheet(tr('Редактировать сообщение'),`<form><textarea name="body" rows="4" maxlength="6000" required>${h(m.body)}${trMarkup("</textarea><button class=\"primary\">Сохранить</button></form>")}`);s.querySelector('form').onsubmit=async e=>{e.preventDefault();let body=String(new FormData(e.target).get('body')).trim();if(!body)return;try{if(state.demo){let x=state.local.demoMessages.find(x=>x.id===m.id);x.body=body;saveLocal()}else{let {error}=await state.client.from(state.room?'zippy_room_posts':'zippy_messages').update({body}).eq('id',m.id);if(error)throw error}closeSheet();loadMessages()}catch{toast(tr('Ошибка сохранения'))}}}
let pressTimer,held=false,pressStart;document.addEventListener('pointerdown',e=>{let b=e.target.closest('[data-message], [data-peer]');if(!b)return;held=false;pressStart=[e.clientX,e.clientY];pressTimer=setTimeout(()=>{held=true;if(b.dataset.message)messageMenu(state.msgs.find(x=>String(x.id)===b.dataset.message));else{let p=findPeer(b.dataset.peer);if(p)chatOptions(p)}},480)});document.addEventListener('pointermove',e=>{if(pressStart&&Math.hypot(e.clientX-pressStart[0],e.clientY-pressStart[1])>9)clearTimeout(pressTimer)});for(let t of ['pointerup','pointercancel'])document.addEventListener(t,()=>{clearTimeout(pressTimer);pressStart=null;setTimeout(()=>held=false,150)});document.addEventListener('contextmenu',e=>{let b=e.target.closest('[data-message],[data-peer]');if(b){e.preventDefault();if(b.dataset.message)messageMenu(state.msgs.find(x=>String(x.id)===b.dataset.message));else{let p=findPeer(b.dataset.peer);if(p)chatOptions(p)}}});
async function onAction(a){const [op,...rest]=a.split(':'),v=rest.join(':');if(op.startsWith('cp-'))return handleStoreAction(op,v);let m=state.msgs.find(x=>String(x.id)===v);switch(op){case'wallpaper-picker':sheet(tr('Обои чата'),wallpaperPage());break;case'wallpaper-set':setWallpaper(v);break;case'wallpaper-replace':chooseCustomWallpaper();break;case'language-set':setLanguageInPage(v);break;case'auth':if(!oauthPending){state.authMode=v;renderAuth()}break;case'oauth':await startOAuth(v);break;case'login-methods':if(state.user)loginMethods();break;case'link-provider':linkProviderSheet(v);break;case'tab':state.filter='all';tab(v);break;case'go':go(v);break;case'back':back();break;case'close':closeSheet();break;case'noop':break;case'filter':closeSheet();if(v==='manage'){go('folders');break}state.filter=v;render();break;case'contact':contactSheet();break;case'new':newSheet();break;case'peer':openChat(findPeer(v));break;case'room':openRoom(state.rooms.find(r=>r.id===v));break;case'refresh':refreshInbox();break;case'refresh-chat':loadMessages();break;case'chat-options':sheet(tr('Чаты'),group('',row('edit',tr('Новое сообщение'),'new')+row('folder',tr('Папки с чатами'),'go:folders')+row('archive',tr('Архив'),'filter:archive')+state.local.folders.map(f=>row('folder',f.name,'filter:'+f.id)).join('')));break;case'sort':sheet(tr('Сортировка контактов'),group('',row('sort',tr('По имени'),'sort-set:name',state.sort==='name'?'✓':'')+row('sort',tr('По порядку добавления'),'sort-set:added',state.sort==='added'?'✓':'')));break;case'sort-set':state.sort=v;closeSheet();renderList();break;case'invite':{let url=location.protocol.startsWith('http')?new URL('./',location.href).href:'https://grishakov66.github.io/Zippy/';try{if(navigator.share)await navigator.share({title:'Zippy',text:tr('Общайся в Zippy'),url});else{await navigator.clipboard.writeText(url);toast(tr('Ссылка скопирована'))}}catch(e){if(e.name!=='AbortError')sheet(tr('Пригласить друзей'),`<input readonly value="${h(url)}" style="width:100%">`)}break}case'edit-profile':editProfile();break;case'status-edit':statusEdit();break;case'status-clear':delete state.local.profileStatus;saveLocal();closeSheet();render();break;case'avatar-edit':avatarEdit();break;case'photo-clear':await clearAccountPhoto();break;case'logout':if(confirm(tr('Выйти из аккаунта?'))){if(!state.demo){let {error}=await state.client.auth.signOut({scope:'local'});if(error){toast(tr('Не удалось выйти'));break}}stopRealtime();state.user=null;state.demo=false;state.inbox=[];state.rooms=[];state.contacts=[];state.local={};state.prefs={};clearToast();closeSheet();renderAuth()}break;case'theme':state.local.theme=v;saveLocal();render();break;case'search-kind':state.local.searchKind=v;let savedQuery=state.search;render();state.search=savedQuery;let sq=$('#page-search');if(sq)sq.value=savedQuery;renderList();scheduleGlobalSearch();break;case'calls-options':sheet(tr('Звонки'),group('',row('phone',tr('Новый звонок'),'call')+row('info',tr('О звонках'),'call')));break;case'accent':state.local.accent=v==='default'?'':v;saveLocal();render();break;case'folder-new':manageFolder();break;case'folder-edit':manageFolder(v);break;case'folder-delete':if(confirm(tr('Удалить папку? Чаты сохранятся.'))){state.local.folders=state.local.folders.filter(x=>x.id!==v);if(state.filter===v)state.filter='all';saveLocal();closeSheet();render()}break;case'pin':case'archive':case'mute':{let pref=state.local.chatPrefs[v]||{};state.local.chatPrefs[v]={...pref,[op]:!pref[op]};saveLocal();closeSheet();renderList();break}case'peer-info':peerInfo();break;case'profile-action':await conversationProfileAction(v);break;case'profile-more':profileMoreMenu();break;case'profile-expand':{const ctx=conversationProfileReturn;if(profileActive(ctx)&&!(ctx.ignoreClickUntil>Date.now()))setConversationPhotoStage(ctx,(ctx.photoStage||0)+1);break}case'profile-photo-close':{const ctx=conversationProfileReturn;if(profileActive(ctx))setConversationPhotoStage(ctx,1);break}case'profile-media-tab':{const ctx=conversationProfileReturn;if(profileActive(ctx)&&['media','voice','files'].includes(v)){ctx.mediaKind=v;loadConversationProfileMedia(ctx)}break}case'profile-media-open':{const ctx=conversationProfileReturn;if(profileActive(ctx)){const media=ctx.media.find(item=>item.id===v);if(media)await openMedia(media)}break}case'profile-channel':await openFeaturedChannel();break;case'peer-menu':sheet(tr('Чат'),group('',row('user',tr('О чате'),'peer-info')+row('search',tr('Найти сообщение'),'chat-search')+row('palette',tr('Обои чата'),'wallpaper-picker')+(state.room?row('info',tr('Опросы'),'polls'):row('shield',state.blocked?tr('Разблокировать'):tr('Заблокировать'),'block'))));break;case'saved-search':savedSearch();break;case'saved-options':sheet(tr('Избранное'),group('',row('search',tr('Найти сообщение'),'saved-search')+row('palette',tr('Обои чата'),'wallpaper-picker')+row('info',tr('О чате'),'saved-info')));break;case'saved-info':openConversationProfile();break;case'saved-message':savedMessageMenu(Number(v));break;case'saved-copy':{const i=Number(v),body=savedItems()[i]?.body;if(typeof body!=='string')break;closeSheet();try{await navigator.clipboard.writeText(body);toast(tr('Скопировано'))}catch{sheet(tr('Копировать'),'<textarea readonly style="width:100%">'+h(body)+'</textarea>')}break}case'saved-delete':await removeSaved(Number(v));break;case'saved-edit':editSaved(Number(v));break;case'chat-search':chatSearchSheet();break;case'search-hit':await openSearchHit(v);break;case'jump':closeSheet();[...document.querySelectorAll('[data-message]')].find(x=>x.dataset.message===v)?.scrollIntoView({block:'center',behavior:'smooth'});break;case'add-contact':if(state.peer&&await addContact(state.peer)){closeSheet();$('#unknown')?.remove();toast(tr('Контакт добавлен'))}break;case'block':changeBlock();break;case'blocks':blockedList();break;case'unblock':if(!state.demo){let {error}=await state.client.from('zippy_blocks').delete().eq('owner_id',state.user.id).eq('blocked_id',v);if(error)toast(tr('Не удалось разблокировать'));else blockedList()}break;case'emoji-panel':$('#emoji-panel').hidden=!$('#emoji-panel').hidden;break;case'emoji':{const i=$('#message');if(i){i.value+=v;i.dispatchEvent(new Event('input'));i.focus()}break}case'cancel-reply':state.reply=null;$('#reply').innerHTML='';break;case'message':messageMenu(m);break;case'reply':closeSheet();if(m)replyTo(m);break;case'copy':closeSheet();if(m){try{await navigator.clipboard.writeText(m.body);toast(tr('Скопировано'))}catch{sheet(tr('Копировать'),`<textarea readonly style="width:100%">${h(m.body)}</textarea>`)}}break;case'save':if(m&&!mediaKinds.has(m.kind)&&await cloudAppendSaved(m.body)){closeSheet();toast(tr('Добавлено в избранное'))}break;case'forward':if(m&&!mediaKinds.has(m.kind)){let ps=[...new Map([...state.contacts,...state.inbox].map(x=>[x.id,x])).values()];let s=sheet(tr('Переслать сообщение'),ps.length?ps.map(p=>personRow(p,'','',`forward-to:${m.id}|${p.id}`)).join(''):empty('users',tr('Некому переслать'),tr('Сначала добавь контакты.')));}break;case'forward-to':{let [mid,pid]=v.split('|'),msg=state.msgs.find(x=>String(x.id)===mid),p=findPeer(pid);if(!msg||!p||mediaKinds.has(msg.kind))return;try{if(state.demo){state.local.demoMessages.push({id:String(Date.now()),sender_id:state.user.id,recipient_id:p.id,body:msg.body,kind:'forward',created_at:new Date().toISOString()});saveLocal()}else{let {error}=await state.client.from('zippy_messages').insert({sender_id:state.user.id,recipient_id:p.id,body:msg.body,kind:'forward'});if(error)throw error}closeSheet();toast(tr('Сообщение переслано'))}catch{toast(tr('Не удалось переслать'))}break}case'edit-msg':if(m&&m.sender_id===state.user.id)editMessage(m);break;case'delete-msg':if(m&&(m.sender_id===state.user.id||state.room?.owner_id===state.user.id)&&confirm(tr('Удалить сообщение у всех?'))){try{if(state.demo){state.local.demoMessages=state.local.demoMessages.filter(x=>x.id!==m.id);saveLocal()}else{let {error}=await state.client.from(state.room?'zippy_room_posts':'zippy_messages').delete().eq('id',m.id);if(error)throw error}closeSheet();loadMessages({force:true});refreshInbox()}catch{toast(tr('Не удалось удалить сообщение'))}}break;case'create':createRoom(v);break;case'room-add':{let r=state.room,s=sheet(tr('Добавить участника'),`${trMarkup("<form><input name=\"username\" placeholder=\"Имя пользователя\" required><button class=\"primary\">Добавить</button><p class=\"error\"></p></form>")}`);s.querySelector('form').onsubmit=async e=>{e.preventDefault();let val=String(new FormData(e.target).get('username')).trim().replace(/^@/,'');if(!/^[A-Za-z0-9_]{3,32}$/.test(val)){e.target.querySelector('.error').textContent=tr('Введи точное имя пользователя.');return}try{let {data,error}=await state.client.from('zippy_profiles').select('id').ilike('username',usernamePattern(val)).maybeSingle();if(error||!data)throw Error();let result=await state.client.from('zippy_room_members').insert({room_id:r.id,user_id:data.id});if(result.error)throw result.error;closeSheet();toast(tr('Участник добавлен'))}catch{e.target.querySelector('.error').textContent=tr('Не удалось добавить участника')}};break}case'room-leave':if(state.room&&confirm(tr('Покинуть чат?'))){let {error}=await state.client.from('zippy_room_members').delete().eq('room_id',state.room.id).eq('user_id',state.user.id);if(error)toast(tr('Не удалось покинуть чат'));else{back();refreshRooms()}}break;case'polls':pollList();break;case'poll-new':{let r=state.room,s=sheet(tr('Новый опрос'),`${trMarkup("<form><input name=\"question\" placeholder=\"Вопрос\" required maxlength=\"150\"><textarea name=\"options\" placeholder=\"Каждый вариант с новой строки (2–6)\" rows=\"5\" required></textarea><button class=\"primary\">Создать</button><p class=\"error\"></p></form>")}`);s.querySelector('form').onsubmit=async e=>{e.preventDefault();let f=new FormData(e.target),opts=String(f.get('options')).split('\n').map(x=>x.trim()).filter(Boolean);if(opts.length<2||opts.length>6){e.target.querySelector('.error').textContent=tr('Нужно от двух до шести вариантов.');return}let {error}=await state.client.from('zippy_room_polls').insert({room_id:r.id,question:f.get('question'),options:opts});if(error)e.target.querySelector('.error').textContent=tr('Не удалось создать опрос');else pollList()};break}case'other-sessions':if(state.demo){toast(tr('Демонстрационный режим'));break}if(confirm(tr('Завершить остальные сеансы?'))){let {error}=await state.client.auth.signOut({scope:'others'});toast(error?tr('Ошибка завершения'):tr('Остальные сеансы завершены'))}break;case'cache':if('caches'in window){for(let k of await caches.keys())if(/^zippy/i.test(k))await caches.delete(k)}toast(tr('Кеш очищен'));break;case'storage-usage':if(state.demo){toast(tr('Демонстрационный режим'));break}try{let {data,error}=await state.client.storage.from('zippy-media').list(state.user.id,{limit:100});if(error)throw error;toast(tr('Объектов в папке: ')+data.length+tr(' (до 100)'))}catch{toast(tr('Не удалось проверить хранилище'))}break;case'reset-notifications':state.prefs.notificationPreview=false;state.prefs.notificationSound=true;await savePrefs();render();break;case'older-messages':messageLimit=Math.min(1000,messageLimit+100);await loadMessages({older:true});break;case'hide-msg':await hideMessage(m);break;case'report-msg':reportMessage(m);break;case'attach':attachmentSheet();break;case'pick-file':pickAttachment(v);break;case'media':openMedia(m);break;case'mic':startVoice();break;case'contact-remove':await removeContact(v);break;case'room-members':await roomMembers();break;case'room-remove':await removeRoomMember(v);break;case'room-rename':renameRoom();break;case'call':toast(tr('Звонки пока не подключены'));break;default:break}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(!b||b.disabled||!b.dataset.act)return;if(held){e.preventDefault();return}let a=b.dataset.act;if(b.tagName==='BUTTON')e.preventDefault();onAction(a).catch(err=>{console.error(err);toast(tr('Не удалось выполнить действие'))})});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(ov.children.length||state.route!=='chats')&&state.user){e.preventDefault();back()}});
// Web-only messaging features. No raw phone, bot token or secret storage key is used.
const MAX_MEDIA_BYTES=50*1024*1024;
function formatBytes(n){n=Number(n)||0;return n>=1048576?(n/1048576).toFixed(1)+' MB':n>=1024?Math.round(n/1024)+' KB':n+' B'}
function attachmentSheet(){
 if(!isChat()||state.demo){toast(tr('Вложения доступны в личных чатах и группах'));return}
 if(state.blocked||state.room?.kind==='channel'&&state.room.owner_id!==state.user.id){toast(tr('Отправка недоступна'));return}
 sheet(tr('Вложения'),group('',row('image',tr('Фото и видео'),'pick-file:gallery')+row('camera',tr('Камера'),'pick-file:camera')+row('clip',tr('Файл'),'pick-file:file')+row('mic',tr('Голосовое сообщение'),'mic'))+'<p class="caption">'+h(tr('До 50 МБ на файл. Вложения доступны только участникам переписки.'))+'</p>');
}
function pickAttachment(mode){
 if(!isChat()||state.demo||mediaBusy)return;
 const ctx=messageContext(),input=document.createElement('input');input.type='file';
 if(mode==='gallery')input.accept='image/*,video/*';
 if(mode==='camera'){input.accept='image/*';input.setAttribute('capture','environment')}
 input.style.display='none';document.body.append(input);
 input.onchange=async()=>{const file=input.files?.[0];input.remove();if(file&&contextCurrent(ctx)){closeSheet();await uploadMedia(file,ctx)}};
 input.oncancel=()=>input.remove();
 input.click();
}
function safeMediaKind(file,forced){
 if(forced==='voice')return 'voice';
 if(['image/png','image/jpeg','image/webp','image/gif','image/avif'].includes(file.type))return 'image';
 if(/^video\/(mp4|webm|quicktime|ogg)$/.test(file.type))return 'video';
 return 'file';
}
async function uploadMedia(file,ctx=messageContext(),forced=''){
 if(!ctx.key||!contextCurrent(ctx)||state.blocked||state.demo||mediaBusy||sendLocks.has(ctx.key))return false;
 if(!file||file.size<1||file.size>MAX_MEDIA_BYTES){toast(tr('Файл должен быть не больше 50 МБ'));return false}
 if(ctx.r?.kind==='channel'&&ctx.r.owner_id!==ctx.u)return false;
 mediaBusy=true;sendLocks.add(ctx.key);const kind=safeMediaKind(file,forced),original=String(file.name||'attachment').replace(/[\u0000-\u001f\u007f]/g,'').slice(0,200)||'attachment';
 const ext=/\.([a-z0-9]{1,12})$/i.exec(original)?.[1]?.toLowerCase()||'bin';
 const path=ctx.u+'/'+crypto.randomUUID()+'/file.'+ext;
 const mime=/^[a-z0-9][a-z0-9.+-]*\/[a-z0-9][a-z0-9.+-]*$/i.test(file.type)?file.type:'application/octet-stream';
 let uploaded=false;const b=$('#send-btn');if(b)b.disabled=true;toast(tr('Загрузка файла…'),15000);
 try{
  const result=await ctx.c.storage.from('zippy-media').upload(path,file,{contentType:mime,upsert:false,cacheControl:'60'});
  if(result.error)throw result.error;uploaded=true;
  if(state.user?.id!==ctx.u||authEpoch!==ctx.epoch)throw Error('account changed');
  await insertMessage(ctx,{body:path,kind,reply_to:ctx.reply,media_name:original,media_type:mime,media_size:file.size});
  if(contextCurrent(ctx)){state.reply=null;const el=$('#reply');if(el)el.innerHTML='';await loadMessages({force:true})}
  refreshInbox();toast(tr('Файл отправлен'));return true;
 }catch{if(uploaded&&state.user?.id===ctx.u&&authEpoch===ctx.epoch)try{await ctx.c.storage.from('zippy-media').remove([path])}catch{}toast(tr('Не удалось отправить файл'));return false}
 finally{mediaBusy=false;sendLocks.delete(ctx.key);if(b?.isConnected)b.disabled=false}
}
async function openMedia(m){
 if(!m||!mediaKinds.has(m.kind)||!state.user||state.demo)return;
 const ctx=messageContext(),s=sheet(messageLabel(m),'<div id="media-view" class="caption">'+h(tr('Загрузка…'))+'</div>');
 try{
  const storage=ctx.c.storage.from('zippy-media');
  const [preview,download]=await Promise.all([storage.createSignedUrl(m.body,120),storage.createSignedUrl(m.body,120,{download:m.media_name||'attachment'})]);
  if(preview.error||download.error)throw preview.error||download.error;
  const safe=(value)=>{const u=new URL(value),base=new URL(ZIPPY_CONFIG.url);if(u.protocol!=='https:'||u.origin!==base.origin)throw Error('unsafe url');return h(u.href)};
  if(!s.isConnected||!contextCurrent(ctx))return;
  const url=safe(preview.data.signedUrl),dl=safe(download.data.signedUrl),mime=String(m.media_type||'');
  const html=m.kind==='image'&&['image/png','image/jpeg','image/webp','image/gif','image/avif'].includes(mime)?'<img class="media-preview" src="'+url+'" alt="'+h(messageLabel(m))+'">':
   m.kind==='video'&&/^video\/(mp4|webm|quicktime|ogg)$/.test(mime)?'<video class="media-preview" controls playsinline preload="metadata" src="'+url+'"></video>':
   m.kind==='voice'&&/^audio\//.test(mime)?'<audio class="audio-preview" controls preload="metadata" src="'+url+'"></audio>':'';
  s.querySelector('#media-view').innerHTML=html+'<p class="caption">'+h(m.media_name||messageLabel(m))+' · '+h(formatBytes(m.media_size))+'</p><a class="primary media-download" rel="noopener noreferrer" href="'+dl+'">'+h(tr('Скачать файл'))+'</a>';
 }catch{if(s.isConnected)s.querySelector('#media-view').textContent=tr('Не удалось открыть вложение')}
}
async function startVoice(){
 if(!isChat()||state.demo||state.blocked||mediaBusy)return;
 if(state.room?.kind==='channel'&&state.room.owner_id!==state.user.id)return;
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder!=='function'){toast(tr('Запись голоса не поддерживается этим браузером'));return}
 stopVoice();const ctx=messageContext(),s=sheet(tr('Голосовое сообщение'),'<div class="voice-panel"><span class="record-dot"></span><b id="voice-time">00:00</b><p class="caption" id="voice-status">'+h(tr('Разреши доступ к микрофону.'))+'</p><button class="primary" id="voice-send" disabled>'+h(tr('Отправить'))+'</button><button type="button" class="secondary" data-act="close">'+h(tr('Отмена'))+'</button></div>');
 let stream;try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(!s.isConnected||!contextCurrent(ctx)){stream.getTracks().forEach(t=>t.stop());return}
  const types=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'],mime=types.find(t=>MediaRecorder.isTypeSupported(t));
  const recorder=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream),v={ctx,stream,recorder,chunks:[],cancelled:false,timer:null};voiceCapture=v;
  recorder.ondataavailable=e=>{if(e.data.size)v.chunks.push(e.data)};
  recorder.onerror=()=>{stopVoice();toast(tr('Не удалось записать голос'))};
  recorder.onstop=async()=>{
   clearInterval(v.timer);stream.getTracks().forEach(t=>t.stop());if(voiceCapture===v)voiceCapture=null;
   if(v.cancelled||!contextCurrent(ctx))return;
   const type=(recorder.mimeType||v.chunks[0]?.type||'audio/webm').split(';')[0],extension=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
   const blob=new Blob(v.chunks,{type});closeSheet();if(blob.size>0)await uploadMedia(new File([blob],'voice.'+extension,{type}),ctx,'voice')
  };
  const started=Date.now(),send=s.querySelector('#voice-send');recorder.start(250);send.disabled=false;s.querySelector('#voice-status').textContent=tr('Идёт запись…');
  send.onclick=()=>{send.disabled=true;if(recorder.state!=='inactive')recorder.stop()};
  v.timer=setInterval(()=>{const seconds=Math.floor((Date.now()-started)/1000);if(s.isConnected)s.querySelector('#voice-time').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');if(seconds>=300&&recorder.state!=='inactive')recorder.stop()},250);
 }catch{stream?.getTracks().forEach(t=>t.stop());if(s.isConnected)s.querySelector('#voice-status').textContent=tr('Нет доступа к микрофону')}
}
async function removeContact(id){
 if(!state.user||!findPeer(id)||!confirm(tr('Удалить из контактов?')))return;const u=state.user.id;
 try{if(!state.demo){const {error}=await state.client.from('zippy_contacts').delete().eq('owner_id',u).eq('contact_id',id);if(error)throw error}if(state.user?.id!==u)return;state.contacts=state.contacts.filter(p=>p.id!==id);state.local.contacts=state.contacts;saveLocal();closeSheet();renderList();toast(tr('Контакт удалён'))}catch{toast(tr('Не удалось удалить контакт'))}
}
async function roomMembers(){
 const r=state.room,u=state.user?.id;if(!r||!u||state.demo)return;
 const s=sheet(tr('Участники'),'<div id="member-list" class="caption">'+h(tr('Загрузка…'))+'</div>');
 try{const x=await state.client.from('zippy_room_members').select('user_id').eq('room_id',r.id);if(x.error)throw x.error;
  const ids=[...new Set([r.owner_id,...x.data.map(y=>y.user_id)])],ps=await getProfiles(ids);if(!s.isConnected||state.room?.id!==r.id||state.user?.id!==u)return;
  s.querySelector('#member-list').innerHTML=ps.map(p=>'<div class="row">'+avatar(p,'small')+'<span class="label">'+h(name(p))+'<small class="caption"> '+h(p.id===r.owner_id?tr('Администратор'):'@'+p.username)+'</small></span>'+(u===r.owner_id&&p.id!==u?'<button type="button" class="small-button danger" data-act="room-remove:'+h(p.id)+'">'+h(tr('Удалить'))+'</button>':'')+'</div>').join('');
 }catch{if(s.isConnected)s.querySelector('#member-list').textContent=tr('Не удалось загрузить список')}
}
async function removeRoomMember(id){
 const r=state.room,u=state.user?.id;if(!r||r.owner_id!==u||id===u||!confirm(tr('Удалить участника?')))return;
 try{const {error}=await state.client.from('zippy_room_members').delete().eq('room_id',r.id).eq('user_id',id);if(error)throw error;if(state.room?.id===r.id)roomMembers()}catch{toast(tr('Не удалось удалить участника'))}
}
function renameRoom(){
 const r=state.room,u=state.user?.id;if(!r||r.owner_id!==u)return;
 const s=sheet(tr('Изменить название'),'<form><input name="title" value="'+h(r.title)+'" maxlength="80" required><button class="primary">'+h(tr('Сохранить'))+'</button><p class="error"></p></form>');
 s.querySelector('form').onsubmit=async e=>{e.preventDefault();const title=String(new FormData(e.target).get('title')||'').trim();if(!title||state.room?.id!==r.id||state.user?.id!==u)return;try{const {error}=await state.client.from('zippy_rooms').update({title}).eq('id',r.id);if(error)throw error;r.title=title;closeSheet();renderChat();loadMessages();refreshRooms()}catch{s.querySelector('.error').textContent=tr('Не удалось сохранить')}}
}
// Existing local Saved notes migrate idempotently on first successful sync.
function savedItems(){return [...cloudSaved,...(state.local.saved||[]).map((body,i)=>({id:'local:'+i,body,local:true}))]}
async function refreshSaved(){
 if(!state.user||state.demo||savedLoad)return;savedLoad=true;const u=state.user.id,epoch=authEpoch,c=state.client;
 try{
  if(state.local.saved?.length){
   if(!Array.isArray(state.local.savedMigration)||state.local.savedMigration.length!==state.local.saved.length){
    state.local.savedMigration=state.local.saved.map(body=>({id:crypto.randomUUID(),body}));
    // Reserve stable IDs before sending so retrying after a crash never duplicates.
    localStorage.setItem(storageKey(),JSON.stringify(state.local));
   }
   const entries=state.local.savedMigration;
   for(let i=0;i<entries.length;i+=50){
    if(state.user?.id!==u||authEpoch!==epoch)return;
    const r=await c.from('zippy_saved_entries').upsert(entries.slice(i,i+50),{onConflict:'id',ignoreDuplicates:true});if(r.error)throw r.error
   }
   if(state.user?.id!==u||authEpoch!==epoch)return;
   state.local.saved=[];delete state.local.savedMigration;saveLocal()
  }
  const {data,error}=await c.from('zippy_saved_entries').select('id,body,created_at').order('created_at',{ascending:true}).order('id',{ascending:true}).limit(1000);
  if(error||!Array.isArray(data))throw error||Error('saved');
  if(state.user?.id!==u||authEpoch!==epoch)return;
  if(JSON.stringify(data)!==JSON.stringify(cloudSaved)){cloudSaved=data;if(state.route==='saved')drawSavedChat();else if(state.route==='chats')renderList()}
 }catch{}finally{savedLoad=false}
}
async function cloudAppendSaved(body){
 if(!state.user||!body||body.length>6000)return false;if(state.demo)return appendSavedText(body);
 const u=state.user.id,epoch=authEpoch,id=crypto.randomUUID();
 try{const {error}=await state.client.from('zippy_saved_entries').insert({id,body});if(error)throw error;if(state.user?.id!==u||authEpoch!==epoch)return false;cloudSaved.push({id,body,created_at:new Date().toISOString()});if(state.route==='saved')drawSavedChat(true);refreshSaved();return true}catch{toast(tr('Не удалось сохранить в избранное'));return false}
}
async function removeSaved(index){
 if(!Number.isInteger(index)||index<0||!confirm(tr('Удалить сообщение?')))return;
 const item=savedItems()[index];if(!item)return;
 if(item.local){if(savedLoad){toast(tr('Дождись синхронизации'));return}const i=Number(item.id.slice(6));const next=state.local.saved.filter((_,k)=>i!==k);delete state.local.savedMigration;if(!persistSaved(next))return}
 else{const u=state.user.id;try{const {error}=await state.client.from('zippy_saved_entries').delete().eq('id',item.id);if(error)throw error;if(state.user?.id!==u)return;cloudSaved=cloudSaved.filter(x=>x.id!==item.id)}catch{toast(tr('Не удалось удалить сообщение'));return}}
 closeSheet();drawSavedChat();refreshSaved()
}
function editSaved(index){
 const item=savedItems()[index];if(!item||item.local)return;
 const s=sheet(tr('Редактировать сообщение'),'<form><textarea name="body" maxlength="6000" rows="4" required>'+h(item.body)+'</textarea><button class="primary">'+h(tr('Сохранить'))+'</button><p class="error"></p></form>');
 s.querySelector('form').onsubmit=async e=>{e.preventDefault();const body=String(new FormData(e.target).get('body')||'').trim();if(!body)return;try{const {error}=await state.client.from('zippy_saved_entries').update({body}).eq('id',item.id);if(error)throw error;item.body=body;closeSheet();drawSavedChat();refreshSaved()}catch{s.querySelector('.error').textContent=tr('Ошибка сохранения')}}
}

// Full server search across the participant's own conversations; no global access to other chats.
let searchTimer=0,searchSeq=0,searchHits=new Map(),searchPeople=new Map(),globalSearchHtml='';
const globalCategories=new Set(['all','people','messages','media','files','voice','video','links']);
function escapedPattern(q){return '%'+String(q).replace(/[%_\\]/g,'\\$&')+'%'}
function hitHtml(m,where){
 return '<button class="chat-row search-hit" data-act="search-hit:'+h(m.id)+'"><span class="tile">'+ico(mediaKinds.has(m.kind)?m.kind==='image'?'image':m.kind==='voice'?'mic':'clip':'chat')+'</span><div class="copy"><b>'+h(where||tr('Сообщение'))+'</b><p>'+h(messageLabel(m))+'</p></div><time>'+h(time(m.created_at))+'</time></button>'
}
async function findServerMessages(q,kind,ctx=null){
 const c=state.client;
 let tables=ctx?[ctx.r?'room':'dm']:['dm','room'];
 const results=await Promise.all(tables.map(async type=>{
  let query=ctx?conversationQuery(c,ctx.p,ctx.r,ctx.u):c.from(type==='dm'?'zippy_messages':'zippy_room_posts').select('*');
  if(!ctx&&type==='dm')query=query.or('sender_id.eq.'+state.user.id+',recipient_id.eq.'+state.user.id);
  if(kind==='media')query=query.in('kind',['image','video']);
  else if(kind==='files')query=query.eq('kind','file');
  else if(kind==='voice')query=query.eq('kind','voice');
  else if(kind==='video')query=query.eq('kind','video');
  else if(kind==='links')query=query.in('kind',['text','forward']).ilike('body','%http%');
  else query=query.in('kind',['text','forward']);
  if(q)query=query.ilike(['media','files','voice','video'].includes(kind)?'media_name':'body',escapedPattern(q));
  const {data,error}=await query.order('created_at',{ascending:false}).limit(60);if(error)throw error;
  let out=data||[];
  if(type==='dm'&&out.length){const hidden=await messageRelations(c,'zippy_hidden_messages','message_id',out.map(m=>m.id));if(hidden.error)throw hidden.error;const set=new Set(hidden.data.map(x=>x.message_id));out=out.filter(x=>!set.has(x.id))}
  return out.map(m=>({...m,searchType:type}))
 }));
 return results.flat().sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)).slice(0,80)
}
function scheduleGlobalSearch(){
 clearTimeout(searchTimer);const serial=++searchSeq,q=state.search.trim(),kind=state.local.searchKind||'all',u=state.user?.id,epoch=authEpoch;
 globalSearchHtml='';searchHits.clear();searchPeople.clear();
 if(state.route!=='search'||state.demo||!u||!globalCategories.has(kind))return;
 if(q.length<2&&!['media','files','voice','video'].includes(kind))return;
 globalSearchHtml='<p class="caption">'+h(tr('Поиск…'))+'</p>';renderList();
 searchTimer=setTimeout(async()=>{
  try{
   let people=[],messages=[];
   if(['all','people'].includes(kind)&&q.length>=3){
    const p=usernamePattern(q),[a,b]=await Promise.all([state.client.from('zippy_profiles').select('id,display_name,username,avatar_url').ilike('username',p+'%').limit(20),state.client.from('zippy_profiles').select('id,display_name,username,avatar_url').ilike('display_name','%'+p+'%').limit(20)]);
    if(a.error||b.error)throw a.error||b.error;
    people=[...new Map([...(a.data||[]),...(b.data||[])].filter(p=>p.id!==u).map(p=>[p.id,p])).values()];
   }
   if(kind!=='people'&&(q.length>=2||['media','files','voice','video'].includes(kind)))messages=await findServerMessages(q,kind==='all'?'messages':kind);
   if(serial!==searchSeq||state.user?.id!==u||epoch!==authEpoch||state.route!=='search')return;
   searchPeople=new Map(people.map(p=>[p.id,p]));searchHits=new Map(messages.map(m=>[m.id,m]));
   globalSearchHtml=(people.length?group(tr('Пользователи Zippy'),people.map(p=>personRow(p,'@'+p.username)).join('')):'')+
    (messages.length?group(tr('Результаты поиска'),messages.map(m=>{const id=m.sender_id===u?m.recipient_id:m.sender_id,p=findPeer(id),r=state.rooms.find(r=>r.id===m.room_id);return hitHtml(m,r?.title||(p?name(p):tr('Переписка')))}).join('')):'');
   if(!globalSearchHtml)globalSearchHtml='<p class="caption">'+h(tr('Нет совпадений'))+'</p>';renderList();
  }catch{if(serial===searchSeq&&state.route==='search'){globalSearchHtml='<p class="caption">'+h(tr('Не удалось выполнить поиск.'))+'</p>';renderList()}}
 },300)
}
function chatSearchSheet(){
 const ctx=messageContext();if(!ctx.key)return;
 const s=sheet(tr('Поиск в переписке'),'<input id="msg-search" placeholder="'+h(tr('Текст сообщения'))+'" type="search"><div id="msg-result"></div>');
 const inp=s.querySelector('input'),res=s.querySelector('#msg-result');let timer,seq=0;
 inp.oninput=()=>{clearTimeout(timer);const q=inp.value.trim(),stamp=++seq;if(!q){res.textContent='';return}res.textContent=tr('Поиск…');timer=setTimeout(async()=>{
  try{const rows=state.demo?state.msgs.filter(m=>messageLabel(m).toLowerCase().includes(q.toLowerCase())):await findServerMessages(q,'messages',ctx);if(stamp!==seq||!s.isConnected||!contextCurrent(ctx))return;searchHits=new Map(rows.map(m=>[m.id,m]));res.innerHTML=rows.map(m=>hitHtml(m,'')).join('')||'<p class="caption">'+h(tr('Нет совпадений'))+'</p>'}
  catch{if(s.isConnected&&stamp===seq)res.textContent=tr('Не удалось выполнить поиск.')}
 },280)};
}
async function openSearchHit(id){
 const hit=searchHits.get(id);if(!hit||!state.user)return;
 const u=state.user.id,epoch=authEpoch,roomId=hit.room_id,peerId=hit.sender_id===u?hit.recipient_id:hit.sender_id;
 if(state.room?.id!==roomId&&roomId||state.peer?.id!==peerId&&!roomId){
  if(roomId){const room=state.rooms.find(r=>r.id===roomId);if(!room){toast(tr('Чат недоступен'));return}openRoom(room)}
  else{let p=findPeer(peerId);if(!p){try{[p]=await getProfiles([peerId])}catch{}}if(!p||state.user?.id!==u||epoch!==authEpoch)return;openChat(p)}
 }else closeSheet();
 if(state.user?.id!==u||authEpoch!==epoch)return;
 messageLimit=Math.max(300,messageLimit);await loadMessages({force:true});
 const element=[...document.querySelectorAll('[data-message]')].find(x=>x.dataset.message===id);
 if(element){element.scrollIntoView({block:'center',behavior:'smooth'});element.classList.add('search-highlight');setTimeout(()=>element.classList.remove('search-highlight'),1800)}
 else{const s=sheet(tr('Найденное сообщение'),'<div class="preview message-preview">'+h(messageLabel(hit))+'</div><p class="caption">'+h(new Date(hit.created_at).toLocaleString(activeLocale()))+'</p>'+(mediaKinds.has(hit.kind)?'<button class="primary" id="open-found-media">'+h(tr('Открыть вложение'))+'</button>':''));const b=s.querySelector('#open-found-media');if(b)b.onclick=()=>openMedia(hit)}
}

initialize();
if('serviceWorker' in navigator && location.protocol==='https:'){
 navigator.serviceWorker.register('./zippy-sw.js',{updateViaCache:'none'}).then(registration=>registration.update().catch(()=>{})).catch(()=>{});
}
// Detect newer app shells when returning to an already open tab. Never reload
// while someone is typing: show an explicit update action instead.
function installBuildCheck(){
 const script=document.querySelector('script[src*="app.js?v="]');if(!script)return;
 const current=new URL(script.src,location.href).searchParams.get('v');if(!current)return;
 let checking=false,last=0,notified=false;
 async function check(){
  if(document.hidden||checking||notified||Date.now()-last<30000||navigator.onLine===false)return;
  last=Date.now();checking=true;
  try{
   const url=new URL('./',location.href);url.searchParams.set('check',String(Date.now()));
   const result=await fetch(url,{cache:'no-store',credentials:'same-origin'});if(!result.ok)return;
   const doc=new DOMParser().parseFromString(await result.text(),'text/html');const newer=doc.querySelector('script[src*="app.js?v="]');
   const version=newer&&new URL(newer.getAttribute('src'),url).searchParams.get('v');if(!version||version===current)return;
   notified=true;
   const box=document.createElement('div');box.className='zippy-build-update';box.setAttribute('role','status');
   const label=document.createElement('span');label.textContent=activeLocale()==='ru'?'Доступна новая версия Zippy':'A new Zippy version is available';
   const button=document.createElement('button');button.type='button';button.textContent=activeLocale()==='ru'?'Обновить':'Update';
   button.onclick=()=>{const next=new URL(location.href);next.searchParams.set('v',version);location.replace(next.href)};
   const dismiss=document.createElement('button');dismiss.type='button';dismiss.textContent='×';dismiss.setAttribute('aria-label',tr('Закрыть'));dismiss.onclick=()=>box.remove();
   box.append(label,button,dismiss);document.body.append(box);
  }catch{}finally{checking=false}
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});window.addEventListener('focus',check);window.addEventListener('online',check);setInterval(check,120000);check();
}
if(location.protocol==='https:'&&typeof window.addEventListener==='function')installBuildCheck();
