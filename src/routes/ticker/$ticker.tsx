import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { fetchStockData } from '@/lib/api';
import type { StockData } from '@/lib/api';
import { MetricBlock } from '@/components/metric-block';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/ticker/$ticker')({
  loader: async ({ params }) => {
    const data = await fetchStockData(params.ticker);
    return data;
  },
  component: TickerPage,
});

const BLOCK_ORDER: (keyof StockData)[] = [
  'market_summary',
  'valuation',
  'profitability',
  'dividends',
  'forecasts',
  'balance_sheet',
  'financial_health',
];

function TickerPage() {
  const { ticker } = Route.useParams();
  const { data } = Route.useLoaderData();

  return (
    <div className="min-h-screen px-4 py-4 pt-16 sm:px-6 md:px-8">
      <div className="mx-auto max-w-6xl w-full">
        <div className="mb-6 flex items-center gap-2 sm:gap-4 min-w-0">
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link to="/" aria-label="Go back">
              <ArrowLeft className="size-5" aria-hidden="true" />
            </Link>
          </Button>
          <h1 className="text-2xl sm:text-3xl font-bold text-destructive truncate min-w-0">
            {ticker}
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {BLOCK_ORDER.map((blockKey) => {
            const metrics = data[blockKey];
            if (!metrics || metrics.length === 0) return null;

            return (
              <MetricBlock
                key={blockKey}
                titleKey={blockKey}
                metrics={metrics}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
