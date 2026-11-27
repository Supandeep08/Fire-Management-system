/**
 * ============================================================================
 * FIRE STATION INCIDENT MANAGEMENT SYSTEM (SIM-ENG v2.6)
 * Core Application Logic, State Management, and Tactical Dispatch Engine
 * Built exclusively with Vanilla JavaScript and HTML5 localStorage
 * ============================================================================
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. STORAGE KEYS & DEFAULT SEED DATA
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    INCIDENTS: 'fs_incidents_data',
    VEHICLES: 'fs_vehicles_data',
    CREW: 'fs_crew_data',
    SETTINGS: 'fs_station_settings',
    LOGS: 'fs_dispatch_logs',
    AUDIO_MUTED: 'fs_audio_muted',
    INITIALIZED: 'fs_app_initialized_india_v1'
  };

  const DEFAULT_SETTINGS = {
    stationName: 'Central Fire Station, New Delhi',
    stationCode: 'STATION 42',
    stationLocation: 'Barakhamba Road, Connaught Place, New Delhi - 110001',
    stationPhone: '101 / 112 / +91 11 2341 2222',
    adminName: 'Chief Rajesh Sharma',
    shiftOfficer: 'Inspector Vikram Singh'
  };

  const DEFAULT_VEHICLES = [
    {
      id: 'VEH-101',
      name: 'Fire Engine 01 (Water Tender)',
      type: 'Fire Engine',
      regNumber: 'DL 01 FE 4201',
      status: 'Dispatched',
      location: 'Flat 402, Shanti Kunj, Shivaji Nagar (On Call)',
      waterCapacity: '3,000 Liters (85%)',
      fuelLevel: '90%'
    },
    {
      id: 'VEH-102',
      name: 'Ladder Truck 01 (Hydraulic Aerial)',
      type: 'Ladder Truck',
      regNumber: 'DL 01 LT 4202',
      status: 'Available',
      location: 'Bay 2 - Central Fire Station',
      waterCapacity: 'N/A (100ft Ladder)',
      fuelLevel: '95%'
    },
    {
      id: 'VEH-103',
      name: 'Water Tanker 01 (High-Volume Carrier)',
      type: 'Water Tanker',
      regNumber: 'DL 01 WT 4203',
      status: 'Available',
      location: 'Bay 3 - Central Fire Station',
      waterCapacity: '8,000 Liters (100%)',
      fuelLevel: '88%'
    },
    {
      id: 'VEH-104',
      name: 'Rescue Van 01 (Heavy Rescue Tender)',
      type: 'Fire Rescue Truck',
      regNumber: 'DL 01 RT 4204',
      status: 'Dispatched',
      location: 'Plot 88, Okhla Industrial Area (On Call)',
      waterCapacity: '1,500 Liters (90%)',
      fuelLevel: '92%'
    },
    {
      id: 'VEH-105',
      name: 'Ambulance 01 (Emergency Medical Unit)',
      type: 'Ambulance',
      regNumber: 'DL 01 AM 4205',
      status: 'Available',
      location: 'Bay 4 - Central Fire Station',
      waterCapacity: 'N/A (Medical Unit)',
      fuelLevel: '100%'
    },
    {
      id: 'VEH-106',
      name: 'Quick Response Vehicle 01 (QRV)',
      type: 'Quick Response Vehicle',
      regNumber: 'DL 01 QR 4206',
      status: 'Maintenance',
      location: 'Workshop Bay - Central Fire Station',
      waterCapacity: '500 Liters (50%)',
      fuelLevel: '45%'
    }
  ];

  const DEFAULT_CREW = [
    {
      id: 'FF-201',
      name: 'Rajesh Sharma',
      designation: 'Fire Officer',
      phone: '+91 98110 54321',
      team: 'Command',
      status: 'Available',
      assignedIncident: null
    },
    {
      id: 'FF-202',
      name: 'Vikram Singh',
      designation: 'Team Leader',
      phone: '+91 98220 12345',
      team: 'Shift A (Morning)',
      status: 'Dispatched',
      assignedIncident: 'INC-2026-0002'
    },
    {
      id: 'FF-203',
      name: 'Amit Verma',
      designation: 'Driver',
      phone: '+91 98330 67890',
      team: 'Shift A (Morning)',
      status: 'Dispatched',
      assignedIncident: 'INC-2026-0002'
    },
    {
      id: 'FF-204',
      name: 'Suresh Patel',
      designation: 'Rescue Specialist',
      phone: '+91 98440 11223',
      team: 'Shift B (Evening)',
      status: 'Dispatched',
      assignedIncident: 'INC-2026-0003'
    },
    {
      id: 'FF-205',
      name: 'Rahul Deshmukh',
      designation: 'Firefighter',
      phone: '+91 98550 33445',
      team: 'Shift A (Morning)',
      status: 'Available',
      assignedIncident: null
    },
    {
      id: 'FF-206',
      name: 'Priya Nair',
      designation: 'Paramedic',
      phone: '+91 98660 55667',
      team: 'Rescue Squad',
      status: 'Available',
      assignedIncident: null
    },
    {
      id: 'FF-207',
      name: 'Manoj Kumar',
      designation: 'Firefighter',
      phone: '+91 98770 77889',
      team: 'Shift B (Evening)',
      status: 'Available',
      assignedIncident: null
    },
    {
      id: 'FF-208',
      name: 'Anjali Sharma',
      designation: 'Rescue Specialist',
      phone: '+91 98880 99001',
      team: 'Hazmat Squad',
      status: 'Available',
      assignedIncident: null
    },
    {
      id: 'FF-209',
      name: 'Deepak Yadav',
      designation: 'Driver',
      phone: '+91 98990 22334',
      team: 'Shift B (Evening)',
      status: 'Dispatched',
      assignedIncident: 'INC-2026-0003'
    }
  ];

  const DEFAULT_INCIDENTS = [
    {
      id: 'INC-2026-0001',
      type: 'Commercial Fire',
      location: 'City Centre Mall, 2nd Floor Food Court, MG Road',
      area: 'Connaught Place / Central Market',
      severity: 'Critical',
      description: 'Commercial kitchen exhaust duct fire in food court. Heavy smoke spreading towards cinema hall floor. Public evacuation underway.',
      reportedAt: '2026-11-14 18:30',
      reporterName: 'Ramesh Gupta (Mall Security)',
      contactNumber: '+91 98101 23456',
      status: 'Reported',
      assignedVehicleId: null,
      assignedVehicleName: 'Unassigned',
      assignedCrewIds: [],
      assignedCrewNames: [],
      resolutionNotes: '',
      resolvedAt: null
    },
    {
      id: 'INC-2026-0002',
      type: 'Residential Fire',
      location: 'Flat 402, Shanti Kunj Apartments, Shivaji Nagar',
      area: 'Shivaji Nagar Residential',
      severity: 'High',
      description: '4th floor residential apartment balcony and kitchen blaze caused by LPG cylinder regulator leakage. Residents evacuated.',
      reportedAt: '2026-11-14 18:00',
      reporterName: 'Sunil Joshi',
      contactNumber: '+91 98234 56789',
      status: 'Dispatched',
      assignedVehicleId: 'VEH-101',
      assignedVehicleName: 'Fire Engine 01 (Water Tender)',
      assignedCrewIds: ['FF-202', 'FF-203'],
      assignedCrewNames: ['Vikram Singh (Team Leader)', 'Amit Verma (Driver)'],
      resolutionNotes: '',
      resolvedAt: null
    },
    {
      id: 'INC-2026-0003',
      type: 'Gas Leakage',
      location: 'Plot 88, Okhla Industrial Area Phase-II',
      area: 'Okhla Industrial Area',
      severity: 'Critical',
      description: 'Underground gas pipeline valve fracture near industrial storage godown. Strong pungent smell detected across perimeter.',
      reportedAt: '2026-11-14 17:45',
      reporterName: 'Sunita Rao (Plant Supervisor)',
      contactNumber: '+91 98765 43210',
      status: 'On Scene',
      assignedVehicleId: 'VEH-104',
      assignedVehicleName: 'Rescue Van 01 (Heavy Rescue Tender)',
      assignedCrewIds: ['FF-204', 'FF-209'],
      assignedCrewNames: ['Suresh Patel (Rescue Specialist)', 'Deepak Yadav (Driver)'],
      resolutionNotes: '',
      resolvedAt: null
    },
    {
      id: 'INC-2026-0004',
      type: 'Vehicle Fire',
      location: 'Delhi-Gurugram Expressway (NH-48), near IFFCO Chowk Flyover',
      area: 'National Highway 48 Corridor',
      severity: 'Medium',
      description: 'CNG commercial vehicle collided with median barrier and caught fire on left shoulder lane. Traffic police managing flow.',
      reportedAt: '2026-11-14 19:10',
      reporterName: 'Sub-Inspector Ajay Verma',
      contactNumber: '+91 98112 34567',
      status: 'Under Review',
      assignedVehicleId: null,
      assignedVehicleName: 'Unassigned',
      assignedCrewIds: [],
      assignedCrewNames: [],
      resolutionNotes: '',
      resolvedAt: null
    },
    {
      id: 'INC-2026-0005',
      type: 'Rescue Operation',
      location: 'Yamuna River Ghat, near Old Railway Bridge',
      area: 'Rohini & North Suburbs',
      severity: 'Low',
      description: 'Two fishermen stranded on sand island due to sudden water surge. Rescued safely using department inflatable boat.',
      reportedAt: '2026-11-13 14:15',
      reporterName: 'Constable Dinesh Kumar',
      contactNumber: '+91 98450 11223',
      status: 'Resolved',
      assignedVehicleId: 'VEH-106',
      assignedVehicleName: 'Quick Response Vehicle 01 (QRV)',
      assignedCrewIds: ['FF-205'],
      assignedCrewNames: ['Rahul Deshmukh (Firefighter)'],
      resolutionNotes: 'Both fishermen safely rescued and brought ashore. No injuries reported.',
      resolvedAt: '2026-11-13 15:30'
    },
    {
      id: 'INC-2026-0006',
      type: 'Electrical Fire',
      location: 'Main Market, Pole Transformer #12, Karol Bagh',
      area: 'Karol Bagh Commercial Hub',
      severity: 'High',
      description: 'Distribution transformer short circuit and oil fire in crowded shopping street. Power supply cut requested.',
      reportedAt: '2026-11-12 11:20',
      reporterName: 'Karan Mehra (BSES Control Room)',
      contactNumber: '+91 98334 55667',
      status: 'Resolved',
      assignedVehicleId: 'VEH-101',
      assignedVehicleName: 'Fire Engine 01 (Water Tender)',
      assignedCrewIds: ['FF-202', 'FF-208'],
      assignedCrewNames: ['Vikram Singh (Team Leader)', 'Anjali Sharma (Rescue Specialist)'],
      resolutionNotes: 'Electricity supply disconnected by discom. Fire extinguished using CO2 and dry chemical powder. Area secured.',
      resolvedAt: '2026-11-12 13:00'
    }
  ];

  const DEFAULT_LOGS = [
    {
      id: 'LOG-1',
      timestamp: '2026-11-14 18:30',
      type: 'alert',
      message: 'CRITICAL Fire Reported at City Centre Mall, MG Road.'
    },
    {
      id: 'LOG-2',
      timestamp: '2026-11-14 18:05',
      type: 'dispatch',
      message: 'Fire Engine 01 & Crew Dispatched to Flat 402, Shanti Kunj Apartments, Shivaji Nagar.'
    },
    {
      id: 'LOG-3',
      timestamp: '2026-11-14 17:55',
      type: 'dispatch',
      message: 'Rescue Van 01 Arrived On Scene at Plot 88, Okhla Industrial Area Gas Leakage.'
    },
    {
      id: 'LOG-4',
      timestamp: '2026-11-13 15:30',
      type: 'success',
      message: 'Incident INC-2026-0005 marked RESOLVED. All personnel returned safely.'
    }
  ];

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE MANAGEMENT
  // --------------------------------------------------------------------------
  const AppState = {
    incidents: [],
    vehicles: [],
    crew: [],
    settings: {},
    logs: [],
    selectedIncidentId: null,
    audioMuted: false,

    // Chart instances
    charts: {
      dashboardSeverity: null,
      analyticsSeverity: null,
      analyticsType: null,
      analyticsStatus: null,
      analyticsFleet: null
    },

    loadFromStorage: function () {
      try {
        if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
          this.seedDemoData();
        } else {
          this.incidents = JSON.parse(localStorage.getItem(STORAGE_KEYS.INCIDENTS) || '[]');
          this.vehicles = JSON.parse(localStorage.getItem(STORAGE_KEYS.VEHICLES) || '[]');
          this.crew = JSON.parse(localStorage.getItem(STORAGE_KEYS.CREW) || '[]');
          this.settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || JSON.stringify(DEFAULT_SETTINGS));
          this.logs = JSON.parse(localStorage.getItem(STORAGE_KEYS.LOGS) || '[]');
          this.audioMuted = localStorage.getItem(STORAGE_KEYS.AUDIO_MUTED) === 'true';
        }
      } catch (err) {
        console.error('Storage parse error, resetting state:', err);
        this.seedDemoData();
      }
    },

    saveToStorage: function () {
      localStorage.setItem(STORAGE_KEYS.INCIDENTS, JSON.stringify(this.incidents));
      localStorage.setItem(STORAGE_KEYS.VEHICLES, JSON.stringify(this.vehicles));
      localStorage.setItem(STORAGE_KEYS.CREW, JSON.stringify(this.crew));
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(this.settings));
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(this.logs));
      localStorage.setItem(STORAGE_KEYS.AUDIO_MUTED, this.audioMuted.toString());
    },

    seedDemoData: function () {
      this.incidents = JSON.parse(JSON.stringify(DEFAULT_INCIDENTS));
      this.vehicles = JSON.parse(JSON.stringify(DEFAULT_VEHICLES));
      this.crew = JSON.parse(JSON.stringify(DEFAULT_CREW));
      this.settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
      this.logs = JSON.parse(JSON.stringify(DEFAULT_LOGS));
      this.audioMuted = false;
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      this.saveToStorage();
    },

    addLog: function (message, type = 'info') {
      const nowStr = formatCurrentDateTime();
      const newLog = {
        id: 'LOG-' + Date.now(),
        timestamp: nowStr,
        type: type,
        message: message
      };
      this.logs.unshift(newLog);
      if (this.logs.length > 50) this.logs.pop(); // keep last 50
      this.saveToStorage();
      renderDashboardActivityStream();
    }
  };

  // --------------------------------------------------------------------------
  // 3. SYNTHESIZED TACTICAL AUDIO SYSTEM (Web Audio API)
  // --------------------------------------------------------------------------
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, type, duration, delay = 0) {
    if (AppState.audioMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      setTimeout(() => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      }, delay);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  function playSoundAlert() {
    // 2-tone emergency attention tone
    playTone(880, 'sine', 0.15, 0);
    playTone(1174, 'sine', 0.25, 140);
  }

  function playSoundDispatch() {
    // Radio walkie chirp
    playTone(1400, 'square', 0.08, 0);
    playTone(1760, 'square', 0.1, 80);
    playTone(950, 'sine', 0.12, 180);
  }

  function playSoundSuccess() {
    // Smooth resolution chime
    playTone(523.25, 'triangle', 0.18, 0);
    playTone(659.25, 'triangle', 0.18, 120);
    playTone(783.99, 'triangle', 0.28, 240);
  }

  // --------------------------------------------------------------------------
  // 4. TOAST NOTIFICATION UTILITY
  // --------------------------------------------------------------------------
  function showToast(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    else if (type === 'warning') iconClass = 'fa-triangle-exclamation';
    else if (type === 'danger') iconClass = 'fa-fire';

    toast.innerHTML = `
      <div class="toast-icon"><i class="fa-solid ${iconClass}"></i></div>
      <div class="toast-message">${escapeHtml(message)}</div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-leave');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 250);
    }, duration);
  }

  // --------------------------------------------------------------------------
  // 5. HELPER UTILITIES
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatCurrentDateTime() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const year = now.getFullYear();
    const month = pad(now.getMonth() + 1);
    const day = pad(now.getDate());
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  function generateIncidentId() {
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `INC-${year}-${rand}`;
  }

  function generateVehicleId() {
    const num = AppState.vehicles.length + 101;
    return `VEH-${num}`;
  }

  function generateCrewId() {
    const num = AppState.crew.length + 201;
    return `FF-${num}`;
  }

  function getSeverityBadgeClass(sev) {
    switch (sev) {
      case 'Critical': return 'badge-sev-critical';
      case 'High': return 'badge-sev-high';
      case 'Medium': return 'badge-sev-medium';
      case 'Low': return 'badge-sev-low';
      default: return 'badge-sev-medium';
    }
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case 'Reported': return 'badge-status-reported';
      case 'Under Review': return 'badge-status-review';
      case 'Resources Assigned': return 'badge-status-assigned';
      case 'Dispatched': return 'badge-status-dispatched';
      case 'On Scene': return 'badge-status-onscene';
      case 'Resolved': return 'badge-status-resolved';
      default: return 'badge-status-reported';
    }
  }

  // --------------------------------------------------------------------------
  // 6. REAL-TIME DIGITAL CLOCK
  // --------------------------------------------------------------------------
  function initClock() {
    const timeEl = document.getElementById('live-time');
    const dateEl = document.getElementById('live-date');
    if (!timeEl || !dateEl) return;

    function tick() {
      const now = new Date();
      timeEl.textContent = now.toLocaleTimeString('en-US', { hour12: false });
      dateEl.textContent = now.toLocaleDateString('en-US', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    }
    tick();
    setInterval(tick, 1000);
  }

  // --------------------------------------------------------------------------
  // 7. SPA ROUTING & NAVIGATION
  // --------------------------------------------------------------------------
  const VIEW_TITLES = {
    'dashboard': { title: 'Dashboard', sub: 'Overview & Emergency Management' },
    'report-incident': { title: 'Report Incident', sub: 'Intake Form & Severity Assessment' },
    'manage-incidents': { title: 'Manage Incidents', sub: 'Search & Update Incidents' },
    'vehicles': { title: 'Fire Vehicles', sub: 'Vehicle Fleet & Availability' },
    'crew': { title: 'Firefighters (Crew)', sub: 'Personnel Roster & Duty Shifts' },
    'dispatch-center': { title: 'Dispatch Center', sub: 'Assign Fire Trucks & Crew to Calls' },
    'incident-history': { title: 'Incident History', sub: 'Resolved Emergency Records' },
    'reports-analytics': { title: 'Reports & Analytics', sub: 'Charts & Performance Statistics' }
  };

  function switchView(viewName) {
    const views = document.querySelectorAll('.content-view');
    views.forEach(v => v.classList.remove('active'));

    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
      targetView.classList.add('active');
    }

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      if (link.getAttribute('data-view') === viewName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Topbar Title
    const titleInfo = VIEW_TITLES[viewName] || { title: 'Fire Command Center', sub: 'Incident Management System' };
    const titleEl = document.getElementById('current-view-title');
    const subEl = document.getElementById('current-view-subtitle');
    if (titleEl) titleEl.textContent = titleInfo.title;
    if (subEl) subEl.textContent = titleInfo.sub;

    // Close Mobile Sidebar if opened
    closeMobileSidebar();

    // Trigger View-Specific Refresh
    handleViewActivation(viewName);

    // Scroll to top of content
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleViewActivation(viewName) {
    updateBadges();

    switch (viewName) {
      case 'dashboard':
        renderDashboard();
        break;
      case 'report-incident':
        prepareIntakeForm();
        break;
      case 'manage-incidents':
        renderIncidentsTable();
        break;
      case 'vehicles':
        renderVehiclesGrid();
        break;
      case 'crew':
        renderCrewGrid();
        break;
      case 'dispatch-center':
        renderDispatchCenter();
        break;
      case 'incident-history':
        renderIncidentHistoryTable();
        break;
      case 'reports-analytics':
        renderAnalyticsView();
        break;
    }
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('active');
  }

  function toggleMobileSidebar() {
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sidebar && backdrop) {
      const isOpen = sidebar.classList.contains('mobile-open');
      if (isOpen) {
        closeMobileSidebar();
      } else {
        sidebar.classList.add('mobile-open');
        backdrop.classList.add('active');
      }
    }
  }

  // --------------------------------------------------------------------------
  // 8. UPDATE SIDEBAR COUNTERS & BADGES
  // --------------------------------------------------------------------------
  function updateBadges() {
    const activeIncidents = AppState.incidents.filter(i => i.status !== 'Resolved');
    const pendingDispatch = AppState.incidents.filter(i => ['Reported', 'Under Review'].includes(i.status));
    const availableVehicles = AppState.vehicles.filter(v => v.status === 'Available');
    const availableCrew = AppState.crew.filter(c => c.status === 'Available');

    const badgeActive = document.getElementById('nav-badge-active-incidents');
    const badgePending = document.getElementById('nav-badge-pending-dispatch');
    const badgeVeh = document.getElementById('nav-badge-available-vehicles');
    const badgeCrew = document.getElementById('nav-badge-available-crew');

    if (badgeActive) badgeActive.textContent = activeIncidents.length;
    if (badgePending) badgePending.textContent = pendingDispatch.length;
    if (badgeVeh) badgeVeh.textContent = availableVehicles.length;
    if (badgeCrew) badgeCrew.textContent = availableCrew.length;

    // Station Defcon status indicator in sidebar
    const sysStatusEl = document.getElementById('sidebar-system-status');
    const hasCritical = activeIncidents.some(i => i.severity === 'Critical');
    const hasHigh = activeIncidents.some(i => i.severity === 'High');

    if (sysStatusEl) {
      if (hasCritical) {
        sysStatusEl.textContent = 'Critical Calls Active';
        sysStatusEl.style.color = 'var(--status-critical)';
      } else if (hasHigh) {
        sysStatusEl.textContent = 'High Priority Active';
        sysStatusEl.style.color = 'var(--status-high)';
      } else if (activeIncidents.length > 0) {
        sysStatusEl.textContent = 'Active Emergencies';
        sysStatusEl.style.color = 'var(--status-medium)';
      } else {
        sysStatusEl.textContent = 'Normal • Ready';
        sysStatusEl.style.color = 'var(--status-low)';
      }
    }
  }

  // --------------------------------------------------------------------------
  // 9. DASHBOARD VIEW MODULE
  // --------------------------------------------------------------------------
  function renderDashboard() {
    // 1. Calculate KPI Metrics
    const totalCount = AppState.incidents.length;
    const activeIncidents = AppState.incidents.filter(i => i.status !== 'Resolved');
    const resolvedIncidents = AppState.incidents.filter(i => i.status === 'Resolved');
    const availableVehicles = AppState.vehicles.filter(v => v.status === 'Available');
    const totalVehicles = AppState.vehicles.length;
    const availableCrew = AppState.crew.filter(c => c.status === 'Available');
    const totalCrew = AppState.crew.length;

    const resRate = totalCount > 0 ? Math.round((resolvedIncidents.length / totalCount) * 100) : 100;

    document.getElementById('kpi-total-incidents').textContent = totalCount;
    document.getElementById('kpi-active-incidents').textContent = activeIncidents.length;
    document.getElementById('kpi-resolved-incidents').textContent = resolvedIncidents.length;
    document.getElementById('kpi-available-vehicles').textContent = `${availableVehicles.length} / ${totalVehicles}`;
    document.getElementById('kpi-available-crew').textContent = `${availableCrew.length} / ${totalCrew}`;
    document.getElementById('kpi-resolution-rate').innerHTML = `<i class="fa-solid fa-shield-check"></i> ${resRate}% resolution rate`;

    // 2. Critical Alert Banner
    const criticalAlertBanner = document.getElementById('dashboard-alert-banner');
    const criticalIncidents = activeIncidents.filter(i => i.severity === 'Critical');
    if (criticalIncidents.length > 0) {
      criticalAlertBanner.classList.remove('hidden');
      document.getElementById('dashboard-alert-text').textContent =
        `${criticalIncidents.length} Critical incident(s) active! Please dispatch resources.`;
      const actionBtn = document.getElementById('dashboard-alert-action-btn');
      actionBtn.onclick = () => {
        AppState.selectedIncidentId = criticalIncidents[0].id;
        switchView('dispatch-center');
      };
    } else {
      criticalAlertBanner.classList.add('hidden');
    }

    // 3. Render Active Incidents Table in Dashboard
    const tbody = document.getElementById('dashboard-active-tbody');
    tbody.innerHTML = '';

    if (activeIncidents.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="table-empty-state">
            <i class="fa-solid fa-shield-heart text-success"></i>
            <h4>All Clear! No Active Emergencies</h4>
            <p class="text-muted">All fire units and response crews are standing by at station.</p>
          </td>
        </tr>
      `;
    } else {
      // Sort: Critical first, then High, then recent
      const sorted = [...activeIncidents].sort((a, b) => {
        const priority = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
        return (priority[b.severity] || 0) - (priority[a.severity] || 0);
      });

      sorted.slice(0, 5).forEach(inc => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="table-id-cell">${escapeHtml(inc.id)}</td>
          <td><strong>${escapeHtml(inc.type)}</strong></td>
          <td><span title="${escapeHtml(inc.location)}">${escapeHtml(inc.location.length > 25 ? inc.location.slice(0, 25) + '...' : inc.location)}</span></td>
          <td><span class="badge ${getSeverityBadgeClass(inc.severity)}">${escapeHtml(inc.severity)}</span></td>
          <td>${escapeHtml(inc.reportedAt.split(' ')[1] || inc.reportedAt)}</td>
          <td><span class="badge ${getStatusBadgeClass(inc.status)}">${escapeHtml(inc.status)}</span></td>
          <td>
            <button class="btn btn-danger btn-xs" data-action="dispatch" data-id="${inc.id}">
              <i class="fa-solid fa-tower-broadcast"></i> Dispatch
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });

      // Bind dispatch buttons
      tbody.querySelectorAll('[data-action="dispatch"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-id');
          AppState.selectedIncidentId = id;
          switchView('dispatch-center');
        });
      });
    }

    // 4. Render Dashboard Severity Chart
    renderDashboardSeverityChart();

    // 5. Render Vehicle Mini-Cards
    renderDashboardVehicleMiniGrid();

    // 6. Render Recent Dispatch Activity Timeline
    renderDashboardActivityStream();
  }

  function renderDashboardSeverityChart() {
    const canvas = document.getElementById('dashboardSeverityChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const counts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
    AppState.incidents.forEach(inc => {
      if (counts[inc.severity] !== undefined) counts[inc.severity]++;
    });

    if (AppState.charts.dashboardSeverity) {
      AppState.charts.dashboardSeverity.destroy();
    }

    const ctx = canvas.getContext('2d');
    AppState.charts.dashboardSeverity = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [{
          data: [counts.Critical, counts.High, counts.Medium, counts.Low],
          backgroundColor: ['#DC2626', '#EA580C', '#D97706', '#16A34A'],
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        cutout: '68%'
      }
    });

    // Custom legend
    const legendEl = document.getElementById('dashboard-severity-legend');
    if (legendEl) {
      legendEl.innerHTML = `
        <div class="legend-chip"><span class="legend-color-dot" style="background:#DC2626;"></span> Critical (${counts.Critical})</div>
        <div class="legend-chip"><span class="legend-color-dot" style="background:#EA580C;"></span> High (${counts.High})</div>
        <div class="legend-chip"><span class="legend-color-dot" style="background:#D97706;"></span> Medium (${counts.Medium})</div>
        <div class="legend-chip"><span class="legend-color-dot" style="background:#16A34A;"></span> Low (${counts.Low})</div>
      `;
    }
  }

  function renderDashboardVehicleMiniGrid() {
    const grid = document.getElementById('dashboard-vehicle-mini-grid');
    if (!grid) return;

    grid.innerHTML = '';
    AppState.vehicles.forEach(veh => {
      let statusBadge = 'badge-status-available';
      if (veh.status === 'Dispatched') statusBadge = 'badge-status-dispatched';
      else if (veh.status === 'Maintenance') statusBadge = 'badge-status-maintenance';

      const card = document.createElement('div');
      card.className = 'veh-mini-card';
      card.innerHTML = `
        <div class="veh-mini-header">
          <span class="veh-mini-title">${escapeHtml(veh.name.split(' ')[0] + ' ' + (veh.name.split(' ')[1] || ''))}</span>
          <span class="badge ${statusBadge}">${escapeHtml(veh.status)}</span>
        </div>
        <span class="veh-mini-type">${escapeHtml(veh.type)}</span>
        <div class="veh-mini-status-row">
          <span><i class="fa-solid fa-gas-pump"></i> Fuel: ${escapeHtml(veh.fuelLevel || '100%')}</span>
          <span class="text-muted">${escapeHtml(veh.regNumber)}</span>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderDashboardActivityStream() {
    const timeline = document.getElementById('dashboard-activity-timeline');
    if (!timeline) return;

    timeline.innerHTML = '';
    if (AppState.logs.length === 0) {
      timeline.innerHTML = '<p class="text-muted text-xs">No recent dispatch activity recorded.</p>';
      return;
    }

    AppState.logs.slice(0, 6).forEach(log => {
      let dotClass = '';
      let icon = 'fa-satellite-dish';

      if (log.type === 'alert') {
        dotClass = 'dot-alert';
        icon = 'fa-triangle-exclamation';
      } else if (log.type === 'dispatch') {
        dotClass = 'dot-dispatch';
        icon = 'fa-truck-fast';
      } else if (log.type === 'success') {
        dotClass = 'dot-success';
        icon = 'fa-circle-check';
      }

      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.innerHTML = `
        <div class="timeline-dot ${dotClass}"><i class="fa-solid ${icon}"></i></div>
        <div class="timeline-text">
          <div>${escapeHtml(log.message)}</div>
          <div class="timeline-meta">${escapeHtml(log.timestamp)}</div>
        </div>
      `;
      timeline.appendChild(item);
    });
  }

  // --------------------------------------------------------------------------
  // 10. INCIDENT INTAKE / REPORT NEW INCIDENT
  // --------------------------------------------------------------------------
  function prepareIntakeForm() {
    const idInput = document.getElementById('inc-id');
    const dtInput = document.getElementById('inc-datetime');
    if (idInput) idInput.value = generateIncidentId();
    if (dtInput) {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      dtInput.value = now.toISOString().slice(0, 16);
    }
  }

  function handleIncidentSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('inc-id').value;
    const datetime = document.getElementById('inc-datetime').value.replace('T', ' ');
    const type = document.getElementById('inc-type').value;
    const area = document.getElementById('inc-area').value;
    const location = document.getElementById('inc-location').value.trim();
    const severityRadio = document.querySelector('input[name="inc-severity"]:checked');
    const severity = severityRadio ? severityRadio.value : 'Medium';
    const desc = document.getElementById('inc-desc').value.trim();
    const reporter = document.getElementById('inc-reporter').value.trim();
    const contact = document.getElementById('inc-contact').value.trim();

    // Validation
    if (!type || !area || !location || !desc || !reporter || !contact) {
      showToast('Please fill out all mandatory emergency incident fields.', 'warning');
      return;
    }

    const newIncident = {
      id: id,
      type: type,
      location: location,
      area: area,
      severity: severity,
      description: desc,
      reportedAt: datetime,
      reporterName: reporter,
      contactNumber: contact,
      status: 'Reported',
      assignedVehicleId: null,
      assignedVehicleName: 'Unassigned',
      assignedCrewIds: [],
      assignedCrewNames: [],
      resolutionNotes: '',
      resolvedAt: null
    };

    AppState.incidents.unshift(newIncident);
    AppState.saveToStorage();

    AppState.addLog(`New ${severity} Incident ${id} (${type}) reported at ${location}.`, 'alert');
    playSoundAlert();

    showToast(`Emergency incident ${id} registered successfully!`, 'danger');

    // Reset form and generate fresh ID
    document.getElementById('incident-report-form').reset();
    prepareIntakeForm();

    // Preselect incident in Dispatch Center and prompt dispatcher
    AppState.selectedIncidentId = id;
    switchView('dispatch-center');
  }

  // --------------------------------------------------------------------------
  // 11. MANAGE INCIDENTS VIEW
  // --------------------------------------------------------------------------
  function renderIncidentsTable() {
    const tbody = document.getElementById('tbody-incidents');
    if (!tbody) return;

    const searchTerm = (document.getElementById('filter-incident-search').value || '').toLowerCase();
    const severityFilter = document.getElementById('filter-incident-severity').value;
    const typeFilter = document.getElementById('filter-incident-type').value;
    const statusFilter = document.getElementById('filter-incident-status').value;

    const filtered = AppState.incidents.filter(inc => {
      const matchSearch =
        inc.id.toLowerCase().includes(searchTerm) ||
        inc.location.toLowerCase().includes(searchTerm) ||
        inc.reporterName.toLowerCase().includes(searchTerm) ||
        inc.type.toLowerCase().includes(searchTerm) ||
        inc.description.toLowerCase().includes(searchTerm);

      const matchSev = (severityFilter === 'ALL' || inc.severity === severityFilter);
      const matchType = (typeFilter === 'ALL' || inc.type === typeFilter);
      const matchStatus = (statusFilter === 'ALL' || inc.status === statusFilter);

      return matchSearch && matchSev && matchType && matchStatus;
    });

    tbody.innerHTML = '';
    const infoCount = document.getElementById('incidents-count-info');
    if (infoCount) infoCount.textContent = `Showing ${filtered.length} of ${AppState.incidents.length} incidents`;

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="9" class="table-empty-state">
            <i class="fa-solid fa-magnifying-glass"></i>
            <h4>No Incidents Match Search Criteria</h4>
            <p class="text-muted">Try clearing the filters or check another severity classification.</p>
          </td>
        </tr>
      `;
      return;
    }

    filtered.forEach(inc => {
      const tr = document.createElement('tr');
      const crewDisplay = inc.assignedCrewNames && inc.assignedCrewNames.length > 0
        ? inc.assignedCrewNames.map(c => c.split(' ')[0]).join(', ')
        : '<span class="text-muted">None</span>';

      tr.innerHTML = `
        <td class="table-id-cell">${escapeHtml(inc.id)}</td>
        <td><strong>${escapeHtml(inc.type)}</strong></td>
        <td>
          <div>${escapeHtml(inc.location)}</div>
          <span class="text-xs text-muted"><i class="fa-solid fa-compass"></i> ${escapeHtml(inc.area || '')}</span>
        </td>
        <td><span class="badge ${getSeverityBadgeClass(inc.severity)}">${escapeHtml(inc.severity)}</span></td>
        <td class="text-xs">${escapeHtml(inc.reportedAt)}</td>
        <td class="text-xs"><strong>${escapeHtml(inc.assignedVehicleName || 'Unassigned')}</strong></td>
        <td class="text-xs">${crewDisplay}</td>
        <td><span class="badge ${getStatusBadgeClass(inc.status)}">${escapeHtml(inc.status)}</span></td>
        <td class="text-right">
          <div class="action-btn-group">
            <button class="btn-icon-action" data-action="view" data-id="${inc.id}" title="View Details">
              <i class="fa-solid fa-eye"></i>
            </button>
            ${inc.status !== 'Resolved' ? `
            <button class="btn-icon-action action-dispatch" data-action="dispatch" data-id="${inc.id}" title="Dispatch Unit">
              <i class="fa-solid fa-truck-fast"></i>
            </button>` : ''}
            <button class="btn-icon-action" data-action="edit" data-id="${inc.id}" title="Edit Incident">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn-icon-action action-delete" data-action="delete" data-id="${inc.id}" title="Delete Incident">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Attach row action handlers
    tbody.querySelectorAll('[data-action="view"]').forEach(b => {
      b.onclick = (e) => openViewIncidentModal(e.currentTarget.getAttribute('data-id'));
    });
    tbody.querySelectorAll('[data-action="dispatch"]').forEach(b => {
      b.onclick = (e) => {
        AppState.selectedIncidentId = e.currentTarget.getAttribute('data-id');
        switchView('dispatch-center');
      };
    });
    tbody.querySelectorAll('[data-action="edit"]').forEach(b => {
      b.onclick = (e) => openEditIncidentModal(e.currentTarget.getAttribute('data-id'));
    });
    tbody.querySelectorAll('[data-action="delete"]').forEach(b => {
      b.onclick = (e) => confirmDeleteIncident(e.currentTarget.getAttribute('data-id'));
    });
  }

  // --------------------------------------------------------------------------
  // 12. VEHICLE MANAGEMENT MODULE
  // --------------------------------------------------------------------------
  function renderVehiclesGrid() {
    const grid = document.getElementById('vehicles-card-grid');
    if (!grid) return;

    const searchTerm = (document.getElementById('filter-vehicle-search').value || '').toLowerCase();
    const typeFilter = document.getElementById('filter-vehicle-type').value;
    const statusFilter = document.getElementById('filter-vehicle-status').value;

    const filtered = AppState.vehicles.filter(v => {
      const matchSearch = v.name.toLowerCase().includes(searchTerm) ||
                          v.id.toLowerCase().includes(searchTerm) ||
                          v.regNumber.toLowerCase().includes(searchTerm);
      const matchType = (typeFilter === 'ALL' || v.type === typeFilter);
      const matchStatus = (statusFilter === 'ALL' || v.status === statusFilter);
      return matchSearch && matchType && matchStatus;
    });

    // Update summary pills
    const totalVeh = AppState.vehicles.length;
    const availVeh = AppState.vehicles.filter(v => v.status === 'Available').length;
    const dispVeh = AppState.vehicles.filter(v => v.status === 'Dispatched').length;
    const maintVeh = AppState.vehicles.filter(v => v.status === 'Maintenance').length;

    document.getElementById('veh-kpi-total').textContent = totalVeh;
    document.getElementById('veh-kpi-available').textContent = availVeh;
    document.getElementById('veh-kpi-dispatched').textContent = dispVeh;
    document.getElementById('veh-kpi-maintenance').textContent = maintVeh;

    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="table-empty-state" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-truck-droplet"></i>
          <h4>No Vehicles Found</h4>
          <p class="text-muted">No vehicles match the selected filter criteria.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(v => {
      let iconClass = 'fa-truck-droplet';
      let avatarClass = 'avatar-engine';
      if (v.type === 'Ambulance') { iconClass = 'fa-truck-medical'; avatarClass = 'avatar-medic'; }
      else if (v.type === 'Fire Rescue Truck') { iconClass = 'fa-truck-field'; avatarClass = 'avatar-rescue'; }
      else if (v.type === 'Ladder Truck') { iconClass = 'fa-truck-ramp-box'; }
      else if (v.type === 'Quick Response Vehicle') { iconClass = 'fa-car-burst'; }

      let statusBadge = 'badge-status-available';
      if (v.status === 'Dispatched') statusBadge = 'badge-status-dispatched';
      else if (v.status === 'Maintenance') statusBadge = 'badge-status-maintenance';
      else if (v.status === 'On Duty') statusBadge = 'badge-status-assigned';

      const card = document.createElement('div');
      card.className = 'fleet-card';
      card.innerHTML = `
        <div class="fleet-card-top">
          <div class="fleet-avatar-box ${avatarClass}">
            <i class="fa-solid ${iconClass}"></i>
          </div>
          <span class="badge ${statusBadge}">${escapeHtml(v.status)}</span>
        </div>

        <div>
          <h3 class="fleet-card-title">${escapeHtml(v.name)}</h3>
          <span class="fleet-card-sub">${escapeHtml(v.type)} &bull; <strong>${escapeHtml(v.id)}</strong></span>
        </div>

        <div class="fleet-spec-list">
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Registration:</span>
            <span class="fleet-spec-val">${escapeHtml(v.regNumber)}</span>
          </div>
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Water Reserve:</span>
            <span class="fleet-spec-val">${escapeHtml(v.waterCapacity || 'N/A')}</span>
          </div>
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Fuel Status:</span>
            <span class="fleet-spec-val">${escapeHtml(v.fuelLevel || '100%')}</span>
          </div>
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Current Bay:</span>
            <span class="fleet-spec-val">${escapeHtml(v.location || 'Station Bay')}</span>
          </div>
        </div>

        <div class="fleet-card-actions">
          <button class="btn btn-outline-secondary btn-xs" data-action="toggle-status" data-id="${v.id}">
            <i class="fa-solid fa-arrows-rotate"></i> Change Status
          </button>
          <button class="btn-icon-action" data-action="edit-veh" data-id="${v.id}" title="Edit Vehicle">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="btn-icon-action action-delete" data-action="delete-veh" data-id="${v.id}" title="Delete Vehicle">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    // Bind vehicle buttons
    grid.querySelectorAll('[data-action="toggle-status"]').forEach(b => {
      b.onclick = (e) => toggleVehicleStatus(e.currentTarget.getAttribute('data-id'));
    });
    grid.querySelectorAll('[data-action="edit-veh"]').forEach(b => {
      b.onclick = (e) => openEditVehicleModal(e.currentTarget.getAttribute('data-id'));
    });
    grid.querySelectorAll('[data-action="delete-veh"]').forEach(b => {
      b.onclick = (e) => deleteVehicle(e.currentTarget.getAttribute('data-id'));
    });
  }

  function toggleVehicleStatus(vehId) {
    const veh = AppState.vehicles.find(v => v.id === vehId);
    if (!veh) return;

    if (veh.status === 'Dispatched') {
      showToast(`Cannot change status: ${veh.name} is currently deployed on an emergency!`, 'warning');
      return;
    }

    if (veh.status === 'Available') {
      veh.status = 'Maintenance';
      veh.location = 'Workshop - Station 42';
    } else if (veh.status === 'Maintenance') {
      veh.status = 'Available';
      veh.location = 'Station Bay';
    } else {
      veh.status = 'Available';
    }

    AppState.saveToStorage();
    renderVehiclesGrid();
    updateBadges();
    showToast(`Vehicle ${veh.name} status updated to ${veh.status}.`, 'info');
  }

  function deleteVehicle(vehId) {
    const veh = AppState.vehicles.find(v => v.id === vehId);
    if (!veh) return;

    if (veh.status === 'Dispatched') {
      showToast(`Cannot delete vehicle ${veh.name} while active on an emergency!`, 'danger');
      return;
    }

    openConfirmModal(`Are you sure you want to delete ${veh.name} (${veh.id}) from the fleet?`, () => {
      AppState.vehicles = AppState.vehicles.filter(v => v.id !== vehId);
      AppState.saveToStorage();
      renderVehiclesGrid();
      updateBadges();
      showToast(`Vehicle ${veh.name} removed from fleet records.`, 'info');
    });
  }

  // --------------------------------------------------------------------------
  // 13. CREW MANAGEMENT MODULE
  // --------------------------------------------------------------------------
  function renderCrewGrid() {
    const grid = document.getElementById('crew-card-grid');
    if (!grid) return;

    const searchTerm = (document.getElementById('filter-crew-search').value || '').toLowerCase();
    const desigFilter = document.getElementById('filter-crew-designation').value;
    const statusFilter = document.getElementById('filter-crew-status').value;

    const filtered = AppState.crew.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(searchTerm) ||
                          c.id.toLowerCase().includes(searchTerm) ||
                          c.phone.toLowerCase().includes(searchTerm);
      const matchDesig = (desigFilter === 'ALL' || c.designation === desigFilter);
      const matchStatus = (statusFilter === 'ALL' || c.status === statusFilter);
      return matchSearch && matchDesig && matchStatus;
    });

    // Update crew summary pills
    const totalCrew = AppState.crew.length;
    const availCrew = AppState.crew.filter(c => c.status === 'Available').length;
    const dispCrew = AppState.crew.filter(c => c.status === 'Dispatched').length;
    const offCrew = AppState.crew.filter(c => c.status === 'Off Duty' || c.status === 'On Leave').length;

    document.getElementById('crew-kpi-total').textContent = totalCrew;
    document.getElementById('crew-kpi-available').textContent = availCrew;
    document.getElementById('crew-kpi-dispatched').textContent = dispCrew;
    document.getElementById('crew-kpi-offduty').textContent = offCrew;

    grid.innerHTML = '';
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="table-empty-state" style="grid-column: 1 / -1;">
          <i class="fa-solid fa-user-shield"></i>
          <h4>No Crew Members Found</h4>
          <p class="text-muted">No personnel match the selected filter criteria.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(c => {
      let statusBadge = 'badge-status-available';
      if (c.status === 'Dispatched') statusBadge = 'badge-status-dispatched';
      else if (c.status === 'Off Duty' || c.status === 'On Leave') statusBadge = 'badge-status-offduty';

      const card = document.createElement('div');
      card.className = 'fleet-card';
      card.innerHTML = `
        <div class="fleet-card-top">
          <div class="fleet-avatar-box">
            <i class="fa-solid fa-user-astronaut"></i>
          </div>
          <span class="badge ${statusBadge}">${escapeHtml(c.status)}</span>
        </div>

        <div>
          <h3 class="fleet-card-title">${escapeHtml(c.name)}</h3>
          <span class="fleet-card-sub">${escapeHtml(c.designation)} &bull; <strong>${escapeHtml(c.id)}</strong></span>
        </div>

        <div class="fleet-spec-list">
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Assigned Shift/Team:</span>
            <span class="fleet-spec-val">${escapeHtml(c.team || 'General')}</span>
          </div>
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Contact Radio/Phone:</span>
            <span class="fleet-spec-val"><i class="fa-solid fa-phone"></i> ${escapeHtml(c.phone)}</span>
          </div>
          <div class="fleet-spec-row">
            <span class="fleet-spec-label">Active Deployment:</span>
            <span class="fleet-spec-val">${escapeHtml(c.assignedIncident || 'None (Ready)')}</span>
          </div>
        </div>

        <div class="fleet-card-actions">
          <button class="btn btn-outline-secondary btn-xs" data-action="toggle-crew-duty" data-id="${c.id}">
            <i class="fa-solid fa-right-left"></i> Shift Status
          </button>
          <button class="btn-icon-action" data-action="edit-crew" data-id="${c.id}" title="Edit Personnel">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button class="btn-icon-action action-delete" data-action="delete-crew" data-id="${c.id}" title="Remove Member">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('[data-action="toggle-crew-duty"]').forEach(b => {
      b.onclick = (e) => toggleCrewDuty(e.currentTarget.getAttribute('data-id'));
    });
    grid.querySelectorAll('[data-action="edit-crew"]').forEach(b => {
      b.onclick = (e) => openEditCrewModal(e.currentTarget.getAttribute('data-id'));
    });
    grid.querySelectorAll('[data-action="delete-crew"]').forEach(b => {
      b.onclick = (e) => deleteCrew(e.currentTarget.getAttribute('data-id'));
    });
  }

  function toggleCrewDuty(crewId) {
    const member = AppState.crew.find(c => c.id === crewId);
    if (!member) return;

    if (member.status === 'Dispatched') {
      showToast(`Cannot change duty status: ${member.name} is currently deployed on active incident ${member.assignedIncident}!`, 'warning');
      return;
    }

    if (member.status === 'Available') {
      member.status = 'Off Duty';
    } else {
      member.status = 'Available';
    }

    AppState.saveToStorage();
    renderCrewGrid();
    updateBadges();
    showToast(`${member.name} status updated to ${member.status}.`, 'info');
  }

  function deleteCrew(crewId) {
    const member = AppState.crew.find(c => c.id === crewId);
    if (!member) return;

    if (member.status === 'Dispatched') {
      showToast(`Cannot remove ${member.name} while currently deployed on an incident!`, 'danger');
      return;
    }

    openConfirmModal(`Remove crew member ${member.name} (${member.id}) from the station roster?`, () => {
      AppState.crew = AppState.crew.filter(c => c.id !== crewId);
      AppState.saveToStorage();
      renderCrewGrid();
      updateBadges();
      showToast(`Crew member ${member.name} removed from roster.`, 'info');
    });
  }

  // --------------------------------------------------------------------------
  // 14. TACTICAL DISPATCH CENTER (Core Feature)
  // --------------------------------------------------------------------------
  function renderDispatchCenter() {
    const queueList = document.getElementById('dispatch-queue-list');
    const queueSearch = (document.getElementById('dispatch-queue-search').value || '').toLowerCase();
    const emptyState = document.getElementById('dispatch-empty-state');
    const consoleBox = document.getElementById('dispatch-console');

    // Filter queue: active incidents only (not Resolved)
    const activeQueue = AppState.incidents.filter(i => {
      const isNotResolved = i.status !== 'Resolved';
      const matchSearch = i.id.toLowerCase().includes(queueSearch) ||
                          i.type.toLowerCase().includes(queueSearch) ||
                          i.location.toLowerCase().includes(queueSearch);
      return isNotResolved && matchSearch;
    });

    // Update queue count badge
    document.getElementById('dispatch-queue-count').textContent = activeQueue.length;

    queueList.innerHTML = '';
    if (activeQueue.length === 0) {
      queueList.innerHTML = `
        <div class="p-3 text-center text-muted text-sm">
          <i class="fa-solid fa-circle-check text-success"></i> No active emergencies in queue.
        </div>
      `;
      AppState.selectedIncidentId = null;
      emptyState.classList.remove('hidden');
      consoleBox.classList.add('hidden');
      return;
    }

    // Sort queue: Critical first
    const sortedQueue = [...activeQueue].sort((a, b) => {
      const priority = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
      return (priority[b.severity] || 0) - (priority[a.severity] || 0);
    });

    // If no incident selected or selected is resolved, auto-select first in queue
    if (!AppState.selectedIncidentId || !sortedQueue.find(i => i.id === AppState.selectedIncidentId)) {
      AppState.selectedIncidentId = sortedQueue[0].id;
    }

    sortedQueue.forEach(inc => {
      const isSelected = inc.id === AppState.selectedIncidentId;
      const isCritical = inc.severity === 'Critical';

      const item = document.createElement('div');
      item.className = `queue-item ${isSelected ? 'active' : ''} ${isCritical ? 'queue-critical' : ''}`;
      item.setAttribute('data-id', inc.id);
      item.innerHTML = `
        <div class="queue-top-row">
          <span class="queue-id">${escapeHtml(inc.id)}</span>
          <span class="badge ${getSeverityBadgeClass(inc.severity)}">${escapeHtml(inc.severity)}</span>
        </div>
        <div class="queue-title">${escapeHtml(inc.type)}</div>
        <div class="queue-loc">
          <i class="fa-solid fa-location-dot"></i>
          <span>${escapeHtml(inc.location.length > 28 ? inc.location.slice(0, 28) + '...' : inc.location)}</span>
        </div>
        <div class="queue-top-row mt-1">
          <span class="badge ${getStatusBadgeClass(inc.status)}">${escapeHtml(inc.status)}</span>
          <span class="text-xs text-muted">${escapeHtml(inc.reportedAt.split(' ')[1] || inc.reportedAt)}</span>
        </div>
      `;

      item.onclick = () => {
        AppState.selectedIncidentId = inc.id;
        renderDispatchCenter();
      };

      queueList.appendChild(item);
    });

    // Populate Console Workspace for Selected Incident
    populateDispatchWorkspace();
  }

  function populateDispatchWorkspace() {
    const emptyState = document.getElementById('dispatch-empty-state');
    const consoleBox = document.getElementById('dispatch-console');
    const incident = AppState.incidents.find(i => i.id === AppState.selectedIncidentId);

    if (!incident) {
      emptyState.classList.remove('hidden');
      consoleBox.classList.add('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    consoleBox.classList.remove('hidden');

    // 1. Populate Incident Header Banner
    const sevBadge = document.getElementById('disp-sev-badge');
    sevBadge.className = `badge ${getSeverityBadgeClass(incident.severity)}`;
    sevBadge.textContent = incident.severity.toUpperCase();

    document.getElementById('disp-id-badge').textContent = incident.id;
    document.getElementById('disp-time-badge').innerHTML = `<i class="fa-regular fa-clock"></i> ${escapeHtml(incident.reportedAt)}`;
    document.getElementById('disp-type-title').textContent = incident.type;
    document.getElementById('disp-location-text').textContent = `${incident.location} (${incident.area || 'Metro Sector'})`;
    document.getElementById('disp-desc-text').textContent = incident.description;
    document.getElementById('disp-reporter-name').textContent = incident.reporterName;
    document.getElementById('disp-reporter-phone').innerHTML = `<i class="fa-solid fa-phone"></i> ${escapeHtml(incident.contactNumber)}`;

    // 2. Update Status Stepper
    updateWorkflowStepper(incident.status);

    // 3. Populate Available Vehicles Dropdown
    const vehSelect = document.getElementById('disp-select-vehicle');
    vehSelect.innerHTML = '<option value="">-- Choose Fire Vehicle --</option>';

    AppState.vehicles.forEach(v => {
      // Show if available OR currently assigned to this incident
      const isCurrent = (incident.assignedVehicleId === v.id);
      if (v.status === 'Available' || isCurrent) {
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = `${v.name} [${v.type}] - Bay: ${v.location} ${isCurrent ? '(Currently Assigned)' : ''}`;
        if (isCurrent) opt.selected = true;
        vehSelect.appendChild(opt);
      }
    });

    updateVehiclePreviewBadge(vehSelect.value);
    vehSelect.onchange = () => updateVehiclePreviewBadge(vehSelect.value);

    // 4. Populate Available Crew Checkboxes
    const crewList = document.getElementById('disp-crew-checklist');
    crewList.innerHTML = '';

    const eligibleCrew = AppState.crew.filter(c => {
      const isAssignedToThis = (incident.assignedCrewIds || []).includes(c.id);
      return c.status === 'Available' || isAssignedToThis;
    });

    if (eligibleCrew.length === 0) {
      crewList.innerHTML = '<p class="text-danger text-xs p-2"><i class="fa-solid fa-triangle-exclamation"></i> No crew members currently available on duty!</p>';
    } else {
      eligibleCrew.forEach(c => {
        const isAssigned = (incident.assignedCrewIds || []).includes(c.id);
        const row = document.createElement('label');
        row.className = 'crew-checkbox-row';
        row.innerHTML = `
          <input type="checkbox" name="disp-crew" value="${c.id}" ${isAssigned ? 'checked' : ''}>
          <div>
            <strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.designation)})
            <span class="text-xs text-muted">&bull; ${escapeHtml(c.team)} &bull; ${escapeHtml(c.phone)}</span>
          </div>
        `;
        crewList.appendChild(row);
      });
    }

    // 5. Update Action Bar Indicator & Buttons
    const statusTag = document.getElementById('disp-current-status-tag');
    statusTag.className = `badge ${getStatusBadgeClass(incident.status)}`;
    statusTag.textContent = incident.status;

    bindDispatchWorkflowButtons(incident);
  }

  function updateVehiclePreviewBadge(selectedVehId) {
    const previewEl = document.getElementById('disp-selected-vehicle-preview');
    if (!previewEl) return;

    if (!selectedVehId) {
      previewEl.innerHTML = '<i class="fa-solid fa-circle-info"></i> No vehicle selected for dispatch.';
      return;
    }

    const veh = AppState.vehicles.find(v => v.id === selectedVehId);
    if (!veh) return;

    previewEl.innerHTML = `
      <strong>${escapeHtml(veh.name)}</strong> &bull; Plate: ${escapeHtml(veh.regNumber)} &bull; Water: ${escapeHtml(veh.waterCapacity || 'N/A')} &bull; Fuel: ${escapeHtml(veh.fuelLevel || '100%')}
    `;
  }

  function updateWorkflowStepper(currentStatus) {
    const steps = ['Reported', 'Under Review', 'Resources Assigned', 'Dispatched', 'On Scene', 'Resolved'];
    const currentIndex = steps.indexOf(currentStatus);

    const stepElements = document.querySelectorAll('.step-item');
    const stepLines = document.querySelectorAll('.step-line');

    stepElements.forEach((el, index) => {
      el.classList.remove('step-active', 'step-completed');
      if (index < currentIndex) {
        el.classList.add('step-completed');
      } else if (index === currentIndex) {
        el.classList.add('step-active');
      }
    });

    stepLines.forEach((line, index) => {
      line.classList.remove('step-line-filled');
      if (index < currentIndex) {
        line.classList.add('step-line-filled');
      }
    });
  }

  function bindDispatchWorkflowButtons(incident) {
    const btnReview = document.getElementById('btn-disp-review');
    const btnAssign = document.getElementById('btn-disp-assign');
    const btnOnScene = document.getElementById('btn-disp-onscene');
    const btnResolve = document.getElementById('btn-disp-resolve');

    // 1. Mark Under Review
    btnReview.onclick = () => {
      incident.status = 'Under Review';
      AppState.saveToStorage();
      AppState.addLog(`Incident ${incident.id} marked UNDER REVIEW by Dispatch.`, 'info');
      showToast(`Incident ${incident.id} status changed to Under Review.`, 'info');
      renderDispatchCenter();
      updateBadges();
    };

    // 2. Assign Resources & Dispatch
    btnAssign.onclick = () => {
      const selectedVehId = document.getElementById('disp-select-vehicle').value;
      const checkedCrewEls = document.querySelectorAll('input[name="disp-crew"]:checked');
      const selectedCrewIds = Array.from(checkedCrewEls).map(el => el.value);

      if (!selectedVehId) {
        showToast('Please select a fire vehicle before dispatching!', 'warning');
        return;
      }
      if (selectedCrewIds.length === 0) {
        showToast('Please select at least one crew member!', 'warning');
        return;
      }

      // 1. Free any previously assigned vehicle if changed
      if (incident.assignedVehicleId && incident.assignedVehicleId !== selectedVehId) {
        const oldVeh = AppState.vehicles.find(v => v.id === incident.assignedVehicleId);
        if (oldVeh) {
          oldVeh.status = 'Available';
          oldVeh.location = 'Station Bay';
        }
      }

      // 2. Free any previously assigned crew members who were unchecked
      (incident.assignedCrewIds || []).forEach(oldCrewId => {
        if (!selectedCrewIds.includes(oldCrewId)) {
          const oldMember = AppState.crew.find(c => c.id === oldCrewId);
          if (oldMember) {
            oldMember.status = 'Available';
            oldMember.assignedIncident = null;
          }
        }
      });

      // 3. Mark new vehicle as Dispatched
      const newVeh = AppState.vehicles.find(v => v.id === selectedVehId);
      if (newVeh) {
        newVeh.status = 'Dispatched';
        newVeh.location = incident.location;
        incident.assignedVehicleId = newVeh.id;
        incident.assignedVehicleName = newVeh.name;
      }

      // 4. Mark new crew members as Dispatched
      incident.assignedCrewIds = selectedCrewIds;
      incident.assignedCrewNames = [];
      selectedCrewIds.forEach(crewId => {
        const member = AppState.crew.find(c => c.id === crewId);
        if (member) {
          member.status = 'Dispatched';
          member.assignedIncident = incident.id;
          incident.assignedCrewNames.push(`${member.name} (${member.designation})`);
        }
      });

      // 5. Update Incident Status
      incident.status = 'Dispatched';
      AppState.saveToStorage();

      playSoundDispatch();
      AppState.addLog(`DISPATCHED: ${incident.assignedVehicleName} dispatched to ${incident.id}.`, 'dispatch');
      showToast(`${incident.assignedVehicleName} dispatched to ${incident.location}!`, 'danger');

      renderDispatchCenter();
      updateBadges();
    };

    // 3. Mark Unit On Scene
    btnOnScene.onclick = () => {
      incident.status = 'On Scene';
      AppState.saveToStorage();
      AppState.addLog(`ARRIVAL CONFIRMED: Unit for ${incident.id} is now ON SCENE at ${incident.location}.`, 'info');
      showToast(`Incident ${incident.id} updated: Response Unit is ON SCENE.`, 'info');
      renderDispatchCenter();
      updateBadges();
    };

    // 4. Mark Resolved & Free Resources
    btnResolve.onclick = () => {
      openResolveModal(incident.id);
    };
  }

  function openResolveModal(incidentId) {
    const modal = document.getElementById('modal-resolve');
    document.getElementById('resolve-target-id').textContent = incidentId;
    document.getElementById('resolve-notes-input').value = '';
    modal.classList.add('active');

    document.getElementById('btn-confirm-resolve').onclick = () => {
      const notes = document.getElementById('resolve-notes-input').value.trim();
      if (!notes) {
        showToast('Please provide an after-action summary / resolution note.', 'warning');
        return;
      }

      const incident = AppState.incidents.find(i => i.id === incidentId);
      if (incident) {
        incident.status = 'Resolved';
        incident.resolvedAt = formatCurrentDateTime();
        incident.resolutionNotes = notes;

        // Automatically free assigned vehicle back to Available
        if (incident.assignedVehicleId) {
          const veh = AppState.vehicles.find(v => v.id === incident.assignedVehicleId);
          if (veh) {
            veh.status = 'Available';
            veh.location = 'Station 42 - Bay Ready';
          }
        }

        // Automatically free assigned crew back to Available
        (incident.assignedCrewIds || []).forEach(cid => {
          const c = AppState.crew.find(mem => mem.id === cid);
          if (c) {
            c.status = 'Available';
            c.assignedIncident = null;
          }
        });

        AppState.saveToStorage();
        playSoundSuccess();
        AppState.addLog(`INCIDENT RESOLVED: ${incident.id} closed. All resources returned to available readiness.`, 'success');
        showToast(`Incident ${incident.id} marked RESOLVED! Resources returned to service.`, 'success');
      }

      modal.classList.remove('active');
      renderDispatchCenter();
      updateBadges();
    };
  }

  // --------------------------------------------------------------------------
  // 15. INCIDENT HISTORY MODULE
  // --------------------------------------------------------------------------
  function renderIncidentHistoryTable() {
    const tbody = document.getElementById('tbody-history');
    if (!tbody) return;

    const searchTerm = (document.getElementById('filter-history-search').value || '').toLowerCase();
    const fromDate = document.getElementById('filter-history-from').value;
    const toDate = document.getElementById('filter-history-to').value;
    const sevFilter = document.getElementById('filter-history-severity').value;

    const resolvedIncidents = AppState.incidents.filter(inc => {
      if (inc.status !== 'Resolved') return false;

      const matchSearch = inc.id.toLowerCase().includes(searchTerm) ||
                          inc.location.toLowerCase().includes(searchTerm) ||
                          inc.type.toLowerCase().includes(searchTerm) ||
                          (inc.resolutionNotes || '').toLowerCase().includes(searchTerm);

      const matchSev = (sevFilter === 'ALL' || inc.severity === sevFilter);

      let matchDate = true;
      if (fromDate) {
        const incDate = inc.reportedAt.split(' ')[0];
        if (incDate < fromDate) matchDate = false;
      }
      if (toDate) {
        const incDate = inc.reportedAt.split(' ')[0];
        if (incDate > toDate) matchDate = false;
      }

      return matchSearch && matchSev && matchDate;
    });

    tbody.innerHTML = '';
    const countInfo = document.getElementById('history-count-info');
    if (countInfo) countInfo.textContent = `Showing ${resolvedIncidents.length} resolved records in permanent archive`;

    if (resolvedIncidents.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="10" class="table-empty-state">
            <i class="fa-solid fa-box-archive"></i>
            <h4>No Archived Incidents Found</h4>
            <p class="text-muted">No completed incidents match the specified date range and filters.</p>
          </td>
        </tr>
      `;
      return;
    }

    resolvedIncidents.forEach(inc => {
      const tr = document.createElement('tr');
      const crewStr = (inc.assignedCrewNames && inc.assignedCrewNames.length > 0)
        ? inc.assignedCrewNames.map(c => c.split(' ')[0]).join(', ')
        : 'None';

      tr.innerHTML = `
        <td class="table-id-cell">${escapeHtml(inc.id)}</td>
        <td><strong>${escapeHtml(inc.type)}</strong></td>
        <td>${escapeHtml(inc.location)}</td>
        <td><span class="badge ${getSeverityBadgeClass(inc.severity)}">${escapeHtml(inc.severity)}</span></td>
        <td class="text-xs">${escapeHtml(inc.assignedVehicleName || 'N/A')}</td>
        <td class="text-xs">${escapeHtml(crewStr)}</td>
        <td class="text-xs">${escapeHtml(inc.reportedAt)}</td>
        <td class="text-xs">${escapeHtml(inc.resolvedAt || 'N/A')}</td>
        <td><span class="badge badge-status-resolved">RESOLVED</span></td>
        <td class="text-right">
          <button class="btn btn-outline-primary btn-xs" data-action="print-report" data-id="${inc.id}">
            <i class="fa-solid fa-file-contract"></i> Full Report
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll('[data-action="print-report"]').forEach(btn => {
      btn.onclick = (e) => openIncidentReportSheet(e.currentTarget.getAttribute('data-id'));
    });
  }

  function exportHistoryToCSV() {
    const resolved = AppState.incidents.filter(i => i.status === 'Resolved');
    if (resolved.length === 0) {
      showToast('No resolved records available to export.', 'warning');
      return;
    }

    const headers = ['IncidentID', 'Type', 'Severity', 'Location', 'Area', 'ReportedAt', 'ResolvedAt', 'Vehicle', 'Crew', 'Notes'];
    const rows = resolved.map(inc => [
      `"${inc.id}"`,
      `"${inc.type}"`,
      `"${inc.severity}"`,
      `"${inc.location.replace(/"/g, '""')}"`,
      `"${(inc.area || '').replace(/"/g, '""')}"`,
      `"${inc.reportedAt}"`,
      `"${inc.resolvedAt || ''}"`,
      `"${inc.assignedVehicleName || ''}"`,
      `"${(inc.assignedCrewNames || []).join('; ')}"`,
      `"${(inc.resolutionNotes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FireStation_Incident_History_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Incident History CSV generated and downloaded.', 'success');
  }

  function openIncidentReportSheet(incidentId) {
    const inc = AppState.incidents.find(i => i.id === incidentId);
    if (!inc) return;

    const modal = document.getElementById('modal-report-print');
    const sheetContainer = document.getElementById('printable-incident-sheet');

    const settings = AppState.settings;

    sheetContainer.innerHTML = `
      <div class="sheet-header">
        <div class="sheet-title-group">
          <h2>${escapeHtml(settings.stationName.toUpperCase())}</h2>
          <div class="sheet-subtitle">${escapeHtml(settings.stationLocation)} &bull; TEL: ${escapeHtml(settings.stationPhone)}</div>
        </div>
        <div class="text-right">
          <div style="font-family:var(--font-mono);font-size:1.1rem;font-weight:800;">RECORD #${escapeHtml(inc.id)}</div>
          <div style="font-size:0.75rem;color:#555;">STATUS: OFFICIAL ARCHIVE</div>
        </div>
      </div>

      <div class="sheet-section">
        <div class="sheet-section-title">INCIDENT IDENTIFICATION & CLASSIFICATION</div>
        <div class="sheet-grid">
          <div><strong>Incident Type:</strong> ${escapeHtml(inc.type)}</div>
          <div><strong>Severity Assessment:</strong> ${escapeHtml(inc.severity.toUpperCase())}</div>
          <div><strong>Incident Location:</strong> ${escapeHtml(inc.location)}</div>
          <div><strong>Sector Zone:</strong> ${escapeHtml(inc.area || 'Metro Area')}</div>
          <div><strong>Reported Date & Time:</strong> ${escapeHtml(inc.reportedAt)}</div>
          <div><strong>Resolution Date & Time:</strong> ${escapeHtml(inc.resolvedAt || 'Completed')}</div>
        </div>
      </div>

      <div class="sheet-section">
        <div class="sheet-section-title">CALLER & INTAKE INFORMATION</div>
        <div class="sheet-grid">
          <div><strong>Caller / Reporter Name:</strong> ${escapeHtml(inc.reporterName)}</div>
          <div><strong>Contact Telephone:</strong> ${escapeHtml(inc.contactNumber)}</div>
          <div style="grid-column: 1 / -1;"><strong>Initial Observations:</strong> ${escapeHtml(inc.description)}</div>
        </div>
      </div>

      <div class="sheet-section">
        <div class="sheet-section-title">ASSIGNED RESOURCES</div>
        <div class="sheet-grid">
          <div><strong>Assigned Fire Vehicle:</strong> ${escapeHtml(inc.assignedVehicleName || 'None Assigned')}</div>
          <div><strong>Assigned Crew:</strong> ${(inc.assignedCrewNames && inc.assignedCrewNames.length > 0) ? inc.assignedCrewNames.join(', ') : 'None'}</div>
        </div>
      </div>

      <div class="sheet-section">
        <div class="sheet-section-title">AFTER-ACTION SUMMARY & RESOLUTION NOTES</div>
        <div class="detail-desc-box" style="margin-top:0.5rem;background:#F9F9F9;border:1px solid #DDD;padding:0.8rem;">
          ${escapeHtml(inc.resolutionNotes || 'No specific after-action notes provided. Incident contained and resolved under standard operating procedures.')}
        </div>
      </div>

      <div class="sheet-signatures">
        <div class="sig-box">
          <div>${escapeHtml(settings.adminName)}</div>
          <div>Fire Chief / Administrator</div>
        </div>
        <div class="sig-box">
          <div>${escapeHtml(settings.shiftOfficer)}</div>
          <div>Shift Duty Commander</div>
        </div>
      </div>
    `;

    modal.classList.add('active');

    document.getElementById('btn-trigger-print').onclick = () => {
      window.print();
    };
  }

  // --------------------------------------------------------------------------
  // 16. REPORTS & ANALYTICS MODULE
  // --------------------------------------------------------------------------
  function renderAnalyticsView() {
    if (typeof Chart === 'undefined') return;

    const totalIncidents = AppState.incidents.length;
    const resolvedCount = AppState.incidents.filter(i => i.status === 'Resolved').length;
    const activeCount = totalIncidents - resolvedCount;
    const resRate = totalIncidents > 0 ? Math.round((resolvedCount / totalIncidents) * 100) : 100;

    const totalVehicles = AppState.vehicles.length;
    const dispatchedVehicles = AppState.vehicles.filter(v => v.status === 'Dispatched').length;
    const fleetUtil = totalVehicles > 0 ? Math.round((dispatchedVehicles / totalVehicles) * 100) : 0;

    document.getElementById('analytics-total-calls').textContent = totalIncidents;
    document.getElementById('analytics-resolution-rate').textContent = `${resRate}%`;
    document.getElementById('analytics-fleet-util').textContent = `${fleetUtil}%`;

    // 1. Chart: Severity Breakdown
    const sevCanvas = document.getElementById('analyticsSeverityChart');
    if (sevCanvas) {
      if (AppState.charts.analyticsSeverity) AppState.charts.analyticsSeverity.destroy();
      const sevCounts = { Critical: 0, High: 0, Medium: 0, Low: 0 };
      AppState.incidents.forEach(i => { if (sevCounts[i.severity] !== undefined) sevCounts[i.severity]++; });

      AppState.charts.analyticsSeverity = new Chart(sevCanvas.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Critical', 'High', 'Medium', 'Low'],
          datasets: [{
            data: [sevCounts.Critical, sevCounts.High, sevCounts.Medium, sevCounts.Low],
            backgroundColor: ['#DC2626', '#EA580C', '#D97706', '#16A34A'],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
    }

    // 2. Chart: Incident Types Distribution
    const typeCanvas = document.getElementById('analyticsTypeChart');
    if (typeCanvas) {
      if (AppState.charts.analyticsType) AppState.charts.analyticsType.destroy();
      const typeCounts = {};
      AppState.incidents.forEach(i => {
        typeCounts[i.type] = (typeCounts[i.type] || 0) + 1;
      });

      AppState.charts.analyticsType = new Chart(typeCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: Object.keys(typeCounts),
          datasets: [{
            label: 'Total Incidents',
            data: Object.values(typeCounts),
            backgroundColor: '#FF8C42',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { precision: 0 } },
            x: { ticks: { font: { size: 10 } } }
          }
        }
      });
    }

    // 3. Chart: Status Ratio
    const statusCanvas = document.getElementById('analyticsStatusChart');
    if (statusCanvas) {
      if (AppState.charts.analyticsStatus) AppState.charts.analyticsStatus.destroy();
      AppState.charts.analyticsStatus = new Chart(statusCanvas.getContext('2d'), {
        type: 'pie',
        data: {
          labels: ['Resolved Incidents', 'Active Emergencies'],
          datasets: [{
            data: [resolvedCount, activeCount],
            backgroundColor: ['#16A34A', '#E63946'],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } }
        }
      });
    }

    // 4. Chart: Fleet Status
    const fleetCanvas = document.getElementById('analyticsFleetChart');
    if (fleetCanvas) {
      if (AppState.charts.analyticsFleet) AppState.charts.analyticsFleet.destroy();
      const availableCount = AppState.vehicles.filter(v => v.status === 'Available').length;
      const maintenanceCount = AppState.vehicles.filter(v => v.status === 'Maintenance').length;

      AppState.charts.analyticsFleet = new Chart(fleetCanvas.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Available at Bay', 'Dispatched to Emergency', 'Maintenance'],
          datasets: [{
            data: [availableCount, dispatchedVehicles, maintenanceCount],
            backgroundColor: ['#16A34A', '#DC2626', '#D97706'],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          cutout: '60%'
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 17. SETTINGS & DATA CONTROLS
  // --------------------------------------------------------------------------
  function populateSettingsForm() {
    const s = AppState.settings;
    document.getElementById('cfg-station-name').value = s.stationName || '';
    document.getElementById('cfg-station-code').value = s.stationCode || '';
    document.getElementById('cfg-station-loc').value = s.stationLocation || '';
    document.getElementById('cfg-station-phone').value = s.stationPhone || '';
    document.getElementById('cfg-admin-name').value = s.adminName || '';
    document.getElementById('cfg-shift-officer').value = s.shiftOfficer || '';
  }

  function handleSettingsSave(e) {
    e.preventDefault();
    AppState.settings.stationName = document.getElementById('cfg-station-name').value.trim();
    AppState.settings.stationCode = document.getElementById('cfg-station-code').value.trim();
    AppState.settings.stationLocation = document.getElementById('cfg-station-loc').value.trim();
    AppState.settings.stationPhone = document.getElementById('cfg-station-phone').value.trim();
    AppState.settings.adminName = document.getElementById('cfg-admin-name').value.trim();
    AppState.settings.shiftOfficer = document.getElementById('cfg-shift-officer').value.trim();

    AppState.saveToStorage();
    syncBranding();
    showToast('Fire Station profile and station configuration updated.', 'success');
  }

  function syncBranding() {
    const s = AppState.settings;
    const sideTag = document.getElementById('sidebar-station-tag');
    const sideAdmin = document.getElementById('sidebar-admin-name');
    const topStation = document.getElementById('topbar-station-name');

    if (sideTag) sideTag.textContent = `${s.stationCode || 'Station 42'} • Incident Management`;
    if (sideAdmin) sideAdmin.textContent = s.adminName || 'Chief Rajesh Sharma';
    if (topStation) topStation.textContent = s.stationCode || 'STATION 42';
  }

  function exportSystemJSON() {
    const fullBackup = {
      version: 'SIM-ENG-v2.6',
      exportedAt: new Date().toISOString(),
      incidents: AppState.incidents,
      vehicles: AppState.vehicles,
      crew: AppState.crew,
      settings: AppState.settings,
      logs: AppState.logs
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `FireStation_Backup_${Date.now()}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    document.body.removeChild(dlAnchor);
    showToast('System data backup exported successfully.', 'success');
  }

  function handleImportJSON(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (imported.incidents && imported.vehicles && imported.crew) {
          AppState.incidents = imported.incidents;
          AppState.vehicles = imported.vehicles;
          AppState.crew = imported.crew;
          if (imported.settings) AppState.settings = imported.settings;
          if (imported.logs) AppState.logs = imported.logs;
          AppState.saveToStorage();
          syncBranding();
          updateBadges();
          showToast('System data backup imported successfully!', 'success');
          switchView('dashboard');
        } else {
          showToast('Invalid backup file structure: missing core tables.', 'danger');
        }
      } catch (err) {
        showToast('Error parsing JSON backup file.', 'danger');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  // --------------------------------------------------------------------------
  // 18. MODAL CONTROLS & DIALOGS
  // --------------------------------------------------------------------------
  function openViewIncidentModal(incidentId) {
    const inc = AppState.incidents.find(i => i.id === incidentId);
    if (!inc) return;

    const modal = document.getElementById('modal-view-incident');
    const badge = document.getElementById('modal-view-badge');
    badge.className = `badge ${getSeverityBadgeClass(inc.severity)}`;
    badge.textContent = inc.severity;

    document.getElementById('modal-view-title').textContent = `Incident: ${inc.id} - ${inc.type}`;

    const body = document.getElementById('modal-view-body');
    const crewText = (inc.assignedCrewNames && inc.assignedCrewNames.length > 0)
      ? inc.assignedCrewNames.join(', ')
      : 'No crew assigned';

    body.innerHTML = `
      <div class="detail-meta-grid">
        <div class="detail-meta-item">
          <div class="detail-label">Location</div>
          <div class="detail-val">${escapeHtml(inc.location)}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-label">Sector Zone</div>
          <div class="detail-val">${escapeHtml(inc.area || 'Metro Sector')}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-label">Reported Timestamp</div>
          <div class="detail-val">${escapeHtml(inc.reportedAt)}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-label">Workflow Status</div>
          <div class="detail-val"><span class="badge ${getStatusBadgeClass(inc.status)}">${escapeHtml(inc.status)}</span></div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-label">Assigned Vehicle</div>
          <div class="detail-val">${escapeHtml(inc.assignedVehicleName || 'Unassigned')}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-label">Assigned Response Crew</div>
          <div class="detail-val">${escapeHtml(crewText)}</div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Incident Description & Caller Observations</label>
        <div class="detail-desc-box">${escapeHtml(inc.description)}</div>
      </div>

      <div class="detail-meta-grid">
        <div class="detail-meta-item">
          <div class="detail-label">Caller Name</div>
          <div class="detail-val">${escapeHtml(inc.reporterName)}</div>
        </div>
        <div class="detail-meta-item">
          <div class="detail-label">Contact Phone</div>
          <div class="detail-val"><i class="fa-solid fa-phone"></i> ${escapeHtml(inc.contactNumber)}</div>
        </div>
      </div>

      ${inc.status === 'Resolved' ? `
        <div class="form-group">
          <label class="form-label text-success"><i class="fa-solid fa-circle-check"></i> Resolution Summary (${escapeHtml(inc.resolvedAt || 'Completed')})</label>
          <div class="detail-desc-box">${escapeHtml(inc.resolutionNotes || 'Incident contained.')}</div>
        </div>
      ` : ''}
    `;

    const dispatchBtn = document.getElementById('modal-view-dispatch-btn');
    if (inc.status === 'Resolved') {
      dispatchBtn.style.display = 'none';
    } else {
      dispatchBtn.style.display = 'inline-flex';
      dispatchBtn.onclick = () => {
        modal.classList.remove('active');
        AppState.selectedIncidentId = inc.id;
        switchView('dispatch-center');
      };
    }

    modal.classList.add('active');
  }

  function openEditIncidentModal(incidentId) {
    const inc = AppState.incidents.find(i => i.id === incidentId);
    if (!inc) return;

    document.getElementById('edit-inc-id').value = inc.id;
    document.getElementById('edit-inc-id-display').value = inc.id;
    document.getElementById('edit-inc-type').value = inc.type;
    document.getElementById('edit-inc-severity').value = inc.severity;
    document.getElementById('edit-inc-location').value = inc.location;
    document.getElementById('edit-inc-status').value = inc.status;
    document.getElementById('edit-inc-desc').value = inc.description;

    document.getElementById('modal-edit-incident').classList.add('active');
  }

  function handleEditIncidentSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('edit-inc-id').value;
    const inc = AppState.incidents.find(i => i.id === id);
    if (!inc) return;

    const oldStatus = inc.status;
    const newStatus = document.getElementById('edit-inc-status').value;

    inc.type = document.getElementById('edit-inc-type').value;
    inc.severity = document.getElementById('edit-inc-severity').value;
    inc.location = document.getElementById('edit-inc-location').value.trim();
    inc.description = document.getElementById('edit-inc-desc').value.trim();
    inc.status = newStatus;

    // If transitioned directly to Resolved, release assigned resources
    if (newStatus === 'Resolved' && oldStatus !== 'Resolved') {
      inc.resolvedAt = formatCurrentDateTime();
      if (!inc.resolutionNotes) inc.resolutionNotes = 'Marked resolved in incident management.';

      if (inc.assignedVehicleId) {
        const veh = AppState.vehicles.find(v => v.id === inc.assignedVehicleId);
        if (veh) { veh.status = 'Available'; veh.location = 'Station Bay'; }
      }
      (inc.assignedCrewIds || []).forEach(cid => {
        const c = AppState.crew.find(mem => mem.id === cid);
        if (c) { c.status = 'Available'; c.assignedIncident = null; }
      });
    }

    AppState.saveToStorage();
    document.getElementById('modal-edit-incident').classList.remove('active');
    showToast(`Incident ${id} updated successfully.`, 'info');
    renderIncidentsTable();
    updateBadges();
  }

  function confirmDeleteIncident(incidentId) {
    openConfirmModal(`Are you sure you want to permanently delete incident ${incidentId}?`, () => {
      const inc = AppState.incidents.find(i => i.id === incidentId);
      if (inc && inc.status !== 'Resolved') {
        // Free assets
        if (inc.assignedVehicleId) {
          const veh = AppState.vehicles.find(v => v.id === inc.assignedVehicleId);
          if (veh) { veh.status = 'Available'; veh.location = 'Station Bay'; }
        }
        (inc.assignedCrewIds || []).forEach(cid => {
          const c = AppState.crew.find(mem => mem.id === cid);
          if (c) { c.status = 'Available'; c.assignedIncident = null; }
        });
      }

      AppState.incidents = AppState.incidents.filter(i => i.id !== incidentId);
      AppState.saveToStorage();
      showToast(`Incident ${incidentId} deleted.`, 'info');
      renderIncidentsTable();
      updateBadges();
    });
  }

  // Vehicle Modal
  function openAddVehicleModal() {
    const modal = document.getElementById('modal-vehicle');
    document.getElementById('modal-vehicle-title').textContent = 'Add Fire Department Vehicle';
    document.getElementById('veh-mode').value = 'add';
    document.getElementById('veh-id-input').value = generateVehicleId();
    document.getElementById('veh-name-input').value = '';
    document.getElementById('veh-type-input').value = 'Fire Engine';
    document.getElementById('veh-reg-input').value = 'DL 01 FE ' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('veh-status-input').value = 'Available';
    document.getElementById('veh-location-input').value = 'Bay 1 - Central Fire Station';
    document.getElementById('veh-water-input').value = '2,500 L (100%)';
    document.getElementById('veh-fuel-input').value = '100%';

    modal.classList.add('active');
  }

  function openEditVehicleModal(vehId) {
    const veh = AppState.vehicles.find(v => v.id === vehId);
    if (!veh) return;

    const modal = document.getElementById('modal-vehicle');
    document.getElementById('modal-vehicle-title').textContent = `Edit Vehicle: ${veh.name}`;
    document.getElementById('veh-mode').value = 'edit';
    document.getElementById('veh-target-id').value = veh.id;
    document.getElementById('veh-id-input').value = veh.id;
    document.getElementById('veh-name-input').value = veh.name;
    document.getElementById('veh-type-input').value = veh.type;
    document.getElementById('veh-reg-input').value = veh.regNumber;
    document.getElementById('veh-status-input').value = veh.status;
    document.getElementById('veh-location-input').value = veh.location;
    document.getElementById('veh-water-input').value = veh.waterCapacity;
    document.getElementById('veh-fuel-input').value = veh.fuelLevel;

    modal.classList.add('active');
  }

  function handleVehicleSubmit(e) {
    e.preventDefault();
    const mode = document.getElementById('veh-mode').value;
    const id = document.getElementById('veh-id-input').value.trim();
    const name = document.getElementById('veh-name-input').value.trim();
    const type = document.getElementById('veh-type-input').value;
    const reg = document.getElementById('veh-reg-input').value.trim();
    const status = document.getElementById('veh-status-input').value;
    const location = document.getElementById('veh-location-input').value.trim();
    const water = document.getElementById('veh-water-input').value.trim();
    const fuel = document.getElementById('veh-fuel-input').value.trim();

    if (mode === 'add') {
      if (AppState.vehicles.some(v => v.id === id)) {
        showToast(`Vehicle ID ${id} already exists!`, 'warning');
        return;
      }
      AppState.vehicles.push({
        id, name, type, regNumber: reg, status, location, waterCapacity: water, fuelLevel: fuel
      });
      showToast(`Vehicle ${name} added to fleet roster.`, 'success');
    } else {
      const targetId = document.getElementById('veh-target-id').value;
      const veh = AppState.vehicles.find(v => v.id === targetId);
      if (veh) {
        veh.name = name;
        veh.type = type;
        veh.regNumber = reg;
        veh.status = status;
        veh.location = location;
        veh.waterCapacity = water;
        veh.fuelLevel = fuel;
      }
      showToast(`Vehicle ${name} updated.`, 'info');
    }

    AppState.saveToStorage();
    document.getElementById('modal-vehicle').classList.remove('active');
    renderVehiclesGrid();
    updateBadges();
  }

  // Crew Modal
  function openAddCrewModal() {
    const modal = document.getElementById('modal-crew');
    document.getElementById('modal-crew-title').textContent = 'Add Firefighter';
    document.getElementById('crew-mode').value = 'add';
    document.getElementById('crew-id-input').value = generateCrewId();
    document.getElementById('crew-name-input').value = '';
    document.getElementById('crew-designation-input').value = 'Firefighter';
    document.getElementById('crew-phone-input').value = '+91 98' + Math.floor(10000000 + Math.random() * 90000000);
    document.getElementById('crew-team-input').value = 'Shift A (Morning)';
    document.getElementById('crew-status-input').value = 'Available';

    modal.classList.add('active');
  }

  function openEditCrewModal(crewId) {
    const mem = AppState.crew.find(c => c.id === crewId);
    if (!mem) return;

    const modal = document.getElementById('modal-crew');
    document.getElementById('modal-crew-title').textContent = `Edit Crew Member: ${mem.name}`;
    document.getElementById('crew-mode').value = 'edit';
    document.getElementById('crew-target-id').value = mem.id;
    document.getElementById('crew-id-input').value = mem.id;
    document.getElementById('crew-name-input').value = mem.name;
    document.getElementById('crew-designation-input').value = mem.designation;
    document.getElementById('crew-phone-input').value = mem.phone;
    document.getElementById('crew-team-input').value = mem.team;
    document.getElementById('crew-status-input').value = mem.status;

    modal.classList.add('active');
  }

  function handleCrewSubmit(e) {
    e.preventDefault();
    const mode = document.getElementById('crew-mode').value;
    const id = document.getElementById('crew-id-input').value.trim();
    const name = document.getElementById('crew-name-input').value.trim();
    const designation = document.getElementById('crew-designation-input').value;
    const phone = document.getElementById('crew-phone-input').value.trim();
    const team = document.getElementById('crew-team-input').value;
    const status = document.getElementById('crew-status-input').value;

    if (mode === 'add') {
      if (AppState.crew.some(c => c.id === id)) {
        showToast(`Employee ID ${id} already exists!`, 'warning');
        return;
      }
      AppState.crew.push({
        id, name, designation, phone, team, status, assignedIncident: null
      });
      showToast(`Crew member ${name} registered.`, 'success');
    } else {
      const targetId = document.getElementById('crew-target-id').value;
      const mem = AppState.crew.find(c => c.id === targetId);
      if (mem) {
        mem.name = name;
        mem.designation = designation;
        mem.phone = phone;
        mem.team = team;
        mem.status = status;
      }
      showToast(`Crew member ${name} updated.`, 'info');
    }

    AppState.saveToStorage();
    document.getElementById('modal-crew').classList.remove('active');
    renderCrewGrid();
    updateBadges();
  }

  // Confirmation Modal
  let confirmCallback = null;
  function openConfirmModal(message, onConfirm) {
    const modal = document.getElementById('modal-confirm');
    document.getElementById('modal-confirm-msg').textContent = message;
    confirmCallback = onConfirm;
    modal.classList.add('active');
  }

  // --------------------------------------------------------------------------
  // 19. EVENT LISTENERS INITIALIZATION
  // --------------------------------------------------------------------------
  function initEventListeners() {
    // 1. Navigation clicks
    document.querySelectorAll('[data-view]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetView = item.getAttribute('data-view');
        switchView(targetView);
      });
    });

    // 2. Mobile Sidebar toggle & backdrop
    const toggleBtn = document.getElementById('sidebar-toggle-btn');
    if (toggleBtn) toggleBtn.onclick = toggleMobileSidebar;

    const closeBtn = document.getElementById('sidebar-close-btn');
    if (closeBtn) closeBtn.onclick = closeMobileSidebar;

    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) backdrop.onclick = closeMobileSidebar;

    // 3. Audio Toggle
    const audioBtn = document.getElementById('audio-toggle-btn');
    const audioIcon = document.getElementById('audio-icon');
    if (audioBtn) {
      audioBtn.onclick = () => {
        AppState.audioMuted = !AppState.audioMuted;
        AppState.saveToStorage();
        if (AppState.audioMuted) {
          audioIcon.className = 'fa-solid fa-volume-xmark';
          showToast('Audio alerts muted.', 'info');
        } else {
          audioIcon.className = 'fa-solid fa-volume-high';
          showToast('Audio alerts enabled.', 'info');
          playSoundDispatch();
        }
      };
    }

    // 4. Quick Report Button in topbar
    const quickReportBtn = document.getElementById('quick-report-btn');
    if (quickReportBtn) {
      quickReportBtn.onclick = () => switchView('report-incident');
    }

    // 5. Intake Form Submit & Reset
    const reportForm = document.getElementById('incident-report-form');
    if (reportForm) reportForm.onsubmit = handleIncidentSubmit;

    const resetReportBtn = document.getElementById('btn-reset-report');
    if (resetReportBtn) {
      resetReportBtn.onclick = () => {
        setTimeout(prepareIntakeForm, 50);
      };
    }

    // 6. Manage Incidents Search & Filter Inputs
    ['filter-incident-search', 'filter-incident-severity', 'filter-incident-type', 'filter-incident-status'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderIncidentsTable);
        el.addEventListener('change', renderIncidentsTable);
      }
    });

    const resetIncFiltersBtn = document.getElementById('btn-reset-incident-filters');
    if (resetIncFiltersBtn) {
      resetIncFiltersBtn.onclick = () => {
        document.getElementById('filter-incident-search').value = '';
        document.getElementById('filter-incident-severity').value = 'ALL';
        document.getElementById('filter-incident-type').value = 'ALL';
        document.getElementById('filter-incident-status').value = 'ALL';
        renderIncidentsTable();
      };
    }

    const gotoReportBtn = document.getElementById('btn-goto-report');
    if (gotoReportBtn) gotoReportBtn.onclick = () => switchView('report-incident');

    // 7. Vehicle Filters & Add
    ['filter-vehicle-search', 'filter-vehicle-type', 'filter-vehicle-status'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderVehiclesGrid);
        el.addEventListener('change', renderVehiclesGrid);
      }
    });

    const addVehBtn = document.getElementById('btn-add-vehicle');
    if (addVehBtn) addVehBtn.onclick = openAddVehicleModal;

    const vehForm = document.getElementById('form-vehicle');
    if (vehForm) vehForm.onsubmit = handleVehicleSubmit;

    // 8. Crew Filters & Add
    ['filter-crew-search', 'filter-crew-designation', 'filter-crew-status'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderCrewGrid);
        el.addEventListener('change', renderCrewGrid);
      }
    });

    const addCrewBtn = document.getElementById('btn-add-crew');
    if (addCrewBtn) addCrewBtn.onclick = openAddCrewModal;

    const crewForm = document.getElementById('form-crew');
    if (crewForm) crewForm.onsubmit = handleCrewSubmit;

    // 9. Dispatch Center Queue search
    const queueSearchInput = document.getElementById('dispatch-queue-search');
    if (queueSearchInput) {
      queueSearchInput.addEventListener('input', renderDispatchCenter);
    }

    // 10. History Filters & CSV Export
    ['filter-history-search', 'filter-history-from', 'filter-history-to', 'filter-history-severity'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderIncidentHistoryTable);
        el.addEventListener('change', renderIncidentHistoryTable);
      }
    });

    const resetHistFiltersBtn = document.getElementById('btn-reset-history-filters');
    if (resetHistFiltersBtn) {
      resetHistFiltersBtn.onclick = () => {
        document.getElementById('filter-history-search').value = '';
        document.getElementById('filter-history-from').value = '';
        document.getElementById('filter-history-to').value = '';
        document.getElementById('filter-history-severity').value = 'ALL';
        renderIncidentHistoryTable();
      };
    }

    const exportCsvBtn = document.getElementById('btn-export-history-csv');
    if (exportCsvBtn) exportCsvBtn.onclick = exportHistoryToCSV;

    // 11. Analytics Print
    const printAnalyticsBtn = document.getElementById('btn-print-analytics');
    if (printAnalyticsBtn) {
      printAnalyticsBtn.onclick = () => window.print();
    }

    // 12. Settings Form & Demo Buttons
    const settingsForm = document.getElementById('station-settings-form');
    if (settingsForm) settingsForm.onsubmit = handleSettingsSave;

    const loadDemoBtn = document.getElementById('btn-load-demo-data');
    if (loadDemoBtn) {
      loadDemoBtn.onclick = () => {
        openConfirmModal('Reset to sample Indian fire service demo data (6 incidents, 6 vehicles, 9 crew members)?', () => {
          AppState.seedDemoData();
          syncBranding();
          updateBadges();
          showToast('Sample Indian demo data restored!', 'success');
          switchView('dashboard');
        });
      };
    }

    const exportJsonBtn = document.getElementById('btn-export-json');
    if (exportJsonBtn) exportJsonBtn.onclick = exportSystemJSON;

    const importJsonInput = document.getElementById('input-import-json');
    if (importJsonInput) importJsonInput.onchange = handleImportJSON;

    const clearIncidentsBtn = document.getElementById('btn-clear-incidents');
    if (clearIncidentsBtn) {
      clearIncidentsBtn.onclick = () => {
        openConfirmModal('Are you sure you want to clear ALL incident records? Fleet and crew rosters will remain intact.', () => {
          AppState.incidents = [];
          // Free all vehicles & crew
          AppState.vehicles.forEach(v => { v.status = 'Available'; v.location = 'Station Bay'; });
          AppState.crew.forEach(c => { c.status = 'Available'; c.assignedIncident = null; });
          AppState.saveToStorage();
          updateBadges();
          showToast('All incident records cleared.', 'info');
          switchView('dashboard');
        });
      };
    }

    const factoryResetBtn = document.getElementById('btn-factory-reset');
    if (factoryResetBtn) {
      factoryResetBtn.onclick = () => {
        openConfirmModal('FACTORY RESET: Erase all stored data and re-initialize the application?', () => {
          localStorage.clear();
          AppState.seedDemoData();
          syncBranding();
          updateBadges();
          showToast('Application reset to factory defaults.', 'success');
          switchView('dashboard');
        });
      };
    }

    // 13. Edit Incident Form Submit
    const editIncForm = document.getElementById('form-edit-incident');
    if (editIncForm) editIncForm.onsubmit = handleEditIncidentSubmit;

    // 14. Modals Close Handlers
    document.querySelectorAll('[data-close-modal]').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
      };
    });

    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    });

    // 15. Confirm Modal OK Button
    const confirmOkBtn = document.getElementById('modal-confirm-ok-btn');
    if (confirmOkBtn) {
      confirmOkBtn.onclick = () => {
        document.getElementById('modal-confirm').classList.remove('active');
        if (confirmCallback) confirmCallback();
      };
    }

    // 16. Keyboard Escape to close modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
        closeMobileSidebar();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 20. INITIALIZATION SEQUENCE
  // --------------------------------------------------------------------------
  function initApp() {
    AppState.loadFromStorage();
    initClock();
    syncBranding();
    initEventListeners();
    updateBadges();

    // Check if initial hash exists or default to dashboard
    const hash = window.location.hash.replace('#', '');
    if (hash && VIEW_TITLES[hash]) {
      switchView(hash);
    } else {
      switchView('dashboard');
    }

    // Update audio toggle icon state
    const audioIcon = document.getElementById('audio-icon');
    if (audioIcon && AppState.audioMuted) {
      audioIcon.className = 'fa-solid fa-volume-xmark';
    }

    console.log('%c Fire Station Incident Management System (SIM-ENG v2.6) Ready %c',
      'background: #E63946; color: #FFF; font-weight: bold; padding: 4px 8px; border-radius: 4px;',
      '');
  }

  // Launch once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();

