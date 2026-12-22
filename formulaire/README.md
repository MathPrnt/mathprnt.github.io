# Envoi du formulaire de contact

Petit script Cloudflare Worker : il reçoit le formulaire du site, écarte les robots et envoie le message par courriel.

## Mise en service
Préalable : `mathieuparent.net` est actif dans Cloudflare et ta boîte courriel fonctionne encore.

1. Dans Cloudflare, ouvre **Email Service → Email Sending** et ajoute le domaine `mathieuparent.net`.
   N'active pas **Email Routing** : il recevrait les courriels à la place de ta boîte Ionos.
2. Ajoute l'adresse où tu veux recevoir les messages comme adresse de destination, puis clique sur le lien de vérification reçu par courriel.
3. Dans le terminal, à partir du dossier du portfolio :
   ```
   cd formulaire
   npx wrangler@4 login
   npx wrangler@4 deploy
   npx wrangler@4 secret put DESTINATAIRE
   ```
   La dernière commande demande une valeur : écris l'adresse vérifiée à l'étape 2.
4. Envoie un vrai message à partir du site et réponds-y.

## Réglages
| Quoi | Où |
|---|---|
| Adresse d'arrivée | secret `DESTINATAIRE` |
| Adresse d'expédition et sites permis | `wrangler.jsonc` |
| Adresse du script utilisée par le site | `src/lib/site.ts` |
| Textes de la fenêtre | Pages CMS → Accueil → Contact |

Tests : `npm run test-formulaire`. Journal des erreurs : `npx wrangler@4 tail`.
