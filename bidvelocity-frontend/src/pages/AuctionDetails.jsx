import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/NavBar.jsx";
import { useAuth } from "../context/AuthContext";

import { getAuction } from "../services/auctionService";
import {
  placeBid,
  getCurrentBid,
  getBidHistory,
  getWinner
} from "../services/biddingService";

import useWebSocket from "../hooks/useWebSocket";

function AuctionDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [auction, setAuction] = useState(null);
  const [currentBid, setCurrentBid] = useState(null);
  const [history, setHistory] = useState([]);
  const [winner, setWinner] = useState(null);
  const [bidAmount, setBidAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRealtimeBid = useCallback((bid) => {
    if (!bid) return;

    setCurrentBid({
      auctionId: Number(id),
      currentHighestBid: bid.amount,
      highestBidderId: bid.bidderId
    });

    setHistory((previous) => {
      const exists = previous.some(
        (item) =>
          (item.bidId || item.id) === (bid.bidId || bid.id)
      );

      if (exists) return previous;

      return [bid, ...previous];
    });
  }, [id]);

  useWebSocket(
    auction?.status === "ACTIVE"
      ? `/topic/auction/${id}`
      : null,
    handleRealtimeBid
  );

  const loadAuction = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAuction(id);
      setAuction(data);

      try {
        const current = await getCurrentBid(id);
        setCurrentBid(current);
      } catch {
        setCurrentBid(null);
      }

      try {
        const bids = await getBidHistory(id);
        setHistory(bids || []);
      } catch {
        setHistory([]);
      }

      if (data.status === "CLOSED") {
        try {
          const winnerData = await getWinner(id);
          setWinner(winnerData);
        } catch {
          setWinner(null);
        }
      } else {
        setWinner(null);
      }

    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
        "Unable to load auction."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadAuction();
  }, [loadAuction]);

  const handleBid = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const amount = Number(bidAmount);

    if (!amount || amount <= 0) {
      setError("Enter a valid bid amount.");
      return;
    }

    const minimumBid =
      Number(currentBid?.currentHighestBid ?? auction.startingPrice) +
      Number(auction.minimumBidIncrement);

    if (amount < minimumBid) {
      setError(
        `Your bid must be at least ₹${minimumBid.toLocaleString("en-IN")}.`
      );
      return;
    }

    try {
      await placeBid({
        auctionId: Number(id),
        amount
      });

      setMessage("Bid placed successfully!");
      setBidAmount("");

      await loadAuction();

    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
        "Unable to place bid."
      );
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="auction-loading">
          Loading auction...
        </div>
      </>
    );
  }

  if (error && !auction) {
    return (
      <>
        <Navbar />
        <div className="auction-error">
          {error}
        </div>
      </>
    );
  }

  if (!auction) {
    return (
      <>
        <Navbar />
        <div className="auction-error">
          Auction not found.
        </div>
      </>
    );
  }

  const highestBid =
    currentBid?.currentHighestBid ??
    auction.startingPrice;

  const isActive = auction.status === "ACTIVE";
  const isClosed = auction.status === "CLOSED";

  const minimumNextBid =
    Number(highestBid) +
    Number(auction.minimumBidIncrement);

  return (
    <>
      <Navbar />

      <main className="auction-details-page">

        <div className="auction-details-header">

          <div>
            <span className="section-label">
              AUCTION DETAILS
            </span>

            <h1>{auction.title}</h1>

            <p>
              {auction.description ||
                "No description available."}
            </p>
          </div>

          <span
            className={`status-large ${auction.status?.toLowerCase()}`}
          >
            {auction.status}
          </span>

        </div>

        <div className="auction-details-grid">

          <section className="auction-main-card">

            <div className="auction-stat-grid">

              <div className="auction-stat">
                <span>Starting Price</span>

                <strong>
                  ₹
                  {Number(
                    auction.startingPrice
                  ).toLocaleString("en-IN")}
                </strong>
              </div>

              <div className="auction-stat highlight">
                <span>Current Highest Bid</span>

                <strong>
                  ₹
                  {Number(
                    highestBid
                  ).toLocaleString("en-IN")}
                </strong>
              </div>

              <div className="auction-stat">
                <span>Minimum Increment</span>

                <strong>
                  ₹
                  {Number(
                    auction.minimumBidIncrement
                  ).toLocaleString("en-IN")}
                </strong>
              </div>

            </div>

            <div className="auction-time-grid">

              <div>
                <span>Starts</span>

                <strong>
                  {new Date(
                    auction.startTime
                  ).toLocaleString()}
                </strong>
              </div>

              <div>
                <span>Ends</span>

                <strong>
                  {new Date(
                    auction.endTime
                  ).toLocaleString()}
                </strong>
              </div>

            </div>

            {isActive && (
              <div className="bid-section">

                <h2>Place Your Bid</h2>

                <p>
                  Minimum next bid:{" "}
                  <strong>
                    ₹
                    {minimumNextBid.toLocaleString(
                      "en-IN"
                    )}
                  </strong>
                </p>

                <form onSubmit={handleBid}>

                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) =>
                      setBidAmount(e.target.value)
                    }
                    placeholder="Enter your bid"
                    min={minimumNextBid}
                    step="1"
                  />

                  <button type="submit">
                    Place Bid
                  </button>

                </form>

              </div>
            )}

            {message && (
              <div className="success-message">
                {message}
              </div>
            )}

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

          </section>

          <aside className="auction-side-card">

            <span className="section-label">
              AUCTION STATUS
            </span>

            <h2>{auction.status}</h2>

            {isActive && (
              <div className="live-indicator">
                <span></span>
                LIVE AUCTION
              </div>
            )}

            {auction.status === "SCHEDULED" && (
              <p>
                This auction has not started yet.
              </p>
            )}

            {isClosed && winner && (
              <div className="winner-box">

                <span>WINNER</span>

                <strong>
                  User #{winner.winnerId}
                </strong>

                <p>
                  Winning Bid: ₹
                  {Number(
                    winner.winningBid || 0
                  ).toLocaleString("en-IN")}
                </p>

              </div>
            )}

            {isClosed && !winner && (
              <p>
                No winning bid was recorded.
              </p>
            )}

          </aside>

        </div>

        <section className="bid-history-section">

          <span className="section-label">
            ACTIVITY
          </span>

          <h2>Bid History</h2>

          <div className="bid-history-card">

            {history.length === 0 ? (
              <p className="empty-history">
                No bids yet.
              </p>
            ) : (
              history.map((bid) => (
                <div
                  className="bid-row"
                  key={
                    bid.bidId ||
                    bid.id ||
                    `${bid.bidderId}-${bid.bidTime}`
                  }
                >

                  <div>
                    <strong>
                      User #{bid.bidderId}
                    </strong>

                    <span>
                      {new Date(
                        bid.bidTime
                      ).toLocaleString()}
                    </span>
                  </div>

                  <strong>
                    ₹
                    {Number(
                      bid.amount
                    ).toLocaleString("en-IN")}
                  </strong>

                </div>
              ))
            )}

          </div>

        </section>

      </main>
    </>
  );
}

export default AuctionDetails;