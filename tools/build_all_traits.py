#!/usr/bin/env python3
"""
Extracts all 561 official Pathfinder 2e traits from the saved Archives of Nethys HTML
in sources/ and merges them with the detailed explanations & examples from data/compendium.js
to generate data/traits_all.js (window.PF2E_DATA.ALL_TRAITS).
"""
import json
import os
import re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AON_HTML = os.path.join(BASE, "sources", "Traits - Archives of Nethys_ Pathfinder 2nd Edition Database.html")
COMPENDIUM_JS = os.path.join(BASE, "data", "compendium.js")
OUT_JS = os.path.join(BASE, "data", "traits_all.js")

# Additional mechanical EN/FR explanations & examples for AoN traits not yet in compendium.js
EXTRA_NOTES = {
    # Weapon & Siege Traits
    "mounted": {
        "desc": "Siege weapon or gear mounted onto a carriage, ship, or fortification rather than carried by hand.",
        "descFr": "Arme de siège montée sur affût, navire ou fortification et non portée en main.",
        "details": "Typically requires Load, Aim, and Launch actions by a crew using Siege Engineering or Thievery/Crafting.",
        "detailsFr": "Exige un équipage pour Charger (Load), Viser (Aim) et Tirer (Launch).",
        "example": "A Heavy Ballista (Mounted siege weapon) requires a crew of 2 to Aim and fire down the battlements.",
        "exampleFr": "Une Baliste lourde (Mounted) mobilise un équipage de 2 servants pour viser et tirer."
    },
    "portable": {
        "desc": "Siege engine or large gear that can be disassembled/carried in bulky pieces and deployed on the field.",
        "descFr": "Engin ou matériel transportable en pièces détachées avant d'être déployé sur le terrain.",
        "details": "Portable siege weapons like light battering rams require fewer crew and can follow an advancing party.",
        "detailsFr": "Permet d'emporter un bélier léger ou dispositif similaire dans un donjon ou assaut.",
        "example": "Two Barbarians haul a Portable Battering Ram across the courtyard to smash the keep gate.",
        "exampleFr": "Deux Barbares transportent un Bélier Portable jusqu'à la porte du donjon."
    },
    "range": {
        "desc": "Indicates the ranged increment of a weapon or spell (attacks take -2 cumulative penalty per extra increment).",
        "descFr": "Indique le facteur de portée d'une arme (malus cumulatif de -2 par tranche de portée supplémentaire).",
        "details": "Weapons list Range increment (up to 6 increments max); Thrown weapons list Thrown X ft.",
        "detailsFr": "Portée maximale jusqu'à 6 tranches ; chaque tranche au-delà de la 1re inflige -2 cumulatif.",
        "example": "Shooting a Shortbow (Range 60 ft) at 110 ft is in the 2nd increment, imposing a -2 range penalty.",
        "exampleFr": "Tirer à 110 ft avec un Arc court (Range 60 ft) impose un malus de -2 (2e tranche)."
    },
    "recovery": {
        "desc": "Thrown weapon designed to return toward the thrower when it misses (e.g., boomerang).",
        "descFr": "Arme de jet conçue pour revenir vers le lanceur en cas de raté (ex. boomerang).",
        "details": "Unlike the Returning magical rune (which returns on hits too), Recovery weapons fly back on a failed Strike.",
        "detailsFr": "À la différence de la rune magique Returning, le retour s'active spécifiquement sur un échec de Frappe.",
        "example": "If your Hunter's Boomerang (Recovery) misses the goblin, it loops cleanly back to your square.",
        "exampleFr": "Si votre Boomerang rate la cible, il revient vers vous grâce au trait Recovery."
    },
    "training": {
        "desc": "Weapon designed specifically for sparring and nonlethal training (e.g., wooden blunted blades).",
        "descFr": "Arme émoussée conçue pour l'entraînement martial et les duels non létaux.",
        "details": "Allows martial learners or monks to drill maneuvers safely without dealing lethal injuries.",
        "detailsFr": "Permet de s'exercer ou capturer des adversaires sans risquer la mort accidentelle.",
        "example": "Academy duelists fence with Training Rapiers to score touches without spilling blood.",
        "exampleFr": "Les duellistes s'affrontent avec des rapières Training sans infliger de blessures mortelles."
    },
    "vehicular": {
        "desc": "Mounted weapon or device built directly into a vehicle's chassis or deck.",
        "descFr": "Armement ou dispositif directement intégré à la structure d'un véhicule.",
        "details": "Operated via Pilot/Drive checks or crew gunner actions while moving with the vehicle.",
        "detailsFr": "Utilisé en combat de véhicules via les actions des pilotes et artilleurs.",
        "example": "A Goblin Junk Sloop fires its Vehicular harpoon gun while ramming a river barge.",
        "exampleFr": "Un navire gobelin tire son harpon Vehicular tout en manœuvrant sur le fleuve."
    },
    "clockwork": {
        "desc": "Powered by wound springs, gears, and escapements; requires periodic winding to keep functioning.",
        "descFr": "Mû par ressorts et engrenages mécaniques ; nécessite d'être remonté régulièrement.",
        "details": "Found on Gunslinger/Inventor contraptions and Clockwork constructs (immune to many biological effects, vulnerable to Electricity or Water).",
        "detailsFr": "Présent sur les créatures et gadgets mécaniques ; nécessite un remontage et réagit parfois à l'électricité.",
        "example": "A Clockwork Spy records conversations for 24 hours before needing a wind-up key.",
        "exampleFr": "Un Espion mécanique (Clockwork) fonctionne pendant son autonomie avant d'être remonté."
    },
    # Armor & Shield Traits
    "adjusted": {
        "desc": "Armor tailored or fitted with movable plates/straps that alter its bulk, noisiness, or coverage.",
        "descFr": "Armure modulable/ajustable dont les plaques ou sangles peuvent être reconfigurées.",
        "details": "Lets heavy-armor wearers adapt equipment slightly out of combat or swap protection modes.",
        "detailsFr": "Permet d'adapter légèrement l'armure selon les besoins d'exploration ou d'infiltration.",
        "example": "Adjustable breastplate straps shift between travel comfort and tighter battlefield protection.",
        "exampleFr": "Des sangles Adjusted permettent d'adapter l'armure entre marche et combat."
    },
    "aquadynamic": {
        "desc": "Streamlined armor designed to reduce drag underwater and assist swimming.",
        "descFr": "Armure profilée réduisant la traînée aquatique pour faciliter la nage.",
        "details": "Grants item/circumstance benefits to Athletics (Swim) checks compared to bulky standard armor.",
        "detailsFr": "Réduit ou supprime les gênes aquatiques lors des tests d'Athlétisme (Nager).",
        "example": "An Aquadynamic scale suit lets sea-elves patrol sunken ruins without drowning in heavy steel.",
        "exampleFr": "Une armure Aquadynamic permet d'explorer des ruines englouties sans entrave."
    },
    "barding": {
        "desc": "Protective armor crafted specifically for animal mounts and companions (light or heavy barding).",
        "descFr": "Armure spécialement conçue pour les montures et compagnons animaux.",
        "details": "Requires specific companion proficiency (e.g., Mature/Nimble/Savage Companion armor training) to apply cleanly.",
        "detailsFr": "Nécessite la maîtrise correspondante du compagnon animal pour être portée sans pénalité.",
        "example": "A Cavalier equips their Warhorse with Heavy Barding (+2 AC bonus scaled for mounts).",
        "exampleFr": "Un Cavalier équipe son destrier d'une Barding lourde adaptée à sa carrure."
    },
    "inscribed": {
        "desc": "Armor or gear etched with mystic runes/script capable of holding an extra magical inscription or scroll-like magic.",
        "descFr": "Armure gravée de runes mystiques pouvant accueillir des inscriptions ou formules magiques.",
        "details": "Pairs with Runelord/Runesmith or caster builds looking to keep emergency runes on their chestplate.",
        "detailsFr": "Sert de support à des glyphes ou inscriptions utilitaires directement sur l'armure.",
        "example": "The battle-mage etches emergency ward glyphs onto an Inscribed Breastplate.",
        "exampleFr": "Le mage grave une formule protectrice directement sur sa cuirasse Inscribed."
    },
    "entrench": {
        "desc": "Shield usable to Brace/Entrench (Ranged/Melee), granting cover/AC bonus against that attack category when stationary.",
        "descFr": "Bouclier permettant de se retrancher (Entrench Melee/Ranged) pour gagner un bonus défensif ciblé.",
        "details": "Spend an action to anchor the shield against incoming arrows or cavalry charges until you move.",
        "detailsFr": "Ancré au sol via une action pour bloquer spécifiquement tirs à distance ou charges de mêlée.",
        "example": "Plant an Entrench (Ranged) Tower Shield in the corridor to shield your casters from crossbow bolts.",
        "exampleFr": "Plantez un bouclier Entrench (À distance) pour abriter les lanceurs des tirs d'arbalète."
    },
    "expandable": {
        "desc": "Shield that rapidly deploys from a compact buckler/gauntlet into full cover on activation.",
        "descFr": "Bouclier compact capable de se déployer instantanément en écu complet.",
        "details": "Great for rogues or casters keeping hands free until danger erupts.",
        "detailsFr": "Idéal pour garder la main libre hors combat puis déployer sa défense au tour 1.",
        "example": "Trigger an Expandable wrist buckler to snap out into a full steel shield when ambushed.",
        "exampleFr": "Déployez d'un geste votre bouclier Expandable lorsque l'embuscade éclate."
    },
    # Equipment Traits
    "artifact": {
        "desc": "Mythic, unique or near-indestructible item forged by gods/archmages with no standard purchase price.",
        "descFr": "Objet unique ou légendaire forgé par des divinités/archimages, impossible à acheter librement.",
        "details": "Artifacts bypass normal item crafting and destruction rules (usually requiring a specific quest to destroy).",
        "detailsFr": "Échappe aux règles de fabrication ordinaires et exige souvent une quête pour être détruit.",
        "example": "The Axe of the Dwarvish Lords or Deck of Many Things (Artifact) shapes an entire campaign arc.",
        "exampleFr": "Un Artefact comme un sceptre divin devient le pivot narratif de toute une campagne."
    },
    "catalyst": {
        "desc": "Consumable magical component expended during Cast a Spell to modify or empower that spell's effect.",
        "descFr": "Composant magique consommable utilisé pendant l'incantation d'un sort pour en altérer l'effet.",
        "details": "Adding a Catalyst adds an extra material interaction to a spell—boosting range, damage, or secondary riders.",
        "detailsFr": "Enrichit un sort précis (dégâts, portée ou effet secondaire) moyennant une charge consommée.",
        "example": "Crushing a Brimstone Fumes Catalyst while casting Fireball adds choking smoke to the blast.",
        "exampleFr": "Utiliser un Catalyst pendant Boule de feu ajoute un nuage de fumée étouffante."
    },
    "coda": {
        "desc": "Musical instrument weapon/staff for Bards, functioning like a custom spellcasting staff tuned to Occult compositions.",
        "descFr": "Instrument magique du Barde servant de bâton de sorts (Staff) accordé aux compositions occultes.",
        "details": "Uses your daily Staff charges to cast thematic Bard/Occult spells.",
        "detailsFr": "Fonctionne avec des charges quotidiennes comme un Staff, réservé aux lanceurs occultes/bardes.",
        "example": "A Maestro's Coda (lute) stores Harmonize, Soothe, and Counter Performance tricks.",
        "exampleFr": "Un luth Coda stocke des charges pour Soothe et des sorts occultes de soutien."
    },
    "companion": {
        "desc": "Gear specifically worn by an Animal Companion or Construct/Eidolon (counting toward their 2-item Invested limit).",
        "descFr": "Objet magique conçu pour être porté par un Compagnon animal ou Familier (limite de 2 objets investis).",
        "details": "Companions can invest at most 2 Companion items (such as collar runes or horseshoes of speed).",
        "detailsFr": "Un compagnon ne peut investir que 2 objets de ce type simultanément.",
        "example": "Collar of Inconspicuousness and Barding armor boost your wolf companion's utility and AC.",
        "exampleFr": "Un collier magique (Companion) donne un bonus utilitaire ou défensif au loup du Rôdeur."
    },
    "contract": {
        "desc": "Supernatural devilish or fey pact (often Rare) granting power in exchange for binding narrative obligations.",
        "descFr": "Pacte surnaturel (diabolique ou féerique) offrant un pouvoir en échange d'une clause stricte.",
        "details": "Takes an Invested slot and cannot simply be discarded without fulfilling or breaking the pact's terms!",
        "detailsFr": "Occupe un emplacement Invested et reste lié tant que le contrat n'est pas résilié selon ses clauses.",
        "example": "Signing an Infernal Contract grants +2 Diplomacy & fire resistance, but demands weekly tribute.",
        "exampleFr": "Signer un Contrat infernal confère des dons occultes contre une contrepartie dangereuse."
    },
    "drug": {
        "desc": "Ingested/inhaled alchemical substance granting short-term adrenaline or mental focus alongside an Affliction drawback.",
        "descFr": "Substance alchimique procurant un bonus temporaire suivi d'un contrecoup/addiction (Affliction).",
        "details": "Uses Affliction stages and Fortitude saves against Addiction if overused.",
        "detailsFr": "Suit le système d'Afflictions par paliers avec risque de dépendance en cas d'abus.",
        "example": "Flayleaf deadens pain (+item bonus vs pain/fear) before inflicting Stupefied on cooldown.",
        "exampleFr": "Une drogue alchimique donne un sursaut d'adrénaline au prix d'un affaiblissement ultérieur."
    },
    "fulu": {
        "desc": "Single-use Tian Xia paper charm affixed to armor, weapons, or doorways for protective or banishing magic.",
        "descFr": "Talisman de papier de Tian Xia à usage unique, collé sur armure, arme ou porte.",
        "details": "Fulus function like specialized Talismans you paste onto gear or surfaces.",
        "detailsFr": "Agit comme un talisman collé offrant une réaction protectrice ou anti-esprit.",
        "example": "Paste a Ghost-Warding Fulu on your shield to reactively repel an Incorporeal touch.",
        "exampleFr": "Collez un Fulu anti-fantôme sur votre bouclier pour repousser un spectre."
    },
    "gadget": {
        "desc": "Consumable clockwork or technological invention (Clockwork/Inventor) that breaks or expends power after 1 use.",
        "descFr": "Invention consommable technologique ou mécanique à usage unique (souvent liée à l'Inventeur).",
        "details": "Inventors with Gadget Specialist craft temporary free Gadgets during daily preparations!",
        "detailsFr": "Un Inventeur spécialisé fabrique gratuitement des Gadgets temporaires chaque matin.",
        "example": "Blast Boots (Gadget) let you rocket-jump +10 ft over a chasm once.",
        "exampleFr": "Des Bottes à propulsion (Gadget) permettent un bond explosif ponctuel par-dessus un gouffre."
    },
    "graft": {
        "desc": "Biomechanical or surgical body modification implanted into flesh rather than worn over clothes.",
        "descFr": "Greffe biologique ou mécanique implantée dans le corps plutôt que portée en équipement.",
        "details": "Must be surgically installed during downtime; shares your Invested cap while permanent.",
        "detailsFr": "Implantée chirurgicalement durant les temps morts pour offrir des sens ou armes naturelles.",
        "example": "Grafting Darkvision Eyes or Bat Wings gives permanent sensory or aerial advantages.",
        "exampleFr": "Une greffe d'ailes ou d'yeux nyctalopes modifie durablement l'anatomie du PJ."
    },
    "intelligent": {
        "desc": "Sentient magic item possessing its own mind, alignment/edict goals, Perception, and independent will.",
        "descFr": "Objet magique conscient possédant sa propre personnalité, ses sens et parfois ses propres actions.",
        "details": "An Intelligent sword can communicate telepathically—and even refuse powers if its wielder betrays its cause!",
        "detailsFr": "Peut parler, Percevoir et refuser ses capacités si le porteur agit contre ses principes.",
        "example": "A sentient Holy Avenger refuses to glow until the party rescues the captives.",
        "exampleFr": "Une épée intelligente refuse d'activer sa rune tant que le porteur déshonore son serment."
    },
    "lozenge": {
        "desc": "Alchemical or herbal pastille dissolved slowly in the mouth for lingering breath, throat, or defensive bonuses.",
        "descFr": "Pastille alchimique se dissolvant lentement en bouche pour offrir un effet prolongé.",
        "details": "Activated with [1] Interact without tying up your hands afterward.",
        "detailsFr": "Activée en [1] Interact et reste active pendant que vous gardez les mains libres.",
        "example": "Dissolve an Anti-Plague Lozenge before wading into sewer fog.",
        "exampleFr": "Laissez fondre une pastille protectrice avant d'explorer des égouts toxiques."
    },
    "missive": {
        "desc": "Consumable magical envelope or scroll-token inscribed with a message that triggers when read by its target.",
        "descFr": "Message magique consommable déclenchant un effet (soin, mot de passe ou piège) à la lecture.",
        "details": "Used by spymasters, diplomats, and wizards sending coded magic across cities.",
        "detailsFr": "Utilisé pour transmettre des messages secrets ou petits sorts retardés.",
        "example": "An Explosive/Warning Missive sealed in wax detonates or alerts when opened by the wrong seal.",
        "exampleFr": "Une lettre Missive scellée déclenche son effet magique dès que le destinataire l'ouvre."
    },
    "oil": {
        "desc": "Magical liquid smeared onto an object, weapon, or body with [1]-[2] Interact (not drunk like a potion!).",
        "descFr": "Huile magique appliquée sur une arme, une armure ou la peau (ne se boit pas !).",
        "details": "Ghost Oil (turns Strikes Ghost Touch!) and Oil of Potency (+1 weapon buff!) are must-have Level 1-3 consumables.",
        "detailsFr": "Exemples clés : Ghost Oil (touche les fantômes) et Oil of Potency (+1 temporaire sur une arme).",
        "example": "Smear Oil of Potency on your Barbarian's greataxe at Lv 1 to temporarily turn it into a +1 Striking weapon!",
        "exampleFr": "Appliquez Oil of Potency sur la hache du Barbare au Niv. 1 pour l'éveiller temporairement !"
    },
    "relic": {
        "desc": "Item tied to soul/legend that levels up alongside a hero, unlocking custom Elemental/Celestial/Shadow Gifts.",
        "descFr": "Objet légendaire évoluant avec le personnage et débloquant des Dons (Gifts) élémentaires ou divins.",
        "details": "GM Core subsystem: Relics gain Minor, Major, and Grand Gifts automatically as characters gain levels.",
        "detailsFr": "Sous-système du GM Core : la relique gagne de nouveaux pouvoirs aux paliers de niveau.",
        "example": "A Fire-aspect Relic dagger upgrades at Lv 5 to unleash burning arcs and Resist Fire.",
        "exampleFr": "Une dague Relique du Feu gagne de nouveaux pouvoirs de flamme à mesure que le PJ monte de niveau."
    },
    "spellgun": {
        "desc": "Single-use magical firearm ammunition or hand-cannon loaded with an attack spell blast.",
        "descFr": "Munition ou arme magique consommable tirant une charge de sort destructeur.",
        "details": "Fires a spell-infused shot using ranged Strike mechanics or saving throws.",
        "detailsFr": "Permet même à un non-lanceur de déclencher une salve magique ponctuelle.",
        "example": "Fire a Shard-Shot Spellgun to launch a burst of magical shrapnel down a hallway.",
        "exampleFr": "Tirez avec une Spellgun pour projeter une décharge magique en ligne droite."
    },
    "tattoo": {
        "desc": "Magical ink etched directly into your skin; counts against Invested items (cannot be disarmed or stolen!).",
        "descFr": "Tatouage magique gravé sous la peau ; occupe un emplacement Invested (impossible à désarmer !).",
        "details": "Includes Varnished/Warding Tattoos and Spell-Storing Tattoos ideal for monks or captives.",
        "detailsFr": "Idéal pour garder ses défenses magiques même en prison ou sans équipement visible.",
        "example": "A Guardian's Warding Tattoo triggers [R] resistance to elemental damage without holding anything.",
        "exampleFr": "Un Tatouage protecteur accorde une réaction défensive même mains nues."
    },
    "whetstone": {
        "desc": "Alchemical/magical sharpening stone applied to a slashing or piercing weapon to imbue its next strikes.",
        "descFr": "Pierre à aiguiser alchimique ou magique préparant une arme tranchante/perforante.",
        "details": "Usually takes 1-2 Interact actions to hone an edge for temporary energy or bleed bonus.",
        "detailsFr": "Appliquée avant l'assaut pour ajouter un bonus élémentaire ou de saignement bref.",
        "example": "Hone your longsword with a Storm Whetstone before kicking down the boss door.",
        "exampleFr": "Affûtez votre épée avant de forcer la porte du boss pour ajouter un effet élémentaire."
    },
    # Class-Specific & Mechanics Traits
    "brandish": {
        "desc": "Swashbuckler/Commander tactical action showcasing a weapon to intimidate, guard, or cue allies.",
        "descFr": "Action de démonstration martiale (Bretteur / Commandant) pour menacer, parer ou guider les alliés.",
        "details": "Uses your held weapon directly as part of an athletic, deceptive, or commanding maneuver.",
        "detailsFr": "Utilise l'arme tenue pour déclencher un effet social, défensif ou tactique.",
        "example": "Commander/Swashbuckler raises their blade high (Brandish) to bolster allies' resolve.",
        "exampleFr": "Brandir l'arme déclenche un signal tactique ou une manœuvre intimidante."
    },
    "coagulant": {
        "desc": "Alchemist/healing elixir property slowing bleeding or boosting hit point recovery.",
        "descFr": "Propriété alchimique favorisant la coagulation, stoppant les saignements et stabilisant les blessés.",
        "details": "Used with Remaster Chirurgeon/Alchemist tools for fast triage and Persistent Bleed removal.",
        "detailsFr": "Permet de stopper les saignements persistants et stabiliser plus efficacement.",
        "example": "Administer a Coagulant tonic to end an enemy's Bleed effect immediately.",
        "exampleFr": "Appliquer un Coagulant aide à neutraliser un saignement persistant critique."
    },
    "composite": {
        "desc": "Kineticist two-element Impulse combining two distinct elemental gates into a massive fused attack/effect.",
        "descFr": "Impulsion du Cinétiste fusionnant deux éléments distincts en un pouvoir combiné dévastateur.",
        "details": "Available from Level 4+ to multi-gate Kineticists; requires your Kinetic Aura active.",
        "detailsFr": "Réservé aux Cinétistes multi-éléments ; exige une Aura Cinétique active.",
        "example": "A Fire/Earth Kineticist unleashes Lava Leap (Composite Impulse), jumping into foes in molten stone!",
        "exampleFr": "Un Cinétiste Feu/Terre combine ses deux éléments avec Lava Leap !"
    },
    "evolution": {
        "desc": "Summoner feat trait that grants permanent physical or magical mutations to your Eidolon.",
        "descFr": "Trait de don du Summoner modifiant physiquement ou magiquement votre Eidolon.",
        "details": "Evolutions can grant Darkvision, Flight, Ranged Energy attacks, or Huge size to your bonded spirit.",
        "detailsFr": "Offre vol, vision dans le noir, grande taille ou souffles élémentaires à votre Eidolon.",
        "example": "Taking Airborne Form (Evolution) at Lv 14 gives your Dragon Eidolon a permanent Fly Speed!",
        "exampleFr": "Le don Evolution Airborne Form confère le vol permanent à votre Eidolon dragon."
    },
    "infusion": {
        "desc": "Kineticist modifier trait that alters an Impulse's area, range, or elemental shape without ending your aura.",
        "descFr": "Modificateur d'Impulsion du Cinétiste ajustant la portée, la forme ou les propriétés de votre pouvoir.",
        "details": "Add 1 action via Weapon Infusion or Safe Elements to reshape your blasts on the fly.",
        "detailsFr": "Exemples : Weapon Infusion (donne Reach/Thrown à un jet cinétique) ou Safe Elements.",
        "example": "Spend [1] Weapon Infusion (Infusion) to turn an Earth blast into an Agile or Reach boulder strike!",
        "exampleFr": "Utilisez Weapon Infusion pour transformer votre jet élémentaire en attaque avec Allonge ou Agile."
    },
    "litany": {
        "desc": "Legacy Champion Devotion Spell cast in 1 action to pronounce instant judgment against an enemy.",
        "descFr": "Sort de Dévotion d'1 action du Champion (Legacy) prononçant une condamnation rapide.",
        "details": "A single foe cannot be targeted by more than one Litany from the same caster during a round.",
        "detailsFr": "Une même cible ne peut subir plusieurs Litanies du même lanceur en un tour.",
        "example": "Litany Against Wrath punishes a Demon every time it makes a Strike this turn.",
        "exampleFr": "Litany Against Wrath punit un Démon chaque fois qu'il attaque."
    },
    "mindshift": {
        "desc": "Psychic feat trait letting you replace a spell/cantrip's normal damage type with Mental damage + Will save.",
        "descFr": "Trait du Psychiste convertissant les dégâts d'un sort/effet en dégâts Mentaux.",
        "details": "Lets Psychic specialists bypass physical or elemental resistances (though Mindless creatures are immune).",
        "detailsFr": "Contourne les résistances élémentaires contre les ennemis non dénués d'esprit.",
        "example": "Mindshift turns a telekinetic impact into a psychic shockwave attacking the mind directly.",
        "exampleFr": "Mindshift convertit un impact cinétique en choc psychique."
    },
    "modification": {
        "desc": "Inventor customization built into your Armor, Companion, or Weapon Innovation (Overdrive/Unstable ready).",
        "descFr": "Amélioration d'atelier propre à l'Innovation (Armure, Compagnon ou Arme) de l'Inventeur.",
        "details": "Lets you add extra traits like Entangling Form, Explosive Mine, or Speed Boosters to your signature invention.",
        "detailsFr": "Personnalise l'Innovation : bonus d'allonge, vitesse, jets de secours ou champs magnétiques.",
        "example": "An Inventor installs Hydraulic Deflection or Muscular Exoskeleton Modification onto their armor.",
        "exampleFr": "L'Inventeur ajoute un exosquelette ou propulseur à son Armure Innovation."
    },
    "oath": {
        "desc": "Champion feat adding strict personal edicts against a foe type (Fiends, Undead, Dragons) for extra counter-power.",
        "descFr": "Serment de Champion renforçant ses pouvoirs contre un ennemi juré (Fiélons, Morts-vivants, Dragons).",
        "details": "Follows Champion Edicts & Anathema strictly; boosts your reaction damage/resistance vs sworn foes.",
        "detailsFr": "Ajoute des bonus défensifs et de rétribution contre le type de monstre ciblé.",
        "example": "Slayer's Oath grants bonus damage on Champion Reactions against Fiends or Undead.",
        "exampleFr": "Un Serment de Champion augmente les dégâts de réaction contre Morts-vivants ou Fiélons."
    },
    "psyche": {
        "desc": "Action usable only while your Psychic's Psyche is Unleashed (after casting in round 1).",
        "descFr": "Action du Psychiste utilisable uniquement lorsque son Esprit est Déchaîné (Unleash Psyche).",
        "details": "Unleash Psyche lasts 2 rounds (+rank×2 bonus spell damage!) before causing 2 rounds of Stupefied.",
        "detailsFr": "Unleash Psyche dure 2 rounds (avec gros bonus aux dégâts) avant 2 rounds d'étourdissement Stupefied.",
        "example": "Turn 2: Unleash Psyche [F] → blast with Psyche actions like Violent Unleash for a free Force AoE!",
        "exampleFr": "Tour 2 : Unleash Psyche [F] puis utilisation d'une action Psyche pour exploser en zone."
    },
    "rune": {
        "desc": "Magical etching applied to weapons/armor/shields—OR class rune carved by a Runesmith.",
        "descFr": "Gravure magique sur équipement (Potency, Striking, Flaming) OU rune de classe du Runesmith.",
        "details": "Fundamental Weapon/Armor Runes (+1/+2/+3, Striking, Resilient) are core to PF2e's level math!",
        "detailsFr": "Les runes fondamentales (+1, Striking, Resilient) sont essentielles à l'équilibrage des niveaux.",
        "example": "At Level 4, upgrading to a +1 Striking Sword adds a full extra weapon die (1d8 -> 2d8)!",
        "exampleFr": "Au Niv. 4, une rune Striking fait passer l'Épée longue de 1d8 à 2d8 !"
    },
    "spellshot": {
        "desc": "Archetype/Gunslinger trait merging Arcane infused bullets with firearm Reload and Strike actions.",
        "descFr": "Trait du Gunslinger Spellshot mêlant munitions enchantées, Arcane et rechargement.",
        "details": "Lets you infuse elemental damage or Conjured Bullets using Arcane magical crafting.",
        "detailsFr": "Permet d'enchanter ses balles avec de l'énergie élémentaire ou des tirs arcaniques.",
        "example": "Energy Shot infuses the next 3 firearm rounds with Cold or Fire damage.",
        "exampleFr": "Le Spellshot charge ses balles d'énergie élémentaire pour viser les faiblesses."
    },
    "tactic": {
        "desc": "Battlefield command (Commander class, Battlecry!) directing allied Reactions and positioning from afar.",
        "descFr": "Manœuvre de Commandement (Commander) dirigeant placements et réactions des alliés.",
        "details": "Commanders prepare Tactics daily and cue squads via Squadmate signals inside their Banner aura.",
        "detailsFr": "Préparées le matin et déclenchées autour de l'étendard pour accorder pas/frappes gratuits.",
        "example": "Mountaineer's Route or Strike Hard! lets an ally Stride or Strike out-of-turn on your cue.",
        "exampleFr": "Une Tactique de Commandant permet à un allié de frapper ou se replacer hors tour."
    },
    "thrall": {
        "desc": "Necromancer summoned/raised expendable minion (War of Immortals / Necromancer) used as fodder or spell-conduit.",
        "descFr": "Serviteur mort-vivant sacrifiable invoqué par le Nécromancien pour bloquer ou canaliser.",
        "details": "Thralls occupy squares to flank, block corridors, and detonate for Necromancer focus/bone spells.",
        "detailsFr": "Sert à prendre en tenaille, bloquer l'ennemi ou être consommé par un sort du Nécromancien.",
        "example": "Raise two skeletal Thralls behind the boss to grant Flank (Off-Guard) to your Fighter.",
        "exampleFr": "Le Nécromancien lève des Thralls derrière le boss pour offrir la prise en tenaille."
    },
    "transcendence": {
        "desc": "Exemplar signature finisher (War of Immortals) unleashing an Ikon's power and jumping your Divine Spark to another Ikon.",
        "descFr": "Action signature de l'Exemplar libérant la pleine puissance d'un Ikon et transférant l'Étincelle.",
        "details": "Prevents spamming the same Transcendence twice in a row—creating dynamic 3-Ikon combat choreography!",
        "detailsFr": "Empêche de répéter le même effet deux fois de suite, encourageant une rotation fluide entre vos Ikons.",
        "example": "Spark Transcendence [2] with Gleaming Blade delivers a mega-strike and shifts the Spark to your Shield Ikon!",
        "exampleFr": "Spark Transcendence sur votre Lame déclenche une double attaque puis passe l'étincelle au Bouclier !"
    },
    "unstable": {
        "desc": "High-risk Inventor overclock action: after use, roll a DC 15 Flat Check (on Fail, Unstable actions lock until 10-min repair).",
        "descFr": "Surcadençage à haut risque de l'Inventeur : test nu DD 15 après usage (échec = bloqué jusqu'à 10 min de réparation).",
        "details": "Gives Inventors explosive spikes (Explode, Megaton Strike) balanced by a flat check cooldown.",
        "detailsFr": "Donne des pics de dégâts massifs (Explode, Megaton Strike) régulés par un test plat DD 15.",
        "example": "Explode [2] deals heavy fire AoE around your Inventor, then rolls DC 15 flat check to see if the core overheats.",
        "exampleFr": "Explode [2] embrase la zone autour de l'Inventeur, suivi du test plat DD 15 de surchauffe."
    },
    "vigilante": {
        "desc": "Dual-identity intrigue feats tied to protecting a secret Social persona vs masked Vigilante identity.",
        "descFr": "Dons d'intrigue liés à une double identité (civile et justicier masqué).",
        "details": "Requires maintaining separate reputations and changing gear discreetly.",
        "detailsFr": "Protège votre identité civile contre les divinations et enquêtes.",
        "example": "A masked Vigilante swaps outfits in 1 minute with Quick Change while keeping nobles fooled.",
        "exampleFr": "Le justicier change d'identité en 1 minute sans compromettre sa couverture mondaine."
    },
    "wandering": {
        "desc": "Animist class feat that can be swapped dynamically every morning when you attune Apparitions.",
        "descFr": "Don de classe de l'Animiste échangeable chaque matin lors de l'accord avec vos Apparitions.",
        "details": "Unlike fixed permanent feats, Wandering feats give extreme day-to-day tactical flexibility.",
        "detailsFr": "Offre une adaptabilité exceptionnelle d'un jour à l'autre selon la mission.",
        "example": "Swap a Wandering feat from dungeon-delving sensing to combat defense before a boss raid.",
        "exampleFr": "Remplacez un don Wandering d'exploration par un don de combat avant l'assaut final."
    },
    # Mechanics & Other Rules Traits
    "charm": {
        "desc": "Effects making a target friendlier toward the caster (often broken or hindered if you act hostilely).",
        "descFr": "Effets rendant une cible amicale (souvent rompus ou bonus de sauvegarde si vous l'attaquez).",
        "details": "Creatures already in combat with you get a +4 circumstance bonus to saves against Charm!",
        "detailsFr": "En plein combat, les cibles gagnent généralement +4 de circonstance à leur sauvegarde contre Charm.",
        "example": "Charm (Rank 1) shines during social infiltration—not mid-brawl where foes gain +4 Will.",
        "exampleFr": "Charm brille en négociation ou infiltration ; en combat l'ennemi a +4 Volonté."
    },
    "incarnate": {
        "desc": "High-rank spell summoning a massive manifestation for 2 rounds: Arrive effect on turn 1, Depart effect on turn 2!",
        "descFr": "Sort puissant invoquant une entité colossale pour 2 tours : effet d'Arrivée au tour 1, effet de Départ au tour 2.",
        "details": "Cannot be Sustained endlessly—creates a cinematic two-turn kaiju/phoenix crescendo.",
        "detailsFr": "Invocation cinématique à durée fixe de 2 rounds sans attaque ordinaire.",
        "example": "Summon Kaiju or Tempest of Shades (Incarnate) triggers two distinct arena-wide waves over 2 rounds.",
        "exampleFr": "Un sort Incarnate déclenche un premier effet à l'apparition puis un bouquet final au tour 2."
    },
    "reckless": {
        "desc": "Action trading personal safety or AC for extreme speed, power, or maneuver bonuses (e.g., piloting).",
        "descFr": "Action risquée sacrifiant la sécurité ou la CA pour un gain maximal de vitesse ou d'impact.",
        "details": "Often appears in vehicle piloting stunts and wild charge actions.",
        "detailsFr": "Typique des cascades de pilotage et manœuvres téméraires.",
        "example": "A Reckless Drive stunt pushes a cart through a collapsing bridge at risk of crashing.",
        "exampleFr": "Une manœuvre Reckless pousse le véhicule au maximum au risque d'un accident."
    },
    "revelation": {
        "desc": "Divine Focus spell (Mystery/Oracle) tapping cosmic domain insight—sometimes linked with Cursebound lore.",
        "descFr": "Sort de Focus divin d'Oracle puisant dans un Mystère cosmique.",
        "details": "In PF2e Remaster, Revelation spells use normal Focus Points cleanly without forcing Cursebound increases.",
        "detailsFr": "En Remaster, les sorts Revelation consomment uniquement des Points de Focus.",
        "example": "An Ancestors Oracle casts Ancestral Touch (Revelation Focus) using 1 FP freely.",
        "exampleFr": "L'Oracle lance Ancestral Touch (Revelation) avec 1 Point de Focus."
    },
    "skirmish": {
        "desc": "Mobile hit-and-run strike/movement ability used by scouts, bandits, or skirmisher beasts.",
        "descFr": "Capacité de harcèlement mobile combinant déplacement rapide et attaque.",
        "details": "Designed to avoid getting pinned down in static full-round brawls.",
        "detailsFr": "Favorise les déplacements tactiques pour éviter la riposte ennemie.",
        "example": "Ranger/Swashbuckler skirmish feats punish static heavy enemies.",
        "exampleFr": "Les dons ou créatures Skirmish harcèlent puis se replacent hors d'atteinte."
    },
    "summoned": {
        "desc": "Creature conjured via a Summon spell: gains Minion (uses 2 actions on Sustain), cannot summon others, and vanishes at 0 HP.",
        "descFr": "Créature invoquée par sort : gagne Minion (2 actions via Sustain), ne peut rien invoquer ni lancer de sorts de même rang.",
        "details": "Summoned creatures cannot use abilities/spells of equal or higher rank than the summoning spell, nor create permanent items.",
        "detailsFr": "Ne peut pas lancer de sorts d'un rang ≥ au sort d'invocation et disparaît immédiatement à 0 PV.",
        "example": "Sustain [1] on your Summoned Skunk gives it 2 actions to Stride and spray Sicken!",
        "exampleFr": "Maintenir [1] votre créature invoquée lui donne 2 actions pour attaquer ou flanquer."
    },
    "telepathy": {
        "desc": "Direct mind-to-mind communication bypassing speech (still fails vs Mindless creatures or anti-mental blocks).",
        "descFr": "Communication mentale directe sans parole (inefficace contre les créatures Mindless).",
        "details": "Shared language is still normally required unless the Telepathy entry notes universal meaning.",
        "detailsFr": "Nécessite en général une langue commune sauf mention explicite.",
        "example": "Mind-link scouts whisper silently across a 100-ft dungeon corridor without breaking Stealth.",
        "exampleFr": "Des alliés communiquent par Télépathie sans trahir leur discrétion."
    },
    "vocal": {
        "desc": "Requires speaking clearly (used in subtle speech/performance rules; blocked by Silence/gags).",
        "descFr": "Exige de pouvoir parler clairement (bloqué par le silence magique ou un bâillon).",
        "details": "Under PF2e Remaster, almost all spells now have visible glowing/audible manifestations unless Conceal Spell is used.",
        "detailsFr": "La plupart des incantations produisent des mots audibles sauf avec le don Conceal Spell.",
        "example": "Gagged hostages cannot activate Vocal abilities or Speak/Cast spells.",
        "exampleFr": "Une cible bâillonnée ou dans une zone de Silence ne peut utiliser d'effet Vocal."
    },
    "contingency": {
        "desc": "Stored dormant trigger spell/effect (such as Contingency) lying in wait until a chosen condition fires.",
        "descFr": "Effet dormant programmé (ex. sort Contingency) se déclenchant automatiquement sur une condition précise.",
        "details": "Allows a prepared Archmage to queue an automatic defensive Teleport, Heal, or Dimension Door.",
        "detailsFr": "Permet à un archimage de préparer une réponse automatique en cas d'embuscade.",
        "example": "Archmage prepares Contingency + Otiluke's Resilient Sphere triggering 'if dropped below 20 HP'.",
        "exampleFr": "Un mage lie Contingency pour déclencher automatiquement un bouclier dès qu'il tombe à <20 PV."
    },
    "grimoire": {
        "desc": "Special magical spellbook (Secrets of Magic) granting daily metamagic/slot tricks to Prepared casters.",
        "descFr": "Grimoire magique spécial offrant des effets quotidiens aux lanceurs de sorts préparés.",
        "details": "Prepared Wizards, Clerics, Druids, and Witches can study from 1 Grimoire during morning preparations.",
        "detailsFr": "Utilisable pendant les préparations matinales pour modifier un sort préparé par jour.",
        "example": "Endless Grimoire grants an extra low-rank spell slot each morning.",
        "exampleFr": "Un Endless Grimoire accorde un emplacement de sort bonus au mage chaque matin."
    },
    "shroud": {
        "desc": "Cloak/aura effect veiling a creature or concealing it from divinations and sight.",
        "descFr": "Voile ou linceul magique dissimulant la cible aux regards et aux divinations.",
        "details": "Common on stealth artifacts and shadow-domain magic.",
        "detailsFr": "Protège des détections magiques ou offre un camouflage occulte.",
        "example": "Shadow-veiled scouts use Shroud magic to hide from See the Unseen.",
        "exampleFr": "Un voile Shroud brouille les capteurs magiques ennemis."
    },
    "simple": {
        "desc": "Hazard that triggers once (trap shoots/snaps/falls) and does NOT roll Initiative every round (unlike Complex).",
        "descFr": "Péril qui se déclenche une seule fois (contrairement à Complexe) sans entrer dans l'ordre d'Initiative.",
        "details": "Simple Hazards behave like a Reaction when a creature crosses the trigger plate/tripwire, then reset or spend out.",
        "detailsFr": "Agit via une Réaction au passage d'un intrus puis cesse d'agir (sauf réinitialisation lente).",
        "example": "Poison Dart Gallery (Lv 1 Simple) shoots once when someone steps on the tile—no Initiative needed!",
        "exampleFr": "Une dalle à fléchettes (Simple) tire sa salve en Réaction sans rouler d'Initiative."
    },
    # Planar & Settlement & Legacy Traits
    "erratic": {
        "desc": "Planar trait where time flows unpredictably relative to the Material Universe (e.g., First World).",
        "descFr": "Trait planaire où le temps s'écoule de manière imprévisible par rapport au Plan Matériel.",
        "details": "Leaving the First World after a week might drop heroes back home 1 day—or 10 years—later!",
        "detailsFr": "Quitter un plan Erratic comme le Premier Monde peut causer de forts décalages temporels.",
        "example": "After 3 days in a Fey court, the party exits to find winter has turned to summer.",
        "exampleFr": "Trois jours passés chez les fées équivalent parfois à plusieurs saisons hors du portail."
    },
    "finite": {
        "desc": "Demiplane or pocket dimension with definite physical edges rather than endless expanse.",
        "descFr": "Demi-plan ou dimension fermée ayant des frontières fixes et délimitées.",
        "details": "Contrast with Unbounded or Immeasurable outer planes.",
        "detailsFr": "À l'opposé des plans extérieurs infinis (Unbounded / Immeasurable).",
        "example": "An Archmage's private demiplane holds a castle surrounded by an impenetrable mist wall.",
        "exampleFr": "Un demi-plan Finite forme une île close bordée par un mur de brume."
    },
    "flowing": {
        "desc": "Planar trait where time passes consistently slower or faster than on Golarion (e.g., 1 day inside = 1 year outside).",
        "descFr": "Trait planaire où le flux temporel est accéléré ou ralenti de manière constante.",
        "details": "Classic myth trope for Shadow/Astral/Fey training chambers.",
        "detailsFr": "Permet de compresser des semaines d'entraînement en une journée matérielle (ou l'inverse).",
        "example": "Inside a 2:1 Flowing demiplane, 8 hours of rest takes 16 hours outside.",
        "exampleFr": "Dans un plan à flux ralenti 2:1, un repos de 8h dure 16h dehors."
    },
    "high-gravity": {
        "desc": "Crushing gravity: Athletics checks take -2, Jump distances halve, and ranged weapon increments shrink.",
        "descFr": "Gravité écrasante : -2 en Athlétisme, sauts réduits de moitié et portée des tirs réduite.",
        "details": "Falling damage doubles in High Gravity planes—making flying foes terrified of Earthbind/Trip!",
        "detailsFr": "Les dégâts de chute sont doublés en forte gravité.",
        "example": "On a High Gravity earth realm, arrows lose half range and a 30-ft fall hurts like 60 ft.",
        "exampleFr": "Sur un plan High Gravity, une chute de 30 ft inflige le double de dégâts."
    },
    "low-gravity": {
        "desc": "Light gravity: Jump distances double, Bulk limits double, and falling damage drops by half.",
        "descFr": "Faible gravité : distance de saut doublée, capacité d'encombrement doublée et chutes réduites de moitié.",
        "details": "Makes acrobatics and Leap maneuvers cinematic across moonlit ruins.",
        "detailsFr": "Transforme chaque bond ordinaire en saut acrobatique spectaculairement long.",
        "example": "In Low Gravity, a 15-ft High Jump clears cliffs effortlessly.",
        "exampleFr": "En faible gravité, un PJ saute aisément par-dessus des ravins entiers."
    },
    "microgravity": {
        "desc": "Zero-G weightless void: creatures float without Fly Speeds and push off walls to drift in straight lines.",
        "descFr": "Apesanteur quasi nulle : les créatures flottent et se propulsent d'un mur à l'autre.",
        "details": "Melee misses or heavy pushes risk sending combatant drifting endlessly in space.",
        "detailsFr": "Les poussées (Shove) projettent littéralement les combattants dans le vide.",
        "example": "Inside an Aethership wreck in Microgravity, PCs tether ropes before fighting Voidworms.",
        "exampleFr": "Dans une épave en Microgravité, les héros s'attachent avec des cordes pour éviter de dériver."
    },
    "subjective-gravity": {
        "desc": "Mind decides which way 'down' points! Creatures can mentally reorient gravity with a Wisdom/Perception check to walk on walls or fall sideways.",
        "descFr": "Gravité subjective (ex. Plan Astral / Limbo) : la pensée décide où se trouve le bas !",
        "details": "Lets masters 'fall' straight across an arena like flying!",
        "detailsFr": "Permet de chuter horizontalement vers une plateforme ennemie comme un vol guidé.",
        "example": "Think 'North is down!' to plummet across the floating spires toward the enemy platform.",
        "exampleFr": "Déclarez mentalement que le mur nord est « le sol » pour tomber vers l'ennemi !"
    },
    "timeless": {
        "desc": "No aging, hunger, thirst, or natural healing/decay occurs inside—until you leave, if rules specify.",
        "descFr": "Le temps physique s'arrête : ni vieillissement, ni faim, ni soif ni pourrissement.",
        "details": "Poisons and diseases freeze cleanly inside certain Timeless sanctuaries.",
        "detailsFr": "Poisons et maladies peuvent rester en stase dans certains sanctuaires Timeless.",
        "example": "A petrified prince kept in a Timeless vault remains unaged for a thousand years.",
        "exampleFr": "Un prince gardé dans un caveau Timeless ne vieillit pas d'un jour en mille ans."
    },
    "unbounded": {
        "desc": "Infinite planar expanse folding seamlessly without walls or edges (typical of Outer Spheres).",
        "descFr": "Plan infini sans bord ni limite physique (typique des Plans Extérieurs).",
        "details": "Contrast with Finite demiplanes.",
        "detailsFr": "Contrastant avec les demi-plans fermés (Finite).",
        "example": "Heaven, Hell, and the Boneyard stretch as Unbounded planes.",
        "exampleFr": "Les grands Plans Extérieurs possèdent le trait Unbounded."
    },
    "village": {
        "desc": "Tiny Settlement (1–100+ folk): typically stocks Level 1 common items only.",
        "descFr": "Petit Village : n'offre généralement à la vente que des objets courants de Niveau 1 max.",
        "details": "Uses Settlement Level to determine max purchasable runes/potions and Earn Income jobs.",
        "detailsFr": "Détermine le niveau max d'objets achetables et les revenus de temps morts.",
        "example": "Players in a Lv 1 Village can buy Minor Healing Potions, not +1 Striking Runes.",
        "exampleFr": "Dans un Village Niv. 1, les PJ trouvent des potions mineures mais pas de runes Striking."
    },
    "town": {
        "desc": "Regional Settlement (Lv 2–4 typical): stocks Level 2–4 gear including basic +1 weapons and Moderate potions.",
        "descFr": "Bourg/Petite Ville (Niv. 2–4) : propose des runes +1 de base et consommables intermédiaires.",
        "details": "Usually features a temple, smithy, and modest guildhall.",
        "detailsFr": "Offre forges, temples et marchands pour équiper un groupe jusqu'au niveau 4.",
        "example": "Otari (Lv 4 Town) lets Level 3 heroes buy +1 Weapon Potency Runes (35 gp)!",
        "exampleFr": "Une ville comme Otari (Niv. 4) permet d'acheter des runes d'arme +1 (35 po)."
    },
    "city": {
        "desc": "Major urban center (Lv 5–7+ typical): stocks +1 Striking Runes, Sturdy Shields, and Rank 3 scrolls.",
        "descFr": "Grande Cité (Niv. 5–7+) : permet d'acheter runes +1 Striking, boucliers Sturdy et parchemins Rang 3.",
        "details": "Supports diverse craftsmen, magic academies, and Uncommon Guild access.",
        "detailsFr": "Accueille académies magiques, forgerons maîtres et marchés de raretés.",
        "example": "Riding into a Lv 6 City lets the party upgrade to +1 Striking (65 gp) and +1 Armor Potency (160 gp).",
        "exampleFr": "Dans une Cité Niv. 6, l'équipe équipe facilement ses armes de runes Striking."
    },
    "metropolis": {
        "desc": "Legendary megalopolis like Absalom (Lv 8–20): virtually any Common item and high-level magic services available!",
        "descFr": "Métropole légendaire comme Absalom (Niv. 8–20) : accès quasi total aux objets et services de haut niveau.",
        "details": "Houses high-level Archmages, Pathfinders, and Apex marketplaces.",
        "detailsFr": "Seul type de lieu permettant de trouver aisément des runes et objets de niveau épique.",
        "example": "Absalom (Lv 20 Metropolis) lets heroes commission Rank 9 scrolls and Apex artifacts.",
        "exampleFr": "Une Métropole comme Absalom permet d'acquérir parchemins de haut rang et runes majeures."
    },
    "good": {
        "desc": "Legacy (pre-Remaster) Alignment trait for celestial/virtuous magic; replaced by Sanctification (Holy) in Remaster.",
        "descFr": "Ancien trait d'Alignement (pré-Remaster) pour le Bien ; remplacé par Holy (Sanctification) en Remaster.",
        "details": "Legacy 'Good damage' (Divine Lance / Holy weapons vs Fiends) converts directly to Spirit damage + Holy trait under Remaster rules.",
        "detailsFr": "Les anciens dégâts « Bien » deviennent des dégâts Spirit + trait Holy en Remaster.",
        "example": "An older Bestiary Demon showing 'Weakness Good 5' seamlessly triggers 'Weakness Holy 5' at the table!",
        "exampleFr": "Une faiblesse « Good 5 » d'un ancien monstre équivaut simplement à « Holy 5 » en Remaster."
    },
    "evil": {
        "desc": "Legacy (pre-Remaster) Alignment trait for fiendish/corrupt magic; replaced by Sanctification (Unholy) in Remaster.",
        "descFr": "Ancien trait d'Alignement (pré-Remaster) pour le Mal ; remplacé par Unholy (Sanctification) en Remaster.",
        "details": "Legacy 'Evil damage' converts to Spirit damage + Unholy trait under PF2e Remaster.",
        "detailsFr": "Les anciens dégâts « Mal » deviennent des dégâts Spirit + trait Unholy en Remaster.",
        "example": "A pre-Remaster Devil's Evil strike maps directly to Spirit + Unholy damage.",
        "exampleFr": "Les attaques Evil pré-Remaster se traduisent par Esprit + Unholy."
    },
    "lawful": {
        "desc": "Legacy (pre-Remaster) Alignment trait for rigid cosmic order (Aeons, Devils, Axiomites).",
        "descFr": "Ancien trait d'Alignement (pré-Remaster) représentant la Loi cosmique (Diables, Éons).",
        "details": "Alignment damage for Law/Chaos was retired in PF2e Remaster (Player Core) in favor of pure Spirit damage.",
        "detailsFr": "Retiré au profit des dégâts Spirit universels dans le Remaster.",
        "example": "Legacy Axiom spells dealing Lawful damage deal Spirit damage against any opponent in Remaster.",
        "exampleFr": "Un sort loyal pré-Remaster inflige désormais des dégâts Spirit."
    },
    "chaotic": {
        "desc": "Legacy (pre-Remaster) Alignment trait for primal entropy & freedom (Demons, Proteans, Azatas).",
        "descFr": "Ancien trait d'Alignement (pré-Remaster) représentant le Chaos cosmique (Démons, Azatas).",
        "details": "Replaced by pure Spirit damage and creature traits in Remaster.",
        "detailsFr": "Remplacé par les traits de famille/sanctification et dégâts Spirit dans le Remaster.",
        "example": "Protean Chaos strikes from older adventures simply convert their Chaotic damage into Spirit damage.",
        "exampleFr": "Les dégâts Chaotic d'anciens livres deviennent simplement des dégâts Spirit."
    },
    "abjuration": {
        "desc": "Legacy spell school of wards, armor, dispelling, and protection; replaced by Tradition + effect traits in Remaster.",
        "descFr": "Ancienne école de magie (Abjuration : protections, dissipation) ; remplacée par les Traditions en Remaster.",
        "details": "Modern Wizards use Curriculum Arcane Schools (Boundaries / Battle Magic) rather than the 8 legacy schools.",
        "detailsFr": "Les Magiciens Remaster utilisent les Écoles de Curriculum plutôt que les 8 écoles classiques.",
        "example": "Shield, Dispel Magic, and Mystic Armor dropped the Abjuration trait in Player Core 1.",
        "exampleFr": "Shield et Dispel Magic n'utilisent plus le tag Abjuration depuis Player Core 1."
    },
    "conjuration": {
        "desc": "Legacy spell school of summoning, creation, and teleportation.",
        "descFr": "Ancienne école de magie (Invocation, téléportation et création).",
        "details": "Modern Remaster equivalents carry Summon/Teleportation traits without the old Conjuration tag.",
        "detailsFr": "Les sorts d'invocation et téléportation portent désormais directement les traits Summon/Teleportation.",
        "example": "Summon Animal and Translocate originate from the legacy Conjuration school.",
        "exampleFr": "Summon Animal et Translocate proviennent de l'ancienne école d'Invocation."
    },
    "divination": {
        "desc": "Legacy spell school of scrying, foresight, detection, and secrets.",
        "descFr": "Ancienne école de magie (Divination : prémonition, détection, secrets).",
        "details": "Modern equivalents carry Detection, Prediction, Revelation, or Scrying traits instead.",
        "detailsFr": "Remplacée par les traits directs Detection, Prediction et Scrying.",
        "example": "Sure Strike (formerly True Strike) and Detect Magic used to carry Divination.",
        "exampleFr": "Detect Magic et Sure Strike portaient autrefois le trait Divination."
    },
    "enchantment": {
        "desc": "Legacy spell school of mind control, fear, inspiration, and compulsion.",
        "descFr": "Ancienne école de magie (Enchantement : influence mentale, charme, terreur).",
        "details": "Modern Remaster spells rely directly on Mental, Emotion, Fear, or Linguistic traits.",
        "detailsFr": "Remplacée par Mental, Emotion et Fear directement sur chaque sort.",
        "example": "Command, Fear, and Courageous Anthem used the Enchantment school pre-Remaster.",
        "exampleFr": "Command et Fear portaient le trait Enchantment avant le Remaster."
    },
    "evocation": {
        "desc": "Legacy spell school of raw elemental blasts, force, and energy projection.",
        "descFr": "Ancienne école de magie (Évocation : explosions élémentaires et énergie pure).",
        "details": "Modern blasting spells carry Fire, Cold, Force, Sonic, or Electricity directly without Evocation.",
        "detailsFr": "Les sorts offensifs portent directement les traits d'énergie (Fire, Force, Cold).",
        "example": "Fireball and Force Barrage used to carry the Evocation trait.",
        "exampleFr": "Boule de feu portait le trait Evocation avant le Remaster."
    },
    "necromancy": {
        "desc": "Legacy spell school governing life force, vitality/void healing, curses, and undead.",
        "descFr": "Ancienne école de magie (Nécromancie : énergie vitale/néant, soins, malédictions, morts-vivants).",
        "details": "In Remaster, healing Heal spells are simply Vital/Healing (not 'Necromancy'), and Void harms living!",
        "detailsFr": "En Remaster, Heal est Vital/Healing et Harm est Void sans étiquette Nécromancie confuse.",
        "example": "Both Harm and Heal carried Necromancy pre-Remaster—often surprising new players!",
        "exampleFr": "Même le sort Heal portait l'étiquette Necromancy avant le Remaster."
    },
    "transmutation": {
        "desc": "Legacy spell school altering matter, bodies, size, haste, and polymorph shapes.",
        "descFr": "Ancienne école de magie (Transmutation : altération physique, Hâte, métamorphose).",
        "details": "Modern equivalents use Morph, Polymorph, or Earth/Plant traits directly.",
        "detailsFr": "Remplacée par Morph, Polymorph et les traits d'action ciblés.",
        "example": "Haste, Enlarge, and Animal Form dropped the Transmutation trait in Player Core 1.",
        "exampleFr": "Haste et Enlarge ont abandonné l'étiquette Transmutation en Remaster."
    },
    # Key Monster & Creature Traits
    "astral": {
        "desc": "Creatures native to the Astral Plane (thought-planes, soul-streams, outer expanses); Recall Knowledge: Occultism or Religion.",
        "descFr": "Créatures originaires du Plan Astral ; identifiées généralement par Occultisme ou Religion.",
        "details": "Often tied to psychic projection, silver cords, or outer-sphere travelers.",
        "detailsFr": "Liées au royaume des âmes, des songes et de la projection mentale.",
        "example": "Astral Devas and Psychic projections traverse the silver sea.",
        "exampleFr": "Les voyageurs astraux utilisent Occultisme/Religion pour Recall Knowledge."
    },
    "dream": {
        "desc": "Phenomenon or entity native to the Dimension of Dreams; Recall Knowledge: Occultism.",
        "descFr": "Entité ou magie issue de la Dimension des Rêves ; identifiée avec Occultisme.",
        "details": "Interacts with Sleep, Mental, and Nightmare abilities.",
        "detailsFr": "Interagit fréquemment avec Sleep, Mental et Nightmare.",
        "example": "Animus Shades and Dream Spiders haunt sleeping camps with Mental hazards.",
        "exampleFr": "Les entités Dream frappent souvent via le sommeil et l'esprit."
    },
    "ethereal": {
        "desc": "Exists on or slips into the Ethereal Plane overlapping the Material world.",
        "descFr": "Existe ou se déplace dans le Plan Éthéré superposé au monde matériel.",
        "details": "Force effects (Force Barrage!) cross cleanly onto Ethereal targets while solid walls fail to stop them.",
        "detailsFr": "Les effets de Force traversent entre Plan Matériel et Plan Éthéré.",
        "example": "A Phase Spider Jaunts Ethereal between strikes—counter it with Readied Strikes or Force spells!",
        "exampleFr": "Une Araignée de phase bascule dans l'Éthéré ; utilisez Force ou une frappe préparée (Ready) !"
    },
    "nightmare": {
        "desc": "Dark dream/terror entity harnessing dread, sleep trauma, and Frightened conditions.",
        "descFr": "Entité ou effet issu des cauchemars, exploitant peur et sommeil.",
        "details": "Commonly carries Mental + Emotion + Fear synergies.",
        "detailsFr": "Forte synergie avec Terreur (Fear) et dégâts Mentaux.",
        "example": "Nightmare mounts and Night Hags torment victims in sleep to inflict Drained.",
        "exampleFr": "Les Guenaudes nocturnes exploitent la Dimension des Cauchemars durant le sommeil."
    },
    "shade": {
        "desc": "Netherworld soul-remnant (Remaster Velstrac/Shadow afterlife echoes) native to the Netherworld.",
        "descFr": "Écho d'âme ombreuse originaire du Monde d'Ombre / Netherworld (Remaster).",
        "details": "Recall Knowledge: Religion or Occultism; strongly tied to Void and Shadow powers.",
        "detailsFr": "S'identifie avec Religion ou Occultisme ; lié à Void et Shadow.",
        "example": "Shades lurk in shadow-drenched crypts with stealth and Cold/Void attacks.",
        "exampleFr": "Les Shades hantent les cryptes ombragées avec discrétion et énergie du Néant."
    },
    "time": {
        "desc": "Entity or chronomancy tied to the Dimension of Time (Time Dragons, Hounds of Tindalos, Time Sense).",
        "descFr": "Entité ou magie temporelle liée à la Dimension du Temps (Dragons du temps, chronomancie).",
        "details": "Features Slow/Quicken tampering, age manipulation, or Initiative rewinds.",
        "detailsFr": "Manipule Haste/Slow, Initiative ou boucles temporelles.",
        "example": "A Time Dragon rewinds an unfavorable round or breathes temporal decay!",
        "exampleFr": "Un Dragon du temps manipule l'Initiative ou vieillit ses proies par son souffle."
    },
    "ghost": {
        "desc": "Incorporeal Undead bound to an unfinished site/emotion; almost always reforms in days unless put to rest!",
        "descFr": "Mort-vivant Incorporel lié à un lieu ou serment non résolu ; se reforme tant qu'on n'apaise pas son lien.",
        "details": "Recall Knowledge: Religion. Immune to Precision & Non-magical attacks hurt half/resist strongly unless Ghost Touch / Force / Vitality!",
        "detailsFr": "Recall Knowledge : Religion. Résistant à tout sauf Ghost Touch, Force ou Vitalité, et renaît après quelques jours si non apaisé !",
        "example": "Destroying a Ghost Commoner with swords only dismisses it for 2d4 days unless you bury its stolen heirloom!",
        "exampleFr": "Tuer un Fantôme au combat ne le bannit que temporairement tant que son fardeau n'est pas résolu."
    },
    "genie": {
        "desc": "Elemental noble spirits (Djinni, Efreeti, Marid, Shaitan, Janni); Recall Knowledge: Arcana or Nature.",
        "descFr": "Esprits nobles élémentaires (Djinn, Éfrit, Maride, Shaitan) ; identifiés avec Arcane ou Nature.",
        "details": "Often possess Plane Shift/Wish lore, innate elemental spells, and diplomatic Pride.",
        "detailsFr": "Maîtres élémentaires doués de magie innée, souvent ouverts à la négociation autant qu'au duel.",
        "example": "An Efreeti (Fire Genie) hurls scorching rays and laughs off all Fire damage (Immune!).",
        "exampleFr": "Un Éfrit est totalement immunisé au Feu et manie une puissante magie élémentaire."
    },
    "hag": {
        "desc": "Cruel fey/humanoid coven witches (Annis, Green, Sea, Night Hag); Recall Knowledge: Occultism or Society.",
        "descFr": "Sorcières cruelles capables de former des Covens (Assemblées) ; identifiées par Occultisme ou Société.",
        "details": "When 3 Hags unite within 30 ft in a Coven, they unlock shared high-rank spells like Wall of Thorns, Nightmare, and Scrying!",
        "detailsFr": "Trois Guenaudes réunies en Coven partagent de redoutables sorts rituels à distance.",
        "example": "Disrupt a Hag Coven immediately—dropping even 1 Hag breaks their shared high-rank Coven magic!",
        "exampleFr": "Abattez ou séparez l'une des trois Guenaudes pour briser immédiatement la magie du Coven !"
    },
    "werecreature": {
        "desc": "Shapeshifting lycanthrope (Werewolf, Wererat, Werebear); Weak to Silver, Curse transmitted by Moon Frenzy.",
        "descFr": "Lycanthrope métamorphe (Loup-garou, Rat-garou, Ours-garou) ; faible à l'Argent (Silver).",
        "details": "Recall Knowledge: Nature (or Occultism). Carry Silver weapons to trigger devastating Weakness Silver!",
        "detailsFr": "Recall Knowledge : Nature. L'Argent déclenche une faiblesse critique sur leur régénération/PV.",
        "example": "A Silver-edged longsword tears through a Werewolf's HP with +5/+10 Weakness Silver bonus damage!",
        "exampleFr": "Une lame en Argent inflige d'énormes dégâts bonus contre la faiblesse d'un Loup-garou."
    },
    "goblin": {
        "desc": "Chaotic, inventive humanoid/ancestry family (Goblin Warrior, Pyromancer, Commando); identified with Society.",
        "descFr": "Famille humanoïde inventive et chaotique (Gobelins) ; identifiée avec Société.",
        "details": "Goblins love fire, stealthy Scuttle [R] teamwork, and improvised alchemical gear.",
        "detailsFr": "Adorent le feu, la ruse et le travail en nuée rapide.",
        "example": "Goblin Warriors use Goblin Scuttle [R] to step into flank the moment an ally ends adjacent!",
        "exampleFr": "Les Gobelins utilisent Scuttle [R] pour prendre en tenaille dès qu'un allié approche."
    },
    "kobold": {
        "desc": "Cunning trap-loving draconic kin (Kobold Scout, Dragon Mage); identified with Society.",
        "descFr": "Parenté draconique rusée maîtresse des embuscades et pièges (Kobolds) ; identifiée avec Société.",
        "details": "Kobolds fight dirty—using Hurried Retreat, traps, and Flank sneak attacks.",
        "detailsFr": "Évitent les duels frontaux : pièges, frappes furtives et repli rapide.",
        "example": "Lure carefully in Kobold warrens: every innocent hallway hides a Tripwire Snare!",
        "exampleFr": "Les terriers Kobolds regorgent de pièges et d'attaques sournoises en meute."
    },
    "dinosaur": {
        "desc": "Prehistoric primal reptiles (Velociraptor, Triceratops, T-Rex); Recall Knowledge: Nature.",
        "descFr": "Reptiles préhistoriques (Vélociraptor, Tricératops, T-Rex) ; identifiés avec Nature.",
        "details": "Usually pack massive raw Strength, Swallow Whole, Trample, or Pack Attack.",
        "detailsFr": "Forcent le respect par Charges écrasantes (Trample), Gobage ou attaques en meute.",
        "example": "A T-Rex (Animal, Dinosaur) can Snatch and Swallow Whole an unwary frontliner!",
        "exampleFr": "Un Tyrannosaure combine haute Force et Swallow Whole contre la première ligne."
    },
    "lizardfolk": {
        "desc": "Iruxi/Lizardfolk amphibious reptile warriors & mystics; Recall Knowledge: Society.",
        "descFr": "Hommes-lézards Iruxi amphibies, guerriers et mystiques ; identifiés avec Société.",
        "details": "Strong Athletics swimmers with claws, tails, and bone magic.",
        "detailsFr": "Excellents nageurs dotés d'attaques naturelles (griffes, queue).",
        "example": "Iruxi Defenders ambush from marsh reeds using natural Claw + Tail versatility.",
        "exampleFr": "Les Hommes-lézards excellent dans les combats de marais."
    },
    "mummy": {
        "desc": "Desiccated embalmed Undead (Mummy Guardian, Pharaoh); Weak to Fire, inflicts Mummy Rot curse!",
        "descFr": "Mort-vivant embaumé (Momie) ; faible au Feu et porteur de la malédiction Mummy Rot !",
        "details": "Recall Knowledge: Religion. Fire torches/spells exploit steep Weakness Fire, while Despair aura paralyzes cowards.",
        "detailsFr": "Recall Knowledge : Religion. Utilisez du Feu contre sa faiblesse majeure et méfiez-vous de son aura de Désespoir.",
        "example": "Ignition or Alchemist's Fire melts a Mummy Guardian fast thanks to Weakness Fire 5–10!",
        "exampleFr": "Le Feu (Ignition, Feu grégeois) fait fondre la Momie grâce à sa forte Faiblesse Feu."
    },
    "duskwalker": {
        "desc": "Versatile Heritage of psychopomp-touched mortals reborn near the Boneyard; resists Void and guards the cycle of death.",
        "descFr": "Héritage polyvalent lié aux Psychopompes, résistant au Néant et gardien du cycle des âmes.",
        "details": "Gains natural Ghost Touch weapons via feats and anti-Undead senses.",
        "detailsFr": "Débloque aisément Ghost Touch et des dons contre les morts-vivants.",
        "example": "A Duskwalker Fighter ignores an Undead Shadow's resistance using Ghost Hunter feats.",
        "exampleFr": "Un Duskwalker débloque des capacités naturelles pour contrer les morts-vivants."
    },
    "dhampir": {
        "desc": "Half-vampire Versatile Heritage healed by Void (Harm) and HARMED by Vitality (Heal) unless taking special feats!",
        "descFr": "Héritage demi-vampire doté de Negative/Void Healing : soigné par Harm/Void et BLESSÉ par Heal !",
        "details": "CRITICAL party rule: tell your Cleric before session 1 if you play a Dhampir, or Heal spells won't save you!",
        "detailsFr": "Attention en groupe : un sort de Heal ne soigne PAS un Dhampir (il lui faut Oil of Unlife, Soothe ou des Potions/Elixirs) !",
        "example": "Soothe (Occult), Elixirs of Life (Alchemical), and Medicine (Treat Wounds) heal a Dhampir cleanly—unlike Vitality spells!",
        "exampleFr": "Soothe, les Élixirs de vie et Médecine soignent le Dhampir normalement, contrairement à Heal."
    },
    "changeling": {
        "desc": "Hag-born Versatile Heritage featuring heterochromatic eyes and uncanny hag-magic feats.",
        "descFr": "Héritage polyvalent issu d'une Guenaude, doté de griffes occultes et de dons étranges.",
        "details": "Connects deeply with Witch, Occult, and hag folklore.",
        "detailsFr": "Forte affinité narrative avec les Sorcières et le folklore occulte.",
        "example": "A Changeling Witch leans into Coven-echoing hexes and Hag Claws.",
        "exampleFr": "Une Sorcière Changeling puise dans son sang occulte sans céder à l'Appel de sa mère."
    },
    "fetchling": {
        "desc": "Kayal/Fetchling ancestry steeped in Netherworld shadow: blends effortlessly into Dim Light and Darkness.",
        "descFr": "Ascendance Kayal liée au Plan de l'Ombre, experte pour disparaître en lumière faible ou obscurité.",
        "details": "Features native Darkvision and shadow-blending stealth feats.",
        "detailsFr": "Possède Vision dans le noir et dons de camouflage dans les ombres.",
        "example": "A Fetchling Rogue drops from Dim Light with Shadow Blending to boost Concealed miss chances.",
        "exampleFr": "Un Roublard Fetchling accentue la dissimulation (Concealed) en pénombre."
    }
}

