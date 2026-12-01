Tue Dec 1, 2026, 9:59 AM PST. Measured on v13.80.2 (707ed32), shipped as v13.81.0.

# Soldier re-measured and re-tuned (v13.81.0)

David, Mon Nov 30, 2026, 10:58 PM PST: "feel free to continue to tweak the balance until it feels right and ship it once it does. come back to me with a full report when completed." His target for Soldier (Nov 6): the bot wins about 90% first try (85 to 97%), most fights carry a small chance of a squad wipe, and each book's first fight and the "survive N rounds" fights stay near 100%.

**Why.** Soldier had not been measured since Nov 18, and never with tricks. Since then the squad gained the tricks that fire by themselves (v13.56), twelve armour pieces (v13.57), the 66%/33% falls and wear damage (v13.66) and munitions that take a share of health (v13.67). Bridgeburner was re-tuned after those (v13.68); Soldier was not.

**Measured** (v13.80.2, `tools/balance.mjs --tricks --runs=8 --noellis=0 --naive=0`, FTR_SEED=off, every fight of every book): Soldier with every trick read 96, 97, 100, 100, 97, 98, 99, 100, 98, 97% by book, and 223 of 251 fights were never lost. Every book at or over the top of the band.

**Built.** Only the Soldier step (`s` in `TFIGHT`, `src/985_tough.js`) changed: 118 fights raised and 2 eased. A step is +1 to the enemies' chance to hit and every third step +1 damage. Bridgeburner, Story, enemy health, numbers and layouts are untouched.

**Method** (the v13.68.0 method, turned to Soldier):
- A fight never lost in the survey was stepped at 20 runs (two steps up, then by halves) until it read 85 to 95% with every trick, then read with no tricks; under 85% with none, it came back down a step and was read again both ways. The floor wins over the ceiling.
- A fight under 80% in the survey was read again at 20 runs and eased a step if the pooled reading was under 85% (two were: `b5_c1_lowwalk`, `b6_c1_patrol`).
- A fight that lost once or twice in the survey (88%) was left as it is: already in the band.
- Left alone: each book's first fight, the survive fights, the mortal fights, and David's two kept fights (`SOLDIER_SKIP`): 61 in all.
- Soldier's foe is never stronger than Bridgeburner's: no step above the one where its threat (the measure in `tools/fightrow_test.mjs`, with no 10% allowance) reaches Bridgeburner's.
- Then every changed fight was read once more, 10 runs with every trick, on the built v13.81.0 (30 runs pooled a fight). One fight was under 85% pooled, `b3_c7_herds` at +6 (77%); it was read at +5 (90% every trick, 80% none) and settled at +4 (100% every trick, 90% none).

**Result** (every trick; a changed fight counts its pooled reading, an unchanged one its survey reading):

| Book | Before | After | After, without the fights left alone by rule | Changed fights with no tricks |
|---|---|---|---|---|
| One | 96% | 94% | 92% | 94% |
| Two | 97% | 94% | 93% | 94% |
| Three | 100% | 96% | 95% | 93% |
| Four | 100% | 96% | 95% | 94% |
| Five | 97% | 95% | 93% | 93% |
| Six | 98% | 97% | 96% | 95% |
| Seven | 99% | 94% | 93% | 92% |
| Eight | 100% | 99% | 99% | 99% |
| Nine | 98% | 96% | 95% | 96% |
| Ten | 97% | 95% | 92% | 96% |

The 120 changed fights read about 93% pooled: a loss about one time in fourteen where there was none before. The book means stay in the upper half of the band because a quarter of the fights are near 100% by David's own rule and 35 more do not answer to the step.

