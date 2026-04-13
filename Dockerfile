# הגדרת סביבת עבודה מבוססת Node.js
FROM node:18-alpine

# יצירת תיקייה בתוך הקונטיינר שבה הכל ישב
WORKDIR /usr/src/app

# === הפתרון הסופי לנטפרי ===
# הפקודה הזו מכבה את בדיקות התעודה (SSL) בתוך הקונטיינר 
# כך שפריזמה תוכל להוריד קבצים בלי להיחסם
ENV NODE_TLS_REJECT_UNAUTHORIZED=0
# ============================

# העתקת קבצי ניהול הפרויקט
COPY package*.json ./
COPY prisma ./prisma/

# התקנת ספריות ויצירת פריזמה מחדש (עכשיו זה יעבור חלק)
RUN npm install
RUN npx prisma generate

# העתקת שאר קבצי הפרויקט
COPY . .

# הפקודה שתרוץ באופן אוטומטי כשהסביבה תעלה
CMD ["sh", "-c", "npx prisma db push && node main.js"]