# MernyBlog Frontend Code

Here is the complete frontend code for your MernyBlog application. Follow the instructions below to set it up and run it.

## 1. Project Setup

First, create a new React application using Vite:

```bash
npm create vite@latest mernyblog-frontend -- --template react
cd mernyblog-frontend
```

## 2. Install Dependencies

Install all necessary packages, including `react-router-dom`, `axios`, `tailwindcss`, `postcss`, and `autoprefixer`:

```bash
npm install react-router-dom axios tailwindcss postcss autoprefixer
```

## 3. Initialize Tailwind CSS

Initialize Tailwind CSS by running the following command. This will create `tailwind.config.js` and `postcss.config.js`.

```bash
npx tailwindcss init -p
```

### `tailwind.config.js`

Update `tailwind.config.js` to include the `content` paths and configure the dark mode and theme:

```javascript
/** @type {import(\'tailwindcss\').Config} */
export default {
  darkMode: \'class\',
  content: [
    \


    \"./index.html\",
    \"./src/**/*.{js,ts,jsx,tsx}\",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: \"#6366F1\", // Indigo 500
          dark: \"#4F46E5\",  // Indigo 600
        },
        secondary: {
          light: \"#EC4899\", // Pink 500
          dark: \"#DB2777\",  // Pink 600
        },
        background: {
          light: \"#F3F4F6\", // Gray 100
          dark: \"#1F2937\",  // Gray 800
        },
        text: {
          light: \"#1F2937\", // Gray 800
          dark: \"#F3F4F6\",  // Gray 100
        },
      },
    },
  },
  plugins: [],
};
```

### `postcss.config.js`

This file should be automatically generated and correct:

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### `src/index.css`

Replace the content of `src/index.css` with the Tailwind CSS directives:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-background-light text-text-light dark:bg-background-dark dark:text-text-dark transition-colors duration-300;
}
```

## 4. Folder Structure

Create the following folder structure inside `mernyblog-frontend/src`:

```
mernyblog-frontend/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── ... (other project files)
```

## 5. File Contents

### `src/main.jsx`

```javascript
import React from \'react\';
import ReactDOM from \'react-dom/client\';
import App from \'./App.jsx\';
import \'./index.css\';
import { AuthProvider } from \'./context/AuthContext\';
import { ThemeProvider } from \'./context/ThemeContext\';

