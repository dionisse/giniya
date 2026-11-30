/**
 * Enregistrement des dons — persistence locale (simulation/mock).
 *
 * Un don est capturé au moment du paiement confirmé, avant la création du
 * compte. Il est ensuite automatiquement rattaché au compte donateur dès
 * que le compte est créé (liaison par email, et userId renseigné).
 *
 * Storage : localStorage, clé `asm-donations`.
 */

export type DonationMethod = 'virement' | 'card' | 'crypto';
export type DonationFrequency = 'oneTime' | 'monthly';

export interface Donation {
  id: string;
  /** Identifiant du compte donateur (vide jusqu'à la création du compte). */
  userId: string;
  /** Email du donateur — clé de rattachement au compte. */
  email: string;
  campaignId: number;
  /** Nom de campagne affiché au moment du don (déjà localisé). */
  campaignName: string;
  amount: number;
  frequency: DonationFrequency;
  method: DonationMethod;
  createdAt: string;
}

const STORAGE_KEY = 'asm-donations';

function readDonations(): Donation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Donation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeDonations(list: Donation[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

/** Enregistre un nouveau don (userId vide tant que le compte n'existe pas). */
export function addDonation(
  input: Omit<Donation, 'id' | 'userId' | 'createdAt'> & {
    userId?: string;
  },
): Donation {
  const donation: Donation = {
    id: 'don-' + Date.now(),
    userId: input.userId ?? '',
    email: input.email.trim().toLowerCase(),
    campaignId: input.campaignId,
    campaignName: input.campaignName,
    amount: input.amount,
    frequency: input.frequency,
    method: input.method,
    createdAt: new Date().toISOString(),
  };
  const next = [...readDonations(), donation];
  writeDonations(next);
  return donation;
}

/** Rattache tous les dons (encore sans compte) d'un email à un compte. */
export function linkDonationsToUser(email: string, userId: string): void {
  const emailLower = email.trim().toLowerCase();
  writeDonations(
    readDonations().map((d) =>
      d.email === emailLower && !d.userId ? { ...d, userId } : d,
    ),
  );
}

/** Dons rattachés à un compte (par userId, fallback par email). */
export function getDonationsByUser(
  userId: string,
  email?: string,
): Donation[] {
  const emailLower = email?.trim().toLowerCase();
  return readDonations().filter(
    (d) => d.userId === userId || (emailLower && d.email === emailLower),
  );
}

/** Tous les dons d'un email (compte ou non encore créé). */
export function getDonationsByEmail(email: string): Donation[] {
  const emailLower = email.trim().toLowerCase();
  return readDonations().filter((d) => d.email === emailLower);
}

/** Total des dons d'un email (ou d'un utilisateur). */
export function getTotalDonations(
  userId: string,
  email?: string,
): number {
  return getDonationsByUser(userId, email).reduce((sum, d) => sum + d.amount, 0);
}
