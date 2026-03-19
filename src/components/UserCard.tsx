import type { User } from "../types/user";

export const UserCard = ({ user }: { user: User }) => (
  <div className="card">
    <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
    <h3>{user.firstName} {user.lastName}</h3>
    <p><strong>Email:</strong> {user.email}</p>
    {user.phone && <p><strong>Phone:</strong> {user.phone}</p>}
    {user.age && <p><strong>Age:</strong> {user.age}</p>}
    {user.gender && <p><strong>Gender:</strong> {user.gender}</p>}
    {user.address && (
      <p>
        <strong>Address:</strong> {user.address.address}, {user.address.city}, {user.address.state}
      </p>
    )}
    {user.company && (
      <p>
        <strong>Company:</strong> {user.company.name} ({user.company.title})
      </p>
    )}
    {user.university && <p><strong>University:</strong> {user.university}</p>}
  </div>
);