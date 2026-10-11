import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, push } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBS_s-Bh0mgv6X1qiMrKv7LlI6z8Ra8Szg",
  authDomain: "ajss-226ba.firebaseapp.com",
  databaseURL: "https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "ajss-226ba",
  storageBucket: "ajss-226ba.firebasestorage.app",
  messagingSenderId: "773685448922",
  appId: "1:773685448922:web:9f402d0506fc4ed4a055e3",
  measurementId: "G-4DJWL37SY2"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const sponsors = [
  { denomination: 'Saidal', logo: '/assets/images/sponsors/saidal.jpeg', website: 'https://www.saidal.dz', tier: 'Platinum', status: 'approved', createdAt: Date.now() },
  { denomination: 'Logitrans', logo: '/assets/images/sponsors/trans.jpeg', website: 'https://www.logitrans.dz', tier: 'Gold', status: 'approved', createdAt: Date.now() },
  { denomination: 'Etaford', logo: '/assets/images/sponsors/etaford.jpeg', website: 'https://www.etaford.edu.dz', tier: 'Gold', status: 'approved', createdAt: Date.now() },
  { denomination: 'Isosetel', logo: '/assets/images/sponsors/isosetel.jpeg', website: 'http://www.isosetel.dz', tier: 'Silver', status: 'approved', createdAt: Date.now() },
  { denomination: 'ScanEvent', logo: '/assets/images/sponsors/scanevent.jpeg', website: 'https://scanevent.dz', tier: 'Silver', status: 'approved', createdAt: Date.now() }
];

