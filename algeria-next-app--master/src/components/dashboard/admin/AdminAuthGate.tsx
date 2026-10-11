"use client";

import React from "react";
import Link from "next/link";

interface AdminAuthGateProps {
  authMode: "login" | "init";
  setAuthMode: (mode: "login" | "init") => void;
  authError: string;
  setAuthError: (err: string) => void;
  authLoading: boolean;
  nameInput: string;
  setNameInput: (name: string) => void;
  emailInput: string;
  setEmailInput: (email: string) => void;
  passwordInput: string;
  setPasswordInput: (pwd: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({
  authMode,
  setAuthMode,
  authError,
  setAuthError,
  authLoading,
  nameInput,
  setNameInput,
  emailInput,
  setEmailInput,
  passwordInput,
  setPasswordInput,
  onSubmit,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center p-4 sm:p-6 font-sora relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#3662e3]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 group mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3662e3] to-[#2850ca] flex items-center justify-center shadow-lg shadow-[#3662e3]/25">
              <span className="material-symbols-outlined text-white text-2xl">admin_panel_settings</span>
            </div>
            <div className="text-left">
              <span className="font-bold text-slate-900 text-lg block leading-tight">
                Algeria Job Summit
              </span>
              <span className="text-[11px] font-bold text-[#3662e3] tracking-widest uppercase">
                Portail Administration Restreint
              </span>
            </div>
          </Link>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold mb-3">
            <span className="material-symbols-outlined text-sm">lock</span>
            <span>Accès réservé aux Administrateurs</span>
          </div>
          <p className="text-xs text-slate-500">
            Authentifiez-vous avec votre adresse email administrateur pour accéder à la console de supervision.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl">
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => {
                setAuthMode("login");
                setAuthError("");
              }}
              className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === "login"
                  ? "bg-[#3662e3] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Connexion Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode("init");
                setAuthError("");
              }}
              className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                authMode === "init"
                  ? "bg-[#3662e3] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Initialiser Accès Admin
            </button>
          </div>

          {authError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-3.5 rounded-xl mb-6 flex items-start gap-2.5">
              <span className="material-symbols-outlined text-rose-600 text-base shrink-0">error</span>
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-4">
            {authMode === "init" && (
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Nom de l&apos;Administrateur
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    person
                  </span>
                  <input
                    required
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Super Administrateur"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#3662e3] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Email Administrateur
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  mail
                </span>
                <input
                  required
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@algeriajobsummit.com"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#3662e3] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Mot de passe
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  lock
                </span>
                <input
                  required
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#3662e3] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[#3662e3] hover:bg-[#2850ca] text-white font-bold py-3.5 rounded-xl text-xs transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              {authLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Vérification des droits...</span>
                </>
              ) : (
                <>
                  <span>{authMode === "login" ? "Accéder à la Console Admin" : "Créer le Compte Administrateur"}</span>
                  <span className="material-symbols-outlined text-base">login</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-slate-700 transition-colors inline-flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            <span>Retour à l&apos;accueil public</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
