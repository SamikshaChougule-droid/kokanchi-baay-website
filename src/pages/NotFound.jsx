
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="kb-not-found">
      <div className="kb-not-found-content">
        <span className="kb-not-found-number">404</span>

        <span className="kb-eyebrow">Oops! Page Not Found</span>

        <h1>
          Looks Like You're
          <br />
          <span>Off the Menu!</span>
        </h1>

        <p>
          The page you are looking for may have moved or does not exist.
          Let's take you back to the restaurant homepage.
        </p>

        <Link to="/" className="kb-button kb-button-primary">
          <Home size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
