# 🚀 Project Run Karne Ke Steps

## Prerequisites (Pehle Ye Karein)
1. Node.js installed hona chahiye (v12 ya higher)
2. npm installed hona chahiye
3. MongoDB Atlas account - Already configured in `backend/config/keys.js`

---

## 📋 Step-by-Step Instructions

### Step 1: Backend Setup (Terminal 1 - Backend)

**Terminal/PowerShell window 1:**
```bash
cd backend
npm install
npm start
```

**Expected Output:**
```
MongoDB Connected
Server UP and Running at 8080
Listening on port 8080
```

✅ **Backend successfully running on:** `http://localhost:8080`

---

### Step 2: Frontend Setup (Terminal 2 - Frontend)

**Naya Terminal/PowerShell window 2:**
```bash
cd frontend
npm install
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
```

✅ **Frontend automatically open hoga browser mein:** `http://localhost:3000`

---

### Step 3: Database (MongoDB Atlas)

✅ **Database already configured hai!**
- MongoDB Atlas connection: `backend/config/keys.js` me hai
- Backend start hote hi automatically connect ho jayega
- Kuch extra setup nahi chahiye

---

## 🎯 Quick Start (Do Windows Me)

### **Window 1 - Backend:**
```bash
cd backend
npm install
npm start
```

### **Window 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

**Dono windows open rakhein - frontend aur backend dono simultaneously run honge!**

---

## 🔍 Verification (Check Karne Ke Liye)

### Backend Check:
- Browser mein jao: `http://localhost:8080`
- Ya terminal me check karein: "MongoDB Connected" aur "Server UP and Running at 8080"

### Frontend Check:
- Browser automatically open hoga: `http://localhost:3000`
- Ya manually jao: `http://localhost:3000`

### Database Check:
- Terminal me "MongoDB Connected" message dikhna chahiye
- Agar error aaye, check karein MongoDB Atlas connection string

---

## ⚙️ Development Mode (Auto-reload)

Agar changes ke baad automatically reload chahiye:

**Backend:**
```bash
cd backend
npm run devStart  # nodemon use karega (auto-reload)
```

**Frontend:**
```bash
cd frontend
npm start  # Already auto-reload hai (React default)
```

---

## 🐛 Troubleshooting

### Port Already in Use Error:
- **8080 already in use:** Kisi aur program ne port 8080 use kar rakha hai
- **3000 already in use:** Kisi aur React app ne port 3000 use kar rakha hai
- **Solution:** Un programs ko close karein ya ports change karein

### MongoDB Connection Error:
- Check internet connection
- Verify MongoDB Atlas cluster is running
- Check `backend/config/keys.js` me connection string sahi hai

### npm install Errors:
- Check Node.js version: `node --version` (should be v12+)
- Try: `npm cache clean --force`
- Delete `node_modules` folder aur phir `npm install` dobara karein

---

## 📝 Important Notes

1. **Always 2 terminals chahiye:**
   - Terminal 1: Backend (port 8080)
   - Terminal 2: Frontend (port 3000)

2. **Dono simultaneously run karein:**
   - Backend pehle start karein
   - Phir frontend start karein

3. **Database:**
   - MongoDB Atlas cloud par hai
   - Local MongoDB install nahi karna padega
   - Backend start hote hi connect ho jayega

---

## ✅ Success Checklist

- [ ] Backend dependencies installed (`npm install` in backend)
- [ ] Frontend dependencies installed (`npm install` in frontend)
- [ ] Backend running on port 8080
- [ ] Frontend running on port 3000
- [ ] MongoDB Connected message visible
- [ ] Browser automatically opened with frontend

---

**🎉 Project Successfully Running!**

**Backend:** http://localhost:8080  
**Frontend:** http://localhost:3000  
**Database:** MongoDB Atlas (Cloud)

