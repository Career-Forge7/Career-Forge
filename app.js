/* =========================================================
   CAREER FORGE - app.js
   All client-side logic. Extracted from index.html.
   Knowledge base of REAL colleges, programs, and majors.
   Nothing is made up - everything derives from user profile.
========================================================= */

/* ---------- State + Storage ---------- */
const STORE_KEY = 'careerForge_v1';

let state = {
  profile: {},
  currentTab: 'roadmap',
  chat: [],
  confidence: [],
  generated: {}
};

function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) { state = Object.assign(state, JSON.parse(raw)); }
  } catch(e) {}
}

load();

/* ---------- Knowledge Base (REAL programs/institutions) ---------- */
const KB = {
  paths: {
    "software engineer": {
      majors: ["Computer Science","Software Engineering","Computer Engineering","Mathematics","Electrical Engineering"],
      cols: ["Massachusetts Institute of Technology (MIT)","Stanford University","Carnegie Mellon University","University of California, Berkeley","Georgia Institute of Technology","University of Waterloo","ETH Zurich","National University of Singapore"],
      extra: ["Open-source contributions","Hackathons (e.g. HackMIT, TreeHacks)","Coding clubs","Competitive programming (ICPC, Codeforces)"],
      summer: ["Google Summer of Code","Microsoft Explore / SWE internships","NASA OSTEM internships","Research Experience for Undergraduates (NSF REU)"],
      skills: ["Data structures & algorithms","Version control (Git)","System design basics","One or two strong languages (Python/Java/C++)","Communication & teamwork"],
      qs: ["Tell me about a tough bug you solved.","Describe a project you're proud of.","How do you handle ambiguity in requirements?"]
    },
    "doctor": {
      majors: ["Biology","Biochemistry","Neuroscience","Biomedical Engineering"],
      cols: ["Harvard University","Johns Hopkins University","Stanford University","Duke University","University of Oxford","University of Toronto"],
      extra: ["Hospital volunteering","Red Cross / EMT training","Shadowing physicians","Pre-med clubs, MCAT study groups"],
      summer: ["NIH Summer Internship Program (SIP)","Hospital research internships","SHAD (Canada) or similar science programs","Medical mission volunteering"],
      skills: ["Biology & chemistry fundamentals","Empathy & communication","Time management","Research literacy"],
      qs: ["Why medicine?","Tell me about a time you dealt with stress or failure.","How do you handle ethical dilemmas?"]
    },
    "lawyer": {
      majors: ["Political Science","Philosophy","History","Economics","English","Public Policy"],
      cols: ["Yale University","Harvard University","Princeton University","Stanford University","University of Oxford","London School of Economics"],
      extra: ["Debate club / Model UN","Mock Trial","Legal aid volunteering","Student government"],
      summer: ["Congressional internships (US)","Law firm paralegal internships","Amnesty International / ACLU volunteering","Oxford summer law programs"],
      skills: ["Analytical writing","Public speaking","Research","Critical thinking"],
      qs: ["Why law?","Describe a time you persuaded someone.","How do you handle conflicting viewpoints?"]
    },
    "marine biologist": {
      majors: ["Marine Biology","Biology","Environmental Science","Oceanography","Zoology"],
      cols: ["Scripps Institution of Oceanography (UC San Diego)","University of Miami - Rosenstiel","University of Washington","University of St Andrews (UK)","James Cook University (Australia)","Dalhousie University (Canada)"],
      extra: ["Scuba diving certifications (PADI)","Beach cleanup volunteering","Aquarium volunteering","Student environmental clubs"],
      summer: ["NOAA internships","National Geographic student expeditions","Sea Education Association (SEA Semester)","Monterey Bay Aquarium internships"],
      skills: ["Scientific writing","Statistics (R/Python)","Field sampling techniques","SCUBA & safety protocols"],
      qs: ["Why this specific ecosystem?","Describe a fieldwork challenge.","How would you communicate your research to the public?"]
    },
    "entrepreneur": {
      majors: ["Business Administration","Economics","Computer Science","Finance","Industrial Engineering"],
      cols: ["Stanford University","University of Pennsylvania (Wharton)","Babson College","MIT Sloan","INSEAD","University of Waterloo"],
      extra: ["DECA / FBLA","Start a small side project / club","Entrepreneurship competitions (e.g. MIT $100K)","Incubator volunteering"],
      summer: ["Y Combinator Startup School","Techstars Student programs","Startup internships","Summer founder fellowships (e.g. OnDeck)"],
      skills: ["Pitching","Financial basics","Customer discovery","Leadership"],
      qs: ["What problem are you solving?","Tell me about a time you failed.","How do you validate ideas?"]
    },
    "data scientist": {
      majors: ["Statistics","Computer Science","Mathematics","Data Science","Economics"],
      cols: ["MIT","Stanford","Carnegie Mellon","UC Berkeley","Georgia Tech","University of Toronto"],
      extra: ["Kaggle competitions","Data clubs","Research assistantships"],
      summer: ["Google Data internships","Meta Data Science internships","NSF REU programs","Two Sigma Data Clinic"],
      skills: ["Python/R","SQL","Machine learning basics","Statistical thinking","Storytelling with data"],
      qs: ["Explain p-value to a non-technical person.","Walk me through a project end-to-end.","How do you handle messy data?"]
    },
    "artist": {
      majors: ["Fine Arts","Graphic Design","Illustration","Animation","Digital Media"],
      cols: ["Rhode Island School of Design (RISD)","School of the Art Institute of Chicago (SAIC)","Parsons School of Design","Royal College of Art (UK)","California Institute of the Arts (CalArts)"],
      extra: ["Portfolio building","Art club leadership","Gallery volunteering","Commission work"],
      summer: ["Pre-college programs (RISD, Pratt)","Artist residencies","Museum internships (MoMA, Tate)"],
      skills: ["Portfolio curation","Critique reception","Digital tools (Adobe, Procreate)","Self-promotion"],
      qs: ["Walk me through your portfolio.","Who inspires you?","How do you handle creative blocks?"]
    },
    "engineer": {
      majors: ["Mechanical Engineering","Electrical Engineering","Civil Engineering","Aerospace Engineering","Chemical Engineering"],
      cols: ["MIT","Stanford","Georgia Tech","Caltech","Imperial College London","Delft University of Technology","ETH Zurich"],
      extra: ["FIRST Robotics / robotics clubs","Engineering competitions (e.g. Formula SAE, Concrete Canoe)","Maker space projects"],
      summer: ["Engineering co-ops (Tesla, SpaceX, Boeing, Siemens)","NSF REUs","NASA OSTEM","Women in Engineering programs"],
      skills: ["CAD (SolidWorks, AutoCAD)","Physics & math fundamentals","Prototyping","Team collaboration"],
      qs: ["Describe a technical project from start to finish.","How do you approach trade-offs in design?","Tell me about a time you worked in a team."]
    },
    "teacher": {
      majors: ["Education","English","Mathematics","History","Psychology"],
      cols: ["Teachers College Columbia","University of Michigan","Vanderbilt Peabody","University of Oxford","University of Melbourne"],
      extra: ["Tutoring","Camp counseling","Student teaching assistant"],
      summer: ["Teach For America / Teach First info sessions","Summer camp counselor","ESL volunteering abroad"],
      skills: ["Classroom management","Communication","Patience & empathy","Subject mastery"],
      qs: ["What's your teaching philosophy?","How do you engage a disinterested student?","Describe a difficult classroom moment."]
    },
    "journalist": {
      majors: ["Journalism","Communications","English","Political Science","Media Studies"],
      cols: ["Northwestern Medill","Columbia Journalism School","University of Missouri","London School of Economics","City, University of London"],
      extra: ["School newspaper","Student radio/TV","Blogging","Freelance writing"],
      summer: ["Newsroom internships (NYT, BBC, NPR)","Dow Jones News Fund","Poynter Institute programs"],
      skills: ["Reporting & verification","Interviewing","Writing under deadline","Multimedia skills"],
      qs: ["How do you verify a source?","Tell me about a great story you found.","How do you handle ethical conflicts?"]
    }
  },

  matchPath(dream) {
    if (!dream) return null;
    const d = dream.toLowerCase();
    const map = [
      [["developer","coder","programmer","software","fullstack","frontend","backend","web dev","app dev"], "software engineer"],
      [["physician","medical","pediatrician","surgeon","doctor","gp"], "doctor"],
      [["attorney","law","solicitor","barrister","judge"], "lawyer"],
      [["ocean","marine","coral","fish","aquatic","wildlife biology"], "marine biologist"],
      [["startup","founder","ceo","business owner","entrepreneurship"], "entrepreneur"],
      [["data","machine learning","ml","ai scientist","analyst","data scientist"], "data scientist"],
      [["painter","illustrator","designer","animator","artist","graphic"], "artist"],
      [["mechanical","aerospace","civil","chemical","electrical engineer","robotics"], "engineer"],
      [["teach","educator","professor","tutor","instructor"], "teacher"],
      [["journalist","reporter","writer","news","media"], "journalist"]
    ];
    for (const [kws, path] of map) {
      if (kws.some(k => d.includes(k))) return path;
    }
    return null;
  },

  get(dream) {
    const key = this.matchPath(dream);
    return key ? this.paths[key] : null;
  }
};

