import { Suspense } from "react";
import { redirect } from "next/navigation";

async function RedirectContent({ params }) {
  const { slug } = await params;
  redirect(`/boys/tell-me/${slug}`);
}

export default function BoysPlayerCardDetailRedirect({ params }) {
  return (
    <Suspense fallback={null}>
      <RedirectContent params={params} />
    </Suspense>
  );
}
