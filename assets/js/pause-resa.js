/* AINTERCOM · Pause des réservations
   ════════════════════════════════════════════════════════════════
   Tout le parc est mobilisé sur un projet de 5 mois (déc. 2026 → avril 2027).
   Quand ACTIVE vaut true :
     - accueil : fenêtre à la première visite de la session, formulaire de
       devis remplacé par un message, bouton PDF du simulateur bloqué,
       boutons "Réserver" et liens #contact qui ouvrent la fenêtre ;
     - sous-pages (villes, insights) : bandeau sous le menu.
   POUR ROUVRIR LES RÉSERVATIONS : passer ACTIVE à false. Rien d'autre à toucher.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const ACTIVE = true;
  const REOUVERTURE = 'mai 2027';
  const FIN_MISSION = 'fin avril 2027';

  if (!ACTIVE) return;

  const BASE = 'https://aintercom.fr';
  const IG = 'https://www.instagram.com/aintercom.fr';
  const isHome = !!document.getElementById('devis-form') || !!document.getElementById('contact');

  const CSS = `
.rp-overlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(7,7,15,0.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .22s}
.rp-overlay.rp-open{opacity:1}
.rp-modal{position:relative;max-width:520px;width:100%;max-height:calc(100vh - 40px);overflow:auto;background:#fff;border-radius:18px;padding:34px 32px 28px;box-shadow:0 30px 80px rgba(7,7,15,0.35);transform:translateY(12px);transition:transform .22s}
.rp-overlay.rp-open .rp-modal{transform:none}
.rp-close{position:absolute;top:12px;right:12px;width:38px;height:38px;border:0;border-radius:50%;background:#F5F5FA;color:#38384A;font-size:22px;line-height:38px;cursor:pointer}
.rp-close:hover{background:#EBEBF3}
.rp-tag{display:inline-flex;align-items:center;gap:8px;font-family:'Sora',sans-serif;font-size:0.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#1A6FFF;background:rgba(26,111,255,0.08);border:1px solid rgba(26,111,255,0.2);padding:6px 12px;border-radius:999px;margin-bottom:16px}
.rp-dot{width:8px;height:8px;border-radius:50%;background:#1A6FFF;box-shadow:0 0 0 4px rgba(26,111,255,0.18)}
.rp-h{font-family:'Sora',sans-serif;font-weight:800;font-size:1.5rem;line-height:1.2;color:#07070F;margin:0 0 14px}
.rp-p{font-family:'DM Sans',sans-serif;font-size:0.98rem;line-height:1.6;color:#38384A;margin:0 0 12px}
.rp-p strong{color:#07070F}
.rp-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.rp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:'Sora',sans-serif;font-weight:700;font-size:0.88rem;padding:13px 20px;border-radius:10px;text-decoration:none;cursor:pointer;border:1.5px solid transparent;transition:.2s}
.rp-btn-main{background:#1A6FFF;color:#fff}
.rp-btn-main:hover{background:#0d5be0}
.rp-btn-sec{background:transparent;color:#07070F;border-color:rgba(10,10,30,0.13)}
.rp-btn-sec:hover{border-color:#07070F}
.rp-mail{font-family:'DM Sans',sans-serif;font-size:0.82rem;color:#8A8A9E;margin:18px 0 0}
.rp-mail a{color:#1A6FFF;font-weight:700;text-decoration:none}
.rp-card{max-width:680px;margin:0 auto;background:#fff;border:1px solid rgba(10,10,30,0.08);border-radius:18px;padding:40px 36px;box-shadow:0 20px 60px rgba(7,7,15,0.06)}
.rp-card .rp-h{font-size:1.8rem}
html.rp-paused #contact .container > :not(.rp-card){display:none !important}
.rp-banner{background:#07070F;color:#fff;font-family:'DM Sans',sans-serif;font-size:0.86rem;line-height:1.5}
.rp-banner-inner{max-width:1160px;margin:0 auto;padding:11px 36px;display:flex;align-items:center;gap:12px}
.rp-banner strong{font-family:'Sora',sans-serif;color:#56B4FF;white-space:nowrap}
.sim-devis-btn.rp-locked{opacity:.55;cursor:not-allowed}
.rp-sm{display:none}
@media (max-width:700px){.rp-lg{display:none}.rp-sm{display:inline}}
@media (max-width:600px){
  .rp-modal{padding:30px 22px 22px}
  .rp-h{font-size:1.3rem}
  .rp-card{padding:30px 22px}
  .rp-card .rp-h{font-size:1.45rem}
  .rp-banner-inner{padding:10px 18px;flex-direction:column;align-items:flex-start;gap:2px}
  .rp-actions .rp-btn{flex:1 1 100%}
}`;

  const LABEL_NAV = '<span class="rp-lg">Réservations en pause</span><span class="rp-sm">En pause</span>';

  const CORPS = `
<span class="rp-tag"><span class="rp-dot"></span>Réservations en pause</span>
<h2 class="rp-h">Tout notre parc est en mission jusqu'à ${FIN_MISSION}.</h2>
<p class="rp-p">Nos radios, nos intercoms et notre mégaphone sont mobilisés sur un projet de cinq mois. Pour lui garantir le niveau de suivi qu'on applique à chaque événement, nous ne prenons aucune nouvelle réservation d'ici là.</p>
<p class="rp-p"><strong>Réouverture des réservations prévue en ${REOUVERTURE}.</strong> Les packs, les tarifs et le simulateur restent consultables pour préparer votre budget.</p>`;

  function actions(ctx) {
    const tarifs = isHome ? '#tarifs' : BASE + '/#tarifs';
    return `<div class="rp-actions">
  <a class="rp-btn rp-btn-main" href="${tarifs}" data-rp-close>Voir les packs et tarifs</a>
  <a class="rp-btn rp-btn-sec" href="${IG}" target="_blank" rel="noopener">Suivre la réouverture sur Instagram</a>
</div>` + (ctx === 'card' ? `<p class="rp-mail">Pour toute autre question : <a href="mailto:contact@aintercom.fr">contact@aintercom.fr</a></p>` : '');
  }

  function injectCss() {
    const s = document.createElement('style');
    s.id = 'rp-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ── Fenêtre ─────────────────────────────────────────────── */
  let overlay = null;
  let lastFocus = null;

  function openModal() {
    if (overlay) return;
    lastFocus = document.activeElement;
    overlay = document.createElement('div');
    overlay.className = 'rp-overlay';
    overlay.innerHTML = `<div class="rp-modal" role="dialog" aria-modal="true" aria-labelledby="rp-title">
<button type="button" class="rp-close" aria-label="Fermer">×</button>${CORPS.replace('class="rp-h"', 'class="rp-h" id="rp-title"')}${actions('modal')}</div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('rp-open'));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.closest('.rp-close') || e.target.closest('[data-rp-close]')) closeModal();
    });
    document.addEventListener('keydown', onKey);
    overlay.querySelector('.rp-close').focus();
    try { sessionStorage.setItem('rp-vu', '1'); } catch (e) {}
  }

  function closeModal() {
    if (!overlay) return;
    const o = overlay;
    overlay = null;
    o.classList.remove('rp-open');
    setTimeout(() => o.remove(), 220);
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) { if (e.key === 'Escape') closeModal(); }

  /* ── Accueil ─────────────────────────────────────────────── */
  function setupHome() {
    document.documentElement.classList.add('rp-paused');

    // Section contact : message à la place du formulaire et des infos devis
    const contactBox = document.querySelector('#contact .container');
    if (contactBox && !contactBox.querySelector('.rp-card')) {
      const card = document.createElement('div');
      card.className = 'rp-card';
      card.innerHTML = CORPS + actions('card');
      contactBox.insertBefore(card, contactBox.firstChild);
    }

    // Garde-fou : aucun envoi de formulaire de devis possible
    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'devis-form') {
        e.preventDefault();
        e.stopImmediatePropagation();
        openModal();
      }
    }, true);

    // Simulateur : plus de devis PDF (ni de notification associée)
    window.simDownloadDevis = function () { openModal(); };
    const pdfBtn = document.getElementById('sim-devis-btn');
    if (pdfBtn) pdfBtn.classList.add('rp-locked');
    const pdfLbl = document.getElementById('sim-devis-label');
    if (pdfLbl) pdfLbl.textContent = 'Réservations en pause jusqu\'à ' + FIN_MISSION;
    document.querySelectorAll('.sim-final-cta').forEach((a) => {
      a.textContent = 'Réouverture des réservations prévue en ' + REOUVERTURE;
    });

    // Boutons "Réserver un kit" du menu
    document.querySelectorAll('.btn-devis').forEach((a) => { a.innerHTML = LABEL_NAV; });
    document.querySelectorAll('#mobileMenu a').forEach((a) => {
      if (/R[ée]server/i.test(a.textContent)) a.textContent = 'Réservations en pause';
    });

    // Tout clic vers le devis ouvre la fenêtre
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a, button');
      if (!a || (overlay && overlay.contains(a))) return;
      const href = a.getAttribute('href') || '';
      const versDevis = /#contact$/.test(href) || a.classList.contains('btn-devis') || a.classList.contains('sim-final-cta');
      if (versDevis) {
        e.preventDefault();
        openModal();
      }
    }, true);

    // Première visite de la session (ou arrivée directe sur #contact)
    let vu = false;
    try { vu = sessionStorage.getItem('rp-vu') === '1'; } catch (e) {}
    if (!vu || location.hash === '#contact') setTimeout(openModal, 700);
  }

  /* ── Sous-pages ──────────────────────────────────────────── */
  function setupSubpage() {
    if (document.querySelector('.rp-banner')) return;
    const banner = document.createElement('div');
    banner.className = 'rp-banner';
    banner.innerHTML = `<div class="rp-banner-inner"><strong>Réservations en pause</strong><span>Tout notre parc est mobilisé sur un projet de cinq mois. Réouverture prévue en ${REOUVERTURE}.</span></div>`;
    const anchor = document.querySelector('.site-back') || document.querySelector('.site-nav');
    if (anchor) anchor.insertAdjacentElement('afterend', banner);
    else document.body.insertAdjacentElement('afterbegin', banner);

    // Les boutons devis renvoient vers l'accueil, qui affiche le message
    document.querySelectorAll('.site-nav-cta').forEach((a) => { a.innerHTML = LABEL_NAV; });
    document.querySelectorAll('.site-nav-mobile-cta').forEach((a) => { a.textContent = 'Réservations en pause'; });
  }

  function init() {
    injectCss();
    if (isHome) setupHome(); else setupSubpage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
