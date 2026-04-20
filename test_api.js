import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCtA_PuI-JUynvc_-NAHW85RH2N7Vwp8Qc");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function run() {
  try {
    const result = await model.generateContent("Hello");
    const response = await result.response;
    const text = response.text();
    console.log("Success:", text);
  } catch (error) {
    console.error("Error:", error);
  }
}

run();
