import Link from "next/link";
import { EVENT } from "@/lib/constants";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Form side */}
      <div className="flex flex-col px-6 py-8 sm:px-10">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-xs text-white">
            B
          </span>
          ByteBraniacs
        </Link>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm py-10">{children}</div>
        </div>
        <p className="text-center text-xs text-muted">
          © {EVENT.edition} ByteBraniacs · {EVENT.dates}
        </p>
      </div>

      {/* Brand side */}
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <div className="absolute inset-0 bg-grid-dark [background-size:32px_32px]" />
        <div className="absolute inset-0 bg-aurora opacity-70" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <span className="eyebrow !text-brand-400">National Hackathon · 36 hrs</span>
          <div>
            <h2 className="display text-5xl text-white">
              Build bold.
              <br />
              <span className="text-gradient">Ship fast.</span>
              <br />
              Win big.
            </h2>
            <p className="mt-6 max-w-md text-muted-fg">
              Six tracks. Real prizes. A ByteCoins economy that rewards every milestone — not
              just the podium. Register your team and start your run.
            </p>
          </div>
          <div className="flex gap-8 font-mono text-sm text-muted-fg">
            <div>
              <div className="text-2xl font-bold text-white">6</div>
              tracks
            </div>
            <div>
              <div className="text-2xl font-bold text-white">36h</div>
              of building
            </div>
            <div>
              <div className="text-2xl font-bold text-white">₹1.75L+</div>
              in prizes
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
