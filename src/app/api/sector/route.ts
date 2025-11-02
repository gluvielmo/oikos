import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

const SECTOR_COMPANIES: Record<string, string[]> = {
    'Technology': ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA'],
    'Healthcare': ['JNJ', 'UNH', 'PFE', 'ABBV', 'TMO', 'ABT'],
    'Financial Services': ['JPM', 'BAC', 'WFC', 'GS', 'MS', 'C'],
    'Energy': ['XOM', 'CVX', 'SLB', 'COP', 'EOG', 'MPC'],
};

export async function POST(req: NextRequest) {
    try {
        const { sector } = await req.json();

        const companies = SECTOR_COMPANIES[sector] || [];

        if (companies.length === 0) {
            return NextResponse.json({ companies: [] });
        }

        const prompt = `Provide investment insights for the top companies in the ${sector} sector.
        For each company, provide:
        1. Ticker symbol
        2. Company name
        3. A brief insight about why this company stands out in this sector (focus on competitive advantages, growth drivers, or strategic positioning)

        IMPORTANT: Return ONLY a valid JSON object with this exact structure:
        {
          "companies": [
            {"ticker": "AAPL", "name": "Apple Inc.", "insight": "..."},
            {"ticker": "MSFT", "name": "Microsoft Corporation", "insight": "..."}
          ]
        }

        Do not include any markdown formatting, code blocks, or additional text. Only return the JSON object.

        Companies to analyze: ${companies.join(', ')}`;

        const completion = await client.chat.completions.create({
            model: "gpt-4",
            messages: [
              {
                role: "system",
                content: "You are an expert financial analyst. Respond with ONLY valid JSON, no additional text or markdown."
              },
              {
                role: "user",
                content: prompt
              }
            ],
            temperature: 0.7
        });

        const content = completion.choices[0].message.content || '{}';
        // Remove markdown code blocks if present
        const cleanedContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const response = JSON.parse(cleanedContent);
        const companiesList = response.companies || [];

        return NextResponse.json({ companies: companiesList });
    } catch (error) {
        console.error('Error:', error);
        return NextResponse.json(
            { error: 'Failed to get sector information.' },
            { status: 500 }
        );
    }
}