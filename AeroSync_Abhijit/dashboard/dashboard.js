const roleMeta = {
    operations: { name: "Operations Lead", initials: "OL", access: "Full Coordination Edit" },
    ground: { name: "Ground Ops", initials: "GO", access: "Edit: Ground Ops Only" },
    fuel: { name: "Fuel Team", initials: "FT", access: "Edit: Refueling Only" },
    cleaning: { name: "Cleaning Crew", initials: "CC", access: "Edit: Cleaning Only" },
    catering: { name: "Catering Team", initials: "CT", access: "Edit: Catering Only" },
    baggage: { name: "Baggage Team", initials: "BT", access: "Edit: Baggage Only" },
    engineering: { name: "Engineering", initials: "EN", access: "Edit: Maintenance Only" },
    safety: { name: "Safety Officer", initials: "SO", access: "Edit: Safety Inspection Only" },
    gate: { name: "Gate Staff", initials: "GS", access: "Edit: Boarding Only" }
};


const flights = [
    {
        code: "AI 203",
        stand: "Stand B12",
        aircraft: "Airbus A320neo",
        depTime: "12:26 PM",
        minsLeft: 21,
        delayReason: "Belt loader hydraulic fault on Stand B12",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done" },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done" },
            { name: "Catering", team: "Catering", role: "catering", status: "WIP" },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Dly" },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done" },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd" },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd" }
        ]
    },
    {
        code: "BA 417",
        stand: "Stand A07",
        aircraft: "Boeing 777-300ER",
        depTime: "12:22 PM",
        minsLeft: 17,
        delayReason: "Awaiting avionics reset sign-off before Safety Inspection",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done" },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done" },
            { name: "Catering", team: "Catering", role: "catering", status: "Done" },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Done" },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "WIP" },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd" },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd" }
        ]
    },
    {
        code: "EK 602",
        stand: "Stand C03",
        aircraft: "Airbus A380-800",
        depTime: "12:59 PM",
        minsLeft: 54,
        delayReason: "",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done" },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done" },
            { name: "Catering", team: "Catering", role: "catering", status: "Done" },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Done" },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done" },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Done" },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Done" }
        ]
    },
    {
        code: "6E 512",
        stand: "Stand D04",
        aircraft: "Airbus A321neo",
        depTime: "01:19 PM",
        minsLeft: 74,
        delayReason: "",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "WIP" },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "WIP" },
            { name: "Catering", team: "Catering", role: "catering", status: "Pnd" },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "WIP" },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done" },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd" },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd" }
        ]
    },
    {
        code: "SQ 421",
        stand: "Stand B05",
        aircraft: "Boeing 787-9",
        depTime: "12:46 PM",
        minsLeft: 41,
        delayReason: "Galley cart seal replaced due to latch wear",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Done" },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Done" },
            { name: "Catering", team: "Catering", role: "catering", status: "Dly" },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Done" },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Done" },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd" },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd" }
        ]
    },
    {
        code: "QR 509",
        stand: "Stand A11",
        aircraft: "Airbus A350-900",
        depTime: "01:54 PM",
        minsLeft: 109,
        delayReason: "",
        tasks: [
            { name: "Landing & Gate Docking", team: "Ground Ops", role: "ground", status: "Done" },
            { name: "Passenger Deboarding", team: "Ground Ops", role: "ground", status: "WIP" },
            { name: "Refueling", team: "Fuel Team", role: "fuel", status: "Pnd" },
            { name: "Cleaning", team: "Cleaning Crew", role: "cleaning", status: "Pnd" },
            { name: "Catering", team: "Catering", role: "catering", status: "Pnd" },
            { name: "Baggage Handling", team: "Baggage Team", role: "baggage", status: "Pnd" },
            { name: "Maintenance Check", team: "Engineering", role: "engineering", status: "Pnd" },
            { name: "Safety Inspection", team: "Safety Officer", role: "safety", status: "Pnd" },
            { name: "Boarding", team: "Gate Staff", role: "gate", status: "Pnd" }
        ]
    }
];


const roleSelect = document.getElementById("role-select");
const roleInitials = document.getElementById("role-initials");
const roleDisplayName = document.getElementById("role-display-name");
const roleAccessLabel = document.getElementById("role-access-label");
const liveClock = document.getElementById("live-clock");
const permissionToast = document.getElementById("permission-toast");

