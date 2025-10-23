# 📦 Hospital Management System

This project is a conceptual Hospital Management System built to explore data flow, user stories, and feature architecture inspired by real-world healthcare operations. While not intended for production use, it simulates core functionalities commonly found in hospital systems — such as staff management, appointment booking, diagnosis and prescription assignment, ward allocation, and ambulance dispatch.

The UI is built with **Material UI**, and the layout design draws inspiration from **TailAdmin**, making it easier for solo developers to manage structure and styling efficiently.

---

## 🚀 Features

- 🔐 **Authentication**  
  Secure login and registration flow to personalize user access.

- 👥 **Staff Management**  
  Add and assign roles to doctors, receptionists, and other hospital staff.

- 📅 **Appointment Booking**  
  Schedule doctor appointments with patient details and time slots.

- 🧾 **Diagnosis & Prescription**  
  Record patient diagnoses and assign prescriptions.

- 🛏️ **Ward Allocation**  
  Book patient wards and manage room assignments.

- 🌙 **Dark Mode Toggle**  
  Switch between light and dark themes for better accessibility.

- ⚙️ **Settings Panel**  
  Update profile information, change passwords, and log out securely.

---

## 🚧 Limitations & Future Improvements

This app is still under development and not feature-complete. Planned improvements include:

- 📉 **Analytics & Charts**  
  Visual dashboards for insights and summaries are not yet implemented.

- 💸 **Billing System**  
  No billing or financial tracking features due to limited time and lack of real-world case mapping.

- 🐞 **Code Quality & Stability**  
  Some errors, redundant logic, and unused code may still exist — a challenge for new developers learning best practices.

---

## 🛠️ Tech Stack

| Frontend                      | Backend                   |
| ----------------------------- | ------------------------- |
| TypeScript, React, MUI, Redux | Node.js, Express, MongoDB |

---

## 📦 Installation & Setup

### 1. Server Setup

Create a `.env` file in the server directory with the following variables:

```env
MONGODB_URI=mongodb://localhost:27017/hospital-management-system
PORT=5000
CLIENT_SECRET_KEY=test
```

Run the server:

```bash
npm start
```

### 2. Client Setup

Run the client in development mode:

```bash
npm run dev
```

Or build for production:

```bash
npm run build
```

---

## 👤 User Roles

Available roles:

```ts
["admin", "doctor", "patient", "pharmacist", "receptionist"];
```

### First-Time Login

- Use the default admin credentials:
  - **Email:** `admin@gmail.com`
  - **Password:** `321321`

### Manual Role Injection

To set up the first admin manually, insert the following document into your MongoDB database:

```json
{
  "_id": { "$oid": "68e31047658ad7057a6bdc3a" },
  "name": "admin",
  "email": "admin@gmail.com",
  "password": "$2b$12$7GZl8QaB/v4tBf3hi0hwe.YSRqktKBv./E/y8Cf5ZURlVwNcch1Am",
  "role": "admin",
  "userRoleId": "68cedc63a56b6ec19a21a801"
}
```

---

## 📝 Registration & Activation Flow

- The registration page allows users to sign up, but accounts are **not activated by default**.
- Activation must be handled by an **administrator**, who assigns the appropriate role.
- For **patient accounts**, activation can be performed by a **receptionist**.

---
