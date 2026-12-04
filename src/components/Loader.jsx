
import { Utensils, Leaf } from "lucide-react";

const Loader = ({ message }) => {
  return (
    <div
      className="kb-loader"
      role="status"
      aria-live="polite"
      aria-label={message || "Loading Kokanchi Baay"}
    >
      <div className="kb-loader-decoration kb-loader-decoration-one" />
      <div className="kb-loader-decoration kb-loader-decoration-two" />

      <div className="kb-loader-content">
        <div className="kb-loader-icon">
          <span className="kb-loader-icon-ring">
            <Utensils size={34} strokeWidth={1.7} />
          </span>

          <span className="kb-loader-leaf">
            <Leaf size={19} />
          </span>
        </div>

        <h2 className="kb-loader-title">
          Kokanchi <span>Baay</span>
        </h2>

        <p className="kb-loader-subtitle">
          {message || "Preparing a taste of Konkan..."}
        </p>

        <div className="kb-loader-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
};

export default Loader;
