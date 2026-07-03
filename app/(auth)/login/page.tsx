import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";
import { GoogleButton } from "@/components/auth/GoogleButton";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-1.5 text-sm text-muted">Sign in to your ByteBraniacs account.</p>

      <div className="mt-8 space-y-4">
        <Suspense fallback={<div className="h-11 rounded-lg bg-paper-100" />}>
          <GoogleButton />
        </Suspense>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-line" />
          <span className="mono-chip text-muted">or</span>
          <div className="h-px flex-1 bg-line" />
        </div>

        <Suspense fallback={<div className="h-44 rounded-lg bg-paper-100" />}>
          <LoginForm />
        </Suspense>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        No account?{" "}
        <Link href="/register" className="font-medium text-brand-600 hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}
