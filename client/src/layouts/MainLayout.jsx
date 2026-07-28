import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";

function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-lg font-semibold text-primary-800">
              CampusBid
            </Link>
            <Link
              to="/marketplace"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Marketplace
            </Link>
          </div>

          <nav className="flex items-center gap-3">
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Admin
                  </Link>
                )}{" "}
                <Link
                  to="/dashboard"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <Link
                  to="/messages"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Messages
                </Link>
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
        </Container>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
