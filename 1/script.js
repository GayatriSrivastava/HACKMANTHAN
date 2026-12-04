/* ==========================================================================
   Aircraft Turnaround Tracker — Shared Logic & Page Controllers
   Uses Vanilla JS DOM basics & localStorage only.
   ========================================================================== */

const STORAGE_KEYS = {
  PLANES: "att_planes_v1",
  LOGS: "att_logs_v1",
  SESSION: "att_session_v1",
  THEME: "att_theme_v1"
};

const TEAMS = [
  "Ground Ops",
  "Fuel Team",
  "Cleaning Crew",
  "Catering",
  "Baggage Team",
  "Engineering",
  "Safety Officer",
  "Gate Staff"
];

const STATUSES = ["Pending", "In Progress", "Completed", "Delayed"];

// Task dependencies: key task requires all listed prerequisite tasks to be Completed
const TASK_DEPENDENCIES = {
  "Passenger Deboarding": ["Landing & Gate Docking"],
  "Refueling": ["Landing & Gate Docking"],
  "Cleaning": ["Passenger Deboarding"],
  "Catering": ["Passenger Deboarding"],
  "Baggage Handling": ["Passenger Deboarding"],
  "Maintenance Check": ["Landing & Gate Docking"],
  "Safety Inspection": ["Cleaning", "Refueling", "Maintenance Check"],
  "Boarding": ["Cleaning", "Catering", "Baggage Handling", "Safety Inspection"]
};

// Pending delay state when opening the Delay Reason modal
let pendingDelayAction = null;
let planeToDeleteId = null;

/* --------------------------------------------------------------------------
   Seed Data (6 planes, each with all 9 required tasks)
   -------------------------------------------------------------------------- */
