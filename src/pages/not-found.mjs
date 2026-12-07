// Page 404 bilingue (Netlify sert /404.html pour toute URL inconnue).
import { html } from "../lib/html.mjs";
import { asset } from "../lib/assets.mjs";
import { routes } from "../data/routes.mjs";

export function page() {
  const content = html`<section class="not-found">
    <div class="wrap wrap--narrow">
      <img src="${asset("img/emblem-128.webp")}" width="120" height="120" alt="" />
      <p class="eyebrow">Erreur 404</p>
      <h1>Cette page s'est perdue entre les mondes.</h1>
      <p class="lead">La page demandée n'existe pas ou a été déplacée.</p>
      <p class="muted" lang="en">This page could not be found. It may have been moved or no longer exists.</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="${routes.home.fr}">Retour à l'accueil</a>
        <a class="btn btn--ghost" href="${routes.home.en}" lang="en">English home page</a>
        <a class="btn btn--ghost" href="${routes.squadmaster.fr}">SquadMaster</a>
      </div>
    </div>
  </section>`;
  return {
    key: "404",
    lang: "fr",
    route: "/404",
    file: "404.html",
    noindex: true,
    title: "Page introuvable — Appsgard",
    description: "La page demandée n'existe pas ou a été déplacée.",
    content,
  };
}
