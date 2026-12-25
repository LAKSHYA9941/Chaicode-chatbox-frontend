/**
 * AuthForm - Sign in / sign up form.
 * Quiet flat sheet: left-aligned heading, underlined fields, one green action.
 */
"use client";
import React, { useState } from "react";
import { Button } from "../ui/Button";
import { FloatingInput } from "../ui/FloatingInput";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";

export const AuthForm = ({
  mode = "login",
  onSubmit,
  isLoading = false,
  error = null,
  className,
  googleButton = null,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    firstname: "",
    lastname: "",
  });
  const [errors, setErrors] = useState({});

  const isLogin = mode === "login";

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!isLogin) {
      if (!formData.username) newErrors.username = "Username is required";
      if (!formData.firstname) newErrors.firstname = "First name is required";
      if (!formData.lastname) newErrors.lastname = "Last name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit({ ...formData, rememberMe });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className={className}>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">
        {isLogin ? "Sign in" : "Create account"}
      </p>
      <h1 className="mt-3 font-display text-3xl font-normal tracking-tight text-ink">
        {isLogin ? "Welcome back" : "Join the study room"}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {isLogin
          ? "Enter your credentials to continue."
          : "Fill in your details to create your account."}
      </p>

      <form onSubmit={handleSubmit} className="mt-9 space-y-6">
        {!isLogin && (
          <>
            <FloatingInput
              label="Username"
              type="text"
              value={formData.username}
              onChange={(e) => handleInputChange("username", e.target.value)}
              error={errors.username}
              autoComplete="username"
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <FloatingInput
                label="First Name"
                type="text"
                value={formData.firstname}
                onChange={(e) => handleInputChange("firstname", e.target.value)}
                error={errors.firstname}
                autoComplete="given-name"
              />
              <FloatingInput
                label="Last Name"
                type="text"
                value={formData.lastname}
                onChange={(e) => handleInputChange("lastname", e.target.value)}
                error={errors.lastname}
                autoComplete="family-name"
              />
            </div>
          </>
        )}

        <FloatingInput
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        <div className="relative">
          <FloatingInput
            label="Password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            error={errors.password}
            autoComplete={isLogin ? "current-password" : "new-password"}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-0 top-5 h-9 w-9 text-ink-faint hover:text-ink"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>

        <div className="flex flex-col gap-3 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Checkbox
              id="remember-me"
              checked={rememberMe}
              onCheckedChange={setRememberMe}
            />
            <Label
              htmlFor="remember-me"
              className="font-normal tracking-wide text-ink-muted"
            >
              Remember me for 30 days
            </Label>
          </div>

          {isLogin && (
            <a
              href="#"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-soft transition-colors hover:text-ink"
            >
              Forgot password?
            </a>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="border-l-2 border-destructive bg-destructive/[0.08] px-4 py-3 text-sm text-ink"
          >
            {error}
          </div>
        )}

        <Button
          type="submit"
          className="h-12 w-full text-sm font-medium"
          disabled={isLoading}
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading
            ? isLogin
              ? "Signing in..."
              : "Creating account..."
            : isLogin
            ? "Sign In"
            : "Create Account"}
        </Button>

        {googleButton && (
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-rule" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                or
              </span>
              <span className="h-px flex-1 bg-rule" />
            </div>
            {googleButton}
          </div>
        )}

        <p className="text-center text-sm text-ink-muted">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <Button
            type="button"
            variant="link"
            className="h-auto p-0 text-accent-soft hover:text-ink"
            onClick={() => (window.location.href = isLogin ? "/Register" : "/Login")}
          >
            {isLogin ? "Sign up" : "Sign in"}
          </Button>
        </p>
      </form>
    </div>
  );
};