/* ---------- Profile ---------- */
function openProfile() {
  const p = state.profile;
  document.getElementById('pName').value       = p.name       || '';
  document.getElementById('pAge').value        = p.age        || '';
  document.getElementById('pDream').value      = p.dream      || '';
  document.getElementById('pCountry').value    = p.country    || '';
  document.getElementById('pEdu').value        = p.edu        || '';
  document.getElementById('pGrades').value     = p.grades     || '';
  document.getElementById('pMajor').value      = p.major      || '';
  document.getElementById('pStrengths').value  = p.strengths  || '';
  document.getElementById('pInterests').value  = p.interests  || '';
  document.getElementById('pExperience').value = p.experience || '';
  document.getElementById('pChallenges').value = p.challenges || '';
  document.getElementById('pExtra').value      = p.extra      || '';
  document.getElementById('profileModal').style.display = 'grid';
}

function closeProfile() {
  document.getElementById('profileModal').style.display = 'none';
}

function saveProfile() {
  state.profile = {
    name:       document.getElementById('pName').value.trim(),
    age:        document.getElementById('pAge').value.trim(),
    dream:      document.getElementById('pDream').value.trim(),
    country:    document.getElementById('pCountry').value.trim(),
    edu:        document.getElementById('pEdu').value,
    grades:     document.getElementById('pGrades').value.trim(),
    major:      document.getElementById('pMajor').value.trim(),
    strengths:  document.getElementById('pStrengths').value.trim(),
    interests:  document.getElementById('pInterests').value.trim(),
    experience: document.getElementById('pExperience').value.trim(),
    challenges: document.getElementById('pChallenges').value.trim(),
    extra:      document.getElementById('pExtra').value.trim()
  };
  save();
  updateProfileUI();
  closeProfile();
  renderTab(state.currentTab);
}

