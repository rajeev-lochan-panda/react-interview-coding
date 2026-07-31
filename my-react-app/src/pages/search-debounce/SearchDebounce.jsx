import React, { useEffect, useState } from "react";

const users = [
  "Rajeev",
  "Rahul",
  "Rakesh",
  "Ankit",
  "John",
  "React",
  "JavaScript",
];

function SearchDebounce() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState(users);

  useEffect(() => {
    const timer = setTimeout(() => {
      const filtered = users.filter((user) =>
        user.toLowerCase().includes(search.toLowerCase())
      );

      setResults(filtered);

      console.log("Searching:", search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div>
      <h2>Debounced Search</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchDebounce;