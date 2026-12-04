const fleetWorkspace = {
    "AI 203": {
        heading: "AI 203 • VT-EXN",
        sub: "Stand B12 • Airbus A320neo • Mumbai (BOM) → Delhi (DEL)",
        schedule: "11:15 AM → 12:26 PM",
        stage: "Baggage & Catering Servicing",
        eta: "12:38 PM (+12 min risk)",
        minsLeft: 21,
        delayReason: "Belt loader hydraulic fault on Stand B12",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done", eta: "11:20 AM", dep: "Cleared for deboarding." },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done", eta: "11:32 AM", dep: "Cabin handed to Cleaning." },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done", eta: "11:48 AM", dep: "Fuel slip confirmed." },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done", eta: "11:52 AM", dep: "Cabin ready for Catering." },
            { name: "Catering", team: "Catering Team", role: "catering", status: "WIP", eta: "12:12 PM", dep: "Final galley load underway." },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Dly", eta: "12:24 PM", dep: "Blocks Safety Inspection & Boarding." },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done", eta: "11:58 AM", dep: "Transit check signed off." },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd", eta: "12:26 PM", dep: "Waiting on Baggage & Catering." },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd", eta: "12:34 PM", dep: "Waiting on Safety Inspection." }
        ]
    },
    "BA 417": {
        heading: "BA 417 • G-STBG",
        sub: "Stand A07 • Boeing 777-300ER • London (LHR) → Mumbai (BOM)",
        schedule: "10:40 AM → 12:22 PM",
        stage: "Engineering Sign-Off",
        eta: "12:22 PM (Tight T-17m)",
        minsLeft: 17,
        delayReason: "Avionics panel check still open before Safety Inspection",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done", eta: "10:48 AM", dep: "Cleared." },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done", eta: "11:06 AM", dep: "Cleared." },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done", eta: "11:38 AM", dep: "Cleared." },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done", eta: "11:44 AM", dep: "Cleared." },
            { name: "Catering", team: "Catering Team", role: "catering", status: "Done", eta: "11:52 AM", dep: "Cleared." },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Done", eta: "11:59 AM", dep: "Cleared." },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "WIP", eta: "12:10 PM", dep: "Holding Safety Inspection." },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd", eta: "12:15 PM", dep: "Waiting on Engineering." },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd", eta: "12:20 PM", dep: "Waiting on Safety Inspection." }
        ]
    },
    "EK 602": {
        heading: "EK 602 • A6-EUN",
        sub: "Stand C03 • Airbus A380-800 • Dubai (DXB) → Mumbai (BOM)",
        schedule: "11:10 AM → 12:59 PM",
        stage: "Departure Clearance Ready",
        eta: "12:55 PM (4 min early)",
        minsLeft: 54,
        delayReason: "",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done", eta: "11:18 AM", dep: "Cleared." },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done", eta: "11:34 AM", dep: "Cleared." },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done", eta: "12:04 PM", dep: "Cleared." },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done", eta: "12:10 PM", dep: "Cleared." },
            { name: "Catering", team: "Catering Team", role: "catering", status: "Done", eta: "12:16 PM", dep: "Cleared." },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Done", eta: "12:25 PM", dep: "Cleared." },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done", eta: "12:28 PM", dep: "Cleared." },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Done", eta: "12:35 PM", dep: "Cleared." },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Done", eta: "12:48 PM", dep: "All tasks verified." }
        ]
    },
    "6E 512": {
        heading: "6E 512 • VT-IJD",
        sub: "Stand D04 • Airbus A321neo • Ahmedabad (AMD) → Hyderabad (HYD)",
        schedule: "11:55 AM → 01:19 PM",
        stage: "Active Cabin & Ramp Servicing",
        eta: "01:19 PM (On Schedule)",
        minsLeft: 74,
        delayReason: "",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done", eta: "12:00 PM", dep: "Cleared." },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done", eta: "12:10 PM", dep: "Cleared." },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "WIP", eta: "12:35 PM", dep: "In progress." },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "WIP", eta: "12:32 PM", dep: "In progress." },
            { name: "Catering", team: "Catering Team", role: "catering", status: "Pnd", eta: "12:44 PM", dep: "Queued after Cleaning." },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "WIP", eta: "12:46 PM", dep: "Loading underway." },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done", eta: "12:24 PM", dep: "Cleared." },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd", eta: "12:55 PM", dep: "Queued." },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd", eta: "01:05 PM", dep: "Queued." }
        ]
    },
    "SQ 421": {
        heading: "SQ 421 • 9V-SCF",
        sub: "Stand B05 • Boeing 787-9 • Singapore (SIN) → Mumbai (BOM)",
        schedule: "11:20 AM → 12:46 PM",
        stage: "Catering Recovery",
        eta: "12:56 PM (+10 min risk)",
        minsLeft: 41,
        delayReason: "Galley cart seal replaced due to latch wear",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done", eta: "11:26 AM", dep: "Cleared." },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done", eta: "11:40 AM", dep: "Cleared." },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done", eta: "12:02 PM", dep: "Cleared." },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done", eta: "12:08 PM", dep: "Cleared." },
            { name: "Catering", team: "Catering Team", role: "catering", status: "Dly", eta: "12:30 PM", dep: "Blocking Safety Inspection & Boarding." },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Done", eta: "12:18 PM", dep: "Cleared." },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done", eta: "12:14 PM", dep: "Cleared." },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd", eta: "12:38 PM", dep: "Waiting on Catering." },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd", eta: "12:48 PM", dep: "Waiting on Safety Inspection." }
        ]
    },
    "QR 509": {
        heading: "QR 509 • A7-ALK",
        sub: "Stand A11 • Airbus A350-900 • Doha (DOH) → Delhi (DEL)",
        schedule: "12:02 PM → 01:54 PM",
        stage: "Deboarding & Stand Setup",
        eta: "01:54 PM (On Schedule)",
        minsLeft: 109,
        delayReason: "",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done", eta: "12:06 PM", dep: "Cleared." },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "WIP", eta: "12:20 PM", dep: "Unlocks Cleaning & Catering." },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Pnd", eta: "12:55 PM", dep: "Queued." },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Pnd", eta: "01:02 PM", dep: "Waiting on Deboarding." },
            { name: "Catering", team: "Catering Team", role: "catering", status: "Pnd", eta: "01:12 PM", dep: "Waiting on Deboarding." },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Pnd", eta: "01:18 PM", dep: "Queued." },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Pnd", eta: "01:08 PM", dep: "Queued." },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd", eta: "01:30 PM", dep: "Queued." },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd", eta: "01:40 PM", dep: "Queued." }
        ]
    }
};


