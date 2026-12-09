import QRCode from "qrcode";
import {
  Download,
  FileCheck,
  KeyRound,
  MessageCircle,
  Phone,
  Smartphone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/** "Ask at reception" — shown instead of a dead button when a link is missing. */
export function AskReception({
  withPhone = false,
  className,
}: {
  withPhone?: boolean;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border border-border/60 bg-band p-5 text-sm leading-relaxed",
        className
      )}
    >
      <p className="font-medium text-foreground">
        Ask at reception for the app.
      </p>
      <p className="mt-1 text-muted-foreground">
        The front desk will help you install it and give you your PIN.
      </p>
      {withPhone && (
        <div className="mt-4 flex flex-wrap gap-3">
          <Button asChild variant="outline" size="sm">
            <a href={siteConfig.phoneHref}>
              <Phone aria-hidden />
              {siteConfig.phoneDisplay}
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden />
              WhatsApp
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}

/** The big store / APK button. */
export function DownloadButton({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Button
      asChild
      size="lg"
      className={cn("h-14 w-full text-base sm:w-auto", className)}
    >
      <a href={href} rel="noopener">
        <Download aria-hidden className="size-5" />
        {label}
      </a>
    </Button>
  );
}

const androidSteps = [
  {
    icon: Download,
    title: "Tap Download",
    body: "The app file saves to your phone.",
  },
  {
    icon: FileCheck,
    title: "Open the file",
    body: "If Android asks, allow installs from your browser.",
  },
  {
    icon: KeyRound,
    title: "Install and sign in",
    body: "Use your card number or phone and the PIN from your SMS.",
  },
];

/** The three install steps for the APK. */
export function AndroidSteps() {
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {androidSteps.map(({ icon: Icon, title, body }, i) => (
        <li
          key={title}
          className="rounded-lg border border-border/60 bg-band p-5"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="text-xs tracking-label text-muted-foreground">
              Step {i + 1}
            </span>
          </div>
          <p className="mt-4 font-medium text-foreground">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {body}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** One platform's card on the desktop view: button, or "ask at reception". */
export function PlatformCard({
  title,
  href,
  label,
  children,
}: {
  title: string;
  href: string | null;
  label: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-lg border border-border/60 p-6">
      <div className="flex items-center gap-3">
        <Smartphone aria-hidden className="size-5 text-muted-foreground" />
        <h2 className="font-display text-2xl tracking-wide text-foreground">
          {title}
        </h2>
      </div>
      {href ? (
        <DownloadButton href={href} label={label} className="sm:w-full" />
      ) : (
        <AskReception />
      )}
      {href && children}
    </div>
  );
}

/** QR of the download page, drawn as inline SVG at render time. */
export async function AppQrCode({ url }: { url: string }) {
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#17181d", light: "#ffffff" },
  });

  return (
    <figure className="flex flex-col items-center gap-4 rounded-lg border border-border/60 p-6 text-center">
      <div
        role="img"
        aria-label={`QR code for ${url}`}
        className="size-48 rounded-md bg-white p-2 [&_svg]:size-full"
        // Generated locally from a fixed URL by the qrcode package.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <figcaption>
        <p className="font-medium text-foreground">Scan with your phone</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {url.replace(/^https:\/\//, "")}
        </p>
      </figcaption>
    </figure>
  );
}
