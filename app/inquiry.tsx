"use client";

import type { FormEvent } from "react";
import { contactEmail } from "./site";

export function Inquiry() {
  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const projectField = form.querySelector("textarea")!;
    const project = projectField.value.trim();

    if (!project) {
      projectField.setCustomValidity("Describe what you are working on.");
      projectField.reportValidity();
      return;
    }

    const subject = encodeURIComponent("Project inquiry for Helion");
    const body = encodeURIComponent(`Hello Helion,\n\n${project}\n\n${name}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <details className="inquiry">
      <summary className="button gradient-button">Start a project</summary>
      <form onSubmit={openEmail} aria-describedby="inquiry-help">
        <label htmlFor="inquiry-name">Your name</label>
        <input
          id="inquiry-name"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          pattern={String.raw`.*\S.*`}
        />
        <label htmlFor="inquiry-project">What are you working on?</label>
        <textarea
          id="inquiry-project"
          name="project"
          required
          rows={4}
          maxLength={1500}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
        <p id="inquiry-help">This opens a draft in your email app.</p>
        <button className="button gradient-button" type="submit">
          Open email draft
        </button>
      </form>
    </details>
  );
}
