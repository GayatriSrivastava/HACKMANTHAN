const timelines = {
    "AI 203": {
        heading: "AI 203 (Stand B12) — Expected vs Actual Turnaround Timeline",
        dep: "12:26 PM",
        variance: "+12 min",
        delayedCount: 1,
        ontimeCount: 3,
        stages: [
            { name: "Landing, Docking & Deboarding (Ground Ops)", pStart: "11:15 AM", aStart: "11:15 AM", pEnd: "11:32 AM", aEnd: "11:32 AM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Refueling & Cabin Cleaning", pStart: "11:34 AM", aStart: "11:34 AM", pEnd: "11:52 AM", aEnd: "11:52 AM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Catering & Galley Restock", pStart: "11:52 AM", aStart: "11:54 AM", pEnd: "12:12 PM", aEnd: "In Progress", state: "In Progress", pW: "w-85", aW: "w-70" },
            { name: "Baggage Handling (Stand B12)", pStart: "11:45 AM", aStart: "11:48 AM", pEnd: "12:08 PM", aEnd: "Est. 12:24 PM", state: "Delayed (+16m)", pW: "w-70", aW: "w-100" },
            { name: "Safety Inspection & Boarding", pStart: "12:12 PM", aStart: "Waiting", pEnd: "12:24 PM", aEnd: "Upcoming", state: "Upcoming (Blocked)", pW: "w-50", aW: "w-25" }
        ],
        audit: [
            "11:52 AM — Cleaning Crew marked cabin ready and notified Catering Team.",
            "11:56 AM — Baggage Team reported belt loader hydraulic fault on Stand B12.",
            "11:59 AM — Operations Lead notified of dependency delay impacting Safety Inspection & Boarding.",
            "12:02 PM — Baggage Supervisor acknowledged issue and dispatched backup loader from Stand B14."
        ]
    },
    "SQ 421": {
        heading: "SQ 421 (Stand B05) — Expected vs Actual Turnaround Timeline",
        dep: "12:46 PM",
        variance: "+10 min",
        delayedCount: 1,
        ontimeCount: 3,
        stages: [
            { name: "Docking & Deboarding (Ground Ops)", pStart: "11:20 AM", aStart: "11:20 AM", pEnd: "11:40 AM", aEnd: "11:40 AM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Refueling & Cleaning", pStart: "11:42 AM", aStart: "11:42 AM", pEnd: "12:08 PM", aEnd: "12:08 PM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Catering (Galley Cart Seal Replacement)", pStart: "12:00 PM", aStart: "12:05 PM", pEnd: "12:18 PM", aEnd: "Est. 12:30 PM", state: "Delayed (+12m)", pW: "w-70", aW: "w-100" },
            { name: "Safety Inspection & Boarding", pStart: "12:22 PM", aStart: "Waiting", pEnd: "12:44 PM", aEnd: "Upcoming", state: "Upcoming (Blocked)", pW: "w-50", aW: "w-25" }
        ],
        audit: [
            "10:42 AM — Catering team updated task status regarding cart latch wear.",
            "10:45 AM — Operations notified of a dependency delay affecting Safety Inspection.",
            "10:48 AM — Responsible team acknowledged the issue and initiated seal swap."
        ]
    },
    "BA 417": {
        heading: "BA 417 (Stand A07) — Expected vs Actual Turnaround Timeline",
        dep: "12:22 PM",
        variance: "At Risk (T-17m)",
        delayedCount: 0,
        ontimeCount: 3,
        stages: [
            { name: "Docking, Fueling & Cleaning", pStart: "10:40 AM", aStart: "10:40 AM", pEnd: "11:44 AM", aEnd: "11:44 AM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Catering & Baggage", pStart: "11:35 AM", aStart: "11:35 AM", pEnd: "11:59 AM", aEnd: "11:59 AM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Maintenance Check (Engineering)", pStart: "11:45 AM", aStart: "11:50 AM", pEnd: "12:05 PM", aEnd: "In Progress", state: "Upcoming (Tight)", pW: "w-85", aW: "w-70" },
            { name: "Safety Inspection & Boarding", pStart: "12:08 PM", aStart: "Waiting", pEnd: "12:20 PM", aEnd: "Upcoming", state: "Upcoming (Waiting)", pW: "w-50", aW: "w-25" }
        ],
        audit: [
            "11:59 AM — Baggage Team completed wide-body container load on Stand A07.",
            "12:01 PM — Operations flagged BA 417 as At Risk (< 30 mins with 3 open tasks).",
            "12:04 PM — Engineering Lead confirmed final avionics check underway."
        ]
    },
    "EK 602": {
        heading: "EK 602 (Stand C03) — Expected vs Actual Turnaround Timeline",
        dep: "12:59 PM",
        variance: "-4 min (Early)",
        delayedCount: 0,
        ontimeCount: 4,
        stages: [
            { name: "Docking & Deboarding", pStart: "11:10 AM", aStart: "11:10 AM", pEnd: "11:34 AM", aEnd: "11:34 AM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Refueling, Cleaning & Catering", pStart: "11:36 AM", aStart: "11:35 AM", pEnd: "12:20 PM", aEnd: "12:16 PM", state: "Completed Early", pW: "w-100", aW: "w-100" },
            { name: "Baggage & Maintenance Check", pStart: "11:50 AM", aStart: "11:48 AM", pEnd: "12:30 PM", aEnd: "12:28 PM", state: "Completed On Time", pW: "w-100", aW: "w-100" },
            { name: "Safety Inspection & Boarding", pStart: "12:30 PM", aStart: "12:29 PM", pEnd: "12:52 PM", aEnd: "12:48 PM", state: "Completed Early", pW: "w-100", aW: "w-100" }
        ],
        audit: [
            "12:16 PM — Catering and Cleaning cleared Stand C03 four minutes ahead of plan.",
            "12:35 PM — Safety Officer signed off cabin and ramp walkaround.",
            "12:48 PM — Gate Staff completed boarding; flight ready for final departure clearance."
        ]
    }
};


