export const escapeHtml = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
export function safeUrl(v: string) { if (!/^(?:\/(?!\/)|https:\/\/|#)/.test(v)) throw new Error('Invalid content URL'); return escapeHtml(v); }
export function fill(template: string, values: Record<string,string>) { return template.replace(/@@(\w+)@@/g, (_, key) => { if (!(key in values)) throw new Error('Missing field '+key); return values[key]; }); }
