import { UserCard } from "./UserCard";
import type { User } from "../types/user";

export const UserList = ({ users }: { users: User[] }) => (
  <div className="user-list">
    {users.map(u => <UserCard key={u.id} user={u} />)}
  </div>
);