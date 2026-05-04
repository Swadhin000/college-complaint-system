import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowRight, ShieldStar } from "@phosphor-icons/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { PasswordInput } from "../components/ui/password-input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import bgImage from "../assets/my-synergy.jpg";

export default function RegisterPage() {
  const { user, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setSubmitting(true);
    const res = await register(form);
    setSubmitting(false);
    if (res.ok) toast.success("Account created!");
    else toast.error(res.error || "Registration failed");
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

      <div className="relative z-20 flex items-center justify-center p-6 sm:p-12 min-h-screen">
        <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-md rounded-md p-8">
          <div className="label-caps">Create account</div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-2 text-white">Get started</h2>
          <p className="text-slate-300 text-sm mt-2">Register as a student or staff member.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5" data-testid="register-form">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-200">Full Name</Label>
              <Input id="name" required value={form.name} onChange={update("name")}
                data-testid="register-name-input"
                className="bg-slate-900 border-slate-800 h-11" placeholder="Jane Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">Email</Label>
              <Input id="email" type="email" required value={form.email} onChange={update("email")}
                data-testid="register-email-input"
                className="bg-slate-900 border-slate-800 h-11" placeholder="jane@college.edu" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-200">Password</Label>
              <PasswordInput id="password" required minLength={6} value={form.password}
                onChange={update("password")}
                data-testid="register-password-input"
                className="bg-slate-900 border-slate-800 h-11" placeholder="At least 6 characters" />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-200">Role</Label>
              <Select value={form.role} onValueChange={(v) => setForm((f) => ({ ...f, role: v }))}>
                <SelectTrigger className="bg-slate-900 border-slate-800 h-11" data-testid="register-role-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800">
                  <SelectItem value="student">Student</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" disabled={submitting}
              data-testid="register-submit-btn"
              className="w-full h-11 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium">
              {submitting ? "Creating account…" : (<>Create account <ArrowRight size={18} className="ml-1.5" /></>)}
            </Button>
          </form>

          <div className="mt-6 text-sm text-slate-200">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-200 hover:text-emerald-300 font-medium" data-testid="goto-login">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
