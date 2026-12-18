import type { ReactNode } from "react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PrivateGuard } from "@/components/auth/private-guard";

export default function FundingLayout({ children }: { children: ReactNode }) {
  return (
    <PrivateGuard>
      <Navbar />
      <main className="container-page flex-1 py-12">{children}</main>
      <Footer />
    </PrivateGuard>
  );
}
