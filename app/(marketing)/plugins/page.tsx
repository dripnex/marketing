import type { Metadata } from 'next';
import PluginFilter from '@/components/PluginFilter';
import pluginsData from '@/data/plugins.json';
import { DEVELOPERS_URL, DOCS_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Plugins — Dripnex',
  description:
    'Extend the hackable AI note taker. Packs are git repos you own. Install from Settings.',
};

export default function PluginsPage() {
  return (
    <section className="relative px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <div className="relative z-10 mx-auto max-w-5xl">
        <header className="mb-10 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Plugins</p>
          <h1 className="mt-4 font-serif text-[clamp(2rem,5.5vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-text-primary">
            Extend the hackable AI note taker.
          </h1>
          <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-text-secondary">
            Packs are git repos you own. Install from Settings. There is no store.
          </p>
        </header>

        <PluginFilter plugins={pluginsData} />

        <aside className="mx-auto mt-16 max-w-2xl border-t border-white/[0.06] pt-10">
          <h2 className="font-serif text-[1.35rem] leading-snug text-text-primary">
            One git repo per pack
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
            Version is the git tag. The artifact is a tarball on the GitHub Release —{' '}
            <code className="font-mono text-[13px] text-text-primary">{'{id}-{version}.tar.gz'}</code>
            . Satellites live at <code className="font-mono text-[13px]">dripnex/plugin-*</code> and{' '}
            <code className="font-mono text-[13px]">dripnex/theme-*</code>.
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-text-secondary">
            Users: Settings → Plugins → Install / Other package. Themes: Settings → Themes
            (Available).{' '}
            <a
              href={`${DOCS_URL}/plugins`}
              className="text-text-primary underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              docs.dripnex.app/plugins
            </a>
            .
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-text-secondary">
            Authors pack a Release on a repo they own.{' '}
            <a
              href={DEVELOPERS_URL}
              className="text-text-primary underline-offset-4 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              developers.dripnex.app
            </a>
            .
          </p>
        </aside>
      </div>
    </section>
  );
}
