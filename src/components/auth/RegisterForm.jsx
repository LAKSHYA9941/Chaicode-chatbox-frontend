"use client";

import { useRef, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";
import { AuthLayout } from "./AuthLayout";
import { AuthForm } from "./AuthForm";
import { GoogleAuthButton } from "./GoogleAuthButton";

export function RegisterForm() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register, loginWithGoogleIdToken } = useAuth();
  const router = useRouter();
  const rememberMeRef = useRef(true);

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse.credential) {
      setError("Failed to get credential from Google");
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginWithGoogleIdToken(
        credentialResponse.credential,
        rememberMeRef.current
      );

      if (res.success) {
        router.push("/Dashboard");
      } else {
        setError(res.message || "Google sign-in failed");
      }
    } catch (err) {
      console.error("Google sign-in error:", err);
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

    const { username, email, password, firstname, lastname, rememberMe } = formData;
    rememberMeRef.current = !!rememberMe;

    if (!username || !email || !password || !firstname || !lastname) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    try {
      const result = await register(username, email, password, firstname, lastname, rememberMe);

      if (result.success) {
        if (rememberMe && result.message.includes("logged in")) {
          router.push("/Dashboard");
        } else {
          router.push("/Login");
        }
      } else {
        setError(result.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <AuthForm
        mode="register"
        onSubmit={handleSubmit}
        isLoading={isLoading}
        error={error}
        googleButton={
          <GoogleAuthButton
            mode="register"
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            loading={isLoading}
          />
        }
      />
    </AuthLayout>
  );
}
