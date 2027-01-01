// THIS FILE IS GENERATED! DO NOT EDIT!
"use strict"

const fs = require("fs")
const sqlite3 = require("better-sqlite3")
// const data = require("./data.js")

/* {{{ js/common/constants.js */
const ROLES = ["Japan", "Allies"]

const SOUTH_PACIFIC_SCENARIO = 0
const FULL_CAMPAIGN_SCENARIO = 1
const YEAR_1942_SCENARIO = 2
const YEAR_1942_1943_SCENARIO = 3
const YEAR_1942_1944 = 4
const SHORT_CAMPAIGN_SCENARIO = 5
const YEAR_1943_SCENARIO = 6
const YEAR_1944_SCENARIO = 9
const EVEN_SHORT_CAMPAIGN_SCENARIO = 8
const BURMA_SCENARIO = 10

const CAMPAIGN_SCENARIOS = [FULL_CAMPAIGN_SCENARIO, SHORT_CAMPAIGN_SCENARIO, EVEN_SHORT_CAMPAIGN_SCENARIO]

const JP = 0
const AP = 1

const SEASONS = ["Jan-Apr", "May-Aug", "Sep-Dec"]

//cards
const EC = 0 //Event card
const OC = 1 //Offensive card

//replacements
const NAVAl_REP = 0
const AIR_REP = 1
const GROUND_REP = 2
const CHINESE_REP = 3
const COMMONWEALTH_REP = 4

//card types
const POLITICAL = 1
const RESOURCE = 2
const COUNTER_OFFENSIVE = 3
const MILITARY = 4
const INTELLIGENCE = 5
const REACTION = 6
const CANCEL = 7


//reaction types
const BEFORE_COMBAT = 1
const AFTER_COMBAT = 2

//Move types
const ANY_MOVE = 0
const STRAT_MOVE = 1 << 0
const NAVAL_MOVE = 1 << 1
const GROUND_MOVE = 1 << 2
const AMPH_MOVE = 1 << 3
const AIR_STRAT_MOVE = 1 << 4
const AIR_MOVE = 1 << 5
const BARGES_MOVE = 1 << 6
const POST_BATTLE_MOVE = 1 << 7
const REACTION_MOVE = 1 << 8
const AIR_EXTENDED_MOVE = 1 << 9
const AVOID_ZOI = 1 << 11
const ORGANIC_ONLY = 1 << 12
const GROUND_DISENGAGEMENT = 1 << 13
const MANUAL_MOVEMENT = 1 << 14
const VIOLATE_ZOI = 1 << 15

//Offensive stages
const EVENT_STAGE = 13
const ATTACK_STAGE = 1 << 10
const REACTION_STAGE = REACTION_MOVE
const BATTLE_STAGE = 2
const POST_BATTLE_STAGE = POST_BATTLE_MOVE
const EMERGENCY_STAGE = 14

//Intelligence
const SURPRISE = 1
const INTERCEPT = 2
const AMBUSH = 3


//B29 status
const B29_REPLACED = 1
const B29_BOMBED = 2


const SUPPLY_PORT_RANGE = 4 * 2 //ground movement points count with multiplier

// Hex supply status flags
const JP_ZOI = 1 << 0
const AP_ZOI = 1 << 1
const JP_ZOI_NTRL = 1 << 2
const AP_ZOI_NTRL = 1 << 3
const JP_ZOI_DISABLED = 1 << 4
const AP_ZOI_DISABLED = 1 << 5
const JP_AIR_UNITS = 1 << 6
const AP_AIR_UNITS = 1 << 7
const JP_GROUND_UNITS = 1 << 8
const AP_GROUND_UNITS = 1 << 9
const JP_NAVAL_UNITS = 1 << 10
const AP_NAVAL_UNITS = 1 << 11
const JP_HQ_UNITS = 1 << 12
const AP_HQ_UNITS = 1 << 13
const TRANSPORT_ROUTE_DISABLED = 1 << 14
const JP_SUPPLY_PORT = 1 << 15
const AP_SUPPLY_PORT = 1 << 16
const JP_SUPPLIED_HEX = 1 << 17
const BR_SUPPLIED_HEX = 1 << 18
const JOINT_SUPPLIED_HEX = 1 << 19
const US_SUPPLIED_HEX = 1 << 20
const JP_SUPPLY_AIRFIELD = 1 << 21
const AP_SUPPLY_AIRFIELD = 1 << 22
const HEX_TEMP_FLAG1 = 1 << 25
const HEX_TEMP_FLAG2 = 1 << 26
const HEX_TEMP_FLAG3 = 1 << 27

const POSSIBLE_ZOI = JP_ZOI | JP_ZOI_DISABLED
const JP_UNITS = JP_AIR_UNITS | JP_GROUND_UNITS | JP_NAVAL_UNITS | JP_HQ_UNITS
const AP_UNITS = JP_UNITS << 1
const JP_GA_UNITS = JP_AIR_UNITS | JP_GROUND_UNITS
const JP_GAH_UNITS = JP_AIR_UNITS | JP_GROUND_UNITS | JP_HQ_UNITS
const NON_SUPPLY_MASK = [...Array(9).keys()].reduce((a, b) => a + Math.pow(2, b + 6), 0)
const CLEAN_UNITS_MASK = [...Array(26).keys()].filter(a => a < 6 || a > 13).reduce((a, b) => a + Math.pow(2, b), 0)
const CLEAN_ATTACK_ZONE_MASK = [...Array(26).keys()].reduce((a, b) => a + Math.pow(2, b - 1), 0)
const AP_SUPPLIED_HEX = (BR_SUPPLIED_HEX | JOINT_SUPPLIED_HEX | US_SUPPLIED_HEX)
const CLEAN_ALL_MASK = 0

const LAST_BOARD_HEX = 1478
const NON_PLACED_BOX = 1481
const ELIMINATED_BOX = 1482
const DELAYED_BOX = 1483
const CHINA_BOX = 1479
const PERM_ELIMINATED = 1485
const AP_REINF = 1486
const JP_REINF = 1487
const NOT_USED = 1488
const TURN_BOX = 1490
const TUNNEL_BOX = 1600

const ON_MAP_PLACE = [CHINA_BOX, AP_REINF, JP_REINF]


//Regions
const KWAI_HQ_MOD = ["NIndia", "Burma", "Ceylon"]

//hexes
const AIR_FERRY = hex_to_int(5408)
const FRENCH_FRIGATE_SHOALS = hex_to_int(5508)
const MORESBY = hex_to_int(3823)
const WEST_HONSHU = hex_to_int(3606)
const KWAI_BRIDGE = hex_to_int(2108)
const KWAI_BRIDGE_1 = hex_to_int(2109)
const AKYAB = hex_to_int(2006)
const MANDALAY = hex_to_int(2106)
const IMPHAL = hex_to_int(2105)
const LEDO = hex_to_int(2205)
const RANGOON = hex_to_int(2008)
const JARHAT = hex_to_int(2104)
const DACCA = hex_to_int(1905)
const MADRAS = hex_to_int(1406)
const KUNMING = hex_to_int(2407)
const TOKYO = hex_to_int(3706)
const VOGELKOP = hex_to_int(3219)
const GUADALCANAL = hex_to_int(4423)
const RABAUL = hex_to_int(4021)
const TRUK = hex_to_int(4017)
const SINGAPORE = hex_to_int(2015)
const MANILA = hex_to_int(2813)
const PALAU = hex_to_int(3416)
const ATTU = hex_to_int(4600)
const OAHU = hex_to_int(5808)
const HARBIN = hex_to_int(3302)
const MUKDEN = hex_to_int(3303)
const TOKYO_AIR_BASES = [3307, 3704, 3407, 3506, 3507, 3607, 3706, 3705, 3305, 3306, 3303, 3209, 3709].map(h => hex_to_int(h))
const SAIGON = hex_to_int(2212)
const CALCUTTA = hex_to_int(1805)

const MANCHURIA_1 = hex_to_int(3302)
const MANCHURIA_2 = hex_to_int(3303)

const NEW_HEBRIDES = [4825, 4826, 4828, 4926].map(h => hex_to_int(h))
const COM_REPLACEMENT_POINTS = [1307, 1308, 2114, 2709, 3727].map(h => hex_to_int(h))
const CHINA_COAST = [2508, 2609, 2709, 2809, 2908, 3007, 3105, 3104, 3305, 3306].map(h => hex_to_int(h))

