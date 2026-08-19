const CDC15=[
["Social","Copies other children while playing."],["Social","Shows you an object she likes."],["Social","Claps when excited."],
["Language","Tries to say one or two words besides mama/dada."],["Language","Looks at a familiar object when you name it."],["Language","Follows a direction using words plus a gesture."],["Language","Points to ask for something or get help."],
["Cognitive","Uses familiar objects in a typical way, such as a cup or book."],["Cognitive","Stacks at least two small objects."],
["Motor","Takes a few steps independently."],["Motor","Uses fingers to feed herself some food."]
];
const CDC18=[
["Social","Points to show you something interesting."],["Social","Looks at a few pages in a book with you."],
["Language","Tries to say three or more words besides mama/dada."],["Language","Follows a one-step direction without a gesture."],
["Cognitive","Copies you doing chores."],["Cognitive","Plays with toys in a simple way, such as pushing a car."],
["Motor","Walks without holding on."],["Motor","Scribbles."],["Motor","Tries to use a spoon."],["Motor","Climbs on and off a couch or chair without help."]
];

const ACTIVITIES=[
{t:"Point & Name",a:"Language",m:5,mat:"3 familiar objects",s:["Put 3 familiar objects nearby.","Point to one and name it.","Pause 3–5 seconds.","Follow her point, sound, or word and expand it: “Ball! Red ball.”"],why:"Naming what a toddler is looking at or doing creates natural language-rich back-and-forth interaction.",src:"CDC; Harvard Center on the Developing Child"},
{t:"Block Tower",a:"Cognitive",m:7,mat:"2–6 large blocks",s:["Stack two blocks.","Invite her to add one.","Celebrate attempts.","Let her knock it down and try again."],why:"Simple block play gives practice with problem-solving and matches the CDC 15-month stacking milestone.",src:"CDC 15-month milestones"},
{t:"Laundry Helper",a:"Cognitive",m:8,mat:"Basket + safe clothing",s:["Give her one safe item.","Ask her to put it in the basket.","Model if needed.","Add language: “sock in,” “shirt out.”"],why:"Copying everyday actions creates natural opportunities for imitation, language, and problem-solving.",src:"CDC 15- and 18-month activities"},
{t:"Book Detective",a:"Language",m:8,mat:"Sturdy picture book",s:["Look at one page.","Point to a familiar picture and name it.","Ask “Where's the dog?”","Pause and follow her pointing or sounds."],why:"Shared reading provides repeated opportunities for joint attention, pointing, naming, and interaction.",src:"CDC 15/18-month activities; WHO guidance"},
{t:"Copy Me",a:"Social",m:5,mat:"None",s:["Clap, wave, tap knees, or pretend to sweep.","Pause for her turn.","Copy whatever she does.","Repeat the back-and-forth."],why:"Responsive back-and-forth interaction is a core example of Harvard's serve-and-return framework.",src:"Harvard Center on the Developing Child"},
{t:"Roll the Ball",a:"Motor",m:7,mat:"Soft ball",s:["Sit facing each other.","Roll the ball gently to her.","Wait for her response.","Narrate: “Daddy rolls. Your turn!”"],why:"Movement plus turn-taking combines motor practice with shared attention and communication.",src:"CDC; Harvard Center on the Developing Child"},
{t:"Pretend Feed",a:"Social",m:6,mat:"Stuffed animal + toy spoon",s:["Pretend to feed the toy.","Hand her the spoon.","Take turns feeding the toy.","Use simple pretend language: “Bear is hungry!”"],why:"Simple pretend play and turn-taking are appropriate opportunities around the 18-month period.",src:"CDC 18-month activities"},
{t:"Safe Scribble",a:"Motor",m:5,mat:"Large washable crayon + paper",s:["Tape paper to a table.","Show a few large scribbles.","Let her explore.","Name what she does without requiring a result."],why:"Scribbling is an 18-month CDC milestone and supports early hand control.",src:"CDC 18-month milestones"},
{t:"Treasure Basket",a:"Cognitive",m:8,mat:"3–5 safe household objects",s:["Put safe objects in a basket.","Let her take them out.","Name each item.","Ask for one item, then let her explore."],why:"Exploration plus naming and simple requests supports problem-solving and receptive language.",src:"CDC; Harvard Center on the Developing Child"},
{t:"Bubble Pop",a:"Motor",m:6,mat:"Bubbles",s:["Blow a few bubbles.","Wait for her to notice.","Say “pop!” as she reaches.","Pause so she can initiate the next turn."],why:"A simple shared game creates repeated opportunities for movement, joint attention, and serve-and-return.",src:"CDC; Harvard Center on the Developing Child"}
];