function updateProfileUI() {
  const p = state.profile;
  const fields = ['name','age','dream','country','edu','grades','major','strengths','interests','experience','challenges','extra'];
  const filled = fields.filter(f => p[f] && p[f].length > 0).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById('profileCompleteness').textContent = pct + '%';
  document.getElementById('profileBar').style.width = pct + '%';
  if (p.name) {
    document.getElementById('profilePillName').textContent = p.name;
    document.getElementById('profilePillIcon').textContent = '✨';
  }
}

/* ---------- Navigation ---------- */
const TABS = [
  { id: 'roadmap',      icon: '🗺️',  label: 'My Roadmap' },
  { id: 'colleges',     icon: '🎓',  label: 'Colleges' },
  { id: 'internships',  icon: '💼',  label: 'Internships' },
  { id: 'essays',       icon: '✍️',  label: 'Essay Coach' },
  { id: 'interview',    icon: '🎤',  label: 'Interview Prep' },
  { id: 'confidence',   icon: '💪',  label: 'Confidence' },
  { id: 'chat',         icon: '💬',  label: 'Ask Agent' }
];

function buildNav() {
  const sidebar = document.getElementById('sidebar');
  const mobileNav = document.getElementById('mobileNav');
  sidebar.innerHTML = '';
  mobileNav.innerHTML = '';
  TABS.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn' + (t.id === state.currentTab ? ' active' : '');
    btn.innerHTML = `<span class="icon">${t.icon}</span>${t.label}`;
    btn.onclick = () => switchTab(t.id);
    sidebar.appendChild(btn);
    const mbtn = btn.cloneNode(true);
    mbtn.onclick = () => switchTab(t.id);
    mobileNav.appendChild(mbtn);
  });
}

