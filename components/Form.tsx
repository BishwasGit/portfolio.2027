"use client";
import { useActionState, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { send } from "@/app/send";
import { profile } from "@/content/profile";
export default function Form({ delivery }: { delivery: boolean }) {
  const [draft, setDraft] = useState(false);
  const [message, action, pending] = useActionState(send, "");
  return (
    <form
      className="glass-form"
      action={action}
      aria-label="Contact Bishwas"
      onSubmit={(e) => {
        if (delivery) return;
        e.preventDefault();
        const fields = new FormData(e.currentTarget);
        if (fields.get("website")) return;
        const query = new URLSearchParams({
          subject: "Portfolio enquiry from " + fields.get("name"),
          body:
            fields.get("message") +
            "\n\n" +
            fields.get("name") +
            "\n" +
            fields.get("email"),
        });
        setDraft(true);
        window.location.href =
          "mailto:" +
          profile.email +
          "?" +
          query.toString().replaceAll("+", "%20");
      }}
    >
      <div className="form-title">
        Send a message <Send aria-hidden="true" />
      </div>
      <div className="field-row">
        <label>
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            placeholder="Name"
          />
        </label>
        <label>
          Email address
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <input
        hidden
        tabIndex={-1}
        name="website"
        autoComplete="off"
        aria-label="Leave blank"
        style={{ display: "none" }}
      />
      <label>
        Message
        <textarea
          required
          name="message"
          minLength={10}
          maxLength={3000}
          rows={4}
          placeholder="What would you like to work on?"
        />
      </label>
      <div className="form-bottom">
        <button className="pill primary" disabled={pending}>
          {pending ? "Sending…" : delivery ? "Send message" : "Open email app"}{" "}
          <ArrowUpRight />
        </button>
        <span role="status">
          {message ||
            (!delivery &&
              (draft
                ? "Send the draft in your email app. If it didn’t open, use my email link."
                : "Review and send the draft in your email app."))}
        </span>
      </div>
    </form>
  );
}
