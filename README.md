# 💰 DebtPro — JavaScript Debt Reminder

A small dark, glassmorphism dashboard for keeping an eye on who owes you money. 📨 Type a debtor's name, phone number and amount, press **Send Reminder**, and a tiny PHP backend writes the reminder to a log file. The log stands in for a real SMS, so nothing is ever sent.

Plain **HTML, CSS and JavaScript** on the front, one **PHP** file on the back. No framework, no build step, no database. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/PHP-%23777BB4.svg?style=for-the-badge&logo=php&logoColor=white" alt="PHP">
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
- ➕ **Add New Debt form** for the debtor's name, phone number and amount.
- 📨 **Send Reminder** posts the form to `send.php` with `fetch()` and shows the server's answer under the button.
- ⚠️ **Server-side check:** an empty field is rejected with *"Please fill all fields"*.
- 📝 **Simulated SMS:** every reminder is appended to a log file as `To: <phone> | ⚠️ Reminder: …`.
- 📋 **Debt list** with sample debtors and a **Pending** / **Paid** status pill.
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

| Empty form sent |
| :---: |
| ![Validation error](./screenshots/desktop-validation-error.webp) |

### 📱 Tablet and mobile

| Tablet (820 px) | Mobile (390 px) | Mobile, whole page | Mobile, reminder sent |
| :---: | :---: | :---: | :---: |
| ![Tablet](./screenshots/tablet-overview.webp) | ![Mobile](./screenshots/mobile-overview.webp) | ![Mobile whole page](./screenshots/mobile-full.webp) | ![Mobile reminder sent](./screenshots/mobile-reminder-sent.webp) |

## 🧭 How to Use

1. 👤 Type the debtor's name.
2. 📞 Type their phone number, for example `+998 90 123 45 67`.
3. 💵 Type the amount they owe.
4. 📨 Press **Send Reminder**.
5. ✅ The answer from `send.php` appears under the button, and a new line is added to the log.

## 🚀 Getting Started

You need **PHP 7.4+** (PHP 8 recommended). The form talks to `send.php`, so open the page through PHP, not as a `file://` page.

```bash
git clone https://github.com/Iqbolshoh/javascript-debt-reminder.git
cd javascript-debt-reminder
php -S 127.0.0.1:8000
```

Then open <http://127.0.0.1:8000> in your browser. 🎉

Apache or nginx with PHP works too: copy the folder into your web root. The web server user must be allowed to write the log file.

## 🗂 Structure

```text
javascript-debt-reminder/
├── index.html      # 🧱 dashboard markup: header, overview bar, form, debt list, footer
├── style.css       # 🎨 glassmorphism styles and the responsive rules
├── script.js       # ⚙️ sendData(): posts the form to send.php and shows the answer
├── send.php        # 🐘 checks the fields and logs the reminder
├── screenshots/    # 📸 images used in this README
├── LICENSE         # 📄 MIT
└── README.md
```

`send.php` creates `log.txt` on the first reminder. It is listed in `.gitignore`.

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

💬 I love meeting new people and talking about tech, business and creative ideas. Let's connect!

<div align="center">
  <table>
    <tr>
      <td>
        <a href="https://iqbolshoh.uz" target="_blank">
          <img src="https://img.icons8.com/color/48/domain.png"
               height="40" width="40" alt="Website" title="Website" />
        </a>
      </td>
      <td>
        <a href="mailto:iilhomjonov777@gmail.com" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/gmail.svg"
               height="40" width="40" alt="Email" title="Email" />
        </a>
      </td>
      <td>
        <a href="https://github.com/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg"
               height="40" width="40" alt="GitHub" title="GitHub" />
        </a>
      </td>
      <td>
        <a href="https://linkedin.com/in/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/linkedin.svg"
               height="40" width="40" alt="LinkedIn" title="LinkedIn" />
        </a>
      </td>
      <td>
        <a href="https://t.me/+998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/telegram.svg"
               height="40" width="40" alt="Telegram" title="Telegram" />
        </a>
      </td>
      <td>
        <a href="https://wa.me/998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/whatsapp.svg"
               height="40" width="40" alt="WhatsApp" title="WhatsApp" />
        </a>
      </td>
      <td>
        <a href="https://instagram.com/iqbolshoh.dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
               height="40" width="40" alt="Instagram" title="Instagram" />
        </a>
      </td>
      <td>
        <a href="https://x.com/iqbolshoh_dev" target="_blank">
          <img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white"
               height="40" width="40" alt="X" title="X (Twitter)" />
        </a>
      </td>
      <td>
        <a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg"
               height="40" width="40" alt="YouTube" title="YouTube" />
        </a>
      </td>
    </tr>
  </table>
</div>
