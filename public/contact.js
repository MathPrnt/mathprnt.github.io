(() => {
  const fenetre = document.getElementById('contact');
  if (!fenetre || typeof fenetre.showModal !== 'function') return;

  const formulaire = fenetre.querySelector('.contact__formulaire');
  const succes = fenetre.querySelector('.contact__succes');
  const echec = fenetre.querySelector('.contact__echec');
  const bouton = formulaire.querySelector('[type="submit"]');
  const libelle = bouton.textContent;
  const champs = [...formulaire.querySelectorAll('[required]')];
  let ouvertA = Date.now();

  const ouvrir = () => {
    if (fenetre.open) return;
    if (!succes.hidden) {
      succes.hidden = true;
      formulaire.hidden = false;
    }
    ouvertA = Date.now();
    fenetre.showModal();
    // Au toucher, on évite d'ouvrir le clavier avant que la personne ait lu.
    if (window.matchMedia('(hover: hover)').matches) champs[0].focus();
  };

  document.querySelectorAll('a[href$="#contact"]').forEach((lien) => {
    lien.setAttribute('aria-haspopup', 'dialog');
    lien.addEventListener('click', (event) => {
      event.preventDefault();
      ouvrir();
    });
  });
  if (window.location.hash === '#contact') ouvrir();

  fenetre.querySelectorAll('[data-fermer]').forEach((b) => b.addEventListener('click', () => fenetre.close()));

  // Clic à l'extérieur : seulement si le geste commence aussi à l'extérieur.
  let debutDehors = false;
  fenetre.addEventListener('pointerdown', (event) => (debutDehors = event.target === fenetre));
  fenetre.addEventListener('click', (event) => {
    if (debutDehors && event.target === fenetre) fenetre.close();
  });

  fenetre.addEventListener('close', () => {
    if (window.location.hash === '#contact') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });

  const valider = (champ) => {
    const erreur = document.getElementById(`${champ.id}-erreur`);
    const vide = !champ.value.trim();
    const valide = !vide && champ.validity.valid;
    champ.toggleAttribute('aria-invalid', false);
    if (!valide) {
      champ.setAttribute('aria-invalid', 'true');
      erreur.textContent = vide ? erreur.dataset.vide : erreur.dataset.invalide || erreur.dataset.vide;
    }
    erreur.hidden = valide;
    return valide;
  };

  champs.forEach((champ) => {
    champ.addEventListener('input', () => {
      if (champ.getAttribute('aria-invalid') === 'true') valider(champ);
    });
  });

  formulaire.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (bouton.getAttribute('aria-disabled') === 'true') return;

    const invalides = champs.filter((champ) => !valider(champ));
    if (invalides.length) {
      invalides[0].focus();
      return;
    }

    echec.hidden = true;
    bouton.setAttribute('aria-disabled', 'true');
    bouton.textContent = bouton.dataset.attente;

    try {
      const reponse = await fetch(formulaire.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(formulaire)), duree: Date.now() - ouvertA }),
        signal: AbortSignal.timeout(15000),
      });
      if (!reponse.ok) throw new Error(`Réponse ${reponse.status}`);
      formulaire.reset();
      formulaire.hidden = true;
      succes.hidden = false;
      succes.querySelector('.contact__titre').focus();
    } catch (erreur) {
      console.error('Formulaire de contact :', erreur);
      echec.hidden = false;
      echec.scrollIntoView({ block: 'nearest' });
    } finally {
      bouton.removeAttribute('aria-disabled');
      bouton.textContent = libelle;
    }
  });
})();
