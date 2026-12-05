var R=document.documentElement,$=function(i){return document.getElementById(i)};
function setT(t,savePreference){
R.setAttribute("data-theme",t);
$("tl").setAttribute("aria-pressed",t==="light");
$("td").setAttribute("aria-pressed",t==="dark");
document.querySelectorAll(".logo-img").forEach(function(img){img.src=t==="dark"?"assets/logo-positivo.svg":"assets/logo-negativo.svg"});
if(savePreference)try{localStorage.setItem("bd-theme",t)}catch(e){}
}
function automaticTheme(){
var hour=new Date().getHours();
return hour>=8&&hour<19?"light":"dark";
}
var t0=null;try{t0=localStorage.getItem("bd-theme")}catch(e){}
var hasManualTheme=!!t0;
setT(t0||automaticTheme(),false);
if(!hasManualTheme)setInterval(function(){setT(automaticTheme(),false)},60000);
$("tl").onclick=function(){hasManualTheme=true;setT("light",true)};
$("td").onclick=function(){hasManualTheme=true;setT("dark",true)};


var portfolioProjects=[["Órbita","Editorial digital · 2026","#b9bf9c","órbita®","Fuera de órbita.","Una nueva perspectiva sobre el arte de habitar el mundo.","Órbita — Cultura en otra dirección.","Dirección visual, sistema editorial y diseño web para una revista cultural imaginaria.","","","","diseno-web"],
["Umbral","Identidad visual · 2026","#c9b8a6","umbral","Cruza el umbral.","Una marca para estudios que abren puertas entre disciplinas.","Umbral — Identidad para espacios en transición.","Sistema de marca, logotipo y aplicaciones para un estudio creativo imaginario.","","","","diseno-grafico"],
["Pulso","Experiencia web · 2026","#a9b9c4","pulso","Siente el pulso.","Una landing que respira al ritmo de quien la recorre.","Pulso — Una web con ritmo propio.","Diseño de interacción y landing responsive para una app de bienestar imaginaria.","","","","ux-ui"]];
var cur=0,stackRaf=0,stackBound=false,activeProjectCategory="all";
function escP(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function projectCopy(value){
var text=String(value||"").trim();
if(/^(?:sin descripci[oó]n|descripci[oó]n no disponible|proyecto (?:sin t[ií]tulo|publicado(?: desde el panel de administraci[oó]n)?|seleccionado para el portfolio|subido desde el panel de administraci[oó]n))\.?$/i.test(text))return"";
return text}
function drawP(){
var box=$("pstack");if(!box)return;
var visibleProjects=portfolioProjects.map(function(p,index){return{project:p,index:index}}).filter(function(item){return activeProjectCategory==="all"||item.project[11]===activeProjectCategory});
var emptyMessage=visibleProjects.length?"":'<p class="project-empty">Todavía no hay proyectos en esta categoría.</p>';
box.innerHTML=emptyMessage+visibleProjects.map(function(item,i){
var p=item.project,isLast=item.index===portfolioProjects.length-1,isPlaceholderCard=isLast&&!p[12],categoryLabel=isPlaceholderCard?"Próximamente":p[1],artCaption=isPlaceholderCard?"Diseño gráfico · UX / UI · Diseño web":p[5],description=isPlaceholderCard?"Tu proyecto puede ser el siguiente":projectCopy(p[7]);
var n=(i+1<10?"0":"")+(i+1),hasM=!!(p[8]||p[9]),link=p[10],media;
if(p[9])media='<video src="'+escP(p[9])+'" autoplay muted loop playsinline></video>';
else if(p[8])media='<img src="'+escP(p[8])+'" alt="'+escP(p[0])+'" loading="lazy">';
else{var w=escP(p[3]),row=w?'<div class="pc-mq-t">'+w+' &nbsp;·&nbsp; '+w+' &nbsp;·&nbsp; '+w+' &nbsp;·&nbsp; '+w+' &nbsp;·&nbsp;</div>':"";media='<div class="pc-art">'+(w?'<div class="pc-mq" aria-hidden="true">'+row+row+'</div>':"")+(p[4]?'<div class="pc-art-t">'+escP(p[4])+'</div>':"")+(artCaption?'<div class="pc-art-c">'+escP(artCaption)+'</div>':"")+'</div>'}
var tag=link?'a href="'+escP(link)+'" target="_blank" rel="noopener noreferrer"':'a href="#contacto"';
var bottomText=(p[6]?'<h3>'+escP(p[6])+'</h3>':"")+(description?'<p>'+escP(description)+'</p>':"");
return '<article class="pc'+(hasM?' has-media':'')+'" style="--c:'+escP(p[2])+';--i:'+i+'"><'+tag+' class="pc-in"><div class="pc-media">'+media+'</div><div class="pc-top"><span class="pc-n">'+n+'</span><span class="pc-k">'+escP(categoryLabel)+'</span></div><div class="pc-bot">'+(bottomText?'<div>'+bottomText+'</div>':"")+'<span class="pc-go">'+(link?"Ver proyecto":"Consultar")+' <i>↗</i></span></div></a></article>'}).join("");
initStack()}
function initStack(){
var cards=[].slice.call(document.querySelectorAll("#pstack .pc"));
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});cards.forEach(function(c){io.observe(c)})}else cards.forEach(function(c){c.classList.add("in")});
updateStack();
if(!stackBound){stackBound=true;addEventListener("scroll",reqStack,{passive:true});addEventListener("resize",reqStack);
if(matchMedia("(hover:hover) and (pointer:fine)").matches){var bub=document.createElement("div"),pbox=$("pstack");bub.className="pcursor";bub.setAttribute("aria-hidden","true");bub.textContent="Ver ↗";document.body.appendChild(bub);
pbox.addEventListener("mousemove",function(e){var on=!!e.target.closest(".pc-in");bub.style.transform="translate("+e.clientX+"px,"+e.clientY+"px) scale("+(on?1:.3)+")";bub.style.opacity=on?1:0});
pbox.addEventListener("mouseleave",function(){bub.style.opacity=0})}}}
function reqStack(){if(!stackRaf)stackRaf=requestAnimationFrame(function(){stackRaf=0;updateStack()})}
function updateStack(){
var cards=document.querySelectorAll("#pstack .pc"),reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
cards.forEach(function(c,i){var inner=c.firstElementChild,next=cards[i+1];
if(!next||reduce){inner.style.transform="";inner.style.filter="";return}
var top=parseFloat(getComputedStyle(c).top)||88,p=Math.max(0,Math.min(1,1-(next.getBoundingClientRect().top-top)/c.offsetHeight));
inner.style.transform="scale("+(1-p*.07)+")";inner.style.filter="brightness("+(1-p*.4)+")"})}
var projectCategories=$("project-categories");
if(projectCategories)projectCategories.addEventListener("click",function(e){
var button=e.target.closest(".project-category");if(!button||!projectCategories.contains(button))return;
activeProjectCategory=button.dataset.category;
projectCategories.querySelectorAll(".project-category").forEach(function(item){item.setAttribute("aria-pressed",String(item===button))});
cur=0;drawP()});
drawP();

