"use client";

import { Check, Minus } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { COMPARISON } from "@/components/pages/public/publicData";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LandingSection, SectionHeading } from "../common/LandingBits";

function Cell({ value }) {
  if (value === true) return <Check className="mx-auto h-4 w-4 text-primary-600 dark:text-primary-300" aria-label="Yes" />;
  if (value === false) return <Minus className="mx-auto h-4 w-4 text-muted-foreground/50" aria-label="No" />;
  return <span className="text-xs text-muted-foreground">{value}</span>;
}

export default function GuideComparison() {
  return (
    <LandingSection id="compare">
      <SectionHeading pill="At a glance" title="Role & Feature Comparison" description="Who can do what on the platform." />
      <Reveal>
        <Card className="gap-0 rounded-3xl py-0 shadow-sm">
          <Table className="min-w-[640px]">
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="h-10 px-4 text-xs font-semibold uppercase tracking-wider">Feature</TableHead>
                {["Intern", "Mentor", "Admin"].map((h) => (
                  <TableHead key={h} className="h-10 text-center text-xs font-semibold uppercase tracking-wider">{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARISON.map((row) => (
                <TableRow key={row.feature}>
                  <TableCell className="px-4 py-2.5 text-sm font-medium text-foreground">{row.feature}</TableCell>
                  <TableCell className="text-center"><Cell value={row.intern} /></TableCell>
                  <TableCell className="text-center"><Cell value={row.mentor} /></TableCell>
                  <TableCell className="text-center"><Cell value={row.admin} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Reveal>
    </LandingSection>
  );
}
