/* =========================================
   AEROSYNC LANDING PAGE JAVASCRIPT
   ========================================= */

// LIVE STATISTICS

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


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = mainNav.classList.toggle("nav-open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("nav-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}
