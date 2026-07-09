/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Photo {
  id: string;
  url: string;
  caption: string;
  category: 'Ensaio' | 'Infância' | 'Família';
}

export interface Gift {
  id: string;
  name: string;
  category: string;
  priceEstimate: number; // For visualization only
  pixKey: string;
  pixQrCodePlaceholder: string; // Base64 or instructions
  claimed: boolean;
}

export interface GuestMessage {
  id: string;
  name: string;
  relation: string; // e.g., 'Amigo', 'Tia', 'Primo'
  message: string;
  date: string;
  color: string; // Tailored card background
}
