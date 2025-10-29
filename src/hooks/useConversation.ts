import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import { ConversationStep, generateClaudeResponse, getConversationPrompt, parseProjectIdea, ProjectIdea } from '../utils/conversation';

export const useConversation = () => {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [conversation, setConversation] = useState<ConversationStep[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [projectIdea, setProjectIdea] = useState<ProjectIdea | null>(null);
  const [error, setError] = useState<string | null>(null);

  const addMessage = async (userMessage: string) => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      // Add user message to conversation
      const newConversation = [...conversation, { role: 'user' as const, content: userMessage }];
      setConversation(newConversation);
      
      // Store user message in database
      await supabase.from('conversation_history').insert({
        user_id: user.id,
        role: 'user',
        content: userMessage,
      });

      // Update answers
      const newAnswers = [...answers, userMessage];
      setAnswers(newAnswers);

      // Generate next question or idea
      if (step < 3) {
        const nextStep = step + 1;
        const prompt = getConversationPrompt(nextStep, newAnswers);
        const assistantMessage = await generateClaudeResponse([
          ...newConversation,
          { role: 'assistant', content: prompt },
        ]);

        const updatedConversation = [
          ...newConversation,
          { role: 'assistant' as const, content: assistantMessage },
        ];
        setConversation(updatedConversation);
        
        // Store assistant message
        await supabase.from('conversation_history').insert({
          user_id: user.id,
          role: 'assistant',
          content: assistantMessage,
        });

        setStep(nextStep);
      } else {
        // Generate project idea
        const ideaPrompt = getConversationPrompt(4, newAnswers);
        const ideaResponse = await generateClaudeResponse([
          ...newConversation,
          { role: 'assistant', content: ideaPrompt },
        ]);

        const parsedIdea = parseProjectIdea(ideaResponse);
        if (!parsedIdea) {
          throw new Error('Failed to parse project idea');
        }

        setProjectIdea(parsedIdea);
        
        // Store final assistant message
        await supabase.from('conversation_history').insert({
          user_id: user.id,
          role: 'assistant',
          content: ideaResponse,
        });
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      console.error('Conversation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const startConversation = async () => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      const initialQuestion = getConversationPrompt(1, []);
      const assistantMessage = await generateClaudeResponse([
        { role: 'assistant', content: initialQuestion },
      ]);

      setConversation([{ role: 'assistant', content: assistantMessage }]);
      setStep(1);
      setAnswers([]);
      setProjectIdea(null);

      // Store initial message
      await supabase.from('conversation_history').insert({
        user_id: user.id,
        role: 'assistant',
        content: assistantMessage,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to start conversation');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(1);
    setConversation([]);
    setAnswers([]);
    setProjectIdea(null);
    setError(null);
  };

  return {
    step,
    conversation,
    answers,
    loading,
    projectIdea,
    error,
    addMessage,
    startConversation,
    reset,
  };
};
