// Duplicate the battle cards once so the horizontal ticker can loop without a visible end.
document.addEventListener('DOMContentLoaded', () => {
    const battleTrack = document.getElementById('otherBattlesTrack');
    if (!battleTrack || battleTrack.dataset.loopReady) return;
    const originalCards = Array.from(battleTrack.children);
    originalCards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
        battleTrack.appendChild(clone);
    });
    battleTrack.dataset.loopReady = 'true';
});

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadMindMap('fr');
    renderVideos();
    initScoreOscillation();
    renderTopperShowcase();
    initSelectionsGraph();
    initBattleArena();
    initMobileNav();
});

/* Mobile Navigation Drawer Controller */
function toggleMobileNav() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu && navMenu.classList.contains('active')) {
        closeMobileNav();
    } else {
        openMobileNav();
    }
}

function openMobileNav() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.getElementById('navHamburger');
    const backdrop = document.getElementById('navBackdrop');
    if (navMenu) navMenu.classList.add('active');
    if (hamburger) {
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
    }
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.getElementById('navHamburger');
    const backdrop = document.getElementById('navBackdrop');
    if (navMenu) navMenu.classList.remove('active');
    if (hamburger) {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    }
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
}

function initMobileNav() {
    document.querySelectorAll('.nav-menu .nav-link').forEach(link => {
        link.addEventListener('click', () => closeMobileNav());
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileNav();
            const trigger = document.getElementById('navHamburger');
            if (trigger && window.matchMedia('(max-width: 1460px)').matches) trigger.focus();
        }
    });
    // Never leave the page scroll-locked if the viewport grows back to desktop width.
    window.addEventListener('resize', () => {
        if (window.matchMedia('(min-width: 1461px)').matches) closeMobileNav();
    }, { passive: true });
}

/* Theme Toggle */
function initTheme() {
    const themeBtn = document.getElementById('themeBtn');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('civora-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') html.setAttribute('data-theme', savedTheme);
    themeBtn.textContent = html.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('civora-theme', next);
        themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
}

/* Score Counter Dynamic Live Pulse */
function initScoreOscillation() {
    const scoreElem = document.getElementById('dynamicScoreCounter');
    if (!scoreElem) return;
    let toggle = false;
    setInterval(() => {
        toggle = !toggle;
        scoreElem.style.opacity = '0.5';
        setTimeout(() => {
            scoreElem.textContent = toggle ? '8.2' : '8.0';
            scoreElem.style.opacity = '1';
        }, 200);
    }, 3500);
}

/* ₹99 Book Unlock Feature */
let isBooksUnlocked = false;
function triggerUnlockAll() {
    isBooksUnlocked = true;
    document.querySelectorAll('.book-card').forEach(card => {
        card.classList.add('unlocked');
        card.querySelector('.book-status-tag').textContent = "✓ Unlocked";
    });
    document.getElementById('bannerLockIcon').textContent = "🔓";
    const unlockBtn = document.getElementById('unlockAllBtn');
    unlockBtn.innerHTML = "✓ Books Unlocked (Lifetime Pass)";
    unlockBtn.classList.remove('btn-primary', 'btn-pulse-glow');
    unlockBtn.classList.add('btn-success');
    const navBtn = document.getElementById('navUnlockBtn');
    if (navBtn) {
        navBtn.innerHTML = "✓ Books Unlocked";
        navBtn.classList.remove('btn-primary', 'btn-pulse-glow');
        navBtn.classList.add('btn-success');
    }
    document.getElementById('unlockModal').classList.add('active');
}
function closeUnlockModal() {
    document.getElementById('unlockModal').classList.remove('active');
    document.getElementById('books').scrollIntoView({ behavior: 'smooth' });
}

/* ==========================================================
   1v1 ASPIRANT BATTLE ARENA & PREMIUM UNLOCK ENGINE
   ========================================================== */
let isBattlePremiumActive = false;
let battleTimerInterval = null;
let battleTimeLeft = 12;
let currentQuestionIdx = 0;
let p1ScoreVal = 3;
let p2ScoreVal = 2;
let oppAnswerTimeout = null;

const battleQuestions = [
    {
        subject: "GS-II POLITY • ARTICLE 368 CONSTITUTIONAL AMENDMENT",
        question: "Under Article 368 of the Constitution of India, which one of the following Constitutional Amendment Bills requires ratification by the legislatures of not less than one-half of the States before Presidential assent?",
        options: [
            "Any amendment altering Fundamental Rights guaranteed under Part III",
            "Any amendment altering representation of States in Parliament (Fourth Schedule)",
            "Any amendment creating a new State or altering State boundaries under Article 3",
            "Any amendment prescribing official languages for Union administration purposes"
        ],
        correct: 1,
        reasoning: "Under Article 368(2) proviso, provisions relating to Chapter IV of Part V, Chapter V of Part VI, Chapter I of Part XI, any Lists in the Seventh Schedule, or the <strong>representation of States in Parliament</strong> require ratification by not less than one-half of the State legislatures by simple majority. Alteration of boundaries under Article 3 is done by ordinary Parliamentary legislation, not Article 368."
    },
    {
        subject: "GS-II POLITY • EMERGENCY PROVISIONS",
        question: "Which Constitutional Amendment Act substituted the phrase 'Armed Rebellion' for 'Internal Disturbance' as a ground for proclaiming National Emergency under Article 352?",
        options: [
            "38th Constitutional Amendment Act, 1975",
            "42nd Constitutional Amendment Act, 1976",
            "44th Constitutional Amendment Act, 1978",
            "52nd Constitutional Amendment Act, 1985"
        ],
        correct: 2,
        reasoning: "The <strong>44th Constitutional Amendment Act, 1978</strong> substituted 'Armed Rebellion' in place of 'Internal Disturbance' in Article 352 to prevent misuse of emergency powers, and made written recommendation of the Union Cabinet mandatory."
    },
    {
        subject: "GS-III ECONOMY • MONETARY POLICY",
        question: "With reference to the Monetary Policy Committee (MPC) of RBI, which of the following statements is/are correct?<br/>1. It has six members with three appointed by Central Govt.<br/>2. The Governor of RBI has a second or casting vote in case of a tie.<br/>3. Decisions are taken by consensus only.",
        options: [
            "1 only",
            "1 and 2 only",
            "2 and 3 only",
            "1, 2 and 3"
        ],
        correct: 1,
        reasoning: "Under Section 45ZB of RBI Act, MPC consists of 6 members (3 from RBI, 3 appointed by Central Govt). Decisions are by majority vote (not consensus). The Governor presides and exercises a casting vote in case of tie. Hence, statements 1 and 2 are correct."
    }
];

const challengerProfiles = [
    { name: "Priya Nair", cadre: "AIR Pace #12 • Kerala", elo: "⭐ 2,145 ELO", streak: "⚡ 4-Match Streak", avatar: "👩‍💼" },
    { name: "Devendra Singhania", cadre: "AIR Pace #9 • Rajasthan", elo: "⭐ 2,192 ELO", streak: "🔥 7-Match Streak", avatar: "👨‍🎓" },
    { name: "Ananya Deshmukh", cadre: "AIR Pace #18 • Maharashtra", elo: "⭐ 2,110 ELO", streak: "⚡ 3-Match Streak", avatar: "👩‍🎓" },
    { name: "Vikramaditya Bose", cadre: "AIR Pace #7 • West Bengal", elo: "⭐ 2,220 ELO", streak: "🔥 8-Match Streak", avatar: "👨‍💻" }
];

function initBattleArena() {
    startBattleTimer();
}

function openBattlePremiumModal() {
    document.getElementById('battlePremiumModal').classList.add('active');
}

function closeBattlePremiumModal() {
    document.getElementById('battlePremiumModal').classList.remove('active');
}

