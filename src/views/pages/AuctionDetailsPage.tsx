import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { useAuctionDetailsViewModel } from "../../viewmodels/useAuctionDetailsViewModel";

export default function AuctionDetailsPage() {
  const { id } = useParams();
  const { auction, loading, error, load } = useAuctionDetailsViewModel();

  useEffect(() => {
    if (id) load(Number(id));
  }, [id]);

  if (loading) return <div className="page-container">Loading...</div>;
  if (error) return <div className="page-container form-error">{error}</div>;
  if (!auction) return <div className="page-container">No auction found</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">{auction.title}</h1>

      <div className="details-row">
        <span className="details-label">Description:</span>
        {auction.description}
      </div>

      <div className="details-row">
        <span className="details-label">Category:</span>
        {auction.category}
      </div>

      <div className="details-row">
        <span className="details-label">Starting Price:</span>
        ${auction.startingPrice}
      </div>

      <div className="details-row">
        <span className="details-label">Current Price:</span>
        ${auction.currentPrice}
      </div>

      <div className="details-row">
        <span className="details-label">Status:</span>
        {auction.status}
      </div>

      <div className="details-row">
        <span className="details-label">Start Date:</span>
        {new Date(auction.startDate).toLocaleString()}
      </div>

      <div className="details-row">
        <span className="details-label">End Date:</span>
        {new Date(auction.endDate).toLocaleString()}
      </div>

      <div className="details-row">
        <span className="details-label">Owner ID:</span>
        {auction.ownerId}
      </div>

      <Link className="action-link" to={`/auctions/${auction.id}/edit`}>
        Edit
      </Link>
      <br />
      <Link className="action-link" to={"/auctions/"}>
         Back to List
      </Link>
      <br />
      <Link className="action-link" to={`/auctions/${auction.id}/bids/create`}>
        Create Bid
      </Link>
    </div>
  );
}