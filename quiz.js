{
const KIT_FORM="https://app.kit.com/forms/10325833/subscriptions";
const ANS=["Never","Sometimes","Often","All the time"];
const Q={
 dog:[
  ["When you come home, {P} greets you with a wagging tail and a wiggly body.","comm"],
  ["{P} follows you from room to room.","close"],
  ["{P} leans on you, or sits on your feet.","close"],
  ["{P} looks at you with soft, relaxed eyes.","comm"],
  ["{P} brings you toys.","play"],
  ["{P} sleeps in the same room as you.","close"],
  ["On walks, {p} looks back to check where you are.","trust"],
  ["When {p} is scared, they come to you.","trust"],
  ["{P} rolls over and shows you their belly.","trust"],
  ["{P} invites you to play, with a play bow or a nudge.","play"]],
 cat:[
  ["{P} slow-blinks at you.","comm"],
  ["{P} walks up to you with their tail straight up.","comm"],
  ["{P} rubs their head or cheeks on you.","close"],
  ["{P} kneads you with their paws.","trust"],
  ["{P} sleeps on you, or right next to you.","close"],
  ["{P} meows or chirps at you.","comm"],
  ["{P} follows you from room to room.","close"],
  ["{P} rolls over and shows you their belly when you're near.","trust"],
  ["{P} brings you toys or little gifts.","play"],
  ["{P} asks you to play.","play"]]
};
const QUIPS={
 2:["Mochi","Every question here is a sign scientists have actually studied. Biscuit's theories have not been studied. By anyone."],
 5:["Biscuit","I've already cracked it. Your pet is a secret agent. Keep going."],
 8:["Mochi","Two more. Then I'll explain what's really going on."]};
const T={
 dog:{
  close:{name:"The Shadow",
   thinks:"You are home base. Wherever you are is where the good stuff happens.",
   biscuit:"They follow you everywhere because you might be hiding a sandwich. Every room. Every time.",
   mochi:"Wrong again, Biscuit. Dogs use their person as a safe base, a lot like toddlers do with a parent. In a 1998 study, dogs explored and played more confidently when their owner was in the room. Following you isn't about snacks. It's about feeling safe.",
   src:"Topál et al., 1998",
   tip:"Give them a bed or a spot where they can see you while you work or relax. Shadows settle faster when you're in view."},
  trust:{name:"The Loyal Guard",
   thinks:"You're the one they check with before they decide the world is OK.",
   biscuit:"They look back on walks to make sure you haven't gotten lost. Again.",
   mochi:"Wrong again, Biscuit. Dogs lean on their person when things feel uncertain. In a 2013 study, dogs were much more willing to work on interactive food toys when their owner was in the room, but not when a stranger was. They trust you to have their back.",
   src:"Horn, Huber & Range, 2013",
   tip:"Reward the check-ins on walks. A quick \"good\" and a treat when they look back makes that trust even stronger."},
  comm:{name:"The Eye-Contact Romantic",
   thinks:"Looking at you is one of their favorite things to do.",
   biscuit:"They stare at you because they're trying to move the food bowl with their mind.",
   mochi:"Wrong again, Biscuit. In a 2015 study, oxytocin, a hormone linked to bonding, went up in both dogs and their owners after they gazed at each other. That soft look is a bonding moment for both of you.",
   src:"Nagasawa et al., 2015",
   tip:"Return the soft look with relaxed eyes and a calm voice. Save it for your own dog, though. Dogs you don't know can read a long stare as a challenge."},
  play:{name:"The Playmate",
   thinks:"You're their favorite game, and the best teammate they've got.",
   biscuit:"The play bow is a stretch. Very serious yoga. Do not disturb.",
   mochi:"Wrong again, Biscuit. The play bow, front down and tail end up, is a signal that means \"this is play\". Research on canid play from 1995 found dogs use it to start games and to show that rough play is still friendly. When they bow at you, you're invited.",
   src:"Bekoff, 1995",
   tip:"Five minutes of tug or fetch a day is one of the best ways to say it back."}},
 cat:{
  close:{name:"The Velcro Cat",
   thinks:"Your lap, your keyboard, your chest at 3 a.m.: all theirs, because you're theirs.",
   biscuit:"They rub on your legs to wipe their face. You are a napkin.",
   mochi:"Wrong again, Biscuit. A 2009 study of free-ranging cats found a raised tail works as a friendly greeting, and cats often follow it with head rubbing. When your cat does it to you, you're being treated like a friend.",
   src:"Cafazzo & Natoli, 2009",
   tip:"Hold your knuckles out at nose height and let them rub. Cats like to be the ones who start the contact."},
  comm:{name:"The Slow Blinker",
   thinks:"You're safe enough to close their eyes around. In cat, that's a lot.",
   biscuit:"The slow blink means they're falling asleep because you're so boring.",
   mochi:"Wrong again, Biscuit. In a 2020 study, cats slow-blinked back more at people who slow-blinked at them, and were more likely to walk up to a stranger who did it. It works a lot like a cat smile.",
   src:"Humphrey et al., 2020",
   tip:"Try it: look at them with relaxed eyes, close them slowly for a second, then open. See if they blink back."},
  trust:{name:"The Quiet Admirer",
   thinks:"They don't make a fuss, but you're the person they feel safe with.",
   biscuit:"They act cool around you, so they must be planning a takeover.",
   mochi:"Wrong again, Biscuit. A 2019 study found about two thirds of cats were securely attached to their owner, close to the rate seen in human babies. Kneading you and showing you their belly are big signs of that trust.",
   src:"Vitale et al., 2019",
   tip:"When they show their belly, take it as a compliment, not a request for belly rubs. Many cats would rather you looked and didn't touch."},
  play:{name:"The Gift Giver",
   thinks:"You're on their team, and they'd like you to eat more.",
   biscuit:"The gifts are rent. You're behind on rent.",
   mochi:"Wrong again, Biscuit. Bringing you toys and \"gifts\" is hunting energy shared with their people. In a 2021 study, five to ten minutes of daily hunt-style play with a wand toy cut the prey cats brought home by about a quarter. Gift Givers are hunters who want a hunting partner.",
   src:"Cecchetti et al., 2021",
   tip:"Give them a daily hunt: five to ten minutes with a wand toy, ending with a \"catch\" and a small treat."}}
};
const LEVELS=[[22,"Unbreakable bond"],[13,"Strong bond"],[0,"Growing bond"]];
const NOTES={
 "Unbreakable bond":"This is about as close as a pet and a person get. Your pet shows it in clear ways almost every day.",
 "Strong bond":"You two have a strong bond. Your pet shows it in steady, everyday ways, in their own style.",
 "Growing bond":"Your bond is growing. Lots of pets show affection quietly, and some take their time. The tip below is the quickest way to grow it."};
const ORDER=["close","comm","trust","play"];
const $=id=>document.getElementById(id);
let pet=null,ans=[],i=0,res=null,captured=null,cardBlob=null;

// analytics hook: sends events to GoatCounter, Plausible or Google Analytics if one is loaded on the page, does nothing otherwise
function track(ev,props){try{
 if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:"quiz/"+ev+(props&&props.source?"/"+props.source:""),title:ev,event:true});
 if(window.plausible)window.plausible(ev,{props});
 if(window.gtag)window.gtag("event",ev,props);}catch(_){}}

