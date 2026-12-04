const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
        card.classList.add("card-active");
    });

    card.addEventListener("mouseleave", function () {
        card.classList.remove("card-active");
    });

});


const liveStats = {
    planes: 4,
    teams: 5,
    blockers: 3
};

const statPlanes = document.getElementById("stat-planes");
const statTeams = document.getElementById("stat-teams");
const statBlockers = document.getElementById("stat-blockers");

if (statPlanes && statTeams && statBlockers) {
    statPlanes.textContent = liveStats.planes;
    statTeams.textContent = liveStats.teams;
    statBlockers.textContent = liveStats.blockers;
}