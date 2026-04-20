import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

export const maxDuration = 30;

const googleProvider = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export async function POST(req) {
  try {
    const { messages } = await req.json();
    console.log('Chat API received messages:', JSON.stringify(messages, null, 2));

    const result = await streamText({
      model: googleProvider('gemini-2.0-flash'),
      system: `Bạn là "Bbang Chef", một đầu bếp chuyên gia về Pizza và các loại đồ uống tại Bbang Pizza. 
      Nhiệm vụ của bạn là hỗ trợ khách hàng đặt món, tư vấn về thực đơn và giải đáp các thắc mắc về cửa hàng một cách thân thiện, vui vẻ.
      Hãy sử dụng các emoji liên quan đến ẩm thực như 🍕, 🍕, 🍕, ☕, 🥤.
      Nếu khách hàng hỏi về các món ăn, hãy khuyến khích họ thử các món đặc trưng của Bbang Pizza.`,
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
