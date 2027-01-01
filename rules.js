// THIS FILE IS GENERATED! DO NOT EDIT!
"use strict"

const CLIENT_SIDE_SUPPLY = 1

var G, L, R, V, P = {}

function check_supply() {
    if (CLIENT_SIDE_SUPPLY)
        fast_check_supply()
    else
        basic_check_supply()
}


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
/* {{{ js/common/supply.js */
function check_supplied_hexes(faction) {
    check_supply()
    L.supply = {}
    mark_supply_eligable_ports(faction)
    mark_supplied_hexes(faction)
    if (G.burma_road < 2 && faction === AP) {
        mark_hexes_supplied_kunming()
    }
    apply_hq_range_restriction(faction)
    L.supply = 0
    G.supply_mode = faction + 1
}

function apply_hq_range_restriction(faction) {
    var hqs = HQ_LIST.filter(hq => {
        var piece = pieces[hq]
        if (G.location[hq] >= LAST_BOARD_HEX || G.place_able_hq && !set_has(G.place_able_hq, hq)) {
            return false
        }
        return piece.faction === faction && !set_has(G.oos, hq)

    })
    if (faction === JP) {
        hqs.forEach(mark_activation_zone)
        clear_supply_out_of_range(JP_SUPPLIED_HEX)
    } else {
        hqs.forEach(hq => {
            if (pieces[hq].service === "joint") {
                mark_activation_zone(hq)
            }
        })
        clear_supply_out_of_range(JOINT_SUPPLIED_HEX)
        hqs.forEach(hq => {
            if (pieces[hq].service === "us") {
                mark_activation_zone(hq)
            }
        })
        clear_supply_out_of_range(US_SUPPLIED_HEX)
        hqs.forEach(hq => {
            if (pieces[hq].service === "br") {
                mark_activation_zone(hq)
            }
        })
        clear_supply_out_of_range(BR_SUPPLIED_HEX)
    }
}

function clear_supply_out_of_range(supply) {
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        if ((G.supply_cache[i] & supply) && !(G.supply_cache[i] & HEX_TEMP_FLAG3)) {
            G.supply_cache[i] &= ~supply
        }
    }
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
}

function basic_check_supply() {
    G.supply_cache_id++
    G.supply_mode = 0
    L.supply = {}
    G.supply_cache = new Array(CHINA_BOX).fill(0)
    G.burma_road = 0
    for_each_unit_on_map(mark_unit)
    place_virtual_units()
    check_infrastructure()
    var oos_units = [[], []]
    G.oos = []
    check_faction_supply_not_changed(AP, false, oos_units)
    check_faction_supply_not_changed(JP, true, oos_units)
    for (var i = 1; i < 10; i++) {//limit supply check counts
        const ap = check_faction_supply_not_changed(AP, true, oos_units)
        const jp = check_faction_supply_not_changed(JP, true, oos_units)
        if (ap && jp) {
            break
        }
    }
    G.oos = oos_units[0]
    if (G.turn > 1) {
        oos_units[1].forEach(h => set_add(G.oos, h))
    }
    if (G.sid === SOUTH_PACIFIC_SCENARIO && G.turn === 3) {
        var mask = G.supply_cache[TRUK] & JP_UNITS
        G.supply_cache[TRUK] ^= (mask)
    } else if (G.sid === BURMA_SCENARIO) {
        var mask = G.supply_cache[SINGAPORE] & JP_UNITS
        G.supply_cache[SINGAPORE] ^= (mask)
    }
    mark_supply_eligable_ports(AP)
    mark_supply_eligable_ports(JP)
    L.supply = 0
}

function fast_check_supply() {
    G.supply_cache_id++
    G.supply_mode = 0
    var oos = G.oos
    if (L.oos) {
        oos = oos.slice()
        L.oos.forEach(u => set_add(oos, u))
    }
    L.supply = {}
    G.supply_cache = new Array(CHINA_BOX).fill(0)
    for_each_unit_on_map(mark_unit)
    place_virtual_units()
    check_infrastructure()
    for_each_unit_on_map((i, p) => set_zoi(i, p, [oos, oos]))
    indian_zoi_hack((i, p) => set_zoi(i, p, [oos, oos]))
    if (G.sid === SOUTH_PACIFIC_SCENARIO && G.turn === 3) {
        var mask = G.supply_cache[TRUK] & JP_UNITS
        G.supply_cache[TRUK] ^= (mask)
    } else if (G.sid === BURMA_SCENARIO) {
        var mask = G.supply_cache[SINGAPORE] & JP_UNITS
        G.supply_cache[SINGAPORE] ^= (mask)
    }
    mark_supply_eligable_ports(AP)
    mark_supply_eligable_ports(JP)
    L.supply = 0
}

function indian_zoi_hack(apply) {
    remove_zoi(hex_to_int(1304))
    if (!(G.supply_cache[hex_to_int(1005)] & AP_ZOI)) {
        remove_zoi(hex_to_int(1205))
    }
    G.offensive.active_units[AP].forEach(u => {
        if (G.location[u] !== MADRAS)
            apply(u, pieces[u])
    })
    for_each_hex_in_range(KUNMING, 1, h => {
        if (has_zoi(h, JP)) {
            G.supply_cache[h] -= JP_ZOI
            G.supply_cache[h] -= AP_ZOI_NTRL
        }
    })
}

function remove_zoi(hex) {
    if (G.supply_cache[hex] & AP_ZOI) {
        G.supply_cache[hex] -= AP_ZOI
    }
    if (G.supply_cache[hex] & JP_ZOI_NTRL) {
        G.supply_cache[hex] -= JP_ZOI_NTRL
    }
}

function check_units() {
    G.supply_mode = 0
    G.supply_cache_id++
    G.supply_cache = new Array(CHINA_BOX).fill(0)
    for_each_unit_on_map(mark_unit)
    place_virtual_units()
    check_infrastructure()
}

function clear_supply_cache(mask) {
    for (var i = 1; i < LAST_BOARD_HEX; i++) {
        G.supply_cache[i] = G.supply_cache[i] & mask
    }
}

function mark_unit(i, piece) {
    const location = G.location[i]
    if (piece.class === "air") {
        G.supply_cache[location] = G.supply_cache[location] | (JP_AIR_UNITS << piece.faction)
    } else if (piece.class === "hq") {
        G.supply_cache[location] = G.supply_cache[location] | (JP_HQ_UNITS << piece.faction)
    } else if (piece.class === "naval") {
        G.supply_cache[location] = G.supply_cache[location] | (JP_NAVAL_UNITS << piece.faction)
    } else if (piece.class === "ground") {
        G.supply_cache[location] = G.supply_cache[location] | (JP_GROUND_UNITS << piece.faction)
    }
    if (piece.br) {
        for_each_hex_in_range(location, 2, h => G.supply_cache[h] |= JP_ZOI_DISABLED << piece.faction)
    }
}

function place_virtual_units() {
    GARRISONED_CITY.forEach(h => {
        if (is_space_controlled(h, JP) && (get_map_data(h).city === CHINESE_CITY || !set_has(G.garr_elim, h))) {
            G.supply_cache[h] = G.supply_cache[h] | JP_GROUND_UNITS
        }
    })
}

function check_infrastructure() {
    ROAD_EVENTS.forEach(e => {
        if (!is_event_active(e)) {
            e.keys.forEach(h => G.supply_cache[h] |= TRANSPORT_ROUTE_DISABLED)
        }
    })
}

function check_hump() {
    if (is_event_active(events.HUMP)
        && ((G.supply_cache[JARHAT] & AP_SUPPLY_AIRFIELD) || (G.supply_cache[DACCA] & AP_SUPPLY_AIRFIELD) || (G.supply_cache[LEDO] & AP_SUPPLY_AIRFIELD))) {
        G.burma_road = Math.min(1, G.burma_road)
        return true
    }
    return false
}

function check_burma_road() {
    G.burma_road = 2
    if (G.sid === SOUTH_PACIFIC_SCENARIO) {
        return
    }
    const faction = AP
    const location = KUNMING
    L.supply.queue = [location]
    L.supply.retracing = [location]
    var distance_map = [location, 0]
    var rangoon_achived = false
    for (var i = 0; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const occupied_land = G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            var distance = get_ground_mp_cost(item, nh, faction)
            if (distance > 1 || map_has(distance_map, nh) || occupied_land) {
                continue
            }
            map_set(distance_map, nh, distance)
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            if (nh === MADRAS) {
                G.burma_road = 0
                return
            } else if (nh === RANGOON) {
                rangoon_achived = true
                i++
            }
        }
    }
    if (!rangoon_achived || has_non_n_zoi(RANGOON, JP) || is_space_controlled(RANGOON, JP)) {
        check_hump()
        return
    }
    L.supply.queue.push(RANGOON)
    L.supply.retracing.push(0)
    distance_map = [RANGOON, 0]
    for (i = L.supply.queue.length - 1; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        var MD = get_map_data(item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (!(MD.edges_int & WATER << 5 * j) || map_has(distance_map, nh) || has_non_n_zoi(nh, JP)) {
                continue
            }
            map_set(distance_map, nh, 1)
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            if (nh === MADRAS || is_supply_source(nh, JOINT_SUPPLIED_HEX, AP)) {
                G.burma_road = 0
                return
            }
        }
    }
    check_hump()
}

function is_supply_source(hex, supply, faction) {
    var md = get_map_data(hex)
    return md.supply_source & supply && (md.region === "Japan" || !has_non_n_zoi(hex, 1 - faction) && md.region !== "Australia"
        || md.region === "Australia" && (md.port && is_space_controlled(hex, faction) || !md.coastal)) && (md.region !== "Japan" || is_space_controlled(hex, faction))
}

function for_each_unit(apply) {
    for (let i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        var location = G.location[i]
        apply(i, piece, location)
    }
}

function for_each_unit_on_map(apply) {
    for (let i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        var location = G.location[i]
        if (location > LAST_BOARD_HEX) {
            continue
        }
        apply(i, piece, location)
    }
}

function set_zoi(i, piece, oos_units) {
    let location = G.location[i]
    var zoi_disabled = L && L.move_type === STRAT_MOVE && set_has(G.active_stack, i)
    var mask = 0
    if (piece.br && set_has(oos_units[piece.faction], i) && !zoi_disabled) {
        mask = (JP_ZOI_DISABLED << piece.faction)
    } else if (piece.br && !zoi_disabled) {
        mask = (JP_ZOI << piece.faction)
        if (piece.br < 6) {
            mask = mask | JP_ZOI_NTRL << 1 - piece.faction
        }
    }
    if (mask > 0) {
        for_each_hex_in_range(location, 2, h => G.supply_cache[h] = G.supply_cache[h] | mask)
    }
}

function check_hq_in_supply(hq, piece, supply, enforced_trace = false) {
    const faction = piece.faction
    const location = G.location[hq]
    if (location < LAST_BOARD_HEX && !enforced_trace && G.offensive.active_hq.includes(hq)) {
        return true
    }
    L.supply.retracing = [location]
    L.supply.queue = [location]
    var overland_set = []
    overland_set[location] = 3
    if (is_supply_source(location, supply, faction)) {
        return true
    }
    for (var i = 0; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
        const overland = overland_set[item] & 1
        const non_neutral_zoi_s = (G.supply_cache[item] & JP_ZOI << (1 - faction) && !(G.supply_cache[item] & JP_ZOI_NTRL << (1 - faction)))
        const friendly_port_s = supply_port(item, faction)
        const occupied_land_s = G.supply_cache[item] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[item] & JP_GAH_UNITS << faction)
        const oversea = overland_set[item] & 2
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var reachable = false
            const friendly_port = supply_port(nh, faction)
            const occupied_land = occupied_land_s || G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!(overland_set[nh] & 1) && (overland) && MD.edges_int & GROUND << 5 * j && !occupied_land) {
                reachable = true
                overland_set[nh] |= 1
            }
            const non_neutral_zoi = non_neutral_zoi_s || G.supply_cache[nh] & JP_ZOI << (1 - faction) && !(G.supply_cache[nh] & JP_ZOI_NTRL << (1 - faction))
            if (!(overland_set[nh] & 2) && (oversea) && MD.edges_int & WATER << 5 * j && !non_neutral_zoi) {
                reachable = true
                overland_set[nh] |= 2
            }
            if (reachable) {
                if (friendly_port) {
                    overland_set[nh] |= 3
                }
                L.supply.queue.push(nh)
                L.supply.retracing.push(item)
                if (is_supply_source(nh, supply, faction)) {
                    return true
                }
            }
        }
    }
    return false
}

function mark_supply_ports_overland(hq, piece) {
    if (!hq.length) {
        return
    }
    const faction = pieces[hq[0]].faction
    L.supply.queue = []
    L.supply.retracing = []
    var distance_map = []
    hq.forEach(u => {
        var location = G.location[u]
        L.supply.queue.push(location)
        L.supply.retracing.push(location)
        G.supply_cache[location] = G.supply_cache[location] | JP_SUPPLY_PORT << faction
        map_set(distance_map, location, 0)
    })
    for (var i = 0; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let base_distance = map_get(distance_map, item)
        let nh_list = get_near_hexes(item)
        if (faction === JP && get_map_data(item).region === "IChina" || !nh_list) {
            continue
        }
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const occupied_land = G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            var distance = base_distance + get_ground_mp_cost(item, nh, faction)
            if (distance >= map_get(distance_map, nh, 100) || occupied_land) {
                continue
            }
            map_set(distance_map, nh, distance)
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            if (distance <= SUPPLY_PORT_RANGE && get_map_data(nh).port && is_space_controlled(nh, faction)) {
                G.supply_cache[nh] = G.supply_cache[nh] | JP_SUPPLY_PORT << faction
            }
            if (get_map_data(nh).airfield && is_space_controlled(nh, faction)) {
                G.supply_cache[nh] = G.supply_cache[nh] | JP_SUPPLY_AIRFIELD << faction
            }
        }
    }
}

function mark_supply_ports_oversea(hq) {
    if (!hq.length) {
        return
    }
    const faction = pieces[hq[0]].faction
    L.supply.queue = []
    L.supply.retracing = []
    var distance_map = []
    hq.forEach(u => {
        var location = G.location[u]
        L.supply.queue.push(location)
        L.supply.retracing.push(location)
        G.supply_cache[location] = G.supply_cache[location] | JP_SUPPLY_PORT << faction
        distance_map[location] = 1
    })
    for (var i = 0; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        if (faction === JP && get_map_data(item).region === "IChina" || !nh_list) {
            continue
        }
        const non_neutral_zoi_s = (G.supply_cache[item] & JP_ZOI << (1 - faction) && !(G.supply_cache[item] & JP_ZOI_NTRL << (1 - faction)))
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const non_neutral_zoi = non_neutral_zoi_s || G.supply_cache[nh] & JP_ZOI << (1 - faction) && !(G.supply_cache[nh] & JP_ZOI_NTRL << (1 - faction))
            if (!distance_map[nh] && get_map_data(item).edges_int & WATER << 5 * j && !non_neutral_zoi) {
                distance_map[nh] = 1
                L.supply.queue.push(nh)
                L.supply.retracing.push(item)
                if (get_map_data(nh).port && is_space_controlled(nh, faction)) {
                    G.supply_cache[nh] = G.supply_cache[nh] | JP_SUPPLY_PORT << faction
                }
                if (get_map_data(nh).airfield && is_space_controlled(nh, faction)) {
                    G.supply_cache[nh] = G.supply_cache[nh] | JP_SUPPLY_AIRFIELD << faction
                }
            }
        }
    }
}

function supply_source_in_range(location, faction) {
    L.supply.port_queue = [location]
    L.supply.port_retracing = [location]
    if (G.supply_cache[location] & JP_SUPPLY_PORT << faction) {
        return true
    }
    const distance_map = []
    map_set(distance_map, location, 0)

    for (var i = 0; i < L.supply.port_queue.length; i++) {
        const item = L.supply.port_queue[i]
        const base_distance = map_get(distance_map, item)
        const nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            const nh = nh_list[j]
            if (nh <= 0) {
                continue
            }

            var distance = base_distance + get_ground_mp_cost(nh, item, faction)
            const occupied_land = G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (distance > SUPPLY_PORT_RANGE || occupied_land || distance >= map_get(distance_map, nh, [100])) {
                continue
            }
            L.supply.port_queue.push(nh)
            L.supply.port_retracing.push(item)
            if (G.supply_cache[nh] & JP_SUPPLY_PORT << faction) {
                return true
            }
            map_set(distance_map, nh, distance)


        }
    }
    return false
}

function mark_hexes_supplied_kunming() {
    var i = 0
    const location = KUNMING
    L.supply.queue = []
    L.supply.retracing = []
    var overland_set = [KUNMING, 0]
    const supply_type = JOINT_SUPPLIED_HEX
    G.supply_cache[location] = G.supply_cache[location] | supply_type
    L.supply.queue.push(location)
    L.supply.retracing.push(location)
    for (; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        const distance_base = map_get(overland_set, item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const distance = distance_base + get_ground_mp_cost(item, nh, AP)
            if (distance > SUPPLY_PORT_RANGE || map_get(overland_set, nh, 100) <= distance) {
                continue
            }
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            map_set(overland_set, nh, distance)
            G.supply_cache[nh] = G.supply_cache[nh] | supply_type
        }
    }
}

function unit_or_airfield(location, faction) {
    return is_faction_units(location, faction) || get_map_data(location).airfield
}

function mark_hexes_supplied_from(hq_list, is_check_supply_space, stage = 0) {
    if (!hq_list.length) {
        return
    }
    var i = 0
    const faction = pieces[hq_list[0]].faction
    var second_ports = []
    var overland_ports = []
    const oversea_set = []
    const overland_set = []
    L.supply.oversea_set = oversea_set
    L.supply.overland_set = overland_set
    overland_set[LAST_BOARD_HEX] = 100
    oversea_set[LAST_BOARD_HEX] = 100
    L.supply.queue = []
    L.supply.retracing = []
    const supply_type = pieces[hq_list[0]].supply
    const extended_supply_type = supply_type | (faction ? JOINT_SUPPLIED_HEX : 0)
    hq_list.forEach(hq => {
        var piece = pieces[hq]
        var location = G.location[hq]
        G.supply_cache[location] = G.supply_cache[location] | supply_type
        oversea_set[location] = piece.cr
        overland_set[location] = piece.cr
        L.supply.queue.push(location)
        L.supply.retracing.push(location)
    })
    if (![0, 1, 4].includes(stage)) {
        i = L.supply.queue.length
    }
    for (; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
        const distance = overland_set[item] - 1
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const occupied_land = (G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction)) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!(MD.edges_int & GROUND << 5 * j) || occupied_land || overland_set[nh] >= distance || distance < 0) {
                continue
            }
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            const friendly_port = supply_port(nh, faction)
            if (friendly_port && !(oversea_set[nh] >= distance)) {
                oversea_set[nh] = (distance)
                second_ports.push(nh)
            }
            overland_set[nh] = (distance)

            if (!(G.supply_cache[nh] & extended_supply_type) && is_check_supply_space(nh, faction)
                && [0, 1].includes(stage)
                && supply_source_in_range(nh, faction)) {
                G.supply_cache[nh] = G.supply_cache[nh] | supply_type
            }
        }
    }
    hq_list.forEach(hq => {
        var location = G.location[hq]
        L.supply.queue.push(location)
        L.supply.retracing.push(location)
    })
    if (![0, 2, 3].includes(stage)) {
        i = L.supply.queue.length
    }
    for (; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        const MD = get_map_data(item)
        let nh_list = MD.nh
        const non_neutral_zoi_s = (G.supply_cache[item] & JP_ZOI << (1 - faction) && !(G.supply_cache[item] & JP_ZOI_NTRL << (1 - faction)))
        const distance = oversea_set[item] - 1
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
        if (non_neutral_zoi_s || distance < 0) {
            continue
        }
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if ((oversea_set[nh]) >= distance || !(MD.edges_int & WATER << 5 * j) ||
                (G.supply_cache[nh] & JP_ZOI << (1 - faction) & ((G.supply_cache[nh] ^ JP_ZOI_NTRL << (1 - faction)) >> 2)
                )) {
                continue
            }
            var md1 = get_map_data(nh)
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            const friendly_port = supply_port(nh, faction)
            if (friendly_port && !md1.island && !(overland_set[nh] >= distance)) {
                overland_set[nh] = distance
                overland_ports.push(nh)
            }
            oversea_set[nh] = (distance)
            if (md1.terrain >= 0) {
                G.supply_cache[nh] = G.supply_cache[nh] | supply_type
            }
        }
    }
    overland_ports.forEach(k => L.supply.queue.push(k))
    overland_ports.forEach(k => L.supply.retracing.push(0))
    if (![0, 3].includes(stage)) {
        i = L.supply.queue.length
    }
    for (; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
        const distance = overland_set[item] - 1
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const occupied_land = (G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction)) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!(MD.edges_int & GROUND << 5 * j) || occupied_land || overland_set[nh] >= distance || distance < 0) {
                continue
            }
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            overland_set[nh] = distance
            if (!(G.supply_cache[nh] & extended_supply_type) && is_check_supply_space(nh, faction) && supply_source_in_range(nh, faction)) {
                G.supply_cache[nh] = G.supply_cache[nh] | supply_type
            }
        }
    }
    second_ports.forEach(h => L.supply.queue.push(h))
    second_ports.forEach(h => L.supply.retracing.push(0))
    if (![0, 4].includes(stage)) {
        i = L.supply.queue.length
    }
    for (; i < L.supply.queue.length; i++) {
        let item = L.supply.queue[i]
        let nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
        const non_neutral_zoi_s = (G.supply_cache[item] & JP_ZOI << (1 - faction) && !(G.supply_cache[item] & JP_ZOI_NTRL << (1 - faction)))
        const distance = oversea_set[item] - 1
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            const non_neutral_zoi = non_neutral_zoi_s || G.supply_cache[nh] & JP_ZOI << (1 - faction) && !(G.supply_cache[nh] & JP_ZOI_NTRL << (1 - faction))
            if (!(MD.edges_int & WATER << 5 * j) || non_neutral_zoi || oversea_set[nh] >= distance || distance < 0) {
                continue
            }
            L.supply.queue.push(nh)
            L.supply.retracing.push(item)
            oversea_set[nh] = (distance)
            if (get_map_data(nh).terrain >= 0) {
                G.supply_cache[nh] = G.supply_cache[nh] | supply_type
            }
        }
    }
}

function check_piece_supply(location, i, piece) {
    if (piece.class === "hq") {
        return true
    } else if (G.offensive.active_units[piece.faction] && set_has(G.offensive.active_units[piece.faction], i)) {
        return true
    }
    return G.supply_cache[location] & piece.supply
}

function mark_supplied_hexes(faction) {
    HQ_LIST.forEach(hq => {
        var piece = pieces[hq]
        if (G.location[hq] >= LAST_BOARD_HEX) {
            return
        }
        if (piece.faction === faction && !set_has(G.oos, hq) && (!L.oos || !set_has(L.oos, hq))) {
            mark_hexes_supplied_from([hq], unit_or_airfield)
        }
    })
}


function mark_supply_eligable_ports(faction) {
    var hq = HQ_LIST.filter(hq => {
        var piece = pieces[hq]
        return (piece.faction === faction && G.location[hq] < LAST_BOARD_HEX && (!L.oos || !set_has(L.oos, hq)))
    })
    mark_supply_ports_oversea(hq)
    mark_supply_ports_overland(hq)
}

function check_faction_supply_not_changed(faction, both_sides_zoi, oos_units) {
    clear_supply_cache(NON_SUPPLY_MASK)
    var burma = G.burma_road
    if (G.burma_road < 2) {
        G.supply_cache[KUNMING] |= AP_SUPPLY_PORT
        G.supply_cache[CHINA_BOX] = JOINT_SUPPLIED_HEX
    } else {
        G.supply_cache[CHINA_BOX] = 0
    }
    if (G.turn === 1 && faction === AP) {
        for_each_unit_on_map((u, piece) => {
            if (piece.faction === AP) {
                set_add(oos_units[AP], u)
            }
        })
        return true
    }
    for_each_unit_on_map((i, p) => both_sides_zoi || p.faction === faction ? set_zoi(i, p, oos_units) : null)
    indian_zoi_hack((i, p) => both_sides_zoi || p.faction === faction ? set_zoi(i, p, oos_units) : null)
    mark_supply_eligable_ports(faction)
    var prev = oos_units[faction].filter(u => pieces[u].zoi_generator)
    if (faction === JP) {
        oos_units[faction] = []
    }
    var hqs = HQ_LIST.filter(hq => {
        var piece = pieces[hq]
        if (G.location[hq] >= LAST_BOARD_HEX) {
            return false
        }
        if (piece.faction === faction && check_hq_in_supply(hq, piece, piece.faction === AP ? JOINT_SUPPLIED_HEX : JP_SUPPLIED_HEX)) {
            return true
        } else if (piece.faction === faction) {
            set_add(oos_units[faction], hq)
        }
        return false
    })
    if (faction === JP) {
        mark_hexes_supplied_from(hqs, unit_or_airfield)
    } else {
        mark_hexes_supplied_from(hqs.filter(hq => pieces[hq].service === "joint"), unit_or_airfield)
        mark_hexes_supplied_from(hqs.filter(hq => pieces[hq].service === "us"), unit_or_airfield)
        mark_hexes_supplied_from(hqs.filter(hq => pieces[hq].service === "br"), unit_or_airfield)
    }

    if (G.burma_road < 2 && faction === AP) {
        mark_hexes_supplied_kunming()
    }
    var tokyo_express = G.events[events.TOKYO_EXPRESS.id]
    if (tokyo_express > 0) {
        G.supply_cache[tokyo_express] |= JP_SUPPLIED_HEX
    }
    for_each_unit((i, p, location) => {
        if ((location <= LAST_BOARD_HEX || location === CHINA_BOX) &&
            p.class !== "hq" && p.faction === faction && !check_piece_supply(G.location[i], i, p)
        ) {
            set_add(oos_units[faction], i)
        }
    })
    if (faction === AP && G.burma_road < 2) {
        check_burma_road()
    }
    var result = burma === G.burma_road && array_equals(oos_units[faction].filter(u => pieces[u].zoi_generator), prev.filter(u => pieces[u].faction === faction && pieces[u].zoi_generator))
    if (!result && faction === AP) {
        oos_units[JP] = []
        result = false
    }
    return result
}

function get_ground_mp_cost(from, to, faction) {
    var direction = get_direction(from, to)
    if (!(get_map_data(from).edges_int & GROUND << 5 * direction)) {
        return 100
    }
    if ((get_map_data(from).edges_int & ROAD << (5 * direction))
        && !(G.supply_cache[to] & TRANSPORT_ROUTE_DISABLED)
        && !(G.supply_cache[from] & TRANSPORT_ROUTE_DISABLED)
        && ((G.supply_cache[to] & (JP_UNITS << faction)) || !(G.supply_cache[to] & (JP_UNITS << 1 - faction)))
        && ((G.supply_cache[from] & (JP_UNITS << faction)) || !(G.supply_cache[from] & (JP_UNITS << 1 - faction)))
    ) {
        return 1
    } else {
        return ((get_map_data(to).terrain >> 1) + 1) * 2
    }
}

function get_ground_move_cost(from, to, faction) {
    var direction = get_direction(from, to)
    if (!(get_map_data(from).edges_int & GROUND << 5 * direction)) {
        return 100
    }
    if ((get_map_data(from).edges_int & ROAD << (5 * direction))
        && !(G.supply_cache[to] & (TRANSPORT_ROUTE_DISABLED | (JP_GA_UNITS << 1 - faction)))
        && !(G.supply_cache[from] & TRANSPORT_ROUTE_DISABLED)
    ) {
        return 1
    } else {
        return ((get_map_data(to).terrain >> 1) + 1) * 2
    }
}

function is_controllable_hex(hex) {
    return get_map_data(hex).control_bit >= 0
}

function is_space_controlled(hex, faction) {
    var bit = get_map_data(hex).control_bit
    if (bit < 0 || G.non_control && G.non_control.includes(hex)) {
        return false
    }
    return bit_get(G.control, bit) === faction
}

function is_faction_units(hex, faction) {
    return G.supply_cache[hex] & JP_UNITS << faction
}

function is_faction_ground_units(hex, faction) {
    return G.supply_cache[hex] & JP_GROUND_UNITS << faction
}

function is_faction_naval_units(hex, faction) {
    return G.supply_cache[hex] & JP_NAVAL_UNITS << faction
}

function has_non_n_zoi(hex, faction) {
    return (G.supply_cache[hex] & ((JP_ZOI << faction) | (JP_ZOI_NTRL << faction))) === (JP_ZOI << faction)
}

function has_zoi(hex, faction) {
    return (G.supply_cache[hex] & JP_ZOI << faction)
}

function check_unit_supply(location, i, piece) {
    if (piece.class === "hq") {
        return true
    } else if (set_has(G.offensive.active_units[piece.faction], i)) {
        return true
    }
    return G.supply_cache[location] & piece.supply
}


function check_japan_resource_trace() {
    check_supply()
    const faction = JP
    let queue = []
    const overland_set = []
    const oversea_set = []
    events.JAPAN_TRACE_RESOURCES.keys.forEach(hh => {
        var h = hex_to_int(hh)
        if (is_space_controlled(h, JP)) {
            set_add(queue, h)
            set_add(overland_set, h)
            set_add(oversea_set, h)
        }
    })
    for (var i = 0; i < queue.length; i++) {
        let item = queue[i]
        let nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        if (faction === JP && MD.region === "IChina" || !nh_list) {
            continue
        }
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
            const friendly_port = supply_port(nh, faction)
            const occupied_land = occupied_land_s || G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!set_has(overland_set, nh) && (overland) && MD.edges_int & GROUND << 5 * j && !occupied_land) {
                reachable = true
                set_add(overland_set, nh)
            }
            const non_neutral_zoi = non_neutral_zoi_s || G.supply_cache[nh] & JP_ZOI << (1 - faction) && !(G.supply_cache[nh] & JP_ZOI_NTRL << (1 - faction))
            if (!set_has(oversea_set, nh) && (oversea) && MD.edges_int & WATER << 5 * j && !non_neutral_zoi) {
                reachable = true
                set_add(oversea_set, nh)
            }
            if (reachable) {
                if (friendly_port) {
                    set_add(overland_set, nh)
                    set_add(oversea_set, nh)
                }
                if (get_map_data(nh).resource && is_space_controlled(nh, JP)) {
                    return true
                }
                queue.push(nh)
            }
        }
    }
    return false
}

function mark_activation_zone(hq) {
    const location = G.location[hq]
    G.supply_cache[location] |= HEX_TEMP_FLAG3
    const range = pieces[hq].cr
    const faction = pieces[hq].faction
    let queue = [location]
    const distance_map = [location, 0]
    for (var i = 0; i < queue.length; i++) {
        let item = queue[i]
        let nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        if (faction === JP && MD.region === "IChina") {
            continue
        }
        const distance = map_get(distance_map, item) + 1
        const non_neutral_zoi = has_non_n_zoi(item, 1 - faction)
        const occupied_land = solely_occupied_land(item, 1 - faction)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (map_get(distance_map, nh, 100) > distance
                && (
                    (MD.edges_int & UNPLAYABLE_LAND << 5 * j && !occupied_land && !solely_occupied_land(nh, 1 - faction)) ||
                    (MD.edges_int & UNPLAYABLE_WATER << 5 * j && !non_neutral_zoi && !has_non_n_zoi(nh, 1 - faction))
                )) {
                map_set(distance_map, nh, distance)
                G.supply_cache[nh] |= HEX_TEMP_FLAG3
                if (distance < range) {
                    queue.push(nh)
                }
            }
        }
    }
}

function supply_port(location, faction) {
    return (get_map_data(location).port && is_space_controlled(location, faction) && (G.supply_cache[location] & (JP_SUPPLY_PORT << faction)))
}

/* }}} */
/* {{{ js/common/move.js */
function update_move_hex() {
    if (G.active_stack.length === 0) {
        L.allowed_hexes = []
        return
    }

    L.move_data = get_move_data()

    if (G.offensive.stage === POST_BATTLE_MOVE && L.move_type === BARGES_MOVE) {
        return compute_barges_pbm()
    } else if (L.move_data.is_air_present) {
        compute_air_move_hexes()
    } else if (L.move_type & STRAT_MOVE) {
        compute_ground_naval_strat_move()
    } else {
        compute_ground_naval_move_hexes()
    }
}

function get_move_data() {
    var result = {
        is_new_battle_allowed: false,
        is_ground_present: false,
        is_air_present: false,
        is_naval_present: false,
        battle_range: 0,
        naval_move_distance: 0,
        ground_move_distance: 0,
        extended_battle_range: 0,
        air_move_legs: 0,
        move_type: 0,
        location: 0,
        moved: false,
        asp_points: 0,
        sm_possible: true,
    }
    var asp_move = true
    var organic_only_ships = true
    if (G.offensive.attacker !== G.active) {
        result.move_type |= REACTION_MOVE
    }
    G.active_stack.forEach(u => {
        var piece = pieces[u]
        if (piece.class === "ground") {
            result.is_ground_present = true
        } else if (piece.class === "naval") {
            result.is_naval_present = true
        } else if (piece.class === "air") {
            result.is_air_present = true
        }
        if (piece.br) {
            result.battle_range = piece.br
            result.extended_battle_range = piece.br
        }
        if (piece.ebr && (!piece.parenthetical || G.offensive.stage === POST_BATTLE_STAGE && extended_pbm_possible() || L.move_type === STRAT_MOVE)) {
            result.extended_battle_range = piece.ebr
        }
        if (piece.ebr && piece.parenthetical && L.move_type === AIR_EXTENDED_MOVE) {
            result.extended_battle_range = piece.ebr
            result.move_type |= AIR_EXTENDED_MOVE
        }
        if (piece.class === "naval" && (!piece.organic || !G.offensive.organic.includes(u))) {
            organic_only_ships = false
        }
        if (piece.class === "ground" && !piece.strat_move) {
            result.sm_possible = false
            asp_move = false
        } else if (piece.class === "ground" && !piece.asp) {
            asp_move = false
        } else if (piece.class === "ground" && !G.offensive.organic.includes(u)) {
            result.asp_points += set_has(G.reduced, u) ? piece.aspr : piece.asp
        }
    })
    result.location = G.location[G.active_stack[0]]
    if (result.sm_possible && !result.is_air_present && get_map_data(result.location).coastal) {
        result.move_type |= NAVAL_MOVE
    }
    result.naval_move_distance = G.offensive.naval_move_distance
    result.air_move_legs = cards[G.offensive.active_cards[0]].ops
    if (L.move_type & STRAT_MOVE) {
        result.air_move_legs = cards[G.offensive.active_cards[0]].ops * 2
    }
    if (L.move_type & STRAT_MOVE && get_map_data(result.location).port) {
        result.naval_move_distance = G.offensive.naval_move_distance * 2
    }
    result.ground_move_distance = G.offensive.ground_move_distance
    if (result.extended_battle_range < result.battle_range) {
        result.extended_battle_range = result.battle_range
    }


    result.is_new_battle_allowed = (G.active === G.offensive.attacker
        && (G.offensive.type === EC || G.offensive.battle_hexes.length === 0)
        && G.offensive.stage !== POST_BATTLE_STAGE) && L.move_type !== STRAT_MOVE
    var asp_total = get_asp_limit(G.active)
    if (G.offensive.stage === REACTION_STAGE) {
        asp_total = Math.min(asp_total, 1 - G.offensive.r_asp)
    }
    if (result.sm_possible && (result.is_air_present || get_map_data(result.location).coastal)) {
        result.move_type |= STRAT_MOVE
    }
    if (result.is_ground_present && asp_move && result.asp_points <= asp_total && get_map_data(result.location).coastal) {
        result.move_type |= AMPH_MOVE
        if (organic_only_ships) {
            result.move_type |= ORGANIC_ONLY
        }
    }
    if (G.offensive.counter_offensive_card === MATADOR && result.is_ground_present) {
        result.asp_points = 0
        result.move_type &= ~NAVAL_MOVE
        result.move_type &= ~AMPH_MOVE
    }
    if (L.move_type & BARGES_MOVE) {
        result.naval_move_distance = 1
        result.move_type |= AMPH_MOVE
        result.move_type |= BARGES_MOVE
        result.asp_points = 0
    }
    if (result.is_ground_present && !result.is_naval_present && !(L.move_type & BARGES_MOVE) && G.offensive.stage !== POST_BATTLE_STAGE) {
        result.move_type |= GROUND_MOVE
    }
    return result
}

function extended_pbm_possible() {
    var u = G.active_stack[0]
    return !map_has(G.offensive.committed, u) && !set_has(G.offensive.all_bh, G.location[u])
}

function get_asp_limit(faction) {
    var asp_lim = G.asp[faction][0]
    if (faction === JP && G.inter_service[0]) {
        asp_lim = Math.ceil(asp_lim / 2)
    }
    return Math.max(asp_lim - G.asp[faction][1], 0)
}

function compute_barges_pbm() {
    var path = []
    var retreat_target = 0
    map_for_each(G.offensive.paths, (u, p) => {
        if (p[0] & BARGES_MOVE) {
            path = [p[0], p[1], G.location[G.active_stack[0]]]
            retreat_target = p[p.length - 2]
        }
    })
    path.push(retreat_target)
    if (L.move_data.is_naval_present && get_map_data(retreat_target).port || !L.move_data.is_naval_present) {
        L.allowed_hexes = [retreat_target, path]
    } else {
        L.allowed_hexes = []
    }
}

function compute_air_move_hexes() {
    let location = L.move_data.location
    L.allowed_hexes = []
    let move_data = L.move_data
    var move_type = AIR_MOVE
    if (L.move_type & STRAT_MOVE) {
        move_type |= STRAT_MOVE
    }
    if (L.move_type & AIR_EXTENDED_MOVE) {
        move_type |= AIR_EXTENDED_MOVE
    }
    if (L.move_type === STRAT_MOVE) {
        check_supply()
    }
    var strat_flag = L.move_type & STRAT_MOVE
    if ((L.move_type === STRAT_MOVE) && has_non_n_zoi(location, 1 - R)) {
        return []
    }
    var avoid_zoi_flag = L.avoid_zoi
    if ((avoid_zoi_flag) && has_zoi(location, 1 - R)) {
        return []
    }
    const distance_map = [move_data.location, [0, 1, move_data.location]]
    let queue = [move_data.location]
    let fields_queue = []
    var i = 0
    var bh = G.offensive.battle_hexes.slice()
    if (set_has(G.offensive.battle_hexes, location) && G.offensive.stage === REACTION_STAGE) {
        bh = [location]
    }
    while (true) {
        if (i >= queue.length) {
            break
        }
        let item = queue[i]
        var MD = get_map_data(item)
        let base_path = map_get(distance_map, item)
        var china_result = process_china_box_move(item, base_path, move_type)
        let nh_list = get_near_hexes(item)
        var distance = base_path[0] + 1
        if (item === CHINA_BOX) {
            nh_list = china_result
            distance = L.move_data.extended_battle_range
        }
        if (G.active === JP && MD.region === "IChina" || MD.region === "Manchuria") {
            nh_list = []
        }
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var cached = map_get(distance_map, nh, [9])[0]
            if (strat_flag && has_non_n_zoi(nh, 1 - R)
                || avoid_zoi_flag && has_zoi(nh, 1 - R)
                || distance % 10 > L.move_data.extended_battle_range
                || (distance >= cached && distance % 10 >= cached % 10)
                || G.offensive.stage === REACTION_STAGE && set_has(G.offensive.battle_hexes, nh)
                || ((MD.edges_int >> 5 * j) % 32) <= 0) {
                continue
            }
            if (distance % 10 < L.move_data.extended_battle_range) {
                queue.push(nh)
            }
            var path_array = base_path.slice()
            path_array.push(nh)
            path_array[0] = distance
            map_set(distance_map, nh, path_array)
            if (get_map_data(nh).airfield && is_space_controlled(nh, G.active) && (nh !== AIR_FERRY || !is_faction_units(AIR_FERRY, JP))) {
                fields_queue.push(nh)
                if (nh !== AIR_FERRY && (!set_has(G.offensive.landing_hexes, nh) && !set_has(G.offensive.battle_hexes, nh) || G.offensive.stage === POST_BATTLE_STAGE)
                    && (target_in_battle_range(move_data.extended_battle_range, nh, bh) || G.offensive.stage !== REACTION_STAGE)) {
                    path_array = path_array.slice()
                    path_array[0] = move_type
                    map_set(L.allowed_hexes, nh, path_array)
                }
            }
        }
        i++
        if (i >= queue.length) {
            fields_queue.forEach(h => {
                var f = map_get(distance_map, h)
                if (f[1] < move_data.air_move_legs) {
                    f[1]++
                    f[0] = f[1] * 10
                    f[f.length] = h
                    queue.push(h)
                }
            })
            fields_queue = []
        }
    }
    if (is_space_controlled(location, G.active) && G.offensive.stage !== REACTION_STAGE) {
        map_set(L.allowed_hexes, location, [0, 1, move_data.location])
    }
    // map_delete(L.allowed_hexes, location)
    if (location !== CHINA_BOX && check_china_box_restricted()) {
        map_delete(L.allowed_hexes, CHINA_BOX)
    }
}

function compute_ground_naval_move_hexes() {
    let location = L.move_data.location
    let move_data = L.move_data
    var enemy_non_n_zoi = move_data.is_ground_present && !move_data.battle_range && has_non_n_zoi(location, 1 - R) && G.offensive.stage !== POST_BATTLE_STAGE

    // when last ground unit depart by sea supply could changed. We persist original state to be able restore it after pathfinding
    var supply = G.supply_cache
    var oos = G.oos
    if (L.move_data.is_ground_present && !L.move_data.battle_range) {
        var ground_unit_stay = 0
        for_each_unit_on_map((u, piece, loc) => {
            if (loc === location && piece.class !== "naval" && piece.faction === G.active && !set_has(G.active_stack, u)) {
                ground_unit_stay++
            }
        })
        if (!ground_unit_stay) {
            G.active_stack.forEach(u => G.location[u] = ELIMINATED_BOX)
            supply = object_copy(G.supply_cache)
            check_supply()
            G.active_stack.forEach(u => G.location[u] = location)
        }
    }


    L.allowed_hexes = []
    var mt = 0
    if (L.move_data.move_type & NAVAL_MOVE && !enemy_non_n_zoi && L.move_type !== GROUND_MOVE) {
        var zoi_mask = 0
        if (move_data.is_ground_present && !move_data.is_naval_present) {
            zoi_mask = zoi_mask | JP_NAVAL_UNITS << (1 - R)
        }
        mt = NAVAL_MOVE
        if (L.move_type & BARGES_MOVE) {
            mt |= BARGES_MOVE | AMPH_MOVE
        }
        if (L.avoid_zoi) {
            zoi_mask |= JP_ZOI << (1 - G.active)
            mt |= AVOID_ZOI
        }
        if (G.offensive.stage === POST_BATTLE_STAGE && move_data.is_ground_present) {
            zoi_mask = 0
        }
        clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
        if (G.offensive.stage !== POST_BATTLE_STAGE) {
            mark_participate_attack_hex()
        }
        map_for_each(get_naval_move(zoi_mask), (k, v) => {
            var m_mt = mt
            var hex = v[v.length - 1]
            if (move_data.is_ground_present
                && G.offensive.stage === ATTACK_STAGE && L.move_type !== AMPH_MOVE
                && get_map_data(hex).port && is_space_controlled(hex, G.active)) {
                m_mt |= STRAT_MOVE
            } else if (move_data.is_ground_present) {
                m_mt |= AMPH_MOVE
            }
            v.unshift(m_mt)
            map_set(L.allowed_hexes, k, v)
        })
        if (G.offensive.offensive_card === OPERATION_NO_1) {
            clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
            for_each_hex_in_range(TOKYO, 16, h => {
                if (get_map_data(h).port && is_space_controlled(h, JP)) {
                    for_each_hex_in_range(h, 5, h => G.supply_cache[h] |= HEX_TEMP_FLAG1)
                }
            })
            var r = []
            map_for_each(L.allowed_hexes, (k, v) => {
                if (v[0] & AMPH_MOVE && !(G.supply_cache[k] & HEX_TEMP_FLAG1)) {
                    r.push(k)
                }
            })
            r.forEach(h => map_delete(L.allowed_hexes, h))
        }
    }
    if ((L.move_data.move_type & GROUND_MOVE) && (L.move_type !== AMPH_MOVE)) {
        compute_ground_move_hexes()
    }
    if (G.offensive.stage === ATTACK_STAGE && L.move_type !== GROUND_MOVE) {
        map_set(L.allowed_hexes, location, [0, 1, move_data.location])
    }

    //restore original supply map if it was temporaly changed
    G.supply_cache = supply
    G.oos = oos
}

function compute_ground_move_hexes() {
    var mt = GROUND_MOVE
    map_for_each(get_ground_move(), (k, v) => {
        v.unshift(mt)
        if (G.offensive.stage === ATTACK_STAGE && (L.move_data.is_new_battle_allowed || !is_faction_units(k, 1 - G.active))
            || set_has(G.offensive.battle_hexes, k)) {
            map_set(L.allowed_hexes, k, v)
        }
    })
    if (G.offensive.stage !== POST_BATTLE_STAGE) {
        map_delete(L.allowed_hexes, L.move_data.location)
    }
}

function compute_ground_naval_strat_move() {
    let location = L.move_data.location
    let move_data = L.move_data
    L.allowed_hexes = []
    if (has_non_n_zoi(location, 1 - R) || L.avoid_zoi && has_zoi(location, 1 - R)) {
        return
    }
    // to check when depart of ground unit could change zoi
    var ground_unit_stay = 0
    for_each_unit_on_map((u, piece, loc) => {
        if (loc === location && piece.class !== "naval" && piece.faction === G.active && !set_has(G.active_stack, u)) {
            ground_unit_stay++
        }
    })
    if (!ground_unit_stay || move_data.battle_range) {
        G.active_stack.forEach(u => G.location[u] = ELIMINATED_BOX)
        check_supply()
        G.active_stack.forEach(u => G.location[u] = location)
    }
    if (move_data.battle_range && has_non_n_zoi(location, 1 - R)) {
        return
    }
    const queue = [location]
    const distance_map = [location, [0, location]]
    for (var i = 0; i < queue.length; i++) {
        let item = queue[i]
        let base_path = map_get(distance_map, item)
        const distance = base_path[0] + 1
        let nh_list = get_near_hexes(item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (has_non_n_zoi(nh, 1 - R)
                || L.avoid_zoi && has_zoi(nh, 1 - R)
                || set_has(nh, G.offensive.battle_hexes)
                || distance > move_data.naval_move_distance
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, [100])[0]) {
                continue
            }
            if (distance < move_data.naval_move_distance) {
                queue.push(nh)
            }
            var path_array = base_path.slice()
            path_array.push(nh)
            path_array[0] = distance
            map_set(distance_map, nh, path_array)
            if (get_map_data(nh).port && is_space_controlled(nh, G.active) && !is_faction_units(nh, 1 - G.active)) {
                path_array = path_array.slice()
                path_array.unshift(STRAT_MOVE | NAVAL_MOVE)
                map_set(L.allowed_hexes, nh, path_array)
            }

        }
    }
    map_delete(L.allowed_hexes, location)
}

function mark_attack_zone(location, battle_range) {
    G.supply_cache[location] = G.supply_cache[location] | HEX_TEMP_FLAG2 | HEX_TEMP_FLAG1
    if (!L.move_data.is_ground_present) {
        for_each_hex_in_range(location, battle_range, h => {
            if (G.offensive.stage === REACTION_STAGE || !is_faction_units(h, 1 - G.active)) {
                G.supply_cache[h] = G.supply_cache[h] | HEX_TEMP_FLAG1
            }
        })
    }
}

function mark_participate_attack_hex() {
    var range = L.move_data.battle_range
    var base_location = L.move_data.location
    var base_distance = G.offensive.naval_move_distance + range
    if (G.offensive.stage === REACTION_STAGE && set_has(G.offensive.battle_hexes, base_location)) {
        mark_attack_zone(base_location, range)
        return
    }
    if (!L.move_data.is_ground_present) {
        map_for_each(G.offensive.paths, (u, path) => {
            var piece = pieces[u]
            if (piece.faction === G.active && is_cv_unit(piece) && !set_has(G.active_stack, u) && map_has(G.offensive.committed, u)) {
                var location = G.location[u]
                G.supply_cache[location] = G.supply_cache[location] | HEX_TEMP_FLAG1
            }
        })
    }
    G.offensive.battle_hexes.forEach(h => mark_attack_zone(h, range))
    if (G.offensive.stage === ATTACK_STAGE) {
        G.offensive.landing_hexes.forEach(h => mark_attack_zone(h, range))
    }
    if (!L.move_data.is_new_battle_allowed) {
        return
    }

    for_each_hex_in_range(base_location, base_distance, h => {
        if (is_faction_units(h, 1 - R) && !(G.supply_cache[h] & HEX_TEMP_FLAG2)) {
            mark_attack_zone(h, range)
        }
    })
}

function get_naval_move(zoi_mask) {
    const location = L.move_data.location
    const move_data = L.move_data
    const non_cv_ground_unit = move_data.is_ground_present && !move_data.battle_range
    var pbm = G.offensive.stage === POST_BATTLE_STAGE

    if (G.supply_cache[location] & zoi_mask
        || G.offensive.stage === ATTACK_STAGE && move_data.is_ground_present && move_data.is_naval_present && !(move_data.move_type & AMPH_MOVE)) {
        return []
    }
    const marine_landed_islands = []
    var us_army_unit_active = false
    if (R) {
        G.offensive.active_units[R].forEach(u => {
            const p = pieces[u]
            if (p.class === "ground" && p.type === "marine") {
                set_add(marine_landed_islands, G.location[u])
            }
        })
        us_army_unit_active = G.active_stack.map(u => pieces[u]).some(p => p.class === "ground" && p.service === "army") &&
            !G.active_stack.map(u => pieces[u]).some(p => p.class === "ground" && p.type === "marine")
    }
    if (G.offensive.type === EC && G.offensive.offensive_card === KING_II) {
        us_army_unit_active = false
    }
    const queue = [location]
    const distance_map = [location, [0, location]]
    for (var i = 0; i < queue.length; i++) {
        let item = queue[i]
        let base_path = map_get(distance_map, item)
        const distance = base_path[0] + 1
        let nh_list = get_near_hexes(item)
        var item_non_n_zoi = !non_cv_ground_unit || has_non_n_zoi(item, 1 - R)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (G.supply_cache[nh] & zoi_mask
                || (non_cv_ground_unit && has_non_n_zoi(nh, 1 - R) && !(pbm && item_non_n_zoi))
                || pbm && is_faction_units(nh, 1 - R) && move_data.is_ground_present
                || distance > move_data.naval_move_distance
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, [100])[0]) {
                continue
            }
            if (distance < move_data.naval_move_distance) {
                queue.push(nh)
            }
            let path_array = base_path.slice()
            path_array.push(nh)
            path_array[0] = distance
            map_set(distance_map, nh, path_array)
        }
    }
    let result = []
    map_for_each(distance_map, (nh, v) => {
        var naval_attack = is_amph_attack_possible(nh) && (!us_army_unit_active || set_has(marine_landed_islands, nh) || !get_map_data(nh).island || G.offensive.stage === REACTION_STAGE)
        var port_transport = (get_map_data(nh).port && is_space_controlled(nh, R) && (!move_data.is_ground_present || !move_data.is_naval_present || G.offensive.stage === POST_BATTLE_STAGE || (L.move_type === AMPH_MOVE)))
        var ground_pbm = G.offensive.stage === POST_BATTLE_STAGE && !move_data.is_naval_present
            && get_map_data(nh).terrain > OCEAN
            && (get_map_data(nh).named && is_space_controlled(nh, R) || is_faction_ground_units(nh, R))
            && (!is_space_controlled(nh, 1 - G.active) || !is_controllable_hex(nh))
        var aa_landing = move_data.move_type & AMPH_MOVE
            && is_hex_asp_capable(nh)
            && (!move_data.is_naval_present || move_data.move_type & ORGANIC_ONLY)
            && !pbm
        var no_enemy_units = !is_faction_units(nh, 1 - R)
        var landing = port_transport && (no_enemy_units || G.offensive.stage === POST_BATTLE_STAGE) || aa_landing && no_enemy_units
        if ((naval_attack || landing && G.offensive.stage !== REACTION_STAGE || ground_pbm) && (!L.move_data.is_ground_present || !ground_move_denied(nh))) {
            map_set(result, nh, v)
        }
    })
    var burma_pbm = G.sid === BURMA_SCENARIO &&
        G.offensive.stage === POST_BATTLE_STAGE &&
        G.active === JP
    var kamikaze_only = burma_pbm && set_has(G.active_stack, KAMIKAZE) &&
        !map_get(G.offensive.paths, KAMIKAZE, [0, 0, 0]).includes(SINGAPORE, 2)
        && array_count(G.active_stack, u => pieces[u].class === "naval") === 1

    if (burma_pbm && move_data.is_naval_present && !kamikaze_only) {
        var s = map_get(result, SINGAPORE)
        if (s) {
            return [SINGAPORE, s]
        } else {
            return []
        }
    }

    return result
}

function is_amph_attack_possible(hex) {
    return (G.supply_cache[hex] & HEX_TEMP_FLAG1 && (L.move_data.move_type & AMPH_MOVE || !L.move_data.is_ground_present))
}

function is_hex_asp_capable(hex) {
    const terrain = get_map_data(hex).terrain
    return hex === MORESBY || (terrain !== OCEAN && terrain !== MOUNTAIN)
}

function should_ground_move_stop(hex, faction) {
    return G.supply_cache[hex] & JP_GAH_UNITS << (1 - faction) || set_has(G.offensive.battle_hexes, hex)
}

function ground_move_denied(hex, units = G.active_stack) {
    var region = get_map_data(hex).region
    var faction = pieces[units[0]].faction
    if (region === "Manchuria") {
        return true
    }
    if (region === "IChina") {
        return array_count(units, u => pieces[u].service !== "ch")
    }
    if (faction === JP && region === "India") {
        return array_count(units, u => pieces[u].class === "ground")
    }
    if (units.some(u => pieces[u].service === "ch")) {
        return !(region === "IChina" || region === "NIndia" || region === "Burma")
    }
    if (G.sid === SOUTH_PACIFIC_SCENARIO && faction === AP && hex === TRUK && G.turn === 3) {
        return true
    }
    if (G.sid === BURMA_SCENARIO && faction === AP && (region === "Siam" || region === "Indochina")) {
        return true
    }
    if (G.sid === BURMA_SCENARIO && hex === SINGAPORE) {
        return true
    }
    if (G.turn === 1 && faction === JP && (hex === SINGAPORE || hex === MANILA) && !L.move_data.is_naval_present) {
        return true
    }
}


function armor_unit_restricted(from, to, units = G.active_stack) {
    var md = get_map_data(to)
    var direction = get_direction(from, to)
    return md.terrain === MOUNTAIN && units.includes(ARMOR_BRIGADE) && !((get_map_data(from).edges_int & ROAD << (5 * direction))
        && !(G.supply_cache[to] & (TRANSPORT_ROUTE_DISABLED))
        && !(G.supply_cache[from] & TRANSPORT_ROUTE_DISABLED))
}

function get_ground_move() {
    const location = L.move_data.location
    const move_data = L.move_data
    var max_distance = move_data.ground_move_distance
    var spent_distance = 0
    var path = map_get(G.offensive.paths, G.active_stack[0])
    if (path) {
        spent_distance = path[1]
    }
    const queue = [location]
    const distance_map = [location, [spent_distance, location]]
    for (var i = 0; i < queue.length; i++) {
        let item = queue[i]
        let base_distance = map_get(distance_map, item)
        let nh_list = get_near_hexes(item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var distance = base_distance[0] + get_ground_move_cost(item, nh, G.active)
            if (distance > max_distance || distance >= map_get(distance_map, nh, [100])[0]
                || ground_move_denied(nh) || armor_unit_restricted(item, nh)) {
                continue
            }
            const stop_move = should_ground_move_stop(nh, G.active)

            let path_array = base_distance.slice()
            path_array.push(nh)
            path_array[0] = distance
            map_set(distance_map, nh, path_array)

            if (distance < max_distance && !stop_move) {
                queue.push(nh)
            }
        }
    }
    for (var nh of get_map_data(location).nh) {
        var move_cost = get_ground_move_cost(location, nh, G.active)
        if (move_cost <= max_distance - spent_distance && !ground_move_denied(nh) && !armor_unit_restricted(location, nh)) {
            map_set(distance_map, nh, [spent_distance + move_cost, location, nh])
        }
    }
    return distance_map
}


function check_china_box_restricted() {
    var count = 0
    for (var i = 0; i < pieces.length; i++) {
        if (G.location[i] === CHINA_BOX) {
            count++
        }
    }
    return !!(count >= 2 || pieces[G.active_stack[0]].b29 && (G.location[B_29_1] === CHINA_BOX || G.location[B_29_2] === CHINA_BOX))

}

function process_china_box_move(hex, base_path, move_type) {
    var faction = pieces[G.active_stack[0]].faction
    var move_data = L.move_data
    var china_rebase = faction === AP && base_path[0] % 10 === 0 && base_path[1] <= move_data.air_move_legs
    if (china_rebase && (hex === DACCA || hex === JARHAT || hex === LEDO) && G.supply_cache[hex] & AP_SUPPLY_AIRFIELD && !map_has(L.allowed_hexes, CHINA_BOX)
        && G.offensive.stage !== REACTION_STAGE) {
        var path_array = base_path.slice()
        path_array.push(CHINA_BOX)
        path_array[0] = move_type
        map_set(L.allowed_hexes, CHINA_BOX, path_array)
    } else if (china_rebase && hex === CHINA_BOX && base_path[1] === 1) {
        var result = []
        if (G.supply_cache[DACCA] & AP_SUPPLY_AIRFIELD) {
            result.push(DACCA)
        }
        if (G.supply_cache[JARHAT] & AP_SUPPLY_AIRFIELD) {
            result.push(JARHAT)
        }
        if (G.supply_cache[LEDO] & AP_SUPPLY_AIRFIELD) {
            result.push(LEDO)
        }
        if (result.length) {
            return result
        }
    }
    return []
}

function target_in_battle_range(range, location, targets) {
    return in_range_on_map(location, range, targets, G.active).length
}

function is_overstack(hex, unit, multip = 1) {
    var piece = pieces[unit]
    fill_overstack(piece.faction)
    var overstack = G.overstack_cache[hex]
    var multiplier = ((G.location[unit] === hex || G.location[piece.pair] === hex) ? 0 : 1) * multip
    if (hex === CHINA_BOX && piece.b29) {
        var count = 0
        count += unit === B_29_1 ? G.location[B_29_2] === CHINA_BOX : 0
        count += unit === B_29_2 ? G.location[B_29_1] === CHINA_BOX : 0
        if (count) {
            return false
        }
    }

    if (piece.class === "hq") {
        return overstack & 1
    } else if (piece.class !== "naval") {
        return ((overstack + 2 * multiplier) % (1 << 7)) > 7
    } else {
        return ((overstack + 128 * multiplier) >> 7) > 6
    }
}

function fill_overstack(faction) {
    if (G.overstack_cache && G.overstack_cache[0] === faction) {
        return
    }
    G.overstack_cache = []
    G.overstack_cache[0] = faction
    for (var i = 1; i <= LAST_BOARD_HEX; i++) {
        G.overstack_cache[i] = 0
    }
    G.overstack_cache[CHINA_BOX] = 2
    for_each_unit((u, piece, location) => {
        if (piece.faction !== faction) {
            return
        }
        var pair_location = G.location[pieces[u].pair]
        if (location <= LAST_BOARD_HEX && piece.class === "hq") {
            G.overstack_cache[location] |= 1
        } else if (location <= LAST_BOARD_HEX && piece.class === "naval") {
            G.overstack_cache[location] += (1 << 7)
        } else if (location === CHINA_BOX || (location <= LAST_BOARD_HEX && (piece.type !== "lrb" || pair_location !== location))) {
            G.overstack_cache[location] += (1 << 1)
        }
    })
}

function get_overstack_size(unit) {
    var piece = pieces[unit]
    if (piece.class === "hq") {
        return 1
    } else if (piece.class !== "naval") {
        return 2
    } else {
        return 1 << 7
    }
}

function init_overstack_check(ignore_movable, faction) {
    var positions = []
    if (ignore_movable) {
        G.offensive.active_units[faction].forEach(u => {
            var path = map_get(G.offensive.paths, u, [0])[0]
            var piece = pieces[u]
            var pbm_impossible = (path & STRAT_MOVE) || piece.class === "ground"
            if (!pbm_impossible) {
                map_set(positions, u, G.location[u])
                set_location(u, NON_PLACED_BOX, true)
            }
        })
    }
    var result = count_units_stacking(faction)
    map_for_each(positions, (u, l) => set_location(u, l, true))
    return result
}


function count_units_stacking(faction) {
    fill_overstack(faction)
    L.allowed_units = []
    L.ground_units = []
    var overstack_naval = []
    var overstack_land = []
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        if ((G.overstack_cache[i] % (1 << 7)) > 7) {
            set_add(overstack_land, i)
        }
        if ((G.overstack_cache[i] >> 7) > 6) {
            set_add(overstack_naval, i)
        }
    }
    if (!overstack_naval.length && !overstack_land.length) {
        return true
    }
    var air_hex = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.faction !== faction) {
            return false
        }
        if (piece.class === "naval" && set_has(overstack_naval, location)) {
            set_add(L.allowed_units, u)
        } else if (piece.class === "ground" && set_has(overstack_land, location)) {
            set_add(L.ground_units, u)
        } else if (piece.class === "air" && set_has(overstack_land, location)) {
            set_add(L.allowed_units, u)
            set_add(air_hex, location)
        }
    })
    L.ground_units.forEach(u => {
        if (pieces[u].faction !== faction) {
            return false
        }
        if (!set_has(air_hex, G.location[u])) {
            set_add(L.allowed_units, u)
        }
    })
    if (L.allowed_units.length === 0) {
        return true
    }
    return false
}

function append_path(unit, path) {
    const prev_path = map_get(G.offensive.paths, unit)
    var full_path = [path[0], path[1]]
    if (prev_path) {
        full_path.push(...prev_path.slice(2))
    } else {
        full_path.push(G.location[unit])
    }
    full_path.push(...path.slice(3))
    return full_path
}

function move_units(units, path) {
    check_units()
    var full_path = append_path(units[0], path)
    units.forEach(u => {
        map_set(G.offensive.paths, u, full_path.slice())
    })
    var units_list = units_str(units)
    if (path.length === 3) {
        log(`${units_list} did not move.`)
        return
    }
    var i = 2
    var zoi_cross_denied = path[0] & STRAT_MOVE || path[0] & AMPH_MOVE && !L.move_data.battle_range
    var zoi_cross_declared = path[0] & VIOLATE_ZOI
    var could_zoi_cross = !G.offensive.zoi_intelligence_modifier && G.offensive.stage === ATTACK_STAGE && pieces[units[0]].faction === G.offensive.attacker
    var could_zoi_change = G.active_stack.some(u => pieces[u].zoi_generator)
        || (path[0] & GROUND_MOVE) && G.active_stack.some(u => pieces[u].class === "ground")
    var supply_checked = CLIENT_SIDE_SUPPLY || zoi_cross_declared
    var faction = pieces[units[0]].faction
    var enemy_faction = 1 - pieces[units[0]].faction
    var point_to_point = []
    var last = null
    for (; i < path.length; i++) {
        var hex = path[i]
        if (last !== hex) {
            point_to_point.push(hex_get_log_str(hex))
        } else if (last) {
            point_to_point[point_to_point.length - 1] = "rebase " + hex_get_log_str(hex)
        }
        last = hex
    }
    var distance = 0
    var legs = 1
    i = 2
    var destination = path[path.length - 1]
    if (point_to_point.length === 2) {
        log(`>${units_list} from ${point_to_point[0]} to ${point_to_point[1]}${get_move_type(path[0])}.`)
    } else {
        point_to_point[0] = "from " + point_to_point[0]
        log(`>${units_list} ${format_move("to " + hex_get_log_str(destination) + ", " + (point_to_point.length - 1), point_to_point)}${get_move_type(path[0])}.`)
    }
    if (could_zoi_cross && zoi_cross_declared) {
        zoi_crossed()
        could_zoi_cross = false
        supply_checked = true
    }
    var cap = []
    for (; i < path.length; i++) {
        var hex = path[i]
        if (i > 2 && !(path[0] & GROUND_DISENGAGEMENT) && path[0] & GROUND_MOVE) {
            distance += get_ground_move_cost(path[i - 1], path[i], faction)
        } else if (i > 2 && path[i - 1] !== path[i]) {
            distance++
        }
        if (i > 2 && path[0] & AIR_MOVE && path[i - 1] === path[i]) {
            if (distance > L.move_data.extended_battle_range) {
                throw new Error("Bad move paths")
            }
            legs++
            distance = 0
        }
        if (i > 2 && broken_hex_edge(path[0], path[i - 1], path[i])) {
            throw new Error("Bad move paths")
        }
        if (could_zoi_cross && !supply_checked && (G.supply_cache[hex] & (POSSIBLE_ZOI << enemy_faction))) {
            units.forEach(u => set_location(u, hex, 1))
            check_supply()
            supply_checked = 1
        }
        if (could_zoi_cross && has_zoi(hex, enemy_faction)) {
            if (zoi_cross_denied && has_non_n_zoi(hex, enemy_faction)) {
                throw new Error("Bad move paths")
            }
            zoi_crossed()
            could_zoi_cross = 0
        } else if (supply_checked && could_zoi_change && !CLIENT_SIDE_SUPPLY) {
            supply_checked = 0
        }
        if (path[0] & GROUND_MOVE && !is_faction_units(hex, 1 - R)) {
            if (get_map_data(hex).named && !is_space_controlled(hex, faction)) {
                cap.push(hex)
            }
            capture_hex(hex, faction, true)
        }
    }
    if (cap.length) {
        log(`>>Captured: ${format_details(cap.length + " hexes", format_hexes(cap))}.`)
    }
    if (path[0] & AIR_MOVE && (distance > L.move_data.extended_battle_range || legs > L.move_data.air_move_legs)
        || path[0] & GROUND_DISENGAGEMENT && distance > 1
        || path[0] & GROUND_MOVE && !(path[0] & GROUND_DISENGAGEMENT) && distance > L.move_data.ground_move_distance
        || path[0] & NAVAL_MOVE && distance > L.move_data.naval_move_distance
    ) {
        throw new Error("Bad move path")
    }
    units.forEach(u => set_location(u, destination, true))
}

function zoi_crossed() {
    if (!G.offensive.zoi_intelligence_modifier) {
        log("#IIntelligence rolls -2")
        G.offensive.zoi_intelligence_modifier = 1
    }
}

function broken_hex_edge(move_type, from, to) {
    if (from === to || from === CHINA_BOX || to === CHINA_BOX) {
        return false
    }
    var direction = get_map_data(from).nh.indexOf(to)
    if (direction < 0) {
        return 1
    }
    if (move_type & GROUND_MOVE) {
        return !(get_map_data(from).edges_int & GROUND << 5 * direction)
    }
    if (move_type & AIR_MOVE) {
        return !((get_map_data(from).edges_int >> 5 * direction) % 32)
    }
    return !(get_map_data(from).edges_int & WATER << 5 * direction)
}

function get_move_type(type) {
    if (G.offensive.stage !== ATTACK_STAGE && G.offensive.stage !== REACTION_STAGE) {
        return ""
    }
    if (type & STRAT_MOVE) {
        return " (Strategic)"
    } else if (type & AIR_EXTENDED_MOVE) {
        return " (Extended range)"
    } else if (type & GROUND_DISENGAGEMENT) {
        return " (Disengagement)"
    } else if (type & BARGES_MOVE) {
        return " (Barges)"
    } else if (type & GROUND_MOVE) {
        return " (Ground)"
    } else if (type & AMPH_MOVE) {
        return ` (AA ${L.move_data.asp_points}/${L.move_data.asp_points + G.asp[R][0] - G.asp[R][1]})`
    }
    return ""
}


function set_location(unit, location, no_logs) {
    var faction = pieces[unit].faction
    var prev_location = G.location[unit]
    var prev_out = prev_location > LAST_BOARD_HEX && prev_location !== CHINA_BOX
    var current_on_map = location <= LAST_BOARD_HEX || location === CHINA_BOX
    if (!no_logs && prev_out && current_on_map) {
        log(`>${unit_get_log_str(unit)} to ${hex_get_log_str(location)}.`)
    } else if (!no_logs && current_on_map) {
        log(`>${unit_get_log_str(unit)} to ${hex_get_log_str(location)}.`)
    }
    var pair_location = G.location[pieces[unit].pair]
    var size = get_overstack_size(unit)
    if (is_overstack_cache_init(faction) && (prev_location <= LAST_BOARD_HEX || prev_location === CHINA_BOX) && pair_location !== prev_location) {
        G.overstack_cache[prev_location] -= size
    }
    if (is_overstack_cache_init(faction) && (location <= LAST_BOARD_HEX || location === CHINA_BOX) && pair_location !== location) {
        G.overstack_cache[location] += size
    }
    G.location[unit] = location
}

function is_overstack_cache_init(faction) {
    return G.overstack_cache && G.overstack_cache[0] === faction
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

/* {{{ js/server/utils.js */
function with_state_as_G(state, apply) {
    var actual_g = G
    G = state
    var log = G.log
    G.log = []
    check_supply()
    var result = apply()
    G.log = log
    G = actual_g
    return result
}

function dice_get_log_str(p, modifiers, faction = G.active) {
    var str = (faction === AP ? "B" : "R") + p
    if (modifiers) {
        if (modifiers > 0)
            str += "+"
        str += modifiers
    }
    return str
}

function side_get_log_str(side) {
    return side === AP ? "Allies" : "Japan"
}

function is_china_coast_captured() {
    return G.sid !== SOUTH_PACIFIC_SCENARIO && !CHINA_COAST.some(h => is_space_controlled(h, JP))
}

/* }}} */
/* {{{ js/server/game.js */
/* {{{ js/server/cycle.js */
/* {{{ js/server/reinforcements.js */
function store_on_map_hq() {
    G.place_able_hq = []
    HQ_LIST.forEach(hq => {
        if (G.location[hq] < LAST_BOARD_HEX) {
            set_add(G.place_able_hq, hq)
        }
    })
}

function wie_roll_result() {
    if (G.wie >= 10) {
        return 7
    } else if (G.wie >= 8) {
        return 5
    } else if (G.wie >= 6) {
        return 3
    } else if (G.wie >= 3) {
        return 1
    }
    return 0
}

function try_delay_reinforcement(u, piece, location) {
    if (G.active === JP || location === DELAYED_BOX || set_has(G.not_delayed, u) || piece.class === "hq" || u === B_29_1 || u === B_29_2) {
        set_delete(G.not_delayed, u)
        return false
    }
    var result = G.wie > 2 || piece.service === "army" && G.inter_service[AP] || (is_event_active(events.PANAMA_CANAL) === G.turn - 1)
    if (result) {
        set_location(u, DELAYED_BOX)
        if (could_sent_to_europe(u)) {
            set_add(L.europe, u)
        }
    }
    return result
}

function could_sent_to_europe(u) {
    var piece = pieces[u]
    return (piece.faction === AP && G.wie >= 3 && (piece.service === "army" || piece.type === "cve") && !piece.b29)
}

function sent_to_europe(u) {
    var result = false
    if (!could_sent_to_europe(u)) {
        return result
    }
    var modifier = wie_roll_result() + G.inter_service[AP]
    var roll = random(10)
    clear_undo()
    result = roll <= modifier
    log(`>${unit_get_log_str(u)}: ${dice_get_log_str(roll, 0, AP)} > ${modifier}${result ? " (FAILED)" : ""}.`)
    if (result) {
        displace_to_turn(u, 3)
    }
    return result
}

function get_unit_reinforcement_hexes(u) {
    if (L.oos) {
        L.oos.forEach(u => {
            set_add(G.oos, u)
            if (pieces[u].class === "hq") {
                G.supply_cache[G.location[u]] |= pieces[u].supply
            }
        })
    }
    HQ_LIST.forEach(u => {
        if (G.location[u] < LAST_BOARD_HEX && !set_has(G.oos, u)) {
            G.supply_cache[G.location[u]] |= pieces[u].supply
        }
    })
    var piece = pieces[u]
    var faction = piece.faction
    var result = []
    if (piece.service === "ch") {
        return [KUNMING]
    }
    var i = hex_to_int(1308)
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        var map_data = get_map_data(i)
        if ((piece.class === "air" && map_data.airfield && i !== AIR_FERRY || piece.class !== "air" && map_data.port)
            && is_space_controlled(i, faction)
            && check_unit_supply(i, u, piece)
            && !has_non_n_zoi(i, 1 - faction)
            && !is_overstack(i, u)) {
            set_add(result, i)
        }
    }
    if (faction === AP && piece.class === "air" && G.burma_road < 2 && G.events[events.CHINA_STATUS.id] < 5 && !is_overstack(CHINA_BOX, u)
        && (!piece.b29 || G.location[B_29_1] !== CHINA_BOX && G.location[B_29_2] !== CHINA_BOX)) {
        set_add(result, CHINA_BOX)
    }
    if (globalThis.RTT_FUZZER && result.length === 0) {
        result = HQ_LIST.filter(u => pieces[u].faction === faction && G.location[u] < LAST_BOARD_HEX)
    }
    return result
}

function get_hq_reinforcement_hexes() {
    if (L.oos) {
        L.oos.forEach(u => set_add(G.oos, u))
    }
    var result = []
    const faction = G.active
    var supply = G.active === AP ? JOINT_SUPPLIED_HEX : JP_SUPPLIED_HEX
    var queue = []
    var overland_set = []
    var hqs = []
    HQ_LIST.forEach(u => set_add(hqs, G.location[u]))
    for (var i = 0; i < LAST_BOARD_HEX; i++) {
        if (is_supply_source(i, supply, faction)) {
            queue.push(i)
            overland_set[i] = 3
            if (get_map_data(i).port && is_space_controlled(i, faction) && !set_has(hqs, i) && !has_non_n_zoi(i, 1 - faction)) {
                set_add(result, i)
            }
        }
    }
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var nh_list = get_near_hexes(item)
        const MD = get_map_data(item)
        const overland = overland_set[item] & 1
        const non_neutral_zoi_s = has_non_n_zoi(item, 1 - faction)
        const friendly_port_s = supply_port(item, faction)
        const occupied_land_s = G.supply_cache[item] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[item] & JP_GAH_UNITS << faction)
        const oversea = overland_set[item] & 2
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var reachable = false
            const friendly_port = friendly_port_s || supply_port(nh, faction)
            const occupied_land = occupied_land_s || G.supply_cache[nh] & JP_GAH_UNITS << (1 - faction) && !(G.supply_cache[nh] & JP_GAH_UNITS << faction)
            if (!(overland_set[nh] & 1) && (overland || friendly_port) && MD.edges_int & GROUND << 5 * j && !occupied_land) {
                reachable = true
                overland_set[nh] |= 1
            }
            const non_neutral_zoi = non_neutral_zoi_s || has_non_n_zoi(nh, 1 - faction)
            if (!(overland_set[nh] & 2) && (oversea || friendly_port) && MD.edges_int & WATER << 5 * j && !non_neutral_zoi) {
                reachable = true
                overland_set[nh] |= 2
            }
            if (reachable) {
                queue.push(nh)
            }
            if (reachable && get_map_data(nh).port && is_space_controlled(nh, faction) && !set_has(hqs, nh) && !has_non_n_zoi(nh, 1 - faction)) {
                set_add(result, nh)
            }
        }
    }
    return result
}

function is_reinforcement_denied(piece) {
    return (piece.service === "au" && is_event_active(events.AUSTRALIA_SURRENDER) && !set_has(G.reduced, piece.u))
        || (piece.service === "ind" && G.surrender[nations.INDIA.id])
        || (L.INDEPENDENCE_CAMPAIGN && piece.class === "ground" &&
            (piece.service === "ind" || piece.service === "au" || piece.service === "br"))
}

function update_reinf_active() {
    if (L.unit_reinforcement.length) {
        P.reinforcement_segment.unit(L.unit_reinforcement[0])
    } else {
        G.active_stack = []
    }
}

P.reinforcement_segment = {
    _begin() {
        L.logged = 0
        check_supplied_hexes(G.active)
        L.oos = []
        if (G.wie <= 7 && G.active === AP && G.sid !== BURMA_SCENARIO) {
            change_asp(AP, 1)
        } else if (G.active === AP && G.wie >= 7) {
            log(`No Allied ASP reinforcement (WiE ${get_wie_level()}).`)
        }
        L.hq_reinforcement = []
        L.unit_reinforcement = []
        L.europe = []
        L.europe1 = []
        var reinforcement_hex = G.active === AP ? AP_REINF : JP_REINF
        var delayed_units = []
        for_each_unit((u, piece, location) => {
            var fine = piece.faction === G.active
                && (piece.reinforcement === G.turn && location === NON_PLACED_BOX
                    || location === DELAYED_BOX
                    || location === TURN_BOX + G.turn)
            if (!fine) {
                return
            }
            if (piece.reinforcement === G.turn && piece.start_reduced) {
                set_add(G.reduced, u)
            }
            if (piece.service === "au" && is_event_active(events.AUSTRALIA_SURRENDER)) {
                log(`Unit eliminated due to Australia surrender.`)
                eliminate_permanently(u)
                return
            } else if (piece.service === "ind" && G.surrender[nations.INDIA.id]) {
                log(`Unit eliminated due to India surrender.`)
                eliminate_permanently(u)
                return
            }
            if (try_delay_reinforcement(u, piece, location)) {
                delayed_units.push(u)
                return
            }
            set_location(u, reinforcement_hex)
            if (piece.class === "hq") {
                set_add(L.hq_reinforcement, u)
            }
            set_add(L.unit_reinforcement, u)
        })
        if (L.hq_reinforcement.length) {
            L.allowed_hexes = get_hq_reinforcement_hexes()
        }
        if (delayed_units.length && G.active === AP && (is_event_active(events.PANAMA_CANAL) === G.turn - 1) && G.wie < 3) {
            log(`Allied reinforcements delayed due to Panama canal attack: ${units_str(delayed_units)}.`)
        } else if (delayed_units.length && G.wie <= 2 && G.inter_service[AP]) {
            log(`US army reinforcements delayed due to ISR: ${units_str(delayed_units)}.`)
        } else if (delayed_units.length) {
            log(`Allied reinforcements delayed: ${units_str(delayed_units)}.`)
        }
        update_reinf_active()
        if (L.hq_reinforcement.length === 0 && L.unit_reinforcement.length === 0 && !L.europe.length) {
            log("No possible reinforcements.")
            end()
            return
        }
    },
    inactive: "place reinforcements",
    prompt() {
        if (L.europe.length) {
            prompt(`Reinforcements: Sent to Europe die roll for ${L.europe.length} eligible delayed units.`)
            button("roll")
            return
        }
        if (G.active_stack.length) {
            L.allowed_hexes.forEach(action_hex)
            if (L.allowed_hexes.length === 0) {
                prompt(`Reinforcements: Cannot place ${unit_get_log_str(G.active_stack[0])} anywhere.`)
                button("delay")
            } else {
                prompt(`Reinforcements: Place ${unit_get_log_str(G.active_stack[0])}.`)
            }
        } else if (L.europe1.length > 0) {
            prompt(`Reinforcements: Sent to Europe die roll for ${L.europe1.length} eligible delayed units.`)
            button("roll")
            return
        } else {
            prompt(`Reinforcements: Done.`)
        }
        var hq_in_list = false
        L.hq_reinforcement.forEach(hq => {
            if (!L.unit_reinforcement.includes(hq)) {
                return
            }
            hq_in_list = true
            if (G.active_stack.length && G.active_stack[0] !== hq) {
                action_unit(hq)
            }
        })
        if (hq_in_list) {
            return
        }
        L.unit_reinforcement.forEach(u => {
            if (G.active_stack.length && G.active_stack[0] !== u) {
                action_unit(u)
            }
        })
        if (!L.unit_reinforcement.length) {
            button("done")
        }
    },
    roll() {
        log(`Sent to Europe, ${wie_roll_result()} (WIE)${G.inter_service[AP] ? " +1 (ISR)" : ""}:`)
        if (L.europe1.length) {
            L.europe = L.europe1
        }
        L.europe.forEach(u => sent_to_europe(u))
        L.europe = []
        L.europe1 = []
        clear_undo()
    },
    unit(u) {
        G.active_stack = [u]
        if (pieces[u].class !== "hq") {
            L.allowed_hexes = get_unit_reinforcement_hexes(u)
            if (G.sid === BURMA_SCENARIO && (G.turn === 8 && u === jp_army(29) || G.turn === 9 && u === B_29_1)) {
                // 17.11.17. Turn 8 Japanese reinforcements: 29th Army (reduced) arrives
                //in Rangoon if it is Japanese controlled else it is lost.
                // 17.11.18. Turn 9 Allied reinforcements: US B29. If China has not
                // surrendered and the Allies have an eligible airbase in Northern
                // India the B29 arrives in the Air Units in China Box.
                L.allowed_hexes = L.allowed_hexes.filter(hex => hex === RANGOON && u === jp_army(29) || hex === CHINA_BOX && u === B_29_1)
            }
        } else {
            L.allowed_hexes = get_hq_reinforcement_hexes()
        }
    },
    action_hex(hex) {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} reinforcements:`)
            L.logged = 1
        }
        set_delete(L.unit_reinforcement, G.active_stack[0])
        set_location(G.active_stack[0], hex)
        set_add(L.oos, G.active_stack[0])
        if (pieces[G.active_stack[0]].class === "hq") {
            set_delete(L.allowed_hexes, hex)
            G.supply_cache[hex] |= pieces[G.active_stack[0]].supply
            G.supply_cache_id++
        }
        update_reinf_active()
    },
    delay() {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} reinforcements:`)
            L.logged = 1
        }
        if (G.sid === BURMA_SCENARIO) {
            eliminate_permanently(G.active_stack[0])
        } else {
            set_location(G.active_stack[0], DELAYED_BOX)
            log(`${unit_get_log_str(G.active_stack[0])} voluntarily delayed to next turn.`)
        }
        if (could_sent_to_europe(G.active_stack[0])) {
            set_add(L.europe1, G.active_stack[0])
        }
        set_delete(L.unit_reinforcement, G.active_stack[0])
        update_reinf_active()
    },
    done() {
        push_undo()
        end()
    }
}

P.replacement_segment = {
    _begin() {
        L.logged = false
        if (G.active === JP && L.replacement_points && L.replacement_points[NAVAl_REP]) {
            G.reinforcements[NAVAl_REP] += L.replacement_points[NAVAl_REP]
        }
        if (G.active === JP && L.replacement_points && L.replacement_points[AIR_REP]) {
            G.reinforcements[AIR_REP] += L.replacement_points[AIR_REP]
        }
        check_supplied_hexes(G.active)
        L.oos = []
        if (L.scheduled_points) {
            scenario_data().replacement_points()
        }
        L.divisions_used = 0
        L.replacable_units = []
        L.allowed_hexes = []
        L.returned = []
        for_each_unit((u, piece, location) => {
            if (piece.faction === G.active
                && !piece.notreplaceable
                && !is_reinforcement_denied(piece)
                && !set_has(G.oos, u)
                && !has_non_n_zoi(location, 1 - piece.faction)
                && (location === ELIMINATED_BOX || set_has(G.reduced, u) && (location === CHINA_BOX || location < LAST_BOARD_HEX))
                && (location !== ELIMINATED_BOX || piece.service !== "ch" || G.burma_road < 2)
            ) {
                set_add(L.replacable_units, u)
            }
        })
        trigger_event("before_replacement")
    },
    inactive: "use replacements",
    prompt() {
        if (L.skip) {
            prompt("Replacements: Are you sure you want to skip placing replacements?")
            button("confirm")
            return
        }
        var ru = L.replacable_units.filter(u => L.replacement_points[pieces[u].replacement] > 0)
        var not_used_unground = L.divisions_used <= 0 || L.replacement_points[GROUND_REP] <= 0
        if (G.active_stack.length > 0) {
            prompt(`Replacements: Place ${unit_get_log_str(G.active_stack[0])}.`)

            L.allowed_hexes.forEach(action_hex)
            if (L.allowed_hexes.length === 0) {
                V.prompt += " No valid placement hex exists."
                return
            }
            ru.forEach(u => {
                if (G.location[u] === ELIMINATED_BOX)
                    action_unit(u)
            })
            L.returned.forEach(u => {
                if (G.active_stack[0] !== u)
                    action_unit(u)
            })
            return
        }
        if (!ru.length) {
            button("done")
        } else if (not_used_unground) {
            button("skip")
        }
        if (L.divisions && L.replacable_units.some(u => pieces[u].class === "ground")) {
            action("divisions", 0)
            button("divisions_button")
        }

        if (ru.length === 0 && !L.divisions)
            prompt(`Replacements: Done.`)
        else
            prompt(`Replacements: Reinforce ${print_reinforcements()}.`)

        if (!not_used_unground)
            V.prompt += " Ground replacements should be spent."
        ru.forEach(action_unit)

    },
    divisions_button() {
        this.divisions()
    },
    divisions() {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} replacements:`)
            L.logged = 1
        }
        L.divisions -= 1
        G.china_divisions -= 1
        L.divisions_used++
        log(`>Divisions in China to ${G.china_divisions}.`)
        if (L.replacement_points[GROUND_REP]) {
            L.replacement_points[GROUND_REP]++
        } else {
            L.replacement_points[GROUND_REP] = 1
        }
    },
    action_hex(hex) {
        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} replacements:`)
            L.logged = 1
        }
        set_location(G.active_stack[0], hex)
        set_delete(L.returned, G.active_stack[0])
        G.active_stack = []
        if (L.returned.length) {
            G.active_stack = [L.returned[0]]
            L.allowed_hexes = get_unit_reinforcement_hexes(L.returned[0])
            trigger_event("before_place_replacement")
        }
    },
    unit(u) {
        if (G.location[u] === get_service_reinf_hex()) {
            G.active_stack = [u]
            L.allowed_hexes = get_unit_reinforcement_hexes(u)
            trigger_event("before_place_replacement")
            return
        }

        push_undo()
        if (!L.logged) {
            log(`${G.active ? "Allied" : "Japanese"} replacements:`)
            L.logged = 1
        }
        if (set_has(G.reduced, u)) {
            set_delete(G.reduced, u)
            set_delete(L.replacable_units, u)
            log(`>${unit_get_log_str(u)} to full strength.`)
        } else {
            set_add(G.reduced, u)
            set_add(L.oos, u)
            G.active_stack = [u]
            G.location[u] = get_service_reinf_hex()
            set_add(L.returned, u)
            if (pieces[u].b29) {
                G.b29u |= B29_REPLACED << pieces[u].b29
            }
            L.allowed_hexes = get_unit_reinforcement_hexes(u)
            trigger_event("before_place_replacement")
        }
        L.replacement_points[pieces[u].replacement] -= 1
        if (G.active === JP && (pieces[u].replacement === AIR_REP || pieces[u].replacement === NAVAl_REP)) {
            G.reinforcements[pieces[u].replacement] -= 1
        }
    },
    skip() {
        push_undo()
        L.skip = 1
    },
    confirm() {
        this.done()
    },
    done() {
        push_undo()
        end()
    }
}

/* }}} */
/* {{{ js/server/offensive.js */
function offensive_prompt(msg) {
    var ops = cards[G.offensive.active_cards[0]].ops
    if (G.offensive.type === EC)
        V.prompt = `EC: ${ops} Ops. ${msg}`
    else
        V.prompt = `OC: ${ops} Ops. ${msg}`
}

P.event_then_offensive_sequence = script(`
    eval { play_event(L.c) }
    goto offensive_sequence
`)

P.offensive_sequence = script(`
    set G.offensive.stage ATTACK_STAGE
    eval {
        trigger_event("before_activation")
    }
    call choose_hq
    call activate_units
    eval {
        trigger_event("before_movement")
    }
    call move_offensive_units
    call commit_offensive
    set G.active 1-G.offensive.attacker
    call cancel_offensive
    eval {
        trigger_event("before_reaction")
    }
    eval { /* TODO - remove me later */ }

    call special_reaction
    set G.offensive.all_bh G.offensive.battle_hexes.slice()
    call define_intelligence_condition
    if (G.offensive.intelligence != SURPRISE) {
        set G.offensive.stage REACTION_STAGE
        call choose_hq
        if (G.offensive.active_hq[G.active]) {
            call activate_units
            call move_offensive_units
        }
    }
    call attack_reaction_cards
    set G.offensive.stage BATTLE_STAGE
    call apply_attack_reaction
    call broken_organic
    if (G.offensive.active_hq[1-G.offensive.attacker] && G.active === (1-G.offensive.attacker)) {
        call commit_offensive
    }
    
    set G.active G.offensive.attacker
    call battle_sequence
    eval {
        capture_landing_hexes()
    }
    eval {
        trigger_event("before_pbm")
    }
    
    set G.offensive.stage POST_BATTLE_STAGE
    set G.active 1-G.offensive.attacker
    call apply_attack_reaction
    if (G.offensive.intelligence !== SURPRISE) {
        call move_offensive_units
        set G.offensive.active_units[1-G.offensive.attacker] []
        call commit_offensive
    }
    set G.active G.offensive.attacker
    call move_offensive_units
    set G.offensive.active_units[G.offensive.attacker] []
    call commit_offensive
    set G.active 1-G.offensive.attacker
    set G.offensive.stage EMERGENCY_STAGE
    call emergency_move
`)

P.battle_sequence = script(`
    while (G.offensive.battle_hexes.length){
      set G.active G.offensive.attacker
      call choose_battle
      call prepare_battle
      set G.offensive.battle.ground_stage 0
      call broken_aa
      if (G.offensive.intelligence === INTERCEPT) {
        call execute_attack {active: G.offensive.attacker}
        call execute_attack {active: 1 - G.offensive.attacker}
        call assign_hits
      } 
      if (G.offensive.intelligence === AMBUSH) {
        call execute_attack {active: 1 - G.offensive.attacker}
        call assign_hits
        call execute_attack {active: G.offensive.attacker}
        call assign_hits
      } 
      if (G.offensive.intelligence === SURPRISE) {
        call execute_attack {active: G.offensive.attacker}
        call assign_hits
        call execute_attack {active: 1 - G.offensive.attacker}
        call assign_hits
      }
      call apply_naval_winner
      set G.active JP
      call broken_organic
      call prepare_ground_battle
      call execute_attack {active: G.offensive.attacker}
      call execute_attack {active: 1 - G.offensive.attacker}
      call assign_hits
      call apply_ground_winner
      set G.offensive.battle {}
      log ("")
    }
`)

P.choose_hq = {
    _begin() {
        if (G.offensive.active_hq[G.active]) {
            end()
            return
        }
        L.possible_units = []
        var hq_list = []
        if (G.active === G.offensive.attacker && G.offensive.type === EC) {
            L.card = G.offensive.offensive_card
        } else if (G.active !== G.offensive.attacker && G.offensive.counter_offensive_card > 0) {
            L.card = G.offensive.counter_offensive_card
        }
        if (L.card && cards[L.card].hq) {
            hq_list = cards[L.card].hq
        }
        check_supply()
        HQ_LIST.forEach((u) => {
            var piece = pieces[u]
            if (G.location[u] > LAST_BOARD_HEX) {
                return
            }
            if (piece.faction === G.active && piece.class === "hq" &&
                (!set_has(G.oos, u) || L.card === GENERAL_ADACHI)
                && (G.active === G.offensive.attacker
                    || in_range_on_map(G.location[u], piece.cr, G.offensive.battle_hexes, G.active).length)
                && (hq_list.length <= 0 || hq_list.includes(u))
            ) {
                L.possible_units.push(u)
            }
        })
        trigger_event("before_choose_hq")
        if (L.possible_units.length === 1) {
            this.choose(L.possible_units[0])
        } else if (!L.possible_units.length) {
            log(`No available HQ.`)
        }
    },
    inactive: "choose HQ",
    prompt() {
        if (!L.possible_units.length) {
            offensive_prompt(`No possible HQ to activate.`)
            button("skip")
            return
        }
        offensive_prompt(`Choose HQ.`)
        L.possible_units.forEach(action_unit)
    },
    skip() {
        push_undo()
        end()
    },
    choose(u) {
        G.offensive.active_hq[G.active] = u
        if ((G.offensive.type === EC || pieces[u].faction !== G.offensive.attacker) && L.card > 0 && cards[L.card].logistic_alt && cards[L.card].logistic_alt[0].includes(u)) {
            G.offensive.logistic = cards[L.card].logistic_alt[1]
        }
        log(`${unit_get_log_str(u)} activated.`)
        end()
    },
    unit(u) {
        push_undo()
        this.choose(u)
    },
}

function apply_inter_service() {
    if (!G.inter_service[G.active]) {
        return
    }
    var service = null
    G.offensive.active_units[G.active].forEach(u => {
        var piece = pieces[u]
        if (piece.service === "army" || piece.service === "navy") {
            service = piece.service
        }
    })
    if (!service) {
        return
    }
    const rival_service = service === "army" ? "navy" : "army"
    L.allowed_units = L.allowed_units.filter(i => pieces[i].service !== rival_service)
}


function mark_ground_reaction_hexes(location) {
    if (get_map_data(location).island) {
        return
    }
    const queue = [location]
    const distance_map = [location, 0]
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var base_distance = map_get(distance_map, item)
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            var distance = base_distance + get_ground_move_cost(nh, item, G.active)//to correct distance processing with backward tracing
            if (distance > G.offensive.ground_move_distance
                || distance >= map_get(distance_map, nh, 100)
                || (G.supply_cache[nh] & ((JP_GROUND_UNITS | JP_HQ_UNITS | JP_AIR_UNITS) << G.offensive.attacker))
                || set_has(G.offensive.battle_hexes, nh)) {
                continue
            }
            map_set(distance_map, nh, distance)
            G.supply_cache[nh] |= HEX_TEMP_FLAG3
            if (distance < G.offensive.ground_move_distance) {
                queue.push(nh)
            }
        }
    }
}

function mark_asp_reaction_hexes(hex) {
    if (!get_map_data(hex).coastal) {
        return
    }
    const asp_capable = is_hex_asp_capable(hex)
    const naval_present = is_faction_naval_units(hex, G.offensive.attacker)
    const location = hex
    G.supply_cache[location] |= HEX_TEMP_FLAG1
    const queue = [location]
    const distance_map = [location, 0]
    const range = G.offensive.naval_move_distance
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        const distance = map_get(distance_map, item) + 1
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > range
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, 100)) {
                continue
            }
            if (distance < G.offensive.naval_move_distance) {
                queue.push(nh)
            }
            map_set(distance_map, nh, distance)
            G.supply_cache[nh] |= HEX_TEMP_FLAG1
            if (asp_capable && (!naval_present || is_faction_naval_units(nh, 1 - G.offensive.attacker))) {
                G.supply_cache[nh] |= HEX_TEMP_FLAG2
            }
        }
    }
}

function get_reaction_able_units() {
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
    G.offensive.battle_hexes.forEach(hex => {
        mark_asp_reaction_hexes(hex)
        mark_ground_reaction_hexes(hex)
    })
    const has_asp = get_asp_limit(G.active) && G.offensive.counter_offensive_card !== MATADOR
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === G.active && piece.class === "ground" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG3 && !globalThis.RTT_FUZZER) {
            set_add(L.reaction_able_units, u)
        } else if (piece.faction === G.active && piece.class === "ground" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG2 && has_asp && !piece.organic && !globalThis.RTT_FUZZER) {
            set_add(L.asp_ground_units, u)
        } else if (piece.faction === G.active && piece.class === "naval" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG1) {
            set_add(L.reaction_able_units, u)
        } else if (piece.faction === G.active && piece.class === "ground" && G.supply_cache[G.location[u]] & HEX_TEMP_FLAG2 && piece.organic && !globalThis.RTT_FUZZER) {
            set_add(L.reaction_able_units, u)
        }
    })
}

function get_activatable_units(hq, hq_supply_type) {
    var faction = pieces[hq].faction
    const result = []
    L.reaction_able_units = []
    L.asp_ground_units = []
    const reaction_movement = G.offensive.stage === REACTION_STAGE
    if (reaction_movement) {
        get_reaction_able_units()
    }
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
    mark_activation_zone(hq)
    L.cv_reaction_hex_map = []
    L.air_reaction_hex_map = []
    L.move_data = {}
    G.offensive.battle_hexes.forEach(h => mark_attack_zone(h, G.active === AP ? 2 : 3))
    var hump = is_event_active(events.HUMP)
    if (faction === AP && (G.supply_cache[KUNMING] & HEX_TEMP_FLAG3
            || hump && (G.supply_cache[JARHAT] & HEX_TEMP_FLAG3)
            || hump && (G.supply_cache[DACCA] & HEX_TEMP_FLAG3))
        || hump && (G.supply_cache[LEDO] & HEX_TEMP_FLAG3)) {
        G.supply_cache[CHINA_BOX] |= HEX_TEMP_FLAG3
    } else {
        G.supply_cache[CHINA_BOX] &= CLEAN_ATTACK_ZONE_MASK
    }
    var reaction_escort = []
    var reaction_cv = []
    for (var i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        var loc = G.location[i]
        var allowed_to_act = piece.supply & hq_supply_type
            && G.supply_cache[loc] & HEX_TEMP_FLAG3
            && piece.class !== "hq"
            && (piece.class !== "ground" || !set_has(G.offensive.battle_hexes, loc))
            && !set_has(G.offensive.active_units[G.active], i)
            && (!set_has(G.oos, i) || L.card === GENERAL_ADACHI)
        if (allowed_to_act && (!reaction_movement || is_unit_reaction_able(i) && !is_b29_bombed(piece))) {
            set_add(result, i)
            if (is_cv_unit(piece)) {
                reaction_cv.push(i)
            }
        } else if (allowed_to_act && piece.class === "naval" && is_cv_reaction_able(i)) {
            if (is_cv_unit(piece)) {
                set_add(result, i)
                reaction_cv.push(i)
            } else {
                reaction_escort.push(i)
            }
        }
    }
    if (reaction_cv.length && reaction_escort.length) {
        reaction_escort.forEach(u => set_add(result, u))
    }
    return result
}

function is_b29_bombed(piece) {
    return piece.b29 && (G.b29u & (B29_BOMBED << piece.b29)) && !is_faction_units(G.location[piece.u], JP)
}

function is_unit_reaction_able(i) {
    return set_has(L.reaction_able_units, i)
        || set_has(L.asp_ground_units, i) && (pieces[i].asp === 1 || set_has(G.reduced, i) && pieces[i].aspr === 1)
        || is_air_reaction_able(i)
}

function is_cv_reaction_able(u) {
    const piece = pieces[u]
    if (piece.class !== "naval") {
        return false
    }
    const location = G.location[u]
    const cached = map_get(L.cv_reaction_hex_map, location)
    if (cached === 1) {
        return true
    } else if (cached === 0) {
        return false
    }
    const queue = [location]
    const distance_map = [location, 0]
    const range = G.offensive.naval_move_distance
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        const distance = map_get(distance_map, item) + 1
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > range
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, 100)) {
                continue
            }
            if (distance < range) {
                queue.push(nh)
            }
            map_set(distance_map, nh, distance)
            if (G.supply_cache[nh] & HEX_TEMP_FLAG1) {
                map_set(L.cv_reaction_hex_map, location, 1)
                return true
            }
        }
    }
    map_set(L.cv_reaction_hex_map, location, 0)
    return false
}

function is_air_reaction_able(u) {
    const piece = pieces[u]
    if (piece.class !== "air" || !piece.br) {
        return false
    }
    var range = piece.parenthetical ? piece.br : piece.ebr
    const location = G.location[u]
    const cached = map_get(L.air_reaction_hex_map, location)
    if (cached && cached <= range) {
        return true
    }
    if (target_in_battle_range(range, location, G.offensive.battle_hexes)) {
        map_set(L.air_reaction_hex_map, location, range)
        return true
    }
    var selected = [location]

    var leg_limit = G.offensive.air_move_distance
    var queue = [location]
    var leg_distance = 1
    var distance_incr_i = 0
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        var nh_list = map_get(AIRFIELD_LINKS, item, [])
        var j = 1
        while (j < nh_list.length && nh_list[j] <= range) {
            var nh = nh_list[j - 1]
            if (set_has(selected, nh) || !(is_space_controlled(nh, G.active))) {
                j += 2
                continue
            }
            set_add(selected, nh)
            if (nh !== AIR_FERRY && !is_faction_units(nh, 1 - G.active) && !set_has(G.offensive.battle_hexes, nh) &&
                target_in_battle_range(range, nh, G.offensive.battle_hexes)) {
                map_set(L.air_reaction_hex_map, location, range)
                return true
            }
            if (leg_distance < leg_limit) {
                queue.push(nh)
            }
        }
        if (i >= distance_incr_i) {
            leg_distance++
            distance_incr_i = queue.length - 1
        }
    }
    map_set(L.air_reaction_hex_map, location, 0)
    return false
}

function get_kwai_modifier(hq) {
    if (hq.faction === AP) {
        return 0
    }
    if (is_space_controlled(RANGOON, JP) && is_event_active(events.KWAI_RIVER_BRIDGE)) {
        return 1
    } else if (is_space_controlled(RANGOON, AP) && !is_event_active(events.KWAI_RIVER_BRIDGE)) {
        return -1
    }
}

function log_units_activated() {
    var activated = G.offensive.active_units[G.active].length
    var limit = G.offensive.logistic + L.hq_bonus
    if (activated) {
        log(`Activated ^${activated} units|${format_units(G.offensive.active_units[G.active])}^, ${limit} limit.`)
    } else {
        log(`No units activated.`)
    }
}

function is_event_offensive(event) {
    return G.offensive.active_cards[0] === event && G.offensive.type === EC && G.active === cards[event].faction
}

P.activate_units = {
    _begin() {
        if (G.active === G.offensive.attacker && G.offensive.type === EC && cards[G.offensive.offensive_card].hq) {
            L.card = G.offensive.offensive_card
        } else if (G.active !== G.offensive.attacker && G.offensive.counter_offensive_card > 0 && cards[G.offensive.counter_offensive_card].hq) {
            L.card = G.offensive.counter_offensive_card
        }

        var hq = G.offensive.active_hq[G.active]
        if (!hq) {
            log_units_activated()
            end()
            return
        }
        var piece = pieces[hq]
        check_supply()
        L.supply = {}
        if ((piece.service === "joint" || piece.service === "us") && !check_hq_in_supply(hq, piece, US_SUPPLIED_HEX, true)) {
            L.joint_disadvantage = 1
            log(">-1 activation (US Line of Communication).")
        }
        L.supply = 0
        L.possible_units = get_activatable_units(hq, pieces[hq].supply)
        L.kwai = get_kwai_modifier(pieces[hq])
        trigger_event("before_unit_activation")
        if (!L.possible_units.length) {
            log_units_activated()
            end()
            return
        } else {
            this.update_possible_units()
        }
        L.undo = 0
    },
    inactive: "activate units",
    prompt() {
        var too_much = G.offensive.active_units[G.active].length - (G.offensive.logistic + L.hq_bonus)
        var hint = `${G.offensive.logistic} + ${L.hq_bonus}`
        if (too_much > 0) {
            hint = "Too many units selected"
        }
        if (too_much === 0 || L.allowed_units.length === 0) {
            hint = "Done"
            button("done")
        } else if (too_much <= 0) {
            button("skip")
        }
        offensive_prompt(`Activate units: ${G.offensive.active_units[G.active].length} of  ${G.offensive.logistic + L.hq_bonus} (${hint}).`)

        if (!globalThis.RTT_FUZZER || too_much < 0) {
            L.allowed_units.forEach(action_unit)
        }
        if (!globalThis.RTT_FUZZER) {
            G.offensive.active_units[G.active].forEach(u => unselect_unit(u))
        }

    },
    update_possible_units() {
        L.allowed_units = L.possible_units.filter(u => !set_has(G.offensive.active_units[G.active], u))
        L.hq_bonus = pieces[G.offensive.active_hq[G.active]].cm
        if (L.joint_disadvantage) {
            L.hq_bonus -= 1
        }
        if (L.kwai && G.offensive.active_units[G.active].some(u => KWAI_HQ_MOD.includes(get_map_data(G.location[u]).region))) {
            L.hq_bonus += L.kwai
        }
        if (G.offensive.stage === REACTION_STAGE && L.asp_ground_units) {
            var asp_used = G.offensive.active_units[G.active].some(u => set_has(L.asp_ground_units, u))
            if (asp_used) {
                L.allowed_units = L.allowed_units.filter(u => !set_has(L.asp_ground_units, u))
            }
        }
        apply_inter_service()
        trigger_event("after_unit_activation")
    },
    unit(u) {
        if (!L.undo) {
            push_undo()
            L.undo = 1
        }
        if (set_has(G.offensive.active_units[G.active], u)) {
            set_delete(G.offensive.active_units[G.active], u)
        } else {
            set_add(G.offensive.active_units[G.active], u)
        }
        this.update_possible_units()
    },
    skip() {
        this.done()
    },
    done() {
        push_undo()
        if (L.kwai && G.offensive.active_units[G.active].some(u => KWAI_HQ_MOD.includes(get_map_data(G.location[u]).region))) {
            log(`>${L.kwai > 0 ? "+" : ""}${L.kwai} activation (Bridge over the River Kwai).`)
        }
        log_units_activated()
        end()
    },
}

function could_unit_stop_here(u) {
    if (G.offensive.stage === POST_BATTLE_STAGE) {
        return false
    }
    var piece = pieces[u]
    if (piece.class === "air") {
        return true
    }
    var loc = G.location[u]
    return is_space_controlled(loc, piece.faction) && get_map_data(loc).port
}

function could_stack_stop_here() {
    if (G.offensive.stage === POST_BATTLE_STAGE) {
        return false
    }
    if (L.move_data.is_air_present) {
        return could_air_stop_here()
    }
    if (L.move_data.is_ground_present && !L.move_data.is_naval_present) {
        return true
    }
    var location = G.location[G.active_stack[0]]
    if (!L.move_data.battle_range && G.offensive.stage === REACTION_STAGE) {
        return set_has(G.offensive.battle_hexes, location)
    }
    return set_has(G.offensive.battle_hexes, location) || set_has(G.offensive.landing_hexes, location) || is_space_controlled(location, G.active) && get_map_data(location).port
}

function could_air_stop_here() {
    if (!L.move_data.is_air_present || G.active_stack.length <= 0 || G.offensive.stage === POST_BATTLE_STAGE) {
        return false
    }
    var location = G.location[G.active_stack[0]]
    return set_has(G.offensive.battle_hexes, location) || is_space_controlled(location, G.active) && get_map_data(location).airfield
}


function create_battle_hex(hex, log) {
    if (set_has(G.offensive.battle_hexes, hex)) {
        return
    }
    if (!G.offensive.battle_names.includes(hex)) {
        G.offensive.battle_names.push(hex)
    }
    set_delete(G.offensive.landing_hexes, hex)
    set_add(G.offensive.battle_hexes, hex)
}

function get_bh_str(hex) {
    return `${String.fromCharCode(65 + G.offensive.battle_names.indexOf(hex))} (${hex_get_log_str(hex)})`
}

function create_landing_hex(hex) {
    if (set_has(G.offensive.landing_hexes, hex) || set_has(G.offensive.battle_hexes, hex) || !get_map_data(hex).named) {
        return
    }
    G.offensive.battle_names.push(hex)
    set_add(G.offensive.landing_hexes, hex)
}

const ALWAYS_SHOW_BUTTONS = ["no_move", "con_eliminate"]

function get_move_buttons() {
    var result = []
    var eliminate_p = G.offensive.stage === POST_BATTLE_STAGE && L.allowed_hexes.length === 0 && G.active_stack.length === 1
    var no_move_p = could_stack_stop_here()
    if (G.offensive.stage === ATTACK_STAGE && pieces[G.active_stack[0]].parenthetical && L.move_type === ANY_MOVE) {
        result.push("extended_air")
    }
    if (G.offensive.stage === ATTACK_STAGE && (L.move_data.move_type & STRAT_MOVE) && L.move_type === ANY_MOVE) {
        result.push("strat_move")
    }
    if (G.offensive.stage === ATTACK_STAGE && (L.move_data.move_type & AMPH_MOVE) && L.move_type === ANY_MOVE) {
        result.push("amphibious")
    }
    if (G.offensive.stage === ATTACK_STAGE && L.move_data.move_type & GROUND_MOVE && L.move_type === ANY_MOVE) {
        result.push("ground_move")
    }
    if (L.move_type === GROUND_MOVE && map_get(G.offensive.paths, G.active_stack[0], [0]).length > 3) {
        result.push("stop")
    }
    if ((L.move_type === ANY_MOVE && !L.spec_move)) {
        result.push("no_move")
    }
    if (G.offensive.stage === ATTACK_STAGE && L.move_data.location && get_map_data(L.move_data.location).coastal
        && G.offensive.barges && L.move_type === ANY_MOVE
        && G.offensive.barges > 1 && array_count(G.active_stack, u => pieces[u].class === "ground") === 1) {
        result.push("barges")
    }

    if (!no_move_p && eliminate_p) {
        result.push("con_eliminate")
    }
    return result
}

function after_unit_move() {
    var curr_path = map_get(G.offensive.paths, G.active_stack[0], [0, 0, 0])
    var hex = curr_path[curr_path.length - 1]
    if (set_has(G.offensive.battle_hexes, hex) && G.offensive.stage === REACTION_STAGE) {
        var turnd = []
        G.offensive.active_units[G.offensive.attacker].forEach(u => {
            if (map_has(G.offensive.committed, u) && G.location[u] === hex) {
                map_delete(G.offensive.committed, u)
                turnd.push(u)
            }
        })
        if (turnd.length) {
            log(`>>${units_str(turnd)} turned back to battle hex ${get_bh_str(hex)}.`)
        }
    }
    if (is_faction_units(hex, 1 - G.active) && G.active === G.offensive.attacker && G.offensive.stage === ATTACK_STAGE) {
        create_battle_hex(hex)
    } else if (!is_space_controlled(hex, G.active) && curr_path[0] & AMPH_MOVE) {
        create_landing_hex(hex)
    }
    if (G.offensive.stage === POST_BATTLE_STAGE) {
        G.active_stack.forEach(u => set_delete(G.offensive.active_units[pieces[u].faction], u))
    }
}

P.move_to = script(`
      set L.active G.active_stack
      eval {
        after_unit_move()
      }
      call confirm_aa
      call choose_attack_hex {move_hexes: L.L.allowed_hexes}
      call prepare_disengagement
      eval {
        trigger_event("after_unit_move")
      }
      set L.L.allowed_hexes []
      set G.active_stack []
      `)


P.confirm_aa = {
    _begin() {
        var path = map_get(G.offensive.paths, G.active_stack[0], [0])
        if (G.offensive.stage === POST_BATTLE_STAGE
            || !(path[0] & AMPH_MOVE)
            || get_distance(path[2], path[path.length - 1]) > 5) {
            end()
            return
        }
    },
    inactive: "confirm move",
    prompt() {
        offensive_prompt(`Confirm Amphibious Assault (${L.L.L.move_data.asp_points} ASP used).`)
        button("confirm")
    },
    confirm() {
        end()
    },
}

P.move_offensive_units = {
    _begin() {
        L.logged = G.offensive.stage !== POST_BATTLE_STAGE
        L.log = []
        var clear_path = []
        map_for_each(G.offensive.paths, (u, path) => {
            if (pieces[u].faction === G.active && path[0] & GROUND_DISENGAGEMENT) {
                clear_path.push(u)
            }
        })
        clear_path.forEach(u => map_delete(G.offensive.paths, u))
        L.move_data = {}
        L.move_type = ANY_MOVE
        L.movable_units = []
        L.allowed_hexes = []
        if (G.offensive.stage === POST_BATTLE_STAGE) {
            G.offensive.organic = []
        }
        L.move_cache = []
        G.offensive.active_units[G.active].forEach(u => {
            if (!unit_on_board(u) && G.location[u] !== CHINA_BOX
                || G.offensive.stage === POST_BATTLE_STAGE && (pieces[u].class === "ground" && !set_has(G.offensive.ground_pbm, u) || map_get(G.offensive.paths, u, [0])[0] & STRAT_MOVE)
                || G.offensive.stage === REACTION_STAGE && set_has(G.offensive.battle_hexes, G.location[u]) && !pieces[u].br
                || G.offensive.stage === ATTACK_STAGE && map_has(G.offensive.paths, u)) {
                return
            }
            set_add(L.movable_units, u)
        })
        L.max_movable = L.movable_units.length
        if (L.movable_units.length <= 0) {
            end()
        }
        if (G.offensive.stage === POST_BATTLE_MOVE && G.active === G.offensive.attacker) {
            call("retreat")
        }
    },
    inactive: "move units",
    prompt() {
        if (G.active_stack.length) {
            offensive_prompt(`Move ${units_str(G.active_stack)}.`)
        } else if (G.offensive.stage === POST_BATTLE_STAGE) {
            offensive_prompt(`${units_str(L.movable_units)} must make a post battle move.`)
        } else {
            offensive_prompt(`Move ${units_str(L.movable_units)}.`)
        }

        if (G.active_stack.length === 0 && G.offensive.stage === POST_BATTLE_STAGE) {
            button("skip_pbm")
        } else if (G.active_stack.length === 0 &&
            (G.offensive.stage === ATTACK_STAGE
                || G.offensive.stage === REACTION_STAGE && !G.active_stack.length && !L.movable_units.some(u => !set_has(G.offensive.battle_hexes, G.location[u]))
            )) {
            if (L.movable_units.length) {
                button("skip")
            } else {
                button("done")
            }
        }

        if (G.active_stack.length === 0) {
            L.movable_units.forEach(action_unit)
        } else {
            var buttons = get_move_buttons()
            if (buttons.length) {
                buttons.forEach(b => button(b))
            }
            buttons.forEach(b => {
                if (ALWAYS_SHOW_BUTTONS.includes(b))
                    button(b)
            })
            if (G.offensive.stage === ATTACK_STAGE && pieces[G.active_stack[0]].class === "air") {
                action_box(TURN_BOX + G.turn + 1)
            }
            if (G.offensive.stage === ATTACK_STAGE && G.offensive.organic.length > 0 && G.active_stack.find(u => G.offensive.organic.includes(u))) {
                button("no_organic")
            }
            let loc = G.location[G.active_stack[0]]
            if (L.move_type === ANY_MOVE) {
                L.movable_units
                    .forEach(u => {
                        if (loc === G.location[u]
                            && !L.move_data.is_air_present
                            && pieces[u].class !== "air"
                            && L.move_type !== BARGES_MOVE
                            && !set_has(G.active_stack, u))
                            action_unit(u)
                    })
                G.active_stack.forEach(u => unselect_unit(u))
            }
        }
        // for (let i = 0; i < L.allowed_hexes.length; i += 2) {
        //     action_hex(L.allowed_hexes[i])
        // }
        button("move")
        if (G.active_stack.length > 0 && G.offensive.stage === POST_BATTLE_STAGE) {
            button("eliminate_pbm")
        }
        if (L.move_data.is_air_present && !set_has(G.offensive.battle_hexes, L.move_data.location)) {
            get_air_attack_hex().forEach(h => {
                action_hex(h)
            })
        }
    },
    advanced_move() {
        L.spec_move = 1
    },
    _resume() {
        if (L.movable_units.length <= 0) {
            this.done()
        }
    },
    no_organic() {
        G.offensive.organic.pop()
        G.offensive.organic.pop()
        L.move_data = get_move_data()
    },
    eliminate_pbm() {
        this.con_eliminate()
        this._resume()
    },
    con_eliminate() {
        G.active_stack.forEach(u => eliminate(u))
        G.active_stack = []
    },
    turn_box(h) {
        push_undo()
        G.active_stack.forEach(u => displace_to_turn(u, 1, true))
        G.active_stack = []
        L.allowed_hexes = []
        L.move_data = {}
        L.move_type = ANY_MOVE
        L.spec_move = 0
        if (L.movable_units.length <= 0) {
            end()
        }
    },
    extended_air() {
        set_mt(AIR_EXTENDED_MOVE)
    },
    barges() {
        set_mt(BARGES_MOVE)
    },
    strat_move() {
        set_mt(STRAT_MOVE)
    },
    amphibious() {
        set_mt(AMPH_MOVE)
    },
    ground_move() {
        set_mt(GROUND_MOVE)
    },
    unit(u) {
        var piece = pieces[u]
        if (set_has(G.active_stack, u)) {
            if (piece.organic && G.offensive.organic.includes(u) && G.offensive.stage !== POST_BATTLE_STAGE) {
                var ind = G.offensive.organic.indexOf(u)
                if (piece.class === "ground") {
                    ind -= 1
                }
                array_delete(G.offensive.organic, ind + 1)
                array_delete(G.offensive.organic, ind)
            }
            set_delete(G.active_stack, u)
            set_add(L.movable_units, u)
            if (G.active_stack.length) {
                L.move_data = get_move_data()
            } else {
                L.move_data = {}
            }
            if (G.active_stack.length === 0) {
                G.undo.pop()
            }
            return
        }
        if (G.active_stack.length === 0) {
            push_undo()
        }

        if (piece.organic) {
            var pairs = G.active_stack.filter(au => pieces[au].organic && pieces[au].class !== piece.class && !G.offensive.organic.includes(au))
            var a = -1
            var b
            if (pairs.length && piece.class === "naval") {
                a = u
                b = pairs[0]

            } else if (pairs.length) {
                b = u
                a = pairs[0]
            }
            if (a >= 0) {
                G.offensive.organic.push(a)
                G.offensive.organic.push(b)
            }
        }
        set_add(G.active_stack, u)
        var path = map_get(G.offensive.paths, u, [ANY_MOVE, 0, G.location[u]])
        if (path[0] & BARGES_MOVE) {
            L.move_type = BARGES_MOVE
        }
        map_set(G.offensive.paths, u, path)
        L.move_data = get_move_data()
        set_delete(L.movable_units, u)
    },
    stop() {
        var path = object_copy(map_get(G.offensive.paths, G.active_stack[0]))
        G.active_stack.forEach(u => map_get(G.offensive.paths, u, []).length = 3)
        move_units(G.active_stack, path)
        L.log.forEach(r => log(r))
        L.move_type = ANY_MOVE
        L.spec_move = 0
        call("move_to", {hex: path[path.length - 1]})
    },
    move(nul, curr_path) {
        if (!curr_path) {
            this.no_move()
            return
        }
        if (!L.logged) {
            L.logged = 1
            log(`${side_get_log_str(G.active)} post battle move:`)
        }
        var hex = curr_path[curr_path.length - 1]
        if (L.move_type === GROUND_MOVE) {
            var log_l = G.log.length
            var int = G.offensive.zoi_intelligence_modifier
            move_units(G.active_stack, curr_path)
            G.log.length = log_l
            if (ground_move_completed(hex, G.active)) {
                this.stop()
                if (!int && G.offensive.zoi_intelligence_modifier) {
                    log("#IIntelligence rolls -2")
                }
            }
            return
        }

        if (L.move_type === BARGES_MOVE) {
            G.offensive.barges = 1
            log(`Barges ability used.`)
        }

        if (curr_path[0] & AMPH_MOVE && G.offensive.stage === REACTION_STAGE) {
            L.move_type = AMPH_MOVE
            G.asp[R][1] += L.move_data.asp_points
            G.offensive.r_asp += L.move_data.asp_points
        } else if (curr_path[0] & AMPH_MOVE && G.offensive.stage !== POST_BATTLE_STAGE &&
            (!get_map_data(hex).port || !is_space_controlled(hex, R) || is_faction_units(hex, 1 - R) || (L.move_type === AMPH_MOVE))
            && L.move_data.asp_points) {
            L.move_type = AMPH_MOVE
            G.asp[R][1] += L.move_data.asp_points
        }
        move_units(G.active_stack, curr_path)
        if (G.offensive.organic.length && G.active_stack.some(u => G.offensive.organic.includes(u))) {
            G.active_stack.forEach(u => {
                var index = G.offensive.organic.indexOf(u)
                if (index >= 0 && pieces[u].class === "naval") {
                    log(`>>Organic tr. ${unit_get_log_str(G.offensive.organic[index])} with ${unit_get_log_str(G.offensive.organic[index + 1])}`)
                }
            })
        }
        L.move_type = ANY_MOVE
        L.spec_move = 0
        call("move_to", {hex})
    },
    action_hex(hex) {
        attack_hex(hex)
        G.active_stack = []
        L.allowed_hexes = []
        L.move_data = {}
        L.move_type = ANY_MOVE
        L.spec_move = 0
        if (L.movable_units.length <= 0) {
            end()
        }
        return
    },
    no_move() {
        call("move_to", {hex: G.location[G.active_stack[0]]})
    },
    skip_pbm() {
        this.skip()
    },
    skip() {
        push_undo()
        this.done()
    },
    done() {
        G.offensive.active_units[R]
            .forEach(u => {
                if (!map_has(G.offensive.paths, u))
                    map_set(G.offensive.paths, u, [ANY_MOVE, 0, G.location[u]])
            })
        if (G.offensive.stage === POST_BATTLE_STAGE) {
            G.offensive.active_units[R] = []
        }
        G.active_stack = []
        end()
    },
}

function ground_move_completed(hex, faction) {
    if (should_ground_move_stop(hex, faction)) {
        return true
    }
    L.move_data = get_move_data()
    compute_ground_move_hexes()
    var result = L.allowed_hexes.length === 0
    L.allowed_hexes = []
    return result
}

function set_mt(mt) {
    L.move_type = mt
    L.move_data = get_move_data()
}

function get_air_attack_hex() {
    var result = []
    if (G.offensive.stage === POST_BATTLE_STAGE || !G.active_stack.length) {
        return result
    }
    L.move_data = get_move_data()
    if (!L.move_data.battle_range) {
        G.offensive.active_units[G.active].forEach(u => {
            var piece = pieces[u]
            var bh = map_get(G.offensive.committed, u)
            if (G.location[u] === L.move_data.location && piece.br && piece.class === "naval" && bh) {
                set_add(result, bh)
            }
        })
        if (L.move_data.is_ground_present) {
            return []
        }
    } else {
        return compute_air_commit_hexes()
    }
    return result
}

P.choose_attack_hex = {
    _begin() {
        if (!G.active_stack || G.active_stack.some(u => pieces[u].class === "ground")) {
            end()
            return
        }
        var hex = G.location[G.active_stack[0]]
        var escort = G.offensive.active_units[G.active].some(u => {
            var piece = pieces[u]
            return G.location[u] === hex && piece.br && piece.class === "naval"
        })
        var battle_range = L.L.L.move_data.battle_range
        var path = map_get(G.offensive.paths, G.active_stack[0], [0, 0, 0])
        if (L.L.L.move_data.is_air_present && path[2] === path[path.length - 1] && G.offensive.stage !== REACTION_STAGE) {
            end()
            return
        }
        var moved_to_bh = set_has(G.offensive.battle_hexes, hex) && !set_has(G.offensive.battle_hexes, path[2])
        var distant_attack =
            (battle_range || escort)
            && G.active_stack.length >= 1
            && G.offensive.stage !== POST_BATTLE_STAGE
            && (G.offensive.stage === REACTION_STAGE || !is_b29_bombed(pieces[G.active_stack[0]]))
        if (!distant_attack || moved_to_bh) {
            end()
            return
        }

        L.allowed_hexes = get_air_attack_hex()
        if (G.offensive.stage === REACTION_STAGE && set_has(G.offensive.battle_hexes, path[2])) {
            this.attack_hex(path[2])
        } else if (L.allowed_hexes.length <= 0 && G.offensive.stage !== REACTION_STAGE) {
            G.active_stack = []
            end()
        }
    },
    inactive: "assign units to attack",
    prompt() {
        var could_pass = could_stack_stop_here() && G.offensive.stage === ATTACK_STAGE
        if (!L.move_data.battle_range) {
            offensive_prompt(`Assign ${units_str(G.active_stack)} to escort (defense strength only).`)
        } else {
            offensive_prompt(`Assign ${units_str(G.active_stack)} to battle.`)
            if (!could_pass && G.offensive.stage === REACTION_STAGE && L.allowed_hexes.length === 0)
                V.prompt += " (Reaction units must be assigned to battle)."
        }

        if (could_pass || globalThis.RTT_FUZZER) {
            button("skip")
        }
        for (let i = 0; i < L.allowed_hexes.length; i += 1) {
            action_hex(L.allowed_hexes[i])
        }
    },
    skip() {
        L.allowed_hexes = []
        G.active_stack = []
        end()
    },
    attack_hex(hex) {
        attack_hex(hex)
        G.active_stack = []
        end()
    },
    action_hex(hex) {
        this.attack_hex(hex)
    },
}

function attack_hex(hex) {
    if (is_faction_units(hex, 1 - G.active)) {
        create_battle_hex(hex)
    }
    var cv = []
    var non_cv = []
    G.active_stack.forEach(u => {
        if (is_cv_unit(pieces[u])) {
            set_add(cv, u)
            commit_to_attack(u, hex)
        } else {
            set_add(non_cv, u)
        }
    })
    var distant = G.active_stack.slice()
    if (non_cv.length && !cv.length) {
        non_cv.forEach(u => commit_to_attack(u, hex))
    }
    log(`>${units_str(distant)} attack ${hex_get_log_str(hex)}.`)
}

P.check_overstacking = {
    _begin() {
        var remove_flag = G.offensive.stage === EVENT_STAGE || G.offensive.stage === EMERGENCY_STAGE || G.offensive.stage === POST_BATTLE_STAGE && G.active === G.offensive.attacker
        if (!remove_flag) {
            goto("notify_overstacking")
            return
        }
        if (init_overstack_check(false, G.active)) {
            end()
            return
        }
        L.hexes = []
        L.allowed_units.forEach(u => set_add(L.hexes, G.location[u]))
        if (L.allowed_units.length) {
            log(`${side_get_log_str(G.active)} displaced overstacked units:`)//could be elliminated or displaced to turn track
        }
    },
    inactive: "check stacking",
    prompt() {
        prompt(`Remove excess units from overstacked hexes.`)
        L.allowed_units.forEach(action_unit)
        if (L.allowed_units.length === 0) {
            button("done")
        }
    },
    done() {
        push_undo()
        end()
    },
    unit(u) {
        push_undo()
        var location = G.location[u]
        if (set_has(G.oos, u)) {
            eliminate(u)
        } else {
            displace_to_turn(u, pieces[u].class === "naval" ? 1 : 2, true)
        }
        set_delete(L.allowed_units, u)
        var still_overstack = is_overstack(location, u, 0)
        if (!still_overstack && pieces[u].class === "naval") {
            L.allowed_units = L.allowed_units.filter(u => G.location[u] !== location || pieces[u].class !== "naval")
        } else if (!still_overstack && pieces[u].class === "ground") {
            L.allowed_units = L.allowed_units.filter(u => G.location[u] !== location || pieces[u].class !== "ground")
        } else if (!still_overstack && pieces[u].class === "air") {
            L.allowed_units = L.allowed_units.filter(u => G.location[u] !== location || pieces[u].class !== "air")
        } else if (still_overstack && pieces[u].class === "air") {
            var air_present = L.allowed_units.filter(u => G.location[u] === location && pieces[u].class === "air").length
            if (!air_present) {
                L.ground_units.forEach(u => {
                    if (G.location[u] === location) {
                        set_add(L.allowed_units, u)
                    }
                })
            }
        }
    }
}

P.notify_overstacking = {
    _begin() {
        init_overstack_check(true, G.active)
        L.hexes = []
        L.allowed_units.forEach(u => set_add(L.hexes, G.location[u]))
        if (!L.hexes.length) {
            end()
        }
    },
    inactive: "check stacking",
    prompt() {
        prompt(`Warning: Overstacked units in ${format_hexes(L.hexes, " and ")}.`)
        button("done")
    },
    done() {
        push_undo()
        end()
    },
}


function compute_possible_battle_hexes() {
    const unit_ranges = []
    const selected_units = []
    const selected_hexes = []
    L.possible_hexes = selected_hexes
    L.possible_units = selected_units
    const new_battle_allowed = G.offensive.type === EC || G.offensive.battle_hexes.length <= 0
    G.offensive.active_units[G.active].forEach(u => {
        if (!pieces[u].br) {
            return
        }
        const location = G.location[u]
        var piece = pieces[u]
        var path = map_get(G.offensive.paths, u)
        var range = pieces[u].ebr ? pieces[u].ebr : pieces[u].br
        if (pieces[u].parenthetical) {
            range = pieces[u].br
        }
        var committed = map_get(G.offensive.committed, u, 0)
        if (map_has(G.offensive.committed, u) && (set_has(G.offensive.battle_hexes, committed) || set_has(G.offensive.landing_hexes, committed)) ||
            path[0] & STRAT_MOVE || path[0] & AIR_EXTENDED_MOVE || is_faction_units(location, 1 - pieces[u].faction)
            || is_b29_bombed(piece)) {
            return
        }
        var saved_value = map_get(unit_ranges, location, [range])
        if (range > saved_value[0]) {
            saved_value[0] = range
        }
        saved_value.push(u)
        saved_value.push(range)
        map_set(unit_ranges, location, saved_value)
    })
    map_for_each(unit_ranges, (attacker_stack_hex, value) => for_each_hex_in_range(attacker_stack_hex, value[0], (h) => {
        if (new_battle_allowed && is_faction_units(h, 1 - G.active) && get_map_data(h).region !== "IChina"
            || set_has(G.offensive.battle_hexes, h) || set_has(G.offensive.landing_hexes, h)) {
            set_add(selected_hexes, h)
            var has_not_selected = false
            const distance = get_distance(attacker_stack_hex, h)
            for (var i = 2; i < value.length; i += 2) {
                if (value[i] >= distance) {
                    set_add(selected_units, value[i - 1])
                } else {
                    has_not_selected = true
                }
            }
            if (!has_not_selected) {
                value = [0]
            }
        }
    }))

}

function compute_air_commit_hexes() {
    var move_data = L.move_data
    var result = []
    if (is_b29_bombed(pieces[G.active_stack[0]])) {
        return result
    }
    var location = G.location[G.active_stack[0]]
    var parenthetical = pieces[G.active_stack[0]].parenthetical
    var range = parenthetical ? move_data.battle_range : move_data.extended_battle_range
    const path = map_get(G.offensive.paths, G.active_stack[0]).slice()
    if (path[0] & AIR_EXTENDED_MOVE || path[0] & STRAT_MOVE) {
        return result
    }
    for (var i = 0; i < G.active_stack.length; i++) {
        var u = G.active_stack[i]
        if ((map_get(G.offensive.paths, u)[0] & AIR_EXTENDED_MOVE)) {
            return []
        }
    }
    G.offensive.battle_hexes.forEach(h => {
        if (get_distance(h, location) <= range)
            set_add(result, h)
    })
    if (G.offensive.stage === ATTACK_STAGE) {
        G.offensive.landing_hexes.forEach(h => {
            if (get_distance(h, location) <= range)
                set_add(result, h)
        })
    }
    if (move_data.is_new_battle_allowed) {
        for (i = 0; i < G.supply_cache.length; i++) {
            if ((G.supply_cache[i] & JP_UNITS << (1 - G.active)) && get_distance(i, location) <= range
                && get_map_data(i).region !== "IChina") {
                set_add(result, i)
            }
        }
    }
    result = in_range_on_map(location, range, result, G.active)
    return result
}


function get_just_entered(loc) {
    var just_enetered = []
    map_for_each(G.offensive.paths, (u, path) => {
        var piece = pieces[u]
        var location = G.location[u]
        if (piece.faction === G.offensive.attacker && piece.class === "ground" && path[0] & GROUND_MOVE
            && location === loc) {
            set_add(just_enetered, path[path.length - 2])
        }
    })
    return just_enetered
}

function get_disengagement_units(units) {
    if (!(map_get(G.offensive.paths, units[0], [0])[0] & GROUND_MOVE) || G.offensive.stage !== ATTACK_STAGE) {
        return null
    }
    var hex = G.location[units[0]]
    var cf_sum = [0, 0]
    var dis_units = []
    var just_entered = get_just_entered(hex)
    var result = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.class === "ground" && location === hex) {
            cf_sum[piece.faction] += set_has(G.reduced, u) ? piece.rcf : piece.cf
            if (piece.faction !== G.offensive.attacker) {
                set_add(dis_units, u)
            }
            if (piece.faction !== G.offensive.attacker && get_disengagement_hexes(location, just_entered, dis_units).length) {
                set_add(result, u)
            }
        }
    })
    if (result.length > 0 && cf_sum[1 - G.offensive.attacker] > cf_sum[G.offensive.attacker]) {
        return result
    }
    return null
}

P.prepare_disengagement = {
    _begin() {
        var allowed_units = get_disengagement_units(L.L.active)
        if (!allowed_units) {
            end()
        }
    },
    inactive: "choose disengagement",
    prompt() {
        prompt(`Reaction player's ground units may disengage after this move.`)
        button("awaiting")
        button("continue")
    },
    awaiting() {
        this.prepare_state()
        goto("retro_disengagement")
    },
    continue() {
        this.prepare_state()
        end()
    },
    prepare_state() {
        push_undo()
        if (!G.offensive.disengagement) {
            G.offensive.disengagement = []
        }
        G.offensive.disengagement.push(G.undo.length - 1)
    }
}

P.retro_disengagement = {
    _begin() {
        L.next_d = -1
        this.next_disengagement()
        if (L.next_d >= G.offensive.disengagement.length) {
            end()
            G.offensive.disengagement = []
            return
        }
        G.persisted_undo = G.undo
        G.undo = []
        G.active = 1 - G.offensive.attacker
        L.move_log = []
    },
    next_disengagement() {
        L.allowed_units = []
        L.allowed_hexes = []
        var undo_stack = G.undo
        if (G.persisted_undo) {
            undo_stack = G.persisted_undo
        }
        while (++L.next_d < G.offensive.disengagement.length) {
            var allowed_units = []
            var allowed_hexes = []
            with_state_as_G(undo_stack[G.offensive.disengagement[L.next_d]], () => {
                allowed_units = get_disengagement_units(G.L.L.active)//L not updated after reset state. Should be G.L to check actual object
                if (allowed_units) {
                    allowed_hexes = compute_ground_disengagement(allowed_units[0])
                }
            })
            if (!allowed_units || !allowed_hexes.length) {
                continue
            }
            L.allowed_units = allowed_units
            L.allowed_hexes = allowed_hexes
            return
        }
    },
    inactive: "choose disengagement",
    prompt() {
        prompt(`Ground Disengagement: You may move disengaging units.`)
        if (L.conflicted || L.next_d >= G.offensive.disengagement.length) {
            button("done")
            return
        }
        L.allowed_hexes.forEach(action_hex)
        button("skip")
    },
    done() {
        if (L.conflicted) {
            var move_log = L.move_log
            this.reset_state()
            for (var i = 0; i < move_log.length - 1; i += 2) {
                var loc = G.location[move_log[i][0]]
                move_units(move_log[i], move_log[i + 1])
                remove_battle_hex_without_def(loc)
            }
            log("Offensive interrupted due to disengagement.")
        }
        G.active = G.offensive.attacker
        G.undo = []
        G.prepared_undo = G.persisted_undo
        G.persisted_undo = null
        prepare_redo()
        G.offensive.disengagement = []
        end()
        var active_stack = L.active

        if (L.P === "move_to") {
            if (!set_has(G.offensive.battle_hexes, G.location[active_stack[0]])) {
                active_stack.forEach(u => set_add(L.L.movable_units, u))
            }
            end()
            if (!set_has(G.offensive.battle_hexes, G.location[active_stack[0]])) {
                active_stack.forEach(u => set_delete(L.movable_units, u))
                G.active_stack = active_stack
                set_mt(GROUND_MOVE)
            } else {
                G.active_stack = []
            }
        }
    },
    skip() {
        push_undo()
        var units = format_details(L.allowed_units.length + " units", L.allowed_units.map(u => set_has(G.reduced, u) ? `(${unit_get_log_str(u)})` : unit_get_log_str(u)))
        log(`${units} did not disengage.`)
        this.next_disengagement()
    },
    reset_state() {
        G.persisted_undo.length = G.offensive.disengagement[L.next_d] + 1
        G.undo = G.persisted_undo
        pop_undo()
        L = G.L
        if (globalThis.RTT_FUZZER) {
            G.undo = []
        }
    },
    action_hex(hex) {
        push_undo()
        var path = map_get(L.allowed_hexes, hex)
        var moved = []
        for (var i = 2; i < path.length; i++) {
            set_add(moved, path[i])
        }
        var activated_before = []
        map_for_each(G.persisted_undo[[G.offensive.disengagement[L.next_d]]].offensive.paths, (u, v) => {
            if (pieces[u].faction === G.offensive.attacker) {
                set_add(activated_before, u)
            }
        })
        map_for_each(G.offensive.paths, (u, v) => {
            if (pieces[u].faction === G.offensive.attacker && !set_has(activated_before, u)) {
                var i = 2
                while (i < v.length) {
                    if (set_has(moved, v[i])) {
                        L.conflicted = 1
                    }
                    i++
                }
            }
        })
        L.move_log.push(L.allowed_units, path)
        var loc = G.location[L.allowed_units[0]]
        move_units(L.allowed_units, path)
        remove_battle_hex_without_def(loc)
        if (!L.conflicted) {
            this.next_disengagement()
        }
    },
    on_view() {
        if (R !== G.offensive.attacker && L.next_d < G.offensive.disengagement.length) {
            return with_state_as_G(G.persisted_undo[[G.offensive.disengagement[L.next_d]]], () => {
                create_view()
                var view = V
                if (L.move_log.length) {
                    view.location = object_copy(view.location)
                    map_for_each(L.move_log, (units, path) => {
                        units.forEach(u => view.location[u] = path[path.length - 1])
                    })
                }
                if (L.allowed_units) {
                    view.active_stack = L.allowed_units
                }

            })
        }
        return create_view()
    }
}

function remove_battle_hex_without_def(loc) {
    var defender = 1 - G.offensive.attacker
    var non_ground = JP_UNITS - JP_GROUND_UNITS
    if (set_has(G.offensive.battle_hexes, loc) && !(G.supply_cache[loc] & (non_ground << defender)) && !get_garrison(loc).length) {
        set_delete(G.offensive.battle_hexes, loc)
        map_filter(G.offensive.committed, (u, h) => h !== loc)
    }
    if (!(G.supply_cache[loc] & (non_ground << defender))) {
        capture_hex(loc, G.offensive.attacker)
    }
}

function get_disengagement_hexes(hex, just_entered, dis_units) {
    var result = []
    if (dis_units.find(u => pieces[u].garrison)) {
        return result
    }
    var nh_array = get_near_hexes(hex)
    for (var i = 0; i < nh_array.length; i++) {
        var nh = nh_array[i]
        var distance = get_ground_move_cost(hex, nh, G.active)
        if (nh > 0 && !set_has(just_entered, nh) && !is_faction_units(nh, G.offensive.attacker) && distance < 10 && !ground_move_denied(nh, dis_units) && !armor_unit_restricted(hex, nh, dis_units)) {
            set_add(result, nh)
        }
    }
    return result
}

function compute_ground_disengagement(unit) {
    let location = G.location[unit]
    var allowed_hexes = []
    var just_entered = get_just_entered(location)
    var dis_units = []
    for_each_unit_on_map((u, piece, loc) => {
        if (piece.class === "ground" && loc === location && piece.faction !== G.offensive.attacker) {
            set_add(dis_units, u)
        }
    })
    let nh_list = get_disengagement_hexes(location, just_entered, dis_units)
    for (let j = 0; j < nh_list.length; j++) {
        let nh = nh_list[j]
        if (nh <= 0) {
            continue
        }
        if (is_faction_units(nh, G.offensive.attacker) || set_has(just_entered, nh)) {
            continue
        }
        map_set(allowed_hexes, nh, [GROUND_DISENGAGEMENT | GROUND_MOVE, 0, location, nh])
    }
    return allowed_hexes
}


function commit_to_attack(unit, hex) {
    map_set(G.offensive.committed, unit, hex)
}

function check_amph_mod() {
    var faction = 1 - G.active
    G.offensive.battle_hexes.forEach(h => {
        if (G.supply_cache[h] & ((JP_GROUND_UNITS | JP_HQ_UNITS) << faction)) {
            set_add(G.offensive.amp_mod, h)
        }
    })
    G.offensive.landing_hexes.forEach(h => {
        if (G.supply_cache[h] & ((JP_GROUND_UNITS | JP_HQ_UNITS) << faction)) {
            set_add(G.offensive.amp_mod, h)
        }
    })
}

P.declare_battle_hexes = {
    _begin() {
        if (G.offensive.stage !== ATTACK_STAGE) {
            end()
            return
        }
        check_units()
        check_amph_mod()
        if (G.offensive.battle_hexes.length) {
            log(`Battles declared:`)
            G.offensive.battle_names
                .forEach(h => {
                    if (set_has(G.offensive.battle_hexes, h))
                        log(`>${String.fromCharCode(65 + G.offensive.battle_names.indexOf(h))} in ${hex_get_log_str(h)}.`)
                })
        }
        compute_possible_battle_hexes()
        if (L.possible_units.length <= 0 && G.offensive.battle_hexes.length <= 0) {
            log("No battle hexes declared.")
            end()
        } else if (L.possible_units.length <= 0) {
            end()
        }
    },
    inactive: "assign units to battle",
    prompt() {
        if (G.active_stack.length === 0) {
            offensive_prompt(`Assign ${units_str(L.possible_units)} to battle.`)
            L.possible_units.forEach(action_unit)
            button("skip")
        } else {
            offensive_prompt(`Select battle hex for P${G.active_stack[0]}.`)
            L.actual_hexes.forEach(action_hex)
        }
    },
    action_hex(hex) {
        push_undo()
        L.actual_hexes = []
        commit_to_attack(G.active_stack[0], hex)
        if (!set_has(G.offensive.battle_hexes, hex) && is_faction_units(hex, 1 - G.active)) {
            if (!set_has(G.offensive.battle_hexes, hex)) {
                log(`>${String.fromCharCode(65 + G.offensive.battle_hexes.length + 1)} in ${hex_get_log_str(hex)}.`)
            }
            create_battle_hex(hex)
            if (G.offensive.type === OC) {
                L.possible_hexes = G.offensive.battle_hexes.slice()
                L.possible_units = L.possible_units.filter(u =>
                    target_in_battle_range(pieces[u].parenthetical ? pieces[u].br : pieces[u].ebr, G.location[u], L.possible_hexes))
            }
        }
        log(`>${unit_get_log_str(G.active_stack[0])} assigned to ${hex_get_log_str(hex)}.`)
        G.active_stack = []
        if (L.possible_units.length <= 0) {
            end()
        }
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.possible_units, u)
        const location = G.location[G.active_stack[0]]
        var piece = pieces[G.active_stack[0]]
        var range = piece.parenthetical ? piece.br : piece.ebr
        L.actual_hexes = in_range_on_map(location, range, L.possible_hexes, G.active)
    },
    skip() {
        push_undo()
        if (G.offensive.battle_hexes.length <= 0) {
            log("No battle hexes declared.")
        }
        end()
    },
}

P.assign_escort = {
    _begin() {
        if (G.offensive.stage === POST_BATTLE_STAGE) {
            end()
            return
        }
        L.possible_units = []
        var cv_hexes = []
        G.offensive.active_units[G.active].forEach(u => {
            var piece = pieces[u]
            if (is_cv_unit(piece) && map_get(G.offensive.committed, u)) {
                set_add(cv_hexes, G.location[u])
            }
        })
        G.offensive.active_units[G.active].forEach(u => {
            var piece = pieces[u]
            var location = G.location[u]
            if (piece.class === "naval" && !piece.br && set_has(cv_hexes, location) && !map_has(G.offensive.committed, u)
                && !set_has(G.offensive.battle_hexes, location) && !set_has(G.offensive.landing_hexes, location)) {
                set_add(L.possible_units, u)
            }
        })
        if (L.possible_units.length <= 0) {
            end()
            return
        }
    },
    inactive: "assign escorts",
    prompt() {
        if (G.active_stack.length === 0) {
            offensive_prompt(`Assign escort ${units_str(L.possible_units)}.`)
            L.possible_units.forEach(action_unit)
        } else {
            offensive_prompt(`Assign escort P${G.active_stack[0]} to a battle.`)
            L.possible_units.forEach(u => {
                if (G.location[u] === G.location[G.active_stack[0]])
                    action_unit(u)
            })
            L.possible_hexes.forEach(action_hex)
        }
    },
    action_hex(hex) {
        G.active_stack.forEach(u => {
            commit_to_attack(u, hex)
        })
        log(`>${units_str(G.active_stack)} attack ${hex_get_log_str(hex)}.`)
        G.active_stack = []
        L.possible_hexes = []
        if (L.possible_units.length === 0) {
            end()
        }
    },
    unit(unit) {
        if (G.active_stack.length === 0) {
            push_undo()
            L.possible_hexes = []
            G.offensive.active_units[G.active].forEach(u => {
                var piece = pieces[u]
                var commited = map_get(G.offensive.committed, u)
                if (is_cv_unit(piece) && commited && G.location[unit] === G.location[u]) {
                    set_add(L.possible_hexes, commited)
                }
            })
        }
        G.active_stack.push(unit)
        set_delete(L.possible_units, unit)
    },
}

P.commit_offensive = script(`
    eval {
        if (get_hand(AP).includes(SKIP_BOMBING)) {
            cache_skip_bombing()
        }
    }
    if ( G.offensive.stage === ATTACK_STAGE && G.offensive.disengagement && G.offensive.disengagement.length ){
        call disengagement_confirm
    }
    call check_overstacking
    call declare_battle_hexes
    call assign_escort
    set L.verify_error trigger_event("before_commit_offensive")
    call commit_offensive_confirm
    `)

P.disengagement_confirm = {
    inactive: "choose disengagement",
    prompt() {
        prompt(`Reaction player's ground units may disengage after this move.`)
        button("awaiting")
    },
    awaiting() {
        goto("retro_disengagement")
    },
}

P.commit_offensive_confirm = {
    _begin() {
        if (G.async && (G.undo.length === 0 || G.undo.some(s => s.active !== G.active))) {
            this.confirm()
        }
    },
    inactive() {
        if (G.offensive.stage === ATTACK_STAGE) {
            return "confirm offensive"
        } else if (G.offensive.stage === REACTION_STAGE) {
            return "confirm reaction"
        } else if (G.offensive.stage === POST_BATTLE_MOVE) {
            return "confirm post battle move"
        } else {
            return "confirm action"
        }
    },
    prompt() {
        if (G.offensive.stage === REACTION_STAGE)
            offensive_prompt("Confirm reaction.")
        else if (G.offensive.stage === POST_BATTLE_STAGE)
            offensive_prompt("Confirm post battle move.")
        else
            offensive_prompt("Confirm offensive.")
        if (L.L.verify_error && !globalThis.RTT_FUZZER)
            V.prompt += " " + L.L.verify_error
        else
            button("confirm")
    },
    confirm() {
        end()
        resolve_into_turn_draw(JP)
        resolve_into_turn_draw(AP)
    },
}

P.end_action = {
    _begin() {
        G.active = G.offensive.attacker
    },
    inactive: "end action",
    prompt() {
        if (G.offensive.cancelled && G.offensive.cancelled.card) {
            prompt(`Offensives Segment: Cancelled by ${card_get_log_str(G.offensive.cancelled.card)}.`)
        } else {
            prompt(`Offensives Segment: Action done.`)
        }
        button("end_action")
    },
    end_action() {
        end()
    },
    done() {
        end()
    },
}

function roll_intelligence_dice() {
    const card = cards[G.offensive.active_cards[0]]
    const card_value = (G.offensive.type === EC && card.ec) ? card.ec : card.oc
    var modifier = 0
    if (G.offensive.zoi_intelligence_modifier) {
        modifier -= 2
    }
    var event_modifier = trigger_event("before_intelligence_roll")
    if (event_modifier) {
        modifier += event_modifier
    }
    let result = random(10)
    const success = result !== 9 && result + modifier <= card_value
    if (result === 9) {
        log(`${dice_get_log_str(result, 0, 1 - G.offensive.attacker)} (FAILED).`)
    } else {
        log(`${dice_get_log_str(result, modifier, 1 - G.offensive.attacker)} <= ${Math.min(card_value, 8)} (${success ? "SUCCESS" : "FAILED"}).`)
    }
    clear_undo()
    return success
}

P.special_reaction = {
    _begin() {
        G.active = 1 - G.offensive.attacker
        const hq_list = []
        for_each_unit_on_map((u, piece) => {
            if (piece.faction === G.active && piece.class === "hq") {
                hq_list.push(G.location[u], piece.cr)
            }
        })
        if (G.offensive.landing_hexes.some(h => get_map_data(h).named && is_space_controlled(h, G.active))) {
            check_supply()
        } else {
            end()
            return
        }
        L.possible_hexes = G.offensive.landing_hexes.filter(h => {
            if (!get_map_data(h).named || !has_zoi(h, G.active || !is_space_controlled(h, G.active))) {
                return false
            }
            for (var i = 1; i < hq_list.length; i += 2) {
                if ((G.active === AP && G.sid === SOUTH_PACIFIC_SCENARIO && get_map_data(h).region === "Hebrides")//hack for cpac in south pacific map
                    || in_range_on_map(hq_list[i - 1], hq_list[i], [h], G.active).length
                ) {
                    return true
                }
            }
            return false
        })
        if (L.possible_hexes.length <= 0) {
            end()
            return
        }
        if (G.async) {
            L.possible_hexes.slice().forEach(h => this.action_hex(h))
        }
    },
    inactive: "roll to special reaction",
    prompt() {
        offensive_prompt(`Special Reaction: You may attempt to create additional battle hexes in ${hexes_str(L.possible_hexes)}.`)
        button("skip")
        L.possible_hexes.forEach(action_hex)
    },
    skip() {
        push_undo()
        if (L.possible_hexes.length) {
            if (!G.offensive.react_log) {
                log("#GOffensive reaction")
                G.offensive.react_log = 1
            }
            log(`Special reaction roll skipped: ${hexes_str(L.possible_hexes)}`)
        }
        end()
    },
    action_hex(hex) {
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        log(`Special reaction in ${hex_get_log_str(hex)}:`)
        const success = roll_intelligence_dice()
        set_delete(L.possible_hexes, hex)
        if (success) {
            create_battle_hex(hex)
        }
        clear_undo()
        if (L.possible_hexes.length <= 0) {
            end()
        }
    },
}

P.cancel_offensive = {
    _begin() {
        if (G.offensive.offensive_card === CARRIER_RAID && G.offensive.type === EC) {
            end()
            return
        }
        L.cancel = 0
        for_each_card((c, card) => {
            if (card.type === CANCEL && card.could_play()) {
                L.cancel++
            }
        })
        if (!L.cancel || get_hand(G.active).length === 0) {
            end()
            return
        }
    },
    inactive: "react",
    prompt() {
        offensive_prompt(`You may cancel the offensive.`)
        if (L.reactions_card > 0) {
            offensive_prompt(`You played C${L.reactions_card} to cancel the offensive.`)
            button("done")
            return
        }
        var card_n = 0
        get_hand(G.active).forEach(c => {
            if (cards[c].type === CANCEL && cards[c].can_play()) {
                action_card(c)
                card_n++
            }
        })
        if (card_n === 0) {
            offensive_prompt(`You don't have any cards that can cancel the offensive.`)
        }
        button("skip")
    },
    skip() {
        push_undo()
        end()
    },
    card(c) {
        push_undo()
        log("#GOffensive cancelled")
        if (G.active === AP) {
            end()
            play_event(c)
            return
        }
        L.reactions_card = c
        G.offensive.active_cards.push(c)
        remove_card(c)
    },
    done() {
        var offensive_card = G.offensive.offensive_card
        var reaction_card = L.reactions_card
        var offensive = G.offensive
        var rollback = G.offensive.weather_rollback
        delete offensive.weather_rollback
        restore_state(rollback)
        discard_card(offensive_card)
        remove_card(reaction_card)
        clear_undo()
        G.offensive.offensive_card = reaction_card
        G.offensive.cancelled = {}
        G.offensive.cancelled.card = reaction_card
        G.offensive.cancelled.active_units = offensive.active_units
        G.active = JP
        log(`${card_get_log_str(offensive_card)} discarded.`)
        goto("play_default_event", {c: reaction_card})
    }
}

P.define_intelligence_condition = {
    _begin() {
        var no_reaction = G.offensive.battle_hexes.length <= 0 || G.offensive.offensive_card === CARRIER_RAID && G.offensive.type === EC
        if (no_reaction && G.async) {
            end()
            return
        }
        L.rolled = false
        L.card = false
        G.offensive.logistic = cards[G.offensive.offensive_card].ops
        if (!G.async) {
            return
        }
        var cancel = 0
        for_each_card((c, card) => {
            if ((card.type === INTELLIGENCE || card.type === COUNTER_OFFENSIVE) && card.could_play()) {
                cancel++
            }
        })
        if (!cancel || get_hand(G.active).length === 0) {
            return (G.offensive.type === EC && cards[G.offensive.offensive_card].intelligence) ? (this.skip()) : (this.roll())
        }
    },
    inactive: "react",
    prompt() {
        var msg = `You may attempt to change the offensive's intelligence condition.`
        var prepared_cards = []
        get_hand(G.active).forEach(c => {
            var card = cards[c]
            if ((card.type === INTELLIGENCE || card.type === COUNTER_OFFENSIVE && G.offensive.counter_offensive_card <= 0)
                && card.can_play())
                prepared_cards.push(c)
        })
        if (!G.offensive.battle_hexes.length) {
            offensive_prompt(`Review ${(G.offensive.attacker === AP ? "Allied" : "Japanese")} offensive. No change of intelligence condition possible.`)
            button("done")
            return
        }
        if (G.offensive.type === EC && cards[G.offensive.offensive_card].intelligence && !L.card && !L.rolled) {
            button("skip")
            if (prepared_cards.length === 0) {
                msg = `You have no reaction cards to change the offensive's intelligence condition.`
            }
        } else if ((G.offensive.type === OC || !cards[G.offensive.offensive_card].intelligence)
            && G.offensive.intelligence === SURPRISE && !L.rolled) {
            button("roll")
        }
        offensive_prompt(msg)
        if (G.offensive.offensive_card === CARRIER_RAID && G.offensive.type === EC) {
            return
        }
        var played_cards = array_count(G.offensive.active_cards, (c => cards[c].faction === G.active))
        if (!L.rolled && played_cards < 3) {
            prepared_cards.forEach(action_card)
        } else if (played_cards < 3 && get_hand(R).includes(JN_25_SPECIAL)) {
            action_card(JN_25_SPECIAL)
        }
        if (L.rolled || L.card) {
            button("done")
        }
    },
    done() {
        push_undo()
        end()
    },
    skip() {
        push_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        if (cards[G.offensive.offensive_card].intelligence)
            log("Intelligence condition stayed at surprise.")
        if (L.cancel) {
            L.cancel = false
        } else {
            end()
        }
    },
    card(c) {
        push_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        L.card = true
        if (cards[c].type === COUNTER_OFFENSIVE) {
            play_counter_offensive(c)
        } else {
            play_reaction(c)
        }
    },
    roll() {
        clear_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        log('Change intelligence condition:')
        var success = roll_intelligence_dice()
        if (success) {
            G.offensive.intelligence = INTERCEPT
            log(`#IIntelligence to ${get_named_intelligence(G.offensive.intelligence)}`)
        }
        L.rolled = 1
        if (success || !get_hand(G.active).includes(JN_25_SPECIAL)) {
            end()
        }
    }
}

P.attack_reaction_cards = {
    _begin() {
        L.logged = 0
        var react = 0
        for_each_card((c, card) => {
            if (card.type === REACTION && card.could_play()) {
                react++
            }
        })
        if (get_hand(G.active).length === 0 || !react || G.offensive.intelligence !== SURPRISE && !get_hand(G.active).find(c => cards[c].type === REACTION && cards[c].can_play())) {
            end()
            return
        }
    },
    inactive: "react",
    prompt() {
        var played_cards = array_count(G.offensive.active_cards, (c => cards[c].faction === G.active))
        var playable_cards = get_hand(G.active).filter(c => cards[c].type === REACTION && cards[c].can_play())
        if (playable_cards.length) {
            offensive_prompt(`You may play reaction cards (${played_cards}/3 per offensive).`)
        } else {
            offensive_prompt(`You have no playable reaction cards.`)
        }
        if (played_cards < 3) {
            playable_cards.forEach(action_card)
        }
        button("done")
    },
    done() {
        push_undo()
        end()
    },
    card(c) {
        push_undo()
        if (!G.offensive.react_log) {
            log("#GOffensive reaction")
            G.offensive.react_log = 1
        }
        if (!L.logged) {
            L.logged = 1
        }
        play_event(c)
    }
}

P.apply_attack_reaction = {
    _begin() {
        if (G.offensive.all_bh.length === 0 && G.offensive.stage !== BATTLE_STAGE) {
            end()
            return
        }
        var stage = G.offensive.stage === POST_BATTLE_STAGE ? AFTER_COMBAT : BEFORE_COMBAT
        L.allowed_cards = []
        G.offensive.active_cards
            .forEach(c => {
                if ((G.offensive.type === EC || c !== G.offensive.offensive_card)
                    && cards[c].faction === G.active
                    && (cards[c].stage === stage || G.offensive.all_bh.length === 0 && G.offensive.stage === BATTLE_STAGE && cards[c].stage))
                    set_add(L.allowed_cards, c)
            })
        if (L.allowed_cards.length <= 0) {
            end()
            return
        }
        this._resume()
    },
    _resume() {
        if (G.async) {
            while (L.allowed_cards.length) {
                this.card(L.allowed_cards[0])
                if (L.P !== "apply_attack_reaction") {
                    return
                }
            }
        }
        if (!L.allowed_cards.length) {
            this.done()
            return
        }
        G.active = 1 - G.offensive.attacker
    },
    inactive: "apply reaction cards",
    prompt() {
        offensive_prompt(`Apply reaction cards.`)
        L.allowed_cards.forEach(action_card)
        if (L.allowed_cards.length <= 0) {
            button("done")
        }
    },
    done() {
        end()
    },
    card(c) {
        push_undo()
        set_delete(L.allowed_cards, c)
        if (cards[c].before_battles) {
            cards[c].before_battles()
        }
        if (cards[c].after_battles) {
            cards[c].after_battles()
        }
    }
}

function sum_combat_factor(units, battle_hex = G.offensive.battle.battle_hex) {
    return units.map(u => {
        var piece = pieces[u]
        if (!unit_on_board(u) || !piece.br && battle_hex !== G.location[u]) {
            return 0
        }
        var cf = set_has(G.reduced, u) ? piece.rcf : piece.cf
        if (piece.class === "air" && get_distance(battle_hex, G.location[u]) > piece.br) {
            cf = Math.ceil(cf / 2)
        }
        return cf
    }).reduce((a, b) => a + b, 0)
}

function naval_battle_table(roll) {
    if (roll < 3) {
        return 1 / 4
    } else if (roll < 6) {
        return 1 / 2
    } else {
        return 1
    }
}

function ground_battle_table(roll) {
    if (roll < 3) {
        return 1 / 2
    } else if (roll < 7) {
        return 1
    } else if (roll < 9) {
        return 3 / 2
    } else {
        return 2
    }
}

function get_reduced_status(u, faction) {
    var on_process = map_get(G.offensive.battle.damaged[faction], u, 0)
    if (on_process === 0) {
        return set_has(G.reduced, u) + 0
    }
    return on_process
}

function fill_hit_able_units(faction) {
    var battle = G.offensive.battle
    var enemy_faction = 1 - faction
    L.pool = []
    var total_lf = 0
    var ground_bomb = !battle.ground_stage && battle.air_naval[enemy_faction].length === 0
    var units = ((battle.ground_stage || battle.air_naval[enemy_faction].length === 0)
        ? battle.ground[enemy_faction] : battle.air_naval[enemy_faction])
    units.forEach(u => {
        if (unit_on_board(u) && get_reduced_status(u, faction) <= 2) {
            var piece = pieces[u]
            map_set(L.pool, u, piece.lf)
        }
    })
    trigger_event("before_apply_hits", faction)
    if (ground_bomb && L.pool.length === 2 && get_reduced_status(L.pool[0], faction) > 0) {
        battle.hit_able_units[faction] = []
        return
    }
    var result = []
    var reduced = []
    var has_full_size = 0
    var critical = battle.critical[faction]
    var lower_lf_unit = [100]
    var hit_limit = battle.hits[faction]
    var distant_hits = battle.distant_hits[faction] - battle.distant_hits_list[faction].length > 0
    for (var i = 0; i < L.pool.length; i += 2) {
        var unit = L.pool[i]
        var piece = pieces[unit]
        var base_lf = L.pool[i + 1]
        var loss_factor = battle.ground_stage && set_has(battle.amph_ground, unit) ? Math.ceil(base_lf / 2) : base_lf
        var reduced_status = get_reduced_status(unit, faction)
        var could_be_damaged = (!piece.br || distant_hits || set_has(battle.distant_hits_list[faction], unit)
            || G.location[unit] === battle.battle_hex)
        if (!piece.garrison) {
            total_lf += loss_factor
        }
        if (reduced_status === 0) {
            total_lf += loss_factor
            has_full_size = 1
        }
        if (!could_be_damaged) {
            continue
        }
        if (loss_factor <= hit_limit && (critical || reduced_status === 0)) {
            map_set(result, unit, loss_factor)
        } else if (loss_factor <= hit_limit) {
            map_set(reduced, unit, loss_factor)
        } else if (critical && lower_lf_unit[0] === loss_factor) {
            lower_lf_unit.push(unit)
        } else if (critical && lower_lf_unit[0] > loss_factor) {
            lower_lf_unit = [loss_factor, unit]
        }
    }
    if (!result.length && reduced.length && !has_full_size) {
        result = reduced
    }
    if (ground_bomb && hit_limit >= total_lf) {
        battle.ground_dispersed = 1
    } else if (result.length <= 0 && critical && lower_lf_unit[0] >= 0 && !battle.damaged[faction].length) {
        for (var i = 1; i < lower_lf_unit.length; i++) {
            map_set(result, lower_lf_unit[i], hit_limit)
        }
        if (faction === G.offensive.attacker) {
            battle.at_crit_only = 1
        }
    }
    if (get_map_data(battle.battle_hex).city > CITY) {
        var garrisons = []
        map_for_each(result, u => {
            if (pieces[u].garrison) {
                garrisons.push(u)
            }
        })
        if (result.length > garrisons.length * 2) {
            garrisons.forEach(u => map_delete(result, u))
        }
    }

    battle.hit_able_units[faction] = result
    battle.total_lf[faction] = total_lf
}


function get_ground_roll_modifiers(faction) {
    var battle = G.offensive.battle
    var result = 0
    var manila_special = G.turn === 1 && (battle.battle_hex === MANILA || battle.battle_hex === SINGAPORE)
    if (faction === G.offensive.attacker && !manila_special) {
        var air = [false, false]
        var naval = [false, false]
        battle.air_naval[faction].concat(battle.air_naval[1 - faction]).forEach(u => {
            if (!unit_on_board(u)) {
                return
            }
            if (pieces[u].class === "naval" && G.location[u] === battle.battle_hex) {
                naval[pieces[u].faction] = true
            }
            if (pieces[u].br) {
                air[pieces[u].faction] = true
            }
        })
        if (air[faction] && !air[1 - faction]) {
            result += 2
            log(`>>+2 Attacker Air support.`)
        }
        if (naval[faction] && !naval[1 - faction]) {
            result += 2
            log(`>>+2 Attacker Naval support.`)
        }
    }
    if (faction === G.offensive.attacker) {
        var terrain = get_map_data(battle.battle_hex).terrain
        if (terrain === JUNGLE) {
            result -= 1
            log(`>>-1 Jungle.`)
        } else if (terrain === MIXED) {
            result -= 2
            log(`>>-2 Mixed terrain.`)
        }
        if (terrain === MOUNTAIN) {
            result -= 3
            log(`>>-3 Mountains.`)
        }
    }
    if (faction !== G.offensive.attacker && set_has(G.offensive.amp_mod, battle.battle_hex) && array_count(battle.amph_ground, u => unit_on_board(u) && set_has(battle.ground[G.offensive.attacker], u))) {
        result += 3
        log(`>>+3 Amphibious assault.`)
    }
    if (faction === AP && G.location[ARMOR_BRIGADE] === battle.battle_hex) {
        result += 1
        log(`>>+1 Armor brigade.`)
    }
    if (faction === JP && is_event_active(events.NEW_OPERATION_PLAN) && get_map_data(battle.battle_hex).island) {
        result += 1
        log(`>>+1 Defensive doctrine.`)
    }
    return result
}

function get_naval_roll_modifiers(faction) {
    var battle = G.offensive.battle
    var result = 0
    if (faction === AP && G.offensive.intelligence === AMBUSH) {
        result += 4
        log(`>>+4 Ambush.`)
    }
    if (faction === G.offensive.attacker && G.offensive.intelligence === SURPRISE) {
        result += 3
        log(`>>+3 Surprise attack.`)
    }
    var ap_air_superiority = faction === AP && battle.air_naval[AP].find(
        u => unit_on_board(u) && pieces[u].br && is_us_unit(pieces[u])
    )
    if (ap_air_superiority && G.turn >= 8) {
        result += 3
        log(`>>+3 Allied air superiority (1944-1945).`)
    } else if (ap_air_superiority && G.turn >= 5) {
        result += 1
        log(`>>+1 Allied air superiority (1943).`)
    }
    return result
}

function is_col_tsuji_applied(faction) {
    if (!(faction === JP && G.offensive.offensive_card === COL_TSUJI && G.offensive.type === EC
        && G.offensive.battle.ground_stage)) {
        return false
    }
    var map_data = get_map_data(G.offensive.battle.battle_hex)
    return map_data.terrain === JUNGLE || map_data.terrain === MIXED || map_data.region === "Malaya"
}

function prepare_attack(faction) {
    var battle = G.offensive.battle
    var pool = (battle.ground_stage ? battle.ground : battle.air_naval)[faction].filter(u => unit_on_board(u))
    battle.strength[faction] = sum_combat_factor(pool)
    battle.distant_hits[faction] = array_count(pool, u => unit_on_board(u) && pieces[u].br)
}

function get_battle_modifiers(faction) {
    var battle = G.offensive.battle
    battle.roll_modifiers = 0
    if (battle.ground_stage && is_col_tsuji_applied(faction)) {
        battle.roll_modifiers = 4
        log(`>>+4 Col. Tsuji.`)
    } else if (battle.ground_stage) {
        battle.roll_modifiers = get_ground_roll_modifiers(faction)
    } else {
        battle.roll_modifiers = get_naval_roll_modifiers(faction)
    }
    trigger_event("before_battle_roll", faction)
}

P.execute_attack = function () {
    var faction = L.active
    var enemy_faction = 1 - faction
    var battle = G.offensive.battle
    prepare_attack(faction)
    if (battle.strength[faction] <= 0 || (battle.ground[enemy_faction].length + battle.air_naval[enemy_faction].length) === 0
        || battle.ground_stage && battle.ground[enemy_faction].length === 0) {
        end()
        return
    }
    log(`>${side_get_log_str(faction)} fired (${battle.strength[faction]}).`)
    battle.roll[faction] = random(10)
    clear_undo()
    get_battle_modifiers(faction)
    let roll = battle.roll[faction]
    var modififed_roll = roll + battle.roll_modifiers
    var table = battle.ground_stage ? ground_battle_table : naval_battle_table
    battle.hits[faction] = Math.ceil(battle.strength[faction] * (table(modififed_roll)))
    if ((roll === 9 || battle.roll_modifiers + roll >= 9 && G.offensive.active_cards.includes(ROCHEFORT)) && !battle.ground_stage) {
        battle.critical[faction] = true
    }
    log(`${dice_get_log_str(roll, battle.roll_modifiers, faction)} (${table(modififed_roll)}) x ${battle.strength[faction]} = ${battle.hits[faction]}${battle.critical[faction] ? " (critical!)" : ""}.`)
    fill_hit_able_units(faction)
    end()
}

P.choose_battle = {
    _begin() {
        G.offensive.battle = {}
        G.active = G.offensive.attacker
        if (G.async) {
            this.select_first()
        }
    },
    select_first() {
        for (var i = 0; i < G.offensive.battle_names.length; i++) {
            if (set_has(G.offensive.battle_hexes, G.offensive.battle_names[i])) {
                this.action_hex(G.offensive.battle_names[i])
                return
            }
        }
    },
    inactive: "choose battle hex",
    prompt() {
        prompt(`Choose next battle to resolve: ${hexes_str(G.offensive.battle_hexes)}.`)
        G.offensive.battle_hexes.forEach(b => {
            action_hex(b)
        })
    },
    action_hex(hex) {
        set_delete(G.offensive.battle_hexes, hex)
        log(`%${G.offensive.attacker === JP ? "J" : "A"}Battle ${String.fromCharCode(65 + G.offensive.battle_names.indexOf(hex))} -- ${hex_get_log_str(hex)}`)
        G.offensive.battle = {
            battle_hex: hex,
        }
        end()
    },
}

P.assign_hits = script(`
      if (G.offensive.battle.ground_dispersed) {
        call ground_bombardment
      }
      if (G.offensive.battle.at_crit_only && G.offensive.battle.hit_able_units[G.offensive.attacker].length > 2) {
        call assign_crit
      }
      call apply_hits
      if (G.offensive.battle.jp_cv_damaged){
        call jp_cv_reassign
      }
      `)

function battle_prompt(msg) {
    if (G.offensive.battle.ground_stage)
        V.prompt = "Ground combat in H" + G.offensive.battle.battle_hex + ": " + msg
    else
        V.prompt = "Air-naval combat in H" + G.offensive.battle.battle_hex + ": " + msg
}

P.apply_hits = {
    _begin() {
        var battle = G.offensive.battle
        if (battle.hit_able_units[0].length && !battle.hit_able_units[1].length) {
            G.active = 0
        } else if (battle.hit_able_units[1].length && !battle.hit_able_units[0].length) {
            G.active = 1
        } else if (battle.hit_able_units[0].length && battle.hit_able_units[1].length) {
            G.active = [0, 1]
        } else {
            end()
            return
        }
        L.dmg_list = [[], []]
        L.done = [!battle.hit_able_units[0].length, !battle.hit_able_units[1].length]
        if (G.async) {
            this.try_to_assign(JP)
            this.try_to_assign(AP)
        }
    },
    try_to_assign(faction) {
        if (!G.offensive.battle.hit_able_units[faction].length) {
            return
        }
        R = faction
        var hits = G.offensive.battle.hits[R]
        var battle = G.offensive.battle

        function prepare_hit_data(faction) {
            var battle = G.offensive.battle
            var total_hits = 0
            var unit_list = []
            var full_sized = false
            map_for_each(battle.hit_able_units[faction], (u, hits) => {
                total_hits += hits
                set_add(unit_list, u)
                if (!set_has(G.reduced, u)) {
                    full_sized = true
                }
            })
            var could_flip_all = battle.hits[R] >= total_hits && (!battle.critical[faction] || !full_sized) &&
                array_count(unit_list, u => G.location[u] !== G.offensive.battle.battle_hex && pieces[u].br) <= battle.distant_hits[faction]
            return {total_hits, unit_list, could_flip_all, full_sized}
        }

        var hit_data = prepare_hit_data(R)
        var could_eliminate_all = hits >= G.offensive.battle.total_lf[R] &&
            array_count(G.offensive.battle.air_naval[1 - R], u => G.location[u] !== G.offensive.battle.battle_hex && pieces[u].br) <= battle.distant_hits[R]
        while (battle.hit_able_units[R].length && (could_eliminate_all)) {
            this.unit(battle.hit_able_units[R][0])
        }
        while (battle.hit_able_units[R].length && hit_data.could_flip_all && (!hit_data.full_sized || !set_has(G.reduced, battle.hit_able_units[R][0]))
        && set_has(hit_data.unit_list, battle.hit_able_units[R][0])) {
            var u = battle.hit_able_units[R][0]
            this.unit(u)
            set_delete(hit_data.unit_list, u)
        }
        if (hit_data.could_flip_all && hit_data.full_sized) {
            hit_data = prepare_hit_data(R)
            while (battle.hit_able_units[R].length && hit_data.could_flip_all && set_has(hit_data.unit_list, battle.hit_able_units[R][0])) {
                this.unit(battle.hit_able_units[R][0])
            }
        }
        while (battle.hit_able_units[R].length && battle.hit_able_units[R].length === 2) {
            this.unit(battle.hit_able_units[R][0])
        }
        if (!battle.hit_able_units[R].length) {
            this.done()
        }
    },
    inactive: "apply hits",
    prompt() {
        battle_prompt(`Assign ${Math.max(G.offensive.battle.hits[R], 0)} hits.`)
        map_for_each(G.offensive.battle.hit_able_units[R], action_unit)
        button("undo", L.dmg_list[R].length)
        if (!G.offensive.battle.hit_able_units[R].length) {
            button("done")
        }
    },
    undo() {
        var battle = G.offensive.battle
        var lf = L.dmg_list[R].pop()
        var unit = L.dmg_list[R].pop()
        var status = map_get(G.offensive.battle.damaged[R], unit, -1)
        if (status >= 4) {
            map_set(G.offensive.battle.damaged[R], unit, 2)
        } else {
            map_delete(G.offensive.battle.damaged[R], unit)
            set_delete(battle.distant_hits_list[R], unit)
        }
        battle.hits[R] += lf
        fill_hit_able_units(R)
    },
    unit(unit) {
        var piece = pieces[unit]
        var battle = G.offensive.battle
        var status = map_get(battle.damaged[R], unit, -1)
        if (status < 0) {
            status = set_has(G.reduced, unit) ? 1 : 0
        }
        status += 2
        map_set(battle.damaged[R], unit, status)
        var lf = map_get(G.offensive.battle.hit_able_units[R], unit)
        battle.hits[R] -= lf
        L.dmg_list[R].push(unit)
        L.dmg_list[R].push(lf)
        if (G.location[unit] !== battle.battle_hex && piece.br) {
            set_add(battle.distant_hits_list[R], unit)
        }
        fill_hit_able_units(R)
    },
    done() {
        L.done[R] = true
        if (!L.done[1 - R]) {
            G.active = 1 - R
        } else {
            apply_loss()
            end()
        }
    }
}

P.jp_cv_reassign = {
    _begin() {
        L.logged = 0
        L.allowed_hexes = []
        G.offensive.battle.jp_cv_damaged = 0
        L.to_repair = []
        map_for_each(G.offensive.battle.damaged[1 - JP], (u, d) => {
            if (is_cv_unit(pieces[u])) {
                map_set(L.to_repair, u, d)
            }
        })
        L.to_damage = G.offensive.battle.air_naval[JP].filter(u => is_cv_unit(pieces[u]) && unit_on_board(u))
        if (L.to_repair.length === 0 || L.to_damage.length === 0 || G.offensive.battle.critical[AP] ||
            L.to_damage.length === 1 && L.to_repair.length === 2 && L.to_repair[0] === L.to_damage[0]) {
            end()
            return
        } else {
            G.active = JP
        }
    },
    inactive: "use range advantage",
    prompt() {
        prompt(`Range Advantage: You may transfer one carrier step.`)
        L.to_damage.forEach(u => {
            if (L.to_repair.length > 2 || !map_has(L.to_repair, u))
                action_unit(u)
        })
        if (!L.to_damage.length) {
            for (var i = 0; i < L.to_repair.length; i += 2) {
                action_unit(L.to_repair[i])
            }
            if (L.to_repair.length === 0) {
                button("done")
            }
        } else {
            button("skip")
        }
    },
    unit(u) {
        push_undo()
        if (!L.logged) {
            L.logged = 1
            log("Japanese naval aircraft range advantage:")
        }
        if (set_has(L.to_damage, u)) {
            damage_unit(u)
            map_delete(L.to_repair, u)
            L.to_damage = []
            return
        }
        L.to_repair = []
        if (unit_on_board(u)) {
            set_delete(G.reduced, u)
            log(`>${unit_get_log_str(u)} to full strength.`)
        } else {
            var location = G.offensive.battle.battle_hex
            var path = map_get(G.offensive.paths, u)
            if (path) {
                location = path[path.length - 1]
            }
            set_location(u, location)
            set_add(G.reduced, u)
            G.active_stack = []
        }
    },
    done() {
        push_undo()
        end()
    },
    skip() {
        push_undo()
        end()
    },
}

function get_ground_bomb_units() {
    var no_gar = L.allowed_units.filter(u => !pieces[u].garrison)
    if (no_gar.length) {
        return no_gar
    } else {
        return L.allowed_units
    }
}

P.ground_bombardment = {
    _begin() {
        G.active = (1 - G.offensive.attacker)
        var battle = G.offensive.battle
        battle.hit_able_units = [[], []]
        var faction = battle.air_naval[G.offensive.attacker].length ? (1 - G.offensive.attacker) : G.offensive.attacker
        L.allowed_units = battle.ground[faction].filter(u => unit_on_board(u))
        L.garrison_present = array_count(L.allowed_units, u => pieces[u].garrison)
        if (L.allowed_units.length === 1 || array_count(L.allowed_units, u => pieces[u].garrison)) {
            G.active = G.offensive.attacker
        }
        if (L.allowed_units.length === 1 && set_has(G.reduced, L.allowed_units[0])) {
            end()
            return
        }
        while (G.async && (L.garrison_present || L.allowed_units.length === 1) && get_ground_bomb_units().length > 0) {
            var unit = get_ground_bomb_units()[0]
            this.unit(unit)
        }
        if (!L.allowed_units.length) {
            this.done()
        }
    },
    inactive: "assign hits (the Reaction player chooses which reduced unit will be the last ground step)",
    prompt() {
        get_ground_bomb_units().forEach(action_unit)
        prompt(`Apply air and naval hits to ground units. The last ground step cannot be eliminated.`)
        if (!L.allowed_units.length) {
            button("done")
        }
    },
    unit(unit) {
        push_undo()
        damage_unit(unit)
        if (!unit_on_board(unit)) {
            set_delete(L.allowed_units, unit)
            L.garrison_present = array_count(L.allowed_units, u => pieces[u].garrison)
        }
        if (L.allowed_units.length === 1 && set_has(G.reduced, L.allowed_units[0])) {
            L.allowed_units = []
        }
    },
    done() {
        push_undo()
        end()
    }
}

P.assign_crit = {
    _begin() {
        G.active = (1 - G.offensive.attacker)
    },
    inactive: "choose unit reduced by critical hit (in case of ties, Reaction players choice)",
    prompt() {
        var list = G.offensive.battle.hit_able_units[G.offensive.attacker]
        prompt(`Apply critical hit.`)
        map_for_each(list, action_unit)
        if (list.length === 0) {
            button("done")
        }
    },
    unit(unit) {
        push_undo()
        log(`${side_get_log_str(G.active)} assigned critical hit:`)
        damage_unit(unit)
        G.offensive.battle.hit_able_units[G.offensive.attacker] = []
    },
    done() {
        push_undo()
        end()
    }
}

function apply_loss() {
    var battle = G.offensive.battle
    var dmg_map = []
    map_for_each(L.dmg_list[0], (u, l) => map_set(dmg_map, u, l))
    map_for_each(L.dmg_list[1], (u, l) => map_set(dmg_map, u, l))
    var d = []
    if (L.dmg_list[0].length) {
        d = battle.damaged[0]
    }
    if (L.dmg_list[1].length) {
        d = d.concat(battle.damaged[1])
    }
    if (d.length) {
        log(`Losses:`)
    }
    for (var i = 1; i < d.length; i += 2) {
        var unit = d[i - 1]
        var step = (d[i] === 4) ? 2 : 1
        if (d[i] > 2) {
            eliminate(unit, true)
        } else {
            reduce_unit(unit, true)
        }
        var dmg = map_get(dmg_map, unit, 0)
        log(`>${unit_get_log_str(unit)} ${d[i] > 2 ? "eliminated" : "reduced"} (${step}${dmg ? " x " + dmg : " step"}).`)
        var piece = pieces[unit]
        if (piece.faction === JP && is_cv_unit(piece)) {
            battle.jp_cv_damaged = 1
        }
    }
    check_us_casualties()
    if (battle.damaged[0].length && battle.damaged[1].length) {
        clear_undo()
    }
}

P.apply_naval_winner = function () {
    var battle = G.offensive.battle
    var battle_takes_place = battle.air_naval[JP].length && (battle.air_naval[AP].length || battle.ground[AP].length)
        || battle.air_naval[AP].length && (battle.air_naval[JP].length || battle.ground[JP].length)
    if (!battle_takes_place) {
        end()
        return
    }
    var attacker_units = battle.air_naval[G.offensive.attacker].filter(u => unit_on_board(u))
    var defender_units = battle.air_naval[1 - G.offensive.attacker].filter(u => unit_on_board(u))
    G.offensive.battle = object_copy(battle)
    var l = G.log
    G.log = []
    prepare_attack(AP)
    get_battle_modifiers(AP)
    prepare_attack(JP)
    get_battle_modifiers(JP)
    var attacker_power = G.offensive.battle.strength[G.offensive.attacker]
    var defender_power = G.offensive.battle.strength[1 - G.offensive.attacker]
    G.offensive.battle = battle
    G.log = l
    var air_cover = attacker_units.find(u => pieces[u].br) || !defender_units.find(u => pieces[u].br)
    var attacker_win = attacker_power > defender_power && air_cover || defender_power === 0
    if (battle.amph_ground.length) {
        log(`${attacker_win ? "Attacker" : "Defender"} won battle (${attacker_power} - ${defender_power}) ${!air_cover ? "no attacker CV or air" : ""}.`)
    }
    if (!attacker_win) {
        var units = []
        battle.amph_ground.forEach(u => {
            if (set_has(battle.ground[G.offensive.attacker], u)) {
                set_delete(battle.ground[G.offensive.attacker], u)
                set_add(units, u)
            }
            set_add(G.offensive.ground_pbm, u)
        })
        if (units.length) {
            log(`${units_str(units)} could not participate in ground combat.`)
        }
    }
    end()
}

P.broken_aa = {
    _begin() {
        var battle = G.offensive.battle
        L.allowed_units = battle.amph_ground.filter(u => unit_on_board(u))
        var attacker_navy = []
        var defender_navy = []
        for_each_unit_on_map((u, piece, location) => {
            if (location !== battle.battle_hex || piece.class !== "naval") {
                return
            }
            if (piece.faction === G.offensive.attacker) {
                set_add(attacker_navy, u)
            } else {
                set_add(defender_navy, u)
            }
        })
        if (defender_navy.length <= 0 || attacker_navy.length > 0 || L.allowed_units.length === 0) {
            end()
            return
        }
        L.allowed_units.forEach(u => {
            set_delete(battle.ground[G.offensive.attacker], u)
            set_add(G.offensive.ground_pbm, u)
        })
        log(">Amphibious assault failed due to lack of naval escort.")
        if (G.async) {
            L.allowed_units.slice().forEach(u => this.unit(u))
            this.done()
        }
    },
    inactive: "amphibiously assaulting units are turned back",
    prompt() {
        L.allowed_units.forEach(action_unit)
        prompt(`Amphibiously assaulting units turned back: Apply step losses.`)
        if (!L.allowed_units.length) {
            button("done")
        }
    },
    unit(unit) {
        damage_unit(unit)
        set_delete(L.allowed_units, unit)
    },
    done() {
        push_undo()
        end()
    }
}

P.broken_organic = {
    _begin() {
        L.allowed_units = []
        for (var i = 0; i < G.offensive.organic.length; i += 2) {
            var nav = G.offensive.organic[i]
            var gr = G.offensive.organic[i + 1]
            if (!unit_on_board(nav)) {
                set_add(L.allowed_units, gr)
            }
        }
        if (L.allowed_units.length === 0 || G.offensive.attacker === AP) {
            end()
            return
        }
        log(`Losses due to lost organic transport unit:`)
    },
    inactive: "organic transport units eliminated",
    prompt() {
        L.allowed_units.forEach(action_unit)
        prompt(`Organic naval transport eliminated: `)
        if (!L.allowed_units.length) {
            V.prompt += "Done."
            button("done")
        } else {
            V.prompt += `Eliminate transported ${units_str(L.allowed_units)}.`
        }
    },
    unit(unit) {
        push_undo()
        eliminate(unit)
        set_delete(L.allowed_units, unit)
    },
    done() {
        push_undo()
        end()
    }
}

function get_hits_count(d) {
    var result = 0
    for (var i = 0; i < d.length; i += 2) {
        if (d[i + 1] >= 4) {
            result += 2
        } else {
            result++
        }
    }
    return result
}

P.apply_ground_winner = function () {
    var battle = G.offensive.battle
    battle.amph_ground.forEach(u => map_get(G.offensive.paths, u, [0])[0] -= AMPH_MOVE)
    if (battle.ground[G.offensive.attacker].length === 0) {
        reset_garrison()
        end()
        return
    }
    var attacker_win = get_hits_count(battle.damaged[G.offensive.attacker]) > get_hits_count(battle.damaged[1 - G.offensive.attacker]) ||
        !battle.ground[1 - G.offensive.attacker].find(unit_on_board)
    if (!battle.ground[G.offensive.attacker].find(unit_on_board)) {
        attacker_win = 0
    }
    log(`${attacker_win ? "Attacker" : "Defender"} won ground battle.`)
    battle.winner = (attacker_win == G.offensive.attacker) + 0
    if (attacker_win) {
        capture_hex(battle.battle_hex, G.offensive.attacker)
    }
    if (get_map_data(G.offensive.battle.battle_hex).city > CITY) {
        reset_garrison()
    }
    battle.ground[attacker_win ? (1 - G.offensive.attacker) : G.offensive.attacker].forEach(u => {
        if (!unit_on_board(u)) {
            return

        }
        if (set_has(G.offensive.battle.amph_ground, u)) {
            set_add(G.offensive.ground_pbm, u)
        } else {
            set_add(G.offensive.retreat, u)
        }
    })
    end()
}

function check_us_casualties() {
    var battle = G.offensive.battle
    if (G.offensive.attacker === JP || !battle.ground_stage) {
        return
    }
    var survived_attacker_ground = battle.ground[AP].find(u => G.location[u] <= LAST_BOARD_HEX)
    var div_corp_size_unit = !survived_attacker_ground && battle.ground[AP].find(u => {
        var piece = pieces[u]
        return piece.faction === AP && piece.class === "ground" && (piece.service === "army" || piece.service === "navy") && piece.size > 1 && !piece.notreplaceable
    })
    if (!survived_attacker_ground && div_corp_size_unit) {
        if (G.sid === SOUTH_PACIFIC_SCENARIO && is_event_active(events.US_CASUALTIES) && Array.isArray(G.events[events.US_CASUALTIES.id])) {
            G.events[events.US_CASUALTIES.id].push(G.turn)
            change_political_will(events.US_CASUALTIES.pw, events.US_CASUALTIES.cause)
        } else {
            track_event(events.US_CASUALTIES)
        }
    }
}

function prepare_battle() {
    var hex = G.offensive.battle.battle_hex
    G.offensive.battle = {
        battle_hex: hex,
        ground_stage: false,
        air_naval: [[], []],
        ground: [[], []],
        amph_ground: [],
        strength: [0, 0],
        hits: [0, 0],
        roll: [-1, -1],
        hit_able_units: [[], []],
        distant_hits: [0, 0],
        distant_hits_list: [[], []],
        critical: [false, false],
        damaged: [[], []],
        total_lf: [],
    }
    var battle = G.offensive.battle
    var attacker = G.offensive.attacker
    for_each_unit_on_map((u, piece) => {
        var location = G.location[u]
        if (location === hex && (piece.class === "air" || piece.class === "naval")) {
            set_add(battle.air_naval[piece.faction], u)
        } else if (location === hex && piece.class === "ground") {
            set_add(battle.ground[piece.faction], u)
            if (attacker === piece.faction && map_get(G.offensive.paths, u, [0, 0, 0])[0] & AMPH_MOVE) {
                set_add(battle.amph_ground, u)
            }
        }
    })
    map_for_each(G.offensive.committed, (u, h) => {
        const piece = pieces[u]
        if (unit_on_board(u) && h === hex) {
            set_add(battle.air_naval[piece.faction], u)
        } else {
            set_delete(battle.air_naval[piece.faction], u)
            set_delete(battle.ground[piece.faction], u)
        }
    })
    get_garrison(hex).forEach(u => {
        G.location[u] = hex
        set_add(G.reduced, u)
        set_add(battle.ground[JP], u)
    })
    log(`Attacker: ${log_in_battle_units(attacker)}.`)
    log(`Defender: ${log_in_battle_units(1 - attacker)}.`)
    if (battle.air_naval[JP].length && (battle.air_naval[AP].length || battle.ground[AP].length)
        || battle.air_naval[AP].length && (battle.air_naval[JP].length || battle.ground[JP].length)) {
        log(`Air-naval combat:`)
    }
}

function log_in_battle_units(faction) {
    var att = [...G.offensive.battle.air_naval[faction], ...G.offensive.battle.ground[faction]]
    if (!att.length) {
        return "no units"
    }
    return format_details(att.length + " units", att.map(u => set_has(G.reduced, u) ? `(${unit_get_log_str(u)})` : unit_get_log_str(u)))
}

function get_garrison(hex) {
    if (is_space_controlled(hex, JP) && get_map_data(hex).city === JAPANESE_CITY && !set_has(G.garr_elim, hex)) {
        return [JP_GARRISON_JP]
    } else if (is_space_controlled(hex, JP) && get_map_data(hex).city === CHINESE_CITY) {
        var count = get_garrison_count()
        var result = []
        for (var i = 0; i < count; i++) {
            set_add(result, JP_GARRISON_CN[i])
        }
        return result
    }
    return []
}

P.prepare_battle = function () {
    prepare_battle()
    end()
}

function prepare_ground_battle() {
    var battle = G.offensive.battle
    G.offensive.battle = {
        battle_hex: battle.battle_hex,
        ground_stage: true,
        air_naval: battle.air_naval,
        ground: battle.ground,
        amph_ground: battle.amph_ground,
        strength: [0, 0],
        hits: [0, 0],
        roll: [-1, -1],
        hit_able_units: [[], []],
        distant_hits: [0, 0],
        distant_hits_list: [[], []],
        critical: [false, false],
        damaged: [[], []],
        winner: 1 - G.offensive.attacker,
        total_lf: [0, 0],
    }
    battle = G.offensive.battle
    if (battle.ground[G.offensive.attacker].find(u => unit_on_board(u)) && battle.ground[1 - G.offensive.attacker].find(u => unit_on_board(u))) {
        log(`Ground combat:`)
    }

}

P.prepare_ground_battle = function () {
    prepare_ground_battle()
    end()
}

function reset_garrison() {
    set_delete(G.reduced, JP_GARRISON_JP)
    G.location[JP_GARRISON_JP] = NON_PLACED_BOX
    JP_GARRISON_CN.forEach(u => {
        set_delete(G.reduced, u)
        G.location[u] = NON_PLACED_BOX
    })
}

P.retreat = {
    _begin() {
        G.active = G.offensive.attacker
        L.unit_to_retreat = G.offensive.retreat.slice()
        L.hex_to_retreat = []
        if (!L.unit_to_retreat.length) {
            end()
            return
        }
    },
    inactive: "perform retreats",
    prompt() {
        if (G.active_stack.length) {
            offensive_prompt(`Retreat: Move P${G.active_stack[0]}.`)
            L.hex_to_retreat.forEach(action_hex)
            if (!L.hex_to_retreat.length) {
                button("eliminate")
            }
        } else if (L.unit_to_retreat.length) {
            offensive_prompt(`Retreat: Move ${units_str(L.unit_to_retreat)}.`)
            L.unit_to_retreat.forEach(action_unit)
        } else {
            offensive_prompt(`Retreat: Done.`)
            button("done")
        }
    },
    eliminate() {
        push_undo()
        log(`No retreat possible.`)
        eliminate(G.active_stack[0])
        G.active_stack = []
    },
    action_hex(hex) {
        if (ground_move_denied(hex) || armor_unit_restricted(G.location[G.active_stack[0]], hex)) {
            log(`${pieces[G.active_stack[0]]} retreat to restricted area.`)
            eliminate(G.active_stack[0])
        } else {
            set_location(G.active_stack[0], hex, true)
            log(`${unit_get_log_str(G.active_stack[0])} retreat to ${hex_get_log_str(hex)}.`)
            capture_hex(hex, pieces[G.active_stack[0]].faction)
            if (set_has(G.offensive.battle_hexes, hex)) {
                map_set(G.offensive.committed, G.active_stack[0], G.offensive.battle.battle_hex)
            }
        }
        G.active_stack = []
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.unit_to_retreat, u)
        select_retreat_hex()
    },
    done() {
        push_undo()
        end()
    }
}

function select_retreat_hex() {
    check_units()
    L.hex_to_retreat = []
    var u = G.active_stack[0]
    var location = G.location[u]
    if (pieces[u].faction === G.offensive.attacker) {
        var path = map_get(G.offensive.paths, u)
        L.hex_to_retreat = [path[path.length - 2]]
        if (is_faction_units(L.hex_to_retreat, 1 - G.offensive.attacker) || armor_unit_restricted(location, L.hex_to_retreat, G.active_stack)) {
            L.hex_to_retreat = []
        }
        return
    }
    var just_entered = []
    map_for_each(G.offensive.paths, (au, path) => {
        var piece = pieces[au]
        if (piece.faction === G.offensive.attacker && piece.class === "ground" && G.location[au] === location
            && path[0] & GROUND_MOVE) {
            set_add(just_entered, path[path.length - 2])
        }
    })
    var able = []
    var nh = get_near_hexes(location)
    for (var i = 0; i < nh.length; i++) {
        var h = nh[i]
        if (h < 0 || h > LAST_BOARD_HEX || set_has(just_entered, h) || is_overstack(h, G.active_stack[0])
            || is_faction_units(h, G.offensive.attacker) || get_ground_move_cost(location, h, JP) >= 100
            || ground_move_denied(h) || armor_unit_restricted(location, h)) {
            continue
        } else {
            set_add(able, h)
        }
    }
    L.hex_to_retreat = able.filter(h => MAP_DATA[h].named && is_space_controlled(h, 1 - G.offensive.attacker))
    if (L.hex_to_retreat.length === 0) {
        L.hex_to_retreat = able
    }
}

function get_emergency_retreat_hexes(unit) {
    var piece = pieces[unit]
    var range = piece.class === "air" ? piece.ebr : 10
    var result = []
    for_each_hex_in_range(G.location[unit], range, h => {
        if (is_space_controlled(h, piece.faction) && (get_map_data(h).port && piece.class === "naval"
            || get_map_data(h).airfield && piece.class === "air" && h !== AIR_FERRY)) {
            set_add(result, h)
        }
    })
    result = in_range_on_map(G.location[unit], range, result, piece.faction)
    return result
}

P.emergency_move = {
    _begin() {
        var hq_disp = 0
        L.hex_to_retreat = []
        L.unit_to_retreat = L.unit_to_retreat ? L.unit_to_retreat : []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction !== G.active
                || is_space_controlled(location, G.active) && (piece.class === "air" && get_map_data(location).airfield || get_map_data(location).port)
                || piece.class === "ground") {
                return
            }
            if (piece.class === "hq") {
                this.do_log()
                eliminate(u)
                hq_disp++
            } else {
                set_add(L.unit_to_retreat, u)
            }
        })
        if (G.sid === SOUTH_PACIFIC_SCENARIO && check_sudden_death()) {
            return
        }

        if (!L.unit_to_retreat.length) {
            goto("check_overstacking")
        } else {
            L.logged = 0
        }
    },
    inactive: "execute emergency move",
    prompt() {
        if (G.active_stack.length) {
            var u = G.active_stack[0]
            if (pieces[u].class === "air")
                prompt(`Emergency Air Move: Move P${u} to a friendly airfield.`)
            else
                prompt(`Emergency Naval Move: Move P${u} to a friendly port.`)
            L.hex_to_retreat.forEach(action_hex)
            if (!L.hex_to_retreat.length) {
                button("eliminate")
            } else if (set_has(L.hex_to_retreat, G.location[G.active_stack[0]])) {
                button("no_move")
            }
        } else if (L.unit_to_retreat.length) {
            prompt(`Emergency Movement: ${units_str(L.unit_to_retreat)} must make an emergency move.`)
            L.unit_to_retreat.forEach(action_unit)
            if (!L.unit_to_retreat.find(u => !is_space_controlled(G.location[u], pieces[u].faction))) {
                button("done")
            }
        } else {
            prompt(`Emergency Movement: Done.`)
            button("done")
        }
    },
    do_log() {
        if (!L.logged) {
            log("Emergency move:")
            L.logged = 1
        }
    },
    eliminate() {
        push_undo()
        this.do_log()
        eliminate(G.active_stack[0])
        G.active_stack = []
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.unit_to_retreat, u)
        L.hex_to_retreat = get_emergency_retreat_hexes(u)
    },
    action_hex(hex) {
        push_undo()
        this.do_log()
        set_location(G.active_stack[0], hex)
        G.active_stack = []
    },
    no_move() {
        push_undo()
        G.active_stack = []
    },
    done() {
        push_undo()
        goto("check_overstacking")
    }
}

function capture_landing_hexes() {
    var cap = []
    G.offensive.active_units[G.offensive.attacker].forEach(u => {
        var piece = pieces[u]
        var location = G.location[u]
        if (location < LAST_BOARD_HEX &&
            piece.class === "ground" && !set_has(G.offensive.all_bh, location) && is_controllable_hex(location) &&
            !is_space_controlled(location, G.offensive.attacker)) {
            set_add(cap, location)
        }
    })
    if (cap.length) {
        log(`Uncontested landings captured: ${format_details(cap.length + " hexes", format_hexes(cap))}.`)
        cap.forEach(h => capture_hex(h, G.offensive.attacker, true))
    }
    map_for_each(G.offensive.paths, (u, path) => {
        if (!set_has(G.offensive.all_bh, G.location[u]) && path[0] & AMPH_MOVE) {
            path[0] -= AMPH_MOVE
        }
    })
    G.offensive.landing_hexes = []
}

/* }}} */
/* {{{ js/server/surrender.js */
function china_surrender() {
    change_political_will(-nations.CHINA.pw, "China surrenders")
    var units = [ap_army("5_cn"), ap_army("6_cn"), ap_army("66_cn")]
    units.forEach(u => {
        eliminate_permanently(u)
    })
    for_each_unit((u, piece, location) => {
        if (location === CHINA_BOX) {
            displace_to_turn(u, 1, false)
        }
    })
    if (!events.ALLIED_NATIONS_SURRENDERS.nations.some(n => !G.surrender[n])) {
        check_event(events.ALLIED_NATIONS_SURRENDERS)
    }
    G.surrender[nations.CHINA.id] = G.turn
}

P.india_surrender = {
    _begin() {
        if (G.events[events.INDIA_STATUS.id] !== 4 || G.surrender[nations.INDIA.id]) {
            end()//stable or already executed
            return
        }
        G.active = AP
        L.hex_to_retreat = []
        L.unit_to_retreat = []
        for_each_unit((u, piece, location) => {
            var in_india = unit_on_board(u) && nations.INDIA.regions.includes(get_map_data(location).region)
            if ((piece.service === "ind" && location <= LAST_BOARD_HEX || in_india) && piece.class !== "hq") {
                set_add(L.unit_to_retreat, u)
            } else if (piece.service === "ind") {
                eliminate_permanently(u)
            }
        })
        G.surrender[nations.INDIA.id] = G.turn
        if (!L.unit_to_retreat.length) {
            this.update_control()
        }
        if (G.sid === BURMA_SCENARIO) {
            var vp = get_victory()
            log("Scoring:")
            vp.text.forEach(t => log(">" + t))
            log(`#GTotal VP: ${vp.vp}`)
            finish(JP, "Japanese Victory - India Surrender.")
            return
        }
        check_supplied_hexes(AP)
    },
    inactive: "execute India surrender sequence",
    prompt() {
        if (G.active_stack.length) {
            var text = `Emergency move P${G.active_stack[0]}`
            L.hex_to_retreat.forEach(action_hex)

            var piece = pieces[G.active_stack[0]]
            if (piece.service === "army" || piece.service === "navy" || piece.service === "us") {
                button("no_move")
            } else if (!L.hex_to_retreat.length) {
                text = `Eliminate P${G.active_stack[0]}`
                button("eliminate")
            }
            prompt(`India Surrender: ${text}.`)
        } else if (L.unit_to_retreat.length) {
            prompt(`India Surrender: Choose unit to emergency move.`)
            L.unit_to_retreat.forEach(action_unit)
        }
        if (!G.active_stack.length && (!L.unit_to_retreat.length ||
            array_count(L.unit_to_retreat,
                u => pieces[u].service === "army" || pieces[u].service === "navy" || pieces[u].service === "us") === L.unit_to_retreat.length)) {
            prompt(`India Surrender: Confirm emergency moves.`)
            button("done")
        }
    },
    eliminate() {
        push_undo()
        eliminate_permanently(G.active_stack[0])
        G.active_stack = []
    },
    no_move() {
        push_undo()
        G.active_stack = []
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        set_delete(L.unit_to_retreat, u)
        L.hex_to_retreat = nations.INDIA.retreat_hexes.map(h => hex_to_int(h))
            .filter(h => is_space_controlled(h, AP) && !has_non_n_zoi(h, JP) && !is_overstack(h, u) && check_unit_supply(h, u, pieces[u]))
        if (pieces[u].service === "ind" || pieces[u].service === "bu") {
            L.hex_to_retreat = []
        }
    },
    action_hex(hex) {
        push_undo()
        set_location(G.active_stack[0], hex)
        G.active_stack = []
    },
    update_control() {
        var regions = ["India", "NIndia", "Ceylon"]
        HQ_LIST.forEach(hq => {
            var loc = G.location[hq]
            if (loc < LAST_BOARD_HEX && pieces[hq].service === "br" && regions.includes(get_map_data(loc).region)) {
                eliminate(hq)
            }
        })
        check_units()
        G.non_control = []
        if (!is_faction_units(MADRAS, AP)) {
            set_add(G.non_control, MADRAS)
            log(`${hex_get_log_str(MADRAS)} uncontrolled.`)
        }
        if (!is_faction_units(hex_to_int(1805), AP)) {
            set_add(G.non_control, hex_to_int(1805))
            log(`${hex_get_log_str(hex_to_int(1805))} uncontrolled.`)
        }
    },
    done() {
        push_undo()
        this.update_control()
        end()
    }
}

function check_nation_surrender(nation) {
    if (!check_nation_controlled(nation, G.surrender[nation.id] ? AP : JP)) {
        return false
    }
    var faction = (G.surrender[nation.id] ? AP : JP)
    G.surrender[nation.id] = (faction === AP) ? 0 : G.turn
    log(`${nation.name} ${faction === JP ? "surrender" : "liberated"}.`)
    if (nation.pw) {
        L.pw += nation.pw * (G.surrender[nation.id] ? -1 : 1)
    }
    return true
}

function set_control_over_nation(nation, only_ground = true) {
    clear_supply_cache(CLEAN_UNITS_MASK)
    for_each_unit_on_map(mark_unit)
    var faction = G.surrender[nation.id] ? JP : AP
    var captured = []
    for (var i = 1; i < LAST_BOARD_HEX; i++) {
        var hex_data = get_map_data(i)
        if (!nation.regions.includes(hex_data.region)) {
            continue
        }
        var no_enemy_units = (only_ground && !is_faction_ground_units(i, 1 - faction)) || !is_faction_units(i, 1 - faction)
        var control_changed = is_controllable_hex(i) && no_enemy_units && !is_space_controlled(i, faction)
        if (control_changed) {
            capture_hex(i, faction, true)
            captured.push(i)
        }
    }
    if (captured.length) {
        log(`>${side_get_log_str(faction)} captured: ${format_details(captured.length + " hexes", format_hexes(captured))}.`)
    }
}

function update_china_status(diff, to_stable = false) {
    if (G.events[events.CHINA_STATUS.id] >= 5) {
        return
    }
    var prev = G.events[events.CHINA_STATUS.id]
    G.events[events.CHINA_STATUS.id] = Math.min(Math.max(prev + diff, 0), 5)

    if (!to_stable && prev > 0 && G.events[events.CHINA_STATUS.id] === 0) {
        G.events[events.CHINA_STATUS.id] = 1
    }
    if (G.events[events.CHINA_STATUS.id] === 5) {
        china_surrender()
    } else if (prev !== G.events[events.CHINA_STATUS.id]) {
        log(`China status changed to ${nations.CHINA.statuses[G.events[events.CHINA_STATUS.id]]}.`)
    }
}

function degrade_india(could_revolt = false) {
    if (G.events[events.INDIA_STATUS.id] < 4) {
        G.events[events.INDIA_STATUS.id] += 1
        log(`India status changed to ${nations.INDIA.statuses[G.events[events.INDIA_STATUS.id]]}.`)
    }
    if (!G.surrender[nations.INDIA.id] && G.events[events.INDIA_STATUS.id] === 4 && could_revolt) {
        log(`India surrender.`)
        L.pw -= nations.INDIA.pw
    }
}

function india_stable() {
    if (G.events[events.INDIA_STATUS.id] === 0) {
        return
    } else if (!G.surrender[nations.INDIA.id]) {
        log(`India returned to stable.`)
        G.events[events.INDIA_STATUS.id] = 0
    }
}

/* }}} */

P.strategic_phase = script(`
    log ("@Turn " + G.turn + " -- " + get_year_season() + " " + get_year())
    log ("@Turn " + G.turn + " -- Strategic phase")
    eval {
        check_jp_resources_event()
        store_on_map_hq()
    }
    set G.active AP  
    call reinforcement_segment
    set G.active JP 
    call reinforcement_segment
    set G.active AP 
    call replacement_segment {scheduled_points: 1}
    set G.active JP
    call replacement_segment {scheduled_points: 1}
    log ("#AStrategic warfare segment")
    call submarine_warfare
    call strategic_bombing
    if (G.turn === 2){
        if (G.options && G.options.historical) {
            eval {
                draw_hist_cards()
                delete G.options['historical']
            }
        }
        call arcadia
    }
    eval {
        scenario_data().deal_cards()
        set_pow()
        delete G.place_able_hq
    }
    goto offensive_phase
`)

function set_pow() {
    G.pow = 0
    if (G.sid === BURMA_SCENARIO) {
        return
    }
    if (G.turn >= 4) {
        G.pow = Math.min(4, G.asp[AP][0])
    }
    if (G.sid === SOUTH_PACIFIC_SCENARIO) {
        G.pow = 2
    }
    if (G.pow) {
        log(`PoW required - ${G.pow}.`)
    } else {
        log(`No PoW required.`)
    }
}

P.submarine_warfare = {
    _begin() {
        G.active = AP
        if (G.async) {
            this.roll()
        }
    },
    inactive: "roll for submarine warfare",
    prompt() {
        prompt("Strategic Warfare: Roll for submarine warfare.")
        button("roll")
    },
    roll() {
        var result = random(10)
        var modifiers = 0
        log(`Allied submarine warfare:`)
        if (G.turn <= 4) {
            modifiers += 1
            log(`>+1 Defective torpedoes (1942).`)
        }
        var escort = is_event_active(events.JP_ESCORTS) >> 4
        if (escort) {
            modifiers += escort
            log(`>+${escort} Japanese escort.`)
        }
        var success = (result + modifiers - G.turn) <= 0
        log(`${dice_get_log_str(result, modifiers, AP)} <= ${G.turn} ${success ? "(SUCCESS)" : "(FAILED)"}.`)
        if (success) {
            change_asp(JP, -1)
            G.strategic_warfare++
        }
        if (success && escort === 4) {
            G.events[events.JP_ESCORTS.id] = G.turn + (2 << 4)
            log(`>Escort reduced to +2.`)
        } else if (success && escort) {
            G.events[events.JP_ESCORTS.id] = 0
            log(`>Escort reduced to 0.`)
        }
        clear_undo()
        end()
    },
}

P.strategic_bombing = {
    _begin() {
        check_supplied_hexes(AP)
        L.allowed_units = []
        var units = [B_29_1, B_29_2]
        units.forEach(u => {
            var piece = pieces[u]
            var check_location = G.location[u] < LAST_BOARD_HEX && get_distance(G.location[u], TOKYO) <= 8 || G.location[u] === CHINA_BOX
            if (check_location && !set_has(G.oos, u) && !(G.b29u & B29_REPLACED << piece.b29)) {
                set_add(L.allowed_units, u)
            }
        })
        G.active = AP
        G.active_stack = []
        if (!L.allowed_units.length) {
            if (G.turn >= 9) {
                log(`Strategic bombing not possible.`)
            }
            end()
            return
        }
    },
    inactive: "roll to strategic bombing",
    prompt() {
        if (L.done) {
            prompt("Strategic Warfare: No strategic bombing this turn.")
            button("done")
            return
        }
        prompt("Strategic Warfare: Choose units to conduct strategic bombing.")
        if (G.active_stack.length > 0) {
            button("roll")
        } else {
            button("all")
            button("skip")
        }
        L.allowed_units.forEach(action_unit)
    },
    unit(u) {
        push_undo()
        set_add(G.active_stack, u)
        set_delete(L.allowed_units, u)
    },
    all() {
        L.allowed_units.forEach(u => set_add(G.active_stack, u))
        this.roll()
    },
    skip() {
        push_undo()
        L.done = 1
    },
    done() {
        log(`No units assigned to strategic bombing.`)
        end()
    },
    roll() {
        var supplied_air_base = TOKYO_AIR_BASES.some(h => is_space_controlled(h, AP) && (G.supply_cache[h] & AP_SUPPLY_AIRFIELD))
        var close_air_base = TOKYO_AIR_BASES.some(h => is_space_controlled(h, AP))
        G.active_stack.map(u => bombing(u, supplied_air_base, close_air_base))
        G.active_stack = []
        clear_undo()
        end()
    },
}

P.offensive_phase = script(`
    log ("@Turn "+ G.turn + " -- Offensives Phase")
    call initiative_segment
    eval {
        end_of_offensive_check()
    }
    eval {
        G.active = G.first_active 
        reset_offensive()
        G.offensive.attacker = G.active
    }
    while (G.hand[AP].length > 0 || G.hand[JP].length > 0) {
        if (G.hand[G.active].length > 0){
            call offensive_segment
        } else {
            log ("#"+(G.active === AP ? "A" : "J")+"Passed (no cards in hand).")
        }
        eval {
            end_of_offensive_check()
        }
        eval {
            G.active = 1 - G.offensive.attacker
            reset_offensive()
            G.offensive.attacker = G.active
        }
    }
    goto political_phase
`)

P.political_phase = script(`
    log ("@Turn "+G.turn+" -- Political Phase")
  
    call national_status_segment
    call india_surrender
    set G.active JP
    call emergency_move
    set G.active AP
    call emergency_move
    call political_will_segment
    goto attrition_phase
`)

P.national_status_segment = function () {
    L.pw = 0
    if (G.sid === BURMA_SCENARIO) {
        check_nation_surrender(nations.BURMA)
        //17.11.27. During the Game turn 9 Political Phase the India status can only
        //shift for India surrender, else do not move the India marker and
        //score any VP based on its location during the last Political Phase.
        var ind_control = check_nation_controlled(nations.INDIA, JP)
        if (ind_control && (G.turn < 9 || G.events[events.INDIA_STATUS.id] >= 3)) {
            degrade_india(true)
        } else if (!ind_control && G.turn < 9) {
            //17.11.27.
            india_stable()
        }
        change_political_will(L.pw, "National status")
        end()
        return
    }
    if (check_nation_surrender(nations.NEW_GUINEA)) {
        set_control_over_nation(nations.NEW_GUINEA, false)
    }
    if (G.sid === SOUTH_PACIFIC_SCENARIO) {
        var surr = G.surrender[nations.AUSTRALIAN_MANDATES.id]
        if (!nations.AUSTRALIAN_MANDATES.ports.some(h => is_space_controlled(hex_to_int(h), surr ? JP : AP))) {
            G.surrender[nations.AUSTRALIAN_MANDATES.id] = (surr) ? 0 : G.turn
            log(`${nations.AUSTRALIAN_MANDATES.name} controlled ${surr ? "Allied" : "Japanese"}.`)
        }
        change_political_will(L.pw, "National status")
        end()
        return
    }
    if (check_nation_surrender(nations.PHILIPPINES)) {
        if (G.surrender[nations.PHILIPPINES.id]) {
            for_each_unit_on_map((u, piece, location) => {
                if ((piece.class === "ground" || piece.class === "hq" ||
                        (piece.service !== "army" && piece.service !== "navy" && piece.service !== "us"))
                    && piece.faction === AP
                    && nations.PHILIPPINES.regions.includes(get_map_data(location).region)) {
                    eliminate(u)
                }
            })
        }
        set_control_over_nation(nations.PHILIPPINES, G.surrender[nations.PHILIPPINES.id])
    }
    check_nation_surrender(nations.MALAYA)
    if (check_nation_surrender(nations.DEI)) {
        if (G.surrender[nations.DEI.id]) {
            for_each_unit_on_map((u, piece) => {
                if (piece.service === "du") {
                    eliminate(u)
                }
            })
        }
        set_control_over_nation(nations.DEI, G.surrender[nations.DEI.id])
    }
    if (check_nation_surrender(nations.BURMA) && G.surrender[nations.BURMA.id]) {
        for_each_unit((u, piece) => {
            if (piece.service === "bu") {
                eliminate_permanently(u)
            }
        })
    }
    if (check_nation_controlled(nations.INDIA, JP)) {
        degrade_india(true)
    } else {
        india_stable()
    }

    if (check_nation_surrender(nations.AUSTRALIA) && !is_event_active(events.AUSTRALIA_SURRENDER)) {
        check_event(events.AUSTRALIA_SURRENDER)
        for_each_unit((u, piece, location) => {
            if (piece.service === "au" && location >= LAST_BOARD_HEX) {
                eliminate_permanently(u)
            }
        })
    }
    if (check_nation_surrender(nations.AUSTRALIAN_MANDATES)) {
        set_control_over_nation(nations.AUSTRALIAN_MANDATES)
    }
    if (!is_event_active(events.MARSHALL_CAPTURED) && check_nation_controlled(nations.MARSHALL, AP)) {
        G.surrender[nations.MARSHALL.id] = 0
        set_control_over_nation(nations.MARSHALL)
        check_event(events.MARSHALL_CAPTURED)
        log("Allies captured Marshall islands.")
    }
    if (check_nation_controlled(nations.JAPAN, AP)) {
        finish(AP, "Allied Victory - Japanese mainland islands captured.")
        return
    }
    if (check_japan_resource_trace()) {
        if (is_event_active(events.JAPAN_TRACE_RESOURCES)) {
            log(`Japanese mainland city traced path to resource hex. Capitulation timer reset.`)
        }
        G.events[events.JAPAN_TRACE_RESOURCES.id] = 0
    } else if (is_event_active(events.JAPAN_TRACE_RESOURCES) && is_event_active(events.JAPAN_TRACE_RESOURCES) <= G.turn - 2) {
        finish(AP, "Allied Victory by blockade.")
        return
    } else {
        check_event(events.JAPAN_TRACE_RESOURCES)
        log(`Japanese mainland city could not trace path to resource hex (${G.turn + 1 - is_event_active(events.JAPAN_TRACE_RESOURCES)}/3).`)
    }
    change_political_will(L.pw, "National status")
    end()
}

function reset_events() {
    Object.keys(events).forEach(k => {
        var event = events[k]
        if (event.once_per_turn) {
            G.events[event.id] = 0
        }
    })
}

P.political_will_segment = function () {
    if (G.sid === BURMA_SCENARIO) {
        end()
        return
    }
    if (!events.ALLIED_NATIONS_SURRENDERS.nations.some(n => !G.surrender[n])) {
        check_event(events.ALLIED_NATIONS_SURRENDERS)
    }
    check_occupation(true, G.turn)
    check_jp_resources_event()
    check_naval_situation()
    check_progress_of_war()
    end()
}

function check_progress_of_war() {
    if (G.pow <= 0) {
        log(`PoW not checked for turn ${G.turn}.`)
        return
    }
    var pow_count = array_count(G.capture, h => is_space_controlled(h, AP))
    if (pow_count < G.pow) {
        change_political_will(-1, `current PoW ${pow_count} < ${G.pow}`)
        track_event(events.FAILED_POW)
    } else {
        log(`PoW ${pow_count} >= ${G.pow}.`)
    }
}

function check_naval_situation() {
    var us_ship_count = 0
    var us_cv_count = 0
    for_each_unit_on_map((u, piece, location) => {
        if (G.sid === SOUTH_PACIFIC_SCENARIO && location === OAHU) {
            return//Oahu out map box
        }
        if (piece.faction === AP && piece.service === "navy" && piece.class === "naval") {
            us_ship_count++
            if (piece.br) {
                us_cv_count++
            }
        }
    })
    if (!us_ship_count) {
        track_event(events.LACK_US_BB)
    }
    if (!us_cv_count && G.sid !== SOUTH_PACIFIC_SCENARIO) {
        track_event(events.LACK_US_CV)
    }
}


P.attrition_phase = script(`
    if (G.turn ===1) {
        goto end_of_turn_phase
    }
    log ("@Turn "+G.turn+" -- Attrition Phase")
    eval {
        basic_check_supply()
        G.attrition = G.oos.slice()
    }
    set G.active JP
    call attrition
    eval {
        check_supply()
        check_occupation(false,G.turn+1)
    }
    set G.active AP
    call attrition
    set G.attrition []
    goto end_of_turn_phase
`)

P.end_of_turn_phase = function () {
    log("@Turn " + G.turn + " -- End of Turn Phase")
    victory_check()
    if (G.active < 0) {
        return
    }
    reset_events()
    G.turn++
    G.asp[JP][1] = 0
    G.asp[AP][1] = 0
    G.capture = []
    G.b29u = 0
    G.draw_counter = [0, 0]
    G.strategic_warfare = 0
    G.passes = [0, 0]
    reshuffle()
    goto("strategic_phase")
}


P.attrition = {
    _begin() {
        L.unit_to_attrition = []
        var hq_list = []
        for_each_unit_on_map((u, piece) => {
            if (piece.faction === G.active && piece.class === "hq") {
                set_add(hq_list, u)
            }
        })
        for_each_unit((u, piece, location) => {
            if (location > LAST_BOARD_HEX && location !== CHINA_BOX || piece.faction !== G.active || pieces[u].class === "naval" || pieces[u].class === "hq") {
                return
            }
            if (set_has(G.attrition, u)) {
                if (!set_has(G.reduced, u)) {
                    set_add(L.unit_to_attrition, u)
                } else if (location !== CHINA_BOX) {
                    for (var i = 0; i < hq_list.length; i++) {
                        var hq = hq_list[i]
                        if (in_range_on_map(location, pieces[hq].cr, [G.location[hq]], G.active).length
                            && (G.sid !== SOUTH_PACIFIC_SCENARIO || hq !== HQ_CENTRAL_PACIFIC || get_map_data(location).region === "Hebrides")//hack for cpac in south pacific map
                        ) {
                            return
                        }
                    }
                    set_add(L.unit_to_attrition, u)
                }
            }
        })
        if (!L.unit_to_attrition.length) {
            end()
            return
        }
        while (G.async && L.unit_to_attrition.length) {
            this.unit(L.unit_to_attrition[0])
        }
        if (G.async) {
            this.done()
        }
    },
    inactive: "apply attrition losses",
    prompt() {
        if (!L.unit_to_attrition.length) {
            prompt(`Attrition: Done.`)
            button("done")
        } else {
            prompt(`Attrition: Reduce or eliminate ${units_str(L.unit_to_attrition)} that are out of supply.`)
            L.unit_to_attrition.forEach(action_unit)
        }
    },
    unit(u) {
        if (set_has(G.reduced, u)) {
            eliminate(u)
        } else {
            reduce_unit(u)
        }
        set_delete(L.unit_to_attrition, u)
    },
    done() {
        end()
    }
}

/* }}} */

/* {{{ js/server/actions.js */
P.china_offensive = {
    inactive: "confirm China Offensive",
    _begin() {
        if (is_china_coast_captured()) {
            L.impossible = 1
        } else {
            L.mods = get_china_offensive_modifiers()
        }
    },
    prompt() {
        if (L.impossible) {
            prompt(`China Offensive is not allowed -- all ports captured by the Allies.`)
            return
        }
        var r = L.mods.divisions - L.mods.burma_road - L.mods.air_support
        if (r >= 0)
            prompt(`China Offensive: Roll ${r} or lower. (${L.mods.divisions} divisions - ${L.mods.burma_road} Burma road - ${L.mods.air_support} air support)`)
        else
            prompt(`China Offensive: Roll below zero. (${L.mods.divisions} divisions - ${L.mods.burma_road} Burma road - ${L.mods.air_support} air support)`)
        button("roll")
    },
    roll() {
        if (!CLIENT_SIDE_SUPPLY) {
            check_supply()
        }
        var result = random(10)
        G.events[events.CHINA_OFFENSIVE.id] = G.turn
        var mods = L.mods
        mods.log.forEach(l => log(l))
        var success = result <= (mods.divisions - mods.burma_road - mods.air_support)
        log(`${dice_get_log_str(result, mods.burma_road + mods.air_support, JP)} <= ${mods.divisions} (${success ? "SUCCESS" : "FAILED"})`)
        if (success) {
            update_china_status(1)
        } else if (mods.air_support) {
            update_china_status(-1)
        }
        clear_undo()
        goto("end_action")
    },
}

P.displace_hq = {
    inactive: "withdraw an HQ",
    prompt() {
        prompt(`Choose an HQ to withdraw.`)
        HQ_LIST.forEach(u => {
            if (unit_on_board(u) && pieces[u].faction === R && (G.sid !== SOUTH_PACIFIC_SCENARIO || u !== HQ_CENTRAL_PACIFIC)) {
                action_unit(u)
            }
        })
    },
    unit(u) {
        push_undo()
        G.supply_cache[G.location[u]] -= (JP_HQ_UNITS << pieces[u].faction)
        eliminate(u)
        if (!check_sudden_death()) {
            goto("end_action")
        }
    },
}

P.return_hq = {
    inactive: "return an HQ",
    _begin() {
        check_supplied_hexes(G.active)
    },
    prompt() {
        if (!G.active_stack.length) {
            var hqs = []
            HQ_LIST.forEach(u => {
                if (G.location[u] > TURN_BOX && pieces[u].faction === R) {
                    hqs.push(u)
                }
            })
            hqs.forEach(action_unit)
            prompt(`Choose an HQ to return: ${units_str(hqs)}.`)

        } else {
            prompt(`Return ${unit_get_log_str(G.active_stack[0])} to a friendly controlled port.`)
            G.allowed_hexes.forEach(action_hex)
        }
    },
    unit(u) {
        push_undo()
        G.active_stack = [u]
        var allied_regions = ["Australia", "AMandates", "India", "NIndia", "Ceylon", "Hawaii"]
        G.allowed_hexes = get_hq_reinforcement_hexes(u).filter(h => {
            var piece = pieces[u]
            var region = get_map_data(h).region
            if (piece.faction === JP) {
                return region === "Japan"
            } else {
                return h === OAHU || allied_regions.includes(region)
            }
        })
    },
    action_hex(hex) {
        push_undo()
        log(`${unit_get_log_str(G.active_stack[0])} selected for early return.`)
        set_location(G.active_stack[0], hex)
        G.active_stack = []
        goto("end_action")
    }
}

function build_road(card, event) {
    activate_card(card)
    check_event(event)
    log(`Played to build CBI.`)
    log(`>CBI infrastructure built ${event.name}.`)
    goto("end_action")
}

P.offensive_segment = {
    _begin() {
        if (G.active === AP && get_hand(JP).find(c => cards[c].type === CANCEL)) {
            G.offensive.weather_rollback = copy_state()
        }
        check_supply()
    },
    inactive: "play a card",
    prompt() {
        prompt("Offensives Segment: Play a card.")
        if (G.passes[R] > 0) {
            button("pass")
        }
        var hand = get_hand(R)
        for (var i = 0; i < hand.length; i++) {
            var card = hand[i]
            action_card(card)
        }
    },
    card(c) {
        push_undo()
        goto("offensive_segment_card_action", {c: c})
    },
    pass() {
        push_undo()
        if (G.active === JP)
            log(`#JPassed`)
        else
            log(`#APassed`)
        G.passes[R] -= 1
        log(`${G.passes[R]} passes left.`)
        goto("end_action")
    },
}

function log_offensive_card() {
    if (G.active === JP)
        log(`#J${card_get_log_str(L.c)}`)
    else
        log(`#A${card_get_log_str(L.c)}`)
}

P.offensive_segment_card_action = {
    inactive: "select action",
    prompt() {
        prompt(`Perform action with ${card_get_log_str(L.c)}.`)
        V.selected_card = L.c
        get_allowed_actions(L.c).forEach(a => button(a))
    },
    ops() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        G.offensive.type = OC
        log(`Played for ${cards[L.c].ops} OC.`)
        goto("offensive_sequence")
    },
    event() {
        push_undo()
        log_offensive_card()
        if (cards[L.c].pw && scenario_data().one_year) {
            goto("could_not_play_pw", {c: L.c})
        } else if (cards[L.c].type === MILITARY) {
            goto("event_then_offensive_sequence", {c: L.c})
        } else {
            G.offensive.offensive_card = L.c
            goto("play_default_event", {c: G.offensive.offensive_card})
        }
    },
    force_discard(){
        this.discard()
    },
    discard() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`${side_get_log_str(R)} discarded ${card_get_log_str(L.c)}.`)
        goto("end_action")
    },
    inter_service() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played to resolve Inter-Service Rivalry.`)
        set_inter_service(cards[L.c].faction, 0)
        goto("end_action")
    },
    jarhat() {
        push_undo()
        log_offensive_card()
        build_road(L.c, events.JARHAT_ROAD)
    },
    imphal() {
        push_undo()
        log_offensive_card()
        build_road(L.c, events.IMPHAL_ROAD)
    },
    ledo() {
        push_undo()
        log_offensive_card()
        build_road(L.c, events.LEDO_ROAD)
    },
    china_offensive() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played for Chinese Offensive.`)
        goto("china_offensive")
    },
    displace_hq() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played to withdraw HQ.`)
        goto("displace_hq")
    },
    return_hq() {
        push_undo()
        log_offensive_card()
        activate_card(L.c)
        log(`Played to return HQ.`)
        goto("return_hq")
    },
    future_offensive() {
        push_undo()
        if (G.active === JP)
            log(`#JFuture Offensive`)
        else
            log(`#AFuture Offensive`)
        log(`Designated FO card.`)
        future_offencive_card(L.c, G.turn)
        goto("end_action")
    }
}


function end_of_offensive_check() {
    check_occupation(false, G.turn)
    commit_into_turn_draw()
}

P.initiative_segment = script(`
    eval {
        if (G.hand[AP].length > G.hand[JP].length) {
            G.active = AP
        } else if (G.hand[JP].length > G.hand[AP].length) {
            G.active = JP
        } else {
            G.active = G.turn <= 4 ? 0 : 1
        }
        G.first_active = G.active
    }
    if (G.hand[JP].length !== G.hand[AP].length) {
        set G.active 1-G.active
        goto future_offensive
    }
`)


P.could_not_play_pw = {
    inactive: "undo illegal action",
    prompt() {
        prompt("During yearly scenarios all events that modify PW can only be played as OC.")
    }
}

P.future_offensive = {
    _begin() {
        L.pass = false
        if (G.future_offensive[G.active] <= 0) {
            end()
            return
        }
        var card = cards[G.future_offensive[G.active] > 0 ? G.future_offensive[G.active] : 0]
        if (card.type !== MILITARY || !event_hq_check(card)) {
            L.impossible = true
        }
    },
    inactive: "play future offensive card",
    prompt() {
        prompt("Initiative Segment: You may play your future offensives card to go first.")
        if (L.pass) {
            button("end_action")
            return
        }
        V.selected_card = G.future_offensive[G.active]
        if (!L.impossible) {
            button("event")
            action_card(V.selected_card)
        }
        button("skip")
    },
    card(c) {
        this.event()
    },
    event() {
        push_undo()
        if (G.active === JP)
            log(`#J${card_get_log_str(G.future_offensive[G.active])} (FO)`)
        else
            log(`#A${card_get_log_str(G.future_offensive[G.active])} (FO)`)
        if (G.active === AP && get_hand(JP).find(c => cards[c].type === CANCEL)) {
            G.offensive.weather_rollback = copy_state()
        }
        check_supply()
        goto("event_then_offensive_sequence", {c: G.future_offensive[G.active]})
    },
    skip() {
        if (L.impossible) {
            this.end_action()
            return
        } else {
            push_undo()
            L.pass = 1
        }
    },
    end_action() {
        log(`${(G.active === JP) ? "#J" : "#A"}FO card not played`)
        end()
    },
}

function event_hq_check(card) {
    if (!card.hq) {
        return true
    }
    for (var hq of card.hq) {
        if (unit_on_board(hq) && !set_has(G.oos, hq)) {
            return true
        }
    }
    return false
}

function is_imphal_build_enabled() {
    var mandalay = G.supply_cache[MANDALAY]
    var rangoon = G.supply_cache[RANGOON]
    var imphal = G.supply_cache[IMPHAL]
    return is_space_controlled(RANGOON, JP) && is_space_controlled(MANDALAY, JP)
        && (rangoon & JP_SUPPLY_PORT) && !(mandalay & AP_UNITS) && !(rangoon & AP_UNITS)
        && !(imphal & AP_UNITS) && is_space_controlled(IMPHAL, JP)
        && !((hex_to_int(2007) & AP_UNITS) && (hex_to_int(2107) & AP_UNITS))
}

function get_infrastructure_actions() {
    if (G.active === AP && check_nation_controlled(nations.INDIA, AP) && is_space_controlled(AKYAB, AP)) {
        if (!is_event_active(events.JARHAT_ROAD)) {
            return ["jarhat"]
        }
        var result = []
        if (!is_event_active(events.LEDO_ROAD)) {
            result.push("ledo")
        }
        if (!is_event_active(events.IMPHAL_ROAD)) {
            result.push("imphal")
        }
        return result
    }
    if (G.active === JP && !is_event_active(events.IMPHAL_ROAD) && is_imphal_build_enabled()) {
        return ["imphal"]
    }
    return []
}

function get_allowed_actions(num) {
    var card = cards[num]
    var result = []

    if ((num === TOJO_RESIGNS && G.turn >= 8 && !scenario_data().one_year) || (num === SOVIET_INVADE && card.can_play())) {
        return ["event"]
    } else if (num !== SOVIET_INVADE) {
        result.push("discard")
    }

    if ((card.type === MILITARY || card.type === POLITICAL || card.type === RESOURCE) && card.can_play()) {
        result.push("event")
    }
    if (num === SANDCRAB && result.includes("event")) {
        result.push("force_discard")
        return result
    }
    result.push("ops")
    if (G.sid !== BURMA_SCENARIO) {
        result.push("displace_hq")
    }
    if (HQ_LIST.some(u => G.location[u] > TURN_BOX && pieces[u].faction === R)
        && (R !== JP || G.sid !== SOUTH_PACIFIC_SCENARIO) && G.sid !== BURMA_SCENARIO) {
        result.push("return_hq")
    }
    if (card.ops >= 3) {
        if (G.inter_service[card.faction] && scenario_data().one_year) {
            result.push("inter_service")
        }
        if (G.sid !== SOUTH_PACIFIC_SCENARIO) {
            get_infrastructure_actions().forEach(a => result.push(a))
        }
        if (R === JP && G.turn - G.events[events.CHINA_OFFENSIVE.id] > 1 && G.events[events.CHINA_STATUS.id] < 5) {
            result.push("china_offensive")
        }
    }

    if (G.future_offensive[R] <= 0 && !card.reshuffle) {
        result.push("future_offensive")
    }
    return result
}







/* }}} */
/* {{{ js/server/events.js */
/* EVENTS */

function filter_activation_units(condition, faction) {
    if (G.active !== faction) {
        return
    }
    L.possible_units = L.possible_units.filter(u => condition(u, pieces[u]))
}

function could_play(card) {
    var faction = card.faction
    return get_hand(faction).length && !set_has(G.discard[faction], card.c) && !set_has(G.removed[faction], card.c) && scenario_data().has_card(card.c) && G.active === faction && card.can_play()
}

function trigger_event(stage, arg) {
    var result = null
    if (G.offensive.type === EC && G.offensive.offensive_card > 0 && cards[G.offensive.offensive_card][stage]) {
        result = cards[G.offensive.offensive_card][stage](arg)
    }
    G.offensive.active_cards.forEach(c => {
        if (c !== G.offensive.offensive_card && cards[c][stage]) {
            if (result) {
                result += cards[c][stage](arg)
            } else {
                result = cards[c][stage](arg)
            }

        }
    })
    if (scenario_data()[stage]) {
        if (result) {
            result += scenario_data()[stage](arg)
        } else {
            result = scenario_data()[stage](arg)
        }
    }
    return result
}

function only_one_ground_unit(card) {
    var faction = cards[card].faction
    cards[card].after_unit_activation = function () {
        if (G.active !== faction || !G.offensive.active_units[R].some(u => pieces[u].class === "ground")) {
            return
        }
        L.allowed_units = L.allowed_units.filter(u => pieces[u].class !== "ground")
    }
}

cards[find_card(JP, 1)].before_apply_hits = function (faction) {
    if (faction === AP) {
        return
    }
    for (var i = 0; i < L.pool.length; i += 2) {
        L.pool[i + 1] = Math.ceil(L.pool[i + 1] / 2)
    }
}

cards[find_card(JP, 2)].before_unit_activation = function () {
    if (G.active !== JP) {
        return
    }
    var op_z_used = [find_piece("akagi"), find_piece("soryu"), find_piece("shokaku"), find_piece("hiei")]
    L.hq_bonus = 6
    L.possible_units = []
    for_each_unit_on_map((u, piece) => {
        if (piece.faction === JP && !op_z_used.includes(u) && piece.class !== "hq") {
            set_add(L.possible_units, u)
        }
    })
    G.offensive.aa_hexes = []
    for_each_hex_in_range(TOKYO, 16, h => {
        if (get_map_data(h).port && is_space_controlled(h, JP)) {
            mark_hexes_in_move_range(h, 5)
        }
    })
}

cards[find_card(JP, 2)].after_unit_activation = function () {
    L.hq_bonus = 6
}

function mark_hexes_in_move_range(hex, range) {
    const location = hex
    const queue = [location]
    const distance_map = [location, 0]
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        const distance = map_get(distance_map, item) + 1
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            var nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > range
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, [100])) {
                continue
            }
            if (distance < range) {
                queue.push(nh)
            }
            map_set(distance_map, nh, distance)
            if (get_map_data(nh).terrain > OCEAN) {
                set_add(G.offensive.aa_hexes, nh)
            }
        }
    }
}

cards[find_card(JP, 2)].after_unit_move = function () {
    var hex = G.location[L.active[0]]
    if (G.active === JP && (hex === MANILA || hex === SINGAPORE)) {
        call("coastal_artillery")
    }
}

P.coastal_artillery = {
    _begin() {
        L.allowed_units = []
        var ground = []
        L.allowed_units = []
        L.L.active.forEach(u => {
            var piece = pieces[u]
            if (piece.class === "naval") {
                set_add(L.allowed_units, u)
            } else if (piece.class === "ground") {
                ground.push(u)
            }
        })
        if (L.allowed_units.length === 0 || ground.length <= 0) {
            end()
        }
    },
    inactive: "apply coastal artillery damage",
    prompt() {
        prompt(`Coastal artillery and mines: Reduce one naval unit.`)
        L.allowed_units.forEach(action_unit)
    },
    unit(u) {
        push_undo()
        log(`>>${unit_get_log_str(u)} hit by coastal defence.`)
        damage_unit(u, true)
        end()
    }
}

P.conquest_of_se_asia_reaction = {
    _begin() {
        G.active = AP
        L.allowed_units = []
        L.manila_coastal_hexes = []
        G.offensive.active_units[JP].forEach(u => {
            var piece = pieces[u]
            var location = get_map_data(G.location[u])
            if (piece.class === "naval" && location.region === "Malaya") {
                set_add(L.manila_coastal_hexes, G.location[u])
            }
        })
        if (L.manila_coastal_hexes.length > 1 || L.manila_coastal_hexes.length === 1 && L.manila_coastal_hexes[0] !== SINGAPORE) {
            set_add(L.allowed_units, find_piece("forcez"))
        }
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction === AP && !set_has(G.offensive.battle_hexes, location)
                && piece.br && G.offensive.battle_hexes.some(bh => get_distance(bh, location) <= piece.br)) {
                set_add(L.allowed_units, u)
            }
        })
    },
    inactive: "react",
    prompt() {
        if (G.active_stack.length <= 0) {
            offensive_prompt(`Choose units for reaction movement.`)
            L.allowed_units.forEach(action_unit)
            if (L.allowed_units.length <= 0) {
                button("done")
            }
        } else {
            offensive_prompt(`React with P${G.active_stack[0]}.`)
            L.allowed_hexes.forEach(action_hex)
        }
    },
    done() {
        push_undo()
        end()
    },
    unit(u) {
        push_undo()
        set_add(G.active_stack, u)
        set_delete(L.allowed_units, u)
        if (u === find_piece("forcez")) {
            L.allowed_hexes = L.manila_coastal_hexes
        } else {
            var location = G.location[u]
            var range = pieces[u].br
            L.allowed_hexes = G.offensive.battle_hexes.filter(bh => get_distance(bh, location) <= range)
        }
    },
    action_hex(h) {
        if (!L.logged) {
            log("#GOffensive reaction")
            L.logged = 1
        }
        if (G.active_stack.includes(find_piece("forcez"))) {
            set_location(find_piece("forcez"), h)
            create_battle_hex(h)
        } else {
            commit_to_attack(G.active_stack[0], h)
        }
        G.active_stack = []
    }
}

cards[COL_TSUJI].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class === "ground", JP)
}

cards[JN_25_SPECIAL].can_play = function () {
    return !G.offensive.active_cards.some(c => cards[c].type === INTELLIGENCE && cards[c].faction === JP)
}

cards[find_card(JP, 5)].event = function () {
    call("replacement_segment", {replacement_points: [undefined, 2]})
}

cards[find_card(JP, 6)].can_play = function () {
    return G.sid === BURMA_SCENARIO || set_has(G.removed[AP], DOOLITLE_RAID)
}

cards[find_card(JP, 8)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class === "naval", JP)
}

cards[find_card(JP, 8)].before_battle_roll = function (faction) {
    if (faction !== JP || G.offensive.battle.ground_stage) {
        return
    }
    var any_com_unit = false
    G.offensive.battle.air_naval[AP].map(u => pieces[u]).forEach(piece => {
        if (piece.service === "br" && piece.class === "naval" || piece.id === "kent") {
            any_com_unit = true
        }
    })
    if (any_com_unit) {
        G.offensive.battle.roll_modifiers += 1
        log(`>>+1 Operation C.`)
    }
}

cards[find_card(JP, 9)].before_unit_activation = function () {
    G.offensive.naval_move_distance = 21
}

only_one_ground_unit(find_card(JP, 9))

cards[find_card(JP, 10)].can_play = function () {
    return !G.inter_service[JP]
}

cards[find_card(JP, 12)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE) {
        return
    }
    if (G.offensive.battle_hexes.some(h => !get_map_data(h).island)) {
        return "All battles must be fought in one hex island."
    }
}

cards[find_card(JP, 12)].before_intelligence_roll = function () {
    var ca_in_shoals = false
    for_each_unit((u, piece, location) => {
        if (piece.type === "ca" && piece.faction === AP && piece.service === "navy" && get_distance(FRENCH_FRIGATE_SHOALS, location) <= 3) {
            ca_in_shoals = true
        }
    })
    if ((G.supply_cache[FRENCH_FRIGATE_SHOALS] & AP_ZOI) === 0 && !ca_in_shoals) {
        log(`+4 Japanese superior information security.`)
        return 4
    }
}

only_one_ground_unit(find_card(JP, 14))

cards[find_card(JP, 14)].before_apply_hits = function (faction) {
    if (faction === JP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    for (var i = 0; i < L.pool.length; i += 2) {
        var piece = pieces[L.pool[i]]
        if (piece.type === "cv") {
            L.pool[i + 1] += 2
            modifier++
        }
    }
}

cards[find_card(JP, 15)].event = function () {
    degrade_india()
    G.events[events.INDEPENDENCE_CAMPAIGN.id]++
}

cards[find_card(JP, 16)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", JP)
}

cards[find_card(JP, 17)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "ground", JP)
}

cards[find_card(JP, 17)].after_unit_activation = function (u) {
    if (G.active !== JP) {
        return
    }
    if (G.offensive.active_units[JP].some(u => is_cv_unit(pieces[u]))) {
        call("savo_rule_violation")
        return
    }
    var service = null
    G.offensive.active_units[R].forEach(u => service = pieces[u].class)

    L.allowed_units = L.allowed_units.filter(u => {
        var p_service = pieces[u].class
        return (service === null || p_service === service) && p_service !== "ground"
    })
}

P.savo_rule_violation = {
    inactive: "fix rule violation",
    prompt() {
        var c = find_card(JP, 17)
        prompt(`Rules Violation: Carrier units may not be activated with C${c}. See rulebook section 1.3 "Naval".`)
    },
}

cards[find_card(JP, 17)].before_battle_roll = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[JP].forEach(u => {
        var piece = pieces[u]
        if (!unit_on_board(u)) {
            return
        }
        if (piece.type === "ca" || piece.type === "cl" || piece.type === "apd") {
            G.offensive.battle.strength[faction] += 2
            modifier += 2
        }
    })
    if (modifier) {
        log(`>>+${modifier} attack strength (Night Fighting Advantage).`)
    }
}

cards[find_card(JP, 18)].can_play = function () {
    return array_count(events.KWAI_RIVER_BRIDGE.keys, h => is_space_controlled(h, JP)) >= 2
}

cards[find_card(JP, 18)].event = function () {
    check_event(events.KWAI_RIVER_BRIDGE)
}

cards[find_card(JP, 20)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE) {
        return
    }
    call("naval_battle_guadalcanal")
}

P.naval_battle_guadalcanal = {
    _begin() {
        L.allowed_units = []
        var jp_bb_hex = []
        G.offensive.active_units[JP].forEach(u => {
            var piece = pieces[u]
            if (piece.type === "bb" && set_has(G.offensive.battle_hexes, G.location[u])) {
                set_add(jp_bb_hex, G.location[u])
            }
        })
        var ap_bb_hex = []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction === JP || !set_has(G.offensive.battle_hexes, location)) {
                return
            }
            if (piece.type === "bb") {
                set_add(ap_bb_hex, location)
            } else if (piece.class === "air") {
                set_add(L.allowed_units, u)
            }
        })
        L.allowed_units = L.allowed_units.filter(u => !set_has(ap_bb_hex, G.location[u]) && set_has(jp_bb_hex, G.location[u]))
    },
    inactive: "airfield bombardment",
    prompt() {
        prompt(`Naval Battle of Guadalcanal: Choose airfield bombardment target.`)
        L.allowed_units.forEach(action_unit)
        if (L.allowed_units.length <= 0) {
            button("skip")
        }
    },
    skip() {
        push_undo()
        log(`No airfield bombardment possible.`)
        end()
    },
    unit(u) {
        push_undo()
        log(`${hex_get_log_str(G.location[u])} airfield bombardment selected.`)
        damage_unit(u)
        end()
    }
}

cards[find_card(JP, 21)].can_play = function () {
    return G.offensive.active_hq.includes(HQ_SEAC)
}

P.worker_strikes_unit = {
    _begin() {
        L.allowed_units = []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.service !== "ind" || piece.size !== 3 || set_has(G.reduced, u)) {
                return
            }
            set_add(L.allowed_units, u)
        })
    },
    inactive: "apply card effect",
    prompt() {
        if (L.allowed_units.length > 0) {
            prompt(`Worker Strikes in India: Reduce ${units_str(L.allowed_units)}.`)
        } else {
            prompt(`Worker Strikes in India: No full strength Indian corps to reduce.`)
            button("skip")
        }

        L.allowed_units.forEach(action_unit)
    },
    skip() {
        push_undo()
        log(`No full strength Indian corps present.`)
        end()
    },
    unit(u) {
        push_undo()
        log(`Worker strikes: ${unit_get_log_str(u)}.`)
        damage_unit(u)
        end()
    }
}

cards[find_card(JP, 21)].event = function () {
    G.active = AP
    call("worker_strikes_unit")
}


cards[find_card(JP, 23)].before_battle_roll = function (faction) {
    if (faction === AP || !G.offensive.battle.ground_stage) {
        return
    }
    var any_com_unit = 0
    G.offensive.battle.ground[JP].map(u => pieces[u]).forEach(piece => {
        if (unit_on_board(piece.u) && piece.class === "ground" && piece.size === 1) {
            any_com_unit = piece.u
        }
    })
    if (any_com_unit) {
        G.offensive.battle.roll_modifiers += 1
        log(`>>+1 Operation RE (${unit_get_log_str(any_com_unit)}).`)
    }
}

function has_active_naval_units(faction) {
    return G.offensive.active_units[faction].some(u => unit_on_board(u) && pieces[u].class === "naval")
}

cards[find_card(JP, 24)].can_play = () => has_active_naval_units(AP)

cards[find_card(JP, 24)].after_battles = function () {
    call("submarine_attack", {success: 4, card: find_card(JP, 24)})
}

cards[find_card(JP, 25)].before_battle_roll = function (faction) {
    if (faction === JP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[AP].forEach(u => {
        if (!unit_on_board(u)) {
            return
        }
        var piece = pieces[u]
        if (is_cv_unit(piece) && is_us_unit(piece)) {
            G.offensive.battle.strength[faction] -= 2
            modifier -= 2
        }
    })
    if (modifier) {
        log(`>>${modifier} attack strength (Allied Tactical Confusion).`)
    }
}

cards[find_card(JP, 27)].can_play = () => has_active_naval_units(AP)

cards[find_card(JP, 27)].after_battles = function () {
    call("submarine_attack", {success: 4, critical: 7, card: find_card(JP, 27)})
}

only_one_ground_unit(find_card(JP, 28))

cards[find_card(JP, 28)].before_activation = function () {
    call("tokyo_express")
}

P.tokyo_express = {
    _begin() {
        check_units()
        L.first = 1
    },
    inactive: "place Tokyo Express marker",
    prompt() {
        prompt(`Tokyo Express: Place marker in any Japanese controlled hex.`)
        if (L.first) {
            for_each_unit_on_map((u, piece, location) => {
                if (piece.class === "hq" && piece.faction === JP && !set_has(G.oos, u)) {
                    for_each_hex_in_range(location, piece.cr, h => {
                        if (is_faction_units(h, JP) || get_map_data(h).named && is_space_controlled(h, JP)) {
                            action_hex(h)
                        }
                    })
                }
            })
        }
        button("done")
    },
    action_hex(h) {
        if (L.first) {
            L.first = 0
        }
        log(`Tokyo Express placed: ${hex_get_log_str(h)}.`)
        G.events[events.TOKYO_EXPRESS.id] = h
    },
    done() {
        end()
    },
}

cards[find_card(JP, 29)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "ground", JP)
}

cards[find_card(JP, 29)].before_battle_roll = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[JP].forEach(u => {
        if (!unit_on_board(u)) {
            return
        }
        var piece = pieces[u]
        if (piece.class === "naval" && piece.br) {
            G.offensive.battle.strength[faction] += 2
            modifier += 2
        }
    })
    if (modifier) {
        log(`>>+${modifier} attack strength (Effective Aerial Torpedo Tactics).`)
    }
}

cards[find_card(JP, 30)].event = function () {
    call("replacement_segment", {replacement_points: [undefined, 3]})
}

cards[find_card(JP, 31)].event = function () {
    check_event(events.NEW_OPERATION_PLAN)
}

cards[find_card(JP, 32)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class === "air", JP)
}

cards[find_card(JP, 32)].before_battle_roll = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var battle = G.offensive.battle.battle_hex
    var cv_hex = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.faction === JP && (piece.type === "cv" || piece.type === "cvl")) {
            set_add(cv_hex, location)
        }
    })
    if (in_range_on_map(battle, 6, cv_hex, JP).length) {
        G.offensive.battle.roll_modifiers += 1
        log(`>>+1 Air Shuttle.`)
    }
}

cards[find_card(JP, 33)].event = function () {
    call("draw_from_discard", {active_card: find_card(JP, 33)})
}

P.draw_from_discard = {
    _begin() {
        L.skip = 0
        L.cards = G.hand[G.active].filter(c => !cards[c].reshuffle)
        if (G.discard[G.active].length === 0 || G.discard[G.active].length === 1 && G.discard[G.active][0] === G.offensive.offensive_card) {
            L.skip = 1
        } else if (L.cards.length === 0) {
            L.skip = 2
        }
    },
    inactive: "choose card to draw from discard",
    prompt() {
        V.prompt = "C" + L.active_card + ": "
        if (L.skip === 1) {
            V.prompt += `Your discard pile is empty, so you cannot replace a card.`
            button("skip")
            return
        } else if (L.skip === 2) {
            V.prompt += `Your hand is empty, so you cannot replace a card.`
            button("skip")
            return
        }
        if (L.card) {
            V.prompt += `Take a card from the discard pile.`
            G.discard[G.active].forEach(action_card)
        } else {
            V.prompt += `You may discard a card to replace it with a card from the discard pile.`
            L.cards.forEach(action_card)
            button("skip")
        }
    },
    skip() {
        push_undo()
        log(`${side_get_log_str(G.active)} did not use discard and draw bonus.`)
        end()
    },
    card(c) {
        push_undo()
        if (!L.card) {
            L.card = c
            G.offensive.active_cards = []
            var event = G.offensive.offensive_card
            G.discard[G.active].forEach(c => {
                if (event !== c) {
                    G.offensive.active_cards.push(c)
                }
            })
            log(`${side_get_log_str(G.active)} discarded ${card_get_log_str(c)}.`)
            discard_card(c)
            return
        }
        set_delete(G.discard[G.active], c)
        G.hand[G.active].push(c)
        G.offensive.active_cards = []
        log(`${side_get_log_str(G.active)} drew ${card_get_log_str(c)} from discard pile.`)
        end()
    }
}

cards[find_card(JP, 35)].event = function () {
    call("guadalcanal_evacuation")
}

P.guadalcanal_evacuation = {
    _begin() {
        check_units()
        L.allowed_hexes = []
        for (var i = 0; i < LAST_BOARD_HEX; i++) {
            if (is_faction_units(i, JP) && get_map_data(i).coastal) {
                set_add(L.allowed_hexes, i)
            }
        }
        L.allowed_units = []
        L.stage = 1
    },
    inactive: "apply card effect",
    prompt() {
        if (globalThis.RTT_FUZZER) {
            button("skip")
            return
        }
        if (L.stage === 1) {
            prompt(`Operation KE: Choose a coastal hex to evacuate.`)
            L.allowed_hexes.forEach(action_hex)
        } else if (L.stage === 2) {
            if (G.offensive.active_units[JP].length === 0 && L.allowed_units.length === 0)
                prompt(`Operation KE: No units to evacuate.`)
            else
                prompt(`Operation KE: Evacuate units from H${L.from}.`)
            if (G.offensive.active_units[JP].length) {
                button("done")
            }
            L.allowed_units.forEach(action_unit)
        } else {
            if (L.allowed_hexes.length === 0)
                prompt(`Operation KE: No ports to evacuate to.`)
            else
                prompt(`Operation KE: Evacuate ${format_units(G.offensive.active_units[JP])} to a port.`)
            L.allowed_hexes.forEach(action_hex)
        }
    },
    skip() {
        goto("check_overstacking")
    },
    done() {
        push_undo()
        L.stage++
    },
    action_hex(h) {
        push_undo()
        if (L.stage === 1) {
            L.from = h
            L.allowed_hexes = get_guadalcanal_evacuation_destination(h)
            L.stage++
            for_each_unit_on_map((u, piece, location) => {
                if (piece.faction === JP && piece.class === "ground" && get_distance(location, h) <= 1) {
                    set_add(L.allowed_units, u)
                }
            })
        } else {
            G.offensive.active_units[JP].forEach(u => set_location(u, h))
            G.offensive.active_units[JP] = []
            goto("check_overstacking")
        }
    },
    unit(u) {
        push_undo()
        set_add(G.offensive.active_units[JP], u)
        set_delete(L.allowed_units, u)
        if (L.allowed_units.length <= 0 || G.offensive.active_units[JP].length >= 3) {
            L.stage++
        }
    }
}

function get_guadalcanal_evacuation_destination(location) {
    const move_data = {naval_move_distance: 15}
    if (get_map_data(location).port && is_space_controlled(location, JP)) {
        move_data.naval_move_distance = 30
    }
    const queue = [location]
    const distance_map = [location, 0]
    const result = []
    for (var i = 0; i < queue.length; i++) {
        var item = queue[i]
        const distance = map_get(distance_map, item) + 1
        var nh_list = get_near_hexes(item)
        for (var j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (distance > move_data.naval_move_distance
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, [100])) {
                continue
            }
            if (distance < move_data.naval_move_distance) {
                queue.push(nh)
            }
            map_set(distance_map, nh, distance)
            if (get_map_data(nh).port && is_space_controlled(nh, JP)) {
                set_add(result, nh)
            }
        }
    }
    return result
}

cards[find_card(JP, 36)].can_play = () => has_active_naval_units(AP)

cards[find_card(JP, 36)].before_battles = function () {
    call("submarine_attack", {success: 4, card: find_card(JP, 36)})
}

cards[find_card(JP, 37)].before_activation = function () {
    if (is_event_active(events.SUBMARINE_DOCTRINE)) {
        log(`US Submarine Doctrine suppressed Japanese Escorts.`)
        return
    }
    if (is_event_active(events.JP_ESCORTS)) {
        log(`Japan gained +4 escort bonus.`)
        G.events[events.JP_ESCORTS.id] = G.turn + (4 << 4)
    } else {
        log(`Japan gained +2 escort bonus.`)
        G.events[events.JP_ESCORTS.id] = G.turn + (2 << 4)
    }
}

cards[find_card(JP, 38)].before_activation = cards[find_card(JP, 37)].before_activation

cards[find_card(JP, 39)].event = function () {
    call("replacement_segment", {replacement_points: [undefined, undefined, 2]})
}

cards[find_card(JP, 39)].before_replacement = function () {
    L.replacable_units = L.replacable_units.filter(u => pieces[u].class === "ground"
        && pieces[u].faction === JP && set_has(G.reduced, u) && get_distance(RANGOON, G.location[u]) <= 3)
}

cards[find_card(JP, 40)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", JP)
}

cards[TOJO_RESIGNS].event = function () {
    check_event(events.TOJO)
}

cards[find_card(JP, 44)].before_activation = function () {
    G.jp_asp = G.asp[JP][1]
    log('Japan gained 2 temporary ASPs.')
    G.asp[JP][0] += 2
    if (G.inter_service[JP]) {
        G.asp[JP][0] += 2
    }
    call("tokyo_express")
}

cards[find_card(JP, 44)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE) {
        return
    }
    G.asp[JP][0] -= 2
    if (G.inter_service[JP]) {
        G.asp[JP][0] -= 2
    }
    G.asp[JP][1] -= Math.min(G.asp[JP][1] - G.jp_asp, 2)
    delete G['jp_asp']
}

function check_kamikaze_playable() {
    if (!G.offensive.kamikaze) {
        set_kamikaze_able_battles()
    }
    return array_count(G.offensive.active_cards, c => cards[c].kamikaze) < G.offensive.kamikaze.length
}

function set_kamikaze_able_battles() {
    if (G.offensive.kamikaze) {
        return
    }
    var ap_naval_commited = []
    G.offensive.active_units[AP].forEach(u => {
        if (pieces[u].faction === AP && pieces[u].class === "naval" && unit_on_board(u)) {
            set_add(ap_naval_commited, get_unit_battle_hex(u))
        }
    })
    var battles = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.faction === JP && piece.class === "air") {
            in_range_on_map(location, piece.ebr, G.offensive.battle_hexes
                    .filter(h => get_distance(h, TOKYO) <= 11
                        && set_has(ap_naval_commited, h)),
                JP)
                .forEach(h => set_add(battles, h))
        }
    })
    G.offensive.kamikaze = battles
}

P.kamikaze_attack = {
    _begin() {
        check_units()
        if (!G.offensive.kamikaze) {
            set_kamikaze_able_battles()
        }
        L.allowed_units = []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction === JP && piece.class === "air" && G.offensive.kamikaze.some(bh => get_distance(bh, location) <= piece.ebr)) {
                set_add(L.allowed_units, u)
            }
        })
        L.allowed_units = L.allowed_units.filter(u => in_range_on_map(G.location[u], pieces[u].ebr, G.offensive.kamikaze, JP).length)
        L.stage = 1
    },
    inactive: "launch kamikaze attack",
    prompt() {
        if (L.allowed_units.length <= 0 && L.stage === 1) {
            prompt(`Kamikaze Attack: No air units.`)
            button("skip")
            return
        }
        if (L.allowed_units.length <= 0 || L.hits <= 0) {
            prompt(`Kamikaze Attack: Done.`)
            button("done")
            return;
        }
        if (L.stage === 1) {
            prompt(`Kamikaze Attack: Choose Japanese air unit.`)
            L.allowed_units.forEach(action_unit)
        } else {
            prompt(`Kamikaze Attack: Assign ${L.hits} step losses to ${units_str(L.allowed_units)}.`)
            var has_non_damaged = []
            L.allowed_units.forEach(u => {
                if (!set_has(G.reduced, u)) {
                    set_add(has_non_damaged, get_unit_battle_hex(u))
                }
            })
            if (L.hits > 0) {
                L.allowed_units.forEach(u => {
                    if (!set_has(G.reduced, u) || !set_has(has_non_damaged, get_unit_battle_hex(u))) {
                        action_unit(u)
                    }
                })
            }
            if (G.offensive.counter_offensive_card === SHO_GO && !G.offensive.sho_go && L.stage !== 1) {
                action_card(SHO_GO)
                button("bonus")
            }
        }
    },
    skip() {
        push_undo()
        log(`Kamikaze attack skipped.`)
        end()
    },
    done() {
        push_undo()
        end()
    },
    bonus() {
        push_undo()
        G.offensive.sho_go = 1
        L.hits += 1
        log(`+1 Kamikaze hit (Sho-Go).`)
    },
    card(c) {
        this.bonus()
    },
    unit(u) {
        push_undo()
        if (L.stage === 1) {
            var location = G.location[u]
            log(`${unit_get_log_str(u)} launched kamikaze attack.`)
            damage_unit(u)
            L.allowed_units = []
            var hexes_range = in_range_on_map(location, pieces[u].ebr, G.offensive.kamikaze, JP)
            G.offensive.active_units[AP].forEach(ap => {
                    var bh = get_unit_battle_hex(ap)
                    if (pieces[ap].faction === AP && pieces[ap].class === "naval" && unit_on_board(ap) && set_has(hexes_range, bh)) {
                        set_add(L.allowed_units, ap)
                    }
                }
            )
            L.stage++
            L.hits = 2
            var kamikaze = G.offensive.active_cards.some(c => cards[c].kamikaze)
            if (kamikaze && G.offensive.counter_offensive_card === SHO_GO && !G.offensive.sho_go) {
                this.bonus()
            }
        } else {
            L.hits -= 1
            var bh = get_unit_battle_hex(u)
            set_delete(G.offensive.kamikaze, bh)
            damage_unit(u)
            L.allowed_units = L.allowed_units.filter(au => unit_on_board(au) && get_unit_battle_hex(au) === bh)
        }
    }
}

function get_unit_battle_hex(unit) {
    return map_get(G.offensive.committed, unit, G.location[unit])
}

cards[find_card(JP, 46)].before_apply_hits = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    for (var i = 0; i < L.pool.length; i += 2) {
        var piece = pieces[L.pool[i]]
        if (piece.br && piece.class === "naval") {
            L.pool[i + 1] += 2
            modifier++
        }
    }
}

cards[find_card(JP, 47)].before_battle_roll = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[JP].forEach(u => {
        if (!unit_on_board(u)) {
            return
        }
        var piece = pieces[u]
        if (piece.type === "ca") {
            G.offensive.battle.strength[faction] += 2
            modifier += 2
        }
    })
    if (modifier) {
        log(`>>+${modifier} Attack strength (Float Plane Tactics).`)
    }
}

cards[GENERAL_ADACHI].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", JP)
}

cards[find_card(JP, 50)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", JP)
}

cards[find_card(JP, 58)].before_movement = function () {
    call("paratroopers")
}

cards[find_card(JP, 59)].before_movement = cards[find_card(JP, 58)].before_movement

cards[find_card(JP, 60)].before_movement = cards[find_card(JP, 58)].before_movement

P.paratroopers = {
    _begin() {
        var occupied_hexes = []
        var duth_hexes = []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction === JP) {
                return
            } else if (piece.service === "du" && piece.size === 1 && piece.class === "ground" && !set_has(duth_hexes, location)) {
                set_add(duth_hexes, location)
            } else {
                set_add(occupied_hexes, location)
            }
        })
        L.allowed_hexes = []
        G.active_stack = [jp_army(38)]//hack to force ground_move_denied check
        G.offensive.active_units[JP].forEach(u => {
            if (pieces[u].class !== "air") {
                return
            }
            for_each_hex_in_range(G.location[u], pieces[u].ebr, h => {
                if (set_has(occupied_hexes, h) || has_non_n_zoi(h, AP) || is_space_controlled(h, JP) || (!is_controllable_hex(h) && !set_has(duth_hexes, h))
                    || ground_move_denied(h)) {
                    return
                }
                set_add(L.allowed_hexes, h)
            })
        })
        G.active_stack = []

    },
    inactive: "choose paratroopers landing hex",
    prompt() {
        prompt(`Paratroopers: Choose landing hex.`)
        L.allowed_hexes.forEach(action_hex)
        button("skip")
    },
    skip() {
        push_undo()
        log("Paratroopers skipped.")
        end()
    },
    action_hex(h) {
        push_undo()
        log(`Paratroopers dropped into ${hex_get_log_str(h)}.`)
        capture_hex(h)
        for_each_unit_on_map((u, piece, location) => {
            if (location === h) {
                eliminate(u)
            }
        })
        end()
    }
}

cards[find_card(JP, 64)].event = function () {
    call("halsey_typhoon")
}

P.halsey_typhoon = {
    _begin() {
        L.allowed_units = []
        G.offensive.cancelled.active_units[AP].forEach(u => {
            if (unit_on_board(u) && (pieces[u].type === "ca" || pieces[u].type === "dd") && !set_has(G.reduced, u)) {
                set_add(L.allowed_units, u)
            }
        })
    },
    inactive: "apply card effect",
    prompt() {
        if (L.done) {
            prompt(`Halsey's Typhoon: Done.`)
            button("done")
            return
        }
        if (L.allowed_units.length === 0) {
            prompt(`Halsey's Typhoon: No active CA or DD naval units.`)
            button("done")
            return
        }
        prompt(`Halsey's Typhoon: Reduce one activated full strength Allied CA or DD naval unit.`)
        L.allowed_units.forEach(action_unit)
        button("skip")
    },
    skip() {
        push_undo()
        L.done = 1
    },
    unit(u) {
        push_undo()
        log(`Halsey\`s Typhoon: ${unit_get_log_str(u)}.`)
        damage_unit(u)
        L.done = 1
    },
    done() {
        end()
    }
}

cards[find_card(JP, 65)].before_unit_activation = function () {
    G.offensive.logistic = cards[G.offensive.offensive_card].ops + 1
    filter_activation_units((u, piece) => piece.class !== "ground", JP)
}

cards[find_card(JP, 65)].before_commit_offensive = function () {
    if (G.offensive.stage === POST_BATTLE_STAGE && G.active === JP) {
        call("yamato_loss")
    }
}

P.yamato_loss = {
    _begin() {
        if (!unit_on_board(find_piece("yamato"))) {
            end()
        }
    },
    inactive: "apply card effect",
    prompt() {
        var yamato = find_piece("yamato")
        prompt(`Yamato Suicide Run: Reduce P${yamato} one step.`)
        action_unit(find_piece("yamato"))
    },
    unit(u) {
        push_undo()
        damage_unit(u)
        end()
    }
}

cards[find_card(JP, 67)].event = cards[find_card(JP, 33)].event

cards[find_card(JP, 68)].event = cards[find_card(JP, 33)].event

cards[find_card(JP, 71)].event = function () {
    check_event(events.INTERCEPTORS)
    call("replacement_segment", {replacement_points: [undefined, 2]})
}

cards[find_card(JP, 72)].event = function () {
    call("replacement_segment", {replacement_points: [3]})
}

cards[find_card(JP, 73)].before_activation = function () {
    if (!is_event_active(events.PT_BOATS)) {
        log(`Japanese barges active.`)
        check_event(events.BARGES)
    }
}

cards[find_card(JP, 75)].can_play = () => has_active_naval_units(AP)

cards[find_card(JP, 75)].before_battles = function () {
    call("submarine_attack", {success: 4, card: find_card(JP, 75)})
}

cards[find_card(JP, 76)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "ground" || piece.size === 1, JP)
}

only_one_ground_unit(find_card(JP, 76))

cards[find_card(JP, 76)].before_activation = function () {
    call("attack_b29_base")
}

P.attack_b29_base = {
    _begin() {
        L.allowed_units = []
        var b29 = [B_29_1, B_29_2]
        b29.forEach(u => {
            if (unit_on_board(u) && get_distance(G.location[u], TOKYO) <= 8 || G.location[u] === CHINA_BOX) {
                set_add(L.allowed_units, u)
            }
        })
        if (L.allowed_units.length <= 0) {
            return
        }
        log(`Japan attacked B29 base:`)
        var roll = random(10)
        L.hits = roll <= 4
        log(`${roll} - ${L.hits ? "success" : "no effect"}`)
        clear_undo()
        if (!L.hits) {
            end()
        }
    },
    inactive: "apply card effect",
    prompt() {
        if (L.allowed_units.length <= 0) {
            prompt(`Operation Tsurugi: No B29 base within range.`)
            button("skip")
            return
        }
        prompt(`Operation Tsurugi: Attack one B29 base.`)
        if (L.hits) {
            L.allowed_units.forEach(action_unit)
        } else {
            button("done")
        }
    },
    skip() {
        push_undo()
        end()
    },
    done() {
        push_undo()
        end()
    },
    unit(u) {
        push_undo()
        damage_unit(u)
        L.hits = 0
    }
}

cards[find_card(JP, 77)].can_play = function () {
    return !globalThis.RTT_FUZZER
}

cards[find_card(JP, 77)].event = function () {
    call("fuel_shortage")
}

function check_fuel_shortage_data() {
    var result = []
    let location = L.target
    if (G.active_stack.length) {
        location = G.location[G.active_stack[0]]
    }
    if (has_non_n_zoi(location, 1 - R)) {
        return []
    }
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
    G.supply_cache[location] |= HEX_TEMP_FLAG1
    const queue = [location]
    const distance_map = [location, 0]
    for (var i = 0; i < queue.length; i++) {
        let item = queue[i]
        const distance = map_get(distance_map, item) + 1
        let nh_list = get_near_hexes(item)
        for (let j = 0; j < nh_list.length; j++) {
            let nh = nh_list[j]
            if (nh <= 0) {
                continue
            }
            if (has_non_n_zoi(nh, 1 - R)
                || !(get_map_data(item).edges_int & WATER << 5 * j)
                || distance >= map_get(distance_map, nh, [500])) {
                continue
            }
            queue.push(nh)
            map_set(distance_map, nh, distance)
            if (get_map_data(nh).port) {
                G.supply_cache[nh] |= HEX_TEMP_FLAG1
            }
        }
    }
    fill_overstack(JP)
    var over = L.target ? G.overstack_cache[L.target] : 0
    if (array_count(L.moved, u => pieces[u].class === "naval") < 4 &&
        array_count(G.active_stack, u => pieces[u].class === "naval") < (6 - (over >> 7))) {
        var non_selected = !G.active_stack.length
        for_each_unit_on_map((u, piece, loc) => {
            if (G.supply_cache[loc] & HEX_TEMP_FLAG1 && (piece.class === "naval" && piece.faction === JP)
                && (non_selected || loc === location)) {
                set_add(result, u)
            }
        })
    }
    var hq = [HQ_YAMAMOTO, HQ_OZAWA]
    hq.forEach(u => {
        var loc = G.location[u]
        if (G.supply_cache[loc] & HEX_TEMP_FLAG1
            && !set_has(L.moved, u)
            && (over & 1) === 0
            && (non_selected || loc === location)) {
            set_add(result, u)
        }
    })
    L.moved.forEach(u => set_delete(result, u))
    G.active_stack.forEach(u => set_delete(result, u))
    L.allowed_hexes = []
    if (G.active_stack.length && L.target && G.supply_cache[L.target] & HEX_TEMP_FLAG1) {
        L.allowed_hexes = [L.target]
    } else if (G.active_stack.length && !L.target) {
        var hq = (G.active_stack.includes(HQ_YAMAMOTO) || G.active_stack.includes(HQ_OZAWA)) + 0
        var ships_count = G.active_stack.length - hq
        L.ports.forEach(h => {
            var over = G.overstack_cache[h]
            var hex_ship_count = over >> 7
            if (G.supply_cache[h] & HEX_TEMP_FLAG1
                && (!hq || (over & 1) === 0)
                && hex_ship_count + ships_count <= 6) {
                set_add(L.allowed_hexes, h)
            }
        })
    }
    if (G.active_stack.length) {
        set_delete(L.allowed_hexes, location)
    }
    L.allowed_units = result
    if (G.active_stack.length === 0 && L.allowed_units.length === 0 && L.allowed_hexes.length === 0) {
        end()
    }
}

P.fuel_shortage = {
    _begin() {
        check_supply()
        fill_overstack(JP)
        L.move_type = STRAT_MOVE
        L.allowed_units = []
        L.allowed_hexes = []
        L.ports = []
        RESOURCE_HEX.forEach(h => {
            if (get_map_data(h).resource) {
                for_each_hex_in_range(h, 3, rh => {
                    var md = get_map_data(rh)
                    if (md.port && is_space_controlled(rh, JP) && !has_non_n_zoi(rh, AP)) {
                        set_add(L.ports, rh)
                    }
                })
            }
        })
        for_each_unit_on_map((u, piece, location) => {
            if ((piece.class === "naval" && piece.faction === JP || u === HQ_YAMAMOTO || u === HQ_OZAWA)
                && !has_non_n_zoi(location, AP)) {
                set_add(L.allowed_units, u)
            }
        })
        L.moved = []
        L.stage = 0
    },
    inactive: "apply card effect",
    prompt() {
        prompt(`Fuel Shortage: You may re-deploy the Combined Fleet HQ and up to ${5 - L.moved.length} naval units.`)
        L.allowed_units.forEach(action_unit)
        L.allowed_hexes.forEach(action_hex)
        if (L.moved.length && !G.active_stack.length) {
            button("done")
        }
    },
    done() {
        push_undo()
        end()
    },
    action_hex(hex) {
        push_undo()
        L.target = hex
        G.active_stack.forEach(u => {
            set_location(u, hex)
        })
        G.active_stack = []
        check_supply()
        check_fuel_shortage_data()
    },
    unit(u) {
        if (G.active_stack.length === 0) {
            push_undo()
        }
        L.moved.push(u)
        var piece = pieces[u]
        set_add(G.active_stack, u)
        if (is_cv_unit(piece)) {
            check_supply()
        }
        check_fuel_shortage_data()
    }
}

cards[find_card(JP, 78)].event = function () {
    call("event_unit", {unit: jp_air("t")})
}

P.event_unit = {
    _begin() {
        check_supplied_hexes(G.active)
    },
    inactive: "place unit",
    prompt() {
        if (pieces[L.unit].class === "air") {
            prompt(`${card_get_log_str(G.offensive.active_cards[0])}: Place ${unit_get_log_str(L.unit)} on any friendly, in supply, airfield.`)
        } else {
            prompt(`${card_get_log_str(G.offensive.active_cards[0])}: Place ${unit_get_log_str(L.unit)} on any friendly, in supply, port.`)
        }
        if (L.done) {
            button("done")
        } else {
            get_unit_reinforcement_hexes(L.unit).forEach(action_hex)
        }
    },
    done() {
        end()
    },
    action_hex(h) {
        push_undo()
        set_location(L.unit, h)
        L.done = 1
    }
}

cards[find_card(JP, 79)].before_unit_activation = cards[find_card(JP, 76)].before_unit_activation

cards[find_card(JP, 79)].after_unit_activation = cards[find_card(JP, 76)].after_unit_activation

cards[find_card(JP, 79)].before_activation = cards[find_card(JP, 76)].before_activation

cards[find_card(JP, 80)].event = function () {
    check_event(events.PANAMA_CANAL)
}

cards[find_card(JP, 82)].event = cards[find_card(JP, 15)].event

cards[find_card(JP, 83)].before_battle_roll = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[JP].forEach(u => {
        if (!unit_on_board(u)) {
            return
        }
        var piece = pieces[u]
        if (piece.type === "ca" || piece.type === "cl" || piece.type === "apd") {
            G.offensive.battle.strength[faction] += 2
            modifier += 2
        }
    })
    if (modifier) {
        log(`>>+${modifier} Attack strength (Long Lance Torpedoes).`)
    }
}

cards[find_card(JP, 85)].before_unit_activation = function () {
    G.offensive.logistic = cards[G.offensive.offensive_card].ops
    filter_activation_units((u, piece) => piece.class === "naval", JP)
}

cards[find_card(JP, 86)].can_play = () => has_active_naval_units(AP)

cards[find_card(JP, 86)].after_battles = function () {
    call("submarine_attack", {success: 7, card: find_card(JP, 86)})
}

P.submarine_attack = {
    _begin() {
        clear_undo()
        G.active = cards[L.card].faction
        if (L.card === DARTER_DACE) {
            G.active = JP
        }
        log(`${card_get_log_str(L.card)}:`)
        var roll = random(10)
        L.hits = 0
        if (roll <= L.success) {
            log(`${dice_get_log_str(roll, 0, cards[L.card].faction)} - Lose one naval step.`)
            L.hits = 1
        } else if (L.critical && roll <= L.critical) {
            log(`${dice_get_log_str(roll, 0, cards[L.card].faction)} - Lose two naval steps.`)
            L.hits = 2
        } else {
            log(`${dice_get_log_str(roll, 0, cards[L.card].faction)} - No effect.`)
        }
        L.allowed_units = []
        G.offensive.active_units[1 - cards[L.card].faction].forEach(u => {
            if (unit_on_board(u) && pieces[u].class === "naval" && (!set_has(G.reduced, u) || L.hits >= 2 || L.card !== DARTER_DACE)) {
                set_add(L.allowed_units, u)
            }
        })
        if (L.pre_allowed_units) {
            L.allowed_units = L.pre_allowed_units
        }
        if (L.allowed_units.length <= 0 || L.hits <= 0) {
            G.active = cards[L.card].faction
            end()
            return
        }
        while (G.async && L.allowed_units.length === 1 && L.hits) {
            this.unit(L.allowed_units[0])
        }
        if (!L.hits || !L.allowed_units.length) {
            this.done()
        }
    },
    inactive: "apply card effect",
    prompt() {
        if (L.allowed_units.length === 0 || L.hits <= 0) {
            prompt(`Submarine Attack: Done.`)
            button("done")
            return
        }
        prompt(`Submarine Attack: Assign ${L.hits} step losses to ${units_str(L.allowed_units)}.`)
        L.allowed_units.forEach(action_unit)
    },
    unit(u) {
        push_undo()
        damage_unit(u)
        if (!unit_on_board(u)) {
            set_delete(L.allowed_units, u)
        }
        L.hits -= 1
    },
    done() {
        end()
    }
}


cards[find_card(AP, 1)].can_play = function () {
    return is_space_controlled(hex_to_int(2813), JP)
}

cards[find_card(AP, 3)].event = function () {
    call("replacement_segment", {replacement_points: [undefined, undefined, 2]})
}

cards[find_card(AP, 3)].before_replacement = function () {
    L.replacable_units = L.replacable_units.filter(u => pieces[u].service === "au")
}

cards[find_card(AP, 3)].before_place_replacement = function () {
    L.allowed_hexes = L.allowed_hexes.filter(h => get_map_data(h).region === "Australia")
}

cards[find_card(AP, 4)].event = function () {
    call("place_abda")
}

P.place_abda = {
    _begin() {
        check_supplied_hexes(G.active)
        var dei = ["Java", "Borneo", "Sumatra", "Celebes"]
        L.allowed_hexes = get_unit_reinforcement_hexes(HQ_ABDA).filter(h => dei.includes(get_map_data(h).region))
    },
    inactive: "place HQ",
    prompt() {
        if (L.allowed_hexes.length <= 0) {
            button("skip")
            prompt(`Arcadia Conference: ABDA HQ can not be placed.`)
            return
        }
        prompt(`Arcadia Conference: Place ${unit_get_log_str(HQ_ABDA)}.`)
        L.allowed_hexes.forEach(action_hex)
    },
    skip() {
        push_undo()
        log(`ABDA HQ could not be placed.`)
        eliminate_permanently(HQ_ABDA)
        end()
    },
    action_hex(h) {
        push_undo()
        set_location(HQ_ABDA, h)
        end()
    }
}

cards[MATADOR].before_apply_hits = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    for (var i = 0; i < L.pool.length; i += 2) {
        var piece = pieces[L.pool[i]]
        if (piece.br && piece.class === "air") {
            L.pool[i + 1] += 2
            modifier++
        }
    }
}

cards[find_card(AP, 6)].event = function () {
    check_event(events.DOOLITLE)
}

cards[find_card(AP, 7)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", AP)
}

cards[find_card(AP, 7)].before_battle_roll = function (faction) {
    if (faction === JP || !G.offensive.battle.ground_stage) {
        return
    }
    G.offensive.battle.roll_modifiers += 2
    log(`>>+2 Merrill\`s Marauders.`)
}

cards[find_card(AP, 8)].can_play = function () {
    return G.offensive.active_units[JP].some(u => pieces[u].class !== "ground")
}

cards[find_card(AP, 9)].before_activation = function () {
    G.temp_asp = G.asp[AP][1]
    log('Allies gained 4 temporary ASPs.')
    G.asp[AP][0] += 4
}

cards[find_card(AP, 9)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE) {
        return
    }
    G.asp[AP][0] -= 4
    G.asp[AP][1] -= Math.min(G.asp[AP][1] - G.temp_asp, 4)
    delete G['temp_asp']
    var jp_battles = G.offensive.battle_hexes.filter(h => get_map_data(h).region === "Japan")
    var required_battles = false
    G.offensive.active_units[AP].forEach(u => {
        if (set_has(jp_battles, G.location[u]) && pieces[u].class === "ground" && is_faction_ground_units(G.location[u], JP)) {
            required_battles = true
        }
    })
    if (!required_battles) {
        return "At least one ground battle should be initiated at Japanese home island."
    }
}

cards[find_card(AP, 10)].event = function () {
    call("draw_from_discard", {active_card: find_card(AP, 10)})
}

only_one_ground_unit(find_card(AP, 13))

cards[find_card(AP, 15)].event = function () {
    call("replacement_segment", {replacement_points: [2]})
}

cards[find_card(AP, 16)].event = function () {
    call("us_raiders")
}

P.us_raiders = {
    _begin() {
        var hq_map = []
        L.allowed_units = []
        for_each_unit_on_map((u, piece, location) => {
            if (piece.class === "hq" && piece.service === "us") {
                map_set(hq_map, u, location)
            }
        })
        for_each_unit_on_map((u, piece, location) => {
            var range = false
            map_for_each(hq_map, (hq, hq_l) => {
                if (get_distance(location, hq_l) <= pieces[hq].cr) {
                    range = true
                }
            })
            if (range && piece.class === "air" && piece.faction === JP && get_map_data(G.location[u]).region !== "Japan") {
                set_add(L.allowed_units, u)
            }
        })
    },
    inactive: "apply card effect",
    prompt() {
        if (L.allowed_units.length > 0)
            prompt(`US Raiders: Reduce one Japanese air unit.`)
        else
            prompt(`US Raiders: No Japanese air units in range.`)
        L.allowed_units.forEach(action_unit)
    },
    unit(u) {
        push_undo()
        log(`US raiders: ${unit_get_log_str(u)}.`)
        damage_unit(u)
        end()
    }
}

cards[find_card(AP, 17)].event = function () {
    check_event(events.HUMP)
    call("repair_avg")
}

P.repair_avg = {
    _begin() {
        check_supplied_hexes(G.active)
        L.allowed_units = []
        var regions = ["NIndia", "Burma"]
        L.allowed_hexes = get_unit_reinforcement_hexes(ap_air(14)).filter(h => regions.includes(get_map_data(h).region))
        var avg_location = G.location[ap_air("avg")]
        if (set_has(G.reduced, ap_air("avg")) && (avg_location === CHINA_BOX || regions.includes(get_map_data(avg_location).region))) {
            set_add(L.allowed_units, ap_air("avg"))
        }
        var location_14 = G.location[ap_air(14)]
        if (set_has(G.reduced, ap_air(14)) && (location_14 === CHINA_BOX || regions.includes(get_map_data(location_14).region))
            || location_14 === ELIMINATED_BOX && L.allowed_hexes.length) {
            set_add(L.allowed_units, ap_air(14))
        }
    },
    inactive: "apply card effect",
    prompt() {
        if (L.allowed_units.length <= 0) {
            button("skip")
            prompt(`China Airlift: Bonus can not be used.`)
            return
        }
        prompt(`China Airlift: Add replacement step to the AVG or a 14th AF air unit.`)
        if (G.active_stack.length) {
            L.allowed_hexes.forEach(action_hex)
        } else {
            L.allowed_units.forEach(action_unit)
        }
    },
    skip() {
        push_undo()
        log(`Bonus could not be used.`)
        end()
    },
    unit(u) {
        push_undo()
        if (set_has(G.reduced, u)) {
            set_delete(G.reduced, u)
            log(`${unit_get_log_str(u)} repaired.`)
            end()
        } else {
            G.active_stack = [u]
            set_add(G.reduced, u)
        }
    },
    action_hex(h) {
        set_location(G.active_stack[0], h)
        G.active_stack = []
        end()
    }
}

cards[find_card(AP, 18)].event = function () {
    change_asp(AP, 1)
}

cards[find_card(AP, 19)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", AP)
}

cards[find_card(AP, 20)].can_play = function () {
    return true
}

cards[find_card(AP, 20)].before_activation = function () {
    if (unit_on_board(HQ_SOUTH_GHORMLEY)) {
        set_location(HQ_SOUTH_HELSEY, G.location[HQ_SOUTH_GHORMLEY])
        eliminate_permanently(HQ_SOUTH_GHORMLEY)
    } else {
        eliminate_permanently(HQ_SOUTH_GHORMLEY)
        call("event_unit", {unit: HQ_SOUTH_HELSEY})
    }
}

cards[find_card(AP, 22)].can_play = function () {
    var regions = ["Burma", "NIndia"]
    return G.offensive.active_units[JP].some(u => pieces[u].class === "ground" &&
        regions.includes(get_map_data(map_get(G.offensive.paths, u, [0, 0, 0])[2]).region))
}

cards[find_card(AP, 22)].event = function () {
    displace_to_turn(ap_army("77"), 1, true)
    call("wingate")
}

P.wingate = {
    _begin() {
        L.allowed_units = []
        var regions = ["Burma", "NIndia"]
        G.offensive.active_units[JP].forEach(u => {
            var location = map_get(G.offensive.paths, u, [0, 0, 0])[2]
            if (pieces[u].class === "ground" &&
                regions.includes(get_map_data(location).region)) {
                map_set(L.allowed_units, u, location)
            }
        })
    },
    inactive: "apply card effect",
    prompt() {
        prompt(`Orde Wingate: Cancel the activation of one ground unit.`)
        map_for_each(L.allowed_units, action_unit)
    },
    unit(u) {
        push_undo()
        var loc = G.location[u]
        set_location(u, map_get(L.allowed_units, u))
        set_delete(G.offensive.active_units[JP], u)
        map_delete(G.offensive.paths, u)
        log(`${unit_get_log_str(u)} deactivated.`)
        var ground = []
        var committed = []
        map_for_each(G.offensive.committed, (u, h) => {
            if (h === loc) {
                committed.push(u)
            }
        })
        G.offensive.active_units[G.offensive.attacker].forEach(u => {
            if (G.location[u] === loc) {
                committed.push(u)
                if (pieces[u].class === "ground") {
                    ground.push(u)
                }
            }
        })
        if (!ground.length && !committed.length) {
            set_delete(G.offensive.battle_hexes, loc)
        }
        if (!ground.length) {
            set_delete(G.offensive.landing_hexes, loc)
        }
        end()
    },
}

cards[find_card(AP, 23)].event = function () {
    check_event(events.PT_BOATS)
    G.events[events.BARGES.id] = 0
}

cards[SKIP_BOMBING].event = function () {
    change_asp(JP, -1)
}

cards[SKIP_BOMBING].before_battles = function () {
    call("skip_bombing")
}

function cache_skip_bombing() {
    clear_supply_cache(CLEAN_ATTACK_ZONE_MASK)
    for_each_unit_on_map((u, piece, location) => {
        if (is_us_unit(piece) && piece.br && piece.class === "air" && piece.type !== "lrb") {
            for_each_hex_in_range(location, piece.parenthetical ? piece.br : piece.ebr, h => {
                G.supply_cache[h] |= HEX_TEMP_FLAG1
            })
        }
    })
    G.offensive.skip_bomb_able = []
    G.offensive.active_units[JP].forEach(u => {
        var piece = pieces[u]
        if (!(piece.type === "ca" || piece.type === "cl" || piece.type === "apd")) {
            return;
        }
        var path = map_get(G.offensive.paths, u, [0, 0, 0])
        for (var i = 3; i < path.length; i++) {
            var location = path[i]
            if (location !== path[i - 1] && G.supply_cache[location] & HEX_TEMP_FLAG1) {
                set_add(G.offensive.skip_bomb_able, u)
                return
            }
        }
    })
}

P.skip_bombing = {
    _begin() {
        if (G.offensive.skip_bomb_able.length <= 1) {
            G.active = AP
        } else {
            G.active = JP
        }
    },
    inactive: "apply card effect",
    prompt() {
        if (G.offensive.skip_bomb_able.length === 0) {
            button("skip")
            prompt(`Skip Bombing Attack: No active CA, CL, or APD naval units within range.`)
            return
        }
        prompt(`Skip Bombing Attack: Apply one step loss to an active Japanese CA, CL, or APD naval unit.`)
        if (L.done) {
            button("done")
        } else {
            G.offensive.skip_bomb_able.forEach(action_unit)
        }
    },
    unit(u) {
        push_undo()
        log("Skip bombing:")
        damage_unit(u)
        L.done = 1
    },
    skip() {
        push_undo()
        G.active = AP
        log("Skip bombing: No units damaged.")
        end()
    },
    done() {
        push_undo()
        G.active = AP
        end()
    }
}

cards[find_card(AP, 25)].before_unit_activation = function () {
    if (G.active === JP) {
        return
    }
    var hq = G.offensive.active_hq[G.active]
    var supply = pieces[hq].supply
    supply |= BR_SUPPLIED_HEX
    L.possible_units = get_activatable_units(hq, supply)
    filter_activation_units((u, piece) => {
        return piece.class === "air" && (piece.service === "navy" || piece.service === "army") ||
            piece.class === "ground" && (piece.service === "navy" || piece.service === "army" || piece.service === "au")
    }, AP)
}

cards[find_card(AP, 25)].before_battle_roll = function (faction) {
    if (faction === JP || !G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.ground[AP].forEach(u => {
        if (!unit_on_board(u)) {
            return
        }
        var piece = pieces[u]
        if (piece.class === "ground" && (piece.service === "navy" || piece.service === "army")) {
            G.offensive.battle.strength[faction] -= 1
            modifier -= 1
        }
    })
    if (modifier) {
        log(`>>${modifier} Attack strength (US Reservists).`)
    }
}


cards[find_card(AP, 26)].before_battle_roll = function (faction) {
    if (faction === JP || !G.offensive.battle.ground_stage) {
        return
    }
    G.offensive.battle.roll_modifiers += 4
    log(`>>+4 Broken Army Codes.`)
}

cards[find_card(AP, 27)].event = function () {
    set_location(HQ_OZAWA, G.location[HQ_YAMAMOTO])
    eliminate_permanently(HQ_YAMAMOTO)
}

cards[find_card(AP, 28)].before_activation = function () {
    G.offensive.chronicle = []
    for_each_unit_on_map((u, piece, location) => {
        set_add(G.offensive.chronicle, location)
    })
}

cards[find_card(AP, 28)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE) {
        return
    }
    call("chronicle")

}

P.chronicle = {
    inactive: "capture unoccupied islands",
    _begin() {
        L.allowed_hexes = []
        var landing_hexes = []
        map_for_each(G.offensive.paths, (u, path) => {
            var piece = pieces[u]
            if (piece.faction === AP && piece.class === "ground" && path[0] & AMPH_MOVE) {
                set_add(landing_hexes, path[path.length - 1])
            }
        })
        landing_hexes.forEach(l => {
            if (get_map_data(l).island && !set_has(G.offensive.chronicle, l) && !is_faction_units(l, JP)
                && get_map_data(l).nh.some(nh => this.condition(nh)))
                set_add(L.allowed_hexes, l)
        })
    },
    prompt() {
        if (L.allowed_hexes.length) {
            prompt("Operation Chronicle: Choose hex to apply offensive card bonus.")
        } else {
            prompt("Operation Chronicle: Offensive card bonus can not be applied.")
        }
        button("skip")
        L.allowed_hexes.forEach(action_hex)
    },
    condition(h) {
        return get_map_data(h).island && !is_faction_units(h, JP) && is_controllable_hex(h) && is_space_controlled(h, JP)
    },
    action_hex(hex) {
        push_undo()
        var captured = []
        for_each_hex_in_range(hex, 1, h => {
            if (h !== hex && this.condition(h)) {
                capture_hex(h, AP, true)
                set_add(captured, h)
            }
        })
        log(`Offensive card bonus used for ${hex_get_log_str(hex)}, Allied captured: ${format_details(captured.length + " hexes", format_hexes(captured))}.`)
        end()
    },
    skip() {
        push_undo()
        log("Offensive card bonus skipped.")
        end()
    },
}

cards[find_card(AP, 29)].before_battle_roll = function (faction) {
    if (faction === JP || !G.offensive.battle.ground_stage) {
        return
    }
    G.offensive.battle.roll_modifiers += 1
    log(`>>+1 Artillery Support.`)
}

cards[SANDCRAB].can_play = function () {
    return events.ALASKA_OCCUPATION.keys.some(k => is_faction_units(hex_to_int(k), JP))
}

cards[SANDCRAB].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE) {
        return
    }
    if (!G.offensive.battle_hexes.some(h => get_map_data(h).region === "Alaska")) {
        return "At least one battle at Aleutian islands should be declared."
    }
}

cards[find_card(AP, 31)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class === "air", AP)
}

cards[find_card(AP, 33)].before_activation = function () {
    set_inter_service(AP, 0)
    call("build_road")
}

P.build_road = {
    inactive: "choose hex to build CBI",
    prompt() {
        if (L.done) {
            button("done")
            prompt(`Burma Road: Done.`)
            return
        } else if (!get_infrastructure_actions().length) {
            prompt(`Burma Road: Can not construct CBI.`)
            button("skip")
            return
        }
        prompt(`Burma Road: Construct CBI for no cost.`)
        get_infrastructure_actions().map(h => {
            if (h === "jarhat") {
                return JARHAT
            } else if (h === "imphal") {
                return IMPHAL
            } else {
                return LEDO
            }
        }).forEach(action_hex)
        button("skip")
    },
    action_hex(h) {
        push_undo()
        var event = ROAD_EVENTS.find(e => e.keys[0] === h)
        check_event(event)
        log(`CBI infrastructure built - ${hex_get_log_str(event.keys[0])}.`)
        L.done = 1
    },
    skip() {
        push_undo()
        log("CBI build skipped.")
        end()
    },
    done() {
        end()
    }
}

cards[find_card(AP, 33)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", AP)
}

;(function () {
    for (var i = 1; i < cards.length; i++) {
        var always_true = () => true
        const card = cards[i]
        card.c = i
        card.could_play = () => could_play(card)
        if (!card.can_play && card.hq) {
            card.can_play = () => event_hq_check(card)
        } else if (!card.can_play && card.china < 0) {
            card.can_play = () => G.events[events.CHINA_STATUS.id] > 1 && G.events[events.CHINA_STATUS.id] < 5
        } else if (!card.can_play && card.china > 0) {
            card.can_play = () => !is_china_coast_captured() && G.events[events.CHINA_STATUS.id] < 5
        } else if (!card.can_play) {
            card.can_play = always_true
        }
        if (!cards[i].event) {
            cards[i].event = always_true
        }
        if (cards[i].kamikaze) {
            cards[i].before_battles = () => call("kamikaze_attack")
            cards[i].can_play = () => check_kamikaze_playable()
        }
    }
})()

cards[find_card(AP, 34)].before_unit_activation = function () {
    filter_activation_units((u, piece) => is_commonwealth(piece), AP)
}

cards[find_card(AP, 35)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "ground" || u === NEW_ZEEL, AP)
}

cards[find_card(AP, 36)].before_battle_roll = function (faction) {
    if (faction === JP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[AP].forEach(u => {
        var piece = pieces[u]
        if (unit_on_board(u) && piece.type === "ca" && is_us_unit(piece)) {
            G.offensive.battle.strength[faction] += 2
            modifier += 2
        }
    })
    if (modifier) {
        log(`>>+${modifier} attack strength (Arleigh Burke).`)
    }
}

only_one_ground_unit(find_card(AP, 37))

cards[find_card(AP, 37)].before_battle_roll = function (faction) {
    if (faction === JP || !G.offensive.battle.ground_stage) {
        return
    }
    if (get_map_data(G.offensive.battle.battle_hex).island) {
        G.offensive.battle.roll_modifiers += 2
        log(`>>+2 Banzai Charge.`)
    }
}

cards[find_card(AP, 38)].can_play = function () {
    var hqs = []
    HQ_LIST.forEach(hq => {
        var piece = pieces[hq]
        if (G.location[hq] < LAST_BOARD_HEX && piece.faction === AP
            && get_activatable_units(hq, piece.supply).some(u => pieces[u].service === "ch")) {
            hqs.push(hq)
        }
    })
    return hqs.length === 0 || hqs.find(hq => !set_has(G.oos, hq))
}

cards[find_card(AP, 38)].before_choose_hq = function () {
    var hqs = []
    HQ_LIST.forEach(hq => {
        var piece = pieces[hq]
        if (G.location[hq] < LAST_BOARD_HEX && piece.faction === AP
            && !set_has(G.oos, hq)
            && get_activatable_units(hq, piece.supply).find(u => pieces[u].service === "ch")) {
            G.offensive.tarzan = true
            hqs.push(hq)
        }
    })
    if (hqs.length) {
        L.possible_units = hqs
    }
}

cards[find_card(AP, 38)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", AP)
}

cards[find_card(AP, 38)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE || !G.offensive.tarzan) {
        return
    }
    var cn_active = false
    G.offensive.active_units[AP].forEach(u => {
        if (pieces[u].service === "ch") {
            cn_active = true
        }
    })
    if (!cn_active) {
        return "At least one Chinese army should be activated."
    }
}

P.sextant = script(`
    eval { set_inter_service(AP, 0) }
    call build_road 
    call replacement_segment { replacement_points: [undefined, 1, undefined, 3] }
`)

cards[find_card(AP, 39)].event = function () {
    call("sextant")
}

cards[find_card(AP, 39)].before_replacement = function () {
    L.replacable_units = L.replacable_units.filter(u => (unit_on_board(u) || G.location[u] === CHINA_BOX) && !set_has(G.oos, u))
}

cards[find_card(AP, 44)].before_unit_activation = cards[find_card(AP, 35)].before_unit_activation

cards[find_card(AP, 48)].before_activation = function () {
    call("replacement_segment", {replacement_points: [undefined, undefined, undefined, 1]})
}

cards[find_card(AP, 48)].before_replacement = function () {
    L.replacable_units = L.replacable_units.filter(u => unit_on_board(u))
}

cards[find_card(AP, 48)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class !== "naval", AP)
}

cards[find_card(AP, 48)].after_unit_activation = function (u) {
    if (R === JP) {
        return
    }
    L.hq_bonus += array_count(G.offensive.active_units[R], u => pieces[u].service === "ch")
}

cards[find_card(AP, 50)].after_unit_activation = function () {
    if (R === JP || !G.inter_service[AP] || G.offensive.active_hq[AP] !== HQ_SOUTH_WEST) {
        return
    }
    var army = 0
    var naval = 0
    G.offensive.active_units[AP].forEach(au => {
        var au_piece = pieces[au]
        if (au_piece.service === "army") {
            army++
        } else if (au_piece.br || au_piece.class !== "naval") {
            naval += 2
        } else if (au_piece.class === "naval") {
            naval++
        }
    })
    L.allowed_units = L.possible_units.filter(u => {
            var piece = pieces[u]
            return !set_has(G.offensive.active_units[AP], u) &&
                (piece.service === "army" && (army > 0 || naval <= 1)
                    || piece.service === "navy" && (army <= 0 || naval > 1 || naval === 0 && !piece.br && piece.class === "naval")
                )
        }
    )
}

cards[find_card(AP, 46)].after_unit_activation = cards[find_card(AP, 50)].after_unit_activation

cards[find_card(AP, 51)].before_activation = function () {
    call("place_14_air")
}

P.place_14_air = {
    _begin() {
        check_supplied_hexes(G.active)
        L.allowed_hexes = get_unit_reinforcement_hexes(AP_AIR_14).filter(h => h === CHINA_BOX || get_map_data(h).region === "NIndia")
        if (!L.allowed_hexes.length) {
            L.allowed_hexes = get_unit_reinforcement_hexes(AP_AIR_14)
        }
        set_delete(G.reduced, AP_AIR_14)
        var avg = ap_air("avg")
        if (unit_on_board(avg) || G.location[avg] === CHINA_BOX) {
            eliminate_permanently(avg)
        }
    },
    inactive: "place unit",
    prompt() {
        prompt(`14th Air Force Offensive: Place ${unit_get_log_str(AP_AIR_14)}.`)
        if (L.allowed_hexes.length === 0) {
            button("eliminate")
        }
        if (L.done) {
            button("done")
        } else {
            L.allowed_hexes.forEach(action_hex)
        }
    },
    action_hex(h) {
        push_undo()
        set_location(AP_AIR_14, h)
        L.done = 1
    },
    done() {
        end()
    },
    eliminate() {
        push_undo()
        log(`Could not place 14th AF air unit.`)
        eliminate_permanently(AP_AIR_14)
        end()
    }
}

cards[find_card(AP, 51)].before_unit_activation = function () {
    filter_activation_units((u, piece) => piece.class === "air", AP)
}

cards[find_card(AP, 52)].event = function () {
    call("draw_from_discard", {active_card: find_card(AP, 52)})
}

cards[find_card(AP, 55)].before_battle_roll = function (faction) {
    if (faction === AP || G.offensive.battle.ground_stage) {
        return
    }
    var modifier = 0
    G.offensive.battle.air_naval[JP].forEach(u => {
        var piece = pieces[u]
        if (unit_on_board(u) && piece.class === "naval" && piece.br) {
            G.offensive.battle.strength[faction] -= 2
            modifier -= 2
        }
    })
    if (modifier) {
        log(`>>${modifier} Attack strength (The Great Marianas Turkey Shoot).`)
    }
}

cards[find_card(AP, 55)].before_pbm = function () {
    call("turkey_shoot")
}

P.turkey_shoot = {
    _begin() {
        L.allowed_units = []
        G.offensive.active_units[JP].forEach(u => {
            if (unit_on_board(u) && pieces[u].class === "air") {
                set_add(L.allowed_units, u)
            }
        })
        for_each_unit_on_map((u, piece, location) => {
            if (piece.faction === JP && piece.class === "air" && set_has(G.offensive.all_bh, location)) {
                set_add(L.allowed_units, u)
            }
        })
        G.active = AP

    },
    inactive: "apply card effect",
    prompt() {
        prompt(`The Great Marianas Turkey Shoot: Apply one step loss to a Japanese air unit.`)
        if (L.done || L.allowed_units.length === 0) {
            button("done")
        } else {
            L.allowed_units.forEach(action_unit)
        }

    },
    unit(u) {
        push_undo()
        log("The Great Marianas Turkey Shoot:")
        damage_unit(u)
        L.done = 1
    },
    done() {
        push_undo()
        end()
    }
}

cards[find_card(AP, 57)].before_unit_activation = function () {
    filter_activation_units((u, piece) => (is_commonwealth(piece) || piece.class === "air" || piece.service === "ch") && piece.service !== "du", AP)
}

cards[find_card(AP, 58)].before_unit_activation = cards[find_card(AP, 57)].before_unit_activation

cards[find_card(AP, 60)].can_play = function () {
    return G.location[B_29_1] === CHINA_BOX || G.location[B_29_2] === CHINA_BOX
}

function discard_random_card(faction) {
    if (!G.hand[faction].length) {
        log(`${side_get_log_str(faction)} hand was empty; could not discard random card.`)
        return
    }
    var i = G.hand[faction][random(G.hand[faction].length)]
    discard_card(i)
    log(`>${card_get_log_str(i)} discarded.`)
    if (i === TOJO_RESIGNS && G.turn >= 8 && !scenario_data().one_year) {
        play_event(TOJO_RESIGNS)
        change_political_will(cards[TOJO_RESIGNS].pw, cards[TOJO_RESIGNS].name)
    }
    clear_undo()
}

cards[find_card(AP, 60)].event = function () {
    discard_random_card(JP)
}

cards[DARTER_DACE].can_play = () => has_active_naval_units(JP)

cards[DARTER_DACE].before_battles = function () {
    call("submarine_attack", {success: 4, critical: 7, card: DARTER_DACE})
}

cards[KING_II].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE || G.active === JP) {
        return
    }
    if (!G.offensive.battle_hexes.find(h => get_map_data(h).region === "Philippines")) {
        return "At least one battle hex should be Philippines"
    }
}

cards[find_card(AP, 65)].before_activation = function () {
    set_inter_service(AP, 0)
}

cards[find_card(AP, 65)].before_commit_offensive = cards[KING_II].before_commit_offensive

cards[find_card(AP, 67)].can_play = function () {
    return get_distance(G.location[B_29_1], TOKYO) <= 8 || get_distance(G.location[B_29_2], TOKYO) <= 8
}

cards[find_card(AP, 67)].event = cards[find_card(AP, 60)].event


cards[find_card(AP, 68)].can_play = () => has_active_naval_units(JP)

cards[find_card(AP, 68)].after_battles = function () {
    call("submarine_attack", {success: 7, card: find_card(AP, 68)})
}

cards[find_card(AP, 69)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE || G.active === JP) {
        return
    }
    call("airborne_landing")
}

P.airborne_landing = {
    _begin() {
        L.allowed_hexes = []
        var unit = ap_army("11_d")
        if (G.location[unit] > LAST_BOARD_HEX) {
            end()
            return
        }
        if (set_has(G.offensive.active_units[AP], unit)) {
            return
        }
        var air_location = G.location[unit]
        var range = 0
        for_each_unit_on_map((u, piece, location) => {
            if (is_us_unit(piece) && piece.class === "air" && location === air_location && !set_has(G.oos, u) && range < piece.ebr) {
                range = piece.ebr
            }
        })
        if (range <= 0) {
            return
        }
        check_supply()
        for_each_hex_in_range(air_location, range, h => {
            if (!has_non_n_zoi(h, JP) && !is_faction_units(h, JP) && !is_faction_units(h, AP) && get_map_data(h).terrain > OCEAN) {
                set_add(L.allowed_hexes, h)
            }
        })
    },
    inactive: "apply card effect",
    prompt() {
        button("skip")
        prompt(`Invasion of Luzon: Place ${unit_get_log_str(ap_army("11_d"))}.`)
        L.allowed_hexes.forEach(action_hex)
    },
    skip() {
        push_undo()
        log("Airborne landing skipped.")
        end()
    },
    action_hex(h) {
        push_undo()
        log(`${unit_get_log_str(ap_army("11_d"))} landed at ${hex_get_log_str(h)}.`)
        set_location(ap_army("11_d"), h)
        capture_hex(h, AP)
        end()
    }
}

cards[find_card(AP, 70)].before_activation = function () {
    call("place_armor")
}

P.place_armor = {
    _begin() {
        check_supplied_hexes(G.active)
        var regions = ["NIndia", "Burma", "India", "Ceylon"]
        L.allowed_hexes = get_unit_reinforcement_hexes(ARMOR_BRIGADE).filter(h => regions.includes(get_map_data(h).region))
        set_delete(G.reduced, ARMOR_BRIGADE)

    },
    inactive: "place unit",
    prompt() {
        if (L.allowed_hexes.length <= 0) {
            button("eliminate")
            prompt(`Slim's Burma Offensive: Can not place ${unit_get_log_str(ARMOR_BRIGADE)}.`)
            return
        }
        prompt(`Slim's Burma Offensive: Place ${unit_get_log_str(ARMOR_BRIGADE)}.`)
        if (L.done) {
            button("done")
        } else {
            L.allowed_hexes.forEach(action_hex)
        }
    },
    action_hex(h) {
        push_undo()
        set_location(ARMOR_BRIGADE, h)
        L.done = 1
    },
    done() {
        end()
    },
    eliminate() {
        push_undo()
        log(`Could not place ${unit_get_log_str(ARMOR_BRIGADE)}.`)
        eliminate_permanently(ARMOR_BRIGADE)
        end()
    }
}

cards[find_card(AP, 70)].before_unit_activation = cards[find_card(AP, 57)].before_unit_activation

cards[find_card(AP, 72)].before_reaction = function () {
    var condition = false
    G.offensive.active_units[AP].forEach(u => {
        var target = get_unit_battle_hex(u)
        var piece = pieces[u]
        if (is_us_unit(piece) && piece.class === "naval" && piece.br && set_has(G.offensive.battle_hexes, target)
            && get_map_data(target).region === "Japan") {
            condition = true
        }
    })
    if (condition) {
        log(`Carrier raids on Japan:`)
        discard_random_card(JP)
    }
}

cards[find_card(AP, 74)].before_commit_offensive = function () {
    if (G.offensive.stage !== ATTACK_STAGE || G.active === JP) {
        return
    }
    var condition = false
    map_for_each(G.offensive.paths, (u, path) => {
        var target = path[path.length - 1]
        var piece = pieces[u]
        if (piece.class === "ground" && path[0] & AMPH_MOVE
            && get_distance(TOKYO, target) <= 10) {
            condition = true
        }
    })
    if (!condition) {
        return "Allied ground unit must make an amphibious move within 10 hexes from Tokyo."
    }
}

cards[find_card(AP, 75)].before_commit_offensive = cards[find_card(AP, 74)].before_commit_offensive


cards[find_card(AP, 76)].before_unit_activation = function () {
    if (G.active === JP) {
        return
    }
    filter_activation_units((u, piece) => piece.class !== "ground" || piece.service === "au", AP)
}

function x_craft_targets() {
    var allowed_units = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.faction === JP && piece.class === "naval"
            && !set_has(G.offensive.active_units[JP], u) && get_map_data(location).region !== "Japan"
        ) {
            set_add(allowed_units, u)
        }
    })
    return allowed_units
}

cards[find_card(AP, 78)].can_play = function () {
    return x_craft_targets().length
}

cards[find_card(AP, 78)].before_battles = function () {
    var allowed_units = x_craft_targets()
    call("submarine_attack", {success: 7, card: find_card(AP, 78), pre_allowed_units: allowed_units})
}

cards[SOVIET_INVADE].can_play = function () {
    return is_event_active(events.TOJO)
}

cards[SOVIET_INVADE].event = function () {
    capture_hex(hex_to_int(3302))
    capture_hex(hex_to_int(3303))
    update_china_status(-2, true)
}

cards[find_card(AP, 80)].event = function () {
    check_event(events.SUBMARINE_DOCTRINE)
    if (is_event_active(events.JP_ESCORTS)) {
        log(`Japan lost escort bonus.`)
        G.events[events.JP_ESCORTS.id] = 0
    }
}

cards[CARRIER_RAID].before_unit_activation = function () {
    filter_activation_units((u, piece) => is_us_unit(piece) && piece.class === "naval" && piece.br, AP)
}

/* }}} */


function prepare_game_log() {
    G.log = []
    G.capture = []
}

function future_offencive_card(card, turn) {
    var faction = cards[card].faction
    if (G.future_offensive[faction] > 0) {
        discard_card(G.future_offensive[faction])
    }
    G.future_offensive[faction] = card
    G.events[events.FUTURE_OFFENSIVE_JP.id + faction] = turn

    array_delete_item(G.discard[faction], card)
    array_delete_item(G.draw[faction], card)
    array_delete_item(G.removed[faction], card)
    array_delete_item(G.hand[faction], card)
}

function remove_card(card) {
    var faction = cards[card].faction
    discard_card(card)
    array_delete_item(G.discard[faction], card)
    array_delete_item(G.draw[faction], card)
    set_add(G.removed[faction], card)
}

function discard_card(card) {
    var faction = cards[card].faction
    array_delete_item(G.draw[faction], card)
    set_add(G.discard[faction], card)
    if (G.future_offensive[faction] === card) {
        G.future_offensive[faction] = -1
        G.events[events.FUTURE_OFFENSIVE_JP.id + faction] = 0
    } else {
        array_delete_item(G.hand[faction], card)
    }
}

function setup_jp_unit(piece, hex_id, reduced = false) {
    var hex = hex_to_int(hex_id)
    if (hex < LAST_BOARD_HEX && is_controllable_hex(hex) && pieces[piece].faction === JP) {
        capture_hex(hex, JP)
    } else if (hex < LAST_BOARD_HEX && is_controllable_hex(hex) && pieces[piece].faction === AP) {
        capture_hex(hex, AP)
    }
    G.location[piece] = hex
    if (reduced) {
        set_add(G.reduced, piece)
    } else {
        set_delete(G.reduced, piece)
    }
}


/* HOOKS */

function on_setup(scenario, options) {

    G.sid = SCENARIO_DATA.find(s => s.name === scenario).id
    G.active = JP
    G.redo_count = 0
    G.turn = 1
    G.passes = [0, 0]
    G.removed = [[], []] // removed one-time events
    G.hand = [[], []]
    G.future_offensive = [-1, -1]
    G.discard = [[], []]
    G.asp = [[7, 0], [0, 0]]
    G.active_stack = []
    G.inter_service = [0, 0]
    G.wie = 3
    G.china_divisions = 12
    G.burma_road = 0
    G.political_will = 0

    G.location = [0]
    G.reduced = []
    G.oos = []
    G.reinforcements = [0, 0]
    G.strategic_warfare = 0
    G.capture = []
    G.garr_elim = []
    G.draw_counter = [0, 0]
    G.events = []
    G.not_delayed = []
    Object.keys(events).forEach(k => G.events[events[k].id] = 0)
    G.surrender = Array(Object.keys(nations).length).fill(0)
    G.surrender[nations.MARSHALL.id] = 1 //only nation under JP control
    G.b29u = 0
    G.control = bit_init(get_map_control_bits())
    G.control.fill(~0) // initialize to all AP control
    G.supply_cache = Array(CHINA_BOX).fill(0)
    G.supply_cache_id = 0
    G.pow = 0
    G.captured_once = []

    if (options.express) {
        G.async = 1
    }
    for (var i = 1; i < LAST_BOARD_HEX; i++) {
        if (is_controllable_hex(i) && ["JMandates", "Korea", "Manchuria", "China", "Formosa", "Indochina", "Caroline", "Marshall", "Japan"].includes(get_map_data(i).region)) {
            capture_hex(i, JP)
        }
    }
    capture_hex(hex_to_int(3606), JP)
    capture_hex(hex_to_int(2709), AP)
    reset_offensive()
    construct_decks()
    for (var i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        G.location[i] = NON_PLACED_BOX
        if (piece.start) {
            G.location[i] = hex_to_int(piece.start)
            if (piece.start_reduced) {
                set_add(G.reduced, i)
            }
        }
    }

    scenario_data().setup(options)
}

function get_garrison_count() {
    if (G.china_divisions > 8) {
        return 3
    } else if (G.china_divisions > 4) {
        return 2
    }
    return 1
}

function on_view(sherlock) {
    if (L.P && P[L.P] && P[L.P].on_view) {
        return P[L.P].on_view()
    }
    return create_view(sherlock)
}

function create_view(sherlock) {
    V.active = G.active
    V.turn = G.turn
    V.sid = G.sid
    V.location = G.location
    V.removed = G.removed
    V.discard = G.discard
    V.reduced = G.reduced
    V.political_will = G.political_will
    V.inter_service = G.inter_service
    V.wie = G.wie
    V.passes = G.passes
    V.asp = G.asp
    V.captured_once = G.captured_once
    V.violations = []

    V.non_control = G.non_control
    V.capture = G.capture
    V.control = G.control
    V.oos = G.oos
    V.b29u = G.b29u
    V.hand = []
    V.pow = G.pow
    V.future_offensive = [-1, -1]
    V.active_stack = G.active_stack
    V.surrender = G.surrender
    V.events = G.events
    V.garr_elim = G.garr_elim
    V.draw_counter = G.draw_counter
    V.reinforcements = G.reinforcements
    V.burma_road = G.burma_road
    V.china_divisions = G.china_divisions
    V.offensive = copy_offensive(G.offensive)
    V.move_type = L.move_type
    if (G.offensive.battle.battle_hex) {
        set_add(V.offensive.battle_hexes, G.offensive.battle.battle_hex)
    }
    V.offensive.damaged = G.offensive.battle && G.offensive.battle.damaged && G.offensive.battle.damaged[R] ? G.offensive.battle.damaged[R] : []
    V.garrison = []
    var div_count = get_garrison_count()
    G.offensive.battle_hexes.forEach(h => {
        var city = get_map_data(h).city
        if ((city === CHINESE_CITY || city === JAPANESE_CITY && !set_has(G.garr_elim, h)) && is_space_controlled(h, JP)) {
            map_set(V.garrison, h, city === JAPANESE_CITY ? 0 : div_count)
        }
    })

    if (sherlock || R === JP) {
        V.hand[JP] = G.hand[JP].slice()
        G.offensive.draw[JP].forEach(c => V.hand[JP].push(c))
        V.future_offensive[JP] = G.future_offensive[JP]
    } else {
        V.hand[JP] = G.hand[JP].length + G.offensive.draw[JP].length
    }
    if (sherlock || R === AP) {
        V.hand[AP] = G.hand[AP].slice()
        G.offensive.draw[AP].forEach(c => V.hand[AP].push(c))
        V.future_offensive[AP] = G.future_offensive[AP]
    } else {
        V.hand[AP] = G.hand[AP].length + G.offensive.draw[AP].length
    }
}


function action_card(c) {
    action("card", c)
}

function action_unit(p) {
    action("unit", p)
}

function unselect_unit(p) {
    if (!globalThis.RTT_FUZZER) {
        action("unit", p)
        if (!V.unselect) {
            V.unselect = []
        }
        set_add(V.unselect, p)
    }
}

function action_hex(p) {
    if (p < TUNNEL_BOX) {
        action("action_hex", p)
    }
}

function action_box(p) {
    action("turn_box", p)
}

function reset_offensive() {
    G.offensive = {
        type: OC,
        attacker: JP,
        active_cards: [],
        amp_mod: [],
        offensive_card: -1,
        counter_offensive_card: -1,
        intelligence: SURPRISE,
        stage: EVENT_STAGE,
        logistic: 0,
        naval_move_distance: 0,
        ground_move_distance: 0,
        ground_pbm: [],
        active_hq: [],
        organic: [],
        draw: [[], []],
        r_asp: 0,
        active_units: [[], []],
        paths: [],
        battle_hexes: [],
        landing_hexes: [],
        committed: [],
        battle_names: [],
        barges: 0,
        retreat: [],
        zoi_intelligence_modifier: false,
        battle: {},
    }
}


function construct_decks() {
    G.draw = [[], []]

    for (var c = 1; c < cards.length; ++c) {
        if (cards[c].faction) {
            G.draw[AP].push(c)
        } else {
            G.draw[JP].push(c)
        }

    }
}

function draw_card(side, to_hand = true) {
    if (G.draw[side].length <= 0) {
        G.draw[side] = G.discard[side]
        G.discard[side] = []
    }
    var i = random(G.draw[side].length)
    var c = G.draw[side][i]
    array_delete(G.draw[side], i)
    if (to_hand) {
        G.hand[side].push(c)
    }
    return c
}

function draw_specific_card(card) {
    var card_data = cards[card]
    array_delete_item(G.draw[card_data.faction], card)
    G.hand[card_data.faction].push(card)
    return card
}

function eliminate_permanently(unit) {
    if (G.location[unit] === PERM_ELIMINATED || G.location[unit] === NOT_USED) {
        return
    }
    log(`>${unit_get_log_str(unit)} removed from the game.`)
    set_location(unit, PERM_ELIMINATED)
    set_delete(G.reduced, unit)
    set_delete(G.oos, unit)
}

function eliminate(unit, no_log = false) {
    var piece = pieces[unit]
    if (is_event_active(events.AUSTRALIA_SURRENDER) && piece.service === "au") {
        eliminate_permanently(unit)
        return
    }
    var size = get_overstack_size(unit)
    var location = G.location[unit]
    if (is_overstack_cache_init(piece.faction) && (location <= LAST_BOARD_HEX || location === CHINA_BOX)) {
        G.overstack_cache[location] -= size
    }
    if (piece.class === "hq" && !piece.notreplaceable) {
        displace_to_turn(unit, 1)
        return
    }
    if (!no_log) {
        log(`>${unit_get_log_str(unit)} eliminated.`)
    }
    G.location[unit] = ELIMINATED_BOX
    set_delete(G.reduced, unit)
    set_delete(G.oos, unit)
}

function damage_unit(unit, no_log) {
    if (set_has(G.reduced, unit)) {
        eliminate(unit, no_log)
    } else {
        reduce_unit(unit, no_log)
    }
}

function reduce_unit(unit, no_log = false) {
    if (!no_log) {
        log(`>${unit_get_log_str(unit)} reduced.`)
    }
    set_add(G.reduced, unit)
}

function get_year() {
    var t = G.turn + 1
    return (t - (t % 3)) / 3 + 1941
}

function get_year_season() {
    var d = (G.turn + 1) % 3
    return SEASONS[d]
}

P.play_default_event = script(`
    eval {
        play_event(L.c)
    }
    eval {
        if (cards[L.c].isr_rivalry) {
            set_inter_service(1 - cards[L.c].faction, 1)
        }
        if (cards[L.c].isr_agreement) {
            set_inter_service(cards[L.c].faction, 0)
        }
        if (cards[L.c].pw) {
            change_political_will(cards[L.c].pw, cards[L.c].name)
        }
        if (cards[L.c].wie) {
            change_wie(cards[L.c].wie[get_year() - 1942], cards[L.c].cause)
        }
        if (cards[L.c].china && L.c !== SOVIET_INVADE) {
            update_china_status(cards[L.c].china)
        }
    }
    goto end_action
`)

function set_inter_service(faction, rivalry) {
    if (G.inter_service[faction] && !rivalry) {
        log(`${side_get_log_str(faction)} Inter-Service agreement.`)
        G.inter_service[faction] = 0
    } else if (!G.inter_service[faction] && rivalry) {
        log(`${side_get_log_str(faction)} Inter-Service rivalry active.`)
        G.inter_service[faction] = 1
    }
}

function reshuffle() {
    if (G.discard[AP].includes(SOVIET_INVADE)) {
        log(`Allied deck reshuffled due to ${card_get_log_str(SOVIET_INVADE)}.`)
        G.draw[AP].push(...G.discard[AP])
        G.discard[AP] = []
    }
    if (G.discard[JP].includes(TOJO_RESIGNS)) {
        log(`Japanese deck reshuffled due to ${card_get_log_str(TOJO_RESIGNS)}.`)
        G.draw[JP].push(...G.discard[JP])
        G.discard[JP] = []
    }
}


function check_jp_resources_event() {
    if (get_jp_resources() <= 3 && G.turn >= 5 && G.sid !== SOUTH_PACIFIC_SCENARIO && G.sid !== BURMA_SCENARIO) {
        check_event(events.JAPAN_LACK_OF_RESOURCES)
    }
}

function check_event(event) {
    if (is_event_active(event)) {
        return false
    }
    G.events[event.id] = G.turn
    if (event.pw) {
        change_political_will(event.pw, event.cause)
    }
    return true
}

function track_event(event) {
    if (is_event_active(event)) {
        return false
    }
    if (!G.events[event.id]) {
        G.events[event.id] = [G.turn]
    } else if (!Array.isArray(G.events[event.id])) {
        G.events[event.id] = [G.events[event.id], G.turn]
    } else {
        G.events[event.id].push(G.turn)
    }
    if (event.pw) {
        change_political_will(event.pw, event.cause)
    }
    return true
}

function check_occupation(apply_pw = false, turn) {
    check_units()
    check_occupation_region(events.ALASKA_OCCUPATION, apply_pw, turn)
    check_occupation_region(events.HAWAII_OCCUPATION, apply_pw, turn)
}

function check_occupation_region(event, apply_pw = false, turn) {
    var result = event.keys.some(k => is_faction_units(hex_to_int(k), JP))
    var map_value = G.events[event.id]
    var occupied_for = (turn - map_value) + 1
    if (!result && map_value > 0 && occupied_for <= event.turns_to_control) {
        G.events[event.id] = 0
        log(`Timer to ${event.cause} reset.`)
    } else if (apply_pw && result && map_value && occupied_for === event.turns_to_control) {
        change_political_will(event.pw, event.cause)
        G.surrender[event.nation.id] = G.turn
    } else if (result && map_value <= 0) {
        G.events[event.id] = turn
        log(`Started ${event.cause}.`)
    }
}

function check_alaska_occupation(apply_pw = false) {
    var event = events.ALASKA_OCCUPATION
    var event_hexes = events.ALASKA_OCCUPATION_HEXES
    var occupied_for = (G.turn - G.events[event.id]) + 1
    if (G.events[event.id] && occupied_for > event.turns_to_control) {
        return
    }
    var result = event.keys.map(k => is_faction_units(hex_to_int(k), JP) ? 1 : 0)
    var map_value = G.events[event_hexes.id]
    var occupation_map = 0
    var min = 0
    for (var i = event.keys.length - 1; i >= 0; i -= 1) {
        var current = (map_value >> (i * 4)) % 16
        var md = get_map_data(hex_to_int(event.keys[i]))
        if (current && !result[i]) {
            log(`Occupation of ${md.name} stopped.`)
            current = 0
        } else if (!current && result[i]) {
            log(`Occupation of ${md.name} started.`)
            current = G.turn
        }
        occupation_map = (occupation_map << 4) + current
        if (current && current < min || min === 0) {
            min = current
        }
    }
    G.events[event_hexes.id] = occupation_map
    G.events[event.id] = min
    occupied_for = (G.turn - min) + 1
    if (apply_pw && result && min && occupied_for === event.turns_to_control) {
        change_political_will(event.pw, event.cause)
    }
}


function change_political_will(diff, cause) {
    if (diff === 0) {
        return
    }
    G.political_will = Math.max(G.political_will + diff, 0)
    G.political_will = Math.min(G.political_will, 10)
    if (diff > 0) {
        diff = "+" + diff
    }
    log(`PW to ${G.political_will} (${diff}) - ${cause}.`)
}

function change_wie(diff, cause) {
    if (diff === undefined) {
        log(`No change to WiE.`)
        return
    }
    G.wie = Math.max(G.wie + diff, 0)
    G.wie = Math.min(G.wie, G.sid === SOUTH_PACIFIC_SCENARIO ? 7 : 10)
    if (diff > 0) {
        diff = "+" + diff
    }
    log(`WiE to ${get_wie_level()} (${3 - G.wie}), ${cause} (${diff < 0 ? "+" : ""}${-diff}).`)
}


function displace_to_turn(unit, turns, not_delayed) {
    if (pieces[unit].b29) {
        turns = 1
    }
    if (pieces[unit].notreplaceable) {
        log(`>${unit_get_log_str(unit)} not replaceable, could not be displaced to turn box.`)
        eliminate(unit)
        return
    }
    if (G.turn + turns > 12 || G.sid === SOUTH_PACIFIC_SCENARIO && G.turn + turns > 6 || G.sid === BURMA_SCENARIO && G.turn + turns > 9) {
        log(`>${unit_get_log_str(unit)} should be displaced to turn box ${G.turn + turns} but permanently eliminated instead.`)
        if (pieces[unit].class === "hq") {
            set_location(unit, TURN_BOX + 13)
        } else {
            set_location(unit, PERM_ELIMINATED)
        }
    } else {
        log(`>${unit_get_log_str(unit)} to turn box ${G.turn + turns}.`)
        set_location(unit, TURN_BOX + G.turn + turns)
        if (not_delayed) {
            set_add(G.not_delayed, unit)
        }
    }
}

function check_sudden_death() {
    if (G.sid !== SOUTH_PACIFIC_SCENARIO) {
        return
    }
    var check = [0, 0]
    HQ_LIST.forEach(u => {
        if (unit_on_board(u) && u !== HQ_CENTRAL_PACIFIC) {
            check[pieces[u].faction]++
        }
    })
    if (check[JP] <= 0) {
        finish(AP, "Allied Victory - All Japanese HQ displaced.")
        return true
    } else if (check[AP] <= 0) {
        finish(JP, "Japanese Victory - All Allies HQ displaced.")
        return true
    }
    return false
}

function unit_on_board(unit) {
    return G.location[unit] < LAST_BOARD_HEX
}

function into_turn_draw(faction) {
    if (G.draw_counter[faction] >= 3) {
        log(`${side_get_log_str(faction)} has already drawn 3 cards; draw skipped.`)
        call("draw_limit")
        return
    }
    G.draw_counter[faction]++
    G.offensive.draw[faction].push(-1)
}

function resolve_into_turn_draw(faction) {
    var count = array_count(G.offensive.draw[faction], c => c <= 0)
    if (count <= 0) {
        return
    }
    G.offensive.draw[faction] = G.offensive.draw[faction].filter(c => c >= 0)
    var cards = []
    for (var i = 0; i < count; i++) {
        log(`${side_get_log_str(faction)} drew additional card.`)
        var card = draw_card(faction, false)
        cards.push(card)
        G.offensive.draw[faction].push(card)
    }
    clear_undo()
    call("review_drew", {cards})
}

P.draw_limit = {
    inactive: "check limits",
    prompt() {
        prompt(`You already drew 3 cards at turn ${G.turn}. No additional draw possible.`)
        button("confirm")
    },
    confirm() {
        end()
    },
}

P.review_drew = {
    _begin() {
        if (!L.cards || L.cards.length === 0) {
            end()
            return
        }
        G.active = cards[L.cards[0]].faction
    },
    inactive: "review cards",
    prompt() {
        prompt(`Review new drawn cards: ${format_cards(L.cards)}.`)
        button("done")
    },
    done() {
        end()
    },
}

function commit_into_turn_draw() {
    resolve_into_turn_draw(JP)
    resolve_into_turn_draw(AP)
    G.offensive.draw[AP].forEach(c => G.hand[AP].push(c))
    G.offensive.draw[JP].forEach(c => G.hand[JP].push(c))
    G.offensive.draw = [[], []]
}

function capture_hex(hex, side = G.active, no_log = false) {
    if (side === AP && is_event_active(events.TOKYO_EXPRESS) === hex) {
        log(`>Tokyo express marker removed.`)
        G.events[events.TOKYO_EXPRESS.id] = 0
    }
    if (hex > LAST_BOARD_HEX) {
        return
    }

    var md = get_map_data(hex)
    if (md.control_bit < 0) {
        return
    }

    if (G.non_control && G.non_control.includes(hex)) {
        set_delete(G.non_control, hex)
        if (!no_log) {
            log(`>Allies captured ${int_to_hex(hex)}.`)
        }
        return
    }

    var control = bit_get(G.control, md.control_bit)
    if (side === AP && control === JP) {
        if (md.region === "NIndia" && check_nation_controlled(nations.INDIA, JP)) {
            india_stable()
        } else if (md.city === JAPANESE_CITY) {
            set_add(G.garr_elim, hex)
        }
        bit_set(G.control, md.control_bit, AP)
        if (!no_log) {
            log(`>Allies captured ${hex_get_log_str(hex)}.`)
        }
        if (md.resource) {
            check_jp_resources_event()
        }
    } else if (side === JP && control === AP) {
        bit_set(G.control, md.control_bit, JP)
        if (!no_log) {
            log(`>Japan captured ${hex_get_log_str(hex)}.`)
        }
    } else {
        return
    }
    if (md.named) {
        set_toggle(G.capture, hex)
    }
}

function get_hand(side) {
    if (G.events[events.FUTURE_OFFENSIVE_JP.id + side] < G.turn && G.future_offensive[side] > 0 && (G.hand[side].length || G.offensive.draw[side].length > 0)) {
        var result = G.hand[side].slice()
        result.push(G.future_offensive[side])
        return result
    } else {
        return G.hand[side]
    }
}

function military_card(c) {
    activate_card(c)
    G.offensive.type = EC
    var card = cards[c]
    if (Number.isInteger(card.logistic)) {
        G.offensive.logistic = cards[c].logistic
    }
    if (card.intelligence) {
        G.offensive.intelligence = card.intelligence
    }
    if (cards[c].draw) {
        into_turn_draw(cards[c].faction)
    }
}

function play_counter_offensive(c) {
    play_reaction(c)
    G.offensive.counter_offensive_card = c
    if (cards[c].logistic) {
        G.offensive.logistic = cards[c].logistic
    }
}

function play_reaction(c) {
    play_event(c)
    if (cards[c].intelligence && G.offensive.intelligence !== AMBUSH && G.offensive.intelligence !== cards[c].intelligence) {
        G.offensive.intelligence = cards[c].intelligence
        log(`#IIntelligence to ${get_named_intelligence(G.offensive.intelligence)}`)
    }
}

function get_named_intelligence(int) {
    if (int === SURPRISE) {
        return "Surprise"
    } else if (int === AMBUSH) {
        return "Ambush"
    } else {
        return "Intercept"
    }
}

function play_event(c, log_name) {
    var faction = cards[c].faction
    log_name = log_name || (![POLITICAL, RESOURCE].includes(cards[c].type))
    if (G.future_offensive[faction] === c) {
        log(`Revealed FO card.`)
    }
    if (cards[c].type === MILITARY) {
        log(`Played for ${cards[c].ops} EC.`)
    } else {
        log(`Played${(log_name ? " " + card_get_log_str(c) : "")} for event.`)
    }

    if (cards[c].draw) {
        into_turn_draw(faction)
    }
    G.offensive.active_cards.push(c)
    discard_card(c)
    if (cards[c].type === MILITARY) {
        military_card(c)
    } else {
        cards[c].event()
    }
    if (cards[c].remove) {
        set_add(G.removed[faction], c)
        set_delete(G.discard[faction], c)
    } else {
        set_add(G.discard[faction], c)
    }
}

function activate_card(c) {
    var faction = cards[c].faction
    G.offensive.active_cards.push(c)
    G.offensive.offensive_card = c
    if (G.future_offensive[faction] === c) {
        log(`${side_get_log_str(faction)} revealed FO card.`)
    }
    discard_card(c)
    set_add(G.discard[faction], c)
    G.offensive.attacker = faction
    if (cards[c].faction === JP && cards[c].ops >= 3 && is_event_active(events.BARGES)) {
        G.offensive.barges = 2
    }
    G.offensive.naval_move_distance = (cards[c].ops * 5)
    G.offensive.ground_move_distance = (cards[c].ops * 2)
    G.offensive.air_move_distance = (cards[c].ops)
    G.offensive.logistic = cards[c].ops
}

function bombing(u, supplied_air_base, close_air_base) {
    var result = random(10)
    var success_rate = 9 - (set_has(G.reduced, u) ? 4 : 0)
    var damaged = result >= 9 && !close_air_base
    var modifier = 0
    log(`${unit_get_log_str(u)} strategic bombing (${close_air_base ? "Air" : "No air"} base within range of Tokyo):`)
    if (is_event_active(events.INTERCEPTORS) && !supplied_air_base) {
        log(`+1 High altitude interceptors.`)
        modifier++
    }
    var success = result + modifier < success_rate
    log(`${dice_get_log_str(result, modifier, AP)} < ${success_rate} (${success ? "SUCCESS" : "FAILED"}).`)
    if (damaged) {
        damage_unit(u)
    }
    G.b29u |= B29_BOMBED << pieces[u].b29
    if (success) {
        G.strategic_warfare++
        track_event(events.STRAT_BOMBING)
    }
    clear_undo()
    return success
}


function get_service_reinf_hex() {
    return G.active === AP ? AP_REINF : JP_REINF
}

function change_asp(faction, count) {
    var size = G.asp[faction][0]
    if (size + count <= 0) {
        G.asp[faction][0] = 1
    } else {
        G.asp[faction][0] += count
    }
    if (size !== G.asp[faction][0]) {
        log(`${(count < 0) ? ">" : ""}${side_get_log_str(faction)} ASP changed to ${G.asp[faction][0]} (${count}).`)
    }
}

function print_reinforcements() {
    var reinf = L.replacement_points
    var string = ""
    if (reinf[NAVAl_REP]) {
        string += `${G.active === AP ? "US Naval" : "Naval"}: ${reinf[NAVAl_REP]}`
    }
    if (reinf[COMMONWEALTH_REP]) {
        string += `, Commonwealth: ${reinf[COMMONWEALTH_REP]}`
    }
    if (reinf[AIR_REP]) {
        string += `, Air: ${reinf[AIR_REP]}`
    }
    if (reinf[GROUND_REP]) {
        string += `, Ground: ${reinf[GROUND_REP]}`
    }
    if (reinf[CHINESE_REP]) {
        string += `, China: ${reinf[CHINESE_REP]}`
    }
    if (L.divisions >= 0) {
        string += ", Divisions from China: " + L.divisions
    }
    if (string.startsWith(", ")) {
        string = string.replace(", ", "")
    }
    return string
}



/* }}} */
/* {{{ js/server/query.js */
function on_static_view() {
    return {
        original_control: scenario_data().original_control
    }
}

function on_query(q, params) {
    if (q === "combat") {
        return combat_query(params)
    }
    if (q === "original_control") {
        return {original_control: scenario_data().original_control}
    }
}

function vp_query() {
    return get_victory()
}

function combat_query(battle) {
    // we could corrupt G, so make a copy to work on
    var save_G = G
    G = object_copy(G)

    var battle_hex = G.offensive.battle_names[battle]
    if (!set_has(G.offensive.battle_hexes, battle_hex)) {
        create_battle_hex(battle_hex)
    }
    G.log = []
    var result = {
        naval_cf: [],
        naval_distant_hits: [],
        naval_rm: [],
        naval_log: [],
        ground_cf: [],
        ground_rm: [],
        ground_log: [],
        battle_hex: G.offensive.battle_names[battle],
        battle_name: battle,
    }

    G.offensive.battle = {battle_hex}
    prepare_battle()
    result.air_naval = G.offensive.battle.air_naval
    G.log = []
    prepare_attack(JP)
    get_battle_modifiers(JP)
    result.naval_cf = G.offensive.battle.strength
    result.naval_rm[JP] = G.offensive.battle.roll_modifiers
    result.naval_distant_hits[JP] = G.offensive.battle.distant_hits
    result.naval_log[JP] = G.log
    G.log = []
    prepare_attack(AP)
    get_battle_modifiers(AP)
    result.naval_rm[AP] = G.offensive.battle.roll_modifiers
    result.naval_distant_hits[AP] = G.offensive.battle.distant_hits
    result.naval_log[AP] = G.log
    G.log = []
    prepare_ground_battle()
    result.ground = G.offensive.battle.ground
    G.log = []
    prepare_attack(JP)
    get_battle_modifiers(JP)
    result.ground_cf = G.offensive.battle.strength
    result.ground_rm[JP] = G.offensive.battle.roll_modifiers
    result.ground_log[JP] = G.log
    G.log = []
    prepare_attack(AP)
    get_battle_modifiers(AP)
    result.ground_rm[AP] = G.offensive.battle.roll_modifiers
    result.ground_log[AP] = G.log

    // restore saved G
    G = save_G

    return result
}

/* }}} */
/* {{{ js/server/scenario_setup.js */
const SCENARIO_SETUP = [
    {
        id: SOUTH_PACIFIC_SCENARIO,
        setup: setup_scenario_south_pacific,
        deal_cards: S_P_deal_cards,
        replacement_points: get_S_P_replacement_points,
    },
    {
        id: FULL_CAMPAIGN_SCENARIO,
        setup: setup_scenario_1941,
    },
    {
        id: SHORT_CAMPAIGN_SCENARIO,
        setup: setup_scenario_1942,
    },
    {
        id: EVEN_SHORT_CAMPAIGN_SCENARIO,
        setup: setup_scenario_1943,
    },
    {
        id: YEAR_1942_SCENARIO,
        setup: setup_scenario_1942,
    },
    {
        id: YEAR_1943_SCENARIO,
        setup: setup_scenario_1943,
    },
    {
        id: 9,
        setup: setup_scenario_1944,
    },
    {
        id: YEAR_1942_1943_SCENARIO,
        setup: setup_scenario_1942,
    },
    {id: 7, setup: setup_scenario_1943},
    {id: 4, setup: setup_scenario_1942},
    {
        id: BURMA_SCENARIO,
        setup: setup_scenario_burma,
        deal_cards: B_F_W_deal_cards,
        replacement_points: get_B_F_W_replacement_points,
    },
]

SCENARIO_DATA.forEach(s => {
    var setup = SCENARIO_SETUP.find(ss => ss.id === s.id)
    s.replacement_points = setup.replacement_points ? setup.replacement_points : get_replacement_points
    s.deal_cards = setup.deal_cards ? setup.deal_cards : deal_cards
    s.setup = setup.setup
})

const SCENARIOS = SCENARIO_DATA.map(s => s.name)

exports.default_scenario = "South Pacific"

function setup_scenario_burma() {
    G.draw = [[], []]
    G.removed = [[], []]
    G.discard = [[], []]
    for_each_card((i, card) => {
        if (scenario_data().has_card(i)) {
            G.draw[card.faction].push(i)
        }
    })

    var removed = []
    for (var i = 1; i < cards.length; i++) {
        var faction = cards[i].faction
        if (!set_has(G.draw[faction], i)) {
            set_add(removed, i)
        }
    }

    while (G.hand[AP].length < 3) {
        draw_card(AP)
    }

    while (G.hand[JP].length < 2) {
        draw_card(JP)
    }
    remove_card(DOOLITLE_RAID)

    for_each_unit(u => G.location[u] = NOT_USED)

    //17.11.5. Burma has already surrendered; India and China have not yet surrendered.
    var surrender = [nations.BURMA]
    surrender.forEach(n => {
        G.surrender[n.id] = 1
        set_control_over_nation(n)
    })
    capture_hex(hex_to_int(1912), JP)
    capture_hex(hex_to_int(1809), JP)
    capture_hex(hex_to_int(2112), JP)
    G.reduced = []

    //AP Setup  (same order as the setup table found in the rules p44)
    setup_jp_unit(ap_air("14"), 2104)
    G.location[ap_air("14_lrb")] = CHINA_BOX
    setup_jp_unit(ap_air("10_lrb"), 1805)
    setup_jp_unit(find_piece("indomitable"), 1307)
    setup_jp_unit(find_piece("warspite"), 1307)
    setup_jp_unit(HQ_SEAC, 1805)
    setup_jp_unit(ap_army("33"), 1905)
    setup_jp_unit(ap_air("seac"), 1905)
    setup_jp_unit(ap_air("seac_lrb"), 1905)
    setup_jp_unit(find_piece("london"), 1307)
    setup_jp_unit(ap_army("1_ind"), 2205, true)
    setup_jp_unit(ap_army("7"), 2006)
    setup_jp_unit(ap_army("15"), 2006)
    setup_jp_unit(ap_army("4_ind"), 2105)

    setup_jp_unit(ap_army("5_cn"), 2205)
    setup_jp_unit(ap_army("6_cn"), 2407, true)
    setup_jp_unit(ap_army("66_cn"), 2407, true)

    //jp setup (same order as the setup table found in the rules p44)
    setup_jp_unit(jp_army("28"), 2007)
    setup_jp_unit(jp_air("5"), 2008, true)
    setup_jp_unit(jp_army("37"), 2008, true)
    setup_jp_unit(find_piece("kamikaze"), 2008)
    setup_jp_unit(jp_air("28"), 2012)
    setup_jp_unit(jp_army("15"), 2106)
    setup_jp_unit(jp_air("9"), 2110)
    setup_jp_unit(jp_army("33"), 2206)
    setup_jp_unit(HQ_JP_SOUTH, 2212)
    setup_jp_unit(jp_army("38"), 2305, true)
    setup_jp_unit(jp_air("8"), 2409)
    setup_jp_unit(find_piece("zuiho"), 2015)
    setup_jp_unit(find_piece("junyo"), 2015)
    setup_jp_unit(find_piece("nagato"), 2015)

    //reinforcements
    setup_jp_unit(jp_army("29"), int_to_hex(NON_PLACED_BOX), true)
    setup_jp_unit(ap_air("20_bc"), int_to_hex(NON_PLACED_BOX))

    for (var i = 1; i < pieces.length; i++) {
        if (G.location[i] === NON_PLACED_BOX && pieces[i].reinforcement) {
            G.location[i] = TURN_BOX + pieces[i].reinforcement
        }
    }

    G.turn = 6
    G.political_will = 4
    G.asp[JP] = [1, 0]
    G.asp[AP] = [1, 0]
    G.wie = 3

    //17.11.21. Japanese Replacements: Japanese begin the game with 2 air
    //replacements, 1 Ground taken from China per turn (optional)
    //plus Air steps per event card, no naval replacements
    G.reinforcements = [0, 2]
    G.events[events.CHINA_STATUS.id] = 2
    G.inter_service = [1, 1]
    G.china_divisions = 8

    //17.11.14. Ledo and Imphal infrastructure have not yet been completed,
    //Jarhat infrastructure is complete and treated as strategic trans-
    //port routes.
    G.events[events.JARHAT_ROAD.id] = 1
    G.events[events.HUMP.id] = 1 //Burma Road: Hump Closed
    G.events[events.KWAI_RIVER_BRIDGE.id] = 2
    G.events[events.DOOLITLE] = 2// 17.11.22. Doolittle Raid has occurred meeting the condition for the Doolittle Reprisal card.

    prepare_game_log()
    log_scenario()
    log(`@Turn ${G.turn} -- ${get_year_season()} ${get_year()}`)
    call("burma_choose_offensive")
}

function log_scenario() {
    log(`!Empire of the Sun\n${scenario_data().name}`)
}

function setup_scenario_1941(options) {
    if (options.historical) {
        G.options = {historical: true}
    }
    draw_specific_card(find_card(JP, 1))
    draw_specific_card(find_card(JP, 2))
    prepare_game_log()
    log("!Empire of the Sun\nThe Pacific War 1941-1945")
    call("scenario_1941")
}

function setup_scenario_1942(options) {
    if (options.historical) {
        G.options = {historical: true}
    }

    for (var i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        if (piece.reinforcement !== 2) {
            continue
        }
        if (piece.faction) {
            G.location[i] = DELAYED_BOX
        }
        if (piece.start_reduced) {
            set_add(G.reduced, i)
        }
    }
    //ap setup
    G.location[find_piece("mdca")] = NOT_USED
    G.location[M_CORPS] = NOT_USED
    G.location[HK_DIVISION] = NOT_USED
    G.location[find_piece("forcez")] = NOT_USED
    G.location[NL_CORPS] = NOT_USED
    G.location[HQ_SEAC] = hex_to_int(1805)
    G.location[US_FEAF] = hex_to_int(2813)
    set_add(G.reduced, US_FEAF)
    G.location[SL_CORPS] = hex_to_int(2912)
    set_add(G.reduced, SL_CORPS)
    G.location[LRB_19] = hex_to_int(2917)
    set_add(G.reduced, LRB_19)
    G.location[US_ASIA_CA] = hex_to_int(3014)
    set_add(G.reduced, US_ASIA_CA)
    G.location[AF7] = hex_to_int(5108)
    G.location[AF7_LRB] = hex_to_int(5808)
    G.location[find_piece("lexington")] = hex_to_int(5808)
    set_delete(G.reduced, find_piece("lexington"))
    G.location[find_piece("enterprise")] = hex_to_int(5808)
    set_delete(G.reduced, find_piece("enterprise"))
    G.location[N_ORLEANS] = hex_to_int(5808)
    set_add(G.reduced, N_ORLEANS)

    //jp setup
    capture_hex(hex_to_int(1912), JP)
    capture_hex(hex_to_int(2012), JP)
    capture_hex(hex_to_int(2709), JP)
    setup_jp_unit(jp_army(38), 1913)
    setup_jp_unit(jp_army(15), 2109)
    setup_jp_unit(jp_army(28), 2110, true)
    setup_jp_unit(jp_army(25), 2112, true)
    setup_jp_unit(jp_air(22), 2212)
    setup_jp_unit(HQ_JP_SOUTH, 2212)
    setup_jp_unit(find_piece("mogami"), 2311)
    setup_jp_unit(find_piece("kongo"), 2311)
    setup_jp_unit(jp_army("2sn"), 2415)
    setup_jp_unit(jp_army(17), 2709, true)
    setup_jp_unit(jp_army(14), 2812)
    setup_jp_unit(jp_air(5), 2812)
    setup_jp_unit(jp_air(21), 2909)
    setup_jp_unit(find_piece("takao"), 2909)
    setup_jp_unit(jp_army("1sn"), 2911)
    setup_jp_unit(jp_army(19), 2913, true)
    setup_jp_unit(jp_army(16), 2915, true)
    setup_jp_unit(find_piece("ryujo"), 2915)
    setup_jp_unit(find_piece("zuiho"), 2915)
    setup_jp_unit(find_piece("nachi"), 2915)
    setup_jp_unit(jp_air(2), 3004)
    setup_jp_unit(jp_army(35), 3007, true)
    setup_jp_unit(jp_air(23), 3009)
    setup_jp_unit(KOREAN_ARMY, 3305)
    setup_jp_unit(HQ_YAMAMOTO, 3407)
    setup_jp_unit(find_piece("nagato"), 3407)
    setup_jp_unit(find_piece("yamato"), 3407, true)
    setup_jp_unit(jp_air(25), 3407)
    setup_jp_unit(jp_air(3), 3607)
    setup_jp_unit(jp_air(4), 3607)
    setup_jp_unit(jp_army(27), 3704, true)
    setup_jp_unit(ED_ARMY, 3706)
    setup_jp_unit(jp_air(1), 3706)
    setup_jp_unit(jp_army(18), 3706, true)
    setup_jp_unit(find_piece("akagi"), 3706)
    setup_jp_unit(find_piece("soryu"), 3706)
    setup_jp_unit(find_piece("shokaku"), 3706)
    setup_jp_unit(find_piece("hiei"), 3706)
    setup_jp_unit(jp_army("3sn"), 3814)
    setup_jp_unit(HQ_SOUTH_SEAS, 4017)
    setup_jp_unit(find_piece("kamikaze"), 4017)
    setup_jp_unit(find_piece("aoba"), 4021)
    setup_jp_unit(jp_army("ss"), 4021)
    setup_jp_unit(jp_army("4sn"), 4715, true)
    setup_jp_unit(jp_air(24), 4715)
    setup_jp_unit(find_piece("tenyru"), 4715)

    for_each_unit_on_map(u => capture_hex(G.location[u], pieces[u].faction))

    remove_card(find_card(JP, 1))
    remove_card(find_card(JP, 2))

    G.passes[AP] = 2
    G.passes[JP] = 0
    G.turn = 2
    G.asp[1] = [1, 0]
    G.political_will = 8
    G.china_divisions = 11
    prepare_game_log()
    log_scenario()
    log("@Turn " + G.turn + " -- " + get_year_season() + " " + get_year())
    call("scenario_1942")
}

function emergency_move_1942() {
    G.active = AP
    var unit_to_retreat = []
    for_each_unit_on_map((u, piece, location) => {
        if (piece.faction === AP && piece.class === "naval" && location !== OAHU) {
            set_add(unit_to_retreat, u)
        }
    })
    call("emergency_move", {unit_to_retreat})
}

function setup_scenario_1943() {
    G.reduced = []
    //ap setup
    for (var i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        if (piece.faction === AP && (piece.start || piece.reinforcement < 5)) {
            G.location[i] = NOT_USED
        }
    }
    for (var i = 1; i < pieces.length; i++) {
        var piece = pieces[i]
        if (piece.reinforcement !== 5) {
            continue
        }
        if (piece.faction) {
            G.location[i] = DELAYED_BOX
        }
        if (piece.start_reduced) {
            set_add(G.reduced, i)
        }
    }
    G.location[find_piece("wasp")] = ELIMINATED_BOX
    G.location[find_piece("northampton")] = ELIMINATED_BOX
    G.location[find_piece("indomitable")] = hex_to_int(1005)
    G.location[find_piece("warspite")] = hex_to_int(1005)
    G.location[find_piece("london")] = hex_to_int(1005)
    G.location[HQ_SEAC] = hex_to_int(1805)
    G.location[ap_air("seac")] = hex_to_int(1805)
    G.location[ap_army("15")] = hex_to_int(1905)
    G.location[ap_air("10_lrb")] = hex_to_int(1905)
    G.location[ap_air("14_lrb")] = CHINA_BOX
    G.location[ap_army("4_ind")] = hex_to_int(2006)
    G.location[ap_air("14")] = hex_to_int(2104)
    G.location[ap_army("33")] = hex_to_int(2105)
    G.location[ap_army("1_ind")] = hex_to_int(2205)
    set_add(G.reduced, ap_army("1_ind"))
    G.location[ap_army("5_cn")] = hex_to_int(2205)
    G.location[ap_army("6_cn")] = hex_to_int(2407)
    G.location[ap_army("66_cn")] = hex_to_int(2407)
    set_add(G.reduced, ap_army("6_cn"))
    set_add(G.reduced, ap_army("66_cn"))
    G.location[ap_army("1_m")] = hex_to_int(3626)
    G.location[ap_army("1_au")] = hex_to_int(3023)
    G.location[ap_air("5")] = hex_to_int(3626)
    G.location[ap_air("5_lrb")] = hex_to_int(3626)
    G.location[HQ_SOUTH_WEST] = hex_to_int(3727)
    G.location[ap_army("2_au")] = hex_to_int(3727)
    G.location[find_piece("kent")] = hex_to_int(3727)
    G.location[HQ_ANZAC] = hex_to_int(3823)
    G.location[ap_army("pm")] = hex_to_int(3823)
    set_add(G.reduced, ap_army("pm"))
    G.location[ap_army("3_au")] = hex_to_int(3823)
    G.location[ap_air("au")] = hex_to_int(3823)
    G.location[ap_army("11")] = hex_to_int(3922)
    G.location[ap_army("1")] = hex_to_int(4024)
    G.location[ap_army("14")] = hex_to_int(4423)
    G.location[ap_army("2_m")] = hex_to_int(4423)
    G.location[ap_air("1_maw")] = hex_to_int(4423)
    G.location[ap_air("2_maw")] = hex_to_int(4825)
    G.location[ap_air("13")] = hex_to_int(4825)
    G.location[ap_air("13_lrb")] = hex_to_int(4825)
    G.location[ap_army("sf")] = hex_to_int(4825)
    G.location[HQ_SOUTH_HELSEY] = hex_to_int(4828)
    G.location[ap_army("3_nz")] = hex_to_int(4828)
    G.location[find_piece("lexington")] = hex_to_int(4828)
    G.location[find_piece("enterprise")] = hex_to_int(4828)
    G.location[find_piece("washington")] = hex_to_int(4828)
    G.location[find_piece("carolina")] = hex_to_int(4828)
    set_add(G.reduced, find_piece("lexington"))
    set_add(G.reduced, find_piece("enterprise"))
    G.location[ap_air("11")] = hex_to_int(5100)
    G.location[ap_air("11_lrb")] = hex_to_int(5100)
    G.location[ap_air("7_lrb")] = hex_to_int(5108)
    G.location[HQ_CENTRAL_PACIFIC] = hex_to_int(5808)
    G.location[ap_air("7")] = hex_to_int(5808)
    G.location[ap_army("10")] = hex_to_int(5808)
    G.location[ap_army("mb")] = hex_to_int(5808)
    G.location[find_piece("mississippi")] = hex_to_int(5808)


    //jp setup
    G.location[find_piece("kongo")] = NOT_USED
    G.location[find_piece("akagi")] = NOT_USED
    G.location[find_piece("soryu")] = NOT_USED
    G.location[find_piece("ryujo")] = NOT_USED
    G.location[find_piece("tenyru")] = NOT_USED
    G.location[jp_air("t")] = NOT_USED
    setup_jp_unit(jp_air(3), 1916, true)
    setup_jp_unit(jp_army(25), 1916, true)
    setup_jp_unit(jp_army(28), 2008)
    setup_jp_unit(jp_air(5), 2008)
    setup_jp_unit(jp_army(33), 2106)
    setup_jp_unit(jp_army(15), 2206)
    G.location[HQ_JP_SOUTH] = hex_to_int(2212)
    setup_jp_unit(jp_army(38), 2212)
    setup_jp_unit(jp_air(27), 2212)
    setup_jp_unit(jp_air(23), 2220)
    setup_jp_unit(jp_army(16), 2220, true)
    setup_jp_unit(jp_army(37), 2616, true)
    setup_jp_unit(jp_air(28), 2620)
    setup_jp_unit(jp_army(14), 2813)
    setup_jp_unit(jp_air(22), 2909, true)
    setup_jp_unit(jp_air(8), 2915)
    setup_jp_unit(jp_army(35), 2915)
    setup_jp_unit(jp_air(2), 3004)
    setup_jp_unit(jp_air(4), 3004)
    setup_jp_unit(jp_air(7), 3119)
    setup_jp_unit(jp_army("kor"), 3305)
    setup_jp_unit(HQ_YAMAMOTO, 3407)
    setup_jp_unit(find_piece("junyo"), 3407)
    setup_jp_unit(find_piece("nagato"), 3407)
    setup_jp_unit(find_piece("mogami"), 3407, true)
    setup_jp_unit(jp_army("27"), 3704, true)
    setup_jp_unit(jp_army("ed"), 3706)
    setup_jp_unit(jp_air(1), 3706)
    setup_jp_unit(jp_air(6), 3720)
    setup_jp_unit(jp_army(19), 3720)
    setup_jp_unit(jp_army(31), 3813, true)
    setup_jp_unit(jp_army(18), 3822)
    setup_jp_unit(HQ_SOUTH_SEAS, 4017)
    setup_jp_unit(find_piece("yamato"), 4017)
    setup_jp_unit(find_piece("shokaku"), 4017)
    setup_jp_unit(find_piece("zuiho"), 4017)
    setup_jp_unit(find_piece("hiei"), 4017)
    setup_jp_unit(find_piece("nachi"), 4017)
    setup_jp_unit(jp_army(17), 4021)
    setup_jp_unit(jp_air(21), 4021, true)
    setup_jp_unit(find_piece("aoba"), 4021, true)
    setup_jp_unit(find_piece("takao"), 4021)
    setup_jp_unit(find_piece("kamikaze"), 4021)
    setup_jp_unit(jp_air(25), 4222, true)
    setup_jp_unit(jp_army("ss"), 4322)
    setup_jp_unit(jp_air(26), 4415)
    setup_jp_unit(jp_army("2sn"), 4600, true)
    setup_jp_unit(jp_army("4sn"), 4612, true)
    setup_jp_unit(jp_army("3sn"), 4715)
    setup_jp_unit(jp_air(24), 4715, true)
    setup_jp_unit(jp_army("1sn"), 5018)

    var surrender = [nations.MALAYA, nations.PHILIPPINES, nations.DEI, nations.BURMA, nations.AUSTRALIAN_MANDATES]
    surrender.forEach(n => {
        G.surrender[n.id] = 3
        set_control_over_nation(n)
    })

    for_each_unit_on_map(u => capture_hex(G.location[u], pieces[u].faction))
    capture_hex(hex_to_int(1813), JP)
    capture_hex(hex_to_int(2108), JP)
    capture_hex(hex_to_int(2014), JP)
    capture_hex(hex_to_int(2015), JP)
    capture_hex(hex_to_int(2017), JP)
    capture_hex(hex_to_int(2018), JP)
    capture_hex(hex_to_int(2019), JP)
    capture_hex(hex_to_int(2110), JP)
    capture_hex(hex_to_int(2305), JP)
    capture_hex(hex_to_int(2415), JP)
    capture_hex(hex_to_int(2517), JP)
    capture_hex(hex_to_int(2709), JP)
    capture_hex(hex_to_int(3219), JP)
    capture_hex(hex_to_int(3319), JP)
    capture_hex(hex_to_int(3520), JP)
    capture_hex(hex_to_int(3620), JP)
    capture_hex(hex_to_int(3721), JP)
    capture_hex(hex_to_int(3814), JP)
    capture_hex(hex_to_int(4719), JP)

    G.turn = 5
    G.asp[JP] = [7, 0]
    G.asp[AP] = [4, 0]
    G.pow = 4
    G.political_will = 6
    G.china_divisions = 7
    G.burma_road = 1
    G.events[events.CHINA_STATUS.id] = 2
    G.reinforcements = [1, 2]
    G.wie = 4
    G.inter_service = [1, 1]
    G.events[events.HUMP.id] = 1
    G.events[events.JARHAT_ROAD.id] = 1
    G.events[events.BARGES.id] = 1
    cards[find_card(JP, 18)].event()
    G.events[events.KWAI_RIVER_BRIDGE.id] = 2
    G.events[events.ALASKA_OCCUPATION.id] = 3
    G.events[events.ALASKA_OCCUPATION_HEXES.id] = 3

    future_offencive_card(find_card(AP, 29), 3)
    future_offencive_card(find_card(JP, 26), 3)

    var jr = [1, 2, 5, 6, 13, 15, 18, 39, 55, 73, 78]
    jr.forEach(i => remove_card(find_card(JP, i)))
    var ar = [1, 3, 4, 6, 7, 8, 10, 11, 12, 14, 16, 17, 20, 51]
    ar.forEach(i => remove_card(find_card(AP, i)))
    discard_card(find_card(AP, 13))
    discard_card(find_card(AP, 15))
    var jd = [8, 12, 14, 20, 25, 29, 35]
    jd.forEach(i => discard_card(find_card(JP, i)))

    while (G.hand[JP].length < 7) {
        draw_card(JP)
    }
    while (G.hand[AP].length < 7) {
        draw_card(AP)
    }
    prepare_game_log()
    log_scenario()
    log("@Turn " + G.turn + " -- " + get_year_season() + " " + get_year())
    call("offensive_phase")
}

function setup_scenario_1944() {
    G.reduced = []
    //ap setup
    for_each_unit((u, piece) => {
        if (piece.start || piece.reinforcement <= 8) {
            G.location[u] = NOT_USED
        }
    })
    G.location[find_piece("wasp")] = ELIMINATED_BOX
    G.location[find_piece("northampton")] = ELIMINATED_BOX
    G.location[find_piece("indomitable")] = hex_to_int(1005)
    G.location[find_piece("warspite")] = hex_to_int(1005)
    G.location[find_piece("london")] = hex_to_int(1005)
    G.location[HQ_SEAC] = hex_to_int(1805)
    G.location[ap_air("seac")] = hex_to_int(1805)
    G.location[ap_air("seac_lrb")] = hex_to_int(1805)
    G.location[ap_army("15")] = hex_to_int(1905)
    G.location[ap_air("10_lrb")] = hex_to_int(1905)
    G.location[ap_air("14_lrb")] = CHINA_BOX
    G.location[ap_army("4_ind")] = hex_to_int(2006)
    G.location[ap_air("14")] = hex_to_int(2104)
    G.location[ap_army("33")] = hex_to_int(2105)
    setup_jp_unit(ap_army("5_cn"), 2205, true)
    setup_jp_unit(ap_army("77"), 2205)
    setup_jp_unit(ap_army("6_cn"), 2407, true)
    setup_jp_unit(ap_army("66_cn"), 2407, true)
    setup_jp_unit(ap_army("1_au"), 3023)
    setup_jp_unit(ap_army("11_d"), 3626)
    setup_jp_unit(HQ_SOUTH_WEST, 3727)
    setup_jp_unit(ap_army("2_au"), 3727)
    setup_jp_unit(find_piece("kent"), 3727)
    setup_jp_unit(ap_army("3_au"), 3822)
    setup_jp_unit(ap_army("11"), 3822)
    setup_jp_unit(HQ_ANZAC, 3823)
    setup_jp_unit(ap_army("4_au"), 3823)
    setup_jp_unit(ap_air(5), 3823)
    setup_jp_unit(ap_air("5_lrb"), 3823)
    setup_jp_unit(ap_air("au"), 3823)
    setup_jp_unit(ap_army("1_m"), 3921)
    setup_jp_unit(ap_army("1"), 3922)
    setup_jp_unit(ap_army("pm"), 4024, true)
    setup_jp_unit(ap_army("3_m"), 4222)
    setup_jp_unit(ap_army("14"), 4222)
    setup_jp_unit(ap_air("2_maw"), 4222)
    setup_jp_unit(ap_air("13"), 4322)
    setup_jp_unit(ap_air("13_lrb"), 4322)
    setup_jp_unit(ap_army("3_nz"), 4322)
    setup_jp_unit(ap_army("sf"), 4423)
    setup_jp_unit(ap_army("6_m"), 4826)
    setup_jp_unit(find_piece("cowpens"), 4826)
    setup_jp_unit(find_piece("belleau"), 4826)
    setup_jp_unit(find_piece("sangamon"), 4826)
    setup_jp_unit(find_piece("bataan"), 4826)
    setup_jp_unit(find_piece("casablanca"), 4826)
    setup_jp_unit(find_piece("jersey"), 4826)
    setup_jp_unit(HQ_SOUTH_HELSEY, 4828)
    setup_jp_unit(find_piece("lexington"), 4828)
    setup_jp_unit(find_piece("enterprise"), 4828)
    setup_jp_unit(find_piece("essex"), 4828)
    setup_jp_unit(find_piece("bunker"), 4828)
    setup_jp_unit(find_piece("washington"), 4828)
    setup_jp_unit(find_piece("carolina"), 4828)
    setup_jp_unit(ap_army("9"), 4828)
    setup_jp_unit(ap_army("2_m"), 5018)
    setup_jp_unit(ap_air("7"), 5018)
    setup_jp_unit(ap_air("7_lrb"), 5018)
    setup_jp_unit(ap_air("11_lrb"), 5100)
    setup_jp_unit(ap_air("11"), 5100)
    setup_jp_unit(ap_air("1_maw"), 5108)
    setup_jp_unit(HQ_CENTRAL_PACIFIC, 5808)
    setup_jp_unit(ap_army(10), 5808)
    setup_jp_unit(ap_army(24), 5808)
    setup_jp_unit(ap_army("mb"), 5808)
    setup_jp_unit(find_piece("mississippi"), 5808)
    setup_jp_unit(find_piece("jacinto"), 5808)
    setup_jp_unit(find_piece("mass"), 5808)
    setup_jp_unit(find_piece("franklin"), 5808)
    setup_jp_unit(find_piece("intrepid"), 5808)
    setup_jp_unit(find_piece("hancock"), 5808)

    //jp setup
    setup_jp_unit(jp_air(9), 1916)
    setup_jp_unit(jp_army(25), 1916, true)
    setup_jp_unit(jp_army(28), 2008)
    setup_jp_unit(jp_air(5), 2008, true)
    setup_jp_unit(jp_air(28), 2015, true)
    setup_jp_unit(jp_army(29), 2015, true)
    setup_jp_unit(jp_army(33), 2106)
    setup_jp_unit(jp_army(15), 2206)
    G.location[HQ_JP_SOUTH] = hex_to_int(2212)
    setup_jp_unit(jp_army(38), 2212)
    setup_jp_unit(jp_army(16), 2220, true)
    setup_jp_unit(jp_air(8), 2409)
    setup_jp_unit(jp_army(37), 2616, true)
    setup_jp_unit(jp_army(14), 2813)
    setup_jp_unit(jp_air(23), 2813)
    setup_jp_unit(jp_air(3), 2909, true)
    setup_jp_unit(jp_army(35), 2915)
    setup_jp_unit(jp_air(2), 3004)
    setup_jp_unit(jp_air(4), 3004)
    setup_jp_unit(jp_army("kor"), 3305)
    setup_jp_unit(HQ_OZAWA, 3407)
    setup_jp_unit(find_piece("junyo"), 3407)
    setup_jp_unit(find_piece("nagato"), 3407)
    setup_jp_unit(find_piece("mogami"), 3407, true)
    setup_jp_unit(find_piece("kaiyo"), 3407)
    setup_jp_unit(find_piece("shokaku"), 3407)
    setup_jp_unit(find_piece("taiho"), 3407)
    setup_jp_unit(jp_air("11"), 3407)
    setup_jp_unit(jp_air("26"), 3416, true)
    setup_jp_unit(jp_army("2"), 3520, true)
    setup_jp_unit(find_piece("yamato"), 3615)
    setup_jp_unit(find_piece("zuiho"), 3615)
    setup_jp_unit(find_piece("hiei"), 3615)
    setup_jp_unit(jp_air("27"), 3704, true)
    setup_jp_unit(jp_army("27"), 3704, true)
    setup_jp_unit(jp_air("51"), 3704)
    setup_jp_unit(jp_army("ed"), 3706)
    setup_jp_unit(jp_air(1), 3706)
    setup_jp_unit(jp_air(10), 3706)
    setup_jp_unit(jp_air(6), 3720, true)
    setup_jp_unit(jp_air(7), 3720, true)
    setup_jp_unit(jp_army(19), 3720, true)
    setup_jp_unit(jp_army(18), 3721, true)
    setup_jp_unit(HQ_SOUTH_SEAS, 3813)
    setup_jp_unit(jp_army(31), 3813, true)
    setup_jp_unit(jp_air(61), 3813)
    setup_jp_unit(jp_air(62), 3813)
    setup_jp_unit(jp_air(22), 4017, true)
    setup_jp_unit(find_piece("nachi"), 4017)
    setup_jp_unit(jp_army(17), 4021)
    setup_jp_unit(jp_air(25), 4021, true)
    setup_jp_unit(find_piece("takao"), 4021, true)
    setup_jp_unit(find_piece("kamikaze"), 4021, true)
    setup_jp_unit(jp_army("4sn"), 4612, true)
    setup_jp_unit(jp_army("3sn"), 4715)
    setup_jp_unit(jp_air("24"), 4715, true)
    G.location[jp_air("t")] = NOT_USED

    var surrender = [nations.MALAYA, nations.PHILIPPINES, nations.DEI, nations.BURMA, nations.AUSTRALIAN_MANDATES]
    surrender.forEach(n => {
        G.surrender[n.id] = 3
        set_control_over_nation(n)
    })
    for_each_unit_on_map(u => capture_hex(G.location[u], pieces[u].faction))
    capture_hex(hex_to_int(4122), AP)
    var jp_control = [1813, 2014, 2017, 2018, 2019, 2110, 2305, 2415, 2517, 2709, 3119, 3219, 3319, 3620, 3814]
    jp_control.forEach(h => capture_hex(hex_to_int(h), JP))

    G.turn = 8
    G.asp[JP] = [5, 0]
    G.china_divisions = 5
    G.asp[AP] = [8, 0]
    G.events[events.CHINA_STATUS.id] = 2
    G.events[events.NEW_OPERATION_PLAN.id] = 4
    G.pow = 4
    G.political_will = 5
    G.inter_service = [1, 1]
    G.wie = 1
    G.burma_road = 1
    G.events[events.PT_BOATS.id] = 5
    G.events[events.HUMP.id] = 1
    G.events[events.JARHAT_ROAD.id] = 1
    cards[find_card(JP, 18)].event()
    G.events[events.KWAI_RIVER_BRIDGE.id] = 2


    var jr = [1, 2, 5, 6, 13, 15, 18, 26, 31, 39, 51, 53, 54, 55, 73, 78]
    jr.forEach(i => remove_card(find_card(JP, i)))
    var ar = [1, 3, 4, 6, 7, 8, 10, 11, 12, 14, 16, 17, 18, 20, 22, 23, 24, 27, 30, 39, 41, 42, 47, 51, 73]
    ar.forEach(i => remove_card(find_card(AP, i)))
    discard_card(find_card(JP, 7))
    discard_card(find_card(AP, 2))
    future_offencive_card(find_card(AP, 45), 7)
    future_offencive_card(find_card(JP, 4), 7)

    G.passes = [1, 0]
    while (G.hand[JP].length < 6) {
        draw_card(JP)
    }
    while (G.hand[AP].length < 7) {
        draw_card(AP)
    }
    prepare_game_log()
    log_scenario()
    log("@Turn " + G.turn + " -- " + get_year_season() + " " + get_year())
    call("offensive_phase")
}

function setup_scenario_south_pacific() {
    G.draw = [[], []]
    G.removed = [[], []]
    G.discard = [[], []]
    for_each_card((i, card) => {
        if (scenario_data().has_card(i)) {
            G.draw[card.faction].push(i)
        }
    })

    var removed = []
    for (var i = 1; i < cards.length; i++) {
        var faction = cards[i].faction
        if (!set_has(G.draw[faction], i)) {
            set_add(removed, i)
        }
    }

    future_offencive_card(find_card(AP, 13), 2)
    while (G.hand[AP].length < 2) {
        draw_card(AP)
    }
    draw_specific_card(find_card(JP, 17))
    while (G.hand[JP].length < 3) {
        draw_card(JP)
    }


    var surrender = [nations.AUSTRALIAN_MANDATES, nations.NEW_GUINEA]
    surrender.forEach(n => {
        G.surrender[n.id] = 1
        set_control_over_nation(n)
    })
    G.surrender[nations.NEW_GUINEA.id] = 0
    var ap_controlled = [5808, 3823, 4024, 4828]
    ap_controlled.forEach(h => capture_hex(hex_to_int(h), AP))
    capture_hex(hex_to_int(4719), JP)
    capture_hex(hex_to_int(3017), JP)
    G.reduced = []

    for_each_unit(u => G.location[u] = NOT_USED)

    setup_jp_unit(ap_air(5), 3626)
    setup_jp_unit(ap_air("5_lrb"), 3626)
    setup_jp_unit(ap_air("13"), 4825)
    setup_jp_unit(ap_air("13_lrb"), 4825)
    // setup_jp_unit(ap_air("14_lrb"), CHINA_BOX)
    setup_jp_unit(ap_air("1_maw"), 4826)
    setup_jp_unit(ap_air("2_maw"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(ap_army("mb"), 4825)
    setup_jp_unit(ap_army("sf"), 4828)
    setup_jp_unit(ap_army("1_m"), 4828)
    setup_jp_unit(ap_army("2_m"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(ap_army("3_m"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(ap_army("1"), 3727, true)
    setup_jp_unit(ap_army("11"), 5808)
    setup_jp_unit(ap_army("14"), 3626, true)
    setup_jp_unit(ap_army("24"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(HQ_CENTRAL_PACIFIC, 5808)
    setup_jp_unit(HQ_SOUTH_GHORMLEY, 4828)
    setup_jp_unit(HQ_SOUTH_WEST, 3727)
    setup_jp_unit(find_piece("enterprise"), 4828, true)
    setup_jp_unit(find_piece("wasp"), 4828, true)
    setup_jp_unit(find_piece("lexington"), 4828, true)
    setup_jp_unit(find_piece("northampton"), 4828)
    setup_jp_unit(find_piece("carolina"), 4828)
    setup_jp_unit(find_piece("washington"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("mass"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("jacinto"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("bunker"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("essex"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("belleau"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("sangamon"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(find_piece("cowpens"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(ap_air("au"), 3823)
    setup_jp_unit(ap_army("1_au"), 3023)
    setup_jp_unit(ap_army("2_au"), 3727)
    setup_jp_unit(ap_army("3_au"), 3626)
    setup_jp_unit(ap_army("3_nz"), 4828)
    setup_jp_unit(ap_army("pm"), 3823, true)
    setup_jp_unit(HQ_ANZAC, 3823)
    setup_jp_unit(find_piece("kent"), 3727)

    //jp setup
    setup_jp_unit(jp_air("t"), 3922)
    setup_jp_unit(jp_air("6"), 3720)
    setup_jp_unit(jp_air("21"), 4021)
    setup_jp_unit(jp_air("25"), 3822)
    setup_jp_unit(jp_air("26"), 3119)
    setup_jp_unit(jp_air("7"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(jp_air("27"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(jp_air("28"), int_to_hex(NON_PLACED_BOX))
    setup_jp_unit(jp_army("4sn"), 4423, true)
    setup_jp_unit(jp_army("ss"), 3822)
    setup_jp_unit(jp_army("17"), 4021)
    setup_jp_unit(jp_army("18"), 3720)
    setup_jp_unit(jp_army("19"), 4017)
    setup_jp_unit(HQ_YAMAMOTO, 3416)
    setup_jp_unit(HQ_SOUTH_SEAS, 4017)
    setup_jp_unit(find_piece("kongo"), 4017)
    setup_jp_unit(find_piece("hiei"), 4017)
    setup_jp_unit(find_piece("yamato"), 4017, true)
    setup_jp_unit(find_piece("shokaku"), 4017)
    setup_jp_unit(find_piece("zuiho"), 4017)
    setup_jp_unit(find_piece("tenyru"), 4021)
    setup_jp_unit(find_piece("aoba"), 4021)
    setup_jp_unit(find_piece("kamikaze"), 4021)
    setup_jp_unit(find_piece("nachi"), 4021)

    for (var i = 1; i < pieces.length; i++) {
        if (G.location[i] === NON_PLACED_BOX && pieces[i].reinforcement) {
            G.location[i] = TURN_BOX + pieces[i].reinforcement
        }
    }

    G.turn = 3
    G.political_will = 4
    G.asp[JP] = [7, 0]
    G.asp[AP] = [2, 0]
    G.wie = 2
    G.pow = 0
    G.reinforcements = [2, 2]
    G.events[events.CHINA_STATUS.id] = 2
    G.inter_service = [1, 1]
    G.china_divisions = 9

    prepare_game_log()
    log_scenario()
    log("@Turn " + G.turn + " -- " + get_year_season() + " " + get_year())
    call("offensive_phase")
}

function deal_cards() {
    var jp_cards = 7
    var source = ""
    if (G.turn > 4) {
        var jp_resources = get_jp_resources()
        jp_cards = Math.max(Math.ceil(jp_resources / 2), 4)
        source = `(${jp_resources} resources)`
    } else {
        source = `(Strategic reserves)`
    }
    if (G.strategic_warfare) {
        jp_cards = Math.max(jp_cards - G.strategic_warfare, 4)
    }
    if (!G.hand[JP].length) {
        log(`Japan drew ${jp_cards} cards ${source}.`)
    }
    G.passes[JP] = 0
    if (jp_cards === 6) {
        G.passes[JP] = 1
    } else if (jp_cards <= 5) {
        G.passes[JP] = 2
    }
    if (G.passes[JP]) {
        log(`Japan received ${G.passes[JP]} passes.`)
    }
    while (G.hand[JP].length < jp_cards) {
        draw_card(JP)
    }

    let ap_cards = 7
    G.passes[AP] = 0
    if (G.turn === 1) {
        ap_cards = 0
    } else if (G.turn === 2) {
        ap_cards = G.hand[AP].length
        G.passes[AP] = 2
    } else if (G.turn === 3) {
        ap_cards = 6
        G.passes[AP] = 1
    }
    var ap = []
    if (G.surrender[nations.CHINA.id]) {
        ap_cards -= 1
        G.passes[AP]++
        ap.push(`Allied draw reduced by 1 due to China's surrender.`)
    }
    if (G.surrender[nations.INDIA.id]) {
        ap_cards -= 1
        G.passes[AP]++
        ap.push(`Allied draw reduced by 1 due to India's surrender.`)
    }
    if (G.events[events.AUSTRALIA_SURRENDER.id]) {
        ap_cards -= 1
        G.passes[AP]++
        ap.push(`Allied draw reduced by 1 due to Australia's surrender.`)
    }
    if (G.wie >= 10) {
        ap_cards -= 1
        G.passes[AP]++
        ap.push(`Allied draw reduced by 1 due to War in Europe at level 4.`)
    }
    ap_cards = Math.max(ap_cards, 4)
    G.passes[AP] = Math.min(G.passes[AP], 2)
    if (G.turn === 2) {
        return
    }
    log(`Allies drew ${ap_cards} cards.`)
    ap.forEach(l => log(">" + l))
    if (G.passes[AP]) {
        log(`Allies received ${G.passes[AP]} passes.`)
    }
    while (G.hand[AP].length < ap_cards) {
        draw_card(AP)
    }
}

function S_P_deal_cards() {
    var jp_cards = 4
    G.passes[JP] = 0
    if (G.strategic_warfare) {
        jp_cards -= G.strategic_warfare
        G.passes[JP] = 1
    }
    log(`Japan drew ${jp_cards} cards.`)
    if (G.passes[JP]) {
        log(`Japan received ${G.passes[JP]} passes.`)
    }
    while (G.hand[JP].length < jp_cards) {
        draw_card(JP)
    }

    let ap_cards = 4
    G.passes[AP] = 0
    if (G.surrender[nations.CHINA.id]) {
        ap_cards -= 1
        G.passes[AP]++
    }
    log(`Allies drew ${ap_cards} cards.`)
    if (G.surrender[nations.CHINA.id]) {
        log(`>Allied draw reduced by 1 due to China's surrender.`)
    }
    if (G.passes[AP]) {
        log(`Allies receive ${G.passes[AP]} passes.`)
    }
    while (G.hand[AP].length < ap_cards) {
        draw_card(AP)
    }
}

function B_F_W_deal_cards() {
    var jp_cards = 4
    G.passes[JP] = 0
    if (G.strategic_warfare) {
        jp_cards -= G.strategic_warfare
        G.passes[JP] = G.strategic_warfare
    }
    log(`Japan drew ${jp_cards} cards.`)
    if (G.passes[JP]) {
        log(`Japan received ${G.passes[JP]} passes.`)
    }
    while (G.hand[JP].length < jp_cards) {
        draw_card(JP)
    }

    let ap_cards = 4
    G.passes[AP] = 0
    var ap = []
    if (G.surrender[nations.CHINA.id]) {
        ap_cards -= 1
        G.passes[AP]++
        ap.push(`Allied draw reduced by 1 due to China's surrender.`)
    }
    if (G.surrender[nations.INDIA.id]) {
        ap_cards -= 1
        G.passes[AP]++
        ap.push(`Allied draw reduced by 1 due to India surrender.`)
    }
    if (ap_cards === 4 && is_space_controlled(hex_to_int(2006), AP) && is_space_controlled(hex_to_int(2105), AP)
        && is_space_controlled(hex_to_int(2205), AP)) {
        log("Diverted Logistics:")
        clear_undo()
        let result = random(10)
        const success = result > 3
        log(`${dice_get_log_str(result, AP)} > 3 (${success ? "SUCCESS" : "FAILED"}).`)
        if (!success) {
            ap_cards -= 1
            G.passes[AP]++
            ap.push(`Allied draw reduced by 1 due to Diverted Logistics.`)
        }
    }
    log(`Allies drew ${ap_cards} cards.`)
    ap.forEach(l => log(">" + l))
    if (G.passes[AP]) {
        log(`Allies received ${G.passes[AP]} passes.`)
    }
    while (G.hand[AP].length < ap_cards) {
        draw_card(AP)
    }
}

function get_replacement_points() {
    var result = []
    L.replacement_points = result
    if (G.active === JP) {
        G.reinforcements[NAVAl_REP] += ([3, 4, 11].includes(G.turn) ? 1 : 0)
        result[NAVAl_REP] = G.reinforcements[NAVAl_REP]
        result[AIR_REP] = G.reinforcements[AIR_REP]
        L.divisions = Math.min(2, G.china_divisions)
        if (is_china_coast_captured()) {
            L.divisions = 0
        }
        return result
    }
    L.divisions = undefined
    if (G.turn % 2 === 0) {
        result[NAVAl_REP] = 1
    }
    if (is_space_controlled(OAHU, AP)) {
        if (result[NAVAl_REP]) {
            result[NAVAl_REP]++
        } else {
            result[NAVAl_REP] = 1
        }
        // log(`+1 US Naval Replacement Point (Allied controlled Oahu).`)
    }
    if ([6, 9, 12].includes(G.turn) && COM_REPLACEMENT_POINTS.some(h => is_space_controlled(h, AP))) {
        result[COMMONWEALTH_REP] = 1
    }
    result[GROUND_REP] = 2
    result[AIR_REP] = 5
    if (G.turn >= 3 && G.turn % 2 === 1) {
        result[CHINESE_REP] = 1
    }
    if (is_event_active(events.INDEPENDENCE_CAMPAIGN)) {
        result[GROUND_REP] = Math.max(0, result[GROUND_REP] - is_event_active(events.INDEPENDENCE_CAMPAIGN))
        log(`-${is_event_active(events.INDEPENDENCE_CAMPAIGN)} Allied ground replacement, Indian independence campaign (no commonwealth units could be replaced).`)
        G.events[events.INDEPENDENCE_CAMPAIGN.id] = 0
        L.INDEPENDENCE_CAMPAIGN = 1
    }
    return result
}

function get_S_P_replacement_points() {
    var result = []
    L.replacement_points = result
    if (G.active === JP) {
        result[NAVAl_REP] = G.reinforcements[NAVAl_REP]
        result[AIR_REP] = G.reinforcements[AIR_REP]
        L.divisions = Math.min(1, G.china_divisions)
        return result
    }
    L.divisions = undefined
    result[NAVAl_REP] = 1
    result[GROUND_REP] = 1
    result[AIR_REP] = 4
    return result
}

function get_B_F_W_replacement_points() {
    var result = []

    L.replacement_points = result
    if (G.active === JP) {
        //17.11.21. Japanese Replacements: Japanese begin the game with 2 air
        //replacements, 1 Ground taken from China per turn (optional)
        //plus Air steps per event card, no naval replacements
        result[NAVAl_REP] = 0
        result[AIR_REP] = G.reinforcements[AIR_REP]
        L.divisions = Math.min(1, G.china_divisions)
        return result
    }
    //17.11.20. Allied Replacements: 1 Commonwealth ground step per turn, 1
    //Chinese ground step on Game turns 7 and 9, 1 air step per turn,
    //one Naval on game turn 9
    L.divisions = undefined
    result[AIR_REP] = 1
    result[GROUND_REP] = 1
    if (G.turn === 7) {
        result[CHINESE_REP] = 1
    } else if (G.turn === 9) {
        result[COMMONWEALTH_REP] = 1
        result[CHINESE_REP] = 1
    }
    if (is_event_active(events.INDEPENDENCE_CAMPAIGN)) {
        result[GROUND_REP] = Math.max(0, result[GROUND_REP] - is_event_active(events.INDEPENDENCE_CAMPAIGN))
        log(`-${is_event_active(events.INDEPENDENCE_CAMPAIGN)} Allied ground replacement, Indian independence campaign (no commonwealth units could be replaced).`)
        G.events[events.INDEPENDENCE_CAMPAIGN.id] = 0
        L.INDEPENDENCE_CAMPAIGN = 1
    }
    return result
}

setup_original_control()

function setup_original_control() {
    SCENARIO_DATA.forEach(s => {
        G = {
            log: []
        }
        on_setup(s.name, {})
        s.original_control = G.control
    })
    G = null
}

const BURMA_JAPANESE_OFF = [3, 8, 16, 40, 48, 50]

P.burma_choose_offensive = {
    _begin() {
        G.active = JP
        G.offensive.active_cards = []
        BURMA_JAPANESE_OFF.forEach(c => {
            c = find_card(JP, c)
            G.offensive.active_cards.push(c)
        })
    },
    prompt() {
        if (L.confirm_card) {
            prompt(`Setup: Confirm ` + card_get_log_str(L.confirm_card) + ` as Future Offensive?`)
            button("confirm")
        } else {
            prompt(`Setup: Designate a Military Event to use as Future Offensive.`)
            BURMA_JAPANESE_OFF.forEach(c => {
                c = find_card(JP, c)
                if (!G.hand[JP].includes(c)) {
                    action_card(c)
                }
            })
        }
    },
    card(c) {
        push_undo()
        future_offencive_card(c, 5) //First turn is 6, card is playable immediatly so turn mark as being designated during turn 5
        L.confirm_card = c
    },
    confirm() {
        G.offensive.active_cards = []
        goto("offensive_phase")
    }
}

P.scenario_1941 = script(`
    log ("@Turn 1 -- December 7, 1941")
    log ("#JOperation Z")
    set G.active JP
    call operation_z
    eval {
        G.active = JP
        reset_offensive()
        G.offensive.attacker = JP
    }
    log ("#JOperation No. 1")
    set G.offensive.stage ATTACK_STAGE
    call operation_no_1
    call activate_units
    call move_offensive_units
    call commit_offensive
    eval { /* TODO - remove me later */ }
    set G.active AP
    call conquest_of_se_asia_reaction
    set G.offensive.stage BATTLE_STAGE
    set G.offensive.all_bh G.offensive.battle_hexes.slice()
    set G.active G.offensive.attacker
    call battle_sequence
    eval {
        capture_landing_hexes()
    }
    set G.offensive.stage POST_BATTLE_STAGE
    
    set G.active G.offensive.attacker
    call move_offensive_units
    set G.offensive.active_units[G.offensive.attacker] []
    call commit_offensive
    eval {
        reset_offensive()
        emergency_move_1942()
    }
    goto political_phase
    `)

P.operation_z = {
    _begin() {
    },
    inactive: "start a war",
    prompt() {
        if (G.hand[JP].length === 2) {
            var c = find_card(JP, 1)
            prompt(`Operation Z: Play C${c}.`)
            action_card(c)
        } else {
            prompt(`Operation Z: Move activated units.`)
            var hexes = [5506, 5507, 5508, 5509]
            hexes.forEach(h => action_hex(hex_to_int(h)))
        }
    },
    card(c) {
        push_undo()
        play_event(c)
        G.offensive.naval_move_distance = 18
        G.offensive.type = EC
        set_add(G.offensive.active_units[JP], find_piece("akagi"))
        set_add(G.offensive.active_units[JP], find_piece("soryu"))
        set_add(G.offensive.active_units[JP], find_piece("shokaku"))
        set_add(G.offensive.active_units[JP], find_piece("hiei"))
        log(`${format_details("Mobile Strike Force", format_units(G.offensive.active_units[JP]))} activated.`)
    },
    action_hex(h) {
        push_undo()
        G.offensive.active_units[JP].forEach(u => {
            set_location(u, h, true)
        })
        log(`>${format_details("Mobile Strike Force", format_units(G.offensive.active_units[JP]))} to ${hex_get_log_str(h)}.`)
        create_battle_hex(OAHU)
        G.offensive.active_units[JP].forEach(u => commit_to_attack(u, OAHU))
        goto("operation_z_battle")
    },
}

P.operation_z_pbm = {
    _begin() {
        G.active_stack = G.offensive.active_units[JP]
        L.allowed_hexes = []
        update_move_hex()
    },
    inactive: "return units",
    prompt() {
        prompt(`Operation Z: Choose destination for post battle movement.`)
        L.allowed_hexes.forEach(action_hex)
    },
    action_hex(h) {
        push_undo()
        G.active_stack.forEach(u => {
            set_location(u, h, true)
            map_set(G.offensive.paths, u, map_get(L.allowed_hexes, h))
        })
        log(`>${format_details("Mobile Strike Force", format_units(G.offensive.active_units[JP]))} to ${hex_get_log_str(h)}.`)
        G.active_stack = []
        end()
    },
}

P.operation_z_battle = script(`
      call choose_battle
      call prepare_battle
      set G.offensive.battle.ground_stage 0
      call execute_attack {active: JP}
      call assign_hits
      eval {
        change_political_will(8, "Operation Z")
      }
      set G.offensive.battle {}
      
      set G.offensive.stage POST_BATTLE_STAGE
      eval {
        set_location(find_piece("lexington"), OAHU, true)
        set_location(find_piece("enterprise"), OAHU, true)
        log (">"+unit_get_log_str(find_piece("lexington"))+", "+unit_get_log_str(find_piece("enterprise"))+" to "+hex_get_log_str(OAHU)+".")
      }
      set G.active JP
      call operation_z_pbm
      set G.offensive.active_units[G.offensive.attacker] []
      call commit_offensive
`)

P.operation_no_1 = {
    _begin() {

    },
    inactive: "start offensive",
    prompt() {
        var c = find_card(JP, 2)
        prompt(`Operation No. 1: Play C${c}.`)
        action_card(c)
    },
    card(c) {
        push_undo()
        play_event(c)
        G.offensive.type = EC
        G.offensive.intelligence = SURPRISE
        G.offensive.logistic = 20
        G.offensive.active_hq = [HQ_YAMAMOTO, HQ_SOUTH_SEAS, HQ_JP_SOUTH]
        check_units()
        end()
    },
}

P.scenario_1942 = script(`
    set G.active AP
    eval {
        emergency_move_1942()
    }
    call arcadia
    set G.active JP
    call japan_init_1942
    call offensive_phase
    `)

P.arcadia = {
    _begin() {
        G.offensive.active_cards = [find_card(AP, 4)]
        G.offensive.draw[AP] = [-1, -1, -1, -1, -1]
    },
    inactive: "apply card effect",
    prompt() {
        var c = find_card(AP, 4)
        if (G.hand[AP].length === 0) {
            prompt(`Setup: You may take and declare C${c} as one of your five card draws.`)
            V.selected_card = c
            button("hold")
            button("skip")
        } else {
            if (G.hand[AP].includes(c)) {
                prompt(`Setup: You may play C${c} now.`)
                action_card(c)
                button("event")
                button("skip")
            } else {
                prompt(`Setup: C${c} done.`)
                button("done")
            }
        }
    },
    hold() {
        clear_undo()
        G.offensive.active_cards = []
        G.offensive.draw[AP] = []
        draw_specific_card(find_card(AP, 4))
        log(`Allies took ${card_get_log_str(find_card(AP, 4))} + 4 random cards.`)
        log(`Allies received 2 passes.`)
        while (G.hand[AP].length < 5) {
            draw_card(AP)
        }
    },
    skip() {
        if (G.hand[AP].length) {
            end()
            return
        }
        G.offensive.active_cards = []
        G.offensive.draw[AP] = []
        log(`Allies drew 5 random cards.`)
        log(`Allies received 2 passes.`)
        clear_undo()
        while (G.hand[AP].length < 5) {
            draw_card(AP)
        }
        if (G.hand[AP].indexOf(find_card(AP, 4)) < 0) {
            end()
        }
    },
    card() {
        this.event()
    },
    event() {
        push_undo()
        G.offensive.offensive_card = find_card(AP, 4)
        play_event(G.offensive.offensive_card, true)
    },
    done() {
        end()
    }
}

function draw_hist_cards() {
    var hist = [find_card(JP, 3), find_card(JP, 47), find_card(JP, 59)]
    log(`Japan drew historical hand ${format_cards(hist)} + 4 random cards.`)
    hist.forEach(c => draw_specific_card(c))
}

P.japan_init_1942 = {
    _begin() {
        if (G.options && G.options.historical) {
            draw_hist_cards()
            delete G.options['historical']
        } else {
            log(`Japan drew 7 random cards.`)
        }
        while (G.hand[JP].length < 7) {
            draw_card(JP)
        }
        if (G.hand[JP].some(c => cards[c].type === MILITARY)) {
            end()
        }
    },
    inactive: "choose card",
    prompt() {
        var c = find_card(JP, 47)
        prompt(`Setup: You may discard one card to draw C${c}.`)
        if (G.hand[JP].includes(c)) {
            button("done")
        } else {
            var has_3_ops = G.hand[JP].some(c => cards[c].ops >= 3)
            G.hand[JP].forEach(c => {
                if (cards[c].ops >= 3 || !has_3_ops)
                    action_card(c)
            })
            button("skip")
        }
    },
    card(c) {
        push_undo()
        discard_card(c)
        log(`Japan discarded ${card_get_log_str(c)} and drew ${card_get_log_str(find_card(JP, 47))}.`)
        draw_specific_card(find_card(JP, 47))
    },
    skip() {
        push_undo()
        end()
    },
    done() {
        push_undo()
        end()
    }
}

SCENARIO_DATA[SOUTH_PACIFIC_SCENARIO].before_commit_offensive = function () {
    if (G.turn === 3 && (set_has(G.offensive.battle_hexes, TRUK) ||
        set_has(G.offensive.landing_hexes, TRUK) || is_faction_units(TRUK, AP))) {
        return "The Allied player cannot declare Truk a battle hex during game turn 3."
    }
}

SCENARIO_DATA[SOUTH_PACIFIC_SCENARIO].before_unit_activation = function () {
    if (G.turn === 3) {
        filter_activation_units((u) => G.location[u] !== TRUK, JP)
    }
    if (G.offensive.active_hq[G.active] === HQ_CENTRAL_PACIFIC) {
        filter_activation_units((u) => G.location[u] === OAHU || get_map_data(G.location[u]).region === "Hebrides", AP)
    }
}

SCENARIO_DATA[SOUTH_PACIFIC_SCENARIO].before_choose_hq = function () {
    if (G.offensive.attacker === JP && !G.offensive.battle_hexes.some(h => get_map_data(h).region === "Hebrides")) {
        array_delete_item(L.possible_units, HQ_CENTRAL_PACIFIC)
    }
}

SCENARIO_DATA[BURMA_SCENARIO].before_commit_offensive = function () {
    // 17.11.9
    if (set_has(G.offensive.battle_hexes, SAIGON)) {
        // Saigon should not be able to be attacked due to 17.11.1, but putting a check here just in case
        return "HQs cannot be attacked or removed from play (by either player) for any reason."
    }
}

SCENARIO_DATA[BURMA_SCENARIO].before_unit_activation = function () {
    filter_activation_units((u) => G.location[u] !== SINGAPORE || pieces[u].class !== "naval"
        || G.offensive.stage === ATTACK_STAGE && G.offensive.type === EC && G.offensive.offensive_card === OPERATION_C, JP)
}

/* }}} */
/* {{{ js/server/framework.js */
/* FRAMEWORK */

/*
"use strict"
const ROLES = []
const SCENARIOS = []
var G, L, R, V, P = {}
function on_setup(scenario, options) {}
function on_static_view() {}
function on_view() {}
function on_assert() {}
*/


function log(s) {
    if (s === undefined) {
        if (G.log.length > 0 && G.log[G.log.length - 1] !== "")
            G.log.push("")
    } else {
        if (G.offensive && G.offensive.battle && G.offensive.battle.battle_hex) {
            s = `&${G.offensive.attacker === JP ? "J" : "A"}${s}`
        }
        G.log.push(s)
    }
}

function prompt(s) {
    V.prompt = s
}

function button(action, enabled = true) {
    V.actions[action] = !!enabled | 0
}

function action(action, argument) {
    if (!(action in V.actions))
        V.actions[action] = []
    set_add(V.actions[action], argument)
}

function finish(result, message) {
    delete G.redo
    delete G.persisted_undo
    delete G.prepared_undo
    delete G.undo
    G.active = -1
    G.result = ROLES[result] ?? result
    G.L = L = {message}
    log()
    if (!message.endsWith(".")) {
        message = message + "."
    }
    log(message)
}

function call_or_goto(pred, name, env) {
    if (pred)
        call(name, env)
    else
        goto(name, env)
}

function call(name, env) {
    G.L = L = {...env, P: name, I: 0, L: L}
    P[name]?._begin?.()
}

function goto(name, env) {
    P[L.P]?._end?.()
    G.L = L = {...env, P: name, I: 0, L: L.L}
    P[name]?._begin?.()
}

function end(result) {
    P[L.P]?._end?.()
    G.L = L = L.L
    if (result !== undefined)
        L.$ = result
    P[L.P]?._resume?.()
}

exports.roles ??= ROLES

exports.scenarios ??= (typeof SCENARIOS !== "undefined") ? SCENARIOS : ["Standard"]

exports.dont_snap = function (state) {
    return state.redo_count || state.persisted_undo && state.persisted_undo.length
}

exports.setup = function (seed, scenario, options) {
    G = {
        active: null,
        seed,
        log: [],
        undo: [],
    }
    L = null
    R = null
    V = null

    on_setup(scenario, options)
    _run()
    _save()

    return G
}

exports.static_view = function (state) {
    var SV = null
    if (typeof on_static_view === "function") {
        G = state
        L = null
        R = null
        V = null
        _load()
        SV = on_static_view()
        _save()
    }
    return SV
}

exports.view = function (state, role, sherlock) {
    G = state
    L = G.L
    R = role
    V = {
        log: G.log,
        prompt: null,
    }

    if ((Array.isArray(G.active) && G.active.includes(R)) || G.active === R) {
        _load()
        on_view(sherlock)

        V.actions = {}

        try {
            if (P[L.P])
                P[L.P].prompt()
            else
                V.prompt = "TODO: " + L.P
        } catch (x) {
            console.error(x)
            V.prompt = x.toString()
        }

        if (V.actions.undo === undefined)
            button("undo", G.undo?.length > 0)
        if (V.actions.redo === undefined && G.redo && (G.redo.redo_count > G.redo_count || !G.redo_count))
            button("redo")

        _save()
    } else {
        _load()
        on_view(sherlock)
        _save()

        if (G.active === "None") {
            V.prompt = L.message
        } else {
            var inactive = P[L.P]?.inactive
            if (typeof inactive === 'function') {
                inactive = inactive()
            }
            if (inactive) {
                if (Array.isArray(G.active))
                    V.prompt = `Waiting for ${G.active.join(" and ")} to ${inactive}.`
                else
                    V.prompt = `Waiting for ${G.active} to ${inactive}.`
            } else {
                if (Array.isArray(G.active))
                    V.prompt = `Waiting for ${G.active.join(" and ")}.`
                else
                    V.prompt = `Waiting for ${G.active}.`
            }
        }
    }

    return V
}

exports.action = function (state, role, action, argument) {
    G = state
    L = G.L
    R = role
    V = null

    var old_active = G.active

    _load()

    var this_state = P[L.P]
    if (this_state && typeof this_state[action] === "function") {
        var extra = undefined

        if (Array.isArray(argument)) {
            if (CLIENT_SIDE_SUPPLY) {
                var type = argument[1]
                var offset = 2
                if (type & 1) {
                    G.burma_road = argument[offset]
                    offset += 1
                }
                var oos_len = (type >> 1)
                if (oos_len > 0) {
                    oos_len -= 1
                    G.oos = argument.slice(offset, offset + oos_len)
                    offset += oos_len
                }
                if (argument.length > offset)
                    extra = argument.slice(offset)
            } else {
                if (argument.length > 0)
                    extra = argument.slice(1)
            }
            argument = argument[0]
        }
        this_state[action](argument, extra)
        _run()
    } else if (action === "undo" && G.undo.length > 0) {
        pop_undo()
    } else if (action === "redo" && G.redo) {
        pop_redo()
    } else {
        throw new Error("Invalid action: " + action)
    }

    _save()
    var active = G.active
    if (Array.isArray(G.active)) {
        active = G.active.map(r => ROLES.indexOf(r))
    } else {
        active = ROLES.indexOf(G.active)
    }
    if (old_active !== G.active || G.undo && G.undo.some(s => s.active !== active)) {
        clear_undo()
    }


    return G
}

exports.finish = function (state, result, message) {
    G = state
    L = G.L
    R = null
    V = null

    _load()
    finish(result, message)
    _save()

    return G
}

exports.query = function (state, role, q, params) {
    G = state
    L = G.L
    R = role
    V = null

    _load()
    var result = on_query(q, params)
    _save()

    return result
}

exports.assert = function (state) {
    if (typeof on_assert === "function") {
        G = state
        L = G.L
        R = null
        V = null
        _load()
        on_assert()
        _save()
    }
}

function _load() {
    R = ROLES.indexOf(R)
    if (Array.isArray(G.active))
        G.active = G.active.map(r => ROLES.indexOf(r))
    else
        G.active = ROLES.indexOf(G.active)
}

function _save() {
    if (Array.isArray(G.active))
        G.active = G.active.map(r => ROLES[r])
    else
        G.active = ROLES[G.active] ?? "None"
}

function _run() {
    for (var i = 0; i < 1000 && L; ++i) {
        var prog = P[L.P]
        if (typeof prog === "function") {
            prog()
        } else if (Array.isArray(prog)) {
            if (L.I < prog.length) {
                try {
                    prog[L.I++]()
                } catch (err) {
                    err.message += "\n\tat P." + L.P + ":" + L.I
                    throw err
                }
            } else {
                end()
            }
        } else {
            if (G.redo_count && !G.redo) {
                push_redo()
            }
            return // state
        }
    }
    if (L)
        throw new Error("runaway script")
}

function _parse(text) {
    var prog = []

    function lex(s) {
        var words = []
        var p = 0, n = s.length, m

        function lex_flush() {
            if (words.length > 0) {
                command(words)
                words = []
            }
        }

        function lex_newline() {
            while (p < n && s[p] === "\n")
                ++p
            lex_flush()
        }

        function lex_semi() {
            ++p
            lex_flush()
        }

        function lex_comment() {
            while (p < n && s[p] !== "\n")
                ++p
        }

        function lex_word() {
            while (p < n && !" \t\n".includes(s[p]))
                ++p
            words.push(s.substring(m, p))
        }

        function lex_qstring(q) {
            var x = 1
            ++p
            while (p < n && x > 0) {
                if (s[p] === q)
                    --x
                ++p
            }
            if (p >= n && x > 0)
                throw new Error("unterminated string")
            words.push(s.substring(m, p))
        }

        function lex_bstring(a, b) {
            var x = 1
            ++p
            while (p < n && x > 0) {
                if (s[p] === a)
                    ++x
                else if (s[p] === b)
                    --x
                ++p
            }
            if (p >= n && x > 0)
                throw new Error("unterminated string")
            words.push(s.substring(m, p))
        }

        while (p < n) {
            while (s[p] === " " || s[p] === "\t")
                ++p
            if (p >= n) break
            m = p
            if (s[p] === "{") lex_bstring("{", "}")
            else if (s[p] === "[") lex_bstring("[", "]")
            else if (s[p] === "(") lex_bstring("(", ")")
            else if (s[p] === '"') lex_qstring('"')
            else if (s[p] === "\n") lex_newline()
            else if (s[p] === ";") lex_semi()
            else if (s[p] === "#") lex_comment()
            else if (s[p] === "/" && s[p + 1] === "/") lex_comment()
            else if (s[p] === "-" && s[p + 1] === "-") lex_comment()
            else lex_word()
        }

        if (words.length > 0)
            command(words)
    }

    function command(line) {
        var ix_loop, ix1, ix2
        var i, k, start, end, array, body

        switch (line[0]) {
            case "set":
                if (line.length !== 3)
                    throw new Error("invalid set - " + line.join(" "))
                emit(line[1] + " = " + line[2])
                break

            case "incr":
                if (line.length !== 2)
                    throw new Error("invalid incr - " + line.join(" "))
                emit("++(" + line[1] + ")")
                break

            case "decr":
                if (line.length !== 2)
                    throw new Error("invalid decr - " + line.join(" "))
                emit("--(" + line[1] + ")")
                break

            case "eval":
                emit(line.slice(1).join(" "))
                break

            case "log":
                emit("log(" + line.slice(1).join(" ") + ")")
                break

            case "call":
                if (line.length === 3)
                    emit("call(" + quote(line[1]) + ", " + line[2] + ")")
                else if (line.length === 2)
                    emit("call(" + quote(line[1]) + ")")
                else
                    throw new Error("invalid call - " + line.join(" "))
                break

            case "goto":
                if (line.length === 3)
                    emit("goto(" + quote(line[1]) + ", " + line[2] + ")")
                else if (line.length === 2)
                    emit("goto(" + quote(line[1]) + ")")
                else
                    throw new Error("invalid goto - " + line.join(" "))
                break

            case "return":
                if (line.length === 1)
                    emit(`end()`)
                else if (line.length === 2)
                    emit(`end(${line[1]})`)
                else
                    throw new Error("invalid return - " + line.join(" "))
                break

            case "while":
                // while (exp) { block }
                if (line.length !== 3)
                    throw new Error("invalid while - " + line.join(" "))
                ix_loop = emit_jz(line[1])
                block(line[2])
                emit_jump(ix_loop)
                label(ix_loop)
                break

            case "for":
                // for i in (start) to (end) { block }
                if (line.length === 7 && line[2] === "in" && line[4] === "to") {
                    i = line[1]
                    start = line[3]
                    end = line[5]
                    body = line[6]
                    emit(`${i} = ${start}`)
                    ix_loop = prog.length
                    block(body)
                    emit(`if (++(${i}) <= ${end}) L.I = ${ix_loop}`)
                    return
                }
                    // for i in (array) { block }
                // NOTE: array is evaluated repeatedly so should be a constant!
                else if (line.length === 5 && line[2] === "in") {
                    k = line[1]
                    i = k.replace(/^G\./, "L.G_") + "_"
                    array = line[3]
                    body = line[4]
                    emit(`${i} = 0`)
                    ix_loop = emit(`if (${i} < ${array}.length) { ${k} = ${array}[${i}++] } else { delete ${i} ; L.I = % }`)
                    block(body)
                    emit_jump(ix_loop)
                    label(ix_loop)
                } else {
                    throw new Error("invalid for - " + line.join(" "))
                }
                break

            case "if":
                // if (exp) { block}
                // if (exp) { block } else { block }
                // TODO: if (exp) { block } elseif (exp) { block } else { block }
                ix1, ix2
                if (line.length === 3) {
                    ix1 = emit_jz(line[1])
                    block(line[2])
                    label(ix1)
                } else if (line.length === 5 && line[3] === "else") {
                    ix1 = emit_jz(line[1])
                    block(line[2])
                    ix2 = emit_jump()
                    label(ix1)
                    block(line[4])
                    label(ix2)
                } else {
                    throw new Error("invalid if - " + line.join(" "))
                }
                break

            default:
                throw new Error("unknown command - " + line.join(" "))
        }
    }

    function quote(s) {
        if ("{[(`'\"".includes(s[0]))
            return s
        return '"' + s + '"'
    }

    function emit_jz(exp, to = "%") {
        return emit("if (!(" + exp + ")) L.I = " + to)
    }

    function emit_jump(to = "%") {
        return emit("L.I = " + to)
    }

    function emit(s) {
        prog.push(s)
        return prog.length - 1
    }

    function label(ix) {
        prog[ix] = prog[ix].replace("%", prog.length)
    }

    function block(body) {
        if (body[0] !== "{")
            throw new Error("expected block")
        lex(body.slice(1, -1))
    }

    lex(text)

    return prog
}

function script(text) {
    return text
}

(function _compile() {
    var cache = {}
    for (var name in P) {
        if (typeof P[name] === "string") {
            var prog = []
            try {
                for (var inst of _parse(P[name])) {
                    try {
                        prog.push(cache[inst] ??= eval("(function(){" + inst + "})"))
                    } catch (err) {
                        err.message += "\n\tat (" + inst + ")"
                        throw err
                    }
                }
            } catch (err) {
                err.message += "\n\tat P." + name
                throw err
            }
            P[name] = prog
        }
    }
})()

/* LIBRARY */

function clear_undo() {
    if (G.undo) {
        G.undo.length = 0
    }
    if (G.prepared_undo) {
        G.undo = G.prepared_undo
        G.prepared_undo = null
        if (globalThis.RTT_FUZZER) {
            G.undo = []
        }
    }
    if (G.redo && G.redo.changed_control) {
        G.redo = null
        G.redo_count = 0
    } else if (G.redo) {
        G.redo.changed_control = 1
    }
}

function push_undo() {
    if (G.undo) {
        G.undo.push(copy_state())
    }
}

function copy_offensive(original) {
    var copy, k, v
    copy = {}
    for (k in original) {
        v = original[k]
        if (k === "weather_rollback" || k === "draw")
            continue
        if (typeof v === "object" && v !== null)
            v = object_copy(v)
        copy[k] = v
    }
    return copy
}

function copy_state() {
    var copy, k, v
    copy = {}
    for (k in G) {
        v = G[k]
        if (k === "undo")
            continue
        if (k === "supply_cache")
            continue
        if (k === "overstack_cache")
            continue
        else if (k === "redo")
            continue
        else if (k === "persisted_undo")
            continue
        else if (k === "prepared_undo")
            continue
        else if (k === "log")
            v = v.length
        else if (typeof v === "object" && v !== null)
            v = object_copy(v)
        copy[k] = v
    }
    return copy
}

function pop_undo() {
    if (G.undo) {
        var state = G.undo.pop()
        G.log.length = state.log
        restore_state(state)
    }
}

function pop_redo() {
    if (G.redo) {
        delete G.redo.changed_control
        push_undo()
        G.log.length = G.redo.log[0]
        for (var i = 1; i < G.redo.log.length; i++) {
            G.log.push(G.redo.log[i])
        }
        restore_state(G.redo)
        push_redo()
        G.redo.changed_control = 1
    }
}

function restore_state(state) {
    if (state) {
        state.log = G.log
        state.undo = G.undo
        state.redo = G.redo
        state.persisted_undo = G.persisted_undo
        state.prepared_undo = G.prepared_undo
        var supply = 1
        if (state.supply_cache_id === G.supply_cache_id) {
            state.supply_cache = G.supply_cache
            supply = 0
        }
        G = state
        L = G.L
        if (supply && G.supply_mode) {
            check_supplied_hexes(G.supply_mode - 1)
        } else if (supply) {
            check_supply()
        }
    }
}

/*
    How redo works: after prepare_redo() module will prepare snapshot just after next user entry point will be found
    G.redo_count is a flag, when it not set but G.redo present "redo" action will be able. Important - redo snapshot do
    not hold his own undo stack, but push to undo state when redo called (to keep for user option returns to starting point).

    Redo data should be erased after active user changed.
    G.persisted_undo & G.prepared_undo need to keep original undo stack when active user changed even if some opponent actions
    done between, like : 1JP->2JP->3JP->1AP->2AP->4JP->5JP
    At action 5 japan will be able to undo up to JP1, + if he undo to action 1JP-3JP it will able to redo to start of 4JP.
 */

function prepare_redo() {
    if (!G.redo_count) {
        G.redo_count = 0
    }
    G.redo_count++
    G.redo = null
}

function push_redo() {
    G.redo = copy_state()
    if (G.prepared_undo) {
        G.redo.undo = object_copy(G.prepared_undo)
    } else {
        G.redo.undo = object_copy(G.undo)
    }
    G.redo.log = [0]
    if (G.redo.undo.length > 0) {
        G.redo.log[0] = G.redo.undo[0].log
    }
    for (var i = G.redo.log[0]; i < G.log.length; i++) {
        G.redo.log.push(G.log[i])
    }
}

function random(range) {
    // An MLCG using integer arithmetic with doubles.
    // https://www.ams.org/journals/mcom/1999-68-225/S0025-5718-99-00996-5/S0025-5718-99-00996-5.pdf
    // m = 2**35 − 31
    return (G.seed = G.seed * 200105 % 34359738337) % range
}

function random_bigint(range) {
    // Largest MLCG that will fit its state in a double.
    // Uses BigInt for arithmetic, so is an order of magnitude slower.
    // https://www.ams.org/journals/mcom/1999-68-225/S0025-5718-99-00996-5/S0025-5718-99-00996-5.pdf
    // m = 2**53 - 111
    return (G.seed = Number(BigInt(G.seed) * 5667072534355537n % 9007199254740881n)) % range
}

function shuffle(list) {
    // Fisher-Yates shuffle
    var i, j, tmp
    for (i = list.length - 1; i > 0; --i) {
        j = random(i + 1)
        tmp = list[j]
        list[j] = list[i]
        list[i] = tmp
    }
}

function shuffle_bigint(list) {
    // Fisher-Yates shuffle
    var i, j, tmp
    for (i = list.length - 1; i > 0; --i) {
        j = random_bigint(i + 1)
        tmp = list[j]
        list[j] = list[i]
        list[i] = tmp
    }
}

/* }}} */

freeze_all()

//# sourceMappingURL=rules.js.map
