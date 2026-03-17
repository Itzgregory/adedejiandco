import { Button } from "../ui/Button";

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface ContactFormProps {
  form: FormState;
  status: "idle" | "sending" | "sent" | "error";
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onReset?: () => void;
}

export function ContactForm({ 
  form, 
  status, 
  onChange, 
  onSubmit,
  onReset 
}: ContactFormProps) {
  
  if (status === "sent") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <p className="font-serif text-xl text-primary mb-2">Thank you</p>
        <p className="text-muted-foreground text-sm">
          We've received your message and will be in touch within one business day.
        </p>
        {onReset && (
          <button
            onClick={onReset}
            className="mt-4 text-sm text-primary hover:underline"
          >
            Send another message
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Full Name *
          </label>
          <input
            name="name"
            type="text"
            required
            value={form.name}
            onChange={onChange}
            placeholder="Your full name"
            disabled={status === "sending"}
            className="w-full border border-input rounded-md px-3 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Email Address *
          </label>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={onChange}
            placeholder="you@example.com"
            disabled={status === "sending"}
            className="w-full border border-input rounded-md px-3 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={onChange}
            placeholder="(234) 800-000-0000"
            disabled={status === "sending"}
            className="w-full border border-input rounded-md px-3 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Practice Area
          </label>
          <select
            name="subject"
            value={form.subject}
            onChange={onChange}
            disabled={status === "sending"}
            className="w-full border border-input rounded-md px-3 py-2.5 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">Select a practice area</option>
            <option>Corporate Law</option>
            <option>Mergers &amp; Acquisitions</option>
            <option>Commercial Litigation</option>
            <option>Family Law</option>
            <option>Education Law</option>
            <option>Real Estate Law</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">
          Message *
        </label>
        <textarea
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={onChange}
          placeholder="Briefly describe your legal matter…"
          disabled={status === "sending"}
          className="w-full border border-input rounded-md px-3 py-2.5 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition resize-none disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      <p className="text-xs text-muted-foreground">
        All enquiries are treated in strict confidence and protected by
        attorney-client privilege.
      </p>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={status === "sending"}
        className="w-full"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}