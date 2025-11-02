/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        const openaiMessages = messages.map((msg: any) => ({
            role: msg.role,
            content: msg.content
        }));

        const completion = await client.chat.completions.create({
            model: "gpt-4",
            messages: [
              {
                role: "system",
                content: "You are an expert financial advisor with deep knowledge of markets, investing strategies, and economic analysis. I want you to provide sophisticated, actionable insights that go beyond surface-level information. If the user deviates from financial questions, you can bring them back to financial analysis."
              },
              ...openaiMessages
            ],
            temperature: 0.7,
        });

        const resMessage = completion.choices[0].message.content;

        return NextResponse.json({ resMessage });
    } catch (error) {
        console.error('Error:', error);
        return NextResponse.json(
            { error: 'Failed to get chat response.' },
            { status: 500 }
        );
    }
}