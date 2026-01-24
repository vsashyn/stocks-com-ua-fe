import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from '@tanstack/react-router';
import { createFileRoute } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { t } = useTranslation();
  const [ticker, setTicker] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedTicker = ticker.trim().toUpperCase();
    if (trimmedTicker && !isLoading) {
      setIsLoading(true);
      try {
        await navigate({
          to: '/ticker/$ticker',
          params: { ticker: trimmedTicker },
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <form
          onSubmit={(e) => {
            void handleSearch(e);
          }}
          className="flex flex-col gap-2"
        >
          <label htmlFor="ticker-input" className="sr-only">
            {t('common.enterCompanyTicker')}
          </label>
          <Input
            id="ticker-input"
            type="text"
            placeholder={t('common.enterCompanyTicker')}
            className="w-full"
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" aria-hidden="true" />
                {t('common.search')}
              </>
            ) : (
              t('common.search')
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
