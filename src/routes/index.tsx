import { createFileRoute } from "@tanstack/react-router";

import {
  CloudEcosystem,
  Faq,
  FinalCta,
  Footer,
  Header,
  Hero,
  Problem,
  Services,
  Steps,
  Tech,
  Why,
} from "@/components/landing/sections";

const TITLE = "DCZ | Especialistas cuidando da sua infraestrutura cloud";
const DESCRIPTION =
  "A DCZ gerencia, otimiza e mantém sua infraestrutura cloud para garantir mais segurança, estabilidade e eficiência, sem precisar montar uma equipe interna especializada.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Steps />
        <Tech />
        <CloudEcosystem />
        <Why />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
