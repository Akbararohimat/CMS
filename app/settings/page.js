"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  UserRound,
  Mail,
  ShieldCheck,
  LogOut,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchSession() {
      try {
        const response = await fetch("/api/auth/session", {
          method: "GET",
          cache: "no-store",
        });

        const result = await response.json();

        if (response.status === 401) {
          router.replace("/login");
          router.refresh();
          return;
        }

        if (!response.ok) {
          throw new Error(
            result.message || "Gagal mengambil informasi akun."
          );
        }

        if (!result.authenticated || !result.data?.user) {
          router.replace("/login");
          router.refresh();
          return;
        }

        if (isMounted) {
          setUser(result.data.user);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || "Tidak dapat mengambil informasi akun."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleLogout() {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin logout dari CMS COMTRONICS?"
    );

    if (!confirmed) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Logout gagal.");
      }

      router.replace("/login");
      router.refresh();
    } catch (err) {
      setLogoutError(
        err.message || "Tidak dapat melakukan logout. Coba lagi."
      );
      setLoggingOut(false);
    }
  }

  const roleLabel = user?.role
    ? user.role.replaceAll("_", " ").replace(/\b\w/g, (char) =>
        char.toUpperCase()
      )
    : "-";

  return (
    <main className="min-h-screen bg-[#F7F8FC] p-6 text-slate-900 md:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Page Header */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex h-9 items-center gap-2 border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={16} />
              <span>CMS COMTRONICS</span>
              <span>/</span>
              <span>Settings</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#102C62] md:text-3xl">
              Settings
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Kelola informasi akun dan sesi administrator CMS.
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <LoaderCircle size={19} className="animate-spin" />
              Memuat informasi akun...
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <AlertCircle
                size={20}
                className="mt-0.5 shrink-0 text-red-500"
              />

              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Gagal Memuat Informasi Akun
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-4 text-sm font-semibold text-[#102C62] hover:underline"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Account Information */}
        {!loading && !error && user && (
          <>
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-[#EDF1F6] text-[#102C62]">
                    <UserRound size={20} />
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-[#102C62]">
                      Account Information
                    </h2>

                    <p className="mt-0.5 text-xs text-slate-500">
                      Informasi akun administrator yang sedang login.
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {/* Name */}
                <div className="grid gap-2 px-6 py-5 sm:grid-cols-[200px_1fr] sm:items-center">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <UserRound size={16} />
                    Account Name
                  </div>

                  <p className="text-sm font-semibold text-slate-800">
                    {user.name || "-"}
                  </p>
                </div>

                {/* Email */}
                <div className="grid gap-2 px-6 py-5 sm:grid-cols-[200px_1fr] sm:items-center">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Mail size={16} />
                    Email Address
                  </div>

                  <p className="break-all text-sm font-semibold text-slate-800">
                    {user.email || "-"}
                  </p>
                </div>

                {/* Role */}
                <div className="grid gap-2 px-6 py-5 sm:grid-cols-[200px_1fr] sm:items-center">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <ShieldCheck size={16} />
                    Account Role
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-2 border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#102C62]">
                      <CheckCircle2 size={14} />
                      {roleLabel}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Logout */}
            <section className="rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                    <LogOut size={19} />
                  </div>

                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      Logout
                    </h2>

                    <p className="mt-1 max-w-lg text-sm leading-6 text-slate-500">
                      Keluar dari akun administrator CMS COMTRONICS.
                      Lu perlu login kembali untuk mengakses dashboard.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-red-200 bg-white px-4 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loggingOut ? (
                    <>
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                      />
                      Logging out...
                    </>
                  ) : (
                    <>
                      <LogOut size={16} />
                      Logout
                    </>
                  )}
                </button>
              </div>

              {logoutError && (
                <div className="border-t border-red-100 bg-red-50 px-6 py-3">
                  <p className="text-sm text-red-600">
                    {logoutError}
                  </p>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
