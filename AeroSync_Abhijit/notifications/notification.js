/* AeroSync - Notification Management */

const STORAGE_KEY = "aerosync_notifications_v1";
const ACTIVITY_KEY = "aerosync_notification_activity_v1";

const initialNotifications = [
    {
        id: 1,
        title: "Critical Fueling Delay",
        message: "Flight AI-204 is experiencing a fueling delay. Ground Operations needs immediate attention.",
        category: "ground",
        priority: "critical",
        read: false,
        createdAt: Date.now() - 3 * 60000,
        flight: "AI-204"
    },
    {
        id: 2,
        title: "Aircraft Turnaround Update",
        message: "Flight AI-108 has completed its aircraft inspection successfully.",
        category: "aircraft",
        priority: "medium",
        read: false,
        createdAt: Date.now() - 12 * 60000,
        flight: "AI-108"
    },
    {
        id: 3,
        title: "Baggage Loading Delayed",
        message: "Baggage loading is taking longer than scheduled. The Baggage Team has been notified.",
        category: "baggage",
        priority: "high",
        read: true,
        createdAt: Date.now() - 25 * 60000,
        flight: "AI-302"
    },
    {
        id: 4,
        title: "Engineering Inspection Complete",
        message: "The engineering team has completed the scheduled aircraft inspection.",
        category: "engineering",
        priority: "medium",
        read: true,
        createdAt: Date.now() - 45 * 60000,
        flight: "AI-410"
    },
    {
        id: 5,
        title: "Ground Crew Assignment Updated",
        message: "A new ground crew assignment has been recorded for the upcoming turnaround.",
        category: "ground",
        priority: "high",
        read: false,
        createdAt: Date.now() - 60 * 60000,
        flight: "AI-215"
    }
];

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

let notifications = loadData(STORAGE_KEY, initialNotifications);

let activities = loadData(ACTIVITY_KEY, [
    {
        message: "Critical fueling delay reported",
        detail: "AI-204 requires immediate attention.",
        time: Date.now() - 3 * 60000
    },
    {
        message: "Aircraft inspection completed",
        detail: "AI-108 inspection status updated.",
        time: Date.now() - 12 * 60000
    }
]);

let activeCategory = "all";

/* Save Data */

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activities));
}

/* Helpers */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function formatTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function formatElapsed(timestamp) {
    const minutes = Math.max(
        0,
        Math.floor((Date.now() - timestamp) / 60000)
    );

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    if (hours < 24) {
        return `${hours}h ${remaining}m ago`;
    }

    return `${Math.floor(hours / 24)}d ago`;
}

function getCategoryLabel(category) {
    const labels = {
        aircraft: "Aircraft",
        ground: "Ground Operations",
        baggage: "Baggage",
        engineering: "Engineering"
    };

    return labels[category] || category;
}

function getCategoryIcon(category) {
    const icons = {
        aircraft: "✈",
        ground: "⚙",
        baggage: "▣",
        engineering: "🔧"
    };

    return icons[category] || "●";
}

/* Activity */

function addActivity(message, detail) {
    activities.unshift({
        message,
        detail,
        time: Date.now()
    });

    activities = activities.slice(0, 15);

    saveData();
    renderActivity();
}

/* Dashboard Statistics */

function renderStats() {
    const total = notifications.length;

    const unread = notifications.filter(
        item => !item.read
    ).length;

    const read = notifications.filter(
        item => item.read
    ).length;

    const critical = notifications.filter(
        item => item.priority === "critical" && !item.read
    ).length;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("unreadCount").textContent = unread;
    document.getElementById("readCount").textContent = read;
    document.getElementById("criticalCount").textContent = critical;
}

/* Notification Rendering */

function renderNotifications() {
    const container = document.getElementById("notificationList");

    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const status = document.getElementById("statusFilter").value;
    const priority = document.getElementById("priorityFilter").value;

    const filtered = notifications.filter(item => {
        const matchesSearch = [
            item.title,
            item.message,
            item.flight,
            getCategoryLabel(item.category)
        ].some(value => value.toLowerCase().includes(search));

        const matchesStatus =
            status === "all" ||
            (status === "unread" && !item.read) ||
            (status === "read" && item.read);

        const matchesPriority =
            priority === "all" || item.priority === priority;

        const matchesCategory =
            activeCategory === "all" ||
            item.category === activeCategory;

        return matchesSearch &&
            matchesStatus &&
            matchesPriority &&
            matchesCategory;
    });

    document.getElementById("recordCount").textContent =
        `${filtered.length} ALERTS`;

    document.getElementById("emptyState").hidden =
        filtered.length > 0;

    container.innerHTML = filtered.map(item => `
        <article class="notification-card ${item.read ? "" : "unread"}">

            <div class="notification-icon ${item.priority}">
                ${getCategoryIcon(item.category)}
            </div>

            <div class="notification-content">

                <div class="notification-top">

                    ${item.read ? "" : '<span class="unread-dot"></span>'}

                    <h3>${escapeHTML(item.title)}</h3>

                    <span class="pill priority-${item.priority}">
                        ${item.priority.toUpperCase()}
                    </span>

                </div>

                <p>${escapeHTML(item.message)}</p>

                <div class="notification-meta">
                    <span>✈ ${escapeHTML(item.flight)}</span>
                    <span>◉ ${getCategoryLabel(item.category)}</span>
                    <span>◷ ${formatElapsed(item.createdAt)}</span>
                </div>

            </div>

            <div class="notification-actions">

                ${item.read ? "" : `
                    <button data-action="read" data-id="${item.id}">
                        Mark Read
                    </button>
                `}

                <button class="delete-btn"
                    data-action="delete" data-id="${item.id}">
                    Delete
                </button>

            </div>

        </article>
    `).join("");
}