const clockEl = document.getElementById("workspace-clock");
const flightSelector = document.getElementById("flight-selector");
const roleSelector = document.getElementById("role-selector");
const roleToast = document.getElementById("role-toast");

const headingEl = document.getElementById("plane-heading");
const subEl = document.getElementById("plane-sub");
const badgeEl = document.getElementById("plane-badge");
const scheduleEl = document.getElementById("meta-schedule");
const stageEl = document.getElementById("meta-stage");
const etaEl = document.getElementById("meta-eta");
const readinessEl = document.getElementById("meta-readiness");

const progressTextEl = document.getElementById("progress-text");
const progressPercentEl = document.getElementById("progress-percent");
const progressFillEl = document.getElementById("progress-fill");
const heldBannerEl = document.getElementById("held-banner");

const kpiDone = document.getElementById("kpi-done");
const kpiWip = document.getElementById("kpi-wip");
const kpiPnd = document.getElementById("kpi-pnd");
const kpiDly = document.getElementById("kpi-dly");
const tasksGrid = document.getElementById("tasks-grid");


function updateClock() {
    const now = new Date();
    clockEl.textContent = now.toLocaleString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}


function widthClassForCount(doneCount) {
    const map = ["w-0", "w-10", "w-20", "w-35", "w-45", "w-55", "w-65", "w-80", "w-90", "w-100"];
    return map[doneCount] || "w-0";
}


function showToast(text) {
    roleToast.textContent = text;
    roleToast.classList.remove("hidden");

    setTimeout(function () {
        roleToast.classList.add("hidden");
    }, 3000);
}


