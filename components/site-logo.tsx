import Image from "next/image";

/**
 * Placeholder logo. Replace `public/brand/sitea-logo.png` and keep this path.
 */
export const SITEA_LOGO_SRC = "/brand/sitea-logo.png";

export function SiteLogo() {
  return (
    <Image
      src={SITEA_LOGO_SRC}
      alt="sitea"
      width={431}
      height={137}
      priority
      className="h-11 w-auto"
    />
  );
}
