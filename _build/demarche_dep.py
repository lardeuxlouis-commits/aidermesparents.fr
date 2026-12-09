"""Démarche APA pas à pas, relevée à la main sur les sites officiels (09/12/2026).

Seulement pour les départements qui ressortent dans la Search Console (requêtes « apa 77 », « apa drome »,
« apa chalon sur saone », pages Bouches-du-Rhône et Rhône les plus vues au 07/12/2026).
Pas de texte gabarit : chaque étape locale vient de la page du département citée dans SOURCES.
Les délais nationaux viennent de service-public.gouv.fr, fiche F10009 (vérifiée par service-public le 01/12/2026).
"""

RELEVE = "09/12/2026"
MAJ = "2026-12-09"

F10009 = "https://www.service-public.gouv.fr/particuliers/vosdroits/F10009"
TELESERVICE = "https://demande-autonomie.gouv.fr/"

# Étapes nationales (F10009) : accusé de réception, décision, premier versement.
ETAPE_AR = ("<b>Accusé de réception.</b> Le département a 10 jours pour accuser réception du dossier. "
            "S'il manque une pièce, il la réclame : mieux vaut tout joindre dès le départ.")
ETAPE_DECISION = ("<b>Décision.</b> Elle doit intervenir dans les 2 mois qui suivent la réception du dossier complet. "
                  "Le premier versement arrive le mois qui suit la décision d'attribution.")

