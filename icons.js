/* Helyi, saját rajzolású SVG-ikonok (jogdíjmentes, külső erőforrás nélkül) + mobil fülsáv + iOS-sáv összecsukás. Mindkét oldal használja. */
(()=>{const I={
play:"<path d='M7 4.5v15l12-7.5z' fill='currentColor' stroke='none'/>",
pause:"<rect x='6' y='4.5' width='4' height='15' rx='1' fill='currentColor' stroke='none'/><rect x='14' y='4.5' width='4' height='15' rx='1' fill='currentColor' stroke='none'/>",
flag:"<path d='M5 21V4M5 4h11l-2 4 2 4H5'/>",
menu:"<path d='M4 7h16M4 12h16M4 17h16'/>",
more:"<circle cx='5' cy='12' r='1.7' fill='currentColor'/><circle cx='12' cy='12' r='1.7' fill='currentColor'/><circle cx='19' cy='12' r='1.7' fill='currentColor'/>",
zoomin:"<circle cx='10.5' cy='10.5' r='6.5'/><path d='M20 20l-4.8-4.8M10.5 8v5M8 10.5h5'/>",
zoomout:"<circle cx='10.5' cy='10.5' r='6.5'/><path d='M20 20l-4.8-4.8M8 10.5h5'/>",
image:"<rect x='3' y='4' width='18' height='16' rx='2'/><circle cx='9' cy='10' r='2'/><path d='M21 16l-5-5L5 20'/>",
swap:"<path d='M4 8h14l-3-3M20 16H6l3 3'/>",
pdf:"<path d='M6 3h8l4 4v14H6z'/><path d='M14 3v4h4M9 13h6M9 17h6'/>",
qr:"<rect x='3' y='3' width='7' height='7'/><rect x='14' y='3' width='7' height='7'/><rect x='3' y='14' width='7' height='7'/><path d='M14 14h3v3M21 14v7h-4M14 21v-3'/>",
drop:"<path d='M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z'/>",
camera:"<path d='M4 8h3l2-3h6l2 3h3v11H4z'/><circle cx='12' cy='13' r='3.5'/>",
wand:"<path d='M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z'/><path d='M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z'/>",
print:"<path d='M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z'/>",
ad:"<rect x='3' y='5' width='18' height='14' rx='3'/><path d='M10 9v6l5-3z'/>",
up:"<path d='M12 19V5M6 11l6-6 6 6'/>",
down:"<path d='M12 5v14M6 13l6 6 6-6'/>",
copy:"<rect x='9' y='9' width='11' height='11' rx='2'/><path d='M5 15V6a2 2 0 012-2h9'/>",
fliph:"<path d='M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4'/>",
flipv:"<path d='M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4'/>",
rot:"<path d='M20 12a8 8 0 11-3-6.2M20 4v5h-5'/>",
select:"<path d='M5 3l14 7-6 2-2 6z'/>",
brush:"<path d='M14 4l6 6-9 9H5v-6z'/>",
eraser:"<path d='M7 21h13M5 15l9-9 5 5-6 6H8z'/>",
eye:"<path d='M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z'/><circle cx='12' cy='12' r='3'/>",
eyeoff:"<path d='M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z'/><path d='M4 4l16 16'/>",
trash:"<path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6'/>",
close:"<path d='M6 6l12 12M18 6L6 18'/>",
undo:"<path d='M9 14L4 9l5-5'/><path d='M4 9h10a6 6 0 010 12h-4'/>",
redo:"<path d='M15 14l5-5-5-5'/><path d='M20 9H10a6 6 0 000 12h4'/>",
film:"<rect x='3' y='4' width='18' height='16' rx='2'/><path d='M3 9h18M3 15h18M8 4v16M16 4v16'/>",
text:"<path d='M5 6V4h14v2M12 4v16M9 20h6'/>",
export:"<path d='M12 3v12M7 8l5-5 5 5M4 17v3h16v-3'/>",
save:"<path d='M12 3v12M7 10l5 5 5-5M4 20h16'/>",
open:"<path d='M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z'/>"};
 const sym=Object.keys(I).filter(k=>!document.getElementById("i-"+k)).map(k=>"<symbol id='i-"+k+"' viewBox='0 0 24 24'>"+I[k]+"</symbol>").join("");
 const w=document.createElement("div");w.innerHTML="<svg width='0' height='0' style='position:absolute' aria-hidden='true'><defs>"+sym+"</defs></svg>";document.body.prepend(w.firstChild);
 const st=document.createElement("style");st.textContent=".i{width:1.15em;height:1.15em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:-.2em}button .i{margin-right:.35em}button .i:only-child,.ib .i{margin:0}.seg button{display:inline-flex;align-items:center;justify-content:center;gap:6px}\
@media(max-width:899px){.seg{display:flex!important;overflow-x:auto;gap:2px;scrollbar-width:none;-webkit-overflow-scrolling:touch;max-width:100%}.seg::-webkit-scrollbar{display:none}.seg .pill{display:none}.seg button{flex:0 0 auto;white-space:nowrap;padding:9px 13px;font-size:13px}.seg button.on{background:var(--g,var(--a));border-radius:9px}}";document.head.appendChild(st);
 const ic=n=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg"),u=document.createElementNS("http://www.w3.org/2000/svg","use");s.setAttribute("class","i");u.setAttribute("href","#i-"+n);s.append(u);return s};
 const MAP={tabE:"image",tabC:"swap",tabP:"pdf",tabQ:"qr",tabV:"film",adBtn:"ad",addImg:"image",addTxt:"text",addWm:"drop",camE:"camera",camC:"camera",rot:"rot",ai:"wand",exp:"export",prE:"print",cdl:"save",dcO:"open",qm0:"qr",qm1:"qr",qdl:"save",qpr:"print",qbi:"image",qbc:"camera",qcp:"copy",snap:"camera"};
 const GL={"✕":"close","↑":"up","↓":"down","⧉":"copy","↔":"fliph","↕":"flipv","⟳":"rot","👁":"eye","🗑":"trash","↶":"undo","↷":"redo","—":"eyeoff"},PF={"✋ ":"select","✏ ":"brush","⌫ ":"eraser"};
 const ICB=b=>{if(b.querySelector(":scope>svg.i"))return;const k=b.dataset.i||b.id;if(k&&MAP[k]){b.prepend(ic(MAP[k]));return}const x=b.textContent;
  if(GL[x.trim()]&&b.children.length===0){b.textContent="";b.append(ic(GL[x.trim()]));return}
  const p=PF[x.slice(0,2)];if(p&&b.children.length===0){b.textContent="";b.append(ic(p),document.createTextNode(" "+x.slice(2)))}};
 function scan(root){root=root||document;if(root.matches&&root.matches(".logo")&&!root.querySelector(":scope>svg.i"))root.prepend(ic("film"));
  if(root.querySelectorAll)root.querySelectorAll(".logo").forEach(b=>{if(!b.querySelector(":scope>svg.i"))b.prepend(ic("film"))});
  if(root.tagName==="BUTTON")ICB(root);if(root.querySelectorAll)root.querySelectorAll("button").forEach(ICB)}
 /* a csere a mutáció mikrofeladatában fut (még a kirajzolás előtt), így a régi jel egy pillanatra sem látszik */
 const obs=new MutationObserver(rs=>{const seen=new Set();for(const r of rs){const ns=r.type==="characterData"?[r.target]:[...r.addedNodes];for(let n of ns){if(n&&n.nodeType===3)n=n.parentNode;if(n&&n.nodeType===1&&!seen.has(n)){seen.add(n);scan(n)}}}obs.takeRecords()});
 obs.observe(document.body,{childList:true,subtree:true,characterData:true});scan();
 const mob=()=>matchMedia("(max-width:899px)").matches,center=()=>{const b=document.querySelector(".seg button.on");if(b&&b.scrollIntoView)b.scrollIntoView({inline:"center",block:"nearest"})};
 /* iOS Safari: a címsor/eszköztár összecsukásához kis lefelé görgetés a betöltés után */
 const nudge=()=>{if(!mob())return;setTimeout(()=>{const mx=document.documentElement.scrollHeight-innerHeight;if(scrollY<30&&mx>60)scrollTo({top:Math.min(110,mx),behavior:"smooth"})},500)};
 /* Android (Chrome): az első érintésre teljes képernyő, így eltűnik a címsor; ha a felhasználó kilép belőle, nem kérjük újra */
 if(/Android/i.test(navigator.userAgent)&&mob()){const fr=()=>{try{if(document.fullscreenElement||sessionStorage.getItem("cs.nofs"))return;const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;if(f){const p=f.call(d,{navigationUI:"hide"});if(p&&p.catch)p.catch(()=>{})}}catch(e){}};
  document.addEventListener("pointerup",fr,{once:true,passive:true});document.addEventListener("fullscreenchange",()=>{try{if(!document.fullscreenElement)sessionStorage.setItem("cs.nofs","1")}catch(e){}})}
 addEventListener("load",()=>{center();nudge()});document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".seg button"))setTimeout(center,350)});setTimeout(center,200)})();
