/* =====================================================================
   EDIT YOUR DETAILS HERE
   Change the values below and the whole site updates.
   Leave github or linkedin as "" to show the button as "coming soon".
   ===================================================================== */
const CONFIG = {
  phone: "7668214746",
  email: "bhardwajhimanshu7668@gmail.com",
  github: "https://github.com/Himanshubhardwa",
  linkedin: "https://www.linkedin.com/in/himanshu-bhardwaj7668",
  resumeFile: "Himanshu_Bhardwaj_Resume.pdf",
};

const PROFILE = [
  { label: "Name", value: "Himanshu Bhardwaj", icon: "user" },
  { label: "Current Qualification", value: "MCA (Pursuing)", icon: "cap" },
  { label: "University", value: "Vivekananda Global University", icon: "building" },
  { label: "Previous Qualification", value: "BCA – Data Science", icon: "book" },
  { label: "Previous College", value: "Parishkar College of Global Excellence", icon: "building" },
  { label: "Overall BCA CGPA", value: "8.3", icon: "star" },
  { label: "Primary Interests", value: "Data Science, ML and AI", icon: "spark" },
  { label: "Location", value: "Jaipur, Rajasthan, India", icon: "pin" },
];

const SKILLS = [
  { group: "Programming & Data", items: ["Python", "R", "SQL", "Excel", "Statistics"] },
  { group: "Machine Learning", items: ["Machine Learning", "Deep Learning (ANN, CNN)", "NLP", "Time Series"] },
  { group: "AI", items: ["Prompt Engineering", "Agentic AI", "LLM","ChatBot","API's"] },
  { group: "Data Collection", items: ["Web Scraping", "BeautifulSoup", "Requests"] },
  { group: "Visualisation", items: ["Power BI", "Excel"] },
  { group: "Web & Tools", items: ["HTML", "CSS", "GitHub", "Java Scripts"] },
];

const PROJECTS = [
  {
  title: "Healthcare & Patient Record Management System",
  metric: "95",
  metricLabel: "access management",
  task: "Developed a system to manage patients, appointments, prescriptions, pharmacy and billing.",
  action: "Built using Python, Streamlit and MySQL with role-based authentication and interactive dashboards.",
  result: "Integrated Admin, Doctor, Receptionist and Pharmacist modules for streamlined healthcare management.",
  tags: ["Python", "Streamlit", "MySQL", "Plotly", "Authentication", "CRUD"]
},
{
  title: "AI-Powered Chatbot",
  metric: "89",
  metricLabel: "conversational system",
  task: "Developed an AI chatbot to understand user queries and generate relevant responses.",
  action: "Implemented natural language processing and an interactive chat interface using Python.",
  result: "Created an interactive chatbot for automated, real-time user conversations.",
  tags: ["Python", "NLP", "Machine Learning", "AI", "HTML", "CSS", "JavaScript"]
},
  {
    title: "NLP Language Analysis",
    metric: 95, metricLabel: "test accuracy",
    task: "Developed an NLP-based system to detect and classify text languages.",
    action: "Built a Multinomial Naive Bayes model and integrated it with FastAPI using an HTML/CSS frontend.",
    result: "Achieved 98% training accuracy and 95% testing accuracy with real-time predictions.",
    tags: ["NLP", "Naive Bayes", "FastAPI", "HTML/CSS"],
  },
  {
    title: "Netflix Dataset Analysis",
    metric: 73, metricLabel: "model accuracy",
    task: "Analysed the Netflix dataset to identify content trends and distribution patterns.",
    action: "Performed data analysis and applied NLP using Multinomial Naive Bayes.",
    result: "Identified key insights: 70% of titles are movies, uploads peaked in 2018 and 31% of content comes from the US.",
    tags: ["Data Analysis", "NLP", "Python"],
  },
  {
    title: "Credit Card Fraud Detection",
    metric: 94, metricLabel: "recall",
    task: "Developed a credit card fraud detection system for imbalanced data.",
    action: "Applied Logistic Regression with a 0.2 threshold to improve recall.",
    result: "Achieved 94% recall, detecting most fraud cases with acceptable false positives.",
    tags: ["Logistic Regression", "Imbalanced Data", "Python"],
  },
  {
    title: "Disease Prediction (End-to-End)",
    metric: 76, metricLabel: "accuracy",
    task: "Developed an end-to-end machine learning system to predict diseases based on user symptoms.",
    action: "Collected and preprocessed a medical dataset, performed feature selection, trained multiple ML models (XGBoost / Random Forest) and built a user-friendly interface in Python.",
    result: "Achieved 76% accuracy and created a system that can assist users in early diagnosis and awareness.",
    tags: ["XGBoost", "Random Forest", "Feature Selection"],
  },
];

