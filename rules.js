"use strict"

// WARNING: Contains significant deviations from the standard framework.
// WARNING: Needs minor modifications to run in the fuzzer.
// WARNING: Framework modifications for this game are WIP and likely contain latent bugs.

const RUSSIA = 0
const FRANCE = 1

const ROLES = [ "Russia", "France" ]
// Convenient alias for initializing multi-active states
const MULTI_ACTIVE = ROLES.map(name => ROLES.indexOf(name))

var G, L, A, R, V, P = {}
// Could-play event checks
var E = {}

const NONE = -1
const PASS = -2

// === CONSTANTS ===
const data = require("./data")

/* CARDS */
const C_DUMMY_RU = 0
const C_WELL_DISCIPLINED_RETREAT = 1
const C_CONFUSED_RETREAT = 2
const C_OPOLCHENIE = 3
const C_EVASIVE_MANEUVERS = 4
const C_IDLE_RESERVES = 5
const C_BAGRATIONS_RETREAT = 6
const C_INDECISION = 7
const C_FIGHTING_WITHDRAWAL = 8
const C_UNINSPIRED_TACTICS = 9
const C_SCORCHED_EARTH = 10
const C_HOLY_MOTHER_RUSSIA_RU = 11
const C_OUTFLANKING_RU = 12
const C_GARRISON_TROOPS = 13
const C_EXTREME_WEATHER_RU = 14
const C_PRIDE_AND_HESITATION = 15
const C_KUTUZOV_APPOINTED = 16
const C_THE_FINLAND_CORPS = 17
const C_TREATY_OF_BUCHAREST = 18
const C_THE_CZAR_LEAVES_THE_ARMY = 19
const C_FLYING_COLUMNS = 20
const C_OVERSTRETCHED_LOGISTICS = 21
const C_CITY_ABLAZE = 22
const C_STUBBORN_REARGUARD_RU = 23
const C_NEW_POSTING = 24
const C_EXHAUSTING_MARCH_1 = 25
const C_EXHAUSTING_MARCH_2 = 26
const C_UNEXPECTED_RETREAT = 27
const C_POOR_COORDINATION_RU = 28
const C_CAVALRY_SCREENING = 29
const C_DEVASTATED_LANDSCAPE = 30
const C_STOIC_INFANTRY = 31
const C_THE_ARTILLERY_CORPS = 32
const C_FORTIFICATIONS = 33
const C_PLATOVS_COSSACKS = 34
const C_FICKLE_HABSBURGS = 35
const C_INFANTRY_SQUARES_RU = 36
const C_ENVELOPING_MOVES = 37
const C_KONSTANTINES_CORPS = 38
const C_CAVALRY_CHARGE_RU = 39
const C_DELAYED_FORCES_RU = 40
const C_FIERCE_FIGHTING_RU = 41
const C_COMMAND_FRICTION = 42
const C_EXHAUSTED_HORSES = 43
const C_DISEASE_AND_STARVATION = 44
const C_POOR_LOGISTICS = 45
const C_DEVASTATED_COUNTRYSIDE = 46
const C_TREACHEROUS_ALLIES = 47
const C_DISORDERLY_MARCH = 48
const C_COSSACK_PATROLS = 49
const C_CRUMBLING_COHESION = 50
const C_UNRELIABLE_GERMANS = 51
const C_BARCLAY_DE_TOLLY_RESIGNS = 52
const C_AGGRESSIVE_COSSACKS = 53

const C_DUMMY_FR = 54
const C_HARD_MARCHING_1 = 55
const C_HARD_MARCHING_2 = 56
const C_WAR_WEARINESS = 57
const C_HOLY_MOTHER_RUSSIA_FR = 58
const C_POLISH_SUPPORT = 59
const C_OUTFLANKING_FR_1 = 60
const C_UNSUCCESSFUL_DISENGAGEMENT = 61
const C_INFIGHTING_AND_INTRIGUE = 62
const C_FAST_MARCHING_1 = 63
const C_FAST_MARCHING_2 = 64
const C_GRAND_BATTERY = 65
const C_CAVALRY_CHARGE_FR = 66
const C_MURATS_CAVALRY = 67
const C_SKILLFULL_MANEUVERS = 68
const C_PEACE_OFFER = 69
const C_INFANTRY_SQUARES_FR = 70
const C_DAVOUT_TAKES_COMMAND = 71
const C_OUTFLANKING_FR_2 = 72
const C_IX_CORPS_ARRIVES = 73
const C_XI_CORPS_ARRIVES = 74
const C_CONFUSING_ORDERS = 75
const C_POOR_COMMUNICATIONS = 76
const C_POOR_COORDINATION_FR = 77
const C_JEROME_GOES_HOME = 78
const C_GOOD_LEADERSHIP = 79
const C_COMBINED_ARMS = 80
const C_CONFUSIONS_AND_DELAYS = 81
const C_SAINT_CYRS_VI_CORPS = 82
const C_EBLES_PONTONEERS = 83
const C_STUBBORN_REARGUARD_FR = 84
const C_THE_IMPERIAL_GUARD = 85
const C_DELAYED_FORCES_FR = 86
const C_NAPOLEONS_MARSHALS = 87
const C_FIERCE_FIGHTING_FR = 88
const C_NEYS_III_CORPS = 89
const C_EUGENES_IV_CORPS = 90
const C_PONIATOWSKIS_V_CORPS = 91
const C_INFERIOR_GUNPOWDER = 92
const C_CHAOS_IN_THE_REAR_AREAS = 93
const C_VULNERABLE_SUPPLY_LINES = 94
const C_FREEZING_WEATHER = 95
const C_EXTREME_WEATHER_FR = 96
const C_LOGISTICS_COLLAPSE = 97
const C_CHAOTIC_FOOD_DISTRIBUTION = 98
const C_MUCH_NEEDED_VICTUALS = 99
const C_ENERGETIC_LEADERSHIP = 100
const C_INFERIOR_MUSKETRY = 101
const C_NAPOLEON_RETURNS_TO_PARIS = 102
const C_TOUGH_REARGUARD = 103
const C_COURAGE_OF_DESPERATION = 104
const C_THE_OLD_GUARD = 105
const C_NEYS_ESCAPE = 106
const C_LETHARGIC_PURSUIT = 107

/* TIME & SEASONS */
const SUMMER = 0
const WINTER = 1
const BOTH = 2

const SEASON_NAMES = Object.freeze({
	[SUMMER]: "Summer",
	[WINTER]: "Winter"
})

const JUNE = 0
const JULY = 1
const AUG = 2
const SEPT = 3
const OCT = 4
const NOV = 5

const JUNE_5 = 0

const MONTH_NAMES = Object.freeze({
	[JUNE]: "June",
	[JULY]: "July",
	[AUG]: "August",
	[SEPT]: "September",
	[OCT]: "October",
	[NOV]: "November",
})

/* AREAS */
const HIDDEN = -2
const OUT_OF_PLAY = -1
const POOL = 0

const S_PRUSSIA_NORTH = 1 // The northern of the two "Prussia" areas
const S_KALTINENAI = 3
const S_PRUSSIA_SOUTH = 5
const S_KALVARIJA = 6
const S_SUWALKI = 7
const S_GRODNO = 9
const S_SZCZUCZY = 10
const S_GRAND_DUCHY_OF_WARSAW_NORTH = 11
const S_BIALYSTOK = 12
const S_GRAND_DUCHY_OF_WARSAW_SOUTH = 14
const S_AUSTRIA = 16
const S_ZAMOSC = 18
const S_RIGA = 19
const S_VENDEN = 20
const S_MITAU = 22
const S_ECKAU = 23
const S_SIAULAI = 24
const S_VILKOMIR = 27
const S_UNNAMED_B2 = 28
const S_KOVNO = 29
const S_VILNA = 30
const S_LIDA = 33
const S_VOLKOVYSK = 34
const S_SLONIM = 35
const S_PRUZHANY = 36
const S_BIELSK = 37
const S_KOBRYN = 38
const S_BREST = 39
const S_RATNO = 40
const S_KOVEL = 41
const S_VLADIMIR_B6 = 43 // Two areas named Vladimir on map, so added extra identifying info
const S_LUTSK = 44
const S_DUBNO = 45
const S_LIVONIA = 46
const S_OSTROV = 47
const S_JAKOBSTADT = 49
const S_DUNABURG = 51
const S_DRISSA = 52
const S_VIDZY = 53
const S_SALAKAS = 54
const S_SVENCIONYS = 55
const S_DOKSHITSY = 56
const S_MOLODECHNO = 58
const S_MINSK = 60
const S_PLESHCHENITSY = 61
const S_NOVGRUDOK = 62
const S_NESVICH = 63
const S_SLUTSK = 64
const S_PINSK = 66
const S_ROVNO = 68
const S_MOLDAVIA = 71
const S_PSKOV = 72
const S_SEVEZH = 75
const S_POLOTSK = 77
const S_DISNA = 78
const S_KAMEN = 79
const S_KOKHANOVO = 82
const S_BORISOV = 83
const S_MOGILEV = 84
const S_BOBRUYSK = 85
const S_RAGOSTOV = 87
const S_MOZYR = 88
const S_ZHITOMIR = 91
const S_KIEV = 92
const S_BEZHANITZY = 93
const S_TOROPETS = 96
const S_PORECZIE = 99
const S_VITEBSK = 100
const S_SMOLENSK = 101
const S_BABINOVICHI = 102
const S_ORSHA = 103
const S_MSTISLAVL = 104
const S_UNNAMED_E4 = 105 // Unnamed areas are named "Unnamed " + sector
const S_UKRAINE = 113
const S_DUKHOVSHCHINA = 115
const S_VYAZMA = 118
const S_DOROGOBUZH = 119
const S_SVERSKOVO = 120
const S_ROSLAVL = 122
const S_BRYANSK = 123
const S_TORZHOK = 131
const S_TVER = 132
const S_GZHATSK = 136
const S_MOZHAYSK = 137
const S_MALOYAROSLAVET = 139
const S_TARUTINO = 140
const S_KALUGA = 142
const S_KOSELYSK = 143
const S_OREL = 145
const S_VORONEZH = 147
const S_VLADIMIR_H1 = 149
const S_MOSCOW = 150
const S_UNNAMED_H2 = 151
const S_RYAZAN = 153
const FRENCH_CASUALTIES = 157

const FIRST_AREA = 1
const LAST_AREA = 156
const NUM_AREAS = 158

const ROAD = 1
const TRACK = 2

// Supply sources (saves some space in data.js)
const SUPPLY_SOURCES = [
	[ S_RIGA, S_LIVONIA, S_PSKOV, S_UKRAINE, S_TORZHOK, S_VORONEZH, S_VLADIMIR_H1, S_UNNAMED_H2, S_RYAZAN ],
	[ S_PRUSSIA_SOUTH, S_GRAND_DUCHY_OF_WARSAW_NORTH, S_GRAND_DUCHY_OF_WARSAW_SOUTH, S_AUSTRIA ]
]
const OFF_MAP_AREAS = filter_areas(area => is_off_map(area)).sort()
const FRENCH_OFF_MAP_AREAS = OFF_MAP_AREAS.filter(area => data.areas?.[area]?.nation === FRANCE).sort()

const KEY_CITIES = filter_areas(area => is_key_city(area)).sort()

/* LEADERS */
const L_ALEXANDER = 0
const L_KUTUZOV = 1
const L_DE_TOLLY = 2
const L_BAGRATION = 3
const L_TORMASOV = 4
const L_WITTGENSTEIN = 5
const L_CHICHAGOV = 6
const L_PLATOV = 7

const L_NAPOLEON = 8
const L_JEROME = 9
const L_DE_BEAUHARNAIS = 10 // Used names on counters, he is referred to as 'Eugène' in other places
const L_DAVOUT = 11
const L_MURAT = 12
const L_SCHWARZENBERG = 13

const FIRST_RUSSIAN_LEADER = 0
const LAST_RUSSIAN_LEADER = 7
const FIRST_FRENCH_LEADER = 8
const LAST_FRENCH_LEADER = 13

const ALL_LEADERS = []
for (let leader = FIRST_RUSSIAN_LEADER; leader <= LAST_FRENCH_LEADER; ++leader) { ALL_LEADERS.push(leader) }

const ALL_RUSSIAN_LEADERS = ALL_LEADERS.filter(leader => leader_faction(leader) === RUSSIA)
const ALL_FRENCH_LEADERS = ALL_LEADERS.filter(leader => leader_faction(leader) === FRANCE)

const NUM_LEADERS = 14

/* ORDERS */
const FORCED_MARCH = 0
const CAVALRY_PATROLS = 1
const MARCH = 2
const EVADE = 3
const DEFEND = 4
const RALLY = 5
const COSSACK_RAID = 6
const PLACE_DEPOT = 7
const FORAGE = 8
const DUMMY_ORDER = 9

const FIRST_RUSSIAN_ORDER = 1
const LAST_RUSSIAN_ORDER = 28
const FIRST_FRENCH_ORDER = 29
const LAST_FRENCH_ORDER = 53

const FIRST_ORDER = FIRST_RUSSIAN_ORDER
const LAST_ORDER = LAST_FRENCH_ORDER

const NUM_ORDER_TYPES = 10
const NUM_ORDERS = 54

/* SPs */
// SP states (by type and nationality)
// Easier to split as separate numbers for bitpacking
const FRESH_INFANTRY = 0
const EXHAUSTED_INFANTRY = 1
const FRESH_CAVALRY = 2
const EXHAUSTED_CAVALRY = 3
const FRESH_COSSACK = 4
const EXHAUSTED_COSSACK = 5
const FRESH_GUARD = 6
const EXHAUSTED_GUARD = 7
const FRESH_PRUSSIAN_INFANTRY = 8
const EXHAUSTED_PRUSSIAN_INFANTRY = 9
const FRESH_AUSTRIAN_INFANTRY = 10
const EXHAUSTED_AUSTRIAN_INFANTRY = 11

const SP_TYPE_NAMES = Object.freeze({
	[FRESH_INFANTRY]: "Infantry",
	[EXHAUSTED_INFANTRY]: "Exh. Infantry",
	[FRESH_CAVALRY]: "Cavalry",
	[EXHAUSTED_CAVALRY]: "Exh. Cavalry",
	[FRESH_COSSACK]: "Cossack",
	[EXHAUSTED_COSSACK]: "Exh. Cossack",
	[FRESH_GUARD]: "Guard",
	[EXHAUSTED_GUARD]: "Exh. Guard",
	[FRESH_PRUSSIAN_INFANTRY]: "Pr. Infantry",
	[EXHAUSTED_PRUSSIAN_INFANTRY]: "Exh. Pr. Infantry",
	[FRESH_AUSTRIAN_INFANTRY]: "Au. Infantry",
	[EXHAUSTED_AUSTRIAN_INFANTRY]: "Exh. Au. Infantry"
})

const HALF_STRENGTH = 0
const FULL_STRENGTH = 1

const ALL_SP_TYPES = []
for (let sp_type = FRESH_INFANTRY; sp_type <= EXHAUSTED_AUSTRIAN_INFANTRY; ++sp_type) { ALL_SP_TYPES.push(sp_type) }

const FRESH_SP_TYPES = ALL_SP_TYPES.filter(is_fresh_sp_type)
const EXHAUSTED_SP_TYPES = ALL_SP_TYPES.filter(is_exhausted_sp_type)
const ALLIED_SP_TYPES = ALL_SP_TYPES.filter(type => is_prussian_sp(type) || is_austrian_sp(type))

const NUM_SP_TYPES = 12

/* DEPOTS */
const NUM_RUSSIAN_DEPOTS = 14
const NUM_FRENCH_DEPOTS = 7

const FIRST_RUSSIAN_DEPOT = 0
const LAST_RUSSIAN_DEPOT = 13
const FIRST_FRENCH_DEPOT = 14
const LAST_FRENCH_DEPOT = 20

/* DICE & TABLES */
// NOTE: These dice follow the order of declaration in /icons/.
const FRENCH_BATTLE_DIE = Object.freeze({
	1: -1,
	2: -1,
	3: 2,
	4: 2,
	5: 3,
	6: 4
})

const FR_WINTER_ONLY_MINUS_1 = 2
const FR_SUMMER_ONLY_4 = 6

const RUSSIAN_BATTLE_DIE = Object.freeze({
	1: -2,
	2: 1,
	3: 1,
	4: 1,
	5: 2,
	6: 3,
})

const RU_DEFENDING_ONLY_1 = 2

const BATTLE_TABLE = Object.freeze([
	{ min: 0, max: 2, hits: 0 },
	{ min: 3, max: 5, hits: 1 },
	{ min: 6, max: 9, hits: 2 },
	{ min: 10, max: 13, hits: 3 },
	{ min: 14, max: 17, hits: 4 },
	{ min: 18, max: 22, hits: 5 },
	{ min: 23, max: 27, hits: 6 },
	{ min: 28, max: 33, hits: 7 },
	{ min: 34, max: 1000, hits: 8 }, //No max
])

const SUMMER_WEATHER_DIE = Object.freeze({
	1: -2,
	2: -1,
	3: function(player) { return player === RUSSIA ? -1 : 0 },
	4: 0,
	5: 1,
	6: 1
})

const WINTER_WEATHER_DIE = Object.freeze({
	1: -1,
	2: 0,
	3: function(player) { return player === RUSSIA ? 0 : 1 },
	4: 1,
	5: 2,
	6: 3
})

const ATTRITION_TABLE = Object.freeze([
	[[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 1], [0, 1]], // 1
	[[0, 0], [0, 0], [0, 0], [0, 0], [0, 1], [1, 1], [1, 1]], // 2
	[[0, 0], [0, 0], [0, 0], [0, 0], [1, 1], [1, 1], [2, 1]], // 3
	[[0, 0], [0, 0], [0, 0], [0, 1], [1, 1], [2, 1], [2, 2]], // 4
	[[0, 0], [0, 0], [0, 0], [1, 1], [1, 1], [2, 1], [2, 2]], // 5
	[[0, 0], [0, 0], [0, 1], [1, 1], [1, 1], [2, 2], [3, 2]], // 6
	[[0, 0], [0, 0], [1, 1], [1, 1], [2, 1], [2, 2], [4, 2]], // 7-8
	[[0, 0], [0, 1], [1, 1], [1, 1], [2, 2], [2, 2], [4, 3]], // 9-11
	[[0, 1], [1, 1], [1, 1], [2, 1], [2, 2], [3, 2], [5, 3]], // 12-14
	[[1, 1], [1, 1], [2, 1], [2, 2], [3, 2], [4, 3], [6, 3]], // 15-20
	[[1, 1], [2, 1], [2, 2], [3, 2], [4, 3], [5, 3], [7, 3]], // 21+
])

// === DATA ACCESSORS ===
function enemy(player) {
	return 1 - player
}

/* CARDS */
function card_owner(card) {
	return data.cards[card].who
}

function card_season(card) {
	return data.cards[card].season
}

function is_must_play(card) {
	return data.cards[card].immediate
}

function card_ops(card) {
	return data.cards[card].ops
}

function must_permanently_remove(card) {
	return data.cards[card].permanently_remove
}

function dummy(player) {
	return player === RUSSIA ? C_DUMMY_RU : C_DUMMY_FR
}

function is_dummy(card) {
	return card === C_DUMMY_RU || card === C_DUMMY_FR
}

function hand(player) {
	return G.hand[player]
}

function non_dummy_cards_in_hand(player) {
	return hand(player).filter(card => !is_dummy(card))
}

function count_non_dummy_cards_in_hand(player) {
	return array_count(hand(player), card => !is_dummy(card))
}

function has_any_card(player) {
	return count_non_dummy_cards_in_hand(player) > 0
}

function hand_has(player, card) {
	return set_has(hand(player), card)
}

function deck(player) {
	return G.deck[player]
}

function discard_pile(player) {
	return G.discard[player]
}

function removed_cards(player) {
	return G.removed[player]
}

/* AREAS */
function area_name(area) {
	return data.areas[area].name
}

function area_type(area) {
	return data.areas[area].type
}

function area_vp(area) {
	return data.areas[area].vp ?? 0
}

function is_fortress_town(area) {
	return data.areas[area].fortress
}

function is_depot_town(area) {
	return data.areas[area].depot
}

function is_key_city(area) {
	return area_type(area) === "key_city"
}

function all_key_cities() {
	return KEY_CITIES
}

function is_off_map(area) {
	return area_type(area) === "off_map"
}

function is_vp_area(area) {
	return area_vp(area) > 0
}

function get_track_adjacent(area) {
	return data.areas[area].track
}

function get_road_adjacent(area) {
	return data.areas[area].road
}

function adjacent_of_type(area, type) {
	return type === ROAD ? get_road_adjacent(area) : get_track_adjacent(area)
}

function get_all_adjacent(area) {
	return [ ...(get_track_adjacent(area) ?? []), ...(get_road_adjacent(area) ?? []) ]
}

function can_enter(player, area) {
	return data.areas[area].nation === null || data.areas[area].nation === player
}

function is_friendly_off_map_area(player, area) {
	return can_enter(player, area) && is_off_map(area)
}

function is_russian_controlled(area) {
	return !is_french_controlled(area)
}

function is_french_controlled(area) {
	return is_friendly_off_map_area(FRANCE, area)
	|| (has_friendly_sp(FRANCE, area) && !has_friendly_sp(RUSSIA, area))
}

function is_friendly_controlled(player, area) {
	return player === FRANCE ? is_french_controlled(area) : is_russian_controlled(area)
}

function is_enemy_controlled(player, area) {
	return is_friendly_controlled(enemy(player), area)
}

function on_map(area) {
	return area !== POOL && area !== OUT_OF_PLAY && area !== FRENCH_CASUALTIES
}

function supply_sources(player) {
	return SUPPLY_SOURCES[player].slice()
}

function filter_areas(callback) {
	let areas = []
	for (let area = FIRST_AREA; area <= LAST_AREA; ++area) {
		if (callback(area))
			set_add(areas, area)
	}
	return areas
}

/* LEADERS */
function leader_faction(leader) {
	return data.leaders[leader].faction
}

// G.seniority tracks who commands who when two leaders have the same seniority.
function leader_seniority(leader) {
	return data.leaders[leader].seniority
}

function leader_vp(leader) {
	return data.leaders[leader].vp
}

function leader_short_name(leader) {
	return data.leaders[leader].short_name
}

function leader_location(leader) {
	return G.leaders[leader]
}

function leader_on_map(leader) {
	return on_map(leader_location(leader))
}

function first_leader(player) {
	return player === RUSSIA ? FIRST_RUSSIAN_LEADER : FIRST_FRENCH_LEADER
}

function last_leader(player) {
	return player === RUSSIA ? LAST_RUSSIAN_LEADER : LAST_FRENCH_LEADER
}

function friendly_leaders(player) {
	return player === RUSSIA ? ALL_RUSSIAN_LEADERS : ALL_FRENCH_LEADERS
}

function seniormost_leader(player, area) {
	return G.seniority[player].find(leader => leader_location(leader) === area) ?? -1
}

function is_seniormost_leader(leader, area) {
	return seniormost_leader(leader_faction(leader), area) === leader
}

function areas_with_leaders(player) {
	let areas = []
	for (let leader of friendly_leaders(player)) {
		if (leader_on_map(leader)) {
			set_add(areas, leader_location(leader))
		}
	}
	return areas
}

function areas_with_multiple_leaders(player) {
	let areas = [], seen = []
	for (let leader = first_leader(player); leader <= last_leader(player); ++leader) {
		const area = leader_location(leader)
		if (set_has(seen, area)) {
			set_add(areas, area)
		} else {
			set_add(seen, area)
		}
	}
	return areas
}

function has_friendly_leader(player, area) {
	return friendly_leaders(player).some(leader => leader_location(leader) === area)
}

function leaders_at_area(player, area) {
	return friendly_leaders(player).filter(leader => leader_location(leader) === area)
}

function has_any_leader(player) {
	for (let leader = first_leader(player); leader <= last_leader(player); ++leader) {
		if (leader_on_map(leader)) return true
	}
	return false
}

/* ORDERS */
function order_owner(order) {
	return data.orders[order].owner
}

