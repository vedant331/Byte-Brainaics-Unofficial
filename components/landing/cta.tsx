import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT } from "@/lib/constants";

export function RegisterCta() {
  return (
    <section id="register" className="scroll-mt-20 py-24">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-ink px-8 py-16 text-center sm:px-16">
          <div className="absolute inset-0 bg-grid-dark [background-size:32px_32px] opacity-40" />
          <div className="absolute inset-0 bg-aurora opacity-60" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="display text-4xl text-white sm:text-5xl">
              Your slot is one form away.
            </h2>
            <p className="mt-4 text-lg text-muted-fg">
              Registration closes {EVENT.dates.split("–")[0]}. Free to enter. Solo or team of 3.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/register">
                <Button size="lg" className="group">
                  Register now
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="border-ink-700 bg-transparent text-white hover:bg-ink-800">
                  I already have an account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
