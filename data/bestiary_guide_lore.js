window.PF2E_DATA = window.PF2E_DATA || {};
window.PF2E_DATA.BESTIARY_GUIDE_EXTRA = {
  quasit: {
    frName: "Quasit",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#ef4444",
    motif: "demon-small",
    frLore: "Démon miniature né de la rancœur et de la paresse mortelles. Ressemblant à un diablotin griffu doté d'ailes de chauve-souris, il sert souvent de familier corrompu aux cultistes.",
    enLoreDeep: "Quasits delight in petty cruelty, whispering malicious shortcuts to lazy apprentices until their masters cross moral lines. They flee fair fights instantly, preferring invisible ambushes on wounded targets.",
    frLoreDeep: "Le quasit savoure les petites cruautés et murmure des raccourcis malveillants aux apprentis paresseux. Il fuit tout duel loyal, préférant surgir invisible sur un PJ déjà blessé ou isolé.",
    enTactics: "Starts Invisible [1] or hidden, Sneaks behind a caster to flank, Strikes with Claw (Clumsy poison!), then Flies 35 ft upward out of melee reach.",
    frTactics: "Démarre Invisible [1], contourne pour prendre en tenaille un lanceur, griffe (venin Maladroit / Clumsy !), puis s'envole à 10,5 m hors d'atteinte.",
    enTurnExample: "Turn 1: [1] Sneak (Invisible) → [1] Claw (applies Quasit Venom!) → [1] Fly vertically 25 ft onto rafters.",
    frTurnExample: "Tour 1 : [1] Se glisser (Invisible) → [1] Griffe (venin Clumsy) → [1] Voler en hauteur sur une poutre.",
    enCounterplay: "Target weak Fortitude (+3)! Use Cold Iron weapons or Holy damage (weakness 3 cuts its 15 HP rapidly), or reveal it with Glitterdust/Faerie Fire/See Invisibility.",
    frCounterplay: "Visez sa Vigueur faible (+3) ! Utilisez Fer Froid (Cold Iron) ou dégâts Saints (faiblesse 3 sur 15 PV), et révélez-le avec Lumière Révélatrice.",
    gmHooksEn: {
      intro: "Introduce it sabotaging party supplies at night or mocking them invisibly from a cult shrine chandelier.",
      tactics: "Use at-will Invisibility to reset fights when hurt—turn a 15-HP pest into a recurring dungeon annoyance.",
      trap: "Sin Vulnerability (Sloth/Spite) hurts it if tricked or forced into an altruistic act; remember Concealment/Hidden DC 11 flat check while invisible!",
      loot: "Cult notes, minor alchemy venom vial, or a Cold Iron dagger hidden in its nest as a clue."
    },
    gmHooksFr: {
      intro: "Introduis-le en train de saboter les rations la nuit ou de railler le groupe depuis un lustre tout en restant invisible.",
      tactics: "Utilise son Invisibilité à volonté pour se replier s'il est blessé : une peste à 15 PV devient un vrai harceleur de donjon.",
      trap: "Sa Vulnérabilité au Péché lui inflige 1d6 mental s'il est forcé à une bonne action ; n'oublie pas le test nu DD 11 pour cibler un ennemi Caché.",
      loot: "Notes de culte, fiole de poison mineure ou une dague en Fer Froid oubliée dans son repaire."
    }
  },
  imp: {
    frName: "Diablotin (Imp)",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#dc2626",
    motif: "devil-small",
    frLore: "Minuscule diable loyal forgé dans la bureaucratie des Enfers comme espion, messager et tentateur légaliste armé d'un dard vénimeux.",
    enLoreDeep: "Unlike chaotic quasits, imps adore parchment, fine print, and patient corruption. They offer desperate mortals seemingly harmless favors in exchange for signed clauses that spiral into damnation.",
    frLoreDeep: "Contrairement au quasit chaotique, le diablotin vénère les contrats et la corruption patiente. Il propose aux mortels des services en apparence anodins contre une clause signée.",
    enTactics: "Stays invisible while scouting PC spells and weakest saves, then stings with Enfeebled venom and kites using Fly 35 ft.",
    frTactics: "Observe le groupe invisible pour repérer qui porte de l'argent (Silver), pique avec son dard Affaiblissant puis s'échappe en vol.",
    enTurnExample: "Turn 1: [1] Fly behind Fighter's target → [1] Stinger (Agile finesse + Imp Venom) → [1] Cast Invisibility again to vanish.",
    frTurnExample: "Tour 1 : [1] Voler hors de portée → [1] Dard (+9, venin Enfeebled) → [1] Relancer Invisibilité pour disparaître.",
    enCounterplay: "Bring Silver weapons or deal spell/elemental damage (not Fire—it is Immune!) to bypass its Physical Resistance 3.",
    frCounterplay: "Frappez avec de l'Argent (Silver) ou des sorts non-Feu (il y est Immunisé !) pour contourner sa Résistance physique 3.",
    gmHooksEn: {
      intro: "Have it politely offer a signed Infernal Contract during exploration—only attacking if negotiations collapse.",
      tactics: "Remind players the difference between Demon (Cold Iron) and Devil (Silver + Fire immunity) via Recall Knowledge!",
      trap: "Physical Resistance 3 at Lv 1 can frustrate low-damage Martials if they never check silver or maneuvers like Grapple/Trip.",
      loot: "Silver coins, wax-sealed infernal scroll, or a signed parchment implicating a corrupt local noble."
    },
    gmHooksFr: {
      intro: "Fais-lui proposer poliment un Contrat Infernal en exploration : il négocie avant de frapper.",
      tactics: "Mets en valeur la différence Démon (Fer Froid) vs Diable (Argent + Immunité Feu) dès le premier Recall Knowledge !",
      trap: "Résistance physique 3 au Niv. 1 bloque beaucoup de coups faibles : récompense les sorts, la Lutte (Grapple) ou l'usage d'Argent.",
      loot: "Bourse d'argent pur, parchemin scellé à la cire rouge et lettre compromettant un notable."
    }
  },
  dretch: {
    frName: "Dretch",
    threatRole: "Minion",
    weakestSave: "Reflex",
    accent: "#b91c1c",
    motif: "demon-brute",
    frLore: "Démon mineur bouffi né de la lâcheté et de l'apathie, entouré de nuages toxiques nauséabonds qui ralentissent ses proies.",
    enLoreDeep: "Dretches loathe initiative and ambition, dragging victims down into suffocating stink so no one rises above their squalor. Sent as cannon fodder in Abyssal swarms.",
    frLoreDeep: "Les dretchs haïssent le courage et l'ambition : en meute de 3 à 4, ils noient les héros sous des nuages pestilentiels avant de mordre.",
    enTactics: "Round 1 opens with Stinking Cloud [2] over clustered PCs, forcing movement or Sickened 1 + Slowed 1, then charges isolated stragglers.",
    frTactics: "Tour 1 : lance Nuage Nauséabond (Stinking Cloud [2]) sur le groupe regroupé, puis attaque au corps à corps avec Mâchoires + Griffe agile.",
    enTurnExample: "Turn 1: [2] Stinking Cloud (10-ft burst, Fort DC 18) → [1] Stride toward choking backliner.",
    frTurnExample: "Tour 1 : [2] Nuage Nauséabond [2] (Vig DD 18 → Nauséeux 1 + Ralenti 1) → [1] Avancer vers la cible ralentie.",
    enCounterplay: "Target atrocious Reflex (+4) and Will (+5)! Step out of the cloud first; Cold Iron & Holy shred their 35 HP.",
    frCounterplay: "Ciblez leurs jets de Réflexes (+4) et Volonté (+5) catastrophiques ! Sortez du nuage avant d'attaquer ; Fer Froid et Saint les découpent.",
    gmHooksEn: {
      intro: "A foul sulfurous haze fills a cellar before 3 dretches waddle out of broken barrels.",
      tactics: "Only ONE needs to cast Stinking Cloud per fight while the others flank and threaten Jaws + Claw.",
      trap: "Remember: a Sickened creature cannot drink healing potions or elixirs until it spends [1] to retch cleanly!",
      loot: "Tainted alchemical components or Cold Iron shackles they failed to chew through."
    },
    gmHooksFr: {
      intro: "Une odeur d'œuf pourri envahit la cave juste avant que 3 dretchs ne sortent des décombres.",
      tactics: "Un seul dretch suffit pour poser le Nuage ; les autres prennent en tenaille ceux qui tardent à sortir de la zone.",
      trap: "Attention : un PJ Nauséeux (Sickened) ne peut pas boire de potion ni d'élixir tant qu'il n'a pas vomi [1] !",
      loot: "Composants toxiques utilisables par un Alchimiste ou chaînes en Fer Froid brisées."
    }
  },
  cacodaemon: {
    frName: "Cacodaémon",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#7e22ce",
    motif: "daemon-orb",
    frLore: "Sphère flottante munie d'une gueule béante originaire d'Abaddon, traquant les champs de bataille pour piéger l'âme des mourants dans des gemmes noires.",
    enLoreDeep: "Embodying bleak extinction, cacodaemons loiter invisibly around executions and plagues, giggling maniacally as they swallow a dying soul before Pharasma's psychopomps arrive.",
    frLoreDeep: "Incarnation d'Abaddon, le cacodaémon rôde invisible près des exécutions et champs de bataille pour avaler l'âme des mourants et la condenser en gemme d'âme.",
    enTactics: "Stalks invisibly until an NPC (or PC ally!) drops, uses Soul Lock [2] to trap the spirit, then darts away at 40 ft fly speed.",
    frTactics: "Rôde invisible près d'un combat sanglant, déclenche Verrou d'Âme (Soul Lock [2]) sur un mort récent, puis fuit en volant à 12 m.",
    enTurnExample: "Turn 1: [1] Fly down behind wounded NPC → [1] Jaws (+10, piercing + void + disease) → [1] Cast Invisibility.",
    frTurnExample: "Tour 1 : [1] Fondre sur un blessé → [1] Mâchoires (+10 + 1d4 Vide + maladie) → [1] Redevenir Invisible.",
    enCounterplay: "Low 26 HP and weak Fortitude (+6). Shatter any black Soul Gem immediately if it uses Soul Lock!",
    frCounterplay: "Seulement 26 PV et Vigueur +6 : détruisez ses gemmes d'âme immédiatement si Soul Lock est utilisé !",
    gmHooksEn: {
      intro: "It snatches a dying witness's soul right as the PCs arrive—turning combat into an urgent chase to recover the soul gem.",
      tactics: "Combine with a Cultist or Necromancer who provides corpses for it to harvest.",
      trap: "Remember Daemons have Weakness Holy 3 (no Cold Iron or Silver weakness unlike Demons/Devils!).",
      loot: "2–3 trapped Soul Gems (ethical quest hook to free them!) + onyx dust worth 30 gp."
    },
    gmHooksFr: {
      intro: "Il capture l'âme d'un témoin clé juste sous les yeux des PJ, transformant le combat en poursuite urgente.",
      tactics: "Associe-le à un Nécromancien ou à des bandits : dès qu'un sbire tombe, il tente de voler son âme.",
      trap: "Les Daemons ont faiblesse Saint (Holy) mais PAS Fer Froid ni Argent : vérifie bien le trait Daemon vs Demon/Devil.",
      loot: "Gemmes d'âme à libérer (quête morale immédiate !) et poudre d'onyx (30 po)."
    }
  },
  vermlek: {
    frName: "Vermlek (Démon Parasite)",
    threatRole: "Boss",
    weakestSave: "Reflex",
    accent: "#dc2626",
    motif: "demon-worm",
    frLore: "Ver démoniaque blafard qui s'introduit dans les cadavres humains pour usurper leur identité avant de jaillir de sa peau d'emprunt.",
    enLoreDeep: "Ashamed of their maggot-like forms yet obsessed with defiling mortal dignity, vermleks walk right into inns and churches wearing the corpse of a trusted watchman.",
    frLoreDeep: "Honteux de sa forme de ver géant et fasciné par la profanation, le vermlek s'infiltre dans les villages vêtu du corps d'un garde ou d'un prêtre disparu.",
    enTactics: "Starts battle disguised inside a dead guard (15 temp HP shield). Once damaged or flanked, bursts out with Abandon Body [1] to Frighten + Sicken everyone within 15 ft!",
    frTactics: "Commence déguisé dans un cadavre (15 PV temporaires). Dès qu'il est acculé, jaillit avec Abandonner le Corps [1] (Effrayé + Nauséeux en zone) puis mord.",
    enTurnExample: "Turn 1: [1] Abandon Body (15-ft fear/sicken burst) → [1] Jaws (+11, 1d10+4) → [1] Burrow 10 ft or Stride to flank.",
    frTurnExample: "Tour 1 : [1] Abandonner le Corps (zone 4,5 m Volonté DD 19) → [1] Mâchoires (+11) → [1] Creuser / se repositionner.",
    enCounterplay: "Low Reflex (+6)! Use Medicine/Perception before combat to spot cold/decaying skin, then hit with Cold Iron or Holy.",
    frCounterplay: "Réflexes bas (+6) ! Repérez l'odeur de charogne ou le pouls absent avant le combat, puis Fer Froid / dégâts Saints.",
    gmHooksEn: {
      intro: "Play it as a slightly off-putting town guard who speaks too stiffly before his chest splits open in Round 1!",
      tactics: "Great Lv 3 solo boss or lieutenant paired with 2 Skeletons inside a crypt.",
      trap: "Inside a host it uses Fist; once outside it swaps to heavy Jaws + Burrow 10 ft.",
      loot: "Stolen watchman badge, tarnished silver ring, and Cold Iron charms the victim never managed to draw."
    },
    gmHooksFr: {
      intro: "Joue-le d'abord comme un garde un peu rigide et livide, jusqu'à ce que son torse éclate au Tour 1 !",
      tactics: "Boss horrifique parfait pour un groupe Niveau 2–3 (ou lieutenant avec 2 Squelettes).",
      trap: "En hôte il frappe aux poings (1d8+4) et bénéficie de 15 PV temp. ; une fois sorti, il gagne Mâchoires et Creusement.",
      loot: "Insigne de garde volé, bourse du défunt et amulette en Fer Froid qu'il n'a jamais pu dégainer."
    }
  },
  barbazu: {
    frName: "Barbazu (Diable Barbu)",
    threatRole: "Boss",
    weakestSave: "Will",
    accent: "#b91c1c",
    motif: "devil-glaive",
    frLore: "Infanterie lourde infernale armée d'une vouge dentelée maudite (10 ft d'allonge) dont les blessures résistent aux soins magiques.",
    enLoreDeep: "Disciplined legionnaires of Dis, barbazu take pride in holding chokepoints. Their jagged glaives leave jagged curses that drink healing potions dry unless counteracted.",
    frLoreDeep: "Légionnaires d'acier des Enfers, les barbazu adorent verrouiller un couloir : leur allonge de 3 m et leur Blessure Infernale punissent toute approche imprudente.",
    enTactics: "Locks down hallways with 10-ft Reach Reactive Strike [R] and uses Repositioning Assault [2] (Glaive + Agile Beard) without increasing MAP between them!",
    frTactics: "Verrouille les couloirs avec Frappe Réactive [R] à 3 m d'allonge et enchaîne Assaut de Repositionnement [2] (Vouge + Barbe sans malus PAM entre les deux).",
    enTurnExample: "Turn 1: [1] Stride to 10-ft range → [2] Repositioning Assault (Glaive +15 + Beard +15) → keeps [R] for PC who steps in!",
    frTurnExample: "Tour 1 : [1] Avancer à 3 m → [2] Assaut de Repositionnement (Vouge +15 + Barbe +15) → garde [R] pour punir toute approche.",
    enCounterplay: "Target Will (+10) & bring Silver! Use Step [1] instead of Stride to enter its reach without provoking Reactive Strike.",
    frCounterplay: "Ciblez la Volonté (+10) et sortez l'Argent ! Utilisez Faire un Pas (Step [1]) pour entrer dans son allonge sans déclencher Frappe Réactive.",
    gmHooksEn: {
      intro: "Warning: A Lv 5 Barbazu vs a Lv 3 party is an infamous PF2e killer! Telegraph its cursed glaive and silver weakness before combat.",
      tactics: "Do NOT drop it into a Lv 2 party blindly—save for Lv 4–5 parties or use Weak template + warning.",
      trap: "Infernal Wound bleed resists magical Heal (needs Counteract DC 20); non-magical Medicine (Treat Wounds / Battle Medicine) bypasses magical counteract issues differently—check assisted recovery!",
      loot: "Masterwork cold/silver clues, infernal contract scroll, +1 potency weapon shard."
    },
    gmHooksFr: {
      intro: "Avertissement : créature mythiquement dangereuse pour un groupe Niv. 3 ! Annonce sa réputation et l'intérêt de l'Argent avant la scène.",
      tactics: "Idéal comme boss Niveau 5 pour des PJ Niv. 4, ou version Weak (-2) pour des PJ Niv. 3 bien préparés.",
      trap: "La Blessure Infernale impose un test de Contre (DD 20) aux soins magiques : la Médecine non-magique et les Premiers Secours deviennent vitaux !",
      loot: "Vouge infernale (à purifier), parchemin de contrat, rune +1 d'arme récupérable."
    }
  },
  succubus: {
    frName: "Succube (Démon de la Luxure)",
    threatRole: "Controller",
    weakestSave: "Fortitude",
    accent: "#ec4899",
    motif: "demon-wings",
    frLore: "Démone métamorphe de manipulation et de séduction, infiltrant les cours nobles avec Suggestion à volonté et Dominate.",
    enLoreDeep: "Succubi despise straightforward brawls; they infiltrate guildhalls for months as charismatic advisors, turning loyal knights against companions with whispered Suggestions.",
    frLoreDeep: "La succube méprise la bagarre frontale : elle infiltre une cour sous un faux visage et manipule gardes et alliés avec Suggestion et Domination.",
    enTactics: "Starts in disguise among charmed bodyguards, casts Dominate / at-will Suggestion from behind cover, and saves Passionate Kiss for isolated targets.",
    frTactics: "Agit entourée de gardes charmés, lance Suggestion à volonté ou Domination, et garde son Baiser Passionné pour drainer un héros isolé.",
    enTurnExample: "Turn 1: [2] Cast Suggestion (Will DC 26 on Barbarian) → [1] Fly 35 ft to balcony.",
    frTurnExample: "Tour 1 : [2] Suggestion à volonté (Volonté DD 26) → [1] Voler sur un balcon hors de mêlée.",
    enCounterplay: "Fortitude (+14) is her lowest save; bring Cold Iron & Holy, and use Clear Mind / counter-charms!",
    frCounterplay: "Sa Vigueur (+14) est son point faible ! Fer Froid, Saint et sorts contre l'influence mentale sont décisifs.",
    gmHooksEn: {
      intro: "Make her the 'helpful quest-giver' or noble patron who slowly tries to turn the party against an innocent NPC.",
      tactics: "Rejection Vulnerability lets witty high-Will heroes deal 2d6 mental damage by critically rejecting her charm!",
      trap: "Remember: she has +20 Deception/Diplomacy—do NOT force Sense Motive unprompted unless PCs suspect betrayal, reward good roleplay.",
      loot: "Charm-warding talisman, encrypted blackmail ledger, noble signet rings."
    },
    gmHooksFr: {
      intro: "Fais-en une alliée ou mécène charismatique qui pousse peu à peu les PJ vers des missions douteuses.",
      tactics: "Sa Vulnérabilité au Rejet inflige 2d6 mental si un héros rejette violemment son baiser/charme (Succès critique Volonté).",
      trap: "Elle ne combat jamais seule : donne-lui 2–3 gardes charmés qu'il faut neutraliser sans forcément les tuer.",
      loot: "Registre de chantage, bague sceau de la cour, fiole d'anti-charme et pierre précieuse."
    }
  },
  osyluth: {
    frName: "Osyluth (Diable d'Os)",
    threatRole: "Controller",
    weakestSave: "Reflex",
    accent: "#b91c1c",
    motif: "devil-bone",
    frLore: "Inquisiteur squelettique des Enfers armé d'un dard à 4,5 m d'allonge et capable de scinder le champ de bataille avec Mur de Glace.",
    enLoreDeep: "Hell's dreaded secret police tower nine feet tall in rattling chitin plates, dissecting battlefield formation with cold precision.",
    frLoreDeep: "Police secrète des Enfers haute de 2,70 m en plaques de chitine, l'osyluth brise la cohésion des groupes avec froid calcul.",
    enTactics: "Drops Wall of Ice [3] to isolate the party's Fighter from healers, then pokes over cover with 15-ft Reach Stinger + Enfeebling Venom.",
    frTactics: "Pose un Mur de Glace [3] pour couper le groupe en deux, puis harcèle les cibles isolées avec son dard à 4,5 m d'allonge.",
    enTurnExample: "Turn 1: [3] Wall of Ice (bisects room). Turn 2: [1] Fly over wall → [1] Stinger (15 ft reach + poison) → [1] Claw.",
    frTurnExample: "Tour 1 : [3] Mur de Glace (coupe la salle). Tour 2 : [1] Voler → [1] Dard (+21, 4,5 m) → [1] Griffe agile.",
    enCounterplay: "Physical Resistance 10 (except Silver!) is huge—use Silver weapons, Holy, and break/melt the Wall of Ice fast (Reflex +17 is lowest).",
    frCounterplay: "Résistance physique 10 (sauf Argent) ! Utilisez armes en Argent, Saint, et faites fondre le Mur de Glace par le Feu.",
    gmHooksEn: {
      intro: "Arrives calmly mid-conversation to audit a failed infernal contract, inspecting PCs with cold, clicking mandibles.",
      tactics: "Use Wall of Ice horizontally as a bridge or barrier, never just a flat wall—it elevates tactical terrain.",
      trap: "Remember Resistance 10 except Silver applies to ALL physical damage (bludgeoning, piercing, slashing) unless Silver!",
      loot: "Silver-lined dossier, Wall of Ice scroll, +1 striking rune."
    },
    gmHooksFr: {
      intro: "Apparaît avec la froideur d'un juge implacable venu faire respecter un contrat brisé.",
      tactics: "Mur de Glace doit servir à isoler 1 ou 2 PJ pour créer de la tension, jamais à bloquer tout le monde sans échappatoire.",
      trap: "Résistance physique 10 (sauf Argent) s'applique à tous les dégâts physiques non-argentés.",
      loot: "Dossier infernal relié en argent, parchemin de Mur de Glace, rune Striking."
    }
  },
  vrock: {
    frName: "Vrock (Démon de la Colère)",
    threatRole: "Striker",
    weakestSave: "Will",
    accent: "#dc2626",
    motif: "demon-wings",
    frLore: "Démon vautour de 2,40 m hurlant des cris étourdissants et libérant des nuages de spores toxiques en piqué aérien.",
    enLoreDeep: "Born from blind rage, vrocks despise harmony and quiet sanctuaries, descending in screeching flocks to shatterstained glass and dance rituals of ruin.",
    frLoreDeep: "Né d'une rage aveugle, le vrock fond du ciel en nuée hurlante, étourdissant tout le monde avant de répandre ses spores empoisonnées.",
    enTactics: "Swoops into the middle of the party, fires Stunning Screech [2] + Spore Cloud [F], and tears into Stunned PCs with 10-ft Beak.",
    frTactics: "Fonce au cœur du groupe, déclenche Cri Étourdissant [2] + Nuage de Spores [F], puis attaque les victimes étourdies.",
    enTurnExample: "Turn 1: [1] Fly into group center → [2] Stunning Screech (30-ft Fort DC 28) + [F] Spore Cloud.",
    frTurnExample: "Tour 1 : [1] Piqué aérien → [2] Cri Étourdissant (Vig DD 28) + [F] Nuage de Spores (2d6 poison persistant).",
    enCounterplay: "Weakest save Will (+16)! Protect casters with Deafened immunity/earplugs, and hit with Cold Iron & Holy (weakness 10).",
    frCounterplay: "Visez sa Volonté (+16) ! Fer Froid et dégâts Saints (faiblesse 10) le font fondre vite.",
    gmHooksEn: {
      intro: "Hear screeching high overhead in a ruined cathedral before 2–3 vrocks dive down.",
      tactics: "Even 2 vrocks threatening Dance of Ruin creates an awesome 'interrupt the ritual!' countdown mechanic.",
      trap: "Remember Stunning Screech has a 1d4 round recharge and affects everyone in 30 ft (not immune if non-demon allies!).",
      loot: "Alchemical spore glands, ruined cathedral relics, Cold Iron talisman."
    },
    gmHooksFr: {
      intro: "Des cris perçants résonnent dans les hauteurs d'une cathédrale en ruine juste avant le piqué.",
      tactics: "Avec 3 vrocks qui amorcent la Danse de Ruine, les PJ ont 3 tours palpitants pour casser leur concentration !",
      trap: "Le Cri Étourdissant a une recharge de 1d4 tours : pense à noter quand il redevient disponible.",
      loot: "Glandes à spores alchimiques, relique sacrée tombée, arme Fer Froid."
    }
  },
  marilith: {
    frName: "Marilith (Démone de l'Orgueil)",
    threatRole: "Boss",
    weakestSave: "Will",
    accent: "#b91c1c",
    motif: "demon-marilith",
    frLore: "Générale abyssale à six bras et corps de serpent géant, disposant de 6 réactions par round et d'une parade de lames tourbillonnante.",
    enLoreDeep: "Supreme tacticians of the Outer Rifts, mariliths hold entire fortresses alone—simultaneously parrying three blades, counter-striking casters, and constricting knights in armored coils.",
    frLoreDeep: "Stratège suprême de l'Abysse à six bras armés, la marilith pare plusieurs attaques par tour tout en punissant chaque mouvement imprudent.",
    enTactics: "Uses 6 Reactions/round for Reactive Strikes + Focused Parries (+4 AC), constricts a frontliner in Tail Grab, and shreds groups with Sixfold Slash [3].",
    frTactics: "Exploite ses 6 Réactions/tour (Parades focalisées +4 CA et Frappes Réactives) tout en saisissant un héros avec sa queue et en découpant via Entaille Sextuple [3].",
    enTurnExample: "Turn 1: [3] Sixfold Slash (or [1] Tail Grab + [2] multiple Longsword swings) → saves 4–5 reactions for PC turns!",
    frTurnExample: "Tour 1 : [3] Entaille Sextuple (6 coups d'épée longue !) ou [1] Queue (Grab) → garde 4+ Réactions contre tout le groupe !",
    enCounterplay: "Target Will (+28) & bring Cold Iron/Holy (weakness 15)! Bait reactions safely via Step or defensive wards before moving.",
    frCounterplay: "Visez Volonté (+28) et utilisez Fer Froid / Saint (faiblesse 15) ! Appâtez ses réactions et privilégiez les sorts à distance.",
    gmHooksEn: {
      intro: "A legendary high-level campaign climax: have her command an army calmly before slithering forward.",
      tactics: "Track her 6 reactions visibly on the table with 6 dice or tokens so players strategize around baiting them!",
      trap: "Six Reactions doesn't mean 6 free Strikes on the SAME triggering action—1 reaction per trigger!",
      loot: "+2/+3 runes across 6 blades, Abyssal commander standard, high-tier ring/apex treasure."
    },
    gmHooksFr: {
      intro: "Boss légendaire de fin de campagne : pose 6 jetons sur la table pour matérialiser ses 6 réactions !",
      tactics: "Ses 6 réactions rendent les joueurs inventifs pour la contourner ou la déséquilibrer à distance.",
      trap: "Une même action déclenchante ne provoque qu'une seule réaction, pas 6 coups d'un coup sur un seul Pas.",
      loot: "Runes majeures (+2/+3), épées de maître, étendard démoniaque et trésor épique."
    }
  },
  "chelaxian-recruit": {
    frName: "Recrue Chélaxienne",
    threatRole: "Minion",
    weakestSave: "Will",
    accent: "#d97706",
    motif: "soldier",
    frLore: "Jeune soldat discipliné équipé en phalange, gagnant +1 CA au coude-à-coude avec ses camarades.",
    enLoreDeep: "Drilled mercilessly in authoritarian garrisons, recruits are average individually yet stubborn in disciplined shield walls alongside an officer.",
    frLoreDeep: "Conscrit entraîné sans pitié à verrouiller le mur de boucliers : faible seul, solide dès qu'il combat côte à côte avec un officier.",
    enTactics: "Forms adjacent pairs (+1 circumstance AC via Disciplined Formation), raises shield [1], and fires Crossbows at approaching targets.",
    frTactics: "Reste adjacent à un allié (+1 CA Formation Disciplinée), lève son bouclier [1] et tient la ligne devant les arbalétriers.",
    enTurnExample: "Turn 1: [1] Step into adjacent formation → [1] Raise a Shield (AC 18 total!) → [1] Shortsword Strike (+7).",
    frTurnExample: "Tour 1 : [1] Se placer en formation adjacente → [1] Lever le Bouclier → [1] Épée courte (+7).",
    enCounterplay: "Use Shove/Reposition or area spells (Burning Hands / Scatter) to break their adjacent formation bonus and target Will (+3).",
    frCounterplay: "Brisez leur formation avec Pousser (Shove) ou des sorts de zone, puis visez leur Volonté (+3) !",
    gmHooksEn: {
      intro: "4–6 recruits manning a bridge checkpoint create a tense tactical puzzle for Lv 1–3 heroes.",
      tactics: "Pair with an Adiutor or Hellknight Armiger officer who barks orders.",
      trap: "Remember Raised Shield only adds +2 AC IF they actually spend the [1] action on their turn!",
      loot: "Standard armor/shields, garrison orders, 5–10 gp patrol pay."
    },
    gmHooksFr: {
      intro: "4 à 6 recrues gardant un pont ou une porte donnent tout de suite de la vie à une garnison impériale.",
      tactics: "Associe-les à un Adiutor ou Armiger qui leur donne des ordres tactiques.",
      trap: "Un bouclier ne donne son +2 CA que si la recrue dépense bien 1 action [1] pour Lever le Bouclier !",
      loot: "Équipement militaire standard, ordres de patrouille, bourse de solde (5–10 po)."
    }
  },
  cultist: {
    frName: "Cultiste Fanatique",
    threatRole: "Support",
    weakestSave: "Fortitude",
    accent: "#d97706",
    motif: "cultist",
    frLore: "Zélote encapuchonné soutenant les sbires grâce à Bénédiction (Bless), Mise à Mal (Harm) et Terreur (Fear).",
    enLoreDeep: "Secreted in damp basements and ruined shrines, fanatic cultists trade martial skill for forbidden Divine prayers that rally beasts and undead guardians.",
    frLoreDeep: "Réunis dans des cryptes secrètes, les cultistes compensent leur fragilité par Bénédiction (+1 toucher aux alliés) et des sorts Divins de Harm.",
    enTactics: "Stands behind frontline guards, casts Bless [2] (15-ft +1 attack aura for allies), then casts Fear or Harm on wounded foes.",
    frTactics: "Reste derrière ses gardes : lance Bénédiction [2] (+1 attaque aux alliés dans l'aura) puis Terreur ou Harm.",
    enTurnExample: "Turn 1: [2] Cast Bless → [1] Cast Shield (+1 AC).",
    frTurnExample: "Tour 1 : [2] Lancer Bénédiction (aura 4,5 m) → [1] Cantrip Bouclier (+1 CA).",
    enCounterplay: "Low AC 15, 18 HP, Fortitude +4—rush or snipe them early before Bless & Harm compound!",
    frCounterplay: "CA 15, 18 PV, Vigueur +4 : éliminez-les vite à distance avant qu'ils ne soignent ou ne buffent leurs gardes.",
    gmHooksEn: {
      intro: "Chanting echoes through a cellar before the party bursts in mid-ritual.",
      tactics: "Great backline multiplier behind Zombies or Recruits—players immediately prioritize targets!",
      trap: "Note Bless is a 15-ft emanation that starts small unless the cultist spends [1] to expand it.",
      loot: "Unholy symbol, bloodstained ritual scroll, 1–2 Minor Healing Potions or Harm scrolls."
    },
    gmHooksFr: {
      intro: "Leur psalmodie résonne dans la salle suivante juste avant que les PJ n'ouvrent la porte.",
      tactics: "Parfait derrière 2 Squelettes ou Bandits : cela force les joueurs à gérer la deuxième ligne !",
      trap: "N'oublie pas que Bénédiction est une émanation de 4,5 m autour du cultiste : il doit rester proche de ses alliés.",
      loot: "Symbole impie, parchemin de rituel (indice de campagne), 1–2 potions mineures."
    }
  },
  "novitiate-golden-erinys": {
    frName: "Novice de l'Érinye Dorée",
    threatRole: "Striker",
    weakestSave: "Reflex",
    accent: "#eab308",
    motif: "devil-knight",
    frLore: "Initié d'une secte martiale infernale portant le trait Unholy, combinant arc long et lames enflammées contre les cibles Effrayées.",
    enLoreDeep: "Disciplined zealots trained in both swordsmanship and longbow volleys, bearing a spark of Hellfire that surges against terrified foes.",
    frLoreDeep: "Initiés d'un ordre martial infernal mêlant épée longue, arc long et étincelle de feu infernal, redoutables dès qu'un PJ est Effrayé.",
    enTactics: "Infuses steel with Infernal Fervor [1] (+1d4 fire) and focuses anyone afflicted by Fear (+1 circumstance to hit Frightened foes).",
    frTactics: "Charge son arme via Ferveur Infernale [1] (+1d4 feu) et cible en priorité les héros Effrayés (+1 toucher).",
    enTurnExample: "Turn 1: [1] Infernal Fervor → [1] Longsword Strike (+8, +1d4 fire) → [1] Stride to flank.",
    frTurnExample: "Tour 1 : [1] Ferveur Infernale (+1d4 feu) → [1] Épée longue (+8) → [1] Mise en tenaille.",
    enCounterplay: "Low Reflex (+5) and Weakness Holy 3! Avoid letting Fire/Unholy casters carry only Fire spells (Fire Resistance 3).",
    frCounterplay: "Réflexes +5 et Faiblesse Saint (Holy) 3 ! Évitez le Feu pur (Résistance feu 3).",
    gmHooksEn: {
      intro: "Pair 2–3 with an Adiutor boss or Cultist who applies Fear to trigger Submission Through Fear.",
      tactics: "Remember Longbow has Volley 30 ft (-2 within 30 ft), so they swap to Longsword up close.",
      trap: "Only the FIRST Strike after Infernal Fervor gains +1d4 fire unless used again.",
      loot: "Crimson tabard, masterwork longbow/longsword, hellfire charm."
    },
    gmHooksFr: {
      intro: "Accompagne un Adiutor ou un Cultiste (qui lance Fear) pour activer leur bonus contre les cibles Effrayées.",
      tactics: "À longue distance ils tirent à l'arc long (Volley -2 à moins de 9 m), puis dégainent l'épée au contact.",
      trap: "Ferveur Infernale ne dure que pour leur prochaine frappe du tour.",
      loot: "Tabard écarlate, épée longue / arc long de qualité, insigne infernal."
    }
  },
  "hellknight-armiger": {
    frName: "Armiger Chevalier Infernale",
    threatRole: "Defender",
    weakestSave: "Reflex",
    accent: "#b45309",
    motif: "shield-knight",
    frLore: "Écuyer en armure lourde d'acier à pointes, maniant morgenstern, Blocage au Bouclier et Intimidation martiale basée sur la Force.",
    enLoreDeep: "Armigers endure brutal trials of iron law before winning the right to face a devil alone. Unbribable and relentless, they fight like living bulwarks.",
    frLoreDeep: "Écuyer d'un ordre de Chevaliers Infernaux : incorruptible, cuirassé (CA 20 bouclier levé) et capable d'Intimider par la Force brute.",
    enTactics: "Uses Martial Intimidation [1] (Athletics +7 Demoralize!), Strikes with Morningstar (+9), and Raises Steel Shield [1] for Shield Block [R].",
    frTactics: "Intimidation Martiale [1] (+7 !), Frappe au Morgenstern (+9), puis Lève le Bouclier [1] (CA 20 + Blocage [R] de 5 dégâts).",
    enTurnExample: "Turn 1: [1] Martial Intimidation (Demoralize +7) → [1] Morningstar (+9) → [1] Raise a Shield (AC 20).",
    frTurnExample: "Tour 1 : [1] Intimidation Martiale (+7) → [1] Morgenstern (+9) → [1] Lever le Bouclier (CA 20).",
    enCounterplay: "Low Reflex (+4) & slow Speed 20 ft! Kite them, Trip them, or blast with Reflex spells (Electric Arc).",
    frCounterplay: "Réflexes +4 et Vitesse lente (6 m) ! Gardez vos distances, faites-les tomber (Croc-en-jambe) ou lancez Arc Électrique.",
    gmHooksEn: {
      intro: "Great non-evil 'law-and-order antagonist' at a strict border fortress—you can debate or outwit them!",
      tactics: "Four Armigers (80 XP for Lv 3 PCs) feel like an elite armored squad.",
      trap: "Don't forget Shield Block [R] consumes their steel shield's HP once hit hard!",
      loot: "Steel shield, morningstar, Order writ or half-plate scrap."
    },
    gmHooksFr: {
      intro: "Parfait adversaire 'loyal strict' (pas forcément démoniaque) pour des tensions politiques à la frontière.",
      tactics: "4 Armigers face à un groupe Niv. 3 donnent un combat tactique très serré contre une escouade lourde.",
      trap: "Si le bouclier bloque un gros coup critique, il devient Brisé (Broken) : montre-le narrativement aux joueurs !",
      loot: "Bouclier d'acier, morgenstern, laissez-passer officiel de l'Ordre."
    }
  },
  bandit: {
    frName: "Bandit de Grand Chemin",
    threatRole: "Skirmisher",
    weakestSave: "Will",
    accent: "#d97706",
    motif: "rogue-dagger",
    frLore: "Brigand expérimenté maîtrisant les embuscades furtives et l'Attaque Sournoise (+1d6) dès qu'il prend un PJ en tenaille.",
    enLoreDeep: "Career highwaymen strike where wagons slow down—loosing bows from treeline brush before rushing into pairs to punish separated defenders.",
    frLoreDeep: "Brigand rusé qui tend des embuscades le long des routes forestières, tirant à l'arc court avant de prendre en tenaille les cibles isolées.",
    enTactics: "Rolls Stealth for Initiative (draws weapon free!), shoots Shortbow from cover, then pairs up to flank for +1d6 Sneak Attack Hatchets.",
    frTactics: "Initiative en Discrétion, tirs d'ouverture à l'arc court, puis fonce à deux pour prendre en tenaille et activer +1d6 Attaque Sournoise.",
    enTurnExample: "Turn 1: [F] Draw bow → [1] Shortbow Strike → [1] Hide or Stride into flank with partner.",
    frTurnExample: "Tour 1 : [F] Dégainer (Embuscade) → [1] Tir arc court (+9) → [1] Avancer pour prendre en tenaille.",
    enCounterplay: "Low Will (+6)! Demoralize/Fear shuts them down quickly, and avoid standing isolated between two bandits.",
    frCounterplay: "Volonté faible (+6) ! Démoralisez-les et évitez de laisser un lanceur isolé entre deux bandits.",
    gmHooksEn: {
      intro: "Tree fallen across a muddy forest trail—let high-Perception Rangers or Scouts spot the ambush ahead of time!",
      tactics: "Teach flanking positioning clearly: as soon as 2 bandits flank, highlight the +1d6 Sneak Attack!",
      trap: "Remember Highway Ambush only gives the free Draw if Stealth was used for Initiative.",
      loot: "Stolen merchant goods, Shortbows/Hatchets, 15–25 gp + wanted poster."
    },
    gmHooksFr: {
      intro: "Un tronc en travers du chemin forestier : récompense les PJ vigilants (Perception) qui repèrent l'embuscade.",
      tactics: "Ils négocient ou fuient dès que la moitié du gang est vaincue — ce sont des pillards, pas des fanatiques !",
      trap: "L'Attaque Sournoise (+1d6) s'applique aussi si le bandit est Caché (Hidden) avant de tirer à l'arc !",
      loot: "Marchandises volées, hachettes, arcs courts, 15–25 po et avis de recherche."
    }
  },
  adiutor: {
    frName: "Adiutor (Exécuteur Infernal)",
    threatRole: "Boss",
    weakestSave: "Fortitude",
    accent: "#f59e0b",
    motif: "devil-knight",
    frLore: "Officier de terrain impie commandant ses sbires par Ordre Tyrannique (+1 toucher + Pas gratuit) et brûlant ceux qui le frappent.",
    enLoreDeep: "Cold, charismatic field commanders of diabolic syndicates, clad in fire-warded vestments and wielding glowing infernal maces to drive lesser troops forward.",
    frLoreDeep: "Commandant impie des syndicats diaboliques : dirige ses recrues à la voix tout en punissant les attaquants par le Feu infernal.",
    enTactics: "Uses Tyrannical Command [1] to buff an ally and move them into flank, bashes with +1 Infernal Mace (+15, fire), and punishes melee hits via Hell's Spite [R].",
    frTactics: "Ordre Tyrannique [1] sur un sbire (+1 attaque + Pas), frappe à la Masse Infernale (+15 + 1d6 feu), et réplique via Rancœur de l'Enfer [R] (2d6 feu).",
    enTurnExample: "Turn 1: [1] Tyrannical Command (ally steps + buffs) → [1] +1 Infernal Mace (+15) → [1] Demoralize (+14).",
    frTurnExample: "Tour 1 : [1] Ordre Tyrannique (un sbire fait un Pas + gagne +1) → [1] Masse (+15) → [1] Démoraliser (+14).",
    enCounterplay: "Low Fort/Ref (+12) and Weakness Holy 5! Hit from range to avoid Hell's Spite [R] 2d6 fire, and isolate him from his minions.",
    frCounterplay: "Vigueur/Réflexes +12 et Faiblesse Saint (Holy) 5 ! Éliminez d'abord ses sbires et attaquez à distance pour éviter les 2d6 feu de riposte.",
    gmHooksEn: {
      intro: "Ideal Lv 5 commander leading 2–3 Chelaxian Recruits or Novitiates—a textbook 'leader + minions' boss fight for Lv 3–4 parties!",
      tactics: "Tyrannical Command makes minions feel smart and dangerous.",
      trap: "Remember Hell's Spite [R] triggers when damaged by an attack—not against non-attack save spells or ranged snipers outside melee!",
      loot: "+1 Infernal Mace (usable as +1 striking/potency weapon reward!), order cipher key."
    },
    gmHooksFr: {
      intro: "Parfait chef Niv. 5 pour un groupe Niv. 3–4 entouré de 2–3 Recrues : combat de boss ultra-équilibré.",
      tactics: "Ordre Tyrannique rend ses sbires vivants et redoutables : tue le chef ou neutralise les sbires en priorité.",
      trap: "Rancœur de l'Enfer [R] ne touche que les attaquants adjacents : les archers et sorts à distance l'esquivent.",
      loot: "Masse +1 (trésor parfait pour un martial !), clé de chiffrement de la secte."
    }
  },
  necromancer: {
    frName: "Nécromancien",
    threatRole: "Controller",
    weakestSave: "Fortitude",
    accent: "#a855f7",
    motif: "skull-staff",
    frLore: "Arcaniste calculateur commandant des morts-vivants sacrifiables et faisant exploser ses propres squelettes (Détonation Macabre).",
    enLoreDeep: "To a necromancer, corpses are mere expendable artillery shells. Hidden behind skeletal bone-shields, they drain vitality with Vampiric Feast and detonate minions once heroes close in.",
    frLoreDeep: "Pour un nécromancien, les morts-vivants ne sont que des munitions sur pattes : il terrorise de loin puis fait exploser ses propres squelettes au contact !",
    enTactics: "Keeps 3–4 Skeleton Guards in front, opens with heightened Fear (5 targets!), then uses Macabre Detonation [2] when Martials surround a skeleton.",
    frTactics: "S'abrite derrière 3–4 Squelettes, lance Terreur (5 cibles !), puis Détonation Macabre [2] dès qu'un PJ approche d'un squelette.",
    enTurnExample: "Turn 1: [2] Fear (Heightened 3rd: up to 5 PCs!) → [1] Stride back behind pillar.",
    frTurnExample: "Tour 1 : [2] Terreur (Rang 3 : jusqu'à 5 cibles !) → [1] Reculer derrière un pilier ou couvert.",
    enCounterplay: "Fragile body (AC 20, 62 HP, Fort/Ref +9)! Rush past skeletons or snipe from afar, and watch out for grouped positioning near his undead.",
    frCounterplay: "Châssis fragile (CA 20, 62 PV, Vig/Réf +9) ! Dispersez-vous loin des squelettes et foncez ou tirez sur lui.",
    gmHooksEn: {
      intro: "A memorable Lv 5 boss paired with 3 Skeleton Guards (Lv -1) in a candlelit ossuary.",
      tactics: "Sacrificing his own minion via Macabre Detonation instantly characterizes him as ruthless!",
      trap: "Remember Macabre Detonation targets Reflex DC 22 (10-ft burst) and destroys that minion.",
      loot: "Rune-carved Bone Staff, Arcane spellbook (treasure goldmine for Wizards!), 2nd-rank Void scrolls."
    },
    gmHooksFr: {
      intro: "Boss mémorable Niv. 5 dans une crypte avec 3 Squelettes : le faire exploser un squelette choque toujours les joueurs !",
      tactics: "Garde toujours au moins 1 sort de protection (Mystic Armor déjà actif avant combat, Darkness pour fuir).",
      trap: "Détonation Macabre détruit le sbire choisi et offre un jet de Réflexes DD 22 dans 3 m.",
      loot: "Bâton d'os, grimoire rempli de sorts arcaniques (trésor rêvé pour un Wizard !)."
    }
  },
  assassin: {
    frName: "Assassin de Guilde",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#f59e0b",
    motif: "rogue-dagger",
    frLore: "Tueur professionnel de haut vol frappant depuis les ombres avec des lames empoisonnées au venin de wyverne et Marque de Mort.",
    enLoreDeep: "Guild assassins never improvise a fair duel: they spend a quiet minute observing a mark's gait, coat blades in wyvern venom, and strike once from Stealth before vaulting rooftops.",
    frLoreDeep: "Un assassin de guilde ne livre jamais de duel loyal : il observe sa cible (Marque de Mort), enduit ses lames de venin de wyverne et frappe depuis l'ombre.",
    enTactics: "Starts Hidden/Stealth +20, opens with Mark for Death (+2 attack, 4d6 Sneak Attack!), then tumbles away using Speed 30 ft + Acrobatics +18.",
    frTactics: "Démarre Caché (Discrétion +20), déclenche l'embuscade avec venin de wyverne et +2d6 (4d6 si Marque) puis fuit par les toits.",
    enTurnExample: "Turn 1: [1] Create a Diversion / Sneak → [1] +1 Striking Shortsword (+20, +poison) → [1] Stride 30 ft behind cover.",
    frTurnExample: "Tour 1 : [1] Se glisser (Discrétion +20) → [1] Épée courte +1 Frappe (+20 + poison) → [1] Repli 9 m.",
    enCounterplay: "Weakest save Fortitude (+14)! Use See Invisibility, Grapples, or Faerie Fire so they can't re-hide!",
    frCounterplay: "Vigueur +14 ! Empêchez-le de se cacher (Lumière féerique / Lutte / Agripper) et soignez vite les poisons.",
    gmHooksEn: {
      intro: "Use Mark for Death ONLY if the assassin genuinely scouted/observed a PC for 1 full minute beforehand!",
      tactics: "Great rooftop ambush or manor infiltration fight where vertical terrain shines.",
      trap: "Don't forget Mark for Death bonus (4d6) applies ONLY on the opening attack against that specific marked PC!",
      loot: "+1 Striking Shortsword / Hand Crossbow, wyvern poison doses, guild contract coin."
    },
    gmHooksFr: {
      intro: "Rencontre idéale sur des toits brumeux ou dans un manoir avec étages et couverts.",
      tactics: "S'il est acculé sans issue ni poison, un assassin professionnel préfère fuir ou négocier plutôt que mourir pour rien.",
      trap: "Marque de Mort demande 1 minute d'observation AVANT le combat : ne l'accorde que si l'embuscade était préparée !",
      loot: "Épée courte +1 Striking, arbalète de poing +1 Striking, doses de poison et contrat signé."
    }
  },
  "hellknight-signifer": {
    frName: "Signifer Chevalier Infernal",
    threatRole: "Controller",
    weakestSave: "Reflex",
    accent: "#b45309",
    motif: "mask-caster",
    frLore: "Officier lanceur de sorts en armure complète portant un masque sans yeux paralysant ses ennemis derrière un Mur de Feu.",
    enLoreDeep: "Signifers embody merciless, unblinking law. Their eyeless bronze masks see cleanly through deception while their Rank 4 divine magic traps foes behind walls of flame.",
    frLoreDeep: "Mage de bataille en armure de plates (CA 27) et masque sans yeux : il coupe la retraite par un Mur de Feu et paralyse du regard.",
    enTactics: "Uses Wall of Fire [3] to herd PCs, blasts with Divine Wrath (7d6!), Dispels enemy buffs, and spends 1st/3rd action on Gaze of the Eyeless Mask [1].",
    frTactics: "Pose un Mur de Feu [3] pour cloisonner la salle, frappe avec Colère Divine / Dissipation de la Magie, et utilise le Regard du Masque [1].",
    enTurnExample: "Turn 1: [3] Wall of Fire. Turn 2: [2] Divine Wrath (7d6) → [1] Gaze of the Eyeless Mask (Will DC 26).",
    frTurnExample: "Tour 1 : [3] Mur de Feu [3]. Tour 2 : [2] Colère Divine [2] → [1] Regard du Masque (Volonté DD 26).",
    enCounterplay: "Low Reflex (+13) and slow 20-ft armor Speed! Force Reflex saves (Fireball, Trip) and avoid clustering inside gaze/flame zones.",
    frCounterplay: "Réflexes +13 et Vitesse 6 m ! Ciblez les Réflexes (Boule de feu, Croc-en-jambe) et dispersez-vous.",
    gmHooksEn: {
      intro: "Their eerie eyeless mask creates instant atmosphere during an interrogation or fortress breach.",
      tactics: "High AC 27 means spellcasters targeting Reflex are the fastest way to crack this boss.",
      trap: "Remember Gaze of the Eyeless Mask has the Visual trait—Blinded or averted-gaze targets interact with visual rules!",
      loot: "+1 Striking Mace, Signifer's Eyeless Mask (unique trophy!), Rank 4 Divine scrolls."
    },
    gmHooksFr: {
      intro: "Son masque sans yeux impose tout de suite un malaise glaçant dès le dialogue d'ouverture.",
      tactics: "Avec CA 27, il résiste très bien aux coups d'épée mais cède face aux sorts de Réflexes.",
      trap: "Regard du Masque porte le trait Visuel et Mental (inefficace si aveuglé ou sans esprit).",
      loot: "Masse +1 Striking, Masque de Signifer (objet signature !), parchemins divins rang 4."
    }
  },
  warlord: {
    frName: "Seigneur de Guerre Tyran",
    threatRole: "Boss",
    weakestSave: "Reflex",
    accent: "#eab308",
    motif: "warlord-crown",
    frLore: "Conquérant cuirassé (CA 35 bouclier levé) disposant de 2 réactions distinctes et ralliant toute sa garnison par un Cri de Ralliement.",
    enLoreDeep: "Hardened veterans of bloody sieges, warlords turn every skirmish into a coordinated battalion strike—rallying troops with 15 temp HP and +1 attacks while locking down duels with twin reactions.",
    frLoreDeep: "Vétéran de cent batailles qui transforme une poignée de soldats en machine de guerre grâce au Cri de Ralliement et à ses deux réactions par tour.",
    enTactics: "Round 1 fires Rallying Cry [2] (+1 atk/dmg + 15 temp HP to all allies in 60 ft!), then closes with +2 Striking Bastard Sword & keeps both Reactive Strike [R] and Shield Block [R].",
    frTactics: "Tour 1 : Cri de Ralliement [2] (+1 attaque/dégâts + 15 PV temp. à tous ses alliés dans 18 m !), puis tient le choc au centre avec ses 2 réactions.",
    enTurnExample: "Turn 1: [2] Rallying Cry (60-ft buff!) → [1] Raise a Shield (AC 35!). Turn 2: [1] Stride → [1] Bastard Sword (+26) → [1] Raise Shield.",
    frTurnExample: "Tour 1 : [2] Cri de Ralliement [2] → [1] Lever le Bouclier (CA 35). Tour 2 : [1] Avancer → [1] Épée bâtarde (+26) → [1] Lever Bouclier.",
    enCounterplay: "Eliminate or crowd-control his lieutenants first so Rallying Cry loses value, and target Reflex/Will (+21) over towering AC 35.",
    frCounterplay: "Neutralisez ses lieutenants et tireurs en premier, puis attaquez ses sauvegardes Réflexes/Volonté (+21) plutôt que son énorme CA 35.",
    gmHooksEn: {
      intro: "Always place him with 3–4 lower-level soldiers or archers so Rallying Cry shines dramatically.",
      tactics: "Swap smoothly to his +1 Striking Composite Longbow if flying heroes try to kite him!",
      trap: "His two reactions are specific: one Reactive Strike and one Shield Block—not two of the same!",
      loot: "+2 Striking Bastard Sword, +1 Striking Composite Longbow, Warlord plate & Fortress banner."
    },
    gmHooksFr: {
      intro: "Ne le mets jamais seul : 3–4 soldats autour de lui transforment son Cri de Ralliement en moment épique !",
      tactics: "S'il subit trop d'attaques à distance, sors son Arc Long Composite +1 Striking.",
      trap: "Attention : ses 2 réactions sont dédiées (une Frappe Réactive + un Blocage au Bouclier).",
      loot: "Épée bâtarde +2 Striking, Arc long composite +1 Striking, trésor de forteresse."
    }
  },
  "skeleton-guard": {
    frName: "Garde Squelette",
    threatRole: "Minion",
    weakestSave: "Fortitude",
    accent: "#a855f7",
    motif: "skeleton",
    frLore: "Ossements blanchis réanimés par nécromancie pour monter une garde éternelle. Seulement 4 PV, mais Résistance 5 contre lames, flèches et feu !",
    enLoreDeep: "PF2e's quintessential Session 1 puzzle-monster: mindless guards standing eternal watch in dusty crypts, practically shrugging off rapiers and longbows until shattered by a club or warhammer.",
    frLoreDeep: "Le monstre-énigme idéal de la Session 1 : presque immunisé aux rapières et flèches (Résistance 5) malgré ses 4 PV, mais pulvérisé en un seul coup de masse ou de gourdin !",
    enTactics: "Swarms hallways in packs of 4–6 (10 XP each!), opening with Shortbow volleys before engaging with Scimitars (+6, Sweep).",
    frTactics: "Attaque en meute de 4 à 6 (10 XP l'unité !), tirant à l'arc court avant d'avancer au cimeterre (Sweep).",
    enTurnExample: "Turn 1: [1] Stride to flank → [1] Scimitar (+6) → [1] Scimitar (+1, Sweep makes 2nd swing +2 vs another target!).",
    frTurnExample: "Tour 1 : [1] Avancer en tenaille → [1] Cimeterre (+6) → [1] 2e Cimeterre sur cible voisine.",
    enCounterplay: "Switch to Bludgeoning (maces, staves, unarmed fists, warhammers) or Vitality spells—anything dealing 4 bludgeoning shatters it instantly!",
    frCounterplay: "Passez aux dégâts Contondants (masse, bâton, poings, marteau de guerre) ou Vitalité (Vitality) : 4 points suffisent à l'exploser !",
    gmHooksEn: {
      intro: "Use 4 Skeleton Guards in Session 1 to playfully teach Recall Knowledge (Religion) and swapping damage types.",
      tactics: "When players keep slashing with longswords for 1–2 damage, hint: 'Your blade scratches uselessly off hard bone—roll Religion?'",
      trap: "Mindless trait means Demoralize, Fear, Bon Mot, and Illusion (mental) spells do NOTHING against them!",
      loot: "Ancient bronze coins, rusty scimitars, dusty dungeon key."
    },
    gmHooksFr: {
      intro: "Utilise 4 Gardes Squelettes dès la Session 1 pour enseigner le changement d'arme (contondant vs tranchant) et Recall Knowledge !",
      tactics: "Si les joueurs s'acharnent à l'épée, suggère un test de Religion : ils adoreront comprendre l'astuce du marteau.",
      trap: "Le trait Sans-Esprit (Mindless) les rend immunisés à Démoraliser, Peur, Bon Mot et sorts mentaux !",
      loot: "Vieilles pièces antiques, cimeterres rouillés, clé d'un coffre de crypte."
    }
  },
  "zombie-shambler": {
    frName: "Zombie Traînant",
    threatRole: "Minion",
    weakestSave: "Reflex",
    accent: "#22c55e",
    motif: "zombie",
    frLore: "Cadavre putréfié perpétuellement Ralenti 1 (2 actions/tour seulement), CA basse (12) mais 20 PV tenaces et poigne de Mâchoires mortelle.",
    enLoreDeep: "Mechanical opposite of skeletons: sluggish and laughably easy to critically hit (AC 12, Weakness Slashing 5), yet absorbing tons of punishment while grabbing survivors in tight corridors.",
    frLoreDeep: "L'exact opposé du squelette : facile à toucher et critiquer (CA 12, faiblesse Tranchant 5), lent (2 actions/tour), mais doté de 20 PV et d'une morsure après Étreinte.",
    enTactics: "Spend [1] to shamble forward and [1] to Fist (+7, Grab!). Next turn, bites the Grabbed victim with Jaws (1d8+3).",
    frTactics: "Avec 2 actions/tour (Slowed 1) : [1] Avancer + [1] Poing (+7 + Étreinte/Grab). Tour suivant : Mâchoires sur la proie agrippée !",
    enTurnExample: "Turn 1: [1] Stride (25 ft) → [1] Fist (+7, includes Grab!). (Only 2 actions total due to Slowed 1!)",
    frTurnExample: "Tour 1 : [1] Avancer (7,5 m) → [1] Poing (+7 + Grab). (Seulement 2 actions par tour à cause de Slowed 1 !)",
    enCounterplay: "Slashing weapons & Vitality cantrips shred them rapidly thanks to Weakness 5 + easy Crits on AC 12!",
    frCounterplay: "Épées Tranchantes et sorts de Vitalité infligent +5 dégâts bonus sur presque chaque critique (CA 12) !",
    gmHooksEn: {
      intro: "Send a shambling horde of 5–6 through a foggy graveyard to let fighters enjoy scoring massive critical hits!",
      tactics: "Great contrast in the same dungeon room as Skeleton Guards (Slashing beats Zombies; Bludgeoning beats Skeletons!).",
      trap: "Never give a Zombie 3 actions unless hastened—Permanently Slowed 1 means ONLY 2 actions every turn!",
      loot: "Torn villager trinkets, plague ledger clues."
    },
    gmHooksFr: {
      intro: "Fais-en surgir 5–6 d'une fosse boueuse : tes joueurs vont adorer enchaîner les coups critiques sur leur CA 12 !",
      tactics: "Mets-en 2 avec 2 Squelettes dans la même crypte pour un puzzle tactique brillant (tranchant vs contondant).",
      trap: "N'oublie jamais : un zombie est Ralentit en permanence (2 actions par tour uniquement, jamais 3).",
      loot: "Médaillon familial d'un villageois disparu (indice d'enquête)."
    }
  },
  ghoul: {
    frName: "Goule",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#7e22ce",
    motif: "ghoul",
    frLore: "Mort-vivant intelligent et véloce (9 m) chassant en embuscade, capable de Paralyser ses proies et de se soigner en dévorant les morts.",
    enLoreDeep: "Unlike mindless undead, ghouls whisper in Necril, climb mausoleum rafters, and coordinate paralyzing ambushes—making low-level crypt crawls genuinely tense.",
    frLoreDeep: "Contrairement aux zombies, la goule est rusée, très rapide (9 m) et coordonne ses attaques pour paralyser la première ligne au toucher.",
    enTactics: "Sprints 30 ft to flank, unleashes Jaws + Agile Claw (both threaten Ghoul Paralysis Fort DC 15!), and feeds on any fallen corpse via Consume Flesh [1].",
    frTactics: "Sprinte de 9 m pour prendre en tenaille, frappe Mâchoires + Griffe (Paralysie Vig DD 15 !), et grignote les corps pour se soigner.",
    enTurnExample: "Turn 1: [1] Stride 30 ft into flank → [1] Jaws (+9, Paralysis) → [1] Agile Claw (+5, Paralysis).",
    frTurnExample: "Tour 1 : [1] Avancer (9 m) → [1] Mâchoires (+9, Paralysie) → [1] Griffe agile (+5, Paralysie).",
    enCounterplay: "Elves are immune to Ghoul Paralysis! Target Fortitude (+4) and use Vitality damage (weakness 3).",
    frCounterplay: "Les Elfes sont immunisés à la Paralysie des goules ! Ciblez Vigueur (+4) et la Vitalité (faiblesse 3).",
    gmHooksEn: {
      intro: "Have them whisper eerie Necril riddles from dark sewer grates before pouncing.",
      tactics: "Even if a ghoul drops 1 PC, dragging a paralyzed victim backward is terrifyingly thematic!",
      trap: "Ghoul Paralysis has the Incapacitation trait—higher-level heroes (Lv 3+) upgrade their save by 1 step against this Lv 1 creature!",
      loot: "Grave-robbed rings, Necril prayer tablets, 10–15 gp."
    },
    gmHooksFr: {
      intro: "Fais-les chuchoter en Nécril depuis l'ombre d'un ossuaire avant le saut.",
      tactics: "Une meute de 4 goules face à un groupe Niv. 3 met beaucoup de pression sur les sauvegardes.",
      trap: "Attention : la Paralysie a le trait Incapacitation (un PJ Niveau 3+ améliore d'un cran sa réussite face à cette goule Niv. 1) !",
      loot: "Bagues pillées dans les tombes, tablette nécril, 15 po."
    }
  },
  "shadow-hound": {
    frName: "Molosse d'Ombre",
    threatRole: "Skirmisher",
    weakestSave: "Will",
    accent: "#6366f1",
    motif: "shadow-beast",
    frLore: "Prédateur nocturne de 12 m de Vitesse qui devient Dissimulé dans la pénombre, hurle la Terreur (Bay) et met À Terre (Knockdown) sur morsure.",
    enLoreDeep: "Sleek hounds sculpted from Netherworld twilight whose fur drinks torchlight. In dim rooms they force DC 5 miss checks; in bright light they yelp and burn.",
    frLoreDeep: "Chien spectral né du Plan des Ombres : invisible presque sans torche (Concealed DD 5), il renverse sa proie au sol après morsure, mais brûle en lumière vive !",
    enTactics: "Slinks in darkness (Concealed!), opens with Bay [1] (30-ft Fear DC 19), charges with 40 ft Speed to bite Jaws (+12) → auto Knockdown [1]!",
    frTactics: "Reste en pénombre (Dissimulé DD 5), aboie [1] (Peur en zone 9 m), fonce à 12 m avec Mâchoires (+12) → Renversement automatique [1] !",
    enTurnExample: "Turn 1: [1] Bay (Will DC 19 Fear aura) → [1] Stride 40 ft → [1] Jaws (+12, auto Knockdown next turn/if reaction? Note Knockdown costs [1]!).",
    frTurnExample: "Tour 1 : [1] Aboiement [1] (Volonté DD 19 → Effrayé 1) → [1] Charger 12 m → [1] Mâchoires (+12).",
    enCounterplay: "Cast Light / Continual Flame / torchlight! Bright light strips Shadow Blend AND triggers Light Weakness 5 on its 45 HP!",
    frCounterplay: "Allumez des torches ou le cantrip Lumière ! La lumière vive supprime son camouflage ET active sa Faiblesse Lumière 5 !",
    gmHooksEn: {
      intro: "Snuffs out campfire embers before circling the party in dim twilight—rewarding the wizard's Light cantrip immediately!",
      tactics: "Remember Knockdown costs an explicit [1] action right after a successful Jaws hit (no Athletics roll needed!).",
      trap: "Don't forget Light Weakness 5 triggers whenever bright magical light hits it cleanly per ability rules/damage sources.",
      loot: "Shadow-pelt trophy, dark cult collar."
    },
    gmHooksFr: {
      intro: "Rencontre nocturne fantastique qui récompense directement le cantrip Lumière ou les torches !",
      tactics: "N'oublie pas que Knockdown coûte 1 action [1] après un coup de Mâchoires réussi (sans jet d'Athlétisme).",
      trap: "En pénombre, toute attaque contre le molosse nécessite le test nu DD 5 (Concealed) avant le jet d'attaque.",
      loot: "Fourrure d'ombre (artisanat), collier à runes de traqueur."
    }
  },
  wight: {
    frName: "Nécrophage (Wight)",
    threatRole: "Boss",
    weakestSave: "Reflex",
    accent: "#7e22ce",
    motif: "wight-knight",
    frLore: "Guerrier mort-vivant haineux dont chaque coup de lame inflige Épuisé 1 (Drain Life, réduit les PV max !) tout en lui rendant des PV temporaires.",
    enLoreDeep: "Fallen captains animated by bitter unbroken oaths, wights march out of barrows in tarnished mail—draining hero vitality with every swing while ignoring standard mindless tricks.",
    frLoreDeep: "Ancien guerrier animé par une haine tenace : intelligent, résistant (50 PV) et redoutable car son Drain de Vie réduit les PV maximums de vos héros !",
    enTactics: "Advances relentlessly into melee to swing Longsword (+12) + Agile Claw (+8) for twin Drain Life Fort DC 19 triggers and 5 temp HP refills.",
    frTactics: "S'avance au contact pour frapper à l'Épée Longue (+12) puis Griffe agile (+8) : chaque blessure menace d'infliger Drained 1 (Vig DD 19) et lui offre 5 PV temp.",
    enTurnExample: "Turn 1: [1] Stride 25 ft → [1] Longsword (+12, Drain Life) → [1] Agile Claw (+8, Drain Life).",
    frTurnExample: "Tour 1 : [1] Avancer → [1] Épée longue (+12, Drain de Vie) → [1] Griffe (+8).",
    enCounterplay: "Target weak Reflex (+7) with Trip or Reflex spells, and hit hard with Vitality (weakness 5)!",
    frCounterplay: "Visez ses Réflexes faibles (+7) avec Croc-en-jambe / sorts de zone et frappez à la Vitalité (faiblesse 5) !",
    gmHooksEn: {
      intro: "2 Wights (60 XP) or 1 Wight commanding 3 Skeletons (60 XP) makes an iconic Lv 3 dungeon finale.",
      tactics: "Make sure players track Drained X (reduces current & max HP by Level × X until full night's rest!).",
      trap: "Remember: Temporary HP from Drain Life does NOT stack—it refreshes back up to 5!",
      loot: "Ancient barrow longsword (potential +1 potency clue!), signet crest."
    },
    gmHooksFr: {
      intro: "1 Nécrophage + 3 Squelettes font un combat de fin de crypte parfait pour un groupe Niveau 3.",
      tactics: "Rappelle bien la règle de Drained 1 : perte immédiate de Niveau × 1 PV max et actuels jusqu'à la nuit de repos.",
      trap: "Les 5 PV temporaires gagnés par Drain de Vie ne se cumulent pas (ils se renouvellent à 5).",
      loot: "Épée longue antique de tumulus (piste d'arme +1 !), écusson de famille noble."
    }
  },
  "shadow-spawn": {
    frName: "Rejeton d'Ombre",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#6366f1",
    motif: "specter",
    frLore: "Silhouette incorporelle en 2D traversant les murs, se cachant à la vue de tous en pénombre et résistant massivement aux armes non-magiques.",
    enLoreDeep: "Deadly lesson in the Incorporeal trait: non-magical swords deal 10 less damage to its 40 HP while it steps straight out of stone walls to strike Strength-draining chills.",
    frLoreDeep: "Silhouette glaciale sans épaisseur traversant la pierre : elle divise quasi à zéro les coups d'armes ordinaires (Résistance 10) mais craint Lumière et Vitalité.",
    enTactics: "Slinks in Shadows [1] even while observed in dim light, phases through walls to ambush backliners with Shadow Hand (+14 Void!), then slips back into stone.",
    frTactics: "Traverse les murs, se cache même sous les yeux du groupe en pénombre (Slink [1]), frappe les mages à la Main d'Ombre (+14 Vide) et repasse dans le mur.",
    enTurnExample: "Turn 1: [1] Fly out of stone wall → [1] Shadow Hand (+14, 2d6+3 void) → [1] Slink in Shadows to Hide.",
    frTurnExample: "Tour 1 : [1] Sortir du mur → [1] Main d'Ombre (+14, 2d6+3 Vide) → [1] Se fondre dans l'ombre.",
    enCounterplay: "Use Force Barrage, Vitality damage (Weakness 5), Bright Light (Weakness 5), or Ghost Touch / +1 magic weapons! Target weak Fortitude (+8).",
    frCounterplay: "Sorts de Force (Force Barrage), Vitalité (faiblesse 5), Lumière (faiblesse 5) ou armes magiques ! Ciblez Vigueur (+8).",
    gmHooksEn: {
      intro: "A flickering silhouette detaches itself from a torchlit wall—teaches magic & Ghost Touch value at Lv 3–4!",
      tactics: "Do NOT abuse wall-kiting endlessly without giving Martials Ready [2] trigger openings—keep fights exciting, not frustrating!",
      trap: "Incorporeal gives Immunity to Precision damage (bye Rogue Sneak Attack unless Ghost Touch!) AND Double Resistance 10 vs non-magical physical weapons!",
      loot: "Haunted obsidian shard, Ghost Oil consumable (reward right before or after!)."
    },
    gmHooksFr: {
      intro: "Une silhouette se détache d'un mur : excellente leçon sur le trait Incorporel et l'intérêt de l'Huile de Spectre (Ghost Oil) !",
      tactics: "Fais-le sortir des murs mais laisse des ouvertures aux guerriers (action Préparer / Ready [2]).",
      trap: "Attention : Incorporel immunise aux dégâts de Précision (Attaque Sournoise) sauf si arme Ghost Touch ou règle adaptée, et Résistance 10 aux armes non-magiques !",
      loot: "Huile de Spectre (Ghost Oil) dans un coffre voisin pour récompenser la préparation."
    }
  },
  "vampire-spawn": {
    frName: "Rejeton Vampire",
    threatRole: "Boss",
    weakestSave: "Fortitude",
    accent: "#be123c",
    motif: "vampire-bat",
    frLore: "Prédateur gothique doté de Guérison Rapide 5, escaladant les façades à 7,5 m et boivant le sang de ses victimes Agrippées (Drained 1).",
    enLoreDeep: "Driven by aristocratic hunger and ancient folklore revulsions, vampire spawn stalk mist-slick alleys—healing 5 HP every round unless repelled by presented religious symbols, sunlight, or stakes.",
    frLoreDeep: "Prédateur gothique agile doté de Guérison Rapide 5 et de Révulsions classiques (soleil, eau courante, symbole religieux brandi) qui récompensent le roleplay.",
    enTactics: "Climbs walls above chokepoints, pounces with Claw (+14 + Grab!), then immediately uses Drink Blood [1] to inflict Drained 1 and heal 5 HP.",
    frTactics: "Escalade les murs, bondit avec Griffe (+14 + Étreinte/Grab !) puis enchaîne Boire le Sang [1] (Drained 1 + soin 5 PV) dès le même tour.",
    enTurnExample: "Turn 1: [1] Climb/Stride down → [1] Claw (+14, auto Grab!) → [1] Drink Blood (Drained 1 + heals 5 HP!).",
    frTurnExample: "Tour 1 : [1] Bondir du plafond → [1] Griffe (+14 + Grab) → [1] Boire le Sang [1] (Drained 1 +5 PV).",
    enCounterplay: "Brandish a Religious Symbol [1] to hold it at bay! Use Silver weapons to bypass Physical Resistance 5, and target Fortitude (+9).",
    frCounterplay: "Brandissez un Symbole Religieux [1] pour le bloquer ! Utilisez de l'Argent (Résistance physique 5 sauf argent) et ciblez Vigueur (+9).",
    gmHooksEn: {
      intro: "A fantastic gothic manor boss for Lv 3–4 parties where garlic, mirrors, running water, and holy symbols shine!",
      tactics: "Notice Drink Blood works right after a successful Claw Grab in the same turn—make that dramatic!",
      trap: "Remember: Brandishing a Religious Symbol takes [1] and triggers Vampire Revulsion; PCs don't know every folklore weakness without Recall Knowledge!",
      loot: "Silver-hilted rapier, velvet cloak, master vampire's sealed invitation."
    },
    gmHooksFr: {
      intro: "Boss gothique rêvé pour des PJ Niv. 3–4 où le folklore (ail, miroir, eau courante, symbole sacré) brille à la table !",
      tactics: "Avec Guérison Rapide 5, il pousse le groupe à concentrer ses attaques au lieu de diviser les dégâts.",
      trap: "Une arme en Argent contourne sa Résistance physique 5, et son point faible Vigueur (+9) cède vite face aux poisons/sorts.",
      loot: "Rapière à garde d'argent, manteau noble, lettre cachetée de son maître vampire."
    }
  },
  wraith: {
    frName: "Spectre (Wraith)",
    threatRole: "Skirmisher",
    weakestSave: "Fortitude",
    accent: "#6366f1",
    motif: "specter",
    frLore: "Esprit vengeur doté de Perception de Vie à 18 m à travers les murs, infligeant jusqu'à Drained 3 et immobilisé au soleil.",
    enLoreDeep: "Sensing warm heartbeats through solid dungeon granite from 60 feet away, wraiths drift straight into camps to siphon life down to Drained 3.",
    frLoreDeep: "Détectant les battements de cœur à 18 m à travers la pierre, le spectre traverse les murs de donjon et cumule Drain de Vie jusqu'à Drained 3.",
    enTactics: "Detects party with Lifesense 60 ft through walls, emerges behind healers with Spectral Hand (+17 Void + Drain Life stacks!), then retreats inside stone.",
    frTactics: "Repère les vivants à travers les murs (Lifesense 18 m), jaillit dans le dos des soigneurs (+17 Vide + Drained cumulable) et se rétracte.",
    enTurnExample: "Turn 1: [1] Fly 20 ft out of floor → [1] Spectral Hand (+17, Fort DC 23 vs Drained 1) → [1] Fly 20 ft into stone wall.",
    frTurnExample: "Tour 1 : [1] Jaillir du sol → [1] Main Spectrale (+17, Vig DD 23 Drained 1) → [1] Rentrer dans le mur.",
    enCounterplay: "Lure it into Sunlight (Slowed 1 + cannot attack!), use Force/Vitality magic (weakness 5), Ready [2] actions, and target Fortitude (+11).",
    frCounterplay: "Attirez-le en Lumière du Jour (Ralenti 1 + ne peut plus attaquer !), sortez Force/Vitalité et Préparez [2] vos frappes sur sa sortie du mur.",
    gmHooksEn: {
      intro: "Eerie frost creeps along stone masonry right before the Wraith senses PCs' heartbeats through the wall.",
      tactics: "Encourage Martials to Ready [2] a Strike with the trigger 'When the Wraith emerges from the wall!'.",
      trap: "Sunlight Powerlessness requires true sunlight (not ordinary Light cantrip!).",
      loot: "Haunted ancestral locket, Ghost Touch rune stone."
    },
    gmHooksFr: {
      intro: "Du givre se forme sur la paroi de pierre juste avant que le spectre n'émerge sur le groupe.",
      tactics: "Encourage les joueurs à utiliser Préparer [2] pour le frapper au moment précis où il traverse le mur.",
      trap: "Attention : Impuissance au Soleil nécessite la vraie lumière du soleil (le cantrip Lumière ne suffit pas pour Slowed 1).",
      loot: "Médaillon hanté, pierre runique Ghost Touch."
    }
  },
  dullahan: {
    frName: "Dullahan (Cavalier Sans Tête)",
    threatRole: "Boss",
    weakestSave: "Reflex",
    accent: "#14b8a6",
    motif: "headless-knight",
    frLore: "Présage funeste Fée & Mort-Vivant tenant sa tête enflammée sous le bras, imposant Condamné (Doomed 1) par Appel du Faucheur.",
    enLoreDeep: "Stepping out of misty crossroads bearing its grinning pale-flamed head beneath one arm, a dullahan whispers marked names in Reaping Call—terrifying entire patrols with Doomed curses.",
    frLoreDeep: "Cavalier sans tête à double nature Fée et Mort-Vivant : il terrorise à 6 m et prononce le nom d'une victime pour lui infliger Doomed 1 (Appel du Faucheur) !",
    enTactics: "Locks melee down with 10-ft Whip (Trip/Disarm) + Battle Axe, projects 20-ft Frightful Presence, and speaks names via Reaping Call [2] (4d8 Void + Doomed 1!).",
    frTactics: "Projette sa Présence Terrifiante (6 m), contrôle à 3 m au Fouet (Trip/Disarm) et prononce Appel du Faucheur [2] (4d8 Vide + Doomed 1).",
    enTurnExample: "Turn 1: [2] Reaping Call (60 ft: Fort DC 25 or Doomed 1 + 4d8 Void) → [1] Stride into Frightful Presence range.",
    frTurnExample: "Tour 1 : [2] Appel du Faucheur [2] (18 m : Vig DD 25 → Doomed 1 + 4d8 Vide) → [1] Avancer dans l'aura de Peur.",
    enCounterplay: "Dual Fey + Undead traits mean BOTH Cold Iron AND Vitality trigger Weakness 5! Target Reflex (+14).",
    frCounterplay: "Ses deux traits Fée + Mort-Vivant signifient que Fer Froid ET Vitalité activent sa Faiblesse 5 ! Ciblez Réflexes (+14).",
    gmHooksEn: {
      intro: "Have its lantern-head whisper one PC's true name down a stormy forest road before initiative rolls!",
      tactics: "Doomed 1 lowers maximum Dying threshold (dies at Dying 3)—announce that high stakes clearly!",
      trap: "Remember Blinded immunity makes visual flashbombs useless against its detached head.",
      loot: "Battle Axe +1 Striking trophy, silver-chased saddle, eerie fey-bound map."
    },
    gmHooksFr: {
      intro: "Fais prononcer le nom exact d'un PJ par sa tête coupée dans la brume d'un carrefour nocturne !",
      tactics: "Doomed 1 rapproche la mort réelle (meurt à Dying 3 au lieu de 4) : garde ce pouvoir mémorable mais juste.",
      trap: "Il est immunisé à Aveuglé (Blinded), donc les sorts de lumière aveuglante échouent contre lui.",
      loot: "Hache d'armes +1 Striking, harnais féerique, indice d'un seigneur des Ombres."
    }
  },
  lich: {
    frName: "Liche (Archimage Mort-Vivant)",
    threatRole: "Boss",
    weakestSave: "Fortitude",
    accent: "#a855f7",
    motif: "lich-crown",
    frLore: "Archimage immortel ayant scellé son âme dans une Cage d'Âme (Phylactère), protégé par Mur de Force et sorts arcaniques Rang 6.",
    enLoreDeep: "Masters of arcane eternity who laugh off death itself—even shattering a lich's bones grants only 1d10 days' respite unless heroes hunt down its concealed Soul Cage.",
    frLoreDeep: "Archimage squelettique hors de portée mortelle : s'il tombe sans que sa Cage d'Âme soit détruite, il se reforme en 1d10 jours pour se venger !",
    enTactics: "Never fights fair in open ground: uses Wall of Force [3] and Translocate to kite Martials, drops Chain Lightning / Disintegrate, and freezes flankers with Paralyzing Hand.",
    frTactics: "Pose Mur de Force [3], téléporte avec Translocation, foudroie à Chaîne d'Éclairs / Désintégration et paralyse quiconque parvient au contact.",
    enTurnExample: "Turn 1: [3] Wall of Force (splits frontliner from Lich) + Frightful Presence (60 ft Will DC 29!). Turn 2: [2] Chain Lightning → [1] Translocate.",
    frTurnExample: "Tour 1 : [3] Mur de Force (isole le tank) + Présence Terrifiante (18 m). Tour 2 : [2] Chaîne d'Éclairs → [1] Translocation.",
    enCounterplay: "Bring Magical Bludgeoning weapons (bypasses Physical Resistance 10!), Dispel Magic/Disintegrate vs Wall of Force, and target weakest Fortitude (+20)!",
    frCounterplay: "Armes Contondantes Magiques (contourne Résistance physique 10 !), Désintégration contre Mur de Force et sorts sur Vigueur (+20) !",
    gmHooksEn: {
      intro: "Build an entire dungeon arc around finding hints to its Soul Cage before confronting the Lich itself!",
      tactics: "With 190 HP and Int +7, it immediately targets the lowest-Fortitude or lowest-Reflex hero first.",
      trap: "Avoid Fire/Cold/Electricity relying exclusively on Lightning against it—it resists Cold 10 & Electricity 10 AND ignores non-magical bludgeoning!",
      loot: "Arcane Archmage Spellbook, Staff/Wand, clue or key leading directly to its hidden Soul Cage!"
    },
    gmHooksFr: {
      intro: "Construis tout un donjon autour de la recherche de sa Cage d'Âme pour donner un vrai but à l'affrontement !",
      tactics: "Avec +7 Int, la Liche analyse le groupe dès le Tour 1 et isole le guerrier par Mur de Force.",
      trap: "Attention : sa Résistance 10 au physique s'applique à TOUT sauf le Contondant Magique (warhammer +1, fléau +1, poings magiques) !",
      loot: "Grimoire d'Archimage, Bâton supérieur, et indices menant à la Cage d'Âme."
    }
  },
  cassisian: {
    frName: "Cassisien (Ange Messager)",
    threatRole: "Support",
    weakestSave: "Fortitude",
    accent: "#38bdf8",
    motif: "angel-helm",
    frLore: "Petit ange apparaissant comme un heaume ailé d'or et d'argent doté d'une mémoire parfaite, de Soin (Heal) et de Métamorphose en colombe.",
    enLoreDeep: "The humblest choir of Heaven's host, cassisians guide lost pilgrims as gleaming winged helms—reciting forgotten oaths word-for-word and healing wounds with bright grace.",
    frLoreDeep: "Le plus humble des anges : un petit heaume ailé rutilant servant de messager divin, capable de réciter n'importe quel serment et de lancer Soin / Bénédiction.",
    enTactics: "Mostly non-hostile celestial scout/ally: buffs allies with Bless [2], heals with innate 1st-rank Heal, and darts at 40 ft fly speed.",
    frTactics: "Sert surtout d'allié ou d'éclaireur céleste : lance Bénédiction, Soin (1d8+8) ou guide en vol à 12 m sous forme de colombe.",
    enTurnExample: "Turn 1: [2] Cast Heal (1d8+8 to ally) → [1] Fly 40 ft behind pillar.",
    frTurnExample: "Tour 1 : [2] Soin [2] (1d8+8 sur un blessé) → [1] Voler 12 m à l'abri.",
    enCounterplay: "If fought (for example under mind control or test): weak Fortitude (+6) & Unholy damage (weakness 3).",
    frCounterplay: "Si combattu (épreuve ou contrôle) : Vigueur faible (+6) et dégâts Impies (faiblesse 3).",
    gmHooksEn: {
      intro: "Appears perched on a ruined statue holding an urgent divine prophecy meant for a Cleric or Champion!",
      tactics: "Great NPC mascot/courier that rewards honorable PCs with Bless or Perfect Memory clues.",
      trap: "Note it starts as a Small creature/helm—Change Shape lets it disguise as a harmless dove or puppy.",
      loot: "Ancient sacred message scroll (rarely looted violently—rewarded freely for aid!)."
    },
    gmHooksFr: {
      intro: "Apparaît posé sur une statue en ruine pour délivrer une prophétie oubliée au Clerc ou Champion !",
      tactics: "Excellent compagnon de quête temporaire (ne vole pas la vedette au groupe).",
      trap: "Mémoire Parfaite lui permet de rejouer mot pour mot un vieux dialogue clé entendu des siècles plus tôt !",
      loot: "Donne volontiers sa bénédiction ou un parchemin sacré si les PJ aident son sanctuaire."
    }
  },
  "lantern-archon": {
    frName: "Archonte Lanterne",
    threatRole: "Support",
    weakestSave: "Fortitude",
    accent: "#fbbf24",
    motif: "angel-orb",
    frLore: "Sphère de lumière dorée rayonnante projetant une Aura de Menace (-1 toucher/CA aux ennemis tant qu'ils ne la blessent pas) et des Rayons de Lumière.",
    enLoreDeep: "Hovering orbs of living golden justice from Heaven's gates, lantern archons illuminate dark illusions and project an unnerving Aura of Menace against wicked intruders.",
    frLoreDeep: "Sphère rayonnante de justice céleste qui dissipe l'obscurité, révèle l'invisibilité et impose -1 attaque/CA par son Aura de Menace.",
    enTactics: "Hovers 15–20 ft up inside its 20-ft Aura of Menace while firing twin 60-ft Light Rays (+9, 1d6 fire + 1d4 spirit).",
    frTactics: "Flotte hors de mêlée tout en gardant les ennemis dans son Aura de Menace (6 m) et tire des Rayons de Lumière à 18 m.",
    enTurnExample: "Turn 1: [1] Fly into 20-ft Aura range → [1] Light Ray (+9, 60 ft) → [1] Light Ray (+4).",
    frTurnExample: "Tour 1 : [1] Voler à 6 m → [1] Rayon de Lumière (+9) → [1] 2e Rayon (+4).",
    enCounterplay: "Once you hit and damage it once, its Aura of Menace ends against you! Target Fortitude (+6) or Unholy (weakness 3).",
    frCounterplay: "Dès qu'un PJ réussit à la blesser une fois, son Aura de Menace cesse contre lui ! Visez Vigueur (+6).",
    gmHooksEn: {
      intro: "Use as temple sentinels testing intruders—they cease firing immediately if heroes show holy credentials or prove noble intent.",
      tactics: "Great contrast with Will-o'-Wisps (look similar in a misty swamp, totally opposite nature!).",
      trap: "Remember: Aura of Menace penalty applies ONLY until that specific enemy damages the archon!",
      loot: "Glowing everburning torch crystal shard left behind upon banishment/gift."
    },
    gmHooksFr: {
      intro: "Gardien de sanctuaire idéal : il teste les intrus mais cesse le feu si les PJ prouvent leur bonne foi.",
      tactics: "Dans un marais sombre, les joueurs pourraient le confondre avec un feu follet — surprise garantie !",
      trap: "L'Aura de Menace (-1) ne fonctionne que jusqu'à ce que l'ennemi blesse l'Archonte une première fois.",
      loot: "Éclat de flamme éternelle offert en signe de gratitude."
    }
  },
  lyrakien: {
    frName: "Lyrakien (Azata Voyageur)",
    threatRole: "Support",
    weakestSave: "Fortitude",
    accent: "#38bdf8",
    motif: "angel-fairy",
    frLore: "Minuscule azata ailé auréolé d'étoiles d'Élysée, inspirant les voyageurs (+1,5 m Vitesse, ignore terrain difficile) et maniant Apaisement (Soothe).",
    enLoreDeep: "Tiny starlit spirits of Elysium who befriend poets, wanderers, and rebels—guiding parties safely past fey snares while playing gentle melodies.",
    frLoreDeep: "Minuscule esprit étoilé d'Élysée qui accompagne artistes et explorateurs, supprime les terrains difficiles autour de lui et soigne par ses chants.",
    enTactics: "Flies alongside allies so everyone stays inside Traveler's Aura (+5 ft Speed, ignores difficult terrain), casting Soothe or Revealing Light.",
    frTactics: "Vole près du groupe pour partager son Aura du Voyageur (+1,5 m Vitesse, ignore terrain difficile naturel) et lance Apaisement / Lumière Révélatrice.",
    enTurnExample: "Turn 1: [2] Cast Soothe (Rank 3 heal) or Revealing Light → [1] Fly 50 ft out of harm's way.",
    frTurnExample: "Tour 1 : [2] Lancer Apaisement / Lumière Révélatrice → [1] Voler 15 m en sécurité.",
    enCounterplay: "Low Fortitude (+6) and Weakness Cold Iron 5 / Unholy 5 if ever opposed.",
    frCounterplay: "Vigueur (+6) et Faiblesse Fer Froid 5 / Impie 5 (si jamais opposé dans un conflit moral).",
    gmHooksEn: {
      intro: "Charming planar quest-giver perched on a tavern sign or ancient shrine asking PCs to rescue an imprisoned dryad or recover stolen music.",
      tactics: "Notice Truespeech lets it converse fluently with any party member regardless of language!",
      trap: "Remember Azatas carry Cold Iron weakness too (Fey-adjacent Chaos/Freedom affinity), unlike Angels!",
      loot: "Gifted star-music scroll, Soothe potion, secret shortcut through difficult terrain."
    },
    gmHooksFr: {
      intro: "Donneur de quête attachant posé sur une borne ancienne : grâce à Langage Universel (Truespeech), il parle à tout le monde.",
      tactics: "Si un groupe part explorer une jungle dense, aider un Lyrakien rend le voyage magiquement fluide.",
      trap: "Contrairement aux Anges et Archontes, les Azatas sont aussi faibles face au Fer Froid (Cold Iron 5) !",
      loot: "Raccourci secret à travers la forêt et fiole de soins offerte."
    }
  },
  "hound-archon": {
    frName: "Archonte Chien",
    threatRole: "Defender",
    weakestSave: "Reflex",
    accent: "#eab308",
    motif: "angel-hound",
    frLore: "Gardien céleste à tête de lévrier maniant l'Épée à deux mains sacrée et disposant de Frappe Vengeresse [R] comme un Champion de la Justice.",
    enLoreDeep: "Heavily muscled sentinels forged on Heaven's mountain crags—acting like literal NPC Justice Champions protecting mortals with Retributive Strikes and keen scent.",
    frLoreDeep: "Paladin céleste à tête de lévrier doté de l'Aura de Menace et de la vraie Frappe Vengeresse [R] du Champion pour protéger les faibles.",
    enTactics: "Stands beside vulnerable NPCs/allies to project Aura of Menace (20 ft) + Retributive Strike [R], cleaving unholy aggressors with Greatsword (+14, +1d4 spirit).",
    frTactics: "Protège ses alliés à portée d'Aura de Menace (6 m) et déclenche Frappe Vengeresse [R] dès qu'un allié subit des dégâts !",
    enTurnExample: "Turn 1: [1] Stride 35 ft → [1] Greatsword (+14, 1d12+4 + 1d4 spirit) → [1] Intimidate or Guard stance.",
    frTurnExample: "Tour 1 : [1] Avancer (10,5 m) → [1] Épée à deux mains (+14) → [1] Intimider / garder [R] prêt.",
    enCounterplay: "Low Reflex (+10) & Will (+10) compared to high Fortitude (+13). Attack the Hound Archon itself to drop its Aura of Menace.",
    frCounterplay: "Réflexes/Volonté (+10) plus bas que Vigueur (+13). Frappez l'Archonte directement pour briser son Aura de Menace.",
    gmHooksEn: {
      intro: "Guardian of a sacred bridge or ally Paladin's planar summon during a fiendish siege.",
      tactics: "Great NPC ally at Lv 4—shows players firsthand how fun a Champion's Retributive Strike looks!",
      trap: "Remember Retributive Strike also grants damage reduction to the protected ally!",
      loot: "Blessing of Heaven or consecrated blade oil for virtuous heroes."
    },
    gmHooksFr: {
      intro: "Gardien incorruptible d'un sanctuaire ou allié invoqué lors d'un siège démoniaque.",
      tactics: "Montre parfaitement aux joueurs débutants comment fonctionne la Réaction d'un Champion !",
      trap: "Sa Frappe Vengeresse réduit aussi les dégâts subis par l'allié protégé, pas seulement une contre-attaque.",
      loot: "Bénédiction divine ou huile d'arme consacrée pour des PJ héroïques."
    }
  },
  "choral-angel": {
    frName: "Ange Choral",
    threatRole: "Support",
    weakestSave: "Fortitude",
    accent: "#38bdf8",
    motif: "angel-wings",
    frLore: "Héraut céleste chantant des hymnes protecteurs (+1 Volonté/Peur) et libérant un Cône d'Hymne Perçant (6d6 son/esprit + Étourdissant).",
    enLoreDeep: "Luminous emissaries whose resonant voices fortify faltering armies against terror while shattering demonic phalanxes with 30-ft sonic harmonics.",
    frLoreDeep: "Émissaire chantant des sphères célestes : son aura protège de la terreur (+1) et son Hymne Perçant étourdit en cône de 9 m.",
    enTactics: "Hovers 30 ft behind friendly frontlines projecting Harmonizing Aura (+1 vs mental/fear) and fires Piercing Hymn [2] (6d6 sonic/spirit cone + Stunned 1!).",
    frTactics: "Soutient ses alliés via son Aura Harmonisante (+1 vs mental/peur) et décoche un cône d'Hymne Perçant [2] (6d6 son/esprit + Stunned 1).",
    enTurnExample: "Turn 1: [2] Piercing Hymn (30-ft cone Fort DC 24) → [1] Fly 30 ft backward.",
    frTurnExample: "Tour 1 : [2] Hymne Perçant [2] (cône 9 m Vig DD 24) → [1] Reculer en vol (9 m).",
    enCounterplay: "Low Fortitude (+13) vs towering Will (+17)! Avoid Sonic damage (Resistance 10) and use Unholy strikes.",
    frCounterplay: "Vigueur (+13) bien plus basse que Volonté (+17) ! Évitez le Son (Résistance 10).",
    gmHooksEn: {
      intro: "Arrives singing softly over a ravaged battlefield, rallying routed militia before dark fiends attack.",
      tactics: "Notice Sonic + Spirit damage ignores physical resistances on Devils and Ghosts alike!",
      trap: "Piercing Hymn hits a 30-ft CONE—position carefully so allied NPCs aren't caught unless intended!",
      loot: "Celestial tuning chime (+item bonus to Performance!) gifted for honorable deeds."
    },
    gmHooksFr: {
      intro: "Surgit en chantant sur un champ de bataille pour rallier une milice brisée.",
      tactics: "Ses dégâts de Son + Esprit percent presque toutes les résistances des démons et spectres.",
      trap: "Hymne Perçant touche tout le monde dans le cône de 9 m : vise bien le placement !",
      loot: "Diapason céleste (bonus d'objet en Représentation) offert aux alliés dignes."
    }
  },
  bralani: {
    frName: "Bralani (Azata des Tempêtes)",
    threatRole: "Striker",
    weakestSave: "Fortitude",
    accent: "#0ea5e9",
    motif: "angel-storm",
    frLore: "Guerrier céleste de la liberté et de l'orage maniant +1 Cimeterre et +1 Arc Long Composite, capable de se changer en Tourbillon [2].",
    enLoreDeep: "Wild, silver-haired champions of wind and lightning roaming mountain passes—equally terrifying sniping from 100 ft aloft or crashing straight into tyranny in Whirlwind Form.",
    frLoreDeep: "Champion fougueux des cimes orageuses, aussi meurtrier à l'arc long depuis les nuages qu'au cimeterre ou transformé en tornade [2] !",
    enTactics: "Alternates between airborne +1 Composite Longbow volleys (Fly 60 ft!) and sweeping through clustered enemies using Whirlwind Form [2] (Reflex DC 24).",
    frTactics: "Alterne tirs aériens à l'Arc long +1 depuis 18 m de vol et charges dévastatrices en Forme de Tourbillon [2] (Réflexes DD 24).",
    enTurnExample: "Turn 1: [2] Whirlwind Form (moves through foes, shoves & batters) → [1] Fly 60 ft up out of melee reach.",
    frTurnExample: "Tour 1 : [2] Forme de Tourbillon [2] (bouscule le groupe) → [1] Remonter en vol à 18 m.",
    enCounterplay: "Target Fortitude (+13), never Electricity (Immune!), and bring Cold Iron (Weakness 10!) or Unholy.",
    frCounterplay: "Vigueur (+13), jamais d'Électricité (Immunisé !) : Fer Froid inflige Faiblesse 10 !",
    gmHooksEn: {
      intro: "Great planar ally or storm-temple guardian challenging arrogant heroes who bully locals.",
      tactics: "Fly 60 ft speed makes it an iconic dynamic aerial combatant.",
      trap: "Remember Azatas carry Cold Iron Weakness 10 even at Level 6!",
      loot: "+1 Composite Longbow / +1 Scimitar or storm feather token."
    },
    gmHooksFr: {
      intro: "Allié fougueux ou gardien d'un temple des tempêtes confrontant des héros trop autoritaires.",
      tactics: "Vitesse de vol 18 m : idéal pour montrer comment gérer la verticalité en combat.",
      trap: "N'oublie pas la Faiblesse Fer Froid 10 typique des Azatas.",
      loot: "Cimeterre +1 ou Arc long composite +1 / talisman de plume d'orage."
    }
  },
  "monadic-deva": {
    frName: "Deva Monadique",
    threatRole: "Defender",
    weakestSave: "Reflex",
    accent: "#f59e0b",
    motif: "angel-mace",
    frLore: "Ange gardien des Plans Élémentaires protégeant tous ses alliés (Résistance 10 feu/froid/acide/foudre) et lançant Dissipation de la Magie à volonté.",
    enLoreDeep: "Bronze-skinned planar sentinels guarding elemental crossroads, cloaking allies in Resistance 10 to all four elements while effortlessly unweaving curses and hostile spells at will.",
    frLoreDeep: "Sentinelle de bronze veillant sur les carrefours élémentaires : protège tout le groupe contre les éléments (Résistance 10) et dissipe la magie à volonté.",
    enTactics: "Maintains 20-ft Elemental Protection Aura over allies, strips enemy buffs with at-will Dispel Magic [2], and punishes foes with +1 Striking Heavy Mace (+23, Shove).",
    frTactics: "Protège ses alliés par son Aura Élémentaire (Résistance 10), dissipe les sorts adverses à volonté et repousse à la Masse Lourde +1 Striking.",
    enTurnExample: "Turn 1: [2] At-will Dispel Magic (strips enemy Haste/Wall) → [1] Heavy Mace (+23, Shove).",
    frTurnExample: "Tour 1 : [2] Dissipation de la Magie à volonté → [1] Masse Lourde (+23, 2d10+12 + 2d6 esprit).",
    enCounterplay: "Low Reflex (+17) & Force/Sonic spells bypass its 4 elemental resistances (acid, cold, fire, electricity).",
    frCounterplay: "Réflexes (+17) et dégâts de Force/Son contournent ses 4 résistances élémentaires !",
    gmHooksEn: {
      intro: "Ideal high-mid-level guardian watching over an unstable elemental rift or sealed genie prison.",
      tactics: "At-will Dispel Magic teaches casters the thrill of magical counter-duels.",
      trap: "Remember its aura grants Resistance 10 to Acid/Cold/Fire/Electricity to ALLIES inside 20 ft too!",
      loot: "+1 Striking Heavy Mace, planar compass, elemental-warded cloak."
    },
    gmHooksFr: {
      intro: "Gardien épique d'une faille élémentaire instable ou d'une prison d'effrit.",
      tactics: "Dissipation de la Magie à volonté force les lanceurs ennemis à diversifier leurs menaces.",
      trap: "Son aura protège aussi ses alliés dans un rayon de 6 m (Résistance 10 aux 4 éléments).",
      loot: "Masse Lourde +1 Striking, boussole planaire, cape de résistance élémentaire."
    }
  },
  "astral-deva": {
    frName: "Deva Astral",
    threatRole: "Striker",
    weakestSave: "Reflex",
    accent: "#eab308",
    motif: "angel-wings",
    frLore: "Émissaire céleste aux ailes d'or armé d'un Marteau de Guerre +2 Striking pouvant Étourdir sur frappe (Stunning Strike) et bloquant les forces Impies.",
    enLoreDeep: "Golden-winged troubleshooters dispatched into the Astral Sea to rescue stranded souls and crush rising fiendish generals with hammer blows that stun mighty demons.",
    frLoreDeep: "Émissaire céleste d'élite traversant la Mer Astrale pour sauver les âmes perdues et assommer les généraux démoniaques de coups de marteau étourdissants.",
    enTactics: "Flies 60 ft straight into enemy champions, delivers Stunning Strike [2] (+29 Warhammer + Fort DC 34 Stunned!), and projects +2 status AC/saves vs Unholy.",
    frTactics: "Vole à 18 m au contact du chef ennemi, déclenche Frappe Étourdissante [2] (Marteau +29 + Vig DD 34 Stunned 1/3 !) et protège ses alliés contre l'Impie.",
    enTurnExample: "Turn 1: [1] Fly 60 ft → [2] Stunning Strike (+29 Warhammer, Fort DC 34 vs Stunned 1/3).",
    frTurnExample: "Tour 1 : [1] Voler 18 m → [2] Frappe Étourdissante [2] (Marteau +29 + Vig DD 34).",
    enCounterplay: "Reflex (+25) & Will (+25) trail its massive Fortitude (+28); Unholy weapons exploit Weakness 15.",
    frCounterplay: "Réflexes/Volonté (+25) sous sa Vigueur (+28) ; dégâts Impies activent Faiblesse 15.",
    gmHooksEn: {
      intro: "Descends in golden radiance during a Lv 12–15 planar crisis as an awe-inspiring ally or stern judge.",
      tactics: "Traveler's Aura (+2 status AC/saves vs Unholy) dramatically empowers parties fighting Fiends!",
      trap: "Stunning Strike takes [2] actions for one supercharged strike—not usable twice in a round unless Quickened appropriately.",
      loot: "+2 Striking Warhammer, Astral navigation scroll."
    },
    gmHooksFr: {
      intro: "Apparaît en plein sauvetage astral comme allié salvateur ou juge céleste inflexible.",
      tactics: "Son Aura du Voyageur (+2 CA et sauvegardes vs Impie) aide énormément contre des armées fiélonnes.",
      trap: "Frappe Étourdissante coûte 2 actions [2] pour une unique attaque surpuissante.",
      loot: "Marteau de guerre +2 Striking, carte de la Mer Astrale."
    }
  },
  planetar: {
    frName: "Planétar (Général Céleste)",
    threatRole: "Boss",
    weakestSave: "Reflex",
    accent: "#10b981",
    motif: "angel-sword",
    frLore: "Général céleste de 2,70 m à peau d'émeraude dont l'Épée à deux mains +2 Striking ignore les résistances Impies, avec Régénération 15 et sorts Rang 8.",
    enLoreDeep: "Emerald-skinned field generals of Heaven's legions wielding colossal greatswords that ignore fiendish resistances while commanding Rank 8 Heal, Regenerate, and Resurrection miracles.",
    frLoreDeep: "Général céleste de 2,70 m dont l'épée coupe à travers toutes les résistances des créatures Impies, doté de Régénération 15 et de sorts divins Rang 8.",
    enTactics: "Cleaves Unholy generals relentlessly (Blade of Justice ignores Unholy resistances!) while regenerating 15 HP/round and dropping Rank 8 Heal / Divine Wrath.",
    frTactics: "Pourfend les démons en ignorant leurs résistances (Lame de Justice), régénère 15 PV/tour et lance Soin / Colère Divine rang 8.",
    enTurnExample: "Turn 1: [2] Divine Wrath (Rank 8) → [1] +2 Striking Greatsword (+32, 3d12+16 + 3d6 spirit).",
    frTurnExample: "Tour 1 : [2] Colère Divine (Rang 8, DD 37) → [1] Épée à deux mains (+32, 3d12+16 + 3d6 esprit).",
    enCounterplay: "Suppress its Regeneration 15 with Unholy damage (weakness 15) and target Reflex (+27).",
    frCounterplay: "Coupez sa Régénération 15 avec des dégâts Impies (faiblesse 15) et visez Réflexes (+27).",
    gmHooksEn: {
      intro: "Appears only in apocalyptic or corrupt-high-level campaigns—makes a breathtaking patron for endgame heroes.",
      tactics: "Blade of Justice guarantees fiends cannot hide behind Resistance 15 Physical!",
      trap: "Remember Regeneration 15 keeps preventing death (Dying drops!) unless deactivated by Unholy damage!",
      loot: "+2 Striking Greatsword, heavenly crusade banner, miracle scroll."
    },
    gmHooksFr: {
      intro: "Réservé aux campagnes épiques : un allié ou juge grandiose lorsque des seigneurs démons menacent un continent.",
      tactics: "Lame de Justice garantit que nul diable ou démon ne réduit ses coups par résistance.",
      trap: "La Régénération 15 empêche la mort tant qu'elle n'est pas coupée par des dégâts Impies.",
      loot: "Épée à deux mains +2 Striking, étendard de croisade céleste."
    }
  },
  solar: {
    frName: "Solar (Parangon Angélique)",
    threatRole: "Boss",
    weakestSave: "Reflex",
    accent: "#eab308",
    motif: "solar-halo",
    frLore: "Parangon céleste de niveau 23 rivalisant avec les demi-dieux : Épée Dansante +3, Arc de Mort, sorts Rang 10 (Miracle) et Aura Solaire aveuglante.",
    enLoreDeep: "The radiant apex of Heaven—twelve-foot beings wreathed in blinding solar light that banishes Rank 9 darkness, heals mortal armies with Rank 10 miracles, and commands self-wielding greatswords.",
    frLoreDeep: "Sommet rayonnant de la hiérarchie céleste (Créature 23) rivalisant avec les demi-dieux : lumière aveuglante, Épée Dansante +3 et sorts Rang 10 (Miracle).",
    enTactics: "Blind unholy armies inside its 60-ft Solar Aura, commands +3 Dancing Greatsword while firing +3 Slaying Arrows at 120 ft, and bends reality with Rank 10 spells.",
    frTactics: "Aveugle l'Impie à 18 m par son Aura Solaire, laisse combattre son Épée Dansante +3 tout en tirant à l'Arc long +3 ou en lançant Miracle / Pluie d'Étoiles.",
    enTurnExample: "Turn 1: [2] Falling Stars (Rank 10) or Miracle → [1] +3 Composite Longbow (+41, 4d8+16 + 4d6 spirit).",
    frTurnExample: "Tour 1 : [2] Chute d'Étoiles (Rang 10, DD 47) → [1] Arc long composite +3 (+41).",
    enCounterplay: "Epic Creature 23: only mythic Lv 20 parties with Unholy artifacts and Reflex/Will targeting stand any chance!",
    frCounterplay: "Créature épique Niveau 23 : seuls des héros Niveau 20 munis d'artefacts Impies peuvent l'affronter !",
    gmHooksEn: {
      intro: "An entire Lv 20 story climax NPC—better used as an awe-inspiring cosmic witness or final test of worthiness.",
      tactics: "Automatically counteracting Rank 9 Darkness inside 60 ft showcases godlike narrative scale.",
      trap: "At Level 23, normal Lv 17–19 heroes will miss almost everything—reserve strictly for Lv 20 legends!",
      loot: "Solar feather artifact, Rank 10 Miracle favor."
    },
    gmHooksFr: {
      intro: "PNJ de sommet épique Niveau 20 : sert de témoin cosmique ou d'épreuve finale légendaire.",
      tactics: "Dissiper automatiquement toute Ténèbres Rang 9 dans 18 m montre immédiatement sa stature quasi-divine.",
      trap: "Niveau 23 : injouable en combat sérieux avant le Niveau 20 !",
      loot: "Plume solaire mythique, grâce de Miracle rang 10."
    }
  }
};

