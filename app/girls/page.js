import GirlsHero from "../../components/girls/GirlsHero";
import GirlsIntro from "../../components/girls/GirlsIntro";
import GirlsFeatured from "../../components/girls/GirlsFeatured";
import GirlsCollections from "../../components/girls/GirlsCollections";
import GirlsClosing from "../../components/girls/GirlsClosing";

export const metadata = {
  title: "Girls' Space — TI 1A",
  description: "A little corner for the girls of TI 1A.",
};

export default function GirlsPage() {
  return (
    <>
      <GirlsHero />
      <GirlsIntro />
      <GirlsFeatured />
      <GirlsCollections />
      <GirlsClosing />
    </>
  );
}