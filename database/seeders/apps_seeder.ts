import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Category from '#models/category'
import Group from '#models/group'
import Link from '#models/link'

export default class extends BaseSeeder {
  async run() {
    // Données des applications
    const apps = [
      {
        category: 'association',
        displayName: 'Association',
        groups: [
          {
            title: 'Applications SAS sur base de Production',
            type: 'SAS',
            items: [
              {
                name: 'Progos Association',
                url: 'https://lesabymes.commeunservice.com/prg_lesabymes_clk/lesabymes.application',
              },
            ],
          },
        ],
      },
      {
        category: 'etatcivil',
        displayName: 'État-Civil',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Mélodie et Maestro OPUS',
                url: 'https://saas.arpege.fr/',
              },
              {
                name: 'Demandes Internet',
                url: 'https://www.abymes.fr/admin/procedure',
              },
              {
                name: 'Documentation Arpege',
                url: 'rdoc/arpege/index.html',
              },
            ],
          },
          {
            title: 'Applications Complémentaires sur base de Production',
            type: 'Complémentaire',
            items: [
              { name: 'Je vote où ?', url: 'http://openresultat.mairie.local:8088/' },
              {
                name: 'Affichage CCAS Simple (Global)',
                url: 'http://172.27.64.47/webslide.php?c=lg',
              },
              {
                name: 'Affichage CCAS Complet (Global + Detail)',
                url: 'http://172.27.64.47/webslide.php?c=lg_ld',
              },
              {
                name: 'Saisie des résultats',
                url: 'http://172.27.64.47/app/index.php?module=login',
              },
              {
                name: '2022 - Legislatives - 1er Tour (Global)',
                url: 'http://172.27.64.47/web/index.php?election=12',
              },
              {
                name: '2022 - Legislatives - 1er Tour (Détail)',
                url: 'http://172.27.64.47/aff/animation.php?idx=12',
              },
              {
                name: '2022 - Présidentielle - 2ème Tour (Global)',
                url: 'http://172.27.64.47/web/index.php?election=11',
              },
              {
                name: '2022 - Présidentielle - 2ème Tour (Détail)',
                url: 'http://172.27.64.47/aff/animation.php?idx=11',
              },
              {
                name: '2022 - Présidentielle - 1er Tour (Global)',
                url: 'http://172.27.64.47/web/index.php?election=10',
              },
              {
                name: '2022 - Présidentielle - 1er Tour (Détail)',
                url: 'http://172.27.64.47/aff/animation.php?idx=10',
              },
              {
                name: '2021 - Régionales - 2ème Tour (Global)',
                url: 'http://172.27.64.47/web/index.php?election=9',
              },
              {
                name: '2021 - Régionales - 2ème Tour (Détail)',
                url: 'http://172.27.64.47/aff/animation.php?idx=9',
              },
              {
                name: '2021 - Régionales - 1er Tour (Global)',
                url: 'http://172.27.64.47/web/index.php?election=2',
              },
              {
                name: '2021 - Régionales - 1er Tour (Détail)',
                url: 'http://172.27.64.47/aff/animation.php?idx=2',
              },
              {
                name: '2020 - Municipales (Global)',
                url: 'http://172.27.64.47/web/index.php?election=1',
              },
              {
                name: '2020 - Municipales (Détail)',
                url: 'http://172.27.64.47/aff/animation.php?idx=1',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Insee Répertoire électoral',
                url: 'https://repertoire-electoral.insee.fr/',
              },
              {
                name: 'Hubee',
                url: 'https://portail.hubee.numerique.gouv.fr/',
              },
              {
                name: 'Insee',
                url: 'https://insee.fr/fr/accueil',
              },
              {
                name: 'Hubee Documentation',
                url: 'rdoc/hubee/index.html',
              },
              {
                name: 'ERIEL',
                url: 'https://eirel.interieur.gouv.fr/',
              },
              {
                name: 'ELISTELEC',
                url: 'https://elistelec.interieur.gouv.fr/',
              },
              {
                name: 'Espace client Arpège (Assistance / jetons / Forum)',
                url: 'https://espaceclient.arpege.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'culture',
        displayName: 'Culture',
        groups: [
          {
            title: 'Applications SAS sur base de Production',
            type: 'SAS',
            items: [
              {
                name: 'PMB Médithèque',
                url: 'https://mediatheque.abymes.fr/',
              },
              {
                name: 'PMB Médithèque Backend',
                url: 'https://medabyme.pmbpro.net/',
              },
            ],
          },
        ],
      },
      {
        category: 'emploi',
        displayName: 'Emploi',
        groups: [
          {
            title: 'Applications SAS sur base de Production',
            type: 'SAS',
            items: [
              {
                name: 'Milésime Emploi',
                url: 'https://lesabymes.solutions-implicit.fr/WD180AWP/WD180Awp.exe/CONNECT/P_Emploi?client=LESABYMES',
              },
            ],
          },
        ],
      },
      {
        category: 'finances',
        displayName: 'Finances',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Astre-GF (Prod)',
                url: 'https://gfprod.ville-des-abymes.fr/astre/gf',
              },
              {
                name: 'Astre-GF (Test)',
                url: 'https://gftest.ville-des-abymes.fr/astre/gf',
              },
              {
                name: 'Gecco (Prod) / Certification / Visa / Signature',
                url: 'https://gfprod.ville-des-abymes.fr/gecco',
              },
              {
                name: 'Gecco (Test)',
                url: 'https://gftest.ville-des-abymes.fr/gecco',
              },
              {
                name: 'ImmoNet (Prod)',
                url: 'https://gfprod.ville-des-abymes.fr/immos',
              },
              {
                name: 'ImmoNet (Test)',
                url: 'https://gftest.ville-des-abymes.fr/immostest',
              },
              {
                name: 'Alfresco (Prod)',
                url: 'https://gfprod.ville-des-abymes.fr/alfresco',
              },
              {
                name: 'Alfresco (Test)',
                url: 'https://gftest.ville-des-abymes.fr/alfresco',
              },
              {
                name: 'Régies.Net (Prod)',
                url: 'https://gfprod.ville-des-abymes.fr/regies',
              },
              {
                name: 'Régies.Net (Test)',
                url: 'https://gftest.ville-des-abymes.fr/regiestest',
              },
              {
                name: 'Documentation Astre / Gecco / ImmosNet',
                url: 'rdoc/inetum/index.html',
              },
            ],
          },
          {
            title: 'Applications Complémentaires sur base de Production',
            type: 'Complémentaire',
            items: [
              {
                name: 'Accès Sage Financement (ex LOAN)',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/NzMAYwBteXNxbA==',
              },
              {
                name: 'SAP BusinessObjects BI4',
                url: 'http://gonave.mairie.local:8080/BOE/BI',
              },
              {
                name: 'TeliosWeb',
                url: 'http://lapointe.mairie.local:8080/TeliosWeb',
              },
              {
                name: 'GfiCabChorus',
                url: 'http://gficabvmc.mairie.local/chorus/index.php',
              },
              {
                name: 'Accès Paie Conversion Mandat',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/NzEAYwBteXNxbA==',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Portail DGFIP',
                url: 'https://portail.dgfip.finances.gouv.fr/portail/accueilIAM.pl',
              },
              {
                name: 'ODM Budgetaire (TotEM)',
                url: 'http://www.odm-budgetaire.org/',
              },
              {
                name: 'Portail INETUM (ex GFI) - Assistance Fonctionnelle',
                url: 'http://support-software.inetum.com/',
              },
              {
                name: 'Portail STUDIA (ex TELIOS) - Assistance Fonctionnelle',
                url: 'https://support.studia.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'fiscalite',
        displayName: 'Fiscalité',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Optimalis (Portail Seldon)',
                url: 'https://portail.seldon-finance.com/portail/dashboard',
              },
              {
                name: 'Fiscalis (CAP Excellence)',
                url: 'https://fiscalis-capexcellence.finindev.com/',
              },
              {
                name: 'PAFAUD',
                url: 'https://pafau.svnegoce.com/login.php',
              },
            ],
          },
          {
            title: 'Applications Complémentaires sur base de Production',
            type: 'Complémentaire',
            items: [
              {
                name: 'Accès VisuDGFiP',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/ODQAYwBteXNxbA==',
              },
            ],
          },
        ],
      },
      {
        category: 'informatique',
        displayName: 'Informatique',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Mail',
                url: 'https://webmail.ville-des-abymes.fr/',
              },
              {
                name: 'CATI',
                url: 'http://matouba.mairie.local:8097/portal',
              },
              {
                name: 'Back Office Appli Mobile',
                url: 'https://connect.abymes.fr/SEWSaaS.Guichet/workflow_url?ECITIZ_ACTIVITY_PATH=ActeurMO&IDCOLLECTIVITE=LESABYMES',
              },
              {
                name: 'Guacamole',
                url: 'http://avocat.mairie.local:8080/guacamole/',
              },
              {
                name: 'SpiceWork',
                url: 'http://matouba.mairie.local:8097/pro_users/login',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Envoyer des fichiers volumineux',
                url: 'https://francetransfert.numerique.gouv.fr/upload',
              },
              {
                name: 'Qwant',
                url: 'https://www.qwant.com/',
              },
            ],
          },
        ],
      },
      {
        category: 'juridique',
        displayName: 'Juridique',
        groups: [
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Télérecours',
                url: 'https://www.telerecours.juradm.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'marches',
        displayName: 'Marchés',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'SIS Marchés SaaS',
                url: 'https://mut.sis-marches.com/',
              },
              {
                name: 'SIS Marchés (ancien)',
                url: 'http://barbade.mairie.local:8180/sis-smw-webapp/',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Contrôle de légalité',
                url: 'https://www.efast.fr/ascl',
              },
              {
                name: 'Marchés sécurisés',
                url: 'https://www.marches-securises.fr/entreprise',
              },
              {
                name: 'E Guadeloupe',
                url: 'https://www.eguadeloupe.com/?page=agent.AgentHome',
              },
            ],
          },
        ],
      },
      {
        category: 'patrimoine',
        displayName: 'Patrimoine',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Patrimmo',
                url: 'http://patrimmo.sv-negoce.com/',
              },
            ],
          },
        ],
      },
      {
        category: 'penfance',
        displayName: 'Scolaire',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Inoe',
                url: 'https://inoe.aiga.fr/',
              },
              {
                name: 'Aidomenu',
                url: 'https://abymes.aidomenu.com/',
              },
              {
                name: 'Accès AIGA Halte Garderie (10)',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/NjgAYwBteXNxbA==',
              },
              {
                name: 'Accès AIGA Crèche (11)',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/NjkAYwBteXNxbA==',
              },
              {
                name: 'Accès AXEL',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/MTU4AGMAbXlzcWw=',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Onde',
                url: 'https://bv.ac-guadeloupe.fr/login',
              },
              {
                name: 'Eduscol',
                url: 'https://eduscol.education.fr/',
              },
              {
                name: 'Beneylu (Guadeloupe)',
                url: 'https://971.beneylu.com/auth/login',
              },
              {
                name: 'Académie de Guadeloupe',
                url: 'https://www.ac-guadeloupe.fr/',
              },
              {
                name: "Ministère de l'Éducation nationale",
                url: 'https://www.education.gouv.fr/',
              },
              {
                name: 'Légifrance',
                url: 'https://www.legifrance.gouv.fr/',
              },
              {
                name: 'CAF',
                url: 'https://www.caf.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'police',
        displayName: 'Police',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'AGC - Gestion Centrale PVE',
                url: 'https://agc-vao.ca.gouv.fr/webAppVAOAGC/PM/index.jsp',
              },
              {
                name: 'Assistance PVE',
                url: 'http://support.logitud.fr/documentation/espace-pve',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Contrôle de légalité',
                url: 'https://www.efast.fr/ascl',
              },
              {
                name: 'Géo prévention',
                url: 'http://geoprevention.capexcellence.net:8084/GeopreventionWebV1/',
              },
              {
                name: 'Légifrance',
                url: 'https://www.legifrance.gouv.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'rh',
        displayName: 'Ressources Humaines',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'eCongés - Demander / Valider des congés',
                url: 'http://sedit-web.mairie.local:8380/SeditXNetRHSMProd',
              },
              {
                name: 'Badgeuse Virtuelle - Consultation des présences',
                url: 'https://badgeuse.ville-des-abymes.fr',
              },
              {
                name: 'VILLE/CCAS : SMPROD eGrh',
                url: 'http://sedit-web.mairie.local:8180/SeditGrhSMProd',
              },
              {
                name: 'CDE : SMPCDE eGrh',
                url: 'http://sedit-web.mairie.local:9280/SeditGrhSMPcde',
              },
              {
                name: 'VILLE/CCAS : SMPROD XnetRH',
                url: 'http://sedit-web.mairie.local:8380/SeditXNetRHSMProd',
              },
              {
                name: 'CDE : SMPCDE XnetRH',
                url: 'http://sedit-web.mairie.local:9880/SeditXNetRHSMPcde',
              },
              {
                name: 'VILLE/CCAS : SMHISTO eGrh',
                url: 'http://sedit-web.mairie.local:9380/SeditGrhSMHisto',
              },
              {
                name: 'CDE : SMHISCDE eGrh',
                url: 'http://sedit-web.mairie.local:9680/SeditGrhSMHIScde',
              },
              {
                name: 'VILLE/CCAS : SMHISTO XnetRH',
                url: 'http://sedit-web.mairie.local:9180/SeditXNetRHSMHisto',
              },
              {
                name: 'CDE : SMHISCDE XnetRH',
                url: 'http://sedit-web.mairie.local:9780/SeditXNetRHSMHIScde',
              },
              {
                name: 'VILLE/CCAS : Accès RH SMPROD - vdi',
                url: 'http://sedit-web.mairie.local:8180/SeditGrhSMProd',
              },
              {
                name: 'Documentation des veilles réglementaires',
                url: 'rdoc/vrm/index.html',
              },
              {
                name: 'Guides PDF SeditRH',
                url: 'rdoc/seditrh/index.html',
              },
            ],
          },
          {
            title: 'Applications Intranet sur base de Test',
            type: 'Test',
            items: [
              {
                name: 'VILLE/CCAS : SMTEST eGrh',
                url: 'http://sedit-web.mairie.local:8580/SeditGrhSMTest',
              },
              {
                name: 'CDE : SMTCDE eGrh',
                url: 'http://sedit-web.mairie.local:9480/SeditGrhSMTcde',
              },
              {
                name: 'VILLE/CCAS : SMTEST XnetRH',
                url: 'http://sedit-web.mairie.local:8780/SeditXNetRHSMTest',
              },
              {
                name: 'CDE : SMTCDE XnetRH',
                url: 'http://sedit-web.mairie.local:9580/SeditXNetRHSMTcde',
              },
            ],
          },
          {
            title: 'Applications Complémentaires sur base de Production',
            type: 'Complémentaire',
            items: [
              {
                name: 'Kélio',
                url: 'https://badgeuse.ville-des-abymes.fr',
              },
              {
                name: 'Support GIG simplydesk',
                url: 'https://gig-conseil.simplydesk.com/',
              },
              {
                name: 'Accès Civitas',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/NzIAYwBteXNxbA==',
              },
              {
                name: 'Support BODET',
                url: 'https://bsupport.bodet-software.com/index.php',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Contrôle de légalité',
                url: 'https://www.efast.fr/ascl',
              },
              {
                name: 'Entrepôt des veilles statutaires (GIG)',
                url: 'https://aide.gig-conseil.fr/telechargements/',
              },
            ],
          },
        ],
      },
      {
        category: 'urbanisme',
        displayName: 'Urbanisme',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Oxalis',
                url: 'http://oxalis.mairie.local:8008/Oxalis/',
              },
              {
                name: 'GEODP',
                url: 'http://aruba.mairie.local:8099/geodp/',
              },
              {
                name: 'GEODP tablette',
                url: 'http://aruba.mairie.local:8099/geodp-tablette/',
              },
              {
                name: 'GEODP tablette (extranet)',
                url: 'http://5.187.121.37:8099/geodp-tablette/',
              },
              {
                name: 'GNAU',
                url: 'rdoc/gnau/index.html',
              },
            ],
          },
          {
            title: 'Applications Complémentaires sur base de Production',
            type: 'Complémentaire',
            items: [
              {
                name: 'Accès URBAPRO Dégrèvement TLE',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/NDcAYwBteXNxbA==',
              },
            ],
          },
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Karugéo',
                url: 'https://www.karugeo.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'vuepublique',
        displayName: 'Vie Publique',
        groups: [
          {
            title: 'Applications Externes à la ville des Abymes',
            type: 'Externe',
            items: [
              {
                name: 'Contrôle de légalité',
                url: 'https://www.efast.fr/ascl',
              },
            ],
          },
        ],
      },
      {
        category: 'servicetech',
        displayName: 'Service Technique',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Accès ATAL - vdi 01',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/MTQ5AGMAbXlzcWw=',
              },
              {
                name: 'Accès ATAL - vdi 02',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/MTUwAGMAbXlzcWw=',
              },
              {
                name: 'Accès ATAL - vdi 03',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/MTUzAGMAbXlzcWw=',
              },
              {
                name: 'Accès ATAL - vdi 04',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/MTUxAGMAbXlzcWw=',
              },
              {
                name: 'Accès ATAL - vdi 05',
                url: 'http://avocat.mairie.local:8080/guacamole/#/client/MTUyAGMAbXlzcWw=',
              },
            ],
          },
          {
            title: 'Applications SAS sur base de Production',
            type: 'SAS',
            items: [
              {
                name: 'OpenGST',
                url: 'https://abymes.opengst.fr/',
              },
            ],
          },
        ],
      },
      {
        category: 'courrier',
        displayName: 'Courrier',
        groups: [
          {
            title: 'Applications Intranet sur base de Production',
            type: 'Intranet',
            items: [
              {
                name: 'Courrier',
                url: 'http://labiche.mairie.local:15000',
              },
            ],
          },
        ],
      },
    ]

    // Insertion des données
    for (const appData of apps) {
      // Créer ou récupérer la catégorie
      const category = await Category.firstOrCreate(
        { category: appData.category },
        {
          category: appData.category,
          displayName: appData.displayName,
        }
      )

      // Créer les groupes
      for (const groupData of appData.groups) {
        const group = await Group.firstOrCreate(
          {
            categoryId: category.id,
            title: groupData.title,
          },
          {
            categoryId: category.id,
            title: groupData.title,
            type: groupData.type,
          }
        )

        // Créer les liens
        for (const itemData of groupData.items) {
          await Link.firstOrCreate(
            {
              groupId: group.id,
              name: itemData.name,
            },
            {
              groupId: group.id,
              name: itemData.name,
              url: itemData.url,
            }
          )
        }
      }
    }

    console.log('✅ Applications seeded successfully!')
  }
}
