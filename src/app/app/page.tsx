import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import {
  AndroidSteps,
  AppQrCode,
  AskReception,
  DownloadButton,
  PlatformCard,
} from "@/components/app-download";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { LogMark } from "@/components/log-mark";
import { SiteFooter } from "@/components/site-footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { detectPlatform, fetchAppLinks } from "@/lib/app-links";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const description =
  "Download the LOG Fitness member app for iPhone or Android: check your membership, see payments, check in at the door and ask to renew at Lord of Gyms & Fitness, Hetauda.";

export const metadata: Metadata = {
  title: "Get the LOG Fitness app",
  description,
  alternates: { canonical: "/app" },
  openGraph: {
    url: "/app",
    title: "Get the LOG Fitness app",
    description,
  },
};

/**
 * /app — the page the gym's SMS invite links to. Links come live from the gym
 * software (`public_app_links`), so a new APK needs no redeploy.
 *
 * iPhone → straight to the App Store. Android → the APK button and three
 * install steps. Anything else → both buttons and a QR to open this page on a
 * phone. A missing link (or no answer from the server) shows "ask at
 * reception" instead of a dead button.
 */
export default async function AppPage() {
  const platform = detectPlatform((await headers()).get("user-agent"));
  const links = await fetchAppLinks();

  if (platform === "ios" && links?.iosUrl) {
    redirect(links.iosUrl);
  }

  return (
    <>
      <header className="border-b border-border/60">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" aria-label="LOG home">
            <LogMark className="h-6 w-auto" />
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="flex items-center gap-2 text-xs tracking-label text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back to site
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="relative overflow-hidden border-b border-border/60 dark bg-tar-road">
          <DotPattern
            className={cn(
              "fill-white/[0.05]",
              "[mask-image:radial-gradient(500px_circle_at_50%_0%,white,transparent)]"
            )}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
            <span className="text-xs tracking-label text-muted-foreground">
              Members
            </span>
            <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
              Get the LOG Fitness app
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Your membership in your pocket
              {links?.gymName ? ` at ${links.gymName}` : ""}: days left,
              payments, door check-in and renewal requests. Sign in with your
              card number or phone and the PIN the front desk sent you.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
          {!links ? (
            <AskReception withPhone />
          ) : platform === "android" ? (
            <AndroidView androidUrl={links.androidUrl} />
          ) : (
            <OtherView iosUrl={links.iosUrl} androidUrl={links.androidUrl} />
          )}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

function AndroidView({ androidUrl }: { androidUrl: string | null }) {
  if (!androidUrl) return <AskReception withPhone />;
  return (
    <div className="space-y-10">
      <DownloadButton href={androidUrl} label="Download for Android" />
      <div>
        <h2 className="mb-5 text-xs tracking-label text-muted-foreground">
          How to install
        </h2>
        <AndroidSteps />
      </div>
    </div>
  );
}

function OtherView({
  iosUrl,
  androidUrl,
}: {
  iosUrl: string | null;
  androidUrl: string | null;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1fr_auto]">
      <PlatformCard title="iPhone" href={iosUrl} label="App Store" />
      <PlatformCard
        title="Android"
        href={androidUrl}
        label="Download for Android"
      >
        <p className="text-xs leading-relaxed text-muted-foreground">
          Open the file on your phone; if Android asks, allow installs from
          your browser.
        </p>
      </PlatformCard>
      <AppQrCode url={siteConfig.appPageUrl} />
    </div>
  );
}
