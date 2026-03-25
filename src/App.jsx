import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles, RefreshCw, AlertTriangle, Heart } from 'lucide-react';
import MessageCard from './components/MessageCard';

function LoadingCards() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div key={idx} className="rounded-2xl bg-white/70 p-5 shadow-sm">
          <div className="mb-3 h-6 w-36 animate-pulse rounded-full bg-blush-300" />
          <div className="mb-2 h-4 w-full animate-pulse rounded bg-blush-200" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-blush-200" />
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/slack/messages?limit=10');
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Slack request failed.');
      }
      setMessages(Array.isArray(data.messages) ? data.messages : []);
    } catch (fetchError) {
      setError(fetchError.message || 'Could not load messages.');
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-blush-100 via-blush-200 to-barbie-100 text-slate-900">
      <section className="px-4 py-8 sm:px-5 sm:py-10">
        <div className="mx-auto max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-gradient-to-br from-barbie-500 via-barbie-400 to-barbie-600 px-5 py-8 text-white shadow-lg sm:px-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium">
              <Crown className="h-4 w-4" />
              <span>Barbie Inbox</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your Last 10 Slack Messages</h1>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Your latest notes, updates, and one-liners, now wrapped in a glittery Barbie mood.
            </p>
            <button
              type="button"
              onClick={loadMessages}
              className="mt-5 inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-base font-semibold text-barbie-700 transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Messages
            </button>
          </motion.div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 px-1">
              <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-barbie-700">
                <Sparkles className="h-5 w-5 text-sparkle-500" />
                Recent Message Feed
              </h2>
            </div>

            {loading && <LoadingCards />}

            {!loading && error && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blush-300 px-3 py-1.5 text-sm font-medium text-barbie-700">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Couldn&apos;t load messages</span>
                </div>
                <p className="text-base leading-relaxed text-slate-700">{error}</p>
                <button
                  type="button"
                  onClick={loadMessages}
                  className="mt-4 inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full bg-barbie-500 px-5 py-2.5 text-base font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </button>
              </motion.div>
            )}

            {!loading && !error && messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-white p-6 text-center shadow-sm"
              >
                <Heart className="mx-auto mb-3 h-8 w-8 text-barbie-500" />
                <p className="text-base leading-relaxed text-slate-700">
                  No recent messages were found for your connected Slack user.
                </p>
              </motion.div>
            )}

            {!loading &&
              !error &&
              messages.map((message, index) => <MessageCard key={message.id} message={message} index={index} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
