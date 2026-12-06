import { useEffect, useState } from "react";
import { Link } from "react-router";
import DeleteDialog from "../components/graduates/DeleteDialog.jsx";
import FullName from "../components/graduates/FullName.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import { ErrorMessage, Loading } from "../components/ui/Status.jsx";
import { paths } from "../routes/paths.js";
import { graduateService } from "../services/graduateService.js";

const actionBase = "btn-pill px-5 py-1.5 text-center text-lg md:text-xl";

/** Shows the email, falls back to the phone number, otherwise a red "Field Empty". */
function ContactDetails({ graduate }) {
  const value = graduate.emailAddress?.trim() || graduate.phoneNumber?.trim();
  return value ? (
    <span className="break-all font-extrabold">{value}</span>
  ) : (
    <span className="font-extrabold text-rocket-red">Field Empty</span>
  );
}

/**
 * Table of all graduates. Connects to: GET /api/graduates and DELETE /api/graduates/{id}
 * Design: levelup-designs/{desktop,mobile}/view_all_graduates_page.png
 */
function ViewAllGraduatesPage() {
  const [graduates, setGraduates] = useState([]);
  const [status, setStatus] = useState("loading");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    graduateService
      .getAll()
      .then((data) => {
        if (cancelled) return;
        setGraduates(data);
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = () => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    setDeleteError("");
    try {
      await graduateService.remove(toDelete.graduateId);
      setGraduates((current) => current.filter((g) => g.graduateId !== toDelete.graduateId));
      setToDelete(null);
    } catch {
      setDeleteError("Could not delete. Try again.");
    } finally {
      setDeleting(false);
    }
  };

  const visible = graduates.filter((g) => !g.isDeleted);

  return (
    <section className="px-6 py-12 md:px-16 md:py-16">
      <PageHeading title="Graduate List" />

      {status === "loading" && <Loading label="Loading graduates..." />}
      {status === "error" && <ErrorMessage message="Could not load graduates." onRetry={retry} />}

      {status === "ready" && (
        <div className="mt-12 border border-stardust">
          <div className="text-pixel hidden grid-cols-[1.2fr_1.2fr_1.4fr] items-center rounded-t-md bg-orbit-green px-8 py-3 text-2xl text-black-hole md:grid">
            <span className="flex items-center gap-4">
              Full name/names <img src="/assets/icons/rocket_black.webp" alt="" className="h-5 w-auto" />
            </span>
            <span className="flex items-center gap-4">
              Contact details <img src="/assets/icons/rocket_black.webp" alt="" className="h-5 w-auto" />
            </span>
            <span className="text-center">Actions</span>
          </div>

          {visible.length === 0 && (
            <p className="text-pixel p-8 text-2xl">
              No graduates yet.{" "}
              <Link to={paths.createGraduate} className="text-solar-gold underline">Add the first one</Link>
            </p>
          )}

          <ul>
            {visible.map((graduate, index) => (
              <li
                key={graduate.graduateId}
                className="anim-fade-up grid gap-4 border-b border-stardust px-6 py-5 transition-colors last:border-b-0 hover:bg-white/5 md:grid-cols-[1.2fr_1.2fr_1.4fr] md:items-center md:px-8"
                style={{ animationDelay: `${Math.min(index, 10) * 50}ms` }}
              >
                <FullName graduate={graduate} className="text-lg" />
                <ContactDetails graduate={graduate} />
                <div className="flex flex-wrap gap-3 md:justify-between">
                  <Link to={paths.viewGraduate(graduate.graduateId)} className={`${actionBase} text-solar-gold hover:bg-solar-gold hover:text-black-hole`}>
                    View mode
                  </Link>
                  <Link to={paths.updateGraduate(graduate.graduateId)} className={`${actionBase} text-alien-green hover:bg-alien-green hover:text-black-hole`}>
                    Update
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteError("");
                      setToDelete(graduate);
                    }}
                    className={`${actionBase} text-rocket-red hover:bg-rocket-red hover:text-black-hole`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {toDelete && (
        <DeleteDialog
          graduate={toDelete}
          busy={deleting}
          error={deleteError}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </section>
  );
}

export default ViewAllGraduatesPage;
