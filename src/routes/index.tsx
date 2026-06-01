import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Career Assistant — Build Your Dream Career with AI" },
      {
        name: "description",
        content:
          "Create resumes, prepare for interviews, discover career paths, and grow your skills with AI-powered guidance.",
      },
      { property: "og:title", content: "AI Career Assistant" },
      { property: "og:description", content: "Build Your Dream Career with AI." },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace("/site.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", background: "#07061a", color: "#e9e8ff", display: "grid", placeItems: "center", fontFamily: "system-ui" }}>
      <p>Loading AI Career Assistant…</p>
    </div>
  );
}
