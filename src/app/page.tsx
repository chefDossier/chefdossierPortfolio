import Frise from "@/components/ui/Frise";
import HomeClients from "@/components/sections/home/HomeClients";
import HomeClosing from "@/components/sections/home/HomeClosing";
import HomeFeaturedApp from "@/components/sections/home/HomeFeaturedApp";
import HomeHero from "@/components/sections/home/HomeHero";
import HomeManifesto from "@/components/sections/home/HomeManifesto";
import HomeStats from "@/components/sections/home/HomeStats";
import { APP_PROJECTS } from "@/data/projects";

const featuredApp = APP_PROJECTS[0];

export default function Home() {
  return (
    <>
      <HomeHero />
      <Frise variant="teeth" />
      <HomeManifesto />
      {featuredApp && <HomeFeaturedApp project={featuredApp} />}
      <HomeClients />
      <HomeStats />
      <HomeClosing />
    </>
  );
}
