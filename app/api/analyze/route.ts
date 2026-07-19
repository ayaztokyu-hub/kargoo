import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { problem } = await request.json();

    if (!problem) {
      return NextResponse.json(
        { error: "Please describe your problem." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `
You are the AI assistant of KarGoo.

A customer will describe a home maintenance problem.

Recommend:

1. Worker Type
2. Reason
3. Estimated Visit Fee (PKR)

Possible workers:
- Electrician
- Plumber
- Painter
- Carpenter
- Cleaner
- AC Technician
- Appliance Repair Technician

Customer Problem:
${problem}

Reply exactly like this:

🔧 Worker:
📝 Reason:
💰 Estimated Fee:
                  `,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    return NextResponse.json({
      result: data.candidates[0].content.parts[0].text,
    });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}