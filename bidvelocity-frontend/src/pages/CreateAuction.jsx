import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavBar.jsx";
import { createAuction } from "../services/auctionService";

function CreateAuction() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    startingPrice: "",
    minimumBidIncrement: "",
    startTime: "",
    endTime: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.title ||
      !form.description ||
      !form.startingPrice ||
      !form.minimumBidIncrement ||
      !form.startTime ||
      !form.endTime
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(form.startingPrice) <= 0) {
      setError("Starting price must be greater than 0.");
      return;
    }

    if (Number(form.minimumBidIncrement) <= 0) {
      setError("Minimum bid increment must be greater than 0.");
      return;
    }

    const start = new Date(form.startTime);
    const end = new Date(form.endTime);
    const now = new Date();

    if (start <= now) {
      setError("Start time must be in the future.");
      return;
    }

    if (end <= start) {
      setError("End time must be after start time.");
      return;
    }

    try {
      setLoading(true);

      const data = await createAuction({
        title: form.title,
        description: form.description,
        startingPrice: Number(form.startingPrice),
        minimumBidIncrement: Number(form.minimumBidIncrement),

        // IMPORTANT:
        // datetime-local already contains local time.
        // Do NOT use toISOString() here.
        startTime: form.startTime + ":00",
        endTime: form.endTime + ":00"
      });

      setSuccess("Auction created successfully!");

      setTimeout(() => {
        navigate(`/auctions/${data.id}`);
      }, 700);

    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
        "Failed to create auction."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="create-auction-page">

        <div className="create-auction-heading">
          <span>SELL</span>
          <h1>Create Auction</h1>
          <p>List your item for other users to bid on.</p>
        </div>

        <div className="create-auction-card">

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Title</label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter auction title"
              />
            </div>

            <div className="form-group">
              <label>Description</label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your item..."
                rows="5"
              />
            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Starting Price</label>

                <input
                  type="number"
                  name="startingPrice"
                  value={form.startingPrice}
                  onChange={handleChange}
                  placeholder="₹ 0"
                  min="0.01"
                  step="0.01"
                />
              </div>

              <div className="form-group">
                <label>Minimum Bid Increment</label>

                <input
                  type="number"
                  name="minimumBidIncrement"
                  value={form.minimumBidIncrement}
                  onChange={handleChange}
                  placeholder="₹ 0"
                  min="0.01"
                  step="0.01"
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Start Time</label>

                <input
                  type="datetime-local"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>End Time</label>

                <input
                  type="datetime-local"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                />
              </div>

            </div>

            {error && (
              <div className="form-error">
                {error}
              </div>
            )}

            {success && (
              <div className="form-success">
                {success}
              </div>
            )}

            <button
              type="submit"
              className="create-auction-button"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Auction"}
            </button>

          </form>

        </div>

      </main>
    </>
  );
}

export default CreateAuction;