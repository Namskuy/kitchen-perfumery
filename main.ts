import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Inspired-by La Vie Est Belle EdP 50g (20%): 10g oils + 40g perfumer's alcohol; check IFRA limits. TOP blackcurrant 0.6g, pear 0.8g; HEART iris 1.6g, jasmine 1.2g, orange blossom 1.0g; BASE praline 1.8g, vanilla 1.4g, patchouli 0.8g, tonka bean 0.8g. Halve for 25g trial; min 0.3g fits 0.1g kitchen scale.
Two-stage maceration: tare 100ml amber bottle, add BASE then HEART (re-tare each), then alcohol; cap/shake 30s; keep dark 14 days, shake daily wk1. Day 14 add TOP last—fruit stays bright; shake; dark 7 days. Day 21 blotter: fruit, powdery flowers, praline-vanilla warmth. Cloudy? Chill, coffee-filter. Next-batch equal swaps (oils stay 10g): sweet praline-0.2g/iris+0.2g; powdery iris-0.2g/pear+0.2g. Store cool/dark.
Patch test on inner elbow for 24 hours; do not use if irritation appears.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
