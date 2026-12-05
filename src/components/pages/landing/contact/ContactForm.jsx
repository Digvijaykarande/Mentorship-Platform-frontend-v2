"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import FormField from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SITE, TOPICS } from "../landingData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * There is no contact endpoint on the platform API, so sending opens the visitor's email app
 * with the message pre-filled and addressed to the Loyanox team.
 */
export default function ContactForm() {
  const [form, setForm] = useState({ topic: "", name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Add a few words about how we can help.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = `[Mentor Platform] ${form.topic || "General enquiry"}`;
    const body = `${form.message.trim()}\n\n- ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const err = (key) => errors[key] && <p className="mt-1 text-[11px] font-medium text-destructive">{errors[key]}</p>;

  if (sent) {
    return (
      <Card className="items-center rounded-3xl px-6 py-10 text-center shadow-sm sm:px-10 sm:py-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600 dark:bg-primary-500/15">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-foreground">Almost there</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          Your email app should have opened with the message ready to send. If it did not, write to us at{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-primary-600 hover:underline dark:text-primary-300">{SITE.email}</a>.
        </p>
        <Button variant="outline" className="mt-5 h-10 px-5" onClick={() => setSent(false)}>Write another message</Button>
      </Card>
    );
  }

  return (
    <Card className="rounded-3xl shadow-sm">
      <form onSubmit={submit} noValidate className="space-y-4 p-5 sm:p-6">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-foreground">Send a message</h3>
          <p className="mt-1 text-sm text-muted-foreground">We usually respond within 24 hours.</p>
        </div>

        <div className="space-y-1.5">
          <Label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">What can we help with?</Label>
          <Select value={form.topic} onValueChange={(v) => setForm((f) => ({ ...f, topic: v }))}>
            <SelectTrigger className="h-10 w-full text-sm">
              <SelectValue placeholder="Select a topic" />
            </SelectTrigger>
            <SelectContent>
              {TOPICS.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FormField label="Full name" name="name" value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />
            {err("name")}
          </div>
          <div>
            <FormField label="Email address" name="email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />
            {err("email")}
          </div>
        </div>

        <div>
          <FormField label="Your message" name="message" as="textarea" rows={5} value={form.message} onChange={set("message")} placeholder="Tell us how we can help..." />
          {err("message")}
        </div>

        <Button type="submit" size="lg" className="h-12 w-full rounded-xl px-7 font-semibold sm:w-auto">
          Send message <Send />
        </Button>
      </form>
    </Card>
  );
}
