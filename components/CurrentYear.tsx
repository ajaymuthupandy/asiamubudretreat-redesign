"use client";

import { useEffect, useState } from "react";

/** The page is pre-rendered once at build, so refresh the year in the browser. */
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
