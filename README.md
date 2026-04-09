# CI/CD Pipeline Optimizer

An AI-powered tool to analyze CI/CD pipeline logs and suggest optimizations.

## Features
- **AI Log Analysis**: Uses Gemini AI to identify bottlenecks and suggest improvements.
- **Interactive Dashboard**: Visualize stage durations and resource usage.
- **Actionable Insights**: Get specific recommendations to speed up your builds.
- **Modern UI**: Clean, dark-themed responsive design.

## Tech Stack
- **Frontend**: React, Tailwind CSS, Recharts, Framer Motion.
- **Backend**: Node.js, Express.
- **AI**: Google Gemini API.

## Running Locally

1. **Clone the repository** (or download the files).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up environment variables**:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```
5. **Open your browser**:
   Navigate to `http://localhost:3000`.

## How it Works
The application takes CI/CD logs as input. It sends these logs to the Gemini AI model with a specific prompt to extract structured data about pipeline performance. The results are then visualized using Recharts and displayed in an easy-to-read dashboard.
