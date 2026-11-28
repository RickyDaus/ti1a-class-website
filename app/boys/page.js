import BoysHero from "../../components/boys/BoysHero";
import BoysIntro from "../../components/boys/BoysIntro";
import BoysHighlights from "../../components/boys/BoysHighlights";
import BoysCollections from "../../components/boys/BoysCollections";
import BoysClosing from "../../components/boys/BoysClosing";

export const metadata = {
  title: "Boys' Space — TI 1A",
  description: "A little corner for the boys of TI 1A.",
};

export default function BoysPage() {
  return (
    <>
      <BoysHero />
      <BoysIntro />
      <BoysHighlights />
      <BoysCollections />
      <BoysClosing />
    </>
  );
}