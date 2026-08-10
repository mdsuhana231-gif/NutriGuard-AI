# 🌸 NutriGuard AI

### AI-Powered Supplement Safety & Women's Health Companion

> **Know what you take. Understand what changes. Stay informed.**

NutriGuard AI is a mobile-first women's health application designed to help users understand dietary supplements, identify potential supplement–medication interactions, detect duplicate ingredients, track menstrual health, and receive evidence-aware AI insights.

## ✨ Key Features

- 💊 **Supplement Scanner** — Scan or upload supplement labels and extract ingredients and dosage information.
- ⚠️ **Supplement Safety Analysis** — Identify potential ingredient, dosage, and safety concerns.
- 🔍 **Medication Interaction Checker** — Review potential supplement–medication interactions.
- 🔄 **Duplicate Ingredient Detection** — Detect overlapping ingredients across multiple supplements.
- 🌸 **Menstrual Health Tracking** — Track periods, cycle length, flow, symptoms, and supplement timelines.
- 📊 **Health Timeline** — Visualize supplements, cycles, symptoms, and safety events over time.
- 🤖 **AI Insights** — Generate evidence-aware explanations from structured findings and retrieved information.
- 👨‍👩‍👧 **Guardian / Trusted Person** — Optionally connect a parent, guardian, caregiver, or trusted person using a secure invitation flow.
- 🔐 **Privacy Controls** — Users control exactly what information a connected guardian can access.
- 🚨 **Safety Alerts & SOS** — Support important safety notifications and optional guardian emergency alerts.

## 🧠 How It Works

```text
User
 ↓
Supplement Scan / Health Data
 ↓
Ingredient Extraction
 ↓
Supplement & Medication Data
 ↓
Risk / Interaction Engine
 ↓
Evidence Retrieval
 ↓
AI Explanation
 ↓
Personalized Safety Insight
```

The AI is designed to explain structured findings rather than independently invent medical conclusions.

## 🌸 Women's Health

Users can record:

- Period start and end dates
- Cycle length
- Flow
- Symptoms
- Supplement start and stop dates

NutriGuard AI can highlight temporal patterns between supplementation and reported menstrual changes.

> **Important:** A change observed after supplementation does not prove that the supplement caused the change.

## 👨‍👩‍👧 Guardian System

Guardian connection uses an approval-based flow:

```text
User
 ↓
Generate 6-digit code
 ↓
Guardian enters code
 ↓
Connection request
 ↓
User approves
 ↓
User selects permissions
 ↓
Guardian connected
```

Available permissions can include:

- Safety alerts
- Supplement information
- Supplement risk status
- Medication interaction warnings
- Menstrual cycle summary
- Symptoms
- Health timeline

Guardian access can be revoked by the primary user at any time.

## 🏗️ Architecture

```text
                 NutriGuard AI
                       │
          ┌────────────┴────────────┐
          │                         │
      Frontend                   Backend
          │                         │
      React / UI              Server / API
          │                         │
          └────────────┬────────────┘
                       │
                    Database
                       │
          ┌────────────┼────────────┐
          │            │            │
     Supplements     Users      Health Data
          │            │            │
          └────────────┼────────────┘
                       │
                  Risk Engine
                       │
                Evidence / RAG
                       │
                    Gemini
                       │
                AI Explanation
```

## 🛠️ Technology Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Mobile-first UI

### Backend
- Node.js
- Server-side API architecture

### Database
- Firebase / Firestore

### AI
- Google Gemini
- Retrieval-Augmented Generation (RAG)

### Computer Vision
- OCR for supplement-label extraction

### Authentication
- Firebase Authentication

### Design & Development
- Google Stitch
- Google AI Studio
- GitHub

## 🔐 Safety & Privacy

NutriGuard AI is a **health information and safety-awareness platform**.

It does **not**:

- Diagnose medical conditions
- Prescribe medication
- Tell users to stop prescribed medication
- Claim that a supplement definitely caused a menstrual change
- Replace a qualified healthcare professional

Example:

**Instead of:**

> "This supplement caused your irregular period."

**NutriGuard AI should say:**

> "A change in menstrual pattern was observed after supplementation began. Timing alone does not establish causation."

Potentially concerning situations should encourage the user to consult an appropriate healthcare professional.

## 🚀 Development Roadmap

### Phase 1 — Foundation
- [ ] Authentication
- [ ] User profiles
- [ ] Database
- [ ] Dashboard
- [ ] API architecture

### Phase 2 — Supplement Intelligence
- [ ] Supplement database
- [ ] Ingredient database
- [ ] Supplement scanner
- [ ] OCR
- [ ] Ingredient extraction
- [ ] Dosage analysis
- [ ] Duplicate ingredient detection

### Phase 3 — Safety Engine
- [ ] Medication interaction checker
- [ ] Evidence retrieval
- [ ] Risk classification
- [ ] AI explanations

### Phase 4 — Women's Health
- [ ] Menstrual tracking
- [ ] Symptom tracking
- [ ] Supplement timeline
- [ ] Pattern detection

### Phase 5 — Guardian System
- [ ] Guardian invitation
- [ ] 6-digit connection code
- [ ] User approval
- [ ] Permission management
- [ ] Guardian dashboard
- [ ] Safety alerts
- [ ] Access history
- [ ] Revoke access

### Phase 6 — Production
- [ ] Security testing
- [ ] Privacy review
- [ ] AI safety testing
- [ ] Performance optimization
- [ ] Deployment

## 📱 Main User Flow

```text
App Open
 ↓
NutriGuard AI Splash
 ↓
Welcome
 ↓
Sign Up / Login
 ↓
Profile Setup
 ↓
Health Goals
 ↓
Medication & Supplement Setup
 ↓
Menstrual Tracking Setup
 ↓
Dashboard
 ↓
Scan Supplement
 ↓
Analyze Ingredients
 ↓
Check Interactions
 ↓
AI Safety Insights
 ↓
Track Menstrual Health
 ↓
Optional Guardian Support
```

## 📌 Project Status

🚧 **Currently in active development**

The project is being developed from a mobile-first UI into a full-stack AI health-tech application.

## ⚠️ Disclaimer

NutriGuard AI is intended for informational and safety-awareness purposes only.

It is not a medical diagnostic system and does not replace professional medical advice. Users should consult a qualified healthcare professional for personalized medical decisions.

## 🌟 Vision

> **Don't just tell users what a supplement contains. Help them understand what it means in their context.**

NutriGuard AI combines:

**AI + Supplement Intelligence + Women's Health + Explainability + Privacy**

---

### 🌸 NutriGuard AI

**Know what you take. Understand what changes. Stay informed.**

