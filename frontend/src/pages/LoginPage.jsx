import { useState } from "react";
import { useAuth } from "../context/useAuth.js";
import AuthForm from "../components/AuthForm";

const LoginPage = () => {
  const { login } = useAuth();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      type={"login"}
      onSubmit={handleSubmit}
      error={error}
      loading={loading}
    />
  );
};

export default LoginPage;