function order_type(order) {
	return data.orders[order].type
}

function order_location(order) {
	return G.orders[order]
}

function has_any_order(area) {
	return G.orders.includes(area)
}

function first_order(player) {
	return player === RUSSIA ? FIRST_RUSSIAN_ORDER : FIRST_FRENCH_ORDER
}

function last_order(player) {
	return player === RUSSIA ? LAST_RUSSIAN_ORDER : LAST_FRENCH_ORDER
}

function orders_at_area(player, area) {
	let orders = []
	for (let order = first_order(player); order <= last_order(player); ++order) {
		if (order_location(order) === area) {
			set_add(orders, order)
		}
	}
	return orders
}

function has_order(player, area) {
	return orders_at_area(player, area).length > 0
}

function has_non_dummy_order(player, area) {
	return orders_at_area(player, area).some(order => order_type(order) !== DUMMY_ORDER)
}

function has_order_of_type(player, type, area) {
	return orders_at_area(player, area).some(order => order_type(order) === type)
}

function has_order_of_changeable_type(player, current_type, area) {
	for (let type = FORAGE; type > current_type; --type) {
		if (has_order_of_type(player, type, area)) { return true }
	}
	return false
}

function order_on_map(order) {
	return on_map(order_location(order))
}

function areas_with_orders(player) {
	let areas = []
	for (let order = first_order(player); order < last_order(player); ++order) {
		if (order_on_map(order))
			set_add(areas, order_location(order))
	}
	return areas
}

function areas_with_enemy_orders(player) {
	return areas_with_orders(enemy(player))
}

/* SPs */
function sp_type_name(sp_type) {
	return SP_TYPE_NAMES[sp_type]
}

function area_sp_entries(area, fallback = null) {
	return map_get(G.sps, area, fallback)
}

function has_any_sp(area) {
	return map_has(G.sps, area)
}

function has_friendly_sp(player, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === player) ?? false
}

function has_enemy_sp(player, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === enemy(player)) ?? false
}

function has_friendly_sp_adjacent(player, area) {
	return get_all_adjacent(area).some(a => has_friendly_sp(player, a))
}

function has_fresh_sp(player, area) {
	return area_sp_entries(area)?.some(entry => {
		sp_player(entry) === player && is_fresh_sp_type(sp_type(entry))
	}) ?? false
}

function has_exhausted_sp(player, area) {
	return area_sp_entries(area)?.some(entry => {
		sp_player(entry) === player && is_exhausted_sp_type(sp_type(entry))
	}) ?? false
}

function has_sp_of_type(player, type, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === player && sp_type(entry) === type) ?? false
}

function get_sp_entry(player, area, type, fallback = null) {
	return area_sp_entries(area)?.find(entry => sp_player(entry) === player && sp_type(entry) === type) ?? fallback
}

function count_sps_of_type(player, type, area) {
	if (!has_any_sp(area)) { return 0 }
	for (let entry of area_sp_entries(area)) {
		if (sp_player(entry) === player && sp_type(entry) === type) {
			return sp_num(entry)
		}
	}
	return 0
}

function sp_types_at_area(player, area) {
	return area_sp_entries(area).filter(entry => sp_player(entry) === player).map(entry => sp_type(entry))
}

function is_fresh_sp_type(sp_type) {
	return !is_exhausted_sp_type(sp_type)
}

function is_exhausted_sp_type(sp_type) {
	return !!(sp_type & 1)
}

function fresh_version(sp_type) {
	return sp_type - 1
}

function exhausted_version(sp_type) {
	return sp_type + 1
}

function is_infantry(type) {
	return type === FRESH_INFANTRY || type === EXHAUSTED_INFANTRY || is_prussian_sp(type) || is_austrian_sp(type)
}

function is_fresh_infantry(type) {
	return is_fresh_sp_type(type) && is_infantry(type)
}

function is_exhausted_infantry(type) {
	return is_exhausted_sp_type(type) && is_infantry(type)
}

function has_infantry_sp(player, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === player && is_infantry(sp_type(entry))) ?? false
}

function has_cavalry_sp(player, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === player && is_cavalry(sp_type(entry))) ?? false
}

function has_cossack_sp(player, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === player && is_cossack(sp_type(entry))) ?? false
}

function has_guard_sp(player, area) {
	return area_sp_entries(area)?.some(entry => sp_player(entry) === player && is_guard(sp_type(entry))) ?? false
}

function is_cavalry(type) {
	return type === FRESH_CAVALRY || type === EXHAUSTED_CAVALRY
}

function is_cossack(type) {
	return type === FRESH_COSSACK || type === EXHAUSTED_COSSACK
}

function is_guard(type) {
	return type === FRESH_GUARD || type === EXHAUSTED_GUARD
}

function is_french_sp(type) {
	return !set_has(ALLIED_SP_TYPES, type)
}

function is_prussian_sp(type) {
	return type === FRESH_PRUSSIAN_INFANTRY || type === EXHAUSTED_PRUSSIAN_INFANTRY
}

function is_austrian_sp(type) {
	return type === FRESH_AUSTRIAN_INFANTRY || type === EXHAUSTED_AUSTRIAN_INFANTRY
}

function count_sps(player, area) {
	if (!has_any_sp(area)) { return 0 }
	return area_sp_entries(area).reduce((a, c) => a + sp_num(c), 0)
}

function count_sps_of_types(player, types, areas) {
	let c = 0
	for (let area of areas)
		c += types.reduce((count, ct) => count + count_sps_of_type(player, ct, area), 0)
	return c
}

function has_any_sp_on_map(player) {
	return map_keys(G.sps).some(area => has_friendly_sp(player, area))
}

function areas_with_sps(player) {
	let areas = []
	map_for_each(G.sps, (area, entries) => {
		if (entries.some(entry => sp_player(entry) === player)) {
			set_add(areas, area)
		}
	})
	return areas
}

function move_strength(player, move_type) {
	if ((player === FRANCE && is_event_active(C_FREEZING_WEATHER)) || move_type === FORCED_MARCH)
		return HALF_STRENGTH
	return FULL_STRENGTH
}

/* TIME */
function turn() {
	return Object.hasOwn(G, "turn") ? G.turn : G.start_turn
}

function month() {
	return Math.ceil(turn() / 6)
}

function season() {
	return (month() >= OCT || G.scenario === SC_THE_RETREAT_OF_THE_GRANDE_ARMEE) ? WINTER : SUMMER
}

function is_resource_turn() {
	return turn() % 6 === 1
}

function turn_name() {
	let month_name = MONTH_NAMES[month(turn())]
	let turn_name = is_resource_turn(turn()) ? "– Resources Phase" : (turn() % 6 === 0) ? "5" : turn() % 6 - 1
	return month_name + " " + turn_name
}

function season_name() {
	return SEASON_NAMES[season()]
}

/* VP */
function vp_advantage() {
	return G.vp > 0 ? FRANCE : (G.vp < 0 ? RUSSIA : NONE)
}

function battle_vp_shift_amount(losses) {
	log(`${ROLES[current_battle_winner()]} eliminated ${losses} SPs.`)
	return losses <= 11 ? Math.floor(losses / 3) : 5
}

/* INITIATIVE */
function initiative() {
	return (G.initiative > 0) ? FRANCE : RUSSIA
}

function initiative_level() {
	return Math.abs(G.initiative)
}

/* DEPOTS */
function depot_owner(depot) {
	return depot >= first_depot(FRANCE) ? FRANCE : RUSSIA
}

function depot_area(depot) {
	return G.depots[depot]
}

function first_depot(player) {
	return player === RUSSIA ? FIRST_RUSSIAN_DEPOT : FIRST_FRENCH_DEPOT
}

function last_depot(player) {
	return player === RUSSIA ? LAST_RUSSIAN_DEPOT : LAST_FRENCH_DEPOT
}

function depot_at_area(area) {
	G.depots.findIndex(elt => elt === area)
}

function depot_on_map(depot) {
	return on_map(depot_area(depot))
}

function has_friendly_depot(player, area) {
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (depot_area(depot) === area) { return true }
	}
	return false
}

function has_enemy_depot(player, area) {
	return has_friendly_depot(enemy(player), area)
}

function areas_with_depots(player) {
	let areas = []
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (depot_on_map(depot)) { set_add(areas, depot_area(depot)) }
	}
	return areas
}

function count_depots_on_map(player) {
	return array_count(G.depots.slice(first_depot(player), last_depot(player) + 1), area => on_map(area))
}

function supply_sources_and_depots(player) {
	return [ ...supply_sources(player), ...areas_with_depots(player) ]
}

function all_depots_on_map(player) {
	let depots = []
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (depot_on_map(depot)) { set_add(depots, depot) }
	}
	return depots
}

/* DEVASTATION */
function devastation(area) {
	return map_get(G.devastation, area, 0)
}

function areas_with_devastation() {
	return map_keys(G.devastation)
}

/* CONNECTIONS */
function find_connection(from, to) {
	return data.connections.findIndex(conn => (set_has(conn, a) && set_has(conn, b)))
}

/* DICE */
function roll_battle_die(player) {
	player === RUSSIA ? roll_russian_battle_die() : roll_french_battle_die()
}

function roll_russia_battle_die() {
	if (seniormost_leader(RUSSIA, G.current_battle) === L_KUTUZOV) {
		log(`${format_leader(L_KUTUZOV)}: Roll is automatically a 1.`)
		return 1
	}
	const roll = roll_d6()
	log_battle_roll(roll, RUSSIA)
	if (roll === RU_DEFENDING_ONLY_1 && !is_current_battle_defender(RUSSIA)) {
		log(`No effect: Russia is not defending.`)
		return 0
	}
	return RUSSIAN_BATTLE_DIE[roll]
}

function roll_french_battle_die() {
	const roll = roll_d6()
	log_battle_roll(roll, FRANCE)
	if ((roll === FR_WINTER_ONLY_MINUS_1 && season() !== WINTER) || (roll === FR_SUMMER_ONLY_4 && season() !== SUMMER)) {
		log(`No effect during ${season_name()}: roll changed to 0.`)
		return 0
	}
	return FRENCH_BATTLE_DIE[roll]
}

function attrition_result(player, roll) {
	const table = season() === SUMMER ? SUMMER_WEATHER_DIE : WINTER_WEATHER_DIE
	if (typeof table[roll] === "function")
		return table[roll](player)
	return table[roll]
}

function modified_size_row(modified_size) {
	if (modified_size <= 1) return 0
	if (modified_size <= 6) return modified_size - 1
	if (modified_size <= 8) return 6
	if (modified_size <= 11) return 7
	if (modified_size <= 14) return 8
	if (modified_size <= 20) return 9
	return 10
}

function lookup_attrition_table(modified_size, distance) {
	distance = Math.max(0, Math.min(distance, 6))
	return ATTRITION_TABLE[modified_size_row(modified_size)][distance]
}

// === MANIPULATE STATE ===
/* CARDS */
function add_to_hand(card) {
	set_add(hand(card_owner(card)), card)
}

function remove_card_from_hand(card) {
	set_delete(hand(card_owner(card)), card)
}

function draw_card(player) {
	let drawn = deck(player).pop()
	add_to_hand(drawn)
	log_masked(player, `Drew ${format_card(drawn)}`, `${ROLES[player]} drew a card.`)
	return drawn
}

function discard_card(card) {
	remove_card_from_hand(card)
	set_add(discard_pile(card_owner(card)), card)
}

function remove_card(card) {
	remove_card_from_hand(card)
	set_add(removed_cards(card_owner(card)), card)
}

function discard_or_remove_card(card) {
	must_permanently_remove(card) ? remove_card(card) : discard_card(card)
}

function return_dummy(player) {
	add_to_hand(player, dummy(player))
}

function reshuffle_deck(player) {
	G.deck[player] = discard_pile(player).slice()
	discard_pile(player).length = 0
	shuffle(deck(player))
	log(`${possessive(player)} deck reshuffled`)
}

function commit_card(card) {
	set_add(G.committed_cards[card_owner(card)], card)
}

function uncommit_card(card) {
	set_delete(G.committed_cards[card_owner(card)], card)
}

function clear_committed_cards(player, add_to_table = false) {
	if (add_to_table) {
		G.committed_cards[player].forEach(card => set_add(G.played_cards[player], card))
	}
	set_clear(G.committed_cards[player])
}

/* LEADERS */
function move_leader(leader, area) {
	G.leaders[leader] = area
}

/* ORDERS */
function place_order(order, area) {
	G.orders[order] = area
}

function remove_order(order) {
	G.orders[order] = POOL
}

function add_to_orders_by_type(order) {
	set_add(G.orders_by_type[order_type(order)][order_owner(order)], order)
}

function place_order_of_type(player, type, area) {
	const order = orders_at_area(player, POOL).find(o => order_type(o) === type)
	place_order(order, area)
	return order
}

/* SPs */
function init_sp_entry(area) {
	map_set(G.sps, area, [])
}

function delete_sp_entry(area) {
	map_delete(G.sps, area)
	if (map_has(G.visible_sp_type, area)) {
		map_delete(G.visible_sp_type, area)
	}
}

function _set_sp(player, area, type, num) {
	if (!has_any_sp(area))
		init_sp_entry(area)

	const entry = get_sp_entry(player, area, type)
	if (entry !== null)
		set_delete(area_sp_entries(area), entry)

	if (num > 0)
		set_add(area_sp_entries(area), pack_sp(player, type, num))
}

function add_sp(player, area, type, num) {
	_set_sp(player, area, type, count_sps_of_type(player, type, area) + num)
}

function remove_sp(player, area, type, num) {
	const count = count_sps_of_type(player, type, area)
	assert(count >= num, `Attempting to remove ${num} ${possessive(player)} ${sp_type_name(type)} when only ${count} are present.`)
	_set_sp(player, area, type, count - num)
}

function move_sp(player, from, to, type, num) {
	remove_sp(player, from, type, num)
	add_sp(player, to, type, num)
}

/* VP */
function _shift_vp(amount) {
	G.vp += amount
}

function increase_vp(player, amount = 1) {
	log(`${ROLES[player]} +${amount} VP.`)
	_shift_vp(player === RUSSIA ? -amount : amount)
}

function decrease_vp(player, amount) {
	log(`${ROLES[player]} -${amount} VP.`)
	_shift_vp(player === RUSSIA ? amount : -amount)
}

function check_sudden_death() {
	if (Math.abs(G.vp) >= 20) {
		log_h1("Sudden Death")
		finish(vp_advantage(), `Sudden Death: ${possessive(vp_advantage())} won with ${Math.abs(G.vp)} VP.`)
		return true
	}
	return false
}

/* INITIATIVE */
function shift_initiative(player, amount = 1) {
	while (amount > 0) {
		if (player === RUSSIA) {
			if (G.initiative > -4) { --G.initiative }
			if (G.initiative === 0) { --G.initiative }
		} else {
			if (G.initiative < 4) { ++G.initiative }
			if (G.initiative === 0) { ++G.initiative }
		}
		--amount
	}
	log(`Initiative to ${ROLES[initiative()]} ${initiative_level()}.`)
}

/* DEPOTS */
function add_depot(player, area) {
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (depot_area(depot) === POOL) {
			G.depots[depot] = area
			update_supply(player)
			return
		}
	}
}

function remove_depot(depot) {
	G.depots[depot] = POOL
	update_supply(depot_owner(depot))
}

/* DEVASTATION */
function set_devastation(area, level = 1) {
	map_set(G.devastation, area, level)
}

function increase_devastation(area) {
	if (!map_has(G.devastation, area))
		map_set(G.devastation, area, 1)
	else if (devastation(area) < 3)
		map_set(G.devastation, area, devastation(area) + 1)
}

/* MOVED */
function clear_moved() {
	map_clear(G.moved.leaders)
	map_clear(G.moved.sps)
}

function has_leader_moved(leader) {
	return map_has(G.moved.leaders, leader)
}

// 'strength' is used to match a leader to his force in the client.
// A leader does not have a 'strength'.
function mark_leader_moved(leader, from, strength) {
	map_set(G.moved.leaders, leader, { from, strength })
}

function init_moved(area) {
	map_set(G.moved.sps, area, [])
}

function has_any_sp_moved(area) {
	return map_has(G.moved.sps, area)
}

function get_moved_sps(area) {
	return map_get(G.moved, area, [])
}

function find_moved_entry(player, area, type, strength, from) {
	return get_moved_sps(area).find(entry => {
		return sp_player(entry) === player && sp_type(entry) === type
		&& sp_strength(entry) === strength && sp_from(entry) === from
	})
}

/* BATTLES */
function init_battle(area) {
	map_set(G.battles, area, {
		attacker: { player: -1, forces: [], losses: 0, num_eliminated: 0 },
		defender: { player: -1, forces: [], losses: 0, num_eliminated: 0 },
		// Sorted set of battle events applying to this battle.
		events: [],
		// Flags for events that impact the global battle state.
		outflanking: -1,
		delayed_forces_ru: -1,
		delayed_forces_fr: -1
	})
}

function delete_battle(area) {
	map_delete(G.battles, area)
}

function has_battle(area) {
	return map_has(G.battles, area)
}

function attacker_data(area) {
	return map_get(G.battles, area).attacker
}

function defender_data(area) {
	return map_get(G.battles, area).defender
}

function attacker(area) {
	return attacker_data(area).player
}

function defender(area) {
	return defender_data(area).player
}

function is_attacker(player, area) {
	return attacker(area) === player
}

function is_defender(player, area) {
	return defender(area) === player
}

function player_battle_data(player, area) {
	return is_attacker(player, area) ? attacker_data(area) : defender_data(area)
}

function player_forces(player, area) {
	return player_battle_data(player, area).forces
}

function find_battle_force(player, area, type, num, strength, from) {
	const force = player_battle_data(player, area).forces.find(f => {
		return f.sps[type] > num && f.from === from && f.strength === strength
	})
	assert(force !== undefined, `Force not found to update battle at ${area_name(area)}.`)
	return force
}

/* SP STATE UPDATES */
function rally_sp(player, area, type, num, strength = FULL_STRENGTH, from = POOL, moving = false) {
	assert(is_exhausted_sp_type(type), `Attempting to Rally a fresh ${possessive(player)} ${sp_type_name(type)} SP at ${area_name(area)}.`)

	remove_sp(player, area, type, num)
	add_sp(player, area, fresh_version(type), num)

	if (moving) {
		assert(phase() === FORCED_MARCH || phase() === MARCH, `Attempting to update G.move outside Forced March or March.`)
		G.move.sps[type] -= num
		G.move.sps[fresh_version(type)] += num
	}
	if (find_moved_entry(player, area, type, strength, from) > -1) {
		remove_sp_moved(player, area, type, num, strength, from)
		add_sp_moved(player, area, fresh_version(type), num, strength, from)
	}
	if (has_battle(area)) {
		const force = find_battle_force(player, area, type, num, strength, from)
		force.sps[type] -= num
		force.sps[fresh_version(type)] += num
	}
}

function rally_sp_entry(entry, num = 1) {
	rally_sp(sp_player(entry), sp_area(entry), sp_type(entry), num, sp_strength(entry), sp_from(entry), sp_moving(entry))
}

function exhaust_sp(player, area, type, num, strength = FULL_STRENGTH, from = POOL, moving = false) {
	assert(is_fresh_sp_type(type), `Attempting to Exhaust an exhausted ${possessive(player)} ${sp_type_name(type)} SP at ${area_name(area)}.`)

	remove_sp(player, area, type, num)
	add_sp(player, area, exhausted_version(type), num)

	if (moving) {
		assert(phase() === FORCED_MARCH || phase() === MARCH || phase() === EVADE, `Attempting to update moving in an incorrect phase.`)
		if (phase() === FORCED_MARCH || phase() === MARCH) {
			G.move.sps[type] -= num
			G.move.sps[type] += num
		} else if (phase() == EVADE) {
			map_get(map_get(G.move.sps, from), strength)[type] -= num
			map_get(map_get(G.move.sps, from), strength)[type + 1] += num
		}
	}
	if (find_moved_entry(player, area, type, strength, from) > -1) {
		remove_sp_moved(player, area, type, num, strength, from)
		add_sp_moved(player, area, exhausted_version(type), num, strength, from)
	}
	if (has_battle(area)) {
		const force = find_battle_force(player, area, type, num, strength, from)
		force.sps[type] -= num
		force.sps[exhausted_version(type)] += num
	}
}

function exhaust_sp_entry(entry, num = 1, override_moving = false) {
	exhaust_sp(sp_player(entry), sp_area(entry), sp_type(entry), num, sp_strength(entry), sp_from(entry), override_moving || sp_moving(entry))
}

function add_french_casualties(type, num) {
	add_sp(FRANCE, FRENCH_CASUALTIES, is_fresh_sp_type(type) ? type : fresh_version(type), num)
}

function eliminate_sp(player, area, type, num, strength, from, moving) {
	remove_sp(player, area, type, num)
	if (player === FRANCE)
		add_french_casualties(type, num)

	if (moving) {
		assert(phase() === FORCED_MARCH || phase() === MARCH, `Attempting to update G.move outside Forced March or March.`)
		assert(G.move.sps[type] - num >= 0, `Illegal move update: removing ${num} ${possessive(player)} ${sp_type_name(type)} moving SPs at ${area_name(area)}`)
		G.move.sps[type] -= num
	}
	if (find_moved_entry(player, area, type, strength, from) > -1)
		remove_sp_moved(player, area, type, num, strength, from)
	if (has_battle(area)) {
		const force = find_battle_force(player, area, type, num, strength, from)
		assert(force.sps[type] - num >= 0, `Illegal battle update: removing ${num} ${possessive(player)} ${sp_type_name(type)} moving SPs at ${area_name(area)}`)
		force.sps[type] -= num
		if (phase() === PHASE_BATTLES_PHASE)
			increment_eliminated_sps(player, area, num)
	}
}

function eliminate_sp_entry(entry, num = 1, override_moving = false) {
	eliminate_sp(sp_player(entry), sp_area(entry), sp_type(entry), num, sp_strength(entry), sp_from(entry), override_moving || sp_moving(entry))
}

function undo_eliminate_sp(player, area, type, num, strength, from, moving) {
	add_sp(player, area, type, num)
	if (player === FRANCE)
		remove_sp(FRANCE, FRENCH_CASUALTIES, is_fresh_sp_type(type) ? type : fresh_version(type), num)

	if (moving)
		G.move.sps[type] += num
	if (find_moved_entry(player, area, type, strength, from) > -1)
		add_sp_moved(player, area, type, num, strength, from)
	if (has_battle(area)) {
		const force = find_battle_force(player, area, type, num, strength, from)
		force.sps[type] += num
		if (phase() === PHASE_BATTLES_PHASE)
			decrement_eliminated_sps(player, area, num)
	}
}

// === SP BITPACKING ===
/*
	---Schema---
	Moving: 	1 bit
	Area:		8 bits
	From:		8 bits
	Strength: 	1 bit
	Player		1 bit
	Type		4 bits
	Num		6 bits

	All SP entries follow the same format, but some fields are irrelevant in certain cases.
	G.sps uses Player, Type, and Num.
	G.moved uses From, String, Player, Type, and Num.
	The special SP action uses the entire field except Num.
	G.visible_sp uses Player, Type, Strength, From.
*/

/* DECODING */

const SP_MOVING_SHIFT = 28
const SP_AREA_SHIFT = 20
const SP_FROM_SHIFT = 12
const SP_STRENGTH_SHIFT = 11
const SP_PLAYER_SHIFT = 10
const SP_TYPE_SHIFT = 6
const SP_NUM_SHIFT = 0

const SP_MOVING_MASK	= 1 << SP_MOVING_SHIFT
const SP_AREA_MASK 	= 0xFF << SP_AREA_SHIFT
const SP_FROM_MASK 	= 0xFF << SP_FROM_SHIFT
const SP_STRENGTH_MASK 	= 1 << SP_STRENGTH_SHIFT
const SP_PLAYER_MASK 	= 1 << SP_PLAYER_SHIFT
const SP_TYPE_MASK	= 0xF << SP_TYPE_SHIFT
const SP_NUM_MASK 	= 0b111111 << SP_NUM_SHIFT