/* }}} */
/* {{{ js/common/data.js */
/* {{{ js/common/data_pieces.js */
const pieces = [
    {},
    {
        id: "army_jp_g_mainland",
        "faction": JP,
        "name": "Japanese Home Islands garrison",
        "short": "Intrinsic 12-12",
        "counter": "yellow unit garrison_jp",
        "class": "ground",
        "service": "army",
        "garrison": true,
        "notreplaceable": true,
        "start_reduced": true,
        "size": 4,
        "cf": 12,
        "lf": 12,
        "rcf": 12,
    },
    {
        id: "army_jp_g_1",
        "faction": JP,
        "name": "Japanese garrison",
        "short": "Intrinsic 9-12",
        "counter": "yellow unit garrison_cn",
        "class": "ground",
        "service": "army",
        "garrison": true,
        "notreplaceable": true,
        "start_reduced": true,
        "size": 4,
        "cf": 9,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_g_2",
        "faction": JP,
        "name": "Japanese garrison",
        "short": "Intrinsic 9-12",
        "counter": "yellow unit garrison_cn",
        "class": "ground",
        "service": "army",
        "garrison": true,
        "notreplaceable": true,
        "start_reduced": true,
        "size": 4,
        "cf": 9,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_g_3",
        "faction": JP,
        "name": "Japanese garrison",
        "short": "Intrinsic 9-12",
        "counter": "yellow unit garrison_cn",
        "class": "ground",
        "service": "army",
        "garrison": true,
        "notreplaceable": true,
        "start_reduced": true,
        "size": 4,
        "cf": 9,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "hq_jp_cy",
        "faction": JP,
        "name": "Combined Fleet HQ (Yamamoto)",
        "short": "Comb Fleet HQ(Y)",
        "counter": "ltyellow unit small_units_ltyellow unit_ix_2",
        "class": "hq",
        "cr": 13,
        "cm": 3,
        "start": 3407
    },
    {
        id: "hq_jp_ss",
        "faction": JP,
        "name": "South Seas HQ",
        "counter": "ltyellow unit small_units_ltyellow unit_ix_1",
        "class": "hq",
        "cr": 12,
        "cm": 2,
        "start": 4017
    },
    {
        id: "hq_jp_s",
        "faction": JP,
        "name": "South HQ",
        "counter": "ltyellow unit small_units_ltyellow unit_ix_3",
        "class": "hq",
        "cr": 13,
        "cm": 1,
        "start": 2212
    },
    {
        id: "hq_jp_co",
        "faction": JP,
        "name": "Combined Fleet HQ (Ozawa)",
        "short": "Comb Fleet HQ(O)",
        "counter": "ltyellow unit small_units_ltyellow unit_ix_4",
        "class": "hq",
        "cr": 12,
        "cm": 2,
    },
    {
        id: "akagi",
        "faction": JP,
        "name": "Akagi",
        "class": "naval",
        "type": "cv",
        "counter": "white unit big_units_white big unit_ix_10",
        "cf": 12,
        "lf": 12,
        "br": 3,
        "rcf": 8,
        "notreplaceable": true,
        "start": 3705
    },
    {
        id: "soryu",
        "faction": JP,
        "name": "Soryu",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_12",
        "type": "cv",
        "cf": 10,
        "lf": 12,
        "br": 3,
        "rcf": 7,
        "notreplaceable": true,
        "start": 3705
    },
    {
        id: "shokaku",
        "faction": JP,
        "name": "Shokaku",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_13",
        "type": "cv",
        "cf": 14,
        "lf": 12,
        "br": 3,
        "rcf": 9,
        "notreplaceable": true,
        "start": 3705
    },
    {
        id: "zuiho",
        "faction": JP,
        "name": "Zuiho",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_16",
        "type": "cvl",
        "cf": 8,
        "lf": 8,
        "br": 3,
        "rcf": 6,
        "notreplaceable": true,
        "start": 3407
    },
    {
        id: "ryujo",
        "faction": JP,
        "name": "Ryujo",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_4",
        "type": "cvl",
        "cf": 6,
        "lf": 8,
        "br": 3,
        "rcf": 3,
        "notreplaceable": true,
        "start": 3416
    }, {
        id: "nagato",
        "faction": JP,
        "name": "Nagato",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_15",
        "type": "bb",
        "cf": 20,
        "lf": 14,
        "rcf": 10,
        "notreplaceable": true,
        "start": 3407
    }, {
        id: "hiei",
        "faction": JP,
        "name": "Hiei",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_14",
        "type": "bb",
        "cf": 17,
        "lf": 14,
        "rcf": 9,
        "notreplaceable": true,
        "start": 3705
    }, {
        id: "kongo",
        "faction": JP,
        "name": "Kongo",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_19",
        "type": "bb",
        "cf": 13,
        "lf": 14,
        "rcf": 7,
        "notreplaceable": true,
        "start": 2909
    }, {
        id: "aoba",
        "faction": JP,
        "name": "Aoba",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_17",
        "type": "ca",
        "organic": true,
        "cf": 12,
        "lf": 10,
        "rcf": 7,
        "notreplaceable": true,
        "start": 4017
    }, {
        id: "mogami",
        "faction": JP,
        "name": "Mogami",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_5",
        "type": "ca",
        "organic": true,
        "cf": 12,
        "lf": 10,
        "rcf": 7,
        "notreplaceable": true,
        "start": 2311
    },
    {
        id: "takao",
        "faction": JP,
        "name": "Takao",
        "class": "naval",
        "notreplaceable": true,
        "counter": "white unit big_units_white big unit_ix_1",
        "start": 2909,
        "type": "ca",
        "organic": true,
        "cf": 12,
        "lf": 10,
        "rcf": 7,
    },
    {
        id: "nachi",
        "faction": JP,
        "name": "Nachi",
        "class": "naval",
        "notreplaceable": true,
        "counter": "white unit big_units_white big unit_ix_3",
        "start": 3416,
        "type": "ca",
        "organic": true,
        "cf": 10,
        "lf": 10,
        "rcf": 6,
    },
    {
        id: "kamikaze",
        "faction": JP,
        "name": "Kamikaze",
        "class": "naval",
        "notreplaceable": true,
        "counter": "white unit big_units_white big unit_ix_18",
        "start": 4017,
        "type": "apd",
        "organic": true,
        "cf": 8,
        "lf": 8,
        "rcf": 4,
    },
    {
        id: "tenyru",
        "faction": JP,
        "name": "Tenryu",
        "class": "naval",
        "notreplaceable": true,
        "counter": "white unit big_units_white big unit_ix_2",
        "start": 4715,
        "type": "cl",
        "organic": true,
        "cf": 4,
        "lf": 8,
        "rcf": 3,
    },
    {
        id: "air_jp_21",
        "faction": JP,
        "name": "21st Air Flotilla",
        "short": "21 Flot",
        "counter": "white unit small_units_white unit_ix_11",
        "class": "air",
        "service": "navy",
        "notreplaceable": true,
        "start": 3009,
        "cf": 16,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 8,
    },
    {
        id: "air_jp_22",
        "faction": JP,
        "name": "22nd Air Flotilla",
        "short": "22 Flot",
        "counter": "white unit small_units_white unit_ix_12",
        "class": "air",
        "service": "navy",
        "notreplaceable": true,
        "start": 2212,
        "cf": 20,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 10,
    },
    {
        id: "air_jp_23",
        "faction": JP,
        "name": "23rd Air Flotilla",
        "short": "23 Flot",
        "counter": "white unit small_units_white unit_ix_13",
        "class": "air",
        "service": "navy",
        "notreplaceable": true,
        "start": 3009,
        "cf": 16,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 8,
    },
    {
        id: "air_jp_24",
        "faction": JP,
        "name": "24th Air Flotilla",
        "short": "24 Flot",
        "counter": "white unit small_units_white unit_ix_14",
        "class": "air",
        "service": "navy",
        "notreplaceable": true,
        "start": 4715,
        "cf": 10,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 5,
    },
    {
        id: "army_jp_1sn",
        "faction": JP,
        "name": "1st SNLF Brigade",
        "short": "1SN Bde",
        "counter": "white unit small_units_white unit_ix_3",
        "class": "ground",
        "service": "navy",
        "notreplaceable": true,
        "start": 2909,
        "size": 1,
        "cf": 4,
        "lf": 6,
        "rcf": 2,
        "organic": true,
    },
    {
        id: "army_jp_2sn",
        "faction": JP,
        "name": "2nd SNLF Brigade",
        "short": "2SN Bde",
        "counter": "white unit small_units_white unit_ix_4",
        "class": "ground",
        "service": "navy",
        "notreplaceable": true,
        "start": 2311,
        "size": 1,
        "cf": 4,
        "lf": 6,
        "rcf": 2,
        "organic": true,
    },
    {
        id: "army_jp_3sn",
        "faction": JP,
        "name": "3rd SNLF Brigade",
        "short": "3SN Bde",
        "counter": "white unit small_units_white unit_ix_5",
        "class": "ground",
        "service": "navy",
        "notreplaceable": true,
        "start": 4017,
        "size": 1,
        "cf": 4,
        "lf": 6,
        "rcf": 2,
        "organic": true,
    },
    {
        id: "army_jp_4sn",
        "faction": JP,
        "name": "4th SNLF Brigade",
        "short": "4SN Bde",
        "counter": "white unit small_units_white unit_ix_7",
        "class": "ground",
        "service": "navy",
        "notreplaceable": true,
        "start": 4715,
        "size": 1,
        "cf": 4,
        "lf": 6,
        "rcf": 2,
        "organic": true,
    },
    {
        id: "army_jp_ss",
        "faction": JP,
        "name": "South Seas Brigade",
        "short": "SS Bde",
        "counter": "white unit small_units_white unit_ix_6",
        "class": "ground",
        "service": "navy",
        "notreplaceable": true,
        "start": 4017,
        "size": 1,
        "cf": 6,
        "lf": 6,
        "rcf": 3,
        "organic": true,
    },
    {
        id: "army_jp_kor",
        "faction": JP,
        "name": "Korean Army",
        "short": "Kor Army",
        "counter": "yellow unit small_units_yellow unit_ix_20",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "start": 3305,
        "size": 4,
        "cf": 18,
        "lf": 18,
        "rcf": 9,
    },
    {
        id: "army_jp_ed",
        "faction": JP,
        "name": "Eastern District Army",
        "short": "ED Army",
        "counter": "yellow unit small_units_yellow unit_ix_3",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "start": 3706,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_14",
        "faction": JP,
        "name": "14th Army",
        "counter": "yellow unit small_units_yellow unit_ix_18",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "start": 2909,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_15",
        "faction": JP,
        "name": "15th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_12",
        "start": 2211,
        "size": 4,
        "cf": 20,
        "lf": 12,
        "rcf": 10,
    },
    {
        id: "army_jp_16",
        "faction": JP,
        "name": "16th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_21",
        "start": 3416,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_17",
        "faction": JP,
        "name": "17th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_16",
        "start": 2708,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_18",
        "faction": JP,
        "name": "18th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_4",
        "start": 3706,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_19",
        "faction": JP,
        "name": "19th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_19",
        "start": 3209,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_25",
        "faction": JP,
        "name": "25th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_14",
        "start": 2509,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_27",
        "faction": JP,
        "name": "27th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_1",
        "start": 3704,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_35",
        "faction": JP,
        "name": "35th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_17",
        "start": 3007,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_38",
        "faction": JP,
        "name": "38th Army",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "counter": "yellow unit small_units_yellow unit_ix_2",
        "start": 2211,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "air_jp_1",
        "faction": JP,
        "name": "1st Air Division",
        "short": "1AD",
        "class": "air",
        "service": "army",
        "notreplaceable": true,
        "counter": "yellow unit small_units_yellow_air unit_ix_1",
        "start": 3706,
        "cf": 20,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 10,
    },
    {
        id: "air_jp_2",
        "faction": JP,
        "name": "2nd Air Division",
        "short": "2AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_2",
        "class": "air",
        "service": "army",
        "notreplaceable": true,
        "start": 3004,
        "cf": 20,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 10,
    },
    {
        id: "air_jp_3",
        "faction": JP,
        "name": "3rd Air Division",
        "short": "3AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_3",
        "class": "air",
        "service": "army",
        "notreplaceable": true,
        "start": 3607,
        "cf": 20,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 10,
    },
    {
        id: "air_jp_4",
        "faction": JP,
        "name": "4th Air Division",
        "short": "4AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_4",
        "class": "air",
        "service": "army",
        "notreplaceable": true,
        "start": 3607,
        "cf": 20,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 10,
    },
    {
        id: "air_jp_5",
        "faction": JP,
        "name": "5th Air Division",
        "short": "5AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_5",
        "class": "air",
        "service": "army",
        "notreplaceable": true,
        "start": 2909,
        "cf": 22,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 11,
    },
    {
        id: "air_jp_25",
        "faction": JP,
        "name": "25th Air Flotilla",
        "short": "25 Flot",
        "counter": "white unit small_units_white unit_ix_15",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 2,
        "cf": 10,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 5,
    },
    {
        id: "air_jp_26",
        "faction": JP,
        "name": "26th Air Flotilla",
        "short": "26 Flot",
        "counter": "white unit small_units_white unit_ix_16",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 3,
        "cf": 10,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 5,
    },
    {
        id: "air_jp_27",
        "faction": JP,
        "name": "27th Air Flotilla",
        "short": "27 Flot",
        "counter": "white unit small_units_white unit_ix_17",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 4,
        "cf": 10,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 5,
    },
    {
        id: "air_jp_28",
        "faction": JP,
        "name": "28th Air Flotilla",
        "short": "28 Flot",
        "counter": "white unit small_units_white unit_ix_18",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 5,
        "cf": 10,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 5,
    },
    {
        id: "air_jp_50",
        "faction": JP,
        "name": "50th Air Flotilla",
        "short": "50 Flot",
        "counter": "white unit small_units_white unit_ix_19",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 6,
        "cf": 8,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 4,
    },
    {
        id: "air_jp_51",
        "faction": JP,
        "name": "51st Air Flotilla",
        "short": "51 Flot",
        "counter": "white unit small_units_white unit_ix_20",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 6,
        "cf": 8,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 4,
    },
    {
        id: "air_jp_61",
        "faction": JP,
        "name": "61st Air Flotilla",
        "short": "61 Flot",
        "counter": "white unit small_units_white unit_ix_1",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 8,
        "cf": 8,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 4,
    },
    {
        id: "air_jp_62",
        "faction": JP,
        "name": "62nd Air Flotilla",
        "short": "62 Flot",
        "counter": "white unit small_units_white unit_ix_2",
        "class": "air",
        "service": "navy",
        "rptype": "jp_air",
        "reinforcement": 8,
        "cf": 8,
        "lf": 10,
        "br": 3,
        "ebr": 5,
        "rcf": 4,
    },
    {
        id: "air_jp_t",
        "faction": JP,
        "name": "Tainan Air Unit",
        "short": "T Air",
        "counter": "yellow unit small_units_yellow_air unit_ix_13",
        "class": "air",
        "service": "army",
        "notreplaceable": true,
        "parenthetical": true,
        "cf": 8,
        "lf": 10,
        "br": 4,
        "ebr": 5,
        "rcf": 6,
    },
    {
        id: "air_jp_6",
        "faction": JP,
        "name": "6th Air Division",
        "short": "6AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_6",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 3,
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_jp_7",
        "faction": JP,
        "name": "7th Air Division",
        "short": "7AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_7",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 4,
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_jp_8",
        "faction": JP,
        "name": "8th Air Division",
        "short": "8AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_8",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 5,
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_jp_9",
        "faction": JP,
        "name": "9th Air Division",
        "short": "9AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_9",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 6,
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_jp_10",
        "faction": JP,
        "name": "10th Air Division",
        "short": "10AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_10",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 7,
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_jp_11",
        "faction": JP,
        "name": "11th Air Division",
        "short": "11AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_11",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 8,
        "cf": 6,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 3,
    },
    {
        id: "air_jp_12",
        "faction": JP,
        "name": "12th Air Division",
        "short": "12AD",
        "counter": "yellow unit small_units_yellow_air unit_ix_12",
        "class": "air",
        "service": "army",
        "rptype": "jp_air",
        "reinforcement": 9,
        "cf": 6,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 3,
    },
    {
        id: "army_jp_28",
        "faction": JP,
        "name": "28th Army",
        "counter": "yellow unit small_units_yellow unit_ix_5",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 2,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_31",
        "faction": JP,
        "name": "31st Army",
        "counter": "yellow unit small_units_yellow unit_ix_6",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 3,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_37",
        "faction": JP,
        "name": "37th Army",
        "counter": "yellow unit small_units_yellow unit_ix_7",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 4,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_33",
        "faction": JP,
        "name": "33rd Army",
        "counter": "yellow unit small_units_yellow unit_ix_8",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 5,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_2",
        "faction": JP,
        "name": "2nd Army",
        "counter": "yellow unit small_units_yellow unit_ix_9",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 7,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_29",
        "faction": JP,
        "name": "29th Army",
        "counter": "yellow unit small_units_yellow unit_ix_10",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 8,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_32",
        "faction": JP,
        "name": "32nd Army",
        "counter": "yellow unit small_units_yellow unit_ix_11",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 9,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_36",
        "faction": JP,
        "name": "36th Army",
        "counter": "yellow unit small_units_yellow unit_ix_15",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 10,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "army_jp_39",
        "faction": JP,
        "name": "39th Army",
        "counter": "yellow unit small_units_yellow unit_ix_13",
        "class": "ground",
        "service": "army",
        "rptype": "jp_ground",
        "reinforcement": 10,
        "start_reduced": true,
        "size": 4,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
    },
    {
        id: "yamato",
        "faction": JP,
        "name": "Yamato",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_6",
        "type": "bb",
        "cf": 18,
        "lf": 18,
        "rcf": 9,
        "reinforcement": 2,
        "rptype": "jp_navy",
        "start_reduced": true,
    },
    {
        id: "junyo",
        "faction": JP,
        "name": "Junyo",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_7",
        "type": "cv",
        "cf": 8,
        "lf": 8,
        "br": 3,
        "rcf": 6,
        "reinforcement": 3,
        "rptype": "jp_navy",
    },
    {
        id: "kaiyo",
        "faction": JP,
        "name": "Kaiyo",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_8",
        "type": "cve",
        "cf": 8,
        "lf": 8,
        "br": 3,
        "rcf": 6,
        "reinforcement": 7,
        "start_reduced": true,
        "rptype": "jp_navy",
    },
    {
        id: "taiho",
        "faction": JP,
        "name": "Taiho",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_9",
        "type": "cv",
        "cf": 10,
        "lf": 12,
        "br": 3,
        "rcf": 7,
        "reinforcement": 8,
        "rptype": "jp_navy",
    },
    {
        id: "amagi",
        "faction": JP,
        "name": "Amagi",
        "class": "naval",
        "counter": "white unit big_units_white big unit_ix_11",
        "type": "cvl",
        "cf": 8,
        "lf": 8,
        "br": 3,
        "rcf": 6,
        "reinforcement": 9,
        "rptype": "jp_navy",
    },
    {
        id: "hq_ap_c",
        "faction": AP,
        "name": "Central Pacific HQ",
        "short": "C Pac HQ",
        "counter": "turquoise unit small_units_turquoise unit_ix_1",
        "class": "hq",
        "service": "us",
        "cr": 25,
        "cm": 3,
        "start": 5808
    },
    {
        id: "hq_ap_sw",
        "faction": AP,
        "name": "South West Pacific HQ",
        "short": "SW Pac HQ",
        "counter": "turquoise unit small_units_turquoise unit_ix_2",
        "class": "hq",
        "service": "us",
        "cr": 20,
        "cm": 2,
        "start": 2813
    },
    {
        id: "hq_ap_sg",
        "faction": AP,
        "name": "South Pacific HQ (Ghormley)",
        "short": "S Pac HQ(G)",
        "counter": "turquoise unit small_units_turquoise unit_ix_3",
        "class": "hq",
        "service": "us",
        "cr": 7,
        "cm": 1,
        "reinforcement": 3,
    },
    {
        id: "hq_ap_sh",
        "faction": AP,
        "name": "South Pacific HQ (Halsey)",
        "short": "S Pac HQ(H)",
        "counter": "turquoise unit small_units_turquoise unit_ix_4",
        "class": "hq",
        "service": "us",
        "cr": 10,
        "cm": 3,
    },
    {
        id: "hq_ap_m",
        "faction": AP,
        "name": "Malaya HQ",
        "counter": "beige unit small_units_beige unit_ix_4",
        "class": "hq",
        "service": "br",
        "cr": 5,
        "cm": 1,
        "start": 2015,
        "notreplaceable": true,
    },
    {
        id: "hq_ap_seac",
        "faction": AP,
        "name": "SEAC HQ",
        "counter": "beige unit small_units_beige unit_ix_5",
        "class": "hq",
        "service": "br",
        "cr": 10,
        "cm": 1,
        "reinforcement": 2,
    },
    {
        id: "hq_ap_abda",
        "faction": AP,
        "name": "ABDA HQ",
        "counter": "dkblue unit small_units_dkblue unit_ix_1",
        "class": "hq",
        "service": "joint",
        "cr": 12,
        "cm": 1,
        "notreplaceable": true,
    },
    {
        id: "hq_ap_anzac",
        "faction": AP,
        "name": "ANZAC HQ",
        "counter": "dkblue unit small_units_dkblue unit_ix_2",
        "class": "hq",
        "service": "joint",
        "cr": 10,
        "cm": 1,
        "reinforcement": 3,
    },
    {
        id: "lexington",
        "faction": AP,
        "name": "Lexington",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "counter": "blue unit big_units_blue big unit_ix_3",
        "cf": 12,
        "lf": 12,
        "br": 2,
        "rcf": 8,
        "rptype": "us_navy",
        "start": 5410,
        "start_reduced": true,
    },
    {
        id: "enterprise",
        "faction": AP,
        "name": "Enterprise",
        "counter": "blue unit big_units_blue big unit_ix_4",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 12,
        "lf": 12,
        "br": 2,
        "rcf": 8,
        "rptype": "us_navy",
        "start": 5809,
        "start_reduced": true,
    },
    {
        id: "mdca",
        "faction": AP,
        "name": "Maryland / California",
        "short": "MD/CA",
        "class": "naval",
        "counter": "blue unit big_units_blue big unit_ix_5",
        "type": "bb",
        "service": "navy",
        "start": 5808,
        "cf": 15,
        "lf": 10,
        "rcf": 9,
        "notreplaceable": true,
    },
    {
        id: "orleans",
        "faction": AP,
        "name": "New Orleans",
        "class": "naval",
        "counter": "blue unit big_units_blue big unit_ix_7",
        "type": "ca",
        "service": "navy",
        "start": 5808,
        "cf": 9,
        "lf": 8,
        "rcf": 6,
        "notreplaceable": true,
    },
    {
        id: "casia",
        "faction": AP,
        "name": "US Asia (Cruiser)",
        "short": "Asia",
        "counter": "blue unit big_units_blue big unit_ix_2",
        "class": "naval",
        "type": "ca",
        "service": "navy",
        "start": 3014,
        "cf": 4,
        "lf": 6,
        "rcf": 2,
        "notreplaceable": true,
    },
    {
        id: "dasia",
        "faction": AP,
        "name": "US Asia (Destroyer)",
        "short": "Asia",
        "counter": "blue unit big_units_blue big unit_ix_1",
        "class": "naval",
        "type": "dd",
        "service": "navy",
        "start": 2616,
        "cf": 2,
        "lf": 4,
        "rcf": 1,
        "notreplaceable": true,
    },
    {
        id: "forcez",
        "faction": AP,
        "name": "Force Z",
        "counter": "beige unit big_units_beige big unit_ix_1",
        "class": "naval",
        "service": "br",
        "type": "bb",
        "start": 2015,
        "cf": 8,
        "lf": 10,
        "rcf": 4,
        "notreplaceable": true,
    },
    {
        id: "exeter",
        "faction": AP,
        "name": "Exeter",
        "counter": "beige unit big_units_beige big unit_ix_3",
        "class": "naval",
        "service": "br",
        "type": "ca",
        "start": 1307,
        "cf": 5,
        "lf": 8,
        "rcf": 3,
        "notreplaceable": true,
    },
    {
        id: "kent",
        "faction": AP,
        "name": "Kent",
        "class": "naval",
        "counter": "beige unit big_units_beige big unit_ix_2",
        "service": "au",
        "type": "ca",
        "start": 3727,
        "cf": 3,
        "lf": 8,
        "rcf": 2,
        "notreplaceable": true,
    },
    {
        id: "dutch",
        "faction": AP,
        "name": "Dutch",
        "class": "naval",
        "counter": "orange unit big_units_orange big unit_ix_1",
        "service": "du",
        "type": "cl",
        "start": 2019,
        "cf": 3,
        "lf": 8,
        "rcf": 2,
        "notreplaceable": true,
    },
    {
        id: "air_ap_211",
        "faction": AP,
        "name": "Marine Fighter Attack Squadron 211",
        "short": "VMF-211",
        "counter": "blue unit small_units_blue unit_ix_1",
        "class": "air",
        "service": "navy",
        "parenthetical": true,
        "notreplaceable": true,
        "start_reduced": true,
        "start": 4612,
        "cf": 1,
        "lf": 8,
        "rcf": 1,
        "br": 2,
        "ebr": 4,
    },
    {
        id: "air_ap_feaf",
        "faction": AP,
        "name": "Far East Air Force (US)",
        "short": "FEAF",
        "counter": "green unit small_units_green_air unit_ix_1",
        "class": "air",
        "service": "army",
        "parenthetical": true,
        "notreplaceable": true,
        "start": 2812,
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_ap_19_lrb",
        "faction": AP,
        "name": "19th Bomber Group",
        "short": "19 BG LRB",
        "counter": "green unit small_units_green_air unit_ix_2",
        "class": "air",
        "service": "army",
        "type": "lrb",
        "notreplaceable": true,
        "start": 2812,
        "cf": 2,
        "lf": 9,
        "br": 6,
        "rcf": 1,
    },
    {
        id: "air_ap_7",
        "faction": AP,
        "name": "7th Air Force",
        "short": "7AF",
        "class": "air",
        "service": "army",
        "counter": "green unit small_units_green_air unit_ix_3",
        "rptype": "ap_air",
        "start": 5808,
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
    },
    {
        id: "air_ap_7_lrb",
        "faction": AP,
        "name": "7th Air Force (LRB)",
        "short": "7AF LRB",
        "counter": "green unit small_units_green_air unit_ix_4",
        "class": "air",
        "service": "army",
        "type": "lrb",
        "rptype": "ap_air",
        "start": 5808,
        "cf": 4,
        "lf": 10,
        "br": 6,
        "ebr": 6,
        "rcf": 2,
    },
    {
        id: "air_ap_avg",
        "faction": AP,
        "name": "The American Volunteer Groups",
        "short": "AVG",
        "counter": "green unit small_units_green_air unit_ix_16",
        "class": "air",
        "service": "army",
        "parenthetical": true,
        "notreplaceable": true,
        "start": 2008,
        "cf": 6,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
    },
    {
        id: "air_ap_du",
        "faction": AP,
        "name": "Royal Netherlands East Indies Army Air Force",
        "short": "Dut Air",
        "counter": "orange unit small_units_orange unit_ix_1",
        "class": "air",
        "service": "du",
        "parenthetical": true,
        "notreplaceable": true,
        "start": 2019,
        "cf": 7,
        "lf": 9,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_ap_fe",
        "faction": AP,
        "name": "Far East Air Force (RAF)",
        "short": "FE Air",
        "counter": "beige unit small_units_beige_air unit_ix_3",
        "class": "air",
        "service": "br",
        "parenthetical": true,
        "notreplaceable": true,
        "start": 1905,
        "cf": 7,
        "lf": 9,
        "br": 2,
        "ebr": 4,
        "rcf": 4,
    },
    {
        id: "air_ap_ma",
        "faction": AP,
        "name": "Malayan Air Force (RAF)",
        "short": "MA Air",
        "counter": "beige unit small_units_beige_air unit_ix_4",
        "class": "air",
        "service": "br",
        "parenthetical": true,
        "notreplaceable": true,
        "start": 2015,
        "cf": 6,
        "lf": 9,
        "br": 2,
        "ebr": 4,
        "rcf": 3,
    },
    {
        id: "air_ap_au",
        "faction": AP,
        "name": "Australian Air Force",
        "short": "Aus Air",
        "counter": "beige unit small_units_beige_air unit_ix_5",
        "class": "air",
        "service": "au",
        "parenthetical": true,
        "rptype": "ap_air",
        "start": 3727,
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
    },
    {
        id: "air_ap_14",
        "faction": AP,
        "name": "14th Air Force",
        "short": "14AF",
        "counter": "green unit small_units_green_air unit_ix_15",
        "class": "air",
        "service": "army",
        "rptype": "ap_air",
        "cf": 9,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 6,
    },
    {
        id: "air_ap_10_lrb",
        "faction": AP,
        "name": "10th Air Force (LRB)",
        "short": "10AF LRB",
        "counter": "green unit small_units_green_air unit_ix_5",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "reinforcement": 2,
        "cf": 4,
        "lf": 10,
        "br": 6,
        "rcf": 2,
    },
    {
        id: "air_ap_5_lrb",
        "faction": AP,
        "name": "5th Air Force (LRB)",
        "short": "5AF LRB",
        "counter": "green unit small_units_green_air unit_ix_7",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "reinforcement": 2,
        "cf": 4,
        "lf": 10,
        "br": 6,
        "rcf": 2,
    },
    {
        id: "air_ap_5",
        "faction": AP,
        "name": "5th Air Force",
        "short": "5AF",
        "counter": "green unit small_units_green_air unit_ix_6",
        "class": "air",
        "service": "army",
        "rptype": "ap_air",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
        "reinforcement": 2,
    },
    {
        id: "air_ap_1_maw",
        "faction": AP,
        "name": "1st Marine Aircraft Wing",
        "short": "1 MAW",
        "counter": "blue unit small_units_blue unit_ix_3",
        "class": "air",
        "service": "navy",
        "parenthetical": true,
        "rptype": "ap_air",
        "cf": 6,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 3,
        "reinforcement": 2,
    },
    {
        id: "air_ap_seac",
        "faction": AP,
        "name": "SEAC Air Force",
        "short": "SEAC Air",
        "counter": "beige unit small_units_beige_air unit_ix_1",
        "class": "air",
        "service": "br",
        "rptype": "ap_air",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
        "reinforcement": 2,
    },
    {
        id: "air_ap_seac_lrb",
        "faction": AP,
        "name": "SEAC Air Force (LRB)",
        "short": "SEAC Air LRB",
        "counter": "beige unit small_units_beige_air unit_ix_2",
        "class": "air",
        "type": "lrb",
        "service": "br",
        "rptype": "ap_air",
        "cf": 4,
        "lf": 10,
        "br": 6,
        "rcf": 2,
        "reinforcement": 5,
    },
    {
        id: "air_ap_13_lrb",
        "faction": AP,
        "name": "13th Air Force (LRB)",
        "short": "13AF LRB",
        "counter": "green unit small_units_green_air unit_ix_9",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "reinforcement": 3,
        "cf": 4,
        "lf": 10,
        "br": 6,
        "rcf": 2,
    },
    {
        id: "air_ap_13",
        "faction": AP,
        "name": "13th Air Force",
        "short": "13AF",
        "counter": "green unit small_units_green_air unit_ix_8",
        "class": "air",
        "service": "army",
        "rptype": "ap_air",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
        "reinforcement": 3,
    },
    {
        id: "air_ap_11_lrb",
        "faction": AP,
        "name": "11th Air Force (LRB)",
        "short": "11AF LRB",
        "counter": "green unit small_units_green_air unit_ix_11",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "reinforcement": 3,
        "cf": 4,
        "lf": 10,
        "br": 6,
        "rcf": 2,
    },
    {
        id: "air_ap_11",
        "faction": AP,
        "name": "11th Air Force",
        "short": "11AF",
        "counter": "green unit small_units_green_air unit_ix_10",
        "class": "air",
        "service": "army",
        "rptype": "ap_air",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 5,
        "reinforcement": 3,
    },
    {
        id: "air_ap_14_lrb",
        "faction": AP,
        "name": "14th Air Force (LRB)",
        "short": "14AF LRB",
        "counter": "green unit small_units_green_air unit_ix_12",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "reinforcement": 4,
        "cf": 4,
        "lf": 10,
        "br": 6,
        "rcf": 2,
    },
    {
        id: "air_ap_2_maw",
        "faction": AP,
        "name": "2nd Marine Aircraft Wing",
        "short": "2 MAW",
        "counter": "blue unit small_units_blue unit_ix_4",
        "class": "air",
        "service": "navy",
        "parenthetical": true,
        "rptype": "ap_air",
        "cf": 8,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 6,
        "reinforcement": 4,
    },
    {
        id: "air_ap_3_maw",
        "faction": AP,
        "name": "3rd Marine Aircraft Wing",
        "short": "3 MAW",
        "counter": "blue unit small_units_blue unit_ix_5",
        "class": "air",
        "service": "navy",
        "parenthetical": true,
        "rptype": "ap_air",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "ebr": 4,
        "rcf": 8,
        "reinforcement": 9,
    },
    {
        id: "air_ap_20_bc",
        "faction": AP,
        "name": "XX Bomber Command (B-29)",
        "short": "20BC",
        "counter": "green unit small_units_green_air unit_ix_13",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "cf": 6,
        "lf": 10,
        "br": 8,
        "rcf": 3,
        "reinforcement": 9,
        "b29": 1,
    },
    {
        id: "air_ap_21_bc",
        "faction": AP,
        "name": "XXI Bomber Command (B-29)",
        "short": "21BC",
        "counter": "green unit small_units_green_air unit_ix_14",
        "class": "air",
        "type": "lrb",
        "service": "army",
        "rptype": "ap_air",
        "cf": 6,
        "lf": 10,
        "br": 8,
        "rcf": 3,
        "reinforcement": 10,
        "b29": 4,
    },
    {
        id: "mississippi",
        "faction": AP,
        "name": "Mississippi",
        "short": "Miss",
        "counter": "blue unit big_units_blue big unit_ix_6",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 2,
        "cf": 15,
        "lf": 12,
        "rcf": 7,
        "rptype": "us_navy",
    },
    {
        id: "northampton",
        "faction": AP,
        "name": "Northampton",
        "counter": "blue unit big_units_blue big unit_ix_8",
        "class": "naval",
        "type": "ca",
        "service": "navy",
        "reinforcement": 2,
        "cf": 9,
        "lf": 8,
        "rcf": 6,
        "rptype": "us_navy",
    },
    {
        id: "warspite",
        "faction": AP,
        "name": "Warspite",
        "counter": "beige unit big_units_beige big unit_ix_6",
        "class": "naval",
        "type": "bb",
        "service": "br",
        "reinforcement": 2,
        "cf": 14,
        "lf": 14,
        "rcf": 7,
        "rptype": "com_navy",
    },
    {
        id: "indomitable",
        "faction": AP,
        "name": "Indomitable",
        "counter": "beige unit big_units_beige big unit_ix_5",
        "class": "naval",
        "type": "cv",
        "service": "br",
        "reinforcement": 2,
        "cf": 10,
        "lf": 12,
        "br": 2,
        "rcf": 5,
        "rptype": "com_navy",
    },
    {
        id: "hermes",
        "faction": AP,
        "name": "Hermes",
        "class": "naval",
        "counter": "beige unit big_units_beige big unit_ix_7",
        "type": "cvl",
        "service": "br",
        "reinforcement": 2,
        "cf": 2,
        "lf": 8,
        "br": 2,
        "rcf": 2,
        "notreplaceable": true,
        "start_reduced": true,
    },
    {
        id: "carolina",
        "faction": AP,
        "name": "North Carolina",
        "short": "N. Carolina",
        "counter": "blue unit big_units_blue big unit_ix_10",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 3,
        "cf": 16,
        "lf": 16,
        "rcf": 8,
        "rptype": "us_navy",
    },
    {
        id: "wasp",
        "faction": AP,
        "name": "Wasp",
        "class": "naval",
        "counter": "blue unit big_units_blue big unit_ix_9",
        "type": "cv",
        "service": "navy",
        "cf": 12,
        "lf": 12,
        "br": 2,
        "rcf": 8,
        "rptype": "us_navy",
        "reinforcement": 3,
    },
    {
        id: "washington",
        "faction": AP,
        "name": "Washington",
        "counter": "blue unit big_units_blue big unit_ix_11",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 4,
        "cf": 16,
        "lf": 16,
        "rcf": 8,
        "rptype": "us_navy",
    },
    {
        id: "london",
        "faction": AP,
        "name": "London",
        "class": "naval",
        "counter": "beige unit big_units_beige big unit_ix_8",
        "type": "ca",
        "service": "br",
        "reinforcement": 4,
        "cf": 6,
        "lf": 8,
        "rcf": 3,
        "rptype": "com_navy",
    },
    {
        id: "mass",
        "faction": AP,
        "name": "Massachusetts",
        "short": "Mass",
        "counter": "blue unit big_units_blue big unit_ix_12",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 5,
        "cf": 16,
        "lf": 16,
        "rcf": 8,
        "rptype": "us_navy",
    },
    {
        id: "jacinto",
        "faction": AP,
        "name": "San Jacinto",
        "counter": "blue unit big_units_blue big unit_ix_13",
        "class": "naval",
        "type": "cvl",
        "service": "navy",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "rcf": 7,
        "rptype": "us_navy",
        "reinforcement": 5,
    },
    {
        id: "essex",
        "faction": AP,
        "name": "Essex",
        "class": "naval",
        "counter": "blue unit big_units_blue big unit_ix_14",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 6,
    },
    {
        id: "bunker",
        "faction": AP,
        "name": "Bunker Hill",
        "counter": "blue unit big_units_blue big unit_ix_18",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 6,
    },
    {
        id: "cowpens",
        "faction": AP,
        "name": "Cowpens",
        "counter": "blue unit big_units_blue big unit_ix_17",
        "class": "naval",
        "type": "cvl",
        "service": "navy",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "rcf": 7,
        "rptype": "us_navy",
        "reinforcement": 6,
    },
    {
        id: "belleau",
        "faction": AP,
        "name": "Belleau Wood",
        "counter": "blue unit big_units_blue big unit_ix_15",
        "class": "naval",
        "type": "cvl",
        "service": "navy",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "rcf": 7,
        "rptype": "us_navy",
        "reinforcement": 6,
    },
    {
        id: "sangamon",
        "faction": AP,
        "name": "Sangamon",
        "counter": "blue unit big_units_blue big unit_ix_16",
        "class": "naval",
        "type": "cve",
        "service": "navy",
        "cf": 6,
        "lf": 8,
        "br": 2,
        "rcf": 3,
        "rptype": "us_navy",
        "reinforcement": 6,
    },
    {
        id: "jersey",
        "faction": AP,
        "name": "New Jersey",
        "counter": "blue unit big_units_blue big unit_ix_22",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 7,
        "cf": 16,
        "lf": 16,
        "rcf": 8,
        "rptype": "us_navy",
    },
    {
        id: "franklin",
        "faction": AP,
        "name": "Franklin",
        "counter": "blue unit big_units_blue big unit_ix_21",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 7,
    },
    {
        id: "intrepid",
        "faction": AP,
        "name": "Intrepid",
        "counter": "blue unit big_units_blue big unit_ix_20",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 7,
    },
    {
        id: "bataan",
        "faction": AP,
        "name": "Bataan",
        "class": "naval",
        "counter": "blue unit big_units_blue big unit_ix_19",
        "type": "cvl",
        "service": "navy",
        "cf": 10,
        "lf": 10,
        "br": 2,
        "rcf": 7,
        "rptype": "us_navy",
        "reinforcement": 7,
    },
    {
        id: "hancock",
        "faction": AP,
        "counter": "blue unit big_units_blue big unit_ix_24",
        "name": "Hancock",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 8,
    },
    {
        id: "casablanca",
        "faction": AP,
        "name": "Casablanca",
        "counter": "blue unit big_units_blue big unit_ix_23",
        "class": "naval",
        "type": "cve",
        "service": "navy",
        "cf": 6,
        "lf": 8,
        "br": 2,
        "rcf": 3,
        "rptype": "us_navy",
        "reinforcement": 8,
    },
    {
        id: "shangri",
        "faction": AP,
        "name": "Shangri-La",
        "counter": "blue unit big_units_blue big unit_ix_27",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 9,
    },
    {
        id: "missouri",
        "faction": AP,
        "name": "Missouri",
        "counter": "blue unit big_units_blue big unit_ix_26",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 9,
        "cf": 16,
        "lf": 16,
        "rcf": 8,
        "rptype": "us_navy",
    },
    {
        id: "newyork",
        "faction": AP,
        "name": "New York",
        "counter": "blue unit big_units_blue big unit_ix_25",
        "class": "naval",
        "type": "bb",
        "service": "navy",
        "reinforcement": 9,
        "cf": 16,
        "lf": 16,
        "rcf": 8,
        "rptype": "us_navy",
    },
    {
        id: "richard",
        "faction": AP,
        "name": "Bon Homme Richard",
        "short": "B.H. Richard",
        "counter": "blue unit big_units_blue big unit_ix_30",
        "class": "naval",
        "type": "cv",
        "service": "navy",
        "cf": 14,
        "lf": 14,
        "br": 2,
        "rcf": 10,
        "rptype": "us_navy",
        "reinforcement": 10,
    },
    {
        id: "alaska",
        "faction": AP,
        "name": "Alaska",
        "class": "naval",
        "counter": "blue unit big_units_blue big unit_ix_29",
        "type": "bc",
        "service": "navy",
        "reinforcement": 10,
        "cf": 10,
        "lf": 12,
        "rcf": 5,
        "rptype": "us_navy",
    },
    {
        id: "stlo",
        "faction": AP,
        "name": "St. Lo",
        "counter": "blue unit big_units_blue big unit_ix_28",
        "class": "naval",
        "type": "cve",
        "service": "navy",
        "cf": 6,
        "lf": 8,
        "br": 2,
        "rcf": 3,
        "rptype": "us_navy",
        "reinforcement": 10,
    },
    {
        id: "cbay",
        "faction": AP,
        "name": "Commencement Bay",
        "short": "C. Bay",
        "counter": "blue unit big_units_blue big unit_ix_32",
        "class": "naval",
        "type": "cve",
        "service": "navy",
        "cf": 6,
        "lf": 8,
        "br": 2,
        "rcf": 3,
        "rptype": "us_navy",
        "reinforcement": 10,
    },
    {
        id: "baltimore",
        "faction": AP,
        "name": "Baltimore",
        "counter": "blue unit big_units_blue big unit_ix_31",
        "class": "naval",
        "type": "ca",
        "service": "navy",
        "cf": 8,
        "lf": 10,
        "rcf": 4,
        "rptype": "us_navy",
        "reinforcement": 11,
    },
    {
        id: "duke",
        "faction": AP,
        "name": "Duke of York",
        "counter": "beige unit big_units_beige big unit_ix_4",
        "class": "naval",
        "type": "bb",
        "service": "br",
        "cf": 20,
        "lf": 16,
        "rcf": 10,
        "rptype": "com_navy",
        "reinforcement": 10,
    },
    {
        id: "victorious",
        "faction": AP,
        "name": "Victorious",
        "counter": "beige unit big_units_beige big unit_ix_9",
        "class": "naval",
        "type": "cv",
        "service": "br",
        "cf": 12,
        "lf": 14,
        "br": 2,
        "rcf": 6,
        "rptype": "com_navy",
        "reinforcement": 10,
    },
    {
        id: "army_ap_5_cn",
        "faction": AP,
        "name": "Chinese 5th Army",
        "short": "CN 5th Army",
        "counter": "red unit small_units_red unit_ix_2",
        "class": "ground",
        "service": "ch",
        "rptype": "ch_ground",
        "start": 2407,
        "size": 4,
        "cf": 5,
        "lf": 12,
        "rcf": 3,
        "start_reduced": true,
    },
    {
        id: "army_ap_6_cn",
        "faction": AP,
        "name": "Chinese 6th Army",
        "short": "CN 6th Army",
        "counter": "red unit small_units_red unit_ix_3",
        "class": "ground",
        "service": "ch",
        "rptype": "ch_ground",
        "start": 2407,
        "size": 4,
        "cf": 5,
        "lf": 12,
        "rcf": 3,
        "start_reduced": true,
    },
    {
        id: "army_ap_66_cn",
        "faction": AP,
        "name": "Chinese 66th Army",
        "short": "CN 66th Army",
        "counter": "red unit small_units_red unit_ix_1",
        "class": "ground",
        "service": "ch",
        "rptype": "ch_ground",
        "start": 2407,
        "size": 4,
        "cf": 6,
        "lf": 12,
        "rcf": 4,
        "start_reduced": true,
    },
    {
        id: "army_ap_w",
        "faction": AP,
        "name": "Wake Island Brigade",
        "short": "W Bde",
        "class": "ground",
        "counter": "blue unit small_units_blue unit_ix_2",
        "type": "marine",
        "service": "navy",
        "start": 4612,
        "size": 1,
        "cf": 2,
        "lf": 6,
        "rcf": 2,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_nl",
        "faction": AP,
        "name": "Northern Luzon Corps",
        "short": "NL Corps",
        "counter": "green unit small_units_green unit_ix_1",
        "class": "ground",
        "service": "army",
        "start": 2812,
        "size": 3,
        "cf": 6,
        "lf": 10,
        "rcf": 3,
        "notreplaceable": true,
    },
    {
        id: "army_ap_r",
        "faction": AP,
        "name": "Reserve Corps",
        "short": "R Corps",
        "counter": "green unit small_units_green unit_ix_2",
        "class": "ground",
        "service": "army",
        "start": 2813,
        "size": 3,
        "cf": 10,
        "lf": 10,
        "rcf": 5,
        "notreplaceable": true,
    },
    {
        id: "army_ap_sl",
        "faction": AP,
        "name": "Southern Luzon Corps",
        "short": "SL Corps",
        "counter": "green unit small_units_green unit_ix_3",
        "class": "ground",
        "service": "army",
        "start": 2913,
        "size": 3,
        "cf": 4,
        "lf": 10,
        "rcf": 2,
        "notreplaceable": true,
    },
    {
        id: "army_ap_m",
        "faction": AP,
        "name": "Mindanao Corps",
        "short": "M Corps",
        "class": "ground",
        "counter": "green unit small_units_green unit_ix_4",
        "service": "army",
        "start": 2915,
        "size": 3,
        "cf": 3,
        "lf": 10,
        "rcf": 1,
        "notreplaceable": true,
    },
    {
        id: "army_ap_p",
        "faction": AP,
        "name": "Philippine Scouts Brigade",
        "short": "P Bde",
        "counter": "green unit small_units_green unit_ix_5",
        "class": "ground",
        "service": "army",
        "start": 3014,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_10",
        "faction": AP,
        "name": "X Corps",
        "counter": "green unit small_units_green unit_ix_6",
        "class": "ground",
        "service": "army",
        "start": 5808,
        "size": 3,
        "cf": 18,
        "lf": 12,
        "rcf": 9,
        "rptype": "ap_ground",
    },
    {
        id: "army_ap_1_au",
        "faction": AP,
        "name": "1st Australian Corps",
        "short": "1 Aus Corps",
        "counter": "beige unit small_units_beige unit_ix_8",
        "class": "ground",
        "service": "au",
        "start": 3023,
        "size": 3,
        "cf": 12,
        "lf": 12,
        "rcf": 6,
        "rptype": "ap_ground",
    },
    {
        id: "army_ap_2_au",
        "faction": AP,
        "name": "2nd Australian Corps",
        "short": "2 Aus Corps",
        "counter": "beige unit small_units_beige unit_ix_9",
        "class": "ground",
        "service": "au",
        "start": 3727,
        "size": 3,
        "cf": 12,
        "lf": 12,
        "rcf": 6,
        "rptype": "ap_ground",
    },
    {
        id: "army_ap_8_au",
        "faction": AP,
        "name": "8th Australian Division",
        "short": "8 Aus Div",
        "counter": "beige unit small_units_beige unit_ix_7",
        "class": "ground",
        "service": "au",
        "start": 2015,
        "size": 2,
        "cf": 6,
        "lf": 12,
        "rcf": 3,
        "notreplaceable": true,
    },
    {
        id: "army_ap_pm",
        "faction": AP,
        "name": "Port Moresby Brigade",
        "short": "PM Bde",
        "counter": "beige unit small_units_beige unit_ix_10",
        "class": "ground",
        "service": "au",
        "start": 3823,
        "size": 1,
        "cf": 5,
        "lf": 5,
        "rcf": 3,
        "notreplaceable": true,
    },
    {
        id: "army_ap_hk",
        "faction": AP,
        "name": "Hong Kong Division",
        "short": "HK Div",
        "counter": "beige unit small_units_beige unit_ix_1",
        "class": "ground",
        "service": "br",
        "start": 2709,
        "size": 2,
        "cf": 3,
        "lf": 4,
        "rcf": 1,
        "notreplaceable": true,
    },
    {
        id: "army_ap_3_ind",
        "faction": AP,
        "name": "3rd Indian Corps",
        "short": "3 Ind Corps",
        "counter": "beige unit small_units_beige unit_ix_18",
        "class": "ground",
        "service": "ind",
        "start": 2014,
        "size": 3,
        "cf": 9,
        "lf": 9,
        "rcf": 5,
        "notreplaceable": true,
    },
    {
        id: "army_ap_b_ind",
        "faction": AP,
        "name": "Burma Indian Division",
        "short": "B Ind Div",
        "counter": "beige unit small_units_beige unit_ix_19",
        "class": "ground",
        "service": "bu",
        "start": 2008,
        "size": 2,
        "cf": 3,
        "lf": 5,
        "rcf": 1,
        "notreplaceable": true,
    },
    {
        id: "army_ap_1_bu",
        "faction": AP,
        "name": "1st Burma Division",
        "short": "1B Div",
        "counter": "beige unit small_units_beige unit_ix_15",
        "class": "ground",
        "service": "bu",
        "start": 2108,
        "size": 2,
        "cf": 6,
        "lf": 4,
        "rcf": 3,
        "notreplaceable": true,
    },
    {
        id: "army_ap_1_ind",
        "faction": AP,
        "name": "1st Indian Corps",
        "short": "1 Ind Corps",
        "counter": "beige unit small_units_beige unit_ix_16",
        "class": "ground",
        "service": "ind",
        "start": 2105,
        "size": 3,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "notreplaceable": true,
    },
    {
        id: "army_ap_2_ind",
        "faction": AP,
        "name": "2nd Indian Corps",
        "short": "2 Ind Corps",
        "counter": "beige unit small_units_beige unit_ix_17",
        "class": "ground",
        "service": "ind",
        "start": 1905,
        "size": 3,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "notreplaceable": true,
    },
    {
        id: "army_ap_1_du",
        "faction": AP,
        "name": "1st KNIL Regiment",
        "short": "1 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_2",
        "class": "ground",
        "service": "du",
        "start": 1916,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_2_du",
        "faction": AP,
        "name": "2nd KNIL Regiment",
        "short": "2 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_3",
        "class": "ground",
        "service": "du",
        "start": 1813,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_3_du",
        "faction": AP,
        "name": "3rd KNIL Regiment",
        "short": "3 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_4",
        "class": "ground",
        "service": "du",
        "start": 2616,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_4_du",
        "faction": AP,
        "name": "4th KNIL Regiment",
        "short": "4 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_5",
        "class": "ground",
        "service": "du",
        "start": 2919,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_5_du",
        "faction": AP,
        "name": "5th KNIL Regiment",
        "short": "5 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_6",
        "class": "ground",
        "service": "du",
        "start": 2517,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_6_du",
        "faction": AP,
        "name": "6th KNIL Regiment",
        "short": "6 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_7",
        "class": "ground",
        "service": "du",
        "start": 2917,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_7_du",
        "faction": AP,
        "name": "7th KNIL Regiment",
        "short": "7 Dut Reg",
        "class": "ground",
        "counter": "orange unit small_units_orange unit_ix_8",
        "service": "du",
        "start": 2719,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_8_du",
        "faction": AP,
        "name": "8th KNIL Regiment",
        "short": "8 Dut Reg",
        "counter": "orange unit small_units_orange unit_ix_9",
        "class": "ground",
        "service": "du",
        "start": 2721,
        "size": 1,
        "cf": 1,
        "lf": 6,
        "rcf": 1,
        "start_reduced": true,
        "notreplaceable": true,
    },
    {
        id: "army_ap_j",
        "faction": AP,
        "name": "Java Division",
        "short": "J Div",
        "counter": "orange unit small_units_orange unit_ix_10",
        "class": "ground",
        "service": "du",
        "start": 2019,
        "size": 2,
        "cf": 6,
        "lf": 12,
        "rcf": 3,
        "notreplaceable": true,
    },
    {
        id: "army_ap_7",
        "faction": AP,
        "name": "7th Armored Brigade",
        "short": "7 Arm Bde",
        "class": "ground",
        "counter": "beige unit small_units_beige unit_ix_14",
        "service": "br",
        "size": 1,
        "cf": 4,
        "lf": 10,
        "rcf": 2,
        "rptype": "ap_ground"
    },
    {
        id: "army_ap_77",
        "faction": AP,
        "name": "77th Brigade",
        "short": "77 Bde",
        "counter": "beige unit small_units_beige unit_ix_6",
        "class": "ground",
        "service": "br",
        "size": 1,
        "cf": 6,
        "lf": 6,
        "rcf": 4,
        "rptype": "ap_ground"
    },
    {
        id: "army_ap_4_m",
        "faction": AP,
        "name": "4th Marine Division",
        "short": "4M Div",
        "counter": "blue unit small_units_blue unit_ix_8",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 2,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground"
    },
    {
        id: "army_ap_11",
        "faction": AP,
        "name": "XI Corps",
        "class": "ground",
        "counter": "green unit small_units_green unit_ix_9",
        "service": "army",
        "size": 3,
        "cf": 22,
        "lf": 12,
        "rcf": 11,
        "rptype": "ap_ground",
        "reinforcement": 2,
    },
    {
        id: "army_ap_14",
        "faction": AP,
        "name": "XIV Corps",
        "counter": "green unit small_units_green unit_ix_8",
        "class": "ground",
        "service": "army",
        "size": 3,
        "cf": 22,
        "lf": 12,
        "rcf": 11,
        "rptype": "ap_ground",
        "reinforcement": 3,
        "start_reduced": true,
    },
    {
        id: "army_ap_1",
        "faction": AP,
        "name": "I Corps",
        "class": "ground",
        "service": "army",
        "counter": "green unit small_units_green unit_ix_7",
        "size": 3,
        "cf": 22,
        "lf": 12,
        "rcf": 11,
        "rptype": "ap_ground",
        "reinforcement": 3,
        "start_reduced": true,
    },
    {
        id: "army_ap_24",
        "faction": AP,
        "name": "XXIV Corps",
        "counter": "green unit small_units_green unit_ix_10",
        "class": "ground",
        "service": "army",
        "size": 3,
        "cf": 22,
        "lf": 12,
        "rcf": 11,
        "rptype": "ap_ground",
        "reinforcement": 5,
    },
    {
        id: "army_ap_9",
        "faction": AP,
        "name": "IX Corps",
        "counter": "green unit small_units_green unit_ix_11",
        "class": "ground",
        "service": "army",
        "size": 3,
        "cf": 22,
        "lf": 12,
        "rcf": 11,
        "rptype": "ap_ground",
        "reinforcement": 8,
    },
    {
        id: "army_ap_11_d",
        "faction": AP,
        "name": "11th Airborne Division",
        "short": "11 Div",
        "counter": "green unit small_units_green unit_ix_12",
        "class": "ground",
        "service": "army",
        "size": 2,
        "cf": 9,
        "lf": 12,
        "rcf": 6,
        "rptype": "ap_ground",
        "reinforcement": 8,
    },
    {
        id: "army_ap_mb",
        "faction": AP,
        "name": "Marine Brigade",
        "short": "M Bde",
        "counter": "blue unit small_units_blue unit_ix_6",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 1,
        "cf": 8,
        "lf": 8,
        "rcf": 4,
        "rptype": "ap_ground",
        "reinforcement": 2,
    },
    {
        id: "army_ap_sf",
        "faction": AP,
        "name": "Special Forces Brigade",
        "short": "SF Bde",
        "counter": "blue unit small_units_blue unit_ix_7",
        "class": "ground",
        "service": "navy",
        "size": 1,
        "cf": 4,
        "lf": 6,
        "rcf": 2,
        "rptype": "ap_ground",
        "reinforcement": 2,
    },
    {
        id: "army_ap_1_m",
        "faction": AP,
        "name": "1st Marine Division",
        "short": "1M Div",
        "counter": "blue unit small_units_blue unit_ix_8",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 2,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 3,
    },
    {
        id: "army_ap_2_m",
        "faction": AP,
        "name": "2nd Marine Division",
        "short": "2M Div",
        "counter": "blue unit small_units_blue unit_ix_9",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 2,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 4,
    },
    {
        id: "army_ap_3_m",
        "faction": AP,
        "name": "3rd Marine Division",
        "short": "3M Div",
        "counter": "blue unit small_units_blue unit_ix_10",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 2,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 6,
    },
    {
        id: "army_ap_6_m",
        "faction": AP,
        "name": "6th Marine Division",
        "short": "6M Div",
        "counter": "blue unit small_units_blue unit_ix_11",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 2,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 8,
    },
    {
        id: "army_ap_5_m",
        "faction": AP,
        "name": "5th Marine Division",
        "short": "5M Div",
        "counter": "blue unit small_units_blue unit_ix_12",
        "class": "ground",
        "type": "marine",
        "service": "navy",
        "size": 2,
        "cf": 12,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 10,
    },
    {
        id: "army_ap_15",
        "faction": AP,
        "name": "15th Corps",
        "class": "ground",
        "counter": "beige unit small_units_beige unit_ix_2",
        "service": "br",
        "size": 3,
        "cf": 16,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 3,
    },
    {
        id: "army_ap_33",
        "faction": AP,
        "name": "33rd Corps",
        "counter": "beige unit small_units_beige unit_ix_3",
        "class": "ground",
        "service": "br",
        "size": 3,
        "cf": 20,
        "lf": 12,
        "rcf": 10,
        "rptype": "ap_ground",
        "reinforcement": 3,
    },
    {
        id: "army_ap_3_au",
        "faction": AP,
        "name": "3rd Australian Corps",
        "short": "3 Aus Corps",
        "class": "ground",
        "counter": "beige unit small_units_beige unit_ix_11",
        "service": "au",
        "size": 3,
        "cf": 22,
        "lf": 12,
        "rcf": 11,
        "rptype": "ap_ground",
        "reinforcement": 3,
    },
    {
        id: "army_ap_3_nz",
        "faction": AP,
        "name": "3rd New Zealand Division",
        "short": "3NZ Div",
        "counter": "beige unit small_units_beige unit_ix_12",
        "class": "ground",
        "service": "br",
        "size": 2,
        "cf": 9,
        "lf": 12,
        "rcf": 6,
        "rptype": "ap_ground",
        "reinforcement": 3,
    },
    {
        id: "army_ap_4_ind",
        "faction": AP,
        "name": "4th Indian Corps",
        "short": "4 Ind Corps",
        "counter": "beige unit small_units_beige unit_ix_20",
        "class": "ground",
        "service": "ind",
        "size": 3,
        "cf": 16,
        "lf": 12,
        "rcf": 8,
        "rptype": "ap_ground",
        "reinforcement": 4,
    },
    {
        id: "army_ap_4_au",
        "faction": AP,
        "name": "4th Australian Corps",
        "short": "4 Aus Corps",
        "counter": "beige unit small_units_beige unit_ix_13",
        "class": "ground",
        "service": "au",
        "size": 3,
        "cf": 20,
        "lf": 12,
        "rcf": 10,
        "rptype": "ap_ground",
        "reinforcement": 8,
    },
]

