import { getCurrentYear } from "../utils/date.js";

/**
 * Form to add a graduate. Connects to: POST /api/graduates
 * Design: levelup-designs/{desktop,mobile}/create_graduate_page.png
 */
function CreateGraduatePage() {
  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">Create Graduate</h1>

      {/* TODO: Recreate the design and send the form to the API. */}
    </section>
  );
}

export default CreateGraduatePage;
