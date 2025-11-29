# Telegram Clone - دليل الـ Deployment و Build

## 🚀 Build للـ Production

### Web Frontend Build

```bash
cd telegram-clone/web

# تشغيل Build
npm run build

# الملفات الجاهزة في:
# telegram-clone/web/build/
```

**الملفات التي سيتم إنشاؤها:**
```
build/
├── index.html
├── static/
│   ├── js/
│   ├── css/
│   └── media/
├── favicon.ico
└── manifest.json
```

### Backend Optimization

```bash
cd telegram-clone/backend

# لا يحتاج build (JavaScript بشكل مباشر)
# فقط تشغيل مع:
NODE_ENV=production npm start
```

### Mobile Build

#### Android APK:
```bash
cd telegram-clone/mobile

# تنظيف
npm run android -- --clean

# Release Build
npm run android -- --variant=release

# الملف سيكون في:
# mobile/android/app/build/outputs/apk/release/app-release.apk
```

#### iOS IPA:
```bash
cd telegram-clone/mobile
npm run ios -- --configuration Release

# أو استخدم Xcode مباشرة
```

---

## 🌐 Deployment على السحابة

### خيار 1: Heroku (Backend)

#### 1. إنشاء حساب على Heroku
```bash
# تثبيت Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# تسجيل الدخول
heroku login
```

#### 2. إنشاء تطبيق
```bash
cd telegram-clone/backend

# إنشاء تطبيق جديد
heroku create your-app-name

# أضف MongoDB Atlas (السحابة)
# https://www.mongodb.com/cloud/atlas

# إضبط المتغيرات البيئية
heroku config:set JWT_SECRET=your-secret-key
heroku config:set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/telegram-clone
heroku config:set NODE_ENV=production
```

#### 3. Deploy
```bash
# Push لـ Heroku
git push heroku main

# اختبر الخادم
heroku logs --tail
```

### خيار 2: Vercel (Web Frontend)

#### 1. تثبيت Vercel CLI
```bash
npm install -g vercel
```

#### 2. Deploy
```bash
cd telegram-clone/web

# تسجيل الدخول
vercel login

# Deploy
vercel

# أو production
vercel --prod
```

#### 3. إعدادات Vercel
في `vercel.json`:
```json
{
  "env": {
    "REACT_APP_API_URL": "@react-app-api-url",
    "REACT_APP_SOCKET_URL": "@react-app-socket-url"
  }
}
```

### خيار 3: AWS (كامل)

#### Backend على EC2:
```bash
# 1. أنشئ instance
# 2. اتصل عبر SSH
ssh -i key.pem ubuntu@your-instance-ip

# 3. ثبت Node.js و MongoDB
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs mongodb

# 4. Upload الملفات
scp -r backend/* ubuntu@your-instance-ip:/home/ubuntu/backend

# 5. تشغيل
pm2 start server.js --name "telegram-backend"
```

#### Frontend على S3 + CloudFront:
```bash
# Build أولاً
cd web && npm run build

# Upload لـ S3
aws s3 sync build/ s3://your-bucket-name/

# تعديل CloudFront CDN
# https://aws.amazon.com/cloudfront/
```

---

## 🔒 إعدادات الأمان للـ Production

### Backend (.env للـ Production)

```env
# تعديل البيانات الحساسة
NODE_ENV=production

# مفاتيح قوية جداً
JWT_SECRET=use-a-very-long-random-string-here-at-least-32-characters
REFRESH_TOKEN_SECRET=another-very-long-random-string-here

# قاعدة البيانات الموثوقة
MONGODB_URI=mongodb+srv://username:strong-password@cluster.mongodb.net/telegram-clone?retryWrites=true&w=majority

# CORS محدود
CORS_ORIGIN=https://your-domain.com,https://www.your-domain.com
```

### قم بإضافة HTTPS

على Heroku:
```bash
# Heroku يوفر HTTPS مجاناً تلقائياً
```

على AWS:
```bash
# استخدم AWS Certificate Manager (مجاني)
# وربطه مع CloudFront
```

### Security Headers

أضف إلى `backend/server.js`:
```javascript
import helmet from 'helmet';

app.use(helmet());
app.use(helmet.hsts({ maxAge: 31536000, includeSubDomains: true }));
```

---

## 📊 Monitoring و Logging

### استخدام PM2 (للـ Backend)

```bash
npm install -g pm2

# تشغيل مع PM2
cd backend
pm2 start server.js --name "telegram"

# Restart تلقائي
pm2 startup
pm2 save

# مراقبة
pm2 monit
```

### استخدم Sentry للـ Error Tracking

```bash
npm install @sentry/node

# أضف في server.js:
import * as Sentry from "@sentry/node";
Sentry.init({ dsn: "your-sentry-dsn" });
```

---

## 📱 Deploy Mobile App

### Google Play Store (Android)

```bash
cd mobile/android

# 1. إنشاء keystore
keytool -genkey -v -keystore my-release-key.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias my-key-alias

# 2. Sign APK
./gradlew assembleRelease

# 3. Upload لـ Google Play Console
# https://play.google.com/console
```

### Apple App Store (iOS)

```bash
# استخدم Xcode
# Product → Scheme → Release
# Product → Archive

# أو من Terminal:
cd mobile
xcodebuild -workspace ios/TelegramClone.xcworkspace \
  -scheme TelegramClone -configuration Release \
  -derivedDataPath build
```

---

## 🔄 CI/CD Pipeline (GitHub Actions)

أنشئ `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Backend Tests
        run: |
          cd backend
          npm install
          npm test
      
      - name: Web Build
        run: |
          cd web
          npm install
          npm run build
      
      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: |
          npm install -g vercel
          vercel --prod --token $VERCEL_TOKEN
```

---

## ✅ قائمة التحقق قبل Launch

- [ ] جميع Environment Variables معرّفة
- [ ] MongoDB موثوق (Atlas)
- [ ] HTTPS مفعل
- [ ] Security Headers مفعلة
- [ ] Backup Strategy موجودة
- [ ] Monitoring Setup
- [ ] Error Tracking Setup
- [ ] Load Testing تم
- [ ] Security Audit تم

---

## 📊 أداء الإنتاج

### Monitoring Backend
```bash
# استخدم: Datadog, New Relic, CloudWatch
```

### Monitoring Frontend
```bash
# استخدم: Google Analytics, Sentry
```

### Database Monitoring
```bash
# MongoDB Atlas Dashboard
```

---

استمتع بـ Telegram Clone في الإنتاج! 🚀