// source from ?ref= or #...&ref=
const params=new URLSearchParams(location.search);
const hashParts=location.hash.replace(/^#/,"").split("&").filter(Boolean);
let source=params.get("ref")||"";
hashParts.forEach(h=>{const m=h.match(/^ref=(.+)$/);if(m)source=decodeURIComponent(m[1]);});
source=(source||"direct").replace(/[^a-z0-9_-]/gi,"").slice(0,20).toLowerCase()||"direct";
track("quiz_view",{source});

function petName(cap){const n=$("pname").value.trim();if(n)return n;return (cap?"Your ":"your ")+pet;}
function possessive(n){return /s$/i.test(n)?n+"'":n+"'s";}
function show(id){["start","quiz","gate","result"].forEach(s=>$(s).hidden=s!==id);
 $("hStart").hidden=id!=="start";$("hSlim").hidden=!(id==="quiz"||id==="gate");$("hResult").hidden=id!=="result";
 $("hdr").className=(id==="quiz"||id==="gate")?"hslim":"";
 window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}

function startQuiz(p){pet=p;ans=new Array(10).fill(null);i=0;track("quiz_start",{pet,source});show("quiz");renderQ();}
document.querySelectorAll(".pet").forEach(b=>b.onclick=()=>startQuiz(b.dataset.pet));
// arriving from the landing page's "Read my dog/cat" button: skip straight to question 1
if(hashParts.includes("dog"))startQuiz("dog");else if(hashParts.includes("cat"))startQuiz("cat");

function renderQ(){
 const [txt]=Q[pet][i];
 $("qtext").textContent=txt.replace("{P}",petName(true)).replace("{p}",petName(false));
 $("count").textContent=`Question ${i+1} of 10`;
 $("prog").style.width=`${i*10}%`;$("pbar").setAttribute("aria-valuenow",i);
 const q=QUIPS[i];
 if(q){$("quip").hidden=false;$("quip").className="say "+(q[0]==="Biscuit"?"b":"m");$("quipWho").textContent=q[0];$("quipText").textContent=q[1];}else $("quip").hidden=true;
 const box=$("opts");box.innerHTML="";
 ANS.forEach((a,v)=>{const b=document.createElement("button");b.type="button";b.className="opt"+(ans[i]===v?" on":"");b.textContent=a;b.onclick=()=>pick(v,b);box.appendChild(b);});
 $("back").textContent=i===0?"Change pet":"Back";
 const first=box.querySelector("button");if(first)first.focus({preventScroll:true});
}
let busy=false;
function pick(v,b){
 if(busy)return;busy=true;ans[i]=v;
 document.querySelectorAll(".opt").forEach(o=>o.classList.remove("on"));b.classList.add("on");
 setTimeout(()=>{busy=false;if(i<9){i++;renderQ();}else finish();},260);
}
$("back").onclick=()=>{if(i===0)show("start");else{i--;renderQ();}};

function finish(){
 $("prog").style.width="100%";compute();track("quiz_complete",{pet,type:res.type.name,source});
 if(captured){showResult(captured,true);return;}
 const n=$("pname").value.trim();
 $("gtitle").textContent="Mochi has finished reading "+(n||"your "+pet)+".";
 $("gtypeTag").textContent=(n?possessive(n):(pet==="dog"?"Your dog's":"Your cat's"))+" bond style is";
 $("gtype").textContent=res.type.name;
 show("gate");$("email").focus({preventScroll:true});track("gate_view",{pet,source});
}

function compute(){
 const sums={},cnt={};ORDER.forEach(d=>{sums[d]=0;cnt[d]=0;});
 Q[pet].forEach(([,d],k)=>{sums[d]+=ans[k];cnt[d]++;});
 // best = highest average; ties go to the dimension with the single strongest answer, then to a fixed pick based on the answers (so ties are not always "close")
 const avg={},mx={};ORDER.forEach(d=>{avg[d]=sums[d]/cnt[d];mx[d]=0;});
 Q[pet].forEach(([,d],k)=>{if(ans[k]>mx[d])mx[d]=ans[k];});
 const top=Math.max(...ORDER.map(d=>avg[d]));
 let tied=ORDER.filter(d=>Math.abs(avg[d]-top)<1e-9);
 if(tied.length>1){const m2=Math.max(...tied.map(d=>mx[d]));tied=tied.filter(d=>mx[d]===m2);}
 const seed=ans.reduce((a,v,k)=>a+v*(k+1),0);
 const best=tied[seed%tied.length];
 const total=ans.reduce((a,b)=>a+b,0);
 const level=LEVELS.find(([min])=>total>=min)[1];
 res={dim:best,type:T[pet][best],level,total};
}
function shareName(n){const s=n.replace(/^The /,"");return (/^[AEIOU]/.test(s)?"an ":"a ")+s;}

$("gform").onsubmit=e=>{
 e.preventDefault();
 const email=$("email").value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){$("eerr").hidden=false;$("email").focus();return;}
 $("eerr").hidden=true;$("send").disabled=true;
 const t=res.type;
 const body=new URLSearchParams({
  "email_address":email,
  "fields[first_name]":$("fname").value.trim(),
  "fields[pet_type]":pet,
  "fields[pet_name]":petName(false),
  "fields[bond_type]":t.name,
  "fields[bond_level]":res.level,
  "fields[bond_level_note]":NOTES[res.level],
  "fields[bond_thinks]":t.thinks,
  "fields[bond_biscuit]":t.biscuit,
  "fields[bond_reading]":t.mochi+" ("+t.src+")",
  "fields[bond_tip]":t.tip,
  "fields[signup_source]":source
 });
 // Kit takes the signup; the page shows the reading either way.
 try{fetch(KIT_FORM,{method:"POST",mode:"no-cors",body}).catch(()=>{});}catch(_){}
 captured=email;track("lead",{pet,type:t.name,source});
 showResult(email,false);
};

