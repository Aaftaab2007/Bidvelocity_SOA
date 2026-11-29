import { Link } from "react-router-dom";

function AuctionCard({ auction }) {
  return (
    <div className="auction-card">

      <div className="auction-card-top">
        <span className={`status ${auction.status?.toLowerCase()}`}>
          {auction.status}
        </span>
      </div>

      <h3>{auction.title}</h3>

      <p className="description">
        {auction.description || "No description available"}
      </p>

      <div className="auction-price">
        <span>Starting Price</span>
        <strong>
          ₹{Number(auction.startingPrice || 0).toLocaleString("en-IN")}
        </strong>
      </div>

      <div className="auction-info">
        <span>
          Min increment: ₹
          {Number(auction.minimumBidIncrement || 0).toLocaleString("en-IN")}
        </span>
      </div>

      <Link
        to={`/auctions/${auction.id}`}
        className="view-button"
      >
        View Auction →
      </Link>

    </div>
  );
}

export default AuctionCard;