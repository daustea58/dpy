# 🚀 Panduan Deploy ke GitHub dan Netlify

## 📋 Daftar Isi
1. [Persiapan](#persiapan)
2. [Upload ke GitHub](#upload-ke-github)
3. [Deploy ke Netlify](#deploy-ke-netlify)
4. [Deploy Backend](#deploy-backend)
5. [Troubleshooting](#troubleshooting)

---

## 🛠️ Persiapan

### 1. Install Git (jika belum ada)
```bash
# Cek apakah Git sudah terinstall
git --version

# Jika belum, download dari: https://git-scm.com/downloads
```

### 2. Buat Akun GitHub
- Buka https://github.com
- Klik **Sign Up** dan buat akun gratis
- Verifikasi email Anda

### 3. Buat Akun Netlify
- Buka https://netlify.com
- Klik **Sign Up** 
- **Pilih: "Sign up with GitHub"** (lebih mudah untuk deployment)

---

## 📤 Upload ke GitHub

### Langkah 1: Inisialisasi Git di Project Anda

```bash
# Masuk ke folder project
cd /path/to/dpo-iqoy-website

# Initialize git (jika belum)
git init

# Tambahkan semua file ke staging
git add .

# Commit pertama
git commit -m "Initial commit: DPO Website dengan fitur lengkap"
```

### Langkah 2: Buat Repository di GitHub

1. Buka https://github.com
2. Klik tombol **"+"** di pojok kanan atas → **"New repository"**
3. Isi form:
   - **Repository name**: `dpo-iqoy-website` (atau nama yang Anda inginkan)
   - **Description**: "DPO Website - Dicari Pakek Otak Mobile Legends"
   - **Public** atau **Private** (pilih sesuai keinginan)
   - ❌ **JANGAN** centang "Add a README file"
4. Klik **"Create repository"**

### Langkah 3: Push ke GitHub

Setelah repository dibuat, GitHub akan menampilkan instruksi. Jalankan command ini di terminal:

```bash
# Tambahkan remote GitHub (ganti USERNAME dan REPO_NAME dengan milik Anda)
git remote add origin https://github.com/USERNAME/dpo-iqoy-website.git

# Rename branch ke main (jika masih master)
git branch -M main

# Push ke GitHub
git push -u origin main
```

**Contoh:**
```bash
git remote add origin https://github.com/johndoe/dpo-iqoy-website.git
git branch -M main
git push -u origin main
```

### Langkah 4: Verifikasi Upload

- Buka repository Anda di GitHub
- Pastikan semua file sudah terupload
- Anda akan melihat folder: `frontend/`, `backend/`, `netlify.toml`, dll.

---

## 🌐 Deploy ke Netlify

### Opsi 1: Deploy via GitHub (Recommended)

#### Langkah 1: Login ke Netlify
1. Buka https://app.netlify.com
2. Login menggunakan GitHub

#### Langkah 2: Import Project
1. Klik **"Add new site"** → **"Import an existing project"**
2. Pilih **"Deploy with GitHub"**
3. Authorize Netlify untuk akses GitHub Anda
4. Pilih repository: **dpo-iqoy-website**

#### Langkah 3: Configure Build Settings
Netlify akan otomatis mendeteksi konfigurasi dari `netlify.toml`, tapi pastikan:

- **Base directory**: `frontend`
- **Build command**: `yarn build`
- **Publish directory**: `frontend/build`
- **Node version**: `18`

#### Langkah 4: Deploy!
1. Klik **"Deploy site"**
2. Tunggu 2-5 menit sampai build selesai
3. Netlify akan memberikan URL otomatis: `https://random-name-123.netlify.app`

#### Langkah 5: Custom Domain (Optional)
1. Di dashboard Netlify → **"Domain settings"**
2. Klik **"Add custom domain"**
3. Ikuti instruksi untuk setting domain Anda

### Opsi 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login ke Netlify
netlify login

# Deploy
cd /path/to/dpo-iqoy-website
netlify deploy

# Follow the prompts:
# - Create & configure a new site
# - Choose team
# - Site name (optional)
# - Publish directory: frontend/build

# Production deploy
netlify deploy --prod
```

---

## 🖥️ Deploy Backend

⚠️ **PENTING:** Netlify **hanya untuk frontend**. Backend FastAPI + MongoDB harus di-deploy terpisah.

### Opsi 1: Railway.app (Recommended - Gratis)

#### Langkah 1: Buat Akun
1. Buka https://railway.app
2. Sign up dengan GitHub

#### Langkah 2: Deploy Backend
1. Klik **"New Project"** → **"Deploy from GitHub repo"**
2. Pilih repository: **dpo-iqoy-website**
3. Railway akan otomatis detect FastAPI

#### Langkah 3: Configure
1. Set **Root Directory**: `backend`
2. Set **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
3. Add MongoDB:
   - Klik **"New"** → **"Database"** → **"Add MongoDB"**
   - Railway akan otomatis generate `MONGO_URL`

#### Langkah 4: Environment Variables
Di Railway dashboard → Variables, tambahkan:
```
DB_NAME=test_database
CORS_ORIGINS=https://your-netlify-site.netlify.app
```

#### Langkah 5: Get Backend URL
- Railway akan memberikan URL: `https://your-app.railway.app`
- Copy URL ini

### Opsi 2: Render.com (Gratis)

1. Buka https://render.com
2. Sign up dengan GitHub
3. **New** → **Web Service**
4. Connect repository
5. Configure:
   - **Name**: dpo-backend
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
6. Add MongoDB (gunakan MongoDB Atlas gratis)
7. Deploy!

---

## 🔗 Hubungkan Frontend ke Backend

Setelah backend di-deploy, update environment variable frontend:

### Update di Netlify:
1. Buka dashboard Netlify
2. **Site settings** → **Environment variables**
3. Add variable:
   ```
   Key: REACT_APP_BACKEND_URL
   Value: https://your-backend-url.railway.app
   ```
4. **Save** → **Trigger deploy** (rebuild site)

### Update di Local:
Edit `/frontend/.env`:
```env
REACT_APP_BACKEND_URL=https://your-backend-url.railway.app
```

---

## 🐛 Troubleshooting

### Error: "Build failed"
**Solusi:**
```bash
# Cek apakah build berhasil di local
cd frontend
yarn install
yarn build

# Jika error, fix dulu sebelum push ke GitHub
```

### Error: "API calls failing"
**Masalah:** Backend URL tidak benar atau backend belum di-deploy

**Solusi:**
1. Pastikan `REACT_APP_BACKEND_URL` sudah diset di Netlify
2. Test backend URL di browser: `https://your-backend.railway.app/api/`
3. Harus return: `{"message": "Hello World"}`

### Error: "MongoDB connection failed"
**Solusi:**
1. Pastikan MongoDB service running (Railway/Atlas)
2. Cek `MONGO_URL` di backend environment variables
3. Pastikan IP whitelist (jika pakai MongoDB Atlas)

### Error: "CORS Error"
**Solusi:**
Edit `CORS_ORIGINS` di backend environment:
```
CORS_ORIGINS=https://your-site.netlify.app,http://localhost:3000
```

---

## 📝 Command Cheat Sheet

### Git Commands
```bash
# Check status
git status

# Add semua perubahan
git add .

# Commit
git commit -m "Your message"

# Push ke GitHub
git push origin main

# Pull update terbaru
git pull origin main
```

### Update Website (Setelah Edit)
```bash
# 1. Commit changes
git add .
git commit -m "Update: tambah fitur baru"

# 2. Push ke GitHub
git push origin main

# 3. Netlify akan otomatis rebuild & deploy!
# (Jika setup continuous deployment)
```

---

## ✅ Checklist Deployment

- [ ] Project sudah di-upload ke GitHub
- [ ] Frontend di-deploy ke Netlify
- [ ] Backend di-deploy ke Railway/Render
- [ ] MongoDB setup (Railway atau Atlas)
- [ ] Environment variables diset dengan benar
- [ ] Website bisa diakses dan fitur berjalan
- [ ] API calls dari frontend ke backend sukses
- [ ] Test semua fitur: Voting, Visitor Counter, Share, Download

---

## 🎉 Selesai!

Website Anda sekarang sudah online! 

**Frontend URL**: `https://your-site.netlify.app`  
**Backend URL**: `https://your-backend.railway.app`

Share ke teman-teman dan biarkan mereka menikmati website DPO Anda! 🚀

---

## 📞 Butuh Bantuan?

Jika ada error atau pertanyaan:
1. Cek log di Netlify Dashboard → Deploys → Deploy log
2. Cek log di Railway Dashboard → Deployments → Logs
3. Google error message yang muncul
4. Tanya di forum: Netlify Community, Railway Discord

**Semoga berhasil! 🎮🔥**