function showResult(email,repeat){
 const t=res.type;
 {const n=$("pname").value.trim();$("rtag").textContent=(n?possessive(n):(pet==="dog"?"Your dog's":"Your cat's"))+" bond style";}
 $("rtitle").textContent=t.name;
 $("rlvl").textContent=res.level;
 $("rnote").textContent=NOTES[res.level];
 {const n=$("pname").value.trim();$("rthinksLab").textContent="What "+(n||"your "+pet)+" thinks of you";}
 $("rthinks").textContent="“"+t.thinks+"”";
 $("rbis").textContent=t.biscuit;
 $("rmoc").textContent=t.mochi;
 $("rsrc").textContent="Source: "+t.src;
 $("rtip").textContent=t.tip;
 $("rsent").textContent=repeat?"This one stays on the page. Your first reading is already in your inbox.":"Mochi is sending the full reading to "+email+". If it's not in your inbox in a few minutes, check Promotions or spam.";
 $("copied").textContent="";
 $("send").disabled=false;
 show("result");
 drawCard().catch(()=>{});
}

// story card, 1080x1920
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();};
function wrap(ctx,text,maxW){const w=text.split(" ");const lines=[];let line="";w.forEach(word=>{const t=line?line+" "+word:word;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=word;}else line=t;});if(line)lines.push(line);return lines;}
async function drawCard(){
 try{await document.fonts.load("700 80px Fredoka");await document.fonts.load("800 40px Nunito");}catch(_){}
 const c=document.createElement("canvas");c.width=1080;c.height=1920;const x=c.getContext("2d");
 const t=res.type,W=1080;
 x.fillStyle="#E8891F";x.fillRect(0,0,W,1920);
 x.fillStyle="#FFF3DF";x.beginPath();x.roundRect(70,520,940,1130,60);x.fill();
 x.lineWidth=10;x.strokeStyle="#3A2418";x.stroke();
 // Biscuit and Mochi
 const img=$("heroImg");
 if(img.complete&&img.naturalWidth){const bw=750,bh=500,bx=(1080-bw)/2,by=10;x.save();x.beginPath();x.roundRect(bx,by,bw,bh,50);x.closePath();x.fillStyle="#E3A33C";x.fill();x.clip();
  const s=Math.max(bw/img.naturalWidth,bh/img.naturalHeight);const iw=img.naturalWidth*s,ih=img.naturalHeight*s;x.drawImage(img,bx+bw/2-iw/2,by+bh/2-ih/2,iw,ih);x.restore();
  x.beginPath();x.roundRect(bx,by,bw,bh,50);x.lineWidth=12;x.stroke();}
 x.textAlign="center";x.fillStyle="#3A2418";
 x.font="800 46px Nunito, sans-serif";
 const n=$("pname").value.trim();
 x.fillText((n?n.toUpperCase()+" IS":"MY "+pet.toUpperCase()+" IS"),W/2,640);
 x.font="700 104px Fredoka, sans-serif";
 let y=770;wrap(x,shareName(t.name),860).forEach(l=>{x.fillText(l,W/2,y);y+=112;});
 // level pill
 x.font="700 50px Fredoka, sans-serif";const lw=x.measureText(res.level).width+80;
 x.fillStyle="#F7C673";x.beginPath();x.roundRect(W/2-lw/2,y-20,lw,90,45);x.fill();x.lineWidth=6;x.stroke();
 x.fillStyle="#3A2418";x.fillText(res.level,W/2,y+42);y+=170;
 x.font="800 44px Nunito, sans-serif";
 wrap(x,"“"+t.thinks+"”",820).forEach(l=>{x.fillText(l,W/2,y);y+=60;});
 y+=30;x.fillStyle="#C9561A";x.font="700 38px Fredoka, sans-serif";x.fillText("BISCUIT GUESSED",W/2,y);y+=58;
 x.fillStyle="#3A2418";x.font="800 40px Nunito, sans-serif";
 wrap(x,t.biscuit,800).forEach(l=>{x.fillText(l,W/2,y);y+=54;});
 y+=26;x.fillStyle="#6A5A5C";x.font="700 46px Fredoka, sans-serif";x.fillText("Mochi says: wrong again.",W/2,y);
 x.font="700 36px Fredoka, sans-serif";x.fillStyle="#C9561A";
 x.fillText("Source: "+t.src,W/2,Math.min(y+70,1700));
 x.fillStyle="#3A2418";x.font="700 64px Fredoka, sans-serif";x.fillText("What's yours?",W/2,1830);
 x.font="800 38px Nunito, sans-serif";x.fillText("Mochi's Bond Reading · @wrongagainbiscuit",W/2,1885);
 cardBlob=await new Promise(r=>c.toBlob(r,"image/png"));
 $("cardImg").src=c.toDataURL("image/png");
}

