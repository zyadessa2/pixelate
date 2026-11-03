import Hero from "./_components/Hero";
import About from "./_components/About";
import OurProcess from "./_components/OurProcess";
import OurService from "./_components/OurService";
import OurClient from "./_components/OurClient";
import Portfolio from "./_components/Portfolio";
import OurTeam from "./_components/OurTeam";
import GetInTouch from "./_components/GetInTouch";
import JsonLd from "@/src/components/JsonLd";
import { pageMetadata, site } from "@/src/lib/site";
import { getProjects } from "@/src/lib/projects";
import type { Project } from "@/src/components/ProjectModal";

export const metadata = pageMetadata("Event Production & AVL in Dubai", site.description, "/");
export const dynamic = 'force-dynamic';

export default async function Home() {
  const rawProjects = await getProjects(6);
  // Transform to Project shape expected by modal
  const initialProjects: Project[] = rawProjects.map((p) => ({
    id: p.id,
    mainTitle: p.mainTitle,
    client: p.client,
    location: p.location,
    date: p.date,
    clientLogo: p.clientLogo,
    category: p.category,
    featured: p.featured,
    overview: p.overview,
    stats: p.stats as { value: string; label: string }[],
    services: p.services,
    images: p.images,
  }));

  return (
    <main id="main-content">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, alternateName: "Pixelate Events", publisher: { "@id": `${site.url}/#organization` } }} />
      <Hero />
      <About />
      <OurProcess />
      <OurService />
      <OurClient />
      <Portfolio initialProjects={initialProjects} />
      <OurTeam />
      <GetInTouch />
    </main>
  );
}
