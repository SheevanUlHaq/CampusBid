import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import {
  BookOpen,
  Bike,
  Laptop,
  Monitor,
  Sofa,
  Home as HomeIcon,
  Calculator,
  UtensilsCrossed,
  Zap,
  Upload,
  Gavel,
  Handshake,
} from "lucide-react";

const CATEGORY_TILES = [
  { label: "Books", icon: BookOpen },
  { label: "Cycles", icon: Bike },
  { label: "Laptops", icon: Laptop },
  { label: "Monitors", icon: Monitor },
  { label: "Furniture", icon: Sofa },
  { label: "Hostel Essentials", icon: HomeIcon },
  { label: "Calculators", icon: Calculator },
  { label: "Kitchen Appliances", icon: UtensilsCrossed },
  { label: "Electronics", icon: Zap },
];

const STEPS = [
  {
    icon: Upload,
    title: "List your item",
    body: "Snap a few photos, set a fixed price or start an auction. Takes under two minutes.",
  },
  {
    icon: Gavel,
    title: "Buy or bid",
    body: "Browse by category and hostel. Buy instantly, or place bids before the auction closes.",
  },
  {
    icon: Handshake,
    title: "Meet on campus",
    body: "Chat unlocks once a deal is done. Arrange pickup with someone who lives down the hall.",
  },
];

function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  function goToCategory(category) {
    navigate(`/marketplace?category=${encodeURIComponent(category)}`);
  }

  return (
    <div>
      {/* Hero — blurred ambient backdrop, not a cropped photo card */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/manit-hero.png"
            alt=""
            className="w-full h-full object-cover opacity-90"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 35%, rgba(255,255,255,0.25) 65%, rgba(255,255,255,0) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        <Container className="relative pt-20 pb-24 text-center">
          <span className="inline-flex items-center rounded-full bg-primary-50 text-primary-700 text-xs font-medium px-3 py-1">
            Only for MANIT Bhopal students
          </span>

          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 mt-4 leading-tight tracking-tight max-w-2xl mx-auto">
            Stop scrolling WhatsApp groups.{" "}
            <span className="text-primary-700">Buy and sell on campus</span>,
            properly.
          </h1>

          <p className="text-lg text-gray-500 mt-4 max-w-md mx-auto">
            Books, cycles, laptops, hostel essentials — fixed price or auction.
            One marketplace, verified by your college email.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link to="/marketplace">
              <Button size="lg">Browse marketplace</Button>
            </Link>
            <Link to={user ? "/sell" : "/register"}>
              <Button size="lg" variant="secondary">
                {user ? "Sell an item" : "Sign up to sell"}
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Category grid — functional navigation, not decoration */}
      <div className="border-t border-gray-100">
        <Container className="py-14">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Shop by category
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-5">
            {CATEGORY_TILES.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => goToCategory(label)}
                className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 px-3 py-5 text-center hover:border-primary-300 hover:bg-primary-50/50 transition-colors"
              >
                <Icon className="w-5 h-5 text-primary-700" strokeWidth={1.75} />
                <span className="text-xs font-medium text-gray-700">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </Container>
      </div>

      {/* How it works — a real 3-step process, numbering earns its place here */}
      <div className="border-t border-gray-100 bg-gray-50">
        <Container className="py-16">
          <h2 className="text-2xl font-semibold text-gray-900">How it works</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-8">
            {STEPS.map((step, idx) => (
              <div key={step.title}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-semibold text-primary-200">
                    0{idx + 1}
                  </span>
                  <step.icon
                    className="w-5 h-5 text-primary-700"
                    strokeWidth={1.75}
                  />
                </div>
                <h3 className="font-medium text-gray-900 mt-3">{step.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{step.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Home;
