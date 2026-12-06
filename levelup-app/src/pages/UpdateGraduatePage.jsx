import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import GraduateForm from "../components/graduates/GraduateForm.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import { ErrorMessage, Loading } from "../components/ui/Status.jsx";
import { paths } from "../routes/paths.js";
import { graduateService } from "../services/graduateService.js";

/**
 * Form to edit a graduate. Connects to: GET and PUT /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/update_graduate_page.png
 */
function UpdateGraduatePage() {
  const { graduateId } = useParams();
  const navigate = useNavigate();
  const [graduate, setGraduate] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    graduateService
      .getById(graduateId)
      .then((data) => !cancelled && setGraduate(data))
      .catch((e) => !cancelled && setError(e.status === 404 ? "Graduate not found." : "Could not load graduate."));
    return () => {
      cancelled = true;
    };
  }, [graduateId]);

  const handleSubmit = async (values) => {
    await graduateService.update(graduateId, values);
    navigate(paths.viewGraduate(graduateId));
  };

  return (
    <section className="px-6 py-12 md:px-16 md:py-16">
      <PageHeading title="Update Graduate" />
      {error && <ErrorMessage message={error} />}
      {!error && !graduate && <Loading label="Loading graduate..." />}
      {graduate && (
        <GraduateForm
          initialValues={{
            firstName: graduate.firstName ?? "",
            lastName: graduate.lastName ?? "",
            phoneNumber: graduate.phoneNumber ?? "",
            emailAddress: graduate.emailAddress ?? "",
            dateOfBirth: (graduate.dateOfBirth ?? "").slice(0, 10),
          }}
          submitLabel="Update graduate"
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}

export default UpdateGraduatePage;