function useAdminProjects(projects){
if(window.fillMural)window.fillMural(projects);
var categories={"diseno-grafico":"Diseño Gráfico","diseno-web":"Diseño Web","ux-ui":"UX / UI"};
var seenTitles=new Set();
var published=projects.filter(function(project){return project&&!project.id?.startsWith("base-")&&!project.base}).sort(function(a,b){return (a.position??Number.MAX_SAFE_INTEGER)-(b.position??Number.MAX_SAFE_INTEGER)}).filter(function(project){
var title=String(project.title||"").trim().toLowerCase();
if(!title)return true;
if(seenTitles.has(title))return false;
seenTitles.add(title);
return true;
}).map(function(project){var year=(project.createdAt&&new Date(project.createdAt.toDate?project.createdAt.toDate():project.createdAt).getFullYear())||new Date().getFullYear(),categoryKey=project.category==="motion-graphics"?"diseno-grafico":project.category;if(!categories[categoryKey])categoryKey="diseno-grafico";var category=categories[categoryKey],title=projectCopy(project.title),description=projectCopy(project.description);return [title,category+" · "+year,"#b9bf9c",title,title,description,title,description,project.image||"",project.video||"",project.link||"",categoryKey,true]});
if(published.length){portfolioProjects=published;cur=0;drawP()}
}
try{var localAdminProjects=JSON.parse(localStorage.getItem("portfolioCustomProjects")||"[]");useAdminProjects(localAdminProjects)}catch(error){console.warn("No se pudieron leer los proyectos locales del panel.",error)}
var portfolioFirebaseConfig={apiKey:"AIzaSyAuGvpVGinoycXN0N52yisDX1WvWYxUygE",authDomain:"portfolio-7d3b4.firebaseapp.com",projectId:"portfolio-7d3b4",storageBucket:"portfolio-7d3b4.firebasestorage.app",messagingSenderId:"478745682924",appId:"1:478745682924:web:02c247756be99f5439d6c9"};
var portfolioFirestorePromise=Promise.all([import("https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js"),import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js")]).then(function(modules){var app=modules[0].initializeApp(portfolioFirebaseConfig,"portfolio-home"),db=modules[1].getFirestore(app);modules[1].onSnapshot(modules[1].collection(db,"portfolioProjects"),function(snapshot){useAdminProjects(snapshot.docs.map(function(item){return Object.assign({id:item.id},item.data())}))},function(error){console.error("No se pudieron cargar los proyectos publicados desde Firebase.",error)});return {db:db,firestore:modules[1]}}).catch(function(error){console.error("No se pudo conectar con Firebase para cargar los proyectos.",error);throw error});

var skillsCategories=[["Motion Graphics",["After Effects","Premiere Pro","Cinema 4D","Blender","CapCut","Affinity"]],["Diseño Gráfico",["Photoshop","Illustrator","InDesign","Figma","Canva","Affinity","Branding","Identidad visual","Diseño editorial"]],["Desarrollo Web",["HTML","CSS","JavaScript","React","Node.js","Firebase","GitHub","Vercel","WordPress","Webflow","Framer","Visual Studio Code","Unity"]],["UX / UI",["UX Research","Wireframes","Prototipado","Design Systems","UI Design","Usabilidad","Arquitectura de información","A/B testing","Maze","Google Analytics"]],["IA / Productividad",["ChatGPT","Gemini","Claude","Notion"]]];
function drawA(o){$("acc").innerHTML=skillsCategories.map(function(s,i){var x=i===o;return '<div class="acc" data-o="'+(x?1:0)+'"><button data-i="'+i+'" aria-expanded="'+x+'">'+s[0]+'<span>'+(x?"Cerrar":"Abrir")+'</span></button><div class="b">'+s[1].map(function(k){return "<i>"+k+"</i>"}).join("")+'</div></div>'}).join("")}
var so=0;drawA(so);$("acc").onclick=function(e){var b=e.target.closest("button");if(b){var i=+b.dataset.i;so=so===i?-1:i;drawA(so)}};

/* ===== Mural de videos ===== */
/* Cada "slot" tiene una forma fija en el mural. "src" acepta rutas locales o URLs (.mp4 / .webm).
   Si lo dejás vacío, se usan los videos cargados en el panel de administración. "link" es opcional (se abre al hacer clic). */
var muralVideos=[
{src:"assets/video-parpadeo.mp4",poster:"",link:""},  /* 1 · horizontal */
{src:"assets/V09044g40000cm9n7l7og65qtj3giv60.mp4",poster:"",link:"https://www.tiktok.com/@matiasbarrale2/video/7690642603947363591"},  /* 2 · vertical */
{src:"assets/v09044g40000cqcuc17og65mpks49j90.mp4",poster:"",link:"https://www.tiktok.com/@matiasbarrale2/video/7686538030429244680"},  /* 3 · cuadrado chico */
{src:"assets/V14044g50000d4jiu37og65jokfl1rf0.mp4",poster:"",link:"https://www.instagram.com/reel/DBK_4sSgo6s"},                        /* 4 · vertical */
{src:"assets/videojuego animado terminado.mp4",poster:"",link:""},  /* 5 · horizontal */
{src:"assets/V14044g50000d4mv1r7og65qr83kvqhg.mp4",poster:"",link:"https://www.instagram.com/reel/DAkP3R0Ax3H"},  /* 6 · cuadrado */
{src:"assets/__video-test.mp4",poster:"",link:""},  /* 7 · cuadrado */
{src:"assets/V14044g50000d4s30snog65ufgaa33qg.mp4",poster:"",link:"https://www.youtube.com/watch?v=o68mFK6Rzec"},  /* 8 · vertical */
{src:"assets/Video Project 11.mp4",poster:"",link:""},  /* 9 · horizontal */
{src:"assets/v09044g40000cqcuc17og65mpks49j90.mp4",poster:"",link:""},  /* 10 · cuadrado chico */
{src:"assets/video-parpadeo.mp4",poster:"",link:""},  /* 11 · horizontal */
{src:"assets/VIDEO sin MUSICA 3.mp4",poster:"",link:""}   /* 12 · vertical */
];
(function(){
var MG=["#c9ccd0","#f2c94c","#e5dccb","#3a4650","#d6d9dc","#fb5427","#b9bf9c","#8f6e4c","#d6c3b0","#a9b4bd","#e8b87a","#7c8c7a"],auto=[],vio=null,cycleIndexes=[];
function play(v){var r=v.play();if(r&&r.catch)r.catch(function(error){console.warn("No se pudo reproducir automáticamente un video del mural.",error)})}
function render(){
var el=$("plats");if(vio)vio.disconnect();
var fixedSources=[];
muralVideos.forEach(function(v){if(v&&v.src&&!fixedSources.includes(v.src))fixedSources.push(v.src)});
var available=[];
auto.forEach(function(v){if(v&&v.src&&!fixedSources.includes(v.src)&&!available.some(function(item){return item.src===v.src}))available.push(v)});
var pool=fixedSources.map(function(src){return{src:src,poster:"",link:""}}).concat(available);
available.concat(fixedSources.map(function(src){return{src:src,poster:"",link:""}})).forEach(function(item){
if(item&&item.src&&!pool.some(function(p){return p.src===item.src}))pool.push(item);
});
var extras=[],usedSources=Object.create(null),assignedSources=[];
assignedSources.length=muralVideos.length;
for(var s=0;s<muralVideos.length;s++){if(muralVideos[s].src){assignedSources[s]=muralVideos[s].src;usedSources[muralVideos[s].src]=true}}
var desktopPositions=[[1,1],[1,6],[4,4],[4,1],[6,4],[1,9],[5,9],[1,13],[1,16],[4,16],[6,13],[4,18]];
el.innerHTML='<div class="mural">'+muralVideos.map(function(v,i){
var au=null;
if(!v.src&&available.length){
var pos=desktopPositions[i]||[i,0];
var candidates=available.filter(function(item){return !usedSources[item.src]});
var separated=candidates.filter(function(item){
return !assignedSources.some(function(source,j){
if(!source||j===i)return false;
var other=desktopPositions[j]||[j,0];
var adjacent=Math.abs(pos[0]-other[0])<=2&&Math.abs(pos[1]-other[1])<=3;
return adjacent&&source===item.src;
});
});
if(separated.length)candidates=separated;
if(candidates.length){
au=candidates[i%candidates.length];
usedSources[au.src]=true;
assignedSources[i]=au.src;
extras[i]=au;
}
}
au=extras[i]||null,src=v.src||(au&&au.src)||"",poster=v.poster||(au&&au.poster)||"",link=v.link||(au&&au.link)||"";
var tag=link?"a":"div",attrs=link?' href="'+link+'" target="_blank" rel="noopener noreferrer"':"";
if(src&&!pool.some(function(p){return p.src===src}))pool.push({src:src,poster:poster,link:link});
if(pool.length){if(cycleIndexes[i]==null){var initialIndex=pool.findIndex(function(p){return p.src===src});cycleIndexes[i]=initialIndex>=0?initialIndex:0}}
var media=src?'<video data-slot="'+i+'" src="'+src+'"'+(poster?' poster="'+poster+'"':"")+' autoplay muted loop playsinline preload="metadata" disablepictureinpicture></video>':"";
return"<"+tag+' class="mv s'+(i+1)+(src?"":" empty")+'" style="--g:'+MG[i%MG.length]+'"'+attrs+">"+media+"</"+tag+">"}).join("")+"</div>";
var vids=[].slice.call(el.querySelectorAll("video"));
vids.forEach(function(v){v.muted=true;v.defaultMuted=true});
vids.forEach(function(v){
v.removeAttribute("loop");
v.addEventListener("loadedmetadata",function(){
var limit=Number.isFinite(v.duration)&&v.duration>30?15:10;
v.dataset.clipEnd=String(Math.min(v.duration,limit));
v.dataset.switching="";
});
function advance(){
if(pool.length<2)return;
if(v.dataset.switching==="1")return;
v.dataset.switching="1";
v.dataset.clipEnd="";
var slot=+v.dataset.slot,current=cycleIndexes[slot]||0,next=(current+1)%pool.length,item=pool[next];
cycleIndexes[slot]=next;
v.poster=item.poster||"";
v.src=item.src;
v.load();
play(v);
}
v.addEventListener("timeupdate",function(){
var clipEnd=parseFloat(v.dataset.clipEnd);
if(v.dataset.switching!=="1"&&Number.isFinite(clipEnd)&&v.currentTime>=clipEnd)advance();
});
v.addEventListener("ended",advance);
});
if("IntersectionObserver" in window){vio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)play(e.target);else e.target.pause()})},{threshold:.2});vids.forEach(function(v){vio.observe(v)})}
else vids.forEach(play)}
/* Toma los videos de los proyectos cargados en el panel de administración (Firebase) */
window.fillMural=function(projects){
var list=(projects||[]).filter(function(p){return p&&p.video}).sort(function(a,b){return (a.position??1e9)-(b.position??1e9)}).map(function(p){return{src:p.video,poster:p.image||"",link:p.link||""}});
if(JSON.stringify(list)===JSON.stringify(auto))return;
auto=list;render()};
render();
})();

