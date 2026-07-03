import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { GoogleButton } from "@/components/auth/GoogleButton";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
      <p className="mt-1.5 text-sm text-muted">
        One account per participant. You&apos;ll register your team next.
      </p>

      <div className="mt-8 space-y-4">
        <Suspense fallback={<div className="h-11 rounded-lg bg-paper-100" />}>
          <GoogleButton redirectTo="/register-team" />
        </Suspense>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-line" />
          <span className="mono-chip text-muted">or</span>
          <div className="h-px flex-1 bg-line" />
        </div>

        <RegisterForm />
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand-600 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
