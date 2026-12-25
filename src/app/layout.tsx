import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YKS PRO | Kişisel Öğrenci Paneli",
  description: "YKS hazırlığını planla, takip et ve geliştir."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}