var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var kin=$("kin"),wrap=$("wrap"),big=$("big"),cv=$("cv"),g=cv.getContext("2d"),oc=document.createElement("canvas"),o=oc.getContext("2d"),bc=[].slice.call(big.querySelectorAll(".c")),dpr=Math.min(2,devicePixelRatio||1),KW=0,KH=0;
var P=[],LIFE=1700,lx=-99,ly=-99,cur=null,inside=false,brk=true,real=false,act=performance.now(),vis=true;
function nz(){var a=[];for(var i=0;i<44;i++)a.push(.88+Math.random()*.24);return a}
var S=[],nd=0,lt=performance.now(),SC=.5,mc=document.createElement("canvas"),m=mc.getContext("2d",{willReadFrequently:true}),rc=document.createElement("canvas"),rg=rc.getContext("2d"),hx=0,hy=0,hv=false,hr=0,lpx=-99,lpy=-99;
function mres(){mc.width=rc.width=Math.max(8,Math.ceil(KW*SC));mc.height=rc.height=Math.max(8,Math.ceil(KH*SC))}
bc.forEach(function(c,i){c.style.animationDelay=i*70+"ms"});
var CH=[[0,"#f2f2f8"],[.2,"#a9b0cc"],[.38,"#ffffff"],[.55,"#8b5cff"],[.7,"#d8d0ff"],[.85,"#7a7f9c"],[1,"#e6e6f2"]],
ST=[[0,"rgba(120,70,255,.55)"],[.15,"rgba(255,255,255,0)"],[.3,"rgba(200,190,255,.6)"],[.45,"rgba(60,60,90,.35)"],[.6,"rgba(255,255,255,.7)"],[.75,"rgba(130,80,255,.5)"],[.9,"rgba(220,220,235,.3)"],[1,"rgba(120,70,255,.5)"]];
function build(){KW=kin.clientWidth;KH=kin.clientHeight;mres();[cv,oc].forEach(function(c){c.width=KW*dpr;c.height=KH*dpr});g.setTransform(dpr,0,0,dpr,0,0);o.setTransform(dpr,0,0,dpr,0,0);
var fs=parseFloat(getComputedStyle(big).fontSize);o.font="700 "+fs+"px \"Schibsted Grotesk\",system-ui,sans-serif";o.textBaseline="alphabetic";o.textAlign="left";o.lineJoin="round";
bc.forEach(function(c){var x=wrap.offsetLeft+c.offsetLeft,t=wrap.offsetTop+c.offsetTop,ch=c.textContent,m=o.measureText(ch),asc=m.fontBoundingBoxAscent||fs*.95,des=m.fontBoundingBoxDescent||fs*.25,y=t+(fs-asc-des)/2+asc,w=Math.max(m.width,fs*.4);
o.globalCompositeOperation="source-over";var gd=o.createLinearGradient(0,y-fs*.75,0,y);CH.forEach(function(q){gd.addColorStop(q[0],q[1])});o.fillStyle=gd;o.fillText(ch,x,y);
o.globalCompositeOperation="source-atop";var sg=o.createLinearGradient(x,0,x+w,0);ST.forEach(function(q){sg.addColorStop(q[0],q[1])});o.fillStyle=sg;o.fillRect(x-4,y-fs,w+8,fs*1.3);
o.globalCompositeOperation="destination-over";o.lineWidth=fs*.07;o.strokeStyle="#1d1a33";o.strokeText(ch,x,y);
if(ch!=="Ñ"&&ch!=="ñ"){o.globalCompositeOperation="source-over";o.lineWidth=fs*.012;o.strokeStyle="rgba(255,255,255,.75)";o.strokeText(ch,x-fs*.01,y-fs*.01)}})}
build();if(document.fonts&&document.fonts.load)document.fonts.load("700 100px \"Schibsted Grotesk\"").then(build);
var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(build,150)});
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(kin);
function feed(x,y){cur={x:x,y:y};inside=true}
function onMove(e){var r=kin.getBoundingClientRect();real=true;act=performance.now();feed(e.clientX-r.left,e.clientY-r.top)}
kin.addEventListener("pointermove",onMove);kin.addEventListener("pointerdown",onMove);
kin.addEventListener("pointerleave",function(){real=false;act=performance.now();inside=false});
function spawn(x,y,Rq){S.push({x:x+(Math.random()-.5)*Rq*.9,y:y+Rq*.45,t:performance.now(),len:Rq*(1.2+Math.random()*1.3),r:Rq*(.14+Math.random()*.08)});if(S.length>14)S.shift()}
function ball(x,y,r){var X=x*SC,Y=y*SC,q=Math.max(.5,r*SC*2),gd=m.createRadialGradient(X,Y,0,X,Y,q);gd.addColorStop(0,"rgba(255,255,255,1)");gd.addColorStop(1,"rgba(255,255,255,0)");m.fillStyle=gd;m.fillRect(X-q,Y-q,q*2,q*2)}
function ss(a,b,x){var u=(x-a)/(b-a);u=u<0?0:u>1?1:u;return u*u*(3-2*u)}
(function L(t){if(!vis){requestAnimationFrame(L);return}var now=performance.now(),dt=Math.min(40,now-lt);lt=now;
if(!real&&!rm&&now-act>2500){inside=true;feed(KW*(.5+.3*Math.sin(t/1200)),KH*(.5+.12*Math.sin(t/800+1)))}
if(inside&&cur){if(!hv){hx=cur.x;hy=cur.y;hv=true}else{hx+=(cur.x-hx)*.28;hy+=(cur.y-hy)*.28}
if(Math.hypot(hx-lpx,hy-lpy)>9){P.push({x:hx,y:hy,t:now});if(P.length>120)P.shift();lpx=hx;lpy=hy;
var Rq=Math.max(50,parseFloat(getComputedStyle(big).fontSize)*.26);
if(Math.random()<.14)spawn(hx,hy,Rq)}}
if(!inside)hv=false;
hr+=((inside?1:0)-hr)*.14;
if(inside&&hr>.9&&now>nd){nd=now+260+Math.random()*240;spawn(hx,hy,Math.max(50,parseFloat(getComputedStyle(big).fontSize)*.26))}
P=P.filter(function(p){return now-p.t<LIFE});
g.clearRect(0,0,KW,KH);
if(P.length||hr>.03||S.length){var Rb=Math.max(50,parseFloat(getComputedStyle(big).fontSize)*.26);
m.globalCompositeOperation="source-over";m.clearRect(0,0,mc.width,mc.height);m.globalCompositeOperation="lighter";
P.forEach(function(p,i){var f=Math.pow(Math.max(0,1-(now-p.t)/LIFE),.8);ball(p.x,p.y+Math.pow((now-p.t)/LIFE,2)*16,Rb*.85*f)});
if(hv&&hr>.03)ball(hx,hy,Rb*hr);
S=S.filter(function(q){return now-q.t<1700});S.forEach(function(q){var age=now-q.t,f=Math.pow(1-age/1700,.7),len=q.len*(1-Math.exp(-age/450)),n=Math.max(1,Math.ceil(len/(q.r*.7)));for(var k=0;k<=n;k++)ball(q.x,q.y+len*k/n,q.r*(.55-.22*k/n)*(.35+.65*f));ball(q.x,q.y+len,q.r*1.1*(.35+.65*f))});
m.globalCompositeOperation="source-over";
var im=m.getImageData(0,0,mc.width,mc.height),d=im.data,ri=rg.createImageData(mc.width,mc.height),rd=ri.data;
for(var i=3;i<d.length;i+=4){var a=d[i]/255;d[i]=ss(.46,.54,a)*255;rd[i-3]=rd[i-2]=rd[i-1]=255;rd[i]=ss(.5,.56,a)*(1-ss(.6,.7,a))*200}
m.putImageData(im,0,0);rg.putImageData(ri,0,0);
var dk=document.documentElement.getAttribute("data-theme")==="dark",bg=g.createLinearGradient(0,0,KW,KH);
if(dk){bg.addColorStop(0,"#ece8ff");bg.addColorStop(.5,"#c7b9ff");bg.addColorStop(1,"#ffd6f0")}else{bg.addColorStop(0,"#140a33");bg.addColorStop(.5,"#3d22b8");bg.addColorStop(1,"#a24bd6")}
g.fillStyle=bg;g.fillRect(0,0,KW,KH);g.drawImage(oc,0,0,KW,KH);
g.globalCompositeOperation="destination-in";g.drawImage(mc,0,0,KW,KH);
g.globalCompositeOperation="source-over";g.drawImage(rc,0,0,KW,KH)}
requestAnimationFrame(L)})(0);
var links=[].slice.call(document.querySelectorAll(".links a")),navTargets=links.map(function(link){return {link:link,target:document.querySelector(link.getAttribute("href"))}}).filter(function(item){return item.target}),pendingNavTarget=null;
function setActiveNav(active){links.forEach(function(link){var isActive=active&&link===active.link;link.classList.toggle("on",isActive);if(isActive)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")})}
function updateActiveNav(){var threshold=document.querySelector("header").getBoundingClientRect().bottom+8,active=navTargets[0];if(pendingNavTarget){var targetBox=pendingNavTarget.target.getBoundingClientRect(),atBottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;if(targetBox.top<=threshold+2||atBottom){active=pendingNavTarget;pendingNavTarget=null}else active=pendingNavTarget}else navTargets.forEach(function(item){if(item.target.getBoundingClientRect().top<=threshold)active=item});setActiveNav(active)}
navTargets.forEach(function(item){item.link.addEventListener("click",function(event){event.preventDefault();pendingNavTarget=item;setActiveNav(item);history.pushState(null,"",item.link.getAttribute("href"));item.target.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});updateActiveNav()})});
var navUpdatePending=false;window.addEventListener("scroll",function(){if(!navUpdatePending){navUpdatePending=true;requestAnimationFrame(function(){updateActiveNav();navUpdatePending=false})}},{passive:true});window.addEventListener("wheel",function(){pendingNavTarget=null},{passive:true});window.addEventListener("touchstart",function(){pendingNavTarget=null},{passive:true});window.addEventListener("resize",updateActiveNav);window.addEventListener("popstate",function(){var target=document.querySelector(location.hash);pendingNavTarget=navTargets.find(function(item){return item.target===target})||null;if(target)target.scrollIntoView({behavior:"smooth",block:"start"});updateActiveNav()});updateActiveNav();

var contactForm=$("f"),contactStatus=$("ok"),contactSubmit=contactForm.querySelector('button[type="submit"]');
contactForm.onsubmit=async function(ev){ev.preventDefault();var c=$("e").value.trim();
contactStatus.classList.remove("error");
if(!c){contactStatus.textContent="Ingresá tu email o usuario para poder responderte.";return}
var captchaResponse=contactForm.querySelector('[name="h-captcha-response"]');
if(!captchaResponse||!captchaResponse.value.trim()){contactStatus.classList.add("error");contactStatus.textContent="Completá la verificación anti-spam antes de enviar.";return}
var submitLabel=contactSubmit.textContent;contactSubmit.disabled=true;contactSubmit.textContent="Enviando…";contactStatus.textContent="";
try{
var formData=new FormData(contactForm);
if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c))formData.set("replyto",c);
var response=await fetch(contactForm.action,{method:"POST",body:formData,headers:{Accept:"application/json"}});
var result=await response.json().catch(function(){return null});
if(!response.ok||!result||result.success!==true){console.error("Web3Forms no pudo enviar el email.",{status:response.status,result:result});contactStatus.classList.add("error");contactStatus.textContent=result&&result.message?"Web3Forms: "+result.message:"Web3Forms respondió con un error (HTTP "+response.status+"). Revisá que la clave esté activa y el email destinatario verificado.";return}
var methodName=String(formData.get("contact_method")||"Email").trim().toLowerCase(),methodMap={email:"email",whatsapp:"whatsapp",instagram:"instagram"};
portfolioFirestorePromise.then(async function(firebase){await firebase.firestore.addDoc(firebase.firestore.collection(firebase.db,"portfolioLeads"),{
 name:String(formData.get("name")||"").trim(),
 method:methodMap[methodName]||"email",
 contact:c,
 plan:String(formData.get("service")||"").trim(),
 message:String(formData.get("message")||"").trim(),
 createdAt:firebase.firestore.serverTimestamp()
})}).catch(function(error){console.warn("No se pudo guardar la copia de la consulta en Firebase.",error)});
contactForm.reset();contactStatus.textContent="¡Muchas gracias! Tu mensaje se envió a mi correo. Te responderé a la brevedad.";
}catch(error){console.error("Ocurrió un error al enviar la consulta.",error);contactStatus.classList.add("error");contactStatus.textContent="No se pudo enviar el mensaje. Revisá tu conexión e intentá nuevamente."}
finally{contactSubmit.disabled=false;contactSubmit.textContent=submitLabel}};