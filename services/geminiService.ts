
import { GoogleGenAI } from "@google/genai";

export const generateProposal = async (jobDescription: string, userSkills: string, apiKey: string): Promise<string> => {
  if (!apiKey || !apiKey.trim()) {
    throw new Error("API Key is required to generate a proposal.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are an expert Upwork proposal writer. Your task is to write a compelling, professional, and client-focused proposal based on the provided job description and my skills.

    **Key Instructions:**
    1.  **Client-Centric:** Focus on the client's needs and problems identified in the job description. Directly address how my skills and experience can solve their specific challenges.
    2.  **Problem-Solver Tone:** Frame the proposal to highlight me as a problem-solver, not just someone with a list of skills.
    3.  **Structure:**
        - Start with a personalized and engaging greeting. Avoid generic "Dear Sir/Madam".
        - Demonstrate that you've thoroughly read and understood their requirements by briefly summarizing their key needs.
        - Connect my skills directly to their requirements. For each main point in the job description, explain how my experience is a perfect fit and how I can deliver value.
        - Be specific. Instead of saying "I have experience with Shopify", say "I can leverage my Shopify expertise to manage your store, ensure orders are fulfilled promptly, and handle customer service inquiries efficiently, as you've requested."
        - Include a strong and clear call to action at the end, suggesting a brief chat to discuss the project in more detail.
    4.  **Professionalism:** Maintain a confident, clear, and professional tone throughout. Ensure there are no spelling or grammar mistakes. Keep the proposal concise and to the point.

    ---

    **Job Description:**
    \`\`\`
    ${jobDescription}
    \`\`\`

    ---

    **My Skills & Experience:**
    \`\`\`
    ${userSkills}
    \`\`\`

    ---

    Now, write the Upwork proposal following all the instructions above.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating proposal with Gemini API:", error);
    throw new Error("Failed to generate proposal. This could be due to an invalid API key, network issues, or a problem with the AI service. Please double-check your API key and try again.");
  }
};
