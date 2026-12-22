# Pollify — Real-Time Polling Platform

\<p align="center"> A modern and responsive polling platform where people can create polls, share opinions, vote, and explore community results in real time. \</p>

\<p align="center"> \<a href="[https://pollify-hamid.vercel.app/](https://pollify-hamid.vercel.app/)">Live Demo\</a> • \<a href="[https://github.com/HamidKhan-27/Pollify](https://github.com/HamidKhan-27/Pollify)">GitHub Repository\</a> \</p>

---

## Overview

**Pollify** is a web-based polling application built with React and Firebase. It allows users to participate in polls, create their own polls, share poll links, and view voting results.

The platform supports both guest visitors and registered users, providing a simple way to collect opinions and explore community preferences.

## Features

### Authentication

- User registration and login.
- Firebase Authentication.
- Anonymous guest access.
- Email verification support.
- Protected routes for restricted features.

### Poll Management

- Create polls with multiple options.
- Explore available polls.
- View individual poll details.
- My Polls dashboard to manage and view created polls.
- Active and expired poll status indicators.

### Voting System

- Cast votes on available polls.
- One vote per authenticated user per poll.
- Real-time voting results.
- Vote counts and total votes.
- Firebase Firestore transactions for vote updates.

### Poll Sharing

- Copy poll links.
- Share polls using native device sharing when available.
- QR code generation for easy poll access.

### User Interface

- Responsive design.
- Mobile-friendly navigation.
- Loading, error, and empty states.
- Clean and consistent styling.

## Tech Stack

| Technology              | Purpose                        |
| ----------------------- | ------------------------------ |
| React 19                | Frontend UI                    |
| Vite                    | Development and build tool     |
| React Router DOM        | Client-side routing            |
| Firebase Authentication | User authentication            |
| Cloud Firestore         | Database and voting data       |
| Lucide React            | Icons                          |
| qrcode.react            | QR code generation             |
| CSS3                    | Styling and responsive layouts |
| Vercel                  | Deployment                     |

## Live Demo

**Try Pollify:** [https://pollify-hamid.vercel.app/](https://pollify-hamid.vercel.app/)

## Getting Started

Follow these steps to run Pollify locally.

### 1. Clone the Repository

```bash
git clone https://github.com/HamidKhan-27/Pollify.git
```

### 2. Navigate to the Project

```bash
cd Pollify
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Firebase

Pollify uses Firebase Authentication and Cloud Firestore.

To configure your own Firebase project:

1. Visit the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project.
3. Register a web application.
4. Enable the required Authentication providers.
5. Create a Cloud Firestore database.
6. Configure your Firebase credentials in:

```text
src/firebase/firebase.js
```

Use your own Firebase project credentials. Never publish private credentials or commit sensitive configuration files.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Create production build  |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## Project Structure

```text
Pollify/
│
├── public/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── firebase/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Explore/
│   │   ├── PollDetails/
│   │   ├── CreatePoll/
│   │   ├── MyPolls/
│   │   └── Auth/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

_Note: The structure above highlights the main application areas; individual filenames and folders may vary._

## Security

- Firebase Authentication manages user identity.
- Protected routes restrict access to registered-user features.
- Firestore security rules control database access.
- Voting operations use Firestore transactions to maintain consistent vote counts.

Always configure and publish appropriate Firestore security rules when setting up your own Firebase project.

## Future Improvements

- Advanced poll analytics.
- Enhanced user profile management.
- Additional poll discovery and filtering.
- Further UI and accessibility improvements.

## Author

**Hamid Khan**

- GitHub: [@HamidKhan-27](https://github.com/HamidKhan-27)
- Project: [Pollify](https://github.com/HamidKhan-27/Pollify)

---

\<p align="center">
&#x20; Built with React, Firebase, and a passion for learning and building.
\</p>