function minutesFromNowIso(offsetMinutes) {
  const dt = new Date(Date.now() + offsetMinutes * 60000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
}

function createTaskTemplate(overrides = {}) {
  const base = [
    { id: "t1", name: "Landing & Gate Docking", team: "Ground Ops", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t2", name: "Passenger Deboarding", team: "Ground Ops", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t3", name: "Refueling", team: "Fuel Team", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t4", name: "Cleaning", team: "Cleaning Crew", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t5", name: "Catering", team: "Catering", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t6", name: "Baggage Handling", team: "Baggage Team", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t7", name: "Maintenance Check", team: "Engineering", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t8", name: "Safety Inspection", team: "Safety Officer", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] },
    { id: "t9", name: "Boarding", team: "Gate Staff", status: "Pending", delayReason: "", startTime: "", endTime: "", notes: [] }
  ];

  return base.map((task) => {
    if (overrides[task.name]) {
      return Object.assign({}, task, overrides[task.name]);
    }
    return task;
  });
}

function getDefaultPlanes() {
  return [
    {
      id: "pl-101",
      flight: "AI 203",
      aircraft: "Airbus A320neo",
      gate: "Stand B12",
      departure: minutesFromNowIso(22),
      clearedForDeparture: false,
      tasks: createTaskTemplate({
        "Landing & Gate Docking": { status: "Completed", startTime: "09:40", endTime: "09:48" },
        "Passenger Deboarding": { status: "Completed", startTime: "09:49", endTime: "10:02" },
        "Refueling": { status: "Completed", startTime: "09:55", endTime: "10:15" },
        "Cleaning": { status: "Completed", startTime: "10:03", endTime: "10:18" },
        "Catering": { status: "In Progress", startTime: "10:10", endTime: "" },
        "Baggage Handling": {
          status: "Delayed",
          startTime: "10:05",
          endTime: "",
          delayReason: "Belt loader hydraulic fault on Stand B12",
          notes: ["Spare loader dispatched from Bay 4"]
        },
        "Maintenance Check": { status: "Completed", startTime: "09:50", endTime: "10:12" }
      })
    },
    {
      id: "pl-102",
      flight: "BA 417",
      aircraft: "Boeing 777-300ER",
      gate: "Stand A07",
      departure: minutesFromNowIso(18),
      clearedForDeparture: false,
      tasks: createTaskTemplate({
        "Landing & Gate Docking": { status: "Completed" },
        "Passenger Deboarding": { status: "Completed" },
        "Refueling": { status: "Completed" },
        "Cleaning": { status: "Completed" },
        "Catering": { status: "Completed" },
        "Baggage Handling": { status: "Completed" },
        "Maintenance Check": { status: "In Progress" }
      })
    },
    {
      id: "pl-103",
      flight: "EK 602",
      aircraft: "Airbus A380-800",
      gate: "Stand C03",
      departure: minutesFromNowIso(55),
      clearedForDeparture: true,
      tasks: createTaskTemplate({
        "Landing & Gate Docking": { status: "Completed" },
        "Passenger Deboarding": { status: "Completed" },
        "Refueling": { status: "Completed" },
        "Cleaning": { status: "Completed" },
        "Catering": { status: "Completed" },
        "Baggage Handling": { status: "Completed" },
        "Maintenance Check": { status: "Completed" },
        "Safety Inspection": { status: "Completed" },
        "Boarding": { status: "Completed" }
      })
    },
    {
      id: "pl-104",
      flight: "6E 512",
      aircraft: "Airbus A321neo",
      gate: "Stand D04",
      departure: minutesFromNowIso(75),
      clearedForDeparture: false,
      tasks: createTaskTemplate({
        "Landing & Gate Docking": { status: "Completed" },
        "Passenger Deboarding": { status: "Completed" },
        "Refueling": { status: "In Progress" },
        "Cleaning": { status: "In Progress" },
        "Catering": { status: "Pending" },
        "Baggage Handling": { status: "In Progress" },
        "Maintenance Check": { status: "Completed" }
      })
    },
    {
      id: "pl-105",
      flight: "SQ 421",
      aircraft: "Boeing 787-9",
      gate: "Stand B05",
      departure: minutesFromNowIso(42),
      clearedForDeparture: false,
      tasks: createTaskTemplate({
        "Landing & Gate Docking": { status: "Completed" },
        "Passenger Deboarding": { status: "Completed" },
        "Refueling": { status: "Completed" },
        "Cleaning": { status: "Completed" },
        "Catering": { status: "Delayed", delayReason: "Galley cart seal replaced due to latch wear" },
        "Baggage Handling": { status: "Completed" },
        "Maintenance Check": { status: "Completed" }
      })
    },
    {
      id: "pl-106",
      flight: "QR 509",
      aircraft: "Airbus A350-900",
      gate: "Stand A11",
      departure: minutesFromNowIso(110),
      clearedForDeparture: false,
      tasks: createTaskTemplate({
        "Landing & Gate Docking": { status: "Completed" },
        "Passenger Deboarding": { status: "In Progress" }
      })
    }
  ];
}

function getDefaultLogs() {
  const now = new Date();
  return [
    {
      id: "log-1",
      timestamp: now.toISOString(),
      who: "Alex Morgan (Baggage Team)",
      plane: "AI 203",
      team: "Baggage Team",
      task: "Baggage Handling",
      oldStatus: "In Progress",
      newStatus: "Delayed",
      detail: "Belt loader hydraulic fault on Stand B12"
    },
    {
      id: "log-2",
      timestamp: new Date(now.getTime() - 4 * 60000).toISOString(),
      who: "Priya Nair (Catering)",
      plane: "SQ 421",
      team: "Catering",
      task: "Catering",
      oldStatus: "In Progress",
      newStatus: "Delayed",
      detail: "Galley cart seal replaced due to latch wear"
    },
    {
      id: "log-3",
      timestamp: new Date(now.getTime() - 9 * 60000).toISOString(),
      who: "Rohan Desai (Gate Staff)",
      plane: "EK 602",
      team: "Gate Staff",
      task: "Boarding",
      oldStatus: "In Progress",
      newStatus: "Completed",
      detail: "All passengers boarded; cabin door sealed"
    }
  ];
}

/* --------------------------------------------------------------------------
   Storage Helpers
   -------------------------------------------------------------------------- */
function loadPlanes() {
  const raw = localStorage.getItem(STORAGE_KEYS.PLANES);
  if (!raw) {
    const seeded = getDefaultPlanes();
    savePlanes(seeded);
    return seeded;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    const seeded = getDefaultPlanes();
    savePlanes(seeded);
    return seeded;
  }
}

function savePlanes(planes) {
  localStorage.setItem(STORAGE_KEYS.PLANES, JSON.stringify(planes));
}

function loadLogs() {
  const raw = localStorage.getItem(STORAGE_KEYS.LOGS);
  if (!raw) {
    const seeded = getDefaultLogs();
    saveLogs(seeded);
    return seeded;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    const seeded = getDefaultLogs();
    saveLogs(seeded);
    return seeded;
  }
}

function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
}

function loadSession() {
  const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (!raw) {
    return { name: "Operations Lead", role: "Admin" };
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    return { name: "Operations Lead", role: "Admin" };
  }
}

function saveSession(session) {
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
}

function applySavedTheme() {
  const theme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  document.documentElement.setAttribute("data-theme", theme);
}

/* --------------------------------------------------------------------------
   Domain & Bottleneck Calculations
   -------------------------------------------------------------------------- */
function getMinutesToDeparture(isoString) {
  const target = new Date(isoString).getTime();
  if (Number.isNaN(target)) return 60;
  return Math.round((target - Date.now()) / 60000);
}

function formatCountdown(mins) {
  if (mins < 0) return `Overdue by ${Math.abs(mins)}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0) return `T-${h}h ${m}m`;
  return `T-${m}m`;
}

function formatTimeShort(isoString) {
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return isoString;
  return dt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function getProgressPercent(plane) {
  if (!plane.tasks || plane.tasks.length === 0) return 0;
  const done = plane.tasks.filter((t) => t.status === "Completed").length;
  return Math.round((done / plane.tasks.length) * 100);
}

/**
 * Determines plane overall status, blocking task ("Held back by"), and risk state.
 * Rules:
 * - Ready to Depart: all tasks Completed
 * - Delayed: any task has status === "Delayed"
 * - At Risk: departure < 30 mins with unfinished tasks
 * - On Track: otherwise
 */
function evaluatePlaneState(plane) {
  const minsLeft = getMinutesToDeparture(plane.departure);
  const allCompleted = plane.tasks.every((t) => t.status === "Completed");
  const delayedTasks = plane.tasks.filter((t) => t.status === "Delayed");

  // Find first unfinished task in dependency chain order
  const taskMap = {};
  plane.tasks.forEach((t) => {
    taskMap[t.name] = t;
  });

  let chainBlocker = null;
  for (let i = 0; i < plane.tasks.length; i++) {
    const task = plane.tasks[i];
    if (task.status === "Completed") continue;
    const reqs = TASK_DEPENDENCIES[task.name] || [];
    const unmetReq = reqs.find((reqName) => taskMap[reqName] && taskMap[reqName].status !== "Completed");
    if (unmetReq) {
      chainBlocker = taskMap[unmetReq];
      break;
    }
  }

  let status = "On Track";
  let blockerTask = null;
  let blockerKind = "none"; // "delayed" | "overdue" | "risk" | "none"

  if (allCompleted) {
    status = "Ready to Depart";
  } else if (delayedTasks.length > 0) {
    status = "Delayed";
    blockerTask = delayedTasks[0];
    blockerKind = "delayed";
  } else if (minsLeft < 0) {
    status = minsLeft < -30 ? "Delayed" : "At Risk";
    blockerTask = chainBlocker || plane.tasks.find((t) => t.status !== "Completed") || null;
    blockerKind = "overdue";
  } else if (minsLeft < 30) {
    status = "At Risk";
    blockerTask = chainBlocker || plane.tasks.find((t) => t.status !== "Completed") || null;
    blockerKind = "risk";
  }

  const countdownUrgent = !allCompleted && minsLeft < 30;

  return {
    status,
    minsLeft,
    countdownText: formatCountdown(minsLeft),
    countdownUrgent,
    blockerTask,
    blockerKind,
    delayedCount: delayedTasks.length
  };
}

function getStatusBadgeClass(status) {
  if (status === "Completed" || status === "Ready to Depart") return "badge-completed";
  if (status === "In Progress" || status === "On Track") return "badge-in-progress";
  if (status === "Delayed") return "badge-delayed";
  if (status === "At Risk") return "badge-at-risk";
  return "badge-pending";
}

function canEditTeamTask(sessionRole, taskTeam) {
  return sessionRole === "Admin" || sessionRole === taskTeam;
}

/* --------------------------------------------------------------------------
   UI Feedback: Toast & Shared Chrome (Clock, Sidebar, Notifications, User)
   -------------------------------------------------------------------------- */
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function recordLog(planeFlight, team, taskName, oldStatus, newStatus, detail = "") {
  const session = loadSession();
  const logs = loadLogs();
  logs.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    who: `${session.name} (${session.role})`,
    plane: planeFlight,
    team,
    task: taskName,
    oldStatus,
    newStatus,
    detail
  });
  saveLogs(logs);
}

function updateClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;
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

function renderUserChip() {
  const session = loadSession();
  const nameEl = document.getElementById("user-name");
  const roleEl = document.getElementById("user-role");
  const avatarEl = document.getElementById("user-avatar");

  if (nameEl) nameEl.textContent = session.name;
  if (roleEl) roleEl.textContent = session.role;
  if (avatarEl) {
    const parts = session.name.trim().split(/\s+/);
    const initials = parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : session.name.slice(0, 2).toUpperCase();
    avatarEl.textContent = initials || "OP";
  }
}

function renderNotifications(planes) {
  const badge = document.getElementById("notif-badge");
  const list = document.getElementById("notif-list");
  if (!badge || !list) return;

  const alerts = [];
  planes.forEach((plane) => {
    const state = evaluatePlaneState(plane);
    plane.tasks.forEach((t) => {
      if (t.status === "Delayed") {
        alerts.push({
          text: `${plane.flight} (${plane.gate}) — ${t.name} delayed (${t.team})${t.delayReason ? ": " + t.delayReason : ""}`,
          urgent: true
        });
      }
    });
    if (state.status === "At Risk") {
      alerts.push({
        text: `${plane.flight} departs in ${state.minsLeft}m with incomplete tasks`,
        urgent: false
      });
    }
  });

  badge.textContent = String(alerts.length);
  list.innerHTML = "";

  if (alerts.length === 0) {
    const li = document.createElement("li");
    li.className = "notif-item";
    li.textContent = "No active delay or departure alerts.";
    list.appendChild(li);
    return;
  }

  alerts.slice(0, 8).forEach((a) => {
    const li = document.createElement("li");
    li.className = "notif-item";
    li.textContent = a.text;
    list.appendChild(li);
  });
}

function setupSharedChrome() {
  applySavedTheme();
  renderUserChip();
  updateClock();

  const menuBtn = document.getElementById("menu-toggle-btn");
  const closeBtn = document.getElementById("sidebar-close-btn");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");

  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add("open");
    if (backdrop) backdrop.hidden = false;
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove("open");
    if (backdrop) backdrop.hidden = true;
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn) menuBtn.addEventListener("click", openSidebar);
  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
  if (backdrop) backdrop.addEventListener("click", closeSidebar);

  const notifBtn = document.getElementById("notif-btn");
  const notifDropdown = document.getElementById("notif-dropdown");
  if (notifBtn && notifDropdown) {
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = notifDropdown.hidden;
      notifDropdown.hidden = !willOpen;
      notifBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!notifDropdown.hidden && !notifDropdown.contains(e.target) && e.target !== notifBtn) {
        notifDropdown.hidden = true;
        notifBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}

/* --------------------------------------------------------------------------
   Task Status Mutation & Delay Modal
   -------------------------------------------------------------------------- */
function applyTaskStatus(planeId, taskId, newStatus, delayReason = "", onAfterUpdate = null) {
  const planes = loadPlanes();
  const plane = planes.find((p) => p.id === planeId);
  if (!plane) return;
  const task = plane.tasks.find((t) => t.id === taskId);
  if (!task) return;

  const session = loadSession();
  if (!canEditTeamTask(session.role, task.team)) {
    showToast(`View-only: Only ${task.team} or Admin can update "${task.name}".`, "error");
    return;
  }

  const oldStatus = task.status;
  if (oldStatus === newStatus && newStatus !== "Delayed") return;

  const nowTime = formatTimeShort(new Date().toISOString());
  if (newStatus === "In Progress" && !task.startTime) {
    task.startTime = nowTime;
  }
  if (newStatus === "Completed" && !task.endTime) {
    task.endTime = nowTime;
  }

  task.status = newStatus;
  if (newStatus === "Delayed") {
    task.delayReason = delayReason;
  } else {
    task.delayReason = "";
  }

  if (!plane.tasks.every((t) => t.status === "Completed")) {
    plane.clearedForDeparture = false;
  }

  savePlanes(planes);
  recordLog(plane.flight, task.team, task.name, oldStatus, newStatus, delayReason);
  showToast(`${plane.flight} • ${task.name} → ${newStatus}`, newStatus === "Delayed" ? "warning" : "success");

  if (typeof onAfterUpdate === "function") {
    onAfterUpdate();
  }
}

function setupDelayModal(onSuccessCallback) {
  const modal = document.getElementById("delay-modal");
  const form = document.getElementById("delay-form");
  const infoEl = document.getElementById("delay-task-info");
  const inputEl = document.getElementById("delay-reason-input");
  const errorEl = document.getElementById("delay-error");
  const closeBtn = document.getElementById("delay-modal-close");
  const cancelBtn = document.getElementById("delay-cancel-btn");

  if (!modal || !form) return;

  function closeModal() {
    pendingDelayAction = null;
    if (errorEl) errorEl.textContent = "";
    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    }
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const reason = inputEl.value.trim();
    if (!reason) {
      errorEl.textContent = "Please enter a reason for the delay.";
      return;
    }
    if (pendingDelayAction) {
      const { planeId, taskId } = pendingDelayAction;
      applyTaskStatus(planeId, taskId, "Delayed", reason, onSuccessCallback);
    }
    closeModal();
  });

  window.openDelayModal = function openDelayModal(planeId, taskId) {
    const planes = loadPlanes();
    const plane = planes.find((p) => p.id === planeId);
    const task = plane ? plane.tasks.find((t) => t.id === taskId) : null;
    if (!plane || !task) return;

    const session = loadSession();
    if (!canEditTeamTask(session.role, task.team)) {
      showToast(`View-only: Only ${task.team} or Admin can delay "${task.name}".`, "error");
      return;
    }

    pendingDelayAction = { planeId, taskId };
    infoEl.textContent = `Flight ${plane.flight} (${plane.gate}) — ${task.name} [${task.team}]`;
    inputEl.value = task.delayReason || "";
    errorEl.textContent = "";
    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
    inputEl.focus();
  };
}

function handleStatusChangeRequest(planeId, taskId, newStatus, onSuccessCallback) {
  if (newStatus === "Delayed" && typeof window.openDelayModal === "function") {
    window.openDelayModal(planeId, taskId);
    return;
  }
  applyTaskStatus(planeId, taskId, newStatus, "", onSuccessCallback);
}

/* --------------------------------------------------------------------------
   Page 1: Login (index.html)
   -------------------------------------------------------------------------- */
function initLoginPage() {
  const form = document.getElementById("login-form");
  const nameInput = document.getElementById("login-name");
  const roleSelect = document.getElementById("login-role");
  const passInput = document.getElementById("login-passcode");
  const errorEl = document.getElementById("login-error");
  const themeBtn = document.getElementById("login-theme-btn");

  const existing = loadSession();
  if (existing && existing.name) nameInput.value = existing.name;
  if (existing && existing.role) roleSelect.value = existing.role;

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem(STORAGE_KEYS.THEME, next);
      applySavedTheme();
      showToast(`Switched to ${next} mode`, "info");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const operatorName = nameInput.value.trim();
    const role = roleSelect.value.trim();
    const passcode = passInput.value.trim();

    if (!operatorName) {
      errorEl.textContent = "Please enter your operator name.";
      nameInput.focus();
      return;
    }
    if (!role) {
      errorEl.textContent = "Please select an operational role.";
      roleSelect.focus();
      return;
    }
    if (passcode.length < 4) {
      errorEl.textContent = "Passcode must be at least 4 characters for demo access.";
      passInput.focus();
      return;
    }

    errorEl.textContent = "";
    saveSession({ name: operatorName, role });
    showToast(`Signed in as ${operatorName} (${role})`, "success");
    window.location.href = "dashboard.html";
  });
}

/* --------------------------------------------------------------------------
   Page 2: Dashboard (dashboard.html)
   -------------------------------------------------------------------------- */
function initDashboardPage() {
  const gridEl = document.getElementById("dashboard-planes-grid");
  const chartEl = document.getElementById("task-status-chart");
  const alertsEl = document.getElementById("dashboard-alerts-list");

  function renderAll() {
    const planes = loadPlanes();
    renderNotifications(planes);

    let readyCount = 0;
    let riskCount = 0;
    let delayedCount = 0;
    let pendingTasksCount = 0;

    const statusTotals = {
      Completed: 0,
      "In Progress": 0,
      Pending: 0,
      Delayed: 0
    };

    const alerts = [];
    gridEl.innerHTML = "";

    planes.forEach((plane) => {
      const state = evaluatePlaneState(plane);
      const pct = getProgressPercent(plane);
      const doneCount = plane.tasks.filter((t) => t.status === "Completed").length;

      if (state.status === "Ready to Depart") readyCount++;
      else if (state.status === "At Risk") riskCount++;
      else if (state.status === "Delayed") delayedCount++;

      plane.tasks.forEach((t) => {
        statusTotals[t.status] = (statusTotals[t.status] || 0) + 1;
        if (t.status === "Pending") pendingTasksCount++;
        if (t.status === "Delayed") {
          alerts.push({
            text: `${plane.flight} (${plane.gate}) — ${t.name} [${t.team}] is Delayed${t.delayReason ? ": " + t.delayReason : ""}`,
            sub: `Target departure ${formatTimeShort(plane.departure)} (${state.countdownText})`,
            danger: true
          });
        }
      });

      if (state.status === "At Risk") {
        alerts.push({
          text: `${plane.flight} (${plane.gate}) At Risk — departs in ${state.minsLeft}m with ${plane.tasks.length - doneCount} unfinished tasks`,
          sub: state.blockerTask ? `Held back by: ${state.blockerTask.name} – ${state.blockerTask.team}` : "Check open tasks",
          danger: false
        });
      }

      // Build Plane Card
      const card = document.createElement("article");
      card.className = "plane-card";
      if (state.status === "Delayed") card.classList.add("status-delayed");
      else if (state.status === "At Risk") card.classList.add("status-at-risk");
      else if (state.status === "Ready to Depart") card.classList.add("status-ready");
      else card.classList.add("status-on-track");

      const top = document.createElement("div");
      top.className = "plane-top";

      const leftInfo = document.createElement("div");
      const title = document.createElement("h2");
      title.className = "flight-code";
      const link = document.createElement("a");
      link.href = `plane-details.html?flight=${encodeURIComponent(plane.flight)}`;
      link.textContent = plane.flight;
      title.appendChild(link);

      const meta = document.createElement("div");
      meta.className = "plane-meta";
      meta.textContent = `${plane.gate} • ${plane.aircraft} • Dep ${formatTimeShort(plane.departure)}`;

      const countdown = document.createElement("span");
      countdown.className = `countdown-chip ${state.countdownUrgent ? "countdown-urgent" : ""}`;
      countdown.textContent = state.countdownText;

      leftInfo.appendChild(title);
      leftInfo.appendChild(meta);
      leftInfo.appendChild(countdown);

      const badge = document.createElement("span");
      badge.className = `badge ${getStatusBadgeClass(state.status)}`;
      badge.textContent = state.status;

      top.appendChild(leftInfo);
      top.appendChild(badge);
      card.appendChild(top);

      // Progress bar
      const progWrap = document.createElement("div");
      const progText = document.createElement("div");
      progText.className = "progress-row";
      const progLeft = document.createElement("span");
      progLeft.textContent = `${doneCount} of ${plane.tasks.length} tasks completed`;
      const progRight = document.createElement("strong");
      progRight.textContent = `${pct}%`;
      progText.appendChild(progLeft);
      progText.appendChild(progRight);

      const track = document.createElement("div");
      track.className = "progress-track";
      const fill = document.createElement("div");
      fill.className = "progress-fill";
      fill.style.width = `${pct}%`;
      fill.style.backgroundColor =
        state.status === "Ready to Depart"
          ? "var(--green)"
          : state.status === "Delayed"
            ? "var(--red)"
            : state.status === "At Risk"
              ? "var(--amber)"
              : "var(--blue)";

      track.appendChild(fill);
      progWrap.appendChild(progText);
      progWrap.appendChild(track);
      card.appendChild(progWrap);

      // "Held back by" Bottleneck Indicator
      const bnBox = document.createElement("div");
      if (state.status === "Ready to Depart") {
        bnBox.className = "bottleneck-box bottleneck-clear";
        bnBox.textContent = "✓ Ready for final departure clearance";
      } else if (state.blockerTask) {
        bnBox.className = `bottleneck-box ${state.blockerKind === "delayed" || state.blockerKind === "overdue" ? "bottleneck-blocker" : "bottleneck-risk"}`;
        const strong = document.createElement("strong");
        strong.textContent = `Held back by: ${state.blockerTask.name} – ${state.blockerTask.team}`;
        bnBox.appendChild(strong);

        if (state.blockerTask.delayReason) {
          const reasonP = document.createElement("p");
          reasonP.className = "delay-reason-text";
          reasonP.textContent = `Delay reason: ${state.blockerTask.delayReason}`;
          bnBox.appendChild(reasonP);
        }
      } else {
        bnBox.className = "bottleneck-box";
        bnBox.textContent = "Turnaround progressing normally";
      }
      card.appendChild(bnBox);

      // Task Checklist with Quick Status Buttons
      const ul = document.createElement("ul");
      ul.className = "mini-task-list";
      ul.dataset.planeId = plane.id;

      plane.tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "mini-task-item";
        if (state.blockerTask && state.blockerTask.id === task.id && state.blockerKind !== "none") {
          li.classList.add("is-blocker");
        }

        const info = document.createElement("div");
        const tName = document.createElement("span");
        tName.className = "mini-task-title";
        tName.textContent = task.name;
        const tTeam = document.createElement("span");
        tTeam.className = "mini-task-team";
        tTeam.textContent = `${task.team} • ${task.status}`;
        info.appendChild(tName);
        info.appendChild(tTeam);

        const btnGroup = document.createElement("div");
        btnGroup.className = "quick-status-group";

        const shortLabels = {
          Pending: "Pnd",
          "In Progress": "WIP",
          Completed: "Done",
          Delayed: "Dly"
        };

        STATUSES.forEach((st) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "q-btn";
          btn.dataset.planeId = plane.id;
          btn.dataset.taskId = task.id;
          btn.dataset.status = st;
          btn.title = `Set ${task.name} to ${st}`;
          btn.setAttribute("aria-label", `${plane.flight} ${task.name}: mark ${st}`);
          btn.textContent = shortLabels[st];

          if (task.status === st) {
            if (st === "Pending") btn.classList.add("active-pending");
            if (st === "In Progress") btn.classList.add("active-progress");
            if (st === "Completed") btn.classList.add("active-completed");
            if (st === "Delayed") btn.classList.add("active-delayed");
          }
          btnGroup.appendChild(btn);
        });

        li.appendChild(info);
        li.appendChild(btnGroup);
        ul.appendChild(li);
      });

      card.appendChild(ul);
      gridEl.appendChild(card);
    });

    // Update Summary KPIs
    document.getElementById("kpi-total").textContent = String(planes.length);
    document.getElementById("kpi-ready").textContent = String(readyCount);
    document.getElementById("kpi-risk").textContent = String(riskCount);
    document.getElementById("kpi-delayed").textContent = String(delayedCount);
    document.getElementById("kpi-pending").textContent = String(pendingTasksCount);

    // Render Task Status Bar Chart
    const totalAllTasks = Math.max(1, planes.length * 9);
    const chartConfig = [
      { label: "Completed", count: statusTotals.Completed || 0, color: "var(--green)" },
      { label: "In Progress", count: statusTotals["In Progress"] || 0, color: "var(--blue)" },
      { label: "Pending", count: statusTotals.Pending || 0, color: "var(--grey)" },
      { label: "Delayed", count: statusTotals.Delayed || 0, color: "var(--red)" }
    ];

    chartEl.innerHTML = "";
    chartConfig.forEach((item) => {
      const row = document.createElement("div");
      row.className = "chart-row";

      const lbl = document.createElement("span");
      lbl.textContent = item.label;

      const barBg = document.createElement("div");
      barBg.className = "chart-bar-bg";

      const barFill = document.createElement("div");
      barFill.className = "chart-bar-fill";
      barFill.style.width = `${Math.round((item.count / totalAllTasks) * 100)}%`;
      barFill.style.backgroundColor = item.color;
      barBg.appendChild(barFill);

      const val = document.createElement("strong");
      val.textContent = String(item.count);

      row.appendChild(lbl);
      row.appendChild(barBg);
      row.appendChild(val);
      chartEl.appendChild(row);
    });

    // Render Alerts Panel
    alertsEl.innerHTML = "";
    if (alerts.length === 0) {
      const li = document.createElement("li");
      li.className = "alert-row";
      li.textContent = "All aircraft turnarounds are within normal parameters.";
      alertsEl.appendChild(li);
    } else {
      alerts.forEach((al) => {
        const li = document.createElement("li");
        li.className = `alert-row ${al.danger ? "alert-danger" : ""}`;
        li.textContent = al.text;
        const sub = document.createElement("span");
        sub.className = "alert-time";
        sub.textContent = al.sub;
        li.appendChild(sub);
        alertsEl.appendChild(li);
      });
    }
  }

  // Event Delegation for quick status buttons
  gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".q-btn");
    if (!btn) return;
    handleStatusChangeRequest(btn.dataset.planeId, btn.dataset.taskId, btn.dataset.status, renderAll);
  });

  setupDelayModal(renderAll);
  renderAll();
  setInterval(renderAll, 30000);
}

/* --------------------------------------------------------------------------
   Page 3: Planes List & Management (planes.html)
   -------------------------------------------------------------------------- */
function initPlanesPage() {
  const addForm = document.getElementById("add-plane-form");
  const flightInput = document.getElementById("new-flight");
  const aircraftInput = document.getElementById("new-aircraft");
  const gateInput = document.getElementById("new-gate");
  const depInput = document.getElementById("new-departure");
  const addError = document.getElementById("add-plane-error");

  const searchInput = document.getElementById("plane-search");
  const statusFilter = document.getElementById("plane-status-filter");
  const sortSelect = document.getElementById("plane-sort");
  const tbody = document.getElementById("planes-table-body");

  // Default departure time 45 mins ahead for convenience
  if (depInput && !depInput.value) {
    depInput.value = minutesFromNowIso(45);
  }

  function renderPlanesTable() {
    const planes = loadPlanes();
    renderNotifications(planes);

    const q = (searchInput.value || "").trim().toLowerCase();
    const stFilter = statusFilter.value;
    const sortBy = sortSelect.value;

    const enriched = planes
      .map((plane) => {
        const state = evaluatePlaneState(plane);
        const pct = getProgressPercent(plane);
        return { plane, state, pct };
      })
      .filter(({ plane, state }) => {
        const matchesQuery =
          !q ||
          plane.flight.toLowerCase().includes(q) ||
          plane.aircraft.toLowerCase().includes(q) ||
          plane.gate.toLowerCase().includes(q);
        const matchesStatus = stFilter === "ALL" || state.status === stFilter;
        return matchesQuery && matchesStatus;
      });

    enriched.sort((a, b) => {
      if (sortBy === "departure-asc") {
        return new Date(a.plane.departure) - new Date(b.plane.departure);
      }
      if (sortBy === "departure-desc") {
        return new Date(b.plane.departure) - new Date(a.plane.departure);
      }
      return b.pct - a.pct;
    });

    tbody.innerHTML = "";
    if (enriched.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 8;
      td.textContent = "No planes match the current search or filter.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    enriched.forEach(({ plane, state, pct }) => {
      const tr = document.createElement("tr");

      const tdFlight = document.createElement("td");
      const link = document.createElement("a");
      link.href = `plane-details.html?flight=${encodeURIComponent(plane.flight)}`;
      link.textContent = plane.flight;
      link.style.fontWeight = "700";
      link.style.color = "var(--blue)";
      tdFlight.appendChild(link);

      const tdAircraft = document.createElement("td");
      tdAircraft.textContent = plane.aircraft;

      const tdGate = document.createElement("td");
      tdGate.textContent = plane.gate;

      const tdDep = document.createElement("td");
      tdDep.textContent = `${formatTimeShort(plane.departure)} (${state.countdownText})`;
      if (state.countdownUrgent) tdDep.style.color = "var(--red)";

      const tdProg = document.createElement("td");
      tdProg.textContent = `${pct}%`;

      const tdStatus = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge ${getStatusBadgeClass(state.status)}`;
      badge.textContent = state.status;
      tdStatus.appendChild(badge);

      const tdBlocker = document.createElement("td");
      tdBlocker.textContent = state.blockerTask
        ? `${state.blockerTask.name} – ${state.blockerTask.team}`
        : state.status === "Ready to Depart"
          ? "None (Ready)"
          : "None";

      const tdActions = document.createElement("td");
      const actionDiv = document.createElement("div");
      actionDiv.className = "btn-row";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-secondary btn-sm edit-plane-btn";
      editBtn.dataset.planeId = plane.id;
      editBtn.textContent = "Edit";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger btn-sm delete-plane-btn";
      delBtn.dataset.planeId = plane.id;
      delBtn.textContent = "Delete";

      actionDiv.appendChild(editBtn);
      actionDiv.appendChild(delBtn);
      tdActions.appendChild(actionDiv);

      tr.appendChild(tdFlight);
      tr.appendChild(tdAircraft);
      tr.appendChild(tdGate);
      tr.appendChild(tdDep);
      tr.appendChild(tdProg);
      tr.appendChild(tdStatus);
      tr.appendChild(tdBlocker);
      tr.appendChild(tdActions);
      tbody.appendChild(tr);
    });
  }

  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const flight = flightInput.value.trim().toUpperCase();
    const aircraft = aircraftInput.value.trim();
    const gate = gateInput.value.trim();
    const departure = depInput.value;

    if (!flight || !aircraft || !gate || !departure) {
      addError.textContent = "Flight number, aircraft, gate, and departure time are required.";
      return;
    }

    const planes = loadPlanes();
    const duplicate = planes.some((p) => p.flight.toLowerCase() === flight.toLowerCase());
    if (duplicate) {
      addError.textContent = `Flight number "${flight}" already exists. Flight numbers must be unique.`;
      flightInput.focus();
      return;
    }

    addError.textContent = "";
    const newPlane = {
      id: `pl-${Date.now()}`,
      flight,
      aircraft,
      gate,
      departure,
      clearedForDeparture: false,
      tasks: createTaskTemplate()
    };

    planes.push(newPlane);
    savePlanes(planes);
    recordLog(flight, "Ground Ops", "Turnaround Created", "—", "Pending", `Added flight at ${gate}`);
    addForm.reset();
    depInput.value = minutesFromNowIso(45);
    showToast(`Added flight ${flight} to turnaround board`, "success");
    renderPlanesTable();
  });

  // Edit & Delete modals
  const editModal = document.getElementById("edit-plane-modal");
  const editForm = document.getElementById("edit-plane-form");
  const editError = document.getElementById("edit-plane-error");

  document.getElementById("edit-plane-close").addEventListener("click", () => editModal.close());
  document.getElementById("edit-plane-cancel").addEventListener("click", () => editModal.close());

  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("edit-plane-id").value;
    const flight = document.getElementById("edit-flight").value.trim().toUpperCase();
    const aircraft = document.getElementById("edit-aircraft").value.trim();
    const gate = document.getElementById("edit-gate").value.trim();
    const departure = document.getElementById("edit-departure").value;

    if (!flight || !aircraft || !gate || !departure) {
      editError.textContent = "All fields are required.";
      return;
    }

    const planes = loadPlanes();
    const clash = planes.some((p) => p.id !== id && p.flight.toLowerCase() === flight.toLowerCase());
    if (clash) {
      editError.textContent = `Another plane already uses flight number "${flight}".`;
      return;
    }

    const target = planes.find((p) => p.id === id);
    if (target) {
      target.flight = flight;
      target.aircraft = aircraft;
      target.gate = gate;
      target.departure = departure;
      savePlanes(planes);
      showToast(`Updated flight ${flight}`, "success");
      editModal.close();
      renderPlanesTable();
    }
  });

  const delModal = document.getElementById("delete-plane-modal");
  document.getElementById("delete-plane-close").addEventListener("click", () => delModal.close());
  document.getElementById("delete-plane-cancel").addEventListener("click", () => delModal.close());
  document.getElementById("delete-plane-confirm").addEventListener("click", () => {
    if (!planeToDeleteId) return;
    const planes = loadPlanes();
    const victim = planes.find((p) => p.id === planeToDeleteId);
    const filtered = planes.filter((p) => p.id !== planeToDeleteId);
    savePlanes(filtered);
    if (victim) {
      recordLog(victim.flight, "Ground Ops", "Flight Removed", victim.aircraft, "Deleted", "Removed from board");
      showToast(`Deleted flight ${victim.flight}`, "info");
    }
    planeToDeleteId = null;
    delModal.close();
    renderPlanesTable();
  });

  tbody.addEventListener("click", (e) => {
    const editBtn = e.target.closest(".edit-plane-btn");
    if (editBtn) {
      const plane = loadPlanes().find((p) => p.id === editBtn.dataset.planeId);
      if (!plane) return;
      document.getElementById("edit-plane-id").value = plane.id;
      document.getElementById("edit-flight").value = plane.flight;
      document.getElementById("edit-aircraft").value = plane.aircraft;
      document.getElementById("edit-gate").value = plane.gate;
      document.getElementById("edit-departure").value = plane.departure;
      editError.textContent = "";
      editModal.showModal();
      return;
    }

    const delBtn = e.target.closest(".delete-plane-btn");
    if (delBtn) {
      const plane = loadPlanes().find((p) => p.id === delBtn.dataset.planeId);
      if (!plane) return;
      planeToDeleteId = plane.id;
      document.getElementById("delete-plane-msg").textContent =
        `Are you sure you want to delete flight ${plane.flight} (${plane.aircraft}) at ${plane.gate}?`;
      delModal.showModal();
    }
  });

  searchInput.addEventListener("input", renderPlanesTable);
  statusFilter.addEventListener("change", renderPlanesTable);
  sortSelect.addEventListener("change", renderPlanesTable);

  renderPlanesTable();
}