// PIECES
const HQ_CENTRAL_PACIFIC = find_piece("hq_ap_c")
const HQ_SOUTH_WEST = find_piece("hq_ap_sw")
const HQ_SOUTH_GHORMLEY = find_piece("hq_ap_sg")
const HQ_SOUTH_HELSEY = find_piece("hq_ap_sh")
const HQ_MALAYA = find_piece("hq_ap_m")
const HQ_SEAC = find_piece("hq_ap_seac")
const HQ_ABDA = find_piece("hq_ap_abda")
const HQ_ANZAC = find_piece("hq_ap_anzac")

const NEW_ZEEL = find_piece("army_ap_3_nz")
const M_CORPS = find_piece("army_ap_m")
const NL_CORPS = find_piece("army_ap_nl")
const SL_CORPS = find_piece("army_ap_sl")
const HK_DIVISION = find_piece("army_ap_hk")
const US_FEAF = find_piece("air_ap_feaf")
const LRB_19 = find_piece("air_ap_19_lrb")
const LRB_10 = find_piece("air_ap_10_lrb")
const AP_AIR_14 = find_piece("air_ap_14")
const LRB_14 = find_piece("air_ap_14_lrb")
const AF7 = find_piece("air_ap_7")
const AF7_LRB = find_piece("air_ap_7_lrb")
const US_ASIA_CA = find_piece("casia")
const N_ORLEANS = find_piece("orleans")
const B_29_1 = ap_air("20_bc")
const B_29_2 = ap_air("21_bc")
const ARMOR_BRIGADE = ap_army("7")
const JP_GARRISON_JP = jp_army("g_mainland")
const JP_GARRISON_CN = [jp_army("g_1"), jp_army("g_2"), jp_army("g_3")]
const KAMIKAZE = find_piece("kamikaze")

const US_MARINE_UNIT = find_piece("army_ap_1_m")
const US_BB_UNIT = find_piece("washington")
const US_CV_UNIT = find_piece("essex")

//HQ
const HQ_YAMAMOTO = find_piece("hq_jp_cy")
const HQ_OZAWA = find_piece("hq_jp_co")
const HQ_JP_SOUTH = find_piece("hq_jp_s")
const HQ_SOUTH_SEAS = find_piece("hq_jp_ss")
const KOREAN_ARMY = find_piece("army_jp_kor")
const ED_ARMY = find_piece("army_jp_ed")

const HQ_LIST = []

;(function(){

    for (let i = 1; i < pieces.length; i++) {
        if (pieces[i].class === "hq") {
            set_add(HQ_LIST, i)
        }
    }

    //Fill units data
    for (var i = 1; i < pieces.length; i++) {
        const piece = pieces[i]
        piece.u = i
        const supply = piece.class === "hq" ? get_hq_supply_type(piece) : get_unit_supply_type(piece)
        piece.supply = supply
        piece.replacement = get_unit_replacement_type(piece)
        if (piece.class === "naval" && !piece.faction) {
            piece.service = "navy"
        }

        if (piece.class === "air" || piece.class === "naval" && piece.br) {
            piece.zoi_generator = 1
        }

        if (piece.start_reduced && pieces.notreplaceable) {
            piece.one_step = 1
        }
        if (!piece.ebr && piece.br) {
            piece.ebr = piece.br
        }

        if (piece.type === "lrb" && i !== LRB_19 && i !== LRB_10) {
            var pair = find_piece(piece.id.replace("_lrb", ""))
            if (pair !== i) {
                pieces[pair].pair = i
                piece.pair = pair
            }
        }

        if (i === jp_army("kor")) {
            piece.asp = 4
            piece.aspr = 2
            piece.strat_move = true
        } else if (i === ARMOR_BRIGADE) {
            piece.strat_move = true
        } else if (piece.class === "ground" && ["du", "ind", "ch", "bu"].includes(piece.service)) {
            piece.strat_move = false
        } else if (piece.class === "ground" && piece.size < 3) {
            piece.asp = 1
            piece.aspr = 1
            piece.strat_move = true
        } else if (piece.class === "ground") {
            piece.asp = 2
            piece.aspr = 1
            piece.strat_move = true
        }
    }

})()

function find_piece(id) {
    for (let i = 1; i < pieces.length; i++) {
        if (pieces[i].id === id) {
            return i
        }
    }
    throw new Error("Missed unit " + id)
}

function ap_air(id) {
    return find_piece("air_ap_" + id)
}

function ap_army(id) {
    return find_piece("army_ap_" + id)
}

function jp_air(id) {
    return find_piece("air_jp_" + id)
}

function jp_army(id) {
    return find_piece("army_jp_" + id)
}

function is_commonwealth(piece) {
    return piece.service === "br" || piece.service === "au" || piece.service === "bu" || piece.service === "ind"
}

function is_us_unit(piece) {
    return (piece.service === "navy" || piece.service === "army") && piece.faction === AP
}

function get_hq_supply_type(piece) {
    if (!piece.faction) {
        return JP_SUPPLIED_HEX
    } else if (piece.service === "us") {
        return US_SUPPLIED_HEX
    } else if (piece.service === "br") {
        return BR_SUPPLIED_HEX
    } else {
        return JOINT_SUPPLIED_HEX
    }
}

function get_unit_replacement_type(piece) {
    if (piece.notreplaceable || piece.class === "hq") {
        return null
    }
    if (piece.service === "ch") {
        return CHINESE_REP
    } else if (piece.class === "naval" && (piece.service === "au" || piece.service === "br")) {
        return COMMONWEALTH_REP
    } else if (piece.class === "air") {
        return AIR_REP
    } else if (piece.class === "ground") {
        return GROUND_REP
    }
    return NAVAl_REP
}

function get_unit_supply_type(piece) {
    if (!piece.faction) {
        return JP_SUPPLIED_HEX
    } else if (piece.service === "ch" || piece.class === "air" && (piece.service === "navy" || piece.service === "army")) {
        return AP_SUPPLIED_HEX
    } else if (is_commonwealth(piece)) {
        return BR_SUPPLIED_HEX | JOINT_SUPPLIED_HEX
    } else if (piece.service === "navy" || piece.service === "army") {
        return US_SUPPLIED_HEX | JOINT_SUPPLIED_HEX
    } else if (piece.service === "du") {
        return JOINT_SUPPLIED_HEX
    }
    throw new Error("Invalid piece supply: " + piece.name)
}



/* }}} */
/* {{{ js/common/data_cards.js */
const cards = [
    {},
    {
        "num": 1,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "pw": 1,
        "remove": true,
        "name": "Battan Death March",
    },
    {
        "num": 2,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "draw": true,
        "isr_rivalry": true,
        "name": "Imperial HQ Debate",
    },
    {
        "num": 3,
        "faction": AP,
        "ops": 1,
        "type": RESOURCE,
        "oc": 1,
        "remove": true,
        "name": "Prime Minister Curtin",
    },
    {
        "num": 4,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "remove": true,
        "isr_agreement": true,
        "name": "Arcadia Conference",
    },
    {
        "num": 5,
        "faction": AP,
        "ops": 2,
        "type": COUNTER_OFFENSIVE,
        "oc": 2,
        "logistic": 3,
        "intelligence": INTERCEPT,
        "name": "Operation Matador",
    },
    {
        "num": 6,
        "faction": AP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 3,
        "remove": true,
        "pw": 1,
        "name": "Doolittle Raid",
    },
    {
        "num": 7,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "remove": true,
        "logistic": 4,
        "hq": [HQ_SEAC],
        "name": "`Vinegar` Joe Stilwell",
    },
    {
        "num": 8,
        "faction": AP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 1,
        "remove": true,
        "draw": true,
        "intelligence": INTERCEPT,
        "name": "Australian Coast Watchers",
    },
    {
        "num": 9,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 12,
        "hq": [HQ_SOUTH_WEST, HQ_CENTRAL_PACIFIC],
        "name": "Olympic and Coronet",
    },
    {
        "num": 10,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "remove": true,
        "isr_agreement": true,
        "name": "General Douglas MacArthur",
    },
    {
        "num": 11,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Minor allied victory",
        "wie": [-1, -1, -2, -3],
        "name": "War in Europe",
    },
    {
        "num": 12,
        "faction": AP,
        "ops": 2,
        "type": INTELLIGENCE,
        "oc": 2,
        "remove": true,
        "intelligence": AMBUSH,
        "name": "Commander Rochefort",
    },
    {
        "num": 13,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "intelligence": SURPRISE,
        "logistic": 5,
        "name": "Operation Watchtower",
    },
    {
        "num": 14,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Minor allied victory",
        "wie": [-1, -1, -2, -3],
        "name": "War in Europe",
    },
    {
        "num": 15,
        "faction": AP,
        "ops": 2,
        "type": RESOURCE,
        "oc": 2,
        "name": "Heroic Repair",
    },
    {
        "num": 16,
        "faction": AP,
        "ops": 1,
        "type": RESOURCE,
        "oc": 1,
        "remove": true,
        "name": "Makin Is. Raid",
    },
    {
        "num": 17,
        "faction": AP,
        "ops": 2,
        "type": RESOURCE,
        "oc": 2,
        "remove": true,
        "name": "China Airlift",
    },
    {
        "num": 18,
        "faction": AP,
        "ops": 1,
        "type": RESOURCE,
        "oc": 1,
        "remove": true,
        "name": "Edwin Booz",
    },
    {
        "num": 19,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "name": "Anakim Operation",
    },
    {
        "num": 20,
        "faction": AP,
        "ops": 1,
        "type": MILITARY,
        "oc": 1,
        "ec": 3,
        "logistic": 4,
        "hq": [HQ_SOUTH_HELSEY],
        "remove": true,
        "name": "Halsey Replaces Ghormley",
    },
    {
        "num": 21,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_SOUTH_WEST], 6],
        "name": "Operation Cartwheel",
    },
    {
        "num": 22,
        "faction": AP,
        "ops": 2,
        "type": CANCEL,
        "oc": 2,
        "remove": true,
        "name": "Orde Wingate",
    },
    {
        "num": 23,
        "faction": AP,
        "ops": 2,
        "type": RESOURCE,
        "oc": 2,
        "remove": true,
        "draw": true,
        "name": "PT Boats",
    },
    {
        "num": 24,
        "faction": AP,
        "ops": 2,
        "type": REACTION,
        "stage": BEFORE_COMBAT,
        "oc": 2,
        "remove": true,
        "draw": true,
        "name": "Skip Bombing Attack",
    },
    {
        "num": 25,
        "faction": AP,
        "ops": 1,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "hq": [HQ_SOUTH_WEST],
        "name": "Operation Lilliput",
    },
    {
        "num": 26,
        "faction": AP,
        "ops": 2,
        "type": INTELLIGENCE,
        "oc": 2,
        "remove": true,
        "intelligence": AMBUSH,
        "name": "US Army Breaks Japanese Army Codes",
    },
    {
        "num": 27,
        "faction": AP,
        "ops": 1,
        "type": RESOURCE,
        "oc": 1,
        "remove": true,
        "name": "Operation Vengeance",
    },
    {
        "num": 28,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "name": "Operation Chronicle",
    },
    {
        "num": 29,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "name": "Operation Toenails",
    },
    {
        "num": 30,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "remove": true,
        "name": "Operation Sandcrab-Cottage",
    },
    {
        "num": 31,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 6,
        "name": "Black Day",
    },
    {
        "num": 32,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_SOUTH_WEST], 7],
        "name": "Operation Reno II",
    },
    {
        "num": 33,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "name": "Quadrant Conference",
    },
    {
        "num": 34,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "hq": [HQ_SEAC, HQ_MALAYA, HQ_ANZAC, HQ_ABDA],
        "name": "Operation Culevrin",
    },
    {
        "num": 35,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "logistic": 2,
        "intelligence": SURPRISE,
        "hq": [HQ_ANZAC],
        "name": "Operation Ash",
    },
    {
        "num": 36,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 5,
        "name": "Operation Cherry Blossom",
    },
    {
        "num": 37,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "intelligence": SURPRISE,
        "logistic": 6,
        "name": "Operation Galvanic",
    },
    {
        "num": 38,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "name": "Operation Tarzan",
    },
    {
        "num": 39,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "name": "Sextant Conference",
    },
    {
        "num": 40,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 3,
        "logistic_alt": [[HQ_SOUTH_WEST], 5],
        "name": "Operation Dexterity",
    },
    {
        "num": 41,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Minor allied victory",
        "wie": [-1, -1, -2, -3],
        "name": "War in Europe",
    },
    {
        "num": 42,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Minor allied victory",
        "wie": [-1, -1, -2, -3],
        "name": "War in Europe",
    },
    {
        "num": 43,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "draw": true,
        "isr_rivalry": true,
        "name": "Japanese Army/Navy Dispute",
    },
    {
        "num": 44,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "intelligence": SURPRISE,
        "logistic": 2,
        "hq": [HQ_ANZAC],
        "name": "Operation Squarepeg",
    },
    {
        "num": 45,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 8],
        "name": "Operation Flintlock",
    },
    {
        "num": 46,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "intelligence": SURPRISE,
        "logistic": 1,
        "hq": [HQ_SOUTH_WEST],
        "name": "Operation Brewer",
    },
    {
        "num": 47,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Major allied victory",
        "wie": [-1, -2, -3, -3],
        "name": "War in Europe",
    },
    {
        "num": 48,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "logistic_alt": [[HQ_SEAC], 4],
        "name": "New China Army",
    },
    {
        "num": 49,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "remove": true,
        "china": -1,
        "name": "Roosevelt Threatens Chungking",
    },
    {
        "num": 50,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "logistic_alt": [[HQ_SOUTH_WEST], 4],
        "name": "Tornado Taskforce",
    },
    {
        "num": 51,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "remove": true,
        "name": "Chenault",
    },
    {
        "num": 52,
        "faction": AP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 1,
        "remove": true,
        "isr_agreement": true,
        "name": "Roosevelt-Nimitz-MacArthur",
    },
    {
        "num": 53,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 6],
        "name": "Operation Forager II",
    },
    {
        "num": 54,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "logistic_alt": [[HQ_SOUTH_WEST], 4],
        "name": "Hurricane Taskforce",
    },
    {
        "num": 55,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 6],
        "name": "Operation Forager",
    },
    {
        "num": 56,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "logistic_alt": [[HQ_SOUTH_WEST], 4],
        "name": "Typhoon Taskforce",
    },
    {
        "num": 57,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 5,
        "hq": [HQ_SEAC, HQ_MALAYA, HQ_ANZAC, HQ_ABDA],
        "name": "Axiom",
    },
    {
        "num": 58,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "hq": [HQ_SEAC],
        "name": "Operation Romulus",
    },
    {
        "num": 59,
        "faction": AP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 1,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "Ultra Information",
    },
    {
        "num": 60,
        "faction": AP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 3,
        "remove": true,
        "name": "20th Bomber Command",
    },
    {
        "num": 61,
        "faction": AP,
        "ops": 1,
        "type": REACTION,
        "oc": 1,
        "draw": true,
        "remove": true,
        "stage": BEFORE_COMBAT,
        "name": "Submarine Attack",
    },
    {
        "num": 62,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 6,
        "logistic_alt": [[HQ_SOUTH_WEST], 8],
        "remove": true,
        "name": "Operation King II",
    },
    {
        "num": 63,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 6],
        "name": "Operation Stalemate",
    },
    {
        "num": 64,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 3,
        "logistic_alt": [[HQ_SOUTH_WEST], 4],
        "name": "Tradewind Taskforce",
    },
    {
        "num": 65,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 6,
        "logistic_alt": [[HQ_SOUTH_WEST], 8],
        "remove": true,
        "name": "MacArthur `moral obligation`",
    },
    {
        "num": 66,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Major allied victory",
        "wie": [-1, -2, -3, -3],
        "name": "War in Europe",
    },
    {
        "num": 67,
        "faction": AP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 3,
        "remove": true,
        "name": "Curtis LeMay",
    },
    {
        "num": 68,
        "faction": AP,
        "ops": 1,
        "type": REACTION,
        "oc": 1,
        "draw": true,
        "remove": true,
        "stage": AFTER_COMBAT,
        "name": "Submarine Attack",
    },
    {
        "num": 69,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 6,
        "logistic_alt": [[HQ_SOUTH_WEST], 8],
        "name": "S-Day",
    },
    {
        "num": 70,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 6,
        "hq": [HQ_SEAC],
        "remove": true,
        "name": "Slim's Burma Offensive",
    },
    {
        "num": 71,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "logistic_alt": [[HQ_SOUTH_WEST], 6],
        "name": "Victor Plans",
    },
    {
        "num": 72,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 8],
        "name": "Halsey",
    },
    {
        "num": 73,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "cause": "Major allied victory",
        "wie": [-1, -2, -3, -3],
        "name": "War in Europe",
    },
    {
        "num": 74,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 8],
        "name": "Operation Iceberg",
    },
    {
        "num": 75,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_CENTRAL_PACIFIC], 8],
        "name": "Operation Detachment",
    },
    {
        "num": 76,
        "faction": AP,
        "ops": 2,
        "type": MILITARY,
        "oc": 2,
        "ec": 4,
        "logistic": 5,
        "name": "Oboe",
    },
    {
        "num": 77,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "remove": true,
        "china": -1,
        "name": "Mao Tse Tung",
    },
    {
        "num": 78,
        "faction": AP,
        "ops": 1,
        "type": REACTION,
        "oc": 1,
        "draw": true,
        "remove": true,
        "stage": BEFORE_COMBAT,
        "name": "Submarine Attack",
    },
    {
        "num": 79,
        "faction": AP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 3,
        "remove": true,
        "reshuffle": true,
        "china": -2,
        "name": "Soviet Invade Manchuria",
    },
    {
        "num": 80,
        "faction": AP,
        "ops": 1,
        "type": RESOURCE,
        "oc": 1,
        "remove": true,
        "draw": true,
        "name": "New Submarine Doctrine",
    },
    {
        "num": 81,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "china": -1,
        "name": "China Offensive",
    },
    {
        "num": 82,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "china": -1,
        "name": "China Offensive",
    },
    {
        "num": 83,
        "faction": AP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 2,
        "china": -1,
        "name": "China Offensive",
    },
    {
        "num": 84,
        "faction": AP,
        "ops": 3,
        "type": MILITARY,
        "oc": 3,
        "remove": true,
        "logistic": 0,
        "intelligence": SURPRISE,
        "hq": [HQ_CENTRAL_PACIFIC],
        "name": "U.S. Carrier Raids",
    },
    {
        "num": 1,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "remove": true,
        "intelligence": SURPRISE,
        "name": "Operation Z",
    },
    {
        "num": 2,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "remove": true,
        "intelligence": SURPRISE,
        "logistic": 20,
        "name": "IAI - Operation No. 1",
    },
    {
        "num": 3,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 4,
        "logistic": 3,
        "intelligence": SURPRISE,
        "name": "Col. Tsuji",
    },
    {
        "num": 4,
        "faction": JP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 3,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "JN25 Code Change",
    },
    {
        "num": 5,
        "faction": JP,
        "ops": 2,
        "type": RESOURCE,
        "oc": 4,
        "remove": true,
        "name": "Japanese Aircraft Production Efficiency",
    },
    {
        "num": 6,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "remove": true,
        "china": 1,
        "name": "Doolittle Raid Reprisal",
    },
    {
        "num": 7,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "draw": true,
        "isr_rivalry": true,
        "name": "US Joint Staff Debate",
    },
    {
        "num": 8,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Operation C",
    },
    {
        "num": 9,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 6,
        "name": "Rear Admiral Matami Ugaki",
    },
    {
        "num": 10,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 6,
        "name": "2nd Operational Phase",
    },
    {
        "num": 11,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "draw": true,
        "isr_rivalry": true,
        "name": "US/British Second Front Conference",
    },
    {
        "num": 12,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 8,
        "logistic": 8,
        "name": "Operation MI",
    },
    {
        "num": 13,
        "faction": JP,
        "ops": 2,
        "type": INTELLIGENCE,
        "oc": 4,
        "intelligence": INTERCEPT,
        "remove": true,
        "name": "JN25 Code Change",
    },
    {
        "num": 14,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 5,
        "name": "Operation MO",
    },
    {
        "num": 15,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "name": "Independence Campaign",
    },
    {
        "num": 16,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Operation RI",
    },
    {
        "num": 17,
        "faction": JP,
        "ops": 2,
        "type": COUNTER_OFFENSIVE,
        "oc": 4,
        "logistic": 3,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "Japanese Counterattack at Savo Island",
    },
    {
        "num": 18,
        "faction": JP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 3,
        "remove": true,
        "name": "Bridge on River Kwai",
    },
    {
        "num": 19,
        "faction": JP,
        "ops": 2,
        "type": CANCEL,
        "oc": 4,
        "remove": true,
        "name": "Weather",
    },
    {
        "num": 20,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 3,
        "ec": 5,
        "logistic": 5,
        "name": "Naval Battle of Guadalcanal",
    },
    {
        "num": 21,
        "faction": JP,
        "ops": 3,
        "type": CANCEL,
        "oc": 5,
        "remove": true,
        "draw": true,
        "name": "Worker Strikes in India",
    },
    {
        "num": 22,
        "faction": JP,
        "ops": 2,
        "type": CANCEL,
        "oc": 4,
        "remove": true,
        "name": "Weather",
    },
    {
        "num": 23,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 4,
        "ec": 6,
        "logistic": 3,
        "name": "Operation RE",
    },
    {
        "num": 24,
        "faction": JP,
        "ops": 1,
        "type": REACTION,
        "oc": 3,
        "draw": true,
        "stage": AFTER_COMBAT,
        "name": "Submarine Attack",
    },
    {
        "num": 25,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Operation KA",
    },
    {
        "num": 26,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "remove": true,
        "china": 1,
        "name": "Chiang Kai-shek",
    },
    {
        "num": 27,
        "faction": JP,
        "ops": 1,
        "type": REACTION,
        "oc": 3,
        "draw": true,
        "stage": AFTER_COMBAT,
        "name": "Submarine Attack",
    },
    {
        "num": 28,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Big Tokyo Express Operation",
    },
    {
        "num": 29,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Combined Fleet",
    },
    {
        "num": 30,
        "faction": JP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 5,
        "remove": true,
        "name": "Flight Instructors",
    },
    {
        "num": 31,
        "faction": JP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 5,
        "remove": true,
        "name": "New Operation Plan",
    },
    {
        "num": 32,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Operation I-Go",
    },
    {
        "num": 33,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "isr_agreement": true,
        "name": "Imperial Intervention",
    },
    {
        "num": 34,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "draw": true,
        "isr_rivalry": true,
        "name": "US Army/Navy Dispute",
    },
    {
        "num": 35,
        "faction": JP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 5,
        "name": "Operation KE",
    },
    {
        "num": 36,
        "faction": JP,
        "ops": 1,
        "type": REACTION,
        "oc": 3,
        "draw": true,
        "stage": BEFORE_COMBAT,
        "name": "Submarine Attack",
    },
    {
        "num": 37,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 2,
        "remove": true,
        "hq": [HQ_YAMAMOTO, HQ_OZAWA],
        "name": "1st Convoy Escort Fleet",
    },
    {
        "num": 38,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 2,
        "remove": true,
        "hq": [HQ_YAMAMOTO, HQ_OZAWA],
        "name": "Grand Escort Command",
    },
    {
        "num": 39,
        "faction": JP,
        "ops": 2,
        "type": RESOURCE,
        "oc": 4,
        "remove": true,
        "name": "Subhas Chandra Bose",
    },
    {
        "num": 40,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Operation U-Go",
    },
    {
        "num": 41,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "china": 1,
        "name": "Patrick Hurley",
    },
    {
        "num": 42,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "china": 1,
        "name": "Ichi-Go",
    },
    {
        "num": 43,
        "faction": JP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 3,
        "pw": -2,
        "remove": true,
        "reshuffle": true,
        "name": "Tojo Resigns",
    },
    {
        "num": 44,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 4,
        "name": "Tokyo Express",
    },
    {
        "num": 45,
        "faction": JP,
        "ops": 3,
        "type": COUNTER_OFFENSIVE,
        "oc": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_YAMAMOTO, HQ_OZAWA], 5],
        "intelligence": INTERCEPT,
        "remove": true,
        "name": "Operation Sho-Go",
    },
    {
        "num": 46,
        "faction": JP,
        "ops": 3,
        "type": COUNTER_OFFENSIVE,
        "oc": 5,
        "logistic": 4,
        "logistic_alt": [[HQ_YAMAMOTO, HQ_OZAWA], 5],
        "intelligence": INTERCEPT,
        "remove": true,
        "name": "Operation A-Go",
    },
    {
        "num": 47,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 7,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "name": "VADM Kondo",
    },
    {
        "num": 48,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 5,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "name": "General Adachi",
    },
    {
        "num": 49,
        "faction": JP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 3,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "JN25 Code Change",
    },
    {
        "num": 50,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 6,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "name": "Ha-Go",
    },
    {
        "num": 51,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "cause": "Minor axis victory",
        "wie": [2, 1],
        "name": "War in Europe",
    },
    {
        "num": 52,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "cause": "Minor axis victory",
        "wie": [2, 1],
        "name": "War in Europe",
    },
    {
        "num": 53,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "cause": "Minor axis victory",
        "wie": [2, 1],
        "name": "War in Europe",
    },
    {
        "num": 54,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "cause": "Minor axis victory",
        "wie": [2, 1],
        "name": "War in Europe",
    },
    {
        "num": 55,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "wie": [3, 2, 1],
        "cause": "Major axis victory",
        "name": "War in Europe",
    },
    {
        "num": 56,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "cause": "Minor axis victory",
        "wie": [2, 1],
        "name": "War in Europe",
    },
    {
        "num": 57,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "remove": true,
        "cause": "Minor axis victory",
        "wie": [2, 1],
        "name": "War in Europe",
    },
    {
        "num": 58,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 5,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "name": "Western Force",
    },
    {
        "num": 59,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 5,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "name": "Central Force",
    },
    {
        "num": 60,
        "faction": JP,
        "ops": 3,
        "type": MILITARY,
        "oc": 5,
        "ec": 7,
        "logistic": 5,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "name": "East Force",
    },
    {
        "num": 61,
        "faction": JP,
        "ops": 2,
        "type": REACTION,
        "oc": 4,
        "draw": true,
        "stage": BEFORE_COMBAT,
        "kamikaze": true,
        "remove": true,
        "name": "Kamikaze Attack",
    },
    {
        "num": 62,
        "faction": JP,
        "ops": 2,
        "type": REACTION,
        "stage": BEFORE_COMBAT,
        "oc": 4,
        "draw": true,
        "kamikaze": true,
        "remove": true,
        "name": "Kamikaze Attack",
    },
    {
        "num": 63,
        "faction": JP,
        "ops": 2,
        "type": REACTION,
        "stage": BEFORE_COMBAT,
        "oc": 4,
        "draw": true,
        "kamikaze": true,
        "remove": true,
        "name": "Kamikaze Attack",
    },
    {
        "num": 64,
        "faction": JP,
        "ops": 2,
        "type": CANCEL,
        "oc": 4,
        "draw": true,
        "remove": true,
        "name": "Weather",
    },
    {
        "num": 65,
        "faction": JP,
        "ops": 1,
        "type": COUNTER_OFFENSIVE,
        "oc": 4,
        "intelligence": INTERCEPT,
        "remove": true,
        "name": "Yamato Suicide Run",
    },
    {
        "num": 66,
        "faction": JP,
        "ops": 2,
        "type": REACTION,
        "stage": BEFORE_COMBAT,
        "oc": 4,
        "draw": true,
        "remove": true,
        "kamikaze": true,
        "name": "Kamikaze Attack",
    },
    {
        "num": 67,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "isr_agreement": true,
        "name": "Japanese Army/Navy",
    },
    {
        "num": 68,
        "faction": JP,
        "ops": 2,
        "type": POLITICAL,
        "oc": 4,
        "isr_agreement": true,
        "name": "Japanese Army/Navy",
    },
    {
        "num": 69,
        "faction": JP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 3,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "JN25 Code Change",
    },
    {
        "num": 70,
        "faction": JP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 3,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "JN25 Code Change",
    },
    {
        "num": 71,
        "faction": JP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 5,
        "remove": true,
        "name": "High Altitude Interceptors",
    },
    {
        "num": 72,
        "faction": JP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 5,
        "remove": true,
        "name": "Carrier Conversion",
    },
    {
        "num": 73,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 4,
        "ec": 6,
        "logistic": 3,
        "hq": [HQ_SOUTH_SEAS, HQ_JP_SOUTH],
        "remove": true,
        "name": "Ants",
    },
    {
        "num": 74,
        "faction": JP,
        "ops": 1,
        "type": POLITICAL,
        "oc": 3,
        "remove": true,
        "pw": -1,
        "name": "Tokyo Rose",
    },
    {
        "num": 75,
        "faction": JP,
        "ops": 1,
        "type": REACTION,
        "stage": BEFORE_COMBAT,
        "oc": 3,
        "draw": true,
        "name": "Submarine Attack",
    },
    {
        "num": 76,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 4,
        "ec": 6,
        "logistic": 1,
        "remove": true,
        "name": "Operation Tsurugi",
    },
    {
        "num": 77,
        "faction": JP,
        "ops": 3,
        "type": RESOURCE,
        "oc": 5,
        "name": "Fuel Shortage",
    },
    {
        "num": 78,
        "faction": JP,
        "ops": 1,
        "type": RESOURCE,
        "oc": 3,
        "remove": true,
        "name": "Tainan Air Unit",
    },
    {
        "num": 79,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 4,
        "ec": 6,
        "logistic": 1,
        "remove": true,
        "name": "Tinian Raid",
    },
    {
        "num": 80,
        "faction": JP,
        "ops": 2,
        "type": RESOURCE,
        "oc": 4,
        "draw": true,
        "remove": true,
        "name": "Attack on the Panama Canal",
    },
    {
        "num": 81,
        "faction": JP,
        "ops": 2,
        "type": REACTION,
        "stage": BEFORE_COMBAT,
        "oc": 4,
        "draw": true,
        "remove": true,
        "kamikaze": true,
        "name": "Kamikaze Attack",
    },
    {
        "num": 82,
        "faction": JP,
        "ops": 3,
        "type": POLITICAL,
        "oc": 5,
        "name": "Indian Worker's Strike",
    },
    {
        "num": 83,
        "faction": JP,
        "ops": 2,
        "type": MILITARY,
        "oc": 4,
        "ec": 6,
        "logistic": 4,
        "hq": [HQ_JP_SOUTH],
        "name": "Invasion of Java",
    },
    {
        "num": 84,
        "faction": JP,
        "ops": 1,
        "type": INTELLIGENCE,
        "oc": 3,
        "intelligence": INTERCEPT,
        "draw": true,
        "name": "JN25 Code Change",
    },
    {
        "num": 85,
        "faction": JP,
        "ops": 2,
        "type": COUNTER_OFFENSIVE,
        "oc": 4,
        "intelligence": INTERCEPT,
        "remove": true,
        "name": "Battle of Kolombanga",
    },
    {
        "num": 86,
        "faction": JP,
        "ops": 1,
        "type": REACTION,
        "stage": AFTER_COMBAT,
        "oc": 3,
        "draw": true,
        "name": "Submarine Attack",
    },
]

