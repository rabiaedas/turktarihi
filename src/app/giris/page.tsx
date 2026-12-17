import type { Metadata } from "next";
import { AuthPanel } from "@/components/auth/AuthPanel";

export const metadata: Metadata = {
  title: "Üye ve Demo Girişi",
  description:
    "Topluluk forumunda paylaşım, düzenleme, yorum ve beğeni yapmak için giriş ve demo hesaplar sayfası.",
};

export default function LoginPage() {
  return <AuthPanel />;
}
