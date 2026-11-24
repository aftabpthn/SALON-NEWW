import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Salon Calculators and Tools",
  description: "Free salon calculators and operational planning tools from Aura Salon OS.",
  alternates: {
    canonical: `${SITE_URL}/calculators`,
  },
};

export default function ToolsPage() {
  return (
    <main className="p-8 text-center min-h-[50vh] flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold">Salon Calculators and Tools</h1>
      <p className="mt-4 text-sm text-neutral-600">
        Redirecting to{" "}
        <Link href="/calculators" className="text-purple-600 font-semibold underline">
          Aura Salon Calculators
        </Link>
        ...
      </p>
    </main>
  );
}
