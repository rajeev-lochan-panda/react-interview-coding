// import React, { useEffect, useRef, useState } from "react";

// function InfiniteScroll() {
//   const [posts, setPosts] = useState([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   const observerRef = useRef(null);

//   useEffect(() => {
//     fetchPosts();
//   }, [page]);

//   async function fetchPosts() {
//     if (loading || !hasMore) return;

//     setLoading(true);

//     const response = await fetch(
//       `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
//     );

//     const data = await response.json();

//     if (data.length === 0) {
//       setHasMore(false);
//     } else {
//       setPosts((prev) => [...prev, ...data]);
//     }

//     setLoading(false);
//   }

//   useEffect(() => {
//     const observer = new IntersectionObserver((entries) => {
//       if (entries[0].isIntersecting && !loading && hasMore) {
//         setPage((prev) => prev + 1);
//       }
//     });

//     if (observerRef.current) {
//       observer.observe(observerRef.current);
//     }

//     return () => observer.disconnect();
//   }, [loading, hasMore]);

//   return (
//     <div>
//       <h2>Infinite Scroll</h2>

//       {posts.map((post) => (
//         <div
//           key={post.id}
//           style={{
//             border: "1px solid gray",
//             marginBottom: "10px",
//             padding: "10px",
//           }}
//         >
//           <h4>{post.title}</h4>
//           <p>{post.body}</p>
//         </div>
//       ))}

//       {loading && <h3>Loading...</h3>}

//       {!hasMore && <h3>No More Data</h3>}

//       <div ref={observerRef}></div>
//     </div>
//   );
// }

// export default InfiniteScroll;

import React, { useEffect, useState } from "react";

const InfiniteScroll = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchPosts(page);
  }, [page]);

  const fetchPosts = async (pageNumber) => {
    if (loading || !hasMore) return;

    setLoading(true);

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${pageNumber}&_limit=10`,
    );

    const data = await response.json();

    if (data.length === 0) {
      setHasMore(false);
    } else {
      setPosts((prev) => [...prev, ...data]);
    }

    setLoading(false);
  };

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // User reached near the bottom
    if (
      scrollTop + windowHeight >= documentHeight - 50 &&
      !loading &&
      hasMore
    ) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading, hasMore]);

  return (
    <div>
      <h2>Infinite Scroll</h2>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}

      {loading && <h3>Loading...</h3>}

      {!hasMore && <h3>No More Data</h3>}
    </div>
  );
};

export default InfiniteScroll;
