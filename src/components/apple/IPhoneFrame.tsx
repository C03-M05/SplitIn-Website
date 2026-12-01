type IPhoneFrameProps = { src: string; alt: string };

// Original CSS device presentation. The screenshot keeps its original aspect ratio.
export function IPhoneFrame({ src, alt }: IPhoneFrameProps) {
  return (
    <div className="iphone-frame mx-auto mt-auto w-full max-w-72">
      <span className="iphone-button iphone-action" aria-hidden="true" />
      <span className="iphone-button iphone-volume-up" aria-hidden="true" />
      <span className="iphone-button iphone-volume-down" aria-hidden="true" />
      <span className="iphone-button iphone-power" aria-hidden="true" />
      <div className="iphone-screen">
        <img src={src} alt={alt} width="589" height="1280" loading="lazy" decoding="async" className="block h-auto w-full" />
        <span className="iphone-island" aria-hidden="true"><span /></span>
      </div>
    </div>
  );
}
