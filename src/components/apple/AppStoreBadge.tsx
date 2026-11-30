import { site } from '../../config/site';

export function AppStoreBadge({ alt }: { alt: string }) {
  const artwork = <img src="/assets/apple/app-store-en.svg" alt={alt} width="150" height="50" />;

  if (!site.appStoreUrl) {
    return <div className="inline-flex p-4">{artwork}</div>;
  }

  return (
    <a href={site.appStoreUrl} className="inline-flex rounded-lg p-4" aria-label={alt}>
      {artwork}
    </a>
  );
}
