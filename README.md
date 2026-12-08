# Reset Password UI Upgrade — Episode 4

A responsive, dependency-free HTML/CSS/JavaScript reconstruction of the 60.1-second supplied video.

## Video content recreated
- Episode 4 / RESET PASSWORD UI UPGRADE / HTML | CSS | JS.
- Basic Reset Password: purple security illustration panel and white form panel.
- Premium Reset Password: purple illustrated account-security panel and modern white form.
- New Password and Confirm Password fields with show/hide controls.
- Live password requirement checks and strength indicator.
- Reset Password submit action and success state.
- Basic and Premium code preview sections.
- Video's final message: complete authentication UI upgrade.

## Password validation

**Basic variant** checks all five visible requirements:
- At least 8 characters
- One uppercase letter
- One lowercase letter
- One number
- One special character

**Premium variant** checks the four requirements visible in its design:
- 8+ characters
- Uppercase letter
- Number
- Symbol

Both variants require the confirmation value to match the new password. The UI updates requirement indicators and strength as the user types. Eye controls show/hide each password.

## Run locally
No dependencies, package manager, or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
reset-password-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Important scope note
This is a front-end demo. A successful submit shows a local success state only; it does not change an account password or connect to an authentication backend. Production use requires a secure backend reset flow, authorization/token verification, rate limiting, and server-side password policy enforcement.

The video’s small HTML/CSS/JS panels are not fully legible at source resolution. This project recreates the visible UI and demonstrated validation behavior; it is not a byte-for-byte copy of the original source code.
