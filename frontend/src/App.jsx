import { useState } from "react";
import { Route, Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import SinglePostPage from "./pages/SinglePostPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import PrivateRoute from "./components/PrivateRoute";
import PostFormModal from "./components/PostFormModal";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState(null);

  const openModal = (post = null) => {
    setCurrentPost(post);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentPost(null);
  };

  return (
    <>
      <Navbar openModal={openModal} />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/posts/:id"
            element={<SinglePostPage openModal={openModal} />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/create"
            element={
              <PrivateRoute>
                <PostFormModal
                  isOpen={isModalOpen}
                  onClose={closeModal}
                  post={currentPost}
                />
              </PrivateRoute>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <PrivateRoute>
                <PostFormModal
                  isOpen={isModalOpen}
                  onClose={closeModal}
                  post={currentPost}
                />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
      {isModalOpen && (
        <PostFormModal
          isOpen={isModalOpen}
          onClose={closeModal}
          post={currentPost}
        />
      )}
    </>
  );
};

export default App;
