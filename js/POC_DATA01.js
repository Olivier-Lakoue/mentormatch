// ---------------------------------------------------------------------
// DONNÉES EN DUR — partagées par toutes les pages MentorMatch (plus de copie dans les html)
// Source : flux MentorMatch, fichier _data/POC_data01.json (copie au caractère près) — à recopier ici à chaque mise à jour du json
// Clés de 1er niveau : ["_source", "referentials", "mentors", "mentorships"]
// Clés mentor : ["id", "email", "name", "roleTitle", "entity", "country", "domain", "hardSkills", "certifications", "sector", "yearsExperience", "experienceLevel", "softSkills", "transmissionGoals", "languages", "availabilityHours", "mentorRating", "validationStatus", "ethicsAccepted", "onboardingCompleted"]
// Clés mentorship : ["mentorEmail", "menteeEmail", "menteeHardSkills", "menteeSoftSkills", "mentorHardSkills", "mentorSoftSkills", "createdAt", "availabilityHours", "durationMonths"] — table figée le 2026-12-09 (_data/mentorships_a.json)
// ---------------------------------------------------------------------

		const POC_DATA01 = 
{
  "_source": "POC_data00.json (4 mentors du POC, repris tels quels) + 14 profils fictifs générés le 2026-10-30 — 18 mentors, parité 9 F / 9 H",
  "referentials": {
    "domains": [
      "Conseil / Transformation",
      "Gestion de projet",
      "Cybersécurité",
      "Cloud",
      "Data / IA",
      "Digital Workplace",
      "SAP / ERP",
      "Infrastructure & Operations",
      "Industrie / OT",
      "Sales / Commerce",
      "Ressources Humaines"
    ],
    "hardSkills": [
      "Conduite du changement",
      "Stratégie IT",
      "Design Thinking",
      "BPMN",
      "Leadership",
      "Gestion de programme",
      "Agile / Scrum",
      "PMO",
      "Gestion des risques",
      "Cybersécurité",
      "GRC",
      "ISO 27001",
      "IAM",
      "Sécurité cloud",
      "Réponse à incident",
      "Cloud Azure",
      "AWS",
      "Kubernetes",
      "FinOps",
      "IA générative & LLM",
      "Machine Learning",
      "MLOps",
      "Python",
      "Data Governance",
      "Power BI",
      "Microsoft 365",
      "Power Platform",
      "ITSM",
      "ITIL",
      "SAP S/4HANA",
      "SAP FI-CO",
      "SAP Activate",
      "DevOps / CI-CD",
      "Linux",
      "Supervision",
      "Cybersécurité OT",
      "IoT industriel",
      "Développement commercial",
      "Key Account Management",
      "Négociation commerciale",
      "Gestion de pipeline",
      "CRM Salesforce",
      "Avant-vente",
      "Réponse aux appels d’offres",
      "Pricing & business case",
      "Prévisions commerciales",
      "Social selling",
      "Recrutement",
      "Gestion des talents",
      "GPEC",
      "Gestion des carrières",
      "Formation & développement",
      "Droit du travail",
      "Relations sociales",
      "Rémunération & avantages",
      "SIRH",
      "Marque employeur",
      "Onboarding"
    ],
    "softSkills": [
      "Écoute active",
      "Bienveillance",
      "Capacité à transmettre",
      "Sens du feedback",
      "Prise de recul",
      "Empathie",
      "Clarté et précision",
      "Encouragement à l’autonomie",
      "Adaptation pédagogique",
      "Patience",
      "Capacité à inspirer",
      "Rigueur dans le suivi",
      "Exemplarité",
      "Disponibilité",
      "Esprit critique constructif",
      "Ouverture d’esprit",
      "Gestion des émotions",
      "Sens du réseau",
      "Confiance en soi",
      "Assertivité",
      "Capacité à fédérer",
      "Vision",
      "Sens de l’engagement",
      "Courage managérial",
      "Influence",
      "Orientation client",
      "Persuasion",
      "Persévérance",
      "Résilience",
      "Aisance relationnelle",
      "Sens du résultat",
      "Intelligence émotionnelle",
      "Discrétion",
      "Sens de l’équité",
      "Neutralité",
      "Sens de la médiation"
    ]
  },
  "mentors": [
    {
      "id": "mentor-claire-martin",
      "email": "claire.martin@atos.net",
      "name": "Claire Martin",
      "roleTitle": "Directrice Transformation Digitale",
      "entity": "Tech Foundations France",
      "country": "France",
      "domain": "Conseil / Transformation",
      "hardSkills": [
        "Conduite du changement",
        "Gestion de programme",
        "Design Thinking",
        "Stratégie IT",
        "BPMN"
      ],
      "certifications": [
        "PMP",
        "Prosci"
      ],
      "sector": "Services numériques",
      "yearsExperience": 18,
      "experienceLevel": 3,
      "softSkills": [
        "Écoute active",
        "Bienveillance",
        "Capacité à transmettre",
        "Sens du feedback",
        "Prise de recul"
      ],
      "transmissionGoals": [
        "Évolution vers le management",
        "Leadership",
        "Conduite du changement",
        "Mieux comprendre Atos",
        "Réussir son onboarding"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 3,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-thomas-bernard",
      "email": "thomas.bernard@atos.net",
      "name": "Thomas Bernard",
      "roleTitle": "Head of Data & AI",
      "entity": "Eviden Data & AI",
      "country": "France",
      "domain": "Data / IA",
      "hardSkills": [
        "IA générative & LLM",
        "Machine Learning",
        "MLOps",
        "Python",
        "Data Governance"
      ],
      "certifications": [
        "Azure AI Engineer",
        "Databricks"
      ],
      "sector": "Services numériques",
      "yearsExperience": 15,
      "experienceLevel": 3,
      "softSkills": [
        "Clarté et précision",
        "Capacité à transmettre",
        "Adaptation pédagogique",
        "Encouragement à l’autonomie"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Préparer une certification",
        "Leadership technique",
        "Évolution de carrière"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-sophie-nguyen",
      "email": "sophie.nguyen@atos.net",
      "name": "Sophie Nguyen",
      "roleTitle": "VP Digital Workplace",
      "entity": "Digital Workplace",
      "country": "France",
      "domain": "Digital Workplace",
      "hardSkills": [
        "Microsoft 365",
        "Power Platform",
        "ITSM",
        "ITIL",
        "Conduite du changement"
      ],
      "certifications": [
        "ITIL 4",
        "Microsoft 365 Expert"
      ],
      "sector": "Services numériques",
      "yearsExperience": 16,
      "experienceLevel": 3,
      "softSkills": [
        "Empathie",
        "Écoute active",
        "Bienveillance",
        "Patience",
        "Capacité à inspirer",
        "Sens du feedback"
      ],
      "transmissionGoals": [
        "Gagner en confiance",
        "Développer son leadership",
        "Prise de poste",
        "Réussir son onboarding",
        "Développer son réseau"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-ibrahim-kane",
      "email": "ibrahim.kane@atos.net",
      "name": "Ibrahim Kane",
      "roleTitle": "Cybersecurity Practice Leader",
      "entity": "Eviden Cybersecurity",
      "country": "France",
      "domain": "Cybersécurité",
      "hardSkills": [
        "GRC",
        "ISO 27001",
        "IAM",
        "Sécurité cloud",
        "Réponse à incident"
      ],
      "certifications": [
        "CISSP",
        "ISO 27001 Lead Auditor"
      ],
      "sector": "Industrie",
      "yearsExperience": 19,
      "experienceLevel": 3,
      "softSkills": [
        "Rigueur dans le suivi",
        "Clarté et précision",
        "Écoute active",
        "Exemplarité"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Préparer une certification",
        "Évolution de carrière",
        "Leadership"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 1,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-jean-dubois",
      "email": "jean.dubois@atos.net",
      "name": "Jean Dubois",
      "roleTitle": "Directeur commercial",
      "entity": "Atos France Sales",
      "country": "France",
      "domain": "Sales / Commerce",
      "hardSkills": [
        "Développement commercial",
        "Négociation commerciale",
        "Prévisions commerciales",
        "Pricing & business case",
        "Leadership"
      ],
      "certifications": [
        "Miller Heiman Strategic Selling"
      ],
      "sector": "Services numériques",
      "yearsExperience": 22,
      "experienceLevel": 3,
      "softSkills": [
        "Capacité à fédérer",
        "Vision",
        "Sens du résultat",
        "Influence",
        "Capacité à inspirer"
      ],
      "transmissionGoals": [
        "Évolution vers le management",
        "Développer son leadership",
        "Développer son réseau",
        "Mieux comprendre Atos"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-marie-lefebvre",
      "email": "marie.lefebvre@atos.net",
      "name": "Marie Lefebvre",
      "roleTitle": "Account Executive",
      "entity": "Atos France Sales",
      "country": "France",
      "domain": "Sales / Commerce",
      "hardSkills": [
        "Key Account Management",
        "Gestion de pipeline",
        "CRM Salesforce",
        "Négociation commerciale",
        "Social selling"
      ],
      "certifications": [
        "Salesforce Certified Sales Cloud Consultant"
      ],
      "sector": "Banque & Assurance",
      "yearsExperience": 9,
      "experienceLevel": 2,
      "softSkills": [
        "Orientation client",
        "Aisance relationnelle",
        "Persévérance",
        "Écoute active",
        "Sens du réseau"
      ],
      "transmissionGoals": [
        "Réussir son onboarding",
        "Développer son réseau",
        "Gagner en confiance"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-nicolas-moreau",
      "email": "nicolas.moreau@atos.net",
      "name": "Nicolas Moreau",
      "roleTitle": "Account Executive",
      "entity": "Atos France Sales",
      "country": "France",
      "domain": "Sales / Commerce",
      "hardSkills": [
        "Key Account Management",
        "Développement commercial",
        "Gestion de pipeline",
        "Réponse aux appels d’offres"
      ],
      "certifications": [],
      "sector": "Secteur public",
      "yearsExperience": 7,
      "experienceLevel": 2,
      "softSkills": [
        "Persuasion",
        "Résilience",
        "Orientation client",
        "Sens du résultat"
      ],
      "transmissionGoals": [
        "Gagner en confiance",
        "Développer son réseau",
        "Évolution de carrière"
      ],
      "languages": [
        "Français"
      ],
      "availabilityHours": 1,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-isabelle-roux",
      "email": "isabelle.roux@atos.net",
      "name": "Isabelle Roux",
      "roleTitle": "Responsable avant-vente",
      "entity": "Eviden Presales",
      "country": "France",
      "domain": "Sales / Commerce",
      "hardSkills": [
        "Avant-vente",
        "Réponse aux appels d’offres",
        "Pricing & business case",
        "Stratégie IT",
        "Cloud Azure"
      ],
      "certifications": [
        "Azure Solutions Architect Expert"
      ],
      "sector": "Industrie",
      "yearsExperience": 14,
      "experienceLevel": 3,
      "softSkills": [
        "Clarté et précision",
        "Capacité à transmettre",
        "Esprit critique constructif",
        "Rigueur dans le suivi",
        "Assertivité"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Prise de poste",
        "Évolution de carrière"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-nathalie-fournier",
      "email": "nathalie.fournier@atos.net",
      "name": "Nathalie Fournier",
      "roleTitle": "Directrice des Ressources Humaines",
      "entity": "Atos France RH",
      "country": "France",
      "domain": "Ressources Humaines",
      "hardSkills": [
        "Relations sociales",
        "Droit du travail",
        "GPEC",
        "Gestion des talents",
        "Conduite du changement"
      ],
      "certifications": [],
      "sector": "Services numériques",
      "yearsExperience": 20,
      "experienceLevel": 3,
      "softSkills": [
        "Intelligence émotionnelle",
        "Discrétion",
        "Sens de l’équité",
        "Courage managérial",
        "Capacité à inspirer",
        "Prise de recul"
      ],
      "transmissionGoals": [
        "Évolution vers le management",
        "Développer son leadership",
        "Mieux comprendre Atos",
        "Gagner en confiance"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 1,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-philippe-girard",
      "email": "philippe.girard@atos.net",
      "name": "Philippe Girard",
      "roleTitle": "Responsable Talent Management",
      "entity": "Atos Group RH",
      "country": "France",
      "domain": "Ressources Humaines",
      "hardSkills": [
        "Gestion des talents",
        "Gestion des carrières",
        "Formation & développement",
        "Marque employeur",
        "SIRH"
      ],
      "certifications": [
        "SAP SuccessFactors"
      ],
      "sector": "Services numériques",
      "yearsExperience": 16,
      "experienceLevel": 3,
      "softSkills": [
        "Écoute active",
        "Bienveillance",
        "Encouragement à l’autonomie",
        "Ouverture d’esprit",
        "Sens du feedback"
      ],
      "transmissionGoals": [
        "Évolution de carrière",
        "Développer son réseau",
        "Réussir son onboarding",
        "Prise de poste"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 3,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-celine-bonnet",
      "email": "celine.bonnet@atos.net",
      "name": "Céline Bonnet",
      "roleTitle": "HR Business Partner",
      "entity": "Eviden RH",
      "country": "France",
      "domain": "Ressources Humaines",
      "hardSkills": [
        "Recrutement",
        "Onboarding",
        "Rémunération & avantages",
        "Droit du travail",
        "Relations sociales"
      ],
      "certifications": [],
      "sector": "Services numériques",
      "yearsExperience": 11,
      "experienceLevel": 2,
      "softSkills": [
        "Empathie",
        "Neutralité",
        "Sens de la médiation",
        "Discrétion",
        "Gestion des émotions"
      ],
      "transmissionGoals": [
        "Réussir son onboarding",
        "Gagner en confiance",
        "Mieux comprendre Atos"
      ],
      "languages": [
        "Français"
      ],
      "availabilityHours": 2,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-paul-garcia",
      "email": "paul.garcia@atos.net",
      "name": "Paul Garcia",
      "roleTitle": "Directeur de programme",
      "entity": "Tech Foundations France",
      "country": "France",
      "domain": "Gestion de projet",
      "hardSkills": [
        "Gestion de programme",
        "Gestion des risques",
        "Agile / Scrum",
        "PMO",
        "Leadership"
      ],
      "certifications": [
        "PMP",
        "SAFe Agilist"
      ],
      "sector": "Banque & Assurance",
      "yearsExperience": 21,
      "experienceLevel": 3,
      "softSkills": [
        "Vision",
        "Capacité à fédérer",
        "Courage managérial",
        "Prise de recul",
        "Exemplarité"
      ],
      "transmissionGoals": [
        "Évolution vers le management",
        "Développer son leadership",
        "Leadership"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-camille-fontaine",
      "email": "camille.fontaine@atos.net",
      "name": "Camille Fontaine",
      "roleTitle": "PMO Manager",
      "entity": "Atos France Delivery",
      "country": "France",
      "domain": "Gestion de projet",
      "hardSkills": [
        "PMO",
        "Gestion de programme",
        "Agile / Scrum",
        "Power BI",
        "Gestion des risques"
      ],
      "certifications": [
        "PRINCE2",
        "PSM I"
      ],
      "sector": "Secteur public",
      "yearsExperience": 10,
      "experienceLevel": 2,
      "softSkills": [
        "Rigueur dans le suivi",
        "Clarté et précision",
        "Patience",
        "Disponibilité"
      ],
      "transmissionGoals": [
        "Préparer une certification",
        "Prise de poste",
        "Gagner en confiance"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 3,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-anne-petit",
      "email": "anne.petit@atos.net",
      "name": "Anne Petit",
      "roleTitle": "Architecte Cloud",
      "entity": "Eviden Cloud",
      "country": "France",
      "domain": "Cloud",
      "hardSkills": [
        "Cloud Azure",
        "AWS",
        "Kubernetes",
        "FinOps",
        "Sécurité cloud"
      ],
      "certifications": [
        "AWS Solutions Architect Professional",
        "CKA"
      ],
      "sector": "Services numériques",
      "yearsExperience": 13,
      "experienceLevel": 3,
      "softSkills": [
        "Adaptation pédagogique",
        "Capacité à transmettre",
        "Esprit critique constructif",
        "Ouverture d’esprit"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Préparer une certification",
        "Leadership technique"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-pierre-durand",
      "email": "pierre.durand@atos.net",
      "name": "Pierre Durand",
      "roleTitle": "Manager SAP S/4HANA",
      "entity": "Atos SAP Practice",
      "country": "France",
      "domain": "SAP / ERP",
      "hardSkills": [
        "SAP S/4HANA",
        "SAP FI-CO",
        "SAP Activate",
        "Gestion de programme",
        "Conduite du changement"
      ],
      "certifications": [
        "SAP Certified Application Associate - S/4HANA Finance",
        "SAP Activate Project Manager"
      ],
      "sector": "Industrie",
      "yearsExperience": 17,
      "experienceLevel": 3,
      "softSkills": [
        "Patience",
        "Capacité à transmettre",
        "Rigueur dans le suivi",
        "Écoute active",
        "Exemplarité"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Préparer une certification",
        "Évolution de carrière"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 2,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-julie-mercier",
      "email": "julie.mercier@atos.net",
      "name": "Julie Mercier",
      "roleTitle": "Responsable Infrastructure & Operations",
      "entity": "Tech Foundations France",
      "country": "France",
      "domain": "Infrastructure & Operations",
      "hardSkills": [
        "Linux",
        "Supervision",
        "ITIL",
        "ITSM",
        "DevOps / CI-CD"
      ],
      "certifications": [
        "ITIL 4",
        "RHCE"
      ],
      "sector": "Services numériques",
      "yearsExperience": 15,
      "experienceLevel": 3,
      "softSkills": [
        "Gestion des émotions",
        "Sens de l’engagement",
        "Résilience",
        "Clarté et précision",
        "Courage managérial"
      ],
      "transmissionGoals": [
        "Évolution vers le management",
        "Gagner en confiance",
        "Leadership technique"
      ],
      "languages": [
        "Français"
      ],
      "availabilityHours": 1,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-francois-rousseau",
      "email": "francois.rousseau@atos.net",
      "name": "François Rousseau",
      "roleTitle": "DevOps Lead",
      "entity": "Eviden Cloud",
      "country": "France",
      "domain": "Infrastructure & Operations",
      "hardSkills": [
        "DevOps / CI-CD",
        "Kubernetes",
        "Linux",
        "Python",
        "AWS"
      ],
      "certifications": [
        "CKAD"
      ],
      "sector": "Services numériques",
      "yearsExperience": 9,
      "experienceLevel": 2,
      "softSkills": [
        "Encouragement à l’autonomie",
        "Confiance en soi",
        "Ouverture d’esprit",
        "Disponibilité"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Réussir son onboarding",
        "Développer son réseau"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 3,
      "mentorRating": 3,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    },
    {
      "id": "mentor-jacques-lambert",
      "email": "jacques.lambert@atos.net",
      "name": "Jacques Lambert",
      "roleTitle": "Expert Cybersécurité OT",
      "entity": "Eviden Cybersecurity",
      "country": "France",
      "domain": "Industrie / OT",
      "hardSkills": [
        "Cybersécurité OT",
        "IoT industriel",
        "Cybersécurité",
        "Gestion des risques",
        "ISO 27001"
      ],
      "certifications": [
        "GICSP",
        "ISO 27001 Lead Implementer"
      ],
      "sector": "Industrie",
      "yearsExperience": 19,
      "experienceLevel": 3,
      "softSkills": [
        "Rigueur dans le suivi",
        "Prise de recul",
        "Assertivité",
        "Exemplarité"
      ],
      "transmissionGoals": [
        "Développer une expertise technique",
        "Préparer une certification",
        "Évolution de carrière"
      ],
      "languages": [
        "Français",
        "Anglais"
      ],
      "availabilityHours": 1,
      "mentorRating": 4,
      "validationStatus": "approved",
      "ethicsAccepted": true,
      "onboardingCompleted": true
    }
  ],
  
  
"mentorships":[{"mentorEmail":"claire.martin@atos.net","menteeEmail":"nathan.haspeslagh@atos.ai","menteeHardSkills":"Design Thinking|Pricing & business case|Marque employeur","menteeSoftSkills":"Bienveillance|Sens de l’équité|Neutralité","mentorHardSkills":"Conduite du changement|Gestion de programme|Design Thinking|Stratégie IT|BPMN","mentorSoftSkills":"Écoute active|Bienveillance|Capacité à transmettre|Sens du feedback|Prise de recul","createdAt":"2025-12-20","availabilityHours":2,"durationMonths":6},{"mentorEmail":"jean.dubois@atos.net","menteeEmail":"emma.damas@atos.ai","menteeHardSkills":"Linux|Social selling|Design Thinking","menteeSoftSkills":"Vision|Disponibilité|Intelligence émotionnelle","mentorHardSkills":"Développement commercial|Négociation commerciale|Prévisions commerciales|Pricing & business case|Leadership","mentorSoftSkills":"Capacité à fédérer|Vision|Sens du résultat|Influence|Capacité à inspirer","createdAt":"2026-01-17","availabilityHours":1,"durationMonths":6},{"mentorEmail":"nathalie.fournier@atos.net","menteeEmail":"nicolas.lagrange@atos.ai","menteeHardSkills":"Relations sociales|AWS","menteeSoftSkills":"Résilience|Exemplarité","mentorHardSkills":"Relations sociales|Droit du travail|GPEC|Gestion des talents|Conduite du changement","mentorSoftSkills":"Intelligence émotionnelle|Discrétion|Sens de l’équité|Courage managérial|Capacité à inspirer|Prise de recul","createdAt":"2026-06-23","availabilityHours":1,"durationMonths":6},{"mentorEmail":"jean.dubois@atos.net","menteeEmail":"manon.pichon@atos.ai","menteeHardSkills":"Power BI|Marque employeur|Pricing & business case","menteeSoftSkills":"Sens de la médiation|Résilience","mentorHardSkills":"Développement commercial|Négociation commerciale|Prévisions commerciales|Pricing & business case|Leadership","mentorSoftSkills":"Capacité à fédérer|Vision|Sens du résultat|Influence|Capacité à inspirer","createdAt":"2026-01-02","availabilityHours":2,"durationMonths":6},{"mentorEmail":"celine.bonnet@atos.net","menteeEmail":"marine.traore@atos.ai","menteeHardSkills":"Onboarding|Gestion de programme|CRM Salesforce","menteeSoftSkills":"Patience|Clarté et précision|Intelligence émotionnelle","mentorHardSkills":"Recrutement|Onboarding|Rémunération & avantages|Droit du travail|Relations sociales","mentorSoftSkills":"Empathie|Neutralité|Sens de la médiation|Discrétion|Gestion des émotions","createdAt":"2025-12-26","availabilityHours":3,"durationMonths":12},{"mentorEmail":"sophie.nguyen@atos.net","menteeEmail":"sarah.noel@atos.ai","menteeHardSkills":"Power Platform|Microsoft 365|Stratégie IT","menteeSoftSkills":"Sens de l’équité|Influence|Orientation client","mentorHardSkills":"Microsoft 365|Power Platform|ITSM|ITIL|Conduite du changement","mentorSoftSkills":"Empathie|Écoute active|Bienveillance|Patience|Capacité à inspirer|Sens du feedback","createdAt":"2025-12-23","availabilityHours":3,"durationMonths":6},{"mentorEmail":"philippe.girard@atos.net","menteeEmail":"clara.cavarec@atos.ai","menteeHardSkills":"Power BI|Gestion des talents","menteeSoftSkills":"Disponibilité|Ouverture d’esprit","mentorHardSkills":"Gestion des talents|Gestion des carrières|Formation & développement|Marque employeur|SIRH","mentorSoftSkills":"Écoute active|Bienveillance|Encouragement à l’autonomie|Ouverture d’esprit|Sens du feedback","createdAt":"2026-07-23","availabilityHours":2,"durationMonths":6},{"mentorEmail":"nathalie.fournier@atos.net","menteeEmail":"maxime.niedzielski@atos.ai","menteeHardSkills":"Recrutement|Droit du travail|IoT industriel","menteeSoftSkills":"Capacité à transmettre|Disponibilité|Capacité à inspirer","mentorHardSkills":"Relations sociales|Droit du travail|GPEC|Gestion des talents|Conduite du changement","mentorSoftSkills":"Intelligence émotionnelle|Discrétion|Sens de l’équité|Courage managérial|Capacité à inspirer|Prise de recul","createdAt":"2026-07-19","availabilityHours":1,"durationMonths":12},{"mentorEmail":"anne.petit@atos.net","menteeEmail":"thomas.philippe@atos.ai","menteeHardSkills":"FinOps|Cybersécurité OT","menteeSoftSkills":"Sens du réseau|Sens du résultat","mentorHardSkills":"Cloud Azure|AWS|Kubernetes|FinOps|Sécurité cloud","mentorSoftSkills":"Adaptation pédagogique|Capacité à transmettre|Esprit critique constructif|Ouverture d’esprit","createdAt":"2026-01-31","availabilityHours":3,"durationMonths":6},{"mentorEmail":"claire.martin@atos.net","menteeEmail":"antoine.herniou@atos.ai","menteeHardSkills":"Stratégie IT|SAP FI-CO|Formation & développement|Social selling","menteeSoftSkills":"Capacité à fédérer|Prise de recul|Clarté et précision","mentorHardSkills":"Conduite du changement|Gestion de programme|Design Thinking|Stratégie IT|BPMN","mentorSoftSkills":"Écoute active|Bienveillance|Capacité à transmettre|Sens du feedback|Prise de recul","createdAt":"2026-07-10","availabilityHours":1,"durationMonths":6},{"mentorEmail":"jean.dubois@atos.net","menteeEmail":"camille.olivier@atos.ai","menteeHardSkills":"BPMN|Prévisions commerciales|Gestion de pipeline|Data Governance","menteeSoftSkills":"Sens de la médiation|Vision","mentorHardSkills":"Développement commercial|Négociation commerciale|Prévisions commerciales|Pricing & business case|Leadership","mentorSoftSkills":"Capacité à fédérer|Vision|Sens du résultat|Influence|Capacité à inspirer","createdAt":"2026-02-04","availabilityHours":2,"durationMonths":12},{"mentorEmail":"pierre.durand@atos.net","menteeEmail":"lucas.bogdanovic@atos.ai","menteeHardSkills":"SAP S/4HANA|MLOps|Réponse aux appels d’offres","menteeSoftSkills":"Ouverture d’esprit|Intelligence émotionnelle","mentorHardSkills":"SAP S/4HANA|SAP FI-CO|SAP Activate|Gestion de programme|Conduite du changement","mentorSoftSkills":"Patience|Capacité à transmettre|Rigueur dans le suivi|Écoute active|Exemplarité","createdAt":"2026-01-02","availabilityHours":3,"durationMonths":12},{"mentorEmail":"jean.dubois@atos.net","menteeEmail":"alexandre.kali@atos.ai","menteeHardSkills":"Prévisions commerciales|Gestion de programme|Cybersécurité OT","menteeSoftSkills":"Persévérance|Vision","mentorHardSkills":"Développement commercial|Négociation commerciale|Prévisions commerciales|Pricing & business case|Leadership","mentorSoftSkills":"Capacité à fédérer|Vision|Sens du résultat|Influence|Capacité à inspirer","createdAt":"2025-11-01","availabilityHours":3,"durationMonths":6},{"mentorEmail":"claire.martin@atos.net","menteeEmail":"julie.louzala@atos.ai","menteeHardSkills":"Conduite du changement|Onboarding|Réponse à incident","menteeSoftSkills":"Esprit critique constructif|Discrétion","mentorHardSkills":"Conduite du changement|Gestion de programme|Design Thinking|Stratégie IT|BPMN","mentorSoftSkills":"Écoute active|Bienveillance|Capacité à transmettre|Sens du feedback|Prise de recul","createdAt":"2025-12-24","availabilityHours":1,"durationMonths":6},{"mentorEmail":"thomas.bernard@atos.net","menteeEmail":"pauline.mehani@atos.ai","menteeHardSkills":"Data Governance|Réponse aux appels d’offres","menteeSoftSkills":"Influence|Sens du résultat|Vision","mentorHardSkills":"IA générative & LLM|Machine Learning|MLOps|Python|Data Governance","mentorSoftSkills":"Clarté et précision|Capacité à transmettre|Adaptation pédagogique|Encouragement à l’autonomie","createdAt":"2026-02-17","availabilityHours":2,"durationMonths":6},{"mentorEmail":"claire.martin@atos.net","menteeEmail":"laura.oliveira@atos.ai","menteeHardSkills":"Stratégie IT|Linux","menteeSoftSkills":"Orientation client|Bienveillance","mentorHardSkills":"Conduite du changement|Gestion de programme|Design Thinking|Stratégie IT|BPMN","mentorSoftSkills":"Écoute active|Bienveillance|Capacité à transmettre|Sens du feedback|Prise de recul","createdAt":"2026-06-04","availabilityHours":2,"durationMonths":12},{"mentorEmail":"anne.petit@atos.net","menteeEmail":"hugo.saquet@atos.ai","menteeHardSkills":"Cloud Azure|Cybersécurité OT","menteeSoftSkills":"Adaptation pédagogique|Patience|Sens du réseau","mentorHardSkills":"Cloud Azure|AWS|Kubernetes|FinOps|Sécurité cloud","mentorSoftSkills":"Adaptation pédagogique|Capacité à transmettre|Esprit critique constructif|Ouverture d’esprit","createdAt":"2026-03-28","availabilityHours":3,"durationMonths":6},{"mentorEmail":"francois.rousseau@atos.net","menteeEmail":"julien.cadet@atos.ai","menteeHardSkills":"DevOps / CI-CD|Python|Cybersécurité|Avant-vente","menteeSoftSkills":"Ouverture d’esprit|Courage managérial|Sens de la médiation","mentorHardSkills":"DevOps / CI-CD|Kubernetes|Linux|Python|AWS","mentorSoftSkills":"Encouragement à l’autonomie|Confiance en soi|Ouverture d’esprit|Disponibilité","createdAt":"2026-03-10","availabilityHours":2,"durationMonths":12},{"mentorEmail":"anne.petit@atos.net","menteeEmail":"alice.vujinovic@atos.ai","menteeHardSkills":"Conduite du changement|Cloud Azure|Gestion des talents|AWS","menteeSoftSkills":"Gestion des émotions|Capacité à inspirer|Courage managérial","mentorHardSkills":"Cloud Azure|AWS|Kubernetes|FinOps|Sécurité cloud","mentorSoftSkills":"Adaptation pédagogique|Capacité à transmettre|Esprit critique constructif|Ouverture d’esprit","createdAt":"2025-11-30","availabilityHours":1,"durationMonths":6},{"mentorEmail":"nathalie.fournier@atos.net","menteeEmail":"louis.frey@atos.ai","menteeHardSkills":"Droit du travail|Design Thinking|Développement commercial|SAP Activate","menteeSoftSkills":"Sens de l’équité|Prise de recul","mentorHardSkills":"Relations sociales|Droit du travail|GPEC|Gestion des talents|Conduite du changement","mentorSoftSkills":"Intelligence émotionnelle|Discrétion|Sens de l’équité|Courage managérial|Capacité à inspirer|Prise de recul","createdAt":"2025-12-26","availabilityHours":3,"durationMonths":6}]
} ;
