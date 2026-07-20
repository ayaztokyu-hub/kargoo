# 🚀 KarGoo - AI-Powered Home Service Marketplace

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss)
![Google Gemini](https://img.shields.io/badge/Google-Gemini_AI-orange)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)

## 📖 Project Overview
KarGoo is an AI-powered marketplace that helps users find skilled home service workers and uses **Google Gemini 3 Flash Preview** to recommend the most suitable worker based on a user's problem.

## 🎯 Problem
In many Pakistani communities, finding reliable electricians, plumbers, carpenters, painters, cleaners, or AC technicians often depends on personal contacts, WhatsApp groups, or social media. This process is slow and unreliable.

## 💡 Solution
KarGoo provides a simple interface to browse workers and an AI assistant that analyzes a customer's issue and recommends:
- Worker type
- Reason
- Estimated visit fee (PKR)

## 🌐 Live Demo
- Live App: https://kargoo-black.vercel.app/
- GitHub: https://github.com/ayaztokyu-hub/kargoo

## ✨ Features
- Responsive homepage
- Search workers
- Filter by category
- Worker cards
- Worker detail page
- Featured workers
- AI-powered worker recommendation
- Secure environment variable configuration

## 🤖 AI Feature
The application uses **Google Gemini 3 Flash Preview**.

### AI Instructions
The AI is instructed to:
- Read the user's home maintenance problem.
- Recommend the most suitable worker.
- Explain the reason.
- Estimate a visit fee in PKR.
- Respond in a consistent format.

Supported workers:
- Electrician
- Plumber
- Painter
- Carpenter
- Cleaner
- AC Technician
- Appliance Repair Technician

## 🛠 Tech Stack
| Category | Technology |
|---|---|
| Framework | Next.js 16 |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI | Google Gemini 3 Flash Preview |
| Deployment | Vercel |
| Version Control | Git & GitHub |

## 📷 Screenshots
![image alt](https://raw.githubusercontent.com/ayaztokyu-hub/kargoo/0bcdb4e5ec188113a6c4f1b03b82a3324c2efcba/Screenshot%20(16).png)
![image alt](https://raw.githubusercontent.com/ayaztokyu-hub/kargoo/0bcdb4e5ec188113a6c4f1b03b82a3324c2efcba/Screenshot%20(11).png)
![image alt](https://raw.githubusercontent.com/ayaztokyu-hub/kargoo/0bcdb4e5ec188113a6c4f1b03b82a3324c2efcba/Screenshot%20(14).png )
![image alt](https://raw.githubusercontent.com/ayaztokyu-hub/kargoo/0bcdb4e5ec188113a6c4f1b03b82a3324c2efcba/Screenshot%20(14).png )


## 📂 Project Structure
```text
app/
components/
public/
README.md
package.json
```

## ⚙️ Installation
```bash
git clone https://github.com/ayaztokyu-hub/kargoo.git
cd kargoo
npm install
```

## 🔐 Environment Variables
Create `.env.local`
```env
GEMINI_API_KEY=YOUR_API_KEY
```

## ▶️ Run
```bash
npm run dev
```

## 🚀 Deployment
Deployed on Vercel with environment variables configured securely.

## 🎓 What I Learned
- Next.js development
- React components
- Tailwind CSS
- Google Gemini API integration
- API routes
- Environment variables
- Git & GitHub
- Vercel deployment

## 🔮 Future Improvements
- Authentication
- Booking system
- Chat
- Reviews
- Maps
- Payments
- Admin dashboard

## ✅ Assignment Checklist
- ✅ Original idea
- ✅ Solves a real problem
- ✅ Complete working app
- ✅ AI feature
- ✅ Public GitHub repository
- ✅ Live deployment
- ✅ Professional README

## 👨‍💻 Author
**Ayaz Ahmed**

GitHub: https://github.com/ayaztokyu-hub

## 📄 License
MIT License
