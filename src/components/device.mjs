// Maquette illustrative (stylisée) de l'application LeBanc — données fictives.
import { html } from "../lib/html.mjs";
import { t } from "../lib/i18n.mjs";
import { lebancLogo } from "./marks.mjs";

export function deviceMockup(lang) {
  const L = (fr, en) => (lang === "fr" ? fr : en);
  return html`<figure class="device reveal reveal--d2" aria-label="${t({ fr: "Aperçu illustratif de l'application LeBanc", en: "Illustrative preview of the LeBanc app" }, lang)}">
    <div class="device__screen" aria-hidden="true">
      <div class="device__bar">${lebancLogo({ width: 92 })}<span>⋯</span></div>
      <div class="device__card device__card--accent">
        <p class="device__label">${L("Prochain match", "Next match")}</p>
        <p class="device__title">${L("Seniors A · Domicile", "Seniors A · Home")}</p>
        <p>${L("Samedi · 15:00 · Stade municipal", "Saturday · 3:00 PM · Town stadium")}</p>
      </div>
      <div class="device__card">
        <p class="device__label">${L("Disponibilités", "Availability")}</p>
        <div class="device__dots"><span>TH</span><span>MA</span><span>LU</span><span>JÉ</span><span class="is-out">SO</span><span class="is-out">RB</span></div>
      </div>
      <div class="device__card">
        <p class="device__label">${L("Covoiturage", "Carpool")}</p>
        <p class="device__title">${L("2 voitures · 6 places", "2 cars · 6 seats")}</p>
      </div>
      <p class="device__note">${L("Aperçu illustratif", "Illustrative preview")}</p>
    </div>
  </figure>`;
}