//cards
const OPERATION_NO_1 = find_card(JP, 2)
const OPERATION_C = find_card(JP, 8)
const COL_TSUJI = find_card(JP, 3)
const JN_25_SPECIAL = find_card(JP, 13)
const TOJO_RESIGNS = find_card(JP, 43)
const SHO_GO = find_card(JP, 45)
const GENERAL_ADACHI = find_card(JP, 48)
const MATADOR = find_card(AP, 5)
const DOOLITLE_RAID = find_card(AP, 6)
const ROCHEFORT = find_card(AP, 12)
const SKIP_BOMBING = find_card(AP, 24)
const SANDCRAB = find_card(AP, 30)
const DARTER_DACE = find_card(AP, 61)
const KING_II = find_card(AP, 62)
const SOVIET_INVADE = find_card(AP, 79)
const CARRIER_RAID = find_card(AP, 84)

function find_card(faction, num) {
    for (let i = 1; i < cards.length; i++) {
        if (cards[i].faction === faction && cards[i].num === num) {
            return i
        }
    }
    throw new Error(`Missed card ${faction} ${num}`)
}

/* }}} */
/* {{{ js/common/data_map.js */
//hex data
const CITY = 1
const JAPANESE_CITY = 2
const CHINESE_CITY = 3

//Terrain
const OCEAN = 0
const OPEN = 1
const JUNGLE = 2
const MIXED = 3
const MOUNTAIN = 4
const ATOLL = 5

// Hex sides
const MAP_BORDER = 0
const WATER = 1
const GROUND = 2
const ROAD = 4
const UNPLAYABLE_WATER = 8
const UNPLAYABLE_LAND = 16