function decode_bitmask(entry, mask, shift) {
	return (entry & mask) >> shift
}

// Whether or not the SP is selected to move (for the client to render separately).
function sp_moving(entry) { return decode_bitmask(entry, SP_MOVING_MASK, SP_MOVING_SHIFT) }

// Where the SP is (saves typing on the action handlers).
function sp_area(entry) { return decode_bitmask(entry, SP_AREA_MASK, SP_AREA_SHIFT) }

// Where the SP entered its current area from.
// Default: Pool if there is no battle, the area itself in case of a battle.
function sp_from(entry) { return decode_bitmask(entry, SP_FROM_MASK, SP_FROM_SHIFT) }

// The SP's current strength (X1 or X0,5)
function sp_strength(entry) { return decode_bitmask(entry, SP_STRENGTH_MASK, SP_STRENGTH_SHIFT) }

// The SP's owner (RUSSIA or FRANCE).
function sp_player(entry) { return decode_bitmask(entry, SP_PLAYER_MASK, SP_PLAYER_SHIFT) }

// The SP's type.
function sp_type(entry) { return decode_bitmask(entry, SP_TYPE_MASK, SP_TYPE_SHIFT) }

// Number of SPs on the counter.
function sp_num(entry) { return decode_bitmask(entry, SP_NUM_MASK, SP_NUM_SHIFT) }

/* PACKING */
// For G.sps
function pack_sp(player, type, num) {
	let p = player << SP_PLAYER_SHIFT
	let t = type << SP_TYPE_SHIFT
	let n = num << SP_NUM_SHIFT

	return p | t | n
}

// For G.moved
function pack_sp_moved(player, from, strength, type, num) {
	let f = from << SP_FROM_SHIFT
	let s = strength << SP_STRENGTH_SHIFT
	let p = player << SP_PLAYER_SHIFT
	let t = type << SP_TYPE_SHIFT
	let n = num << SP_NUM_SHIFT

	return f | s | p | t | n
}

// For SP action
function pack_sp_action(player, type, strength, area, from, moving) {
	let m = moving << SP_MOVING_SHIFT
	let a = area << SP_AREA_SHIFT
	let f = from << SP_FROM_SHIFT
	let s = strength << SP_STRENGTH_SHIFT
	let p = player << SP_PLAYER_SHIFT
	let t = type << SP_TYPE_SHIFT
	let n = 0 << SP_NUM_SHIFT // Not used

	return m | a | f | s | p | t | n
}

// G.visible_sp_type
function pack_visible_sp(player, type, strength, from) {
	let p = player << SP_PLAYER_SHIFT
	let t = type << SP_TYPE_SHIFT
	let s = strength << SP_STRENGTH_SHIFT
	let f = from << SP_FROM_SHIFT

	return f | s | p | t
}

// === VIEW ===
function is_observer(role) {
	return role !== RUSSIA && role !== FRANCE
}

function filter_log(log, role) {
	if (Array.isArray(log)) {
		log = log.map(entry => {
			if (entry.startsWith("HR") && (role !== RUSSIA))
				return "HR"
			else if (entry.startsWith("HF") && (role !== FRANCE))
				return "HF"
			else if (entry.startsWith("EF") && (role === FRANCE))
				return "HR"
			else if (entry.startsWith("ER") && (role === RUSSIA))
				return "HF"
			return entry
		})
	}
	return log
}

function filter_leaders(leaders, role) {
	let filtered_leaders = leaders.slice()
	for (let leader = 0; leader < leaders.length; ++leader) {
		if (has_battle(leader_location(leader))) {
			if (leader_faction(leader) !== role && leader_on_map(leader)) {
				const force = player_battle_data(leader_faction(leader), leader_location(leader)).forces.find(f => {
					return set_has(f.leaders, leader)
				})
				if (force && seniormost_leader_from_list(leader_faction(leader), force.leaders) !== leader) {
					filtered_leaders[leader] = HIDDEN
				}
			}
		} else {
			if (
				leader_faction(leader) !== role && leader_on_map(leader)
				&& !is_seniormost_leader(leader, leader_location(leader))
			) {
				filtered_leaders[leader] = HIDDEN
			}
		}
	}
	return filtered_leaders
}

function on_view() {
	// Global stuff
	V.initiative = G.initiative
	V.seniority = G.seniority
	V.vp = G.vp
	V.turn = turn()
	V.end_turn = G.end_turn
	V.played_cards = G.played_cards ?? [[], []]
	V.attrition_checked = G.attrition_checked
	V.removed = G.removed
	V.set_aside = G.set_aside
	V.depots = G.depots
	V.devastation = G.devastation
	V.persistent_events = G.persistent_events ?? []
	if (!V.persistent_events)
		V.persistent_events = []

	// Only pass each players' cards
	V.current_hand = G.hand[R] ?? []
	V.discard = G.discard
	V.committed_cards = G.committed_cards[R] ?? []
	V.hand_length = [G.hand[RUSSIA].length, G.hand[FRANCE].length]
	V.num_enemy_committed_cards = G.committed_cards[enemy(R)]?.length ?? 0

	// Only pass orders' identities if the role matches the player.
	V.orders = G.orders.slice(first_order(R), last_order(R) + 1) ?? []
	V.enemy_orders = []
	if (!is_observer(R)) {
		for (let order = first_order(enemy(R)); order <= last_order(enemy(R)); ++order) {
			if (order_location(order) !== POOL)
				V.enemy_orders.push(order_location(order))
		}
	}
	V.selected_orders = G.selected_orders?.[R] ?? []

	// Stuff that needs to be filtered based on role
	V.log = filter_log(V.log, R)
	V.leaders = filter_leaders(G.leaders, R)
	V.sps = G.sps // filter_sps(R)
	V.battles = G.battles // filter_battles(R)
	V.moved = G.moved // filter_moved(R)
	V.move = (G.move.player !== undefined && G.move.player === R) ? G.move : {}

	if (R === RUSSIA)
		V.platov_order = G.platov_order ?? -1
	if (R === FRANCE)
		V.superior_staff_officers_order = G.superior_staff_officers_order ?? -1
}

// === ACTIONS ===
/* BUTTONS */
function button_draw(enabled = true) {
	button("draw", enabled)
}

function button_discard(enabled = true) {
	button("discard", enabled)
}

function button_pass(enabled = true) {
	 button("pass", enabled)
}

function button_next(enabled = true) {
	button("next", enabled)
}

function button_done(enabled = true) {
	button("done", enabled)
}
function button_confirm(enabled = true) {
	button("confirm", enabled)
}

function button_undo(enabled = true) {
	button("undo", enabled)
}

function button_roll(enabled = true) {
	button("roll", enabled)
}

function button_leader(leader) {
	action("leader_button", leader)
}

function button_sp(type) {
	action("sp_button", type)
}

/* ACTIONS */
function action_depot(depot) {
	action("depot", depot)
}

function action_connection(from, to) {
	action("connection", find_connection(from, to))
}

function action_card(c) {
	action("card", c)
}

function action_area(area) {
	action("area", area)
}

function gen_area_actions(filter) {
	let any = false
	for (let area = FIRST_AREA; area <= LAST_AREA; ++area) {
		if (!filter || filter(area)) {
			action_area(area)
			any = true
		}
	}
	return any
}

function action_initiative_marker() {
	action("initiative", 0)
}

function action_vp_marker() {
	action("vp", 0)
}

function action_leader(leader) {
	action("leader", leader)
}

function action_order(order) {
	action("order", order)
}

/* SP ACTIONS */
function action_sp(type, area = POOL, strength = FULL_STRENGTH, from = POOL, move = 0) {
	action("sp", pack_sp_action(A, type, strength, area, from, move ? 1 : 0))
}

function gen_sp_actions_imp(player, area, types = ALL_SP_TYPES, moving = false) {
	var any = false
	types = typeof types === 'function' ? ALL_SP_TYPES.filter(types) : types

	if (has_battle(area)) {
		for (let force of player_forces(player, area)) {
			// SPs that have moved previously
			if (moving && (force.strength !== FULL_STRENGTH || force.from !== area))
				return false
			for (let type of types) {
				if (force.sps[type] > 0 && (!moving || G.move.sps[type] > 0)) {
					action_sp(type, area, force.strength, force.from, moving)
					if (!any) any = true
				}
			}
		}
	} else if (!moving && has_any_sp_moved(area)) {
		for (let type of types) {
			let remaining = count_sps_of_type(player, type, area)
			for (let entry of get_moved_sps(area)) {
				if (sp_player(entry) === player && sp_type(entry) === type) {
					action_sp(type, area, sp_strength(entry), sp_from(entry), moving)
					remaining -= sp_num(entry)
					if (!any) any = true
				}
			}
			if (remaining > 0) {
				action_sp(type, area, FULL_STRENGTH, POOL, moving)
				if (!any) any = true
			}
		}
	} else {
		for (let type of types) {
			if (has_sp_of_type(player, type, area) && (!moving || G.move.sps[type] > 0)) {
				action_sp(type, area, FULL_STRENGTH, POOL, moving)
				if (!any) any = true
			}
		}
	}

	return any
}

function gen_sp_actions(player, areas, types = ALL_SP_TYPES, moving = false) {
	if (Array.isArray(areas)) {
		let any = false
		for (let area of areas) {
			if (gen_sp_actions_imp(player, area, types, moving))
				any = true
		}
		return any
	} else {
		return gen_sp_actions_imp(player, areas, types, moving)
	}
}

function rally_actions(player, areas, types = EXHAUSTED_SP_TYPES, moving = false) {
	types = typeof types === 'function' ? ALL_SP_TYPES.filter(types) : types
	return gen_sp_actions(player, areas, types.filter(is_exhausted_sp_type), moving)
}

function exhaust_actions(player, areas, types, moving) {
	types = typeof types === 'function' ? ALL_SP_TYPES.filter(types) : types
	return gen_sp_actions(player, areas, types.filter(is_fresh_sp_type), moving)
}

function eliminate_actions(player, areas, types, moving) {
	types = typeof types === 'function' ? ALL_SP_TYPES.filter(types) : types
	return gen_sp_actions(player, areas, types, moving)
}

function attrition_exhaust_actions(player, areas, types) {
	if (must_assign_cavalry_attrition_loss(player, areas))
		types = types.filter(type => is_cavalry(type) || is_cossack(type))
	return exhaust_actions(player, areas, types)
}

function attrition_eliminate_actions(player, areas, types) {
	if (must_assign_cavalry_attrition_loss(player, areas))
		types = types.filter(type => is_cavalry(type) || is_cossack(type))
	return eliminate_actions(player, areas, types)
}

// === STATE TEMPLATES ===
// NOTE: Since we use classes, they need to be defined above their use.
// Standard template for playing events.
class PlayEvents {
	// To keep event data static rather than passing all of it around on L
	constructor(events, log) {
		this.events = events
		this.inactive = "play events"
		this.log = log ?? true
	}
	get_events(player) { return this.events.some(elt => Array.isArray(elt)) ? this.events[player] : this.events }
	_begin() {
		L.events = this.get_events(A).filter(card => hand_has(A, card) && can_play_event(card))
		L.has_played_any = false
	}
	prompt() {
		if (L.events.length > 0) {
			V.prompt = `You may play any events, or pass. (${array_join_or(L.events.map(format_card))})`
			L.events.forEach(action_card)
		} else if (L.has_played_any) {
			V.prompt = `Play Events: All done.`
		} else {
			V.prompt = `You do not have any playable events in hand.`
		}
		button_done()
	}
	card(card) {
		push_undo()
		set_delete(L.events, card)
		L.has_played = true
		call("event", { card })
	}
	done() {
		if (!L.has_played && this.log)
			log(`${ROLES[A]} did not play events.`)
		end()
	}
}

// Template for simple confirmation events.
class ConfirmEvent {
	constructor(sequence, persistent, inactive, no_log) {
		this.inactive = inactive ?? ""
		this.sequence = sequence
		this.persistent = persistent ?? false
		this.no_log = no_log ?? false
	}
	_begin() {
		L.step = 0
		// Delayed logging for must-play events
		if (is_must_play(active_event()))
			L.log = []
	}
	prompt_message() {
		return L.area ? this.sequence[L.step].prompt.replace("A$", format_area(L.area)) : this.sequence[L.step].prompt
	}
	prompt() {
		prompt_card(this.prompt_message())
		button_confirm()
	}
	confirm() {
		push_undo()
		if (this.sequence[L.step].log_text)
			this.log(this.sequence[L.step].log_text)
		else if (!this.no_log)
			this.log(this.prompt_message())

		++L.step
		while (L.step < this.sequence.length) {
			if (this.sequence[L.step].pred === undefined || this.sequence[L.step].pred)
				return
			++L.step
		}

		if (L.step >= this.sequence.length)
			end()
	}
	log(text) {
		if (is_must_play(active_event()))
			L.log.push(text)
		else
			log(text)
	}
	_end() {
		if (this.persistent)
			add_persistent_event()
	}
}

// Template for designating an area.
class DesignateArea {
	constructor(inactive, text, fn_callback, no_log, should_return) {
		this.inactive = inactive
		this.text = text
		this.callback = fn_callback
		this.no_log = no_log ?? false
		this.return = should_return ?? false
	}
	_begin() {
		if (!this.no_log)
			log_card()
		L.area = -1
	}
	prompt() {
		const areas = this.callback(A)
		if (areas.length > 0) {
			if (L.area === -1) {
				prompt_card(`Designate an area. (${area_list_or(areas)})`)
				areas.forEach(action_area)
			} else {
				prompt_card(this.text.replace("A$", format_area(L.area)))
				button_confirm()
			}
		} else {
			prompt_card(`No eligible areas to designate.`)
			button_pass()
		}
	}
	area(area) {
		push_undo()
		L.area = area
	}
	confirm() {
		push_undo()
		log(this.text.replace("A$", format_area(L.area)))
		if (this.return)
			L.L.$ = L.area
		else
			add_persistent_event(active_event(), { area: L.area })
		end()
	}
	pass() {
		push_undo()
		if (!this.no_log)
			log(`No eligible areas.`)
		end()
	}

}

// Standard template to select orders gained from specific events.
class EventFreeOrder {
	constructor(card, type) {
		this.card = card
		this.type = type
	}
	eligible(player) { return player === card_owner(this.card) && is_event_active(this.card) }
	on_prompt() {
		prompt_card(`Select a free ${format_order_type(this.type)} order.`, this.card)
		gen_select_order_actions(this.type)
	}
	on_order(order) {
		push_undo()
		select_order(order)
	}
}

// === SCENARIOS & SETUP ===
/* OPTIONAL RULES */
function is_no_unsuccessful_disengagement() {
	return G.options.no_unsuccessful_disengagement
}

function is_superior_staff_officers() {
	return G.options.superior_staff
}

function is_russian_disorganization_and_confusion() {
	return G.options.russian_confusion
}

function is_leak_hand() {
	return G.options.leak
}

/* SCENARIOS */
const SC_THE_EAGLES_MARCH_ON_SMOLENSK = "The Eagles' March on Smolensk"
const SC_THE_EAGLES_MARCH_ON_MOSCOW = "The Eagles' March on Moscow"
const SC_THE_GRAND_CAMPAIGN = "The Grand Campaign"
const SC_HOLLOW_VICTORIES = "Hollow Victories"
const SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START = "Battle of Smolensk Campaign Start"
const SC_THE_RETREAT_OF_THE_GRANDE_ARMEE = "The Retreat of the Grande Armée"

const SCENARIOS = [
	SC_THE_EAGLES_MARCH_ON_SMOLENSK,
	SC_THE_EAGLES_MARCH_ON_MOSCOW,
	SC_THE_GRAND_CAMPAIGN,
	SC_HOLLOW_VICTORIES,
	SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START,
	SC_THE_RETREAT_OF_THE_GRANDE_ARMEE
]

exports.default_scenario = SC_THE_GRAND_CAMPAIGN

function scenario_data(scenario) {
	return data.scenarios.find(sc => sc.name === scenario)
}

/* SETUP */
function on_setup(scenario, options) {
	// Most scenario-specific data is precalculated in tools/gendata.js
	const SCENARIO_DATA = scenario_data(scenario)

	log_h1(scenario, NONE)

	G.scenario = scenario
	G.options = object_copy(options)

	// Start and end turns
	// G.turn iterates from G.start_turn to G.end_turn in P.main
	G.start_turn = SCENARIO_DATA.start
	G.end_turn = SCENARIO_DATA.end

	// VP and Initiative
	G.vp = SCENARIO_DATA.vp
	G.initiative = SCENARIO_DATA.initiative

	// Card sets
	G.deck = SCENARIO_DATA.deck.map(cards => cards.slice())
	G.removed = SCENARIO_DATA.removed.map(cards => cards.slice())
	G.set_aside = SCENARIO_DATA.set_aside.map(cards => cards.slice())
	G.discard = [[], []]
	G.hand = [[C_DUMMY_RU, ...SCENARIO_DATA.cards_in_hand[RUSSIA]], [C_DUMMY_FR, ...SCENARIO_DATA.cards_in_hand[FRANCE]]]

	// Holds the locations of each leader
	G.leaders = new Array(NUM_LEADERS).fill(POOL)
	// Holds the location of each depot
	G.depots = new Array(NUM_RUSSIAN_DEPOTS + NUM_FRENCH_DEPOTS).fill(POOL)
	// Organized as a plain array map keyed by area. Areas with zero devastation are not stored.
	G.devastation = []

	// Cards on the table that will be showed to all roles
	G.played_cards = [[], []]
	// Roles that are not the player will see the number, but not the identity of committed cards.
	G.committed_cards = [[], []]
	G.persistent_events = []
	// Events can be played simultaneously
	G.event = [-1, -1]

	G.orders = [null, ...(new Array(NUM_ORDERS).fill(POOL))]
	G.orders_by_type = Array.from({ length: NUM_ORDER_TYPES }, () => [[], []])
	G.selected_orders = [[], []]

	// Holds the true value of SPs, organized by nationality, type, and amount of SPs.
	// Organized as a plain array map -- see description above.
	G.sps = []

	// Leaders, SPs and other information necessary to conduct a movement of forces.
	// 'Move' is defined loosely here, and is used for Forced March, March, Evade, and Retreat -- with different structures.
	G.move = {}

	// Both G.moved.leaders and G.moved.sps are maps using the map functions in the framework.
	// G.moved.leaders is keyed by the leader's id and holds the area from which he entered his destination (for client population purposes).
	// G.moved.sps is keyed by area and holds a set of bitpacked entries representing the forces in that area that have previously moved.
	G.moved = {
		leaders: [],
		sps: []
	}

	// Organized as a plain array map keyed by area.
	// Stores information necessary to conduct a battle.
	G.battles = []

	//To track who commands who (particularly in cases where both leaders have the same seniority)
	G.seniority = [
		[L_ALEXANDER, L_KUTUZOV, L_DE_TOLLY, L_BAGRATION, L_TORMASOV, L_WITTGENSTEIN, L_CHICHAGOV, L_PLATOV],
		[L_NAPOLEON, L_JEROME, L_DE_BEAUHARNAIS, L_DAVOUT, L_MURAT, L_SCHWARZENBERG]
	]
	G.abilities_used = 0

	G.attrition_checked = []

	G.has_france_occupied_moscow = (scenario === SC_THE_RETREAT_OF_THE_GRANDE_ARMEE)

	update_supply()

	G.platov_order = -1
	G.superior_staff_officers_order = -1

	log_special_and_optional_rules(scenario)

	switch(month()) {
	case JUNE: setup_june(); break
	case JULY: setup_july(); break
	case AUG: setup_aug(); break
	case OCT: setup_oct(); break
	}

	// Organized as a plain array map keyed by area.
	// In each area, roles that are not the player are only allowed to see the topmost SP in the stack.
	// Since SPs are sorted on type, we pick a random SP type to be the topmost SP in the stack.
	// G.visible_sp_type = []
	// update_visible_sps(RUSSIA)
	// update_visible_sps(FRANCE)

	call_active(MULTI_ACTIVE, "setup_hand")
}

function log_special_and_optional_rules(scenario) {
	if (scenario !== SC_HOLLOW_VICTORIES)
		log_h5("Special Rules")
	if ([SC_THE_EAGLES_MARCH_ON_SMOLENSK, SC_THE_EAGLES_MARCH_ON_MOSCOW, SC_THE_GRAND_CAMPAIGN].includes(scenario))
		log(`French Logistic Preparations.`)
	if ([SC_THE_GRAND_CAMPAIGN, SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START, SC_THE_RETREAT_OF_THE_GRANDE_ARMEE].includes(scenario))
		log(`Winter.`)
	log()

	if (is_no_unsuccessful_disengagement() || is_superior_staff_officers() || is_russian_disorganization_and_confusion())
		log_h5("Optional Rules")
	if (
		is_no_unsuccessful_disengagement()
		&& G.start_turn === JUNE_5
	) {
		array_delete_item(deck(FRANCE), C_UNSUCCESSFUL_DISENGAGEMENT)
		set_add(discard_pile(FRANCE), C_UNSUCCESSFUL_DISENGAGEMENT)
		log(`Less Luck of the Draw.`)
	}
	if (is_superior_staff_officers())
		log(`Superior Staff Officers.`)
	if (
		is_russian_disorganization_and_confusion()
		&& scenario !== SC_THE_RETREAT_OF_THE_GRANDE_ARMEE
	) {
		place_order_of_type(RUSSIA, RALLY, OUT_OF_PLAY)
		log(`Russian Disorganization & Confusion.`)
	}
	log()

	if (is_leak_hand())
		log_italic("Interrupting cards are only prompted if held by a player.")
}

/* MONTH-SPECIFIC SETUP */
function setup_june() {
	log_h1("June Setup", SUMMER)
	/* RUSSIA */
	add_sp(RUSSIA, S_RIGA, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_DUNABURG, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_DUNABURG)
	move_leader(L_WITTGENSTEIN, S_KALTINENAI)
	add_sp(RUSSIA, S_KALTINENAI, FRESH_INFANTRY, 3)
	add_sp(RUSSIA, S_VILKOMIR, FRESH_CAVALRY, 2)
	add_sp(RUSSIA, S_VILKOMIR, FRESH_INFANTRY, 2)
	move_leader(L_ALEXANDER, S_VILNA)
	move_leader(L_DE_TOLLY, S_VILNA)
	add_sp(RUSSIA, S_VILNA, FRESH_INFANTRY, 6)
	add_depot(RUSSIA, S_VILNA)
	add_sp(RUSSIA, S_SVENCIONYS, FRESH_INFANTRY, 3)
	add_sp(RUSSIA, S_MOLODECHNO, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_MOLODECHNO, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MINSK)
	add_sp(RUSSIA, S_LIDA, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_LIDA, FRESH_INFANTRY, 2)
	move_leader(L_PLATOV, S_GRODNO)
	add_sp(RUSSIA, S_GRODNO, FRESH_COSSACK, 2)
	add_sp(RUSSIA, S_BIALYSTOK, FRESH_CAVALRY, 1)
	move_leader(L_BAGRATION, S_VOLKOVYSK)
	add_sp(RUSSIA, S_VOLKOVYSK, FRESH_INFANTRY, 4)
	add_sp(RUSSIA, S_BREST, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_BREST)
	add_sp(RUSSIA, S_KOVEL, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_KOVEL, EXHAUSTED_CAVALRY, 1)
	move_leader(L_TORMASOV, S_LUTSK)
	add_sp(RUSSIA, S_LUTSK, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_LUTSK, EXHAUSTED_INFANTRY, 1)
	add_depot(RUSSIA, S_LUTSK)
	add_sp(RUSSIA, S_ROVNO, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_DUBNO, FRESH_INFANTRY, 1)

	add_sp(RUSSIA, S_TOROPETS, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_POLOTSK, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_VITEBSK, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_VITEBSK)
	add_depot(RUSSIA, S_SMOLENSK)
	add_sp(RUSSIA, S_BORISOV, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_MOGILEV, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MOGILEV)
	add_sp(RUSSIA, S_BOBRUYSK, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_MOZYR, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_KIEV, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_KIEV)
	add_depot(RUSSIA, S_ZHITOMIR)

	add_sp(RUSSIA, S_MOSCOW, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MOSCOW)
	add_depot(RUSSIA, S_VYAZMA)
	add_sp(RUSSIA, S_KALUGA, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_KALUGA)
	add_sp(RUSSIA, S_OREL, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_OREL)
	add_sp(RUSSIA, S_VORONEZH, FRESH_COSSACK, 1)

	/* FRANCE */
	add_sp(FRANCE, S_PRUSSIA_NORTH, FRESH_PRUSSIAN_INFANTRY, 3)
	move_leader(L_NAPOLEON, S_KALVARIJA)
	move_leader(L_MURAT, S_KALVARIJA)
	add_sp(FRANCE, S_KALVARIJA, FRESH_GUARD, 4)
	add_sp(FRANCE, S_KALVARIJA, FRESH_CAVALRY, 5)
	add_sp(FRANCE, S_KALVARIJA, FRESH_INFANTRY, 19)
	move_leader(L_DE_BEAUHARNAIS, S_SUWALKI)
	add_sp(FRANCE, S_SUWALKI, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_SUWALKI, FRESH_INFANTRY, 7)
	move_leader(L_JEROME, S_SZCZUCZY)
	add_sp(FRANCE, S_SZCZUCZY, FRESH_CAVALRY, 2)
	add_sp(FRANCE, S_SZCZUCZY, FRESH_INFANTRY, 6)
	add_sp(FRANCE, S_SUWALKI, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_GRAND_DUCHY_OF_WARSAW_NORTH, FRESH_INFANTRY, 2)
	move_leader(L_SCHWARZENBERG, S_GRAND_DUCHY_OF_WARSAW_SOUTH)
	add_sp(FRANCE, S_GRAND_DUCHY_OF_WARSAW_SOUTH, FRESH_AUSTRIAN_INFANTRY, 3)
	add_sp(FRANCE, S_AUSTRIA, FRESH_AUSTRIAN_INFANTRY, 1)

	set_devastation(S_KALVARIJA, 1)
	set_devastation(S_SUWALKI, 1)
	set_devastation(S_SZCZUCZY, 1)
}