const SOURCES=[
["CDC — 15-month milestones","https://www.cdc.gov/act-early/milestones/15-months.html"],
["CDC — 18-month milestones","https://www.cdc.gov/act-early/milestones/18-months.html"],
["CDC — milestone checklist","https://www.cdc.gov/act-early/digital-online-checklist/15-months.html"],
["Harvard — Serve and Return","https://developingchild.harvard.edu/key-concept/serve-and-return/"],
["Harvard — Play","https://developingchild.harvard.edu/topic/play/"],
["WHO — Guidelines for children under 5","https://www.who.int/publications/i/item/9789241550536"]
];

let state=JSON.parse(localStorage.getItem("tinySteps")||"null")||{
 dob:new Date(new Date().setMonth(new Date().getMonth()-16)).toISOString().slice(0,10),
 answers:{}, completed:{}, feedback:{}, tab:"home", assessIndex:0
};

function save(){localStorage.setItem("tinySteps",JSON.stringify(state))}
function ageMonths(){
 const d=new Date(state.dob+"T12:00:00"), n=new Date();
 return Math.max(0,Math.floor((n-d)/(1000*60*60*24*30.4375)));
}
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function areasNeedingHelp(){
 const all=[...CDC15,...CDC18]; let x={};
 all.forEach(([a,t])=>{if(state.answers[t]==="notyet"||state.answers[t]==="notsure")x[a]=(x[a]||0)+1});
 return x;
}
function todayActivities(){
 const need=areasNeedingHelp();
 return [...ACTIVITIES].sort((x,y)=>(need[y.a]||0)-(need[x.a]||0)).slice(0,6);
}
function render(){
 document.getElementById("nav").innerHTML=["home","assess","play","sources"].map(x=>`<button class="${state.tab===x?"active":""}" onclick="state.tab='${x}';save();render()">${{home:"Home",assess:"Assessment",play:"Today's Play",sources:"Sources"}[x]}</button>`).join("");
 document.getElementById("app").innerHTML=state.tab==="home"?home():state.tab==="assess"?assessment():state.tab==="play"?play():sources();
}
function home(){
 const age=ageMonths(), vals=Object.values(state.answers), answered=vals.length;
 return `<div class="brand">Tiny Steps</div><div class="tag">Small moments. Big development.</div>
 <div class="card"><h2>Her profile</h2><p>Current age: <b>${age} months</b></p>
 <label class="small">Birth date</label><input id="dob" type="date" value="${state.dob}">
 <div class="row" style="margin-top:9px"><button onclick="state.dob=document.getElementById('dob').value;save();render()">Update age</button></div></div>
 <div class="card"><h2>Start with a snapshot</h2><p>${answered} of ${CDC15.length+CDC18.length} observations answered.</p>
 <p class="small">This is a parent-observation planning tool, not a diagnostic test.</p><button onclick="state.tab='assess';save();render()">Open assessment</button></div>
 <div class="card"><h2>Today's plan</h2><p>Get six short caregiver-child activities prioritized around the areas you want to practice.</p><button onclick="state.tab='play';save();render()">Show today's play</button></div>
 <div class="notice"><b>Design principle:</b> the app emphasizes responsive, back-and-forth interaction rather than putting the child in front of a screen.</div>`;
}
function assessment(){
 const all=[...CDC15,...CDC18], answered=all.filter(([a,t])=>state.answers[t]).length;
 return `<div class="brand">Development snapshot</div><div class="tag">Based on CDC 15- and 18-month milestone references.</div>
 <div class="card"><div class="progress"><div style="width:${answered/all.length*100}%"></div></div><p>${answered}/${all.length} answered</p>
 ${all.map(([a,t])=>`<div class="card"><span class="pill">${a}</span><p><b>${esc(t)}</b></p><div class="row">
 ${["yes","notyet","notsure"].map(v=>`<button class="${state.answers[t]===v?"":"secondary"}" onclick="state.answers[${JSON.stringify(t)}]='${v}';save();render()">${v==="yes"?"Yes":v==="notyet"?"Not Yet":"Not Sure"}</button>`).join("")}</div></div>`).join("")}
 <button onclick="state.tab='play';save();render()">Build my play plan</button></div>`;
}
function play(){
 const acts=todayActivities(), need=areasNeedingHelp();
 return `<div class="brand">Today's Play</div><div class="tag">Age ${ageMonths()} months • short, flexible activities</div>
 <div class="notice"><b>How to use this:</b> Follow her interest, pause for her response, and stop if she is tired or frustrated. The goal is interaction—not performance.</div>
 ${acts.map(a=>`<div class="card activity ${state.completed[a.t]?"done":""}"><h3>${esc(a.t)} <span class="pill">${a.m} min</span></h3><p><span class="pill">${a.a}</span> &nbsp; ${esc(a.mat)}</p><p>${esc(a.s[0])}</p><div class="row"><button onclick='openActivity(${JSON.stringify(a.t)})'>Do it</button>
 ${state.completed[a.t]?`<button class="secondary" onclick='state.completed[${JSON.stringify(a.t)}]=false;save();render()'>Undo</button>`:`<button class="secondary" onclick='state.completed[${JSON.stringify(a.t)}]=true;save();render()'>Done</button>`}</div></div>`).join("")}
 <div class="card"><h3>Areas currently prioritized</h3><p>${Object.keys(need).length?Object.entries(need).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<span class="pill">${k}: ${v}</span>`).join(" "):"No area has been marked Not Yet or Not Sure yet."}</p></div>`;
}
function openActivity(title){
 const a=ACTIVITIES.find(x=>x.t===title);
 document.getElementById("modal").classList.remove("hidden");
 document.getElementById("modal").innerHTML=`<div><h2>${esc(a.t)}</h2><p><span class="pill">${a.a}</span> <span class="pill">${a.m} minutes</span></p><p><b>Materials:</b> ${esc(a.mat)}</p><h3>Try this</h3><ol>${a.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><div class="notice"><b>Why:</b> ${esc(a.why)}<br><span class="small">Source: ${esc(a.src)}</span></div><h3 style="margin-top:16px">How did it go?</h3><div class="row">${["loved","did","struggled","nointerest"].map(v=>`<button class="${state.feedback[title]===v?"":"secondary"}" onclick="state.feedback[${JSON.stringify(title)}]='${v}';save();">${{loved:"Loved it",did:"Did it",struggled:"Struggled",nointerest:"Not interested"}[v]}</button>`).join("")}</div><button style="margin-top:16px" onclick="closeModal()">Close</button></div>`;
}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
function sources(){
 return `<div class="brand">Sources & Safety</div><div class="tag">Evidence informs the activities; it does not turn the app into a diagnostic tool.</div>
 <div class="card"><h3>Evidence base</h3>${SOURCES.map(([n,u])=>`<p><a href="${u}" target="_blank" rel="noopener">${esc(n)}</a><br><span class="small">${esc(u)}</span></p>`).join("")}</div>
 <div class="card"><h3>Important</h3><p>CDC says milestone checklists are not substitutes for standardized, validated developmental screening tools. If she loses skills, is not meeting milestones that concern you, or you have another developmental concern, discuss it with her pediatrician or an appropriate early-intervention provider.</p>
 <p>The activities are original concise adaptations inspired by the cited resources; they are not copied from them.</p></div>`;
}
window.openActivity=openActivity;window.closeModal=closeModal;
render();
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
