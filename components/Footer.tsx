import { Channel } from '@/lib/config';
import { ModeToggle } from './ModeToggle';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
      <div className="flex items-center gap-3 font-mono">
        <Link href="/" className="hover:text-foreground transition-colors">
          {Channel.handle}
        </Link>
        <span aria-hidden="true" className="text-border">
          ·
        </span>
        <Link
          href="https://github.com/bryaneaton13/devlevelupper-links"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          source ↗
        </Link>
      </div>
      <ModeToggle />
    </footer>
  );
}
