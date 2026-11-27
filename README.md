# Fire Station Incident Management System
### 1st Semester College Web Development Project (India)

A clean, modern, and fully functional **Fire Station Incident Management & Dispatch Control System** customized specifically for **India**. Built strictly with **HTML5, CSS3, and Vanilla JavaScript**, with persistent data stored in the browser's **`localStorage`**.

---

## 🇮🇳 India-Specific Configuration & Realism

- **Emergency Numbers**: Emergency Fire Helpline **101** and Emergency Response System **112**.
- **Headquarters**: Central Fire Station, Barakhamba Road, Connaught Place, New Delhi - 110001.
- **Officer in Charge**: Chief Fire Officer Rajesh Sharma | Shift Duty Commander: Inspector Vikram Singh.
- **Vehicle Registration Plates**: Official Indian RTO format (e.g., `DL 01 FE 4201`, `DL 01 LT 4202`, `DL 01 WT 4203`, `DL 01 RT 4204`).
- **Response Areas & Sectors**:
  - Connaught Place / Central Market
  - Okhla Industrial Area Phase-II
  - Shivaji Nagar Residential
  - Karol Bagh Commercial Hub
  - Rohini & North Suburbs
  - National Highway 48 Corridor (Delhi-Gurugram Expressway)
- **Personnel & Staff**: 100% Indian crew roster across shifts (Rajesh Sharma, Vikram Singh, Amit Verma, Suresh Patel, Rahul Deshmukh, Priya Nair, Manoj Kumar, Anjali Sharma, Deepak Yadav).

---

## 🌟 Key Features

1. **Simple, Clean & Modern UI**:
   - Designed specifically for 1st semester college evaluations.
   - Clean light background (`#F4F6F9`), crisp white cards with soft shadows, and clean Fire Red (`#D32F2F`) accents.
   - No unnecessary clutter or complex military jargon.

2. **Zero Backend Required / Runs Offline**:
   - 100% Client-Side: Works simply by double-clicking `index.html` in Chrome, Edge, Firefox, or Safari.
   - No Node.js, Python server, database, or build steps needed.

3. **Persistent LocalStorage**:
   - All incident reports, vehicle status changes, crew deployments, and resolution logs remain saved even if you refresh or close the browser.

4. **Interactive Emergency Workflow**:
   $$\text{Reported} \longrightarrow \text{Review} \longrightarrow \text{Assigned} \longrightarrow \text{Dispatched} \longrightarrow \text{On Scene} \longrightarrow \text{Resolved}$$

5. **Automatic Asset Tracking**:
   - When a fire engine or crew is dispatched, they are locked to *Dispatched*.
   - When the incident is marked as *Resolved*, the vehicle and crew are automatically released back to *Available*!

---

## 📁 File Structure

```
Html_project/
│
├── index.html          # Semantic HTML5 single-page application structure
├── css/
│   └── style.css       # Clean, modern stylesheet with Indian Fire Service theme
├── js/
│   └── script.js       # Core dispatch engine, state & localStorage logic
└── README.md           # Documentation & Viva demonstration guide
```

---

## 📋 The 8 Main Modules

1. **Dashboard**:
   - 5 simple KPI cards: *Total Incidents*, *Active Calls*, *Resolved Calls*, *Available Trucks*, *Available Crew*.
   - Active Incidents live table with quick "Dispatch" button.
   - Severity distribution donut chart (Chart.js).
   - Vehicle fleet status cards with fuel and water tank levels.
   - Live activity log feed.

2. **Report New Incident (Intake Form)**:
   - Auto-generated Incident ID (`INC-2026-XXXX`).
   - Incident Types: Residential Fire, Commercial Fire, Forest Fire, Vehicle Fire, Gas Leakage, Rescue Operation, Electrical Fire, Other Emergency.
   - Indian city sector zones and address inputs.
   - Color-coded severity buttons: **Low** (Green), **Medium** (Yellow), **High** (Orange), **Critical** (Red).
   - Reporter Name and Indian mobile number validation (`+91 98xxx xxxxx`).

3. **Manage Incidents**:
   - Search incidents by ID, location, or caller.
   - Filters for Severity, Type, and Status.
   - Quick actions on each incident: View Full Details, Dispatch, Edit, and Delete.

4. **Fire Vehicles**:
   - Tracks 6 fire department vehicles: Fire Engine, Water Tanker, Fire Rescue Truck, Ambulance, Ladder Truck, Quick Response Vehicle (QRV).
   - Indian RTO registration plates (`DL 01 FE 4201`), bay locations, water tank levels, and fuel status.
   - Add new vehicle, edit details, or change availability (*Available / Maintenance*).

