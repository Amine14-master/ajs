import re
with open(r'd:\transfer\ajs\ajs\src\pages\RegisterExhibitor.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove the telephone2, fix, fax block
content = re.sub(r'\{formData\.type === \'exhibitor\' && \(\s*<>\s*<div.*?</div>\s*<div.*?</div>\s*<div.*?</div>\s*</>\s*\)\}', '', content, flags=re.DOTALL)

# 2. Remove the logo block and make secteur col-span-12
logo_pattern = r'<div className=\"md:col-span-6\">\s*<label.*?Logo de l\'entreprise.*?</label>.*?</div>\s*</div>'
content = re.sub(logo_pattern, '', content, flags=re.DOTALL)

# Make secteur full width
content = content.replace('<div className=\"md:col-span-6\">\n<label className=\"block text-text-main font-semibold text-xs mb-1\">{t(\'register_exhibitor.form.secteur\'', '<div className=\"md:col-span-12\">\n<label className=\"block text-text-main font-semibold text-xs mb-1\">{t(\'register_exhibitor.form.secteur\'')

# 3. Update input classes globally
old_input_class = 'className=\"w-full bg-bg-card/50 border border-border-subtle rounded-lg px-3 py-2.5 text-sm text-text-main focus:border-primary-500 outline-none transition-colors\"'
new_input_class = 'className=\"w-full bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl px-4 py-3 text-sm text-text-main placeholder:text-gray-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 hover:border-primary-300 hover:bg-white outline-none transition-all shadow-sm\"'
content = content.replace(old_input_class, new_input_class)

# Select input specifically
old_select_class = 'className=\"w-full bg-bg-card/50 border border-border-subtle rounded-lg px-3 py-2.5 text-sm text-text-main focus:border-primary-500 outline-none transition-colors appearance-none\"'
new_select_class = 'className=\"w-full bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl px-4 py-3 text-sm text-text-main placeholder:text-gray-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 hover:border-primary-300 hover:bg-white outline-none transition-all shadow-sm appearance-none\"'
content = content.replace(old_select_class, new_select_class)

# Textarea
content = re.sub(r'className=\"w-full bg-bg-card/50.*?resize-none\"', 'className=\"w-full bg-white/70 backdrop-blur-md border border-gray-200 rounded-xl px-4 py-3 text-sm text-text-main placeholder:text-gray-400 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 hover:border-primary-300 hover:bg-white outline-none transition-all shadow-sm resize-none\"', content)

# 4. Update placeholders
content = content.replace("placeholder={t('register_exhibitor.form.denomination_ph', 'Raison sociale officielle')}", "placeholder='Ex: SARL Algeria Job Summit'")
content = content.replace("placeholder={t('register_exhibitor.form.adresse_ph', 'Adresse complète de l\\'entreprise')}", "placeholder='Ex: 12 Rue de l\\'Emploi, Centre des Conventions, Oran'")
content = content.replace('placeholder="05XX XX XX XX"', 'placeholder="Ex: 0555 12 34 56"')
content = content.replace("placeholder={t('register_exhibitor.form.email_ph', 'contact@entreprise.dz')}", "placeholder='Ex: contact@entreprise.dz'")
content = content.replace("placeholder={t('register_exhibitor.form.nom_ph', 'Nom')}", "placeholder='Ex: Dupont'")
content = content.replace("placeholder={t('register_exhibitor.form.prenom_ph', 'Prénom')}", "placeholder='Ex: Jean'")
content = content.replace("placeholder={t('register_exhibitor.form.fonction_ph', 'Ex: DRH, CEO...')}", "placeholder='Ex: DRH, CEO, Gérant...'")
content = content.replace("placeholder={t('register_exhibitor.form.secteur_ph', 'Choisissez un secteur')}", "placeholder='Ex: Informatique, BTP, Santé...'")
content = content.replace("placeholder='Ex: Besoins en électricité spécifiques, etc.'", "placeholder='Ex: Nous aurions besoin d\\'un emplacement proche de l\\'entrée.'")

# 5. Pack details update
old_packs = '''const packDetails = {
                    'Stand 9m²': 'Surface de 9m², cloisons, moquette, 1 table, 3 chaises, électricité, insertion catalogue.',
                    'Stand 12m²': "Surface de 12m², cloisons, moquette, banque d'accueil, table, chaises, électricité.",
                    'Stand 15m²': 'Surface de 15m² en angle, cloisons, moquette, mobilier complet, réserve de 1m².',
                    'Stand 18m²': 'Surface de 18m² premium, aménagement VIP, réserve, écran TV, visibilité.',
                    'Stand NU': "Surface brute uniquement. Aménagement et décoration à la charge de l'exposant.",
                    'Zone Incubateurs': 'Espace dédié aux startups. Format comptoir ou petit espace aménagé.',
                    'Sponsor Gold': 'Visibilité max, stand 18m², publipostage, logo sur les badges, prise de parole.',
                    'Sponsor Silver': 'Forte visibilité, stand 12m², mention dans la communication officielle.',
                    'Sponsor Bronze': "Visibilité standard, stand 9m², mention sur le site web et réseaux sociaux.",
                    'Sponsor Platinium': 'Exclusif, emplacement stratégique, visibilité sur tous les supports, conférence.'
                  };'''

new_packs = '''const packDetails = {
                    'Stand 9m²': 'Prix: 150 000 DZD HT. Surface 9m², cloisons, moquette, 1 table, 3 chaises, électricité.',
                    'Stand 12m²': "Prix: 190 000 DZD HT. Surface 12m², cloisons, moquette, banque d'accueil, chaises.",
                    'Stand 15m²': 'Prix: 240 000 DZD HT. Surface 15m² en angle, aménagement complet, réserve.',
                    'Stand 18m²': 'Prix: 290 000 DZD HT. Surface 18m² premium, aménagement VIP, écran TV.',
                    'Stand NU': "Prix: Sur devis. Surface brute uniquement. Aménagement par l'exposant.",
                    'Zone Incubateurs': 'Prix: Tarif startups. Espace dédié, comptoir ou petit espace aménagé.',
                    'Sponsor Gold': 'Prix: Sur devis. Visibilité max, stand 18m², logo badges, prise de parole.',
                    'Sponsor Silver': 'Prix: Sur devis. Forte visibilité, stand 12m², mention communication.',
                    'Sponsor Bronze': "Prix: Sur devis. Visibilité standard, stand 9m², réseaux sociaux.",
                    'Sponsor Platinium': 'Prix: Exclusif. Emplacement stratégique, visibilité maximale.'
                  };'''

content = content.replace(old_packs, new_packs)

# Make form container more attractive
content = content.replace('className="flex flex-col gap-5"', 'className="flex flex-col gap-6"')
content = content.replace('<div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl shadow-primary-900/5 relative z-10 border border-border-subtle">', '<div className="bg-white/90 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] relative z-10 border border-white">')

with open(r'd:\transfer\ajs\ajs\src\pages\RegisterExhibitor.jsx', 'w', encoding='utf-8') as f:
    f.write(content)
print('Done modifying RegisterExhibitor.jsx')
