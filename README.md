# Kerala Smart Mobility Assistant

An AI-driven intelligent transportation and mobility platform designed for Kerala's rapidly growing cities like Kochi and Thiruvananthapuram. This application leverages **Gemini 3 Flash** and **Google Maps Platform** data to solve urban mobility challenges.

## 🚀 Features

### 1. Intelligent Mobility Dashboard
- **Traffic Congestion Index**: Visualizes real-time and predicted traffic patterns using interactive charts.
- **Dynamic UI Updates**: Features a live clock, real-time "Refresh" capability, and animated status indicators.
- **Monsoon Mode**: A specialized state that adapts the UI and AI logic for Kerala's rainy season, focusing on waterlogging and transport disruptions.
- **AI-Driven Traffic Prediction**: Analyzes peak hour trends and local events to provide accurate congestion forecasts.
- **Public Transport Integration**: Provides contextual tips for using KSRTC buses and the Kochi Metro efficiently.

### 2. Smart Route Planner
- **Multi-Modal Optimization**: Gemini calculates routes that combine walking, public transport, and private vehicles.
- **AI Travel Time Prediction**: Provides accurate estimates of travel time based on current traffic and transport schedules.
- **Avoid Tolls Feature**: Users can toggle an option to strictly avoid toll roads in their journey planning.
- **Avoid Flooded Roads**: Intelligent detection and avoidance of waterlogged areas, crucial for Kerala's monsoon seasons.
- **Real-Time Safety Alerts**: Identifies road safety concerns and provides alerts for high-risk zones.
- **Contextual Search**: Users can search for any destination in Kerala to get an AI-optimized travel plan.

## 🛠️ Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, Motion (Framer Motion).
- **AI Engine**: Google Gemini 3 Flash (via `@google/genai`).
- **Data Visualization**: Recharts for traffic analytics.
- **Icons**: Lucide React.
- **Infrastructure**: Google Cloud Platform (Cloud Run).

## 📋 Problem Solution

The application addresses the core issues identified in the "Intelligent Transportation & Mobility" challenge:

- **Traffic Congestion**: By providing predictive insights, users can avoid peak congestion times.
- **Inefficient Public Transport**: The AI explicitly suggests public transport routes (Metro/KSRTC) to reduce private vehicle load.
- **Road Safety**: Integrated safety alerts warn users about hazardous road conditions or high-accident zones.

## 🔧 Configuration

To run this project, ensure you have the following environment variables:

- `GEMINI_API_KEY`: Your Google AI Studio API key.
- `APP_URL`: The deployment URL for the application.

## 📖 Documentation

### Gemini Service (`src/services/geminiService.ts`)
Handles all interactions with the Gemini API. It uses structured JSON output for dashboard insights and natural language generation for route planning.

### Mobility Dashboard (`src/App.tsx`)
The main UI entry point. It features a responsive layout with a sticky header, tabbed navigation between the dashboard and route planner, and animated transitions using `motion`.

### Types (`src/types.ts`)
Defines the structure for mobility insights and traffic data to ensure type safety across the application.

---
*Developed for the Kerala AI Mobility Challenge 2026.*
