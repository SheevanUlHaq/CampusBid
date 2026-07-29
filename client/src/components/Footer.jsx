import { Link } from "react-router-dom";

const FOOTER_LINKS = {
  Marketplace: [
    { label: "Browse listings", to: "/marketplace" },
    { label: "Sell an item", to: "/sell" },
    { label: "How it works", to: "/" },
  ],
  Account: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Messages", to: "/messages" },
    // { label: "Log in", to: "/login" },
  ],
};

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-2">
            <span className="text-lg font-semibold text-primary-800">
              CampusBid
            </span>
            <p className="text-sm text-gray-500 mt-2 max-w-xs">
              A student-only marketplace for MANIT Bhopal. Buy, sell, and
              auction with people who actually live on your campus.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-medium text-gray-900">{heading}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-500 hover:text-gray-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} CampusBid. Built for MANIT Bhopal
            students.
          </p>
          <p className="text-xs text-gray-400">
            Not affiliated with the institute administration.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
