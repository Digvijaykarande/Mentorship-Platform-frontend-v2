"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Simple accordion of question rows. Only one answer is open at a time. */
export default function FaqList({ items, defaultOpen = 0, idPrefix = "faq" }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card className="divide-y gap-0 rounded-2xl py-0 shadow-sm">
      {items.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <div key={q}>
            <Button
              variant="unstyled"
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${idPrefix}-panel-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex h-auto w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-muted/50 sm:px-6"
            >
              <span>{q}</span>
              <Plus className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300", isOpen && "rotate-45 text-primary-600 dark:text-primary-300")} />
            </Button>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-muted-foreground sm:px-6">{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </Card>
  );
}
