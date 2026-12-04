/* =========================================================
   ONE CAMPUS — SMART CAMPUS COMPANION (VANILLA JS + LOCALSTORAGE)
   Frontend Hackathon Prototype
========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "one_campus_state_v1";
  const TODAY_ISO = "2026-12-03"; // Thursday, December 3, 2026
  const TODAY_DAY = "Thursday";
  const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80";

  /* ---------------------------------------------------------
     1. INITIAL SEED DATA
  --------------------------------------------------------- */
  function createSeedState() {
    return {
      users: [
        {
          id: "OC2026042",
          name: "Aarav Sharma",
          email: "aarav.sharma@onecampus.edu",
          password: "Campus@2026",
          department: "Computer Science & Engineering",
          semester: "Semester 3"
        }
      ],
      sessionUserEmail: null,
      adminSimMode: false,
      preferences: {
        clashAlerts: true,
        attendanceAlerts: true
      },
      timetable: [
        {
          id: "TT-01",
          day: "Thursday",
          subject: "Data Structures & Algorithms",
          code: "CS301",
          faculty: "Dr. Meera Nair",
          room: "Block A - 302",
          start: "09:00",
          end: "10:00",
          status: "Completed"
        },
        {
          id: "TT-02",
          day: "Thursday",
          subject: "Operating Systems",
          code: "CS303",
          faculty: "Prof. Vikram Kulkarni",
          room: "Block B - 204",
          start: "10:00",
          end: "11:00",
          status: "Completed"
        },
        {
          id: "TT-03",
          day: "Thursday",
          subject: "Database Management Systems",
          code: "CS305",
          faculty: "Dr. Ananya Bose",
          room: "Block A - 108",
          start: "11:30",
          end: "12:30",
          status: "Missed"
        },
        {
          id: "TT-04",
          day: "Thursday",
          subject: "Computer Networks Lab",
          code: "CS307L",
          faculty: "Prof. Rohan Deshmukh",
          room: "Innovation Lab 2",
          start: "14:00",
          end: "16:00",
          status: "Upcoming"
        },
        {
          id: "TT-05",
          day: "Monday",
          subject: "Data Structures & Algorithms",
          code: "CS301",
          faculty: "Dr. Meera Nair",
          room: "Block A - 302",
          start: "09:00",
          end: "10:00",
          status: "Completed"
        },
        {
          id: "TT-06",
          day: "Tuesday",
          subject: "Software Engineering",
          code: "CS309",
          faculty: "Dr. Kavita Iyer",
          room: "Block C - 401",
          start: "10:00",
          end: "11:00",
          status: "Completed"
        },
        {
          id: "TT-07",
          day: "Wednesday",
          subject: "Operating Systems",
          code: "CS303",
          faculty: "Prof. Vikram Kulkarni",
          room: "Block B - 204",
          start: "11:30",
          end: "12:30",
          status: "Completed"
        },
        {
          id: "TT-08",
          day: "Friday",
          subject: "Software Engineering",
          code: "CS309",
          faculty: "Dr. Kavita Iyer",
          room: "Block C - 401",
          start: "09:00",
          end: "10:00",
          status: "Upcoming"
        }
      ],
      attendance: [
        {
          id: "ATT-1",
          code: "CS301",
          subject: "Data Structures & Algorithms",
          conducted: 42,
          attended: 36,
          requiredPercent: 75
        },
        {
          id: "ATT-2",
          code: "CS303",
          subject: "Operating Systems",
          conducted: 40,
          attended: 28,
          requiredPercent: 75
        },
        {
          id: "ATT-3",
          code: "CS305",
          subject: "Database Management Systems",
          conducted: 38,
          attended: 27,
          requiredPercent: 75
        },
        {
          id: "ATT-4",
          code: "CS309",
          subject: "Software Engineering",
          conducted: 36,
          attended: 31,
          requiredPercent: 75
        }
      ],
      attendanceRequests: [
        {
          id: "EXM-2026-104",
          category: "Hackathon / Competition",
          eventName: "Smart India Internal Hackathon",
          date: "2026-11-24",
          explanation: "Represented CSE Semester 3 team in the 24-hour campus coding sprint.",
          fileName: "hackathon_participation_cert.pdf",
          status: "Approved",
          reviewerNote: "Verified with Student Innovation Council roster."
        }
      ],
      assignments: [
        {
          id: "ASG-101",
          title: "Red-Black Tree Visualizer Implementation",
          subject: "Data Structures & Algorithms",
          description: "Implement insertion, deletion, and rotation step logs in C++ or Java.",
          deadline: "2026-12-01",
          priority: "High",
          completed: false
        },
        {
          id: "ASG-102",
          title: "Banker's Algorithm Deadlock Simulation",
          subject: "Operating Systems",
          description: "Submit safety sequence analyzer with 4 test matrices.",
          deadline: "2026-12-06",
          priority: "High",
          completed: false
        },
        {
          id: "ASG-103",
          title: "ER Diagram & 3NF Schema Normalization",
          subject: "Database Management Systems",
          description: "Normalize university hospital schema and write SQL DDL scripts.",
          deadline: "2026-12-09",
          priority: "Medium",
          completed: false
        },
        {
          id: "ASG-104",
          title: "Agile Sprint Retrospective Report",
          subject: "Software Engineering",
          description: "Document user stories and velocity chart for Sprint 2.",
          deadline: "2026-11-28",
          priority: "Low",
          completed: true
        }
      ],
      events: [
        {
          id: "EVT-1",
          name: "BuildSprint 2026: Campus AI & Cloud Workshop",
          category: "Workshops",
          date: "2026-12-03",
          start: "10:30",
          end: "12:15",
          location: "Main Auditorium, Academic Block A",
          organizer: "Google Developer Groups on Campus",
          deadline: "2026-12-03",
          eligibility: "All B.Tech & BCA Students",
          howToApply: "Click Register below to reserve a seat with your Student ID.",
          description: "Hands-on session covering edge AI inference and rapid prototyping for student builders.",
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
          registered: true
        },
        {
          id: "EVT-2",
          name: "CodeSurge 36-Hour National Hackathon",
          category: "Hackathons",
          date: "2026-12-12",
          start: "09:00",
          end: "18:00",
          location: "Central Innovation Arena",
          organizer: "CSE Coding Club",
          deadline: "2026-12-10",
          eligibility: "Teams of 2–4 Undergraduate Students",
          howToApply: "Register individually here; team formation portal opens 48 hours prior.",
          description: "Solve real civic, sustainability, and campus automation challenges for prizes and internship interviews.",
          image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
          registered: false
        },
        {
          id: "EVT-3",
          name: "Rhythm & Resonance Cultural Night",
          category: "Cultural events",
          date: "2026-12-15",
          start: "17:30",
          end: "21:00",
          location: "Open Air Amphitheatre",
          organizer: "Student Cultural Council",
          deadline: "2026-12-14",
          eligibility: "All Enrolled Students",
          howToApply: "Free entry pass generated upon registration.",
          description: "An evening of acoustic bands, classical fusion, and student theatre performances.",
          image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
          registered: false
        },
        {
          id: "EVT-4",
          name: "Autumn Robotics & Drone Grand Prix",
          category: "Technical competitions",
          date: "2026-11-25",
          start: "10:00",
          end: "15:00",
          location: "Sports Complex Arena",
          organizer: "Robotics Society",
          deadline: "2026-11-22",
          eligibility: "Engineering Departments",
          howToApply: "Registrations closed.",
          description: "Autonomous obstacle navigation and micro-drone precision challenge.",
          image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
          registered: false
        }
      ],
      fees: {
        totalSemesterFee: 85000,
        paidAmount: 66500,
        deadline: "2026-12-10",
        transactions: [
          {
            id: "TXN-88412",
            date: "2026-07-18",
            title: "Semester 3 Tuition — Installment 1",
            amount: 45000,
            mode: "UPI / NetBanking",
            status: "Paid"
          },
          {
            id: "TXN-90219",
            date: "2026-09-12",
            title: "Laboratory & Library Development Fee",
            amount: 21500,
            mode: "Debit Card",
            status: "Paid"
          }
        ],
        extensionRequests: [
          {
            id: "FEX-2026-019",
            amountPending: 18500,
            reason: "Education Loan Disbursement Delay",
            requestedDate: "2026-12-22",
            explanation: "Bank sanction letter approved; final tranche scheduled for third week of December.",
            submittedDate: "2026-12-01",
            status: "Pending",
            adminResponse: "Awaiting Accounts Office verification."
          }
        ]
      },
      lostItems: [
        {
          id: "LST-401",
          name: "Matte Black Anker PowerCore 20000mAh",
          category: "Electronics",
          description: "Has a small blue hexagon sticker near the USB-C port.",
          location: "Central Library 2nd Floor",
          lostDate: "2026-12-02",
          lostTime: "16:30",
          contact: "aarav.sharma@onecampus.edu",
          status: "Searching"
        }
      ],
      foundItems: [
        {
          id: "FND-501",
          name: "Silver MacBook Air M2 (13-inch)",
          category: "Electronics",
          description: "Found inside a grey felt sleeve on Study Table 14.",
          foundLocation: "Central Library Reading Hall",
          foundDate: "2026-12-01",
          foundTime: "15:20",
          details: "Kept safely at Security Desk B. Requires serial number or purchase receipt verification.",
          holdDays: 4,
          status: "Under Verification",
          image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "FND-502",
          name: "Gold-Plated Titan Analog Wristwatch",
          category: "Jewellery",
          description: "Brown leather strap with engraved initials on the backplate.",
          foundLocation: "Main Auditorium Foyer",
          foundDate: "2026-11-30",
          foundTime: "18:10",
          details: "High-value personal item — 5-day anti-fraud verification hold applies.",
          holdDays: 5,
          status: "Open for Claims",
          image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "FND-503",
          name: "Blue Wildcraft Backpack with Lab Coat",
          category: "Bags",
          description: "Contains a white lab coat and spiral notebook.",
          foundLocation: "Canteen North Wing",
          foundDate: "2026-12-02",
          foundTime: "13:15",
          details: "Standard 2-day verification policy.",
          holdDays: 2,
          status: "Open for Claims",
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
        }
      ],
      claims: [
        {
          id: "CLM-901",
          foundItemId: "FND-501",
          foundItemName: "Silver MacBook Air M2 (13-inch)",
          claimantName: "Kabir Malhotra",
          claimantEmail: "kabir.m@onecampus.edu",
          lostDate: "2026-12-01",
          lostLocation: "Central Library",
          reason: "Left it while stepping out to print notes.",
          features: "Wallpaper is a mountain ridge; Finder folder 'CS301_Project'.",
          proofProvided: "Invoice_MacBook_2025.pdf",
          submittedDate: "2026-12-01",
          expectedVerificationDate: "2026-12-05",
          status: "Under Verification",
          adminNote: "Holding until 2026-12-05 (4-day electronics policy) to rule out competing claims."
        }
      ],
      cctvRequests: [
        {
          id: "CCTV-701",
          itemName: "Platinum Graduation Band Ring",
          category: "Jewellery",
          location: "Academic Block A — Corridor 2",
          lostDate: "2026-11-29",
          lostTime: "14:15",
          explanation: "High sentimental and monetary value; dropped near water cooler outside Room 204.",
          status: "Under Review",
          investigationStage: "Authorized Security Review Queued",
          adminRemark: "Demonstrated permission-based campus security workflow. Reviewing corridor camera logs for 14:00–14:30."
        }
      ],
      canteen: {
        level: "YELLOW",
        occupancyPercent: 64,
        waitMinutes: 9,
        lastUpdated: "2026-12-03 12:45 PM (Simulated)"
      },
      labs: [
        {
          id: "LAB-1",
          name: "AI & Cloud Computing Lab (Block A)",
          pcs: [
            { id: "PC-01", status: "Available", spec: "i7 • 32GB • RTX 4060" },
            { id: "PC-02", status: "Occupied", spec: "i7 • 32GB • RTX 4060" },
            { id: "PC-03", status: "Available", spec: "i7 • 32GB • RTX 4060" },
            { id: "PC-04", status: "Maintenance", spec: "GPU Driver Update" },
            { id: "PC-05", status: "Available", spec: "i7 • 32GB • RTX 4060" },
            { id: "PC-06", status: "Occupied", spec: "i7 • 32GB • RTX 4060" },
            { id: "PC-07", status: "Available", spec: "i7 • 32GB • RTX 4060" },
            { id: "PC-08", status: "Available", spec: "i7 • 32GB • RTX 4060" }
          ]
        },
        {
          id: "LAB-2",
          name: "Networks & Cybersecurity Lab (Block B)",
          pcs: [
            { id: "NET-01", status: "Available", spec: "Ryzen 7 • 16GB • Linux" },
            { id: "NET-02", status: "Available", spec: "Ryzen 7 • 16GB • Linux" },
            { id: "NET-03", status: "Occupied", spec: "Ryzen 7 • 16GB • Linux" },
            { id: "NET-04", status: "Occupied", spec: "Ryzen 7 • 16GB • Linux" },
            { id: "NET-05", status: "Available", spec: "Ryzen 7 • 16GB • Linux" },
            { id: "NET-06", status: "Maintenance", spec: "Switch Rewiring" }
          ]
        }
      ],
      faculty: [
        {
          id: "FAC-1",
          name: "Dr. Meera Nair",
          department: "Computer Science & Engineering",
          subject: "Data Structures & Algorithms",
          status: "Available for Doubts",
          currentRoom: "Faculty Cabin A-204",
          nextAvailable: "Now until 01:00 PM",
          officeLocation: "Block A, 2nd Floor",
          slots: ["12:00 - 12:30", "16:00 - 16:30"]
        },
        {
          id: "FAC-2",
          name: "Prof. Vikram Kulkarni",
          department: "Computer Science & Engineering",
          subject: "Operating Systems",
          status: "Taking Lecture",
          currentRoom: "Lecture Hall B-101",
          nextAvailable: "02:30 PM",
          officeLocation: "Block B, 3rd Floor",
          slots: ["14:30 - 15:00", "15:30 - 16:00"]
        },
        {
          id: "FAC-3",
          name: "Dr. Ananya Bose",
          department: "Computer Science & Engineering",
          subject: "Database Management Systems",
          status: "Available for Doubts",
          currentRoom: "Faculty Cabin A-112",
          nextAvailable: "Now until 02:00 PM",
          officeLocation: "Block A, 1st Floor",
          slots: ["13:00 - 13:30", "15:00 - 15:30"]
        },
        {
          id: "FAC-4",
          name: "Dr. Kavita Iyer",
          department: "Software & Systems",
          subject: "Software Engineering",
          status: "On Break",
          currentRoom: "Faculty Lounge",
          nextAvailable: "02:00 PM",
          officeLocation: "Block C, 4th Floor",
          slots: ["14:00 - 14:30", "16:30 - 17:00"]
        }
      ],
      labReservations: [
        {
          id: "LRES-301",
          labId: "LAB-1",
          labName: "AI & Cloud Computing Lab (Block A)",
          pcId: "PC-03",
          date: "2026-12-04",
          slot: "14:00 - 16:00",
          status: "Confirmed"
        }
      ],
      facultyAppointments: [
        {
          id: "FAPP-201",
          facultyId: "FAC-1",
          facultyName: "Dr. Meera Nair",
          date: "2026-12-04",
          slot: "12:00 - 12:30",
          reason: "Clarifying Red-Black Tree double-black deletion cases",
          status: "Confirmed"
        }
      ],
      announcements: [
        {
          id: "ANN-1",
          title: "End-Semester Practical Examination Schedule Published",
          category: "Examination",
          department: "Controller of Examinations",
          date: "2026-12-03",
          priority: "Urgent",
          description: "Lab practical assessments for Semester 3 begin December 18. Verify your batch allocation and attendance eligibility before December 12.",
          attachment: "Exam_Schedule_Dec2026.pdf"
        },
        {
          id: "ANN-2",
          title: "Semester 3 Tuition Installment 2 Deadline Reminder",
          category: "Fees",
          department: "Accounts & Finance Office",
          date: "2026-12-02",
          priority: "Important",
          description: "Students with pending balances must clear dues by December 10 or submit an approved Fee Extension Request to avoid late fines.",
          attachment: "Fee_Circular_2026.pdf"
        },
        {
          id: "ANN-3",
          title: "Extended Central Library Hours During December",
          category: "Academic",
          department: "Central Library",
          date: "2026-11-30",
          priority: "Normal",
          description: "The reading hall and digital reference pods will remain open until 11:00 PM on weekdays throughout December.",
          attachment: ""
        }
      ],
      whatsappGroups: [
        {
          id: "WA-1",
          name: "CSE Sem 3 — Official Section A Cohort",
          category: "Class group",
          department: "Computer Science & Engineering",
          description: "Daily lecture room updates, lab batch swaps, and CR announcements.",
          members: 78
        },
        {
          id: "WA-2",
          name: "One Campus Builders & Hackathon Club",
          category: "Hackathon group",
          department: "Student Innovation Council",
          description: "Team matchmaking, problem statement brainstorming, and hackathon deadlines.",
          members: 245
        },
        {
          id: "WA-3",
          name: "Competitive Programming & DSA Circle",
          category: "Coding community",
          department: "CSE Coding Club",
          description: "Weekly contest editorials, peer mock interviews, and algorithm discussions.",
          members: 310
        },
        {
          id: "WA-4",
          name: "Training & Placement Cell — Internship Alerts",
          category: "Placement updates",
          department: "Career Development Center",
          description: "Verified summer internship drives, resume review clinics, and aptitude test dates.",
          members: 520
        },
        {
          id: "WA-5",
          name: "Campus Cultural & Tech Fest Volunteers",
          category: "Event announcements",
          department: "Student Council",
          description: "Stage logistics, fest passes, and event schedule coordination.",
          members: 190
        }
      ],
      supportTickets: [
        {
          id: "TCK-801",
          category: "Attendance",
          subject: "Lab attendance sync check for Nov 28",
          description: "Attended morning batch; verifying portal reflection.",
          createdAt: "2026-11-29",
          status: "Resolved"
        }
      ],
      notifications: [
        {
          id: "NTF-1",
          type: "Event/class clash",
          title: "Schedule Clash Detected Today",
          message: "BuildSprint 2026 Workshop (10:30–12:15) overlaps with Operating Systems & DBMS lectures.",
          time: "10 mins ago",
          read: false
        },
        {
          id: "NTF-2",
          type: "Attendance warning",
          title: "Operating Systems Attendance at 70.0%",
          message: "You are below the 75% demo policy. Attend 8 consecutive lectures to recover.",
          time: "1 hour ago",
          read: false
        },
        {
          id: "NTF-3",
          type: "Fee deadline reminder",
          title: "Fee Balance Due on Dec 10, 2026",
          message: "Remaining semester balance of ₹18,500 is due in 7 days.",
          time: "3 hours ago",
          read: false
        },
        {
          id: "NTF-4",
          type: "Lost item claim",
          title: "Anti-Fraud Hold Active on FND-501",
          message: "Silver MacBook Air M2 is under 4-day verification hold until Dec 5.",
          time: "Yesterday",
          read: true
        }
      ]
    };
  }

  /* ---------------------------------------------------------
     2. STATE MANAGEMENT (LOCALSTORAGE WITH SAFE PARSING)
  --------------------------------------------------------- */
  let state = loadState();
  let currentSection = "overview";
  let ttViewMode = "daily";
  let assignFilter = "all";
  let eventTab = "discover";
  let lfTab = "found";
  let notifFilter = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createSeedState();
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      return Object.assign(createSeedState(), parsed);
    } catch (err) {
      console.error("LocalStorage parse failed; resetting to clean demo state.", err);
      const fresh = createSeedState();
      saveState(fresh);
      return fresh;
    }
  }

  function saveState(nextState = state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (err) {
      console.error("Failed to save state to LocalStorage:", err);
    }
  }

  function getCurrentUser() {
    if (!state.sessionUserEmail) return null;
    return state.users.find((u) => u.email.toLowerCase() === state.sessionUserEmail.toLowerCase()) || null;
  }

  /* ---------------------------------------------------------
     3. UTILITY HELPERS
  --------------------------------------------------------- */
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3600);
  }

  function addNotification(type, title, message) {
    state.notifications.unshift({
      id: "NTF-" + Date.now(),
      type,
      title,
      message,
      time: "Just now",
      read: false
    });
    saveState();
    renderNotificationUI();
  }

  function timeToMinutes(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function formatMinutes(mins) {
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function formatTimeRange(start, end) {
    return `${formatMinutes(timeToMinutes(start))} – ${formatMinutes(timeToMinutes(end))}`;
  }

  function addDays(isoDate, days) {
    const d = new Date(isoDate + "T00:00:00");
    d.setDate(d.getDate() + Number(days));
    return d.toISOString().slice(0, 10);
  }

  function getPolicyHoldDays(category) {
    if (category === "Jewellery") return 5;
    if (category === "Electronics") return 3;
    return 2;
  }

  function openModal(title, bodyHtml) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.add("hidden");
    document.getElementById("modal-body").innerHTML = "";
  }

  /* ---------------------------------------------------------
     4. CLASS & EVENT CLASH DETECTOR ENGINE
  --------------------------------------------------------- */
  function detectScheduleClashes() {
    const todaysClasses = state.timetable.filter((c) => c.day === TODAY_DAY);
    const todaysRegisteredEvents = state.events.filter(
      (ev) => ev.registered && ev.date === TODAY_ISO
    );

    const clashes = [];
    todaysRegisteredEvents.forEach((ev) => {
      const evStart = timeToMinutes(ev.start);
      const evEnd = timeToMinutes(ev.end);

      todaysClasses.forEach((cls) => {
        const clsStart = timeToMinutes(cls.start);
        const clsEnd = timeToMinutes(cls.end);

        // Strict interval intersection check: max(start) < min(end)
        const overlapStart = Math.max(evStart, clsStart);
        const overlapEnd = Math.min(evEnd, clsEnd);

        if (overlapStart < overlapEnd) {
          let overlapType = "Partial Overlap";
          if (evStart <= clsStart && evEnd >= clsEnd) {
            overlapType = "Complete Class Overlap";
          }
          clashes.push({
            eventId: ev.id,
            eventName: ev.name,
            className: `${cls.subject} (${cls.code})`,
            room: cls.room,
            overlapType,
            conflictWindow: `${formatMinutes(overlapStart)} – ${formatMinutes(overlapEnd)}`,
            eventWindow: formatTimeRange(ev.start, ev.end),
            classWindow: formatTimeRange(cls.start, cls.end)
          });
        }
      });
    });

    return clashes;
  }

  function renderClashBannerHTML(clashes) {
    if (!clashes.length) {
      return `<div class="clash-clear-card">✓ Clash Detector Clear: None of your registered events on ${TODAY_ISO} overlap with today's classes.</div>`;
    }
    return clashes
      .map(
        (c) => `
      <div class="clash-alert-card">
        <div>
          <span class="badge badge-danger">Schedule Conflict • ${escapeHtml(c.overlapType)}</span>
          <h4 class="mt-12">${escapeHtml(c.eventName)} overlaps with ${escapeHtml(c.className)}</h4>
          <p><strong>Conflicting Period:</strong> ${escapeHtml(c.conflictWindow)} (Class: ${escapeHtml(c.classWindow)} in ${escapeHtml(c.room)} • Event: ${escapeHtml(c.eventWindow)})</p>
        </div>
        <button type="button" class="btn btn-outline-danger btn-sm" data-cancel-event="${escapeHtml(c.eventId)}">Cancel Event</button>
      </div>
    `
      )
      .join("");
  }

  /* ---------------------------------------------------------
     5. ATTENDANCE RECOVERY MATHEMATICAL ENGINE
  --------------------------------------------------------- */
  function calculateAttendanceRecovery(conducted, attended, targetPercent) {
    const total = Number(conducted);
    const att = Number(attended);
    const target = Number(targetPercent);

    if (isNaN(total) || isNaN(att) || isNaN(target) || total < 0 || att < 0 || att > total || target <= 0 || target >= 100) {
      return {
        valid: false,
        message: "Enter valid non-negative numbers where Attended ≤ Total Conducted and Target is between 1% and 99%."
      };
    }

    if (total === 0) {
      return {
        valid: true,
        currentPercent: 0,
        needed: 1,
        status: "zero",
        message: "Zero lectures conducted so far. Attending the very first lecture establishes 100% attendance."
      };
    }

    const currentPercent = (att / total) * 100;
    const p = target / 100;

    if (currentPercent >= target) {
      // Calculate how many classes can be safely missed while staying >= target
      const buffer = Math.floor(att / p - total);
      return {
        valid: true,
        currentPercent,
        needed: 0,
        buffer: Math.max(0, buffer),
        status: currentPercent === target ? "exact" : "safe",
        message:
          currentPercent === target
            ? `You are at exactly ${target}%. Attend the next class to maintain eligibility.`
            : `You are above the ${target}% requirement. You can miss up to ${Math.max(0, buffer)} upcoming lecture(s) safely.`
      };
    }

    // Formula: (att + x) / (total + x) >= p  =>  x >= (p * total - att) / (1 - p)
    const rawNeeded = (p * total - att) / (1 - p);
    const needed = Math.max(1, Math.ceil(rawNeeded - 1e-9));
    const projectedPercent = ((att + needed) / (total + needed)) * 100;

    return {
      valid: true,
      currentPercent,
      needed,
      projectedPercent,
      status: "short",
      message: `Attend ${needed} consecutive lecture(s) to reach ${projectedPercent.toFixed(1)}% (meets ${target}% policy).`
    };
  }

  /* ---------------------------------------------------------
     6. ROUTING BETWEEN LANDING, AUTH & DASHBOARD
  --------------------------------------------------------- */
  function switchAppView(viewName) {
    const landing = document.getElementById("landing-view");
    const auth = document.getElementById("auth-view");
    const dashboard = document.getElementById("dashboard-view");

    landing.classList.add("hidden");
    auth.classList.add("hidden");
    dashboard.classList.add("hidden");

    const user = getCurrentUser();

    if (viewName === "dashboard") {
      if (!user) {
        auth.classList.remove("hidden");
        showAuthCard("login");
        showToast("Please sign in to access the student dashboard.", "warning");
        return;
      }
      dashboard.classList.remove("hidden");
      syncUserChrome();
      navigateSection(currentSection);
    } else if (viewName === "auth") {
      auth.classList.remove("hidden");
    } else {
      landing.classList.remove("hidden");
    }
    window.scrollTo(0, 0);
  }

  function showAuthCard(cardType) {
    ["login-card", "signup-card", "forgot-card"].forEach((id) => {
      document.getElementById(id).classList.add("hidden");
    });
    document.getElementById(`${cardType}-card`).classList.remove("hidden");
  }

  function syncUserChrome() {
    const user = getCurrentUser();
    if (!user) return;
    const initials = user.name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    document.getElementById("topbar-avatar").textContent = initials;
    document.getElementById("topbar-user-name").textContent = user.name;
    document.getElementById("topbar-user-id").textContent = user.id;
    document.getElementById("admin-sim-checkbox").checked = Boolean(state.adminSimMode);
  }

  function navigateSection(sectionKey) {
    const user = getCurrentUser();
    if (!user) {
      switchAppView("auth");
      return;
    }

    currentSection = sectionKey;

    document.querySelectorAll(".dash-section").forEach((sec) => sec.classList.add("hidden"));
    const target = document.getElementById(`section-${sectionKey}`);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".sidebar-item[data-section]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });

    const titles = {
      overview: "Overview",
      timetable: "My Timetable",
      attendance: "Attendance & Recovery",
      assignments: "Assignments",
      events: "Campus Events",
      "lost-found": "Lost & Found Portal",
      facilities: "Campus Facilities",
      reservations: "Reservations",
      faculty: "Faculty Directory",
      fees: "Fees & Records",
      announcements: "Announcements",
      whatsapp: "WhatsApp Groups",
      support: "Support Helpdesk",
      notifications: "Notification Center",
      settings: "Profile & Settings"
    };
    document.getElementById("topbar-section-title").textContent = titles[sectionKey] || "Dashboard";

    // Close mobile sidebar if open
    document.getElementById("dashboard-sidebar").classList.remove("mobile-open");
    document.getElementById("sidebar-backdrop").classList.remove("active");

    // Render target section
    renderNotificationUI();
    switch (sectionKey) {
      case "overview":
        renderOverview();
        break;
      case "timetable":
        renderTimetable();
        break;
      case "attendance":
        renderAttendance();
        break;
      case "assignments":
        renderAssignments();
        break;
      case "events":
        renderEvents();
        break;
      case "lost-found":
        renderLostAndFound();
        break;
      case "facilities":
        renderFacilities();
        break;
      case "reservations":
        renderReservations();
        break;
      case "faculty":
        renderFaculty();
        break;
      case "fees":
        renderFees();
        break;
      case "announcements":
        renderAnnouncements();
        break;
      case "whatsapp":
        renderWhatsapp();
        break;
      case "support":
        renderSupport();
        break;
      case "notifications":
        renderNotificationsPage();
        break;
      case "settings":
        renderSettings();
        break;
    }
  }

  /* ---------------------------------------------------------
     7. SECTION RENDERERS
  --------------------------------------------------------- */
  function renderOverview() {
    const user = getCurrentUser();
    document.getElementById("overview-dept-badge").textContent = `${user.department} • ${user.semester}`;
    document.getElementById("overview-welcome-heading").textContent = `Welcome back, ${user.name.split(" ")[0]}!`;

    // Clashes
    const clashes = detectScheduleClashes();
    document.getElementById("overview-clash-container").innerHTML = renderClashBannerHTML(clashes);

    // Overall Attendance KPI
    const totalConducted = state.attendance.reduce((s, a) => s + a.conducted, 0);
    const totalAttended = state.attendance.reduce((s, a) => s + a.attended, 0);
    const overallPct = totalConducted ? ((totalAttended / totalConducted) * 100).toFixed(1) : "0.0";
    document.getElementById("kpi-attendance-val").textContent = `${overallPct}%`;

    // Classes KPI
    const todays = state.timetable.filter((c) => c.day === TODAY_DAY);
    const comp = todays.filter((c) => c.status === "Completed").length;
    const upc = todays.filter((c) => c.status === "Upcoming").length;
    const miss = todays.filter((c) => c.status === "Missed").length;
    document.getElementById("kpi-classes-val").textContent = todays.length;
    document.getElementById("kpi-classes-meta").textContent = `${comp} Completed • ${upc} Upcoming • ${miss} Missed`;

    // Assignments KPI
    const pendingAssigns = state.assignments.filter((a) => !a.completed);
    const overdueCount = pendingAssigns.filter((a) => a.deadline < TODAY_ISO).length;
    document.getElementById("kpi-assignments-val").textContent = pendingAssigns.length;
    document.getElementById("kpi-assignments-meta").textContent = `${overdueCount} Overdue requires attention`;

    // Fees KPI
    const remainingFee = Math.max(0, state.fees.totalSemesterFee - state.fees.paidAmount);
    document.getElementById("kpi-fee-val").textContent = `₹${remainingFee.toLocaleString("en-IN")}`;
    document.getElementById("kpi-fee-meta").textContent =
      remainingFee === 0 ? "All semester dues cleared" : `Deadline: ${state.fees.deadline}`;

    // Today's Classes List
    const classesEl = document.getElementById("overview-today-classes");
    classesEl.innerHTML = todays
      .map((c) => {
        const badgeCls =
          c.status === "Completed" ? "badge-success" : c.status === "Missed" ? "badge-danger" : "badge-info";
        return `
        <div class="list-item-row">
          <div>
            <strong>${escapeHtml(c.subject)}</strong>
            <div class="text-xs text-muted">${formatTimeRange(c.start, c.end)} • ${escapeHtml(c.room)} • ${escapeHtml(c.faculty)}</div>
          </div>
          <span class="badge ${badgeCls}">${escapeHtml(c.status)}</span>
        </div>
      `;
      })
      .join("");

    // Occupancy Widget
    const totalPcs = state.labs.reduce((sum, l) => sum + l.pcs.length, 0);
    const availPcs = state.labs.reduce(
      (sum, l) => sum + l.pcs.filter((p) => p.status === "Available").length,
      0
    );
    const crowdColor =
      state.canteen.level === "GREEN"
        ? "badge-success"
        : state.canteen.level === "YELLOW"
        ? "badge-warning"
        : "badge-danger";

    document.getElementById("overview-occupancy-widget").innerHTML = `
      <div class="stack-list">
        <div class="list-item-row">
          <div>
            <strong>Main Canteen Crowd</strong>
            <div class="text-xs text-muted">Est. wait: ~${state.canteen.waitMinutes} mins (${state.canteen.occupancyPercent}% full)</div>
          </div>
          <span class="badge ${crowdColor}">${state.canteen.level}</span>
        </div>
        <div class="list-item-row">
          <div>
            <strong>Computer Labs Open Workstations</strong>
            <div class="text-xs text-muted">${availPcs} of ${totalPcs} PCs ready for reservation</div>
          </div>
          <span class="badge badge-info">${availPcs} Available</span>
        </div>
        <div class="list-item-row">
          <div>
            <strong>Faculty Doubt Slots</strong>
            <div class="text-xs text-muted">${state.faculty.filter((f) => f.status === "Available for Doubts").length} professors currently available in cabins</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-jump="faculty">View</button>
        </div>
      </div>
    `;

    // Priority Assignments
    const assignEl = document.getElementById("overview-assignments-list");
    assignEl.innerHTML = pendingAssigns.slice(0, 3).length
      ? pendingAssigns
          .slice(0, 3)
          .map((a) => {
            const isOverdue = a.deadline < TODAY_ISO;
            return `
            <div class="list-item-row">
              <div>
                <strong>${escapeHtml(a.title)}</strong>
                <div class="text-xs text-muted">${escapeHtml(a.subject)} • Due ${escapeHtml(a.deadline)}</div>
              </div>
              <span class="badge ${isOverdue ? "badge-danger" : "badge-warning"}">${isOverdue ? "Overdue" : a.priority}</span>
            </div>
          `;
          })
          .join("")
      : `<div class="empty-state">All assignments completed!</div>`;

    // Events & Notices
    const evAnnEl = document.getElementById("overview-events-announcements");
    const urgentAnn = state.announcements[0];
    const nextEv = state.events[0];
    evAnnEl.innerHTML = `
      <div class="list-item-row">
        <div>
          <span class="badge badge-danger">Urgent Notice</span>
          <strong style="display:block;margin-top:4px;">${escapeHtml(urgentAnn.title)}</strong>
          <div class="text-xs text-muted">${escapeHtml(urgentAnn.department)} • ${escapeHtml(urgentAnn.date)}</div>
        </div>
      </div>
      <div class="list-item-row">
        <div>
          <span class="badge badge-info">Featured Event</span>
          <strong style="display:block;margin-top:4px;">${escapeHtml(nextEv.name)}</strong>
          <div class="text-xs text-muted">${escapeHtml(nextEv.date)} • ${escapeHtml(nextEv.location)}</div>
        </div>
      </div>
    `;
  }

  function renderTimetable() {
    const clashes = detectScheduleClashes();
    document.getElementById("timetable-clash-banner").innerHTML = renderClashBannerHTML(clashes);

    const dailyPanel = document.getElementById("timetable-daily-panel");
    const weeklyPanel = document.getElementById("timetable-weekly-panel");
    dailyPanel.classList.toggle("hidden", ttViewMode !== "daily");
    weeklyPanel.classList.toggle("hidden", ttViewMode !== "weekly");

    // Daily cards
    const todays = state.timetable.filter((c) => c.day === TODAY_DAY);
    document.getElementById("daily-timetable-list").innerHTML = todays
      .map((c) => {
        const stLower = c.status.toLowerCase();
        const badgeCls =
          c.status === "Completed" ? "badge-success" : c.status === "Missed" ? "badge-danger" : "badge-info";
        return `
        <div class="tt-card status-${stLower}">
          <div class="card-header">
            <span class="badge ${badgeCls}">${escapeHtml(c.status)}</span>
            <span class="text-xs text-muted">${escapeHtml(c.code)}</span>
          </div>
          <h4>${escapeHtml(c.subject)}</h4>
          <p class="text-sm text-muted mt-12">🕒 ${formatTimeRange(c.start, c.end)}</p>
          <p class="text-sm text-muted">📍 ${escapeHtml(c.room)}</p>
          <p class="text-sm text-muted">👩‍🏫 ${escapeHtml(c.faculty)}</p>
          <div class="btn-group mt-16">
            <button type="button" class="btn btn-secondary btn-sm" data-cycle-tt="${c.id}">Toggle Status</button>
          </div>
        </div>
      `;
      })
      .join("");

    // Weekly grid
    const slots = ["09:00", "10:00", "11:30", "14:00"];
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    document.getElementById("weekly-timetable-tbody").innerHTML = slots
      .map((slotStart) => {
        const cells = days
          .map((d) => {
            const match = state.timetable.find((c) => c.day === d && c.start === slotStart);
            if (!match) return `<td class="text-muted text-xs">—</td>`;
            return `
              <td>
                <strong>${escapeHtml(match.subject)}</strong>
                <div class="text-xs text-muted">${escapeHtml(match.room)}</div>
                <div class="text-xs text-muted">${escapeHtml(match.faculty)}</div>
              </td>
            `;
          })
          .join("");
        return `<tr><td><strong>${formatMinutes(timeToMinutes(slotStart))}</strong></td>${cells}</tr>`;
      })
      .join("");
  }

  function renderAttendance() {
    // Populate subject selector in calculator
    const selectEl = document.getElementById("calc-subject-select");
    const currentVal = selectEl.value;
    selectEl.innerHTML =
      `<option value="custom">-- Custom Manual Input --</option>` +
      state.attendance
        .map((s) => `<option value="${s.id}">${escapeHtml(s.subject)} (${s.attended}/${s.conducted})</option>`)
        .join("");
    if (currentVal) selectEl.value = currentVal;

    updateCalculatorOutput();

    // Render subject cards
    document.getElementById("subject-attendance-grid").innerHTML = state.attendance
      .map((sub) => {
        const pct = sub.conducted ? (sub.attended / sub.conducted) * 100 : 0;
        const missed = sub.conducted - sub.attended;
        const rec = calculateAttendanceRecovery(sub.conducted, sub.attended, sub.requiredPercent);
        const barClass = pct >= 75 ? "safe" : pct >= 68 ? "warn" : "danger";
        const badgeClass = pct >= 75 ? "badge-success" : "badge-danger";

        return `
        <div class="card">
          <div class="card-header">
            <span class="badge badge-neutral">${escapeHtml(sub.code)}</span>
            <span class="badge ${badgeClass}">${pct.toFixed(1)}%</span>
          </div>
          <h4>${escapeHtml(sub.subject)}</h4>
          <div class="progress-track">
            <div class="progress-fill ${barClass}" style="width:${Math.min(100, pct)}%"></div>
          </div>
          <p class="text-xs text-muted">Attended: <strong>${sub.attended}</strong> / ${sub.conducted} • Missed: <strong>${missed}</strong> • Demo Policy: ${sub.requiredPercent}%</p>
          <p class="text-sm mt-12"><strong>${rec.needed > 0 ? `Need ${rec.needed} consecutive class(es)` : "Eligible standing"}</strong></p>
          <div class="btn-group mt-12">
            <button type="button" class="btn btn-secondary btn-sm" data-mark-att="${sub.id}" data-att-type="present">+1 Present</button>
            <button type="button" class="btn btn-secondary btn-sm" data-mark-att="${sub.id}" data-att-type="absent">+1 Absent</button>
          </div>
        </div>
      `;
      })
      .join("");

    // Render exemption requests
    const reqList = document.getElementById("exemption-requests-list");
    if (!state.attendanceRequests.length) {
      reqList.innerHTML = `<div class="empty-state">No attendance consideration requests submitted yet.</div>`;
      return;
    }

    reqList.innerHTML = state.attendanceRequests
      .map((req) => {
        const badgeCls =
          req.status === "Approved" ? "badge-success" : req.status === "Rejected" ? "badge-danger" : "badge-warning";
        const adminControls =
          state.adminSimMode && req.status === "Pending"
            ? `<div class="btn-group mt-12">
                <button type="button" class="btn btn-success btn-sm" data-admin-exm="${req.id}" data-decision="Approved">Approve (Admin)</button>
                <button type="button" class="btn btn-outline-danger btn-sm" data-admin-exm="${req.id}" data-decision="Rejected">Reject (Admin)</button>
              </div>`
            : "";

        return `
        <div class="list-item-row">
          <div>
            <div class="btn-group">
              <span class="badge badge-neutral">${escapeHtml(req.id)}</span>
              <span class="badge badge-info">${escapeHtml(req.category)}</span>
              <span class="badge ${badgeCls}">${escapeHtml(req.status)}</span>
            </div>
            <strong style="display:block;margin-top:6px;">${escapeHtml(req.eventName)} (${escapeHtml(req.date)})</strong>
            <p class="text-sm text-muted">${escapeHtml(req.explanation)}</p>
            <p class="text-xs text-muted mt-12">📎 Document: ${escapeHtml(req.fileName)} • Reviewer Note: ${escapeHtml(req.reviewerNote)}</p>
            ${adminControls}
          </div>
        </div>
      `;
      })
      .join("");
  }

  function updateCalculatorOutput() {
    const total = document.getElementById("calc-total").value;
    const attended = document.getElementById("calc-attended").value;
    const target = document.getElementById("calc-target").value;
    const res = calculateAttendanceRecovery(total, attended, target);
    const outBox = document.getElementById("calc-output-box");

    if (!res.valid) {
      outBox.innerHTML = `<div class="form-alert error">${escapeHtml(res.message)}</div>`;
      return;
    }

    const barCls = res.currentPercent >= Number(target) ? "safe" : "danger";
    outBox.innerHTML = `
      <div class="label-row">
        <span class="text-sm font-bold">Current Attendance</span>
        <strong>${res.currentPercent.toFixed(1)}% (Target: ${escapeHtml(target)}%)</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${barCls}" style="width:${Math.min(100, res.currentPercent)}%"></div>
      </div>
      <div class="kpi-value" style="margin:10px 0 4px;">
        ${res.needed > 0 ? `+${res.needed} Consecutive Lectures` : "0 Additional Lectures Needed"}
      </div>
      <p class="text-sm text-muted">${escapeHtml(res.message)}</p>
    `;
  }

  function renderAssignments() {
    const search = document.getElementById("assignment-search-input").value.trim().toLowerCase();
    const overdueItems = state.assignments.filter((a) => !a.completed && a.deadline < TODAY_ISO);

    const overdueAlert = document.getElementById("overdue-assignments-alert");
    if (overdueItems.length > 0 && assignFilter !== "completed") {
      overdueAlert.classList.remove("hidden");
      overdueAlert.innerHTML = `
        <div class="clash-alert-card">
          <div>
            <h4>⚠️ ${overdueItems.length} Overdue Assignment(s)</h4>
            <p>${overdueItems.map((o) => escapeHtml(o.title)).join(", ")} passed the deadline (${TODAY_ISO}).</p>
          </div>
        </div>
      `;
    } else {
      overdueAlert.classList.add("hidden");
    }

    let list = state.assignments.slice();
    if (assignFilter === "pending") list = list.filter((a) => !a.completed && a.deadline >= TODAY_ISO);
    if (assignFilter === "overdue") list = list.filter((a) => !a.completed && a.deadline < TODAY_ISO);
    if (assignFilter === "completed") list = list.filter((a) => a.completed);

    if (search) {
      list = list.filter(
        (a) => a.title.toLowerCase().includes(search) || a.subject.toLowerCase().includes(search)
      );
    }

    const container = document.getElementById("assignments-list-container");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📝</div><p>No assignments match your current filter.</p></div>`;
      return;
    }

    container.innerHTML = list
      .map((a) => {
        const isOverdue = !a.completed && a.deadline < TODAY_ISO;
        const prioBadge =
          a.priority === "High" ? "badge-danger" : a.priority === "Medium" ? "badge-warning" : "badge-neutral";
        return `
        <article class="assignment-card ${isOverdue ? "overdue" : ""} ${a.completed ? "completed" : ""}">
          <div>
            <div class="card-header">
              <span class="badge ${prioBadge}">${escapeHtml(a.priority)} Priority</span>
              <span class="badge ${a.completed ? "badge-success" : isOverdue ? "badge-danger" : "badge-info"}">
                ${a.completed ? "Completed" : isOverdue ? "Overdue" : "Pending"}
              </span>
            </div>
            <h4>${escapeHtml(a.title)}</h4>
            <p class="text-xs text-muted mt-12">📘 ${escapeHtml(a.subject)} • Due: <strong>${escapeHtml(a.deadline)}</strong></p>
            <p class="text-sm text-muted mt-12">${escapeHtml(a.description)}</p>
          </div>
          <div class="btn-group">
            <button type="button" class="btn ${a.completed ? "btn-secondary" : "btn-primary"} btn-sm" data-toggle-assign="${a.id}">
              ${a.completed ? "Reopen" : "Mark Complete"}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-edit-assign="${a.id}">Edit</button>
            <button type="button" class="btn btn-outline-danger btn-sm" data-delete-assign="${a.id}">Delete</button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderEvents() {
    const search = document.getElementById("event-search-input").value.trim().toLowerCase();
    const cat = document.getElementById("event-category-filter").value;

    let list = state.events.slice();
    if (eventTab === "registered") list = list.filter((e) => e.registered);
    if (cat !== "All") list = list.filter((e) => e.category === cat);
    if (search) {
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(search) ||
          e.location.toLowerCase().includes(search) ||
          e.organizer.toLowerCase().includes(search)
      );
    }

    const container = document.getElementById("events-grid-container");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🎟️</div><p>No campus events found for this filter.</p></div>`;
      return;
    }

    container.innerHTML = list
      .map((ev) => {
        const isExpired = ev.deadline < TODAY_ISO;
        // Check if registering on TODAY_ISO creates a clash
        const clashesWithToday =
          ev.date === TODAY_ISO &&
          state.timetable.some(
            (c) =>
              c.day === TODAY_DAY &&
              Math.max(timeToMinutes(ev.start), timeToMinutes(c.start)) <
                Math.min(timeToMinutes(ev.end), timeToMinutes(c.end))
          );

        return `
        <article class="media-card">
          <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.name)}" class="media-card-img" onerror="this.src='${FALLBACK_IMG}'" />
          <div class="media-card-body">
            <div>
              <div class="card-header">
                <span class="badge badge-info">${escapeHtml(ev.category)}</span>
                ${
                  isExpired
                    ? `<span class="badge badge-neutral">Deadline Passed</span>`
                    : ev.registered
                    ? `<span class="badge badge-success">Registered</span>`
                    : `<span class="badge badge-warning">Open</span>`
                }
              </div>
              <h4>${escapeHtml(ev.name)}</h4>
              <p class="text-xs text-muted mt-12">📅 ${escapeHtml(ev.date)} • ${formatTimeRange(ev.start, ev.end)}</p>
              <p class="text-xs text-muted">📍 ${escapeHtml(ev.location)} • By ${escapeHtml(ev.organizer)}</p>
              ${
                clashesWithToday
                  ? `<p class="text-xs" style="color:var(--danger);font-weight:600;margin-top:8px;">⚠️ Overlaps with today's class timetable</p>`
                  : ""
              }
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-secondary btn-sm" data-event-details="${ev.id}">Details</button>
              ${
                ev.registered
                  ? `<button type="button" class="btn btn-outline-danger btn-sm" data-toggle-event-reg="${ev.id}">Cancel Registration</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" ${isExpired ? "disabled" : ""} data-toggle-event-reg="${ev.id}">
                      ${isExpired ? "Registration Closed" : "Register Now"}
                    </button>`
              }
            </div>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderLostAndFound() {
    // Metrics bar
    const stats = [
      { label: "Lost Reports", val: state.lostItems.length },
      { label: "Found Items", val: state.foundItems.length },
      { label: "Pending Claims", val: state.claims.filter((c) => c.status === "Under Verification" || c.status === "Additional Proof Required").length },
      { label: "Under Verification", val: state.foundItems.filter((f) => f.status === "Under Verification").length },
      { label: "CCTV Requests", val: state.cctvRequests.length },
      { label: "Returned Items", val: state.foundItems.filter((f) => f.status === "Returned").length }
    ];

    document.getElementById("lf-stats-grid").innerHTML = stats
      .map(
        (s) => `
      <div class="kpi-card">
        <span class="kpi-label">${s.label}</span>
        <div class="kpi-value">${s.val}</div>
      </div>
    `
      )
      .join("");

    const search = document.getElementById("lf-search-input").value.trim().toLowerCase();
    const cat = document.getElementById("lf-category-filter").value;
    const target = document.getElementById("lf-tab-content");

    if (lfTab === "found") {
      let items = state.foundItems.slice();
      if (cat !== "All") items = items.filter((i) => i.category === cat);
      if (search) {
        items = items.filter(
          (i) => i.name.toLowerCase().includes(search) || i.foundLocation.toLowerCase().includes(search)
        );
      }
      if (!items.length) {
        target.innerHTML = `<div class="empty-state">No found items match your filter.</div>`;
        return;
      }
      target.innerHTML = `<div class="lf-cards-grid">${items
        .map((item) => {
          const itemClaims = state.claims.filter((c) => c.foundItemId === item.id && c.status !== "Rejected");
          const stBadge =
            item.status === "Returned"
              ? "badge-success"
              : item.status === "Ready for Handover"
              ? "badge-info"
              : item.status === "Under Verification"
              ? "badge-warning"
              : "badge-neutral";

          return `
          <article class="media-card">
            <img src="${escapeHtml(item.image || FALLBACK_IMG)}" alt="${escapeHtml(item.name)}" class="media-card-img" onerror="this.src='${FALLBACK_IMG}'" />
            <div class="media-card-body">
              <div>
                <div class="card-header">
                  <span class="badge badge-info">${escapeHtml(item.category)}</span>
                  <span class="badge ${stBadge}">${escapeHtml(item.status)}</span>
                </div>
                <h4>${escapeHtml(item.name)}</h4>
                <p class="text-xs text-muted mt-12">📍 Found at: ${escapeHtml(item.foundLocation)}</p>
                <p class="text-xs text-muted">📅 Found Date: ${escapeHtml(item.foundDate)} at ${escapeHtml(item.foundTime)}</p>
                <p class="text-sm text-muted mt-12">${escapeHtml(item.description)}</p>
                <p class="text-xs mt-12"><strong>Hold Policy:</strong> ${item.holdDays}-day anti-fraud check • Active Claims: ${itemClaims.length}</p>
              </div>
              <div class="btn-group">
                ${
                  item.status === "Returned"
                    ? `<button type="button" class="btn btn-secondary btn-sm" disabled>Item Returned</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-open-claim="${item.id}">Submit Ownership Claim</button>`
                }
              </div>
            </div>
          </article>
        `;
        })
        .join("")}</div>`;
    } else if (lfTab === "lost") {
      let items = state.lostItems.slice();
      if (cat !== "All") items = items.filter((i) => i.category === cat);
      if (search) items = items.filter((i) => i.name.toLowerCase().includes(search));
      target.innerHTML = items.length
        ? `<div class="stack-list">${items
            .map(
              (l) => `
            <div class="list-item-row">
              <div>
                <span class="badge badge-warning">${escapeHtml(l.category)}</span>
                <strong style="display:block;margin-top:4px;">${escapeHtml(l.name)}</strong>
                <p class="text-sm text-muted">${escapeHtml(l.description)}</p>
                <p class="text-xs text-muted">Last seen: ${escapeHtml(l.location)} on ${escapeHtml(l.lostDate)} (${escapeHtml(l.lostTime)}) • Contact: ${escapeHtml(l.contact)}</p>
              </div>
              <span class="badge badge-neutral">${escapeHtml(l.status)}</span>
            </div>
          `
            )
            .join("")}</div>`
        : `<div class="empty-state">No lost item reports found.</div>`;
    } else if (lfTab === "claims") {
      if (!state.claims.length) {
        target.innerHTML = `<div class="empty-state">No ownership claims have been submitted yet.</div>`;
        return;
      }
      target.innerHTML = `<div class="stack-list">${state.claims
        .map((c) => {
          const badgeCls =
            c.status === "Ready for Handover" || c.status === "Returned"
              ? "badge-success"
              : c.status === "Rejected"
              ? "badge-danger"
              : "badge-warning";

          const adminBtns = state.adminSimMode
            ? `<div class="btn-group mt-12">
                ${
                  c.status !== "Ready for Handover" && c.status !== "Returned" && c.status !== "Rejected"
                    ? `<button type="button" class="btn btn-success btn-sm" data-admin-claim="${c.id}" data-claim-action="handover">Verify & Mark Ready for Handover</button>`
                    : ""
                }
                ${
                  c.status === "Ready for Handover"
                    ? `<button type="button" class="btn btn-primary btn-sm" data-admin-claim="${c.id}" data-claim-action="returned">Mark Item Returned</button>`
                    : ""
                }
                ${
                  c.status !== "Rejected" && c.status !== "Returned"
                    ? `<button type="button" class="btn btn-outline-danger btn-sm" data-admin-claim="${c.id}" data-claim-action="reject">Reject Claim</button>`
                    : ""
                }
              </div>`
            : "";

          return `
          <div class="card">
            <div class="card-header">
              <div>
                <span class="badge badge-neutral">${escapeHtml(c.id)}</span>
                <span class="badge ${badgeCls}">${escapeHtml(c.status)}</span>
              </div>
              <span class="text-xs text-muted">Expected Verification: ${escapeHtml(c.expectedVerificationDate)}</span>
            </div>
            <h4>Item: ${escapeHtml(c.foundItemName)}</h4>
            <p class="text-sm mt-12"><strong>Claimant:</strong> ${escapeHtml(c.claimantName)} (${escapeHtml(c.claimantEmail)}) • Claimed Lost Date: ${escapeHtml(c.lostDate)}</p>
            <p class="text-sm text-muted"><strong>Identifying Features:</strong> ${escapeHtml(c.features)}</p>
            <p class="text-xs text-muted mt-12">📎 Proof: ${escapeHtml(c.proofProvided || "None provided — queued for manual/CCTV check")}</p>
            <p class="text-xs mt-12" style="color:var(--navy);"><strong>Verification Log:</strong> ${escapeHtml(c.adminNote)}</p>
            ${
              c.status === "Ready for Handover"
                ? `<div class="form-alert success mt-12">Collection Instructions: Visit Campus Security Office (Admin Block Room 102) with your physical Student ID card to sign the handover register.</div>`
                : ""
            }
            ${adminBtns}
          </div>
        `;
        })
        .join("")}</div>`;
    } else if (lfTab === "cctv") {
      if (!state.cctvRequests.length) {
        target.innerHTML = `<div class="empty-state">No CCTV review requests submitted.</div>`;
        return;
      }
      target.innerHTML = `<div class="stack-list">${state.cctvRequests
        .map((r) => {
          const badgeCls =
            r.status === "Approved" ? "badge-success" : r.status === "Rejected" ? "badge-danger" : "badge-warning";
          const adminBtns = state.adminSimMode
            ? `<div class="btn-group mt-12">
                <button type="button" class="btn btn-success btn-sm" data-admin-cctv="${r.id}" data-cctv-action="Approved">Approve Investigation</button>
                <button type="button" class="btn btn-secondary btn-sm" data-admin-cctv="${r.id}" data-cctv-action="Completed">Mark Investigation Completed</button>
                <button type="button" class="btn btn-outline-danger btn-sm" data-admin-cctv="${r.id}" data-cctv-action="Rejected">Reject Request</button>
              </div>`
            : "";

          return `
          <div class="card">
            <div class="card-header">
              <div>
                <span class="badge badge-neutral">${escapeHtml(r.id)}</span>
                <span class="badge ${badgeCls}">${escapeHtml(r.status)}</span>
              </div>
              <span class="text-xs text-muted">${escapeHtml(r.investigationStage)}</span>
            </div>
            <h4>${escapeHtml(r.itemName)} (${escapeHtml(r.category)})</h4>
            <p class="text-xs text-muted mt-12">📍 ${escapeHtml(r.location)} • Approx. ${escapeHtml(r.lostDate)} at ${escapeHtml(r.lostTime)}</p>
            <p class="text-sm text-muted mt-12">${escapeHtml(r.explanation)}</p>
            <p class="text-xs mt-12"><strong>Security Remark:</strong> ${escapeHtml(r.adminRemark)}</p>
            ${adminBtns}
          </div>
        `;
        })
        .join("")}</div>`;
    }
  }

  function renderFacilities() {
    const c = state.canteen;
    const badgeCls =
      c.level === "GREEN" ? "badge-success" : c.level === "YELLOW" ? "badge-warning" : "badge-danger";
    const fillCls = c.level === "GREEN" ? "safe" : c.level === "YELLOW" ? "warn" : "danger";
    const guidance =
      c.level === "GREEN"
        ? "Low crowd — comfortable seating available right now."
        : c.level === "YELLOW"
        ? "Moderate crowd — expect a short queue at main counters."
        : "High crowd — peak lunch rush. Consider visiting after 20 minutes.";

    document.getElementById("canteen-monitor-card").innerHTML = `
      <div class="card-header">
        <div>
          <h3>University Canteen Crowd Monitor</h3>
          <p class="text-xs text-muted">Last updated: ${escapeHtml(c.lastUpdated)}</p>
        </div>
        <span class="badge ${badgeCls}">${c.level} • ${c.occupancyPercent}% Occupancy</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${fillCls}" style="width:${c.occupancyPercent}%"></div>
      </div>
      <div class="form-row-between" style="margin-bottom:0;">
        <span class="text-sm">${guidance}</span>
        <strong class="text-sm">Est. Wait: ~${c.waitMinutes} mins</strong>
      </div>
    `;

    // Lab dropdown
    const labSelect = document.getElementById("facility-lab-select");
    const prevLab = labSelect.value;
    labSelect.innerHTML = state.labs.map((l) => `<option value="${l.id}">${escapeHtml(l.name)}</option>`).join("");
    if (prevLab && state.labs.some((l) => l.id === prevLab)) labSelect.value = prevLab;

    const selectedLab = state.labs.find((l) => l.id === labSelect.value) || state.labs[0];
    const onlyAvail = document.getElementById("facility-only-available").checked;

    const total = selectedLab.pcs.length;
    const avail = selectedLab.pcs.filter((p) => p.status === "Available").length;
    const occ = selectedLab.pcs.filter((p) => p.status === "Occupied").length;
    const occPct = Math.round((occ / total) * 100);

    document.getElementById("facility-lab-summary").innerHTML = `
      <span>Total PCs: <strong>${total}</strong></span>
      <span>Available: <strong style="color:var(--success);">${avail}</strong></span>
      <span>Occupied: <strong style="color:var(--danger);">${occ}</strong></span>
      <span>Occupancy: <strong>${occPct}%</strong></span>
    `;

    const pcs = onlyAvail ? selectedLab.pcs.filter((p) => p.status === "Available") : selectedLab.pcs;
    document.getElementById("facility-pc-grid").innerHTML = pcs.length
      ? pcs
          .map((pc) => {
            const stLower = pc.status.toLowerCase();
            const badge =
              pc.status === "Available"
                ? "badge-success"
                : pc.status === "Occupied"
                ? "badge-danger"
                : "badge-warning";
            return `
            <div class="pc-tile ${stLower}">
              <strong>${escapeHtml(pc.id)}</strong>
              <div class="mt-12"><span class="badge ${badge}">${escapeHtml(pc.status)}</span></div>
              <div class="text-xs text-muted mt-12">${escapeHtml(pc.spec)}</div>
            </div>
          `;
          })
          .join("")
      : `<div class="empty-state">No available PCs in this laboratory right now.</div>`;
  }

  function renderReservations() {
    // Populate Lab select
    const labSel = document.getElementById("res-lab-select");
    const prevLab = labSel.value;
    labSel.innerHTML = state.labs.map((l) => `<option value="${l.id}">${escapeHtml(l.name)}</option>`).join("");
    if (prevLab && state.labs.some((l) => l.id === prevLab)) labSel.value = prevLab;

    const dateInput = document.getElementById("res-lab-date");
    if (!dateInput.value) dateInput.value = addDays(TODAY_ISO, 1);
    dateInput.min = TODAY_ISO;

    populateAvailablePcsForReservation();

    // Populate Faculty select
    const facSel = document.getElementById("res-faculty-select");
    const prevFac = facSel.value;
    facSel.innerHTML = state.faculty
      .map((f) => `<option value="${f.id}">${escapeHtml(f.name)} (${escapeHtml(f.subject)})</option>`)
      .join("");
    if (prevFac && state.faculty.some((f) => f.id === prevFac)) facSel.value = prevFac;

    const facDate = document.getElementById("res-fac-date");
    if (!facDate.value) facDate.value = addDays(TODAY_ISO, 1);
    facDate.min = TODAY_ISO;

    populateFacultySlots();

    // Render active lab reservations
    const labList = document.getElementById("my-lab-reservations-list");
    labList.innerHTML = state.labReservations.length
      ? state.labReservations
          .map(
            (r) => `
          <div class="list-item-row">
            <div>
              <span class="badge badge-neutral">${escapeHtml(r.id)}</span>
              <span class="badge ${r.status === "Cancelled" ? "badge-danger" : "badge-success"}">${escapeHtml(r.status)}</span>
              <strong style="display:block;margin-top:4px;">${escapeHtml(r.labName)} — ${escapeHtml(r.pcId)}</strong>
              <span class="text-xs text-muted">${escapeHtml(r.date)} • ${escapeHtml(r.slot)}</span>
            </div>
            ${
              r.status === "Confirmed"
                ? `<button type="button" class="btn btn-outline-danger btn-sm" data-cancel-lab-res="${r.id}">Cancel</button>`
                : ""
            }
          </div>
        `
          )
          .join("")
      : `<div class="empty-state">No laboratory reservations yet.</div>`;

    // Render faculty appointments
    const appList = document.getElementById("my-faculty-appointments-list");
    appList.innerHTML = state.facultyAppointments.length
      ? state.facultyAppointments
          .map(
            (a) => `
          <div class="list-item-row">
            <div>
              <span class="badge badge-neutral">${escapeHtml(a.id)}</span>
              <span class="badge ${a.status === "Cancelled" ? "badge-danger" : "badge-success"}">${escapeHtml(a.status)}</span>
              <strong style="display:block;margin-top:4px;">${escapeHtml(a.facultyName)}</strong>
              <div class="text-xs text-muted">${escapeHtml(a.date)} • ${escapeHtml(a.slot)}</div>
              <div class="text-xs text-muted">Reason: ${escapeHtml(a.reason)}</div>
            </div>
            ${
              a.status !== "Cancelled"
                ? `<button type="button" class="btn btn-outline-danger btn-sm" data-cancel-fac-app="${a.id}">Cancel</button>`
                : ""
            }
          </div>
        `
          )
          .join("")
      : `<div class="empty-state">No faculty appointments booked yet.</div>`;
  }

  function populateAvailablePcsForReservation() {
    const labId = document.getElementById("res-lab-select").value;
    const lab = state.labs.find((l) => l.id === labId) || state.labs[0];
    const pcSel = document.getElementById("res-pc-select");
    const openPcs = lab.pcs.filter((p) => p.status === "Available");

    pcSel.innerHTML = openPcs.length
      ? openPcs.map((p) => `<option value="${p.id}">${escapeHtml(p.id)} (${escapeHtml(p.spec)})</option>`).join("")
      : `<option value="">No available PCs in this lab</option>`;
  }

  function populateFacultySlots() {
    const facId = document.getElementById("res-faculty-select").value;
    const fac = state.faculty.find((f) => f.id === facId) || state.faculty[0];
    const slotSel = document.getElementById("res-fac-slot");
    slotSel.innerHTML = fac.slots.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
  }

  function renderFaculty() {
    const search = document.getElementById("faculty-search-input").value.trim().toLowerCase();
    const statusFilter = document.getElementById("faculty-status-filter").value;

    let list = state.faculty.slice();
    if (statusFilter !== "All") list = list.filter((f) => f.status === statusFilter);
    if (search) {
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(search) ||
          f.subject.toLowerCase().includes(search) ||
          f.department.toLowerCase().includes(search)
      );
    }

    const container = document.getElementById("faculty-directory-grid");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state">No faculty members match your search.</div>`;
      return;
    }

    container.innerHTML = list
      .map((f) => {
        const initials = f.name
          .replace("Dr. ", "")
          .replace("Prof. ", "")
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2);
        const stBadge =
          f.status === "Available for Doubts"
            ? "badge-success"
            : f.status === "On Break"
            ? "badge-warning"
            : "badge-neutral";

        return `
        <article class="card">
          <div class="card-header">
            <div style="display:flex;align-items:center;gap:12px;">
              <span class="avatar-circle" style="width:42px;height:42px;">${escapeHtml(initials)}</span>
              <div>
                <h4>${escapeHtml(f.name)}</h4>
                <span class="text-xs text-muted">${escapeHtml(f.department)}</span>
              </div>
            </div>
            <span class="badge ${stBadge}">${escapeHtml(f.status)}</span>
          </div>
          <p class="text-sm"><strong>Subject:</strong> ${escapeHtml(f.subject)}</p>
          <p class="text-xs text-muted mt-12">📍 Current: ${escapeHtml(f.currentRoom)} • Office: ${escapeHtml(f.officeLocation)}</p>
          <p class="text-xs text-muted">🕒 Next Available: ${escapeHtml(f.nextAvailable)}</p>
          <div class="mt-16">
            <button type="button" class="btn btn-secondary btn-sm full-width" data-book-faculty="${f.id}">Book Doubt Slot</button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderFees() {
    const f = state.fees;
    const remaining = Math.max(0, f.totalSemesterFee - f.paidAmount);
    const isOverdue = remaining > 0 && f.deadline < TODAY_ISO;
    const statusBadge =
      remaining === 0
        ? `<span class="badge badge-success">Paid in Full</span>`
        : isOverdue
        ? `<span class="badge badge-danger">Overdue</span>`
        : `<span class="badge badge-warning">Deadline Approaching</span>`;

    document.getElementById("fee-summary-cards").innerHTML = `
      <div class="kpi-card">
        <span class="kpi-label">Total Semester Fee</span>
        <div class="kpi-value">₹${f.totalSemesterFee.toLocaleString("en-IN")}</div>
        <div class="kpi-meta">Academic Year 2026–27</div>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Amount Paid</span>
        <div class="kpi-value" style="color:var(--success);">₹${f.paidAmount.toLocaleString("en-IN")}</div>
        <div class="kpi-meta">${f.transactions.length} Verified Receipts</div>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Remaining Balance</span>
        <div class="kpi-value" style="color:${remaining > 0 ? "var(--danger)" : "var(--success)"};">₹${remaining.toLocaleString("en-IN")}</div>
        <div class="kpi-meta">Due: ${escapeHtml(f.deadline)}</div>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Payment Standing</span>
        <div class="mt-12">${statusBadge}</div>
        <div class="kpi-meta mt-12">Installment 2 Window</div>
      </div>
    `;

    document.getElementById("fee-transactions-list").innerHTML = f.transactions
      .map(
        (t) => `
      <div class="list-item-row">
        <div>
          <strong>${escapeHtml(t.title)}</strong>
          <div class="text-xs text-muted">${escapeHtml(t.id)} • ${escapeHtml(t.date)} • ${escapeHtml(t.mode)}</div>
        </div>
        <div style="text-align:right;">
          <strong>₹${t.amount.toLocaleString("en-IN")}</strong>
          <div class="mt-12">
            <button type="button" class="btn btn-secondary btn-sm" data-view-receipt="${t.id}">Receipt</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    const extEl = document.getElementById("fee-extensions-list");
    if (!f.extensionRequests.length) {
      extEl.innerHTML = `<div class="empty-state">No fee extension requests submitted.</div>`;
      return;
    }

    extEl.innerHTML = f.extensionRequests
      .map((ext) => {
        const bCls =
          ext.status === "Approved" ? "badge-success" : ext.status === "Rejected" ? "badge-danger" : "badge-warning";
        const adminBtns =
          state.adminSimMode && ext.status === "Pending"
            ? `<div class="btn-group mt-12">
                <button type="button" class="btn btn-success btn-sm" data-admin-fee="${ext.id}" data-fee-decision="Approved">Approve Extension</button>
                <button type="button" class="btn btn-outline-danger btn-sm" data-admin-fee="${ext.id}" data-fee-decision="Rejected">Reject</button>
              </div>`
            : "";

        return `
        <div class="list-item-row">
          <div>
            <span class="badge badge-neutral">${escapeHtml(ext.id)}</span>
            <span class="badge ${bCls}">${escapeHtml(ext.status)}</span>
            <strong style="display:block;margin-top:6px;">₹${ext.amountPending.toLocaleString("en-IN")} → Requested Date: ${escapeHtml(ext.requestedDate)}</strong>
            <p class="text-xs text-muted">${escapeHtml(ext.reason)}: ${escapeHtml(ext.explanation)}</p>
            <p class="text-xs mt-12"><strong>Accounts Note:</strong> ${escapeHtml(ext.adminResponse)}</p>
            ${adminBtns}
          </div>
        </div>
      `;
      })
      .join("");
  }

  function renderAnnouncements() {
    const search = document.getElementById("announcement-search-input").value.trim().toLowerCase();
    const cat = document.getElementById("announcement-category-filter").value;

    let list = state.announcements.slice();
    if (cat !== "All") list = list.filter((a) => a.category === cat);
    if (search) {
      list = list.filter(
        (a) => a.title.toLowerCase().includes(search) || a.description.toLowerCase().includes(search)
      );
    }

    const container = document.getElementById("announcements-list-container");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state">No circulars match your search.</div>`;
      return;
    }

    container.innerHTML = list
      .map((a) => {
        const prioBadge =
          a.priority === "Urgent" ? "badge-danger" : a.priority === "Important" ? "badge-warning" : "badge-info";
        return `
        <article class="card" style="${a.priority === "Urgent" ? "border-left:4px solid var(--danger);" : ""}">
          <div class="card-header">
            <div class="btn-group">
              <span class="badge ${prioBadge}">${escapeHtml(a.priority)}</span>
              <span class="badge badge-neutral">${escapeHtml(a.category)}</span>
            </div>
            <span class="text-xs text-muted">${escapeHtml(a.date)}</span>
          </div>
          <h4>${escapeHtml(a.title)}</h4>
          <p class="text-xs text-muted mt-12">Issued by: ${escapeHtml(a.department)}</p>
          <p class="text-sm text-muted mt-12">${escapeHtml(a.description)}</p>
          ${
            a.attachment
              ? `<div class="mt-12"><button type="button" class="link-btn" data-open-attachment="${escapeHtml(a.attachment)}">📎 View Circular (${escapeHtml(a.attachment)})</button></div>`
              : ""
          }
        </article>
      `;
      })
      .join("");
  }

  function renderWhatsapp() {
    const cat = document.getElementById("whatsapp-category-filter").value;
    let list = state.whatsappGroups.slice();
    if (cat !== "All") list = list.filter((g) => g.category === cat);

    document.getElementById("whatsapp-groups-grid").innerHTML = list
      .map(
        (g) => `
      <article class="feature-card">
        <div class="card-header">
          <span class="badge badge-success">${escapeHtml(g.category)}</span>
          <span class="text-xs text-muted">${g.members} members</span>
        </div>
        <h3>${escapeHtml(g.name)}</h3>
        <p class="text-xs text-muted" style="margin-bottom:8px;">${escapeHtml(g.department)}</p>
        <p>${escapeHtml(g.description)}</p>
        <button type="button" class="btn btn-secondary btn-sm full-width mt-16" data-join-wa="${escapeHtml(g.name)}">Join Cohort Group (Simulated)</button>
      </article>
    `
      )
      .join("");
  }

  function renderSupport() {
    const listEl = document.getElementById("support-tickets-list");
    if (!state.supportTickets.length) {
      listEl.innerHTML = `<div class="empty-state">No support tickets submitted yet.</div>`;
      return;
    }

    listEl.innerHTML = state.supportTickets
      .map(
        (t) => `
      <div class="list-item-row">
        <div>
          <span class="badge badge-neutral">${escapeHtml(t.id)}</span>
          <span class="badge badge-info">${escapeHtml(t.category)}</span>
          <strong style="display:block;margin-top:4px;">${escapeHtml(t.subject)}</strong>
          <p class="text-xs text-muted">${escapeHtml(t.description)}</p>
          <span class="text-xs text-muted">Submitted: ${escapeHtml(t.createdAt)}</span>
        </div>
        <span class="badge ${t.status === "Resolved" ? "badge-success" : "badge-warning"}">${escapeHtml(t.status)}</span>
      </div>
    `
      )
      .join("");
  }

  function renderNotificationUI() {
    const unreadCount = state.notifications.filter((n) => !n.read).length;
    const badge = document.getElementById("topbar-notif-badge");
    badge.textContent = unreadCount;
    badge.classList.toggle("hidden", unreadCount === 0);

    const dropList = document.getElementById("notif-dropdown-list");
    dropList.innerHTML = state.notifications.slice(0, 5).length
      ? state.notifications
          .slice(0, 5)
          .map(
            (n) => `
          <div style="padding:11px 14px;border-bottom:1px solid var(--border);background:${n.read ? "var(--white)" : "var(--light-blue)"};">
            <div class="text-xs text-muted">${escapeHtml(n.type)} • ${escapeHtml(n.time)}</div>
            <strong class="text-sm" style="display:block;">${escapeHtml(n.title)}</strong>
            <div class="text-xs text-muted">${escapeHtml(n.message)}</div>
          </div>
        `
          )
          .join("")
      : `<div style="padding:18px;text-align:center;" class="text-xs text-muted">No notifications</div>`;

    if (currentSection === "notifications") {
      renderNotificationsPage();
    }
  }

  function renderNotificationsPage() {
    let list = state.notifications.slice();
    if (notifFilter === "unread") list = list.filter((n) => !n.read);

    const el = document.getElementById("notifications-page-list");
    if (!list.length) {
      el.innerHTML = `<div class="empty-state">No ${notifFilter === "unread" ? "unread " : ""}notifications to display.</div>`;
      return;
    }

    el.innerHTML = list
      .map(
        (n) => `
      <div class="list-item-row ${n.read ? "" : "unread"}">
        <div>
          <span class="badge badge-info">${escapeHtml(n.type)}</span>
          <span class="text-xs text-muted"> • ${escapeHtml(n.time)}</span>
          <strong style="display:block;margin-top:4px;">${escapeHtml(n.title)}</strong>
          <p class="text-sm text-muted">${escapeHtml(n.message)}</p>
        </div>
        <div class="btn-group">
          ${!n.read ? `<button type="button" class="btn btn-secondary btn-sm" data-read-notif="${n.id}">Mark Read</button>` : ""}
          <button type="button" class="btn btn-outline-danger btn-sm" data-del-notif="${n.id}">Delete</button>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderSettings() {
    const user = getCurrentUser();
    document.getElementById("settings-name").value = user.name;
    document.getElementById("settings-id").value = user.id;
    document.getElementById("settings-email").value = user.email;
    document.getElementById("settings-dept").value = user.department;
    document.getElementById("settings-semester").value = user.semester;
    document.getElementById("pref-clash-alerts").checked = state.preferences.clashAlerts;
    document.getElementById("pref-attendance-alerts").checked = state.preferences.attendanceAlerts;
  }

  /* ---------------------------------------------------------
     8. MODAL WORKFLOWS (ATTENDANCE, ASSIGNMENTS, FEES, LOST & FOUND)
  --------------------------------------------------------- */
  function openExemptionModal() {
    openModal(
      "Request Attendance Consideration",
      `
      <form id="exemption-request-form" novalidate>
        <div class="form-group">
          <label for="exm-category">Consideration Category</label>
          <select id="exm-category" required>
            <option value="Hackathon / Competition">Hackathon or Technical Competition</option>
            <option value="Medical / Sickness">Medical / Sickness Leave</option>
          </select>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="exm-event">Event / Medical Condition Title</label>
            <input type="text" id="exm-event" placeholder="e.g., National Hackathon / Viral Fever" required />
          </div>
          <div class="form-group">
            <label for="exm-date">Absence Date</label>
            <input type="date" id="exm-date" max="${TODAY_ISO}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="exm-explanation">Explanation</label>
          <textarea id="exm-explanation" rows="3" placeholder="Provide details of missed lectures..." required></textarea>
        </div>
        <div class="form-group">
          <label for="exm-file">Supporting Proof (Certificate / Doctor's Prescription)</label>
          <input type="file" id="exm-file" accept=".pdf,.png,.jpg,.jpeg" required />
        </div>
        <p class="text-xs text-muted mb-24">Simulated Administrative Workflow: Attendance percentages remain unchanged until reviewed and approved by an authorized administrator.</p>
        <button type="submit" class="btn btn-primary full-width">Submit Consideration Request</button>
      </form>
    `
    );

    document.getElementById("exemption-request-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("exm-category").value;
      const eventName = document.getElementById("exm-event").value.trim();
      const date = document.getElementById("exm-date").value;
      const explanation = document.getElementById("exm-explanation").value.trim();
      const fileInput = document.getElementById("exm-file");

      if (!eventName || !date || !explanation || !fileInput.files.length) {
        showToast("Please fill all fields and attach supporting proof.", "error");
        return;
      }

      const newReq = {
        id: "EXM-2026-" + Math.floor(100 + Math.random() * 900),
        category,
        eventName,
        date,
        explanation,
        fileName: fileInput.files[0].name,
        status: "Pending",
        reviewerNote: "Queued for Departmental Coordinator verification."
      };
      state.attendanceRequests.unshift(newReq);
      saveState();
      addNotification("Attendance request status", `Submitted ${newReq.id}`, `Consideration request for "${eventName}" is pending admin review.`);
      closeModal();
      renderAttendance();
      showToast(`Request ${newReq.id} submitted for administrative review.`, "success");
    });
  }

  function openAssignmentModal(editId = null) {
    const existing = editId ? state.assignments.find((a) => a.id === editId) : null;
    openModal(
      existing ? "Edit Assignment" : "Add New Assignment",
      `
      <form id="assignment-modal-form" novalidate>
        <div class="form-group">
          <label for="asg-title">Assignment Title</label>
          <input type="text" id="asg-title" value="${existing ? escapeHtml(existing.title) : ""}" required />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="asg-subject">Subject</label>
            <input type="text" id="asg-subject" value="${existing ? escapeHtml(existing.subject) : "Data Structures & Algorithms"}" required />
          </div>
          <div class="form-group">
            <label for="asg-deadline">Deadline</label>
            <input type="date" id="asg-deadline" value="${existing ? escapeHtml(existing.deadline) : addDays(TODAY_ISO, 4)}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="asg-priority">Priority</label>
          <select id="asg-priority">
            <option value="High" ${existing && existing.priority === "High" ? "selected" : ""}>High</option>
            <option value="Medium" ${!existing || existing.priority === "Medium" ? "selected" : ""}>Medium</option>
            <option value="Low" ${existing && existing.priority === "Low" ? "selected" : ""}>Low</option>
          </select>
        </div>
        <div class="form-group">
          <label for="asg-desc">Description</label>
          <textarea id="asg-desc" rows="3" required>${existing ? escapeHtml(existing.description) : ""}</textarea>
        </div>
        <button type="submit" class="btn btn-primary full-width">${existing ? "Save Changes" : "Create Assignment"}</button>
      </form>
    `
    );

    document.getElementById("assignment-modal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("asg-title").value.trim();
      const subject = document.getElementById("asg-subject").value.trim();
      const deadline = document.getElementById("asg-deadline").value;
      const priority = document.getElementById("asg-priority").value;
      const description = document.getElementById("asg-desc").value.trim();

      if (!title || !subject || !deadline || !description) {
        showToast("Please complete all assignment fields.", "error");
        return;
      }

      if (existing) {
        existing.title = title;
        existing.subject = subject;
        existing.deadline = deadline;
        existing.priority = priority;
        existing.description = description;
        showToast("Assignment updated.", "success");
      } else {
        state.assignments.unshift({
          id: "ASG-" + Date.now(),
          title,
          subject,
          deadline,
          priority,
          description,
          completed: false
        });
        addNotification("Assignment deadline", `New Assignment: ${title}`, `Due on ${deadline} for ${subject}.`);
        showToast("Assignment added to tracker.", "success");
      }
      saveState();
      closeModal();
      renderAssignments();
    });
  }

  function openFeeExtensionModal() {
    const remaining = Math.max(0, state.fees.totalSemesterFee - state.fees.paidAmount);
    if (remaining === 0) {
      showToast("Your semester fees are already paid in full.", "info");
      return;
    }

    const hasPending = state.fees.extensionRequests.some((r) => r.status === "Pending");
    if (hasPending) {
      showToast("You already have a pending fee extension request under review.", "warning");
      return;
    }

    openModal(
      "Request Fee Payment Extension",
      `
      <form id="fee-extension-form" novalidate>
        <div class="form-group">
          <label for="fex-amount">Pending Amount (₹)</label>
          <input type="number" id="fex-amount" value="${remaining}" readonly />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="fex-reason">Reason Category</label>
            <select id="fex-reason" required>
              <option value="Education Loan Disbursement">Education Loan Disbursement</option>
              <option value="Scholarship Processing">Scholarship Processing</option>
              <option value="Family Financial Emergency">Family Financial Emergency</option>
            </select>
          </div>
          <div class="form-group">
            <label for="fex-date">Requested Extension Date</label>
            <input type="date" id="fex-date" min="${addDays(TODAY_ISO, 1)}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="fex-explanation">Detailed Explanation</label>
          <textarea id="fex-explanation" rows="3" placeholder="Explain why you need additional time..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary full-width">Submit Extension Request</button>
      </form>
    `
    );

    document.getElementById("fee-extension-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const reason = document.getElementById("fex-reason").value;
      const requestedDate = document.getElementById("fex-date").value;
      const explanation = document.getElementById("fex-explanation").value.trim();

      if (!requestedDate || requestedDate <= TODAY_ISO) {
        showToast("Requested extension date must be in the future.", "error");
        return;
      }
      if (!explanation) {
        showToast("Please provide an explanation for the Accounts Office.", "error");
        return;
      }

      const newExt = {
        id: "FEX-2026-" + Math.floor(100 + Math.random() * 900),
        amountPending: remaining,
        reason,
        requestedDate,
        explanation,
        submittedDate: TODAY_ISO,
        status: "Pending",
        adminResponse: "Submitted — awaiting Accounts Officer review."
      };
      state.fees.extensionRequests.unshift(newExt);
      saveState();
      addNotification("Fee extension response", `Extension Request ${newExt.id}`, `Requested extension until ${requestedDate} is under review.`);
      closeModal();
      renderFees();
      showToast(`Fee extension ${newExt.id} submitted.`, "success");
    });
  }

  function openReportLostModal() {
    openModal(
      "Report a Lost Item",
      `
      <form id="report-lost-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="rl-name">Item Name</label>
            <input type="text" id="rl-name" placeholder="e.g., Casio Scientific Calculator" required />
          </div>
          <div class="form-group">
            <label for="rl-cat">Category</label>
            <select id="rl-cat">
              <option value="Electronics">Electronics</option>
              <option value="Jewellery">Jewellery</option>
              <option value="Books">Books</option>
              <option value="Bags">Bags</option>
              <option value="Accessories">Accessories</option>
              <option value="Documents">Documents</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        <div class="form-grid-3">
          <div class="form-group">
            <label for="rl-loc">Last Seen Location</label>
            <input type="text" id="rl-loc" placeholder="Block B Lab 1" required />
          </div>
          <div class="form-group">
            <label for="rl-date">Lost Date</label>
            <input type="date" id="rl-date" max="${TODAY_ISO}" value="${TODAY_ISO}" required />
          </div>
          <div class="form-group">
            <label for="rl-time">Approx. Time</label>
            <input type="time" id="rl-time" value="11:00" required />
          </div>
        </div>
        <div class="form-group">
          <label for="rl-desc">Identifying Description</label>
          <textarea id="rl-desc" rows="3" placeholder="Color, scratches, stickers, serial marks..." required></textarea>
        </div>
        <div class="form-group">
          <label for="rl-contact">Contact Email / Phone</label>
          <input type="text" id="rl-contact" value="${escapeHtml(getCurrentUser().email)}" required />
        </div>
        <button type="submit" class="btn btn-primary full-width">Publish Lost Report</button>
      </form>
    `
    );

    document.getElementById("report-lost-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rl-name").value.trim();
      const category = document.getElementById("rl-cat").value;
      const location = document.getElementById("rl-loc").value.trim();
      const lostDate = document.getElementById("rl-date").value;
      const lostTime = document.getElementById("rl-time").value;
      const description = document.getElementById("rl-desc").value.trim();
      const contact = document.getElementById("rl-contact").value.trim();

      if (!name || !location || !lostDate || !description || !contact) {
        showToast("Please complete all required fields.", "error");
        return;
      }

      state.lostItems.unshift({
        id: "LST-" + Math.floor(100 + Math.random() * 900),
        name,
        category,
        description,
        location,
        lostDate,
        lostTime,
        contact,
        status: "Searching"
      });
      saveState();
      closeModal();
      lfTab = "lost";
      renderLostAndFound();
      showToast("Lost item report logged on campus board.", "success");
    });
  }

  function openReportFoundModal() {
    openModal(
      "Log a Found Item",
      `
      <form id="report-found-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="rf-name">Item Name</label>
            <input type="text" id="rf-name" placeholder="e.g., Sony WH-1000XM4 Headphones" required />
          </div>
          <div class="form-group">
            <label for="rf-cat">Category</label>
            <select id="rf-cat">
              <option value="Electronics">Electronics</option>
              <option value="Jewellery">Jewellery</option>
              <option value="Books">Books</option>
              <option value="Bags">Bags</option>
              <option value="Accessories">Accessories</option>
              <option value="Documents">Documents</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        <div class="form-grid-3">
          <div class="form-group">
            <label for="rf-loc">Found Location</label>
            <input type="text" id="rf-loc" placeholder="Library Desk 4" required />
          </div>
          <div class="form-group">
            <label for="rf-date">Found Date</label>
            <input type="date" id="rf-date" max="${TODAY_ISO}" value="${TODAY_ISO}" required />
          </div>
          <div class="form-group">
            <label for="rf-time">Found Time</label>
            <input type="time" id="rf-time" value="13:30" required />
          </div>
        </div>
        <div class="form-group">
          <label for="rf-desc">Public Description (omit secret serial numbers)</label>
          <textarea id="rf-desc" rows="2" required></textarea>
        </div>
        <div class="form-group">
          <label for="rf-details">Custody / Security Desk Notes</label>
          <input type="text" id="rf-details" value="Deposited at Main Security Desk" required />
        </div>
        <button type="submit" class="btn btn-primary full-width">Add to Found Items Board</button>
      </form>
    `
    );

    document.getElementById("report-found-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rf-name").value.trim();
      const category = document.getElementById("rf-cat").value;
      const foundLocation = document.getElementById("rf-loc").value.trim();
      const foundDate = document.getElementById("rf-date").value;
      const foundTime = document.getElementById("rf-time").value;
      const description = document.getElementById("rf-desc").value.trim();
      const details = document.getElementById("rf-details").value.trim();

      if (!name || !foundLocation || !foundDate || !description) {
        showToast("Please complete all found item fields.", "error");
        return;
      }

      const holdDays = getPolicyHoldDays(category);
      state.foundItems.unshift({
        id: "FND-" + Math.floor(100 + Math.random() * 900),
        name,
        category,
        description,
        foundLocation,
        foundDate,
        foundTime,
        details,
        holdDays,
        status: "Open for Claims",
        image: FALLBACK_IMG
      });
      saveState();
      closeModal();
      lfTab = "found";
      renderLostAndFound();
      showToast(`Found item logged with ${holdDays}-day anti-fraud hold policy.`, "success");
    });
  }

  function openClaimItemModal(foundItemId) {
    const item = state.foundItems.find((f) => f.id === foundItemId);
    if (!item) return;

    const user = getCurrentUser();
    const existingClaims = state.claims.filter((c) => c.foundItemId === item.id && c.status !== "Rejected");
    const alreadyClaimedByUser = existingClaims.some(
      (c) => c.claimantEmail.toLowerCase() === user.email.toLowerCase()
    );

    if (alreadyClaimedByUser) {
      showToast("You have already submitted an active claim for this item.", "warning");
      return;
    }

    const isElectronics = item.category === "Electronics";
    const isPrecious = item.category === "Jewellery";
    const proofHint = isElectronics
      ? "Required for Electronics (especially if competing claims exist): Purchase invoice/receipt or serial screenshot."
      : isPrecious
      ? "Recommended for Precious Items: Previous photograph wearing/holding the item."
      : "Optional receipt or photo proof (if unavailable, lost date before found date will be verified).";

    openModal(
      `Claim Item: ${item.name}`,
      `
      <div class="form-alert ${existingClaims.length ? "error" : "success"}">
        ${
          existingClaims.length
            ? `⚠️ Competing Claim Alert: ${existingClaims.length} other student(s) have already claimed this item. Strict ownership proof is mandatory.`
            : `Anti-Fraud Holding Policy: Single claims undergo a ${item.holdDays}-day verification window (Found on ${item.foundDate}).`
        }
      </div>
      <form id="submit-claim-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="clm-lost-date">When did you lose it? (Must be on or before ${item.foundDate})</label>
            <input type="date" id="clm-lost-date" max="${TODAY_ISO}" required />
          </div>
          <div class="form-group">
            <label for="clm-lost-loc">Where did you lose it?</label>
            <input type="text" id="clm-lost-loc" placeholder="e.g., Library 2nd Floor" required />
          </div>
        </div>
        <div class="form-group">
          <label for="clm-reason">Why do you believe this item belongs to you?</label>
          <textarea id="clm-reason" rows="2" required></textarea>
        </div>
        <div class="form-group">
          <label for="clm-features">Unique Identifying Features (not visible in public photo)</label>
          <input type="text" id="clm-features" placeholder="e.g., Serial ending 94K, lockscreen wallpaper, scratches..." required />
        </div>
        <div class="form-group">
          <label for="clm-proof">Ownership Proof Upload (${escapeHtml(proofHint)})</label>
          <input type="file" id="clm-proof" accept=".pdf,.png,.jpg,.jpeg" />
        </div>
        <button type="submit" class="btn btn-primary full-width">Submit Claim for Verification</button>
      </form>
    `
    );

    document.getElementById("submit-claim-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const lostDate = document.getElementById("clm-lost-date").value;
      const lostLocation = document.getElementById("clm-lost-loc").value.trim();
      const reason = document.getElementById("clm-reason").value.trim();
      const features = document.getElementById("clm-features").value.trim();
      const fileInput = document.getElementById("clm-proof");
      const hasFile = fileInput.files && fileInput.files.length > 0;
      const fileName = hasFile ? fileInput.files[0].name : "";

      if (!lostDate || !lostLocation || !reason || !features) {
        showToast("Please fill in all claim verification fields.", "error");
        return;
      }

      // SCENARIO 3 RULE: Lost date MUST be on or before found date
      if (lostDate > item.foundDate) {
        const rejectedClaim = {
          id: "CLM-" + Math.floor(100 + Math.random() * 900),
          foundItemId: item.id,
          foundItemName: item.name,
          claimantName: user.name,
          claimantEmail: user.email,
          lostDate,
          lostLocation,
          reason,
          features,
          proofProvided: fileName,
          submittedDate: TODAY_ISO,
          expectedVerificationDate: TODAY_ISO,
          status: "Rejected",
          adminNote: `Auto-Rejected: Claimed lost date (${lostDate}) is AFTER the item was already found (${item.foundDate}).`
        };
        state.claims.unshift(rejectedClaim);
        saveState();
        addNotification(
          "Lost item claim",
          `Claim ${rejectedClaim.id} Auto-Rejected`,
          `Claimed lost date (${lostDate}) cannot be after the found date (${item.foundDate}).`
        );
        closeModal();
        lfTab = "claims";
        renderLostAndFound();
        showToast("Claim automatically rejected: Lost date is after found date.", "error");
        return;
      }

      // SCENARIO 2 RULE: Competing claims require verifiable proof
      const competing = existingClaims.length > 0;
      if (competing && (isElectronics || isPrecious) && !hasFile) {
        showToast(
          isElectronics
            ? "Multiple claims exist on this electronic item — purchase receipt or ownership document is required."
            : "Multiple claims exist on this precious item — previous photograph proof is required.",
          "error"
        );
        return;
      }

      const expectedVerificationDate = addDays(TODAY_ISO, item.holdDays);
      let status = "Under Verification";
      let adminNote = `Holding for ${item.holdDays}-day verification period (until ${expectedVerificationDate}) to allow competing claims.`;

      if (competing) {
        status = "Additional Proof Required";
        adminNote = `Competing claims detected (${existingClaims.length + 1} claimants). Queued for strict administrative ownership comparison.`;
        // Also flag earlier claims on the same item
        existingClaims.forEach((ec) => {
          ec.status = "Additional Proof Required";
          ec.adminNote = "Competing claim received — administrative proof comparison required before handover.";
        });
      } else if (!hasFile) {
        adminNote = `No photo/receipt uploaded; valid lost date (${lostDate} ≤ ${item.foundDate}) confirmed. Sent for admin & simulated CCTV check.`;
      }

      const newClaim = {
        id: "CLM-" + Math.floor(100 + Math.random() * 900),
        foundItemId: item.id,
        foundItemName: item.name,
        claimantName: user.name,
        claimantEmail: user.email,
        lostDate,
        lostLocation,
        reason,
        features,
        proofProvided: fileName,
        submittedDate: TODAY_ISO,
        expectedVerificationDate,
        status,
        adminNote
      };

      state.claims.unshift(newClaim);
      item.status = "Under Verification";
      saveState();
      addNotification(
        "Lost item claim",
        `Claim ${newClaim.id} Logged`,
        `${item.name} is under ${item.holdDays}-day verification until ${expectedVerificationDate}.`
      );
      closeModal();
      lfTab = "claims";
      renderLostAndFound();
      showToast(`Claim ${newClaim.id} submitted under verification hold.`, "success");
    });
  }

  function openCctvModal() {
    openModal(
      "Request Permission-Based CCTV Review",
      `
      <p class="text-xs text-muted mb-24">For high-value or precious items whose ownership cannot be resolved otherwise. This demonstrates a permission-based campus security review request (no live camera feeds are accessed).</p>
      <form id="cctv-request-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="cctv-item">Item Name</label>
            <input type="text" id="cctv-item" placeholder="e.g., Gold Bracelet / Laptop" required />
          </div>
          <div class="form-group">
            <label for="cctv-cat">Item Category</label>
            <select id="cctv-cat">
              <option value="Jewellery">Jewellery</option>
              <option value="Electronics">Electronics</option>
              <option value="Documents">Documents</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        <div class="form-grid-3">
          <div class="form-group">
            <label for="cctv-loc">Lost Location</label>
            <input type="text" id="cctv-loc" placeholder="Block A Corridor" required />
          </div>
          <div class="form-group">
            <label for="cctv-date">Approx. Date</label>
            <input type="date" id="cctv-date" max="${TODAY_ISO}" value="${TODAY_ISO}" required />
          </div>
          <div class="form-group">
            <label for="cctv-time">Approx. Time</label>
            <input type="time" id="cctv-time" value="14:00" required />
          </div>
        </div>
        <div class="form-group">
          <label for="cctv-reason">Justification for CCTV Investigation</label>
          <textarea id="cctv-reason" rows="3" placeholder="Explain item value and why standard Lost & Found search was insufficient..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary full-width">Submit CCTV Review Request</button>
      </form>
    `
    );

    document.getElementById("cctv-request-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const itemName = document.getElementById("cctv-item").value.trim();
      const category = document.getElementById("cctv-cat").value;
      const location = document.getElementById("cctv-loc").value.trim();
      const lostDate = document.getElementById("cctv-date").value;
      const lostTime = document.getElementById("cctv-time").value;
      const explanation = document.getElementById("cctv-reason").value.trim();

      if (!itemName || !location || !lostDate || !explanation) {
        showToast("Please fill in all fields for CCTV review.", "error");
        return;
      }

      const req = {
        id: "CCTV-" + Math.floor(100 + Math.random() * 900),
        itemName,
        category,
        location,
        lostDate,
        lostTime,
        explanation,
        status: "Submitted",
        investigationStage: "Awaiting Chief Security Officer Authorization",
        adminRemark: "Submitted to Campus Security Administration."
      };
      state.cctvRequests.unshift(req);
      saveState();
      addNotification("CCTV review update", `CCTV Request ${req.id} Submitted`, `Review requested for ${itemName} at ${location}.`);
      closeModal();
      lfTab = "cctv";
      renderLostAndFound();
      showToast(`CCTV Review Request ${req.id} submitted.`, "success");
    });
  }

  /* ---------------------------------------------------------
     9. EVENT LISTENERS & DELEGATION
  --------------------------------------------------------- */
  function bindEvents() {
    // Landing Navigation & CTAs
    document.getElementById("landing-mobile-toggle").addEventListener("click", () => {
      document.getElementById("landing-nav-links").classList.toggle("open");
    });

    ["nav-login-btn", "hero-get-started-btn", "nav-get-started-btn", "banner-signup-btn"].forEach((id) => {
      document.getElementById(id).addEventListener("click", () => {
        if (getCurrentUser()) {
          switchAppView("dashboard");
          return;
        }
        switchAppView("auth");
        showAuthCard(id === "nav-login-btn" ? "login" : "signup");
      });
    });

    document.getElementById("banner-demo-btn").addEventListener("click", () => {
      loginWithDemoAccount();
    });

    document.getElementById("auth-back-home").addEventListener("click", () => {
      switchAppView("landing");
    });

    // Auth Card Switchers
    document.getElementById("goto-signup-btn").addEventListener("click", () => showAuthCard("signup"));
    document.getElementById("goto-forgot-btn").addEventListener("click", () => showAuthCard("forgot"));
    document.getElementById("goto-login-from-signup").addEventListener("click", () => showAuthCard("login"));
    document.getElementById("goto-login-from-forgot").addEventListener("click", () => showAuthCard("login"));

    // Show/Hide Password Buttons
    document.querySelectorAll(".toggle-pass-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.target);
        const isPass = input.type === "password";
        input.type = isPass ? "text" : "password";
        btn.textContent = isPass ? "Hide" : "Show";
      });
    });

    // Demo Quick Login
    document.getElementById("quick-demo-login-btn").addEventListener("click", () => {
      loginWithDemoAccount();
    });

    // Login Form Submit
    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      const alertBox = document.getElementById("login-alert");

      if (!email || !password) {
        setAlert(alertBox, "Please enter both your university email and password.", "error");
        return;
      }

      const found = state.users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!found) {
        setAlert(alertBox, "Invalid email or password. Try the Demo Account button on the left.", "error");
        return;
      }

      alertBox.classList.add("hidden");
      state.sessionUserEmail = found.email;
      saveState();
      showToast(`Welcome back, ${found.name}!`, "success");
      switchAppView("dashboard");
    });

    // Signup Form Submit
    document.getElementById("signup-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const id = document.getElementById("signup-id").value.trim().toUpperCase();
      const email = document.getElementById("signup-email").value.trim();
      const department = document.getElementById("signup-dept").value;
      const semester = document.getElementById("signup-semester").value;
      const password = document.getElementById("signup-password").value;
      const confirm = document.getElementById("signup-confirm").value;
      const alertBox = document.getElementById("signup-alert");

      if (!name || !id || !email || !department || !semester || !password || !confirm) {
        setAlert(alertBox, "All fields are required to create a student account.", "error");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setAlert(alertBox, "Please enter a valid university email address.", "error");
        return;
      }

      if (password.length < 6) {
        setAlert(alertBox, "Password must be at least 6 characters long.", "error");
        return;
      }

      if (password !== confirm) {
        setAlert(alertBox, "Passwords do not match.", "error");
        return;
      }

      const duplicate = state.users.some(
        (u) => u.email.toLowerCase() === email.toLowerCase() || u.id.toLowerCase() === id.toLowerCase()
      );
      if (duplicate) {
        setAlert(alertBox, "An account with this email or Student ID already exists.", "error");
        return;
      }

      const newUser = { id, name, email, password, department, semester };
      state.users.push(newUser);
      state.sessionUserEmail = newUser.email;
      saveState();

      alertBox.classList.add("hidden");
      showToast("Student account created! Welcome to One Campus.", "success");
      switchAppView("dashboard");
    });

    // Forgot Password Form Submit
    document.getElementById("forgot-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("forgot-email").value.trim();
      const alertBox = document.getElementById("forgot-alert");

      if (!email) {
        setAlert(alertBox, "Please enter your registered email address.", "error");
        return;
      }

      const exists = state.users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!exists) {
        setAlert(alertBox, "No student account found with that email address.", "error");
        return;
      }

      setAlert(
        alertBox,
        `Simulated password reset link sent to ${email}. (Frontend prototype: use your saved password or Demo Login.)`,
        "success"
      );
    });

    // Sidebar Navigation & Collapse
    document.getElementById("sidebar-nav").addEventListener("click", (e) => {
      const btn = e.target.closest(".sidebar-item[data-section]");
      if (btn) navigateSection(btn.dataset.section);
    });

    document.getElementById("sidebar-collapse-btn").addEventListener("click", () => {
      document.getElementById("dashboard-sidebar").classList.toggle("collapsed");
    });

    document.getElementById("mobile-drawer-btn").addEventListener("click", () => {
      document.getElementById("dashboard-sidebar").classList.add("mobile-open");
      document.getElementById("sidebar-backdrop").classList.add("active");
    });

    document.getElementById("sidebar-backdrop").addEventListener("click", () => {
      document.getElementById("dashboard-sidebar").classList.remove("mobile-open");
      document.getElementById("sidebar-backdrop").classList.remove("active");
    });

    // Logout Handlers
    ["sidebar-logout-btn", "settings-logout-btn"].forEach((id) => {
      document.getElementById(id).addEventListener("click", () => {
        state.sessionUserEmail = null;
        saveState();
        showToast("Logged out safely.", "info");
        switchAppView("landing");
      });
    });

    // Topbar Controls
    document.getElementById("admin-sim-checkbox").addEventListener("change", (e) => {
      state.adminSimMode = e.target.checked;
      saveState();
      showToast(
        state.adminSimMode
          ? "Simulated Admin Review Mode enabled across requests."
          : "Switched back to Student-only view.",
        "info"
      );
      navigateSection(currentSection);
    });

    document.getElementById("notif-bell-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      document.getElementById("notif-dropdown").classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      const dd = document.getElementById("notif-dropdown");
      if (!dd.classList.contains("hidden") && !e.target.closest(".notif-wrapper")) {
        dd.classList.add("hidden");
      }
    });

    document.getElementById("dropdown-mark-all-read").addEventListener("click", () => {
      state.notifications.forEach((n) => (n.read = true));
      saveState();
      renderNotificationUI();
    });

    document.getElementById("view-all-notifs-btn").addEventListener("click", () => {
      document.getElementById("notif-dropdown").classList.add("hidden");
      navigateSection("notifications");
    });

    document.getElementById("topbar-profile-chip").addEventListener("click", () => {
      navigateSection("settings");
    });

    // Modal Close
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });

    // Timetable View Switch
    document.querySelectorAll("[data-tt-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ttViewMode = btn.dataset.ttView;
        document.querySelectorAll("[data-tt-view]").forEach((b) => b.classList.toggle("active", b === btn));
        renderTimetable();
      });
    });

    // Attendance Calculator Inputs
    ["calc-total", "calc-attended", "calc-target"].forEach((id) => {
      document.getElementById(id).addEventListener("input", () => {
        document.getElementById("calc-subject-select").value = "custom";
        updateCalculatorOutput();
      });
    });

    document.getElementById("calc-subject-select").addEventListener("change", (e) => {
      const sub = state.attendance.find((s) => s.id === e.target.value);
      if (sub) {
        document.getElementById("calc-total").value = sub.conducted;
        document.getElementById("calc-attended").value = sub.attended;
        document.getElementById("calc-target").value = sub.requiredPercent;
        updateCalculatorOutput();
      }
    });

    document.getElementById("load-sample-recovery-btn").addEventListener("click", () => {
      document.getElementById("calc-subject-select").value = "custom";
      document.getElementById("calc-total").value = 40;
      document.getElementById("calc-attended").value = 28;
      document.getElementById("calc-target").value = 75;
      updateCalculatorOutput();
    });

    document.getElementById("open-exemption-modal-btn").addEventListener("click", openExemptionModal);

    // Assignments Filters & Modal
    document.querySelectorAll("[data-assign-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        assignFilter = btn.dataset.assignFilter;
        document.querySelectorAll("[data-assign-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAssignments();
      });
    });
    document.getElementById("assignment-search-input").addEventListener("input", renderAssignments);
    document.getElementById("open-assignment-modal-btn").addEventListener("click", () => openAssignmentModal());

    // Events Filters
    document.querySelectorAll("[data-event-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        eventTab = btn.dataset.eventTab;
        document.querySelectorAll("[data-event-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        renderEvents();
      });
    });
    document.getElementById("event-search-input").addEventListener("input", renderEvents);
    document.getElementById("event-category-filter").addEventListener("change", renderEvents);

    // Lost & Found Tabs & Modals
    document.querySelectorAll("[data-lf-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lfTab = btn.dataset.lfTab;
        document.querySelectorAll("[data-lf-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        renderLostAndFound();
      });
    });
    document.getElementById("lf-search-input").addEventListener("input", renderLostAndFound);
    document.getElementById("lf-category-filter").addEventListener("change", renderLostAndFound);
    document.getElementById("open-report-lost-btn").addEventListener("click", openReportLostModal);
    document.getElementById("open-report-found-btn").addEventListener("click", openReportFoundModal);
    document.getElementById("open-cctv-modal-btn").addEventListener("click", openCctvModal);

    // Facilities Controls
    document.getElementById("simulate-crowd-btn").addEventListener("click", () => {
      const levels = [
        { level: "GREEN", occupancyPercent: 32, waitMinutes: 3 },
        { level: "YELLOW", occupancyPercent: 64, waitMinutes: 9 },
        { level: "RED", occupancyPercent: 91, waitMinutes: 22 }
      ];
      const nextIdx = (levels.findIndex((l) => l.level === state.canteen.level) + 1) % levels.length;
      state.canteen = {
        ...levels[nextIdx],
        lastUpdated: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " (Simulated)"
      };
      saveState();
      renderFacilities();
      showToast(`Canteen status updated to ${state.canteen.level}.`, "info");
    });

    document.getElementById("facility-lab-select").addEventListener("change", renderFacilities);
    document.getElementById("facility-only-available").addEventListener("change", renderFacilities);

    // Reservations Forms
    document.getElementById("res-lab-select").addEventListener("change", populateAvailablePcsForReservation);
    document.getElementById("res-faculty-select").addEventListener("change", populateFacultySlots);

    document.getElementById("lab-reservation-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const labId = document.getElementById("res-lab-select").value;
      const date = document.getElementById("res-lab-date").value;
      const slot = document.getElementById("res-lab-slot").value;
      const pcId = document.getElementById("res-pc-select").value;

      if (!date || date < TODAY_ISO) {
        showToast("Please select today or a future date.", "error");
        return;
      }
      if (!pcId) {
        showToast("No available workstation selected.", "error");
        return;
      }

      const duplicate = state.labReservations.some(
        (r) => r.status === "Confirmed" && r.labId === labId && r.pcId === pcId && r.date === date && r.slot === slot
      );
      if (duplicate) {
        showToast("This computer is already reserved for that date and time slot.", "error");
        return;
      }

      const lab = state.labs.find((l) => l.id === labId);
      const newRes = {
        id: "LRES-" + Math.floor(100 + Math.random() * 900),
        labId,
        labName: lab.name,
        pcId,
        date,
        slot,
        status: "Confirmed"
      };
      state.labReservations.unshift(newRes);
      saveState();
      addNotification("Reservation confirmation", `Lab Reservation ${newRes.id}`, `${pcId} in ${lab.name} booked for ${date} (${slot}).`);
      renderReservations();
      showToast(`Reserved ${pcId} (${newRes.id}).`, "success");
    });

    document.getElementById("faculty-appointment-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const facId = document.getElementById("res-faculty-select").value;
      const date = document.getElementById("res-fac-date").value;
      const slot = document.getElementById("res-fac-slot").value;
      const reason = document.getElementById("res-fac-reason").value.trim();

      if (!date || date < TODAY_ISO) {
        showToast("Appointment date cannot be in the past.", "error");
        return;
      }
      if (!reason) {
        showToast("Please enter a brief reason for the appointment.", "error");
        return;
      }

      const conflict = state.facultyAppointments.some(
        (a) => a.status !== "Cancelled" && a.facultyId === facId && a.date === date && a.slot === slot
      );
      if (conflict) {
        showToast("This faculty slot is already booked on the selected date.", "error");
        return;
      }

      const fac = state.faculty.find((f) => f.id === facId);
      const app = {
        id: "FAPP-" + Math.floor(100 + Math.random() * 900),
        facultyId: facId,
        facultyName: fac.name,
        date,
        slot,
        reason,
        status: "Pending"
      };
      state.facultyAppointments.unshift(app);
      document.getElementById("res-fac-reason").value = "";
      saveState();
      addNotification("Faculty appointment update", `Appointment ${app.id} Requested`, `Meeting with ${fac.name} on ${date} (${slot}).`);
      renderReservations();
      showToast(`Appointment requested with ${fac.name}.`, "success");
    });

    // Faculty Search & Filter
    document.getElementById("faculty-search-input").addEventListener("input", renderFaculty);
    document.getElementById("faculty-status-filter").addEventListener("change", renderFaculty);

    // Fee Extension Button
    document.getElementById("open-fee-extension-btn").addEventListener("click", openFeeExtensionModal);

    // Announcements & WhatsApp Filters
    document.getElementById("announcement-search-input").addEventListener("input", renderAnnouncements);
    document.getElementById("announcement-category-filter").addEventListener("change", renderAnnouncements);
    document.getElementById("whatsapp-category-filter").addEventListener("change", renderWhatsapp);

    // Support Ticket Form
    document.getElementById("support-ticket-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("support-category").value;
      const subject = document.getElementById("support-subject").value.trim();
      const description = document.getElementById("support-description").value.trim();

      if (!subject || !description) {
        showToast("Please enter both a subject and description.", "error");
        return;
      }

      const tck = {
        id: "TCK-" + Math.floor(100 + Math.random() * 900),
        category,
        subject,
        description,
        createdAt: TODAY_ISO,
        status: "Open"
      };
      state.supportTickets.unshift(tck);
      document.getElementById("support-subject").value = "";
      document.getElementById("support-description").value = "";
      saveState();
      renderSupport();
      showToast(`Support ticket ${tck.id} created.`, "success");
    });

    // Notification Center Page Controls
    document.querySelectorAll("[data-notif-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        notifFilter = btn.dataset.notifFilter;
        document.querySelectorAll("[data-notif-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderNotificationsPage();
      });
    });

    document.getElementById("page-mark-all-read").addEventListener("click", () => {
      state.notifications.forEach((n) => (n.read = true));
      saveState();
      renderNotificationUI();
    });

    // Settings Form & Reset
    document.getElementById("profile-settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const user = getCurrentUser();
      const name = document.getElementById("settings-name").value.trim();
      const id = document.getElementById("settings-id").value.trim();
      if (!name || !id) {
        showToast("Name and Student ID cannot be empty.", "error");
        return;
      }
      user.name = name;
      user.id = id;
      user.department = document.getElementById("settings-dept").value;
      user.semester = document.getElementById("settings-semester").value;
      saveState();
      syncUserChrome();
      showToast("Student profile updated.", "success");
    });

    ["pref-clash-alerts", "pref-attendance-alerts"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        state.preferences.clashAlerts = document.getElementById("pref-clash-alerts").checked;
        state.preferences.attendanceAlerts = document.getElementById("pref-attendance-alerts").checked;
        saveState();
        showToast("Notification preferences saved.", "info");
      });
    });

    document.getElementById("reset-demo-data-btn").addEventListener("click", () => {
      const currentEmail = state.sessionUserEmail;
      state = createSeedState();
      state.sessionUserEmail = currentEmail || state.users[0].email;
      saveState();
      syncUserChrome();
      navigateSection("overview");
      showToast("All demo data reset to initial state.", "success");
    });

    // Global Dashboard Click Delegation
    document.getElementById("dashboard-view").addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-jump]");
      if (jumpBtn) {
        navigateSection(jumpBtn.dataset.jump);
        return;
      }

      const cycleTt = e.target.closest("[data-cycle-tt]");
      if (cycleTt) {
        const cls = state.timetable.find((c) => c.id === cycleTt.dataset.cycleTt);
        if (cls) {
          const order = ["Upcoming", "Completed", "Missed"];
          cls.status = order[(order.indexOf(cls.status) + 1) % order.length];
          saveState();
          renderTimetable();
        }
        return;
      }

      const markAtt = e.target.closest("[data-mark-att]");
      if (markAtt) {
        const sub = state.attendance.find((s) => s.id === markAtt.dataset.markAtt);
        if (sub) {
          sub.conducted += 1;
          if (markAtt.dataset.attType === "present") sub.attended += 1;
          saveState();
          renderAttendance();
          showToast(`Updated ${sub.code} attendance.`, "info");
        }
        return;
      }

      const adminExm = e.target.closest("[data-admin-exm]");
      if (adminExm) {
        const req = state.attendanceRequests.find((r) => r.id === adminExm.dataset.adminExm);
        if (req) {
          req.status = adminExm.dataset.decision;
          req.reviewerNote =
            req.status === "Approved"
              ? "Approved by Departmental Admin (Simulated). Duty leave recorded."
              : "Rejected by Departmental Admin (Simulated): Insufficient documentation.";
          saveState();
          addNotification("Attendance request status", `Request ${req.id} ${req.status}`, req.reviewerNote);
          renderAttendance();
          showToast(`Attendance request ${req.status}.`, "success");
        }
        return;
      }

      const toggleAssign = e.target.closest("[data-toggle-assign]");
      if (toggleAssign) {
        const a = state.assignments.find((item) => item.id === toggleAssign.dataset.toggleAssign);
        if (a) {
          a.completed = !a.completed;
          saveState();
          renderAssignments();
        }
        return;
      }

      const editAssign = e.target.closest("[data-edit-assign]");
      if (editAssign) {
        openAssignmentModal(editAssign.dataset.editAssign);
        return;
      }

      const delAssign = e.target.closest("[data-delete-assign]");
      if (delAssign) {
        state.assignments = state.assignments.filter((a) => a.id !== delAssign.dataset.deleteAssign);
        saveState();
        renderAssignments();
        showToast("Assignment deleted.", "info");
        return;
      }

      const evDetails = e.target.closest("[data-event-details]");
      if (evDetails) {
        const ev = state.events.find((x) => x.id === evDetails.dataset.eventDetails);
        if (ev) {
          openModal(
            ev.name,
            `
            <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.name)}" class="media-card-img mb-24" style="border-radius:12px;" onerror="this.src='${FALLBACK_IMG}'" />
            <p class="text-sm mb-24">${escapeHtml(ev.description)}</p>
            <div class="stack-list text-sm">
              <div><strong>Date & Time:</strong> ${escapeHtml(ev.date)} • ${formatTimeRange(ev.start, ev.end)}</div>
              <div><strong>Location:</strong> ${escapeHtml(ev.location)}</div>
              <div><strong>Organizer:</strong> ${escapeHtml(ev.organizer)}</div>
              <div><strong>Eligibility:</strong> ${escapeHtml(ev.eligibility)}</div>
              <div><strong>How to Apply:</strong> ${escapeHtml(ev.howToApply)}</div>
              <div><strong>Registration Deadline:</strong> ${escapeHtml(ev.deadline)}</div>
            </div>
          `
          );
        }
        return;
      }

      const toggleEv = e.target.closest("[data-toggle-event-reg]");
      if (toggleEv) {
        const ev = state.events.find((x) => x.id === toggleEv.dataset.toggleEventReg);
        if (ev) {
          if (!ev.registered && ev.deadline < TODAY_ISO) {
            showToast("Registration deadline has expired.", "error");
            return;
          }
          ev.registered = !ev.registered;
          saveState();
          addNotification(
            "Event registration",
            ev.registered ? `Registered: ${ev.name}` : `Cancelled: ${ev.name}`,
            ev.registered
              ? `You are registered for ${ev.name} on ${ev.date}.`
              : `Your seat for ${ev.name} has been released.`
          );
          if (currentSection === "overview") renderOverview();
          if (currentSection === "timetable") renderTimetable();
          if (currentSection === "events") renderEvents();
          showToast(ev.registered ? "Registered for event!" : "Event registration cancelled.", "success");
        }
        return;
      }

      const cancelEvDirect = e.target.closest("[data-cancel-event]");
      if (cancelEvDirect) {
        const ev = state.events.find((x) => x.id === cancelEvDirect.dataset.cancelEvent);
        if (ev) {
          ev.registered = false;
          saveState();
          navigateSection(currentSection);
          showToast(`Cancelled conflicting event: ${ev.name}`, "info");
        }
        return;
      }

      const openClaim = e.target.closest("[data-open-claim]");
      if (openClaim) {
        openClaimItemModal(openClaim.dataset.openClaim);
        return;
      }

      const adminClaim = e.target.closest("[data-admin-claim]");
      if (adminClaim) {
        const claim = state.claims.find((c) => c.id === adminClaim.dataset.adminClaim);
        const item = claim ? state.foundItems.find((f) => f.id === claim.foundItemId) : null;
        const action = adminClaim.dataset.claimAction;
        if (claim && item) {
          if (action === "handover") {
            claim.status = "Ready for Handover";
            claim.adminNote = "Ownership verified by Campus Security Admin. Ready for physical ID handover.";
            item.status = "Ready for Handover";
          } else if (action === "returned") {
            claim.status = "Returned";
            claim.adminNote = "Item handed over to verified owner against Student ID signature.";
            item.status = "Returned";
          } else if (action === "reject") {
            claim.status = "Rejected";
            claim.adminNote = "Rejected by Security Admin: Insufficient ownership match.";
          }
          saveState();
          addNotification("Lost item claim", `Claim ${claim.id}: ${claim.status}`, claim.adminNote);
          renderLostAndFound();
          showToast(`Claim updated to ${claim.status}.`, "success");
        }
        return;
      }

      const adminCctv = e.target.closest("[data-admin-cctv]");
      if (adminCctv) {
        const req = state.cctvRequests.find((r) => r.id === adminCctv.dataset.adminCctv);
        const act = adminCctv.dataset.cctvAction;
        if (req) {
          if (act === "Approved") {
            req.status = "Approved";
            req.investigationStage = "In Progress — Reviewing Footage";
            req.adminRemark = "Authorized by Security Chief. Reviewing camera logs for specified window.";
          } else if (act === "Completed") {
            req.status = "Approved";
            req.investigationStage = "Completed";
            req.adminRemark = "Investigation completed. Item trace logged with Security Desk B.";
          } else {
            req.status = "Rejected";
            req.investigationStage = "Closed";
            req.adminRemark = "Rejected: Insufficient justification or outside camera coverage zone.";
          }
          saveState();
          addNotification("CCTV review update", `CCTV ${req.id}: ${req.investigationStage}`, req.adminRemark);
          renderLostAndFound();
          showToast(`CCTV request updated.`, "success");
        }
        return;
      }

      const cancelLabRes = e.target.closest("[data-cancel-lab-res]");
      if (cancelLabRes) {
        const res = state.labReservations.find((r) => r.id === cancelLabRes.dataset.cancelLabRes);
        if (res) {
          res.status = "Cancelled";
          saveState();
          renderReservations();
          showToast("Lab reservation cancelled.", "info");
        }
        return;
      }

      const cancelFacApp = e.target.closest("[data-cancel-fac-app]");
      if (cancelFacApp) {
        const app = state.facultyAppointments.find((a) => a.id === cancelFacApp.dataset.cancelFacApp);
        if (app) {
          app.status = "Cancelled";
          saveState();
          renderReservations();
          showToast("Faculty appointment cancelled.", "info");
        }
        return;
      }

      const bookFac = e.target.closest("[data-book-faculty]");
      if (bookFac) {
        navigateSection("reservations");
        document.getElementById("res-faculty-select").value = bookFac.dataset.bookFaculty;
        populateFacultySlots();
        return;
      }

      const viewReceipt = e.target.closest("[data-view-receipt]");
      if (viewReceipt) {
        const txn = state.fees.transactions.find((t) => t.id === viewReceipt.dataset.viewReceipt);
        const user = getCurrentUser();
        if (txn) {
          openModal(
            `Official Fee Receipt — ${txn.id}`,
            `
            <div class="card" style="background:var(--bg);">
              <h4>One Campus University Finance Office</h4>
              <p class="text-xs text-muted mb-24">Digital Acknowledgement Receipt (Demo Prototype)</p>
              <p class="text-sm"><strong>Student Name:</strong> ${escapeHtml(user.name)} (${escapeHtml(user.id)})</p>
              <p class="text-sm"><strong>Department:</strong> ${escapeHtml(user.department)}</p>
              <p class="text-sm"><strong>Transaction ID:</strong> ${escapeHtml(txn.id)}</p>
              <p class="text-sm"><strong>Payment Date:</strong> ${escapeHtml(txn.date)}</p>
              <p class="text-sm"><strong>Particulars:</strong> ${escapeHtml(txn.title)}</p>
              <p class="text-sm"><strong>Payment Mode:</strong> ${escapeHtml(txn.mode)}</p>
              <hr class="divider" />
              <h3>Amount Paid: ₹${txn.amount.toLocaleString("en-IN")}</h3>
              <span class="badge badge-success mt-12">VERIFIED & PAID</span>
            </div>
          `
          );
        }
        return;
      }

      const adminFee = e.target.closest("[data-admin-fee]");
      if (adminFee) {
        const ext = state.fees.extensionRequests.find((x) => x.id === adminFee.dataset.adminFee);
        if (ext) {
          ext.status = adminFee.dataset.feeDecision;
          if (ext.status === "Approved") {
            state.fees.deadline = ext.requestedDate;
            ext.adminResponse = `Approved by Accounts Officer. New deadline set to ${ext.requestedDate}.`;
          } else {
            ext.adminResponse = "Rejected by Accounts Officer: Prior installment clearance required.";
          }
          saveState();
          addNotification("Fee extension response", `Fee Extension ${ext.id} ${ext.status}`, ext.adminResponse);
          renderFees();
          showToast(`Fee extension ${ext.status}.`, "success");
        }
        return;
      }

      const joinWa = e.target.closest("[data-join-wa]");
      if (joinWa) {
        showToast(`Opened simulated invite link for "${joinWa.dataset.joinWa}".`, "success");
        return;
      }

      const openAtt = e.target.closest("[data-open-attachment]");
      if (openAtt) {
        showToast(`Opened simulated circular PDF: ${openAtt.dataset.openAttachment}`, "info");
        return;
      }

      const readNotif = e.target.closest("[data-read-notif]");
      if (readNotif) {
        const n = state.notifications.find((x) => x.id === readNotif.dataset.readNotif);
        if (n) {
          n.read = true;
          saveState();
          renderNotificationUI();
        }
        return;
      }

      const delNotif = e.target.closest("[data-del-notif]");
      if (delNotif) {
        state.notifications = state.notifications.filter((x) => x.id !== delNotif.dataset.delNotif);
        saveState();
        renderNotificationUI();
      }
    });
  }

  function setAlert(el, msg, type) {
    el.textContent = msg;
    el.className = `form-alert ${type}`;
    el.classList.remove("hidden");
  }

  function loginWithDemoAccount() {
    const demoUser = state.users[0];
    document.getElementById("login-email").value = demoUser.email;
    document.getElementById("login-password").value = demoUser.password;
    state.sessionUserEmail = demoUser.email;
    saveState();
    showToast(`Signed in as ${demoUser.name} (Demo Account)`, "success");
    switchAppView("dashboard");
  }

  /* ---------------------------------------------------------
     10. BOOTSTRAP APPLICATION
  --------------------------------------------------------- */
  function init() {
    bindEvents();
    // Always load public landing page first as requested, unless user navigates to dashboard
    switchAppView("landing");
  }

  document.addEventListener("DOMContentLoaded", init);
})();