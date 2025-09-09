import { apps } from '@/lib/apps-data';
import { AppCard } from '@/components/app-card';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tighter">
          Apps Directory
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A comprehensive directory of applications. Each listing serves as a do-follow backlink.
        </p>
      </header>
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {apps
            .filter(app => app.loc.startsWith('https://www.appsg.site/'))
            .map(app => (
              <AppCard key={app.loc} app={app} />
            ))}
        </div>
      </section>
      <footer className="text-center mt-12 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Apps Directory. All rights reserved.</p>
      </footer>
    </main>
  );
}
