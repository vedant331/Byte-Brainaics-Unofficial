"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Users, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select, Label, FieldError } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TRACKS, ACADEMIC_YEARS } from "@/lib/constants";
import { teamSchema, soloSchema, type TeamInput, type SoloInput } from "@/lib/validations";

function PersonFields({
  prefix,
  label,
  register,
  errors,
  locked,
}: {
  prefix: "leader" | "member2" | "member3";
  label: string;
  register: any;
  errors: any;
  locked?: boolean;
}) {
  const e = errors?.[prefix] ?? {};
  return (
    <div className="rounded-xl border border-line bg-paper-50 p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="mono-chip rounded-md bg-ink px-2 py-0.5 text-[11px] text-white">{label}</span>
        {locked && <span className="text-xs text-muted">you</span>}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <Label htmlFor={`${prefix}.full_name`}>Full name</Label>
          <Input id={`${prefix}.full_name`} {...register(`${prefix}.full_name`)} />
          <FieldError>{e.full_name?.message}</FieldError>
        </div>
        <div className="sm:col-span-1">
          <Label htmlFor={`${prefix}.email`}>Email</Label>
          <Input id={`${prefix}.email`} type="email" {...register(`${prefix}.email`)} />
          <FieldError>{e.email?.message}</FieldError>
        </div>
        <div className="sm:col-span-1">
          <Label htmlFor={`${prefix}.phone`}>Phone</Label>
          <Input id={`${prefix}.phone`} type="tel" placeholder="+91 98765 43210" {...register(`${prefix}.phone`)} />
          <FieldError>{e.phone?.message}</FieldError>
        </div>
      </div>
    </div>
  );
}

function TeamForm({ defaultName, defaultEmail }: { defaultName: string; defaultEmail: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TeamInput>({
    resolver: zodResolver(teamSchema),
    defaultValues: {
      type: "team",
      track: "open_innovation",
      academic_year: "2nd Year",
      leader: { full_name: defaultName, email: defaultEmail, phone: "" },
    },
  });

  async function onSubmit(values: TeamInput) {
    setServerError("");
    const res = await fetch("/api/register-team", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setServerError(data.error ?? "Something went wrong");
      return;
    }
    router.push("/team");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Card>
        <CardContent className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Team details</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="team_name">Team name</Label>
              <Input id="team_name" placeholder="Quantum Foxes" {...register("team_name")} />
              <FieldError>{errors.team_name?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="track">Track</Label>
              <Select id="track" {...register("track")}>
                {TRACKS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.label}
                  </option>
                ))}
              </Select>
              <FieldError>{errors.track?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="college">College</Label>
              <Input id="college" placeholder="Your institution" {...register("college")} />
              <FieldError>{errors.college?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="department">Department</Label>
              <Input id="department" placeholder="e.g. Computer Science" {...register("department")} />
              <FieldError>{errors.department?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="academic_year">Academic year</Label>
              <Select id="academic_year" {...register("academic_year")}>
                {ACADEMIC_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </Select>
              <FieldError>{errors.academic_year?.message}</FieldError>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Members <span className="font-normal normal-case text-muted">— exactly 3</span>
          </h3>
          <PersonFields prefix="leader" label="Leader" register={register} errors={errors} locked />
          <PersonFields prefix="member2" label="Member 2" register={register} errors={errors} />
          <PersonFields prefix="member3" label="Member 3" register={register} errors={errors} />
        </CardContent>
      </Card>

      {serverError && (
        <p className="rounded-lg border border-danger/20 bg-danger/5 px-3 py-2 text-sm text-danger">{serverError}</p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Registering…" : "Register team"}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}

function SoloForm({ defaultName, defaultEmail }: { defaultName: string; defaultEmail: string }) {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SoloInput>({
    resolver: zodResolver(soloSchema),
    defaultValues: {
      type: "solo",
      full_name: defaultName,
      email: defaultEmail,
      preferred_track: "open_innovation",
      academic_year: "2nd Year",
    },
  });

  async function onSubmit(values: SoloInput) {
    setServerError("");
    const res = await fetch("/api/register-team", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setServerError(data.error ?? "Something went wrong");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Card>
        <CardContent className="space-y-4">
          <p className="rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-700">
            We&apos;ll place you in the matching pool and group you with two other solo builders into a team of 3.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="full_name">Full name</Label>
              <Input id="full_name" {...register("full_name")} />
              <FieldError>{errors.full_name?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              <FieldError>{errors.email?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" placeholder="+91 98765 43210" {...register("phone")} />
              <FieldError>{errors.phone?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="preferred_track">Preferred track</Label>
              <Select id="preferred_track" {...register("preferred_track")}>
                {TRACKS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.label}
                  </option>
                ))}
              </Select>
              <FieldError>{errors.preferred_track?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="college">College</Label>
              <Input id="college" {...register("college")} />
              <FieldError>{errors.college?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="department">Department</Label>
              <Input id="department" {...register("department")} />
              <FieldError>{errors.department?.message}</FieldError>
            </div>
            <div>
              <Label htmlFor="academic_year_solo">Academic year</Label>
              <Select id="academic_year_solo" {...register("academic_year")}>
                {ACADEMIC_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </Select>
              <FieldError>{errors.academic_year?.message}</FieldError>
            </div>
          </div>
        </CardContent>
      </Card>

      {serverError && (
        <p className="rounded-lg border border-danger/20 bg-danger/5 px-3 py-2 text-sm text-danger">{serverError}</p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Joining pool…" : "Join the solo pool"}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}

export function RegisterTeamForm({ defaultName, defaultEmail }: { defaultName: string; defaultEmail: string }) {
  const [mode, setMode] = useState<"team" | "solo">("team");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3">
        {(
          [
            { key: "team", icon: Users, title: "Team of 3", desc: "Register with your full squad" },
            { key: "solo", icon: User, title: "Solo", desc: "We'll match you into a team" },
          ] as const
        ).map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => setMode(opt.key)}
            className={cn(
              "flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
              mode === opt.key
                ? "border-brand bg-brand-50/60 ring-2 ring-brand/20"
                : "border-line bg-paper hover:border-ink/15"
            )}
          >
            <span
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-lg",
                mode === opt.key ? "bg-brand text-white" : "bg-paper-100 text-muted"
              )}
            >
              <opt.icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">{opt.title}</span>
              <span className="block text-xs text-muted">{opt.desc}</span>
            </span>
          </button>
        ))}
      </div>

      {mode === "team" ? (
        <TeamForm defaultName={defaultName} defaultEmail={defaultEmail} />
      ) : (
        <SoloForm defaultName={defaultName} defaultEmail={defaultEmail} />
      )}
    </div>
  );
}
