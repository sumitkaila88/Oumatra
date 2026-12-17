"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site";

const fields = [
  ["name", "Name"],
  ["email", "Email"],
  ["business", "Business type"],
  ["plan", "Plan from the builder"],
  ["needs", "Technology requirements"],
  ["budget", "Preferred monthly budget"],
  [
    "likelihood",
    "Likelihood of subscribing",
    ["Very likely", "Likely", "Unsure", "Unlikely", "Very unlikely"],
  ],
  [
    "concern",
    "Biggest concern",
    [
      "Ownership",
      "Long-term costs",
      "Quality",
      "Cancellation",
      "Security",
      "Support",
      "Vendor dependency",
      "Other",
    ],
  ],
  ["feedback", "Additional feedback"],
] as const;

export function Feedback({ draft }: { draft: { business: string; plan: string } }) {
  const [message, setMessage] = useState("");
  function exportDraft(form: HTMLFormElement) {
    const data = new FormData(form);
    const answers = fields.flatMap(([key, label]) => {
      const value = String(data.get(key) || "").trim();
      return value ? [label + " — " + value] : [];
    });
    if (!answers.length) {
      setMessage("Add a response before downloading your draft.");
      return;
    }
    const file = new Blob(["OUMATRA · Technology subscriptions\n\n", answers.join("\n\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "oumatra-feedback.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Check your downloads for oumatra-feedback.txt. Nothing was sent to OUMATRA.");
  }
  return (
    <section id="feedback" className="tint" tabIndex={-1}>
      <div className="wrap pair">
        <div>
          <p className="kicker">Concept feedback</p>
          <h2>Would you subscribe to your technology?</h2>
          <p>
            All fields are optional. This form does not send or store your answers. Download a copy before
            leaving the page. Avoid sensitive information.
          </p>
          <p>
            To share your draft, attach it yourself in an email to{" "}
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
          </p>
        </div>
        <form
          method="dialog"
          autoComplete="off"
          onSubmit={(event) => {
            event.preventDefault();
            exportDraft(event.currentTarget);
          }}
        >
          {fields.map(([key, label, choices]) => (
            <label key={key}>
              {label}
              {choices ? (
                <select name={key}>
                  <option value="">Select an option</option>
                  {choices.map((choice) => (
                    <option key={choice}>{choice}</option>
                  ))}
                </select>
              ) : ["plan", "needs", "feedback"].includes(key) ? (
                <textarea
                  rows={3}
                  name={key}
                  readOnly={key === "plan"}
                  value={key === "plan" ? draft.plan : undefined}
                  placeholder={key === "plan" ? "Optional · use the builder to attach a plan" : undefined}
                />
              ) : (
                <input
                  name={key}
                  defaultValue={key === "business" ? draft.business : undefined}
                  type={key === "email" ? "email" : "text"}
                />
              )}
            </label>
          ))}
          <button className="cta" type="submit">
            Download feedback draft ↓
          </button>
          <p role="status">{message}</p>
        </form>
      </div>
    </section>
  );
}
