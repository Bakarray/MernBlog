import { useEffect, useState } from "react";
import * as api from "../services/api.js";
import Skeleton from "../components/Skeleton.jsx";
import PostCard from "../components/PostCard";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.getPosts();
        setPosts(res.data);
      } catch (error) {
        setError("Failed to fetch posts");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (error) {
    return <div className="text-center text-red-500 mt-8 text-xl">{error}</div>;
  }
  return (
    <div className="py-8">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-text-light dark:text-text-dark">
        All Blog Posts
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} type={"card"} />
            ))
          : posts.map((post) => <PostCard key={post._id} post={post} />)}
      </div>
      {!loading && posts.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 text-xl mt-8">
          No posts yet. Be the first to create one!
        </p>
      )}
    </div>
  );
};

export default HomePage;
