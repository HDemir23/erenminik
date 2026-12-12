"use client";
import { useState } from "react";

const strengths = [
  {
    title: "Hızlı Müdahale",
    text: "Uzaktan ve yerinde destek seçenekleriyle sorunlara hızla müdahale ediyor, kesintilerin iş süreçlerinize etkisini en aza indirmeyi hedefliyoruz.",
  },
  {
    title: "Sertifikalı Uzmanlar",
    text: "Sertifikalı ve deneyimli mühendis kadromuz, ihtiyaç analizi ve çözüm mimarisinden kurulum ve desteğe kadar her aşamada yanınızda.",
  },
  {
    title: "Proaktif Güvenlik",
    text: "Düzenli kontroller ve sistem takibiyle riskleri erken tespit ediyor, sorunlar iş süreçlerinizi etkilemeden önlem alıyoruz.",
  },
  {
    title: "Anahtar Teslim Proje",
    text: "Tasarımdan tedariğe, kurulumdan bakıma kadar tüm süreci tek noktadan yönetiyor, kurumunuza özel çözümler geliştiriyoruz.",
  },
  {
    title: "Şeffaf Raporlama",
    text: "Ağ durumu, güvenlik olayları ve sistem sağlığı hakkında düzenli raporlar sunuyor; hizmet kapsamını ve maliyetleri açık biçimde paylaşıyoruz.",
  },
  {
    title: "Yerli ve Yerel Hizmet",
    text: "Ankara merkezli ekibimizle yüz yüze iletişim, yerinde destek ve kurumunuzun ihtiyaçlarına uygun yerel çözümler sunuyoruz.",
  },
];

export default function WhyErnData() {
  const [current, setCurrent] = useState(0);
  const strength = strengths[current];
  return (
    <>
      <div
        className="tf_swiper-wrapper tf_rel tf_w tf_h tf_textc"
        aria-live="polite"
      >
        <div className="post tf_swiper-slide">
          <div
            className="testimonial-item"
            style={{ marginLeft: "50px", marginRight: "50px" }}
          >
            <div className="testimonial-content">
              <h3 className="testimonial-title">{strength.title}</h3>
              <div className="testimonial-entry-content">
                <p>{strength.text}</p>
              </div>
              <div className="testimonial-author">
                <div className="person-name">ERN Data</div>
                <span className="person-position">
                  Kurumsal BT Çözüm Ortağınız
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="local-slider-controls">
        {strengths.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={item.title}
            aria-current={index === current ? "true" : "false"}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </>
  );
}
