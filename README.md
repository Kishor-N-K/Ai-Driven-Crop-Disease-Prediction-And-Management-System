# Ai-Driven-Crop-Disease-Prediction-And-Management-System


  
A comprehensive authentication and role-based access system designed for agricultural platforms. AgriSecure enables farmers, agronomists, and administrators to securely access tools for crop disease prediction, farm management, and system analytics.

<h1 align="center">AgriSure</h1>

## 🔗 Live Demo
<a href="https://agrisure.app">AgriSure :</a>An AI-driven crop disease prediction and management system designed to help farmers detect plant diseases early, receive actionable treatment recommendations, and improve overall farm productivity.

## Features
🔐 Complete Authentication System

- Multi-role support: Farmer, Agronomist, Administrator

- Secure login with email + password

- "Remember Me" token-based session persistence

- Multi-step user registration with role-specific profiles

- OTP-based password reset (simulated for demo)

- JWT-inspired token session management

- SHA-256 password hashing + real-time strength validation

 ## 👤 User Management

- View & edit user profiles

- Role-based dashboard access

- Persistent storage via Spark KV store

## 🎨 User Experience

- Accessible earth-tone UI optimized for rural users

- Real-time password strength meter

- Mobile-first responsive layout

- Smooth onboarding through guided registration

## 📊 Role-Specific Dashboards
- Farmer Dashboard

- Farm overview (location, crop type, land area)

- Disease detection scanner (UI-ready)

- Treatment recommendations

- Weather & crop health alerts

- Agronomist Dashboard

- Assigned farmer list

- Active disease cases

- Trend analytics

- Qualification display

- Administrator Dashboard

- System-wide stats

- User distribution by role

- System health metrics

- Access control tools

## 👤 Demo Accounts (Password: 123456)
- Role	Email	Profile
  - Farmer	rajesh@farmer.com
  - Green Valley Farm, Punjab
  - Rice & Wheat (25 acres)
- Farmer :	sunita@farmer.com
  - Sunrise Organic Farm, Maharashtra
  - Cotton (15 hectares)
- Agronomist	: priya@agronomist.com
	 - Dr. Priya Sharma (PhD Plant Pathology)
- Administrator :	amit@admin.com
	 - Operations Department

## Project Structure
```
src/
├── components/
│   ├── auth/
│   │   ├── AuthPage.tsx
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── ForgotPasswordDialog.tsx
│   │   ├── RoleSelector.tsx
│   │   └── PasswordStrengthMeter.tsx
│   ├── dashboards/
│   │   ├── FarmerDashboard.tsx
│   │   ├── AgronomistDashboard.tsx
│   │   └── AdminDashboard.tsx
│   ├── DashboardLayout.tsx
│   └── ProfileManagement.tsx
├── hooks/
│   └── use-auth.tsx
├── lib/
│   ├── auth.ts
│   ├── types.ts
│   └── utils.ts
└── App.tsx
```

## 🔒 Security Features

- SHA-256 hashing (client-side for demo)

- Strong password rules enforced:

- ≥8 chars

- 1 uppercase

- 1 lowercase

- 1 number

- Email/phone validation + sanitization

- Duplicate account prevention

- Configurable token expiry (24h default, 30 days with “Remember Me”)

## 🗄️ Data Persistence

- Using Spark KV Store:

- Users Collection → stores user accounts & role profiles

- Session Storage → token-based sessions

- Real-time sync across refreshes

## 🔁 Registration Flow

- Enter basic info: Name, email, phone

- Select role

- Fill role-specific profile

- Create password (with live validation)

- Account created → auto-redirect

## 🔁 Password Reset Flow

- Enter email

- Receive simulated 6-digit OTP

- Verify OTP

- Create new password

- Success → return to login

## 🎨 Design Philosophy
- Color Palette (Earth Tones)

- 🌿 Primary Green — oklch(0.45 0.12 155)

- 🟫 Warm Brown — oklch(0.55 0.08 60)

- 💚 Vibrant Lime — oklch(0.75 0.18 135)

- 🧈 Soft Cream — oklch(0.98 0.01 90)

## Typography

- Inter font

- Clear hierarchy

- 1.6 line height for readability

## Accessibility

- WCAG AA contrast

- Large touch targets

- Keyboard navigation support

## 🔮 Future Enhancements

- Backend integration (Express/FastAPI)

- PostgreSQL/MongoDB persistent DB

- Real SMS/email OTP (Twilio/SendGrid)

- WebAuthn biometric login

- Two-factor authentication (2FA)

- OAuth (Google, Facebook)

- Multi-language support

- Audit logs

- Rate limiting & CAPTCHA

## 🛠️ Development Notes

- Built with React 19, TypeScript, Tailwind CSS

- Uses shadcn/ui components

- Icons from Phosphor Icons

- Mobile-first responsive design

- Fully typed & production-ready structure

## 📦 Installation & Setup
```
Clone the repository
git clone https://github.com/Kishor-N-K/Ai-Driven-Crop-Disease-Prediction-And-Management-System.git/ 
cd agrisecure
```

## Install dependencies
```
 npm install
```
## Run the dev server
```
  npm run dev
```

## 📄 License

- This project is for educational and demonstration purposes.
