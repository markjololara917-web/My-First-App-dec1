export type Project = { slug: string; name: string; description: string };

export const projects: Project[] = [
  { slug: "my-first-website", name: "My First Website", description: "A personal website built using Next.js." },
  { slug: "classready", name: "ClassReady", description: "A classroom readiness monitoring system." },
  { slug: "geoquest", name: "GeoQuest", description: "A mobile game project built with Flutter." },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
