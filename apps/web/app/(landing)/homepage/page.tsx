import type { Metadata } from "next";
import { PolarisLanding } from "@/features/landing/components/polaris-landing";

export const metadata: Metadata = {
  title: "Homepage",
  description:
    "Polaris — open-source platform that turns coding agents into real teammates. Assign tasks, track progress, compound skills.",
  openGraph: {
    title: "Polaris — Project Management for Human + Agent Teams",
    description:
      "Manage your human + agent workforce in one place.",
    url: "/homepage",
  },
  alternates: {
    canonical: "/homepage",
  },
};

export default function HomepagePage() {
  return <PolarisLanding />;
}
