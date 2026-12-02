/* Scripts des pages destination : thème, menu, galerie photos */
(function(){
  var KEY="algerieTheme",root=document.documentElement;
  var toggle=document.getElementById("themeToggle");
  function theme(){return root.getAttribute("data-theme")==="dark"?"dark":"light"}
  function sync(){
    var d=theme()==="dark";
    toggle.textContent=d?"\u2600\uFE0F":"\uD83C\uDF19";
    toggle.setAttribute("aria-pressed",d);
    toggle.setAttribute("aria-label",d?"Activer le mode clair":"Activer le mode sombre");
  }
  toggle.addEventListener("click",function(){
    var t=theme()==="dark"?"light":"dark";
    root.setAttribute("data-theme",t);
    try{localStorage.setItem(KEY,t)}catch(e){}
    sync();
  });
  sync();

  var nt=document.getElementById("navToggle"),nl=document.getElementById("navLinks");
  nt.addEventListener("click",function(){
    var open=nl.classList.toggle("open");
    nt.setAttribute("aria-expanded",open);
    nt.textContent=open?"\u2715":"\u2630";
  });

  function placeholder(name){
    var c=theme()==="dark"?"1a2a22/e6efe9":"dfe8e2/17221c";
    return "https://placehold.co/1200x800/"+c+"?text="+encodeURIComponent(name);
  }
  document.addEventListener("error",function(e){
    var img=e.target;
    if(img.tagName==="IMG"&&!img.dataset.failed){img.dataset.failed="1";img.src=placeholder(img.alt||"Alg\u00e9rie")}
  },true);

  var lb=document.getElementById("lightbox"),lbImg=document.getElementById("lightboxImage");
  function closeLb(){lb.style.display="none"}
  lb.addEventListener("click",function(e){if(e.target===lb||e.target.classList.contains("close"))closeLb()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeLb()});

  var search=document.body.getAttribute("data-search"),name=document.body.getAttribute("data-name");
  var hero=document.getElementById("heroImage"),gallery=document.getElementById("gallery");
  var url="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch="+
    encodeURIComponent(search)+"&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*";
  fetch(url).then(function(r){return r.json()}).then(function(data){
    var pages=(data.query&&data.query.pages)?Object.keys(data.query.pages).map(function(k){return data.query.pages[k]}):[];
    var images=pages.map(function(p){return p.imageinfo&&p.imageinfo[0]?(p.imageinfo[0].thumburl||p.imageinfo[0].url):null}).filter(Boolean);
    gallery.innerHTML="";
    if(!images.length){gallery.innerHTML='<div class="loading">Impossible de charger les photos.</div>';return}
    hero.src=images[0];
    images.forEach(function(src,i){
      var img=document.createElement("img");
      img.src=src;img.alt=name+" \u2014 photo "+(i+1);img.loading="lazy";
      img.addEventListener("click",function(){lbImg.src=src;lb.style.display="flex"});
      gallery.appendChild(img);
    });
  }).catch(function(){gallery.innerHTML='<div class="loading">Impossible de charger les photos.</div>'});
})();
