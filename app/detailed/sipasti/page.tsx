import DetailedPage from "../../components/detailedpage";
import Navbar from "../../components/navbar";

export default function ProjectDetail() {
  return (
    <div>
      <Navbar />
      <DetailedPage
        title="SIPASTI — Infrastructure Procurement"
        imageSrc="/assets/sipasti-workflow.svg"
        client="Ministry of Public Works"
        position="Frontend Developer | UI/UX"
        details={[
          "Context: SIPASTI supports infrastructure procurement and planning workflows. The frontend needed to make a multi-step process and complex data easier to navigate.",
          "My contribution: built reusable, responsive interfaces with React, Next.js, TypeScript and Tailwind CSS; implemented forms, data tables and role-based workflows; and collaborated on REST API integration with Laravel backend services.",
          "The interface organizes requirements identification, vendor shortlisting and questionnaires into a clearer sequence. The illustration above is a schematic with synthetic labels, not a production screenshot. Internal records and operational data are intentionally excluded.",
        ]}
        credits={["Frontend and UI/UX contribution — Ais Farhan", "Backend — collaborating engineering team"]}
        showcases={[]}
      />
    </div>
  );
}