function setup_july() {
	log_h1("July Setup", SUMMER)
	/* RUSSIA */
	add_sp(RUSSIA, S_RIGA, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_DUNABURG, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_DUNABURG)
	move_leader(L_WITTGENSTEIN, S_SEVEZH)
	add_sp(RUSSIA, S_SEVEZH, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_SEVEZH, EXHAUSTED_INFANTRY, 1)
	move_leader(L_DE_TOLLY, S_VITEBSK)
	add_sp(RUSSIA, S_VITEBSK, FRESH_INFANTRY, 7)
	add_sp(RUSSIA, S_VITEBSK, FRESH_CAVALRY, 2)
	add_sp(RUSSIA, S_VITEBSK, EXHAUSTED_INFANTRY, 5)
	add_sp(RUSSIA, S_VITEBSK, EXHAUSTED_CAVALRY, 1)
	add_depot(RUSSIA, S_VITEBSK)
	move_leader(L_PLATOV, S_BABINOVICHI)
	add_sp(RUSSIA, S_BABINOVICHI, FRESH_COSSACK, 1)
	add_sp(RUSSIA, S_SMOLENSK, FRESH_INFANTRY, 2)
	add_depot(RUSSIA, S_SMOLENSK)
	add_sp(RUSSIA, S_DUKHOVSHCHINA, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_RAGOSTOV, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_RAGOSTOV, EXHAUSTED_INFANTRY, 1)
	move_leader(L_BAGRATION, S_UNNAMED_E4)
	add_sp(RUSSIA, S_UNNAMED_E4, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_UNNAMED_E4, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_UNNAMED_E4, EXHAUSTED_INFANTRY, 1)
	add_sp(RUSSIA, S_MSTISLAVL, FRESH_COSSACK, 1)

	move_leader(L_TORMASOV, S_BREST)
	add_sp(RUSSIA, S_BREST, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_BREST, EXHAUSTED_INFANTRY, 1)
	add_sp(RUSSIA, S_VLADIMIR_B6, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_KOBRYN, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_KOBRYN, EXHAUSTED_CAVALRY, 1)
	add_depot(RUSSIA, S_LUTSK)
	add_sp(RUSSIA, S_PINSK, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_MOZYR, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MOZYR)
	add_depot(RUSSIA, S_ZHITOMIR)
	add_sp(RUSSIA, S_KIEV, FRESH_INFANTRY, 2)
	add_depot(RUSSIA, S_KIEV)

	add_sp(RUSSIA, S_MOSCOW, FRESH_INFANTRY, 2)
	add_depot(RUSSIA, S_MOSCOW)
	add_depot(RUSSIA, S_VYAZMA)
	add_sp(RUSSIA, S_KALUGA, FRESH_INFANTRY, 2)
	add_depot(RUSSIA, S_KALUGA)
	add_sp(RUSSIA, S_OREL, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_OREL)
	add_sp(RUSSIA, S_VORONEZH, FRESH_COSSACK, 2)

	/* FRANCE */
	add_sp(FRANCE, S_MITAU, FRESH_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_UNNAMED_B2, FRESH_PRUSSIAN_INFANTRY, 2)
	add_sp(FRANCE, S_VIDZY, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_DISNA, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_POLOTSK, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_POLOTSK, EXHAUSTED_INFANTRY, 1)
	move_leader(L_NAPOLEON, S_KAMEN)
	move_leader(L_MURAT, S_KAMEN)
	move_leader(L_DE_BEAUHARNAIS, S_KAMEN)
	add_sp(FRANCE, S_KAMEN, FRESH_GUARD, 4)
	add_sp(FRANCE, S_KAMEN, FRESH_CAVALRY, 3)
	add_sp(FRANCE, S_KAMEN, FRESH_INFANTRY, 5)
	add_sp(FRANCE, S_KAMEN, EXHAUSTED_INFANTRY, 4)
	add_sp(FRANCE, S_KAMEN, EXHAUSTED_CAVALRY, 2)
	add_sp(FRANCE, S_KOVNO, FRESH_INFANTRY, 1)
	add_depot(FRANCE, S_KOVNO)
	add_sp(FRANCE, S_VILNA, FRESH_INFANTRY, 1)
	add_depot(FRANCE, S_VILNA)
	add_sp(FRANCE, S_MINSK, FRESH_INFANTRY, 1)
	add_depot(FRANCE, S_MINSK)
	add_sp(FRANCE, S_BORISOV, FRESH_INFANTRY, 3)
	add_sp(FRANCE, S_BORISOV, EXHAUSTED_INFANTRY, 1)
	move_leader(L_DAVOUT, S_MOGILEV)
	add_sp(FRANCE, S_MOGILEV, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_MOGILEV, EXHAUSTED_INFANTRY, 1)
	add_sp(FRANCE, S_KOKHANOVO, FRESH_INFANTRY, 3)
	add_sp(FRANCE, S_KOKHANOVO, EXHAUSTED_INFANTRY, 1)
	add_sp(FRANCE, S_ORSHA, FRESH_CAVALRY, 1)
	move_leader(L_SCHWARZENBERG, S_NESVICH)
	add_sp(FRANCE, S_NESVICH, FRESH_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, S_NESVICH, EXHAUSTED_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, S_SLUTSK, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_PRUZHANY, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_ZAMOSC, FRESH_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, FRENCH_CASUALTIES, FRESH_INFANTRY, 6)
	add_sp(FRANCE, FRENCH_CASUALTIES, FRESH_CAVALRY, 1)

	/* DEVASTATION */
	set_devastation(S_KALVARIJA, 1)
	set_devastation(S_SUWALKI, 1)
	set_devastation(S_GRODNO, 1)
	set_devastation(S_BIALYSTOK, 1)
	set_devastation(S_SZCZUCZY, 1)
	set_devastation(S_MITAU, 1)
	set_devastation(S_SIAULAI, 1)
	set_devastation(S_LIDA, 1)
	set_devastation(S_VOLKOVYSK, 1)
	set_devastation(S_BIELSK, 1)
	set_devastation(S_SLONIM, 1)
	set_devastation(S_BREST, 1)
	set_devastation(S_SALAKAS, 1)
	set_devastation(S_DOKSHITSY, 1)
	set_devastation(S_PLESHCHENITSY, 1)
	set_devastation(S_NOVGRUDOK, 1)
	set_devastation(S_SEVEZH, 1)
	set_devastation(S_KAMEN, 1)
	set_devastation(S_BORISOV, 1)
	set_devastation(S_KOKHANOVO, 1)
	set_devastation(S_BOBRUYSK, 1)
	set_devastation(S_UNNAMED_E4, 1)

	set_devastation(S_VILKOMIR, 2)
	set_devastation(S_VILNA, 2)
	set_devastation(S_VIDZY, 2)
	set_devastation(S_DRISSA, 2)
	set_devastation(S_MOLODECHNO, 2)
	set_devastation(S_NESVICH, 2)
	set_devastation(S_POLOTSK, 2)
	set_devastation(S_MOGILEV, 2)

	set_devastation(S_SVENCIONYS, 3)
}

function setup_aug() {
	log_h1("August Setup", SUMMER)
	/* RUSSIA */
	add_sp(RUSSIA, S_RIGA, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_MITAU, FRESH_INFANTRY, 1)
	move_leader(L_WITTGENSTEIN, S_SEVEZH)
	add_sp(RUSSIA, S_SEVEZH, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_SEVEZH, EXHAUSTED_INFANTRY, 1)
	move_leader(L_DE_TOLLY, S_SMOLENSK)
	add_sp(RUSSIA, S_SMOLENSK, FRESH_INFANTRY, 8)
	add_sp(RUSSIA, S_SMOLENSK, FRESH_CAVALRY, 2)
	add_sp(RUSSIA, S_SMOLENSK, EXHAUSTED_INFANTRY, 5)
	add_sp(RUSSIA, S_SMOLENSK, EXHAUSTED_CAVALRY, 1)
	add_depot(RUSSIA, S_SMOLENSK)
	move_leader(L_BAGRATION, S_SVERSKOVO)
	add_sp(RUSSIA, S_SVERSKOVO, FRESH_INFANTRY, 3)
	add_sp(RUSSIA, S_SVERSKOVO, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_SVERSKOVO, EXHAUSTED_INFANTRY, 2)
	add_sp(RUSSIA, S_ROSLAVL, FRESH_COSSACK, 1)
	move_leader(L_PLATOV, S_DUKHOVSHCHINA)
	add_sp(RUSSIA, S_DUKHOVSHCHINA, FRESH_COSSACK, 2)

	add_sp(RUSSIA, S_MOSCOW, FRESH_INFANTRY, 3)
	add_depot(RUSSIA, S_MOSCOW)
	add_depot(RUSSIA, S_VYAZMA)
	add_sp(RUSSIA, S_KALUGA, FRESH_INFANTRY, 3)
	add_depot(RUSSIA, S_KALUGA)
	add_sp(RUSSIA, S_OREL, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_OREL)
	add_sp(RUSSIA, S_VORONEZH, FRESH_COSSACK, 2)

	move_leader(L_TORMASOV, S_KOBRYN)
	add_sp(RUSSIA, S_KOBRYN, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_KOBRYN, FRESH_CAVALRY, 2)
	add_sp(RUSSIA, S_KOBRYN, EXHAUSTED_INFANTRY, 1)
	add_sp(RUSSIA, S_PINSK, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_LUTSK, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_LUTSK)
	add_sp(RUSSIA, S_MOZYR, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MOZYR)
	add_depot(RUSSIA, S_ZHITOMIR)
	add_sp(RUSSIA, S_KIEV, FRESH_INFANTRY, 3)
	add_depot(RUSSIA, S_KIEV)

	/* FRANCE */
	add_sp(FRANCE, S_ECKAU, FRESH_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_JAKOBSTADT, FRESH_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_JAKOBSTADT, EXHAUSTED_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_DUNABURG, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_DRISSA, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_POLOTSK, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_POLOTSK, EXHAUSTED_INFANTRY, 1)
	add_depot(FRANCE, S_POLOTSK)
	move_leader(L_NAPOLEON, S_VITEBSK)
	add_sp(FRANCE, S_VITEBSK, FRESH_GUARD, 3)
	add_sp(FRANCE, S_VITEBSK, FRESH_INFANTRY, 3)
	add_sp(FRANCE, S_VITEBSK, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_VITEBSK, EXHAUSTED_INFANTRY, 2)
	add_sp(FRANCE, S_VITEBSK, EXHAUSTED_GUARD, 1)
	move_leader(L_DE_BEAUHARNAIS, S_PORECZIE)
	add_sp(FRANCE, S_PORECZIE, FRESH_INFANTRY, 3)
	move_leader(L_MURAT, S_BABINOVICHI)
	move_leader(L_DAVOUT, S_BABINOVICHI)
	add_sp(FRANCE, S_BABINOVICHI, FRESH_INFANTRY, 7)
	add_sp(FRANCE, S_BABINOVICHI, FRESH_CAVALRY, 2)
	add_sp(FRANCE, S_BABINOVICHI, EXHAUSTED_INFANTRY, 3)
	add_sp(FRANCE, S_BABINOVICHI, EXHAUSTED_CAVALRY, 2)
	add_sp(FRANCE, S_KOKHANOVO, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_MOGILEV, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_RAGOSTOV, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_BOBRUYSK, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_MINSK, FRESH_INFANTRY, 1)
	add_depot(FRANCE, S_MINSK)
	add_sp(FRANCE, S_VILNA, FRESH_INFANTRY, 1)
	add_depot(FRANCE, S_VILNA)
	add_sp(FRANCE, S_KOVNO, FRESH_INFANTRY, 2)
	add_depot(FRANCE, S_KOVNO)
	add_sp(FRANCE, S_MOLODECHNO, FRESH_INFANTRY, 1)
	move_leader(L_SCHWARZENBERG, S_PRUZHANY)
	add_sp(FRANCE, S_PRUZHANY, FRESH_AUSTRIAN_INFANTRY, 2)
	add_sp(FRANCE, S_PRUZHANY, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_PRUZHANY, EXHAUSTED_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, S_ZAMOSC, FRESH_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, FRENCH_CASUALTIES, FRESH_INFANTRY, 7)
	add_sp(FRANCE, FRENCH_CASUALTIES, FRESH_CAVALRY, 1)

	/* DEVASTATION */
	set_devastation(S_SUWALKI, 1)
	set_devastation(S_KALVARIJA, 1)
	set_devastation(S_GRODNO, 1)
	set_devastation(S_SZCZUCZY, 1)
	set_devastation(S_BIALYSTOK, 1)
	set_devastation(S_MITAU, 1)
	set_devastation(S_SIAULAI, 1)
	set_devastation(S_LIDA, 1)
	set_devastation(S_VOLKOVYSK, 1)
	set_devastation(S_BIELSK, 1)
	set_devastation(S_PRUZHANY, 1)
	set_devastation(S_KOBRYN, 1)
	set_devastation(S_SALAKAS, 1)
	set_devastation(S_DOKSHITSY, 1)
	set_devastation(S_PLESHCHENITSY, 1)
	set_devastation(S_NOVGRUDOK, 1)
	set_devastation(S_KAMEN, 1)
	set_devastation(S_BORISOV, 1)
	set_devastation(S_KOKHANOVO, 1)
	set_devastation(S_BOBRUYSK, 1)
	set_devastation(S_ORSHA, 1)
	set_devastation(S_RAGOSTOV, 1)

	set_devastation(S_VILKOMIR, 2)
	set_devastation(S_VILNA, 2)
	set_devastation(S_SLONIM, 2)
	set_devastation(S_BREST, 2)
	set_devastation(S_VIDZY, 2)
	set_devastation(S_DRISSA, 2)
	set_devastation(S_MOLODECHNO, 2)
	set_devastation(S_NESVICH, 2)
	set_devastation(S_SEVEZH, 2)
	set_devastation(S_POLOTSK, 2)
	set_devastation(S_MOGILEV, 2)
	set_devastation(S_PORECZIE, 2)
	set_devastation(S_VITEBSK, 2)
	set_devastation(S_BABINOVICHI, 2)
	set_devastation(S_UNNAMED_E4, 2)

	set_devastation(S_SVENCIONYS, 3)
}

function setup_oct() {
	log_h1("October Setup", WINTER)
	/* RUSSIA */
	add_sp(RUSSIA, S_RIGA, FRESH_INFANTRY, 2)
	add_sp(RUSSIA, S_DRISSA, FRESH_INFANTRY, 1)
	move_leader(L_WITTGENSTEIN, S_SEVEZH)
	add_sp(RUSSIA, S_SEVEZH, FRESH_INFANTRY, 3)
	add_sp(RUSSIA, S_SEVEZH, EXHAUSTED_INFANTRY, 1)
	add_sp(RUSSIA, S_OSTROV, FRESH_INFANTRY, 1)

	add_sp(RUSSIA, S_BRYANSK, FRESH_COSSACK, 1)
	move_leader(L_PLATOV, S_KOSELYSK)
	add_sp(RUSSIA, S_KOSELYSK, FRESH_COSSACK, 2)
	add_sp(RUSSIA, S_OREL, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_OREL)
	add_sp(RUSSIA, S_MALOYAROSLAVET, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_MALOYAROSLAVET, FRESH_CAVALRY, 2)
	add_sp(RUSSIA, S_MALOYAROSLAVET, FRESH_COSSACK, 1)
	add_sp(RUSSIA, S_MALOYAROSLAVET, EXHAUSTED_INFANTRY, 1)
	move_leader(L_KUTUZOV, S_KALUGA)
	move_leader(L_TORMASOV, S_KALUGA)
	add_sp(RUSSIA, S_KALUGA, FRESH_INFANTRY, 7)
	add_sp(RUSSIA, S_KALUGA, FRESH_CAVALRY, 1)
	add_sp(RUSSIA, S_KALUGA, FRESH_COSSACK, 1)
	add_sp(RUSSIA, S_KALUGA, EXHAUSTED_INFANTRY, 3)
	add_sp(RUSSIA, S_KALUGA, EXHAUSTED_CAVALRY, 1)
	add_depot(RUSSIA, S_KALUGA)
	add_sp(RUSSIA, S_VLADIMIR_H1, FRESH_COSSACK, 1)
	add_sp(RUSSIA, S_VORONEZH, FRESH_COSSACK, 1)

	add_sp(RUSSIA, S_BREST, FRESH_INFANTRY, 2)
	add_depot(RUSSIA, S_BREST)
	move_leader(L_CHICHAGOV, S_PRUZHANY)
	add_sp(RUSSIA, S_PRUZHANY, FRESH_INFANTRY, 3)
	add_sp(RUSSIA, S_PRUZHANY, FRESH_CAVALRY, 1)
	add_sp(RUSSIA,S_PRUZHANY, EXHAUSTED_INFANTRY, 2)
	add_sp(RUSSIA, S_PRUZHANY, EXHAUSTED_CAVALRY, 1)
	add_sp(RUSSIA, S_KOVEL, FRESH_INFANTRY, 1)
	add_sp(RUSSIA, S_LUTSK, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_LUTSK)
	add_sp(RUSSIA, S_MOZYR, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MOZYR)
	add_sp(RUSSIA, S_KIEV, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_KIEV)

	move_leader(L_ALEXANDER, POOL)
	move_leader(L_DE_TOLLY, POOL)
	move_leader(L_BAGRATION, POOL)

	/* FRANCE */
	add_sp(FRANCE, S_PRUSSIA_SOUTH, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_MITAU, FRESH_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_KOVNO, FRESH_INFANTRY, 1)
	add_depot(FRANCE, S_KOVNO)
	move_leader(L_SCHWARZENBERG, S_BIALYSTOK)
	add_sp(FRANCE, S_BIALYSTOK, FRESH_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, S_BIALYSTOK, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_BIALYSTOK, EXHAUSTED_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, S_ZAMOSC, FRESH_AUSTRIAN_INFANTRY, 1)
	add_sp(FRANCE, S_VILNA, FRESH_INFANTRY, 5)
	add_depot(FRANCE, S_VILNA)
	add_sp(FRANCE, S_SVENCIONYS, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_DUNABURG, FRESH_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_DUNABURG, EXHAUSTED_PRUSSIAN_INFANTRY, 1)
	add_sp(FRANCE, S_DOKSHITSY, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_MINSK, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_POLOTSK, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_POLOTSK, EXHAUSTED_INFANTRY, 1)
	add_depot(FRANCE, S_POLOTSK)
	add_sp(FRANCE, S_KAMEN, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_VITEBSK, EXHAUSTED_INFANTRY, 1)
	add_sp(FRANCE, S_ORSHA, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_MOGILEV, EXHAUSTED_INFANTRY, 1)
	add_sp(FRANCE, S_RAGOSTOV, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_SMOLENSK, FRESH_INFANTRY, 4)
	add_depot(FRANCE, S_SMOLENSK)
	add_depot(FRANCE, S_DOROGOBUZH)
	add_sp(FRANCE, S_VYAZMA, FRESH_INFANTRY, 1)
	add_sp(FRANCE, S_MOZHAYSK, FRESH_INFANTRY, 1)
	move_leader(L_MURAT, S_TARUTINO)
	add_sp(FRANCE, S_TARUTINO, FRESH_INFANTRY, 2)
	add_sp(FRANCE, S_TARUTINO, FRESH_CAVALRY, 1)
	add_sp(FRANCE, S_TARUTINO, EXHAUSTED_INFANTRY, 1)
	add_sp(FRANCE, S_TARUTINO, EXHAUSTED_CAVALRY, 1)
	move_leader(L_NAPOLEON, S_MOSCOW)
	move_leader(L_DAVOUT, S_MOSCOW)
	move_leader(L_DE_BEAUHARNAIS, S_MOSCOW)
	add_sp(FRANCE, S_MOSCOW, FRESH_GUARD, 3)
	add_sp(FRANCE, S_MOSCOW, FRESH_INFANTRY, 4)
	add_sp(FRANCE, S_MOSCOW, EXHAUSTED_GUARD, 1)
	add_sp(FRANCE, S_MOSCOW, EXHAUSTED_INFANTRY, 2)
	add_depot(FRANCE, S_MOSCOW)
	add_sp(FRANCE, FRENCH_CASUALTIES, FRESH_INFANTRY, 16)
	add_sp(FRANCE, FRENCH_CASUALTIES, FRESH_CAVALRY, 6)

	/* DEVASTATION */
	set_devastation(S_SUWALKI, 1)
	set_devastation(S_KALVARIJA, 1)
	set_devastation(S_GRODNO, 1)
	set_devastation(S_SZCZUCZY, 1)
	set_devastation(S_BIALYSTOK, 1)
	set_devastation(S_MITAU, 1)
	set_devastation(S_SIAULAI, 1)
	set_devastation(S_LIDA, 1)
	set_devastation(S_BIELSK, 1)
	set_devastation(S_JAKOBSTADT, 1)
	set_devastation(S_SALAKAS, 1)
	set_devastation(S_DOKSHITSY, 1)
	set_devastation(S_PLESHCHENITSY, 1)
	set_devastation(S_KAMEN, 1)
	set_devastation(S_BORISOV, 1)
	set_devastation(S_KOKHANOVO, 1)
	set_devastation(S_BOBRUYSK, 1)
	set_devastation(S_ORSHA, 1)
	set_devastation(S_RAGOSTOV, 1)
	set_devastation(S_VYAZMA, 1)
	set_devastation(S_MALOYAROSLAVET, 1)

	set_devastation(S_VILKOMIR, 2)
	set_devastation(S_VILNA, 2)
	set_devastation(S_SLONIM, 2)
	set_devastation(S_RATNO, 2)
	set_devastation(S_KOVEL, 2)
	set_devastation(S_DUNABURG, 2)
	set_devastation(S_DRISSA, 2)
	set_devastation(S_VIDZY, 2)
	set_devastation(S_MOLODECHNO, 2)
	set_devastation(S_NESVICH, 2)
	set_devastation(S_UNNAMED_E4, 2)
	set_devastation(S_VITEBSK, 2)
	set_devastation(S_PORECZIE, 2)
	set_devastation(S_BABINOVICHI, 2)
	set_devastation(S_MOGILEV, 2)
	set_devastation(S_DOROGOBUZH, 2)
	set_devastation(S_GZHATSK, 2)
	set_devastation(S_KALUGA, 2)

	set_devastation(S_PRUZHANY, 3)
	set_devastation(S_BREST, 3)
	set_devastation(S_KOBRYN, 3)
	set_devastation(S_SVENCIONYS, 3)
	set_devastation(S_SEVEZH, 3)
	set_devastation(S_POLOTSK, 3)
	set_devastation(S_SMOLENSK, 3)
	set_devastation(S_MOZHAYSK, 3)
	set_devastation(S_TARUTINO, 3)
	set_devastation(S_MOSCOW, 3)
}

