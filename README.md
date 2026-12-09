# WorkSphere – Employee Management Dashboard UI

**WorkSphere** is a modern, responsive, multi-page enterprise Human Resource Management System (HRMS) dashboard interface built **strictly with semantic HTML5 and CSS3**. It requires **zero JavaScript, zero frameworks, zero build steps, and zero external runtime dependencies**—simply open `index.html` in any modern web browser.

---

## Project Overview

WorkSphere demonstrates how clean information architecture, disciplined typography, and modern CSS3 capabilities (`Grid`, `Flexbox`, `conic-gradient`, custom properties, `:checked` state selectors, `@keyframes`, and `@media print`) can deliver a polished enterprise SaaS interface suitable for portfolio showcases and technical interviews.

### Design Highlights
- **Enterprise Palette:** Crisp neutral light canvas (`#F5F7FA`), pure white single-elevation surfaces, deep navy fixed sidebar (`#0B172A`), and restrained royal blue primary accents (`#1D4ED8`).
- **Typography:** Paired `Plus Jakarta Sans` (display & navigation), `Public Sans` (body prose), and `JetBrains Mono` with `tabular-nums` (employee IDs, timestamps, and INR currency alignment), plus offline system fallbacks.
- **Accessible by Design:** Skip-to-content link, semantic landmarks (`<aside>`, `<header>`, `<nav>`, `<main>`, `<footer>`), labeled form controls, visible `:focus-visible` rings, WCAG AA+ color contrast, and `prefers-reduced-motion` support.

---

## Features

| Page | File | Highlights |
| --- | --- | --- |
| **Overview Dashboard** | `index.html` | 4 KPI cards (`248` total, `230` active, `12` on leave, `8` departments), animated CSS bar chart, CSS `conic-gradient` department donut chart, attendance meters, recent activity, upcoming birthdays, quick action links, recent employees table, and `<details>` disclosure. |
| **Employee Directory** | `employees.html` | 12 realistic fictional employee records with studio portrait avatars & initials avatars, **working pure-CSS status filter tabs** (*All / Active / On Leave / Inactive*), plus static search input & department dropdown preview. |
| **Employee Profile** | `employee-profile.html` | Detailed dossier for Priya Sharma (`EMP-2026-001`) with **pure-CSS tabbed navigation** (*Overview & Contact*, *Skills, Education & Experience*, *Attendance & Leave Balance*), skill proficiency meters, work timeline, and education history. |
| **Add Employee Form** | `add-employee.html` | 13 initially empty registration fields with realistic placeholders (`e.g., Priya Sharma`, `e.g., EMP-2026-001`, `e.g., priya@example.com`, `e.g., +91 98765 43210`, `e.g., Software Developer`, `e.g., 35000`), native HTML5 validation (`required`, `minlength`, `maxlength`, `pattern`, `type`), and clear static demo disclaimer. |
| **Departments** | `departments.html` | 8 department cards (*IT, HR, Finance, Marketing, Sales, Operations, Customer Support, Research & Development*) totaling `248` employees, each with inline SVG icon, department head, count, description, and distribution bar. |
| **Attendance** | `attendance.html` | Daily summary KPIs (`218` present, `9` absent, `9` late, `12` on leave), **CSS Grid** December 2026 monthly attendance calendar, and check-in/check-out records table. |
| **Leave Management** | `leave.html` | Pending/approved/rejected/balance KPIs and **pure-CSS tabs** for the leave request table, employee leave balances, and a native HTML5 validated leave application form. |
| **Payroll** | `payroll.html` | Monthly INR (`₹`) payroll KPIs (`₹1,84,60,000` total, `₹74,435` average, `242` processed, `6` pending) and salary register table (*Basic, Allowances, Deductions, Net Salary, Status*). |
| **Printable Payslip** | `payslip.html` | Corporate Indian salary slip (`EMP-2026-001`, November 2026) formatted with **CSS `@media print`** rules to automatically hide navigation chrome and fit cleanly on an A4 page (`Ctrl/Cmd + P`). |
| **Settings** | `settings.html` | **Pure-CSS tabbed settings** for Administrator Profile, Company Info, Notifications (pure-CSS toggle switches), Account Settings, and Appearance Preferences. |

---

## Technology Stack

- **HTML5** — Semantic structure, accessible forms, native validation, inline SVG icons
- **CSS3** — Shared single stylesheet (`css/style.css`), zero preprocessors or utility frameworks
- **No JavaScript** — Zero `<script>` elements, zero inline event handlers, zero client-side libraries

---

## Screenshots

> Add captured screenshots to `assets/images/` (or `docs/`) when publishing your repository:
>
> | Overview Dashboard | Employee Directory |
> | --- | --- |
> | `![Overview Dashboard](assets/images/screenshot-overview.png)` | `![Employee Directory](assets/images/screenshot-employees.png)` |
>
> | Attendance Calendar | Printable Payslip |
> | --- | --- |
> | `![Attendance Calendar](assets/images/screenshot-attendance.png)` | `![Printable Payslip](assets/images/screenshot-payslip.png)` |