DEMARCHE = {
    "13": {
        "dossier": "<b>Le dossier.</b> C'est le formulaire national cerfa n°16301 (document unique d'aide à l'autonomie), avec sa notice. "
                   "Il se télécharge sur <a href=\"https://www.departement13.fr/en-actions/solidarites/seniors/lallocation-personnalisee-dautonomie\" rel=\"noopener\" target=\"_blank\">la page APA du Département</a>.",
        "depot": "<b>L'envoi.</b> Par courrier au Département des Bouches-du-Rhône, Direction des Personnes Handicapées et des Personnes du Bel Âge, Service APA, "
                 "4 quai d'Arenc, CS 70095, 13304 Marseille cedex 02. La page du Département ne mentionne pas de dépôt en ligne.",
        "visite": "<b>L'évaluation.</b> Le service APA fait une première évaluation à partir du dossier. Si votre parent relève des GIR 1 à 4, "
                  "l'équipe sociale APA vient chez lui pour construire le plan d'aide avec lui et sa famille. En GIR 5 ou 6, l'APA n'est pas accordée.",
        "aide": "Pour être aidé à remplir le dossier : le CCAS de la commune, les Pôles infos seniors (qui ont remplacé les CLIC), les Maisons du Bel Âge, "
                "ou le numéro gratuit du Département, le 0 800 73 23 46.",
        "faq": [("Peut-on demander l'APA en ligne dans les Bouches-du-Rhône ?",
                 "La page APA du Département indique un envoi du formulaire cerfa n°16301 par courrier, au Service APA du 4 quai d'Arenc à Marseille. "
                 "Elle ne mentionne pas de dépôt en ligne (vérifié le 09/12/2026). En cas de doute, appelez le 0 800 73 23 46, numéro gratuit.")],
        "sources": [("Département des Bouches-du-Rhône, page « L'allocation personnalisée d'autonomie »",
                     "https://www.departement13.fr/en-actions/solidarites/seniors/lallocation-personnalisee-dautonomie")],
    },
    "77": {
        "dossier": "<b>Le dossier.</b> Le formulaire « demande d'aides à l'autonomie à domicile pour les personnes âgées » se retire à la maison départementale des solidarités, "
                   "au point d'autonomie territorial (PAT), au CCAS ou à la mairie. Il se télécharge aussi : "
                   "<a href=\"https://www.seine-et-marne.fr/sites/default/files/media/downloads/formulaire_demande_autonomie_cerfa_16301-01.pdf\" rel=\"noopener\" target=\"_blank\">formulaire cerfa n°16301 sur le site du Département (PDF)</a>. "
                   "Le certificat médical est facultatif.",
        "depot": "<b>L'envoi.</b> Par courrier au Département de Seine-et-Marne, Direction de l'autonomie, Service des Prestations, Hôtel du Département, CS 50377, 77010 Melun cedex. "
                 "La demande peut aussi se faire en ligne : le Département publie un "
                 "<a href=\"https://www.seine-et-marne.fr/fr/publications/guide-de-connexion-pour-demander-lapa-en-ligne\" rel=\"noopener\" target=\"_blank\">guide de connexion pour demander l'APA en ligne</a>.",
        "visite": "<b>L'évaluation.</b> Après une prise de rendez-vous, une équipe médico-sociale du Département vient au domicile de votre parent évaluer son autonomie. "
                  "Le Département calcule ensuite le montant et construit le plan d'aide.",
        "aide": "Questions sur le dossier : numéro unique du Département, 01 64 14 77 77, du lundi au vendredi de 8h à 18h sans interruption "
                "(pendant les vacances scolaires : 8h30 à 12h30 et 13h30 à 17h). Le Département précise que les droits sont ouverts dès la notification "
                "de la décision favorable et qu'ils se renouvellent tous les 5 ans.",
        "faq": [("Peut-on faire la demande d'APA en ligne en Seine-et-Marne ?",
                 "Oui. Le Département de Seine-et-Marne publie un guide de connexion pour demander l'APA en ligne. Le formulaire papier reste possible : "
                 "il s'envoie à la Direction de l'autonomie, Service des Prestations, CS 50377, 77010 Melun cedex (vérifié le 09/12/2026).")],
        "sources": [("Département de Seine-et-Marne, page « APA à domicile »", "https://www.seine-et-marne.fr/fr/apa-domicile"),
                    ("Département de Seine-et-Marne, guide de connexion pour demander l'APA en ligne",
                     "https://www.seine-et-marne.fr/fr/publications/guide-de-connexion-pour-demander-lapa-en-ligne")],
    },
    "26": {
        "dossier": "<b>Le dossier.</b> Il se retire au CCAS ou au CIAS, à défaut à la mairie de votre parent. Il se télécharge aussi : "
                   "<a href=\"https://www.ladrome.fr/wp-content/uploads/2023/10/formulaire-demande-autonomie-cerfa-16301-01.pdf\" rel=\"noopener\" target=\"_blank\">formulaire de demande d'APA à domicile du Département (PDF)</a>. "
                   "Le Département rappelle que ce sont les seuls documents officiels : personne ne doit vous faire payer un dossier ou un appel.",
        "depot": "<b>L'envoi.</b> À la Maison Départementale de l'Autonomie (MDA), Parc de Lautagne, 42 C avenue des Langories, Bâtiment G, BP 145, 26905 Valence cedex 9.",
        "visite": "<b>L'évaluation.</b> Un professionnel de la MDA, infirmier ou assistant social, vient au domicile évaluer la perte d'autonomie. "
                  "Si votre parent a droit à l'APA à domicile, un plan d'aide personnalisé lui est proposé. Les décisions arrivent par courrier.",
        "aide": "Questions sur le dossier : MDA Drôme Solidarités, 04 75 79 70 09, du lundi au vendredi de 9h à 12h30 et de 13h30 à 17h (fermé le jeudi après-midi). "
                "Le standard général du Département est le 04 75 79 26 26.",
        "faq": [("Quels sont les horaires de la MDA de la Drôme pour l'APA ?",
                 "D'après le site du Département (consulté le 09/12/2026), la MDA Drôme Solidarités répond au 04 75 79 70 09 du lundi au vendredi, "
                 "de 9h à 12h30 et de 13h30 à 17h, sauf le jeudi après-midi.")],
        "sources": [("Département de la Drôme, page « Seniors » (APA)", "https://www.ladrome.fr/mon-quotidien/solidarites/seniors/")],
    },
    "71": {
        "dossier": "<b>Le dossier.</b> Commencez par le court questionnaire du Département : il indique si votre parent doit demander l'APA au Département "
                   "ou une aide à sa caisse de retraite. Le formulaire papier « APA domicile » se télécharge sur "
                   "<a href=\"https://www.saoneetloire.fr/guide-des-aides/allocation-personnalisee-dautonomie-apa/\" rel=\"noopener\" target=\"_blank\">la page APA du Département</a>.",
        "depot": "<b>Le dépôt.</b> En ligne sur <a href=\"https://mesdemarches71.fr/apa/\" rel=\"noopener\" target=\"_blank\">mesdemarches71.fr</a>, où la demande se suit ensuite, "
                 "ou sur papier, à adresser à la Maison locale de l'autonomie (MLA) dont votre parent dépend (liste ci-dessous).",
        "visite": "<b>L'évaluation.</b> Un travailleur social vient au domicile évaluer la situation et bâtir avec votre parent un plan d'aide personnalisé. "
                  "Si vous employez directement une aide à domicile, l'APA peut être versée en Chèques autonomie 71.",
        "aide": "La carte mobilité inclusion peut se demander en même temps que l'APA.",
        "lieux_titre": "Les Maisons locales de l'autonomie en Saône-et-Loire (Chalon-sur-Saône, Mâcon, Autun…)",
        "lieux_intro": "Le Département les présente comme des lieux d'accueil et d'information de proximité pour les personnes âgées et leurs familles. "
                       "C'est à la MLA dont dépend votre parent que s'adresse le formulaire papier « APA domicile ». Le dépliant cite aussi le CLIC de Cluny.",
        "lieux": [
            ("Autun", "36, avenue Charles de Gaulle, 71400 Autun", "03 85 86 90 50"),
            ("Chalon-sur-Saône", "2, rue du Paradis, 71100 Chalon-sur-Saône (courriel : mla71chalon@saoneetloire71.fr)", "03 85 98 28 06"),
            ("Le Creusot", "2, avenue de Verdun, 71200 Le Creusot", "03 85 77 97 80"),
            ("Louhans", "3, rue des Bordes, 71500 Louhans", "03 85 75 85 85"),
            ("Mâcon", "Espace Duhesme, Bâtiment Loire, 18, rue de Flacé, 71026 Mâcon Cedex 9", "03 85 21 51 79"),
            ("Montceau-les-Mines", "8, rue François-Mitterrand, 71300 Montceau-les-Mines", "03 85 67 67 15"),
            ("Paray-le-Monial", "3 rue des Charmes, 71600 Paray-le-Monial", "03 85 88 05 70"),
            ("Cluny (CLIC)", "Association de coordination gérontologique du Clunisois, 1 rue des Ravattes, 71250 Cluny", "03 85 59 30 60"),
        ],
        "lieux_src": ("dépliant « Les Maisons locales de l'autonomie » du Département (juin 2024)",
                      "https://www.saoneetloire.fr/app/uploads/1/2024/06/FlyerMLA-Adresses.pdf"),
        "faq": [("Où faire la demande d'APA à Chalon-sur-Saône ?",
                 "À la Maison locale de l'autonomie de Chalon-sur-Saône, 2 rue du Paradis, 71100 Chalon-sur-Saône, téléphone 03 85 98 28 06, "
                 "du lundi au jeudi de 8h45 à 12h15 et de 13h45 à 17h15, le vendredi jusqu'à 16h15 (dépliant du Département, consulté le 09/12/2026). "
                 "La demande peut aussi se faire en ligne sur mesdemarches71.fr.")],
        "sources": [("Département de Saône-et-Loire, page « Allocation personnalisée d'autonomie (APA) »",
                     "https://www.saoneetloire.fr/guide-des-aides/allocation-personnalisee-dautonomie-apa/"),
                    ("Département de Saône-et-Loire, dépliant des Maisons locales de l'autonomie",
                     "https://www.saoneetloire.fr/app/uploads/1/2024/06/FlyerMLA-Adresses.pdf")],
    },
    "69": {
        "dossier": "<b>Le bon guichet.</b> Hors Métropole de Lyon, l'aide s'appelle l'ADPA et dépend du Département du Rhône (Direction de l'autonomie, "
                   "29-31 cours de la Liberté, 69483 Lyon Cedex 03, numéro gratuit 0800 86 98 69). À Lyon, Villeurbanne et dans les autres communes de la Métropole, "
                   "c'est la Direction de l'autonomie de la Métropole de Lyon (20 rue du Lac, CS 33569, 69505 Lyon Cedex 03, 04 78 63 40 40).",
        "depot": "<b>Le dépôt.</b> Avec le formulaire national cerfa n°16301. Pour le Département du Rhône, la fiche officielle renvoie aussi vers le "
                 "<a href=\"https://demande-autonomie.gouv.fr/\" rel=\"noopener\" target=\"_blank\">service en ligne national de demande d'aides à l'autonomie</a>.",
        "visite": "<b>L'évaluation.</b> Un professionnel de l'équipe médico-sociale vient au domicile évaluer la perte d'autonomie et proposer un plan d'aide.",
        "aide": "",
        "faq": [("Peut-on demander l'ADPA du Rhône en ligne ?",
                 "Oui pour le Département du Rhône (hors Métropole) : sa fiche sur le portail officiel pour-les-personnes-agees.gouv.fr renvoie vers le service en ligne "
                 "national de demande d'aides à l'autonomie (consulté le 09/12/2026). Le formulaire papier cerfa n°16301 reste possible.")],
        "sources": [("Fiche du Département du Rhône sur pour-les-personnes-agees.gouv.fr", "https://www.pour-les-personnes-agees.gouv.fr/annuaire-departements/rhone-69d"),
                    ("Fiche de la Métropole de Lyon sur pour-les-personnes-agees.gouv.fr", "https://www.pour-les-personnes-agees.gouv.fr/annuaire-departements/metropole-de-lyon-69m")],
    },
}


