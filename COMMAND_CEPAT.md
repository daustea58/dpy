# 🚀 COMMAND CEPAT - UPLOAD KE GITHUB & NETLIFY

## 📦 STEP 1: Upload ke GitHub

### A. Setup Git di Project Anda
```bash
# Masuk ke folder project
cd /path/ke/folder/dpo-iqoy-website

# Initialize Git
git init

# Tambahkan semua file
git add .

# Commit
git commit -m "DPO Website - Siap Deploy"
```

### B. Buat Repository di GitHub
1. Buka: https://github.com/new
2. **Repository name**: `dpo-iqoy-website` (atau nama lain)
3. Pilih **Public** atau **Private**
4. **JANGAN centang** "Add README"
5. Klik **Create repository**

### C. Push ke GitHub
```bash
# Ganti USERNAME dengan username GitHub Anda
git remote add origin https://github.com/USERNAME/dpo-iqoy-website.git
git branch -M main
git push -u origin main
```

**Contoh:**
```bash
git remote add origin https://github.com/johndoe/dpo-iqoy-website.git
git branch -M main
git push -u origin main
```

---

## 🌐 STEP 2: Deploy ke Netlify

### Login & Deploy:
1. Buka: https://app.netlify.com
2. Login dengan **GitHub**
3. Klik: **"Add new site"** → **"Import an existing project"**
4. Pilih: **"Deploy with GitHub"**
5. Cari & pilih repository: **dpo-iqoy-website**
6. Netlify otomatis detect config ✅
7. Klik: **"Deploy site"**
8. Tunggu 2-5 menit → **SELESAI!** 🎉

---

## 🖥️ STEP 3: Deploy Backend (WAJIB!)

Website butuh backend untuk Voting & Visitor Counter berfungsi.

### Opsi 1: Railway.app (Tercepat)
```bash
1. Login: https://railway.app (dengan GitHub)
2. New Project → Deploy from GitHub repo
3. Pilih: dpo-iqoy-website
4. Set Root Directory: backend
5. Tambah MongoDB: New → Database → Add MongoDB
6. Deploy! → Copy URL backend
```

### Opsi 2: Render.com
```bash
1. Login: https://render.com (dengan GitHub)
2. New → Web Service
3. Connect repository: dpo-iqoy-website
4. Settings:
   - Name: dpo-backend
   - Root Directory: backend
   - Build: pip install -r requirements.txt
   - Start: uvicorn server:app --host 0.0.0.0 --port $PORT
5. Add MongoDB (gunakan MongoDB Atlas)
6. Deploy! → Copy URL
```

---

## 🔗 STEP 4: Hubungkan Frontend & Backend

Di Netlify:
```bash
1. Dashboard → Site settings → Environment variables
2. Klik: Add a variable
3. Key: REACT_APP_BACKEND_URL
4. Value: https://your-backend.railway.app
   (Ganti dengan URL backend Anda)
5. Save
6. Deploys → Trigger deploy → Deploy site
```

---

## ✅ SELESAI!

Website Anda sudah LIVE! 🎉

**Frontend**: `https://your-site.netlify.app`  
**Backend**: `https://your-backend.railway.app`

---

## 🔄 Update Website (Setelah Edit)

```bash
# Setelah edit file
git add .
git commit -m "Update fitur"
git push origin main

# Netlify otomatis rebuild & deploy! ✨
```

---

## 📱 Test Website

Cek fitur-fitur ini:
- [ ] Visitor counter bertambah
- [ ] Voting berfungsi
- [ ] Share ke WhatsApp/Twitter/Facebook/Telegram
- [ ] Download screenshot
- [ ] Scroll to top button
- [ ] Sound effects & background music
- [ ] Mute/unmute button

---

## ❓ Troubleshooting Cepat

**Build Failed?**
```bash
cd frontend
yarn build
# Cek error, fix, lalu push lagi
```

**API Tidak Berfungsi?**
- Pastikan backend sudah di-deploy
- Cek REACT_APP_BACKEND_URL di Netlify
- Test: buka https://backend-url.railway.app/api/

**CORS Error?**
- Update CORS_ORIGINS di backend env:
  `CORS_ORIGINS=https://your-site.netlify.app`

---

## 🎮 Fitur Website

✅ Visitor Counter  
✅ Voting System (Valid/Tidak Valid)  
✅ Share: WhatsApp, Twitter, Facebook, Telegram  
✅ Download Screenshot  
✅ Scroll to Top  
✅ Background Music + Sound Effects  
✅ Responsive (Mobile & Desktop)  

---

**🚀 Semoga sukses dan websitenya viral!**
