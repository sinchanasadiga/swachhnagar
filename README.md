# Swachh Nagar – Civic Issue Reporting Platform

**Swachh Nagar** is a responsive civic-tech web application built with React, TypeScript, Vite, Tailwind CSS, Leaflet (OpenStreetMap), Lucide React, and Recharts. It enables citizens to report localized municipal problems, explore issues on an interactive map, upvote priorities, comment on updates, and track resolution progress alongside an Administrator console.

## Features

- **Landing Page**: Platform overview, live complaint statistics (`Total`, `Reported`, `In Progress`, `Resolved`), 3-step workflow summary, and recent complaints showcase.
- **Role-Based Demo Authentication**: Login and registration flows with form validation for **Citizen** and **Administrator** roles persisted in `localStorage`.
- **Citizen Dashboard**: Personal complaint metrics, recent activity feed, filterable complaint history, and editable citizen profile.
- **Report an Issue**: Submission form supporting 7 categories (`Garbage Collection`, `Road Damage`, `Drainage Problems`, `Water Supply`, `Streetlights`, `Public Sanitation`, `Other Issues`), severity level, photo upload with live preview, GPS auto-detection, and click-to-pin Leaflet map coordinates.
- **Public Issues Feed & Issue Details**: Search, category/status filters, sorting, one-click upvoting, status audit timeline, and citizen/official comments.
- **Interactive Map Explorer**: OpenStreetMap + Leaflet markers color-coded by status (`Reported`, `In Progress`, `Resolved`) with live filters and side-panel details.
- **Administrator Console**: KPI overview, category workload breakdown, searchable/filterable complaint management table, quick status updates, and official remark logging.
- **Analytics Dashboard**: Interactive Recharts visualizations for complaints by category, resolution distribution, monthly trends, and department performance.
- **Multilingual Interface & Notifications**: Switchable UI labels (`English`, `हिन्दी`, `বাংলা`) and toast notifications.

> **Demo Persistence Notice**: This frontend application persists users, complaints, upvotes, comments, and status updates locally in browser `localStorage` with realistic pre-seeded sample complaints. No external backend server or live AI classification service is connected.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router DOM**
- **Lucide React**
- **Leaflet** + **OpenStreetMap**
- **Recharts**

## Getting Started

### Prerequisites

- Node.js (v18 or newer) and npm

### Installation & Running Locally

```bash
cd swachh-nagar
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Demo Login Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Citizen** | `citizen@swachhnagar.in` | `password123` |
| **Administrator** | `admin@swachhnagar.in` | `admin123` |

You can also register a new Citizen or Administrator account on the `/register` page, or click **Reset Sample Data** in the footer at any time to restore the initial complaints.