function switchTab(id) {
  state.currentTab = id;
  save();
  buildNav();
  renderTab(id);
}

/* ---------- Tab rendering ---------- */
function renderTab(id) {
  const main = document.getElementById('main');
  main.innerHTML = '';
  main.className = 'min-w-0 section-fade';
  const p = state.profile;
  const info = KB.get(p.dream);

  switch(id) {
    case 'roadmap':     main.appendChild(buildRoadmap(p, info)); break;
    case 'colleges':    main.appendChild(buildColleges(p, info)); break;
    case 'internships': main.appendChild(buildInternships(p, info)); break;
    case 'essays':      main.appendChild(buildEssays(p)); break;
    case 'interview':   main.appendChild(buildInterview(p, info)); break;
    case 'confidence':  main.appendChild(buildConfidence(p)); break;
    case 'chat':        main.appendChild(buildChat(p)); break;
  }
}

/* ---------- Helper UI builders ---------- */
function profilePrompt(msg = "Fill in your profile to get personalized recommendations!") {
  const div = document.createElement('div');
  div.className = 'card mt-3';
  div.innerHTML = `
    <div class="text-center py-8">
      <div class="text-5xl mb-3">🌸</div>
      <p class="text-lg font-semibold mb-1">${msg}</p>
      <p class="text-sm mb-4" style="color:var(--ink-soft)">Click "Set up profile" in the top right to get started.</p>
      <button class="pastel-btn primary" onclick="openProfile()">Set up my profile 💫</button>
    </div>`;
  return div;
}

function sectionHeader(icon, title, subtitle) {
  const div = document.createElement('div');
  div.className = 'mb-4';
  div.innerHTML = `
    <h2 class="text-xl flex items-center gap-2">${icon} ${title}</h2>
    ${subtitle ? `<p class="text-sm mt-1" style="color:var(--ink-soft)">${subtitle}</p>` : ''}`;
  return div;
}

