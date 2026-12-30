"use client";

import { useEffect, useState } from "react";
import {
  fetchAcademyStudioCases,
  mergePortfolioWithCms,
} from "@/lib/cms-cases";
import { getPortfolioCasesNewestFirst, type PortfolioCase } from "@/lib/portfolio-data";

export function useMergedPortfolioCases(): PortfolioCase[] {
  const [cases, setCases] = useState<PortfolioCase[]>(() =>
    getPortfolioCasesNewestFirst(),
  );

  useEffect(() => {
    let alive = true;
    void fetchAcademyStudioCases().then((cms) => {
      if (!alive || cms.length === 0) return;
      setCases(mergePortfolioWithCms(cms));
    });
    return () => {
      alive = false;
    };
  }, []);

  return cases;
}
