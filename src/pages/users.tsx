import { useEffect, useState, useRef } from "react";
import { getUsers, searchUsers } from "../api/users";
import { UserList } from "../components/UserList";
import { SearchInput } from "../components/SearchInput";
import type { User } from "../types/user";
import { useDebounce } from "../hooks/useDebounce";

export const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const limit = 10;
  const debouncedSearch = useDebounce(search, 500);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setUsers([]);
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const skip = (page - 1) * limit;
        const data = debouncedSearch
          ? await searchUsers(debouncedSearch, limit, skip)
          : await getUsers(limit, skip);

        setUsers(prev => (page === 1 ? data.users : [...prev, ...data.users]));
        setTotal(data.total);
      } catch (err) {
        console.error(err);
        setUsers([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page, debouncedSearch]);

  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && users.length < total && !loading) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1.0 }
    );

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [users, total, loading]);

  return (
    <div className="page-container">
      <h1>Users Catalog</h1>

      <SearchInput value={search} onChange={setSearch} />

      {users.length === 0 && !loading && (
        <p >
          No users found.
        </p>
      )}

      <UserList users={users} />

      <div ref={loaderRef}>
        {loading && <p >Loading...</p>}
      </div>
    </div>
  );
};