const kpiTotal = document.getElementById("kpi-total");
const kpiReady = document.getElementById("kpi-ready");
const kpiRisk = document.getElementById("kpi-risk");
const kpiDelayed = document.getElementById("kpi-delayed");
const kpiPending = document.getElementById("kpi-pending");

const boardEl = document.getElementById("turnaround-board");
const priorityStripEl = document.getElementById("priority-strip");
const distBarsEl = document.getElementById("distribution-bars");
const alertsEl = document.getElementById("operational-alerts");

const whyModal = document.getElementById("why-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal-btn");


function updateClock() {
    const now = new Date();
    liveClock.textContent = now.toLocaleString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}


function formatCountdown(mins) {
    if (mins >= 60) {
        const hrs = Math.floor(mins / 60);
        const rem = mins % 60;
        return "T-" + hrs + "h " + rem + "m";
    }
    return "T-" + mins + "m";
}


function widthClassForPercent(percent) {
    const stepped = Math.round(percent / 5) * 5;
    const bounded = Math.max(0, Math.min(100, stepped));
    return "w-" + bounded;
}


function showPermissionMessage(text) {
    permissionToast.textContent = text;
    permissionToast.classList.remove("hidden");

    setTimeout(function () {
        permissionToast.classList.add("hidden");
    }, 3000);
}


function evaluateFlight(flight) {
    let doneCount = 0;
    let delayedTask = null;
    let firstOpenTask = null;

    flight.tasks.forEach(function (t) {
        if (t.status === "Done") {
            doneCount = doneCount + 1;
        } else {
            if (!firstOpenTask) {
                firstOpenTask = t;
            }
            if (t.status === "Dly" && !delayedTask) {
                delayedTask = t;
            }
        }
    });

    const percent = Math.round((doneCount / flight.tasks.length) * 100);
    let state = "On Track";

    if (doneCount === flight.tasks.length) {
        state = "Ready to Depart";
    } else if (delayedTask) {
        state = "Delayed";
    } else if (flight.minsLeft < 30) {
        state = "At Risk";
    }

    return {
        doneCount: doneCount,
        totalCount: flight.tasks.length,
        percent: percent,
        state: state,
        blockerTask: delayedTask || firstOpenTask
    };
}


function openWhyModal(item, rank) {
    modalTitle.textContent = "Why Priority #" + rank + " — " + item.flight.code + " (" + item.task.name + ")";
    modalBody.textContent = "";

    const lines = [
        "Total Smart Priority Score: " + item.score + " / 100",
        "Urgency (" + item.urgency + " pts): Departure in " + formatCountdown(item.flight.minsLeft) + " (" + item.flight.depTime + ").",
        "Dependency (" + item.dependency + " pts): " + item.downstreamCount + " downstream turnaround task(s) waiting for completion.",
        "Impact (" + item.impact + " pts): Affects " + item.flight.stand + " turnaround readiness (" + item.flight.aircraft + ").",
        "Delay Status (" + item.delayPts + " pts): Current status is " + item.task.status + (item.flight.delayReason ? " — " + item.flight.delayReason : "."),
        "Responsibility: " + item.task.team + " must act or coordinate with Operations Lead."
    ];

    lines.forEach(function (txt) {
        const div = document.createElement("div");
        div.classList.add("factor-row");
        div.textContent = txt;
        modalBody.appendChild(div);
    });

    whyModal.classList.remove("hidden");
}


