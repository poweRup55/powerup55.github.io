import type { Metadata } from "next";
import Arrange from "@/components/Arrange";

export const metadata: Metadata = { title: "סידור הסרטונים" };

// Local only: see next.config.ts.
export default function ArrangePage() {
  return <Arrange />;
}
