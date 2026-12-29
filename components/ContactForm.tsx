"use client";
import { useState } from "react";
import { BtnFace } from "./Btn";
import { contactEmail, solutions } from "@/lib/content";

// shortcut: opens the visitor's email app, so nothing is stored here. Swap for a server route once there is an inbox to send to.
export function ContactForm() {
  const [opened, setOpened] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = [`Name: ${get("name")}`, `Organisation: ${get("organisation")}`, `Email: ${get("email")}`, `Location: ${get("location")}`, `Needs: ${f.getAll("needs").join(", ") || "Not sure yet"}`, "", get("message")].join("\n");
    location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Project enquiry: ${get("organisation") || get("name")}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Organisation<input name="organisation" autoComplete="organization" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" spellCheck={false} required /></label>
      <label>Where is the site?<input name="location" placeholder="Town and country…" /></label>
      <fieldset><legend>What do you need?</legend><div className="picks">{solutions.map((s) => <label key={s.id}><input type="checkbox" name="needs" value={s.name} /><span>{s.name}</span></label>)}</div></fieldset>
      <label className="wide">What has to stay on?<textarea name="message" rows={4} placeholder="Equipment, hours, current supply…" required /></label>
      <div className="wide form-end">
        <button className="btn btn-ink" type="submit"><BtnFace>Write the email</BtnFace></button>
        <p className="soft" aria-live="polite">{opened ? `Your email app should be open with the details filled in. Send it from there, or write to ${contactEmail}.` : "This opens your email app with the details filled in. Nothing is stored on this site."}</p>
      </div>
    </form>
  );
}
