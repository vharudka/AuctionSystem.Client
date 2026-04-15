import { useParams, Link } from "react-router-dom";
import { useUserDetailsViewModel } from "../../viewmodels/useUserDetailsViewModel";

export default function UserViewPage() {
  const { id } = useParams();
  const userId = Number(id);

  const { loading, error, user } = useUserDetailsViewModel(userId);

  if (loading) return <div>Loading user...</div>;
  if (error) return <div>{error}</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>User Details</h1>

      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Surname:</strong> {user.surname}</p>

      <br />

      <Link to="/users">Back to list</Link>
      <br />
      <Link to={`/users/edit/${user.id}`}>Edit User</Link>
    </div>
  );
}