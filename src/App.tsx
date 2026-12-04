import { profile } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

function App() {
  const { lang, setLang, t } = useI18n();

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-100">
      <div className="text-center">
        <h1 className="font-display text-4xl font-semibold">{profile.name}</h1>
        <p className="mt-2 font-mono text-sm text-neutral-400">{t.home.title}</p>
        <button
          type="button"
          onClick={() => setLang(lang === "en" ? "es" : "en")}
          className="mt-6 rounded border border-neutral-700 px-3 py-1 font-mono text-xs"
        >
          {lang}
        </button>
      </div>
    </main>
  );
}

export default App;
