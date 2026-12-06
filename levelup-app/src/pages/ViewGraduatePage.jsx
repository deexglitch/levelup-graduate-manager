import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import PageHeading from "../components/ui/PageHeading.jsx";
import { ErrorMessage, Loading } from "../components/ui/Status.jsx";
import { paths } from "../routes/paths.js";
import { graduateService } from "../services/graduateService.js";
import { formatDate } from "../utils/date.js";

function Detail({ label, value, className = "" }) {
  return (
    <div className={className}>
      <dt className="text-xs text-solar-gold">{label.toUpperCase()}</dt>
      <dd className="mt-1 break-all text-xl md:text-3xl">{value || "-"}</dd>
    </div>
  );
}

/**
 * Read-only graduate details. Connects to: GET /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/view_graduate_page.png
 */
function ViewGraduatePage() {
  const { graduateId } = useParams();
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

  return (
    <section className="px-6 py-12 md:px-16 md:py-16">
      <PageHeading title="View Graduate Details" />
      {error && <ErrorMessage message={error} />}
      {!error && !graduate && <Loading label="Loading graduate..." />}

      {graduate && (
        <div className="anim-fade-up mt-12">
          <div className="rounded-md bg-orbit-green px-4 py-3 text-xl text-black-hole md:text-3xl">
            <strong className="font-extrabold">{graduate.firstName}</strong> {graduate.lastName}
          </div>

          <dl className="mt-8 grid gap-6 sm:grid-cols-[auto_auto_auto] sm:gap-0">
            <Detail label="Phone number" value={graduate.phoneNumber} className="sm:border-r sm:border-stardust sm:pr-12" />
            <Detail label="Email address" value={graduate.emailAddress} className="sm:border-r sm:border-stardust sm:px-12" />
            <Detail label="Age" value={graduate.age} className="sm:pl-12" />
          </dl>

          <hr className="my-8 border-orbit-green/70" />

          <dl className="grid grid-cols-2 gap-6 sm:flex sm:gap-0">
            <Detail label="Date created" value={formatDate(graduate.dateCreated)} className="sm:border-r sm:border-stardust sm:pr-12" />
            <Detail label="Last edited" value={formatDate(graduate.dateEdited)} className="sm:pl-12" />
          </dl>

          <div className="mt-12 flex gap-4">
            <Link to={paths.updateGraduate(graduateId)} className="btn-pill px-6 py-2 text-xl text-alien-green hover:bg-alien-green hover:text-black-hole">
              Update
            </Link>
            <Link to={paths.graduates} className="btn-pill px-6 py-2 text-xl text-solar-gold hover:bg-solar-gold hover:text-black-hole">
              Back to list
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}

export default ViewGraduatePage;
