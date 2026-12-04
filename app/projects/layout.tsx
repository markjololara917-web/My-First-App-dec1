export default function ProjectsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <header className="max-w-4xl mx-auto px-8 pt-5">
        <h2 className="text-lg font-bold border-b pb-3">My Project Collection</h2>
      </header>
      {children}
    </>
  );
}
