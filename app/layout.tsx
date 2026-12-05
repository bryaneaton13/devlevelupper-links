import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { Toaster } from 'sonner';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { cn } from '@/lib/utils';
import { Analytics } from '@vercel/analytics/next';
import PlausibleProvider from 'next-plausible';
import { LevelUpArrowField } from '@/components/LevelUpArrowField';

export const metadata: Metadata = {
  title: 'DevLevelUpper',
  description:
    'Practical TypeScript, Next.js, and AI coding workflows — helping developers level up with the tools they use.',
  metadataBase: new URL('https://www.devlevelupper.com'),
  openGraph: {
    title: 'DevLevelUpper',
    description: 'Practical TypeScript, Next.js, and AI coding workflows.',
    url: 'https://www.devlevelupper.com',
    siteName: 'DevLevelUpper',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevLevelUpper',
    description: 'Practical TypeScript, Next.js, and AI coding workflows.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn(GeistSans.variable, GeistMono.variable)}>
      <body className="font-sans antialiased">
        <PlausibleProvider
          src="https://plausible.bryaneaton.com/js/plausible.js"
          scriptProps={{ 'data-domain': 'devlevelupper.com' } as React.ScriptHTMLAttributes<HTMLScriptElement>}
        >
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
            <main className="bento-bg relative min-h-screen overflow-x-clip bg-background">
              <LevelUpArrowField />
              <div className="relative z-10">{children}</div>
            </main>

            <Toaster theme="dark" position="top-center" richColors />
          </ThemeProvider>
        </PlausibleProvider>
        <Analytics />
      </body>
    </html>
  );
}