$("shareBtn").onclick=async()=>{
 track("share_click",{pet,type:res.type.name});
 const text=`My ${pet} is ${shareName(res.type.name)}. What's yours? @wrongagainbiscuit`;
 if(cardBlob){
  const f=new File([cardBlob],"bond-reading.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text});return;}catch(_){return;}}
  const a=document.createElement("a");a.href=URL.createObjectURL(cardBlob);a.download="bond-reading.png";document.body.appendChild(a);a.click();a.remove();
  $("copied").textContent="If the card didn't download, press and hold it (or right-click it) to save it.";
 }else $("copied").textContent="Press and hold the card to save it.";
};
$("copy").onclick=async()=>{
 const line=`My ${pet} is ${shareName(res.type.name)}. What's yours? @wrongagainbiscuit`;
 try{await navigator.clipboard.writeText(line);$("copied").textContent="Copied: "+line;}
 catch(_){$("copied").textContent=line;}
};
$("toCard").onclick=()=>{track("hero_card_click",{pet});document.querySelector(".share").scrollIntoView({behavior:"smooth",block:"start"});};
document.querySelectorAll(".soc a").forEach(l=>l.addEventListener("click",()=>track("follow_click",{net:l.dataset.net,pet})));
$("again").onclick=()=>{pet=null;res=null;cardBlob=null;$("pname").value="";track("again_click",{});show("start");};
}
