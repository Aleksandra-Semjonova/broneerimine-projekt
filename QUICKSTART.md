# 🚀 Kiire Alustamise Juhend

## Samm-sammult installeerimine

### 1. Kontrolli nõudeid
```bash
node --version  # Peaks olema v14+
npm --version
mongod --version  # MongoDB peab olema installitud
```

### 2. MongoDB käivitamine

**Windows:**
```bash
# Ava Command Prompt administraatorina
net start MongoDB
# või
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath="C:\data\db"
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
sudo systemctl status mongod
```

### 3. Projekti seadistamine
```bash
# Klooni projekt
git clone https://github.com/Aleksandra-Semjonova/broneerimine-projekt.git
cd broneerimine-projekt

# Installi sõltuvused
npm install

# Kontrolli .env faili seadeid (valikuline)
# Muuda JWT_SECRET ja e-posti seadeid vajadusel
```

### 4. Andmebaasi täitmine testidaatidega
```bash
node seed.js
```

See loob:
- Admin kasutaja: `admin@salon.ee` / `admin123`
- 2 testiklienti: `maria@test.ee` / `test123` ja `kati@test.ee` / `test123`
- 10 teenust (juuksur, kosmeetika, maniküür, jne)
- Mõned testbroneeringud

### 5. Serveri käivitamine
```bash
npm start
# või arendusrežiimis:
npm run dev
```

### 6. Rakenduse avamine

Ava veebilehitseja ja mine:
- **Pealeht:** http://localhost:3000
- **API dokumentatsioon:** http://localhost:3000/api-docs

## 📱 Kasutamine

### Registreerimine / Sisselogimine
1. Ava http://localhost:3000
2. Registreeru või logi sisse olemasoleva testikontoga
3. Sind suunatakse automaatselt dashboard'i

### Broneeringu tegemine (klient)
1. Logi sisse
2. Vali teenus teenuste nimekirjast
3. Vali kuupäev
4. Vali vaba aeg
5. Lisa märkused (valikuline)
6. Vajuta "Kinnita broneering"

### Broneeringute haldamine (admin)
1. Logi sisse admin kontoga
2. Vajuta "Admin" tabule
3. Näed kõiki broneeringuid
4. Saad lisada uusi teenuseid
5. Saad tühistada igasuguseid broneeringuid

## 🔑 Testikontod

**Administrator:**
- E-post: `admin@salon.ee`
- Parool: `admin123`
- Õigused: Kõik broneeringud, teenuste haldamine

**Klient 1:**
- E-post: `maria@test.ee`
- Parool: `test123`
- Õigused: Oma broneeringud

**Klient 2:**
- E-post: `kati@test.ee`
- Parool: `test123`
- Õigused: Oma broneeringud

## 📊 API Testimine

### Postman'is:

1. **Registreeri kasutaja:**
```
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "nimi": "Test User",
  "email": "test@example.com",
  "parool": "test123",
  "telefon": "+372 5555 1234"
}
```

2. **Logi sisse:**
```
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "parool": "test123"
}
```

3. **Saa teenused (ei vaja autentimist):**
```
GET http://localhost:3000/api/teenused
```

4. **Loo broneering (vajab tokenit):**
```
POST http://localhost:3000/api/broneeringud
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "teenus": "TEENUSE_ID",
  "kuupäev": "2024-12-15",
  "algusaeg": "14:00",
  "märkused": "Test märkus"
}
```

## 🐛 Levinud Probleemid

### "Cannot connect to MongoDB"
```bash
# Kontrolli, kas MongoDB töötab
# Windows:
net start MongoDB

# Mac/Linux:
sudo systemctl status mongod
```

### "Port 3000 already in use"
```bash
# Muuda .env failis:
PORT=3001
```

### "Invalid token"
```bash
# Kustuta localStorage ja logi uuesti sisse
# Või kontrolli, kas JWT_SECRET on .env failis
```

## 📚 Täpsem Dokumentatsioon

Vaata `README.md` faili täielikuma dokumentatsiooni jaoks.

## 🎯 Projekti Omadused

✅ JWT autentimine  
✅ Rollipõhine juurdepääs (klient vs admin)  
✅ MongoDB andmebaas  
✅ RESTful API  
✅ Swagger dokumentatsioon  
✅ Vabad ajad kalender  
✅ 24h tühistamisreegel  
✅ E-posti meeldetuletused (konfigureeritav)  
✅ Responsive frontend  

## 💡 Näpunäited

- Kasuta Swagger UI'd (`/api-docs`) API testimiseks
- Admin saab luua uusi teenuseid dashboard'is
- Kliendid saavad tühistada ainult 24h või rohkem enne broneeringut
- Meeldetuletused saadetakse iga päev kell 10:00 (cron job)

---

Kui midagi ei tööta, vaata `README.md` või kontrolli console'i logisid!
