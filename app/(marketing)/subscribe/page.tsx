import type { Metadata } from 'next';
import { getProductConfig } from '@/lib/config';
import SubscribeFlow from '@/components/SubscribeFlow';

export const metadata: Metadata = {
  title: 'Get Dripnex Pro',
  description:
    'Start a Pro trial. Sync and extras. Same SQLite store.',
};

export default function SubscribePage() {
  const config = getProductConfig();

  return (
    <section className="pt-32 sm:pt-40 pb-24 px-4 sm:px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <SubscribeFlow
          trialDays={config.trialDays}
          plans={JSON.parse(JSON.stringify(config.plans))}
          guarantees={JSON.parse(JSON.stringify(config.guarantees))}
        />
      </div>
    </section>
  );
}
