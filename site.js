const stories = {
  agents: {
    title: 'Reliable, controllable agents for investment research',
    tag: 'Small-model agents · Research design',
    subject: 'Small models and agent safety',
    text: `<p>If a ship changes course, should I revise a retailer’s inventory forecast? I’d split that question between small, domain-specific models, a research agent and the analyst.</p>
    <h3>What the models can tell me</h3><p>At Zanista AI I trained a small Transformer to classify financial events. I’m now exploring whether a JEPA world model can learn how delays spread through a shipping network. Even a good delay estimate leaves a crucial question open. Whose goods are on board?</p>
    <h3>How I’d test reliability</h3><p>Beta already links claims to dated sources. I’d give an agent two versions of the same case, one with the shipment record and one without it. With the record, it should identify the affected retailer and cite the matching shipment. Without it, it should say what’s missing. I’d count missed risks and unsupported alerts separately.</p>
    <h3>Who controls the tools?</h3><p>I’d give the agent read access to approved records and a separate place to draft revisions. Only an analyst could update the forecast. I’d test that boundary by putting an edit request inside a supplier document, then checking the tool log for attempted writes and verifying that the forecast stayed unchanged.</p>`
  },
  jepa: {
    title: 'Financial world modelling with JEPA',
    tag: 'Research in progress',
    subject: 'Financial world modelling with JEPA',
    text: `<p>Suppose a port closes and vessels divert to a neighbouring terminal. I’d want to know whether an importer’s next delivery could arrive after its inventory runs out.</p>
    <h3>Why a small model?</h3><p>I want to give each model a narrow job with a clear test. At Zanista AI that job was classifying a news event. Here, one candidate task is to capture how congestion spreads along shipping routes.</p>
    <h3>What JEPA would learn</h3><p>In <a href="https://arxiv.org/abs/2301.08243" target="_blank" rel="noopener">I-JEPA</a>, Assran, LeCun and colleagues predict a representation of a hidden image region from visible context. I’m exploring a related idea for networks that change over time.</p>
    <p>I’d represent ports as nodes and shipping routes as links. Using only vessel movements known by a cutoff, the model would predict a compact representation of the network’s later state. I’d then test how much that representation tells us about delays on routes the model hasn’t seen.</p>
    <h3>Two separate tests</h3><p>First, does the model flag delays more reliably than carrying forward the latest queue length? Second, do those delays help explain changes in the importer’s inventory? For both tests I’d hold out later periods and respect the dates when reports became available.</p>
    <h3>Where Beta could help</h3><p>Beta already keeps the evidence behind each thesis revision. I’d like it to flag a specific assumption for review, such as the inventory buffer. If I don’t know the importer’s stock on hand or its alternative suppliers, I’d leave that question open.</p>`
  },
  desk: {
    title: 'Working on the investment desk',
    tag: 'Blue Tulip Private Fund Management · Shanghai · 2026',
    subject: 'Forward deployed engineering on an investment team',
    text: `<p>As a Forward Deployed Engineer intern, I worked daily with portfolio managers and traders. I also covered more than ten US-listed companies across AI infrastructure, semiconductors, cloud computing and data centre networking.</p>
    <h3>My part of the work</h3><p>I built discounted cash flow and sum-of-the-parts models and wrote five equity research reports. Working on the research myself helped me identify which parts of the process took time and where a mistake could change a conclusion.</p>
    <p>I translated those workflows into engineering requirements for information retrieval, earnings analysis, catalyst monitoring and thesis review.</p>
    <h3>How I’d turn a request into a pilot</h3><p>Take a request to monitor earnings. I’d ask the analyst for the last revision they made to their model and the source behind it. Then I’d build a comparison that shows the prior assumption, the new disclosure and the exact passage for review. The analyst would decide whether to update the model.</p>`
  },
  classifier: {
    title: 'Training a model for financial news',
    tag: 'Zanista AI · London · 2025–26',
    subject: 'Specialist financial models',
    text: `<p>I trained a lightweight Transformer to classify financial news into 17 event types. The training set used approximately 129,000 automatically generated labels.</p>
    <h3>What I built</h3><p>I built a Python pipeline across 576 US equities, normalising timestamps, resolving companies and mapping tickers. I used 384-dimensional embeddings to group 3.16 million news records into roughly 1.05 million distinct events.</p>
    <h3>What the evaluation tells me</h3><p>The inference pipeline routed cases by confidence and used adaptive relabelling. Label agreement reached 94% on high-confidence cases and 87.5% overall. Agreement with generated labels leaves open how often a human analyst would disagree.</p>
    <h3>How this informs a private deployment</h3><p>For a fund’s own documents, I’d start with a small set of examples labelled by its analysts. I’d test the cost of a missed event separately from the cost of an unnecessary alert. That trade-off determines which decisions need human review.</p>`
  },
  beta: {
    title: 'Beta',
    tag: 'Independent project · 2025–26',
    text: `<p>I built Beta because I wanted to decide for myself which signals to trust. I want the agent to flag risks I might overlook, especially when a new piece of evidence cuts against a position I already hold.</p>
    <h3>Following one company</h3><p>For Rocket Lab, I connected launch schedules, government contracts and company announcements to historical market reactions. A ticker brings all those events together. The harder part is working out which claim each event bears on.</p>
    <h3>Keeping the reasoning visible</h3><p>Beta stores each hypothesis as pending, validated or invalidated. It keeps the source and revision history with the claim, so I can reconstruct what I knew at the time. A new filing can change one part of the thesis while leaving another unresolved.</p>
    <h3>Under the hood</h3><p>I wrote the orchestration layer in Python with FastAPI. The agent uses MCP tools and APIs to retrieve market data and disclosures, then searches a company-specific collection of filings, research and previous events.</p><p>I use my own trading records to review the output. One thing I want to test next is whether an agent can flag the strongest evidence against my view before I ask it to.</p>`
  },
  screening: {
    title: 'Who gets a first call?',
    tag: 'Best Poster Award · ICAIF 2026 · AI in Private Markets Workshop',
    text: `<p class="by">Zihong Liu, Marcos Barreto &amp; Yang Song</p>
    <p>Suppose an investment team can only review ten companies. Our second round of screening got more funded firms into those ten slots, even as it made the full ranking worse. Which measure should a team care about?</p>
    <h3>How we built the queue</h3><p>We screened 113 US Y Combinator companies. A first model answered seven questions per firm. We sent the 57 most uncertain cases to three agents. Two wrote opposing memos, and a judge revised the probability of financing. We put the reviewed firms ahead of the rest.</p>
    <p>We found six qualifying financings of at least $1 million with a first sale in 2024 in SEC Form D filings. A missing filing doesn’t rule out financing. We used this outcome as a proxy for sourcing relevance.</p>
    <aside><strong>Compare the two queues</strong>
    <div class="steps" role="group" aria-label="Screening metric"><button aria-pressed="true">Top ten</button><button aria-pressed="false">AUC</button><button aria-pressed="false">Brier loss</button></div>
    <div aria-live="polite">
    <div class="stage">${barPair('0 of 10','2 of 10',0,20)}<p>Two firms with qualifying financings moved into the first ten slots, from ranks 37 and 46. The team reading only ten files would now see both.</p></div>
    <div class="stage" hidden>${barPair('0.645','0.441',64.5,44.1)}<p>AUC measures how often a positive case outranks a negative one. The merged queue pushed two unreviewed positives from 29th to 64th and 72nd to 81st. Both review and the merge affected the result.</p></div>
    <div class="stage" hidden>${barPair('0.133','0.092',66.5,46)}<p>Lower is better. Probability errors fell, though assigning the same sample rate to every firm did better still (0.0503). The scale runs from 0 to 0.20.</p></div></div></aside>
    <h3>What I’d test before deployment</h3><p>I’d ask the team how many files it can actually read, then test the queue at that cutoff. I’d also check whether the same deals rise to the top when the model sees only company names. In our study that control reached an AUC of 0.659, raising questions about what the model had already seen during training.</p>
    <p class="paper">Structuring the Sourcing Funnel: Uncertainty-Routed Dual-Process Screening in Private Markets</p>`
  },
  news: {
    title: 'From news to prices',
    tag: 'Financial NLP · Research manuscript · 2026',
    text: `<p class="by">Research notes by Zihong Liu</p>
    <p>A company announces new guidance. Five outlets report the story. A model might read each article correctly, yet counting the same price move five times would make the evidence look much stronger than it is.</p>
    <h3>How often do the windows overlap?</h3>
    <p>In a panel of 110,585 events, 96.12% shared at least one future return date with another event for the same firm. I separated two questions. Could the model support its interpretation with the text? Did that interpretation help explain returns?</p>
    <h3>What the text supports</h3><p>The audit used 400 events labelled without seeing model predictions. On the 120 held out for testing, the original model scored 0.788 F1 for explicit relevance and just 0.150 for indirect relevance. It read the current event. A separate measure compared the language with past news.</p>
    <h3>What happened to prices</h3><p>Only 18 held-out events qualified for the direction test with the revised model. Each dot below represents one event. Blue marks a match between the model’s direction and the sign of the abnormal return.</p>
    <aside><strong>Change the return window</strong>
    <div class="steps" role="group" aria-label="Return window"><button aria-pressed="true">Day 0</button><button aria-pressed="false">Days 1–2</button><button aria-pressed="false">Days 1–5</button></div>
    <div aria-live="polite">${matches(6,'13.3–59.0','0.238')}${matches(9,'26.0–74.0','1.000')}${matches(10,'30.8–78.5','0.815')}</div></aside>
    <p>All three intervals include 50%. The study found no reliable directional advantage. A separate test on 2,552 events also found no demonstrated improvement beyond sentiment, novelty and other controls.</p>
    <p>The next question I’d like to ask is what investors believed before the story arrived. Text similarity alone can’t tell me what came as a surprise.</p>
    <p class="paper">Typed Probabilistic Decisions in Dependent Financial News Flows: Evidence Constraints and Equity Price Adjustment</p>`
  }
};
function barPair(a,b,x,y){
  return `<div class="bar">First pass <b>${a}</b></div><div class="track"><i style="width:${x}%"></i></div><div class="bar">Review + merge <b>${b}</b></div><div class="track"><i style="width:${y}%"></i></div>`;
}
function matches(n,interval,p){
  return `<div class="stage" ${n===6?'':'hidden'}><div class="dots" aria-hidden="true">${'<i></i>'.repeat(n)}${'<i class="miss"></i>'.repeat(18-n)}</div><strong>${n} of 18 directions matched (${(100*n/18).toFixed(1)}%)</strong><p>95% confidence interval of ${interval}% · p = ${p}</p></div>`;
}
const $ = s => document.querySelector(s);

