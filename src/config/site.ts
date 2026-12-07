const appStoreUrl = import.meta.env.VITE_APP_STORE_URL?.trim();

// Only a real Apple product URL enables the download badge.
function isAppStoreUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'apps.apple.com' && /\/id\d+/.test(url.pathname);
  } catch {
    return false;
  }
}

export const site = {
  name: 'SplitIn',
  supportEmail: 'sherinyonatan@gmail.com',
  appStoreUrl: isAppStoreUrl(appStoreUrl) ? appStoreUrl : null,
  currency: 'IDR',
} as const;
