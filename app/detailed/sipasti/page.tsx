import DetailedPage from "../../components/detailedpage";
import Navbar from "../../components/navbar";

export default function ProjectDetail() {
  return (
    <div>
      <Navbar />
      <DetailedPage
        title="Ekatalog SIPASTI"
        imageSrc="/assets/sipasti-synthetic.svg"
        client="Kementerian Pekerjaan Umum"
        position="Front End Developer | UI/UX Designer"
        details={[
          "SIPASTI supports infrastructure procurement and planning. My frontend work included reusable responsive interfaces with React, Next.js and TypeScript, multi-step and role-based workflows, data tables and REST API integration with Laravel backend services. The diagram is a synthetic illustration; no operational records or internal screenshots are shown.",
        ]}
        credits={[
          "UI/UX Designer & Front-End Developer - Farhan",
          "Backend Developer - Aditya",
        ]}
        showcases={[
          "/assets/sipasti-synthetic.svg",
        ]}
      />
    </div>
  );
}
