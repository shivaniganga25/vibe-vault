<!-- # Vibe Vault – Private Party Theater Booking Application

A responsive React + Bootstrap 5 web application for booking private cinema and celebration suites.

## Features
- **Natural Pastel UI:** Soft cream, sage green, and dusty blush theme with smooth hover & fade-in animations.
- **Cozy & Simple Suites:** The Cozy Corner (2–3 guests), The Social Lounge (4–6 guests), and The Grand Screening Room (10–15 guests).
- **4-Step Interactive Booking & Payment:** Date/time slot selector, live decor preview switcher, free & chargeable cakes, smoke entry toggles, welcome drinks, and payment confirmation modal.
- **Role-Based Dashboards:** Customer Gmail login auto-populates the user's name in the navbar and opens the Customer Dashboard; Admin email login opens the Admin Control Center. -->

# Vibe Vault — Private Party Theater Booking Application

## 1. Project Information

- **Project Name:** Vibe Vault (`vibe-vault`)
- **Project Type:** Private Cinema & Celebration Suite Web Application
- **GitHub Repository:** `https://github.com/shivaniganga25/vibe-vault`
- **Live Deployment URL:** `https://vibe-vault-azure.vercel.app`
- **Primary Branch:** `main`
- **Hosting Platform:** Vercel

## 2. Project Introduction

Vibe Vault is a web application designed to make booking private party theaters and celebration suites simple, visual, and interactive. Instead of coordinating party details manually over phone calls or scattered messages, guests can explore themed suites, preview decor options, customize celebration add-ons (such as cakes, smoke entry effects, and welcome drinks), and book time slots in a guided flow.

The interface uses a warm, natural pastel palette—combining soft cream, sage green, and dusty blush tones—with smooth transitions to match celebratory occasions like birthdays, anniversaries, movie nights, and milestone gatherings.

## 3. Project Objectives

- **Deliver an Inviting Visual Experience:** Present private cinema rooms and celebration themes using a cohesive pastel aesthetic and responsive layout across screen sizes.
- **Simplify Suite Selection:** Help visitors compare rooms by capacity and vibe—such as **The Cozy Corner** (2–3 guests), **The Social Lounge** (4–6 guests), and **The Grand Screening Room** (10–15 guests).
- **Guide Reservations Step by Step:** Provide a structured 4-step booking and payment wizard covering date/time slot selection, decor preview switching, celebration add-ons, and confirmation.
- **Enforce Login-Gated Booking:** Prompt users to sign in before starting a reservation so bookings are tied to an active session and visible in user views.
- **Support Customer and Admin Workflows:** Give signed-in customers access to their bookings (`My Bookings`) while providing an admin view for managing reservations, suites, packages, and totals.

## 4. Technologies and Tools Used

### 4.1 HTML5 — Markup Structure
- Structures pages, navigation landmarks, forms, modals, and semantic sections across the application.

### 4.2 CSS3 — Styling and Pastel Theme
- Handles layout spacing, cards, buttons, hover states, fade-in animations, and the pastel color system (soft cream, sage green, and dusty blush).

### 4.3 JavaScript — Application Logic
- Powers interactive state changes, step navigation in the booking wizard, dynamic time slots, add-on toggles, total calculations, login gating, and role-based views.

### 4.4 React — Component Framework
- Organizes the user interface into reusable components and views (such as Home, About Us, Suites & Packages, Decor Gallery, Login, Booking Flow, My Bookings, and Admin controls) built with Create React App scripts.

### 4.5 Bootstrap 5 — Responsive Layout & UI Components
- Provides responsive grid columns, utility classes, buttons, cards, and modal/layout structures that adapt cleanly to desktop and mobile viewports.