const INTERESTS = [
  { name: "Data Science", skills: ["Python", "SQL", "Excel", "Statistics", "Power BI", "Web Scraping"], projects: ["Netflix Dataset Analysis", "Credit Card Fraud Detection"] },
  { name: "Machine Learning", skills: ["Machine Learning", "Time Series", "Statistics", "Python"], projects: ["Credit Card Fraud Detection", "Disease Prediction (End-to-End)"] },
  { name: "Artificial Intelligence", skills: ["Deep Learning (ANN, CNN)", "NLP", "Prompt Engineering"], projects: ["NLP Language Analysis", "Netflix Dataset Analysis"] },
  { name : "Data Management", skills :["MySQL", "SQL", "Joins", "CTE", "Window Functions", "Database Normalization"], projects:["Healthcare Management System"]},
  { name : "Web & Application Development", skills :["Python", "FastAPI", "Flask", "Django", "Streamlit", "HTML", "CSS", "JavaScript"], projects:["AI Resume Screening System", "Healthcare Management System"]}
];

const CERTIFICATIONS = [
  ["Data Analytics", "Creatik AI"],
  ["Data Analyst", "Deloitte"],
  ["Data Analyst", "Quantium"],
  ["Data Science and Data Analytics", "MainCrafts Technology"],
  ["Data Analysis in Python", "Coursera"],
  ["Introduction to SQL", "Simplilearn"],
  ["Python for Data Science", "Infosys"],
  ["Python (Basic)", "HackerRank"],
  ["Red Hat Training", "Red Hat"],
  ["cloud Foundation", "AWS"]
];

/* ===================== Nothing below needs editing ===================== */
document.documentElement.classList.add("js");