function renderAll() {
    const activeRole = roleSelect.value;
    const roleInfo = roleMeta[activeRole] || roleMeta.operations;

    roleInitials.textContent = roleInfo.initials;
    roleDisplayName.textContent = roleInfo.name;
    roleAccessLabel.textContent = roleInfo.access;

    let readyTotal = 0;
    let riskTotal = 0;
    let delayedTotal = 0;

    let countDone = 0;
    let countWip = 0;
    let countPnd = 0;
    let countDly = 0;

    const priorityCandidates = [];
    const alertItems = [];

    boardEl.textContent = "";

    flights.forEach(function (flight) {

        const info = evaluateFlight(flight);

        if (info.state === "Ready to Depart") {
            readyTotal = readyTotal + 1;
        } else if (info.state === "Delayed") {
            delayedTotal = delayedTotal + 1;
        } else if (info.state === "At Risk") {
            riskTotal = riskTotal + 1;
        }

        flight.tasks.forEach(function (task, idx) {
            if (task.status === "Done") {
                countDone = countDone + 1;
            } else if (task.status === "WIP") {
                countWip = countWip + 1;
            } else if (task.status === "Pnd") {
                countPnd = countPnd + 1;
            } else if (task.status === "Dly") {
                countDly = countDly + 1;
            }

            if (task.status === "Dly" || (flight.minsLeft < 30 && task.status !== "Done" && task === info.blockerTask)) {
                const urgency = flight.minsLeft <= 25 ? 30 : (flight.minsLeft <= 45 ? 22 : 14);
                const downstreamCount = flight.tasks.length - 1 - idx;
                const dependency = Math.min(25, downstreamCount * 6 + 7);
                const impact = task.status === "Dly" ? 20 : 15;
                const delayPts = task.status === "Dly" ? 20 : 10;

                priorityCandidates.push({
                    flight: flight,
                    task: task,
                    downstreamCount: downstreamCount,
                    urgency: urgency,
                    dependency: dependency,
                    impact: impact,
                    delayPts: delayPts,
                    score: urgency + dependency + impact + delayPts
                });
            }
        });

        if (info.state === "Delayed" && info.blockerTask) {
            alertItems.push({
                type: "delayed",
                headline: flight.code + " (" + flight.stand + ") — " + info.blockerTask.name + " [" + info.blockerTask.team + "] is Delayed",
                detail: (flight.delayReason || "Blocker reported on stand") + " • Target departure " + flight.depTime + " (" + formatCountdown(flight.minsLeft) + ")"
            });
        } else if (info.state === "At Risk" && info.blockerTask) {
            const remaining = info.totalCount - info.doneCount;
            alertItems.push({
                type: "risk",
                headline: flight.code + " (" + flight.stand + ") At Risk — departs in " + flight.minsLeft + "m with " + remaining + " unfinished tasks",
                detail: "Held back by: " + info.blockerTask.name + " — " + info.blockerTask.team
            });
        }

        const card = document.createElement("article");
        card.classList.add("plane-card");

        if (info.state === "Delayed") {
            card.classList.add("plane-delayed");
        } else if (info.state === "At Risk") {
            card.classList.add("plane-risk");
        } else if (info.state === "Ready to Depart") {
            card.classList.add("plane-ready");
        } else {
            card.classList.add("plane-ontrack");
        }

        const top = document.createElement("div");
        top.classList.add("plane-top");

        const flightLink = document.createElement("a");
        flightLink.href = "../aircraft-360/aircraft-360.html";
        flightLink.classList.add("plane-flight");
        flightLink.textContent = flight.code;

        const statusBadge = document.createElement("span");
        statusBadge.classList.add("status-tag");
        if (info.state === "Delayed") {
            statusBadge.classList.add("tag-delayed");
        } else if (info.state === "At Risk") {
            statusBadge.classList.add("tag-risk");
        } else if (info.state === "Ready to Depart") {
            statusBadge.classList.add("tag-ready");
        } else {
            statusBadge.classList.add("tag-ontrack");
        }
        statusBadge.textContent = info.state;

        top.appendChild(flightLink);
        top.appendChild(statusBadge);

        const meta = document.createElement("p");
        meta.classList.add("plane-meta");
        meta.textContent = flight.stand + " • " + flight.aircraft + " • Dep " + flight.depTime;

        const countdown = document.createElement("span");
        countdown.classList.add("countdown-pill");
        if (info.state === "Delayed") {
            countdown.classList.add("cd-delayed");
        } else if (info.state === "At Risk") {
            countdown.classList.add("cd-risk");
        } else {
            countdown.classList.add("cd-normal");
        }
        countdown.textContent = formatCountdown(flight.minsLeft);

        const progRow = document.createElement("div");
        progRow.classList.add("progress-row");

        const progLeft = document.createElement("span");
        progLeft.textContent = info.doneCount + " of " + info.totalCount + " tasks completed";

        const progRight = document.createElement("span");
        progRight.textContent = info.percent + "%";

        progRow.appendChild(progLeft);
        progRow.appendChild(progRight);

        const barTrack = document.createElement("div");
        barTrack.classList.add("bar-track");

        const barFill = document.createElement("div");
        barFill.classList.add("bar-fill");
        barFill.classList.add(widthClassForPercent(info.percent));
        if (info.state === "Delayed") {
            barFill.classList.add("fill-delayed");
        } else if (info.state === "At Risk") {
            barFill.classList.add("fill-risk");
        } else if (info.state === "Ready to Depart") {
            barFill.classList.add("fill-ready");
        }

        barTrack.appendChild(barFill);

        const heldBanner = document.createElement("div");
        heldBanner.classList.add("held-banner");

        if (info.state === "Delayed" && info.blockerTask) {
            heldBanner.classList.add("held-delayed");
            const ht = document.createElement("span");
            ht.classList.add("held-title");
            ht.textContent = "Held back by: " + info.blockerTask.name + " — " + info.blockerTask.team;
            const hr = document.createElement("span");
            hr.textContent = "Delay reason: " + (flight.delayReason || "Reported delayed by team");
            heldBanner.appendChild(ht);
            heldBanner.appendChild(hr);
        } else if (info.state === "At Risk" && info.blockerTask) {
            heldBanner.classList.add("held-risk");
            const ht = document.createElement("span");
            ht.classList.add("held-title");
            ht.textContent = "Held back by: " + info.blockerTask.name + " — " + info.blockerTask.team;
            const hr = document.createElement("span");
            hr.textContent = flight.delayReason || "Departure under 30 mins with open tasks.";
            heldBanner.appendChild(ht);
            heldBanner.appendChild(hr);
        } else if (info.state === "Ready to Depart") {
            heldBanner.classList.add("held-ready");
            heldBanner.textContent = "✓ Ready for final departure clearance";
        } else {
            heldBanner.classList.add("held-normal");
            heldBanner.textContent = "Turnaround progressing normally";
        }

        const taskList = document.createElement("div");
        taskList.classList.add("task-list");

        flight.tasks.forEach(function (task) {

            const row = document.createElement("div");
            row.classList.add("task-row");
            if (task.status === "Dly") {
                row.classList.add("task-row-delayed");
            }

            const leftText = document.createElement("div");

            const nameSpan = document.createElement("span");
            nameSpan.classList.add("task-name");
            nameSpan.textContent = task.name;

            const teamSpan = document.createElement("span");
            teamSpan.classList.add("task-team");
            teamSpan.textContent = task.team + " • " + task.status;

            leftText.appendChild(nameSpan);
            leftText.appendChild(teamSpan);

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
                    const allowed = (activeRole === "operations" || activeRole === task.role);

                    if (!allowed) {
                        showPermissionMessage("Shared visibility active: switch role to " + task.team + " or Operations Lead to edit " + task.name + ".");
                        return;
                    }

                    task.status = st;
                    renderAll();
                });

                btnGroup.appendChild(btn);
            });

            row.appendChild(leftText);
            row.appendChild(btnGroup);
            taskList.appendChild(row);

        });

        card.appendChild(top);
        card.appendChild(meta);
        card.appendChild(countdown);
        card.appendChild(progRow);
        card.appendChild(barTrack);
        card.appendChild(heldBanner);
        card.appendChild(taskList);

        boardEl.appendChild(card);

    });

    kpiTotal.textContent = flights.length;
    kpiReady.textContent = readyTotal;
    kpiRisk.textContent = riskTotal;
    kpiDelayed.textContent = delayedTotal;
    kpiPending.textContent = countPnd;

    renderPriorityStrip(priorityCandidates);
    renderDistribution(countDone, countWip, countPnd, countDly);
    renderAlerts(alertItems);
}


