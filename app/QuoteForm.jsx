"use client";

import { Icon } from "./ui";

export default function QuoteForm({ email }) {
  const subject = encodeURIComponent("Kamera sistemi teklif talebi");
  const mailto = `mailto:${email}?subject=${subject}`;

  function prepareEmail(event) {
    event.preventDefault();
    const { yer, mesaj } = event.currentTarget.elements;
    const body = `Merhaba,\n\n${yer.value} için kamera sistemi teklifi almak istiyorum.\n\n${mesaj.value.trim()}`;
    window.location.href = `${mailto}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form action={mailto} method="post" encType="text/plain" onSubmit={prepareEmail}>
      <label htmlFor="yer">Kurulum yeri</label>
      <select id="yer" name="yer">
        <option>Ev</option>
        <option>Apartman veya site</option>
        <option>Ofis veya mağaza</option>
        <option>Depo veya fabrika</option>
        <option>Diğer</option>
      </select>
      <label htmlFor="mesaj">Proje detayları (isteğe bağlı)</label>
      <textarea id="mesaj" name="mesaj" rows={3} maxLength={500} placeholder="İlçe, kamera sayısı veya özel ihtiyaçlarınız" />
      <p>Talebiniz e-posta uygulamanızda açılır. Göndermeden önce düzenleyebilirsiniz.</p>
      <button className="button" type="submit">E-posta Hazırla <Icon name="arrow-up-right" /></button>
    </form>
  );
}
