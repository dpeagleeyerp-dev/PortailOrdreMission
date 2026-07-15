"use client";

import Section from "@/components/ui/Section";

import ApplicationsGrid from "./ApplicationsGrid";

export default function Applications() {
  return (
    <Section
      title="Applications"
      subtitle="Tous vos outils métiers"
    >
      <ApplicationsGrid />
    </Section>
  );
}