const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 3 9 3 12 0v-5"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-4h4v4"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2Z"/><path d="M4 21V5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8Z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
};
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const chips = (items) => `<ul class="chips">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

/* ---- Contact details ---- */
function setLink(selector, url, label) {
  $$(selector).forEach((el) => {
    if (url) { el.href = url; return; }
    el.removeAttribute("href");
    el.setAttribute("aria-disabled", "true");
    el.textContent = `${label} (coming soon)`;
  });
}
$$("[data-phone]").forEach((el) => (el.href = `tel:${CONFIG.phone.replace(/\s+/g, "")}`));
$$("[data-phone-text]").forEach((el) => (el.textContent = CONFIG.phone));
$$("[data-email]").forEach((el) => (el.href = `mailto:${CONFIG.email}`));
$$("[data-email-text]").forEach((el) => (el.textContent = CONFIG.email));
setLink("[data-github]", CONFIG.github, "GitHub");
setLink("[data-linkedin]", CONFIG.linkedin, "LinkedIn");
setLink("[data-resume]", CONFIG.resumeFile, "Resume");

/* ---- Dashboard cards ---- */
$("#dashCards").innerHTML = PROFILE.map((p) => `
  <div class="dash-card reveal">
    <span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[p.icon]}</svg></span>
    <small>${p.label}</small><strong>${p.value}</strong>
  </div>`).join("");

/* ---- Interest tabs ---- */
const tabsEl = $("#interestTabs");
const outEl = $("#interestOut");
function showInterest(index) {
  const it = INTERESTS[index];
  $$("button", tabsEl).forEach((b, i) => b.setAttribute("aria-selected", String(i === index)));
  outEl.innerHTML = `<h4>Related skills</h4>${chips(it.skills)}<h4>Related projects</h4>${chips(it.projects)}`;
}
tabsEl.innerHTML = INTERESTS.map((it, i) => `<button type="button" role="tab" data-i="${i}">${it.name}</button>`).join("");
tabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) showInterest(Number(btn.dataset.i));
});
showInterest(0);

/* ---- Project result bars ---- */
$("#metricBars").innerHTML = PROJECTS.map((p) => `
  <div class="bar-row">
    <div class="bar-top"><span>${p.title}</span><span>${p.metric}%</span></div>
    <small>${p.metricLabel}</small>
    <div class="bar-track"><div class="bar-fill" data-w="${p.metric}"></div></div>
  </div>`).join("");

/* ---- Skills, projects, certifications ---- */
$("#skillGrid").innerHTML = SKILLS.map((s) => `<div class="card reveal"><h3>${s.group}</h3>${chips(s.items)}</div>`).join("");

$("#projectGrid").innerHTML = PROJECTS.map((p, i) => `
  <article class="project reveal">
    <div class="project-top">
      <span class="project-num">0${i + 1}</span>
      <div class="project-metric"><strong>${p.metric}%</strong><span>${p.metricLabel}</span></div>
    </div>
    <h3>${p.title}</h3>
    <ul class="tar">
      <li><b>Task</b>${p.task}</li>
      <li><b>Action</b>${p.action}</li>
      <li><b>Result</b>${p.result}</li>
    </ul>
    ${chips(p.tags)}
  </article>`).join("");

$("#certList").innerHTML = CERTIFICATIONS.map(([name, by]) => `<li>${name}<span>${by}</span></li>`).join("");

$("#year").textContent = new Date().getFullYear();

/* ---- Mobile menu ---- */
const navToggle = $("#navToggle");
const nav = $("#siteNav");
function closeNav() {
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeNav(); });

/* ---- Scroll effects: reveal, charts, active menu item ---- */
function animateCharts(root) {
  $$(".bar-fill", root).forEach((b) => (b.style.width = `${b.dataset.w}%`));
  const ring = $("#cgpaRing", root);
  if (ring) ring.style.strokeDashoffset = String(326.7 * (1 - 8.3 / 10));
}
if ("IntersectionObserver" in window) {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      animateCharts(en.target);
      revealObs.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => revealObs.observe(el));

  const links = $$('.site-nav a[href^="#"]');
  const navObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => navObs.observe(s));
} else {
  $$(".reveal").forEach((el) => el.classList.add("in"));
  animateCharts(document);
}


/* Adds WhatsApp and light/dark buttons to the right of the hamburger.
   Load after script.js. Nothing else on the site is edited. */
(function () {
  const row = document.querySelector(".nav-row");
  if (!row) return;
  const root = document.documentElement;

  // 10-digit Indian number from CONFIG, with country code 91
  const digits = (typeof CONFIG !== "undefined" ? CONFIG.phone : "7668214746").replace(/\D/g, "");
  const wa = digits.length === 10 ? "91" + digits : digits;

  const style = document.createElement("style");
  style.textContent = `
    .nav-row > .brand { margin-right: auto; }
    .nav-tools { display: flex; gap: 8px; order: 10; margin-left: 12px; flex: none; }
    .nav-tools > * { width: 38px; height: 38px; padding: 0; display: grid; place-items: center;
      border-radius: 50%; border: 1px solid rgba(128,128,128,.4); background: transparent;
      color: inherit; cursor: pointer; }
    .nav-tools svg { width: 20px; height: 20px; fill: none; stroke: currentColor;
      stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
    .nav-tools .wa { background: #25d366; border-color: #25d366; color: #fff; }
    /* Flips the site's colours, keeping the same hues */
    html.theme-flip { filter: invert(1) hue-rotate(180deg); }
    html.theme-flip .wa, html.theme-flip img { filter: invert(1) hue-rotate(180deg); }
  `;
  document.head.appendChild(style);

  const tools = document.createElement("div");
  tools.className = "nav-tools";
  tools.innerHTML = `
    <a class="wa" href="https://wa.me/${wa}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6Z"/><path d="M9 8.5c0 3.5 3 6.5 6.500 6.500l1-1.500-2.200-1-1 1c-1.200-.5-2.300-1.600-2.800-2.800l1-1-1-2.200Z"/></svg>
    </a>
    <button type="button" class="theme-btn"></button>`;
  row.appendChild(tools);

  // Work out whether the original design is dark or light
  const bg = [document.body, root].map((el) => getComputedStyle(el).backgroundColor)
    .find((c) => c !== "rgba(0, 0, 0, 0)" && c !== "transparent") || "rgb(255,255,255)";
  const [r, g, b] = bg.match(/\d+(\.\d+)?/g).map(Number);
  const baseDark = 0.299 * r + 0.587 * g + 0.114 * b < 128;

  const sun = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>';
  const moon = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/></svg>';
  const btn = tools.querySelector(".theme-btn");

  function apply(dark) {
    root.classList.toggle("theme-flip", dark !== baseDark);
    btn.innerHTML = dark ? sun : moon;
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  let dark = saved ? saved === "dark" : baseDark;
  apply(dark);
  btn.addEventListener("click", () => {
    dark = !dark;
    apply(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });
})();