const clockEl = document.getElementById("timeline-clock");
const flightSelect = document.getElementById("timeline-flight");
const headingEl = document.getElementById("timeline-heading");
const rowsEl = document.getElementById("timeline-rows");
const auditEl = document.getElementById("audit-list");

const kpiDep = document.getElementById("tl-kpi-dep");
const kpiVar = document.getElementById("tl-kpi-var");
const kpiDelayed = document.getElementById("tl-kpi-delayed");
const kpiOntime = document.getElementById("tl-kpi-ontime");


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


function renderTimeline() {
    const data = timelines[flightSelect.value];

    headingEl.textContent = data.heading;
    kpiDep.textContent = data.dep;
    kpiVar.textContent = data.variance;
    kpiDelayed.textContent = data.delayedCount;
    kpiOntime.textContent = data.ontimeCount;

    rowsEl.textContent = "";
    auditEl.textContent = "";

    data.stages.forEach(function (st) {

        const row = document.createElement("div");
        row.classList.add("t-row");

        const isDelayed = st.state.indexOf("Delayed") !== -1;
        const isUpcoming = st.state.indexOf("Upcoming") !== -1 || st.state.indexOf("In Progress") !== -1;

        if (isDelayed) {
            row.classList.add("t-row-delayed");
        }

        const top = document.createElement("div");
        top.classList.add("t-row-top");

        const nameEl = document.createElement("strong");
        nameEl.textContent = st.name;

        const stateEl = document.createElement("span");
        if (isDelayed) {
            stateEl.classList.add("status-delay");
        } else if (isUpcoming) {
            stateEl.classList.add("status-upcoming");
        } else {
            stateEl.classList.add("status-ok");
        }
        stateEl.textContent = st.state;

        top.appendChild(nameEl);
        top.appendChild(stateEl);

        const times = document.createElement("div");
        times.classList.add("t-times");

        const c1 = document.createElement("span");
        c1.textContent = "Planned Start: " + st.pStart;
        const c2 = document.createElement("span");
        c2.textContent = "Actual Start: " + st.aStart;
        const c3 = document.createElement("span");
        c3.textContent = "Planned End: " + st.pEnd;
        const c4 = document.createElement("span");
        c4.textContent = "Actual End: " + st.aEnd;

        times.appendChild(c1);
        times.appendChild(c2);
        times.appendChild(c3);
        times.appendChild(c4);

        const pRow = document.createElement("div");
        pRow.classList.add("bar-label-row");
        const pLbl = document.createElement("span");
        pLbl.textContent = "Planned";
        const pTrack = document.createElement("div");
        pTrack.classList.add("bar-track");
        const pBar = document.createElement("div");
        pBar.classList.add("bar-planned");
        pBar.classList.add(st.pW);
        pTrack.appendChild(pBar);
        pRow.appendChild(pLbl);
        pRow.appendChild(pTrack);

        const aRow = document.createElement("div");
        aRow.classList.add("bar-label-row");
        const aLbl = document.createElement("span");
        aLbl.textContent = "Actual";
        const aTrack = document.createElement("div");
        aTrack.classList.add("bar-track");
        const aBar = document.createElement("div");
        aBar.classList.add(isDelayed ? "bar-delayed" : (isUpcoming ? "bar-upcoming" : "bar-actual"));
        aBar.classList.add(st.aW);
        aTrack.appendChild(aBar);
        aRow.appendChild(aLbl);
        aRow.appendChild(aTrack);

        row.appendChild(top);
        row.appendChild(times);
        row.appendChild(pRow);
        row.appendChild(aRow);

        rowsEl.appendChild(row);

    });

    data.audit.forEach(function (entry) {
        const li = document.createElement("li");
        li.textContent = entry;
        auditEl.appendChild(li);
    });
}


flightSelect.addEventListener("change", renderTimeline);

updateClock();
setInterval(updateClock, 1000);
renderTimeline();