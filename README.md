[README (1).md](https://github.com/user-attachments/files/36871101/README.1.md)
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:6366f1,100:10b981&height=200&section=header&text=InterviewIQ.AI&fontSize=55&fontColor=ffffff&animation=fadeIn" width="100%" alt="InterviewIQ.AI"/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&pause=1000&color=10B981&center=true&vCenter=true&width=600&lines=Upload+your+resume;Answer+out+loud;Get+scored+instantly;Walk+in+confident" alt="Upload, answer, get scored"/>


### Your interviewer never gets tired. Practice until you stop saying “ummm…”

An AI mock interview platform that reads your resume, asks you questions out loud, listens to your answers and tells you how you did.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Firebase](https://img.shields.io/badge/Auth-Firebase-FFCA28?logo=firebase&logoColor=black)
![Razorpay](https://img.shields.io/badge/Payments-Razorpay-0C2451?logo=razorpay&logoColor=white)

</div>

---

**[Features](#-what-it-does) • [Flow](#-how-it-works) • [Scoring](#-inside-the-scoring) • [Setup](#-run-it-locally) • [API](#-api-overview)**

## 🥊 Old way vs InterviewIQ

| 😰 Practising alone | 😎 With InterviewIQ.AI |
|---|---|
| Talking to the mirror | A video interviewer that asks out loud |
| Same questions from Google | Questions built from **your** resume |
| “I think that went well?” | Scores and feedback for every answer |
| No pressure | A ticking timer |

## 👀 Sneak peek

<table>
<tr>
<th width="33%">📄 1. Upload resume</th>
<th width="33%">🤖 2. Live interview</th>
<th width="33%">📊 3. Your report</th>
</tr>
<tr>
<td valign="top">

```
 resume.pdf
 ██████████ 100%

 ✔ React
 ✔ Node.js
 ✔ MongoDB
```

</td>
<td valign="top">

```
 "Tell me about a
  project you are
  proud of."

 ⏱ 00:60
 🎤 ▁▃▅▇▅▃▁
```

</td>
<td valign="top">

```
 Confidence
 ████████░░ 8/10
 Communication
 ███████░░░ 7/10
 Correctness
 █████████░ 9/10
```

</td>
</tr>
</table>

<sub>Illustration of the flow with sample data.</sub>

## ✨ What it does

| | Feature | Details |
|---|---|---|
| 📄 | **Resume analysis** | Upload a PDF; AI picks out your role, experience, skills and projects |
| 🧠 | **Personalised questions** | 5 questions per interview, going from easy to hard |
| 🗣️ | **Talking interviewer** | Video avatar with browser text-to-speech |
| 🎤 | **Voice answers** | Speak your answer using speech recognition, or type it |
| ⏱️ | **Real pressure** | A 60 to 120 second timer on every question |
| 📊 | **Instant scoring** | Confidence, communication and correctness, each out of 10 |
| 📥 | **PDF report** | Download your performance report |
| 🕘 | **History** | Revisit past interviews and track progress |
| 💳 | **Credits** | 100 free on signup, 50 per interview, top up with Razorpay |

## 🔄 How it works

```mermaid
flowchart LR
    A[🔐 Google Sign-in] --> B[📄 Upload Resume]
    B --> C[🧠 AI builds 5 questions]
    C --> D[🎤 Answer by voice or text]
    D --> E[📊 AI scores each answer]
    E --> F[📥 Report and PDF]
```

### 🎬 Behind the scenes

```mermaid
sequenceDiagram
    actor U as You
    participant C as React App
    participant S as Express API
    participant AI as OpenRouter
    participant DB as MongoDB
    U->>C: Upload resume
    C->>S: PDF file
    S->>AI: Extracted text
    AI-->>C: Role, skills, projects (via API)
    C->>S: Start interview
    S->>AI: Ask for 5 questions
    S->>DB: Save interview, deduct 50 credits
    loop Each question
        U->>C: Speak or type answer
        C->>S: Submit answer
        S->>AI: Evaluate
        S->>DB: Save score and feedback
    end
    S-->>C: Final report
```

## 📈 Inside the scoring

```mermaid
pie showData title Weight of each score (%)
    "Confidence" : 33.3
    "Communication" : 33.3
    "Correctness" : 33.3
```

### ⏱️ Difficulty curve

```mermaid
xychart-beta
    title "Time limit per question (seconds)"
    x-axis ["Q1 Easy", "Q2 Easy", "Q3 Medium", "Q4 Medium", "Q5 Hard"]
    y-axis "Seconds" 0 --> 130
    bar [60, 60, 90, 90, 120]
```

## 💳 Plans

| Plan | Price | Credits | Interviews |
|---|---|---|---|
| 🆓 Free | ₹0 | 100 | 2 |
| 🚀 Starter | ₹100 | 150 | 3 |
| 👑 Pro | ₹500 | 650 | 13 |

## 🗃️ Data model

```mermaid
erDiagram
    USER ||--o{ INTERVIEW : takes
    USER ||--o{ PAYMENT : makes
    INTERVIEW ||--|{ QUESTION : contains
```

## 🛠️ Tech stack

- **Frontend:** React 19, Vite, Tailwind CSS 4, Redux Toolkit, React Router, Motion, Recharts, jsPDF
- **Backend:** Node.js, Express 5, MongoDB with Mongoose, JWT cookies, Multer, pdfjs-dist
- **AI:** GPT-4o mini through OpenRouter
- **Services:** Firebase Authentication, Razorpay

## 🚀 Run it locally

**You need:** Node.js 20.19+, a MongoDB database, and Firebase, OpenRouter and Razorpay (test mode) keys.

```bash
git clone https://github.com/subro088/AI-Interview-IQ.git
cd AI-Interview-IQ
```

**Backend**, create `server/.env`:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
OPENROUTER_API_KEY=your_openrouter_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

```bash
cd server
npm install
npm run dev
```

**Frontend**, create `client/.env`:

```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173**. To use your own Firebase project, also update `client/src/utils/firebase.js`.

> 💡 Voice input works best in Google Chrome.

## 📂 Project structure

```
AI-Interview-IQ
├── client/            # React + Vite frontend
│   └── src/
│       ├── components/   # Setup, Interview, Report steps
│       ├── pages/        # Home, History, Pricing
│       └── redux/        # User state
└── server/            # Express API
    ├── controllers/
    ├── models/
    ├── routes/
    └── services/      # OpenRouter and Razorpay
```

## 🔌 API overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/google` | Sign in |
| GET | `/api/auth/logout` | Sign out |
| GET | `/api/user/current-user` | Logged-in user |
| POST | `/api/interview/resume` | Analyse resume |
| POST | `/api/interview/generate-questions` | Start interview |
| POST | `/api/interview/submit-answer` | Score an answer |
| POST | `/api/interview/finish` | Final result |
| GET | `/api/interview/get-interview` | History |
| GET | `/api/interview/report/:id` | One report |
| POST | `/api/payment/order` | Create order |
| POST | `/api/payment/verify` | Verify payment |

## 🗺️ Roadmap

- [ ] Live deployment
- [ ] Server-side validation of pricing plans
- [ ] More interview modes and languages

## 👨‍💻 Author

**Subro Bhattacharjee** · [@subro088](https://github.com/subro088)

<div align="center">

⭐ If this helped you prepare, drop a star!


</div>
