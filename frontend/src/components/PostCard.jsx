import React from "react";
import { Link } from "react-router-dom";

const PostCard = ({ post }) => {
  const previewContent =
    post.content.substring(0, 150) + (post.content.length > 150 ? "..." : "");
  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <Link
      to={`/posts${post._id}`}
      className="block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 border border-gray-200 dark:border-gray-700"
    >
      <div className="p-6">
        <h3 className="text-2xl font-bold text-primary-light dark:text-primary-dark mb-2">
          {post.title}
        </h3>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          {previewContent}
        </p>
        <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <span>By {post.author.username}</span>
          <span>{formattedDate}</span>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
