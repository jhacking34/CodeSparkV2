import { useMemo } from 'react';
import { useProjects } from './useProjects';

export interface InsightsData {
  tagFrequency: { tag: string; count: number }[];
  completionRate: number;
  averageCompletionTime: number | null;
  suggestion: string | null;
  totalProjects: number;
  completedProjects: number;
  inProgressProjects: number;
}

export const useInsights = () => {
  const { projects } = useProjects();

  const insights = useMemo<InsightsData>(() => {
    const total = projects.length;
    const completed = projects.filter((p) => p.status === 'completed').length;
    const inProgress = projects.filter((p) => p.status === 'in-progress').length;

    // Calculate tag frequency
    const tagMap = new Map<string, number>();
    projects.forEach((project) => {
      if (project.focus_tags && project.focus_tags.length > 0) {
        project.focus_tags.forEach((tag) => {
          tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
        });
      }
    });

    const tagFrequency = Array.from(tagMap.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);

    // Calculate completion rate
    const completionRate = total > 0 ? (completed / total) * 100 : 0;

    // Calculate average completion time (in days)
    const completedProjectsWithDates = projects.filter(
      (p) => p.status === 'completed' && p.started_at && p.completed_at
    );

    let averageCompletionTime: number | null = null;
    if (completedProjectsWithDates.length > 0) {
      const totalDays = completedProjectsWithDates.reduce((sum, p) => {
        const start = new Date(p.started_at!).getTime();
        const end = new Date(p.completed_at!).getTime();
        const days = (end - start) / (1000 * 60 * 60 * 24);
        return sum + days;
      }, 0);
      averageCompletionTime = totalDays / completedProjectsWithDates.length;
    }

    // Generate suggestion
    let suggestion: string | null = null;
    if (tagFrequency.length > 0 && total >= 3) {
      const topTag = tagFrequency[0];
      const backendTags = ['backend', 'api', 'server', 'database', 'auth'];
      const frontendTags = ['ui', 'frontend', 'react', 'design', 'css', 'ui/ux'];
      
      const hasBackendFocus = tagFrequency.some((t) =>
        backendTags.some((bt) => t.tag.toLowerCase().includes(bt))
      );
      const hasFrontendFocus = tagFrequency.some((t) =>
        frontendTags.some((ft) => t.tag.toLowerCase().includes(ft))
      );

      if (hasBackendFocus && !hasFrontendFocus) {
        suggestion = "You've been focusing on backend - maybe try a UI-focused project next?";
      } else if (hasFrontendFocus && !hasBackendFocus) {
        suggestion = "You've been focusing on UI - maybe try a backend or API project next?";
      } else if (topTag.count >= 3) {
        suggestion = `You've used "${topTag.tag}" ${topTag.count} times - consider exploring something new!`;
      }
    }

    return {
      tagFrequency,
      completionRate,
      averageCompletionTime,
      suggestion,
      totalProjects: total,
      completedProjects: completed,
      inProgressProjects: inProgress,
    };
  }, [projects]);

  return insights;
};
