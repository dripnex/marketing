import type { Metadata } from 'next';
import PluginFilter from '@/components/PluginFilter';
import pluginsData from '@/data/plugins.json';
import { DEVELOPERS_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Plugins — Dripnex',
  description:
    'A plugin or theme is its own git repo. Install from Settings. There is no public marketplace.',
};

export default function PluginsPage() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-24 px-4 sm:px-6">
      <div className="relative max-w-5xl mx-auto z-10">
        <header className="text-center mb-10">
          <span className="section-label">Plugins</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-4">
            Packs are git repos <span className="text-accent">you own</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-[50ch] mx-auto leading-relaxed">
            A plugin or theme is its own repository. Version is the git tag. The artifact is a
            GitHub Release tarball. There is no public marketplace.
          </p>
        </header>

        <PluginFilter plugins={pluginsData} />

        <aside className="mt-16 mx-auto max-w-2xl border-t border-white/[0.06] pt-10">
          <h2 className="text-[15px] font-medium text-text-primary">How you install</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
            Settings → Plugins → Install / Other package. Themes: Settings → Themes (Available).
            You point at a repo you own. You do not publish to Dripnex.
          </p>
          <pre className="mt-5 overflow-x-auto rounded-md bg-white/[0.04] px-4 py-3 font-mono text-[13px] text-text-secondary">
            {`dripnex/plugin-vim
dripnex/plugin-mermaid
dripnex/plugin-math
dripnex/plugin-stamp
dripnex/theme-*
{id}-{version}.tar.gz`}
          </pre>
          <p className="mt-4 text-[13px] text-text-muted">
            First satellite:{' '}
            <a
              href="https://github.com/dripnex/plugin-stamp"
              className="text-text-secondary underline-offset-4 hover:text-text-primary hover:underline"
            >
              dripnex/plugin-stamp
            </a>
            .{' '}
            <a
              href={DEVELOPERS_URL}
              className="text-text-secondary underline-offset-4 hover:text-text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pack SDK
            </a>
            .
          </p>
        </aside>
      </div>
    </section>
  );
}
