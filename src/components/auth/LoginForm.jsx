"use client";

import { useState, useRef } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";
import { AuthLayout } from "./AuthLayout";
import { AuthForm } from "./AuthForm";
import { GoogleAuthButton } from "./GoogleAuthButton";

export function LoginForm() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, loginWithGoogleIdToken } = useAuth();
  const router = useRouter();
  const rememberMeRef = useRef(true);

  const handleGoogleSuccess = async (response) => {
    if (!response.accessToken && !response.credential) {
      setError("Failed to get token from Google");
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginWithGoogleIdToken(response, rememberMeRef.current);

      if (res.success) {
        router.push("/Dashboard");
      } else {
        setError(res.message || "Google login failed");
      }
    } catch (err) {
      console.error("Google login error:", err);
      setError("Failed to sign in with Google");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError("Failed to sign in with Google");
  };

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError("");

    const { email, password, rememberMe } = formData;
    rememberMeRef.current = !!rememberMe;

    if (!email || !password) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    try {
      const result = await login(email, password, rememberMe);

      if (result.success) {
        router.push("/Dashboard");
      } else {
        setError(result.message || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        mode="login"
        onSubmit={handleSubmit}
        isLoading={isLoading}
        error={error}
        googleButton={
          <GoogleAuthButton
            mode="login"
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            loading={isLoading}
          />
        }
      />
    </AuthLayout>
  );
}
