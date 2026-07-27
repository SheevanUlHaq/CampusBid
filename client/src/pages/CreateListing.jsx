import { useState } from "react";
import { useNavigate } from "react-router-dom";
import listingService from "../services/listingService.js";
import { CATEGORIES, CONDITIONS } from "../utils/constants.js";
import Container from "../components/ui/Container.jsx";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Textarea from "../components/ui/Textarea.jsx";
import Select from "../components/ui/Select.jsx";
import Button from "../components/ui/Button.jsx";

const initialForm = {
  title: "",
  description: "",
  category: CATEGORIES[0],
  condition: CONDITIONS[0],
  hostel: "",
  listingType: "fixed",
  price: "",
  startingPrice: "",
  minBidIncrement: "10",
  auctionEndTime: "",
};

function CreateListing() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleImageChange(e) {
    const files = Array.from(e.target.files).slice(0, 6);
    setImages(files);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (images.length === 0) {
      setError("Please add at least one image.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        const auctionOnly = [
          "startingPrice",
          "minBidIncrement",
          "auctionEndTime",
        ];
        const fixedOnly = ["price"];
        if (form.listingType === "fixed" && auctionOnly.includes(key)) return;
        if (form.listingType === "auction" && fixedOnly.includes(key)) return;
        payload.append(key, value);
      });
      images.forEach((file) => payload.append("images", file));

      const data = await listingService.create(payload);
      navigate(`/listings/${data.listing._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not create listing. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container className="py-10 max-w-2xl">
      <h1 className="text-2xl font-semibold text-gray-900">Create a listing</h1>
      <p className="text-gray-500 mt-1">
        List an item for fixed-price sale or auction.
      </p>

      <Card className="mt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Hero Sprint cycle, barely used"
            required
          />
          <Textarea
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Condition details, reason for selling, any accessories included..."
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
            <Select
              label="Condition"
              name="condition"
              value={form.condition}
              onChange={handleChange}
            >
              {CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
          </div>

          <Input
            label="Hostel"
            name="hostel"
            value={form.hostel}
            onChange={handleChange}
            placeholder="e.g. H7"
            required
          />

          <Select
            label="Listing type"
            name="listingType"
            value={form.listingType}
            onChange={handleChange}
          >
            <option value="fixed">Fixed price</option>
            <option value="auction">Auction</option>
          </Select>

          {form.listingType === "fixed" ? (
            <Input
              label="Price (₹)"
              name="price"
              type="number"
              min="0"
              value={form.price}
              onChange={handleChange}
              placeholder="1500"
              required
            />
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Starting price (₹)"
                name="startingPrice"
                type="number"
                min="0"
                value={form.startingPrice}
                onChange={handleChange}
                placeholder="500"
                required
              />
              <Input
                label="Min bid increment (₹)"
                name="minBidIncrement"
                type="number"
                min="1"
                value={form.minBidIncrement}
                onChange={handleChange}
                required
              />
              <Input
                label="Auction ends at"
                name="auctionEndTime"
                type="datetime-local"
                value={form.auctionEndTime}
                onChange={handleChange}
                className="col-span-2"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Images (up to 6)
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-primary-700 file:font-medium hover:file:bg-primary-100"
            />
            {images.length > 0 && (
              <p className="text-xs text-gray-400 mt-1">
                {images.length} image(s) selected
              </p>
            )}
          </div>

          {error && <p className="text-sm text-danger-600">{error}</p>}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Publishing..." : "Publish listing"}
          </Button>
        </form>
      </Card>
    </Container>
  );
}

export default CreateListing;
