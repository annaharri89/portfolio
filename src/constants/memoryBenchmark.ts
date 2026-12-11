/**
 * Real-game memory benchmark for the Solitaire & FreeCell case study.
 * Generated from ~/bench-results/memory-checked.csv (dumpsys meminfo after each step, 3 runs per build); values are MB, rounded.
 * Session: equip the Monster Mash pack (checked from a screenshot of the Characters panel), then 3x (Home -> Play -> Solve -> win animation -> Home), then 60 s idle on Home.
 * Samsung SM-S166V, Android 16, release builds, measured 2026-12-03.
 * Each step's screen was checked from a screenshot; a test ad or unlock dialog was closed before sampling, as a user would.
 */
export type MemoryStat = { min: number; max: number; mean: number }

export type MemoryStepId =
  | 'home'
  | 'equipped_home'
  | 'play1_start'
  | 'win1_early'
  | 'win1_done'
  | 'home1'
  | 'play2_start'
  | 'win2_early'
  | 'win2_done'
  | 'home2'
  | 'play3_start'
  | 'win3_early'
  | 'win3_done'
  | 'home3'
  | 'home_final'

export type MemoryStepReading = { totalPss: MemoryStat; native: MemoryStat; swap: MemoryStat }

export type MemoryBenchmarkBuild = {
  id: 'A' | 'B' | 'C' | '316fdd0' | 'ab8ff58' | 'D' | 'E'
  commit: string
  description: string
  runs: number
  steps: Record<MemoryStepId, MemoryStepReading>
}

