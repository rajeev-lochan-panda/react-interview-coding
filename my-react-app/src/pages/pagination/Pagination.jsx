import React, { useEffect, useState } from "react";

function Pagination() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);

        const response = await fetch(
        //   `https://reqres.in/api/users?page=${page}`,
        `https://jsonplaceholder.typicode.com/posts?_page=${page}`,
          {
            signal: controller.signal,
          },
        );

        const data = await response.json();
        debugger

        setUsers(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      controller.abort();
    };
  }, [page]);

  return (
    <div>
      <h2>Users</h2>

      {loading && <h3>Loading...</h3>}

      {users.map((user) => (
        <li key={user.userId}>
          {user.title}
        </li>
      ))}

      <br />

      <button disabled={page === 1} onClick={() => setPage((prev) => prev - 1)}>
        Previous
      </button>

      <span style={{ margin: "10px" }}>Page {page}</span>

      <button onClick={() => setPage((prev) => prev + 1)}>Next</button>
    </div>
  );
}

export default Pagination;
