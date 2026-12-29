export function assetUrl(relativePath) {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = String(relativePath || '').replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

export const RESUME_FILENAME = 'Navin_V_DA.pdf';
export const RESUME_PATH = assetUrl(`resume/${RESUME_FILENAME}`);
