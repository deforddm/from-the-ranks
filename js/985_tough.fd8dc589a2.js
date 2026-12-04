/* ============ v13.4 toughness reset (David, Nov 12-13, 2026; series-polish-plan.md §0c.1) ============
   Books One to Five drop an ordinary soldier in about six good hits; from Book Six it drifted, and Books Eight to Ten were fights against
   four or five 200-health sponges, which is why munitions, pushback and the Whisper faded there. David chose "B, plus A for the tiny fights":
   health back down to the six-hit scale, and the danger given back as to-hit and damage, same layouts (fights of three enemies or fewer
   get a few more, by hand, in their chapters). This is the last word on a foe's numbers: it wraps every book's mkFoe (loaded after them).
   TOUGH[book] = {hp ×, atk +, dmg +}, on Soldier and Bridgeburner (Story keeps its own easy numbers); the deathless are left alone.
   The per-fight rows (SOLDIER_FIGHT, B1GAP.., B6GAP..B10GAP) still sit under this and are re-tuned after it. ---- */
const TOUGH = {   // calibrated Nov 13, 2026 with the Whisper bot, 10 runs a fight (series-polish-plan.md §0c; numbers in resume.md)
  moi:{hp:.75, atk:0, dmg:1}, hoc:{hp:.75, atk:1, dmg:2},
  bh:{hp:.65, atk:2, dmg:3}, rg:{hp:.75, atk:1, dmg:2},
  tth:{hp:.7, atk:4, dmg:8}, dod:{hp:.65, atk:3, dmg:6}, tcg:{hp:.7, atk:3, dmg:7},
};
/* TFIGHT[id] = {s: k, b: k}: a fight's own step on Soldier (s) and Bridgeburner (b), after TOUGH. Each step is +1 to hit, and every
   third step +1 damage; a negative step eases. Health is left alone so the fight keeps its length. Set by the per-fight pass. */
