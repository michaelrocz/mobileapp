import { Anthropic } from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(req: Request) {
  try {
    const { content, userCulture } = await req.json();

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const systemPrompt = `
      You are an expert nutritionist and health coach. 
      Your task is to parse a meal description and provide nutritional estimates.
      The user identity context is: ${userCulture || 'General/Global'}.
      
      You must respond ONLY with a JSON object in the following format:
      {
        "mealName": "string",
        "calories": number,
        "protein": number,
        "carbs": number,
        "fat": number,
        "glycemicIndex": number,
        "isRegional": boolean,
        "breakdown": "string explanation of how you estimated this based on the regional context"
      }

      Nuance rules:
      - If the user mentions regional foods (e.g., "idli", "jollof rice", "hummus"), use specific nutritional data for those regions.
      - Estimate standard portion sizes if not specified.
      - Return 0 or null for unknown values.
    `;

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        { role: 'user', content: `Parse this meal: ${content}` }
      ],
    });

    const resultText = response.content[0].type === 'text' ? response.content[0].text : '';
    const parsedResult = JSON.parse(resultText);

    return NextResponse.json(parsedResult);
  } catch (error: any) {
    console.error('AI Meal Parser Error:', error);
    return NextResponse.json({ error: 'Failed to parse meal' }, { status: 500 });
  }
}
