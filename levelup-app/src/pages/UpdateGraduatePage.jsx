import { useParams } from "react-router";
import { getCurrentYear } from "../utils/date.js";

/**
 * Form to edit a graduate. Connects to: GET /api/graduates/{id} and PUT /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/update_graduate_page.png
 */
function UpdateGraduatePage() {
  const { graduateId } = useParams();

  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">Update Graduate</h1>

      {/* TODO: Recreate the design, load the graduate and send the changes to the API. */}
      <p className="mt-8 text-stardust">Graduate id: {graduateId}</p>
    </section>
  );
}

export default UpdateGraduatePage;
