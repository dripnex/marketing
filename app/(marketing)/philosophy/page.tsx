import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Philosophy — Dripnex',
  description:
    'SQLite is the source of truth. Plain files are easy to romanticize. Dripnex is a hackable AI note taker.',
};

const sections = [
  {
    title: 'Problem',
    highlight: 'Notes sit in a vendor cloud, or in a folder with no path to other surfaces.',
    content: [
      'Capture, write, and send usually live in three tools. The last mile is a dump of the model.',
      'The store has to work on this machine today. Sync later, without rewriting the product.',
    ],
  },
  {
    title: 'What it is',
    highlight: 'An AI note taker.',
    content: [
      'Messy input in. A note you’d send, not a dump of the model.',
      'Split source and preview. Notebooks, tags, tasks, an outline, a command palette.',
      'Storage is SQLite — local today, so the same notes can sync when other surfaces ship.',
      'The open-source core lives in dripnex/readide: parsing, storage, wikilinks, plugins.',
    ],
  },
  {
    title: 'One hard decision',
    highlight: 'SQLite is the source of truth.',
    content: [
      'Plain files are easy to romanticize.',
      'A local database is what you can sync later without a migration story. The other surfaces are not shipping yet. The store should not wait on them.',
      'Markdown is how a note looks, and how you export. It is not the store.',
    ],
  },
  {
    title: 'Hackable',
    highlight: 'A pack is a git repo you own.',
    content: [
      'init.js, styles.css, keybindings.json. A plugin or theme is its own repository. Version is the git tag. The artifact is a GitHub Release tarball.',
    ],
    list: [
      'Settings → Plugins → Install / Other package',
      'Settings → Themes (Available)',
      'Palettes are satellites. There is no official theme set.',
    ],
    footer: 'There is no public marketplace. You do not publish to Dripnex.',
  },
  {
    title: 'After sign-in',
    highlight: 'First launch is login.',
    content: [
      'Offline and Don’t Sync come after that. Don’t Sync is valid.',
      'Sync is optional and end-to-end. The store stays on this machine until other surfaces ship.',
    ],
    footer: 'An account is required. There is no path that opens the app without signing in.',
  },
];

export default function PhilosophyPage() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-24 px-4 sm:px-6">
      <div className="relative max-w-5xl mx-auto z-10">
        <header className="text-center mb-16 md:mb-20">
          <span className="section-label">Philosophy</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-6">
            One store.
            <br />
            <span className="gradient-text">A note you’d send.</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-[50ch] mx-auto leading-relaxed">
            Problem. What it is. One hard decision.
          </p>
        </header>

        <article className="flex flex-col gap-6 md:gap-8">
          {sections.map((section, i) => (
            <section key={i} className="rounded-xl bg-surface p-6 sm:p-8 md:p-10">
              <header className="flex items-baseline gap-4 mb-6 flex-col sm:flex-row sm:gap-4">
                <span className="text-lg font-extrabold text-accent font-mono leading-none shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
                  {section.title}
                </h2>
              </header>
              <div>
                <p className="text-xl sm:text-2xl font-semibold gradient-text leading-snug mb-5">
                  {section.highlight}
                </p>
                {section.content.map((p, pi) => (
                  <p
                    key={pi}
                    className="text-base text-text-secondary leading-relaxed mb-3 last:mb-0"
                  >
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="list-none my-6 p-4 sm:p-6 bg-inset border border-border rounded-lg">
                    {section.list.map((item, li) => (
                      <li
                        key={li}
                        className="flex items-start gap-3 py-2 text-sm text-text-secondary leading-relaxed"
                      >
                        <Check size={16} className="text-accent shrink-0 mt-[3px]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.footer && (
                  <p className="mt-6 pt-6 border-t border-border italic text-sm text-text-muted">
                    {section.footer}
                  </p>
                )}
              </div>
              {i === 2 && (
                <div className="mt-6 rounded-xl bg-inset border border-border p-6 font-mono text-sm leading-relaxed">
                  <div className="text-text-muted mb-2">{'// Store'}</div>
                  <div className="text-text-secondary">SQLite on this machine</div>
                  <div className="text-text-muted mt-4 mb-2">{'// Portability'}</div>
                  <div className="text-text-secondary">Export Markdown</div>
                  <div className="text-text-muted mt-4 mb-2">{'// Packs'}</div>
                  <div className="text-text-secondary">dripnex/plugin-*</div>
                  <div className="text-text-secondary">dripnex/theme-*</div>
                  <div className="text-text-secondary">{'{id}-{version}.tar.gz'}</div>
                  <div className="text-text-muted mt-4 mb-2">{'// Core'}</div>
                  <div className="text-text-secondary">github.com/dripnex/readide</div>
                </div>
              )}
            </section>
          ))}
        </article>

        <footer className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-text-primary mb-3">Download the desktop app.</h3>
          <p className="text-base text-text-secondary mb-8 max-w-[44ch] mx-auto">
            Sign in once. Then work offline. Don&apos;t Sync is valid.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/download"
              className="inline-flex items-center gap-3 rounded-lg bg-accent px-7 py-3.5 text-base font-medium text-white hover:bg-accent-hover"
            >
              Download
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-7 py-3.5 text-base font-medium text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
            >
              Back to home
            </Link>
          </div>
        </footer>
      </div>
    </section>
  );
}
