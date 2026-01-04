import { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi";
import { postsReducer, initialPostsState } from "./reducer/postsReducer";
import PostList from "./components/PostList";
import FilterForm from "./components/FilterForm";

export default function App() {
  const [state, dispatch] = useReducer(postsReducer, initialPostsState);
  const [filterText, setFilterText] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadPosts() {
      dispatch({ type: "FETCH_START" });

      try {
        const posts = await fetchPosts();
        if (isMounted) {
          dispatch({ type: "FETCH_SUCCESS", payload: posts });
        }
      } catch (error) {
        if (isMounted) {
          dispatch({
            type: "FETCH_ERROR",
            payload: error.message,
          });
        }
      }
    }

    loadPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="header-section">
        <h1 className="app-title">Post Dashboard</h1>
        <FilterForm
          filterText={filterText}
          onFilterTextChange={setFilterText}
        />
      </header>

      {state.loading && <div className="status-message">Loading posts...</div>}

      {!state.loading && state.error && (
        <div className="status-message error-message">Error: {state.error}</div>
      )}

      {!state.loading && !state.error && filteredPosts.length === 0 && (
        <div className="status-message">No posts found.</div>
      )}

      {!state.loading && !state.error && filteredPosts.length > 0 && (
        <PostList posts={filteredPosts} />
      )}
    </div>
  );
}