/* SETUP HAND */
function place_card_at_the_top_of_the_deck(card) {
	const player = card_owner(card)
	if (set_has(discard_pile(player), card))
		set_delete(discard_pile(player), card)
	else if (deck(player).includes(card))
		array_delete_item(deck(player), card)
	deck(player).push(card)
	log(`${format_card(card)} placed on top of the ${possessive(player)} deck.`)
}

P.setup_hand = {
	_begin() {
		log_h2("Setup Hand")
		L.discarded = []
		L.has_shuffled = false
		L.drawn_card = -1
	},
	inactive: "setup their hand",
	prompt() {
		const diff = count_non_dummy_cards_in_hand(A) - scenario_data(G.scenario).hand_size[A]
		if (!L.has_shuffled) {
			if (diff > 0) {
				V.prompt = `Discard cards (${diff} remaining).`
			} else if (has_any_card(A)) {
				V.prompt = `You may discard more cards before shuffling the deck, or pass.`
			} else {
				V.prompt = `Shuffle the deck.`
			}

			non_dummy_cards_in_hand(A).forEach(action_card)
			button("shuffle", diff <= 0)
			button_undo(L.discarded.length > 0)
		} else {
			if (diff === 0 && L.drawn_card === -1) {
				V.prompt = `Setup hand: All done.`
				button_done()
			} else {
				if (L.drawn_card === -1) {
					V.prompt = `Draw cards: ${Math.abs(diff)} remaining.`
					button_draw()
				} else {
					if (is_must_play(L.drawn_card)) {
						V.prompt = `Discard and redraw Must-Play event: ${format_card(L.drawn_card)}.`
						button("discard_and_redraw")
					} else {
						V.prompt = `You drew ${format_card(L.drawn_card)}.`
						button_confirm()
					}
				}
			}
		}
	},
	card(card) {
		L.discarded.push(card)
		remove_card_from_hand(card)
	},
	undo() { add_to_hand(L.discarded.pop()) },
	shuffle() {
		if (L.discarded.length > 0) {
			log_only(A, `Discarded`)
			for (let card of L.discarded) {
				log_only(A, format_i(format_card(card)))
				if (A !== FRANCE || !is_no_unsuccessful_disengagement() || card !== C_UNSUCCESSFUL_DISENGAGEMENT)
					set_add(deck(A), card)
			}
		}
		shuffle(deck(A))
		L.has_shuffled = true
		log(`${possessive(A)} deck shuffled.`)
	},
	draw() { L.drawn_card = draw_card(A) },
	discard_and_redraw() {
		log_masked(A, `Discarded ${format_card(L.drawn_card)}.`, `${ROLES[A]} discarded a Must-Play Event.`)
		discard_card(L.drawn_card)
		this.draw()
	},
	confirm() { L.drawn_card = -1 },
	done() {
		goto("main")
	},
	_end() {
		// Scenario #5 special rule.
		if (G.scenario === SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START)
			place_card_at_the_top_of_the_deck(C_HOLY_MOTHER_RUSSIA_RU)
	}
}

// === MAIN ===
P.main = script(`
	for G.turn in G.start_turn to G.end_turn {
		call start_turn
		if (is_resource_turn()) {
			call resources_phase
		} else {
			call turn
		}
	}
	goto finish_game
`)

P.start_turn = function() {
	log_h1(turn_name(), season())
	if (G.turn === JUNE_5) {
		log_h5("French Logistic Preparations")
		log_italic(`France receives a free March and Place Depot order. As an exception to the rules, this Place Depot order may be placed in ${format_area(S_KOVNO)}.`)
	}
	end()
}

// === FINISH GAME ===
P.finish_game = script(`
	call objectives_scoring
	goto determine_game_winner
`)

/* OBJECTIVES */
const END_GAME_OBJECTIVES = Object.freeze({
	[SC_THE_EAGLES_MARCH_ON_SMOLENSK]: [
		is_france_within_two_areas_of_moscow,
		count_russian_occupied_areas_adjacent_to_french_off_map_areas,
	],
	[SC_THE_EAGLES_MARCH_ON_MOSCOW]: [
		count_russian_occupied_areas_adjacent_to_french_off_map_areas,
		has_france_ever_controlled_moscow ,
	],
	[SC_THE_GRAND_CAMPAIGN]: [
		count_russian_occupied_areas_adjacent_to_french_off_map_areas,
		count_french_casualties,
	],
	[SC_HOLLOW_VICTORIES]: [
		count_russian_occupied_areas_adjacent_to_french_off_map_areas,
		has_france_ever_controlled_moscow,
	],
	[SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START]: [
		count_russian_occupied_areas_adjacent_to_french_off_map_areas,
		count_french_casualties,
	],
	[SC_THE_RETREAT_OF_THE_GRANDE_ARMEE]: [
		count_russian_occupied_areas_adjacent_to_french_off_map_areas,
		count_french_casualties,
	],
})

function end_game_objectives(scenario) {
	return END_GAME_OBJECTIVES[scenario]
}

function is_france_within_two_areas_of_moscow() {
	if (distance_to_closest_sp(FRANCE, FRESH_INFANTRY, S_MOSCOW) <= 2) {
		log(`France has a fresh Infantry SP within two areas of Moscow.`)
		increase_vp(FRANCE, 1)
	} else {
		log(`France does not have a fresh Infantry SP within two areas of Moscow.`)
	}
}

function count_russian_occupied_areas_adjacent_to_french_off_map_areas() {
	let areas = occupied_areas_adjacent_to(RUSSIA, FRENCH_OFF_MAP_AREAS)
	log(`Russia has SPs in ${areas.length} adjacent to French off-map areas.`)
	if (areas.length > 0) {
		areas.forEach(area => logi(format_area(area)))
		increase_vp(RUSSIA, areas.length)
	}
}

function has_france_ever_controlled_moscow() {
	log(`France has${G.has_france_occupied_moscow ? " " : " never "}occupied Moscow.`)
	if (!G.has_france_occupied_moscow)
		increase_vp(FRANCE, 3)
}

function count_french_casualties() {
	const count = count_sps(FRANCE, FRENCH_CASUALTIES)
	log(`${count} French Casualties.`)
	increase_vp(RUSSIA, Math.floor(count / 3))
}

P.objectives_scoring = function() {
	for (let func of end_game_objectives(G.scenario)) {
		func()
		check_sudden_death()
		log()
	}
	end()
}

/* GAME END VICTORY */
P.determine_game_winner = function() {
	log_h1("Game Over")
	const winner = vp_advantage()
	if (winner === NONE)
		finish("Draw", `Neither side has a VP advantage.`)
	else
		finish(winner, `${ROLES[winner]} won with ${Math.abs(G.vp)} VP.`)
}

// === TURN ===
const PHASE_DRAW_CARD_TO_HAND 			= "phase_draw_card_to_hand"
const PHASE_PLAY_CARD_FOR_ADDITIONAL_ORDERS 	= "play_card_for_additional_orders"
const PHASE_SELECT_ORDERS 				= "select_orders"
const PHASE_PLACE_ORDERS				= "place_orders"
const PHASE_BATTLES_PHASE				= "battles_phase"
const PHASE_ATTRITION					= "attrition"
const PHASE_LINES_OF_COMMUNICATIONS			= "lines_of_communications"

// Orders are defined as numbers instead of strings so that they can easily be funnelled into their specific order execution handler
const TURN_PHASES = [
	PHASE_DRAW_CARD_TO_HAND, PHASE_PLAY_CARD_FOR_ADDITIONAL_ORDERS, PHASE_SELECT_ORDERS, PHASE_PLACE_ORDERS,
	FORCED_MARCH, CAVALRY_PATROLS, MARCH, EVADE, PHASE_BATTLES_PHASE, RALLY, COSSACK_RAID, PLACE_DEPOT,
	PHASE_ATTRITION, PHASE_LINES_OF_COMMUNICATIONS
]

function phase_name(phase) {
	return TURN_PHASES[phase]
}

function phase() {
	return phase_name(G.phase)
}

function is_current_phase(p) {
	return phase() === phase_name(p)
}

function is_order_phase() {
	return [FORCED_MARCH, CAVALRY_PATROLS, MARCH, EVADE, RALLY, COSSACK_RAID, PLACE_DEPOT].includes(phase())
}

P.turn = script(`
	for G.phase in 0 to (TURN_PHASES.length - 1) {
		if (is_order_phase()) {
			call execute_orders { type: (phase()) }
		} else {
			call (TURN_PHASES[G.phase])
		}
	}
	goto end_turn
`)

// === DRAW A CARD ===
P.phase_draw_card_to_hand = function() {
	log_h2("Draw A Card")
	goto_active(MULTI_ACTIVE, "draw_card_to_hand", { count: [ 1, 1 ] })
}

P.draw_card_to_hand = {
	// L.count
	_begin() {
		L.drawn_card = -1
		L.count = L.count ?? 1
	},
	_fork(new_L, player) {
		if (Array.isArray(new_L.count))
			new_L.count = new_L.count[player]
	},
	inactive: "draw a card",
	prompt() {
		if (L.drawn_card === -1) {
			V.prompt = `Draw a card to your hand.`
			button_draw()
		} else {
			V.prompt = `You drew ${format_card(L.drawn_card)}.`
			button_confirm()
		}
	},
	draw() {
		clear_undo()
		if (deck(A).length === 0)
			reshuffle_deck(A)
		L.drawn_card = draw_card(A)
		// Since we need to prompt France to designate an area after this state.
		if (L.drawn_card === C_HOLY_MOTHER_RUSSIA_RU)
			G.holy_mother_russia_ru = true
	},
	confirm() {
		if (is_must_play(L.drawn_card)) {
			// Events can be called recursively, so store current event (e.g. RU #19 -> RU #14 -> Any RU event).
			if (active_event() > -1)
				L.event = active_event()
			call("must_play_event", { card: L.drawn_card })
			return
		}
		this._finish()
	},
	_resume() {
		if (L.event !== undefined)
			set_active_event(L.event)
		this._finish()
	},
	_finish() {
		if (--L.count > 0) {
			L.drawn_card = -1
		} else {
			if (G.holy_mother_russia_ru && G.active.length === 1 && L.F) {
				delete G.holy_mother_russia_ru
				goto("holy_mother_russia_ru_resolve")
			} else {
				end()
			}
		}
	}
}

// === PLAY A CARD FOR ADDITIONAL ORDERS ===
P.play_card_for_additional_orders = script(`
	eval { log_h2("Play a Card for Orders") }
	call_active MULTI_ACTIVE play_card_for_orders

	eval { log_h2("Play Events") }
	set L.initiative (initiative())
	call_active (1 - L.initiative) play_events_with_ops_card
	call_active L.initiative play_events_with_ops_card
`)

/* PLAY A CARD FOR ADDITIONAL ORDERS */
P.play_card_for_orders = {
	_begin() {
		G.additional_orders = [ -1, -1 ]
		L.played_card = -1
	},
	inactive: "play a card for additional orders",
	prompt() {
		if (L.played_card === -1) {
			V.prompt = `Play a card for additional orders, or play a Dummy.`
			hand(A).forEach(action_card)
		} else {
			V.prompt = `You played ${format_card(L.played_card)} for ${card_ops(L.played_card)} additional orders.`
			action_card(L.played_card)
			button_confirm()
			button_undo()
		}
	},
	card(card) {
		if (L.played_card > -1) {
			this.undo()
		} else {
			L.played_card = card
			commit_card(card)
			discard_card(card)
		}
	},
	undo() {
		add_to_hand(L.played_card)
		uncommit_card(L.played_card)
		set_delete(discard_pile(A), L.played_card)
		L.played_card = -1
	},
	confirm() {
		G.additional_orders[A] = L.played_card
		end()
	},
	_end() {
		for (let player = RUSSIA; player <= FRANCE; ++player) {
			const card = G.additional_orders[player]
			log(`${format_card(card)}: ${card_ops(card)} orders`)
			if (is_dummy(card)) {
				return_dummy(player)
			}
			clear_committed_cards(player)
		}
		G.additional_orders = G.additional_orders.map(card_ops)
	}
}

/* DECLARE EVENTS TO BE PLAYED WITH OPS CARD */
const EVENTS_PLAYABLE_WITH_OPS_CARD = [
	[
		C_WELL_DISCIPLINED_RETREAT, C_OPOLCHENIE, C_SCORCHED_EARTH, C_GARRISON_TROOPS, C_PRIDE_AND_HESITATION,
		C_KUTUZOV_APPOINTED, C_THE_FINLAND_CORPS, C_TREATY_OF_BUCHAREST, C_THE_CZAR_LEAVES_THE_ARMY
	],
	[
		C_HARD_MARCHING_1, C_HARD_MARCHING_2, C_WAR_WEARINESS, C_HOLY_MOTHER_RUSSIA_FR, C_POLISH_SUPPORT,
		C_PEACE_OFFER, C_DAVOUT_TAKES_COMMAND, C_IX_CORPS_ARRIVES, C_XI_CORPS_ARRIVES
	],
]

P.play_events_with_ops_card = new PlayEvents(EVENTS_PLAYABLE_WITH_OPS_CARD)

// === SELECT ORDERS ===
P.select_orders = function() {
	log_h2("Select Orders")
	goto_active(MULTI_ACTIVE, "do_select_orders")
}

function calculate_num_orders(player) {
	// Two orders by default.
	let orders = 2

	// Some additional orders based on the committed card.
	orders += G.additional_orders[player]

	if (player === RUSSIA && is_event_active(C_HOLY_MOTHER_RUSSIA_RU))
		orders += 2

	if (player === FRANCE && is_event_active(C_EXTREME_WEATHER_RU))
		orders -= 2

	// Event effect only applies for the first of the two turns.
	if (is_event_active(C_EXTREME_WEATHER_FR) && G.turn !== event_keyword(C_EXTREME_WEATHER_FR, "remove"))
		orders -= 2

	return Math.max(0, orders)
}

function gen_select_order_actions(types) {
	if (typeof types === "number") { types = [ types ] }

	// Sorting check for set_has
	assert(types.every((t, i) => i === 0 || (t > types[i - 1])), `Unsorted types set for select_orders: ${types.toString()}`)

	for (let order = first_order(A); order <= last_order(A); ++order) {
		if (
			order_location(order) === POOL
			&& !G.selected_orders[A].includes(order)
			&& set_has(types, order_type(order))
		) {
			action_order(order)
		}
	}
}

function select_order(order, advance_state = true) {
	G.selected_orders[A].push(order)
	if (advance_state)
		advance_local_state(A)
}

P.do_select_orders = {
	_begin() {
		G.selected_orders = [[], []]
		G.platov_order = -1
		G.superior_staff_officers_order = -1

		L.num_orders = -1
		L.state = "basic_free_order"
		L.count = 0
		L.already_selected = []
		L.passed_ability_order = false
	},
	inactive: "select orders",
	states: {
		// Basic free order.
		"basic_free_order": {
			on_prompt() {
				const type = A === RUSSIA ? CAVALRY_PATROLS : FORAGE
				V.prompt = `Select basic order: 1 ${format_order_type(type)}.`
				gen_select_order_actions(type)
			},
			on_order(order) {
				push_undo()
				select_order(order)
			},
		},
		// Platov special order: Russia receives a free Cossack Raid or Evade order.
		"platov_order": {
			eligible(player) { return player === RUSSIA && leader_on_map(L_PLATOV) && G.platov_order === -1 },
			on_prompt() {
				prompt_leader(L_PLATOV, `Select a Cossack Raid or Evade order. This order MUST be placed in ${format_area(leader_location(L_PLATOV))}.`)
				gen_select_order_actions([ EVADE, COSSACK_RAID ])
				button_pass()
			},
			on_order(order) {
				push_undo()
				G.platov_order = order
				if (order > -1) select_order(order)
			},
			_undo() { G.platov_order = -1 }
		},
		// Superior Staff Officers: France receives a free Cavalry Patrols order in Napoleon's location when in supply in the summer.
		"superior_staff_officers_order": {
			eligible(player) {
				return player === FRANCE
				&& is_superior_staff_officers()
				&& season() === SUMMER
				&& leader_on_map(L_NAPOLEON)
				&& is_area_in_supply(FRANCE, leader_location(L_NAPOLEON))
				&& G.superior_staff_officers_order === -1
			},
			on_prompt() {
				V.prompt = `Superior Staff Officers: Select a Cavalry Patrols order. This order MUST be placed in ${format_area(leader_location(L_NAPOLEON))}.`
				gen_select_order_actions(CAVALRY_PATROLS)
				button_pass()
			},
			on_order(order) {
				push_undo()
				G.superior_staff_officers_order = order
				if (order > -1) select_order(order)
			},
			_undo() { G.superior_staff_officers_order = -1 },
		},
		"dummy_orders": {
			on_begin() { L.count = 4 },
			on_prompt() {
				V.prompt = `Select Dummy orders: ${L.count} remaining.`
				gen_select_order_actions(DUMMY_ORDER)
			},
			on_order(order) {
				push_undo()
				select_order(order, --L.count === 0)
			},
			_undo() {
				if (L.count < 4)
					++L.count
			}
		},
		"french_logistic_preparations": {
			eligible(player) { return player === FRANCE && turn() === JUNE_5 },
			on_begin() { L.already_selected.length = 0 },
			on_prompt() {
				const eligible_types = [ MARCH, PLACE_DEPOT ].filter(type => !L.already_selected.includes(type))
				V.prompt = `French Logistic Preparations: Select ${array_join_and(eligible_types.map(t => `1 ${format_order_type(t)}`))} order.`
				gen_select_order_actions(eligible_types)
			},
			on_order(order) {
				push_undo()
				L.already_selected.push(order_type(order))
				select_order(order, L.already_selected.length === 2)
			},
			_undo() { L.already_selected.pop() }
		},
		"scorched_earth": 	new EventFreeOrder(C_SCORCHED_EARTH, EVADE),
		"kutuzov_appointed": 	new EventFreeOrder(C_KUTUZOV_APPOINTED, RALLY),
		"hard_marching_1": 	new EventFreeOrder(C_HARD_MARCHING_1, FORCED_MARCH),
		"hard_marching_2": 	new EventFreeOrder(C_HARD_MARCHING_2, FORCED_MARCH),
		"select_orders_main": {
			on_begin() { L.count = calculate_num_orders(A) },
			on_prompt() {
				if (L.count > 0) {
					V.prompt = `Select ${L.count} more orders.`
					for (let order = first_order(A); order <= last_order(A); ++order) {
						if (order_location(order) === POOL && !G.selected_orders[A].includes(order))
							action_order(order)
					}
				} else {
					V.prompt = `Select orders: All done.`
					button_confirm()
				}
			},
			on_order(order) {
				push_undo()
				--L.count
				select_order(order, false)
			},
			_undo() {
				if (L.count < calculate_num_orders(A))
					++L.count
			}
		}
	},
	prompt() {
		this.states[L.state].on_prompt()
		// G.selected_orders[A].forEach(action_order)
	},
	order(order) {
		this.states[L.state].on_order(order)
	},
	pass() {
		this.states[L.state].on_order(PASS)
		advance_local_state()
	},
	_undo(new_L) {
		G.selected_orders[A].pop()
		this.states[new_L.state]._undo?.()
	},
	confirm() {
		clear_undo()
		log(`${ROLES[A]} selected ${G.selected_orders[A].length} orders.`)
		end()
	},
}

// === PLACE ORDERS ===
P.place_orders = script(`
	eval { log_h2("Place Orders") }
	set_active FRANCE
	if (is_event_active(C_COMMAND_FRICTION)) {
		call command_friction_resolve
	}
	call begin_place_orders_events
	call_active MULTI_ACTIVE do_place_orders
	set_active RUSSIA
	if (is_event_active(C_POOR_COMMUNICATIONS)) {
		call poor_communications_resolve
	}
	call end_place_orders_events
`)

P.begin_place_orders_events = new PlayEvents([ C_INFIGHTING_AND_INTRIGUE, C_LETHARGIC_PURSUIT ], false)
P.end_place_orders_events = new PlayEvents([ C_NEW_POSTING, C_EXHAUSTED_HORSES, C_DISORDERLY_MARCH ], false)

function select_next_order(player, local = L) {
	if (player === RUSSIA && G.platov_order > -1 && !set_has(local.orders_placed, G.platov_order))
		return G.platov_order
	if (player === FRANCE && G.superior_staff_officers_order > -1 && !set_has(local.orders_placed, G.superior_staff_officers_order))
		return G.superior_staff_officers_order
	if (local.orders_remaining.length > 0)
		return local.orders_remaining[local.orders_remaining.length - 1]
	return -1
}

// TODO: Undo cleanup with Command Friction.
// TODO: Auto-select next order using select_next_order()
P.do_place_orders = {
	_begin() {
		L.orders_placed = []
		L.selected_order = -1
		this._update_local_state()
	},
	_fork(new_L, player) {
		new_L.orders_to_place = G.selected_orders[player].slice()
		G.selected_orders[player].length = 0
		if (player === RUSSIA && is_event_active(C_COMMAND_FRICTION))
			L.discarded = -1
	},
	inactive: "place orders",
	states: {
		"select_next_order": {
			on_prompt() {
				if (A === RUSSIA && G.platov_order > -1 && !L.orders_placed.includes(G.platov_order)) {
					prompt_leader(L_PLATOV, `Select a ${format_order(G.platov_order)} order.`)
					action_order(G.platov_order)
				} else if (A === FRANCE && G.superior_staff_officers_order > -1 && !L.orders_placed.includes(G.superior_staff_officers_order)) {
					V.prompt = `Superior Staff Officers: Select a ${format_order(G.superior_staff_officers_order)} order.`
					action_order(G.superior_staff_officers_order)
				} else {
					V.prompt = `Select next order to place. (${L.orders_to_place.length} remaining).`
					L.orders_to_place.forEach(action_order)
				}
			},
			on_order(order) {
				push_undo()
				L.selected_order = order
				G.selected_orders[A].push(order)
			},
			_undo(_) {
				G.selected_orders[A].length = 0
			}
		},
		"place_order": {
			is_command_friction(area) {
				return A === RUSSIA && is_event_active(C_COMMAND_FRICTION) && event_keyword(C_COMMAND_FRICTION, "area") === area
			},
			on_prompt() {
				if (L.selected_order === G.platov_order || L.selected_order === G.superior_staff_officers_order) {
					const leader = A === RUSSIA ? L_PLATOV : L_NAPOLEON
					const area = leader_location(leader)
					if (this.is_command_friction(area) && L.discarded === -1 && !has_any_card(A)) {
						prompt_card(`Cannot place ${format_order(L.selected_order)} – no cards in hand to discard.`, C_COMMAND_FRICTION)
						return
					}
					V.prompt = `Place ${format_order(L.selected_order)} with ${format_leader(leader)} at ${format_area(area)}.`
					action_area(area)
				} else if (is_event_active(C_EXTREME_WEATHER_FR) && order_type(L.selected_order) === FORCED_MARCH) {
					prompt_card(`Cannot place ${format_order(L.selected_order)} this turn.`, C_EXTREME_WEATHER_FR)
					if (globalThis.RTT_FUZZER)
						button_pass()
				} else {
					let msg = `Place ${format_order(L.selected_order)} at any area with friendly SPs.`
					if (turn() === JUNE_5 && A === FRANCE && order_type(L.selected_order) === PLACE_DEPOT) {
						msg = `French Logistic Preparations: ${msg.substring(0, msg.length - 1)}, or ${format_area(S_KOVNO)}.`
						action_area(S_KOVNO)
					}
					V.prompt = msg
					areas_with_sps(A).forEach(action_area)
				}
			},
			on_area(area) {
				push_undo()
				if (this.is_command_friction(area) && !L.discarded === -1) {
					L.area = area
					call("command_friction_discard_card")
				} else {
					this._place(area)
				}
			},
			_place(area) {
				place_order(L.selected_order, area)
				array_delete_item(L.orders_to_place, L.selected_order)
				L.orders_placed.push(L.selected_order)
				L.selected_order = -1
				G.selected_orders[A].length = 0
			},
			pass() {
				P[L.P]._finish_state()
			},
			_undo(new_L) {
				remove_order(new_L.selected_order)
				G.selected_orders[A].push(new_L.selected_order)
			},
			_resume() {
				if (L.$ > -1) {
					L.discarded = L.$
					this._place(L.area)
					delete L.$
					delete L.area
				}
			}
		}
	},
	prompt() {
		if (L.orders_to_place.length === 0) {
			V.prompt = `Place Orders: All done.`
			button_confirm()
		} else {
			this.states[L.state].on_prompt()
			button("end_place_orders")
		}
	},
	_update_local_state() {
		L.state = L.selected_order === -1 ? "select_next_order" : "place_order"
	},
	order(order) {
		this.states[L.state].on_order(order)
		this._update_local_state()
	},
	area(area) {
		this.states[L.state].on_area(area)
		this._update_local_state()
	},
	_undo(new_L) {
		this.states[new_L.state]._undo(new_L)
	},
	_resume() {
		this.states[L.state]._resume()
		this._update_local_state()
	},
	pass() {
		this._finish_state()
	},
	confirm() {
		this._finish_state()
	},
	end_place_orders() {
		this._finish_state()
	},
	_finish_state() {
		clear_undo()
		end()
	}
}

