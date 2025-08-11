-- Création de la base de données pour le système de gestion médicale
-- PostgreSQL Schema

-- Table Utilisateur (classe mère)
CREATE TABLE utilisateurs (
    id VARCHAR(50) PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    telephone VARCHAR(20),
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    type_utilisateur VARCHAR(20) NOT NULL CHECK (type_utilisateur IN ('MEDECIN', 'PATIENT'))
);

CREATE TABLE medecins (
    id VARCHAR(50) PRIMARY KEY REFERENCES utilisateurs(id) ON DELETE CASCADE,
    numero_ordre VARCHAR(50) UNIQUE NOT NULL,
    numero_RPPS VARCHAR(50) UNIQUE NOT NULL,
    specialite VARCHAR(100) NOT NULL,
    hopital VARCHAR(150),
    note_evaluation DOUBLE PRECISION DEFAULT 0,
    nb_consultations INTEGER DEFAULT 0
);

-- Table Patient (hérite d'Utilisateur)
CREATE TABLE patients (
    id VARCHAR(50) PRIMARY KEY REFERENCES utilisateurs(id) ON DELETE CASCADE,
    poids DOUBLE PRECISION,
    age INTEGER,
    taille DOUBLE PRECISION,
    facteur_rhesus VARCHAR(10),
    groupe_sanguin VARCHAR(5),
    numero_securite_sociale VARCHAR(50) UNIQUE
);

-- Table des allergies des patients
CREATE TABLE allergies (
    id SERIAL PRIMARY KEY,
    patient_id VARCHAR(50) REFERENCES patients(id) ON DELETE CASCADE,
    allergie VARCHAR(100) NOT NULL
);

-- Table ChefService
CREATE TABLE chefs_service (
    id VARCHAR(50) PRIMARY KEY REFERENCES medecins(id) ON DELETE CASCADE,
    service VARCHAR(100) NOT NULL,
    droits_admin BOOLEAN DEFAULT FALSE
);

-- Table ServiceAmbulance
CREATE TABLE services_ambulance (
    id VARCHAR(50) PRIMARY KEY,
    localisation VARCHAR(200) NOT NULL,
    disponibilite BOOLEAN DEFAULT TRUE,
    temps_estime INTEGER -- en minutes
);

-- Table Laboratoire
CREATE TABLE laboratoires (
    id VARCHAR(50) PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(200),
    horaires VARCHAR(100)
);

-- Table des analyses de laboratoire
CREATE TABLE tarifs_analyses (
    id SERIAL PRIMARY KEY,
    laboratoire_id VARCHAR(50) REFERENCES laboratoires(id) ON DELETE CASCADE,
    nom_analyse VARCHAR(100) NOT NULL,
    tarif DOUBLE PRECISION NOT NULL
);

-- Table Pharmacie
CREATE TABLE pharmacies (
    id VARCHAR(50) PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(200) NOT NULL,
    horaires VARCHAR(100),
    coordonnees_gps VARCHAR(50)
);

-- Table Medicament
CREATE TABLE medicaments (
    code_medicament VARCHAR(50) PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    forme_galenique VARCHAR(50),
    prix_unitaire DOUBLE PRECISION NOT NULL
);

-- Table des contre-indications des médicaments
CREATE TABLE contre_indications (
    id SERIAL PRIMARY KEY,
    medicament_code VARCHAR(50) REFERENCES medicaments(code_medicament) ON DELETE CASCADE,
    contre_indication VARCHAR(200) NOT NULL
);

-- Table stock des médicaments par pharmacie
CREATE TABLE stock_medicaments (
    id SERIAL PRIMARY KEY,
    pharmacie_id VARCHAR(50) REFERENCES pharmacies(id) ON DELETE CASCADE,
    medicament_code VARCHAR(50) REFERENCES medicaments(code_medicament) ON DELETE CASCADE,
    quantite INTEGER NOT NULL DEFAULT 0,
    UNIQUE(pharmacie_id, medicament_code)
);

-- Table Consultation
CREATE TABLE consultations (
    id VARCHAR(50) PRIMARY KEY,
    date_consultation TIMESTAMP NOT NULL,
    symptomes TEXT,
    diagnostic VARCHAR(500),
    recommandations TEXT,
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(id),
    medecin_id VARCHAR(50) NOT NULL REFERENCES medecins(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table DossierMedical
CREATE TABLE dossiers_medicaux (
    id VARCHAR(50) PRIMARY KEY,
    patient_id VARCHAR(50) UNIQUE NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des antécédents médicaux
CREATE TABLE antecedents_medicaux (
    id SERIAL PRIMARY KEY,
    dossier_id VARCHAR(50) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE,
    antecedent VARCHAR(200) NOT NULL
);

-- Table des signes vitaux
CREATE TABLE signes_vitaux (
    id SERIAL PRIMARY KEY,
    dossier_id VARCHAR(50) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE,
    signe VARCHAR(100) NOT NULL,
    valeur VARCHAR(50),
    date_mesure TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des traitements
CREATE TABLE traitements (
    id SERIAL PRIMARY KEY,
    dossier_id VARCHAR(50) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE,
    traitement VARCHAR(200) NOT NULL,
    date_debut DATE,
    date_fin DATE,
    statut VARCHAR(20) DEFAULT 'ACTIF'
);

-- Table des consultations liées au dossier médical
CREATE TABLE consultations_dossier (
    id SERIAL PRIMARY KEY,
    dossier_id VARCHAR(50) REFERENCES dossiers_medicaux(id) ON DELETE CASCADE,
    consultation_id VARCHAR(50) REFERENCES consultations(id) ON DELETE CASCADE,
    UNIQUE(dossier_id, consultation_id)
);

-- Table Ordonnance
CREATE TABLE ordonnances (
    id VARCHAR(50) PRIMARY KEY,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_prescription DATE NOT NULL,
    statut VARCHAR(20) DEFAULT 'ACTIVE' CHECK (statut IN ('ACTIVE', 'EXPIREE', 'ANNULEE')),
    duree_traitement INTEGER, -- en jours
    consultation_id VARCHAR(50) REFERENCES consultations(id),
    medecin_id VARCHAR(50) NOT NULL REFERENCES medecins(id),
    patient_id VARCHAR(50) NOT NULL REFERENCES patients(id)
);

-- Table de liaison ordonnance-médicaments (relation many-to-many)
CREATE TABLE ordonnance_medicaments (
    id SERIAL PRIMARY KEY,
    ordonnance_id VARCHAR(50) REFERENCES ordonnances(id) ON DELETE CASCADE,
    medicament_code VARCHAR(50) REFERENCES medicaments(code_medicament),
    quantite INTEGER NOT NULL,
    posologie VARCHAR(200),
    duree_traitement INTEGER, -- en jours
    UNIQUE(ordonnance_id, medicament_code)
);

-- Table de suivi des patients par médecin
CREATE TABLE suivi_patients (
    id SERIAL PRIMARY KEY,
    medecin_id VARCHAR(50) REFERENCES medecins(id) ON DELETE CASCADE,
    patient_id VARCHAR(50) REFERENCES patients(id) ON DELETE CASCADE,
    date_debut_suivi DATE DEFAULT CURRENT_DATE,
    statut VARCHAR(20) DEFAULT 'ACTIF',
    UNIQUE(medecin_id, patient_id)
);

-- Table des demandes d'ambulance
CREATE TABLE demandes_ambulance (
    id SERIAL PRIMARY KEY,
    patient_id VARCHAR(50) REFERENCES patients(id),
    service_ambulance_id VARCHAR(50) REFERENCES services_ambulance(id),
    medecin_demandeur_id VARCHAR(50) REFERENCES medecins(id),
    date_demande TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    temps_arrivee INTEGER, -- en minutes
    statut VARCHAR(20) DEFAULT 'EN_ATTENTE' CHECK (statut IN ('EN_ATTENTE', 'ACCEPTEE', 'EN_COURS', 'TERMINEE', 'ANNULEE'))
);
-- Table d'authentification
CREATE TABLE authentifications (
    id SERIAL PRIMARY KEY,
    utilisateur_id VARCHAR(50) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    email VARCHAR(150) NOT NULL,
    nom_utilisateur VARCHAR(100) UNIQUE,  -- Nom d'utilisateur pour la connexion
    telephone VARCHAR(20),                 -- Numéro de téléphone pour la connexion
    mot_de_passe VARCHAR(255) NOT NULL,    -- Mot de passe hashé
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_derniere_connexion TIMESTAMP,
    statut VARCHAR(20) DEFAULT 'ACTIF' CHECK (statut IN ('ACTIF', 'BLOQUE', 'SUPPRIME'))
);


-- Index pour améliorer les performances
CREATE INDEX idx_utilisateurs_email ON utilisateurs(email);
CREATE INDEX idx_consultations_patient ON consultations(patient_id);
CREATE INDEX idx_consultations_medecin ON consultations(medecin_RPPS);
CREATE INDEX idx_consultations_date ON consultations(date_consultation);
CREATE INDEX idx_ordonnances_patient ON ordonnances(patient_id);
CREATE INDEX idx_ordonnances_medecin ON ordonnances(medecin_id);
CREATE INDEX idx_ordonnances_date ON ordonnances(date_creation);
CREATE INDEX idx_stock_pharmacie ON stock_medicaments(pharmacie_id);
CREATE INDEX idx_allergies_patient ON allergies(patient_id);
CREATE INDEX idx_authentifications_email ON authentifications(email);
CREATE INDEX idx_authentifications_telephone ON authentifications(telephone);
CREATE INDEX idx_authentifications_utilisateur ON authentifications(utilisateur_id);

-- Triggers pour la mise à jour automatique des timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_dossiers_medicaux_updated_at 
    BEFORE UPDATE ON dossiers_medicaux 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger pour créer automatiquement un dossier médical pour chaque nouveau patient
CREATE OR REPLACE FUNCTION create_dossier_medical()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO dossiers_medicaux (id, patient_id)
    VALUES (NEW.id || '_dossier', NEW.id);
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER create_dossier_medical_trigger
    AFTER INSERT ON patients
    FOR EACH ROW EXECUTE FUNCTION create_dossier_medical();

-- Contraintes supplémentaires
ALTER TABLE patients ADD CONSTRAINT check_age_positive CHECK (age > 0 AND age < 150);
ALTER TABLE patients ADD CONSTRAINT check_poids_positive CHECK (poids > 0 AND poids < 1000);
ALTER TABLE patients ADD CONSTRAINT check_taille_positive CHECK (taille > 0 AND taille < 300);
ALTER TABLE medecins ADD CONSTRAINT check_note_evaluation CHECK (note_evaluation >= 0 AND note_evaluation <= 5);
ALTER TABLE medicaments ADD CONSTRAINT check_prix_positif CHECK (prix_unitaire >= 0);
ALTER TABLE stock_medicaments ADD CONSTRAINT check_quantite_positive CHECK (quantite >= 0);

-- Vues utiles pour les requêtes courantes
CREATE VIEW vue_patients_complets AS
SELECT 
    u.id, u.nom, u.prenom, u.email, u.telephone,
    p.poids, p.age, p.taille, p.facteur_rhesus, p.groupe_sanguin, p.numero_securite_sociale
FROM utilisateurs u
JOIN patients p ON u.id = p.id;

CREATE VIEW vue_medecins_complets AS
SELECT 
    u.id, u.nom, u.prenom, u.email, u.telephone,
    m.numero_ordre, m.specialite, m.hopital, m.note_evaluation, m.nb_consultations
FROM utilisateurs u
JOIN medecins m ON u.id = m.id;

CREATE VIEW vue_ordonnances_detaillees AS
SELECT 
    o.id, o.date_creation, o.date_prescription, o.statut, o.duree_traitement,
    pm.nom as nom_patient, pm.prenom as prenom_patient,
    mm.nom as nom_medecin, mm.prenom as prenom_medecin, mm.specialite
FROM ordonnances o
JOIN vue_patients_complets pm ON o.patient_id = pm.id
JOIN vue_medecins_complets mm ON o.medecin_id = mm.id;

-- Insertion de données de test (optionnel)
-- Ajout d'un médecin de test
INSERT INTO utilisateurs (id, nom, prenom, email, mot_de_passe, telephone, type_utilisateur) 
VALUES ('MED001', 'Dupont', 'Jean', 'jean.dupont@hospital.com', 'hashed_password', '+33123456789', 'MEDECIN');

INSERT INTO medecins (id, numero_ordre, specialite, hopital, note_evaluation, nb_consultations) 
VALUES ('MED001', '12345', 'Cardiologie', 'Hôpital Central', 4.5, 150);

-- Ajout d'un patient de test
INSERT INTO utilisateurs (id, nom, prenom, email, mot_de_passe, telephone, type_utilisateur) 
VALUES ('PAT001', 'Martin', 'Marie', 'marie.martin@email.com', 'hashed_password', '+33987654321', 'PATIENT');

INSERT INTO patients (id, poids, age, taille, facteur_rhesus, groupe_sanguin, numero_securite_sociale) 
VALUES ('PAT001', 65.5, 35, 165.0, 'POSITIF', 'O+', '1234567890123');

-- Commentaires pour la documentation
COMMENT ON TABLE utilisateurs IS 'Table principale des utilisateurs du système (médecins et patients)';
COMMENT ON TABLE medecins IS 'Informations spécifiques aux médecins';
COMMENT ON TABLE patients IS 'Informations spécifiques aux patients';
COMMENT ON TABLE consultations IS 'Enregistrement des consultations médicales';
COMMENT ON TABLE ordonnances IS 'Prescriptions médicales';
COMMENT ON TABLE medicaments IS 'Catalogue des médicaments disponibles';
COMMENT ON TABLE pharmacies IS 'Liste des pharmacies partenaires';
COMMENT ON TABLE laboratoires IS 'Liste des laboratoires partenaires';