ReactDOM.createRoot(document.getElementById(\'root\')).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
```

### `src/App.jsx`

```javascript
import { BrowserRouter as Router, Routes, Route } from \'react-router-dom\';
import HomePage from \'./pages/HomePage\';
import SinglePostPage from \'./pages/SinglePostPage\';
import LoginPage from \'./pages/LoginPage\';
import RegisterPage from \'./pages/RegisterPage\';
import Navbar from \'./components/Navbar\';
import PrivateRoute from \'./components/PrivateRoute\';
import PostFormModal from \'./components/PostFormModal\';
import { useState } from \'react\';

function App() {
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
    <Router>
      <Navbar openModal={openModal} />
      <main className=\"container mx-auto p-4\">
        <Routes>
          <Route path=\" /\" element={<HomePage />} />
          <Route path=\"/posts/:id\" element={<SinglePostPage openModal={openModal} />} />
          <Route path=\"/login\" element={<LoginPage />} />
          <Route path=\"/register\" element={<RegisterPage />} />
          <Route
            path=\"/create\"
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
            path=\"/edit/:id\"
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
    </Router>
  );
}

export default App;
```

### `src/context/AuthContext.jsx`

```javascript
import { createContext, useState, useEffect, useContext } from \'react\';
import * as api from \'../services/api\';
import { useNavigate } from \'react-router-dom\';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await api.getProfile();
        setUser(res.data);
      } catch (error) {
        console.error(\'Failed to load user\', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.login(email, password);
      setUser(res.data);
      navigate(\'/\');
    } catch (error) {
      console.error(\'Login failed\', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (username, email, password) => {
    setLoading(true);
    try {
      const res = await api.register(username, email, password);
      setUser(res.data);
      navigate(\'/\');
    } catch (error) {
      console.error(\'Registration failed\', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await api.logout();
      setUser(null);
      navigate(\'/login\');
    } catch (error) {
      console.error(\'Logout failed\', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

### `src/context/ThemeContext.jsx`

```javascript
import { createContext, useState, useEffect, useContext } from \'react\';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage for theme preference, default to dark
    const savedTheme = localStorage.getItem(\'theme\');
    return savedTheme ? savedTheme === \'dark\' : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add(\'dark\');
      localStorage.setItem(\'theme\', \'dark\');
    } else {
      document.documentElement.classList.remove(\'dark\');
      localStorage.setItem(\'theme\', \'light\');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
```

### `src/services/api.js`

```javascript
import axios from \'axios\';

const API = axios.create({
  baseURL: \'http://localhost:5000/api\', // Replace with your backend URL
  withCredentials: true, // Important for sending HTTP-only cookies
});

// User Authentication
export const register = (username, email, password) =>
  API.post(\'/users/register\', { username, email, password });
export const login = (email, password) =>
  API.post(\'/users/login\', { email, password });
export const logout = () => API.get(\'/users/logout\');
export const getProfile = () => API.get(\'/users/profile\');

// Blog Posts
export const getPosts = () => API.get(\'/posts\');
export const getPostById = (id) => API.get(\'/posts/\'+ id);
export const createPost = (postData) => API.post(\'/posts\', postData);
export const updatePost = (id, postData) => API.put(\'/posts/\'+ id, postData);
export const deletePost = (id) => API.delete(\'/posts/\'+ id);
```

### `src/components/Navbar.jsx`

```javascript
import { Link } from \'react-router-dom\';
import { useAuth } from \'../context/AuthContext\';
import { useTheme } from \'../context/ThemeContext\';
import { SunIcon, MoonIcon, PlusCircleIcon } from \'@heroicons/react/24/solid\';

function Navbar({ openModal }) {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav className=\"bg-white dark:bg-gray-900 shadow-md backdrop-blur-sm sticky top-0 z-50\">
      <div className=\"container mx-auto px-4 py-3 flex justify-between items-center\">
        <Link to=\" /\" className=\"text-2xl font-bold text-primary-light dark:text-primary-dark\">
          MernyBlog
        </Link>
        <div className=\"flex items-center space-x-4\">
          {user && (
            <Link
              to=\" /create\"
              onClick={() => openModal()}
              className=\"flex items-center text-text-light dark:text-text-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors\"
            >
              <PlusCircleIcon className=\"h-6 w-6 mr-1\" />
              Create Post
            </Link>
          )}
          <button
            onClick={toggleDarkMode}
            className=\"p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:ring-2 hover:ring-primary-light dark:hover:ring-primary-dark transition-all\"
          >
            {darkMode ? (
              <SunIcon className=\"h-6 w-6\" />
            ) : (
              <MoonIcon className=\"h-6 w-6\" />
            )}
          </button>
          {user ? (
            <div className=\"flex items-center space-x-2\">
              <span className=\"text-text-light dark:text-text-dark\">
                Welcome, {user.username}!
              </span>
              <button
                onClick={logout}
                className=\"px-4 py-2 bg-secondary-light text-white rounded-md hover:bg-secondary-dark transition-colors\"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className=\"flex items-center space-x-2\">
              <Link
                to=\"/login\"
                className=\"px-4 py-2 text-primary-light dark:text-primary-dark border border-primary-light dark:border-primary-dark rounded-md hover:bg-primary-light hover:text-white transition-colors\"
              >
                Login
              </Link>
              <Link
                to=\"/register\"
                className=\"px-4 py-2 bg-primary-light text-white rounded-md hover:bg-primary-dark transition-colors\"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
```

**Note:** You need to install `@heroicons/react` for the icons:

```bash
npm install @heroicons/react
```

### `src/components/PrivateRoute.jsx`

```javascript
import { Navigate } from \'react-router-dom\';
import { useAuth } from \'../context/AuthContext\';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a spinner
  }

  return user ? children : <Navigate to=\"/login\" />;
};

export default PrivateRoute;
```

### `src/components/AuthForm.jsx` (Optional, if you want a single component for Login/Register)

```javascript
import { useState } from \'react\';
import { Link } from \'react-router-dom\';

function AuthForm({ type, onSubmit, error, loading }) {
  const [username, setUsername] = useState(\'\');
  const [email, setEmail] = useState(\'\');
  const [password, setPassword] = useState(\'\');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === \'register\') {
      onSubmit(username, email, password);
    } else {
      onSubmit(email, password);
    }
  };

  return (
    <div className=\"flex items-center justify-center min-h-[calc(100vh-80px)]\">
      <div className=\"bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-700 transform transition-all duration-300 hover:shadow-2xl\">
        <h2 className=\"text-3xl font-bold text-center mb-6 text-primary-light dark:text-primary-dark\">
          {type === \'register\' ? \'Register\' : \'Login\'}
        </h2>
        {error && <p className=\"text-red-500 text-center mb-4\">{error}</p>}
        <form onSubmit={handleSubmit} className=\"space-y-5\">
          {type === \'register\' && (
            <div>
              <label
                htmlFor=\"username\"
                className=\"block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1\"
              >
                Username
              </label>
              <input
                type=\"text\"
                id=\"username\"
                className=\"w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark transition-all duration-200\"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}
          <div>
            <label
              htmlFor=\"email\"
              className=\"block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1\"
            >
              Email
            </label>
            <input
              type=\"email\"
              id=\"email\"
              className=\"w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark transition-all duration-200\"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor=\"password\"
              className=\"block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1\"
            >
              Password
            </label>
            <input
              type=\"password\"
              id=\"password\"
              className=\"w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark transition-all duration-200\"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type=\"submit\"
            className=\"w-full py-3 rounded-md text-white font-semibold bg-gradient-to-r from-primary-light to-primary-dark hover:from-primary-dark hover:to-primary-light transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2 dark:focus:ring-offset-gray-800\"
            disabled={loading}
          >
            {loading ? \'Loading...\' : type === \'register\' ? \'Register\' : \'Login\'}
          </button>
        </form>
        <p className=\"text-center text-sm text-gray-600 dark:text-gray-400 mt-6\">
          {type === \'register\' ? \'Already have an account?\' : \'Don\'t have an account?\'}{' '}
          <Link
            to={type === \'register\' ? \'/login\' : \'/register\'}
            className=\"text-primary-light dark:text-primary-dark hover:underline\"
          >
            {type === \'register\' ? \'Login\' : \'Register\'}
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AuthForm;
```

### `src/pages/LoginPage.jsx`

```javascript
import { useState } from \'react\';
import { useAuth } from \'../context/AuthContext\';
import AuthForm from \'../components/AuthForm\'; // If using a shared AuthForm

function LoginPage() {
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || \'Login failed\');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      type=\"login\"
      onSubmit={handleSubmit}
      error={error}
      loading={loading}
    />
  );
}

export default LoginPage;
```

### `src/pages/RegisterPage.jsx`

```javascript
import { useState } from \'react\';
import { useAuth } from \'../context/AuthContext\';
import AuthForm from \'../components/AuthForm\'; // If using a shared AuthForm

function RegisterPage() {
  const { register } = useAuth();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      await register(username, email, password);
    } catch (err) {
      setError(err.response?.data?.message || \'Registration failed\');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      type=\"register\"
      onSubmit={handleSubmit}
      error={error}
      loading={loading}
    />
  );
}

export default RegisterPage;
```

### `src/components/PostCard.jsx`

```javascript
import { Link } from \'react-router-dom\';

function PostCard({ post }) {
  const previewContent = post.content.substring(0, 150) + (post.content.length > 150 ? \'...\' : \'\');
  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <Link
      to={`/posts/${post._id}`}
      className=\"block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 border border-gray-200 dark:border-gray-700\"
    >
      <div className=\"p-6\">
        <h3 className=\"text-2xl font-bold text-primary-light dark:text-primary-dark mb-2\">
          {post.title}
        </h3>
        <p className=\"text-gray-700 dark:text-gray-300 mb-4\">{previewContent}</p>
        <div className=\"flex justify-between items-center text-sm text-gray-500 dark:text-gray-400\">
          <span>By {post.author.username}</span>
          <span>{formattedDate}</span>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
```

### `src/pages/HomePage.jsx`

```javascript
import { useState, useEffect } from \'react\';
import * as api from \'../services/api\';
import PostCard from \'../components/PostCard\';
import Skeleton from \'../components/Skeleton\';

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.getPosts();
        setPosts(res.data);
      } catch (err) {
        setError(\'Failed to fetch posts\');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (error) {
    return <div className=\"text-center text-red-500 text-xl mt-8\">{error}</div>;
  }

  return (
    <div className=\"py-8\">
      <h1 className=\"text-4xl font-extrabold text-center mb-10 text-text-light dark:text-text-dark\">
        All Blog Posts
      </h1>
      <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8\">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} type=\"card\" />)
          : posts.map((post) => <PostCard key={post._id} post={post} />)}
      </div>
      {!loading && posts.length === 0 && (
        <p className=\"text-center text-gray-500 dark:text-gray-400 text-xl mt-8\">
          No posts yet. Be the first to create one!
        </p>
      )}
    </div>
  );
}

export default HomePage;
```

### `src/pages/SinglePostPage.jsx`

```javascript
import { useState, useEffect } from \'react\';
import { useParams, useNavigate } from \'react-router-dom\';
import * as api from \'../services/api\';
import { useAuth } from \'../context/AuthContext\';
import Skeleton from \'../components/Skeleton\';
import { PencilIcon, TrashIcon } from \'@heroicons/react/24/solid\';

function SinglePostPage({ openModal }) {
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
      } catch (err) {
        setError(\'Failed to fetch post\');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(\'Are you sure you want to delete this post?\')) {
      try {
        await api.deletePost(id);
        navigate(\'/\');
      } catch (err) {
        setError(err.response?.data?.message || \'Failed to delete post\');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <Skeleton type=\"single\" />;
  }

  if (error) {
    return <div className=\"text-center text-red-500 text-xl mt-8\">{error}</div>;
  }

  if (!post) {
    return <div className=\"text-center text-gray-500 text-xl mt-8\">Post not found.</div>;
  }

  const isAuthor = user && post.author && user._id === post.author._id;
  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <div className=\"bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl mt-8 border border-gray-200 dark:border-gray-700\">
      <h1 className=\"text-4xl font-extrabold text-primary-light dark:text-primary-dark mb-4\">
        {post.title}
      </h1>
      <p className=\"text-gray-600 dark:text-gray-400 text-sm mb-6\">
        By {post.author.username} on {formattedDate}
      </p>
      <div className=\"prose dark:prose-invert max-w-none text-text-light dark:text-text-dark\">
        <p>{post.content}</p>
      </div>
      {isAuthor && (
        <div className=\"mt-8 flex space-x-4\">
          <button
            onClick={() => openModal(post)}
            className=\"flex items-center px-4 py-2 bg-primary-light text-white rounded-md hover:bg-primary-dark transition-colors\"
          >
            <PencilIcon className=\"h-5 w-5 mr-2\" /> Edit
          </button>
          <button
            onClick={handleDelete}
            className=\"flex items-center px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors\"
          >
            <TrashIcon className=\"h-5 w-5 mr-2\" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default SinglePostPage;
```

### `src/components/Skeleton.jsx`

```javascript
function Skeleton({ type }) {
  if (type === \'card\') {
    return (
      <div className=\"bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 animate-pulse border border-gray-200 dark:border-gray-700\">
        <div className=\"h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-4\"></div>
        <div className=\"flex justify-between items-center\">
          <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/3\"></div>
          <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/4\"></div>
        </div>
      </div>
    );
  }

  if (type === \'single\') {
    return (
      <div className=\"bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl mt-8 animate-pulse border border-gray-200 dark:border-gray-700\">
        <div className=\"h-10 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4\"></div>
        <div className=\"h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-6\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-2\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2\"></div>
        <div className=\"h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/5\"></div>
      </div>
    );
  }

  return null;
}

export default Skeleton;
```

### `src/components/PostFormModal.jsx`

```javascript
import { useState, useEffect } from \'react\';
import { createPortal } from \'react-dom\';
import * as api from \'../services/api\';
import { useNavigate } from \'react-router-dom\';

function PostFormModal({ isOpen, onClose, post }) {
  const [title, setTitle] = useState(\'\');
  const [content, setContent] = useState(\'\');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
    } else {
      setTitle(\'\');
      setContent(\'\');
    }
  }, [post, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (post) {
        await api.updatePost(post._id, { title, content });
      } else {
        await api.createPost({ title, content });
      }
      onClose();
      navigate(\'/\'); // Navigate to home to refresh posts
    } catch (err) {
      setError(err.response?.data?.message || \'Failed to save post\');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className=\"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4\">
      <div className=\"bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl p-6 transform transition-all duration-300 scale-100 opacity-100\">
        <h2 className=\"text-2xl font-bold text-primary-light dark:text-primary-dark mb-4\">
          {post ? \'Edit Post\' : \'Create New Post\'}
        </h2>
        {error && <p className=\"text-red-500 mb-4\">{error}</p>}
        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div>
            <label
              htmlFor=\"title\"
              className=\"block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1\"
            >
              Title
            </label>
            <input
              type=\"text\"
              id=\"title\"
              className=\"w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark\"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor=\"content\"
              className=\"block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1\"
            >
              Content
            </label>
            <textarea
              id=\"content\"
              rows=\"8\"
              className=\"w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark\"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            ></textarea>
          </div>
          <div className=\"flex justify-end space-x-3\">
            <button
              type=\"button\"
              onClick={onClose}
              className=\"px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors\"
            >
              Cancel
            </button>
            <button
              type=\"submit\"
              className=\"px-4 py-2 bg-primary-light text-white rounded-md hover:bg-primary-dark transition-colors\"
              disabled={loading}
            >
              {loading ? \'Saving...\' : \'Save Post\'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

export default PostFormModal;
```

## 6. Running the Frontend

To start your frontend application, navigate to the `mernyblog-frontend` directory and run:

```bash
npm run dev
```

This will typically start the development server at `http://localhost:5173`. Make sure your backend server is running as well.

