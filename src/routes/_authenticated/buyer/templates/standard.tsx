import { createFileRoute } from "@tanstack/react-router";

function StandardTemplatesPage() {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-foreground">
      Standard Templates
    </h2>
  );
}

export const Route = createFileRoute("/_authenticated/buyer/templates/standard")({
  component: StandardTemplatesPage,
});