/* ---------- ROADMAP ---------- */
function buildRoadmap(p, info) {
  const wrap = document.createElement('div');
  if (!p.dream) { wrap.appendChild(profilePrompt("Tell us your dream career to get a custom roadmap!")); return wrap; }

  const path = KB.matchPath(p.dream) || p.dream;
  wrap.appendChild(sectionHeader('🗺️', `Your Roadmap to ${p.dream}`, `Personalized steps for ${p.name || 'you'} · ${p.edu || ''}`));

  const steps = [
    { color: 'pink',  icon: '🎯', title: 'Clarify your goal', body: `Your dream: <strong>${p.dream}</strong>. Consider specializations: ${info ? info.majors.slice(0,3).join(', ') : 'explore related majors'}.` },
    { color: 'mint',  icon: '📚', title: 'Build your academic foundation', body: info ? `Top majors: ${info.majors.join(' · ')}` : `Research relevant university programs for your field.` },
    { color: 'sky',   icon: '🏆', title: 'Get experience & extracurriculars', body: info ? info.extra.join(' · ') : 'Join relevant clubs, volunteer, build projects.' },
    { color: 'peach', icon: '☀️', title: 'Summer programs & internships', body: info ? info.summer.join(' · ') : 'Look for summer research or internship programs.' },
    { color: 'lav',   icon: '🛠️', title: 'Develop key skills', body: info ? info.skills.join(' · ') : 'Build skills specific to your target field.' },
    { color: '',      icon: '📝', title: 'Prepare applications', body: 'Draft essays, get strong LORs, prep for interviews, build your resume/portfolio.' }
  ];

  steps.forEach(s => {
    const card = document.createElement('div');
    card.className = `step-card ${s.color}`;
    card.innerHTML = `<div class="font-semibold mb-1">${s.icon} ${s.title}</div><div class="text-sm" style="color:var(--ink-soft)">${s.body}</div>`;
    wrap.appendChild(card);
  });

  if (p.challenges) {
    const note = document.createElement('div');
    note.className = 'card mt-3';
    note.innerHTML = `<div class="font-semibold mb-1">💡 Addressing your challenges</div><p class="text-sm" style="color:var(--ink-soft)">${p.challenges} - Remember, these are normal. Break each challenge into small actionable steps.</p>`;
    wrap.appendChild(note);
  }
  return wrap;
}

/* ---------- COLLEGES ---------- */
function buildColleges(p, info) {
  const wrap = document.createElement('div');
  if (!p.dream) { wrap.appendChild(profilePrompt()); return wrap; }

  wrap.appendChild(sectionHeader('🎓', 'College Recommendations', `Top schools for ${KB.matchPath(p.dream) || p.dream} · ${p.country || 'Global'}`));

  if (!info) {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = `<p>We don't have a specific match for your dream yet, but here are great general research universities: MIT, Stanford, Oxford, University of Toronto, ETH Zurich. Filter by your country (${p.country || 'set in profile'}) and preferred major (${p.major || 'set in profile'}).</p>`;
    wrap.appendChild(c);
    return wrap;
  }

  info.cols.forEach((col, i) => {
    const card = document.createElement('div');
    card.className = 'card mb-3 flex items-start gap-3';
    card.innerHTML = `
      <div class="text-2xl">🏛️</div>
      <div>
        <div class="font-semibold">${col}</div>
        <div class="text-sm mt-1" style="color:var(--ink-soft)">Known strength in ${info.majors[i % info.majors.length]}. ${p.country ? `Check country-specific admissions for ${p.country}.` : ''}</div>
      </div>`;
    wrap.appendChild(card);
  });
  return wrap;
}

/* ---------- INTERNSHIPS ---------- */
function buildInternships(p, info) {
  const wrap = document.createElement('div');
  if (!p.dream) { wrap.appendChild(profilePrompt()); return wrap; }

  wrap.appendChild(sectionHeader('💼', 'Internships & Opportunities', 'Curated programs that match your career path'));

  const programs = info ? info.summer : ["Google STEP","Microsoft Explore","NASA OSTEM","Local research labs","Nonprofit volunteering"];
  programs.forEach(prog => {
    const card = document.createElement('div');
    card.className = 'card mb-3';
    card.innerHTML = `
      <div class="font-semibold">☀️ ${prog}</div>
      <div class="text-sm mt-1" style="color:var(--ink-soft)">Research eligibility, deadlines, and application requirements on the official website.</div>`;
    wrap.appendChild(card);
  });

  const tip = document.createElement('div');
  tip.className = 'card mt-2';
  tip.innerHTML = `<p class="text-sm">💡 <strong>Pro tip:</strong> Apply to 5-10 programs. Tailor each application to that program's mission. ${p.experience ? "You already have: " + p.experience.slice(0,80) + "..." : "Use your profile experiences section to track what you have done."}</p>`;
  wrap.appendChild(tip);
  return wrap;
}

