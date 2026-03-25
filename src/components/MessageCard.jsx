import { motion } from 'framer-motion';
import { MessageCircleHeart, Hash } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function MessageCard({ message, index }) {
  const createdAt = new Date(message.createdAt);
  const timeLabel = Number.isNaN(createdAt.getTime())
    ? 'Unknown time'
    : formatDistanceToNow(createdAt, { addSuffix: true });

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="rounded-2xl bg-white/85 p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-barbie-100 px-3 py-1.5 text-sm font-medium text-barbie-700">
          <Hash className="h-4 w-4" />
          <span>#{message.channelName}</span>
        </div>
        <time className="text-sm text-barbie-700/75">{timeLabel}</time>
      </header>

      <p className="text-base leading-relaxed text-slate-700 whitespace-pre-wrap">{message.text}</p>

      <footer className="mt-4 inline-flex items-center gap-2 text-sm text-barbie-600">
        <MessageCircleHeart className="h-4 w-4" />
        <span>Pulled from your Slack history</span>
      </footer>
    </motion.article>
  );
}
