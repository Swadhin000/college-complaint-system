import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Eye, EyeSlash, ShieldStar, ArrowRight } from "@phosphor-icons/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import bgImage from "../assets/my-synergy.jpg";

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={location.state?.from?.pathname || "/dashboard"} replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (res.ok) toast.success("Welcome back!");
    else toast.error(res.error || "Login failed");
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      {/* Top-left logo */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
        <img
          src="/logo.jpg"
          alt="Synergy Logo"
          className="w-10 sm:w-12 md:w-14 object-contain opacity-80"
          style={{ backgroundColor: "transparent", mixBlendMode: "screen" }}
        />
        <span className="text-white text-lg sm:text-xl font-semibold">CampusDesk</span>
      </div>

      <div className="relative z-20 flex items-center justify-center p-6 sm:p-12 min-h-screen">
        <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-md rounded-md p-8">
          <div className="label-caps text-slate-200">Sign in</div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-2 text-white">Welcome back</h2>
          <p className="text-slate-300 text-sm mt-2">Use your college credentials to access the dashboard.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5" data-testid="login-form">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                data-testid="login-email-input"
                className="bg-slate-900 border-slate-800 focus-visible:ring-emerald-500/40 h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-200">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPw ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  data-testid="login-password-input"
                  className="bg-slate-900 border-slate-800 focus-visible:ring-emerald-500/40 h-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  data-testid="toggle-password"
                  aria-label="Toggle password"
                >
                  {showPw ? <EyeSlash size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={submitting}
              data-testid="login-submit-btn"
              className="w-full h-11 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium"
            >
              {submitting ? "Signing in…" : (<>Sign in <ArrowRight size={18} className="ml-1.5" /></>)}
            </Button>
          </form>

          <div className="mt-6 text-sm text-slate-200">
            New to CampusDesk?{" "}
            <Link to="/register" className="text-emerald-200 hover:text-emerald-300 font-medium" data-testid="goto-register">
              Create an account
            </Link>
          </div>

          
        </div>
      </div>
    </div>
  );
}