CAT_LABELS_FR = {
    "Action & Combat": "Actions & Combat",
    "Affliction Traits": "Afflictions",
    "Alignment Traits": "Alignement (Legacy)",
    "Ancestry Traits": "Ascendances & Héritages",
    "AP-Specific Traits": "Campagnes (AP)",
    "Armor & Gear": "Armures & Équipement",
    "Armor Traits": "Armures",
    "Class Traits": "Classes",
    "Class-Specific Traits": "Mécaniques de Classe",
    "Condition & Effect": "États & Effets",
    "Creature & Misc": "Créatures & Rareté",
    "Creature Families": "Familles de Créatures",
    "Creature Type Traits": "Types de Créatures",
    "Elemental & Energy": "Éléments & Énergies",
    "Elemental Traits": "Éléments",
    "Energy Traits": "Énergies",
    "Equipment Traits": "Équipement",
    "Feat Traits": "Dons",
    "Hazard Traits": "Périls & Pièges",
    "Kingdom Traits": "Royaume (Kingmaker)",
    "Kingdom—Event Traits": "Royaume — Événements",
    "Kingdom—Settlement Traits": "Royaume — Cités",
    "Kingdom—Warfare Traits": "Royaume — Guerre",
    "Magic & Spellcasting": "Magie & Sorts",
    "Mechanics Traits": "Mécaniques Générales",
    "Monster Traits": "Monstres & Familles",
    "Mythic Traits": "Mythique",
    "Other Rules": "Autres Règles & Zones",
    "Planar Traits": "Plans & Gravité",
    "Poison Traits": "Poisons",
    "Rarity Traits": "Rareté",
    "Sanctification & Alignment": "Sanctification & Traditions",
    "School Traits": "Écoles de Magie (Legacy)",
    "Sense Traits": "Sens & Perception",
    "Settlement Traits": "Localités",
    "Shield Traits": "Boucliers",
    "Siege-Weapon Traits": "Armes de Siège",
    "Tradition Traits": "Traditions Magiques",
    "Variant Rules Traits": "Règles Optionnelles",
    "Weapon & Attack": "Armes & Attaques",
    "Weapon Traits": "Armes"
}


