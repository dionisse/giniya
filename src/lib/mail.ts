/**
 * Service d'envoi d'emails — version simulée (démo).
 *
 * Sans paramètres SMTP réels, les envois sont simulés : l'email est loggué
 * dans la console et stocké dans une file locale (localStorage) pour
 * inspection. Le vrai SMTP sera paramétré plus tard ; à ce moment-là,
 * remplacer le corps des fonctions par un appel au service d'email réel
 * (SendGrid, Resend, SMTP…).
 */

const OUTBOX_KEY = 'asm-mail-outbox';

export interface AccountConfirmationParams {
  email: string;
  name: string;
  amount?: number;
  frequency?: string;
}

interface OutboxEntry {
  to: string;
  subject: string;
  body: string;
  sentAt: string;
}

function readOutbox(): OutboxEntry[] {
  try {
    const raw = localStorage.getItem(OUTBOX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function pushOutbox(entry: OutboxEntry): void {
  try {
    const next = [...readOutbox(), entry];
    // Conservation des 20 derniers envois
    localStorage.setItem(OUTBOX_KEY, JSON.stringify(next.slice(-20)));
  } catch {
    // localStorage inaccessible — l'envoi reste logged côté console
  }
}

/**
 * Envoie la confirmation de création de compte après un don.
 * Simule une latence réseau et stocke l'email dans la file d'envoi locale.
 */
export async function sendAccountConfirmationEmail(
  params: AccountConfirmationParams,
): Promise<void> {
  const amount =
    params.amount !== undefined ? ` ${params.amount} €` : '';
  const frequency = params.frequency ? ` (${params.frequency})` : '';
  const subject = 'Votre compte Amour Solidarité Mondial a été créé';
  const body = [
    `Bonjour ${params.name},`,
    '',
    'Merci pour votre don ! Votre compte a été créé automatiquement :',
    `  - Email : ${params.email}`,
    `  - Espace : Admin`,
    `  - Don :${amount}${frequency}`,
    '',
    'Vous pouvez désormais accéder à votre espace admin pour suivre',
    'vos campagnes, vos dons et la transparence financière.',
    '',
    'Avec toute notre gratitude,',
    'L’équipe Amour Solidarité Mondial',
  ].join('\n');

  // Simulation d'un envoi réel (latence réseau)
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Log pour la démo (remplacer par l'appel au vrai service plus tard)
  console.info(`[mail] → ${params.email} | ${subject}`, body);
  pushOutbox({
    to: params.email,
    subject,
    body,
    sentAt: new Date().toISOString(),
  });
}

/**
 * Relance l'envoi de la confirmation de compte pour un email donné.
 * À paramétrer plus tard avec l'interface de relance (compte resend).
 */
export async function resendAccountConfirmationEmail(
  email: string,
): Promise<void> {
  await sendAccountConfirmationEmail({ email, name: email });
}
