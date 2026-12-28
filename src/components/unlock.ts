/* The site holds only a locked copy of the product. A customer's code opens it here, in their browser.
   Codes are made by product/codes.ps1; they are never stored on the site. */
type Keys = {salt: string; rounds: number; size: number; parts: number; keys: Record<string, string>};
const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const open = async (raw: Uint8Array<ArrayBuffer>, data: Uint8Array<ArrayBuffer>) => {
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  return crypto.subtle.decrypt({name: 'AES-GCM', iv: data.subarray(0, 12)}, key, data.subarray(12));
};
export class WrongCode extends Error {}

export const cleanCode = (text: string) => (text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12).match(/.{1,4}/g) ?? []).join('-');

export const unlock = async (code: string, progress: (part: number) => void): Promise<Blob> => {
  const res = await fetch('/download/keys.json', {cache: 'no-store'});
  if (!res.ok) throw new Error('keys');
  const k = (await res.json()) as Keys;
  const pass = await crypto.subtle.importKey('raw', new TextEncoder().encode(code.replace(/-/g, '')), 'PBKDF2', false, ['deriveBits']);
  const d = new Uint8Array(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: bytes(k.salt), iterations: k.rounds}, pass, 384));
  const slot = k.keys[[...d.subarray(0, 16)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase()];
  if (!slot) throw new WrongCode();
  const master = new Uint8Array(await open(d.slice(16), bytes(slot)));
  const all = new Uint8Array(k.size);
  let at = 0;
  for (let i = 0; i < k.parts; i++) {
    const file = await fetch(`/download/montili-${i}.bin`, {cache: 'no-cache'});
    if (!file.ok || !file.body) throw new Error('file');
    const reader = file.body.getReader();
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      all.set(value, at);
      at += value.length;
      progress(at / k.size);
    }
  }
  if (at !== k.size) throw new Error('cut');
  return new Blob([await open(master, all)], {type: 'application/octet-stream'});
};
