"use client";
import { useActionState } from "react";
import { send } from "@/app/send";
export default function Form() {
  const [message, action, pending] = useActionState(send, "");
  return (
    <form className="my-8" action={action}>
      <label>
        Name
        <input
          required
          name="name"
          autoComplete="name"
          minLength={2}
          maxLength={80}
        />
      </label>
      <label>
        Email
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
        />
      </label>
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
          rows={5}
        />
      </label>
      <button className="pill primary" disabled={pending}>
        {pending ? "Sending…" : "Send message ↗"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
