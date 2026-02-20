import { GeneratedContent, PartnerType, Domain, Chapter, Type } from '../types';
import { OFFLINE_CURRICULUM } from '../curriculumData';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateChapterContent = async (
  domain: Domain,
  chapter: Chapter,
  partnerType: PartnerType
): Promise<GeneratedContent> => {
  const offlineKey = `${domain.id}_${chapter.id}`;
  const offlineData = OFFLINE_CURRICULUM[offlineKey];

  // If we have offline data, we use it as the base but still might want to augment or just return it
  if (offlineData) {
    // For the prototype, if we have rich offline data, we prioritize it
    return {
      overview: `Strategic analysis for ${chapter.title} in the ${domain.name} domain.`,
      keyConcepts: ["Standardization", "Licensing", "Deployment"],
      roleSpecificInsight: "This component is critical for the long-term defensibility of the asset.",
      certificationCriteria: ["Audit Complete", "IP Structured"],
      richCurriculum: offlineData
    };
  }

  try {
    const prompt = `
      You are an expert in regenerative infrastructure and institutional education.
      Generate a detailed strategic analysis for a certification chapter.
      
      Domain: ${domain.name} (${domain.description})
      Chapter: ${chapter.title} (${chapter.description})
      Perspective: ${partnerType}
      
      Provide:
      1. A strategic overview (2-3 sentences).
      2. 5 key concepts or value drivers.
      3. A role-specific strategic insight (1 sentence, punchy).
      4. 3 operational deliverables or certification criteria.
      5. A rich curriculum object including:
         - 2 main curriculum sections with titles and content.
         - 3 data points (label, value, trend: 'up'|'down'|'stable').
         - A potential indicator (score 0-100, label, description).
         - A full-stack technical lesson (title, 3 steps with descriptions and optional code snippets).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
            roleSpecificInsight: { type: Type.STRING },
            certificationCriteria: { type: Type.ARRAY, items: { type: Type.STRING } },
            richCurriculum: {
              type: Type.OBJECT,
              properties: {
                curriculum: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      content: { type: Type.STRING },
                      subsections: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            title: { type: Type.STRING },
                            content: { type: Type.STRING }
                          }
                        }
                      }
                    }
                  }
                },
                dataPoints: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      label: { type: Type.STRING },
                      value: { type: Type.STRING },
                      trend: { type: Type.STRING }
                    }
                  }
                },
                potentialIndicator: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.NUMBER },
                    label: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                },
                fullStackLesson: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    steps: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          description: { type: Type.STRING },
                          code: { type: Type.STRING }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          required: ["overview", "keyConcepts", "roleSpecificInsight", "certificationCriteria", "richCurriculum"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as GeneratedContent;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback to basic mock data if API fails
    return {
      overview: `Strategic analysis for ${chapter.title} in the ${domain.name} domain. (API Fallback)`,
      keyConcepts: ["Standardization", "Licensing", "Deployment", "Verification", "Scaling"],
      roleSpecificInsight: "This component is critical for the long-term defensibility of the asset.",
      certificationCriteria: ["Audit Complete", "IP Structured", "LMS Integrated"]
    };
  }
};

export const chatWithVault = async (message: string, currentContext?: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Context: ${currentContext || "General inquiry about the Unified Knowledge Vault."}
        User Message: ${message}
        
        You are the Vault Strategist, an AI assistant for an institutional licensing platform. 
        You help investors and partners understand the financial model, competitive landscape, and curriculum tracks.
        Keep your tone professional, strategic, and concise.
      `,
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Chat API Error:", error);
    return "I am experiencing connectivity issues with the strategic core. Please try again shortly.";
  }
}
