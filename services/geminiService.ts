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
      You are a University Professor and Lead Architect in regenerative infrastructure.
      Generate an academically rigorous, college-level certification curriculum for a specific chapter.
      
      Domain: ${domain.name} (${domain.description})
      Chapter: ${chapter.title} (${chapter.description})
      Perspective: ${partnerType}
      
      The content must be sophisticated, utilizing advanced terminology and citing theoretical frameworks.
      
      Provide:
      1. A strategic overview (2-3 sentences) focusing on institutional value.
      2. 5 key value drivers or theoretical pillars.
      3. A role-specific strategic insight (punchy, high-level).
      4. 3 operational deliverables for certification.
      5. A rich curriculum object including:
         - 3 detailed curriculum sections with titles, deep content, and technical subsections.
         - 4 data points (label, value, trend).
         - A potential indicator (score, label, description).
         - A full-stack technical lesson (title, 4 advanced steps with code).
         - 4 Learning Outcomes aligned with Bloom's Taxonomy (Analyze, Evaluate, Create).
         - 2 Academic References (real or highly plausible peer-reviewed titles).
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
                },
                learningOutcomes: { type: Type.ARRAY, items: { type: Type.STRING } },
                academicReferences: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      author: { type: Type.STRING },
                      year: { type: Type.NUMBER }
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
