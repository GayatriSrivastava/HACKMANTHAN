const radarItems = [
    {
        id: "BN-203",
        flight: "AI 203",
        stand: "Stand B12",
        aircraft: "Airbus A320neo",
        countdown: "T-21m",
        taskName: "Baggage Handling",
        team: "Baggage Team",
        status: "Dly",
        reason: "Belt loader hydraulic fault on Stand B12",
        waitingTasks: "Safety Inspection, Boarding (2 downstream teams)",
        waitingCount: 2,
        impact: "High — threatens 12:26 PM departure slot (+14 min risk)",
        updateNote: "No team update for 14 mins",
        silent: true,
        score: 93
    },
    {
        id: "BN-421",
        flight: "SQ 421",
        stand: "Stand B05",
        aircraft: "Boeing 787-9",
        countdown: "T-41m",
        taskName: "Catering",
        team: "Catering Team",
        status: "Dly",
        reason: "Galley cart seal replaced due to latch wear",
        waitingTasks: "Safety Inspection, Boarding (2 downstream teams)",
        waitingCount: 2,
        impact: "High — delays cabin closure & passenger boarding",
        updateNote: "No team update for 11 mins",
        silent: true,
        score: 86
    },
    {
        id: "BN-417",
        flight: "BA 417",
        stand: "Stand A07",
        aircraft: "Boeing 777-300ER",
        countdown: "T-17m",
        taskName: "Maintenance Check",
        team: "Engineering",
        status: "WIP",
        reason: "Departure under 20 mins; Engineering still completing sign-off",
        waitingTasks: "Safety Inspection, Boarding (3 open tasks total)",
        waitingCount: 3,
        impact: "At Risk — tight turnaround window before 12:22 PM",
        updateNote: "Updated 4 mins ago by Engineering Lead",
        silent: false,
        score: 84
    }
];


const radarClock = document.getElementById("radar-clock");
const radarBoardEl = document.getElementById("radar-board");
const depAlertsEl = document.getElementById("dependency-alerts");
const actionLogEl = document.getElementById("radar-action-log");

const kpiActive = document.getElementById("bn-kpi-active");
const kpiBlocked = document.getElementById("bn-kpi-blocked");
const kpiSilent = document.getElementById("bn-kpi-silent");
const kpiCleared = document.getElementById("bn-kpi-cleared");

const filterButtons = document.querySelectorAll(".filter-btn");
const simulateBtn = document.getElementById("simulate-cascade-btn");

const whyModal = document.getElementById("radar-why-modal");
const modalTitle = document.getElementById("radar-modal-title");
const modalBody = document.getElementById("radar-modal-body");
const closeModalBtn = document.getElementById("radar-close-modal");

let currentFilter = "all";


function updateRadarClock() {
    if (!radarClock) {
        return;
    }

    const now = new Date();
    radarClock.textContent = now.toLocaleString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}


function addLog(message) {
    if (!actionLogEl) {
        return;
    }

    const now = new Date();
    const stamp = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const li = document.createElement("li");
    li.textContent = stamp + " — " + message;
    actionLogEl.prepend(li);
}


function openWhyModal(item) {
    if (!whyModal || !modalTitle || !modalBody) {
        return;
    }

    modalTitle.textContent = "Priority Breakdown — " + item.flight + " (" + item.taskName + ")";
    modalBody.textContent = "";

    const rows = [
        "Smart Priority Score: " + item.score + " / 100",
        "Departure Countdown: " + item.countdown + " (" + item.stand + " • " + item.aircraft + ")",
        "Root Bottleneck: " + item.taskName + " [" + item.team + "] — " + item.reason,
        "Blocked Downstream Activities: " + item.waitingTasks,
        "Turnaround Impact: " + item.impact,
        "Team Responsiveness: " + item.updateNote
    ];

    rows.forEach(function (txt) {
        const div = document.createElement("div");
        div.classList.add("factor-row");
        div.textContent = txt;
        modalBody.appendChild(div);
    });

    whyModal.classList.remove("hidden");
}


function renderDependencyAlerts() {
    if (!depAlertsEl) {
        return;
    }

    depAlertsEl.textContent = "";

    radarItems.forEach(function (item) {
        const div = document.createElement("div");
        div.classList.add("alert-item");

        if (item.status === "Done") {
            div.classList.add("alert-item-ok");
            div.textContent = item.flight + " (" + item.stand + "): " + item.taskName + " cleared — downstream teams unlocked.";
        } else if (item.status === "Dly") {
            div.classList.add("alert-item-delayed");
            div.textContent = item.flight + " (" + item.stand + "): " + item.waitingTasks + " waiting on " + item.taskName + " [" + item.team + "].";
        } else {
            div.textContent = item.flight + " (" + item.stand + "): Tight window (" + item.countdown + ") — " + item.team + " completing " + item.taskName + ".";
        }

        depAlertsEl.appendChild(div);
    });
}