function renderPriorityStrip(candidates) {
    priorityStripEl.textContent = "";

    const sorted = candidates.slice().sort(function (a, b) {
        return b.score - a.score;
    });

    if (sorted.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("priority-sub");
        empty.textContent = "No active bottlenecks or at-risk turnarounds right now.";
        priorityStripEl.appendChild(empty);
        return;
    }

    sorted.forEach(function (item, index) {

        const row = document.createElement("div");
        row.classList.add("priority-row");
        if (item.task.status === "Dly") {
            row.classList.add("priority-row-critical");
        }

        const left = document.createElement("div");

        const title = document.createElement("div");
        title.classList.add("priority-title");

        const rank = document.createElement("span");
        rank.classList.add("priority-rank");
        rank.textContent = "#" + (index + 1);

        const text = document.createElement("span");
        text.textContent = item.flight.code + " (" + item.flight.stand + ") — " + item.task.name + " [" + item.task.team + "]";

        title.appendChild(rank);
        title.appendChild(text);

        const sub = document.createElement("p");
        sub.classList.add("priority-sub");
        sub.textContent = "Departs in " + formatCountdown(item.flight.minsLeft) + " • Blocks " + item.downstreamCount + " downstream task(s)";

        left.appendChild(title);
        left.appendChild(sub);

        const actions = document.createElement("div");
        actions.classList.add("priority-actions");

        const score = document.createElement("span");
        score.classList.add("score-pill");
        score.textContent = "Score: " + item.score + "/100";

        const whyBtn = document.createElement("button");
        whyBtn.classList.add("secondary-button");
        whyBtn.textContent = "Why is this priority?";
        whyBtn.addEventListener("click", function () {
            openWhyModal(item, index + 1);
        });

        actions.appendChild(score);
        actions.appendChild(whyBtn);

        row.appendChild(left);
        row.appendChild(actions);
        priorityStripEl.appendChild(row);

    });
}


