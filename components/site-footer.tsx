import { footerOffices } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2>Bin Ghannam Accountancy, Tax and Audit</h2>
            <div className="principles">Integrity &mdash; Objectivity &mdash; Independence</div>
            <p>The quiet partner behind more than 1,000 UAE entities.</p>
          </div>
          <div>
            <div className="office-grid">
              <div className="office">
                <h3>{footerOffices.abuDhabi.title}</h3>
                {footerOffices.abuDhabi.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="office">
                <h3>{footerOffices.dubai.title}</h3>
                {footerOffices.dubai.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <div className="support">
              <h3>Supporting offices:</h3>
              <p>
                <strong>United Kingdom</strong> &middot; for inbound clients with UK parent
                reporting
              </p>
              <p>
                <strong>Malaysia</strong> &middot; Labuan FSA-registered presence, cross-border
                group engagements
              </p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 Bin Ghannam Accountancy, Tax and Audit. All rights reserved</span>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Policy</a>
            <a href="#">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