def fallback_desc(name, primary_cat, all_cats):
    c = primary_cat
    if c == "Ancestry Traits":
        return (
            f"Ancestry or heritage trait marking creatures, feats, and equipment tied to {name}.",
            f"Trait d'ascendance ou d'héritage identifiant les créatures, dons et équipements liés à {name}."
        )
    if c == "Class Traits":
        return (
            f"Class trait indicating feats, focus spells, or gear belonging to the {name} class.",
            f"Trait de classe indiquant les dons, sorts de focus ou équipements propres à la classe {name}."
        )
    if c == "Class-Specific Traits":
        return (
            f"Specialized class mechanic trait ({name}) governing class-specific actions, stances, or resources.",
            f"Trait mécanique spécifique d'une classe ({name}) régissant des actions ou ressources dédiées."
        )
    if c in ("Monster Traits", "Creature Type Traits"):
        return (
            f"Creature family or subtype trait ({name}) indicating shared anatomy, immunities, or Recall Knowledge skill.",
            f"Trait de famille ou sous-type de créature ({name}) indiquant anatomie, immunités ou compétence Recall Knowledge."
        )
    if c == "Planar Traits":
        return (
            f"Planar environment trait ({name}) defining gravity, time flow, magic rules, or elemental properties of a plane.",
            f"Trait planaire ({name}) définissant gravité, flux temporel ou règles environnementales d'un plan."
        )
    if c.startswith("Kingdom"):
        return (
            f"Kingmaker Kingdom-turn subsystem trait ({name}) for {c.replace(' Traits', '')} management.",
            f"Trait du sous-système de gestion de Royaume (Kingmaker) : {name}."
        )
    if c == "Settlement Traits":
        return (
            f"Settlement scale trait ({name}) indicating town/city population size and maximum purchasable item level.",
            f"Trait de localité ({name}) indiquant la taille de la cité et le niveau maximal d'objets achetables."
        )
    if c == "School Traits":
        return (
            f"Legacy (pre-Remaster) spell school trait ({name}); Remaster uses Tradition and effect traits instead.",
            f"Ancien trait d'école de magie ({name}, pré-Remaster) ; le Remaster utilise Traditions et traits d'effet."
        )
    if c == "Alignment Traits":
        return (
            f"Legacy (pre-Remaster) alignment trait ({name}); replaced by Sanctification (Holy/Unholy) in PF2e Remaster.",
            f"Ancien trait d'alignement ({name}, pré-Remaster) ; remplacé par la Sanctification (Holy/Unholy) en Remaster."
        )
    if c == "Mythic Traits":
        return (
            f"Mythic rules trait ({name}, War of Immortals) for epic mythic callings, destinies, and powers.",
            f"Trait des règles Mythiques ({name}, War of Immortals) pour destinées et pouvoirs épiques."
        )
    if c == "Siege-Weapon Traits":
        return (
            f"Siege-engine trait ({name}) governing crew mounting or portability of heavy siege weapons.",
            f"Trait d'arme de siège ({name}) régissant le montage ou le transport des engins lourds."
        )
    if c == "Variant Rules Traits":
        return (
            f"Optional/Variant rules trait ({name}, GM Core / Secrets of Magic) used when that variant subsystem is active.",
            f"Trait de règle optionnelle ({name}, GM Core) utilisé lorsque le sous-système correspondant est activé."
        )
    if c == "Armor Traits":
        return (
            f"Armor property trait ({name}) modifying Speed, check penalties, Reflex saves, or special armor rules.",
            f"Trait d'armure ({name}) modifiant Vitesse, malus aux tests, sauvegardes ou propriétés spéciales."
        )
    if c == "Shield Traits":
        return (
            f"Shield property trait ({name}) defining special defensive, folding, or offensive shield mechanics.",
            f"Trait de bouclier ({name}) définissant des propriétés défensives, pliables ou offensives."
        )
    if c == "Weapon Traits":
        return (
            f"Weapon trait ({name}) granting special attack, critical, maneuver, or ammunition mechanics.",
            f"Trait d'arme ({name}) offrant une mécanique d'attaque, de critique, de manœuvre ou de munition."
        )
    if c == "Equipment Traits":
        return (
            f"Equipment item category or activation trait ({name}) defining how the item is carried, consumed, or used.",
            f"Trait d'équipement ({name}) précisant la catégorie, le port ou le mode d'activation de l'objet."
        )
    if c == "Feat Traits":
        return (
            f"Feat classification trait ({name}) indicating which feat slot or prerequisite rules apply.",
            f"Trait de classification de don ({name}) indiquant le type d'emplacement ou de prérequis."
        )
    return (
        f"Official Pathfinder 2e trait ({name}) categorized under {', '.join(all_cats)}.",
        f"Trait officiel Pathfinder 2e ({name}) classé sous {', '.join(all_cats)}."
    )


