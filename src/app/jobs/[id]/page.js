import JobDetailsPage from "../../_components/pages/job-details";

// Reads a runtime route param, so it cannot be prerendered.
export const instant = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const title = id
    ?.split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return {
    title: `${title} — HireLoop`,
    description: "View the full role description, requirements and company overview.",
  };
}

export default JobDetailsPage;
