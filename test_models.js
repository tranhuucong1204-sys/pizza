import { createGoogleGenerativeAI } from '@ai-sdk/google';

const google = createGoogleGenerativeAI({
  apiKey: "AIzaSyCtA_PuI-JUynvc_-NAHW85RH2N7Vwp8Qc",
});

async function test() {
  try {
    // There is no direct "listModels" in @ai-sdk/google, 
    // but we can try to trigger a generation with a few known models.
    const models = ['gemini-1.5-flash', 'gemini-1.5-flash-latest', 'gemini-1.5-pro', 'gemini-1.0-pro'];
    for (const modelId of models) {
      console.log(`Testing model: ${modelId}`);
      try {
        // We use a dummy generation or just check if it's recognized
        const model = google(modelId);
        console.log(`  Model ${modelId} is recognized by the SDK.`);
      } catch (e) {
        console.log(`  Model ${modelId} is NOT recognized: ${e.message}`);
      }
    }
  } catch (error) {
    console.error("General error:", error);
  }
}

test();
