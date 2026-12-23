import { Link } from 'react-router-dom';

/** Shown if a page fails to open. Progress lives in the browser, so nothing is lost. */
export function Crash() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>This page didn’t open</h1>
        <p>Your progress is saved. Reload the page, or go back to the home page.</p>
      </header>
      <p>
        <button type="button" className="btn btn-primary" onClick={() => location.reload()}>
          Reload
        </button>{' '}
        <Link className="btn" to="/" reloadDocument>
          Home
        </Link>
      </p>
    </div>
  );
}
