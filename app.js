(function(){
"use strict";
// All English text below is copied from the four posters (p1–p4). Only the 中文 fruit names and UI labels are added.
var FRUITS=[
 {id:"grapes",en:"Grapes",zh:"葡萄",accent:"#5d2c94",soft:"#efe6fa",
  title:"How Grapes Grow",
  stages:[["Seed","A tiny seed starts the journey."],["Sprout","A little shoot pops up."],["Leaves","A young vine grows green leaves."],["Flowers","Tiny flowers bloom on the vine."],["Ripe Grapes","Sweet purple grapes are ready to pick!"]],
  facts:["Grapes grow on a vine.","Grapes can be purple or green.","Vines need sunlight and water."]},
 {id:"tangerine",en:"Sugar Tangerine",zh:"砂糖橘",accent:"#e0620a",soft:"#fff0e0",
  title:"How Sugar Tangerines Grow",
  stages:[["Seed","A tiny seed starts the journey."],["Sprout","A little shoot pops up."],["Leaves","A small tree grows green leaves."],["Flowers","White flowers bloom on the tree."],["Ripe Fruit","Sweet orange fruit is ready to pick!"]],
  facts:["Sugar tangerines grow on trees.","They are small and very sweet.","Trees need sunlight and water."]},
 {id:"blueberry",en:"Blueberry",zh:"藍莓",accent:"#1a3fa0",soft:"#e5ecff",
  title:"How Blueberries Grow",
  stages:[["Seed","A tiny seed starts the journey."],["Sprout","A little shoot pops up."],["Leaves","A small bush grows green leaves."],["Flowers","White flowers look like little bells."],["Ripe Berries","Green berries turn pink, then blue!"]],
  facts:["Blueberries grow on a bush.","Blueberries are sweet and yummy.","Bushes need sunlight and water."]},
 {id:"strawberry",en:"Strawberry",zh:"草莓",accent:"#c01818",soft:"#ffe9e9",
  title:"How Strawberries Grow",
  stages:[["Seed","A tiny seed starts the journey."],["Sprout","A little shoot pops up."],["Leaves","Green leaves grow close to the ground."],["Flowers","White flowers bloom."],["Ripe Strawberries","Red strawberries are ready to pick!"]],
  facts:["Strawberry plants are small and low.","The seeds are on the outside!","Plants need sunlight and water."]}
];
var app=document.getElementById("app"),timer=null;

function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function setAccent(f){
  var r=document.documentElement.style;
  r.setProperty("--accent",f?f.accent:"#2f7d32");
  r.setProperty("--soft",f?f.soft:"#e9f7dd");
}
function stop(){ if(timer){clearInterval(timer);timer=null;} }

function home(){
  stop(); setAccent(null); document.title="Fruit Growth 水果成長";
  var h='<h1>Fruit Growth</h1><p class="sub">Pick a fruit! 選一個水果</p><div class="grid">';
  FRUITS.forEach(function(f){
    h+='<a class="card" href="#/'+f.id+'" style="--accent:'+f.accent+';--soft:'+f.soft+'" aria-label="'+esc(f.en)+' '+f.zh+'">'+
       '<img src="'+f.id+'-fruit.webp" alt="" width="320" height="320">'+
       '<span class="en">'+esc(f.en)+'</span><span class="zh">'+f.zh+'</span><span class="go">Go! 看看</span></a>';
  });
  h+='</div>';
  app.innerHTML=h; window.scrollTo(0,0);
}

function fruit(f,start){
  stop(); setAccent(f); document.title=f.en+" "+f.zh+" – Fruit Growth";
  var cur=-1, playing=false;
  var h='<div class="top"><a class="btn" href="#/">← Home</a><div class="title">'+esc(f.title)+'<small>'+esc(f.en)+' '+f.zh+'</small></div></div>'+
   '<div class="stagewrap"><div class="stage" id="stage"><div class="sunny"></div><div class="ground"></div>'+
   '<span class="sparkle">✨</span><span class="sparkle">⭐</span><span class="sparkle">✨</span></div>'+
   '<div class="side"><div class="say" id="say" aria-live="polite"><span class="lab">Press a number!</span><p>&nbsp;</p></div>'+
   '<button class="btn primary grow" id="grow">▶ Grow!</button>'+
   '<div class="steps" role="group" aria-label="Growth stages">';
  f.stages.forEach(function(s,i){
    h+='<button class="step" data-i="'+i+'" aria-pressed="false"><b>'+(i+1)+'</b><span>'+esc(s[0])+'</span></button>';
  });
  h+='</div></div></div><section class="facts"><h2>Fun Facts</h2><ol>';
  f.facts.forEach(function(t){h+='<li>'+esc(t)+'</li>';});
  h+='</ol></section><div class="bottom"><a class="btn" href="#/">← Home</a></div>';
  app.innerHTML=h; window.scrollTo(0,0);

  var stage=document.getElementById("stage"),say=document.getElementById("say"),
      steps=app.querySelectorAll(".step"),growBtn=document.getElementById("grow");

  // preload
  f.stages.forEach(function(_,i){var im=new Image();im.src=""+f.id+"-"+(i+1)+".webp";});

  function show(i){
    if(i===cur) { replay(i); return; }
    cur=i;
    var old=stage.querySelector("img.plant");
    if(old){ old.remove(); }
    var im=document.createElement("img");
    im.className="plant enter"; im.src=""+f.id+"-"+(i+1)+".webp";
    im.alt=f.stages[i][0]+": "+f.stages[i][1];
    stage.appendChild(im);
    stage.classList.remove("pulse"); void stage.offsetWidth; stage.classList.add("pulse");
    say.innerHTML='<span class="lab">'+(i+1)+' · '+esc(f.stages[i][0])+'</span><p>'+esc(f.stages[i][1])+'</p>';
    say.classList.remove("swap"); void say.offsetWidth; say.classList.add("swap");
    steps.forEach(function(b,k){b.setAttribute("aria-pressed",k===i?"true":"false");});
  }
  function replay(i){
    var im=stage.querySelector("img.plant"); if(!im) return;
    im.classList.remove("enter"); void im.offsetWidth; im.classList.add("enter");
    stage.classList.remove("pulse"); void stage.offsetWidth; stage.classList.add("pulse");
  }
  function setPlaying(p){
    playing=p;
    growBtn.textContent=p?"⏸ Stop":"▶ Grow!";
  }
  function play(){
    stop(); setPlaying(true);
    var i=0; show(0);
    timer=setInterval(function(){
      i++;
      if(i>4){ stop(); setPlaying(false); return; }
      show(i);
    },2600);
  }
  steps.forEach(function(b){
    b.addEventListener("click",function(){ stop(); setPlaying(false); show(+b.getAttribute("data-i")); });
  });
  growBtn.addEventListener("click",function(){ if(playing){stop();setPlaying(false);} else play(); });
  // start with an empty field: first stage shown right away so the page is never blank
  show(start||0);
}

function route(){
  var parts=(location.hash||"").replace(/^#\/?/,"").split("/");
  var f=FRUITS.filter(function(x){return x.id===parts[0];})[0];
  var n=parseInt(parts[1],10);
  if(f) fruit(f,(n>=1&&n<=5)?n-1:0); else home();
}
window.addEventListener("hashchange",route);
route();
})();
