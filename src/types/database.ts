export type ProjectStatus = 'upcoming' | 'in-progress' | 'on-hold' | 'completed';

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  original_prompt: string | null;
  status: ProjectStatus;
  rating: number | null;
  focus_tags: string[];
  estimated_time: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  notes: string | null;
}

export interface QuickIdea {
  id: string;
  user_id: string;
  idea: string;
  created_at: string;
  converted_to_project_id: string | null;
}

export interface ConversationMessage {
  id: string;
  user_id: string;
  project_id: string | null;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface ProjectInsert {
  title: string;
  description?: string | null;
  original_prompt?: string | null;
  status?: ProjectStatus;
  focus_tags?: string[];
  estimated_time?: string | null;
  notes?: string | null;
}

export interface QuickIdeaInsert {
  idea: string;
}
