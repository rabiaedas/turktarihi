import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LogIn, ShieldAlert } from "lucide-react";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { fetchAdminDashboardData, getAdminAccessStatus } from "@/lib/admin/queries";

export const metadata: Metadata = {
  title: "Yönetici Paneli",
  description: "Forum moderasyonu, üye bilgileri ve rol/yetki yönetimi paneli.",
};

async function AdminPageContent() {
  const access = await getAdminAccessStatus();

  if (access.status === "unauthenticated") {
    return (
      <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] p-6 text-center shadow-xs sm:p-8">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#1B8A99]" />
          <h1 className="mt-3 font-serif text-2xl font-bold text-[#2C221E]">
            Yönetici Girişi Gerekli
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#2C221E]/85">
            Forum moderasyonu ve üye yetkilerini görüntülemek için yönetici (<code>admin</code>)
            yetkisine sahip bir hesapla giriş yapmalısınız.
          </p>
          <div className="mt-5">
            <Link
              href="/giris?next=/admin"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1B8A99] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
            >
              <LogIn className="h-4 w-4" />
              <span>Giriş Sayfasına Git</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (access.status === "forbidden") {
    return (
      <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-red-800/35 bg-[#EAE0D0] p-6 text-center shadow-xs sm:p-8">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-700" />
          <h1 className="mt-3 font-serif text-2xl font-bold text-[#2C221E]">Yetkisiz Erişim</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#2C221E]/85">
            Aktif oturumunuz (<code>{access.email}</code>, rol: <code>{access.role}</code>) yönetici
            yetkisine sahip değildir. Bu sayfaya yalnızca <code>admin</code> rolündeki kullanıcılar
            erişebilir.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/forum"
              className="rounded-xl bg-[#1B8A99] px-4 py-2 text-sm font-semibold text-[#F7F3EB] hover:bg-[#115863]"
            >
              Foruma Dön
            </Link>
            <Link
              href="/giris?next=/admin"
              className="rounded-xl border border-[#6E5343]/40 bg-[#F7F3EB] px-4 py-2 text-sm font-semibold text-[#2C221E] hover:border-[#1B8A99]"
            >
              Farklı Hesapla Gir
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const dashboardData = await fetchAdminDashboardData();
  if (!dashboardData) {
    return null;
  }

  return <AdminDashboardClient data={dashboardData} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#6E5343] sm:px-6">
          Yönetici paneli yükleniyor...
        </div>
      }
    >
      <AdminPageContent />
    </Suspense>
  );
}