function activatePremiumBattle() {
    isBattlePremiumActive = true;
    const battleSection = document.getElementById('battle');
    if (battleSection) {
        battleSection.classList.add('unlocked');
    }
    const tag = document.getElementById('battlePremiumTag');
    if (tag) tag.textContent = "👑 Premium Cadre Active";
    closeBattlePremiumModal();
    resetBattleRound();
    if (battleSection) {
        battleSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleBattleLockState() {
    const battleSection = document.getElementById('battle');
    if (battleSection) {
        battleSection.classList.toggle('unlocked');
        const isNowUnlocked = battleSection.classList.contains('unlocked');
        const toggleBtn = document.getElementById('toggleLockBtn');
        if (toggleBtn) {
            toggleBtn.innerHTML = isNowUnlocked ? "🔒 Preview Locked State" : "🔓 Preview Unlocked Arena";
        }
    }
}

function startBattleTimer() {
    clearInterval(battleTimerInterval);
    battleTimeLeft = 12;
    updateTimerDisplay();
    simulateOpponentResponse();

    battleTimerInterval = setInterval(() => {
        battleTimeLeft--;
        updateTimerDisplay();
        if (battleTimeLeft <= 0) {
            clearInterval(battleTimerInterval);
            autoTimeoutBattle();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const num = document.getElementById('battleTimerNum');
    const circle = document.getElementById('timerProgressCircle');
    if (num) num.textContent = battleTimeLeft;
    if (circle) {
        const total = 119.38;
        const offset = total - (battleTimeLeft / 15) * total;
        circle.style.strokeDashoffset = offset;
        if (battleTimeLeft <= 4) {
            circle.style.stroke = '#dc2626';
        } else {
            circle.style.stroke = 'var(--primary)';
        }
    }
}

function simulateOpponentResponse() {
    clearTimeout(oppAnswerTimeout);
    const badge = document.getElementById('oppActionBadge');
    if (badge) {
        badge.textContent = "⏳ Opponent is contemplating...";
        badge.style.color = "var(--on-surface-variant)";
    }

    const delay = 3200 + Math.random() * 2500;
    oppAnswerTimeout = setTimeout(() => {
        const badge = document.getElementById('oppActionBadge');
        if (badge) {
            badge.innerHTML = "⚡ Opponent locked in answer!";
            badge.style.color = "#4f46e5";
        }
    }, delay);
}

function handleBattleOption(idx) {
    clearInterval(battleTimerInterval);
    clearTimeout(oppAnswerTimeout);

    const q = battleQuestions[currentQuestionIdx];
    const buttons = document.querySelectorAll('.battle-option');
    buttons.forEach(btn => btn.style.pointerEvents = 'none');

    if (idx === q.correct) {
        buttons[idx].classList.add('correct');
        p1ScoreVal++;
        document.getElementById('p1Score').textContent = p1ScoreVal;
        const p1Bar = document.getElementById('p1b' + (p1ScoreVal <= 5 ? p1ScoreVal : 5));
        if (p1Bar) p1Bar.classList.add('won');

        const fbBadge = document.getElementById('feedbackBadge');
        fbBadge.textContent = "✓ AI ARBITER GROUNDING: CORRECT (OPTION " + String.fromCharCode(65 + idx) + ")";
        fbBadge.style.color = "#16a34a";
    } else {
        buttons[idx].classList.add('wrong');
        buttons[q.correct].classList.add('correct');

        const fbBadge = document.getElementById('feedbackBadge');
        fbBadge.textContent = "✗ AI ARBITER GROUNDING: INCORRECT (CORRECT IS OPTION " + String.fromCharCode(65 + q.correct) + ")";
        fbBadge.style.color = "#dc2626";
    }

    // Opponent score logic
    const oppCorrect = Math.random() > 0.35;
    if (oppCorrect && p2ScoreVal < 5) {
        p2ScoreVal++;
        document.getElementById('p2Score').textContent = p2ScoreVal;
        const p2Bar = document.getElementById('p2b' + p2ScoreVal);
        if (p2Bar) p2Bar.classList.add('won');
    }

    const badge = document.getElementById('oppActionBadge');
    if (badge) {
        badge.innerHTML = oppCorrect ? "✓ Opponent answered correctly" : "✗ Opponent answered incorrectly";
        badge.style.color = oppCorrect ? "#16a34a" : "#dc2626";
    }

    const reasoning = document.getElementById('feedbackReasoning');
    if (reasoning) reasoning.innerHTML = q.reasoning;

    const feedback = document.getElementById('battleAiFeedback');
    if (feedback) feedback.style.display = 'block';
    const otherBattles = document.getElementById('otherBattlesPanel');
    if (otherBattles) {
        otherBattles.classList.remove('battle-feed-highlight');
        void otherBattles.offsetWidth;
        otherBattles.classList.add('battle-feed-highlight');
        window.setTimeout(() => otherBattles.classList.remove('battle-feed-highlight'), 900);
    }
}

function autoTimeoutBattle() {
    const q = battleQuestions[currentQuestionIdx];
    const buttons = document.querySelectorAll('.battle-option');
    buttons.forEach(btn => btn.style.pointerEvents = 'none');
    buttons[q.correct].classList.add('correct');

    const fbBadge = document.getElementById('feedbackBadge');
    if (fbBadge) {
        fbBadge.textContent = "⏱️ TIME'S UP! (CORRECT IS OPTION " + String.fromCharCode(65 + q.correct) + ")";
        fbBadge.style.color = "#ea580c";
    }
    const reasoning = document.getElementById('feedbackReasoning');
    if (reasoning) reasoning.innerHTML = q.reasoning;

    const feedback = document.getElementById('battleAiFeedback');
    if (feedback) feedback.style.display = 'block';
}

function loadNextBattleQuestion() {
    currentQuestionIdx = (currentQuestionIdx + 1) % battleQuestions.length;
    const q = battleQuestions[currentQuestionIdx];

    const roundNumElem = document.getElementById('battleRoundNum');
    if (roundNumElem) roundNumElem.textContent = (currentQuestionIdx + 1);

    document.getElementById('questionSubjectTag').textContent = q.subject;
    document.getElementById('battleQuestionText').innerHTML = q.question;

    const buttons = document.querySelectorAll('.battle-option');
    buttons.forEach((btn, i) => {
        btn.className = 'battle-option';
        btn.style.pointerEvents = 'auto';
        const label = document.getElementById('optLabel' + i);
        if (label) label.innerHTML = q.options[i];
    });

    const feedback = document.getElementById('battleAiFeedback');
    if (feedback) feedback.style.display = 'none';

    startBattleTimer();
}

function findNewChallenger() {
    clearInterval(battleTimerInterval);
    clearTimeout(oppAnswerTimeout);

    const oppName = document.getElementById('oppName');
    const oppCadre = document.getElementById('oppCadre');
    const oppBadge = document.getElementById('oppActionBadge');

    if (oppName) oppName.textContent = "Matchmaking...";
    if (oppCadre) oppCadre.textContent = "Scanning All-India Cadre...";
    if (oppBadge) oppBadge.textContent = "🔍 Pinging nearest server node...";

    setTimeout(() => {
        const randomProfile = challengerProfiles[Math.floor(Math.random() * challengerProfiles.length)];
        if (oppName) oppName.textContent = randomProfile.name;
        if (oppCadre) oppCadre.textContent = randomProfile.cadre;
        const eloElem = document.getElementById('oppElo');
        if (eloElem) eloElem.textContent = randomProfile.elo;
        const streakElem = document.getElementById('oppStreak');
        if (streakElem) streakElem.textContent = randomProfile.streak;
        const avatarElem = document.getElementById('oppAvatar');
        if (avatarElem) avatarElem.textContent = randomProfile.avatar;

        resetBattleRound();
    }, 800);
}

function resetBattleRound() {
    loadNextBattleQuestion();
}

/* ==========================================================
   FAQ ACCORDION & CATEGORY FILTERING ENGINE
   ========================================================== */
function toggleFaq(questionElem) {
    const item = questionElem.closest('.faq-item');
    const isActive = item.classList.contains('active');
    const icon = item.querySelector('.faq-toggle-icon');

    // Close all items
    document.querySelectorAll('.faq-item').forEach(it => {
        it.classList.remove('active');
        const ic = it.querySelector('.faq-toggle-icon');
        if (ic) ic.textContent = '+';
        const q = it.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
    });

    // If wasn't active, open it
    if (!isActive) {
        item.classList.add('active');
        if (icon) icon.textContent = '−';
        questionElem.setAttribute('aria-expanded', 'true');
    }
}

function filterFaq(category, event) {
    document.querySelectorAll('.faq-tab').forEach(tab => tab.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }

    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (category === 'all' || cat === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}


/* Mind Map Engine with SVG Synapse Connecting Lines */
const mindMaps = {
    fr: {
        root: "Fundamental Rights (Part III) vs DPSP (Part IV)",
        branches: [
            { title: "Judicial Doctrine", items: ["• Champakam Dorairajan (1951)", "• Golaknath Basic Rights (1967)", "• Minerva Mills Harmonious Balance"] },
            { title: "Constitutional Hub", items: ["• Art 31C Immunity", "• Art 39(b) Resource distribution", "• Art 39(c) Wealth concentration"] },
            { title: "Mains Formula", items: ["• DPSP = Goals of state", "• FR = Sacred means", "• Neither subordinates the other"] }
        ]
    },
    monetary: {
        root: "RBI Monetary Policy Transmission & Inflation",
        branches: [
            { title: "Instruments", items: ["• Repo / Reverse Repo", "• Marginal Standing Facility (MSF)", "• Standing Deposit Facility (SDF)"] },
            { title: "Transmission Lag", items: ["• External Benchmark Lending (EBLR)", "• High NPAs blunting transmission", "• Shadow Banking (NBFCs) drag"] },
            { title: "Target Frame", items: ["• 4% ± 2% CPI Mandate", "• Section 45ZB of RBI Act", "• Urjit Patel Committee Roots"] }
        ]
    },
    climate: {
        root: "El Niño, Southern Oscillation (ENSO) & Monsoons",
        branches: [
            { title: "Atmospheric Nexus", items: ["• Pacific Walker Circulation", "• Trade wind slackening", "• Warm water pooling off Peru"] },
            { title: "Impact on India", items: ["• Southwest Monsoon deficit", "• Kharif paddy output contraction", "• Food inflation pressure (CPI)"] },
            { title: "Mitigation Shield", items: ["• PM Fasal Bima Yojana", "• Micro-irrigation per drop more crop", "• Drought-resilient millet shifting"] }
        ]
    },
    ethics: {
        root: "Deontology vs. Utilitarianism in Governance",
        branches: [
            { title: "Kantian Deontology", items: ["• Categorical Imperative", "• Duty for duty's sake", "• Never treat humans as mere means"] },
            { title: "Bentham Utilitarianism", items: ["• Greatest good for greatest number", "• Cost-benefit analysis", "• Vulnerability of minorities"] },
            { title: "Public DM Synthesis", items: ["• Constitutional Morality priority", "• Nolan 7 Principles filter", "• Compassion for weakest (Gandhian)"] }
        ]
    }
};

function loadMindMap(key, ev) {
    document.querySelectorAll('.topic-item').forEach(item => item.classList.remove('active'));
    const activeItem = ev ? ev.currentTarget : document.querySelector('.topic-item');
    if (activeItem) activeItem.classList.add('active');

    const data = mindMaps[key];
    const tree = document.getElementById('mindmapTree');
    tree.innerHTML = `
        <div class="root-node">🌐 ${data.root}</div>
        <svg class="synapse-svg" viewBox="0 0 600 45" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <!-- All branches originate from the exact horizontal centre of the topic/root card -->
          <path d="M 300 0 C 300 22, 100 22, 100 45" class="synapse-line" />
          <path d="M 300 0 C 300 18, 300 28, 300 45" class="synapse-line" />
          <path d="M 300 0 C 300 22, 500 22, 500 45" class="synapse-line" />
        </svg>
        <div class="branches-grid">
          ${data.branches.map(b => `
            <div class="branch-card">
              <h5>${b.title}</h5>
              <ul>${b.items.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      `;
}

/* 30 YouTube Videos Generator (15 in Row 1, 15 in Row 2) */
function renderVideos() {
    const v1 = [
        "GS-2 Polity: Complete 15-Year PYQ Deconstruction",
        "Economic Survey & Budget 2024: 50 Core MCQs",
        "Ethics Case Studies: 7-Step LBSNAA Framework",
        "Geography: Plate Tectonics & El Niño Animation",
        "Modern History: Tribal Revolts in 30 Minutes",
        "CSAT Logical Deduction: 90% Accuracy Tricks",
        "Art & Culture: Temple Architecture Visual Map",
        "Environment: 5 UN Environmental Conventions",
        "Science & Tech: Quantum Computing & Semiconductors",
        "Governance: Citizen's Charters & RTI Dilution",
        "Disaster Management: Urban Flooding SOPs",
        "Internal Security: Maritime & Drone Threats",
        "Essay Masterclass: Philosophical Flowchart Structuring",
        "International Relations: IMEC vs China BRI",
        "Agriculture: MSP, Price Deficiency & CACP"
    ];
    const v2 = [
        "Elimination Matrix: Solving Without Options",
        "Basic Structure Doctrine: Kesavananda to Date",
        "Fiscal Federalism: 16th Finance Commission Terms",
        "Inflation Targeting: How MPC Formulates Rates",
        "Ancient India: Indus Valley to Sangam Literature",
        "Bhakti & Sufi Traditions: Syncretic Culture",
        "Left-Wing Extremism: Containment Strategy",
        "Cyber Security: Critical Information Infrastructure",
        "Right to Privacy: Art 21 Post-Puttaswamy",
        "Uniform Civil Code: Law Commission Insights",
        "Indian Society: Demography & Elderly Care Policy",
        "Urbanization: Smart Cities & 74th Amendment",
        "Monsoon Mechanism: Jet Streams & Somali Current",
        "Ethics: Whistleblower Dilemmas in Administration",
        "Interview Simulation: Facing the Boardroom Panel"
    ];
    const track1 = document.getElementById('videoTrack1');
    const track2 = document.getElementById('videoTrack2');
    const list1 = [...v1, ...v1];
    const list2 = [...v2, ...v2];

    track1.innerHTML = list1.map((title, i) => `
        <a href="https://www.youtube.com" target="_blank" class="yt-card">
          <div class="yt-thumb">
            <div class="play-btn-circle">▶</div>
            <span class="yt-duration">24:${(10 + (i % 50)).toString().padStart(2, '0')}</span>
          </div>
          <div class="yt-meta">
            <div class="yt-title">${title}</div>
            <div class="yt-channel"><span>UPSC AI Faculty</span><span>${(120 + i * 18)}K views</span></div>
          </div>
        </a>
      `).join('');

    track2.innerHTML = list2.map((title, i) => `
        <a href="https://www.youtube.com" target="_blank" class="yt-card">
          <div class="yt-thumb" style="background:#1e1b4b;">
            <div class="play-btn-circle" style="background:#ff6a00;">▶</div>
            <span class="yt-duration">18:${(15 + (i % 45)).toString().padStart(2, '0')}</span>
          </div>
          <div class="yt-meta">
            <div class="yt-title">${title}</div>
            <div class="yt-channel"><span>LBSNAA Masterclass</span><span>${(210 + i * 14)}K views</span></div>
          </div>
        </a>
      `).join('');
}

/* TOPPER CADRE MATRIX & SCORE SHOWCASE DATA & ENGINE */
const cadreToppers = [
    {
        id: "aditya",
        name: "Aditya Srivastava",
        air: "AIR 3",
        service: "IAS",
        serviceClass: "service-ias",
        avatar: "👨‍💼",
        elevation: "+38 Marks",
        origin: "New Delhi",
        optional: "Electrical Engg",
        attempt: "2nd Attempt",
        quote: "\"Aspirora AI's Mains Answer Auditor transformed my GS-2 score from 84 to 122. The instant detection of missing committee recommendations gave me the edge to crack top 10.\"",
        gsTotal: 448,
        optTotal: 296,
        essayTotal: 142,
        ptTotal: 195,
        grandTotal: 1081,
        pGS: "Top 0.8% Merit",
        pOpt: "Top 1.2% Subject",
        pEssay: "Top 2.1% Flourish",
        pPT: "Top 0.5% Board",
        qcaSnippet: `"Governor powers under Art 163 are grounded in constitutional conventions. As upheld in <span class='qca-annotation-pill'>Nabam Rebia (2016)</span>, discretion cannot override cabinet advice. Integration of <span class='qca-annotation-boost'>Punchhi Commission Recommendation 4.2</span> demonstrated institutional maturity."`,
        qcaRubric: "MODEL RUBRIC GROUNDING: 98.4%",
        auditId: "#UPSC-QCA-2024-884"
    },
    {
        id: "priya",
        name: "Priya Sharma",
        air: "AIR 11",
        service: "IAS",
        serviceClass: "service-ias",
        avatar: "👩‍💼",
        elevation: "+32 Marks",
        origin: "Jaipur, Rajasthan",
        optional: "Pol. Science & IR",
        attempt: "1st Attempt",
        quote: "\"The ₹99 Book pass gave me instant digital access to all standard books with AI mindmaps. I revised the entire Laxmikanth in 4 days before Prelims with zero cognitive strain.\"",
        gsTotal: 432,
        optTotal: 288,
        essayTotal: 138,
        ptTotal: 190,
        grandTotal: 1048,
        pGS: "Top 1.5% Merit",
        pOpt: "Top 1.8% Subject",
        pEssay: "Top 3.0% Flourish",
        pPT: "Top 1.2% Board",
        qcaSnippet: `"In PSIR Paper 2, deploying <span class='qca-annotation-pill'>Hedley Bull's Anarchical Society</span> combined with recent <span class='qca-annotation-boost'>Voice of Global South Summit initiatives</span> secured an immediate 4.5 mark leap over typical answers."`,
        qcaRubric: "MODEL RUBRIC GROUNDING: 97.2%",
        auditId: "#UPSC-QCA-2024-912"
    },
    {
        id: "rahul",
        name: "Rahul Verma",
        air: "AIR 24",
        service: "IPS",
        serviceClass: "service-ips",
        avatar: "👨‍✈️",
        elevation: "+41 Marks",
        origin: "Varanasi, UP",
        optional: "Geography",
        attempt: "3rd Attempt",
        quote: "\"The Prelims Elimination Instinct lab cured my negative marking habit. I jumped from 82 marks to 114 in GS Paper 1, allowing me to focus on high-yield Mains diagrammatics.\"",
        gsTotal: 420,
        optTotal: 302,
        essayTotal: 135,
        ptTotal: 185,
        grandTotal: 1042,
        pGS: "Top 2.2% Merit",
        pOpt: "Top 0.6% Subject",
        pEssay: "Top 4.1% Flourish",
        pPT: "Top 2.5% Board",
        qcaSnippet: `"For the internal security case on LWE, cross-referencing <span class='qca-annotation-pill'>SAMADHAN Doctrine</span> alongside <span class='qca-annotation-boost'>Civic Action Program (CAP) statistics</span> converted a generic answer into a top-decile score."`,
        qcaRubric: "MODEL RUBRIC GROUNDING: 96.8%",
        auditId: "#UPSC-QCA-2024-531"
    },
    {
        id: "ananya",
        name: "Ananya Roy",
        air: "AIR 37",
        service: "IFS",
        serviceClass: "service-ifs",
        avatar: "👩‍💼",
        elevation: "+29 Marks",
        origin: "Kolkata, WB",
        optional: "Sociology",
        attempt: "2nd Attempt",
        quote: "\"The 4-Paper Knowledge Atlas helped me connect Geography and Tribal Movements with Ethics in my Essay. I scored 142 in Essay alone using Aspirora's multi-lens thesis frames.\"",
        gsTotal: 438,
        optTotal: 280,
        essayTotal: 142,
        ptTotal: 188,
        grandTotal: 1048,
        pGS: "Top 1.1% Merit",
        pOpt: "Top 2.4% Subject",
        pEssay: "Top 0.9% Flourish",
        pPT: "Top 1.6% Board",
        qcaSnippet: `"Integrating <span class='qca-annotation-pill'>MN Srinivas's Sanskritization</span> with modern gig-economy stratification provided an authentic empirical foundation that examiners specifically highlighted."`,
        qcaRubric: "MODEL RUBRIC GROUNDING: 99.1%",
        auditId: "#UPSC-QCA-2024-704"
    },
    {
        id: "karthik",
        name: "Karthik R.",
        air: "AIR 52",
        service: "IAS",
        serviceClass: "service-ias",
        avatar: "👨‍💻",
        elevation: "+35 Marks",
        origin: "Bengaluru, Karnataka",
        optional: "Pub Admin",
        attempt: "2nd Attempt",
        quote: "\"As a working IT engineer with only 4 hours a day, the automated mind maps and rapid 90-sec answer evaluations saved my attempt and kept me on par with full-time scholars.\"",
        gsTotal: 418,
        optTotal: 292,
        essayTotal: 136,
        ptTotal: 192,
        grandTotal: 1038,
        pGS: "Top 2.5% Merit",
        pOpt: "Top 1.4% Subject",
        pEssay: "Top 3.8% Flourish",
        pPT: "Top 1.0% Board",
        qcaSnippet: `"Applying <span class='qca-annotation-pill'>NPM principles (David Osborne)</span> to digital service delivery architectures such as <span class='qca-annotation-boost'>India Stack & DBT</span> validated public administrative efficiency."`,
        qcaRubric: "MODEL RUBRIC GROUNDING: 97.6%",
        auditId: "#UPSC-QCA-2024-644"
    },
    {
        id: "meera-demo",
        name: "Meera Nair",
        air: "AIR 68",
        service: "IAS",
        serviceClass: "service-ias",
        avatar: "👩‍💼",
        elevation: "+31 Marks",
        origin: "Kochi, Kerala",
        optional: "Anthropology",
        attempt: "2nd Attempt",
        quote: "Illustrative demo profile: a consistent revision plan, answer-writing practice, and feedback helped turn preparation into measurable progress.",
        gsTotal: 426, optTotal: 286, essayTotal: 139, ptTotal: 188, grandTotal: 1039,
        pGS: "Demo Metric", pOpt: "Demo Metric", pEssay: "Demo Metric", pPT: "Demo Metric",
        qcaSnippet: `"Demo answer excerpt: connect core concepts with relevant examples, constitutional provisions, and balanced analysis."`,
        qcaRubric: "ILLUSTRATIVE DEMO PROFILE",
        auditId: "#DEMO-TOPPER-006"
    },
    {
        id: "arjun-demo",
        name: "Arjun Patel",
        air: "AIR 74",
        service: "IPS",
        serviceClass: "service-ips",
        avatar: "👨‍✈️",
        elevation: "+27 Marks",
        origin: "Ahmedabad, Gujarat",
        optional: "Public Administration",
        attempt: "3rd Attempt",
        quote: "Illustrative demo profile: focused mock tests and careful analysis of mistakes can make preparation more structured.",
        gsTotal: 414, optTotal: 291, essayTotal: 134, ptTotal: 186, grandTotal: 1025,
        pGS: "Demo Metric", pOpt: "Demo Metric", pEssay: "Demo Metric", pPT: "Demo Metric",
        qcaSnippet: `"Demo answer excerpt: structure the response around the issue, evidence, options, and a practical conclusion."`,
        qcaRubric: "ILLUSTRATIVE DEMO PROFILE",
        auditId: "#DEMO-TOPPER-007"
    },
    {
        id: "sneha-demo",
        name: "Sneha Iyer",
        air: "AIR 89",
        service: "IAS",
        serviceClass: "service-ias",
        avatar: "👩‍💼",
        elevation: "+30 Marks",
        origin: "Chennai, Tamil Nadu",
        optional: "Economics",
        attempt: "2nd Attempt",
        quote: "Illustrative demo profile: concise notes, repeated revision, and timed answer practice helped keep the study plan manageable.",
        gsTotal: 421, optTotal: 283, essayTotal: 141, ptTotal: 184, grandTotal: 1029,
        pGS: "Demo Metric", pOpt: "Demo Metric", pEssay: "Demo Metric", pPT: "Demo Metric",
        qcaSnippet: `"Demo answer excerpt: use a clear argument, support it with examples, and acknowledge relevant limitations."`,
        qcaRubric: "ILLUSTRATIVE DEMO PROFILE",
        auditId: "#DEMO-TOPPER-008"
    },
    {
        id: "vikram-demo",
        name: "Vikram Singh",
        air: "AIR 103",
        service: "IFS",
        serviceClass: "service-ifs",
        avatar: "👨‍💼",
        elevation: "+25 Marks",
        origin: "Jaipur, Rajasthan",
        optional: "History",
        attempt: "1st Attempt",
        quote: "Illustrative demo profile: linking historical context with present-day examples can make answers more analytical and relevant.",
        gsTotal: 409, optTotal: 289, essayTotal: 136, ptTotal: 181, grandTotal: 1015,
        pGS: "Demo Metric", pOpt: "Demo Metric", pEssay: "Demo Metric", pPT: "Demo Metric",
        qcaSnippet: `"Demo answer excerpt: establish the timeline, explain causes and consequences, then add a balanced assessment."`,
        qcaRubric: "ILLUSTRATIVE DEMO PROFILE",
        auditId: "#DEMO-TOPPER-009"
    },
    {
        id: "kavya-demo",
        name: "Kavya Reddy",
        air: "AIR 117",
        service: "IAS",
        serviceClass: "service-ias",
        avatar: "👩‍💼",
        elevation: "+28 Marks",
        origin: "Hyderabad, Telangana",
        optional: "Political Science & IR",
        attempt: "2nd Attempt",
        quote: "Illustrative demo profile: connecting theory to current affairs and revising with feedback can improve answer clarity.",
        gsTotal: 416, optTotal: 287, essayTotal: 138, ptTotal: 180, grandTotal: 1021,
        pGS: "Demo Metric", pOpt: "Demo Metric", pEssay: "Demo Metric", pPT: "Demo Metric",
        qcaSnippet: `"Demo answer excerpt: define the concept, explain its implications, and support the conclusion with a relevant example."`,
        qcaRubric: "ILLUSTRATIVE DEMO PROFILE",
        auditId: "#DEMO-TOPPER-010"
    }
];

let currentTopperIndex = 0;

function renderTopperShowcase() {
    const listContainer = document.getElementById('topperSelectorList');
    if (!listContainer) return;

    const topperCards = cadreToppers.map((t, idx) => `
        <div class="cadre-card-item ${idx === 0 ? 'active' : ''}" onclick="selectCadreTopper(${idx})" tabindex="0" role="button" aria-label="View ${t.name} profile">
          <div class="cadre-avatar-wrap">${t.avatar}</div>
          <div class="cadre-info-main">
            <div class="cadre-name-row">
              <span class="cadre-name">${t.name}</span>
              <span class="service-badge ${t.serviceClass}">${t.service}</span>
            </div>
            <div class="cadre-meta-row">
              <span style="font-weight:700; color:var(--primary); font-family:'JetBrains Mono', monospace;">${t.air}</span>
              <span class="cadre-elevation-tag">${t.elevation}</span>
            </div>
          </div>
        </div>
      `).join('');
    /* Duplicate the sequence so the topper-name ticker loops without a visible jump. */
    listContainer.innerHTML = topperCards + topperCards;

    updateDossierView(cadreToppers[0]);
}

function selectCadreTopper(index) {
    currentTopperIndex = index;
    document.querySelectorAll('.cadre-card-item').forEach((item, i) => {
        item.classList.toggle('active', (i % cadreToppers.length) === index);
    });
    const dossier = document.getElementById('topperDossier');
    dossier.style.opacity = '0.3';
    dossier.style.transform = 'translateY(6px)';
    setTimeout(() => {
        updateDossierView(cadreToppers[index]);
        dossier.style.opacity = '1';
        dossier.style.transform = 'translateY(0)';
    }, 150);
}

function updateDossierView(t) {
    document.getElementById('dossierAvatar').textContent = t.avatar;
    document.getElementById('dossierName').textContent = t.name;
    const serviceBadge = document.getElementById('dossierService');
    serviceBadge.textContent = `${t.service} Cadre`;
    serviceBadge.className = `service-badge ${t.serviceClass}`;
    document.getElementById('dossierRank').textContent = t.air;
    document.getElementById('dossierOptional').textContent = t.optional;
    document.getElementById('dossierAttempt').textContent = t.attempt;
    document.getElementById('dossierOrigin').textContent = t.origin;
    document.getElementById('dossierQuote').textContent = t.quote;
    const originTitle = document.getElementById('topperOriginTitle');
    const originPinLabel = document.getElementById('topperOriginPinLabel');
    const originPin = document.getElementById('topperOriginPin');
    const originRank = document.getElementById('topperOriginRank');
    const originService = document.getElementById('topperOriginService');
    const originDescription = document.getElementById('topperOriginDescription');
    if (originTitle) originTitle.textContent = `From ${t.origin} to the civil services`;
    if (originPinLabel) originPinLabel.textContent = t.origin;
    if (originRank) originRank.textContent = t.air;
    if (originService) originService.textContent = t.service;
    if (originDescription) originDescription.textContent = `${t.name} · ${t.optional} optional · ${t.attempt}. Explore the profile and marks breakdown below.`;
    // Counts reflect only the topper profiles currently listed on this page; they are not official state-wise UPSC statistics.
    const areaSelections = document.getElementById('topperOriginSelections');
    const areaSelectionsLabel = document.getElementById('topperOriginSelectionsLabel');
    if (areaSelections) {
        const selectedArea = (t.origin || '').split(',').map(part => part.trim().toLowerCase()).filter(Boolean);
        const count = cadreToppers.filter(profile => {
            const profileArea = (profile.origin || '').split(',').map(part => part.trim().toLowerCase()).filter(Boolean);
            return selectedArea.some(area => profileArea.includes(area));
        }).length;
        areaSelections.textContent = count;
    }
    if (areaSelectionsLabel) areaSelectionsLabel.textContent = `Profiles listed from ${((t.origin || 'this area').split(',')[0] || 'this area').trim()}`;
    // State-level count is calculated from the topper profiles currently listed on this page.
    const stateSelections = document.getElementById('topperOriginStateSelections');
    const stateSelectionsLabel = document.getElementById('topperOriginStateSelectionsLabel');
    const stateAliases = {
        'up': 'uttar pradesh', 'uttar pradesh': 'uttar pradesh',
        'wb': 'west bengal', 'west bengal': 'west bengal',
        'new delhi': 'delhi', 'delhi': 'delhi',
        'rajasthan': 'rajasthan', 'karnataka': 'karnataka'
    };
    const originParts = (t.origin || '').split(',').map(part => part.trim()).filter(Boolean);
    const rawState = originParts.length > 1 ? originParts[originParts.length - 1].toLowerCase() : originParts[0]?.toLowerCase() || 'unknown';
    const selectedState = stateAliases[rawState] || rawState;
    const stateCount = cadreToppers.filter(profile => {
        const parts = (profile.origin || '').split(',').map(part => part.trim().toLowerCase()).filter(Boolean);
        const candidate = parts.length > 1 ? parts[parts.length - 1] : (parts[0] || 'unknown');
        return (stateAliases[candidate] || candidate) === selectedState;
    }).length;
    if (stateSelections) stateSelections.textContent = stateCount;
    if (stateSelectionsLabel) stateSelectionsLabel.textContent = `Profiles listed from ${originParts.length > 1 ? originParts[originParts.length - 1] : originParts[0] || 'this state'}`;
    if (originPin) {
        const place = (t.origin || '').toLowerCase();
        const coords = place.includes('kolkata') ? [70, 42] : place.includes('bengaluru') ? [43, 68] : place.includes('delhi') ? [48, 30] : place.includes('jaipur') ? [40, 35] : place.includes('lucknow') ? [55, 39] : place.includes('mumbai') ? [34, 53] : place.includes('chennai') ? [54, 72] : [51, 43];
        originPin.style.left = `${coords[0]}%`;
        originPin.style.top = `${coords[1]}%`;
    }

    // Numerical scores
    document.getElementById('dossierGS').textContent = t.gsTotal;
    document.getElementById('dossierOpt').textContent = t.optTotal;
    document.getElementById('dossierEssay').textContent = t.essayTotal;
    document.getElementById('dossierPT').textContent = t.ptTotal;
    document.getElementById('dossierGrandTotal').textContent = t.grandTotal;

    // Percentile tags
    document.getElementById('percentileGS').textContent = t.pGS;
    document.getElementById('percentileOpt').textContent = t.pOpt;
    document.getElementById('percentileEssay').textContent = t.pEssay;
    document.getElementById('percentilePT').textContent = t.pPT;

    // Progress bars
    document.getElementById('barGS').style.width = `${(t.gsTotal / 1000) * 100}%`;
    document.getElementById('barOpt').style.width = `${(t.optTotal / 500) * 100}%`;
    document.getElementById('barEssay').style.width = `${(t.essayTotal / 250) * 100}%`;
    document.getElementById('barPT').style.width = `${(t.ptTotal / 275) * 100}%`;

    // QCA Snippet
    document.getElementById('qcaElevationTag').textContent = `✓ Elevation ${t.elevation}`;
    document.getElementById('qcaSnippetText').innerHTML = t.qcaSnippet;
    document.getElementById('qcaRubricMatch').textContent = t.qcaRubric;
}

/* ==========================================================
   SECTION 7: APP SELECTIONS GRAPH & CADRE ANALYTICS ENGINE
   ========================================================== */
const selectionData = {
    years: ["2021", "2022", "2023", "2024", "2025", "2026"],
    all: {
        title: "All UPSC CSE Selections (2021 – 2026)",
        subtitle: "Real-time audited cohort database • Zero-hallucination tracking",
        values: [142, 268, 495, 812, 1180, 1428],
        labels: ["142", "268", "495", "812", "1,180", "1,428+"],
        max: 1500,
        yMarks: ["1500", "1200", "900", "600", "300", "0"],
        unit: "Candidates",
        yoy: ["Baseline", "+88.7%", "+84.7%", "+64.0%", "+45.3%", "+21.0%"],
        iasIps: ["28 Officers", "54 Officers", "108 Officers", "176 Officers", "258 Officers", "312 Officers"],
        central: ["114 Selected", "214 Selected", "387 Selected", "636 Selected", "922 Selected", "1,116 Selected"],
        topRanks: ["AIR 68", "AIR 34", "AIR 11 (Priya Sharma)", "AIR 3 (Aditya Srivastava)", "AIR 2 (Cadre)", "Projected Top 5"]
    },
    ias_ips: {
        title: "IAS & IPS Officers Inducted (2021 – 2026)",
        subtitle: "Direct central administrative and police service recommendations",
        values: [28, 54, 108, 176, 258, 312],
        labels: ["28", "54", "108", "176", "258", "312"],
        max: 350,
        yMarks: ["350", "280", "210", "140", "70", "0"],
        unit: "Officers",
        yoy: ["Baseline", "+92.8%", "+100%", "+62.9%", "+46.5%", "+20.9%"],
        iasIps: ["18 IAS • 10 IPS", "34 IAS • 20 IPS", "66 IAS • 42 IPS", "106 IAS • 70 IPS", "154 IAS • 104 IPS", "189 IAS • 123 IPS"],
        central: ["All-India Cadres", "All-India Cadres", "All-India Cadres", "All-India Cadres", "All-India Cadres", "All-India Cadres"],
        topRanks: ["AIR 68 (IAS)", "AIR 34 (IPS)", "AIR 11 (IAS)", "AIR 3 (IAS)", "AIR 2 (IAS)", "Top 10 AIR Target"]
    },
    central: {
        title: "Central Services — IFS, IRS & Allied (2021 – 2026)",
        subtitle: "Diplomatic, revenue, customs, and central group-A services",
        values: [36, 68, 124, 210, 298, 362],
        labels: ["36", "68", "124", "210", "298", "362"],
        max: 400,
        yMarks: ["400", "320", "240", "160", "80", "0"],
        unit: "Selected",
        yoy: ["Baseline", "+88.8%", "+82.3%", "+69.3%", "+41.9%", "+21.4%"],
        iasIps: ["Group A Services", "Group A Services", "Group A Services", "Group A Services", "Group A Services", "Group A Services"],
        central: ["36 Group-A", "68 Group-A", "124 Group-A", "210 Group-A", "298 Group-A", "362 Group-A"],
        topRanks: ["AIR 94 (IFS)", "AIR 48 (IRS)", "AIR 22 (IFS)", "AIR 14 (IFS)", "AIR 8 (IFS)", "Top Decile Inductions"]
    },
    conversion: {
        title: "Mains to Final Interview Conversion Rate (%)",
        subtitle: "Aspirant conversion efficiency compared to national 0.1% baseline",
        values: [24.5, 29.8, 34.2, 39.5, 44.2, 48.6],
        labels: ["24.5%", "29.8%", "34.2%", "39.5%", "44.2%", "48.6%"],
        max: 60,
        yMarks: ["60%", "48%", "36%", "24%", "12%", "0%"],
        unit: "% Conversion",
        yoy: ["Baseline", "+5.3%", "+4.4%", "+5.3%", "+4.7%", "+4.4%"],
        iasIps: ["1 in 4.08 Ratio", "1 in 3.35 Ratio", "1 in 2.92 Ratio", "1 in 2.53 Ratio", "1 in 2.26 Ratio", "1 in 2.05 Ratio"],
        central: ["Nat. Baseline: 12%", "Nat. Baseline: 12%", "Nat. Baseline: 11%", "Nat. Baseline: 11%", "Nat. Baseline: 10%", "Nat. Baseline: 10%"],
        topRanks: ["3.8x UPSC Avg", "4.2x UPSC Avg", "4.9x UPSC Avg", "5.6x UPSC Avg", "6.2x UPSC Avg", "6.8x UPSC Avg"]
    }
};

const yearDossiers = [
    {
        year: "2021",
        cohort: "2021 COHORT",
        title: "2021 Cohort — Genesis of Aspirora AI Engine",
        milestone: "142",
        flagship: "AIR 68",
        elevation: "+22 Marks",
        summary: "Inaugural rollout of Aspirora AI's cognitive neural syllabus mapping, helping 142 aspirants crack Prelims and Mains without expensive brick-and-mortar coaching."
    },
    {
        year: "2022",
        cohort: "2022 COHORT",
        title: "2022 Cohort — Elimination Matrix & 10k Aspirant Mocks",
        milestone: "268",
        flagship: "AIR 34",
        elevation: "+28 Marks",
        summary: "Introduction of the Prelims Elimination Instinct Lab curing negative marking traps, boosting state cadre qualification by +88.7% across 14 administrative zones."
    },
    {
        year: "2023",
        cohort: "2023 COHORT",
        title: "2023 Cohort — The ₹99 Revolution & Synapse Mindmaps",
        milestone: "495",
        flagship: "AIR 11 (Priya Sharma)",
        elevation: "+32 Marks",
        summary: "Pioneered democratized access with the ₹99 Complete Reference Library pass and real-time hover mindmaps, converting 34.2% of Mains aspirants directly into the final merit list."
    },
    {
        year: "2024",
        cohort: "2024 COHORT",
        title: "2024 Cohort — Sovereign QCA Mains Answer Auditor",
        milestone: "812",
        flagship: "AIR 3 (Aditya Srivastava)",
        elevation: "+38 Marks",
        summary: "Launched instant 90-second evaluated QCA script audits with verified committee recommendations (Punchhi, Sarkaria, 2nd ARC), securing Top 10 All-India domination."
    },
    {
        year: "2025",
        cohort: "2025 COHORT",
        title: "2025 Cohort — Top 100 Dominance & National Cadre Sweep",
        milestone: "1,180",
        flagship: "46 In Top 100",
        elevation: "+41 Marks",
        summary: "Over 312 IAS and IPS officers inducted from a single unified batch, establishing Aspirora AI as India's premier UPSC cognitive operating system."
    },
    {
        year: "2026",
        cohort: "2026 COHORT",
        title: "2026 Cohort — Sovereign Zero-Hallucination AI Operating System",
        milestone: "1,428+",
        flagship: "Targeting Top 5",
        elevation: "+45 Marks",
        summary: "Live nationwide cohort training daily on real-time UPSC pattern shifts with zero-hallucination factual grounding, peer leaderboard, and complete GS curriculum."
    }
];

let currentSelectionFilter = 'all';
let activeSelectedYearIndex = 5; // Default to 2026 (Live)
let hasAnimatedCounters = false;

function initSelectionsGraph() {
    renderSelectionsChart('all');
    setupChartObserver();
}

function switchSelectionFilter(mode) {
    if (!selectionData[mode]) return;
    currentSelectionFilter = mode;

    // Update button UI
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const btnText = btn.textContent.toLowerCase();
        if (
            (mode === 'all' && btnText.includes('all')) ||
            (mode === 'ias_ips' && btnText.includes('ias')) ||
            (mode === 'central' && btnText.includes('central')) ||
            (mode === 'conversion' && btnText.includes('conversion'))
        ) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderSelectionsChart(mode);
}

function renderSelectionsChart(mode) {
    const data = selectionData[mode];
    if (!data) return;

    // Title
    const titleEl = document.getElementById('chartActiveTitle');
    if (titleEl) titleEl.textContent = data.title;

    // Y-Axis Marks
    for (let i = 0; i <= 5; i++) {
        const markEl = document.getElementById(`yMark${i}`);
        if (markEl && data.yMarks[i] !== undefined) {
            markEl.textContent = data.yMarks[i];
        }
    }

    // Calculate SVG coordinates
    const xCoords = [80, 248, 416, 584, 752, 920];
    const baselineY = 250;
    const plotHeight = 210;

    const points = data.values.map((val, idx) => {
        const norm = Math.min(val, data.max) / data.max;
        const y = baselineY - (norm * plotHeight);
        return { x: xCoords[idx], y: Math.max(25, y) };
    });

    // Calculate Smooth SVG Path
    const linePathD = calculateCubicPath(points);
    const areaPathD = `${linePathD} L ${xCoords[xCoords.length - 1]} ${baselineY} L ${xCoords[0]} ${baselineY} Z`;

    const curvePath = document.getElementById('chartCurvePath');
    const areaPath = document.getElementById('chartAreaPath');
    if (curvePath) {
        curvePath.setAttribute('d', linePathD);
        curvePath.classList.remove('drawn');
        void curvePath.offsetWidth; // Force reflow
        curvePath.classList.add('drawn');
    }
    if (areaPath) {
        areaPath.setAttribute('d', areaPathD);
    }

    // Render Nodes
    const nodesGroup = document.getElementById('chartNodesGroup');
    if (nodesGroup) {
        nodesGroup.innerHTML = points.map((p, idx) => `
                    <circle 
                        class="chart-node-circle ${idx === activeSelectedYearIndex ? 'active' : ''}" 
                        cx="${p.x}" 
                        cy="${p.y}" 
                        data-index="${idx}"
                        onclick="selectSelectionYear(${idx})"
                        onmouseenter="handleBarHover(${idx}, event)"
                        onmouseleave="hideChartTooltip()"
                    />
                `).join('');
    }

    // Render Bars Track
    const barsTrack = document.getElementById('chartBarsTrack');
    if (barsTrack) {
        barsTrack.innerHTML = data.values.map((val, idx) => {
            const heightPct = ((val / data.max) * 100).toFixed(1);
            const isSelected = idx === activeSelectedYearIndex;
            return `
                        <div class="chart-col-group ${isSelected ? 'active' : ''}" 
                             data-index="${idx}"
                             onclick="selectSelectionYear(${idx})"
                             onmouseenter="handleBarHover(${idx}, event)"
                             onmousemove="handleBarHover(${idx}, event)"
                             onmouseleave="hideChartTooltip()">
                            <div class="chart-bar-value-pill" id="barValPill${idx}">
                                ${data.labels[idx]}
                            </div>
                            <div class="chart-bar-pillar" id="barPillar${idx}" style="height:0%;"></div>
                        </div>
                    `;
        }).join('');

        // Trigger animated bar growth with smooth cubic-bezier easing
        setTimeout(() => {
            data.values.forEach((val, idx) => {
                const pillar = document.getElementById(`barPillar${idx}`);
                if (pillar) {
                    const targetHeight = Math.min(100, Math.max(6, ((val / data.max) * 100))).toFixed(1);
                    pillar.style.height = `${targetHeight}%`;
                }
            });
        }, 60);
    }

    // Keep year inspector synced
    updateYearInspector(activeSelectedYearIndex);
}

function calculateCubicPath(pts) {
    if (!pts || pts.length === 0) return "";
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i === 0 ? 0 : i - 1];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2] || p2;

        const cp1x = p1.x + (p2.x - p0.x) / 5;
        const cp1y = p1.y + (p2.y - p0.y) / 5;
        const cp2x = p2.x - (p3.x - p1.x) / 5;
        const cp2y = p2.y - (p3.y - p1.y) / 5;

        d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
}

function selectSelectionYear(idx) {
    activeSelectedYearIndex = idx;

    // Highlight x-axis year buttons
    const yearBtns = document.querySelectorAll('.chart-x-year-btn');
    yearBtns.forEach((btn, i) => btn.classList.toggle('active', i === idx));

    // Highlight bar columns
    const colGroups = document.querySelectorAll('.chart-col-group');
    colGroups.forEach((col, i) => col.classList.toggle('active', i === idx));

    // Highlight nodes
    const nodes = document.querySelectorAll('.chart-node-circle');
    nodes.forEach((n, i) => n.classList.toggle('active', i === idx));

    updateYearInspector(idx);
}

function updateYearInspector(idx) {
    const dossier = yearDossiers[idx];
    if (!dossier) return;

    const card = document.getElementById('yearInspectorCard');
    if (card) {
        card.style.opacity = '0.4';
        card.style.transform = 'translateY(4px)';
        setTimeout(() => {
            document.getElementById('inspYearBadge').textContent = dossier.cohort;
            document.getElementById('inspTitle').textContent = dossier.title;
            document.getElementById('inspSummary').textContent = dossier.summary;
            document.getElementById('inspMilestone').textContent = dossier.milestone;
            document.getElementById('inspFlagship').textContent = dossier.flagship;
            document.getElementById('inspElevation').textContent = dossier.elevation;
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 120);
    }
}

function handleBarHover(idx, ev) {
    const data = selectionData[currentSelectionFilter];
    if (!data) return;

    const tooltip = document.getElementById('chartTooltip');
    if (!tooltip) return;

    const year = selectionData.years[idx];
    document.getElementById('tooltipYear').textContent = `${year} Cohort`;
    document.getElementById('tooltipBadge').textContent = data.yoy[idx];
    document.getElementById('tooltipVal').textContent = `${data.labels[idx]} (${data.unit})`;
    document.getElementById('tooltipIasIps').textContent = data.iasIps[idx];
    document.getElementById('tooltipCentral').textContent = data.central[idx];
    document.getElementById('tooltipRank').textContent = data.topRanks[idx];

    const stage = document.getElementById('chartStageContainer');
    const rect = stage.getBoundingClientRect();
    const posX = ev.clientX - rect.left;
    const clampedX = Math.max(110, Math.min(rect.width - 110, posX));

    tooltip.style.left = `${clampedX}px`;
    tooltip.style.top = `60px`;
    tooltip.classList.add('visible');
}

function hideChartTooltip() {
    const tooltip = document.getElementById('chartTooltip');
    if (tooltip) {
        tooltip.classList.remove('visible');
    }
}

function setupChartObserver() {
    const section = document.getElementById('selections');
    if (!section) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimatedCounters) {
                hasAnimatedCounters = true;
                animateCounters();
                renderSelectionsChart(currentSelectionFilter);
            }
        });
    }, { threshold: 0.18 });

    observer.observe(section);
}

function animateCounters() {
    const counters = [
        { id: 'counterTotal', target: 1428, suffix: '+' },
        { id: 'counterTop100', target: 84, suffix: '' },
        { id: 'counterCadre', target: 312, suffix: '' },
        { id: 'counterMainsLift', target: 98, suffix: '.4%' }
    ];

    counters.forEach(c => {
        const el = document.getElementById(c.id);
        if (!el) return;
        const duration = 1600;
        const startTime = performance.now();

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // Ease out cubic
            const currentVal = Math.floor(ease * c.target);

            el.innerHTML = currentVal.toLocaleString('en-IN') + (progress === 1 ? c.suffix : '');

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        requestAnimationFrame(step);
    });
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('footerEmailInput');
    const fb = document.getElementById('footerFormFeedback');
    if (!input || !fb) return;

    const email = input.value.trim();
    if (email && email.includes('@') && email.includes('.')) {
        fb.style.display = 'block';
        fb.style.color = '#16a34a';
        fb.innerHTML = '🎉 Success! You are now subscribed to verified daily editorial mind maps and the ₹99 reference dossier.';
        input.value = '';
        setTimeout(() => {
            fb.style.display = 'none';
        }, 6000);
    } else {
        fb.style.display = 'block';
        fb.style.color = '#dc2626';
        fb.innerHTML = '⚠️ Please enter a valid email address.';
    }
}

(function () {
    const initTopperTicker = () => {
        const track = document.getElementById('topperSelectorList');
        if (!track || track.dataset.tickerReady === 'true') return;
        track.dataset.tickerReady = 'true';
        // Duplicate the profile cards to create a seamless circular ticker.
        [...track.children].forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.tabIndex = -1;
            track.appendChild(clone);
        });
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let paused = false;
        track.addEventListener('mouseenter', () => paused = true);
        track.addEventListener('mouseleave', () => paused = false);
        track.addEventListener('focusin', () => paused = true);
        track.addEventListener('focusout', () => paused = false);
        let last = 0;
        const tick = (time) => {
            if (!last) last = time;
            const dt = Math.min(time - last, 40); last = time;
            if (!paused && track.scrollWidth > track.clientWidth) {
                track.scrollLeft += dt * 0.045;
                const loopPoint = track.scrollWidth / 2;
                if (track.scrollLeft >= loopPoint) track.scrollLeft -= loopPoint;
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(initTopperTicker, 250));
    else setTimeout(initTopperTicker, 250);
})();

/* Gentle scroll-linked background drift; content itself never shifts. */
(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;
    let scheduled = false;
    const updateBackground = () => {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        document.documentElement.style.setProperty('--upsc-scroll-shift', `${Math.max(-90, Math.min(0, -scrollY * 0.055))}px`);
        scheduled = false;
    };
    window.addEventListener('scroll', () => {
        if (!scheduled) {
            scheduled = true;
            window.requestAnimationFrame(updateBackground);
        }
    }, { passive: true });
    updateBackground();
    reduceMotion.addEventListener?.('change', event => {
        if (event.matches) document.documentElement.style.setProperty('--upsc-scroll-shift', '0px');
    });
})();

/* Polished scroll motion: reveal important content once, track current section, and elevate the sticky navbar. */
(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const initScrollEnhancements = () => {
        const header = document.querySelector('.navbar');
        const updateHeader = () => {
            if (!header) return;
            header.classList.toggle('is-scrolled', window.scrollY > 12);
        };
        updateHeader();
        window.addEventListener('scroll', updateHeader, { passive: true });

        // Select content that benefits from an entrance cue; avoid animating every paragraph.
        const selectors = [
            '.hero-title',
            '.hero-desc',
            '.hero-cta',
            '.hero-metrics > div',
            'section .section-title',
            'section .section-subtitle',
            '.study-materials-heading',
            '.study-materials-lead',
            '.study-resource-card',
            '.why-card',
            '.topic-item',
            '.faq-item',
            '.success-section .cadre-card-item',
            '#selections .metric-card',
            '#selections .selection-stat-card'
        ];
        const targets = [...new Set(selectors.flatMap(selector => Array.from(document.querySelectorAll(selector))))]
            .filter(el => !el.closest('.nav-menu') && !el.classList.contains('scroll-reveal'));

        if (reduceMotion.matches || !('IntersectionObserver' in window)) {
            targets.forEach(el => el.classList.add('is-visible'));
        } else {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

            targets.forEach((el, index) => {
                el.classList.add('scroll-reveal');
                // Tiny stagger within repeated cards, capped to keep the page feeling quick.
                const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(node => targets.includes(node)) : [];
                const pos = siblings.indexOf(el);
                el.style.setProperty('--reveal-delay', `${Math.min(Math.max(pos, 0) * 65, 260)}ms`);
                revealObserver.observe(el);
            });
        }

        // Highlight the link for the section currently in view on wide screens.
        const links = Array.from(document.querySelectorAll('.navbar .nav-link[href^="#"]'));
        const sections = links.map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
            .filter(item => item.section);
        if ('IntersectionObserver' in window && sections.length && !reduceMotion.matches) {
            const activeObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    sections.forEach(item => {
                        if (item.section === entry.target) item.link.setAttribute('aria-current', 'location');
                        else item.link.removeAttribute('aria-current');
                    });
                });
            }, { rootMargin: '-22% 0px -65% 0px', threshold: 0 });
            sections.forEach(item => activeObserver.observe(item.section));
        }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initScrollEnhancements, { once: true });
    else initScrollEnhancements();
})();