/* --------------------------------------------------------------------------
   Page 4: Plane Details (plane-details.html?flight=AI%20203)
   -------------------------------------------------------------------------- */
function initPlaneDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const requestedFlight = params.get("flight");

  const bannerEl = document.getElementById("plane-summary-banner");
  const timelineEl = document.getElementById("task-timeline-list");
  const depListEl = document.getElementById("dependency-list");
  const readyBtn = document.getElementById("mark-ready-btn");
  const clearanceHelper = document.getElementById("clearance-helper");

  function getTargetPlane(planes) {
    if (!requestedFlight) return planes[0];
    return planes.find((p) => p.flight.toLowerCase() === requestedFlight.toLowerCase()) || planes[0];
  }

  function renderDetails() {
    const planes = loadPlanes();
    renderNotifications(planes);
    const plane = getTargetPlane(planes);

    if (!plane) {
      bannerEl.textContent = "No aircraft found.";
      return;
    }

    const state = evaluatePlaneState(plane);
    const pct = getProgressPercent(plane);

    bannerEl.innerHTML = "";
    const top = document.createElement("div");
    top.className = "plane-top";

    const titleWrap = document.createElement("div");
    const h1 = document.createElement("h1");
    h1.className = "flight-code";
    h1.textContent = `${plane.flight} — ${plane.aircraft}`;
    const sub = document.createElement("p");
    sub.className = "panel-subtitle";
    sub.textContent = `${plane.gate} • Target Departure: ${formatTimeShort(plane.departure)} • Countdown: ${state.countdownText} • Progress: ${pct}%`;
    titleWrap.appendChild(h1);
    titleWrap.appendChild(sub);

    const badge = document.createElement("span");
    badge.className = `badge ${getStatusBadgeClass(state.status)}`;
    badge.textContent = plane.clearedForDeparture ? "Cleared for Departure" : state.status;

    top.appendChild(titleWrap);
    top.appendChild(badge);
    bannerEl.appendChild(top);

    if (state.blockerTask) {
      const alertBox = document.createElement("div");
      alertBox.className = "bottleneck-box bottleneck-blocker";
      alertBox.style.marginTop = "0.75rem";
      alertBox.innerHTML = `<strong>Blocking Task: ${state.blockerTask.name} (${state.blockerTask.team})</strong>`;
      if (state.blockerTask.delayReason) {
        const p = document.createElement("p");
        p.className = "delay-reason-text";
        p.textContent = `Delay Reason: ${state.blockerTask.delayReason}`;
        alertBox.appendChild(p);
      }
      bannerEl.appendChild(alertBox);
    }

    // Timeline steps
    timelineEl.innerHTML = "";
    plane.tasks.forEach((task, idx) => {
      const isBlocker = state.blockerTask && state.blockerTask.id === task.id && state.blockerKind !== "none";
      const step = document.createElement("article");
      step.className = `timeline-step ${isBlocker ? "is-blocker" : ""}`;

      const stepTop = document.createElement("div");
      stepTop.className = "timeline-step-top";

      const stepTitle = document.createElement("strong");
      stepTitle.textContent = `${idx + 1}. ${task.name} — ${task.team}`;

      const select = document.createElement("select");
      select.className = "detail-status-select";
      select.dataset.planeId = plane.id;
      select.dataset.taskId = task.id;
      select.setAttribute("aria-label", `Status for ${task.name}`);

      STATUSES.forEach((st) => {
        const opt = document.createElement("option");
        opt.value = st;
        opt.textContent = st;
        if (task.status === st) opt.selected = true;
        select.appendChild(opt);
      });

      stepTop.appendChild(stepTitle);
      stepTop.appendChild(select);
      step.appendChild(stepTop);

      const meta = document.createElement("p");
      meta.className = "timeline-meta";
      meta.textContent = `Status: ${task.status} • Start: ${task.startTime || "—"} • End: ${task.endTime || "—"}${task.delayReason ? " • Delay: " + task.delayReason : ""}`;
      step.appendChild(meta);

      // Add note form
      const noteForm = document.createElement("form");
      noteForm.className = "note-form";
      noteForm.dataset.planeId = plane.id;
      noteForm.dataset.taskId = task.id;

      const noteInput = document.createElement("input");
      noteInput.type = "text";
      noteInput.placeholder = "Add operational note or comment...";
      noteInput.setAttribute("aria-label", `Add note for ${task.name}`);

      const noteBtn = document.createElement("button");
      noteBtn.type = "submit";
      noteBtn.className = "btn btn-secondary btn-sm";
      noteBtn.textContent = "Add Note";

      noteForm.appendChild(noteInput);
      noteForm.appendChild(noteBtn);
      step.appendChild(noteForm);

      if (task.notes && task.notes.length > 0) {
        const nList = document.createElement("ul");
        nList.className = "note-list";
        task.notes.forEach((n) => {
          const nLi = document.createElement("li");
          nLi.textContent = `• ${n}`;
          nList.appendChild(nLi);
        });
        step.appendChild(nList);
      }

      timelineEl.appendChild(step);
    });

    // Dependencies list
    depListEl.innerHTML = "";
    Object.keys(TASK_DEPENDENCIES).forEach((targetTask) => {
      const reqs = TASK_DEPENDENCIES[targetTask];
      const li = document.createElement("li");
      li.className = "alert-row";
      li.textContent = `${targetTask} requires: ${reqs.join(", ")}`;
      depListEl.appendChild(li);
    });

    // Ready to Depart button state
    const allDone = plane.tasks.every((t) => t.status === "Completed");
    readyBtn.disabled = !allDone;
    clearanceHelper.textContent = allDone
      ? "All 9 turnaround tasks are Completed. Flight is eligible for departure clearance."
      : `Complete all 9 tasks first (${doneTasksCount(plane)}/9 done).`;
  }

  function doneTasksCount(plane) {
    return plane.tasks.filter((t) => t.status === "Completed").length;
  }

  timelineEl.addEventListener("change", (e) => {
    const sel = e.target.closest(".detail-status-select");
    if (!sel) return;
    handleStatusChangeRequest(sel.dataset.planeId, sel.dataset.taskId, sel.value, renderDetails);
  });

  timelineEl.addEventListener("submit", (e) => {
    const form = e.target.closest(".note-form");
    if (!form) return;
    e.preventDefault();
    const input = form.querySelector("input");
    const text = input.value.trim();
    if (!text) return;

    const planes = loadPlanes();
    const plane = planes.find((p) => p.id === form.dataset.planeId);
    const task = plane ? plane.tasks.find((t) => t.id === form.dataset.taskId) : null;
    if (!task) return;

    task.notes = task.notes || [];
    const session = loadSession();
    task.notes.push(`${text} — ${session.name} (${formatTimeShort(new Date().toISOString())})`);
    savePlanes(planes);
    showToast(`Note added to ${task.name}`, "success");
    renderDetails();
  });

  readyBtn.addEventListener("click", () => {
    const planes = loadPlanes();
    const plane = getTargetPlane(planes);
    if (!plane || !plane.tasks.every((t) => t.status === "Completed")) return;
    plane.clearedForDeparture = true;
    savePlanes(planes);
    recordLog(plane.flight, "Gate Staff", "Departure Clearance", "Ready to Depart", "Cleared", "All tasks completed");
    showToast(`${plane.flight} marked Ready to Depart!`, "success");
    renderDetails();
  });

  setupDelayModal(renderDetails);
  renderDetails();
}

