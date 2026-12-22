import { addons } from 'storybook/preview-api';

// Les scripts du site s'attachent au HTML présent : on les recharge après chaque rendu.
const scripts = ['nav.js', 'slider.js', 'lightbox.js', 'orphans.js', 'contact.js'];
addons.getChannel().on('storyRendered', () => {
  document.querySelectorAll('#lightbox, script[data-site]').forEach((el) => el.remove());
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
  for (const nom of scripts) {
    const script = document.createElement('script');
    script.src = `/${nom}?t=${Date.now()}`;
    script.dataset.site = '';
    document.body.append(script);
  }
  // Fiche du formulaire : vraie fenêtre modale, sauf dans une page Docs où elle bloquerait tout.
  const docs = new URLSearchParams(location.search).get('viewMode') === 'docs';
  document.querySelectorAll('dialog[data-ouvert]:not([open])').forEach((d) => (docs ? d.show() : d.showModal()));
});

export default {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    controls: { expanded: true },
    options: {
      storySort: { order: ['Fondations', ['Couleurs', 'Typographie', 'Espacements', 'Formes', 'Icônes'], 'Composants', 'Sections'] },
    },
    viewport: {
      options: {
        desktop: { name: 'Desktop · 1440', styles: { width: '1440px', height: '900px' } },
        tablet: { name: 'Tablet · 1024', styles: { width: '1024px', height: '768px' } },
        mobile: { name: 'Mobile · 390', styles: { width: '390px', height: '844px' } },
      },
    },
  },
};
