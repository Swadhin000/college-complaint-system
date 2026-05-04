import { Envelope, Phone } from "@phosphor-icons/react";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "./ui/dialog";

const ALLOWED_ROLES = ["student", "staff"];

export default function ContactButton() {
  const { user } = useAuth();
  const role = user?.role;

  if (!ALLOWED_ROLES.includes(role)) {
    return null;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="secondary"
          size="sm"
          className="fixed left-5 bottom-5 z-50 rounded-full px-4 py-3 shadow-xl shadow-slate-950/40 border border-slate-700 text-slate-100 bg-slate-900/95 hover:bg-slate-800"
          data-testid="contact-us-button"
        >
          <Envelope size={16} weight="duotone" />
          Contact Us
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Contact Support</DialogTitle>
          <DialogDescription>
            Need help? Reach out to the CampusDesk support team.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <Envelope size={20} className="text-emerald-400 mt-1" />
            <div>
              <p className="text-sm text-slate-400">Email</p>
              <p className="text-sm font-medium text-slate-100">support@campusdesk.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4">
            <Phone size={20} className="text-sky-400 mt-1" />
            <div>
              <p className="text-sm text-slate-400">Phone</p>
              <p className="text-sm font-medium text-slate-100">+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <DialogClose asChild>
            <Button variant="ghost" size="sm">Close</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
