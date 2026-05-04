import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, formatApiError } from "../lib/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner";
import { PaperPlaneTilt } from "@phosphor-icons/react";

const CATEGORIES = ["IT", "Hostel", "Academic", "Library", "Mess", "Transport"];

export default function SubmitComplaintPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "IT" });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.title.length < 3) return toast.error("Title is too short");
    if (form.description.length < 5) return toast.error("Description is too short");
    setSubmitting(true);
    try {
      await api.post("/complaints", form);
      toast.success("Complaint submitted successfully");
      navigate("/complaints");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto" data-testid="submit-page">
      <div className="label-caps">New submission</div>
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight mt-2">File a complaint</h1>
      <p className="text-slate-400 text-sm mt-2">
        Describe the issue clearly. Staff will be notified and review it shortly.
      </p>

      <form onSubmit={onSubmit} className="mt-8 panel p-6 md:p-8 space-y-6" data-testid="submit-complaint-form">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-slate-300">Title</Label>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Wi-Fi outage in Block C"
            data-testid="complaint-title-input"
            className="bg-slate-950 border-slate-800 h-11"
            required
          />
        </div>

        <div className="space-y-2">
          <Label className="text-slate-300">Category</Label>
          <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
            <SelectTrigger className="bg-slate-950 border-slate-800 h-11" data-testid="complaint-category-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-800">
              {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="desc" className="text-slate-300">Description</Label>
          <Textarea
            id="desc"
            rows={6}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Provide details: what happened, when, location, any reference IDs…"
            data-testid="complaint-description-input"
            className="bg-slate-950 border-slate-800 resize-none"
            required
          />
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button type="button" onClick={() => navigate(-1)} className="text-sm text-slate-400 hover:text-slate-200" data-testid="cancel-submit">
            Cancel
          </button>
          <Button type="submit" disabled={submitting} data-testid="submit-complaint-btn"
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium">
            <PaperPlaneTilt size={18} className="mr-1.5" />
            {submitting ? "Submitting…" : "Submit complaint"}
          </Button>
        </div>
      </form>
    </div>
  );
}