// === CHANGE ORDERS ===

const LEADER_ABILITY_TYPES = Object.freeze({
	[L_KUTUZOV]: RALLY,
	[L_DE_TOLLY]: EVADE,
	[L_BAGRATION]: DEFEND,
	[L_CHICHAGOV]: FORCED_MARCH,
	[L_NAPOLEON]: NONE, // Can change any order.
	[L_DAVOUT]: MARCH,
	[L_SCHWARZENBERG]: EVADE
})

function has_leader_ability(leader) {
	return leader in LEADER_ABILITY_TYPES
}

function leader_ability_type(leader) {
	return LEADER_ABILITY_TYPES[leader] ?? null
}

function current_order_type() {
	const ph = phase()
	if (ph === PHASE_BATTLES_PHASE)
		return DEFEND
	if (ph === PHASE_ATTRITION)
		return FORAGE
	if (is_order_phase())
		return ph
	return null
}

/* LEADER ABILITIES */
// NOTE: Brian has noted that each leader may only change orders once per turn in multiple BGG forums.
// (the rules do not explicitly state this)

function mark_ability_used(leader) {
	G.abilities_used |= 1 << leader
}

function mark_ability_unused(leader) {
	G.abilities_used &= ~(1 << leader)
}

function has_used_ability(leader) {
	return !!(G.abilities_used & (1 << leader))
}

/* CHANGEABILITY */

function can_change_order(leader) {
	const current_type = current_order_type()
	const area = leader_location(leader)

	if (!has_leader_ability(leader) || has_used_ability(leader) || !leader_on_map(leader) || !is_seniormost_leader(leader, area))
		return false

	switch(leader) {
	case L_KUTUZOV:
	case L_DE_TOLLY:
	case L_BAGRATION:
	case L_DAVOUT:
		return could_change_order(leader)
	case L_CHICHAGOV:
	case L_SCHWARZENBERG:
		return could_discard_card_to_place(leader)
	case L_NAPOLEON:
		if (is_event_active(C_INDECISION))
			return false
		return (has_order_of_type(FRANCE, current_type, area) && has_order_of_changeable_type(FRANCE, current_type, POOL))
		|| (has_non_dummy_order(FRANCE, area) && has_order_of_type(FRANCE, current_type, POOL))
	default:
		throw `Unknown leader ability: ${leader}.`
	}
}

function could_change_order(leader) {
	const current_type = current_order_type()
	const ability_type = leader_ability_type(leader)
	const player = leader_faction(leader)
	const area = leader_location(leader)

	// If we are in a phase before the leader's ability type, we must change the current order to the leader's type.
	if (current_type < ability_type)
		return has_order_of_type(player, current_type, area) && has_order_of_type(player, ability_type, POOL)

	// If we are in the phase of the leader's ability type, we can change any other non-dummy order to his order type.
	if (current_type === ability_type)
		return has_order_of_changeable_type(player, current_type, area) && has_order_of_type(player, ability_type, POOL)
}

function could_discard_card_to_place(leader) {
	const current_type = current_order_type()
	const ability_type = leader_ability_type(leader)
	const player = leader_faction(leader)

	return current_type === ability_type && has_any_card(player) && has_order_of_type(player, ability_type, POOL)
}

/* LOCAL STATE TEMPLATES */
class OrderChange {
	constructor(leader, type) {
		this.leader = leader
		this.type = type
	}
	_complete(placed, removed = null) {
		this._save(placed, removed)
		mark_ability_used(this.leader)
		L.used_leaders.push(this.leader)
		set_delete(L.eligible_leaders, this.leader)
		if (L.eligible_leaders.length > 0)
			L.state = "select_next_leader"
	}
	_save(placed, removed = null) {
		if (removed !== null)
			map_set(L.changes, this.leader, { placed, removed})
		else
			map_set(L.changes, this.leader, { placed })
		push_undo()
	}
	_revert(undo_removal = true) {
		const undo = map_get(L.changes, this.leader)
		remove_order(undo.placed)
		if (undo_removal && undo.removed !== undefined)
			place_order(undo.removed, leader_location(this.leader))
		map_delete(L.changes, this.leader)
		mark_ability_unused(this.leader)
		L.used_leaders.pop()
		set_add(L.eligible_leaders, this.leader)
	}
}

class ChangeOrderTo extends OrderChange {
	on_prompt() {
		const current_type = current_order_type()
		const area = leader_location(this.leader)

		V.prompt = `Change an order at ${format_area(area)} to a ${format_order_type(this.type)} order.`

		if (current_type < this.type)
			orders_at_area(A, area)
				.filter(order => order_type(order) === current_type)
				.forEach(action_order)

		if (current_type === this.type) {
			orders_at_area(A, area)
				.filter(order => order_type(order) !== DUMMY_ORDER && order_type(order) !== current_type)
				.forEach(action_order)
		}
	}
	on_order(order) {
		remove_order(order)
		const replacement = place_order_of_type(A, leader_ability_type(this.leader), leader_location(this.leader))
		this._complete(replacement, order)
	}
	_undo(_) {
		this._revert()
	}
}

class DiscardCardToPlace extends OrderChange {
	on_begin() {
		L.discarded = -1
	}
	on_prompt() {
		const ability_type = leader_ability_type(this.leader)
		const area = leader_location(this.leader)

		if (L.discarded === -1) {
			prompt_leader(this.leader, `Discard a card to place a ${format_order_type(ability_type)} order.`)
			non_dummy_cards_in_hand(A).forEach(action_card)
		} else {
			prompt_leader(this.leader, `Place a ${format_order_type(ability_type)} order at ${format_area(area)}.`)
			orders_at_area(A, POOL).filter(order => order_type(order) === ability_type).forEach(action_order)
			action_area(area)
		}
	}
	on_card(card) {
		L.discarded = card
		discard_card(card)
		push_undo()
	}
	on_order(order) {
		place_order(order, leader_location(this.leader))
		this._complete(order)
	}
	_undo(new_L) {
		if (map_has(new_L.changes, this.leader)) {
			this._revert()
		} else {
			add_to_hand(new_L.discarded)
			new_L.discarded = -1
		}
	}
}

class NapoleonChange extends OrderChange {
	constructor(_, __) { super(L_NAPOLEON, NONE) }
	on_prompt() {
		const area = leader_location(L_NAPOLEON)
		if (!map_has(L.changes, L_NAPOLEON) || !map_get(L.changes, L_NAPOLEON).removed) {
			prompt_leader(L_NAPOLEON, `Change an order at ${format_area(area)} to any non-Dummy order.`)

			// Can change an order of the current type to any upcoming type.
			if (has_order_of_type(L_NAPOLEON, L.current_type, area) && has_order_of_changeable_type(A, L.current_type, POOL)) {
				for (let order of orders_at_area(A, area))  {
					if (order_type(order) === L.current_type)
						action_order(order)
				}
			}

			// Can change any non-dummy order to an order of the current type.
			if (has_order_of_type(A, L.current_type, POOL) && has_non_dummy_order(A, area)) {
				for (let order of orders_at_area(A, area)) {
					if (order_type(order) !== DUMMY_ORDER && order_type(order) !== L.current_type)
						action_order(order)
				}
			}
		} else {
			V.prompt = `Select an non-Dummy order of an upcoming type to place at ${format_area(area)}.`
			for (let order of orders_at_area(A, POOL)) {
				if (order_type(order) > L.current_type)
					action_order(order)
			}
		}
	}
	on_order(order) {
		if (!map_has(L.changes, L_NAPOLEON) || !map_get(L.changes, L_NAPOLEON).removed) {
			remove_order(order)
			if (order_type(order) !== L.current_type) {
				const replacement = place_order_of_type(A, L.current_type, leader_location(L_NAPOLEON))
				this._complete(replacement, order)
			} else {
				this._save(null, order)
			}
		} else {
			place_order(order, leader_location(L_NAPOLEON))
			this._complete(order, map_get(L.changes, L_NAPOLEON).removed)
		}
	}
	_undo(_) {
		this._revert(!map_get(L.changes, L_NAPOLEON).placed)
	}
}

function has_leader_who_could_change(player) {
	for (let leader = first_leader(player); leader <= last_leader(player); ++leader) {
		if (can_change_order(leader))
			return true
	}
	return false
}

function all_leaders(player) {
	return player === RUSSIA ? ALL_RUSSIAN_LEADERS : ALL_FRENCH_LEADERS
}

P.change_orders = function() {
	let active = []
	for (let player = RUSSIA; player <= FRANCE; ++player) {
		if (has_leader_who_could_change(player))
			set_add(active, player)
	}
	active = active.length === 1 ? active[0] : MULTI_ACTIVE
	goto_active(active, "do_change_orders")
}

P.do_change_orders = {
	_begin() {
		L.current_type = current_order_type()
		// Explicitly log order type when the order name is different from the phase name.
		log_h3(`Change Orders` + ((L.current_type === DEFEND || L.current_type === FORAGE) ? `– ${format_order_type(L.current_type)}` : ""))
		L.state = "select_next_leader"
		L.used_leaders = []
		L.changes = []
		L.has_discarded = false
		if (!Array.isArray(G.active))
			L.eligible_leaders = all_leaders(A).filter(leader => can_change_order(leader))
	},
	_fork(new_L, player) {
		new_L.eligible_leaders = all_leaders(player).filter(leader => can_change_order(leader))
	},
	states: {
		"select_next_leader": {
			update_leaders() {
				L.eligible_leaders = all_leaders(A).filter(leader => can_change_order(leader))
			},
			on_begin() {
				this.update_leaders()
			},
			on_prompt() {
				V.prompt = `Use leader abilties to change orders. (Available leaders: ${L.eligible_leaders.map(format_leader)})`
				L.eligible_leaders.forEach(leader => {
					action_leader(leader)
					button_leader(leader)
				})
				button_pass()
			},
			on_leader_button(leader) {
				this.on_leader(leader)
			},
			on_leader(leader) {
				push_undo()
				L.state = leader
			},
		},
		[L_KUTUZOV]: new ChangeOrderTo(L_KUTUZOV, RALLY),
		[L_DE_TOLLY]: new ChangeOrderTo(L_DE_TOLLY, EVADE),
		[L_BAGRATION]: new ChangeOrderTo(L_BAGRATION, DEFEND),
		[L_CHICHAGOV]: new DiscardCardToPlace(L_CHICHAGOV, FORCED_MARCH),
		[L_NAPOLEON]: new NapoleonChange(),
		[L_DAVOUT]: new ChangeOrderTo(L_DAVOUT, MARCH),
		[L_SCHWARZENBERG]: new ChangeOrderTo(L_SCHWARZENBERG, MARCH)
	},
	prompt() {
		if (L.eligible_leaders.length === 0) {
			V.prompt = `Change Orders: All done.`
			button_confirm()
		} else {
			this.states[L.state].on_prompt()
		}
	},
	order(order) {
		this.states[L.state].on_order(order)
	},
	card(card) {
		this.states[L.state].on_card(card)
	},
	leader(leader) {
		this.states[L.state].on_leader_button(leader)
	},
	leader_button(leader) {
		this.states[L.state].on_leader_button(leader)
	},
	_undo(new_L) {
		this.states[L.state]._undo(new_L)
	},
	confirm() {
		clear_undo()
		end()
	}
}

// === EXECUTE ORDERS ===

P.execute_orders = script(`
	goto change_orders
	return -1
`)


// === EVENTS ===
function event_state(event) {
	return data.cards[event].state_name
}

function set_active_event(event, player = card_owner(event)) {
	G.event[player] = event
}

function reset_active_event(player = A) {
	G.event[player] = -1
}

function active_event(player = A) {
	return G.event[player]
}

function can_play_event(card) {
	if (card_season(card) !== BOTH && card_season(card) !== season())
		return false
	// if (is_battle_card(card) && (!G.current_battle || G.current_battle === -1))
	// return false

	const evt = E[event_state(card)]
	return typeof evt === "function" ? evt() : true
}

function is_event_active(event) {
	return map_has(G.persistent_events, event)
}

function remove_when(event) {
	if (event === C_LOGISTICS_COLLAPSE)
		return turn()
	if (event === C_WELL_DISCIPLINED_RETREAT || event === C_EXTREME_WEATHER_FR)
		return turn() + 1
	if ((event === C_COMMAND_FRICTION || event === C_POOR_COMMUNICATIONS) && (is_resource_turn() || G.phase > TURN_PHASES.indexOf(PHASE_PLACE_ORDERS)))
		return turn() + 1
	return turn()
}

function add_persistent_event(evt = active_event(), keywords = {}) {
	map_set(G.persistent_events, evt, Object.assign({ remove: remove_when(evt) }, keywords))
}

function event_keyword(evt, keyword, fallback = null) {
	return map_get(G.persistent_events, evt)?.[keyword] ?? fallback
}

/* COMMON EVENT STATES */
P.event = script(`
	eval {
		set_active_event(L.card)
		card_box_begin()
		call(event_state(L.card))
	}
	call event_done
	eval {
		card_box_end()
		reset_active_event()
		discard_or_remove_card(L.card)
	}
`)

P.must_play_event = script(`
	eval {
		set_active_event(L.card)
		call(event_state(L.card))
	}
	call event_done
	call log_must_play_event { log: L.$ }
	eval {
		reset_active_event()
		discard_or_remove_card(L.card)
	}
`)

P.event_done = {
	prompt() {
		prompt_card("All done.")
		button_confirm()
	},
	confirm() {
		push_undo()
		end()
	}
}

P.log_must_play_event = function() {
	// L.log
	if (L.log) {
		card_box_begin()
		L.log.forEach(text => log(text))
		card_box_end()
	}
	end()
}

// Shift Initiative.
P.shift_initiative = {
	// L.in_favor_of, L.amount?
	_begin() {
		L.amount = L.amount ?? 1
		L.amount = initiative() === L.in_favor_of ? Math.min(4 - initiative_level(), L.amount) : L.amount
	},
	inactive: "shift Initiative",
	prompt() {
		if (L.amount > 0) {
			V.prompt = `Shift Initiative ${L.amount} spaces in favor of ${ROLES[L.in_favor_of]}.`
			action_initiative_marker()
			button_confirm()
		} else {
			V.prompt = `Cannot shift Initiative further.`
			button_pass()
		}
		if (active_event(A) > -1)
			prompt_card(V.prompt)
	},
	confirm() { this.initiative() },
	initiative() {
		push_undo()
		shift_initiative(L.in_favor_of, L.amount)
		end()
	},
	pass() {
		push_undo()
		end()
	}
}

// Shift VP.
P.shift_vp = {
	// L.in_favor_of, L.amount?
	_begin() {
		L.amount = L.amount ?? 1
	},
	inactive: "shift VP",
	prompt() {
		V.prompt = `Shift VP ${L.amount} spaces in favor of ${ROLES[L.in_favor_of]}.`
		action_vp_marker()
		button_confirm()
		if (active_event(A) > -1)
			prompt_card(V.prompt)
	},
	confirm() { this.vp() },
	vp() {
		push_undo()
		increase_vp(L.in_favor_of, L.amount)
		if (!check_sudden_death())
			end()
	}
}

// Receive a free order for the turn.
P.receive_free_order = {
	// L.type
	prompt() {
		prompt_card(`Receive a free ${format_order_type(L.type)} order when selecting orders this turn.`)
		button_confirm()
	},
	confirm() {
		push_undo()
		log(`Received a free ${format_order_type(L.type)} order.`)
		add_persistent_event()
		end()
	}
}

// Removing a leader without a VP penalty.
P.leader_goes_home = {
	// L.pred, L.leader
	_begin() {
		L.log = []
		L.pred = L.pred ?? true
	},
	prompt() {
		if (!L.pred || !leader_on_map(L.leader)) {
			prompt_card(`No effect.`)
			button_confirm()
		} else {
			prompt_card(`Remove ${format_leader(L.leader)} from ${format_area(leader_location(L.leader))}.`)
			action_leader(L.leader)
		}
	},
	confirm() {
		push_undo()
		L.log.push("No effect.")
		end()
	},
	leader(_) {
		push_undo()
		L.log.push(`Removed from ${format_area(leader_location(L.leader))}`)
		L.log.push(format_i(format_leader(L.leader)))
		move_leader(L.leader, POOL)
		end(L.log)
	}
}

// Discard a card.
P.discard_card = {
	prompt() {
		if (has_any_card(A)) {
			V.prompt = "Discard a card from your hand."
			non_dummy_cards_in_hand(A).filter(card => card !== active_event(A)).forEach(action_card)
		} else {
			V.prompt = "No cards in hand to discard."
			button_confirm()
		}
		if (active_event(A) > -1)
			prompt_card(V.prompt)
	},
	card(card) {
		push_undo()
		discard_card(card)
		end(card)
	},
	_undo(new_L) {
		// We store the card in L.discarded in P.do_place_orders for clarity.
		const discarded = new_L.L.$ ?? new_L.L.discarded
		add_to_hand(discarded)
		new_L.L.discarded = -1
	},
	confirm() {
		push_undo()
		end(-1)
	}
}

// Rally a SP.
P.rally_sp = {
	// L.areas, L.types?, L.moving?
	_begin() {
		if (L.area !== undefined) {
			L.areas = [ L.area ]
			delete L.area
		}

		if (L.type !== undefined) {
			L.types = [ L.type ]
			delete L.type
		} else if (L.types === undefined) {
			L.types = EXHAUSTED_SP_TYPES
		}

		L.moving = L.moving ?? false
	},
	prompt() {
		if (rally_actions(A, L.areas, L.types, L.moving)) {
			V.prompt = "Rally a friendly SP"
		} else {
			V.prompt = `No friendly SPs to Rally`
			button_confirm()
		}
		V.prompt += ((L.areas.length <= 5) ? " at " + area_list_or(L.areas) : "") + "."
		if (active_event(A) > -1)
			prompt_card(V.prompt)
	},
	sp(entry) {
		push_undo()
		rally_sp_entry(entry)
		end(true)
	},
	confirm() {
		push_undo()
		end(false)
	}
}

// Infantry reinforcements.
P.event_infantry_reinforcements = {
	// L.count, L.areas
	_begin() {
		L.placed = []
		log("Placed")
	},
	inactive: "place reinforcements",
	prompt() {
		if (L.areas.length > 0) {
			prompt_card(`Place ${L.count} ${sp_type_name(FRESH_INFANTRY)}${((L.areas.length <= 5) ? " at " + area_list_or(L.areas) : "") + "."}`)
			L.areas.forEach(action_area)
		} else {
			prompt_card(`No eligible area to receive reinforcements.`)
			button_pass()
		}
	},
	area(area) {
		push_undo()
		add_sp(A, area, FRESH_INFANTRY, 1)
		map_increment(L.placed, area)
		if (--L.count === 0)
			end()
	},
	_end() {
		map_for_each(L.placed, (area, num) => {
			logi(format_area(area))
			logii(`${num} ${sp_type_name(FRESH_INFANTRY)}`)
		})
	}
}

// Attrition setup with events.
P.event_attrition_losses = script(`
	// L.losses, L.areas, L.types?
	eval {
		init_attrition()
		set_attrition_losses_remaining(L.losses)
	}
	call assign_attrition_losses { areas: L.areas, types: L.types }
	eval {
		reset_attrition()
		// TODO
		// log_attrition_losses()
	}
`)

// Remove all orders at an area.
P.remove_all_orders = {
	_begin() {
		// L.area
		L.orders = orders_at_area(A, L.area)
		log("Removed")
	},
	prompt() {
		prompt_card(`Remove all orders at ${format_area(L.area)}. (${L.orders.length} remaining)`)
		L.orders.forEach(action_order)
	},
	order(order) {
		push_undo()
		remove_order(order)
		set_delete(L.orders, order)
		log_masked(A, format_i(format_order(order)), format_i(`1 ${possessive(A)} order`))
		if (L.orders.length === 0)
			end()
	}
}

/* EVENTS */
// RU #1 Well Disciplined Retreat
P.well_disciplined_retreat = new ConfirmEvent(
	[{ prompt: "For this, and the next, turn Russia suffers no exhaustion when using Evade orders." }],
	true
)

// RU #3 Opolchenie
const OPOLCHENIE_AREAS = [ S_MOSCOW, S_KALUGA, S_SMOLENSK, S_PSKOV, S_KIEV ].sort()

P.opolchenie = {
	_begin() {
		L.areas = OPOLCHENIE_AREAS.filter(area => is_russian_controlled(area))
		log("Placed")
	},
	inactive: "raise the militia",
	prompt() {
		// Always guaranteed Pskov (Russian off-map area)
		prompt_card(`Place 2 exhausted Infantry SPs at ${area_list_and(L.areas)}.`)
		L.areas.forEach(action_area)
	},
	area(area) {
		push_undo()
		add_sp(RUSSIA, area, EXHAUSTED_INFANTRY, 2)
		set_delete(L.areas, area)
		log(format_area(area))
		logi(`2 ${sp_type_name(EXHAUSTED_INFANTRY)}`)
		end()
	}
}

// RU #10 Scorched Earth
P.scorched_earth = script(`
	if (initiative() === FRANCE) {
		call shift_initiative { in_favor_of: RUSSIA }
	} else {
		log "France does not have the initiative."
	}
	call scorched_earth_increase_devastation
	call receive_free_order { type: EVADE }
`)

P.scorched_earth_increase_devastation = {
	_begin() {
		log("Devastated")
		L.areas = []
	},
	inactive: "fall back and devastate the land",
	prompt() {
		prompt_card(`Increase Devastation in areas with or adjacent to Russian SPs (${5 - L.areas.length} remaining).`)
		gen_area_actions(area => !set_has(L.areas, area) && devastation(area) < 3 && (has_friendly_sp(RUSSIA, area) || has_friendly_sp_adjacent(RUSSIA, area)))
		button_pass()
	},
	area(area) {
		push_undo()
		increase_devastation(area)
		set_add(L.areas, area)
		logi(format_area(area))
		if (L.areas.length === 5)
			end()
	},
	pass() {
		push_undo()
		if (L.areas.length === 0)
			logi("Nothing")
		end()
	}
}

// RU #11 Holy Mother Russia
function enemy_controlled_key_cities(player) {
	return all_key_cities().filter(area => is_friendly_controlled(enemy(player), area))
}

