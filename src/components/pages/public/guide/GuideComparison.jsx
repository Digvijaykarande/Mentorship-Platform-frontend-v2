"use client";

import { Check, Minus, Table2 } from "lucide-react";
import { Reveal } from "@/components/common/Motion";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Section, SectionHeader } from "../PublicBits";
import { COMPARISON } from "../publicData";

function Cell({ value }) {
  if (value === true) return <Check className="mx-auto h-4 w-4 text-emerald-600" aria-label="Yes" />;
  if (value === false) return <Minus className="mx-auto h-4 w-4 text-muted-foreground/50" aria-label="No" />;
  return <span className="text-xs text-muted-foreground">{value}</span>;
}

export default function GuideComparison() {
  return (
    <Section>
      <SectionHeader eyebrow="At a glance" icon={Table2} title="Role & feature comparison" description="Who can do what on the platform." />
      <Reveal>
        <Card className="gap-0 rounded-2xl py-0 shadow-sm">
          <Table className="min-w-[640px]">
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="h-12 px-5 text-xs font-semibold uppercase tracking-wider">Feature</TableHead>
                {["Intern", "Mentor", "Admin"].map((h) => (
                  <TableHead key={h} className="h-12 text-center text-xs font-semibold uppercase tracking-wider">{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARISON.map((row) => (
                <TableRow key={row.feature}>
                  <TableCell className="px-5 py-3.5 text-sm font-medium text-foreground">{row.feature}</TableCell>
                  <TableCell className="text-center"><Cell value={row.intern} /></TableCell>
                  <TableCell className="text-center"><Cell value={row.mentor} /></TableCell>
                  <TableCell className="text-center"><Cell value={row.admin} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Reveal>
    </Section>
  );
}
