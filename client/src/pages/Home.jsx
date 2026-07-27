import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Card from "../components/ui/Card.jsx";

function Home() {
  const { user } = useAuth();

  return (
    <Container className="py-16">
      <h1 className="text-2xl font-semibold text-gray-900">
        {user
          ? `Welcome back, ${user.name.split(" ")[0]}`
          : "Welcome to CampusBid"}
      </h1>
      <p className="text-gray-500 mt-1">
        Marketplace browsing will live here — built in the next phase.
      </p>

      {user && (
        <Card className="max-w-sm mt-6">
          <p className="text-sm text-gray-500">Logged in as</p>
          <p className="text-gray-900 font-medium">{user.email}</p>
          <p className="text-sm text-gray-500 mt-2">
            Hostel: {user.hostel || "Not set"}
          </p>
        </Card>
      )}
    </Container>
  );
}

export default Home;