P.holy_mother_russia_ru = new ConfirmEvent(
	[
		{ prompt: "Receive two additional orders." },
		{ prompt: "France will designate an area after resolving their actions." }
	],
	true,
	"face the dissatisfaction of the rank-and-file",
	true
)

// Breaks standard flow since it needs to be handled separately from other must-play events.
// NOTE: We set France's active event to the Russian HMR event.
P.holy_mother_russia_ru_resolve = script(`
	eval {
		set_active_event(C_HOLY_MOTHER_RUSSIA_RU, FRANCE)
		card_box_begin(C_HOLY_MOTHER_RUSSIA_RU)
	}
	log "Russia +2 orders."
	call_active FRANCE holy_mother_russia_ru_designate
	eval {
		reset_active_event(FRANCE)
		card_box_end()
	}
`)

P.holy_mother_russia_ru_designate = new DesignateArea(
	"exploit Russian soldiers' dissatisfaction",
	`The side controlling A$ at the end of the turn gains +1 VP.`,
	enemy_controlled_key_cities,
	true
)

// RU #13 Garrison Troops
function path_exists(player, a, b, visited = []) {
	if (a === b)
		return true
	if (is_enemy_controlled(player, a) || is_enemy_controlled(player, b))
		return false

	for (let area of get_all_adjacent(a)) {
		if (!set_has(visited, a)) {
			set_add(visited, a)
			if (path_exists(player, area, b, visited))
				return true
		}
	}

	return false
}

P.garrison_troops = {
	_begin() {
		L.count = 0
		L.selected = -1
		L.areas = areas_with_sps(A).filter(area => is_area_in_supply(A, area) && !has_friendly_leader(A, area))
		L.moved = []
	},
	inactive: "disband minor garrisons",
	prompt() {
		if (L.selected === -1) {
			prompt_card(`Select an SP to move.`)
			gen_sp_actions(A, L.areas)
		} else {
			const area = sp_area(L.selected)
			V.prompt = `Select a destination for the ${sp_type_name(sp_type(L.selected))} SP at ${format_area(area)}.`
			areas_with_leaders(A).filter(dest => path_exists(A, area, dest)).forEach(action_area)
		}
		if (globalThis.RTT_FUZZER || L.selected === -1)
			button_pass()
	},
	sp(entry) {
		push_undo()
		L.selected = entry
	},
	area(area) {
		push_undo()
		const type = sp_type(L.selected)
		move_sp(A, sp_area(L.selected), area, type, 1)

		if (!map_has(L.moved, area)) map_set(L.moved, area, [])
		map_increment(map_get(L.moved, area), type)

		L.selected = -1
		if (++L.count >= 5)
			end()
	},
	pass() {
		push_undo()
		end()
	},
	_end() {
		if (L.moved.length === 0) {
			log("Moved")
			logi("Nothing")
		} else {
			map_for_each(L.moved, (area, entries) => {
				log(`Moved to ${format_area(area)}`)
				map_for_each(entries, (type, num) => {
					logi(`${num} ${sp_type_name(type)}`)
				})
			})
		}
	}
}

// RU #14 Extreme Weather
P.extreme_weather_ru = script(`
	call extreme_weather_ru_confirm
	call draw_card_to_hand
`)

P.extreme_weather_ru_confirm = new ConfirmEvent(
	[
		{ prompt: "France -2 orders this turn." },
		{ prompt: "1 fresh SP in each force using Forced March or March orders is exhausted."}
	],
	true,
	"retreat amid the harsh weather",
)

// RU #15 Pride and Hesitation
E.pride_and_hesitation = function() { return is_french_controlled(S_MOSCOW) }

P.pride_and_hesitation = script(`
	call shift_initiative { in_favor_of: RUSSIA }
	goto pride_and_hesitation_confirm
`)

P.pride_and_hesitation_confirm = new ConfirmEvent(
	[{ prompt: `This turn, Russia +1 VP if any French leaders leave ${format_area(S_MOSCOW)}` }],
	true,
	`exploit ${format_leader(L_NAPOLEON)}'s hubris`
)

// RU #16 Kutuzov Appointed
function areas_with_most_russian_sps() {
	let areas = [], count = 0
	map_for_each(G.sps, (area) => {
		const area_count = count_sps(RUSSIA, area)
		if (area_count === 0 || area_count < count)
			return
		if (area_count > count)
			set_clear(areas)
		set_add(areas, area)
		count = area_count
	})
	return areas
}

E.kutuzov_appointed = function() { return month() >= AUG }

P.kutuzov_appointed = script(`
	call place_kutuzov
	call receive_free_order { type: RALLY }
	if (is_russian_disorganization_and_confusion()) {
		call end_russian_disorganization_and_confusion
	}
`)

P.place_kutuzov = {
	inactive: "appoint Mikhail Kutuzov",
	prompt() {
		const areas = areas_with_most_russian_sps()
		prompt_card(`Place ${format_leader(L_KUTUZOV)}, 1 Infantry, and 1 Cossack at ${area_list_or(areas)}.`)
		areas.forEach(action_area)
	},
	area(area) {
		push_undo()
		move_leader(L_KUTUZOV, area)
		add_sp(A, area, FRESH_INFANTRY, 1)
		add_sp(A, area, FRESH_COSSACK, 1)

		log(`Placed at ${format_area(area)}`)
		logi(format_leader(L_KUTUZOV))
		logi(`1 ${sp_type_name(FRESH_INFANTRY)}`)
		logi(`1 ${sp_type_name(FRESH_COSSACK)}`)

		end()
	}
}

P.end_russian_disorganization_and_confusion = {
	_begin() { L.order = G.orders.findIndex(area => area === OUT_OF_PLAY) },
	inactive: "rally the troops",
	prompt() {
		V.prompt = `End of Russian Disorganization & Confusion: Add the removed Rally order to your pool.`
		button_confirm()
		action_order(L.order)
	},
	order(_) {
		push_undo()
		G.orders[L.order] = POOL
		log(`End of Russian Disorganization & Confusion.`)
		logi(`Returned Rally order.`)
		end()
	},
	confirm() { this.order() }
}

// RU #17 The Finland Corps
E.the_finland_corps = function() { return month() >= AUG }

const FINLAND_CORPS_SOURCES = [ S_RIGA, S_LIVONIA, S_PSKOV ].sort()

function finland_corps_areas() {
	let areas = FINLAND_CORPS_SOURCES.filter(is_russian_controlled)
	for (let area of FINLAND_CORPS_SOURCES) {
		for (let adj of get_all_adjacent(area)) {
			if (is_russian_controlled(area) && !set_has(areas, adj))
				set_add(areas, area)
		}
	}
	return areas
}

P.the_finland_corps = function() {
	goto("event_infantry_reinforcements", { count: 3, areas: finland_corps_areas() })
}

// RU #18 Treaty of Bucharest
const TREATY_OF_BUCHAREST_AREAS = [ S_UKRAINE, S_MOLDAVIA ].sort()

E.treaty_of_bucharest = function() { return month() >= AUG }

P.treaty_of_bucharest = script(`
	call place_chichagov
	goto event_infantry_reinforcements { count: 3, areas: TREATY_OF_BUCHAREST_AREAS }
`)

P.place_chichagov = {
	prompt() {
		prompt_card(`Place ${format_leader(L_CHICHAGOV)} at ${area_list_or(TREATY_OF_BUCHAREST_AREAS)}.`)
		TREATY_OF_BUCHAREST_AREAS.forEach(action_area)
	},
	area(area) {
		push_undo()
		move_leader(L_CHICHAGOV, area)
		log(`Placed at ${format_area(area)}`)
		logi(format_leader(L_CHICHAGOV))
		end()
	}
}

// RU #19 The Czar Leaves The Army
E.the_czar_leaves_the_army = function() { return leader_on_map(L_ALEXANDER) }

P.the_czar_leaves_the_army = script(`
	call leader_goes_home { leader: L_ALEXANDER }
	goto draw_card_to_hand
`)

// RU #24 New Posting
P.new_posting = {
	_begin() {
		L.leaders_not_relocated = ALL_RUSSIAN_LEADERS.filter(leader => leader_on_map(leader))
		if (L.leaders_not_relocated.length === 0) {
			end()
			return
		}
		L.selected_leader = -1
		log("Relocated")
	},
	inactive: "relocate generals",
	prompt() {
		if (L.selected_leader === -1) {
			prompt_card(`Select next leader to relocate. (${array_join_or(L.leaders_not_relocated.map(format_leader))})`)
			L.leaders_not_relocated.forEach(action_leader)
		} else if (L.selected_leader === L_ALEXANDER) {
			prompt_card(`Relocate ${format_leader(L_ALEXANDER)} to any area containing another Russian leader.`)
			areas_with_leaders(RUSSIA).filter(area => area !== leader_location(L_ALEXANDER)).forEach(action_area)
		} else if (leader_location(L.selected_leader) === leader_location(L_ALEXANDER) && leaders_at_area(RUSSIA, leader_location(L_ALEXANDER)).length <= 2) {
			V.prompt = `May not voluntarily leave ${format_leader(L_ALEXANDER)} alone at ${format_area(leader_location(L.selected_leader))}.`
		} else {
			prompt_card(`Relocate ${format_leader(L.selected_leader)} to any in-supply area with friendly SPs.`)
			gen_area_actions(area => has_friendly_sp(A, area) && is_area_in_supply(RUSSIA, area))
		}
		button_done()
	},
	leader(leader) {
		push_undo()
		L.selected_leader = leader
		logi(format_leader(leader))
	},
	area(area) {
		push_undo()
		move_leader(L.selected_leader, area)
		logii(format_area(area))
		if (L.leaders_not_relocated.length === 1) {
			end()
			return
		}
		set_delete(L.leaders_not_relocated, L.selected_leader)
		L.selected_leader = -1
	},
	done() {
		push_undo()
		end()
	}
}

// RU #42 Command Friction
function areas_with_multiple_enemy_leaders(player) {
	return areas_with_multiple_leaders(enemy(player))
}

P.command_friction = new ConfirmEvent(
	[{ prompt: "France designates an area before either side places orders. Russia must discard a card to place orders there." }],
	true,
	"bicker amongst themselves",
)

// NOTE: We set France's active event to Command Friction when resolving.
P.command_friction_resolve = script(`
	eval { set_active_event(C_COMMAND_FRICTION, FRANCE) }
	call command_friction_designate
	eval { reset_active_event(FRANCE) }
`)

P.command_friction_designate = new DesignateArea(
	"start a fight",
	`Russia must discard a card to place orders at A$.`,
	areas_with_multiple_enemy_leaders,
)

P.command_friction_discard_card = script(`
	eval { set_active_event(C_COMMAND_FRICTION) }
	call discard_card
	eval { reset_active_event() }
	return L.$
`)

// RU #43 Exhausted Horses
function areas_with_cavalry_sps(player) {
	let areas = []
	map_for_each(G.sps, (area) => {
		if (on_map(area) && has_cavalry_sp(player, area))
			set_add(areas, area)
	})
	return areas
}

P.exhausted_horses = script(`
	call exhausted_horses_confirm
	goto_active FRANCE exhausted_horses_resolve
`)

P.exhausted_horses_confirm = new ConfirmEvent(
	[ { prompt: "Confirm event play?" } ],
	false,
	"make the French suffer horrible losses among the horses",
	true
)

P.exhausted_horses_resolve = script(`
	eval { set_active_event(C_EXHAUSTED_HORSES, FRANCE) }
	call event_attrition_losses { losses: 2, areas: areas_with_cavalry_sps(FRANCE), types: [ FRESH_CAVALRY, EXHAUSTED_CAVALRY ] }
	call exhausted_horses_confirm_effect
	call event_done { card: C_EXHAUSTED_HORSES }
	eval { reset_active_event(FRANCE) }
`)

P.exhausted_horses_confirm_effect = new ConfirmEvent(
	[{ prompt: `French forces have a maximum move of 1 this turn, regardless of type/orders.`}],
	true,
	"suffer horrible losses among the horses"
)

// RU #45 Poor Logistics
P.poor_logistics = new ConfirmEvent(
	[{ prompt: "This turn, Russia may not use Place Depot orders. "}],
	true,
	"suffer from poor military organization"
)

// RU #46: Devastated Countryside
P.devastated_countryside = new ConfirmEvent(
	[{ prompt: "The effect of Devastation markers is doubled for both sides this turn. " }],
	true,
	"scorch the land"
)

// RU #48 Disorderly March
P.disorderly_march = script(`
	call shift_initiative { in_favor_of: RUSSIA }
	call disorderly_march_designate
	if (L.$) {
		call_active FRANCE disorderly_march_resolve { area: L.$ }
	}
`)

P.disorderly_march_designate = new DesignateArea(
	"exploit the French army's lack of discipline",
	`Designated A$.`,
	areas_with_enemy_orders,
	true,
	true
)

P.disorderly_march_resolve = script(`
	// L.area
	eval { set_active_event(C_DISORDERLY_MARCH, FRANCE) }
	call remove_all_orders { area: L.area }
	call disorderly_march_confirm_effect { area: L.area }
	call event_done { card: C_DISORDERLY_MARCH }
	eval { reset_active_event(FRANCE) }
`)

P.disorderly_march_confirm_effect = new ConfirmEvent(
	[{ prompt: `This turn, France must stop moving immediately after entering or exiting A$.` }],
	true,
	"suffer from poor march discipline",
)

// RU #52: Barclay de Tolly Resigns
P.barclay_de_tolly_resigns = script(`
	eval { L.pred = leader_on_map(L_KUTUZOV) }
	goto leader_goes_home { card: C_BARCLAY_DE_TOLLY_RESIGNS, leader: L_DE_TOLLY, pred: L.pred }
`)

// FR #1, FR #2 Hard Marching
P.hard_marching = script(`
	call shift_initiative { in_favor_of: FRANCE }
	call receive_free_order { type: FORCED_MARCH }
	goto hard_marching_confirm
`)

P.hard_marching_confirm = new ConfirmEvent(
	[
		{ prompt: `1 SP in each force using Forced March orders is exhausted.` },
		{ prompt: `This turn, all French forces using Forced March orders fight at X1 instead of X0,5.`, log_text: `All French forces using Forced March orders fight X1.`}
	],
	false, // Already updated in receive_free_order
	"demonstrate its military prowess"
)

// FR #3: War Weariness
const WAR_WEARINESS_AREAS = [ S_MOSCOW, S_TORZHOK, S_BEZHANITZY, S_OSTROV, S_VENDEN ].sort()

function eliminated_leaders(player) {
	let leaders = []
	for (let leader = first_leader(player); leader <= last_leader(player); ++leader) {
		if (leader_location(leader) === OUT_OF_PLAY)
			set_add(leaders, leader)
	}
	return leaders
}

P.war_weariness = function() {
	if (!L.has_shifted) {
		L.controlled_areas = WAR_WEARINESS_AREAS.filter(is_french_controlled)
		L.eliminated_leaders = eliminated_leaders(RUSSIA)
		L.has_shifted = true
		call("shift_vp", { in_favor_of: FRANCE, amount: L.controlled_areas.length + L.eliminated_leaders.length })
	} else {
		L.controlled_areas.forEach(area => logi(`+1 ${format_area(area)}`))
		L.eliminated_leaders.forEach(leader => logi(`+1 ${format_leader(leader)}`))
		end()
	}
}

// FR #4 Holy Mother Russia
P.holy_mother_russia_fr = new DesignateArea(
	"exploit the pressure on the Russian leadership",
	`France +1 VP for each Russian force leaving A$ using Forced March, March or Evade orders.`,
	all_key_cities,
	true
)

// FR #5 Polish Support
const POLISH_SUPPORT_AREAS = [ S_KOVNO, S_VILNA, S_VITEBSK ].sort()

E.polish_support = function() { return set_has(POLISH_SUPPORT_AREAS, leader_location(L_NAPOLEON)) }

P.polish_support = script(`
	call event_infantry_reinforcements { count: 2, areas: [ leader_location(L_NAPOLEON) ] }
	goto draw_card_to_hand
`)

// FR #8 Infighting & Intrigue
function areas_with_enemy_leaders(player) {
	return areas_with_leaders(enemy(player))
}

E.infighting_and_intrigue = function() { return has_any_leader(RUSSIA) }

P.infighting_and_intrigue = new DesignateArea(
	"try to make the Russians give battle",
	`Russian leaders in A$ may only execute Forced March or March orders if they move to a French-occupied area.`,
	areas_with_enemy_leaders,
	true
)

// FR #15 Peace Offer
const PEACE_OFFER_AREAS = [ S_KIEV, S_TVER, S_RIGA, S_OSTROV, S_BEZHANITZY ].sort()

E.peace_offer = function() { return is_french_controlled(S_MOSCOW) }

P.peace_offer = script(`
	call shift_vp { in_favor_of: FRANCE }
	call shift_initiative { in_favor_of: RUSSIA }
	goto peace_offer_adjust_vp
`)

P.peace_offer_adjust_vp = function() {
	if (!L.has_shifted) {
		L.has_shifted = true
		L.areas = PEACE_OFFER_AREAS.filter(is_french_controlled)
		call("shift_vp", { in_favor_of: FRANCE, amount: 2 * L.areas.length })
	} else {
		L.areas.forEach(area => logi(format_area(area)))
		end()
	}
}

// FR #17 Davout Takes Command
P.davout_takes_command = {
	inactive: "appoint Davout as commander",
	prompt() {
		prompt_card(`Place Davout and 1 Infantry SP at any French-occupied area.`)
		gen_area_actions(area => is_french_controlled(area))
	},
	area(area) {
		push_undo()
		move_leader(L_DAVOUT, area)
		add_sp(FRANCE, area, FRESH_INFANTRY, 1)
		log(`Placed at ${format_area(area)}`)
		logi(format_leader(L_DAVOUT))
		logi(`1 ${sp_type_name(FRESH_INFANTRY)}`)
		end()
	}
}

// FR #19 IX Corps Arrives
// FR #20 XI Corps Arrives
E.ix_corps_arrives = function() { return month() >= AUG }
P.ix_corps_arrives = function() { goto("event_corps_arrival", { count: 4 }) }

E.xi_corps_arrives = function() { return month() >= SEPT }
P.xi_corps_arrives = function() { goto("event_corps_arrival", { count: 5 }) }

P.event_corps_arrival = function() {
	goto("event_infantry_reinforcements", {
		count: L.count, areas: filter_areas(area => is_french_controlled(area) && (is_key_city(area) || is_off_map(area)))
	})
}

// FR #22: Poor Communications
P.poor_communications = new ConfirmEvent(
	[{ prompt: "Russia designates a French order to remove at the end of the Place Orders phase." }],
	true,
	"lose messages to the wind"
)

// NOTE: We set Russia's active event to Poor Communications.
P.poor_communications_resolve = script(`
	eval { set_active_event(C_POOR_COMMUNICATIONS, RUSSIA) }
	call poor_communications_designate
	if (L.$) {
		call poor_communications_remove { area: L.$ }
	}
	eval { reset_active_event(RUSSIA) }
`)

P.poor_communications_designate = new DesignateArea(
	"designate a placed French order to remove",
	`Designated a random French order from A$.`,
	areas_with_enemy_orders,
	false,
	true
)

P.poor_communications_remove = function() {
	clear_undo()
	const random_order = orders_at_area(FRANCE, L.area)[random(orders_at_area(FRANCE, L.area).length)]
	remove_order(random_order)
	log_only(FRANCE, format_i(`Removed`))
	log_only(FRANCE, format_ii(format_order(random_order)))
	end()
}

// FR #24: Jérôme Goes Home
P.jerome_goes_home = script(`
	goto leader_goes_home { leader: L_JEROME }
`)

// FR #39 Chaos in the Rear Areas
P.chaos_in_the_rear_areas = script(`
	goto event_attrition_losses { losses: 2, areas: areas_with_sps(FRANCE).filter(area => devastation(area) >= 1) }
`)

// FR #40 Vulnerable Supply Lines
function unoccupied_depots(player) {
	let depots = []
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (!has_friendly_sp(player, depot_area(depot)))
			set_add(depots, depot)
	}
	return depots
}

P.vulnerable_supply_lines = script(`
	if (count_depots_on_map(FRANCE) >= 4) {
		call discard_card
		goto remove_all_unoccupied_depots
	} else {
		goto vulnerable_supply_lines_no_effect
	}
`)

P.remove_all_unoccupied_depots = {
	_begin() {
		L.depots = unoccupied_depots(A)
		L.removed = []
	},
	prompt() {
		if (L.depots.length > 0) {
			V.prompt = `Remove all unoccupied depots from ${area_list_and(L.depots.map(d => depot_area(d)))}.`
			L.depots.forEach(action_depot)
			button_undo(L.removed.length > 0)
		} else {
			V.prompt = `No unoccupied depots on map to remove.`
			button_confirm()
		}
	},
	depot(depot) {
		push_undo()
		L.removed.push(depot_area(depot))
		remove_depot(depot)
		set_delete(L.depots, depot)
		if (L.depots.length === 0)
			end()
	},
	undo() { add_depot(A, L.removed.pop()) },
	confirm() {
		push_undo()
		end()
	}
}

P.vulnerable_supply_lines_no_effect = new ConfirmEvent(
	[{ prompt: "No effect." }],
	false,
	"face strained supply lines"
)

// FR #41 Freezing Weather
P.freezing_weather = new ConfirmEvent(
	[
		{ prompt: "France may not use Place Depot or Forage orders this turn." },
		{ prompt: "All French forces have a maximum move of 1 this turn, and fight as if under Forced March orders." }
	],
	true,
	"freeze in the Russian winter",
)

// FR #42 Extreme Weather
P.extreme_weather_fr = new ConfirmEvent(
	[
		{ prompt: "This turn, both sides have -2 orders.", log_text: "Both sides -2 orders." },
		{ prompt: "This, AND the next turn, neither side may place Forced March orders." },
		{ prompt: "1 SP in each force that uses March orders is exhausted." }
	],
	true,
	"get bogged down in the snow",
)

// FR #43 Logistics Collapse
P.logistics_collapse = new ConfirmEvent(
	[ { prompt: "For the rest of the game, France must discard a card to use a Place Depot order." }],
	true,
	"face complete logistical collapse",
)

// FR #44 Chaotic Food Distribution
P.chaotic_food_distribution = script(`
	call remove_depot
	if (L.$ > -1) {
		call rally_sp { area: L.$ }
	}
	goto draw_card_to_hand
`)

P.remove_depot = {
	prompt() {
		if (count_depots_on_map(A) === 0) {
			V.prompt = "No depots on map."
			button_confirm()
		} else {
			V.prompt = `Remove a depot from ${area_list_or(areas_with_depots(A))}.`
			all_depots_on_map(A).forEach(action_depot)
		}
	},
	depot(depot) {
		L.removed_from = depot_area(depot)
		push_undo()
		// log(`Removed depot from ${format_area(area)}.`)
		remove_depot(depot)
		end(L.removed_from)
	},
	_undo(new_L) {
		if (new_L.removed_from !== undefined)
			add_depot(A, new_L.removed_from)
		delete new_L.removed_from
	},
	confirm() {
		push_undo()
		end(-1)
	}
}

// FR #53 Lethargic Pursuit
function areas_with_enemy_sps(player) {
	return areas_with_sps(enemy(player))
}

P.lethargic_pursuit = new DesignateArea(
	"exploit Kutuzov's lethargy",
	`This turn, Russian forces starting at A$ may not move to French-occupied areas.`,
	areas_with_enemy_sps,
	true
)

// === ATTRITION ===
function init_attrition() {
	G.attrition = {
		areas: [],
		losses_remaining: -1,
		devastation: -1,
		num_sps_affected: 0,
		cancels_remaining: 0,
		has_assigned_cavalry_loss: false,
		// Logging caches
		previously_exhausted: [],
		previously_eliminated: [],
	}
}

function reset_attrition() {
	for (let key in G.attrition) {
		delete G.attrition[key]
	}
}

function attrition_areas() {
	return G.attrition.areas
}

function set_attrition_areas(areas) {
	if (typeof areas === "number")
		areas = [ areas ]
	G.attrition.areas = areas
}

