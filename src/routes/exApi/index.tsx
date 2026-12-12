import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/exApi/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/exApi/"!</div>;
}
