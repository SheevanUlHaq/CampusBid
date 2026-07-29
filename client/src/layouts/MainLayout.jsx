import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import Footer from "../components/Footer.jsx";
import Logo from "../components/Logo.jsx";

function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/login");
  }

  const navLinks = user
    ? [
        ...(user.role === "admin" ? [{ to: "/admin", label: "Admin" }] : []),
        { to: "/dashboard", label: "Dashboard" },
        { to: "/messages", label: "Messages" },
      ]
    : [];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b border-gray-200 relative z-20 bg-white">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/">
              <Logo />
            </Link>
            <Link
              to="/marketplace"
              className="hidden sm:inline text-sm text-gray-600 hover:text-gray-900"
            >
              Marketplace
            </Link>
          </div>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-3">
            {user ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link to="/sell">
                  <Button size="sm">Sell</Button>
                </Link>
                <span className="text-sm text-gray-600">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <Button variant="secondary" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Sign up</Button>
                </Link>
              </>
            )}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden p-2 text-gray-700"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </Container>

        {/* Mobile dropdown panel */}
        {menuOpen && (
          <div className="sm:hidden border-t border-gray-200 bg-white">
            <Container className="flex flex-col py-3 gap-1">
              <Link
                to="/marketplace"
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm text-gray-700"
              >
                Marketplace
              </Link>

              {user ? (
                <>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="py-2 text-sm text-gray-700"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    to="/sell"
                    onClick={() => setMenuOpen(false)}
                    className="py-2"
                  >
                    <Button size="sm" className="w-full">
                      Sell
                    </Button>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="py-2 text-sm text-left text-gray-700"
                  >
                    Log out ({user.name.split(" ")[0]})
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="py-2 text-sm text-gray-700"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="py-2"
                  >
                    <Button size="sm" className="w-full">
                      Sign up
                    </Button>
                  </Link>
                </>
              )}
            </Container>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
