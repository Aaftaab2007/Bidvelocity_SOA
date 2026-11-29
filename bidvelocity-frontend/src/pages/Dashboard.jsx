import { useEffect, useState } from "react";
import Navbar from "../components/NavBar.jsx";
import AuctionCard from "../components/AuctionCard";
import { getAuctions, getActiveAuctions } from "../services/auctionService";
import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const { user } = useAuth();

  const [auctions, setAuctions] = useState([]);
  const [activeAuctions, setActiveAuctions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const load = async () => {
      try {
        const [all, active] = await Promise.all([
          getAuctions(),
          getActiveAuctions()
        ]);

        setAuctions(all);
        setActiveAuctions(active);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();

  }, []);

  return (
    <>
      <Navbar />

      <main className="page">

        <section className="hero">

          <div>
            <p className="eyebrow">ONLINE AUCTION PLATFORM</p>

            <h1>
              Welcome back,
              <br />
              <span>{user?.username}</span> 👋
            </h1>

            <p>
              Discover amazing items, place competitive bids,
              and win your next auction.
            </p>

            <div className="hero-buttons">

  <a href="/auctions" className="primary-button">
    Browse Auctions
  </a>

  {user?.role === "ADMIN" && (
    <a href="/create-auction" className="secondary-button">
      Create Auction
    </a>
  )}

</div>
          </div>

          <div className="hero-icon">
            ⚡
          </div>

        </section>

        <section className="stats">

  <div className="stat-card">
    <span>🏷️</span>

    <div>
      <small>Total Auctions</small>

      <strong>
        {auctions.length}
      </strong>
    </div>
  </div>

  <div className="stat-card">
    <span>🔥</span>

    <div>
      <small>Live Auctions</small>

      <strong>
        {activeAuctions.length}
      </strong>
    </div>
  </div>

  <div className="stat-card">
    <span>⚡</span>

    <div>
      <small>Your Role</small>

      <strong>
        {user?.role}
      </strong>
    </div>
  </div>

</section>
        <section>

          <div className="section-header">
            <div>
              <p className="eyebrow">LIVE NOW</p>
              <h2>Active Auctions</h2>
            </div>

            <a href="/auctions">View all →</a>
          </div>

          {loading ? (
            <div className="loading">Loading auctions...</div>
          ) : activeAuctions.length === 0 ? (
            <div className="empty">
              No active auctions right now.
            </div>
          ) : (
            <div className="auction-grid">
              {activeAuctions.slice(0, 6).map((auction) => (
                <AuctionCard
                  key={auction.id}
                  auction={auction}
                />
              ))}
            </div>
          )}

        </section>

      </main>
    </>
  );
}

export default Dashboard;