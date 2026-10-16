// ============================================================
// ALGERIA JOB SUMMIT 2026 – ADMIN PANEL – MAIN JS
// ============================================================

const Admin = {
  currentLang: "fr",
  currentPage: "dashboard",

  // ---- TRANSLATIONS ----
  i18n: {
    fr: {
      dashboard: "Tableau de bord",
      hero: "Section Hero",
      about: "À propos",
      speakers: "Intervenants",
      schedule: "Programme",
      tickets: "Billets",
      sponsors: "Sponsors",
      exhibitors: "Exposants",
      cta: "Appel à l'action",
      contact: "Contact",
      footer: "Pied de page",
      save: "Sauvegarder",
      cancel: "Annuler",
      add: "Ajouter",
      edit: "Modifier",
      delete: "Supprimer",
      confirm_delete: "Confirmer la suppression ?",
      saved: "Sauvegardé avec succès",
      deleted: "Supprimé avec succès",
      added: "Ajouté avec succès",
      updated: "Mis à jour avec succès",
      error: "Une erreur est survenue",
      upload_img: "Cliquez ou glissez une image",
      search: "Rechercher...",
      actions: "Actions",
      status: "Statut",
      name: "Nom",
      title: "Titre",
      description: "Description",
      type: "Type",
      price: "Prix",
      date: "Date",
      time: "Heure",
      location: "Lieu",
      email: "Email",
      phone: "Téléphone",
      website: "Site web",
      linkedin: "LinkedIn",
      twitter: "Twitter",
      active: "Actif",
      inactive: "Inactif",
      featured: "Mis en avant",
      total_registrations: "Inscriptions totales",
      total_revenue: "Revenus totaux",
      active_speakers: "Intervenants actifs",
      sponsors_count: "Sponsors",
      overview: "Vue d'ensemble",
      analytics: "Analytique",
      quick_actions: "Actions rapides",
      recent_activity: "Activité récente",
      manage_section: "Gérer la section",
      preview: "Aperçu",
      settings: "Paramètres",
      subtitle: "Sous-titre",
      badge: "Badge",
      image: "Image",
      features: "Caractéristiques",
      company: "Entreprise",
      category: "Catégorie",
      recommended: "Recommandé",
      capacity: "Capacité",
      available: "Disponible",
      sold_out: "Épuisé",
      gold: "Or",
      silver: "Argent",
      bronze: "Bronze",
      platinum: "Platine",
      welcome: "Bienvenue,",
      admin: "Administrateur",
      last_updated: "Dernière mise à jour",
      just_now: "À l'instant",
    },
    en: {
      dashboard: "Dashboard",
      hero: "Hero Section",
      about: "About",
      speakers: "Speakers",
      schedule: "Schedule",
      tickets: "Tickets",
      sponsors: "Sponsors",
      exhibitors: "Exhibitors",
      cta: "Call to Action",
      contact: "Contact",
      footer: "Footer",
      save: "Save",
      cancel: "Cancel",
      add: "Add",
      edit: "Edit",
      delete: "Delete",
      confirm_delete: "Confirm deletion?",
      saved: "Saved successfully",
      deleted: "Deleted successfully",
      added: "Added successfully",
      updated: "Updated successfully",
      error: "An error occurred",
      upload_img: "Click or drag an image",
      search: "Search...",
      actions: "Actions",
      status: "Status",
      name: "Name",
      title: "Title",
      description: "Description",
      type: "Type",
      price: "Price",
      date: "Date",
      time: "Time",
      location: "Location",
      email: "Email",
      phone: "Phone",
      website: "Website",
      linkedin: "LinkedIn",
      twitter: "Twitter",
      active: "Active",
      inactive: "Inactive",
      featured: "Featured",
      total_registrations: "Total Registrations",
      total_revenue: "Total Revenue",
      active_speakers: "Active Speakers",
      sponsors_count: "Sponsors",
      overview: "Overview",
      analytics: "Analytics",
      quick_actions: "Quick Actions",
      recent_activity: "Recent Activity",
      manage_section: "Manage Section",
      preview: "Preview",
      settings: "Settings",
      subtitle: "Subtitle",
      badge: "Badge",
      image: "Image",
      features: "Features",
      company: "Company",
      category: "Category",
      recommended: "Recommended",
      capacity: "Capacity",
      available: "Available",
      sold_out: "Sold Out",
      gold: "Gold",
      silver: "Silver",
      bronze: "Bronze",
      platinum: "Platinum",
      welcome: "Welcome,",
      admin: "Administrator",
      last_updated: "Last updated",
      just_now: "Just now",
    },
    ar: {
      dashboard: "لوحة التحكم",
      hero: "قسم البطل",
      about: "عن الحدث",
      speakers: "المتحدثون",
      schedule: "البرنامج",
      tickets: "التذاكر",
      sponsors: "الرعاة",
      exhibitors: "العارضون",
      cta: "نداء للعمل",
      contact: "اتصل بنا",
      footer: "التذييل",
      save: "حفظ",
      cancel: "إلغاء",
      add: "إضافة",
      edit: "تعديل",
      delete: "حذف",
      confirm_delete: "تأكيد الحذف؟",
      saved: "تم الحفظ بنجاح",
      deleted: "تم الحذف بنجاح",
      added: "تمت الإضافة بنجاح",
      updated: "تم التحديث بنجاح",
      error: "حدث خطأ",
      upload_img: "انقر أو اسحب صورة",
      search: "بحث...",
      actions: "إجراءات",
      status: "الحالة",
      name: "الاسم",
      title: "العنوان",
      description: "الوصف",
      type: "النوع",
      price: "السعر",
      date: "التاريخ",
      time: "الوقت",
      location: "الموقع",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      website: "الموقع الإلكتروني",
      linkedin: "لينكدإن",
      twitter: "تويتر",
      active: "نشط",
      inactive: "غير نشط",
      featured: "مميز",
      total_registrations: "إجمالي التسجيلات",
      total_revenue: "إجمالي الإيرادات",
      active_speakers: "المتحدثون النشطون",
      sponsors_count: "الرعاة",
      overview: "نظرة عامة",
      analytics: "التحليلات",
      quick_actions: "إجراءات سريعة",
      recent_activity: "النشاط الأخير",
      manage_section: "إدارة القسم",
      preview: "معاينة",
      settings: "الإعدادات",
      subtitle: "العنوان الفرعي",
      badge: "الشارة",
      image: "الصورة",
      features: "الميزات",
      company: "الشركة",
      category: "الفئة",
      recommended: "موصى به",
      capacity: "السعة",
      available: "متاح",
      sold_out: "نفذ",
      gold: "ذهب",
      silver: "فضة",
      bronze: "برونز",
      platinum: "بلاتين",
      welcome: "مرحباً،",
      admin: "المسؤول",
      last_updated: "آخر تحديث",
      just_now: "الآن",
    },
  },

  t(key) {
    return this.i18n[this.currentLang]?.[key] || key;
  },

  // ---- NAVIGATION ----
  navigate(url, push = true) {
    const mainContent = document.querySelector(".main-content");
    if (!mainContent) {
        window.location.href = url;
        return;
    }
    
    // Add brief loading effect
    mainContent.style.opacity = '0.5';

    fetch(url)
      .then(res => {
          if (res.redirected) {
              window.location.href = res.url;
              throw new Error("Redirected");
          }
          return res.text();
      })
      .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");
        
        const newMain = doc.querySelector(".main-content");
        if (newMain) {
            mainContent.innerHTML = newMain.innerHTML;
            mainContent.style.opacity = '1';

            // Force hidden on any new modals that might have come with the content
            mainContent.querySelectorAll('.modal-overlay').forEach(m => {
                m.classList.remove('show');
                m.style.setProperty('display', 'none', 'important');
            });

            // Remove any previously injected page scripts
            document.querySelectorAll('script[data-page-script]').forEach(s => s.remove());

            // Update title
            document.title = doc.title;

            // Update sidebar active state
            const currentPath = url.split('/').pop() || 'dashboard.php';
            document.querySelectorAll(".nav-link").forEach(l => {
                const href = l.getAttribute("href");
                if (href && (href === currentPath || (currentPath === '' && href === 'dashboard.php'))) {
                    l.classList.add("active");
                } else {
                    l.classList.remove("active");
                }
            });

            // Re-initialize page-specific scripts
            // We search for ALL scripts in the body, excluding libraries
            const bodyScripts = doc.querySelectorAll("body script");
            
            // Track already loaded global variables to prevent redeclaration
            const loadedGlobals = new Set();
            
            bodyScripts.forEach(oldScript => {
                const src = oldScript.getAttribute("src") || "";
                
                // Skip library scripts we already have
                if (src && (
                    src.includes("jquery") || 
                    src.includes("bootstrap") || 
                    src.includes("datatables") || 
                    src.includes("Chart.js") || 
                    src.includes("admin.js") || 
                    src.includes("sections.js") ||
                    src.includes("sweetalert") ||
                    src.includes("jqueryui")
                )) return;

                // Check for inline scripts that might declare global variables
                const scriptContent = oldScript.innerHTML || "";
                const varDeclarations = scriptContent.match(/(?:const|let|var)\s+(\w+)/g);
                if (varDeclarations) {
                    const hasDuplicates = varDeclarations.some(decl => {
                        const varName = decl.replace(/(?:const|let|var)\s+/, '');
                        if (loadedGlobals.has(varName)) return true;
                        loadedGlobals.add(varName);
                        return false;
                    });
                    if (hasDuplicates) return; // Skip this script to avoid duplicates
                }

                // Create a clean execution script
                const newScript = document.createElement("script");
                newScript.setAttribute("data-page-script", "true");
                
                // Copy all attributes
                Array.from(oldScript.attributes).forEach(attr => {
                    if (attr.name !== 'data-page-script') {
                        newScript.setAttribute(attr.name, attr.value);
                    }
                });

                // Copy content
                if (oldScript.innerHTML) {
                    newScript.textContent = oldScript.innerHTML;
                }

                // If it's an external script (non-library), append it
                // If it's inline, append it
                document.body.appendChild(newScript);
            });


            if (push) {
                history.pushState({ url: url }, doc.title, url);
            }

            // Figure out page name from URL
            let page = url.replace(".php", "");
            if (page === "" || page === "index" || page.includes("/")) {
                let parts = url.split("/");
                page = parts[parts.length - 1].replace(".php", "") || "dashboard";
            }
            this.currentPage = page;

            // Trigger init logic
            if (page === "dashboard" && typeof DashboardCharts !== "undefined") {
                 setTimeout(() => DashboardCharts.init(), 200);
            }
            if (typeof SectionInits !== "undefined" && SectionInits[page]) {
                 SectionInits[page]();
            }

            // Close mobile sidebar
            document.querySelector(".sidebar")?.classList.remove("mobile-open");
            document.querySelector(".sidebar-overlay")?.classList.remove("show");
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            window.location.href = url; // Fallback
        }
      })
      .catch(err => {
         if (err.message !== "Redirected") {
             console.error("Navigation error:", err);
             window.location.href = url;
         }
      });
  },

  // ---- TOAST ----
  toast(type, title, msg, duration = 4000) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const icons = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
    const toast = document.createElement("div");
    toast.className = `custom-toast ${type}`;
    toast.innerHTML = `
            <div class="toast-icon">${icons[type] || "ℹ️"}</div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                ${msg ? `<div class="toast-msg">${msg}</div>` : ""}
            </div>
            <span class="toast-close" onclick="this.parentElement.remove()">✕</span>
        `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = "toastSlideOut 0.3s ease forwards";
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ---- LANGUAGE ----
  setLang(lang) {
    this.currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    // Update lang selector display
    const flags = { fr: "🇫🇷", en: "🇬🇧", ar: "🇩🇿" };
    const names = { fr: "Français", en: "English", ar: "العربية" };
    const flagEl = document.getElementById("current-lang-flag");
    const nameEl = document.getElementById("current-lang-name");
    if (flagEl) flagEl.textContent = flags[lang];
    if (nameEl) nameEl.textContent = names[lang];
    document.querySelectorAll(".lang-option").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === lang);
    });
    document.querySelector(".lang-dropdown")?.classList.remove("show");
    // Translate all data-i18n elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const translation = this.t(key);
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = translation;
      } else {
        el.textContent = translation;
      }
    });
    this.toast(
      "info",
      lang === "ar"
        ? "تم تغيير اللغة"
        : lang === "en"
          ? "Language changed"
          : "Langue changée",
      "",
      2000,
    );
  },

  // ---- MODAL ----
  openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.add("show");
      modal.style.setProperty("display", "flex", "important");
      modal.style.visibility = "visible";
      modal.style.opacity = "1";
      document.body.style.overflow = "hidden";
    }
  },
  closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove("show");
      document.body.style.overflow = "";
      setTimeout(() => { if (!modal.classList.contains("show")) modal.style.display = "none"; }, 300);
    }
  },
  closeAllModals() {
    document.querySelectorAll(".modal-overlay.show").forEach((m) => {
      m.classList.remove("show");
      setTimeout(() => { if (!m.classList.contains("show")) m.style.display = "none"; }, 300);
    });
    document.body.style.overflow = "";
  },

  // ---- IMAGE UPLOAD ----
  setupImageUpload(inputId, previewId, areaId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    const area = document.getElementById(areaId);
    if (!input || !preview || !area) return;

    const handleFile = (file) => {
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        preview.src = e.target.result;
        preview.style.display = "block";
        area.querySelector(".upload-icon").style.display = "none";
        area.querySelector(".upload-text").textContent = file.name;
      };
      reader.readAsDataURL(file);
    };
    input.addEventListener("change", (e) => handleFile(e.target.files[0]));
    area.addEventListener("click", () => input.click());
    area.addEventListener("dragover", (e) => {
      e.preventDefault();
      area.classList.add("dragover");
    });
    area.addEventListener("dragleave", () => area.classList.remove("dragover"));
    area.addEventListener("drop", (e) => {
      e.preventDefault();
      area.classList.remove("dragover");
      handleFile(e.dataTransfer.files[0]);
    });
  },

  // ---- CONFIRM DELETE ----
  confirmDelete(msg, onConfirm) {
    if (typeof msg === 'function') {
      onConfirm = msg;
      msg = this.t("confirm_delete");
    }
    if (confirm(msg || this.t("confirm_delete"))) onConfirm();
  },

  // ---- INIT ----
  init() {
    // Sidebar toggle
    document.getElementById("sidebar-toggle")?.addEventListener("click", () => {
      document.querySelector(".sidebar")?.classList.toggle("mobile-open");
      document.querySelector(".sidebar-overlay")?.classList.toggle("show");
    });
    document
      .querySelector(".sidebar-overlay")
      ?.addEventListener("click", () => {
        document.querySelector(".sidebar")?.classList.remove("mobile-open");
        document.querySelector(".sidebar-overlay")?.classList.remove("show");
      });

    // Nav links intercept (now using delegation on document)
    document.body.addEventListener("click", (e) => {
      const link = e.target.closest(".nav-link");
      if (link) {
          const url = link.getAttribute("href");
          if (url && url !== "logout.php" && !url.startsWith("#") && !url.startsWith("http")) {
              e.preventDefault();
              this.navigate(url);
          }
      }
    });

    // Handle back/forward buttons
    window.addEventListener("popstate", (e) => {
        if (e.state && e.state.url) {
            this.navigate(e.state.url, false);
        } else {
            let page = window.location.pathname.split('/').pop() || "dashboard.php";
            this.navigate(page, false);
        }
    });

    // Language toggle
    document.querySelector(".lang-selector")?.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelector(".lang-dropdown")?.classList.toggle("show");
    });
    document.querySelectorAll(".lang-option").forEach((opt) => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        this.setLang(opt.dataset.lang);
      });
    });
    document.addEventListener("click", () => {
      document.querySelector(".lang-dropdown")?.classList.remove("show");
    });

    // Close modals on overlay click using event delegation for dynamic content
    document.body.addEventListener("click", (e) => {
      if (e.target.classList.contains("modal-overlay")) {
        this.closeAllModals();
      }
    });

    // Set initial title and state
    if (!history.state) {
        let currentPageUrl = window.location.pathname.split('/').pop() || "dashboard.php";
        history.replaceState({ url: currentPageUrl }, document.title, window.location.href);
        // Manage active class initially
        document.querySelectorAll(".nav-link").forEach(l => {
            const href = l.getAttribute("href");
            if (href && href === currentPageUrl) {
                l.classList.add("active");
            }
        });
    }

    // Init charts after a small delay
    setTimeout(() => {
      if (typeof DashboardCharts !== "undefined") DashboardCharts.init();
    }, 200);

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => this.toggleTheme());
      this.updateThemeUI();
    }
  },

  toggleTheme() {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("admin-theme", isDark ? "dark" : "light");
    this.updateThemeUI();
    // Re-init charts to update colors if needed
    if (typeof DashboardCharts !== "undefined") DashboardCharts.init();
  },

  updateThemeUI() {
    const isDark = document.body.classList.contains("dark-theme");
    const lightIcon = document.querySelector(".theme-icon-light");
    const darkIcon = document.querySelector(".theme-icon-dark");
    if (lightIcon && darkIcon) {
      // If it is DARK now, show the SUN icon to switch to light
      // If it is LIGHT now, show the MOON icon to switch to dark
      lightIcon.style.display = isDark ? "inline-block" : "none";
      darkIcon.style.display = isDark ? "none" : "inline-block";
    }
  },

  initRegistrationNotifications() {
    const btn = document.getElementById("notifications-btn");
    const panel = document.getElementById("notif-panel");
    const list = document.getElementById("notif-list");
    const count = document.getElementById("notif-count");
    if (!btn || !panel || !list || !count) return;

    const typeLabel = (type) => {
      if (type === "sponsor") return "Sponsor";
      if (type === "exposant") return "Exposant";
      return "Visiteur";
    };

    const formatAgo = (rawDate) => {
      const dt = new Date(rawDate);
      if (Number.isNaN(dt.getTime())) return "";
      const diffMs = Date.now() - dt.getTime();
      const min = Math.floor(diffMs / 60000);
      if (min < 1) return "A l'instant";
      if (min < 60) return `Il y a ${min} min`;
      const h = Math.floor(min / 60);
      if (h < 24) return `Il y a ${h} h`;
      const d = Math.floor(h / 24);
      return `Il y a ${d} j`;
    };

    const escapeHtml = (value) => {
      return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const renderRows = (rows) => {
      if (!rows || !rows.length) {
        list.innerHTML = '<div class="notif-item">Aucune inscription recente.</div>';
        return;
      }
      list.innerHTML = rows.map((row) => `
        <div class="notif-item">
          <div class="notif-item-type">${escapeHtml(typeLabel(row.reg_type))}</div>
          <div class="notif-item-label">${escapeHtml(row.label || "-")}</div>
          <div class="notif-item-email">${escapeHtml(row.email || "-")}</div>
          <div class="notif-item-time">${escapeHtml(formatAgo(row.created_at))}</div>
        </div>
      `).join("");
    };

    const fetchNotifications = () => {
      fetch("assets/php/notifications/get_registration_notifications.php")
        .then((res) => res.json())
        .then((res) => {
          if (res.status !== "success") return;
          const unread = Number(res.unread_count || 0);
          if (unread > 0) {
            count.style.display = "inline-block";
            count.textContent = unread > 99 ? "99+" : String(unread);
          } else {
            count.style.display = "none";
          }
          renderRows(res.data || []);
        })
        .catch(() => {});
    };

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      panel.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!panel.contains(e.target) && !btn.contains(e.target)) {
        panel.classList.remove("show");
      }
    });

    fetchNotifications();
    setInterval(fetchNotifications, 30000);
  },
};


// ---- SECTION INITS REGISTRY ----
const SectionInits = {};

// Boot
document.addEventListener("DOMContentLoaded", () => Admin.init());
document.addEventListener("DOMContentLoaded", () => Admin.initRegistrationNotifications());
