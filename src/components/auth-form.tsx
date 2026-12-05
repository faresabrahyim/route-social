"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/endpoints";
import { saveToken } from "@/lib/api/client";
import { LoaderCircle, MessageCircle } from "lucide-react";

type AuthFormState = {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  dateOfBirth: string;
  gender: string;
};

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [form, setForm] = useState<AuthFormState>({
    name: "",
    email: "",
    password: "",
    rePassword: "",
    dateOfBirth: "",
    gender: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (key: keyof AuthFormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (mode === "register" && form.password !== form.rePassword) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    setBusy(true);
    try {
      const result: any =
        mode === "login"
          ? await authApi.signin({
              email: form.email,
              password: form.password,
            })
          : await authApi.signup({
              name: form.name,
              email: form.email,
              password: form.password,
              rePassword: form.rePassword,
              dateOfBirth: form.dateOfBirth,
              gender: form.gender,
            });

      const token = result?.data?.token || result?.token;
      if (token) saveToken(token);
      else throw new Error("لم يرجع السيرفر Token صالحًا. راجع بيانات الطلب في توثيق Route Posts.");

      router.replace("/home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      <section
        className="hidden lg:flex flex-col justify-between p-14 text-white"
        style={{
          background:
            "radial-gradient(circle at 15% 20%,#3b82f6,transparent 35%),linear-gradient(145deg,#101d38,#173b78)",
        }}
      >
        <div className="flex items-center gap-3 text-xl font-bold">
          <span className="rounded-xl bg-white/15 p-3"><MessageCircle /></span>
          Route Social
        </div>
        <div>
          <p className="text-blue-200 font-semibold mb-4">YOUR COMMUNITY, YOUR SPACE</p>
          <h1 className="text-5xl font-bold leading-tight max-w-lg">
            Connect with people who make every day better.
          </h1>
          <p className="text-blue-100 mt-6 max-w-md leading-7">
            Share moments, join conversations, and stay close to your community.
          </p>
        </div>
        <p className="text-sm text-blue-200">Powered by Route Posts API</p>
      </section>

      <section className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="lg:hidden text-xl font-bold mb-12 flex items-center gap-2">
            <MessageCircle className="text-blue-600" /> Route Social
          </div>
          <p className="text-sm font-semibold text-blue-600 mb-3">
            WELCOME {mode === "login" ? "BACK" : "ABOARD"}
          </p>
          <h2 className="text-3xl font-bold">
            {mode === "login" ? "Sign in to your account" : "Create your account"}
          </h2>
          <p className="muted mt-2 mb-8">
            {mode === "login" ? "Continue your social journey." : "Join the conversation today."}
          </p>

          {mode === "register" && (
            <>
              <label className="block mb-4 text-sm font-semibold">
                Full name
                <input
                  className="field mt-2"
                  required
                  value={form.name}
                  onChange={(e) => change("name", e.target.value)}
                  placeholder="Your name"
                />
              </label>

              <label className="block mb-4 text-sm font-semibold">
                Date of birth
                <input
                  className="field mt-2"
                  type="date"
                  required
                  value={form.dateOfBirth}
                  onChange={(e) => change("dateOfBirth", e.target.value)}
                />
              </label>

              <label className="block mb-4 text-sm font-semibold">
                Gender
                <select
                  className="field mt-2"
                  required
                  value={form.gender}
                  onChange={(e) => change("gender", e.target.value)}
                >
                  <option value="" disabled>Select your gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </label>
            </>
          )}

          <label className="block mb-4 text-sm font-semibold">
            Email address
            <input
              className="field mt-2"
              type="email"
              required
              value={form.email}
              onChange={(e) => change("email", e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label className="block mb-4 text-sm font-semibold">
            Password
            <input
              className="field mt-2"
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => change("password", e.target.value)}
              placeholder="Enter password"
            />
          </label>

          {mode === "register" && (
            <label className="block mb-5 text-sm font-semibold">
              Confirm password
              <input
                className="field mt-2"
                type="password"
                required
                value={form.rePassword}
                onChange={(e) => change("rePassword", e.target.value)}
                placeholder="Repeat password"
              />
            </label>
          )}

          {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg mb-4">{error}</p>}

          <button className="btn btn-primary w-full py-3" disabled={busy}>
            {busy && <LoaderCircle className="animate-spin" size={18} />}
            {mode === "login" ? "Sign in" : "Create account"}
          </button>

          <p className="text-sm text-center muted mt-6">
            {mode === "login" ? "New to Route Social?" : "Already have an account?"}{" "}
            <a className="text-blue-600 font-semibold" href={mode === "login" ? "/register" : "/login"}>
              {mode === "login" ? "Create account" : "Sign in"}
            </a>
          </p>
        </form>
      </section>
    </div>
  );
}
