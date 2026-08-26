'use client';

import { useMemo, useState } from 'react';
import {
  Clock,
  Copy,
  GitBranch,
  Link,
  Puzzle,
  Sigma,
  Sparkles,
  Table,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Plugin {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  category: string;
  icon: string;
  builtin: boolean;
  role?: string;
  repository?: string;
  tags: string[];
}

interface PluginFilterProps {
  plugins: Plugin[];
}

type KindFilter = 'all' | 'builtin' | 'satellite';

const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  'git-branch': GitBranch,
  sigma: Sigma,
  table: Table,
  terminal: Terminal,
  link: Link,
  copy: Copy,
  clock: Clock,
};

const KIND_CHIPS: { id: KindFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'builtin', label: 'Ships in the app' },
  { id: 'satellite', label: 'Satellite' },
];

function matchesKind(plugin: Plugin, kind: KindFilter) {
  if (kind === 'builtin') return plugin.builtin;
  if (kind === 'satellite') return !plugin.builtin;
  return true;
}

function githubUrl(repository: string) {
  return `https://github.com/${repository}`;
}

export default function PluginFilter({ plugins }: PluginFilterProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [kind, setKind] = useState<KindFilter>('all');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const cats = new Set(plugins.map(p => p.category));
    return ['All', ...Array.from(cats).sort()];
  }, [plugins]);

  const filteredPlugins = useMemo(() => {
    const q = search.trim().toLowerCase();

    return plugins
      .filter(plugin => matchesKind(plugin, kind))
      .filter(plugin => (activeCategory === 'All' ? true : plugin.category === activeCategory))
      .filter(plugin => {
        if (!q) return true;
        const hay = [
          plugin.name,
          plugin.description,
          plugin.author,
          plugin.repository ?? '',
          plugin.id,
          ...plugin.tags,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [plugins, activeCategory, kind, search]);

  const kindCounts = useMemo(
    () => ({
      all: plugins.length,
      builtin: plugins.filter(p => p.builtin).length,
      satellite: plugins.filter(p => !p.builtin).length,
    }),
    [plugins],
  );

  return (
    <div>
      <div className="mb-4">
        <label htmlFor="plugin-search" className="sr-only">
          Search plugins
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            id="plugin-search"
            type="search"
            placeholder="Search packs…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full rounded-md border border-white/[0.08] bg-surface px-3 py-2.5 pl-10 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div
        className="mb-3 flex flex-wrap items-center gap-1.5"
        role="radiogroup"
        aria-label="Filter by how a pack ships"
      >
        {KIND_CHIPS.map(chip => {
          const isActive = kind === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => setKind(chip.id)}
              className={chipClass(isActive)}
            >
              {chip.label}
              <span className={countClass(isActive)}>{kindCounts[chip.id]}</span>
            </button>
          );
        })}
      </div>

      <div
        className="mb-6 flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Filter plugins by category"
      >
        {categories.map(category => {
          const isActive = activeCategory === category;
          const count =
            category === 'All'
              ? plugins.filter(p => matchesKind(p, kind)).length
              : plugins.filter(p => p.category === category && matchesKind(p, kind)).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={chipClass(isActive)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
              <span className={countClass(isActive)}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mb-3 font-mono text-[11px] text-text-muted">
        {filteredPlugins.length === plugins.length
          ? `${filteredPlugins.length} packs`
          : `${filteredPlugins.length} of ${plugins.length} packs`}
      </p>

      <div
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        role="tabpanel"
        aria-label={`Plugins in ${activeCategory} category`}
      >
        {filteredPlugins.map(plugin => (
          <PluginCard key={plugin.id} plugin={plugin} />
        ))}
      </div>

      {filteredPlugins.length === 0 && (
        <div className="glass-card p-10 text-center">
          <p className="mb-1 text-sm font-medium text-text-primary">No packs found</p>
          <p className="text-sm text-text-muted">
            {search ? (
              <>
                Nothing matches &ldquo;<span className="text-text-secondary">{search}</span>
                &rdquo;.
              </>
            ) : (
              <>Try another filter.</>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

function PluginCard({ plugin }: { plugin: Plugin }) {
  const Icon = ICONS[plugin.icon] ?? Puzzle;
  const repo = plugin.repository;

  return (
    <article className="glass-card flex flex-col p-4 transition-colors hover:border-white/[0.14]">
      <div className="flex items-start gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-inset text-accent"
          aria-hidden="true"
        >
          <Icon size={18} strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="truncate text-[15px] font-medium leading-tight text-text-primary">
              {plugin.name}
            </h3>
            {plugin.builtin ? (
              <span className="shrink-0 rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-accent">
                Ships in the app
              </span>
            ) : (
              <span className="shrink-0 rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-text-secondary">
                Satellite
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-[12px] text-text-muted">
            by {plugin.author}
            <span className="mx-1.5 text-white/20">·</span>
            <span className="font-mono">v{plugin.version}</span>
          </p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-text-secondary">
        {plugin.description}
      </p>

      <div className="mt-auto pt-3">
        {plugin.builtin ? (
          <p className="text-[12px] text-text-muted">Already in the desktop app.</p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            {repo ? (
              <a
                href={githubUrl(repo)}
                className="truncate font-mono text-[12px] text-text-secondary underline-offset-4 hover:text-text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {repo}
              </a>
            ) : (
              <span className="font-mono text-[12px] text-text-muted">{plugin.id}</span>
            )}
            <span className="shrink-0 text-[12px] text-text-muted">Install in Settings</span>
          </div>
        )}
      </div>
    </article>
  );
}

function chipClass(active: boolean) {
  return cn(
    'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent',
    active
      ? 'border border-accent/25 bg-accent/10 text-accent'
      : 'border border-white/[0.08] bg-surface text-text-muted hover:border-white/[0.14] hover:text-text-primary',
  );
}

function countClass(active: boolean) {
  return cn(
    'rounded px-1 py-px font-mono text-[10px]',
    active ? 'bg-accent/15 text-accent' : 'bg-white/[0.04] text-text-muted',
  );
}
