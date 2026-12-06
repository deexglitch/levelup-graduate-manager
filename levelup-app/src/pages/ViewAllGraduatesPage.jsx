import { getCurrentYear } from "../utils/date.js";

/**
 * Lists every graduate. Connects to: GET /api/graduates
 * Design: levelup-designs/{desktop,mobile}/view_all_graduates_page.png
 * Deleting is done from this page with a confirmation popup (delete_graduate_popup.png),
 * which connects to: DELETE /api/graduates/{id}
 */
function ViewAllGraduatesPage() {
  return (
    <section className="px-6 py-16 md:px-16">
      <p className="text-lg">Level Up {getCurrentYear()}</p>
      <h1 className="text-4xl md:text-7xl">Graduate List</h1>

      {/* TODO: Recreate the design and load the graduates from the API. */}
    </section>
  );
}

export default ViewAllGraduatesPage;