function attrition_losses_remaining() {
	return G.attrition.losses_remaining
}

function set_attrition_losses_remaining(amount = 1) {
	G.attrition.losses_remaining = amount
}

function attrition_devastation_increase() {
	return G.attrition.devastation
}

function has_assigned_cavalry_loss() {
	return G.attrition.has_assigned_cavalry_loss
}

function attrition_num_sps_affected() {
	return G.attrition.num_sps_affected
}

function must_assign_cavalry_attrition_loss(player, areas) {
	return attrition_num_sps_affected() % 3 === 2
	&& !has_assigned_cavalry_loss()
	&& areas.some(area => has_cavalry_sp(player, area) || has_cossack_sp(player, area))
}

function could_assign_attrition_loss(player, areas, types) {
	if (typeof areas === "number") areas = [ areas ]
	return could_attrition_exhaust(player, areas, types) || could_attrition_eliminate(player, areas, types)
}

function could_attrition_exhaust(player, areas, types = FRESH_SP_TYPES) {
	if (L.count > 0)
		return false
	if (must_assign_cavalry_attrition_loss(player, areas)) {
		return areas.some(area => has_sp_of_type(player, FRESH_CAVALRY, area)
		|| has_sp_of_type(player, FRESH_COSSACK, area))
	}
	return areas.some(area => types.some(type => is_fresh_sp_type(type) && has_sp_of_type(player, type, area)))
}

function could_attrition_eliminate(player, areas, types = EXHAUSTED_SP_TYPES) {
	const is_cavalry_loss = must_assign_cavalry_attrition_loss(player, areas)
	if (is_cavalry_loss)
		types = types.filter(type => is_cavalry(type) || is_cossack(type))
	const num_exhausted_sps = count_sps_of_types(player, types, areas)

	if (is_cavalry_loss)
		return L.count + num_exhausted_sps >= 2

	// A lone, single exhausted SP
	if (num_exhausted_sps === 1 && !could_attrition_exhaust(player, areas, types))
		return true

	// Losses remaining to next mandatory Cavalry attrition loss.
	switch(3 - (attrition_num_sps_affected() % 3)) {
	case 3:
		return num_exhausted_sps >= 2
	case 2:
		if (num_exhausted_sps < 2)
			return false
		for (let area of areas) {
			if (has_sp_of_type(player, EXHAUSTED_CAVALRY, area) || has_sp_of_type(player, EXHAUSTED_COSSACK, area))
				return true
			if (!has_cavalry_sp(player, area) && !has_cossack_sp(player, area))
				return true
		}
		return false
	case 1:
		return L.count === 1 && num_exhausted_sps >= 1
	}
}

function attrition_exhaust_entry(entry) {
	exhaust_sp_entry(entry)
	--G.attrition.losses_remaining
	map_increment(G.attrition.previously_exhausted, sp_type(entry))
}

function attrition_eliminate_entry(entry) {
	eliminate_sp_entry(entry)
	if (++L.count === 2 || count_sps_of_types(A, L.types.filter(is_exhausted_sp_type), L.areas) === 0) {
		L.count = 0
		--G.attrition.losses_remaining
	}
	map_increment(G.attrition.previously_eliminated, sp_type(entry))
}

P.assign_attrition_losses = {
	_begin() {
		// L.areas, L.types?
		if (typeof L.areas === "number")
			L.areas = [ L.areas ]

		L.types = L.types ?? ALL_SP_TYPES
		if (typeof L.types === "number")
			L.types = [ L.types ]

		// Number of SPs affected by the CURRENT attrition loss.
		L.count = 0

		// Local undo stack.
		L.undo = []
	},
	inactive: "assign attrition losses",
	prompt() {
		if (could_assign_attrition_loss(A, L.areas, L.types)) {
			V.prompt = `Assign attrition losses: ${attrition_losses_remaining()} remaining.`

			if (must_assign_cavalry_attrition_loss(A, L.areas))
				V.prompt += ` Must assign an attrition loss to a Cavalry or Cossack SP.`

			if (could_attrition_exhaust(A, L.areas, L.types))
				attrition_exhaust_actions(A, L.areas, L.types.filter(is_fresh_sp_type))

			if (could_attrition_eliminate(A, L.areas, L.types))
				attrition_eliminate_actions(A, L.areas, L.types.filter(is_exhausted_sp_type))
		} else {
			V.prompt = `Assign attrition losses: All done.`
			button_confirm()
		}
	},
	sp(entry) {
		const type = sp_type(entry)
		const area = sp_area(entry)

		// The only time this state is used in a multi-active situation is with FR #39 Chaos in the Rear Areas.
		// TODO: Better undo.
		const undo = { attrition: object_copy(G.attrition), sps: object_copy(G.sps) }

		if (is_fresh_sp_type(type)) {
			attrition_exhaust_entry(entry)
		} else {
			attrition_eliminate_entry(entry)
			if (!has_friendly_sp(A, area) && has_friendly_leader(A, area)) {
				undo.leaders = object_copy(G.leaders)
				goto("eliminate_leader", { area })
			}
		}

		L.undo.push(undo)
		push_undo()
		if (!has_friendly_sp(A, area) && has_friendly_leader(A, area))
			return

		if (++G.attrition.num_sps_affected % 3 === 0)
			G.attrition.has_assigned_cavalry_loss = false
		else if (is_cavalry(type) || is_cossack(type))
			G.attrition.has_assigned_cavalry_loss = true

		if (attrition_losses_remaining() === 0 || !has_friendly_sp(A, area))
			end()
	},
	_undo(state) {
		const undo = state.undo.pop()
		if (undo.attrition) G.attrition = undo.attrition
		if (undo.sps) G.sps = undo.sps
		if (undo.leaders) G.leaders = undo.leaders
	}
}

// === SUPPLY, LINES OF COMMUNICATIONS, AND PATHFINDING ===
const MAX_SUPPLY_DISTANCE = 5
const MAX_LINES_OF_COMMS_DISTANCE = 4

function update_supply(player) {
	if (player === undefined)
		G.supply = [update_supply_status(RUSSIA), update_supply_status(FRANCE)]
	else
		G.supply[player] = update_supply_status(player)
}

// TODO: Refactor into flat bitpacked array (since we need only 4 bits to store player + status)
function supply_status(player, area) {
	const status = G.supply[player][area]
	return (player === FRANCE && is_event_active(C_OVERSTRETCHED_LOGISTICS)) ? status + 1 : status
}

function update_supply_status(player) {
	const SOURCES = supply_sources_and_depots(player)
	let distance = new Array(NUM_AREAS).fill(999)

	for (let source of SOURCES) {
		distance[source] = 0
	}

	for (let source of SOURCES) {
		let queue = [ source ]

		while (queue.length > 0) {
			const current = queue.shift()

			if (distance[current] > MAX_SUPPLY_DISTANCE || has_enemy_sp(player, current)) {
				continue
			}

			// The ROAD (1) and TRACK (2) constants map to their effective distance.
			for (let ctype = ROAD; ctype <= TRACK; ++ctype) {
				for (let area of adjacent_of_type(current, ctype)) {
					if (distance[area] > distance[current] + ctype) {
						distance[area] = distance[current] + ctype
						queue.push(area)
					}
				}
			}
		}
	}

	return distance
}

function is_area_in_supply(player, area) {
	return supply_status(player, area) <= MAX_SUPPLY_DISTANCE
}

/* MISC MAP TRAVERSALS */
function distance_to_closest_sp(player, type, area) {
	if (has_sp_of_type(player, type, area)) return 0

	let queue = []
	let distance = []
	map_set(distance, area, 0)

	while (queue.length > 0) {
		const current = queue.shift()

		for (let adj of get_all_adjacent(current)) {
			if (has_sp_of_type(player, type, adj))
				return map_get(distance, current) + 1
			if (!map_has(distance, current))
				map_set(distance, adj, map_get(distance, current) + 1)
		}
	}

	return 999
}

function occupied_areas_adjacent_to(player, areas) {
	let occupied = []
	for (const area of areas) {
		for (let adj of get_all_adjacent(area)) {
			if (!set_has(occupied, adj) && has_friendly_sp(player, adj))
				set_add(occupied, adj)
		}
	}
	return occupied
}

// === PROMPT/LOG HELPERS ===
function prompt_card(text, card = G.event[A]) {
	V.prompt = format_card(card, NONE) + ": " + text
}

function prompt_leader(leader, text) {
	V.prompt = format_leader(leader) + ": " + text
}

function array_join(array, final_separator) {
	switch(array.length) {
	case 1: return String(array[0])
	case 2: return array.join(" " + final_separator + " ")
	default:
		var s = ""
		for (let i = 0; i < array.length - 1; ++i)
			s += String(array[i]) + ", "
		return s + final_separator + " " + String(array[array.length - 1])
	}
}

function array_join_or(array) {
	return array_join(array, "or")
}

function array_join_and(array) {
	return array_join(array, "and")
}

function area_list_or(area_list) {
	return array_join_or(area_list.map(format_area))
}

function area_list_and(area_list) {
	return array_join_and(area_list.map(format_area))
}

function possessive(player) {
	return player === RUSSIA ? "Russian" : "French"
}

function abbreviation(player) {
	return player === RUSSIA ? "ru" : player === FRANCE ? "fr" : "na"
}

function short_abbreviation(player) {
	return player === RUSSIA ? "R" : player === FRANCE ? "F" : "N"
}

function format_card(card, highlight = card_owner(card)) {
	return "C" + short_abbreviation(card_owner(card)) + card
}

function format_leader(leader) {
	return "L" + leader
}

function format_order_type(type, player = A) {
	return "O" + short_abbreviation(player) + type
}

function format_order(order) {
	return format_order_type(order_type(order), order_owner(order))
}

function format_area(area) {
	return "S" + area
}

function format_i(text) {
	return ">" + text
}

function format_ii(text) {
	return "^" + text
}

function log_h1(text, s = season()) {
	log()
	log(`!${s === SUMMER ? "S" : (s === WINTER) ? "W" : "N" }${text}`)
	log()
}

function log_h2(text) {
	log()
	log(`@${text}`)
	log()
}

function log_h3(text) {
	log()
	log(`#${text}`)
	log()
}

function log_h4(text, who = NONE) {
	log()
	log(`$${abbreviation(who)}${text}`)
}

function log_h5(text) {
	log("%" + text)
}

function logi(text) {
	log(`${format_i(text)}`)
}

function logii(text) {
	log(`${format_ii(text)}`)
}

function log_italic(text) {
	log("&" + text)
}

function log_card(card = active_event(), who = card_owner(card)) {
	log(format_card(card, who))
}

function card_box_begin(card = active_event()) {
	log()
	log("{" + abbreviation(card_owner(card)) + format_card(card, NONE))
}

function card_box_end() {
	log("}")
}

function log_battle_roll(roll, who) {
	log(`${ROLES[who]} rolled battle_${abbreviation(who)}${roll}.`)
}

function log_only(who, text) {
	log("H" + short_abbreviation(who) + text)
}

function log_exclusive(who, text) {
	log("E" + short_abbreviation(who) + text)
}

function log_masked(who, text1, text2) {
	log_only(who, text1)
	log_exclusive(who, text2)
}

// === MISCELLANEOUS UTILITIES ===

function array_count(array, callback) {
	let count = 0
	for (let item of array) {
		if (callback(item)) { ++count }
	}
	return count
}

function map_increment(map, key, fallback = 1) {
	if (!map_has(map, key))
		map_set(map, key, fallback)
	else
		map_set(map, key, map_get(map, key) + 1)
}

function map_keys(map) {
	let keys = []
	for (let i = 0; i < map.length; i += 2)
		keys.push(map[i])
	return keys
}

function assert(condition, msg) {
	if (globalThis.RTT_FUZZER && !condition)
		throw new Error(msg)
}

function roll_d6() {
	return random(6) + 1
}

/*
"use strict"
const ROLES = []
const SCENARIOS = []
function on_setup(scenario, options) {}
function on_static_view() {}
function on_view() {}
function on_query(q) {}
function on_assert() {}
*/

// === FRAMEWORK: NOT STANDARD! ===

function log(s) {
	if (s === undefined) {
		if (G.log.length > 0 && G.log[G.log.length - 1] !== "")
			G.log.push("")
	} else {
		G.log.push(s)
	}
}

function active(new_A) {
	A = L.A = new_A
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
	G.result = ROLES[result] ?? result
	A = -1
	G.L = L = { A, message }
	log()
	log(message)
}

function fork() {
	G.L.F = true
	G.L = Array.from({length: ROLES.length}, (_, ix) => {
		let new_L = object_copy(G.L)
		new_L.A = ix
		P[L.P]?._fork?.(new_L, ix)
		return new_L
	})
	G.undo = [[], []]
	if (R !== null) {
		L = G.L[R]
		A = L.A
	}
}

// Attempts a join operation, and returns a boolean on whether it was done.
function try_join() {
	G.L[R].A = -1
	L = G.L[R]

	if (G.L.some(l => l.A !== -1))
		return false

	return join()
}

function join() {
	if (Array.isArray(G.L) && G.L.every(local => local.A === -1 && local.F)) {
		G.L = L = { A: (A = null), P: G.L[0].P, L: G.L[0].L }
		G.undo.length = 0
		return true
	}
	return false
}

function call_active(new_A, name, env) {
	if (Array.isArray(G.L)) {
		G.L[R] = L = { ...env, A: (A = R), P: name, I: 0, L: G.L[R] }
		P[name]?._begin?.()
	} else {
		G.L = L = { ...env, A: (A = new_A), P: name, I: 0, L: L }
		P[name]?._begin?.()
		if (Array.isArray(new_A))
			fork()
	}
}

function goto_active(new_A, name, env) {
	if (Array.isArray(G.L) && L.F) {
		if (!try_join())
			return
	}
	P[L.P]?._end?.()
	if (Array.isArray(G.L)) {
		G.L[R] = L = { ...env, A: (A = R), P: name, I: 0, L: G.L[R].L }
		P[name]?._begin?.()
	} else {
		G.L = L = { ...env, A: (A = new_A), P: name, I: 0, L: L.L }
		P[name]?._begin?.()
		if (Array.isArray(new_A))
			fork()
	}
}

function end(result) {
	if (Array.isArray(G.L) && L.F) {
		if (!try_join())
			return
	}
	P[L.P]?._end?.()
	if (Array.isArray(G.L)) {
		G.L[R] = L = L.L
	} else {
		G.L = L = L.L
	}
	if (result !== undefined)
		L.$ = result
	A = L.A
	P[L.P]?._resume?.()
}

function call_or_goto_active(new_A, pred, name, env) {
	if (pred)
		call_active(new_A, name, env)
	else
		goto_active(new_A, name, env)
}

function call(name, env) {
	call_active(A, name, env)
}

function goto(name, env) {
	goto_active(A, name, env)
}

function call_or_goto(pred, name, env) {
	call_or_goto_active(A, pred, name, env)
}

function advance_local_state(player) {
	if (player === undefined) player = A
	const states = P[L.P].states
	const keys = Object.keys(states)
	const current = keys.indexOf(L.state)

	try {
		for (let i = current + 1; i < keys.length; ++i) {
			const state = keys[i]
			if (!states[state].eligible || states[state].eligible(player)) {
				P[L.P]?.states?.[L.state]?.on_end?.()
				G.L[player].state = L.state = state
				P[L.P]?.states?.[state]?.on_begin?.()
				return
			}
		}
	} catch(x) {
		console.error(x)
	}
}

exports.roles ??= ROLES

exports.scenarios ??= (typeof SCENARIOS !== "undefined") ? SCENARIOS : [ "Standard" ]

exports.setup = function (seed, scenario, options) {
	G = {
		active: null,
		seed,
		log: [],
		undo: [],
	}
	R = null
	V = null

	on_setup(scenario, options)
	_run()
	_save()

	return G
}

exports.static_view = function (state, role) {
	var SV = null
	if (typeof on_static_view === "function") {
		G = state
		R = role
		V = null
		_load()
		SV = on_static_view()
		_save()
	}
	return SV
}

exports.view = function (state, role) {
	G = state
	R = role
	V = {
		log: G.log,
		prompt: null,
	}

	if ((Array.isArray(G.active) && G.active.includes(R)) || G.active === R) {
		_load()
		on_view()

		V.actions = {}

		try {
			if (P[L.P])
				P[L.P].prompt()
			else
				V.prompt = "TODO: " + L.P
		} catch (x) {
			V.prompt = x.toString()
			console.error(x)
		}

		if (V.actions.undo === undefined) {
			if (Array.isArray(G.L))
				button("undo", G.undo[R]?.length > 0)
			else
				button("undo", G.undo?.length > 0)
		}

		_save()
	} else {
		_load()
		on_view()
		_save()

		if (G.active === "None") {
			V.prompt = L.message
		} else {
			var inactive = L ? P[L.P]?.inactive : undefined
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
	R = role
	V = null

	var old_active = G.active

	_load()

	var this_state = P[L.P]
	if (this_state && typeof this_state[action] === "function") {
		this_state[action](argument)
		_run()
	} else if (action === "undo" && G.undo.length > 0) {
		pop_undo()
	} else {
		throw new Error("Invalid action: " + action)
	}

	_save()

	if (object_diff(old_active, G.active))
		clear_undo()

	return G
}

exports.finish = function (state, result, message) {
	G = state
	R = null
	V = null

	_load()
	finish(result, message)
	_save()

	return G
}

exports.query = function (state, role, q) {
	G = state
	R = role
	V = null

	_load()
	var result = on_query(q)
	_save()

	return result
}

exports.assert = function (state) {
	if (typeof on_assert === "function") {
		G = state
		R = null
		V = null
		_load()
		on_assert()
		_save()
	}
}

function _load() {
	R = ROLES.indexOf(R)
	if (Array.isArray(G.L)) {
		L = G.L[R]
		if (G.undo?.length === 0)
			G.undo = [[], []]
	} else {
		L = G.L
	}
	A = L?.A ?? -1
}

function _save() {
	if (Array.isArray(G.L))
		G.active = G.L.filter(local => local.A > -1).map(local => ROLES[local.A])
	else
		G.active = ROLES[A] ?? "None"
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
			else if (s[p] === "/" && s[p+1] === "/") lex_comment()
			else if (s[p] === "-" && s[p+1] === "-") lex_comment()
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

		case "set_active":
			if (line.length !== 2)
				throw new Error("invalid active - " + line.join(" "))
			emit("A = L.A = " + line[1])
			break

		case "call_active":
			if (line.length === 4)
				emit("call_active(" + line[1] + ", " + quote(line[2]) + ", " + line[3] + ")")
			else if (line.length === 3)
				emit("call_active(" + line[1] + ", " + quote(line[2]) + ")")
			else
				throw new Error("invalid call_active - " + line.join(" "))
			break

		case "call":
			if (line.length === 3)
				emit("call(" + quote(line[1]) + ", " + line[2] + ")")
			else if (line.length === 2)
				emit("call(" + quote(line[1]) + ")")
			else
				throw new Error("invalid call - " + line.join(" "))
			break

		case "goto_active":
			if (line.length === 4)
				emit("goto_active(" + line[1] + ", " + quote(line[2]) + ", " + line[3] + ")")
			else if (line.length === 3)
				emit("goto_active(" + line[1] + ", " + quote(line[2]) + ")")
			else
				throw new Error("invalid goto_active - " + line.join(" "))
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

		case "while_call":
			// while_call proc iter_E { block }
			if (line.length !== 4)
				throw new Error("invalid while_call - " + line.join(" "))
			emit("var outer_E = L.E; L.E = " + line[2] + "; L.E.E = outer_E")
			ix1 = emit("call(" + quote(line[1]) + ")")
			ix2 = emit_jz("L.$")
			block(line[3])
			emit_jump(ix1)
			label(ix2)
			emit("L.E = L.E.E")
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

;(function _compile() {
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
	if (Array.isArray(G.L)) {
		if (G.undo?.[R])
			G.undo[R].length = 0
	} else {
		if (G.undo)
			G.undo.length = 0
	}
}

function push_undo() {
	let copy = {}, k, v
	if (Array.isArray(G.L)) {
		if (G.undo[A]) {
			for (k in L) {
				v = L[k]
				if (k === "L")
					continue
				else if (typeof v === "object" && v !== null)
					v = object_copy(v)
				copy[k] = v
			}
		}
		G.undo[A].push(copy)
	} else {
		if (G.undo) {
			for (k in G) {
				v = G[k]
				if (k === "undo")
					continue
				else if (k === "log")
					v = v.length
				else if (typeof v === "object" && v !== null)
					v = object_copy(v)
				copy[k] = v
			}
			G.undo.push(copy)
		}
	}
}

function pop_undo() {
	if (Array.isArray(G.L)) {
		if (G.undo[R]) {
			var save_L = G.L[R].L
			G.L[R] = G.undo[R].pop()
			P[G.L[R].P]?._undo?.(G.L[R])
			G.L[R].L = save_L
			L = G.L[R]
			A = L.A
		}
	} else {
		if (G.undo) {
			var save_log = G.log
			var save_undo = G.undo
			G = save_undo.pop()
			save_log.length = G.log
			G.log = save_log
			G.undo = save_undo
		}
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

// Fast deep object comparison for objects without cycles
function object_diff(a, b) {
	var i, key
	var a_length
	if (a === b)
		return false
	if (a !== null && b !== null && typeof a === "object" && typeof b === "object") {
		if (Array.isArray(a)) {
			if (!Array.isArray(b))
				return true
			a_length = a.length
			if (b.length !== a_length)
				return true
			for (i = 0; i < a_length; ++i)
				if (object_diff(a[i], b[i]))
					return true
			return false
		}
		for (key in a)
			if (object_diff(a[key], b[key]))
				return true
		for (key in b)
			if (!(key in a))
				return true
		return false
	}
	return true
}

// Array remove and insert (faster than splice)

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
		array[i] = array[i-2]
		array[i+1] = array[i-1]
	}
	array[index] = key
	array[index+1] = value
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
		set[b+1] = item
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
		var x = map[m<<1]
		if (key < x)
			b = m - 1
		else if (key > x)
			a = m + 1
		else
			return true
	}
	return false
}

function map_get(map, key, missing = null) {
	var a = 0
	var b = (map.length >> 1) - 1
	while (a <= b) {
		var m = (a + b) >> 1
		var x = map[m<<1]
		if (key < x)
			b = m - 1
		else if (key > x)
			a = m + 1
		else
			return map[(m<<1)+1]
	}
	return missing
}

function map_set(map, key, value) {
	var a = 0
	var b = (map.length >> 1) - 1
	while (a <= b) {
		var m = (a + b) >> 1
		var x = map[m<<1]
		if (key < x)
			b = m - 1
		else if (key > x)
			a = m + 1
		else {
			map[(m<<1)+1] = value
			return
		}
	}
	array_insert_pair(map, a<<1, key, value)
}

function map_delete(map, key) {
	var a = 0
	var b = (map.length >> 1) - 1
	while (a <= b) {
		var m = (a + b) >> 1
		var x = map[m<<1]
		if (key < x)
			b = m - 1
		else if (key > x)
			a = m + 1
		else {
			array_delete_pair(map, m<<1)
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
		f(map[i], map[i+1])
}

// same as Object.groupBy
function object_group_by(items, callback) {
	var item, key
	var groups = {}
	if (typeof callback === "function") {
		for (item of items) {
			key = callback(item)
			if (key in groups)
				groups[key].push(item)
			else
				groups[key] = [ item ]
		}
	} else {
		for (item of items) {
			key = item[callback]
			if (key in groups)
				groups[key].push(item)
			else
				groups[key] = [ item ]
		}
	}
	return groups
}

// like Object.groupBy but for plain array maps
function map_group_by(items, callback) {
	var item, key, arr
	var groups = []
	if (typeof callback === "function") {
		for (item of items) {
			key = callback(item)
			arr = map_get(groups, key)
			if (arr)
				arr.push(item)
			else
				map_set(groups, key, [ item ])
		}
	} else {
		for (item of items) {
			key = item[callback]
			arr = map_get(groups, key)
			if (arr)
				arr.push(item)
			else
				map_set(groups, key, [ item ])
		}
	}
	return groups
}