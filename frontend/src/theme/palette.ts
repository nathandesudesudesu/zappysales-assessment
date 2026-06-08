/** Visual tokens — original names, same family of values as the reference design. */
export const colors = {
  brand: {
    primary: '#6a45ff',
    deep: '#4b1fff',
    soft: '#F3EFFD',
    muted: '#9D85FF',
    glow: 'rgba(106, 69, 255, 0.35)',
  },
  neutral: {
    canvas: '#f8f9fc',
    surface: '#ffffff',
    stripe: '#f4f5f7',
    border: '#e5e5ea',
    borderStrong: '#c7c7cc',
    borderDark: '#c7c7cc',
    heading: '#1c1c1c',
    body: '#48484a',
    label: '#666668',
    muted: '#8e8e93',
    shadow: '#30313514',
  },
  status: {
    error: '#F15C59',
    errorSoft: '#FFDFDF',
    success: '#1FA96C',
    successSoft: '#D6F3E0',
  },
} as const;

export const fonts = {
  body: '"Lato", "Segoe UI", sans-serif',
  display: '"Poppins", "Segoe UI", sans-serif',
  data: '"Inter", "Segoe UI", sans-serif',
} as const;

export const radii = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
} as const;

export const shadows = {
  card: '0 4px 16px rgba(0, 0, 0, 0.10), 0 1px 4px rgba(0, 0, 0, 0.06)',
  panel: '0 12px 32px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.08)',
  brandHover: '0 0 20px rgba(106, 69, 255, 0.18)',
} as const;
