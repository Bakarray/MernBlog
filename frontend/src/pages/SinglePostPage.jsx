import { useNavigate, useParams } from "react-router-dom";
import * as api from "../services/api.js";
import { useAuth } from "../context/useAuth";
import { useEffect, useState } from "react";
import Skeleton from "../components/Skeleton.jsx";
import { PencilIcon, TrashIcon } from "lucide-react";

const SinglePostPage = ({ openModal }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.getPostById(id);
        setPost(res.data);
      } catch (error) {
        setError("Failed to fetch post");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post")) {
      try {
        await api.deletePost(id);
        navigate("/");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to delete post");
        console.error(err);
      }
    }
  };

  if (loading) {
    return <Skeleton type={"single"} />;
  }

  if (error) {
    return <div className="text-center text-red-500 text-xl mt-8">{error}</div>;
  }

  if (!post) {
    return (
      <div className="text-center text-gray-500 text-xl mt-8">
        Post not found.
      </div>
    );
  }

  const isAuthor = user && post.author && user._id === post.author._id;
  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl mt-8 border border-gray-200 dark:border-gray-700">
      <h1 className="text-4xl font-extrabold text-primary-light dark:text-primary-dark mb-4">
        {post.title}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        By {post.author.username} on {formattedDate}
      </p>
      <div className="prose dark:prose-invert max-w-none text-text-light dark:text-text-dark">
        <p>{post.content}</p>
      </div>
      {isAuthor && (
        <div className="mt-8 flex space-x-4">
          <button
            onClick={() => openModal(post)}
            className="flex items-center px-4 py-2 bg-primary-light text-white rounded-md hover:bg-primary-dark transition-colors"
          >
            <PencilIcon className="h-5 w-5 mr-2" />
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
          >
            <TrashIcon className="h-5 w-5 mr-2" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SinglePostPage;
