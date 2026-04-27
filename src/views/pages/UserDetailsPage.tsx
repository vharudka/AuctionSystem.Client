import { useParams, Link } from "react-router-dom";
import { useUserDetailsViewModel } from "../../viewmodels/useUserDetailsViewModel";

export default function UserDetailsPage() {
  const { id } = useParams();
  const userId = Number(id);

  const { loading, error, user } = useUserDetailsViewModel(userId);

  if (loading) return <div className="page-container">Loading user...</div>;
  if (error) return <div className="page-container form-error">{error}</div>;
  if (!user) return <div className="page-container">User not found</div>;

  return (
    <div className="page-container">
      <h1 className="page-title">User Details</h1>

      <div className="details-row">
        <span className="details-label">ID:</span> {user.id}
      </div>

      <div className="details-row">
        <span className="details-label">Username:</span> {user.username}
      </div>

      <div className="details-row">
        <span className="details-label">Name:</span> {user.name}
      </div>

      <div className="details-row">
        <span className="details-label">Surname:</span> {user.surname}
      </div>

      <br />

      <Link className="action-link" to="/users">
        Back to list
      </Link>
      <br />
      <Link className="action-link" to={`/users/${user.id}/edit`}>
        Edit
      </Link>
    </div>
  );
}