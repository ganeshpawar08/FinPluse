# 📊 FinPluse: Next-Gen Financial Telemetry Engine

FinPluse is a production-grade web terminal built using **Next.js 14/15 App Router** architecture designed to log user ledger matrices, render dynamic asset columns, parse physical bills using **Groq Vision Multi-Modal AI Frameworks**, and display live telemetry graphs via **Recharts**.

---

## 🛠️ Project Specifications & Structural Guideline Review
Developed exactly as per core architectural guidelines under evaluation by **Prathamesh Sir**.

### 🌟 Completed Implementations Matrix
1. **Dynamic Custom Column Engine:** Local-safe system allows configuration of dynamic financial metrics (Income, Expenses, Investment, Savings Goal, Assets, Debts/Loans) dynamically update ledger architecture without table mutations.
2. **Inline Ledger Modifier (Task 1 Complete):** Production table row interface allows users to switch to real-time inputs, modifying transaction weights dynamically.
3. **Groq Vision Receipt Scanner (Task 3 Complete):** Integration utilizing Next.js Serverless API endpoints mapping incoming base64 documents into `llama-3.2-11b-vision-instruct` fallback engines for structured telemetry autofill.
4. **Interactive Dashboard Charts (Task 4 Complete):** Recharts implementation visually plotting core metrics density allocation vectors and monthly inflow/outflow trends cleanly inside a responsive dark UI canvas.
5. **AI Cognitive Wealth Engine (Task 5 Complete):** Cloud text intelligence system scanning transaction records to deliver ultra-precise saving optimizations.
6. **Resend Email Integrations (Task 6 Complete):** Automated API server routes structured transaction payloads straight to email boxes using verified notification triggers.

---

## 🚀 Environment Variables Setup (`.env.local`)
Create a `.env.local` file inside the root folder and define the following security tokens:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_endpoint
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_public_key
GROQ_API_KEY=your_active_groq_console_secret_token
RESEND_API_KEY=your_active_resend_email_secret_token