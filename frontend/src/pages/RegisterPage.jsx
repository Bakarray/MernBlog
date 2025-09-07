import { useState } from "react";
import { useAuth } from "../context/useAuth.js";
import AuthForm from "../components/AuthForm";

const RegisterPage = () => {
  const { register } = useAuth();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (username, email, password) => {
    setLoading(true);
    setError(null);
    try {
      await register(username, email, password);
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthForm
      type={"register"}
      onSubmit={handleSubmit}
      error={error}
      loading={loading}
    />
  );
};

export default RegisterPage;
