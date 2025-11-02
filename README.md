# Oikos - AI Investment Agent

A web application that provides investment insights using AI, going beyond generic financial data.

## What I Built

Oikos is a Next.js application that uses OpenAI's GPT-4 to provide sophisticated investment analysis. The app consists of three main features:

1. **Ticker Insights**
   - Enter a stock ticker to receive deep "why" insights about the company. You can compare two tickers and filter the data by a certain range.

2. **Sector Analysis**
   - Select from 11 major sectors (Technology, Healthcare, Financial Services, Energy, etc.) and get insights about top companies within each sector.

3. **Investment Chat**
   - Ask deeper questions about investments, markets, or strategies.

## 🛠️ Tech Stack

- **Framework**: Next.js
- **Language**: TypeScript
- **AI Provider**: OpenAI GPT-4

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- npm / yarn
- OpenAI API key

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd oikos
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directoryenv.example .env.local

   Then edit `.env.local` and add your OpenAI API key

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Issues Encountered and Solutions

### 1. **OpenAI JSON Mode Compatibility**
   - Initially had some issues with formatting properly the reponse from GPT. So, I added error handling for formatting specifically and edited the prompt to make sure the AI brings the proper format to the api.

### 2. **Overall prompt design**
   - Did some research on how to improve the prompting for a "deeper" analysis.

### 3. **Unclear purpose of temperature**
   - I needed clarification on what the temperature parameter does, and how I could change it to better suit my idea.

## 🚧 What I Would Work On Next

### 1. Add more context in general about industry trends and macroeconomic factors

### 2. Implement a RAG chatbot to ground the responses in verified data

### 3. Integrate a financial api like Yahoo Finance API to provide more context to the prompts

### 4. Bring top companies from an external API

### 5. Additional Features
   - Save/bookmark favorite analyses / top companies
   - Share analysis links
   - Implement some sort of portfolio tracking

### 5. User Experience Enhancements
   - Add loading skeletons instead of simple text
   - Mobile responsive design