//Hex sides
//N,NE,SE,S,SW,NW
const map = [
    {id: 1004, terrain: OCEAN, edges: [0, 1, 1, 1, 0, 0]},
    {id: 1103, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1204, terrain: OCEAN, edges: [0, 1, 1, 1, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1303, terrain: OCEAN, edges: [0, 0, 0, 1, 1, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1304, terrain: OCEAN, edges: [1, 0, 0, 0, 1, 1]},
    {id: 1205, terrain: OCEAN, edges: [1, 1, 0, 1, 1, 1]},
    {id: 1010, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 0]},
    {id: 1110, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1211, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1311, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1412, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1512, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1613, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1612, terrain: OCEAN, edges: [1, 17, 17, 1, 1, 1]},
    {id: 1614, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1615, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1616, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1617, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1618, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1619, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1719, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1820, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1920, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1921, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1922, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1923, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1924, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1925, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 1926, terrain: OCEAN, edges: [1, 1, 1, 0, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5527, terrain: OCEAN, edges: [1, 1, 0, 0, 1, 1]},
    {id: 5627, terrain: OCEAN, edges: [1, 1, 0, 0, 1, 1]},
    {id: 5726, terrain: OCEAN, edges: [1, 1, 0, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5826, terrain: OCEAN, edges: [1, 1, 0, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5925, terrain: OCEAN, edges: [1, 1, 0, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 6025, terrain: OCEAN, edges: [1, 0, 0, 0, 1, 1]},
    {id: 5300, terrain: OCEAN, edges: [0, 0, 0, 1, 1, 1]},
    {id: 5301, terrain: OCEAN, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5302, terrain: OCEAN, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5303, terrain: OCEAN, edges: [1, 0, 1, 1, 1, 1]},
    {id: 5404, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 5408, name: "Air Ferry", terrain: OCEAN, airfield: true, edges: [1, 1, 1, 1, 1, 1]},
    {id: 5504, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 5605, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 5705, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 5806, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 5906, terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 6007, terrain: OCEAN, edges: [0, 0, 0, 1, 1, 1]},
    {id: 3503, terrain: OCEAN, edges: [0, 1, 1, 1, 1, 0]},
    {id: 3603, terrain: OCEAN, edges: [0, 1, 1, 1, 1, 0]},
    {id: 3702, terrain: OCEAN, edges: [1, 1, 1, 1, 1, 0]},
    {id: 3701, terrain: OCEAN, edges: [1, 1, 1, 1, 0, 0]},
    {id: 3700, terrain: OCEAN, edges: [0, 1, 1, 1, 0, 0]},
    {id: 1005, name: "Maldive Is.", region: "Maldives", airfield: true, port: true, terrain: OPEN, island: true},
    {
        id: 1307,
        name: "Colombo",
        region: "Ceylon",
        airfield: true,
        port: true,
        city: CITY,
        terrain: MIXED,
        edges: [1, 1, 1, 3, 3, 1]
    },
    {
        id: 1308,
        name: "Trincomalee",
        region: "Ceylon",
        airfield: true,
        port: true,
        city: CITY,
        terrain: MIXED,
        edges: [3, 1, 1, 1, 1, 3]
    },
    {id: 1208, region: "Ceylon", terrain: MIXED, edges: [1, 3, 3, 1, 1, 1]},
    {id: 1206, region: "India", terrain: OPEN, edges: [1, 0, 3, 1, 1, 1]},
    {id: 1306, region: "India", terrain: OPEN, edges: [0, 3, 1, 1, 1, 3]},
    {
        id: 1406,
        name: "Madras",
        region: "India",
        airfield: true,
        port: true,
        city: CITY,
        terrain: OPEN,
        edges: [0, 4, 1, 1, 3, 0]
    },
    {id: 1505, region: "India", terrain: OPEN, edges: [0, 0, 5, 1, 4, 0]},
    {id: 1606, region: "India", terrain: OPEN, edges: [0, 5, 1, 1, 1, 5]},
    {id: 1705, region: "India", terrain: OPEN, edges: [0, 4, 1, 1, 5, 0]},
    {
        id: 1805,
        name: "Calcutta",
        region: "India",
        city: CITY,
        airfield: true,
        port: true,
        terrain: OPEN,
        edges: [0, 0, 5, 1, 4, 0]
    },
    {id: 1709, name: "Little Andaman", terrain: OPEN, island: true},
    {id: 1809, name: "Andaman", terrain: OPEN, island: true},
    {id: 1710, name: "Nicobar", terrain: OPEN, island: true},
    {
        id: 1905,
        name: "Dacca",
        region: "NIndia",
        airfield: true,
        port: true,
        city: CITY,
        terrain: OPEN,
        edges: [0, 4, 3, 1, 1, 5]
    },
    {id: 2005, name: "Dimasur", region: "NIndia", terrain: OPEN, city: CITY, edges: [2, 4, 2, 2, 4, 0]},
    {id: 2104, name: "Jarhat", region: "NIndia", airfield: true, city: CITY, terrain: OPEN, edges: [2, 2, 4, 4, 4, 2]},
    {id: 2105, name: "Imphal", region: "NIndia", city: CITY, terrain: MIXED, edges: [4, 2, 2, 4, 2, 2]},
    {id: 2205, name: "Ledo", region: "NIndia", city: CITY, airfield: true, terrain: MIXED, edges: [2, 2, 4, 2, 2, 4]},
    {id: 2004, terrain: MOUNTAIN, edges: [0, 2, 2, 2, 0, 0]},
    {id: 2103, terrain: MOUNTAIN, edges: [0, 0, 2, 2, 2, 0]},
    {id: 2204, terrain: MOUNTAIN, edges: [0, 2, 2, 2, 2, 2]},
    {id: 2303, terrain: MOUNTAIN, edges: [0, 0, 0, 2, 2, 0]},
    {id: 2304, terrain: MOUNTAIN, edges: [2, 0, 2, 2, 2, 2]},
    {id: 2405, terrain: MOUNTAIN, edges: [0, 0, 0, 2, 2, 2]},
    {id: 2006, name: "Akyab", city: CITY, region: "Burma", airfield: true, terrain: JUNGLE, edges: [2, 2, 2, 2, 1, 3]},
    {id: 2007, region: "Burma", terrain: JUNGLE, edges: [2, 4, 2, 4, 1, 1]},
    {
        id: 2008,
        name: "Rangoon",
        city: CITY,
        region: "Burma",
        airfield: true,
        port: true,
        resource: true,
        terrain: JUNGLE,
        edges: [4, 4, 4, 17, 24, 8]
    },
    {
        id: 2106,
        name: "Mandalay",
        city: CITY,
        region: "Burma",
        airfield: true,
        terrain: JUNGLE,
        edges: [4, 4, 2, 4, 4, 2]
    },
    {id: 2107, region: "Burma", terrain: JUNGLE, edges: [4, 2, 2, 2, 4, 2]},
    {id: 2108, region: "Burma", terrain: MIXED, edges: [2, 2, 2, 5, 1, 4]},
    {id: 2206, name: "Lashio", airfield: true, city: CITY, region: "Burma", terrain: MIXED, edges: [2, 4, 4, 2, 4, 2]},
    {
        id: 2305,
        name: "Myitkyina",
        airfield: true,
        city: CITY,
        region: "Burma",
        terrain: MIXED,
        edges: [2, 2, 2, 2, 4, 4]
    },
    {id: 2207, region: "Burma", terrain: JUNGLE},
    {id: 2407, name: "Kunming", region: "IChina", city: CHINESE_CITY, terrain: MIXED, edges: [2, 2, 2, 2, 2, 4]},
    {id: 2306, region: "IChina", terrain: MIXED, edges: [2, 2, 4, 2, 2, 4]},
    {id: 2406, region: "IChina", terrain: MIXED, edges: [2, 0, 2, 2, 2, 2]},
    {id: 2506, region: "IChina", terrain: MIXED, edges: [0, 0, 0, 2, 2, 2]},
    {id: 2507, region: "IChina", terrain: MIXED, edges: [2, 0, 0, 2, 2, 2]},
    {id: 2408, region: "IChina", terrain: MIXED},
    {id: 2608, region: "IChina", terrain: MIXED, edges: [0, 0, 0, 2, 2, 2]}, //Only playable in the burma scenario
    {id: 2307, region: "IChina", terrain: MIXED},
    {id: 2109, region: "Siam", terrain: JUNGLE, edges: [5, 2, 2, 2, 5, 1]},
    {id: 2210, name: "Udorn", region: "Siam", city: CITY, terrain: OPEN, edges: [2, 2, 2, 2, 4, 2]},
    {id: 2209, region: "Siam", terrain: MIXED},
    {id: 2010, region: "Siam", terrain: MIXED, edges: [1, 5, 4, 2, 1, 1]},
    {
        id: 2110,
        name: "Bangkok",
        region: "Siam",
        city: CITY,
        airfield: true,
        port: true,
        terrain: MIXED,
        edges: [2, 4, 4, 3, 5, 4]
    },
    {id: 2011, region: "Siam", terrain: JUNGLE, edges: [2, 5, 1, 5, 2, 8]},
    {id: 1911, region: "Siam", terrain: JUNGLE, edges: [1, 2, 2, 1, 1, 1]},
    {id: 2012, name: "Singora", region: "Malaya", city: CITY, airfield: true, terrain: OPEN, edges: [5, 1, 5, 2, 4, 2]},
    {
        id: 2112,
        name: "Kota Bharu",
        region: "Malaya",
        city: CITY,
        airfield: true,
        terrain: OPEN,
        edges: [1, 1, 1, 3, 4, 5]
    },
    {id: 1912, name: "Jitra", city: CITY, region: "Malaya", airfield: true, terrain: MIXED, edges: [1, 4, 2, 5, 1, 1]},
    {id: 2013, region: "Malaya", terrain: MOUNTAIN, edges: [2, 4, 2, 4, 2, 2]},
    {id: 2113, region: "Malaya", terrain: MIXED, edges: [3, 1, 1, 1, 3, 2]},
    {
        id: 1913,
        name: "Kuala Lumpur",
        city: CITY,
        region: "Malaya",
        airfield: true,
        terrain: MIXED,
        edges: [5, 2, 4, 1, 1, 1]
    },
    {
        id: 2014,
        name: "Kuantan",
        region: "Malaya",
        city: CITY,
        airfield: true,
        resource: true,
        terrain: MIXED,
        edges: [4, 3, 1, 4, 8, 4]
    },
    {
        id: 2015,
        name: "Singapore",
        region: "Malaya",
        city: CITY,
        airfield: true,
        port: true,
        terrain: MIXED,
        edges: [4, 1, 1, 1, 1, 1]
    },
    {id: 2111, region: "Indochina", airfield: true, terrain: MIXED, edges: [3, 2, 2, 1, 1, 1]},
    {
        id: 2211,
        name: "Phnom Penh",
        city: CITY,
        region: "Indochina",
        airfield: true,
        terrain: MIXED,
        edges: [2, 2, 2, 4, 2, 4]
    },
    {
        id: 2212,
        name: "Saigon",
        city: CITY,
        region: "Indochina",
        airfield: true,
        port: true,
        terrain: MIXED,
        edges: [4, 4, 3, 1, 1, 2]
    },
    {
        id: 2311,
        name: "Cam Ranh",
        city: CITY,
        region: "Indochina",
        airfield: true,
        port: true,
        terrain: MIXED,
        edges: [2, 5, 1, 3, 4, 2]
    },
    {id: 2312, region: "Indochina", terrain: MIXED, edges: [3, 1, 1, 1, 1, 3]},
    {id: 2411, region: "Indochina", terrain: MIXED, edges: [1, 1, 1, 1, 5, 4]},
    {id: 2310, region: "Indochina", terrain: MIXED, edges: [2, 4, 4, 2, 2, 2]},
    {id: 2410, name: "Hue", region: "Indochina", city: CITY, terrain: MIXED, edges: [1, 1, 1, 1, 4, 5]},
    {id: 2309, region: "Indochina", terrain: MIXED, edges: [2, 5, 5, 2, 2, 2]},
    {id: 2308, region: "Indochina", terrain: MIXED},
    {id: 2208, region: "Indochina", terrain: MIXED},
    {
        id: 2409,
        name: "Hanoi",
        airfield: true,
        city: CITY,
        port: true,
        region: "Indochina",
        terrain: OPEN,
        edges: [2, 5, 1, 1, 5, 2]
    },
    {
        id: 2508,
        name: "Yungning",
        airfield: true,
        port: true,
        region: "China",
        city: CHINESE_CITY,
        terrain: OPEN,
        edges: [2, 0, 2, 17, 5, 2]
    },
    {
        id: 2509,
        name: "Hainan",
        port: true,
        city: CITY,
        region: "China",
        island: true,
        terrain: OPEN,
        edges: [17, 1, 8, 8, 1, 1]
    },
    {
        id: 2609,
        name: "Canton",
        airfield: true,
        city: CHINESE_CITY,
        port: true,
        region: "China",
        terrain: MIXED,
        edges: [0, 4, 1, 1, 1, 2]
    },
    {id: 2708, region: "China", terrain: MIXED, edges: [0, 0, 3, 5, 4, 0]},
    {
        id: 2709,
        name: "Hong Kong",
        airfield: true,
        port: true,
        region: "China",
        city: CHINESE_CITY,
        terrain: MIXED,
        edges: [5, 1, 1, 1, 1, 1]
    },
    {
        id: 2809,
        name: "Swatow",
        city: CHINESE_CITY,
        airfield: true,
        port: true,
        region: "China",
        terrain: MIXED,
        edges: [0, 3, 1, 1, 1, 3]
    },
    {
        id: 2908,
        name: "Wenchow",
        city: CHINESE_CITY,
        airfield: true,
        port: true,
        region: "China",
        terrain: OPEN,
        edges: [0, 3, 1, 1, 3, 0]
    },
    {
        id: 2909,
        name: "Tainan",
        city: CITY,
        airfield: true,
        port: true,
        region: "Formosa",
        terrain: MIXED,
        edges: [1, 3, 1, 1, 1, 1]
    },
    {
        id: 3009,
        name: "Taihoku",
        airfield: true,
        region: "Formosa",
        city: CITY,
        terrain: MIXED,
        edges: [1, 1, 1, 1, 3, 1]
    },
    {id: 3008, region: "China", terrain: MIXED, edges: [3, 1, 1, 1, 3, 0]},
    {
        id: 3007,
        name: "Shanghai",
        city: CHINESE_CITY,
        airfield: true,
        port: true,
        region: "China",
        terrain: OPEN,
        edges: [2, 3, 1, 3, 0, 0]
    },
    {id: 3106, region: "China", terrain: OPEN, edges: [1, 1, 1, 1, 3, 3]},
    {id: 3006, region: "China", terrain: OPEN, edges: [2, 3, 3, 2, 0, 0]},
    {
        id: 3105,
        name: "Tsingtao",
        city: CHINESE_CITY,
        airfield: true,
        port: true,
        region: "China",
        terrain: MIXED,
        edges: [1, 1, 1, 1, 3, 4]
    },
    {
        id: 3005,
        name: "Tientsin",
        city: CHINESE_CITY,
        airfield: true,
        region: "China",
        terrain: OPEN,
        edges: [4, 8, 4, 2, 0, 0]
    },
    {
        id: 3004,
        name: "Peiping",
        city: CHINESE_CITY,
        airfield: true,
        region: "China",
        terrain: OPEN,
        edges: [0, 4, 8, 4, 0, 0]
    },
    {id: 3103, region: "China", terrain: MIXED, edges: [0, 4, 2, 8, 4, 0]},
    {
        id: 3104,
        name: "Port Arthur",
        city: CHINESE_CITY,
        airfield: true,
        port: true,
        region: "China",
        terrain: OPEN,
        edges: [8, 12, 1, 1, 8, 8]
    },
    {id: 3203, region: "Manchuria", terrain: OPEN, edges: [0, 4, 2, 2, 4, 0]},
    {id: 3204, region: "Manchuria", terrain: OPEN, edges: [2, 4, 2, 8, 12, 2]},
    {id: 3402, region: "Manchuria", terrain: MIXED, edges: [0, 0, 0, 2, 2, 0]},
    {id: 3403, region: "Manchuria", terrain: MOUNTAIN, edges: [2, 0, 0, 2, 2, 2]},
    {id: 3404, region: "Manchuria", terrain: MOUNTAIN, edges: [2, 1, 1, 1, 3, 2]},
    {
        id: 3302,
        name: "Harbin",
        // airfield: true,
        resource: true,
        city: CHINESE_CITY,
        region: "Manchuria",
        terrain: OPEN,
        edges: [0, 2, 2, 4, 4, 0]
    },
    {
        id: 3303,
        name: "Mukden",
        // airfield: true,
        resource: true,
        city: CHINESE_CITY,
        region: "Manchuria",
        terrain: OPEN,
        edges: [4, 2, 2, 4, 4, 2]
    },
    {id: 3304, region: "Korea", terrain: MOUNTAIN, edges: [4, 3, 1, 4, 2, 2]},
    {id: 3205, region: "Korea", terrain: MIXED, edges: [8, 2, 3, 1, 1, 1]},
    {
        id: 3305,
        name: "Seoul",
        airfield: true,
        city: CITY,
        port: true,
        resource: true,
        region: "Korea",
        terrain: MIXED,
        edges: [4, 8, 8, 4, 3, 3]
    },
    {
        id: 3306,
        name: "Pusan",
        city: CITY,
        airfield: true,
        port: true,
        region: "Korea",
        terrain: MIXED,
        edges: [4, 1, 25, 1, 1, 3]
    },
    {id: 3206, region: "Korea", terrain: MIXED, edges: [1, 3, 3, 1, 1, 1]},
    {id: 3209, name: "Okinawa", airfield: true, port: true, island: true, region: "JMandates", terrain: MIXED},
    {id: 3308, name: "Shima", island: true, region: "JMandates", terrain: MIXED},
    {id: 3309, name: "Rasa", island: true, region: "JMandates", terrain: MIXED},
    {id: 3708, name: "Bonin", island: true, region: "JMandates", terrain: MIXED},
    {id: 3709, name: "Iwo Jima", airfield: true, island: true, region: "JMandates", terrain: MIXED},
    {id: 4110, name: "Marcus", airfield: true, island: true, region: "JMandates", terrain: OPEN},
    {id: 3812, name: "Asuncion", island: true, region: "JMandates", terrain: MIXED},
    {id: 3813, name: "Saipan", airfield: true, port: true, island: true, region: "JMandates", terrain: MIXED},
    {id: 3416, name: "Palau", airfield: true, port: true, island: true, region: "JMandates", terrain: MIXED},
    {id: 3515, name: "Yap", airfield: true, island: true, region: "JMandates", terrain: OPEN},
    {id: 3615, name: "Ulithi", airfield: true, port: true, region: "JMandates", terrain: ATOLL},
    {id: 3716, name: "Woleai", region: "Caroline", terrain: ATOLL},
    {id: 3816, name: "Faraulep", region: "Caroline", terrain: ATOLL},
    {id: 3817, name: "Ifalik", region: "Caroline", terrain: ATOLL},
    {id: 3916, name: "Pulap", region: "Caroline", terrain: ATOLL},
    {id: 4016, name: "Hall", region: "Caroline", terrain: ATOLL},
    {id: 4017, name: "Truk", airfield: true, port: true, region: "Caroline", terrain: ATOLL},
    {id: 4117, name: "Nomoi", region: "Caroline", terrain: ATOLL},
    {id: 4316, name: "Ponape", airfield: true, island: true, region: "Marshall", terrain: OPEN},
    {id: 4517, name: "Kusaie", airfield: true, island: true, region: "Marshall", terrain: OPEN},
    {id: 4713, name: "Taongi", region: "Marshall", island: true, terrain: OPEN},
    {id: 4415, name: "Eniwetok", airfield: true, port: true, region: "Marshall", terrain: ATOLL},
    {id: 4715, name: "Kwajalein", airfield: true, port: true, region: "Marshall", terrain: ATOLL},
    {id: 4615, name: "Rongelap", region: "Marshall", terrain: ATOLL},
    {id: 4616, name: "Ujae", region: "Marshall", terrain: ATOLL},
    {id: 4716, name: "Namu", airfield: true, region: "Marshall", terrain: ATOLL},
    {id: 4815, name: "Wotje", airfield: true, region: "Marshall", terrain: ATOLL},
    {id: 4816, name: "Maloelap", airfield: true, region: "Marshall", terrain: ATOLL},
    {id: 4817, name: "Jaluit", airfield: true, region: "Marshall", terrain: ATOLL},
    {id: 4916, name: "Mili", airfield: true, region: "Marshall", terrain: ATOLL},
    {id: 3800, region: "Sakhalin", terrain: MIXED, edges: [8, 8, 1, 3, 1, 8]},
    {id: 3801, region: "Sakhalin", terrain: MIXED, edges: [3, 8, 8, 3, 1, 1]},
    {id: 3802, region: "Sakhalin", terrain: MIXED, edges: [3, 8, 24, 3, 1, 1]},
    {id: 3803, region: "Sakhalin", terrain: MIXED, edges: [3, 1, 1, 1, 1, 1]},
    {id: 3703, region: "Japan", terrain: MIXED, edges: [1, 1, 3, 3, 1, 1]},
    {id: 3804, region: "Japan", terrain: MIXED, edges: [1, 1, 1, 17, 2, 3]},
    {
        id: 3704,
        name: "Hakodate",
        city: JAPANESE_CITY,
        airfield: true,
        port: true,
        region: "Japan",
        terrain: MIXED,
        edges: [3, 2, 17, 17, 1, 1]
    },
    {
        id: 3705,
        name: "Ominato",
        airfield: true,
        port: true,
        city: JAPANESE_CITY,
        region: "Japan",
        terrain: MIXED,
        edges: [17, 1, 1, 3, 2, 8]
    },
    {
        id: 3706,
        name: "Tokyo",
        airfield: true,
        city: JAPANESE_CITY,
        port: true,
        region: "Japan",
        terrain: OPEN,
        edges: [3, 1, 1, 1, 3, 2]
    },
    {id: 3606, region: "Japan", terrain: MIXED, edges: [1, 2, 2, 2, 3, 1]},
    {
        id: 3607,
        name: "Nagoya",
        airfield: true,
        city: JAPANESE_CITY,
        port: true,
        region: "Japan",
        terrain: MIXED,
        edges: [2, 3, 1, 1, 1, 2]
    },
    {
        id: 3506,
        name: "Kyoto",
        airfield: true,
        city: JAPANESE_CITY,
        region: "Japan",
        terrain: MIXED,
        edges: [1, 3, 2, 2, 2, 1]
    },
    {
        id: 3507,
        name: "Osaka",
        airfield: true,
        city: JAPANESE_CITY,
        port: true,
        region: "Japan",
        terrain: MIXED,
        edges: [2, 1, 1, 1, 1, 17]
    },
    {
        id: 3407,
        name: "Kure",
        airfield: true,
        port: true,
        city: JAPANESE_CITY,
        region: "Japan",
        terrain: MIXED,
        edges: [24, 2, 17, 17, 17, 1]
    },
    {
        id: 3307,
        name: "Kynshu",
        airfield: true,
        city: JAPANESE_CITY,
        port: true,
        region: "Japan",
        terrain: MIXED,
        edges: [1, 17, 8, 1, 1, 1]
    },
    {id: 2910, name: "Batan", region: "Philippines", terrain: MIXED, island: true},
    {id: 2911, airfield: true, region: "Philippines", terrain: MIXED, edges: [1, 1, 1, 3, 3, 1]},
    {id: 2812, airfield: true, region: "Philippines", terrain: OPEN, edges: [1, 3, 2, 3, 1, 1]},
    {id: 2912, region: "Philippines", terrain: MIXED, edges: [3, 1, 1, 2, 2, 2]},
    {id: 2913, region: "Philippines", terrain: MIXED, edges: [2, 17, 24, 1, 16, 1]},
    {id: 2814, name: "Panay", region: "Philippines", terrain: MIXED, island: true, edges: [1, 16, 1, 1, 1, 1]},
    {id: 2914, name: "Cebu", region: "Philippines", terrain: MIXED, island: true, edges: [1, 8, 17, 24, 17, 1]},
    {id: 2713, region: "Philippines", terrain: MIXED, edges: [1, 1, 1, 2, 1, 1]},
    {id: 2714, region: "Philippines", terrain: MIXED, edges: [2, 1, 1, 1, 1, 17]},
    {id: 3015, region: "Philippines", terrain: MIXED, edges: [1, 1, 1, 3, 2, 17]},
    {id: 3016, region: "Philippines", terrain: MIXED, edges: [3, 1, 1, 1, 1, 3]},
    {id: 2815, region: "Philippines", terrain: MIXED, edges: [1, 17, 2, 1, 1, 1]},
    {
        id: 2813,
        name: "Manila",
        airfield: true,
        city: CITY,
        port: true,
        resource: true,
        region: "Philippines",
        terrain: MIXED,
        edges: [3, 2, 1, 1, 1, 1]
    },
    {
        id: 3014,
        name: "Leyte",
        airfield: true,
        port: true,
        region: "Philippines",
        island: true,
        terrain: MIXED,
        edges: [1, 1, 1, 1, 8, 24]
    },
    {
        id: 2915,
        name: "Davao",
        airfield: true,
        city: CITY,
        port: true,
        region: "Philippines",
        terrain: MIXED,
        edges: [24, 2, 3, 17, 8, 2]
    },
    {id: 2715, name: "Jolo", airfield: true, port: true, region: "Philippines", terrain: OPEN, island: true},
    {id: 1712, region: "Sumatra", terrain: MIXED, edges: [24, 8, 2, 3, 1, 17]},
    {id: 1713, region: "Sumatra", terrain: MIXED, edges: [3, 2, 2, 3, 1, 1]},
    {
        id: 1813,
        name: "Medan",
        airfield: true,
        resource: true,
        city: CITY,
        region: "Sumatra",
        terrain: JUNGLE,
        edges: [1, 1, 1, 3, 2, 2]
    },
    {id: 1714, region: "Sumatra", terrain: MIXED, edges: [3, 2, 3, 1, 1, 1]},
    {id: 1814, region: "Sumatra", terrain: JUNGLE, edges: [3, 1, 3, 2, 2, 2]},
    {id: 1914, airfield: true, region: "Sumatra", terrain: JUNGLE, edges: [1, 8, 1, 3, 2, 3]},
    {id: 1815, region: "Sumatra", terrain: MIXED, edges: [2, 2, 2, 3, 1, 3]},
    {id: 1816, region: "Sumatra", terrain: MIXED, edges: [3, 2, 2, 3, 1, 1]},
    {id: 1817, region: "Sumatra", terrain: MIXED, edges: [3, 2, 3, 1, 1, 1]},
    {id: 1915, region: "Sumatra", terrain: JUNGLE, edges: [3, 1, 1, 2, 2, 2]},
    {
        id: 1916,
        name: "Palembang",
        airfield: true,
        resource: true,
        city: CITY,
        region: "Sumatra",
        terrain: JUNGLE,
        edges: [2, 1, 3, 2, 2, 2]
    },
    {id: 2017, name: "Bangka", resource: true, region: "Sumatra", terrain: JUNGLE, edges: [17, 1, 1, 1, 3, 3]},
    {
        id: 1917,
        name: "Teloekbetoeng",
        airfield: true,
        city: CITY,
        port: true,
        region: "Sumatra",
        terrain: JUNGLE,
        edges: [2, 3, 1, 1, 1, 3]
    },
    {id: 2117, name: "Billiton", island: true, region: "DEI", terrain: JUNGLE},
    {
        id: 2216,
        name: "Sinkawang",
        city: CITY,
        airfield: true,
        region: "Borneo",
        terrain: JUNGLE,
        edges: [1, 3, 2, 2, 1, 1]
    },
    {id: 2217, region: "Borneo", terrain: JUNGLE, edges: [2, 2, 2, 3, 1, 1]},
    {id: 2218, region: "Borneo", terrain: JUNGLE, edges: [3, 3, 1, 1, 1, 1]},
    {id: 2317, region: "Borneo", terrain: JUNGLE, edges: [2, 2, 2, 3, 3, 2]},
    {
        id: 2318,
        name: "Bandjermasin",
        city: CITY,
        airfield: true,
        region: "Borneo",
        terrain: JUNGLE,
        edges: [3, 3, 1, 1, 1, 1]
    },
    {id: 2315, region: "Borneo", terrain: MIXED, edges: [1, 3, 2, 2, 3, 1]},
    {id: 2316, region: "Borneo", terrain: MIXED},
    {id: 2417, region: "Borneo", terrain: MIXED},
    {id: 2416, region: "Borneo", terrain: MOUNTAIN},
    {id: 2418, region: "Borneo", terrain: MIXED, edges: [2, 3, 1, 1, 3, 2]},
    {id: 2515, region: "Borneo", terrain: MOUNTAIN, edges: [1, 2, 2, 2, 2, 3]},
    {id: 2615, region: "Borneo", terrain: MIXED, edges: [1, 1, 17, 2, 2, 1]},
    {id: 2516, region: "Borneo", terrain: JUNGLE, edges: [2, 3, 3, 2, 2, 2]},
    {id: 2617, region: "Borneo", terrain: JUNGLE, edges: [1, 1, 8, 1, 3, 3]},
    {
        id: 2415,
        name: "Miri",
        airfield: true,
        city: CITY,
        port: true,
        resource: true,
        region: "Borneo",
        terrain: MIXED,
        edges: [1, 1, 3, 2, 3, 1]
    },
    {
        id: 2616,
        name: "Tarakan",
        airfield: true,
        city: CITY,
        port: true,
        resource: true,
        region: "Borneo",
        terrain: MIXED,
        edges: [2, 17, 1, 1, 3, 2]
    },
    {
        id: 2517,
        name: "Balikpapan",
        airfield: true,
        port: true,
        city: CITY,
        resource: true,
        region: "Borneo",
        terrain: JUNGLE,
        edges: [2, 3, 1, 1, 3, 2]
    },
    {
        id: 2917,
        name: "Menado",
        airfield: true,
        city: CITY,
        region: "Celebes",
        terrain: MIXED,
        edges: [1, 1, 8, 1, 3, 1]
    },
    {id: 2818, region: "Celebes", terrain: MIXED, edges: [8, 3, 1, 1, 17, 3]},
    {id: 2717, region: "Celebes", terrain: MIXED, edges: [8, 8, 3, 8, 10, 8]},
    {id: 2618, region: "Celebes", terrain: MIXED, edges: [1, 10, 10, 2, 1, 1]},
    {id: 2718, region: "Celebes", terrain: MIXED, edges: [8, 17, 1, 3, 18, 10]},
    {id: 2619, region: "Celebes", terrain: MIXED, edges: [2, 18, 17, 3, 8, 8]},
    {
        id: 2719,
        name: "Kendari",
        airfield: true,
        port: true,
        city: CITY,
        region: "Celebes",
        terrain: MIXED,
        edges: [3, 1, 1, 1, 1, 17]
    },
    {
        id: 2620,
        name: "Makassar",
        city: CITY,
        airfield: true,
        region: "Celebes",
        terrain: MIXED,
        edges: [3, 1, 1, 1, 1, 1]
    },
    {
        id: 2018,
        name: "Batavia",
        city: CITY,
        airfield: true,
        port: true,
        region: "Java",
        terrain: MIXED,
        edges: [1, 1, 1, 2, 3, 1]
    },
    {
        id: 2019,
        name: "Tjilatjap",
        airfield: true,
        city: CITY,
        port: true,
        region: "Java",
        terrain: MIXED,
        edges: [2, 8, 3, 1, 1, 3]
    },
    {
        id: 2220,
        name: "Soerabaja",
        airfield: true,
        city: CITY,
        port: true,
        resource: true,
        region: "Java",
        terrain: MIXED,
        edges: [17, 1, 1, 8, 8, 2]
    },
    {id: 1918, region: "Java", terrain: MIXED, edges: [1, 3, 3, 1, 1, 1]},
    {id: 2119, region: "Java", terrain: MIXED, edges: [8, 24, 2, 1, 1, 3]},
    {id: 2320, name: "Bali", airfield: true, region: "DEI", island: true, terrain: MIXED},
    {id: 3017, name: "Motorai", airfield: true, region: "DEI", island: true, terrain: OPEN},
    {id: 2421, name: "Soembawa", region: "DEI", island: true, terrain: MIXED, edges: [8, 17, 1, 1, 1, 1]},
    {id: 2521, name: "Soemba", region: "DEI", island: true, terrain: MIXED},
    {id: 2621, name: "Flores", region: "DEI", island: true, terrain: MIXED, edges: [1, 1, 24, 8, 8, 16]},
    {id: 2622, name: "Roti", region: "DEI", island: true, terrain: MIXED},
    {id: 2821, name: "Wetar", region: "DEI", island: true, terrain: MIXED},
    {
        id: 2721,
        name: "Koepang",
        city: CITY,
        airfield: true,
        port: true,
        region: "DEI",
        terrain: MIXED,
        edges: [17, 17, 2, 8, 1, 24]
    },
    {id: 2822, region: "DEI", island: true, terrain: MIXED, edges: [24, 17, 1, 1, 1, 2]},
    {id: 2921, name: "Moa", region: "DEI", island: true, terrain: MIXED},
    {id: 3021, name: "Babar", region: "DEI", island: true, terrain: MIXED},
    {id: 3121, name: "Tanimbar", region: "DEI", island: true, terrain: MIXED},
    {id: 3221, name: "Aroe", region: "DEI", island: true, terrain: MIXED},
    {id: 3020, name: "Ceram", region: "DEI", island: true, terrain: MIXED, edges: [8, 8, 1, 1, 1, 17]},
    {id: 2919, name: "Amboina", airfield: true, region: "DEI", island: true, terrain: MIXED},
    {id: 2819, name: "Soela", region: "DEI", island: true, terrain: MIXED},
    {id: 2918, name: "Batjan", region: "DEI", island: true, terrain: MIXED},
    {id: 3019, name: "Obi", region: "DEI", island: true, terrain: MIXED},
    {id: 3118, name: "Waigeo", region: "DEI", island: true, terrain: MIXED},
    {id: 3018, name: "Halmahera", region: "DEI", island: true, terrain: MIXED, edges: [1, 1, 1, 17, 8, 8]},
    {id: 2027, region: "Australia", terrain: OPEN, edges: [1, 3, 2, 2, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2028, region: "Australia", terrain: OPEN, edges: [2, 2, 0, 0, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2126, region: "Australia", terrain: OPEN, edges: [1, 3, 2, 2, 3, 1]},
    {id: 2127, region: "Australia", terrain: OPEN, edges: [2, 2, 2, 0, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2226, region: "Australia", terrain: OPEN, edges: [1, 1, 3, 2, 3, 1]},
    {id: 2227, region: "Australia", terrain: OPEN},
    {id: 2228, region: "Australia", terrain: OPEN, edges: [2, 2, 0, 0, 0, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2326, region: "Australia", terrain: OPEN, edges: [1, 3, 2, 2, 2, 3]},
    {id: 2327, region: "Australia", terrain: OPEN, edges: [2, 2, 0, 0, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {
        id: 2426,
        name: "Broome",
        airfield: true,
        city: CITY,
        port: true,
        region: "Australia",
        terrain: OPEN,
        edges: [3, 2, 0, 2, 3, 1],
        supply_source: JOINT_SUPPLIED_HEX
    },
    {id: 2427, region: "Australia", terrain: OPEN, edges: [2, 0, 0, 0, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2425, region: "Australia", terrain: OPEN, edges: [1, 3, 2, 3, 1, 1]},
    {id: 2524, region: "Australia", terrain: OPEN, edges: [1, 1, 17, 3, 3, 1]},
    {
        id: 2525,
        name: "Derby",
        city: CITY,
        airfield: true,
        port: true,
        region: "Australia",
        terrain: OPEN,
        edges: [3, 2, 2, 0, 2, 2],
        supply_source: JOINT_SUPPLIED_HEX
    },
    {id: 2625, region: "Australia", terrain: JUNGLE, edges: [17, 2, 2, 2, 2, 17]},
    {id: 2626, region: "Australia", terrain: OPEN, edges: [2, 2, 0, 0, 0, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2724, region: "Australia", terrain: JUNGLE, edges: [17, 2, 2, 2, 2, 17]},
    {id: 2725, region: "Australia", terrain: OPEN, edges: [2, 2, 2, 0, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2824, region: "Australia", terrain: JUNGLE, edges: [1, 1, 1, 3, 2, 17]},
    {
        id: 2825,
        name: "Wyndham",
        airfield: true,
        city: CITY,
        port: true,
        region: "Australia",
        terrain: MIXED,
        edges: [3, 3, 2, 2, 2, 2]
    },
    {id: 2826, region: "Australia", terrain: OPEN, edges: [2, 2, 0, 0, 0, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 2923, region: "Australia", terrain: JUNGLE, edges: [1, 3, 2, 3, 1, 1]},
    {id: 2924, region: "Australia", terrain: JUNGLE, edges: [3, 2, 2, 2, 3, 1]},
    {id: 2925, region: "Australia", terrain: OPEN, edges: [2, 2, 0, 0, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {
        id: 3023,
        name: "Darwin",
        city: CITY,
        airfield: true,
        port: true,
        region: "Australia",
        terrain: JUNGLE,
        edges: [1, 1, 3, 2, 3, 1]
    },
    {id: 3024, region: "Australia", terrain: JUNGLE},
    {id: 3025, region: "Australia", terrain: OPEN, edges: [2, 2, 2, 1, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3123, region: "Australia", terrain: JUNGLE, edges: [1, 1, 3, 2, 2, 3]},
    {id: 3124, region: "Australia", terrain: JUNGLE},
    {id: 3125, region: "Australia", terrain: OPEN, edges: [2, 2, 2, 0, 8, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3224, region: "Australia", terrain: JUNGLE, edges: [1, 1, 1, 3, 2, 3]},
    {id: 3225, region: "Australia", terrain: JUNGLE, edges: [3, 1, 1, 3, 2, 2]},
    {
        id: 3226,
        airfield: true,
        region: "Australia",
        terrain: JUNGLE,
        edges: [3, 3, 2, 2, 0, 2],
        supply_source: JOINT_SUPPLIED_HEX
    },
    {id: 3227, region: "Australia", terrain: OPEN, edges: [2, 2, 2, 0, 0, 0], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3324, region: "Australia", terrain: OPEN, island: true},
    {id: 3325, region: "Australia", terrain: JUNGLE, edges: [1, 1, 1, 3, 3, 1]},
    {id: 3326, region: "Australia", terrain: JUNGLE, edges: [3, 3, 2, 2, 2, 2]},
    {id: 3327, region: "Australia", terrain: OPEN, edges: [2, 2, 2, 0, 0, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3425, region: "Australia", terrain: JUNGLE, edges: [1, 3, 2, 3, 1, 1]},
    {id: 3426, region: "Australia", terrain: JUNGLE, edges: [3, 2, 2, 2, 3, 1]},
    {id: 3427, region: "Australia", terrain: JUNGLE},
    {id: 3428, region: "Australia", terrain: JUNGLE, edges: [2, 2, 0, 0, 0, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3524, region: "Australia", terrain: OPEN, edges: [1, 3, 2, 2, 3, 1]},
    {id: 3525, region: "Australia", terrain: MOUNTAIN, edges: [2, 3, 3, 2, 2, 2]},
    {id: 3526, region: "Australia", terrain: MOUNTAIN},
    {id: 3527, region: "Australia", terrain: MOUNTAIN, edges: [2, 2, 2, 0, 2, 2], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3624, name: "Cape York", airfield: true, region: "Australia", terrain: MIXED, edges: [1, 1, 1, 3, 3, 1]},
    {id: 3625, region: "Australia", terrain: MIXED, edges: [3, 1, 1, 1, 3, 2]},
    {
        id: 3626,
        name: "Cairns",
        city: CITY,
        airfield: true,
        port: true,
        region: "Australia",
        terrain: MIXED,
        edges: [1, 1, 1, 5, 2, 3]
    },
    {id: 3627, region: "Australia", terrain: MOUNTAIN, edges: [5, 1, 5, 2, 2, 2]},
    {id: 3628, region: "Australia", terrain: MOUNTAIN, edges: [2, 2, 0, 0, 0, 2], supply_source: JOINT_SUPPLIED_HEX},
    {
        id: 3727,
        name: "Townsville",
        airfield: true,
        city: CITY,
        port: true,
        region: "Australia",
        terrain: MIXED,
        edges: [1, 1, 1, 0, 2, 5],
        supply_source: JOINT_SUPPLIED_HEX
    },
    {id: 3828, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4028, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4228, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4428, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4628, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5028, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5228, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5428, terrain: OCEAN, edges: [1, 1, 0, 0, 0, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3927, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4127, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4327, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4527, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 4927, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5127, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 5327, terrain: OCEAN, edges: [1, 1, 1, 0, 1, 1], supply_source: JOINT_SUPPLIED_HEX},
    {id: 3119, name: "Sarong", airfield: true, region: "Guinea", terrain: JUNGLE, edges: [1, 2, 19, 1, 8, 1]},
    {id: 3219, name: "Vogelkop", resource: true, region: "Guinea", terrain: MIXED, edges: [1, 1, 1, 2, 2, 1]},
    {id: 3220, region: "Guinea", terrain: MIXED, edges: [2, 8, 3, 1, 1, 19]},
    {
        id: 3319,
        name: "Biak",
        airfield: true,
        port: true,
        island: true,
        region: "Guinea",
        terrain: OPEN,
        edges: [1, 1, 17, 24, 8, 1]
    },
    {id: 3320, region: "Guinea", terrain: JUNGLE, edges: [24, 2, 3, 1, 1, 3]},
    {id: 3420, region: "Guinea", terrain: JUNGLE, edges: [1, 3, 2, 2, 2, 17]},
    {id: 3421, region: "Guinea", terrain: MOUNTAIN, edges: [2, 2, 2, 2, 1, 3]},
    {id: 3422, region: "Guinea", terrain: JUNGLE, edges: [2, 2, 3, 1, 17, 8]},
    {id: 3519, region: "Guinea", terrain: MIXED, edges: [1, 1, 1, 3, 3, 1]},
    {
        id: 3520,
        name: "Hollandia",
        airfield: true,
        city: CITY,
        port: true,
        region: "Guinea",
        terrain: JUNGLE,
        edges: [3, 3, 2, 2, 2, 2]
    },
    {id: 3521, region: "Guinea", terrain: MOUNTAIN},
    {id: 3522, region: "Guinea", terrain: JUNGLE, edges: [2, 2, 3, 1, 1, 3]},
    {
        id: 3620,
        name: "Aitape",
        city: CITY,
        airfield: true,
        region: "Guinea",
        terrain: JUNGLE,
        edges: [1, 1, 3, 2, 3, 1]
    },
    {id: 3621, region: "Guinea", terrain: JUNGLE},
    {id: 3622, region: "Guinea", terrain: MOUNTAIN, edges: [2, 2, 3, 3, 2, 2]},
    {id: 3623, region: "Guinea", terrain: JUNGLE, edges: [3, 1, 1, 1, 1, 3]},
    {
        id: 3720,
        name: "Wewak",
        city: CITY,
        airfield: true,
        port: true,
        region: "Guinea",
        terrain: JUNGLE,
        edges: [1, 1, 1, 3, 2, 3]
    },
    {
        id: 3721,
        name: "Madang",
        city: CITY,
        airfield: true,
        region: "Guinea",
        terrain: JUNGLE,
        edges: [3, 1, 2, 2, 2, 2]
    },
    {id: 3722, region: "Guinea", terrain: MOUNTAIN, edges: [2, 2, 3, 1, 1, 3]},
    {
        id: 3822,
        name: "Lae",
        city: CITY,
        airfield: true,
        port: true,
        region: "Guinea",
        terrain: MIXED,
        edges: [1, 1, 3, 2, 2, 2]
    },
    {
        id: 3823,
        name: "Port Moresby",
        airfield: true,
        city: CITY,
        port: true,
        region: "Guinea",
        terrain: MOUNTAIN,
        edges: [2, 4, 3, 1, 1, 3]
    },
    {id: 3922, name: "Buna", city: CITY, airfield: true, region: "Guinea", terrain: MIXED, edges: [1, 1, 1, 10, 4, 3]},
    {id: 3923, region: "Guinea", terrain: MIXED, edges: [10, 8, 3, 1, 1, 3]},
    {
        id: 4024,
        name: "Gili Gili",
        airfield: true,
        city: CITY,
        port: true,
        region: "Guinea",
        terrain: MIXED,
        edges: [1, 1, 1, 1, 1, 3]
    },
    {id: 4023, name: "D`Entrecasteaux", region: "Guinea", terrain: MIXED, island: true},
    {id: 4124, name: "Rossel", region: "Guinea", terrain: MIXED, island: true},
    {id: 3719, name: "Ninigo", region: "AMandates", terrain: MIXED, island: true},
    {
        id: 3820,
        name: "Admiralty Islands",
        airfield: true,
        port: true,
        region: "AMandates",
        terrain: MIXED,
        island: true
    },
    {
        id: 4020,
        name: "Kavieng",
        airfield: true,
        city: CITY,
        port: true,
        region: "AMandates",
        terrain: MIXED,
        edges: [1, 1, 3, 1, 1, 1]
    },
    {id: 4120, region: "AMandates", terrain: MIXED, edges: [1, 1, 1, 17, 8, 3]},
    {
        id: 4021,
        name: "Rabaul",
        airfield: true,
        city: CITY,
        port: true,
        region: "AMandates",
        terrain: MIXED,
        edges: [1, 8, 17, 2, 1, 1]
    },
    {
        id: 3921,
        name: "Gasmata",
        city: CITY,
        airfield: true,
        region: "AMandates",
        terrain: MIXED,
        edges: [1, 1, 3, 1, 1, 1]
    },
    {id: 4022, region: "AMandates", terrain: MIXED, edges: [2, 17, 1, 1, 1, 3]},
    {id: 4121, name: "Green", airfield: true, region: "AMandates", terrain: MIXED, island: true},
    {id: 4221, name: "Baka", airfield: true, region: "AMandates", terrain: MIXED, island: true},
    {id: 4122, name: "Woodlark", airfield: true, region: "AMandates", terrain: MIXED, island: true},
    {
        id: 4222,
        name: "Bougainville",
        city: CITY,
        airfield: true,
        port: true,
        region: "AMandates",
        terrain: MIXED,
        island: true
    },
    {id: 4322, name: "New Georgia", airfield: true, region: "AMandates", terrain: MIXED, island: true},
    {id: 4423, name: "Guadalcanal", airfield: true, port: true, region: "AMandates", terrain: MIXED, island: true},
    {id: 4422, name: "Santa Isabel", region: "AMandates", terrain: MIXED, island: true},
    {id: 4424, name: "Rennell", region: "AMandates", terrain: MIXED, island: true},
    {id: 4522, name: "Malaita", region: "AMandates", terrain: MIXED, island: true},
    {id: 4523, name: "San Cristobal", region: "AMandates", terrain: MIXED, island: true},
    {id: 4627, region: "Oceania", terrain: MIXED, edges: [1, 1, 3, 1, 1, 1]},
    {id: 4727, region: "Hebrides", terrain: MIXED, edges: [1, 1, 3, 8, 1, 3]},
    {
        id: 4828,
        name: "Noumea",
        city: CITY,
        airfield: true,
        port: true,
        region: "Hebrides",
        terrain: MIXED,
        edges: [1, 1, 8, 8, 8, 3]
    },
    {id: 4723, name: "Ndeni", region: "Hebrides", terrain: MIXED, island: true},
    {id: 4824, name: "Tora Vanikoro", region: "Hebrides", terrain: MIXED, island: true},
    {id: 4825, name: "Espiritu Santo", airfield: true, port: true, region: "Hebrides", terrain: MIXED, island: true},
    {id: 4826, name: "Efate", airfield: true, port: true, region: "Hebrides", terrain: MIXED, island: true},
    {id: 4926, name: "Tana", airfield: true, region: "Hebrides", terrain: MIXED, island: true},
    {id: 4925, name: "Pentacost", region: "Hebrides", terrain: MIXED, island: true},
    {id: 4827, name: "Mare", region: "Hebrides", terrain: MIXED, island: true},
    {id: 5325, name: "Viti", airfield: true, port: true, region: "Oceania", terrain: MIXED, island: true},
    {id: 5425, name: "Vanua", region: "Oceania", terrain: MIXED, island: true},
    {id: 5724, name: "Tongatabu", airfield: true, region: "Oceania", terrain: MIXED, island: true},
    {id: 5823, name: "Samoe", airfield: true, port: true, region: "Oceania", terrain: MIXED, island: true},
    {id: 5525, name: "Lau Group", region: "Oceania", terrain: ATOLL},
    {id: 5423, name: "Is. le Horn", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5221, name: "Nanumea", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5321, name: "Funafuti", airfield: true, port: true, region: "Oceania", terrain: ATOLL},
    {id: 5717, name: "Canton", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5719, name: "Gardner", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5819, name: "Phoenix", region: "Oceania", terrain: ATOLL},
    {id: 5720, name: "Atafu", region: "Oceania", terrain: ATOLL},
    {id: 5821, name: "Fakaofo", region: "Oceania", terrain: ATOLL},
    {id: 5417, name: "Howland", region: "Oceania", terrain: ATOLL},
    {id: 5418, name: "Baker", region: "Oceania", terrain: ATOLL},
    {id: 5018, name: "Tarawa", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5019, name: "Nonouti", region: "Oceania", terrain: ATOLL},
    {id: 5119, name: "Onotoa", region: "Oceania", terrain: ATOLL},
    {id: 4719, name: "Nauru", airfield: true, region: "Oceania", terrain: OPEN, island: true},
    {id: 4819, name: "Ocean", region: "Oceania", terrain: OPEN, island: true},
    {id: 5814, name: "Palmyra", airfield: true, region: "Oceania", terrain: OPEN, island: true},
    {id: 5511, name: "Johnston", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 3814, name: "Guam", airfield: true, region: "Oceania", terrain: MIXED, island: true},
    {id: 4612, name: "Wake", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5108, name: "Midway", airfield: true, region: "Oceania", terrain: ATOLL},
    {id: 5708, name: "Kauai", airfield: true, region: "Hawaii", terrain: MIXED, island: true},
    {id: 5808, name: "Oahu", city: CITY, airfield: true, port: true, region: "Hawaii", terrain: MIXED, island: true},
    {id: 5908, name: "Hilo", city: CITY, airfield: true, region: "Hawaii", terrain: MIXED, island: true},
    {id: 4200, region: "Oceania", terrain: OCEAN, edges: [0, 0, 1, 1, 0, 0]},
    {id: 4100, region: "Oceania", terrain: OCEAN, edges: [0, 0, 1, 1, 1, 1]},
    {id: 4600, name: "Attu/Kiska", region: "Alaska", terrain: MIXED, island: true},
    {id: 4700, name: "Amchitka", region: "Alaska", terrain: MIXED, island: true},
    {id: 4800, name: "Adak", region: "Alaska", terrain: MIXED, island: true},
    {id: 5000, name: "Umnak", region: "Alaska", terrain: MIXED, island: true},
    {
        id: 5100,
        name: "Dutch Harbor",
        city: CITY,
        airfield: true,
        port: true,
        region: "Alaska",
        terrain: MIXED,
        island: true
    },
    {id: 3800, region: "Oceania", terrain: OCEAN, edges: [0, 0, 1, 3, 1, 0]},
    {id: 4000, region: "Oceania", terrain: OCEAN, edges: [0, 0, 1, 1, 1, 0]},
    {id: 4400, region: "Oceania", terrain: OCEAN, edges: [0, 0, 1, 1, 1, 0]},
    {id: 5200, region: "Oceania", terrain: OCEAN, edges: [0, 0, 1, 1, 1, 0]},
    {id: 3900, region: "Oceania", terrain: OCEAN, edges: [0, 1, 1, 1, 8, 1]},
    {id: 4300, region: "Oceania", terrain: OCEAN, edges: [0, 1, 1, 1, 1, 1]},
    {id: 4300, region: "Oceania", terrain: OCEAN, edges: [0, 1, 1, 1, 1, 1]},
    {id: 4500, region: "Oceania", terrain: OCEAN, edges: [0, 1, 1, 1, 1, 1]},
    {id: 4900, region: "Oceania", terrain: OCEAN, edges: [0, 1, 1, 1, 1, 1]},
]

const sp_map = [
    {id: 3017, edges: [0, 1, 1, 1, 0, 0], top: true},
    {id: 3116, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 3217, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 3316, edges: [0, 1, 1, 1, 1, 0], top: true},
    {id: 3416, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 3516, edges: [0, 0, 1, 1, 1, 1], top: true},
    {id: 3617, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 3716, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 3817, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 3916, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 4017, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 4116, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 4217, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 4316, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 4417, edges: [0, 0, 0, 1, 1, 1], top: true},
    {id: 4418, edges: [1, 0, 0, 1, 1, 1]},
    {id: 4419, edges: [1, 0, 1, 1, 1, 1]},
    {id: 4519, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 4619, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 4719, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 4819, edges: [0, 0, 1, 1, 1, 0], top: true},
    {id: 4919, edges: [0, 1, 1, 1, 1, 1], top: true},
    {id: 5019, edges: [0, 0, 0, 1, 1, 0], top: true},
    {id: 5020, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5021, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5022, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5023, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5024, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5025, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5026, edges: [1, 0, 0, 1, 1, 1]},
    {id: 5027, edges: [1, 0, 0, 0, 1, 1]},
    {id: 3018, edges: [1, 1, 1, 25, 0, 0]},
    {id: 3019, edges: [25, 1, 1, 8, 0, 0]},
    {id: 3020, edges: [8, 8, 1, 1, 0, 0]},
    {id: 3021, edges: [1, 1, 1, 1, 0, 0]},
    {id: 3022, edges: [1, 1, 1, 1, 0, 0]},
    {id: 3023, edges: [1, 1, 3, 2, 0, 0]},
    {id: 3024, edges: [2, 2, 2, 2, 0, 0]},
    {id: 3025, edges: [2, 2, 2, 0, 0, 0]},
    {id: 3026, edges: [0, 0, 0, 0, 0, 0]},
    {id: 3125, edges: [2, 2, 2, 0, 0, 2]},
    {id: 4927, edges: [1, 1, 0, 0, 1, 1]},
    {id: 5027, edges: [1, 0, 0, 0, 1, 1]},
    {id: 5028, edges: [0, 0, 0, 0, 0, 0]},
    {id: 3226, edges: [3, 3, 2, 0, 0, 2]},
    {id: 3326, edges: [3, 3, 2, 0, 0, 2]},
    {id: 3427, edges: [2, 2, 2, 0, 0, 2]},
    {id: 3527, edges: [2, 2, 2, 0, 0, 2]},
]

const GARRISONED_CITY = map.filter(h => h.city > CITY).map(h => hex_to_int(h.id))
const RESOURCE_HEX = map.filter(h => h.resource).map(h => hex_to_int(h.id))

var MAP_CONTROL_BITS = 0
var S_P_MAP_CONTROL_BITS = 0
var B_F_W_MAP_CONTROL_BITS = 0

function get_map_control_bits() {
    if (G.sid === SOUTH_PACIFIC_SCENARIO) {
        return S_P_MAP_CONTROL_BITS
    } else if (G.sid === BURMA_SCENARIO) {
        return B_F_W_MAP_CONTROL_BITS
    }
    return MAP_CONTROL_BITS
}

function get_map_data(hex) {
    if (G.sid === SOUTH_PACIFIC_SCENARIO) {
        return S_P_MAP_DATA[hex]
    } else if (G.sid === BURMA_SCENARIO) {
        return B_F_W_MAP_DATA[hex]
    }
    return MAP_DATA[hex]
}

//Build map
const MAP_DATA = []
const S_P_MAP_DATA = []
const B_F_W_MAP_DATA = []
const AIRFIELD_LINKS = []
const TUNNELING = [
    {from: hex_to_int(4825), distance: 21, to: OAHU, map: S_P_MAP_DATA, duplex: true},
    {from: hex_to_int(4826), distance: 22, to: OAHU, map: S_P_MAP_DATA, duplex: true},
    {from: hex_to_int(4828), distance: 24, to: OAHU, map: S_P_MAP_DATA, duplex: true},
    {from: hex_to_int(4926), distance: 22, to: OAHU, map: S_P_MAP_DATA, duplex: true},
    {from: hex_to_int(1912), distance: 2, to: SINGAPORE, map: B_F_W_MAP_DATA, duplex: true},
    {from: SAIGON, distance: 6, to: hex_to_int(1912), map: B_F_W_MAP_DATA, duplex: false},
]

map.forEach(h => MAP_DATA[hex_to_int(h.id)] = h)

var S_P_first_hex = []

;(function () {

    for (var i = 0; i < sp_map.length; i++) {
        var hex = hex_to_int(sp_map[i].id)
        let x = Math.floor(hex / 29)
        let y = hex % 29
        if (sp_map[i].top) {
            map_set(S_P_first_hex, x, y)
        }
    }

    for (let i = 0; i <= LAST_BOARD_HEX; ++i) {
        let hex = MAP_DATA[i]
        var x = Math.floor(i / 29)
        var y = i % 29
        var sw = (x <= 17 && y <= 12) ? 1 : 0
        if (!hex) {
            hex = {id: int_to_hex(i), terrain: OCEAN, region: "Ocean", nh: get_edge_hexes(i), sw}
            MAP_DATA[i] = hex
        }
        hex.sw = sw
        hex.edges_int = 0
        hex.coastal = false
        let nh = get_edge_hexes(i)
        for (let j = 0; j < nh.length; j++) {
            let near_hex = MAP_DATA[nh[j]]
            let nh_index = (j + 3) % 6
            let border = GROUND
            if (nh[j] < 0) {
                border = MAP_BORDER
            } else if (hex.edges) {
                border = hex.edges[j] | (hex.edges[j] & ROAD ? GROUND : 0)
            } else if (near_hex && near_hex.edges) {
                border = near_hex.edges[nh_index]
            } else if (hex.island || hex.terrain === ATOLL || hex.terrain === OCEAN) {
                border = 1
            }
            if (border & GROUND) {
                border |= UNPLAYABLE_LAND
            }
            if (border & WATER) {
                border |= UNPLAYABLE_WATER
            }
            hex.coastal = hex.coastal || (border & WATER)
            hex.edges_int = hex.edges_int | (border << 5 * j)
        }
        if (hex.terrain === ATOLL) {
            hex.island = true
        }
        if (hex.airfield || hex.port || hex.port || hex.city || hex.resource) {
            hex.named = true
        }
        if (hex.city === JAPANESE_CITY) {
            hex.supply_source |= JP_SUPPLIED_HEX
        } else if (i < 29) {
            hex.supply_source |= JOINT_SUPPLIED_HEX
        } else if (i > (LAST_BOARD_HEX - 29)) {
            hex.supply_source |= US_SUPPLIED_HEX
            hex.supply_source |= JOINT_SUPPLIED_HEX
        }
        hex.nh = get_edge_hexes(i)
        if (i === 472) {
            // remove hex only found in the burma scenario (2608)
            MAP_DATA[i] = non_playable_hex(i)
        }
        apply_south_pacific(Object.assign({}, hex))
        apply_burma(Object.assign({}, hex))
    }

    MAP_DATA[CHINA_BOX] = {
        id: int_to_hex(CHINA_BOX),
        terrain: OCEAN,
        region: "Ocean",
        airfield: true,
        edges_int: MAP_DATA[OAHU].edges_int
    }

    B_F_W_MAP_DATA[CHINA_BOX] = Object.assign({},MAP_DATA[CHINA_BOX])
    S_P_MAP_DATA[CHINA_BOX] = Object.assign({},MAP_DATA[CHINA_BOX])
    S_P_MAP_DATA[OAHU] = Object.assign({}, MAP_DATA[OAHU])
    S_P_MAP_DATA[OAHU].supply_source = JOINT_SUPPLIED_HEX | US_SUPPLIED_HEX
    S_P_MAP_DATA[OAHU].nh = []
    S_P_MAP_DATA[OAHU].edges_int = 0
    S_P_MAP_DATA[hex_to_int(4819)].terrain = OCEAN

    B_F_W_MAP_DATA[SINGAPORE] = Object.assign({}, MAP_DATA[SINGAPORE])
    B_F_W_MAP_DATA[SINGAPORE].edges_int = 0
    B_F_W_MAP_DATA[SINGAPORE].nh = []
    B_F_W_MAP_DATA[SINGAPORE].airfield = false
    B_F_W_MAP_DATA[SAIGON].nh.length = 3
    B_F_W_MAP_DATA[SAIGON].edges_int = B_F_W_MAP_DATA[SAIGON].edges_int % (1 << 5 * 4)
    B_F_W_MAP_DATA[hex_to_int(2609)].edges_int += GROUND
    B_F_W_MAP_DATA[hex_to_int(2508)].edges_int += GROUND << 5
    B_F_W_MAP_DATA[hex_to_int(1912)].nh.length = 3
    B_F_W_MAP_DATA[hex_to_int(1912)].edges_int = (B_F_W_MAP_DATA[hex_to_int(1912)].edges_int % (1 << 5 * 3))

    var t1 = [1]
    for (var i = 0; i < TUNNELING.length; i++) {
        var tunnel = TUNNELING[i]
        create_tunnel(tunnel, t1)
        if (tunnel.duplex) {
            var from = tunnel.from
            tunnel.from = tunnel.to
            tunnel.to = from
            create_tunnel(tunnel, t1)
        }
    }

    B_F_W_MAP_DATA[hex_to_int(1912)].nh.push(-1)
    B_F_W_MAP_DATA[hex_to_int(1912)].nh.push(hex_to_int(1812))
    B_F_W_MAP_DATA[hex_to_int(1912)].edges_int |= ((WATER | UNPLAYABLE_WATER) << 5 * 5)

    for (var i = 0; i < map.length; i++) {
        if (!map[i].airfield) {
            continue
        }
        var links = []
        var hex_i = hex_to_int(map[i].id)
        for (var j = 0; j < map.length; j++) {
            if (!map[j].airfield || i === j) {
                continue
            }
            var hex_j = hex_to_int(map[j].id)
            let distance = get_distance(hex_i, hex_j)
            if (distance <= 8) {
                links.push([hex_j, distance])
            }
        }
        if (hex_i === JARHAT || hex_i === DACCA || hex_i === LEDO) {
            links.push([CHINA_BOX, 1])
        }
        map_set(AIRFIELD_LINKS, hex_i, links.sort((a, b) => a[1] - b[1]).flatMap(a => a))
    }

    map_set(AIRFIELD_LINKS, CHINA_BOX, [JARHAT, 1, DACCA, 1, LEDO, 1])


    function is_controllable_hex_for_map(hex, map_data, sid) {
        return map_data.named || hex === WEST_HONSHU
            || hex === KWAI_BRIDGE
            || hex === KWAI_BRIDGE_1
            || hex === ATTU && sid === FULL_CAMPAIGN_SCENARIO
            || sid === BURMA_SCENARIO && map_data.region === "Burma"
    }

    MAP_CONTROL_BITS = 0
    MAP_DATA.forEach((data, id) => {
        if (is_controllable_hex_for_map(id, data, FULL_CAMPAIGN_SCENARIO)) {
            data.control_bit = MAP_CONTROL_BITS++
        } else {
            data.control_bit = -1
        }
	Object.freeze(data)
    })
    Object.freeze(MAP_DATA)

    S_P_MAP_CONTROL_BITS = 0
    S_P_MAP_DATA.forEach((data, id) => {
        if (is_controllable_hex_for_map(id, data, SOUTH_PACIFIC_SCENARIO)) {
            data.control_bit = S_P_MAP_CONTROL_BITS++
        } else {
            data.control_bit = -1
        }
	Object.freeze(data)
    })
    Object.freeze(S_P_MAP_DATA)

    B_F_W_MAP_CONTROL_BITS = 0
    B_F_W_MAP_DATA.forEach((data, id) => {
        if (is_controllable_hex_for_map(id, data, BURMA_SCENARIO)) {
            data.control_bit = B_F_W_MAP_CONTROL_BITS++
        } else {
            data.control_bit = -1
        }
	Object.freeze(data)
    })
    Object.freeze(B_F_W_MAP_DATA)
})()

function non_playable_hex(id) {
    return {id: id, terrain: OCEAN, region: "Ocean", edges_int: 0, nh: []}
}

function apply_south_pacific(hex) {
    var id = hex_to_int(hex.id)
    var x = Math.floor(id / 29)
    let y = id % 29
    if (map_get(S_P_first_hex, x, 0) > y || x < 20 || x > 40) {
        S_P_MAP_DATA[id] = non_playable_hex(id)
        return
    }
    var sp_map_item = sp_map.find(h => h.id === hex.id)
    if (sp_map_item && sp_map_item.edges) {
        hex.edges_int = 0
        for (let j = 0; j < 6; j++) {
            var edge = sp_map_item.edges[j]
            if (edge & GROUND) {
                edge |= UNPLAYABLE_LAND
            }
            if (edge & WATER) {
                edge |= UNPLAYABLE_WATER
            }
            hex.edges_int = hex.edges_int | (edge << 5 * j)
        }
    }
    if (x === 20) {
        hex.supply_source |= JOINT_SUPPLIED_HEX
    }
    if (x === 40) {
        hex.supply_source |= JOINT_SUPPLIED_HEX
        hex.supply_source |= US_SUPPLIED_HEX
    }
    if (sp_map_item && sp_map_item.top) {
        hex.supply_source |= JP_SUPPLIED_HEX
    }
    hex.nh = get_edge_hexes(id)
    S_P_MAP_DATA[id] = hex
}

function apply_burma(hex) {
    var id = hex_to_int(hex.id)
    var x = Math.floor(id / 29)
    let y = id % 29

    if (x === 15 && y > 9 || x === 16 && y > 9 || x >= 17 || y >= 13) {
        B_F_W_MAP_DATA[id] = non_playable_hex(id)
        return
    }
    //17.11.16. Andaman Islands
    if (hex.id === 1809) {
        hex.airfield = true
        hex.named = true
    }
    // 17.11.6 Allies trace to an ultimate supply source off the Western Map
    // edge (Maldives edge). Japanese trace to an ultimate supply source
    // supply overland to Saigon or via hex 1912
    if (hex.id === 1912 || hex.id === 2212) {
        hex.supply_source |= JP_SUPPLIED_HEX
    }
    hex.nh = get_edge_hexes(id)
    B_F_W_MAP_DATA[id] = hex
}

function create_tunnel(data, t1) {
    data.map[data.from].edges_int |= (WATER | UNPLAYABLE_WATER) << (5 * data.map[data.from].nh.length)
    data.map[data.from].nh.push(TUNNEL_BOX + t1[0])
    for (var i = 0; i < data.distance; i++) {
        var hex = {
            id: TUNNEL_BOX + t1[0],
            terrain: OCEAN,
            region: "Ocean",
            edges_int: WATER | UNPLAYABLE_WATER,
            nh: [TUNNEL_BOX + t1[0] + 1]
        }
        data.map[TUNNEL_BOX + t1[0]] = hex
        t1[0]++
    }
    data.map[TUNNEL_BOX + t1[0] - 1].nh[0] = data.to
}

function get_near_hexes(hex) {
    return get_map_data(hex).nh
}

/* }}} */

const counters = {
    control_jp: "white marker small_markers_white unit_ix_2 control",
    capture_jp: "white marker small_markers_white unit_ix_2 gray control",
    control_us: "white marker small_markers_white unit_ix_2 reduced control",
    control_br: "white marker small_markers_white unit_ix_1 control",
    capture_us: "white marker small_markers_white unit_ix_2 reduced gray control",
    control_sov: "white marker small_markers_white unit_ix_1 reduced control",
    capture_sov: "white marker small_markers_white unit_ix_1 reduced gray control",
    pow: "dkblue marker small_markers_dkblue unit_ix_2",
    pow_target: "dkblue marker small_markers_dkblue unit_ix_4",
    strat_bombing: "black marker small_markers_black unit_ix_3",
    agreement_jp: "yellow marker small_markers_yellow unit_ix_2 reduced",
    agreement_ap: "green marker small_markers_green unit_ix_3 reduced",
    rivalry_ap: "green marker small_markers_green unit_ix_3",
    rivalry_jp: "yellow marker small_markers_yellow unit_ix_2",
    asp_jp: "yellow marker big_markers_yellow big unit_ix_3",
    asp_b_jp: "yellow marker big_markers_yellow big unit_ix_3 reduced",
    aspu_jp: "yellow marker small_markers_yellow unit_ix_8",
    asp_ap: "dkblue marker big_markers_dkblue big unit_ix_1",
    asp_ap_1: "dkblue marker big_markers_dkblue big unit_ix_1 reduced",
    aspu_ap: "dkblue marker small_markers_dkblue unit_ix_1",
    aspu_ap_1: "dkblue marker small_markers_dkblue unit_ix_1 reduced",
    wie: "black marker small_markers_black unit_ix_6",
    pw: "black marker small_markers_black unit_ix_2",
    turn_pmt: "black marker small_markers_black unit_ix_1",
    turn_tr: "black marker small_markers_black unit_ix_1 reduced",
    resource_jp: "yellow marker small_markers_yellow unit_ix_7",
    resource_jp_1: "yellow marker small_markers_yellow unit_ix_7 reduced",
    pass_jp: "yellow marker small_markers_yellow unit_ix_1",
    pass_ap: "dkblue marker small_markers_dkblue unit_ix_3",
    india_status: "brown marker small_markers_brown unit_ix_1",
    india_status_surrender: "brown marker small_markers_brown unit_ix_1 reduced",
    alaska: "yellow marker small_markers_yellow unit_ix_5",
    hawaii: "yellow marker small_markers_yellow unit_ix_4",
    future_offensive_ap: "white marker big_markers_white big unit_ix_5",
    future_offensive_jp: "white marker big_markers_white big unit_ix_4",
    future_offensive_inactive: "white marker big_markers_white big unit_ix_4 gray",
    kwai_river: "blue marker big_markers_blue big unit_ix_1",
    road_jarhat: "brown marker small_markers_brown unit_ix_2",
    road_ledo: "brown marker small_markers_brown unit_ix_3",
    road_imphal: "brown marker small_markers_brown unit_ix_4",
    china: "red marker small_markers_red unit_ix_1",
    burma_road: "brown marker small_markers_black unit_ix_5", // NOTE: brown!
    burma_road_hump: "black marker small_markers_black unit_ix_5 reduced",
    china_offensive: "red marker small_markers_red unit_ix_2",
    divisions_china: "yellow marker small_markers_yellow unit_ix_6",
    air_repl: "yellow marker small_markers_yellow unit_ix_12",
    naval_repl: "yellow marker small_markers_yellow unit_ix_11",
    drawn_ap: "black marker small_markers_black unit_ix_4",
    drawn_jp: "black marker small_markers_black unit_ix_8",
    tokyo_express: "white marker big_markers_white big unit_ix_1",
    defensive_doctrine: "yellow marker big_markers_yellow big unit_ix_1",
    escorts2: "yellow marker small_markers_yellow unit_ix_3",
    escorts4: "yellow marker small_markers_yellow unit_ix_3 reduced",
    panama_canal: "blue marker big_markers_blue big unit_ix_4",
    interceptors_jp: "yellow marker big_markers_yellow big unit_ix_2",
    barges: "blue marker big_markers_blue big unit_ix_2 reduced",
    doolitle: "blue marker big_markers_blue big unit_ix_3",
    pt_boats: "blue marker big_markers_blue big unit_ix_2",
    us_sub: "blue marker big_markers_blue big unit_ix_5",
    australia_surrender: "white marker big_markers_white big unit_ix_3",
    china_surrender: "white marker big_markers_white big unit_ix_2",
    india_surrender: "white marker big_markers_white big unit_ix_11",
    burma_surrender: "white marker big_markers_white big unit_ix_10",
    dei_surrender: "white marker big_markers_white big unit_ix_9",
    malaya_surrender: "white marker big_markers_white big unit_ix_8",
    phillipines_surrender: "white marker big_markers_white big unit_ix_7",

    oos: "white marker oos top",
    isolated: "white marker isolated top",
    oos_small: "white marker oos_small",
    no_garrison: "yellow marker no_garrison control marker",
    organic_small: "red marker organic_small",
    aa_small: "dkblue marker aa_small",
    strat_small: "black marker strat_small",
    strat_air_small: "black marker strat_air_small",
    strat_bombing_small: "black marker strat_air_small",
    barges_small: "blue marker barges_small",

    mandates_surrender: "white marker big am_surrender",
    guinea_surrender: "white marker big ng_surrender",
    marshall_surrender: "white marker big mi_surrender",

    scenario_start: "black marker scenario_start",
    scenario_end: "black marker scenario_end",
    pw_casualties: "black marker pw_casualties",
    pw_bb: "black marker pw_bb",
    pw_cv: "black marker pw_cv",
    pw_failed_pow: "black marker pw_failed_pow",
}

const nations = {
    PHILIPPINES: {
        id: 0,
        name: "Philippines",
        pw: 1,
        counter: counters.phillipines_surrender,
        counter_hex: 2712,
        regions: ["Philippines"],
        keys: [2813, 2915],
    },
    MALAYA: {
        id: 1,
        name: "Malaya",
        pw: 1,
        counter: counters.malaya_surrender,
        counter_hex: 2114,
        regions: ["Malaya"],
        keys: [2014, 2015],
        flag: counters.control_br
    },
    DEI: {
        id: 2,
        name: "Dutch East Indies",
        pw: 1,
        counter: counters.dei_surrender,
        counter_hex: 2218,
        regions: ["DEI", "Java", "Sumatra", "Borneo", "Celebes"],
        keys: [2019, 1813, 1916, 2017, 2415, 2616, 2517, 2220]
    },
    BURMA: {
        id: 3,
        name: "Burma",
        pw: 1,
        counter: counters.burma_surrender,
        counter_hex: 1907,
        regions: ["Burma"],
        keys: [2008, 2106, 2206, 2305],
        flag: counters.control_br,
    },
    INDIA: {
        id: 4,
        name: "India",
        regions: ["India"],
        statuses: ["Stable", "Unrest", "Strikes", "Unstable", "Revolts"],
        counter: counters.india_surrender,
        counter_hex: 1606,
        pw: 2,
        retreat_hexes: [1005, 1307, 1308, 1208],
        keys: [1905, 2005, 2104, 2105, 2205],
        no_full_control: true,
        flag: counters.india_status,
    },
    AUSTRALIA: {
        id: 5,
        name: "Australia",
        pw: 2,
        counter: counters.australia_surrender,
        counter_hex: 3828,
        regions: ["Australia"],
        keys: [3727, 3626, 3624, 3226, 3023, 2825, 2525, 2426],
        flag: counters.control_br,
    },
    AUSTRALIAN_MANDATES: {
        id: 6,
        name: "Australian Mandates",
        counter: counters.mandates_surrender,
        counter_hex: 4320,
        regions: ["AMandates"],
        keys: [4021, 4423],
        ports: [4423, 4222, 4021, 4020, 3820],
    },
    NEW_GUINEA: {
        id: 7,
        name: "New Guinea",
        counter: counters.guinea_surrender,
        counter_hex: 3521,
        regions: ["Guinea"],
        keys: [3219, 3319, 3520, 3720, 3822, 3823, 4024]
    },
    MARSHALL: {
        id: 8,
        name: "Marshall Islands",
        counter_hex: 4515,
        counter: counters.marshall_surrender,
        regions: ["Marshall"],
        keys: [4415, 4715],
        flag: counters.control_jp
    },
    HAWAII: {
        id: 9,
        name: "Hawaii",
        keys: [5708, 5808, 5908],
        no_full_control: true,
    },
    ALASKA: {
        id: 10,
        name: "Alaska",
        keys: [4600, 4700, 4800, 5000, 5100],
        no_full_control: true,
    },
    JAPAN: {
        id: 11,
        name: "Japanese Empire",
        keys: [3407, 3506, 3507, 3607, 3706, 3705, 3606],
        no_full_control: true,
    },
    CHINA: {
        id: 12,
        pw: 2,
        counter: counters.china_surrender,
        counter_hex: int_to_hex(KUNMING),
        statuses: ["Stable Front", "Unstable Front", "Major Breakthrough", "Threat to Chunking", "Chunking Falls", "Government Collapsed"],
        name: "China",
        no_full_control: true,
        flag: counters.china,
    },
}

const events = {
    FAILED_POW: {
        id: 0,
        counter: counters.pw_failed_pow,
    },
    ALLIED_NATIONS_SURRENDERS: {
        id: 1,
        cause: "allied nations surrendered [16.41]",
        pw: -2,
        nations: [nations.AUSTRALIA, nations.BURMA, nations.DEI, nations.MALAYA, nations.PHILIPPINES, nations.CHINA, nations.INDIA]
            .map(n => n.id)
    },
    ALASKA_OCCUPATION: {
        id: 2,
        pw: -1,
        counter: counters.alaska,
        name: "Alaska",
        cause: "Alaska occupation",
        nation: nations.ALASKA,
        turns_to_control: 3,
        keys: [4600, 4700, 4800, 5000, 5100]
    },
    HAWAII_OCCUPATION: {
        id: 3,
        pw: -1,
        counter: counters.hawaii,
        nation: nations.HAWAII,
        name: "Hawaii",
        cause: "Hawaii occupation",
        turns_to_control: 2,
        keys: [5708, 5808, 5908, 5108]
    },
    JAPAN_LACK_OF_RESOURCES: {
        id: 4,
        cause: "Japan controls 3 or fewer resource hexes",
        pw: 3,
    },
    STRAT_BOMBING: {
        id: 5,
        pw: 1,
        cause: "successful strategic bombing",
    },
    LACK_US_CV: {
        id: 6,
        cause: "no US CV units",
        counter: counters.pw_cv,
        pw: -1,
    },
    US_CASUALTIES: {
        id: 7,
        cause: "US Casualties [16.45]",
        counter: counters.pw_casualties,
        pw: -1,
    },
    FUTURE_OFFENSIVE_JP: {
        id: 8,
    },
    FUTURE_OFFENSIVE_AP: {
        id: 9,
    },
    KWAI_RIVER_BRIDGE: {
        id: 10,
        road: true,
        name: "River Kwai",
        counter: counters.kwai_river,
        keys: [2109, 2108],
    },
    JARHAT_ROAD: {
        id: 11,
        road: true,
        name: "Jarhat",
        counter: counters.road_jarhat,
        keys: [2104],
    },
    IMPHAL_ROAD: {
        id: 12,
        road: true,
        name: "Imphal",
        counter: counters.road_imphal,
        keys: [2105],
    },
    LEDO_ROAD: {
        id: 13,
        road: true,
        name: "Ledo",
        counter: counters.road_ledo,
        keys: [2205],
    },
    CHINA_OFFENSIVE: {
        id: 14,
    },
    HUMP: {
        id: 15,
    },
    AUSTRALIA_SURRENDER: {
        id: 16,
    },
    INDEPENDENCE_CAMPAIGN: {
        id: 17,
    },
    TOKYO_EXPRESS: {
        id: 18,
        counter: counters.tokyo_express,
        once_per_turn: true,
    },
    NEW_OPERATION_PLAN: {
        id: 19,
    },
    JP_ESCORTS: {
        id: 20,
    },
    PT_BOATS: {
        id: 21,
    },
    SUBMARINE_DOCTRINE: {
        id: 22,
    },
    BARGES: {
        id: 23,
    },
    PANAMA_CANAL: {
        id: 24,
    },
    INTERCEPTORS: {
        id: 25,
    },
    TOJO: {
        id: 26,
    },
    DOOLITLE: {
        id: 27,
    },
    JAPAN_TRACE_RESOURCES: {
        id: 28,
        name: "Japanese Empire surrenders by lack of resources",
        keys: [3307, 3704, 3407, 3506, 3507, 3607, 3706, 3705]
    },
    MARSHALL_CAPTURED: {
        id: 29,
    },
    ALASKA_OCCUPATION_HEXES: {
        id: 30
    },
    CHINA_STATUS: {
        id: 31
    },
    INDIA_STATUS: {
        id: 32
    },
    LACK_US_BB: {
        id: 33,
        cause: "no US naval units",
        counter: counters.pw_bb,
        pw: -1,
    },
}

const ROAD_EVENTS = Object.keys(events).filter(k => events[k].road).map(k => {
    var event = events[k]
    event.keys = event.keys.map(h => hex_to_int(h))
    return event
})

/* }}} */
/* {{{ js/common/utils.js */
function is_event_active(event) {
    var data = G.events[event.id]
    if (Array.isArray(data)) {
        return data[data.length - 1] === G.turn
    }
    return G.events[event.id]
}

function for_each_card(apply) {
    for (let i = 1; i < cards.length; i++) {
        var card = cards[i]
        var returned = apply(i, card)
        if (returned) {
            return returned
        }

    }
}

function format_cards(cards, sep = ", ") {
    return cards.map(card_get_log_str).join(sep)
}

function format_units(units, sep = ", ") {
    return units.map(unit_get_log_str).join(sep)
}

function format_hexes(hexes, sep = ", ") {
    return hexes.map(hex_get_log_str).join(sep)
}

function hex_to_int(i) {
    return (Math.floor(i / 100) - 10) * 29 + i % 100
}

function int_to_hex(i) {
    return (Math.floor(i / 29) * 100) + 1000 + i % 29
}

function get_direction(from, to) {
    var x = ((from) % 29)
    var d = ((from - x) / 29) & 1
    switch (from - to + 30 + d * 10) {
        case 31:
            return 0
        case 2:
            return 1
        case 1:
            return 2
        case 29:
            return 3
        case 59:
            return 4
        case 60:
            return 5
        case 41:
            return 0
        case 11:
            return 1
        case 10:
            return 2
        case 39:
            return 3
        case 68:
            return 4
        case 69:
            return 5
    }
    return 0
}

function get_edge_hexes(hex) {
    var y = hex % 29
    var x = (hex - y) / 29
    var y_diff = 1 - (x & 1)
    var y1_diff = 1 - y_diff
    var result = []
    result.push((-y >> 31) * hex * -1 - 1)                                                                          //N or -1
    result.push((-((x - 50 >> 31) & (-y1_diff | -hex % 29 >> 31)) - 1) * (hex + 30 - y_diff) + hex + 29 - y_diff)   //NE or -1
    result.push((-((x - 50 >> 31) & ((-hex - 1) % 29 >> 31)) - 1) * (hex + 30 + y1_diff) + hex + 29 + y1_diff)      //SE or -1
    result.push((-((-hex - 1 - y1_diff) % 29 >> 31) - 1) * (hex + 2) + hex + 1)                                     //S or -1
    result.push((-((-x >> 31) & ((-hex - 1) % 29 >> 31)) - 1) * (hex - 28 + y1_diff) + hex - 29 + y1_diff)      //SW or -1
    result.push((-((-x >> 31) & (-y1_diff | -hex % 29 >> 31)) - 1) * (hex - 28 - y_diff) + hex - 29 - y_diff)   //NW or -1
    return result
}

function for_each_hex_in_range(hex, range, lambda) {
    lambda(hex)
    const y = hex % 29
    const x = (hex - y) / 29
    const d = x & 1
    var i

    for (var j = -range; j <= range; j++) {
        if (x + j < 0 || x + j > 50) {
            continue
        }
        const d2 = Math.abs(j) & 1
        var current = (x + j) * 29 + y
        lambda(current)
        var limit = (range - d2) / 2 + (1 - d) * d2 + Math.floor((range - Math.abs(j)) / 2)
        i = 0
        while (current % 29 > 0 && i < limit) {
            current -= 1
            lambda(current)
            i++
        }
        limit = (range - d2) / 2 + d * d2 + Math.floor((range - Math.abs(j)) / 2)
        current = (x + j) * 29 + y
        i = 0
        while ((current) % 29 < 28 && i < limit) {
            current += 1
            lambda(current)
            i++
        }
    }
}


function get_distance(a, b) {
    const colA = Math.floor(a / 29);
    const rowA = a % 29;
    const colB = Math.floor(b / 29);
    const rowB = b % 29;

    const dx = colB - colA;
    const dy = 2 * (rowB - rowA) + (colB % 2) - (colA % 2);

    return Math.max(Math.abs(dx), Math.abs(dy + dx) / 2, Math.abs(dy - dx) / 2);
}

function in_range_on_map(first_hex, range, hexes, faction = AP) {
    var result = []
    for (var i = 0; i < hexes.length; i++) {
        var hex = hexes[i]
        if (get_map_data(hex).sw) {
            return slow_in_range(first_hex, range, hexes, faction)
        }
        if (get_distance(first_hex, hex) > range) {
            //nothing
        } else if (get_map_data(hex).sw || get_map_data(first_hex).sw) {
            return slow_in_range(first_hex, range, hexes, faction)
        } else {
            set_add(result, hex)
        }
    }
    return result
}

function slow_in_range(first_hex, range, hexes, faction) {
    var queue = [first_hex]
    var distance_map = []
    var result = []
    distance_map[first_hex] = 1
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var distance = distance_map[item] + 1
        var MD = get_map_data(item)
        var nh_list = get_near_hexes(item)
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > range + 1 || (distance_map[nh] <= distance) || ((MD.edges_int >> 5 * j) % 32) === 0) {
                continue
            }
            distance_map[nh] = distance
            queue.push(nh)
        }
    }
    hexes.forEach(h => {
        if (distance_map[h] && (faction !== JP || get_map_data(h).region !== "IChina")) {
            set_add(result, h)
        }
    })
    return result
}

function get_jp_resources() {
    return array_count(RESOURCE_HEX, h => is_space_controlled(h, JP) && get_map_data(h).resource)
}

function get_china_offensive_modifiers() {
    var result = {
        log: [],
        burma_road: 0,
        air_support: 0,
        divisions: G.china_divisions
    }
    result.burma_road = (G.sid === SOUTH_PACIFIC_SCENARIO) ? 0 : ((2 - G.burma_road) * 4)
    result.log.push(`>Japanese divisions in China ${G.china_divisions}.`)
    result.log.push(`>+${result.burma_road} (Burma road).`)

    if (G.sid === SOUTH_PACIFIC_SCENARIO) {
        result.air_support++
        result.log.push(`>+1 ${unit_get_log_str(ap_air("14_lrb"))}.`)
    } else {
        for_each_unit((u, piece, location) => {
            if (location === CHINA_BOX && (piece.type !== "lrb" || u === LRB_14) && !set_has(G.oos, u)) {
                result.log.push(`>+1 ${unit_get_log_str(u)}.`)
                result.air_support++
            }
        })
    }
    return result
}

/* log formatting helper functions*/

// below are all functions for pretty formatting (tooltips, hover to piece on click etc) in the log

function card_get_log_str(c) {
    return `C${c}`
}

function hex_get_log_str(h) {
    return `H${h}`
}

function unit_get_log_str(p) {
    if (pieces[p].faction === JP)
        return "u" + p
    return "U" + p
}

function format_move(header, path) {
    return `^${header}|${path.join(" >\xa0")}^`
}

function format_details(header, items) {
    if (Array.isArray(items))
        items = items.join(", ")
    return `^${header}|${items}^`
}

function units_str(units) {
    return format_details(`${unit_get_log_str(units[0])} with ${units.length - 1} units`, format_units(units))
}

function hexes_str(units) {
    return format_details(`${hex_get_log_str(units[0])} and ${units.length - 1} hexes`, format_hexes(units))
}

function scenario_data() {
    return SCENARIO_DATA[G.sid]
}

function solely_occupied_land(hex, faction) {
    return G.supply_cache[hex] & JP_GAH_UNITS << (faction) && !(G.supply_cache[hex] & JP_GAH_UNITS << (1 - faction))
}

function get_wie_level() {
    if (G.wie <= 2) {
        return "No effect"
    } else if (G.wie <= 5) {
        return "Level 1"
    } else if (G.wie <= 7) {
        return "Level 2"
    } else if (G.wie <= 9) {
        return "Level 3"
    } else if (G.wie <= 10) {
        return "Level 4"
    }
}

// Bit flags. bits = "array" of dwords e.g. G.my_bits. index = which bit are we setting, bool_value = true or false
function bit_set(bits, index, bool_value) {
    var w = index >> 5
    var b = index & 31
    var m = 1 << b
    if (bool_value) {
        bits[w] |= m
    } else {
        bits[w] &= ~m
    }
}

function bit_get(bits, index) {
    var w = index >> 5
    var b = index & 31
    return ((bits[w] >> b) & 1)
}

// Initializes bitflag field, given the maximum number of bits possible
function bit_init(total_bits) {
    return new Array((total_bits + 31) >> 5).fill(0)
}


function array_equals(a, b) {
    if (a.length !== b.length) {
        return false
    }
    for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
            return false
        }
    }
    return true
}

function freeze_all() {
    // freeze static data to prevent accidental changes
    Object.freeze(cards)
    cards.forEach(x => Object.freeze(x))
    // freeze static data to prevent accidental changes
    Object.freeze(pieces)
    pieces.forEach(x => Object.freeze(x))
}

function is_cv_unit(piece) {
    return piece.br && piece.class === "naval"
}
/* }}} */
/* {{{ js/common/library.js */
// Fast deep copy for objects without cycles
function object_copy(original) {
    var copy, i, n, v
    if (Array.isArray(original)) {
        n = original.length
        copy = new Array(n)
        for (i = 0; i < n; ++i) {
            v = original[i]
            if (typeof v === "object" && v !== null)
                copy[i] = object_copy(v)
            else
                copy[i] = v
        }
        return copy
    } else {
        copy = {}
        for (i in original) {
            v = original[i]
            if (typeof v === "object" && v !== null)
                copy[i] = object_copy(v)
            else
                copy[i] = v
        }
        return copy
    }
}

// Array remove and insert (faster than splice)

function array_count(array, pred) {
    var n = 0
    for (var item of array)
        if (pred(item))
            ++n
    return n
}

function array_delete(array, index) {
    var i, n = array.length
    for (i = index + 1; i < n; ++i)
        array[i - 1] = array[i]
    array.length = n - 1
}

function array_delete_item(array, item) {
    var i, n = array.length
    for (i = 0; i < n; ++i)
        if (array[i] === item)
            return array_delete(array, i)
}

function array_insert(array, index, item) {
    for (var i = array.length; i > index; --i)
        array[i] = array[i - 1]
    array[index] = item
}

function array_delete_pair(array, index) {
    var i, n = array.length
    for (i = index + 2; i < n; ++i)
        array[i - 2] = array[i]
    array.length = n - 2
}

function array_insert_pair(array, index, key, value) {
    for (var i = array.length; i > index; i -= 2) {
        array[i] = array[i - 2]
        array[i + 1] = array[i - 1]
    }
    array[index] = key
    array[index + 1] = value
}

// Set as plain sorted array

function set_clear(set) {
    set.length = 0
}

function set_has(set, item) {
    var a = 0
    var b = set.length - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = set[m]
        if (item < x)
            b = m - 1
        else if (item > x)
            a = m + 1
        else
            return true
    }
    return false
}

function set_add(set, item) {
    var a = 0
    var b = set.length - 1
    // optimize fast case of appending items in order
    if (item > set[b]) {
        set[b + 1] = item
        return
    }
    while (a <= b) {
        var m = (a + b) >> 1
        var x = set[m]
        if (item < x)
            b = m - 1
        else if (item > x)
            a = m + 1
        else
            return
    }
    array_insert(set, a, item)
}

function set_delete(set, item) {
    var a = 0
    var b = set.length - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = set[m]
        if (item < x)
            b = m - 1
        else if (item > x)
            a = m + 1
        else {
            array_delete(set, m)
            return
        }
    }
}

function set_toggle(set, item) {
    var a = 0
    var b = set.length - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = set[m]
        if (item < x)
            b = m - 1
        else if (item > x)
            a = m + 1
        else {
            array_delete(set, m)
            return
        }
    }
    array_insert(set, a, item)
}

// Map as plain sorted array of key/value pairs

function map_clear(map) {
    map.length = 0
}

function map_has(map, key) {
    var a = 0
    var b = (map.length >> 1) - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = map[m << 1]
        if (key < x)
            b = m - 1
        else if (key > x)
            a = m + 1
        else
            return true
    }
    return false
}

function map_get(map, key, missing) {
    var a = 0
    var b = (map.length >> 1) - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = map[m << 1]
        if (key < x)
            b = m - 1
        else if (key > x)
            a = m + 1
        else
            return map[(m << 1) + 1]
    }
    return missing
}

function map_set(map, key, value) {
    var a = 0
    var b = (map.length >> 1) - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = map[m << 1]
        if (key < x)
            b = m - 1
        else if (key > x)
            a = m + 1
        else {
            map[(m << 1) + 1] = value
            return
        }
    }
    array_insert_pair(map, a << 1, key, value)
}

function map_delete(map, key) {
    var a = 0
    var b = (map.length >> 1) - 1
    while (a <= b) {
        var m = (a + b) >> 1
        var x = map[m << 1]
        if (key < x)
            b = m - 1
        else if (key > x)
            a = m + 1
        else {
            array_delete_pair(map, m << 1)
            return
        }
    }
}

function map_get_set(map, key) {
    var set = map_get(map, key, null)
    if (set === null)
        map_set(map, key, (set = []))
    return set
}

function map_for_each(map, f) {
    for (var i = 0; i < map.length; i += 2)
        f(map[i], map[i + 1])
}

function map_filter(map, pred) {
    var i = 0
    while (i < map.length) {
        if (pred(map[i], map[i+1]))
            i += 2
        else
            array_delete_pair(map, i)
    }
}

/* }}} */
/* {{{ js/common/scenario.js */
const S_P_DECK = S_P_deck()
const B_F_W_DECK = B_F_W_deck()

const SCENARIO_DATA = [
    {
        id: SOUTH_PACIFIC_SCENARIO,
        name: "South Pacific",
        victory: victory_south_pacific,
        has_card: c => set_has(S_P_DECK, c),
        last_turn: 6,
        first_turn: 3,
    },
    {
        id: FULL_CAMPAIGN_SCENARIO,
        name: "1941-1945 (The Full Campaign)",
        victory: victory_1945,
        last_turn: 12,
        first_turn: 1,
    },
    {
        id: SHORT_CAMPAIGN_SCENARIO,
        name: "1942-1945 (The Shortened Campaign)",
        victory: victory_1945,
        last_turn: 12,
        first_turn: 2,
    },
    {
        id: EVEN_SHORT_CAMPAIGN_SCENARIO,
        name: "1943-1945 (The Even Shorter Campaign)",
        victory: victory_1945,
        last_turn: 12,
        first_turn: 5,
    },
    {
        id: YEAR_1942_SCENARIO,
        name: "1942 One Year Scenario",
        victory: victory_1942,
        one_year: true,
        last_turn: 4,
        first_turn: 2,
    },
    {
        id: YEAR_1943_SCENARIO,
        name: "1943 One Year Scenario",
        victory: victory_1943,
        one_year: true,
        last_turn: 7,
        first_turn: 5,
    },
    {
        id: 9,
        name: "1944 One Year Scenario",
        victory: victory_1944,
        one_year: true,
        last_turn: 10,
        first_turn: 8,
    },
    {
        id: YEAR_1942_1943_SCENARIO,
        name: "1942-1943 Two Year Scenario",
        victory: victory_1943,
        last_turn: 7,
        first_turn: 2,
    },
    {id: 7, name: "1943-1944 Two Year Scenario", victory: victory_1944, last_turn: 10, first_turn: 5,},
    {id: 4, name: "1942-1944 Three Year Scenario", victory: victory_1944, last_turn: 10,first_turn: 2},
    {
        id: BURMA_SCENARIO,
        name: "Burma: The Forgotten War, 1943-1944",
        has_card: c => set_has(B_F_W_DECK, c),
        victory: victory_burma,
        last_turn: 9,
        first_turn: 6,
    },
]

SCENARIO_DATA.forEach(s => {
    if (!s.has_card) {
        s.has_card = a => true
    }
    s.removed_cards = []
})

SCENARIO_DATA.sort((a, b) => a.id - b.id)

function S_P_deck() {
    var ap_draw = [8, 13, 20, 21, 23, 24, 25, 27, 28, 29, 31, 32, 36, 40, 43, 44, 46, 50, 52, 56, 64, 66, 81, 82]
    var jp_draw = [9, 13, 16, 17, 20, 23, 25, 27, 28, 29, 32, 33, 34, 35, 42, 44, 48, 49, 51, 52, 73, 75, 84, 85]
    var deck = []
    jp_draw.map(c => find_card(0, c)).forEach(c => set_add(deck, c))
    ap_draw.map(c => find_card(1, c)).forEach(c => set_add(deck, c))
    return deck
}

function B_F_W_deck() {
    var ap_draw = [2, 7, 18, 19, 22, 26, 33, 34, 38, 39, 41, 42, 48, 49, 52, 57, 58, 59, 60, 77, 78, 81, 82, 83]
    var jp_draw = [3, 4, 5, 6, 7, 8, 15, 16, 21, 22, 26, 33, 39, 40, 41, 42, 48, 49, 50, 53, 54, 67, 82, 86]
    var deck = []
    jp_draw.map(c => find_card(0, c)).forEach(c => set_add(deck, c))
    ap_draw.map(c => find_card(1, c)).forEach(c => set_add(deck, c))
    return deck
}

function victory_burma() {
    var result = {
        vp: 0,
        text: [],
        won_side: -1,
        won_text: "",
    }

    //A. China track: +1 VP per box left or –1 per box right of the Major
    // Breakthrough Box. If China Surrenders, receive a bonus +3
    // victory points for a total of +5 VP and the China track can no
    // longer be altered for the rest of the game.

    if (G.events[events.CHINA_STATUS.id] === 5) {
        result.vp += 5
        result.text.push(`+5 VP - China surrendered.`)
    } else {
        adjust_vp(result, Math.min(G.events[events.CHINA_STATUS.id] - 2, 3), "China government status")
    }
    if (G.burma_road >= 1) {
        //B. Burma Road is closed: +3 VP
        result.vp += 3
        result.text.push(`3 VP - Burma Road is closed.`)
    } else {
        //C. Burma Road is open: –1 VP
        result.vp -= 1
        result.text.push(`-1 VP - Burma Road is open.`)
    }
    //D. For each box US Political Will is below 4: +1 per box. Example,
    //a US Political Will of 3 equals +1 VP. Cumulative with Victory
    //Condition E.
    if (G.political_will < 4) {
        result.vp += 4 - G.political_will
        result.text.push(`+${4 - G.political_will} VP - Political will.`)
    } else {
        result.text.push(`0 VP - Political will >= 4.`)
    }
    //E. War in Europe: +1 VP if WiE is a negative number (not zero) or
    //–1 if WiE is a positive number (not zero). If zero, 0 VP.
    if (G.wie <= 2) {
        result.vp -= 1
        result.text.push(`-1 VP - War in Europe > 0`)
    } else if (G.wie > 3) {
        result.vp += 1
        result.text.push(`1 VP - War in Europe < 0`)
    }
    //F. For controlling each hex of Northern India, +1 VP per hex
    var india = array_count(nations.INDIA.keys, i => is_space_controlled(hex_to_int(i), JP))
    adjust_vp(result, india, "Japanese controlled hexes of Northern India", nations.INDIA.keys.map(i => hex_to_int(i)))
    //G. For India Unrest or Strikes, +1 Victory Point (awarded on the last game turn)
    var india_status = G.events[events.INDIA_STATUS.id]
    if (india_status > 0 && india_status <= 2) {
        result.vp += 1
        result.text.push(`+1 VP - India ${nations.INDIA.statuses[india_status]}.`)
        //H. For India Unstable, Revolts, or Surrender; +2 VPs (awarded on the last game turn).
    } else if (india_status > 0) {
        result.vp += 2
        result.text.push(`+2 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else {
        result.text.push(`0 VP - India ${nations.INDIA.statuses[india_status]}.`)
    }
    //I. Rangoon is Allied control: –2 VP (no additional VPs for the resource hex).
    if (is_space_controlled(RANGOON, AP)) {
        result.vp -= 2
        result.text.push(`-2 VP - Rangoon is Allied controlled.`)
        //J. Rangoon is Japanese Control: +2 VP
    } else {
        result.vp += 2
        result.text.push(`2 VP - Rangoon is Japanese controlled.`)
    }
    //K. If the Allies are under ISR at the end of the game +1 VP.
    if (G.inter_service[AP]) {
        result.vp += 1
        result.text.push(`1 VP - Allies are under ISR.`)
    }
    //L. If the Japanese are under ISR at the end of the game –1 VP
    if (G.inter_service[JP]) {
        result.vp -= 1
        result.text.push(`-1 VP - Japan is under ISR.`)
    }

    return result
}

function get_mandate_control() {
    if (is_space_controlled(RABAUL, JP) && is_space_controlled(GUADALCANAL, JP)) {
        return JP
    } else if (is_space_controlled(RABAUL, AP) && is_space_controlled(GUADALCANAL, AP)) {
        return AP
    }
    return G.surrender[nations.AUSTRALIAN_MANDATES.id] ? JP : AP
}

function victory_1942() {
    var hawaii = [hex_to_int(5708), hex_to_int(5808), hex_to_int(5908)]
    hawaii.forEach(h => {
        if (is_faction_units(h, JP)) {
            set_add(G.captured_once, h)
        }
    })
    var result = {
        vp: 0,
        text: [],
        won_side: -1,
        won_text: "",
    }

    if (G.events[events.CHINA_STATUS.id] === 5) {
        result.vp += 9
        result.text.push(`+9 VP - China surrendered`)
    } else {
        adjust_vp(result, Math.min(G.events[events.CHINA_STATUS.id], 4), "China Government Front Status")
    }
    binary_vp(result, G.burma_road >= 1, 1, "The Burma Road is closed", `The Burma Road is open`)
    binary_vp(result, !check_supply_line(hex_to_int(3727), OAHU, AP), 5, "Townsville isolated from Oahu",
        "Townsville was not isolated", [hex_to_int(3727), OAHU])

    var india = array_count(nations.INDIA.keys, i => is_space_controlled(hex_to_int(i), JP))
    adjust_vp(result, india, "Japanese controlled hexes of Northern India", nations.INDIA.keys.map(i => hex_to_int(i)))
    var india_status = G.events[events.INDIA_STATUS.id]
    if (india_status > 0 && india_status <= 2) {
        result.vp += 1
        result.text.push(`+1 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else if (india_status > 0) {
        result.vp += 2
        result.text.push(`+2 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else {
        result.text.push(`0 VP - India ${nations.INDIA.statuses[india_status]}.`)
    }
    binary_vp(result, get_mandate_control() === JP, 1, "Japanese control of Australian Mandates", `Allied control of Australian Mandates`)
    var new_guinea = 0
    nations.NEW_GUINEA.keys.map(k => hex_to_int(k)).forEach(h => {
        if (is_space_controlled(h, JP) && get_map_data(h).port && get_map_data(h).region === "Guinea") {
            new_guinea++
        }
    })
    binary_vp(result, new_guinea >= 4, 2, `Japanese control of ${new_guinea} >= 4 New Guinea ports`,
        `Japanese control of ${new_guinea} < 4 New Guinea ports`, nations.NEW_GUINEA.keys.map(h => hex_to_int(h)).filter(h => h !== VOGELKOP))
    if (G.political_will <= 5) {
        result.vp += 6 - G.political_will
        result.text.push(`+${6 - G.political_will} VP - Political will`)
    } else if (G.political_will >= 6) {
        result.vp -= G.political_will - 5
        result.text.push(`-${G.political_will - 5} VP - Political will`)
    }

    binary_vp(result, set_has(G.captured_once, OAHU), 3, `Oahu was captured`,
        "Oahu was not captured")
    binary_vp(result, set_has(G.captured_once, hex_to_int(5708)), 1, `Kauai was captured`,
        "Kauai was not captured")
    binary_vp(result, set_has(G.captured_once, hex_to_int(5908)), 1, `Hawaii was captured`,
        "Hawaii was not captured")
    binary_vp(result, is_space_controlled(hex_to_int(5108), JP) && is_faction_units(hex_to_int(5108), JP), 1,
        `Midway was captured`,
        "Midway was not captured", [hex_to_int(5108)])
    binary_vp(result, is_space_controlled(hex_to_int(4612), JP) && is_faction_units(hex_to_int(4612), JP), 1,
        `Wake island was captured`,
        "Wake island was not captured", [hex_to_int(4612)])
    binary_vp(result, is_space_controlled(ATTU, JP), 1,
        `Attu/Kiska was captured`,
        "Attu/Kiska was not captured", [ATTU])
    binary_vp(result, is_space_controlled(hex_to_int(5100), JP), 2,
        `Dutch Harbor was captured`,
        "Dutch Harbor was not captured", [hex_to_int(5100)])
    binary_vp(result, get_jp_resources() <= 12, -3,
        `Japan control 12 resource hexes or less`,
        "Japan control more than 12 resource hexes", RESOURCE_HEX)
    if (get_jp_resources() < 12) {
        result.won_side = AP
        result.won_text = "Japan captured less than 12 resource hexes"
    }
    return result
}

function check_supply_line(hex1, hex2, faction) {
    var queue = [hex1]
    const overland_set = []
    const oversea_set = []
    if (!is_space_controlled(hex1, faction) || !is_space_controlled(hex2, faction)) {
        return false
    }
    if (get_map_data(hex1).terrain > OCEAN) {
        overland_set.push(hex1)
    }
    if (get_map_data(hex1).coastal) {
        oversea_set.push(hex1)
    }
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        const overland = set_has(overland_set, item)
        const non_neutral_zoi_s = (G.supply_cache[item] & JP_ZOI << (1 - faction) && !(G.supply_cache[item] & JP_ZOI_NTRL << (1 - faction)))
        const friendly_port_s = supply_port(item, faction)
        const occupied_land_s = G.supply_cache[item] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[item] & JP_GAH_UNITS << faction)
        const oversea = set_has(oversea_set, item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var reachable = false
            const friendly_port = friendly_port_s || supply_port(nh, faction)
            const occupied_land = occupied_land_s || G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!set_has(overland_set, nh) && (overland || friendly_port) && MD.edges_int & GROUND << 5 * j && !occupied_land) {
                reachable = true
                set_add(overland_set, nh)
            }
            const non_neutral_zoi = non_neutral_zoi_s || G.supply_cache[nh] & JP_ZOI << (1 - faction) && !(G.supply_cache[nh] & JP_ZOI_NTRL << (1 - faction))
            if (!set_has(oversea_set, nh) && (oversea || friendly_port) && MD.edges_int & WATER << 5 * j && !non_neutral_zoi) {
                reachable = true
                set_add(oversea_set, nh)
            }
            if (reachable) {
                if (nh === hex2) {
                    return true
                }
                queue.push(nh)
            }
        }
    }
    return false
}

function victory_1943() {
    var hawaii = [hex_to_int(5708), hex_to_int(5808), hex_to_int(5908)]
    hawaii.forEach(h => {
        if (is_faction_units(h, JP)) {
            set_add(G.captured_once, h)
        }
    })
    var result = {
        vp: 0,
        text: [],
        won_side: -1,
        won_text: "",
    }
    binary_vp(result, G.events[events.CHINA_STATUS.id] >= 5, 5, "China surrendered", `China did not surrender`)
    binary_vp(result, G.burma_road >= 1, 1, "The Burma Road is closed", `The Burma Road is open`)
    binary_vp(result, !check_supply_line(hex_to_int(3727), OAHU, AP), 5, "Townsville isolated from Oahu",
        "Townsville was not isolated", [hex_to_int(3727), OAHU])

    var india = array_count(nations.INDIA.keys, i => is_space_controlled(hex_to_int(i), JP))
    adjust_vp(result, india, "Japanese controlled hexes of Northern India", nations.INDIA.keys.map(i => hex_to_int(i)))
    var india_status = G.events[events.INDIA_STATUS.id]
    if (india_status > 0 && india_status <= 2) {
        result.vp += 1
        result.text.push(`+1 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else if (india_status > 0) {
        result.vp += 2
        result.text.push(`+2 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else {
        result.text.push(`0 VP - India ${nations.INDIA.statuses[india_status]}.`)
    }
    var mandate_diff = 0
    if (get_mandate_control() === JP) {
        mandate_diff = 3
    } else {
        mandate_diff = -3
    }
    adjust_vp(result, mandate_diff, "Control of Australian Mandates")
    if (mandate_diff >= 3) {
        var mandate_count = 0
        var mandate_hexes = []
        for_each_hex_in_range(RABAUL, 5, h => {
            if (get_map_data(h).region === "AMandates") {
                mandate_hexes.push(h)
            }
            if (is_space_controlled(h, AP) && get_map_data(h).region === "AMandates" && get_map_data(h).named) {
                mandate_count++
            }
        })
        binary_vp(result, mandate_count >= 4,
            -1, "Allies control more than 3 Australian Mandate hexes", `Allies do not control 4 Australian Mandate hexes`,
            mandate_hexes
        )
    }
    if (G.political_will <= 5) {
        result.vp += 6 - G.political_will
        result.text.push(`+${6 - G.political_will} VP - Political will`)
    } else if (G.political_will >= 6) {
        result.vp -= G.political_will - 5
        result.text.push(`-${G.political_will - 5} VP - Political will`)
    }
    binary_vp(result, set_has(G.captured_once, OAHU), 3, `Oahu was captured`,
        "Oahu was not captured")
    binary_vp(result, set_has(G.captured_once, hex_to_int(5708)), 1, `Kauai was captured`,
        "Kauai was not captured")
    binary_vp(result, set_has(G.captured_once, hex_to_int(5908)), 1, `Hawaii was captured`,
        "Hawaii was not captured")
    binary_vp(result, check_nation_controlled(nations.MARSHALL, AP),
        -3, "Allies control Marshall Islands", `Allies do not control Marshall Islands`,
        nations.MARSHALL.keys.map(h => hex_to_int(h))
    )
    var ng_ap = check_nation_controlled(nations.NEW_GUINEA, AP)
    binary_vp(result, ng_ap,
        -3, "Allies control New Guinea", `Allies do not control New Guinea`,
        nations.NEW_GUINEA.keys.map(h => hex_to_int(h))
    )
    if (!ng_ap) {
        var new_guinea = array_count(nations.NEW_GUINEA.keys.map(k => hex_to_int(k)),
            h => get_map_data(h).port && is_space_controlled(h, AP))
        binary_vp(result, new_guinea >= 4, -1, `Allied control of ${new_guinea} >= 4 New Guinea ports`,
            `Allied control of ${new_guinea} < 4 New Guinea ports`, nations.NEW_GUINEA.keys.map(h => hex_to_int(h)).filter(h => h !== VOGELKOP))
    }
    var tokyo_ports = 0
    var tokyo_ports_list = []
    for_each_hex_in_range(TOKYO, 11, h => {
        if (!get_map_data(h).port) {
            return
        }
        tokyo_ports_list.push(h)
        if ((is_space_controlled(h, AP))) {
            tokyo_ports++
        }
    })
    binary_vp(result, tokyo_ports, -3, `Allies control a port that is 11 or less hexes from Tokyo`,
        `Allies do not control a port that is 11 or less hexes from Tokyo`,
        tokyo_ports_list)
    adjust_vp(result, -(14 - get_jp_resources()), "Allied controlled resource hexes",
        RESOURCE_HEX)
    return result
}

function victory_1944() {
    var hawaii = [hex_to_int(5708), hex_to_int(5808), hex_to_int(5908)]
    hawaii.forEach(h => {
        if (is_faction_units(h, JP)) {
            set_add(G.captured_once, h)
        }
    })
    var result = {
        vp: 0,
        text: [],
        won_side: -1,
        won_text: "",
    }
    binary_vp(result, G.events[events.CHINA_STATUS.id] >= 5, 5, "China surrendered", `China did not surrender`)
    binary_vp(result, G.burma_road >= 1, 1, "The Burma Road is closed", `The Burma Road is open`)
    binary_vp(result, !check_supply_line(hex_to_int(3727), OAHU, AP), 5, "Townsville isolated from Oahu",
        "Townsville was not isolated", [hex_to_int(3727), OAHU])

    var india = array_count(nations.INDIA.keys, i => is_space_controlled(hex_to_int(i), JP))
    adjust_vp(result, india, "Japanese controlled hexes of Northern India", nations.INDIA.keys.map(i => hex_to_int(i)))
    var india_status = G.events[events.INDIA_STATUS.id]
    if (india_status > 0 && india_status <= 2) {
        result.vp += 1
        result.text.push(`+1 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else if (india_status > 0) {
        result.vp += 2
        result.text.push(`+2 VP - India ${nations.INDIA.statuses[india_status]}.`)
    } else {
        result.text.push(`0 VP - India ${nations.INDIA.statuses[india_status]}.`)
    }
    binary_vp(result, get_mandate_control() === JP, 1, "Japanese control of the Australian Mandates",
        "Japan doesn't control the Australian Mandates")
    if (G.political_will <= 5) {
        result.vp += 6 - G.political_will
        result.text.push(`+${6 - G.political_will} VP - Political will`)
    } else if (G.political_will >= 6) {
        result.vp -= G.political_will - 5
        result.text.push(`-${G.political_will - 5} VP - Political will`)
    }
    binary_vp(result, set_has(G.captured_once, OAHU), 3, `Oahu was captured`,
        "Oahu was not captured")
    var ng_diff = 0
    if (check_nation_controlled(nations.NEW_GUINEA, JP)) {
        ng_diff = 5
    } else if (!check_nation_controlled(nations.NEW_GUINEA, AP)) {
        ng_diff = 3
    }
    adjust_vp(result, ng_diff, "Control of New Guinea (Japan: +5 / Neither: +3 / Allies: 0)",
        nations.NEW_GUINEA.keys.map(h => hex_to_int(h)))
    binary_vp(result, is_space_controlled(RABAUL, JP) && (G.supply_cache[RABAUL] & JP_SUPPLIED_HEX), 3,
        "Rabaul is Japanese controlled and supplied",
        `Rabaul is ${is_space_controlled(RABAUL, AP) ? "Allied controlled" : "out of supply"}`)

    var philipine_ports = [MANILA, hex_to_int(3014), hex_to_int(2915), hex_to_int(2715)]
    var pp = array_count(philipine_ports, h => is_space_controlled(h, AP) && (G.supply_cache[h] & AP_SUPPLIED_HEX))
    var phillipine_diff = 0
    if (pp === 0) {
        phillipine_diff = 5
    } else if (pp === 1) {
        phillipine_diff = 3
    } else if (pp >= 2) {
        phillipine_diff = 0
    }
    adjust_vp(result, phillipine_diff, "Allied control of Philippine ports (0: +5 / 1: +3 / 2+: 0) ",
        philipine_ports)

    var tokyo_ports = 0
    var tokyo_ports_list = []
    for_each_hex_in_range(TOKYO, 8, h => {
        if (!get_map_data(h).port) {
            return
        }
        tokyo_ports_list.push(h)
        if ((is_space_controlled(h, AP))) {
            tokyo_ports++
        }
    })
    binary_vp(result, tokyo_ports <= 0, 5, `Allies do not control a port that is 8 or less hexes from Tokyo`,
        `Allies control a port that is 8 or less hexes from Tokyo`,
        tokyo_ports_list)
    return result
}

function victory_1945() {
    var japan_surrenders = array_equals(G.events[events.STRAT_BOMBING.id], [9, 10, 11, 12])
        && get_jp_resources() <= 1 && (get_distance(G.location[B_29_1], TOKYO) <= 8 || G.location[B_29_1] === CHINA_BOX
            || get_distance(G.location[B_29_2], TOKYO) <= 8 || G.location[B_29_2] === CHINA_BOX)
    var result = {
        vp: 0,
        text: [],
        won_side: -1,
        won_text: "",
    }
    if (japan_surrenders) {
        result.won_side = AP
        result.won_text = `Japan surrenders by strategic bombing campaign`
    } else {
        result.won_side = JP
        result.won_text = `Japan did not surrender`
    }
    return result
}

function adjust_vp(result, diff, message, hex_control) {
    result.text.push(`${diff > 0 ? "+" : ""}${diff} VP - ${message}${get_hex_control_log(hex_control)}.`)
    result.vp += diff
}

function get_hex_control_log(hex_control) {
    var ap = []
    var jp = []
    if (!hex_control) {
        return ""
    }
    hex_control.forEach(h => {
        var or = is_space_controlled_originally(h, JP)
        var curr = is_space_controlled(h, JP)
        if ((or !== curr) && or) {
            ap.push(h)
        } else if (or !== curr) {
            jp.push(h)
        }

    })
    var hex_log = " (Unsupplied hexes count as "
    if (ap.length > 0) {
        hex_log += "Allied control: " + format_hexes(ap)
        if (jp.length > 0) {
            hex_log += ", "
        }
    }
    if (jp.length > 0) {
        hex_log += "Japanese control: " + format_hexes(jp)
    }
    hex_log += ")"
    if (ap.length === 0 && jp.length === 0) {
        return ""
    }
    return hex_log
}

function binary_vp(result, condition, diff, message_true, message_false, hex_control) {
    if (condition) {
        result.text.push(`${diff > 0 ? "+" : ""}${diff} VP - ${message_true}${get_hex_control_log(hex_control)}.`)
        result.vp += diff
    } else {
        result.text.push(`0 VP - ${message_false}${get_hex_control_log(hex_control)}.`)
    }

}

function victory_south_pacific() {
    var result = {
        vp: 0,
        text: [],
        won_side: -1,
        won_text: "",
    }

    if (G.events[events.CHINA_STATUS.id] === 5) {
        result.vp += 5
        result.text.push(`+5 VP - China surrendered.`)
    } else {
        adjust_vp(result, G.events[events.CHINA_STATUS.id] - 2, "China Government Front Status")
    }
    binary_vp(result, !check_supply_line(hex_to_int(3727), OAHU, AP), 5, "Townsville isolated from Oahu",
        "Townsville was not isolated", [hex_to_int(3727), OAHU])

    if (G.political_will < 4) {
        result.vp += 4 - G.political_will
        result.text.push(`+${4 - G.political_will} VP - Political will.`)
    } else {
        result.text.push(`0 VP - Political will >= 4.`)
    }
    var amh = 0
    nations.AUSTRALIAN_MANDATES.ports.forEach(hex => {
        var h = hex_to_int(hex)
        if (is_space_controlled(h, JP) && get_map_data(h).port) {
            amh++
        }
    })
    adjust_vp(result, amh, "Japanese control of Australian Mandates ports", nations.AUSTRALIAN_MANDATES.ports.map(h => hex_to_int(h)))
    if (!nations.AUSTRALIAN_MANDATES.ports.some(h => !is_space_controlled(hex_to_int(h), JP))) {
        result.vp += 3
        result.text.push(`+3 VP - Japanese control of Australian Mandates.`)
    } else if (!nations.AUSTRALIAN_MANDATES.ports.some(h => !is_space_controlled(hex_to_int(h), AP))) {
        result.vp -= 3
        result.text.push(`-3 VP - Allied control of Australian Mandates.`)
    } else {
        result.text.push(`0 VP -  No one controls the Australian Mandates.`)
    }
    var new_guinea = 0
    nations.NEW_GUINEA.keys.forEach(hex => {
        var h = hex_to_int(hex)
        if (is_space_controlled(h, JP) && get_map_data(h).port) {
            new_guinea++
        }
    })
    adjust_vp(result, new_guinea, "Japanese control of New Guinea ports", nations.NEW_GUINEA.keys.map(h => hex_to_int(h)).filter(h => h !== VOGELKOP))
    binary_vp(result, is_space_controlled(VOGELKOP, AP), -1, "Allied control of Vogelkop",
        "Japanese control of Vogelkop", [VOGELKOP])
    if (check_nation_controlled(nations.NEW_GUINEA, JP)) {
        result.vp += 3
        result.text.push(`+3 VP - Japanese control of New Guinea.`)
    } else if (check_nation_controlled(nations.NEW_GUINEA, AP)) {
        result.vp -= 3
        result.text.push(`-3 VP - Allied control of New Guinea.`)
    } else {
        result.text.push(`0 VP - No one controls New Guinea.`)
    }
    var heb = array_count(NEW_HEBRIDES, h => is_space_controlled(h, JP) && get_map_data(h).port)
    binary_vp(result, heb, 1, "Japanese control of New Hebrides port",
        "No Japanese control of any New Hebrides port", NEW_HEBRIDES.filter(h => is_space_controlled(h, JP)))
    var aus = array_count(nations.AUSTRALIA.keys.map(k => hex_to_int(k)), h => is_space_controlled(h, JP) && get_map_data(h).port)
    binary_vp(result, aus, 1, "Japanese control of Australia mainland port",
        "No Japanese control of any Australia mainland port", nations.AUSTRALIA.keys.map(k => hex_to_int(k)).filter(h => is_space_controlled(h, JP)))
    return result
}

function is_space_controlled_originally(hex, faction) {
    var bit = get_map_data(hex).control_bit
    if (bit < 0) {
        return false
    }
    return bit_get(G.original_control, bit) === faction
}

function set_supply_control() {
    var data = scenario_data()
    G.original_control = G.control.slice()
    basic_check_supply()
    L.supply = {}
    HQ_LIST.forEach(hq => {
        if (G.location[hq] >= LAST_BOARD_HEX) {
            return
        }
        if (!set_has(G.oos, hq)) {
            mark_hexes_supplied_from([hq], is_controllable_hex)
        }
    })
    if (G.burma_road < 2) {
        mark_hexes_supplied_kunming()
    }
    for (var i = 1; i < LAST_BOARD_HEX; i++) {
        if (!is_controllable_hex(i)) {
            continue
        }
        var control_bit = get_map_data(i).control_bit
        var orig = bit_get(data.original_control, control_bit)
        var supply = is_space_controlled(i, JP) ? JP_SUPPLIED_HEX : AP_SUPPLIED_HEX
        if (!(G.supply_cache[i] & supply)) {
            bit_set(G.control, control_bit, orig ? AP : JP)
        }
    }
    L.supply = 0
}

function restore_original_control() {
    if (!G.original_control) {
        return
    }
    G.control = G.original_control
    delete G.original_control
}

function get_victory() {
    var data = scenario_data()
    if (!CAMPAIGN_SCENARIOS.includes(G.sid)) {
        set_supply_control()
    }
    var vp = data.victory()
    if (vp.won_side < 0 && vp.vp <= 2) {
        vp.won_side = AP
        vp.won_text = `Allied Decisive Victory`
    } else if (vp.won_side < 0 && vp.vp <= (G.sid !== BURMA_SCENARIO ? 5 : 4)) {
        vp.won_side = AP
        vp.won_text = `Allied Tactical Victory`
    } else if (vp.won_side < 0 && vp.vp <= (G.sid !== BURMA_SCENARIO ? 9 : 8)) {
        vp.won_side = JP
        vp.won_text = `Japanese Tactical Victory`
    } else if (vp.won_side < 0) {
        vp.won_side = JP
        vp.won_text = `Japanese Decisive Victory`
    }
    restore_original_control()
    return vp
}

function before_victory_check() {
    // 17.11.23. Progress of the War (PoW): Ignore the normal PoW rules. IfExpand commentComment on line R7494Resolved
    //   the Allies do not capture at least one hex at the conclusion of
    //   the game that began the game controlled by the Japanese, minus
    //   1 US Political Will.

    let no_capture = true
    for (var i = 1; i < LAST_BOARD_HEX; i++) {
        var hex_data = get_map_data(i)
        // only hex 2006 begins with allied control
        // we only check for burma as this is the only region the AP player can potentially take hexes from the JP player
        // due to 17.11.1
        if (!nations.BURMA.regions.includes(hex_data.region) && hex_data.id !== 1809 || hex_data.id === 2006) {
            continue
        }
        if (is_space_controlled(hex_to_int(hex_data.id), AP)) {
            no_capture = false
            break
        }
    }
    if (no_capture) {
        change_political_will(-1, "no Allied control of any hex originally controlled by Japan")
    }
    //17.11.26. At the end of the game if the War in Europe is in a box with a
    //negative number the US PW is reduced by one prior to scoring.
    //If positive, the US PW is increased by one. If zero, no effect
    if (G.wie <= 2) {
        change_political_will(1, "War in Europe positive")
    } else if (G.wie > 3) {
        change_political_will(-1, "War in Europe negative")
    }
}

function victory_check() {
    if (G.sid == BURMA_SCENARIO && scenario_data().last_turn <= G.turn) {
        before_victory_check()
    }
    if (G.political_will <= 0) {
        finish(JP, "Japanese Victory by Treaty Negotiations.")
        return
    }
    var vp = get_victory()
    if (scenario_data().last_turn <= G.turn && G.turn < 12) {
        log("Scoring:")
        vp.text.forEach(t => log(">" + t))
        log(`#GTotal VP: ${vp.vp}`)
    }
    if (scenario_data().last_turn <= G.turn) {
        finish(vp.won_side, vp.won_text)
        return
    }
}

function check_nation_controlled(nation, faction) {
    for (var i = 0; i < nation.keys.length; i++) {
        if (is_space_controlled(hex_to_int(nation.keys[i]), 1 - faction)) {
            return false
        }
    }
    return true
}

/* }}} */
/* {{{ js/client/utils.js */
/* MISC CLIENT STUFF */

const BR_REGIONS = ["India", "Ceylon", "NIndia", "Burma", "Siam", "Malaya", "Sumatra", "Indochina", "IChina", "Maldives"]
const BR_NATIONS = [-3, nations.AUSTRALIA.id, nations.BURMA.id, nations.MALAYA.id]
const JP_REGIONS = ["JMandates", "Korea", "Manchuria", "China", "Formosa", "Indochina", "Caroline", "Japan", "Marshall"]

const JP_BOUNDARY_HEX = []
const REGIONS_BY_NATION = {}
const HEX_BY_NATION = []

;(function(){

    for (var key of Object.keys(nations)) {
        if (!nations[key].no_full_control && nations[key].regions) {
            for (var reg of nations[key].regions) {
                REGIONS_BY_NATION[reg] = nations[key]
            }
        }
    }

    for (var i = 0; i < map.length; i++) {
        var hex = hex_to_int(map[i].id)
        var region = map[i].region
        var nation = REGIONS_BY_NATION[region]
        if (nation) {
            HEX_BY_NATION[hex] = nation.id
        } else if (JP_REGIONS.includes(region)) {
            HEX_BY_NATION[hex] = -1
        } else if (BR_REGIONS.includes(region)) {
            HEX_BY_NATION[hex] = -3
        } else {
            HEX_BY_NATION[hex] = -2
        }
        if (JP_REGIONS.includes(region)) {
            set_add(JP_BOUNDARY_HEX, hex)
        }
    }
    HEX_BY_NATION[hex_to_int(2709)] = -3

})()

function center_rect([x, y], w, h) {
    return [x - w / 2, y - h / 2, w, h]
}

function hex_in_map(x, y) {
    return x >= map_info.grid_x_offset &&
        y >= map_info.grid_y_offset &&
        x < map_info.grid_x_offset + map_info.ROW_HEX_NB &&
        y < map_info.grid_y_offset + map_info.COLUMN_HEX_NB
}

function sort_unit_stack(a, b) {
    var aw = get_element_weight(a) + (a.thing?.my_id ?? 0)
    var bw = get_element_weight(b) + (b.thing?.my_id ?? 0)
    return aw - bw
}

function get_element_weight(e) {
    var is_marker = !e.thing || e.thing.my_action !== "unit"
    if (is_marker)
        return e.classList.contains("top") ? 64000 : 0
    var value = 0
    var unit = e.thing.my_id
    var piece = pieces[unit]
    if (piece.garrison) {
        return 0
    }
    if (piece.faction === G.offensive.attacker) {
        value += 32000
    }
    if (piece.faction === AP) {
        value += 16000
    }
    // if (is_action("unit", unit) || set_has(G.active_stack, unit)) {
    //     value += 4000
    // }
    if (piece.class === "naval") {
        value += 1000
    } else if (piece.class === "ground") {
        value += 7000
    } else if (piece.class === "hq") {
        value += 8000
    } else if (piece.class === "air") {
        value += 9000
    }
    // if (set_has(G.offensive.active_units[piece.faction], unit)) {
    //     value += 512
    // }
    if (set_has(G.reduced, unit)) {
        value += 256
    }
    if (piece.service === "army") {
        value += 128
    } else if (piece.service !== "navy") {
        value += 64
    }
    return value
}

function hex_center(i) {
    var map_layout = LAYOUT.mainmap
    if (BOARD_ID === SOUTH_PACIFIC_SCENARIO)
        map_layout = LAYOUT.southpac
    if (BOARD_ID === BURMA_SCENARIO)
            map_layout = LAYOUT.burma

    if (i === CHINA_BOX) {
        var box = map_layout.box_air_unit_in_china
        return center_rect([box[0] + box[2], box[1] + box[3]], box[2], box[3])
    }
    var row = i % MAIN_BOARD_INFO.COLUMN_HEX_NB
    var column = (Math.floor(i / MAIN_BOARD_INFO.COLUMN_HEX_NB))
    if (BOARD_ID == BURMA_SCENARIO) {
        if (i == SINGAPORE) {
            const box = map_layout.label_singapore
            return center_rect([box[0] + box[2], box[1] + box[3]], box[2], box[3])
        }
        if (i > TUNNEL_BOX) {
            // display TUNNEL_BOX directly to the left of the blue singapore label
            const box = map_layout.label_singapore
            var sing_left_coord = center_rect([box[0] + box[2], box[1] + box[3]], box[2], box[3])
            sing_left_coord[0] -= 47
            return sing_left_coord
        }
    } else if (BOARD_ID === SOUTH_PACIFIC_SCENARIO && i >= OAHU) {
        const box = map_layout.h_5808
        return center_rect([box[0] + box[2]/2, box[1] + box[3]/2], box[2], box[3])
    }
    return [
        (map_info.display_x_offset) + (column - map_info.grid_x_offset) * HEX_X_SIZE,
        (map_info.display_y_offset) + (row - map_info.grid_y_offset) * HEX_Y_SIZE + (column & 1) * 27.625
    ]
}

/* }}} */


// Data mining

const TIE = 2

var D = {}
var player_list = []

function elo_k(n) {
    return 30
}

function elo_ev(a, players) {
    // Generalized formula for multiple players.
    // https://arxiv.org/pdf/2104.05422.pdf
    let sum = 0
    for (let p of players)
        sum += Math.pow(10, p.rating / 400)
    return Math.pow(10, a.rating / 400) / sum
}

function elo_change(a, players, s) {
    return Math.round(elo_k(a.count) * (s - elo_ev(a, players)))
}


function elo_compute(players, G, game_id) {
    let winner = (G.result === "Japan") ? JP : AP
    if (winner < 0 || (G.turn <= SCENARIO_DATA[G.sid].first_turn + 1) && G.L.message.toLowerCase().includes("resigned")) return

    let game_players = []
    for (let p of players) {
        let index = get_player_index(p.user_id)
        let player = player_list[index]
        player.role = p.role
        player.game_id = game_id
        player.games_count++
        game_players.push(player)
    }

    for (let p of game_players) {
        let who = (p.role === "Japan") ? JP : AP
        if (who < 0) continue
        let record = get_player_index(p.user_id)

        let change = elo_change(p, game_players, (who === winner) ? 1 : 0)
        player_list[record].rating += change
    }
}


function get_player_index(id) {
    for (let p = 0; p < player_list.length; p++) {
        if (player_list[p].user_id !== id) continue
        return p
    }

    let player = {}
    player.user_id = id
    player.rating = 1500
    player.games_count = 0

    player_list.push(player)
    return player_list.length - 1
}


function is_digit(c) {
    return (c >= '0') && (c <= '9')
}

const RESIGNED_WON = 0
const ZERO_PW_WON = 1
const BLOCKADE_WON = 2
const DISPLACED_HQ_WON = 3
const INVASION_WON = 4
const A_BOMB_WON = 5
const SCORING_WON = 6
const SURVIVAL_WON = 7

function data_mining_run(select_games_of_title, select_players_of_game, description = "ALL GAMES", min_elo = -1, max_elo = 9999, sid) {
    D.report_lines = []
    report_top()

    D.wins = [0, 0] // Total games scanned
    D.games = 0 // Total games scanned
    D.card_stats = []
    for (var i = 0; i < cards.length; i++) {
        //0 -card played, japan won, 1 - card played allies won, 2 card not played japan won, 3 card not played allies won
        D.card_stats[i] = [0, 0, 0, 0]
    }
    D.surrender = []
    D.surrender_bias = []
    for (var i = 0; i < Object.keys(nations).length; i++) {
        D.surrender[i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        D.surrender_bias[i] = [0, 0, 0, 0]
    }
    D.turn_wins = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]
    D.turn_wins_by_type = [[], []]
    for (var i = 0; i < SURVIVAL_WON + 1; i++) {
        D.turn_wins_by_type[JP][i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        D.turn_wins_by_type[AP][i] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
    D.wins_by_type = [[], []]


    report_break()
    report_break()
    report("<h1>EMPIRE OF THE SUN - STATS</h1>")
    report_break()
    report_header("PARAMETERS")
    report("Description: " + description)
    if (min_elo >= 0) report("Minimum Elo: " + min_elo)
    if (max_elo < 9999) report("Maximum Elo: " + max_elo)
    report("Elo used just for internal calculations, it could NOT be accessed publicity")
    report("Base Dataset: " + total_dataset + " Ranked Games (filtered by above)")

    let player_checkoff = []
    for (let p = 0; p < player_list.length; p++) {
        player_checkoff[p] = false
    }
    let uniques = 0

    for (var game of select_games_of_title.iterate("empire-of-the-sun")) {
        var G = JSON.parse(game.state)
        let players = select_players_of_game.all(game.game_id)
        if (!sid.includes(G.sid)) continue
        let valid = true
        for (let p of players) {
            let index = get_player_index(p.user_id)
            let rating = player_list[index].rating

            if ((min_elo >= 0) && (rating < min_elo) || player_list[index].games_count < 3) valid = false
            if ((max_elo < 9999) && (rating > max_elo) || player_list[index].games_count < 3) valid = false

            if (!valid) break
        }

        if (valid) {
            for (let p of players) {
                let index = get_player_index(p.user_id)
                if (!player_checkoff[index]) {
                    player_checkoff[index]++
                    uniques++
                }
            }

            data_mine(G, G.log)
        }
    }
    report("Filtered Dataset: " + D.games + " Ranked Games")
    report("Total unique players: " + uniques)
    report(`Total Win Ratio Japan/Allies ${percent(D.wins[JP] / D.games)} / ${percent(D.wins[AP] / D.games)}`)
    report_break()


    data_mine_victory()
    data_mine_surrender()
    data_mine_cards()

    report_bottom()
}


function data_mine_victory() {
    report_break()
    report_header("VICTORY")


    const RESIGNED_WON = 0
    const ZERO_PW_WON = 1
    const BLOCKADE_WON = 2
    const DISPLACED_HQ_WON = 3
    const INVASION_WON = 4
    const A_BOMB_WON = 5
    const SCORING_WON = 6
    const SURVIVAL_WON = 7
    report("Japanese:")
    report(indent(1) + percent(D.wins_by_type[JP][RESIGNED_WON] / D.wins[JP]) + ` Allies resigned (Japan)`)
    if (D.wins_by_type[JP][ZERO_PW_WON])
        report(indent(1) + percent(D.wins_by_type[JP][ZERO_PW_WON] / D.wins[JP]) + ` Treaty negotiations (Japan)`)
    if (D.wins_by_type[JP][DISPLACED_HQ_WON])
        report(indent(1) + percent(D.wins_by_type[JP][DISPLACED_HQ_WON] / D.wins[JP]) + ` All HQ displaced (Japan)`)
    if (D.wins_by_type[JP][SCORING_WON])
        report(indent(1) + percent(D.wins_by_type[JP][SCORING_WON] / D.wins[JP]) + ` Victory points (Japan)`)
    if (D.wins_by_type[JP][SURVIVAL_WON])
        report(indent(1) + percent(D.wins_by_type[JP][SURVIVAL_WON] / D.wins[JP]) + ` Survive up to last turn (Japan)`)
    report("Allied:")
    report(indent(1) + percent(D.wins_by_type[AP][RESIGNED_WON] / D.wins[AP]) + ` Japan resigned (Allies)`)
    if (D.wins_by_type[AP][BLOCKADE_WON])
        report(indent(1) + percent(D.wins_by_type[AP][BLOCKADE_WON] / D.wins[AP]) + ` Blockade mainland (Allies)`)
    if (D.wins_by_type[AP][DISPLACED_HQ_WON])
        report(indent(1) + percent(D.wins_by_type[AP][DISPLACED_HQ_WON] / D.wins[AP]) + ` All HQ displaced (Allies)`)
    if (D.wins_by_type[AP][INVASION_WON])
        report(indent(1) + percent(D.wins_by_type[AP][INVASION_WON] / D.wins[AP]) + ` Capture mainland (Allies)`)
    if (D.wins_by_type[AP][A_BOMB_WON])
        report(indent(1) + percent(D.wins_by_type[AP][A_BOMB_WON] / D.wins[AP]) + ` Strategic bombing campaign (Allies)`)
    if (D.wins_by_type[AP][SCORING_WON])
        report(indent(1) + percent(D.wins_by_type[AP][SCORING_WON] / D.wins[AP]) + ` Victory points (Allies)`)

    var turns = []
    var first_turn = 13
    var last_turn = 1
    D.turn_wins.forEach((arr, index) => {
        if (index < first_turn && (arr[JP] || arr[AP])) {
            first_turn = index
        }
        if (index > last_turn && (arr[JP] || arr[AP])) {
            last_turn = index
        }
    })
    for (var i = first_turn; i <= last_turn; i++) {
        turns.push(`Turn ${i}`)
    }
    var data_sets = [{
        name: `Japan`,
        color: "#E53935",
        values: [],
    }, {
        name: `Allies`,
        color: " #2196F3",
        values: [],
    }]
    var max = 0
    D.turn_wins.forEach((factions, turn) => {
        if (turn >= first_turn && turn <= last_turn) {
            data_sets[JP].values[turn - first_turn] = factions[JP]
            data_sets[AP].values[turn - first_turn] = factions[AP]
            if (factions[JP] > max) {
                max = factions[JP]
            }
            if (factions[AP] > max) {
                max = factions[AP]
            }
        }
    })
    if (turns.length > 4) {
        report_break()
        report_header("Victory by turn:")
        prepare_chart("victory_by_turn", turns, data_sets, max)
    }
}

function data_mine_surrender() {
    var turns = []
    var first_turn = 13
    var last_turn = 1
    D.surrender.forEach((arr) => {
        arr.forEach((val, index) => {
            if (val && index < first_turn) {
                first_turn = index
            }
            if (val && index > last_turn) {
                last_turn = index
            }
        })
    })
    if (D.surrender.reduce((a, b) => a + b.reduce((a, b) => a + b, 0), 0)) {
        report_break()
        report_header("NATIONS SURRENDER")
    }

    // var bias = []
    // for (var i = 0; i < cards.length; i++) {
    //     var faction = cards[i].faction
    //     bias.push({
    //         impact: (i === 0) ? 0 :
    //         ),
    //         count: D.card_stats[i][0] + D.card_stats[i][1],
    //         id: i,
    //         name: cards[i].name
    //     })
    // }
    // bias = bias.filter(a => a.impact > 0 || a.impact < 0).sort((a, b) => a.impact > b.impact ? -1 : 1)
    report(`
        <table>
            <tr>
                <th>Nation</th>
                <th>% surrender</th>
                <th>Surrender times</th>
                <th>Surrender favor JP</th>
                <th>Hold favor AP</th>
            </tr>
    `)


    D.surrender.forEach((turns, n) => {
        var count = turns.reduce((a, b) => a + b, 0)
        if (count) {
            var b1 = ((D.surrender_bias[n][JP] / (D.surrender_bias[n][0] + D.surrender_bias[n][1])) - (D.wins[JP] / D.games))
            var b2 = ((D.surrender_bias[n][AP + 2] / (D.surrender_bias[n][2] + D.surrender_bias[n][3])) - (D.wins[AP] / D.games))
            report(`<tr> <td>${nations[Object.keys(nations)[n]].name}</td> <td>${percent(count / D.games)}</td> <td>${count}</td><td>${percent(b1)}</td><td>${percent(b2)}</td></tr>`)
        }

    })
    report(`</table>`)

}

function data_mine_cards() {
    report_break()
    report_header("CARDS BIAS")

    var bias = []
    for (var i = 0; i < cards.length; i++) {
        var faction = cards[i].faction
        bias.push({
            impact: (i === 0) ? 0 : ((D.card_stats[i][faction] / (D.card_stats[i][0] + D.card_stats[i][1])) - (D.wins[faction] / D.games)
            ),
            count: D.card_stats[i][0] + D.card_stats[i][1],
            id: i,
            name: cards[i].name
        })
    }
    bias = bias.filter(a => a.impact > 0 || a.impact < 0).sort((a, b) => a.impact > b.impact ? -1 : 1)
    report(`
        <table>
            <tr>
                <th>Card name</th>
                <th>Impact</th>
                <th>Played times</th>
            </tr>
    `)
    bias.forEach((b, index) => {
        if (b.impact < 0.06 && b.impact > -0.06) {
            return
        }

        report(`<tr> <td>${cards[b.id].name}(${cards[b.id].faction ? "AP" : "JP"})</td> <td>${percent(b.impact)}</td> <td>${b.count}</td></tr>`)
    })
    report(`</table>`)
}


function percent(v) {
    return Math.round(v * 100) + "%"
}

const DUBLICATE_CARDS = []

for (var i = 0; i < cards.length; i++) {
    DUBLICATE_CARDS[i] = i
}

for (var i = 0; i < cards.length; i++) {
    for (var j = 0; j < cards.length; j++) {
        if (i < j && cards[i].name === cards[j].name && cards[i].faction === cards[j].faction && DUBLICATE_CARDS[j] === j) {
            DUBLICATE_CARDS[j] = i
        }
    }
}


function data_mine(G, log) {
    let winner = (G.result === "Japan") ? JP : AP

    if (G.turn <= SCENARIO_DATA[G.sid].first_turn + 1 && G.L.message.toLowerCase().includes("resigned")) {
        return
    }
    var cards_data = []
    D.games++
    D.wins[winner]++
    D.turn_wins[G.turn][winner]++
    if (!D.wins_by_type[winner].length) {
        D.wins_by_type[winner].length = SURVIVAL_WON
        D.wins_by_type[winner].fill(0)
    }

    if (G.L.message.toLowerCase().includes("resigned") || G.L.message.toLowerCase().includes("timed out")) {
        D.turn_wins_by_type[winner][RESIGNED_WON][G.turn]++
        D.wins_by_type[winner][RESIGNED_WON]++
    } else if (G.L.message.toLowerCase().includes("treaty negotiations")) {
        D.turn_wins_by_type[winner][ZERO_PW_WON][G.turn]++
        D.wins_by_type[winner][ZERO_PW_WON]++
    } else if (G.L.message.toLowerCase().includes("victory by blockade")) {
        D.turn_wins_by_type[winner][BLOCKADE_WON][G.turn]++
        D.wins_by_type[winner][BLOCKADE_WON]++
    } else if (G.L.message.toLowerCase().includes("hq displaced")) {
        D.turn_wins_by_type[winner][DISPLACED_HQ_WON][G.turn]++
        D.wins_by_type[winner][DISPLACED_HQ_WON]++
    } else if (G.L.message.toLowerCase().includes("mainland islands captured")) {
        D.turn_wins_by_type[winner][INVASION_WON][G.turn]++
        D.wins_by_type[winner][INVASION_WON]++
    } else if (G.L.message.toLowerCase().includes("strategic bombing campaign")) {
        D.wins_by_type[winner][A_BOMB_WON]++
    } else if (G.L.message.toLowerCase().includes("did not surrender")) {
        D.wins_by_type[winner][SURVIVAL_WON]++
    } else {
        D.wins_by_type[winner][SCORING_WON]++
    }
    var turn = SCENARIO_DATA[G.sid].first_turn
    var surr_set = []
    for (let idx = 0; idx < log.length; idx++) {
        let l = log[idx]
        if (!l || l.length <= 0) {
            continue
        }
        var surrender = l.match(/^([A-Za-z ]+)\s+surrender./)
        var oc_or_ec = l.match(/^#[AJ]C(\d+)/)
        var played_event = l.match(/^Played C(\d+) for event\./)
        // var discarded = l.match(/discarded C(\d+)/)
        // var discarded_2 = l.match(/C(\d+) discarded/)
        if (l.includes("China surrenders")) {
            surrender = ["", "China"]
        } else if (l.toLowerCase().includes("india status changed to revolts")) {
            surrender = ["", "India"]
        }
        if (l.startsWith("@Turn")) {
            const match = l.match(/@Turn\s+(\d+)/);
            const newTurn = match ? parseInt(match[1], 10) : turn
            if (newTurn > turn) {
                turn = newTurn
            }
        } else if (surrender && !surrender[1].includes("Japan")) {
            const name = surrender[1]
            var id = nations[Object.keys(nations).find(k => nations[k].name === name)].id
            D.surrender[id][turn]++
            D.surrender_bias[id][winner]++
            set_add(surr_set, id)
        } else if (oc_or_ec) {
            if (log.length > idx + 2 && (log[idx + 1].match(/Played for \d EC/) || log[idx + 2].match(/Played for \d EC/)
                || log[idx + 1].includes("Played for event") || log[idx + 2].includes("Played for event")))
                set_add(cards_data, DUBLICATE_CARDS[Number((oc_or_ec)[1])])
        } else if (played_event) {
            set_add(cards_data, DUBLICATE_CARDS[Number((played_event)[1])])
        }
    }
    for (var i = 0; i < Object.keys(nations).length; i++) {
        if (!set_has(surr_set, i)) {
            D.surrender_bias[i][winner + 2]++
        }
    }
    for (var i = 0; i < cards.length; i++) {
        var index = set_has(cards_data, i) ? 0 : 2
        index += winner
        D.card_stats[i][index]++
    }

}


var total_dataset = 0

function data_miner(db_path) {
    var db = new sqlite3(db_path)
    var select_games_of_title = db.prepare("select * from games natural join game_state where title_id=?")
    var select_players_of_game = db.prepare("select * from players where game_id=?")

    total_dataset = 0
    for (let game of select_games_of_title.iterate("empire-of-the-sun")) {
        total_dataset++
        let players = select_players_of_game.all(game.game_id)
        let G = JSON.parse(game.state)
        elo_compute(players, G, game.game_id)
    }

    do_data_mining(select_games_of_title, select_players_of_game)
}


function indent(times) {
    let indent_string = ""
    for (let i = 0; i < times; i++) {
        indent_string += "\t"
    }
    return indent_string
}

function report_top() {
    D.report_lines.push("<!doctype html>")
    D.report_lines.push('<meta name="viewport" content="width=device-width, initial-scale=1">')
    D.report_lines.push(`
<style>
body{max-width:80ch;margin:0 auto;padding:20px}
p,h1,h2,h3{margin:0;padding:0;white-space:pre;font-size:1em;line-height:1.5em}
    html {
        font-family: sans-serif;
        background: #f5f6fa;
    }

    .chart-container {
        max-width: 1100px;
        min-width: 500px;
        margin: 30px auto;
        padding: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 3px 15px #0001;
    }

    canvas {
        width: 100%;
        height: 450px;
    }
</style>
    `)
    D.report_lines.push("<body>")
}

function report_bottom() {
    D.report_lines.push("</body>")
}

function report_break() {
    D.report_lines.push("<br/>")
}

function report_header(string) {
    D.report_lines.push("<h2>" + string + "</h2>")
}

function report_subheader(string) {
    D.report_lines.push("<h3>" + string + "</h3>")
}

// THIS IS HOW RUNS WILL BE OUTPUT
function report(string) {
    D.report_lines.push("<p>" + string + "</p>")
}


function prepare_chart(chart_id, labels, data_sets, max) {
    D.report_lines.push(`
<div class="chart-container">
    <canvas id="chart${chart_id}"></canvas>
</div>

<script>




function drawChart${chart_id}() {
    const canvas = document.getElementById("chart${chart_id}");
    const ctx = canvas.getContext("2d");
    const labels = ${JSON.stringify(labels)}

    const datasets = ${JSON.stringify(data_sets)}
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = 450;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const margin = {
        top: 40,
        right: 20,
        bottom: 65,
        left: 50
    };

    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const maxValue = ${max};
    const groupWidth = chartWidth / labels.length;
    const barWidth = groupWidth * 0.22;
    const gap = 3;

    ctx.clearRect(0, 0, width, height);
    
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#555";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";

    for (let i = 0; i <= 6; i++) {
        const value = i * 20;
        const y = margin.top + chartHeight -
                  (value / maxValue) * chartHeight;

        ctx.beginPath();
        ctx.moveTo(margin.left, y);
        ctx.lineTo(width - margin.right, y);
        ctx.stroke();

        ctx.fillText(value, margin.left - 10, y + 4);
    }
    
    datasets.forEach((dataset, seriesIndex) => {
        labels.forEach((label, index) => {
            const x = margin.left +
                index * groupWidth +
                groupWidth / 2 +
                (seriesIndex - 1) * (barWidth + gap) -
                barWidth / 2;

            const barHeight =
                dataset.values[index] / maxValue * chartHeight;

            const y = margin.top + chartHeight - barHeight;

            ctx.fillStyle = dataset.color;

            ctx.fillRect(
                x,
                y,
                barWidth,
                barHeight
            );
            
            ctx.fillStyle = "#333";
            ctx.font = "10px sans-serif";
            ctx.textAlign = "center";

            ctx.fillText(
                dataset.values[index],
                x + barWidth / 2,
                y - 5
            );
        });
    });
    
    ctx.fillStyle = "#333";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";

    labels.forEach((label, index) => {
        const x = margin.left +
            index * groupWidth +
            groupWidth / 2;

        ctx.fillText(
            label,
            x,
            height - margin.bottom + 22
        );
    });
    
    let legendX = margin.left;

    datasets.forEach(dataset => {
        ctx.fillStyle = dataset.color;
        ctx.fillRect(legendX, height - 20, 12, 12);

        ctx.fillStyle = "#333";
        ctx.textAlign = "left";
        ctx.font = "12px sans-serif";
        ctx.fillText(dataset.name, legendX + 17, height - 10);

        legendX += 110;
    });
}

drawChart${chart_id}();

window.addEventListener("resize", drawChart${chart_id});
</script>

`)
}

// THESE ARE THE RUNS THAT WILL GET DONE
function do_data_mining(select_games_of_title, select_players_of_game) {
    var elo = 1400
    data_mining_run(select_games_of_title, select_players_of_game, "Campaign Scenarios", elo, 9999, [FULL_CAMPAIGN_SCENARIO, SHORT_CAMPAIGN_SCENARIO])
    fs.writeFileSync("public/empire-of-the-sun/info/stats/campaign.html", D.report_lines.join("\n"))
    data_mining_run(select_games_of_title, select_players_of_game, "South Pacific", elo, 9999, [SOUTH_PACIFIC_SCENARIO])
    fs.writeFileSync("public/empire-of-the-sun/info/stats/south_pacific.html", D.report_lines.join("\n"))
}

if (process.argv.length !== 3) {
    console.error("usage: node public/empire-of-the-sun/mining.js db")
    process.exit(1)
}

data_miner(process.argv[2])
// console.log(player_list.sort((a, b) => a.rating > b.rating ? -1 : 1))


//# sourceMappingURL=tools/mining.js.map