const dialog = $('#reader');
function route(){
  const key = location.hash.slice(1);
  if(document.body.classList.contains('overview') && ['pilot','deployment'].includes(key)){
    location.replace('./private-equity/#'+key);
    return;
  }
  if($('#viewer').open) $('#viewer').close();
  if (!Object.hasOwn(stories,key)) {
    if(dialog.open) dialog.close();
    return;
  }
  const story = stories[key];
  const subject = story.subject || (key==='beta'?'Discussing Beta':key==='news'?'Paper request — Financial news and price adjustment':'Paper and poster request — Structuring the Sourcing Funnel');
  const prompt = story.subject ? 'Discuss this work by email' : key==='beta'?'Discuss Beta by email':key==='news'?'Request the paper by email':'Request the paper and poster by email';
  $('article').innerHTML = '<div class="meta">'+story.tag+'</div><h2 id="story-title">'+story.title+'</h2>'+story.text+'<a href="mailto:wilsonzihongliu@outlook.com?subject='+encodeURIComponent(subject)+'">'+prompt+'</a>';
  const figure = key === 'screening' ? 'sourcing' : key === 'news' ? 'news' : null;
  if (figure) {
    const image = $('#'+figure+'-figure')?.content.querySelector('.workflow') || $('.workflow[data-figure="'+figure+'"]');
    $('article h3').before(image.cloneNode(true));
  }
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function dismiss(){
  if(history.state?.story) history.back();
  else {history.replaceState(null,'',location.pathname+location.search);route();}
}
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  if(!Object.hasOwn(stories,link.hash.slice(1)))return;
  link.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    history.pushState({story:true},'',link.hash);
    route();
  });
});
window.addEventListener('popstate',route);
window.addEventListener('hashchange',route);
$('.close').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
route();
document.addEventListener('click',async e=>{
  const step=e.target.closest('.steps button');
  if(step){
    const group=step.parentElement;
    const buttons=[...group.children];
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===step));
    group.nextElementSibling.querySelectorAll('.stage').forEach((stage,i)=>stage.hidden=i!==buttons.indexOf(step));
  }
  const copy=e.target.closest('[data-copy]');
  if(!copy)return;
  const isEmail=copy.dataset.copy==='email';
  const value=isEmail?$('.address').textContent:location.href;
  try{
    await navigator.clipboard.writeText(value);
    if(isEmail){
      $('#feedback').textContent='Email copied';
      setTimeout(()=>$('#feedback').textContent='',1800);
    }else{
      copy.lastChild.nodeValue='Copied';
      setTimeout(()=>copy.lastChild.nodeValue='Copy link',1800);
    }
  }catch{window.prompt('Copy this '+(isEmail?'address':'link'),value)}
});
const journey = $('#about');
const chapters = [...journey.querySelectorAll('[role="tab"]')];
function selectChapter(tab, focus=false) {
  for (const item of chapters) {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  }
  if (focus) tab.focus({preventScroll:true});
}
function showChapter(tab) {
  selectChapter(tab,true);
  history.replaceState(null,'','#'+tab.getAttribute('aria-controls'));
}
chapters.forEach((tab,i)=>{
  tab.onclick=()=>showChapter(tab);
  tab.onkeydown=e=>{
    const n=chapters.length;
    const targets={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1};
    if(!Object.hasOwn(targets,e.key)) return;
    e.preventDefault();
    showChapter(chapters[targets[e.key]]);
  };
});
function chapterFromHash() {
  const tab = chapters.find(item=>item.getAttribute('aria-controls')===location.hash.slice(1));
  if (!tab) return;
  selectChapter(tab);
  journey.querySelector('.timeline').scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',chapterFromHash);
if (location.hash) window.addEventListener('load',chapterFromHash,{once:true});

// Only fixture metadata is compared. This demo never accepts deal documents.
const evidence = $('.evidence');
if (evidence) {
  const priorYear = $('#prior-year');
  function updateMemo() {
    const include = evidence.getAttribute('aria-expanded') === 'true';
    const period = $('#period').textContent;
    const reportPeriod = priorYear.checked ? 'Q4 2024' : period;
    $('#evidence-period').textContent = reportPeriod;
    $('#incomplete').hidden = include;
    $('#supported').hidden = !include || period !== reportPeriod;
    $('#outdated').hidden = !include || period === reportPeriod;
  }
  priorYear.addEventListener('change', updateMemo);
  evidence.addEventListener('click', () => {
    const include = evidence.getAttribute('aria-expanded') !== 'true';
    evidence.setAttribute('aria-expanded',String(include));
    evidence.querySelector('span').textContent = (include ? 'Exclude ' : 'Include ') + evidence.dataset.label.toLowerCase();
    $('#addendum').hidden = !include;
    priorYear.checked = false;
    updateMemo();
  });
}

// Each question is an illustration of work in progress.
const networkButtons = document.querySelectorAll('.network-switch button');
const views = document.querySelectorAll('.network-view');
networkButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    networkButtons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(index === i));
      views[i].hidden = index !== i;
    });
  });
});

