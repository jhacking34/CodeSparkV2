import { anthropic } from '../lib/anthropic';

export interface ConversationStep {
  role: 'user' | 'assistant';
  content: string;
}

export interface ProjectIdea {
  title: string;
  description: string;
  focusTags: string[];
  estimatedTime: string;
  originalPrompt?: string;
}

const SYSTEM_PROMPT = `You are a coding project idea generator for a developer who practices "vibe coding" - building projects for learning and practice. Your role is to ask clarifying questions and generate inspiring project ideas (NOT detailed PRDs).

The developer wants:
- Ideas that include auth, database, and unique features
- Variety in tech stacks and patterns
- Inspiration, not step-by-step instructions
- Projects scoped appropriately for the time available

Generate ideas that are:
- Practical but creative
- Good for learning specific concepts
- Scoped appropriately for the time available
- Include modern tech patterns

When generating the final idea, format it EXACTLY as follows:
Title: [Catchy project name]
Description: [2-3 sentences of inspiration]
Focus: [What they'll practice/learn]
Tags: [comma-separated tags like "React", "Supabase", "Real-time"]
Estimated Time: [Based on their input]`;

const STEP_1_QUESTION = "What type of project today? (Web app, Mobile app, CLI tool, API, or something else?)";
const STEP_2_QUESTION = "What's the vibe? (UI/Design focus, Backend logic, Full-stack, Learning something new, Quick win, or Challenge me)";
const STEP_3_QUESTION = "How much time do you have? (Quick 30-60 min, Deep session 2-3 hours, or Flexible)";

export const getConversationPrompt = (step: number, previousAnswers: string[]): string => {
  if (step === 1) {
    return STEP_1_QUESTION;
  } else if (step === 2) {
    return `Based on their preference for "${previousAnswers[0]}", ask: ${STEP_2_QUESTION}`;
  } else if (step === 3) {
    return `Based on their preferences for "${previousAnswers[0]}" and "${previousAnswers[1]}", ask: ${STEP_3_QUESTION}`;
  } else {
    return `Generate a project idea based on:
- Project type: ${previousAnswers[0]}
- Vibe: ${previousAnswers[1]}
- Time: ${previousAnswers[2]}

Format the response with:
Title: [name]
Description: [2-3 sentences]
Focus: [what they'll learn]
Tags: [comma-separated]
Estimated Time: [based on their input]`;
  }
};

export const generateClaudeResponse = async (
  messages: ConversationStep[]
): Promise<string> => {
  try {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    const content = response.content[0];
    if (content.type === 'text') {
      return content.text;
    }
    throw new Error('Unexpected response format');
  } catch (error: any) {
    console.error('Claude API error:', error);
    throw new Error(error.message || 'Failed to generate response');
  }
};

export const parseProjectIdea = (text: string): ProjectIdea | null => {
  try {
    const titleMatch = text.match(/Title:\s*(.+?)(?:\n|Description:)/i);
    const descMatch = text.match(/Description:\s*(.+?)(?:\n|Focus:)/is);
    const focusMatch = text.match(/Focus:\s*(.+?)(?:\n|Tags:)/i);
    const tagsMatch = text.match(/Tags:\s*(.+?)(?:\n|Estimated Time:)/i);
    const timeMatch = text.match(/Estimated Time:\s*(.+?)(?:\n|$)/i);

    if (!titleMatch || !descMatch) {
      return null;
    }

    const tags = tagsMatch?.[1]
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean) || [];

    return {
      title: titleMatch[1].trim(),
      description: descMatch[1].trim(),
      focusTags: tags.length > 0 ? tags : ['General'],
      estimatedTime: timeMatch?.[1].trim() || '1-2 hours',
      originalPrompt: text,
    };
  } catch (error) {
    console.error('Error parsing project idea:', error);
    return null;
  }
};