def _e(s):
    import html
    return html.escape(str(s or ""), quote=True)


def bloc_etapes(code, dans, de_dep_nom):
    """Section « étapes et délais » + liens utiles. Renvoie (html, faq) ou ("", [])."""
    D = DEMARCHE.get(code)
    if not D:
        return "", []
    items = [D["dossier"], D["depot"], ETAPE_AR, D["visite"], ETAPE_DECISION]
    h = (f'<section class="etapes-apa"><h2 id="etapes">Demander l\'APA {dans} : les étapes et les délais</h2>'
         f'<ol class="etapes">' + "".join(f"<li>{x}</li>" for x in items) + "</ol>")
    if D.get("aide"):
        h += f"<p>{_e(D['aide'])}</p>"
    h += ('<ul class="raccourcis"><li><a href="#simulateur">Estimer le montant de l\'APA</a></li>'
          '<li><a href="/grille-aggir/">Comprendre le GIR (grille AGGIR)</a></li>'
          '<li><a href="/apa/demande/">Pièces à joindre, urgence et recours</a></li>'
          '<li><a href="/apa/departements/">Le service APA des autres départements</a></li></ul>')
    src = " ; ".join(f'<a href="{_e(u)}" rel="noopener" target="_blank">{_e(t)}</a>' for t, u in D["sources"])
    h += (f'<p class="src">Démarche relevée le {RELEVE} sur : {src}. Délais nationaux : '
          f'<a href="{F10009}" rel="noopener" target="_blank">service-public.gouv.fr, fiche F10009</a> (vérifiée par l\'administration le 01/12/2026).</p></section>')
    if D.get("lieux"):
        t, u = D["lieux_src"]
        h += (f'<section><h2 id="mla">{_e(D["lieux_titre"])}</h2><p>{_e(D["lieux_intro"])}</p><ul class="lieux">'
              + "".join(f'<li><b>{_e(v)}</b> · {_e(a)} · <a href="tel:{_e(tel.replace(" ", ""))}">{_e(tel)}</a></li>' for v, a, tel in D["lieux"])
              + f'</ul><p class="src">Source : <a href="{_e(u)}" rel="noopener" target="_blank">{_e(t)}</a>, consulté le {RELEVE}.</p></section>')
    return h, D.get("faq", [])
