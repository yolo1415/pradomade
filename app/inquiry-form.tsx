"use client";

import { type FormEvent, useEffect, useState } from "react";
import { programs } from "./programs";

const inquiryTypes = {
  program: { title: "Program inquiry", hint: "Include your audience, location, and any dates you have in mind." },
  custom: { title: "Custom order inquiry", hint: "Include the item, personalization, quantity, and when you need it." },
};
const email = "hola@pradomade.com";

export default function InquiryForm() {
  const [type, setType] = useState<keyof typeof inquiryTypes>("program");
  const [programId, setProgramId] = useState("");
  const [draftOpened, setDraftOpened] = useState(false);

  useEffect(() => {
    function selectInquiryFromLink() {
      const hash = window.location.hash;
      if (hash === "#custom-inquiry") setType("custom");
      const program = programs.find(({ id }) => hash === `#inquiry-${id}`);
      if (program) {
        setType("program");
        setProgramId(program.id);
      }
      setDraftOpened(false);
    }
    selectInquiryFromLink();
    window.addEventListener("hashchange", selectInquiryFromLink);
    return () => window.removeEventListener("hashchange", selectInquiryFromLink);
  }, []);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const details = String(data.get("details")).trim();
    const groupSize = data.get("group-size");
    const program = type === "program" ? programs.find(({ id }) => id === programId) : undefined;
    const header = [`Name: ${name}`];
    if (program) header.push(`Program: ${program.name}`);
    if (groupSize !== null) header.push(`Seats: ${groupSize}`);
    const body = [...header, "", details].join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(program ? `${inquiryTypes[type].title} — ${program.name}` : inquiryTypes[type].title)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }

  return (
    <section className="home-inquiry" aria-labelledby="inquiry-title">
      {programs.map(({ id }) => <span key={id} id={`inquiry-${id}`} className="inquiry-anchor" />)}
      <span id="custom-inquiry" className="inquiry-anchor" />
      <div className="inquiry-layout">
        <div>
          <h2 id="inquiry-title">Tell me what you have in mind</h2>
          <p>Start an email with the details below, or write to <a href={`mailto:${email}`}>{email}</a>.</p>
        </div>
        <form className="inquiry-form" onSubmit={openDraft} onChange={() => setDraftOpened(false)}>
          <label>
            What are you interested in?
            <select value={type} onChange={(event) => setType(event.target.value as keyof typeof inquiryTypes)}>
              <option value="program">Booking a program</option>
              <option value="custom">Requesting a custom order</option>
            </select>
          </label>
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          {type === "program" && (
            <>
              <label>
                Program
                <select value={programId} onChange={(event) => setProgramId(event.target.value)}>
                  <option value="">Help me choose a program</option>
                  {programs.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
              </label>
              <label>
                Number of seats (minimum 15)
                <input name="group-size" type="number" min={15} step={1} required />
              </label>
            </>
          )}
          <label>
            Tell me about your request
            <textarea name="details" aria-describedby="inquiry-hint" rows={5} required maxLength={1000} />
          </label>
          <p id="inquiry-hint">{inquiryTypes[type].hint}</p>
          <button className="primary-link" type="submit">Open email draft</button>
          {draftOpened && <p role="status">Finish sending from your email app. If it didn’t open, you can email {email} directly.</p>}
        </form>
      </div>
    </section>
  );
}
