import SiteShell, { baseMetadata } from "../site-shell";

export const metadata = baseMetadata;

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
