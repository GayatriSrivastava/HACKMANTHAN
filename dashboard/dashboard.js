
const aircraftData = [

    {
        flight: "AI-101",
        gate: "A1",
        departure: "12:30 PM",
        progress: 92,
        status: "On Track",
        statusClass: "green-status",
        progressClass: ""
    },

    {
        flight: "6E-245",
        gate: "B2",
        departure: "12:45 PM",
        progress: 68,
        status: "At Risk",
        statusClass: "orange-status",
        progressClass: "warning"
    },

    {
        flight: "IX-732",
        gate: "C3",
        departure: "12:00 PM",
        progress: 45,
        status: "Delayed",
        statusClass: "red-status",
        progressClass: "danger"
    }

];


const aircraftList = document.getElementById("aircraftList");

const alertList = document.getElementById("alertList");

const teamGrid = document.getElementById("teamGrid");


function displayAircraft(data) {

    aircraftList.innerHTML = "";

    data.forEach(function(aircraft) {

        const row = document.createElement("a");

        row.className = "aircraft-row";

        row.href = "../aircraft-workspace/workspace.html";

        row.innerHTML = `
            <div class="flight-name">
                <div class="flight-image">✈</div>
                <strong>${aircraft.flight}</strong>
            </div>

            <div class="flight-gate">
                <strong>Gate ${aircraft.gate}</strong>
                <small>Departure ${aircraft.departure}</small>
            </div>

            <div class="progress-info">
                <strong>${aircraft.progress}%</strong>

                <div class="progress-bar">
                    <div class="progress-fill ${aircraft.progressClass}"
                         style="width:${aircraft.progress}%"></div>
                </div>
            </div>

            <span class="status ${aircraft.statusClass}">
                ${aircraft.status}
            </span>
        `;

        aircraftList.appendChild(row);

    });

}


function displayAlerts() {

    const alerts = [

        {
            title: "Delayed Maintenance Approval",
            flight: "IX-732",
            gate: "C3",
            delay: "+32 min",
            description: "Maintenance approval is pending from the engineering team.",
            type: ""
        },

        {
            title: "Pending Baggage Loading",
            flight: "AI-101",
            gate: "A1",
            delay: "+18 min",
            description: "Baggage loading is still in progress.",
            type: "warning-alert"
        }

    ];


    alerts.forEach(function(alert) {

        const card = document.createElement("div");

        card.className = "alert-card " + alert.type;

        card.innerHTML = `
            <h3>${alert.title}</h3>

            <p>${alert.flight} · Gate ${alert.gate}</p>

            <strong>${alert.delay}</strong>

            <p>${alert.description}</p>

            <a href="../bottleneck-radar/bottleneck.html">
                Investigate Issue →
            </a>
        `;

        alertList.appendChild(card);

    });

}


function displayTeams() {

    const teams = [

        { name: "Ground Handling", icon: "👷", tasks: 12, progress: 90 },
        { name: "Cleaning", icon: "🧹", tasks: 11, progress: 82 },
        { name: "Refueling", icon: "⛽", tasks: 8, progress: 75 },
        { name: "Catering", icon: "🍽", tasks: 7, progress: 71 },
        { name: "Baggage", icon: "🧳", tasks: 10, progress: 60 },
        { name: "Maintenance", icon: "🔧", tasks: 9, progress: 78 }

    ];


    teams.forEach(function(team) {

        const card = document.createElement("div");

        card.className = "team-card";

        card.innerHTML = `
            <div class="team-icon">${team.icon}</div>

            <h3>${team.name}</h3>

            <p>${team.tasks} Tasks</p>

            <div class="team-progress">
                <div style="width:${team.progress}%"></div>
            </div>

            <p>${team.progress}% Complete</p>
        `;

        teamGrid.appendChild(card);

    });

}


const searchAircraft = document.getElementById("searchAircraft");

searchAircraft.addEventListener("input", function() {

    const searchValue = searchAircraft.value.toLowerCase();

    const filteredAircraft = aircraftData.filter(function(aircraft) {

        return aircraft.flight.toLowerCase().includes(searchValue) ||
               aircraft.gate.toLowerCase().includes(searchValue);

    });

    displayAircraft(filteredAircraft);

});


displayAircraft(aircraftData);

displayAlerts();

displayTeams();
