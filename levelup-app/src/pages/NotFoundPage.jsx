import { Link } from "react-router";
import { paths } from "../routes/paths.js";

function NotFoundPage() {
  return (
    <section className="px-6 py-16 md:px-16">
      <h1 className="text-4xl md:text-7xl">Lost in space</h1>
      <p className="mt-6">That page doesn&apos;t exist.</p>
      <Link to={paths.graduates} className="text-pixel mt-6 inline-block text-xl text-solar-gold">
        Back to the graduate list
      </Link>
    </section>
  );
}

export default NotFoundPage;
