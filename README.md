# Alke Wallet

A digital wallet demo app built for the **"TD for Chile"** bootcamp. It simulates basic banking operations such as deposits, transfers to contacts, and transaction history — all persisted locally in the browser.

---

## Features

- **Authentication** with demo credentials
- **Dashboard** showing the user's name and available balance in CLP
- **Deposit** money into the wallet
- **Transfer** money to contacts with balance validation
- **Contacts management** (full CRUD persisted in `localStorage`)
- **Transaction history** with type, amount, recipient, and date
- **Responsive** and accessible design with semantic HTML

## Tech Stack

| Layer        | Technology                     |
|-------------|--------------------------------|
| Markup      | HTML5 (semantic & accessible)  |
| Styling     | Bootstrap 5.3 + custom CSS     |
| Logic       | jQuery 3.7 + JavaScript (ES5)  |
| Persistence | Browser `localStorage`        |

## Demo Credentials

| Field        | Value                  |
|-------------|------------------------|
| Email       | `admin@alkewallet.com` |
| Password    | `123456`               |
| Balance     | $350.000 CLP           |

## How to Run

Since this is a static app with no backend or build tools, you just need to open `index.html` in your browser or serve the folder with any static HTTP server.

```bash
# Option 1: open directly
open index.html

# Option 2: static server with Python
python3 -m http.server 8000
```

## Project Structure

```
alke-wallet/
├── index.html                     # Entry point (redirects to login)
├── css/
│   └── style.css                  # Custom styles and CSS variables
├── js/
│   ├── common.js                  # App config, routes, formatting, and utilities
│   ├── auth.js                    # Authentication and session management
│   ├── login.js                   # Login form logic
│   ├── menu.js                    # Dashboard and main navigation
│   ├── deposit.js                 # Deposit flow
│   ├── sendmoney.js               # Transfer flow
│   ├── contacts.js                # Contacts CRUD
│   └── transactions.js            # Transaction history rendering
└── pages/
    ├── login.html                 # Sign-in page
    ├── menu.html                  # Dashboard
    ├── deposit.html               # Deposit form
    ├── sendmoney.html             # Transfer and contacts management
    └── transactions.html          # Transaction history
```

## Author

Built by **Mauricio Cabrera** — [hello@maucabrera.dev](mailto:hello@maucabrera.dev)
