# HostelOS

HostelOS is an AI-powered hostel management platform designed to streamline hostel operations, improve student safety, and enhance communication between students and hostel administrators.

## Overview

HostelOS provides a centralized platform for managing hostel-related activities such as complaints, room management, safety monitoring, notifications, and administrative operations. The platform leverages AI to automate workflows and assist hostel staff in making informed decisions.

## Features

* AI Operations Center
* Complaint Management System
* Emergency SOS System
* Room and Occupancy Management
* Student and Warden Dashboards
* Analytics and Reporting
* Real-Time Notifications

## Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS

### Backend

* Next.js

### Database

* supabase

### AI Integration

* Google Gemini API

## Environment Variables

Create a `.env` file and add:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

GEMINI_API_KEY=your_gemini_api_key
```

## How to Run

### Clone the Repository

```bash
git clone <repository-url>
cd HostelOS
```

### Install Dependencies

Backend:

```bash
cd server
npm install
```

Frontend:

```bash
cd client
npm install
```

### Configure Environment Variables

Create the `.env` file and add the required environment variables.

### Start the Backend Server

```bash
cd server
npm run dev
```

### Start the Frontend Application

```bash
cd client
npm run dev
```

### Access the Application

Open the application in your browser:

```text
http://localhost:3000
```

## Problem Statement

Hostel administration often relies on fragmented systems and manual processes, resulting in delayed issue resolution, inefficient communication, and limited visibility into hostel operations.

## Solution

HostelOS provides a unified platform that combines hostel management, student support services, safety mechanisms, and AI-powered operational assistance. The system enables efficient administration, faster response times, and an improved hostel experience for both students and staff.

## Team

Team mates: Suhana Asrani, Vansh Shah
