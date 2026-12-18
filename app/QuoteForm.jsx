"use client";

import { Icon } from "./ui";

export default function QuoteForm({ email, copy }) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent(copy.subject)}`;

  function prepareEmail(event) {
    event.preventDefault();
    const { yer, mesaj } = event.currentTarget.elements;
    const body = `${copy.intro}\n\n${copy.location}: ${yer.value}\n\n${mesaj.value.trim()}`;
    window.location.href = `${mailto}&body=${encodeURIComponent(body.trim())}`;
  }

  return (
    <form action={mailto} method="post" encType="text/plain" onSubmit={prepareEmail}>
      <label htmlFor="yer">{copy.location}</label>
      <select id="yer" name="yer">
        {copy.locations.map(location => <option key={location}>{location}</option>)}
      </select>
      <label htmlFor="mesaj">{copy.details}</label>
      <textarea id="mesaj" name="mesaj" rows={3} maxLength={500} placeholder={copy.placeholder} />
      <p>{copy.hint}</p>
      <button className="button" type="submit">{copy.submit} <Icon name="arrow-up-right" /></button>
    </form>
  );
}
