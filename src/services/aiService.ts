import { AISubtaskResponse } from '../types';

const AI_API_KEY = process.env.EXPO_PUBLIC_AI_API_KEY || '';
const AI_SERVICE = process.env.EXPO_PUBLIC_AI_SERVICE || 'openai';

class AIService {
    async generateSubtasks(mainTask: string): Promise<string[]> {
        try {
            // For demo purposes, use mock AI responses
            // In production, uncomment the API call below

            if (!AI_API_KEY || AI_API_KEY === 'your_api_key_here') {
                return this.getMockSubtasks(mainTask);
            }

            // Uncomment for real AI integration:
            /*
            if (AI_SERVICE === 'openai') {
              return await this.generateWithOpenAI(mainTask);
            } else if (AI_SERVICE === 'gemini') {
              return await this.generateWithGemini(mainTask);
            }
            */

            return this.getMockSubtasks(mainTask);
        } catch (error) {
            console.error('Error generating subtasks:', error);
            // Fallback to mock subtasks on error
            return this.getMockSubtasks(mainTask);
        }
    }

    private async generateWithOpenAI(mainTask: string): Promise<string[]> {
        try {
            const response = await fetch(
                'https://api.openai.com/v1/chat/completions',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${AI_API_KEY}`,
                    },
                    body: JSON.stringify({
                        model: 'gpt-3.5-turbo',
                        messages: [
                            {
                                role: 'system',
                                content: 'You are a helpful assistant that breaks down tasks into 3-5 specific, actionable subtasks. Return only a JSON array of subtask titles.',
                            },
                            {
                                role: 'user',
                                content: `Break down this main task into 3-5 specific, actionable subtasks:\n\n"${mainTask}"\n\nReturn only a JSON array of strings, like: ["Subtask 1", "Subtask 2", "Subtask 3"]`,
                            },
                        ],
                        temperature: 0.7,
                        max_tokens: 200,
                    }),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`OpenAI API error: ${response.status} ${JSON.stringify(errorData)}`);
            }

            const data = await response.json();
            const content = data.choices[0].message.content;
            const subtasks = JSON.parse(content);
            return Array.isArray(subtasks) ? subtasks : [];
        } catch (error) {
            console.error('OpenAI API error:', error);
            throw error;
        }
    }

    private async generateWithGemini(mainTask: string): Promise<string[]> {
        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${AI_API_KEY}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        contents: [
                            {
                                parts: [
                                    {
                                        text: `Break down this main task into 3-5 specific, actionable subtasks:\n\n"${mainTask}"\n\nReturn only a JSON array of strings, like: ["Subtask 1", "Subtask 2", "Subtask 3"]`,
                                    },
                                ],
                            },
                        ],
                    }),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`Gemini API error: ${response.status} ${JSON.stringify(errorData)}`);
            }

            const data = await response.json();
            const content = data.candidates[0].content.parts[0].text;
            const subtasks = JSON.parse(content);
            return Array.isArray(subtasks) ? subtasks : [];
        } catch (error) {
            console.error('Gemini API error:', error);
            throw error;
        }
    }

    private getMockSubtasks(mainTask: string): string[] {
        // Intelligent mock subtask generation based on keywords
        const taskLower = mainTask.toLowerCase();

        if (taskLower.includes('research') || taskLower.includes('study')) {
            return [
                'Gather relevant sources and references',
                'Review and analyze key findings',
                'Organize notes and create outline',
                'Draft initial synthesis document',
                'Review and finalize research summary',
            ];
        }

        if (taskLower.includes('presentation') || taskLower.includes('slides')) {
            return [
                'Create presentation outline and structure',
                'Design slide templates and visuals',
                'Add content and key talking points',
                'Practice and refine delivery',
            ];
        }

        if (taskLower.includes('meeting') || taskLower.includes('schedule')) {
            return [
                'Identify key participants and stakeholders',
                'Prepare agenda and discussion topics',
                'Send calendar invites and reminders',
                'Gather necessary materials and documents',
            ];
        }

        if (taskLower.includes('documentation') || taskLower.includes('document')) {
            return [
                'Review existing documentation',
                'Identify gaps and areas for improvement',
                'Draft updated content sections',
                'Format and organize final document',
            ];
        }

        // Default generic subtasks
        return [
            'Plan and outline the approach',
            'Gather necessary resources and information',
            'Execute main task components',
            'Review and refine deliverables',
            'Finalize and complete the task',
        ];
    }
}

export default new AIService();
