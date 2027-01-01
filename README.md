# 💰 DebtPro — JavaScript Debt Reminder

A small dark, glassmorphism dashboard for keeping an eye on who owes you money. 📨 Type a debtor's name, phone number and amount, press **Send Reminder**, and a tiny PHP backend checks it and writes the reminder to a log file. All money is in **söm (UZS)**. The log stands in for a real SMS, so nothing is ever sent.

Plain **HTML, CSS and JavaScript** on the front, one **PHP** file on the back. No framework, no build step, no database. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/PHP-%23777BB4.svg?style=for-the-badge&logo=php&logoColor=white" alt="PHP">
  <img src="https://img.shields.io/badge/Currency-UZS-1f6feb.svg?style=for-the-badge" alt="UZS">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🧭 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🔮 Ideas for Later](#-ideas-for-later)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 📊 **Overview bar** with four figures: total debtors, pending, recovered and success rate (demo numbers).
- ➕ **Add New Debt form** for the debtor's name, phone number and amount in söm.
- 📨 **Send Reminder** posts the form to `send.php` with `fetch()` and shows the answer in green or red under the button.
- ⚠️ **Validation on both sides:** empty fields, a bad phone number or an amount under 1 000 söm are rejected with a clear message.
- 📝 **Simulated SMS:** every reminder is appended to `storage/reminders.log.php`, a log file that a browser cannot read.
- 📋 **Debt list** with sample debtors and a **Pending** / **Paid** status pill; a sent reminder appears at the top as Pending.
- 🔎 **Filter** button cycles All → Pending → Paid.
- 📤 **Export** downloads the list as `debts.csv`.
- 💵 **Amounts in söm** with space thousands separators, e.g. `1 500 000 söm`.
- 🔒 **Safe rendering:** names and phone numbers are shown as text, typed HTML never runs.
- 📱 **Responsive** from 390 px phones to wide desktops.
- 🌌 **Glassmorphism look:** blurred glowing background, translucent cards, gradient buttons.
- 🧱 **Footer** with links and a small system status block.

## 📸 Screenshots

### 🖥 Desktop

| Dashboard | Whole page |
| :---: | :---: |
| ![Dashboard](./screenshots/desktop-overview.webp) | ![Whole page](./screenshots/desktop-full.webp) |

| Form filled in | Reminder sent |
| :---: | :---: |
| ![Form filled in](./screenshots/desktop-form-filled.webp) | ![Reminder sent](./screenshots/desktop-reminder-sent.webp) |

| Empty form sent | Wrong phone number |
| :---: | :---: |
| ![Validation error](./screenshots/desktop-validation-error.webp) | ![Invalid phone](./screenshots/desktop-invalid-phone.webp) |

| Filter: Pending |
| :---: |
| ![Filter pending](./screenshots/desktop-filter-pending.webp) |

### 📱 Tablet and mobile

| Tablet (820 px) | Mobile (390 px) | Mobile, whole page | Mobile, reminder sent |
| :---: | :---: | :---: | :---: |
| ![Tablet](./screenshots/tablet-overview.webp) | ![Mobile](./screenshots/mobile-overview.webp) | ![Mobile whole page](./screenshots/mobile-full.webp) | ![Mobile reminder sent](./screenshots/mobile-reminder-sent.webp) |

## 🧭 How to Use

1. 👤 Type the debtor's name.
2. 📞 Type their phone number, for example `+998 90 123 45 67`.
3. 💵 Type the amount they owe in söm, for example `1500000`.
4. 📨 Press **Send Reminder**.
5. ✅ The answer from `send.php` appears under the button, the debtor is added to the list, and a new line is added to the log.
6. 🔎 Use **Filter** to see only pending or paid debts, and **Export** to save the list as CSV.

## 🚀 Getting Started

You need **PHP 7.4+** (PHP 8 recommended). The form talks to `send.php`, so open the page through PHP, not as a `file://` page.

```bash
git clone https://github.com/Iqbolshoh/javascript-debt-reminder.git
cd javascript-debt-reminder
php -S 127.0.0.1:8000
```

Then open <http://127.0.0.1:8000> in your browser. 🎉

Apache or nginx with PHP works too: copy the folder into your web root. The web server user must be allowed to write to `storage/`. On Apache, `storage/.htaccess` also blocks direct access.

## 🗂 Structure

```text
javascript-debt-reminder/
├── index.html      # 🧱 dashboard markup: header, overview bar, form, debt list, footer
├── style.css       # 🎨 glassmorphism styles and the responsive rules
├── script.js       # ⚙️ form submit, new list rows, filter, CSV export
├── send.php        # 🐘 validates the fields and logs the reminder, answers in JSON
├── storage/        # 🗄 reminders.log.php is written here (git-ignored)
├── screenshots/    # 📸 images used in this README
├── LICENSE         # 📄 MIT
└── README.md
```

`send.php` creates `storage/reminders.log.php` on the first reminder. Its first line is `<?php http_response_code(404); __halt_compiler();`, so opening it in a browser shows nothing; read it on the server with `cat`.

## 🛠 Tech Stack

- 🧱 **HTML5** for the page structure
- 🎨 **CSS3** with `backdrop-filter`, radial gradients, CSS grid and flexbox
- ⚙️ **Vanilla JavaScript** with the `fetch()` API
- 🐘 **PHP** for the reminder endpoint and the log file

## 🔮 Ideas for Later

- 📱 A real SMS gateway instead of the log file
- 💾 A database so the debt list is real, not sample data
- 🔔 Scheduled reminders with a cron job
- 📩 E-mail reminders

## 🤝 Contributing

Contributions are welcome! 🎯

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. 💾 Commit your changes: `git commit -m "feat: add my idea"`.
4. 🚀 Push the branch and open a pull request.

## 📄 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