const exhibitors = [
  { denomination: "Axa Assurances", logo: "/assets/images/exposants/axa.jpeg", website: "https://www.axa.dz", status: 'approved', industry: 'Assurances', nom: 'AXA', prenom: 'Algerie', fonction: 'Recrutement', email: 'contact@axa.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "BNP Paribas", logo: "/assets/images/exposants/bnp.jpeg", website: "https://algeria.bnpparibas", status: 'approved', industry: 'Banque', nom: 'BNP', prenom: 'Paribas', fonction: 'Recrutement', email: 'jobs@bnpparibas.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "DHL", logo: "/assets/images/exposants/dhl.jpeg", website: "https://www.dhl.com", status: 'approved', industry: 'Logistique', nom: 'DHL', prenom: 'Express', fonction: 'RH', email: 'careers@dhl.com', phone: '021000000', createdAt: Date.now() },
  { denomination: "Djezzy", logo: "/assets/images/exposants/djezzy.jpeg", website: "https://www.djezzy.dz", status: 'approved', industry: 'Telecom', nom: 'Djezzy', prenom: 'OTA', fonction: 'RH', email: 'recrutement@djezzy.dz', phone: '0770850000', createdAt: Date.now() },
  { denomination: "Yassir", logo: "/assets/images/exposants/yassir.jpeg", website: "https://yassir.com", status: 'approved', industry: 'Technologie', nom: 'Yassir', prenom: 'App', fonction: 'RH', email: 'careers@yassir.com', phone: '0550000000', createdAt: Date.now() },
  { denomination: "Géant Electronics", logo: "/assets/images/exposants/geant.jpeg", website: "https://www.geant-dz.com", status: 'approved', industry: 'Electromenager', nom: 'Geant', prenom: 'Electronics', fonction: 'Recrutement', email: 'hr@geant-dz.com', phone: '035000000', createdAt: Date.now() },
  { denomination: "Iris", logo: "/assets/images/exposants/iris.jpeg", website: "https://www.iris.dz", status: 'approved', industry: 'Electromenager & Pneus', nom: 'Iris', prenom: 'Sat', fonction: 'RH', email: 'recrutement@iris.dz', phone: '035000000', createdAt: Date.now() },
  { denomination: "Insim", logo: "/assets/images/exposants/insim.jpeg", website: "https://insim-alger.com", status: 'approved', industry: 'Education', nom: 'Insim', prenom: 'Groupe', fonction: 'RH', email: 'contact@insim.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "SAA Assurances", logo: "/assets/images/exposants/saa.jpeg", website: "https://www.saa.dz", status: 'approved', industry: 'Assurances', nom: 'SAA', prenom: 'Assurances', fonction: 'RH', email: 'recrutement@saa.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Banque Al Salam", logo: "/assets/images/exposants/salam.jpeg", website: "https://www.alsalam-algeria.com", status: 'approved', industry: 'Banque', nom: 'Al Salam', prenom: 'Bank', fonction: 'RH', email: 'recrutement@alsalam-algeria.com', phone: '021000000', createdAt: Date.now() },
  { denomination: "Bellat", logo: "/assets/images/exposants/bellat.jpeg", website: "https://www.bellat.com", status: 'approved', industry: 'Agroalimentaire', nom: 'Bellat', prenom: 'Groupe', fonction: 'RH', email: 'contact@bellat.com', phone: '025000000', createdAt: Date.now() },
  { denomination: "La Belle", logo: "/assets/images/exposants/labelle.jpeg", website: "http://www.labelle.dz", status: 'approved', industry: 'Agroalimentaire', nom: 'La Belle', prenom: 'Groupe', fonction: 'RH', email: 'contact@labelle.dz', phone: '025000000', createdAt: Date.now() },
  { denomination: "CNEP Banque", logo: "/assets/images/exposants/cnep.jpeg", website: "https://www.cnepbanque.dz", status: 'approved', industry: 'Banque', nom: 'CNEP', prenom: 'Bank', fonction: 'RH', email: 'recrutement@cnep.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "ACS", logo: "/assets/images/exposants/acs.jpeg", website: "https://www.acs.com", status: 'approved', industry: 'Services', nom: 'ACS', prenom: 'Holding', fonction: 'RH', email: 'contact@acs.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Advanced", logo: "/assets/images/exposants/advanced.jpeg", website: "https://www.advanced.dz", status: 'approved', industry: 'Technologie', nom: 'Advanced', prenom: 'Tech', fonction: 'RH', email: 'jobs@advanced.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Agence", logo: "/assets/images/exposants/agence.jpeg", website: "https://www.agence.dz", status: 'approved', industry: 'Communication', nom: 'Agence', prenom: 'Com', fonction: 'RH', email: 'contact@agence.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Aireport", logo: "/assets/images/exposants/aireport.jpeg", website: "https://www.airport-alger.dz", status: 'approved', industry: 'Transport', nom: 'SGSIA', prenom: 'Aeroport d Alger', fonction: 'RH', email: 'recrutement@aeroport-alger.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "BECE", logo: "/assets/images/exposants/bece.jpeg", website: "https://www.bece.dz", status: 'approved', industry: 'Services', nom: 'BECE', prenom: 'Bureau', fonction: 'RH', email: 'info@bece.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Candy", logo: "/assets/images/exposants/candy.jpeg", website: "https://www.candy.dz", status: 'approved', industry: 'Agroalimentaire', nom: 'Candy', prenom: 'Maison', fonction: 'RH', email: 'contact@candy.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Capital", logo: "/assets/images/exposants/capital.jpeg", website: "https://www.capital.dz", status: 'approved', industry: 'Finance', nom: 'Capital', prenom: 'Invest', fonction: 'RH', email: 'contact@capital.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Capris", logo: "/assets/images/exposants/capris.jpeg", website: "https://www.capris.dz", status: 'approved', industry: 'Services', nom: 'Capris', prenom: 'Group', fonction: 'RH', email: 'contact@capris.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Cetic", logo: "/assets/images/exposants/cetic.jpeg", website: "https://www.cetic.dz", status: 'approved', industry: 'Technologie', nom: 'CETIC', prenom: 'Centre', fonction: 'RH', email: 'contact@cetic.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Come", logo: "/assets/images/exposants/come.jpeg", website: "https://www.come.dz", status: 'approved', industry: 'Communication', nom: 'Come', prenom: 'Event', fonction: 'RH', email: 'contact@come.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Correct", logo: "/assets/images/exposants/correct.jpeg", website: "https://www.correct.dz", status: 'approved', industry: 'Services', nom: 'Correct', prenom: 'Services', fonction: 'RH', email: 'contact@correct.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "CPH", logo: "/assets/images/exposants/cph.jpeg", website: "https://www.cph.dz", status: 'approved', industry: 'Pharmaceutique', nom: 'CPH', prenom: 'Lab', fonction: 'RH', email: 'contact@cph.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "CRB", logo: "/assets/images/exposants/crb.jpeg", website: "https://www.crb.dz", status: 'approved', industry: 'Services', nom: 'CRB', prenom: 'Consulting', fonction: 'RH', email: 'contact@crb.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Credit", logo: "/assets/images/exposants/credit.jpeg", website: "https://www.credit.dz", status: 'approved', industry: 'Finance', nom: 'Credit', prenom: 'Bank', fonction: 'RH', email: 'contact@credit.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "CTMC", logo: "/assets/images/exposants/ctmc.jpeg", website: "https://www.ctmc.dz", status: 'approved', industry: 'Industrie', nom: 'CTMC', prenom: 'Ciment', fonction: 'RH', email: 'contact@ctmc.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Emploi Services", logo: "/assets/images/exposants/emploiservices.jpeg", website: "https://www.emploiservices-dz.com", status: 'approved', industry: 'Recrutement', nom: 'Emploi', prenom: 'Services', fonction: 'RH', email: 'contact@emploiservices.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "ENNA", logo: "/assets/images/exposants/enna.jpeg", website: "https://www.enna.dz", status: 'approved', industry: 'Transport Aérien', nom: 'ENNA', prenom: 'Navigation', fonction: 'RH', email: 'contact@enna.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "GD Trading", logo: "/assets/images/exposants/gdtrading.jpeg", website: "https://www.gdtrading.dz", status: 'approved', industry: 'Commerce', nom: 'GD', prenom: 'Trading', fonction: 'RH', email: 'contact@gdtrading.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Global", logo: "/assets/images/exposants/global.jpeg", website: "https://www.global.dz", status: 'approved', industry: 'Services', nom: 'Global', prenom: 'Group', fonction: 'RH', email: 'contact@global.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Hafdh", logo: "/assets/images/exposants/hafdh.jpeg", website: "https://www.hafdh.dz", status: 'approved', industry: 'Services', nom: 'Hafdh', prenom: 'Group', fonction: 'RH', email: 'contact@hafdh.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "IMA", logo: "/assets/images/exposants/ima.jpeg", website: "https://www.ima.dz", status: 'approved', industry: 'Services', nom: 'IMA', prenom: 'Institute', fonction: 'RH', email: 'contact@ima.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "INPED", logo: "/assets/images/exposants/inped.jpeg", website: "https://www.inped.edu.dz", status: 'approved', industry: 'Education', nom: 'INPED', prenom: 'Management', fonction: 'RH', email: 'contact@inped.dz', phone: '024000000', createdAt: Date.now() },
  { denomination: "Kampus", logo: "/assets/images/exposants/kampus.jpeg", website: "https://www.kampus.dz", status: 'approved', industry: 'Education', nom: 'Kampus', prenom: 'Algerie', fonction: 'RH', email: 'contact@kampus.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Kids", logo: "/assets/images/exposants/kids.jpeg", website: "https://www.kids.dz", status: 'approved', industry: 'Services', nom: 'Kids', prenom: 'Club', fonction: 'RH', email: 'contact@kids.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Kotama", logo: "/assets/images/exposants/kotama.jpeg", website: "https://www.kotama.dz", status: 'approved', industry: 'Agroalimentaire', nom: 'Kotama', prenom: 'Huiles', fonction: 'RH', email: 'contact@kotama.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Kynex", logo: "/assets/images/exposants/kynex.jpeg", website: "https://www.kynex.dz", status: 'approved', industry: 'Services', nom: 'Kynex', prenom: 'Group', fonction: 'RH', email: 'contact@kynex.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Leader", logo: "/assets/images/exposants/leader.jpeg", website: "https://www.leader.dz", status: 'approved', industry: 'Services', nom: 'Leader', prenom: 'Group', fonction: 'RH', email: 'contact@leader.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Leasing", logo: "/assets/images/exposants/leasing.jpeg", website: "https://www.leasing.dz", status: 'approved', industry: 'Finance', nom: 'Leasing', prenom: 'Algerie', fonction: 'RH', email: 'contact@leasing.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Logitrans", logo: "/assets/images/exposants/logitrans.jpeg", website: "https://www.logitrans.dz", status: 'approved', industry: 'Logistique', nom: 'Logitrans', prenom: 'Transport', fonction: 'RH', email: 'contact@logitrans.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "LSP", logo: "/assets/images/exposants/lsp.jpeg", website: "https://www.lsp.dz", status: 'approved', industry: 'Services', nom: 'LSP', prenom: 'Group', fonction: 'RH', email: 'contact@lsp.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "MMC", logo: "/assets/images/exposants/mmc.jpeg", website: "https://www.mmc.dz", status: 'approved', industry: 'Services', nom: 'MMC', prenom: 'Group', fonction: 'RH', email: 'contact@mmc.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "PMAT", logo: "/assets/images/exposants/pmat.jpeg", website: "https://www.pmat.dz", status: 'approved', industry: 'Agriculture', nom: 'PMAT', prenom: 'Materiel', fonction: 'RH', email: 'contact@pmat.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Ralantys", logo: "/assets/images/exposants/ralantys.jpeg", website: "https://www.ralantys.dz", status: 'approved', industry: 'Services', nom: 'Ralantys', prenom: 'Consulting', fonction: 'RH', email: 'contact@ralantys.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Royal", logo: "/assets/images/exposants/royal.jpeg", website: "https://www.royal.dz", status: 'approved', industry: 'Agroalimentaire', nom: 'Royal', prenom: 'Food', fonction: 'RH', email: 'contact@royal.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Sinaa", logo: "/assets/images/exposants/sinaa.jpeg", website: "https://www.sinaa.dz", status: 'approved', industry: 'Industrie', nom: 'Sinaa', prenom: 'Group', fonction: 'RH', email: 'contact@sinaa.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Soficlef", logo: "/assets/images/exposants/soficlef.jpeg", website: "https://www.soficlef.com", status: 'approved', industry: 'Industrie & Quincaillerie', nom: 'Soficlef', prenom: 'Algerie', fonction: 'RH', email: 'careers@soficlef.com', phone: '021000000', createdAt: Date.now() },
  { denomination: "Somiz", logo: "/assets/images/exposants/somiz.jpeg", website: "https://www.somiz.dz", status: 'approved', industry: 'Industrie', nom: 'Somiz', prenom: 'Group', fonction: 'RH', email: 'contact@somiz.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Soneltech", logo: "/assets/images/exposants/soneltech.jpeg", website: "https://www.soneltech.com", status: 'approved', industry: 'Technologie & Energie', nom: 'Soneltech', prenom: 'Algerie', fonction: 'RH', email: 'recrutement@soneltech.com', phone: '021000000', createdAt: Date.now() },
  { denomination: "Sophal", logo: "/assets/images/exposants/sophal.jpeg", website: "https://www.sophal.dz", status: 'approved', industry: 'Pharmaceutique', nom: 'Sophal', prenom: 'Laboratoires', fonction: 'RH', email: 'contact@sophal.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Syna", logo: "/assets/images/exposants/syna.jpeg", website: "https://www.syna.dz", status: 'approved', industry: 'Services', nom: 'Syna', prenom: 'Group', fonction: 'RH', email: 'contact@syna.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "Tafadis", logo: "/assets/images/exposants/tafadis.jpeg", website: "https://www.tafadis.dz", status: 'approved', industry: 'Industrie', nom: 'Tafadis', prenom: 'Raffinerie', fonction: 'RH', email: 'contact@tafadis.dz', phone: '021000000', createdAt: Date.now() },
  { denomination: "UVEDS", logo: "/assets/images/exposants/uveds.jpeg", website: "https://www.uveds.dz", status: 'approved', industry: 'Services', nom: 'UVEDS', prenom: 'Group', fonction: 'RH', email: 'contact@uveds.dz', phone: '021000000', createdAt: Date.now() }
];

async function seed() {
  console.log("Starting seed...");
  try {
    for (const s of sponsors) {
      const newRef = push(ref(db, 'sponsors'));
      await set(newRef, s);
      console.log(`Seeded sponsor: ${s.denomination}`);
    }
    for (const ex of exhibitors) {
      const newRef = push(ref(db, 'exhibitors'));
      await set(newRef, ex);
      console.log(`Seeded exhibitor: ${ex.denomination}`);
    }
    console.log("Seeding complete successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

seed();
