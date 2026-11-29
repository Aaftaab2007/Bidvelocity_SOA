import { useEffect, useState } from "react";
import Navbar from "../components/NavBar.jsx";
import AuctionCard from "../components/AuctionCard";
import { getAuctions } from "../services/auctionService";

function Auctions() {

  const [auctions, setAuctions] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getAuctions()
      .then(setAuctions)
      .catch(console.error)
      .finally(() => setLoading(false));

  }, []);

  const filtered = auctions.filter((auction) => {

    const matchesStatus =
      filter === "ALL" || auction.status === filter;

    const matchesSearch =
      auction.title
        ?.toLowerCase()
        .includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <Navbar />

      <main className="page">

        <div className="page-title">
          <p className="eyebrow">MARKETPLACE</p>
          <h1>Explore Auctions</h1>
          <p>Find items and place your bids.</p>
        </div>

        <div className="auction-controls">

          <input
            placeholder="🔍 Search auctions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Auctions</option>
            <option value="ACTIVE">Active</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="CLOSED">Closed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

        </div>

        {loading ? (
          <div className="loading">Loading auctions...</div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            No auctions found.
          </div>
        ) : (
          <div className="auctions-grid">
  {auctions.map((auction) => (
    <AuctionCard
      key={auction.id}
      auction={auction}
    />
  ))}
</div>
        )}

      </main>
    </>
  );
}

export default Auctions;