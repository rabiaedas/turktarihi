"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  LogIn,
  LogOut,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, registerSchema, resolveAuthorName } from "@/lib/validators/forum";

const DEMO_ACCOUNTS = [
  {
    email: "a@demo.com",
    password: "Demo1234",
    name: "Ahmet Yılmaz",
    role: "Demo Yönetici (Admin)",
  },
  {
    email: "b@demo.com",
    password: "Demo1234",
    name: "Bilge Kaya",
    role: "Demo Üye",
  },
] as const;

function getSafeNextPath(): string {
  if (typeof window === "undefined") return "/forum";
  const raw = new URLSearchParams(window.location.search).get("next");
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/forum";
  }
  return raw;
}

export function AuthPanel() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [demoLoadingEmail, setDemoLoadingEmail] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setCurrentUser(data.user ?? null);
      setCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setCurrentUser(session?.user ?? null);
      setCheckingSession(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLoginSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Giriş bilgilerinizi kontrol edin.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error) {
        setErrorMsg("E-posta veya şifre hatalı. Demo hesapları aşağıdan tek tıkla deneyebilirsiniz.");
        return;
      }

      router.push(getSafeNextPath());
      router.refresh();
    } catch {
      setErrorMsg("Giriş sırasında beklenmedik bir hata oluştu.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegisterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const parsed = registerSchema.safeParse({ displayName, email, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Kayıt bilgilerinizi kontrol edin.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: {
            display_name: parsed.data.displayName,
          },
        },
      });

      if (error) {
        setErrorMsg(error.message || "Kayıt işlemi tamamlanamadı.");
        return;
      }

      if (data.session) {
        router.push(getSafeNextPath());
        router.refresh();
        return;
      }

      setInfoMsg(
        "Hesabınız oluşturuldu. E-posta doğrulaması açıksa gelen kutunuzu onayladıktan sonra giriş yapabilirsiniz.",
      );
      setMode("login");
    } catch {
      setErrorMsg("Kayıt sırasında beklenmedik bir hata oluştu.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDemoLogin(demoEmail: string, demoPassword: string) {
    setErrorMsg(null);
    setInfoMsg(null);
    setDemoLoadingEmail(demoEmail);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: demoEmail,
        password: demoPassword,
      });

      if (error) {
        setErrorMsg(`${demoEmail} hesabıyla giriş yapılamadı: ${error.message}`);
        return;
      }

      router.push(getSafeNextPath());
      router.refresh();
    } catch {
      setErrorMsg("Demo hesapla giriş yapılırken bir ağ hatası oluştu.");
    } finally {
      setDemoLoadingEmail(null);
    }
  }

  async function handleSignOut() {
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setCurrentUser(null);
      setInfoMsg("Oturumunuz güvenli şekilde kapatıldı.");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="overflow-hidden rounded-2xl border border-[#6E5343]/40 bg-[#EAE0D0] shadow-xs">
        {/* Üst Bant */}
        <div className="border-b border-[#6E5343]/35 bg-[#2C221E] px-6 py-5 text-[#F7F3EB] sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1B8A99]/50 bg-[#1B8A99]/20 px-3 py-1 text-xs font-semibold text-[#4CC3D2]">
            <KeyRound className="h-3.5 w-3.5" />
            <span>Supabase Auth • Topluluk Üyeliği</span>
          </div>
          <h1 className="mt-2.5 font-serif text-2xl font-bold text-[#F7F3EB] sm:text-3xl">
            Üye ve Demo Hesap Girişi
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#EAE0D0]/85">
            Ansiklopedi dönemlerini, aramayı ve forum yazılarını giriş yapmadan okuyabilirsiniz.
            Gönderi paylaşımı, düzenleme, silme, yorum ve beğeni işlemleri için giriş gerekir.
          </p>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          {/* Aktif Oturum Kartı */}
          {!checkingSession && currentUser ? (
            <div className="rounded-xl border border-[#1B8A99]/45 bg-[#F7F3EB] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B8A99] text-[#F7F3EB]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-[#115863] uppercase">
                      Aktif Oturum Açık
                    </p>
                    <p className="mt-0.5 truncate font-serif text-lg font-bold text-[#2C221E]">
                      {resolveAuthorName(currentUser)}
                    </p>
                    <p className="truncate text-xs text-[#6E5343]">{currentUser.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#6E5343]/45 bg-[#EAE0D0] px-3.5 py-2 text-xs font-semibold text-[#2C221E] transition hover:border-[#2C221E] disabled:opacity-60"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Çıkış Yap</span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#6E5343]/25 pt-4">
                <Link
                  href="/forum"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B8A99] px-4 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Topluluk Forumuna Git</span>
                </Link>
                <Link
                  href="/forum?yeni=1"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B8A99] bg-[#F7F3EB] px-4 py-2 text-xs font-semibold text-[#115863] transition hover:bg-[#1B8A99] hover:text-[#F7F3EB]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Yeni Gönderi Paylaş</span>
                </Link>
              </div>
            </div>
          ) : null}

          {/* Hata veya Bilgi Mesajları */}
          {errorMsg ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-800/35 bg-red-50 px-4 py-3 text-sm text-red-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <span>{errorMsg}</span>
            </div>
          ) : null}

          {infoMsg ? (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl border border-[#1B8A99]/40 bg-[#F7F3EB] px-4 py-3 text-sm text-[#115863]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8A99]" />
              <span>{infoMsg}</span>
            </div>
          ) : null}

          {/* Sekmeler + Form */}
          <div>
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#6E5343]/30 bg-[#F7F3EB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMsg(null);
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition ${
                  mode === "login"
                    ? "bg-[#1B8A99] text-[#F7F3EB] shadow-2xs"
                    : "text-[#2C221E] hover:bg-[#EAE0D0]"
                }`}
              >
                <LogIn className="h-4 w-4" />
                <span>Giriş Yap</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setErrorMsg(null);
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition ${
                  mode === "register"
                    ? "bg-[#1B8A99] text-[#F7F3EB] shadow-2xs"
                    : "text-[#2C221E] hover:bg-[#EAE0D0]"
                }`}
              >
                <UserPlus className="h-4 w-4" />
                <span>Yeni Üyelik</span>
              </button>
            </div>

            {mode === "login" ? (
              <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
                  >
                    E-posta Adresi
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@eposta.com"
                    className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
                  >
                    Şifre
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="En az 6 karakter"
                    className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B8A99] px-5 py-3 text-sm font-semibold text-[#F7F3EB] shadow-xs transition hover:bg-[#115863] disabled:opacity-60"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{submitting ? "Giriş Yapılıyor..." : "Giriş Yap"}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
                  >
                    Görünen Ad Soyad
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Örn: Selçuk Aydın"
                    className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
                  >
                    E-posta Adresi
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@eposta.com"
                    className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-xs font-semibold tracking-wide text-[#6E5343] uppercase"
                  >
                    Şifre
                  </label>
                  <input
                    id="reg-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="En az 6 karakter"
                    className="mt-1.5 w-full rounded-xl border border-[#6E5343]/45 bg-[#F7F3EB] px-4 py-2.5 text-sm text-[#2C221E] placeholder:text-[#6E5343]/60 focus:border-[#1B8A99] focus:ring-1 focus:ring-[#1B8A99] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B8A99] px-5 py-3 text-sm font-semibold text-[#F7F3EB] shadow-xs transition hover:bg-[#115863] disabled:opacity-60"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>{submitting ? "Hesap Oluşturuluyor..." : "Kayıt Ol ve Giriş Yap"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Herkese Açık Hazır Demo Hesaplar */}
          <div className="rounded-xl border border-[#6E5343]/35 bg-[#F7F3EB] p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#6E5343] uppercase">
              <ShieldCheck className="h-4 w-4 text-[#1B8A99]" />
              <span>Hazır Demo Hesaplar (Tek Tıkla Hızlı Giriş)</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#2C221E]/80">
              Yetki kontrollerini (kendi gönderisini düzenleme/silme, başkasının gönderisinde
              engelleme, beğeni ve yorum) test etmek için aşağıdaki hazır hesapları kullanabilirsiniz:
            </p>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((demo) => (
                <div
                  key={demo.email}
                  className="flex flex-col justify-between rounded-xl border border-[#6E5343]/30 bg-[#EAE0D0]/65 p-3.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#115863]">{demo.name}</span>
                      <span className="rounded bg-[#2C221E] px-1.5 py-0.5 text-[10px] font-semibold text-[#F7F3EB]">
                        {demo.role}
                      </span>
                    </div>
                    <dl className="mt-2 space-y-1 text-xs text-[#2C221E]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[#6E5343]">E-posta:</dt>
                        <dd className="font-mono font-semibold">{demo.email}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-[#6E5343]">Şifre:</dt>
                        <dd className="font-mono font-semibold">{demo.password}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    disabled={demoLoadingEmail !== null || submitting}
                    onClick={() => handleDemoLogin(demo.email, demo.password)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1B8A99] px-3 py-2 text-xs font-semibold text-[#F7F3EB] transition hover:bg-[#115863] disabled:opacity-60"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    <span>
                      {demoLoadingEmail === demo.email ? "Giriş Yapılıyor..." : `${demo.email} ile Gir`}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
