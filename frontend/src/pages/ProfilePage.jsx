import { useAuth } from "../context/AuthContext";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { ShieldStar, GraduationCap, Envelope, Calendar, IdentificationBadge } from "@phosphor-icons/react";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;
  const initials = user.name.split(" ").map(s => s[0]).slice(0, 2).join("").toUpperCase();

  const Item = ({ Icon, label, value, testid }) => (
    <div className="flex items-start gap-3 py-3 border-b border-slate-800 last:border-0" data-testid={testid}>
      <div className="w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
        <Icon size={16} weight="duotone" />
      </div>
      <div className="min-w-0">
        <div className="label-caps">{label}</div>
        <div className="text-sm text-slate-100 mt-1 break-all">{value}</div>
      </div>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto" data-testid="profile-page">
      <div className="label-caps">Profile</div>
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-2">Your account</h1>
      <p className="text-slate-400 text-sm mt-2">Account details associated with your CampusDesk login.</p>

      <div className="mt-8 panel p-6 md:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-slate-800">
          <Avatar className="w-20 h-20 border border-slate-700">
            <AvatarFallback className="bg-emerald-500/10 text-emerald-400 text-2xl font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-display text-2xl font-semibold">{user.name}</div>
            <div className="text-slate-400 text-sm">{user.email}</div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300">
              {user.role === "student" ? <GraduationCap size={14} weight="duotone" /> : <ShieldStar size={14} weight="duotone" />}
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </div>
          </div>
        </div>

        <div className="mt-2">
          <Item Icon={Envelope} label="Email" value={user.email} testid="profile-email" />
          <Item Icon={IdentificationBadge} label="User ID" value={user.id} testid="profile-id" />
          <Item Icon={ShieldStar} label="Role" value={user.role} testid="profile-role" />
          <Item Icon={Calendar} label="Member since" value={new Date(user.created_at).toLocaleString()} testid="profile-created" />
        </div>
      </div>
    </div>
  );
}