export const MEMORY_BENCHMARK: MemoryBenchmarkBuild[] = [
  {
    id: 'A',
    commit: '4410977',
    description: 'Before any memory work',
    runs: 3,
    steps: {
      home: { totalPss: { min: 226, max: 229, mean: 227 }, native: { min: 31, max: 46, mean: 41 }, swap: { min: 0, max: 22, mean: 8 } },
      equipped_home: { totalPss: { min: 258, max: 269, mean: 265 }, native: { min: 32, max: 64, mean: 50 }, swap: { min: 0, max: 53, mean: 21 } },
      play1_start: { totalPss: { min: 719, max: 728, mean: 724 }, native: { min: 342, max: 366, mean: 357 }, swap: { min: 49, max: 78, mean: 61 } },
      win1_early: { totalPss: { min: 795, max: 809, mean: 800 }, native: { min: 183, max: 313, mean: 250 }, swap: { min: 104, max: 216, mean: 158 } },
      win1_done: { totalPss: { min: 623, max: 637, mean: 629 }, native: { min: 160, max: 291, mean: 233 }, swap: { min: 108, max: 180, mean: 142 } },
      home1: { totalPss: { min: 585, max: 596, mean: 591 }, native: { min: 153, max: 278, mean: 228 }, swap: { min: 112, max: 179, mean: 138 } },
      play2_start: { totalPss: { min: 1031, max: 1062, mean: 1042 }, native: { min: 423, max: 519, mean: 486 }, swap: { min: 187, max: 251, mean: 213 } },
      win2_early: { totalPss: { min: 1105, max: 1136, mean: 1123 }, native: { min: 390, max: 508, mean: 456 }, swap: { min: 211, max: 304, mean: 260 } },
      win2_done: { totalPss: { min: 957, max: 987, mean: 973 }, native: { min: 370, max: 461, mean: 418 }, swap: { min: 263, max: 321, mean: 287 } },
      home2: { totalPss: { min: 917, max: 926, mean: 920 }, native: { min: 371, max: 464, mean: 420 }, swap: { min: 252, max: 312, mean: 277 } },
      play3_start: { totalPss: { min: 1355, max: 1386, mean: 1371 }, native: { min: 542, max: 544, mean: 543 }, swap: { min: 508, max: 518, mean: 514 } },
      win3_early: { totalPss: { min: 1435, max: 1454, mean: 1446 }, native: { min: 478, max: 538, mean: 499 }, swap: { min: 527, max: 585, mean: 562 } },
      win3_done: { totalPss: { min: 1301, max: 1324, mean: 1311 }, native: { min: 93, max: 302, mean: 195 }, swap: { min: 745, max: 954, mean: 849 } },
      home3: { totalPss: { min: 1292, max: 1311, mean: 1299 }, native: { min: 86, max: 150, mean: 126 }, swap: { min: 884, max: 964, mean: 914 } },
      home_final: { totalPss: { min: 1283, max: 1285, mean: 1284 }, native: { min: 62, max: 136, mean: 104 }, swap: { min: 907, max: 987, mean: 940 } },
    },
  },
  {
    id: 'B',
    commit: '3723b3f',
    description: 'Gallery frees its textures',
    runs: 3,
    steps: {
      home: { totalPss: { min: 229, max: 230, mean: 230 }, native: { min: 45, max: 46, mean: 46 }, swap: { min: 0, max: 0, mean: 0 } },
      equipped_home: { totalPss: { min: 266, max: 269, mean: 267 }, native: { min: 63, max: 64, mean: 63 }, swap: { min: 0, max: 1, mean: 1 } },
      play1_start: { totalPss: { min: 722, max: 733, mean: 728 }, native: { min: 364, max: 365, mean: 365 }, swap: { min: 51, max: 54, mean: 52 } },
      win1_early: { totalPss: { min: 811, max: 819, mean: 815 }, native: { min: 337, max: 364, mean: 350 }, swap: { min: 55, max: 81, mean: 69 } },
      win1_done: { totalPss: { min: 642, max: 651, mean: 646 }, native: { min: 335, max: 347, mean: 342 }, swap: { min: 67, max: 72, mean: 69 } },
      home1: { totalPss: { min: 596, max: 602, mean: 599 }, native: { min: 339, max: 351, mean: 347 }, swap: { min: 54, max: 60, mean: 56 } },
      play2_start: { totalPss: { min: 1061, max: 1068, mean: 1064 }, native: { min: 514, max: 555, mean: 538 }, swap: { min: 171, max: 219, mean: 193 } },
      win2_early: { totalPss: { min: 1118, max: 1144, mean: 1129 }, native: { min: 299, max: 539, mean: 447 }, swap: { min: 190, max: 386, mean: 269 } },
      win2_done: { totalPss: { min: 967, max: 978, mean: 974 }, native: { min: 284, max: 532, mean: 437 }, swap: { min: 193, max: 355, mean: 258 } },
      home2: { totalPss: { min: 925, max: 927, mean: 926 }, native: { min: 289, max: 536, mean: 442 }, swap: { min: 191, max: 341, mean: 252 } },
      play3_start: { totalPss: { min: 1377, max: 1388, mean: 1382 }, native: { min: 439, max: 701, mean: 606 }, swap: { min: 352, max: 526, mean: 420 } },
      win3_early: { totalPss: { min: 1443, max: 1459, mean: 1452 }, native: { min: 337, max: 557, mean: 480 }, swap: { min: 516, max: 665, mean: 567 } },
      win3_done: { totalPss: { min: 1304, max: 1344, mean: 1322 }, native: { min: 178, max: 386, mean: 254 }, swap: { min: 664, max: 853, mean: 780 } },
      home3: { totalPss: { min: 1264, max: 1327, mean: 1294 }, native: { min: 120, max: 376, mean: 232 }, swap: { min: 668, max: 927, mean: 802 } },
      home_final: { totalPss: { min: 1285, max: 1291, mean: 1287 }, native: { min: 101, max: 376, mean: 199 }, swap: { min: 668, max: 946, mean: 835 } },
    },
  },
  {
    id: 'C',
    commit: '52df44a',
    description: 'Art cropped to its painted area',
    runs: 3,
    steps: {
      home: { totalPss: { min: 227, max: 240, mean: 232 }, native: { min: 44, max: 46, mean: 45 }, swap: { min: 0, max: 0, mean: 0 } },
      equipped_home: { totalPss: { min: 247, max: 267, mean: 260 }, native: { min: 56, max: 58, mean: 57 }, swap: { min: 0, max: 2, mean: 1 } },
      play1_start: { totalPss: { min: 523, max: 540, mean: 532 }, native: { min: 235, max: 247, mean: 242 }, swap: { min: 30, max: 54, mean: 41 } },
      win1_early: { totalPss: { min: 570, max: 580, mean: 574 }, native: { min: 236, max: 240, mean: 238 }, swap: { min: 45, max: 54, mean: 50 } },
      win1_done: { totalPss: { min: 474, max: 478, mean: 477 }, native: { min: 222, max: 235, mean: 230 }, swap: { min: 46, max: 63, mean: 52 } },
      home1: { totalPss: { min: 478, max: 480, mean: 479 }, native: { min: 226, max: 238, mean: 234 }, swap: { min: 35, max: 50, mean: 41 } },
      play2_start: { totalPss: { min: 734, max: 738, mean: 736 }, native: { min: 340, max: 441, mean: 398 }, swap: { min: 36, max: 139, mean: 80 } },
      win2_early: { totalPss: { min: 769, max: 780, mean: 774 }, native: { min: 333, max: 391, mean: 353 }, swap: { min: 87, max: 147, mean: 126 } },
      win2_done: { totalPss: { min: 676, max: 686, mean: 683 }, native: { min: 272, max: 388, mean: 330 }, swap: { min: 87, max: 203, mean: 145 } },
      home2: { totalPss: { min: 678, max: 688, mean: 685 }, native: { min: 275, max: 383, mean: 331 }, swap: { min: 95, max: 202, mean: 148 } },
      play3_start: { totalPss: { min: 936, max: 950, mean: 944 }, native: { min: 422, max: 470, mean: 453 }, swap: { min: 214, max: 260, mean: 230 } },
      win3_early: { totalPss: { min: 973, max: 991, mean: 982 }, native: { min: 313, max: 429, mean: 371 }, swap: { min: 253, max: 371, mean: 312 } },
      win3_done: { totalPss: { min: 890, max: 915, mean: 901 }, native: { min: 194, max: 298, mean: 241 }, swap: { min: 395, max: 499, mean: 448 } },
      home3: { totalPss: { min: 905, max: 913, mean: 908 }, native: { min: 70, max: 243, mean: 182 }, swap: { min: 441, max: 616, mean: 503 } },
      home_final: { totalPss: { min: 909, max: 916, mean: 911 }, native: { min: 64, max: 233, mean: 145 }, swap: { min: 451, max: 623, mean: 540 } },
    },
  },
  {
    id: '316fdd0',
    commit: '316fdd0',
    description: 'Fix 1: viewport listeners closed',
    runs: 3,
    steps: {
      home: { totalPss: { min: 226, max: 231, mean: 229 }, native: { min: 45, max: 46, mean: 45 }, swap: { min: 0, max: 0, mean: 0 } },
      equipped_home: { totalPss: { min: 245, max: 262, mean: 251 }, native: { min: 57, max: 58, mean: 58 }, swap: { min: 0, max: 0, mean: 0 } },
      play1_start: { totalPss: { min: 515, max: 521, mean: 517 }, native: { min: 232, max: 247, mean: 238 }, swap: { min: 0, max: 36, mean: 21 } },
      win1_early: { totalPss: { min: 544, max: 561, mean: 551 }, native: { min: 223, max: 232, mean: 228 }, swap: { min: 37, max: 48, mean: 43 } },
      win1_done: { totalPss: { min: 460, max: 463, mean: 462 }, native: { min: 220, max: 226, mean: 222 }, swap: { min: 41, max: 46, mean: 44 } },
      home1: { totalPss: { min: 459, max: 461, mean: 460 }, native: { min: 224, max: 225, mean: 224 }, swap: { min: 34, max: 34, mean: 34 } },
      play2_start: { totalPss: { min: 700, max: 717, mean: 709 }, native: { min: 423, max: 424, mean: 424 }, swap: { min: 35, max: 36, mean: 36 } },
      win2_early: { totalPss: { min: 747, max: 760, mean: 754 }, native: { min: 384, max: 418, mean: 398 }, swap: { min: 42, max: 74, mean: 61 } },
      win2_done: { totalPss: { min: 456, max: 462, mean: 460 }, native: { min: 221, max: 222, mean: 222 }, swap: { min: 35, max: 36, mean: 36 } },
      home2: { totalPss: { min: 461, max: 465, mean: 463 }, native: { min: 224, max: 226, mean: 225 }, swap: { min: 35, max: 36, mean: 35 } },
      play3_start: { totalPss: { min: 708, max: 739, mean: 720 }, native: { min: 424, max: 425, mean: 425 }, swap: { min: 35, max: 36, mean: 35 } },
      win3_early: { totalPss: { min: 747, max: 761, mean: 755 }, native: { min: 406, max: 425, mean: 419 }, swap: { min: 35, max: 55, mean: 42 } },
      win3_done: { totalPss: { min: 466, max: 485, mean: 479 }, native: { min: 228, max: 230, mean: 229 }, swap: { min: 30, max: 31, mean: 31 } },
      home3: { totalPss: { min: 479, max: 481, mean: 480 }, native: { min: 231, max: 233, mean: 232 }, swap: { min: 30, max: 31, mean: 31 } },
      home_final: { totalPss: { min: 483, max: 484, mean: 484 }, native: { min: 230, max: 232, mean: 232 }, swap: { min: 31, max: 31, mean: 31 } },
    },
  },
  {
    id: 'ab8ff58',
    commit: 'ab8ff58',
    description: 'Fixes 2 and 3: input handlers, timer slots',
    runs: 3,
    steps: {
      home: { totalPss: { min: 226, max: 238, mean: 231 }, native: { min: 44, max: 45, mean: 45 }, swap: { min: 0, max: 0, mean: 0 } },
      equipped_home: { totalPss: { min: 263, max: 268, mean: 267 }, native: { min: 57, max: 57, mean: 57 }, swap: { min: 0, max: 0, mean: 0 } },
      play1_start: { totalPss: { min: 514, max: 526, mean: 520 }, native: { min: 233, max: 247, mean: 238 }, swap: { min: 0, max: 27, mean: 15 } },
      win1_early: { totalPss: { min: 554, max: 564, mean: 559 }, native: { min: 224, max: 248, mean: 234 }, swap: { min: 0, max: 46, mean: 29 } },
      win1_done: { totalPss: { min: 461, max: 467, mean: 464 }, native: { min: 221, max: 245, mean: 231 }, swap: { min: 0, max: 45, mean: 28 } },
      home1: { totalPss: { min: 262, max: 265, mean: 264 }, native: { min: 23, max: 49, mean: 32 }, swap: { min: 0, max: 35, mean: 23 } },
      play2_start: { totalPss: { min: 516, max: 521, mean: 518 }, native: { min: 223, max: 248, mean: 232 }, swap: { min: 0, max: 35, mean: 23 } },
      win2_early: { totalPss: { min: 539, max: 560, mean: 549 }, native: { min: 223, max: 248, mean: 232 }, swap: { min: 0, max: 35, mean: 23 } },
      win2_done: { totalPss: { min: 456, max: 467, mean: 462 }, native: { min: 220, max: 222, mean: 222 }, swap: { min: 33, max: 35, mean: 34 } },
      home2: { totalPss: { min: 261, max: 262, mean: 262 }, native: { min: 24, max: 26, mean: 25 }, swap: { min: 32, max: 35, mean: 34 } },
      play3_start: { totalPss: { min: 519, max: 524, mean: 521 }, native: { min: 224, max: 226, mean: 225 }, swap: { min: 32, max: 35, mean: 34 } },
      win3_early: { totalPss: { min: 546, max: 551, mean: 548 }, native: { min: 224, max: 225, mean: 225 }, swap: { min: 34, max: 34, mean: 34 } },
      win3_done: { totalPss: { min: 461, max: 472, mean: 467 }, native: { min: 228, max: 231, mean: 230 }, swap: { min: 29, max: 31, mean: 30 } },
      home3: { totalPss: { min: 277, max: 281, mean: 280 }, native: { min: 31, max: 34, mean: 33 }, swap: { min: 29, max: 31, mean: 30 } },
      home_final: { totalPss: { min: 277, max: 285, mean: 282 }, native: { min: 31, max: 34, mean: 33 }, swap: { min: 29, max: 31, mean: 30 } },
    },
  },
  {
    id: 'D',
    commit: 'ae05215',
    description: 'Fix 4: purchase-sheet animation',
    runs: 3,
    steps: {
      home: { totalPss: { min: 227, max: 231, mean: 229 }, native: { min: 45, max: 45, mean: 45 }, swap: { min: 0, max: 0, mean: 0 } },
      equipped_home: { totalPss: { min: 265, max: 270, mean: 268 }, native: { min: 58, max: 58, mean: 58 }, swap: { min: 0, max: 0, mean: 0 } },
      play1_start: { totalPss: { min: 513, max: 520, mean: 517 }, native: { min: 233, max: 248, mean: 243 }, swap: { min: 0, max: 35, mean: 12 } },
      win1_early: { totalPss: { min: 550, max: 555, mean: 553 }, native: { min: 223, max: 248, mean: 235 }, swap: { min: 0, max: 48, mean: 26 } },
      win1_done: { totalPss: { min: 461, max: 466, mean: 463 }, native: { min: 221, max: 245, mean: 232 }, swap: { min: 0, max: 46, mean: 24 } },
      home1: { totalPss: { min: 266, max: 268, mean: 267 }, native: { min: 24, max: 44, mean: 34 }, swap: { min: 6, max: 34, mean: 21 } },
      play2_start: { totalPss: { min: 515, max: 519, mean: 517 }, native: { min: 224, max: 244, mean: 234 }, swap: { min: 6, max: 33, mean: 21 } },
      win2_early: { totalPss: { min: 557, max: 559, mean: 558 }, native: { min: 225, max: 237, mean: 232 }, swap: { min: 14, max: 34, mean: 24 } },
      win2_done: { totalPss: { min: 458, max: 464, mean: 461 }, native: { min: 222, max: 234, mean: 226 }, swap: { min: 14, max: 34, mean: 27 } },
      home2: { totalPss: { min: 264, max: 270, mean: 266 }, native: { min: 25, max: 38, mean: 29 }, swap: { min: 16, max: 35, mean: 29 } },
      play3_start: { totalPss: { min: 518, max: 520, mean: 519 }, native: { min: 224, max: 237, mean: 229 }, swap: { min: 16, max: 35, mean: 29 } },
      win3_early: { totalPss: { min: 548, max: 565, mean: 555 }, native: { min: 224, max: 237, mean: 229 }, swap: { min: 18, max: 36, mean: 29 } },
      win3_done: { totalPss: { min: 486, max: 490, mean: 487 }, native: { min: 229, max: 231, mean: 230 }, swap: { min: 30, max: 30, mean: 30 } },
      home3: { totalPss: { min: 280, max: 285, mean: 282 }, native: { min: 32, max: 33, mean: 32 }, swap: { min: 30, max: 33, mean: 31 } },
      home_final: { totalPss: { min: 283, max: 286, mean: 284 }, native: { min: 32, max: 32, mean: 32 }, swap: { min: 30, max: 32, mean: 31 } },
    },
  },
  {
    id: 'E',
    commit: 'b49b415',
    description: 'Current main',
    runs: 3,
    steps: {
      home: { totalPss: { min: 227, max: 230, mean: 228 }, native: { min: 44, max: 45, mean: 44 }, swap: { min: 0, max: 0, mean: 0 } },
      equipped_home: { totalPss: { min: 267, max: 270, mean: 268 }, native: { min: 57, max: 57, mean: 57 }, swap: { min: 0, max: 0, mean: 0 } },
      play1_start: { totalPss: { min: 512, max: 521, mean: 518 }, native: { min: 233, max: 247, mean: 242 }, swap: { min: 0, max: 35, mean: 12 } },
      win1_early: { totalPss: { min: 532, max: 560, mean: 546 }, native: { min: 223, max: 248, mean: 235 }, swap: { min: 0, max: 48, mean: 25 } },
      win1_done: { totalPss: { min: 485, max: 486, mean: 485 }, native: { min: 221, max: 245, mean: 232 }, swap: { min: 0, max: 45, mean: 24 } },
      home1: { totalPss: { min: 295, max: 296, mean: 295 }, native: { min: 25, max: 49, mean: 36 }, swap: { min: 0, max: 34, mean: 19 } },
      play2_start: { totalPss: { min: 528, max: 538, mean: 534 }, native: { min: 225, max: 248, mean: 236 }, swap: { min: 0, max: 33, mean: 19 } },
      win2_early: { totalPss: { min: 551, max: 560, mean: 556 }, native: { min: 225, max: 238, mean: 232 }, swap: { min: 13, max: 34, mean: 23 } },
      win2_done: { totalPss: { min: 490, max: 501, mean: 496 }, native: { min: 221, max: 222, mean: 222 }, swap: { min: 33, max: 35, mean: 34 } },
      home2: { totalPss: { min: 296, max: 297, mean: 297 }, native: { min: 25, max: 26, mean: 26 }, swap: { min: 33, max: 35, mean: 34 } },
      play3_start: { totalPss: { min: 535, max: 539, mean: 536 }, native: { min: 224, max: 226, mean: 225 }, swap: { min: 33, max: 36, mean: 34 } },
      win3_early: { totalPss: { min: 549, max: 553, mean: 551 }, native: { min: 223, max: 226, mean: 225 }, swap: { min: 33, max: 36, mean: 35 } },
      win3_done: { totalPss: { min: 497, max: 520, mean: 508 }, native: { min: 228, max: 234, mean: 231 }, swap: { min: 29, max: 32, mean: 31 } },
      home3: { totalPss: { min: 304, max: 314, mean: 310 }, native: { min: 30, max: 34, mean: 32 }, swap: { min: 29, max: 33, mean: 31 } },
      home_final: { totalPss: { min: 309, max: 316, mean: 314 }, native: { min: 30, max: 33, mean: 32 }, swap: { min: 29, max: 32, mean: 31 } },
    },
  },
]
