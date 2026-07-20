# 🚀 KarGoo - AI-Powered Home Service Marketplace

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss)
![Google Gemini](https://img.shields.io/badge/Google-Gemini_AI-orange)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 Project Overview

KarGoo is an AI-powered marketplace that connects customers with skilled local workers such as electricians, plumbers, carpenters, painters, cleaners, AC technicians, and appliance repair technicians.

The platform helps users quickly find the right professional for their home maintenance problems while using Google Gemini AI to recommend the most suitable worker based on the customer's description.

This project was built as an original end-to-end AI application for the **Final Project – Ship Your AI App** assignment.

---

# 🎯 The Problem

Finding trustworthy skilled workers in many communities is still difficult.

People often rely on:

- Asking friends or relatives
- WhatsApp groups
- Facebook posts
- Word of mouth

This process is slow, unreliable, and frustrating, especially during urgent situations.

---

# 💡 The Solution

KarGoo provides a simple platform where users can:

- Search skilled workers
- Browse service categories
- View worker profiles
- Get AI-powered recommendations for their home maintenance problems
- Receive an estimated visit fee before contacting a worker

This makes finding the right professional much faster and easier.

---

# 🌐 Live Demo

### 🚀 Live Application

https://kargoo-black.vercel.app/

### 💻 GitHub Repository

https://github.com/ayaztokyu-hub/kargoo

---

# ✨ Features

## 🏠 Home Page

- Modern responsive landing page
- Clean user interface
- Professional hero section

## 🔍 Search Workers

Users can search workers by service.

## 🗂 Filter Workers

Browse workers using service categories.

## 👷 Worker Cards

Each worker card displays:

- Worker name
- Profession
- Rating
- Experience
- Location

## 📄 Worker Details

Detailed worker information including:

- Skills
- Experience
- Contact details
- Ratings

## ⭐ Featured Workers

Highlights experienced and highly-rated workers.

## 🤖 AI Worker Recommendation

Users describe their home maintenance problem.

The AI recommends:

- Best worker type
- Reason for recommendation
- Estimated visit fee (PKR)

Example:

**Customer Input**

> "My AC is leaking water."

**AI Response**

```
🔧 Worker:
AC Technician

📝 Reason:
The issue indicates a possible drainage or cooling system problem.

💰 Estimated Fee:
PKR 1,500–2,500
```

---

# 🧠 AI Feature

KarGoo uses **Google Gemini 3 Flash** to analyze customer problems.

Instead of simply searching categories, the AI understands the user's description and recommends the most appropriate worker.

## AI Workflow

1. User describes a home maintenance issue.
2. The request is sent to the Gemini API.
3. Gemini analyzes the problem.
4. AI identifies the correct worker.
5. AI explains the recommendation.
6. AI estimates the expected visit fee.

---

# 📝 AI Instructions (System Prompt)

The AI assistant is instructed to:

- Act as KarGoo's home service advisor.
- Read and understand the customer's maintenance problem.
- Recommend the most suitable worker category.
- Explain why that worker is appropriate.
- Estimate a reasonable visit fee in Pakistani Rupees (PKR).
- Return responses in a consistent and easy-to-read format.

Supported worker categories include:

- Electrician
- Plumber
- Painter
- Carpenter
- Cleaner
- AC Technician
- Appliance Repair Technician

---

# 🛠 Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript

## Styling

- Tailwind CSS

## Artificial Intelligence

- Google Gemini 3 Flash API

## Deployment

- Vercel

## Development Tools

- Visual Studio Code
- Git
- GitHub

---

# 📷 Application Screenshots

> Replace these placeholders with your screenshots.

## 🏠 Home Page

![Home](screenshots/home.png)

---

## 🔍 Search & Worker Listing

![Workers](screenshots/workers.png)

---

## 👷 Worker Details

![Worker Details](screenshots/details.png)

---

## 🤖 AI Recommendation

![AI Feature](screenshots/ai.png)

---

# 📂 Project Structure

```
kargoo/
│
├── app/
│   ├── api/
│   ├── worker/
│   └── page.tsx
│
├── components/
│
├── public/
│
├── styles/
│
├── lib/
│
├── package.json
│
└── README.md
```

---

# ⚙️ Installation

Clone the repository.

```bash
git clone https://github.com/ayaztokyu-hub/kargoo.git
```

Move into the project folder.

```bash
cd kargoo
```

Install dependencies.

```bash
npm install
```

---

# 🔐 Environment Variables

Create a `.env.local` file.

```env
GEMINI_API_KEY=YOUR_API_KEY
```

> **Important:** Never commit API keys or secrets to GitHub.

---

# ▶️ Run the Project

Start the development server.

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 🚀 Deployment

The application is deployed using **Vercel**.

Environment variables are securely configured within the Vercel dashboard.

---

# 🎓 What I Learned

During this project I learned:

- Building a complete Next.js application
- Creating reusable React components
- Using Tailwind CSS for responsive UI
- Integrating Google Gemini AI APIs
- Working with server-side API routes
- Managing environment variables securely
- Deploying production applications using Vercel
- Organizing a real-world project using Git and GitHub

---

# 🔮 Future Improvements

Possible future enhancements include:

- User authentication
- Worker registration portal
- Customer booking system
- Real-time chat
- Online payments
- Location-based worker search
- Reviews and feedback
- Admin dashboard
- AI multilingual support

---

# ✅ Assignment Requirements Checklist

| Requirement | Status |
|------------|--------|
| Original Idea | ✅ |
| Solves a Real Problem | ✅ |
| Complete Working Application | ✅ |
| AI-Powered Feature | ✅ |
| Public GitHub Repository | ✅ |
| Live Deployment | ✅ |
| Responsive Design | ✅ |
| Environment Variables Used | ✅ |
| Professional README | ✅ |

---

# 👨‍💻 Author

**Ayaz Ahmed**

BS Commerce Student

GitHub:
https://github.com/ayaztokyu-hub

---

# 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgements

This project was developed as part of the **Final Project – Ship Your AI App** assignment.

Special thanks to:

- Next.js
- React
- Tailwind CSS
- Google Gemini AI
- Vercel
- GitHub

---

⭐ If you found this project interesting, consider giving it a star on GitHub.
