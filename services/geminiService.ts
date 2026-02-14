
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const fallbackEligibilityCheck = (studentProfile: string, scholarshipCriteria: string) => {
  const gpaMatch = studentProfile.match(/GPA:\s*([\d.]+)/);
  const incomeMatch = studentProfile.match(/Income:\s*([\d.]+)/);
  
  const studentGpa = gpaMatch ? parseFloat(gpaMatch[1]) : 0;
  const studentIncome = incomeMatch ? parseFloat(incomeMatch[1]) : 9999999;

  let isEligible = true;
  let reason = "Verified based on profile match.";

  if (scholarshipCriteria.toLowerCase().includes("gpa")) {
    const requiredGpaMatch = scholarshipCriteria.match(/GPA\s*([\d.]+)/);
    if (requiredGpaMatch) {
      const requiredGpa = parseFloat(requiredGpaMatch[1]);
      if (studentGpa < requiredGpa) {
        isEligible = false;
        reason = `Your GPA (${studentGpa}) is below the required ${requiredGpa}.`;
      }
    }
  }

  if (isEligible && scholarshipCriteria.toLowerCase().includes("income")) {
    const requiredIncomeMatch = scholarshipCriteria.match(/Income\s*<\s*([\d.]+)/);
    if (requiredIncomeMatch) {
      const limit = parseFloat(requiredIncomeMatch[1]) * 100000;
      if (studentIncome > limit) {
        isEligible = false;
        reason = `Your annual income exceeds the maximum limit for this grant.`;
      }
    }
  }

  return {
    isEligible,
    confidenceScore: 100,
    reasoning: isEligible ? `${reason} (Local Verification)` : `${reason} (Local Verification)`
  };
};

export const checkEligibilityWithAI = async (studentProfile: string, scholarshipCriteria: string) => {
  try {
    if (!process.env.API_KEY) {
      return fallbackEligibilityCheck(studentProfile, scholarshipCriteria);
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Assess if this student is eligible for the scholarship.
      Student Profile: ${studentProfile}
      Scholarship Criteria: ${scholarshipCriteria}
      Return JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isEligible: { type: Type.BOOLEAN },
            confidenceScore: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
          },
          required: ["isEligible", "confidenceScore", "reasoning"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response");
    return JSON.parse(text);
  } catch (error: any) {
    console.warn("Gemini API error (Handled by Fallback):", error?.message || error);
    return fallbackEligibilityCheck(studentProfile, scholarshipCriteria);
  }
};
