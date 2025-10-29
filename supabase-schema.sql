-- Projects table
create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  description text,
  original_prompt text,
  status text check (status in ('upcoming', 'in-progress', 'on-hold', 'completed')) default 'upcoming',
  rating int check (rating >= 1 and rating <= 5),
  focus_tags text[],
  estimated_time text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  started_at timestamp with time zone,
  completed_at timestamp with time zone,
  notes text
);

-- Quick ideas table
create table quick_ideas (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  idea text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  converted_to_project_id uuid references projects(id)
);

-- Conversation history table
create table conversation_history (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  project_id uuid references projects(id),
  role text check (role in ('user', 'assistant')) not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table projects enable row level security;
alter table quick_ideas enable row level security;
alter table conversation_history enable row level security;

-- RLS Policies for projects
create policy "Users can view their own projects"
  on projects for select
  using (auth.uid() = user_id);

create policy "Users can insert their own projects"
  on projects for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own projects"
  on projects for update
  using (auth.uid() = user_id);

create policy "Users can delete their own projects"
  on projects for delete
  using (auth.uid() = user_id);

-- RLS Policies for quick_ideas
create policy "Users can view their own ideas"
  on quick_ideas for select
  using (auth.uid() = user_id);

create policy "Users can insert their own ideas"
  on quick_ideas for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own ideas"
  on quick_ideas for update
  using (auth.uid() = user_id);

create policy "Users can delete their own ideas"
  on quick_ideas for delete
  using (auth.uid() = user_id);

-- RLS Policies for conversation_history
create policy "Users can view their own conversation history"
  on conversation_history for select
  using (auth.uid() = user_id);

create policy "Users can insert their own conversation history"
  on conversation_history for insert
  with check (auth.uid() = user_id);

-- Indexes for performance
create index projects_user_id_idx on projects(user_id);
create index projects_status_idx on projects(status);
create index quick_ideas_user_id_idx on quick_ideas(user_id);
create index conversation_history_user_id_idx on conversation_history(user_id);
create index conversation_history_project_id_idx on conversation_history(project_id);
