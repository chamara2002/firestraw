"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { CupFan } from "./CupFan";

/** /drinks header: title + a fanned line-up of all five cups. */
export function DrinksHeader() {
  return (
    <PageHeader
      kicker="The Collection"
      lines={["OUR", "DRINKS"]}
      intro="Five signature drinks, each with its own personality. Pick a flavour, choose your size and we'll make it fresh."
      aside={<CupFan className="-mt-4 h-[15rem] sm:h-[22rem] lg:h-[26rem]" />}
    />
  );
}