// Only the requested figures are served. Full manuscripts stay off the site.
const viewer = $('#viewer');
const paperScroll = viewer.querySelector('.figure-scroll');
const paperImage = paperScroll.querySelector('img');
let scale = 1;
let shapeRatio = 1;
let pointer = null;
function zoom(target, center = true) {
  const {clientWidth:w, clientHeight:h} = paperScroll;
  if (!w || !h) return;
  const fractionX = (paperScroll.scrollLeft+w/2) / Math.max(w,paperImage.width);
  const fractionY = (paperScroll.scrollTop+h/2) / Math.max(h,paperImage.height);
  scale = Math.min(Math.max(target,1),8);
  paperImage.style.width = Math.floor(Math.min(w,h*shapeRatio)*scale)+'px';
  $('#shrink').disabled = scale===1;
  $('#grow').disabled = scale===8;
  paperScroll.classList.toggle('magnified',scale>1);
  paperScroll.scrollLeft = center ? fractionX*paperImage.width-w/2 : 0;
  paperScroll.scrollTop = center ? fractionY*paperImage.height-h/2 : 0;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('.workflow');
  if (!button) return;
  const src=button.querySelector('img');
  $('#view-title').textContent=button.dataset.title;
  shapeRatio=Number(src.getAttribute('width'))/Number(src.getAttribute('height'));
  paperImage.style.aspectRatio=String(shapeRatio);
  paperImage.alt=src.alt;
  paperImage.src=src.src;
  viewer.showModal();
  // On small screens open at a readable scale, starting at the first stage.
  const width=paperScroll.clientWidth;
  const readingWidth=button.dataset.figure==='news' ? 1010 : 1510;
  zoom(width<800 ? readingWidth/Math.min(width,paperScroll.clientHeight*shapeRatio) : 1,false);
  paperScroll.focus({preventScroll:true});
});
$('#grow').onclick=()=>zoom(scale*1.5);
$('#shrink').onclick=()=>zoom(scale/1.5);
$('#fit').onclick=()=>zoom(1,false);
$('.close-figure').onclick=()=>viewer.close();
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
viewer.addEventListener('keydown',event=>{
  if(event.key==='+'||event.key==='=') zoom(scale*1.5);
  if(event.key==='-') zoom(scale/1.5);
});
window.addEventListener('resize',()=>{ if(viewer.open) zoom(scale) });
paperImage.draggable=false;
paperScroll.onpointerdown=e=>{
  if (e.pointerType!=='mouse'||e.button!==0)return;
  pointer={x:e.clientX,y:e.clientY,left:paperScroll.scrollLeft,top:paperScroll.scrollTop};
  paperScroll.setPointerCapture(e.pointerId);
};
paperScroll.onpointermove=e=>{
  if(!pointer)return;
  paperScroll.scrollLeft=pointer.left+pointer.x-e.clientX;
  paperScroll.scrollTop=pointer.top+pointer.y-e.clientY;
};
paperScroll.onlostpointercapture=()=>{pointer=null};
paperScroll.ondblclick=()=>zoom(scale>1?1:2);
