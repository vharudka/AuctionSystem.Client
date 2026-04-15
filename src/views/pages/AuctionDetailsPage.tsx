import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { useAuctionDetailsViewModel } from "../../viewmodels/useAuctionDetailsViewModel";

export default function AuctionDetailsPage() {
  const { id } = useParams();
  const { auction, loading, error, load } = useAuctionDetailsViewModel();

  useEffect(() => {
    if (id) load(Number(id));
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!auction) return <div>No auction found</div>;

  return (
    <div>
      <h1>{auction.title}</h1>

      <p><strong>Description:</strong> {auction.description}</p>
      <p><strong>Category:</strong> {auction.category}</p>

      <p><strong>Starting Price:</strong> ${auction.startingPrice}</p>
      <p><strong>Current Price:</strong> ${auction.currentPrice}</p>

      <p><strong>Status:</strong> {auction.status}</p>

      <p><strong>Start Date:</strong> {new Date(auction.startDate).toLocaleString()}</p>
      <p><strong>End Date:</strong> {new Date(auction.endDate).toLocaleString()}</p>

      <p><strong>Owner ID:</strong> {auction.ownerId}</p>

      <Link to={`/auctions/${auction.id}/edit`}>Edit Auction</Link>
    </div>
  );
}