/* --------------------------------------------------------------------------
   Page 5: Teams View (teams.html)
   -------------------------------------------------------------------------- */
function initTeamsPage() {
  const session = loadSession();
  const tabsEl = document.getElementById("team-tabs");
  const stripEl = document.getElementById("team-summary-strip");
  const tbody = document.getElementById("team-tasks-body");
  const permNote = document.getElementById("team-permission-note");

  let activeTeam = TEAMS.includes(session.role) ? session.role : TEAMS[0];
  permNote.textContent = `Logged in as ${session.name} (${session.role}). You can update tasks owned by ${session.role === "Admin" ? "any team" : session.role}; other teams are view-only.`;

  function renderTabs() {
    tabsEl.innerHTML = "";
    TEAMS.forEach((team) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = `tab-btn ${team === activeTeam ? "active" : ""}`;
      btn.setAttribute("aria-selected", String(team === activeTeam));
      btn.textContent = team;
      btn.addEventListener("click", () => {
        activeTeam = team;
        renderTabs();
        renderTeamView();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderTeamView() {
    const planes = loadPlanes();
    renderNotifications(planes);

    let workloadCount = 0;
    let delayedCount = 0;
    tbody.innerHTML = "";

    planes.forEach((plane) => {
      const state = evaluatePlaneState(plane);
      plane.tasks.forEach((task) => {
        if (task.team !== activeTeam) return;
        workloadCount++;
        if (task.status === "Delayed") delayedCount++;

        const editable = canEditTeamTask(session.role, task.team);
        const tr = document.createElement("tr");

        const tdFlight = document.createElement("td");
        tdFlight.textContent = plane.flight;

        const tdGate = document.createElement("td");
        tdGate.textContent = plane.gate;

        const tdTask = document.createElement("td");
        tdTask.textContent = task.name;

        const tdTeam = document.createElement("td");
        tdTeam.textContent = task.team;

        const tdDep = document.createElement("td");
        tdDep.textContent = `${formatTimeShort(plane.departure)} (${state.countdownText})`;

        const tdStatus = document.createElement("td");
        const sel = document.createElement("select");
        sel.className = "team-status-select";
        sel.dataset.planeId = plane.id;
        sel.dataset.taskId = task.id;
        sel.disabled = !editable;
        STATUSES.forEach((st) => {
          const opt = document.createElement("option");
          opt.value = st;
          opt.textContent = st;
          if (task.status === st) opt.selected = true;
          sel.appendChild(opt);
        });
        tdStatus.appendChild(sel);

        const tdInfo = document.createElement("td");
        tdInfo.textContent = task.delayReason
          ? `Delayed: ${task.delayReason}`
          : editable
            ? "Editable"
            : "View-only";

        tr.appendChild(tdFlight);
        tr.appendChild(tdGate);
        tr.appendChild(tdTask);
        tr.appendChild(tdTeam);
        tr.appendChild(tdDep);
        tr.appendChild(tdStatus);
        tr.appendChild(tdInfo);
        tbody.appendChild(tr);
      });
    });

    stripEl.innerHTML = `
      <span><strong>Team:</strong> ${activeTeam}</span>
      <span><strong>Assigned Workload:</strong> ${workloadCount} tasks</span>
      <span><strong>Delayed Tasks:</strong> <span style="color: var(--red); font-weight: 700;">${delayedCount}</span></span>
    `;
  }

  tbody.addEventListener("change", (e) => {
    const sel = e.target.closest(".team-status-select");
    if (!sel) return;
    handleStatusChangeRequest(sel.dataset.planeId, sel.dataset.taskId, sel.value, renderTeamView);
  });

  setupDelayModal(renderTeamView);
  renderTabs();
  renderTeamView();
}

/* --------------------------------------------------------------------------
   Page 6: Reports & Export (reports.html)
   -------------------------------------------------------------------------- */
function initReportsPage() {
  const planes = loadPlanes();
  renderNotifications(planes);

  const avgEl = document.getElementById("avg-progress-val");
  const topTeamEl = document.getElementById("top-bottleneck-team");
  const totalDelayedEl = document.getElementById("total-delayed-tasks");
  const teamBarsEl = document.getElementById("team-delay-bars");
  const planesBody = document.getElementById("report-planes-body");

  let sumProgress = 0;
  let totalDelayed = 0;
  const teamDelays = {};
  TEAMS.forEach((t) => {
    teamDelays[t] = 0;
  });

  planesBody.innerHTML = "";
  planes.forEach((plane) => {
    const pct = getProgressPercent(plane);
    const state = evaluatePlaneState(plane);
    sumProgress += pct;

    const planeDelayed = plane.tasks.filter((t) => t.status === "Delayed");
    totalDelayed += planeDelayed.length;
    planeDelayed.forEach((dt) => {
      teamDelays[dt.team] = (teamDelays[dt.team] || 0) + 1;
    });

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${plane.flight}</strong></td>
      <td><span class="badge ${getStatusBadgeClass(state.status)}">${state.status}</span></td>
      <td>${pct}%</td>
      <td>${planeDelayed.length}</td>
      <td>${state.blockerTask ? `${state.blockerTask.name} – ${state.blockerTask.team}` : "None"}</td>
    `;
    planesBody.appendChild(tr);
  });

  const avgPct = planes.length > 0 ? Math.round(sumProgress / planes.length) : 0;
  avgEl.textContent = `${avgPct}%`;
  totalDelayedEl.textContent = String(totalDelayed);

  // Top bottleneck team
  let topTeam = "None";
  let maxDelays = 0;
  Object.keys(teamDelays).forEach((team) => {
    if (teamDelays[team] > maxDelays) {
      maxDelays = teamDelays[team];
      topTeam = team;
    }
  });
  topTeamEl.textContent = maxDelays > 0 ? `${topTeam} (${maxDelays})` : "None";

  // Team delay bars
  teamBarsEl.innerHTML = "";
  const maxBar = Math.max(1, maxDelays);
  TEAMS.forEach((team) => {
    const count = teamDelays[team] || 0;
    const row = document.createElement("div");
    row.className = "chart-row";

    const lbl = document.createElement("span");
    lbl.textContent = team;

    const bg = document.createElement("div");
    bg.className = "chart-bar-bg";
    const fill = document.createElement("div");
    fill.className = "chart-bar-fill";
    fill.style.width = `${Math.round((count / maxBar) * 100)}%`;
    fill.style.backgroundColor = count > 0 ? "var(--red)" : "var(--green)";
    bg.appendChild(fill);

    const val = document.createElement("strong");
    val.textContent = String(count);

    row.appendChild(lbl);
    row.appendChild(bg);
    row.appendChild(val);
    teamBarsEl.appendChild(row);
  });

  document.getElementById("print-report-btn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const rows = [["Flight", "Aircraft", "Gate", "Status", "Progress %", "Delayed Tasks", "Held Back By"]];
    planes.forEach((p) => {
      const st = evaluatePlaneState(p);
      const pct = getProgressPercent(p);
      rows.push([
        p.flight,
        p.aircraft,
        p.gate,
        st.status,
        `${pct}%`,
        String(st.delayedCount),
        st.blockerTask ? `${st.blockerTask.name} - ${st.blockerTask.team}` : "None"
      ]);
    });

    const csvContent = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "turnaround-report.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported turnaround-report.csv", "success");
  });
}

/* --------------------------------------------------------------------------
   Page 7: Activity Log (activity.html)
   -------------------------------------------------------------------------- */
function initActivityPage() {
  const planes = loadPlanes();
  renderNotifications(planes);

  const planeFilter = document.getElementById("log-plane-filter");
  const teamFilter = document.getElementById("log-team-filter");
  const dateFilter = document.getElementById("log-date-filter");
  const feedEl = document.getElementById("activity-log-list");
  const clearBtn = document.getElementById("clear-log-btn");

  planes.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.flight;
    opt.textContent = p.flight;
    planeFilter.appendChild(opt);
  });

  function renderLogFeed() {
    const logs = loadLogs();
    const selPlane = planeFilter.value;
    const selTeam = teamFilter.value;
    const selDate = dateFilter.value;

    const filtered = logs.filter((entry) => {
      const matchPlane = selPlane === "ALL" || entry.plane === selPlane;
      const matchTeam = selTeam === "ALL" || entry.team === selTeam;
      const entryDate = entry.timestamp ? entry.timestamp.slice(0, 10) : "";
      const matchDate = !selDate || entryDate === selDate;
      return matchPlane && matchTeam && matchDate;
    });

    feedEl.innerHTML = "";
    if (filtered.length === 0) {
      const li = document.createElement("li");
      li.className = "alert-row";
      li.textContent = "No activity entries match the selected filters.";
      feedEl.appendChild(li);
      return;
    }

    filtered.forEach((entry) => {
      const li = document.createElement("li");
      li.className = `alert-row ${entry.newStatus === "Delayed" ? "alert-danger" : ""}`;
      li.textContent = `${entry.who} changed ${entry.plane} • ${entry.task} (${entry.team}) from ${entry.oldStatus} → ${entry.newStatus}${entry.detail ? " (" + entry.detail + ")" : ""}`;

      const timeSpan = document.createElement("span");
      timeSpan.className = "alert-time";
      timeSpan.textContent = new Date(entry.timestamp).toLocaleString();
      li.appendChild(timeSpan);

      feedEl.appendChild(li);
    });
  }

  clearBtn.addEventListener("click", () => {
    saveLogs([]);
    renderLogFeed();
    showToast("Activity log cleared", "info");
  });

  planeFilter.addEventListener("change", renderLogFeed);
  teamFilter.addEventListener("change", renderLogFeed);
  dateFilter.addEventListener("change", renderLogFeed);

  renderLogFeed();
}

/* --------------------------------------------------------------------------
   Page 8: Settings (settings.html)
   -------------------------------------------------------------------------- */
function initSettingsPage() {
  renderNotifications(loadPlanes());
  const session = loadSession();

  const nameInput = document.getElementById("settings-name");
  const roleSelect = document.getElementById("settings-role");
  const form = document.getElementById("settings-profile-form");
  const errorEl = document.getElementById("settings-error");
  const themeBtn = document.getElementById("theme-toggle-btn");
  const resetBtn = document.getElementById("reset-demo-btn");

  nameInput.value = session.name;
  roleSelect.value = session.role;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = nameInput.value.trim();
    const newRole = roleSelect.value;
    if (!newName) {
      errorEl.textContent = "Operator name cannot be empty.";
      return;
    }
    errorEl.textContent = "";
    saveSession({ name: newName, role: newRole });
    renderUserChip();
    showToast("Profile & role updated", "success");
  });

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEYS.THEME, next);
    applySavedTheme();
    showToast(`Theme set to ${next} mode`, "info");
  });

  resetBtn.addEventListener("click", () => {
    savePlanes(getDefaultPlanes());
    saveLogs(getDefaultLogs());
    renderNotifications(loadPlanes());
    showToast("Demo data restored to 6 sample flights", "success");
  });
}

/* --------------------------------------------------------------------------
   Bootstrapping
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
  const page = document.body.dataset.page;

  if (page === "login") {
    initLoginPage();
    return;
  }

  setupSharedChrome();
  setInterval(updateClock, 1000);

  if (page === "dashboard") initDashboardPage();
  else if (page === "planes") initPlanesPage();
  else if (page === "plane-details") initPlaneDetailsPage();
  else if (page === "teams") initTeamsPage();
  else if (page === "reports") initReportsPage();
  else if (page === "activity") initActivityPage();
  else if (page === "settings") initSettingsPage();
});