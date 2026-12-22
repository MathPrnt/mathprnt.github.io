// Reçoit le formulaire de contact du portfolio et l'envoie par courriel.
const TAILLE_MAX = 20_000;
const DUREE_MIN = 1500; // ms : personne ne remplit le formulaire plus vite

const echapper = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ligne = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim().slice(0, max) : '');

export default {
  async fetch(requete, env) {
    const origine = requete.headers.get('Origin') ?? '';
    const permise = env.ORIGINES.split(',').includes(origine);
    const repondre = (status, corps) =>
      new Response(corps ? JSON.stringify(corps) : null, {
        status,
        headers: {
          Vary: 'Origin',
          ...(corps && { 'Content-Type': 'application/json' }),
          ...(permise && {
            'Access-Control-Allow-Origin': origine,
            'Access-Control-Allow-Methods': 'POST',
            'Access-Control-Allow-Headers': 'Content-Type',
          }),
        },
      });

    if (!permise) return repondre(403, { erreur: 'origine' });
    if (requete.method === 'OPTIONS') return repondre(204);
    if (requete.method !== 'POST') return repondre(405, { erreur: 'methode' });

    if (env.LIMITE) {
      const { success } = await env.LIMITE.limit({ key: requete.headers.get('CF-Connecting-IP') ?? 'inconnue' });
      if (!success) return repondre(429, { erreur: 'limite' });
    }

    let donnees;
    try {
      const texte = await requete.text();
      if (texte.length > TAILLE_MAX) return repondre(413, { erreur: 'taille' });
      donnees = JSON.parse(texte);
    } catch {
      return repondre(400, { erreur: 'format' });
    }
    if (!donnees || typeof donnees !== 'object') return repondre(400, { erreur: 'format' });

    // Un robot a rempli le champ caché : on répond « ok » sans rien envoyer.
    if (donnees.confirmation_url) return repondre(200, { ok: true });
    if (!(Number(donnees.duree) >= DUREE_MIN)) return repondre(400, { erreur: 'trop_vite' });

    const nom = ligne(donnees.nom, 100);
    const courriel = ligne(donnees.courriel, 200);
    const type = ligne(donnees.type, 100);
    const message = typeof donnees.message === 'string' ? donnees.message.trim().slice(0, 5000) : '';
    if (!nom || !message || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(courriel)) {
      return repondre(400, { erreur: 'champs' });
    }

    const infos = [['Nom', nom], ['Courriel', courriel], ...(type ? [['Projet', type]] : [])];
    try {
      await env.EMAIL.send({
        to: env.DESTINATAIRE,
        from: { email: env.EXPEDITEUR, name: 'Portfolio' },
        replyTo: courriel, // « Répondre » écrit directement au visiteur
        subject: `Nouveau message de ${nom}${type ? ` · ${type}` : ''}`,
        text: `${infos.map(([k, v]) => `${k} : ${v}`).join('\n')}\n\n${message}`,
        html: `<div style="max-width:600px;padding:32px;background:#211e20;color:#e9efec;font:16px/26px Georgia,serif">
${infos.map(([k, v]) => `<p style="margin:0 0 8px"><strong style="font:600 12px/16px Arial,sans-serif;letter-spacing:.6px;text-transform:uppercase">${k}</strong><br>${echapper(v)}</p>`).join('\n')}
<p style="margin:24px 0 0;padding-top:24px;border-top:1px solid #555568">${echapper(message).replace(/\r?\n/g, '<br>')}</p>
</div>`,
      });
    } catch (e) {
      console.error('Envoi refusé', e.code, e.message);
      return repondre(502, { erreur: 'envoi' });
    }
    return repondre(200, { ok: true });
  },
};