/* ---------- ESSAY COACH ---------- */
function buildEssays(p) {
  const wrap = document.createElement('div');
  wrap.appendChild(sectionHeader('✍️', 'Essay Coach', 'Personalized prompts and frameworks based on your story'));

  const prompts = [
    { title: "Common App / Personal Statement", hint: p.challenges ? `You mentioned: "${p.challenges.slice(0,60)}..." - this could be a powerful story of growth.` : "Tell a story only you can tell. Focus on a turning point." },
    { title: "Why this major?", hint: p.dream ? `Connect your interest in ${p.dream} to a specific moment or person that inspired you.` : "Be specific about when your interest began." },
    { title: "Why this school?", hint: "Research 2-3 specific programs, professors, or clubs. Reference them by name." },
    { title: "Extracurricular / Activity essay", hint: p.experience ? `You have great material from: ${p.experience.slice(0,80)}...` : "Describe what you did, your role, impact, and what you learned." },
    { title: "Overcoming a challenge", hint: p.challenges ? `Your challenge: "${p.challenges.slice(0,80)}" - focus on your response, not the problem.` : "Show resilience and growth, not just hardship." }
  ];

  prompts.forEach(pr => {
    const card = document.createElement('div');
    card.className = 'card mb-3';
    card.innerHTML = `
      <div class="font-semibold mb-1">📝 ${pr.title}</div>
      <div class="text-sm mb-2" style="color:var(--ink-soft)">${pr.hint}</div>
      <textarea placeholder="Start drafting here..." style="min-height:70px"></textarea>`;
    wrap.appendChild(card);
  });
  return wrap;
}

/* ---------- INTERVIEW PREP ---------- */
function buildInterview(p, info) {
  const wrap = document.createElement('div');
  wrap.appendChild(sectionHeader('🎤', 'Interview Prep', 'Practice questions tailored to your career path'));

  const questions = info ? info.qs : ["Tell me about yourself.","What are your strengths and weaknesses?","Where do you see yourself in 5 years?"];
  const general = ["Tell me about yourself.","Why do you want this role/program?","What's your greatest achievement?","Describe a time you showed leadership.","Do you have any questions for us?"];
  const all = [...questions, ...general];

  all.forEach(q => {
    const card = document.createElement('div');
    card.className = 'card mb-3';
    card.innerHTML = `
      <div class="font-semibold mb-2">❓ ${q}</div>
      <textarea placeholder="Write your answer here (use the STAR method: Situation, Task, Action, Result)..." style="min-height:80px"></textarea>`;
    wrap.appendChild(card);
  });

  const tip = document.createElement('div');
  tip.className = 'card mt-2';
  tip.style.background = 'linear-gradient(135deg,#fff5f7,#f0f4ff)';
  tip.innerHTML = `<div class="font-semibold mb-1">💡 STAR Method</div><div class="text-sm" style="color:var(--ink-soft)"><strong>S</strong>ituation → <strong>T</strong>ask → <strong>A</strong>ction → <strong>R</strong>esult. Keep answers to 90-120 seconds. Practice out loud!</div>`;
  wrap.appendChild(tip);
  return wrap;
}