function renderWorkspace() {
    const plane = fleetWorkspace[flightSelector.value];
    const activeRole = roleSelector.value;

    let done = 0;
    let wip = 0;
    let pnd = 0;
    let dly = 0;
    let blocker = null;

    plane.tasks.forEach(function (t) {
        if (t.status === "Done") done = done + 1;
        if (t.status === "WIP") wip = wip + 1;
        if (t.status === "Pnd") pnd = pnd + 1;
        if (t.status === "Dly") {
            dly = dly + 1;
            if (!blocker) blocker = t;
        }
    });

    const pct = Math.round((done / plane.tasks.length) * 100);

    headingEl.textContent = plane.heading;
    subEl.textContent = plane.sub;
    scheduleEl.textContent = plane.schedule;
    stageEl.textContent = plane.stage;
    etaEl.textContent = plane.eta;

    progressTextEl.textContent = done + " of " + plane.tasks.length + " tasks completed";
    progressPercentEl.textContent = pct + "%";

    kpiDone.textContent = done;
    kpiWip.textContent = wip;
    kpiPnd.textContent = pnd;
    kpiDly.textContent = dly;

    progressFillEl.className = "bar-fill " + widthClassForCount(done);

    if (done === plane.tasks.length) {
        badgeEl.className = "status-tag tag-ready";
        badgeEl.textContent = "Ready to Depart";
        readinessEl.textContent = "Ready for Authorized Departure";
        progressFillEl.classList.add("fill-ready");
        heldBannerEl.className = "held-banner held-ready";
        heldBannerEl.textContent = "✓ All 9 ground turnaround tasks cleared. Ready for final departure clearance.";
    } else if (dly > 0 && blocker) {
        badgeEl.className = "status-tag tag-delayed";
        badgeEl.textContent = "Delayed";
        readinessEl.textContent = "Not Ready — Blocker Active";
        progressFillEl.classList.add("fill-delayed");
        heldBannerEl.className = "held-banner held-delayed";
        heldBannerEl.textContent = "Held back by: " + blocker.name + " (" + blocker.team + ") — " + (plane.delayReason || blocker.dep);
    } else if (plane.minsLeft < 30) {
        badgeEl.className = "status-tag tag-risk";
        badgeEl.textContent = "At Risk";
        readinessEl.textContent = "Tight Window (< 30 mins)";
        progressFillEl.classList.add("fill-risk");
        heldBannerEl.className = "held-banner held-risk";
        heldBannerEl.textContent = "At Risk: " + (plane.delayReason || "Open tasks remain with less than 30 minutes to departure.");
    } else {
        badgeEl.className = "status-tag tag-ontrack";
        badgeEl.textContent = "On Track";
        readinessEl.textContent = "In Progress — On Schedule";
        heldBannerEl.className = "held-banner held-normal";
        heldBannerEl.textContent = "Turnaround progressing normally with zero active blockers.";
    }

    tasksGrid.textContent = "";

    plane.tasks.forEach(function (task) {

        const card = document.createElement("article");
        card.classList.add("task-card");

        if (task.status === "Dly") {
            card.classList.add("task-card-delayed");
        } else if (task.status === "Done") {
            card.classList.add("task-card-done");
        }

        const head = document.createElement("div");
        head.classList.add("task-head");

        const title = document.createElement("h3");
        title.textContent = task.name;

        const teamLbl = document.createElement("span");
        teamLbl.classList.add("team-label");
        teamLbl.textContent = task.team;

        head.appendChild(title);
        head.appendChild(teamLbl);

        const detail = document.createElement("p");
        detail.classList.add("task-detail");
        detail.textContent = "ETA: " + task.eta + " • " + task.dep;

        const btnGroup = document.createElement("div");
        btnGroup.classList.add("status-btn-group");

        const statuses = ["Pnd", "WIP", "Done", "Dly"];
        statuses.forEach(function (st) {
            const btn = document.createElement("button");
            btn.classList.add("mini-btn");
            btn.textContent = st;

            if (task.status === st) {
                if (st === "Pnd") btn.classList.add("active-pnd");
                if (st === "WIP") btn.classList.add("active-wip");
                if (st === "Done") btn.classList.add("active-done");
                if (st === "Dly") btn.classList.add("active-dly");
            }

            btn.addEventListener("click", function () {
                const canEdit = (activeRole === "operations" || activeRole === task.role);

                if (!canEdit) {
                    showToast("Read-only visibility: switch Edit Role to " + task.team + " or Operations Lead to update " + task.name + ".");
                    return;
                }

                task.status = st;
                renderWorkspace();
            });

            btnGroup.appendChild(btn);
        });

        const lockNote = document.createElement("span");
        lockNote.classList.add("lock-note");
        lockNote.textContent = (activeRole === "operations" || activeRole === task.role)
            ? "Edit Access: Enabled"
            : "Read-Only (Owned by " + task.team + ")";

        card.appendChild(head);
        card.appendChild(detail);
        card.appendChild(btnGroup);
        card.appendChild(lockNote);

        tasksGrid.appendChild(card);

    });
}


flightSelector.addEventListener("change", renderWorkspace);
roleSelector.addEventListener("change", renderWorkspace);

updateClock();
setInterval(updateClock, 1000);
renderWorkspace();