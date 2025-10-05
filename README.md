# 📘 GI Product Frontend – Technical Assessment (Next.js + Tailwind + Ant Design + React Query)

This project is a reference implementation for the **GeekUp Product Frontend Technical Assessment**, built with **Next.js (App Router)**, **TailwindCSS**, and **Ant Design**.
It fulfills all required features: Albums & Users modules, pagination synchronized with URL, avatar integration, clickable email/phone links, and clean responsive UI.

---

## 🚀 Tech Stack

| Layer | Technology | Description |
|--------|-------------|-------------|
| Frontend Framework | **Next.js 15 (App Router)** | Server Components, built-in routing, image optimization |
| UI Styling | **TailwindCSS 3.4** | Utility-first CSS framework for flexible styling |
| UI Components | **Ant Design 5** | Elegant, enterprise-ready React UI components (Table, Button, Avatar) |
| Data Source | **JSONPlaceholder API** | Public REST API for Albums, Users, and Photos |
| Avatar Service | **ui-avatars.com** | Auto-generated user avatars |

---

## 🧩 Features Implemented

### 1. Albums Module
- **Albums List** (100 items)
  - Columns: ID, Title, User (name + avatar), Actions (View button)
  - Pagination synced with `?page=` in URL (state preserved on reload)
  - Clicking on a user navigates to that user's detail page.
- **Album Detail**
  - Shows user info (avatar, name, email)
  - Displays album title
  - Renders photo thumbnails (`thumbnailUrl`), clickable to open full-size `url`

### 2. Users Module
- **Users List** (10 users)
  - Columns: ID, Avatar, Name, Email, Phone, Website, Actions
  - Email (`mailto:`) and phone (`tel:`) are clickable
  - Website opens in a new tab
- **User Detail**
  - Shows avatar, name, email, phone, and website
  - Lists all user’s albums with links to album details

### 3. UI/UX Requirements
✅ Responsive layout for screens ≥ **1280px**  
✅ **Loading states** via App Router  
✅ **Pointer cursor** on clickable elements  
✅ **All images have `alt` attributes**  
✅ **Clean structure**, consistent variable names, no typos  

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/duc190604/Album_Web.git
cd Album_Web
```

### 2️⃣ Install dependencies
```bash
npm install   # or pnpm install / yarn install
```

### 3️⃣ Run development server
```bash
npm run dev
```
➡️ App will run on: **http://localhost:3000**

### 4️⃣ Build for production
```bash
npm run build && npm start
```

---

## 👨‍💻 Author
**Hà Minh Đức**  
Software Engineering Student – University of Information Technology (UIT), VNU-HCM  
📧 minhduc.uit.se@gmail.com  
🔗 [GitHub](https://github.com/duc190604)

---

> "Code clean, structure clear, UI consistent — that’s how you impress a frontend reviewer." 🧑‍💻✨
