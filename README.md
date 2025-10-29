# CodeSpark - Vibe Coding Practice Generator

A mobile-first PWA designed to solve the "blank canvas problem" for developers who practice vibe coding. Get personalized coding project ideas through a conversational interface with Claude AI and track your progress.

## Features

- 🎯 **Get New Ideas**: Conversational flow with Claude AI to generate personalized project ideas
- 📊 **Project Tracking**: Track projects with status (upcoming, in-progress, on-hold, completed), ratings, and notes
- ⚡ **Quick Capture**: Brain dump random ideas and convert them to full projects later
- 📈 **Insights**: Analyze your coding patterns and discover new areas to explore
- 📱 **PWA**: Installable on mobile devices with offline support

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** - Warm tone color scheme, mobile-first design
- **Supabase** - Backend, authentication, and database
- **Anthropic Claude API** - AI-powered project idea generation
- **React Router** - Client-side routing

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `supabase-schema.sql` (see below)
3. Copy your Supabase URL and Anon Key from Settings > API

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_ANTHROPIC_API_KEY=your-anthropic-api-key
```

### 4. Generate App Icons

The app includes an SVG icon (`public/icon.svg`). You'll need to generate PNG versions:

- Generate 192x192 and 512x512 PNG icons from the SVG
- Save them as:
  - `public/icon-192.png`
  - `public/icon-512.png`

You can use tools like:
- [favicon.io](https://favicon.io)
- [realfavicongenerator.net](https://realfavicongenerator.net)
- Or convert the SVG manually

### 5. Run Development Server

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Supabase Schema

Run this SQL in your Supabase SQL Editor:

```sql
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
```

## Project Structure

```
src/
  components/     # Reusable UI components
  pages/          # Page components
  hooks/          # Custom React hooks
  lib/            # Supabase and Anthropic clients
  types/          # TypeScript type definitions
  utils/          # Utility functions
  context/        # React contexts (Auth)
```

## Color Scheme

The app uses a warm tone color palette:
- **Primary**: Orange/Coral (#FF6B5A, #FF8556)
- **Accent**: Warm Amber (#FFB84D)
- **Neutral**: Warm beige/cream backgrounds (#FFFBF5)
- **Text**: Warm dark brown/gray (#3D2E1F)

## Mobile First

The app is designed mobile-first with:
- Bottom navigation bar on mobile
- Touch-friendly buttons (minimum 44x44px)
- Responsive breakpoints
- PWA support for installation

## License

MIT

## Author

Built with ❤️ for vibe coders everywhere