import SpaceNglClient from "../../../components/ngl/SpaceNglClient";
import { boysSubNavItems } from "../../../components/boys/BoysClient";

export const metadata = {
  title: "NGL Demo — Boys' Space TI 1A",
  description: "Simulasi pesan anonim Boys' Space TI 1A UHAMKA (mode demo).",
};

export default function BoysNglPage() {
  return (
    <SpaceNglClient
      space="boys"
      subNavItems={boysSubNavItems}
      subtitle="Tulis pesan anonim atau request konten untuk Boys' Space TI 1A."
    />
  );
}