function renderDistribution(done, wip, pnd, dly) {
    distBarsEl.textContent = "";

    const total = done + wip + pnd + dly;

    const rows = [
        { label: "Completed", count: done, colorClass: "fill-ready" },
        { label: "In Progress", count: wip, colorClass: "bar-fill" },
        { label: "Pending", count: pnd, colorClass: "fill-risk" },
        { label: "Delayed", count: dly, colorClass: "fill-delayed" }
    ];

    rows.forEach(function (r) {
        const pct = total > 0 ? Math.round((r.count / total) * 100) : 0;

        const row = document.createElement("div");
        row.classList.add("dist-row");

        const lbl = document.createElement("span");
        lbl.textContent = r.label;

        const track = document.createElement("div");
        track.classList.add("bar-track");

        const fill = document.createElement("div");
        fill.classList.add("bar-fill");
        fill.classList.add(r.colorClass);
        fill.classList.add(widthClassForPercent(pct));

        track.appendChild(fill);

        const num = document.createElement("span");
        num.classList.add("dist-count");
        num.textContent = r.count;

        row.appendChild(lbl);
        row.appendChild(track);
        row.appendChild(num);

        distBarsEl.appendChild(row);
    });
}


function renderAlerts(items) {
    alertsEl.textContent = "";

    if (items.length === 0) {
        const ok = document.createElement("div");
        ok.classList.add("alert-card");
        ok.textContent = "All monitored turnarounds are clear of delays and urgent alerts.";
        alertsEl.appendChild(ok);
        return;
    }

    items.forEach(function (al) {
        const card = document.createElement("div");
        card.classList.add("alert-card");
        if (al.type === "delayed") {
            card.classList.add("alert-card-delayed");
        }

        const strong = document.createElement("strong");
        strong.textContent = al.headline;

        const span = document.createElement("span");
        span.textContent = al.detail;

        card.appendChild(strong);
        card.appendChild(span);
        alertsEl.appendChild(card);
    });
}


function getInitialRole() {
    const search = window.location.search;
    if (search.indexOf("role=") !== -1) {
        const raw = search.split("role=")[1].split("&")[0];
        if (raw === "maintenance") return "engineering";
        if (raw === "refueling") return "fuel";
        if (raw === "ramp") return "baggage";
        if (roleMeta[raw]) return raw;
    }
    return "operations";
}


roleSelect.addEventListener("change", renderAll);

closeModalBtn.addEventListener("click", function () {
    whyModal.classList.add("hidden");
});

roleSelect.value = getInitialRole();
updateClock();
setInterval(updateClock, 1000);
renderAll();