### 4.6 Client-Side State & Browser Storage
- Tracks active user sign-in state (including displaying the signed-in user's name in the navbar), selected suites/slots/add-ons, and created bookings during testing and sessions.

## 5. Development Tools Used

- **Visual Studio Code (VS Code):** Code editing, file management, and integrated terminal commands.
- **Node.js & npm:** Package management (`npm install`), local development server (`npm start`), and production bundling (`npm run build`).
- **Git:** Version control, commit history, branch management (`main`), and pushing updates to GitHub.
- **GitHub:** Remote repository hosting at `shivaniganga25/vibe-vault`.
- **Vercel:** Continuous deployment and production hosting at `vibe-vault-azure.vercel.app`, automatically building pushes to `main`.
- **Web Browser & DevTools:** Live visual inspection, layout testing, image verification, and end-to-end booking flow testing.

## 6. Application Modules

### 6.1 Navigation & Footer Module
- Top navigation bar with links to **Home**, **About Us**, **Suites & Packages**, **Decor Gallery**, and **Login / My Bookings** (reflecting the signed-in user when logged in).
- Footer with quick links and lounge hours accessible across pages.

### 6.2 Home & Hero Showcase Module
- Features the pastel hero banner, introductory copy for private cinema and celebration suites, primary call-to-action buttons (**Explore Suites** and **Quick Book Now**), and curated experience highlights.

### 6.3 About Us Module
- Shares the story, concept, and experience behind Vibe Vault's private celebration theaters.

### 6.4 Suites & Packages Module
- Showcases celebration rooms and packages—including **The Cozy Corner** (2–3 guests), **The Social Lounge** (4–6 guests), and **The Grand Screening Room** (10–15 guests)—along with capacity details and booking entry points.

### 6.5 Decor Gallery Module
- Displays visual decor themes and setup previews so guests can see styling options before or during booking.

### 6.6 Authentication & Login Gate Module
- Gates the reservation flow when a visitor is not signed in, redirecting/prompting them to log in with a sign-in notice and updating the navbar with the user's name once signed in.

### 6.7 4-Step Booking & Payment Module
- **Step 1 — Date & Time Slot Selection:** Pick a celebration date and available time slot.
- **Step 2 — Decor Preview Switcher:** Switch between decor options and preview selections live.
- **Step 3 — Celebration Add-Ons:** Toggle free or paid celebration cakes, smoke entry effects, and welcome drinks while updating price totals.
- **Step 4 — Payment & Confirmation Modal:** Review booking details and complete confirmation through the payment confirmation modal.

### 6.8 Customer Portal (`My Bookings`) Module
- Allows signed-in customers to view their submitted reservations and booking details.

### 6.9 Admin Control Panel Module
- Accessible when signed in with an admin account/email (such as an email containing `admin`), supporting booking status management, room/package oversight, and payment/total visibility.

## 7. Internal Working of the Application

### 7.1 Component-Based Architecture
- Views and UI sections are broken into modular React components that receive props or read shared state to keep navigation, suite cards, galleries, and dashboards consistent.

### 7.2 Login-Gated Booking Flow
- When a user clicks a booking trigger while logged out, the app routes/prompts them to the login screen with a sign-in notice. After logging in, the user's name appears in the navbar and they can proceed into the booking workflow.

### 7.3 Slot, Decor & Add-On Calculation Process
- Selecting a suite, date, time slot, decor option, and celebration add-ons (cakes, smoke entry, welcome drinks) updates the booking state and recalculates the total price dynamically.

### 7.4 Reservation Creation & Customer View Process
- Confirming a booking in the payment modal records the reservation with the chosen suite, schedule, decor, add-ons, and total so it appears in **My Bookings**.

### 7.5 Admin Management Process
- Signing in as an admin unlocks management controls to inspect reservations, update booking statuses, manage rooms/packages, and review payment totals.

## 8. Project Folder Structure

```text
vibe-vault/
├── public/          # Static assets and HTML entry template
├── src/             # React components, pages, styles, and application logic
├── .gitignore       # Files and folders excluded from Git (such as node_modules)
├── package.json     # Project metadata, dependencies, and npm scripts
├── package-lock.json# Exact dependency lockfile for reproducible installs
└── README.md        # Project documentation

9. System Requirements
Hardware Requirements
For Development: Dual-core or better processor, at least 4 GB RAM (8 GB+ recommended for smooth VS Code + browser + dev server usage), and ~500 MB free disk space for dependencies.
For End Users: Any modern desktop, laptop, tablet, or smartphone capable of running a current web browser.
Software Requirements
Operating System: Windows 10/11, macOS, or Linux.
Runtime & Package Manager: Node.js (LTS recommended) with npm.
Version Control & Editor: Git and Visual Studio Code (recommended).
Web Browser: Up-to-date Chrome, Edge, Firefox, or Safari.

10. How to Download and Run the Project on Your PC
Step 1: Install Node.js
Download and install the LTS version of Node.js from nodejs.org, which also installs npm. Verify in a terminal with node -v and npm -v.
Step 2: Download or Clone the Project
Clone via Git (git clone https://github.com/shivaniganga25/vibe-vault.git) or download the repository ZIP from GitHub and extract it.
Step 3: Open the Project Folder
Open the vibe-vault folder in VS Code (File -> Open Folder...) or navigate to it in your terminal (cd vibe-vault).
Step 4: Install Dependencies
Run npm install in the project root so npm installs all packages listed in package.json and package-lock.json.
Step 5: Run the Application Locally
Run npm start to launch the development server and open the app in your browser (typically at http://localhost:3000).

11. Important VS Code Commands
Open Integrated Terminal: Ctrl + ``  (backtick) on Windows/Linux or Cmd + ``  on macOS (or via Terminal -> New Terminal).
Start Dev Server: npm start
Create Production Build: npm run build
Check Git Status: git status
Stage Changes: git add . (or git add README.md)
Commit Changes: git commit -m "Your message"
Push to GitHub: git push origin main

12. Production Build
Running npm run build compiles and bundles the React application and assets into a production-ready build output.
The production build minifies scripts and styles so the app loads quickly and reliably in live environments.

13. GitHub and Vercel Deployment
GitHub Upload
The source code is stored in the shivaniganga25/vibe-vault repository on the main branch, keeping node_modules out of version control via .gitignore.
Vercel Deployment
The project is imported into Vercel as vibe-vault with Root Directory set to ./ and the Create React App preset, publishing to https://vibe-vault-azure.vercel.app.
Whenever new commits are pushed to main on GitHub, Vercel automatically triggers a new build and updates the live production site.

14. Current Implementation and Future Scope
Current Implementation
Complete frontend experience with pastel UI, About Us, Suites & Packages, Decor Gallery, login-gated booking flow, 4-step booking & payment modal, customer bookings view, and admin control panel.
Live deployment on Vercel with automatic redeploys from main.
Future Scope
Backend & Database Integration: Persist bookings, suites, pricing, and user accounts in a cloud database and REST/GraphQL API instead of client-side state alone.
Real Authentication & Payment Gateway: Add full user accounts, password reset/OAuth sign-in, and real payment gateway processing with receipts.
Live Slot Availability & Notifications: Sync real-time room slot locking across users and send automated email/SMS/WhatsApp booking confirmations.

15. Conclusion
Vibe Vault brings together a warm pastel aesthetic, intuitive suite and decor browsing, a guided 4-step reservation experience, login gating, and customer/admin views into a cohesive React web application. With the codebase versioned on GitHub (shivaniganga25/vibe-vault) and live on Vercel (https://vibe-vault-azure.vercel.app), the project is ready to showcase, test, and expand with future backend capabilities.

## 16. Developer and License Information

- **Project Title:** Vibe Vault – Private Party Theater Booking Application
- **GitHub Handle / Repository:** `shivaniganga25` — [https://github.com/shivaniganga25/vibe-vault](https://github.com/shivaniganga25/vibe-vault)
- **Live Website:** [https://vibe-vault-azure.vercel.app](https://vibe-vault-azure.vercel.app)
- **Developer Name:** Mutyam Shivani Ganga
- **Mentor / Guide:** Urekha D Mam
- **Contact:** shivaniganga25@gmail.com

### License and Copyright

Copyright (c) 2026 Mutyam Shivani Ganga.

This project is developed as an educational and portfolio project.

The source code and project materials are provided for learning, demonstration and academic evaluation.

Permission is required from the developer before redistributing or commercially reusing the project as a whole.

For project-related communication:

Mutyam Shivani Ganga
Email: shivaniganga25@gamil.com

Vibe Vault – our place your celebrations

Developed with dedication by Tungana Rushi

Guided by Urekha D Mam
