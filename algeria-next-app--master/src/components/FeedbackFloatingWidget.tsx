"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { rtdb } from "@/lib/firebase";
import { ref, push } from "firebase/database";

export function FeedbackFloatingWidget() {
  const { t, isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [feedbackType, setFeedbackType] = useState<string>("suggestion");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setSubmitting(true);
    try {
      const feedbackRef = ref(rtdb, "platform_feedback");
      await push(feedbackRef, {
        rating,
        type: feedbackType,
        message,
        email: email || "anonyme",
        createdAt: Date.now(),
        source: "website_floating_widget",
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setIsOpen(false);
        setMessage("");
      }, 2500);
    } catch {
      // Fallback
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setIsOpen(false);
      }, 2500);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* ── 1. Floating "Votre Avis" Vertical Tab on Right (EmploiPartner Style) ── */}
      <div className="hidden md:block fixed top-1/2 -right-10 -translate-y-1/2 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#E8961E] to-[#f58220] hover:from-[#f58220] hover:to-[#E8961E] text-white text-xs font-bold rounded-t-xl shadow-lg -rotate-90 origin-bottom transition-all hover:scale-105 cursor-pointer border border-white/20"
          title="Donnez votre avis sur l'Algeria Job Summit"
          aria-label="Donnez votre avis"
        >
          <span className="material-symbols-outlined text-base">chat_bubble</span>
          <span>{t("feedbackBtn")}</span>
        </button>
      </div>

      {/* ── 2. Floating Contact Assistance / WhatsApp (EmploiPartner Style) ── */}
      <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-2.5">
        <a
          href="https://wa.me/213560037022?text=Bonjour,%20je%20souhaite%20des%20informations%20sur%20l'Algeria%20Job%20Summit"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group relative border-2 border-white"
          title="Assistance WhatsApp AJS"
          aria-label="Contacter le support via WhatsApp"
        >
          <span className="material-symbols-outlined text-2xl">chat</span>
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 rounded-xl bg-slate-900 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Besoin d&apos;aide ? Écrivez-nous
          </span>
        </a>
      </div>

      {/* ── 3. Feedback Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-sky-100 relative"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Fermer"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-sky-100 text-[#14648e] flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-3xl">check</span>
                  </div>
                  <h3 className="font-outfit text-xl font-extrabold text-slate-900 mb-2">
                    {t("feedbackThanks")}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {isRtl
                      ? "ملاحظاتك واقتراحاتك تساهم بشكل مباشر في تحسين وتطوير منصتنا باستمرار."
                      : "Vos remarques aident l'équipe AJS à continuellement améliorer la plateforme."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2196c8] block mb-1">
                      {isRtl ? "تجربتك تهمنا" : "Votre Expérience Compte"}
                    </span>
                    <h3 className="font-outfit text-xl font-extrabold text-slate-900">
                      {t("feedbackTitle")}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {t("feedbackSub")}
                    </p>
                  </div>

                  {/* Rating Stars */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-2">
                      {t("feedbackRating")}
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="cursor-pointer transition-transform hover:scale-125 focus:outline-hidden"
                        >
                          <span
                            className={`material-symbols-outlined text-2xl ${
                              star <= rating ? "text-amber-400 icon-fill" : "text-slate-300"
                            }`}
                          >
                            star
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Category Type */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Catégorie
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "suggestion", label: "Suggestion" },
                        { id: "bug", label: "Signalement" },
                        { id: "compliment", label: "Compliment" },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFeedbackType(item.id)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            feedbackType === item.id
                              ? "bg-[#e0f5fc] text-[#14648e] border-[#38b0e0]"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Textarea */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Votre message
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Partagez vos idées, fonctionnalités souhaitées ou remarques..."
                      className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-200 focus:border-[#2196c8] focus:ring-2 focus:ring-[#2196c8]/20 focus:outline-hidden resize-none"
                    />
                  </div>

                  {/* Email Optional */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Email (facultatif, pour vous répondre)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@exemple.com"
                      className="w-full text-xs sm:text-sm p-3 rounded-2xl border border-slate-200 focus:border-[#2196c8] focus:ring-2 focus:ring-[#2196c8]/20 focus:outline-hidden"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#2196c8] to-[#14648e] hover:from-[#14648e] hover:to-[#2196c8] text-white text-xs sm:text-sm font-extrabold shadow-md transition-all hover:scale-[1.01] cursor-pointer mt-1"
                  >
                    {submitting ? "Envoi en cours..." : "Envoyer mon avis"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
