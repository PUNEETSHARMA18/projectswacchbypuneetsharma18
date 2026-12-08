# Project Swachh — Smart Waste Collection, Disposal Guide & Sanitation Contact Hub

A zero-dependency, mobile-friendly civic web application designed to improve waste collection, guide responsible disposal of every type of waste, and provide **direct, one-tap contact with sanitation authorities**.

## Files Included

- `index.html` — Semantic page structure, ward selector, collection forms, disposal guide, authority directory, ticket tracker, and the always-accessible **Direct Contact Menu** drawer.
- `styles.css` — Responsive civic design system with color-coded waste stream badges (`Green`, `Blue`, `Amber`, `Red`, `Purple`, `Slate`).
- `data.js` — Centralized configuration for the 6 waste streams, 21 detailed disposal guides, ward-wise pickup schedules, and sanitation authority contacts.
- `app.js` — Interactive search/filtering, ward synchronization, LocalStorage persistence for pickup requests/complaints/checklist, and direct Call / WhatsApp / Email / Copy actions.

## Key Features

1. **Waste Collection & Pickup Coordination (`#collection`)**
   - Ward-wise daily & weekly schedules for Wet, Dry, Sanitary, E-Waste, and Bulk/C&D vans.
   - Interactive Household Collection Readiness Checklist (saved in `localStorage`).
   - **Request Special Pickup** form (E-waste, garden waste, bulk furniture, C&D debris).
   - **Report Sanitation Issue** form (missed van, overflowing bin, illegal dumping, blocked drain).

2. **Responsible Disposal Guide (`#disposal-guide`)**
   - Instant search bar ("Which Bin?") in both the Hero and Disposal Guide sections.
   - Covers 6 major waste streams: Wet/Organic, Dry/Recyclable, E-Waste & Batteries, Domestic Hazardous, Sanitary & Bio-Medical, and Construction & Bulk.
   - Click **Step-by-Step Guide** on any item for preparation instructions, what to avoid, and environmental impact.

3. **Direct Contact Menu with Sanitation Authorities (`#authorities` + Quick Contact Drawer)**
   - Always-accessible **Contact Authorities** button in the header, utility strip, hero, and floating bottom-right button.
   - Instant national/municipal helplines (`1969` Swachhata Helpline, `1800-11-3600` Control Room).
   - Searchable ward-level officer directory (Sanitary Supervisors, Zonal Inspectors, E-Waste/Hazardous Nodal Officer, Chief Health & Sanitation Officer) with one-tap **Call**, **WhatsApp**, **Email**, and **Copy Number** buttons.
   - Built-in **Direct Message Composer** inside the Contact Drawer to send ward-tagged complaints directly via WhatsApp or Email.
   - 3-Tier Grievance Escalation Matrix with SLA windows (`12h` -> `24h` -> `48h`).

4. **Tracked Requests & Tickets (`#my-tickets`)**
   - Every submitted pickup request or complaint receives a Ticket ID (`PKP-...` or `SWC-...`) persisted locally in your browser, with one-click escalation to your Ward Officer via WhatsApp or Email.

## How to Run

No build step or server installation is required:
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

## Customizing for Your City / Municipality

Open `data.js` and edit:
- `wards`: Replace the sample wards with your real municipal wards, van numbers, and pickup time windows.
- `authorities`: Replace the sample officer names, phone numbers, WhatsApp numbers, and email addresses with your real local sanitation authorities.
- Also update the municipal control room number/email in `index.html` if your city uses a specific local helpline.
