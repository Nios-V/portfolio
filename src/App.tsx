import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { profile } from "@/content/portfolio";
import { useI18n } from "@/lib/i18n";

function App() {
  const { t } = useI18n();

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-100">
      <header className="fixed top-4 right-4">
        <LanguageSwitcher />
      </header>
      <div className="text-center">
        <h1 className="font-display text-4xl font-semibold">{profile.name}</h1>
        <p className="mt-2 font-mono text-sm text-neutral-400">{t.home.title}</p>
      </div>
    </main>
  );
}

export default App;
