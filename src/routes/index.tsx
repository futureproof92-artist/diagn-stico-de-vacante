import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diagnóstico de Vacante" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/diag.html");
  }, []);
  return (
    <div className="flex min-h-screen items-center justify-center">
      <a href="/diag.html">Abrir Diagnóstico de Vacante</a>
    </div>
  );
}