def main():
    with open(AON_HTML, encoding="utf-8", errors="replace") as f:
        html = f.read()

    # Load existing 189 detailed traits from data/compendium.js
    with open(COMPENDIUM_JS, encoding="utf-8") as f:
        comp_txt = f.read()
    start = comp_txt.index("window.PF2E_DATA.TRAITS_DATA = [") + len("window.PF2E_DATA.TRAITS_DATA = ")
    end = comp_txt.index("];", start) + 1
    comp_traits = json.loads(comp_txt[start:end])

    comp_by_base = {}
    for tr in comp_traits:
        base = re.sub(r"\s*\([^)]+\)", "", tr["name"]).strip().lower()
        comp_by_base[base] = tr

    # Parse AoN HTML
    i1 = html.index('<span class="trait"')
    i2 = html.rindex('<span class="trait"')
    chunk = html[i1:i2 + 200]
    parts = re.split(r'(<h2 class="title">.*?</h2>)', chunk, flags=re.S)

    intro_links = re.findall(r'<a href="(https://2e\.aonprd\.com/Traits\.aspx\?ID=(\d+))">([^<]+)</a>', parts[0], re.S)
    aon_by_id = {}
    for url, tid, name in intro_links:
        clean_name = name.strip()
        aon_by_id[tid] = {
            "aonId": int(tid),
            "id": re.sub(r"[^a-z0-9]+", "-", clean_name.lower()).strip("-"),
            "name": clean_name,
            "url": url,
            "aonCats": []
        }

    for idx in range(1, len(parts), 2):
        cat = re.sub(r"<[^>]+>", "", parts[idx]).strip()
        body = parts[idx + 1] if idx + 1 < len(parts) else ""
        items = re.findall(r'<a href="(https://2e\.aonprd\.com/Traits\.aspx\?ID=(\d+))">([^<]+)</a>', body, re.S)
        for _, tid, _ in items:
            if tid in aon_by_id and cat not in aon_by_id[tid]["aonCats"]:
                aon_by_id[tid]["aonCats"].append(cat)

    # Priority order for picking a trait's primary category
    PRIORITY = [
        "Mechanics Traits", "Weapon Traits", "Armor Traits", "Shield Traits",
        "Tradition Traits", "Energy Traits", "Elemental Traits",
        "Affliction Traits", "Poison Traits", "Hazard Traits", "Sense Traits",
        "Rarity Traits", "Equipment Traits", "Feat Traits", "Class-Specific Traits",
        "Creature Type Traits", "Monster Traits", "Ancestry Traits", "Class Traits",
        "Alignment Traits", "School Traits", "Planar Traits", "Settlement Traits",
        "Siege-Weapon Traits", "Mythic Traits", "Variant Rules Traits",
        "Kingdom Traits", "Kingdom—Event Traits", "Kingdom—Settlement Traits", "Kingdom—Warfare Traits",
        "AP-Specific Traits"
    ]

    all_entries = []
    matched_comp_bases = set()

    for tid, item in sorted(aon_by_id.items(), key=lambda kv: kv[1]["name"].lower()):
        cats = item["aonCats"] or ["Other Rules"]
        primary = next((p for p in PRIORITY if p in cats), cats[0])
        base = item["name"].lower()

        comp = comp_by_base.get(base)
        if comp:
            matched_comp_bases.add(base)
            entry = {
                "id": comp["id"],
                "aonId": item["aonId"],
                "name": comp["name"],
                "primaryCat": primary,
                "cats": cats,
                "desc": comp["desc"],
                "descFr": comp.get("descFr", comp["desc"]),
                "details": comp.get("details", ""),
                "detailsFr": comp.get("detailsFr", ""),
                "example": comp.get("example", ""),
                "exampleFr": comp.get("exampleFr", ""),
                "url": item["url"],  # exact AoN ID URL!
                "hasDetails": True,
                "legacy": any(c in ("Alignment Traits", "School Traits") for c in cats) or base == "legacy"
            }
        else:
            extra = EXTRA_NOTES.get(item["id"])
            if extra:
                entry = {
                    "id": item["id"],
                    "aonId": item["aonId"],
                    "name": item["name"],
                    "primaryCat": primary,
                    "cats": cats,
                    "desc": extra["desc"],
                    "descFr": extra["descFr"],
                    "details": extra.get("details", ""),
                    "detailsFr": extra.get("detailsFr", ""),
                    "example": extra.get("example", ""),
                    "exampleFr": extra.get("exampleFr", ""),
                    "url": item["url"],
                    "hasDetails": True,
                    "legacy": any(c in ("Alignment Traits", "School Traits") for c in cats) or item["id"] == "legacy"
                }
            else:
                d_en, d_fr = fallback_desc(item["name"], primary, cats)
                entry = {
                    "id": item["id"],
                    "aonId": item["aonId"],
                    "name": item["name"],
                    "primaryCat": primary,
                    "cats": cats,
                    "desc": d_en,
                    "descFr": d_fr,
                    "details": "",
                    "detailsFr": "",
                    "example": "",
                    "exampleFr": "",
                    "url": item["url"],
                    "hasDetails": False,
                    "legacy": any(c in ("Alignment Traits", "School Traits") for c in cats)
                }
        all_entries.append(entry)

    all_entries.sort(key=lambda x: x["name"].lower())

    payload = {
        "aonCount": len(aon_by_id),
        "totalCount": len(all_entries),
        "catLabelsFr": CAT_LABELS_FR,
        "traits": all_entries
    }

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("window.PF2E_DATA = window.PF2E_DATA || {};\n")
        f.write("window.PF2E_DATA.ALL_TRAITS = " + json.dumps(payload, ensure_ascii=False) + ";\n")

    print(f"Generated {OUT_JS}: {len(all_entries)} official AoN traits.")
    detailed_cnt = sum(1 for x in all_entries if x["hasDetails"])
    print(f"With detailed mechanics & examples: {detailed_cnt}")


if __name__ == "__main__":
    main()
