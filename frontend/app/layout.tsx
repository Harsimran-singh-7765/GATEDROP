import type { Metadata } from "next";
import "../src/index.css";

export const metadata: Metadata = {
  title: "Gatedrop",
  description: "Peer-to-peer campus delivery made simple.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
