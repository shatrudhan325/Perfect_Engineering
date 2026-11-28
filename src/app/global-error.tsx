"use client";

import "./globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en-IN">
      <body>
        <main className="section section-navy blueprint">
          <div className="wrap message-page">
            <h1>We couldn&apos;t load the website.</h1>
            <div className="button-row">
              <button type="button" className="button button-primary" onClick={reset}>Try Again</button>
              <a className="button button-light" href="/">Back to Home</a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
