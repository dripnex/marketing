'use client';

import { Database, HardDrive, Package, PenLine, Puzzle, Sparkles } from 'lucide';
import { CyclingMorphIcon } from '@/components/icons/CyclingMorphIcon';

const beats = [
  {
    kicker: '01',
    title: 'A note you’d send',
    body: 'Messy input in. The product is an AI note taker. What you keep is a document a person will send — not a dump of the model.',
    from: Sparkles,
    to: PenLine,
  },
  {
    kicker: '02',
    title: 'Packs are repos you own',
    body: 'init.js, styles.css, keybindings.json. A plugin or theme is its own git repo. Install from Settings. There is no public marketplace.',
    from: Puzzle,
    to: Package,
  },
  {
    kicker: '03',
    title: 'SQLite on this machine',
    body: 'The store is a local database. Markdown is how a note looks, and how you export. Sync comes when other surfaces ship.',
    from: HardDrive,
    to: Database,
  },
] as const;

export default function FeatureBeats() {
  return (
    <div className="grid gap-16 sm:grid-cols-3 sm:gap-10">
      {beats.map((item, index) => (
        <div key={item.title}>
          <div className="flex items-center gap-2.5 text-accent">
            <CyclingMorphIcon
              from={item.from}
              to={item.to}
              size={22}
              delayMs={index * 400}
              className="text-accent"
            />
            <p className="font-mono text-[11px]">{item.kicker}</p>
          </div>
          <h2 className="mt-3 font-serif text-[1.35rem] leading-snug text-text-primary">
            {item.title}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
