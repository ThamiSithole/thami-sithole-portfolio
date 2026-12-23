import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export function getPortfolioContext(): string {
  const projectContext = projects.map((project) => ({
    name: project.name,
    eyebrow: project.eyebrow,
    summary: project.summary,
    problem: project.problem,
    role: project.role,
    stack: project.stack,
    highlights: project.highlights,
    status: project.status,
    featured: Boolean(project.featured),
    liveHref: project.liveHref,
    githubHref: project.githubHref,
    proofLinks: project.proofLinks,
  }));

  return JSON.stringify(
    {
      profile: {
        name: profile.name,
        role: profile.role,
        location: profile.location,
        summary: profile.summary,
        focusAreas: profile.focusAreas,
        toolkit: profile.toolkit,
        workingStyle: profile.workingStyle,
        availability: profile.availability,
        contacts: profile.contacts,
        sitePages: profile.sitePages,
      },
      projects: projectContext,
    },
    null,
    2,
  );
}
