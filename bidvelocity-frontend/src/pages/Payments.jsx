import { useState } from "react";
import Navbar from "../components/NavBar.jsx";

import {
  getPaymentByAuction,
  refundPayment
} from "../services/paymentsService";

function Payments() {

  const [auctionId, setAuctionId] = useState("");
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchPayment = async () => {

    if (!auctionId) {
      setError("Please enter an auction ID.");
      return;
    }

    try {

      setLoading(true);
      setError("");
      setPayment(null);

      const data =
        await getPaymentByAuction(auctionId);

      setPayment(data);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Payment not found for this auction."
      );

    } finally {

      setLoading(false);

    }
  };

  const handleRefund = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await refundPayment(payment.id);

      setPayment(data);

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.message ||
        "Refund failed."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <main className="page narrow">

        <div className="page-title">

          <p className="eyebrow">
            TRANSACTIONS
          </p>

          <h1>
            Payment Center
          </h1>

          <p>
            Manage your auction payments securely.
          </p>

        </div>

        <div className="payment-search-card">

          <div>
            <strong>
              Find a payment
            </strong>

            <span>
              Enter an auction ID to view its payment.
            </span>
          </div>

          <div className="search-payment">

            <input
              type="number"
              placeholder="Auction ID"
              value={auctionId}
              onChange={(e) =>
                setAuctionId(e.target.value)
              }
            />

            <button
              className="primary-button"
              onClick={searchPayment}
              disabled={loading}
            >
              {loading
                ? "Searching..."
                : "Find Payment"}
            </button>

          </div>

        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {payment && (

          <div className="payment-card">

            <div className="payment-success-icon">
              {payment.status === "SUCCESS"
                ? "✓"
                : payment.status === "REFUNDED"
                  ? "↩"
                  : "₹"}
            </div>

            <div className="payment-header">

              <div>

                <p>
                  Payment #{payment.id}
                </p>

                <h2>
                  ₹
                  {Number(
                    payment.amount
                  ).toLocaleString()}
                </h2>

              </div>

              <span
                className={`status ${payment.status?.toLowerCase()}`}
              >
                {payment.status}
              </span>

            </div>

            <div className="payment-details">

              <div>
                <span>
                  Auction
                </span>

                <strong>
                  #{payment.auctionId}
                </strong>
              </div>

              <div>
                <span>
                  Winner
                </span>

                <strong>
                  User {payment.winnerId}
                </strong>
              </div>

              <div>
                <span>
                  Payment Reference
                </span>

                <strong>
                  {payment.paymentReference}
                </strong>
              </div>

              <div>
                <span>
                  Created
                </span>

                <strong>
                  {new Date(
                    payment.createdAt
                  ).toLocaleString()}
                </strong>
              </div>

              <div>
                <span>
                  Processed
                </span>

                <strong>
                  {payment.processedAt
                    ? new Date(
                        payment.processedAt
                      ).toLocaleString()
                    : "Not processed"}
                </strong>
              </div>

              <div>
                <span>
                  Status
                </span>

                <strong>
                  {payment.status}
                </strong>
              </div>

            </div>

            {payment.status === "SUCCESS" && (

              <button
                className="danger-button"
                onClick={handleRefund}
                disabled={loading}
              >
                ↩ Refund Payment
              </button>

            )}

            {payment.status === "REFUNDED" && (

              <div className="success-message">
                ✓ This payment has been refunded successfully.
              </div>

            )}

          </div>

        )}

      </main>
    </>
  );
}

export default Payments;