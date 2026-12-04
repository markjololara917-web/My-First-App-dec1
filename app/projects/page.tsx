import Link from "next/link";

export const metadata = { title: "Projects | Markjolo Lara" };

const projects = [
  { slug: "my-first-website", name: "My First Website", description: "A personal website built using Next.js." },
  { slug: "classready", name: "ClassReady", description: "A classroom readiness monitoring system." },
  { slug: "geoquest", name: "GeoQuest", description: "A mobile game project built with Flutter." },
];

export default function ProjectsPage() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-2">My Projects</h1>
      <p className="text-gray-600 mb-6">Select a project or test the special screens.</p>
      <div className="grid gap-5">
        {projects.map((project) => (
          <div key={project.slug} className="border rounded-xl p-5 shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">{project.name}</h2>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <Link href={`/projects/${project.slug}`} className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">View Project</Link>
          </div>
        ))}
        <div className="border rounded-xl p-5 shadow-sm">
          <h2 className="text-2xl font-semibold mb-2">Error Screen Demo</h2>
          <p className="text-gray-600 mb-4">Open this page to see the error screen and its Try Again button.</p>
          <Link href="/projects/broken" className="inline-block rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700">View Error Screen</Link>
        </div>
        <div className="border rounded-xl p-5 shadow-sm">
          <h2 className="text-2xl font-semibold mb-2">Not Found Screen Demo</h2>
          <p className="text-gray-600 mb-4">Open this page to see the not-found screen for an unknown project.</p>
          <Link href="/projects/anything-else" className="inline-block rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700">View Not Found Screen</Link>
        </div>
      </div>
    </main>
  );
}
