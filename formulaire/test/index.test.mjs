import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const ORIGINE = 'https://mathieuparent.net';
const valide = { nom: 'Ève Tremblay', courriel: 'eve@exemple.com', type: 'Audit UX', message: 'Bonjour\n<b>test</b>', duree: 9000, confirmation_url: '' };

async function envoyer(corps, { origine = ORIGINE, methode = 'POST', limite = true, panne = false, brut } = {}) {
  const envois = [];
  const env = {
    ORIGINES: `${ORIGINE},http://localhost:4321`, EXPEDITEUR: 'f@mathieuparent.net', DESTINATAIRE: 'moi@exemple.com',
    LIMITE: { limit: async () => ({ success: limite }) },
    EMAIL: { send: async (m) => { if (panne) throw Object.assign(new Error('x'), { code: 'E_DELIVERY_FAILED' }); envois.push(m); return { messageId: '1' }; } },
  };
  const r = await worker.fetch(new Request('https://f.test/', { method: methode, headers: { Origin: origine }, body: methode === 'POST' ? brut ?? JSON.stringify(corps) : undefined }), env);
  return { r, envois };
}

test('envoie un message valide, avec réponse au visiteur', async () => {
  const { r, envois } = await envoyer(valide);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), ORIGINE);
  assert.equal(envois[0].to, 'moi@exemple.com');
  assert.equal(envois[0].replyTo, 'eve@exemple.com');
  assert.match(envois[0].html, /&lt;b&gt;test/);
});
test('retire les sauts de ligne du sujet', async () => {
  const { envois } = await envoyer({ ...valide, nom: 'A\r\nBcc: x@y.z' });
  assert.doesNotMatch(envois[0].subject, /[\r\n]/);
});
test('ignore les robots sans les prévenir', async () => {
  const { r, envois } = await envoyer({ ...valide, confirmation_url: 'http://spam' });
  assert.equal(r.status, 200); assert.equal(envois.length, 0);
});
for (const [nom, corps, options, code] of [
  ['autre site', valide, { origine: 'https://ailleurs.com' }, 403],
  ['trop vite', { ...valide, duree: 100 }, {}, 400],
  ['sans durée', { ...valide, duree: undefined }, {}, 400],
  ['courriel invalide', { ...valide, courriel: 'eve@' }, {}, 400],
  ['message vide', { ...valide, message: '  ' }, {}, 400],
  ['pas du JSON', null, { brut: 'x=1' }, 400],
  ['JSON null', null, { brut: 'null' }, 400],
  ['trop long', null, { brut: 'x'.repeat(20001) }, 413],
  ['trop de messages', valide, { limite: false }, 429],
  ['méthode GET', null, { methode: 'GET' }, 405],
  ['panne d’envoi', valide, { panne: true }, 502],
]) test(`refuse : ${nom}`, async () => {
  const { r, envois } = await envoyer(corps, options);
  assert.equal(r.status, code); assert.equal(envois.length, 0);
});
test('répond à la vérification du navigateur', async () => {
  const { r } = await envoyer(null, { methode: 'OPTIONS' });
  assert.equal(r.status, 204);
});