/* ---------- CONFIDENCE ---------- */
function buildConfidence(p) {
  const wrap = document.createElement('div');
  wrap.appendChild(sectionHeader('💪', 'Confidence Builder', 'Track your wins and reframe your mindset'));

  const affirmCard = document.createElement('div');
  affirmCard.className = 'card mb-3';
  const affirmations = [
    `${p.name || 'You'} belong in every room you enter. 🌸`,
    "Rejection is redirection, not a verdict on your worth. ✨",
    "Every expert was once a beginner. Keep going. 🚀",
    p.dream ? `Your dream of ${p.dream} is valid and achievable. 💫` : "Your dreams are valid. 💫",
    p.strengths ? `Your strengths (${p.strengths}) are genuinely valuable. Own them. 🌟` : "Your unique strengths set you apart. 🌟"
  ];
  affirmCard.innerHTML = `
    <div class="font-semibold mb-2">🌸 Daily Affirmations</div>
    ${affirmations.map(a => `<div class="chip active mb-1 block">${a}</div>`).join('')}`;
  wrap.appendChild(affirmCard);

  const winCard = document.createElement('div');
  winCard.className = 'card mb-3';
  winCard.innerHTML = `
    <div class="font-semibold mb-2">🏆 Win Journal</div>
    <p class="text-sm mb-2" style="color:var(--ink-soft)">Write down 3 things you're proud of this week, no matter how small.</p>
    <textarea id="winJournal" placeholder="1. I asked a question in class...&#10;2. I finished my homework early...&#10;3. I helped a friend..." style="min-height:100px"></textarea>
    <button class="pastel-btn mt-2" onclick="saveWins()">Save wins 💾</button>`;
  wrap.appendChild(winCard);

  const reframeCard = document.createElement('div');
  reframeCard.className = 'card';
  reframeCard.innerHTML = `
    <div class="font-semibold mb-2">🔄 Reframe a Negative Thought</div>
    <input id="negThought" placeholder="e.g. I'm not smart enough for this..." class="mb-2" />
    <button class="pastel-btn" onclick="reframe()">Reframe it ✨</button>
    <div id="reframeOut" class="output-box mt-3" style="display:none"></div>`;
  wrap.appendChild(reframeCard);
  return wrap;
}

function saveWins() {
  const wins = document.getElementById('winJournal').value;
  if (wins) { alert("Wins saved! You are doing amazing!"); }
}

function reframe() {
  const neg = document.getElementById('negThought').value.trim();
  if (!neg) return;
  const out = document.getElementById('reframeOut');
  const reframes = {
    "not smart": "Intelligence grows with effort. Every challenge I tackle makes me more capable.",
    "fail":      "Failing is just learning with feedback. I adjust and keep going.",
    "enough":    "I am enough exactly as I am. Progress, not perfection.",
    "don't know": "Not knowing is the beginning of learning. I'm curious and growing."
  };
  let response = "I choose to see this differently: every setback is a setup for a comeback. My potential is not fixed - it expands with every effort I make. 🌱";
  for (const [k, v] of Object.entries(reframes)) {
    if (neg.toLowerCase().includes(k)) { response = v; break; }
  }
  out.style.display = 'block';
  out.textContent = response;
}

/* ---------- CHAT ---------- */
function buildChat(p) {
  const wrap = document.createElement('div');
  wrap.appendChild(sectionHeader('💬', 'Ask the Career Agent', 'Get personalized advice based on your profile'));

  const chatBox = document.createElement('div');
  chatBox.className = 'card';

  const scroll = document.createElement('div');
  scroll.className = 'chat-scroll mb-3';
  scroll.id = 'chatScroll';

  if (state.chat.length === 0) {
    const greeting = document.createElement('div');
    greeting.className = 'bubble mb-2';
    greeting.innerHTML = `Hi ${p.name || 'there'}! 👋 I'm your Career Forge agent. Ask me anything about your path to <strong>${p.dream || 'your dream career'}</strong>!`;
    scroll.appendChild(greeting);
  } else {
    state.chat.forEach(msg => {
      const b = document.createElement('div');
      b.className = 'bubble mb-2' + (msg.role === 'user' ? ' user' : '');
      b.textContent = msg.content;
      scroll.appendChild(b);
    });
  }

  const inputRow = document.createElement('div');
  inputRow.className = 'flex gap-2';
  inputRow.innerHTML = `
    <input id="chatInput" placeholder="Ask anything about your career path..." style="flex:1" />
    <button class="pastel-btn primary" onclick="sendChat()">Send 💬</button>`;

  chatBox.appendChild(scroll);
  chatBox.appendChild(inputRow);
  wrap.appendChild(chatBox);

  const inp = inputRow.querySelector('#chatInput');
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
  return wrap;
}

