import { useState } from "react";
import reportService from "../services/reportService.js";
import { REPORT_REASONS } from "../utils/constants.js";
import Select from "./ui/Select.jsx";
import Textarea from "./ui/Textarea.jsx";
import Button from "./ui/Button.jsx";
import Card from "./ui/Card.jsx";

function ReportModal({ listingId, onClose }) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await reportService.create(listingId, reason, details);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit report.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-gray-900/40 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-sm">
        {submitted ? (
          <>
            <h3 className="font-semibold text-gray-900">Report submitted</h3>
            <p className="text-sm text-gray-500 mt-1">
              Thanks — our team will look into this listing.
            </p>
            <Button className="w-full mt-4" onClick={onClose}>
              Close
            </Button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="font-semibold text-gray-900">Report this listing</h3>

            <Select
              label="Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              {REPORT_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>

            <Textarea
              label="Additional details (optional)"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Anything that helps us investigate..."
              rows={3}
            />

            {error && <p className="text-sm text-danger-600">{error}</p>}

            <div className="flex gap-2">
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="danger"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}

export default ReportModal;
