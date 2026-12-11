import { redirect } from "next/navigation";

// Reads runtime search params, so it cannot be prerendered.
export const instant = false;

export default async function GetStartedPage({ searchParams }) {
  const params = await searchParams;
  const query = new URLSearchParams();

  if (typeof params.plan === "string") query.set("plan", params.plan);
  if (typeof params.billing === "string") query.set("billing", params.billing);
  if (typeof params.job === "string") query.set("job", params.job);

  if (params.plan === "starter") {
    redirect("/dashboard");
  }

  redirect(`/checkout?${query.toString()}`);
}
