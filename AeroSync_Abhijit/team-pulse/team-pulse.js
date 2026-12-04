const pulseEntries = [
    {
        time: "12:03 PM",
        team: "Baggage Team",
        flight: "AI 203",
        status: "Dly",
        notify: "Operations Lead",
        comment: "Belt loader hydraulic fault on Stand B12; awaiting spare unit from Stand B14.",
        proof: "FaultTicket_B12_402.pdf"
    },
    {
        time: "11:58 AM",
        team: "Catering Team",
        flight: "SQ 421",
        status: "Dly",
        notify: "Safety Officer",
        comment: "Galley cart seal replaced due to latch wear; completing final temperature verification.",
        proof: "SealCheck_SQ421.jpg"
    },
    {
        time: "11:54 AM",
        team: "Engineering",
        flight: "BA 417",
        status: "WIP",
        notify: "Safety Officer",
        comment: "Avionics reset running on Stand A07; estimated sign-off in 6 minutes.",
        proof: "TechLog_BA417_88"
    },
    {
        time: "11:48 AM",
        team: "Gate Staff",
        flight: "EK 602",
        status: "Done",
        notify: "Operations Lead",
        comment: "Final boarding count reconciled; Stand C03 cleared for departure authorization.",
        proof: "BoardingManifest_EK602.pdf"
    }
];


const clockEl = document.getElementById("pulse-clock");
const pulseForm = document.getElementById("pulse-form");
const feedFilter = document.getElementById("feed-filter");
const feedListEl = document.getElementById("shared-feed-list");

const kpiTotal = document.getElementById("pulse-kpi-total");
const kpiBlockers = document.getElementById("pulse-kpi-blockers");
const kpiProof = document.getElementById("pulse-kpi-proof");


function updateClock() {
    if (!clockEl) {
        return;
    }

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


function renderFeed() {
    let blockerCount = 0;
    let proofCount = 0;

    pulseEntries.forEach(function (entry) {
        if (entry.status === "Dly") {
            blockerCount = blockerCount + 1;
        }
        if (entry.proof !== "") {
            proofCount = proofCount + 1;
        }
    });

    if (kpiTotal) kpiTotal.textContent = pulseEntries.length;
    if (kpiBlockers) kpiBlockers.textContent = blockerCount;
    if (kpiProof) kpiProof.textContent = proofCount;

    if (!feedListEl || !feedFilter) {
        return;
    }

    const filterVal = feedFilter.value;
    feedListEl.textContent = "";

    const visible = pulseEntries.filter(function (entry) {
        return filterVal === "ALL" || entry.flight === filterVal;
    });

    visible.forEach(function (entry) {

        const card = document.createElement("div");
        card.classList.add("feed-entry");

        if (entry.status === "Done") {
            card.classList.add("entry-done");
        } else if (entry.status === "Dly") {
            card.classList.add("entry-dly");
        }

        const top = document.createElement("div");
        top.classList.add("entry-top");

        const title = document.createElement("strong");
        title.textContent = entry.flight + " • " + entry.team + " [" + entry.status + "]";

        const time = document.createElement("span");
        time.classList.add("entry-time");
        time.textContent = entry.time;

        top.appendChild(title);
        top.appendChild(time);

        const body = document.createElement("p");
        body.classList.add("entry-body");
        body.textContent = entry.comment;

        const meta = document.createElement("p");
        meta.classList.add("entry-meta");
        meta.textContent = "Notified: " + entry.notify + (entry.proof ? " • Proof: " + entry.proof : "");

        card.appendChild(top);
        card.appendChild(body);
        card.appendChild(meta);

        feedListEl.appendChild(card);

    });
}


if (pulseForm) {
    pulseForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const commentText = document.getElementById("pulse-comment").value.trim();
        if (commentText === "") {
            return;
        }

        const now = new Date();
        const stamp = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

        pulseEntries.unshift({
            time: stamp,
            team: document.getElementById("pulse-team").value,
            flight: document.getElementById("pulse-flight").value,
            status: document.getElementById("pulse-status").value,
            notify: document.getElementById("pulse-notify").value,
            comment: commentText,
            proof: document.getElementById("pulse-proof").value.trim()
        });

        pulseForm.reset();
        renderFeed();

    });
}


if (feedFilter) {
    feedFilter.addEventListener("change", renderFeed);
}

updateClock();
setInterval(updateClock, 1000);
renderFeed();