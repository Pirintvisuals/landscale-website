import SiteShell, { baseMetadata } from "../site-shell";

export const metadata = baseMetadata;

export default function HuRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="hu">{children}</SiteShell>;
}
