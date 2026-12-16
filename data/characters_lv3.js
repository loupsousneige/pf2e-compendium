window.PF2E_DATA = window.PF2E_DATA || {};
window.PF2E_DATA.LV3_CLASSES = [
  {
    "classId": "alchemist",
    "className": "Alchemist",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=56",
    "tradition": "Non-Magical",
    "classHp": 8,
    "builds": [
      {
        "id": "alchemist-1",
        "buildIdx": 1,
        "classId": "alchemist",
        "className": "Alchemist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=56",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Barnaby Quick-Alembic",
        "level": 3,
        "role": "Support",
        "subclass": "Chirurgeon",
        "ancestry": "Human (Versatile)",
        "bg": "Apothecary",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts (sum +9): Human (+Int, +Dex) + Apothecary (+Int, +Con) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Human + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Studded Leather (or Moderate Drakeheart Mutagen: AC 22): 10 +2 arm. +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+5",
            "rank": "T"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +3 + E +7), Will (Wis +0 + T +5)",
        "attacks": [
          {
            "name": "Moderate Alchemist's Fire (+1 item, Lv 3)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Alchemical",
              "Fire",
              "Splash"
            ],
            "dmg": "2d8 fire + 2 persistent fire + 2 splash (range 20 ft)"
          },
          {
            "name": "Light Crossbow / Dagger",
            "bonus": "+8 (+3 / -2)",
            "traits": [
              "Reload 1",
              "Range 120 ft"
            ],
            "dmg": "1d8 piercing (or Agile Dagger +8: 1d4)"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Assurance (Crafting)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Assurance"
          },
          {
            "label": "Quick Bomber",
            "url": "https://2e.aonprd.com/Search.aspx?q=Quick+Bomber"
          },
          {
            "label": "Treat Wounds",
            "url": "https://2e.aonprd.com/Search.aspx?q=Treat+Wounds"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "6 Versatile Vials (2 regenerated / 10 min), 4 daily Advanced Alchemy items (Moderate Alchemist's Fire, Moderate Drakeheart Mutagen, Black Smear Poison, Minor Elixir of Life).",
        "why": "At <strong>Level 3</strong>, the <strong>Remaster Chirurgeon</strong> unlocks <em>moderate</em> alchemical items and uses <em>Crafting</em> (<strong>+11 Expert</strong>) in place of Medicine for <em>Treat Wounds</em>. With <em>Assurance</em> (<code>10 + 7 = 17</code>), he auto-succeeds the DC 15 check without rolling, while keeping his 6 Versatile Vials ready to heal <code>1d6 HP</code> via <em>Field Vial</em> in <span class='pf-act'>[1]</span>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Quick Bomber</em> (Moderate Alchemist's Fire +9, <code>2d8</code> fire) → <span class='pf-act'>[1]</span> <em>Field Vial</em> (heals <code>1d6 HP</code> to an adjacent ally) → <span class='pf-act'>[1]</span> <em>Step</em> to safety.",
        "sources": [
          {
            "label": "Class: Alchemist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=56"
          },
          {
            "label": "Subclass: Chirurgeon",
            "url": "https://2e.aonprd.com/Search.aspx?q=Chirurgeon"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Barnaby is a soot-smudged, ever-cheerful apothecary draped in a heavy leather apron clinking with stoppered glass vials, brass forceps, and a dog-eared formula ledger. Trained in crowded portside infirmaries rather than ivory academies, he views battlefield trauma as a chemistry puzzle waiting to be solved—patching up bleeding fighters with one hand while lobbing a flask of alchemist's fire with the other. At the table, he plays as the dependable, slightly eccentric team medic who always happens to have the right tincture tucked into an inner pocket.",
        "tactics": "Open fights by assessing whether the party needs immediate elemental fire (Moderate Alchemist's Fire) or defensive prep (Moderate Drakeheart Mutagen for +2 AC). Stay within one Stride of the frontline so you can administer a Chirurgeon Field Vial or Elixir of Life without provoking Reactive Strikes, and throw bombs early in your turn before MAP degrades your attack roll.",
        "strengths": "Reliable non-magical healing between and during combat (Assurance on Expert Crafting auto-passes DC 15 Treat Wounds), unlimited Versatile Vial regeneration every 10 minutes, and effortless elemental weakness exploitation.",
        "weaknesses": "Low Will save (+5 at Lv 3) makes him vulnerable to Fear and mental control; throwing bombs into tight melee requires mindful positioning so splash damage doesn't nick wounded allies.",
        "exploration": "Declare Treat Wounds (using Crafting) immediately after every fight while simultaneously regenerating 2 Versatile Vials every 10 minutes. During travel, use Investigate (Occultism/Crafting) to identify potions, hazards, and strange reagents.",
        "progression": "Prioritize Alchemist Goggles (+1 item bonus to bombs and Crafting), level-appropriate moderate elixirs/mutagens, and the Directional Bombs or Far Lobber feat at Level 4."
      },
      {
        "id": "alchemist-2",
        "buildIdx": 2,
        "classId": "alchemist",
        "className": "Alchemist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=56",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Zara Blackpowder",
        "level": 3,
        "role": "Controller",
        "subclass": "Bomber",
        "ancestry": "Goblin (Charhide)",
        "bg": "Tinker",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Goblin (+Dex, +Cha, +Int, -Wis) + Tinker (+Int, +Dex) + Class (+Int) + 4 Free (+Int, +Dex, +Con, +Con; Wis offset via alternate boosts).",
        "hp": "36 HP",
        "hpNum": 36,
        "hpFormula": "6 Goblin + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5 (Init +7 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+5",
            "rank": "T"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +3 + E +7), Will (Wis +0 + T +5)",
        "attacks": [
          {
            "name": "Moderate Acid / Lightning / Frost Vial (+1 item)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Alchemical",
              "Splash",
              "Range 30 ft"
            ],
            "dmg": "2d6 elemental + 2 splash (can restrict splash to primary target only via Bomber!)"
          },
          {
            "name": "Field Vial (Free Acid Bomb)",
            "bonus": "+8 (+3 / -2)",
            "traits": [
              "Alchemical",
              "Acid",
              "Splash"
            ],
            "dmg": "1d6 acid + 1 splash (unlimited without spending daily slots!)"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Quick Bomber",
            "url": "https://2e.aonprd.com/Search.aspx?q=Quick+Bomber"
          },
          {
            "label": "Far Lobber (30 ft)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Far+Lobber"
          },
          {
            "label": "Burn It! (Goblin Feat)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Burn+It%21"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Studded Leather, Alchemist's Toolkit, 6 Versatile Vials (2+Int), 8 daily Advanced Alchemy consumables (4+Int, Lv ≤ 3: Moderate Frost Vial, Bottled Lightning, Acid Flask, Tanglefoot Bag).",
        "why": "The <strong>Level 3 Bomber</strong> exploits every elemental weakness in the Bestiary (Fire, Cold, Acid, Electricity) and can limit splash damage to the primary target so melee allies stay safe. <em>Far Lobber</em> extends her bomb range increment to 30 ft with no penalty.",
        "turn": "<span class='pf-act'>[1]</span> <em>Recall Knowledge</em> (Arcana/Crafting) to spot a weakness → <span class='pf-act'>[1]</span> <em>Quick Bomber</em> (Moderate Frost Vial: <code>2d6</code> cold and -10 ft Speed) → <span class='pf-act'>[1]</span> <em>Quick Bomber</em> (Moderate Bottled Lightning: makes target Off-Guard!).",
        "sources": [
          {
            "label": "Class: Alchemist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=56"
          },
          {
            "label": "Subclass: Bomber",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bomber"
          },
          {
            "label": "Ancestry: Goblin",
            "url": "https://2e.aonprd.com/Search.aspx?q=Goblin"
          }
        ],
        "bio": "Zara is a grinning, scorch-marked Charhide goblin wearing oversized brass goggles and a bandolier packed with rattling glass spheres of frost, lightning, and smoking acid. Having accidentally leveled two workshops before discovering adventuring pays better than municipal demolition, she treats every monster as a live-fire test subject for her newest elemental blends. Boisterous and fearless around open flames, she delights in yelling tactical warnings seconds before turning an enemy cluster into smoking craters.",
        "tactics": "Lead with Recall Knowledge (Arcana/Crafting) to pinpoint an enemy's elemental weakness, then use Quick Bomber to create and hurl matching bombs from 30 ft away (Far Lobber). Use Bottled Lightning to inflict Off-Guard for your melee strikers, Frost Vials to slow charging brutes by 10 ft, and your Bomber field ability to restrict splash strictly to the primary target whenever allies are adjacent.",
        "strengths": "Triggers virtually every elemental weakness (fire, cold, acid, electricity) on demand, guarantees splash damage even on a regular miss, and debuffs enemy AC/Speed from safe mid-range.",
        "weaknesses": "Relies on Dexterity (+3) rather than a +4 attack stat, so bomb accuracy lags slightly behind dedicated archers; low Will save and modest HP require staying behind the tank.",
        "exploration": "Use Search or Investigate while scouting traps and clockwork mechanisms (Thievery +8, Stealth +8), and spend every 10-minute breather regenerating Versatile Vials and crafting extra specialty bombs.",
        "progression": "Grab Calculated Splash (Lv 4) to add your +4 Int modifier directly to every bomb's splash damage, plus +1 armor potency at Level 5."
      },
      {
        "id": "alchemist-3",
        "buildIdx": 3,
        "classId": "alchemist",
        "className": "Alchemist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=56",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Malcor Sweet-Venom",
        "level": 3,
        "role": "Striker",
        "subclass": "Mutagenist",
        "ancestry": "Orc (Hold-Scarred)",
        "bg": "Field Medic / Mad Savant",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+3",
          "Dex": "+1",
          "Con": "+2",
          "Int": "+3",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Orc (+Str, +Con) + Background (+Int, +Con) + Class (+Int) + 4 Free (+Str, +Str, +Int, +Dex). Hybrid Str +3 / Int +3 build.",
        "hp": "45 HP",
        "hpNum": 45,
        "hpFormula": "12 Orc + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft",
        "dc": "DC 18",
        "dcFormula": "10 + Int +3 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "E"
          },
          "Will": {
            "val": "+5",
            "rank": "T"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +1 + E +7), Will (Wis +0 + T +5)",
        "attacks": [
          {
            "name": "Bestial Jaws (Moderate Bestial Mutagen, +2 item!)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Unarmed",
              "Mutagen +2"
            ],
            "dmg": "1d10+3 piercing (huge +2 item bonus already at Level 3!)"
          },
          {
            "name": "Bestial Claws (Moderate Bestial Mutagen, Agile)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Unarmed"
            ],
            "dmg": "1d8+3 slashing"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Revivifying Mutagen",
            "url": "https://2e.aonprd.com/Search.aspx?q=Revivifying+Mutagen"
          },
          {
            "label": "Orc Ferocity",
            "url": "https://2e.aonprd.com/Search.aspx?q=Orc+Ferocity"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Breastplate, Alchemist's Toolkit, 5 Versatile Vials (2+Int), 7 daily Advanced Alchemy consumables (4+Int, Lv ≤ 3: Moderate Bestial Mutagen [+2 unarmed & Athletics when active], Moderate Juggernaut Mutagen).",
        "why": "At <strong>Level 3</strong>, the <em>Moderate Bestial Mutagen</em> (Level 3 item) grants a massive <strong>+2 item bonus</strong> to unarmed Strikes (+10 to hit!) and <strong>Athletics (+12 Expert)</strong>! His Mutagenist <em>Field Vial</em> lets him temporarily suppress the mutagen's -1 AC drawback during dangerous turns.",
        "turn": "<span class='pf-act'>[1]</span> <em>Grapple</em> or <em>Trip</em> (Athletics +12!) → <span class='pf-act'>[1]</span> <em>Bestial Claws</em> (+6 Agile vs Off-Guard target) → <span class='pf-act'>[1]</span> <em>Field Vial</em> (ignores the mutagen's AC penalty for 1 round).",
        "sources": [
          {
            "label": "Class: Alchemist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=56"
          },
          {
            "label": "Subclass: Mutagenist",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mutagenist"
          },
          {
            "label": "Ancestry: Orc",
            "url": "https://2e.aonprd.com/Search.aspx?q=Orc"
          }
        ],
        "bio": "Malcor is a hulking, vein-traced orcish savant whose heavy coat conceals syringes, glowing amber mutagens, and anatomical sketches scrawled in jagged handwriting. Fascinated by the limits of mortal flesh, he uses himself as his own primary experiment—swallowing a volatile Bestial Mutagen mid-stride as his jaw lengthens, nails thicken into iron-hard claws, and muscles ripple beneath his breastplate. Gruff and intensely pragmatic, he cares little for magical orthodoxy when raw alchemy lets him wrestle giants bare-handed.",
        "tactics": "Drink a Moderate Bestial Mutagen before combat (or on Turn 1) to lock in a huge +2 item bonus to unarmed attacks and Athletics (+12 at Lv 3!). Open with Grapple or Trip to shut down dangerous foes, follow with Agile Bestial Claws at reduced MAP, and spend a Mutagenist Field Vial to temporarily cancel the mutagen's -1 AC drawback whenever you expect heavy retaliation.",
        "strengths": "Hits Athletics +12 and unarmed +10 at Level 3 thanks to Level 3 moderate mutagens (+2 item bonus!), high HP pool with Orc Ferocity, and emergency healing via Revivifying Mutagen.",
        "weaknesses": "Bestial Mutagen imposes -1 AC and -2 Reflex unless suppressed; lower Will save (+5) and reliance on melee range mean he needs support against spellcasters.",
        "exploration": "Act as the party's heavy lifter, door-breaker, and Crafting specialist while keeping spare Juggernaut and Cognitive mutagens ready to hand out to allies before tough rooms.",
        "progression": "Acquire +1 Handwraps of Mighty Blows (for Striking at Lv 4 to double unarmed dice!), and pick up Feral Mutagen (Lv 8) to upgrade claws/jaws and gain Deadly d10."
      }
    ]
  },
  {
    "classId": "animist",
    "className": "Animist",
    "source": "War of Immortals",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=64",
    "tradition": "Divine",
    "classHp": 8,
    "builds": [
      {
        "id": "animist-1",
        "buildIdx": 1,
        "classId": "animist",
        "className": "Animist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=64",
        "sourceBook": "War of Immortals",
        "tradition": "Divine",
        "name": "Yuna Mist-Dancer",
        "level": 3,
        "role": "Controller",
        "subclass": "Liturgist",
        "ancestry": "Elf (Ancient)",
        "bg": "Fortune Teller",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+4",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Fortune Teller (+Wis, +Con) + Class (+Wis) + 4 Free (+Wis, +Dex, +Dex, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+9",
        "percRank": "T",
        "percFormula": "Wis +4 + T +5",
        "speed": "30 ft (35 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +3 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "Earth's Bile (Rank 2 Vessel Spell)",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Fire",
              "Emanation"
            ],
            "dmg": "1d4 fire + 1d4 bludgeoning + 1 persistent fire in a 10-ft burst (range 30 ft, basic Reflex DC 19) every turn you Sustain!"
          },
          {
            "name": "Electric Arc (Apparition Cantrip, Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Electricity",
              "2 Targets"
            ],
            "dmg": "3d4 electricity to 2 targets within 30 ft (basic Reflex DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Religion",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Performance",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Circle of Spirits",
            "url": "https://2e.aonprd.com/Search.aspx?q=Circle+of+Spirits"
          },
          {
            "label": "Apparition's Enhancement",
            "url": "https://2e.aonprd.com/Search.aspx?q=Apparition%27s+Enhancement"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Studded Leather, 2 Attuned Apparitions (Steward of Stone & Fire + Custodian of Groves & Gardens), 2+2 Rank 1 & 1+1 Rank 2 spells, Minor Healing Potion.",
        "why": "At <strong>Level 3</strong>, the <strong>Liturgist</strong> unlocks <strong>Rank 2 spells</strong> in both Prepared Divine slots (<em>Heal</em>, <em>Cleanse Affliction</em>) and Spontaneous Apparition slots (<em>Floating Flame</em>), while scorching nearby foes every turn with <em>Earth's Bile</em>.",
        "turn": "<span class='pf-act'>[1]</span> Cast/Sustain <em>Earth's Bile</em> (<code>2d4</code> fire area, DC 19) → <span class='pf-act'>[2]</span> <em>Electric Arc</em> (<code>3d4</code> on 2 foes) or <em>Floating Flame</em> (<code>3d6</code> fire).",
        "sources": [
          {
            "label": "Class: Animist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=64"
          },
          {
            "label": "Subclass: Liturgist",
            "url": "https://2e.aonprd.com/Search.aspx?q=Liturgist"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Yuna is a serene, silver-haired Ancient Elf draped in layered indigo silks edged with tiny brass bells that chime softly as she glides across stone and grass alike. Raised among mist-shrouded spirit shrines, she converses effortlessly with lingering elemental wisps and ancestral echoes—inviting them to dance through her voice and footsteps each dawn. Calm, poetic, and quietly observant, she brings an otherworldly grace to the party while conjuring searing spiritual flames the instant danger closes in.",
        "tactics": "Keep your primary Vessel Spell (Earth's Bile) roaring every round by spending [1] to Sustain it (dealing area fire damage in a 10-ft emanation), then layer a 2-action Electric Arc or Floating Flame on top. Leverage your 30–35 ft Elven Speed to skirt the edges of melee so your aura catches multiple foes without leaving you flanked, and pivot to prepared Divine Heal slots whenever an ally drops below half HP.",
        "strengths": "Extraordinary daily versatility blending prepared Divine support with spontaneous Apparition blasting, repeatable AoE Focus damage via Earth's Bile, and top-tier Fortitude/Will saves.",
        "weaknesses": "Modest HP (33 at Lv 3) and Trained Reflex make her vulnerable to burst area effects; tight action economy when both moving and Sustaining Vessel Spells before Liturgist's Level 9 free-Sustain upgrade.",
        "exploration": "Declare Detect Magic or Investigate (Religion +11, Occultism +6) to sense haunts and lingering spirits, and always Refocus 10 minutes after fights while adjusting attuned Apparitions if the dungeon's threats shift.",
        "progression": "Take Apparition's Enhancement and a Staff of Fire or Healing at Lv 4–5, plus +1 Studded Leather for AC scaling."
      },
      {
        "id": "animist-2",
        "buildIdx": 2,
        "classId": "animist",
        "className": "Animist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=64",
        "sourceBook": "War of Immortals",
        "tradition": "Divine",
        "name": "Korrak Spirit-Breaker",
        "level": 3,
        "role": "Defender",
        "subclass": "Vanguard",
        "ancestry": "Orc (Hold-Scarred)",
        "bg": "Warrior",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+3",
          "Dex": "+1",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+3",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Orc (+Str, +Con) + Warrior (+Str, +Wis) + Class (+Wis) + 4 Free (+Str, +Wis, +Con, +Dex).",
        "hp": "42 HP",
        "hpNum": 42,
        "hpFormula": "12 Orc + 3×(8 Cl. + 2 Con)",
        "ac": "20 (22)",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+8",
        "percRank": "T",
        "percFormula": "Wis +3 + T +5",
        "speed": "25 ft",
        "dc": "DC 18",
        "dcFormula": "10 + Wis +3 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+10",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +1 + T +5), Will (Wis +3 + E +7)",
        "attacks": [
          {
            "name": "+1 War Lance (Under Embodiment of Battle)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Reach",
              "Magical"
            ],
            "dmg": "1d8+3 piercing (+1 status to hit & +1 status to damage from Vessel Spell; −2 status to spell attack/DC while active)"
          },
          {
            "name": "Reactive Strike (via Embodiment of Battle!)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Reaction"
            ],
            "dmg": "Grants Reactive Strike at 10-ft reach as long as the Vessel Spell is Sustained!"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Embodiment of Battle",
            "url": "https://2e.aonprd.com/Search.aspx?q=Embodiment+of+Battle"
          },
          {
            "label": "Orc Ferocity",
            "url": "https://2e.aonprd.com/Search.aspx?q=Orc+Ferocity"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "+1 War Lance, Breastplate, Steel Shield, Apparition Witness to Ancient Battles (grants martial weapon proficiency!).",
        "why": "The <strong>Level 3 Vanguard</strong> turns the Animist into a genuine front-liner via the <em>Embodiment of Battle</em> vessel spell: +1 status to attacks, +2 status to damage, and <strong>Reactive Strike</strong> at 10-ft reach, all while keeping Rank 2 <em>Heal</em> slots ready.",
        "turn": "<span class='pf-act'>[1]</span> Sustain <em>Embodiment of Battle</em> → <span class='pf-act'>[1]</span> <em>Strike</em> at 10-ft reach (+10 with status bonus, <code>1d8+5</code>) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 22).",
        "sources": [
          {
            "label": "Class: Animist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=64"
          },
          {
            "label": "Subclass: Vanguard",
            "url": "https://2e.aonprd.com/Search.aspx?q=Vanguard"
          },
          {
            "label": "Ancestry: Orc",
            "url": "https://2e.aonprd.com/Search.aspx?q=Orc"
          }
        ],
        "bio": "Korrak is a scarred, broad-shouldered orc veteran who carries a notched war lance wrapped in braided prayer cords and ancestral bone talismans. After surviving a catastrophic border siege where fallen comrades refused to leave him behind, he learned to welcome ancient warrior spirits straight into his sinews—fighting with their combined discipline while channeling restorative prayers between clashes. Stoic and fiercely loyal, he plants himself squarely between monsters and his squishier allies.",
        "tactics": "Activate Embodiment of Battle on Round 1 to unlock martial weapon mastery, +1 status to attacks, +2 status to damage, and 10-ft Reactive Strike! Maintain Embodiment every round ([1]), strike from 10 ft with your +1 War Lance, and Raise your Steel Shield (AC 22) to trigger Shield Block against heavy blows. Save prepared Divine slots for emergency Rank 2 Heals or Bless.",
        "strengths": "Combines a real 10-ft Reach Reactive Strike, AC 22 with Shield Block, 42 HP, and full Divine spellcasting in a single front-line frame.",
        "weaknesses": "Must spend 1 action every round Sustaining Embodiment of Battle (leaving 2 actions for moving, striking, or shielding); Trained Reflex (+6) makes him eat full damage from Reflex blasts.",
        "exploration": "Lead the marching order with Defend (shield already raised for Round 1!) and use Athletics (+10) to clear physical obstacles, then Refocus 10 minutes after combat.",
        "progression": "Pick up a Striking rune at Level 4 (jumping war lance damage to 2d8+5 under Embodiment!) and +1 Breastplate at Level 5."
      },
      {
        "id": "animist-3",
        "buildIdx": 3,
        "classId": "animist",
        "className": "Animist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=64",
        "sourceBook": "War of Immortals",
        "tradition": "Divine",
        "name": "Maelis Soul-Seer",
        "level": 3,
        "role": "Support",
        "subclass": "Shaman",
        "ancestry": "Gnome (Wellspring)",
        "bg": "Hermit",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+4",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Wis, -Str) + Hermit (+Wis, +Con) + Class (+Wis) + 4 Free (+Wis, +Dex, +Dex, +Str offset).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20 (22)",
        "acFormula": "Hide Armor: 10 +3 arm. +2 Dex +5 T (+2 shield/stance)",
        "perc": "+9",
        "percRank": "T",
        "percFormula": "Wis +4 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +2 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "Garden of Healing (Rank 2 Vessel Spell)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Focus",
              "Healing",
              "Vitality"
            ],
            "dmg": "Heals 2d4 HP in a 10-ft emanation every turn you Sustain!"
          },
          {
            "name": "Divine Lance / Rank 2 Heal",
            "bonus": "DC 19",
            "traits": [
              "Divine"
            ],
            "dmg": "3d4 spirit (cantrip) or Heal 2d8+16 HP at 30 ft"
          }
        ],
        "skills": [
          {
            "name": "Medicine",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Spirit Familiar",
            "url": "https://2e.aonprd.com/Search.aspx?q=Spirit+Familiar"
          },
          {
            "label": "Battle Medicine",
            "url": "https://2e.aonprd.com/Search.aspx?q=Battle+Medicine"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Hide Armor, Wooden Shield, Healer's Toolkit, Spirit Familiar, Apparition Custodian of Groves & Gardens, 2+2 Rank 1 & 1+1 Rank 2 spells.",
        "why": "The <strong>Level 3 Shaman</strong> delivers unmatched sustained healing: her <em>Garden of Healing</em> focus spell restores <code>2d4 HP</code> per round to every nearby ally for 1 Sustain action, while her <em>Spirit Familiar</em> delivers touch spells and Expert Medicine (+12) clears <em>Wounded</em> between fights.",
        "turn": "<span class='pf-act'>[1]</span> Sustain <em>Garden of Healing</em> (+<code>2d4 HP</code> area heal) → <span class='pf-act'>[1]</span> <em>Battle Medicine</em> (+12) or <em>Raise a Shield</em> → <span class='pf-act'>[1]</span> <em>Guidance</em> (+1 status to an ally).",
        "sources": [
          {
            "label": "Class: Animist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=64"
          },
          {
            "label": "Subclass: Shaman",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shaman"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Maelis is a mossy-cloaked Wellspring gnome with bright emerald eyes and a shimmering wisp-like spirit familiar perched perpetually on her willow staff. Having spent decades tending forgotten forest shrines where lost souls came to rest, she radiates gentle warmth and endless curiosity toward both the living and the dead. In a party, she acts as the calm, nurturing anchor—knitting wounds shut effortlessly while coaxing shy spirits into revealing hidden secrets.",
        "tactics": "Open tougher battles with Garden of Healing ([2]) to establish a 10-ft healing emanation, then spend just [1] each subsequent turn Sustaining it to restore 2d4 HP to every nearby ally! Pair that single Sustain action with Battle Medicine (+12), Guidance, Raise a Shield (AC 22), or a ranged Divine Lance—reserving your slotted Rank 2 Heals strictly for sudden boss crits.",
        "strengths": "Best sustained party healing at low-to-mid levels without draining spell slots, solid AC 22 with Hide Armor + Wooden Shield, and an active Spirit Familiar for touch-spell delivery and scouting.",
        "weaknesses": "Low offensive weapon threat and 25-ft Speed mean she depends on positioning near melee allies to maximize her 10-ft healing emanation.",
        "exploration": "Handle post-combat recovery via Treat Wounds (Medicine +12) while Refocusing simultaneously, and send your Spirit Familiar ahead to scout darkened doorways safely.",
        "progression": "Grab Continual Recovery and Ward Medic (Medicine skill feats) plus a Staff of Healing at Lv 4 to multiply daily recovery."
      }
    ]
  },
  {
    "classId": "barbarian",
    "className": "Barbarian",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=57",
    "tradition": "Non-Magical",
    "classHp": 12,
    "builds": [
      {
        "id": "barbarian-1",
        "buildIdx": 1,
        "classId": "barbarian",
        "className": "Barbarian",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=57",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Rorek Steel-Fangs",
        "level": 3,
        "role": "Striker",
        "subclass": "Dragon Instinct (Red Dragon)",
        "ancestry": "Orc (Badlands)",
        "bg": "Hunter",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+2",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Orc (+Str, +Con) + Hunter (+Str, +Dex) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Con).",
        "hp": "55 HP",
        "hpNum": 55,
        "hpFormula": "10 Orc + 3×(12 Cl. + 3 Con)",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +2 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Greatsword (Raging)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Versatile P",
              "+1 Rune"
            ],
            "dmg": "1d12+4 slashing + 4 fire (Remaster Rage has NO AC penalty!)"
          },
          {
            "name": "Javelin (Thrown 30 ft)",
            "bonus": "+7 (+2 / -3)",
            "traits": [
              "Thrown 30 ft"
            ],
            "dmg": "1d6+4 piercing"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Sudden Charge",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sudden+Charge"
          },
          {
            "label": "Raging Intimidation",
            "url": "https://2e.aonprd.com/Search.aspx?q=Raging+Intimidation"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Greatsword, Breastplate, 4 Javelins, 55 HP + 6 temp HP while Raging.",
        "why": "In <strong>Remaster</strong>, Rorek enters <strong>Rage as a free action <span class='pf-act'>[F]</span></strong> when rolling Initiative (+6 temp HP, <strong>zero AC penalty</strong>!) and adds <strong>+4 fire damage</strong> to his +1 d12 greatsword. With <em>Fleet</em> (30 ft) and <em>Sudden Charge</em>, he clears 60 ft and Strikes on turn 1.",
        "turn": "Initiative: <span class='pf-act'>[F]</span> <em>Rage</em>. Turn: <span class='pf-act'>[2]</span> <em>Sudden Charge</em> (60 ft + Strike +10, <code>1d12+8</code>) → <span class='pf-act'>[1]</span> <em>Demoralize</em> (gained Rage trait via <em>Raging Intimidation</em>).",
        "sources": [
          {
            "label": "Class: Barbarian",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=57"
          },
          {
            "label": "Subclass: Dragon Instinct",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dragon+Instinct"
          },
          {
            "label": "Ancestry: Orc",
            "url": "https://2e.aonprd.com/Search.aspx?q=Orc"
          }
        ],
        "bio": "Rorek is a towering Badlands orc with braided charcoal hair, red war-paint streaked across his cheekbones, and a massive greatsword whose fuller glows faintly with draconic heat whenever battle erupts. Raised tracking desert drakes and hunting megafauna across sun-baked canyons, he carries the volatile temper of a red dragon in his blood—snapping into fury the instant blades leave scabbards. Direct, loud, and fiercely protective of his pack, he solves complicated problems by cleaving straight through them.",
        "tactics": "Trigger Remaster Quick-Tempered Rage as a free action [F] on Initiative (+6 temp HP, +4 fire damage, zero AC penalty!). Use Sudden Charge [2] to cover up to 60 ft (with Fleet) and land a full-bonus 1d12+8 greatsword swing on Round 1, then spend your 3rd action on Raging Intimidation (Demoralize) instead of a low-odds -10 third Strike.",
        "strengths": "Enormous HP pool (55 HP + 6 temp HP at Lv 3), massive flat elemental damage that punches through physical resistances, and blazing opening mobility via Sudden Charge.",
        "weaknesses": "Cannot use Concentrate actions (unless they have the Rage trait), Trained Reflex (+7), and no shield mean concentrated enemy fire still chews through his HP.",
        "exploration": "Scout tracks and dangers with Expert Perception (+7) and Survival (+5), or kick down barred doors with Expert Athletics (+11).",
        "progression": "Grab a Striking rune at Level 4 (jumping to 2d12+8 slashing/fire!) and Raging Athlete to leap/climb over difficult terrain effortlessly."
      },
      {
        "id": "barbarian-2",
        "buildIdx": 2,
        "classId": "barbarian",
        "className": "Barbarian",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=57",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Brynja Bear-Fist",
        "level": 3,
        "role": "Defender",
        "subclass": "Animal Instinct (Bear)",
        "ancestry": "Human (Versatile)",
        "bg": "Gladiator / Wrestler",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Str, +Con) + Gladiator (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Wis).",
        "hp": "53 HP",
        "hpNum": 53,
        "hpFormula": "8 Human + 3×(12 Cl. + 3 Con)",
        "ac": "20 (22)",
        "acFormula": "Chain Mail: 10 +4 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +1 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Bear Jaws (+1 Handwraps, Raging)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Unarmed",
              "Morph"
            ],
            "dmg": "1d10+4 piercing + 2 rage"
          },
          {
            "name": "Bear Claws (+1 Handwraps, Agile)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Unarmed"
            ],
            "dmg": "1d6+4 slashing + 1 rage"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Sudden Charge",
            "url": "https://2e.aonprd.com/Feats.aspx?ID=4774"
          },
          {
            "label": "Titan Wrestler",
            "url": "https://2e.aonprd.com/Search.aspx?q=Titan+Wrestler"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "+1 Handwraps of Mighty Blows (35 gp), Chain Mail, Steel Shield, Climbing Kit, Minor Healing Potion.",
        "why": "The <strong>Level 3 Animal Instinct</strong> bites with <code>d10</code> jaws while holding a <strong>Steel Shield</strong> in one hand and keeping the other hand free to <strong>Grapple</strong> or <strong>Trip</strong> at <strong>Athletics +11</strong> (even Huge foes via <em>Titan Wrestler</em>)!",
        "turn": "<span class='pf-act'>[1]</span> <em>Grapple</em> (Athletics +11) → <span class='pf-act'>[1]</span> <em>Bear Claws</em> (+6 Agile vs Off-Guard target) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 22). <em>(Opener: <span class='pf-act'>[2]</span> Sudden Charge with Bear Jaws +10 → <span class='pf-act'>[1]</span> Raise a Shield!)</em>",
        "sources": [
          {
            "label": "Class: Barbarian",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=57"
          },
          {
            "label": "Subclass: Animal Instinct",
            "url": "https://2e.aonprd.com/Search.aspx?q=Animal+Instinct"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Brynja is a broad-shouldered human pit-fighter wrapped in cured bear pelts, iron-studded gauntlets, and a dented steel shield strapped cleanly to her forearm. Once a crowd-favorite arena wrestler who learned to channel a cave bear's primal ferocity rather than relying on fancy blades, she laughs in the face of monsters twice her size. Up close, her hands twist into thick claws and her jaw snaps with bone-crushing power while she pins dragons and ogres flat to the dirt.",
        "tactics": "Trigger free-action Rage on Initiative (Quick-Tempered) to manifest d10 Bear Jaws and Agile Bear Claws while keeping one hand on your Steel Shield and the other completely free! Close distance with Sudden Charge [2] on Turn 1, then lead melee turns with Grapple or Trip (Athletics +11 with Titan Wrestler, working up to Huge foes!), follow with an Agile Bear Claw at reduced -4 MAP against the Off-Guard target, and Raise your Shield (AC 22) for Shield Block.",
        "strengths": "Rare blend of Barbarian HP (53 + 6 temp) and Defender lockdown: AC 22 with Shield Block, Athletics +11 for grappling bosses, Sudden Charge mobility, and unarmed attacks that can never be disarmed.",
        "weaknesses": "Lower single-hit damage than Giant or Dragon Instincts, and Animal Instinct anathema forbids using weapons while raging—distant or flying foes require closing in with Sudden Charge or relying on ranged allies.",
        "exploration": "March at the front with Defend (shield raised) and use Athletics (+11) and Medicine (+6) to haul gear, force doors, and patch scratches.",
        "progression": "Get +1 Striking Handwraps of Mighty Blows at Level 4 and Animal Skin at Level 6 (making your unarmored AC match heavy armor while Raging!)."
      },
      {
        "id": "barbarian-3",
        "buildIdx": 3,
        "classId": "barbarian",
        "className": "Barbarian",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=57",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Gromm Mountain-Cleaver",
        "level": 3,
        "role": "Striker",
        "subclass": "Giant Instinct",
        "ancestry": "Dwarf (Rock)",
        "bg": "Blacksmith",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+2",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Str, -Cha) + Blacksmith (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Wis).",
        "hp": "55 HP",
        "hpNum": 55,
        "hpFormula": "10 Dwarf + 3×(12 Cl. + 3 Con)",
        "ac": "20",
        "acFormula": "Breastplate (Clumsy 1 from Large weapon = AC 19): 10 +4 arm. +1 Dex +5 T",
        "perc": "+9",
        "percRank": "E",
        "percFormula": "Wis +2 + E +7",
        "speed": "20 ft (25 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +1 + T +5), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "+1 Large Greataxe (Giant Instinct!)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Sweep",
              "Large Size"
            ],
            "dmg": "1d12+4 slashing + 6 rage = 1d12+10 (avg 16.5 / crit 33 at Lv 3!)"
          },
          {
            "name": "Light Hammer (Thrown 20 ft)",
            "bonus": "+6 (+2 / -2)",
            "traits": [
              "Agile",
              "Thrown 20 ft"
            ],
            "dmg": "1d6+4 bludgeoning"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+4",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Sudden Charge",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sudden+Charge"
          },
          {
            "label": "No Escape",
            "url": "https://2e.aonprd.com/Search.aspx?q=No+Escape"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Large Greataxe, Breastplate, 55 HP + 6 temp HP while Raging.",
        "why": "The <strong>Level 3 Giant Instinct</strong> delivers the highest flat damage in early-game PF2e: <strong><code>1d12+10</code> per swing</strong> (one critical hit at 33 damage deletes a Level 2 enemy outright!), trading <em>Clumsy 1</em> for Dwarven durability.",
        "turn": "<span class='pf-act'>[2]</span> <em>Sudden Charge</em> (50 ft + Strike +10, <code>1d12+10</code>) → <span class='pf-act'>[1]</span> <em>Strike</em> a second adjacent foe (+6 thanks to the <em>Sweep</em> trait!).",
        "sources": [
          {
            "label": "Class: Barbarian",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=57"
          },
          {
            "label": "Subclass: Giant Instinct",
            "url": "https://2e.aonprd.com/Search.aspx?q=Giant+Instinct"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Gromm is a barrel-chested Rock dwarf blacksmith with an iron-ringed beard and a comically oversized Large greataxe forged on his own anvil—a weapon taller than most elves. Stubborn as granite and proud of his clan's giant-slaying lineage, he refuses to swing 'toothpicks' and gladly accepts a slight drop in nimbleness to split armor plates and shields in half with a single thunderous overhead chop.",
        "tactics": "Rage for free on Initiative (+6 flat Giant Rage damage = 1d12+10 per swing at Level 3!). Use Sudden Charge [2] to overcome your 25-ft Dwarven Speed and crush the toughest nearby target; if two foes stand adjacent, follow with a second Strike using the Greataxe's Sweep trait (+1 to hit a new target). Use No Escape [R] to pursue any foe trying to flee your terrifying reach.",
        "strengths": "Unmatched early-game flat damage (avg 16.5 / crit 33 at Lv 3!), 55 HP + 6 temp HP, strong Fortitude (+10) and Will (+9), and relentless pursuit via No Escape.",
        "weaknesses": "Large weapon permanently imposes Clumsy 1 (effective AC 19, Reflex +5), making him a magnet for enemy critical hits if he overextends without healer or Champion support.",
        "exploration": "Use Crafting (+5) to repair damaged gear and shields during breaks, and Expert Perception (+9) to spot ambushes early.",
        "progression": "Striking rune at Level 4 turns every hit into 2d12+10 (avg 23 / crit 46!); grab Giant's Stature at Level 6 to grow Large yourself with 10-ft reach!"
      }
    ]
  },
  {
    "classId": "bard",
    "className": "Bard",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=32",
    "tradition": "Occult",
    "classHp": 8,
    "builds": [
      {
        "id": "bard-1",
        "buildIdx": 1,
        "classId": "bard",
        "className": "Bard",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=32",
        "sourceBook": "Player Core 1",
        "tradition": "Occult",
        "name": "Vespera Silver-Voice",
        "level": 3,
        "role": "Support",
        "subclass": "Maestro Muse",
        "ancestry": "Gnome (Fey-Touched)",
        "bg": "Entertainer",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "-1",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Dex, -Str) + Entertainer (+Dex, +Cha) + Class (+Cha) + 4 Free (+Cha, +Dex, +Con, +Wis).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7 (Init +10 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Whip (Trip at 10-ft reach)",
            "bonus": "+8 (+3 / -2)",
            "traits": [
              "Reach",
              "Finesse",
              "Trip"
            ],
            "dmg": "1d4-1 slashing"
          },
          {
            "name": "Daze / Laughing Fit (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Occult",
              "Mental"
            ],
            "dmg": "Daze: 1d6 mental (basic Will DC 19, Stunned 1 on crit fail) • Laughing Fit: denies a boss all Reactions (Will DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Performance",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Lingering Composition",
            "url": "https://2e.aonprd.com/Search.aspx?q=Lingering+Composition"
          },
          {
            "label": "Bon Mot",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bon+Mot"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Studded Leather, Whip, Musical Instrument (Handheld), Scroll of Soothe (Rank 1), 3 Rank 1 & 2 Rank 2 Occult slots.",
        "why": "At <strong>Level 3</strong>, the <strong>Maestro Muse</strong> hits <strong>Performance +12</strong> (Expert + virtuoso instrument) to stretch <em>Courageous Anthem</em> (+1 status to attack & damage for the entire party) across 3 to 4 rounds via <em>Lingering Composition</em>, freeing all 3 actions for <em>Laughing Fit</em> or Rank 2 <em>Soothe</em>.",
        "turn": "<span class='pf-act'>[F]</span> <em>Lingering Composition</em> (+12) + <span class='pf-act'>[1]</span> <em>Courageous Anthem</em> → <span class='pf-act'>[2]</span> <em>Laughing Fit</em> (Will DC 19).",
        "sources": [
          {
            "label": "Class: Bard",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=32"
          },
          {
            "label": "Subclass: Maestro",
            "url": "https://2e.aonprd.com/Search.aspx?q=Maestro"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Vespera is a vibrant Fey-Touched gnome with violet-streaked hair, velvet traveling finery, and a lacquered silver-inlaid lute that hums with faint occult harmonics. Raised among traveling theater troupes and moonlit faerie courts, she talks fast, jokes sharper, and genuinely believes a well-timed chorus can turn even the bleakest dungeon crawl into a legend. Behind her playful wit lies razor-sharp tactical awareness—knowing that one inspiring chord turns her allies' close calls into heroic crits.",
        "tactics": "Open Round 1 with Lingering Composition [F] (Performance +12) + Courageous Anthem [1] to lock in +1 status to attacks and damage for the entire party for 3–4 rounds without spending actions on Turns 2–3! Then drop Bon Mot [1] (-2/-3 Will) before hitting bosses with Laughing Fit (strips Reactions even on a Success!) or Fear. Keep a Rank 2 Soothe ready for emergency healing.",
        "strengths": "Single biggest party force-multiplier in PF2e (+1 attack/damage shifts +/- 10 crit odds for every ally), huge social power, and top-tier Occult Will-save control.",
        "weaknesses": "Moderate HP (38) and Trained Fortitude (+7) make poisons and melee focus-fire dangerous; limited direct blasting damage compared to Arcane/Primal casters.",
        "exploration": "Serve as the party's charismatic spokesperson (Diplomacy/Intimidation +9) and scout with Expert Perception (+8) while Refocusing 10 minutes after fights to replenish Lingering Composition.",
        "progression": "Take Dirge of Doom at Level 6 (automatic Frightened 1 aura with NO save!) and a Staff of Enchantment or Healing."
      },
      {
        "id": "bard-2",
        "buildIdx": 2,
        "classId": "bard",
        "className": "Bard",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=32",
        "sourceBook": "Player Core 1",
        "tradition": "Occult",
        "name": "Caelum Song-Blade",
        "level": 3,
        "role": "Striker",
        "subclass": "Warrior Muse",
        "ancestry": "Human (Versatile)",
        "bg": "Soldier",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+2",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+3"
        },
        "attrNote": "9 boosts: Human (+Cha, +Dex) + Soldier (+Str, +Con) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Str). Martial hybrid Dex +3 / Cha +3.",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Human + 3×(8 Cl. + 1 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "25 ft",
        "dc": "DC 18",
        "dcFormula": "10 + Cha +3 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +3 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Rapier (Under Courageous Anthem)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Finesse",
              "Deadly d8"
            ],
            "dmg": "1d6+2 piercing (+1 attack & +1 damage status via Courageous Anthem!)"
          },
          {
            "name": "Shortbow (Standard)",
            "bonus": "+8 (+3 / -2)",
            "traits": [
              "Deadly d10",
              "Range 60 ft"
            ],
            "dmg": "1d6 piercing"
          }
        ],
        "skills": [
          {
            "name": "Performance",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Martial Performance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Martial+Performance"
          },
          {
            "label": "Multifarious Muse",
            "url": "https://2e.aonprd.com/Search.aspx?q=Multifarious+Muse"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Rapier (35 gp), Shortbow (standard), Studded Leather, Musical Instrument, 3 Rank 1 & 2 Rank 2 Occult slots.",
        "why": "The <strong>Level 3 Warrior Muse</strong> automatically extends <em>Courageous Anthem</em> by 1 round whenever Caelum hits with his +1 rapier (+10 with his own anthem!) via <em>Martial Performance</em>, pairing seamlessly with save-free buffs like <em>Blur</em> (Concealed) and <em>Soothe</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Courageous Anthem</em> → <span class='pf-act'>[1]</span> <em>Strike</em> (+10, extends the anthem through next turn!) → <span class='pf-act'>[1]</span> <em>Demoralize</em> (+8).",
        "sources": [
          {
            "label": "Class: Bard",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=32"
          },
          {
            "label": "Subclass: Warrior Muse",
            "url": "https://2e.aonprd.com/Search.aspx?q=Warrior+Muse"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Caelum is a crisp, commanding former military drummer and duelist who trades silk ribbons for dark studded leather, a balanced rapier, and a shortbow slung across his shoulder. Having rallied broken infantry lines on muddy frontier battlefields, he treats combat compositions like tactical drumbeats—advancing directly into skirmish range where every clean thrust of his blade keeps his allies' morale surging without missing a beat.",
        "tactics": "Cast Courageous Anthem [1] on Turn 1, then Strike with your +1 Rapier (+10 with your own anthem!) to trigger Martial Performance and extend the anthem automatically through next round! Weave Demoralize (+8) or Sure Strike into your turns, and spend Occult slots on save-free buffs like Blur (Concealed) and Soothe rather than relying purely on a +3 Cha spell DC.",
        "strengths": "Sustain-free composition extension through weapon hits, solid AC 20 and 38 HP with Toughness, flexible melee/ranged switch-hitting, and full Occult buff/heal slots.",
        "weaknesses": "Hybrid Dex +3 / Cha +3 split means offensive save spells have 1 lower DC than pure-Cha Bards, and he lacks Reactive Strike without multiclassing.",
        "exploration": "Coordinate marching order with Expert Perception (+7), handle Intimidation checks (+8), and share tactical advice before entering rooms.",
        "progression": "Grab a Striking rune for your rapier at Level 4 and Courageous Advance (Lv 4) to let allies Stride using their Reaction!"
      },
      {
        "id": "bard-3",
        "buildIdx": 3,
        "classId": "bard",
        "className": "Bard",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=32",
        "sourceBook": "Player Core 1",
        "tradition": "Occult",
        "name": "Orpheus Lore-Keeper",
        "level": 3,
        "role": "Skill Monkey",
        "subclass": "Enigma Muse",
        "ancestry": "Elf (Ancient)",
        "bg": "Scholar",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+1",
          "Int": "+2",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Cha, -Con) + Scholar (+Int, +Cha) + Class (+Cha) + 4 Free (+Cha, +Dex, +Con, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "18",
        "acFormula": "Leather Armor: 10 +1 arm. +2 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "30 ft (35 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+9",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +2 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Telekinetic Projectile (Rank 2)",
            "bonus": "Spell +9",
            "traits": [
              "Occult",
              "Range 30 ft"
            ],
            "dmg": "3d6 bludgeoning/slashing (spell attack +9)"
          },
          {
            "name": "Shortbow",
            "bonus": "+7 (+2 / -3)",
            "traits": [
              "Deadly d10"
            ],
            "dmg": "1d6 piercing"
          }
        ],
        "skills": [
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Bardic Lore",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Performance",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Bardic Lore",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bardic+Lore"
          },
          {
            "label": "Assured Knowledge",
            "url": "https://2e.aonprd.com/Search.aspx?q=Assured+Knowledge"
          },
          {
            "label": "Loremaster's Etude",
            "url": "https://2e.aonprd.com/Search.aspx?q=Loremaster%27s+Etude"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Occult Spells Ranks 1–2 (Dispel Magic, Mind Reading, Laughing Fit, Fear, Soothe).",
        "why": "The <strong>Level 3 Enigma Muse</strong> uses <em>Bardic Lore</em> (+7) to <strong>Recall Knowledge on literally any topic in the game</strong>, and spends 1 Focus Point (<em>Loremaster's Etude</em>) to roll twice and take the higher result (<em>Fortune</em>) to expose every enemy's lowest save and weakness!",
        "turn": "<span class='pf-act'>[1]</span> <em>Recall Knowledge</em> with <em>Fortune</em> (reveals lowest save) → <span class='pf-act'>[2]</span> <em>Fear</em> or <em>Laughing Fit</em> (DC 19).",
        "sources": [
          {
            "label": "Class: Bard",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=32"
          },
          {
            "label": "Subclass: Enigma Muse",
            "url": "https://2e.aonprd.com/Search.aspx?q=Enigma+Muse"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Orpheus is a tall, soft-spoken Ancient Elf archivist whose traveling satchel overflows with annotated journals, rubbings of forgotten glyphs, and a slender resonant harp. Driven by an insatiable hunger to catalog every monster, curse, and lost empire on Golarion, he approaches combat like a live lecture—identifying a beast's hidden vulnerabilities in seconds before dismantling its defenses with eerie occult magic.",
        "tactics": "Open every encounter by rolling Bardic Lore (applicable to literally ANY creature!) enhanced with Loremaster's Etude (1 Focus Point for Fortune: roll twice, take higher!) so you expose the enemy's weakest save and elemental vulnerabilities immediately. Follow up with Courageous Anthem [1] and target that weak save with Fear, Laughing Fit, or Telekinetic Projectile (+9).",
        "strengths": "Unrivaled Recall Knowledge accuracy across every creature type via Bardic Lore + Fortune, strong Occultism (+9 Expert), and high 35-ft Speed to stay out of melee.",
        "weaknesses": "Lowest AC (18) and HP (33) of the three Bard builds—must stay firmly in the backline behind cover or frontline defenders.",
        "exploration": "Default to Investigate or Detect Magic while exploring dungeons, decipher ancient scripts, and use Gather Information / Society (+7) in towns to uncover campaign secrets.",
        "progression": "Grab True Target / Sure Strike synergy and Cognitive Crossover or Unmistakable Lore to maximize critical Recall Knowledge insights."
      }
    ]
  },
  {
    "classId": "champion",
    "className": "Champion",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=58",
    "tradition": "Divine",
    "classHp": 10,
    "builds": [
      {
        "id": "champion-1",
        "buildIdx": 1,
        "classId": "champion",
        "className": "Champion",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=58",
        "sourceBook": "Player Core 2",
        "tradition": "Divine",
        "name": "Seraphina Sun-Aegis",
        "level": 3,
        "role": "Defender",
        "subclass": "Justice Cause (Holy Sanctified)",
        "ancestry": "Human (Nephilim)",
        "bg": "Squire",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+0",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Human (+Str, +Con) + Squire (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Con, +Wis, +Cha). Dex 0 works cleanly thanks to Full Plate's Bulwark (+3 Reflex vs damaging effects!).",
        "hp": "47 HP",
        "hpNum": 47,
        "hpFormula": "8 Human + 3×(10 Cl. + 3 Con)",
        "ac": "21 (23)",
        "acFormula": "Full Plate (Bulwark +3 Reflex): 10 +6 arm. +5 T (+2 shield/stance)",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "20 ft (Full Plate)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+5",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +0 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Longsword (Holy Sanctified)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Versatile P",
              "Holy"
            ],
            "dmg": "1d8+4 slashing (triggers Holy weakness on fiends!)"
          },
          {
            "name": "Shield Boss",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Attached"
            ],
            "dmg": "1d6+4 bludgeoning"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Lay on Hands (Rank 2: 12 HP)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Lay+on+Hands"
          },
          {
            "label": "Blessed Shield (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Blessed+Shield"
          },
          {
            "label": "Weight of Guilt",
            "url": "https://2e.aonprd.com/Search.aspx?q=Weight+of+Guilt"
          }
        ],
        "gear": "Full Plate (30 gp), +1 Longsword (35 gp), Blessed Steel Shield (Minor Reinforcing Rune via Blessed Shield: Hardness 8, 64 HP, BT 32).",
        "why": "At <strong>Level 3</strong>, the <strong>Justice Champion</strong> unlocks her <strong>Blessing of the Devoted</strong> (boosting her Steel Shield to <strong>Hardness 7 and 30 HP</strong>!), wears <strong>Full Plate (AC 21 / 23 shield raised)</strong>, and uses <em>Retributive Strike</em> <span class='pf-act'>[R]</span> to reduce damage to an ally within 15 ft by <strong>5</strong> while counter-attacking at +10.",
        "turn": "<span class='pf-act'>[1]</span> <em>Lay on Hands</em> (12 HP +2 status AC to an ally) → <span class='pf-act'>[1]</span> <em>Strike</em> (+10, Holy) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 23).",
        "sources": [
          {
            "label": "Class: Champion",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=58"
          },
          {
            "label": "Subclass: Justice Cause",
            "url": "https://2e.aonprd.com/Search.aspx?q=Justice+Cause"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Seraphina is a radiant, gold-eyed Nephilim squire clad in gleaming full plate etched with sun motifs and bearing a consecrated steel shield that hums warmly when raised. Raised in the disciplined halls of a solar order, she views protection not as passive endurance, but as an active promise: no fiend, tyrant, or monster harms a companion within fifteen feet of her banner without feeling the weight of holy steel.",
        "tactics": "Position yourself within 15 ft (your Champion's Aura) of as many allies as possible. Spend [1] on Lay on Hands (12 HP +2 status AC!) when an ally is focused, Strike with your Holy +1 Longsword (+10, triggering Holy weakness on fiends/undead!), and ALWAYS finish with Raise a Shield (AC 23). Hold your Reaction for Retributive Strike (reduces ally damage by 5 + free counter-Strike!) or Shield Block (Hardness 7 via Blessed Shield!).",
        "strengths": "Highest early defense (AC 21 / 23 shield raised, Bulwark +3 vs damaging Reflex saves, Hardness 7 shield), reliable 1-action Focus healing, and punishing off-turn counterattacks.",
        "weaknesses": "20-ft Speed in Full Plate makes chasing fast ranged skirmishers difficult; non-damaging Reflex effects (like Trip) still target her low +5 Reflex save.",
        "exploration": "Always declare Defend so your Steel Shield starts combat already raised at AC 23! Between fights, Refocus every 10 minutes to spam Lay on Hands until the entire party is at 100% HP.",
        "progression": "Add a Striking rune at Level 4, pick up Fleet or Mount/Steed Ally for speed, and upgrade to a Minor Sturdy Shield (Hardness 8) at Level 4–5."
      },
      {
        "id": "champion-2",
        "buildIdx": 2,
        "classId": "champion",
        "className": "Champion",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=58",
        "sourceBook": "Player Core 2",
        "tradition": "Divine",
        "name": "Tarik Chain-Breaker",
        "level": 3,
        "role": "Support",
        "subclass": "Liberation Cause (Holy Sanctified)",
        "ancestry": "Halfling (Gutsy)",
        "bg": "Prisoner",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+1",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Halfling (+Dex, +Wis, +Con, -Str) + Prisoner (+Dex, +Con) + Class (+Dex) + 4 Free (+Dex, +Str, +Str, +Cha).",
        "hp": "42 HP",
        "hpNum": 42,
        "hpFormula": "6 Halfling + 3×(10 Cl. + 2 Con)",
        "ac": "20 (22)",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T (+2 shield/stance)",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+9",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Rapier (Holy Sanctified)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Finesse",
              "Deadly d8",
              "Holy"
            ],
            "dmg": "1d6+1 piercing (Crit: (1d6+1)×2 + 1d8)"
          },
          {
            "name": "Shortbow",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Deadly d10"
            ],
            "dmg": "1d6 piercing"
          }
        ],
        "skills": [
          {
            "name": "Acrobatics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Liberating Step [R]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Liberating+Step"
          },
          {
            "label": "Blessed Armament (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Blessed+Armament"
          },
          {
            "label": "Battle Medicine",
            "url": "https://2e.aonprd.com/Search.aspx?q=Battle+Medicine"
          }
        ],
        "gear": "+1 Rapier (free <em>Returning</em> or <em>Shifting</em> rune via Blessed Armament), Steel Shield, Leather Armor.",
        "why": "The <strong>Level 3 Liberation Champion</strong> shuts down grappling and immobilizing monsters: his <em>Liberating Step</em> reaction reduces damage to an ally within 15 ft by <strong>5</strong>, grants a free check to break free of grabs/restraints, AND lets the ally <em>Step</em> out of reach!",
        "turn": "<span class='pf-act'>[1]</span> <em>Tumble Through</em> (Acrobatics +11) to stay within 15 ft of allies → <span class='pf-act'>[1]</span> <em>Strike</em> (+10) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 22).",
        "sources": [
          {
            "label": "Class: Champion",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=58"
          },
          {
            "label": "Subclass: Liberation Cause",
            "url": "https://2e.aonprd.com/Search.aspx?q=Liberation+Cause"
          },
          {
            "label": "Ancestry: Halfling",
            "url": "https://2e.aonprd.com/Search.aspx?q=Halfling"
          }
        ],
        "bio": "Tarik is a wiry, quick-smiling Gutsy halfling who still wears a snapped iron shackle around one wrist as a reminder of the unjust debtors' prison he escaped years ago. Trading heavy plate for supple leather, a slender rapier, and a polished buckler-style steel shield, he darts between towering legs on the battlefield—cutting ropes, shattering paralyzing grips, and pulling cornered allies free before monsters can close the trap.",
        "tactics": "Stay agile within 15 ft of your frontliners using Tumble Through (Acrobatics +11) to secure flanking without getting pinned down. Save your Reaction for Liberating Step whenever an ally is hit or grabbed: it cuts incoming damage by 5, gives them a free check to break free of Grabbed/Restrained/Paralyzed, and lets them Step 5 ft out of reach! Use your Shortbow whenever foes fly out of rapier reach.",
        "strengths": "Hard-counters grappling, engulfing, and immobilizing monsters; high Reflex (+9) and Stealth/Acrobatics mobility; flexible melee/ranged switch-hitter with Holy sanctification.",
        "weaknesses": "Lower base damage per melee hit (Str +1) relies on Deadly d8 crits and flanking; slightly lower AC (20 / 22) than heavy-armor Champions.",
        "exploration": "Pair Defend or Scout with Battle Medicine (+6) and endless 10-minute Lay on Hands healing between encounters.",
        "progression": "Grab a Striking rune on your Rapier at Level 4 (and put Shifting or Returning on it via Blessed Armament!) plus +1 Leather Armor at Lv 5."
      },
      {
        "id": "champion-3",
        "buildIdx": 3,
        "classId": "champion",
        "className": "Champion",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=58",
        "sourceBook": "Player Core 2",
        "tradition": "Divine",
        "name": "Malvus the Unyielding",
        "level": 3,
        "role": "Striker",
        "subclass": "Iniquity Cause (Unholy Sanctified)",
        "ancestry": "Human (Dromaar)",
        "bg": "Noble",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+0",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+3"
        },
        "attrNote": "9 boosts: Human (+Str, +Cha) + Noble (+Cha, +Con) + Class (+Str) + 4 Free (+Str, +Str, +Cha, +Con).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "21",
        "acFormula": "Full Plate (Bulwark +3 Reflex): 10 +6 arm. +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "20 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+5",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +0 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Greatsword (Unholy)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Versatile P",
              "Unholy"
            ],
            "dmg": "1d12+4 slashing"
          },
          {
            "name": "Touch of the Void (Rank 2 Focus Spell)",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Void",
              "Unholy"
            ],
            "dmg": "12 void damage (basic Fortitude DC 18) + Clumsy 2 on failure!"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Destructive Vengeance [R]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Destructive+Vengeance"
          },
          {
            "label": "Intimidating Glare",
            "url": "https://2e.aonprd.com/Search.aspx?q=Intimidating+Glare"
          },
          {
            "label": "Blessed Armament (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Blessed+Armament"
          }
        ],
        "gear": "Full Plate (30 gp), +1 Greatsword (35 gp), Unholy Symbol, Minor Healing Potion.",
        "why": "The <strong>Level 3 Unholy Champion</strong> punishes anyone bold enough to strike him with <em>Destructive Vengeance</em> <span class='pf-act'>[R]</span>: he voluntarily takes <code>2d6</code> extra damage to blast the attacker for <strong><code>2d6</code> spirit damage</strong> and gain +2 bonus damage against them through his next turn!",
        "turn": "<span class='pf-act'>[1]</span> <em>Demoralize</em> (Intimidation +11) → <span class='pf-act'>[1]</span> <em>Touch of the Void</em> (12 void + Clumsy 2, DC 18) → <span class='pf-act'>[1]</span> <em>Strike</em> (+10, <code>1d12+4</code>).",
        "sources": [
          {
            "label": "Class: Champion",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=58"
          },
          {
            "label": "Subclass: Iniquity Cause",
            "url": "https://2e.aonprd.com/Search.aspx?q=Iniquity+Cause"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Malvus is a brooding, scarred Dromaar nobleman clad in blackened, angular full plate whose scarred greatsword radiates a cold, ominous aura. Cast out by a hypocritical court that broke its oaths to his house, he forged a bitter pact with unholy forces—swearing never to yield an inch of ground and to repay every drop of his own blood tenfold upon whoever dares draw it.",
        "tactics": "Open with Demoralize (Intimidation +11 with Demon Mask and Intimidating Glare) to drop enemy AC and saves, then hit with Touch of the Void ([1] Focus spell: 12 void damage + Clumsy 2!) followed by a +10 Greatsword swing (1d12+4). Whenever an enemy damages you in melee, trigger Destructive Vengeance [R] to trade extra HP for a fierce 2d6 spirit blast and +2 bonus damage against them!",
        "strengths": "High-threat offensive tanking: forces enemies into a lose-lose dilemma, packs AC 21 Full Plate with Bulwark, and combines Demoralize + Clumsy 2 debuffs with d12 Greatsword swings.",
        "weaknesses": "Destructive Vengeance intentionally deals extra damage to yourself—using it recklessly at low HP can drop you fast without a healer watching your back; slow 20-ft Speed.",
        "exploration": "Serve as the intimidating enforcer in social scenes (Intimidation +11, Deception +8) and Refocus 10 minutes after combat to reload Touch of the Void.",
        "progression": "Acquire a Striking rune at Level 4 (2d12+4 greatsword!) and Fleet or Heavy Armor speed improvements so you reach melee faster."
      }
    ]
  },
  {
    "classId": "cleric",
    "className": "Cleric",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=33",
    "tradition": "Divine",
    "classHp": 8,
    "builds": [
      {
        "id": "cleric-1",
        "buildIdx": 1,
        "classId": "cleric",
        "className": "Cleric",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=33",
        "sourceBook": "Player Core 1",
        "tradition": "Divine",
        "name": "Sister Thalia Dawn-Spark",
        "level": 3,
        "role": "Support",
        "subclass": "Cloistered Cleric (Sarenrae — Holy)",
        "ancestry": "Gnome (Fey-Touched)",
        "bg": "Acolyte",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "-1",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+4",
          "Cha": "+2"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Wis, -Str) + Acolyte (+Wis, +Cha) + Class (+Wis) + 4 Free (+Wis, +Dex, +Dex, +Con).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "17 (19)",
        "acFormula": "Explorer's Clothing (+1 via Mystic Armor): 10 +2 Dex +5 T (+2 shield/stance)",
        "perc": "+9",
        "percRank": "T",
        "percFormula": "Wis +4 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +2 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "Divine Lance (Rank 2 Cantrip, Holy)",
            "bonus": "Spell +9",
            "traits": [
              "Divine",
              "Spirit",
              "Holy"
            ],
            "dmg": "3d4 spirit (Holy, range 60 ft, spell attack +9)"
          },
          {
            "name": "Dazzling Flash / Sunbeam (Sun Domain Focus)",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Light",
              "Holy"
            ],
            "dmg": "15-ft cone: Dazzled/Blinded (Fortitude DC 19) without using spell slots!"
          }
        ],
        "skills": [
          {
            "name": "Medicine",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Healing Hands (d10 Heal!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Healing+Hands"
          },
          {
            "label": "Battle Medicine",
            "url": "https://2e.aonprd.com/Search.aspx?q=Battle+Medicine"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Explorer's Clothing, Wooden Shield, Healer's Toolkit, Religious Symbol, 3 Rank 1 + 2 Rank 2 Divine slots + 4 FREE Rank 2 Heal Font slots (2d10+16 HP in [2]!).",
        "why": "At <strong>Level 3</strong>, the <strong>Remaster Divine Font</strong> grants <strong>4 free Rank 2 <em>Heal</em> slots</strong> regardless of Charisma, each restoring <strong><code>2d10+16 HP</code></strong> (average 27 HP!) at 30 ft thanks to <em>Healing Hands</em> — enough to top off almost any Level 3 hero in a single cast!",
        "turn": "<span class='pf-act'>[2]</span> <em>Heal</em> Rank 2 (<code>2d10+16 HP</code> at 30 ft) or <em>Divine Lance</em> (<code>3d4</code> Holy) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 19).",
        "sources": [
          {
            "label": "Class: Cleric",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=33"
          },
          {
            "label": "Subclass: Cloistered Cleric",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cloistered+Cleric"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Sister Thalia is a warm-hearted Fey-Touched gnome draped in dawn-gold vestments and a gleaming wooden shield painted with Sarenrae's radiant ankh. Known across local villages for her infectious optimism and gentle bedside manner, she carries an expanded healer's satchel beside her sacred texts—believing that mercy and redemption come first, though unrepentant fiends and undead will swiftly taste cleansing solar fire.",
        "tactics": "Hold the mid-backline with your Wooden Shield raised (AC 19) and Mystic Armor active. Use your 4 FREE Rank 2 Divine Font Heals (2d10+16 HP at 30 ft via Healing Hands!) to undo boss critical hits in a single 2-action cast, while using your regular prepared slots for Bless, Fear, or Cleanse Affliction. Against crowds or melee foes, drop Dazzling Flash (Sun Domain focus) or Rank 2 Divine Lance (3d4 Holy spirit).",
        "strengths": "Unrivaled crisis healing (4 free 2d10+16 Rank 2 Heals at Lv 3!), strong Fortitude (+9) and Will (+11) saves, and Expert Medicine (+12) for effortless out-of-combat recovery.",
        "weaknesses": "Unarmored AC (17 / 19) and low Reflex (+7) make her fragile if enemies bypass the frontline; relies on teammates for consistent single-target weapon damage.",
        "exploration": "Lead post-fight recovery with Treat Wounds (+12) while Refocusing Dazzling Flash, and use Detect Magic or Religion (+9) to inspect cursed altars and undead.",
        "progression": "Pick up Communal Healing or Reach Spell (Lv 4), Continual Recovery (Medicine), and a Staff of Healing at Lv 4–5."
      },
      {
        "id": "cleric-2",
        "buildIdx": 2,
        "classId": "cleric",
        "className": "Cleric",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=33",
        "sourceBook": "Player Core 1",
        "tradition": "Divine",
        "name": "Galdrik Thunder-Hammer",
        "level": 3,
        "role": "Defender",
        "subclass": "Warpriest (Torag — Holy)",
        "ancestry": "Dwarf (Forge)",
        "bg": "Blacksmith",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+3",
          "Dex": "+1",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+4",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Str, -Cha) + Blacksmith (+Str, +Con) + Class (+Wis) + 4 Free (+Wis, +Wis, +Str, +Dex).",
        "hp": "40 HP",
        "hpNum": 40,
        "hpFormula": "10 Dwarf + 3×(8 Cl. + 2 Con)",
        "ac": "21 (23)",
        "acFormula": "Half Plate (Lv 3 Armor Proficiency): 10 +5 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+9",
        "percRank": "T",
        "percFormula": "Wis +4 + T +5",
        "speed": "20 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +1 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "+1 Warhammer (Torag's Favored Weapon)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Shove",
              "Holy"
            ],
            "dmg": "1d8+3 bludgeoning"
          },
          {
            "name": "Bless / Rank 2 Heal (Font + Front-line Buffs)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Divine"
            ],
            "dmg": "Bless (+1 status to attacks in 15-ft aura) & 4 free Rank 2 Heal slots"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Shield Block",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          },
          {
            "label": "Communal Healing",
            "url": "https://2e.aonprd.com/Search.aspx?q=Communal+Healing"
          },
          {
            "label": "Armor Proficiency — Heavy (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Armor+Proficiency"
          }
        ],
        "gear": "+1 Warhammer, Half Plate (+5 AC), Steel Shield (Hardness 5), 4 free Rank 2 Heal slots.",
        "why": "The <strong>Level 3 Warpriest</strong> spends his Level 3 General Feat on <strong>Heavy Armor Proficiency</strong> (AC 21 / <strong>23 shield raised</strong>!), anchors the front line with <em>Shield Block</em>, and fuels the party with <em>Bless</em> and 4 free Rank 2 <em>Heal</em> slots.",
        "turn": "<span class='pf-act'>[2]</span> <em>Bless</em> (+1 attack aura) or Rank 2 <em>Heal</em> → <span class='pf-act'>[1]</span> <em>Strike</em> (+9) or <em>Raise a Shield</em> (AC 23).",
        "sources": [
          {
            "label": "Class: Cleric",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=33"
          },
          {
            "label": "Subclass: Warpriest",
            "url": "https://2e.aonprd.com/Search.aspx?q=Warpriest"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Galdrik is a stout, soot-bearded Forge dwarf who looks more like a veteran siege-breaker than a priest, marching to war in heavy half plate with Torag's sacred warhammer resting over his shoulder. Trained equally at the anvil and the altar, he preaches that true faith is proven by standing immovable when the wall cracks—shielding comrades with solid steel and booming prayers of resilience.",
        "tactics": "Step straight onto the front line alongside the Fighter or Champion. Cast Bless [2] on Turn 1 (+1 status to all nearby allies' attacks) and Raise your Steel Shield (AC 23 via Lv 3 Heavy Armor Proficiency!). On subsequent turns, weave +9 Warhammer Strikes, Athletics Shoves/Trips (+10), and 2-action Rank 2 Heals (4 free Font slots!) while using Shield Block [R] to blunt enemy blows.",
        "strengths": "Plate-tier frontline AC (21 / 23 shield raised), Shield Block, solid 40 HP, 4 free Rank 2 Heals, and strong Athletics (+10) + Crafting (+5) utility.",
        "weaknesses": "20-ft Dwarven Speed and slightly slower late-game Spell DC progression than a Cloistered Cleric; Trained Reflex (+6) needs caution around fireballs.",
        "exploration": "Walk up front using Defend (shield pre-raised), repair dented shields with Crafting (+5), and patch wounds with Medicine (+9).",
        "progression": "Grab a Striking rune on your Warhammer at Level 4 and Channel Smite (Lv 4) to slam Font spell dice straight through melee Strikes!"
      },
      {
        "id": "cleric-3",
        "buildIdx": 3,
        "classId": "cleric",
        "className": "Cleric",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=33",
        "sourceBook": "Player Core 1",
        "tradition": "Divine",
        "name": "Malachar Void-Preacher",
        "level": 3,
        "role": "Controller",
        "subclass": "Cloistered Cleric (Urgathoa — Unholy, Harm Font)",
        "ancestry": "Human (Versatile)",
        "bg": "Occult Librarian",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+4",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Human (+Wis, +Con) + Librarian (+Wis, +Dex) + Class (+Wis) + 4 Free (+Wis, +Dex, +Con, +Cha).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Human + 3×(8 Cl. + 2 Con)",
        "ac": "17",
        "acFormula": "Explorer's Clothing: 10 +2 Dex +5 T",
        "perc": "+9",
        "percRank": "T",
        "percFormula": "Wis +4 + T +5 (Init +11 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +2 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "Rank 2 Harm (4 FREE Font Slots!)",
            "bonus": "DC 19",
            "traits": [
              "Divine",
              "Void",
              "Unholy"
            ],
            "dmg": "2d10 void (basic Fortitude DC 19) with Harming Hands, or 30-ft area [3]!"
          },
          {
            "name": "Noise Blast / Spiritual Armament (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Divine"
            ],
            "dmg": "3d6 sonic (Fortitude DC 19 + Stunned 1 on crit fail)"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+8",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Harming Hands (d10 Harm!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Harming+Hands"
          },
          {
            "label": "Sap Life",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sap+Life"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Explorer's Clothing, Religious Symbol, Healer's Toolkit, 3 Rank 1 + 2 Rank 2 Divine slots + 4 FREE Rank 2 Harm Font slots (2d10 void with Harming Hands!).",
        "why": "The polar opposite of a healing Cleric: his <strong>Harm Divine Font</strong> supplies 4 free casts of <code>2d10</code> Void damage at 30 ft (while <em>Sap Life</em> heals him 2 HP per cast!), backed up by <em>Fear</em> and <em>Bane</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Demoralize</em> (Intimidation +9) → <span class='pf-act'>[2]</span> Rank 2 <em>Harm</em> (<code>2d10</code> void at 30 ft, Fortitude DC 19).",
        "sources": [
          {
            "label": "Class: Cleric",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=33"
          },
          {
            "label": "Subclass: Cloistered Cleric",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cloistered+Cleric"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Malachar is a gaunt, pale-eyed occult scholar in raven-black vestments trimmed with bone-white embroidery, carrying a silver-clasped prayerbook dedicated to Urgathoa, goddess of undeath and dark excess. Speaking in a dry, unsettling monotone, he views vitality as a fleeting resource meant to be harvested—unleashing waves of withering void energy that crumble living enemies while mending any undead servitors at his side.",
        "tactics": "Open with Demoralize (Intimidation +9 with Demon Mask) to strip enemy saves, then unleash your 4 FREE Rank 2 Harm slots (2d10 void at 30 ft via Harming Hands, healing yourself 2 HP per cast via Sap Life—or spend [3] for a 30-ft necrotic burst!). Follow up with Noise Blast (3d6 sonic + Stunned 1 on crit fail) and Fear to shatter enemy morale.",
        "strengths": "High repeatable Void burst damage (4 free Rank 2 Harms!) with built-in self-sustain via Sap Life, strong Will (+11) and Fortitude (+9), and scary Intimidation.",
        "weaknesses": "Low AC (17, unarmored without a shield) and Harm cannot heal living allies (unless you prepare separate Heal spells in normal slots), requiring careful party coordination.",
        "exploration": "Use Detect Magic and Investigate (Religion +9, Occultism +5) to study necrotic rituals, plagues, and undead lore.",
        "progression": "Take Cast Down at Level 6 (any foe damaged by Harm automatically falls Prone—no size limit!) and Directed Channel for 60-ft Harm cones."
      }
    ]
  },
  {
    "classId": "druid",
    "className": "Druid",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=34",
    "tradition": "Primal",
    "classHp": 8,
    "builds": [
      {
        "id": "druid-1",
        "buildIdx": 1,
        "classId": "druid",
        "className": "Druid",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=34",
        "sourceBook": "Player Core 1",
        "tradition": "Primal",
        "name": "Pippi Green-Spark",
        "level": 3,
        "role": "Support",
        "subclass": "Leaf Order",
        "ancestry": "Leshy (Leaf)",
        "bg": "Herbalist",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+3",
          "Int": "-1",
          "Wis": "+4",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Leshy (+Con, +Wis, +Dex, -Int) + Herbalist (+Con, +Wis) + Class (+Wis) + 4 Free (+Wis, +Dex, +Con, +Cha).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Leshy + 3×(8 Cl. + 3 Con) + 3 Tough.",
        "ac": "20 (22)",
        "acFormula": "Hide Armor: 10 +3 arm. +2 Dex +5 T (+2 shield/stance)",
        "perc": "+11",
        "percRank": "E",
        "percFormula": "Wis +4 + E +7",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +2 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "Electric Arc (Rank 2 Cantrip)",
            "bonus": "DC 19",
            "traits": [
              "Electricity",
              "2 Targets"
            ],
            "dmg": "3d4 electricity to 2 targets (basic Reflex DC 19)"
          },
          {
            "name": "Floating Flame / Rank 2 Heal",
            "bonus": "DC 19",
            "traits": [
              "Primal"
            ],
            "dmg": "3d6 sustainable fire (DC 19) or Heal 2d8+16 HP"
          }
        ],
        "skills": [
          {
            "name": "Nature",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Leshy Familiar",
            "url": "https://2e.aonprd.com/Search.aspx?q=Leshy+Familiar"
          },
          {
            "label": "Cornucopia (Rank 2: 2d6+8 HP!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cornucopia"
          },
          {
            "label": "Shield Block",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Hide Armor, Wooden Shield, Holly & Mistletoe, Healer's Toolkit, 1 Focus Point (Cornucopia), 3 Rank 1 + 2 Rank 2 Primal slots.",
        "why": "At <strong>Level 3</strong>, Druids hit <strong>Expert in Perception (+11) and Fortitude (+10)</strong>! The <strong>Leaf Order</strong> conjures healing fruit with <em>Cornucopia</em> (<strong>2d6+8 HP</strong> at Rank 2!) while standing sturdy at AC 22 with a shield.",
        "turn": "<span class='pf-act'>[2]</span> <em>Electric Arc</em> (<code>3d4</code> on 2 targets, DC 19) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 22).",
        "sources": [
          {
            "label": "Class: Druid",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=34"
          },
          {
            "label": "Subclass: Leaf Order",
            "url": "https://2e.aonprd.com/Search.aspx?q=Leaf+Order"
          },
          {
            "label": "Ancestry: Leshy",
            "url": "https://2e.aonprd.com/Search.aspx?q=Leshy"
          }
        ],
        "bio": "Pippi is a bright-eyed, three-foot-tall Leaf leshy woven from autumn-gold maple leaves, woven twine, and blooming moss, trailed closely by a tiny floating sprout familiar. Endlessly curious about mortal customs yet fiercely protective of living soil and clean water, Pippi speaks in cheerful botanical metaphors—tossing glowing healing berries to wounded friends before zapping bandits with crackling arcs of primal lightning.",
        "tactics": "Stand just behind the front line with Hide Armor and Wooden Shield raised (AC 22!). Spam Rank 2 Electric Arc (3d4 electricity across 2 targets, Reflex DC 19) for zero slot cost, drop Entangling Flora or Floating Flame to control chokepoints, and use Cornucopia (Focus spell: 2d6+8 HP!) or Rank 2 Heal whenever allies take heavy damage.",
        "strengths": "Remarkably durable full caster (44 HP with Toughness, AC 22, Shield Block, Expert Fortitude & Will & Perception!), zero-slot Focus healing via Cornucopia, and versatile Primal blasting.",
        "weaknesses": "Trained Reflex (+7) and negative Int (-1) limit arcane/social skills; 25-ft Speed requires smart positioning around difficult terrain.",
        "exploration": "Declare Scout or Search using Expert Perception (+11!), feed the party healing fruit via Cornucopia while Refocusing every 10 minutes, and use Nature (+11) to identify beasts and herbs.",
        "progression": "Pick up Order Explorer (Storm or Animal) at Lv 2–4, Continual Recovery, and a Staff of Healing or Fire."
      },
      {
        "id": "druid-2",
        "buildIdx": 2,
        "classId": "druid",
        "className": "Druid",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=34",
        "sourceBook": "Player Core 1",
        "tradition": "Primal",
        "name": "Kaelen Wolf-Claw",
        "level": 3,
        "role": "Striker",
        "subclass": "Untamed Order",
        "ancestry": "Human (Versatile)",
        "bg": "Nomad",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+3",
          "Dex": "+2",
          "Con": "+1",
          "Int": "+0",
          "Wis": "+3",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Wis, +Str) + Nomad (+Str, +Con) + Class (+Wis) + 4 Free (+Wis, +Str, +Dex, +Dex).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Human + 3×(8 Cl. + 1 Con)",
        "ac": "20 (22)",
        "acFormula": "Hide Armor: 10 +3 arm. +2 Dex +5 T (+2 shield/stance)",
        "perc": "+10",
        "percRank": "E",
        "percFormula": "Wis +3 + E +7",
        "speed": "25 ft (40 ft in Animal Form)",
        "dc": "DC 18",
        "dcFormula": "10 + Wis +3 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+10",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +2 + T +5), Will (Wis +3 + E +7)",
        "attacks": [
          {
            "name": "Animal Form (Bear/Wolf, Rank 2 Focus!)",
            "bonus": "Dedicated Stats",
            "traits": [
              "Polymorph",
              "Focus"
            ],
            "dmg": "Fixed +9 attack (or +10/+11 with +2 status using own mod!), 2d8+1 jaws + 5 temp HP!"
          },
          {
            "name": "Staff / Untamed Shift (Humanoid)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Two-Hand d8"
            ],
            "dmg": "1d8+3 bludgeoning"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Untamed Form",
            "url": "https://2e.aonprd.com/Search.aspx?q=Untamed+Form"
          },
          {
            "label": "Untamed Shift",
            "url": "https://2e.aonprd.com/Search.aspx?q=Untamed+Shift"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Handwraps, Hide Armor, Primal Spells Rank 2 (Mist, Oaken Resilience, Heal).",
        "why": "<strong>Level 3</strong> is the breakout milestone for the <strong>Untamed Order</strong>: <em>Untamed Form</em> automatically heightens to <strong>Rank 2</strong> and unlocks <strong><em>Animal Form</em></strong> (Bear, Wolf, Cat, Ape) with 2 damage dice (<code>2d8</code>), +5 temp HP, and 40-ft Speed!",
        "turn": "<span class='pf-act'>[2]</span> <em>Untamed Form</em> (shifts into Wolf 40 ft or Bear, +5 temp HP) → <span class='pf-act'>[1]</span> <em>Jaws</em> (<code>2d8+1</code>).",
        "sources": [
          {
            "label": "Class: Druid",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=34"
          },
          {
            "label": "Subclass: Untamed Order",
            "url": "https://2e.aonprd.com/Search.aspx?q=Untamed+Order"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Kaelen is a weathered, wind-tanned human nomad wearing layered wolfskin armor, bone beads, and scars earned running alongside mountain packs. Restless indoors and deeply attuned to the predatory rhythm of the wild, he spends minimal time chanting from afar—preferring to drop into a blur of fur and fang via Untamed Form and tear straight into enemy archers beside the party's fighters.",
        "tactics": "Open Round 1 with Untamed Form [2] (automatically heightening to Rank 2 Animal Form at Level 3!) to shift into a Bear (2d8+1 jaws, 5 temp HP) or Wolf (40-ft Speed, knockdown potential) and Strike immediately! Use your normal Primal slots for pre-combat buffs (Oaken Resilience), battlefield obscuring Mist, or emergency out-of-form Heals when dropping back to human shape.",
        "strengths": "Huge Level 3 power spike via Rank 2 Animal Form (two damage dice a full level before martials get Striking runes!), 40-ft animal speed, Expert Perception (+10) and Athletics (+10).",
        "weaknesses": "Cannot cast spells while polymorphed in Animal Form, and animal form AC scales by spell rank rather than full armor runes, so watch out against boss-tier attackers.",
        "exploration": "Lead wilderness navigation with Survival (+8) and Expert Perception (+10), and Refocus 10 minutes after every combat so Untamed Form is always charged.",
        "progression": "Grab Form Control (Lv 4) for 1-hour exploration wild shapes and +1 Handwraps of Mighty Blows (allowing you to use your own attack bonus with +2 status when higher!)."
      },
      {
        "id": "druid-3",
        "buildIdx": 3,
        "classId": "druid",
        "className": "Druid",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=34",
        "sourceBook": "Player Core 1",
        "tradition": "Primal",
        "name": "Tempesta Sky-Bolt",
        "level": 3,
        "role": "Controller",
        "subclass": "Storm Order",
        "ancestry": "Elf (Cavern)",
        "bg": "Sailor",
        "keyAttr": "Wis",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+4",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Sailor (+Dex, +Wis) + Class (+Wis) + 4 Free (+Wis, +Dex, +Con, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "20 (22)",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T (+2 shield/stance)",
        "perc": "+11",
        "percRank": "E",
        "percFormula": "Wis +4 + E +7 (Init +13 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Wis +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+11",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +3 + T +5), Will (Wis +4 + E +7)",
        "attacks": [
          {
            "name": "Tempest Surge (Rank 2 Focus Spell!)",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Electricity"
            ],
            "dmg": "2d12 electricity at 60 ft (basic Reflex DC 19) + Clumsy 2 on failure!"
          },
          {
            "name": "Floating Flame / Thunderstrike (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Primal"
            ],
            "dmg": "3d6 sustainable fire (Reflex DC 19) or 2d12 electricity + 2d4 sonic (Reflex DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Nature",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Storm Born",
            "url": "https://2e.aonprd.com/Search.aspx?q=Storm+Born"
          },
          {
            "label": "Reach Spell",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reach+Spell"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Studded Leather, Wooden Shield, Holly & Mistletoe, 1 Focus Point (Tempest Surge), 3 Rank 1 + 2 Rank 2 Primal slots.",
        "why": "The <strong>Level 3 Storm Order</strong> blasts for <strong><code>2d12</code> electricity</strong> + <em>Clumsy 2</em> via <em>Tempest Surge</em> (rechargeable every 10 minutes!) while seeing right through her own <em>Mist</em> clouds thanks to <em>Storm Born</em>.",
        "turn": "<span class='pf-act'>[2]</span> <em>Tempest Surge</em> (<code>2d12</code> electricity + Clumsy 2, DC 19) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 22).",
        "sources": [
          {
            "label": "Class: Druid",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=34"
          },
          {
            "label": "Subclass: Storm Order",
            "url": "https://2e.aonprd.com/Search.aspx?q=Storm+Order"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Tempesta is a sharp-featured Cavern elf storm-caller with windswept silver hair crackling with static and dark sea-weathered leathers smelling of ozone and salt spray. Having survived a hurricane that shattered her ship on jagged reefs, she respects the sky's fury above all mortal kings—striding calmly through blinding mists that leave her foes helpless while calling down devastating bolts of lightning.",
        "tactics": "Drop Tempest Surge [2] (2d12 electricity + Clumsy 2 on failure!) early in combat to soften up high-AC bosses for your martial allies—and remember you have 2 Focus Points so you can fire it twice per encounter! Combine Mist with Storm Born (you ignore weather/fog concealment!) to create one-sided kill zones, finishing turns with Raise a Shield (AC 22) or Reach Spell.",
        "strengths": "Top-tier single-target focus blasting (2d12 + Clumsy 2 debuff every fight!), lightning-fast Initiative (+13 with Incredible Initiative!), and 30-ft Elven Speed.",
        "weaknesses": "Low HP (33) and Trained Reflex (+8) mean she should never stand in prolonged melee; electricity-immune monsters force pivoting to cold/fire Primal spells.",
        "exploration": "Scout ahead with Expert Perception (+11) and Nature (+11), track weather shifts, and Refocus after battles to keep both Focus Points full.",
        "progression": "Pick up Wind Caller / Order Explorer (Leaf for Cornucopia) and a Wand of Tailwind (Rank 2: +10 ft Speed for 8 hours!)."
      }
    ]
  },
  {
    "classId": "exemplar",
    "className": "Exemplar",
    "source": "War of Immortals",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=65",
    "tradition": "Non-Magical",
    "classHp": 10,
    "builds": [
      {
        "id": "exemplar-1",
        "buildIdx": 1,
        "classId": "exemplar",
        "className": "Exemplar",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=65",
        "sourceBook": "War of Immortals",
        "tradition": "Non-Magical",
        "name": "Achilleis Flame-Bearer",
        "level": 3,
        "role": "Striker",
        "subclass": "Ikons: Gleaming Blade, Scar of the Survivor, Thousand-League Sandals",
        "ancestry": "Human (Versatile)",
        "bg": "Gladiator",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+2",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Str, +Con) + Gladiator (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Dex, +Con).",
        "hp": "50 HP",
        "hpNum": 50,
        "hpFormula": "8 Human + 3×(10 Cl. + 3 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+5",
        "percRank": "E",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft (+10 ft Sandals)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +2 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 War Lance (Gleaming Blade Ikon)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Reach",
              "Magical"
            ],
            "dmg": "1d8+4 piercing (+2 spirit damage in Immanence!)"
          },
          {
            "name": "Javelin",
            "bonus": "+7 (+2 / -3)",
            "traits": [
              "Thrown 30 ft"
            ],
            "dmg": "1d6+4 piercing"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Performance",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Energized Spark",
            "url": "https://2e.aonprd.com/Search.aspx?q=Energized+Spark"
          },
          {
            "label": "Root Epithet Lv 3: The Brave",
            "url": "https://2e.aonprd.com/Search.aspx?q=The+Brave"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 War Lance, Breastplate, 3 sacred Ikons channeling his Divine Spark.",
        "why": "At <strong>Level 3</strong>, the Exemplar unlocks his <strong>Root Epithet</strong> (<em>The Brave</em>: +1 vs fear and free <em>Demoralize</em> after Transcending!). He cycles his Divine Spark between spirit-infused double Strikes and <em>Scar of the Survivor</em> (<code>1d8+3</code> self-heal in <span class='pf-act'>[1]</span>).",
        "turn": "<span class='pf-act'>[2]</span> Transcendence of <em>Gleaming Blade</em> (2 Strikes at +10 with spirit damage) → shifts Spark to <em>Scar of the Survivor</em> → <span class='pf-act'>[1]</span> <em>Step</em>.",
        "sources": [
          {
            "label": "Class: Exemplar",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=65"
          },
          {
            "label": "Subclass: Exemplar",
            "url": "https://2e.aonprd.com/Search.aspx?q=Exemplar"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Achilleis is a bronze-tanned human arena champion whose gleaming war lance, glowing silver battle-scar, and winged leather sandals pulse with a stolen spark of solar divinity. Charismatic, bold, and eager to test his mettle against legendary monsters, he fights like a hero stepped straight out of an ancient epic—leaping across the arena in bursts of golden light as his Divine Spark flows seamlessly from blade to body.",
        "tactics": "Start with your Spark in Gleaming Blade, unleash its 2-action Transcendence (two spirit-empowered Strikes + free Demoralize from The Brave Root Epithet!), which shifts your Spark into Scar of the Survivor—setting up a 1-action 1d8+3 self-heal on Turn 2 while cycling back into Thousand-League Sandals (+10 ft Speed) or your blade! Never leave the Spark stagnant.",
        "strengths": "High-octane martial damage (+2 spirit bonus in Immanence), built-in 1-action self-healing without spell slots, 50 HP, and mythic burst mobility.",
        "weaknesses": "Trained Reflex (+7) and no shield leave him taking steady hits in melee; requires planning your 3-Ikon Spark rotation one turn ahead.",
        "exploration": "Scout with Expert Perception (+7), use Athletics (+11) for heroic feats of strength, and heal between rooms easily using Scar of the Survivor.",
        "progression": "Add a Striking rune to your War Lance at Level 4 and grab Only the Worthy or Twin Stars to expand your weapon art."
      },
      {
        "id": "exemplar-2",
        "buildIdx": 2,
        "classId": "exemplar",
        "className": "Exemplar",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=65",
        "sourceBook": "War of Immortals",
        "tradition": "Non-Magical",
        "name": "Valeria the Invincible",
        "level": 3,
        "role": "Defender",
        "subclass": "Ikons: Mirrored Aegis, Titan's Breaker, Victor's Wreath",
        "ancestry": "Dwarf (Rock)",
        "bg": "Guard",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+2",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Str, -Cha) + Guard (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Wis).",
        "hp": "49 HP",
        "hpNum": 49,
        "hpFormula": "10 Dwarf + 3×(10 Cl. + 3 Con)",
        "ac": "20 (22)",
        "acFormula": "Chain Mail: 10 +4 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +2 + T +5",
        "speed": "20 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +1 + T +5), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "+1 Warhammer (Titan's Breaker Ikon)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Shove",
              "Magical"
            ],
            "dmg": "1d8+4 bludgeoning (+2 spirit in Immanence)"
          },
          {
            "name": "Raise the Island / Mirrored Aegis [1]",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Transcendence"
            ],
            "dmg": "Protects nearby allies (+1 status to AC in a 15-ft aura!)"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Mirrored Aegis",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mirrored+Aegis"
          },
          {
            "label": "Victor's Wreath",
            "url": "https://2e.aonprd.com/Search.aspx?q=Victor%27s+Wreath"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "+1 Warhammer, Steel Shield (Mirrored Aegis), Chain Mail.",
        "why": "Her <strong>Mirrored Aegis</strong> shares a +1 status bonus to AC with every ally in a 15-ft aura, while <strong>Victor's Wreath</strong> grants +1 status to attacks and lets an ally reroll a failed saving throw!",
        "turn": "<span class='pf-act'>[1]</span> <em>Strike</em> (+10, <code>1d8+6</code>) → <span class='pf-act'>[1]</span> Transcendence of <em>Mirrored Aegis</em> (raises shield to AC 22 + shields allies) → <span class='pf-act'>[1]</span> <em>Trip</em>.",
        "sources": [
          {
            "label": "Class: Exemplar",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=65"
          },
          {
            "label": "Subclass: Exemplar",
            "url": "https://2e.aonprd.com/Search.aspx?q=Exemplar"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Valeria is an indomitable Rock dwarf sentinel bearing a mirror-polished steel shield, a heavy rune-carved warhammer, and a laurel wreath of beaten gold woven into her helm. Forged by decades defending mountain passes against subterranean horrors, she embodies calm, unyielding solidarity—reflecting incoming danger away from her companions while inspiring them to shake off terror and spells alike.",
        "tactics": "Keep your Divine Spark cycling between Mirrored Aegis (granting +1 status AC to all allies within 15 ft while raising your shield to AC 22!) and Victor's Wreath (granting +1 status to ally attacks and letting an ally reroll a failed save!). Mix in +10 Titan's Breaker warhammer swings and Athletics Trips (+11) while holding your Reaction for Shield Block.",
        "strengths": "Provides Paladin-grade party AC/attack auras without magic, sturdy 49 HP, high Fortitude (+10) and Will (+9), and strong melee control.",
        "weaknesses": "20-ft Dwarven Speed and Trained Reflex (+6) make spreading out across huge maps tricky; wants allies fighting in tight formation around her.",
        "exploration": "Lead the party with Defend (shield pre-raised) and Expert Perception (+9), keeping morale high and obstacles cleared via Athletics (+11).",
        "progression": "Grab a Striking rune (Lv 4), Minor Sturdy Shield (Lv 4–5), and Fleet so you keep pace with allies."
      },
      {
        "id": "exemplar-3",
        "buildIdx": 3,
        "classId": "exemplar",
        "className": "Exemplar",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=65",
        "sourceBook": "War of Immortals",
        "tradition": "Non-Magical",
        "name": "Kurosawa Star-Arrow",
        "level": 3,
        "role": "Striker",
        "subclass": "Ikons: Starshot, Gaze Sharp as Steel, Shadow Sheath",
        "ancestry": "Elf (Woodland)",
        "bg": "Scout",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+2",
          "Dex": "+4",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Str, -Con) + Scout (+Dex, +Con) + Class (+Dex) + 4 Free (+Dex, +Str, +Con, +Wis).",
        "hp": "39 HP",
        "hpNum": 39,
        "hpFormula": "6 Elf + 3×(10 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+6",
        "percRank": "E",
        "percFormula": "Wis +1 + T +5 (Init +8 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+9",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +4 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Composite Longbow (Starshot Ikon)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Deadly d10",
              "Propulsive",
              "Range 100 ft"
            ],
            "dmg": "1d8+1 piercing + 2 spirit (explosive starshot AoE on Transcendence!)"
          },
          {
            "name": "Shortsword (Backup)",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d6+2 piercing"
          }
        ],
        "skills": [
          {
            "name": "Stealth",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Starshot",
            "url": "https://2e.aonprd.com/Search.aspx?q=Starshot"
          },
          {
            "label": "Root Epithet Lv 3: The Cunning",
            "url": "https://2e.aonprd.com/Search.aspx?q=The+Cunning"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Composite Longbow, Leather Armor, 30 arrows.",
        "why": "The <strong>Level 3 Dexterity Exemplar</strong> turns bow shots into explosive bursts of starlight (splash area damage), then shifts his Divine Spark into his shadow ikon to vanish at turn's end with <strong>Stealth +11</strong>.",
        "turn": "<span class='pf-act'>[2]</span> Transcendence of <em>Starshot</em> (explosive area shot) → shifts Spark → <span class='pf-act'>[1]</span> <em>Hide</em> (+11).",
        "sources": [
          {
            "label": "Class: Exemplar",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=65"
          },
          {
            "label": "Subclass: Exemplar",
            "url": "https://2e.aonprd.com/Search.aspx?q=Exemplar"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Kurosawa is a lean, hooded Woodland elf marksman whose slender composite longbow shimmers with faint astral frost while a dark shadow-woven quiver clings silently to his hip. Patient as winter moonlight and deadly at a hundred paces, he speaks little during council—letting explosive arrows of pure starlight announce his position before he vanishes effortlessly back into the treeline.",
        "tactics": "Open from range with Starshot's Transcendence [2] to turn your arrow into an explosive burst of starlight across clustered enemies, shifting your Divine Spark into Gaze Sharp as Steel (boosting accuracy/awareness) or Shadow Sheath—then use your 3rd action to Hide with Expert Stealth (+11) so your next shot catches targets Off-Guard!",
        "strengths": "Rare ranged AoE capability on a pure martial archer, 100-ft range + 30-ft Speed, Expert Perception (+8) and Initiative (+10), and effortless Stealth resetting.",
        "weaknesses": "Longbow's Volley trait imposes -2 within 30 ft (requiring you to draw your Agile Shortsword or reposition if rushed); modest 39 HP.",
        "exploration": "Always declare Avoid Notice (rolling Stealth +11 for Initiative!) or Scout ahead through forest and dungeon corridors.",
        "progression": "Get a Striking rune at Level 4 (2d8+1 + spirit!) and Hurl at the Horizon / Point-Blank feats to eliminate close-range penalties."
      }
    ]
  },
  {
    "classId": "fighter",
    "className": "Fighter",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=35",
    "tradition": "Non-Magical",
    "classHp": 10,
    "builds": [
      {
        "id": "fighter-1",
        "buildIdx": 1,
        "classId": "fighter",
        "className": "Fighter",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=35",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Thrain Iron-Breaker",
        "level": 3,
        "role": "Defender",
        "subclass": "Sword & Board (Full Plate)",
        "ancestry": "Dwarf (Forge)",
        "bg": "Guard",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+2",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Str, -Cha) + Guard (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Wis).",
        "hp": "52 HP",
        "hpNum": 52,
        "hpFormula": "10 Dwarf + 3×(10 Cl. + 3 Con) + 3 Tough.",
        "ac": "21 (23)",
        "acFormula": "Full Plate (Bulwark +3 Reflex): 10 +6 arm. +5 T (+2 shield/stance)",
        "perc": "+9",
        "percRank": "E",
        "percFormula": "Wis +2 + E +7",
        "speed": "20 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "E"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +1 + E +7), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "+1 Battle Axe (Expert +7 from Level 1!)",
            "bonus": "+12 (+7 / +2)",
            "traits": [
              "Sweep",
              "+1 Rune"
            ],
            "dmg": "1d8+4 slashing (Crit: (1d8+4)×2)"
          },
          {
            "name": "Light Hammer (Agile)",
            "bonus": "+11 (+7 / +3)",
            "traits": [
              "Agile",
              "Thrown 20 ft"
            ],
            "dmg": "1d6+4 bludgeoning"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Warfare Lore",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Sudden Charge",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sudden+Charge"
          },
          {
            "label": "Reactive Strike",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reactive+Strike"
          },
          {
            "label": "Bravery (Expert Will Lv 3!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bravery"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Full Plate (+6 AC), Steel Shield (Hardness 5), +1 Battle Axe.",
        "why": "At <strong>Level 3</strong>, the Fighter gains <strong>Bravery</strong> (Will becomes Expert +9 and automatically reduces any <em>Frightened</em> value by 1!), attacks at a blistering <strong>+12 to hit</strong> (+2 ahead of other martials), and locks down the front line at <strong>AC 23</strong> with shield raised.",
        "turn": "<span class='pf-act'>[2]</span> <em>Sudden Charge</em> (40 ft + Strike +12) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 23). Off-turn: <span class='pf-act'>[R]</span> <em>Reactive Strike</em> (+12) or <em>Shield Block</em>.",
        "sources": [
          {
            "label": "Class: Fighter",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=35"
          },
          {
            "label": "Subclass: Fighter",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fighter"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Thrain is a granite-jawed Forge dwarf guard captain encased in scarred full plate, gripping a notched battle axe in one calloused fist and a heavy iron-rimmed shield in the other. A veteran of a hundred tunnel watches who trusts tempered steel far more than flashy sorcery, he meets every charge with dry dwarven gallows humor—anchoring narrow corridors like a living portcullis while his axe finds every gap in enemy armor.",
        "tactics": "Use Sudden Charge [2] to slam straight into the enemy front line on Round 1 with a blistering +12 Expert attack (+2 ahead of every other martial!), then Raise your Shield [1] (AC 23). Every round off-turn, force enemies into a brutal choice: trigger your +12 Reactive Strike by moving/casting/standing, or bounce off your AC 23 shield and eat Shield Block!",
        "strengths": "Unmatched melee accuracy (+12 at Lv 3 = frequent crits!), AC 21/23 Full Plate with Bulwark, 52 HP, Bravery (Expert Will + reduces Frightened by 1!), and Expert in ALL 3 saves at Lv 3.",
        "weaknesses": "20-ft Speed limits mobility against ranged kiting enemies; limited ranged options beyond throwing light hammers (20 ft).",
        "exploration": "Lead the marching order with Defend (shield raised at AC 23 from the start of combat!), spot ambushes with Expert Perception (+9), and repair gear with Crafting (+5).",
        "progression": "Grab a Striking rune (Lv 4) and Minor Sturdy Shield (Lv 4), plus Aggressive Block (Lv 2/4) to shove or make attackers Off-Guard whenever you Shield Block!"
      },
      {
        "id": "fighter-2",
        "buildIdx": 2,
        "classId": "fighter",
        "className": "Fighter",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=35",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Valko Twin-Blade",
        "level": 3,
        "role": "Striker",
        "subclass": "Dual-Wielder (Double Slice)",
        "ancestry": "Human (Versatile)",
        "bg": "Gladiator / Duelist",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Str, +Dex) + Duelist (+Str, +Dex) + Class (+Str) + 4 Free (+Str, +Con, +Con, +Wis).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+9",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +2 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Pick (Main Hand, Expert)",
            "bonus": "+12 (+7 / +2)",
            "traits": [
              "Fatal d10"
            ],
            "dmg": "1d6+4 piercing (Fatal Crit: (1d10+4)×2 + 1d10!)"
          },
          {
            "name": "Light Pick (Off-Hand, Agile, Expert)",
            "bonus": "+11 (+7 / +3)",
            "traits": [
              "Agile",
              "Fatal d8"
            ],
            "dmg": "1d4+4 piercing (Fatal Crit: (1d8+4)×2 + 1d8!)"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Double Slice",
            "url": "https://2e.aonprd.com/Search.aspx?q=Double+Slice"
          },
          {
            "label": "Intimidating Strike",
            "url": "https://2e.aonprd.com/Search.aspx?q=Intimidating+Strike"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Pick (35 gp), Light Pick (standard, Agile), Breastplate (8 gp), 2 Minor Healing Potions.",
        "why": "<em>Double Slice</em> <span class='pf-act'>[2]</span> delivers <strong>two full-accuracy Strikes (+12 and +12 with ZERO MAP!)</strong> using his <em>Agile</em> off-hand light pick. Against a Level 3 foe (AC 19), he critically hits on a 17+ and detonates devastating <strong>Fatal</strong> dice!",
        "turn": "<span class='pf-act'>[1]</span> <em>Stride</em> (30 ft) into flanking → <span class='pf-act'>[2]</span> <em>Double Slice</em> (+12 then +12 with no MAP!).",
        "sources": [
          {
            "label": "Class: Fighter",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=35"
          },
          {
            "label": "Subclass: Double Slice",
            "url": "https://2e.aonprd.com/Search.aspx?q=Double+Slice"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Valko is a lean, swaggering human pit-duelist covered in arena tattoos, carrying a wickedly curved war pick in his right hand and a razor-balanced light pick in his left. Trained to finish fights before the crowd can catch its breath, he fights with ferocious economy—weaving past guards' blades to hammer twin steel spikes straight through heavy breastplates in a shower of sparks.",
        "tactics": "Stride (30 ft with Fleet) into a flanking position with an ally so the target is Off-Guard (-2 AC), then unleash Double Slice [2]: BOTH Strikes roll at your full +12 Expert bonus with ZERO Multiple Attack Penalty! Because both picks carry the Fatal trait (d10 and d8), every +/- 10 critical hit spikes for devastating damage.",
        "strengths": "Highest reliable single-target melee DPR in early PF2e (two +12 attacks per turn!), explosive Fatal critical damage, 30-ft Speed, and Expert in all three saves at Level 3.",
        "weaknesses": "Both hands are occupied by weapons (making shields, potions, and free-hand maneuvers awkward without dropping an item), and AC 20 leaves him slightly softer than shield Fighters.",
        "exploration": "Scout flanking lanes with Expert Perception (+8) and Acrobatics (+7), and keep Medicine (+6) ready to patch scrapes between bouts.",
        "progression": "Equip Striking runes on BOTH picks (or use Doubling Rings at Level 3–4 so runes on your main pick automatically copy to your off-hand pick for just 50 gp!)."
      },
      {
        "id": "fighter-3",
        "buildIdx": 3,
        "classId": "fighter",
        "className": "Fighter",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=35",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Lady Isolde the Halberdier",
        "level": 3,
        "role": "Controller",
        "subclass": "Reach & Trip Polearm Fighter",
        "ancestry": "Elf (Ancient)",
        "bg": "Knight / Noble",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+2",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Str, -Con) + Knight (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Wis).",
        "hp": "39 HP",
        "hpNum": 39,
        "hpFormula": "6 Elf + 3×(10 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7 (Init +10 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+9",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +2 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Guisarme (10-ft Reach + Trip!)",
            "bonus": "+12 (+7 / +2)",
            "traits": [
              "Reach 10 ft",
              "Trip"
            ],
            "dmg": "1d10+4 slashing (+1 item bonus to Athletics for Trip!)"
          },
          {
            "name": "Gauntlet (Free-Hand Agile)",
            "bonus": "+11 (+7 / +3)",
            "traits": [
              "Agile",
              "Free-Hand"
            ],
            "dmg": "1d4+4 bludgeoning"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Warfare Lore",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Lunge (15-ft Reach!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Lunge"
          },
          {
            "label": "Swipe",
            "url": "https://2e.aonprd.com/Search.aspx?q=Swipe"
          },
          {
            "label": "Reactive Strike",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reactive+Strike"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Guisarme (35 gp — +1 item bonus to Trip checks only), Breastplate (8 gp), Gauntlet, Minor Healing Potion.",
        "why": "The <strong>premier Level 3 battlefield controller</strong>: she Trips enemies from 10 ft away (<strong>Athletics +12</strong> with her +1 Guisarme), steps back, and when the prone foe spends an action to <em>Stand</em>, she punishes them with a <strong>+12 Reactive Strike (<code>1d10+4</code>)</strong>!",
        "turn": "<span class='pf-act'>[1]</span> <em>Trip</em> at 10-ft reach (+12) → <span class='pf-act'>[1]</span> <em>Strike</em> (+7 vs Prone target = -2 AC) → <span class='pf-act'>[1]</span> <em>Step</em> back.",
        "sources": [
          {
            "label": "Class: Fighter",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=35"
          },
          {
            "label": "Subclass: Fighter",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fighter"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Lady Isolde is a poised, silver-armored Ancient Elf knight who commands the battlefield with a gleaming ten-foot guisarme and aristocratic precision. Trained in elven polearm academies where elegance and spatial control matter more than brute strength, she rarely lets an enemy take a clean swing—hooking ankles from ten feet away before punishing anyone foolish enough to scramble back upright.",
        "tactics": "Stay 10 ft away from melee foes! Open your turn with Trip (Athletics +12 using your +1 Guisarme's Trip trait!) to knock the enemy Prone (-2 AC, -2 attacks), follow with a +7 Strike against their lowered AC, and Step 5 ft back. On their turn, standing up provokes your +12 Reactive Strike (1d10+4), AND they must spend another action just to close the gap!",
        "strengths": "Premier melee action-denial controller: steals 1–2 actions per enemy turn, boasts 30-ft Speed, +10 Initiative, and Expert saves across Fortitude, Reflex, and Will.",
        "weaknesses": "Lower HP (39) than Dwarf/Human Fighters; Huge enemies or Trip-immune oozes/fliers require switching from Trip to raw Lunge/Swipe damage.",
        "exploration": "Take point or second rank with Expert Perception (+8), handle noble Diplomacy (+5) and Warfare Lore (+6), and survey choke points before combat starts.",
        "progression": "Get a Striking rune on your Guisarme at Level 4 and pick up Slam Down / Knockdown (Lv 4) to deal full weapon damage AND Trip cleanly!"
      }
    ]
  },
  {
    "classId": "gunslinger",
    "className": "Gunslinger",
    "source": "Guns & Gears",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=20",
    "tradition": "Non-Magical",
    "classHp": 8,
    "builds": [
      {
        "id": "gunslinger-1",
        "buildIdx": 1,
        "classId": "gunslinger",
        "className": "Gunslinger",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=20",
        "sourceBook": "Guns & Gears",
        "tradition": "Non-Magical",
        "name": "Silas Lead-Eye",
        "level": 3,
        "role": "Striker",
        "subclass": "Way of the Sniper",
        "ancestry": "Halfling (Wildwood / Shadow)",
        "bg": "Bounty Hunter",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+0",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+2",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Halfling (+Dex, +Wis, +Con, -Str) + Bounty Hunter (+Dex, +Con) + Class (+Dex) + 4 Free (+Dex, +Str offset, +Wis, +Cha).",
        "hp": "36 HP",
        "hpNum": 36,
        "hpFormula": "6 Halfling + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+9",
        "percRank": "E",
        "percFormula": "Wis +2 + E +7 (Init +11 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + E +7), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "+1 Arquebus (Expert +7 from Level 1!)",
            "bonus": "+12 (+7 / +2)",
            "traits": [
              "Fatal d12",
              "Concussive",
              "Kickback",
              "Range 150 ft"
            ],
            "dmg": "1d8+2 piercing/bludgeoning (Fatal Crit: (1d12+2)×2 + 1d12!)"
          },
          {
            "name": "Backup Dagger",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d4 piercing"
          }
        ],
        "skills": [
          {
            "name": "Stealth",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Covered Reload",
            "url": "https://2e.aonprd.com/Search.aspx?q=Covered+Reload"
          },
          {
            "label": "Cover Fire",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cover+Fire"
          },
          {
            "label": "Fake Out [R]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fake+Out"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Arquebus (45 gp) with Tripod (negates Kickback Str penalty), 30 black powder rounds, Backup Dagger, Leather Armor.",
        "why": "At <strong>Level 3</strong>, Silas fires at <strong>+12 to hit</strong> (+2 ahead of other ranged classes) to hunt massive <strong>Fatal d12</strong> crits (average 29 damage in one shot!). <em>Covered Reload</em> <span class='pf-act'>[1]</span> reloads his arquebus while rolling <strong>Expert Stealth (+11)</strong> to catch targets <em>Off-Guard</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Strike</em> from Stealth (+12 vs Off-Guard target) → <span class='pf-act'>[1]</span> <em>Covered Reload</em> (reload + <em>Hide</em> +11) → <span class='pf-act'>[1]</span> <em>Take Cover</em>.",
        "sources": [
          {
            "label": "Class: Gunslinger",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=20"
          },
          {
            "label": "Subclass: Way of the Sniper",
            "url": "https://2e.aonprd.com/Search.aspx?q=Way+of+the+Sniper"
          },
          {
            "label": "Ancestry: Halfling",
            "url": "https://2e.aonprd.com/Search.aspx?q=Halfling"
          }
        ],
        "bio": "Silas is a quiet, sharp-eyed Wildwood halfling bounty hunter wrapped in a dust-colored poncho, hauling a custom-fitted arquebus nearly as tall as he is along with a collapsible iron tripod. Patient enough to wait motionless in damp brush for hours, he speaks only when a contract's price is being negotiated—preferring to end dangerous quarries with a single thunderous crack from a hundred paces before they ever spot the smoke.",
        "tactics": "Set up behind cover on Round 1 (using Avoid Notice for Stealth +11 Initiative!) and open with a +12 Expert Arquebus shot against an Off-Guard target to trigger One Shot, One Kill and hunt massive Fatal d12 critical hits! Follow every shot with Covered Reload [1] (reloads while Hiding or Taking Cover) and keep your Reaction ready for Fake Out to grant allies +1/+2 to hit!",
        "strengths": "Blistering +12 ranged accuracy at Lv 3, terrifying Fatal d12 critical spikes (avg 29 dmg in one bullet!), 150-ft range, and top-tier Stealth (+11) + Perception (+9).",
        "weaknesses": "Reloading every shot slows sustained fire if forced to move; non-crit shots deal modest base damage (1d8+2), and Will (+7) is his softest defense.",
        "exploration": "Always declare Avoid Notice (rolling Stealth +11 for Initiative) or Scout ahead from elevated vantage points, tracking quarries via Survival (+7).",
        "progression": "Grab a Striking rune on your Arquebus at Level 4 (jumping crits to (2d12+2)×2 + 1d12!) and Risky Reload / Running Reload at Lv 2–4."
      },
      {
        "id": "gunslinger-2",
        "buildIdx": 2,
        "classId": "gunslinger",
        "className": "Gunslinger",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=20",
        "sourceBook": "Guns & Gears",
        "tradition": "Non-Magical",
        "name": "Carmen Twin-Trigger",
        "level": 3,
        "role": "Support",
        "subclass": "Way of the Pistolero",
        "ancestry": "Human (Versatile)",
        "bg": "Gambler",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+0",
          "Dex": "+4",
          "Con": "+1",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+3"
        },
        "attrNote": "9 boosts: Human (+Dex, +Cha) + Gambler (+Dex, +Cha) + Class (+Dex) + 4 Free (+Dex, +Cha, +Con, +Wis).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Human + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +4 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Dueling Pistol (Expert)",
            "bonus": "+12 (+7 / +2)",
            "traits": [
              "Fatal d10",
              "Concussive",
              "Concealable",
              "Range 60 ft"
            ],
            "dmg": "1d6+1 piercing/bludgeoning (Fatal Crit: (1d10+1)×2 + 1d10)"
          },
          {
            "name": "Off-Hand Dagger",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d4 piercing"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Raconteur's Reload",
            "url": "https://2e.aonprd.com/Search.aspx?q=Raconteur%27s+Reload"
          },
          {
            "label": "Fake Out [R]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fake+Out"
          },
          {
            "label": "Intimidating Glare",
            "url": "https://2e.aonprd.com/Search.aspx?q=Intimidating+Glare"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Dueling Pistol (47 gp), Backup Dagger, Leather Armor, 30 black powder rounds, Minor Healing Potion.",
        "why": "The <strong>Level 3 Pistolero</strong> reloads while rolling <em>Demoralize</em> (<strong>Intimidation +11</strong>) via <em>Raconteur's Reload</em>, and triggers <strong><em>Fake Out</em> <span class='pf-act'>[R]</span></strong> with her +12 firearm attack to <em>Aid</em> an ally's Strike (DC 15: nearly guaranteed +1/+2 circumstance bonus every single round!).",
        "turn": "<span class='pf-act'>[1]</span> <em>Raconteur's Reload</em> (Demoralize +11 + reload) → <span class='pf-act'>[1]</span> <em>Strike</em> (+12) → <span class='pf-act'>[1]</span> <em>Step</em>. Off-turn: <span class='pf-act'>[R]</span> <em>Fake Out</em> (+2 to the Fighter's attack)!",
        "sources": [
          {
            "label": "Class: Gunslinger",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=20"
          },
          {
            "label": "Subclass: Way of the Pistolero",
            "url": "https://2e.aonprd.com/Search.aspx?q=Way+of+the+Pistolero"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Carmen is a flashy, razor-tongued human cardsharp wearing a wide-brimmed feathered hat, an ornate silver-filigree dueling pistol at her hip, and an intimidating grin that has emptied more saloons than her trigger finger. Raised on riverboat gambling halls where nerve matters more than raw muscle, she treats combat like a high-stakes bluff—rattling foes with theatrical banter while slipping fresh powder into her barrel and setting up her teammates for the winning blow.",
        "tactics": "Loop Raconteur's Reload [1] (Demoralize +11 with Demon Mask AND reload simultaneously!) → Strike (+12 Expert with +1 Dueling Pistol) → Step or Create a Diversion. Never underestimate your Reaction: Fake Out [R] uses your loaded pistol and massive +12 firearm attack to Aid an ally's Strike (DC 15)—giving your Fighter or Magus a near-guaranteed +2 circumstance bonus every round!",
        "strengths": "Elite ranged support + crit striker hybrid: bundles Demoralize into reloading, supplies constant +2 Aid reactions via Fake Out, and hits at +12 with Fatal d10.",
        "weaknesses": "Low HP (35) and Trained Will (+6) mean she must stay at mid-range (30–60 ft) and avoid getting cornered by melee bruisers.",
        "exploration": "Act as the party's smooth-talking face (Diplomacy/Deception +8, Intimidation +11) and gather town rumors while keeping her pistol primed.",
        "progression": "Pick up a Striking rune at Level 4, Pistol Twirl (Lv 2/4: Feint from 60 ft away!), and Cooperative Nature / Master Intimidation prep."
      },
      {
        "id": "gunslinger-3",
        "buildIdx": 3,
        "classId": "gunslinger",
        "className": "Gunslinger",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=20",
        "sourceBook": "Guns & Gears",
        "tradition": "Non-Magical",
        "name": "Vane Blade-and-Powder",
        "level": 3,
        "role": "Striker",
        "subclass": "Way of the Drifter",
        "ancestry": "Human (Aiuvarin / Half-Elf)",
        "bg": "Sailor",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+2",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Dex, +Str) + Sailor (+Str, +Dex) + Class (+Dex) + 4 Free (+Dex, +Con, +Con, +Wis).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Human + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Dueling Pistol (Main Hand, Expert)",
            "bonus": "+12 (+7 / +2)",
            "traits": [
              "Fatal d10",
              "Concussive"
            ],
            "dmg": "1d6+1 piercing/bludgeoning"
          },
          {
            "name": "Shortsword (Off-Hand, Trained +9)",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse",
              "Versatile S"
            ],
            "dmg": "1d6+2 piercing/slashing"
          }
        ],
        "skills": [
          {
            "name": "Acrobatics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Reloading Strike",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reloading+Strike"
          },
          {
            "label": "Sword and Pistol",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sword+and+Pistol"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Dueling Pistol, Shortsword, Leather Armor.",
        "why": "The <strong>Level 3 Drifter</strong> excels at swashbuckling skirmishes: <em>Reloading Strike</em> <span class='pf-act'>[1]</span> slashes with his sword while reloading his pistol one-handed, and <em>Sword and Pistol</em> makes the foe <em>Off-Guard</em> against his follow-up shot without provoking a Reactive Strike!",
        "turn": "<span class='pf-act'>[1]</span> <em>Reloading Strike</em> (sword + reload pistol) → <span class='pf-act'>[1]</span> <em>Strike</em> with pistol (target is Off-Guard!) → <span class='pf-act'>[1]</span> <em>Tumble Through</em> (Acrobatics +11).",
        "sources": [
          {
            "label": "Class: Gunslinger",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=20"
          },
          {
            "label": "Subclass: Way of the Drifter",
            "url": "https://2e.aonprd.com/Search.aspx?q=Way+of+the+Drifter"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Vane is a salt-stained, rakish half-elf former privateer with a brass-hilted shortsword in his left hand, a heavy dueling pistol in his right, and a tattered coat smelling of tar and black powder. Equally at home swinging from ship rigging or brawling through cramped tavern hallways, he scorns snipers who hide in trees—preferring to slash an enemy's guard open at point-blank range and fire straight through the gap.",
        "tactics": "Stay mobile right on the edge of melee! Open with Reloading Strike [1] (slashes with your Agile Shortsword while reloading your pistol one-handed!), immediately fire your +12 Dueling Pistol (Sword and Pistol makes the target Off-Guard AND prevents them from taking a Reactive Strike against your ranged shot!), then Tumble Through (Acrobatics +11) to deny enemy flanking.",
        "strengths": "Dynamic close-quarters switch-hitter with 41 HP (Toughness), Expert Fortitude (+9) & Reflex (+11), and seamless melee-to-firearm synergy.",
        "weaknesses": "Shortsword scales one step behind firearms (+11 vs +12) and uses Dex/Str hybrid damage; Trained Will (+6) leaves him open to fear and charm.",
        "exploration": "Scout decks, alleys, and narrow corridors with Acrobatics (+11), Stealth (+9), and Expert Perception (+8).",
        "progression": "Buy Doubling Rings or Striking runes on both weapons at Level 4, plus Running Reload / Paired Shots for burst turns."
      }
    ]
  },
  {
    "classId": "inventor",
    "className": "Inventor",
    "source": "Guns & Gears",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=19",
    "tradition": "Non-Magical",
    "classHp": 8,
    "builds": [
      {
        "id": "inventor-1",
        "buildIdx": 1,
        "classId": "inventor",
        "className": "Inventor",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=19",
        "sourceBook": "Guns & Gears",
        "tradition": "Non-Magical",
        "name": "Gideon Gear-Turn",
        "level": 3,
        "role": "Defender",
        "subclass": "Construct Innovation",
        "ancestry": "Gnome (Wellspring)",
        "bg": "Tinker",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Int, -Str) + Tinker (+Int, +Dex) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con; alternate boosts offset Str/Cha).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Light Crossbow (With Overdrive)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Reload 1",
              "Range 120 ft"
            ],
            "dmg": "1d8+2 piercing (+4 on Critical Overdrive!)"
          },
          {
            "name": "Construct Companion Lv 3 (Command [1])",
            "bonus": "Dedicated Stats",
            "traits": [
              "Minion",
              "Construct"
            ],
            "dmg": "Construct: AC 18, 36 HP, Strike +9 (1d8+3 + Overdrive) & Explode (4d6 fire area)!"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Explode (4d6 fire at Lv 3!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Explode"
          },
          {
            "label": "Searing Restoration (2d10 Heal)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Searing+Restoration"
          },
          {
            "label": "Quick Repair",
            "url": "https://2e.aonprd.com/Search.aspx?q=Quick+Repair"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Construct Companion (Medium, Lv 3), +1 Light Crossbow (38 gp), Repair Toolkit, Studded Leather.",
        "why": "At <strong>Level 3</strong>, the Inventor automatically gains <strong>Expert Crafting (+12)</strong> and <em>Explode</em> scales to <strong><code>4d6</code> fire</strong> (Reflex DC 19)! His <strong>Construct</strong> acts as an iron wall immune to poison, bleed, and mental effects while sharing his <em>Overdrive</em> damage bonus.",
        "turn": "<span class='pf-act'>[1]</span> <em>Overdrive</em> (Crafting +12) → <span class='pf-act'>[1]</span> <em>Command Construct</em> (Stride + Strike +9, <code>1d8+5</code>) → <span class='pf-act'>[1]</span> <em>Strike</em> with crossbow (+9).",
        "sources": [
          {
            "label": "Class: Inventor",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=19"
          },
          {
            "label": "Subclass: Construct Innovation",
            "url": "https://2e.aonprd.com/Search.aspx?q=Construct+Innovation"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Gideon is an endlessly chattering Wellspring gnome tinkerer with grease-stained fingers, magnifying spectacles perched on his forehead, and a clanking, brass-and-iron mechanical guardian stomping faithfully at his heels. Convinced that precision gears outshine fickle wizardry any day, he spends every campfire tightening bolts and tuning steam valves—while in battle, he calmly fires crossbow bolts from safety as his construct charges straight into the flames.",
        "tactics": "Open Round 1 with Overdrive [1] (Expert Crafting +12!) to grant BOTH yourself AND your Construct Companion +2/+4 flat bonus damage on every hit! Spend [1] each turn to Command your Construct (AC 18, 36 HP, Strike +9 for 1d8+5, immune to poison/bleed/mental!) to flank for allies or rush into crowds and detonate Explode [2] (4d6 fire!) from the Construct's square while Gideon stays safely at range.",
        "strengths": "Two bodies on the map (Construct absorbs hits and provides instant flanking!), 4d6 non-magical AoE Explode at Lv 3, Expert Crafting (+12), and 2d10 combat healing via Searing Restoration.",
        "weaknesses": "Unstable actions (Explode, Searing Restoration) require a DC 15 flat check or lock out further Unstable uses until a 10-minute repair; Trained Perception (+5) and Reflex (+8).",
        "exploration": "Keep shields and your Construct topped off in minutes with Quick Repair (+12 Crafting!), and use Investigate (Arcana/Society +9) to inspect dungeon machinery.",
        "progression": "Take Prototype Companion upgrades at Level 4 (Advanced Construct Companion: boosts Construct size, HP, AC, and attacks!) plus a Striking Crossbow."
      },
      {
        "id": "inventor-2",
        "buildIdx": 2,
        "classId": "inventor",
        "className": "Inventor",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=19",
        "sourceBook": "Guns & Gears",
        "tradition": "Non-Magical",
        "name": "Kendra Megavolt",
        "level": 3,
        "role": "Striker",
        "subclass": "Weapon Innovation (Modular Halberd)",
        "ancestry": "Human (Versatile)",
        "bg": "Blacksmith",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+3",
          "Dex": "+1",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Int, +Str) + Blacksmith (+Str, +Int) + Class (+Int) + 4 Free (+Int, +Str, +Dex, +Con).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Human + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +1 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Coil-Halberd (With Overdrive)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Reach 10 ft",
              "Trip",
              "Versatile Electricity"
            ],
            "dmg": "1d10+3 piercing/slashing + 2 to 4 Overdrive damage"
          },
          {
            "name": "Explode [2] (Unstable, Lv 3)",
            "bonus": "DC 19",
            "traits": [
              "Fire",
              "Unstable"
            ],
            "dmg": "4d6 fire in a 5-ft emanation (basic Reflex DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Entangling Form (Adds Trip!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Entangling+Form"
          },
          {
            "label": "Searing Restoration (2d10 HP)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Searing+Restoration"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Modified Halberd (37 gp), Breastplate (8 gp), Repair Toolkit, Minor Healing Potion.",
        "why": "The <strong>Level 3 Weapon Innovation</strong> grafts the <em>Trip</em> trait onto a d10 Reach Halberd, stacks <em>Overdrive</em> (+2/+4 flat damage), and cauterizes an ally's wounds for <code>2d10 HP</code> in <span class='pf-act'>[1]</span> via <em>Searing Restoration</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Overdrive</em> (Crafting +12) → <span class='pf-act'>[1]</span> <em>Trip</em> at 10-ft reach (+9 with +1 weapon) → <span class='pf-act'>[1]</span> <em>Strike</em> (+4 vs Prone foe, <code>1d10+5</code>).",
        "sources": [
          {
            "label": "Class: Inventor",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=19"
          },
          {
            "label": "Subclass: Weapon Innovation",
            "url": "https://2e.aonprd.com/Search.aspx?q=Weapon+Innovation"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Kendra is a fierce, soot-streaked human blacksmith's daughter carrying a crackling copper-coiled halberd that hums like a stormcloud when she flips its brass ignition switch. Frustrated by rigid guild traditions that forbade 'unsafe' metallurgy, she forged her own modular polearm capable of hooking foes off their feet and surging with raw electrical current whenever she pushes the coils into Overdrive.",
        "tactics": "Ignite Overdrive [1] on Turn 1 (Crafting +12 for +2/+4 flat damage on every swing!). Fight from 10-ft reach using your modified Coil-Halberd's grafted Trip trait (Athletics +8/+9 with weapon item bonus) to drop melee foes Prone, follow with a heavy d10 Reach Strike, and save Searing Restoration [1] (2d10 HP) or Explode [2] (4d6 fire) for clutch moments.",
        "strengths": "Combines a d10 Reach + Trip polearm with Overdrive flat damage, 30-ft Speed (Fleet), Expert Crafting (+12), and non-magical combat healing.",
        "weaknesses": "Modest 35 HP and Trained Reflex (+6) make her more fragile than a Fighter in prolonged melee; Unstable burnout limits gadget spam to once per fight on average.",
        "exploration": "Serve as the party's blacksmith and trap analyst (Crafting +12, Arcana/Occultism +9), repairing shields and tuning your halberd during 10-minute breaks.",
        "progression": "Add a Striking rune at Level 4 (2d10+5/7!) and Megaton Strike (Lv 4: massive extra weapon damage die—and double extra dice when Unstable!)."
      },
      {
        "id": "inventor-3",
        "buildIdx": 3,
        "classId": "inventor",
        "className": "Inventor",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=19",
        "sourceBook": "Guns & Gears",
        "tradition": "Non-Magical",
        "name": "Balthazar Exosuit",
        "level": 3,
        "role": "Defender",
        "subclass": "Armor Innovation (Power Suit)",
        "ancestry": "Dwarf (Forge)",
        "bg": "Artisan / Engineer",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+3",
          "Dex": "+1",
          "Con": "+2",
          "Int": "+3",
          "Wis": "+1",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Int, -Cha) + Artisan (+Int, +Str) + Class (+Int) + 4 Free (+Str, +Str, +Con, +Dex).",
        "hp": "40 HP",
        "hpNum": 40,
        "hpFormula": "10 Dwarf + 3×(8 Cl. + 2 Con)",
        "ac": "20 (22)",
        "acFormula": "Power Suit (+4 AC, +1 Athletics): 10 +4 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "20 ft",
        "dc": "DC 18",
        "dcFormula": "10 + Int +3 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +1 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Warhammer (With Overdrive)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Shove"
            ],
            "dmg": "1d8+3 bludgeoning + 1 to 3 Overdrive damage"
          },
          {
            "name": "Explode [2] (Unstable, Lv 3)",
            "bonus": "DC 18",
            "traits": [
              "Fire",
              "Unstable"
            ],
            "dmg": "4d6 fire erupting around his suit (basic Reflex DC 18)!"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Muscular Exoskeleton (+1 Athletics)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Muscular+Exoskeleton"
          },
          {
            "label": "Tamper [1]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Tamper"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "Power Suit Armor Innovation (+4 AC, +1 circumstance to Athletics via Muscular Exoskeleton), Steel Shield, +1 Warhammer (36 gp), Repair Toolkit.",
        "why": "The <strong>Level 3 Armor Innovation</strong> builds in a muscular exoskeleton (+1 circumstance to Athletics), pairs with <em>Tamper</em> (<span class='pf-act'>[1]</span> Crafting +11 vs Reflex DC to impose -2 to enemy attacks or -10 ft Speed!), and locks the line with <em>Shield Block</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Tamper</em> (Crafting +11 → sabotages foe's weapon or armor!) → <span class='pf-act'>[1]</span> <em>Strike</em> (+9) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 22).",
        "sources": [
          {
            "label": "Class: Inventor",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=19"
          },
          {
            "label": "Subclass: Armor Innovation",
            "url": "https://2e.aonprd.com/Search.aspx?q=Armor+Innovation"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Balthazar is a proud, thick-bearded Forge dwarf encased in a hissing, piston-assisted iron Power Suit riveted together from clockwork springs and dwarven steel plates. Speaking loudly over the soft whir of his own exosuit, he treats every monster's armor and weapon as shoddy craftsmanship begging to be sabotaged—clamping his steel shield tight while unscrewing a bandit's breastplate mid-duel.",
        "tactics": "Hold the front line with your Power Suit and Steel Shield (AC 22 raised!). Use Tamper [1] (Expert Crafting +11 vs Reflex DC!) to sabotage an enemy's weapon (-2 to attacks!) or armor (-10 ft Speed!) with NO MAP, follow with an Overdrive-boosted +9 Warhammer Strike, and finish with Raise a Shield for Shield Block [R]. Trigger Explode [2] (4d6 fire) whenever surrounded.",
        "strengths": "High durability (40 HP, AC 22 + Shield Block, Expert Fortitude/Will), unique zero-MAP debuffing via Tamper, and built-in Athletics bonus from Muscular Exoskeleton.",
        "weaknesses": "20-ft Speed and Trained Reflex (+6) make escaping AoEs hard; Str +3 / Int +3 hybrid stats mean slightly lower raw hit bonus than pure Str martials.",
        "exploration": "March at the point with Defend, repair everyone's shields in seconds via Crafting (+11), and break heavy mechanisms with Athletics (+9).",
        "progression": "Get a Striking Warhammer and Minor Sturdy Shield at Level 4, plus Fleet or Speed Boosters to improve mobility."
      }
    ]
  },
  {
    "classId": "investigator",
    "className": "Investigator",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=59",
    "tradition": "Non-Magical",
    "classHp": 8,
    "builds": [
      {
        "id": "investigator-1",
        "buildIdx": 1,
        "classId": "investigator",
        "className": "Investigator",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=59",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Inspector Dorian Valmont",
        "level": 3,
        "role": "Skill Monkey",
        "subclass": "Empiricism Methodology",
        "ancestry": "Human (Versatile)",
        "bg": "Detective",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Int, +Dex) + Detective (+Int, +Wis) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Human + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +3 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Sword Cane (With INT Stratagem!)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Finesse",
              "Concealable"
            ],
            "dmg": "1d6 piercing + 1d6 precision (Strategic Strike) using INT (+10) to hit!"
          },
          {
            "name": "Shortbow (With INT Stratagem!)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Deadly d10"
            ],
            "dmg": "1d6 piercing + 1d6 precision"
          }
        ],
        "skills": [
          {
            "name": "Society",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Known Weaknesses",
            "url": "https://2e.aonprd.com/Search.aspx?q=Known+Weaknesses"
          },
          {
            "label": "Shared Stratagem",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shared+Stratagem"
          },
          {
            "label": "That's Odd",
            "url": "https://2e.aonprd.com/Search.aspx?q=That%27s+Odd"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Sword Cane (40 gp), Shortbow (standard), Magnifying Glass, Studded Leather — 2 Expert skills at Level 3!",
        "why": "At <strong>Level 3</strong>, the Investigator already boasts <strong>2 Expert skills (+11)</strong> and <em>Shared Stratagem</em>: when <em>Devise a Stratagem</em> (<span class='pf-act'>[F]</span> vs his Lead) shows a high roll, his +10 Strike also makes the target <strong>Off-Guard</strong> to an ally's next attack!",
        "turn": "<span class='pf-act'>[F]</span> <em>Devise a Stratagem</em> (+free <em>Recall Knowledge</em>) → <span class='pf-act'>[1]</span> <em>Strike</em> (+10, <code>2d6</code> + target Off-Guard for the Fighter) → <span class='pf-act'>[1]</span> <em>Aid</em> → <span class='pf-act'>[1]</span> <em>Step</em>.",
        "sources": [
          {
            "label": "Class: Investigator",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=59"
          },
          {
            "label": "Subclass: Empiricism",
            "url": "https://2e.aonprd.com/Search.aspx?q=Empiricism"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Inspector Dorian Valmont is a crisp, trench-coated human detective with sharp gray eyes, a silver-topped sword cane, and a leather notebook crammed with timelines and suspect sketches. Calm, methodical, and infuriatingly observant, he rarely draws steel until he has already deduced a foe's footing, weak spots, and escape route—delivering one surgical thrust that leaves his target stumbling straight into his allies' blades.",
        "tactics": "Always designate an active mystery or enemy faction with Pursue a Lead so Devise a Stratagem becomes a FREE ACTION [F]! Preview your d20 roll: if it's high, attack using Intelligence (+10) for 1d6 + 1d6 Strategic Strike AND trigger Shared Stratagem (making the foe Off-Guard to an ally's next attack!). If the d20 is low, DON'T waste an attack—pivot to Recall Knowledge, Aid, Demoralize, or repositioning!",
        "strengths": "Zero wasted attacks thanks to roll foresight, already has 2 Expert skills (+11 Society/Arcana) at Level 3, free Recall Knowledge via Known Weaknesses, and elite party setup via Shared Stratagem.",
        "weaknesses": "Low HP (35) and Trained Fortitude (+6) make him vulnerable to poisons and melee crits; encounters against completely un-investigated ambushers cost [1] for Stratagem.",
        "exploration": "Always keep Pursue a Lead active on the current dungeon or villain! Use Investigate or Search (Expert Perception +8) and That's Odd to automatically spot hidden clues in every room.",
        "progression": "Grab a Striking rune on your Sword Cane / Shortbow at Level 4 (jumping to 2d6 + 1d6 precision!) and Athletic Strategist or Scalpel's Point."
      },
      {
        "id": "investigator-2",
        "buildIdx": 2,
        "classId": "investigator",
        "className": "Investigator",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=59",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Dr. Clara Scalpel",
        "level": 3,
        "role": "Support",
        "subclass": "Forensic Medicine Methodology",
        "ancestry": "Elf (Ancient)",
        "bg": "Field Medic",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+2",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Field Medic (+Int, +Wis) + Class (+Int) + 4 Free (+Int, +Dex, +Con, +Con).",
        "hp": "36 HP",
        "hpNum": 36,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con) + 3 Tough.",
        "ac": "19",
        "acFormula": "Studded Leather: 10 +2 arm. +2 Dex +5 T",
        "perc": "+9",
        "percRank": "E",
        "percFormula": "Wis +2 + E +7",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+9",
            "rank": "E"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +2 + E +7), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "+1 Rapier (INT Stratagem)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Finesse",
              "Deadly d8"
            ],
            "dmg": "1d6 piercing + 1d6 precision (Strategic Strike)"
          },
          {
            "name": "Surgical Dagger",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d4 + 1d6 precision"
          }
        ],
        "skills": [
          {
            "name": "Medicine",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Battle Medicine (1-Hour Immunity!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Battle+Medicine"
          },
          {
            "label": "Continual Recovery",
            "url": "https://2e.aonprd.com/Search.aspx?q=Continual+Recovery"
          },
          {
            "label": "Ward Medic",
            "url": "https://2e.aonprd.com/Search.aspx?q=Ward+Medic"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Rapier (37 gp), Healer's Toolkit, Studded Leather, Minor Healing Potion — 2 Expert skills at Level 3!",
        "why": "<strong>Level 3 Forensic Medicine</strong> is PF2e's finest non-magical healer: she cuts <em>Battle Medicine</em> immunity from <strong>1 day to 1 hour</strong> and adds her level (+3 HP) to every heal (+10 check restores <code>2d8+3 HP</code> on DC 15 or <code>2d8+13 HP</code> on Expert DC 20!). On a low Stratagem roll, she seamlessly pivots to healing.",
        "turn": "<span class='pf-act'>[1]</span> <em>Devise a Stratagem</em> (low d20 → skip attacking!) → <span class='pf-act'>[1]</span> <em>Stride</em> (30 ft) → <span class='pf-act'>[1]</span> <em>Battle Medicine</em> (+10, restores <code>2d8+3</code> or <code>2d8+13 HP</code>!).",
        "sources": [
          {
            "label": "Class: Investigator",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=59"
          },
          {
            "label": "Subclass: Forensic Medicine",
            "url": "https://2e.aonprd.com/Search.aspx?q=Forensic+Medicine"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Dr. Clara Scalpel is a composed, silver-eyed Ancient Elf field surgeon wearing a spotless ivory coat over dark studded leather, with immaculate surgical instruments tucked neatly beside her dueling rapier. Viewing combat wounds with brisk clinical precision, she spots arteries and anatomical weaknesses in a heartbeat—either puncturing a monster's vital tendon or stitching a comrade's laceration closed in two seconds flat.",
        "tactics": "Roll Devise a Stratagem first every turn! When the die is high, lunge in with your +10 Intelligence-based Rapier (1d6 + 1d6 Strategic Strike, hunting Deadly d8 crits!). Whenever the die rolls low, pivot seamlessly into PF2e's finest non-magical medic: Stride 30 ft and use Forensic Battle Medicine (+10, 1-hour immunity instead of 1 day, restoring 2d8+3 or 2d8+13 HP!) so no turn is ever wasted.",
        "strengths": "Arguably the best non-magical healer in Pathfinder 2e (1-hour Battle Medicine cooldown + bonus level healing + Ward Medic + Continual Recovery!), 30-ft Speed, and 2 Expert skills at Lv 3.",
        "weaknesses": "Modest AC (19) and HP (36) plus Trained Fortitude (+6) mean she must dart in and out of melee rather than tanking hits.",
        "exploration": "Heal the entire party back to 100% HP and clear Wounded in 10 minutes with Ward Medic + Continual Recovery, and examine bodies/clues via Medicine (+10) and Society (+11).",
        "progression": "Get a Striking Rapier at Level 4 and Medic Archetype Dedication (optional powerhouse!) or Scalpel's Point (inflicts persistent bleed on crits!)."
      },
      {
        "id": "investigator-3",
        "buildIdx": 3,
        "classId": "investigator",
        "className": "Investigator",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=59",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Gideon Shadow-Vial",
        "level": 3,
        "role": "Skill Monkey",
        "subclass": "Alchemical Sciences Methodology",
        "ancestry": "Gnome (Sensate)",
        "bg": "Tinker / Detective",
        "keyAttr": "Int",
        "attrs": {
          "Str": "-1",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Int, -Str) + Detective (+Int, +Dex) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7 (Init +9 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Shortbow (INT Stratagem)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Deadly d10",
              "Range 60 ft"
            ],
            "dmg": "1d6 piercing + 1d6 precision (Strategic Strike)"
          },
          {
            "name": "Shortsword (Agile)",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d6-1 + 1d6 precision"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Quick Tincture (4 elixirs/day)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Quick+Tincture"
          },
          {
            "label": "Known Weaknesses",
            "url": "https://2e.aonprd.com/Search.aspx?q=Known+Weaknesses"
          },
          {
            "label": "Alchemical Crafting",
            "url": "https://2e.aonprd.com/Search.aspx?q=Alchemical+Crafting"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Shortbow (38 gp), Alchemist's Toolkit, Studded Leather, 4 Quick Tinctures/day (Minor Elixir of Life, Lesser Cognitive Mutagen, Antidote, Eagle Eye Elixir).",
        "why": "<strong>Alchemical Sciences</strong> supplies 4 on-the-fly <span class='pf-act'>[1]</span> elixirs per day (including Level 3 moderate elixirs!), giving Gideon high-value utility turns whenever <em>Devise a Stratagem</em> previews a low die roll.",
        "turn": "<span class='pf-act'>[F]</span> <em>Devise a Stratagem</em> (d20 = 17!) → <span class='pf-act'>[1]</span> <em>Strike</em> with bow (+10, <code>2d6</code>) → <span class='pf-act'>[1]</span> <em>Quick Tincture</em> (Elixir of Life) → <span class='pf-act'>[1]</span> drink or hand off.",
        "sources": [
          {
            "label": "Class: Investigator",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=59"
          },
          {
            "label": "Subclass: Alchemical Sciences",
            "url": "https://2e.aonprd.com/Search.aspx?q=Alchemical+Sciences"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Gideon Shadow-Vial is a bright-eyed Sensate gnome investigator whose hooded cloak conceals miniature brass retorts, scented powders, and a compact recurve shortbow. Obsessed with forensic chemistry and covert surveillance, he sniffs out invisible poisons and whispers alchemical observations while brewing pocket-sized tinctures on the spot whenever a battle takes an unexpected twist.",
        "tactics": "Stay hidden at 30–60 ft with Expert Stealth (+10) and Expert Crafting (+12). Roll Devise a Stratagem first: on a high roll, loose a +10 Shortbow arrow (1d6 + 1d6 Strategic Strike, Deadly d10 on crits!) alongside free Recall Knowledge (Known Weaknesses). On a low roll, spend [1] on Quick Tincture to brew a fresh Elixir of Life, Antidote, or Cognitive Mutagen and support your allies!",
        "strengths": "Combines Investigator roll foresight with 4 on-demand daily alchemical tinctures, 2 Expert skills (+12 Crafting, +10 Stealth) at Lv 3, and strong +9 Initiative.",
        "weaknesses": "Low melee strength (-1 Str) and Trained Fortitude (+7) mean he must keep distance and rely on Stealth and cover.",
        "exploration": "Declare Avoid Notice (Stealth +10) or Investigate (Crafting +12, Society/Arcana +9) and use Quick Tinctures to solve exploration obstacles (darkvision, water breathing, skill mutagens).",
        "progression": "Add a Striking rune to your Shortbow at Level 4 and expand your formula book with moderate/greater elixirs and utility mutagens."
      }
    ]
  },
  {
    "classId": "kineticist",
    "className": "Kineticist",
    "source": "Rage of Elements",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=23",
    "tradition": "Primal",
    "classHp": 8,
    "builds": [
      {
        "id": "kineticist-1",
        "buildIdx": 1,
        "classId": "kineticist",
        "className": "Kineticist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=23",
        "sourceBook": "Rage of Elements",
        "tradition": "Primal",
        "name": "Ignis Ember-Heart",
        "level": 3,
        "role": "Striker",
        "subclass": "Single Gate: Fire",
        "ancestry": "Human (Ifrit)",
        "bg": "Blacksmith",
        "keyAttr": "Con",
        "attrs": {
          "Str": "+2",
          "Dex": "+3",
          "Con": "+4",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Con, +Dex) + Blacksmith (+Str, +Con) + Class (+Con) + 4 Free (+Con, +Dex, +Dex, +Str). Con (+4) powers attacks and DCs!",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(8 Cl. + 4 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Con +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+11",
            "rank": "E"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +4 + E +7), Ref (Dex +3 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Fire Elemental Blast",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Impulse",
              "Fire",
              "Range 60 ft"
            ],
            "dmg": "1d6 fire (1 action) or 1d6+4 fire (2 actions: adds Con!)"
          },
          {
            "name": "Flying Flame [2] (Lv 3 Impulse, Fire Junction d8!)",
            "bonus": "DC 19",
            "traits": [
              "Impulse",
              "Fire"
            ],
            "dmg": "2d8 fire along a guided 30-ft path (basic Reflex DC 19) WITHOUT closing your Gate!"
          }
        ],
        "skills": [
          {
            "name": "Acrobatics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Flying Flame",
            "url": "https://2e.aonprd.com/Search.aspx?q=Flying+Flame"
          },
          {
            "label": "Burning Jet",
            "url": "https://2e.aonprd.com/Search.aspx?q=Burning+Jet"
          },
          {
            "label": "Fire Impulse Junction (d8)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fire+Impulse+Junction"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Studded Leather, Adventurer's Pack, 2 Minor Healing Potions. Zero spell slots needed!",
        "why": "At <strong>Level 3</strong>, the Kineticist picks up a <strong>+1 Gate Attenuator</strong> and his impulses automatically heighten (<em>Flying Flame</em> jumps to <strong><code>2d8</code> fire</strong> across multiple targets at will, all day long!).",
        "turn": "<span class='pf-act'>[2]</span> <em>Flying Flame</em> (<code>2d8</code> fire weaving through 3 enemies, DC 19) → <span class='pf-act'>[1]</span> <em>Fire Elemental Blast</em> (+10, <code>1d6</code> fire at 60 ft).",
        "sources": [
          {
            "label": "Class: Kineticist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=23"
          },
          {
            "label": "Subclass: Fire Kineticist",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fire+Kineticist"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Ignis is a warm-smiling Ifrit human blacksmith whose forearms glow with faint orange cracks like cooling forge coals whenever he opens his Kinetic Gate. Born during a volcanic summer and never able to hold a cold hammer for long, he channels pure elemental flame straight from the Plane of Fire—curving ribbons of searing fire around pillars to incinerate entire squads without ever running out of magic.",
        "tactics": "Keep your Kinetic Gate open and use Flying Flame [2] (Fire Impulse Junction upgrades it to 2d8 fire!) to weave a 30-ft ribbon of flame through multiple foes without hurting allies AND without closing your Gate! Follow up with a 1-action Fire Elemental Blast (+10 with your Lv 3 +1 Gate Attenuator!) or reposition with Burning Jet.",
        "strengths": "Infinite resource-free AoE blasting all day long, high HP (44 HP from Con +4!), Expert Fortitude (+11) & Reflex (+10), and 30-ft Speed with Fleet.",
        "weaknesses": "Low Will save (+5) makes him vulnerable to Fear/Charm, and fire-immune enemies (like devils or fire elementals) force reliance on Versatile Blasts (cold) or party help.",
        "exploration": "Never needs to Refocus or conserve spell slots—keep your Kinetic Aura ready, use Acrobatics (+10) to cross hazards, and provide bright torchlight effortlessly.",
        "progression": "Take Thermal Nimbus at Level 4 (automatic fire damage aura + fire resistance!) and Fire Aura Junction at Level 5 (inflicts Fire Weakness equal to half your level on all nearby foes!)."
      },
      {
        "id": "kineticist-2",
        "buildIdx": 2,
        "classId": "kineticist",
        "className": "Kineticist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=23",
        "sourceBook": "Rage of Elements",
        "tradition": "Primal",
        "name": "Sylva Oak-Warden",
        "level": 3,
        "role": "Defender",
        "subclass": "Dual Gate: Wood & Earth",
        "ancestry": "Leshy (Cactus)",
        "bg": "Forester / Warden",
        "keyAttr": "Con",
        "attrs": {
          "Str": "+2",
          "Dex": "+1",
          "Con": "+4",
          "Int": "-1",
          "Wis": "+3",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Leshy (+Con, +Wis, +Str, -Int) + Warden (+Str, +Con) + Class (+Con) + 4 Free (+Con, +Wis, +Wis, +Dex).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Leshy + 3×(8 Cl. + 4 Con)",
        "ac": "19 (21)",
        "acFormula": "Hardwood Armor (+3 AC + Free Wooden Shield!): 10 +3 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+8",
        "percRank": "T",
        "percFormula": "Wis +3 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Con +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+11",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "E"
          },
          "Will": {
            "val": "+10",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +4 + E +7), Ref (Dex +1 + E +7), Will (Wis +3 + E +7)",
        "attacks": [
          {
            "name": "Wood/Earth Elemental Blast",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Impulse",
              "Wood/Earth"
            ],
            "dmg": "1d8+4 bludgeoning (2 actions; adds Str +2 in melee = 1d8+6!)"
          },
          {
            "name": "Hail of Splinters [2] (Wood Overflow Impulse)",
            "bonus": "DC 19",
            "traits": [
              "Impulse",
              "Wood",
              "Overflow"
            ],
            "dmg": "2d4 piercing + 2d4 PERSISTENT BLEED in a 30-ft cone (Reflex DC 19)!"
          }
        ],
        "skills": [
          {
            "name": "Nature",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Hardwood Armor",
            "url": "https://2e.aonprd.com/Search.aspx?q=Hardwood+Armor"
          },
          {
            "label": "Fresh Produce (2d4+6 Heal!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fresh+Produce"
          },
          {
            "label": "Hail of Splinters",
            "url": "https://2e.aonprd.com/Search.aspx?q=Hail+of+Splinters"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "Hardwood Armor & Wooden Shield (regrown at will for [1]), Healer's Toolkit, Minor Healing Potion.",
        "why": "The <strong>Level 3 Wood & Earth</strong> combo creates an unbreakable tank: if her Wooden Shield shatters on a <em>Shield Block</em>, she regrows a fresh one for <span class='pf-act'>[1]</span> via <em>Hardwood Armor</em>! <em>Fresh Produce</em> heals <code>2d4+6 HP</code> per ally every 10 minutes at zero resource cost.",
        "turn": "<span class='pf-act'>[2]</span> <em>Hail of Splinters</em> (30-ft cone: <code>2d4</code> + <code>2d4</code> persistent bleed, DC 19) → <span class='pf-act'>[1]</span> <em>Channel Elements</em> (reopens Gate + regrows shield!).",
        "sources": [
          {
            "label": "Class: Kineticist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=23"
          },
          {
            "label": "Subclass: Wood Kineticist",
            "url": "https://2e.aonprd.com/Search.aspx?q=Wood+Kineticist"
          },
          {
            "label": "Ancestry: Leshy",
            "url": "https://2e.aonprd.com/Search.aspx?q=Leshy"
          }
        ],
        "bio": "Sylva is a sturdy, thorn-crowned Cactus leshy forest warden whose bark armor thickens into living hardwood plates and a sprouting wooden shield whenever danger nears. Quiet and patient as an ancient redwood, she roots herself squarely at the heart of the fight—hurling cones of razor-sharp splinters at marauders while handing out sweet glowing fruit that knits her companions' wounds shut.",
        "tactics": "Open fights by ensuring Hardwood Armor is active (AC 19 / 21 with your free Wooden Shield!). Whenever enemies cluster in front of you, unleash Hail of Splinters [2] (30-ft cone dealing 2d4 piercing + 2d4 PERSISTENT BLEED!), then spend your 3rd action on Channel Elements [1] to immediately reopen your Gate and regrow your shield if it shattered on a Shield Block! Use Fresh Produce [1] (2d4+6 HP) to heal allies mid-fight.",
        "strengths": "Virtually infinite Shield Blocks (regrows a new Wooden Shield in 1 action!), huge 44 HP pool, brutal persistent bleed AoE, and zero-slot 10-min healing via Fresh Produce.",
        "weaknesses": "25-ft Speed and lower base AC than full plate (until Earth's Armor in Earth is picked); Overflow impulses require reopening the Gate every time.",
        "exploration": "Feed the entire party Fresh Produce every 10 minutes until everyone is at 100% HP, and lead wilderness navigation with Expert Nature (+10) and Survival (+8).",
        "progression": "Pick up Timber Sentinel at Level 4 (casts Protector Tree at will—absorbing massive hits meant for allies!) and Armor in Earth (heavy armor scaling!)."
      },
      {
        "id": "kineticist-3",
        "buildIdx": 3,
        "classId": "kineticist",
        "className": "Kineticist",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=23",
        "sourceBook": "Rage of Elements",
        "tradition": "Primal",
        "name": "Zephyr Storm-Tide",
        "level": 3,
        "role": "Controller",
        "subclass": "Dual Gate: Air & Water",
        "ancestry": "Elf (Ancient)",
        "bg": "Sailor",
        "keyAttr": "Con",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+4",
          "Int": "+1",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Con, -Con offset by free boosts → Dex +3, Con +4, Int +1, Wis +1) via Sailor (+Dex, +Con) + Class (+Con) + 4 Free.",
        "hp": "42 HP",
        "hpNum": 42,
        "hpFormula": "6 Elf + 3×(8 Cl. + 4 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5 (Init +8 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Con +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+11",
            "rank": "E"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +4 + E +7), Ref (Dex +3 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Air/Water Elemental Blast",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Impulse",
              "Range 60 ft"
            ],
            "dmg": "1d6+4 slashing/electricity (2 actions, range 60 ft)"
          },
          {
            "name": "Four Winds [2] / Ocean's Balm [1]",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Impulse",
              "Air/Water"
            ],
            "dmg": "Four Winds repositions up to 4 allies for free; Ocean's Balm heals 2d8 HP (1/10 min per ally)!"
          }
        ],
        "skills": [
          {
            "name": "Acrobatics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Four Winds",
            "url": "https://2e.aonprd.com/Search.aspx?q=Four+Winds"
          },
          {
            "label": "Ocean's Balm (2d8 HP)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Ocean%27s+Balm"
          },
          {
            "label": "Aerial Boomerang",
            "url": "https://2e.aonprd.com/Search.aspx?q=Aerial+Boomerang"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Studded Leather, Healer's Toolkit, 2 Minor Healing Potions.",
        "why": "The <strong>Level 3 Air/Water Kineticist</strong> is a master tactician: <em>Four Winds</em> instantly repositions the entire party on round 1, <em>Ocean's Balm</em> heals <code>2d8 HP</code> in 1 action without spending spell slots, and <em>Aerial Boomerang</em> slices enemies twice in a line!",
        "turn": "<span class='pf-act'>[2]</span> <em>Four Winds</em> (moves 4 allies half their Speed for free) → <span class='pf-act'>[1]</span> <em>Ocean's Balm</em> (heals <code>2d8 HP</code> + Fire Resistance 3) or <em>Air Blast</em> (+10).",
        "sources": [
          {
            "label": "Class: Kineticist",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=23"
          },
          {
            "label": "Subclass: Air Kineticist",
            "url": "https://2e.aonprd.com/Search.aspx?q=Air+Kineticist"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Zephyr is a breezy, silver-eyed Ancient Elf navigator whose billowing sea cloak ripples constantly in a private tailwind scented with rain and ocean mist. Having sailed through elemental squalls across the Shackles, she fights like a shifting monsoon—sweeping her entire party into optimal flanking formations on Turn 1 before washing away bruises with cool healing tides.",
        "tactics": "Lead Turn 1 with Four Winds [2] to move up to 4 allies half their Speed for FREE (getting your melee fighters straight into range without them burning Strides!), then fire a 60-ft Air Blast (+10) or heal an injured ally for 2d8 HP + Fire Resistance 3 via Ocean's Balm [1]! On Turn 2, line up Aerial Boomerang to slice enemies twice.",
        "strengths": "Best party-repositioning engine at Level 3 (Four Winds), resource-free 2d8 combat healing (Ocean's Balm), 42 HP, 30-ft Speed, and Expert Fortitude (+11) & Reflex (+10).",
        "weaknesses": "Lower single-target burst damage than a Fire Kineticist, and low Will save (+6) demands watching out for mental debuffs.",
        "exploration": "Heal everyone with Ocean's Balm every 10 minutes, scout smoothly with Acrobatics (+10) and Stealth (+8), and clear water/wind hazards effortlessly.",
        "progression": "Take Deflecting Wave [R] (massive resistance to physical/fire hits!) and Lightning Dash or Winter's Clutch at Level 4–6."
      }
    ]
  },
  {
    "classId": "magus",
    "className": "Magus",
    "source": "Secrets of Magic",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=17",
    "tradition": "Arcane",
    "classHp": 8,
    "builds": [
      {
        "id": "magus-1",
        "buildIdx": 1,
        "classId": "magus",
        "className": "Magus",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=17",
        "sourceBook": "Secrets of Magic",
        "tradition": "Arcane",
        "name": "Alaric Storm-Blade",
        "level": 3,
        "role": "Striker",
        "subclass": "Hybrid Study: Inexorable Iron",
        "ancestry": "Human (Versatile)",
        "bg": "Mercenary",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+2",
          "Int": "+2",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Str, +Con) + Mercenary (+Str, +Int) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Int).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Human + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +1 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Guisarme (10-ft Reach)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Reach",
              "Trip"
            ],
            "dmg": "1d10+4 slashing (+1 in Arcane Cascade)"
          },
          {
            "name": "Spellstrike [2] (+1 Guisarme + Rank 2 Gouging Claw)",
            "bonus": "Spell +10",
            "traits": [
              "Magus",
              "Arcane"
            ],
            "dmg": "1d10+4 slashing + 3d6 slashing + 3 bleed in ONE attack roll (+10) — crit doubles ALL!"
          }
        ],
        "skills": [
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Spellstrike",
            "url": "https://2e.aonprd.com/Search.aspx?q=Spellstrike"
          },
          {
            "label": "Expansive Spellstrike",
            "url": "https://2e.aonprd.com/Search.aspx?q=Expansive+Spellstrike"
          },
          {
            "label": "Sure Strike (Spell)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sure+Strike"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Guisarme (37 gp), Breastplate (8 gp), Spellbook, 2 Rank 1 + 1 Rank 2 Arcane slots (Bounded Spellcasting).",
        "why": "At <strong>Level 3</strong>, the Magus unlocks <strong>Rank 2 spells</strong> (<em>Blazing Bolt</em> adds <code>4d6</code> fire directly into Spellstrike!) and cantrips scale to <strong>3 dice</strong> (<code>3d6</code>). <em>Inexorable Iron</em> grants +3 temporary HP every turn while in Arcane Cascade.",
        "turn": "Turn 1: <span class='pf-act'>[1]</span> <em>Sure Strike</em> (roll twice, take higher!) → <span class='pf-act'>[2]</span> <em>Spellstrike</em> (+1 Guisarme + <em>Blazing Bolt</em> = <code>1d10+4 + 4d6 fire</code>!).",
        "sources": [
          {
            "label": "Class: Magus",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=17"
          },
          {
            "label": "Subclass: Inexorable Iron",
            "url": "https://2e.aonprd.com/Search.aspx?q=Inexorable+Iron"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Alaric is a grim, battle-hardened human mercenary wearing rune-etched breastplate and hefting a heavy steel guisarme whose blade crackles with cold arcane lightning. Trained by war-mages to break fortified siege lines, he doesn't waste energy on flashy parlor tricks—he channels his entire magical focus into one calculated, earth-shattering polearm strike that cuts bosses in half.",
        "tactics": "Set up a devastating burst turn: cast Sure Strike [1] (roll twice, take higher!) → Spellstrike [2] combining your +1 Guisarme (10-ft reach!) with Rank 2 Blazing Bolt (4d6 fire) or Gouging Claw (3d6 + 3 bleed) on ONE +10 roll—doubling BOTH weapon and spell damage on a crit! Enter Arcane Cascade [1] to gain +3 temporary HP every round, and recharge Spellstrike using your Thunderous Strike Conflux spell.",
        "strengths": "Highest single-hit spike damage at Level 3, 10-ft polearm reach + Trip utility, recurring temporary HP via Inexorable Iron, and 41 HP with Toughness.",
        "weaknesses": "Very tight 3-action economy (moving interrupts Spellstrike + Recharge loops), only 4 daily spell slots, and Spellstrike triggers Reactive Strikes in melee without careful positioning.",
        "exploration": "Refocus 10 minutes after every fight to keep Conflux spells ready, and use Detect Magic or Expert Arcana (+9) to analyze arcane wards.",
        "progression": "Put a Striking rune on your Guisarme at Level 4 (jumping Spellstrike to 2d10+4 + 4d6!) and buy a Ring of Wizardry / Spellstriker Staff for extra Sure Strike slots."
      },
      {
        "id": "magus-2",
        "buildIdx": 2,
        "classId": "magus",
        "className": "Magus",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=17",
        "sourceBook": "Secrets of Magic",
        "tradition": "Arcane",
        "name": "Selene Rune-Aegis",
        "level": 3,
        "role": "Defender",
        "subclass": "Hybrid Study: Sparkling Targe",
        "ancestry": "Dwarf (Forge)",
        "bg": "Guard",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+3",
          "Int": "+2",
          "Wis": "+0",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Str, -Cha) + Guard (+Str, +Con) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Int; alternate boosts for Int +2).",
        "hp": "43 HP",
        "hpNum": 43,
        "hpFormula": "10 Dwarf + 3×(8 Cl. + 3 Con)",
        "ac": "20 (22)",
        "acFormula": "Chain Mail: 10 +4 arm. +1 Dex +5 T (+2 shield/stance)",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "20 ft (25 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+6",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +1 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Longsword",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Versatile P"
            ],
            "dmg": "1d8+4 slashing"
          },
          {
            "name": "Spellstrike [2] (+1 Longsword + Rank 2 Shocking Grasp)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Magus",
              "Electricity"
            ],
            "dmg": "1d8+4 slashing + 3d12 electricity (Rank 2 slot)!"
          }
        ],
        "skills": [
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Shielding Strike (Conflux [1])",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shielding+Strike"
          },
          {
            "label": "Shield Block",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Longsword (36 gp), Steel Shield (blocks spells in Arcane Cascade!), Chain Mail, Spellbook, 2 Rank 1 + 1 Rank 2 Arcane slots.",
        "why": "<strong>Level 3 Sparkling Targe</strong> lets Selene use <em>Shield Block</em> against spell damage in <em>Arcane Cascade</em> and add her shield bonus (+2) to saves against magic. Her <em>Shielding Strike</em> <span class='pf-act'>[1]</span> Conflux spell Strikes, Raises her Shield, AND recharges <em>Spellstrike</em> all in one action!",
        "turn": "<span class='pf-act'>[2]</span> <em>Spellstrike</em> (+10, <code>1d8+4 + 3d6</code>) → <span class='pf-act'>[1]</span> <em>Shielding Strike</em> (recharges Spellstrike + raises shield to AC 22!).",
        "sources": [
          {
            "label": "Class: Magus",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=17"
          },
          {
            "label": "Subclass: Sparkling Targe",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sparkling+Targe"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Selene is a stalwart Forge dwarf rune-guard carrying a gleaming steel shield inscribed with glowing abjuration sigils and a balanced arcane longsword. Forged in subterranean halls besieged by spellcasting aberrations, she mastered the Sparkling Targe art—turning ordinary steel into a shimmering arcane bulwark capable of catching both dragon claws and fireballs flat on the rim.",
        "tactics": "Strike or Spellstrike early, slip into Arcane Cascade [1], and keep your Steel Shield raised (AC 22!). While in Arcane Cascade, your raised shield adds its bonus to SAVING THROWS against spells AND lets you Shield Block magical damage! Use Shielding Strike [1] (Conflux focus spell) to Strike, Raise your Shield, AND recharge Spellstrike all in a single action.",
        "strengths": "Toughest Magus build: AC 22 + anti-magic Shield Block, 43 HP, Expert Fortitude (+10) & Will (+7), and unmatched action efficiency via Shielding Strike.",
        "weaknesses": "25-ft Speed (with Fleet) and Trained Reflex (+6); still bounded to 4 daily slots, so lean on Rank 2 Gouging Claw / Ignition cantrips for standard Spellstrikes.",
        "exploration": "Lead the party with Defend (shield pre-raised!), repair your shield with Crafting (+7) while Refocusing Shielding Strike, and inspect magic via Arcana (+9).",
        "progression": "Grab a Striking Longsword and Minor Sturdy Shield at Level 4, plus Emergency Targe [R] (raise shield + block as a reaction!)."
      },
      {
        "id": "magus-3",
        "buildIdx": 3,
        "classId": "magus",
        "className": "Magus",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=17",
        "sourceBook": "Secrets of Magic",
        "tradition": "Arcane",
        "name": "Aurelius Star-Shot",
        "level": 3,
        "role": "Striker",
        "subclass": "Hybrid Study: Starlit Span",
        "ancestry": "Elf (Ancient)",
        "bg": "Scholar / Astronomer",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+1",
          "Dex": "+4",
          "Con": "+1",
          "Int": "+3",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Str, -Con) + Astronomer (+Int, +Dex) + Class (+Dex) + 4 Free (+Dex, +Int, +Con, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5 (Init +7 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+9",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +4 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Shortbow (Range 60 ft)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Deadly d10",
              "Range 60 ft"
            ],
            "dmg": "1d6 piercing"
          },
          {
            "name": "Ranged Spellstrike [2] (+1 Bow + Rank 2 Telekinetic Projectile)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Magus",
              "Range 60 ft"
            ],
            "dmg": "1d6 + 3d6 piercing/bludgeoning at 60 ft (attack +10)!"
          }
        ],
        "skills": [
          {
            "name": "Arcana",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Starlit Span (Ranged Spellstrike)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Starlit+Span"
          },
          {
            "label": "Shooting Star (Conflux)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shooting+Star"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Shortbow (38 gp), Leather Armor, 30 arrows, Spellbook, 2 Rank 1 + 1 Rank 2 Arcane slots.",
        "why": "<strong>Level 3 Starlit Span</strong> solves the Magus's biggest bottleneck (movement): standing safely at 60 ft, he loops <em>Spellstrike</em> <span class='pf-act'>[2]</span> + Recharge <span class='pf-act'>[1]</span> every single turn! His <em>Shooting Star</em> Conflux spell ignores <em>Concealed</em> while firing and recharging.",
        "turn": "<span class='pf-act'>[2]</span> <em>Ranged Spellstrike</em> (+10, <code>4d6</code> at 60 ft) → <span class='pf-act'>[1]</span> Recharge <em>Spellstrike</em> (ready for next round!).",
        "sources": [
          {
            "label": "Class: Magus",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=17"
          },
          {
            "label": "Subclass: Starlit Span",
            "url": "https://2e.aonprd.com/Search.aspx?q=Starlit+Span"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Aurelius is a sharp-featured Ancient Elf astronomer draped in midnight-blue traveling leathers, stringing a slender elven shortbow etched with constellations. Preferring clean mathematical trajectories over muddy sword-clashes, he weaves arcane fire and telekinetic force directly onto his arrowheads—unleashing pinpoint ranged Spellstrikes from sixty feet away without ever taking a step out of position.",
        "tactics": "Stand cleanly within 60 ft (no Volley penalty on a Shortbow!) and repeat PF2e's cleanest artillery loop: Ranged Spellstrike [2] (+10 combining 1d6 arrow + 3d6 Telekinetic Projectile or 4d6 Blazing Bolt!) → Recharge Spellstrike [1] (or Shooting Star Conflux spell to ignore Concealed!). Save Sure Strike [1] for big Rank 2 Spellstrikes against bosses.",
        "strengths": "Completely bypasses the melee Magus's movement tax—fires Spellstrike nearly every single round! High 30-ft Speed, Expert Arcana (+10), and safe ranged positioning.",
        "weaknesses": "Low HP (33) and Trained Reflex (+9) / Fortitude (+8); if enemies close into melee, firing provokes Reactive Strikes unless he Steps away first.",
        "exploration": "Scout with Stealth (+9) and Detect Magic, decipher arcane lore (Arcana +10, Occultism +8), and Refocus Shooting Star after every encounter.",
        "progression": "Get a Striking Shortbow at Level 4 (2d6 + 3d6/4d6 at 60 ft!) and Investigator or Psychic Archetype (Imaginary Weapon / Devise a Stratagem!)."
      }
    ]
  },
  {
    "classId": "monk",
    "className": "Monk",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=60",
    "tradition": "Non-Magical",
    "classHp": 10,
    "builds": [
      {
        "id": "monk-1",
        "buildIdx": 1,
        "classId": "monk",
        "className": "Monk",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=60",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Kaoru Tiger-Claw",
        "level": 3,
        "role": "Striker",
        "subclass": "Tiger Stance",
        "ancestry": "Human (Versatile)",
        "bg": "Acrobat",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+3",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Dex, +Str) + Acrobat (+Dex, +Str) + Class (+Dex) + 4 Free (+Dex, +Str, +Con, +Con).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "21",
        "acFormula": "Unarmored (Expert +7 from Level 1!): 10 +4 Dex +7 E",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "35 ft (40 ft Fleet + Incredible Movement!)",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Tiger Claw (+1 Handwraps)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Finesse",
              "Unarmed"
            ],
            "dmg": "1d8+3 slashing (Crit: +1d4 persistent bleed!)"
          },
          {
            "name": "Flurry of Blows [1] (Flourish)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Flourish",
              "Agile"
            ],
            "dmg": "2 Strikes (+10 then +6) for 1 action (combine damage before resistances; Mystic Strikes are magical at Lv 3!)"
          }
        ],
        "skills": [
          {
            "name": "Acrobatics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Tiger Stance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Tiger+Stance"
          },
          {
            "label": "Stunning Blows (Lv 2!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Stunning+Blows"
          },
          {
            "label": "Mystic Strikes (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mystic+Strikes"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Handwraps of Mighty Blows, blinding 40-ft Speed with Incredible Movement + Fleet!",
        "why": "At <strong>Level 3</strong>, the Monk gains <strong>Incredible Movement (+10 ft)</strong> and <strong>Mystic Strikes</strong> (unarmed attacks count as magical against ghosts!). With <em>Stunning Blows</em>, every <em>Flurry of Blows</em> forces a DC 19 Fortitude save vs <em>Stunned 1</em>, followed by a <strong>10-ft Step</strong> out of reach!",
        "turn": "<span class='pf-act'>[1]</span> <em>Stride</em> (40 ft!) → <span class='pf-act'>[1]</span> <em>Flurry of Blows</em> (+10 / +6 + Stunned DC 19 save) → <span class='pf-act'>[1]</span> 10-ft <em>Step</em>.",
        "sources": [
          {
            "label": "Class: Monk",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=60"
          },
          {
            "label": "Subclass: Tiger Stance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Tiger+Stance"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Kaoru is a lithe, fiercely focused human acrobat wearing minimalist crimson-trimmed martial silks and linen handwraps stained from years of desert conditioning. Trained in an agile predator-school monastery where speed is the deadliest blade, she blurs across the battlefield in forty-foot sprints—raking foes with slashing Tiger Claws that leave deep bleeding wounds before vanishing ten feet away in a single fluid step.",
        "tactics": "Enter Tiger Stance [1] on Turn 1, then exploit your blinding 40-ft Speed (Incredible Movement + Fleet!): Stride in [1] → Flurry of Blows [1] (two Agile Strikes at +10 and +6 combining damage before resistances AND forcing a DC 19 Fortitude save vs Stunned 1 via Stunning Blows!) → 10-ft Tiger Step [1] out of enemy reach! Note that Lv 3 Mystic Strikes already bypass non-magical resistances.",
        "strengths": "Unbeatable skirmish mobility (40-ft Speed + 10-ft Step!), AC 21 unarmored, Expert in ALL 3 saving throws, Stunned 1 threat every turn, and 1d4 persistent bleed on crits.",
        "weaknesses": "No shield or ranged weapon focus; relies on kiting rather than standing toe-to-toe with heavy-hitting brutes.",
        "exploration": "Act as point scout using Acrobatics (+11) and Stealth (+9), leaping chasms effortlessly with your massive Speed.",
        "progression": "Add a Striking rune to your Handwraps at Level 4 (jumping Flurry to 2d8+3 × 2!) and Stand Still [R] (Monk's Reactive Strike that disrupts movement on crits!)."
      },
      {
        "id": "monk-2",
        "buildIdx": 2,
        "classId": "monk",
        "className": "Monk",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=60",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Tetsuo Unmoving-Rock",
        "level": 3,
        "role": "Defender",
        "subclass": "Mountain Stance",
        "ancestry": "Dwarf (Rock)",
        "bg": "Temple Guard",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+0",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+3",
          "Cha": "-1"
        },
        "attrNote": "9 boosts: Dwarf (+Con, +Wis, +Str, -Cha) + Guard (+Str, +Wis) + Class (+Str) + 4 Free (+Str, +Con, +Con, +Wis). Zero Dexterity required!",
        "hp": "49 HP",
        "hpNum": 49,
        "hpFormula": "10 Dwarf + 3×(10 Cl. + 3 Con)",
        "ac": "21 (23)",
        "acFormula": "Mountain Stance (+4 item AC, Dex cap 0): 10 +4 arm. +7 E (+2 shield/stance)",
        "perc": "+8",
        "percRank": "T",
        "percFormula": "Wis +3 + T +5",
        "speed": "30 ft (Incredible Movement)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "E"
          },
          "Will": {
            "val": "+10",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +0 + E +7), Will (Wis +3 + E +7)",
        "attacks": [
          {
            "name": "Falling Stone (+1 Handwraps, Mountain Stance)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Forceful",
              "Unarmed"
            ],
            "dmg": "1d8+4 bludgeoning (+1 damage on 2nd hit via Forceful)"
          },
          {
            "name": "Grapple / Trip Maneuver (Expert Athletics)",
            "bonus": "Athletics +11",
            "traits": [
              "Attack"
            ],
            "dmg": "Trip or Grapple at +11 with free hands"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Mountain Stance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mountain+Stance"
          },
          {
            "label": "Inner Upheaval (Qi Spell)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Inner+Upheaval"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "+1 Handwraps, Steel Shield (AC 23 raised!), 1 Focus Point (Qi).",
        "why": "<strong>Level 3 Mountain Stance</strong> achieves <strong>AC 21</strong> (<strong>AC 23</strong> shield raised!) with 0 Dexterity, 49 HP, <strong>Expert in all 3 saves</strong>, and the <em>Inner Upheaval</em> Qi spell (+1 status to hit and +<code>1d6</code> force damage on <em>Flurry of Blows</em>!).",
        "turn": "<span class='pf-act'>[1]</span> <em>Grapple</em> (Athletics +11) → <span class='pf-act'>[1]</span> <em>Flurry of Blows</em> + <em>Inner Upheaval</em> (+11/+6 with +<code>1d6</code> force) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 23).",
        "sources": [
          {
            "label": "Class: Monk",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=60"
          },
          {
            "label": "Subclass: Mountain Stance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mountain+Stance"
          },
          {
            "label": "Ancestry: Dwarf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dwarf"
          }
        ],
        "bio": "Tetsuo is a broad, shaved-head Rock dwarf temple guardian dressed in simple hemp trousers and iron-weighted handwraps, carrying a heavy steel shield strapped cleanly across his forearm. Rooted like a mountain boulder in the face of charging cavalry, he trades flashy leaps for unbreakable posture—catching blows on steel and stone-hard fists before slamming giants flat onto the flagstones.",
        "tactics": "Enter Mountain Stance [1] on Turn 1 (locking in AC 21 with zero Dexterity!), then step into the thickest cluster of enemies. Open with Athletics Grapple or Trip (+11 Expert!), fire Flurry of Blows [1] boosted by Inner Upheaval (+1 status to hit + 1d6 force damage on BOTH punches!), and finish with Raise a Shield [1] (AC 23 with Shield Block!).",
        "strengths": "Fortress-grade Level 3 defense: AC 21/23, 49 HP, Expert in ALL 3 saves (Fort +10, Ref +7, Will +10), 30-ft Speed even as a Dwarf, and Athletics +11 control.",
        "weaknesses": "Mountain Stance requires staying on solid ground (cannot climb/fly/swim without dropping stance) and limits Dex AC until Mountain Stronghold at Level 6.",
        "exploration": "Hold the front line with Defend (shield raised), handle Medicine (+8) and Religion (+8), and Refocus 10 minutes after fights to recharge Inner Upheaval.",
        "progression": "Grab Striking Handwraps and a Minor Sturdy Shield at Level 4, plus Stand Still [R] or Flurry of Maneuvers (Lv 4: Trip/Grapple inside Flurry!)."
      },
      {
        "id": "monk-3",
        "buildIdx": 3,
        "classId": "monk",
        "className": "Monk",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=60",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Lin Feng Crane-Wing",
        "level": 3,
        "role": "Defender",
        "subclass": "Crane Stance",
        "ancestry": "Human (Versatile)",
        "bg": "Hermit / Ascetic",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+2",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Dex, +Con) + Ascetic (+Dex, +Wis) + Class (+Dex) + 4 Free (+Dex, +Str, +Str, +Con).",
        "hp": "47 HP",
        "hpNum": 47,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con) + 3 Tough.",
        "ac": "21 (22)",
        "acFormula": "Unarmored (AC 22 in Crane Stance!): 10 +4 Dex +7 E (+1 shield/stance)",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "35 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Crane Wing (+1 Handwraps)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Finesse",
              "Unarmed",
              "Nonlethal"
            ],
            "dmg": "1d6+2 bludgeoning (+1 circumstance AC constantly = AC 22!)"
          },
          {
            "name": "Flurry of Blows [1] (Flourish)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Flourish",
              "Agile"
            ],
            "dmg": "2 Strikes (+10 then +6) for 1 action"
          }
        ],
        "skills": [
          {
            "name": "Acrobatics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Crane Stance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Crane+Stance"
          },
          {
            "label": "Qi Rush (Focus [1])",
            "url": "https://2e.aonprd.com/Search.aspx?q=Qi+Rush"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Handwraps, 1 Focus Point (<em>Qi Rush</em>: 2 Strides + <em>Concealed</em> condition for 1 action!).",
        "why": "In <strong>Crane Stance</strong> at Level 3, Lin Feng sits at <strong>22 AC</strong> with no shield (matching a plate Fighter with shield raised!) while keeping both hands free to <em>Tumble Through</em>, <em>Trip</em>, or become <em>Concealed</em> (DC 5 flat check to hit him) via <em>Qi Rush</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Crane Stance</em> (AC 22) → <span class='pf-act'>[1]</span> <em>Qi Rush</em> (70 ft + Concealed!) → <span class='pf-act'>[1]</span> <em>Flurry of Blows</em> (+10 / +6).",
        "sources": [
          {
            "label": "Class: Monk",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=60"
          },
          {
            "label": "Subclass: Crane Stance",
            "url": "https://2e.aonprd.com/Search.aspx?q=Crane+Stance"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Lin Feng is a tranquil, sharply observant human ascetic dressed in flowing slate-gray robes, moving with the effortless poise of a crane balancing on reeds. Believing that a fight is won by never letting an opponent land a clean blow, he glides effortlessly across walls and courtyards—deflecting wild swings with graceful open-palm strikes while turning his enemies' momentum against them.",
        "tactics": "Drop into Crane Stance [1] immediately (permanent +1 circumstance AC = AC 22 with BOTH hands completely free!). Use Qi Rush [1] to blur up to 70 ft while turning Concealed (DC 5 flat check for foes to hit you!), then unleash Flurry of Blows [1] (+10 and +6 Agile Crane Wing Strikes) or weave Athletics Trips/Acrobatics Tumble Through (+11).",
        "strengths": "AC 22 without carrying a shield, 47 HP (Toughness), 35-ft Speed, Expert in all 3 saves, Concealed defensive mobility via Qi Rush, and zero disarm vulnerability.",
        "weaknesses": "Lower single-hit die size (1d6+2) than Tiger or Dragon Monks—relies on outlasting foes, flanking, and defensive counterattacks rather than raw burst.",
        "exploration": "Scout agilely with Acrobatics (+11) and Stealth (+9), and Refocus 10 minutes after every combat to replenish Qi Rush (and later Wholeness of Body).",
        "progression": "Grab Striking Handwraps at Level 4 and Wholeness of Body (Lv 4: 1-action self-healing Qi spell!) or Stand Still [R]."
      }
    ]
  },
  {
    "classId": "oracle",
    "className": "Oracle",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=61",
    "tradition": "Divine",
    "classHp": 8,
    "builds": [
      {
        "id": "oracle-1",
        "buildIdx": 1,
        "classId": "oracle",
        "className": "Oracle",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=61",
        "sourceBook": "Player Core 2",
        "tradition": "Divine",
        "name": "Solene Ember-Heart",
        "level": 3,
        "role": "Controller",
        "subclass": "Flames Mystery",
        "ancestry": "Human (Ifrit)",
        "bg": "Fortune Teller",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Dex) + Fortune Teller (+Cha, +Con) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Con).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Human + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Incendiary Aura (Rank 2 Focus Spell!)",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Fire",
              "10-ft Emanation"
            ],
            "dmg": "Any foe taking fire damage inside the aura also takes 2d4 persistent fire!"
          },
          {
            "name": "Floating Flame / Breathe Fire (Rank 2, 4 slots/rank!)",
            "bonus": "DC 19",
            "traits": [
              "Divine",
              "Fire"
            ],
            "dmg": "3d6 sustainable fire (Reflex DC 19) or 4d6 fire in a 15-ft cone!"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Incendiary Aura",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incendiary+Aura"
          },
          {
            "label": "Foresee Weakness (Cursebound)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Foresee+Weakness"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Studded Leather, Minor Healing Potion, 4 Rank 1 + 3 Rank 2 Spontaneous Divine slots (Remaster PC2).",
        "why": "In <strong>Player Core 2 (Remaster)</strong>, the Level 3 Oracle has <strong>8 spontaneous spell slots</strong> (4 Rank 1, 4 Rank 2)! Her <em>Incendiary Aura</em> focus spell no longer advances her curse (<em>Cursebound</em> condition), saving her curse capacity for explosive Cursebound feats.",
        "turn": "<span class='pf-act'>[2]</span> Rank 2 <em>Floating Flame</em> (<code>3d6</code> fire + <code>2d4</code> persistent fire via Aura!) → <span class='pf-act'>[1]</span> <em>Demoralize</em> (+12).",
        "sources": [
          {
            "label": "Class: Oracle",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=61"
          },
          {
            "label": "Subclass: Flames Mystery",
            "url": "https://2e.aonprd.com/Search.aspx?q=Flames+Mystery"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Solene is a striking Ifrit oracle whose copper hair smolders with tiny drifting embers whenever she raises her voice, wearing scorched crimson shawls over practical studded leather. Haunted by prophetic visions of cleansing fire since childhood, she laughs wildly when her curse surges—turning entire rooms into shimmering waves of heat where every spark catches hold and burns relentlessly.",
        "tactics": "Activate Incendiary Aura [2] (Rank 2 Focus spell—zero Cursebound cost in Remaster!) to wrap yourself in a 10-ft heat aura, then cast Rank 2 Floating Flame or Breathe Fire (you have FOUR Rank 2 slots!) so every scorched foe ALSO catches 2d4 persistent fire damage! Use Foresee Weakness (Cursebound) when facing stubborn bosses, and Demoralize (+12 with Demon Mask) as your 3rd action.",
        "strengths": "Huge daily stamina (8 spontaneous Divine slots at Lv 3!), brutal persistent fire combos via Incendiary Aura, 41 HP (Toughness), AC 20, and Expert Intimidation (+12).",
        "weaknesses": "10-ft Incendiary Aura pulls her close to melee despite Trained Fortitude (+7) and Reflex (+8); advancing Cursebound imposes fire weakness on herself unless managed carefully.",
        "exploration": "Act as the fiery party spokesperson (Intimidation +12, Diplomacy +9) and spend 10 minutes Refocusing after fights to lower Cursebound and reload Incendiary Aura.",
        "progression": "Grab a Staff of Fire at Level 4 (massive synergy with Incendiary Aura!) and Debilitating Dichotomy or Bespell Strikes."
      },
      {
        "id": "oracle-2",
        "buildIdx": 2,
        "classId": "oracle",
        "className": "Oracle",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=61",
        "sourceBook": "Player Core 2",
        "tradition": "Divine",
        "name": "Nyx Black-Star",
        "level": 3,
        "role": "Controller",
        "subclass": "Cosmos Mystery",
        "ancestry": "Elf (Ancient)",
        "bg": "Astronomer / Scholar",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Cha, -Con) + Astronomer (+Cha, +Dex) + Class (+Cha) + 4 Free (+Cha, +Dex, +Con, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "30 ft (35 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Spray of Stars (Rank 2 Focus Spell)",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Fire",
              "Dazzling"
            ],
            "dmg": "2d4 fire in a 15-ft cone + Dazzled (DC 19) and reveals invisible foes!"
          },
          {
            "name": "Whispers of Weakness [1] (Cursebound)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Cursebound",
              "Divine"
            ],
            "dmg": "NO ROLL: exposes target's lowest save & highest weakness + grants +2 status to your next attack!"
          }
        ],
        "skills": [
          {
            "name": "Diplomacy",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Spray of Stars",
            "url": "https://2e.aonprd.com/Search.aspx?q=Spray+of+Stars"
          },
          {
            "label": "Whispers of Weakness (Cursebound)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Whispers+of+Weakness"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Studded Leather, Minor Healing Potion, 4 Rank 1 + 3 Rank 2 Spontaneous Divine slots (Remaster PC2).",
        "why": "The <strong>Level 3 Cosmos Mystery</strong> carries one of the strongest tactical Cursebound abilities in the game (<em>Whispers of Weakness</em> <span class='pf-act'>[1]</span>): instantly reveals a boss's lowest save and weakness <strong>without even rolling a die</strong> so the whole party can punish it!",
        "turn": "<span class='pf-act'>[1]</span> <em>Whispers of Weakness</em> (becomes Cursebound 1, exposes boss's weak save!) → <span class='pf-act'>[2]</span> <em>Fear</em> or <em>Spray of Stars</em> (DC 19).",
        "sources": [
          {
            "label": "Class: Oracle",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=61"
          },
          {
            "label": "Subclass: Cosmos Mystery",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cosmos+Mystery"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Nyx is a graceful, dark-eyed Ancient Elf stargazer draped in deep-violet traveler's robes speckled with silver constellations that seem to drift slowly when she walks. Touched by the cold expanse between stars during an eclipse, she moves with eerie, weightless grace—whispering uncanny cosmic revelations that lay bare a monster's deepest weaknesses before blinding them in showers of falling starlight.",
        "tactics": "Open every boss encounter with Whispers of Weakness [1] (Cursebound): NO ROLL REQUIRED—the GM immediately tells you the boss's lowest saving throw AND highest weakness, plus you gain +2 status to your next attack! Follow up with Spray of Stars [2] (15-ft cone: 2d4 fire + Dazzled + reveals invisible foes!) or target that exposed weak save with Fear, Silence, or Command.",
        "strengths": "Guaranteed zero-roll weakness/save identification via Whispers of Weakness, 8 daily slots (4 Rank 1 + 4 Rank 2), 35-ft Speed (Fleet), and strong Diplomacy (+11).",
        "weaknesses": "Low HP (33) and Trained Fortitude (+6) require keeping distance; Cursebound penalties make her lighter and easier to shove/grapple if caught.",
        "exploration": "Lead diplomatic parleys (Diplomacy +11), detect invisible hazards with Detect Magic, and Refocus 10 minutes post-combat to clear Cursebound.",
        "progression": "Take Vision of Weakness / Interstellar Void (Lv 6: massive cold + Fatigued focus spell!) and a Staff of Illumination or Healing."
      },
      {
        "id": "oracle-3",
        "buildIdx": 3,
        "classId": "oracle",
        "className": "Oracle",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=61",
        "sourceBook": "Player Core 2",
        "tradition": "Divine",
        "name": "Celeste Life-Blood",
        "level": 3,
        "role": "Support",
        "subclass": "Life Mystery",
        "ancestry": "Gnome (Fey-Touched)",
        "bg": "Field Medic",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "-1",
          "Dex": "+2",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Wis, -Str) + Field Medic (+Con, +Cha) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Con).",
        "hp": "41 HP",
        "hpNum": 41,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 3 Con)",
        "ac": "18 (20)",
        "acFormula": "Leather Armor: 10 +1 arm. +2 Dex +5 T (+2 shield/stance)",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "T"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + T +5), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Life Link (Rank 2 Focus Spell)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Focus",
              "Healing"
            ],
            "dmg": "Links an ally: redirects 3 damage/round from ally to Celeste (41 HP)"
          },
          {
            "name": "Rank 2 Heal (Signature Spell)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Divine",
              "Healing"
            ],
            "dmg": "2d8+16 HP in [2] (or 2d8 in 30-ft emanation [3])"
          }
        ],
        "skills": [
          {
            "name": "Medicine",
            "mod": "+8",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Life Link",
            "url": "https://2e.aonprd.com/Search.aspx?q=Life+Link"
          },
          {
            "label": "Nudge the Scales (Cursebound)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Nudge+the+Scales"
          },
          {
            "label": "Shield Block (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield+Block"
          }
        ],
        "gear": "Leather Armor, Wooden Shield, Healer's Toolkit, 4 Rank 1 + 3 Rank 2 Spontaneous Divine slots (Signature Heal).",
        "why": "The <strong>Level 3 Life Oracle</strong> boasts <strong>47 HP</strong> (matching a Fighter!), casts <em>Heal</em> with <strong>d12 dice</strong> (4× at Rank 2!), and uses <em>Nudge the Scales</em> <span class='pf-act'>[1]</span> (Cursebound emergency heal for <code>6 HP</code> at 30 ft to rescue a downed ally).",
        "turn": "<span class='pf-act'>[1]</span> <em>Life Link</em> on the Wizard → <span class='pf-act'>[1]</span> <em>Nudge the Scales</em> (+6 emergency HP) → <span class='pf-act'>[1]</span> <em>Raise a Shield</em> (AC 20).",
        "sources": [
          {
            "label": "Class: Oracle",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=61"
          },
          {
            "label": "Subclass: Life Mystery",
            "url": "https://2e.aonprd.com/Search.aspx?q=Life+Mystery"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Celeste is an incandescently cheerful Fey-Touched gnome field medic whose cheeks flush bright rose whenever she channels raw life force, bearing a lightweight wooden shield and healer's bandages. Blessed—and burdened—by an overflowing wellspring of vitality that gives her the toughness of a frontline knight, she literally absorbs her companions' pain onto herself before sealing their wounds with radiant d12 magic.",
        "tactics": "Link your most fragile ally (Wizard, Psychic, or Rogue) with Life Link [1] so 3 damage per round transfers safely onto your massive 47 HP pool! Keep Nudge the Scales [1] (Cursebound) ready as a 1-action 30-ft emergency revive for downed allies, and drop 2d12+16 Rank 2 Heals (4 slots/day!) whenever major damage lands—finishing turns with Raise a Shield (AC 20).",
        "strengths": "Fighter-tier 47 HP (10 HP/level from Life Mystery!), biggest Heal dice in PF2e (d12s across 4 Rank 2 slots!), Shield Block, and Expert Medicine (+9).",
        "weaknesses": "Advancing your Life Curse reduces magical healing received by Celeste herself—rely on non-magical Battle Medicine/Treat Wounds or potions to top off your own HP!",
        "exploration": "Perform Treat Wounds (+9) while Refocusing every 10 minutes to reset Cursebound and Life Link, and support social scenes via Diplomacy (+9).",
        "progression": "Grab Battle Medicine, Continual Recovery, and a Staff of Healing at Level 4 to maximize both magical and non-magical recovery."
      }
    ]
  },
  {
    "classId": "psychic",
    "className": "Psychic",
    "source": "Dark Archive",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=21",
    "tradition": "Occult",
    "classHp": 6,
    "builds": [
      {
        "id": "psychic-1",
        "buildIdx": 1,
        "classId": "psychic",
        "className": "Psychic",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=21",
        "sourceBook": "Dark Archive",
        "tradition": "Occult",
        "name": "Milo Mind-Grasp",
        "level": 3,
        "role": "Striker",
        "subclass": "Conscious: The Distant Grasp / Subconscious: Emotional Acceptance",
        "ancestry": "Human (Versatile)",
        "bg": "Fortune Teller",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Dex) + Fortune Teller (+Cha, +Con) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Con).",
        "hp": "32 HP",
        "hpNum": 32,
        "hpFormula": "8 Human + 3×(6 Cl. + 2 Con)",
        "ac": "18",
        "acFormula": "Explorer's Clothing: 10 +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5 (Init +7 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Amped Telekinetic Projectile (Rank 2 Psi!)",
            "bonus": "Spell +9",
            "traits": [
              "Psychic",
              "Amped"
            ],
            "dmg": "4d6 bludgeoning (+4 Unleashed = 4d6+4!) + pushes target 5 ft!"
          },
          {
            "name": "Amped Telekinetic Rend (Rank 2 Psi)",
            "bonus": "DC 19",
            "traits": [
              "Psychic",
              "Area"
            ],
            "dmg": "1d6 bludgeoning + 1d6 slashing (2d6; +4 Unleashed) in two 5-ft bursts (basic Fortitude DC 19; Stunned 1 on crit fail)"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Unleash Psyche [F] (+4 dmg!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Unleash+Psyche"
          },
          {
            "label": "Psi Burst [1]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Psi+Burst"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Explorer's Clothing, Minor Healing Potion, 2 Focus Points, 2 Rank 1 + 1 Rank 2 Occult slots.",
        "why": "At <strong>Level 3</strong>, Psi cantrips heighten to <strong>Rank 2</strong>: <em>Amped Telekinetic Projectile</em> blasts for <strong><code>4d6+4</code></strong> while Unleashed (average 18 damage, rechargeable in 10 min!), paired with <em>Psi Burst</em> <span class='pf-act'>[1]</span> (bonus <code>2d4</code> force damage).",
        "turn": "Turn 2: <span class='pf-act'>[F]</span> <em>Unleash Psyche</em> (+4 dmg) → <span class='pf-act'>[2]</span> <em>Amped Telekinetic Projectile</em> (+9, <code>4d6+4</code>) → <span class='pf-act'>[1]</span> <em>Psi Burst</em> (<code>2d4</code> force, DC 19).",
        "sources": [
          {
            "label": "Class: Psychic",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=21"
          },
          {
            "label": "Subclass: The Distant Grasp",
            "url": "https://2e.aonprd.com/Search.aspx?q=The+Distant+Grasp"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Milo is an intense, dark-haired human street-seer wearing a high-collared coat and silver rings that float half an inch off his fingers whenever his concentration deepens. Haunted by kinetic surges since adolescence, he channels pure telekinetic force through raw emotion—hurling cobblestones, shattered furniture, and invisible force waves with devastating impact before needing a brief moment to steady his throbbing temples.",
        "tactics": "On Turn 1, fire a standard Psi Cantrip or buff/debuff (Fear, Laughing Fit, Force Barrage) to prime your mind. On Turn 2, trigger Unleash Psyche [F] (+4 bonus spell damage to ALL damaging spells for 2 rounds!) → Amped Telekinetic Projectile [2] (4d6+4 + 5-ft push!) → Psi Burst [1] (2d4 force, Reflex DC 19)! After 2 explosive rounds, drop back safely during your 2 rounds of Stupefied 1.",
        "strengths": "Highest repeatable Level 3 spellcaster burst (4d6+4 + 2d4 in one round, rechargeable every 10 minutes!), great Intimidation (+12 with Demon Mask), and strong +7 Initiative.",
        "weaknesses": "Squishy (32 HP, AC 18 unarmored), only 2 standard slots per rank, and 2 rounds of Stupefied 1 after Unleash Psyche impose a DC 6 flat check to cast spells.",
        "exploration": "Always Refocus 10 minutes after every fight to restore both Focus Points, use Detect Magic, and leverage Intimidation (+12) / Diplomacy (+9) socially.",
        "progression": "Take Psyche-friendly feats (Strain Mind or Violent Unleash), a Staff of Telekinesis/Illusion, and Wand of Mystic Armor at Lv 3–4."
      },
      {
        "id": "psychic-2",
        "buildIdx": 2,
        "classId": "psychic",
        "className": "Psychic",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=21",
        "sourceBook": "Dark Archive",
        "tradition": "Occult",
        "name": "Sora Thermal-Wave",
        "level": 3,
        "role": "Controller",
        "subclass": "Conscious: The Oscillating Wave / Subconscious: Precise Discipline (Int)",
        "ancestry": "Elf (Whisper)",
        "bg": "Scholar",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Scholar (+Int, +Dex) + Class (+Int) + 4 Free (+Int, +Dex, +Con, +Con).",
        "hp": "27 HP",
        "hpNum": 27,
        "hpFormula": "6 Elf + 3×(6 Cl. + 1 Con)",
        "ac": "18",
        "acFormula": "Explorer's Clothing: 10 +3 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "30 ft (35 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +3 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Amped Ignition / Frostbite (Rank 2 Psi)",
            "bonus": "Spell +9",
            "traits": [
              "Psychic",
              "Fire/Cold"
            ],
            "dmg": "4d4 (or 4d6 melee) + 4 Unleashed, alternating Fire and Cold!"
          },
          {
            "name": "Breathe Fire / Cold Cone (Rank 2 Granted Spell)",
            "bonus": "DC 19",
            "traits": [
              "Fire/Cold",
              "Area"
            ],
            "dmg": "4d6+4 fire or cold (Reflex DC 19) via Conservation of Energy!"
          }
        ],
        "skills": [
          {
            "name": "Occultism",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Conservation of Energy",
            "url": "https://2e.aonprd.com/Search.aspx?q=Conservation+of+Energy"
          },
          {
            "label": "Psi Development",
            "url": "https://2e.aonprd.com/Search.aspx?q=Psi+Development"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Explorer's Clothing, Minor Healing Potion, 2 Focus Points, 2 Rank 1 + 1 Rank 2 Occult slots.",
        "why": "<strong>Level 3 Oscillating Wave</strong> alternates freely between <strong>Fire</strong> and <strong>Cold</strong> on every cast (immune monsters can never shut her down!), and while Unleashed her Rank 2 AoE spells gain <strong>+4 flat damage</strong> to every target.",
        "turn": "<span class='pf-act'>[F]</span> <em>Unleash Psyche</em> → <span class='pf-act'>[2]</span> <em>Amped Frostbite</em> (<code>4d4+4</code> cold + temp HP!) → <span class='pf-act'>[1]</span> <em>Shield</em>.",
        "sources": [
          {
            "label": "Class: Psychic",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=21"
          },
          {
            "label": "Subclass: The Oscillating Wave",
            "url": "https://2e.aonprd.com/Search.aspx?q=The+Oscillating+Wave"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Sora is a cool, analytical Whisper elf scholar dressed in crisp charcoal-and-white robes whose breath mists into frost one moment and shimmers with desert heat the next. Treating elemental energy as a strict equation of thermal conservation, she alternates seamlessly between draining heat into freezing rays and dumping that stored energy back out in blistering fire cones.",
        "tactics": "Manage your Conservation of Energy cycle: alternate Fire and Cold casts every turn! On Turn 1, drop an un-amped Frostbite or Entropic Wheel to build momentum; on Turn 2, trigger Unleash Psyche [F] (+4 dmg!) and unleash Amped Breathe Fire or Amped Ignition (4d6+4!) + Psi Burst [1] (2d4). Target weak saves using Expert Occultism (+11) and Arcana (+9).",
        "strengths": "Covers both Fire and Cold weaknesses effortlessly at will, blistering 30-ft Elven Speed, huge Occultism (+11) & Recall Knowledge coverage, and repeatable Focus AoE.",
        "weaknesses": "Very fragile (30 HP, AC 18), only 2 slots per rank, and Stupefied 1 after Unleash Psyche demands planning around round 4–5.",
        "exploration": "Lead arcane/occult investigations (Investigate with Occultism +11 / Arcana +9 / Society +9) and Refocus 10 minutes between encounters.",
        "progression": "Grab a Wand of Mystic Armor (+1 AC all day!), a Staff of Fire/Cold, and Psi Development or Mental Balm."
      },
      {
        "id": "psychic-3",
        "buildIdx": 3,
        "classId": "psychic",
        "className": "Psychic",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=21",
        "sourceBook": "Dark Archive",
        "tradition": "Occult",
        "name": "Ariadne Dream-Weaver",
        "level": 3,
        "role": "Support",
        "subclass": "Conscious: The Tangible Dream",
        "ancestry": "Gnome (Fey-Touched)",
        "bg": "Artist",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "-1",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+1",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Dex, -Str) + Artist (+Dex, +Cha) + Class (+Cha) + 4 Free (+Cha, +Con, +Int, +Wis).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Gnome + 3×(6 Cl. + 2 Con) + 3 Tough.",
        "ac": "17",
        "acFormula": "Explorer's Clothing: 10 +2 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Amped Shield [1] (Cast on ANY ally within 30 ft!)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Psychic",
              "Force"
            ],
            "dmg": "Creates 3 layers of magical shield on the tank (+1 AC & 3× Shield Block 5 dmg)!"
          },
          {
            "name": "Dizzying Colors / Laughing Fit (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Occult",
              "Illusion"
            ],
            "dmg": "Dazzles/Stuns enemies in a cone (Will DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Diplomacy",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Performance",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Amped Shield",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shield"
          },
          {
            "label": "Amped Dancing Lights",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dancing+Lights"
          },
          {
            "label": "Bon Mot",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bon+Mot"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Explorer's Clothing, Minor Healing Potion, 2 Focus Points, 2 Rank 1 + 1 Rank 2 Occult slots.",
        "why": "At <strong>Level 3</strong>, <strong>The Tangible Dream</strong> protects the Fighter or Rogue from 30 ft away using <strong><em>Amped Shield</em></strong> (3 separate 5-damage Shield Blocks = 15 HP saved for 1 action!), while dropping <em>Bon Mot</em> (-2/-3 Will) before <em>Laughing Fit</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Amped Shield</em> on the tank (3 layers of blocking!) → <span class='pf-act'>[2]</span> <em>Laughing Fit</em> (DC 19) or Rank 2 <em>Soothe</em> (<code>2d10+8 HP</code>).",
        "sources": [
          {
            "label": "Class: Psychic",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=21"
          },
          {
            "label": "Subclass: The Tangible Dream",
            "url": "https://2e.aonprd.com/Search.aspx?q=The+Tangible+Dream"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Ariadne is an imaginative, paint-flecked Fey-Touched gnome sculptor whose sketches leap off parchment as shimmering constructs of glowing violet hard-light. Gentle, eccentric, and fiercely protective of her friends, she weaves translucent psychic domes around wounded tanks before manifesting blinding astral blades out of sheer daydream whenever monsters stray too close.",
        "tactics": "Spend Focus Points on Amped Shield [1] cast DIRECTLY ON YOUR FRONT-LINE ALLIES (giving them +1 AC AND up to THREE Shield Blocks with Hardness 5–10 from 30 ft away!). Pair that protective barrier with Soothe, Laughing Fit, or Imaginary Weapon (huge melee spell attack dice if flanked!), and trigger Unleash Psyche whenever the party needs offensive burst or Restore the Mind healing.",
        "strengths": "Uniquely protects allies from afar with triple-block Amped Shield, strong Occult control/healing (Soothe, Laughing Fit), and high Performance (+11) / Diplomacy (+9).",
        "weaknesses": "Low HP (32) and unarmored AC (18) mean she relies on her own Shield cantrip and careful positioning to avoid focused attacks.",
        "exploration": "Entertain, negotiate, and inspire NPCs via Performance (+11) and Diplomacy (+9), and always Refocus 10 minutes after battles to reload Amped Shield.",
        "progression": "Pick up Psi Burst / Thoughtform Summoning (Lv 4) and a Wand of Mystic Armor for cheap all-day AC."
      }
    ]
  },
  {
    "classId": "ranger",
    "className": "Ranger",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=36",
    "tradition": "Non-Magical",
    "classHp": 10,
    "builds": [
      {
        "id": "ranger-1",
        "buildIdx": 1,
        "classId": "ranger",
        "className": "Ranger",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=36",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Faelan Twin-Blade",
        "level": 3,
        "role": "Striker",
        "subclass": "Flurry Hunter's Edge",
        "ancestry": "Human (Versatile)",
        "bg": "Scout",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Str, +Con) + Scout (+Str, +Dex) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Wis).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+9",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +2 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Longsword (vs Hunted Prey — MAP -3/-6)",
            "bonus": "+10 (+7 / +4)",
            "traits": [
              "Versatile P",
              "+1 Rune"
            ],
            "dmg": "1d8+4 slashing"
          },
          {
            "name": "Shortsword (Off-Hand, Agile — MAP -2/-4!)",
            "bonus": "+9 (+7 / +5)",
            "traits": [
              "Agile",
              "Finesse",
              "Versatile S"
            ],
            "dmg": "1d6+4 piercing (3 or 4 accurate Strikes in one turn!)"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Twin Takedown",
            "url": "https://2e.aonprd.com/Search.aspx?q=Twin+Takedown"
          },
          {
            "label": "Hunt Prey",
            "url": "https://2e.aonprd.com/Search.aspx?q=Hunt+Prey"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Longsword (36 gp), Shortsword (standard, Agile), Breastplate (8 gp), Minor Healing Potion.",
        "why": "At <strong>Level 3</strong>, the <strong>Flurry Edge</strong> slashes MAP against his Hunted Prey down to <strong>-3/-6</strong> (and <strong>-2/-4</strong> with his <em>Agile</em> shortsword!). Pairing with <em>Twin Takedown</em> <span class='pf-act'>[1]</span> (2 Strikes for 1 action), he can unleash up to <strong>4 accurate attacks in a single turn</strong> (+10, +8, +6, +6)!",
        "turn": "<span class='pf-act'>[1]</span> <em>Hunt Prey</em> → <span class='pf-act'>[1]</span> <em>Twin Takedown</em> (+10 then +8) → <span class='pf-act'>[1]</span> <em>Strike</em> with shortsword (+6, only -4 MAP!).",
        "sources": [
          {
            "label": "Class: Ranger",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=36"
          },
          {
            "label": "Subclass: Flurry",
            "url": "https://2e.aonprd.com/Search.aspx?q=Flurry"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Faelan is a quick-footed, wind-burnished human frontier scout wearing mottled green studded leather, twin balanced shortswords crossed cleanly across his lower back. Accustomed to tracking bandits and forest beasts through dense undergrowth, he never wastes a motion—locking onto one high-priority target before unleashing a whirlwind of four flashing steel cuts in the span of a single breath.",
        "tactics": "Open with Hunt Prey [1] on the biggest threat, Stride (30 ft with Fleet) into a flanking position, and unleash Twin Takedown [1] (TWO Agile Strikes for ONE action at +10 and +8 thanks to Flurry Edge's reduced -2 MAP!)—leaving your final action for a 3rd Strike (+6!), a 4th Strike, or stepping away! Remember Twin Takedown combines damage from both blades before applying enemy resistances.",
        "strengths": "Blistering multi-attack accuracy (+10 / +8 / +6 with Agile weapons vs Hunted Prey!), sturdy 44 HP, Expert Perception (+8), Fortitude (+9), and Reflex (+11), and 30-ft Speed.",
        "weaknesses": "Relies on switching Hunt Prey [1] whenever a weak minion dies; lacks heavy armor or a shield (without Twin Parry) and has Trained Will (+6).",
        "exploration": "Lead overland navigation with Expert Survival (+8), scout traps with Expert Perception (+8) and Stealth (+9), and set up ambushes.",
        "progression": "Buy Doubling Rings (50 gp!) and a Striking rune at Level 4 so BOTH shortswords swing for 2d6+3 immediately, plus Twin Parry (Lv 4) for +1/+2 AC."
      },
      {
        "id": "ranger-2",
        "buildIdx": 2,
        "classId": "ranger",
        "className": "Ranger",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=36",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Sylvan & Frost-Fang",
        "level": 3,
        "role": "Support",
        "subclass": "Outwit Hunter's Edge + Wolf Companion",
        "ancestry": "Elf (Woodland)",
        "bg": "Animal Whisperer",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+0",
          "Dex": "+4",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+1",
          "Cha": "+2"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Cha, -Con) + Animal Whisperer (+Dex, +Cha) + Class (+Dex) + 4 Free (+Dex, +Con, +Con, +Wis).",
        "hp": "39 HP",
        "hpNum": 39,
        "hpFormula": "6 Elf + 3×(10 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7 (Init +10 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +4 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Shortbow (Ignores 2nd range penalty vs Prey)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Deadly d10",
              "Range 60 ft"
            ],
            "dmg": "1d6 piercing"
          },
          {
            "name": "Young Wolf Companion (Command [1])",
            "bonus": "Dedicated Stats",
            "traits": [
              "Minion",
              "Companion"
            ],
            "dmg": "Jaws +8 (1d8+2) + provides flanking for melee allies (+1 AC vs Hunted Prey)!"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Animal Companion (Wolf)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Animal+Companion"
          },
          {
            "label": "Monster Hunter",
            "url": "https://2e.aonprd.com/Search.aspx?q=Monster+Hunter"
          },
          {
            "label": "Intimidating Glare",
            "url": "https://2e.aonprd.com/Search.aspx?q=Intimidating+Glare"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Shortbow (38 gp), 30 arrows, Leather Armor, Young Wolf Animal Companion.",
        "why": "The <strong>Level 3 Outwit Edge</strong> grants a <strong>+2 circumstance bonus</strong> to <em>Intimidation</em> (+12 vs Prey!), <em>Stealth</em>, <em>Deception</em>, <em>Recall Knowledge</em>, and +1 AC — shared with his <strong>Wolf Companion</strong>! <em>Monster Hunter</em> rolls a free <em>Recall Knowledge</em> check every time he uses <em>Hunt Prey</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Hunt Prey</em> (+free <em>Recall Knowledge</em>) → <span class='pf-act'>[1]</span> <em>Command Wolf</em> (Stride into flank + Jaws +8) → <span class='pf-act'>[1]</span> <em>Demoralize</em> (+12 with Outwit!).",
        "sources": [
          {
            "label": "Class: Ranger",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=36"
          },
          {
            "label": "Subclass: Outwit",
            "url": "https://2e.aonprd.com/Search.aspx?q=Outwit"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Sylvan is a serene Woodland elf beast-tamer draped in woven pine-green wool, trailed everywhere by Frost-Fang—a thick-furred silver winter wolf whose amber eyes track every shadow. Preferring patience, cunning, and pack coordination over mindless brawling, Sylvan calls out monster vulnerabilities from the treeline while directing Frost-Fang to dart in, flank beside the party's fighter, and drag fleeing foes to the snow.",
        "tactics": "Mark the boss with Hunt Prey [1] to trigger Outwit Edge (+2 circumstance to Deception, Intimidation, Stealth, Recall Knowledge, and +1 AC against your Prey!) AND Monster Hunter (free Recall Knowledge on Hunt Prey!). Spend [1] to Command Frost-Fang (2 actions to Stride 40 ft into flanking + Jaws Strike / Wolf Knockdown!) while Sylvan fires his +1 Shortbow or uses Support buffs.",
        "strengths": "Two bodies on the map (Frost-Fang provides instant flanking and absorbs damage!), elite Recall Knowledge/Stealth/Intimidation (+2 Outwit bonus!), and 30-ft Elven Speed.",
        "weaknesses": "Lower personal single-hit damage than Precision or Flurry Rangers; commanding Frost-Fang every round leaves Sylvan with 2 actions for positioning and firing.",
        "exploration": "Scout silently with Stealth (+11 + Outwit!), track quarries with Survival (+8), and share free Recall Knowledge clues via Monster Hunter before every fight.",
        "progression": "Take Mature Animal Companion at Level 6 (Frost-Fang gets 1 free Stride/Strike even without Commanding!) and a Striking Shortbow at Level 4."
      },
      {
        "id": "ranger-3",
        "buildIdx": 3,
        "classId": "ranger",
        "className": "Ranger",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=36",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Thorne Swift-Bolt",
        "level": 3,
        "role": "Striker",
        "subclass": "Precision Hunter's Edge",
        "ancestry": "Elf (Ancient)",
        "bg": "Hunter",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+2",
          "Dex": "+4",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Str, -Con) + Hunter (+Dex, +Con) + Class (+Dex) + 4 Free (+Dex, +Str, +Con, +Wis).",
        "hp": "42 HP",
        "hpNum": 42,
        "hpFormula": "6 Elf + 3×(10 Cl. + 1 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +4 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Composite Longbow (Range 100 ft)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Deadly d10",
              "Propulsive",
              "Volley 30 ft"
            ],
            "dmg": "1d8+1 piercing + 1d8 precision (1st hit/turn vs Hunted Prey!)"
          },
          {
            "name": "Shortsword (Backup)",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d6+2 piercing (+1d8 precision vs Prey)"
          }
        ],
        "skills": [
          {
            "name": "Stealth",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Survival",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Hunted Shot",
            "url": "https://2e.aonprd.com/Search.aspx?q=Hunted+Shot"
          },
          {
            "label": "Gravity Weapon ([1] Focus Spell)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gravity+Weapon"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Composite Longbow, 1 Focus Point (<em>Gravity Weapon</em>: +2 status damage on your 1st hit every round!).",
        "why": "At <strong>Level 3</strong>, stacking <strong>Precision (+1d8)</strong> + <strong><em>Gravity Weapon</em> (+2)</strong> + <strong><em>Hunted Shot</em> (2 arrows for 1 action)</strong> turns his first arrow into a <code>2d8+3</code> sniper bolt (up to <code>4d8+6+1d10</code> on a crit!), leaving 2 actions free to <em>Hide</em> or switch targets.",
        "turn": "<span class='pf-act'>[1]</span> <em>Hunt Prey</em> → <span class='pf-act'>[1]</span> <em>Gravity Weapon</em> (+2 dmg/die) → <span class='pf-act'>[1]</span> <em>Hunted Shot</em> (2 arrows +10 / +5, <code>2d8+3</code> on first hit!).",
        "sources": [
          {
            "label": "Class: Ranger",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=36"
          },
          {
            "label": "Subclass: Precision",
            "url": "https://2e.aonprd.com/Search.aspx?q=Precision"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Thorne is a razor-focused Ancient Elf sharpshooter wearing bark-dyed leather, brass bracers, and a tall composite longbow strung taut enough to punch through iron plates at two hundred yards. Proud, quiet, and methodical, he reads wind currents and monster stride patterns effortlessly—loosing twin arrows in a heartbeat that pierce straight into vital organs before melting back behind cover.",
        "tactics": "Declare Hunt Prey [1] (immediately ignoring the 2nd range increment penalty—shooting 200 ft with ZERO penalty!), then fire Hunted Shot [1] (TWO arrows at +10 and +5 for a single action, combining damage before resistances AND adding +1d8 Precision Edge bonus damage on your first hit!). Spend your 3rd action to Hide (Stealth +11) or Step away from melee.",
        "strengths": "Huge reliable ranged burst (2 arrows + 1d8 Precision in 1 action!), massive 200-ft penalty-free range, Expert Perception (+8), and 30-ft Elven Speed.",
        "weaknesses": "Longbow's Volley 30 ft trait imposes -2 within 30 ft (carry an Agile Shortsword or take Point-Blank Stance); Trained Will (+6) needs caution against mental spells.",
        "exploration": "Scout ahead with Avoid Notice (Stealth +11) or Search (Perception +8) and track fleeing foes across wilderness terrain via Survival (+8).",
        "progression": "Get a Striking Composite Longbow at Level 4 (jumping Hunted Shot to 4d8 + 1d8 precision!) and Gravity Weapon (Focus spell: +2 status per weapon damage die!)."
      }
    ]
  },
  {
    "classId": "rogue",
    "className": "Rogue",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=37",
    "tradition": "Non-Magical",
    "classHp": 8,
    "builds": [
      {
        "id": "rogue-1",
        "buildIdx": 1,
        "classId": "rogue",
        "className": "Rogue",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=37",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Kael Shadow-Thread",
        "level": 3,
        "role": "Striker",
        "subclass": "Thief Racket",
        "ancestry": "Human (Versatile)",
        "bg": "Street Urchin",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+0",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+2",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Human (+Dex, +Con) + Street Urchin (+Dex, +Con) + Class (+Dex) + 4 Free (+Dex, +Wis, +Wis, +Cha).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Human + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+9",
        "percRank": "E",
        "percFormula": "Wis +2 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +4 + E +7), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "+1 Rapier (Adds DEX +4 to Melee Damage!)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Finesse",
              "Deadly d8"
            ],
            "dmg": "1d6+4 piercing + 1d6 precision (Sneak Attack)!"
          },
          {
            "name": "Dagger (Off-Hand, Agile)",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d4+4 piercing + 1d6 precision"
          }
        ],
        "skills": [
          {
            "name": "Stealth",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Twin Feint",
            "url": "https://2e.aonprd.com/Search.aspx?q=Twin+Feint"
          },
          {
            "label": "Mobility (No reactions at half Speed!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mobility"
          },
          {
            "label": "Deny Advantage (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Deny+Advantage"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Rapier (37 gp), Dagger (standard, Agile), Thieves' Toolkit, Leather Armor — 2 Expert skills at Level 3!",
        "why": "At <strong>Level 3</strong>, the <strong>Thief Racket</strong> is the ONLY build in PF2e that adds <strong>Dex (+4) directly to melee damage</strong> (+<code>1d6</code> Sneak Attack), holds <strong>2 Expert skills</strong> (Stealth +11, Thievery +12), and gains <em>Deny Advantage</em> (immune to flanking from enemies of Level 3 or lower).",
        "turn": "<span class='pf-act'>[1]</span> <em>Stride</em> (half Speed without provoking via <em>Mobility</em>) into flank → <span class='pf-act'>[2]</span> <em>Twin Feint</em> (Rapier +10 then Dagger +6, <code>1d6</code> Sneak Attack on each hit!).",
        "sources": [
          {
            "label": "Class: Rogue",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=37"
          },
          {
            "label": "Subclass: Thief Racket",
            "url": "https://2e.aonprd.com/Search.aspx?q=Thief+Racket"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Kael is a sharp-eyed, silver-tongued human street urchin grown into a master rooftop infiltrator, draped in matte-black studded leather lined with concealed lockpicks, a needle-fine rapier, and a balanced parrying dagger. Street-smart, nimble, and fiercely loyal to anyone who treats him fairly, he never fights fair—slipping straight through a guard's legs to plunge twin blades between ribs before they even realize they're flanked.",
        "tactics": "Ensure your target is ALWAYS Off-Guard (via Surprise Attack on Round 1, flanking with a melee ally, or Twin Feint [2]!). With the Thief Racket, Kael adds his +4 Dexterity DIRECTLY to melee damage—turning every Rapier (+10) and Agile Dagger (+6) strike into 1d6+4 + 1d6 Sneak Attack (and doubling ALL of it on crits!). Hold Nimble Dodge [R] (+2 AC vs an incoming attack!) to stay safe.",
        "strengths": "Pure Dex melee damage (dumps Str without losing DPR!), massive skill mastery (already 2 Expert skills at Lv 3, upgrading a skill EVERY level!), and deadly Twin Feint consistency.",
        "weaknesses": "Modest 38 HP and Trained Fortitude (+7) punish prolonged frontline brawling; Precision-immune foes (oozes, ghosts) drop his damage significantly without elemental runes.",
        "exploration": "Default to Avoid Notice (Stealth +11 for Initiative—triggers Surprise Attack so unacted enemies start Off-Guard!) and disarm every lock and trap with Thievery (+12).",
        "progression": "Grab Doubling Rings + Striking Rapier at Level 4 (2d6+4 + 2d6 Sneak Attack at Lv 5!), plus Mobility (Lv 2) or Dread Striker (Lv 4: Frightened foes are automatically Off-Guard!)."
      },
      {
        "id": "rogue-2",
        "buildIdx": 2,
        "classId": "rogue",
        "className": "Rogue",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=37",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Brutus Kneecapper",
        "level": 3,
        "role": "Defender",
        "subclass": "Ruffian Racket",
        "ancestry": "Orc (Hold-Scarred)",
        "bg": "Bandit",
        "keyAttr": "Str",
        "attrs": {
          "Str": "+4",
          "Dex": "+1",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+2"
        },
        "attrNote": "9 boosts: Orc (+Str, +Con) + Bandit (+Str, +Cha) + Class (+Str) + 4 Free (+Str, +Dex, +Con, +Cha).",
        "hp": "45 HP",
        "hpNum": 45,
        "hpFormula": "12 Orc + 3×(8 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Breastplate (Medium Armor via Ruffian!): 10 +4 arm. +1 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Str +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +1 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Longspear (10-ft Reach + Sneak Attack!)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Reach 10 ft",
              "Simple d8"
            ],
            "dmg": "1d8+4 piercing + 1d6 precision (Sneak Attack)!"
          },
          {
            "name": "Sap (Agile, Nonlethal)",
            "bonus": "+9 (+5 / +1)",
            "traits": [
              "Agile",
              "Nonlethal"
            ],
            "dmg": "1d6+4 bludgeoning + 1d6 precision"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Athletics",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "You're Next [R]",
            "url": "https://2e.aonprd.com/Search.aspx?q=You%27re+Next"
          },
          {
            "label": "Brutal Beating",
            "url": "https://2e.aonprd.com/Search.aspx?q=Brutal+Beating"
          },
          {
            "label": "Intimidating Glare",
            "url": "https://2e.aonprd.com/Search.aspx?q=Intimidating+Glare"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Longspear (36 gp), Sap, Breastplate (8 gp), Minor Healing Potion — 2 Expert skills at Level 3!",
        "why": "The <strong>Level 3 Ruffian</strong> wears a <strong>Breastplate (AC 20)</strong>, deals Strength-based <em>Sneak Attacks</em> at 10-ft reach using a +1 Longspear (a d8 simple weapon!), and automatically inflicts <em>Frightened 1</em> on every critical hit via <em>Brutal Beating</em>!",
        "turn": "<span class='pf-act'>[1]</span> <em>Trip</em> (Athletics +11 → target is Prone = Off-Guard!) → <span class='pf-act'>[1]</span> <em>Strike</em> with longspear (+5 vs -2 AC, <code>1d8+4+1d6</code>) → <span class='pf-act'>[1]</span> <em>Demoralize</em> (+10).",
        "sources": [
          {
            "label": "Class: Rogue",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=37"
          },
          {
            "label": "Subclass: Ruffian Racket",
            "url": "https://2e.aonprd.com/Search.aspx?q=Ruffian+Racket"
          },
          {
            "label": "Ancestry: Orc",
            "url": "https://2e.aonprd.com/Search.aspx?q=Orc"
          }
        ],
        "bio": "Brutus is a scarred, grin-toothed Hold-Scarred orc street enforcer wearing reinforced breastplate and swinging a heavy iron-headed morningstar beside a spiked steel buckler. Far from a quiet pickpocket, he learned his 'roguish' trade shaking down corrupt dockmasters and breaking kneecaps in alley brawls—knocking marks flat on the cobbles with brute strength before driving a brutal Sneak Attack straight through their guard.",
        "tactics": "Open with Athletics Trip or Shove (+11 Expert!) or Intimidation Demoralize (+8) to render foes Prone/Frightened, then smash them with your +1 Morningstar (+10, 1d6+4 + 1d6 Sneak Attack via Ruffian Racket!) while keeping your off-hand open or armed with a light Shield! Leverage Orc Ferocity [R] to stay standing at 1 HP against lethal boss crits.",
        "strengths": "Toughest Rogue archetype (45 HP, AC 20 Breastplate, Athletics +11 Expert!), applies Sneak Attack with heavy Str-based bludgeoning/piercing weapons, and earns a Skill Increase every single level.",
        "weaknesses": "Trained Fortitude (+7) despite Con +2; slightly lower Stealth/Reflex than Dex Rogues, so relies heavily on Athletics Trip, flanking, or Dread Striker for Off-Guard.",
        "exploration": "Act as muscle, lock-smasher, and intimidating interrogator (Intimidation +8, Athletics +11), while still disarming traps via Thievery (+6).",
        "progression": "Take Dread Striker at Level 4 (every Frightened foe is instantly Off-Guard to you—huge synergy with Demoralize!) and a Striking Morningstar."
      },
      {
        "id": "rogue-3",
        "buildIdx": 3,
        "classId": "rogue",
        "className": "Rogue",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=37",
        "sourceBook": "Player Core 1",
        "tradition": "Non-Magical",
        "name": "Lady Mirabelle the Enigma",
        "level": 3,
        "role": "Skill Monkey",
        "subclass": "Mastermind Racket",
        "ancestry": "Elf (Ancient)",
        "bg": "Emissary / Spy",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Spy (+Int, +Dex) + Class (+Int) + 4 Free (+Int, +Dex, +Con, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7 (Init +10 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +3 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Shortbow (Ranged Sneak Attack at 60 ft!)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Deadly d10",
              "Range 60 ft"
            ],
            "dmg": "1d6 piercing + 1d6 precision (target Off-Guard after Recall Knowledge!)"
          },
          {
            "name": "Rapier (Backup)",
            "bonus": "+8 (+3 / -2)",
            "traits": [
              "Finesse",
              "Deadly d8"
            ],
            "dmg": "1d6 piercing + 1d6 precision"
          }
        ],
        "skills": [
          {
            "name": "Society",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Thievery",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Nimble Dodge [R] (+2 AC)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Nimble+Dodge"
          },
          {
            "label": "Quick Identification",
            "url": "https://2e.aonprd.com/Search.aspx?q=Quick+Identification"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Shortbow, Studded Leather, 2 Expert knowledge skills (+11) at Level 3!",
        "why": "The <strong>Level 3 Mastermind</strong> makes targets <strong>Off-Guard against ranged attacks</strong> whenever she succeeds at <em>Recall Knowledge</em> against them (1 round on success, 1 full minute on a critical success!), enabling 60-ft <em>Sneak Attacks</em> while feeding monster secrets to her team.",
        "turn": "<span class='pf-act'>[1]</span> <em>Recall Knowledge</em> (Arcana/Society +11 → target Off-Guard at range!) → <span class='pf-act'>[1]</span> <em>Strike</em> with bow (+9, <code>2d6</code>) → <span class='pf-act'>[1]</span> <em>Hide</em> (+8).",
        "sources": [
          {
            "label": "Class: Rogue",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=37"
          },
          {
            "label": "Subclass: Mastermind Racket",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mastermind+Racket"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Lady Mirabelle is an impeccably dressed Ancient Elf court spy draped in tailored burgundy silks concealing a sleek recurve shortbow, poisoned hairpins, and forged diplomatic seals. Effortlessly composed in grand ballrooms and lethal from darkened balconies alike, she defeats monsters with sheer intellect—analyzing an opponent's stance in half a glance to spot the exact blind spot for a pinpoint ranged Sneak Attack.",
        "tactics": "Stay safely at 30–60 ft! Open every turn with Recall Knowledge [1] (using Expert Society/Arcana +11 or Occultism/Nature!)—under the Mastermind Racket, succeeding on Recall Knowledge AUTOMATICALLY makes that enemy Off-Guard to your attacks (for 1 round, or 1 minute on a crit!) with ZERO hiding needed! Follow immediately with +9 Shortbow Sneak Attacks (1d6 + 1d6 precision + Deadly d10 crits!).",
        "strengths": "Effortless ranged Sneak Attack without relying on flanking or cover, massive knowledge coverage across all 4 monster-ID skills (+9 to +11!), 30-ft Speed, and 2 Expert skills at Lv 3.",
        "weaknesses": "Low HP (33) and Trained Fortitude (+6); failing Recall Knowledge on high-DC Rare monsters requires falling back on Stealth (+9) or Create a Diversion to trigger Off-Guard.",
        "exploration": "Own every investigation, social intrigue, and trap corridor (Society +11, Arcana +11, Diplomacy/Deception +7, Thievery +9).",
        "progression": "Grab a Striking Shortbow at Level 4, Analyze Weakness (Lv 6: adds +2d6 extra Sneak Attack damage against analyzed targets!), and Unmistakable Lore."
      }
    ]
  },
  {
    "classId": "sorcerer",
    "className": "Sorcerer",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=62",
    "tradition": "Variable",
    "classHp": 6,
    "builds": [
      {
        "id": "sorcerer-1",
        "buildIdx": 1,
        "classId": "sorcerer",
        "className": "Sorcerer",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=62",
        "sourceBook": "Player Core 1",
        "tradition": "Variable",
        "name": "Pyra Live-Cinder",
        "level": 3,
        "role": "Controller",
        "subclass": "Elemental Bloodline (Fire — Primal)",
        "ancestry": "Goblin (Charhide)",
        "bg": "Nomad",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Goblin (+Dex, +Cha, +Con, -Wis) + Nomad (+Con, +Cha) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Wis offset).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Goblin + 3×(6 Cl. + 2 Con) + 3 Tough.",
        "ac": "18",
        "acFormula": "Explorer's Clothing (+1 via Mystic Armor): 10 +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Elemental Toss (Rank 2 Focus, 1 Action!)",
            "bonus": "Spell +9",
            "traits": [
              "Focus",
              "Fire",
              "1 Action"
            ],
            "dmg": "2d8 fire at 30 ft for ONE single action (spell attack +9)!"
          },
          {
            "name": "Floating Flame / Breathe Fire Rank 2 (+2 Potency!)",
            "bonus": "DC 19",
            "traits": [
              "Primal",
              "Fire"
            ],
            "dmg": "4d6+2 fire in 15-ft cone (Reflex DC 19) or Floating Flame 3d6+2!"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Sorcerous Potency (Remaster: +2 at Rank 2)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Sorcerous+Potency"
          },
          {
            "label": "Burn It! (Goblin Feat)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Burn+It%21"
          },
          {
            "label": "Reach Spell",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reach+Spell"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Explorer's Clothing, Minor Healing Potion, 4 Rank 1 + 3 Rank 2 Primal slots (Signature Heal & Breathe Fire).",
        "why": "At <strong>Level 3</strong>, the <strong>Elemental Sorcerer</strong> commands <strong>8 spontaneous slots</strong> (4 Rank 1, 4 Rank 2), adds <strong>+2 status damage/healing</strong> to every Rank 2 spell via built-in <em>Sorcerous Potency</em>, and chains spells with 1-action <em>Elemental Toss</em> (<code>2d8</code> fire)!",
        "turn": "<span class='pf-act'>[2]</span> Rank 2 <em>Breathe Fire</em> (<code>4d6+2</code> fire cone, DC 19) → <span class='pf-act'>[1]</span> <em>Elemental Toss</em> (+9, <code>2d8</code> fire).",
        "sources": [
          {
            "label": "Class: Sorcerer",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=62"
          },
          {
            "label": "Subclass: Elemental Bloodline",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elemental+Bloodline"
          },
          {
            "label": "Ancestry: Goblin",
            "url": "https://2e.aonprd.com/Search.aspx?q=Goblin"
          }
        ],
        "bio": "Pyra is a wild-haired Charhide goblin nomad wrapped in flame-singed travel blankets whose fingers crackle with bright orange sparks whenever she gets excited—which is constantly. Born beneath a comet over the Cinderlands, she channels untamed Primal fire straight from her bloodline, cackling joyfully as she lobs scorching elemental blasts while casually mending scorched allies with warm Primal Heal magic.",
        "tactics": "Leverage your massive spontaneous stamina (4 Rank 1 + 4 Rank 2 slots!) and Remaster Sorcerous Potency (+2 status damage/healing on Rank 2 slotted spells!). Drop Rank 2 Floating Flame (3d6+2 fire) or Breathe Fire (4d6+2 fire cone!), then spend [1] on Elemental Toss (Focus spell: 2d8 fire attack for 1 action!)—letting you fire TWO fire spells in a single round! Keep Rank 2 Heal as a Signature Spell (+2 extra HP!).",
        "strengths": "Huge blasting + healing versatility (Primal list with 4 slots/rank + Sorcerous Potency!), 1-action Elemental Toss Focus spell, and Charhide fire resistance.",
        "weaknesses": "Very squishy (30 HP, AC 18 unarmored, Trained Fortitude +7); fire-immune foes require keeping cold/acid Primal options (Frostbite, Acid Grip) in your repertoire.",
        "exploration": "Handle social Intimidation (+12 with Demon Mask!) and Nature (+6), and Refocus 10 minutes post-fight to reload Elemental Toss.",
        "progression": "Take Fireball as your Level 5 Signature Spell (6d6+3 fire!) plus a Staff of Fire and Wand of Mystic Armor (+1 AC all day!)."
      },
      {
        "id": "sorcerer-2",
        "buildIdx": 2,
        "classId": "sorcerer",
        "className": "Sorcerer",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=62",
        "sourceBook": "Player Core 1",
        "tradition": "Variable",
        "name": "Seraphin Gold-Grace",
        "level": 3,
        "role": "Support",
        "subclass": "Angelic Bloodline (Divine — Holy)",
        "ancestry": "Human (Nephilim)",
        "bg": "Emissary",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Con) + Emissary (+Cha, +Dex) + Class (+Cha) + 4 Free (+Cha, +Dex, +Con, +Wis).",
        "hp": "32 HP",
        "hpNum": 32,
        "hpFormula": "8 Human + 3×(6 Cl. + 2 Con)",
        "ac": "17",
        "acFormula": "Explorer's Clothing: 10 +2 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Angelic Halo (Rank 2 Focus [1])",
            "bonus": "DC 19",
            "traits": [
              "Focus",
              "Healing"
            ],
            "dmg": "15-ft aura: adds +4 bonus HP to EVERY Heal cast inside the aura!"
          },
          {
            "name": "Rank 2 Heal (With Halo + Potency +2!)",
            "bonus": "DC 19",
            "traits": [
              "Divine",
              "Healing"
            ],
            "dmg": "2d8 + 16 + 2 (Potency) + 4 (Halo) = 2d8+22 HP (average 31 HP!)"
          }
        ],
        "skills": [
          {
            "name": "Diplomacy",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Angelic Halo",
            "url": "https://2e.aonprd.com/Search.aspx?q=Angelic+Halo"
          },
          {
            "label": "Signature Spells (Heal — Lv 3!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Signature+Spells"
          },
          {
            "label": "Bon Mot",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bon+Mot"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Explorer's Clothing, Healer's Toolkit, 4 Rank 1 + 3 Rank 2 Divine slots (Signature Heal).",
        "why": "<strong>Level 3</strong> unlocks <strong>Signature Spells</strong> for the Sorcerer: picking <em>Heal</em> lets Seraphin cast it flexibly from any Rank 1 or Rank 2 slot (<strong><code>2d8+22 HP</code></strong> with <em>Angelic Halo</em> + <em>Sorcerous Potency</em>!), plus +1 status to saves via Blood Magic.",
        "turn": "<span class='pf-act'>[1]</span> <em>Angelic Halo</em> (15-ft aura) → <span class='pf-act'>[2]</span> Rank 2 <em>Heal</em> (<code>2d8+22 HP</code> + +1 status to saves via Blood Magic!).",
        "sources": [
          {
            "label": "Class: Sorcerer",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=62"
          },
          {
            "label": "Subclass: Angelic Bloodline",
            "url": "https://2e.aonprd.com/Search.aspx?q=Angelic+Bloodline"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Seraphin is a luminous, golden-haired Nephilim emissary whose presence calms panicked crowds and makes dim tavern lanterns burn slightly brighter. Carrying the echoing grace of celestial ancestors in his bloodline, he weaves effortless spontaneous Divine blessings and healing bursts—surrounding wounded companions in a shimmering Angelic Halo that turns even modest healing spells into miraculous revivals.",
        "tactics": "Activate Angelic Halo [1] (15-ft aura granting +4 bonus HP to EVERY Rank 2 Heal spell cast inside it!) and stack it with Remaster Sorcerous Potency (+2 HP!) so your 4 Rank 2 Heal slots restore a staggering 2d8+22 HP! Use spare turns for Bless, Fear, Command, or Rank 2 Holy Divine Lance while keeping Diplomacy (+11 Expert) ready for Bon Mot.",
        "strengths": "Premier spontaneous Divine healer with 8 daily slots, stacked Heal bonuses (+6 flat extra HP per Rank 2 Heal!), and elite social skills (Diplomacy +11, Intimidation +9).",
        "weaknesses": "Low HP (32) and unarmored AC (18) demand standing well behind defenders; Divine list has narrower elemental AoE options than Arcane/Primal.",
        "exploration": "Lead diplomatic parleys (Diplomacy +11), detect magical curses, and Refocus Angelic Halo every 10 minutes between encounters.",
        "progression": "Pick up Reach Spell or Blessed Blood, a Staff of Healing at Level 4, and Wand of Mystic Armor."
      },
      {
        "id": "sorcerer-3",
        "buildIdx": 3,
        "classId": "sorcerer",
        "className": "Sorcerer",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=62",
        "sourceBook": "Player Core 1",
        "tradition": "Variable",
        "name": "Malakor Storm-Scale",
        "level": 3,
        "role": "Controller",
        "subclass": "Draconic Bloodline (Arcane)",
        "ancestry": "Human (Versatile)",
        "bg": "Noble",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Dex) + Noble (+Cha, +Con) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Con).",
        "hp": "32 HP",
        "hpNum": 32,
        "hpFormula": "8 Human + 3×(6 Cl. + 2 Con)",
        "ac": "18",
        "acFormula": "Explorer's Clothing (+1 Mystic Armor = AC 19): 10 +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5 (Init +7 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Flurry of Claws / Draconic Scales (Bloodline Focus)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Focus",
              "Arcane"
            ],
            "dmg": "Draconic focus spell + Blood Magic (+1 status to AC for 1 round!)"
          },
          {
            "name": "Electric Arc / Thunderstrike / Laughing Fit (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Arcane"
            ],
            "dmg": "Electric Arc 3d4 (2 targets) or Rank 2 Thunderstrike 2d12+2d4+2 (Reflex DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Widen Spell (Spellshape)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Widen+Spell"
          },
          {
            "label": "Intimidating Glare",
            "url": "https://2e.aonprd.com/Search.aspx?q=Intimidating+Glare"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Explorer's Clothing, Minor Healing Potion, 4 Rank 1 + 3 Rank 2 Arcane slots (Signature Force Barrage).",
        "why": "The <strong>Level 3 Draconic Sorcerer</strong> wields PF2e's widest spell list (<em>Arcane</em>) spontaneously (8 slots/day!), boosts all Rank 2 damage spells by +2, and raises his AC by +1 status whenever his Blood Magic triggers.",
        "turn": "<span class='pf-act'>[1]</span> <em>Demoralize</em> (Intimidation +12) → <span class='pf-act'>[2]</span> <em>Laughing Fit</em> or Rank 2 <em>Thunderstrike</em> (<code>2d12+2d4+2</code>, DC 19).",
        "sources": [
          {
            "label": "Class: Sorcerer",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=62"
          },
          {
            "label": "Subclass: Draconic Bloodline",
            "url": "https://2e.aonprd.com/Search.aspx?q=Draconic+Bloodline"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Malakor is a regal, sharp-featured human noble draped in charcoal velvet edged with metallic scale embroidery, wearing a subtle horned mask that amplifies his commanding baritone. Descended from ancient arcane dragons, he moves with cool aristocratic confidence—shattering enemy morale with an imperious glare before sweeping entire battlefields clean in crackling arcs of blue draconic lightning.",
        "tactics": "Open with Demoralize [1] (Intimidation +12 Expert with Demon Mask!) to inflict Frightened 1/2 (dropping enemy Reflex and Will saves!), then blast with Rank 2 Arcane spells boosted by Sorcerous Potency (+2 damage!) or your Dragon Breath Focus spell (30-ft cone / 60-ft line of elemental damage!). Casting a bloodline spell also grants +1 status AC via Draconic Blood Magic.",
        "strengths": "Full spontaneous Arcane repertoire (4 slots/rank!), built-in Sorcerous Potency damage bonus, Dragon Breath Focus AoE, and dominant Intimidation/Diplomacy face power.",
        "weaknesses": "Classic glass cannon (32 HP at Lv 3, unarmored AC 18, Trained Fortitude); relies on Mystic Armor, Shield cantrip, and positioning to stay untouched.",
        "exploration": "Command noble negotiations (Diplomacy +9, Intimidation +12, Deception +9), use Detect Magic, and Refocus Dragon Breath between battles.",
        "progression": "Pick up Fireball, Haste, and Slow as Rank 3 staples at Level 5, plus a Staff of Evocation and Wand of Mystic Armor."
      }
    ]
  },
  {
    "classId": "summoner",
    "className": "Summoner",
    "source": "Secrets of Magic",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=18",
    "tradition": "Variable",
    "classHp": 10,
    "builds": [
      {
        "id": "summoner-1",
        "buildIdx": 1,
        "classId": "summoner",
        "className": "Summoner",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=18",
        "sourceBook": "Secrets of Magic",
        "tradition": "Variable",
        "name": "Talia & Fang (Beast Eidolon)",
        "level": 3,
        "role": "Defender",
        "subclass": "Beast Eidolon (Primal)",
        "ancestry": "Halfling (Gutsy)",
        "bg": "Nomad",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "-1",
          "Dex": "+2",
          "Con": "+3",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Halfling (+Dex, +Wis, +Con, -Str) + Nomad (+Con, +Cha) + Class (+Cha) + 4 Free (+Cha, +Cha, +Dex, +Con). Share 48 HP!",
        "hp": "48 HP",
        "hpNum": 48,
        "hpFormula": "6 Halfling + 3×(10 Cl. + 3 Con) + 3 Tough.",
        "ac": "17",
        "acFormula": "Explorer's Clothing (Eidolon AC 20!): 10 +2 Dex +5 T",
        "perc": "+8",
        "percRank": "T",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft (Eidolon 25 ft)",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+10",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +3 + E +7), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Fang's Jaws (+1 Handwraps shared!)",
            "bonus": "Dedicated Stats",
            "traits": [
              "Eidolon",
              "Trip"
            ],
            "dmg": "Eidolon Strike +10: 1d8+4 piercing (+2 with Boost Eidolon = 1d8+6!)"
          },
          {
            "name": "Rank 2 Electric Arc (Talia)",
            "bonus": "DC 19",
            "traits": [
              "Primal",
              "2 Targets"
            ],
            "dmg": "3d4 electricity (Reflex DC 19) on the same turn Fang Strikes!"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Athletics (Eidolon +9)",
            "mod": "+4",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Act Together (4 actions/turn!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Act+Together"
          },
          {
            "label": "Boost Eidolon [1]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Boost+Eidolon"
          },
          {
            "label": "Extend Boost",
            "url": "https://2e.aonprd.com/Search.aspx?q=Extend+Boost"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Handwraps of Mighty Blows (35 gp — runes transfer to Eidolon!), Explorer's Clothing, 2 Rank 1 + 1 Rank 2 Primal slots.",
        "why": "At <strong>Level 3</strong>, Talia & Fang share <strong>48 HP</strong> (with <em>Toughness</em>), transfer +1 Handwraps straight onto Fang's jaws (+10 to hit, <code>1d8+6</code>), and take <strong>4 effective actions per turn</strong> thanks to <em>Act Together</em>!",
        "turn": "<span class='pf-act'>[1]</span> <em>Boost Eidolon</em> (+2 dmg) → <em>Act Together</em>: <span class='pf-act'>[2]</span> Talia casts <em>Electric Arc</em> (<code>3d4</code>) while <span class='pf-act'>[1]</span> Fang <em>Strikes</em> (+10, <code>1d8+6</code>)!",
        "sources": [
          {
            "label": "Class: Summoner",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=18"
          },
          {
            "label": "Subclass: Beast Eidolon",
            "url": "https://2e.aonprd.com/Search.aspx?q=Beast+Eidolon"
          },
          {
            "label": "Ancestry: Halfling",
            "url": "https://2e.aonprd.com/Search.aspx?q=Halfling"
          }
        ],
        "bio": "Talia is a plucky, sun-freckled Gutsy halfling nomad wearing layered travel wool, linked by a glowing emerald heart-rune to Fang—a massive, shaggy primal lynx-wolf nearly four times her weight. Cheerful and fiercely protective of her furry partner, she directs the flow of battle from twenty feet back while Fang crashes into enemy ranks in thunderous charges, tearing through armor as if the two shared one mind.",
        "tactics": "Use Act Together [2] EVERY single turn to unlock your 4-action economy: Talia casts a 2-action Primal spell (Electric Arc, Heal, or Boost Eidolon [1] + Electric Arc!) while Fang simultaneously Strides or Strikes (+10, 1d8+4 jaws/claws with your +1 Handwraps runes automatically mirrored onto Fang!). Use Fang's Beast's Charge [2] (Stride twice + Strike with +1 circumstance bonus!) to open combat.",
        "strengths": "4 effective actions per round via Act Together, huge 42 HP shared pool (10 HP/level!), instant flanking presence, full martial melee strikes + top-rank Primal spells.",
        "weaknesses": "Talia and Fang share ONE HP pool—an enemy hitting squishy Talia hurts both, and AoEs catching both make you take the worse of the two saves (though damage applies only once!).",
        "exploration": "Send Fang ahead to sniff out trouble while Talia declares Detect Magic or Scout, and use Primal Heals or Medicine between fights.",
        "progression": "Put a Striking rune on your Handwraps at Level 4 (immediately doubling Fang's damage to 2d8+4!) and grab Tandem Movement (Lv 4: BOTH move for 1 action!)."
      },
      {
        "id": "summoner-2",
        "buildIdx": 2,
        "classId": "summoner",
        "className": "Summoner",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=18",
        "sourceBook": "Secrets of Magic",
        "tradition": "Variable",
        "name": "Cyrus & Aurelia (Angel Eidolon)",
        "level": 3,
        "role": "Support",
        "subclass": "Angel Eidolon (Divine — Holy)",
        "ancestry": "Human (Versatile)",
        "bg": "Acolyte",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Con) + Acolyte (+Cha, +Wis) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Con).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "17",
        "acFormula": "Explorer's Clothing (Eidolon AC 20!): 10 +2 Dex +5 T",
        "perc": "+8",
        "percRank": "T",
        "percFormula": "Wis +1 + E +7",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Aurelia's Hallowed Blade (+1 Handwraps, Holy)",
            "bonus": "Dedicated Stats",
            "traits": [
              "Eidolon",
              "Holy"
            ],
            "dmg": "Eidolon Strike +10: 1d8+4 slashing (+2 with Boost Eidolon, Holy!)"
          },
          {
            "name": "Rank 2 Heal / Bless (Cyrus)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Divine"
            ],
            "dmg": "Rank 2 Heal (2d8+16 HP) or Bless (+1 status attack aura)"
          }
        ],
        "skills": [
          {
            "name": "Diplomacy",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Protect Companion [1]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Protect+Companion"
          },
          {
            "label": "Magical Understudy (Eidolon Cantrips)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Magical+Understudy"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Handwraps of Mighty Blows (35 gp — shared with Eidolon), Explorer's Clothing, 2 Rank 1 + 1 Rank 2 Divine slots.",
        "why": "The <strong>Level 3 Angel Eidolon</strong> brings <strong>Holy</strong> strikes to melt demons, while Cyrus heals the party (or their shared HP pool) with Rank 2 <em>Heal</em> and shields Aurelia via <em>Protect Companion</em> (+1 AC + reaction damage reduction!).",
        "turn": "<span class='pf-act'>[1]</span> <em>Protect Companion</em> (+1 AC to Aurelia) → <em>Act Together</em>: <span class='pf-act'>[2]</span> Cyrus casts Rank 2 <em>Heal</em> while Aurelia <span class='pf-act'>[1]</span> <em>Strikes</em> (+10, Holy).",
        "sources": [
          {
            "label": "Class: Summoner",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=18"
          },
          {
            "label": "Subclass: Angel Eidolon",
            "url": "https://2e.aonprd.com/Search.aspx?q=Angel+Eidolon"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Cyrus is a humble, soft-spoken human acolyte carrying a lantern-staff and praying quietly alongside Aurelia—a gleaming, winged celestial warrior manifested directly from his soul's devotion. Together they look like a living stained-glass portrait stepped onto the battlefield: Cyrus steadying frightened comrades with divine blessings and healing while Aurelia dives cleanly through fiendish ranks with radiant holy steel.",
        "tactics": "Run Act Together [2] to combine Cyrus's Divine support (Rank 2 Heal, Bless, Boost Eidolon [1], or Guidance) with Aurelia's Holy-sanctified melee Strikes (+10, 1d8+4 triggering Holy weakness on demons, devils, and undead!). Keep Cyrus safely behind cover while Aurelia holds the front line and uses Hallowed Strikes to cut down fiends.",
        "strengths": "Holy-sanctified martial striker paired with max-rank Divine Heal/Bless slots, 44 HP (10 HP/level!), Expert Fortitude (+9) & Will (+7), and great Diplomacy (+11).",
        "weaknesses": "Bounded to 4 daily spell slots (rely on Boost Eidolon, cantrips, and scrolls/staves for endurance), and shared HP pool means keeping Cyrus safely out of melee is critical.",
        "exploration": "Negotiate peacefully with Expert Diplomacy (+11), cast Detect Magic, and Refocus Boost Eidolon / Extend Boost every 10 minutes.",
        "progression": "Put a Striking rune on Handwraps at Level 4, take Tandem Movement (Lv 4), and buy a Staff of Healing for extra low-rank Heal casts."
      },
      {
        "id": "summoner-3",
        "buildIdx": 3,
        "classId": "summoner",
        "className": "Summoner",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=18",
        "sourceBook": "Secrets of Magic",
        "tradition": "Variable",
        "name": "Dante & Ignarax (Dragon Eidolon)",
        "level": 3,
        "role": "Striker",
        "subclass": "Dragon Eidolon (Arcane)",
        "ancestry": "Human (Nephilim)",
        "bg": "Scholar",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Dex) + Scholar (+Cha, +Con) + Class (+Cha) + 4 Free (+Cha, +Dex, +Dex, +Con).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "18",
        "acFormula": "Explorer's Clothing (Eidolon AC 20!): 10 +3 Dex +5 T",
        "perc": "+7",
        "percRank": "T",
        "percFormula": "Wis +0 + E +7 (Init +9 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Ignarax's Jaws (+1 Handwraps)",
            "bonus": "Dedicated Stats",
            "traits": [
              "Eidolon",
              "Dragon"
            ],
            "dmg": "Eidolon Strike +10: 1d8+4 piercing (+2 with Boost = 1d8+6)"
          },
          {
            "name": "Breath Weapon [2] (Eidolon, Lv 3)",
            "bonus": "DC 19",
            "traits": [
              "Eidolon",
              "Fire",
              "30-ft Cone"
            ],
            "dmg": "3d6 fire in a 30-ft cone (Reflex DC 19), recharges in 1d4 rounds!"
          }
        ],
        "skills": [
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Glider Form",
            "url": "https://2e.aonprd.com/Search.aspx?q=Glider+Form"
          },
          {
            "label": "Shared Vigilance (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Shared+Vigilance"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Handwraps of Mighty Blows (35 gp — shared with Eidolon), Explorer's Clothing, 2 Rank 1 + 1 Rank 2 Arcane slots.",
        "why": "The <strong>Level 3 Dragon Eidolon</strong> already unleashes a <strong>30-ft cone Breath Weapon (<code>3d6</code> fire, DC 19)</strong> multiple times per fight without spending spell slots, while Dante stacks <em>Demoralize</em> (+12) or <em>Laughing Fit</em>!",
        "turn": "<span class='pf-act'>[1]</span> <em>Boost Eidolon</em> → <em>Act Together</em>: <span class='pf-act'>[2]</span> Ignarax uses <em>Breath Weapon</em> (<code>3d6</code> fire, DC 19) while Dante <span class='pf-act'>[1]</span> <em>Demoralizes</em> (+12)!",
        "sources": [
          {
            "label": "Class: Summoner",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=18"
          },
          {
            "label": "Subclass: Dragon Eidolon",
            "url": "https://2e.aonprd.com/Search.aspx?q=Dragon+Eidolon"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Dante is a sharp-eyed Nephilim scholar wearing soot-trimmed academic robes, perpetually shadowed by Ignarax—a sleek, bronze-scaled drake whose twin horns crackle with arcane fire. Bound by an ancient draconic pact uncovered in forbidden archives, the pair bicker like old rivals around campfires yet synchronize instantaneously in battle: Ignarax bathing corridors in dragonfire while Dante seals exits with Arcane magic.",
        "tactics": "Open clustered fights with Ignarax's Breath Weapon [2] (30-ft cone / 60-ft line of fire!) while Dante uses Act Together to cast Boost Eidolon [1] or Shield! On subsequent turns, pair Dante's Arcane Rank 2 spells (Laughing Fit, Floating Flame, Electric Arc) with Ignarax's +10 d8/d6 Agile Frenzy Strikes (+2 bonus damage under Boost Eidolon!).",
        "strengths": "Repeatable Breath Weapon AoE without spending spell slots, full martial melee strikes + top-rank Arcane spells, 44 HP, and high Intimidation (+11).",
        "weaknesses": "Only 4 daily Arcane slots (supplement with wands/scrolls of Utility spells), and Trained Reflex (+8) means positioning Dante away from enemy AoEs is vital.",
        "exploration": "Use Investigate (Arcana +7) and Intimidation (+11), and Refocus 10 minutes post-combat to keep Extend Boost ready.",
        "progression": "Put a Striking rune on Handwraps at Level 4 (jumping Ignarax to 2d8+4!), grab Tandem Movement (Lv 4), and a Ring of Wizardry / Arcane scrolls."
      }
    ]
  },
  {
    "classId": "swashbuckler",
    "className": "Swashbuckler",
    "source": "Player Core 2",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=63",
    "tradition": "Non-Magical",
    "classHp": 10,
    "builds": [
      {
        "id": "swashbuckler-1",
        "buildIdx": 1,
        "classId": "swashbuckler",
        "className": "Swashbuckler",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=63",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Esteban Quick-Blade",
        "level": 3,
        "role": "Striker",
        "subclass": "Fencer Style (Deception)",
        "ancestry": "Human (Versatile)",
        "bg": "Gladiator / Duelist",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+1",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+2"
        },
        "attrNote": "9 boosts: Human (+Dex, +Cha) + Duelist (+Dex, +Con) + Class (+Dex) + 4 Free (+Dex, +Str, +Con, +Cha).",
        "hp": "47 HP",
        "hpNum": 47,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "25 ft (+10 ft Panache = 35 ft!)",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Rapier (With Panache)",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Finesse",
              "Deadly d8"
            ],
            "dmg": "1d6+1 piercing + 2 precision (Panache)"
          },
          {
            "name": "Confident Finisher [1]",
            "bonus": "+10 (+5 / +0)",
            "traits": [
              "Finisher",
              "Bravado"
            ],
            "dmg": "1d6+1 + 2d6 precision (still deals half of 2d6 even on a regular Failure!)"
          }
        ],
        "skills": [
          {
            "name": "Deception",
            "mod": "+9",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+7",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Goading Feint",
            "url": "https://2e.aonprd.com/Search.aspx?q=Goading+Feint"
          },
          {
            "label": "Opportune Riposte [R] (Lv 3!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Opportune+Riposte"
          },
          {
            "label": "Vivacious Speed (+10 ft Lv 3!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Vivacious+Speed"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Rapier (37 gp), Main-Gauche (Parry +1 AC), Leather Armor, Minor Healing Potion.",
        "why": "At <strong>Level 3</strong>, the Swashbuckler gains <strong><em>Opportune Riposte</em> <span class='pf-act'>[R]</span></strong> (free counter-Strike whenever a foe critically misses him!) and <strong><em>Vivacious Speed</em> (+10 ft with Panache)</strong>. In Remaster, <em>Feint</em> has the <strong>Bravado</strong> trait — granting Panache even on a failed roll!",
        "turn": "<span class='pf-act'>[1]</span> <em>Feint</em> (+10, Bravado → guaranteed Panache!) → <span class='pf-act'>[1]</span> <em>Confident Finisher</em> (+10, <code>1d6+1 + 2d6</code>) → <span class='pf-act'>[1]</span> <em>Parry</em> (+1 AC = AC 21).",
        "sources": [
          {
            "label": "Class: Swashbuckler",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=63"
          },
          {
            "label": "Subclass: Fencer",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fencer"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Esteban is a dashing, scar-cheeked human duelist sporting an immaculate velvet cape, a gleaming basket-hilted rapier, and an irrepressible smirk that infuriates stuffy captains. Trained in famed coastal fencing salons, he treats every monster encounter like an opening-night performance—feinting effortlessly past heavy shields to spin Panache into a single, dazzling heart-seeking Finisher.",
        "tactics": "Open every round with a Bravado action—Feint [1] (Expert Deception +11!) or Tumble Through [1] (Acrobatics +9!)—to gain Panache (even on a Failure in Remaster!), unlocking +5 ft Speed (35 ft total!) and +2 Precise Strike damage! Then unleash Confident Finisher [1] (+10 Rapier dealing 1d6+2 + 2d6 precision—still dealing half precision damage even on a regular miss!). Hold Opportune Riposte [R] to punish enemies who critically miss you!",
        "strengths": "Ultra-reliable Remaster Panache loop, guaranteed damage even on misses via Confident Finisher, 44 HP, 35-ft Speed, and free counterattacks via Opportune Riposte (Lv 3!).",
        "weaknesses": "Using a Finisher ends your ability to make further Attack actions that turn (plan your 3rd action for Stride, Step, Parry, or Demoralize); Trained Fortitude (+7).",
        "exploration": "Charm guards with Deception (+11) and Diplomacy (+8), scout agilely with Acrobatics (+9), and use Expert Perception (+8) to act early.",
        "progression": "Add a Striking rune to your Rapier at Level 4 (jumping Confident Finisher to 2d6+2 + 2d6 precision!) and grab Goading Feint or Charmed Life [R] (+2 to any save!)."
      },
      {
        "id": "swashbuckler-2",
        "buildIdx": 2,
        "classId": "swashbuckler",
        "className": "Swashbuckler",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=63",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Belinda Sharp-Wit",
        "level": 3,
        "role": "Support",
        "subclass": "Wit Style (Diplomacy)",
        "ancestry": "Halfling (Gutsy)",
        "bg": "Noble",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+0",
          "Dex": "+4",
          "Con": "+1",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+3"
        },
        "attrNote": "9 boosts: Halfling (+Dex, +Wis, +Cha, -Str) + Noble (+Cha, +Dex) + Class (+Dex) + 4 Free (+Dex, +Cha, +Con, +Str offset).",
        "hp": "39 HP",
        "hpNum": 39,
        "hpFormula": "6 Halfling + 3×(10 Cl. + 1 Con)",
        "ac": "20 (21)",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T (+1 shield/stance)",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7 (Init +10 w/ Incr. Init.)",
        "speed": "25 ft (+10 ft Panache)",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +4 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Shortsword (Agile, Panache)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d6 piercing + 2 precision (Panache)"
          },
          {
            "name": "Confident Finisher [1]",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Finisher"
            ],
            "dmg": "1d6 + 2d6 precision (half 2d6 on Failure!)"
          }
        ],
        "skills": [
          {
            "name": "Diplomacy",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Performance",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Bon Mot (Grants Panache!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bon+Mot"
          },
          {
            "label": "One for All (Aid at 30 ft!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=One+for+All"
          },
          {
            "label": "Elegant Buckler",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elegant+Buckler"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Shortsword (36 gp), Buckler (+2 AC via Elegant Buckler), Leather Armor, Minor Healing Potion.",
        "why": "<strong>Level 3 Wit Style</strong> weaponizes <strong>Diplomacy +11</strong>: <em>Bon Mot</em> slaps -2/-3 Will on enemies while granting Panache, and <em>One for All</em> rolls Diplomacy +11 to <em>Aid</em> any ally within 30 ft (almost guaranteed +1/+2 circumstance bonus to their attack!).",
        "turn": "<span class='pf-act'>[1]</span> <em>Bon Mot</em> (+11 → -2/-3 Will + Panache!) → <span class='pf-act'>[1]</span> <em>Confident Finisher</em> (+10, <code>3d6</code>) → <span class='pf-act'>[1]</span> <em>One for All</em> (preps a +2 Aid from 30 ft!).",
        "sources": [
          {
            "label": "Class: Swashbuckler",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=63"
          },
          {
            "label": "Subclass: Wit",
            "url": "https://2e.aonprd.com/Search.aspx?q=Wit"
          },
          {
            "label": "Ancestry: Halfling",
            "url": "https://2e.aonprd.com/Search.aspx?q=Halfling"
          }
        ],
        "bio": "Belinda is a razor-witted Gutsy halfling noblewoman dressed in tailored travel silks, wielding a silver-pommeled rapier and an inexhaustible supply of biting one-liners. Having survived cutthroat merchant councils where a sharp insult cuts deeper than steel, she dances through battle mocking fearsome dragons and warlords—shattering their composure so her spellcasting allies can land devastating Will spells.",
        "tactics": "Lead EVERY round with Bon Mot [1] (Expert Diplomacy +11 vs enemy Will DC!): it grants Panache (Bravado!) AND inflicts a crippling -2 status penalty (-3 on crit!) to enemy Will saves and Perception! Follow immediately with Confident Finisher [1] (1d6+1 + 2d6 precision) or One for All [1] + [R] (uses Diplomacy +11 to Aid an ally's attack for a massive circumstance bonus!).",
        "strengths": "Best martial friend to Occult/Divine/Arcane casters (Bon Mot -2/-3 Will!), elite Aid support via One for All, 42 HP, and Opportune Riposte [R] at Level 3.",
        "weaknesses": "Bon Mot carries the Linguistic and Mental traits (ineffective against Mindless undead/constructs or foes who share no language—pivot to Tumble Through for Panache in those fights!).",
        "exploration": "Own every social encounter as the party face (Diplomacy +11, Deception +8, Intimidation +8) and spot traps/ambushes with Expert Perception (+8).",
        "progression": "Get a Striking Rapier at Level 4, Charmed Life [R] (+2 circumstance to any save!), and Cooperative Nature / Master Diplomacy prep."
      },
      {
        "id": "swashbuckler-3",
        "buildIdx": 3,
        "classId": "swashbuckler",
        "className": "Swashbuckler",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=63",
        "sourceBook": "Player Core 2",
        "tradition": "Non-Magical",
        "name": "Don Rodrigo the Gymnast",
        "level": 3,
        "role": "Controller",
        "subclass": "Gymnast Style (Athletics)",
        "ancestry": "Human (Versatile)",
        "bg": "Acrobat / Wrestler",
        "keyAttr": "Dex",
        "attrs": {
          "Str": "+3",
          "Dex": "+4",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Dex, +Str) + Wrestler (+Str, +Con) + Class (+Dex) + 4 Free (+Dex, +Dex, +Str, +Con).",
        "hp": "44 HP",
        "hpNum": 44,
        "hpFormula": "8 Human + 3×(10 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Leather Armor: 10 +1 arm. +4 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "25 ft (+10 ft Panache + 5 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Dex +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+11",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +4 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Shortsword (Free Hand for Grapple/Trip!)",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Agile",
              "Finesse"
            ],
            "dmg": "1d6+3 piercing + 2 precision (Panache)"
          },
          {
            "name": "Confident Finisher [1]",
            "bonus": "+10 (+6 / +2)",
            "traits": [
              "Finisher"
            ],
            "dmg": "1d6+3 + 2d6 precision (only -4 Agile MAP after a Trip!)"
          }
        ],
        "skills": [
          {
            "name": "Athletics",
            "mod": "+10",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Gymnast (Bravado Athletics)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gymnast"
          },
          {
            "label": "Unbalancing Finisher",
            "url": "https://2e.aonprd.com/Search.aspx?q=Unbalancing+Finisher"
          },
          {
            "label": "Titan Wrestler",
            "url": "https://2e.aonprd.com/Search.aspx?q=Titan+Wrestler"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Shortsword (36 gp), Leather Armor, Climbing Kit, Minor Healing Potion.",
        "why": "The <strong>Level 3 Gymnast</strong> keeps one hand free to land <em>Trips</em> and <em>Grapples</em> (+11 Athletics, rising to <strong>+12</strong> with Panache!) that carry the <em>Bravado</em> trait, generating Panache right before his Agile <em>Confident Finisher</em>!",
        "turn": "<span class='pf-act'>[1]</span> <em>Trip</em> (+11, Bravado → target Prone + Panache!) → <span class='pf-act'>[1]</span> <em>Confident Finisher</em> (+6 Agile vs -2 AC, <code>1d6+3+2d6</code>) → <span class='pf-act'>[1]</span> <em>Stride</em> (40 ft).",
        "sources": [
          {
            "label": "Class: Swashbuckler",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=63"
          },
          {
            "label": "Subclass: Gymnast",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gymnast"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Don Rodrigo is a theatrical, mustachioed human luchador-acrobat in bright crimson sashes and reinforced leather, carrying a balanced shortsword yet far prouder of his booming grapples and sweeping leg-throws. Treating every dungeon hall like a championship ring, he flips over towering ogres, slams them flat onto the stone to spark Panache, and finishes them with a dramatic flourish.",
        "tactics": "Open with Athletics Trip or Grapple (+11 Expert with Titan Wrestler, working even on Large foes!) to simultaneously lock down the enemy AND trigger Gymnast Panache (Bravado)! Then drive your Agile Shortsword in with Confident Finisher (+10, 1d6+3 + 2d6 precision vs a Prone/Grabbed Off-Guard foe!)—keeping one hand completely free for maneuvers and holding Opportune Riposte [R].",
        "strengths": "Combines heavy Athletics Trip/Grapple control (+11 Expert!) with Swashbuckler mobility (30 ft) and 2d6 precision Finishers; 47 HP with Toughness.",
        "weaknesses": "Trip/Grapple carry the Attack trait—if you Trip first and then Finisher, your Finisher suffers MAP (-4 with Agile Shortsword), so weigh Tumble Through (no MAP!) vs Trip carefully!",
        "exploration": "Vault chasms and smash obstacles with Athletics (+11) and Acrobatics (+9), and scout cleanly with Expert Perception (+8).",
        "progression": "Add a Striking rune to your Shortsword at Level 4 and grab Derring-Do at Level 10 (roll ALL Athletics/Acrobatics checks TWICE while you have Panache—insane!)."
      }
    ]
  },
  {
    "classId": "thaumaturge",
    "className": "Thaumaturge",
    "source": "Dark Archive",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=22",
    "tradition": "Non-Magical",
    "classHp": 8,
    "builds": [
      {
        "id": "thaumaturge-1",
        "buildIdx": 1,
        "classId": "thaumaturge",
        "className": "Thaumaturge",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=22",
        "sourceBook": "Dark Archive",
        "tradition": "Non-Magical",
        "name": "Van Helsing the Esoteric",
        "level": 3,
        "role": "Defender",
        "subclass": "Amulet Implement",
        "ancestry": "Human (Versatile)",
        "bg": "Hunter",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+3",
          "Dex": "+1",
          "Con": "+1",
          "Int": "+0",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Human (+Cha, +Str) + Hunter (+Str, +Con) + Class (+Cha) + 4 Free (+Cha, +Cha, +Str, +Dex).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Human + 3×(8 Cl. + 1 Con) + 3 Tough.",
        "ac": "20",
        "acFormula": "Breastplate: 10 +4 arm. +1 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+8",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +1 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Longsword (1-Hand + Implement's Empowerment)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Versatile P"
            ],
            "dmg": "1d8+3 + 2 (Empowerment) + Exploited Weakness (min 3 = 1d8+8 per hit!)"
          },
          {
            "name": "Exploit Vulnerability [1] (Expert Esoteric Lore +11)",
            "bonus": "DC 19",
            "traits": [
              "Thaumaturge"
            ],
            "dmg": "Check +11: triggers enemy's highest weakness OR creates Personal Antithesis (Weakness 3)!"
          }
        ],
        "skills": [
          {
            "name": "Esoteric Lore",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Intimidation",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Nature",
            "mod": "+5",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Diverse Lore (Recall Knowledge on EVERYTHING at +11!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Diverse+Lore"
          },
          {
            "label": "Amulet's Abeyance [R] (Resistance 5!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Amulet%27s+Abeyance"
          },
          {
            "label": "Scroll Thaumaturgy",
            "url": "https://2e.aonprd.com/Search.aspx?q=Scroll+Thaumaturgy"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "+1 Longsword (36 gp), Sacred Amulet Implement, Breastplate (8 gp), 2 Rank 1 Scrolls (Heal, Bless).",
        "why": "At <strong>Level 3</strong>, <strong>Esoteric Lore</strong> automatically upgrades to <strong>Expert (+11)</strong>! With <em>Diverse Lore</em>, he identifies any monster in existence, deals <code>1d8+8+</code> per one-handed swing, and cuts damage by <strong>5</strong> to himself or an ally within 15 ft via <em>Amulet's Abeyance</em> <span class='pf-act'>[R]</span>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Exploit Vulnerability</em> (+11 → free Lore + Weakness 3+) → <span class='pf-act'>[1]</span> <em>Strike</em> (+9, <code>1d8+8+</code>) → <span class='pf-act'>[1]</span> <em>Demoralize</em> (+12).",
        "sources": [
          {
            "label": "Class: Thaumaturge",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=22"
          },
          {
            "label": "Subclass: Amulet Implement",
            "url": "https://2e.aonprd.com/Search.aspx?q=Amulet+Implement"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Van Helsing is a weathered, trench-coated monster hunter bristling with silver pins, cold iron nails, dried wolfsbane, and a battered bronze ward-amulet hanging over his chest. Cynical, encyclopedic, and grimly prepared for any nightmare crawling out of the dark, he mutters folkloric counter-charms mid-swing—forcing even unkillable fiends and ghosts to recoil from tailored banes while deflecting fatal blows away from his allies.",
        "tactics": "Open Round 1 with Exploit Vulnerability [1] (Expert Esoteric Lore +11!): trigger the monster's real weakness (cold iron, silver, holy, fire...) OR forge a Personal Antithesis (Weakness 3!) so EVERY +10 +1 Warhammer hit adds +5/+6 flat bonus damage via Implement's Empowerment! Hold your Reaction for Amulet's Abeyance [R] (cuts incoming damage to you or an ally within 15 ft by 5—just like a Champion!).",
        "strengths": "Ignores monster resistances effortlessly, deals massive flat damage (+5 to +6 extra per hit at Lv 3!), protects allies with Amulet's Abeyance [R], and identifies ANY creature with Esoteric Lore (+11).",
        "weaknesses": "Must keep one hand holding your Implement (limiting weapons to 1-handed) and Trained Reflex (+6) makes dodging fireballs tougher; switching targets costs [1] for Exploit Vulnerability.",
        "exploration": "Act as the party's supreme monster encyclopedia via Diverse Lore (Esoteric Lore +11 works on ALL Recall Knowledge!) and spot ambushes with Expert Perception (+8).",
        "progression": "Put a Striking rune on your Warhammer at Level 4, pick up Scroll Thaumaturgy (cast ANY scroll of ANY tradition!), and grab a 2nd Implement (Weapon or Regalia) at Level 5!"
      },
      {
        "id": "thaumaturge-2",
        "buildIdx": 2,
        "classId": "thaumaturge",
        "className": "Thaumaturge",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=22",
        "sourceBook": "Dark Archive",
        "tradition": "Non-Magical",
        "name": "Mireille Twin-Glass",
        "level": 3,
        "role": "Striker",
        "subclass": "Mirror Implement",
        "ancestry": "Elf (Ancient)",
        "bg": "Charlatan / Entertainer",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+1",
          "Wis": "+0",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Cha, -Con) + Charlatan (+Cha, +Dex) + Class (+Cha) + 4 Free (+Cha, +Dex, +Con, +Con).",
        "hp": "33 HP",
        "hpNum": 33,
        "hpFormula": "6 Elf + 3×(8 Cl. + 1 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+7",
        "percRank": "E",
        "percFormula": "Wis +0 + E +7",
        "speed": "30 ft (35 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+8",
            "rank": "E"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + E +7), Ref (Dex +3 + E +7), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "+1 Rapier (Main Hand + Empowerment)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Finesse",
              "Deadly d8"
            ],
            "dmg": "1d6 + 2 (Empowerment) + Weakness 3+ = 1d6+5 minimum!"
          },
          {
            "name": "Mirror's Reflection [1] (Teleport & Solo Flanking!)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Illusion",
              "Teleportation"
            ],
            "dmg": "Creates a real duplicate within 15 ft: Mireille flanks enemies all by herself!"
          }
        ],
        "skills": [
          {
            "name": "Esoteric Lore",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Deception",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Acrobatics",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Mirror's Reflection [1]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mirror%27s+Reflection"
          },
          {
            "label": "Talisman Esoterica",
            "url": "https://2e.aonprd.com/Search.aspx?q=Talisman+Esoterica"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "+1 Rapier, Silver Mirror, 2 free daily Talismans (<em>Talisman Esoterica</em>), Studded Leather.",
        "why": "The <strong>Level 3 Mirror Implement</strong> bends battlefield positioning: for <span class='pf-act'>[1]</span>, Mireille exists simultaneously in front of and behind her target (<strong>solo flanking</strong> = -2 AC!), and simply chooses to remain in the unharmed spot if the foe swings at one copy.",
        "turn": "<span class='pf-act'>[1]</span> <em>Exploit Vulnerability</em> (+11) → <span class='pf-act'>[1]</span> <em>Mirror's Reflection</em> (appears behind foe → self-flanking!) → <span class='pf-act'>[1]</span> <em>Strike</em> (+9 vs -2 AC, <code>1d6+5+</code>).",
        "sources": [
          {
            "label": "Class: Thaumaturge",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=22"
          },
          {
            "label": "Subclass: Mirror Implement",
            "url": "https://2e.aonprd.com/Search.aspx?q=Mirror+Implement"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Mireille is an enigmatic, silver-masked Ancient Elf charlatan draped in shimmering mirrored silk, holding a filigree hand-mirror in one hand and a razor-thin flick-blade whip in the other. Playful and impossible to pin down, she fractures space into twin reflections of herself—standing on both sides of an enemy at once to flank solo before stepping cleanly into whichever reflection is safest.",
        "tactics": "Mark your target with Exploit Vulnerability [1] (Esoteric Lore +11!), then spend [1] on Mirror's Reflection to project a real spatial duplicate of yourself within 15 ft—allowing you to FLANK AN ENEMY WITH YOURSELF (rendering them Off-Guard -2 AC!) from 10-ft reach with your +1 Whip! Strike with full Implement's Empowerment flat bonus damage, and when your reflection takes a hit, you simply stay in the other body!",
        "strengths": "Instant self-flanking anywhere within 15 ft, effortless 15-ft teleport/escape via Mirror's Reflection, 10-ft Whip reach + Trip, 30-ft Speed, and huge Deception/Esoteric Lore (+11).",
        "weaknesses": "Low HP (33) and Trained Reflex (+8) mean she must exploit her mirror clone carefully to stay out of full melee bursts; Whip's d4 base die leans heavily on flat bonus damage.",
        "exploration": "Use Mirror's Reflection to peek safely through barred grates, cross gaps, and scout ahead while handling Deception (+9) and Esoteric Lore (+11).",
        "progression": "Add a Striking rune at Level 4 (and consider a 1-handed Reach/Finesse weapon or Asp Coil!) and grab Weapon Implement at Level 5 for 10-ft Implement's Interruption [R]!"
      },
      {
        "id": "thaumaturge-3",
        "buildIdx": 3,
        "classId": "thaumaturge",
        "className": "Thaumaturge",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=22",
        "sourceBook": "Dark Archive",
        "tradition": "Non-Magical",
        "name": "Alastor Gold-Chalice",
        "level": 3,
        "role": "Support",
        "subclass": "Chalice Implement",
        "ancestry": "Gnome (Fey-Touched)",
        "bg": "Noble",
        "keyAttr": "Cha",
        "attrs": {
          "Str": "-1",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+0",
          "Wis": "+1",
          "Cha": "+4"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Dex, -Str) + Noble (+Cha, +Dex) + Class (+Cha) + 4 Free (+Cha, +Dex, +Con, +Wis).",
        "hp": "38 HP",
        "hpNum": 38,
        "hpFormula": "8 Gnome + 3×(8 Cl. + 2 Con)",
        "ac": "20",
        "acFormula": "Studded Leather: 10 +2 arm. +3 Dex +5 T",
        "perc": "+8",
        "percRank": "E",
        "percFormula": "Wis +1 + E +7 (Init +10 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Cha +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+9",
            "rank": "E"
          },
          "Ref": {
            "val": "+10",
            "rank": "E"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + E +7), Ref (Dex +3 + E +7), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "+1 Whip (10-ft Reach + Empowerment)",
            "bonus": "+9 (+4 / -1)",
            "traits": [
              "Reach 10 ft",
              "Finesse",
              "Trip"
            ],
            "dmg": "1d4-1 + 2 (Empowerment) + Weakness 3+ = 1d4+4 at 10-ft reach!"
          },
          {
            "name": "Drink from the Chalice [1] (Infinite Healing!)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Healing"
            ],
            "dmg": "Sip: 3 temp HP (every turn!) OR Drain: heals 9 HP (once per 10 min per ally)!"
          }
        ],
        "skills": [
          {
            "name": "Esoteric Lore",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Drink from the Chalice",
            "url": "https://2e.aonprd.com/Search.aspx?q=Chalice+Implement"
          },
          {
            "label": "Scroll Thaumaturgy",
            "url": "https://2e.aonprd.com/Search.aspx?q=Scroll+Thaumaturgy"
          },
          {
            "label": "Bon Mot",
            "url": "https://2e.aonprd.com/Search.aspx?q=Bon+Mot"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "+1 Whip (36 gp), Sacred Chalice Implement, Studded Leather, 2 Rank 1 Scrolls (Heal, Soothe).",
        "why": "The <strong>Level 3 Chalice</strong> acts as an endless out-of-combat fountain (9 HP every 10 minutes per ally, no check!) and a repeatable 3 temp HP shield in combat, while <em>Scroll Thaumaturgy</em> lets him cast scrolls from all four magical traditions.",
        "turn": "<span class='pf-act'>[1]</span> <em>Exploit Vulnerability</em> (+11) → <span class='pf-act'>[1]</span> <em>Strike</em> with whip at 10 ft (+9) → <span class='pf-act'>[1]</span> <em>Drink from the Chalice</em> (heals adjacent ally 9 HP).",
        "sources": [
          {
            "label": "Class: Thaumaturge",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=22"
          },
          {
            "label": "Subclass: Chalice Implement",
            "url": "https://2e.aonprd.com/Search.aspx?q=Chalice+Implement"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Alastor is a flamboyant, jewel-ringed Fey-Touched gnome aristocrat who strides into filthy crypts carrying an ornate golden chalice that brims spontaneously with glowing crimson nectar. Gracious, theatrical, and deeply versed in esoteric etiquette, he toasts his companions' health mid-combat—restoring their vitality with a quick sip before impaling cursed beasts with a silver-inlaid rapier.",
        "tactics": "Trigger Exploit Vulnerability [1] (Esoteric Lore +11!) to stack Weakness 3 + Implement's Empowerment onto your +1 Rapier (+9, Deadly d8!). Every round, offer a Sip from your Chalice [1] (grants temporary HP to yourself or an adjacent ally!)—and once every 10 minutes, Drain the Chalice [1] to heal a massive 9+ HP mid-combat without touching a single spell slot! Pair with Bon Mot or Diplomacy (+9).",
        "strengths": "Infinite 10-minute combat healing & temp HP engine without magic, huge flat damage via Exploit Vulnerability, 38 HP, and elite face skills (Diplomacy/Intimidation +9).",
        "weaknesses": "Chalice healing requires being adjacent to the wounded ally (watch positioning with 25-ft Speed); Dex +3 means +9 to hit instead of +10.",
        "exploration": "Keep the entire party topped off with Chalice Drains every 10 minutes, lead noble parleys (Diplomacy +9), and solve monster mysteries with Diverse Lore (+11).",
        "progression": "Add a Striking Rapier at Level 4, Scroll Thaumaturgy (cast any healing/buff scroll!), and take Regalia Implement at Level 5 (+1/+2 status damage aura for the whole party!)."
      }
    ]
  },
  {
    "classId": "witch",
    "className": "Witch",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=38",
    "tradition": "Variable",
    "classHp": 6,
    "builds": [
      {
        "id": "witch-1",
        "buildIdx": 1,
        "classId": "witch",
        "className": "Witch",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=38",
        "sourceBook": "Player Core 1",
        "tradition": "Variable",
        "name": "Morwenna the Resentful",
        "level": 3,
        "role": "Controller",
        "subclass": "Patron: The Resentment (Occult)",
        "ancestry": "Human (Versatile)",
        "bg": "Hermit",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Int, +Dex) + Hermit (+Int, +Con) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "32 HP",
        "hpNum": 32,
        "hpFormula": "8 Human + 3×(6 Cl. + 2 Con)",
        "ac": "18",
        "acFormula": "Explorer's Clothing (+1 Mystic Armor): 10 +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft (30 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Evil Eye [1] (Hex Cantrip)",
            "bonus": "DC 19",
            "traits": [
              "Hex",
              "Occult",
              "1 Action"
            ],
            "dmg": "Will DC 19: Sickened 1 + Familiar EXTENDS an existing debuff by 1 round with NO SAVE!"
          },
          {
            "name": "Laughing Fit / Soothe (Rank 2, Occult)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Occult"
            ],
            "dmg": "Strips boss Reactions (Will DC 19) or heals 2d10+8 HP"
          }
        ],
        "skills": [
          {
            "name": "Occultism",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+5",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Ongoing Misery (Remaster Familiar)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Ongoing+Misery"
          },
          {
            "label": "Cackle [F] (Free Sustain!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cackle"
          },
          {
            "label": "Basic Lesson (Lesson of Life)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Basic+Lesson"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Raven Familiar (returns free next morning if slain!), Prepared Occult Spells Ranks 1–2 (Laughing Fit, Fear, Soothe, Mist).",
        "why": "At <strong>Level 3</strong>, <strong>The Resentment Witch</strong> is every boss's nightmare: she lands <em>Fear</em> or <em>Laughing Fit</em> (Rank 2), then casts or Sustains her 1-action Hex (free via <em>Cackle</em> <span class='pf-act'>[F]</span>) so her Familiar triggers <em>Ongoing Misery</em> to extend the debuff with <strong>no saving throw</strong>!",
        "turn": "<span class='pf-act'>[2]</span> <em>Fear</em> or <em>Laughing Fit</em> (DC 19) → <span class='pf-act'>[1]</span> <em>Evil Eye</em> (Familiar extends the boss's debuff by 1 extra round with no save!).",
        "sources": [
          {
            "label": "Class: Witch",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=38"
          },
          {
            "label": "Subclass: The Resentment",
            "url": "https://2e.aonprd.com/Search.aspx?q=The+Resentment"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Morwenna is a sharp-tongued, raven-cloaked human hermit whose bitter, gleaming-eyed crow familiar perches on her shoulder muttering ominous predictions. Bound to a shadowy Patron of grudges and spite, she never lets an enemy catch their breath—locking bosses in endless spirals of fear, sickness, and clumsiness while her familiar extends every curse round after round.",
        "tactics": "Drop a crippling Occult debuff first—Fear, Slow (later), Laughing Fit, or Enfeeble—then cast or Sustain your 1-action Hex cantrip (Evil Eye: Frightened 1 / Sickened 1!) EVERY round! Under The Resentment Patron (Remaster), every time you cast or sustain a Hex, your Familiar automatically EXTENDS an existing negative condition on a foe within 15 ft by +1 full round—effectively locking bosses in permanent Slowed, Stunned, or Frightened!",
        "strengths": "PF2e's nastiest debuff-extension engine (The Resentment!), full prepared Occult control (Laughing Fit, Soothe, Fear), and Expert Occultism (+11) + Arcana (+9).",
        "weaknesses": "Fragile (32 HP, AC 18 unarmored, Trained Fortitude +7), and your Familiar must stay within 15 ft of the boss to trigger Ongoing Misery (keep it protected via cover or defensive familiar abilities!).",
        "exploration": "Use Detect Magic and Investigate (Occultism +11, Arcana +9, Society +9), scout safely with your respawning Familiar, and Refocus after fights.",
        "progression": "Take Cackle (Lv 1/2: free-action Sustain Hex!), Familiar Mascot / Independent, and a Wand of Mystic Armor at Lv 3–4."
      },
      {
        "id": "witch-2",
        "buildIdx": 2,
        "classId": "witch",
        "className": "Witch",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=38",
        "sourceBook": "Player Core 1",
        "tradition": "Variable",
        "name": "Elspeth Hearth-Flame",
        "level": 3,
        "role": "Support",
        "subclass": "Patron: Faith's Flamekeeper (Divine)",
        "ancestry": "Gnome (Fey-Touched)",
        "bg": "Acolyte",
        "keyAttr": "Int",
        "attrs": {
          "Str": "-1",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+1",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Int, -Str) + Acolyte (+Int, +Wis) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Gnome + 3×(6 Cl. + 2 Con) + 3 Tough.",
        "ac": "17",
        "acFormula": "Explorer's Clothing: 10 +2 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Stoke the Heart [1] (Hex Cantrip)",
            "bonus": "Spell +9",
            "traits": [
              "Hex",
              "Divine"
            ],
            "dmg": "+2 status damage to an ally + Familiar grants 5 FREE temp HP to an ally within 15 ft!"
          },
          {
            "name": "Rank 2 Heal / Bless (Divine)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Divine"
            ],
            "dmg": "Rank 2 Heal (2d8+16 HP) or Bless (+1 status attack aura)"
          }
        ],
        "skills": [
          {
            "name": "Crafting",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Religion",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Medicine",
            "mod": "+6",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Cauldron (Free Daily Potion!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cauldron"
          },
          {
            "label": "Cackle [F]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cackle"
          },
          {
            "label": "Basic Lesson (Life Boost: 4 HP/turn)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Basic+Lesson"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "Ember Fox Familiar (hands out <code>2 + 3 = 5 temp HP</code> every turn!), 1 free daily Potion via <em>Cauldron</em>.",
        "why": "<strong>Level 3 Faith's Flamekeeper</strong> pumps out <strong>5 free temporary HP every single round</strong> via her Familiar (absorbing 20+ damage over a 4-round fight!), while boosting the Fighter's damage and preparing Rank 2 <em>Heal</em>.",
        "turn": "<span class='pf-act'>[1]</span> <em>Stoke the Heart</em> on the Barbarian (+2 dmg + 5 temp HP from Familiar) → <span class='pf-act'>[2]</span> Rank 2 <em>Heal</em> or <em>Divine Lance</em> (<code>3d4</code>).",
        "sources": [
          {
            "label": "Class: Witch",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=38"
          },
          {
            "label": "Subclass: Faith's Flamekeeper",
            "url": "https://2e.aonprd.com/Search.aspx?q=Faith%27s+Flamekeeper"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Elspeth is a rosy-cheeked Fey-Touched gnome hearth-keeper dressed in warm copper wool, accompanied by a tiny ember-furred fox familiar whose tail glows like a cozy fireplace. Serving a benevolent Patron of shelter and enduring flame, she keeps her companions warm, inspired, and shielded from harm—turning fierce dungeon battles into bright bastions of hope.",
        "tactics": "Open Turn 1 by casting Stoke the Heart [1] (Hex cantrip granting an ally +2 status to damage rolls!)—which immediately triggers Faith's Flamekeeper's Patron ability so your Familiar radiates temporary HP (2 + spell rank) to an ally within 15 ft! Pair that 1-action Sustain loop with 2-action Divine support spells (Rank 2 Heal, Bless, Fear, Cleanse Affliction).",
        "strengths": "Steady zero-slot temporary HP + status damage buffs every single turn, full prepared Divine healing/support, 38 HP (Toughness), and high Medicine/Religion/Nature (+7 to +9).",
        "weaknesses": "Unarmored AC (18) and Trained Fortitude (+7) require staying safely behind the frontline; Divine list offers fewer Reflex AoEs than Arcane/Primal.",
        "exploration": "Assist out-of-combat recovery with Medicine (+7), inspect sacred runes via Religion (+9), and use your glowing fox familiar as a scout and lantern.",
        "progression": "Grab Cackle (free Sustain!) and a Staff of Healing at Level 4 to multiply daily Heal capacity, plus Wand of Mystic Armor."
      },
      {
        "id": "witch-3",
        "buildIdx": 3,
        "classId": "witch",
        "className": "Witch",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=38",
        "sourceBook": "Player Core 1",
        "tradition": "Variable",
        "name": "Yaga Silent-Snow",
        "level": 3,
        "role": "Controller",
        "subclass": "Patron: Silence in Snow (Primal)",
        "ancestry": "Elf (Arctic)",
        "bg": "Hermit",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+1",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Hermit (+Int, +Con) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "27 HP",
        "hpNum": 27,
        "hpFormula": "6 Elf + 3×(6 Cl. + 1 Con)",
        "ac": "18",
        "acFormula": "Explorer's Clothing: 10 +3 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5 (Init +8 w/ Incr. Init.)",
        "speed": "30 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +3 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Clinging Ice [1] (Rank 2 Hex)",
            "bonus": "DC 19",
            "traits": [
              "Hex",
              "Cold"
            ],
            "dmg": "2d4 cold (Reflex DC 19) + -5 ft Speed + Familiar creates an icy square (difficult terrain)!"
          },
          {
            "name": "Electric Arc / Floating Flame / Mist (Rank 2)",
            "bonus": "Spell +9",
            "traits": [
              "Primal"
            ],
            "dmg": "3d4 electricity (2 targets) or 4d6 cold (Rank 2 Snowball / Frost area)"
          }
        ],
        "skills": [
          {
            "name": "Nature",
            "mod": "+8",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Arcana",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+8",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Cauldron",
            "url": "https://2e.aonprd.com/Search.aspx?q=Cauldron"
          },
          {
            "label": "Reach Spell",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reach+Spell"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Snow Owl Familiar, Prepared Primal Spells Ranks 1–2 (Heal, Entangling Flora, Mist, Floating Flame).",
        "why": "<strong>Level 3 Silence in Snow</strong> locks down enemy movement: her 1-action Hex chills and slows a foe while her Familiar freezes the ground into <strong>difficult terrain</strong> directly beneath them (preventing enemies from taking a <em>Step</em>!).",
        "turn": "<span class='pf-act'>[1]</span> <em>Clinging Ice</em> (<code>2d4</code> cold + icy difficult terrain) → <span class='pf-act'>[2]</span> <em>Electric Arc</em> (<code>3d4</code>) or <em>Entangling Flora</em>.",
        "sources": [
          {
            "label": "Class: Witch",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=38"
          },
          {
            "label": "Subclass: Silence in Snow",
            "url": "https://2e.aonprd.com/Search.aspx?q=Silence+in+Snow"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Yaga is a pale, frost-browed Arctic elf recluse wrapped in snow-white furs and carved bone talismans, trailed by a silent snowy owl familiar whose wingbeats drop the room's temperature ten degrees. Patient and unsentimental as winter itself, she freezes the stone beneath charging brutes into treacherous ice sheets while pelting them with howling primal blizzards.",
        "tactics": "Weave Clinging Ice [1] (Hex cantrip: cold damage + -5/-10 ft Speed penalty!) EVERY round so your Silence in Snow Patron ability freezes a 5-ft burst around your owl Familiar into icy difficult terrain—forcing melee monsters to burn extra actions just trying to reach your party! Layer Rank 2 Primal spells (Electric Arc 3d4, Floating Flame, Mist, or Heal) on top with your remaining 2 actions.",
        "strengths": "Relentless movement denial (Speed penalty + free icy difficult terrain every turn!), versatile Primal blasting + healing, 30-ft Elven Speed, and Expert Nature (+11).",
        "weaknesses": "Very low HP (30) and unarmored AC (18); cold-immune foes resist Clinging Ice's damage (though the Patron icy terrain still triggers cleanly!).",
        "exploration": "Scout silently overhead with your flying owl familiar, handle Nature (+11) and Survival (+7), and cast Detect Magic while marching.",
        "progression": "Take Cackle (Lv 1/2), Reach Spell, and a Wand of Mystic Armor + Staff of Water/Fire at Lv 3–4."
      }
    ]
  },
  {
    "classId": "wizard",
    "className": "Wizard",
    "source": "Player Core 1",
    "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=39",
    "tradition": "Arcane",
    "classHp": 6,
    "builds": [
      {
        "id": "wizard-1",
        "buildIdx": 1,
        "classId": "wizard",
        "className": "Wizard",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=39",
        "sourceBook": "Player Core 1",
        "tradition": "Arcane",
        "name": "Lyra Leaf-Song",
        "level": 3,
        "role": "Controller",
        "subclass": "School of Battle Magic + Spell Blending Thesis",
        "ancestry": "Elf (Whisper)",
        "bg": "Scholar",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+2",
          "Con": "+1",
          "Int": "+4",
          "Wis": "+2",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Elf (+Dex, +Int, +Wis, -Con) + Scholar (+Int, +Wis) + Class (+Int) + 4 Free (+Int, +Dex, +Con, +Con).",
        "hp": "27 HP",
        "hpNum": 27,
        "hpFormula": "6 Elf + 3×(6 Cl. + 1 Con)",
        "ac": "17",
        "acFormula": "Explorer's Clothing (+1 Mystic Armor = AC 18): 10 +2 Dex +5 T",
        "perc": "+7",
        "percRank": "T",
        "percFormula": "Wis +2 + T +5",
        "speed": "30 ft (35 ft Fleet)",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+6",
            "rank": "T"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+9",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +1 + T +5), Ref (Dex +2 + T +5), Will (Wis +2 + E +7)",
        "attacks": [
          {
            "name": "Force Bolt [1] (Rank 2 School Focus Spell)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Focus",
              "Force",
              "Auto-Hit!"
            ],
            "dmg": "2d4+2 guaranteed force damage with NO attack roll and NO saving throw!"
          },
          {
            "name": "Floating Flame / Laughing Fit (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Arcane"
            ],
            "dmg": "3d6 sustainable fire (Reflex DC 19) or strips a boss's Reactions (Will DC 19)"
          }
        ],
        "skills": [
          {
            "name": "Arcana",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Academia Lore",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Stealth",
            "mod": "+7",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Reach Spell (Spellshape)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Reach+Spell"
          },
          {
            "label": "Drain Bonded Item [F]",
            "url": "https://2e.aonprd.com/Search.aspx?q=Drain+Bonded+Item"
          },
          {
            "label": "Fleet (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Fleet"
          }
        ],
        "gear": "Spellbook, Explorer's Clothing, Scroll of Mystic Armor (Rank 1, 4 gp), 3+1 Rank 1 & 2+1 Rank 2 Arcane slots (Battle Magic curriculum + Spell Blending).",
        "why": "The Remaster <strong>School of Battle Magic</strong> grants <em>Force Bolt</em> (<code>2d4+2</code> guaranteed force damage for 1 action!), while the <strong>Spell Blending Thesis</strong> merges two Rank 1 slots into an extra <strong>4th Rank 2 slot</strong> right at Level 3!",
        "turn": "<span class='pf-act'>[2]</span> <em>Laughing Fit</em> (DC 19 on the boss) → <span class='pf-act'>[1]</span> <em>Force Bolt</em> (<code>2d4+2</code> automatic force damage!).",
        "sources": [
          {
            "label": "Class: Wizard",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=39"
          },
          {
            "label": "Subclass: School of Battle Magic",
            "url": "https://2e.aonprd.com/Search.aspx?q=School+of+Battle+Magic"
          },
          {
            "label": "Ancestry: Elf",
            "url": "https://2e.aonprd.com/Search.aspx?q=Elf"
          }
        ],
        "bio": "Lyra is a razor-sharp Whisper elf battle-scholar wearing tailored midnight robes embroidered with metallic spell-diagrams and clutching a silver-tipped bonded wand. Pragmatic and intensely analytical, she treats every skirmish like a grandmaster's chessboard—identifying enemy weak saves in a single glance before neutralizing deadly bosses with Laughing Fit and sweeping minions away in blended Arcane fire.",
        "tactics": "Open with Recall Knowledge [1] (Expert Arcana +11!) to learn the enemy's weakest save, then punish it with Rank 2 Laughing Fit (strips Boss Reactions even on a Success!), Floating Flame (3d6 fire), or guaranteed Force Barrage! With the Spell Blending Thesis, trade surplus low-rank slots for EXTRA top-rank slots, and hold Drain Bonded Item [F] to recast your best spell mid-fight!",
        "strengths": "Broadest spell repertoire in PF2e (hits AC, Fort, Ref, and Will cleanly!), extra top-rank slots via Spell Blending, 35-ft Speed (Fleet), and huge +11 Arcana / +9 Occultism & Society.",
        "weaknesses": "Classic glass cannon (27–30 HP, AC 17–18 with Mystic Armor, Trained Fortitude +6); relies heavily on smart positioning, Shield cantrip, and allies keeping melee foes off her.",
        "exploration": "Declare Detect Magic or Investigate (Arcana +11) constantly, transcribe enemy spellbooks with Learn a Spell during downtime, and Refocus Force Bolt every 10 minutes.",
        "progression": "Grab a Staff of Fire or Nexus Staff at Level 4, Wands of Mystic Armor & Tailwind, and prepare Fireball / Slow / Haste at Level 5!"
      },
      {
        "id": "wizard-2",
        "buildIdx": 2,
        "classId": "wizard",
        "className": "Wizard",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=39",
        "sourceBook": "Player Core 1",
        "tradition": "Arcane",
        "name": "Aldous the Prepared",
        "level": 3,
        "role": "Controller",
        "subclass": "School of Civic Wizardry + Spell Substitution Thesis",
        "ancestry": "Human (Versatile)",
        "bg": "Artisan / Architect",
        "keyAttr": "Int",
        "attrs": {
          "Str": "+0",
          "Dex": "+3",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+0",
          "Cha": "+0"
        },
        "attrNote": "9 boosts: Human (+Int, +Dex) + Artisan (+Int, +Con) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "35 HP",
        "hpNum": 35,
        "hpFormula": "8 Human + 3×(6 Cl. + 2 Con) + 3 Tough.",
        "ac": "18",
        "acFormula": "Explorer's Clothing (+1 Mystic Armor = AC 19): 10 +3 Dex +5 T",
        "perc": "+5",
        "percRank": "T",
        "percFormula": "Wis +0 + T +5",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+8",
            "rank": "T"
          },
          "Will": {
            "val": "+7",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +3 + T +5), Will (Wis +0 + E +7)",
        "attacks": [
          {
            "name": "Grease / Web / Mist (Rank 1–2 Battlefield Control)",
            "bonus": "DC 19",
            "traits": [
              "Arcane"
            ],
            "dmg": "Terrain control (DC 19): immobilizes, trips, or blinds enemy lines!"
          },
          {
            "name": "Electric Arc / Telekinetic Projectile (Rank 2)",
            "bonus": "DC 19",
            "traits": [
              "Arcane"
            ],
            "dmg": "3d4 electricity (2 targets, DC 19) or 3d6 (+9)"
          }
        ],
        "skills": [
          {
            "name": "Arcana",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Crafting",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Spell Substitution (10-min Swap!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Spell+Substitution"
          },
          {
            "label": "Counterspell",
            "url": "https://2e.aonprd.com/Search.aspx?q=Counterspell"
          },
          {
            "label": "Toughness (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Toughness"
          }
        ],
        "gear": "18-spell utility & control Spellbook (Dispel Magic, Invisibility, Web, Grease, Translate, See the Unseen).",
        "why": "The <strong>Spell Substitution Thesis</strong> removes the prepared caster's biggest headache: by spending <strong>10 minutes</strong> out of combat (while allies Treat Wounds and Refocus), Aldous swaps any prepared spell for another spell from his spellbook!",
        "turn": "<span class='pf-act'>[2]</span> Rank 2 <em>Web</em> (10-ft burst difficult terrain that immobilizes foes, Athletics/Reflex DC 19) → <span class='pf-act'>[1]</span> <em>Shield</em> (+1 AC).",
        "sources": [
          {
            "label": "Class: Wizard",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=39"
          },
          {
            "label": "Subclass: School of Civic Wizardry",
            "url": "https://2e.aonprd.com/Search.aspx?q=School+of+Civic+Wizardry"
          },
          {
            "label": "Ancestry: Human",
            "url": "https://2e.aonprd.com/Search.aspx?q=Human"
          }
        ],
        "bio": "Aldous is a meticulous, spectacles-wearing human architect-mage carrying drafting compasses, chalk, and a brass-bound grimoire packed with structural geometry and utility incantations. Never caught off guard by a locked vault, collapsed bridge, or elemental puzzle, he can literally sit down for ten minutes mid-dungeon via Spell Substitution to rewrite his prepared spells for the exact obstacle ahead.",
        "tactics": "In combat, reshape the room to favor your team: drop Grease or Mist to split ranged attackers, cast Laughing Fit or Fear on heavy hitters, and sustain Floating Flame or Electric Arc (3d4) while conserving slots. Between fights, exploit Spell Substitution (swap ANY prepared spell in just 10 minutes!) so you always carry the exact niche silver bullet (Dispel Magic, Knock, Water Breathing, Fly) when needed!",
        "strengths": "Unmatched problem-solving flexibility via Spell Substitution (zero wasted niche preparations!), strong Crafting (+9) & Society (+9), and solid 35 HP with Toughness.",
        "weaknesses": "Slightly fewer top-rank blast slots than a Spell Blending Wizard; unarmored AC (18) and Trained Fortitude (+7) require careful cover usage.",
        "exploration": "Use Investigate (Arcana +11, Crafting +9) to analyze dungeon architecture and hazards, and take 10-minute Spell Substitution breaks whenever the party hits an obstacle.",
        "progression": "Expand your spellbook aggressively with utility scrolls (Knock, Resist Energy, Dispel Magic, Gust of Wind) and grab a Staff of Conjuration/Abjuration."
      },
      {
        "id": "wizard-3",
        "buildIdx": 3,
        "classId": "wizard",
        "className": "Wizard",
        "classUrl": "https://2e.aonprd.com/Classes.aspx?ID=39",
        "sourceBook": "Player Core 1",
        "tradition": "Arcane",
        "name": "Vaelen the Unified",
        "level": 3,
        "role": "Controller",
        "subclass": "School of Unified Magical Theory + Staff Nexus Thesis",
        "ancestry": "Gnome (Wellspring)",
        "bg": "Scholar / Dean",
        "keyAttr": "Int",
        "attrs": {
          "Str": "-1",
          "Dex": "+2",
          "Con": "+2",
          "Int": "+4",
          "Wis": "+1",
          "Cha": "+1"
        },
        "attrNote": "9 boosts: Gnome (+Con, +Cha, +Int, -Str) + Scholar (+Int, +Wis) + Class (+Int) + 4 Free (+Int, +Dex, +Dex, +Con).",
        "hp": "32 HP",
        "hpNum": 32,
        "hpFormula": "8 Gnome + 3×(6 Cl. + 2 Con)",
        "ac": "17",
        "acFormula": "Explorer's Clothing (+1 Mystic Armor = AC 18): 10 +2 Dex +5 T",
        "perc": "+6",
        "percRank": "T",
        "percFormula": "Wis +1 + T +5 (Init +8 w/ Incr. Init.)",
        "speed": "25 ft",
        "dc": "DC 19",
        "dcFormula": "10 + Int +4 + T +5",
        "saves": {
          "Fort": {
            "val": "+7",
            "rank": "T"
          },
          "Ref": {
            "val": "+7",
            "rank": "T"
          },
          "Will": {
            "val": "+8",
            "rank": "E"
          }
        },
        "savesNote": "Fort (Con +2 + T +5), Ref (Dex +2 + T +5), Will (Wis +1 + E +7)",
        "attacks": [
          {
            "name": "Force Barrage (Rank 1–2, Auto-Hit)",
            "bonus": "Guaranteed / Support",
            "traits": [
              "Arcane",
              "Force"
            ],
            "dmg": "Force Barrage [3]: 3d4+3 guaranteed force damage with NO roll!"
          },
          {
            "name": "Hand of the Apprentice (School Focus Spell)",
            "bonus": "Spell +9",
            "traits": [
              "Focus",
              "Arcane"
            ],
            "dmg": "Hurls a melee weapon up to 500 ft using your Intelligence spell attack (+9)!"
          }
        ],
        "skills": [
          {
            "name": "Arcana",
            "mod": "+11",
            "rank": "E",
            "item": 0
          },
          {
            "name": "Occultism",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Society",
            "mod": "+9",
            "rank": "T",
            "item": 0
          },
          {
            "name": "Diplomacy",
            "mod": "+6",
            "rank": "T",
            "item": 0
          }
        ],
        "feats": [
          {
            "label": "Drain Bonded Item (1× per Spell Rank = 2×/day!)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Drain+Bonded+Item"
          },
          {
            "label": "Widen Spell (Spellshape)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Widen+Spell"
          },
          {
            "label": "Incredible Initiative (Lv 3)",
            "url": "https://2e.aonprd.com/Search.aspx?q=Incredible+Initiative"
          }
        ],
        "gear": "Makeshift Staff (Staff Nexus Thesis), Spellbook, Explorer's Clothing, 3 Rank 1 + 2 Rank 2 Arcane slots + Drain Bonded Item 1× per rank.",
        "why": "The <strong>Level 3 School of Unified Magical Theory</strong> (formerly Universalist) lets Vaelen use <strong><em>Drain Bonded Item</em> once per spell rank</strong> (recasting 1 Rank 1 AND 1 Rank 2 spell free every day!) plus grants a bonus Level 1 Wizard class feat.",
        "turn": "<span class='pf-act'>[1]</span> <em>Widen Spell</em> → <span class='pf-act'>[2]</span> widened <em>Mist</em> or <em>Breathe Fire</em> → next turn: <span class='pf-act'>[F]</span> <em>Drain Bonded Item</em> to fire the same spell again!",
        "sources": [
          {
            "label": "Class: Wizard",
            "url": "https://2e.aonprd.com/Classes.aspx?ID=39"
          },
          {
            "label": "Subclass: School of Unified Magical Theory",
            "url": "https://2e.aonprd.com/Search.aspx?q=School+of+Unified+Magical+Theory"
          },
          {
            "label": "Ancestry: Gnome",
            "url": "https://2e.aonprd.com/Search.aspx?q=Gnome"
          }
        ],
        "bio": "Vaelen is a silver-tufted Wellspring gnome dean and eclectic polymath hauling a rune-heavy gnarled staff overflowing with bound spell charges. Refusing to limit himself to any single arcane school, he studies every branch of magic equally—charging his custom Staff Nexus weapon each morning with massive extra spell energy while keeping Drain Bonded Item ready for emergencies across every spell rank.",
        "tactics": "Fuel your Staff Nexus custom staff each morning by sacrificing a low-rank slot for huge extra charges—giving you deep daily endurance for spamming Force Barrage, Fear, and Shield without running dry! Mix versatile Arcane control (Laughing Fit, Mist, Grease) with Rank 2 cantrips (Electric Arc 3d4), and use Unified Magical Theory's Drain Bonded Item [F] to double-cast your highest-impact Rank 2 spell!",
        "strengths": "Massive daily spell stamina via Staff Nexus charges + multi-rank Drain Bonded Item (once per spell rank!), bonus Level 1 Wizard feat, and deep +11 Arcana / +9 Occultism & Society.",
        "weaknesses": "Low HP (32) and unarmored AC (18) demand backline positioning and defensive reactions; Staff Nexus truly skyrockets once you acquire higher-tier staves at Lv 4–8.",
        "exploration": "Lead arcane research with Investigate (Arcana +11, Occultism +9, Society +9), identify every magic item you loot, and manage your staff's spell charges across long dungeon delves.",
        "progression": "Upgrade your Staff Nexus into a true magical Staff at Level 4 (e.g., Staff of Fire, Enchantment, or Divination) while keeping your custom 1st-rank + cantrip spells baked in!"
      }
    ]
  }
];
