# 🗳️ Student Council Elections 2026-27

A lightweight, visually engaging, and responsive digital election web app designed for school student representative voting. Built using **Google Apps Script** and **Google Sheets**, the application requires no external servers or complex database configurations.

---

## 🌟 Key Features

* **Sequential Ballots:** Automatically transitions from Head Girl Representative voting directly to Head Boy Representative voting within a single session.
* **Kid-Friendly UI:** Bright pastel themes, bold typography, profile cards displaying the candidate photo, election symbol badge, class/grade, and campaign tagline.
* **Auto-Reset Kiosk Loop:** Automatically displays a celebration screen upon voting and resets to the first ballot after a 5-second countdown for the next student.
* **Real-Time Live Results Dashboard:** A separate display view (`?page=dashboard`) that polls live election data and automatically sorts candidates by vote count in real-time.
* **Zero Infrastructure Overhead:** Google Sheets acts as both the candidate CMS and the ballot database.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3 (Flexbox, Custom Animations, Google Fonts: *Fredoka One* & *Quicksand*), Vanilla JavaScript
* **Backend:** Google Apps Script (HTML Service)
* **Database:** Google Sheets (`COUNTIF` formulas for live tallying)

---

## 📋 Spreadsheet Setup

The Google Sheet consists of three core tabs:

1. **`Girls`**: Candidate Name, Photo URL, Symbol URL, Class/Grade, Tagline, Total Votes Formula (`=COUNTIF(Votes!C:C, A2)`).
2. **`Boys`**: Candidate Name, Photo URL, Symbol URL, Class/Grade, Tagline, Total Votes Formula (`=COUNTIF(Votes!C:C, A2)`).
3. **`Votes`**: Automated log tracking `Timestamp`, `Category`, and `Voted Candidate`.

---

## 🚀 Deployment Instructions

1. Open the target Google Sheet and navigate to **Extensions > Apps Script**.
2. Add `Code.gs`, `Index.html`, and `Dashboard.html` into the script editor.
3. Click **Deploy > New deployment**.
4. Select **Web app** as the deployment type:
   * **Execute as:** `Me`
   * **Who has access:** `Anyone`
5. Copy the deployed Web App URL:
   * **Voting Booth URL:** `https://script.google.com/macros/s/{DEPLOYMENT_ID}/exec`
   * **Live Results Dashboard:** `https://script.google.com/macros/s/{DEPLOYMENT_ID}/exec?page=dashboard`