**Claude's calls (David's to overturn):**
- **35 fights left where they were because the step does not move them** (still over 95% eight steps up): fourteen in Book Eight, six in Book Six, five in Book Nine, four in Book Three, two each in Books Four and Seven, one each in Books One and Five. Book Eight is still 99% on Soldier. These are largely the same fights Bridgeburner's step could not move (v13.63.0, v13.68.0); bringing them down means changing the fights themselves (numbers, ground or the enemy's kit), which David left alone on Nov 19 and Nov 22 and which was not done here.
- **Three fights raised to the Bridgeburner cap and still reading 100%:** `b6_c4_carts` (+5), `b8_c5_knives` (+2), `b10_c3_wagon` (-8 to -6). Kept: a step in the right direction, within the cap.
- **No full no-trick survey.** The floor was read on every changed fight; the unchanged fights were not read without tricks (they were last read that way on Nov 18, before the squad's gains).
- **Minor version** (13.81.0), as v13.63.0 and v13.68.0 were.

Every step tried and its reading: `steps.json` beside this file, and the table below.


| Book | Fights | Survey mean (every trick, 8 runs) | Never lost in the survey | Raised | Eased | Left alone (first, survive, mortal, kept) | The step does not move it |
|---|---|---|---|---|---|---|---|
| One | 30 | 96% | 22 | 13 | 0 | 8 | 1 |
| Two | 24 | 97% | 20 | 14 | 0 | 4 | 0 |
| Three | 31 | 100% | 30 | 19 | 0 | 7 | 4 |
| Four | 26 | 100% | 25 | 15 | 0 | 7 | 2 |
| Five | 28 | 97% | 24 | 11 | 1 | 9 | 1 |
| Six | 24 | 98% | 22 | 12 | 1 | 3 | 6 |
| Seven | 23 | 99% | 21 | 14 | 0 | 4 | 2 |
| Eight | 24 | 100% | 24 | 6 | 0 | 4 | 14 |
| Nine | 22 | 98% | 20 | 8 | 0 | 7 | 5 |
| Ten | 19 | 97% | 15 | 6 | 0 | 8 | 0 |

## Every fight

Reads are "step: every trick / none" at 20 runs; the survey is 8 runs at the step the fight had.

### Book One

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `deserters` | 0 | 100% | +0 | +0 | – | left: first fight |
| `stone` | 0 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `hounds_line` | 1 | 100% | +0 | +0 | – | left: survive |
| `hounds_claw` | 1 | 100% | +0 | +0 | – | left: survive |
| `accounting` | 1 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `c1_wagon` | 1 | 100% | +0 | **+2** | +2: 90 / 85 | in band |
| `barrow` | 2 | 100% | +0 | **+2** | +2: 90 / 90 | in band |
| `outriders` | 2 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `c2_deserters` | 2 | 100% | +0 | **+2** | +2: 90 / 95 | in band |
| `cutpurses` | 3 | 100% | +0 | **+2** | +2: 100 / 95; +3: 75 / – | the step above is under the floor |
| `knives` | 3 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `c3_toughs` | 3 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `guild_roofs` | 4 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `guild_roofs_2` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `andii_roof` | 4 | 100% | +0 | +0 | – | left: survive |
| `reprisal` | 4 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `c4_clan` | 4 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 90 / 95; +6: 95 / 80 | in band |
| `barrow_wards` | 5 | 100% | +0 | **+4** | +2: 100 / –; +4: 100 / 90; +5: 100 / 80; +6: 80 / – | the step above is under the floor |
| `c5_dig` | 5 | 100% | +0 | **+3** | +2: 100 / –; +3: 95 / 85; +4: 95 / 75 | in band |
| `the_rent` | 5 | 100% | +0 | +0 | – | left: survive |
| `house_guards` | 6 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `terrace_knives` | 6 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `terrace_knives_2` | 6 | 75% | +0 | +0 | +0: 100 / – | pooled 93% over 28 runs |
| `garden_hound` | 6 | 100% | +0 | +0 | – | left: survive |
| `tyrant_garden` | 6 | 100% | +0 | +0 | – | left: survive |
| `the_mines` | 6 | 100% | +0 | **+2** | +2: 90 / 100 | in band |
| `c6_bonfire` | 6 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 95 | in band |
| `lorn_alley` | 6 | 100% | +0 | +0 | – | left: survive |
| `last_accounting` | 7 | 100% | -2 | **-1** | -1: 95 / 95; +0: 95 / 75 | in band |
| `c7_worrygate` | 7 | 100% | +0 | **+2** | +2: 100 / 95; +3: 95 / 75; +4: 90 / 55 | the step above is under the floor |

### Book Two

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b2_street` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b2_cistern` | 1 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b2_gate` | 1 | 100% | +0 | +0 | – | left: survive |
| `b2_batrol` | 1 | 100% | -3 | **-1** | -1: 95 / 95 | in band |
| `b2_spring` | 2 | 100% | +0 | **+2** | +2: 90 / 90 | in band |
| `b2_tithwell` | 2 | 100% | +0 | **+2** | +2: 90 / 100 | in band |
| `b2_tail` | 2 | 100% | +0 | +0 | – | left: survive |
| `b2_westbank` | 2 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b2_raid` | 3 | 100% | +0 | **+1** | +1: 95 / 85; +2: 75 / – | in band |
| `b2_bait` | 3 | 100% | +0 | **+2** | +2: 90 / 100 | in band |
| `b2_pull` | 3 | 100% | -3 | **-1** | -1: 100 / 90; +0: 85 / 80; +1: 65 / – | the step above is under the floor |
| `b2_ring` | 3 | 75% | +0 | +0 | +0: 95 / – | pooled 89% over 28 runs |
| `b2_ropes` | 4 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 95 / 95; +6: 95 / 80 | in band |
| `b2_envoy` | 4 | 100% | +0 | +0 | +1: 75 / –; +2: 60 / – | one step up is under the floor |
| `b2_bridge` | 4 | 100% | +0 | **+1** | +1: 90 / 95; +2: 85 / 75 | in band |
| `b2_mounds` | 5 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b2_herd` | 5 | 100% | +0 | **+2** | +2: 90 / 85 | in band |
| `b2_dryraid` | 5 | 100% | -2 | **-1** | -1: 95 / 95; +0: 70 / – | in band |
| `b2_sanimon` | 6 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 100 | in band |
| `b2_dojal` | 6 | 100% | +0 | +0 | +1: 80 / – | one step up is under the floor |
| `b2_silver` | 6 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b2_runway` | 7 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b2_barrow` | 7 | 100% | +0 | +0 | – | left: survive |
| `b2_postern` | 7 | 100% | +0 | **+2** | +2: 90 / 90 | in band |

### Book Three

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b3_c1_tunnels` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b3_c1_brawl` | 1 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 100 | in band |
| `b3_c1_herds` | 1 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b3_c1_train` | 1 | 100% | +0 | +0 | – | left: survive |
| `b3_c2_hill` | 2 | 100% | +0 | **+2** | +2: 90 / 95 | in band |
| `b3_c2_night` | 2 | 100% | +0 | +0 | – | left: survive |
| `b3_c2_herdfight` | 2 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b3_c2_wagonfight` | 2 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 90 | in band |
| `b3_c3_picket` | 3 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 95 | in band |
| `b3_c3_hold` | 3 | 100% | +0 | +0 | – | left: survive |
| `b3_c3_camps` | 3 | 100% | +0 | **+3** | +2: 100 / –; +3: 85 / 85; +4: 95 / 80 | in band |
| `b3_c3_granary` | 3 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b3_c4_hunt` | 4 | 100% | +0 | +0 | – | left: survive |
| `b3_c4_breakout` | 4 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b3_c4_brawl` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b3_c5_ford` | 5 | 100% | +0 | **+1** | +1: 100 / 95; +2: 80 / – | the step above is under the floor |
| `b3_c5_town` | 5 | 100% | +0 | **+3** | +2: 100 / –; +3: 95 / 90; +4: 85 / 80 | in band |
| `b3_c5_wellfight` | 5 | 100% | +0 | **+8** | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 95 / 90 | in band |
| `b3_c6_field` | 6 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b3_c6_landing` | 6 | 100% | -2 | **+0** | +0: 95 / 95 | in band |
| `b3_c6_condors` | 6 | 100% | +0 | **+4** | +2: 100 / –; +4: 85 / 90 | in band |
| `b3_c6_raid` | 6 | 100% | +0 | **+8** | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 90 / 85 | in band |
| `b3_c6_ambush` | 6 | 100% | +0 | **+3** | +2: 100 / –; +3: 95 / 90; +4: 85 / 75 | in band |
| `b3_c7_trenchfight` | 7 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 90 | in band |
| `b3_c7_stairs` | 7 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b3_c7_hunt` | 7 | 100% | +0 | +0 | – | left: mortal |
| `b3_c7_side` | 7 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b3_c7_probe` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 100 | in band |
| `b3_c7_gully` | 7 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 90 | in band |
| `b3_c7_stakes` | 7 | 100% | +0 | +0 | – | left: mortal |
| `b3_c7_herds` | 7 | 100% | -2 | **+4** | +0: 100 / –; +2: 100 / –; +4: 100 / 90; +5: 90 / 80; +6: 85 / 90 | the confirming read at +6 was 6 of 10 (pooled 77%); +5 reads 80% with no tricks; settled at +4 |

### Book Four

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b4_c1_runners` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b4_c1_dig` | 1 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b4_c1_watch` | 1 | 100% | +0 | +0 | +1: 85 / 75 | one step up is under the floor |
| `b4_c1_brawl` | 1 | 100% | +0 | +0 | – | left: survive |
| `b4_c2_robbers` | 2 | 100% | +0 | **+2** | +2: 95 / 85 | in band |
| `b4_c2_probe` | 2 | 100% | -1 | **+1** | +1: 95 / 90 | in band |
| `b4_c2_hill` | 2 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b4_c3_raiders` | 3 | 100% | +0 | **+4** | +2: 100 / –; +4: 85 / 90 | in band |
| `b4_c3_brawl` | 3 | 100% | +0 | +0 | – | left: survive |
| `b4_c3_scavengers` | 3 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 85 | in band |
| `b4_c3_poles` | 3 | 100% | -2 | **+3** | +0: 100 / –; +2: 100 / –; +3: 95 / 100; +4: 75 / – | in band |
| `b4_c4_wagons` | 4 | 100% | +0 | +0 | – | left: survive |
| `b4_c4_lancers_brawl` | 4 | 100% | +0 | +0 | – | left: survive |
| `b4_c4_wounded` | 4 | 100% | +0 | +0 | – | left: survive |
| `b4_c4_picket` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b4_c5_wallriders` | 5 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 100 | in band |
| `b4_c5_seep` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b4_c5_rearguard` | 5 | 100% | +0 | **+4** | +2: 100 / –; +4: 85 / 100 | in band |
| `b4_c5_deserters` | 5 | 100% | +0 | **+8** | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 90 / 100 | in band |
| `b4_c6_nest` | 6 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 100 / 90; +6: 75 / – | the step above is under the floor |
| `b4_c6_dusk` | 6 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 95 | in band |
| `b4_c6_patrol` | 6 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b4_c6_outpost` | 6 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 90 | in band |
| `b4_c7_outriders` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 100 | in band |
| `b4_c7_breakout` | 7 | 100% | +0 | +0 | – | left: mortal |
| `b4_c7_spur` | 7 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 90 | in band |

### Book Five

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b5_c1_cutpurses` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b5_c1_tavern` | 1 | 100% | +0 | +0 | – | left: survive |
| `b5_c1_lane` | 1 | 100% | +0 | +0 | – | left: survive |
| `b5_c1_lowwalk` | 1 | 63% | +0 | **-1** | -1: 85 / –; +0: 85 / – | eased from 79% pooled |
| `b5_c2_looters` | 2 | 100% | +0 | +0 | +1: 80 / – | one step up is under the floor |
| `b5_c2_hulk` | 2 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b5_c2_wreckers` | 2 | 100% | +0 | **+1** | +1: 95 / 95; +2: 90 / 75 | in band |
| `b5_c2_tide` | 2 | 100% | +0 | +0 | – | left: survive |
| `b5_c3_rivermen` | 3 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b5_c3_deserters` | 3 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b5_c3_cheer` | 3 | 100% | +0 | +0 | – | left: survive |
| `b5_c3_bank` | 3 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b5_c4_gully` | 4 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b5_c4_wraiths` | 4 | 100% | +0 | **+2** | +2: 100 / 90; +3: 90 / 80; +4: 75 / – | the step above is under the floor |
| `b5_c4_demon` | 4 | 100% | +0 | **+1** | +1: 90 / 100; +2: 80 / – | in band |
| `b5_c4_wolves` | 4 | 100% | +0 | **+3** | +2: 100 / –; +3: 95 / 95 | in band |
| `b5_c5_farm` | 5 | 100% | +0 | +0 | – | at the Bridgeburner cap already |
| `b5_c5_press` | 5 | 100% | +0 | +0 | – | left: survive |
| `b5_c5_wagons` | 5 | 100% | +0 | **+2** | +2: 90 / 95 | in band |
| `b5_c5_factor` | 5 | 100% | +0 | +0 | – | left: survive |
| `b5_c6_shore` | 6 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 95 / 95; +6: 85 / 70 | in band |
| `b5_c6_channel` | 6 | 100% | +0 | +0 | – | left: mortal |
| `b5_c6_hills` | 6 | 100% | +0 | **+3** | +2: 100 / –; +3: 100 / 85; +4: 90 / 75 | the step above is under the floor |
| `b5_c6_flight` | 6 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b5_c7_looters` | 7 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 90 / 85 | in band |
| `b5_c7_court` | 7 | 100% | +0 | +0 | – | left: survive |
| `b5_c7_wolves` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 100 / 90; +5: 100 / 70 | the step above is under the floor |
| `b5_c7_barricade` | 7 | 100% | +0 | +0 | +1: 100 / 80; +2: 90 / 70 | one step up is under the floor |

### Book Six

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b6_c1_well` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b6_c1_rearguard` | 1 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b6_c1_edge` | 1 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b6_c1_patrol` | 1 | 63% | +0 | **-1** | -1: 100 / –; +0: 90 / – | eased from 82% pooled |
| `b6_c2_shrine` | 2 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 95 | in band |
| `b6_c2_village` | 2 | 100% | +0 | +0 | +1: 90 / 80; +2: 75 / – | one step up is under the floor |
| `b6_c2_road` | 2 | 100% | -3 | **+0** | -1: 100 / –; +0: 90 / 90 | in band |
| `b6_c3_sally` | 3 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b6_c3_streets` | 3 | 100% | +0 | +0 | – | left: mortal |
| `b6_c3_gate` | 3 | 100% | +0 | +0 | – | left: survive |
| `b6_c3_strays` | 3 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 85 | in band |
| `b6_c4_carts` | 4 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 100 / 100 | at the Bridgeburner cap, still 100% |
| `b6_c4_cult` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b6_c4_streets` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b6_c5_village` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b6_c5_deserters` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b6_c5_boats` | 5 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 95 | in band |
| `b6_c6_night` | 6 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 100 | in band |
| `b6_c6_wells` | 6 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b6_c6_cult` | 6 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b6_c7_alley` | 7 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 95 / 95 | in band |
| `b6_c7_jetty` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 85 / 85 | in band |
| `b6_c7_guard` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 100 | in band |
| `b6_c7_streets` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 95 | in band |

### Book Seven

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b7_c1_dunes` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b7_c1_riders` | 1 | 100% | +0 | +0 | +1: 75 / –; +2: 85 / 80 | one step up is under the floor |
| `b7_c1_tally` | 1 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b7_c2_gate` | 2 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b7_c2_alley` | 2 | 100% | +0 | **+2** | +2: 90 / 90 | in band |
| `b7_c2_bridge` | 2 | 100% | +0 | **+2** | +2: 90 / 95 | in band |
| `b7_c3_farm` | 3 | 100% | -2 | -2 | +0: 100 / –; +2: 100 / –; +4: 100 / –; +6: 100 / – | still 100% eight steps up: the step does not move it |
| `b7_c3_road` | 3 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 100 | in band |
| `b7_c3_factor` | 3 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 85 | in band |
| `b7_c4_riot` | 4 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b7_c4_edurcamp` | 4 | 100% | +0 | **+4** | +2: 100 / –; +4: 85 / 90 | in band |
| `b7_c4_patriots` | 4 | 100% | +0 | **+2** | +2: 95 / 85 | in band |
| `b7_c5_road` | 5 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 90 / 85 | in band |
| `b7_c5_bailiff` | 5 | 100% | +0 | **+2** | +2: 95 / 90 | in band |
| `b7_c5_village` | 5 | 100% | +0 | +0 | – | left: survive |
| `b7_c5_slip` | 5 | 100% | +0 | +0 | – | left: survive |
| `b7_c6_deserters` | 6 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b7_c6_landing` | 6 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b7_c6_stand` | 6 | 100% | +0 | **+8** | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 95 / 95 | in band |
| `b7_c6_break` | 6 | 100% | +0 | +0 | – | left: survive |
| `b7_c7_gate` | 7 | 100% | +0 | **+5** | +2: 100 / –; +4: 100 / –; +5: 90 / 85; +6: 100 / 60; +7: 80 / –; +8: 75 / – | in band |
| `b7_c7_streets` | 7 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 95 | in band |
| `b7_c7_bridge` | 7 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |

### Book Eight

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b8_c1_alley` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b8_c1_den` | 1 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c1_hunt` | 1 | 100% | +0 | **+2** | +2: 90 / 95 | in band |
| `b8_c1_chancers` | 1 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c2_raid` | 2 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c2_town` | 2 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c2_fields` | 2 | 100% | +0 | **+8** | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 95 / 100 | in band |
| `b8_c3_road` | 3 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c3_ridge` | 3 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c3_sellers` | 3 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c4_water` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c4_drunk` | 4 | 100% | -5 | **-3** | -3: 95 / 100 | in band |
| `b8_c4_edge` | 4 | 100% | +0 | +0 | – | left: survive |
| `b8_c4_stores` | 4 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 100 | in band |
| `b8_c5_grass` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c5_peddler` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c5_knives` | 5 | 100% | +0 | **+2** | +2: 100 / 100 | at the Bridgeburner cap, still 100% |
| `b8_c6_masks` | 6 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c6_wall` | 6 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c6_street` | 6 | 100% | +0 | +0 | – | left: survive |
| `b8_c6_knives` | 6 | 100% | +0 | +0 | – | left: mortal |
| `b8_c7_looters` | 7 | 100% | -5 | **+1** | -3: 100 / –; -1: 100 / –; +1: 95 / 100 | in band |
| `b8_c7_roofs` | 7 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b8_c7_doorway` | 7 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |

### Book Nine

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b9_c1_looters` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b9_c1_stores` | 1 | 100% | +0 | **+2** | +2: 85 / 100 | in band |
| `b9_c1_brawl` | 1 | 100% | -2 | **+0** | +0: 90 / 95 | in band |
| `b9_c2_drill` | 2 | 100% | +0 | +0 | – | left: survive |
| `b9_c2_bout` | 2 | 100% | +0 | **+4** | +2: 100 / –; +4: 95 / 90 | in band |
| `b9_c2_wagons` | 2 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b9_c3_farm` | 3 | 100% | +0 | **+2** | +2: 95 / 100 | in band |
| `b9_c3_dogs` | 3 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b9_c3_road` | 3 | 100% | +0 | **+2** | +2: 95 / 95 | in band |
| `b9_c4_herd` | 4 | 100% | +0 | +0 | – | left: survive |
| `b9_c4_raid` | 4 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b9_c4_forage` | 4 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b9_c5_cache` | 5 | 100% | +0 | **+8** | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 95 / 90 | in band |
| `b9_c5_bull` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b9_c5_dogs` | 5 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |
| `b9_c6_line` | 6 | 75% | +0 | +0 | +0: 95 / – | pooled 89% over 28 runs |
| `b9_c6_train` | 6 | 100% | +0 | +0 | – | left: survive |
| `b9_c6_gap` | 6 | 100% | +0 | **+4** | +2: 100 / –; +4: 90 / 100 | in band |
| `b9_c6_dusk` | 6 | 100% | +0 | +0 | – | left: survive |
| `b9_c7_rearguard` | 7 | 100% | +0 | +0 | – | left: mortal |
| `b9_c7_dark` | 7 | 100% | +0 | +0 | – | left: survive |
| `b9_c7_trail` | 7 | 100% | +0 | +0 | +2: 100 / –; +4: 100 / –; +6: 100 / –; +8: 100 / – | still 100% eight steps up: the step does not move it |

### Book Ten

| Fight | Ch | Survey | Step before | Step now | Reads | Note |
|---|---|---|---|---|---|---|
| `b10_c1_strippers` | 1 | 100% | +0 | +0 | – | left: first fight |
| `b10_c1_graves` | 1 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b10_c1_spar` | 1 | 100% | +0 | +0 | – | left: survive |
| `b10_c2_spar` | 2 | 100% | +0 | +0 | – | left: survive |
| `b10_c2_deserters` | 2 | 88% | -3 | -3 | – | in band at the survey (88%) |
| `b10_c2_dogs` | 2 | 100% | +0 | **+2** | +2: 90 / 100 | in band |
| `b10_c3_wagon` | 3 | 100% | -8 | **-6** | -6: 100 / 95 | at the Bridgeburner cap, still 100% |
| `b10_c3_traces` | 3 | 100% | +0 | +0 | – | left: survive |
| `b10_c4_foragers` | 4 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 95 | in band |
| `b10_c4_night` | 4 | 100% | +0 | **+6** | +2: 100 / –; +4: 100 / –; +6: 95 / 100 | in band |
| `b10_c4_dogs` | 4 | 75% | +0 | +0 | +0: 95 / – | pooled 89% over 28 runs |
| `b10_c5_stragglers` | 5 | 88% | +0 | +0 | – | in band at the survey (88%) |
| `b10_c5_outriders` | 5 | 100% | -11 | **-5** | -9: 100 / –; -7: 100 / –; -5: 90 / 100 | in band |
| `b10_c6_beach` | 6 | 100% | +0 | **+2** | +2: 95 / 85 | in band |
| `b10_c6_line` | 6 | 100% | +0 | +0 | – | left: mortal |
| `b10_c6_open` | 6 | 100% | +0 | +0 | – | left: survive |
| `b10_c7_picket` | 7 | 100% | +0 | +0 | – | at the Bridgeburner cap already |
| `b10_c7_morning` | 7 | 100% | +0 | +0 | – | left: survive |
| `b10_c7_line` | 7 | 100% | +0 | +0 | – | left: mortal |
