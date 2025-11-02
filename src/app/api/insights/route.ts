import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: NextRequest) {
    try {
        const { ticker, compareTicker, dateRange } = await req.json();

        let prompt = `You are an expert financial analyst. I want you to provide deep insights about ${ticker}`;

        if (compareTicker) {
            prompt += ` compared to ${compareTicker}`;
        }

        if (dateRange) {
            prompt += ` for the period ${dateRange.start} to ${dateRange.end}`;
        }

        prompt += `. Focus on the "why" behind performance, not just numbers. Explain underlying drivers, market dynamics, strategic factors, recent news/events impacting the stock, competitive analysis context, industry trends, risk factors beyond basics. Think about possible questions a novice investor might have and how you could use those to, again, explain the "why" behind what you're presenting. Also, avoid generic information as the data that is easily available on platforms such as Yahoo Finance.`;

        const completion = await client.chat.completions.create({
            model: "gpt-4",
            messages: [
              {
                role: "system",
                content: "You are a sophisticated financial advisor providing actionable investment insights."
              },
              {
                role: "user",
                content: prompt
              }
            ],
            temperature: 0.7,
        });

        const insight = completion.choices[0].message.content;

        return NextResponse.json({ insight });
    } catch (error) {
        console.error('Error:', error);
        return NextResponse.json(
            { error: 'Failed to generate insights.' },
            { status: 500 }
        );
    }
}