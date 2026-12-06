import { useParams } from "react-router";
import { getCurrentYear } from "../utils/date.js";

/**
 * Shows one graduate's details. Connects to: GET /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/view_graduate_page.png
 */
function ViewGraduatePage() {
  const { graduateId } = useParams();

  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">View Graduate Details</h1>

      {/* TODO: Recreate the design and load the graduate from the API. */}
      <p className="mt-8 text-stardust">Graduate id: {graduateId}</p>
    </section>
  );
}

export default ViewGraduatePage;
