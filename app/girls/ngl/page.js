import SpaceNglClient from "../../../components/ngl/SpaceNglClient";
import { girlsSubNavItems } from "../../../components/girls/GirlsClient";

export const metadata = {
  title: "NGL Demo — Girls' Space TI 1A",
  description: "Simulasi pesan anonim Girls' Space TI 1A UHAMKA (mode demo).",
};

export default function GirlsNglPage() {
  return (
    <SpaceNglClient
      space="girls"
      subNavItems={girlsSubNavItems}
      subtitle="Tulis pesan atau apresiasi anonim untuk Girls' Space TI 1A."
    />
  );
}
