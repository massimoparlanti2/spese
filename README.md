# 💸 Spese

**Spese** is a lightweight personal expense tracker built as an installable Progressive Web App (PWA).

The application is designed to provide a simple way to record daily expenses, organize them into customizable categories and monitor spending through monthly and yearly summaries, charts and category budgets.

The project follows a **local-first approach**: personal financial data is stored directly on the user's device and no account or backend is required.

---

## ✨ Features

### 💳 Expense Tracking

Record personal expenses with:

* Amount
* Category
* Custom emoji
* Date
* Expense information

Categories and their visual representation can be customized according to the user's needs.

---

### 📊 Statistics & Analytics

The application provides an overview of spending through:

* Monthly summaries
* Yearly summaries
* Spending statistics
* Charts
* Category breakdowns

This makes it possible to quickly understand where money is being spent and how expenses evolve over time.

---

### 🎯 Category Budgets

Users can define spending budgets for individual categories.

The application can then be used to compare actual spending against the desired budget, making it easier to monitor recurring expenses and identify categories where spending is increasing.

---

### 📅 Monthly & Yearly Overview

Expenses can be analyzed over different time periods.

The application provides separate views for:

```text
Monthly spending
       ↓
Category breakdown
       ↓
Budget comparison
       ↓
Yearly overview
```

This allows both short-term expense monitoring and longer-term financial analysis.

---

### 📈 Income, Subscriptions & Investments

* Income tracking and savings rate
* Recurring subscriptions with expiry alerts
* Multiple investment portfolios with returns and long-term projections

---

## 📱 Progressive Web App

Spese is implemented as a **Progressive Web App**, allowing it to behave like a native application on supported devices.

The project includes:

* Web App Manifest
* Service Worker
* Installable application
* Offline functionality
* Mobile-oriented interface
* Dedicated application icons

### Android

1. Open the application in Chrome
2. Open the browser menu
3. Select **Add to Home screen**
4. Confirm the installation

### iPhone / iPad

1. Open the application in Safari
2. Tap the **Share** button
3. Select **Add to Home Screen**
4. Confirm

After installation, the application can be launched directly from the device's home screen.

---

## 💾 Local-First Storage

Spese does not require a remote database or user account.

Personal expense data is stored locally on the user's device.

This architecture provides several advantages:

* 🔒 Greater privacy
* ⚡ Immediate access to data
* 🌐 No dependency on a backend
* 📡 Offline usage
* 💰 No infrastructure costs

However, local storage is tied to the browser/device where the application is used. Clearing browser data or switching devices results in the loss of stored information: use the built-in backup (🗄) regularly.

* **Backup (JSON)**: expenses, income, subscriptions, budgets and investments, restorable on any device
* **CSV export**: expenses only, for spreadsheets

---

## 🏗️ Architecture

The project intentionally uses a minimal architecture without a traditional frontend framework or build pipeline.

```text
spese/
│
├── index.html
├── manifest.json
├── sw.js
│
├── logo_192.png
├── logo_512.png
└── logo_1024.png
```

### `index.html`

Contains the main application interface and client-side logic.

### `manifest.json`

Defines the Progressive Web App metadata, including:

* Application name
* Icons
* Display mode
* Start URL
* Installation configuration

### `sw.js`

Implements the service worker responsible for caching application resources and enabling offline functionality.

---

## 🛠️ Tech Stack

* **HTML5**
* **CSS3**
* **JavaScript**
* **Web Storage APIs**
* **Service Worker API**
* **Web App Manifest**
* **Progressive Web App architecture**

The application does not require:

* React
* Node.js
* npm
* A backend server
* A database
* User authentication

This keeps the project lightweight and easy to deploy.

---

## 🚀 Running Locally

Since the project does not require a build step, it can be run with a simple local HTTP server.

### Clone the repository

```bash
git clone https://github.com/massimoparlanti2/spese.git
cd spese
```

### Start a local server

Using Python:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

Using a local HTTP server is recommended because service workers require an appropriate secure context or localhost environment.

---

## 🌐 Deployment

The application is deployed using **GitHub Pages**.

Because the project is entirely client-side, deployment requires no backend infrastructure.

The deployment flow is essentially:

```text
GitHub Repository
       ↓
   GitHub Pages
       ↓
     PWA
       ↓
 User's Device
```

---

## 🔐 Privacy

Privacy is one of the main design principles of the project.

Financial information is intended to remain on the user's device rather than being uploaded to a remote service.

There is no:

* User account system
* Cloud database
* Server-side API
* Centralized financial data collection

This makes the application particularly suitable for personal expense tracking.

---

## 🎯 Project Goals

The project was created with a simple objective:

> **Make personal expense tracking fast enough to actually use every day.**

The main design principles are:

* Minimal friction when entering an expense
* Clear spending summaries
* Simple budgeting
* Mobile accessibility
* Offline functionality
* Local data ownership
* Minimal technical complexity

Rather than attempting to replicate a complete banking application, Spese focuses on being a lightweight personal tool for everyday expense tracking.

---

## 🔮 Future Improvements

Possible future developments include:

* 📱 Improved mobile UX
* 📊 More advanced financial analytics
* 📈 Spending trends and forecasts
* 🔔 Budget notifications
* 🔎 Advanced expense filtering
* 🏷️ Subcategories and custom tags
* 💱 Multi-currency support
* ☁️ Optional cloud synchronization
* 🤖 AI-assisted expense categorization
* 📉 Automatic spending anomaly detection

---

## 👨‍💻 Author

**Massimo Parlanti**

MSc Artificial Intelligence student at the University of Pisa.

GitHub: [@massimoparlanti2](https://github.com/massimoparlanti2)

---

## 📄 License

This project is currently intended primarily for personal use and experimentation.

No specific open-source license has currently been defined.
