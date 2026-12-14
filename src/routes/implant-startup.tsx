import { createFileRoute, redirect } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { programme } from "@/data/programme";
export const Route = createFileRoute("/implant-startup")({
  head: () => seo({ title: "IMPLANT IGNITE | HEADROW Academy", description: programme.packageCopy, path: "/implant-ignite" }),
  beforeLoad: () => { throw redirect({ to: "/implant-ignite", statusCode: 301 }); },
});