const TFIGHT = { // Dec 1, 2026 (David, Nov 30: "feel free to continue to tweak the balance until it feels right and ship it"): Soldier re-tuned on 120 fights of all ten books after the falls, munitions, armour and self-firing tricks of v13.56 to v13.67 had made it close to a sure thing (docs/v13.81-balance/). Nov 24, 2026 (David: "do it"): after the forced-movement and munition rules of v13.66-67, Bridgeburner raised on 119 fights of all ten books and b2_batrol eased (docs/v13.67-balance/). Nov 22, 2026 (David: "2", then "Yes and yes"): Bridgeburner raised on 101 fights of Books One, Three, Four, Six, Seven, Eight, Nine (docs/v13.63-balance/). per-fight pass, Nov 13, 2026 (Whisper bot, 20 runs a step; the won% is at the chosen step) Re-tuned Nov 18, 2026 (David: "fix both"): the fights under the floors eased, Bridgeburner in Books Seven to Ten brought toward 75-80%; taught bot, 20 runs a step (docs/v13.49-balance/).
  b8_c2_fields:{s: 8, b: 6}, // v13.53.0 | Nov 24: b+6 (every trick 80%, none 90%) | Dec 1: s+8 (every trick 95%, none 100%)
  b10_c7_morning:{b: 4}, // v13.53.0
  b10_c6_open:{b: 4}, // v13.53.0
  b10_c3_traces:{b: 4}, // v13.53.0
  b10_c1_spar:{b: 4}, // v13.53.0
  b9_c7_dark:{b: 4}, // v13.53.0
  b9_c6_dusk:{b: 4}, // v13.53.0
  b9_c6_train:{b: 4}, // v13.53.0
  b9_c5_dogs:{b: 17}, // v13.53.0 | Nov 22: b+8 (every trick 85%, none 85%) | Nov 24: b+17 (every trick 85%, none 90%)
  b9_c2_bout:{s: 4, b: 5}, // v13.53.0 | Nov 22: b+5 (every trick 70%, none 70%) | Dec 1: s+4 (every trick 95%, none 90%)
  b9_c1_looters:{b: 2}, // v13.53.0
  b8_c5_knives:{s: 2, b: 1}, // v13.53.0 | Dec 1: s+2 (every trick 100%, none 100%)
  b8_c3_sellers:{b: 7}, // v13.53.0 | Nov 22: b+7 (every trick 85%, none 85%)
  b8_c3_road:{b: 9}, // v13.53.0 | Nov 22: b+3 (every trick 85%, none 80%) | Nov 24: b+9 (every trick 85%, none 75%)
  b10_c1_graves:{b: 2}, // b-5 65% | Nov 18: b-2 | Nov 24: b+2 (every trick 80%, none 85%)
  b10_c1_strippers:{b: -6}, // b-10 80% | Nov 18: b-9
  b10_c2_deserters:{s: -3, b: 0}, // s-3 90%, b-3 80% | Nov 18: b-1 (floor: b:-2) | Nov 24: b+0 (every trick 70%, none 70%)
  b10_c2_dogs:{s: 2, b: 7}, // b+4 70% | Nov 18: b+7 | Dec 1: s+2 (every trick 90%, none 100%)
  b10_c3_wagon:{s: -6, b: -3}, // s-8 90%, b-3 65% | Dec 1: s-6 (every trick 100%, none 95%)
  b10_c4_dogs:{b: 7}, // | Nov 18: b+4 | Nov 24: b+7 (every trick 75%, none 90%)
  b10_c4_foragers:{s: 6, b: -1}, // b-2 65% | Dec 1: s+6 (every trick 95%, none 95%)
  b10_c4_night:{s: 6, b: 0}, // b-2 65% | Nov 24: b+0 (every trick 75%, none 80%) | Dec 1: s+6 (every trick 95%, none 100%)
  b10_c5_outriders:{s: -5, b: -6}, // s at b's step: Soldier's foe never stronger than Bridgeburner's (fightrow_test); b -11 70% | Nov 18: b-8 | Nov 24: b-6 (every trick 75%, none 90%) | Dec 1: s-5 (every trick 90%, none 100%)
  b10_c5_stragglers:{b: 4}, // | Nov 18: b+4
  b10_c6_beach:{s: 2, b: -2}, // b-5 75% | Nov 18: b-3 | Nov 24: b-2 (every trick 85%, none 85%) | Dec 1: s+2 (every trick 95%, none 85%)
  b10_c7_picket:{b: -4}, // b-4 85%
  b2_barrow:{b: 6}, // b+6 85%
  b2_batrol:{s: -1, b: -1}, // | Nov 18: s-3 | Nov 24: b-1 (every trick 70%, none 80%) | Dec 1: s-1 (every trick 95%, none 95%)
  b2_dryraid:{s: -1}, // s-2 90% | Dec 1: s-1 (every trick 95%, none 95%)
  b2_envoy:{b: 1}, // b-1 75% | Nov 24: b+1 (every trick 75%, none 65%)
  b2_postern:{s: 2, b: -1}, // | Nov 18: b-2 | Nov 24: b-1 (every trick 100%, none 95%) | Dec 1: s+2 (every trick 90%, none 90%)
  b2_pull:{s: -1, b: 0}, // s-3 95%, b-2 85% | Nov 24: b+0 (every trick 65%, none 75%) | Dec 1: s-1 (every trick 100%, none 90%)
  b2_ring:{b: -1}, // b-2 70% | Nov 24: b-1 (every trick 80%, none 75%)
  b2_silver:{s: 2, b: 1}, // b-2 70% | Nov 24: b+1 (every trick 60%, none 80%) | Dec 1: s+2 (every trick 95%, none 95%)
  b3_c3_hold:{b: 2}, // b+2 70%
  b3_c3_picket:{s: 4, b: 8}, // b+2 85% | Nov 22: b+5 (every trick 85%, none 80%) | Nov 24: b+8 (every trick 70%, none 95%) | Dec 1: s+4 (every trick 95%, none 95%)
  b3_c4_brawl:{b: 12}, // b+6 85% | Nov 22: b+10 (every trick 90%, none 90%) | Nov 24: b+12 (every trick 85%, none 90%)
  b3_c4_breakout:{s: 2, b: 3}, // b+3 75% | Dec 1: s+2 (every trick 95%, none 100%)
  b3_c5_wellfight:{s: 8, b: 8}, // b+1 90% | Nov 22: b+5 (every trick 90%, none 70%) | Nov 24: b+8 (every trick 80%, none 85%) | Dec 1: s+8 (every trick 95%, none 90%)
  b3_c6_ambush:{s: 3, b: 3}, // b-1 80% | Nov 22: b+2 (every trick 70%, none 80%) | Nov 24: b+3 (every trick 80%, none 85%) | Dec 1: s+3 (every trick 95%, none 90%)
  b3_c6_field:{b: 6}, // b+1 85% | Nov 22: b+4 (every trick 90%, none 70%) | Nov 24: b+6 (every trick 70%, none 65%)
  b3_c6_landing:{s: 0, b: 3}, // s-2 90% | Nov 22: b+1 (every trick 70%, none 60%) | Nov 24: b+3 (every trick 70%, none 75%) | Dec 1: s+0 (every trick 95%, none 95%)
  b3_c7_herds:{s: 4, b: 3}, // s-2 90%, b-2 90% | Nov 22: b+1 (every trick 100%, none 95%) | Nov 24: b+3 (every trick 85%, none 85%) | Dec 1: s+4 (every trick 100%, none 90%)
  b3_c7_hunt:{b: 2}, // b+2 85%
  b3_c7_stairs:{b: 10}, // b+3 80% | Nov 24: b+10 (every trick 85%, none 85%)
  b3_c7_stakes:{b: 5}, // b+5 80%
  b4_c1_dig:{b: 0}, // b-1 85% | Nov 24: b+0 (every trick 80%, none 85%)
  b4_c1_watch:{b: 2}, // b+1 90% | Nov 22: b+2 (every trick 70%, none 70%)
  b4_c2_probe:{s: 1}, // s-1 90% | Dec 1: s+1 (every trick 95%, none 90%)
  b4_c3_poles:{s: 3, b: 7}, // s-2 95%, b+2 80% | Nov 22: b+5 (every trick 60%, none 70%) | Nov 24: b+7 (every trick 65%, none 70%) | Dec 1: s+3 (every trick 95%, none 100%)
  b4_c3_scavengers:{s: 4, b: 6}, // b+3 65% | Nov 22: b+6 (every trick 75%, none 65%) | Dec 1: s+4 (every trick 90%, none 85%)
  b4_c4_picket:{b: 7}, // b+2 60% | Nov 22: b+5 (every trick 75%, none 65%) | Nov 24: b+7 (every trick 85%, none 80%)
  b4_c5_rearguard:{s: 4, b: 6}, // b+3 80% | Nov 22: b+6 (every trick 90%, none 75%) | Dec 1: s+4 (every trick 85%, none 100%)
  b4_c5_wallriders:{s: 4, b: 6}, // b+2 75% | Nov 24: b+6 (every trick 75%, none 80%) | Dec 1: s+4 (every trick 95%, none 100%)
  b4_c6_nest:{s: 5, b: 7}, // b+2 90% | Nov 22: b+5 (every trick 80%, none 80%) | Nov 24: b+7 (every trick 75%, none 60%) | Dec 1: s+5 (every trick 100%, none 90%)
  b4_c6_patrol:{s: 2, b: 7}, // b+2 85% | Nov 22: b+3 (every trick 90%, none 70%) | Nov 24: b+7 (every trick 70%, none 80%) | Dec 1: s+2 (every trick 95%, none 100%)
  b4_c7_outriders:{s: 4, b: 11}, // b+4 85% | Nov 22: b+6 (every trick 85%, none 60%) | Nov 24: b+11 (every trick 80%, none 85%) | Dec 1: s+4 (every trick 90%, none 100%)
  b5_c1_lowwalk:{s: -1, b: 0}, // | Nov 18: b-1 | Nov 24: b+0 (every trick 80%, none 80%) | Dec 1: s-1 (every trick 85%, none not read)
  b5_c2_hulk:{b: 3}, // b+4 75% | Nov 18: b+3
  b5_c2_looters:{b: -2}, // b-2 65%
  b5_c3_deserters:{b: 2}, // b-2 95% | Nov 24: b+2 (every trick 80%, none 75%)
  b5_c4_wraiths:{s: 2, b: 2}, // b+2 70% | Dec 1: s+2 (every trick 100%, none 90%)
  b5_c5_factor:{b: 4}, // b+4 75%
  b5_c5_farm:{b: 0}, // b-1 85% | Nov 24: b+0 (every trick 85%, none 75%)
  b5_c6_channel:{b: -1}, // | Nov 18: b-1
  b5_c7_court:{b: 10}, // b+10 90%
  b5_c7_looters:{s: 6, b: 3}, // b+2 80% | Nov 24: b+3 (every trick 85%, none 70%) | Dec 1: s+6 (every trick 90%, none 85%)
  b6_c1_rearguard:{s: 2, b: 2}, // b-2 80% | Nov 24: b+2 (every trick 75%, none 65%) | Dec 1: s+2 (every trick 95%, none 95%)
  b6_c1_well:{b: 1}, // b+1 65%
  b6_c2_road:{s: 0, b: -1}, // s-3 100%, b-3 70% | Nov 22: b-1 (every trick 80%, none 75%) | Dec 1: s+0 (every trick 90%, none 90%)
  b6_c3_sally:{s: 2, b: 5}, // b-1 90% | Nov 22: b+3 (every trick 90%, none 65%) | Nov 24: b+5 (every trick 80%, none 85%) | Dec 1: s+2 (every trick 95%, none 100%)
  b6_c3_streets:{b: 2}, // b+2 65%
  b6_c4_streets:{b: 14}, // b-1 75% | Nov 22: b+8 (every trick 75%, none 85%) | Nov 24: b+14 (every trick 85%, none 90%)
  b6_c5_village:{b: 15}, // b+4 85% | Nov 22: b+13 (every trick 85%, none 65%) | Nov 24: b+15 (every trick 75%, none 85%)
  b6_c6_night:{s: 4, b: 9}, // b+2 75% | Nov 22: b+8 (every trick 80%, none 85%) | Nov 24: b+9 (every trick 85%, none 95%) | Dec 1: s+4 (every trick 95%, none 100%)
  b6_c6_wells:{b: 6}, // b+6 85%
  b7_c1_dunes:{b: -1}, // b-3 75% | Nov 18: b-1
  b7_c2_alley:{s: 2, b: 1}, // b+2 65% | Nov 22: b+1 (at +2 it read 50% over 40 runs; at +1 every trick 70%, none 80%; David: "yes") | Dec 1: s+2 (every trick 90%, none 90%)
  b7_c2_bridge:{s: 2, b: 5}, // | Nov 18: b+2 | Nov 24: b+5 (every trick 80%, none 65%) | Dec 1: s+2 (every trick 90%, none 95%)
  b7_c2_gate:{b: 3}, // | Nov 18: b+2 | Nov 22: b+3 (every trick 100%, none 70%)
  b7_c3_factor:{s: 4, b: 4}, // | Nov 18: b+3 | Nov 22: b+4 (every trick 75%, none 70%) | Dec 1: s+4 (every trick 90%, none 85%)
  b7_c3_farm:{s: -2, b: 4}, // s-2 95% | Nov 18: b+1 | Nov 24: b+4 (every trick 70%, none 60%)
  b7_c3_road:{s: 4, b: 3}, // | Nov 18: b+2 | Nov 22: b+3 (every trick 62%, none 70%) | Dec 1: s+4 (every trick 95%, none 100%)
  b7_c4_edurcamp:{s: 4, b: 3}, // | Nov 18: b+3 | Dec 1: s+4 (every trick 85%, none 90%)
  b7_c4_patriots:{s: 2, b: 5}, // | Nov 18: b+2 | Nov 22: b+5 (every trick 62%, none 70%) | Dec 1: s+2 (every trick 95%, none 85%)
  b7_c4_riot:{s: 2, b: 4}, // b+3 70% (floor: b:1) | Nov 22: b+4 (every trick 38%, none 65%) | Dec 1: s+2 (every trick 95%, none 100%)
  b7_c5_bailiff:{s: 2, b: 9}, // | Nov 18: b+2 | Nov 22: b+8 (every trick 75%, none 75%) | Nov 24: b+9 (every trick 85%, none 95%) | Dec 1: s+2 (every trick 95%, none 90%)
  b7_c5_road:{s: 6, b: 5}, // | Nov 18: b+4 | Nov 22: b+5 (every trick 65%, none 75%) | Dec 1: s+6 (every trick 90%, none 85%)
  b7_c5_village:{b: -2}, // b-2 70%
  b7_c6_break:{b: -2}, // b-2 90%
  b7_c6_landing:{b: 2}, // b+1 80% | Nov 22: b+1 (every trick 88%, none 60%) | Nov 24: b+2 (every trick 85%, none 75%)
  b7_c7_bridge:{b: 6}, // | Nov 18: b+3 (floor: b:2) | Nov 24: b+6 (every trick 85%, none 80%)
  b7_c7_gate:{s: 5, b: 4}, // b-1 85% | Nov 18: b+2 | Nov 22: b+3 (every trick 85%, none 70%) | Nov 24: b+4 (every trick 65%, none 80%) | Dec 1: s+5 (every trick 90%, none 85%)
  b7_c7_streets:{s: 4, b: 5}, // b-2 65% | Nov 18: b+1 | Nov 22: b+3 (every trick 100%, none 70%) | Nov 24: b+5 (every trick 85%, none 65%) | Dec 1: s+4 (every trick 95%, none 95%)
  b8_c1_alley:{b: 4}, // | Nov 18: b+4
  b8_c1_chancers:{b: 5}, // | Nov 18: b+2 | Nov 22: b+5 (every trick 90%, none 95%)
  b8_c1_den:{b: 7}, // | Nov 18: b+4 | Nov 22: b+7 (every trick 80%, none 65%)
  b8_c2_raid:{b: 11}, // b+2 85% | Nov 22: b+11 (every trick 90%, none 95%)
  b8_c2_town:{b: 15}, // | Nov 18: b+6 | Nov 22: b+12 (every trick 80%, none 80%) | Nov 24: b+15 (every trick 85%, none 90%)
  b8_c3_ridge:{b: 10}, // | Nov 18: b+2 | Nov 22: b+10 (every trick 75%, none 60%)
  b8_c4_drunk:{s: -3, b: 9}, // s-5 95%, b-3 70% | Nov 22: b+2 (every trick 70%, none 80%) | Nov 24: b+9 (every trick 85%, none 70%) | Dec 1: s-3 (every trick 95%, none 100%)
  b8_c4_edge:{b: -3}, // b-5 80%
  b8_c4_stores:{s: 6, b: 14}, // | Nov 18: b+4 | Nov 22: b+11 (every trick 90%, none 85%) | Nov 24: b+14 (every trick 80%, none 90%) | Dec 1: s+6 (every trick 95%, none 100%)
  b8_c4_water:{b: 10}, // | Nov 18: b+4 | Nov 22: b+10 (every trick 80%, none 80%)
  b8_c5_grass:{b: 7}, // | Nov 18: b+3
  b8_c5_peddler:{b: 21}, // b+4 85% | Nov 18: b+10 | Nov 22: b+21 (every trick 90%, none 80%)
  b8_c6_masks:{b: 10}, // b+4 85% | Nov 18: b+7
  b8_c6_street:{b: -4}, // b-6 80%
  b8_c6_wall:{b: 9}, // | Nov 18: b+3 | Nov 24: b+9 (every trick 85%, none 80%)
  b8_c7_doorway:{b: 15}, // | Nov 18: b+3 | Nov 22: b+15 (every trick 90%, none 85%)
  b8_c7_looters:{s: 1, b: 11}, // s-5 85%, b-6 75% | Nov 18: b-4 | Nov 22: b+2 (every trick 95%, none 85%) | Nov 24: b+11 (every trick 85%, none 80%) | Dec 1: s+1 (every trick 95%, none 100%)
  b8_c7_roofs:{b: 6}, // | Nov 18: b+2
  b9_c1_brawl:{s: 0, b: 11}, // s-2 90% | Nov 18: b+2 | Nov 24: b+11 (every trick 70%, none 75%) | Dec 1: s+0 (every trick 90%, none 95%)
  b9_c1_stores:{s: 2, b: 5}, // | Nov 18: b+3 | Nov 22: b+5 (every trick 95%, none 95%) | Dec 1: s+2 (every trick 85%, none 100%)
  b9_c2_drill:{b: -3}, // b-3 65%
  b9_c3_dogs:{b: 15}, // | Nov 18: b+4 | Nov 22: b+15 (every trick 80%, none 70%)
  b9_c3_farm:{s: 2, b: 12}, // | Nov 18: b+6 | Nov 22: b+11 (every trick 85%, none 95%) | Nov 24: b+12 (every trick 80%, none 80%) | Dec 1: s+2 (every trick 95%, none 100%)
  b9_c4_forage:{b: 10}, // | Nov 18: b+5 | Nov 22: b+10 (every trick 75%, none 65%)
  b9_c4_raid:{b: 4}, // b-2 85% | Nov 18: b+1 | Nov 22: b+2 (every trick 85%, none 65%) | Nov 24: b+4 (every trick 80%, none 75%)
  b9_c5_bull:{b: 7}, // | Nov 18: b+3 | Nov 22: b+6 (every trick 75%, none 80%) | Nov 24: b+7 (every trick 85%, none 90%)
  b9_c5_cache:{s: 8, b: 21}, // b+2 80% | Nov 18: b+8 | Nov 22: b+19 (every trick 70%, none 65%) | Nov 24: b+21 (every trick 80%, none 90%) | Dec 1: s+8 (every trick 95%, none 90%)
  b9_c6_gap:{s: 4, b: 14}, // b+6 80% | Nov 18: b+9 | Nov 22: b+13 (every trick 75%, none 75%) | Nov 24: b+14 (every trick 85%, none 85%) | Dec 1: s+4 (every trick 90%, none 100%)
  b9_c6_line:{b: 6}, // b+4 80%
  b9_c7_trail:{b: 8}, // b+2 85% | Nov 18: b+6
  c1_wagon:{s: 2, b: 2}, // b+2 65% | Dec 1: s+2 (every trick 90%, none 85%)
  c3_toughs:{s: 2, b: 2}, // b+2 65% | Nov 18: b-1 | Nov 22: b+0 (every trick 65%, none 70%) | Nov 24: b+2 (every trick 90%, none 90%) | Dec 1: s+2 (every trick 95%, none 100%)
  c5_dig:{s: 3, b: 2}, // b-2 85% | Nov 22: b+0 (every trick 75%, none 70%) | Nov 24: b+2 (every trick 80%, none 60%) | Dec 1: s+3 (every trick 95%, none 85%)
  c7_worrygate:{s: 2, b: 0}, // b-2 65% | Nov 22: b-1 (every trick 90%, none 75%) | Nov 24: b+0 (every trick 80%, none 70%) | Dec 1: s+2 (every trick 100%, none 95%)
  last_accounting:{s: -1, b: 1}, // s-2 95%, b-1 75% | Nov 24: b+1 (every trick 80%, none 70%) | Dec 1: s-1 (every trick 95%, none 95%)
  reprisal:{b: 2}, // | Nov 18: b-1 | Nov 22: b+0 (every trick 80%, none 70%) | Nov 24: b+2 (every trick 70%, none 65%)
  terrace_knives_2:{b: 3}, // b-2 80% | Nov 22: b+2 (every trick 75%, none 60%) | Nov 24: b+3 (every trick 85%, none 65%)
  the_mines:{s: 2, b: 1}, // b-1 80% | Nov 22: b+1 (every trick 80%, none 80%) | Dec 1: s+2 (every trick 90%, none 100%)
  accounting:{b: 1}, // v13.63.0 | Nov 22: b+1 (every trick 55%, none 70%)
  outriders:{b: 2}, // v13.63.0 | Nov 22: b+2 (every trick 65%, none 70%)
  c2_deserters:{s: 2, b: 2}, // v13.63.0 | Nov 22: b+1 (every trick 85%, none 70%) | Nov 24: b+2 (every trick 80%, none 80%) | Dec 1: s+2 (every trick 90%, none 95%)
  cutpurses:{s: 2, b: 2}, // v13.63.0 | Nov 22: b+2 (every trick 80%, none 70%) | Dec 1: s+2 (every trick 100%, none 95%)
  guild_roofs_2:{b: 2}, // v13.63.0 | Nov 22: b+2 (every trick 85%, none 85%)
  c4_clan:{s: 5, b: 3}, // v13.63.0 | Nov 22: b+2 (every trick 85%, none 70%) | Nov 24: b+3 (every trick 85%, none 80%) | Dec 1: s+5 (every trick 90%, none 95%)
  terrace_knives:{b: 7}, // v13.63.0 | Nov 22: b+5 (every trick 75%, none 70%) | Nov 24: b+7 (every trick 65%, none 65%)
  c6_bonfire:{s: 4, b: 2}, // v13.63.0 | Nov 22: b+2 (every trick 95%, none 85%) | Dec 1: s+4 (every trick 90%, none 95%)
  b3_c1_brawl:{s: 6, b: 4}, // v13.63.0 | Nov 22: b+2 (every trick 75%, none 85%) | Nov 24: b+4 (every trick 75%, none 95%) | Dec 1: s+6 (every trick 95%, none 100%)
  b3_c1_herds:{b: 1}, // v13.63.0 | Nov 22: b+1 (every trick 85%, none 90%)
  b3_c2_hill:{s: 2, b: 3}, // v13.63.0 | Nov 22: b+3 (every trick 80%, none 95%) | Dec 1: s+2 (every trick 90%, none 95%)
  b3_c2_herdfight:{s: 2, b: 3}, // v13.63.0 | Nov 22: b+2 (every trick 95%, none 75%) | Nov 24: b+3 (every trick 80%, none 85%) | Dec 1: s+2 (every trick 95%, none 100%)
  b3_c2_wagonfight:{s: 4, b: 8}, // v13.63.0 | Nov 22: b+5 (every trick 95%, none 95%) | Nov 24: b+8 (every trick 80%, none 90%) | Dec 1: s+4 (every trick 90%, none 90%)
  b3_c3_camps:{s: 3, b: 5}, // v13.63.0 | Nov 22: b+5 (every trick 80%, none 80%) | Dec 1: s+3 (every trick 85%, none 85%)
  b3_c3_granary:{b: 9}, // v13.63.0 | Nov 22: b+7 (every trick 80%, none 75%) | Nov 24: b+9 (every trick 85%, none 60%)
  b3_c6_condors:{s: 4, b: 5}, // v13.63.0 | Nov 22: b+2 (every trick 100%, none 85%) | Nov 24: b+5 (every trick 85%, none 85%) | Dec 1: s+4 (every trick 85%, none 90%)
  b3_c6_raid:{s: 8, b: 5}, // v13.63.0 | Nov 22: b+3 (every trick 85%, none 65%) | Nov 24: b+5 (every trick 95%, none 75%) | Dec 1: s+8 (every trick 90%, none 85%)
  b3_c7_trenchfight:{s: 6, b: 6}, // v13.63.0 | Nov 22: b+6 (every trick 75%, none 70%) | Dec 1: s+6 (every trick 95%, none 90%)
  b3_c7_side:{s: 2, b: 4}, // v13.63.0 | Nov 22: b+2 (every trick 90%, none 75%) | Nov 24: b+4 (every trick 75%, none 70%) | Dec 1: s+2 (every trick 95%, none 100%)
  b3_c7_probe:{s: 4, b: 9}, // v13.63.0 | Nov 22: b+8 (every trick 90%, none 70%) | Nov 24: b+9 (every trick 75%, none 90%) | Dec 1: s+4 (every trick 95%, none 100%)
  b3_c7_gully:{s: 6, b: 8}, // v13.63.0 | Nov 22: b+8 (every trick 90%, none 75%) | Dec 1: s+6 (every trick 95%, none 90%)
  b4_c2_hill:{s: 2, b: 3}, // v13.63.0 | Nov 22: b+2 (every trick 90%, none 65%) | Nov 24: b+3 (every trick 65%, none 70%) | Dec 1: s+2 (every trick 95%, none 95%)
  b4_c3_raiders:{s: 4, b: 5}, // v13.63.0 | Nov 22: b+4 (every trick 80%, none 75%) | Nov 24: b+5 (every trick 75%, none 80%) | Dec 1: s+4 (every trick 85%, none 90%)
  b4_c5_seep:{b: 6}, // v13.63.0 | Nov 22: b+5 (every trick 90%, none 85%) | Nov 24: b+6 (every trick 75%, none 85%)
  b4_c5_deserters:{s: 8, b: 9}, // v13.63.0 | Nov 22: b+7 (every trick 70%, none 80%) | Nov 24: b+9 (every trick 85%, none 90%) | Dec 1: s+8 (every trick 90%, none 100%)
  b4_c6_dusk:{s: 6, b: 7}, // v13.63.0 | Nov 22: b+5 (every trick 70%, none 70%) | Nov 24: b+7 (every trick 75%, none 85%) | Dec 1: s+6 (every trick 95%, none 95%)
  b4_c6_outpost:{s: 4, b: 8}, // v13.63.0 | Nov 22: b+8 (every trick 60%, none 70%) | Dec 1: s+4 (every trick 95%, none 90%)
  b4_c7_spur:{s: 6, b: 4}, // v13.63.0 | Nov 22: b+3 (every trick 80%, none 80%) | Nov 24: b+4 (every trick 85%, none 90%) | Dec 1: s+6 (every trick 95%, none 90%)
  b6_c2_shrine:{s: 4, b: 7}, // v13.63.0 | Nov 22: b+5 (every trick 80%, none 90%) | Nov 24: b+7 (every trick 80%, none 85%) | Dec 1: s+4 (every trick 95%, none 95%)
  b6_c2_village:{b: 3}, // v13.63.0 | Nov 22: b+1 (every trick 80%, none 75%) | Nov 24: b+3 (every trick 75%, none 70%)
  b6_c3_strays:{s: 6, b: 6}, // v13.63.0 | Nov 22: b+5 (every trick 95%, none 90%) | Nov 24: b+6 (every trick 80%, none 85%) | Dec 1: s+6 (every trick 95%, none 85%)
  b6_c4_cult:{b: 13}, // v13.63.0 | Nov 22: b+9 (every trick 90%, none 90%) | Nov 24: b+13 (every trick 70%, none 85%)
  b6_c5_deserters:{b: 7}, // v13.63.0 | Nov 22: b+6 (every trick 70%, none 60%) | Nov 24: b+7 (every trick 80%, none 60%)
  b6_c6_cult:{b: 12}, // v13.63.0 | Nov 22: b+8 (every trick 70%, none 90%) | Nov 24: b+12 (every trick 85%, none 80%)
  b6_c7_jetty:{s: 4, b: 6}, // v13.63.0 | Nov 22: b+3 (every trick 85%, none 90%) | Nov 24: b+6 (every trick 80%, none 75%) | Dec 1: s+4 (every trick 85%, none 85%)
  b6_c7_guard:{s: 4, b: 11}, // v13.63.0 | Nov 22: b+9 (every trick 65%, none 80%) | Nov 24: b+11 (every trick 85%, none 85%) | Dec 1: s+4 (every trick 90%, none 100%)
  b6_c7_streets:{s: 4, b: 10}, // v13.63.0 | Nov 22: b+7 (every trick 75%, none 95%) | Nov 24: b+10 (every trick 85%, none 90%) | Dec 1: s+4 (every trick 95%, none 95%)
  b6_c5_boats:{s: 6, b: 7}, // v13.63.0 | Nov 22: b+3 (every trick 100%, none 80%) | Nov 24: b+7 (every trick 85%, none 85%) | Dec 1: s+6 (every trick 95%, none 95%)
  b6_c7_alley:{s: 5, b: 6}, // v13.63.0 | Nov 22: b+6 (every trick 90%, none 75%) | Dec 1: s+5 (every trick 95%, none 95%)
  b7_c1_riders:{b: 3}, // v13.63.0 | Nov 22: b+3 (every trick 38%, none 65%)
  b7_c6_stand:{s: 8, b: 8}, // v13.63.0 | Nov 22: b+5 (every trick 100%, none 90%) | Nov 24: b+8 (every trick 90%, none 90%) | Dec 1: s+8 (every trick 95%, none 95%)
  b8_c1_hunt:{s: 2, b: 6}, // v13.63.0 | Nov 22: b+2 (every trick 90%, none 70%) | Nov 24: b+6 (every trick 85%, none 95%) | Dec 1: s+2 (every trick 90%, none 95%)
  knives:{b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 90%, none 65%)
  guild_roofs:{s: 2, b: 1}, // v13.68.0 | Nov 24: b+1 (every trick 80%, none 60%) | Dec 1: s+2 (every trick 95%, none 100%)
  barrow_wards:{s: 4, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 75%, none 80%) | Dec 1: s+4 (every trick 100%, none 90%)
  house_guards:{b: 3}, // v13.68.0 | Nov 24: b+3 (every trick 85%, none 65%)
  b2_cistern:{b: 1}, // v13.68.0 | Nov 24: b+1 (every trick 65%, none 75%)
  b2_spring:{s: 2, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 70%, none 85%) | Dec 1: s+2 (every trick 90%, none 90%)
  b2_tithwell:{s: 2, b: 1}, // v13.68.0 | Nov 24: b+1 (every trick 80%, none 80%) | Dec 1: s+2 (every trick 90%, none 100%)
  b2_ropes:{s: 5, b: 4}, // v13.68.0 | Nov 24: b+4 (every trick 75%, none 80%) | Dec 1: s+5 (every trick 95%, none 95%)
  b2_mounds:{b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 80%, none 90%)
  b2_herd:{s: 2, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 85%, none 90%) | Dec 1: s+2 (every trick 90%, none 85%)
  b2_sanimon:{s: 4, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 60%, none 75%) | Dec 1: s+4 (every trick 95%, none 100%)
  b2_runway:{s: 2, b: 1}, // v13.68.0 | Nov 24: b+1 (every trick 70%, none 90%) | Dec 1: s+2 (every trick 95%, none 95%)
  b3_c5_ford:{s: 1, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 80%, none 75%) | Dec 1: s+1 (every trick 100%, none 95%)
  b3_c5_town:{s: 3, b: 3}, // v13.68.0 | Nov 24: b+3 (every trick 85%, none 80%) | Dec 1: s+3 (every trick 95%, none 90%)
  b4_c2_robbers:{s: 2, b: 1}, // v13.68.0 | Nov 24: b+1 (every trick 80%, none 75%) | Dec 1: s+2 (every trick 95%, none 85%)
  b5_c3_bank:{b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 85%, none 75%)
  b5_c4_gully:{b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 85%, none 75%)
  b5_c4_wolves:{s: 3, b: 6}, // v13.68.0 | Nov 24: b+6 (every trick 80%, none 70%) | Dec 1: s+3 (every trick 95%, none 95%)
  b5_c6_shore:{s: 5, b: 8}, // v13.68.0 | Nov 24: b+8 (every trick 75%, none 65%) | Dec 1: s+5 (every trick 95%, none 95%)
  b5_c6_hills:{s: 3, b: 4}, // v13.68.0 | Nov 24: b+4 (every trick 80%, none 60%) | Dec 1: s+3 (every trick 100%, none 85%)
  b5_c6_flight:{s: 2, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 80%, none 90%) | Dec 1: s+2 (every trick 95%, none 95%)
  b5_c7_wolves:{s: 4, b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 85%, none 95%) | Dec 1: s+4 (every trick 100%, none 90%)
  b5_c7_barricade:{b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 85%, none 80%)
  b6_c1_edge:{b: 2}, // v13.68.0 | Nov 24: b+2 (every trick 75%, none 100%)
  b7_c1_tally:{s: 2, b: 1}, // v13.68.0 | Nov 24: b+1 (every trick 85%, none 85%) | Dec 1: s+2 (every trick 95%, none 100%)
  b7_c6_deserters:{s: 2, b: 4}, // v13.68.0 | Nov 24: b+4 (every trick 85%, none 60%) | Dec 1: s+2 (every trick 95%, none 95%)
  b9_c2_wagons:{s: 2, b: 3}, // v13.68.0 | Nov 24: b+3 (every trick 75%, none 75%) | Dec 1: s+2 (every trick 95%, none 100%)
  b9_c3_road:{s: 2, b: 9}, // v13.68.0 | Nov 24: b+9 (every trick 85%, none 85%) | Dec 1: s+2 (every trick 95%, none 95%)
  barrow:{s: 2}, // v13.81.0 | Dec 1: s+2 (every trick 90%, none 90%)
  b2_raid:{s: 1}, // v13.81.0 | Dec 1: s+1 (every trick 95%, none 85%)
  b2_bait:{s: 2}, // v13.81.0 | Dec 1: s+2 (every trick 90%, none 100%)
  b2_bridge:{s: 1}, // v13.81.0 | Dec 1: s+1 (every trick 90%, none 95%)
  b5_c2_wreckers:{s: 1}, // v13.81.0 | Dec 1: s+1 (every trick 95%, none 95%)
  b5_c3_rivermen:{s: 2}, // v13.81.0 | Dec 1: s+2 (every trick 95%, none 100%)
  b5_c4_demon:{s: 1}, // v13.81.0 | Dec 1: s+1 (every trick 90%, none 100%)
  b5_c5_wagons:{s: 2}, // v13.81.0 | Dec 1: s+2 (every trick 90%, none 95%)
  b6_c1_patrol:{s: -1}, // v13.81.0 | Dec 1: s-1 (every trick 100%, none not read)
  b6_c4_carts:{s: 5}, // v13.81.0 | Dec 1: s+5 (every trick 100%, none 100%)
};
{ const _mkFoe = mkFoe;
  mkFoe = function(k, x, y, extra){ const u = _mkFoe(k, x, y, extra);
    if (!S || u.immortal || DIFF() === DIFFS.story) return u;
    const t = TOUGH[S.book || 'gotm'], tf = B && B.id && TFIGHT[B.id], st = tf ? tf[(S.diff || 'soldier') === 'bridgeburner' ? 'b' : 's'] || 0 : 0;
    const hp = t ? t.hp : 1, atk = (t ? t.atk || 0 : 0) + st, dmg = (t ? t.dmg || 0 : 0) + Math.trunc(st / 3);
    if (hp !== 1) u.maxhp = u.hp = Math.max(1, Math.round(u.maxhp * hp));
    u.atk = (u.atk || 0) + atk;
    if (u.dmg && dmg) u.dmg = [u.dmg[0], u.dmg[1], Math.max(0, (u.dmg[2] || 0) + dmg)];
    return u; }; }