/* Activity Rendering */

function renderActivity() {
    const container = document.getElementById("activityList");

    container.innerHTML = activities.length
        ? activities.slice(0, 5).map(item => `
            <div class="activity-item">

                <span class="activity-marker"></span>

                <div>
                    <strong>${escapeHTML(item.message)}</strong>
                    <p>${escapeHTML(item.detail)}</p>
                </div>

                <time>${formatTime(item.time)}</time>

            </div>
        `).join("")
        : "<p>No recent activity.</p>";
}

/* Mark as Read */

function markAsRead(id) {
    const item = notifications.find(item => item.id === id);

    if (!item || item.read) return;

    item.read = true;

    addActivity(
        "Notification marked as read",
        `${item.flight}: ${item.title}`
    );

    renderAll();
}

/* Mark All as Read */

function markAllAsRead() {
    const unread = notifications.filter(item => !item.read);

    if (unread.length === 0) {
        alert("You have no unread notifications.");
        return;
    }

    notifications.forEach(item => {
        item.read = true;
    });

    addActivity(
        "All notifications marked as read",
        `${unread.length} notifications reviewed.`
    );

    renderAll();
}

/* Delete Notification */

function deleteNotification(id) {
    const item = notifications.find(item => item.id === id);

    if (!item) return;

    const confirmed = confirm(
        `Delete notification: ${item.title}?`
    );

    if (!confirmed) return;

    notifications = notifications.filter(
        item => item.id !== id
    );

    addActivity(
        "Notification deleted",
        `${item.flight}: ${item.title}`
    );

    renderAll();
}

/* Simulate Notification */

function simulateNotification() {
    const samples = [
        {
            title: "Aircraft Maintenance Alert",
            message: "A scheduled maintenance task requires engineering team attention.",
            category: "engineering",
            priority: "critical",
            flight: "AI-520"
        },
        {
            title: "Baggage Loading Update",
            message: "The baggage team has reported a delay in the loading process.",
            category: "baggage",
            priority: "high",
            flight: "AI-315"
        },
        {
            title: "Ground Crew Update",
            message: "A ground operations team assignment has been updated.",
            category: "ground",
            priority: "medium",
            flight: "AI-420"
        },
        {
            title: "Aircraft Ready for Boarding",
            message: "The aircraft has completed its turnaround checks and is ready.",
            category: "aircraft",
            priority: "medium",
            flight: "AI-612"
        }
    ];

    const sample = samples[
        Math.floor(Math.random() * samples.length)
    ];

    const newNotification = {
        id: Math.max(0, ...notifications.map(item => item.id)) + 1,
        ...sample,
        read: false,
        createdAt: Date.now()
    };

    notifications.unshift(newNotification);

    addActivity(
        newNotification.title,
        `${newNotification.flight}: New ${newNotification.priority} notification received.`
    );

    renderAll();
}

/* Event Listeners */

document.getElementById("notificationList")
    .addEventListener("click", event => {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);

        if (button.dataset.action === "read") {
            markAsRead(id);
        }

        if (button.dataset.action === "delete") {
            deleteNotification(id);
        }
    });

document.getElementById("markAllReadBtn")
    .addEventListener("click", markAllAsRead);

document.getElementById("simulateBtn")
    .addEventListener("click", simulateNotification);

document.getElementById("searchInput")
    .addEventListener("input", renderNotifications);

document.getElementById("statusFilter")
    .addEventListener("change", renderNotifications);

document.getElementById("priorityFilter")
    .addEventListener("change", renderNotifications);

/* Category Filters */

document.querySelector(".category-filters")
    .addEventListener("click", event => {

        const button = event.target.closest(".category-btn");

        if (!button) return;

        document.querySelectorAll(".category-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        activeCategory = button.dataset.category;

        renderNotifications();
    });

/* Date */

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

/* Main Rendering */

function renderAll() {
    renderStats();
    renderNotifications();
    renderActivity();
    saveData();
}

renderAll();

/* Refresh Relative Timestamps */

setInterval(() => {
    renderNotifications();
}, 30000);