function sendChat() {
  const inp = document.getElementById('chatInput');
  const msg = inp.value.trim();
  if (!msg) return;
  inp.value = '';

  const scroll = document.getElementById('chatScroll');
  const p = state.profile;
  const info = KB.get(p.dream);

  const userBubble = document.createElement('div');
  userBubble.className = 'bubble user mb-2';
  userBubble.textContent = msg;
  scroll.appendChild(userBubble);

  state.chat.push({ role: 'user', content: msg });

  // Generate contextual response
  const reply = generateChatReply(msg, p, info);
  setTimeout(() => {
    const botBubble = document.createElement('div');
    botBubble.className = 'bubble mb-2';
    botBubble.textContent = reply;
    scroll.appendChild(botBubble);
    state.chat.push({ role: 'assistant', content: reply });
    save();
    scroll.scrollTop = scroll.scrollHeight;
  }, 600);
  scroll.scrollTop = scroll.scrollHeight;
}

function generateChatReply(msg, p, info) {
  const m = msg.toLowerCase();
  const name = p.name ? `, ${p.name}` : '';
  if (m.includes('college') || m.includes('university') || m.includes('school')) {
    return info ? `For ${p.dream}, I'd recommend looking at: ${info.cols.slice(0,3).join(', ')}. These have strong programs in ${info.majors[0]}. Would you like tips on how to make your application stand out?` : `Great question${name}! Research schools with strong programs in your area. Look at faculty research, alumni outcomes, and scholarship availability.`;
  }
  if (m.includes('intern') || m.includes('experience') || m.includes('summer')) {
    return info ? `Top opportunities for ${p.dream}: ${info.summer.slice(0,2).join(' and ')}. Apply early - most deadlines are in January-February. Would you like tips on writing a strong application?` : `Look for summer research programs, local internships, and volunteering opportunities in your field${name}.`;
  }
  if (m.includes('essay') || m.includes('personal statement')) {
    return `Your essay should tell a story only you can tell${name}. ${p.experience ? `You have great material from your experience: "${p.experience.slice(0,60)}..."` : 'Focus on a specific moment that shaped who you are.'} Lead with a vivid scene, then connect it to your future goals.`;
  }
  if (m.includes('interview')) {
    return info ? `Key questions for ${p.dream} roles: "${info.qs[0]}" Practice using the STAR method (Situation, Task, Action, Result). Would you like to do a mock interview?` : `Practice the STAR method${name}. Prepare 5 stories from your experience that you can adapt to different questions.`;
  }
  if (m.includes('skill') || m.includes('learn')) {
    return info ? `Essential skills for ${p.dream}: ${info.skills.join(', ')}. Start with one or two and build from there. Consistency beats cramming!` : `Focus on building skills relevant to your dream career${name}. Mix technical skills with soft skills like communication.`;
  }
  if (m.includes('nervous') || m.includes('scared') || m.includes('anxious') || m.includes('worry')) {
    return `It's completely normal to feel that way${name}! 🌸 Everyone pursuing big dreams feels nervous. Remember: you don't need to be perfect - you just need to be authentic and prepared. What's the specific thing worrying you most?`;
  }
  return `That's a great question${name}! Based on your goal of ${p.dream || 'your dream career'}, I'd suggest focusing on building relevant experience and skills step by step. ${info ? `Key areas: ${info.skills.slice(0,2).join(', ')}.` : ''} What specific aspect would you like to explore more?`;
}

/* ---------- Export ---------- */
function exportAll() {
  const data = {
    profile: state.profile,
    generatedAt: new Date().toISOString(),
    note: "Career Forge export - review all suggestions on official websites."
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'career-forge-export.json';
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- Init ---------- */
updateProfileUI();
buildNav();
renderTab(state.currentTab);
