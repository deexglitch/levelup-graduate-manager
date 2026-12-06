import { useNavigate } from "react-router";
import GraduateForm from "../components/graduates/GraduateForm.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import { paths } from "../routes/paths.js";
import { graduateService } from "../services/graduateService.js";

/**
 * Form to add a graduate. Connects to: POST /api/graduates
 * Design: levelup-designs/{desktop,mobile}/create_graduate_page.png
 */
function CreateGraduatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    await graduateService.create(values);
    navigate(paths.graduates);
  };

  return (
    <section className="px-6 py-12 md:px-16 md:py-16">
      <PageHeading title="Create Graduate" />
      <GraduateForm submitLabel="Add new graduates" onSubmit={handleSubmit} />
    </section>
  );
}

export default CreateGraduatePage;
