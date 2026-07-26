import Container from "./components/ui/Container.jsx";
import Button from "./components/ui/Button.jsx";
import Input from "./components/ui/Input.jsx";
import Card from "./components/ui/Card.jsx";
import Badge from "./components/ui/Badge.jsx";

// Temporary preview page — will be replaced by routes/ once pages exist.
function App() {
  return (
    <Container className="py-16 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">CampusBid Design System</h1>
        <p className="text-gray-500 mt-1">Phase 0 preview — components render correctly.</p>
      </div>

      <div className="flex gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="success">Success</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="ghost">Ghost</Button>
      </div>

      <div className="flex gap-2">
        <Badge>New</Badge>
        <Badge variant="success">Sold</Badge>
        <Badge variant="danger">Closed</Badge>
        <Badge variant="gray">Draft</Badge>
      </div>

      <div className="max-w-sm">
        <Input label="Email" placeholder="you@students.manit.ac.in" />
      </div>

      <Card className="max-w-sm">
        <h3 className="font-semibold text-gray-900">Sample Listing Card</h3>
        <p className="text-sm text-gray-500 mt-1">
          Used Engineering Mathematics textbook, 3rd edition.
        </p>
      </Card>
    </Container>
  );
}

export default App;
