<?php
    include 'includes/header.php';
?>



<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">
    
    <!-- =============================== FOOTER SECTION =============================== -->
    <div id="page-footer" >
        <div class="section-header-bar">
            <div class="section-title-big">🔗 Footer</div>
            <button class="btn-primary-grad" onclick="saveFooter()">💾 Sauvegarder</button>
        </div>
        <div class="row row-gap-20">
            <div class="col-lg-6">
                <div class="glass-card mb-4">
                    <div class="card-header-custom">
                        <div class="card-title-custom"><div class="title-icon">ℹ️</div> Infos Footer</div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Description courte</label>
                            <textarea class="form-control-custom" rows="2">Le plus grand événement emploi d'Algérie. Sétif, 15-16 Octobre 2026.</textarea>
                        </div>
                        <div class="mb-3">
                            <label class="form-label-custom">Copyright</label>
                            <input type="text" class="form-control-custom" value="© 2026 Algeria Job Summit. Tous droits réservés.">
                        </div>
                        <div class="mb-3">
                            <label class="form-label-custom">Newsletter — Texte d'invitation</label>
                            <input type="text" class="form-control-custom" value="Restez informé des dernières actualités">
                        </div>
                        <div class="flex-center gap-8 mt-2">
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                            <span style="font-size:13px;color:var(--text-gray);">Activer la newsletter</span>
                        </div>
                    </div>
                </div>
                <div class="glass-card">
                    <div class="card-header-custom">
                        <div class="card-title-custom"><div class="title-icon">🔗</div> Liens de navigation</div>
                    </div>
                    <div class="card-body-custom">
                        <div class="footer-links-grid" id="footer-links-grid">
                            <div class="footer-link-item"><span class="drag-handle">⠿</span>Accueil</div>
                            <div class="footer-link-item"><span class="drag-handle">⠿</span>À propos</div>
                            <div class="footer-link-item"><span class="drag-handle">⠿</span>Intervenants</div>
                            <div class="footer-link-item"><span class="drag-handle">⠿</span>Programme</div>
                            <div class="footer-link-item"><span class="drag-handle">⠿</span>Billets</div>
                            <div class="footer-link-item"><span class="drag-handle">⠿</span>Contact</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="glass-card">
                    <div class="card-header-custom">
                        <div class="card-title-custom"><div class="title-icon">📱</div> Réseaux sociaux</div>
                    </div>
                    <div class="card-body-custom">
                        <div class="social-link-row">
                            <div class="social-icon-badge" style="background:rgba(29,161,242,0.15);">🐦</div>
                            <div style="flex:1;">
                                 <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Twitter / X</div>
                                 <input type="url" class="form-control-custom" value="https://twitter.com/algeriajobsummit">
                            </div>
                            <label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label>
                        </div>
                        <div class="social-link-row">
                            <div class="social-icon-badge" style="background:rgba(10,102,194,0.15);">💼</div>
                            <div style="flex:1;">
                                 <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">LinkedIn</div>
                                 <input type="url" class="form-control-custom" value="https://www.linkedin.com/company/carrefour-emploi-et-formation-dz/">
                            </div>
                            <label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label>
                        </div>
                        <div class="social-link-row">
                            <div class="social-icon-badge" style="background:rgba(225,48,108,0.15);">📸</div>
                            <div style="flex:1;">
                                 <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Instagram</div>
                                 <input type="url" class="form-control-custom" value="https://www.instagram.com/algeriajobsummit?igsh=MTRzNjdmNmpuZ296Mg%3D%3D&utm_source=qr">
                            </div>
                            <label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label>
                        </div>
                        <div class="social-link-row">
                            <div class="social-icon-badge" style="background:rgba(24,119,242,0.15);">📘</div>
                            <div style="flex:1;">
                                 <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Facebook</div>
                                 <input type="url" class="form-control-custom" value="https://www.facebook.com/share/1TWX3sDvTP/?mibextid=wwXIfr">
                            </div>
                            <label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label>
                        </div>
                        <div class="social-link-row">
                            <div class="social-icon-badge" style="background:rgba(0,0,0,0.15);">🎵</div>
                            <div style="flex:1;">
                                <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">TikTok</div>
                                <input type="url" class="form-control-custom" value="https://www.tiktok.com/@algeriajobsummit?_r=1&_t=ZS-95GBXSx0N7N">
                            </div>
                            <label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label>
                        </div>
                        <div class="social-link-row">
                            <div class="social-icon-badge" style="background:rgba(255,0,0,0.12);">▶️</div>
                            <div style="flex:1;">
                                 <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">YouTube</div>
                                 <input type="url" class="form-control-custom" placeholder="https://youtube.com/...">
                            </div>
                            <label class="toggle-switch"><input type="checkbox"><span class="toggle-slider"></span></label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<?php
    include('includes/footer.php');
?>
</body>
</html>
