/* Explor’Action — catalogue actif, sources et reconnaissance terrain distinctes. */
const TERRITORIES=[
  {
    "id": "argeles",
    "name": "Argelès-sur-Mer",
    "kicker": "Mémoire, littoral & Albères",
    "icon": "🧭",
    "status": "ready",
    "research": [
      {
        "level": "facile",
        "name": "Autour d’Argelès-sur-Mer",
        "distanceKm": 10.5,
        "ascentM": 105,
        "descentM": 105,
        "time": "2 h",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/"
      },
      {
        "level": "tres-facile",
        "name": "Promenade du Front de Mer",
        "distanceKm": 5.1,
        "ascentM": 24,
        "descentM": 24,
        "time": "2 h",
        "mode": "pédestre",
        "status": "official-route-candidate",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/"
      },
      {
        "level": "difficile",
        "name": "La Tour de la Massane",
        "distanceKm": 12.5,
        "ascentM": 792,
        "descentM": 795,
        "time": "5 h 30",
        "mode": "pédestre",
        "status": "official-route-candidate",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/"
      },
      {
        "level": "difficile",
        "name": "Argelès Nature Trail – Font Andreu",
        "distanceKm": 14.4,
        "ascentM": 808,
        "descentM": 802,
        "time": "3 h",
        "mode": "trail / randonnée possible",
        "status": "official-route-candidate",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-font-andreu/"
      },
      {
        "level": "facile",
        "name": "Le Dolmen de la Cova de l’Alarb",
        "distanceKm": 3.6,
        "ascentM": 150,
        "descentM": 149,
        "time": "1 h 30",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/"
      }
    ],
    "playerStatus": "Disponible",
    "soonText": "",
    "universeTitle": "Du rivage aux Albères",
    "story": "Des quais au Racou, du village aux pentes des Albères, chaque aventure change de point de vue. Choisis une promenade d’observation ou une exploration de montagne selon tes envies et les conditions du jour.",
    "storyNote": "Univers narratif original Explor’Action. La mémoire de la Retirada est traitée comme un contenu historique à respecter, jamais comme un ressort de score ou un jeu de rôle.",
    "promise": "Relier village, rivage, temps long et montagne dans un même territoire.",
    "themeWords": [
      "Village",
      "Rivage",
      "Valmy",
      "Massane"
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "finale": {
      "title": "Le Territoire Relié",
      "kicker": "ÉPILOGUE DU TERRITOIRE",
      "intro": "Fil. Rivage. Mémoire. Vigie. Plaine. Expédition. Tu as parcouru les différentes échelles d’Argelès, de la ville et du littoral jusqu’aux reliefs des Albères. Il faut maintenant réunir tous ces fragments.",
      "question": "Que révèle l’ensemble des aventures d’Argelès-sur-Mer ?",
      "choices": [
        "Qu’Argelès se résume à sa plage",
        "Que la Massane est indépendante du reste du territoire",
        "Qu’Argelès relie village, rivage, mémoire et montagne dans un même territoire"
      ],
      "answer": "Qu’Argelès relie village, rivage, mémoire et montagne dans un même territoire",
      "ending": "Argelès se comprend par continuités : des rues au rivage, du littoral à Valmy, des pierres anciennes aux pentes de la Massane. Les distances changent, mais le territoire reste relié. Tu viens d’en parcourir les différentes profondeurs plutôt qu’un seul visage.",
      "badge": "🏆 Gardien du fil d’Argelès"
    },
    "validationNotice": "Contenu et sources vérifiés à distance. Les conditions réelles (travaux, météo, incendie, accès ponctuels) restent à contrôler avant le départ."
  },
  {
    "id": "standre",
    "name": "Saint-André",
    "kicker": "Art roman & légendes",
    "icon": "☀️",
    "status": "ready",
    "research": [
      {
        "level": "facile",
        "name": "Cœur roman de Saint-André — boucle Explor’Action à mesurer",
        "distanceKm": null,
        "ascentM": null,
        "time": "À mesurer en reconnaissance",
        "mode": "pédestre",
        "status": "field-required",
        "source": "https://www.saint-andre66.fr/eglise-romane/"
      },
      {
        "level": "benchmark",
        "name": "Benchmark officiel Baludik « Menace sur Saint-André »",
        "distanceKm": 1.06,
        "ascentM": null,
        "time": "≈ 1 h 30",
        "mode": "jeu géolocalisé",
        "status": "benchmark-only-not-route-basis",
        "source": "https://baludik.fr/parcours/2971-menace-sur-saint-andre/"
      },
      {
        "level": "documentation",
        "name": "Route de l’art roman — Saint-André",
        "distanceKm": null,
        "ascentM": null,
        "time": "Documentation patrimoniale",
        "mode": "patrimoine",
        "status": "source-only",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/explorer_la_destination_pyrenees_mediterranee/entrez-dans-lhistoire/route-de-lart-roman/"
      },
      {
        "level": "corridor",
        "name": "Liaison Mairie de Saint-André – EV8 Sorède",
        "distanceKm": 2.2,
        "ascentM": 28,
        "descentM": 3,
        "time": "durée cyclable affichée non retenue",
        "mode": "cyclo / corridor à reconnaître à pied",
        "status": "source-corridor-not-pedestrian-metric",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/"
      },
      {
        "level": "documentation",
        "name": "Histoire du monastère Sant Andreu de la Sureda",
        "distanceKm": null,
        "ascentM": null,
        "time": "documentation historique",
        "mode": "patrimoine",
        "status": "municipal-source",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/"
      },
      {
        "level": "documentation",
        "name": "Terrae Cognitae — patrimoine en 3D",
        "distanceKm": null,
        "ascentM": null,
        "time": "documentation culturelle",
        "mode": "patrimoine / 3D",
        "status": "municipal-source",
        "source": "https://www.saint-andre66.fr/terrae-cognitae/"
      }
    ],
    "playerStatus": "Disponible",
    "soonText": "",
    "universeTitle": "Les portes de Saint-André",
    "story": "Au cœur du village, les pierres de l’église côtoient les lieux de culture. Plus loin, les rues ouvrent sur le piémont des Albères. Lis le patrimoine à ton rythme, entre architecture, histoire et orientation.",
    "storyNote": "Univers volontairement distinct du parcours Baludik local « Menace sur Saint-André ». Le benchmark Baludik sert seulement à évaluer l’échelle d’un jeu urbain ; aucun scénario ni énigme n’est repris.",
    "promise": "Faire du cœur roman et du piémont un terrain d’enquête où pierre, histoire, art et orientation se répondent.",
    "themeWords": [
      "Art roman",
      "Abbaye",
      "Images",
      "Piémont"
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "finale": {
      "title": "La Mémoire en Mouvement",
      "kicker": "ÉPILOGUE DU TERRITOIRE",
      "intro": "Pierre. Chronique. Transmission. Orientation. Plaine. À Saint-André, les cinq fragments joueurs partent du cœur roman puis ouvrent progressivement le regard vers l’histoire, les images et le piémont. La grande boucle inter-villages reste un chantier de reconnaissance séparé.",
      "question": "Que racontent ensemble tous les fragments de Saint-André ?",
      "choices": [
        "Que l’histoire du village s’arrête au Moyen Âge",
        "Que seule la façade romane compte",
        "Que le patrimoine se lit de la pierre au paysage et se transmet en changeant de regard"
      ],
      "answer": "Que le patrimoine se lit de la pierre au paysage et se transmet en changeant de regard",
      "ending": "Saint-André ne se limite pas à un monument. La pierre garde des traces, les chroniques les replacent dans le temps, les outils de médiation les rendent lisibles et le paysage replace le village au pied des Albères. Tu as transformé un patrimoine immobile en lecture active du territoire.",
      "badge": "🏆 Passe-mémoire de Saint-André"
    },
    "validationNotice": "Contenu et sources vérifiés à distance. Les conditions réelles (travaux, météo, incendie, accès ponctuels) restent à contrôler avant le départ."
  },
  {
    "id": "laroque",
    "name": "Laroque-des-Albères",
    "kicker": "Village fortifié & montagne",
    "icon": "🏰",
    "status": "soon",
    "research": [
      {
        "level": "facile",
        "name": "Découverte du village et environs",
        "distanceKm": 3,
        "ascentM": 100,
        "time": "1 h 30",
        "source": "https://www.laroque-des-alberes.fr/fr/office-de-tourisme/randonner/circuits/la%20randonnee%20des%20enfants%20village%20-10.html"
      },
      {
        "level": "intermediaire",
        "name": "Randonnée des Deux Fontaines",
        "distanceKm": 10.8,
        "ascentM": 400,
        "time": "4 h 15",
        "source": "https://www.laroque-des-alberes.fr/fr/office-de-tourisme/randonner/circuits/"
      },
      {
        "level": "difficile",
        "name": "Roc del Grevol et Pic d’Orella",
        "distanceKm": 17.7,
        "ascentM": 900,
        "time": "5 h",
        "source": "https://www.laroque-des-alberes.fr/fr/office-de-tourisme/randonner/circuits/le%20roc%20del%20grevol%20et%20le%20pic%20d%27orella-4.html"
      }
    ],
    "playerStatus": "Bientôt",
    "soonText": "Un nouvel univers Explor’Action est en préparation à Laroque-des-Albères."
  },
  {
    "id": "villelongue",
    "name": "Villelongue-dels-Monts",
    "kicker": "Prieuré, forêt & relief",
    "icon": "🌿",
    "status": "soon",
    "research": [
      {
        "level": "intermediaire",
        "name": "Prieuré Santa-Maria-del-Vilar par les mas catalans",
        "distanceKm": 8.6,
        "ascentM": 481,
        "time": "3 h 30",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-prieure-santa-maria-del-vilar-par-les-mas-catalans/"
      }
    ],
    "playerStatus": "Bientôt",
    "soonText": "Un nouvel univers Explor’Action est en préparation à Villelongue-dels-Monts."
  },
  {
    "id": "collioure",
    "name": "Collioure",
    "kicker": "Couleurs, forts & crêtes",
    "icon": "🎨",
    "status": "ready",
    "research": [
      {
        "level": "facile",
        "name": "Entre le Château Royal et le Fort Saint-Elme",
        "distanceKm": 4.1,
        "ascentM": 163,
        "descentM": 166,
        "time": "1 h 02",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-entre-le-chateau-royal-et-le-fort-st-elme/"
      },
      {
        "level": "facile",
        "name": "Les Chemins du Fauvisme",
        "distanceKm": null,
        "ascentM": 8,
        "descentM": 9,
        "time": "1 h 30",
        "mode": "pédestre",
        "status": "official-route-distance-anomaly",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "note": "La page officielle affiche 463,1 km : distance rejetée et à remesurer."
      },
      {
        "level": "difficile",
        "name": "Massif de la Madeloc",
        "distanceKm": 16.5,
        "ascentM": 963,
        "descentM": 962,
        "time": "6 h 30",
        "mode": "pédestre",
        "status": "official-route-candidate",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/"
      },
      {
        "level": "intermediaire",
        "name": "Les Hauts de Collioure",
        "distanceKm": 9.6,
        "ascentM": 401,
        "descentM": 401,
        "time": "3 h 02",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/"
      }
    ],
    "playerStatus": "Disponible",
    "soonText": "",
    "universeTitle": "Les regards de Collioure",
    "story": "Regarde la baie comme un peintre, puis change d’échelle en découvrant les hauteurs et les fortifications. Les chemins de Collioure offrent plusieurs façons de comprendre le même paysage.",
    "storyNote": "Univers narratif original Explor’Action. Le parcours facile Château Royal–Fort Saint-Elme sert de base officielle ; les points d’observation doivent encore être validés en reconnaissance.",
    "promise": "Passer de la couleur aux crêtes sans transformer Collioure en simple carte postale.",
    "themeWords": [
      "Baie",
      "Fauvisme",
      "Vignes",
      "Madeloc"
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "finale": {
      "title": "Le Regard Réuni",
      "kicker": "ÉPILOGUE DU TERRITOIRE",
      "intro": "Regards. Couleur. Relief. Signal. Rivage. Expédition. Tu as observé Collioure depuis la baie, à travers les peintres, sur les hauteurs et jusqu’au système de vigie. Tous les fragments changent de sens lorsqu’on les regarde ensemble.",
      "question": "Quelle idée relie le mieux toutes les aventures de Collioure ?",
      "choices": [
        "La couleur est le seul patrimoine de Collioure",
        "Les hauteurs n’ont aucun lien avec la ville",
        "Collioure change selon le point de vue, de la baie jusqu’aux crêtes"
      ],
      "answer": "Collioure change selon le point de vue, de la baie jusqu’aux crêtes",
      "ending": "À Collioure, regarder est déjà explorer. La forme de la baie, les constructions, les couleurs, les vignes et les crêtes composent des lectures différentes d’un même lieu. L’aventure se termine lorsque tu comprends que le paysage n’est jamais figé : il dépend de l’endroit depuis lequel on le lit.",
      "badge": "🏆 Éclaireur des regards de Collioure"
    },
    "validationNotice": "Contenu et sources vérifiés à distance. Les conditions réelles (travaux, météo, incendie, accès ponctuels) restent à contrôler avant le départ."
  },
  {
    "id": "portvendres",
    "name": "Port-Vendres",
    "kicker": "Grand port & patrimoine maritime",
    "icon": "⚓",
    "status": "ready",
    "research": [
      {
        "level": "facile",
        "name": "Port-Vendres à travers l’histoire",
        "distanceKm": 5.4,
        "ascentM": 124,
        "descentM": 124,
        "time": "1 h 30",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/port-vendres-a-travers-lhistoire/"
      },
      {
        "level": "intermediaire",
        "name": "Grand tour du Cap Béar par Paulilles",
        "distanceKm": 11.6,
        "ascentM": 371,
        "descentM": 351,
        "time": "4 h",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/"
      },
      {
        "level": "intermediaire",
        "name": "Port-Vendres à Collioure par le Fort Saint-Elme",
        "distanceKm": 7.7,
        "ascentM": 361,
        "time": "2 h 05",
        "mode": "pédestre",
        "status": "official-route-candidate",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/de-port-vendres-a-collioure-par-le-fort-saint-elme/"
      },
      {
        "level": "facile",
        "name": "Randonnée dans les vignes",
        "distanceKm": 8.8,
        "ascentM": 314,
        "descentM": 313,
        "time": "4 h",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/"
      },
      {
        "level": "difficile",
        "name": "Le Chemin des forts",
        "distanceKm": 19,
        "ascentM": 884,
        "descentM": 883,
        "time": "8 h",
        "mode": "pédestre",
        "status": "official-route",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/"
      }
    ],
    "playerStatus": "Disponible",
    "soonText": "",
    "universeTitle": "Port, cap, vignes et fortifications",
    "story": "Du mouvement des quais aux caps, des vignes aux ouvrages défensifs, découvre les liens entre relief, mer et histoire. Chaque aventure propose une autre lecture de Port-Vendres.",
    "storyNote": "Univers narratif original Explor’Action. Les itinéraires et faits patrimoniaux sont documentés ; les géofences et l’observabilité des énigmes restent à reconnaître sur le terrain.",
    "promise": "Du quai aux crêtes, comprendre comment mer, relief, vigne et défense ont organisé le territoire.",
    "themeWords": [
      "Port",
      "Cap Béar",
      "Vignes",
      "Fortifications"
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "finale": {
      "title": "La Porte de la Côte Vermeille",
      "kicker": "ÉPILOGUE DU TERRITOIRE",
      "intro": "Signaux. Horizon. Passage. Réseau. Littoral. Du port aux crêtes, tu as suivi plusieurs façons de lire Port-Vendres. Il reste à comprendre ce qui relie le quai, le cap, la vigne, le littoral et les fortifications.",
      "question": "Que racontent ensemble tous les fragments de Port-Vendres ?",
      "choices": [
        "Que Port-Vendres ne se comprend qu’en restant sur les quais",
        "Que les fortifications sont sans lien avec le relief",
        "Que le territoire s’organise autour des passages entre mer, relief, échanges et défense"
      ],
      "answer": "Que le territoire s’organise autour des passages entre mer, relief, échanges et défense",
      "ending": "Port-Vendres n’est pas un décor maritime isolé. Le port, les caps, les chemins viticoles et les ouvrages militaires se répondent parce que le relief impose des passages, protège des mouillages et organise les déplacements. Tu as appris à lire cette articulation plutôt qu’à collectionner des points sur une carte.",
      "badge": "🏆 Gardien des passages de Port-Vendres"
    },
    "validationNotice": "Contenu et sources vérifiés à distance. Les conditions réelles (travaux, météo, incendie, accès ponctuels) restent à contrôler avant le départ."
  },
  {
    "id": "banyuls",
    "name": "Banyuls-sur-Mer",
    "kicker": "Mer, art, vigne & relief",
    "icon": "🍇",
    "status": "ready",
    "research": [
      {
        "level": "facile",
        "name": "Le Cami d’Anicet",
        "distanceKm": 7.4,
        "ascentM": 253,
        "time": "2 h 30",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/"
      },
      {
        "level": "intermediaire",
        "name": "Sentier littoral Les Elmes → Le Troc",
        "distanceKm": 2.8,
        "ascentM": 77,
        "time": "1 h 30",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/"
      },
      {
        "level": "difficile",
        "name": "Les Balcons de la Côte Vermeille",
        "distanceKm": 13,
        "ascentM": 676,
        "time": "4 h 04",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-balcons-de-la-cote-vermeille/"
      },
      {
        "level": "difficile",
        "name": "Troc → Peyrefite",
        "distanceKm": 4.5,
        "ascentM": 232,
        "time": "2 h",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-plage-du-troc-banyuls-sur-mer-plage-de-peyrefite/"
      }
    ],
    "universeTitle": "Les éclats de Banyuls",
    "story": "Les sculptures, les ruelles, les vignes et la recherche marine se rencontrent ici entre Méditerranée et Albères. Choisis le fil que tu souhaites suivre : art, paysages, sciences ou mémoire.",
    "storyNote": "La narration Explor’Action est une fiction de jeu. Les faits historiques, artistiques, naturels et les données de randonnée sont issus de sources identifiées.",
    "promise": "Choisis ton effort, suis le terrain et récupère l’éclat propre à chaque aventure.",
    "playerStatus": "Disponible",
    "themeWords": [
      "Maillol",
      "Vignes",
      "Ville",
      "Méditerranée"
    ],
    "finale": {
      "title": "Le Cœur de Banyuls",
      "kicker": "ÉPILOGUE DU TERRITOIRE",
      "intro": "Mémoire. Terre. Regards. Mer. Rivage. Expédition. Tu as parcouru plusieurs visages de Banyuls. Il faut maintenant comprendre ce qui relie tous ces éclats.",
      "question": "Que racontent ensemble tous les éclats ?",
      "choices": [
        "Que Banyuls ne se découvre qu’en voiture",
        "Que seule la mer compte ici",
        "Qu’un territoire ne se résume jamais à un seul lieu"
      ],
      "answer": "Qu’un territoire ne se résume jamais à un seul lieu",
      "ending": "Banyuls se lit en marchant : une œuvre répond à une ruelle, une vigne au relief, un regard d’artiste à la mer et la science à la protection du vivant. Tu n’as pas seulement terminé plusieurs aventures : tu as appris à lire un territoire.",
      "badge": "🏆 Gardien de Banyuls"
    },
    "developmentStatus": "ready-content-field-monitoring",
    "soonText": "",
    "validationNotice": "Contenu et sources vérifiés à distance. Les conditions réelles (travaux, météo, incendie, accès ponctuels) restent à contrôler avant le départ."
  },
  {
    "id": "sorede",
    "name": "Sorède",
    "kicker": "Four solaire, forêt & sommets",
    "icon": "🌞",
    "status": "soon",
    "research": [
      {
        "level": "difficile",
        "name": "Sorède → Roc de les Medes",
        "distanceKm": 6.6,
        "ascentM": 682,
        "time": "3 h",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/de-sorede-au-roc-de-les-medes/"
      },
      {
        "level": "difficile",
        "name": "Sorède → Pic Néoulous",
        "distanceKm": 7.9,
        "ascentM": 1196,
        "time": "2 h 04",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sorede-pic-neoulous/"
      }
    ],
    "playerStatus": "Bientôt",
    "soonText": "Un nouvel univers Explor’Action est en préparation à Sorède."
  },
  {
    "id": "montesquieu",
    "name": "Montesquieu-des-Albères",
    "kicker": "Botanique, château & relief",
    "icon": "⛰️",
    "status": "soon",
    "research": [
      {
        "level": "intermediaire",
        "name": "Sentier botanique",
        "distanceKm": 4.1,
        "ascentM": 232,
        "time": "1 h 03",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sentier-botanique-de-montesquieu-des-alberes/"
      },
      {
        "level": "intermediaire",
        "name": "Tour de Montesquieu",
        "distanceKm": 15.5,
        "ascentM": 257,
        "time": "4 h 04",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-tour-de-montesquieu/"
      }
    ],
    "playerStatus": "Bientôt",
    "soonText": "Un nouvel univers Explor’Action est en préparation à Montesquieu-des-Albères."
  },
  {
    "id": "palau",
    "name": "Palau-del-Vidre",
    "kicker": "Maîtres verriers & patrimoine",
    "icon": "💎",
    "status": "soon",
    "research": [
      {
        "level": "facile",
        "name": "Village, verriers et lac",
        "distanceKm": 2,
        "ascentM": null,
        "time": "Parcours santé autour du lac ≈ 2 km",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/explorer_la_destination_pyrenees_mediterranee/les-villages-incontournables-en-pyrenees-mediterranee/palau-del-vidre/"
      }
    ],
    "playerStatus": "Bientôt",
    "soonText": "Un nouvel univers Explor’Action est en préparation à Palau-del-Vidre."
  },
  {
    "id": "theza",
    "name": "Théza",
    "kicker": "Patrimoine local & plaine",
    "icon": "🔥",
    "status": "soon",
    "research": [],
    "playerStatus": "Bientôt",
    "soonText": "Un nouvel univers Explor’Action est en préparation à Théza."
  }
];
const MISSIONS=[
  {
    "id": "maillol",
    "icon": "🎨",
    "title": "L’Héritage Maillol",
    "tag": "Art • Histoire • Cap d’Osna",
    "duration": "2 h – 3 h avec le jeu",
    "difficulty": "Intermédiaire",
    "story": "Un carnet attribué à un ancien élève de Maillol a été retrouvé. Explore le Cap d’Osna et le front de mer pour recomposer le mot qui protège son héritage.",
    "final": "HARMONIE",
    "steps": [
      {
        "name": "Office de Tourisme / départ",
        "lat": 42.4837,
        "lng": 3.1288,
        "radius": 140,
        "fact": "Le circuit officiel « Dans les pas d’Aristide » part du centre et traverse le Cap d’Osna.",
        "type": "cipher",
        "q": "Décode NBJMMPM avec un César -1 : chaque lettre recule d’un rang.",
        "answers": [
          "maillol"
        ],
        "hint": "Commence par N → M.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "text",
        "routeInstruction": "Commence à l’Office de tourisme. Ne pars vers la mairie qu’après cette première énigme.",
        "audience": {
          "enfant": {
            "q": "Petit code : recule chaque lettre d’une place. NBJMMPM devient le nom de quel artiste ?",
            "choices": [
              "Maillol",
              "Miró",
              "Matisse"
            ],
            "answers": [
              "maillol"
            ],
            "interaction": "choice",
            "hint": "N devient M.",
            "hint2": "Décale chaque lettre d’un rang vers l’arrière : N devient M, B devient A."
          },
          "adulte": {
            "q": "Sans utiliser l’indice, décode NBJMMPM avec un César -1. Le résultat doit être un nom lié au parcours.",
            "interaction": "text",
            "hint": "Une seule opération est nécessaire.",
            "hint2": "Décale chaque lettre d’un rang vers l’arrière : N devient M, B devient A.",
            "answers": [
              "maillol"
            ]
          },
          "ado": {
            "q": "Décode NBJMMPM avec un César -1 : chaque lettre recule d’un rang.",
            "answers": [
              "maillol"
            ],
            "interaction": "text",
            "hint": "Commence par N → M.",
            "hint2": "Décale chaque lettre d’un rang vers l’arrière : N devient M, B devient A."
          }
        },
        "locationMode": "gps",
        "hint2": "Décale chaque lettre d’un rang vers l’arrière : N devient M, B devient A.",
        "id": "maillol-s01"
      },
      {
        "name": "Hôtel de Ville & jardin",
        "lat": 42.4837,
        "lng": 3.1289,
        "radius": 140,
        "fact": "Dans le jardin de la mairie se trouve Esquisse pour l’Harmonie, dernière œuvre de Maillol.",
        "type": "choice",
        "q": "Dans le jardin de la mairie, identifie l’œuvre de Maillol dont le titre contient le mot « Harmonie ».",
        "choices": [
          "La Nuit",
          "La Vigne",
          "Le Port",
          "Esquisse pour l’Harmonie"
        ],
        "answers": [
          "esquisse pour l harmonie",
          "harmonie"
        ],
        "hint": "Regarde le cartel ou le titre de l’œuvre.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Quelle œuvre du jardin parle d’« Harmonie » ?",
            "choices": [
              "Le Port",
              "Esquisse pour l’Harmonie",
              "La Nuit"
            ],
            "answers": [
              "esquisse pour l harmonie",
              "harmonie"
            ],
            "interaction": "choice",
            "hint": "Le mot est dans le titre.",
            "hint2": "Le titre complet commence par « Esquisse pour… »."
          },
          "adulte": {
            "q": "Observe le jardin et retrouve le titre de la dernière œuvre de Maillol indiquée par les sources locales.",
            "answers": [
              "esquisse pour l harmonie",
              "harmonie"
            ],
            "interaction": "text",
            "hint": "Le titre se termine par « Harmonie ».",
            "hint2": "Le titre complet commence par « Esquisse pour… »."
          },
          "ado": {
            "q": "Dans le jardin de la mairie, identifie l’œuvre de Maillol dont le titre contient le mot « Harmonie ».",
            "answers": [
              "esquisse pour l harmonie",
              "harmonie"
            ],
            "choices": [
              "Esquisse pour l’Harmonie",
              "La Vigne",
              "Le Port",
              "La Nuit"
            ],
            "interaction": "choice",
            "hint": "Regarde le cartel ou le titre de l’œuvre.",
            "hint2": "Le titre complet commence par « Esquisse pour… »."
          }
        },
        "locationMode": "gps",
        "hint2": "Le titre complet commence par « Esquisse pour… ».",
        "id": "maillol-s02",
        "routeInstruction": "Cherche le secteur « Hôtel de Ville & jardin » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Place Paul Reig",
        "lat": 42.4835,
        "lng": 3.1294,
        "radius": 160,
        "fact": "Le parcours officiel passe par la place Paul Reig avant de longer la plage.",
        "type": "riddle",
        "q": "Le circuit officiel te conduit vers le quartier où Maillol a vécu et où il est né. Quel est ce quartier ?",
        "answers": [
          "cap dosna",
          "cap d osna",
          "cap d’osna"
        ],
        "hint": "Son nom commence par Cap d…",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Rejoins la place Paul Reig, en restant sur les voies publiques. Le départ vers la place Bassères vient après cette étape.",
        "audience": {
          "enfant": {
            "q": "Comment s’appelle le quartier en escaliers lié à Maillol ?",
            "choices": [
              "Paulilles",
              "Cap d’Osna",
              "Le Racou"
            ],
            "answers": [
              "cap dosna",
              "cap d osna"
            ],
            "interaction": "choice",
            "hint": "Il commence par « Cap ».",
            "hint2": "Le quartier commence par « Cap d’… »."
          },
          "adulte": {
            "q": "Retrouve le nom du quartier typique où le circuit « Dans les pas d’Aristide » serpente.",
            "answers": [
              "cap dosna",
              "cap d osna"
            ],
            "interaction": "text",
            "hint": "Lis les indications du circuit.",
            "hint2": "Le quartier commence par « Cap d’… »."
          },
          "ado": {
            "q": "Le circuit officiel te conduit vers le quartier où Maillol a vécu et où il est né. Quel est ce quartier ?",
            "answers": [
              "cap dosna",
              "cap d osna",
              "cap d’osna"
            ],
            "interaction": "text",
            "hint": "Son nom commence par Cap d…",
            "hint2": "Le quartier commence par « Cap d’… »."
          }
        },
        "hint2": "Le quartier commence par « Cap d’… ».",
        "id": "maillol-s03"
      },
      {
        "name": "Place Bassères",
        "lat": 42.4827,
        "lng": 3.132,
        "radius": 180,
        "fact": "La place Bassères marque l’entrée du circuit dans le Cap d’Osna.",
        "type": "sequence",
        "q": "Remets les quatre jalons du départ dans l’ordre du circuit officiel.",
        "answers": [
          "hotel de ville > place paul reig > plage > place basseres"
        ],
        "hint": "Le parcours part de la mairie, traverse Paul Reig, longe la plage puis rejoint Bassères.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "sequence",
        "choices": [
          "Hôtel de Ville",
          "Plage",
          "Place Bassères",
          "Place Paul Reig"
        ],
        "sequence": [
          "Hôtel de Ville",
          "Place Paul Reig",
          "Plage",
          "Place Bassères"
        ],
        "locationMode": "trail",
        "routeInstruction": "Depuis la place Paul Reig, suis le circuit officiel le long de la plage en direction de Port-Vendres jusqu’à la place Bassères.",
        "audience": {
          "enfant": {
            "q": "Touche les lieux dans l’ordre où tu les rencontres.",
            "choices": [
              "Plage",
              "Hôtel de Ville",
              "Place Bassères",
              "Place Paul Reig"
            ],
            "sequence": [
              "Hôtel de Ville",
              "Place Paul Reig",
              "Plage",
              "Place Bassères"
            ],
            "answers": [
              "hotel de ville > place paul reig > plage > place basseres"
            ],
            "interaction": "sequence",
            "hint": "Commence par l’Hôtel de Ville.",
            "hint2": "Mairie → Paul Reig → plage → Bassères."
          },
          "adulte": {
            "q": "Remets les quatre jalons du départ dans l’ordre du circuit officiel.",
            "choices": [
              "Plage",
              "Place Bassères",
              "Place Paul Reig",
              "Hôtel de Ville"
            ],
            "sequence": [
              "Hôtel de Ville",
              "Place Paul Reig",
              "Plage",
              "Place Bassères"
            ],
            "answers": [
              "hotel de ville > place paul reig > plage > place basseres"
            ],
            "interaction": "sequence",
            "hint": "Le parcours part de la mairie, traverse Paul Reig, longe la plage puis rejoint Bassères.",
            "hint2": "Mairie → Paul Reig → plage → Bassères."
          },
          "ado": {
            "q": "Remets les quatre jalons du départ dans l’ordre du circuit officiel.",
            "answers": [
              "hotel de ville > place paul reig > plage > place basseres"
            ],
            "choices": [
              "Plage",
              "Place Bassères",
              "Place Paul Reig",
              "Hôtel de Ville"
            ],
            "interaction": "sequence",
            "hint": "Le parcours part de la mairie, traverse Paul Reig, longe la plage puis rejoint Bassères.",
            "hint2": "Mairie → Paul Reig → plage → Bassères."
          }
        },
        "hint2": "Mairie → Paul Reig → plage → Bassères.",
        "id": "maillol-s04"
      },
      {
        "name": "Rue Aristide Maillol",
        "lat": 42.4824,
        "lng": 3.1317,
        "radius": 180,
        "fact": "La rue Aristide Maillol, avec ses escaliers, fait partie du circuit officiel.",
        "type": "observation",
        "q": "Lis la plaque de rue : quel prénom complète « … Maillol » ?",
        "answers": [
          "aristide"
        ],
        "hint": "Le prénom de l’artiste.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "À la place Bassères, prends les escaliers de la rue Aristide Maillol comme l’indique le circuit officiel.",
        "audience": {
          "enfant": {
            "q": "Reconstitue le nom de la rue à partir des deux éléments de la plaque, dans l’ordre prénom puis nom.",
            "choices": [
              "Maillol",
              "Aristide"
            ],
            "answers": [
              "aristide"
            ],
            "interaction": "sequence",
            "hint": "Commence par le prénom de l’artiste.",
            "hint2": "Le nom de famille est Maillol.",
            "sequence": [
              "Aristide",
              "Maillol"
            ]
          },
          "adulte": {
            "q": "Ne réponds qu’après avoir localisé la plaque de la rue portant le nom complet de l’artiste. Quel prénom y figure ?",
            "answers": [
              "aristide"
            ],
            "interaction": "text",
            "hint": "Le lieu donne directement la réponse.",
            "hint2": "La plaque porte le nom complet de l’artiste."
          },
          "ado": {
            "q": "Lis la plaque de rue : quel prénom complète « … Maillol » ?",
            "answers": [
              "aristide"
            ],
            "interaction": "text",
            "hint": "Le prénom de l’artiste.",
            "hint2": "La plaque porte le nom complet de l’artiste."
          }
        },
        "hint2": "La plaque porte le nom complet de l’artiste.",
        "id": "maillol-s05"
      },
      {
        "name": "Cap d’Osna",
        "lat": 42.4821,
        "lng": 3.1321,
        "radius": 220,
        "fact": "Ancien quartier de pêcheurs-vignerons, le Cap d’Osna est lié à l’enfance de Maillol.",
        "type": "logic",
        "q": "Maillol est né en 1861. Additionne les quatre chiffres.",
        "answers": [
          "16",
          "seize"
        ],
        "hint": "1 + 8 + 6 + 1.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "numeric",
        "locationMode": "trail",
        "routeInstruction": "Continue à suivre les panneaux du circuit dans les ruelles et escaliers du Cap d’Osna.",
        "audience": {
          "enfant": {
            "q": "1 + 8 + 6 + 1 = ?",
            "answers": [
              "16",
              "seize"
            ],
            "interaction": "numeric",
            "hint": "Additionne deux chiffres à la fois.",
            "hint2": "1 + 8 + 6 + 1 donne le résultat."
          },
          "adulte": {
            "q": "Le parcours te ramène à 1861. Calcule la somme de ses chiffres sans calculatrice.",
            "answers": [
              "16",
              "seize"
            ],
            "interaction": "numeric",
            "hint": "Le résultat est inférieur à 20.",
            "hint2": "1 + 8 + 6 + 1 donne le résultat."
          },
          "ado": {
            "q": "Maillol est né en 1861. Additionne les quatre chiffres.",
            "answers": [
              "16",
              "seize"
            ],
            "interaction": "numeric",
            "hint": "1 + 8 + 6 + 1.",
            "hint2": "1 + 8 + 6 + 1 donne le résultat."
          }
        },
        "hint2": "1 + 8 + 6 + 1 donne le résultat.",
        "id": "maillol-s06"
      },
      {
        "name": "Allées Maillol",
        "lat": 42.4827,
        "lng": 3.1278,
        "radius": 220,
        "fact": "La Jeune Fille Allongée est visible sur les Allées Maillol.",
        "type": "choice",
        "q": "Sur les Allées Maillol, identifie l’œuvre installée ici.",
        "choices": [
          "La Victoire",
          "Méditerranée",
          "Jeune Fille Allongée",
          "Le Penseur"
        ],
        "answers": [
          "jeune fille allongee"
        ],
        "hint": "Le cartel de l’œuvre donne le titre.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/admirer-les-statues-de-maillol-en-front-de-mer/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Quelle sculpture de Maillol vois-tu sur les Allées ?",
            "choices": [
              "Le Penseur",
              "Jeune Fille Allongée",
              "La Victoire"
            ],
            "answers": [
              "jeune fille allongee"
            ],
            "interaction": "choice",
            "hint": "Observe le cartel.",
            "hint2": "Le titre décrit une jeune figure en position allongée."
          },
          "adulte": {
            "q": "Retrouve le titre exact de la sculpture de Maillol installée sur les Allées qui portent son nom.",
            "answers": [
              "jeune fille allongee"
            ],
            "interaction": "text",
            "hint": "La posture de la figure aide autant que le cartel.",
            "hint2": "Le titre décrit une jeune figure en position allongée."
          },
          "ado": {
            "q": "Sur les Allées Maillol, identifie l’œuvre installée ici.",
            "answers": [
              "jeune fille allongee"
            ],
            "choices": [
              "Jeune Fille Allongée",
              "Le Penseur",
              "La Victoire",
              "Méditerranée"
            ],
            "interaction": "choice",
            "hint": "Le cartel de l’œuvre donne le titre.",
            "hint2": "Le titre décrit une jeune figure en position allongée."
          }
        },
        "locationMode": "gps",
        "hint2": "Le titre décrit une jeune figure en position allongée.",
        "id": "maillol-s07",
        "routeInstruction": "Cherche le secteur « Allées Maillol » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Front de mer – sculptures",
        "lat": 42.4837,
        "lng": 3.1302,
        "radius": 220,
        "fact": "Le front de mer expose notamment L’Air, L’Action enchaînée et Île de France sans bras.",
        "type": "multi",
        "q": "Sur le front de mer, complète le titre d’une œuvre de Maillol : « L’Action … »",
        "answers": [
          "enchainee",
          "enchaînée"
        ],
        "hint": "Le mot évoque quelque chose qui est retenu.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/admirer-les-statues-de-maillol-en-front-de-mer/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Retrouve les DEUX titres du front de mer qui commencent par L’.",
            "choices": [
              "L’Air",
              "L’Action enchaînée",
              "La Sardane",
              "Le Dôme"
            ],
            "answers": [
              "enchainee"
            ],
            "interaction": "multi",
            "hint": "Cherche les titres des sculptures de Maillol.",
            "hint2": "L’un évoque l’air ; l’autre un mouvement empêché.",
            "multiAnswers": [
              "L’Air",
              "L’Action enchaînée"
            ]
          },
          "adulte": {
            "q": "Parmi les sculptures du front de mer, retrouve celle dont le titre associe l’action à une contrainte. Donne le second mot du titre.",
            "answers": [
              "enchainee"
            ],
            "interaction": "text",
            "hint": "Le cartel suffit.",
            "hint2": "Le mot recherché signifie retenue par des chaînes."
          },
          "ado": {
            "q": "Sur le front de mer, complète le titre d’une œuvre de Maillol : « L’Action … »",
            "answers": [
              "enchainee",
              "enchaînée"
            ],
            "interaction": "text",
            "hint": "Le mot évoque quelque chose qui est retenu.",
            "hint2": "Le mot recherché signifie retenue par des chaînes."
          }
        },
        "locationMode": "gps",
        "hint2": "Le mot recherché signifie retenue par des chaînes.",
        "id": "maillol-s08",
        "routeInstruction": "Cherche le secteur « Front de mer – sculptures » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Monument aux morts",
        "lat": 42.4837,
        "lng": 3.1287,
        "radius": 180,
        "fact": "Le Monument aux morts pacifiste est une œuvre majeure de Maillol à Banyuls.",
        "type": "riddle",
        "q": "Ce dernier lieu est un monument aux morts qualifié de pacifiste. Quel idéal s’oppose directement à la guerre ?",
        "answers": [
          "la paix",
          "paix"
        ],
        "hint": "Pacifiste vient de la même famille d’idée.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/admirer-les-statues-de-maillol-en-front-de-mer/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "interaction": "choice",
        "choices": [
          "La paix",
          "La vitesse",
          "Le hasard",
          "Le commerce"
        ],
        "audience": {
          "enfant": {
            "q": "Un monument « pacifiste » défend surtout quelle idée ?",
            "choices": [
              "La paix",
              "La richesse",
              "La vitesse"
            ],
            "answers": [
              "la paix",
              "paix"
            ],
            "interaction": "choice",
            "hint": "C’est le contraire de la guerre.",
            "hint2": "Le mot recherché est le contraire de la guerre."
          },
          "adulte": {
            "q": "Le monument est décrit comme pacifiste. Quel idéal politique et humain exprime ce qualificatif, en un mot ?",
            "answers": [
              "paix",
              "la paix"
            ],
            "interaction": "text",
            "hint": "Le contraire de la guerre.",
            "hint2": "Le mot recherché est le contraire de la guerre."
          },
          "ado": {
            "q": "Ce dernier lieu est un monument aux morts qualifié de pacifiste. Quel idéal s’oppose directement à la guerre ?",
            "answers": [
              "la paix",
              "paix"
            ],
            "choices": [
              "La vitesse",
              "La paix",
              "Le commerce",
              "Le hasard"
            ],
            "interaction": "choice",
            "hint": "Pacifiste vient de la même famille d’idée.",
            "hint2": "Le mot recherché est le contraire de la guerre."
          }
        },
        "locationMode": "gps",
        "hint2": "Le mot recherché est le contraire de la guerre.",
        "id": "maillol-s09",
        "routeInstruction": "Cherche le secteur « Monument aux morts » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
    "safety": "Reste dans l’espace public, respecte les propriétés privées, la signalisation, la météo et les règles locales.",
    "offline": true,
    "territoryId": "banyuls",
    "bonusStops": [
      {
        "name": "Musée Maillol – Vallée de la Roume",
        "lat": 42.4708,
        "lng": 3.1126,
        "fact": "La Métairie abrite le musée, l’atelier, le tombeau de Maillol et la statue Méditerranée.",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
        "gpsConfidence": "navigation-zone",
        "access": "Musée : horaires et conditions d’ouverture à vérifier avant le départ ; l’étape peut être résolue depuis la zone extérieure si le site est fermé.",
        "season": "Toute l’année selon horaires d’ouverture du musée."
      }
    ],
    "route": {
      "level": "intermediaire",
      "levelLabel": "Intermédiaire",
      "distanceKm": null,
      "distanceLabel": "Distance à relever sur le terrain",
      "walkTime": "≈ 1 h pour le circuit officiel du Cap d’Osna",
      "gameTime": "2 h – 3 h avec le jeu",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "effort": null,
      "technical": null,
      "risk": null,
      "surface": "Ruelles urbaines, escaliers, front de mer",
      "accessibility": "Non PMR / non poussette sur le Cap d’Osna",
      "metricsStatus": "partial-official",
      "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/incontournables-culturels/circuit-dans-les-pas-daristide/",
      "note": "Durée et contraintes d’accessibilité publiées par l’Office de tourisme. Distance et dénivelé du parcours Explor’Action complet à mesurer en reconnaissance terrain.",
      "playerDistance": "Distance complète à relever",
      "playerAscent": "Ruelles pentues + escaliers",
      "playerWalk": "≈ 1 h hors jeu",
      "playerTerrain": "Ruelles, escaliers, front de mer",
      "playerNote": "Circuit urbain escarpé avec de nombreux escaliers. Non adapté aux PMR ni aux poussettes sur le Cap d’Osna.",
      "routeType": "Boucle urbaine",
      "officialBasis": "Circuit « Dans les pas d’Aristide »"
    },
    "teaser": "Un carnet incomplet te ramène sur les traces de Maillol. Ici, les œuvres, les ruelles et la mémoire du quartier deviennent les pièces d’une même histoire.",
    "briefing": "FAFA te tend un carnet dont la signature a disparu. Le premier message est chiffré. En retrouvant les œuvres, les ruelles et les traces de l’artiste à Banyuls, tu comprendras pourquoi le dernier mot du carnet n’est pas un simple nom. Commence par déchiffrer celui qui ouvre toutes les pages.",
    "objective": "Suivre le circuit, retrouver les trois cartes-indices et comprendre le mot qui relie l’artiste, la ville et le paysage.",
    "ending": "HARMONIE. Le mot final renvoie à une œuvre réellement visible à Banyuls et résume le fil du jeu : artiste, quartier, sculptures et paysage se répondent.",
    "territoryFragment": "Mémoire",
    "cardTerrain": "Ruelles • escaliers • front de mer",
    "cardTime": "≈ 1 h de circuit + temps de jeu",
    "playerMetrics": [
      [
        "↻",
        "Boucle urbaine"
      ],
      [
        "⏱",
        "≈ 1 h de marche officielle"
      ],
      [
        "↗",
        "Escaliers & rues pentues"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le nom effacé",
        "text": "Le carnet s’ouvre sur un nom brouillé. Une fois décodé, le terrain de jeu devient clair : tu marches dans la ville natale de Maillol."
      },
      {
        "title": "L’œuvre du jardin",
        "text": "Dans le jardin de la mairie, une œuvre ouvre le fil du carnet : comment des formes différentes peuvent-elles s’accorder ?"
      },
      {
        "title": "Retour aux origines",
        "text": "Le jeu quitte les œuvres isolées pour revenir au quartier : le Cap d’Osna relie l’artiste à un lieu vécu."
      },
      {
        "title": "Le fil du parcours",
        "text": "Tu ne suis plus seulement une liste : le chemin parcouru lui-même devient une information à mémoriser."
      },
      {
        "title": "Un nom dans la rue",
        "text": "Une simple plaque de rue confirme que la ville a intégré le nom de l’artiste à son propre paysage."
      },
      {
        "title": "Le retour au quartier",
        "text": "Le Cap d’Osna ramène l’enquête vers les origines de l’artiste. Le lieu de vie compte autant que les œuvres rencontrées."
      },
      {
        "title": "La ville comme musée",
        "text": "Les sculptures sortent du musée. Le parcours montre comment l’œuvre se lit directement dans l’espace public."
      },
      {
        "title": "Le geste retenu",
        "text": "Le titre de L’Action enchaînée donne au carnet une tension nouvelle : mouvement et contrainte coexistent."
      },
      {
        "title": "Mémoire et paix",
        "text": "Le dernier lieu ne donne pas directement la réponse. Il donne le sens de ce que tu as observé : mémoire, œuvre et paix se répondent."
      }
    ],
    "playerStatus": "playable-test",
    "scenarioDisclaimer": "Histoire de jeu fictive ; faits patrimoniaux, artistiques, naturels et données de randonnée documentés séparément.",
    "finalPrompt": "Quel mot, déjà rencontré dans le titre d’une œuvre du jardin de la mairie, résume le lien entre l’artiste, la ville et le paysage ?",
    "clueCards": [
      {
        "unlockAt": 3,
        "title": "Carte 1 — Origines",
        "text": "Le carnet relie un artiste à un quartier vécu : le Cap d’Osna n’est pas un simple décor."
      },
      {
        "unlockAt": 6,
        "title": "Carte 2 — Un mot déjà croisé",
        "text": "Dans le jardin de la mairie, le titre d’une œuvre contient le mot que le carnet cherche à remettre au centre."
      },
      {
        "unlockAt": 9,
        "title": "Carte 3 — Équilibre",
        "text": "Le mot final évoque ce qui peut relier mémoire, œuvres, ville et paysage sans les opposer."
      }
    ],
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel duo raconte deux moments de l’œuvre de Maillol ?",
        "choices": [
          "Le Fort Béar et le Dôme",
          "Le moulin du Mas Reig et le col del Bast",
          "Le jardin de la mairie et le monument aux morts"
        ],
        "answers": [
          "Le jardin de la mairie et le monument aux morts"
        ],
        "explanation": "Le jardin de la mairie et le monument aux morts — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot, déjà rencontré dans le titre d’une œuvre du jardin de la mairie, résume le lien entre l’artiste, la ville et le paysage ?",
        "answers": [
          "HARMONIE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux pièces du carnet associent une œuvre et un engagement de Maillol ? Sélectionne les deux.",
        "choices": [
          "Le Cap d’Osna est présenté comme un ancien quartier militaire",
          "Le monument aux morts exprime un idéal pacifiste",
          "Le jardin conserve une œuvre tardive de Maillol",
          "Les Allées Maillol sont le lieu du moulin à huile"
        ],
        "multiAnswers": [
          "Le jardin conserve une œuvre tardive de Maillol",
          "Le monument aux morts exprime un idéal pacifiste"
        ],
        "explanation": "Le jardin conserve une œuvre tardive de Maillol. Le monument aux morts exprime un idéal pacifiste."
      }
    }
  },
  {
    "id": "vignes",
    "icon": "🍇",
    "title": "Le Secret des Vignes",
    "tag": "Vignes • Mas • Terroir",
    "duration": "2 h 30 – 4 h avec le jeu",
    "difficulty": "Facile",
    "story": "Huit sceaux du terroir ont été dispersés entre caves, domaines et savoir-faire banyulencs. Retrouve-les pour reconstituer le cépage-clé.",
    "final": "GRENACHE",
    "steps": [
      {
        "name": "Office de Tourisme / départ",
        "lat": 42.4797,
        "lng": 3.124,
        "radius": 180,
        "fact": "Le raisin pousse en grappes et constitue la matière première du vin.",
        "type": "riddle",
        "q": "Départ officiel de la boucle. Avant de partir, quel fruit est récolté dans les vignes que tu vas traverser ?",
        "answers": [
          "raisin",
          "le raisin"
        ],
        "hint": "Le fruit pousse en grappes.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-navigation",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "gps",
        "routeInstruction": "Commence devant l’Office de tourisme. La route des Mas sera le prochain repère.",
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Quel fruit vois-tu pousser dans les vignes de Banyuls ?",
            "choices": [
              "Orange",
              "Pomme",
              "Raisin"
            ],
            "answers": [
              "raisin",
              "le raisin"
            ],
            "interaction": "choice",
            "hint": "Il pousse en grappes.",
            "hint2": "Ce n’est pas le nom du vin : cherche le fruit avant transformation."
          },
          "adulte": {
            "q": "Avant de quitter le départ, nomme la matière première végétale du vin de Banyuls en un mot.",
            "answers": [
              "raisin",
              "le raisin"
            ],
            "interaction": "text",
            "hint": "Une grappe suffit à te répondre.",
            "hint2": "Ce n’est pas le nom du vin : cherche le fruit avant transformation."
          },
          "ado": {
            "q": "Départ officiel de la boucle. Avant de partir, quel fruit est récolté dans les vignes que tu vas traverser ?",
            "answers": [
              "raisin",
              "le raisin"
            ],
            "choices": [
              "Olive",
              "Raisin",
              "Figue"
            ],
            "interaction": "choice",
            "hint": "Le fruit pousse en grappes.",
            "hint2": "Ce n’est pas le nom du vin : cherche le fruit avant transformation."
          }
        },
        "hint2": "Ce n’est pas le nom du vin : cherche le fruit avant transformation.",
        "choices": [
          "Olive",
          "Figue",
          "Raisin"
        ],
        "id": "vignes-s01"
      },
      {
        "name": "Après le pont ferroviaire / route des Mas",
        "lat": 42.4779,
        "lng": 3.1198,
        "radius": 300,
        "fact": "La route à rejoindre est la route des Mas.",
        "type": "riddle",
        "q": "Après le pont de chemin de fer, l’itinéraire officiel demande de poursuivre environ 900 m avant de tourner. Quel mot du nom de la route rappelle les fermes traditionnelles catalanes ?",
        "answers": [
          "mas",
          "les mas"
        ],
        "hint": "Regarde le nom de la voie suivie après le pont.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Depuis l’Office, suis le circuit officiel par la mairie et l’avenue Général de Gaulle. Repère la route des Mas après le pont ferroviaire.",
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "La route à prendre s’appelle « route des … » ?",
            "choices": [
              "Ports",
              "Mas",
              "Pins"
            ],
            "answers": [
              "mas",
              "les mas"
            ],
            "interaction": "choice",
            "hint": "Lis la signalisation.",
            "hint2": "Le mot recherché est déjà dans « route des Mas »."
          },
          "adulte": {
            "q": "Lis le nom de la voie indiquée par l’itinéraire après le pont : quel terme catalan désigne le type d’habitat mentionné ?",
            "answers": [
              "mas",
              "les mas"
            ],
            "interaction": "text",
            "hint": "Le mot est sur le panneau.",
            "hint2": "Le mot recherché est déjà dans « route des Mas »."
          },
          "ado": {
            "q": "Après le pont de chemin de fer, l’itinéraire officiel demande de poursuivre environ 900 m avant de tourner. Quel mot du nom de la route rappelle les fermes traditionnelles catalanes ?",
            "answers": [
              "mas",
              "les mas"
            ],
            "interaction": "text",
            "hint": "Regarde le nom de la voie suivie après le pont.",
            "hint2": "Le mot recherché est déjà dans « route des Mas »."
          }
        },
        "hint2": "Le mot recherché est déjà dans « route des Mas ».",
        "id": "vignes-s02"
      },
      {
        "name": "Square Jean Ferrer / départ du Cami",
        "lat": 42.4748,
        "lng": 3.1187,
        "radius": 350,
        "fact": "Le Cami d’Anicet suit un balisage jaune.",
        "type": "observation",
        "q": "Au départ du Cami, quelle couleur de balisage l’itinéraire officiel demande-t-il de suivre ?",
        "answers": [
          "jaune",
          "le jaune"
        ],
        "hint": "Cherche une marque de balisage sur le terrain.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": true,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Après environ 800 m sur la route des Mas, rejoins le square Jean Ferrer puis le début du Cami.",
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Quelle couleur de balise dois-tu suivre ?",
            "choices": [
              "Jaune",
              "Bleue",
              "Rouge"
            ],
            "answers": [
              "jaune",
              "le jaune"
            ],
            "interaction": "choice",
            "hint": "Cherche une marque peinte.",
            "hint2": "La fiche officielle demande de suivre le balisage jaune."
          },
          "adulte": {
            "q": "Ne regarde pas le téléphone : identifie sur le terrain la couleur du balisage à suivre et saisis-la.",
            "answers": [
              "jaune",
              "le jaune"
            ],
            "interaction": "text",
            "hint": "La fiche officielle l’indique aussi.",
            "hint2": "La fiche officielle demande de suivre le balisage jaune."
          },
          "ado": {
            "q": "Au départ du Cami, quelle couleur de balisage l’itinéraire officiel demande-t-il de suivre ?",
            "answers": [
              "jaune",
              "le jaune"
            ],
            "choices": [
              "Bleu",
              "Rouge",
              "Jaune"
            ],
            "interaction": "choice",
            "hint": "Cherche une marque de balisage sur le terrain.",
            "hint2": "La fiche officielle demande de suivre le balisage jaune."
          }
        },
        "hint2": "La fiche officielle demande de suivre le balisage jaune.",
        "choices": [
          "Rouge",
          "Bleu",
          "Jaune"
        ],
        "id": "vignes-s03"
      },
      {
        "name": "Ancien moulin du Mas Reig",
        "lat": 42.4748,
        "lng": 3.1188,
        "radius": 350,
        "fact": "La source officielle identifie ici l’ancien moulin à huile du Mas Reig.",
        "type": "riddle",
        "q": "À environ 150 m après le début du Cami, une bâtisse protégée par des arbres correspond à un ancien…",
        "answers": [
          "moulin a huile",
          "moulin à huile",
          "moulin"
        ],
        "hint": "La bâtisse servait à transformer une production agricole.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Engage-toi sur le Cami par la pente. Environ 150 m plus loin, repère la bâtisse protégée par des arbres.",
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Deux éléments appartiennent à l’histoire de cette bâtisse. Sélectionne sa fonction ancienne et son produit.",
            "choices": [
              "Ancien moulin",
              "Huile",
              "Tour de guet",
              "Transport maritime"
            ],
            "answers": [
              "moulin a huile",
              "moulin à huile",
              "moulin"
            ],
            "interaction": "multi",
            "hint": "Le bâtiment transformait une récolte.",
            "hint2": "La source le décrit comme un moulin à huile.",
            "multiAnswers": [
              "Ancien moulin",
              "Huile"
            ]
          },
          "adulte": {
            "q": "À partir du repère décrit et de la source, donne la fonction historique de la bâtisse du Mas Reig.",
            "answers": [
              "moulin a huile",
              "moulin à huile",
              "moulin"
            ],
            "interaction": "text",
            "hint": "Elle transformait les olives.",
            "hint2": "La source décrit un ancien moulin à huile."
          },
          "ado": {
            "q": "À environ 150 m après le début du Cami, une bâtisse protégée par des arbres correspond à un ancien…",
            "answers": [
              "moulin a huile",
              "moulin à huile",
              "moulin"
            ],
            "choices": [
              "Bergerie",
              "Moulin à huile",
              "Tour de guet"
            ],
            "interaction": "choice",
            "hint": "La bâtisse servait à transformer une production agricole.",
            "hint2": "La source décrit un ancien moulin à huile."
          }
        },
        "hint2": "La source décrit un ancien moulin à huile.",
        "choices": [
          "Moulin à huile",
          "Bergerie",
          "Tour de guet"
        ],
        "id": "vignes-s04"
      },
      {
        "name": "Ruines de Can Rède",
        "lat": 42.474621,
        "lng": 3.11722,
        "radius": 220,
        "fact": "Can Rède est mentionné comme des ruines laissées sur la gauche.",
        "type": "observation",
        "q": "À ce repère, quel état du bâti est explicitement mentionné par l’itinéraire ?",
        "answers": [
          "ruines",
          "des ruines"
        ],
        "hint": "Observe l’état du bâti sans entrer dans le site.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": true,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Lorsque tu arrives sur un tronçon goudronné, laisse les ruines de Can Rède sur ta gauche et prends le sentier.",
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Can Rède est aujourd’hui signalé comme quoi ?",
            "choices": [
              "Des ruines",
              "Une plage",
              "Un port"
            ],
            "answers": [
              "ruines",
              "des ruines"
            ],
            "interaction": "choice",
            "hint": "Observe sans t’approcher des propriétés.",
            "hint2": "La description officielle parle de ruines."
          },
          "adulte": {
            "q": "Quel mot la description officielle emploie-t-elle pour l’état de Can Rède ?",
            "answers": [
              "ruines",
              "des ruines"
            ],
            "interaction": "text",
            "hint": "Il ne s’agit plus d’un bâtiment intact.",
            "hint2": "La description officielle parle de ruines."
          },
          "ado": {
            "q": "À ce repère, quel état du bâti est explicitement mentionné par l’itinéraire ?",
            "answers": [
              "ruines",
              "des ruines"
            ],
            "interaction": "text",
            "hint": "Observe l’état du bâti sans entrer dans le site.",
            "hint2": "La description officielle parle de ruines."
          }
        },
        "hint2": "La description officielle parle de ruines.",
        "id": "vignes-s05"
      },
      {
        "name": "Vignes abandonnées / contreforts des Pyrénées",
        "lat": 42.4822,
        "lng": 3.128,
        "radius": 250,
        "fact": "La description évoque les derniers contreforts de la chaîne des Pyrénées.",
        "type": "riddle",
        "q": "En traversant les vignes, quel grand massif lointain est cité dans la description officielle ?",
        "answers": [
          "pyrenees",
          "pyrénées",
          "les pyrenees",
          "les pyrénées"
        ],
        "hint": "Regarde au loin : il s’agit de la chaîne qui ferme l’horizon régional.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": true,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Reste sur le sentier qui traverse les vignes abandonnées. Prends le temps de lire le relief, sans entrer dans les parcelles.",
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Quel massif apparaît dans le paysage ? Recompose son nom avec ces trois morceaux.",
            "choices": [
              "NÉES",
              "PY",
              "RÉ"
            ],
            "answers": [
              "pyrenees",
              "pyrénées",
              "les pyrenees",
              "les pyrénées"
            ],
            "interaction": "sequence",
            "hint": "Le début se prononce « pi ».",
            "hint2": "Le nom commence par PY et se termine par NÉES.",
            "sequence": [
              "PY",
              "RÉ",
              "NÉES"
            ]
          },
          "adulte": {
            "q": "La source décrit les derniers contreforts d’une chaîne de montagnes. Laquelle ?",
            "answers": [
              "pyrenees",
              "pyrénées",
              "les pyrenees",
              "les pyrénées"
            ],
            "interaction": "text",
            "hint": "Regarde l’arrière-pays.",
            "hint2": "La source cite les contreforts des Pyrénées."
          },
          "ado": {
            "q": "En traversant les vignes, quel grand massif lointain est cité dans la description officielle ?",
            "answers": [
              "pyrenees",
              "pyrénées",
              "les pyrenees",
              "les pyrénées"
            ],
            "choices": [
              "Vosges",
              "Alpes",
              "Pyrénées"
            ],
            "interaction": "choice",
            "hint": "Regarde au loin : il s’agit de la chaîne qui ferme l’horizon régional.",
            "hint2": "La source cite les contreforts des Pyrénées."
          }
        },
        "hint2": "La source cite les contreforts des Pyrénées.",
        "choices": [
          "Alpes",
          "Vosges",
          "Pyrénées"
        ],
        "id": "vignes-s06"
      },
      {
        "name": "Sous le Mas Rafalet",
        "lat": 42.4811,
        "lng": 3.1272,
        "radius": 300,
        "fact": "Le repère est le Mas Rafalet.",
        "type": "riddle",
        "q": "Le tracé officiel demande de passer sous quel mas avant de rejoindre une piste goudronnée ?",
        "answers": [
          "mas rafalet",
          "rafalet"
        ],
        "hint": "Le nom du mas sert de jalon juste avant la piste goudronnée.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": true,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Poursuis le sentier jusqu’au passage sous le Mas Rafalet, puis continue vers la piste goudronnée.",
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Sous quel mas le sentier passe-t-il ?",
            "choices": [
              "Mas Larrieu",
              "Mas Rafalet",
              "Mas Blanc"
            ],
            "answers": [
              "mas rafalet",
              "rafalet"
            ],
            "interaction": "choice",
            "hint": "Le nom est celui du repère.",
            "hint2": "Le repère recherché est le Mas Rafalet."
          },
          "adulte": {
            "q": "Quel nom de mas sert de jalon juste avant la piste goudronnée ?",
            "answers": [
              "mas rafalet",
              "rafalet"
            ],
            "interaction": "text",
            "hint": "Suis la description officielle du Cami.",
            "hint2": "Le repère recherché est le Mas Rafalet."
          },
          "ado": {
            "q": "Le tracé officiel demande de passer sous quel mas avant de rejoindre une piste goudronnée ?",
            "answers": [
              "mas rafalet",
              "rafalet"
            ],
            "interaction": "text",
            "hint": "Le nom du mas sert de jalon juste avant la piste goudronnée.",
            "hint2": "Le repère recherché est le Mas Rafalet."
          }
        },
        "hint2": "Le repère recherché est le Mas Rafalet.",
        "id": "vignes-s07"
      },
      {
        "name": "Retour vers le square Jean Ferrer",
        "lat": 42.4807,
        "lng": 3.136,
        "radius": 350,
        "fact": "La boucle revient au square Jean Ferrer avant de redescendre vers l’Office.",
        "type": "riddle",
        "q": "Pour prouver que tu as vraiment suivi la boucle, remets ces quatre repères dans l’ordre où tu les as rencontrés.",
        "answers": [
          "square jean ferrer > ancien moulin du mas reig > ruines de can rede > sous le mas rafalet"
        ],
        "hint": "Commence au square Jean Ferrer.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
        "gpsConfidence": "official-route-landmark",
        "access": "Rester sur l’itinéraire balisé et dans l’espace public ; ne pas entrer dans les parcelles.",
        "season": "Toute l’année selon météo et conditions locales ; vigilance chaleur et vent.",
        "photoBonus": false,
        "expertBonus": "Observe un détail réel du lieu avant de répondre.",
        "locationMode": "trail",
        "routeInstruction": "Après la piste goudronnée, tourne à droite pour retrouver le sentier qui ramène au square Jean Ferrer puis à l’Office.",
        "interaction": "sequence",
        "audience": {
          "enfant": {
            "q": "Refais le carnet du chemin : place ces trois repères dans l’ordre où tu les as rencontrés.",
            "choices": [
              "Mas Rafalet",
              "Moulin du Mas Reig",
              "Square Jean Ferrer (départ du Cami)"
            ],
            "answers": [
              "square jean ferrer",
              "jean ferrer"
            ],
            "interaction": "sequence",
            "hint": "Retrouve le départ du Cami.",
            "hint2": "Le moulin se trouve entre les deux autres repères.",
            "sequence": [
              "Square Jean Ferrer (départ du Cami)",
              "Moulin du Mas Reig",
              "Mas Rafalet"
            ]
          },
          "adulte": {
            "q": "Pour prouver que tu as vraiment suivi la boucle, remets ces quatre repères dans l’ordre où tu les as rencontrés.",
            "answers": [
              "square jean ferrer > ancien moulin du mas reig > ruines de can rede > sous le mas rafalet"
            ],
            "interaction": "sequence",
            "hint": "Commence au square Jean Ferrer.",
            "hint2": "Le moulin vient avant Can Rède, puis le parcours passe sous le Mas Rafalet.",
            "choices": [
              "Square Jean Ferrer",
              "Sous le Mas Rafalet",
              "Ancien moulin du Mas Reig",
              "Ruines de Can Rède"
            ],
            "sequence": [
              "Square Jean Ferrer",
              "Ancien moulin du Mas Reig",
              "Ruines de Can Rède",
              "Sous le Mas Rafalet"
            ]
          },
          "ado": {
            "q": "Pour prouver que tu as vraiment suivi la boucle, remets ces quatre repères dans l’ordre où tu les as rencontrés.",
            "answers": [
              "square jean ferrer > ancien moulin du mas reig > ruines de can rede > sous le mas rafalet"
            ],
            "choices": [
              "Square Jean Ferrer",
              "Sous le Mas Rafalet",
              "Ancien moulin du Mas Reig",
              "Ruines de Can Rède"
            ],
            "interaction": "sequence",
            "hint": "Commence au square Jean Ferrer.",
            "hint2": "Le moulin vient avant Can Rède, puis le parcours passe sous le Mas Rafalet."
          }
        },
        "hint2": "Le moulin vient avant Can Rède, puis le parcours passe sous le Mas Rafalet.",
        "choices": [
          "Square Jean Ferrer",
          "Ruines de Can Rède",
          "Ancien moulin du Mas Reig",
          "Sous le Mas Rafalet"
        ],
        "sequence": [
          "Square Jean Ferrer",
          "Ancien moulin du Mas Reig",
          "Ruines de Can Rède",
          "Sous le Mas Rafalet"
        ],
        "id": "vignes-s08"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.banyuls-sur-mer.com/tourisme/banyulspratique/trouver-son-activite/vins-et-terroir/",
    "safety": "Reste dans l’espace public, respecte les propriétés privées, la signalisation, la météo et les règles locales.",
    "offline": true,
    "territoryId": "banyuls",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 7.4,
      "distanceLabel": "7,4 km",
      "walkTime": "2 h 30",
      "gameTime": "≈ 3 h 30 – 4 h 30 avec le jeu",
      "ascentM": 253,
      "descentM": 252,
      "altMaxM": 123,
      "effort": null,
      "technical": null,
      "risk": null,
      "surface": "Boucle balisée jaune entre ville, vignes, mas, sentier et piste",
      "accessibility": "Non PMR sur les portions de sentier",
      "metricsStatus": "official-route",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-cami-danicet/",
      "referenceRoute": {
        "name": "Le Cami d’Anicet",
        "distanceKm": 7.4,
        "ascentM": 253,
        "descentM": 252,
        "walkTime": "2 h 30",
        "levelLabel": "Facile",
        "altMaxM": 123
      },
      "note": "Le parcours joueur suit la trame de la boucle officielle Cami d’Anicet. Les micro-zones GNSS exactes des défis restent à relever sur place ; les repères du sentier sont donc déverrouillés manuellement en suivant le balisage et les indications officielles.",
      "playerDistance": "7,4 km",
      "playerAscent": "+253 m / −252 m",
      "playerWalk": "2 h 30 hors jeu",
      "playerTerrain": "Vignes, sentier, piste et portions goudronnées",
      "playerNote": "Boucle officielle facile, balisée en jaune. Eau, chapeau, coupe-vent et chaussures de marche recommandés. Ne pas cueillir de raisins et rester sur les sentiers balisés.",
      "routeType": "Boucle",
      "officialBasis": "Cami d’Anicet"
    },
    "teaser": "Suis les traces d’Anicet, ancien muletier banyulenc, sur une vraie boucle entre vignes et mas. Les huit sceaux se trouvent désormais sur le chemin, pas dans une succession de caves.",
    "briefing": "Dans cette histoire, Anicet a laissé à FAFA un carnet de marche. Les noms des mas s’y succèdent, mais les pages ne disent pas ce qu’ils racontent. Rejoins le Cami balisé, relève les traces agricoles et retrouve le fil qui unit le relief aux vignes. Rien à cueillir ni à déplacer : le paysage suffit.",
    "objective": "Boucler les 7,4 km du Cami d’Anicet, débloquer trois cartes-indices et identifier le cépage-clé du récit.",
    "ending": "GRENACHE. Le mot final appartient bien au vocabulaire du cru de Banyuls. La fiction d’Anicet t’a surtout obligé à regarder le chemin, les terrasses, le relief et les gestes qui façonnent le vignoble.",
    "territoryFragment": "Terre",
    "cardTerrain": "Vignes • mas • sentier balisé",
    "cardTime": "≈ 3 h 30 à 4 h 30 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "7,4 km"
      ],
      [
        "↗",
        "+253 m / −252 m"
      ],
      [
        "⏱",
        "2 h 30 hors jeu"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le départ d’Anicet",
        "text": "La fiction commence à l’Office, mais la boucle est bien réelle : le Cami d’Anicet t’emmène vers les vignes et les mas."
      },
      {
        "title": "Quitter la ville",
        "text": "Après le pont ferroviaire, la ville s’efface progressivement. La route des Mas annonce le changement de décor."
      },
      {
        "title": "Le fil jaune",
        "text": "Le jeu confie maintenant la navigation au terrain : le balisage jaune devient ton fil conducteur."
      },
      {
        "title": "L’ancien moulin",
        "text": "Une bâtisse du Mas Reig rappelle que le paysage agricole ne se limite pas à la vigne : d’autres productions ont aussi laissé leurs traces."
      },
      {
        "title": "Les traces du temps",
        "text": "Can Rède montre un patrimoine plus fragile. Le jeu ne demande jamais d’entrer dans les ruines : observer et respecter suffit."
      },
      {
        "title": "Lire le relief",
        "text": "Le sentier traverse les vignes et ouvre le regard sur les contreforts pyrénéens. Le relief devient une partie du récit."
      },
      {
        "title": "Sous le mas",
        "text": "Le Mas Rafalet sert de jalon : ici, les noms de lieux structurent autant la randonnée que les énigmes."
      },
      {
        "title": "La boucle se referme",
        "text": "La boucle revient vers Jean Ferrer. Les trois cartes-indices sont maintenant réunies : le terroir peut livrer son mot-clé."
      }
    ],
    "playerStatus": "playable-test",
    "scenarioDisclaimer": "Histoire de jeu fictive ; faits patrimoniaux, artistiques, naturels et données de randonnée documentés séparément.",
    "finalPrompt": "Les cartes parlent du fruit, du terroir et du cépage emblématique. Quel cépage-clé du cru de Banyuls cherches-tu ?",
    "clueCards": [
      {
        "unlockAt": 3,
        "title": "Carte 1 — Du fruit au cépage",
        "text": "Le raisin est le point de départ, mais le mot final n’est pas le nom du fruit : cherche le nom d’un cépage."
      },
      {
        "unlockAt": 6,
        "title": "Carte 2 — Un cépage de terroir",
        "text": "La boucle montre pourquoi relief, pierre et travail humain comptent autant que la plante elle-même."
      },
      {
        "unlockAt": 8,
        "title": "Carte 3 — Le mot du cru",
        "text": "Le mot final est un cépage étroitement associé aux vins de Banyuls."
      }
    ],
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Reconstitue le trajet du carnet d’Anicet, depuis la sortie de Banyuls jusqu’au retour.",
      "sequence": [
        "Après le pont ferroviaire / route des Mas",
        "Ancien moulin du Mas Reig",
        "Retour vers le square Jean Ferrer"
      ],
      "choices": [
        "Ancien moulin du Mas Reig",
        "Retour vers le square Jean Ferrer",
        "Après le pont ferroviaire / route des Mas"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel repère t’a permis de retrouver une ancienne activité liée à l’huile ?",
        "choices": [
          "Le moulin du Mas Reig",
          "Le square Jean Ferrer",
          "Le Mas Rafalet"
        ],
        "answers": [
          "Le moulin du Mas Reig"
        ],
        "explanation": "Le moulin du Mas Reig — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Reconstitue le trajet du carnet d’Anicet, depuis la sortie de Banyuls jusqu’au retour.",
        "sequence": [
          "Après le pont ferroviaire / route des Mas",
          "Ancien moulin du Mas Reig",
          "Retour vers le square Jean Ferrer"
        ],
        "choices": [
          "Ancien moulin du Mas Reig",
          "Retour vers le square Jean Ferrer",
          "Après le pont ferroviaire / route des Mas"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations expliquent le lien entre le Cami et les activités agricoles ? Sélectionne les deux.",
        "choices": [
          "Le Cami se termine au col des Bélitres",
          "Can Rède est décrit comme un moulin en activité",
          "Le chemin traverse les contreforts pyrénéens",
          "Le moulin témoigne d’une activité agricole différente de la vigne"
        ],
        "multiAnswers": [
          "Le moulin témoigne d’une activité agricole différente de la vigne",
          "Le chemin traverse les contreforts pyrénéens"
        ],
        "explanation": "Le moulin témoigne d’une activité agricole différente de la vigne. Le chemin traverse les contreforts pyrénéens."
      }
    }
  },
  {
    "id": "art",
    "icon": "🗿",
    "title": "Banyuls, Musée à Ciel Ouvert",
    "tag": "Art contemporain • Sculpture • Ville",
    "duration": "1 h 30 – 2 h 30 avec le jeu",
    "difficulty": "Facile",
    "story": "Banyuls cache une galerie à ciel ouvert au-delà de Maillol. Huit œuvres et détails urbains composent cette mission d’observation.",
    "final": "DIALOGUE",
    "steps": [
      {
        "name": "Les Arcades / Passellis",
        "lat": 42.48345,
        "lng": 3.13005,
        "radius": 170,
        "fact": "Face à la plage centrale, les arcades bordent le Passellis. Le site officiel invite à observer la faune et la flore au pied des rochers.",
        "type": "observation",
        "q": "Observe la façade face à la plage : quel élément architectural se répète et donne son nom au lieu ?",
        "answers": [
          "arcades",
          "arcade"
        ],
        "hint": "Une suite d’ouvertures arrondies.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/banyuls-la-mer-et-ses-tresors/incontournables-de-la-mediterranee/les-plages-de-banyuls/",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": true,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Que vois-tu se répéter : des arcades, des tours ou des ponts ?",
            "choices": [
              "Tours",
              "Arcades",
              "Ponts"
            ],
            "answers": [
              "arcades"
            ],
            "interaction": "choice",
            "hint": "Regarde les ouvertures.",
            "hint2": "Le nom du lieu reprend ces ouvertures arrondies."
          },
          "adulte": {
            "q": "Nomme l’élément architectural répété qui structure ce front bâti.",
            "answers": [
              "arcades"
            ],
            "interaction": "text",
            "hint": "Le nom du lieu t’aide seulement après observation.",
            "hint2": "Le nom du lieu reprend ces ouvertures arrondies."
          },
          "ado": {
            "q": "Observe la façade face à la plage : quel élément architectural se répète et donne son nom au lieu ?",
            "answers": [
              "arcades",
              "arcade"
            ],
            "interaction": "text",
            "hint": "Une suite d’ouvertures arrondies.",
            "hint2": "Le nom du lieu reprend ces ouvertures arrondies."
          }
        },
        "locationMode": "gps",
        "hint2": "Le nom du lieu reprend ces ouvertures arrondies.",
        "id": "art-s01",
        "routeInstruction": "Cherche le secteur « Les Arcades / Passellis » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Manolo Valiente – Place Bassères",
        "lat": 42.48275,
        "lng": 3.13195,
        "radius": 180,
        "fact": "Manuel Perez Valiente, dit Manolo Valiente, est un artiste réfugié espagnol lié à la Retirada. Une de ses statues est visible place Bassères.",
        "type": "observation",
        "q": "Retrouve sur place une œuvre de Manolo Valiente. Quel prénom d’artiste est associé à ce nom ?",
        "answers": [
          "manolo"
        ],
        "hint": "Le plan municipal donne Manolo Valiente.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/offres/statues-de-manolo-valiente-banyuls-sur-mer-fr-3131241/",
        "gpsConfidence": "official-area",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": true,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Quel prénom lis-tu pour l’artiste Valiente ?",
            "choices": [
              "Cyrille",
              "Manolo",
              "Aristide"
            ],
            "answers": [
              "manolo"
            ],
            "interaction": "choice",
            "hint": "Lis le cartel ou le plan.",
            "hint2": "Le prénom d’artiste est Manolo."
          },
          "adulte": {
            "q": "À partir du cartel ou du plan municipal, donne le prénom d’artiste de Manuel Perez Valiente.",
            "answers": [
              "manolo"
            ],
            "interaction": "text",
            "hint": "Il est connu sous un prénom plus court.",
            "hint2": "Le prénom d’artiste est Manolo."
          },
          "ado": {
            "q": "Retrouve sur place une œuvre de Manolo Valiente. Quel prénom d’artiste est associé à ce nom ?",
            "answers": [
              "manolo"
            ],
            "interaction": "text",
            "hint": "Le plan municipal donne Manolo Valiente.",
            "hint2": "Le prénom d’artiste est Manolo."
          }
        },
        "locationMode": "gps",
        "hint2": "Le prénom d’artiste est Manolo.",
        "id": "art-s02",
        "routeInstruction": "Cherche le secteur « Manolo Valiente – Place Bassères » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "La Remendaire – Manolo Valiente",
        "lat": 42.48355,
        "lng": 3.12915,
        "radius": 210,
        "fact": "Le plan de ville 2026 recense « La Remendaire » parmi les œuvres de Manolo Valiente visibles à Banyuls.",
        "type": "cipher",
        "q": "Lis ERIADNEMER de droite à gauche pour retrouver le titre de l’œuvre.",
        "answers": [
          "remendaire",
          "la remendaire"
        ],
        "hint": "Commence par la dernière lettre.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
        "gpsConfidence": "city-map-grid",
        "access": "Espace public ; localisation donnée comme zone de navigation.",
        "season": "Toute l’année.",
        "photoBonus": false,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Déchiffre le titre écrit à l’envers : ERIADNEMER. Écris le nom sans l’article.",
            "choices": [],
            "answers": [
              "remendaire"
            ],
            "interaction": "text",
            "hint": "Lis de droite à gauche.",
            "hint2": "Les premières lettres sont R E M."
          },
          "adulte": {
            "q": "Le titre est caché en miroir : ERIADNEMER. Restitue-le sans aide.",
            "answers": [
              "remendaire"
            ],
            "interaction": "text",
            "hint": "Lecture droite → gauche.",
            "hint2": "Lis la chaîne de lettres depuis la droite."
          },
          "ado": {
            "q": "Lis ERIADNEMER de droite à gauche pour retrouver le titre de l’œuvre.",
            "answers": [
              "remendaire",
              "la remendaire"
            ],
            "interaction": "text",
            "hint": "Commence par la dernière lettre.",
            "hint2": "Lis la chaîne de lettres depuis la droite."
          }
        },
        "locationMode": "gps",
        "hint2": "Lis la chaîne de lettres depuis la droite.",
        "id": "art-s03",
        "routeInstruction": "Cherche le secteur « La Remendaire – Manolo Valiente » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "L’Œil – Fetiye Boudevin",
        "lat": 42.48385,
        "lng": 3.13035,
        "radius": 220,
        "fact": "Le plan de ville 2026 recense « L’Œil » de Fetiye Boudevin. Son atelier est installé aux Allées Maillol, au port de plaisance.",
        "type": "riddle",
        "q": "Le titre de l’œuvre nomme un organe qui sert à voir. Lequel ?",
        "answers": [
          "oeil",
          "œil",
          "l oeil",
          "l’œil"
        ],
        "hint": "Il est unique dans le titre.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
        "gpsConfidence": "city-map-grid",
        "access": "Œuvre en espace public ; atelier privé à respecter.",
        "season": "Toute l’année.",
        "photoBonus": true,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Quel organe donne son nom à l’œuvre ?",
            "choices": [
              "Oreille",
              "Main",
              "Œil"
            ],
            "answers": [
              "oeil",
              "œil",
              "l oeil",
              "l’œil"
            ],
            "interaction": "choice",
            "hint": "Il sert à regarder.",
            "hint2": "Le titre désigne l’organe de la vue."
          },
          "adulte": {
            "q": "Observe l’œuvre et son titre : quel organe devient ici un motif artistique ?",
            "answers": [
              "oeil",
              "œil",
              "l oeil",
              "l’œil"
            ],
            "interaction": "text",
            "hint": "Un seul mot.",
            "hint2": "Le titre désigne l’organe de la vue."
          },
          "ado": {
            "q": "Le titre de l’œuvre nomme un organe qui sert à voir. Lequel ?",
            "answers": [
              "oeil",
              "œil",
              "l oeil",
              "l’œil"
            ],
            "interaction": "text",
            "hint": "Il est unique dans le titre.",
            "hint2": "Le titre désigne l’organe de la vue."
          }
        },
        "locationMode": "gps",
        "hint2": "Le titre désigne l’organe de la vue.",
        "id": "art-s04",
        "routeInstruction": "Cherche le secteur « L’Œil – Fetiye Boudevin » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "La Sardane – Patricia Rowland",
        "lat": 42.48345,
        "lng": 3.12925,
        "radius": 220,
        "fact": "Le plan de ville 2026 recense « La Sardane » de Patricia Rowland, une référence directe à la danse catalane.",
        "type": "choice",
        "q": "La Sardane renvoie à quel patrimoine culturel local ?",
        "answers": [
          "catalan"
        ],
        "hint": "Cette danse est emblématique de Catalogne.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
        "gpsConfidence": "city-map-grid",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": false,
        "choices": [
          "Basque",
          "Catalan",
          "Breton",
          "Provençal"
        ],
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "Deux découvertes du musée se répondent : choisis le titre qui évoque une danse et celui qui évoque un regard.",
            "choices": [
              "La Sardane",
              "L’Œil",
              "Festival de coraux",
              "L’Échappée belle"
            ],
            "answers": [
              "catalan",
              "catalane"
            ],
            "interaction": "multi",
            "hint": "Un titre désigne une danse catalane.",
            "hint2": "L’autre nomme l’organe de la vision.",
            "multiAnswers": [
              "La Sardane",
              "L’Œil"
            ]
          },
          "adulte": {
            "q": "Associe le titre « La Sardane » à l’aire culturelle qu’il évoque.",
            "answers": [
              "catalan",
              "catalane",
              "catalogne"
            ],
            "interaction": "text",
            "hint": "Le contexte territorial est un indice.",
            "hint2": "La Sardane est une danse emblématique catalane."
          },
          "ado": {
            "q": "La Sardane renvoie à quel patrimoine culturel local ?",
            "answers": [
              "catalan"
            ],
            "choices": [
              "Catalan",
              "Breton",
              "Basque",
              "Provençal"
            ],
            "interaction": "choice",
            "hint": "Cette danse est emblématique de Catalogne.",
            "hint2": "La Sardane est une danse emblématique catalane."
          }
        },
        "locationMode": "gps",
        "hint2": "La Sardane est une danse emblématique catalane.",
        "id": "art-s05",
        "routeInstruction": "Cherche le secteur « La Sardane – Patricia Rowland » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Festival de coraux – Cyrille André",
        "lat": 42.48285,
        "lng": 3.12795,
        "radius": 250,
        "fact": "Le plan de ville 2026 recense « Festival de coraux » de Cyrille André dans le musée à ciel ouvert.",
        "type": "multi",
        "q": "Sélectionne les deux œuvres du parcours attribuées à Cyrille André.",
        "answers": [
          "festival de coraux + l echappee belle"
        ],
        "hint": "Le plan municipal associe plusieurs œuvres au même artiste.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
        "gpsConfidence": "city-map-grid",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": true,
        "choices": [
          "L’Œil",
          "La Sardane",
          "L’Échappée belle",
          "Festival de coraux"
        ],
        "interaction": "multi",
        "multiAnswers": [
          "Festival de coraux",
          "L’Échappée belle"
        ],
        "audience": {
          "enfant": {
            "q": "Quelles DEUX œuvres sont de Cyrille André ?",
            "choices": [
              "L’Échappée belle",
              "L’Œil",
              "La Sardane",
              "Festival de coraux"
            ],
            "multiAnswers": [
              "Festival de coraux",
              "L’Échappée belle"
            ],
            "answers": [
              "festival de coraux + l echappee belle"
            ],
            "interaction": "multi",
            "hint": "Choisis exactement deux réponses.",
            "hint2": "Les deux titres à retenir sont « Festival de coraux » et « L’Échappée belle »."
          },
          "adulte": {
            "q": "Sélectionne les deux œuvres du parcours attribuées à Cyrille André.",
            "choices": [
              "Festival de coraux",
              "L’Œil",
              "La Sardane",
              "L’Échappée belle"
            ],
            "multiAnswers": [
              "Festival de coraux",
              "L’Échappée belle"
            ],
            "answers": [
              "festival de coraux + l echappee belle"
            ],
            "interaction": "multi",
            "hint": "Le plan municipal associe plusieurs œuvres au même artiste.",
            "hint2": "Les deux titres à retenir sont « Festival de coraux » et « L’Échappée belle »."
          },
          "ado": {
            "q": "Sélectionne les deux œuvres du parcours attribuées à Cyrille André.",
            "answers": [
              "festival de coraux + l echappee belle"
            ],
            "choices": [
              "Festival de coraux",
              "L’Œil",
              "La Sardane",
              "L’Échappée belle"
            ],
            "interaction": "multi",
            "hint": "Le plan municipal associe plusieurs œuvres au même artiste.",
            "hint2": "Les deux titres à retenir sont « Festival de coraux » et « L’Échappée belle »."
          }
        },
        "locationMode": "gps",
        "hint2": "Les deux titres à retenir sont « Festival de coraux » et « L’Échappée belle ».",
        "id": "art-s06",
        "routeInstruction": "Cherche le secteur « Festival de coraux – Cyrille André » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Ballet d’une méduse cristalline",
        "lat": 42.48255,
        "lng": 3.12675,
        "radius": 260,
        "fact": "Cette œuvre de Cyrille André figure sur le plan de ville 2026. Son titre associe mouvement, transparence et monde marin.",
        "type": "logic",
        "q": "Dans « Ballet d’une méduse cristalline », quel animal marin est mis en mouvement par le titre ?",
        "answers": [
          "meduse",
          "méduse"
        ],
        "hint": "Il flotte et possède des tentacules.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
        "gpsConfidence": "city-map-grid",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": false,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Quel animal danse dans le titre ?",
            "choices": [
              "Méduse",
              "Dauphin",
              "Crabe"
            ],
            "answers": [
              "meduse",
              "méduse"
            ],
            "interaction": "choice",
            "hint": "Il a des tentacules.",
            "hint2": "L’animal possède des tentacules."
          },
          "adulte": {
            "q": "Le titre transforme un animal marin en danseur. Nomme-le.",
            "answers": [
              "meduse",
              "méduse"
            ],
            "interaction": "text",
            "hint": "Relis le titre sur place.",
            "hint2": "L’animal possède des tentacules."
          },
          "ado": {
            "q": "Dans « Ballet d’une méduse cristalline », quel animal marin est mis en mouvement par le titre ?",
            "answers": [
              "meduse",
              "méduse"
            ],
            "interaction": "text",
            "hint": "Il flotte et possède des tentacules.",
            "hint2": "L’animal possède des tentacules."
          }
        },
        "locationMode": "gps",
        "hint2": "L’animal possède des tentacules.",
        "id": "art-s07",
        "routeInstruction": "Cherche le secteur « Ballet d’une méduse cristalline » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "L’Échappée belle – Cyrille André",
        "lat": 42.48225,
        "lng": 3.12575,
        "radius": 280,
        "fact": "« L’Échappée belle » est également recensée parmi les œuvres publiques du plan de ville 2026.",
        "type": "word",
        "q": "« Prendre la poudre d’… » signifie s’échapper. Quel mot complète l’expression et fait écho au titre L’Échappée belle ?",
        "answers": [
          "escampette"
        ],
        "hint": "Le mot commence par E.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
        "gpsConfidence": "city-map-grid",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": false,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Complète : « prendre la poudre d’… »",
            "choices": [
              "orage",
              "étoile",
              "escampette"
            ],
            "answers": [
              "escampette"
            ],
            "interaction": "choice",
            "hint": "C’est une expression pour partir vite.",
            "hint2": "L’expression se termine par « escampette »."
          },
          "adulte": {
            "q": "Retrouve le mot final de l’expression française « prendre la poudre d’… » et relie-le au titre de l’œuvre.",
            "answers": [
              "escampette"
            ],
            "interaction": "text",
            "hint": "Ne cherche pas le mot dans le titre : cherche son idée.",
            "hint2": "L’expression se termine par « escampette »."
          },
          "ado": {
            "q": "« Prendre la poudre d’… » signifie s’échapper. Quel mot complète l’expression et fait écho au titre L’Échappée belle ?",
            "answers": [
              "escampette"
            ],
            "interaction": "text",
            "hint": "Le mot commence par E.",
            "hint2": "L’expression se termine par « escampette »."
          }
        },
        "locationMode": "gps",
        "hint2": "L’expression se termine par « escampette ».",
        "id": "art-s08",
        "routeInstruction": "Cherche le secteur « L’Échappée belle – Cyrille André » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
    "safety": "Reste dans l’espace public, respecte les propriétés privées, la signalisation, la météo et les règles locales.",
    "offline": true,
    "territoryId": "banyuls",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": null,
      "distanceLabel": "Distance à relever terrain",
      "walkTime": "Durée à mesurer terrain",
      "gameTime": "1 h 30 – 2 h 30 avec le jeu",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "effort": null,
      "technical": null,
      "risk": null,
      "surface": "Centre-ville, quais et espaces publics",
      "accessibility": "Majoritairement urbaine ; vérification PMR étape par étape",
      "metricsStatus": "city-map",
      "source": "https://www.banyuls-sur-mer.com/app/uploads/banyuls-sur-mer/2026/02/Plan-de-ville-2026-web-1.pdf",
      "note": "Localisation issue du plan de ville 2026 ; les positions city-map-grid restent à confirmer au mètre près sur le terrain.",
      "playerDistance": "Balade urbaine",
      "playerAscent": "Faible dénivelé",
      "playerWalk": "Marche urbaine avec arrêts",
      "playerTerrain": "Centre, quais, espaces publics",
      "playerNote": "Balade urbaine centrée sur l’observation des œuvres, des quais et des espaces publics.",
      "routeType": "Boucle urbaine",
      "officialBasis": "Plan de ville 2026 – musée à ciel ouvert"
    },
    "teaser": "Banyuls devient une galerie à ciel ouvert. Pour avancer, il faut comparer les formes, les titres, les signatures et parfois même l’architecture autour des œuvres.",
    "briefing": "Une conservatrice imaginaire confie à FAFA un inventaire inachevé. Huit œuvres et repères publics y figurent ; chacun ouvre une autre façon de regarder Banyuls. À toi de retrouver les liens entre les artistes, les gestes, les histoires et la mer. Au dernier arrêt, explique ce qui fait tenir ensemble cette galerie sans murs.",
    "objective": "Résoudre huit défis d’observation, débloquer trois cartes-indices et comprendre ce qui relie œuvres, ville et Méditerranée.",
    "ending": "DIALOGUE. C’est le mot de jeu qui résume cette aventure : architecture, sculptures, culture catalane et Méditerranée se répondent sans réduire Banyuls à un seul regard.",
    "territoryFragment": "Regards",
    "cardTerrain": "Balade urbaine • art & architecture",
    "cardTime": "≈ 1 h 30 à 2 h 30 avec le jeu",
    "playerMetrics": [
      [
        "👀",
        "Observation"
      ],
      [
        "🏙️",
        "Centre & front de mer"
      ],
      [
        "⏱",
        "≈ 1 h 30–2 h 30"
      ]
    ],
    "storyBeats": [
      {
        "title": "La ville devient cadre",
        "text": "Les premières formes ne sont pas une œuvre isolée : l’architecture elle-même prépare le regard."
      },
      {
        "title": "Un artiste en exil",
        "text": "Manolo Valiente ouvre une autre histoire artistique de Banyuls, distincte de celle de Maillol."
      },
      {
        "title": "Un titre à retourner",
        "text": "Le jeu dérègle la lecture d’un titre pour forcer l’attention. Une œuvre peut aussi être un code."
      },
      {
        "title": "Regarder autrement",
        "text": "Avec L’Œil, la mission devient presque littérale : pour avancer, il faut réellement regarder."
      },
      {
        "title": "Un geste collectif",
        "text": "La Sardane reconnecte l’art contemporain à une culture locale et collective."
      },
      {
        "title": "Les signatures se croisent",
        "text": "Les auteurs se croisent : reconnaître une signature oblige à comparer plusieurs œuvres plutôt qu’à lire un seul cartel."
      },
      {
        "title": "Le vivant devient mouvement",
        "text": "Le titre du ballet transforme un organisme marin en mouvement. La frontière entre ville et Méditerranée se brouille."
      },
      {
        "title": "Sortir du cadre",
        "text": "L’Échappée belle clôt la galerie : après avoir appris à regarder, le jeu t’invite à sortir du cadre."
      }
    ],
    "playerStatus": "playable-test",
    "scenarioDisclaimer": "Histoire de jeu fictive ; faits patrimoniaux, artistiques, naturels et données de randonnée documentés séparément.",
    "finalPrompt": "Quel mot désigne une conversation — ici sans parole — entre les œuvres, la ville, la culture locale et la Méditerranée ?",
    "clueCards": [
      {
        "unlockAt": 3,
        "title": "Carte 1 — Le cadre compte",
        "text": "La ville elle-même participe à l’expérience : architecture et œuvres ne sont pas séparées."
      },
      {
        "unlockAt": 6,
        "title": "Carte 2 — Plusieurs voix",
        "text": "Les signatures changent, les thèmes aussi. Aucun artiste ne raconte seul tout le territoire."
      },
      {
        "unlockAt": 8,
        "title": "Carte 3 — Une conversation sans parole",
        "text": "Le mot final désigne ce qui se crée lorsque des œuvres, des lieux et des cultures se répondent."
      }
    ],
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quelle œuvre te rappelle une danse catalane ?",
        "choices": [
          "La Remendaire",
          "La Sardane",
          "L’Œil"
        ],
        "answers": [
          "La Sardane"
        ],
        "explanation": "La Sardane — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot désigne une conversation — ici sans parole — entre les œuvres, la ville, la culture locale et la Méditerranée ?",
        "answers": [
          "DIALOGUE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux pièces de l’inventaire révèlent une dimension culturelle ou historique des sculptures ? Sélectionne les deux.",
        "choices": [
          "Manolo Valiente relie le musée à ciel ouvert à la mémoire de l’exil espagnol",
          "L’Œil est attribué à Patricia Rowland",
          "Festival de coraux est attribué à Aristide Maillol",
          "La Sardane rattache une sculpture à une pratique culturelle catalane"
        ],
        "multiAnswers": [
          "La Sardane rattache une sculpture à une pratique culturelle catalane",
          "Manolo Valiente relie le musée à ciel ouvert à la mémoire de l’exil espagnol"
        ],
        "explanation": "La Sardane rattache une sculpture à une pratique culturelle catalane. Manolo Valiente relie le musée à ciel ouvert à la mémoire de l’exil espagnol."
      }
    }
  },
  {
    "id": "nature",
    "icon": "🌊",
    "title": "Entre Terre & Méditerranée",
    "tag": "Mer • Sciences • Réserve • Paysages",
    "duration": "3 h 30 – 5 h selon le rythme et les arrêts",
    "difficulty": "Difficile",
    "story": "Du laboratoire Arago au sentier de la réserve marine, restaure les données perdues d’une balise scientifique en suivant la Côte Vermeille vers Peyrefite.",
    "final": "POSIDONIE",
    "steps": [
      {
        "name": "Aquarium du Biodiversarium",
        "lat": 42.480016,
        "lng": 3.135934,
        "radius": 180,
        "fact": "L’Aquarium scientifique du Biodiversarium présente la biodiversité marine locale. Son parcours actuel relie les milieux littoraux, les herbiers de Posidonie, les fonds rocheux et le coralligène.",
        "type": "choice",
        "q": "Quel grand milieu régional est au cœur de l’aquarium scientifique de Banyuls ?",
        "answers": [
          "mediterranee",
          "méditerranée"
        ],
        "hint": "Regarde les espèces et la présentation du lieu.",
        "token": "",
        "source": "https://www.biodiversarium.fr/fr/biodiversarium/aquarium.html",
        "gpsConfidence": "official-coordinate",
        "access": "Horaires d’ouverture à vérifier ; étape jouable depuis l’extérieur si fermé.",
        "season": "Toute l’année selon horaires.",
        "photoBonus": true,
        "choices": [
          "Arctique",
          "Atlantique Nord",
          "Méditerranée",
          "Amazonie"
        ],
        "interaction": "choice",
        "audience": {
          "enfant": {
            "q": "L’aquarium présente surtout la vie de quelle mer ?",
            "choices": [
              "Méditerranée",
              "Atlantique",
              "Mer du Nord"
            ],
            "answers": [
              "mediterranee",
              "méditerranée"
            ],
            "interaction": "choice",
            "hint": "C’est la mer devant Banyuls.",
            "hint2": "Le bassin étudié ici est la Méditerranée."
          },
          "adulte": {
            "q": "À partir du contenu de l’aquarium, identifie le bassin marin étudié localement.",
            "answers": [
              "mediterranee",
              "méditerranée",
              "la mediterranee",
              "la méditerranée"
            ],
            "interaction": "text",
            "hint": "Le territoire donne la réponse, mais vérifie-la sur place.",
            "hint2": "Le bassin étudié ici est la Méditerranée."
          },
          "ado": {
            "q": "Quel grand milieu régional est au cœur de l’aquarium scientifique de Banyuls ?",
            "answers": [
              "mediterranee",
              "méditerranée"
            ],
            "choices": [
              "Atlantique Nord",
              "Méditerranée",
              "Amazonie",
              "Arctique"
            ],
            "interaction": "choice",
            "hint": "Regarde les espèces et la présentation du lieu.",
            "hint2": "Le bassin étudié ici est la Méditerranée."
          }
        },
        "locationMode": "gps",
        "hint2": "Le bassin étudié ici est la Méditerranée.",
        "id": "nature-s01",
        "routeInstruction": "Cherche le secteur « Aquarium du Biodiversarium » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Observatoire océanologique / Laboratoire Arago",
        "lat": 42.48015,
        "lng": 3.13625,
        "radius": 190,
        "fact": "L’Observatoire océanologique de Banyuls est fondé en 1882. L’aquarium historique créé par Henri de Lacaze-Duthiers ouvre en 1885.",
        "type": "logic",
        "q": "L’Observatoire océanologique est fondé en 1882 ; son aquarium historique ouvre en 1885. Additionne les quatre chiffres de 1885.",
        "answers": [
          "22",
          "vingt deux",
          "vingt-deux"
        ],
        "hint": "1 + 8 + 8 + 5.",
        "token": "",
        "source": "https://www.biodiversarium.fr/fr/biodiversarium/oob.html",
        "gpsConfidence": "official-area",
        "access": "Espace public.",
        "season": "Toute l’année.",
        "photoBonus": false,
        "interaction": "numeric",
        "audience": {
          "enfant": {
            "q": "L’Observatoire date de 1882 et l’ancien aquarium de 1885. Combien font 1 + 8 + 8 + 5 ?",
            "answers": [
              "22",
              "vingt deux",
              "vingt-deux"
            ],
            "interaction": "numeric",
            "hint": "Additionne les chiffres de 1885.",
            "hint2": "Additionne 1 + 8 + 8 + 5."
          },
          "adulte": {
            "q": "Distingue les deux dates : fondation de l’Observatoire en 1882, aquarium historique en 1885. Calcule la somme des chiffres de 1885.",
            "answers": [
              "22",
              "vingt deux",
              "vingt-deux"
            ],
            "interaction": "numeric",
            "hint": "Tu dois obtenir un nombre à deux chiffres.",
            "hint2": "Additionne 1 + 8 + 8 + 5."
          },
          "ado": {
            "q": "L’Observatoire océanologique est fondé en 1882 ; son aquarium historique ouvre en 1885. Additionne les quatre chiffres de 1885.",
            "answers": [
              "22",
              "vingt deux",
              "vingt-deux"
            ],
            "interaction": "numeric",
            "hint": "1 + 8 + 8 + 5.",
            "hint2": "Additionne 1 + 8 + 8 + 5."
          }
        },
        "locationMode": "gps",
        "hint2": "Additionne 1 + 8 + 8 + 5.",
        "id": "nature-s02",
        "routeInstruction": "Cherche le secteur « Observatoire océanologique / Laboratoire Arago » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Port de plaisance",
        "lat": 42.48147,
        "lng": 3.13375,
        "radius": 220,
        "fact": "Le port de Banyuls est dans le Parc naturel marin du golfe du Lion, près de la réserve marine. Il est engagé dans plusieurs démarches environnementales.",
        "type": "observation",
        "q": "Observe les installations : quel mot désigne le bassin aménagé où les bateaux viennent s’amarrer ?",
        "answers": [
          "port",
          "le port"
        ],
        "hint": "Ce n’est pas la plage.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/le-port/",
        "gpsConfidence": "official-navigation",
        "access": "Espace public, rester dans les zones autorisées.",
        "season": "Toute l’année.",
        "photoBonus": true,
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Où les bateaux sont-ils amarrés ?",
            "choices": [
              "Au port",
              "Sur la route",
              "Dans la forêt"
            ],
            "answers": [
              "port",
              "le port",
              "au port"
            ],
            "interaction": "choice",
            "hint": "Regarde les pontons.",
            "hint2": "Le mot recherché désigne le bassin aménagé avec pontons et amarres."
          },
          "adulte": {
            "q": "Nomme l’infrastructure nautique organisée autour des pontons et des amarres.",
            "answers": [
              "port",
              "le port",
              "port de plaisance"
            ],
            "interaction": "text",
            "hint": "Observe avant de répondre.",
            "hint2": "Le mot recherché désigne le bassin aménagé avec pontons et amarres."
          },
          "ado": {
            "q": "Observe les installations : quel mot désigne le bassin aménagé où les bateaux viennent s’amarrer ?",
            "answers": [
              "port",
              "le port"
            ],
            "interaction": "text",
            "hint": "Ce n’est pas la plage.",
            "hint2": "Le mot recherché désigne le bassin aménagé avec pontons et amarres."
          }
        },
        "locationMode": "gps",
        "hint2": "Le mot recherché désigne le bassin aménagé avec pontons et amarres.",
        "id": "nature-s03",
        "routeInstruction": "Cherche le secteur « Port de plaisance » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Plage centrale / Fontaulé",
        "lat": 42.48355,
        "lng": 3.13055,
        "radius": 220,
        "fact": "La plage centrale de Fontaulé est une plage de galets au cœur du village, face aux arcades.",
        "type": "observation",
        "q": "Observe directement le rivage de Fontaulé : quelle matière domine sous tes pieds ?",
        "answers": [
          "galets",
          "galet"
        ],
        "hint": "Regarde le sol, pas l’écran.",
        "token": "",
        "source": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/banyuls-la-mer-et-ses-tresors/incontournables-de-la-mediterranee/les-plages-de-banyuls/",
        "gpsConfidence": "official-area",
        "access": "Plage publique ; tenir compte de la météo et de la mer.",
        "season": "Toute l’année.",
        "photoBonus": true,
        "interaction": "choice",
        "choices": [
          "Herbe",
          "Bois",
          "Sable fin",
          "Galets"
        ],
        "audience": {
          "enfant": {
            "q": "Regarde le rivage : écris en un mot le nom des petits cailloux arrondis qui couvrent la plage.",
            "choices": [],
            "answers": [
              "galets",
              "galet"
            ],
            "interaction": "text",
            "hint": "Ce ne sont pas des grains de sable.",
            "hint2": "Le mot commence par GA."
          },
          "adulte": {
            "q": "Sans te fier au nom de la plage, caractérise le matériau dominant du rivage en un mot.",
            "answers": [
              "galets",
              "galet"
            ],
            "interaction": "text",
            "hint": "La réponse est littéralement au sol.",
            "hint2": "Observe directement le sol de la plage : ce sont des galets."
          },
          "ado": {
            "q": "Observe directement le rivage de Fontaulé : quelle matière domine sous tes pieds ?",
            "answers": [
              "galets",
              "galet"
            ],
            "choices": [
              "Galets",
              "Herbe",
              "Sable fin",
              "Bois"
            ],
            "interaction": "choice",
            "hint": "Regarde le sol, pas l’écran.",
            "hint2": "Observe directement le sol de la plage : ce sont des galets."
          }
        },
        "locationMode": "gps",
        "hint2": "Observe directement le sol de la plage : ce sont des galets.",
        "id": "nature-s04",
        "routeInstruction": "Cherche le secteur « Plage centrale / Fontaulé » depuis les voies publiques. Utilise la carte pour situer la zone ; le passage exact doit être confirmé par la signalisation et l’accès sur place."
      },
      {
        "name": "Plage du Troc",
        "lat": 42.4724,
        "lng": 3.142,
        "radius": 350,
        "fact": "Le secteur du Troc se trouve sur le littoral au sud de Banyuls, en direction de la réserve marine.",
        "type": "riddle",
        "q": "À partir du Troc, quel type de sentier suis-tu jusqu’à Peyrefite ?",
        "answers": [
          "sentier littoral",
          "littoral"
        ],
        "hint": "Il suit la côte.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-plage-du-troc-banyuls-sur-mer-plage-de-peyrefite/",
        "gpsConfidence": "navigation-zone",
        "access": "Sentier : chaussures adaptées, eau et prudence.",
        "season": "Éviter fortes chaleurs, vent violent ou intempéries.",
        "photoBonus": true,
        "locationMode": "trail",
        "routeInstruction": "Rejoins la plage du Troc puis engage-toi uniquement sur le sentier littoral officiel en direction de Peyrefite. Suis le balisage et les éventuelles déviations sur place.",
        "interaction": "choice",
        "choices": [
          "Piste cyclable",
          "Canal",
          "Sentier littoral",
          "Voie ferrée"
        ],
        "audience": {
          "enfant": {
            "q": "Quel sentier suis-tu le long de la mer ?",
            "choices": [
              "Autoroute",
              "Canal",
              "Sentier littoral"
            ],
            "answers": [
              "sentier littoral",
              "littoral"
            ],
            "interaction": "choice",
            "hint": "Il longe le littoral.",
            "hint2": "Le nom officiel de l’itinéraire contient le mot « littoral »."
          },
          "adulte": {
            "q": "Identifie la nature officielle de l’itinéraire emprunté entre le Troc et Peyrefite.",
            "answers": [
              "sentier littoral",
              "littoral"
            ],
            "interaction": "text",
            "hint": "Le nom figure sur la fiche du parcours.",
            "hint2": "Le nom officiel de l’itinéraire contient le mot « littoral »."
          },
          "ado": {
            "q": "À partir du Troc, quel type de sentier suis-tu jusqu’à Peyrefite ?",
            "answers": [
              "sentier littoral",
              "littoral"
            ],
            "choices": [
              "Sentier littoral",
              "Voie ferrée",
              "Piste cyclable",
              "Canal"
            ],
            "interaction": "choice",
            "hint": "Il suit la côte.",
            "hint2": "Le nom officiel de l’itinéraire contient le mot « littoral »."
          }
        },
        "hint2": "Le nom officiel de l’itinéraire contient le mot « littoral ».",
        "id": "nature-s05"
      },
      {
        "name": "Cap Rédéris / belvédère",
        "lat": 42.4558,
        "lng": 3.1578,
        "radius": 650,
        "fact": "Le Cap Rédéris offre un vaste panorama sur la Côte Vermeille et le secteur de la réserve marine.",
        "type": "riddle",
        "q": "Au Cap Rédéris, quel équipement aide à nommer les éléments du panorama ?",
        "answers": [
          "table dorientation",
          "table d orientation",
          "table d’orientation"
        ],
        "hint": "On y lit les noms du paysage.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-plage-du-troc-banyuls-sur-mer-plage-de-peyrefite/",
        "gpsConfidence": "navigation-zone",
        "access": "Belvédère / route : rester hors chaussée et respecter les accès.",
        "season": "Toute l’année selon météo.",
        "photoBonus": true,
        "locationMode": "trail",
        "routeInstruction": "Poursuis sur le sentier officiel jusqu’au secteur du Cap Rédéris et de sa table d’orientation. Ne quitte pas le tracé balisé.",
        "interaction": "text",
        "audience": {
          "enfant": {
            "q": "Recompose le nom de l’équipement du panorama avec ces morceaux.",
            "choices": [
              "orientation",
              "table",
              "d’"
            ],
            "answers": [
              "table dorientation",
              "table d orientation",
              "table d’orientation"
            ],
            "interaction": "sequence",
            "hint": "Il s’agit d’une table qui aide à lire le paysage.",
            "hint2": "Commence par « table ».",
            "sequence": [
              "table",
              "d’",
              "orientation"
            ]
          },
          "adulte": {
            "q": "Nomme précisément l’équipement de belvédère qui transforme le panorama en carte lisible.",
            "answers": [
              "table dorientation",
              "table d orientation",
              "table d’orientation"
            ],
            "interaction": "text",
            "hint": "Deux mots.",
            "hint2": "L’équipement porte le mot « orientation »."
          },
          "ado": {
            "q": "Au Cap Rédéris, quel équipement aide à nommer les éléments du panorama ?",
            "answers": [
              "table dorientation",
              "table d orientation",
              "table d’orientation"
            ],
            "interaction": "text",
            "hint": "On y lit les noms du paysage.",
            "hint2": "L’équipement porte le mot « orientation »."
          }
        },
        "hint2": "L’équipement porte le mot « orientation ».",
        "id": "nature-s06"
      },
      {
        "name": "Réserve marine Cerbère-Banyuls",
        "lat": 42.453,
        "lng": 3.163,
        "radius": 800,
        "fact": "Créée en 1974, la Réserve naturelle nationale marine de Cerbère-Banyuls couvre 650 hectares et s’étend sur environ 7 km de littoral, de l’île Grosse au cap de Peyrefite.",
        "type": "multi",
        "q": "Sélectionne les TROIS informations correctes sur la Réserve marine Cerbère-Banyuls.",
        "answers": [
          "creee en 1974 + environ 650 hectares + environ 7 km de littoral"
        ],
        "hint": "Trois chiffres structurent la fiche de la réserve : une année, une surface et une longueur.",
        "token": "",
        "source": "https://www.reserves-naturelles-catalanes.org/les-reserves/reserve-naturelle-de-cerbere-banyuls/",
        "gpsConfidence": "official-area",
        "access": "Respect absolu de la réglementation de la réserve.",
        "season": "Toute l’année ; activités nautiques selon réglementation.",
        "photoBonus": false,
        "choices": [
          "Créée en 1974",
          "Créée en 2004",
          "Environ 7 km de littoral",
          "Environ 650 hectares",
          "Plus de 5 000 hectares"
        ],
        "locationMode": "trail",
        "routeInstruction": "Continue vers la réserve marine en respectant la signalisation, les propriétés et les zones protégées.",
        "interaction": "multi",
        "multiAnswers": [
          "Créée en 1974",
          "Environ 650 hectares",
          "Environ 7 km de littoral"
        ],
        "audience": {
          "enfant": {
            "q": "Choisis les TROIS bonnes informations sur la réserve.",
            "choices": [
              "Plus de 5 000 hectares",
              "Environ 650 hectares",
              "Créée en 1974",
              "Environ 7 km de littoral",
              "Créée en 2004"
            ],
            "multiAnswers": [
              "Créée en 1974",
              "Environ 650 hectares",
              "Environ 7 km de littoral"
            ],
            "answers": [
              "creee en 1974 + environ 650 hectares + environ 7 km de littoral"
            ],
            "interaction": "multi",
            "hint": "Il y a exactement trois bonnes réponses.",
            "hint2": "Les trois valeurs sont 1974, environ 650 hectares et environ 7 km de littoral."
          },
          "adulte": {
            "q": "Sélectionne les TROIS informations correctes sur la Réserve marine Cerbère-Banyuls.",
            "choices": [
              "Plus de 5 000 hectares",
              "Environ 650 hectares",
              "Créée en 1974",
              "Environ 7 km de littoral",
              "Créée en 2004"
            ],
            "multiAnswers": [
              "Créée en 1974",
              "Environ 650 hectares",
              "Environ 7 km de littoral"
            ],
            "answers": [
              "creee en 1974 + environ 650 hectares + environ 7 km de littoral"
            ],
            "interaction": "multi",
            "hint": "Trois chiffres structurent la fiche de la réserve : une année, une surface et une longueur.",
            "hint2": "Les trois valeurs sont 1974, environ 650 hectares et environ 7 km de littoral."
          },
          "ado": {
            "q": "Sélectionne les TROIS informations correctes sur la Réserve marine Cerbère-Banyuls.",
            "answers": [
              "creee en 1974 + environ 650 hectares + environ 7 km de littoral"
            ],
            "choices": [
              "Plus de 5 000 hectares",
              "Environ 650 hectares",
              "Créée en 1974",
              "Environ 7 km de littoral",
              "Créée en 2004"
            ],
            "interaction": "multi",
            "hint": "Trois chiffres structurent la fiche de la réserve : une année, une surface et une longueur.",
            "hint2": "Les trois valeurs sont 1974, environ 650 hectares et environ 7 km de littoral."
          }
        },
        "hint2": "Les trois valeurs sont 1974, environ 650 hectares et environ 7 km de littoral.",
        "id": "nature-s07"
      },
      {
        "name": "Peyrefite / sentier sous-marin",
        "lat": 42.4409,
        "lng": 3.166,
        "radius": 600,
        "fact": "Le sentier sous-marin de Peyrefite mesure 250 m et comporte 5 stations d’observation : galets, herbier de Posidonie, blocs, failles et tombants.",
        "type": "sequence",
        "q": "Le sentier sous-marin comporte 5 stations. Remets-les dans l’ordre annoncé par la réserve.",
        "answers": [
          "galets > herbier de posidonie > blocs > failles > tombants"
        ],
        "hint": "Le parcours part du rivage puis gagne des reliefs sous-marins plus marqués.",
        "token": "",
        "source": "https://www.reserves-naturelles-catalanes.org/decouvrir/les-sentiers-et-guides-de-decouverte/sentier-sous-marin/",
        "gpsConfidence": "official-area",
        "access": "Accès au sentier sous-marin uniquement selon période, météo et réglementation.",
        "season": "Sentier sous-marin : généralement juin à septembre ; vérifier avant départ.",
        "photoBonus": false,
        "locationMode": "trail",
        "routeInstruction": "Termine la traversée vers Peyrefite. L’accès aux activités nautiques dépend de la saison, de la météo et de la réglementation.",
        "interaction": "sequence",
        "choices": [
          "Failles",
          "Tombants",
          "Galets",
          "Blocs",
          "Herbier de Posidonie"
        ],
        "sequence": [
          "Galets",
          "Herbier de Posidonie",
          "Blocs",
          "Failles",
          "Tombants"
        ],
        "audience": {
          "enfant": {
            "q": "Touche les 5 milieux dans l’ordre du sentier sous-marin.",
            "choices": [
              "Tombants",
              "Galets",
              "Blocs",
              "Herbier de Posidonie",
              "Failles"
            ],
            "sequence": [
              "Galets",
              "Herbier de Posidonie",
              "Blocs",
              "Failles",
              "Tombants"
            ],
            "answers": [
              "galets > herbier de posidonie > blocs > failles > tombants"
            ],
            "interaction": "sequence",
            "hint": "Commence par les galets.",
            "hint2": "L’ordre commence par galets, puis herbier de posidonie."
          },
          "adulte": {
            "q": "Le sentier sous-marin comporte 5 stations. Remets-les dans l’ordre annoncé par la réserve.",
            "choices": [
              "Galets",
              "Failles",
              "Herbier de Posidonie",
              "Tombants",
              "Blocs"
            ],
            "sequence": [
              "Galets",
              "Herbier de Posidonie",
              "Blocs",
              "Failles",
              "Tombants"
            ],
            "answers": [
              "galets > herbier de posidonie > blocs > failles > tombants"
            ],
            "interaction": "sequence",
            "hint": "Le parcours part du rivage puis gagne des reliefs sous-marins plus marqués.",
            "hint2": "L’ordre commence par galets, puis herbier de posidonie."
          },
          "ado": {
            "q": "Le sentier sous-marin comporte 5 stations. Remets-les dans l’ordre annoncé par la réserve.",
            "answers": [
              "galets > herbier de posidonie > blocs > failles > tombants"
            ],
            "choices": [
              "Galets",
              "Failles",
              "Herbier de Posidonie",
              "Tombants",
              "Blocs"
            ],
            "interaction": "sequence",
            "hint": "Le parcours part du rivage puis gagne des reliefs sous-marins plus marqués.",
            "hint2": "L’ordre commence par galets, puis herbier de posidonie."
          }
        },
        "hint2": "L’ordre commence par galets, puis herbier de posidonie.",
        "id": "nature-s08"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.banyuls-sur-mer.com/tourisme/decouvrir/un-musee-a-ciel-ouvert/",
    "safety": "Sentier littoral difficile : chaussures adaptées, eau, protection solaire, prudence au vent et aux passages exposés. Reste sur le chemin autorisé et respecte toute déviation ou fermeture. Vérifie le risque incendie avant le départ.",
    "offline": true,
    "territoryId": "banyuls",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile",
      "distanceKm": 4.5,
      "distanceLabel": "4,5 km sur le tronçon Troc → Peyrefite + approche urbaine",
      "walkTime": "2 h depuis le Troc jusqu’à Peyrefite + approche urbaine",
      "gameTime": "3 h 30 – 5 h selon le rythme et les arrêts",
      "ascentM": 232,
      "descentM": 260,
      "altMaxM": 104,
      "effort": null,
      "technical": null,
      "risk": null,
      "surface": "Sentier littoral rocheux, passages exposés, portions urbaines au départ",
      "accessibility": "Non PMR sur le tronçon littoral",
      "metricsStatus": "official-segment",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-plage-du-troc-banyuls-sur-mer-plage-de-peyrefite/",
      "note": "Les 4,5 km / +232 m / -260 m / 2 h correspondent au tronçon officiel Troc → Peyrefite. L’approche depuis le centre de Banyuls doit encore être mesurée comme parcours Explor’Action complet.",
      "playerDistance": "4,5 km (Troc → Peyrefite)",
      "playerAscent": "+232 m",
      "playerWalk": "2 h sur le tronçon officiel",
      "playerTerrain": "Sentier littoral rocheux",
      "playerNote": "Le tronçon officiel Troc → Peyrefite fait 4,5 km, +232 m / −260 m, 2 h et est classé difficile. L’approche urbaine depuis Banyuls s’ajoute à ces chiffres. Le tracé officiel mentionne des points comme le Dôme, les vignes, la table d’orientation du Cap Rédéris et la Pedra Dreta. Vérifie les éventuelles déviations avant de partir.",
      "routeType": "Traversée",
      "officialBasis": "Sentier littoral Troc → Peyrefite"
    },
    "teaser": "Une balise scientifique a cessé de transmettre. Du laboratoire Arago à Peyrefite, récupère huit données pour comprendre ce que protège la côte.",
    "briefing": "Dans le scénario de FAFA, une balise marine transmet encore des fragments de données, mais leur ordre a été perdu. Retrouve les informations au Biodiversarium, au port et sur la côte pour reconstituer le message. L’exploration reste à terre : les stations sous-marines sont décrites dans le carnet, sans obligation de baignade ni d’accès aux bâtiments.",
    "objective": "Récupérer les données, débloquer trois cartes-indices et identifier l’écosystème-clé du message final.",
    "ending": "POSIDONIE. La balise est restaurée : l’herbier rappelle que la Méditerranée n’est pas seulement un décor, mais un milieu vivant suivi, étudié et protégé.",
    "territoryFragment": "Mer",
    "cardTerrain": "Sentier littoral • roche & passages exposés",
    "cardTime": "≈ 3 h 30 à 5 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "4,5 km officiels Troc → Peyrefite"
      ],
      [
        "↗",
        "+232 m / −260 m"
      ],
      [
        "⏱",
        "2 h de marche sur le tronçon"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le signal revient",
        "text": "La balise fictive se rallume au Biodiversarium : l’aventure commence par la biodiversité réellement étudiée à Banyuls."
      },
      {
        "title": "1885",
        "text": "1885 rappelle que l’observation scientifique de la mer s’inscrit ici dans une histoire longue."
      },
      {
        "title": "L’interface humaine",
        "text": "Au port, la mission rencontre les usages humains de la Méditerranée. Science et activités maritimes partagent le même littoral."
      },
      {
        "title": "Le rivage change",
        "text": "À Fontaulé, un simple changement de sol oblige à revenir au terrain : les galets deviennent une donnée."
      },
      {
        "title": "Le sentier prend le relais",
        "text": "Au Troc, la sortie devient une vraie randonnée. Le téléphone n’est plus le guide principal : le sentier, le balisage et ta prudence prennent le relais."
      },
      {
        "title": "Lire le cap",
        "text": "Le Cap Rédéris élargit la lecture. Une table d’orientation permet de relier relief, côte et position."
      },
      {
        "title": "Protéger par des règles",
        "text": "La réserve marine montre que protéger un milieu passe aussi par des règles, des limites et des chiffres précis."
      },
      {
        "title": "Cinq mondes sous la surface",
        "text": "À Peyrefite, les cinq stations du sentier sous-marin révèlent une succession de milieux. La donnée finale n’est plus un mot isolé : c’est un écosystème."
      }
    ],
    "playerStatus": "playable-test",
    "scenarioDisclaimer": "Histoire de jeu fictive ; faits patrimoniaux, artistiques, naturels et données de randonnée documentés séparément.",
    "finalPrompt": "Au sentier sous-marin, quelle plante marine forme l’herbier de la deuxième station et devient le mot-clé du message restauré ?",
    "clueCards": [
      {
        "unlockAt": 3,
        "title": "Carte 1 — Observer pour comprendre",
        "text": "À Banyuls, la mer est étudiée depuis longtemps : l’aventure relie science, usages humains et biodiversité."
      },
      {
        "unlockAt": 6,
        "title": "Carte 2 — Le littoral change",
        "text": "Galets, sentier, relief et panorama rappellent que la côte est une succession de milieux, pas un décor uniforme."
      },
      {
        "unlockAt": 8,
        "title": "Carte 3 — Un herbier sous la mer",
        "text": "La deuxième station du sentier sous-marin porte le nom d’une plante marine qui forme de véritables herbiers."
      }
    ],
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Dans le carnet marin, quelle découverte désigne une plante sous-marine ?",
        "choices": [
          "La Posidonie",
          "Le galet",
          "Le coralligène"
        ],
        "answers": [
          "La Posidonie"
        ],
        "explanation": "La Posidonie — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Au sentier sous-marin, quelle plante marine forme l’herbier de la deuxième station et devient le mot-clé du message restauré ?",
        "answers": [
          "POSIDONIE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux données restaurent le lien entre recherche scientifique et protection marine ? Sélectionne les deux.",
        "choices": [
          "L’observatoire et l’aquarium témoignent d’une activité scientifique ancienne",
          "La réserve protège un milieu marin sur plusieurs kilomètres de littoral",
          "Le sentier de Peyrefite est une exposition consacrée aux fortifications",
          "La plage de Fontaulé est décrite comme une plage de sable fin"
        ],
        "multiAnswers": [
          "La réserve protège un milieu marin sur plusieurs kilomètres de littoral",
          "L’observatoire et l’aquarium témoignent d’une activité scientifique ancienne"
        ],
        "explanation": "La réserve protège un milieu marin sur plusieurs kilomètres de littoral. L’observatoire et l’aquarium témoignent d’une activité scientifique ancienne."
      }
    }
  },
  {
    "id": "pv-sentinelles-port",
    "icon": "⚓",
    "title": "Les Sentinelles du Port",
    "tag": "Port • Fortifications • Histoire maritime",
    "duration": "1 h 30 de marche officielle • ≈ 2 h 30 – 3 h avec le jeu",
    "difficulty": "Facile",
    "story": "Un ancien registre de signaux a perdu sa légende. Pour le relire, il faut suivre le port et comprendre comment navigation, défense et architecture se répondent.",
    "final": "SENTINELLE",
    "steps": [
      {
        "name": "Gare de Port-Vendres — départ",
        "fact": "Le circuit pédestre officiel « Port-Vendres à travers l’histoire » part de la gare, suit l’avenue Demonte puis descend vers les quais.",
        "type": "sequence",
        "q": "Replace ces trois premiers repères dans l’ordre du circuit officiel.",
        "answers": [
          "gare > avenue demonte > quais"
        ],
        "hint": "Le circuit commence à la gare.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/port-vendres-a-travers-lhistoire/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Gare → avenue Demonte → quais.",
        "choices": [
          "Quais",
          "Avenue Demonte",
          "Gare"
        ],
        "sequence": [
          "Gare",
          "Avenue Demonte",
          "Quais"
        ],
        "routeInstruction": "Commence à la gare de Port-Vendres, depuis l’espace public. Les quais seront le prochain repère.",
        "audience": {
          "enfant": {
            "q": "Commence par la gare puis touche les deux repères suivants dans le bon ordre.",
            "answers": [
              "gare > avenue demonte > quais"
            ],
            "interaction": "sequence",
            "choices": [
              "Avenue Demonte",
              "Quais",
              "Gare"
            ],
            "sequence": [
              "Gare",
              "Avenue Demonte",
              "Quais"
            ],
            "hint": "Le départ est la gare.",
            "hint2": "Gare → avenue Demonte → quais."
          },
          "adulte": {
            "q": "Replace ces trois premiers repères dans l’ordre du circuit officiel.",
            "answers": [
              "gare > avenue demonte > quais"
            ],
            "interaction": "sequence",
            "choices": [
              "Avenue Demonte",
              "Quais",
              "Gare"
            ],
            "sequence": [
              "Gare",
              "Avenue Demonte",
              "Quais"
            ],
            "hint": "Le circuit commence à la gare.",
            "hint2": "Gare → avenue Demonte → quais."
          },
          "ado": {
            "q": "Replace ces trois premiers repères dans l’ordre du circuit officiel.",
            "answers": [
              "gare > avenue demonte > quais"
            ],
            "choices": [
              "Avenue Demonte",
              "Quais",
              "Gare"
            ],
            "interaction": "sequence",
            "hint": "Le circuit commence à la gare.",
            "hint2": "Gare → avenue Demonte → quais."
          }
        },
        "validationFocus": "Confirmer sur place le point exact de lancement et la lisibilité du premier cheminement.",
        "id": "pv-sentinelles-port-s01"
      },
      {
        "name": "Quais — goélette Miguel Caldentey",
        "fact": "La goélette Miguel Caldentey, construite en 1913 et classée Monument Historique, est accueillie à Port-Vendres depuis 2020 ; elle a assuré du transport marchand entre plusieurs ports méditerranéens.",
        "type": "choice",
        "q": "Sur les quais, quel type de navire est le Miguel Caldentey ?",
        "answers": [
          "goelette",
          "goélette",
          "Une goélette"
        ],
        "hint": "Regarde sa silhouette et le panneau patrimonial s’il est accessible.",
        "token": "",
        "source": "https://www.port-vendres.com/port-vendres-et-vous/patrimoine",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "C’est un voilier de commerce : une goélette.",
        "choices": [
          "Une goélette",
          "Un ferry",
          "Un chalutier",
          "Un remorqueur"
        ],
        "routeInstruction": "Depuis la gare, suis l’avenue Demonte et les indications officielles vers les quais. Observe la goélette depuis l’espace public.",
        "audience": {
          "enfant": {
            "q": "Quel est le bon nom pour ce grand voilier : goélette, ferry ou remorqueur ?",
            "answers": [
              "goelette",
              "goélette",
              "Une goélette"
            ],
            "interaction": "choice",
            "choices": [
              "Un ferry",
              "Un remorqueur",
              "Un chalutier",
              "Une goélette"
            ],
            "hint": "C’est un voilier.",
            "hint2": "Le mot recherché est « goélette »."
          },
          "adulte": {
            "q": "Identifie la catégorie du Miguel Caldentey avant de lire la découverte.",
            "answers": [
              "goelette",
              "goélette",
              "Une goélette"
            ],
            "interaction": "text",
            "choices": [
              "Une goélette",
              "Un chalutier",
              "Un remorqueur",
              "Un ferry"
            ],
            "hint": "C’est un voilier.",
            "hint2": "Le mot recherché est « goélette »."
          },
          "ado": {
            "q": "Sur les quais, quel type de navire est le Miguel Caldentey ?",
            "answers": [
              "goelette",
              "goélette",
              "Une goélette"
            ],
            "choices": [
              "Un remorqueur",
              "Un ferry",
              "Une goélette",
              "Un chalutier"
            ],
            "interaction": "choice",
            "hint": "Regarde sa silhouette et le panneau patrimonial s’il est accessible.",
            "hint2": "C’est un voilier de commerce : une goélette."
          }
        },
        "validationFocus": "Vérifier sa présence/visibilité habituelle depuis le parcours ; prévoir une variante si le navire est déplacé.",
        "id": "pv-sentinelles-port-s02"
      },
      {
        "name": "Redoute du Fanal",
        "fact": "Le Fort Fanal fait partie des ouvrages destinés à défendre l’entrée du port ; la commune indique une construction en 1693 dans le système de fortification attribué à Vauban.",
        "type": "choice",
        "q": "Quelle fonction correspond le mieux à ce poste placé à l’entrée du port ?",
        "answers": [
          "defendre l entree du port",
          "défendre l entrée du port",
          "defense du port",
          "défense du port"
        ],
        "hint": "Observe sa position par rapport au chenal.",
        "token": "",
        "source": "https://www.port-vendres.com/actualites/1956-le-fort-fanal-desormais-propriete-de-la-commune-de-port-vendres",
        "gpsConfidence": "documented-work-coordinate-field-calibration-required",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "gps",
        "hint2": "Sa position en fait un ouvrage de défense de l’entrée du port.",
        "choices": [
          "Stocker le vin",
          "Servir de gare",
          "Défendre l’entrée du port",
          "Abriter un marché"
        ],
        "routeInstruction": "Depuis l’église et la rue du Soleil, suis l’itinéraire officiel vers la statue de la Vierge et la redoute du Fanal.",
        "lat": 42.521278,
        "lng": 3.113583,
        "radius": 120,
        "coordinateSource": "https://www.wikidata.org/wiki/Wikidata:WikiProject_Lighthouses/lists/lighthouses_by_country/France",
        "audience": {
          "enfant": {
            "q": "À quoi servait surtout ce fort : protéger l’entrée du port ou stocker du vin ?",
            "answers": [
              "defendre l entree du port",
              "défendre l entrée du port",
              "defense du port",
              "défense du port"
            ],
            "interaction": "choice",
            "choices": [
              "Stocker le vin",
              "Abriter un marché",
              "Défendre l’entrée du port",
              "Servir de gare"
            ],
            "hint": "Regarde le chenal.",
            "hint2": "Il surveille l’entrée du port."
          },
          "adulte": {
            "q": "Déduis de sa position la fonction stratégique principale du Fanal.",
            "answers": [
              "defendre l entree du port",
              "défendre l entrée du port",
              "defense du port",
              "défense du port"
            ],
            "interaction": "text",
            "choices": [
              "Défendre l’entrée du port",
              "Stocker le vin",
              "Servir de gare",
              "Abriter un marché"
            ],
            "hint": "Regarde le chenal.",
            "hint2": "Il surveille l’entrée du port."
          },
          "ado": {
            "q": "Quelle fonction correspond le mieux à ce poste placé à l’entrée du port ?",
            "answers": [
              "defendre l entree du port",
              "défendre l entrée du port",
              "defense du port",
              "défense du port"
            ],
            "choices": [
              "Défendre l’entrée du port",
              "Abriter un marché",
              "Stocker le vin",
              "Servir de gare"
            ],
            "interaction": "choice",
            "hint": "Observe sa position par rapport au chenal.",
            "hint2": "Sa position en fait un ouvrage de défense de l’entrée du port."
          }
        },
        "validationFocus": "Relever GNSS multi-téléphones, accès exact au point public, rayon et éventuelle impossibilité d’approcher la redoute.",
        "id": "pv-sentinelles-port-s03"
      },
      {
        "name": "Batterie de la Mauresque",
        "fact": "Le tracé officiel poursuit le sentier littoral du Fanal jusqu’à la batterie de la Mauresque avant de redescendre vers le cimetière.",
        "type": "text",
        "q": "Après le Fanal, quel repère défensif vient avant le cimetière sur le parcours officiel ?",
        "answers": [
          "batterie de la mauresque",
          "la mauresque",
          "mauresque"
        ],
        "hint": "Le nom contient « Mauresque ».",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/port-vendres-a-travers-lhistoire/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "text",
        "locationMode": "trail",
        "hint2": "Il s’agit de la batterie de la Mauresque.",
        "routeInstruction": "Reviens sur le sentier littoral balisé en jaune et suis-le jusqu’à la batterie de la Mauresque. Reste sur le chemin autorisé.",
        "audience": {
          "enfant": {
            "q": "Quel lieu vient maintenant : la batterie de la Mauresque ou l’Obélisque ?",
            "answers": [
              "batterie de la mauresque",
              "la mauresque",
              "mauresque"
            ],
            "interaction": "choice",
            "choices": [
              "Batterie de la Mauresque",
              "Gare",
              "Obélisque"
            ],
            "hint": "Le nom contient « Mauresque ».",
            "hint2": "C’est la batterie de la Mauresque."
          },
          "adulte": {
            "q": "Nomme le repère militaire qui précède le cimetière dans l’ordre de marche.",
            "answers": [
              "batterie de la mauresque",
              "la mauresque",
              "mauresque"
            ],
            "interaction": "text",
            "choices": [
              "Batterie de la Mauresque",
              "Obélisque",
              "Gare"
            ],
            "hint": "Le nom contient « Mauresque ».",
            "hint2": "C’est la batterie de la Mauresque."
          },
          "ado": {
            "q": "Après le Fanal, quel repère défensif vient avant le cimetière sur le parcours officiel ?",
            "answers": [
              "batterie de la mauresque",
              "la mauresque",
              "mauresque"
            ],
            "interaction": "text",
            "hint": "Le nom contient « Mauresque ».",
            "hint2": "Il s’agit de la batterie de la Mauresque."
          }
        },
        "validationFocus": "Vérifier le balisage, l’état du sentier, les protections et l’endroit précis où une confirmation terrain est sûre.",
        "id": "pv-sentinelles-port-s04"
      },
      {
        "name": "Le Dôme et la place royale",
        "fact": "L’ensemble architectural de la place royale associe notamment l’Obélisque à l’ancienne caserne du Fer à Cheval, dont le Dôme est l’élément central conservé.",
        "type": "multi",
        "q": "Sélectionne les deux éléments qui appartiennent au même ensemble architectural ici.",
        "answers": [
          "le dome + l obelisque"
        ],
        "hint": "Les deux sont visibles autour de la même place.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/site-culturel/lensemble-architectural-de-lobelisque-le-dome-ses-jardins/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Sélectionne Le Dôme et L’Obélisque.",
        "choices": [
          "Le Fort Saint-Elme",
          "L’Obélisque",
          "La Tour de la Massane",
          "Le Dôme"
        ],
        "multiAnswers": [
          "Le Dôme",
          "L’Obélisque"
        ],
        "routeInstruction": "Depuis le cimetière, suis l’avenue Jean Villa jusqu’au Dôme puis longe la place de l’Obélisque.",
        "audience": {
          "enfant": {
            "q": "Choisis les deux monuments qui vont ensemble sur cette place.",
            "choices": [
              "La Tour de la Massane",
              "Le Fort Saint-Elme",
              "Le Dôme",
              "L’Obélisque"
            ],
            "interaction": "multi",
            "answers": [
              "le dome + l obelisque"
            ],
            "hint": "Ils sont juste ici.",
            "hint2": "Le Dôme + L’Obélisque."
          },
          "adulte": {
            "q": "Sélectionne les deux éléments qui appartiennent au même ensemble architectural ici.",
            "choices": [
              "Le Fort Saint-Elme",
              "L’Obélisque",
              "Le Dôme",
              "La Tour de la Massane"
            ],
            "interaction": "multi",
            "answers": [
              "le dome + l obelisque"
            ],
            "hint": "Les deux sont visibles autour de la même place.",
            "hint2": "Sélectionne Le Dôme et L’Obélisque.",
            "multiAnswers": [
              "Le Dôme",
              "L’Obélisque"
            ]
          },
          "ado": {
            "q": "Sélectionne les deux éléments qui appartiennent au même ensemble architectural ici.",
            "answers": [
              "le dome + l obelisque"
            ],
            "choices": [
              "Le Fort Saint-Elme",
              "L’Obélisque",
              "Le Dôme",
              "La Tour de la Massane"
            ],
            "interaction": "multi",
            "hint": "Les deux sont visibles autour de la même place.",
            "hint2": "Sélectionne Le Dôme et L’Obélisque."
          }
        },
        "validationFocus": "Confirmer que les deux éléments peuvent être lus ensemble depuis une zone piétonne sûre.",
        "id": "pv-sentinelles-port-s05"
      },
      {
        "name": "Obélisque de Port-Vendres",
        "fact": "L’Obélisque, haut de 33 mètres selon l’Office de tourisme, est orné de quatre bas-reliefs en bronze et de quatre trophées allégoriques évoquant les continents connus à l’époque.",
        "type": "numeric",
        "q": "Combien de bas-reliefs en bronze ornent le socle de l’Obélisque ?",
        "answers": [
          "4",
          "quatre"
        ],
        "hint": "Fais le tour visuellement sans entrer dans une zone interdite.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/site-culturel/obelisque/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "numeric",
        "locationMode": "trail",
        "hint2": "Il y en a quatre.",
        "routeInstruction": "Reste sur la place publique et observe l’Obélisque depuis ses abords.",
        "audience": {
          "enfant": {
            "q": "Compte les grands bas-reliefs en bronze : combien y en a-t-il ?",
            "answers": [
              "4",
              "quatre"
            ],
            "interaction": "numeric",
            "hint": "Ils se répartissent autour du socle.",
            "hint2": "La réponse est 4."
          },
          "adulte": {
            "q": "Compte les bas-reliefs en bronze du socle sans utiliser l’indice.",
            "answers": [
              "4",
              "quatre"
            ],
            "interaction": "numeric",
            "hint": "Ils se répartissent autour du socle.",
            "hint2": "La réponse est 4."
          },
          "ado": {
            "q": "Combien de bas-reliefs en bronze ornent le socle de l’Obélisque ?",
            "answers": [
              "4",
              "quatre"
            ],
            "interaction": "numeric",
            "hint": "Fais le tour visuellement sans entrer dans une zone interdite.",
            "hint2": "Il y en a quatre."
          }
        },
        "validationFocus": "Vérifier qu’ils sont tous clairement observables sans franchir la grille et que les travaux éventuels ne gênent pas.",
        "id": "pv-sentinelles-port-s06"
      },
      {
        "name": "Place Castellane — fermeture de boucle",
        "fact": "Le circuit officiel quitte l’Obélisque par la rue Jules Pams, retrouve les quais, remonte à la place Castellane puis revient à la gare.",
        "type": "sequence",
        "q": "Reconstruis la fin de la boucle dans l’ordre.",
        "answers": [
          "obelisque > rue jules pams > quais > place castellane > gare"
        ],
        "hint": "Après l’Obélisque, la rue Jules Pams redescend vers les quais.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/port-vendres-a-travers-lhistoire/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Obélisque → Jules Pams → quais → Castellane → gare.",
        "choices": [
          "Rue Jules Pams",
          "Place Castellane",
          "Quais",
          "Gare",
          "Obélisque"
        ],
        "sequence": [
          "Obélisque",
          "Rue Jules Pams",
          "Quais",
          "Place Castellane",
          "Gare"
        ],
        "routeInstruction": "Depuis l’Obélisque, suis le tracé officiel par la rue Jules Pams puis les quais jusqu’à la place Castellane. Le retour vers la gare se fait après ce repère.",
        "audience": {
          "enfant": {
            "q": "Remets les cinq derniers lieux dans l’ordre pour rentrer à la gare.",
            "answers": [
              "obelisque > rue jules pams > quais > place castellane > gare"
            ],
            "interaction": "sequence",
            "choices": [
              "Obélisque",
              "Quais",
              "Gare",
              "Place Castellane",
              "Rue Jules Pams"
            ],
            "sequence": [
              "Obélisque",
              "Rue Jules Pams",
              "Quais",
              "Place Castellane",
              "Gare"
            ],
            "hint": "Après l’Obélisque, Jules Pams.",
            "hint2": "Obélisque → Jules Pams → quais → Castellane → gare."
          },
          "adulte": {
            "q": "Reconstruis la fin de la boucle dans l’ordre.",
            "answers": [
              "obelisque > rue jules pams > quais > place castellane > gare"
            ],
            "interaction": "sequence",
            "choices": [
              "Quais",
              "Gare",
              "Rue Jules Pams",
              "Place Castellane",
              "Obélisque"
            ],
            "sequence": [
              "Obélisque",
              "Rue Jules Pams",
              "Quais",
              "Place Castellane",
              "Gare"
            ],
            "hint": "Après l’Obélisque, la rue Jules Pams redescend vers les quais.",
            "hint2": "Obélisque → Jules Pams → quais → Castellane → gare."
          },
          "ado": {
            "q": "Reconstruis la fin de la boucle dans l’ordre.",
            "answers": [
              "obelisque > rue jules pams > quais > place castellane > gare"
            ],
            "choices": [
              "Quais",
              "Gare",
              "Rue Jules Pams",
              "Place Castellane",
              "Obélisque"
            ],
            "interaction": "sequence",
            "hint": "Après l’Obélisque, la rue Jules Pams redescend vers les quais.",
            "hint2": "Obélisque → Jules Pams → quais → Castellane → gare."
          }
        },
        "validationFocus": "Tester la traversée finale, les passages piétons et la cohérence du retour à la gare.",
        "id": "pv-sentinelles-port-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/port-vendres-a-travers-lhistoire/",
    "safety": "Boucle urbaine et littorale : prudence sur les quais, escaliers, traversées et portions de sentier. Suivre le balisage jaune. Ne jamais entrer dans une zone portuaire ou militaire fermée.",
    "offline": true,
    "territoryId": "portvendres",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 5.4,
      "distanceLabel": "5,4 km",
      "walkTime": "1 h 30",
      "gameTime": "≈ 2 h 30 – 3 h à tester",
      "ascentM": 124,
      "descentM": 124,
      "altMaxM": 35,
      "surface": "Quais, rues, escaliers et sentier littoral balisé",
      "accessibility": "Non qualifiée avant reconnaissance Explor’Action ; présence d’escaliers et de sentier.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/port-vendres-a-travers-lhistoire/",
      "note": "Métriques officielles : 5,4 km, +124 m / −124 m, 1 h 30, altitude max. 35 m. Les points de jeu et rayons GPS restent à reconnaître.",
      "playerDistance": "5,4 km",
      "playerAscent": "+124 m / −124 m",
      "playerWalk": "1 h 30 de marche officielle",
      "playerTerrain": "Ville, quais et sentier littoral",
      "playerNote": "Base documentaire officielle. Ne pas publier avant reconnaissance des passages, de la visibilité des ouvrages et des géofences.",
      "routeType": "Boucle",
      "officialBasis": "Port-Vendres – A travers l’histoire"
    },
    "teaser": "Des quais aux ouvrages défensifs, suis une boucle réelle et retrouve le rôle commun des sentinelles du port.",
    "briefing": "FAFA ouvre un registre imaginaire du port. Sur chaque page, un repère tient un rôle différent : transporter, protéger, signaler ou raconter. Du départ à la gare jusqu’aux places de la ville, retrouve les fonctions derrière les silhouettes des monuments. Le dernier feuillet expliquera ce qui permet à un port de vivre et de se défendre.",
    "objective": "Valider sept repères, débloquer trois cartes-indices et trouver le mot qui résume la fonction narrative du réseau.",
    "ending": "SENTINELLE. Le port n’est pas un décor figé : il est fait de passages, de protections, de signaux et de mémoires superposées.",
    "territoryFragment": "Signaux",
    "cardTerrain": "Quais • ville • sentier littoral",
    "cardTime": "≈ 2 h 30 – 3 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "5,4 km"
      ],
      [
        "↗",
        "+124 m / −124 m"
      ],
      [
        "⏱",
        "1 h 30 de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le registre s’ouvre",
        "text": "Le circuit part de la gare : le jeu adopte le même ordre que l’itinéraire pédestre officiel."
      },
      {
        "title": "Le port travaille",
        "text": "Le Miguel Caldentey rappelle que Port-Vendres est d’abord un port vivant, pas seulement un décor patrimonial."
      },
      {
        "title": "Garder l’entrée",
        "text": "Le Fanal place la défense au contact direct du chenal."
      },
      {
        "title": "Une ligne de protection",
        "text": "La Mauresque prolonge la lecture militaire du littoral."
      },
      {
        "title": "La ville se met en scène",
        "text": "Le Dôme et la place royale font passer la mission de la défense à l’architecture monumentale."
      },
      {
        "title": "Quatre faces",
        "text": "Les quatre bas-reliefs de l’Obélisque obligent à tourner autour du monument et à regarder réellement."
      },
      {
        "title": "La boucle se referme",
        "text": "Le retour par Jules Pams, les quais et Castellane relie les différentes strates rencontrées."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le registre de signaux est fictif. Les faits et métriques sont sourcés ; l’observabilité, les accès et les coordonnées sont à valider sur le terrain.",
    "finalPrompt": "Quel mot désigne, dans l’histoire du jeu, ce qui veille, guide ou protège un passage ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Un port en mouvement",
        "text": "Les quais parlent d’échanges et de navigation : le premier signal vient de la mer."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Veiller sur l’entrée",
        "text": "Fanal et Mauresque donnent au littoral une fonction de surveillance et de protection."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Lire les signaux",
        "text": "Du fort au monument, plusieurs repères donnent des informations à ceux qui savent les regarder."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel mot désigne, dans l’histoire du jeu, ce qui veille, guide ou protège un passage ?",
      "choices": [
        "Messager",
        "Sentinelle",
        "Navigateur"
      ],
      "answers": [
        "SENTINELLE"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel repère était destiné à protéger l’entrée du port ?",
        "choices": [
          "La redoute du Fanal",
          "Le Dôme",
          "La gare"
        ],
        "answers": [
          "La redoute du Fanal"
        ],
        "explanation": "La redoute du Fanal — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel mot désigne, dans l’histoire du jeu, ce qui veille, guide ou protège un passage ?",
        "choices": [
          "Messager",
          "Sentinelle",
          "Navigateur"
        ],
        "answers": [
          "SENTINELLE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux fiches du registre décrivent correctement le système de protection et le patrimoine du port ? Sélectionne les deux.",
        "choices": [
          "L’Obélisque est un phare",
          "Le Dôme et l’Obélisque appartiennent au même ensemble architectural",
          "Le Fanal participe à la défense de l’entrée du port",
          "Le Miguel Caldentey est un ouvrage défensif"
        ],
        "multiAnswers": [
          "Le Fanal participe à la défense de l’entrée du port",
          "Le Dôme et l’Obélisque appartiennent au même ensemble architectural"
        ],
        "explanation": "Le Fanal participe à la défense de l’entrée du port. Le Dôme et l’Obélisque appartiennent au même ensemble architectural."
      }
    }
  },
  {
    "id": "co-regards-collioure",
    "icon": "🎨",
    "title": "Les Regards de Collioure",
    "tag": "Fauvisme • Remparts • Point de vue",
    "duration": "1 h 02 de marche officielle • ≈ 2 h 15 – 3 h avec le jeu",
    "difficulty": "Facile",
    "story": "Un carnet fictif ne contient aucune couleur, seulement des points de vue. Pour comprendre ce manque, il faut lire Collioure avec les yeux du peintre, du défenseur et du marcheur.",
    "final": "REGARD",
    "steps": [
      {
        "name": "Château Royal — Boramar",
        "fact": "Le Château Royal occupe le centre de la baie de Collioure. L’Office de tourisme le présente comme un édifice surveillant la cité depuis le XIIIe siècle, devenu citadelle puis renforcé sous Vauban.",
        "type": "choice",
        "q": "En observant la baie depuis Boramar, où se place le Château Royal ?",
        "answers": [
          "au centre de la baie",
          "centre de la baie",
          "dans la baie"
        ],
        "hint": "Regarde la relation directe entre les remparts et la mer.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/site-culturel/chateau-royal-de-collioure/",
        "gpsConfidence": "verified-partner-work-coordinate-field-calibration-required",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "gps",
        "hint2": "Le château se dresse au centre de la baie.",
        "choices": [
          "Au sommet de la Madeloc",
          "Au centre de la baie",
          "Sur la plage du Racou",
          "Derrière la gare"
        ],
        "routeInstruction": "Départ plage du Boramar, au pied du Château Royal, comme sur la boucle officielle vers le Fort Saint-Elme.",
        "lat": 42.52583,
        "lng": 3.085149,
        "radius": 120,
        "coordinateSource": "https://www.outdooractive.com/fr/poi/pyrenees-mediterranee/chateau-royal-de-collioure/800254806/",
        "audience": {
          "enfant": {
            "q": "Où vois-tu le grand château : au milieu de la baie ou au sommet de la montagne ?",
            "answers": [
              "au centre de la baie",
              "centre de la baie",
              "dans la baie"
            ],
            "interaction": "choice",
            "choices": [
              "Derrière la gare",
              "Sur la plage du Racou",
              "Au centre de la baie",
              "Au sommet de la Madeloc"
            ],
            "hint": "Regarde la mer autour de lui.",
            "hint2": "Il est au centre de la baie."
          },
          "adulte": {
            "q": "Lis l’implantation du château dans le paysage et choisis sa position juste.",
            "answers": [
              "au centre de la baie",
              "centre de la baie",
              "dans la baie"
            ],
            "interaction": "text",
            "choices": [
              "Au centre de la baie",
              "Au sommet de la Madeloc",
              "Derrière la gare",
              "Sur la plage du Racou"
            ],
            "hint": "Regarde la mer autour de lui.",
            "hint2": "Il est au centre de la baie."
          },
          "ado": {
            "q": "En observant la baie depuis Boramar, où se place le Château Royal ?",
            "answers": [
              "au centre de la baie",
              "centre de la baie",
              "dans la baie"
            ],
            "choices": [
              "Au centre de la baie",
              "Sur la plage du Racou",
              "Au sommet de la Madeloc",
              "Derrière la gare"
            ],
            "interaction": "choice",
            "hint": "Regarde la relation directe entre les remparts et la mer.",
            "hint2": "Le château se dresse au centre de la baie."
          }
        },
        "validationFocus": "Calibrer le rayon sur Boramar sans imposer l’entrée payante du château.",
        "id": "co-regards-collioure-s01"
      },
      {
        "name": "Le Faubourg — regards fauves",
        "fact": "Les Chemins du Fauvisme s’appuient sur des reproductions d’œuvres réalisées par Henri Matisse et André Derain à Collioure pendant l’été 1905.",
        "type": "multi",
        "q": "Sélectionne les deux artistes au cœur du parcours fauve de 1905.",
        "answers": [
          "henri matisse + andre derain"
        ],
        "hint": "Deux noms seulement sont associés ici à l’été 1905.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Henri Matisse + André Derain.",
        "choices": [
          "Henri Matisse",
          "André Derain",
          "Aristide Maillol",
          "Pablo Picasso"
        ],
        "multiAnswers": [
          "Henri Matisse",
          "André Derain"
        ],
        "routeInstruction": "Longe le château vers le quartier du Faubourg. Utilise les reproductions du Chemin du Fauvisme comme repères visuels lorsqu’elles sont présentes.",
        "audience": {
          "enfant": {
            "q": "Choisis les deux peintres de l’été 1905 à Collioure.",
            "choices": [
              "Pablo Picasso",
              "Aristide Maillol",
              "Henri Matisse",
              "André Derain"
            ],
            "interaction": "multi",
            "answers": [
              "henri matisse + andre derain"
            ],
            "hint": "Matisse est l’un des deux.",
            "hint2": "Matisse + Derain."
          },
          "adulte": {
            "q": "Sélectionne les deux artistes au cœur du parcours fauve de 1905.",
            "choices": [
              "André Derain",
              "Henri Matisse",
              "Pablo Picasso",
              "Aristide Maillol"
            ],
            "interaction": "multi",
            "answers": [
              "henri matisse + andre derain"
            ],
            "hint": "Deux noms seulement sont associés ici à l’été 1905.",
            "hint2": "Henri Matisse + André Derain.",
            "multiAnswers": [
              "Henri Matisse",
              "André Derain"
            ]
          },
          "ado": {
            "q": "Sélectionne les deux artistes au cœur du parcours fauve de 1905.",
            "answers": [
              "henri matisse + andre derain"
            ],
            "choices": [
              "André Derain",
              "Henri Matisse",
              "Pablo Picasso",
              "Aristide Maillol"
            ],
            "interaction": "multi",
            "hint": "Deux noms seulement sont associés ici à l’été 1905.",
            "hint2": "Henri Matisse + André Derain."
          }
        },
        "validationFocus": "Vérifier quels panneaux sont encore présents, visibles et lisibles sans gêner la circulation.",
        "id": "co-regards-collioure-s02"
      },
      {
        "name": "Panneau « Le Faubourg »",
        "fact": "La documentation de l’Office de tourisme identifie « Le Faubourg » comme le panneau n°2 des Chemins du Fauvisme.",
        "type": "numeric",
        "q": "Quel numéro porte le panneau « Le Faubourg » sur le parcours documenté ?",
        "answers": [
          "2",
          "deux"
        ],
        "hint": "Cherche le numéro associé au titre du panneau.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "numeric",
        "locationMode": "trail",
        "hint2": "C’est le panneau 2.",
        "routeInstruction": "Dans le Faubourg, repère la reproduction intitulée « Le Faubourg » si elle est présente. Ne bloque pas le passage dans les ruelles.",
        "audience": {
          "enfant": {
            "q": "Cherche le petit numéro du panneau « Le Faubourg ». Quel est-il ?",
            "answers": [
              "2",
              "deux"
            ],
            "interaction": "numeric",
            "hint": "Le nombre est très petit.",
            "hint2": "La réponse est 2."
          },
          "adulte": {
            "q": "Observe le repère du Chemin du Fauvisme et relève son numéro.",
            "answers": [
              "2",
              "deux"
            ],
            "interaction": "numeric",
            "hint": "Le nombre est très petit.",
            "hint2": "La réponse est 2."
          },
          "ado": {
            "q": "Quel numéro porte le panneau « Le Faubourg » sur le parcours documenté ?",
            "answers": [
              "2",
              "deux"
            ],
            "interaction": "numeric",
            "hint": "Cherche le numéro associé au titre du panneau.",
            "hint2": "C’est le panneau 2."
          }
        },
        "validationFocus": "Observation à confirmer impérativement sur place : numérotation, emplacement et lisibilité peuvent évoluer.",
        "id": "co-regards-collioure-s03"
      },
      {
        "name": "Du musée au moulin",
        "fact": "La boucle officielle quitte le Faubourg vers le Musée d’Art Moderne et le Cellier des Dominicains, monte au moulin puis poursuit vers le Fort Saint-Elme.",
        "type": "sequence",
        "q": "Remets les quatre repères dans l’ordre de montée.",
        "answers": [
          "musee d art moderne > cellier des dominicains > moulin > fort saint elme"
        ],
        "hint": "Le musée vient avant le moulin.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-entre-le-chateau-royal-et-le-fort-st-elme/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Musée → Cellier → Moulin → Fort Saint-Elme.",
        "choices": [
          "Moulin",
          "Musée d’Art Moderne",
          "Cellier des Dominicains",
          "Fort Saint-Elme"
        ],
        "sequence": [
          "Musée d’Art Moderne",
          "Cellier des Dominicains",
          "Moulin",
          "Fort Saint-Elme"
        ],
        "routeInstruction": "Après le Faubourg, suis l’itinéraire officiel vers le musée, le Cellier des Dominicains puis le moulin.",
        "audience": {
          "enfant": {
            "q": "Touche les lieux dans l’ordre pour monter vers le fort.",
            "answers": [
              "musee d art moderne > cellier des dominicains > moulin > fort saint elme"
            ],
            "interaction": "sequence",
            "choices": [
              "Moulin",
              "Cellier des Dominicains",
              "Fort Saint-Elme",
              "Musée d’Art Moderne"
            ],
            "sequence": [
              "Musée d’Art Moderne",
              "Cellier des Dominicains",
              "Moulin",
              "Fort Saint-Elme"
            ],
            "hint": "Commence par le musée.",
            "hint2": "Musée → Cellier → Moulin → Fort."
          },
          "adulte": {
            "q": "Remets les quatre repères dans l’ordre de montée.",
            "answers": [
              "musee d art moderne > cellier des dominicains > moulin > fort saint elme"
            ],
            "interaction": "sequence",
            "choices": [
              "Cellier des Dominicains",
              "Moulin",
              "Musée d’Art Moderne",
              "Fort Saint-Elme"
            ],
            "sequence": [
              "Musée d’Art Moderne",
              "Cellier des Dominicains",
              "Moulin",
              "Fort Saint-Elme"
            ],
            "hint": "Le musée vient avant le moulin.",
            "hint2": "Musée → Cellier → Moulin → Fort Saint-Elme."
          },
          "ado": {
            "q": "Remets les quatre repères dans l’ordre de montée.",
            "answers": [
              "musee d art moderne > cellier des dominicains > moulin > fort saint elme"
            ],
            "choices": [
              "Cellier des Dominicains",
              "Moulin",
              "Musée d’Art Moderne",
              "Fort Saint-Elme"
            ],
            "interaction": "sequence",
            "hint": "Le musée vient avant le moulin.",
            "hint2": "Musée → Cellier → Moulin → Fort Saint-Elme."
          }
        },
        "validationFocus": "Vérifier les traversées, escaliers/pentes et points où l’écran doit être rangé.",
        "id": "co-regards-collioure-s04"
      },
      {
        "name": "Moulin de Collioure",
        "fact": "Le moulin est un jalon de la boucle pédestre officielle entre le musée et le Fort Saint-Elme.",
        "type": "choice",
        "q": "Depuis ce jalon, quel ouvrage défensif constitue l’objectif de la montée officielle ?",
        "answers": [
          "fort saint elme",
          "fort saint-elme",
          "saint elme"
        ],
        "hint": "Il domine à la fois Collioure et Port-Vendres.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-entre-le-chateau-royal-et-le-fort-st-elme/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le Fort Saint-Elme.",
        "choices": [
          "Château de Valmy",
          "Fort Fanal",
          "Tour de la Massane",
          "Fort Saint-Elme"
        ],
        "routeInstruction": "Au moulin, repère la direction du Fort Saint-Elme et poursuis uniquement par le chemin autorisé.",
        "audience": {
          "enfant": {
            "q": "Quel fort dois-tu rejoindre après le moulin ?",
            "answers": [
              "fort saint elme",
              "fort saint-elme",
              "saint elme"
            ],
            "interaction": "choice",
            "choices": [
              "Château de Valmy",
              "Fort Fanal",
              "Fort Saint-Elme",
              "Tour de la Massane"
            ],
            "hint": "Son nom commence par Saint…",
            "hint2": "Fort Saint-Elme."
          },
          "adulte": {
            "q": "Identifie l’ouvrage qui ferme la montée de cette boucle.",
            "answers": [
              "fort saint elme",
              "fort saint-elme",
              "saint elme"
            ],
            "interaction": "text",
            "choices": [
              "Fort Saint-Elme",
              "Château de Valmy",
              "Fort Fanal",
              "Tour de la Massane"
            ],
            "hint": "Son nom commence par Saint…",
            "hint2": "Fort Saint-Elme."
          },
          "ado": {
            "q": "Depuis ce jalon, quel ouvrage défensif constitue l’objectif de la montée officielle ?",
            "answers": [
              "fort saint elme",
              "fort saint-elme",
              "saint elme"
            ],
            "choices": [
              "Château de Valmy",
              "Tour de la Massane",
              "Fort Fanal",
              "Fort Saint-Elme"
            ],
            "interaction": "choice",
            "hint": "Il domine à la fois Collioure et Port-Vendres.",
            "hint2": "Le Fort Saint-Elme."
          }
        },
        "validationFocus": "Tester la lisibilité des directions et la sécurité sur la montée.",
        "id": "co-regards-collioure-s05"
      },
      {
        "name": "Fort Saint-Elme — extérieur",
        "fact": "Le Fort Saint-Elme est actuellement fermé à la visite et visible seulement de l’extérieur. L’Office de tourisme indique qu’au XVIe siècle, sous Charles Quint, un fort en étoile à six branches est construit autour d’une tour plus ancienne.",
        "type": "numeric",
        "q": "Combien de branches compte l’étoile décrite pour le fort du XVIe siècle ?",
        "answers": [
          "6",
          "six"
        ],
        "hint": "La source parle d’une étoile.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/site-culturel/fort-saint-elme/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur uniquement. Le Fort Saint-Elme est indiqué fermé pour travaux par l’Office de tourisme au 09/09/2026.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "numeric",
        "locationMode": "trail",
        "hint2": "Six branches.",
        "routeInstruction": "Reste à l’extérieur du Fort Saint-Elme et respecte toute fermeture de chemin ou de site.",
        "audience": {
          "enfant": {
            "q": "Le fort est décrit comme une étoile à combien de branches ?",
            "answers": [
              "6",
              "six"
            ],
            "interaction": "numeric",
            "hint": "C’est plus de cinq.",
            "hint2": "La réponse est 6."
          },
          "adulte": {
            "q": "Donne le nombre de branches de l’architecture en étoile attribuée au XVIe siècle.",
            "answers": [
              "6",
              "six"
            ],
            "interaction": "numeric",
            "hint": "C’est plus de cinq.",
            "hint2": "La réponse est 6."
          },
          "ado": {
            "q": "Combien de branches compte l’étoile décrite pour le fort du XVIe siècle ?",
            "answers": [
              "6",
              "six"
            ],
            "interaction": "numeric",
            "hint": "La source parle d’une étoile.",
            "hint2": "Six branches."
          }
        },
        "validationFocus": "Vérifier la situation des travaux et que le point d’arrêt extérieur demeure légal et sûr.",
        "id": "co-regards-collioure-s06"
      },
      {
        "name": "Retour vers Boramar",
        "fact": "La boucle officielle repart par le chemin du Coll de Mala Cara, rejoint la carrer de Saint-Elme, redescend au centre puis au bord de mer avant de revenir à Boramar.",
        "type": "sequence",
        "q": "Remets la descente finale dans l’ordre.",
        "answers": [
          "coll de mala cara > carrer de saint elme > centre de collioure > bord de mer > boramar"
        ],
        "hint": "Le Coll de Mala Cara lance le retour.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-entre-le-chateau-royal-et-le-fort-st-elme/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Mala Cara → carrer Saint-Elme → centre → bord de mer → Boramar.",
        "choices": [
          "Centre de Collioure",
          "Bord de mer",
          "Coll de Mala Cara",
          "Carrer de Saint-Elme",
          "Boramar"
        ],
        "sequence": [
          "Coll de Mala Cara",
          "Carrer de Saint-Elme",
          "Centre de Collioure",
          "Bord de mer",
          "Boramar"
        ],
        "routeInstruction": "Pour le retour, suis le chemin du Coll de Mala Cara puis les rues indiquées par la boucle officielle jusqu’à Boramar.",
        "audience": {
          "enfant": {
            "q": "Remets les cinq repères dans l’ordre pour revenir à la mer.",
            "answers": [
              "coll de mala cara > carrer de saint elme > centre de collioure > bord de mer > boramar"
            ],
            "interaction": "sequence",
            "choices": [
              "Centre de Collioure",
              "Coll de Mala Cara",
              "Boramar",
              "Carrer de Saint-Elme",
              "Bord de mer"
            ],
            "sequence": [
              "Coll de Mala Cara",
              "Carrer de Saint-Elme",
              "Centre de Collioure",
              "Bord de mer",
              "Boramar"
            ],
            "hint": "Commence par le Coll de Mala Cara.",
            "hint2": "Mala Cara → Saint-Elme → centre → mer → Boramar."
          },
          "adulte": {
            "q": "Remets la descente finale dans l’ordre.",
            "answers": [
              "coll de mala cara > carrer de saint elme > centre de collioure > bord de mer > boramar"
            ],
            "interaction": "sequence",
            "choices": [
              "Bord de mer",
              "Coll de Mala Cara",
              "Boramar",
              "Carrer de Saint-Elme",
              "Centre de Collioure"
            ],
            "sequence": [
              "Coll de Mala Cara",
              "Carrer de Saint-Elme",
              "Centre de Collioure",
              "Bord de mer",
              "Boramar"
            ],
            "hint": "Le Coll de Mala Cara lance le retour.",
            "hint2": "Mala Cara → carrer Saint-Elme → centre → bord de mer → Boramar."
          },
          "ado": {
            "q": "Remets la descente finale dans l’ordre.",
            "answers": [
              "coll de mala cara > carrer de saint elme > centre de collioure > bord de mer > boramar"
            ],
            "choices": [
              "Bord de mer",
              "Coll de Mala Cara",
              "Boramar",
              "Carrer de Saint-Elme",
              "Centre de Collioure"
            ],
            "interaction": "sequence",
            "hint": "Le Coll de Mala Cara lance le retour.",
            "hint2": "Mala Cara → carrer Saint-Elme → centre → bord de mer → Boramar."
          }
        },
        "validationFocus": "Reconnaître la descente complète, les croisements et les passages partagés avec les véhicules.",
        "id": "co-regards-collioure-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-entre-le-chateau-royal-et-le-fort-st-elme/",
    "safety": "Boucle urbaine avec montée vers le Fort Saint-Elme. Eau, chaussures adaptées et prudence dans les ruelles, escaliers et croisements. Le fort est actuellement annoncé fermé à la visite : rester à l’extérieur.",
    "offline": true,
    "territoryId": "collioure",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 4.1,
      "distanceLabel": "4,1 km",
      "walkTime": "1 h 02",
      "gameTime": "≈ 2 h 15 – 3 h à tester",
      "ascentM": 163,
      "descentM": 166,
      "altMaxM": 145,
      "surface": "Ruelles, promenade littorale, montée sur chemins et voirie locale",
      "accessibility": "Non qualifiée avant reconnaissance ; pente et cheminement vers le fort.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-entre-le-chateau-royal-et-le-fort-st-elme/",
      "note": "Métriques officielles actuelles : 4,1 km, +163 m / −166 m, 1 h 02, altitude max. 145 m.",
      "playerDistance": "4,1 km",
      "playerAscent": "+163 m / −166 m",
      "playerWalk": "1 h 02 de marche officielle",
      "playerTerrain": "Ville, ruelles et montée au Fort Saint-Elme",
      "playerNote": "Le Chemin du Fauvisme est utilisé comme contenu patrimonial, pas comme métrique de cette boucle. La page OTI du Fauvisme affiche une distance manifestement erronée ; la métrique 0,5 km n’est conservée qu’en recherche via le partenaire vérifié.",
      "routeType": "Boucle",
      "officialBasis": "Entre le Château Royal et le Fort Saint-Elme"
    },
    "teaser": "De Boramar au Fort Saint-Elme, change de point de vue : peinture, fortification et relief racontent une même baie.",
    "briefing": "FAFA a glissé trois cadres vides dans son carnet : celui d’un peintre, celui d’un défenseur et celui d’un marcheur. La baie est la même, mais chacun y voit autre chose. Suis les repères du village puis de la montée pour remplir ces trois cadres, avant de retrouver la mer. Les ouvrages fermés s’observent uniquement de l’extérieur.",
    "objective": "Valider sept repères, relier trois manières de regarder Collioure et retrouver le mot de synthèse.",
    "ending": "REGARD. Collioure change selon l’endroit d’où on la lit : le peintre transforme la couleur, le fort contrôle l’horizon et le marcheur relie les deux.",
    "territoryFragment": "Regards",
    "cardTerrain": "Ruelles • montée • panorama",
    "cardTime": "≈ 2 h 15 – 3 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "4,1 km"
      ],
      [
        "↗",
        "+163 m / −166 m"
      ],
      [
        "⏱",
        "1 h 02 de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Un château dans la baie",
        "text": "Le premier indice n’est pas une date : c’est la manière dont les remparts occupent l’espace maritime."
      },
      {
        "title": "Deux peintres, un été",
        "text": "Matisse et Derain font du paysage de 1905 une expérience de couleur."
      },
      {
        "title": "Le panneau devient repère",
        "text": "Le Chemin du Fauvisme transforme la ville en galerie à ciel ouvert."
      },
      {
        "title": "Monter change la lecture",
        "text": "Musée, cellier, moulin puis fort : l’itinéraire fait progressivement prendre de la hauteur."
      },
      {
        "title": "La silhouette du fort",
        "text": "Depuis le moulin, la défense devient un objectif de marche."
      },
      {
        "title": "Une étoile au-dessus des baies",
        "text": "Saint-Elme relie géométrie militaire et panorama, sans exiger d’entrer dans le site fermé."
      },
      {
        "title": "Revenir avec un autre œil",
        "text": "Le retour vers Boramar traverse les mêmes paysages, mais la mission a changé la manière de les lire."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le carnet sans couleurs est fictif. Les faits et métriques sont sourcés. Les panneaux, accès et observations doivent être vérifiés sur place.",
    "finalPrompt": "Quel mot relie le peintre, le défenseur et le randonneur lorsqu’ils lisent le même paysage ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Le peintre",
        "text": "Le paysage n’est pas seulement vu : il est interprété."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Le défenseur",
        "text": "Prendre de la hauteur transforme la baie en espace à surveiller."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Le marcheur",
        "text": "En revenant vers la mer, tu reconnais les mêmes lieux sous un autre angle."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel mot relie le peintre, le défenseur et le randonneur lorsqu’ils lisent le même paysage ?",
      "choices": [
        "Souvenir",
        "Mouvement",
        "Regard"
      ],
      "answers": [
        "REGARD"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Où as-tu retrouvé le regard des peintres sur le village ?",
        "choices": [
          "Le Fort Saint-Elme",
          "Le Faubourg",
          "Le moulin"
        ],
        "answers": [
          "Le Faubourg"
        ],
        "explanation": "Le Faubourg — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel mot relie le peintre, le défenseur et le randonneur lorsqu’ils lisent le même paysage ?",
        "choices": [
          "Souvenir",
          "Mouvement",
          "Regard"
        ],
        "answers": [
          "REGARD"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux lectures remplissent les cadres du peintre et du défenseur ? Sélectionne les deux.",
        "choices": [
          "Le moulin appartient au système des panneaux du Fauvisme",
          "Les reproductions fauves offrent une lecture artistique du village",
          "Le Fort Saint-Elme permet une lecture défensive du relief depuis l’extérieur",
          "La boucle commence au sommet du Fort Saint-Elme"
        ],
        "multiAnswers": [
          "Les reproductions fauves offrent une lecture artistique du village",
          "Le Fort Saint-Elme permet une lecture défensive du relief depuis l’extérieur"
        ],
        "explanation": "Les reproductions fauves offrent une lecture artistique du village. Le Fort Saint-Elme permet une lecture défensive du relief depuis l’extérieur."
      }
    }
  },
  {
    "id": "ar-fil-argeles",
    "icon": "🧭",
    "title": "Le Fil d’Argelès",
    "tag": "Village • Mémoire • Littoral • Racou",
    "duration": "2 h de marche officielle • ≈ 3 h 15 – 4 h avec le jeu",
    "difficulty": "Facile",
    "story": "Un fil fictif relie les différents visages d’Argelès. Il ne faut pas le chercher au sol : il apparaît chaque fois que le paysage change.",
    "final": "LIAISON",
    "steps": [
      {
        "name": "Valmy — départ de la boucle",
        "fact": "La balade officielle « Autour d’Argelès-sur-Mer » part du secteur de Valmy, descend vers le village puis rejoint la mer avant de revenir par le Racou et les vignes.",
        "type": "choice",
        "q": "Quel est le premier grand changement de paysage annoncé par l’itinéraire ?",
        "answers": [
          "du relief vers le village",
          "vers le village",
          "valmy vers le village",
          "Du secteur de Valmy vers le village"
        ],
        "hint": "Le circuit descend d’abord vers le cœur ancien.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Valmy → village.",
        "choices": [
          "Du secteur de Valmy vers le village",
          "Du village vers la Tour Madeloc",
          "Du port vers Paulilles",
          "De la plage vers Banyuls"
        ],
        "routeInstruction": "Depuis le parking de départ officiel, descends vers le camping Les Mimosas puis suis le PR® ARG8 vers le village.",
        "audience": {
          "enfant": {
            "q": "Où va la boucle après Valmy : vers le village ou vers Banyuls ?",
            "answers": [
              "du relief vers le village",
              "vers le village",
              "valmy vers le village",
              "Du secteur de Valmy vers le village"
            ],
            "interaction": "choice",
            "choices": [
              "Du port vers Paulilles",
              "Du village vers la Tour Madeloc",
              "De la plage vers Banyuls",
              "Du secteur de Valmy vers le village"
            ],
            "hint": "Elle descend.",
            "hint2": "Elle descend vers le village."
          },
          "adulte": {
            "q": "Identifie la première transition géographique du tracé officiel.",
            "answers": [
              "du relief vers le village",
              "vers le village",
              "valmy vers le village",
              "Du secteur de Valmy vers le village"
            ],
            "interaction": "text",
            "choices": [
              "Du secteur de Valmy vers le village",
              "Du village vers la Tour Madeloc",
              "Du port vers Paulilles",
              "De la plage vers Banyuls"
            ],
            "hint": "Elle descend.",
            "hint2": "Elle descend vers le village."
          },
          "ado": {
            "q": "Quel est le premier grand changement de paysage annoncé par l’itinéraire ?",
            "answers": [
              "du relief vers le village",
              "vers le village",
              "valmy vers le village",
              "Du secteur de Valmy vers le village"
            ],
            "choices": [
              "Du port vers Paulilles",
              "Du secteur de Valmy vers le village",
              "De la plage vers Banyuls",
              "Du village vers la Tour Madeloc"
            ],
            "interaction": "choice",
            "hint": "Le circuit descend d’abord vers le cœur ancien.",
            "hint2": "Valmy → village."
          }
        },
        "validationFocus": "Identifier précisément le parking de départ utilisé par la fiche officielle et contrôler l’accès.",
        "id": "ar-fil-argeles-s01"
      },
      {
        "name": "Casa de l’Albera",
        "fact": "La Casa de l’Albera est une maison traditionnelle consacrée au territoire d’Argelès et du massif de l’Albera : histoire, culture, patrimoine et savoir-faire.",
        "type": "choice",
        "q": "Quel territoire la Casa aide-t-elle à comprendre ?",
        "answers": [
          "argeles et le massif de l albera",
          "argeles et le massif des alberes",
          "massif de l albera",
          "les alberes"
        ],
        "hint": "Son nom contient déjà une partie de la réponse.",
        "token": "",
        "source": "https://www.argeles-sur-mer.com/cap-catalan/les-activites-culturelles/casa-de-l-albera/",
        "gpsConfidence": "municipal-coordinate-field-calibration-required",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "gps",
        "hint2": "Argelès et le massif de l’Albera.",
        "choices": [
          "Le Canigou uniquement",
          "Argelès et le massif de l’Albera",
          "La Camargue",
          "Le port de Marseille"
        ],
        "routeInstruction": "Entre dans le village par le porche Palmarole et rejoins la place des Castellans. L’énigme se fait depuis l’espace public ; la visite intérieure reste facultative.",
        "lat": 42.546895564,
        "lng": 3.021851778,
        "radius": 110,
        "coordinateSource": "https://www.ville-argelessurmer.fr/casa-de-l-albera-maison-du-patrimoine",
        "audience": {
          "enfant": {
            "q": "La Casa raconte surtout quel lieu : Argelès et les Albères ou Paris ?",
            "answers": [
              "argeles et le massif de l albera",
              "argeles et le massif des alberes",
              "massif de l albera",
              "les alberes"
            ],
            "interaction": "choice",
            "choices": [
              "Le Canigou uniquement",
              "Le port de Marseille",
              "La Camargue",
              "Argelès et le massif de l’Albera"
            ],
            "hint": "Lis son nom.",
            "hint2": "Argelès + le massif de l’Albera."
          },
          "adulte": {
            "q": "Identifie l’échelle territoriale présentée par la Casa de l’Albera.",
            "answers": [
              "argeles et le massif de l albera",
              "argeles et le massif des alberes",
              "massif de l albera",
              "les alberes"
            ],
            "interaction": "text",
            "choices": [
              "Argelès et le massif de l’Albera",
              "La Camargue",
              "Le Canigou uniquement",
              "Le port de Marseille"
            ],
            "hint": "Lis son nom.",
            "hint2": "Argelès + le massif de l’Albera."
          },
          "ado": {
            "q": "Quel territoire la Casa aide-t-elle à comprendre ?",
            "answers": [
              "argeles et le massif de l albera",
              "argeles et le massif des alberes",
              "massif de l albera",
              "les alberes"
            ],
            "choices": [
              "Argelès et le massif de l’Albera",
              "Le port de Marseille",
              "Le Canigou uniquement",
              "La Camargue"
            ],
            "interaction": "choice",
            "hint": "Son nom contient déjà une partie de la réponse.",
            "hint2": "Argelès et le massif de l’Albera."
          }
        },
        "validationFocus": "Calibrer la géofence sur la place publique sans rendre l’entrée payante nécessaire.",
        "id": "ar-fil-argeles-s02"
      },
      {
        "name": "Du village à la Massane",
        "fact": "Depuis la Casa de l’Albera, le tracé officiel emprunte les ruelles de Majorque et de la Concorde, descend la rue de la République puis atteint les berges de la Massane.",
        "type": "sequence",
        "q": "Remets la sortie du village dans l’ordre.",
        "answers": [
          "place des castellans > ruelles majorque concorde > rue de la republique > riviere la massane"
        ],
        "hint": "La rivière vient en dernier.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Castellans → ruelles → République → Massane.",
        "choices": [
          "Ruelles Majorque / Concorde",
          "Place des Castellans",
          "Rue de la République",
          "Rivière la Massane"
        ],
        "sequence": [
          "Place des Castellans",
          "Ruelles Majorque / Concorde",
          "Rue de la République",
          "Rivière la Massane"
        ],
        "routeInstruction": "Suis les ruelles Majorque et Concorde puis la rue de la République vers la Massane.",
        "audience": {
          "enfant": {
            "q": "Remets les quatre repères dans l’ordre jusqu’à la rivière.",
            "answers": [
              "place des castellans > ruelles majorque concorde > rue de la republique > riviere la massane"
            ],
            "interaction": "sequence",
            "choices": [
              "Rivière la Massane",
              "Rue de la République",
              "Ruelles Majorque / Concorde",
              "Place des Castellans"
            ],
            "sequence": [
              "Place des Castellans",
              "Ruelles Majorque / Concorde",
              "Rue de la République",
              "Rivière la Massane"
            ],
            "hint": "Commence place des Castellans.",
            "hint2": "Castellans → ruelles → République → Massane."
          },
          "adulte": {
            "q": "Remets la sortie du village dans l’ordre.",
            "answers": [
              "place des castellans > ruelles majorque concorde > rue de la republique > riviere la massane"
            ],
            "interaction": "sequence",
            "choices": [
              "Ruelles Majorque / Concorde",
              "Place des Castellans",
              "Rue de la République",
              "Rivière la Massane"
            ],
            "sequence": [
              "Place des Castellans",
              "Ruelles Majorque / Concorde",
              "Rue de la République",
              "Rivière la Massane"
            ],
            "hint": "La rivière vient en dernier.",
            "hint2": "Castellans → ruelles → République → Massane."
          },
          "ado": {
            "q": "Remets la sortie du village dans l’ordre.",
            "answers": [
              "place des castellans > ruelles majorque concorde > rue de la republique > riviere la massane"
            ],
            "choices": [
              "Ruelles Majorque / Concorde",
              "Place des Castellans",
              "Rue de la République",
              "Rivière la Massane"
            ],
            "interaction": "sequence",
            "hint": "La rivière vient en dernier.",
            "hint2": "Castellans → ruelles → République → Massane."
          }
        },
        "validationFocus": "Reconnaître les traversées et les portions où l’usage du téléphone doit être déconseillé.",
        "id": "ar-fil-argeles-s03"
      },
      {
        "name": "Promenade Argelès Photo Nature",
        "fact": "Sur la promenade du front de mer, la fiche officielle signale l’exposition Argelès Photo Nature, composée d’environ une centaine de photographies en très grand format et visible saisonnièrement.",
        "type": "choice",
        "q": "Quel support accompagne la promenade et sert ici de repère ?",
        "answers": [
          "photographies grand format",
          "photos grand format",
          "photographies",
          "photos",
          "Des photographies grand format"
        ],
        "hint": "Regarde la promenade plutôt que la mer.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Exposition Photo Nature signalée d’avril à octobre sur la fiche de randonnée ; prévoir une énigme de remplacement hors saison.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Ce sont des photographies grand format.",
        "choices": [
          "Des bornes romaines",
          "Des photographies grand format",
          "Des canons",
          "Des statues de marbre"
        ],
        "routeInstruction": "Après la route de la mer, rejoins le front de mer et prends à droite sur la promenade végétalisée.",
        "audience": {
          "enfant": {
            "q": "Qu’est-ce qui est exposé le long de la promenade : de grandes photos ou des canons ?",
            "answers": [
              "photographies grand format",
              "photos grand format",
              "photographies",
              "photos",
              "Des photographies grand format"
            ],
            "interaction": "choice",
            "choices": [
              "Des statues de marbre",
              "Des bornes romaines",
              "Des canons",
              "Des photographies grand format"
            ],
            "hint": "C’est une exposition.",
            "hint2": "Des photographies grand format."
          },
          "adulte": {
            "q": "Identifie le dispositif culturel qui accompagne le front de mer.",
            "answers": [
              "photographies grand format",
              "photos grand format",
              "photographies",
              "photos",
              "Des photographies grand format"
            ],
            "interaction": "text",
            "choices": [
              "Des photographies grand format",
              "Des statues de marbre",
              "Des bornes romaines",
              "Des canons"
            ],
            "hint": "C’est une exposition.",
            "hint2": "Des photographies grand format."
          },
          "ado": {
            "q": "Quel support accompagne la promenade et sert ici de repère ?",
            "answers": [
              "photographies grand format",
              "photos grand format",
              "photographies",
              "photos",
              "Des photographies grand format"
            ],
            "choices": [
              "Des canons",
              "Des photographies grand format",
              "Des bornes romaines",
              "Des statues de marbre"
            ],
            "interaction": "choice",
            "hint": "Regarde la promenade plutôt que la mer.",
            "hint2": "Ce sont des photographies grand format."
          }
        },
        "validationFocus": "Créer une variante hors saison et vérifier la programmation 2026/2027 avant publication.",
        "id": "ar-fil-argeles-s04"
      },
      {
        "name": "Passerelle et port",
        "fact": "Le tracé officiel franchit une passerelle depuis le front de mer, rejoint le port de plaisance puis suit les quais vers le sentier littoral.",
        "type": "choice",
        "q": "Après la promenade, quel espace vient immédiatement avant le Racou dans la logique de la boucle ?",
        "answers": [
          "le port",
          "port de plaisance",
          "les quais",
          "Le port de plaisance"
        ],
        "hint": "Tu franchis une passerelle pour le rejoindre.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le port de plaisance.",
        "choices": [
          "Le port de plaisance",
          "La Tour de la Massane",
          "Saint-André",
          "Paulilles"
        ],
        "routeInstruction": "Franchis la passerelle, longe les quais puis passe la zone technique en restant dans les espaces autorisés.",
        "audience": {
          "enfant": {
            "q": "Choisis les DEUX repères du trajet qui permettent de passer de la promenade au Racou.",
            "answers": [
              "le port",
              "port de plaisance",
              "les quais",
              "Le port de plaisance"
            ],
            "interaction": "multi",
            "choices": [
              "Passerelle",
              "Port de plaisance",
              "Fort Saint-Elme",
              "Linteau roman"
            ],
            "hint": "Le premier franchit l’eau.",
            "hint2": "Le second accueille les bateaux.",
            "multiAnswers": [
              "Passerelle",
              "Port de plaisance"
            ]
          },
          "adulte": {
            "q": "Identifie le maillon qui relie le front de mer au Racou.",
            "answers": [
              "le port",
              "port de plaisance",
              "les quais",
              "Le port de plaisance"
            ],
            "interaction": "text",
            "choices": [
              "Le port de plaisance",
              "La Tour de la Massane",
              "Saint-André",
              "Paulilles"
            ],
            "hint": "Il y a des quais.",
            "hint2": "Le port de plaisance."
          },
          "ado": {
            "q": "Après la promenade, quel espace vient immédiatement avant le Racou dans la logique de la boucle ?",
            "answers": [
              "le port",
              "port de plaisance",
              "les quais",
              "Le port de plaisance"
            ],
            "choices": [
              "Le port de plaisance",
              "La Tour de la Massane",
              "Saint-André",
              "Paulilles"
            ],
            "interaction": "choice",
            "hint": "Tu franchis une passerelle pour le rejoindre.",
            "hint2": "Le port de plaisance."
          }
        },
        "validationFocus": "Contrôler la cohabitation piétons/vélos, la zone technique et les éventuelles déviations.",
        "id": "ar-fil-argeles-s05"
      },
      {
        "name": "Le Racou",
        "fact": "Le nom « Racou » signifie « le recoin » en catalan. Le quartier se situe à la charnière entre la plage de sable et le début de la côte rocheuse.",
        "type": "text",
        "q": "Que signifie « Racou » en catalan ?",
        "answers": [
          "le recoin",
          "recoin"
        ],
        "hint": "C’est un petit espace à l’écart.",
        "token": "",
        "source": "https://www.argeles-sur-mer.com/cap-mediteranee/le-racou/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "text",
        "locationMode": "trail",
        "hint2": "Le recoin.",
        "routeInstruction": "Après la zone portuaire, rejoins le parking du Racou puis le secteur du hameau en restant sur l’itinéraire officiel.",
        "audience": {
          "enfant": {
            "q": "Le mot « Racou » veut dire quoi : « le recoin » ou « la montagne » ?",
            "answers": [
              "le recoin",
              "recoin"
            ],
            "interaction": "choice",
            "choices": [
              "Le recoin",
              "La montagne",
              "Le phare"
            ],
            "hint": "Pense à un endroit niché.",
            "hint2": "Le recoin."
          },
          "adulte": {
            "q": "Retrouve le sens catalan du nom du quartier.",
            "answers": [
              "le recoin",
              "recoin"
            ],
            "interaction": "text",
            "choices": [
              "Le recoin",
              "La montagne",
              "Le phare"
            ],
            "hint": "Pense à un endroit niché.",
            "hint2": "Le recoin."
          },
          "ado": {
            "q": "Que signifie « Racou » en catalan ?",
            "answers": [
              "le recoin",
              "recoin"
            ],
            "interaction": "text",
            "hint": "C’est un petit espace à l’écart.",
            "hint2": "Le recoin."
          }
        },
        "validationFocus": "Choisir un point d’arrêt qui respecte les riverains et ne bloque pas les ruelles.",
        "id": "ar-fil-argeles-s06"
      },
      {
        "name": "Retour par les vignes",
        "fact": "Depuis le Racou, la boucle officielle utilise une voie cyclable protégée, traverse prudemment la RD114, rejoint le chemin du Priou puis le secteur du Mas Côme et les vignes avant le retour.",
        "type": "sequence",
        "q": "Remets les cinq repères du retour dans l’ordre.",
        "answers": [
          "voie cyclable protegee > traversee rd114 > chemin du priou > vignes du mas come > parking de depart"
        ],
        "hint": "La traversée de la RD114 précède le chemin du Priou.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Voie cyclable → RD114 → Priou → vignes → parking.",
        "choices": [
          "Voie cyclable protégée",
          "Traversée prudente de la RD114",
          "Vignes du Mas Côme",
          "Chemin du Priou",
          "Parking de départ"
        ],
        "sequence": [
          "Voie cyclable protégée",
          "Traversée prudente de la RD114",
          "Chemin du Priou",
          "Vignes du Mas Côme",
          "Parking de départ"
        ],
        "routeInstruction": "Respecte strictement la traversée de la RD114 puis suis le chemin du Priou et le retour par les vignes tel que décrit par la fiche officielle.",
        "audience": {
          "enfant": {
            "q": "Remets les repères dans l’ordre pour revenir au départ.",
            "answers": [
              "voie cyclable protegee > traversee rd114 > chemin du priou > vignes du mas come > parking de depart"
            ],
            "interaction": "sequence",
            "choices": [
              "Chemin du Priou",
              "Parking de départ",
              "Voie cyclable protégée",
              "Vignes du Mas Côme",
              "Traversée prudente de la RD114"
            ],
            "sequence": [
              "Voie cyclable protégée",
              "Traversée prudente de la RD114",
              "Chemin du Priou",
              "Vignes du Mas Côme",
              "Parking de départ"
            ],
            "hint": "La RD114 vient avant le Priou.",
            "hint2": "Voie cyclable → RD114 → Priou → vignes → parking."
          },
          "adulte": {
            "q": "Remets les cinq repères du retour dans l’ordre.",
            "answers": [
              "voie cyclable protegee > traversee rd114 > chemin du priou > vignes du mas come > parking de depart"
            ],
            "interaction": "sequence",
            "choices": [
              "Voie cyclable protégée",
              "Traversée prudente de la RD114",
              "Chemin du Priou",
              "Parking de départ",
              "Vignes du Mas Côme"
            ],
            "sequence": [
              "Voie cyclable protégée",
              "Traversée prudente de la RD114",
              "Chemin du Priou",
              "Vignes du Mas Côme",
              "Parking de départ"
            ],
            "hint": "La traversée de la RD114 précède le chemin du Priou.",
            "hint2": "Voie cyclable → RD114 → Priou → vignes → parking."
          },
          "ado": {
            "q": "Remets les cinq repères du retour dans l’ordre.",
            "answers": [
              "voie cyclable protegee > traversee rd114 > chemin du priou > vignes du mas come > parking de depart"
            ],
            "choices": [
              "Voie cyclable protégée",
              "Traversée prudente de la RD114",
              "Chemin du Priou",
              "Parking de départ",
              "Vignes du Mas Côme"
            ],
            "interaction": "sequence",
            "hint": "La traversée de la RD114 précède le chemin du Priou.",
            "hint2": "Voie cyclable → RD114 → Priou → vignes → parking."
          }
        },
        "validationFocus": "Point critique sécurité : reconnaissance de la RD114, visibilité, trafic, cheminement ferroviaire et toute déviation 2026.",
        "id": "ar-fil-argeles-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
    "safety": "Boucle longue malgré le faible dénivelé. Eau, protection solaire et chaussures confortables. Prudence aux traversées, aux zones partagées et en particulier à la RD114. Respecter toute modification du sentier littoral ou du dispositif incendie.",
    "offline": true,
    "territoryId": "argeles",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 10.5,
      "distanceLabel": "10,5 km",
      "walkTime": "2 h",
      "gameTime": "≈ 3 h 15 – 4 h à tester",
      "ascentM": 105,
      "descentM": 105,
      "altMaxM": 59,
      "surface": "Village, berges, promenade littorale, quais, voie protégée, chemin de terre et vignes",
      "accessibility": "Non qualifiée avant reconnaissance ; longueur 10,5 km et plusieurs changements de surface/traversées.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-autour-dargeles-sur-mer/",
      "note": "Métriques officielles : 10,5 km, +105 m / −105 m, 2 h, altitude max. 59 m.",
      "playerDistance": "10,5 km",
      "playerAscent": "+105 m / −105 m",
      "playerWalk": "2 h de marche officielle",
      "playerTerrain": "Village, plage, port, Racou et vignes",
      "playerNote": "La fiche officielle inclut des traversées et une exposition saisonnière. La reconnaissance terrain doit produire des variantes et un contrôle de sécurité précis.",
      "routeType": "Boucle",
      "officialBasis": "Autour d’Argelès-sur-Mer"
    },
    "teaser": "Du vieux village au Racou, suis une vraie boucle qui change sans cesse de paysage et retrouve ce qui relie tous ces visages.",
    "briefing": "Sur la carte de FAFA, la ville et la plage paraissent séparées. Il te confie le soin de tracer le fil qui les relie. Depuis Valmy, découvre comment les ruelles, la rivière, le port, le Racou et les vignes composent un seul territoire. Chaque découverte ajoute un nœud à ce fil ; les lieux de mémoire se découvrent avec respect.",
    "objective": "Traverser sept changements de paysage, débloquer trois cartes-indices et nommer ce qui relie les différents Argelès.",
    "ending": "LIAISON. Argelès n’est pas coupé entre village et plage : rivière, port, Racou, mémoire et vignes composent un territoire continu.",
    "territoryFragment": "Fil",
    "cardTerrain": "Ville • littoral • chemin • vignes",
    "cardTime": "≈ 3 h 15 – 4 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "10,5 km"
      ],
      [
        "↗",
        "+105 m / −105 m"
      ],
      [
        "⏱",
        "2 h de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Quitter le relief",
        "text": "Le parcours commence au pied des Albères avant de se glisser dans le village."
      },
      {
        "title": "Comprendre le territoire",
        "text": "La Casa de l’Albera replace Argelès dans un massif, une histoire et des savoir-faire."
      },
      {
        "title": "La rivière comme couture",
        "text": "La Massane devient une ligne naturelle entre les quartiers traversés."
      },
      {
        "title": "Un musée sans murs",
        "text": "Photo Nature transforme temporairement la promenade en exposition à ciel ouvert."
      },
      {
        "title": "Le port fait la jonction",
        "text": "La passerelle et les quais conduisent du front de mer vers la côte rocheuse."
      },
      {
        "title": "Le recoin",
        "text": "Le Racou marque physiquement la transition entre sable et premiers reliefs rocheux."
      },
      {
        "title": "Retour par la terre",
        "text": "Le chemin du Priou et les vignes referment la boucle en ramenant le littoral vers le pied des Albères."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le « fil » est un dispositif narratif fictif. Les faits, la route et les métriques sont sourcés ; les traversées, points d’arrêt et énigmes restent à reconnaître.",
    "finalPrompt": "Quel mot décrit le mieux ce qui relie village, rivière, mer, Racou et vignes dans cette aventure ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Deux directions",
        "text": "Le parcours commence côté Albères mais vise la Méditerranée."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Des passages",
        "text": "Ruelles, rivière, passerelle et port assurent la continuité du trajet."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — La boucle",
        "text": "Les vignes ramènent vers le départ : les paysages différents appartiennent au même territoire."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel mot décrit le mieux ce qui relie village, rivière, mer, Racou et vignes dans cette aventure ?",
      "choices": [
        "Liaison",
        "Contraste",
        "Frontière"
      ],
      "answers": [
        "LIAISON"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel nom catalan signifie « le recoin » ?",
        "choices": [
          "La Massane",
          "Le Racou",
          "Valmy"
        ],
        "answers": [
          "Le Racou"
        ],
        "explanation": "Le Racou — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel mot décrit le mieux ce qui relie village, rivière, mer, Racou et vignes dans cette aventure ?",
        "choices": [
          "Liaison",
          "Contraste",
          "Frontière"
        ],
        "answers": [
          "LIAISON"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux liens permettent de raccorder le village et le littoral dans le carnet ? Sélectionne les deux.",
        "choices": [
          "La passerelle relie le front de mer au secteur du port",
          "La Casa de l’Albera permet de lire le territoire et ses traditions",
          "Le parcours ne quitte jamais le front de mer",
          "Le Racou est le nom de la maison traditionnelle du village"
        ],
        "multiAnswers": [
          "La Casa de l’Albera permet de lire le territoire et ses traditions",
          "La passerelle relie le front de mer au secteur du port"
        ],
        "explanation": "La Casa de l’Albera permet de lire le territoire et ses traditions. La passerelle relie le front de mer au secteur du port."
      }
    }
  },
  {
    "id": "sa-sceau-pierres",
    "icon": "☀️",
    "title": "Le Sceau des Pierres",
    "tag": "Art roman • Architecture • Lecture du bâti",
    "duration": "Boucle à mesurer • cible ≈ 1 h – 1 h 30 avec le jeu",
    "difficulty": "Facile",
    "story": "Une fiche de relevé architectural fictive a perdu sa légende. Pour la reconstruire, il faut regarder la façade, les murs et les traces de l’ancienne abbaye comme un archéologue du quotidien.",
    "final": "PIERRE",
    "steps": [
      {
        "name": "Allée de la Liberté — point de départ",
        "fact": "La Maison de l’Art Roman, ouverte en 2003, est un centre d’interprétation consacré à l’ancien monastère bénédictin médiéval de Saint-André. Elle se trouve à côté de la mairie et de l’église.",
        "type": "choice",
        "q": "La Maison de l’Art Roman aide à comprendre quel ensemble disparu ou transformé ?",
        "answers": [
          "ancien monastere benedictin",
          "monastere benedictin",
          "ancien monastère bénédictin",
          "L’ancien monastère bénédictin"
        ],
        "hint": "Le cœur du village s’est développé autour de lui.",
        "token": "",
        "source": "https://tourismesaintandre.wixsite.com/artroman/utile",
        "gpsConfidence": "official-benchmark-start-coordinate-not-exploraction-field-calibrated",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "gps",
        "hint2": "L’ancien monastère bénédictin.",
        "choices": [
          "L’ancien monastère bénédictin",
          "Un port militaire",
          "Une mine de fer",
          "Une usine de dynamite"
        ],
        "routeInstruction": "Rendez-vous allée de la Liberté, dans le secteur mairie / Maison de l’Art Roman / église. Le point exact doit être calibré en reconnaissance.",
        "lat": 42.5523,
        "lng": 2.9715,
        "radius": 100,
        "coordinateSource": "https://baludik.fr/parcours/2971-menace-sur-saint-andre/",
        "audience": {
          "enfant": {
            "q": "La Maison parle surtout de quoi : l’ancien monastère ou d’un port ?",
            "answers": [
              "ancien monastere benedictin",
              "monastere benedictin",
              "ancien monastère bénédictin",
              "L’ancien monastère bénédictin"
            ],
            "interaction": "choice",
            "choices": [
              "Une mine de fer",
              "L’ancien monastère bénédictin",
              "Un port militaire",
              "Une usine de dynamite"
            ],
            "hint": "Pense aux moines.",
            "hint2": "L’ancien monastère bénédictin."
          },
          "adulte": {
            "q": "Identifie l’ensemble historique que la Maison de l’Art Roman interprète.",
            "answers": [
              "ancien monastere benedictin",
              "monastere benedictin",
              "ancien monastère bénédictin",
              "L’ancien monastère bénédictin"
            ],
            "interaction": "text",
            "choices": [
              "L’ancien monastère bénédictin",
              "Une usine de dynamite",
              "Un port militaire",
              "Une mine de fer"
            ],
            "hint": "Pense aux moines.",
            "hint2": "L’ancien monastère bénédictin."
          },
          "ado": {
            "q": "La Maison de l’Art Roman aide à comprendre quel ensemble disparu ou transformé ?",
            "answers": [
              "ancien monastere benedictin",
              "monastere benedictin",
              "ancien monastère bénédictin",
              "L’ancien monastère bénédictin"
            ],
            "choices": [
              "Une mine de fer",
              "Une usine de dynamite",
              "Un port militaire",
              "L’ancien monastère bénédictin"
            ],
            "interaction": "choice",
            "hint": "Le cœur du village s’est développé autour de lui.",
            "hint2": "L’ancien monastère bénédictin."
          }
        },
        "validationFocus": "Le point GPS vient du départ du parcours officiel Baludik, pas d’un relevé Explor’Action ; recalibrage obligatoire.",
        "id": "sa-sceau-pierres-s01"
      },
      {
        "name": "Façade de l’église romane",
        "fact": "La façade conserve notamment un linteau sculpté en marbre et une fenêtre au cadre de marbre richement sculpté, éléments signalés par les sources patrimoniales locales.",
        "type": "multi",
        "q": "Sélectionne les deux éléments sculptés qui appartiennent réellement à cette façade.",
        "answers": [
          "linteau sculpte en marbre + fenetre au cadre de marbre sculpte"
        ],
        "hint": "Les deux réponses sont en pierre et sur la façade.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/explorer_la_destination_pyrenees_mediterranee/entrez-dans-lhistoire/route-de-lart-roman/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Le linteau + la fenêtre encadrée de marbre.",
        "choices": [
          "Une grue portuaire",
          "La fenêtre au cadre de marbre sculpté",
          "Un phare",
          "Le linteau sculpté en marbre"
        ],
        "multiAnswers": [
          "Le linteau sculpté en marbre",
          "La fenêtre au cadre de marbre sculpté"
        ],
        "routeInstruction": "Place-toi dans l’espace public face à la façade. N’entre pas dans l’église pour résoudre cette étape.",
        "audience": {
          "enfant": {
            "q": "Choisis les deux éléments en pierre sculptée que tu vois sur la façade.",
            "choices": [
              "Le linteau sculpté en marbre",
              "La fenêtre au cadre de marbre sculpté",
              "Une grue portuaire",
              "Un phare"
            ],
            "interaction": "multi",
            "answers": [
              "linteau sculpte en marbre + fenetre au cadre de marbre sculpte"
            ],
            "hint": "Ils sont tous les deux en marbre.",
            "hint2": "Le linteau et la fenêtre."
          },
          "adulte": {
            "q": "Sélectionne les deux éléments sculptés qui appartiennent réellement à cette façade.",
            "choices": [
              "Une grue portuaire",
              "Un phare",
              "Le linteau sculpté en marbre",
              "La fenêtre au cadre de marbre sculpté"
            ],
            "interaction": "multi",
            "answers": [
              "linteau sculpte en marbre + fenetre au cadre de marbre sculpte"
            ],
            "hint": "Les deux réponses sont en pierre et sur la façade.",
            "hint2": "Le linteau + la fenêtre encadrée de marbre.",
            "multiAnswers": [
              "Le linteau sculpté en marbre",
              "La fenêtre au cadre de marbre sculpté"
            ]
          },
          "ado": {
            "q": "Sélectionne les deux éléments sculptés qui appartiennent réellement à cette façade.",
            "answers": [
              "linteau sculpte en marbre + fenetre au cadre de marbre sculpte"
            ],
            "choices": [
              "Une grue portuaire",
              "Un phare",
              "Le linteau sculpté en marbre",
              "La fenêtre au cadre de marbre sculpté"
            ],
            "interaction": "multi",
            "hint": "Les deux réponses sont en pierre et sur la façade.",
            "hint2": "Le linteau + la fenêtre encadrée de marbre."
          }
        },
        "validationFocus": "Vérifier depuis quelle position les deux éléments sont lisibles et si une signalétique aide sans exiger l’entrée.",
        "id": "sa-sceau-pierres-s02",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Le linteau de marbre",
        "fact": "Le linteau sculpté est daté du XIe siècle par la commune et l’Office de tourisme, qui le rapproche de celui de Saint-Génis-des-Fontaines.",
        "type": "choice",
        "q": "À quel siècle appartient le linteau indiqué par les sources locales ?",
        "answers": [
          "11",
          "xi",
          "xie",
          "xieme",
          "onzieme",
          "onzième",
          "XIe siècle"
        ],
        "hint": "Il appartient au premier âge de l’art roman local.",
        "token": "",
        "source": "https://www.saint-andre66.fr/decouvertes/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "XIe siècle.",
        "choices": [
          "XVe siècle",
          "XXe siècle",
          "XVIIIe siècle",
          "XIe siècle"
        ],
        "routeInstruction": "Observe le linteau depuis l’extérieur. La réponse doit être vérifiable grâce au cartel ou au support local retenu lors du playtest.",
        "audience": {
          "enfant": {
            "q": "Le linteau date surtout de quel siècle : XIe ou XXe ?",
            "answers": [
              "11",
              "xi",
              "xie",
              "xieme",
              "onzieme",
              "onzième",
              "XIe siècle"
            ],
            "interaction": "choice",
            "choices": [
              "XVIIIe siècle",
              "XXe siècle",
              "XVe siècle",
              "XIe siècle"
            ],
            "hint": "Il a près de mille ans.",
            "hint2": "XIe siècle."
          },
          "adulte": {
            "q": "Situe le linteau dans la chronologie de l’art roman local.",
            "answers": [
              "11",
              "xi",
              "xie",
              "xieme",
              "onzieme",
              "onzième",
              "XIe siècle"
            ],
            "interaction": "text",
            "choices": [
              "XIe siècle",
              "XVe siècle",
              "XVIIIe siècle",
              "XXe siècle"
            ],
            "hint": "Il a près de mille ans.",
            "hint2": "XIe siècle."
          },
          "ado": {
            "q": "À quel siècle appartient le linteau indiqué par les sources locales ?",
            "answers": [
              "11",
              "xi",
              "xie",
              "xieme",
              "onzieme",
              "onzième",
              "XIe siècle"
            ],
            "choices": [
              "XXe siècle",
              "XIe siècle",
              "XVIIIe siècle",
              "XVe siècle"
            ],
            "interaction": "choice",
            "hint": "Il appartient au premier âge de l’art roman local.",
            "hint2": "XIe siècle."
          }
        },
        "validationFocus": "Énigme documentaire à ne conserver que si le siècle est lisible sur un support accessible sur place.",
        "id": "sa-sceau-pierres-s03",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Maçonnerie préromane — lecture du mur",
        "fact": "La mairie décrit sur une bonne hauteur des murs une maçonnerie préromane faite de gros galets de rivière disposés en arête de poisson, avec du mortier de chaux.",
        "type": "choice",
        "q": "Quel motif de pose dois-tu chercher dans les galets du mur ?",
        "answers": [
          "arete de poisson",
          "arête de poisson"
        ],
        "hint": "Le motif porte le nom d’une partie d’un poisson.",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Arête de poisson.",
        "choices": [
          "Damier noir et blanc",
          "Cercles concentriques",
          "Briques verticales",
          "Arête de poisson"
        ],
        "routeInstruction": "Fais le tour extérieur uniquement par les cheminements publics et cherche une zone où la maçonnerie décrite est visible.",
        "audience": {
          "enfant": {
            "q": "Quel dessin font certains galets : une arête de poisson ou des cercles ?",
            "answers": [
              "arete de poisson",
              "arête de poisson"
            ],
            "interaction": "choice",
            "choices": [
              "Damier noir et blanc",
              "Briques verticales",
              "Arête de poisson",
              "Cercles concentriques"
            ],
            "hint": "Pense au squelette d’un poisson.",
            "hint2": "Arête de poisson."
          },
          "adulte": {
            "q": "Identifie le mode de pose caractéristique décrit pour les murs préromans.",
            "answers": [
              "arete de poisson",
              "arête de poisson"
            ],
            "interaction": "text",
            "choices": [
              "Arête de poisson",
              "Damier noir et blanc",
              "Cercles concentriques",
              "Briques verticales"
            ],
            "hint": "Pense au squelette d’un poisson.",
            "hint2": "Arête de poisson."
          },
          "ado": {
            "q": "Quel motif de pose dois-tu chercher dans les galets du mur ?",
            "answers": [
              "arete de poisson",
              "arête de poisson"
            ],
            "choices": [
              "Damier noir et blanc",
              "Arête de poisson",
              "Briques verticales",
              "Cercles concentriques"
            ],
            "interaction": "choice",
            "hint": "Le motif porte le nom d’une partie d’un poisson.",
            "hint2": "Arête de poisson."
          }
        },
        "validationFocus": "Étape terrain prioritaire : confirmer l’endroit exact où le motif est réellement observable sans ambiguïté.",
        "id": "sa-sceau-pierres-s04",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Trois temps de l’abbaye",
        "fact": "Les sources locales placent l’origine du monastère au IXe siècle, une modernisation importante de l’église au XIe siècle et une consécration en 1121. Les sources divergent sur l’année précise de fondation (820 ou 823), donc le jeu retient volontairement le siècle.",
        "type": "sequence",
        "q": "Remets ces trois moments dans l’ordre chronologique.",
        "answers": [
          "fondation du monastere au ixe siecle > modernisation romane autour du xie siecle > consecration de l eglise en 1121"
        ],
        "hint": "Commence par l’origine du monastère.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "documented-work-coordinate",
        "access": "Extérieur / espace public ou observation depuis l’espace public.",
        "season": "Toute l’année, sous réserve des conditions locales et des éventuelles fermetures.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "IXe → XIe → 1121.",
        "choices": [
          "Modernisation romane autour du XIe siècle",
          "Fondation du monastère au IXe siècle",
          "Consécration de l’église en 1121"
        ],
        "sequence": [
          "Fondation du monastère au IXe siècle",
          "Modernisation romane autour du XIe siècle",
          "Consécration de l’église en 1121"
        ],
        "routeInstruction": "Utilise les informations patrimoniales du secteur mairie / église / Maison de l’Art Roman ; ne cherche pas un point privé.",
        "audience": {
          "enfant": {
            "q": "Mets d’abord la fondation, puis les travaux romans, puis la consécration.",
            "answers": [
              "fondation du monastere au ixe siecle > modernisation romane autour du xie siecle > consecration de l eglise en 1121"
            ],
            "interaction": "sequence",
            "choices": [
              "Modernisation romane autour du XIe siècle",
              "Fondation du monastère au IXe siècle",
              "Consécration de l’église en 1121"
            ],
            "sequence": [
              "Fondation du monastère au IXe siècle",
              "Modernisation romane autour du XIe siècle",
              "Consécration de l’église en 1121"
            ],
            "hint": "Le IXe siècle vient en premier.",
            "hint2": "IXe → XIe → 1121."
          },
          "adulte": {
            "q": "Remets ces trois moments dans l’ordre chronologique.",
            "answers": [
              "fondation du monastere au ixe siecle > modernisation romane autour du xie siecle > consecration de l eglise en 1121"
            ],
            "interaction": "sequence",
            "choices": [
              "Modernisation romane autour du XIe siècle",
              "Fondation du monastère au IXe siècle",
              "Consécration de l’église en 1121"
            ],
            "sequence": [
              "Fondation du monastère au IXe siècle",
              "Modernisation romane autour du XIe siècle",
              "Consécration de l’église en 1121"
            ],
            "hint": "Commence par l’origine du monastère.",
            "hint2": "IXe → XIe → 1121."
          },
          "ado": {
            "q": "Remets ces trois moments dans l’ordre chronologique.",
            "answers": [
              "fondation du monastere au ixe siecle > modernisation romane autour du xie siecle > consecration de l eglise en 1121"
            ],
            "choices": [
              "Modernisation romane autour du XIe siècle",
              "Fondation du monastère au IXe siècle",
              "Consécration de l’église en 1121"
            ],
            "interaction": "sequence",
            "hint": "Commence par l’origine du monastère.",
            "hint2": "IXe → XIe → 1121."
          }
        },
        "validationFocus": "Faire relire la formulation par le service patrimoine en raison de la divergence 820/823.",
        "id": "sa-sceau-pierres-s05"
      },
      {
        "name": "Maison de l’Art Roman — synthèse",
        "fact": "Le centre d’interprétation expose des reproductions de sculptures de l’ancienne abbatiale et de pièces déplacées, dont des chapiteaux du XIIe siècle de l’ancien cloître.",
        "type": "text",
        "q": "Quel matériau commun relie le linteau, les sculptures et les galets que tu viens d’observer ?",
        "answers": [
          "pierre",
          "la pierre"
        ],
        "hint": "Marbre et galets appartiennent à la même grande famille de matière.",
        "token": "",
        "source": "https://tourismesaintandre.wixsite.com/artroman/utile",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public extérieur ; entrée à la Maison facultative et soumise aux horaires d’ouverture.",
        "season": "Parcours extérieur possible toute l’année sous réserve locale ; Maison de l’Art Roman ouverte selon calendrier saisonnier officiel.",
        "photoBonus": false,
        "expertBonus": "Observe le lieu réel et vérifie le repère avant de répondre.",
        "interaction": "text",
        "locationMode": "trail",
        "hint2": "La pierre.",
        "routeInstruction": "Reviens vers la Maison de l’Art Roman pour fermer la micro-boucle. L’entrée reste facultative et dépend des horaires.",
        "audience": {
          "enfant": {
            "q": "Marbre + galets : quel grand mot les rassemble ?",
            "answers": [
              "pierre",
              "la pierre"
            ],
            "interaction": "text",
            "hint": "Le marbre en est une variété.",
            "hint2": "PIERRE."
          },
          "adulte": {
            "q": "Trouve la matière commune qui sert de fil conducteur à l’ensemble de l’aventure.",
            "answers": [
              "pierre",
              "la pierre"
            ],
            "interaction": "text",
            "hint": "Le marbre en est une variété.",
            "hint2": "PIERRE."
          },
          "ado": {
            "q": "Quel matériau commun relie le linteau, les sculptures et les galets que tu viens d’observer ?",
            "answers": [
              "pierre",
              "la pierre"
            ],
            "interaction": "text",
            "hint": "Marbre et galets appartiennent à la même grande famille de matière.",
            "hint2": "La pierre."
          }
        },
        "validationFocus": "Mesurer la boucle complète et vérifier qu’elle peut se terminer sans dépendre de l’ouverture du musée.",
        "id": "sa-sceau-pierres-s06",
        "lat": 42.5523889,
        "lng": 2.9715,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.saint-andre66.fr/eglise-romane/",
    "safety": "Micro-parcours urbain à reconnaître. Rester sur les espaces publics autour de la mairie et de l’église. L’entrée dans l’église ou la Maison de l’Art Roman ne doit jamais être nécessaire pour terminer la mission.",
    "offline": true,
    "territoryId": "standre",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": null,
      "distanceLabel": "À mesurer en reconnaissance",
      "walkTime": "À mesurer lors de la reconnaissance Explor’Action",
      "gameTime": "Cible ≈ 1 h – 1 h 30 à tester",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "surface": "Rues et espaces publics du cœur historique",
      "accessibility": "À qualifier sur place. La Maison de l’Art Roman possède des dispositifs d’accessibilité, mais la mission extérieure doit être auditée indépendamment.",
      "metricsStatus": "field-required-no-invented-metric",
      "source": "https://www.saint-andre66.fr/eglise-romane/",
      "note": "Aucune distance/D+ Explor’Action n’est publiée à ce stade. Le parcours Baludik officiel local fait environ 1,06 km et 1 h 30, mais il ne sert que de benchmark : notre boucle originale doit être mesurée.",
      "playerDistance": "À mesurer",
      "playerAscent": "À mesurer",
      "playerWalk": "À mesurer",
      "playerTerrain": "Cœur historique urbain",
      "playerNote": "Benchmark externe ≈ 1,06 km pour un jeu local, non repris comme métrique Explor’Action. Mesure GNSS/podomètre et reconnaissance obligatoires.",
      "routeType": "Micro-boucle à construire",
      "officialBasis": "Patrimoine du cœur roman + benchmark de longueur, pas de tracé copié"
    },
    "teaser": "Pas de monstres ni de scénario copié : ici, la pierre elle-même devient l’interface du jeu.",
    "briefing": "FAFA a dessiné trois empreintes dans son carnet : une sculpture, un motif de galets et une page de chronologie. Il manque le sens de ces traces. Autour de l’ancienne abbatiale, lis les matériaux et les formes avant de découvrir comment le centre d’interprétation transmet cette histoire. Aucun lieu fermé ne doit empêcher l’enquête.",
    "objective": "Valider six lectures du bâti, débloquer trois cartes-indices et retrouver la matière qui relie tout l’édifice.",
    "ending": "PIERRE. Marbre sculpté, galets en arête de poisson, blocs remployés : l’histoire du lieu se lit directement dans sa matière.",
    "territoryFragment": "Pierre",
    "cardTerrain": "Cœur historique • extérieur",
    "cardTime": "≈ 1 h – 1 h 30 cible",
    "playerMetrics": [
      [
        "🥾",
        "Distance à mesurer"
      ],
      [
        "↗",
        "D+ à mesurer"
      ],
      [
        "⏱",
        "Cible 1 h – 1 h 30"
      ]
    ],
    "storyBeats": [
      {
        "title": "Un centre pour comprendre",
        "text": "La Maison de l’Art Roman donne le contexte de l’ancien monastère sans obliger le joueur à entrer."
      },
      {
        "title": "Lire la façade",
        "text": "Le linteau et l’encadrement de fenêtre montrent que la sculpture fait partie de l’architecture."
      },
      {
        "title": "Le temps dans le marbre",
        "text": "Le XIe siècle replace le linteau dans les premiers développements de la sculpture romane locale."
      },
      {
        "title": "Le mur parle",
        "text": "Les galets disposés en arête de poisson transforment la maçonnerie elle-même en indice de construction."
      },
      {
        "title": "Ne pas forcer une date",
        "text": "Les sources locales ne donnent pas toutes la même année de fondation : l’aventure retient le IXe siècle et documente l’incertitude."
      },
      {
        "title": "La matière rassemble tout",
        "text": "Le dernier mot ne vient pas d’une légende : il est sous les yeux depuis le début."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "La fiche de relevé perdue est fictive. Les informations architecturales sont sourcées. La distance, le dénivelé, l’accessibilité et l’observabilité restent à mesurer et valider.",
    "finalPrompt": "Marbre, galets et blocs : quel mot unique relie les matériaux observés pendant toute l’aventure ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Sculptée",
        "text": "Le fil conducteur est une matière que l’on peut tailler et sculpter."
      },
      {
        "unlockAt": 4,
        "title": "Carte 2 — Assemblée",
        "text": "Cette même famille de matière forme aussi les murs, sous forme de galets et de blocs."
      },
      {
        "unlockAt": 6,
        "title": "Carte 3 — Sous tes yeux",
        "text": "Le mot final n’est pas une date ni un personnage : c’est la matière du monument."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel élément sculpté as-tu étudié sur la façade ?",
        "choices": [
          "Un trophée en bronze",
          "Un phare",
          "Le linteau de marbre"
        ],
        "answers": [
          "Le linteau de marbre"
        ],
        "explanation": "Le linteau de marbre — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Marbre, galets et blocs : quel mot unique relie les matériaux observés pendant toute l’aventure ?",
        "answers": [
          "PIERRE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux traces complètent la lecture des matériaux et leur transmission ? Sélectionne les deux.",
        "choices": [
          "Le centre d’interprétation et l’abbatiale sont le même bâtiment",
          "Le linteau est présenté comme une sculpture contemporaine",
          "Les reproductions de la Maison de l’Art Roman complètent la lecture de l’église",
          "Les galets disposés en arête de poisson témoignent d’une maçonnerie ancienne"
        ],
        "multiAnswers": [
          "Les galets disposés en arête de poisson témoignent d’une maçonnerie ancienne",
          "Les reproductions de la Maison de l’Art Roman complètent la lecture de l’église"
        ],
        "explanation": "Les galets disposés en arête de poisson témoignent d’une maçonnerie ancienne. Les reproductions de la Maison de l’Art Roman complètent la lecture de l’église."
      }
    }
  },
  {
    "id": "pv-cap-signaux",
    "icon": "🌊",
    "title": "Le Cap des Signaux",
    "tag": "Cap Béar • Littoral • Paulilles",
    "duration": "4 h de marche officielle • ≈ 5 h 30 – 6 h 30 avec le jeu",
    "difficulty": "Intermédiaire",
    "story": "Un carnet de veille maritime fictif ne comporte plus que sept marques. Pour les comprendre, il faut suivre le cap, lire les changements de relief et retrouver comment le littoral guide ou protège ceux qui le parcourent.",
    "final": "HORIZON",
    "steps": [
      {
        "name": "La Jetée — le premier signal",
        "fact": "La boucle officielle quitte le port par la Jetée et suit le balisage du sentier littoral avant de monter vers le Fort Béar.",
        "type": "sequence",
        "q": "Remets les trois premiers repères dans l’ordre de départ.",
        "answers": [
          "Port > Jetée > Fort Béar"
        ],
        "hint": "Le port vient avant la Jetée.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Port → Jetée → Fort Béar.",
        "routeInstruction": "Depuis l’Office de tourisme, contourne le port vers la Jetée puis suis le balisage littoral.",
        "audience": {
          "enfant": {
            "q": "En famille : Remets les trois premiers repères dans l’ordre de départ.",
            "answers": [
              "Port > Jetée > Fort Béar"
            ],
            "interaction": "sequence",
            "hint": "Le port vient avant la Jetée.",
            "hint2": "Port → Jetée → Fort Béar.",
            "choices": [
              "Port",
              "Fort Béar",
              "Jetée"
            ],
            "sequence": [
              "Port",
              "Jetée",
              "Fort Béar"
            ]
          },
          "adulte": {
            "q": "Remets les trois premiers repères dans l’ordre de départ.",
            "answers": [
              "Port > Jetée > Fort Béar"
            ],
            "interaction": "sequence",
            "hint": "Le port vient avant la Jetée.",
            "hint2": "Port → Jetée → Fort Béar.",
            "choices": [
              "Jetée",
              "Fort Béar",
              "Port"
            ],
            "sequence": [
              "Port",
              "Jetée",
              "Fort Béar"
            ]
          },
          "ado": {
            "q": "Remets les trois premiers repères dans l’ordre de départ.",
            "answers": [
              "Port > Jetée > Fort Béar"
            ],
            "choices": [
              "Jetée",
              "Fort Béar",
              "Port"
            ],
            "interaction": "sequence",
            "hint": "Le port vient avant la Jetée.",
            "hint2": "Port → Jetée → Fort Béar."
          }
        },
        "validationFocus": "Confirmer le meilleur point de départ joueur et la continuité du balisage.",
        "choices": [
          "Fort Béar",
          "Port",
          "Jetée"
        ],
        "sequence": [
          "Port",
          "Jetée",
          "Fort Béar"
        ],
        "id": "pv-cap-signaux-s01"
      },
      {
        "name": "Montée vers Fort Béar",
        "fact": "Depuis l’anse de la Jetée, la fiche officielle indique de prendre à droite le chemin montant vers Fort Béar.",
        "type": "choice",
        "q": "Après l’anse de la Jetée, quel repère devient l’objectif de la montée ?",
        "answers": [
          "fort bear",
          "fort béar",
          "Fort Béar"
        ],
        "hint": "Il porte le nom du cap.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Fort Béar.",
        "routeInstruction": "Reste sur le cheminement officiel vers Fort Béar.",
        "audience": {
          "enfant": {
            "q": "En famille : Après l’anse de la Jetée, quel repère devient l’objectif de la montée ?",
            "answers": [
              "fort bear",
              "fort béar",
              "Fort Béar"
            ],
            "interaction": "choice",
            "hint": "Il porte le nom du cap.",
            "hint2": "Fort Béar.",
            "choices": [
              "Racou",
              "Fort Béar",
              "Château Royal",
              "Tour de la Massane"
            ]
          },
          "adulte": {
            "q": "En autonomie : Après l’anse de la Jetée, quel repère devient l’objectif de la montée ?",
            "answers": [
              "fort bear",
              "fort béar",
              "Fort Béar"
            ],
            "interaction": "text",
            "hint": "Il porte le nom du cap.",
            "hint2": "Fort Béar.",
            "choices": [
              "Fort Béar",
              "Château Royal",
              "Tour de la Massane",
              "Racou"
            ]
          },
          "ado": {
            "q": "Après l’anse de la Jetée, quel repère devient l’objectif de la montée ?",
            "answers": [
              "fort bear",
              "fort béar",
              "Fort Béar"
            ],
            "choices": [
              "Racou",
              "Tour de la Massane",
              "Château Royal",
              "Fort Béar"
            ],
            "interaction": "choice",
            "hint": "Il porte le nom du cap.",
            "hint2": "Fort Béar."
          }
        },
        "validationFocus": "Vérifier signalétique, pentes, exposition et possibilité de résoudre sans quitter le sentier.",
        "choices": [
          "Château Royal",
          "Racou",
          "Fort Béar",
          "Tour de la Massane"
        ],
        "id": "pv-cap-signaux-s02"
      },
      {
        "name": "Phare et bunkers — lire le cap",
        "fact": "La fiche officielle mentionne la possibilité de rejoindre le phare et les bunkers depuis le secteur de Fort Béar.",
        "type": "multi",
        "q": "Quels deux types de repères sont explicitement signalés autour de Fort Béar par la fiche officielle ?",
        "answers": [
          "phare + bunkers"
        ],
        "hint": "L’un guide la navigation, l’autre vient de la défense.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Phare + bunkers.",
        "routeInstruction": "Ne prends que les accès autorisés ; aucun ouvrage fermé ne doit être franchi.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux types de repères sont explicitement signalés autour de Fort Béar par la fiche officielle ?",
            "answers": [
              "phare + bunkers"
            ],
            "interaction": "multi",
            "hint": "L’un guide la navigation, l’autre vient de la défense.",
            "hint2": "Phare + bunkers.",
            "choices": [
              "Un dolmen",
              "Les bunkers",
              "Un cloître",
              "Le phare"
            ],
            "multiAnswers": [
              "Le phare",
              "Les bunkers"
            ]
          },
          "adulte": {
            "q": "Quels deux types de repères sont explicitement signalés autour de Fort Béar par la fiche officielle ?",
            "answers": [
              "phare + bunkers"
            ],
            "interaction": "multi",
            "hint": "L’un guide la navigation, l’autre vient de la défense.",
            "hint2": "Phare + bunkers.",
            "choices": [
              "Les bunkers",
              "Un cloître",
              "Un dolmen",
              "Le phare"
            ],
            "multiAnswers": [
              "Le phare",
              "Les bunkers"
            ]
          },
          "ado": {
            "q": "Quels deux types de repères sont explicitement signalés autour de Fort Béar par la fiche officielle ?",
            "answers": [
              "phare + bunkers"
            ],
            "choices": [
              "Les bunkers",
              "Un cloître",
              "Un dolmen",
              "Le phare"
            ],
            "interaction": "multi",
            "hint": "L’un guide la navigation, l’autre vient de la défense.",
            "hint2": "Phare + bunkers."
          }
        },
        "validationFocus": "Déterminer quels éléments sont réellement visibles depuis un point public stable.",
        "choices": [
          "Un cloître",
          "Le phare",
          "Les bunkers",
          "Un dolmen"
        ],
        "multiAnswers": [
          "Le phare",
          "Les bunkers"
        ],
        "id": "pv-cap-signaux-s03"
      },
      {
        "name": "Les criques du sentier littoral",
        "fact": "Le tronçon entre Fort Béar et Paulilles est décrit comme un sentier littoral assez escarpé passant par de petites criques.",
        "type": "choice",
        "q": "Quel mot décrit le mieux le terrain annoncé ici ?",
        "answers": [
          "escarpe",
          "escarpé"
        ],
        "hint": "Le relief devient plus marqué.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Escarpé.",
        "routeInstruction": "Suis strictement le sentier littoral balisé vers Paulilles.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel mot décrit le mieux le terrain annoncé ici ?",
            "answers": [
              "escarpe",
              "escarpé"
            ],
            "interaction": "choice",
            "hint": "Le relief devient plus marqué.",
            "hint2": "Escarpé.",
            "choices": [
              "Entièrement plat",
              "Autoroutier",
              "Urbain couvert",
              "Escarpé"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel mot décrit le mieux le terrain annoncé ici ?",
            "answers": [
              "escarpe",
              "escarpé"
            ],
            "interaction": "text",
            "hint": "Le relief devient plus marqué.",
            "hint2": "Escarpé.",
            "choices": [
              "Escarpé",
              "Entièrement plat",
              "Urbain couvert",
              "Autoroutier"
            ]
          },
          "ado": {
            "q": "Quel mot décrit le mieux le terrain annoncé ici ?",
            "answers": [
              "escarpe",
              "escarpé"
            ],
            "choices": [
              "Escarpé",
              "Urbain couvert",
              "Autoroutier",
              "Entièrement plat"
            ],
            "interaction": "choice",
            "hint": "Le relief devient plus marqué.",
            "hint2": "Escarpé."
          }
        },
        "validationFocus": "Reconnaître les passages délicats, zones glissantes et points où le téléphone doit rester rangé.",
        "choices": [
          "Escarpé",
          "Entièrement plat",
          "Autoroutier",
          "Urbain couvert"
        ],
        "id": "pv-cap-signaux-s04"
      },
      {
        "name": "Plage Bernardi — la respiration",
        "fact": "La randonnée officielle rejoint la plage Bernardi avant l’anse de Paulilles.",
        "type": "sequence",
        "q": "Dans quel ordre le parcours atteint-il ces deux sites ?",
        "answers": [
          "Plage Bernardi > Anse de Paulilles"
        ],
        "hint": "Bernardi vient avant Paulilles.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Bernardi → Paulilles.",
        "routeInstruction": "Continue sur le balisage jusqu’à Bernardi puis Paulilles.",
        "audience": {
          "enfant": {
            "q": "En famille : Dans quel ordre le parcours atteint-il ces deux sites ?",
            "answers": [
              "Plage Bernardi > Anse de Paulilles"
            ],
            "interaction": "sequence",
            "hint": "Bernardi vient avant Paulilles.",
            "hint2": "Bernardi → Paulilles.",
            "choices": [
              "Anse de Paulilles",
              "Plage Bernardi"
            ],
            "sequence": [
              "Plage Bernardi",
              "Anse de Paulilles"
            ]
          },
          "adulte": {
            "q": "Dans quel ordre le parcours atteint-il ces deux sites ?",
            "answers": [
              "Plage Bernardi > Anse de Paulilles"
            ],
            "interaction": "sequence",
            "hint": "Bernardi vient avant Paulilles.",
            "hint2": "Bernardi → Paulilles.",
            "choices": [
              "Anse de Paulilles",
              "Plage Bernardi"
            ],
            "sequence": [
              "Plage Bernardi",
              "Anse de Paulilles"
            ]
          },
          "ado": {
            "q": "Dans quel ordre le parcours atteint-il ces deux sites ?",
            "answers": [
              "Plage Bernardi > Anse de Paulilles"
            ],
            "choices": [
              "Anse de Paulilles",
              "Plage Bernardi"
            ],
            "interaction": "sequence",
            "hint": "Bernardi vient avant Paulilles.",
            "hint2": "Bernardi → Paulilles."
          }
        },
        "validationFocus": "Vérifier saisonnalité, fréquentation et emplacement d’une étape sans gêner les usages de plage.",
        "choices": [
          "Anse de Paulilles",
          "Plage Bernardi"
        ],
        "sequence": [
          "Plage Bernardi",
          "Anse de Paulilles"
        ],
        "id": "pv-cap-signaux-s05"
      },
      {
        "name": "Paulilles — le cap change de mémoire",
        "fact": "L’anse de Paulilles constitue le grand point de retournement du circuit ; la fiche officielle conduit ensuite vers le parking et la voie ferrée pour retrouver le balisage.",
        "type": "choice",
        "q": "Après l’anse de Paulilles, quel grand repère linéaire faut-il dépasser pour retrouver le retour ?",
        "answers": [
          "voie ferree",
          "voie ferrée",
          "ligne de chemin de fer",
          "La voie ferrée"
        ],
        "hint": "Le train traverse ce secteur.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "La voie ferrée.",
        "routeInstruction": "Depuis Paulilles, suis l’itinéraire officiel vers le parking puis la voie ferrée.",
        "audience": {
          "enfant": {
            "q": "En famille : Après l’anse de Paulilles, quel grand repère linéaire faut-il dépasser pour retrouver le retour ?",
            "answers": [
              "voie ferree",
              "voie ferrée",
              "ligne de chemin de fer",
              "La voie ferrée"
            ],
            "interaction": "choice",
            "hint": "Le train traverse ce secteur.",
            "hint2": "La voie ferrée.",
            "choices": [
              "Une autoroute",
              "La voie ferrée",
              "Une digue militaire",
              "Un canal"
            ]
          },
          "adulte": {
            "q": "En autonomie : Après l’anse de Paulilles, quel grand repère linéaire faut-il dépasser pour retrouver le retour ?",
            "answers": [
              "voie ferree",
              "voie ferrée",
              "ligne de chemin de fer",
              "La voie ferrée"
            ],
            "interaction": "text",
            "hint": "Le train traverse ce secteur.",
            "hint2": "La voie ferrée.",
            "choices": [
              "La voie ferrée",
              "Une autoroute",
              "Un canal",
              "Une digue militaire"
            ]
          },
          "ado": {
            "q": "Après l’anse de Paulilles, quel grand repère linéaire faut-il dépasser pour retrouver le retour ?",
            "answers": [
              "voie ferree",
              "voie ferrée",
              "ligne de chemin de fer",
              "La voie ferrée"
            ],
            "choices": [
              "La voie ferrée",
              "Une autoroute",
              "Un canal",
              "Une digue militaire"
            ],
            "interaction": "choice",
            "hint": "Le train traverse ce secteur.",
            "hint2": "La voie ferrée."
          }
        },
        "validationFocus": "Contrôler traversée/ouvrage ferroviaire, signalétique et sécurité exacte.",
        "choices": [
          "Un canal",
          "Une autoroute",
          "Une digue militaire",
          "La voie ferrée"
        ],
        "id": "pv-cap-signaux-s06"
      },
      {
        "name": "Retour par les vignes — refermer l’horizon",
        "fact": "Après Paulilles, le circuit revient à Port-Vendres par le Pont de l’Amour, le tunnel de la gare et la route Stratégique ; l’Office résume ce retour comme passant par les vignes au-dessus de Port-Vendres.",
        "type": "sequence",
        "q": "Choisis l’ordre final du retour.",
        "answers": [
          "Pont de l’Amour > Tunnel de la gare > Route Stratégique"
        ],
        "hint": "Le lotissement précède le tunnel.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Pont de l’Amour → tunnel de la gare → route Stratégique.",
        "routeInstruction": "Suis le balisage officiel jusqu’au Pont de l’Amour, puis le tunnel et la route Stratégique.",
        "audience": {
          "enfant": {
            "q": "En famille : Choisis l’ordre final du retour.",
            "answers": [
              "Pont de l’Amour > Tunnel de la gare > Route Stratégique"
            ],
            "interaction": "sequence",
            "hint": "Le lotissement précède le tunnel.",
            "hint2": "Pont de l’Amour → tunnel de la gare → route Stratégique.",
            "choices": [
              "Route Stratégique",
              "Pont de l’Amour",
              "Tunnel de la gare"
            ],
            "sequence": [
              "Pont de l’Amour",
              "Tunnel de la gare",
              "Route Stratégique"
            ]
          },
          "adulte": {
            "q": "Choisis l’ordre final du retour.",
            "answers": [
              "Pont de l’Amour > Tunnel de la gare > Route Stratégique"
            ],
            "interaction": "sequence",
            "hint": "Le lotissement précède le tunnel.",
            "hint2": "Pont de l’Amour → tunnel de la gare → route Stratégique.",
            "choices": [
              "Route Stratégique",
              "Tunnel de la gare",
              "Pont de l’Amour"
            ],
            "sequence": [
              "Pont de l’Amour",
              "Tunnel de la gare",
              "Route Stratégique"
            ]
          },
          "ado": {
            "q": "Choisis l’ordre final du retour.",
            "answers": [
              "Pont de l’Amour > Tunnel de la gare > Route Stratégique"
            ],
            "choices": [
              "Route Stratégique",
              "Tunnel de la gare",
              "Pont de l’Amour"
            ],
            "interaction": "sequence",
            "hint": "Le lotissement précède le tunnel.",
            "hint2": "Pont de l’Amour → tunnel de la gare → route Stratégique."
          }
        },
        "validationFocus": "Valider la fin de boucle et le point de final à l’écart de la circulation.",
        "choices": [
          "Tunnel de la gare",
          "Route Stratégique",
          "Pont de l’Amour"
        ],
        "sequence": [
          "Pont de l’Amour",
          "Tunnel de la gare",
          "Route Stratégique"
        ],
        "id": "pv-cap-signaux-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
    "safety": "Sentier littoral parfois escarpé : chaussures adaptées, eau, protection solaire, prudence au vent. Itinéraire officiellement déconseillé en forte tramontane. Aucun raccourci hors sentier.",
    "offline": true,
    "territoryId": "portvendres",
    "route": {
      "level": "intermédiaire",
      "levelLabel": "Intermédiaire",
      "distanceKm": 11.6,
      "distanceLabel": "11,6 km",
      "walkTime": "4 h",
      "gameTime": "≈ 5 h 30 – 6 h 30 avec le jeu",
      "ascentM": 371,
      "descentM": 351,
      "altMaxM": 109,
      "surface": "Port, sentier littoral escarpé, criques et retour par les vignes",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/grand-tour-du-cap-bear-par-paulilles/",
      "note": "Itinéraire déconseillé en forte tramontane selon l’Office de tourisme.",
      "playerDistance": "11,6 km",
      "playerAscent": "+371 m / −351 m",
      "playerWalk": "4 h de marche officielle",
      "playerTerrain": "Port, sentier littoral escarpé, criques et retour par les vignes",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Grand tour du Cap Béar par Paulilles",
      "durationLabel": "4 h de marche officielle • ≈ 5 h 30 – 6 h 30 avec le jeu"
    },
    "teaser": "Du port à Paulilles, franchis le Cap Béar comme une ligne de signaux entre mer, fortifications, criques et vignes.",
    "briefing": "Imagine une carte de côte dont FAFA a effacé les légendes. Les signaux du port, les ouvrages du cap, les criques et l’anse de Paulilles doivent lui rendre son sens. Sur le retour, le vignoble te donnera une dernière clé de lecture. Reste sur le tracé autorisé : aucun indice ne demande d’approcher un bord dangereux.",
    "objective": "Relier sept repères du grand tour et reconstruire la logique du cap.",
    "ending": "HORIZON. Du phare au retour par les vignes, chaque repère change ton rapport entre mer et terre.",
    "territoryFragment": "HORIZON",
    "cardTerrain": "Port, sentier littoral escarpé, criques et retour par les vignes",
    "cardTime": "≈ 5 h 30 – 6 h 30 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "11,6 km"
      ],
      [
        "↗",
        "+371 m / −351 m"
      ],
      [
        "⏱",
        "4 h de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le port derrière toi",
        "text": "La Jetée transforme le port en seuil."
      },
      {
        "title": "Le relief prend la parole",
        "text": "Fort Béar apparaît parce que la côte s’élève."
      },
      {
        "title": "Deux fonctions du cap",
        "text": "Phare et bunkers rappellent guidage et défense."
      },
      {
        "title": "La côte devient physique",
        "text": "Les criques imposent de lire le terrain avant l’écran."
      },
      {
        "title": "Une plage comme respiration",
        "text": "Bernardi marque une pause entre rocher et site de Paulilles."
      },
      {
        "title": "Le grand retournement",
        "text": "Paulilles ouvre le retour vers la terre."
      },
      {
        "title": "Mer et vignes réunies",
        "text": "La boucle se ferme au-dessus du port."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le registre de veille est fictif ; itinéraire et métriques viennent de l’Office de tourisme. Les observations exactes et les points de jeu doivent être validés sur place.",
    "finalPrompt": "Quel mot désigne la ligne lointaine que marins et marcheurs utilisent pour se repérer ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Veiller",
        "text": "Le cap porte des ouvrages qui regardent vers la mer."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Franchir",
        "text": "Le sentier oblige à suivre la forme réelle de la côte."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Regarder loin",
        "text": "Le mot final est ce que la mer dessine devant toi."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Après la plage Bernardi, quelle anse marquait le retournement ?",
        "choices": [
          "Paulilles",
          "Le Racou",
          "La Jetée"
        ],
        "answers": [
          "Paulilles"
        ],
        "explanation": "Paulilles — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot désigne la ligne lointaine que marins et marcheurs utilisent pour se repérer ?",
        "answers": [
          "HORIZON"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux relevés décrivent correctement le passage du port au littoral puis au vignoble ? Sélectionne les deux.",
        "choices": [
          "Le retour par les vignes change de milieu par rapport au sentier littoral",
          "La boucle traverse le Cami d’Anicet",
          "La Jetée et Fort Béar appartiennent à la première partie du parcours",
          "La plage Bernardi est décrite comme le départ du circuit"
        ],
        "multiAnswers": [
          "La Jetée et Fort Béar appartiennent à la première partie du parcours",
          "Le retour par les vignes change de milieu par rapport au sentier littoral"
        ],
        "explanation": "La Jetée et Fort Béar appartiennent à la première partie du parcours. Le retour par les vignes change de milieu par rapport au sentier littoral."
      }
    }
  },
  {
    "id": "pv-muletiers-schiste",
    "icon": "🍇",
    "title": "Les Muletiers de Schiste",
    "tag": "Vignes • Cols • Chemins anciens",
    "duration": "4 h de marche officielle • ≈ 5 h – 6 h avec le jeu",
    "difficulty": "Facile",
    "story": "Une cargaison fictive doit regagner Port-Vendres sans carte moderne. Les joueurs reconstruisent la logique d’un ancien passage entre vignoble, cols et Cosprons.",
    "final": "PASSAGE",
    "steps": [
      {
        "name": "Castellane — quitter le port",
        "fact": "La randonnée part de l’Office de tourisme, monte place de la Castellane puis emprunte la route Stratégique.",
        "type": "sequence",
        "q": "Reconstruis le départ de la boucle.",
        "answers": [
          "Office de tourisme > Place de la Castellane > Route Stratégique"
        ],
        "hint": "La place vient avant la route.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Office → Castellane → route Stratégique.",
        "routeInstruction": "Suis l’enchaînement officiel vers la route Stratégique.",
        "audience": {
          "enfant": {
            "q": "En famille : Reconstruis le départ de la boucle.",
            "answers": [
              "Office de tourisme > Place de la Castellane > Route Stratégique"
            ],
            "interaction": "sequence",
            "hint": "La place vient avant la route.",
            "hint2": "Office → Castellane → route Stratégique.",
            "choices": [
              "Place de la Castellane",
              "Office de tourisme",
              "Route Stratégique"
            ],
            "sequence": [
              "Office de tourisme",
              "Place de la Castellane",
              "Route Stratégique"
            ]
          },
          "adulte": {
            "q": "Reconstruis le départ de la boucle.",
            "answers": [
              "Office de tourisme > Place de la Castellane > Route Stratégique"
            ],
            "interaction": "sequence",
            "hint": "La place vient avant la route.",
            "hint2": "Office → Castellane → route Stratégique.",
            "choices": [
              "Place de la Castellane",
              "Route Stratégique",
              "Office de tourisme"
            ],
            "sequence": [
              "Office de tourisme",
              "Place de la Castellane",
              "Route Stratégique"
            ]
          },
          "ado": {
            "q": "Reconstruis le départ de la boucle.",
            "answers": [
              "Office de tourisme > Place de la Castellane > Route Stratégique"
            ],
            "choices": [
              "Place de la Castellane",
              "Route Stratégique",
              "Office de tourisme"
            ],
            "interaction": "sequence",
            "hint": "La place vient avant la route.",
            "hint2": "Office → Castellane → route Stratégique."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Route Stratégique",
          "Place de la Castellane",
          "Office de tourisme"
        ],
        "sequence": [
          "Office de tourisme",
          "Place de la Castellane",
          "Route Stratégique"
        ],
        "id": "pv-muletiers-schiste-s01"
      },
      {
        "name": "Val de Pinte — suivre l’eau",
        "fact": "La fiche indique de tourner sur le chemin du Val de Pinte puis de suivre le ruisseau.",
        "type": "choice",
        "q": "Quel élément naturel sert ici de compagnon de cheminement ?",
        "answers": [
          "ruisseau",
          "le ruisseau"
        ],
        "hint": "C’est un petit cours d’eau.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le ruisseau.",
        "routeInstruction": "Prends le chemin du Val de Pinte et reste sur l’itinéraire décrit.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel élément naturel sert ici de compagnon de cheminement ?",
            "answers": [
              "ruisseau",
              "le ruisseau"
            ],
            "interaction": "choice",
            "hint": "C’est un petit cours d’eau.",
            "hint2": "Le ruisseau.",
            "choices": [
              "Un lac",
              "La mer",
              "Le ruisseau",
              "Une falaise"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel élément naturel sert ici de compagnon de cheminement ?",
            "answers": [
              "ruisseau",
              "le ruisseau"
            ],
            "interaction": "text",
            "hint": "C’est un petit cours d’eau.",
            "hint2": "Le ruisseau.",
            "choices": [
              "Le ruisseau",
              "La mer",
              "Une falaise",
              "Un lac"
            ]
          },
          "ado": {
            "q": "Quel élément naturel sert ici de compagnon de cheminement ?",
            "answers": [
              "ruisseau",
              "le ruisseau"
            ],
            "choices": [
              "La mer",
              "Une falaise",
              "Un lac",
              "Le ruisseau"
            ],
            "interaction": "choice",
            "hint": "C’est un petit cours d’eau.",
            "hint2": "Le ruisseau."
          }
        },
        "validationFocus": "Vérifier débit/saisonnalité : la réponse ne doit pas dépendre de la présence visible d’eau.",
        "choices": [
          "Une falaise",
          "Un lac",
          "Le ruisseau",
          "La mer"
        ],
        "id": "pv-muletiers-schiste-s02"
      },
      {
        "name": "Sous la D914 — changer de niveau",
        "fact": "Après une montée, l’itinéraire passe par un tunnel sous la D914 avant de rejoindre un chemin en lacets.",
        "type": "choice",
        "q": "Quel ouvrage permet de passer sous la D914 ?",
        "answers": [
          "tunnel",
          "un tunnel"
        ],
        "hint": "On passe dessous.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un tunnel.",
        "routeInstruction": "Emprunte uniquement le passage officiel sous la D914.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ouvrage permet de passer sous la D914 ?",
            "answers": [
              "tunnel",
              "un tunnel"
            ],
            "interaction": "choice",
            "hint": "On passe dessous.",
            "hint2": "Un tunnel.",
            "choices": [
              "Un bac",
              "Un téléphérique",
              "Un tunnel",
              "Une passerelle maritime"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel ouvrage permet de passer sous la D914 ?",
            "answers": [
              "tunnel",
              "un tunnel"
            ],
            "interaction": "text",
            "hint": "On passe dessous.",
            "hint2": "Un tunnel.",
            "choices": [
              "Un tunnel",
              "Une passerelle maritime",
              "Un bac",
              "Un téléphérique"
            ]
          },
          "ado": {
            "q": "Quel ouvrage permet de passer sous la D914 ?",
            "answers": [
              "tunnel",
              "un tunnel"
            ],
            "choices": [
              "Un bac",
              "Une passerelle maritime",
              "Un téléphérique",
              "Un tunnel"
            ],
            "interaction": "choice",
            "hint": "On passe dessous.",
            "hint2": "Un tunnel."
          }
        },
        "validationFocus": "Audit sécurité du tunnel, visibilité et partage d’usage.",
        "choices": [
          "Un téléphérique",
          "Un tunnel",
          "Une passerelle maritime",
          "Un bac"
        ],
        "id": "pv-muletiers-schiste-s03"
      },
      {
        "name": "Coll d’en Raixat — prendre de la hauteur",
        "fact": "Le chemin en lacets conduit d’abord au coll d’en Raixat puis au coll de Mala Cara.",
        "type": "sequence",
        "q": "Quel col vient en premier ?",
        "answers": [
          "Coll d’en Raixat > Coll de Mala Cara"
        ],
        "hint": "Raixat précède Mala Cara dans la fiche.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Raixat → Mala Cara.",
        "routeInstruction": "Suis les lacets et le balisage vers les deux cols.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel col vient en premier ?",
            "answers": [
              "Coll d’en Raixat > Coll de Mala Cara"
            ],
            "interaction": "sequence",
            "hint": "Raixat précède Mala Cara dans la fiche.",
            "hint2": "Raixat → Mala Cara.",
            "choices": [
              "Coll de Mala Cara",
              "Coll d’en Raixat"
            ],
            "sequence": [
              "Coll d’en Raixat",
              "Coll de Mala Cara"
            ]
          },
          "adulte": {
            "q": "Quel col vient en premier ?",
            "answers": [
              "Coll d’en Raixat > Coll de Mala Cara"
            ],
            "interaction": "sequence",
            "hint": "Raixat précède Mala Cara dans la fiche.",
            "hint2": "Raixat → Mala Cara.",
            "choices": [
              "Coll de Mala Cara",
              "Coll d’en Raixat"
            ],
            "sequence": [
              "Coll d’en Raixat",
              "Coll de Mala Cara"
            ]
          },
          "ado": {
            "q": "Quel col vient en premier ?",
            "answers": [
              "Coll d’en Raixat > Coll de Mala Cara"
            ],
            "choices": [
              "Coll de Mala Cara",
              "Coll d’en Raixat"
            ],
            "interaction": "sequence",
            "hint": "Raixat précède Mala Cara dans la fiche.",
            "hint2": "Raixat → Mala Cara."
          }
        },
        "validationFocus": "Confirmer noms sur signalétique et éventuelles variantes de graphie.",
        "choices": [
          "Coll de Mala Cara",
          "Coll d’en Raixat"
        ],
        "sequence": [
          "Coll d’en Raixat",
          "Coll de Mala Cara"
        ],
        "id": "pv-muletiers-schiste-s04"
      },
      {
        "name": "Mala Cara — lire les terrasses",
        "fact": "Le circuit se déroule dans le vignoble de Port-Vendres et offre des vues depuis les cols.",
        "type": "choice",
        "q": "Quel paysage cultivé structure principalement cette mission ?",
        "answers": [
          "vignes",
          "vignoble",
          "les vignes"
        ],
        "hint": "Le titre de la randonnée le dit.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Les vignes.",
        "routeInstruction": "Reste sur le chemin ; ne traverse aucune parcelle cultivée.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel paysage cultivé structure principalement cette mission ?",
            "answers": [
              "vignes",
              "vignoble",
              "les vignes"
            ],
            "interaction": "choice",
            "hint": "Le titre de la randonnée le dit.",
            "hint2": "Les vignes.",
            "choices": [
              "Une forêt de pins uniquement",
              "Des rizières",
              "Des vergers de pommiers",
              "Les vignes"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel paysage cultivé structure principalement cette mission ?",
            "answers": [
              "vignes",
              "vignoble",
              "les vignes"
            ],
            "interaction": "text",
            "hint": "Le titre de la randonnée le dit.",
            "hint2": "Les vignes.",
            "choices": [
              "Les vignes",
              "Des rizières",
              "Une forêt de pins uniquement",
              "Des vergers de pommiers"
            ]
          },
          "ado": {
            "q": "Quel paysage cultivé structure principalement cette mission ?",
            "answers": [
              "vignes",
              "vignoble",
              "les vignes"
            ],
            "choices": [
              "Une forêt de pins uniquement",
              "Les vignes",
              "Des rizières",
              "Des vergers de pommiers"
            ],
            "interaction": "choice",
            "hint": "Le titre de la randonnée le dit.",
            "hint2": "Les vignes."
          }
        },
        "validationFocus": "Créer sur place une vraie énigme d’observation des terrasses sans entrer dans les vignes.",
        "choices": [
          "Des rizières",
          "Des vergers de pommiers",
          "Une forêt de pins uniquement",
          "Les vignes"
        ],
        "id": "pv-muletiers-schiste-s05"
      },
      {
        "name": "Col de Perdiguer — vers Cosprons",
        "fact": "L’itinéraire se dirige vers le col de Perdiguer puis descend dans les vignes du rec de Cosprons jusqu’au village.",
        "type": "sequence",
        "q": "Remets ces repères dans le sens de la descente.",
        "answers": [
          "Col de Perdiguer > Vignes du rec de Cosprons > Village de Cosprons"
        ],
        "hint": "Le col est le point haut.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Perdiguer → vignes → Cosprons.",
        "routeInstruction": "Suis le chemin indiqué vers le col puis Cosprons.",
        "audience": {
          "enfant": {
            "q": "En famille : Remets ces repères dans le sens de la descente.",
            "answers": [
              "Col de Perdiguer > Vignes du rec de Cosprons > Village de Cosprons"
            ],
            "interaction": "sequence",
            "hint": "Le col est le point haut.",
            "hint2": "Perdiguer → vignes → Cosprons.",
            "choices": [
              "Vignes du rec de Cosprons",
              "Village de Cosprons",
              "Col de Perdiguer"
            ],
            "sequence": [
              "Col de Perdiguer",
              "Vignes du rec de Cosprons",
              "Village de Cosprons"
            ]
          },
          "adulte": {
            "q": "Remets ces repères dans le sens de la descente.",
            "answers": [
              "Col de Perdiguer > Vignes du rec de Cosprons > Village de Cosprons"
            ],
            "interaction": "sequence",
            "hint": "Le col est le point haut.",
            "hint2": "Perdiguer → vignes → Cosprons.",
            "choices": [
              "Village de Cosprons",
              "Vignes du rec de Cosprons",
              "Col de Perdiguer"
            ],
            "sequence": [
              "Col de Perdiguer",
              "Vignes du rec de Cosprons",
              "Village de Cosprons"
            ]
          },
          "ado": {
            "q": "Remets ces repères dans le sens de la descente.",
            "answers": [
              "Col de Perdiguer > Vignes du rec de Cosprons > Village de Cosprons"
            ],
            "choices": [
              "Village de Cosprons",
              "Vignes du rec de Cosprons",
              "Col de Perdiguer"
            ],
            "interaction": "sequence",
            "hint": "Le col est le point haut.",
            "hint2": "Perdiguer → vignes → Cosprons."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Vignes du rec de Cosprons",
          "Col de Perdiguer",
          "Village de Cosprons"
        ],
        "sequence": [
          "Col de Perdiguer",
          "Vignes du rec de Cosprons",
          "Village de Cosprons"
        ],
        "id": "pv-muletiers-schiste-s06"
      },
      {
        "name": "Chemin des muletiers — la trace ancienne",
        "fact": "Le retour vers Port-Vendres emprunte l’ancien chemin muletier de Cosprons, aujourd’hui balisé en jaune.",
        "type": "choice",
        "q": "Quel ancien usage donne son nom au chemin de retour ?",
        "answers": [
          "muletiers",
          "les muletiers",
          "muletier"
        ],
        "hint": "Les animaux de bât transportaient les charges.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Les muletiers.",
        "routeInstruction": "Depuis Cosprons, suis le balisage jaune de l’ancien chemin muletier vers Port-Vendres.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ancien usage donne son nom au chemin de retour ?",
            "answers": [
              "muletiers",
              "les muletiers",
              "muletier"
            ],
            "interaction": "choice",
            "hint": "Les animaux de bât transportaient les charges.",
            "hint2": "Les muletiers.",
            "choices": [
              "Les muletiers",
              "Les mineurs",
              "Les pêcheurs au chalut",
              "Les aviateurs"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel ancien usage donne son nom au chemin de retour ?",
            "answers": [
              "muletiers",
              "les muletiers",
              "muletier"
            ],
            "interaction": "text",
            "hint": "Les animaux de bât transportaient les charges.",
            "hint2": "Les muletiers.",
            "choices": [
              "Les muletiers",
              "Les pêcheurs au chalut",
              "Les aviateurs",
              "Les mineurs"
            ]
          },
          "ado": {
            "q": "Quel ancien usage donne son nom au chemin de retour ?",
            "answers": [
              "muletiers",
              "les muletiers",
              "muletier"
            ],
            "choices": [
              "Les muletiers",
              "Les mineurs",
              "Les aviateurs",
              "Les pêcheurs au chalut"
            ],
            "interaction": "choice",
            "hint": "Les animaux de bât transportaient les charges.",
            "hint2": "Les muletiers."
          }
        },
        "validationFocus": "Reconnaître revêtement, pente, croisements et points de fatigue avant de choisir l’emplacement du final.",
        "choices": [
          "Les muletiers",
          "Les pêcheurs au chalut",
          "Les mineurs",
          "Les aviateurs"
        ],
        "id": "pv-muletiers-schiste-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
    "safety": "Hydratation, chaussures de marche, chapeau et coupe-vent. Respect absolu des agriculteurs, des parcelles et des fruits. Rester sur les chemins balisés.",
    "offline": true,
    "territoryId": "portvendres",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 8.8,
      "distanceLabel": "8,8 km",
      "walkTime": "4 h",
      "gameTime": "≈ 5 h – 6 h avec le jeu",
      "ascentM": 314,
      "descentM": 313,
      "altMaxM": 246,
      "surface": "Vignes, chemins en lacets, cols et ancien chemin muletier",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/randonnee-dans-les-vignes/",
      "note": "Métriques reprises de la fiche officielle ; géofences, observabilité et temps avec jeu restent à reconnaître.",
      "playerDistance": "8,8 km",
      "playerAscent": "+314 m / −313 m",
      "playerWalk": "4 h de marche officielle",
      "playerTerrain": "Vignes, chemins en lacets, cols et ancien chemin muletier",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Randonnée dans les vignes",
      "durationLabel": "4 h de marche officielle • ≈ 5 h – 6 h avec le jeu"
    },
    "teaser": "Quitte le port, monte dans les vignes et retrouve le chemin des muletiers par lequel la terre rejoignait la ville.",
    "briefing": "FAFA te propose de lire les chemins comme des traces du travail humain. Une ligne part de Castellane, franchit des obstacles, gagne les cols et revient par l’ancien chemin muletier. Retrouve ce qui explique ces passages, sans pénétrer dans les vignes. À la fin, ton carnet doit raconter pourquoi les chemins suivent ce relief.",
    "objective": "Retrouver la chaîne de passage Castellane → cols → Cosprons → chemin muletier.",
    "ending": "PASSAGE. Le vignoble n’est pas seulement un décor : chemins, cols et anciens usages organisent la circulation entre les pentes et le port.",
    "territoryFragment": "PASSAGE",
    "cardTerrain": "Vignes, chemins en lacets, cols et ancien chemin muletier",
    "cardTime": "≈ 5 h – 6 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "8,8 km"
      ],
      [
        "↗",
        "+314 m / −313 m"
      ],
      [
        "⏱",
        "4 h de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Sortir du port",
        "text": "La Castellane devient la porte vers le vignoble."
      },
      {
        "title": "Suivre le vallon",
        "text": "Le Val de Pinte donne une première ligne naturelle."
      },
      {
        "title": "Passer sous la route",
        "text": "Le tunnel marque le passage du réseau moderne au chemin de pente."
      },
      {
        "title": "Les cols en série",
        "text": "Raixat et Mala Cara structurent le relief."
      },
      {
        "title": "Lire les terrasses",
        "text": "Le vignoble explique pourquoi ces chemins existent."
      },
      {
        "title": "Descendre vers Cosprons",
        "text": "Perdiguer transforme la montée en retour."
      },
      {
        "title": "La mémoire du chemin",
        "text": "Le chemin muletier referme la boucle."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "La cargaison est fictive. Le tracé, les métriques et l’existence du chemin muletier sont sourcés ; les énigmes d’observation seront calibrées en reconnaissance.",
    "finalPrompt": "Quel mot résume ce que représentent cols, tunnel et chemin muletier dans cette aventure ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Entre deux mondes",
        "text": "Le parcours quitte les quais pour gagner les pentes."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Franchir",
        "text": "Un col est un lieu où le relief laisse passer."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Une voie ancienne",
        "text": "Le dernier chemin servait déjà à circuler avant le jeu."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Retrace le passage des muletiers : de l’eau au col, puis au chemin ancien.",
      "sequence": [
        "Val de Pinte — suivre l’eau",
        "Coll d’en Raixat — prendre de la hauteur",
        "Chemin des muletiers — la trace ancienne"
      ],
      "choices": [
        "Coll d’en Raixat — prendre de la hauteur",
        "Chemin des muletiers — la trace ancienne",
        "Val de Pinte — suivre l’eau"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel ancien chemin a donné son nom à ton aventure ?",
        "choices": [
          "Le sentier sous-marin",
          "Le chemin muletier de Cosprons",
          "Le chemin du Fauvisme"
        ],
        "answers": [
          "Le chemin muletier de Cosprons"
        ],
        "explanation": "Le chemin muletier de Cosprons — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Retrace le passage des muletiers : de l’eau au col, puis au chemin ancien.",
        "sequence": [
          "Val de Pinte — suivre l’eau",
          "Coll d’en Raixat — prendre de la hauteur",
          "Chemin des muletiers — la trace ancienne"
        ],
        "choices": [
          "Coll d’en Raixat — prendre de la hauteur",
          "Chemin des muletiers — la trace ancienne",
          "Val de Pinte — suivre l’eau"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux indices montrent l’adaptation des chemins au relief ? Sélectionne les deux.",
        "choices": [
          "Le passage sous la D914 fait partie du cheminement documenté",
          "Les cols et le vignoble permettent de lire le relief du parcours",
          "Le Val de Pinte désigne une batterie militaire",
          "Le retour se fait par le sentier sous-marin"
        ],
        "multiAnswers": [
          "Le passage sous la D914 fait partie du cheminement documenté",
          "Les cols et le vignoble permettent de lire le relief du parcours"
        ],
        "explanation": "Le passage sous la D914 fait partie du cheminement documenté. Les cols et le vignoble permettent de lire le relief du parcours."
      }
    }
  },
  {
    "id": "pv-ligne-forts",
    "icon": "🛡️",
    "title": "Expédition spéciale — La Ligne des Forts",
    "tag": "EXPÉDITION • Fortifications • Endurance",
    "duration": "8 h de marche officielle • ≈ 9 h 30–12 h avec le jeu",
    "difficulty": "Difficile",
    "story": "Sept fragments d’un réseau défensif fictif doivent être remis en relation. Pour y parvenir, il faut marcher de fort en col, de batterie en tour, puis redescendre par Cosprons.",
    "final": "RESEAU",
    "steps": [
      {
        "name": "Route Stratégique — entrer dans le réseau",
        "fact": "Le Chemin des forts quitte Port-Vendres par la Castellane, la route Stratégique et le Val de Pinte.",
        "type": "sequence",
        "q": "Quel enchaînement lance la longue boucle ?",
        "answers": [
          "Castellane > Route Stratégique > Val de Pinte"
        ],
        "hint": "La place précède la route.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Castellane → route Stratégique → Val de Pinte.",
        "routeInstruction": "Départ Office de tourisme, puis Castellane et route Stratégique.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel enchaînement lance la longue boucle ?",
            "answers": [
              "Castellane > Route Stratégique > Val de Pinte"
            ],
            "interaction": "sequence",
            "hint": "La place précède la route.",
            "hint2": "Castellane → route Stratégique → Val de Pinte.",
            "choices": [
              "Route Stratégique",
              "Val de Pinte",
              "Castellane"
            ],
            "sequence": [
              "Castellane",
              "Route Stratégique",
              "Val de Pinte"
            ]
          },
          "adulte": {
            "q": "Quel enchaînement lance la longue boucle ?",
            "answers": [
              "Castellane > Route Stratégique > Val de Pinte"
            ],
            "interaction": "sequence",
            "hint": "La place précède la route.",
            "hint2": "Castellane → route Stratégique → Val de Pinte.",
            "choices": [
              "Route Stratégique",
              "Castellane",
              "Val de Pinte"
            ],
            "sequence": [
              "Castellane",
              "Route Stratégique",
              "Val de Pinte"
            ]
          },
          "ado": {
            "q": "Quel enchaînement lance la longue boucle ?",
            "answers": [
              "Castellane > Route Stratégique > Val de Pinte"
            ],
            "choices": [
              "Route Stratégique",
              "Castellane",
              "Val de Pinte"
            ],
            "interaction": "sequence",
            "hint": "La place précède la route.",
            "hint2": "Castellane → route Stratégique → Val de Pinte."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Castellane",
          "Val de Pinte",
          "Route Stratégique"
        ],
        "sequence": [
          "Castellane",
          "Route Stratégique",
          "Val de Pinte"
        ],
        "id": "pv-ligne-forts-s01"
      },
      {
        "name": "Fort Dugommier — première sentinelle haute",
        "fact": "La boucle rejoint Fort Dugommier avant les cols d’en Raixat, de Mala Cara et de Mollo.",
        "type": "choice",
        "q": "Quel ouvrage fortifié précède la série de cols dans la fiche officielle ?",
        "answers": [
          "fort dugommier",
          "Dugommier"
        ],
        "hint": "Son nom est celui d’un fort.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Fort Dugommier.",
        "routeInstruction": "Reste sur le sentier vers Fort Dugommier puis suis le balisage des cols.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ouvrage fortifié précède la série de cols dans la fiche officielle ?",
            "answers": [
              "fort dugommier",
              "Dugommier"
            ],
            "interaction": "choice",
            "hint": "Son nom est celui d’un fort.",
            "hint2": "Fort Dugommier.",
            "choices": [
              "Fort Béar",
              "Château de Valmy",
              "Fort Lagarde",
              "Fort Dugommier"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel ouvrage fortifié précède la série de cols dans la fiche officielle ?",
            "answers": [
              "fort dugommier",
              "Dugommier"
            ],
            "interaction": "text",
            "hint": "Son nom est celui d’un fort.",
            "hint2": "Fort Dugommier.",
            "choices": [
              "Fort Dugommier",
              "Fort Béar",
              "Château de Valmy",
              "Fort Lagarde"
            ]
          },
          "ado": {
            "q": "Quel ouvrage fortifié précède la série de cols dans la fiche officielle ?",
            "answers": [
              "fort dugommier",
              "Dugommier"
            ],
            "choices": [
              "Fort Béar",
              "Fort Dugommier",
              "Fort Lagarde",
              "Château de Valmy"
            ],
            "interaction": "choice",
            "hint": "Son nom est celui d’un fort.",
            "hint2": "Fort Dugommier."
          }
        },
        "validationFocus": "Vérifier accès légal autour du fort et position du point joueur sans pénétration.",
        "choices": [
          "Château de Valmy",
          "Fort Béar",
          "Fort Dugommier",
          "Fort Lagarde"
        ],
        "id": "pv-ligne-forts-s02"
      },
      {
        "name": "Raixat → Mala Cara → Mollo",
        "fact": "La fiche décrit une progression par le coll d’en Raixat, le col de Mala Cara puis le col de Mollo.",
        "type": "sequence",
        "q": "Remets les trois cols dans l’ordre du parcours.",
        "answers": [
          "Coll d’en Raixat > Col de Mala Cara > Col de Mollo"
        ],
        "hint": "Raixat ouvre la série.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Raixat → Mala Cara → Mollo.",
        "routeInstruction": "Suis le balisage officiel des cols.",
        "audience": {
          "enfant": {
            "q": "En famille : Remets les trois cols dans l’ordre du parcours.",
            "answers": [
              "Coll d’en Raixat > Col de Mala Cara > Col de Mollo"
            ],
            "interaction": "sequence",
            "hint": "Raixat ouvre la série.",
            "hint2": "Raixat → Mala Cara → Mollo.",
            "choices": [
              "Coll d’en Raixat",
              "Col de Mollo",
              "Col de Mala Cara"
            ],
            "sequence": [
              "Coll d’en Raixat",
              "Col de Mala Cara",
              "Col de Mollo"
            ]
          },
          "adulte": {
            "q": "Remets les trois cols dans l’ordre du parcours.",
            "answers": [
              "Coll d’en Raixat > Col de Mala Cara > Col de Mollo"
            ],
            "interaction": "sequence",
            "hint": "Raixat ouvre la série.",
            "hint2": "Raixat → Mala Cara → Mollo.",
            "choices": [
              "Col de Mollo",
              "Col de Mala Cara",
              "Coll d’en Raixat"
            ],
            "sequence": [
              "Coll d’en Raixat",
              "Col de Mala Cara",
              "Col de Mollo"
            ]
          },
          "ado": {
            "q": "Remets les trois cols dans l’ordre du parcours.",
            "answers": [
              "Coll d’en Raixat > Col de Mala Cara > Col de Mollo"
            ],
            "choices": [
              "Col de Mollo",
              "Col de Mala Cara",
              "Coll d’en Raixat"
            ],
            "interaction": "sequence",
            "hint": "Raixat ouvre la série.",
            "hint2": "Raixat → Mala Cara → Mollo."
          }
        },
        "validationFocus": "Confirmer panneaux, variantes toponymiques et embranchements.",
        "choices": [
          "Col de Mollo",
          "Col de Mala Cara",
          "Coll d’en Raixat"
        ],
        "sequence": [
          "Coll d’en Raixat",
          "Col de Mala Cara",
          "Col de Mollo"
        ],
        "id": "pv-ligne-forts-s03"
      },
      {
        "name": "Taillefer — le système monte",
        "fact": "Depuis le col de Mollo, le sentier monte aux casernes de Taillefer puis au col de Taillefer.",
        "type": "sequence",
        "q": "Quel repère vient avant le col de Taillefer ?",
        "answers": [
          "Casernes de Taillefer > Col de Taillefer"
        ],
        "hint": "On atteint d’abord les bâtiments.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Casernes → col.",
        "routeInstruction": "Ne quitte pas le sentier balisé vers Taillefer.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel repère vient avant le col de Taillefer ?",
            "answers": [
              "Casernes de Taillefer > Col de Taillefer"
            ],
            "interaction": "sequence",
            "hint": "On atteint d’abord les bâtiments.",
            "hint2": "Casernes → col.",
            "choices": [
              "Col de Taillefer",
              "Casernes de Taillefer"
            ],
            "sequence": [
              "Casernes de Taillefer",
              "Col de Taillefer"
            ]
          },
          "adulte": {
            "q": "Quel repère vient avant le col de Taillefer ?",
            "answers": [
              "Casernes de Taillefer > Col de Taillefer"
            ],
            "interaction": "sequence",
            "hint": "On atteint d’abord les bâtiments.",
            "hint2": "Casernes → col.",
            "choices": [
              "Col de Taillefer",
              "Casernes de Taillefer"
            ],
            "sequence": [
              "Casernes de Taillefer",
              "Col de Taillefer"
            ]
          },
          "ado": {
            "q": "Quel repère vient avant le col de Taillefer ?",
            "answers": [
              "Casernes de Taillefer > Col de Taillefer"
            ],
            "choices": [
              "Col de Taillefer",
              "Casernes de Taillefer"
            ],
            "interaction": "sequence",
            "hint": "On atteint d’abord les bâtiments.",
            "hint2": "Casernes → col."
          }
        },
        "validationFocus": "Évaluer ruines, chutes de pierres et distance de sécurité.",
        "choices": [
          "Col de Taillefer",
          "Casernes de Taillefer"
        ],
        "sequence": [
          "Casernes de Taillefer",
          "Col de Taillefer"
        ],
        "id": "pv-ligne-forts-s04"
      },
      {
        "name": "Tour Madeloc — le signal",
        "fact": "Le Chemin des forts monte ensuite à la Tour Madeloc, point culminant majeur du réseau traversé.",
        "type": "choice",
        "q": "Quel type de repère domine cette partie de l’itinéraire ?",
        "answers": [
          "tour",
          "tour a signaux",
          "tour à signaux",
          "la tour madeloc",
          "Une tour à signaux"
        ],
        "hint": "Son nom est Madeloc.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Une tour à signaux.",
        "routeInstruction": "Monte uniquement si conditions météo et accès le permettent.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de repère domine cette partie de l’itinéraire ?",
            "answers": [
              "tour",
              "tour a signaux",
              "tour à signaux",
              "la tour madeloc",
              "Une tour à signaux"
            ],
            "interaction": "choice",
            "hint": "Son nom est Madeloc.",
            "hint2": "Une tour à signaux.",
            "choices": [
              "Un phare portuaire",
              "Un dolmen",
              "Une tour à signaux",
              "Une abbaye"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de repère domine cette partie de l’itinéraire ?",
            "answers": [
              "tour",
              "tour a signaux",
              "tour à signaux",
              "la tour madeloc",
              "Une tour à signaux"
            ],
            "interaction": "text",
            "hint": "Son nom est Madeloc.",
            "hint2": "Une tour à signaux.",
            "choices": [
              "Une tour à signaux",
              "Un phare portuaire",
              "Une abbaye",
              "Un dolmen"
            ]
          },
          "ado": {
            "q": "Quel type de repère domine cette partie de l’itinéraire ?",
            "answers": [
              "tour",
              "tour a signaux",
              "tour à signaux",
              "la tour madeloc",
              "Une tour à signaux"
            ],
            "choices": [
              "Une abbaye",
              "Une tour à signaux",
              "Un dolmen",
              "Un phare portuaire"
            ],
            "interaction": "choice",
            "hint": "Son nom est Madeloc.",
            "hint2": "Une tour à signaux."
          }
        },
        "validationFocus": "Bloquer la mission si risque incendie/vent ou fermeture ; calibrer une alternative avant sommet.",
        "choices": [
          "Une abbaye",
          "Un phare portuaire",
          "Une tour à signaux",
          "Un dolmen"
        ],
        "id": "pv-ligne-forts-s05"
      },
      {
        "name": "Batterie 500 → Galline",
        "fact": "La descente de la Madeloc passe par les Batteries 500 puis la Batterie de la Galline sur la route des crêtes.",
        "type": "sequence",
        "q": "Dans quel ordre apparaissent ces deux ouvrages ?",
        "answers": [
          "Batteries 500 > Batterie de la Galline"
        ],
        "hint": "La fiche place les Batteries 500 juste après la tour.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Batteries 500 → Galline.",
        "routeInstruction": "Descends par la route et les chemins officiels sans entrer dans les ouvrages.",
        "audience": {
          "enfant": {
            "q": "En famille : Dans quel ordre apparaissent ces deux ouvrages ?",
            "answers": [
              "Batteries 500 > Batterie de la Galline"
            ],
            "interaction": "sequence",
            "hint": "La fiche place les Batteries 500 juste après la tour.",
            "hint2": "Batteries 500 → Galline.",
            "choices": [
              "Batterie de la Galline",
              "Batteries 500"
            ],
            "sequence": [
              "Batteries 500",
              "Batterie de la Galline"
            ]
          },
          "adulte": {
            "q": "Dans quel ordre apparaissent ces deux ouvrages ?",
            "answers": [
              "Batteries 500 > Batterie de la Galline"
            ],
            "interaction": "sequence",
            "hint": "La fiche place les Batteries 500 juste après la tour.",
            "hint2": "Batteries 500 → Galline.",
            "choices": [
              "Batterie de la Galline",
              "Batteries 500"
            ],
            "sequence": [
              "Batteries 500",
              "Batterie de la Galline"
            ]
          },
          "ado": {
            "q": "Dans quel ordre apparaissent ces deux ouvrages ?",
            "answers": [
              "Batteries 500 > Batterie de la Galline"
            ],
            "choices": [
              "Batterie de la Galline",
              "Batteries 500"
            ],
            "interaction": "sequence",
            "hint": "La fiche place les Batteries 500 juste après la tour.",
            "hint2": "Batteries 500 → Galline."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Batterie de la Galline",
          "Batteries 500"
        ],
        "sequence": [
          "Batteries 500",
          "Batterie de la Galline"
        ],
        "id": "pv-ligne-forts-s06"
      },
      {
        "name": "Cosprons — le retour humain",
        "fact": "Après la crête, le parcours rejoint Cosprons puis reprend l’ancien chemin des muletiers vers Port-Vendres.",
        "type": "sequence",
        "q": "Quel enchaînement clôt la grande boucle ?",
        "answers": [
          "Cosprons > Chemin des muletiers > Port-Vendres"
        ],
        "hint": "Le village vient avant le chemin de retour.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Cosprons → chemin muletier → Port-Vendres.",
        "routeInstruction": "Suis Cosprons puis le balisage jaune de retour.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel enchaînement clôt la grande boucle ?",
            "answers": [
              "Cosprons > Chemin des muletiers > Port-Vendres"
            ],
            "interaction": "sequence",
            "hint": "Le village vient avant le chemin de retour.",
            "hint2": "Cosprons → chemin muletier → Port-Vendres.",
            "choices": [
              "Port-Vendres",
              "Chemin des muletiers",
              "Cosprons"
            ],
            "sequence": [
              "Cosprons",
              "Chemin des muletiers",
              "Port-Vendres"
            ]
          },
          "adulte": {
            "q": "Quel enchaînement clôt la grande boucle ?",
            "answers": [
              "Cosprons > Chemin des muletiers > Port-Vendres"
            ],
            "interaction": "sequence",
            "hint": "Le village vient avant le chemin de retour.",
            "hint2": "Cosprons → chemin muletier → Port-Vendres.",
            "choices": [
              "Port-Vendres",
              "Cosprons",
              "Chemin des muletiers"
            ],
            "sequence": [
              "Cosprons",
              "Chemin des muletiers",
              "Port-Vendres"
            ]
          },
          "ado": {
            "q": "Quel enchaînement clôt la grande boucle ?",
            "answers": [
              "Cosprons > Chemin des muletiers > Port-Vendres"
            ],
            "choices": [
              "Port-Vendres",
              "Cosprons",
              "Chemin des muletiers"
            ],
            "interaction": "sequence",
            "hint": "Le village vient avant le chemin de retour.",
            "hint2": "Cosprons → chemin muletier → Port-Vendres."
          }
        },
        "validationFocus": "Tester fatigue, durée réelle avec jeu et nécessité d’un point d’abandon sécurisé.",
        "choices": [
          "Chemin des muletiers",
          "Port-Vendres",
          "Cosprons"
        ],
        "sequence": [
          "Cosprons",
          "Chemin des muletiers",
          "Port-Vendres"
        ],
        "id": "pv-ligne-forts-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
    "safety": "Difficile, 19 km et près de 900 m D+. Eau, nourriture, chaussures adaptées, coupe-vent. Déconseillé par vent fort. Vérifier chaque jour accès massif et risque incendie. Prévoir abandon/retour sûr.",
    "offline": true,
    "territoryId": "portvendres",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile",
      "distanceKm": 19,
      "distanceLabel": "19,0 km",
      "walkTime": "8 h",
      "gameTime": "≈ 9 h – 10 h 30 avec le jeu",
      "ascentM": 884,
      "descentM": 883,
      "altMaxM": 626,
      "surface": "Longue boucle montagneuse, forts, cols, crêtes, Cosprons et chemin muletier",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/le-chemin-des-forts/",
      "note": "Boucle exigeante, déconseillée par vent fort.",
      "playerDistance": "19,0 km",
      "playerAscent": "+884 m / −883 m",
      "playerWalk": "8 h de marche officielle",
      "playerTerrain": "Longue boucle montagneuse, forts, cols, crêtes, Cosprons et chemin muletier",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Le Chemin des forts",
      "durationLabel": "8 h de marche officielle • ≈ 9 h – 10 h 30 avec le jeu"
    },
    "teaser": "Une vraie grande randonnée de 19 km transforme les fortifications de la Côte Vermeille en réseau à décrypter.",
    "briefing": "FAFA a relevé plusieurs noms d’ouvrages défensifs, mais les a dessinés isolément. Ton défi est de comprendre le réseau formé par leurs positions, les cols et les hauteurs. Cette expédition est exigeante : prépare le retour et renonce dès que les conditions deviennent défavorables. Aucun ouvrage ne doit être pénétré pour trouver une réponse.",
    "objective": "Relier forts, cols, batteries et tour sans perdre le fil du réseau défensif.",
    "ending": "RESEAU. Aucun ouvrage ne raconte tout seul la défense du territoire : c’est leur position relative qui forme le système.",
    "territoryFragment": "RESEAU",
    "cardTerrain": "Longue boucle montagneuse, forts, cols, crêtes, Cosprons et chemin muletier",
    "cardTime": "≈ 9 h – 10 h 30 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "19,0 km"
      ],
      [
        "↗",
        "+884 m / −883 m"
      ],
      [
        "⏱",
        "8 h de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "La ligne commence",
        "text": "Port-Vendres pousse le joueur vers les hauteurs."
      },
      {
        "title": "Premier verrou",
        "text": "Dugommier montre que la défense se place sur les passages."
      },
      {
        "title": "Trois cols",
        "text": "Le relief organise le réseau autant que les constructions."
      },
      {
        "title": "Taillefer",
        "text": "Casernes et col matérialisent une présence militaire sur la crête."
      },
      {
        "title": "Le signal majeur",
        "text": "La Madeloc rassemble la lecture du panorama."
      },
      {
        "title": "Les batteries",
        "text": "La descente révèle d’autres positions du système."
      },
      {
        "title": "Retour par Cosprons",
        "text": "La boucle rejoint enfin les chemins civils du territoire."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Les fragments défensifs sont un dispositif narratif. Itinéraire et métriques sont officiels ; la jouabilité sur une journée complète doit être réellement testée avant toute publication.",
    "finalPrompt": "Quel mot décrit le mieux un ensemble de forts, cols, batteries et signaux qui fonctionnent les uns avec les autres ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Plusieurs positions",
        "text": "Un seul fort ne suffit pas."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Reliés par le relief",
        "text": "Cols et crêtes mettent les ouvrages en relation."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Un système",
        "text": "Le final cherche un mot pour un ensemble connecté."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "expedition": true,
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel mot décrit le mieux un ensemble de forts, cols, batteries et signaux qui fonctionnent les uns avec les autres ?",
      "choices": [
        "Rempart",
        "Réseau",
        "Citadelle"
      ],
      "answers": [
        "RESEAU"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel ouvrage du massif porte le nom de Madeloc ?",
        "choices": [
          "Une tour",
          "Une galerie",
          "Un moulin"
        ],
        "answers": [
          "Une tour"
        ],
        "explanation": "Une tour — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel mot décrit le mieux un ensemble de forts, cols, batteries et signaux qui fonctionnent les uns avec les autres ?",
        "choices": [
          "Rempart",
          "Réseau",
          "Citadelle"
        ],
        "answers": [
          "RESEAU"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations permettent de lire les ouvrages comme un réseau ? Sélectionne les deux.",
        "choices": [
          "La Tour Madeloc est un moulin à huile",
          "Les cols relient des secteurs situés à des hauteurs différentes",
          "Cosprons est présenté comme une galerie d’art",
          "Les forts et batteries forment plusieurs jalons du système défensif"
        ],
        "multiAnswers": [
          "Les forts et batteries forment plusieurs jalons du système défensif",
          "Les cols relient des secteurs situés à des hauteurs différentes"
        ],
        "explanation": "Les forts et batteries forment plusieurs jalons du système défensif. Les cols relient des secteurs situés à des hauteurs différentes."
      }
    }
  },
  {
    "id": "co-code-fauve",
    "icon": "🎨",
    "title": "Le Code Fauve",
    "tag": "Fauvisme • Couleur • Déambulation",
    "duration": "1 h 30 sur la fiche officielle • distance à remesurer • ≈ 1 h 45 – 2 h 15 avec le jeu",
    "difficulty": "Facile",
    "story": "Un nuancier fictif a perdu toutes ses couleurs. Chaque panneau du Chemin du Fauvisme donne un angle pour comprendre pourquoi Collioure a été un laboratoire pictural en 1905.",
    "final": "COULEUR",
    "steps": [
      {
        "name": "Panneau 1 — Collioure, 1905",
        "fact": "Le Chemin du Fauvisme s’appuie sur neuf reproductions d’œuvres de Matisse et Derain réalisées pendant l’été 1905.",
        "type": "numeric",
        "q": "Combien d’œuvres le parcours officiel annonce-t-il à découvrir ?",
        "answers": [
          "9",
          "neuf"
        ],
        "hint": "C’est moins de dix.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "numeric",
        "locationMode": "trail",
        "hint2": "Neuf.",
        "routeInstruction": "Repère le premier panneau sans bloquer le passage.",
        "audience": {
          "enfant": {
            "q": "En famille : Combien d’œuvres le parcours officiel annonce-t-il à découvrir ?",
            "answers": [
              "9",
              "neuf"
            ],
            "interaction": "numeric",
            "hint": "C’est moins de dix.",
            "hint2": "Neuf."
          },
          "adulte": {
            "q": "En autonomie : Combien d’œuvres le parcours officiel annonce-t-il à découvrir ?",
            "answers": [
              "9",
              "neuf"
            ],
            "interaction": "numeric",
            "hint": "C’est moins de dix.",
            "hint2": "Neuf."
          },
          "ado": {
            "q": "Combien d’œuvres le parcours officiel annonce-t-il à découvrir ?",
            "answers": [
              "9",
              "neuf"
            ],
            "interaction": "numeric",
            "hint": "C’est moins de dix.",
            "hint2": "Neuf."
          }
        },
        "validationFocus": "Confirmer nombre réel de panneaux encore présents et leur état en 2026.",
        "id": "co-code-fauve-s01"
      },
      {
        "name": "Le Faubourg — changer la couleur",
        "fact": "Le parcours présente notamment « Le Faubourg de Collioure » d’André Derain.",
        "type": "choice",
        "q": "Quel peintre est associé au panneau « Le Faubourg de Collioure » ?",
        "answers": [
          "andre derain",
          "andré derain",
          "Derain"
        ],
        "hint": "Ce n’est pas Matisse.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "André Derain.",
        "routeInstruction": "Suis le parcours urbain vers le panneau du Faubourg.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel peintre est associé au panneau « Le Faubourg de Collioure » ?",
            "answers": [
              "andre derain",
              "andré derain",
              "Derain"
            ],
            "interaction": "choice",
            "hint": "Ce n’est pas Matisse.",
            "hint2": "André Derain.",
            "choices": [
              "Aristide Maillol",
              "Henri Matisse",
              "André Derain",
              "Pablo Picasso"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel peintre est associé au panneau « Le Faubourg de Collioure » ?",
            "answers": [
              "andre derain",
              "andré derain",
              "Derain"
            ],
            "interaction": "text",
            "hint": "Ce n’est pas Matisse.",
            "hint2": "André Derain.",
            "choices": [
              "André Derain",
              "Henri Matisse",
              "Aristide Maillol",
              "Pablo Picasso"
            ]
          },
          "ado": {
            "q": "Quel peintre est associé au panneau « Le Faubourg de Collioure » ?",
            "answers": [
              "andre derain",
              "andré derain",
              "Derain"
            ],
            "choices": [
              "Pablo Picasso",
              "Henri Matisse",
              "Aristide Maillol",
              "André Derain"
            ],
            "interaction": "choice",
            "hint": "Ce n’est pas Matisse.",
            "hint2": "André Derain."
          }
        },
        "validationFocus": "Créer sur place une question d’observation sur cadrage/couleurs sans demander de reproduire une œuvre.",
        "choices": [
          "Aristide Maillol",
          "Henri Matisse",
          "André Derain",
          "Pablo Picasso"
        ],
        "id": "co-code-fauve-s02"
      },
      {
        "name": "Barques à Collioure — le motif",
        "fact": "La liste officielle comprend « Barques à Collioure, 1905 » d’Henri Matisse.",
        "type": "choice",
        "q": "Quel sujet donne son titre à cette œuvre ?",
        "answers": [
          "barques",
          "les barques",
          "Des barques"
        ],
        "hint": "Regarde la baie et le titre du panneau.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Les barques.",
        "routeInstruction": "Reste dans les espaces publics du front de baie.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel sujet donne son titre à cette œuvre ?",
            "answers": [
              "barques",
              "les barques",
              "Des barques"
            ],
            "interaction": "choice",
            "hint": "Regarde la baie et le titre du panneau.",
            "hint2": "Les barques.",
            "choices": [
              "Une forêt",
              "Une tour",
              "Des barques",
              "Un train"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel sujet donne son titre à cette œuvre ?",
            "answers": [
              "barques",
              "les barques",
              "Des barques"
            ],
            "interaction": "text",
            "hint": "Regarde la baie et le titre du panneau.",
            "hint2": "Les barques.",
            "choices": [
              "Des barques",
              "Une tour",
              "Un train",
              "Une forêt"
            ]
          },
          "ado": {
            "q": "Quel sujet donne son titre à cette œuvre ?",
            "answers": [
              "barques",
              "les barques",
              "Des barques"
            ],
            "choices": [
              "Une tour",
              "Un train",
              "Une forêt",
              "Des barques"
            ],
            "interaction": "choice",
            "hint": "Regarde la baie et le titre du panneau.",
            "hint2": "Les barques."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Une tour",
          "Une forêt",
          "Des barques",
          "Un train"
        ],
        "id": "co-code-fauve-s03"
      },
      {
        "name": "Le Phare — confronter peinture et réel",
        "fact": "Le parcours comprend « Le Phare de Collioure » d’André Derain.",
        "type": "choice",
        "q": "Quel type de repère côtier est au centre de ce titre ?",
        "answers": [
          "phare",
          "le phare",
          "Un phare"
        ],
        "hint": "Il guide depuis la côte.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le phare.",
        "routeInstruction": "Observe le paysage réel depuis le panneau correspondant.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de repère côtier est au centre de ce titre ?",
            "answers": [
              "phare",
              "le phare",
              "Un phare"
            ],
            "interaction": "choice",
            "hint": "Il guide depuis la côte.",
            "hint2": "Le phare.",
            "choices": [
              "Un dolmen",
              "Un cloître",
              "Un moulin",
              "Un phare"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de repère côtier est au centre de ce titre ?",
            "answers": [
              "phare",
              "le phare",
              "Un phare"
            ],
            "interaction": "text",
            "hint": "Il guide depuis la côte.",
            "hint2": "Le phare.",
            "choices": [
              "Un phare",
              "Un moulin",
              "Un dolmen",
              "Un cloître"
            ]
          },
          "ado": {
            "q": "Quel type de repère côtier est au centre de ce titre ?",
            "answers": [
              "phare",
              "le phare",
              "Un phare"
            ],
            "choices": [
              "Un dolmen",
              "Un cloître",
              "Un phare",
              "Un moulin"
            ],
            "interaction": "choice",
            "hint": "Il guide depuis la côte.",
            "hint2": "Le phare."
          }
        },
        "validationFocus": "Vérifier quel élément réel est visible depuis le panneau et construire la version terrain définitive.",
        "choices": [
          "Un cloître",
          "Un phare",
          "Un moulin",
          "Un dolmen"
        ],
        "id": "co-code-fauve-s04"
      },
      {
        "name": "Deux artistes — une même ville",
        "fact": "Matisse arrive à Collioure en mai 1905 puis invite André Derain à le rejoindre ; ils travaillent intensément en plein air.",
        "type": "multi",
        "q": "Quels deux artistes structurent ce parcours ?",
        "answers": [
          "matisse + derain"
        ],
        "hint": "Ils sont deux.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Matisse + Derain.",
        "routeInstruction": "Continue la déambulation entre les reproductions.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux artistes structurent ce parcours ?",
            "answers": [
              "matisse + derain"
            ],
            "interaction": "multi",
            "hint": "Ils sont deux.",
            "hint2": "Matisse + Derain.",
            "choices": [
              "André Derain",
              "Aristide Maillol",
              "Henri Matisse",
              "Claude Monet"
            ],
            "multiAnswers": [
              "Henri Matisse",
              "André Derain"
            ]
          },
          "adulte": {
            "q": "Quels deux artistes structurent ce parcours ?",
            "answers": [
              "matisse + derain"
            ],
            "interaction": "multi",
            "hint": "Ils sont deux.",
            "hint2": "Matisse + Derain.",
            "choices": [
              "Aristide Maillol",
              "Claude Monet",
              "Henri Matisse",
              "André Derain"
            ],
            "multiAnswers": [
              "Henri Matisse",
              "André Derain"
            ]
          },
          "ado": {
            "q": "Quels deux artistes structurent ce parcours ?",
            "answers": [
              "matisse + derain"
            ],
            "choices": [
              "Aristide Maillol",
              "Claude Monet",
              "Henri Matisse",
              "André Derain"
            ],
            "interaction": "multi",
            "hint": "Ils sont deux.",
            "hint2": "Matisse + Derain."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Claude Monet",
          "Aristide Maillol",
          "Henri Matisse",
          "André Derain"
        ],
        "multiAnswers": [
          "Henri Matisse",
          "André Derain"
        ],
        "id": "co-code-fauve-s05"
      },
      {
        "name": "La Moulade — sortir du cadre scolaire",
        "fact": "La liste officielle comprend aussi « La Moulade » de Matisse et « Les toits de Collioure ».",
        "type": "multi",
        "q": "Quels deux sujets appartiennent réellement à la liste du parcours ?",
        "answers": [
          "la moulade + les toits de collioure"
        ],
        "hint": "Les deux parlent de Collioure.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "La Moulade + Les toits.",
        "routeInstruction": "Suis les panneaux sans transformer la mission en questionnaire de musée.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux sujets appartiennent réellement à la liste du parcours ?",
            "answers": [
              "la moulade + les toits de collioure"
            ],
            "interaction": "multi",
            "hint": "Les deux parlent de Collioure.",
            "hint2": "La Moulade + Les toits.",
            "choices": [
              "La Moulade",
              "Le Mont-Saint-Michel",
              "Les toits de Collioure",
              "La Tour Eiffel"
            ],
            "multiAnswers": [
              "La Moulade",
              "Les toits de Collioure"
            ]
          },
          "adulte": {
            "q": "Quels deux sujets appartiennent réellement à la liste du parcours ?",
            "answers": [
              "la moulade + les toits de collioure"
            ],
            "interaction": "multi",
            "hint": "Les deux parlent de Collioure.",
            "hint2": "La Moulade + Les toits.",
            "choices": [
              "La Tour Eiffel",
              "Le Mont-Saint-Michel",
              "Les toits de Collioure",
              "La Moulade"
            ],
            "multiAnswers": [
              "La Moulade",
              "Les toits de Collioure"
            ]
          },
          "ado": {
            "q": "Quels deux sujets appartiennent réellement à la liste du parcours ?",
            "answers": [
              "la moulade + les toits de collioure"
            ],
            "choices": [
              "La Tour Eiffel",
              "Le Mont-Saint-Michel",
              "Les toits de Collioure",
              "La Moulade"
            ],
            "interaction": "multi",
            "hint": "Les deux parlent de Collioure.",
            "hint2": "La Moulade + Les toits."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Le Mont-Saint-Michel",
          "La Tour Eiffel",
          "Les toits de Collioure",
          "La Moulade"
        ],
        "multiAnswers": [
          "La Moulade",
          "Les toits de Collioure"
        ],
        "id": "co-code-fauve-s06"
      },
      {
        "name": "Village et mer — recomposer le regard",
        "fact": "La dernière liste officielle citée comprend « Collioure, le village et la mer, 1905 ».",
        "type": "choice",
        "q": "Quels deux grands éléments sont explicitement réunis dans ce titre ?",
        "answers": [
          "village et mer",
          "le village et la mer"
        ],
        "hint": "Lis le titre comme une synthèse.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le village et la mer.",
        "routeInstruction": "Choisis un point final où le vrai paysage peut être comparé au parcours artistique.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux grands éléments sont explicitement réunis dans ce titre ?",
            "answers": [
              "village et mer",
              "le village et la mer"
            ],
            "interaction": "choice",
            "hint": "Lis le titre comme une synthèse.",
            "hint2": "Le village et la mer.",
            "choices": [
              "La montagne et Paris",
              "La gare et l’aéroport",
              "Le désert et la neige",
              "Le village et la mer"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quels deux grands éléments sont explicitement réunis dans ce titre ?",
            "answers": [
              "village et mer",
              "le village et la mer"
            ],
            "interaction": "text",
            "hint": "Lis le titre comme une synthèse.",
            "hint2": "Le village et la mer.",
            "choices": [
              "Le village et la mer",
              "La montagne et Paris",
              "Le désert et la neige",
              "La gare et l’aéroport"
            ]
          },
          "ado": {
            "q": "Quels deux grands éléments sont explicitement réunis dans ce titre ?",
            "answers": [
              "village et mer",
              "le village et la mer"
            ],
            "choices": [
              "Le village et la mer",
              "La gare et l’aéroport",
              "La montagne et Paris",
              "Le désert et la neige"
            ],
            "interaction": "choice",
            "hint": "Lis le titre comme une synthèse.",
            "hint2": "Le village et la mer."
          }
        },
        "validationFocus": "Field-test final panorama and crowd flow.",
        "choices": [
          "Le désert et la neige",
          "La gare et l’aéroport",
          "Le village et la mer",
          "La montagne et Paris"
        ],
        "id": "co-code-fauve-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
    "safety": "Parcours urbain : prudence dans les ruelles et zones très fréquentées. Aucun panneau ne doit obliger à rester au milieu d’un passage.",
    "offline": true,
    "territoryId": "collioure",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": null,
      "distanceLabel": "À remesurer",
      "walkTime": "1 h 30",
      "gameTime": "≈ 1 h 45 – 2 h 15 avec le jeu",
      "ascentM": 8,
      "descentM": 9,
      "altMaxM": 8,
      "surface": "Ruelles et front de baie, parcours artistique urbain",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-time-elevation-distance-anomaly-field-measurement-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
      "note": "L’Office de tourisme annonce 1 h 30, +8 m / −9 m mais affiche 463,1 km, valeur manifestement incohérente pour cette déambulation de 9 œuvres. Explor’Action ne publie donc aucune distance avant mesure terrain.",
      "playerDistance": "À remesurer",
      "playerAscent": "+8 m / −9 m (fiche officielle)",
      "playerWalk": "1 h 30 de marche officielle",
      "playerTerrain": "Ruelles et front de baie, parcours artistique urbain",
      "playerNote": "Durée et faibles dénivelés documentés ; distance volontairement masquée jusqu’à remesure car la fiche officielle contient une anomalie manifeste.",
      "routeType": "Boucle",
      "officialBasis": "Chemins du Fauvisme",
      "durationLabel": "1 h 30 de marche officielle • ≈ 1 h 45 – 2 h 15 avec le jeu"
    },
    "teaser": "Ne cherche pas les couleurs dans une fiche : marche de panneau en panneau et compare les œuvres au paysage réel.",
    "briefing": "FAFA a tracé neuf fenêtres dans son carnet. À travers chacune, le paysage change de formes et de couleurs. Dans les rues de Collioure, confronte les reproductions à ce que tu vois ; retrouve la liberté des peintres sans chercher à reproduire mécaniquement le réel. À la dernière page, explique ce que leur regard a transformé.",
    "objective": "Débloquer sept fragments de lecture du Fauvisme et trouver ce que les peintres ont libéré.",
    "ending": "COULEUR. Le Fauvisme n’efface pas Collioure : il transforme la façon de traduire sa lumière, ses barques, ses toits et sa mer.",
    "territoryFragment": "COULEUR",
    "cardTerrain": "Ruelles et front de baie, parcours artistique urbain",
    "cardTime": "≈ 1 h 45 – 2 h 15 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "À remesurer"
      ],
      [
        "↗",
        "+8 m / −9 m"
      ],
      [
        "⏱",
        "1 h 30 (fiche officielle)"
      ]
    ],
    "storyBeats": [
      {
        "title": "Neuf fenêtres",
        "text": "Le parcours transforme les rues en galerie."
      },
      {
        "title": "Derain entre en scène",
        "text": "Un même village produit des regards différents."
      },
      {
        "title": "Les barques comme motif",
        "text": "Le quotidien devient sujet de peinture."
      },
      {
        "title": "Le phare déplacé par le regard",
        "text": "Le repère réel change dans la toile."
      },
      {
        "title": "Deux artistes",
        "text": "La révolution visuelle est aussi un dialogue."
      },
      {
        "title": "Le village se fragmente",
        "text": "Toits, criques et rues deviennent des morceaux de composition."
      },
      {
        "title": "Village et mer réunis",
        "text": "Le paysage réel redevient le grand final."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le nuancier perdu est fictif. Les neuf œuvres et le contexte 1905 sont sourcés. La distance affichée par l’Office étant manifestement erronée, la métrique doit être remesurée avant publication.",
    "finalPrompt": "Quel mot est au cœur d’un mouvement qui libère les tons et transforme la lumière en langage ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Pas seulement dessiner",
        "text": "Le sujet réel reste reconnaissable, mais son traitement change."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Une révolution visuelle",
        "text": "Matisse et Derain expérimentent surtout par les tons."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Le nuancier perdu",
        "text": "Le mot final est ce que le carnet fictif avait perdu."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quels artistes ont changé le regard porté sur Collioure ?",
        "choices": [
          "Matisse et Derain",
          "Maillol et Manolo Valiente",
          "Lacaze-Duthiers et Miro"
        ],
        "answers": [
          "Matisse et Derain"
        ],
        "explanation": "Matisse et Derain — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot est au cœur d’un mouvement qui libère les tons et transforme la lumière en langage ?",
        "answers": [
          "COULEUR"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux conclusions expliquent ce que les peintres font du paysage réel ? Sélectionne les deux.",
        "choices": [
          "Le Fauvisme est présenté comme une technique de fortification",
          "Les reproductions permettent de confronter un motif peint au paysage",
          "Le phare est uniquement un motif de sculpture romane",
          "Les choix de couleur modifient la lecture du réel"
        ],
        "multiAnswers": [
          "Les reproductions permettent de confronter un motif peint au paysage",
          "Les choix de couleur modifient la lecture du réel"
        ],
        "explanation": "Les reproductions permettent de confronter un motif peint au paysage. Les choix de couleur modifient la lecture du réel."
      }
    }
  },
  {
    "id": "co-hauts-toits",
    "icon": "⛰️",
    "title": "Au-dessus des Toits",
    "tag": "Vignes • Panorama • Patrimoine",
    "duration": "3 h 02 de marche officielle • ≈ 4 h 15 – 5 h avec le jeu",
    "difficulty": "Intermédiaire",
    "story": "Une carte fictive de Collioure a perdu ses courbes de niveau. Pour la reconstruire, il faut quitter les quais, traverser les terrasses, lire les hauteurs puis retrouver la mer.",
    "final": "RELIEF",
    "steps": [
      {
        "name": "Rue du Temple — quitter la baie",
        "fact": "La boucle quitte le centre par la rue du Temple, passe sous la voie ferrée puis suit la rue de la Galère vers Consolation.",
        "type": "sequence",
        "q": "Remets les trois repères du départ dans l’ordre.",
        "answers": [
          "Rue du Temple > Passage sous la voie ferrée > Rue de la Galère"
        ],
        "hint": "Le Temple vient en premier.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Temple → voie ferrée → Galère.",
        "routeInstruction": "Suis le chemin de Consolation indiqué par la fiche officielle.",
        "audience": {
          "enfant": {
            "q": "En famille : Remets les trois repères du départ dans l’ordre.",
            "answers": [
              "Rue du Temple > Passage sous la voie ferrée > Rue de la Galère"
            ],
            "interaction": "sequence",
            "hint": "Le Temple vient en premier.",
            "hint2": "Temple → voie ferrée → Galère.",
            "choices": [
              "Passage sous la voie ferrée",
              "Rue de la Galère",
              "Rue du Temple"
            ],
            "sequence": [
              "Rue du Temple",
              "Passage sous la voie ferrée",
              "Rue de la Galère"
            ]
          },
          "adulte": {
            "q": "Remets les trois repères du départ dans l’ordre.",
            "answers": [
              "Rue du Temple > Passage sous la voie ferrée > Rue de la Galère"
            ],
            "interaction": "sequence",
            "hint": "Le Temple vient en premier.",
            "hint2": "Temple → voie ferrée → Galère.",
            "choices": [
              "Rue de la Galère",
              "Passage sous la voie ferrée",
              "Rue du Temple"
            ],
            "sequence": [
              "Rue du Temple",
              "Passage sous la voie ferrée",
              "Rue de la Galère"
            ]
          },
          "ado": {
            "q": "Remets les trois repères du départ dans l’ordre.",
            "answers": [
              "Rue du Temple > Passage sous la voie ferrée > Rue de la Galère"
            ],
            "choices": [
              "Rue de la Galère",
              "Passage sous la voie ferrée",
              "Rue du Temple"
            ],
            "interaction": "sequence",
            "hint": "Le Temple vient en premier.",
            "hint2": "Temple → voie ferrée → Galère."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Rue de la Galère",
          "Rue du Temple",
          "Passage sous la voie ferrée"
        ],
        "sequence": [
          "Rue du Temple",
          "Passage sous la voie ferrée",
          "Rue de la Galère"
        ],
        "id": "co-hauts-toits-s01"
      },
      {
        "name": "Vignes en terrasses — lire la pente",
        "fact": "La randonnée s’élève au milieu des vignes en terrasses en quittant le bourg.",
        "type": "choice",
        "q": "Quelle forme d’agriculture accompagne la montée ?",
        "answers": [
          "vignes en terrasses",
          "vignoble en terrasses",
          "vignes",
          "Des vignes en terrasses"
        ],
        "hint": "Les murs retiennent des niveaux successifs.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Les vignes en terrasses.",
        "routeInstruction": "Reste sur la petite route et les sentiers autorisés.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelle forme d’agriculture accompagne la montée ?",
            "answers": [
              "vignes en terrasses",
              "vignoble en terrasses",
              "vignes",
              "Des vignes en terrasses"
            ],
            "interaction": "choice",
            "hint": "Les murs retiennent des niveaux successifs.",
            "hint2": "Les vignes en terrasses.",
            "choices": [
              "Des rizières",
              "Une plaine céréalière",
              "Des vignes en terrasses",
              "Un verger urbain"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quelle forme d’agriculture accompagne la montée ?",
            "answers": [
              "vignes en terrasses",
              "vignoble en terrasses",
              "vignes",
              "Des vignes en terrasses"
            ],
            "interaction": "text",
            "hint": "Les murs retiennent des niveaux successifs.",
            "hint2": "Les vignes en terrasses.",
            "choices": [
              "Des vignes en terrasses",
              "Des rizières",
              "Une plaine céréalière",
              "Un verger urbain"
            ]
          },
          "ado": {
            "q": "Quelle forme d’agriculture accompagne la montée ?",
            "answers": [
              "vignes en terrasses",
              "vignoble en terrasses",
              "vignes",
              "Des vignes en terrasses"
            ],
            "choices": [
              "Des rizières",
              "Un verger urbain",
              "Une plaine céréalière",
              "Des vignes en terrasses"
            ],
            "interaction": "choice",
            "hint": "Les murs retiennent des niveaux successifs.",
            "hint2": "Les vignes en terrasses."
          }
        },
        "validationFocus": "Construire une observation réelle des terrasses sans entrée dans les parcelles.",
        "choices": [
          "Des vignes en terrasses",
          "Un verger urbain",
          "Des rizières",
          "Une plaine céréalière"
        ],
        "id": "co-hauts-toits-s02"
      },
      {
        "name": "Notre-Dame-de-Consolation — le seuil calme",
        "fact": "L’ermitage Notre-Dame-de-Consolation figure parmi les grands repères de la randonnée.",
        "type": "choice",
        "q": "Quel type de lieu patrimonial marque cette partie de la montée ?",
        "answers": [
          "ermitage",
          "un ermitage",
          "notre dame de consolation"
        ],
        "hint": "Le nom est Notre-Dame-de-Consolation.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un ermitage.",
        "routeInstruction": "Rejoins le secteur de Consolation en respectant les accès.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de lieu patrimonial marque cette partie de la montée ?",
            "answers": [
              "ermitage",
              "un ermitage",
              "notre dame de consolation"
            ],
            "interaction": "choice",
            "hint": "Le nom est Notre-Dame-de-Consolation.",
            "hint2": "Un ermitage.",
            "choices": [
              "Un port industriel",
              "Un ermitage",
              "Un phare",
              "Un dolmen"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de lieu patrimonial marque cette partie de la montée ?",
            "answers": [
              "ermitage",
              "un ermitage",
              "notre dame de consolation"
            ],
            "interaction": "text",
            "hint": "Le nom est Notre-Dame-de-Consolation.",
            "hint2": "Un ermitage.",
            "choices": [
              "Un ermitage",
              "Un port industriel",
              "Un phare",
              "Un dolmen"
            ]
          },
          "ado": {
            "q": "Quel type de lieu patrimonial marque cette partie de la montée ?",
            "answers": [
              "ermitage",
              "un ermitage",
              "notre dame de consolation"
            ],
            "choices": [
              "Un phare",
              "Un ermitage",
              "Un port industriel",
              "Un dolmen"
            ],
            "interaction": "choice",
            "hint": "Le nom est Notre-Dame-de-Consolation.",
            "hint2": "Un ermitage."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un dolmen",
          "Un ermitage",
          "Un port industriel",
          "Un phare"
        ],
        "id": "co-hauts-toits-s03"
      },
      {
        "name": "Table d’orientation — reprendre la baie",
        "fact": "La fiche de randonnée associe une table d’orientation aux hauts de Collioure.",
        "type": "choice",
        "q": "Quel outil de terrain sert à nommer ce que l’on voit dans le panorama ?",
        "answers": [
          "table d orientation",
          "table d’orientation",
          "Une table d’orientation"
        ],
        "hint": "Elle met des noms sur l’horizon.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "La table d’orientation.",
        "routeInstruction": "Utilise la table si elle est accessible sans quitter le tracé.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel outil de terrain sert à nommer ce que l’on voit dans le panorama ?",
            "answers": [
              "table d orientation",
              "table d’orientation",
              "Une table d’orientation"
            ],
            "interaction": "choice",
            "hint": "Elle met des noms sur l’horizon.",
            "hint2": "La table d’orientation.",
            "choices": [
              "Un feu tricolore",
              "Une borne de quai",
              "Une table d’orientation",
              "Une vitrine"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel outil de terrain sert à nommer ce que l’on voit dans le panorama ?",
            "answers": [
              "table d orientation",
              "table d’orientation",
              "Une table d’orientation"
            ],
            "interaction": "text",
            "hint": "Elle met des noms sur l’horizon.",
            "hint2": "La table d’orientation.",
            "choices": [
              "Une table d’orientation",
              "Un feu tricolore",
              "Une borne de quai",
              "Une vitrine"
            ]
          },
          "ado": {
            "q": "Quel outil de terrain sert à nommer ce que l’on voit dans le panorama ?",
            "answers": [
              "table d orientation",
              "table d’orientation",
              "Une table d’orientation"
            ],
            "choices": [
              "Une borne de quai",
              "Un feu tricolore",
              "Une table d’orientation",
              "Une vitrine"
            ],
            "interaction": "choice",
            "hint": "Elle met des noms sur l’horizon.",
            "hint2": "La table d’orientation."
          }
        },
        "validationFocus": "Vérifier présence, état et panorama réellement lisible.",
        "choices": [
          "Une borne de quai",
          "Une table d’orientation",
          "Un feu tricolore",
          "Une vitrine"
        ],
        "id": "co-hauts-toits-s04"
      },
      {
        "name": "Fort Dugommier — le paysage se défend",
        "fact": "Fort Dugommier est un repère documenté de cette boucle des hauteurs.",
        "type": "choice",
        "q": "Quel type d’ouvrage apparaît sur la partie haute ?",
        "answers": [
          "fort",
          "fort dugommier",
          "un fort"
        ],
        "hint": "Dugommier.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un fort.",
        "routeInstruction": "Observe depuis l’espace autorisé ; aucune entrée dans un ouvrage fermé.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type d’ouvrage apparaît sur la partie haute ?",
            "answers": [
              "fort",
              "fort dugommier",
              "un fort"
            ],
            "interaction": "choice",
            "hint": "Dugommier.",
            "hint2": "Un fort.",
            "choices": [
              "Un casino",
              "Un aquarium",
              "Une abbaye",
              "Un fort"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type d’ouvrage apparaît sur la partie haute ?",
            "answers": [
              "fort",
              "fort dugommier",
              "un fort"
            ],
            "interaction": "text",
            "hint": "Dugommier.",
            "hint2": "Un fort.",
            "choices": [
              "Un fort",
              "Une abbaye",
              "Un aquarium",
              "Un casino"
            ]
          },
          "ado": {
            "q": "Quel type d’ouvrage apparaît sur la partie haute ?",
            "answers": [
              "fort",
              "fort dugommier",
              "un fort"
            ],
            "choices": [
              "Une abbaye",
              "Un aquarium",
              "Un fort",
              "Un casino"
            ],
            "interaction": "choice",
            "hint": "Dugommier.",
            "hint2": "Un fort."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un fort",
          "Une abbaye",
          "Un aquarium",
          "Un casino"
        ],
        "id": "co-hauts-toits-s05"
      },
      {
        "name": "Moulin — amorcer la descente",
        "fact": "Le retour officiel passe au niveau du moulin puis descend par une série d’escaliers vers le musée d’Art moderne.",
        "type": "sequence",
        "q": "Quel ordre correspond au retour vers la ville ?",
        "answers": [
          "Moulin > Escaliers > Musée d’Art moderne"
        ],
        "hint": "Le moulin vient avant les escaliers.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Moulin → escaliers → musée.",
        "routeInstruction": "Redescends par le cheminement officiel.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ordre correspond au retour vers la ville ?",
            "answers": [
              "Moulin > Escaliers > Musée d’Art moderne"
            ],
            "interaction": "sequence",
            "hint": "Le moulin vient avant les escaliers.",
            "hint2": "Moulin → escaliers → musée.",
            "choices": [
              "Musée d’Art moderne",
              "Escaliers",
              "Moulin"
            ],
            "sequence": [
              "Moulin",
              "Escaliers",
              "Musée d’Art moderne"
            ]
          },
          "adulte": {
            "q": "Quel ordre correspond au retour vers la ville ?",
            "answers": [
              "Moulin > Escaliers > Musée d’Art moderne"
            ],
            "interaction": "sequence",
            "hint": "Le moulin vient avant les escaliers.",
            "hint2": "Moulin → escaliers → musée.",
            "choices": [
              "Musée d’Art moderne",
              "Escaliers",
              "Moulin"
            ],
            "sequence": [
              "Moulin",
              "Escaliers",
              "Musée d’Art moderne"
            ]
          },
          "ado": {
            "q": "Quel ordre correspond au retour vers la ville ?",
            "answers": [
              "Moulin > Escaliers > Musée d’Art moderne"
            ],
            "choices": [
              "Musée d’Art moderne",
              "Escaliers",
              "Moulin"
            ],
            "interaction": "sequence",
            "hint": "Le moulin vient avant les escaliers.",
            "hint2": "Moulin → escaliers → musée."
          }
        },
        "validationFocus": "Audit marches, glissance, fatigue et fréquentation.",
        "choices": [
          "Escaliers",
          "Moulin",
          "Musée d’Art moderne"
        ],
        "sequence": [
          "Moulin",
          "Escaliers",
          "Musée d’Art moderne"
        ],
        "id": "co-hauts-toits-s06"
      },
      {
        "name": "Anse de la Balette — retrouver la mer",
        "fact": "Après le musée, la fiche rejoint les quais de l’Anse de la Balette puis revient vers le point de départ.",
        "type": "choice",
        "q": "Quel milieu retrouve-t-on en fin de boucle ?",
        "answers": [
          "mer",
          "littoral",
          "la mer"
        ],
        "hint": "La boucle redescend jusqu’aux quais.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "La mer.",
        "routeInstruction": "Termine par les quais et le retour urbain.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel milieu retrouve-t-on en fin de boucle ?",
            "answers": [
              "mer",
              "littoral",
              "la mer"
            ],
            "interaction": "choice",
            "hint": "La boucle redescend jusqu’aux quais.",
            "hint2": "La mer.",
            "choices": [
              "Une forêt fermée",
              "Une haute crête",
              "Un lac alpin",
              "La mer"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel milieu retrouve-t-on en fin de boucle ?",
            "answers": [
              "mer",
              "littoral",
              "la mer"
            ],
            "interaction": "text",
            "hint": "La boucle redescend jusqu’aux quais.",
            "hint2": "La mer.",
            "choices": [
              "La mer",
              "Une haute crête",
              "Une forêt fermée",
              "Un lac alpin"
            ]
          },
          "ado": {
            "q": "Quel milieu retrouve-t-on en fin de boucle ?",
            "answers": [
              "mer",
              "littoral",
              "la mer"
            ],
            "choices": [
              "Un lac alpin",
              "Une forêt fermée",
              "La mer",
              "Une haute crête"
            ],
            "interaction": "choice",
            "hint": "La boucle redescend jusqu’aux quais.",
            "hint2": "La mer."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "La mer",
          "Un lac alpin",
          "Une forêt fermée",
          "Une haute crête"
        ],
        "id": "co-hauts-toits-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
    "safety": "Randonnée de 9,6 km et +401 m. Eau, chaussures adaptées, protection solaire. Prudence dans les escaliers et sur les chemins. Respect des vignes et propriétés.",
    "offline": true,
    "territoryId": "collioure",
    "route": {
      "level": "intermédiaire",
      "levelLabel": "Intermédiaire",
      "distanceKm": 9.6,
      "distanceLabel": "9,6 km",
      "walkTime": "3 h 02",
      "gameTime": "≈ 4 h 15 – 5 h avec le jeu",
      "ascentM": 401,
      "descentM": 401,
      "altMaxM": 246,
      "surface": "Ruelles, vignes en terrasses, chemins, ermitage, forts et retour urbain",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/les-hauts-de-collioure/",
      "note": "Métriques reprises de la fiche officielle ; géofences, observabilité et temps avec jeu restent à reconnaître.",
      "playerDistance": "9,6 km",
      "playerAscent": "+401 m / −401 m",
      "playerWalk": "3 h 02 de marche officielle",
      "playerTerrain": "Ruelles, vignes en terrasses, chemins, ermitage, forts et retour urbain",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Les Hauts de Collioure",
      "durationLabel": "3 h 02 de marche officielle • ≈ 4 h 15 – 5 h avec le jeu"
    },
    "teaser": "Prends de la hauteur au-dessus de Collioure et découvre comment vignes, ermitage, forts et moulin organisent le paysage.",
    "briefing": "Au bord de la baie, FAFA a commencé une coupe du paysage, mais elle s’arrête au niveau des toits. Gagne les repères des hauteurs, observe les terrasses et le changement de point de vue, puis reviens vers la mer. Ton dessin imaginaire devra expliquer comment la pente organise les chemins et les monuments.",
    "objective": "Lire sept transformations du paysage entre baie et hauteurs.",
    "ending": "RELIEF. À Collioure, la mer n’est jamais séparée des pentes : les terrasses, les forts et les chemins dessinent ensemble le paysage.",
    "territoryFragment": "RELIEF",
    "cardTerrain": "Ruelles, vignes en terrasses, chemins, ermitage, forts et retour urbain",
    "cardTime": "≈ 4 h 15 – 5 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "9,6 km"
      ],
      [
        "↗",
        "+401 m / −401 m"
      ],
      [
        "⏱",
        "3 h 02 de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Quitter la baie",
        "text": "Les ruelles deviennent une rampe vers les hauteurs."
      },
      {
        "title": "La pente cultivée",
        "text": "Les terrasses montrent comment l’homme travaille le relief."
      },
      {
        "title": "Une halte sur la montée",
        "text": "Consolation apporte un autre usage de la montagne."
      },
      {
        "title": "Nommer l’horizon",
        "text": "La table d’orientation transforme la vue en carte."
      },
      {
        "title": "Défendre depuis le haut",
        "text": "Dugommier utilise le relief comme avantage."
      },
      {
        "title": "Redescendre par les traces humaines",
        "text": "Moulin et escaliers reconduisent vers la ville."
      },
      {
        "title": "La mer retrouvée",
        "text": "L’anse clôt la lecture verticale du territoire."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "La carte aux courbes effacées est fictive. Les lieux et métriques viennent de la fiche officielle ; les points de jeu exacts restent à reconnaître.",
    "finalPrompt": "Quel mot désigne la forme du terrain que la mission t’a fait lire en montant puis en redescendant ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Des niveaux",
        "text": "Les vignes sont installées en terrasses."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Prendre de la hauteur",
        "text": "Panorama et fort dépendent de la position."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Monter / descendre",
        "text": "Le mot final décrit la forme du terrain."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Recompose le trajet depuis les terrasses jusqu’au retour à la mer.",
      "sequence": [
        "Vignes en terrasses — lire la pente",
        "Fort Dugommier — le paysage se défend",
        "Anse de la Balette — retrouver la mer"
      ],
      "choices": [
        "Fort Dugommier — le paysage se défend",
        "Anse de la Balette — retrouver la mer",
        "Vignes en terrasses — lire la pente"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel élément permet de lire les noms des lieux dans le panorama ?",
        "choices": [
          "La table d’orientation",
          "Le moulin",
          "La rue du Temple"
        ],
        "answers": [
          "La table d’orientation"
        ],
        "explanation": "La table d’orientation — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Recompose le trajet depuis les terrasses jusqu’au retour à la mer.",
        "sequence": [
          "Vignes en terrasses — lire la pente",
          "Fort Dugommier — le paysage se défend",
          "Anse de la Balette — retrouver la mer"
        ],
        "choices": [
          "Fort Dugommier — le paysage se défend",
          "Anse de la Balette — retrouver la mer",
          "Vignes en terrasses — lire la pente"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations expliquent la relation entre les pentes et la lecture du paysage ? Sélectionne les deux.",
        "choices": [
          "La table d’orientation permet de relier le paysage aux repères nommés",
          "Les vignes en terrasses montrent une adaptation à la pente",
          "Le parcours reste au même niveau que la baie",
          "L’ermitage est le nom d’une batterie militaire"
        ],
        "multiAnswers": [
          "Les vignes en terrasses montrent une adaptation à la pente",
          "La table d’orientation permet de relier le paysage aux repères nommés"
        ],
        "explanation": "Les vignes en terrasses montrent une adaptation à la pente. La table d’orientation permet de relier le paysage aux repères nommés."
      }
    }
  },
  {
    "id": "co-signal-madeloc",
    "icon": "📡",
    "title": "Le Signal de la Madeloc",
    "tag": "Crêtes • Signal • Panorama",
    "duration": "6 h 30 de marche officielle • ≈ 8 h–9 h 30 avec le jeu",
    "difficulty": "Difficile",
    "story": "Un message fictif semble avoir été envoyé depuis la crête, mais il manque les relais. Le joueur doit reconstruire une chaîne faite de lieux spirituels, positions militaires, cols et panorama.",
    "final": "SIGNAL",
    "steps": [
      {
        "name": "Collioure — le départ bas",
        "fact": "La randonnée part du front de mer puis quitte le bourg par la rue du Temple, la voie ferrée et le chemin de Consolation.",
        "type": "sequence",
        "q": "Quel ordre fait passer de la baie aux pentes ?",
        "answers": [
          "Front de mer > Rue du Temple > Chemin de Consolation"
        ],
        "hint": "La mer est le point bas.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Front de mer → rue du Temple → Consolation.",
        "routeInstruction": "Suis l’itinéraire officiel en quittant le bourg.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ordre fait passer de la baie aux pentes ?",
            "answers": [
              "Front de mer > Rue du Temple > Chemin de Consolation"
            ],
            "interaction": "sequence",
            "hint": "La mer est le point bas.",
            "hint2": "Front de mer → rue du Temple → Consolation.",
            "choices": [
              "Rue du Temple",
              "Chemin de Consolation",
              "Front de mer"
            ],
            "sequence": [
              "Front de mer",
              "Rue du Temple",
              "Chemin de Consolation"
            ]
          },
          "adulte": {
            "q": "Quel ordre fait passer de la baie aux pentes ?",
            "answers": [
              "Front de mer > Rue du Temple > Chemin de Consolation"
            ],
            "interaction": "sequence",
            "hint": "La mer est le point bas.",
            "hint2": "Front de mer → rue du Temple → Consolation.",
            "choices": [
              "Front de mer",
              "Chemin de Consolation",
              "Rue du Temple"
            ],
            "sequence": [
              "Front de mer",
              "Rue du Temple",
              "Chemin de Consolation"
            ]
          },
          "ado": {
            "q": "Quel ordre fait passer de la baie aux pentes ?",
            "answers": [
              "Front de mer > Rue du Temple > Chemin de Consolation"
            ],
            "choices": [
              "Front de mer",
              "Chemin de Consolation",
              "Rue du Temple"
            ],
            "interaction": "sequence",
            "hint": "La mer est le point bas.",
            "hint2": "Front de mer → rue du Temple → Consolation."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Rue du Temple",
          "Chemin de Consolation",
          "Front de mer"
        ],
        "sequence": [
          "Front de mer",
          "Rue du Temple",
          "Chemin de Consolation"
        ],
        "id": "co-signal-madeloc-s01"
      },
      {
        "name": "Consolation — spiritualité dans le massif",
        "fact": "Notre-Dame-de-Consolation est l’un des repères majeurs avant la montée vers les crêtes de Madeloc.",
        "type": "choice",
        "q": "Quel type de site précède la haute montagne ?",
        "answers": [
          "ermitage",
          "un ermitage"
        ],
        "hint": "Notre-Dame-de-Consolation.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un ermitage.",
        "routeInstruction": "Respecte les lieux et reste sur les accès autorisés.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de site précède la haute montagne ?",
            "answers": [
              "ermitage",
              "un ermitage"
            ],
            "interaction": "choice",
            "hint": "Notre-Dame-de-Consolation.",
            "hint2": "Un ermitage.",
            "choices": [
              "Un aérodrome",
              "Un port de commerce",
              "Un ermitage",
              "Un dolmen"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de site précède la haute montagne ?",
            "answers": [
              "ermitage",
              "un ermitage"
            ],
            "interaction": "text",
            "hint": "Notre-Dame-de-Consolation.",
            "hint2": "Un ermitage.",
            "choices": [
              "Un ermitage",
              "Un port de commerce",
              "Un aérodrome",
              "Un dolmen"
            ]
          },
          "ado": {
            "q": "Quel type de site précède la haute montagne ?",
            "answers": [
              "ermitage",
              "un ermitage"
            ],
            "choices": [
              "Un aérodrome",
              "Un port de commerce",
              "Un ermitage",
              "Un dolmen"
            ],
            "interaction": "choice",
            "hint": "Notre-Dame-de-Consolation.",
            "hint2": "Un ermitage."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un port de commerce",
          "Un dolmen",
          "Un ermitage",
          "Un aérodrome"
        ],
        "id": "co-signal-madeloc-s02"
      },
      {
        "name": "Batterie 500 — l’empreinte militaire",
        "fact": "La fiche du massif mentionne la Batterie 500 parmi les points patrimoniaux du parcours.",
        "type": "choice",
        "q": "Quel mot décrit ce type d’ouvrage ?",
        "answers": [
          "batterie",
          "batterie militaire",
          "une batterie",
          "Une batterie militaire"
        ],
        "hint": "Elle appartient au vocabulaire défensif.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Une batterie militaire.",
        "routeInstruction": "Aucune entrée dans des structures non sécurisées.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel mot décrit ce type d’ouvrage ?",
            "answers": [
              "batterie",
              "batterie militaire",
              "une batterie",
              "Une batterie militaire"
            ],
            "interaction": "choice",
            "hint": "Elle appartient au vocabulaire défensif.",
            "hint2": "Une batterie militaire.",
            "choices": [
              "Un lavoir",
              "Une batterie militaire",
              "Un marché",
              "Un monastère"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel mot décrit ce type d’ouvrage ?",
            "answers": [
              "batterie",
              "batterie militaire",
              "une batterie",
              "Une batterie militaire"
            ],
            "interaction": "text",
            "hint": "Elle appartient au vocabulaire défensif.",
            "hint2": "Une batterie militaire.",
            "choices": [
              "Une batterie militaire",
              "Un monastère",
              "Un marché",
              "Un lavoir"
            ]
          },
          "ado": {
            "q": "Quel mot décrit ce type d’ouvrage ?",
            "answers": [
              "batterie",
              "batterie militaire",
              "une batterie",
              "Une batterie militaire"
            ],
            "choices": [
              "Un monastère",
              "Une batterie militaire",
              "Un marché",
              "Un lavoir"
            ],
            "interaction": "choice",
            "hint": "Elle appartient au vocabulaire défensif.",
            "hint2": "Une batterie militaire."
          }
        },
        "validationFocus": "Vérifier précisément visibilité et statut d’accès.",
        "choices": [
          "Une batterie militaire",
          "Un monastère",
          "Un marché",
          "Un lavoir"
        ],
        "id": "co-signal-madeloc-s03"
      },
      {
        "name": "Col de la Serre — le territoire s’ouvre",
        "fact": "Le col de la Serre figure parmi les repères du massif avant les secteurs de Taillefer et Madeloc.",
        "type": "choice",
        "q": "Quel type de forme de relief est un « col » ?",
        "answers": [
          "passage entre reliefs",
          "passage",
          "un passage",
          "Un passage entre reliefs"
        ],
        "hint": "C’est un point de passage en hauteur.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un passage entre reliefs.",
        "routeInstruction": "Suis le balisage sans couper les lacets.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de forme de relief est un « col » ?",
            "answers": [
              "passage entre reliefs",
              "passage",
              "un passage",
              "Un passage entre reliefs"
            ],
            "interaction": "choice",
            "hint": "C’est un point de passage en hauteur.",
            "hint2": "Un passage entre reliefs.",
            "choices": [
              "Une grotte marine",
              "Une plage",
              "Un quai",
              "Un passage entre reliefs"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de forme de relief est un « col » ?",
            "answers": [
              "passage entre reliefs",
              "passage",
              "un passage",
              "Un passage entre reliefs"
            ],
            "interaction": "text",
            "hint": "C’est un point de passage en hauteur.",
            "hint2": "Un passage entre reliefs.",
            "choices": [
              "Un passage entre reliefs",
              "Une plage",
              "Un quai",
              "Une grotte marine"
            ]
          },
          "ado": {
            "q": "Quel type de forme de relief est un « col » ?",
            "answers": [
              "passage entre reliefs",
              "passage",
              "un passage",
              "Un passage entre reliefs"
            ],
            "choices": [
              "Un quai",
              "Une plage",
              "Un passage entre reliefs",
              "Une grotte marine"
            ],
            "interaction": "choice",
            "hint": "C’est un point de passage en hauteur.",
            "hint2": "Un passage entre reliefs."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Une grotte marine",
          "Un passage entre reliefs",
          "Un quai",
          "Une plage"
        ],
        "id": "co-signal-madeloc-s04"
      },
      {
        "name": "Taillefer — approcher le signal",
        "fact": "La Batterie de Taillefer fait partie du réseau de repères militaires avant la Tour Madeloc.",
        "type": "sequence",
        "q": "Quel enchaînement logique mène au signal majeur ?",
        "answers": [
          "Batterie de Taillefer > Tour de la Madeloc"
        ],
        "hint": "La batterie précède la tour.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Taillefer → Madeloc.",
        "routeInstruction": "Poursuis selon l’itinéraire officiel et les conditions du jour.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel enchaînement logique mène au signal majeur ?",
            "answers": [
              "Batterie de Taillefer > Tour de la Madeloc"
            ],
            "interaction": "sequence",
            "hint": "La batterie précède la tour.",
            "hint2": "Taillefer → Madeloc.",
            "choices": [
              "Tour de la Madeloc",
              "Batterie de Taillefer"
            ],
            "sequence": [
              "Batterie de Taillefer",
              "Tour de la Madeloc"
            ]
          },
          "adulte": {
            "q": "Quel enchaînement logique mène au signal majeur ?",
            "answers": [
              "Batterie de Taillefer > Tour de la Madeloc"
            ],
            "interaction": "sequence",
            "hint": "La batterie précède la tour.",
            "hint2": "Taillefer → Madeloc.",
            "choices": [
              "Tour de la Madeloc",
              "Batterie de Taillefer"
            ],
            "sequence": [
              "Batterie de Taillefer",
              "Tour de la Madeloc"
            ]
          },
          "ado": {
            "q": "Quel enchaînement logique mène au signal majeur ?",
            "answers": [
              "Batterie de Taillefer > Tour de la Madeloc"
            ],
            "choices": [
              "Tour de la Madeloc",
              "Batterie de Taillefer"
            ],
            "interaction": "sequence",
            "hint": "La batterie précède la tour.",
            "hint2": "Taillefer → Madeloc."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Tour de la Madeloc",
          "Batterie de Taillefer"
        ],
        "sequence": [
          "Batterie de Taillefer",
          "Tour de la Madeloc"
        ],
        "id": "co-signal-madeloc-s05"
      },
      {
        "name": "Tour de la Madeloc — trois baies",
        "fact": "Depuis la Madeloc, l’Office souligne le panorama sur Collioure, Port-Vendres et Banyuls.",
        "type": "multi",
        "q": "Quelles trois communes côtières sont explicitement citées dans le panorama ?",
        "answers": [
          "collioure + port-vendres + banyuls"
        ],
        "hint": "Trois étapes de la Côte Vermeille.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Collioure + Port-Vendres + Banyuls-sur-Mer.",
        "routeInstruction": "N’atteins la tour que si l’accès, la météo et le vent sont compatibles.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelles trois communes côtières sont explicitement citées dans le panorama ?",
            "answers": [
              "collioure + port-vendres + banyuls"
            ],
            "interaction": "multi",
            "hint": "Trois étapes de la Côte Vermeille.",
            "hint2": "Collioure + Port-Vendres + Banyuls-sur-Mer.",
            "choices": [
              "Port-Vendres",
              "Perpignan",
              "Collioure",
              "Banyuls-sur-Mer"
            ],
            "multiAnswers": [
              "Collioure",
              "Port-Vendres",
              "Banyuls-sur-Mer"
            ]
          },
          "adulte": {
            "q": "Quelles trois communes côtières sont explicitement citées dans le panorama ?",
            "answers": [
              "collioure + port-vendres + banyuls"
            ],
            "interaction": "multi",
            "hint": "Trois étapes de la Côte Vermeille.",
            "hint2": "Collioure + Port-Vendres + Banyuls-sur-Mer.",
            "choices": [
              "Collioure",
              "Port-Vendres",
              "Perpignan",
              "Banyuls-sur-Mer"
            ],
            "multiAnswers": [
              "Collioure",
              "Port-Vendres",
              "Banyuls-sur-Mer"
            ]
          },
          "ado": {
            "q": "Quelles trois communes côtières sont explicitement citées dans le panorama ?",
            "answers": [
              "collioure + port-vendres + banyuls"
            ],
            "choices": [
              "Collioure",
              "Port-Vendres",
              "Perpignan",
              "Banyuls-sur-Mer"
            ],
            "interaction": "multi",
            "hint": "Trois étapes de la Côte Vermeille.",
            "hint2": "Collioure + Port-Vendres + Banyuls-sur-Mer."
          }
        },
        "validationFocus": "Prévoir une version de repli sans sommet.",
        "choices": [
          "Port-Vendres",
          "Banyuls-sur-Mer",
          "Collioure",
          "Perpignan"
        ],
        "multiAnswers": [
          "Collioure",
          "Port-Vendres",
          "Banyuls-sur-Mer"
        ],
        "id": "co-signal-madeloc-s06"
      },
      {
        "name": "Contour du massif — revenir sans tricher",
        "fact": "Le circuit contourne le massif par Formingo et Vallauria avant de revenir sur l’itinéraire de départ.",
        "type": "multi",
        "q": "Quels deux noms de passage sont cités pour contourner le massif ?",
        "answers": [
          "formingo + vallauria"
        ],
        "hint": "Les deux sont dans la description du contournement.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Formingo + Vallauria.",
        "routeInstruction": "Suis le retour officiel ; ne crée aucun raccourci hors sentier.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux noms de passage sont cités pour contourner le massif ?",
            "answers": [
              "formingo + vallauria"
            ],
            "interaction": "multi",
            "hint": "Les deux sont dans la description du contournement.",
            "hint2": "Formingo + Vallauria.",
            "choices": [
              "Racou",
              "Vallauria",
              "Paulilles",
              "Formingo"
            ],
            "multiAnswers": [
              "Formingo",
              "Vallauria"
            ]
          },
          "adulte": {
            "q": "Quels deux noms de passage sont cités pour contourner le massif ?",
            "answers": [
              "formingo + vallauria"
            ],
            "interaction": "multi",
            "hint": "Les deux sont dans la description du contournement.",
            "hint2": "Formingo + Vallauria.",
            "choices": [
              "Formingo",
              "Paulilles",
              "Vallauria",
              "Racou"
            ],
            "multiAnswers": [
              "Formingo",
              "Vallauria"
            ]
          },
          "ado": {
            "q": "Quels deux noms de passage sont cités pour contourner le massif ?",
            "answers": [
              "formingo + vallauria"
            ],
            "choices": [
              "Formingo",
              "Paulilles",
              "Vallauria",
              "Racou"
            ],
            "interaction": "multi",
            "hint": "Les deux sont dans la description du contournement.",
            "hint2": "Formingo + Vallauria."
          }
        },
        "validationFocus": "Reconnaître bifurcations et zones où un mauvais embranchement est probable.",
        "choices": [
          "Formingo",
          "Racou",
          "Paulilles",
          "Vallauria"
        ],
        "multiAnswers": [
          "Formingo",
          "Vallauria"
        ],
        "id": "co-signal-madeloc-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
    "safety": "16,5 km, +963 m : équipement de randonnée, eau, nourriture, coupe-vent. Vérifier météo, accès au massif et risque incendie. Éviter l’ascension de la tour par vent fort.",
    "offline": true,
    "territoryId": "collioure",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile",
      "distanceKm": 16.5,
      "distanceLabel": "16,5 km",
      "walkTime": "6 h 30",
      "gameTime": "≈ 7 h 45 – 9 h avec le jeu",
      "ascentM": 963,
      "descentM": 962,
      "altMaxM": 626,
      "surface": "Longue randonnée de montagne, vignes, crêtes, batteries et Tour Madeloc",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/massif-de-la-madeloc/",
      "note": "L’Office recommande d’éviter l’ascension à la tour par vent fort.",
      "playerDistance": "16,5 km",
      "playerAscent": "+963 m / −962 m",
      "playerWalk": "6 h 30 de marche officielle",
      "playerTerrain": "Longue randonnée de montagne, vignes, crêtes, batteries et Tour Madeloc",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Massif de la Madeloc",
      "durationLabel": "6 h 30 de marche officielle • ≈ 7 h 45 – 9 h avec le jeu"
    },
    "teaser": "Monte de la baie jusqu’à la Madeloc et comprends pourquoi les hauteurs ont servi autant à voir qu’à transmettre.",
    "briefing": "Le carnet de FAFA commence au niveau de la mer et se termine sur une ligne de crête. Entre les deux, les repères du massif prennent un sens différent selon l’altitude. Retrouve le rôle du signal de la Madeloc et la relation entre les baies. Si les conditions ne permettent pas la montée, reporte l’expédition.",
    "objective": "Reconstituer la chaîne de repères qui mène de Collioure à la Tour Madeloc.",
    "ending": "SIGNAL. Depuis la crête, les distances changent de sens : les villages de la côte apparaissent comme les points d’un même territoire.",
    "territoryFragment": "SIGNAL",
    "cardTerrain": "Longue randonnée de montagne, vignes, crêtes, batteries et Tour Madeloc",
    "cardTime": "≈ 7 h 45 – 9 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "16,5 km"
      ],
      [
        "↗",
        "+963 m / −962 m"
      ],
      [
        "⏱",
        "6 h 30 de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le zéro de la carte",
        "text": "La mer donne le point bas."
      },
      {
        "title": "Consolation",
        "text": "La montagne n’est pas uniquement militaire."
      },
      {
        "title": "Batterie 500",
        "text": "La défense prend place sur le relief."
      },
      {
        "title": "Le col",
        "text": "Le passage naturel organise la progression."
      },
      {
        "title": "Taillefer",
        "text": "Les ouvrages se rapprochent du signal majeur."
      },
      {
        "title": "La Madeloc",
        "text": "Trois baies deviennent lisibles d’un seul regard."
      },
      {
        "title": "Contourner le massif",
        "text": "Le retour prouve qu’une montagne se lit aussi par ses passages."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le message envoyé depuis la crête est fictif. Les repères et métriques sont officiels ; les énigmes doivent être playtestées sur l’itinéraire réel.",
    "finalPrompt": "Quel mot relie une tour à signaux, la visibilité et l’idée de transmettre au loin ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Voir",
        "text": "La hauteur augmente la portée du regard."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Relayer",
        "text": "Les positions militaires et les tours s’inscrivent dans une chaîne."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Transmettre",
        "text": "Le mot final voyage d’un point à l’autre."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel était le grand repère des hauteurs ?",
        "choices": [
          "La place royale",
          "Le phare de Collioure",
          "La tour de la Madeloc"
        ],
        "answers": [
          "La tour de la Madeloc"
        ],
        "explanation": "La tour de la Madeloc — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot relie une tour à signaux, la visibilité et l’idée de transmettre au loin ?",
        "answers": [
          "SIGNAL"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux conclusions rendent compte de la lecture du massif et de ses ouvrages ? Sélectionne les deux.",
        "choices": [
          "La Batterie 500 et la tour témoignent de la lecture militaire du massif",
          "La montée depuis Collioure change le point de vue sur les baies",
          "Consolation est décrite comme une batterie côtière",
          "La boucle est présentée comme une promenade uniquement sur les quais"
        ],
        "multiAnswers": [
          "La Batterie 500 et la tour témoignent de la lecture militaire du massif",
          "La montée depuis Collioure change le point de vue sur les baies"
        ],
        "explanation": "La Batterie 500 et la tour témoignent de la lecture militaire du massif. La montée depuis Collioure change le point de vue sur les baies."
      }
    }
  },
  {
    "id": "ar-ligne-bleue",
    "icon": "🏖️",
    "title": "La Ligne Bleue",
    "tag": "Littoral • Port • Photo",
    "duration": "2 h de marche officielle • ≈ 2 h 45 – 3 h 30 avec le jeu",
    "difficulty": "Facile",
    "story": "Une ligne fictive a été tracée le long de la mer mais personne ne sait ce qu’elle relie. Le joueur avance du port à la promenade, franchit la Massane et construit une mémoire du rivage.",
    "final": "RIVAGE",
    "steps": [
      {
        "name": "Port — départ au bord de l’eau",
        "fact": "La promenade officielle démarre au port et longe les quais avant de rejoindre la passerelle sur la Massane.",
        "type": "choice",
        "q": "Quel milieu donne le départ de cette balade ?",
        "answers": [
          "port",
          "le port"
        ],
        "hint": "Des quais et des bateaux.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le port.",
        "routeInstruction": "Reste sur les espaces piétons et zones partagées.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel milieu donne le départ de cette balade ?",
            "answers": [
              "port",
              "le port"
            ],
            "interaction": "choice",
            "hint": "Des quais et des bateaux.",
            "hint2": "Le port.",
            "choices": [
              "Un ermitage",
              "Un col",
              "Une crête",
              "Le port"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel milieu donne le départ de cette balade ?",
            "answers": [
              "port",
              "le port"
            ],
            "interaction": "text",
            "hint": "Des quais et des bateaux.",
            "hint2": "Le port.",
            "choices": [
              "Le port",
              "Une crête",
              "Un col",
              "Un ermitage"
            ]
          },
          "ado": {
            "q": "Quel milieu donne le départ de cette balade ?",
            "answers": [
              "port",
              "le port"
            ],
            "choices": [
              "Le port",
              "Un ermitage",
              "Une crête",
              "Un col"
            ],
            "interaction": "choice",
            "hint": "Des quais et des bateaux.",
            "hint2": "Le port."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Une crête",
          "Un col",
          "Le port",
          "Un ermitage"
        ],
        "id": "ar-ligne-bleue-s01"
      },
      {
        "name": "Barque catalane — mémoire maritime",
        "fact": "La fiche officielle signale une barque catalane parmi les points d’intérêt du front de mer.",
        "type": "choice",
        "q": "Quel type d’embarcation patrimoniale est signalé ici ?",
        "answers": [
          "barque catalane",
          "une barque catalane"
        ],
        "hint": "Elle porte le nom du territoire.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Une barque catalane.",
        "routeInstruction": "Observe sans franchir les zones portuaires.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type d’embarcation patrimoniale est signalé ici ?",
            "answers": [
              "barque catalane",
              "une barque catalane"
            ],
            "interaction": "choice",
            "hint": "Elle porte le nom du territoire.",
            "hint2": "Une barque catalane.",
            "choices": [
              "Une gondole vénitienne",
              "Une barque catalane",
              "Un sous-marin",
              "Un drakkar"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type d’embarcation patrimoniale est signalé ici ?",
            "answers": [
              "barque catalane",
              "une barque catalane"
            ],
            "interaction": "text",
            "hint": "Elle porte le nom du territoire.",
            "hint2": "Une barque catalane.",
            "choices": [
              "Une barque catalane",
              "Une gondole vénitienne",
              "Un drakkar",
              "Un sous-marin"
            ]
          },
          "ado": {
            "q": "Quel type d’embarcation patrimoniale est signalé ici ?",
            "answers": [
              "barque catalane",
              "une barque catalane"
            ],
            "choices": [
              "Un sous-marin",
              "Un drakkar",
              "Une gondole vénitienne",
              "Une barque catalane"
            ],
            "interaction": "choice",
            "hint": "Elle porte le nom du territoire.",
            "hint2": "Une barque catalane."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un drakkar",
          "Une gondole vénitienne",
          "Une barque catalane",
          "Un sous-marin"
        ],
        "id": "ar-ligne-bleue-s02"
      },
      {
        "name": "Passerelle — franchir la Massane",
        "fact": "La promenade utilise une passerelle du port pour franchir la Massane.",
        "type": "choice",
        "q": "Quel élément naturel la passerelle permet-elle de traverser ?",
        "answers": [
          "massane",
          "la massane",
          "rivière massane"
        ],
        "hint": "C’est la rivière d’Argelès.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "La Massane.",
        "routeInstruction": "Traverse uniquement par la passerelle aménagée.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel élément naturel la passerelle permet-elle de traverser ?",
            "answers": [
              "massane",
              "la massane",
              "rivière massane"
            ],
            "interaction": "choice",
            "hint": "C’est la rivière d’Argelès.",
            "hint2": "La Massane.",
            "choices": [
              "La Seine",
              "Le Tech",
              "Un canal maritime",
              "La Massane"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel élément naturel la passerelle permet-elle de traverser ?",
            "answers": [
              "massane",
              "la massane",
              "rivière massane"
            ],
            "interaction": "text",
            "hint": "C’est la rivière d’Argelès.",
            "hint2": "La Massane.",
            "choices": [
              "La Massane",
              "Le Tech",
              "La Seine",
              "Un canal maritime"
            ]
          },
          "ado": {
            "q": "Quel élément naturel la passerelle permet-elle de traverser ?",
            "answers": [
              "massane",
              "la massane",
              "rivière massane"
            ],
            "choices": [
              "Le Tech",
              "La Massane",
              "La Seine",
              "Un canal maritime"
            ],
            "interaction": "choice",
            "hint": "C’est la rivière d’Argelès.",
            "hint2": "La Massane."
          }
        },
        "validationFocus": "Vérifier flux vélos/piétons et emplacement de l’étape.",
        "choices": [
          "Le Tech",
          "La Massane",
          "La Seine",
          "Un canal maritime"
        ],
        "id": "ar-ligne-bleue-s03"
      },
      {
        "name": "Photo Nature — exposition sans murs",
        "fact": "La fiche conseille de prendre le temps de découvrir les expositions d’Argelès Photo Nature.",
        "type": "choice",
        "q": "Quel format culturel accompagne la promenade ?",
        "answers": [
          "exposition photo",
          "photographie",
          "photo nature",
          "Une exposition photographique"
        ],
        "hint": "Le nom contient « Photo ».",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Une exposition photographique.",
        "routeInstruction": "Les contenus exposés peuvent changer : l’énigme finale devra porter sur un élément permanent ou être saisonnière.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel format culturel accompagne la promenade ?",
            "answers": [
              "exposition photo",
              "photographie",
              "photo nature",
              "Une exposition photographique"
            ],
            "interaction": "choice",
            "hint": "Le nom contient « Photo ».",
            "hint2": "Une exposition photographique.",
            "choices": [
              "Un musée souterrain",
              "Un opéra",
              "Une foire automobile",
              "Une exposition photographique"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel format culturel accompagne la promenade ?",
            "answers": [
              "exposition photo",
              "photographie",
              "photo nature",
              "Une exposition photographique"
            ],
            "interaction": "text",
            "hint": "Le nom contient « Photo ».",
            "hint2": "Une exposition photographique.",
            "choices": [
              "Une exposition photographique",
              "Un opéra",
              "Une foire automobile",
              "Un musée souterrain"
            ]
          },
          "ado": {
            "q": "Quel format culturel accompagne la promenade ?",
            "answers": [
              "exposition photo",
              "photographie",
              "photo nature",
              "Une exposition photographique"
            ],
            "choices": [
              "Une foire automobile",
              "Un musée souterrain",
              "Un opéra",
              "Une exposition photographique"
            ],
            "interaction": "choice",
            "hint": "Le nom contient « Photo ».",
            "hint2": "Une exposition photographique."
          }
        },
        "validationFocus": "Vérifier calendrier 2026-2027 et prévoir variante hors exposition.",
        "choices": [
          "Un musée souterrain",
          "Un opéra",
          "Une exposition photographique",
          "Une foire automobile"
        ],
        "id": "ar-ligne-bleue-s04"
      },
      {
        "name": "Esplanade Charles Trenet — respirer",
        "fact": "La promenade atteint l’esplanade Charles Trenet, où la fiche mentionne des fontaines et des équipements de promenade.",
        "type": "choice",
        "q": "Quel nom porte l’esplanade citée par l’itinéraire ?",
        "answers": [
          "charles trenet",
          "esplanade charles trenet"
        ],
        "hint": "Un célèbre chanteur français.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Charles Trenet.",
        "routeInstruction": "Choisis un point d’arrêt qui n’entrave pas les flux.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel nom porte l’esplanade citée par l’itinéraire ?",
            "answers": [
              "charles trenet",
              "esplanade charles trenet"
            ],
            "interaction": "choice",
            "hint": "Un célèbre chanteur français.",
            "hint2": "Charles Trenet.",
            "choices": [
              "Charles Trenet",
              "Vauban",
              "Aristide Maillol",
              "Louis XIV"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel nom porte l’esplanade citée par l’itinéraire ?",
            "answers": [
              "charles trenet",
              "esplanade charles trenet"
            ],
            "interaction": "text",
            "hint": "Un célèbre chanteur français.",
            "hint2": "Charles Trenet.",
            "choices": [
              "Charles Trenet",
              "Aristide Maillol",
              "Vauban",
              "Louis XIV"
            ]
          },
          "ado": {
            "q": "Quel nom porte l’esplanade citée par l’itinéraire ?",
            "answers": [
              "charles trenet",
              "esplanade charles trenet"
            ],
            "choices": [
              "Vauban",
              "Charles Trenet",
              "Louis XIV",
              "Aristide Maillol"
            ],
            "interaction": "choice",
            "hint": "Un célèbre chanteur français.",
            "hint2": "Charles Trenet."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Charles Trenet",
          "Louis XIV",
          "Vauban",
          "Aristide Maillol"
        ],
        "id": "ar-ligne-bleue-s05"
      },
      {
        "name": "Sous les pins — option de prolongement",
        "fact": "La fiche indique qu’il est possible de poursuivre sous les pins vers le camping le Roussillonnais, avec une difficulté accrue pour les personnes à mobilité réduite à cause du sable.",
        "type": "multi",
        "q": "Quels deux éléments rendent cette prolongation particulière ?",
        "answers": [
          "pins + sable"
        ],
        "hint": "Un arbre + un sol.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Pins + sable.",
        "routeInstruction": "La mission principale n’impose pas le prolongement si le sable rend le passage inadapté.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux éléments rendent cette prolongation particulière ?",
            "answers": [
              "pins + sable"
            ],
            "interaction": "multi",
            "hint": "Un arbre + un sol.",
            "hint2": "Pins + sable.",
            "choices": [
              "Le sable",
              "La neige",
              "Les pins",
              "Un tunnel ferroviaire"
            ],
            "multiAnswers": [
              "Les pins",
              "Le sable"
            ]
          },
          "adulte": {
            "q": "Quels deux éléments rendent cette prolongation particulière ?",
            "answers": [
              "pins + sable"
            ],
            "interaction": "multi",
            "hint": "Un arbre + un sol.",
            "hint2": "Pins + sable.",
            "choices": [
              "Le sable",
              "Un tunnel ferroviaire",
              "Les pins",
              "La neige"
            ],
            "multiAnswers": [
              "Les pins",
              "Le sable"
            ]
          },
          "ado": {
            "q": "Quels deux éléments rendent cette prolongation particulière ?",
            "answers": [
              "pins + sable"
            ],
            "choices": [
              "Le sable",
              "Un tunnel ferroviaire",
              "Les pins",
              "La neige"
            ],
            "interaction": "multi",
            "hint": "Un arbre + un sol.",
            "hint2": "Pins + sable."
          }
        },
        "validationFocus": "Qualifier accessibilité réellement et décider si cette étape reste optionnelle.",
        "choices": [
          "Un tunnel ferroviaire",
          "Les pins",
          "La neige",
          "Le sable"
        ],
        "multiAnswers": [
          "Les pins",
          "Le sable"
        ],
        "id": "ar-ligne-bleue-s06"
      },
      {
        "name": "Retour par la même ligne — reconnaître plutôt que découvrir",
        "fact": "La promenade est un aller-retour : la fiche demande de reprendre le chemin en sens inverse en respectant les zones séparées entre vélos et piétons.",
        "type": "choice",
        "q": "Quel type d’itinéraire termine cette mission ?",
        "answers": [
          "aller retour",
          "aller-retour",
          "Un aller-retour"
        ],
        "hint": "On revient par le même axe.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un aller-retour.",
        "routeInstruction": "Reviens par le même chemin en respectant les espaces vélo/piétons.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type d’itinéraire termine cette mission ?",
            "answers": [
              "aller retour",
              "aller-retour",
              "Un aller-retour"
            ],
            "interaction": "choice",
            "hint": "On revient par le même axe.",
            "hint2": "Un aller-retour.",
            "choices": [
              "Un circuit fermé par télécabine",
              "Une boucle de montagne",
              "Une traversée en bateau",
              "Un aller-retour"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type d’itinéraire termine cette mission ?",
            "answers": [
              "aller retour",
              "aller-retour",
              "Un aller-retour"
            ],
            "interaction": "text",
            "hint": "On revient par le même axe.",
            "hint2": "Un aller-retour.",
            "choices": [
              "Un aller-retour",
              "Une boucle de montagne",
              "Une traversée en bateau",
              "Un circuit fermé par télécabine"
            ]
          },
          "ado": {
            "q": "Quel type d’itinéraire termine cette mission ?",
            "answers": [
              "aller retour",
              "aller-retour",
              "Un aller-retour"
            ],
            "choices": [
              "Une boucle de montagne",
              "Un aller-retour",
              "Un circuit fermé par télécabine",
              "Une traversée en bateau"
            ],
            "interaction": "choice",
            "hint": "On revient par le même axe.",
            "hint2": "Un aller-retour."
          }
        },
        "validationFocus": "Tester si le retour peut accueillir une mécanique mémoire sans répétition.",
        "choices": [
          "Une traversée en bateau",
          "Un circuit fermé par télécabine",
          "Un aller-retour",
          "Une boucle de montagne"
        ],
        "id": "ar-ligne-bleue-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
    "safety": "Promenade très facile mais exposée au soleil et à la fréquentation. Respecter les zones vélo/piétons. Le sable peut réduire l’accessibilité sur le prolongement optionnel.",
    "offline": true,
    "territoryId": "argeles",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 5.1,
      "distanceLabel": "5,1 km",
      "walkTime": "2 h",
      "gameTime": "≈ 2 h 45 – 3 h 30 avec le jeu",
      "ascentM": 24,
      "descentM": 24,
      "altMaxM": 6,
      "surface": "Port, promenade littorale et aller-retour très plat",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
      "note": "Métriques reprises de la fiche officielle ; géofences, observabilité et temps avec jeu restent à reconnaître. La source classe la promenade « Très facile » ; Explor’Action la regroupe dans son niveau physique Facile, conformément aux trois niveaux du produit.",
      "playerDistance": "5,1 km",
      "playerAscent": "+24 m / −24 m",
      "playerWalk": "2 h de marche officielle",
      "playerTerrain": "Port, promenade littorale et aller-retour très plat",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Promenade du Front de Mer",
      "durationLabel": "2 h de marche officielle • ≈ 2 h 45 – 3 h 30 avec le jeu"
    },
    "teaser": "Une aventure familiale et très accessible physiquement pour lire le front de mer autrement qu’en simple promenade.",
    "briefing": "FAFA veut raconter le rivage sans photographier seulement la plage. Il a préparé un carnet de formes : une embarcation, un passage sur l’eau, une image exposée et une ligne de promenade. Retrouve-les dans l’ordre du parcours et reconnais-les autrement au retour. La marche et l’observation comptent davantage que la vitesse.",
    "objective": "Identifier sept marqueurs du front de mer et comprendre ce qui compose un rivage vivant.",
    "ending": "RIVAGE. Port, rivière, passerelle, photos et promenade forment une frontière habitée entre ville et Méditerranée.",
    "territoryFragment": "RIVAGE",
    "cardTerrain": "Port, promenade littorale et aller-retour très plat",
    "cardTime": "≈ 2 h 45 – 3 h 30 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "5,1 km"
      ],
      [
        "↗",
        "+24 m / −24 m"
      ],
      [
        "⏱",
        "2 h de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le port comme origine",
        "text": "Le littoral commence par un lieu de travail et de navigation."
      },
      {
        "title": "Une barque comme mémoire",
        "text": "Le patrimoine maritime donne une profondeur au décor."
      },
      {
        "title": "Franchir la rivière",
        "text": "La Massane coupe et relie à la fois."
      },
      {
        "title": "Une galerie en plein air",
        "text": "Le front de mer peut aussi porter de la culture."
      },
      {
        "title": "L’esplanade",
        "text": "Le rivage devient espace public."
      },
      {
        "title": "Le sable change l’accessibilité",
        "text": "Le terrain réel impose ses limites."
      },
      {
        "title": "Revenir autrement",
        "text": "L’aller-retour transforme la mémoire du trajet en mécanique de jeu."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "La ligne fictive est narrative. Les métriques et le tracé principal viennent de l’Office ; l’exposition Photo Nature et l’accessibilité doivent être recontrôlées selon la saison.",
    "finalPrompt": "Quel mot désigne la zone où la terre habitée rencontre directement la mer ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Bateaux",
        "text": "Le premier indice vient du port."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Promenade",
        "text": "Le deuxième vient de l’espace entre ville et plage."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Terre + mer",
        "text": "Le mot final nomme cette interface."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quelle passerelle t’a permis de franchir un cours d’eau ?",
        "choices": [
          "Celle du Cami d’Anicet",
          "Celle de la Massane",
          "Celle du Val de Pinte"
        ],
        "answers": [
          "Celle de la Massane"
        ],
        "explanation": "Celle de la Massane — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot désigne la zone où la terre habitée rencontre directement la mer ?",
        "answers": [
          "RIVAGE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux repères témoignent de la culture maritime et de l’usage culturel du rivage ? Sélectionne les deux.",
        "choices": [
          "L’exposition Photo Nature utilise la promenade comme espace culturel",
          "La barque catalane témoigne d’un patrimoine maritime",
          "Le retour utilise un autre itinéraire de fort en fort",
          "La promenade suit une route de montagne en lacets"
        ],
        "multiAnswers": [
          "La barque catalane témoigne d’un patrimoine maritime",
          "L’exposition Photo Nature utilise la promenade comme espace culturel"
        ],
        "explanation": "La barque catalane témoigne d’un patrimoine maritime. L’exposition Photo Nature utilise la promenade comme espace culturel."
      }
    }
  },
  {
    "id": "ar-pierres-valmy",
    "icon": "🪨",
    "title": "Les Pierres de Valmy",
    "tag": "Dolmen • Forêt • Temps long",
    "duration": "1 h 30 de marche officielle • ≈ 2 h 30 – 3 h avec le jeu",
    "difficulty": "Facile",
    "story": "Une chronologie fictive s’est brisée en plusieurs fragments. La marche entre Valmy et la Cova de l’Alarb oblige à relier paysage actuel, mégalithisme et usages présents du terrain.",
    "final": "MEMOIRE",
    "steps": [
      {
        "name": "Valmy — ouvrir la chronologie",
        "fact": "La balade officielle part du parking du Château de Valmy et propose un voyage de plus de 5000 ans entre le domaine et le dolmen.",
        "type": "choice",
        "q": "Quelle idée temporelle structure cette balade ?",
        "answers": [
          "plus de 5000 ans",
          "5000 ans",
          "cinq mille ans"
        ],
        "hint": "Le nombre est dans la présentation officielle.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Plus de 5000 ans.",
        "routeInstruction": "Départ Valmy, puis direction camping Les Mimosas selon le tracé.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelle idée temporelle structure cette balade ?",
            "answers": [
              "plus de 5000 ans",
              "5000 ans",
              "cinq mille ans"
            ],
            "interaction": "choice",
            "hint": "Le nombre est dans la présentation officielle.",
            "hint2": "Plus de 5000 ans.",
            "choices": [
              "Un siècle seulement",
              "50 ans",
              "Plus de 5000 ans",
              "L’époque contemporaine uniquement"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quelle idée temporelle structure cette balade ?",
            "answers": [
              "plus de 5000 ans",
              "5000 ans",
              "cinq mille ans"
            ],
            "interaction": "text",
            "hint": "Le nombre est dans la présentation officielle.",
            "hint2": "Plus de 5000 ans.",
            "choices": [
              "Plus de 5000 ans",
              "50 ans",
              "Un siècle seulement",
              "L’époque contemporaine uniquement"
            ]
          },
          "ado": {
            "q": "Quelle idée temporelle structure cette balade ?",
            "answers": [
              "plus de 5000 ans",
              "5000 ans",
              "cinq mille ans"
            ],
            "choices": [
              "50 ans",
              "Un siècle seulement",
              "L’époque contemporaine uniquement",
              "Plus de 5000 ans"
            ],
            "interaction": "choice",
            "hint": "Le nombre est dans la présentation officielle.",
            "hint2": "Plus de 5000 ans."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "L’époque contemporaine uniquement",
          "Plus de 5000 ans",
          "50 ans",
          "Un siècle seulement"
        ],
        "id": "ar-pierres-valmy-s01"
      },
      {
        "name": "Passage à gué — PR ARG2",
        "fact": "Au passage à gué, la fiche indique de prendre la piste DFCI-AL n°42 et de suivre les bornes PR ARG2.",
        "type": "multi",
        "q": "Quels deux repères de navigation sont donnés ici ?",
        "answers": [
          "dfci al42 + pr arg2"
        ],
        "hint": "Une piste + un code PR.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "DFCI-AL 42 + PR ARG2.",
        "routeInstruction": "Suis les bornes directionnelles et ne coupe pas les pistes.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux repères de navigation sont donnés ici ?",
            "answers": [
              "dfci al42 + pr arg2"
            ],
            "interaction": "multi",
            "hint": "Une piste + un code PR.",
            "hint2": "DFCI-AL 42 + PR ARG2.",
            "choices": [
              "PR ARG2",
              "GR20",
              "DFCI-AL n°42",
              "EV1"
            ],
            "multiAnswers": [
              "DFCI-AL n°42",
              "PR ARG2"
            ]
          },
          "adulte": {
            "q": "Quels deux repères de navigation sont donnés ici ?",
            "answers": [
              "dfci al42 + pr arg2"
            ],
            "interaction": "multi",
            "hint": "Une piste + un code PR.",
            "hint2": "DFCI-AL 42 + PR ARG2.",
            "choices": [
              "DFCI-AL n°42",
              "GR20",
              "PR ARG2",
              "EV1"
            ],
            "multiAnswers": [
              "DFCI-AL n°42",
              "PR ARG2"
            ]
          },
          "ado": {
            "q": "Quels deux repères de navigation sont donnés ici ?",
            "answers": [
              "dfci al42 + pr arg2"
            ],
            "choices": [
              "DFCI-AL n°42",
              "GR20",
              "PR ARG2",
              "EV1"
            ],
            "interaction": "multi",
            "hint": "Une piste + un code PR.",
            "hint2": "DFCI-AL 42 + PR ARG2."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "PR ARG2",
          "GR20",
          "EV1",
          "DFCI-AL n°42"
        ],
        "multiAnswers": [
          "DFCI-AL n°42",
          "PR ARG2"
        ],
        "id": "ar-pierres-valmy-s02"
      },
      {
        "name": "Mas Peyrot — Valmy en contrebas",
        "fact": "Après Mas Peyrot, la fiche précise que l’on surplombe le Château de Valmy.",
        "type": "choice",
        "q": "Quel site se retrouve en contrebas après la montée ?",
        "answers": [
          "chateau de valmy",
          "château de valmy",
          "Valmy",
          "Le Château de Valmy"
        ],
        "hint": "C’est le lieu du départ.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le Château de Valmy.",
        "routeInstruction": "Continue sur le tracé en respectant les pistes.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel site se retrouve en contrebas après la montée ?",
            "answers": [
              "chateau de valmy",
              "château de valmy",
              "Valmy",
              "Le Château de Valmy"
            ],
            "interaction": "choice",
            "hint": "C’est le lieu du départ.",
            "hint2": "Le Château de Valmy.",
            "choices": [
              "Paulilles",
              "L’église de Saint-André",
              "Le Château de Valmy",
              "Le Fort Saint-Elme"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel site se retrouve en contrebas après la montée ?",
            "answers": [
              "chateau de valmy",
              "château de valmy",
              "Valmy",
              "Le Château de Valmy"
            ],
            "interaction": "text",
            "hint": "C’est le lieu du départ.",
            "hint2": "Le Château de Valmy.",
            "choices": [
              "Le Château de Valmy",
              "Le Fort Saint-Elme",
              "Paulilles",
              "L’église de Saint-André"
            ]
          },
          "ado": {
            "q": "Quel site se retrouve en contrebas après la montée ?",
            "answers": [
              "chateau de valmy",
              "château de valmy",
              "Valmy",
              "Le Château de Valmy"
            ],
            "choices": [
              "L’église de Saint-André",
              "Le Château de Valmy",
              "Le Fort Saint-Elme",
              "Paulilles"
            ],
            "interaction": "choice",
            "hint": "C’est le lieu du départ.",
            "hint2": "Le Château de Valmy."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "L’église de Saint-André",
          "Le Fort Saint-Elme",
          "Le Château de Valmy",
          "Paulilles"
        ],
        "id": "ar-pierres-valmy-s03"
      },
      {
        "name": "Forêt de chênes-lièges — entrer dans un autre milieu",
        "fact": "Le chemin vers la Cova de l’Alarb s’enfonce dans une forêt de chênes-lièges.",
        "type": "choice",
        "q": "Quel arbre caractérise le milieu cité par la fiche ?",
        "answers": [
          "chene liege",
          "chêne-liège",
          "chênes-lièges",
          "Le chêne-liège"
        ],
        "hint": "Son écorce fournit le liège.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le chêne-liège.",
        "routeInstruction": "Reste sur le chemin balisé vers le dolmen.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel arbre caractérise le milieu cité par la fiche ?",
            "answers": [
              "chene liege",
              "chêne-liège",
              "chênes-lièges",
              "Le chêne-liège"
            ],
            "interaction": "choice",
            "hint": "Son écorce fournit le liège.",
            "hint2": "Le chêne-liège.",
            "choices": [
              "Le sapin",
              "Le chêne-liège",
              "Le palmier dattier",
              "Le bouleau blanc"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel arbre caractérise le milieu cité par la fiche ?",
            "answers": [
              "chene liege",
              "chêne-liège",
              "chênes-lièges",
              "Le chêne-liège"
            ],
            "interaction": "text",
            "hint": "Son écorce fournit le liège.",
            "hint2": "Le chêne-liège.",
            "choices": [
              "Le chêne-liège",
              "Le sapin",
              "Le bouleau blanc",
              "Le palmier dattier"
            ]
          },
          "ado": {
            "q": "Quel arbre caractérise le milieu cité par la fiche ?",
            "answers": [
              "chene liege",
              "chêne-liège",
              "chênes-lièges",
              "Le chêne-liège"
            ],
            "choices": [
              "Le sapin",
              "Le bouleau blanc",
              "Le chêne-liège",
              "Le palmier dattier"
            ],
            "interaction": "choice",
            "hint": "Son écorce fournit le liège.",
            "hint2": "Le chêne-liège."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Le sapin",
          "Le palmier dattier",
          "Le chêne-liège",
          "Le bouleau blanc"
        ],
        "id": "ar-pierres-valmy-s04"
      },
      {
        "name": "Cova de l’Alarb — le monument ancien",
        "fact": "Le dolmen de la Cova de l’Alarb est le cœur archéologique de cette balade familiale.",
        "type": "choice",
        "q": "À quelle grande famille de monument appartient la Cova de l’Alarb ?",
        "answers": [
          "dolmen",
          "un dolmen"
        ],
        "hint": "Une chambre mégalithique.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un dolmen.",
        "routeInstruction": "Observe sans grimper sur le monument ni déplacer de pierre.",
        "audience": {
          "enfant": {
            "q": "En famille : À quelle grande famille de monument appartient la Cova de l’Alarb ?",
            "answers": [
              "dolmen",
              "un dolmen"
            ],
            "interaction": "choice",
            "hint": "Une chambre mégalithique.",
            "hint2": "Un dolmen.",
            "choices": [
              "Un dolmen",
              "Un aqueduc",
              "Un fort",
              "Un phare"
            ]
          },
          "adulte": {
            "q": "En autonomie : À quelle grande famille de monument appartient la Cova de l’Alarb ?",
            "answers": [
              "dolmen",
              "un dolmen"
            ],
            "interaction": "text",
            "hint": "Une chambre mégalithique.",
            "hint2": "Un dolmen.",
            "choices": [
              "Un dolmen",
              "Un fort",
              "Un phare",
              "Un aqueduc"
            ]
          },
          "ado": {
            "q": "À quelle grande famille de monument appartient la Cova de l’Alarb ?",
            "answers": [
              "dolmen",
              "un dolmen"
            ],
            "choices": [
              "Un phare",
              "Un aqueduc",
              "Un dolmen",
              "Un fort"
            ],
            "interaction": "choice",
            "hint": "Une chambre mégalithique.",
            "hint2": "Un dolmen."
          }
        },
        "validationFocus": "Définir une zone de respect et une énigme non intrusive.",
        "choices": [
          "Un fort",
          "Un dolmen",
          "Un phare",
          "Un aqueduc"
        ],
        "id": "ar-pierres-valmy-s05"
      },
      {
        "name": "Clôtures — le jeu doit respecter le lieu",
        "fact": "La fiche officielle demande d’utiliser les poignées pour ouvrir certaines clôtures et de les refermer impérativement.",
        "type": "choice",
        "q": "Quelle règle est explicitement demandée après le passage ?",
        "answers": [
          "refermer les clotures",
          "refermer les clôtures",
          "les refermer"
        ],
        "hint": "On laisse le lieu comme on l’a trouvé.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Refermer les clôtures.",
        "routeInstruction": "Utilise les poignées prévues et referme immédiatement.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelle règle est explicitement demandée après le passage ?",
            "answers": [
              "refermer les clotures",
              "refermer les clôtures",
              "les refermer"
            ],
            "interaction": "choice",
            "hint": "On laisse le lieu comme on l’a trouvé.",
            "hint2": "Refermer les clôtures.",
            "choices": [
              "Passer à travers les vignes",
              "Déplacer les fils",
              "Refermer les clôtures",
              "Les laisser ouvertes"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quelle règle est explicitement demandée après le passage ?",
            "answers": [
              "refermer les clotures",
              "refermer les clôtures",
              "les refermer"
            ],
            "interaction": "text",
            "hint": "On laisse le lieu comme on l’a trouvé.",
            "hint2": "Refermer les clôtures.",
            "choices": [
              "Refermer les clôtures",
              "Les laisser ouvertes",
              "Passer à travers les vignes",
              "Déplacer les fils"
            ]
          },
          "ado": {
            "q": "Quelle règle est explicitement demandée après le passage ?",
            "answers": [
              "refermer les clotures",
              "refermer les clôtures",
              "les refermer"
            ],
            "choices": [
              "Refermer les clôtures",
              "Déplacer les fils",
              "Les laisser ouvertes",
              "Passer à travers les vignes"
            ],
            "interaction": "choice",
            "hint": "On laisse le lieu comme on l’a trouvé.",
            "hint2": "Refermer les clôtures."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Refermer les clôtures",
          "Passer à travers les vignes",
          "Les laisser ouvertes",
          "Déplacer les fils"
        ],
        "id": "ar-pierres-valmy-s06"
      },
      {
        "name": "Retour par le vignoble — raccorder les époques",
        "fact": "Le retour longe le vignoble, passe les caves puis rejoint le parking de Valmy.",
        "type": "sequence",
        "q": "Quel ordre clôt la boucle ?",
        "answers": [
          "Vignoble > Caves > Parking de Valmy"
        ],
        "hint": "Les caves précèdent le parking.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Vignoble → caves → Valmy.",
        "routeInstruction": "Suis la clôture et les chemins officiels jusqu’au parking.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ordre clôt la boucle ?",
            "answers": [
              "Vignoble > Caves > Parking de Valmy"
            ],
            "interaction": "sequence",
            "hint": "Les caves précèdent le parking.",
            "hint2": "Vignoble → caves → Valmy.",
            "choices": [
              "Vignoble",
              "Parking de Valmy",
              "Caves"
            ],
            "sequence": [
              "Vignoble",
              "Caves",
              "Parking de Valmy"
            ]
          },
          "adulte": {
            "q": "Quel ordre clôt la boucle ?",
            "answers": [
              "Vignoble > Caves > Parking de Valmy"
            ],
            "interaction": "sequence",
            "hint": "Les caves précèdent le parking.",
            "hint2": "Vignoble → caves → Valmy.",
            "choices": [
              "Parking de Valmy",
              "Caves",
              "Vignoble"
            ],
            "sequence": [
              "Vignoble",
              "Caves",
              "Parking de Valmy"
            ]
          },
          "ado": {
            "q": "Quel ordre clôt la boucle ?",
            "answers": [
              "Vignoble > Caves > Parking de Valmy"
            ],
            "choices": [
              "Parking de Valmy",
              "Caves",
              "Vignoble"
            ],
            "interaction": "sequence",
            "hint": "Les caves précèdent le parking.",
            "hint2": "Vignoble → caves → Valmy."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Vignoble",
          "Parking de Valmy",
          "Caves"
        ],
        "sequence": [
          "Vignoble",
          "Caves",
          "Parking de Valmy"
        ],
        "id": "ar-pierres-valmy-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
    "safety": "Respecter pistes, balisage et clôtures ; les refermer impérativement. Ne pas monter sur le dolmen. Eau et chaussures adaptées. Vérifier accès au massif et risque incendie.",
    "offline": true,
    "territoryId": "argeles",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 3.6,
      "distanceLabel": "3,6 km",
      "walkTime": "1 h 30",
      "gameTime": "≈ 2 h 30 – 3 h avec le jeu",
      "ascentM": 150,
      "descentM": 149,
      "altMaxM": 170,
      "surface": "Parc de Valmy, piste DFCI, chênes-lièges, dolmen, clôtures et vignoble",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-le-dolmen-de-la-cova-de-lalarb/",
      "note": "Métriques reprises de la fiche officielle ; géofences, observabilité et temps avec jeu restent à reconnaître.",
      "playerDistance": "3,6 km",
      "playerAscent": "+150 m / −149 m",
      "playerWalk": "1 h 30 de marche officielle",
      "playerTerrain": "Parc de Valmy, piste DFCI, chênes-lièges, dolmen, clôtures et vignoble",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "Le Dolmen de la Cova de l’Alarb",
      "durationLabel": "1 h 30 de marche officielle • ≈ 2 h 30 – 3 h avec le jeu"
    },
    "teaser": "En 3,6 km, passe du domaine de Valmy à un dolmen et traverse plus de cinq millénaires de présence humaine.",
    "briefing": "FAFA a rangé une page contemporaine au-dessus d’une page très ancienne. Entre les deux, le chemin traverse la forêt et les vignes. Retrouve le dolmen et replace les traces de Valmy dans cette profondeur de temps. Ne touche pas aux vestiges et referme les clôtures lorsque le cheminement autorisé l’exige.",
    "objective": "Reconstituer sept marqueurs du temps et rapporter la chronologie à Valmy.",
    "ending": "MEMOIRE. Le paysage garde des traces très différentes : monument mégalithique, forêt, vignoble, château et chemins actuels se superposent.",
    "territoryFragment": "MEMOIRE",
    "cardTerrain": "Parc de Valmy, piste DFCI, chênes-lièges, dolmen, clôtures et vignoble",
    "cardTime": "≈ 2 h 30 – 3 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "3,6 km"
      ],
      [
        "↗",
        "+150 m / −149 m"
      ],
      [
        "⏱",
        "1 h 30 de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Commencer aujourd’hui",
        "text": "Valmy donne le point de départ contemporain."
      },
      {
        "title": "Suivre les codes du terrain",
        "text": "DFCI et PR rappellent que la randonnée a ses propres règles."
      },
      {
        "title": "Regarder en arrière",
        "text": "Le château devient un repère de distance."
      },
      {
        "title": "Changer de milieu",
        "text": "La forêt de chênes-lièges prépare l’arrivée au monument."
      },
      {
        "title": "Plus de cinq millénaires",
        "text": "Le dolmen fait basculer la chronologie."
      },
      {
        "title": "Respecter le passage",
        "text": "Les clôtures rappellent que le territoire est aussi travaillé et géré."
      },
      {
        "title": "Revenir par le vignoble",
        "text": "Le présent referme la boucle autour du passé."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "La chronologie brisée est fictive. La boucle, les 3,6 km, le dénivelé et les consignes de clôtures viennent de l’Office de tourisme.",
    "finalPrompt": "Quel mot désigne ce que le territoire conserve lorsqu’il garde les traces de plusieurs époques ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Des traces",
        "text": "La piste moderne côtoie des lieux bien plus anciens."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Un monument très ancien",
        "text": "Le dolmen fait survivre une présence humaine lointaine."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Se souvenir par les lieux",
        "text": "Le mot final désigne ce que le paysage conserve."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Reconstitue les trois jalons de ta boucle, du départ au retour.",
      "sequence": [
        "Valmy — ouvrir la chronologie",
        "Cova de l’Alarb — le monument ancien",
        "Retour par le vignoble — raccorder les époques"
      ],
      "choices": [
        "Cova de l’Alarb — le monument ancien",
        "Retour par le vignoble — raccorder les époques",
        "Valmy — ouvrir la chronologie"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel monument mégalithique as-tu rencontré dans la forêt ?",
        "choices": [
          "La Cova de l’Alarb",
          "Le Fort Fanal",
          "Le linteau de Saint-André"
        ],
        "answers": [
          "La Cova de l’Alarb"
        ],
        "explanation": "La Cova de l’Alarb — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Reconstitue les trois jalons de ta boucle, du départ au retour.",
        "sequence": [
          "Valmy — ouvrir la chronologie",
          "Cova de l’Alarb — le monument ancien",
          "Retour par le vignoble — raccorder les époques"
        ],
        "choices": [
          "Cova de l’Alarb — le monument ancien",
          "Retour par le vignoble — raccorder les époques",
          "Valmy — ouvrir la chronologie"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux traces relient le passé ancien aux usages du paysage actuel ? Sélectionne les deux.",
        "choices": [
          "La Cova de l’Alarb est une galerie contemporaine",
          "Les chênes-lièges sont le matériau du linteau roman",
          "Le retour par le vignoble montre une autre occupation du paysage",
          "Le dolmen rattache le parcours à une histoire bien antérieure au château"
        ],
        "multiAnswers": [
          "Le dolmen rattache le parcours à une histoire bien antérieure au château",
          "Le retour par le vignoble montre une autre occupation du paysage"
        ],
        "explanation": "Le dolmen rattache le parcours à une histoire bien antérieure au château. Le retour par le vignoble montre une autre occupation du paysage."
      }
    }
  },
  {
    "id": "ar-vigie-massane",
    "icon": "🗼",
    "title": "La Vigie de la Massane",
    "tag": "Montagne • Tour • Panorama",
    "duration": "5 h 30 de marche officielle • ≈ 6 h 45 – 8 h avec le jeu",
    "difficulty": "Difficile",
    "story": "Un signal fictif venu de la montagne ne peut être compris qu’en remontant toute la chaîne de repères entre Valmy, les dolmens, la fontaine et la tour.",
    "final": "VIGIE",
    "steps": [
      {
        "name": "Valmy — départ vers les Albères",
        "fact": "La randonnée officielle vers la Tour de la Massane part de Valmy et rejoint les pistes au-dessus du domaine.",
        "type": "choice",
        "q": "Quel site sert de point de départ à la boucle ?",
        "answers": [
          "valmy",
          "chateau de valmy",
          "château de valmy"
        ],
        "hint": "Le château donne son nom au parc.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Valmy.",
        "routeInstruction": "Départ au parking du Parc de Valmy.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel site sert de point de départ à la boucle ?",
            "answers": [
              "valmy",
              "chateau de valmy",
              "château de valmy"
            ],
            "interaction": "choice",
            "hint": "Le château donne son nom au parc.",
            "hint2": "Valmy.",
            "choices": [
              "Saint-André",
              "Port-Vendres",
              "Valmy",
              "Paulilles"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel site sert de point de départ à la boucle ?",
            "answers": [
              "valmy",
              "chateau de valmy",
              "château de valmy"
            ],
            "interaction": "text",
            "hint": "Le château donne son nom au parc.",
            "hint2": "Valmy.",
            "choices": [
              "Valmy",
              "Port-Vendres",
              "Paulilles",
              "Saint-André"
            ]
          },
          "ado": {
            "q": "Quel site sert de point de départ à la boucle ?",
            "answers": [
              "valmy",
              "chateau de valmy",
              "château de valmy"
            ],
            "choices": [
              "Port-Vendres",
              "Paulilles",
              "Saint-André",
              "Valmy"
            ],
            "interaction": "choice",
            "hint": "Le château donne son nom au parc.",
            "hint2": "Valmy."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Port-Vendres",
          "Saint-André",
          "Valmy",
          "Paulilles"
        ],
        "id": "ar-vigie-massane-s01"
      },
      {
        "name": "Cova de l’Alarb — première profondeur",
        "fact": "L’itinéraire passe par le dolmen de la Cova de l’Alarb avant de poursuivre vers un second dolmen.",
        "type": "choice",
        "q": "Quel type de monument rencontre-t-on avant la haute montée ?",
        "answers": [
          "dolmen",
          "un dolmen"
        ],
        "hint": "Monument mégalithique.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Un dolmen.",
        "routeInstruction": "Respecte les abords et le balisage.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de monument rencontre-t-on avant la haute montée ?",
            "answers": [
              "dolmen",
              "un dolmen"
            ],
            "interaction": "choice",
            "hint": "Monument mégalithique.",
            "hint2": "Un dolmen.",
            "choices": [
              "Un dolmen",
              "Un phare",
              "Un casino",
              "Une batterie côtière"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de monument rencontre-t-on avant la haute montée ?",
            "answers": [
              "dolmen",
              "un dolmen"
            ],
            "interaction": "text",
            "hint": "Monument mégalithique.",
            "hint2": "Un dolmen.",
            "choices": [
              "Un dolmen",
              "Un phare",
              "Une batterie côtière",
              "Un casino"
            ]
          },
          "ado": {
            "q": "Quel type de monument rencontre-t-on avant la haute montée ?",
            "answers": [
              "dolmen",
              "un dolmen"
            ],
            "choices": [
              "Un phare",
              "Une batterie côtière",
              "Un dolmen",
              "Un casino"
            ],
            "interaction": "choice",
            "hint": "Monument mégalithique.",
            "hint2": "Un dolmen."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un dolmen",
          "Un phare",
          "Un casino",
          "Une batterie côtière"
        ],
        "id": "ar-vigie-massane-s02"
      },
      {
        "name": "Els Collets de Cotlliure — deuxième mégalithe",
        "fact": "La fiche indique ensuite le dolmen dels Collets de Cotlliure, à 274 m, avant de poursuivre la montée.",
        "type": "sequence",
        "q": "Quel dolmen vient en second sur l’ascension ?",
        "answers": [
          "Cova de l’Alarb > Els Collets de Cotlliure"
        ],
        "hint": "La Cova vient d’abord.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Cova → Els Collets.",
        "routeInstruction": "Suis le sentier balisé entre les deux dolmens.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel dolmen vient en second sur l’ascension ?",
            "answers": [
              "Cova de l’Alarb > Els Collets de Cotlliure"
            ],
            "interaction": "sequence",
            "hint": "La Cova vient d’abord.",
            "hint2": "Cova → Els Collets.",
            "choices": [
              "Els Collets de Cotlliure",
              "Cova de l’Alarb"
            ],
            "sequence": [
              "Cova de l’Alarb",
              "Els Collets de Cotlliure"
            ]
          },
          "adulte": {
            "q": "Quel dolmen vient en second sur l’ascension ?",
            "answers": [
              "Cova de l’Alarb > Els Collets de Cotlliure"
            ],
            "interaction": "sequence",
            "hint": "La Cova vient d’abord.",
            "hint2": "Cova → Els Collets.",
            "choices": [
              "Els Collets de Cotlliure",
              "Cova de l’Alarb"
            ],
            "sequence": [
              "Cova de l’Alarb",
              "Els Collets de Cotlliure"
            ]
          },
          "ado": {
            "q": "Quel dolmen vient en second sur l’ascension ?",
            "answers": [
              "Cova de l’Alarb > Els Collets de Cotlliure"
            ],
            "choices": [
              "Els Collets de Cotlliure",
              "Cova de l’Alarb"
            ],
            "interaction": "sequence",
            "hint": "La Cova vient d’abord.",
            "hint2": "Cova → Els Collets."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Els Collets de Cotlliure",
          "Cova de l’Alarb"
        ],
        "sequence": [
          "Cova de l’Alarb",
          "Els Collets de Cotlliure"
        ],
        "id": "ar-vigie-massane-s03"
      },
      {
        "name": "Font Sant Andreu — le point d’eau nommé",
        "fact": "La randonnée passe devant la Font Sant Andreu avant de rejoindre la crête vers la tour.",
        "type": "choice",
        "q": "Quel type de repère est « Font Sant Andreu » ?",
        "answers": [
          "fontaine",
          "source",
          "font",
          "Une fontaine / source"
        ],
        "hint": "« Font » désigne un point d’eau.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Une fontaine / source.",
        "routeInstruction": "Ne compte jamais sur une source naturelle comme eau potable sans information officielle.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de repère est « Font Sant Andreu » ?",
            "answers": [
              "fontaine",
              "source",
              "font",
              "Une fontaine / source"
            ],
            "interaction": "choice",
            "hint": "« Font » désigne un point d’eau.",
            "hint2": "Une fontaine / source.",
            "choices": [
              "Un fort",
              "Une fontaine / source",
              "Une gare",
              "Une plage"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de repère est « Font Sant Andreu » ?",
            "answers": [
              "fontaine",
              "source",
              "font",
              "Une fontaine / source"
            ],
            "interaction": "text",
            "hint": "« Font » désigne un point d’eau.",
            "hint2": "Une fontaine / source.",
            "choices": [
              "Une fontaine / source",
              "Un fort",
              "Une plage",
              "Une gare"
            ]
          },
          "ado": {
            "q": "Quel type de repère est « Font Sant Andreu » ?",
            "answers": [
              "fontaine",
              "source",
              "font",
              "Une fontaine / source"
            ],
            "choices": [
              "Un fort",
              "Une fontaine / source",
              "Une gare",
              "Une plage"
            ],
            "interaction": "choice",
            "hint": "« Font » désigne un point d’eau.",
            "hint2": "Une fontaine / source."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Une gare",
          "Un fort",
          "Une plage",
          "Une fontaine / source"
        ],
        "id": "ar-vigie-massane-s04"
      },
      {
        "name": "Tour de la Massane — la vigie",
        "fact": "La Tour de la Massane, tour médiévale du XIIIe siècle, servit de tour de guet et de repère depuis la mer.",
        "type": "multi",
        "q": "Quelles deux fonctions sont données par la source patrimoniale ?",
        "answers": [
          "tour de guet + repere depuis la mer"
        ],
        "hint": "Surveiller + être vu.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/site-culturel/tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": true,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Guet + repère depuis la mer.",
        "routeInstruction": "Atteins la tour uniquement si l’accès au massif et la météo sont favorables.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelles deux fonctions sont données par la source patrimoniale ?",
            "answers": [
              "tour de guet + repere depuis la mer"
            ],
            "interaction": "multi",
            "hint": "Surveiller + être vu.",
            "hint2": "Guet + repère depuis la mer.",
            "choices": [
              "Tour de guet",
              "Cloître monastique",
              "Repère depuis la mer",
              "Moulin à farine"
            ],
            "multiAnswers": [
              "Tour de guet",
              "Repère depuis la mer"
            ]
          },
          "adulte": {
            "q": "Quelles deux fonctions sont données par la source patrimoniale ?",
            "answers": [
              "tour de guet + repere depuis la mer"
            ],
            "interaction": "multi",
            "hint": "Surveiller + être vu.",
            "hint2": "Guet + repère depuis la mer.",
            "choices": [
              "Cloître monastique",
              "Moulin à farine",
              "Repère depuis la mer",
              "Tour de guet"
            ],
            "multiAnswers": [
              "Tour de guet",
              "Repère depuis la mer"
            ]
          },
          "ado": {
            "q": "Quelles deux fonctions sont données par la source patrimoniale ?",
            "answers": [
              "tour de guet + repere depuis la mer"
            ],
            "choices": [
              "Cloître monastique",
              "Moulin à farine",
              "Repère depuis la mer",
              "Tour de guet"
            ],
            "interaction": "multi",
            "hint": "Surveiller + être vu.",
            "hint2": "Guet + repère depuis la mer."
          }
        },
        "validationFocus": "Prévoir blocage dynamique selon arrêté/risque incendie et vent.",
        "choices": [
          "Cloître monastique",
          "Moulin à farine",
          "Repère depuis la mer",
          "Tour de guet"
        ],
        "multiAnswers": [
          "Tour de guet",
          "Repère depuis la mer"
        ],
        "id": "ar-vigie-massane-s05"
      },
      {
        "name": "Coll del Pomer — quitter la vigie",
        "fact": "Depuis la tour, la fiche redescend au Coll del Pomer avant de poursuivre vers le Roc del Grill.",
        "type": "sequence",
        "q": "Quel ordre suit la descente après la tour ?",
        "answers": [
          "Tour de la Massane > Coll del Pomer > Roc del Grill"
        ],
        "hint": "Le col vient avant le roc.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Tour → Pomer → Roc del Grill.",
        "routeInstruction": "Suis le chemin officiel ; certains sentiers cartographiés ne sont pas praticables selon la fiche.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ordre suit la descente après la tour ?",
            "answers": [
              "Tour de la Massane > Coll del Pomer > Roc del Grill"
            ],
            "interaction": "sequence",
            "hint": "Le col vient avant le roc.",
            "hint2": "Tour → Pomer → Roc del Grill.",
            "choices": [
              "Coll del Pomer",
              "Tour de la Massane",
              "Roc del Grill"
            ],
            "sequence": [
              "Tour de la Massane",
              "Coll del Pomer",
              "Roc del Grill"
            ]
          },
          "adulte": {
            "q": "Quel ordre suit la descente après la tour ?",
            "answers": [
              "Tour de la Massane > Coll del Pomer > Roc del Grill"
            ],
            "interaction": "sequence",
            "hint": "Le col vient avant le roc.",
            "hint2": "Tour → Pomer → Roc del Grill.",
            "choices": [
              "Tour de la Massane",
              "Roc del Grill",
              "Coll del Pomer"
            ],
            "sequence": [
              "Tour de la Massane",
              "Coll del Pomer",
              "Roc del Grill"
            ]
          },
          "ado": {
            "q": "Quel ordre suit la descente après la tour ?",
            "answers": [
              "Tour de la Massane > Coll del Pomer > Roc del Grill"
            ],
            "choices": [
              "Tour de la Massane",
              "Roc del Grill",
              "Coll del Pomer"
            ],
            "interaction": "sequence",
            "hint": "Le col vient avant le roc.",
            "hint2": "Tour → Pomer → Roc del Grill."
          }
        },
        "validationFocus": "Identifier les embranchements à risque d’erreur.",
        "choices": [
          "Roc del Grill",
          "Tour de la Massane",
          "Coll del Pomer"
        ],
        "sequence": [
          "Tour de la Massane",
          "Coll del Pomer",
          "Roc del Grill"
        ],
        "id": "ar-vigie-massane-s06"
      },
      {
        "name": "Saint-Laurent — retour par une autre histoire",
        "fact": "La descente rejoint la chapelle Saint-Laurent puis les pistes menant à Valmy.",
        "type": "choice",
        "q": "Quel type de patrimoine termine la descente avant le retour à Valmy ?",
        "answers": [
          "chapelle",
          "chapelle saint-laurent",
          "saint-laurent",
          "Une chapelle"
        ],
        "hint": "Saint-Laurent.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Une chapelle.",
        "routeInstruction": "Reviens par les pistes officielles vers Valmy.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de patrimoine termine la descente avant le retour à Valmy ?",
            "answers": [
              "chapelle",
              "chapelle saint-laurent",
              "saint-laurent",
              "Une chapelle"
            ],
            "interaction": "choice",
            "hint": "Saint-Laurent.",
            "hint2": "Une chapelle.",
            "choices": [
              "Une gare",
              "Une chapelle",
              "Un dolmen marin",
              "Un phare"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de patrimoine termine la descente avant le retour à Valmy ?",
            "answers": [
              "chapelle",
              "chapelle saint-laurent",
              "saint-laurent",
              "Une chapelle"
            ],
            "interaction": "text",
            "hint": "Saint-Laurent.",
            "hint2": "Une chapelle.",
            "choices": [
              "Une chapelle",
              "Un phare",
              "Une gare",
              "Un dolmen marin"
            ]
          },
          "ado": {
            "q": "Quel type de patrimoine termine la descente avant le retour à Valmy ?",
            "answers": [
              "chapelle",
              "chapelle saint-laurent",
              "saint-laurent",
              "Une chapelle"
            ],
            "choices": [
              "Une chapelle",
              "Un dolmen marin",
              "Un phare",
              "Une gare"
            ],
            "interaction": "choice",
            "hint": "Saint-Laurent.",
            "hint2": "Une chapelle."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un dolmen marin",
          "Une gare",
          "Une chapelle",
          "Un phare"
        ],
        "id": "ar-vigie-massane-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
    "safety": "12,5 km et près de 800 m D+. Équipement montagne, eau, nourriture, coupe-vent. Vérifier accès au massif et carte du risque incendie le jour même. Prudence au vent à la tour.",
    "offline": true,
    "territoryId": "argeles",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile",
      "distanceKm": 12.5,
      "distanceLabel": "12,5 km",
      "walkTime": "5 h 30",
      "gameTime": "≈ 6 h 45 – 8 h avec le jeu",
      "ascentM": 792,
      "descentM": 795,
      "altMaxM": 767,
      "surface": "Massif des Albères, dolmens, forêt, crête, Tour de la Massane et chapelle",
      "accessibility": "À qualifier en reconnaissance Explor’Action.",
      "metricsStatus": "official-route-field-validation-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/la-tour-de-la-massane/",
      "note": "Itinéraire PDIPR ; accès massif et risque incendie à contrôler le jour même.",
      "playerDistance": "12,5 km",
      "playerAscent": "+792 m / −795 m",
      "playerWalk": "5 h 30 de marche officielle",
      "playerTerrain": "Massif des Albères, dolmens, forêt, crête, Tour de la Massane et chapelle",
      "playerNote": "Base officielle de randonnée. Publication bloquée jusqu’à reconnaissance terrain et playtest.",
      "routeType": "Boucle",
      "officialBasis": "La Tour de la Massane",
      "durationLabel": "5 h 30 de marche officielle • ≈ 6 h 45 – 8 h avec le jeu"
    },
    "teaser": "Une vraie randonnée de montagne vers l’un des grands belvédères des Albères, avec archéologie et patrimoine en chemin.",
    "briefing": "FAFA a dessiné un œil au sommet de sa carte. Pour comprendre ce qu’il représente, suis les repères du piémont, des dolmens et de la crête, puis redescends par Saint-Laurent. Ce carnet se complète à partir du relief et de l’histoire, jamais au prix d’une prise de risque. Prévois l’eau, la météo et le retour.",
    "objective": "Atteindre sept repères sans perdre la lecture du territoire entre mer et montagne.",
    "ending": "VIGIE. Depuis la Massane, les traces humaines changent d’échelle : dolmens, chemins, chapelle et côte deviennent les éléments d’une même carte.",
    "territoryFragment": "VIGIE",
    "cardTerrain": "Massif des Albères, dolmens, forêt, crête, Tour de la Massane et chapelle",
    "cardTime": "≈ 6 h 45 – 8 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "12,5 km"
      ],
      [
        "↗",
        "+792 m / −795 m"
      ],
      [
        "⏱",
        "5 h 30 de marche officielle"
      ]
    ],
    "storyBeats": [
      {
        "title": "Valmy comme base",
        "text": "La montagne se lit depuis son pied."
      },
      {
        "title": "Première trace ancienne",
        "text": "La Cova de l’Alarb introduit le temps long."
      },
      {
        "title": "Deuxième dolmen",
        "text": "La montée relie plusieurs marques mégalithiques."
      },
      {
        "title": "Font Sant Andreu",
        "text": "Un repère d’eau précède la crête."
      },
      {
        "title": "La vigie",
        "text": "La tour transforme la côte en panorama."
      },
      {
        "title": "Le col du retour",
        "text": "La descente suit d’autres lignes du relief."
      },
      {
        "title": "Saint-Laurent",
        "text": "Le patrimoine religieux accompagne le retour à Valmy."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le signal fictif est narratif. Le parcours et les métriques sont officiels et inscrits au PDIPR selon la fiche ; les points de jeu restent à reconnaître.",
    "finalPrompt": "Quel mot désigne un poste élevé d’où l’on surveille et observe un vaste territoire ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Monter",
        "text": "Chaque étape donne plus de hauteur."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Guetter",
        "text": "La tour a servi à surveiller."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Un poste élevé",
        "text": "Le mot final désigne cette fonction."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel édifice servait à observer les alentours ?",
        "choices": [
          "La chapelle Saint-Laurent",
          "Le dolmen dels Collets",
          "La Tour de la Massane"
        ],
        "answers": [
          "La Tour de la Massane"
        ],
        "explanation": "La Tour de la Massane — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "text",
        "q": "Quel mot désigne un poste élevé d’où l’on surveille et observe un vaste territoire ?",
        "answers": [
          "VIGIE"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations permettent de distinguer plusieurs usages humains du massif ? Sélectionne les deux.",
        "choices": [
          "Les deux dolmens témoignent d’une occupation ancienne du territoire",
          "Le Coll del Pomer est le premier dolmen du parcours",
          "La tour de guet et la chapelle illustrent des usages patrimoniaux distincts",
          "Font Sant Andreu désigne une batterie côtière"
        ],
        "multiAnswers": [
          "Les deux dolmens témoignent d’une occupation ancienne du territoire",
          "La tour de guet et la chapelle illustrent des usages patrimoniaux distincts"
        ],
        "explanation": "Les deux dolmens témoignent d’une occupation ancienne du territoire. La tour de guet et la chapelle illustrent des usages patrimoniaux distincts."
      }
    }
  },
  {
    "id": "sa-chroniques-abbaye",
    "icon": "📜",
    "title": "Les Chroniques de l’Abbaye",
    "tag": "Monastère • Chronologie • Mémoire",
    "duration": "Métriques à mesurer • ≈ 1 h 15 – 1 h 45 à tester",
    "difficulty": "Facile",
    "story": "Les pages fictives d’une chronique ont été mélangées. Le joueur doit remettre huit siècles d’histoire dans le bon ordre en parcourant le noyau où l’ancien monastère a façonné le village.",
    "final": "CHRONIQUE",
    "steps": [
      {
        "name": "823 — le premier ancrage",
        "fact": "La commune situe la fondation du monastère bénédictin Sant Andreu de la Sureda par l’abbé Miro en 823.",
        "type": "numeric",
        "q": "Quelle année de fondation retient l’histoire municipale ?",
        "answers": [
          "823"
        ],
        "hint": "VIIIe siècle finissant / IXe siècle naissant : trois chiffres.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "numeric",
        "locationMode": "trail",
        "hint2": "823.",
        "routeInstruction": "Commence dans le secteur mairie / Maison de l’Art Roman / église ; point exact à fixer.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelle année de fondation retient l’histoire municipale ?",
            "answers": [
              "823"
            ],
            "interaction": "numeric",
            "hint": "VIIIe siècle finissant / IXe siècle naissant : trois chiffres.",
            "hint2": "823."
          },
          "adulte": {
            "q": "En autonomie : Quelle année de fondation retient l’histoire municipale ?",
            "answers": [
              "823"
            ],
            "interaction": "numeric",
            "hint": "VIIIe siècle finissant / IXe siècle naissant : trois chiffres.",
            "hint2": "823."
          },
          "ado": {
            "q": "Quelle année de fondation retient l’histoire municipale ?",
            "answers": [
              "823"
            ],
            "interaction": "numeric",
            "hint": "VIIIe siècle finissant / IXe siècle naissant : trois chiffres.",
            "hint2": "823."
          }
        },
        "validationFocus": "Choisir un support extérieur où cette date est réellement disponible ou transformer la question en découverte post-énigme.",
        "id": "sa-chroniques-abbaye-s01"
      },
      {
        "name": "Sant Marti de la Vall — avant le site actuel",
        "fact": "Selon la mairie, le monastère fut d’abord situé à Sant Marti de la Vall avant d’être déplacé quelques années plus tard sur le site actuel près de la rivière de Taxo.",
        "type": "sequence",
        "q": "Remets les deux implantations dans l’ordre historique.",
        "answers": [
          "Sant Marti de la Vall > Site actuel près de la rivière de Taxo"
        ],
        "hint": "Le site actuel vient en second.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Sant Marti → site actuel.",
        "routeInstruction": "Cette étape est narrative dans le cœur du village ; aucun déplacement hors parcours vers l’ancien site non localisé pour le jeu.",
        "audience": {
          "enfant": {
            "q": "En famille : Remets les deux implantations dans l’ordre historique.",
            "answers": [
              "Sant Marti de la Vall > Site actuel près de la rivière de Taxo"
            ],
            "interaction": "sequence",
            "hint": "Le site actuel vient en second.",
            "hint2": "Sant Marti → site actuel.",
            "choices": [
              "Site actuel près de la rivière de Taxo",
              "Sant Marti de la Vall"
            ],
            "sequence": [
              "Sant Marti de la Vall",
              "Site actuel près de la rivière de Taxo"
            ]
          },
          "adulte": {
            "q": "Remets les deux implantations dans l’ordre historique.",
            "answers": [
              "Sant Marti de la Vall > Site actuel près de la rivière de Taxo"
            ],
            "interaction": "sequence",
            "hint": "Le site actuel vient en second.",
            "hint2": "Sant Marti → site actuel.",
            "choices": [
              "Site actuel près de la rivière de Taxo",
              "Sant Marti de la Vall"
            ],
            "sequence": [
              "Sant Marti de la Vall",
              "Site actuel près de la rivière de Taxo"
            ]
          },
          "ado": {
            "q": "Remets les deux implantations dans l’ordre historique.",
            "answers": [
              "Sant Marti de la Vall > Site actuel près de la rivière de Taxo"
            ],
            "choices": [
              "Site actuel près de la rivière de Taxo",
              "Sant Marti de la Vall"
            ],
            "interaction": "sequence",
            "hint": "Le site actuel vient en second.",
            "hint2": "Sant Marti → site actuel."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Site actuel près de la rivière de Taxo",
          "Sant Marti de la Vall"
        ],
        "sequence": [
          "Sant Marti de la Vall",
          "Site actuel près de la rivière de Taxo"
        ],
        "id": "sa-chroniques-abbaye-s02"
      },
      {
        "name": "Protection impériale — 823",
        "fact": "Un précepte de juin 823 place l’abbaye et ses biens sous la protection de l’empereur Louis le Pieux et lui accorde l’immunité.",
        "type": "choice",
        "q": "Quel pouvoir protège alors l’abbaye selon le document cité par la commune ?",
        "answers": [
          "empereur",
          "l empereur",
          "Louis le Pieux"
        ],
        "hint": "Louis le Pieux.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "L’empereur.",
        "routeInstruction": "Reste dans le cœur historique ; la mission raconte un document, pas un lieu supplémentaire.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel pouvoir protège alors l’abbaye selon le document cité par la commune ?",
            "answers": [
              "empereur",
              "l empereur",
              "Louis le Pieux"
            ],
            "interaction": "choice",
            "hint": "Louis le Pieux.",
            "hint2": "L’empereur.",
            "choices": [
              "L’empereur",
              "Le maire moderne",
              "Un peintre",
              "Un amiral"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel pouvoir protège alors l’abbaye selon le document cité par la commune ?",
            "answers": [
              "empereur",
              "l empereur",
              "Louis le Pieux"
            ],
            "interaction": "text",
            "hint": "Louis le Pieux.",
            "hint2": "L’empereur.",
            "choices": [
              "L’empereur",
              "Le maire moderne",
              "Un amiral",
              "Un peintre"
            ]
          },
          "ado": {
            "q": "Quel pouvoir protège alors l’abbaye selon le document cité par la commune ?",
            "answers": [
              "empereur",
              "l empereur",
              "Louis le Pieux"
            ],
            "choices": [
              "Le maire moderne",
              "L’empereur",
              "Un peintre",
              "Un amiral"
            ],
            "interaction": "choice",
            "hint": "Louis le Pieux.",
            "hint2": "L’empereur."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Un peintre",
          "Le maire moderne",
          "L’empereur",
          "Un amiral"
        ],
        "id": "sa-chroniques-abbaye-s03"
      },
      {
        "name": "1109 — changer de dépendance",
        "fact": "En 1109, l’abbaye de Saint-André est soumise au monastère de Sainte-Marie de Lagrasse selon la chronologie municipale.",
        "type": "choice",
        "q": "À quel monastère Saint-André est-il rattaché en 1109 ?",
        "answers": [
          "sainte marie de lagrasse",
          "sainte-marie de lagrasse",
          "lagrasse"
        ],
        "hint": "Le nom finit par Lagrasse.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Sainte-Marie de Lagrasse.",
        "routeInstruction": "Associer cette étape à un point extérieur stable après reconnaissance.",
        "audience": {
          "enfant": {
            "q": "En famille : À quel monastère Saint-André est-il rattaché en 1109 ?",
            "answers": [
              "sainte marie de lagrasse",
              "sainte-marie de lagrasse",
              "lagrasse"
            ],
            "interaction": "choice",
            "hint": "Le nom finit par Lagrasse.",
            "hint2": "Sainte-Marie de Lagrasse.",
            "choices": [
              "Montserrat",
              "Cluny",
              "Sainte-Marie de Lagrasse",
              "Saint-Michel de Cuxa"
            ]
          },
          "adulte": {
            "q": "En autonomie : À quel monastère Saint-André est-il rattaché en 1109 ?",
            "answers": [
              "sainte marie de lagrasse",
              "sainte-marie de lagrasse",
              "lagrasse"
            ],
            "interaction": "text",
            "hint": "Le nom finit par Lagrasse.",
            "hint2": "Sainte-Marie de Lagrasse.",
            "choices": [
              "Sainte-Marie de Lagrasse",
              "Saint-Michel de Cuxa",
              "Montserrat",
              "Cluny"
            ]
          },
          "ado": {
            "q": "À quel monastère Saint-André est-il rattaché en 1109 ?",
            "answers": [
              "sainte marie de lagrasse",
              "sainte-marie de lagrasse",
              "lagrasse"
            ],
            "choices": [
              "Montserrat",
              "Sainte-Marie de Lagrasse",
              "Saint-Michel de Cuxa",
              "Cluny"
            ],
            "interaction": "choice",
            "hint": "Le nom finit par Lagrasse.",
            "hint2": "Sainte-Marie de Lagrasse."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Sainte-Marie de Lagrasse",
          "Saint-Michel de Cuxa",
          "Montserrat",
          "Cluny"
        ],
        "id": "sa-chroniques-abbaye-s04"
      },
      {
        "name": "1121 — l’église consacrée",
        "fact": "L’église abbatiale est partiellement reconstruite puis consacrée en 1121 ; la page de l’église donne la date précise du 16 novembre 1121.",
        "type": "numeric",
        "q": "Quelle année marque la consécration de l’église reconstruite ?",
        "answers": [
          "1121"
        ],
        "hint": "Elle est au XIIe siècle.",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "numeric",
        "locationMode": "trail",
        "hint2": "1121.",
        "routeInstruction": "Place-toi dans l’espace public autour de l’église.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelle année marque la consécration de l’église reconstruite ?",
            "answers": [
              "1121"
            ],
            "interaction": "numeric",
            "hint": "Elle est au XIIe siècle.",
            "hint2": "1121."
          },
          "adulte": {
            "q": "En autonomie : Quelle année marque la consécration de l’église reconstruite ?",
            "answers": [
              "1121"
            ],
            "interaction": "numeric",
            "hint": "Elle est au XIIe siècle.",
            "hint2": "1121."
          },
          "ado": {
            "q": "Quelle année marque la consécration de l’église reconstruite ?",
            "answers": [
              "1121"
            ],
            "interaction": "numeric",
            "hint": "Elle est au XIIe siècle.",
            "hint2": "1121."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "id": "sa-chroniques-abbaye-s05",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "XIIIe siècle — le déclin",
        "fact": "La mairie indique que le monastère commence à décliner vers le XIIIe siècle.",
        "type": "choice",
        "q": "À partir de quel siècle le déclin est-il situé ?",
        "answers": [
          "13",
          "xiiie",
          "xiii",
          "13e siecle",
          "xiiie siècle"
        ],
        "hint": "Après la consécration de 1121.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "XIIIe siècle.",
        "routeInstruction": "L’étape doit devenir une lecture de frise ou de déplacement une fois le terrain reconnu.",
        "audience": {
          "enfant": {
            "q": "En famille : À partir de quel siècle le déclin est-il situé ?",
            "answers": [
              "13",
              "xiiie",
              "xiii",
              "13e siecle",
              "xiiie siècle"
            ],
            "interaction": "choice",
            "hint": "Après la consécration de 1121.",
            "hint2": "XIIIe siècle.",
            "choices": [
              "XXe siècle",
              "XVIIIe siècle",
              "XIIIe siècle",
              "IXe siècle"
            ]
          },
          "adulte": {
            "q": "En autonomie : À partir de quel siècle le déclin est-il situé ?",
            "answers": [
              "13",
              "xiiie",
              "xiii",
              "13e siecle",
              "xiiie siècle"
            ],
            "interaction": "text",
            "hint": "Après la consécration de 1121.",
            "hint2": "XIIIe siècle.",
            "choices": [
              "XIIIe siècle",
              "IXe siècle",
              "XVIIIe siècle",
              "XXe siècle"
            ]
          },
          "ado": {
            "q": "À partir de quel siècle le déclin est-il situé ?",
            "answers": [
              "13",
              "xiiie",
              "xiii",
              "13e siecle",
              "xiiie siècle"
            ],
            "choices": [
              "IXe siècle",
              "XIIIe siècle",
              "XVIIIe siècle",
              "XXe siècle"
            ],
            "interaction": "choice",
            "hint": "Après la consécration de 1121.",
            "hint2": "XIIIe siècle."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "XXe siècle",
          "IXe siècle",
          "XIIIe siècle",
          "XVIIIe siècle"
        ],
        "id": "sa-chroniques-abbaye-s06"
      },
      {
        "name": "1592 → Révolution — la dernière transformation",
        "fact": "En 1592, Saint-André est uni à l’abbaye d’Arles-sur-Tech, lien qui subsiste jusqu’à la Révolution française.",
        "type": "sequence",
        "q": "Remets les deux jalons finaux dans l’ordre.",
        "answers": [
          "Union à Arles-sur-Tech en 1592 > Révolution française"
        ],
        "hint": "1592 vient avant la Révolution.",
        "token": "",
        "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "1592 → Révolution française.",
        "routeInstruction": "Final dans le cœur historique, sans nécessité d’entrer dans un bâtiment.",
        "audience": {
          "enfant": {
            "q": "En famille : Remets les deux jalons finaux dans l’ordre.",
            "answers": [
              "Union à Arles-sur-Tech en 1592 > Révolution française"
            ],
            "interaction": "sequence",
            "hint": "1592 vient avant la Révolution.",
            "hint2": "1592 → Révolution française.",
            "choices": [
              "Révolution française",
              "Union à Arles-sur-Tech en 1592"
            ],
            "sequence": [
              "Union à Arles-sur-Tech en 1592",
              "Révolution française"
            ]
          },
          "adulte": {
            "q": "Remets les deux jalons finaux dans l’ordre.",
            "answers": [
              "Union à Arles-sur-Tech en 1592 > Révolution française"
            ],
            "interaction": "sequence",
            "hint": "1592 vient avant la Révolution.",
            "hint2": "1592 → Révolution française.",
            "choices": [
              "Révolution française",
              "Union à Arles-sur-Tech en 1592"
            ],
            "sequence": [
              "Union à Arles-sur-Tech en 1592",
              "Révolution française"
            ]
          },
          "ado": {
            "q": "Remets les deux jalons finaux dans l’ordre.",
            "answers": [
              "Union à Arles-sur-Tech en 1592 > Révolution française"
            ],
            "choices": [
              "Révolution française",
              "Union à Arles-sur-Tech en 1592"
            ],
            "interaction": "sequence",
            "hint": "1592 vient avant la Révolution.",
            "hint2": "1592 → Révolution française."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Révolution française",
          "Union à Arles-sur-Tech en 1592"
        ],
        "sequence": [
          "Union à Arles-sur-Tech en 1592",
          "Révolution française"
        ],
        "id": "sa-chroniques-abbaye-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
    "safety": "Micro-parcours urbain. Traversées, trottoirs et accessibilité à auditer. Aucune entrée dans l’église ou un bâtiment ne doit être indispensable.",
    "offline": true,
    "territoryId": "standre",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": null,
      "distanceLabel": "À mesurer en reconnaissance",
      "walkTime": "À mesurer lors de la reconnaissance Explor’Action",
      "gameTime": "≈ 1 h 15 – 1 h 45 à tester",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "surface": "Cœur historique autour de l’ancienne abbatiale",
      "accessibility": "À qualifier sur place.",
      "metricsStatus": "field-required-no-invented-metric",
      "source": "https://www.saint-andre66.fr/histoire-de-saint-andre-et-jumelage/",
      "note": "La mairie documente l’histoire, mais ne publie pas une boucle pédestre correspondant à cette mission. La distance, D+/D− et les points exacts seront relevés sur place.",
      "playerDistance": "À mesurer",
      "playerAscent": "À mesurer",
      "playerWalk": "À mesurer",
      "playerTerrain": "Cœur historique autour de l’ancienne abbatiale",
      "playerNote": "Aucune métrique pédestre Explor’Action n’est publiée avant mesure réelle.",
      "routeType": "Micro-boucle à construire",
      "officialBasis": "Histoire municipale de l’abbaye + espaces publics du cœur ancien",
      "durationLabel": "Métriques à mesurer • ≈ 1 h 15 – 1 h 45 à tester"
    },
    "teaser": "Une micro-aventure historique qui transforme les dates en récit de fondation, protection, reconstruction, déclin et transformation.",
    "briefing": "Dans le carnet de FAFA, sept pages de chronologie ont été mélangées. Elles racontent une fondation, un déplacement, des protections et des transformations. Au fil des repères documentaires de Saint-André, reconstruis cette histoire et distingue ce que les dates permettent d’affirmer de ce que tu observes aujourd’hui.",
    "objective": "Reconstituer les grands jalons de l’abbaye sans inventer les zones disparues.",
    "ending": "CHRONIQUE. Le village actuel est le résultat de transformations successives : fondation, déplacements, protections, reconstructions et unions ont laissé un héritage durable.",
    "territoryFragment": "CHRONIQUE",
    "cardTerrain": "Cœur historique autour de l’ancienne abbatiale",
    "cardTime": "≈ 1 h 15 – 1 h 45 à tester",
    "playerMetrics": [
      [
        "🥾",
        "À mesurer"
      ],
      [
        "↗",
        "À mesurer"
      ],
      [
        "⏱",
        "À mesurer"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le commencement",
        "text": "823 donne un premier point fixe."
      },
      {
        "title": "Un monastère qui se déplace",
        "text": "Le site actuel n’est pas la première implantation citée."
      },
      {
        "title": "Sous protection",
        "text": "Le pouvoir impérial garantit alors biens et immunité."
      },
      {
        "title": "Nouvelle dépendance",
        "text": "1109 rattache Saint-André à Lagrasse."
      },
      {
        "title": "1121",
        "text": "La consécration donne un nouveau jalon au monument."
      },
      {
        "title": "Le déclin",
        "text": "Le récit change au XIIIe siècle."
      },
      {
        "title": "Une histoire qui continue",
        "text": "1592 puis la Révolution transforment encore le statut du lieu."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Les pages mélangées sont fictives. La chronologie vient de la mairie. Le tracé et toutes les métriques pédestres restent volontairement à mesurer.",
    "finalPrompt": "Quel mot désigne un récit qui consigne des événements dans leur ordre au fil du temps ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Des dates",
        "text": "Les jalons n’ont de sens que dans l’ordre."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Des transformations",
        "text": "Chaque époque modifie le statut ou le bâtiment."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Un récit du temps",
        "text": "Le mot final est un type de récit historique."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Classe ces trois jalons de l’abbaye du plus ancien au plus récent.",
      "sequence": [
        "Protection impériale — 823",
        "1121 — l’église consacrée",
        "1592 → Révolution — la dernière transformation"
      ],
      "choices": [
        "1121 — l’église consacrée",
        "1592 → Révolution — la dernière transformation",
        "Protection impériale — 823"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel événement se place en 1121 ?",
        "choices": [
          "L’union à Arles-sur-Tech",
          "La consécration de l’église",
          "La fondation du monastère"
        ],
        "answers": [
          "La consécration de l’église"
        ],
        "explanation": "La consécration de l’église — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Classe ces trois jalons de l’abbaye du plus ancien au plus récent.",
        "sequence": [
          "Protection impériale — 823",
          "1121 — l’église consacrée",
          "1592 → Révolution — la dernière transformation"
        ],
        "choices": [
          "1121 — l’église consacrée",
          "1592 → Révolution — la dernière transformation",
          "Protection impériale — 823"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux affirmations rétablissent la chronologie de la fondation et de la consécration ? Sélectionne les deux.",
        "choices": [
          "La dépendance à Lagrasse précède la consécration de 1121",
          "La fondation et la protection impériale sont rattachées à 823",
          "L’union à Arles-sur-Tech précède la fondation",
          "Le déclin commence seulement après la Révolution"
        ],
        "multiAnswers": [
          "La fondation et la protection impériale sont rattachées à 823",
          "La dépendance à Lagrasse précède la consécration de 1121"
        ],
        "explanation": "La fondation et la protection impériale sont rattachées à 823. La dépendance à Lagrasse précède la consécration de 1121."
      }
    }
  },
  {
    "id": "sa-pierres-images",
    "icon": "🖼️",
    "title": "Des Pierres aux Images",
    "tag": "Art • Médiation • Patrimoine",
    "duration": "Métriques à mesurer • ≈ 1 h 15 – 1 h 45 à tester",
    "difficulty": "Facile",
    "story": "Un conservateur fictif a perdu les liens entre objet réel, reproduction, exposition et modèle 3D. Le joueur doit retrouver comment un même village raconte son patrimoine avec plusieurs langages.",
    "final": "TRANSMISSION",
    "steps": [
      {
        "name": "Chevet et Hôtel de Ville — deux époques face à face",
        "fact": "La Galerie d’Art municipale est installée au premier étage de l’Hôtel de Ville, situé face au chevet de l’église romane.",
        "type": "choice",
        "q": "Quel bâtiment moderne fait face au chevet de l’église selon la mairie ?",
        "answers": [
          "hotel de ville",
          "hôtel de ville",
          "mairie",
          "L’Hôtel de Ville"
        ],
        "hint": "C’est aussi la mairie.",
        "token": "",
        "source": "https://www.saint-andre66.fr/decouvertes/",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "L’Hôtel de Ville.",
        "routeInstruction": "Résous depuis l’espace public ; l’entrée dans la mairie reste facultative.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel bâtiment moderne fait face au chevet de l’église selon la mairie ?",
            "answers": [
              "hotel de ville",
              "hôtel de ville",
              "mairie",
              "L’Hôtel de Ville"
            ],
            "interaction": "choice",
            "hint": "C’est aussi la mairie.",
            "hint2": "L’Hôtel de Ville.",
            "choices": [
              "L’Hôtel de Ville",
              "Le phare",
              "Le château royal",
              "La gare"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel bâtiment moderne fait face au chevet de l’église selon la mairie ?",
            "answers": [
              "hotel de ville",
              "hôtel de ville",
              "mairie",
              "L’Hôtel de Ville"
            ],
            "interaction": "text",
            "hint": "C’est aussi la mairie.",
            "hint2": "L’Hôtel de Ville.",
            "choices": [
              "L’Hôtel de Ville",
              "La gare",
              "Le phare",
              "Le château royal"
            ]
          },
          "ado": {
            "q": "Quel bâtiment moderne fait face au chevet de l’église selon la mairie ?",
            "answers": [
              "hotel de ville",
              "hôtel de ville",
              "mairie",
              "L’Hôtel de Ville"
            ],
            "choices": [
              "Le phare",
              "Le château royal",
              "La gare",
              "L’Hôtel de Ville"
            ],
            "interaction": "choice",
            "hint": "C’est aussi la mairie.",
            "hint2": "L’Hôtel de Ville."
          }
        },
        "validationFocus": "Choisir un emplacement sûr permettant de voir réellement la relation mairie/chevet.",
        "choices": [
          "La gare",
          "Le phare",
          "L’Hôtel de Ville",
          "Le château royal"
        ],
        "id": "sa-pierres-images-s01",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Galerie municipale — l’art change chaque mois",
        "fact": "La Galerie d’Art accueille chaque mois des expositions temporaires de peintures, sculptures ou photographies.",
        "type": "multi",
        "q": "Quels trois médiums sont explicitement cités par la mairie ?",
        "answers": [
          "peintures + sculptures + photos"
        ],
        "hint": "Trois arts visuels.",
        "token": "",
        "source": "https://www.saint-andre66.fr/decouvertes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Peintures + sculptures + photos.",
        "routeInstruction": "L’énigme doit rester faisable de l’extérieur si la galerie est fermée.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels trois médiums sont explicitement cités par la mairie ?",
            "answers": [
              "peintures + sculptures + photos"
            ],
            "interaction": "multi",
            "hint": "Trois arts visuels.",
            "hint2": "Peintures + sculptures + photos.",
            "choices": [
              "Sculptures",
              "Peintures",
              "Photos",
              "Courses automobiles"
            ],
            "multiAnswers": [
              "Peintures",
              "Sculptures",
              "Photos"
            ]
          },
          "adulte": {
            "q": "Quels trois médiums sont explicitement cités par la mairie ?",
            "answers": [
              "peintures + sculptures + photos"
            ],
            "interaction": "multi",
            "hint": "Trois arts visuels.",
            "hint2": "Peintures + sculptures + photos.",
            "choices": [
              "Photos",
              "Courses automobiles",
              "Peintures",
              "Sculptures"
            ],
            "multiAnswers": [
              "Peintures",
              "Sculptures",
              "Photos"
            ]
          },
          "ado": {
            "q": "Quels trois médiums sont explicitement cités par la mairie ?",
            "answers": [
              "peintures + sculptures + photos"
            ],
            "choices": [
              "Photos",
              "Courses automobiles",
              "Peintures",
              "Sculptures"
            ],
            "interaction": "multi",
            "hint": "Trois arts visuels.",
            "hint2": "Peintures + sculptures + photos."
          }
        },
        "validationFocus": "Créer un fallback permanent sur signalétique extérieure.",
        "choices": [
          "Photos",
          "Courses automobiles",
          "Sculptures",
          "Peintures"
        ],
        "multiAnswers": [
          "Peintures",
          "Sculptures",
          "Photos"
        ],
        "id": "sa-pierres-images-s02"
      },
      {
        "name": "Mario Chichorro — une salle permanente",
        "fact": "Une salle de la galerie est réservée de manière permanente aux œuvres singulières et colorées de Mario Chichorro.",
        "type": "choice",
        "q": "Quel artiste possède cet espace permanent ?",
        "answers": [
          "mario chichorro",
          "chichorro"
        ],
        "hint": "Son prénom est Mario.",
        "token": "",
        "source": "https://www.saint-andre66.fr/decouvertes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Mario Chichorro.",
        "routeInstruction": "Visite intérieure uniquement en bonus aux horaires d’ouverture ; réponse principale à rendre possible autrement.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel artiste possède cet espace permanent ?",
            "answers": [
              "mario chichorro",
              "chichorro"
            ],
            "interaction": "choice",
            "hint": "Son prénom est Mario.",
            "hint2": "Mario Chichorro.",
            "choices": [
              "Henri Matisse",
              "Mario Chichorro",
              "André Derain",
              "Aristide Maillol"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel artiste possède cet espace permanent ?",
            "answers": [
              "mario chichorro",
              "chichorro"
            ],
            "interaction": "text",
            "hint": "Son prénom est Mario.",
            "hint2": "Mario Chichorro.",
            "choices": [
              "Mario Chichorro",
              "Henri Matisse",
              "André Derain",
              "Aristide Maillol"
            ]
          },
          "ado": {
            "q": "Quel artiste possède cet espace permanent ?",
            "answers": [
              "mario chichorro",
              "chichorro"
            ],
            "choices": [
              "Mario Chichorro",
              "Aristide Maillol",
              "André Derain",
              "Henri Matisse"
            ],
            "interaction": "choice",
            "hint": "Son prénom est Mario.",
            "hint2": "Mario Chichorro."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Henri Matisse",
          "André Derain",
          "Aristide Maillol",
          "Mario Chichorro"
        ],
        "id": "sa-pierres-images-s03"
      },
      {
        "name": "Maison de l’Art Roman — interpréter plutôt que collectionner",
        "fact": "La Maison de l’Art Roman est un centre d’interprétation de l’ancien monastère, avec reproductions de sculptures, bornes interactives et ressources pédagogiques.",
        "type": "multi",
        "q": "Quels deux outils de médiation sont explicitement proposés ?",
        "answers": [
          "bornes interactives + fiches pedagogiques"
        ],
        "hint": "Un écran + des supports papier.",
        "token": "",
        "source": "https://tourismesaintandre.wixsite.com/artroman/utile",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Bornes interactives + fiches pédagogiques.",
        "routeInstruction": "Le passage intérieur reste facultatif pour le gameplay public.",
        "audience": {
          "enfant": {
            "q": "En famille : Quels deux outils de médiation sont explicitement proposés ?",
            "answers": [
              "bornes interactives + fiches pedagogiques"
            ],
            "interaction": "multi",
            "hint": "Un écran + des supports papier.",
            "hint2": "Bornes interactives + fiches pédagogiques.",
            "choices": [
              "Bornes interactives",
              "Fiches pédagogiques",
              "Simulateur de bateau",
              "Télescope astronomique"
            ],
            "multiAnswers": [
              "Bornes interactives",
              "Fiches pédagogiques"
            ]
          },
          "adulte": {
            "q": "Quels deux outils de médiation sont explicitement proposés ?",
            "answers": [
              "bornes interactives + fiches pedagogiques"
            ],
            "interaction": "multi",
            "hint": "Un écran + des supports papier.",
            "hint2": "Bornes interactives + fiches pédagogiques.",
            "choices": [
              "Simulateur de bateau",
              "Fiches pédagogiques",
              "Bornes interactives",
              "Télescope astronomique"
            ],
            "multiAnswers": [
              "Bornes interactives",
              "Fiches pédagogiques"
            ]
          },
          "ado": {
            "q": "Quels deux outils de médiation sont explicitement proposés ?",
            "answers": [
              "bornes interactives + fiches pedagogiques"
            ],
            "choices": [
              "Simulateur de bateau",
              "Fiches pédagogiques",
              "Bornes interactives",
              "Télescope astronomique"
            ],
            "interaction": "multi",
            "hint": "Un écran + des supports papier.",
            "hint2": "Bornes interactives + fiches pédagogiques."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Simulateur de bateau",
          "Fiches pédagogiques",
          "Télescope astronomique",
          "Bornes interactives"
        ],
        "multiAnswers": [
          "Bornes interactives",
          "Fiches pédagogiques"
        ],
        "id": "sa-pierres-images-s04",
        "lat": 42.5523889,
        "lng": 2.9715,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Chapiteaux du cloître — montrer l’absent",
        "fact": "La Maison présente notamment des reproductions de chapiteaux du XIIe siècle de l’ancien cloître de Saint-André.",
        "type": "choice",
        "q": "Quelle partie de l’ancien monastère est évoquée par ces chapiteaux ?",
        "answers": [
          "cloitre",
          "cloître",
          "ancien cloitre",
          "Le cloître"
        ],
        "hint": "Un espace monastique organisé autour d’une cour.",
        "token": "",
        "source": "https://tourismesaintandre.wixsite.com/artroman/utile",
        "gpsConfidence": "navigation-zone",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Le cloître.",
        "routeInstruction": "Le jeu ne doit pas inventer l’emplacement exact du cloître disparu.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelle partie de l’ancien monastère est évoquée par ces chapiteaux ?",
            "answers": [
              "cloitre",
              "cloître",
              "ancien cloitre",
              "Le cloître"
            ],
            "interaction": "choice",
            "hint": "Un espace monastique organisé autour d’une cour.",
            "hint2": "Le cloître.",
            "choices": [
              "Le cloître",
              "Le phare",
              "La tour de guet",
              "Le port"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quelle partie de l’ancien monastère est évoquée par ces chapiteaux ?",
            "answers": [
              "cloitre",
              "cloître",
              "ancien cloitre",
              "Le cloître"
            ],
            "interaction": "text",
            "hint": "Un espace monastique organisé autour d’une cour.",
            "hint2": "Le cloître.",
            "choices": [
              "Le cloître",
              "Le phare",
              "Le port",
              "La tour de guet"
            ]
          },
          "ado": {
            "q": "Quelle partie de l’ancien monastère est évoquée par ces chapiteaux ?",
            "answers": [
              "cloitre",
              "cloître",
              "ancien cloitre",
              "Le cloître"
            ],
            "choices": [
              "La tour de guet",
              "Le port",
              "Le phare",
              "Le cloître"
            ],
            "interaction": "choice",
            "hint": "Un espace monastique organisé autour d’une cour.",
            "hint2": "Le cloître."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "La tour de guet",
          "Le port",
          "Le phare",
          "Le cloître"
        ],
        "id": "sa-pierres-images-s05",
        "lat": 42.5523889,
        "lng": 2.9715,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Terrae Cognitae — passer en 3D",
        "fact": "La commune valorise un projet de photogrammétrie et de drones permettant d’explorer gratuitement en 3D des monuments, abbayes, églises, châteaux ou ermitages.",
        "type": "multi",
        "q": "Quelles deux technologies sont citées pour produire ces explorations ?",
        "answers": [
          "photogrammetrie + drones"
        ],
        "hint": "Une technique d’images + un appareil volant.",
        "token": "",
        "source": "https://www.saint-andre66.fr/terrae-cognitae/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Photogrammétrie + drones.",
        "routeInstruction": "Aucun usage du téléphone 3D n’est obligatoire en extérieur ; le projet sert de découverte culturelle.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelles deux technologies sont citées pour produire ces explorations ?",
            "answers": [
              "photogrammetrie + drones"
            ],
            "interaction": "multi",
            "hint": "Une technique d’images + un appareil volant.",
            "hint2": "Photogrammétrie + drones.",
            "choices": [
              "Rayons X médicaux",
              "Photogrammétrie",
              "Drones",
              "Sonar sous-marin"
            ],
            "multiAnswers": [
              "Photogrammétrie",
              "Drones"
            ]
          },
          "adulte": {
            "q": "Quelles deux technologies sont citées pour produire ces explorations ?",
            "answers": [
              "photogrammetrie + drones"
            ],
            "interaction": "multi",
            "hint": "Une technique d’images + un appareil volant.",
            "hint2": "Photogrammétrie + drones.",
            "choices": [
              "Rayons X médicaux",
              "Photogrammétrie",
              "Drones",
              "Sonar sous-marin"
            ],
            "multiAnswers": [
              "Photogrammétrie",
              "Drones"
            ]
          },
          "ado": {
            "q": "Quelles deux technologies sont citées pour produire ces explorations ?",
            "answers": [
              "photogrammetrie + drones"
            ],
            "choices": [
              "Rayons X médicaux",
              "Photogrammétrie",
              "Drones",
              "Sonar sous-marin"
            ],
            "interaction": "multi",
            "hint": "Une technique d’images + un appareil volant.",
            "hint2": "Photogrammétrie + drones."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Photogrammétrie",
          "Sonar sous-marin",
          "Rayons X médicaux",
          "Drones"
        ],
        "multiAnswers": [
          "Photogrammétrie",
          "Drones"
        ],
        "id": "sa-pierres-images-s06"
      },
      {
        "name": "Du chevet à l’image — synthèse",
        "fact": "La Maison de l’Art Roman permet de comprendre l’ancien monastère à partir de reproductions et de ressources de médiation. Le carnet met cette lecture en relation avec l’église voisine.",
        "type": "choice",
        "q": "Quel mot commun décrit le fait de rendre un patrimoine compréhensible par plusieurs supports ?",
        "answers": [
          "mediation",
          "médiation",
          "transmission"
        ],
        "hint": "Il s’agit de transmettre et expliquer.",
        "token": "",
        "source": "https://tourismesaintandre.wixsite.com/artroman/utile",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Médiation.",
        "routeInstruction": "Final dans l’espace public entre mairie, Maison de l’Art Roman et église.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel mot commun décrit le fait de rendre un patrimoine compréhensible par plusieurs supports ?",
            "answers": [
              "mediation",
              "médiation",
              "transmission"
            ],
            "interaction": "choice",
            "hint": "Il s’agit de transmettre et expliquer.",
            "hint2": "Médiation.",
            "choices": [
              "Médiation",
              "Navigation maritime",
              "Compétition",
              "Dissimulation"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel mot commun décrit le fait de rendre un patrimoine compréhensible par plusieurs supports ?",
            "answers": [
              "mediation",
              "médiation",
              "transmission"
            ],
            "interaction": "text",
            "hint": "Il s’agit de transmettre et expliquer.",
            "hint2": "Médiation.",
            "choices": [
              "Médiation",
              "Dissimulation",
              "Compétition",
              "Navigation maritime"
            ]
          },
          "ado": {
            "q": "Quel mot commun décrit le fait de rendre un patrimoine compréhensible par plusieurs supports ?",
            "answers": [
              "mediation",
              "médiation",
              "transmission"
            ],
            "choices": [
              "Compétition",
              "Médiation",
              "Dissimulation",
              "Navigation maritime"
            ],
            "interaction": "choice",
            "hint": "Il s’agit de transmettre et expliquer.",
            "hint2": "Médiation."
          }
        },
        "validationFocus": "Vérifier que la conclusion reste concrète et pas trop abstraite pour le public enfant.",
        "choices": [
          "Navigation maritime",
          "Dissimulation",
          "Compétition",
          "Médiation"
        ],
        "id": "sa-pierres-images-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.saint-andre66.fr/decouvertes/",
    "safety": "Cœur urbain. Les intérieurs municipaux ont des horaires ; la mission doit rester terminable quand ils sont fermés. Prudence aux traversées et accès PMR à qualifier.",
    "offline": true,
    "territoryId": "standre",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": null,
      "distanceLabel": "À mesurer en reconnaissance",
      "walkTime": "À mesurer lors de la reconnaissance Explor’Action",
      "gameTime": "≈ 1 h 15 – 1 h 45 à tester",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "surface": "Cœur de village : mairie, galerie, Maison de l’Art Roman et abords de l’église",
      "accessibility": "À qualifier sur place.",
      "metricsStatus": "field-required-no-invented-metric",
      "source": "https://www.saint-andre66.fr/decouvertes/",
      "note": "Mission hybride culture/patrimoine à construire dans les espaces publics. Les horaires des lieux intérieurs ne doivent jamais empêcher de finir la mission.",
      "playerDistance": "À mesurer",
      "playerAscent": "À mesurer",
      "playerWalk": "À mesurer",
      "playerTerrain": "Cœur de village : mairie, galerie, Maison de l’Art Roman et abords de l’église",
      "playerNote": "Aucune métrique pédestre Explor’Action n’est publiée avant mesure réelle.",
      "routeType": "Micro-boucle à construire",
      "officialBasis": "Équipements culturels municipaux + Terrae Cognitae",
      "durationLabel": "Métriques à mesurer • ≈ 1 h 15 – 1 h 45 à tester"
    },
    "teaser": "De l’église à la galerie, découvre comment Saint-André fait dialoguer art roman, création contemporaine et nouvelles technologies.",
    "briefing": "FAFA s’arrête entre le chevet et la mairie : comment transmettre une histoire lorsque ses objets sont absents, déplacés ou fragiles ? Observe les lieux de création et de médiation, retrouve le rôle des reproductions et découvre ce que les images en trois dimensions apportent. Les visites intérieures restent facultatives.",
    "objective": "Relier sept formes de médiation culturelle sans dépendre des expositions temporaires.",
    "ending": "TRANSMISSION. Le patrimoine reste vivant lorsqu’il peut être regardé, expliqué, reproduit et réinterprété par plusieurs générations.",
    "territoryFragment": "TRANSMISSION",
    "cardTerrain": "Cœur de village : mairie, galerie, Maison de l’Art Roman et abords de l’église",
    "cardTime": "≈ 1 h 15 – 1 h 45 à tester",
    "playerMetrics": [
      [
        "🥾",
        "À mesurer"
      ],
      [
        "↗",
        "À mesurer"
      ],
      [
        "⏱",
        "À mesurer"
      ]
    ],
    "storyBeats": [
      {
        "title": "Deux façades se répondent",
        "text": "Mairie et église ouvrent le dialogue entre présent et passé."
      },
      {
        "title": "L’art change",
        "text": "Les expositions temporaires renouvellent le regard."
      },
      {
        "title": "Un artiste reste",
        "text": "Mario Chichorro donne aussi un ancrage permanent."
      },
      {
        "title": "Interpréter le roman",
        "text": "La Maison ne collectionne pas seulement : elle explique."
      },
      {
        "title": "Montrer ce qui a disparu",
        "text": "Les reproductions de chapiteaux rendent lisible l’ancien cloître."
      },
      {
        "title": "Le patrimoine en 3D",
        "text": "La photogrammétrie ouvre un autre mode d’accès."
      },
      {
        "title": "Un même objectif",
        "text": "Tous ces dispositifs servent à transmettre."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "Le conservateur fictif est narratif. Les équipements, l’exposition permanente Mario Chichorro et Terrae Cognitae sont documentés par la mairie. Le tracé et les métriques restent à mesurer.",
    "finalPrompt": "Quel mot résume le passage d’un patrimoine d’une époque ou d’une personne à une autre ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Montrer",
        "text": "Une exposition rend des œuvres accessibles."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Expliquer",
        "text": "La Maison de l’Art Roman interprète le monument."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Faire passer",
        "text": "Le mot final décrit le fait de faire parvenir un héritage aux suivants."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel mot résume le passage d’un patrimoine d’une époque ou d’une personne à une autre ?",
      "choices": [
        "Conservation",
        "Transmission",
        "Restauration"
      ],
      "answers": [
        "TRANSMISSION"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel outil permet d’explorer des monuments en trois dimensions ?",
        "choices": [
          "Le balisage jaune",
          "La photogrammétrie",
          "La table d’orientation"
        ],
        "answers": [
          "La photogrammétrie"
        ],
        "explanation": "La photogrammétrie — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel mot résume le passage d’un patrimoine d’une époque ou d’une personne à une autre ?",
        "choices": [
          "Conservation",
          "Transmission",
          "Restauration"
        ],
        "answers": [
          "TRANSMISSION"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux moyens de transmission permettent de relier patrimoine et création ? Sélectionne les deux.",
        "choices": [
          "La Maison de l’Art Roman est présentée comme un port de plaisance",
          "Les chapiteaux reproduits sont des originaux exposés dans la rue",
          "Les reproductions et la 3D peuvent rendre accessibles des éléments absents",
          "La galerie accueille des expositions temporaires et une salle permanente"
        ],
        "multiAnswers": [
          "La galerie accueille des expositions temporaires et une salle permanente",
          "Les reproductions et la 3D peuvent rendre accessibles des éléments absents"
        ],
        "explanation": "La galerie accueille des expositions temporaires et une salle permanente. Les reproductions et la 3D peuvent rendre accessibles des éléments absents."
      }
    }
  },
  {
    "id": "sa-portes-albere",
    "icon": "🧭",
    "title": "Les Portes de l’Albère",
    "tag": "Orientation • Piémont • Liaison",
    "duration": "Métriques à mesurer • ≈ 1 h 30 – 2 h à tester",
    "difficulty": "Facile",
    "story": "Une boussole fictive ne donne plus le nord : elle n’indique que des noms de rues et deux directions de l’EV8. Le joueur doit comprendre comment Saint-André s’ouvre vers le massif et les territoires voisins.",
    "final": "ORIENTATION",
    "steps": [
      {
        "name": "Allée de la Liberté — sortir du noyau",
        "fact": "La liaison officielle vers l’EV8 part de l’Allée de la Liberté puis tourne rue du Miloussa.",
        "type": "sequence",
        "q": "Quel enchaînement ouvre le corridor documenté ?",
        "answers": [
          "Allée de la Liberté > Rue du Miloussa"
        ],
        "hint": "Le départ est devant la mairie.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Allée de la Liberté → rue du Miloussa.",
        "routeInstruction": "Prototype piéton : n’utiliser ce corridor qu’après reconnaissance des trottoirs et traversées.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel enchaînement ouvre le corridor documenté ?",
            "answers": [
              "Allée de la Liberté > Rue du Miloussa"
            ],
            "interaction": "sequence",
            "hint": "Le départ est devant la mairie.",
            "hint2": "Allée de la Liberté → rue du Miloussa.",
            "choices": [
              "Rue du Miloussa",
              "Allée de la Liberté"
            ],
            "sequence": [
              "Allée de la Liberté",
              "Rue du Miloussa"
            ]
          },
          "adulte": {
            "q": "Quel enchaînement ouvre le corridor documenté ?",
            "answers": [
              "Allée de la Liberté > Rue du Miloussa"
            ],
            "interaction": "sequence",
            "hint": "Le départ est devant la mairie.",
            "hint2": "Allée de la Liberté → rue du Miloussa.",
            "choices": [
              "Rue du Miloussa",
              "Allée de la Liberté"
            ],
            "sequence": [
              "Allée de la Liberté",
              "Rue du Miloussa"
            ]
          },
          "ado": {
            "q": "Quel enchaînement ouvre le corridor documenté ?",
            "answers": [
              "Allée de la Liberté > Rue du Miloussa"
            ],
            "choices": [
              "Rue du Miloussa",
              "Allée de la Liberté"
            ],
            "interaction": "sequence",
            "hint": "Le départ est devant la mairie.",
            "hint2": "Allée de la Liberté → rue du Miloussa."
          }
        },
        "validationFocus": "Vérifier continuité piétonne ; la source est cyclable, pas pédestre.",
        "choices": [
          "Rue du Miloussa",
          "Allée de la Liberté"
        ],
        "sequence": [
          "Allée de la Liberté",
          "Rue du Miloussa"
        ],
        "id": "sa-portes-albere-s01"
      },
      {
        "name": "Route Nationale — le passage partagé",
        "fact": "La fiche cyclable rejoint la Route Nationale puis demande de tourner à droite.",
        "type": "choice",
        "q": "Quel type de voie impose ici un contrôle de sécurité renforcé ?",
        "answers": [
          "route nationale",
          "la route nationale"
        ],
        "hint": "Le nom lui-même indique une voie routière.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "La Route Nationale.",
        "routeInstruction": "Ne publier aucune étape ici tant que traversées et trottoirs n’ont pas été reconnus.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel type de voie impose ici un contrôle de sécurité renforcé ?",
            "answers": [
              "route nationale",
              "la route nationale"
            ],
            "interaction": "choice",
            "hint": "Le nom lui-même indique une voie routière.",
            "hint2": "La Route Nationale.",
            "choices": [
              "Un sentier forestier fermé",
              "Un quai",
              "La Route Nationale",
              "Une plage"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel type de voie impose ici un contrôle de sécurité renforcé ?",
            "answers": [
              "route nationale",
              "la route nationale"
            ],
            "interaction": "text",
            "hint": "Le nom lui-même indique une voie routière.",
            "hint2": "La Route Nationale.",
            "choices": [
              "La Route Nationale",
              "Un sentier forestier fermé",
              "Une plage",
              "Un quai"
            ]
          },
          "ado": {
            "q": "Quel type de voie impose ici un contrôle de sécurité renforcé ?",
            "answers": [
              "route nationale",
              "la route nationale"
            ],
            "choices": [
              "Un quai",
              "Une plage",
              "Un sentier forestier fermé",
              "La Route Nationale"
            ],
            "interaction": "choice",
            "hint": "Le nom lui-même indique une voie routière.",
            "hint2": "La Route Nationale."
          }
        },
        "validationFocus": "Audit circulation impératif ; déplacer l’étape si nécessaire.",
        "choices": [
          "Une plage",
          "Un quai",
          "Un sentier forestier fermé",
          "La Route Nationale"
        ],
        "id": "sa-portes-albere-s02"
      },
      {
        "name": "Rue des Albères — le massif entre dans le jeu",
        "fact": "Le corridor tourne ensuite rue des Albères.",
        "type": "choice",
        "q": "Quel massif est directement évoqué par le nom de cette rue ?",
        "answers": [
          "alberes",
          "albères",
          "les alberes",
          "les albères"
        ],
        "hint": "Le village est au pied de ce massif.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Les Albères.",
        "routeInstruction": "Repérer en reconnaissance si un point de vue réel sur le massif peut remplacer la simple question de nom.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel massif est directement évoqué par le nom de cette rue ?",
            "answers": [
              "alberes",
              "albères",
              "les alberes",
              "les albères"
            ],
            "interaction": "choice",
            "hint": "Le village est au pied de ce massif.",
            "hint2": "Les Albères.",
            "choices": [
              "Le Jura",
              "Les Albères",
              "Les Alpes",
              "Les Vosges"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel massif est directement évoqué par le nom de cette rue ?",
            "answers": [
              "alberes",
              "albères",
              "les alberes",
              "les albères"
            ],
            "interaction": "text",
            "hint": "Le village est au pied de ce massif.",
            "hint2": "Les Albères.",
            "choices": [
              "Les Albères",
              "Les Alpes",
              "Les Vosges",
              "Le Jura"
            ]
          },
          "ado": {
            "q": "Quel massif est directement évoqué par le nom de cette rue ?",
            "answers": [
              "alberes",
              "albères",
              "les alberes",
              "les albères"
            ],
            "choices": [
              "Les Albères",
              "Le Jura",
              "Les Alpes",
              "Les Vosges"
            ],
            "interaction": "choice",
            "hint": "Le village est au pied de ce massif.",
            "hint2": "Les Albères."
          }
        },
        "validationFocus": "Priorité : transformer en énigme panoramique réelle si visibilité suffisante.",
        "choices": [
          "Les Alpes",
          "Les Albères",
          "Les Vosges",
          "Le Jura"
        ],
        "id": "sa-portes-albere-s03"
      },
      {
        "name": "Rue des Mimosas — le corridor tourne",
        "fact": "Après la rue des Albères, la fiche indique la rue des Mimosas.",
        "type": "sequence",
        "q": "Quel ordre est documenté ?",
        "answers": [
          "Rue des Albères > Rue des Mimosas > Rue Joan Cayrol"
        ],
        "hint": "Mimosas se place au milieu.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "sequence",
        "locationMode": "trail",
        "hint2": "Albères → Mimosas → Joan Cayrol.",
        "routeInstruction": "Rester sur les cheminements piétons réellement disponibles.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel ordre est documenté ?",
            "answers": [
              "Rue des Albères > Rue des Mimosas > Rue Joan Cayrol"
            ],
            "interaction": "sequence",
            "hint": "Mimosas se place au milieu.",
            "hint2": "Albères → Mimosas → Joan Cayrol.",
            "choices": [
              "Rue des Albères",
              "Rue Joan Cayrol",
              "Rue des Mimosas"
            ],
            "sequence": [
              "Rue des Albères",
              "Rue des Mimosas",
              "Rue Joan Cayrol"
            ]
          },
          "adulte": {
            "q": "Quel ordre est documenté ?",
            "answers": [
              "Rue des Albères > Rue des Mimosas > Rue Joan Cayrol"
            ],
            "interaction": "sequence",
            "hint": "Mimosas se place au milieu.",
            "hint2": "Albères → Mimosas → Joan Cayrol.",
            "choices": [
              "Rue Joan Cayrol",
              "Rue des Mimosas",
              "Rue des Albères"
            ],
            "sequence": [
              "Rue des Albères",
              "Rue des Mimosas",
              "Rue Joan Cayrol"
            ]
          },
          "ado": {
            "q": "Quel ordre est documenté ?",
            "answers": [
              "Rue des Albères > Rue des Mimosas > Rue Joan Cayrol"
            ],
            "choices": [
              "Rue Joan Cayrol",
              "Rue des Mimosas",
              "Rue des Albères"
            ],
            "interaction": "sequence",
            "hint": "Mimosas se place au milieu.",
            "hint2": "Albères → Mimosas → Joan Cayrol."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Rue des Mimosas",
          "Rue Joan Cayrol",
          "Rue des Albères"
        ],
        "sequence": [
          "Rue des Albères",
          "Rue des Mimosas",
          "Rue Joan Cayrol"
        ],
        "id": "sa-portes-albere-s04"
      },
      {
        "name": "Rue Joan Cayrol — approcher la sortie",
        "fact": "La liaison rejoint la rue Joan Cayrol puis poursuit jusqu’à Sorède et l’EV8.",
        "type": "choice",
        "q": "Quel grand itinéraire cyclable devient l’objectif du corridor ?",
        "answers": [
          "ev8",
          "eurovelo 8",
          "EV8"
        ],
        "hint": "Deux lettres/chiffres.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "EV8.",
        "routeInstruction": "Ne pas confondre l’itinéraire vélo avec une validation pédestre.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel grand itinéraire cyclable devient l’objectif du corridor ?",
            "answers": [
              "ev8",
              "eurovelo 8",
              "EV8"
            ],
            "interaction": "choice",
            "hint": "Deux lettres/chiffres.",
            "hint2": "EV8.",
            "choices": [
              "Autoroute A9",
              "Canal du Midi",
              "EV8",
              "GR20"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel grand itinéraire cyclable devient l’objectif du corridor ?",
            "answers": [
              "ev8",
              "eurovelo 8",
              "EV8"
            ],
            "interaction": "text",
            "hint": "Deux lettres/chiffres.",
            "hint2": "EV8.",
            "choices": [
              "EV8",
              "GR20",
              "Autoroute A9",
              "Canal du Midi"
            ]
          },
          "ado": {
            "q": "Quel grand itinéraire cyclable devient l’objectif du corridor ?",
            "answers": [
              "ev8",
              "eurovelo 8",
              "EV8"
            ],
            "choices": [
              "EV8",
              "Canal du Midi",
              "GR20",
              "Autoroute A9"
            ],
            "interaction": "choice",
            "hint": "Deux lettres/chiffres.",
            "hint2": "EV8."
          }
        },
        "validationFocus": "Confirmer sur place la formulation, l’observabilité, le point exact et la sécurité.",
        "choices": [
          "Canal du Midi",
          "Autoroute A9",
          "GR20",
          "EV8"
        ],
        "id": "sa-portes-albere-s05"
      },
      {
        "name": "Interface EV8 — choisir une direction",
        "fact": "La fiche précise que l’EV8 part à gauche vers Argelès et à droite vers Le Boulou.",
        "type": "multi",
        "q": "Quelles deux destinations sont explicitement données depuis l’interface EV8 ?",
        "answers": [
          "argeles + le boulou"
        ],
        "hint": "Une vers la côte, l’autre vers l’intérieur.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "multi",
        "locationMode": "trail",
        "hint2": "Argelès + Le Boulou.",
        "routeInstruction": "Le point final exact doit être choisi hors flux cyclable.",
        "audience": {
          "enfant": {
            "q": "En famille : Quelles deux destinations sont explicitement données depuis l’interface EV8 ?",
            "answers": [
              "argeles + le boulou"
            ],
            "interaction": "multi",
            "hint": "Une vers la côte, l’autre vers l’intérieur.",
            "hint2": "Argelès + Le Boulou.",
            "choices": [
              "Cerbère",
              "Le Boulou",
              "Argelès",
              "Banyuls"
            ],
            "multiAnswers": [
              "Argelès",
              "Le Boulou"
            ]
          },
          "adulte": {
            "q": "Quelles deux destinations sont explicitement données depuis l’interface EV8 ?",
            "answers": [
              "argeles + le boulou"
            ],
            "interaction": "multi",
            "hint": "Une vers la côte, l’autre vers l’intérieur.",
            "hint2": "Argelès + Le Boulou.",
            "choices": [
              "Banyuls",
              "Le Boulou",
              "Cerbère",
              "Argelès"
            ],
            "multiAnswers": [
              "Argelès",
              "Le Boulou"
            ]
          },
          "ado": {
            "q": "Quelles deux destinations sont explicitement données depuis l’interface EV8 ?",
            "answers": [
              "argeles + le boulou"
            ],
            "choices": [
              "Banyuls",
              "Le Boulou",
              "Cerbère",
              "Argelès"
            ],
            "interaction": "multi",
            "hint": "Une vers la côte, l’autre vers l’intérieur.",
            "hint2": "Argelès + Le Boulou."
          }
        },
        "validationFocus": "Identifier un espace sûr pour l’énigme et le demi-tour.",
        "choices": [
          "Le Boulou",
          "Banyuls",
          "Cerbère",
          "Argelès"
        ],
        "multiAnswers": [
          "Argelès",
          "Le Boulou"
        ],
        "id": "sa-portes-albere-s06"
      },
      {
        "name": "Retour vers Saint-André — la porte du massif",
        "fact": "La commune décrit Saint-André comme situé sur le piémont nord des Albères, proche d’Argelès et porte d’entrée d’un arrière-pays au pied du massif.",
        "type": "choice",
        "q": "Quel mot de paysage décrit la position du village au pied d’un relief ?",
        "answers": [
          "piemont",
          "piémont"
        ],
        "hint": "C’est la zone au pied d’un massif.",
        "token": "",
        "source": "https://www.saint-andre66.fr/decouvertes/",
        "gpsConfidence": "field-coordinate-required",
        "access": "Extérieur / cheminement à confirmer en reconnaissance Explor’Action.",
        "season": "Sous réserve des conditions locales, fermetures, météo et réglementation en vigueur.",
        "photoBonus": false,
        "expertBonus": "Résous l’étape à partir du lieu réel avant de consulter la découverte.",
        "interaction": "choice",
        "locationMode": "trail",
        "hint2": "Piémont.",
        "routeInstruction": "Le retour Explor’Action sera défini après reconnaissance pour éviter une simple répétition de l’aller.",
        "audience": {
          "enfant": {
            "q": "En famille : Quel mot de paysage décrit la position du village au pied d’un relief ?",
            "answers": [
              "piemont",
              "piémont"
            ],
            "interaction": "choice",
            "hint": "C’est la zone au pied d’un massif.",
            "hint2": "Piémont.",
            "choices": [
              "Estuaire",
              "Delta",
              "Piémont",
              "Atoll"
            ]
          },
          "adulte": {
            "q": "En autonomie : Quel mot de paysage décrit la position du village au pied d’un relief ?",
            "answers": [
              "piemont",
              "piémont"
            ],
            "interaction": "text",
            "hint": "C’est la zone au pied d’un massif.",
            "hint2": "Piémont.",
            "choices": [
              "Piémont",
              "Estuaire",
              "Atoll",
              "Delta"
            ]
          },
          "ado": {
            "q": "Quel mot de paysage décrit la position du village au pied d’un relief ?",
            "answers": [
              "piemont",
              "piémont"
            ],
            "choices": [
              "Piémont",
              "Delta",
              "Estuaire",
              "Atoll"
            ],
            "interaction": "choice",
            "hint": "C’est la zone au pied d’un massif.",
            "hint2": "Piémont."
          }
        },
        "validationFocus": "Concevoir une vraie boucle de retour si le réseau piéton le permet.",
        "choices": [
          "Estuaire",
          "Delta",
          "Atoll",
          "Piémont"
        ],
        "id": "sa-portes-albere-s07"
      }
    ],
    "lastVerified": "2026-09-09",
    "sourceSummary": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
    "safety": "Prototype à reconnaître à pied. La source est une liaison cyclable sur voies partagées : prudence maximale aux routes et traversées. Ne pas publier avant audit piéton complet.",
    "offline": true,
    "territoryId": "standre",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": null,
      "distanceLabel": "À mesurer en reconnaissance",
      "walkTime": "À mesurer lors de la reconnaissance Explor’Action",
      "gameTime": "≈ 1 h 30 – 2 h à tester",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "surface": "Rues du village puis liaison documentée vers l’interface EV8",
      "accessibility": "À qualifier sur place.",
      "metricsStatus": "field-required-no-invented-metric",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/liaison-mairie-de-saint-andre-ev8-sorede/",
      "note": "La source officielle décrit une liaison cyclable de 2,2 km (+28/-3 m), pas une randonnée pédestre. Explor’Action ne reprend donc pas ces chiffres comme métriques joueur : le corridor doit être reconnu à pied et mesuré indépendamment.",
      "playerDistance": "À mesurer",
      "playerAscent": "À mesurer",
      "playerWalk": "À mesurer",
      "playerTerrain": "Rues du village puis liaison documentée vers l’interface EV8",
      "playerNote": "Aucune métrique pédestre Explor’Action n’est publiée avant mesure réelle.",
      "routeType": "Aller-retour / boucle Explor’Action à définir",
      "officialBasis": "Liaison cyclable officielle Mairie de Saint-André – EV8 Sorède utilisée uniquement comme corridor documentaire",
      "durationLabel": "Métriques à mesurer • ≈ 1 h 30 – 2 h à tester"
    },
    "teaser": "Sors du cœur historique et transforme un corridor réel vers l’EV8 en aventure d’orientation entre village, plaine et Albères.",
    "briefing": "FAFA ouvre un carnet de reconnaissance du piémont des Albères. Les noms des rues et la liaison à l’EV8 indiquent des directions, mais le cheminement piéton n’est pas encore vérifié. Cette aventure est réservée à l’étude et à la reconnaissance autorisée ; aucune consigne ne t’invite à t’engager sur une route non reconnue.",
    "objective": "Relier sept repères directionnels et comprendre la position de Saint-André au piémont des Albères.",
    "ending": "ORIENTATION. Le village n’est pas isolé : ses rues et l’EV8 l’inscrivent dans un réseau de directions entre massif, côte et plaine.",
    "territoryFragment": "ORIENTATION",
    "cardTerrain": "Rues du village puis liaison documentée vers l’interface EV8",
    "cardTime": "≈ 1 h 30 – 2 h à tester",
    "playerMetrics": [
      [
        "🥾",
        "À mesurer"
      ],
      [
        "↗",
        "À mesurer"
      ],
      [
        "⏱",
        "À mesurer"
      ]
    ],
    "storyBeats": [
      {
        "title": "Quitter la place",
        "text": "L’Allée de la Liberté ouvre le corridor."
      },
      {
        "title": "La route impose la prudence",
        "text": "L’orientation n’a de sens que si le passage est sûr."
      },
      {
        "title": "Le massif dans un nom",
        "text": "Rue des Albères annonce le relief voisin."
      },
      {
        "title": "Une séquence de rues",
        "text": "Le joueur reconstruit le corridor sans GPS fictif."
      },
      {
        "title": "Rejoindre un grand axe",
        "text": "Joan Cayrol conduit vers l’EV8."
      },
      {
        "title": "Deux directions",
        "text": "Argelès et Le Boulou montrent deux ouvertures du territoire."
      },
      {
        "title": "Comprendre le piémont",
        "text": "Le retour donne enfin un mot à la position de Saint-André."
      }
    ],
    "playerStatus": "development-research",
    "scenarioDisclaimer": "La boussole défaillante est fictive. Les rues et directions sont sourcées par la fiche EV8, mais aucune métrique cyclable n’est réutilisée comme métrique pédestre Explor’Action.",
    "finalPrompt": "Quel mot décrit l’action de se situer et de choisir une direction à partir de repères ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Carte 1 — Choisir son passage",
        "text": "Les rues imposent des décisions."
      },
      {
        "unlockAt": 5,
        "title": "Carte 2 — Un axe plus large",
        "text": "L’EV8 relie le village à d’autres destinations."
      },
      {
        "unlockAt": 7,
        "title": "Carte 3 — Se situer",
        "text": "Le mot final est une compétence de déplacement."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel mot décrit l’action de se situer et de choisir une direction à partir de repères ?",
      "choices": [
        "Orientation",
        "Observation",
        "Chronologie"
      ],
      "answers": [
        "ORIENTATION"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel réseau cyclable est cité dans le carnet ?",
        "choices": [
          "EV8",
          "Le Cami d’Anicet",
          "PR ARG2"
        ],
        "answers": [
          "EV8"
        ],
        "explanation": "EV8 — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel mot décrit l’action de se situer et de choisir une direction à partir de repères ?",
        "choices": [
          "Orientation",
          "Observation",
          "Chronologie"
        ],
        "answers": [
          "ORIENTATION"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux affirmations respectent les données du carnet sans prétendre certifier un itinéraire à pied ? Sélectionne les deux.",
        "choices": [
          "La fiche documente une liaison cyclable et non une validation pédestre",
          "L’EV8 est présentée comme un itinéraire sous-marin",
          "La Route Nationale est certifiée sûre à pied dans ce carnet",
          "Saint-André est situé au piémont nord des Albères"
        ],
        "multiAnswers": [
          "La fiche documente une liaison cyclable et non une validation pédestre",
          "Saint-André est situé au piémont nord des Albères"
        ],
        "explanation": "La fiche documente une liaison cyclable et non une validation pédestre. Saint-André est situé au piémont nord des Albères."
      }
    }
  },
  {
    "id": "ba-ligne-rivage",
    "territoryId": "banyuls",
    "icon": "🌊",
    "title": "La Ligne du Rivage",
    "tag": "QUASI-PLAT • Mer • Art • Sciences",
    "duration": "1 h 30 de marche officielle • ≈ 2 h–2 h 45 avec le jeu",
    "difficulty": "Facile",
    "story": "FAFA a dessiné six cases dans son carnet, sans tracer la ligne qui les relie. En partant des Elmes, découvre ce qui fait tenir ensemble la promenade, les œuvres et le laboratoire. À chaque arrêt, ajoute une pièce au dessin ; au Troc, il devra avoir un sens.",
    "final": "RIVAGE",
    "steps": [
      {
        "name": "Plage des Elmes",
        "fact": "Le parcours officiel part de la plage des Elmes et rejoint le centre de Banyuls.",
        "type": "choice",
        "q": "Quel élément relie les Elmes au reste de cette balade littorale ?",
        "answers": [
          "la mer"
        ],
        "hint": "Regarde du côté opposé aux bâtiments.",
        "hint2": "Pense à l’étendue d’eau salée qui borde la ville.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Commence à la plage des Elmes, depuis l’espace public. Le centre vient ensuite.",
        "audience": {
          "enfant": {
            "q": "En regardant la plage, quel grand élément naturel vois-tu jusqu’à l’horizon ?",
            "answers": [
              "la mer"
            ],
            "interaction": "choice",
            "hint": "Regarde du côté opposé aux bâtiments.",
            "hint2": "Pense à l’étendue d’eau salée qui borde la ville.",
            "choices": [
              "Une forêt",
              "La mer",
              "Un lac"
            ]
          },
          "adulte": {
            "q": "Quel milieu explique la continuité du paysage entre les Elmes et le centre ?",
            "answers": [
              "la mer",
              "mer",
              "méditerranée",
              "mer méditerranée"
            ],
            "interaction": "text",
            "hint": "Regarde du côté opposé aux bâtiments.",
            "hint2": "Pense à l’étendue d’eau salée qui borde la ville.",
            "choices": [
              "La mer",
              "Une forêt",
              "Un lac"
            ]
          },
          "ado": {
            "q": "Quel élément relie les Elmes au reste de cette balade littorale ?",
            "answers": [
              "la mer"
            ],
            "choices": [
              "La mer",
              "Un lac",
              "Une forêt"
            ],
            "interaction": "choice",
            "hint": "Regarde du côté opposé aux bâtiments.",
            "hint2": "Pense à l’étendue d’eau salée qui borde la ville."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Un lac",
          "La mer",
          "Une forêt"
        ],
        "id": "ba-ligne-rivage-s01"
      },
      {
        "name": "Cap d’Osne",
        "fact": "Le parcours passe par le Cap d’Osne avant de descendre vers la plage centrale.",
        "type": "text",
        "q": "Retrouve dans ton itinéraire le nom du cap qui précède le centre.",
        "answers": [
          "cap d osne",
          "cap d’osna",
          "cap d’osne",
          "cap osna",
          "cap osne"
        ],
        "hint": "Relis l’ordre des lieux de la balade.",
        "hint2": "Le nom recherché commence par « Cap d’ ».",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis le trottoir vers le Cap d’Osne.",
        "audience": {
          "enfant": {
            "q": "Quel dessin de paysage correspond à un cap ?",
            "answers": [
              "Une pointe de terre qui avance dans la mer"
            ],
            "interaction": "choice",
            "hint": "Observe la rencontre de la terre et de l’eau.",
            "hint2": "La terre avance vers la mer.",
            "choices": [
              "Une vallée entre deux collines",
              "Une pointe de terre qui avance dans la mer",
              "Un lac fermé"
            ]
          },
          "adulte": {
            "q": "Dans ton carnet, quel relief côtier fait la transition entre les Elmes et la plage centrale ?",
            "answers": [
              "cap d osne",
              "cap d’osna",
              "cap d’osne",
              "cap osna",
              "cap osne"
            ],
            "interaction": "text",
            "hint": "Relis l’ordre des lieux de la balade.",
            "hint2": "Le nom recherché commence par « Cap d’ »."
          },
          "ado": {
            "q": "Retrouve dans ton itinéraire le nom du cap qui précède le centre.",
            "answers": [
              "cap d osne",
              "cap d’osna",
              "cap d’osne",
              "cap osna",
              "cap osne"
            ],
            "interaction": "text",
            "hint": "Relis l’ordre des lieux de la balade.",
            "hint2": "Le nom recherché commence par « Cap d’ »."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-ligne-rivage-s02"
      },
      {
        "name": "Office de tourisme — Maillol",
        "fact": "Une œuvre de Maillol est visible devant l’Office de tourisme.",
        "type": "text",
        "q": "Quel sculpteur banyulenc relie l’œuvre du départ aux allées suivantes ?",
        "answers": [
          "maillol",
          "aristide maillol"
        ],
        "hint": "Compare le nom du circuit artistique avec celui des allées.",
        "hint2": "Son prénom est Aristide.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Continue sur le front de mer.",
        "audience": {
          "enfant": {
            "q": "Quel artiste a donné son nom aux allées que tu vas rejoindre ?",
            "answers": [
              "maillol",
              "aristide maillol"
            ],
            "interaction": "text",
            "hint": "Compare le nom du circuit artistique avec celui des allées.",
            "hint2": "Son prénom est Aristide."
          },
          "adulte": {
            "q": "Recompose les trois repères de la promenade jusqu’à l’œuvre associée à Maillol.",
            "answers": [
              "Plage des Elmes > Cap d’Osne > Office de tourisme"
            ],
            "interaction": "sequence",
            "hint": "Remonte au début du carnet.",
            "hint2": "Le cap précède l’arrivée dans le centre.",
            "choices": [
              "Office de tourisme",
              "Plage des Elmes",
              "Cap d’Osne"
            ],
            "sequence": [
              "Plage des Elmes",
              "Cap d’Osne",
              "Office de tourisme"
            ]
          },
          "ado": {
            "q": "Quel sculpteur banyulenc relie l’œuvre du départ aux allées suivantes ?",
            "answers": [
              "maillol",
              "aristide maillol"
            ],
            "interaction": "text",
            "hint": "Compare le nom du circuit artistique avec celui des allées.",
            "hint2": "Son prénom est Aristide."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-ligne-rivage-s03"
      },
      {
        "name": "Allées Maillol",
        "fact": "Les allées Maillol conduisent vers le Laboratoire Arago.",
        "type": "sequence",
        "q": "Reconstitue l’enchaînement des trois repères du carnet.",
        "answers": [
          "office > allees maillol > laboratoire"
        ],
        "hint": "Retrouve d’abord le lieu où l’on renseigne les visiteurs.",
        "hint2": "La recherche scientifique ferme cette séquence.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "sequence",
        "locationMode": "trail",
        "routeInstruction": "Suis les allées Maillol.",
        "audience": {
          "enfant": {
            "q": "Replace les lieux dans l’ordre de votre promenade : du renseignement touristique à la recherche sur la mer.",
            "answers": [
              "office > allees maillol > laboratoire"
            ],
            "interaction": "sequence",
            "hint": "Retrouve d’abord le lieu où l’on renseigne les visiteurs.",
            "hint2": "La recherche scientifique ferme cette séquence.",
            "choices": [
              "Laboratoire",
              "Allées Maillol",
              "Office"
            ],
            "sequence": [
              "Office",
              "Allées Maillol",
              "Laboratoire"
            ]
          },
          "adulte": {
            "q": "Ordonne les lieux selon leurs fonctions : accueillir, évoquer l’art, étudier la mer.",
            "answers": [
              "office > allees maillol > laboratoire"
            ],
            "interaction": "sequence",
            "hint": "Retrouve d’abord le lieu où l’on renseigne les visiteurs.",
            "hint2": "La recherche scientifique ferme cette séquence.",
            "choices": [
              "Allées Maillol",
              "Laboratoire",
              "Office"
            ],
            "sequence": [
              "Office",
              "Allées Maillol",
              "Laboratoire"
            ]
          },
          "ado": {
            "q": "Reconstitue l’enchaînement des trois repères du carnet.",
            "answers": [
              "office > allees maillol > laboratoire"
            ],
            "interaction": "sequence",
            "hint": "Retrouve d’abord le lieu où l’on renseigne les visiteurs.",
            "hint2": "La recherche scientifique ferme cette séquence.",
            "choices": [
              "Allées Maillol",
              "Laboratoire",
              "Office"
            ],
            "sequence": [
              "Office",
              "Allées Maillol",
              "Laboratoire"
            ]
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-ligne-rivage-s04",
        "choices": [
          "Allées Maillol",
          "Office",
          "Laboratoire"
        ],
        "sequence": [
          "Office",
          "Allées Maillol",
          "Laboratoire"
        ]
      },
      {
        "name": "Laboratoire Arago",
        "fact": "La station marine de Banyuls est liée à Henri de Lacaze-Duthiers.",
        "type": "choice",
        "q": "Quel domaine de recherche relie le Laboratoire Arago au littoral ?",
        "answers": [
          "sciences marines"
        ],
        "hint": "Pense au milieu qui accompagne toute la promenade.",
        "hint2": "Le domaine étudié concerne les organismes et les milieux marins.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Reste sur la promenade aménagée.",
        "audience": {
          "enfant": {
            "q": "Ici, étudie-t-on surtout la mer ou les avions ?",
            "answers": [
              "sciences marines"
            ],
            "interaction": "choice",
            "hint": "Pense au milieu qui accompagne toute la promenade.",
            "hint2": "Le domaine étudié concerne les organismes et les milieux marins.",
            "choices": [
              "Chemin de fer",
              "Aviation",
              "Sciences marines"
            ]
          },
          "adulte": {
            "q": "Quel champ scientifique explique le lien entre la station de recherche et le milieu traversé ?",
            "answers": [
              "sciences marines",
              "science marine",
              "sciences de la mer",
              "océanographie"
            ],
            "interaction": "text",
            "hint": "Pense au milieu qui accompagne toute la promenade.",
            "hint2": "Le domaine étudié concerne les organismes et les milieux marins.",
            "choices": [
              "Sciences marines",
              "Aviation",
              "Chemin de fer"
            ]
          },
          "ado": {
            "q": "Quel domaine de recherche relie le Laboratoire Arago au littoral ?",
            "answers": [
              "sciences marines"
            ],
            "choices": [
              "Chemin de fer",
              "Sciences marines",
              "Aviation"
            ],
            "interaction": "choice",
            "hint": "Pense au milieu qui accompagne toute la promenade.",
            "hint2": "Le domaine étudié concerne les organismes et les milieux marins."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Aviation",
          "Chemin de fer",
          "Sciences marines"
        ],
        "id": "ba-ligne-rivage-s05"
      },
      {
        "name": "Plage du Troc",
        "fact": "Le parcours officiel se termine vers la plage du Troc.",
        "type": "text",
        "q": "Quel lieu marque la fin du parcours décrit dans ton carnet ?",
        "answers": [
          "plage du troc"
        ],
        "hint": "Relis le trajet depuis les Elmes.",
        "hint2": "Le nom se termine par Troc.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Rejoins le Troc par le cheminement officiel.",
        "audience": {
          "enfant": {
            "q": "Tu arrives au dernier repère du carnet. Sur quelle plage se termine la balade ?",
            "answers": [
              "plage du troc"
            ],
            "interaction": "choice",
            "hint": "Relis le trajet depuis les Elmes.",
            "hint2": "Le nom se termine par Troc.",
            "choices": [
              "Place Bassères",
              "Plage des Elmes",
              "Plage du Troc"
            ]
          },
          "adulte": {
            "q": "En reliant les découvertes du bord de mer, nomme le lieu qui clôt le parcours décrit.",
            "answers": [
              "plage du troc"
            ],
            "interaction": "text",
            "hint": "Relis le trajet depuis les Elmes.",
            "hint2": "Le nom se termine par Troc."
          },
          "ado": {
            "q": "Quel lieu marque la fin du parcours décrit dans ton carnet ?",
            "answers": [
              "plage du troc"
            ],
            "interaction": "text",
            "hint": "Relis le trajet depuis les Elmes.",
            "hint2": "Le nom se termine par Troc."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-ligne-rivage-s06"
      }
    ],
    "teaser": "Une ligne lumineuse traverse Banyuls des Elmes au Troc. FAFA te demande de suivre la mer sans quitter le fil qui relie art, port et sciences.",
    "briefing": "FAFA a dessiné six cases dans son carnet, sans tracer la ligne qui les relie. En partant des Elmes, découvre ce qui fait tenir ensemble la promenade, les œuvres et le laboratoire. À chaque arrêt, ajoute une pièce au dessin ; au Troc, il devra avoir un sens.",
    "objective": "Relier les repères du front de mer en privilégiant une expérience accessible et continue.",
    "ending": "Le dessin est complet : la mer n’est pas seulement le décor de la promenade. Elle relie les façons de se déplacer, de créer et d’étudier le territoire. FAFA referme le carnet sur cette découverte.",
    "territoryFragment": "RIVAGE",
    "cardTerrain": "Front de mer des Elmes au Troc",
    "cardTime": "1 h 30 de marche officielle • ≈ 2 h–2 h 45 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "2,8 km"
      ],
      [
        "↗",
        "+77 m / −73 m"
      ],
      [
        "⏱",
        "1 h 30 marche"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le bord du carnet",
        "text": "Aux Elmes, tu as identifié le milieu commun. FAFA trace le premier trait au crayon : il reste à voir ce qui change lorsque la côte se plie."
      },
      {
        "title": "Le trait se courbe",
        "text": "Au cap, le trait change de direction. Ce n’est plus un simple bord sur une carte ; il devient un paysage qui se lit en marchant."
      },
      {
        "title": "Un artiste dans le dessin",
        "text": "Le nom de Maillol ajoute une présence humaine à la ligne. Le carnet n’est plus uniquement géographique : il commence à raconter la ville."
      },
      {
        "title": "Le fil de la promenade",
        "text": "Les repères s’enchaînent dans le bon ordre. Tu peux maintenant distinguer les lieux d’art de la prochaine découverte scientifique."
      },
      {
        "title": "Changer de regard",
        "text": "Le laboratoire donne au bord de mer une autre fonction : ici, ce milieu devient un objet d’étude. Une dernière plage ferme le dessin."
      },
      {
        "title": "Le dernier trait",
        "text": "Tu as relié les six repères. Compare maintenant les trois façons dont la ville rencontre la mer : promenade, art et science."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Comment nomme-t-on le bord de la mer, là où l’eau rencontre la terre ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "De plage en plage",
        "text": "Des Elmes à la plage centrale, la mer reste ton repère."
      },
      {
        "unlockAt": 3,
        "title": "L’art face à l’eau",
        "text": "Les œuvres et les allées Maillol prolongent ta lecture de la baie."
      },
      {
        "unlockAt": 6,
        "title": "La rencontre des milieux",
        "text": "Cherche le nom du bord de la mer, en six lettres."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
    "routeType": "Traversée pédestre",
    "expedition": false,
    "flatRoute": true,
    "safetyWarning": "Parcours littoral : prudence aux escaliers et traversées.",
    "route": {
      "level": "facile",
      "levelLabel": "Facile",
      "distanceKm": 2.8,
      "distanceLabel": "2,8 km",
      "walkTime": "1 h 30",
      "gameTime": "≈ 2 h–2 h 45",
      "ascentM": 77,
      "descentM": 73,
      "altMaxM": null,
      "surface": "Front de mer des Elmes au Troc",
      "accessibility": "À confirmer selon escaliers et passages du sentier littoral.",
      "metricsStatus": "official-route-field-monitoring",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/e-12-sentier-littoral-guide-oti-banyuls-sur-mer-plage-des-elmes-plage-du-troc/",
      "note": "Métriques issues de la fiche officielle ; conditions locales à contrôler le jour du départ.",
      "playerDistance": "2,8 km",
      "playerAscent": "+77 m / −73 m",
      "playerWalk": "1 h 30 de marche officielle",
      "playerTerrain": "Sentier littoral et front de mer",
      "playerNote": "Parcours côtier à faible dénivelé relatif, avec escaliers et passages littoraux possibles.",
      "routeType": "Traversée pédestre",
      "officialBasis": "Sentier littoral Les Elmes → Le Troc"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel rapprochement explique le mieux les six repères que tu as réunis ?",
      "choices": [
        "La promenade suit uniquement des édifices militaires",
        "La mer relie promenade, art et recherche scientifique",
        "La ville se comprend uniquement depuis la montagne"
      ],
      "answers": [
        "La mer relie promenade, art et recherche scientifique"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel lieu relie le bord de mer à la recherche scientifique ?",
        "choices": [
          "Le Laboratoire Arago",
          "Le Cap d’Osne",
          "Les Elmes"
        ],
        "answers": [
          "Le Laboratoire Arago"
        ],
        "explanation": "Le Laboratoire Arago — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel rapprochement explique le mieux les six repères que tu as réunis ?",
        "choices": [
          "La promenade suit uniquement des édifices militaires",
          "La mer relie promenade, art et recherche scientifique",
          "La ville se comprend uniquement depuis la montagne"
        ],
        "answers": [
          "La mer relie promenade, art et recherche scientifique"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux éléments permettent de tracer une ligne cohérente entre promenade, art et science ? Sélectionne les deux.",
        "choices": [
          "Le départ documenté se situe au col del Bast",
          "Le parcours relie les Elmes au Troc en passant par le centre",
          "Le Laboratoire Arago est un ouvrage défensif",
          "Les repères Maillol et Arago illustrent art et recherche sur le littoral"
        ],
        "multiAnswers": [
          "Le parcours relie les Elmes au Troc en passant par le centre",
          "Les repères Maillol et Arago illustrent art et recherche sur le littoral"
        ],
        "explanation": "Le parcours relie les Elmes au Troc en passant par le centre. Les repères Maillol et Arago illustrent art et recherche sur le littoral."
      }
    }
  },
  {
    "id": "ba-expedition-walter",
    "territoryId": "banyuls",
    "icon": "🧭",
    "title": "Expédition spéciale — La Trace de Walter Benjamin",
    "tag": "EXPÉDITION • Mémoire • Crêtes • Frontière",
    "duration": "6 h 30 de marche officielle • ≈ 8 h 30–11 h avec le jeu",
    "difficulty": "Difficile",
    "story": "FAFA t’invite à parcourir ces lieux avec retenue. Le mémorial Lisa et Hans Fittko ouvre une lecture du relief et de la frontière, liée au parcours de Walter Benjamin. Les cols et les crêtes ne sont pas des trophées : prends le temps de comprendre les passages, et renonce si les conditions ne permettent pas de continuer en sécurité.",
    "final": "MÉMOIRE",
    "steps": [
      {
        "name": "Mémorial Lisa et Hans Fittko",
        "fact": "Le départ documenté passe par le mémorial Lisa et Hans Fittko.",
        "type": "choice",
        "q": "Quel principe doit primer sur la compétition le long de ce parcours ?",
        "answers": [
          "memoire"
        ],
        "hint": "Un mémorial invite à se souvenir.",
        "hint2": "Il s’agit du souvenir transmis aux générations suivantes.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Depuis Banyuls, rejoins le mémorial.",
        "audience": {
          "enfant": {
            "q": "Au mémorial, cherche ce que l’on veut préserver : le souvenir ou un record sportif ?",
            "answers": [
              "memoire"
            ],
            "interaction": "choice",
            "hint": "Un mémorial invite à se souvenir.",
            "hint2": "Il s’agit du souvenir transmis aux générations suivantes.",
            "choices": [
              "Mémoire",
              "Compétition"
            ]
          },
          "adulte": {
            "q": "Quel enjeu de transmission justifie une marche de recueillement plutôt qu’un défi chronométré ?",
            "answers": [
              "memoire",
              "souvenir",
              "mémoire collective"
            ],
            "interaction": "text",
            "hint": "Un mémorial invite à se souvenir.",
            "hint2": "Il s’agit du souvenir transmis aux générations suivantes.",
            "choices": [
              "Mémoire",
              "Compétition"
            ]
          },
          "ado": {
            "q": "Quel principe doit primer sur la compétition le long de ce parcours ?",
            "answers": [
              "memoire"
            ],
            "choices": [
              "Compétition",
              "Mémoire"
            ],
            "interaction": "choice",
            "hint": "Un mémorial invite à se souvenir.",
            "hint2": "Il s’agit du souvenir transmis aux générations suivantes."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Mémoire",
          "Compétition"
        ],
        "id": "ba-expedition-walter-s01"
      },
      {
        "name": "Col del Bast",
        "fact": "L’itinéraire monte vers le col del Bast avant les crêtes.",
        "type": "text",
        "q": "Quel type de relief permet de franchir la ligne de hauteurs sur ce sentier ?",
        "answers": [
          "col"
        ],
        "hint": "Imagine une selle entre deux sommets.",
        "hint2": "Le mot compte trois lettres.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis le tracé officiel vers le col del Bast.",
        "audience": {
          "enfant": {
            "q": "Comment appelle-t-on un passage entre deux hauteurs ?",
            "answers": [
              "col"
            ],
            "interaction": "text",
            "hint": "Imagine une selle entre deux sommets.",
            "hint2": "Le mot compte trois lettres."
          },
          "adulte": {
            "q": "Quel terme topographique désigne un point de passage relativement bas entre deux reliefs ?",
            "answers": [
              "col"
            ],
            "interaction": "text",
            "hint": "Imagine une selle entre deux sommets.",
            "hint2": "Le mot compte trois lettres."
          },
          "ado": {
            "q": "Quel type de relief permet de franchir la ligne de hauteurs sur ce sentier ?",
            "answers": [
              "col"
            ],
            "interaction": "text",
            "hint": "Imagine une selle entre deux sommets.",
            "hint2": "Le mot compte trois lettres."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-expedition-walter-s02"
      },
      {
        "name": "Col de Rumpissar",
        "fact": "Le sentier atteint le col de Rumpissar avant de poursuivre sur les crêtes.",
        "type": "text",
        "q": "Quel passage suit le col del Bast sur le tracé documenté ?",
        "answers": [
          "col de rumpissar"
        ],
        "hint": "Regarde la suite du tracé, pas le chemin de retour.",
        "hint2": "Le nom du deuxième col commence par R.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Reste sur le sentier balisé.",
        "audience": {
          "enfant": {
            "q": "Quel deuxième col retrouve-t-on après le premier dans le carnet ?",
            "answers": [
              "col de rumpissar"
            ],
            "interaction": "text",
            "hint": "Regarde la suite du tracé, pas le chemin de retour.",
            "hint2": "Le nom du deuxième col commence par R."
          },
          "adulte": {
            "q": "Replace les repères de cette traversée dans leur ordre documenté, sans te détourner du chemin balisé.",
            "answers": [
              "Mémorial Lisa et Hans Fittko > Col del Bast > Col de Rumpissar > Crêtes"
            ],
            "interaction": "sequence",
            "hint": "Le départ est un lieu de recueillement.",
            "hint2": "Les deux cols se succèdent avant la ligne de crête.",
            "choices": [
              "Crêtes",
              "Col del Bast",
              "Mémorial Lisa et Hans Fittko",
              "Col de Rumpissar"
            ],
            "sequence": [
              "Mémorial Lisa et Hans Fittko",
              "Col del Bast",
              "Col de Rumpissar",
              "Crêtes"
            ]
          },
          "ado": {
            "q": "Quel passage suit le col del Bast sur le tracé documenté ?",
            "answers": [
              "col de rumpissar"
            ],
            "interaction": "text",
            "hint": "Regarde la suite du tracé, pas le chemin de retour.",
            "hint2": "Le nom du deuxième col commence par R."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-expedition-walter-s03"
      },
      {
        "name": "Crêtes",
        "fact": "Le parcours suit les crêtes vers Querroig et le col des Bélitres.",
        "type": "multi",
        "q": "Quels deux noms appartiennent à la section des crêtes ?",
        "answers": [
          "querroig + belitres"
        ],
        "hint": "Écarte les lieux du début et de la fin de la marche.",
        "hint2": "Cherche un nom commençant par Q et un col lié à la frontière.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "multi",
        "locationMode": "trail",
        "routeInstruction": "Poursuis uniquement si météo et accès sont sûrs.",
        "audience": {
          "enfant": {
            "q": "Choisis les deux repères de la crête que le carnet associe à cette traversée.",
            "answers": [
              "querroig + belitres"
            ],
            "interaction": "multi",
            "hint": "Écarte les lieux du début et de la fin de la marche.",
            "hint2": "Cherche un nom commençant par Q et un col lié à la frontière.",
            "choices": [
              "Querroig",
              "Valmy",
              "Col des Bélitres",
              "Paulilles"
            ],
            "multiAnswers": [
              "Querroig",
              "Col des Bélitres"
            ]
          },
          "adulte": {
            "q": "Sélectionne les deux repères du tracé liés à la ligne de hauteur, plutôt qu’aux secteurs de départ ou de retour.",
            "answers": [
              "querroig + belitres"
            ],
            "interaction": "multi",
            "hint": "Écarte les lieux du début et de la fin de la marche.",
            "hint2": "Cherche un nom commençant par Q et un col lié à la frontière.",
            "choices": [
              "Paulilles",
              "Querroig",
              "Col des Bélitres",
              "Valmy"
            ],
            "multiAnswers": [
              "Querroig",
              "Col des Bélitres"
            ]
          },
          "ado": {
            "q": "Quels deux noms appartiennent à la section des crêtes ?",
            "answers": [
              "querroig + belitres"
            ],
            "choices": [
              "Paulilles",
              "Querroig",
              "Col des Bélitres",
              "Valmy"
            ],
            "interaction": "multi",
            "hint": "Écarte les lieux du début et de la fin de la marche.",
            "hint2": "Cherche un nom commençant par Q et un col lié à la frontière.",
            "multiAnswers": [
              "Querroig",
              "Col des Bélitres"
            ]
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Col des Bélitres",
          "Paulilles",
          "Querroig",
          "Valmy"
        ],
        "id": "ba-expedition-walter-s04",
        "multiAnswers": [
          "Querroig",
          "Col des Bélitres"
        ]
      },
      {
        "name": "Col des Bélitres",
        "fact": "Le col des Bélitres est un point majeur du parcours mémoriel frontalier.",
        "type": "text",
        "q": "Quel thème géographique relie ce col au récit mémoriel ?",
        "answers": [
          "frontiere"
        ],
        "hint": "Réfléchis à ce que l’on franchit en passant d’un pays à l’autre.",
        "hint2": "Le mot commence par F.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis le balisage officiel vers la frontière.",
        "audience": {
          "enfant": {
            "q": "Quel mot désigne la séparation entre deux pays ?",
            "answers": [
              "frontiere"
            ],
            "interaction": "text",
            "hint": "Réfléchis à ce que l’on franchit en passant d’un pays à l’autre.",
            "hint2": "Le mot commence par F."
          },
          "adulte": {
            "q": "Quelle lecture relie le relief du col à la dimension mémorielle de cette traversée ?",
            "answers": [
              "Une limite entre deux pays"
            ],
            "interaction": "choice",
            "hint": "Le récit concerne un franchissement territorial.",
            "hint2": "La séparation géographique est aussi une frontière.",
            "choices": [
              "Une limite entre deux pays",
              "Une limite entre deux bassins viticoles",
              "Un repère de baignade"
            ]
          },
          "ado": {
            "q": "Quel thème géographique relie ce col au récit mémoriel ?",
            "answers": [
              "frontiere"
            ],
            "interaction": "text",
            "hint": "Réfléchis à ce que l’on franchit en passant d’un pays à l’autre.",
            "hint2": "Le mot commence par F."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-expedition-walter-s05"
      },
      {
        "name": "Portbou / option retour",
        "fact": "La fiche prévoit une arrivée possible à Portbou et un retour en train.",
        "type": "choice",
        "q": "Quelle solution de transport est mentionnée pour le retour depuis Portbou ?",
        "answers": [
          "train"
        ],
        "hint": "Ce moyen de transport suit des rails.",
        "hint2": "Il faut vérifier les horaires avant de partir.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Vérifie les horaires de transport avant le départ.",
        "audience": {
          "enfant": {
            "q": "Avec quel transport sur rails peut-on revenir, si le service est disponible ?",
            "answers": [
              "train"
            ],
            "interaction": "choice",
            "hint": "Ce moyen de transport suit des rails.",
            "hint2": "Il faut vérifier les horaires avant de partir.",
            "choices": [
              "Bateau",
              "Téléphérique",
              "Train"
            ]
          },
          "adulte": {
            "q": "Quel mode ferroviaire permet d’envisager un retour distinct de la marche aller, sous réserve d’horaires vérifiés ?",
            "answers": [
              "train",
              "le train",
              "retour en train"
            ],
            "interaction": "text",
            "hint": "Ce moyen de transport suit des rails.",
            "hint2": "Il faut vérifier les horaires avant de partir.",
            "choices": [
              "Train",
              "Bateau",
              "Téléphérique"
            ]
          },
          "ado": {
            "q": "Quelle solution de transport est mentionnée pour le retour depuis Portbou ?",
            "answers": [
              "train"
            ],
            "choices": [
              "Bateau",
              "Train",
              "Téléphérique"
            ],
            "interaction": "choice",
            "hint": "Ce moyen de transport suit des rails.",
            "hint2": "Il faut vérifier les horaires avant de partir."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Bateau",
          "Téléphérique",
          "Train"
        ],
        "id": "ba-expedition-walter-s06"
      },
      {
        "name": "Synthèse",
        "fact": "Cette mission associe effort, frontière et histoire.",
        "type": "text",
        "q": "Quel mémorial a ouvert la lecture historique du parcours ?",
        "answers": [
          "lisa et hans fittko"
        ],
        "hint": "Reviens au premier chapitre de ton carnet.",
        "hint2": "Les deux prénoms sont Lisa et Hans.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Termine la mission seulement une fois en sécurité.",
        "audience": {
          "enfant": {
            "q": "Quel couple est nommé sur le mémorial du départ ?",
            "answers": [
              "lisa et hans fittko"
            ],
            "interaction": "choice",
            "hint": "Reviens au premier chapitre de ton carnet.",
            "hint2": "Les deux prénoms sont Lisa et Hans.",
            "choices": [
              "Lisa et Hans Fittko",
              "Aristide Maillol",
              "Henri de Lacaze-Duthiers"
            ]
          },
          "adulte": {
            "q": "Reviens au point d’ancrage historique du chemin : quels noms porte le mémorial rencontré au départ ?",
            "answers": [
              "lisa et hans fittko"
            ],
            "interaction": "text",
            "hint": "Reviens au premier chapitre de ton carnet.",
            "hint2": "Les deux prénoms sont Lisa et Hans."
          },
          "ado": {
            "q": "Quel mémorial a ouvert la lecture historique du parcours ?",
            "answers": [
              "lisa et hans fittko"
            ],
            "interaction": "text",
            "hint": "Reviens au premier chapitre de ton carnet.",
            "hint2": "Les deux prénoms sont Lisa et Hans."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ba-expedition-walter-s07"
      }
    ],
    "teaser": "Une expédition de mémoire suit les traces de Walter Benjamin et de la Retirada jusqu’aux crêtes frontalières. Le jeu reste sobre : ici, l’histoire prime sur le score.",
    "briefing": "FAFA t’invite à parcourir ces lieux avec retenue. Le mémorial Lisa et Hans Fittko ouvre une lecture du relief et de la frontière, liée au parcours de Walter Benjamin. Les cols et les crêtes ne sont pas des trophées : prends le temps de comprendre les passages, et renonce si les conditions ne permettent pas de continuer en sécurité.",
    "objective": "Suivre un itinéraire difficile, comprendre les passages de frontière et traiter la mémoire avec respect.",
    "ending": "Tu as achevé la lecture de ce parcours de mémoire. Au-delà des repères géographiques, retiens les personnes et l’histoire auxquels ces lieux renvoient.",
    "territoryFragment": "MÉMOIRE",
    "cardTerrain": "Banyuls → crêtes → frontière / Portbou selon option officielle",
    "cardTime": "6 h 30 de marche officielle • ≈ 8 h 30–11 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "12,8 km"
      ],
      [
        "↗",
        "+906 m / −888 m"
      ],
      [
        "⏱",
        "6 h 30 marche"
      ]
    ],
    "storyBeats": [
      {
        "title": "Un départ de recueillement",
        "text": "Avant de poursuivre, prends le temps de considérer ce que représente le mémorial. FAFA invite à la lecture, non à la compétition."
      },
      {
        "title": "Un passage dans le relief",
        "text": "Le paysage rappelle que franchir un col demande du temps et de l’attention. Évalue les conditions avant de continuer."
      },
      {
        "title": "Les noms du chemin",
        "text": "Le deuxième col complète ta lecture géographique. Garde distincts les repères du terrain et les événements de l’histoire."
      },
      {
        "title": "La crête et la frontière",
        "text": "Tu as identifié les repères de la crête. Ne confonds pas le parcours actuel et les conditions historiques dans lesquelles ces lieux ont été traversés."
      },
      {
        "title": "Une limite chargée d’histoire",
        "text": "Le nom du col invite à réfléchir au sens humain d’une frontière. Poursuis uniquement sur les passages autorisés."
      },
      {
        "title": "Préparer le retour",
        "text": "Le retour fait partie de la sécurité de l’expédition. Vérifie les conditions et les horaires réels avant de prendre un transport."
      },
      {
        "title": "Ce qui doit rester",
        "text": "Reviens à la première page, celle du mémorial. La dernière question concerne ce que nous choisissons de transmettre du passé."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne le souvenir collectif que l’on préserve et transmet pour ne pas oublier le passé ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Le départ du souvenir",
        "text": "Le mémorial Fittko donne un sens historique au départ."
      },
      {
        "unlockAt": 3,
        "title": "Le relief de la frontière",
        "text": "Les cols rappellent que les passages ont une dimension humaine autant que géographique."
      },
      {
        "unlockAt": 7,
        "title": "Ne pas oublier",
        "text": "Le mot de sept lettres désigne ce que l’on transmet du passé aux générations suivantes."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
    "routeType": "Traversée difficile",
    "expedition": true,
    "flatRoute": false,
    "safetyWarning": "Expédition longue et difficile. Vérifier météo, risque incendie, eau, heure de départ et solution de retour.",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile • Expédition",
      "distanceKm": 12.8,
      "distanceLabel": "12,8 km",
      "walkTime": "6 h 30",
      "gameTime": "≈ 8 h 30–11 h",
      "ascentM": 906,
      "descentM": 888,
      "altMaxM": null,
      "surface": "Sentiers de crête, relief frontalier et terrain de montagne",
      "accessibility": "Non adaptée PMR/poussette ; effort et technicité élevés.",
      "metricsStatus": "official-route-field-monitoring",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/sur-les-traces-de-walter-benjamin-et-de-la-retirada/",
      "note": "Expédition longue. Vérifier météo, risque incendie, eau, heure de départ et retour.",
      "playerDistance": "12,8 km",
      "playerAscent": "+906 m / −888 m",
      "playerWalk": "6 h 30 de marche officielle",
      "playerTerrain": "Crêtes, frontière et sentiers de montagne",
      "playerNote": "Expédition exigeante : départ matinal, autonomie en eau et batterie, retour préparé.",
      "routeType": "Traversée difficile",
      "officialBasis": "Sur les traces de Walter Benjamin et de la Retirada"
    },
    "validationTier": "ready-application-test",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Reconstitue les trois repères du chemin de mémoire dans l’ordre parcouru.",
      "sequence": [
        "Mémorial Lisa et Hans Fittko",
        "Col del Bast",
        "Col des Bélitres"
      ],
      "choices": [
        "Col del Bast",
        "Col des Bélitres",
        "Mémorial Lisa et Hans Fittko"
      ]
    },
    "editorialRevision": "2026-12-06",
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel repère ouvre le chemin de mémoire ?",
        "choices": [
          "Le square Jean Ferrer",
          "Le Fort Dugommier",
          "Le mémorial Lisa et Hans Fittko"
        ],
        "answers": [
          "Le mémorial Lisa et Hans Fittko"
        ],
        "explanation": "Le mémorial Lisa et Hans Fittko — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Reconstitue les trois repères du chemin de mémoire dans l’ordre parcouru.",
        "sequence": [
          "Mémorial Lisa et Hans Fittko",
          "Col del Bast",
          "Col des Bélitres"
        ],
        "choices": [
          "Col del Bast",
          "Col des Bélitres",
          "Mémorial Lisa et Hans Fittko"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux conclusions respectent le chemin de mémoire et les conditions réelles de retour ? Sélectionne les deux.",
        "choices": [
          "Le retour en train depuis Portbou dépend des horaires réels",
          "Le col del Bast est situé après Portbou dans le carnet",
          "La traversée est une boucle chronométrée sur le front de mer",
          "Les cols et la frontière structurent un itinéraire de mémoire"
        ],
        "multiAnswers": [
          "Les cols et la frontière structurent un itinéraire de mémoire",
          "Le retour en train depuis Portbou dépend des horaires réels"
        ],
        "explanation": "Les cols et la frontière structurent un itinéraire de mémoire. Le retour en train depuis Portbou dépend des horaires réels."
      }
    }
  },
  {
    "id": "pv-voie-verte",
    "territoryId": "portvendres",
    "icon": "🌿",
    "title": "La Voie des Anses",
    "tag": "QUASI-PLAT • Voie verte • Paulilles",
    "duration": "30 min de marche officielle • ≈ 1 h 15–1 h 45 avec le jeu",
    "difficulty": "Facile",
    "story": "Dans le carnet de FAFA, deux images sont séparées par une page blanche : les quais de Port-Vendres et l’anse de Paulilles. Ta mission n’est pas de courir jusqu’à la seconde, mais d’expliquer ce qui se transforme entre elles en suivant la voie prévue.",
    "final": "TRANSITION",
    "steps": [
      {
        "name": "Départ Port-Vendres",
        "fact": "La voie verte relie Port-Vendres à Paulilles.",
        "type": "text",
        "q": "Quelle anse constitue le terminus du tracé de la voie verte ?",
        "answers": [
          "paulilles",
          "anse de paulilles",
          "site de paulilles"
        ],
        "hint": "Lis la destination de la fiche du parcours.",
        "hint2": "Le nom commence par P.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/voie-verte-port-vendres-paulilles-4/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Commence au départ documenté de la voie verte à Port-Vendres. Ne rejoins la piste qu’après cette étape.",
        "audience": {
          "enfant": {
            "q": "Reconstitue le nom du lieu d’arrivée en remettant les deux morceaux dans l’ordre.",
            "answers": [
              "paulilles",
              "anse de paulilles",
              "site de paulilles"
            ],
            "interaction": "sequence",
            "hint": "Le nom commence par PAU.",
            "hint2": "Le nom est Paulilles.",
            "choices": [
              "LILLES",
              "PAU"
            ],
            "sequence": [
              "PAU",
              "LILLES"
            ]
          },
          "adulte": {
            "q": "Identifie le site littoral qui ferme l’axe entre le port et l’anse.",
            "answers": [
              "paulilles",
              "anse de paulilles",
              "site de paulilles"
            ],
            "interaction": "text",
            "hint": "Lis la destination de la fiche du parcours.",
            "hint2": "Le nom commence par P."
          },
          "ado": {
            "q": "Quelle anse constitue le terminus du tracé de la voie verte ?",
            "answers": [
              "paulilles",
              "anse de paulilles",
              "site de paulilles"
            ],
            "interaction": "text",
            "hint": "Lis la destination de la fiche du parcours.",
            "hint2": "Le nom commence par P."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "pv-voie-verte-s01"
      },
      {
        "name": "Côte Vermeille",
        "fact": "La fiche décrit un paysage entre mer et vignobles en terrasses.",
        "type": "multi",
        "q": "Quels deux milieux caractérisent cette section de la Côte Vermeille ?",
        "answers": [
          "mer + vignobles"
        ],
        "hint": "Un milieu est naturel, l’autre est cultivé.",
        "hint2": "Les cultures en rangées produisent du raisin.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/voie-verte-port-vendres-paulilles-4/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "multi",
        "locationMode": "trail",
        "routeInstruction": "Reste sur la piste.",
        "audience": {
          "enfant": {
            "q": "Choisis les deux paysages : l’eau salée et les terres cultivées en rangées.",
            "answers": [
              "mer + vignobles"
            ],
            "interaction": "multi",
            "hint": "Un milieu est naturel, l’autre est cultivé.",
            "hint2": "Les cultures en rangées produisent du raisin.",
            "choices": [
              "Désert",
              "Mer",
              "Glacier",
              "Vignobles"
            ],
            "multiAnswers": [
              "Mer",
              "Vignobles"
            ]
          },
          "adulte": {
            "q": "Associe le paysage maritime et le paysage agricole qui structurent la voie verte.",
            "answers": [
              "mer + vignobles"
            ],
            "interaction": "multi",
            "hint": "Un milieu est naturel, l’autre est cultivé.",
            "hint2": "Les cultures en rangées produisent du raisin.",
            "choices": [
              "Glacier",
              "Désert",
              "Mer",
              "Vignobles"
            ],
            "multiAnswers": [
              "Mer",
              "Vignobles"
            ]
          },
          "ado": {
            "q": "Quels deux milieux caractérisent cette section de la Côte Vermeille ?",
            "answers": [
              "mer + vignobles"
            ],
            "choices": [
              "Glacier",
              "Désert",
              "Mer",
              "Vignobles"
            ],
            "interaction": "multi",
            "hint": "Un milieu est naturel, l’autre est cultivé.",
            "hint2": "Les cultures en rangées produisent du raisin.",
            "multiAnswers": [
              "Mer",
              "Vignobles"
            ]
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Désert",
          "Glacier",
          "Vignobles",
          "Mer"
        ],
        "id": "pv-voie-verte-s02",
        "multiAnswers": [
          "Mer",
          "Vignobles"
        ]
      },
      {
        "name": "Piste aménagée",
        "fact": "Le parcours suit une voie aménagée.",
        "type": "choice",
        "q": "Quelle décision garde le groupe sur le cheminement aménagé ?",
        "answers": [
          "suivre la piste amenagee"
        ],
        "hint": "Ne cherche pas un raccourci hors du chemin.",
        "hint2": "Choisis le passage prévu pour cette circulation.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/voie-verte-port-vendres-paulilles-4/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Ne quitte pas la voie.",
        "audience": {
          "enfant": {
            "q": "Quel chemin faut-il choisir pour rester sur la voie prévue ?",
            "answers": [
              "suivre la piste amenagee"
            ],
            "interaction": "choice",
            "hint": "Ne cherche pas un raccourci hors du chemin.",
            "hint2": "Choisis le passage prévu pour cette circulation.",
            "choices": [
              "Suivre la piste aménagée",
              "Couper à travers les vignes"
            ]
          },
          "adulte": {
            "q": "Ordonne les trois fonctions du parcours : le départ maritime, le cheminement prévu, puis l’arrivée.",
            "answers": [
              "Port-Vendres > Piste aménagée > Anse de Paulilles"
            ],
            "interaction": "sequence",
            "hint": "Pars du port.",
            "hint2": "Le cheminement aménagé relie le départ à l’anse.",
            "choices": [
              "Anse de Paulilles",
              "Port-Vendres",
              "Piste aménagée"
            ],
            "sequence": [
              "Port-Vendres",
              "Piste aménagée",
              "Anse de Paulilles"
            ]
          },
          "ado": {
            "q": "Quelle décision garde le groupe sur le cheminement aménagé ?",
            "answers": [
              "suivre la piste amenagee"
            ],
            "choices": [
              "Suivre la piste aménagée",
              "Couper à travers les vignes"
            ],
            "interaction": "choice",
            "hint": "Ne cherche pas un raccourci hors du chemin.",
            "hint2": "Choisis le passage prévu pour cette circulation."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Suivre la piste aménagée",
          "Couper à travers les vignes"
        ],
        "id": "pv-voie-verte-s03"
      },
      {
        "name": "Anse de Paulilles",
        "fact": "L’arrivée se situe au site de Paulilles.",
        "type": "text",
        "q": "Quel site marque l’arrivée de la voie verte ?",
        "answers": [
          "paulilles"
        ],
        "hint": "Pense à l’anse qui termine la voie.",
        "hint2": "Son nom commence par Paul.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/voie-verte-port-vendres-paulilles-4/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Termine au niveau de Paulilles.",
        "audience": {
          "enfant": {
            "q": "Après la côte et la piste, à quel site arrives-tu ?",
            "answers": [
              "paulilles"
            ],
            "interaction": "choice",
            "hint": "Pense à l’anse qui termine la voie.",
            "hint2": "Son nom commence par Paul.",
            "choices": [
              "Paulilles",
              "Valmy",
              "Le Racou"
            ]
          },
          "adulte": {
            "q": "Identifie la destination qui relie le trajet depuis Port-Vendres au site côtier décrit.",
            "answers": [
              "paulilles"
            ],
            "interaction": "text",
            "hint": "Pense à l’anse qui termine la voie.",
            "hint2": "Son nom commence par Paul."
          },
          "ado": {
            "q": "Quel site marque l’arrivée de la voie verte ?",
            "answers": [
              "paulilles"
            ],
            "interaction": "text",
            "hint": "Pense à l’anse qui termine la voie.",
            "hint2": "Son nom commence par Paul."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "pv-voie-verte-s04"
      }
    ],
    "teaser": "De Port-Vendres à Paulilles, une voie aménagée offre une mission courte où le paysage devient l’énigme.",
    "briefing": "Dans le carnet de FAFA, deux images sont séparées par une page blanche : les quais de Port-Vendres et l’anse de Paulilles. Ta mission n’est pas de courir jusqu’à la seconde, mais d’expliquer ce qui se transforme entre elles en suivant la voie prévue.",
    "objective": "Suivre la voie verte et lire les transitions entre port, côte, vignes et anse.",
    "ending": "Tu as rempli la page blanche : le port, la voie aménagée, la mer et les vignes permettent de comprendre le passage vers l’anse. Le carnet montre désormais une transformation plutôt que deux images sans lien.",
    "territoryFragment": "TRANSITION",
    "cardTerrain": "Voie verte Port-Vendres → Paulilles",
    "cardTime": "30 min de marche officielle • ≈ 1 h 15–1 h 45 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "1,3 km"
      ],
      [
        "↗",
        "+25 m / −63 m"
      ],
      [
        "⏱",
        "30 min marche"
      ]
    ],
    "storyBeats": [
      {
        "title": "La première image",
        "text": "Les quais fixent le point de départ. FAFA laisse la page suivante vide : quels éléments du paysage vont relier ce cadre à l’anse ?"
      },
      {
        "title": "Deux fils dans le paysage",
        "text": "La mer et le vignoble deviennent deux fils à suivre. Tu as trouvé ce qui rend le trajet intéressant avant même d’arriver."
      },
      {
        "title": "Le passage choisi",
        "text": "La piste aménagée complète le dessin : un parcours n’est pas seulement une destination, c’est aussi une façon de s’y rendre sans quitter le chemin prévu."
      },
      {
        "title": "Les deux images réunies",
        "text": "L’anse ferme le carnet. Avant de le ranger, explique comment le cadre de départ s’est transformé."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne le passage progressif d’un état ou d’un paysage à un autre ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Quitter les quais",
        "text": "Port-Vendres constitue le premier cadre du parcours."
      },
      {
        "unlockAt": 3,
        "title": "Entre deux paysages",
        "text": "La mer et les vignobles accompagnent le chemin vers Paulilles."
      },
      {
        "unlockAt": 4,
        "title": "Changer de cadre",
        "text": "Entre les quais et l’anse, repère comment un paysage se transforme progressivement en un autre."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/voie-verte-port-vendres-paulilles-4/",
    "routeType": "Traversée pédestre",
    "expedition": false,
    "flatRoute": true,
    "safetyWarning": "",
    "route": {
      "level": "facile",
      "levelLabel": "Facile • Quasi plat",
      "distanceKm": 1.3,
      "distanceLabel": "1,3 km",
      "walkTime": "30 min",
      "gameTime": "≈ 1 h 15–1 h 45",
      "ascentM": 25,
      "descentM": 63,
      "altMaxM": null,
      "surface": "Voie verte de Port-Vendres vers Paulilles",
      "accessibility": "À confirmer sur place selon revêtement et accès ponctuels.",
      "metricsStatus": "official-route-field-monitoring",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/voie-verte-port-vendres-paulilles-4/",
      "note": "Métriques de la fiche officielle. Faible dénivelé et format court.",
      "playerDistance": "1,3 km",
      "playerAscent": "+25 m / −63 m",
      "playerWalk": "30 min de marche officielle",
      "playerTerrain": "Voie verte et littoral",
      "playerNote": "Option courte à très faible dénivelé.",
      "routeType": "Traversée pédestre",
      "officialBasis": "Voie verte Port-Vendres → Paulilles"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Recompose le passage de la première image à la seconde : départ, cheminement, destination.",
      "choices": [
        "Anse de Paulilles",
        "Piste aménagée",
        "Port-Vendres"
      ],
      "sequence": [
        "Port-Vendres",
        "Piste aménagée",
        "Anse de Paulilles"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Dans quelle anse se termine le parcours ?",
        "choices": [
          "Paulilles",
          "Les Elmes",
          "La Balette"
        ],
        "answers": [
          "Paulilles"
        ],
        "explanation": "Paulilles — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Recompose le passage de la première image à la seconde : départ, cheminement, destination.",
        "choices": [
          "Anse de Paulilles",
          "Piste aménagée",
          "Port-Vendres"
        ],
        "sequence": [
          "Port-Vendres",
          "Piste aménagée",
          "Anse de Paulilles"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations complètent le dessin entre le port et l’anse ? Sélectionne les deux.",
        "choices": [
          "La destination du parcours est la tour de la Massane",
          "Le paysage associe mer et vignobles en terrasses",
          "Le parcours est présenté comme un sentier sous-marin",
          "La voie aménagée relie le port au site de Paulilles"
        ],
        "multiAnswers": [
          "La voie aménagée relie le port au site de Paulilles",
          "Le paysage associe mer et vignobles en terrasses"
        ],
        "explanation": "La voie aménagée relie le port au site de Paulilles. Le paysage associe mer et vignobles en terrasses."
      }
    }
  },
  {
    "id": "co-fauve-plat",
    "territoryId": "collioure",
    "icon": "🎨",
    "title": "La Palette au Ras de l’Eau",
    "tag": "QUASI-PLAT • Fauvisme • Centre",
    "duration": "1 h 30 officielle • distance officielle erronée, non publiée",
    "difficulty": "Facile",
    "story": "FAFA a préparé une palette imaginaire, mais aucune case ne porte de nom. À Collioure, les reproductions sont tes repères. Regarde d’abord le motif peint, puis le lieu réel : tu dois reconstruire la façon dont un artiste transforme ce qu’il voit.",
    "final": "COULEUR",
    "steps": [
      {
        "name": "Panneau 1 — Collioure",
        "fact": "Le parcours officiel présente neuf œuvres dans les rues de Collioure.",
        "type": "numeric",
        "q": "Combien de reproductions forme la galerie à ciel ouvert annoncée ?",
        "answers": [
          "9",
          "neuf"
        ],
        "hint": "Cherche le total, pas le numéro du panneau.",
        "hint2": "Le nombre est inférieur à dix et supérieur à huit.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "numeric",
        "locationMode": "trail",
        "routeInstruction": "Rejoins le premier panneau du Chemin du Fauvisme en suivant les indications officielles.",
        "audience": {
          "enfant": {
            "q": "Compte les œuvres annoncées sur le parcours : combien y en a-t-il ?",
            "answers": [
              "9",
              "neuf"
            ],
            "interaction": "numeric",
            "hint": "Cherche le total, pas le numéro du panneau.",
            "hint2": "Le nombre est inférieur à dix et supérieur à huit."
          },
          "adulte": {
            "q": "Quel effectif d’œuvres sert de base à cette lecture du Chemin du Fauvisme ?",
            "answers": [
              "9",
              "neuf"
            ],
            "interaction": "numeric",
            "hint": "Cherche le total, pas le numéro du panneau.",
            "hint2": "Le nombre est inférieur à dix et supérieur à huit."
          },
          "ado": {
            "q": "Combien de reproductions forme la galerie à ciel ouvert annoncée ?",
            "answers": [
              "9",
              "neuf"
            ],
            "interaction": "numeric",
            "hint": "Cherche le total, pas le numéro du panneau.",
            "hint2": "Le nombre est inférieur à dix et supérieur à huit."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-fauve-plat-s01"
      },
      {
        "name": "Le Faubourg",
        "fact": "Le panneau 2 est consacré au Faubourg de Collioure.",
        "type": "text",
        "q": "Retrouve le quartier associé à la deuxième reproduction.",
        "answers": [
          "faubourg"
        ],
        "hint": "Lis le titre de la reproduction plutôt que le nom de l’artiste.",
        "hint2": "Le nom désigne un quartier en dehors du noyau ancien.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Poursuis vers le Faubourg.",
        "audience": {
          "enfant": {
            "q": "Une reproduction montre un quartier. Que compares-tu avec ce que tu vois autour de toi ?",
            "answers": [
              "La disposition des maisons"
            ],
            "interaction": "choice",
            "hint": "Le sujet est un quartier habité.",
            "hint2": "Cherche les façades et la façon dont elles se regroupent.",
            "choices": [
              "La disposition des maisons",
              "La vitesse des bateaux",
              "Le nom des poissons"
            ]
          },
          "adulte": {
            "q": "Quel secteur urbain sert de motif à la deuxième œuvre du parcours ?",
            "answers": [
              "faubourg"
            ],
            "interaction": "text",
            "hint": "Lis le titre de la reproduction plutôt que le nom de l’artiste.",
            "hint2": "Le nom désigne un quartier en dehors du noyau ancien."
          },
          "ado": {
            "q": "Retrouve le quartier associé à la deuxième reproduction.",
            "answers": [
              "faubourg"
            ],
            "interaction": "text",
            "hint": "Lis le titre de la reproduction plutôt que le nom de l’artiste.",
            "hint2": "Le nom désigne un quartier en dehors du noyau ancien."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-fauve-plat-s02"
      },
      {
        "name": "Barques",
        "fact": "Un panneau présente des barques à Collioure.",
        "type": "text",
        "q": "Quel motif de navigation relie la reproduction à la baie ?",
        "answers": [
          "barques",
          "barque",
          "bateaux",
          "embarcations"
        ],
        "hint": "Regarde les formes destinées à flotter.",
        "hint2": "Il ne s’agit pas du port lui-même, mais des embarcations.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Observe la baie avant de répondre.",
        "audience": {
          "enfant": {
            "q": "Que reconnais-tu comme petits bateaux dans le thème de cette œuvre ?",
            "answers": [
              "barques",
              "barque",
              "bateaux",
              "embarcations"
            ],
            "interaction": "text",
            "hint": "Regarde les formes destinées à flotter.",
            "hint2": "Il ne s’agit pas du port lui-même, mais des embarcations."
          },
          "adulte": {
            "q": "Sélectionne les deux motifs maritimes de ce carnet : l’un flotte, l’autre guide les navigateurs.",
            "answers": [
              "Le phare + Les barques"
            ],
            "interaction": "multi",
            "hint": "Deux motifs sont liés à la navigation.",
            "hint2": "Écarte les sujets qui concernent directement les maisons et le quartier.",
            "choices": [
              "Les toits",
              "Le phare",
              "Les barques",
              "Le Faubourg"
            ],
            "multiAnswers": [
              "Le phare",
              "Les barques"
            ]
          },
          "ado": {
            "q": "Quel motif de navigation relie la reproduction à la baie ?",
            "answers": [
              "barques",
              "barque",
              "bateaux",
              "embarcations"
            ],
            "interaction": "text",
            "hint": "Regarde les formes destinées à flotter.",
            "hint2": "Il ne s’agit pas du port lui-même, mais des embarcations."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-fauve-plat-s03"
      },
      {
        "name": "Le Phare",
        "fact": "Le parcours inclut une œuvre de Derain consacrée au phare de Collioure.",
        "type": "text",
        "q": "Quel élément vertical relie l’œuvre de Derain à la navigation ?",
        "answers": [
          "phare"
        ],
        "hint": "Pense à une lumière visible des navigateurs.",
        "hint2": "Le nom compte cinq lettres.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis les panneaux officiels.",
        "audience": {
          "enfant": {
            "q": "Réunis les DEUX motifs maritimes déjà présents dans les reproductions de cette aventure.",
            "answers": [
              "phare"
            ],
            "interaction": "multi",
            "hint": "Un motif flotte, l’autre guide.",
            "hint2": "Reprends la page des barques puis observe le phare.",
            "choices": [
              "Barques",
              "Phare",
              "Linteau",
              "Dolmen"
            ],
            "multiAnswers": [
              "Barques",
              "Phare"
            ]
          },
          "adulte": {
            "q": "Quel dispositif de repérage maritime est le motif de cette reproduction ?",
            "answers": [
              "phare"
            ],
            "interaction": "text",
            "hint": "Pense à une lumière visible des navigateurs.",
            "hint2": "Le nom compte cinq lettres."
          },
          "ado": {
            "q": "Quel élément vertical relie l’œuvre de Derain à la navigation ?",
            "answers": [
              "phare"
            ],
            "interaction": "text",
            "hint": "Pense à une lumière visible des navigateurs.",
            "hint2": "Le nom compte cinq lettres."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-fauve-plat-s04"
      },
      {
        "name": "Les toits",
        "fact": "Le panneau 8 concerne les toits de Collioure.",
        "type": "text",
        "q": "Relis les motifs du carnet : place les trois repères dans l’ordre de leur découverte.",
        "answers": [
          "toits"
        ],
        "hint": "Le quartier était le premier de ces motifs.",
        "hint2": "Le phare précède les toits.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "sequence",
        "locationMode": "trail",
        "routeInstruction": "Reste dans les ruelles accessibles.",
        "audience": {
          "enfant": {
            "q": "Quelle partie des maisons vois-tu au-dessus des façades ?",
            "answers": [
              "toits"
            ],
            "interaction": "text",
            "hint": "Observe le haut des bâtiments depuis un espace sûr.",
            "hint2": "Ce sont les couvertures des maisons."
          },
          "adulte": {
            "q": "Quel ensemble de surfaces construit la silhouette supérieure des maisons dans ce motif ?",
            "answers": [
              "toits"
            ],
            "interaction": "text",
            "hint": "Observe le haut des bâtiments depuis un espace sûr.",
            "hint2": "Ce sont les couvertures des maisons."
          },
          "ado": {
            "q": "Relis les motifs du carnet : place les trois repères dans l’ordre de leur découverte.",
            "answers": [
              "toits"
            ],
            "interaction": "sequence",
            "hint": "Le quartier était le premier de ces motifs.",
            "hint2": "Le phare précède les toits.",
            "choices": [
              "Les toits",
              "Le Faubourg",
              "Le Phare"
            ],
            "sequence": [
              "Le Faubourg",
              "Le Phare",
              "Les toits"
            ]
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-fauve-plat-s05",
        "choices": [
          "Les toits",
          "Le Faubourg",
          "Le Phare"
        ],
        "sequence": [
          "Le Faubourg",
          "Le Phare",
          "Les toits"
        ]
      },
      {
        "name": "Synthèse Fauve",
        "fact": "Le parcours relie neuf regards artistiques au village réel.",
        "type": "text",
        "q": "Quel motif urbain figure au panneau 8 de ton parcours ?",
        "answers": [
          "toits",
          "les toits"
        ],
        "hint": "Relis le chapitre qui précède la synthèse.",
        "hint2": "Ce motif couvre les maisons.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Termine dans le centre.",
        "audience": {
          "enfant": {
            "q": "Quel motif du village les peintres ont-ils représenté au panneau 8 ?",
            "answers": [
              "toits",
              "les toits"
            ],
            "interaction": "choice",
            "hint": "Relis le chapitre qui précède la synthèse.",
            "hint2": "Ce motif couvre les maisons.",
            "choices": [
              "Les vignes",
              "Les remparts",
              "Les toits"
            ]
          },
          "adulte": {
            "q": "Recompose le parcours des motifs fauves : du quartier au paysage maritime, puis aux toits.",
            "answers": [
              "Le Faubourg > Barques > Les toits"
            ],
            "interaction": "sequence",
            "hint": "Relis les découvertes de ton Journal, dans l’ordre du parcours.",
            "hint2": "Le premier repère est Le Faubourg. Replace ensuite les deux autres.",
            "choices": [
              "Les toits",
              "Le Faubourg",
              "Barques"
            ],
            "sequence": [
              "Le Faubourg",
              "Barques",
              "Les toits"
            ]
          },
          "ado": {
            "q": "Quel motif urbain figure au panneau 8 de ton parcours ?",
            "answers": [
              "toits",
              "les toits"
            ],
            "interaction": "text",
            "hint": "Relis le chapitre qui précède la synthèse.",
            "hint2": "Ce motif couvre les maisons."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-fauve-plat-s06"
      }
    ],
    "teaser": "Neuf reproductions jalonnent Collioure. L’enjeu n’est pas de réciter l’histoire de l’art, mais de comparer le paysage réel au regard des Fauves.",
    "briefing": "FAFA a préparé une palette imaginaire, mais aucune case ne porte de nom. À Collioure, les reproductions sont tes repères. Regarde d’abord le motif peint, puis le lieu réel : tu dois reconstruire la façon dont un artiste transforme ce qu’il voit.",
    "objective": "Suivre les panneaux du Fauvisme en restant dans le cœur bas de Collioure et observer les correspondances entre œuvres et paysage.",
    "ending": "La palette est de nouveau lisible. Tu as reconnu plusieurs motifs, mais surtout compris qu’une peinture ne reproduit pas mécaniquement le paysage. Garde cette façon de comparer lorsque tu regarderas une autre œuvre.",
    "territoryFragment": "COULEUR",
    "cardTerrain": "Centre de Collioure • altitude max officielle 8 m",
    "cardTime": "1 h 30 officielle • distance officielle erronée, non publiée",
    "playerMetrics": [
      [
        "🥾",
        "Distance non fiable dans la fiche"
      ],
      [
        "↗",
        "+8 m / −9 m"
      ],
      [
        "⏱",
        "1 h 30"
      ]
    ],
    "storyBeats": [
      {
        "title": "La première touche",
        "text": "Le nombre d’œuvres donne l’étendue de ta recherche. FAFA garde la palette vide : la prochaine étape t’aidera à distinguer un sujet peint de ce qui l’entoure."
      },
      {
        "title": "Le quartier dans le cadre",
        "text": "Tu as identifié le motif urbain. Imagine le choix du peintre : parmi toutes les maisons, il doit décider ce qui entre dans son tableau."
      },
      {
        "title": "La baie réinventée",
        "text": "Les barques donnent au carnet un motif mobile. Compare mentalement les formes peintes et les embarcations visibles ; elles ne sont pas forcément identiques."
      },
      {
        "title": "Une lumière dans le carnet",
        "text": "Le phare ajoute un repère vertical au paysage. Une œuvre peut retenir ce signe plutôt que tous les détails de la baie."
      },
      {
        "title": "Le haut des maisons",
        "text": "Les couvertures dessinent une autre silhouette du village. Tu possèdes maintenant plusieurs motifs très différents ; il reste à comprendre leur transformation."
      },
      {
        "title": "L’œil du peintre",
        "text": "La palette ne cherche plus à copier la ville. Rassemble les motifs et le principe qui permet de les interpréter dans une œuvre."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne ce qu’un peintre choisit pour rendre un paysage bleu, rouge ou jaune ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Le quartier dans le cadre",
        "text": "Le Faubourg devient un motif de peinture."
      },
      {
        "unlockAt": 3,
        "title": "Les barques autrement",
        "text": "Un même objet peut prendre un aspect différent sur une toile et dans la baie."
      },
      {
        "unlockAt": 6,
        "title": "La palette retrouvée",
        "text": "Rouge, bleu et jaune appartiennent à cette même famille de perceptions."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
    "routeType": "Traversée urbaine",
    "expedition": false,
    "flatRoute": true,
    "safetyWarning": "La fiche officielle affiche une distance manifestement erronée ; seule sa durée et son très faible dénivelé sont retenus.",
    "route": {
      "level": "facile",
      "levelLabel": "Facile • Quasi plat",
      "distanceKm": null,
      "distanceLabel": "Distance officielle non retenue",
      "walkTime": "1 h 30",
      "gameTime": "≈ 1 h 30–2 h 30",
      "ascentM": 8,
      "descentM": 9,
      "altMaxM": 8,
      "surface": "Centre ancien et front de mer de Collioure",
      "accessibility": "Centre urbain ; accessibilité détaillée à confirmer sur place.",
      "metricsStatus": "official-duration-elevation-distance-anomaly",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-les-chemins-du-fauvisme/",
      "note": "La fiche officielle affiche une distance manifestement erronée ; elle n’est pas reprise. Durée et très faible dénivelé conservés.",
      "playerDistance": "Distance officielle non fiable",
      "playerAscent": "+8 m / −9 m",
      "playerWalk": "1 h 30 officielle",
      "playerTerrain": "Centre historique et front de mer",
      "playerNote": "Parcours très faible dénivelé ; distance non affichée tant qu’elle n’est pas fiabilisée.",
      "routeType": "Traversée urbaine",
      "officialBasis": "Les Chemins du Fauvisme"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Après avoir comparé les motifs peints et le village, quel principe complète la palette de FAFA ?",
      "choices": [
        "Le peintre doit toujours reproduire la réalité à l’identique",
        "Les motifs ne peuvent être peints que depuis un seul endroit",
        "Le peintre interprète le paysage par ses choix de formes et de couleurs"
      ],
      "answers": [
        "Le peintre interprète le paysage par ses choix de formes et de couleurs"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel motif peint permet de guider les navigateurs ?",
        "choices": [
          "Le Faubourg",
          "Les toits",
          "Le phare"
        ],
        "answers": [
          "Le phare"
        ],
        "explanation": "Le phare — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Après avoir comparé les motifs peints et le village, quel principe complète la palette de FAFA ?",
        "choices": [
          "Le peintre doit toujours reproduire la réalité à l’identique",
          "Les motifs ne peuvent être peints que depuis un seul endroit",
          "Le peintre interprète le paysage par ses choix de formes et de couleurs"
        ],
        "answers": [
          "Le peintre interprète le paysage par ses choix de formes et de couleurs"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux conclusions rendent compte de la confrontation entre les œuvres et le village ? Sélectionne les deux.",
        "choices": [
          "Les panneaux permettent de comparer des motifs urbains et maritimes",
          "Le parcours est centré sur les batteries militaires",
          "Les reproductions imposent de copier exactement le paysage",
          "Le peintre transforme sa perception par les formes et les couleurs"
        ],
        "multiAnswers": [
          "Les panneaux permettent de comparer des motifs urbains et maritimes",
          "Le peintre transforme sa perception par les formes et les couleurs"
        ],
        "explanation": "Les panneaux permettent de comparer des motifs urbains et maritimes. Le peintre transforme sa perception par les formes et les couleurs."
      }
    }
  },
  {
    "id": "co-expedition-forts",
    "territoryId": "collioure",
    "icon": "🏔️",
    "title": "Expédition spéciale — Les Hauts des Forts",
    "tag": "EXPÉDITION • Forts • Madeloc • Endurance",
    "duration": "8 h 30 de marche officielle • ≈ 10 h–13 h avec le jeu",
    "difficulty": "Difficile",
    "story": "Dans son carnet, FAFA a relié les noms du Château Royal, de Dugommier, de la Madeloc, des batteries et de Miradou. Il te demande d’en comprendre le fil commun, sans pénétrer dans les ouvrages ni quitter les voies autorisées. Le relief et l’histoire se lisent ensemble ; la sécurité prime sur la résolution.",
    "final": "CHAÎNE",
    "steps": [
      {
        "name": "Château Royal",
        "fact": "Le grand parcours cite le Château Royal parmi ses repères patrimoniaux.",
        "type": "text",
        "q": "Quel édifice ouvre la chaîne patrimoniale dans cette expédition ?",
        "answers": [
          "chateau royal"
        ],
        "hint": "Le premier maillon se trouve dans la baie, pas sur une crête.",
        "hint2": "Son nom comporte un adjectif lié à la royauté.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis le tracé officiel.",
        "audience": {
          "enfant": {
            "q": "Quel château du bord de la baie ouvre le carnet des fortifications ?",
            "answers": [
              "chateau royal"
            ],
            "interaction": "text",
            "hint": "Le premier maillon se trouve dans la baie, pas sur une crête.",
            "hint2": "Son nom comporte un adjectif lié à la royauté."
          },
          "adulte": {
            "q": "Identifie l’ouvrage de départ qui permet de relier ensuite la baie aux défenses des hauteurs.",
            "answers": [
              "chateau royal"
            ],
            "interaction": "text",
            "hint": "Le premier maillon se trouve dans la baie, pas sur une crête.",
            "hint2": "Son nom comporte un adjectif lié à la royauté."
          },
          "ado": {
            "q": "Quel édifice ouvre la chaîne patrimoniale dans cette expédition ?",
            "answers": [
              "chateau royal"
            ],
            "interaction": "text",
            "hint": "Le premier maillon se trouve dans la baie, pas sur une crête.",
            "hint2": "Son nom comporte un adjectif lié à la royauté."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-expedition-forts-s01"
      },
      {
        "name": "Fort Dugommier",
        "fact": "Le Fort Dugommier fait partie des repères du grand parcours.",
        "type": "text",
        "q": "Quelle fonction commune relie les forts et les batteries ?",
        "answers": [
          "defense",
          "protection",
          "fonction défensive"
        ],
        "hint": "Pense à la protection d’un territoire.",
        "hint2": "Le mot commence par D.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Reste sur les sentiers balisés.",
        "audience": {
          "enfant": {
            "q": "Les forts et les batteries servent surtout à protéger ou à cultiver ?",
            "answers": [
              "defense",
              "protection",
              "fonction défensive"
            ],
            "interaction": "text",
            "hint": "Pense à la protection d’un territoire.",
            "hint2": "Le mot commence par D."
          },
          "adulte": {
            "q": "Ordonne les trois premiers ouvrages nommés dans le carnet, du départ dans la baie au repère de la montagne.",
            "answers": [
              "Château Royal > Fort Dugommier > Tour de la Madeloc"
            ],
            "interaction": "sequence",
            "hint": "Commence au bord de la baie.",
            "hint2": "La tour de montagne vient après le fort.",
            "choices": [
              "Tour de la Madeloc",
              "Château Royal",
              "Fort Dugommier"
            ],
            "sequence": [
              "Château Royal",
              "Fort Dugommier",
              "Tour de la Madeloc"
            ]
          },
          "ado": {
            "q": "Quelle fonction commune relie les forts et les batteries ?",
            "answers": [
              "defense",
              "protection",
              "fonction défensive"
            ],
            "interaction": "text",
            "hint": "Pense à la protection d’un territoire.",
            "hint2": "Le mot commence par D."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-expedition-forts-s02"
      },
      {
        "name": "Tour de la Madeloc",
        "fact": "La Tour de la Madeloc est un point majeur du parcours.",
        "type": "text",
        "q": "Quelle fonction de communication caractérise la tour de la Madeloc ?",
        "answers": [
          "tour a signaux",
          "tour de signalisation",
          "tour de signaux"
        ],
        "hint": "L’important n’est pas sa hauteur seule, mais ce qu’elle permet de communiquer.",
        "hint2": "Le nom associe une tour à des messages visibles.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Évite l’ascension par vent fort.",
        "audience": {
          "enfant": {
            "q": "Quel type de tour permettait de transmettre un message à distance ?",
            "answers": [
              "tour a signaux",
              "tour de signalisation",
              "tour de signaux"
            ],
            "interaction": "text",
            "hint": "L’important n’est pas sa hauteur seule, mais ce qu’elle permet de communiquer.",
            "hint2": "Le nom associe une tour à des messages visibles."
          },
          "adulte": {
            "q": "Quel type d’ouvrage relie la visibilité depuis les hauteurs à la transmission d’un message ?",
            "answers": [
              "tour a signaux",
              "tour de signalisation",
              "tour de signaux"
            ],
            "interaction": "text",
            "hint": "L’important n’est pas sa hauteur seule, mais ce qu’elle permet de communiquer.",
            "hint2": "Le nom associe une tour à des messages visibles."
          },
          "ado": {
            "q": "Quelle fonction de communication caractérise la tour de la Madeloc ?",
            "answers": [
              "tour a signaux",
              "tour de signalisation",
              "tour de signaux"
            ],
            "interaction": "text",
            "hint": "L’important n’est pas sa hauteur seule, mais ce qu’elle permet de communiquer.",
            "hint2": "Le nom associe une tour à des messages visibles."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-expedition-forts-s03"
      },
      {
        "name": "Batterie 500",
        "fact": "La Batterie 500 apparaît dans la liste des points du parcours.",
        "type": "numeric",
        "q": "Quel identifiant chiffré distingue cette batterie dans le carnet ?",
        "answers": [
          "500"
        ],
        "hint": "Cherche le nombre plutôt que le type de bâtiment.",
        "hint2": "Cinq centaines.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "numeric",
        "locationMode": "trail",
        "routeInstruction": "Suis le balisage.",
        "audience": {
          "enfant": {
            "q": "Quel numéro identifies-tu dans le nom de la batterie ?",
            "answers": [
              "500"
            ],
            "interaction": "numeric",
            "hint": "Cherche le nombre plutôt que le type de bâtiment.",
            "hint2": "Cinq centaines."
          },
          "adulte": {
            "q": "Quel nombre permet de référencer précisément cette batterie parmi les ouvrages ?",
            "answers": [
              "500"
            ],
            "interaction": "numeric",
            "hint": "Cherche le nombre plutôt que le type de bâtiment.",
            "hint2": "Cinq centaines."
          },
          "ado": {
            "q": "Quel identifiant chiffré distingue cette batterie dans le carnet ?",
            "answers": [
              "500"
            ],
            "interaction": "numeric",
            "hint": "Cherche le nombre plutôt que le type de bâtiment.",
            "hint2": "Cinq centaines."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-expedition-forts-s04"
      },
      {
        "name": "Notre-Dame de Consolation",
        "fact": "L’ermitage de Consolation apporte une dimension spirituelle au parcours.",
        "type": "choice",
        "q": "Quel type de lieu distingue Notre-Dame de Consolation des ouvrages militaires ?",
        "answers": [
          "ermitage"
        ],
        "hint": "La fonction est spirituelle et non défensive.",
        "hint2": "Le mot commence par E.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Respecte le lieu.",
        "audience": {
          "enfant": {
            "q": "Comment appelle-t-on un lieu de retraite religieuse ?",
            "answers": [
              "ermitage"
            ],
            "interaction": "choice",
            "hint": "La fonction est spirituelle et non défensive.",
            "hint2": "Le mot commence par E.",
            "choices": [
              "Ermitage",
              "Port",
              "Gare"
            ]
          },
          "adulte": {
            "q": "Quel terme patrimonial désigne ce lieu de retrait spirituel, différent d’un fort ?",
            "answers": [
              "ermitage"
            ],
            "interaction": "text",
            "hint": "La fonction est spirituelle et non défensive.",
            "hint2": "Le mot commence par E.",
            "choices": [
              "Ermitage",
              "Gare",
              "Port"
            ]
          },
          "ado": {
            "q": "Quel type de lieu distingue Notre-Dame de Consolation des ouvrages militaires ?",
            "answers": [
              "ermitage"
            ],
            "choices": [
              "Ermitage",
              "Gare",
              "Port"
            ],
            "interaction": "choice",
            "hint": "La fonction est spirituelle et non défensive.",
            "hint2": "Le mot commence par E."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Gare",
          "Port",
          "Ermitage"
        ],
        "id": "co-expedition-forts-s05"
      },
      {
        "name": "Fort Miradou",
        "fact": "Le retour croise le Fort Miradou et les ruelles de Collioure.",
        "type": "text",
        "q": "Quel fort est cité au retour de cette grande boucle ?",
        "answers": [
          "miradou"
        ],
        "hint": "Consulte le dernier repère du carnet.",
        "hint2": "Son nom débute par Mira.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Reviens vers le centre de Collioure.",
        "audience": {
          "enfant": {
            "q": "Quel fort reconnais-tu dans la dernière partie du carnet ?",
            "answers": [
              "miradou"
            ],
            "interaction": "choice",
            "hint": "Consulte le dernier repère du carnet.",
            "hint2": "Son nom débute par Mira.",
            "choices": [
              "Béar",
              "Miradou",
              "Dugommier"
            ]
          },
          "adulte": {
            "q": "Identifie le dernier ouvrage fortifié cité au retour de la boucle, distinct des batteries et de la tour.",
            "answers": [
              "miradou"
            ],
            "interaction": "text",
            "hint": "Consulte le dernier repère du carnet.",
            "hint2": "Son nom débute par Mira."
          },
          "ado": {
            "q": "Quel fort est cité au retour de cette grande boucle ?",
            "answers": [
              "miradou"
            ],
            "interaction": "text",
            "hint": "Consulte le dernier repère du carnet.",
            "hint2": "Son nom débute par Mira."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "co-expedition-forts-s06"
      }
    ],
    "teaser": "Une grande boucle rassemble Collioure, forts, Madeloc, batteries, ermitage et panoramas. C’est la mission d’endurance du territoire.",
    "briefing": "Dans son carnet, FAFA a relié les noms du Château Royal, de Dugommier, de la Madeloc, des batteries et de Miradou. Il te demande d’en comprendre le fil commun, sans pénétrer dans les ouvrages ni quitter les voies autorisées. Le relief et l’histoire se lisent ensemble ; la sécurité prime sur la résolution.",
    "objective": "Boucler un parcours long en reliant systèmes défensifs, relief et patrimoine sans sacrifier la sécurité.",
    "ending": "Les ouvrages ont pris place dans ton carnet comme les maillons d’une chaîne. Tu as lu le massif sans le réduire à un seul monument.",
    "territoryFragment": "CHAÎNE",
    "cardTerrain": "Hauts de Collioure • Madeloc • forts",
    "cardTime": "8 h 30 de marche officielle • ≈ 10 h–13 h avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "21,9 km"
      ],
      [
        "↗",
        "+1175 m / −1175 m"
      ],
      [
        "⏱",
        "8 h 30 marche"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le premier maillon",
        "text": "Le Château Royal ouvre le carnet. Ne te limite pas à l’édifice : réfléchis à la place qu’il occupe dans un ensemble de repères."
      },
      {
        "title": "Deux ouvrages en relation",
        "text": "Dugommier complète la lecture défensive. FAFA te demande de relier les noms, pas d’entrer dans des espaces interdits."
      },
      {
        "title": "Un regard depuis les hauteurs",
        "text": "La Madeloc donne une autre échelle au carnet. Garde le relief et les conditions de marche au centre de tes décisions."
      },
      {
        "title": "Un nombre dans le carnet",
        "text": "La Batterie 500 ajoute un repère distinct. Les ouvrages n’ont pas tous la même forme ni le même nom."
      },
      {
        "title": "Une autre fonction du massif",
        "text": "Consolation élargit la lecture des lieux : le patrimoine ne se réduit pas aux ouvrages militaires."
      },
      {
        "title": "Les liens apparaissent",
        "text": "Miradou ferme la lecture. Imagine les ouvrages comme des maillons : le final porte sur ce qui les rassemble."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne une suite de maillons reliés entre eux, comme les ouvrages de ton carnet ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Un premier ouvrage",
        "text": "Le Château Royal et Dugommier ouvrent la lecture défensive."
      },
      {
        "unlockAt": 3,
        "title": "Des repères en hauteur",
        "text": "La Madeloc et la Batterie 500 donnent au relief une place dans le récit."
      },
      {
        "unlockAt": 6,
        "title": "Les maillons",
        "text": "Imagine plusieurs maillons attachés les uns aux autres : quel objet forment-ils ?"
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
    "routeType": "Boucle difficile",
    "expedition": true,
    "flatRoute": false,
    "safetyWarning": "Très longue sortie. Départ matinal obligatoire, eau, météo, vent, risque incendie et batterie à contrôler.",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile • Expédition",
      "distanceKm": 21.9,
      "distanceLabel": "21,9 km",
      "walkTime": "8 h 30",
      "gameTime": "≈ 10 h–13 h",
      "ascentM": 1175,
      "descentM": 1175,
      "altMaxM": null,
      "surface": "Crêtes, forts et sentiers de montagne autour de Collioure",
      "accessibility": "Non adaptée PMR/poussette ; très longue sortie.",
      "metricsStatus": "official-route-field-monitoring",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/hauts-des-forts-le-grand-parcours/",
      "note": "Très longue expédition. Départ matinal, eau, météo, vent, risque incendie et batterie à contrôler.",
      "playerDistance": "21,9 km",
      "playerAscent": "+1175 m / −1175 m",
      "playerWalk": "8 h 30 de marche officielle",
      "playerTerrain": "Hauts de Collioure, Madeloc et fortifications",
      "playerNote": "Expédition de journée entière, réservée aux pratiquants préparés.",
      "routeType": "Boucle difficile",
      "officialBasis": "Hauts des forts — grand parcours"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Reconstitue les quatre premiers repères du carnet défensif, dans l’ordre parcouru.",
      "choices": [
        "Batterie 500",
        "Fort Dugommier",
        "Tour de la Madeloc",
        "Château Royal"
      ],
      "sequence": [
        "Château Royal",
        "Fort Dugommier",
        "Tour de la Madeloc",
        "Batterie 500"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel repère apporte une dimension spirituelle au parcours ?",
        "choices": [
          "Notre-Dame de Consolation",
          "Le Fort Dugommier",
          "La Batterie 500"
        ],
        "answers": [
          "Notre-Dame de Consolation"
        ],
        "explanation": "Notre-Dame de Consolation — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Reconstitue les quatre premiers repères du carnet défensif, dans l’ordre parcouru.",
        "choices": [
          "Batterie 500",
          "Fort Dugommier",
          "Tour de la Madeloc",
          "Château Royal"
        ],
        "sequence": [
          "Château Royal",
          "Fort Dugommier",
          "Tour de la Madeloc",
          "Batterie 500"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations expliquent le contraste entre défense et patrimoine spirituel ? Sélectionne les deux.",
        "choices": [
          "L’ermitage apporte une lecture différente de celle des forts",
          "Le Fort Miradou est le mémorial des Fittko",
          "La Batterie 500 est un dolmen",
          "La tour et les ouvrages fortifiés relient les hauteurs à la baie"
        ],
        "multiAnswers": [
          "La tour et les ouvrages fortifiés relient les hauteurs à la baie",
          "L’ermitage apporte une lecture différente de celle des forts"
        ],
        "explanation": "La tour et les ouvrages fortifiés relient les hauteurs à la baie. L’ermitage apporte une lecture différente de celle des forts."
      }
    }
  },
  {
    "id": "ar-front-mer-plat",
    "territoryId": "argeles",
    "icon": "🚶",
    "title": "La Grande Ligne Bleue",
    "tag": "QUASI-PLAT • Port • Plage • Famille",
    "duration": "2 h de marche officielle • ≈ 2 h 30–3 h 15 avec le jeu",
    "difficulty": "Facile",
    "story": "FAFA te propose une collection sans objet à emporter. Il veut six traces du regard, à glisser dans son carnet imaginaire. Des quais aux images exposées, ne collectionne que ce que tu as vraiment remarqué. Ne cherche pas à faire vite : la réussite dépend de ton attention.",
    "final": "DÉTAIL",
    "steps": [
      {
        "name": "Port de plaisance",
        "fact": "Le parcours commence au parking du port puis longe les quais.",
        "type": "text",
        "q": "Quel espace maritime constitue le point de départ ?",
        "answers": [
          "port",
          "port de plaisance",
          "le port"
        ],
        "hint": "Regarde les quais et les bateaux.",
        "hint2": "On cherche le lieu où ils stationnent, pas la mer entière.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Rejoins le port de plaisance et observe les quais depuis la promenade publique.",
        "audience": {
          "enfant": {
            "q": "Dans quel lieu les bateaux sont-ils amarrés au début de la promenade ?",
            "answers": [
              "port",
              "port de plaisance",
              "le port"
            ],
            "interaction": "text",
            "hint": "Regarde les quais et les bateaux.",
            "hint2": "On cherche le lieu où ils stationnent, pas la mer entière."
          },
          "adulte": {
            "q": "Quelle fonction du littoral organise le premier repère de cette promenade ?",
            "answers": [
              "port",
              "port de plaisance",
              "le port"
            ],
            "interaction": "text",
            "hint": "Regarde les quais et les bateaux.",
            "hint2": "On cherche le lieu où ils stationnent, pas la mer entière."
          },
          "ado": {
            "q": "Quel espace maritime constitue le point de départ ?",
            "answers": [
              "port",
              "port de plaisance",
              "le port"
            ],
            "interaction": "text",
            "hint": "Regarde les quais et les bateaux.",
            "hint2": "On cherche le lieu où ils stationnent, pas la mer entière."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-front-mer-plat-s01"
      },
      {
        "name": "Barques catalanes",
        "fact": "La fiche invite à remarquer les barques catalanes parmi les bateaux.",
        "type": "text",
        "q": "Quel type d’embarcation traditionnelle est cité sur cette promenade ?",
        "answers": [
          "barque catalane"
        ],
        "hint": "Cherche le terme lié à la région.",
        "hint2": "Le nom associe l’embarcation à la culture catalane.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Observe les bateaux sans entrer dans les zones techniques.",
        "audience": {
          "enfant": {
            "q": "En regardant les bateaux, quel nom du carnet désigne une embarcation traditionnelle du littoral catalan ?",
            "answers": [
              "Une barque catalane"
            ],
            "interaction": "choice",
            "hint": "Le carnet donne un nom lié à la région.",
            "hint2": "Le deuxième mot désigne l’identité culturelle locale.",
            "choices": [
              "Un voilier de course",
              "Une barque catalane",
              "Un paquebot"
            ]
          },
          "adulte": {
            "q": "Quel modèle d’embarcation rattache le paysage du port au patrimoine catalan ?",
            "answers": [
              "barque catalane"
            ],
            "interaction": "text",
            "hint": "Cherche le terme lié à la région.",
            "hint2": "Le nom associe l’embarcation à la culture catalane."
          },
          "ado": {
            "q": "Quel type d’embarcation traditionnelle est cité sur cette promenade ?",
            "answers": [
              "barque catalane"
            ],
            "interaction": "text",
            "hint": "Cherche le terme lié à la région.",
            "hint2": "Le nom associe l’embarcation à la culture catalane."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-front-mer-plat-s02"
      },
      {
        "name": "Esplanade Charles Trenet",
        "fact": "Le parcours rejoint l’esplanade Charles Trenet.",
        "type": "text",
        "q": "Retrouve le patronyme associé à cette esplanade du littoral.",
        "answers": [
          "trenet"
        ],
        "hint": "Le prénom associé est Charles.",
        "hint2": "Le nom commence par T.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Continue sur la promenade.",
        "audience": {
          "enfant": {
            "q": "Quel nom de famille complète Charles sur le nom de l’esplanade ?",
            "answers": [
              "trenet"
            ],
            "interaction": "text",
            "hint": "Le prénom associé est Charles.",
            "hint2": "Le nom commence par T."
          },
          "adulte": {
            "q": "Quel nom propre identifie le repère urbain entre les quais et la promenade ?",
            "answers": [
              "trenet"
            ],
            "interaction": "text",
            "hint": "Le prénom associé est Charles.",
            "hint2": "Le nom commence par T."
          },
          "ado": {
            "q": "Retrouve le patronyme associé à cette esplanade du littoral.",
            "answers": [
              "trenet"
            ],
            "interaction": "text",
            "hint": "Le prénom associé est Charles.",
            "hint2": "Le nom commence par T."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-front-mer-plat-s03"
      },
      {
        "name": "Argelès Photo Nature",
        "fact": "La promenade permet de découvrir l’exposition Argelès Photo Nature.",
        "type": "choice",
        "q": "Quel médium transforme la promenade en galerie à ciel ouvert ?",
        "answers": [
          "photo"
        ],
        "hint": "Il s’agit d’images, pas de sculptures.",
        "hint2": "On les réalise avec un appareil photographique.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Observe les panneaux présents.",
        "audience": {
          "enfant": {
            "q": "Avec quel moyen crée-t-on les images de cette exposition ?",
            "answers": [
              "photo"
            ],
            "interaction": "choice",
            "hint": "Il s’agit d’images, pas de sculptures.",
            "hint2": "On les réalise avec un appareil photographique.",
            "choices": [
              "Cinéma",
              "Sculpture sur glace",
              "Photo"
            ]
          },
          "adulte": {
            "q": "Sélectionne les deux repères de cette promenade qui transmettent une culture par des objets visibles ou des images.",
            "answers": [
              "Barques catalanes + Argelès Photo Nature"
            ],
            "interaction": "multi",
            "hint": "Distingue les éléments naturels des objets ou œuvres produits par l’être humain.",
            "hint2": "L’un témoigne de la tradition maritime, l’autre expose des images.",
            "choices": [
              "Barques catalanes",
              "Pins",
              "Argelès Photo Nature",
              "Sable"
            ],
            "multiAnswers": [
              "Barques catalanes",
              "Argelès Photo Nature"
            ]
          },
          "ado": {
            "q": "Quel médium transforme la promenade en galerie à ciel ouvert ?",
            "answers": [
              "photo"
            ],
            "choices": [
              "Cinéma",
              "Photo",
              "Sculpture sur glace"
            ],
            "interaction": "choice",
            "hint": "Il s’agit d’images, pas de sculptures.",
            "hint2": "On les réalise avec un appareil photographique."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Photo",
          "Cinéma",
          "Sculpture sur glace"
        ],
        "id": "ar-front-mer-plat-s04"
      },
      {
        "name": "Pins et plage",
        "fact": "Le parcours peut se prolonger sous les pins, mais le sable complique l’accessibilité.",
        "type": "text",
        "q": "Quel revêtement naturel rend le prolongement moins accessible ?",
        "answers": [
          "sable",
          "le sable"
        ],
        "hint": "Pense à la matière sous les pieds, non à la distance.",
        "hint2": "Elle est constituée de petits grains.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Adapte le demi-tour au public.",
        "audience": {
          "enfant": {
            "q": "Sur quelle matière de la plage les roues s’enfoncent-elles plus facilement ?",
            "answers": [
              "sable",
              "le sable"
            ],
            "interaction": "text",
            "hint": "Pense à la matière sous les pieds, non à la distance.",
            "hint2": "Elle est constituée de petits grains."
          },
          "adulte": {
            "q": "Quel facteur de surface explique que la difficulté d’accès puisse augmenter près de la plage ?",
            "answers": [
              "sable",
              "le sable"
            ],
            "interaction": "text",
            "hint": "Pense à la matière sous les pieds, non à la distance.",
            "hint2": "Elle est constituée de petits grains."
          },
          "ado": {
            "q": "Quel revêtement naturel rend le prolongement moins accessible ?",
            "answers": [
              "sable",
              "le sable"
            ],
            "interaction": "text",
            "hint": "Pense à la matière sous les pieds, non à la distance.",
            "hint2": "Elle est constituée de petits grains."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-front-mer-plat-s05"
      },
      {
        "name": "Retour",
        "fact": "Le retour reprend le même axe en respectant les zones vélos/piétons.",
        "type": "text",
        "q": "Quel élément du prolongement peut compliquer l’accessibilité ?",
        "answers": [
          "sable",
          "le sable"
        ],
        "hint": "Repense à la portion près de la plage.",
        "hint2": "Il s’agit des grains qui couvrent la plage.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Reviens au port.",
        "audience": {
          "enfant": {
            "q": "Avant de repartir, recompose la collection dans l’ordre des trois repères rencontrés.",
            "answers": [
              "sable",
              "le sable"
            ],
            "interaction": "sequence",
            "hint": "Tu as d’abord regardé les bateaux.",
            "hint2": "L’esplanade précède les photos.",
            "choices": [
              "Argelès Photo Nature",
              "Barques catalanes",
              "Esplanade Charles Trenet"
            ],
            "sequence": [
              "Barques catalanes",
              "Esplanade Charles Trenet",
              "Argelès Photo Nature"
            ]
          },
          "adulte": {
            "q": "Reconstitue les repères de la promenade depuis les barques jusqu’à l’exposition.",
            "answers": [
              "Barques catalanes > Esplanade Charles Trenet > Argelès Photo Nature"
            ],
            "interaction": "sequence",
            "hint": "Relis les découvertes de ton Journal, dans l’ordre du parcours.",
            "hint2": "Le premier repère est Barques catalanes. Replace ensuite les deux autres.",
            "choices": [
              "Argelès Photo Nature",
              "Barques catalanes",
              "Esplanade Charles Trenet"
            ],
            "sequence": [
              "Barques catalanes",
              "Esplanade Charles Trenet",
              "Argelès Photo Nature"
            ]
          },
          "ado": {
            "q": "Quel élément du prolongement peut compliquer l’accessibilité ?",
            "answers": [
              "sable",
              "le sable"
            ],
            "interaction": "text",
            "hint": "Repense à la portion près de la plage.",
            "hint2": "Il s’agit des grains qui couvrent la plage."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-front-mer-plat-s06"
      }
    ],
    "teaser": "Entre port et plage, le terrain est presque horizontal. Le défi devient alors l’observation : bateaux, barques catalanes, passerelle, exposition et esplanade.",
    "briefing": "FAFA te propose une collection sans objet à emporter. Il veut six traces du regard, à glisser dans son carnet imaginaire. Des quais aux images exposées, ne collectionne que ce que tu as vraiment remarqué. Ne cherche pas à faire vite : la réussite dépend de ton attention.",
    "objective": "Créer une vraie aventure familiale à faible dénivelé qui mise sur l’observation plutôt que l’effort.",
    "ending": "La collection est terminée sans que tu aies eu besoin d’emporter quoi que ce soit. Les barques, les noms et les images ont donné une profondeur nouvelle à une promenade familière. Le carnet garde cette manière de regarder.",
    "territoryFragment": "DÉTAIL",
    "cardTerrain": "Port et front de mer",
    "cardTime": "2 h de marche officielle • ≈ 2 h 30–3 h 15 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "5,1 km"
      ],
      [
        "↗",
        "+24 m / −24 m"
      ],
      [
        "⏱",
        "2 h marche"
      ]
    ],
    "storyBeats": [
      {
        "title": "Un cadre à hauteur d’œil",
        "text": "Le port ouvre ta collection. Parmi les nombreuses formes, choisis mentalement celle qui mérite d’être retenue."
      },
      {
        "title": "Une embarcation reconnaissable",
        "text": "La tradition maritime prend une forme dans le carnet. FAFA te demande de ne pas confondre tous les bateaux : un type particulier raconte déjà quelque chose."
      },
      {
        "title": "Une signature dans la ville",
        "text": "Le nom de l’esplanade ajoute un indice d’une autre nature. Les mots visibles dans l’espace public participent aussi à la découverte."
      },
      {
        "title": "Observer par une image",
        "text": "L’exposition permet un second regard : celui d’une personne qui a choisi de cadrer un sujet. À toi de remarquer ce choix."
      },
      {
        "title": "Le sol fait partie du paysage",
        "text": "Tu as remarqué une contrainte que le regard oublie souvent : la surface sous les pieds. Reste sur un chemin adapté au groupe."
      },
      {
        "title": "La collection invisible",
        "text": "Les repères sont réunis. Tu peux maintenant expliquer ce que cette promenade t’a appris sur la manière de regarder un lieu."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne un petit élément précis que l’on remarque en observant attentivement ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Le port en miniature",
        "text": "Les barques catalanes attirent l’attention parmi les bateaux."
      },
      {
        "unlockAt": 3,
        "title": "Un nom dans le paysage",
        "text": "L’esplanade porte un nom propre : même un nom de lieu mérite d’être lu."
      },
      {
        "unlockAt": 6,
        "title": "L’art de regarder",
        "text": "Le mot recherché désigne une petite particularité, pas l’ensemble du paysage."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
    "routeType": "Aller-retour très facile",
    "expedition": false,
    "flatRoute": true,
    "safetyWarning": "",
    "route": {
      "level": "facile",
      "levelLabel": "Facile • Quasi plat",
      "distanceKm": 5.1,
      "distanceLabel": "5,1 km",
      "walkTime": "2 h",
      "gameTime": "≈ 2 h 30–3 h 15",
      "ascentM": 24,
      "descentM": 24,
      "altMaxM": null,
      "surface": "Port, promenade et front de mer",
      "accessibility": "Itinéraire très peu pentu ; détails d’accessibilité à confirmer sur place.",
      "metricsStatus": "official-route-field-monitoring",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/balade-promenade-du-front-de-mer/",
      "note": "Métriques issues de la fiche officielle.",
      "playerDistance": "5,1 km",
      "playerAscent": "+24 m / −24 m",
      "playerWalk": "2 h de marche officielle",
      "playerTerrain": "Port, plage et promenade",
      "playerNote": "Option familiale à très faible dénivelé.",
      "routeType": "Aller-retour très facile",
      "officialBasis": "Promenade du front de mer"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quelle collection correspond réellement aux découvertes du carnet ?",
      "choices": [
        "Des traditions maritimes, des repères urbains et des images",
        "Des armes, des cols et des ouvrages militaires",
        "Des caves, des raisins et des techniques de vinification"
      ],
      "answers": [
        "Des traditions maritimes, des repères urbains et des images"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel repère transforme la promenade en exposition ?",
        "choices": [
          "Le port de plaisance",
          "Argelès Photo Nature",
          "Les pins"
        ],
        "answers": [
          "Argelès Photo Nature"
        ],
        "explanation": "Argelès Photo Nature — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quelle collection correspond réellement aux découvertes du carnet ?",
        "choices": [
          "Des traditions maritimes, des repères urbains et des images",
          "Des armes, des cols et des ouvrages militaires",
          "Des caves, des raisins et des techniques de vinification"
        ],
        "answers": [
          "Des traditions maritimes, des repères urbains et des images"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quels deux détails enrichissent la lecture du patrimoine et de l’accessibilité de la promenade ? Sélectionne les deux.",
        "choices": [
          "La boucle monte jusqu’à la Tour de la Massane",
          "La promenade impose de quitter les espaces piétons",
          "Les barques et les photographies illustrent deux formes de patrimoine visible",
          "Le sable peut modifier les conditions d’accessibilité du prolongement"
        ],
        "multiAnswers": [
          "Les barques et les photographies illustrent deux formes de patrimoine visible",
          "Le sable peut modifier les conditions d’accessibilité du prolongement"
        ],
        "explanation": "Les barques et les photographies illustrent deux formes de patrimoine visible. Le sable peut modifier les conditions d’accessibilité du prolongement."
      }
    }
  },
  {
    "id": "ar-expedition-massane",
    "territoryId": "argeles",
    "icon": "⛰️",
    "title": "Expédition spéciale — Massane 19",
    "tag": "EXPÉDITION • Trail • Massane • Dolmens",
    "duration": "4 h de trail officiel • ≈ 8 h–11 h en randonnée-jeu",
    "difficulty": "Difficile",
    "story": "FAFA t’attend au départ de Valmy avec une consigne : garde assez d’énergie pour observer jusqu’au retour. De Saint-Laurent à la Massane, puis aux cols et aux dolmens, les étapes associent lecture du relief et patrimoine. Adapte ton rythme et n’hésite pas à interrompre la sortie si les conditions l’exigent.",
    "final": "ENDURANCE",
    "steps": [
      {
        "name": "Parc de Valmy",
        "fact": "Le Massane Trail part du Château de Valmy.",
        "type": "text",
        "q": "Quel site sert de base à l’expédition vers la Massane ?",
        "answers": [
          "valmy",
          "parc de valmy",
          "château de valmy"
        ],
        "hint": "Il se situe avant la montée vers les Albères.",
        "hint2": "Le nom commence par V.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Vérifie l’ouverture et les conditions du parc.",
        "audience": {
          "enfant": {
            "q": "Quel parc est le point de départ de la montée ?",
            "answers": [
              "valmy",
              "parc de valmy",
              "château de valmy"
            ],
            "interaction": "text",
            "hint": "Il se situe avant la montée vers les Albères.",
            "hint2": "Le nom commence par V."
          },
          "adulte": {
            "q": "Quel repère de départ et de retour permet d’ancrer la boucle dans le piémont ?",
            "answers": [
              "valmy",
              "parc de valmy",
              "château de valmy"
            ],
            "interaction": "text",
            "hint": "Il se situe avant la montée vers les Albères.",
            "hint2": "Le nom commence par V."
          },
          "ado": {
            "q": "Quel site sert de base à l’expédition vers la Massane ?",
            "answers": [
              "valmy",
              "parc de valmy",
              "château de valmy"
            ],
            "interaction": "text",
            "hint": "Il se situe avant la montée vers les Albères.",
            "hint2": "Le nom commence par V."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-expedition-massane-s01"
      },
      {
        "name": "Chapelle Saint-Laurent",
        "fact": "La chapelle Saint-Laurent figure parmi les sites traversés.",
        "type": "text",
        "q": "Quel type d’édifice patrimonial distingue Saint-Laurent des cols et des tours ?",
        "answers": [
          "chapelle",
          "une chapelle"
        ],
        "hint": "Cherche un lieu de culte, pas un ouvrage défensif.",
        "hint2": "Le mot commence par C.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis le tracé officiel.",
        "audience": {
          "enfant": {
            "q": "Sépare les traces de patrimoine : choisis les DEUX bâtiments de ce carnet qui ne sont pas des monuments mégalithiques.",
            "answers": [
              "chapelle",
              "une chapelle"
            ],
            "interaction": "multi",
            "hint": "Un lieu est religieux, l’autre se voit sur les hauteurs.",
            "hint2": "Les dolmens et menhirs appartiennent à une autre famille.",
            "choices": [
              "Chapelle Saint-Laurent",
              "Tour de la Massane",
              "Dolmen",
              "Menhir"
            ],
            "multiAnswers": [
              "Chapelle Saint-Laurent",
              "Tour de la Massane"
            ]
          },
          "adulte": {
            "q": "Quelle fonction ancienne permet de classer l’édifice Saint-Laurent parmi le patrimoine religieux ?",
            "answers": [
              "chapelle",
              "une chapelle"
            ],
            "interaction": "text",
            "hint": "Cherche un lieu de culte, pas un ouvrage défensif.",
            "hint2": "Le mot commence par C."
          },
          "ado": {
            "q": "Quel type d’édifice patrimonial distingue Saint-Laurent des cols et des tours ?",
            "answers": [
              "chapelle",
              "une chapelle"
            ],
            "interaction": "text",
            "hint": "Cherche un lieu de culte, pas un ouvrage défensif.",
            "hint2": "Le mot commence par C."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-expedition-massane-s02"
      },
      {
        "name": "Tour de la Massane",
        "fact": "La tour de la Massane est le grand repère sommital du parcours.",
        "type": "text",
        "q": "Quel nom commun à la tour et à l’expédition constitue le repère sommital ?",
        "answers": [
          "massane",
          "tour de la massane",
          "la massane"
        ],
        "hint": "Le nom apparaît dans le titre de ton aventure.",
        "hint2": "Il commence par M.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Reste sur le sentier balisé.",
        "audience": {
          "enfant": {
            "q": "Quel nom porte la grande tour que tu cherches au sommet ?",
            "answers": [
              "massane",
              "tour de la massane",
              "la massane"
            ],
            "interaction": "text",
            "hint": "Le nom apparaît dans le titre de ton aventure.",
            "hint2": "Il commence par M."
          },
          "adulte": {
            "q": "Reconstitue les trois premiers repères de l’expédition, du départ à l’ouvrage sommital.",
            "answers": [
              "Parc de Valmy > Chapelle Saint-Laurent > Tour de la Massane"
            ],
            "interaction": "sequence",
            "hint": "Le départ et le retour sont au parc.",
            "hint2": "Le bâtiment religieux précède la tour.",
            "choices": [
              "Tour de la Massane",
              "Chapelle Saint-Laurent",
              "Parc de Valmy"
            ],
            "sequence": [
              "Parc de Valmy",
              "Chapelle Saint-Laurent",
              "Tour de la Massane"
            ]
          },
          "ado": {
            "q": "Quel nom commun à la tour et à l’expédition constitue le repère sommital ?",
            "answers": [
              "massane",
              "tour de la massane",
              "la massane"
            ],
            "interaction": "text",
            "hint": "Le nom apparaît dans le titre de ton aventure.",
            "hint2": "Il commence par M."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-expedition-massane-s03"
      },
      {
        "name": "Col de la Place d’Armes",
        "fact": "Le parcours passe par le col de la Place d’Armes.",
        "type": "choice",
        "q": "Quel terme décrit la forme du relief à la Place d’Armes ?",
        "answers": [
          "col"
        ],
        "hint": "Imagine un passage entre deux reliefs.",
        "hint2": "Trois lettres suffisent.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Poursuis selon le GPX officiel.",
        "audience": {
          "enfant": {
            "q": "La Place d’Armes est-elle un passage entre hauteurs ou une plage ?",
            "answers": [
              "col"
            ],
            "interaction": "choice",
            "hint": "Imagine un passage entre deux reliefs.",
            "hint2": "Trois lettres suffisent.",
            "choices": [
              "Col",
              "Port",
              "Plage"
            ]
          },
          "adulte": {
            "q": "Quel type de passage topographique caractérise ce point après les hauteurs ?",
            "answers": [
              "col"
            ],
            "interaction": "text",
            "hint": "Imagine un passage entre deux reliefs.",
            "hint2": "Trois lettres suffisent.",
            "choices": [
              "Col",
              "Plage",
              "Port"
            ]
          },
          "ado": {
            "q": "Quel terme décrit la forme du relief à la Place d’Armes ?",
            "answers": [
              "col"
            ],
            "choices": [
              "Port",
              "Col",
              "Plage"
            ],
            "interaction": "choice",
            "hint": "Imagine un passage entre deux reliefs.",
            "hint2": "Trois lettres suffisent."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Plage",
          "Col",
          "Port"
        ],
        "id": "ar-expedition-massane-s04"
      },
      {
        "name": "Dolmens",
        "fact": "Des dolmens font partie des points remarquables du tracé.",
        "type": "choice",
        "q": "À quelle grande période appartiennent les monuments mégalithiques du parcours ?",
        "answers": [
          "prehistoire"
        ],
        "hint": "Ne cherche pas une date précise ; raisonne par grandes périodes.",
        "hint2": "Pense aux sociétés d’avant l’écriture.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "choice",
        "locationMode": "trail",
        "routeInstruction": "Respecte les vestiges.",
        "audience": {
          "enfant": {
            "q": "Les dolmens datent-ils des temps très anciens ou des usines modernes ?",
            "answers": [
              "prehistoire"
            ],
            "interaction": "choice",
            "hint": "Ne cherche pas une date précise ; raisonne par grandes périodes.",
            "hint2": "Pense aux sociétés d’avant l’écriture.",
            "choices": [
              "Préhistoire",
              "Époque industrielle"
            ]
          },
          "adulte": {
            "q": "Quel ordre chronologique est le plus cohérent pour les deux types de patrimoine observés ?",
            "answers": [
              "Dolmens puis chapelle"
            ],
            "interaction": "choice",
            "hint": "Distingue un monument mégalithique d’un édifice chrétien.",
            "hint2": "Les dolmens appartiennent à une période plus ancienne.",
            "choices": [
              "Chapelle puis dolmens",
              "Dolmens puis chapelle",
              "Les deux sont nécessairement contemporains"
            ]
          },
          "ado": {
            "q": "À quelle grande période appartiennent les monuments mégalithiques du parcours ?",
            "answers": [
              "prehistoire"
            ],
            "choices": [
              "Époque industrielle",
              "Préhistoire"
            ],
            "interaction": "choice",
            "hint": "Ne cherche pas une date précise ; raisonne par grandes périodes.",
            "hint2": "Pense aux sociétés d’avant l’écriture."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "choices": [
          "Époque industrielle",
          "Préhistoire"
        ],
        "id": "ar-expedition-massane-s05"
      },
      {
        "name": "Retour Valmy",
        "fact": "La boucle revient vers Valmy après plus de 19 km.",
        "type": "text",
        "q": "Quel type de monument ancien fait partie des repères avant le retour à Valmy ?",
        "answers": [
          "dolmens"
        ],
        "hint": "Repense au patrimoine préhistorique.",
        "hint2": "Ce sont des monuments mégalithiques.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Termine uniquement après retour en sécurité.",
        "audience": {
          "enfant": {
            "q": "Avant de revenir à Valmy, quel type de vieux monument en pierre as-tu découvert ?",
            "answers": [
              "dolmens"
            ],
            "interaction": "choice",
            "hint": "Repense au patrimoine préhistorique.",
            "hint2": "Ce sont des monuments mégalithiques.",
            "choices": [
              "Dolmens",
              "Phares",
              "Batteries"
            ]
          },
          "adulte": {
            "q": "Identifie la famille de monuments mégalithiques qui inscrit cette randonnée dans une histoire plus ancienne.",
            "answers": [
              "dolmens"
            ],
            "interaction": "text",
            "hint": "Repense au patrimoine préhistorique.",
            "hint2": "Ce sont des monuments mégalithiques."
          },
          "ado": {
            "q": "Quel type de monument ancien fait partie des repères avant le retour à Valmy ?",
            "answers": [
              "dolmens"
            ],
            "interaction": "text",
            "hint": "Repense au patrimoine préhistorique.",
            "hint2": "Ce sont des monuments mégalithiques."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "ar-expedition-massane-s06"
      }
    ],
    "teaser": "Le tracé du Massane Trail est explicitement présenté comme praticable en randonnée pédestre. Explor’Action le transforme en expédition longue, sans rechercher la vitesse.",
    "briefing": "FAFA t’attend au départ de Valmy avec une consigne : garde assez d’énergie pour observer jusqu’au retour. De Saint-Laurent à la Massane, puis aux cols et aux dolmens, les étapes associent lecture du relief et patrimoine. Adapte ton rythme et n’hésite pas à interrompre la sortie si les conditions l’exigent.",
    "objective": "Relier Valmy, Saint-Laurent, Massane, dolmens et retour sur un itinéraire de montagne exigeant.",
    "ending": "De retour à Valmy, le carnet rappelle que la valeur d’une longue exploration tient aussi à l’attention conservée jusqu’au bout.",
    "territoryFragment": "ENDURANCE",
    "cardTerrain": "Valmy • Tour de la Massane • dolmens",
    "cardTime": "4 h de trail officiel • ≈ 8 h–11 h en randonnée-jeu",
    "playerMetrics": [
      [
        "🥾",
        "19,0 km"
      ],
      [
        "↗",
        "+1217 m / −1216 m"
      ],
      [
        "⏱",
        "≈ 8–11 h randonnée-jeu"
      ]
    ],
    "storyBeats": [
      {
        "title": "Le départ avec des réserves",
        "text": "FAFA ouvre le carnet à Valmy. Choisis un rythme qui te laissera le temps et l’énergie de revenir en sécurité."
      },
      {
        "title": "Une halte patrimoniale",
        "text": "Saint-Laurent rappelle que les chemins de montagne ne se lisent pas seulement en kilomètres."
      },
      {
        "title": "La vigie du carnet",
        "text": "La Massane marque un changement d’échelle. Le repère est acquis ; la prudence doit rester la même sur la suite du parcours."
      },
      {
        "title": "Gérer la suite",
        "text": "Le col ajoute une nouvelle lecture du relief. Fais le point sur le groupe et les conditions avant de continuer."
      },
      {
        "title": "Le temps long",
        "text": "Les dolmens mettent un autre temps dans le carnet, bien différent de celui de la marche."
      },
      {
        "title": "Revenir avec de l’attention",
        "text": "Valmy referme la boucle. La dernière question ne porte pas sur la vitesse, mais sur la capacité à durer."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne la capacité à soutenir un effort dans la durée, sans rechercher la vitesse ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Le premier effort",
        "text": "Valmy et Saint-Laurent ouvrent une longue boucle de montagne."
      },
      {
        "unlockAt": 3,
        "title": "Garder des ressources",
        "text": "La Massane et les cols imposent de gérer son rythme."
      },
      {
        "unlockAt": 6,
        "title": "Tenir dans la durée",
        "text": "Le mot recherché désigne une capacité physique et non une performance de vitesse."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
    "routeType": "Boucle trail utilisable en randonnée",
    "expedition": true,
    "flatRoute": false,
    "safetyWarning": "Parcours très exigeant. Risque incendie, chaleur et accès au massif à vérifier le jour même.",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile • Expédition",
      "distanceKm": 19,
      "distanceLabel": "19,0 km",
      "walkTime": "4 h de trail officiel",
      "gameTime": "≈ 8 h–11 h en randonnée-jeu",
      "ascentM": 1217,
      "descentM": 1216,
      "altMaxM": null,
      "surface": "Valmy, massif de la Massane, sentiers et dolmens",
      "accessibility": "Non adaptée PMR/poussette ; très exigeante physiquement.",
      "metricsStatus": "official-trail-basis-hiking-game-monitoring",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/argeles-nature-trail-massane-trail/",
      "note": "La durée officielle est une durée trail. La durée randonnée-jeu est une estimation prudente à tester sur le terrain.",
      "playerDistance": "19,0 km",
      "playerAscent": "+1217 m / −1216 m",
      "playerWalk": "4 h de trail officiel",
      "playerTerrain": "Valmy, Massane et dolmens",
      "playerNote": "Expédition très exigeante ; accès au massif, chaleur et risque incendie à vérifier le jour même.",
      "routeType": "Boucle trail utilisable en randonnée",
      "officialBasis": "Argelès Nature Trail — Massane Trail"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quelle manière d’achever cette longue exploration correspond à la mission ?",
      "choices": [
        "Rechercher la vitesse même si le groupe se fatigue",
        "Garder des ressources, suivre le chemin reconnu et observer jusqu’au retour",
        "Couper par un chemin inconnu pour réduire la distance"
      ],
      "answers": [
        "Garder des ressources, suivre le chemin reconnu et observer jusqu’au retour"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel type de monument rappelle le passé mégalithique ?",
        "choices": [
          "Les dolmens",
          "La chapelle",
          "La tour médiévale"
        ],
        "answers": [
          "Les dolmens"
        ],
        "explanation": "Les dolmens — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quelle manière d’achever cette longue exploration correspond à la mission ?",
        "choices": [
          "Rechercher la vitesse même si le groupe se fatigue",
          "Garder des ressources, suivre le chemin reconnu et observer jusqu’au retour",
          "Couper par un chemin inconnu pour réduire la distance"
        ],
        "answers": [
          "Garder des ressources, suivre le chemin reconnu et observer jusqu’au retour"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux conclusions relient la profondeur historique du parcours et le retour de la boucle ? Sélectionne les deux.",
        "choices": [
          "La sécurité impose de poursuivre même si le groupe est épuisé",
          "Le col de la Place d’Armes est présenté comme un port",
          "Les dolmens et la chapelle témoignent de périodes différentes",
          "Valmy est le repère de départ et de retour de la longue boucle"
        ],
        "multiAnswers": [
          "Les dolmens et la chapelle témoignent de périodes différentes",
          "Valmy est le repère de départ et de retour de la longue boucle"
        ],
        "explanation": "Les dolmens et la chapelle témoignent de périodes différentes. Valmy est le repère de départ et de retour de la longue boucle."
      }
    }
  },
  {
    "id": "sa-coeur-plat",
    "territoryId": "standre",
    "icon": "♿",
    "title": "Le Cœur Roman Sans Détour",
    "tag": "QUASI-PLAT • Roman • Centre • Accessible",
    "duration": "Boucle centrale courte • ≈ 1 h–1 h 30 avec le jeu",
    "difficulty": "Facile",
    "story": "FAFA a ouvert un carnet d’architecture au cœur de Saint-André. Les pages sont classées par matière, motif, échelle et transmission, mais leurs explications manquent. Sans entrer dans un lieu fermé ni escalader quoi que ce soit, reconstitue la lecture du bâtiment et du lieu qui l’explique.",
    "final": "PROXIMITÉ",
    "steps": [
      {
        "name": "Église romane — façade",
        "fact": "La mairie décrit un linteau sculpté en marbre du XIe siècle et une riche façade romane.",
        "type": "text",
        "q": "Quel matériau distingue le linteau roman des galets du mur ?",
        "answers": [
          "marbre",
          "le marbre"
        ],
        "hint": "Ne confonds pas le linteau et le mur.",
        "hint2": "C’est une roche que l’on peut polir et sculpter.",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Observe depuis l’espace public.",
        "audience": {
          "enfant": {
            "q": "Deux matières te permettront de lire les premières pages du carnet. Choisis-les.",
            "answers": [
              "marbre",
              "le marbre"
            ],
            "interaction": "multi",
            "hint": "Le linteau est sculpté ; les murs utilisent de petites pierres.",
            "hint2": "Recherche le marbre et les galets.",
            "choices": [
              "Marbre",
              "Galets",
              "Plastique",
              "Aluminium"
            ],
            "multiAnswers": [
              "Marbre",
              "Galets"
            ]
          },
          "adulte": {
            "q": "Quel matériau du linteau permet de différencier le décor sculpté de la maçonnerie courante ?",
            "answers": [
              "marbre",
              "le marbre"
            ],
            "interaction": "text",
            "hint": "Ne confonds pas le linteau et le mur.",
            "hint2": "C’est une roche que l’on peut polir et sculpter."
          },
          "ado": {
            "q": "Quel matériau distingue le linteau roman des galets du mur ?",
            "answers": [
              "marbre",
              "le marbre"
            ],
            "interaction": "text",
            "hint": "Ne confonds pas le linteau et le mur.",
            "hint2": "C’est une roche que l’on peut polir et sculpter."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-coeur-plat-s01",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Maçonnerie",
        "fact": "Les murs anciens montrent des galets disposés en arête de poisson.",
        "type": "text",
        "q": "Quel motif donne son nom à la disposition oblique des galets ?",
        "answers": [
          "arete de poisson",
          "opus spicatum",
          "appareil en arête de poisson",
          "arêtes de poisson"
        ],
        "hint": "Cherche une alternance de directions dans les rangées.",
        "hint2": "Le nom évoque le squelette d’un poisson.",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Cherche le motif visible sans quitter l’espace autorisé.",
        "audience": {
          "enfant": {
            "q": "Quelle disposition de pierres ressemble le plus à une arête de poisson ?",
            "answers": [
              "Des rangées obliques alternées"
            ],
            "interaction": "choice",
            "hint": "Imagine les arêtes de part et d’autre du squelette.",
            "hint2": "Les rangées s’inclinent dans deux directions.",
            "choices": [
              "Des rangées toutes verticales",
              "Des rangées obliques alternées",
              "Des cercles concentriques"
            ]
          },
          "adulte": {
            "q": "Quel terme architectural décrit l’alternance des rangées obliques dans la maçonnerie ?",
            "answers": [
              "arete de poisson",
              "opus spicatum",
              "appareil en arête de poisson",
              "arêtes de poisson"
            ],
            "interaction": "text",
            "hint": "Cherche une alternance de directions dans les rangées.",
            "hint2": "Le nom évoque le squelette d’un poisson."
          },
          "ado": {
            "q": "Quel motif donne son nom à la disposition oblique des galets ?",
            "answers": [
              "arete de poisson",
              "opus spicatum",
              "appareil en arête de poisson",
              "arêtes de poisson"
            ],
            "interaction": "text",
            "hint": "Cherche une alternance de directions dans les rangées.",
            "hint2": "Le nom évoque le squelette d’un poisson."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-coeur-plat-s02",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Dimensions",
        "fact": "La mairie indique une hauteur intérieure de 12 m.",
        "type": "numeric",
        "q": "Quel nombre faut-il inscrire dans le carnet pour la hauteur intérieure documentée ?",
        "answers": [
          "12",
          "douze",
          "12 m",
          "12 mètres"
        ],
        "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
        "hint2": "La hauteur publiée est de 12 m.",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "numeric",
        "locationMode": "trail",
        "routeInstruction": "Si l’église est ouverte, observe l’espace ; sinon utilise uniquement l’indice public.",
        "audience": {
          "enfant": {
            "q": "Quelle hauteur en mètres est annoncée pour l’intérieur de l’église ?",
            "answers": [
              "12",
              "douze",
              "12 m",
              "12 mètres"
            ],
            "interaction": "numeric",
            "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
            "hint2": "La hauteur publiée est de 12 m."
          },
          "adulte": {
            "q": "Quelle dimension verticale documentée doit être distinguée de la hauteur extérieure estimée ?",
            "answers": [
              "12",
              "douze",
              "12 m",
              "12 mètres"
            ],
            "interaction": "numeric",
            "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
            "hint2": "La hauteur publiée est de 12 m."
          },
          "ado": {
            "q": "Quel nombre faut-il inscrire dans le carnet pour la hauteur intérieure documentée ?",
            "answers": [
              "12",
              "douze",
              "12 m",
              "12 mètres"
            ],
            "interaction": "numeric",
            "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
            "hint2": "La hauteur publiée est de 12 m."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-coeur-plat-s03",
        "lat": 42.552414,
        "lng": 2.971086,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Maison de l’Art Roman",
        "fact": "La Maison de l’Art Roman est un centre d’interprétation de l’ancien monastère.",
        "type": "text",
        "q": "Quelle fonction culturelle définit la Maison de l’Art Roman ?",
        "answers": [
          "centre d interpretation"
        ],
        "hint": "Le lieu aide à comprendre les éléments qui ne sont plus visibles.",
        "hint2": "Le nom comporte le terme « interprétation ».",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Reste à proximité de la mairie et de l’église.",
        "audience": {
          "enfant": {
            "q": "Quel genre de lieu aide à comprendre l’ancien monastère ?",
            "answers": [
              "centre d interpretation"
            ],
            "interaction": "text",
            "hint": "Le lieu aide à comprendre les éléments qui ne sont plus visibles.",
            "hint2": "Le nom comporte le terme « interprétation »."
          },
          "adulte": {
            "q": "Sélectionne les deux éléments qui permettent de lire le patrimoine roman sans confondre monument et médiation.",
            "answers": [
              "Église romane + Maison de l’Art Roman"
            ],
            "interaction": "multi",
            "hint": "L’un est l’édifice, l’autre permet de comprendre son histoire.",
            "hint2": "Écarte les lieux de transport.",
            "choices": [
              "Église romane",
              "Gare ferroviaire",
              "Maison de l’Art Roman",
              "Port de plaisance"
            ],
            "multiAnswers": [
              "Église romane",
              "Maison de l’Art Roman"
            ]
          },
          "ado": {
            "q": "Quelle fonction culturelle définit la Maison de l’Art Roman ?",
            "answers": [
              "centre d interpretation"
            ],
            "interaction": "text",
            "hint": "Le lieu aide à comprendre les éléments qui ne sont plus visibles.",
            "hint2": "Le nom comporte le terme « interprétation »."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-coeur-plat-s04",
        "lat": 42.5523889,
        "lng": 2.9715,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Accessibilité",
        "fact": "L’étage de la Maison de l’Art Roman comporte 17 marches sans ascenseur, avec une borne virtuelle de compensation.",
        "type": "numeric",
        "q": "Quel nombre de marches explique pourquoi l’accès à l’étage n’est pas identique pour tous ?",
        "answers": [
          "17",
          "dix-sept",
          "17 marches"
        ],
        "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
        "hint2": "La page d’accessibilité annonce un escalier de 17 marches, sans ascenseur.",
        "token": "",
        "source": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsConfidence": "navigation-zone",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "numeric",
        "locationMode": "trail",
        "routeInstruction": "Ne fais jamais dépendre la réussite du jeu de l’accès à l’étage.",
        "audience": {
          "enfant": {
            "q": "Combien de marches la fiche annonce-t-elle pour accéder à l’étage ?",
            "answers": [
              "17",
              "dix-sept",
              "17 marches"
            ],
            "interaction": "numeric",
            "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
            "hint2": "La page d’accessibilité annonce un escalier de 17 marches, sans ascenseur."
          },
          "adulte": {
            "q": "La fiche signale 17 marches sans ascenseur et une borne virtuelle de compensation. Quelle conclusion d’accessibilité est rigoureuse ?",
            "answers": [
              "L’étage présente une contrainte ; la compensation ne constitue pas un accès physique"
            ],
            "interaction": "choice",
            "hint": "Distingue accès au contenu et accès physique.",
            "hint2": "Une médiation numérique ne modifie pas un escalier.",
            "choices": [
              "Le site est accessible intégralement à tout le monde",
              "L’étage présente une contrainte ; la compensation ne constitue pas un accès physique",
              "L’existence de la borne supprime les marches"
            ]
          },
          "ado": {
            "q": "Quel nombre de marches explique pourquoi l’accès à l’étage n’est pas identique pour tous ?",
            "answers": [
              "17",
              "dix-sept",
              "17 marches"
            ],
            "interaction": "numeric",
            "hint": "Tu n’as pas à entrer dans le bâtiment : utilise le renseignement documentaire du second indice.",
            "hint2": "La page d’accessibilité annonce un escalier de 17 marches, sans ascenseur."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-coeur-plat-s05",
        "lat": 42.5523889,
        "lng": 2.9715,
        "radius": 60,
        "gpsSource": "https://tourismesaintandre.wixsite.com/artroman/-propos1-c1fkk",
        "gpsNote": "Coordonnées du bâtiment publiées par la Maison de l’Art Roman. Zone de guidage indicative de 60 m (choix technique, non mesuré). Confirmer l’observation depuis l’espace public ; ne pas entrer si fermé. Plusieurs étapes peuvent partager ce repère sans imposer de déplacement supplémentaire."
      },
      {
        "name": "Synthèse",
        "fact": "Le cœur de Saint-André concentre architecture, sculpture et médiation.",
        "type": "text",
        "q": "Quel lieu du cœur de village est consacré à l’interprétation du patrimoine roman ?",
        "answers": [
          "maison de l art roman"
        ],
        "hint": "Relis le chapitre consacré à la médiation.",
        "hint2": "Le nom commence par Maison de l’Art.",
        "token": "",
        "source": "https://www.saint-andre66.fr/eglise-romane/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Termine sur l’Allée de la Liberté.",
        "audience": {
          "enfant": {
            "q": "Où peux-tu apprendre à lire les sculptures et les pierres de l’église ?",
            "answers": [
              "maison de l art roman"
            ],
            "interaction": "choice",
            "hint": "Relis le chapitre consacré à la médiation.",
            "hint2": "Le nom commence par Maison de l’Art.",
            "choices": [
              "Laboratoire Arago",
              "Château Royal",
              "Maison de l’Art Roman"
            ]
          },
          "adulte": {
            "q": "Quel lieu d’interprétation prolonge la lecture architecturale du cœur de village ?",
            "answers": [
              "maison de l art roman"
            ],
            "interaction": "text",
            "hint": "Relis le chapitre consacré à la médiation.",
            "hint2": "Le nom commence par Maison de l’Art."
          },
          "ado": {
            "q": "Quel lieu du cœur de village est consacré à l’interprétation du patrimoine roman ?",
            "answers": [
              "maison de l art roman"
            ],
            "interaction": "text",
            "hint": "Relis le chapitre consacré à la médiation.",
            "hint2": "Le nom commence par Maison de l’Art."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-coeur-plat-s06"
      }
    ],
    "teaser": "Une mission volontairement compacte autour de l’église, de la Maison de l’Art Roman et de la mairie. Elle privilégie les détails visibles et limite les déplacements.",
    "briefing": "FAFA a ouvert un carnet d’architecture au cœur de Saint-André. Les pages sont classées par matière, motif, échelle et transmission, mais leurs explications manquent. Sans entrer dans un lieu fermé ni escalader quoi que ce soit, reconstitue la lecture du bâtiment et du lieu qui l’explique.",
    "objective": "Proposer une expérience de centre-village à très faible relief, avec variantes lorsque les bâtiments sont fermés.",
    "ending": "Les pages se répondent : le linteau, les galets, les dimensions et la médiation ne racontent pas la même chose, mais éclairent ensemble le patrimoine. Une courte exploration peut ainsi être aussi riche qu’une longue marche.",
    "territoryFragment": "PROXIMITÉ",
    "cardTerrain": "Allée de la Liberté • église • mairie • Maison de l’Art Roman",
    "cardTime": "Boucle centrale courte • ≈ 1 h–1 h 30 avec le jeu",
    "playerMetrics": [
      [
        "🥾",
        "Boucle centrale"
      ],
      [
        "↗",
        "Très faible relief"
      ],
      [
        "⏱",
        "≈ 1 h–1 h 30"
      ]
    ],
    "storyBeats": [
      {
        "title": "La matière du récit",
        "text": "Le linteau ouvre la page de matière. FAFA laisse une place aux murs : ils n’emploient pas nécessairement les mêmes matériaux ni les mêmes techniques."
      },
      {
        "title": "Une écriture de pierres",
        "text": "La disposition des galets te donne un vocabulaire pour lire le mur. Tu as découvert qu’un motif constructif peut transmettre une information sans inscription."
      },
      {
        "title": "Une échelle documentée",
        "text": "La dimension intérieure complète le dessin. Ne tente pas de la mesurer à vue : le carnet distingue les faits documentés des observations."
      },
      {
        "title": "Le lieu qui explique",
        "text": "La Maison de l’Art Roman ajoute une fonction au parcours : faire comprendre ce que le monument seul ne raconte pas immédiatement."
      },
      {
        "title": "L’accès au savoir",
        "text": "Le carnet aborde maintenant les conditions d’accès. Une information peut être rendue consultable sans rendre physiquement accessible chaque espace."
      },
      {
        "title": "Les pages réunies",
        "text": "La matière, l’échelle et l’interprétation se complètent. À toi d’associer les deux lieux qui rendent cette enquête possible."
      }
    ],
    "playerStatus": "ready",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne le fait que plusieurs choses se trouvent tout près les unes des autres ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "La pierre à portée de regard",
        "text": "Le linteau et la maçonnerie concentrent plusieurs indices au même endroit."
      },
      {
        "unlockAt": 3,
        "title": "L’échelle du bâtiment",
        "text": "Les dimensions donnent un autre regard sur l’église."
      },
      {
        "unlockAt": 6,
        "title": "Tout près",
        "text": "Le mot recherché exprime l’inverse de l’éloignement."
      }
    ],
    "developmentStatus": "ready-content-field-monitoring",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.saint-andre66.fr/eglise-romane/",
    "routeType": "Boucle urbaine courte",
    "expedition": false,
    "flatRoute": true,
    "safetyWarning": "Le parcours ne dépend pas de l’ouverture de la Maison de l’Art Roman ; les contenus intérieurs sont bonus.",
    "route": {
      "level": "facile",
      "levelLabel": "Facile • Quasi plat",
      "distanceKm": null,
      "distanceLabel": "Boucle centrale courte",
      "walkTime": "À confirmer sur place",
      "gameTime": "≈ 1 h–1 h 30",
      "ascentM": null,
      "descentM": null,
      "altMaxM": null,
      "surface": "Allée de la Liberté, église, mairie et abords de la Maison de l’Art Roman",
      "accessibility": "Parcours extérieur central ; accessibilité détaillée à qualifier sur place.",
      "metricsStatus": "urban-core-field-measurement-required",
      "source": "https://www.saint-andre66.fr/eglise-romane/",
      "note": "Le parcours est conçu sans inventer de distance. Les contenus intérieurs sont facultatifs.",
      "playerDistance": "Boucle centrale",
      "playerAscent": "Très faible relief",
      "playerWalk": "≈ 1 h–1 h 30 avec le jeu",
      "playerTerrain": "Cœur historique urbain",
      "playerNote": "Option courte conçue pour rester dans le centre et ne pas dépendre des horaires d’ouverture.",
      "routeType": "Boucle urbaine courte",
      "officialBasis": "Cœur roman de Saint-André"
    },
    "validationTier": "ready-application-test",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "choice",
      "q": "Quel rapprochement résume les pages du carnet d’architecture ?",
      "choices": [
        "L’église montre des traces anciennes et la Maison de l’Art Roman les aide à comprendre",
        "Les deux lieux sont forcément des édifices identiques de la même époque",
        "Le patrimoine se résume uniquement aux dimensions du bâtiment"
      ],
      "answers": [
        "L’église montre des traces anciennes et la Maison de l’Art Roman les aide à comprendre"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Où peux-tu approfondir la lecture de l’ancien monastère ?",
        "choices": [
          "La tour de la Madeloc",
          "Le Laboratoire Arago",
          "La Maison de l’Art Roman"
        ],
        "answers": [
          "La Maison de l’Art Roman"
        ],
        "explanation": "La Maison de l’Art Roman — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "choice",
        "q": "Quel rapprochement résume les pages du carnet d’architecture ?",
        "choices": [
          "L’église montre des traces anciennes et la Maison de l’Art Roman les aide à comprendre",
          "Les deux lieux sont forcément des édifices identiques de la même époque",
          "Le patrimoine se résume uniquement aux dimensions du bâtiment"
        ],
        "answers": [
          "L’église montre des traces anciennes et la Maison de l’Art Roman les aide à comprendre"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux observations complètent le carnet d’architecture et de médiation ? Sélectionne les deux.",
        "choices": [
          "Le linteau de marbre et la maçonnerie de galets sont deux indices architecturaux",
          "La hauteur intérieure documentée est la hauteur extérieure de la façade",
          "L’accès à l’étage est indispensable à la réussite",
          "La borne virtuelle offre une compensation pour un étage sans ascenseur"
        ],
        "multiAnswers": [
          "Le linteau de marbre et la maçonnerie de galets sont deux indices architecturaux",
          "La borne virtuelle offre une compensation pour un étage sans ascenseur"
        ],
        "explanation": "Le linteau de marbre et la maçonnerie de galets sont deux indices architecturaux. La borne virtuelle offre une compensation pour un étage sans ascenseur."
      }
    }
  },
  {
    "id": "sa-expedition-roman",
    "territoryId": "standre",
    "icon": "🛡️",
    "title": "Expédition spéciale — La Grande Boucle Romane",
    "tag": "EXPÉDITION • Art roman • Albères • Inter-villages",
    "duration": "Base inter-villages officielle 15,5 km en cyclo • adaptation pédestre à suivre avec prudence",
    "difficulty": "Difficile",
    "story": "Dans le carnet de reconnaissance de FAFA, Saint-André, Saint-Génis, Sorède et Laroque forment quatre repères d’une lecture du patrimoine roman. Cette trame s’appuie sur une boucle cyclable ; elle reste réservée à la reconnaissance, sans invitation à l’emprunter à pied avant validation de la continuité et de la sécurité.",
    "final": "RÉSEAU",
    "steps": [
      {
        "name": "Saint-André — église",
        "fact": "La boucle officielle d’art roman prévoit un arrêt à l’église de Saint-André.",
        "type": "text",
        "q": "Quel thème patrimonial constitue le fil de cette boucle intercommunale ?",
        "answers": [
          "art roman"
        ],
        "hint": "Pense aux églises et aux sculptures du territoire.",
        "hint2": "Le second mot commence par R.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Départ du cœur de Saint-André.",
        "audience": {
          "enfant": {
            "q": "Quel art ancien relie les églises du carnet ?",
            "answers": [
              "art roman"
            ],
            "interaction": "text",
            "hint": "Pense aux églises et aux sculptures du territoire.",
            "hint2": "Le second mot commence par R."
          },
          "adulte": {
            "q": "Quel courant architectural médiéval fournit le cadre commun aux édifices de la boucle ?",
            "answers": [
              "art roman"
            ],
            "interaction": "text",
            "hint": "Pense aux églises et aux sculptures du territoire.",
            "hint2": "Le second mot commence par R."
          },
          "ado": {
            "q": "Quel thème patrimonial constitue le fil de cette boucle intercommunale ?",
            "answers": [
              "art roman"
            ],
            "interaction": "text",
            "hint": "Pense aux églises et aux sculptures du territoire.",
            "hint2": "Le second mot commence par R."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-expedition-roman-s01"
      },
      {
        "name": "Saint-Génis-des-Fontaines",
        "fact": "La boucle passe par Saint-Génis-des-Fontaines et son patrimoine roman.",
        "type": "text",
        "q": "Replace les trois communes suivantes dans l’ordre de leur première apparition dans le carnet documenté.",
        "answers": [
          "saint genis des fontaines"
        ],
        "hint": "La boucle s’ouvre à Saint-André.",
        "hint2": "Saint-Génis précède Sorède ; le retour intermédiaire est à Saint-André.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "sequence",
        "locationMode": "trail",
        "routeInstruction": "Utilise uniquement les voies partagées autorisées.",
        "audience": {
          "enfant": {
            "q": "Quel village est le deuxième repère du carnet après Saint-André ?",
            "answers": [
              "saint genis des fontaines"
            ],
            "interaction": "text",
            "hint": "Relis la liste des communes du tracé de reconnaissance.",
            "hint2": "Le nom contient « des Fontaines »."
          },
          "adulte": {
            "q": "Quelle commune fait le lien entre le premier arrêt roman et le retour vers Saint-André ?",
            "answers": [
              "saint genis des fontaines"
            ],
            "interaction": "text",
            "hint": "Relis la liste des communes du tracé de reconnaissance.",
            "hint2": "Le nom contient « des Fontaines »."
          },
          "ado": {
            "q": "Replace les trois communes suivantes dans l’ordre de leur première apparition dans le carnet documenté.",
            "answers": [
              "saint genis des fontaines"
            ],
            "interaction": "sequence",
            "hint": "La boucle s’ouvre à Saint-André.",
            "hint2": "Saint-Génis précède Sorède ; le retour intermédiaire est à Saint-André.",
            "choices": [
              "Sorède",
              "Saint-Génis-des-Fontaines",
              "Saint-André"
            ],
            "sequence": [
              "Saint-André",
              "Saint-Génis-des-Fontaines",
              "Sorède"
            ]
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-expedition-roman-s02",
        "choices": [
          "Sorède",
          "Saint-Génis-des-Fontaines",
          "Saint-André"
        ],
        "sequence": [
          "Saint-André",
          "Saint-Génis-des-Fontaines",
          "Sorède"
        ]
      },
      {
        "name": "Retour vers Saint-André",
        "fact": "La fiche décrit un passage sous le pont pour rejoindre Saint-André par la rue Miloussa.",
        "type": "text",
        "q": "Quel toponyme identifie le repère de retour décrit dans la fiche ?",
        "answers": [
          "miloussa",
          "rue miloussa"
        ],
        "hint": "Cherche la voie mentionnée après le passage sous le pont dans la fiche, sans emprunter un passage non reconnu.",
        "hint2": "Le nom commence par M.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Sois particulièrement prudent aux traversées.",
        "audience": {
          "enfant": {
            "q": "Reconstitue la séquence des deux arrêts et du retour intermédiaire, selon le carnet documentaire.",
            "answers": [
              "miloussa",
              "rue miloussa"
            ],
            "interaction": "sequence",
            "hint": "Le départ et le retour portent le même nom.",
            "hint2": "Saint-Génis se trouve entre les deux.",
            "choices": [
              "Retour à Saint-André",
              "Saint-Génis-des-Fontaines",
              "Départ de Saint-André"
            ],
            "sequence": [
              "Départ de Saint-André",
              "Saint-Génis-des-Fontaines",
              "Retour à Saint-André"
            ]
          },
          "adulte": {
            "q": "Quel nom de voie permet de distinguer le retour documenté du départ initial ?",
            "answers": [
              "miloussa",
              "rue miloussa"
            ],
            "interaction": "text",
            "hint": "Cherche la voie mentionnée après le passage sous le pont dans la fiche, sans emprunter un passage non reconnu.",
            "hint2": "Le nom commence par M."
          },
          "ado": {
            "q": "Quel toponyme identifie le repère de retour décrit dans la fiche ?",
            "answers": [
              "miloussa",
              "rue miloussa"
            ],
            "interaction": "text",
            "hint": "Cherche la voie mentionnée après le passage sous le pont dans la fiche, sans emprunter un passage non reconnu.",
            "hint2": "Le nom commence par M."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-expedition-roman-s03"
      },
      {
        "name": "Sorède",
        "fact": "Depuis Saint-André, la boucle poursuit vers Sorède.",
        "type": "text",
        "q": "Quel est le troisième village distinct de la boucle décrite ?",
        "answers": [
          "sorede"
        ],
        "hint": "Écarte les deux communes déjà parcourues.",
        "hint2": "Le nom commence par S et compte six lettres.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Suis les axes documentés.",
        "audience": {
          "enfant": {
            "q": "Quel village vient après le retour à Saint-André dans le carnet ?",
            "answers": [
              "sorede"
            ],
            "interaction": "text",
            "hint": "Écarte les deux communes déjà parcourues.",
            "hint2": "Le nom commence par S et compte six lettres."
          },
          "adulte": {
            "q": "Reconstitue l’ordre documenté des communes distinctes de la boucle, avant toute tentative de terrain.",
            "answers": [
              "Saint-André > Saint-Génis-des-Fontaines > Sorède > Laroque-des-Albères"
            ],
            "interaction": "sequence",
            "hint": "Le carnet commence à Saint-André.",
            "hint2": "Saint-Génis précède le retour à Saint-André, puis viennent les deux communes suivantes.",
            "choices": [
              "Sorède",
              "Saint-André",
              "Laroque-des-Albères",
              "Saint-Génis-des-Fontaines"
            ],
            "sequence": [
              "Saint-André",
              "Saint-Génis-des-Fontaines",
              "Sorède",
              "Laroque-des-Albères"
            ]
          },
          "ado": {
            "q": "Quel est le troisième village distinct de la boucle décrite ?",
            "answers": [
              "sorede"
            ],
            "interaction": "text",
            "hint": "Écarte les deux communes déjà parcourues.",
            "hint2": "Le nom commence par S et compte six lettres."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-expedition-roman-s04"
      },
      {
        "name": "Laroque-des-Albères",
        "fact": "La boucle rejoint ensuite Laroque-des-Albères.",
        "type": "text",
        "q": "Quelle commune ferme la chaîne patrimoniale après Sorède ?",
        "answers": [
          "laroque des alberes"
        ],
        "hint": "Le nom contient celui du massif.",
        "hint2": "La première partie commence par L.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Respecte les voies partagées.",
        "audience": {
          "enfant": {
            "q": "Quel dernier village complète le parcours des églises ?",
            "answers": [
              "laroque des alberes"
            ],
            "interaction": "text",
            "hint": "Le nom contient celui du massif.",
            "hint2": "La première partie commence par L."
          },
          "adulte": {
            "q": "Parmi ces communes, sélectionne les DEUX qui sont mentionnées après le retour à Saint-André dans le carnet.",
            "answers": [
              "laroque des alberes"
            ],
            "interaction": "multi",
            "hint": "Regarde les deux arrêts de la seconde partie.",
            "hint2": "Ils suivent le retour intermédiaire.",
            "choices": [
              "Saint-Génis-des-Fontaines",
              "Sorède",
              "Laroque-des-Albères",
              "Collioure"
            ],
            "multiAnswers": [
              "Sorède",
              "Laroque-des-Albères"
            ]
          },
          "ado": {
            "q": "Quelle commune ferme la chaîne patrimoniale après Sorède ?",
            "answers": [
              "laroque des alberes"
            ],
            "interaction": "text",
            "hint": "Le nom contient celui du massif.",
            "hint2": "La première partie commence par L."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-expedition-roman-s05"
      },
      {
        "name": "Synthèse inter-villages",
        "fact": "L’itinéraire relie plusieurs foyers de patrimoine roman.",
        "type": "text",
        "q": "Quel village complète la liste des repères après Sorède ?",
        "answers": [
          "laroque des alberes"
        ],
        "hint": "Relis le dernier village du parcours documentaire.",
        "hint2": "Son nom commence par Laroque.",
        "token": "",
        "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
        "gpsConfidence": "route-documented-no-false-geofence",
        "access": "Espace public / itinéraire documenté, sous réserve des conditions locales.",
        "season": "Toute l’année sous réserve météo, travaux et risque incendie.",
        "photoBonus": false,
        "expertBonus": "Privilégie l’observation et le terrain à l’écran.",
        "interaction": "text",
        "locationMode": "trail",
        "routeInstruction": "Clôture uniquement après retour sécurisé.",
        "audience": {
          "enfant": {
            "q": "Après Sorède, quel village complète ton carnet ?",
            "answers": [
              "laroque des alberes"
            ],
            "interaction": "choice",
            "hint": "Relis le dernier village du parcours documentaire.",
            "hint2": "Son nom commence par Laroque.",
            "choices": [
              "Collioure",
              "Banyuls-sur-Mer",
              "Laroque-des-Albères"
            ]
          },
          "adulte": {
            "q": "Replace les trois villages dans l’ordre où le carnet les présente.",
            "answers": [
              "Saint-Génis-des-Fontaines > Sorède > Laroque-des-Albères"
            ],
            "interaction": "sequence",
            "hint": "Relis les découvertes de ton Journal, dans l’ordre du parcours.",
            "hint2": "Le premier repère est Saint-Génis-des-Fontaines. Replace ensuite les deux autres.",
            "choices": [
              "Laroque-des-Albères",
              "Saint-Génis-des-Fontaines",
              "Sorède"
            ],
            "sequence": [
              "Saint-Génis-des-Fontaines",
              "Sorède",
              "Laroque-des-Albères"
            ]
          },
          "ado": {
            "q": "Quel village complète la liste des repères après Sorède ?",
            "answers": [
              "laroque des alberes"
            ],
            "interaction": "text",
            "hint": "Relis le dernier village du parcours documentaire.",
            "hint2": "Son nom commence par Laroque."
          }
        },
        "validationFocus": "Contrôler le repère et les conditions locales avant publication définitive.",
        "id": "sa-expedition-roman-s06"
      }
    ],
    "teaser": "Une grande traversée relie Saint-André aux villages romans voisins. La source officielle est cyclable : Explor’Action l’utilise comme trame culturelle et n’affirme pas qu’elle est un sentier pédestre homologué.",
    "briefing": "Dans le carnet de reconnaissance de FAFA, Saint-André, Saint-Génis, Sorède et Laroque forment quatre repères d’une lecture du patrimoine roman. Cette trame s’appuie sur une boucle cyclable ; elle reste réservée à la reconnaissance, sans invitation à l’emprunter à pied avant validation de la continuité et de la sécurité.",
    "objective": "Relier Saint-André, Saint-Génis, Sorède et Laroque dans une expédition patrimoniale, en respectant strictement les voies autorisées et les traversées.",
    "ending": "Le carnet de reconnaissance met en relation plusieurs villages romans. Ces liens culturels ne constituent pas encore un itinéraire pédestre validé.",
    "territoryFragment": "RÉSEAU",
    "cardTerrain": "Saint-André • Saint-Génis • Sorède • Laroque",
    "cardTime": "Base inter-villages officielle 15,5 km en cyclo • adaptation pédestre à suivre avec prudence",
    "playerMetrics": [
      [
        "🥾",
        "15,5 km base inter-villages"
      ],
      [
        "↗",
        "+122 m / −122 m (base cyclo)"
      ],
      [
        "⏱",
        "≈ 7–10 h avec jeu selon marche"
      ]
    ],
    "storyBeats": [
      {
        "title": "Premier repère culturel",
        "text": "Le carnet de reconnaissance s’ouvre à Saint-André. Les liens culturels sont documentés, les cheminements pédestres restent à vérifier."
      },
      {
        "title": "Un deuxième foyer roman",
        "text": "Saint-Génis ajoute un point au carnet. L’enquête porte sur les lieux reliés, pas sur une invitation à emprunter la boucle cyclable à pied."
      },
      {
        "title": "Une liaison à contrôler",
        "text": "Le retour par Saint-André est un repère documentaire. La continuité et la sécurité d’un parcours piéton doivent être reconnues."
      },
      {
        "title": "Une nouvelle commune",
        "text": "Sorède complète la liste des points à étudier. Garde distincts les repères culturels et les liaisons praticables."
      },
      {
        "title": "Dernier foyer du carnet",
        "text": "Laroque termine la série de communes. Le document rassemble maintenant quatre repères."
      },
      {
        "title": "Un ensemble de liens",
        "text": "Le carnet de reconnaissance est complet sur le plan narratif. Il ne valide pas pour autant un itinéraire pédestre."
      }
    ],
    "playerStatus": "recognition-only",
    "scenarioDisclaimer": "Scénario Explor’Action fictif ; faits et itinéraires issus des sources indiquées. Les conditions locales peuvent évoluer.",
    "finalPrompt": "Quel mot désigne un ensemble de lieux reliés entre eux ?",
    "clueCards": [
      {
        "unlockAt": 2,
        "title": "Deux foyers romans",
        "text": "Saint-André et Saint-Génis ouvrent la lecture inter-villages."
      },
      {
        "unlockAt": 3,
        "title": "Des liaisons à reconnaître",
        "text": "Le retour par Saint-André rappelle que les connexions doivent être vérifiées sur le terrain."
      },
      {
        "unlockAt": 6,
        "title": "Des points reliés",
        "text": "Le mot recherché désigne un ensemble de points et de liens."
      }
    ],
    "developmentStatus": "hidden-until-field-validation",
    "sourceCheckedAt": "2026-09-10",
    "fieldValidation": "monitoring-required",
    "officialBasis": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
    "routeType": "Grande boucle inter-villages sur voies partagées",
    "expedition": true,
    "flatRoute": false,
    "safetyWarning": "Boucle officielle cyclable de 15,5 km. Conservée uniquement pour le Mode Reconnaissance tant qu’un itinéraire pédestre continu, autorisé et sûr n’a pas été validé physiquement.",
    "route": {
      "level": "difficile",
      "levelLabel": "Difficile • Expédition",
      "distanceKm": 15.5,
      "distanceLabel": "15,5 km — base cyclo, adaptation pédestre",
      "walkTime": "Durée pédestre à confirmer",
      "gameTime": "≈ 7–10 h avec jeu",
      "ascentM": 122,
      "descentM": 122,
      "altMaxM": null,
      "surface": "Voies partagées et liaisons inter-villages des Albères",
      "accessibility": "Non qualifiée pour un usage pédestre continu.",
      "metricsStatus": "official-cyclo-basis-pedestrian-recognition-required",
      "source": "https://www.tourisme-pyrenees-mediterranee.com/randonnee-pedestre/boucle-des-alberes-sur-les-traces-de-lart-roman/",
      "note": "ATTENTION : les métriques proviennent d’une boucle cyclable. L’adaptation pédestre doit être reconnue intégralement avant usage public réel.",
      "playerDistance": "15,5 km — base inter-villages",
      "playerAscent": "+122 m / −122 m (base cyclo)",
      "playerWalk": "Durée pédestre à confirmer",
      "playerTerrain": "Saint-André, Saint-Génis, Sorède et Laroque sur voies partagées",
      "playerNote": "Expédition de développement : utiliser uniquement les voies autorisées et reconnues à pied.",
      "routeType": "Grande boucle inter-villages sur voies partagées",
      "officialBasis": "Boucle des Albères sur les traces de l’art roman"
    },
    "validationTier": "recognition-only",
    "editorialRevision": "2026-12-06",
    "finalChallenge": {
      "interaction": "sequence",
      "q": "Recompose la chaîne documentaire des quatre communes distinctes, sans en déduire un itinéraire pédestre certifié.",
      "choices": [
        "Laroque-des-Albères",
        "Saint-Génis-des-Fontaines",
        "Saint-André",
        "Sorède"
      ],
      "sequence": [
        "Saint-André",
        "Saint-Génis-des-Fontaines",
        "Sorède",
        "Laroque-des-Albères"
      ]
    },
    "finalAudience": {
      "enfant": {
        "interaction": "choice",
        "q": "Quel village suit Saint-Génis et le retour à Saint-André dans le carnet ?",
        "choices": [
          "Port-Vendres",
          "Sorède",
          "Collioure"
        ],
        "answers": [
          "Sorède"
        ],
        "explanation": "Sorède — retrouve ce repère dans ton Carnet."
      },
      "ado": {
        "interaction": "sequence",
        "q": "Recompose la chaîne documentaire des quatre communes distinctes, sans en déduire un itinéraire pédestre certifié.",
        "choices": [
          "Laroque-des-Albères",
          "Saint-Génis-des-Fontaines",
          "Saint-André",
          "Sorède"
        ],
        "sequence": [
          "Saint-André",
          "Saint-Génis-des-Fontaines",
          "Sorède",
          "Laroque-des-Albères"
        ]
      },
      "adulte": {
        "interaction": "multi",
        "q": "Quelles deux affirmations respectent la chaîne documentaire des communes sans certifier les passages ? Sélectionne les deux.",
        "choices": [
          "Laroque-des-Albères est le premier arrêt après le départ",
          "La fiche certifie toutes les traversées piétonnes",
          "Le retour par Saint-André fait partie de la chronologie de la boucle",
          "Le parcours documenté relie quatre communes distinctes"
        ],
        "multiAnswers": [
          "Le parcours documenté relie quatre communes distinctes",
          "Le retour par Saint-André fait partie de la chronologie de la boucle"
        ],
        "explanation": "Le parcours documenté relie quatre communes distinctes. Le retour par Saint-André fait partie de la chronologie de la boucle."
      }
    }
  }
];
