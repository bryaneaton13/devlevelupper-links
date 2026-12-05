import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Footer from '@/components/Footer';
import { GitHubIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from '@/components/BrandIcons';
import { Channel, FeaturedVideos, ResourceLinks, SetupItems, SocialLinks, type SocialLinkItem } from '@/lib/config';

function SocialBrandIcon({ id }: { id: SocialLinkItem['id'] }) {
  switch (id) {
    case 'youtube':
      return <YouTubeIcon className="h-4 w-4 text-red-500" />;
    case 'github':
      return <GitHubIcon className="h-4 w-4 text-foreground" />;
    case 'tiktok':
      return <TikTokIcon className="h-4 w-4 text-teal-400" />;
    case 'instagram':
      return <InstagramIcon className="h-4 w-4 text-pink-400" />;
  }
}

export default function Page() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-3.5">
        {/* Header Bento Card */}
        <header className="flex flex-col gap-4 rounded-2xl border border-border bg-card/75 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Image
              src="/assets/devlevelupper_logo.png"
              alt={Channel.name}
              width={48}
              height={48}
              priority
              className="h-12 w-12 shrink-0 rounded-xl border border-border"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">{Channel.name}</h1>
                <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {Channel.handle}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{Channel.tagline}</p>
            </div>
          </div>

          <Link
            href={Channel.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <YouTubeIcon className="h-4 w-4 text-red-500" />
            <span>Subscribe</span>
          </Link>
        </header>

        {/* Top Bento Row: Top Videos + Socials */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.25fr_1fr]">
          {/* Start Watching */}
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card/75 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span>Start Watching</span>
              <span>Top Videos</span>
            </div>

            <div className="flex flex-col gap-2">
              {FeaturedVideos.map((video) => (
                <Link
                  key={video.href}
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/60 px-3 py-2.5 transition-colors hover:border-muted-foreground/50 hover:bg-secondary/50"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-foreground group-hover:text-foreground">
                      {video.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">{video.meta}</div>
                  </div>
                  <span className="shrink-0 rounded-md border border-blue-500/30 bg-blue-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-600 dark:text-blue-300">
                    {video.tag}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Elsewhere / Socials */}
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card/75 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span>Elsewhere</span>
              <span>Socials</span>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-2.5">
              {SocialLinks.map((social) => (
                <Link
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-3 rounded-xl border border-border/80 bg-background/60 p-3 transition-colors hover:border-muted-foreground/50 hover:bg-secondary/50"
                >
                  <div className="flex items-center justify-between">
                    <SocialBrandIcon id={social.id} />
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{social.label}</div>
                    <div className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">{social.handle}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Bottom Bento Row: Playlists & Code + My Setup */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {/* Playlists & Code */}
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card/75 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span>Playlists &amp; Code</span>
              <span>Resources</span>
            </div>

            <div className="flex flex-col gap-2">
              {ResourceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-background/60 px-3 py-2 text-sm text-foreground/90 transition-colors hover:border-muted-foreground/50 hover:bg-secondary/50 hover:text-foreground"
                >
                  <span className="truncate font-medium">{item.label}</span>
                  <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground group-hover:text-foreground">
                    <span>{item.meta}</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* My Setup / Affiliates */}
          <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card/75 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <span>My Setup</span>
              <span>Affiliates</span>
            </div>

            <div className="flex flex-1 flex-col justify-center gap-2.5">
              {SetupItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-border/80 bg-background/60 p-2.5 transition-colors hover:border-muted-foreground/50 hover:bg-secondary/50"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-lg border border-border object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                      <span className="truncate">{item.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </div>
                    <div className="mt-0.5 truncate text-xs text-muted-foreground">{item.description}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <Footer />
      </div>
    </div>
  );
}