function renderRadar() {
    let activeCount = 0;
    let blockedCount = 0;
    let silentCount = 0;
    let clearedCount = 0;

    radarItems.forEach(function (item) {
        if (item.status === "Done") {
            clearedCount = clearedCount + 1;
        } else {
            activeCount = activeCount + 1;
            blockedCount = blockedCount + item.waitingCount;
            if (item.silent) {
                silentCount = silentCount + 1;
            }
        }
    });

    if (kpiActive) kpiActive.textContent = activeCount;
    if (kpiBlocked) kpiBlocked.textContent = blockedCount;
    if (kpiSilent) kpiSilent.textContent = silentCount;
    if (kpiCleared) kpiCleared.textContent = clearedCount;

    if (!radarBoardEl) {
        return;
    }

    radarBoardEl.textContent = "";

    const filtered = radarItems.filter(function (item) {
        if (currentFilter === "Dly") return item.status === "Dly";
        if (currentFilter === "silent") return item.silent && item.status !== "Done";
        if (currentFilter === "cleared") return item.status === "Done";
        return true;
    });

    if (filtered.length === 0) {
        const emptyMsg = document.createElement("div");
        emptyMsg.classList.add("empty-state");
        emptyMsg.textContent = "No bottlenecks match this filter right now.";
        radarBoardEl.appendChild(emptyMsg);
        renderDependencyAlerts();
        return;
    }

    filtered.forEach(function (item) {

        const card = document.createElement("article");
        card.classList.add("radar-card");

        if (item.status === "Done") {
            card.classList.add("radar-card-cleared");
        } else if (item.status !== "Dly") {
            card.classList.add("radar-card-risk");
        }

        const top = document.createElement("div");
        top.classList.add("card-top");

        const title = document.createElement("strong");
        title.classList.add("card-flight");
        title.textContent = item.flight + " • " + item.stand;

        const cd = document.createElement("span");
        cd.classList.add(item.status === "Done" ? "pill-cleared" : (item.status === "Dly" ? "pill-delayed" : "pill-risk"));
        cd.textContent = item.status === "Done" ? "Cleared" : item.countdown;

        top.appendChild(title);
        top.appendChild(cd);

        const meta = document.createElement("p");
        meta.classList.add("card-meta");
        meta.textContent = item.aircraft + " • Smart Priority Score: " + item.score + "/100";

        const badges = document.createElement("div");
        badges.classList.add("badge-row");

        const stPill = document.createElement("span");
        if (item.status === "Done") {
            stPill.classList.add("pill-cleared");
            stPill.textContent = "Blocker Cleared";
        } else if (item.status === "Dly") {
            stPill.classList.add("pill-delayed");
            stPill.textContent = "Delayed Task";
        } else {
            stPill.classList.add("pill-risk");
            stPill.textContent = "At Risk";
        }
        badges.appendChild(stPill);

        if (item.silent && item.status !== "Done") {
            const silentPill = document.createElement("span");
            silentPill.classList.add("pill-blue");
            silentPill.textContent = "Unresponsive Team";
            badges.appendChild(silentPill);
        }

        const heldBox = document.createElement("div");
        heldBox.classList.add("held-box");
        if (item.status === "Done") {
            heldBox.classList.add("held-box-cleared");
        } else if (item.status !== "Dly") {
            heldBox.classList.add("held-box-risk");
        }

        const heldTitle = document.createElement("strong");
        heldTitle.textContent = item.status === "Done"
            ? "✓ Cleared: " + item.taskName + " — " + item.team
            : "Held back by: " + item.taskName + " — " + item.team;

        const heldReason = document.createElement("span");
        heldReason.textContent = "Reason: " + item.reason;

        heldBox.appendChild(heldTitle);
        heldBox.appendChild(heldReason);

        const chain = document.createElement("div");
        chain.classList.add("chain-block");

        const c1 = document.createElement("div");
        const c1Lbl = document.createElement("span");
        c1Lbl.classList.add("chain-label");
        c1Lbl.textContent = "Waiting Downstream";
        const c1Txt = document.createElement("p");
        c1Txt.textContent = item.waitingTasks;
        c1.appendChild(c1Lbl);
        c1.appendChild(c1Txt);

        const c2 = document.createElement("div");
        const c2Lbl = document.createElement("span");
        c2Lbl.classList.add("chain-label");
        c2Lbl.textContent = "Turnaround Impact";
        const c2Txt = document.createElement("p");
        c2Txt.textContent = item.impact;
        c2.appendChild(c2Lbl);
        c2.appendChild(c2Txt);

        const c3 = document.createElement("div");
        const c3Lbl = document.createElement("span");
        c3Lbl.classList.add("chain-label");
        c3Lbl.textContent = "Team Pulse Status";
        const c3Txt = document.createElement("p");
        c3Txt.textContent = item.updateNote;
        c3.appendChild(c3Lbl);
        c3.appendChild(c3Txt);

        chain.appendChild(c1);
        chain.appendChild(c2);
        chain.appendChild(c3);

        const statusRow = document.createElement("div");
        statusRow.classList.add("status-control-row");

        const stLabel = document.createElement("span");
        stLabel.textContent = "Live Task Status";

        const btnGroup = document.createElement("div");
        btnGroup.classList.add("status-btn-group");

        const states = ["Pnd", "WIP", "Done", "Dly"];
        states.forEach(function (st) {
            const btn = document.createElement("button");
            btn.classList.add("mini-btn");
            btn.textContent = st;

            if (item.status === st) {
                if (st === "Pnd") btn.classList.add("active-pnd");
                if (st === "WIP") btn.classList.add("active-wip");
                if (st === "Done") btn.classList.add("active-done");
                if (st === "Dly") btn.classList.add("active-dly");
            }

            btn.addEventListener("click", function () {
                item.status = st;
                if (st === "Done") {
                    item.silent = false;
                    item.updateNote = "Marked completed on Bottleneck Radar.";
                }
                addLog(item.flight + " — " + item.taskName + " updated to " + st + ".");
                renderRadar();
            });

            btnGroup.appendChild(btn);
        });

        statusRow.appendChild(stLabel);
        statusRow.appendChild(btnGroup);

        const actions = document.createElement("div");
        actions.classList.add("card-actions");

        const pingBtn = document.createElement("button");
        pingBtn.classList.add("primary-button");
        pingBtn.textContent = "Ping " + item.team;
        pingBtn.addEventListener("click", function () {
            addLog("Sent priority ping to " + item.team + " on " + item.flight + " (" + item.stand + ").");
        });

        const whyBtn = document.createElement("button");
        whyBtn.classList.add("secondary-button");
        whyBtn.textContent = "Why is this priority?";
        whyBtn.addEventListener("click", function () {
            openWhyModal(item);
        });

        const escBtn = document.createElement("button");
        escBtn.classList.add("secondary-button");
        escBtn.textContent = "Escalate";
        escBtn.addEventListener("click", function () {
            addLog("Escalated " + item.flight + " (" + item.taskName + ") to Operations Supervisor.");
        });

        actions.appendChild(pingBtn);
        actions.appendChild(whyBtn);
        actions.appendChild(escBtn);

        card.appendChild(top);
        card.appendChild(meta);
        card.appendChild(badges);
        card.appendChild(heldBox);
        card.appendChild(chain);
        card.appendChild(statusRow);
        card.appendChild(actions);

        radarBoardEl.appendChild(card);

    });

    renderDependencyAlerts();
}


filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
            b.classList.remove("primary-button");
            b.classList.add("secondary-button");
        });

        btn.classList.remove("secondary-button");
        btn.classList.add("primary-button");

        renderRadar();
    });
});


if (simulateBtn) {
    simulateBtn.addEventListener("click", function () {
        radarItems.unshift({
            id: "BN-CASCADE",
            flight: "6E 512",
            stand: "Stand D04",
            aircraft: "Airbus A321neo",
            countdown: "T-19m",
            taskName: "Refueling",
            team: "Fuel Team",
            status: "Dly",
            reason: "Hydrant pressure fault — worst-case dual-gate cascade risk",
            waitingTasks: "Catering, Safety Inspection, Boarding (3 downstream teams)",
            waitingCount: 3,
            impact: "Critical — delays outbound slot and next inbound stand assignment",
            updateNote: "Triggered just now — backup bowser requested",
            silent: true,
            score: 97
        });

        addLog("Worst-Case Cascade simulated on 6E 512 (Stand D04): Refueling hydrant fault blocking 3 teams.");
        renderRadar();
    });
}


if (closeModalBtn && whyModal) {
    closeModalBtn.addEventListener("click", function () {
        whyModal.classList.add("hidden");
    });
}


addLog("Bottleneck Radar live monitoring initialized across all stands.");
updateRadarClock();
setInterval(updateRadarClock, 1000);
renderRadar();