---

## Folder Structure

```text
worksphere/
├── index.html               # Overview Dashboard
├── employees.html           # Employee Directory (12 sample records)
├── employee-profile.html    # Detailed Employee Profile (Priya Sharma)
├── add-employee.html        # New Employee Registration Form
├── departments.html         # 8 Department Cards & Distribution
├── attendance.html          # Attendance KPIs, CSS Grid Calendar & Logs
├── leave.html               # Leave Queue, Balances & Application Form
├── payroll.html             # INR Payroll Summary & Salary Table
├── payslip.html             # Printable Salary Slip (@media print)
├── settings.html            # Tabbed Workspace Settings
├── css/
│   └── style.css            # Shared CSS3 stylesheet across all pages
├── assets/
│   └── images/              # Local corporate headshot portraits
│       ├── admin-ananya.jpg
│       ├── arjun-mehta.jpg
│       ├── kavita-nair.jpg
│       ├── priya-sharma.jpg
│       ├── rohan-kulkarni.jpg
│       └── sneha-iyer.jpg
└── README.md                # Project documentation
```

---

## HTML5 & CSS3 Concepts Demonstrated

### HTML5
- **Semantic Elements:** `<aside>`, `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<fieldset>`, `<legend>`, `<dl>`, `<dt>`, `<dd>`
- **Forms & Native Validation:** `required`, `minlength`, `maxlength`, `pattern`, `min`, `max`, `step`, `accept`, `title`
- **Input Types:** `text`, `email`, `tel`, `date`, `number`, `search`, `file`, `checkbox`, `radio`
- **Accessibility:** `aria-label`, `aria-current="page"`, `aria-hidden`, `role="tablist|tab|tabpanel|img|note"`, `<label for="...">`, skip link, `<th scope="col">`
- **Native Disclosures:** `<details>` and `<summary>` expandable content panels

### CSS3
- **Layout:** CSS Grid (KPI cards, charts, department cards, 7-column monthly calendar, form grids) & Flexbox (sidebar, topbar, profile hero, table toolbars)
- **Design Tokens:** Custom properties (`:root` variables) for colors, spacing, typography, radii, and transitions
- **State Without JavaScript:** `:checked` + general sibling combinator (`~`) powering the responsive mobile drawer, tabbed views, and directory status filters
- **Visualizations:** `conic-gradient()` donut chart and CSS variable-driven animated bar chart & meters
- **Pseudo-classes & Pseudo-elements:** `:hover`, `:focus-visible`, `:user-invalid`, `:checked`, `::before`, `::after`
- **Motion:** `@keyframes` (`pageFadeIn`, `barGrow`, `meterFill`), `transition`, and `@media (prefers-reduced-motion: reduce)`
- **Print Styling:** `@media print` and `@page` rules optimizing `payslip.html` for A4 printing/PDF export

---

## Project Limitations

Because WorkSphere is strictly a static **HTML5 & CSS3** frontend project, genuine capabilities and static demonstrations are explicitly separated:

### Working Features (Pure HTML & CSS)
- Multi-page anchor navigation across all 10 pages
- Responsive mobile slide-out navigation drawer
- Pure-CSS status filtering on `employees.html` (*All / Active / On Leave / Inactive*)
- Pure-CSS tabbed interfaces on `employee-profile.html`, `leave.html`, and `settings.html`
- Native HTML5 form validation on `add-employee.html`, `leave.html`, and `settings.html`
- Expandable `<details>` / `<summary>` disclosures
- Printable A4 payslip layout via `Ctrl + P` / `Cmd + P`

### Static UI Demonstrations (Require JavaScript / Backend)
- Creating, editing, or deleting employee records (CRUD) and database persistence
- Live keyword search and multi-field department dropdown filtering
- Automated payroll calculations or approving/rejecting leave requests
- Authentication, role-based access control, and saving settings across reloads
- Real-time biometric attendance syncing or file upload storage
- One-click `window.print()` button (intentionally omitted to keep zero JavaScript)

---

## Deploying to GitHub Pages

You can run WorkSphere locally by double-clicking `index.html`, or host it for free on **GitHub Pages**:

1. Create a new public repository on GitHub (for example, `worksphere-dashboard`).
2. Upload the 10 `.html` files, `css/`, `assets/`, and `README.md` to the root of the `main` branch:
   ```bash
   git init
   git add *.html css assets README.md
   git commit -m "Initial commit: WorkSphere HTML5 & CSS3 dashboard"
   git branch -M main
   git remote add origin https://github.com/<your-username>/worksphere-dashboard.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait ~1 minute and open `https://<your-username>.github.io/worksphere-dashboard/`.
