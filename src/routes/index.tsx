import { createFileRoute } from "@tanstack/react-router";
import { MatchCenter } from "@/components/match-center";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <MatchCenter />;
}
