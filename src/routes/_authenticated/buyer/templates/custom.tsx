import { createFileRoute } from "@tanstack/react-router";

function CustomTemplatesPage() {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-foreground">
      Custom Templates
    </h2>
  );
}

export const Route = createFileRoute("/_authenticated/buyer/templates/custom")({
  component: CustomTemplatesPage,
});