5. **Firefighters (Crew)**:
   - Staff roster: Fire Officer, Team Leader, Driver, Rescue Specialist, Firefighter, Paramedic.
   - Tracks duty shifts: Shift A (Morning), Shift B (Evening), Command, Rescue Squad, Hazmat Squad.
   - Prevents double-assignment (crew members already deployed cannot be dispatched to another call).

6. **Dispatch Center**:
   - 2-panel dispatch room:
     - Left: Active incident queue (sorted by urgency, critical calls highlighted).
     - Right: Dispatch console showing incident details, vehicle selector dropdown (only shows currently available trucks), and crew member checkboxes.
   - Buttons: `Mark Under Review`, `Assign & Dispatch`, `Mark On Scene`, `Mark Resolved`.

7. **Incident History**:
   - Immutable archive of all resolved emergency calls.
   - Search by ID, location, or notes.
   - Date range filters and severity filters.
   - **Export CSV**: Download complete incident history for Excel.
   - **Print Official Report**: Formatted departmental After-Action Report with station header and signature blocks (`window.print()`).

8. **Reports & Analytics**:
   - Performance metrics: Total Calls, Resolution Rate %, Average Response Time, and Fleet Utilization.
   - 4 Dynamic charts: Severity Breakdown, Classification Types, Active vs. Resolved Calls, and Vehicle Status.

---

## 🚀 How to Run the Project

### Option 1: Double Click `index.html` (Recommended)
1. Open your project folder:
   ```
   c:\Users\hp\OneDrive\Desktop\Html_project
   ```
2. Double-click **`index.html`** in your browser.
3. Done! The system opens with pre-loaded Indian sample data.

### Option 2: Using Localhost
1. Open your browser and visit:
   ```
   http://localhost:8080
   ```

---

## 🎓 10-Step College Viva Demonstration Walkthrough

Follow this step-by-step scenario to demonstrate full functionality during your project viva:

1. **Dashboard Overview**:
   - Show the real-time clock, station status indicator, 5 summary stat cards, and severity chart.
2. **Report a New Incident**:
   - Click **Report New Incident**.
   - Type: `Residential Fire`.
   - Area: `Shivaji Nagar Residential`.
   - Address: `Flat 502, Shanti Kunj, Shivaji Nagar`.
   - Severity: Click **Critical** (Red card).
   - Description: `Kitchen cylinder blast fire spreading to balcony.`
   - Reporter Name: `Sunil Joshi`, Phone: `+91 98234 56789`.
   - Click **Submit Incident**.
3. **Verify Immediate Alert**:
   - Hear the alert tone and see the toast notification.
   - Notice the system automatically takes you to the **Dispatch Center** and flags the call.
4. **Select the Incident in Dispatch**:
   - In the left queue, click the new incident.
   - The status stepper shows **Reported**.
   - Click **Mark Under Review**; the stepper advances to step 2.
5. **Assign Fire Truck & Firefighters**:
   - Under **Assign Fire Vehicle**, select `Ladder Truck 01 (DL 01 LT 4202)` (note only available trucks appear).
   - Under **Assign Crew Members**, check `Rahul Deshmukh` and `Priya Nair`.
   - Click **Assign & Dispatch**.
6. **Verify Resource Lock**:
   - Hear the dispatch audio tone.
   - Switch to **Fire Vehicles**: `Ladder Truck 01` is now marked **Dispatched** and its location is updated.
   - Switch to **Firefighters (Crew)**: `Rahul Deshmukh` and `Priya Nair` are now marked **Dispatched**.
7. **Advance to On Scene**:
   - Return to **Dispatch Center**.
   - Click **Mark On Scene**; the status updates to step 5.
8. **Mark Resolved**:
   - Click **Mark Resolved**.
   - Enter resolution notes: `"LPG fire extinguished safely using chemical powder. No casualties. Flat ventilated."`
   - Click **Complete & Free Resources**.
9. **Verify Automatic Resource Release**:
   - Hear the resolution chime.
   - Check **Fire Vehicles**: `Ladder Truck 01` has automatically returned to **Available** status in Bay 2!
   - Check **Firefighters (Crew)**: Both firefighters are automatically back to **Available** on duty!
10. **View Incident History & Report**:
    - Open **Incident History**: The resolved case is saved in the permanent archive.
    - Click **Full Report** to view the official after-action departmental sheet.
    - Click **Print Report** to showcase the clean print preview.
    - Show that clicking **Reset Demo Data** in the sidebar resets the system cleanly anytime!
