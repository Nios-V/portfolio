import { profile, ui } from "@/content/portfolio";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-100">
      <div className="text-center">
        <h1 className="font-display text-4xl font-semibold">{profile.name}</h1>
        <p className="mt-2 font-mono text-sm text-neutral-400">{ui.es.home.title}</p>
      </div>
    </main>
  );
}

export default App;
