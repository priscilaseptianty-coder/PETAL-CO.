import { Link } from "react-router-dom";

export const PageNotFound = () => {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">404 - Page Not Found</h1>
        <p className="not-found-text">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="not-found-btn">
          Go to Home
        </Link>
      </div>
    </main>
  );
};
