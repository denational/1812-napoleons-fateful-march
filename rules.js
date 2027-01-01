"use strict"

const RUSSIA = 0
const FRANCE = 1
const ROLES = [ "Russia", "France" ]

var G, L, A, R, V, P = {}

// C: Can play event checks.
// X: Can execute event checks (for events already played).
// E: Apply the effect of an event within a function (mostly used in battle strength calculation).
var C = {}, X = {}, E = {}

// JSON size optimization.
const TRUE = 1
const FALSE = 0

// === CONSTANTS ===
const NONE = -1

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
// Used in P.execute_place_depot_orders.
// eslint-disable-next-line no-unused-vars
const C_POOR_LOGISTICS = 45
const C_DEVASTATED_COUNTRYSIDE = 46
const C_TREACHEROUS_ALLIES = 47
const C_DISORDERLY_MARCH = 48
const C_COSSACK_PATROLS = 49
const C_CRUMBLING_COHESION = 50
const C_UNRELIABLE_GERMANS = 51
// const C_BARCLAY_DE_TOLLY_RESIGNS = 52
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
// Used in P.play_battle_events.
// eslint-disable-next-line no-unused-vars
const C_CONFUSING_ORDERS = 75
const C_POOR_COMMUNICATIONS = 76
const C_POOR_COORDINATION_FR = 77
// const C_JEROME_GOES_HOME = 78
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
// const C_CHAOS_IN_THE_REAR_AREAS = 93
// const C_VULNERABLE_SUPPLY_LINES = 94
const C_FREEZING_WEATHER = 95
const C_EXTREME_WEATHER_FR = 96
const C_LOGISTICS_COLLAPSE = 97
// const C_CHAOTIC_FOOD_DISTRIBUTION = 98
const C_MUCH_NEEDED_VICTUALS = 99
const C_ENERGETIC_LEADERSHIP = 100
const C_INFERIOR_MUSKETRY = 101
const C_NAPOLEON_RETURNS_TO_PARIS = 102
const C_TOUGH_REARGUARD = 103
const C_COURAGE_OF_DESPERATION = 104
const C_THE_OLD_GUARD = 105
// const C_NEYS_ESCAPE = 106
const C_LETHARGIC_PURSUIT = 107

const FIRST_RUSSIAN_CARD = 0
const LAST_RUSSIAN_CARD = 54

/* TIME & SEASONS */
const SUMMER = 0
const WINTER = 1
const BOTH = 2

const SEASON_NAMES = [ "Summer", "Winter" ]

const JUNE = 0
const JULY = 1
const AUG = 2
const SEPT = 3
const OCT = 4
const NOV = 5
const MONTH_NAMES = [ "June", "July", "August", "September", "October", "November" ]

const JUNE_5 = 0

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

const SUPPLY_SOURCES = new_array_fill(ROLES.length, player => {
	return data.areas.filter(area => area.supply === player).map(a => data.areas.indexOf(a))
})
const OFF_MAP_AREAS = array_sort(filter_areas(area => is_off_map(area)))
const FRENCH_OFF_MAP_AREAS = array_sort(OFF_MAP_AREAS.filter(area => data.areas?.[area]?.nation === FRANCE))

const KEY_CITIES = array_sort(filter_areas(area => is_key_city(area)))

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

const NUM_LEADERS = 14

const ALL_LEADERS = new_array_iota(0, NUM_LEADERS - 1)
const ALL_RUSSIAN_LEADERS = new_array_iota(FIRST_RUSSIAN_LEADER, LAST_RUSSIAN_LEADER)
const ALL_FRENCH_LEADERS = new_array_iota(FIRST_FRENCH_LEADER, LAST_FRENCH_LEADER)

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

const ORDER_TYPE_NAMES = ["Forced March", "Cavalry Patrols", "March", "Evade", "Defend", "Rally", "Cossack Raid", "Place Depot", "Forage", "Dummy"]

const ORDER_STATE_NAMES = Object.freeze({
	[FORCED_MARCH]: "forced_march",
	[CAVALRY_PATROLS]: "cavalry_patrols",
	[MARCH]: "march",
	[EVADE]: "evade",
	[DEFEND]: "defend",
	[RALLY]: "rally",
	[COSSACK_RAID]: "cossack_raid",
	[PLACE_DEPOT]: "place_depot",
	[FORAGE]: "forage",
	[DUMMY_ORDER]: "dummy_order"
})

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
const ALLIED_SP_TYPES = ALL_SP_TYPES.filter(type => type >= FRESH_PRUSSIAN_INFANTRY)
const EXHAUSTED_INFANTRY_SP_TYPES = EXHAUSTED_SP_TYPES.filter(is_infantry)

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
	{ min: 34, max: 1000, hits: 8 }, // No max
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

// === FUNCTIONS ===
function for_each_player(f) {
	for (let player = RUSSIA; player <= FRANCE; ++player)
		f(player)
}

function for_each_area(f) {
	for (let area = FIRST_AREA; area <= LAST_AREA; ++area)
		f(area)
}

function for_each_leader(player, f) {
	for (let leader = first_leader(player); leader <= last_leader(player); ++leader)
		f(leader)
}

function for_each_order(player, f, area) {
	for (let order = first_order(player); order <= last_order(player); ++order) {
		if (area === undefined || order_location(order) === area)
			f(order)
	}
}

/* CARDS */
function card_owner(card) {
	return card >= FIRST_RUSSIAN_CARD && card <= LAST_RUSSIAN_CARD ? RUSSIA : FRANCE
}

function card_season(card) {
	return data.cards[card].season
}

function is_must_play(card) {
	return data.cards[card].must_play === TRUE
}

function card_ops(card) {
	return data.cards[card].ops
}

function must_remove(card) {
	return data.cards[card].remove === TRUE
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

function add_to_hand(card) {
	set_add(hand(card_owner(card)), card)
}

function remove_card_from_hand(card) {
	set_delete(hand(card_owner(card)), card)
}

function draw_card(player) {
	let drawn = deck(player).pop()
	add_to_hand(drawn)
	log_masked(player, `Drew ${format_card(drawn)}.`, `${ROLES[player]} drew a card.`)
	return drawn
}

function discard_card(card) {
	remove_card_from_hand(card)
	set_add(discard_pile(card_owner(card)), card)
}

function return_from_discard(card) {
	set_delete(discard_pile(card_owner(card)), card)
	add_to_hand(card)
}

function remove_card(card) {
	remove_card_from_hand(card)
	set_add(removed_cards(card_owner(card)), card)
}

function discard_or_remove_card(card) {
	must_remove(card) ? remove_card(card) : discard_card(card)
}

function return_dummy(player) {
	add_to_hand(dummy(player))
	if (set_has(discard_pile(player), dummy(player)))
		set_delete(discard_pile(player), dummy(player))
}

function reshuffle_deck(player) {
	G.deck[player].push(...discard_pile(player))
	discard_pile(player).length = 0
	shuffle(deck(player))
	log(`${possessive(player)} deck reshuffled.`)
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
	return data.areas[area].fortress === TRUE
}

function is_depot_town(area) {
	return data.areas[area].depot === TRUE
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

// Used in P.do_movement
// eslint-disable-next-line no-unused-vars
function is_vp_area(area) {
	return area_vp(area) > 0
}

function is_river_crossing(a, b) {
	return data.areas[a]?.bridge?.includes(b) ?? false
}

function get_track_adjacent(area) {
	return data.areas[area].track ?? []
}

function get_road_adjacent(area) {
	return data.areas[area].road ?? []
}

function adjacent_of_type(area, type) {
	switch (type) {
	case ROAD: return get_road_adjacent(area)
	case TRACK: return get_track_adjacent(area)
	default: return get_all_adjacent(area)
	}
}

function get_all_adjacent(area) {
	return [ ...(get_track_adjacent(area) ?? []), ...(get_road_adjacent(area) ?? []) ]
}

function can_enter(player, area) {
	return data.areas[area].nation === undefined || data.areas[area].nation === player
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
	return is_friendly_controlled(opponent(player), area)
}

function on_map(area) {
	return area !== POOL && area !== OUT_OF_PLAY && area !== FRENCH_CASUALTIES
}

function supply_sources(player) {
	return SUPPLY_SOURCES[player].slice()
}

function is_friendly_supply_source(player, area) {
	return set_has(SUPPLY_SOURCES[player], area)
}

function filter_areas(callback) {
	let areas = []
	for_each_area((area) => {
		if (callback(area))
			set_add(areas, area)
	})
	return areas
}

function default_from(area) {
	return has_battle(area) ? area : POOL
}

/* LEADERS */
function leader_faction(leader) {
	return leader >= FIRST_RUSSIAN_LEADER && leader <= LAST_RUSSIAN_LEADER ? RUSSIA : FRANCE
}

function all_leaders(player) {
	return player === RUSSIA ? ALL_RUSSIAN_LEADERS : ALL_FRENCH_LEADERS
}

// G.seniority tracks who commands who when two leaders have the same seniority.
function leader_seniority(leader) {
	return data.leaders[leader].seniority
}

function leader_vp(leader) {
	return data.leaders[leader].vp
}

function leader_entry(leader) {
	return G.leaders[leader]
}

function leader_location(leader) {
	return decode_leader_area(leader_entry(leader))
}

function is_leader_moving(leader) {
	return decode_leader_moving(leader_entry(leader))
}

function has_leader_moved(leader) {
	return decode_leader_moved(leader_entry(leader))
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

function is_seniormost_leader_on_connection(leader, area) {
	const player = leader_faction(leader)
	const leaders = leaders_at_area(player, area).filter(l => l !== leader)
	const from = decode_leader_from(G.leaders[leader])
	for (let other of leaders) {
		if (decode_leader_from(G.leaders[other]) === from
			&& G.seniority[player].indexOf(other) < G.seniority[player].indexOf(leader))
			return false
	}
	return true
}

function areas_with_leaders(player) {
	let areas = []
	for_each_leader(player, (leader) => {
		if (leader_on_map(leader))
			set_add(areas, leader_location(leader))
	})
	return areas
}

function areas_with_multiple_leaders(player) {
	let areas = [], seen = []
	for_each_leader(player, (leader) => {
		const area = leader_location(leader)
		if (!on_map(area))
			return
		if (set_has(seen, area))
			set_add(areas, area)
		else
			set_add(seen, area)
	})
	return areas
}

function has_friendly_leader(player, area) {
	return friendly_leaders(player).some(leader => leader_location(leader) === area)
}

function has_enemy_leader(player, area) {
	return has_friendly_leader(opponent(player), area)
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

function move_leader(leader, area, from = decode_leader_from(leader)) {
	const e = leader_entry(leader)
	G.leaders[leader] = pack_leader_entry(leader, decode_leader_moved(e), decode_leader_moving(e), area, decode_leader_strength(e), from)
}

function eliminate_leader(leader) {
	move_leader(leader, OUT_OF_PLAY)
	decrease_vp(leader_faction(leader), leader_vp(leader))
}

function undo_eliminate_leader(leader, to = G.battle) {
	move_leader(leader, to)
	increase_vp(leader_faction(leader), leader_vp(leader), true)
}

function could_relocate(leader, supply, area) {
	const player = leader_faction(leader)
	if (!leader_on_map(leader) || leader_location(leader) === area)
		return false
	if (leader === L_ALEXANDER) {
		return has_friendly_leader(player, area)
		|| array_count(all_leaders(player), leader => leader_on_map(leader)) === 1
	}
	if (
		player === RUSSIA && leader_location(leader) === leader_location(L_ALEXANDER)
		&& leaders_at_area(player, leader_location(leader)).length < 2
	) {
		return false
	}
	return has_friendly_sp(player, area) && (!supply || is_area_in_supply(player, area))
}

function update_leader_from(leader, from) {
	G.leaders[leader] = pack_leader_entry(
		leader, decode_leader_moved(G.leaders[leader]), is_leader_moving(leader),
		leader_location(leader), decode_leader_strength(G.leaders[leader]), from
	)
}

/* ORDERS */
function order_owner(order) {
	return data.orders[order].owner
}

function order_type(order) {
	return data.orders[order].type
}

function order_type_name(type) {
	return ORDER_TYPE_NAMES[type]
}

function order_location(order) {
	return G.orders[order]
}

function order_state_name(type = current_order_type()) {
	return ORDER_STATE_NAMES[type]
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

function executable_orders(player) {
	return G.orders_by_type[current_order_type()].filter(order => order_owner(order) === player)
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

function has_enemy_order(player, area) {
	return has_order(opponent(player), area)
}

function order_on_map(order) {
	return on_map(order_location(order))
}

function areas_with_orders(player) {
	let areas = []
	for (let order = first_order(player); order <= last_order(player); ++order) {
		if (order_on_map(order))
			set_add(areas, order_location(order))
	}
	return areas
}

function areas_with_enemy_orders(player) {
	return areas_with_orders(opponent(player))
}

function place_order(order, area) {
	G.orders[order] = area
	set_add(G.orders_by_type[order_type(order)], order)
}

function remove_order(order) {
	G.orders[order] = POOL
	set_delete(G.orders_by_type[order_type(order)], order)
}

function place_order_of_type(player, type, area) {
	const order = orders_at_area(player, POOL).find(o => order_type(o) === type)
	place_order(order, area)
	return order
}

/* SPs */
function set_sp(player, area, type, num, strength, from, moving) {
	strength ??= FULL_STRENGTH
	from ??= default_from(area)
	moving = Number(moving ?? 0)

	if (!has_any_sp(area))
		map_set(G.sps, area, [])

	const sp = sps_at_area(area)?.find((s) => {
		return sp_player(s) === player
		&& sp_type(s) === type
		&& sp_strength(s) === strength
		&& sp_from(s) === from
		&& sp_moving(s) === moving
	}) ?? -1

	if (sp > -1)
		set_delete(sps_at_area(area), sp)

	if (num > 0)
		set_add(sps_at_area(area), pack_sp(player, area, type, num, strength, from, moving))

	if (sps_at_area(area).length === 0)
		map_delete(G.sps, area)
}

function add_sp(player, area, type, num = 1, strength = FULL_STRENGTH, from = default_from(area), moving = 0) {
	set_sp(player, area, type, num + count_sps_of_entry(player, area, type, strength, from, moving), strength, from, moving)
}

function add_sp_entry(sp, num = 1) {
	add_sp(sp_player(sp), sp_area(sp), sp_type(sp), num, sp_strength(sp), sp_from(sp), sp_moving(sp))
}

function remove_sp(player, area, type, num = 1, strength = FULL_STRENGTH, from = default_from(area), moving = 0) {
	const count = count_sps_of_entry(player, area, type, strength, from, moving)
	assert(count >= num, `Attempting to remove ${num} ${possessive(player)} ${sp_type_name(type)} when only ${count} are present.`)
	set_sp(player, area, type, count - num, strength, from, moving)
}

function remove_sp_entry(sp, num = 1) {
	remove_sp(sp_player(sp), sp_area(sp), sp_type(sp), num, sp_strength(sp), sp_from(sp), sp_moving(sp))
}

function move_sp(player, a, b, type, num = 1, strength = FULL_STRENGTH, from = default_from(a), moving = 1) {
	remove_sp(player, a, type, num, strength, from, moving)
	if (moving)
		add_sp(player, b, type, num, move_strength(), a, moving)
	else
		add_sp(player, b, type, num, strength, default_from(b), moving)
}

function sp_type_name(type) {
	return SP_TYPE_NAMES[type]
}

function has_any_sp(area) {
	return map_has(G.sps, area)
}

function has_sp_moved(sp) {
	return sp_strength(sp) !== FULL_STRENGTH || sp_from(sp) !== default_from(sp_area(sp))
}

function sps_at_area(area, fallback = null) {
	if (!has_any_sp(area))
		return fallback
	return map_get_array(G.sps, area)
}

function friendly_sps_at_area(player, area) {
	return sps_at_area(area)?.filter(sp => sp_player(sp) === player) ?? []
}

function enemy_sps_at_area(player, area) {
	return sps_at_area(area)?.filter(sp => sp_player(sp) === opponent(player)) ?? []
}

function sp_types_at_area(player, area) {
	let types = []
	for (let sp of friendly_sps_at_area(player, area)) {
		if (!set_has(types, sp_type(sp)))
			set_add(types, sp_type(sp))
	}
	return types
}

function moving_sp_types_at_area(player, area) {
	let types = []
	for (let sp of friendly_sps_at_area(player, area)) {
		if (sp_moving(sp) && !set_has(types, sp_type(sp)))
			set_add(types, sp_type(sp))
	}
	return types
}

function count_moving_sps_of_type(player, type, area) {
	let count = 0
	for (let sp of friendly_sps_at_area(player, area)) {
		if (sp_moving(sp) && sp_type(sp) === type)
			count += sp_num(sp)
	}
	return count
}

function has_friendly_sp(player, area) {
	return sps_at_area(area)?.some(sp => sp_player(sp) === player) ?? false
}

function has_friendly_sp_adjacent(player, area) {
	return get_all_adjacent(area).some(adj => has_friendly_sp(player, adj))
}

function has_enemy_sp(player, area) {
	return sps_at_area(area)?.some(sp => sp_player(sp) === opponent(player)) ?? false
}

function has_sp_of_type(player, type, area) {
	return friendly_sps_at_area(player, area).some(sp => sp_type(sp) === type)
}

function has_any_sp_not_moved(player, area) {
	return friendly_sps_at_area(player, area)?.some(sp => sp_strength(sp) === FULL_STRENGTH && sp_from(sp) === default_from(area)) ?? false
}

function has_french_sp(area) {
	for (let type = FRESH_INFANTRY; type <= EXHAUSTED_GUARD; ++type) {
		if (has_sp_of_type(FRANCE, type, area))
			return true
	}
	return false
}

function is_fresh_sp_type(type) {
	return !is_exhausted_sp_type(type)
}

function fresh_version(type) {
	return type - (type % 2)
}

function is_exhausted_sp_type(type) {
	return !!(type & 1)
}

function exhausted_version(type) {
	return type | 1
}

function has_fresh_sp(player, area) {
	return friendly_sps_at_area(player, area).some(sp => is_fresh_sp_type(sp_type(sp)))
}

function has_exhausted_sp(player, area) {
	return friendly_sps_at_area(player, area).some(sp => is_exhausted_sp_type(sp_type(sp)))
}

function is_allied_sp(type) {
	return set_has(ALLIED_SP_TYPES, type)
}

function is_austrian_sp(type) {
	return type === FRESH_AUSTRIAN_INFANTRY || type === EXHAUSTED_AUSTRIAN_INFANTRY
}

function is_infantry(type) {
	return type === FRESH_INFANTRY || type === EXHAUSTED_INFANTRY || is_allied_sp(type)
}

function has_infantry(player, area) {
	return friendly_sps_at_area(player, area)?.some(sp => is_infantry(sp_type(sp))) ?? false
}

function is_cavalry(type) {
	return type === FRESH_CAVALRY || type === EXHAUSTED_CAVALRY
}

function has_cavalry(player, area) {
	return friendly_sps_at_area(player, area)?.some(sp => is_cavalry(sp_type(sp))) ?? false
}

function is_cossack(type) {
	return type === FRESH_COSSACK || type === EXHAUSTED_COSSACK
}

function has_cossack(player, area) {
	return friendly_sps_at_area(player, area)?.some(sp => is_cossack(sp_type(sp))) ?? false
}

function is_guard(type) {
	return type === FRESH_GUARD || type === EXHAUSTED_GUARD
}

function has_guard(player, area) {
	return friendly_sps_at_area(player, area)?.some(sp => is_guard(sp_type(sp))) ?? false
}

function count_sps(player, area) {
	return friendly_sps_at_area(player, area)?.reduce((a, sp) => a + sp_num(sp), 0) ?? 0
}

function count_sps_callback(player, area, callback) {
	let count = 0
	friendly_sps_at_area(player, area)?.forEach(sp => {
		if (callback(sp))
			count += sp_num(sp)
	})
	return count
}

function count_infantry(player, area) {
	return count_sps_callback(player, area, sp => is_infantry(sp_type(sp)))
}

function count_cossack(player, area) {
	return count_sps_callback(player, area, sp => is_cossack(sp_type(sp)))
}

function count_guard(player, area) {
	return count_sps_callback(player, area, sp => is_guard(sp_type(sp)))
}

function count_fresh_sps(player, area) {
	return count_sps_callback(player, area, sp => is_fresh_sp_type(sp_type(sp)))
}

function count_exhausted_sps(player, area) {
	return count_sps_callback(player, area, sp => is_exhausted_sp_type(sp_type(sp)))
}

function find_sp_entry(player, area, type, strength, from, moving) {
	return sps_at_area(area)?.find(sp => {
		return (player === sp_player(sp) || player === null)
		&& (type === sp_type(sp) || type === null)
		&& (strength === sp_strength(sp) || strength === null)
		&& (from === sp_from(sp) || from === null)
		&& (moving === sp_moving(sp) || moving === null)
	}) ?? null
}

function has_sp_entry(player, area, type, strength, from, moving) {
	return find_sp_entry(player, area, type, strength, from, moving) !== null
}

function count_sps_of_entry(player, area, type, strength = FULL_STRENGTH, from = default_from(area), moving = 0) {
	const sp = find_sp_entry(player, area, type, strength, from, moving)
	return sp !== null ? sp_num(sp) : 0
}

function count_sps_of_type(player, type, area) {
	return friendly_sps_at_area(player, area)?.filter(en => sp_type(en) === type).reduce((a, en) => a + sp_num(en), 0) ?? 0
}

function count_sps_of_types(player, areas, types, strength, from, moving) {
	let count = 0
	for (let area of areas) {
		for (let type of types)
			count += count_sps_of_entry(player, area, type, strength, from, moving)
	}
	return count
}

function areas_with_sps(player) {
	return map_keys(G.sps).filter(area => on_map(area) && has_friendly_sp(player, area))
}

function move_strength(player = A, mvtype = current_order_type()) {
	if (mvtype === FORCED_MARCH || (player === FRANCE && is_event_active(C_FREEZING_WEATHER)))
		return HALF_STRENGTH
	return FULL_STRENGTH
}

function toggle_sp_type(type) {
	return is_fresh_sp_type(type) ? exhausted_version(type) : fresh_version(type)
}

function toggle_sp_entry(sp) {
	return pack_sp(sp_player(sp), sp_area(sp), toggle_sp_type(sp_type(sp)),
		sp_num(sp), sp_strength(sp), sp_from(sp), sp_moving(sp))
}

function rally_sp(sp, num = 1) {
	const type = sp_type(sp)
	assert(is_exhausted_sp_type(type), `Attempting to Rally a fresh SP at ${area_name(sp_area(sp))}.`)
	remove_sp_entry(sp, num)
	add_sp(sp_player(sp), sp_area(sp), fresh_version(type), num, sp_strength(sp), sp_from(sp), sp_moving(sp))
}

function undo_rally_sp(sp, num = 1) {
	exhaust_sp(toggle_sp_entry(sp), num, true)
}

function exhaust_sp(sp, num = 1, undo = false) {
	const type = sp_type(sp)
	assert(is_fresh_sp_type(type), `Attempting to Exhaust an exhausted SP at ${area_name(sp_area(sp))}.`)
	remove_sp_entry(sp, num)
	add_sp(sp_player(sp), sp_area(sp), exhausted_version(type), num, sp_strength(sp), sp_from(sp), sp_moving(sp))
	if (!undo) {
		if (sp_player(sp) === RUSSIA && is_infantry(type) && does_battle_event_have_effect(C_STOIC_INFANTRY))
			player_battle_data(RUSSIA).stoic_infantry++
	}
}

function undo_exhaust_sp(sp, num = 1) {
	rally_sp(toggle_sp_entry(sp), num)
	if (sp_player(sp) === RUSSIA && is_infantry(sp_type(sp)) && does_battle_event_have_effect(C_STOIC_INFANTRY))
		player_battle_data(RUSSIA).stoic_infantry--
}

function eliminate_sp(sp, num = 1) {
	remove_sp_entry(sp, num)
	if (sp_player(sp) === FRANCE)
		add_sp(FRANCE, FRENCH_CASUALTIES, fresh_version(sp_type(sp)), num)
	if (phase() === PHASE_BATTLES_PHASE)
		increment_eliminated(sp_player(sp))
}

function undo_eliminate_sp(sp, num = 1) {
	add_sp_entry(sp, num)
	if (sp_player(sp) === FRANCE)
		remove_sp(FRANCE, FRENCH_CASUALTIES, fresh_version(sp_type(sp)), num)
	if (phase() === PHASE_BATTLES_PHASE)
		decrement_eliminated(sp_player(sp))
}

function eliminate_all_sps(player, area) {
	friendly_sps_at_area(player, area)?.forEach(sp => eliminate_sp(sp, sp_num(sp)))
}

function eliminate_all_sps_pred(player, area, pred) {
	friendly_sps_at_area(player, area)?.forEach(sp => {
		if (pred(sp))
			eliminate_sp(sp, sp_num(sp))
	})
}

function all_player_from(player, area) {
	let froms = []
	friendly_sps_at_area(player, area)?.forEach(sp => {
		if (on_map(sp_from(sp)))
			set_add(froms, sp_from(sp))
	})
	return froms.filter(on_map)
}

function update_player_from(player, area, new_from) {
	for (let leader of leaders_at_area(player, area))
		update_leader_from(leader, new_from)
	friendly_sps_at_area(player, area)?.forEach(sp => {
		if (sp_from(sp) !== new_from) {
			remove_sp_entry(sp, sp_num(sp))
			add_sp(sp_player(sp), sp_area(sp), sp_type(sp), sp_num(sp), sp_strength(sp), new_from, sp_moving(sp))
		}
	})
}

/* TIME */
function turn() {
	return Object.hasOwn(G, "turn") ? G.turn : G.start_turn
}

function month(t) {
	t ??= turn()
	return Math.ceil(t / 6)
}

function season(m) {
	m ??= month()
	return m >= OCT ? WINTER : SUMMER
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

function shift_vp(amount) {
	G.vp += amount
}

function increase_vp(player, amount = 1, no_log = false) {
	if (!no_log)
		log(`${ROLES[player]} +${amount} VP.`)
	shift_vp(player === RUSSIA ? -amount : amount)
}

function decrease_vp(player, amount, no_log = false) {
	if (!no_log)
		log(`${ROLES[player]} -${amount} VP.`)
	shift_vp(player === RUSSIA ? amount : -amount)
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
function initiative() {
	return (G.initiative > 0) ? FRANCE : RUSSIA
}

function initiative_level() {
	return Math.abs(G.initiative)
}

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

function depot_at_area(player, area) {
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (depot_area(depot) === area) { return depot }
	}
	return -1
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

// Used in P.perform_movement.
// eslint-disable-next-line no-unused-vars
function has_enemy_depot(player, area) {
	return has_friendly_depot(opponent(player), area)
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
function devastation(area) {
	return map_get(G.devastation, area, 0)
}

function areas_with_devastation() {
	return map_keys(G.devastation)
}

function set_devastation(area, level = 1) {
	map_set(G.devastation, area, level)
}

function increase_devastation(area, amount = 1) {
	if (devastation(area) < 3)
		set_devastation(area, Math.min(3, devastation(area) + amount))
}

/* CONNECTIONS */
function find_connection(from, to) {
	return data.connections.findIndex(conn => (set_has(conn, from) && set_has(conn, to)))
}

function find_connection_other(id, area) {
	return data.connections[id].find(item => item !== area)
}

/* DICE */
function roll_battle_die(player) {
	return player === RUSSIA ? roll_russian_battle_die() : roll_french_battle_die()
}

function roll_russian_battle_die() {
	if (seniormost_leader(RUSSIA, G.battle) === L_KUTUZOV) {
		log(`${format_leader(L_KUTUZOV)}: Roll is automatically a 1.`)
		return 1
	}
	const roll = roll_d6()
	log_battle_roll(roll, RUSSIA)
	if (roll === RU_DEFENDING_ONLY_1 && defender() !== RUSSIA) {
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

// === SP BITPACKING ===
/*
	---Schema---
	Moving: 	1 bit
	Area:		8 bits
	From:		8 bits
	Strength: 	1 bit
	Player	1 bit
	Type		4 bits
	Num		6 bits

	All SP entries follow the same format, but some fields are irrelevant in certain cases.
	G.sps uses Player, Type, and Num.
	G.moved uses From, String, Player, Type, and Num.
	The special SP action uses the entire field except Num.
	G.visible uses Player, Type, Strength, From.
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
function sp_moving(sp) { return decode_bitmask(sp, SP_MOVING_MASK, SP_MOVING_SHIFT) }

// Where the SP is (saves typing on the action handlers).
function sp_area(sp) { return decode_bitmask(sp, SP_AREA_MASK, SP_AREA_SHIFT) }

// Where the SP entered its current area from.
// Default: Pool if there is no battle, the area itself in case of a battle.
function sp_from(sp) { return decode_bitmask(sp, SP_FROM_MASK, SP_FROM_SHIFT) }

// The SP's current strength (X1 or X0,5)
function sp_strength(sp) { return decode_bitmask(sp, SP_STRENGTH_MASK, SP_STRENGTH_SHIFT) }

// The SP's owner (RUSSIA or FRANCE).
function sp_player(sp) { return decode_bitmask(sp, SP_PLAYER_MASK, SP_PLAYER_SHIFT) }

// The SP's type.
function sp_type(sp) { return decode_bitmask(sp, SP_TYPE_MASK, SP_TYPE_SHIFT) }

// Number of SPs on the counter.
function sp_num(sp) { return decode_bitmask(sp, SP_NUM_MASK, SP_NUM_SHIFT) }

/* PACKING */
function pack_sp(player, area, type, num, strength, from, moving) {
	let m = moving << SP_MOVING_SHIFT
	let a = area << SP_AREA_SHIFT
	let f = from << SP_FROM_SHIFT
	let s = strength << SP_STRENGTH_SHIFT
	let p = player << SP_PLAYER_SHIFT
	let t = type << SP_TYPE_SHIFT
	let n = num << SP_NUM_SHIFT

	return m | a | f | s | p | t | n
}

function pack_sp_action(player, area, type, strength, from, moving) {
	return pack_sp(player, area, type, 0, strength, from, moving)
}

// === LEADER BITPACKING ===
/*
	--- Schema ---
	Moved		1 bit
	Moving	1 bit
	Area		8 bits
	Strength	1 bit
	From		8 bits
	Identity	4 bits
	23 bits

*/

const LEADER_MOVED_SHIFT = 22
const LEADER_MOVING_SHIFT = 21
const LEADER_AREA_SHIFT = 13
const LEADER_STRENGTH_SHIFT = 12
const LEADER_FROM_SHIFT = 4
// const LEADER_IDENTITY_SHIFT = 0

const LEADER_MOVED_MASK = 1 << LEADER_MOVED_SHIFT
const LEADER_MOVING_MASK = 1 << LEADER_MOVING_SHIFT
const LEADER_AREA_MASK= 0xFF << LEADER_AREA_SHIFT
const LEADER_STRENGTH_MASK = 1 << LEADER_STRENGTH_SHIFT
const LEADER_FROM_MASK = 0xFF << LEADER_FROM_SHIFT
// const LEADER_IDENTITY_MASK = 0xF

function decode_leader_moved(leader_entry) { return decode_bitmask(leader_entry, LEADER_MOVED_MASK, LEADER_MOVED_SHIFT) }
function decode_leader_moving(leader_entry) { return decode_bitmask(leader_entry, LEADER_MOVING_MASK, LEADER_MOVING_SHIFT) }
function decode_leader_area(leader_entry) {
	const area = decode_bitmask(leader_entry, LEADER_AREA_MASK, LEADER_AREA_SHIFT)
	return area > NUM_AREAS ? (area - 256) : area
}
function decode_leader_strength(leader_entry) { return decode_bitmask(leader_entry, LEADER_STRENGTH_MASK, LEADER_STRENGTH_SHIFT) }
function decode_leader_from(leader_entry) { return decode_bitmask(leader_entry, LEADER_FROM_MASK, LEADER_FROM_SHIFT) }
// function decode_leader_id(leader_entry) { return decode_bitmask(leader_entry, LEADER_IDENTITY_MASK, LEADER_IDENTITY_SHIFT) }

function pack_leader_entry(leader, moved, moving, area, strength, from) {
	const mvd = moved << LEADER_MOVED_SHIFT
	const mvg = moving << LEADER_MOVING_SHIFT
	const a = (0xFF & area) << LEADER_AREA_SHIFT
	const s = strength << LEADER_STRENGTH_SHIFT
	const f = from << LEADER_FROM_SHIFT

	return mvd | mvg | a | s | f | leader
}

function pack_leader_location(l, nl) {
	const e = G.leaders[l]
	return pack_leader_entry(
		l, decode_leader_moved(e), decode_leader_moving(e), nl, decode_leader_strength(e), decode_leader_from(e)
	)
}

function blank_leader_entry(leader) {
	return pack_leader_entry(leader, 0, 0, POOL, FULL_STRENGTH, POOL)
}

// === VIEW ===
function on_view() {
	absolute_view()
	filter_view(R)
}

// Things we do not filter based on role.
function absolute_view() {
	V.initiative = G.initiative
	V.vp = G.vp
	V.seniority = G.seniority
	V.turn = turn()
	V.end_turn = G.end_turn
	V.played_cards = G.played_cards ?? [[], []]
	V.attrition_checked = G.attrition_checked
	V.discard = G.discard
	V.removed = G.removed
	V.set_aside = G.set_aside
	V.depots = G.depots
	V.devastation = G.devastation
	V.persistent_events = G.events
	V.move = G.move
	V.phase = G.phase
	V.battles = G.battles
	V.hand_length = G.hand?.map(hand => hand?.length ?? 0)
}

function filter_view(role) {
	V.current_hand = G.hand?.[role] ?? []
	V.committed_cards = G.committed_cards?.[role] ?? []
	V.num_enemy_committed_cards = G.committed_cards?.[opponent(role)]?.length ?? 0

	V.selected_orders = G.selected_orders?.[role] ?? []
	V.orders = filter_orders(role)
	V.enemy_orders = filter_enemy_orders(role)

	V.log = filter_log(G.log, role)
	V.temp_log = filter_log(G.temp_log?.[role] ?? [], role)
	V.leaders = filter_leaders(role)
	V.sps = filter_sps(role)

	if (role === RUSSIA) {
		if (G.platov_order && G.platov_order > -1)
			V.platov_order = G.platov_order
	}

	if (role === FRANCE) {
		if (G.superior_staff_officers_order && G.superior_staff_officers_order > -1)
			V.superior_staff_officers_order = G.superior_staff_officers_order
	}
}

function is_observer(role) {
	return role !== RUSSIA && role !== FRANCE
}

function filter_orders(role) {
	if (is_observer(role))
		return []
	return G.orders.slice(first_order(role), last_order(role) + 1)
}

function filter_enemy_orders(role) {
	var enemy_orders = [[], []]
	for (let r = RUSSIA; r <= FRANCE; ++r) {
		if (is_observer(role) || r === opponent(role)) {
			for (let order = first_order(r); order <= last_order(r); ++order) {
				const area = order_location(order)
				if (area !== POOL)
					enemy_orders[r].push(area)
			}
		}
	}
	return enemy_orders
}

function filter_log(log, role) {
	if (Array.isArray(log)) {
		var filtered_log = log.map(entry => {
			// Hidden for Russia
			if (entry.startsWith("HR") && (role !== RUSSIA))
				return "HR"
			// Hidden for France
			else if (entry.startsWith("HF") && (role !== FRANCE))
				return "HF"
			// Exclusive to Russia
			else if (entry.startsWith("EF") && (role === FRANCE))
				return "HR"
			// Exclusive to France
			else if (entry.startsWith("ER") && (role === RUSSIA))
				return "HF"
			return entry
		})
	}
	return filtered_log
}

function filter_leaders(role) {
	var filtered_leaders = G.leaders.slice()
	for (let leader of ALL_LEADERS) {
		let nl = null
		const area = leader_location(leader)
		if (!on_map(area) || leader_faction(leader) === role)
			continue
		if  (!has_battle(area) && !is_seniormost_leader(leader, area)
			|| (has_battle(area) && !is_seniormost_leader_on_connection(leader, area))) {
			nl = HIDDEN
		}
		if (nl !== null)
			filtered_leaders[leader] = pack_leader_location(leader, nl)
	}
	return filtered_leaders
}

/* SPs */
function sp_exists(sp) {
	return sps_at_area(sp_area(sp))?.some(s => {
		return sp_player(sp) === sp_player(s)
		&& sp_type(sp) === sp_type(s)
		&& sp_strength(sp) === sp_strength(s)
		&& sp_from(sp) === sp_from(s)
		// && sp_moving(sp) === sp_moving(s)
	}) ?? false
}

function set_visible_sp(player, area) {
	var entries = map_get_array(G.visible, area)
	var entry = entries.find(s => sp_player(s) === player) ?? null
	if (entry !== null && sp_exists(entry))
		return entry
	var sp = map_get(G.sps, area).find(s => sp_player(s) === player) ?? null
	if (entry !== null)
		set_delete(entries, entry)
	if (sp !== null) {
		set_add(entries, sp)
		return sp
	}
	return -1
}

function get_visible_sp(player, area) {
	return map_get(G.visible, area)?.find(sp => sp_player(sp) === player) ?? -1
}

function is_visible_sp(sp) {
	var vsp = get_visible_sp(sp_player(sp), sp_area(sp))
	if (vsp === -1)
		return false
	return sp_type(vsp) === sp_type(sp)
	&& sp_strength(vsp) === sp_strength(sp)
	&& sp_from(vsp) === sp_from(sp)
	// && sp_moving(vsp) === sp_moving(sp)
}

function update_visible_sps() {
	for_each_player(player => map_for_each(G.sps, area => set_visible_sp(player, area)))
}

function split_sp_by_pieces(num, sp) {
	var split = [1, 2]
	if (sp_type(sp) === 0) {
		split = [1, 2, 5, 10]
	}
	var show = (sp_player(sp) === R)
	var result = []
	while (num > 0) {
		var count = Math.floor(num / split[split.length - 1])
		for (var i = 0; i < count; i++) {
			result.push(pack_sp(sp_player(sp), sp_area(sp), sp_type(sp), show ? (split[split.length - 1]) : 1, 1, 0, 0))
		}
		num %= split[split.length - 1]
		split.length -= 1
	}
	return result
}

function filter_sps(role) {
	var filtered_sps = object_copy(G.sps)
	map_for_each(G.sps, (area, sps) => {
		var place_1_sp_top = [0, 0]
		var collapsed = []
		for (let sp of sps) {
			if (sp_player(sp) === role) {
				collapsed.push(sp)
				continue
			}
			var side = sp_player(sp)
			var num = sp_num(sp)
			if (!place_1_sp_top[side]) {
				place_1_sp_top[side] = sp
				collapsed.push(...split_sp_by_pieces(1, sp))
				collapsed.push(...split_sp_by_pieces(num - 1, sp))
			} else {
				collapsed.push(...split_sp_by_pieces(num, place_1_sp_top[side]))
			}
		}
		map_set(filtered_sps, area, collapsed)
	})
	return filtered_sps
}

// === ACTION/BUTTON WRAPPERS AND GENERATORS ===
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

function button_leader(leader) {
	action("leader_button", leader)
}

function button_sp(type) {
	action("sp_button", type)
}

function button_play(enabled = true) {
	button("play", enabled)
}

function button_shuffle(enabled = true) {
	button("shuffle", enabled)
}

function button_discard_and_redraw(enabled = true) {
	button("discard_and_redraw", enabled)
}

function button_eliminate(enabled = true) {
	button("eliminate", enabled)
}

/* ACTIONS */
function action_depot(depot) {
	action("depot", depot)
}

function action_connection(from, to) {
	action("connection", find_connection(from, to))
}

function action_card(card) {
	action("card", card)
}

function action_area(area) {
	action("area", area)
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

function action_sp_imp(area, type, strength, from, moving) {
	strength ??= FULL_STRENGTH
	from ??= default_from(area)
	moving ??= 0
	action("sp", pack_sp_action(A, area, type, strength, from, moving))
}

function action_sp(sp) {
	action_sp_imp(sp_area(sp), sp_type(sp), sp_strength(sp), sp_from(sp), sp_moving(sp))
}

/* ACTION GENERATORS */
function area_actions(callback) {
	var any = false
	for_each_area((area) => {
		if (!callback || callback(area)) {
			action_area(area)
			if (!any)
				any = true
		}
	})
	return any
}

function order_actions(callback, area) {
	var any = false
	for_each_order(A, (order) => {
		if (!callback || callback(order)) {
			action_order(order)
			if (!any)
				any = true
		}
	}, area)
	return any
}

function sp_actions_imp(player, area, types, strength, from, moving) {
	var any = false
	var sps = sps_at_area(area)
	if (sps) {
		for (let sp of sps) {
			if (
				(player === null || sp_player(sp) === player)
				&& (types === null || set_has(types, sp_type(sp)))
				&& (strength === null || sp_strength(sp) === strength)
				&& (from === null || sp_from(sp) === from)
				&& (moving === null || sp_moving(sp) === moving)
			) {
				any = true
				action_sp(sp)
			}
		}
	}

	return any
}

function sp_actions(player, areas, types, strength, from, moving) {
	if (typeof types === "function")
		types = ALL_SP_TYPES.filter(types)
	if (types === undefined)
		types = ALL_SP_TYPES
	if (strength === undefined)
		strength = FULL_STRENGTH
	if (moving === undefined)
		moving = 0
	if (moving !== null)
		moving = Number(moving)

	if (Array.isArray(areas) && areas.length !== 1) {
		let any = false
		for (let area of areas) {
			if (sp_actions_imp(player, area, types, strength, from, moving) && !any)
				any = true
		}
		return any
	} else {
		let area = Array.isArray(areas) ? areas[0] : areas
		if (from !== null && !from)
			from = default_from(area)
		return sp_actions_imp(player, area, types, strength, from, moving)
	}
}

function rally_actions(player, areas, types, strength, from, moving) {
	if (typeof types === "function")
		types = EXHAUSTED_SP_TYPES.filter(types)
	types ??= EXHAUSTED_SP_TYPES
	return sp_actions(player, areas, types, strength, from, moving)
}

function exhaust_actions(player, areas, types, strength, from, moving) {
	if (typeof types === "function")
		types = FRESH_SP_TYPES.filter(types)
	types ??= FRESH_SP_TYPES
	return sp_actions(player, areas, types, strength, from, moving)
}

function eliminate_actions(player, areas, types, strength, from, moving) {
	return sp_actions(player, areas, types, strength, from, moving)
}

// === SCENARIOS & SETUP ===
// Optional rules hooks
function is_no_unsuccessful_disengagement() {
	return G.options.no_unsuccessful_disengagement
}

function is_superior_staff_officers() {
	return G.options.superior_staff
}

function is_russian_disorganization_and_confusion() {
	return G.options.russian_confusion
}

// Used in P.do_movement
// eslint-disable-next-line no-unused-vars
function is_moscow_bonus_vp() {
	return !G.has_france_occupied_moscow
	&& (G.scenario === SC_THE_GRAND_CAMPAIGN || G.scenario === SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START)
}

// Scenarios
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
	// Most scenario-specific data is precalculated and saved to data.js
	const SCENARIO_DATA = scenario_data(scenario)

	log_h1(scenario, NONE)

	G.scenario = scenario
	G.options = object_copy(options)

	// Temporary per-player log stacks in multi-active states.
	// TODO: Check with Tor on compatibility.
	G.temp_log = [[] , []]

	// Start and end turns
	// G.turn iterates from G.start_turn to G.end_turn in P.main.
	G.start_turn = SCENARIO_DATA.start
	G.end_turn = SCENARIO_DATA.end

	// VP and Initiative.
	G.vp = SCENARIO_DATA.vp
	G.initiative = SCENARIO_DATA.initiative

	// Card sets.
	// Each is stored as an array of length 2 and is mostly accessed by helpers.
	G.deck = object_copy(SCENARIO_DATA.deck)

	// Cards removed, set aside or discarded via gameplay/scenario setup.
	G.removed = object_copy(SCENARIO_DATA.removed)
	G.set_aside = object_copy(SCENARIO_DATA.set_aside)
	G.discard = [[], []]

	// Each player chooses from a set of cards based on scenario and automatically gets a dummy.
	G.hand = new_array_fill(ROLES.length, player => set_union([dummy(player)], object_copy(SCENARIO_DATA.hand[player])))

	// Cards on the table shown to all roles.
	G.played_cards = [[], []]

	// Roles that are not the player can see the number, but not the identity of, committed cards.
	G.committed_cards = [[], []]

	// Map of events that have some effect at this time, with some information.
	// Used for both transient and permanent effects.
	G.events = []

	// The current event that is being played by each player.
	// Is an array because some states allow players to play/resolve events simultaneously.
	G.event = [ -1, -1 ]

	// Holds the location of each leader.
	G.leaders = new_array_fill(NUM_LEADERS, leader => blank_leader_entry(leader))

	// Holds the location of each depot.
	G.depots = new_array_fill(NUM_RUSSIAN_DEPOTS + NUM_FRENCH_DEPOTS, POOL)

	// Map holding only areas with nonzero devastation.
	G.devastation = []

	// Holds the location of each order.
	G.orders = [ null, ...new_array_fill(NUM_ORDERS, POOL) ]

	// Holds a list of arrays, with each holding the orders that can be executed in that phase.
	G.orders_by_type = new_array_fill(NUM_ORDER_TYPES, () => [])

	// Selected orders (green highlight)
	G.selected_orders = [[], []]

	// Holds all SP data, including type, strength, area of origin, movement status, and nationality.
	// Organized as a map keyed by area, and each value being a set of bitpacked entries.
	G.sps = []

	// Information about the current move, e.g. path, strength.
	G.move = {}

	// Stores information necessary to resolve battles.
	// Organized as a map keyed by area and holding a battle object.
	G.battles = []

	// Priority list representing seniority for each side. Earlier leaders outrank later ones.
	G.seniority = new_array_fill(ROLES.length, player => all_leaders(player).slice())

	// Each leader may only change orders once a turn.
	// Tracked as a bitfield, with each leader's status corresponding to his id #.
	G.abilities_used = 0

	// Set of areas to populate "attrition checked" markers.
	G.attrition_checked = []

	// Has France ever occupied Moscow during the game.
	G.has_france_occupied_moscow = (scenario === SC_THE_RETREAT_OF_THE_GRANDE_ARMEE) ? TRUE : FALSE

	// TODO: Optimize G.supply by bitpacking each player's supply into a single array.
	update_supply()

	// Trackers for special orders (to remind the player when placing orders).
	G.platov_order = -1
	if (is_superior_staff_officers())
		G.superior_staff_officers_order = -1

	// Log reminders and run scenario setup.
	log_special_and_optional_rules()
	setup_scenario()

	// The visible SP that each player may see in stacks without leaders.
	// (i.e. top of the stack in a physical game)
	G.visible = []
	update_visible_sps()

	call("main")
}

function log_special_and_optional_rules() {
	if (G.scenario !== SC_HOLLOW_VICTORIES)
		log_h5("Special Rules")
	if (month() === JUNE)
		log(`French Logistic Preparations.`)
	if (season(G.end_turn) === WINTER)
		log(`Winter.`)
	log()

	if (is_no_unsuccessful_disengagement() || is_superior_staff_officers() || is_russian_disorganization_and_confusion())
		log_h5(`Optional Rules.`)
	if (is_no_unsuccessful_disengagement() && turn() === JUNE_5) {
		array_delete_item(deck(FRANCE), C_UNSUCCESSFUL_DISENGAGEMENT)
		set_add(discard_pile(FRANCE), C_UNSUCCESSFUL_DISENGAGEMENT)
		log(`Less Luck of the Draw.`)
	}
	if (is_superior_staff_officers())
		log(`Superior Staff Officers.`)
	if (is_russian_disorganization_and_confusion() && G.scenario !== SC_THE_RETREAT_OF_THE_GRANDE_ARMEE) {
		place_order_of_type(RUSSIA, RALLY, OUT_OF_PLAY)
		log(`Russian Disorganization & Confusion.`)
	}
	log()
}

function setup_scenario() {
	switch(month()) {
	case JUNE: setup_june(); break
	case JULY: setup_july(); break
	case AUG: setup_aug(); break
	case OCT: setup_oct(); break
	}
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
	add_sp(RUSSIA, S_SMOLENSK, FRESH_INFANTRY, 1)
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
	add_sp(FRANCE, S_NESVICH, FRESH_AUSTRIAN_INFANTRY, 2)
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
	add_sp(RUSSIA, S_OSTROV, FRESH_INFANTRY, 1)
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
	add_depot(RUSSIA, S_ZHITOMIR)
	add_sp(RUSSIA, S_MOZYR, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_MOZYR)
	add_sp(RUSSIA, S_KIEV, FRESH_INFANTRY, 1)
	add_depot(RUSSIA, S_KIEV)

	move_leader(L_ALEXANDER, OUT_OF_PLAY)
	move_leader(L_DE_TOLLY, OUT_OF_PLAY)
	move_leader(L_BAGRATION, OUT_OF_PLAY)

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

	move_leader(L_JEROME, OUT_OF_PLAY)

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

// === STATE TEMPLATES ===
// Simple string replacer to evaluate static strings stored in instantiations of state templates.
function eval_static_text(text) {
	text = text.replace(/\{A\}/g, ROLES[A]) // Active player
	text = text.replace(/\{I\}/g, ROLES[opponent(A)]) // Inactive player
	text = text.replace(/\{S\}/g, () => format_area(L.area)) // Area
	text = text.replace(/\{L\}/g, () => format_leader(L.leader)) // Leader
	text = text.replace(/\{O\}/g, () => order_type_name(L.type)) // Order type
	text = text.replace(/\{L\.(.*?)\}/g, (_, p1) => L[p1] ) // Any property defined as {L.*}
	text = text.replace(/\{G\.(.*?)\}/g, (_, p1) => G[p1] ) // Any property defined as {G.*}
	return text
}

// Standard template for playing events.
// Keeps some event data static rather than storing it with each game.
// Static list of events defined as [[ Russian ... ], [ French ... ]] when multiple players can use the state.
class PlayEvents {
	constructor(events, suffix = "", should_log = false) {
		this.events = events
		this.suffix = suffix
		this.should_log = should_log
		this.inactive = "play events"
	}
	all_events(player = A) {
		if (this.events.some(elt => Array.isArray(elt)))
			return this.events[player]
		return this.events
	}
	_begin() {
		if (!this.all_events(A).some(event => can_play_event(event))) {
			end()
			return
		}
		L.events = this.all_events(A).filter(event => hand_has(A, event) && can_play_event(event))
		L.any = FALSE
	}
	prompt() {
		if (L.events.length > 0) {
			prompt(`You may play events ${eval_static_text(this.suffix)}, or pass. (${array_join_or(L.events.map(format_card))})`)
			L.events.forEach(action_card)
		} else {
			if (L.any)
				prompt(`Play events ${eval_static_text(this.suffix)}: All done.`)
			else
				prompt(`You do not have any playable events in hand.`)
		}
		button_done()
	}
	card(card) {
		push_undo()
		set_delete(L.events, card)
		L.any = TRUE
		call("event", { card })
	}
	done() {
		if (!L.any && this.should_log)
			log(`${ROLES[A]} did not play any events.`)
		end()
	}
}

// Standard template for a player to designate an area.
// Provides options to either uplevel the selection or save it to G.events.
class DesignateArea {
	constructor(text, inactive, area_callback, should_not_log, should_return_area) {
		this.text = text
		this.inactive_text = inactive ?? ""
		this.callback = area_callback
		this.no_log = should_not_log
		this.return = should_return_area
	}
	_begin() {
		if (!this.no_log && active_event() > -1)
			log_card()
		L.area = -1
	}
	get inactive() { return eval_static_text(this.inactive_text) }
	prompt() {
		const areas = this.callback(A)
		if (areas.length > 0) {
			if (L.area === -1) {
				prompt_card(`Designate an area. (${area_list_or(areas)})`)
				areas.forEach(action_area)
			} else {
				prompt_card(eval_static_text(this.text))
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
		if (!this.no_log)
			log(eval_static_text(this.text))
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

class ConfirmEvent {
	constructor(sequence, is_persistent, inactive, should_not_log) {
		this.sequence = sequence
		this.persistent = is_persistent ?? false
		this.inactive_text = inactive ?? ""
		this.no_log = should_not_log ?? false
	}
	_begin() {
		L.step = 0
	}
	msg() {
		var msg
		if (typeof this.sequence === "string")
			msg = this.sequence
		else if (typeof this.sequence[L.step] === "string")
			msg = this.sequence[L.step]
		else
			msg = this.sequence[L.step].msg
		return msg
	}
	get inactive() { return eval_static_text(this.inactive_text) }
	prompt() {
		prompt_card(eval_static_text(this.msg()))
		button_confirm()
	}
	confirm() {
		push_undo()
		const size = typeof this.sequence === "string" ? 1 : this.sequence.length
		if (!this.no_log)
			log(this.msg())
		++L.step
		while (L.step < size) {
			if (typeof this.sequence[L.step] === "string" || this.sequence[L.step].pred === undefined || this.sequence[L.step].pred())
				return
			++L.step
		}
		if (L.step >= size) {
			if (this.persistent)
				add_persistent_event()
			end()
		}
	}
}

class PlaceLeader {
	constructor(leader, areas, inactive, reinforcements) {
		this.leader = leader
		this.areas = areas
		this.inactive_text = inactive
		if (reinforcements)
			this.reinforcements = reinforcements
	}
	_begin() {
		log("Placed")
	}
	get inactive() { return eval_static_text(this.inactive_text) }
	prompt() {
		let areas = Array.isArray(this.areas) ? this.areas : this.areas()
		if (this.reinforcements)
			prompt_card(`Place ${format_leader(this.leader)} along with ${array_join_and(this.reinforcements.map(sp_type_name))} at ${area_list_or(areas)}.`)
		else
			prompt_card(`Place ${format_leader(this.leader)} at ${area_list_or(areas)}.`)
		areas.forEach(action_area)
	}
	area(area) {
		push_undo()
		move_leader(this.leader, area)
		logi(format_leader(this.leader))
		this.reinforcements?.forEach((type) => {
			add_sp(A, area, type)
			log(`1 ${sp_type_name(type)}`)
		})
		end()
	}
}

class MayPlayEvent {
	constructor(card, suffix, inactive, should_return) {
		this.event = card
		this.inactive_text = inactive ?? ""
		this.suffix = suffix ?? ""
		if (should_return)
			this.return = should_return
	}
	_begin() {
		// L.info (env object to pass down to the event state)
		// Some cards are identical, so we can define an instantiation with an array 'card' field.
		if (Array.isArray(this.event)) {
			L.event = this.event.filter(card => hand_has(A, card))
			if (L.event.length === 1)
				L.event = L.event[0]
		} else {
			L.event = this.event
		}
	}
	get inactive() { return eval_static_text(this.inactive_text) }
	prompt() {
		if (Array.isArray(L.event)) {
			if (L.event.length > 0) {
				prompt(`You may play ${array_join_or(L.event.map(format_card))} ${eval_static_text(this.suffix)}.`)
				L.event.forEach(action_card)
			} else {
				prompt(`No playable events in hand.`)
			}
		} else {
			if (hand_has(A, L.event)) {
				prompt(`You may play ${format_card(L.event)} ${eval_static_text(this.suffix)}.`)
				button_play()
				action_card(L.event)
			} else {
				prompt(`No playable events in hand.`)
			}
		}
		button_pass()
	}
	play() {
		this.card(L.event)
	}
	card(card) {
		push_undo()
		if (L.info !== undefined) {
			goto("event", { card, info: L.info })
		} else {
			goto("event",  { card })
		}
	}
	pass() {
		push_undo()
		if (this.return)
			L.L.$ = TRUE
		end()
	}
}

// Place orders of a specific type.
// TODO: Accept a non-function predicate.
class PlaceOrdersOfType {
	constructor(type, amount, callback) {
		this.type = type
		this.inactive_text = `place ${order_type_name(type)} orders`
		this.amount = amount
		this.callback = callback
	}
	_begin() {
		log(`Placed ${order_type_name(this.type)} orders`)
		L.amount = Math.min(this.amount, array_count(orders_at_area(A, POOL), o => order_type(o) === this.type))
	}
	get inactive() { return eval_static_text(this.inactive_text) }
	prompt() {
		if (L.amount === 0) {
			prompt_card(`No ${order_type_name(this.type)} order in pool to place.`)
			button_confirm()
		} else {
			prompt_card(`Select areas to place ${order_type_name(this.type)} orders: ${L.amount} remaining.`)
			area_actions(area => on_map(area) && this.callback(area))
			button_pass()
		}
	}
	area(area) {
		push_undo()
		place_order_of_type(A, this.type, area)
		logi(format_area(area))
		if (--L.amount === 0)
			end()
	}
	pass() {
		push_undo()
		end()
	}
	confirm() {
		push_undo()
		logi(`Nowhere`)
		end()
	}
}

// Rally, Exhaust, and Eliminate SPs.
class SPOperation {
	constructor(name, action_callback, operation_callback, undo_callback, default_type) {
		this.name = name
		this.ac = action_callback
		this.oc = operation_callback
		this.uc = undo_callback
		this.dt = default_type ?? ALL_SP_TYPES
	}

	#init(types = ALL_SP_TYPES) {
		if (L.areas === undefined) {
			L.areas = [ L.area ]
			delete L.area
		}
		if (L.type !== undefined) {
			L.types = [ L.type ]
			delete L.type
		}
		if (L.types === undefined)
			L.types = types
		if (L.strength === undefined)
			L.strength = FULL_STRENGTH
		if (L.moving === undefined)
			L.moving = 0
	}
	#suffix() {
		return ((L.areas.length <= 5) ? " at " + area_list_or(L.areas) : "") + "."
	}
	#prompt(text) {
		if (L.prefix !== undefined)
			prompt(L.prefix + " " + text[0].toLowerCase() + text.substring(1) + this.#suffix())
		else
			prompt_card(text + this.#suffix())
	}

	_begin() {
		this.#init(L.default ?? this.dt)
	}
	prompt() {
		if (this.ac(A, L.areas, L.types, L.strength, L.from, L.moving)) {
			this.#prompt(`${this.name} a friendly SP`)
		} else {
			this.#prompt(`No friendly SPs to ${this.name}`)
			button_confirm()
		}
	}
	sp(sp) {
		push_undo({ sp })
		this.oc(sp)
		end()
	}
	_undo(new_L) {
		if (new_L.sp !== undefined) {
			this.uc(new_L.sp)
			delete new_L.sp
		}
	}
	confirm() {
		push_undo()
		end()
	}
}

// === MAIN ===
P.main = script(`
	call_simul setup_hand
	for G.turn in G.start_turn to G.end_turn {
		call start_turn
		if (is_resource_turn()) {
			call resources_phase
		} else {
			call turn
		}
	}
	call finish_game
`)

P.start_turn = function() {
	log_h1(turn_name(), season())
	if (G.turn === JUNE_5) {
		log_h5("French Logistic Preparations")
		log_italic(`France receives a free March and Place Depot order. As an exception to the rules, this Place Depot order may be placed in ${format_area(S_KOVNO)}.`)
	}
	// TODO: Winter reminders
	// update_supply()
	end()
}

// === SETUP HAND ===
function place_at_top_of_the_deck(card) {
	const player = card_owner(card)
	if (set_has(discard_pile(player), card))
		set_delete(discard_pile(player), card)
	if (deck(player).includes(card))
		array_delete_item(deck(player), card)
	deck(player).push(card)
	log(`${format_card(card)} placed on top of the ${possessive(player)} deck.`)
}

P.setup_hand = {
	_begin() {
		log_h2("Setup Hand")
		L.discarded = []
		L.drawn_card = -1
	},
	_fork(L, player) {
		L.hand_size = scenario_data(G.scenario).hand_size[player]
	},
	inactive: "setup their hand",
	prompt() {
		const diff = count_non_dummy_cards_in_hand(A) - L.hand_size
		if (!L.has_shuffled) {
			if (diff > 0)
				prompt(`Discard cards (${diff} remaining).`)
			else if (has_any_card(A))
				prompt(`You may discard more cards before shuffling the deck, or pass.`)
			else
				prompt(`Shuffle the deck.`)
			non_dummy_cards_in_hand(A).forEach(action_card)
			button_shuffle(diff <= 0)
			button_undo(L.discarded.length > 0)
		} else if (diff === 0 && L.drawn_card === -1) {
			prompt(`Setup hand: All done.`)
			button_done()
		} else if (L.drawn_card === -1) {
			prompt(`Draw cards: ${Math.abs(diff)} remaining.`)
			button_draw()
		} else if (is_must_play(L.drawn_card)) {
			prompt(`Discard and redraw must-play event: ${format_card(L.drawn_card)}.`)
			button_discard_and_redraw()
		} else {
			prompt(`You drew ${format_card(L.drawn_card)}.`)
			button_confirm()
		}
	},
	card(card) {
		L.discarded.push(card)
		remove_card_from_hand(card)
	},
	undo() {
		add_to_hand(L.discarded.pop())
	},
	shuffle() {
		if (L.discarded.length > 0) {
			log_only(A, `Discarded`)
			L.discarded.forEach(card => {
				log_only(A, format_i(format_card(card)))
				if (card !== C_UNSUCCESSFUL_DISENGAGEMENT || !is_no_unsuccessful_disengagement())
					set_add(deck(A), card)
			})
		}
		shuffle(deck(A))
		log(`${possessive(A)} deck shuffled.`)
		L.has_shuffled = TRUE
	},
	draw() {
		L.drawn_card = draw_card(A)
	},
	confirm() {
		L.drawn_card = -1
	},
	discard_and_redraw() {
		log_masked(A, `Discarded ${format_card(L.drawn_card)}.`, `${ROLES[A]} discarded a Must-Play Event.`)
		discard_card(L.drawn_card)
		this.draw()
	},
	done() {
		end_simul()
	},
	_end() {
		// Scenario #5 special rule.
		if (G.scenario === SC_BATTLE_OF_SMOLENSK_CAMPAIGN_START)
			place_at_top_of_the_deck(C_HOLY_MOTHER_RUSSIA_RU)
	}
}

// === RESOURCES PHASE ===
P.resources_phase = script(`
	if (month() === OCT) {
		call add_winter_cards
	}
	if (season() === WINTER) {
		call winter_shift_initiative
	}
	call_simul perform_resources_phase { _merge_temp_logs: 1 }
	if (G.holy_mother_russia_ru) {
		eval { delete G.holy_mother_russia_ru }
		call_active FRANCE resolve_event { card: C_HOLY_MOTHER_RUSSIA_RU }
	}
	goto cleanup_resources_phase
`)

/* WINTER */
P.add_winter_cards = function() {
	log("Removed Summer cards.")
	log("Added Winter cards.")
	for_each_player(player => {
		deck(player).forEach(card => { if (card_season(card) === SUMMER) set_add(removed_cards(player), card) })
		hand(player).forEach(card => { if (card_season(card) === SUMMER) set_add(removed_cards(player), card) })
		G.deck[player] = G.deck[player].filter(card => card_season(card) !== SUMMER)
		G.hand[player] = G.hand[player].filter(card => card_season(card) !== SUMMER)
		G.deck[player] = G.deck[player].concat(G.set_aside[player])
		G.set_aside[player].length = 0
		reshuffle_deck(player)
	})
	log()
	end()
}

P.winter_shift_initiative = function() {
	log_h5("Winter")
	shift_initiative(RUSSIA, 1)
	log()
	end()
}

/* RESOURCES PHASE -- MAIN */
// NOTE: All states in the script use 'call' since it runs forked.
P.perform_resources_phase = script(`
	call free_replacements
	call additional_replacements
	call select_card
	call resources_phase_draw_cards { did_not_select: L.$ }
`)

// FREE REPLACEMENTS //
const INFANTRY_REPLACEMENT_AREAS = [
	array_sort([ S_KIEV, S_SMOLENSK, S_KALUGA, S_MOSCOW ]),
	[ S_KOVNO ]
]

P.free_replacements = {
	_begin() {
		log_h2("Free Replacements")
		L.areas = INFANTRY_REPLACEMENT_AREAS[A].filter(area => is_friendly_controlled(A, area))
		L.any = L.areas.length > 0 ? TRUE : FALSE
		L.state = Object.keys(this.states).find(state => this.states[state]._eligible(A))
		log(ROLES[A])
	},
	inactive: "receive free replacements",
	states: {
		"infantry_replacements": {
			_eligible(_) { return L.areas.length > 0 },
			on_prompt() {
				prompt(`Receive 1 Infantry SP in each of ${area_list_and(L.areas)}.`)
				L.areas.forEach(action_area)
			},
			on_area(area) {
				push_undo({ area })
				add_sp(A, area, FRESH_INFANTRY, 1)
				set_delete(L.areas, area)
				logi(format_area(area))
				logii(`1 Infantry`)
				if (L.areas.length === 0)
					advance_local_state()
			},
			_undo(new_L) {
				set_add(new_L.areas, new_L.area)
				remove_sp(A, new_L.area, FRESH_INFANTRY, 1)
				delete new_L.area
			}
		},
		"cossack_replacements": {
			_eligible(player) { return player === RUSSIA },
			on_prompt() {
				prompt(`Receive 1 Cossack SP at ${format_area(S_VORONEZH)}.`)
				action_area(S_VORONEZH)
			},
			on_area(area) {
				push_undo()
				add_sp(A, area, FRESH_COSSACK, 1)
				logi(format_area(area))
				logii(`1 Cossack`)
				advance_local_state()
			},
			_undo(_) {
				remove_sp(A, S_VORONEZH, FRESH_COSSACK, 1)
			}
		},
		"all_done": {
			_eligible(_) { return true  },
			on_prompt() {
				prompt(`Free Replacements: All done.`)
				button_confirm()
			},
		}
	},
	prompt() { this.states[L.state].on_prompt() },
	area(area) { this.states[L.state].on_area(area) },
	_undo(new_L) { this.states[new_L.state]._undo?.(new_L) },
	confirm() {
		push_undo()
		if (!L.any)
			logi(`Nothing`)
		end()
	},
}

// ADDITIONAL REPLACEMENTS //
// A counter limit (based on denomination) is not strictly enforced.
// The maximum strength points present in the physical game is enforced (see tools/gendata.js for the values).
function count_all_sps_of_type(player, type) {
	var count = 0
	map_for_each(G.sps, (_, sps) => {
		for (let sp of sps) {
			const t = sp_type(sp)
			if ((sp_player(sp) === player) && (t === type || t === exhausted_version(type)))
				count += sp_num(sp)
		}
	})
	return count
}

function could_receive_reinforcement(player, type) {
	if (is_infantry(type))
		return count_all_sps_of_type(player, type) + 2 <= data.max_sp_amounts[player][sp_type_name(type)]
	return count_all_sps_of_type(player, type) + 1 <= data.max_sp_amounts[player][sp_type_name(type)]
}

P.additional_replacements = {
	_begin() {
		log_h2("Additional Replacements")
		L.type = -1
		L.count = 0
		L.state = has_any_card(A) ? "discard_card" : "all_done"
	},
	inactive: "receive additional replacements",
	states: {
		"discard_card": {
			on_prompt() {
				prompt(`You may discard a card to gain additional replacements, or pass.`)
				non_dummy_cards_in_hand(A).forEach(action_card)
				button_pass()
			},
			on_card(card) {
				push_undo({ card })
				discard_card(card)
				log_masked(A, `Discarded ${format_card(card)}.`, `${ROLES[A]} discarded a card.`)
				goto_local_state(A, "select_reinforcement_type")
			},
			on_pass() {
				push_undo()
				goto_local_state(A, "all_done")
			},
			_undo(new_L) {
				if (new_L.card !== undefined) {
					return_from_discard(new_L.card)
					delete new_L.card
				}
			}
		},
		"select_reinforcement_type": {
			on_prompt() {
				prompt(`Select an SP type to reinforce.`)
				for (let type of FRESH_SP_TYPES) {
					if (could_receive_reinforcement(A, type)) {
						if (is_infantry(type))
							action("sp_2x", type)
						else
							button_sp(type)
					}
				}
			},
			on_sp_button(type) {
				push_undo()
				L.type = type
				L.count = is_infantry(type) ? 2 : 1
				log_only(A, `Reinforced`)
				goto_local_state(A, "place_reinforcement")
			},
			on_sp_2x(type) { this.on_sp_button(type) },
		},
		"place_reinforcement": {
			on_prompt() {
				prompt(`Select an area to place ${sp_type_name(L.type)}. (${L.count} remaining)`)
				const areas = filter_areas((area) => {
					return is_friendly_controlled(A, area)
					&& (has_friendly_leader(A, area) || is_key_city(area) || has_friendly_depot(A, area))
					&& is_area_in_supply(A, area)
				})
				// Makes more sense for a player to undo and recover a card here.
				if (areas.length === 0 && globalThis.RTT_FUZZER)
					button_pass()
				else
					areas.forEach(action_area)
			},
			on_area(area) {
				push_undo({ area })
				add_sp(A, area, L.type, 1)
				log_only(A, format_i(format_area(area)))
				log_only(A, format_ii(`1 ${sp_type_name(L.type)}`))
				if (--L.count === 0) {
					if (has_any_card(A))
						goto_local_state(A, "discard_card")
					else
						goto_local_state(A, "all_done")
				}
			},
			on_pass() {
				push_undo()
				goto_local_state(A, "all_done")
			},
			_undo(new_L) {
				if (new_L.area !== undefined) {
					remove_sp(A, new_L.area, new_L.type, 1)
					delete new_L.area
				}
			}
		},
		"all_done": {
			on_prompt() {
				prompt(`Receive additional reinforcements: All done.`)
				button_confirm()
			},
		}
	},
	prompt() { this.states[L.state].on_prompt() },
	pass() { this.states[L.state].on_pass() },
	card(card) { this.states[L.state].on_card(card) },
	area(area) { this.states[L.state].on_area(area) },
	sp_button(type) { this.states[L.state].on_sp_button(type) },
	sp_2x(type) { this.states[L.state].on_sp_2x(type) },
	_undo(new_L) { this.states[new_L.state]._undo?.(new_L) },
	confirm() {
		push_undo()
		log()
		end()
	}
}

// SELECT CARDS //
const CARD_CHOICES_BY_MONTH = new_array_fill(6, mon => data.cards.filter(card => card.selectable === mon).map(c => data.cards.indexOf(c)))

P.select_card = {
	_begin() {
		log_h2("Select Card")
		L.selected = -1
		L.choices = CARD_CHOICES_BY_MONTH[month()].filter(card =>  {
			return card_owner(card) === A
			&& !set_has(removed_cards(A), card)
			&& !hand_has(A, card)
		})
		L.state = "combine_draw_discard"
	},
	states: {
		"combine_draw_discard": {
			_eligible(_) { return true },
			on_prompt() {
				prompt(`Combine draw and discard piles (cannot be undone).`)
				button("combine")
			},
			on_combine() {
				clear_undo()
				G.deck[A] = G.deck[A].concat(G.discard[A])
				G.discard[A].length = 0
				advance_local_state()
			}
		},
		"select_card": {
			_eligible() { return L.choices.length > 0 },
			on_prompt() {
				prompt(`Select a card for this month. (${array_join_or(L.choices.map(format_card))})`)
				L.choices.forEach(card => action("card_button", card))
			},
			on_card_button(card) {
				push_undo()
				L.selected = card
				advance_local_state()
			}
		},
		"confirm_card_selection": {
			_eligible() { return L.selected > -1 },
			on_prompt() {
				prompt(`Confirm selection of ${format_card(L.selected)}.`)
				button_confirm()
			},
			on_confirm() {
				clear_undo()
				add_to_hand(L.selected)
				array_delete_item(deck(A), L.selected)
				log_only(A, `Selected`)
				log_only(A, format_i(format_card(L.selected)))
				reshuffle_deck(A)
				advance_local_state()
			}
		},
		"all_done": {
			_eligible() { return true },
			on_prompt() {
				prompt(`Select a card for this month: All done.`)
				button_done()
			}
		}
	},
	prompt() { this.states[L.state].on_prompt() },
	combine() { this.states[L.state].on_combine() },
	card_button(card) { this.states[L.state].on_card_button(card) },
	confirm() { this.states[L.state].on_confirm() },
	done() {
		push_undo()
		if (L.selected === -1)
			L.L.$ = 1
		end()
	}
}

// DRAW CARDS //
P.resources_phase_draw_cards = function() {
	var count = L.did_not_select ? 3 : 2
	goto("draw_card_to_hand", { count })
}

// CLEANUP //
P.cleanup_resources_phase = function() {
	map_filter(G.events, (_, info) => info.remove > turn())
	end()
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

function phase() {
	return G.phase
}

function is_order_phase() {
	return [FORCED_MARCH, CAVALRY_PATROLS, MARCH, EVADE, RALLY, COSSACK_RAID, PLACE_DEPOT].includes(phase())
}

function current_order_type(p = phase()) {
	if (!is_order_phase())
		return -1
	if (p === PHASE_BATTLES_PHASE)
		return DEFEND
	if (p === PHASE_ATTRITION)
		return FORAGE
	return phase()
}

P.turn = script(`
	for G.phase in TURN_PHASES {
		// Slightly different sequence than normal orders (both sides may remove depots).
		if (current_order_type() === PLACE_DEPOT) {
			call execute_place_depot_orders
		} else {
			if (is_order_phase()) {
				call execute_orders { type: current_order_type() }
			} else {
				call (G.phase)
			}
		}
	}
	goto end_turn
`)

// === DRAW A CARD ===
P.phase_draw_card_to_hand = function() {
	log_h2("Draw A Card")
	goto("draw_card_to_hand", { multi_active: true })
}

P.draw_card_to_hand = script(`
	// L.count, L.multi_active?
	if (L.multi_active) {
		call_simul draw_card { count: L.count }
	} else {
		call draw_card { count: L.count }
	}
	if (!is_multi_active() && G.holy_mother_russia_ru) {
		eval { delete G.holy_mother_russia_ru }
		call_active FRANCE resolve_event { card: C_HOLY_MOTHER_RUSSIA_RU }
	}
`)

P.draw_card = {
	// L.count?
	_begin() {
		L.drawn_card = -1
		L.count ??= 1
	},
	_fork(L, player) {
		if (Array.isArray(L.count))
			L.count = L.count[player]
	},
	inactive: "draw a card",
	prompt() {
		if (L.drawn_card === -1) {
			prompt(`Draw a card to your hand.`)
			button_draw()
		} else {
			prompt(`You drew ${format_card(L.drawn_card)}.`)
			button_confirm()
		}
	},
	draw() {
		clear_undo()
		if (deck(A).length === 0)
			reshuffle_deck(A)
		L.drawn_card = draw_card(A)
		// EXCEPTION: Since we need to prompt France to designate an area after this state.
		if (L.drawn_card === C_HOLY_MOTHER_RUSSIA_RU)
			G.holy_mother_russia_ru = TRUE
	},
	confirm() {
		if (is_must_play(L.drawn_card)) {
			// Events can be called recursively, so store current event.
			if (active_event() > -1)
				L.event = active_event()
			call("must_play_event", { card: L.drawn_card })
		} else {
			this._finish()
		}
	},
	_resume() {
		if (L.event !== undefined) {
			set_active_event(L.event)
			delete L.event
		}
		this._finish()
	},
	_finish() {
		if (--L.count > 0)
			L.drawn_card = -1
		else
			end_simul()
	}
}

// === PLAY A CARD FOR ADDITIONAL ORDERS ===
P.play_card_for_additional_orders = script(`
	eval { log_h2("Play a Card for Orders") }
	call_simul play_card_for_orders

	eval { log_h2("Play Events") }
	call_active opponent(initiative()) play_events_with_ops_card
	call_active initiative() play_events_with_ops_card
`)

P.play_card_for_orders = {
	_begin() {
		G.additional_orders = new_array_fill(ROLES.length, -1)
		L.card = -1
	},
	inactive: "play a card for additional orders",
	prompt() {
		if (L.card === -1) {
			prompt(`Play a card for additional orders, or play a Dummy.`)
			hand(A).forEach(action_card)
		} else {
			prompt(`You played ${format_card(L.card)} for ${card_ops(L.card)} additional orders.`)
			action_card(L.card)
			button_confirm()
			button_undo()
		}
	},
	card(card) {
		push_undo()
		if (L.card > 1) {
			this.undo()
		} else {
			L.card = card
			commit_card(card)
			discard_card(card)
			log(`${format_card(card)}: +${card_ops(card)} orders`)
		}
	},
	undo() {
		uncommit_card(L.card)
		return_from_discard(L.card)
		G.temp_log[A].pop()
		L.card = -1
	},
	confirm() {
		G.additional_orders[A] = L.card
		end_simul()
	},
	_end() {
		for_each_player((player) => {
			if (is_dummy(G.additional_orders[player]))
				return_dummy(player)
			clear_committed_cards(player)
		})
		G.additional_orders = G.additional_orders.map(card_ops)
	}
}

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

P.play_events_with_ops_card = new PlayEvents(EVENTS_PLAYABLE_WITH_OPS_CARD, "with the OPs card", true)

// === SELECT ORDERS ===
P.select_orders = function() {
	log_h2("Select Orders")
	goto_simul("do_select_orders")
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

class EventFreeOrder {
	constructor(card, type) {
		this.card = card
		this.type = type
	}
	_eligible(player) { return player === card_owner(this.card) && is_event_active(this.card) }
	on_prompt() {
		prompt_card(`Select a free ${format_order_type(this.type)} order.`, this.card)
		gen_select_order_actions(this.type)
	}
	on_order(order) {
		push_undo()
		select_order(order)
	}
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
		L.passed_ability_order = FALSE
	},
	inactive: "select orders",
	states: {
		// Basic free order.
		"basic_free_order": {
			_eligible(_) { return true },
			on_prompt() {
				const type = A === RUSSIA ? CAVALRY_PATROLS : FORAGE
				prompt(`Select basic order: 1 ${format_order_type(type)}.`)
				gen_select_order_actions(type)
			},
			on_order(order) {
				push_undo()
				select_order(order)
			},
		},
		// Platov special order: Russia receives a free Cossack Raid or Evade order.
		"platov_order": {
			_eligible(player) { return player === RUSSIA && leader_on_map(L_PLATOV) && G.platov_order === -1 },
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
			_eligible(player) {
				return player === FRANCE
				&& is_superior_staff_officers()
				&& season() === SUMMER
				&& leader_on_map(L_NAPOLEON)
				&& is_area_in_supply(FRANCE, leader_location(L_NAPOLEON))
				&& G.superior_staff_officers_order === -1
			},
			on_prompt() {
				prompt(`Superior Staff Officers: Select a Cavalry Patrols order. This order MUST be placed in ${format_area(leader_location(L_NAPOLEON))}.`)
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
			_eligible(_) { return true },
			on_begin() { L.count = 4 },
			on_prompt() {
				prompt(`Select Dummy orders: ${L.count} remaining.`)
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
			_eligible(player) { return player === FRANCE && turn() === JUNE_5 },
			on_begin() { L.already_selected.length = 0 },
			on_prompt() {
				const eligible_types = [ MARCH, PLACE_DEPOT ].filter(type => !L.already_selected.includes(type))
				prompt(`French Logistic Preparations: Select ${array_join_and(eligible_types.map(t => `1 ${format_order_type(t)}`))} order.`)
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
			_eligible(_) { return true },
			on_begin() { L.count = calculate_num_orders(A) },
			on_prompt() {
				if (L.count > 0) {
					prompt(`Select ${L.count} more orders.`)
					for (let order = first_order(A); order <= last_order(A); ++order) {
						if (order_location(order) === POOL && !G.selected_orders[A].includes(order))
							action_order(order)
					}
				} else {
					prompt(`Select orders: All done.`)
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
		this.states[L.state].on_order(-2) // magic number to pass special order selection
		advance_local_state()
	},
	_undo(new_L) {
		G.selected_orders[A].pop()
		this.states[new_L.state]._undo?.()
	},
	confirm() {
		clear_undo()
		log(`${ROLES[A]} selected ${G.selected_orders[A].length} orders.`)
		end_simul()
	},
}

// === PLACE ORDERS ===
P.place_orders = script(`
	eval { log_h2("Place Orders") }
	call_active FRANCE before_place_orders
	call_simul do_place_orders
	goto_active RUSSIA after_place_orders
`)

/* BEFORE */
P.before_place_orders = script(`
	if (is_event_active(C_COMMAND_FRICTION)) {
		call resolve_event { card: C_COMMAND_FRICTION }
	}
	goto begin_place_orders_events
`)

P.begin_place_orders_events = new PlayEvents([ C_INFIGHTING_AND_INTRIGUE, C_LETHARGIC_PURSUIT ], "before placing orders", false)

/* PLACE ORDERS */
/*
function select_next_order(player, local = L) {
	if (player === RUSSIA && G.platov_order > -1 && !set_has(local.orders_placed, G.platov_order))
		return G.platov_order
	if (player === FRANCE && G.superior_staff_officers_order > -1 && !set_has(local.orders_placed, G.superior_staff_officers_order))
		return G.superior_staff_officers_order
	if (local.orders_remaining.length > 0)
		return local.orders_remaining[local.orders_remaining.length - 1]
	return -1
}
*/

// TODO: Undo cleanup with Command Friction.
// TODO: Auto-select next order using select_next_order()
P.do_place_orders = {
	_begin() {
		L.orders_placed = []
		L.selected_order = -1
		this._update_local_state()
	},
	_fork(L, player) {
		L.orders_to_place = G.selected_orders[player].slice()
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
					prompt(`Superior Staff Officers: Select a ${format_order(G.superior_staff_officers_order)} order.`)
					action_order(G.superior_staff_officers_order)
				} else {
					prompt(`Select next order to place. (${L.orders_to_place.length} remaining).`)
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
					prompt(`Place ${format_order(L.selected_order)} with ${format_leader(leader)} at ${format_area(area)}.`)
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
					prompt(msg)
					areas_with_sps(A).filter(on_map).forEach(action_area)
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
			prompt(`Place Orders: All done.`)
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
		log(`${ROLES[A]} placed ${L.orders_placed.length} orders.`)
		L.orders_placed.length = 0
		end_simul()
	}
}

/* AFTER */
P.after_place_orders = script(`
	if (is_event_active(C_POOR_COMMUNICATIONS)) {
		call resolve_event { card: C_POOR_COMMUNICATIONS }
	}
	goto end_place_orders_events
`)

P.end_place_orders_events = new PlayEvents([ C_NEW_POSTING, C_EXHAUSTED_HORSES, C_DISORDERLY_MARCH ], "at the end of the Place Orders phase", false)

// === ORDER PHASES ===
function placed_orders(type) {
	return G.orders_by_type[type]
}

P.execute_orders = script(`
	eval { log_h2(order_type_name(L.type)) }
	call change_orders
	if (placed_orders(L.type).length > 0) {
		call determine_first_player
		call begin_order_phase_events
		set L.orders placed_orders(L.type)
		set L.active G.first_player
		while (L.orders.length > 0) {
			set L.orders (filter_executable_orders(L.type))
			call_active L.active execute_next_order { orders: L.orders.filter(order => order_owner(order) === L.active) }
			if (L.orders.some(order => order_owner(order) === opponent(L.active))) {
				if (!L.orders.some(order => order_owner(order) === L.active) || L.active !== RUSSIA || !is_event_active(C_EVASIVE_MANEUVERS)) {
					set L.active opponent(L.active)
				}
			}
		}
		call end_order_phase_events
		goto cleanup_orders_phase
	} else {
		goto log_no_orders_placed
	}
`)

P.log_no_orders_placed = function() {
	log()
	log(`No ${order_type_name(current_order_type())} orders placed.`)
	log()
	end()
}

P.order_events = function() {
	const state = `${L.prefix}_${order_state_name()}_events`
	if (state in P)
		goto(state)
	else
		end()
}

P.begin_order_phase_events = function() { goto("order_events", { prefix: "begin" }) }
P.end_order_phase_events = function() { goto("order_events", { prefix: "end" }) }

P.cleanup_orders_phase = function() {
	const state = `${order_state_name()}_cleanup`
	if (state in P)
		goto(state)
	else
		end()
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
	return Object.hasOwn(LEADER_ABILITY_TYPES, leader)
}

function leader_ability_type(leader) {
	return LEADER_ABILITY_TYPES[leader] ?? null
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
	case L_SCHWARZENBERG:
		if (!has_battle(leader_location(leader)))
			return false
		// fallthrough
	case L_CHICHAGOV:
		return could_discard_card_to_place(leader)
	case L_NAPOLEON:
		if (is_event_active(C_INDECISION))
			return false
		return (has_order_of_type(FRANCE, current_type, area) && has_order_of_changeable_type(FRANCE, current_type, POOL))
		|| (has_non_dummy_order(FRANCE, area) && has_order_of_type(FRANCE, current_type, POOL))
	default:
		throw new Error(`Unknown leader ability: ${leader}.`)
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
	_complete(placed, removed = null, save = true) {
		if (save)
			this._save(placed, removed)
		mark_ability_used(this.leader)
		L.used_leaders.push(this.leader)
		set_delete(L.eligible_leaders, this.leader)
		log(`${format_leader(this.leader)} at ${format_area(leader_location(this.leader))}`)
		if (L.eligible_leaders.length > 0)
			goto_local_state(A, "select_next_leader")
	}
	_save(placed, removed = null) {
		if (removed !== null)
			map_set(L.changes, this.leader, { placed, removed })
		else
			map_set(L.changes, this.leader, { placed })
		push_undo()
	}
	_revert(new_L, undo_removal = true) {
		const undo = map_get(new_L.changes, this.leader)
		remove_order(undo.placed)
		if (undo_removal && undo.removed !== undefined)
			place_order(undo.removed, leader_location(this.leader))
		map_delete(new_L.changes, this.leader)
		mark_ability_unused(this.leader)
		new_L.used_leaders.pop()
		set_add(new_L.eligible_leaders, this.leader)
	}
}

class ChangeOrderTo extends OrderChange {
	on_prompt() {
		const current_type = current_order_type()
		const area = leader_location(this.leader)

		prompt(`Change an order at ${format_area(area)} to a ${format_order_type(this.type)} order.`)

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
		logi(`Changed an order to ${order_type_name(this.type)}.`)
	}
	_undo(new_L) {
		this._revert(new_L)
	}
}

class DiscardCardToPlace extends OrderChange {
	on_begin() {
		L.discarded = -1
	}
	on_prompt() {
		const area = leader_location(this.leader)

		if (L.discarded === -1) {
			prompt_leader(this.leader, `Discard a card to place a ${format_order_type(this.type)} order.`)
			non_dummy_cards_in_hand(A).forEach(action_card)
		} else {
			prompt_leader(this.leader, `Place a ${format_order_type(this.type)} order at ${format_area(area)}.`)
			orders_at_area(A, POOL).filter(order => order_type(order) === this.type).forEach(action_order)
			action_area(area)
		}
	}
	on_card(card) {
		L.discarded = card
		push_undo()
		discard_card(card)
	}
	on_order(order) {
		place_order(order, leader_location(this.leader))
		this._complete(order)
		logi(`Discarded a card to place ${order_type_name(this.type)}.`)
	}
	on_area(_) {
		this.on_order(orders_at_area(A, POOL).find(order => order_type(order) === this.type))
	}
	_undo(new_L) {
		if (map_has(new_L.changes, this.leader)) {
			this._revert(new_L)
		} else {
			return_from_discard(new_L.discarded)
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
			prompt(`Select an non-Dummy order of an upcoming type to place at ${format_area(area)}.`)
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
				logi(`Changed an order.`)
			} else {
				this._save(null, order)
			}
		} else {
			place_order(order, leader_location(L_NAPOLEON))
			this._complete(order, map_get(L.changes, L_NAPOLEON).removed)
			logi(`Changed an order.`)
		}
	}
	_undo(new_L) {
		var undo = map_get(new_L.changes, L_NAPOLEON)
		const area = leader_location(L_NAPOLEON)
		if (undo.placed !== null && undo.removed !== null) {
			remove_order(undo.placed)
			if (order_type(undo.placed) === current_order_type()) {
				place_order(undo.removed, area)
				map_delete(new_L.changes, L_NAPOLEON)
			}
		} else {
			place_order(undo.removed, area)
			map_delete(new_L.changes, L_NAPOLEON)
		}
	}
}

P.change_orders = script(`
	call_simul do_change_orders
	if (G.napoleon_change !== undefined) {
		call_active RUSSIA may_play_indecision { response_to: "nappy_order_change" }
		eval { delete G.napoleon_change }
	}
`)

P.do_change_orders = {
	_begin() {
		L.current_type = current_order_type()
		// Explicitly log order type when the order name is different from the phase name.
		log_h3(`Change Orders` + ((L.current_type === DEFEND || L.current_type === FORAGE) ? `– ${format_order_type(L.current_type)}` : ""))
		L.state = "select_next_leader"
		L.used_leaders = []
		L.changes = []
		if (!Array.isArray(G.active))
			L.eligible_leaders = all_leaders(A).filter(leader => can_change_order(leader))
	},
	_fork(L, player) {
		L.eligible_leaders = all_leaders(player).filter(leader => can_change_order(leader))
		if (L.eligible_leaders.length === 0) {
			log(`${ROLES[player]} did not change orders.`)
			L.A = -1
		}
	},
	states: {
		"select_next_leader": {
			on_begin() {
				L.eligible_leaders = all_leaders(A).filter(leader => can_change_order(leader))
			},
			on_prompt() {
				prompt(`Use leader abilties to change orders. (Available leaders: ${L.eligible_leaders.map(format_leader)})`)
				L.eligible_leaders.forEach(leader => {
					action_leader(leader)
					button_leader(leader)
				})
				button_pass()
			},
			on_leader_button(leader) { this.on_leader(leader) },
			on_leader(leader) {
				push_undo()
				goto_local_state(A, leader)
			},
		},
		[L_KUTUZOV]: new ChangeOrderTo(L_KUTUZOV, RALLY),
		[L_DE_TOLLY]: new ChangeOrderTo(L_DE_TOLLY, EVADE),
		[L_BAGRATION]: new ChangeOrderTo(L_BAGRATION, DEFEND),
		[L_CHICHAGOV]: new DiscardCardToPlace(L_CHICHAGOV, FORCED_MARCH),
		[L_NAPOLEON]: new NapoleonChange(),
		[L_DAVOUT]: new ChangeOrderTo(L_DAVOUT, MARCH),
		[L_SCHWARZENBERG]: new DiscardCardToPlace(L_SCHWARZENBERG, EVADE)
	},
	prompt() {
		if (L.eligible_leaders.length === 0) {
			prompt(`Change Orders: All done.`)
			button_confirm()
		} else {
			this.states[L.state].on_prompt()
		}
	},
	area(area) { this.states[L.state].on_area(area) },
	order(order) { this.states[L.state].on_order(order) },
	card(card) { this.states[L.state].on_card(card) },
	leader(leader) { this.states[L.state].on_leader_button(leader) },
	leader_button(leader) { this.states[L.state].on_leader_button(leader) },
	_undo(new_L) { this.states[new_L.state]._undo?.(new_L) },
	pass() {
		if (L.changes.length === 0)
			log(`${ROLES[A]} did not change orders.`)
		this.confirm()
	},
	confirm() {
		clear_undo()
		if (A === FRANCE && map_has(L.changes, L_NAPOLEON))
			G.napoleon_change = map_get(L.changes, L_NAPOLEON)
		end_simul()
	}
}

// === FIRST PLAYER ===
P.determine_first_player = script(`
	eval { log_h3("First Player") }
	if (L.type === COSSACK_RAID) {
		log "Russia goes first."
		set G.first_player RUSSIA
	} else {
		set G.first_player -1
		call check_first_player_preempt
		if (G.first_player === -1) {
			call_active initiative() choose_first_player
		}
	}
`)

// NOTE: Using a plain function since the conditions are mutually exclusive.
// Evasive Maneuvers is summer-only, while Energetic Leadership is winter-only.
// TODO: Fix annoying interrupt with Energetic Leadership.
P.check_first_player_preempt = function() {
	if (current_order_type() === FORCED_MARCH && can_play_event(C_EVASIVE_MANEUVERS)) {
		goto_active(RUSSIA, "may_play_evasive_maneuvers")
	} else if (can_play_event(C_ENERGETIC_LEADERSHIP)) {
		goto_active(FRANCE, "may_play_energetic_leadership")
	} else {
		end()
	}
}

P.choose_first_player = {
	_begin() {
		L.first_player = -1
	},
	inactive: "choose first player",
	prompt() {
		if (L.first_player === -1) {
			prompt(`Select who will execute the first ${format_order_type()} order this turn.`)
			button("russia")
			button("france")
		} else {
			prompt(`Chose ${ROLES[L.first_player]} to execute the first ${format_order_type()} order.`)
			button_confirm()
		}
	},
	russia() { this.choose(RUSSIA) },
	france() { this.choose(FRANCE) },
	choose(player) {
		push_undo()
		L.first_player = player
		log(`${ROLES[A]} chose ${ROLES[L.first_player]} to go first.`)
	},
	confirm() {
		push_undo()
		G.first_player = L.first_player
		end()
	}
}

// === SELECT NEXT ORDER ===
// Used in P.execute orders.
// eslint-disable-next-line no-unused-vars
function filter_executable_orders(type) {
	return G.orders_by_type[type].filter(order => {
		const player = order_owner(order)
		const area = order_location(order)
		if (!has_friendly_sp(player, area))
			return false

		switch(type) {
		case FORCED_MARCH:
		case MARCH:
			return has_any_sp_not_moved(player, area)
		case CAVALRY_PATROLS:
			return (has_cavalry(player, area) || has_cossack(player, area)) && valid_cavalry_patrols_targets(player, area).length > 0
		case EVADE:
			return has_battle(area)
			&& (!is_event_active(C_UNSUCCESSFUL_DISENGAGEMENT) || !set_has(event_keyword(C_UNSUCCESSFUL_DISENGAGEMENT, "cancelled"), order))
		case RALLY:
			return has_exhausted_sp(player, area)
		case COSSACK_RAID:
			return has_cossack(player, area) && get_all_adjacent(area).some(a => has_enemy_sp(player, a))
		}
	})
}

P.execute_next_order = {
	// L.orders
	prompt() {
		if (L.orders.length > 0) {
			prompt(`Select next ${format_order_type()} order to execute. (${area_list_or(L.orders.map(order_location))})`)
			L.orders.forEach(action_order)
		} else {
			prompt(`Execute ${format_order_type()} orders: All done.`)
			button_confirm()
		}
	},
	order(order) {
		push_undo()
		const area = order_location(order)
		remove_order(order)
		goto("order", { area })
	},
	confirm() {
		push_undo()
		end()
	}
}

P.order = script(`
	// L.area
	eval { log_h4(format_area(L.area), A) }
	call (order_state_name(current_order_type()) + "_order") { area: L.area }
	goto end_order
`)

P.end_order = {
	prompt() {
		prompt(`Execute ${order_type_name(current_order_type())} order: All done.`)
		button_confirm()
	},
	confirm() {
		push_undo()
		end()
	}
}

// === COMMON ORDER EXECUTION STATES ===
/* SELECT FORCE */
const NORMAL_MOVE = "move"
const EVADE_MOVE = "evade"
const RETREAT_MOVE = "retreat"

function current_move_type() {
	switch(phase()) {
	case FORCED_MARCH:
	case MARCH:
		return NORMAL_MOVE
	case EVADE:
		return EVADE_MOVE
	case PHASE_BATTLES_PHASE:
		return RETREAT_MOVE
	}
}

// Initialize trackers.
function movable_leaders(player, area) {
	return all_leaders(player).filter((leader) => {
		if (leader_location(leader) !== area)
			return false
		switch (current_move_type()) {
		case NORMAL_MOVE:
			return !has_leader_moved(leader)
		case EVADE_MOVE:
			return !is_event_active(C_UNEXPECTED_RETREAT) || leader === L_SCHWARZENBERG
		case RETREAT_MOVE:
			return true
		}
	})
}

function init_move(player, area) {
	G.move = {}
	if (current_move_type() === NORMAL_MOVE) {
		G.move.path = [ area ]
		if (has_enemy_sp(player, area)) {
			G.move.pinned = TRUE
			L.pinned = count_sps(opponent(player), area)
		}
	}
}

// Prompt helpers.
function num_leaders_selected_to_move() {
	return array_count(all_leaders(A), leader => is_leader_moving(leader))
}

function any_leader_selected_to_move() {
	return all_leaders(A).some(is_leader_moving)
}

function moving_leaders() {
	return all_leaders(A).filter(is_leader_moving)
}

function maximum_sps_selectable() {
	const base = any_leader_selected_to_move() ? count_sps(A, L.area) : 4
	switch (current_move_type()) {
	case NORMAL_MOVE:
		return G.move.pinned ? Math.max(0, base - L.pinned) : base
	case EVADE_MOVE:
		return base
	case RETREAT_MOVE:
		return count_sps(A, L.area)
	}
}

function prompt_select_force(action) {
	var msg

	if (any_leader_selected_to_move() || action === RETREAT_MOVE) {
		msg = `Select any or all leaders and SPs to ${action} from ${format_area(L.area)}.`
		msg += alexander_prompt()
		msg += platov_prompt()
	} else {
		msg = `Select up to 4 SPs (at least 1) to ${action} from ${format_area(L.area)}.`
	}

	if (count_moving_sps(L.area) === count_sps(A, L.area) && num_leaders_selected_to_move() < L.leaders.length)
		msg += ` Cannot willingly leave a leader behind with no SPs.`

	if (action === RETREAT_MOVE) {
		if (L.count > 4 && !any_leader_selected_to_move())
			msg += ` All SPs in the retreating force beyond the first four fresh SPs will be exhausted.`
		if (has_enemy_sp(L.destination)
			&& L.leaders.length === num_leaders_selected_to_move() && L.count === count_sps(A, L.area))
			msg += ` No valid retreat destination: MUST activate all leaders and SPs.`
	}

	prompt(msg)
}

function alexander_prompt() {
	if (set_has(L.leaders, L_ALEXANDER) && L.leaders.length > 1) {
		if (!is_leader_moving(L_ALEXANDER) && (L.leaders.length - num_leaders_selected_to_move() < 2))
			return ` ${format_leader(L_ALEXANDER)} may not be voluntarily left behind without another leader.`
		if (is_leader_moving(L_ALEXANDER))
			return ` ${format_leader(L_ALEXANDER)} MUST activate with another leader.`
	}
	return ""
}

function platov_prompt() {
	if (platov_restriction_applies())
		return ` ${format_leader(L_PLATOV)} may only command Cavalry and Cossack SPs.`
	return ""
}

// Selection or unselection of pieces.
function set_leader_moving(l) {
	const e = leader_entry(l)
	G.leaders[l] = pack_leader_entry(l, decode_leader_moved(e), 1, leader_location(l), decode_leader_strength(e), decode_leader_from(e))
}

function set_leader_not_moving(l) {
	const e = leader_entry(l)
	G.leaders[l] = pack_leader_entry(l, decode_leader_moved(e), 0, leader_location(l), decode_leader_strength(e), decode_leader_from(e))
}

function toggle_leader_moving(l) {
	const e = leader_entry(l)
	G.leaders[l] = pack_leader_entry(l, decode_leader_moved(e), 1 - is_leader_moving(l), leader_location(l), decode_leader_strength(e), decode_leader_from(e))
}

function select_sp_moving(sp) {
	activate_sp(sp, 1)
}

function unselect_sp_moving(sp) {
	deactivate_sp(sp, 1)
}

function activate_sp(sp, num = sp_num(sp)) {
	remove_sp_entry(sp, num)
	add_sp(sp_player(sp), sp_area(sp), sp_type(sp), num, sp_strength(sp), sp_from(sp), 1)
}

function deactivate_sp(sp, num = sp_num(sp)) {
	remove_sp_entry(sp, num)
	add_sp(sp_player(sp), sp_area(sp), sp_type(sp), num, sp_strength(sp), sp_from(sp), 0)
}

function activate_all_sps(player, area) {
	friendly_sps_at_area(player, area)?.forEach(sp => {
		if (!sp_moving(sp) || (current_move_type() !== NORMAL_MOVE || !has_sp_moved(sp)))
			activate_sp(sp)
	})
}

// Special restrictions on selection.
function platov_restriction_applies() {
	return A === RUSSIA && current_move_type() !== RETREAT_MOVE && num_leaders_selected_to_move() === 1 && is_leader_moving(L_PLATOV)
}

function can_platov_command(type) {
	return is_cavalry(type) || is_cossack(type)
}

function can_alexander_be_babysitted() {
	// Additional clarifications on the topic:
	// https://boardgamegeek.com/thread/3743026/fairly-basic-clarification-on-alexanders-stacking

	if (A !== RUSSIA || !is_leader_moving(L_ALEXANDER) || L.leaders.length <= 1)
		return true

	// Alexander may not move alone if there are other leaders in the area.
	if (is_leader_moving(L_ALEXANDER) && num_leaders_selected_to_move() === 1)
		return false

	// No leader may willingly leave Alexander behind without a handler.
	if (!is_leader_moving(L_ALEXANDER) && (L.leaders.length - num_leaders_selected_to_move() === 1))
		return false

	return true
}

function check_platov_restriction(area) {
	if (A !== RUSSIA || !is_leader_moving(L_PLATOV) || num_leaders_selected_to_move() > 1)
		return
	friendly_sps_at_area(A, area).forEach(sp => {
		if (sp_moving(sp) && (!is_cavalry(sp_type(sp)) && !is_cossack(sp_type(sp))))
			deactivate_sp(sp)
	})
}

function can_move_with_selection(action, max = maximum_sps_selectable()) {
	if (count_moving_sps(L.area) === count_sps(A, L.area) && num_leaders_selected_to_move() < L.leaders.length)
		return false

	switch (action) {
	case NORMAL_MOVE:
		return L.count > 0 && L.count <= max && can_alexander_be_babysitted()
		&& (
			!is_event_active(C_BAGRATIONS_RETREAT)
			|| L.area !== leader_location(L_BAGRATION)
			|| is_leader_moving(L_BAGRATION)
		)
	case EVADE_MOVE:
		return L.count > 0 && L.count <= max && can_alexander_be_babysitted()
	case RETREAT_MOVE:
		if (has_enemy_sp(A, L.destination))
			return L.leaders.length === num_leaders_selected_to_move() && L.count === count_sps(A, L.area)
		return (G.next_battle === undefined || L.count === count_sps(A, L.area)) && can_alexander_be_babysitted()
	}
	return false
}

P.select_force = {
	// L.area, L.destination?
	_begin() {
		L.leaders = movable_leaders(A, L.area)
		init_move(A, L.area)
		L.count = 0
	},
	inactive: "select a force",
	prompt() {
		const action = current_move_type()

		if (G.move?.pinned && L.pinned >= maximum_sps_selectable()) {
			prompt(`Cannot ${action}: all friendly SPs are pinned.`)
			button_pass()
			return
		}

		prompt_select_force(action)

		L.leaders.forEach(action_leader)

		friendly_sps_at_area(A, L.area)?.forEach(sp => {
			if (action === NORMAL_MOVE && has_sp_moved(sp))
				return

			if (sp_moving(sp)) {
				action_sp(sp)
			} else {
				if (platov_restriction_applies() && !can_platov_command(sp_type(sp)))
					return
				if (is_event_active(C_UNEXPECTED_RETREAT) && !is_austrian_sp(sp_type(sp)))
					return
				action_sp(sp)
			}
		})

		button("select_all",
			(phase() === PHASE_BATTLES_PHASE || has_friendly_leader(A, L.area) || count_sps(A, L.area) <= 4)
			&& (L.leaders.length > num_leaders_selected_to_move() && (L.leaders.length > 1 || !is_leader_moving(L_PLATOV)))
		)

		button(action, can_move_with_selection(action))
	},
	leader(leader) {
		push_undo()
		toggle_leader_moving(leader)
		check_platov_restriction(L.area)
		// check_infighting_and_intrigue_restriction()
	},
	sp(sp) {
		push_undo()
		if (sp_moving(sp)) {
			unselect_sp_moving(sp)
			--L.count
		} else {
			select_sp_moving(sp)
			++L.count
		}
	},
	select_all() {
		push_undo()
		for (let leader of L.leaders) {
			if (!is_leader_moving(leader))
				set_leader_moving(leader)
		}
		activate_all_sps(A, L.area)
		L.count = count_sps(A, L.area)
	},
	pass() {
		push_undo()
		log(`All friendly SPs are pinned.`)
		end()
	},
	move() { this.finish() },
	evade() { this.finish() },
	retreat() { this.finish() },
	finish() {
		push_undo()
		log_move_selection()
		end()
	}
}

function log_move_selection() {
	const verb = current_move_type()[0].toUpperCase() + current_move_type().substring(1) + "d"
	log(`${verb} from ${format_area(L.area)}`)
	for (let leader of moving_leaders()) {
		if (is_seniormost_leader(leader, L.area))
			logi(format_leader(leader))
		else
			log_only(A, format_i(format_leader(leader)))
	}
	for (let type of moving_sp_types_at_area(A, L.area)) {
		if (!has_friendly_leader(A, L.area))
			logii(`${count_moving_sps_of_type(A, type, L.area)} ${sp_type_name(type)}`)
		else
			log_only(A, format_ii(`${count_moving_sps_of_type(A, type, L.area)} ${sp_type_name(type)}`))
	}
}

// === FORCED MARCH & MARCH ORDERS ===
P.forced_march_order = function() {
	if (A === RUSSIA && hand_has(RUSSIA, C_BAGRATIONS_RETREAT) && can_play_event(C_BAGRATIONS_RETREAT))
		goto("may_play_bagrations_retreat", { area: L.area })
	else
		goto("forced_march", { area: L.area })
}

P.forced_march = script(`
	call select_force { area: L.area }
	call movement { area: L.area }
	if (A === FRANCE) {
		call exhausting_march_warn
		call_active RUSSIA may_play_exhausting_march
	}
	goto clear_movement
`)

P.forced_march_cleanup = function() {
	if (is_event_active(C_EVASIVE_MANEUVERS))
		delete_persistent_event(C_EVASIVE_MANEUVERS)
	if (G.move)
		delete G.move
	end()
}

// Used in P.march_order
// eslint-disable-next-line no-unused-vars
const MARCH_ORDER_EVENTS = array_sort([ C_FAST_MARCHING_1, C_FAST_MARCHING_2, C_PONIATOWSKIS_V_CORPS ])

P.march_order = script(`
	if (A === FRANCE && (hand_has(FRANCE, C_FAST_MARCHING_1) || hand_has(FRANCE, C_FAST_MARCHING_2))) {
		call may_play_fast_marching
	}
	call select_force { area: L.area }
	if (A === FRANCE && hand_has(FRANCE, C_PONIATOWSKIS_V_CORPS)) {
		call may_play_poniatowskis_v_corps
	}
	call movement { area: L.area }
	call clear_movement
	for L.event in MARCH_ORDER_EVENTS {
		if (is_event_active(L.event)) {
			eval { delete_persistent_event(L.event) }
		}
	}
`)

/* MOVEMENT */
// Used in P.movement
// eslint-disable-next-line no-unused-vars
function any_sps_selected_to_move(area) {
	return sps_at_area(area)?.some(sp => sp_moving(sp)) ?? false
}

P.movement = script(`
	if (any_sps_selected_to_move(L.area)) {
		set G.move.allowance (move_allowance(A, L.area))
		call move { area: L.area }
		if (post_move_exhaustion_events(A).length > 0) {
			call post_move_exhaustion
		}
	}
`)

P.clear_movement = function() {
	L.area ??= last_moved_area()
	leaders_at_area(A, L.area).forEach(leader => set_leader_not_moving(leader))
	sps_at_area(L.area)?.forEach(sp => {
		if (sp_moving(sp)) {
			remove_sp_entry(sp, sp_num(sp))
			add_sp(sp_player(sp), sp_area(sp), sp_type(sp), sp_num(sp), sp_strength(sp), sp_from(sp), 0)
		}
	})
	if (G.move)
		delete G.move
	end()
}

function last_moved_area() {
	return G.move.path[G.move.path.length - 1]
}

// Move distance
function order_movement_allowance(type) {
	return type === FORCED_MARCH ? 3 : 2
}

function movable_distance(player, area) {
	let limit = current_order_type() === FORCED_MARCH ? 2 : 1
	let has_horsey = friendly_sps_at_area(player, area)?.some(sp => {
		return !has_sp_moved(sp)
		&& (sp_type(sp) === FRESH_CAVALRY || sp_type(sp) === FRESH_COSSACK)
	})
	return has_horsey ? limit + 1 : limit
}

function is_move_possible(player, a, b) {
	return path_distance(a, b, NONE, false, player) <= movable_distance(player, a)
}

function maximum_move_allowance(player, area) {
	if (!map_has(G.sps, area))
		return 0
	for (let sp of friendly_sps_at_area(player, area)) {
		if (sp_moving(sp) && sp_type(sp) !== FRESH_CAVALRY && sp_type(sp) !== FRESH_COSSACK)
			return order_movement_allowance(current_order_type()) - 1
	}
	return order_movement_allowance(current_order_type())
}

// Used in P.movement.
// eslint-disable-next-line no-unused-vars
function move_allowance(player = A, area = last_moved_area()) {
	// Exhausted Horses supersedes 'Fast Marching'. My assumption is that Freezing Weather does the same since it has the same wording.
	// https://boardgamegeek.com/thread/3745296/fast-marching-and-exhausted-horses
	if (player === FRANCE && (is_event_active(C_EXHAUSTED_HORSES) || is_event_active(C_FREEZING_WEATHER)))
		return 1

	if (player === FRANCE && current_order_type() === MARCH && (is_event_active(C_FAST_MARCHING_1) || is_event_active(C_FAST_MARCHING_2)))
		return 2

	return maximum_move_allowance(player, area)
}

// Movement destination calculation.
function valid_move_destinations(current, allowance) {
	if (
		A === FRANCE
		|| (
			!is_event_active(C_EVASIVE_MANEUVERS)
			&& !is_event_active(C_BAGRATIONS_RETREAT)
			&& (!is_event_active(C_INFIGHTING_AND_INTRIGUE) || event_keyword(C_INFIGHTING_AND_INTRIGUE, "area") !== current)
		)
	) {
		// Exception to Pinning: If the pinning force has only a single SP and no leader,
		// the defending force may use that connection used by the attacker.
		if (has_battle(current) && is_defender(A, current) && (has_enemy_leader(A, current) || count_sps(opponent(A), current) > 1))
			return get_all_adjacent(current).filter(area => can_enter(A, area) && !has_enemy_used_connection(A, current, area))
		else
			return get_all_adjacent(current).filter(area => can_enter(A, area))
	}

	var final_destinations = []
	// RU #4 Evasive Maneuvers: Russia may not end moves in, or adjacent to, areas with French SPs.
	if (A === RUSSIA && is_event_active(C_EVASIVE_MANEUVERS)) {
		final_destinations.push(...areas_in_radius(A, current, allowance, (area) => {
			return can_enter(A, area) && !has_enemy_sp(A, area) && !has_friendly_sp_adjacent(opponent(A), area)
		}))
	}
	// RU #6 Bagration's Retreat: All forces using it MUST move to the destination.
	else if (A === RUSSIA && is_event_active(C_BAGRATIONS_RETREAT)) {
		final_destinations.push(event_keyword(C_BAGRATIONS_RETREAT, "destination"))
	}
	// FR #8 Infighting & Intrigue: Russian leaders may only execute a Forced March order if they end in a French-occupied area.
	else if (A === RUSSIA && is_event_active(C_INFIGHTING_AND_INTRIGUE) && event_keyword(C_INFIGHTING_AND_INTRIGUE, "area") === current) {
		final_destinations.push(...areas_in_radius(A, current, allowance, (area => can_enter(A, area) && has_enemy_sp(A, area))))
	}

	return get_all_adjacent(current).filter(area =>  {
		return can_enter(A, area)
		&& (final_destinations.length === 0 || final_destinations.some(dest => path_distance(area, dest) <= allowance - 1))
	})
}

function could_end_movement() {
	if (G.move.path.length <= 1)
		return false
	if (A === FRANCE)
		return true
	if ((is_event_active(C_EVASIVE_MANEUVERS) && has_friendly_sp_adjacent(opponent(A), last_moved_area()))
		|| (is_event_active(C_BAGRATIONS_RETREAT) && last_moved_area() !== event_keyword(C_BAGRATIONS_RETREAT, "destination"))
		|| (is_event_active(C_INFIGHTING_AND_INTRIGUE) && !has_enemy_sp(A, last_moved_area())))
		return false
	return true
}

P.move = {
	prompt() {
		if (G.move.allowance > 0) {
			prompt(`Select destination to move (${G.move.allowance} remaining MPs).`)
			valid_move_destinations(last_moved_area(), G.move.allowance).forEach(action_area)
			button_done(could_end_movement())
		} else {
			prompt(`Move force: All done.`)
			button_done()
		}
	},
	area(area) {
		push_undo()
		logi(`to ${format_area(area)}`)
		call("do_movement", { from: last_moved_area(), to: area })
	},
	_resume() {
		G.move.allowance = Math.max(0, G.move.allowance - 1)
	},
	done() {
		push_undo()
		end()
	}
}

P.moscow_bonus_vp = function() {
	log(`France occupied ${format_area(S_MOSCOW)}.`)
	G.has_france_occupied_moscow = TRUE
	increase_vp(FRANCE, 5)
	if (!check_sudden_death())
		end()
}

// Used in P.do_movement.
// eslint-disable-next-line no-unused-vars
const EVENTS_APPLIED_DURING_MOVEMENT = [ C_PRIDE_AND_HESITATION, C_HOLY_MOTHER_RUSSIA_FR, C_DISORDERLY_MARCH ]

P.do_movement = script(`
	set L.city_ablaze (could_play_city_ablaze(L.from, L.to))
	set L.mt (current_move_type())

	// If the destination is a VP area, increase VP.
	if (is_vp_area(L.to) && !is_friendly_controlled(A, L.to) && !has_enemy_sp(A, L.to)) {
		if (A === FRANCE && L.to === S_MOSCOW && is_moscow_bonus_vp()) {
			call moscow_bonus_vp
		}
		eval { increase_vp(A, area_vp(L.to)) }
	}

	// Check events that might cause VP shifts.
	if (L.mt === NORMAL_MOVE) {
		for L.card in EVENTS_APPLIED_DURING_MOVEMENT {
			if (can_apply_event(L.card)) {
				eval { apply_event(L.card) }
			}
		}
	}

	// If this move triggers/reinforces a battle, the player should confirm it.
	if (has_enemy_sp(A, L.to)) {
		call confirm_battle { area: L.to }
		if (L.mt === NORMAL_MOVE) {
			set G.move.allowance 0
		}
	}

	// Do the actual movement.
	call perform_movement { from: L.from, to: L.to }

	// If the previous area was a VP area that was abandoned, subtract VP.
	if (is_vp_area(L.from) && !is_friendly_controlled(A, L.from)) {
		log (format_area(L.from) + " abandoned!")
		eval { decrease_vp(A, area_vp(L.from)) }
	}

	// Check if the player might need to determine seniority among equally-ranked leaders.
	if (needs_to_determine_seniority(A, L.to)) {
		call determine_seniority { area: L.to }
	}

	// Warn the player that their opponent needs to remove a depot.
	if (!has_enemy_sp(A, L.to) && has_enemy_depot(A, L.to)) {
		call remove_depot_warn { area: L.to }
	}

	// Confirm player switch for Russia to play RU #20 City Ablaze!
	if (L.city_ablaze) {
		if (A === FRANCE) {
			call city_ablaze_warn
		}
		call_active RUSSIA may_play_city_ablaze { info: (A === FRANCE ? L.to : L.from) }
	}

	// Remove enemy depot.
	if (!has_enemy_sp(A, L.to) && has_enemy_depot(A, L.to)) {
		call_opponent remove_depot { area: L.to }
	}

	// Check if any of the events triggered a sudden death victory.
	eval { check_sudden_death() }
`)

P.perform_movement = function() {
	// Movement
	for (let leader of moving_leaders())
		move_leader(leader, L.to, L.from)
	for (let sp of friendly_sps_at_area(A, L.from)) {
		if (sp_moving(sp))
			move_sp(A, L.from, L.to, sp_type(sp), sp_num(sp), sp_strength(sp), sp_from(sp), sp_moving(sp))
	}
	if (G.move?.path)
		G.move.path.push(L.to)

	if (has_battle(L.from) && !has_friendly_sp(A, L.from))
		end_battle(L.from)

	if (has_enemy_sp(A, L.to)) {
		if (!has_battle(L.to)) {
			log(`Battle declared at ${format_area(L.to)}.`)
			init_battle(L.to)
		} else {
			log(`Joined battle at ${format_area(L.to)}.`)
		}
	}

	end()
}

P.confirm_battle = {
	// L.area
	prompt() {
		if (has_battle(L.area))
			prompt(`This force will join the battle at ${format_area(L.area)}. Confirm move?`)
		else
			prompt(`This move may trigger a battle. Confirm move?`)
		button_confirm()
	},
	confirm() {
		push_undo()
		end()
	}
}

/* DETERMINE SENIORITY */
function leaders_with_highest_seniority(player, area) {
	let seniormost = [], max = 0
	for (let leader of leaders_at_area(player, area)) {
		if (leader_seniority(leader) > max) {
			set_clear(seniormost)
			max = leader_seniority(leader)
		}
		if (leader_seniority(leader) >= max)
			set_add(seniormost, leader)
	}
	return seniormost
}

// Used in P.do_movement.
// eslint-disable-next-line no-unused-vars
function needs_to_determine_seniority(player, area) {
	let seniormost = leaders_with_highest_seniority(player, area)
	return seniormost.length > 1 && seniormost.some(is_leader_moving)
}

P.determine_seniority = {
	// L.area
	_begin() {
		L.leaders = leaders_with_highest_seniority(A, L.area)
	},
	inactive: "determine the commanding leader",
	prompt() {
		prompt(`Choose leader of combined force: ${array_join_or(L.leaders.map(format_leader))}.`)
		L.leaders.forEach(leader => {
			action_leader(leader)
			button_leader(leader)
		})
	},
	leader_button(leader) { this.leader(leader) },
	leader(leader) {
		push_undo()
		// Index of the seniormost leader. (G.seniority[A] is a priority list)
		let ix = G.seniority[A].findIndex(leader => leader_location(leader) === L.area)
		if (ix !== G.seniority[A].indexOf(leader)) {
			array_delete_item(G.seniority[A], leader)
			array_insert(G.seniority[A], ix, leader)
		}
		end()
	}
}

/* WARN DEPOT REMOVAL */
P.remove_depot_warn = {
	// L.area
	prompt() {
		prompt(`${ROLES[opponent(A)]} needs to remove a depot from ${format_area(L.area)}. Confirm move?`)
		button_confirm()
	},
	confirm() {
		push_undo()
		end()
	}
}

/* POST-MOVE EXHAUSTION */
function post_move_exhaustion_events(player) {
	let type = current_order_type()
	let events = []

	if (is_event_active(C_EXTREME_WEATHER_RU))
		set_add(events, C_EXTREME_WEATHER_RU)

	// If both FR #1 and FR #2 are played, only one has effect.
	// See https://boardgamegeek.com/thread/3772053/double-hard-marshing
	if (player === FRANCE && type === FORCED_MARCH) {
		if (is_event_active(C_HARD_MARCHING_1))
			set_add(events, C_HARD_MARCHING_1)
		else if (is_event_active(C_HARD_MARCHING_2))
			set_add(events, C_HARD_MARCHING_2)
	}

	//  If both FR #9 and FR #10 are played, only one has effect.
	// If both are played, only one has effect. (No official ruling, but keeping consistent with Hard Marching)
	if (player === FRANCE && type === MARCH) {
		if (is_event_active(C_FAST_MARCHING_1))
			set_add(events, C_FAST_MARCHING_1)
		else if (is_event_active(C_FAST_MARCHING_2))
			set_add(events, C_FAST_MARCHING_2)
	}

	if (type === MARCH && is_event_active(C_EXTREME_WEATHER_FR))
		set_add(events, C_EXTREME_WEATHER_FR)

	return events
}

function has_fresh_moving_sp(player = A, area = last_moved_area()) {
	return friendly_sps_at_area(player, area)?.some(sp => sp_moving(sp) && is_fresh_sp_type(sp_type(sp))) ?? false
}

function has_moving_fresh_cavalry_sp(player = A, area = last_moved_area()) {
	return friendly_sps_at_area(player, area)?.some(sp => sp_moving(sp) && sp_type(sp) === FRESH_CAVALRY) ?? false
}

P.post_move_exhaustion = {
	_begin() {
		L.events = post_move_exhaustion_events(A)
		L.event = L.events.shift()
	},
	prompt() {
		if (L.event > 0) {
			if (has_fresh_moving_sp()) {
				prompt_card(`Exhaust an SP in the moving force.`, L.event)

				const from = G.move.path[G.move.path.length - 2]

				if (L.event === C_EXTREME_WEATHER_RU && has_moving_fresh_cavalry_sp(A, last_moved_area())) {
					exhaust_actions(A, last_moved_area(), [ FRESH_CAVALRY ], move_strength(), from, 1)
					return
				}

				exhaust_actions(A, last_moved_area(), FRESH_SP_TYPES, move_strength(), from, 1)
			} else {
				prompt_card(`No fresh SPs in the moving force.`, L.event)
				button_confirm()
			}
		} else {
			prompt(`Assign exhaustion — All done.`)
			button_done()
		}
	},
	sp(sp) {
		push_undo()
		exhaust_sp(sp)
		log_card(L.event)
		logi(`Exhausted`)
		log_masked(A, format_ii(`1 ${sp_type_name(sp_type(sp))}`), format_ii(`1 fresh SP`))
		if (L.event === C_FAST_MARCHING_1 || L.event === C_FAST_MARCHING_2)
			delete_persistent_event(L.event)
		L.event = L.events.shift() ?? -1
	},
	confirm() {
		push_undo()
		log(`${format_card(L.event)}`)
		logi(`Exhausted`)
		logii(`Nothing`)
		L.event = L.events.shift() ?? -1
	},
	done() {
		push_undo()
		end()
	}

}

// === CAVALRY PATROLS ===
function is_valid_cavalry_patrols_target(player, area) {
	return has_enemy_sp(player, area) || has_enemy_order(player, area)
}

function valid_cavalry_patrols_targets(player, area = L.origin) {
	let areas = []
	if (is_valid_cavalry_patrols_target(player, area))
		set_add(areas, area)
	get_all_adjacent(area)?.forEach(adj => {
		if (is_valid_cavalry_patrols_target(player, adj))
			set_add(areas, adj)
	})
	return areas
}

function build_cavalry_patrols_view(player, area) {
	var cavalry_patrols = { leaders: [], sps: [], orders: [] }
	log(`Revealed ${format_area(area)}:`)
	if (has_enemy_leader(player, area)) {
		logi("Leaders")
		for (let leader of leaders_at_area(opponent(player), area)) {
			set_add(cavalry_patrols.leaders, leader)
			logii(format_leader(leader))
		}
	}
	if (has_enemy_sp(player, area)) {
		logi("SPs")
		for (let sp of enemy_sps_at_area(player, area))
			set_add(cavalry_patrols.sps, sp)
		for (let type of sp_types_at_area(opponent(player), area))
			logii(`${count_sps_of_type(opponent(player), type, area)} ${sp_type_name(type)}`)
	}
	if (has_enemy_order(player, area)) {
		logi("Orders")
		for (let order of orders_at_area(opponent(player), area)) {
			set_add(cavalry_patrols.orders, order)
			logii(order_type_name(order_type(order)))
		}
	}
	return cavalry_patrols
}

P.begin_cavalry_patrols_events = function() {
	goto_active(RUSSIA, "may_play_flying_columns")
}

P.cavalry_patrols_order = script(`
	if (A === RUSSIA && hand_has(A, C_CONFUSED_RETREAT)) {
		call may_play_confused_retreat
	}
	goto cavalry_patrols { area: L.area }
`)

P.cavalry_patrols = script(`
	call cavalry_patrols_designate { origin: L.area }
	goto cavalry_patrols_reveal { area: L.$ }
`)

P.cavalry_patrols_designate = new DesignateArea(
	"Reveal all SPs, leaders, and orders at {S}.",
	`designate cavalry patrols target`,
	valid_cavalry_patrols_targets,
	true,
	true
)

// TODO: Better client-side support & add cavalry patrols view.
P.cavalry_patrols_reveal = {
	// L.area
	_begin() {
		clear_undo()
		L.cavalry_patrols = build_cavalry_patrols_view(A, L.area)
	},
	prompt() {
		prompt(`Inspecting ${format_area(L.area)}.`)
		// V.cavalry_patrols = L.cavalry_patrols
		button_confirm()
	},
	confirm() {
		push_undo()
		end()
	}
}

P.end_cavalry_patrols_events = function() {
	goto_active(FRANCE, "may_play_good_leadership")
}

// === EVADE ===
P.begin_evade_events = function() {
	goto_active(RUSSIA, "do_begin_evade_events")
}

P.do_begin_evade_events = new PlayEvents([ C_UNEXPECTED_RETREAT, C_CAVALRY_SCREENING ], "before executing Evade order")

P.evade_order = script(`
	set L.evader A
	if (L.evader === FRANCE && hand_has(FRANCE, C_TOUGH_REARGUARD)) {
		call may_play_tough_rearguard
	}
	if (L.evader === RUSSIA && can_play_event(C_UNSUCCESSFUL_DISENGAGEMENT)) {
		call_active FRANCE may_play_unsuccessful_disengagement { info: L.area }
	}
	if (A === FRANCE || !is_event_active(C_UNSUCCESSFUL_DISENGAGEMENT) || event_keyword(C_UNSUCCESSFUL_DISENGAGEMENT, "area") !== L.area) {
		call_active L.evader evade { area: L.area }
	}
`)

P.evade = script(`
	set L.evader A
	call select_evade_destination { area: L.area }
	set L.destination L.$
	eval { delete L.$ }
	if (L.destination > -1) {
		call select_force { area: L.area }
		// TO CHECK: Can Russia get completely eliminated with Tough Rearguard if they have no fresh SPs?
		if (can_apply_event(C_TOUGH_REARGUARD)) {
			call_active RUSSIA resolve_event { card: C_TOUGH_REARGUARD, area: L.area }
		}
		if (has_enemy_sp(L.evader, L.area) && count_moving_sps(L.area) === count_sps(L.evader, L.area)) {
			call evade_pursuit { evader: L.evader, area: L.area }
		}
		if (!has_fresh_sp(L.evader, L.area)) {
			call_active L.evader eliminate_all_sps { area: L.area }
		}
		if (has_friendly_sp(L.evader, L.area)) {
			call do_movement { from: L.area, to: L.destination }
			call clear_movement { area: L.destination }
			call increase_devastation { area: L.area }
		}
		if (!has_friendly_sp(L.evader, L.area) && has_friendly_depot(L.evader, L.area)) {
			call remove_depot { area: L.area }
			call discard_card
		}
	}
`)

/* SELECT EVADE DESTINATION */
function evade_destinations(player, area) {
	var destinations = retreat_destinations(player, area)
	if (destinations.length > 0)
		return destinations
	// Fallback to handle edge cases where a force has a retreat destination,
	// but is unable to trace a path to a depot because a cluster of areas is encircled.
	get_all_adjacent(area)?.forEach(adj => {
		if (!has_enemy_sp(player, adj) && !has_enemy_used_connection(player, area, adj) && can_enter(player, adj))
			set_add(destinations, adj)
	})
	return destinations
}

P.select_evade_destination = {
	_begin() {
		// L.area
		L.areas = evade_destinations(A, L.area)
	},
	inactive: "select evade destination",
	prompt() {
		if (L.areas.length > 0) {
			prompt(`Select destination to evade from ${format_area(L.area)}. (${area_list_or(L.areas)})`)
			L.areas.forEach(action_area)
		} else {
			prompt(`No valid destinations for evade from ${format_area(L.area)}.`)
			button_confirm()
		}
	},
	area(area) {
		push_undo()
		end(area)
	},
	confirm() {
		push_undo()
		log(`No valid evade destinations.`)
		end(-1)
	}
}

/* PURSUIT */
P.evade_pursuit = script(`
	// L.evader, L.area
	call pursuit_warn { area: L.area }
	call_simul pursuit { pursuer: opponent(L.evader), area: L.area }
	active L.evader
	if (L.$ === L.evader) {
		log "Pursuit inconclusive!"
	} else {
		log (ROLES[L.evader] + " must exhaust 1 SP.")
		if (can_apply_event(C_WELL_DISCIPLINED_RETREAT)) {
			goto apply_event { card: C_WELL_DISCIPLINED_RETREAT }
		} else {
			goto exhaust_sp { area: L.area, strength: null, moving: 1 }
		}
	}
`)

P.pursuit_warn = {
	// L.area
	prompt() {
		prompt(`You have not left a rearguard at ${format_area(L.area)}. Confirm pursuit?`)
		button_confirm()
	},
	confirm() {
		clear_undo()
		end()
	}
}

/* ANNIHILATION */
P.eliminate_all_sps = {
	// L.area
	inactive: "eliminate all SPs",
	prompt() {
		if (!L.has_eliminated) {
			prompt(`No more fresh SPs at: eliminate all friendly SPs at ${format_area(L.area)}.`)
			button_eliminate()
		} else {
			prompt(`Eliminate all SPs: All done.`)
			button_done()
		}
	},
	eliminate() {
		push_undo()
		const count = count_sps(A, L.area)
		log(`${ROLES[A]} has no more fresh SPs.`)
		log(`Eliminated all SPs at ${format_area(L.area)}.`)
		eliminate_all_sps(A, L.area)
		L.has_eliminated = 1
		if (has_battle(L.area) && phase() !== PHASE_BATTLES_PHASE)
			end_battle(L.area)
		call("resolve_elimination_penalties", { area: L.area, count })
	},
	done() {
		push_undo()
		end()
	}
}

P.resolve_elimination_penalties = script(`
	if (has_friendly_leader(A, L.area)) {
		call eliminate_leader { area: L.area }
	}
	if (phase() === PHASE_BATTLES_PHASE) {
		call shift_initiative { in_favor_of: opponent(A), amount: 1 }
	} else {
		call shift_vp { in_favor_of: opponent(A), amount: L.count }
	}
	log ""
`)

// === BATTLES ===
const NUM_BATTLE_TYPES = 3
const BATTLES_WITHOUT_LEADERS = 0
const BATTLES_WHERE_ONE_SIDE_HAS_LEADER = 1
const BATTLES_WHERE_BOTH_SIDES_HAVE_LEADERS = 2

function new_battle() {
	return {
		attacker: { player: -1, losses: 0, eliminated: 0 },
		defender: { player: -1, losses: 0, eliminated: 0, defend: false },
		events: []
	}
}

function init_battle(area, attacker = A) {
	map_set(G.battles, area, new_battle())
	attacker_data(area).player = attacker
	defender_data(area).player = opponent(attacker)
	update_player_from(defender(area), area, area)
}

function end_battle(area = G.battle) {
	map_delete(G.battles, area)
}

function has_battle(area = G.battle) {
	return map_has(G.battles, area)
}

function battle_entry(area = G.battle) {
	return map_get(G.battles, area, null)
}

function attacker_data(area = G.battle) {
	return battle_entry(area)?.attacker ?? null
}

function defender_data(area = G.battle) {
	return battle_entry(area)?.defender ?? null
}

function attacker(area = G.battle) {
	return attacker_data(area)?.player ?? -1
}

function defender(area = G.battle) {
	return defender_data(area)?.player ?? -1
}

function is_attacker(player = A, area = G.battle) {
	return player > -1 && attacker(area) === player
}

function is_defender(player = A, area = G.battle) {
	return player > -1 && defender(area) === player
}

function player_battle_data(player = A, area = G.battle) {
	return is_attacker(player, area) ? attacker_data(area) : defender_data(area)
}

function has_enemy_used_connection(player, area, from) {
	return enemy_sps_at_area(player, area)?.some(sp => sp_from(sp) === from) ?? false
}

function add_battle_event(event, area = G.battle) {
	set_add(battle_entry(area).events, event)
}

function remove_battle_event(event, area = G.battle) {
	set_delete(battle_entry(area).events, event)
}

function is_battle_event_active(event, area = G.battle) {
	return set_has(battle_entry(area).events, event)
}

function battle_event_data(event) {
	return player_battle_data(card_owner(event))?.[event_state(event)] ?? null
}

function does_battle_event_have_effect(event, area = G.battle) {
	if (phase() !== PHASE_BATTLES_PHASE || !is_battle_event_active(event, area))
		return false

	switch(event) {
	case C_IDLE_RESERVES:
		return !is_battle_event_active(C_THE_IMPERIAL_GUARD)
	case C_OUTFLANKING_RU:
		return !is_battle_event_active(C_DELAYED_FORCES_FR) && !is_battle_event_active(C_THE_OLD_GUARD)
	case C_INFANTRY_SQUARES_RU:
		return !is_battle_event_active(C_COMBINED_ARMS)
	case C_OUTFLANKING_FR_1:
	case C_OUTFLANKING_FR_2:
		return !is_battle_event_active(C_POOR_COORDINATION_RU)
		&& !is_battle_event_active(C_FORTIFICATIONS)
		&& !is_battle_event_active(C_DELAYED_FORCES_RU)
	}

	return true
}

function count_connections_used(player, area = G.battle) {
	return all_player_from(player, area).length
}

function has_defend_order(player = defender(), area = G.battle) {
	return defender() === player && player_battle_data(player, area)?.defend
}

function battle_winner(area = G.battle) {
	return battle_entry(area)?.winner ?? NONE
}

function battle_loser(area = G.battle) {
	let winner = battle_winner(area)
	return winner > NONE ? opponent(winner) : NONE
}

function is_tied_battle(area = G.battle) {
	return battle_entry(area)?.tied ?? false
}

function increment_eliminated(player, area = G.battle) {
	player_battle_data(player, area).eliminated++
}

function decrement_eliminated(player, area = G.battle) {
	player_battle_data(player, area).eliminated--
}

/* BATTLES PHASE */
P.battles_phase = script(`
	eval { log_h2("Battles") }
	call change_orders
	call_active (initiative()) resolve_battles
	goto clear_movement_flags
`)

function battle_bucket(area) {
	const att = attacker(area), def = defender(area)
	if (has_friendly_leader(att, area) && has_friendly_leader(def, area))
		return BATTLES_WHERE_BOTH_SIDES_HAVE_LEADERS
	if (has_friendly_leader(att, area) || has_friendly_leader(def, area))
		return BATTLES_WHERE_ONE_SIDE_HAS_LEADER
	return BATTLES_WITHOUT_LEADERS
}

function sort_battles_by_type() {
	var battles = new_array_fill(NUM_BATTLE_TYPES, () => [])
	map_for_each(G.battles, (area) => set_add(battles[battle_bucket(area)], area))
	return battles
}

function update_battle_list() {
	if (L.battles !== undefined && G.next_battle === undefined) {
		while (L.type < BATTLES_WHERE_BOTH_SIDES_HAVE_LEADERS) {
			if (L.battles[L.type].length > 0)
				break
			++L.type
		}
	} else {
		L.battles = sort_battles_by_type()
		L.type = L.battles.findIndex(battle_list => battle_list.length > 0)
	}
}

P.resolve_battles = {
	_begin() {
		log_h3("Resolve Battles")
		update_battle_list()
	},
	prompt() {
		if (L.type === NONE) {
			prompt(`No battles to execute this turn.`)
			button_confirm()
		} else if (G.next_battle !== undefined) {
			prompt(`Select next battle that MUST be resolved now: ${format_area(G.next_battle)}.`)
			action_area(G.next_battle)
		} else if (L.battles.every(list => list.length === 0)) {
			prompt(`Execute battles: All done.`)
			button_done()
		} else {
			var msg = `Pick next battle where `
			if (L.type === BATTLES_WITHOUT_LEADERS)
				msg += `neither side has leaders.`
			else if (L.type === BATTLES_WHERE_ONE_SIDE_HAS_LEADER)
				msg += `only one side has a leader.`
			else
				msg += `both sides have leaders.`

			prompt(`${msg} (${area_list_or(L.battles[L.type])})`)
			L.battles[L.type].forEach(action_area)
		}
	},
	area(area) {
		push_undo()
		if (G.next_battle !== undefined)
			delete G.next_battle
		G.battle = area
		set_delete(L.battles[L.type], area)
		log_h4(format_area(G.battle), attacker())
		log()
		call("battle")
	},
	_resume() {
		update_battle_list()
	},
	confirm() {
		push_undo()
		log(`No battles to execute this turn.`)
		end()
	},
	done() {
		push_undo()
		end()
	}
}

/* BATTLE */
function is_eliminated_early(player) {
	return !has_fresh_sp(player, G.battle)
}

// Used in P.battle.
// eslint-disable-next-line no-unused-vars
function player_eliminated_early() {
	const ru = is_eliminated_early(RUSSIA), fr = is_eliminated_early(FRANCE)
	if (ru === fr)
		return NONE
	else if (ru)
		return RUSSIA
	return FRANCE
}

P.battle = script(`
	if (player_eliminated_early() > NONE) {
		call_active (player_eliminated_early()) eliminate_all_sps
		goto end_battle
	}
	// TODO: Handle Fortifications event.
	call reveal_defend_orders
	call play_battle_events
	call calculate_combat_value
	call roll_battle_die
	call check_battle_table
	call_simul assign_battle_losses
	if (any_end_battle_events()) {
		call end_battle_events
	}
	call determine_battle_winner
	if (is_pursuit()) {
		call battle_pursuit
	}
	goto end_battle
`)

P.end_battle = script(`
	call battle_vp_initiative_shifts
	if (can_apply_event(C_THE_IMPERIAL_GUARD)) {
		call_active FRANCE apply_event { C_THE_IMPERIAL_GUARD }
	}
	call_active (battle_loser()) post_battle_resolution
	if (any_post_battle_card_draws()) {
		call battle_draw_card_to_hand
	}
	call increase_devastation_auto { area: G.battle }
	goto cleanup_battle
`)

/* PLAY BATTLE EVENTS */
P.play_battle_events = script(`
	call_simul commit_battle_events
	if (is_battle_event_active(C_THE_IMPERIAL_GUARD)) {
		call_active RUSSIA may_play_indecision { response_to: "the_imperial_guard" }
	}
	if (is_battle_event_active(C_CONFUSING_ORDERS)) {
		call_active FRANCE resolve_event { card: C_CONFUSING_ORDERS }
	}
	call execute_battle_events
`)

// Commit battle events.
function max_battle_events_playable(player, area = G.battle) {
	switch (seniormost_leader(player, area)) {
	case L_NAPOLEON: return 4
	case L_DE_TOLLY:
	case L_BAGRATION:
	case L_DE_BEAUHARNAIS:
	case L_DAVOUT:
		return 3
	case L_KUTUZOV:
	case L_TORMASOV:
	case L_WITTGENSTEIN:
	case L_CHICHAGOV:
	case L_SCHWARZENBERG:
		return 2
	default: return 1
	}
}

function count_battle_cards_in_hand(player) {
	return array_count(hand(player), card => is_dummy(card) || is_battle_event(card))
}

P.commit_battle_events = {
	_begin() {
		G.committed_cards = [[], []]
		L.selected = []
	},
	_fork(L, player) {
		L.max = max_battle_events_playable(player)
		L.in_hand_count = count_battle_cards_in_hand(player)
	},
	inactive: "play battle events",
	prompt() {
		if (L.in_hand_count > 0 && G.committed_cards[A].length < L.max) {
			prompt(`You may play any battle cards, or a dummy.`)
			hand(R).forEach(card => {
				if (is_dummy(card) || (is_battle_event(card) && can_play_event(card)))
					action_card(card)
			})
		} else {
			prompt(`Play battle events: All done.`)
		}
		G.committed_cards[A].forEach(action_card)
		button_undo(G.committed_cards[A].length > 0)
		button_done()
	},
	card(card) {
		if (set_has(G.committed_cards[A], card))
			this.uncommit_card(card)
		else
			this.commit_card(card)
	},
	commit_card(card) {
		L.selected.push(card)
		remove_card_from_hand(card)
		commit_card(card)
		--L.in_hand_count
	},
	uncommit_card(card) {
		array_delete_item(L.selected, card)
		add_to_hand(card)
		uncommit_card(card)
		++L.in_hand_count
	},
	undo() {
		this.uncommit_card(L.selected.pop())
	},
	done() {
		delete L.selected
		end_simul()
	},
	_end() {
		for_each_player(player => {
			log(ROLES[player])
			if (G.committed_cards[player].length === 0) {
				logi("Nothing")
				return
			}
			G.committed_cards[player].forEach(card => {
				logi(format_card(card))
				if (!is_dummy(card)) {
					add_battle_event(card)
					set_add(G.played_cards[player], card)
				}
			})
			if (set_has(G.committed_cards[player], dummy(player)))
				return_dummy(player)
			clear_committed_cards(player)
		})
	}
}

// Used in P.execute_battle_events.
// eslint-disable-next-line no-unused-vars
const REQUIRES_OPPONENT_ACTION = array_sort([
	C_OUTFLANKING_RU, C_DELAYED_FORCES_RU, C_TREACHEROUS_ALLIES,
	C_OUTFLANKING_FR_1, C_OUTFLANKING_FR_2, C_DELAYED_FORCES_FR
])

P.execute_battle_events = script(`
	call_simul implement_battle_events
	// Since cards are sorted by id, France will resolve first.
	for L.card in REQUIRES_OPPONENT_ACTION {
		if (does_battle_event_have_effect(L.card)) {
			call_active (opponent(card_owner(L.card))) resolve_event { card: L.card }
		}
	}
`)

P.implement_battle_events = {
	_fork(L, player) {
		L.events = G.played_cards[player].slice()
	},
	prompt() {
		if (L.events.length > 0) {
			prompt(`Select next battle event to execute. (${array_join_or(L.events.map(format_card))})`)
			L.events.forEach(action_card)
		} else {
			prompt(`Execute battle events: All done.`)
			button_done()
		}
	},
	card(card) {
		push_undo()
		set_delete(L.events, card)
		call("event", { card })
	},
	done() {
		log()
		end_simul()
	}
}

/* REVEAL DEFEND ORDERS */
P.reveal_defend_orders = script(`
	if (has_order(defender(), G.battle)) {
		call_active (defender()) defend
	} else {
		log "No Defend orders."
	}
	log ""
`)

P.defend = {
	_begin() {
		L.has_defend_order = has_order_of_type(A, DEFEND, G.battle)
		L.reduction = can_apply_event(C_FORTIFICATIONS) ? 2 : 1
	},
	inactive: "choose to reveal a Defend order",
	prompt() {
		if (L.has_defend_order) {
			prompt(`You may reveal a Defend order to reduce losses taken by ${L.reduction}.`)
			orders_at_area(A, G.battle).filter(order => order_type(order) === DEFEND).forEach(action_order)
			button_confirm()
		} else {
			prompt(`You do not have a Defend order at ${format_area(G.battle)}.`)
			button_pass()
		}
	},
	order(order) {
		push_undo()
		remove_order(order)
		player_battle_data(A, G.battle).defend = 1
		log(`Revealed Defend order.`)
		logi(`-${L.reduction} losses.`)
		end()
	},
	confirm() { this.order(orders_at_area(A, G.battle).find(order => order_type(order) === DEFEND)) },
	pass() {
		push_undo()
		log(`Did not reveal Defend order.`)
		end()
	}
}

/* CALCULATE COMBAT VALUE */
const INFANTRY_LIMITED_BATTLE_EVENTS = [
	{ card: C_INFERIOR_GUNPOWDER, player: RUSSIA, num: 8, x: 0.5 },
	{ card: C_KONSTANTINES_CORPS, player: RUSSIA, num: 3, x: 2 },
	{ card: C_COMBINED_ARMS, player: FRANCE, num: 3, x : 2 },
	{ card: C_NEYS_III_CORPS, player: FRANCE, num: 3, x : 2 },
	{ card: C_EUGENES_IV_CORPS, player: FRANCE, num: 3, x : 2 },
	{ card: C_SAINT_CYRS_VI_CORPS, player: FRANCE, num: 2, x : 2 },
]

const CAVALRY_LIMITED_BATTLE_EVENTS = [
	{ card: C_CAVALRY_CHARGE_RU, player: RUSSIA, num: 2, x: 2 },
	{ card: C_CAVALRY_CHARGE_FR, player: FRANCE, num: 2, x: 3 },
	{ card: C_MURATS_CAVALRY, player: FRANCE, num: 2, x: 2 },
	{ card: C_COMBINED_ARMS, player: FRANCE, num: 1, x: 2 }
]

const OVERALL_STRENGTH_AFFECTING_BATTLE_EVENTS = array_sort([
	C_POOR_COORDINATION_RU, C_PLATOVS_COSSACKS, C_POOR_COORDINATION_FR,
	C_OUTFLANKING_RU, C_OUTFLANKING_FR_1, C_OUTFLANKING_FR_2
])

P.calculate_combat_value = function() {
	L.combat_value = [ 0, 0 ]
	const players = [ attacker(), defender() ]
	L.attacker = attacker()
	L.defender = defender()
	L.infantry = []
	L.cavalry = []
	if (is_event_active(C_COURAGE_OF_DESPERATION))
		L.exhausted = Math.min(4, count_exhausted_sps(FRANCE, G.battle))

	// Forces consisting solely of Cossack SPs do not award an Initiative shift if eliminated.
	if (count_cossack(RUSSIA, G.battle) === count_sps(RUSSIA, G.battle))
		player_battle_data(RUSSIA, G.battle).only_cossack = TRUE

	// If a side with a king loses, they lose additional VP.
	if (leader_location(L_ALEXANDER) === G.battle)
		player_battle_data(RUSSIA).king = TRUE
	if (leader_location(L_NAPOLEON) === G.battle)
		player_battle_data(FRANCE).king = TRUE

	for (let player of players) {
		L.player = player // So other functions can access
		init_limited_battle_event_trackers(player)
		friendly_sps_at_area(player, G.battle)?.forEach(sp => {
			if (can_apply_event(C_DELAYED_FORCES_RU, player, sp_from(sp)))
				return
			if (can_apply_event(C_DELAYED_FORCES_FR, player, sp_from(sp)))
				return
			L.combat_value[player] += sp_combat_value(sp)
		})
	}

	for (let event of OVERALL_STRENGTH_AFFECTING_BATTLE_EVENTS) {
		if (can_apply_event(event))
			apply_event(event)
	}

	for_each_player(player => L.combat_value[player] = Math.floor(Math.max(0, L.combat_value[player])))

	attacker_data().combat_value = L.combat_value[L.attacker]
	defender_data().combat_value = L.combat_value[L.defender]

	end()
}

function sp_combat_value(sp) {
	const player = sp_player(sp)
	const type = sp_type(sp)
	const strength = sp_strength(sp)
	const from = sp_from(sp)

	if (
		is_cavalry(type)
		&& (can_apply_event(C_INFANTRY_SQUARES_RU, player) || can_apply_event(C_INFANTRY_SQUARES_FR, player))
	)
		return 0

	var num = sp_num(sp), cv = 0, modifier = 1

	// Determine modifier.
	if (
		strength === HALF_STRENGTH
		&& (player !== FRANCE || (!can_apply_event(C_HARD_MARCHING_1) && !can_apply_event(C_HARD_MARCHING_2)))
	)
		modifier *= 0.5
	if (
		player === attacker()
		&& is_river_crossing(from, G.battle)
		&& (player !== FRANCE || (!can_apply_event(C_EBLES_PONTONEERS) && !can_apply_event(C_SKILLFULL_MANEUVERS, "river")))
	)
		modifier *= 0.5

	while (num > 0) {
		if (player === FRANCE && is_exhausted_sp_type(type) && can_apply_event(C_COURAGE_OF_DESPERATION)) {
			cv += modifier
			--L.exhausted
		} else {
			cv += modifier * base_modifier(player, type) * limited_event_modifier(type)
		}
		--num
	}

	return cv
}

// "Base" modifiers
// i.e. modifiers that apply to all SPs of a specific side of a specific type
function base_modifier(player, type) {
	switch(type) {
	case FRESH_CAVALRY:
		if (is_fortress_town(G.battle))
			return 0.5
	// fallthrough
	case FRESH_INFANTRY:
		if (player === FRANCE && is_event_active(C_UNRELIABLE_GERMANS))
			return 0.5
		return 1
	case FRESH_PRUSSIAN_INFANTRY:
	case FRESH_AUSTRIAN_INFANTRY:
		if (player === FRANCE && is_event_active(C_UNRELIABLE_GERMANS))
			return 0
		return 1
	case FRESH_COSSACK:
		return cossack_modifier()
	case FRESH_GUARD:
		return guard_modifier()
	default: return 0
	}
}

function cossack_modifier() {
	var x = 0
	if (can_apply_event(C_PLATOVS_COSSACKS))
		x = 1
	if (can_apply_event(C_AGGRESSIVE_COSSACKS))
		x = 2
	if (can_apply_event(C_CRUMBLING_COHESION) && initiative() === RUSSIA && initiative_level() > x)
		x = initiative_level()
	return x
}

function guard_modifier() {
	var x = 1.5
	if (can_apply_event(C_THE_OLD_GUARD))
		x = 2
	if (can_apply_event(C_IDLE_RESERVES)) // Supersedes "The Old Guard"
		x = 0
	if (can_apply_event(C_THE_IMPERIAL_GUARD))
		x = 3
	return x
}

// "Limited" event modifiers
// modifiers following the template of N <type> SPs fight at X <value>
function all_limited_battle_events(type) {
	return is_infantry(type) ? INFANTRY_LIMITED_BATTLE_EVENTS : CAVALRY_LIMITED_BATTLE_EVENTS
}

function limited_battle_event_tracker(type) {
	return is_infantry(type) ? L.infantry : L.cavalry
}

function _init_limited_battle_event_tracker(player, events, map) {
	var playable = events.filter(event => event.player === player && can_apply_event(event.card))
	playable.forEach(event => map_set(map, event.card, event.num))
}

function init_limited_battle_event_trackers(player) {
	map_clear(L.infantry)
	map_clear(L.cavalry)
	_init_limited_battle_event_tracker(player, INFANTRY_LIMITED_BATTLE_EVENTS, L.infantry)
	_init_limited_battle_event_tracker(player, CAVALRY_LIMITED_BATTLE_EVENTS, L.cavalry)
}

function limited_event_modifier(type, fallback = 1) {
	if (type !== FRESH_INFANTRY && type !== FRESH_CAVALRY)
		return fallback
	const tracker = limited_battle_event_tracker(type)
	if (tracker.length === 0 || !map_some(tracker, (_, num) => num > 0))
		return fallback
	const event = map_find(tracker, (_, num) => num > 0)
	map_decr(tracker, event)
	return all_limited_battle_events(type).find(entry => entry.card === event).x
}

/* ROLL BATTLE DIE */
// NOTE: Testing automatic resolution for expediency.
function modify_battle_roll(player, roll) {
	var modifier = 0
	const seniormost = seniormost_leader(player, G.battle)
	switch (seniormost) {
	case L_ALEXANDER: modifier = -1; break
	case L_BAGRATION:
		if (defender() === RUSSIA)
			modifier = 1
		break
	case L_NAPOLEON: modifier = 1; break
	case L_JEROME: modifier = -1; break
	case L_DAVOUT: modifier = 1; break
	}
	if (modifier !== 0)
		logi(`${format_leader(seniormost)}: ${modifier > 0 ? "+" : ""}${modifier} to the roll.`)
	return roll + modifier
}

P.roll_battle_die = function() {
	clear_undo()
	for_each_player(player => {
		var roll = roll_battle_die(player)
		player_battle_data(player).combat_value += Math.floor(modify_battle_roll(player, roll))
		player_battle_data(player).combat_value = Math.max(0, player_battle_data(player).combat_value)
	})
	log()
	for_each_player(player => log(`${possessive(player)} combat value: ${player_battle_data(player).combat_value}`))
	log()
	end()
}

/* DETERMINE LOSSES */
const BATTLE_LOSS_AFFECTING_EVENTS = array_sort([
	C_FIGHTING_WITHDRAWAL, C_UNINSPIRED_TACTICS, C_THE_ARTILLERY_CORPS,
	C_FICKLE_HABSBURGS, C_FIERCE_FIGHTING_RU,
	C_UNSUCCESSFUL_DISENGAGEMENT, C_GRAND_BATTERY, C_CONFUSIONS_AND_DELAYS,
	C_FIERCE_FIGHTING_FR, C_INFERIOR_MUSKETRY
])

function check_battle_table(player) {
	const cv = player_battle_data(player).combat_value
	if (cv > 34)
		return 8
	return BATTLE_TABLE.find(row => row.min <= cv && row.max >= cv).hits
}

function adjust_losses(russia, france) {
	L.losses[RUSSIA] += russia
	L.losses[FRANCE] += france
}

P.check_battle_table = function() {
	L.attacker = attacker()
	L.defender = defender()
	L.losses = new_array_fill(ROLES.length, player => check_battle_table(opponent(player)))

	if (is_fortress_town(G.battle) && (has_infantry(L.defender, G.battle) || has_guard(L.defender, G.battle)))
		++L.losses[L.attacker]

	if (has_defend_order())
		L.losses[L.defender] -= can_apply_event(C_FORTIFICATIONS) ? 2 : 1

	if (G.battle === S_RIGA && L.defender === RUSSIA)
		--L.losses[L.defender]

	for (let event of BATTLE_LOSS_AFFECTING_EVENTS) {
		if (can_apply_event(event))
			apply_event(event)
	}

	for_each_player(player => {
		log(`${ROLES[player]} suffered ${L.losses[player]} losses.`)
		// TODO: More informative logging...
		player_battle_data(player).losses = L.losses[player]
	})

	log()
	end()
}

/* ASSIGN LOSSES */
// Called in P.assign_battle_losses
// eslint-disable-next-line no-unused-vars
const BEFORE_ASSIGNING_LOSSES_BATTLE_EVENTS = [
	C_NAPOLEONS_MARSHALS, C_FIERCE_FIGHTING_FR //, C_INFANTRY_SQUARES_RU, C_INFANTRY_SQUARES_FR
]

// Called in P.assign_battle_losses
// eslint-disable-next-line no-unused-vars
function would_have_fresh_sp(player) {
	if (!has_fresh_sp(player, G.battle))
		return false
	if (player_battle_data(player).losses === 0)
		return true

	var count = 0, losses = player_battle_data(player).losses
	var sps = []
	for (let type of ALL_SP_TYPES) {
		if (has_sp_of_type(player, type, G.battle))
			map_set(sps, type, count_sps_of_type(player, type, G.battle))
	}

	while (losses > count && map_some(sps, (type, num) => is_fresh_sp_type(type) && num > 0)) {
		if (count % 3 === 2 && map_get(sps, FRESH_CAVALRY, 0) > 0) {
			map_decr(sps, FRESH_CAVALRY, 1)
		} else {
			let type = map_find(sps, (type, num) => is_fresh_sp_type(type) && num > 0, null)
			if (type === null)
				return false
			map_decr(sps, type, 1)
			if (count % 2 === 0)
				map_incr(sps, exhausted_version(type), 1)
		}
		++count
	}

	return map_some(sps, (type, num) => is_fresh_sp_type(type) && num > 0)
}

// NOTE: This script runs forked (called with call_simul in P.battle).
P.assign_battle_losses = script(`
	for L.card in BEFORE_ASSIGNING_LOSSES_BATTLE_EVENTS {
		if (can_apply_event(L.card)) {
			call apply_event { card: L.card }
		}
	}
	// NOTE: This has to be a call. (since this script runs forked)
	call assign_losses
`)

P.assign_losses = script(`
	set L.count 0
	set L.cavalry_loss false
	set L.losses (player_battle_data(A).losses)
	set L.opponent_has (would_have_fresh_sp(opponent(A)))
	while (has_friendly_sp(A, G.battle) && L.losses > L.count) {
		if (L.count === 0 && has_sp_of_type(A, FRESH_CAVALRY, G.battle) && has_opponent_played_infantry_squares(A)) {
			call apply_infantry_squares
		}
		if (!has_fresh_sp(A, G.battle) && L.opponent_has) {
			call eliminate_all_sps { area: G.battle }
		} else {
			if (L.count % 3 === 2 && has_sp_of_type(A, FRESH_CAVALRY, G.battle) && !L.cavalry_loss) {
				call assign_exhaust_or_eliminate { count: L.count, cavalry: 1 }
			} else {
				call assign_exhaust_or_eliminate { count: L.count }
			}
		}
		incr L.count
	}
	if (has_friendly_sp(A, G.battle) && !has_fresh_sp(A, G.battle) && L.opponent_has) {
		call eliminate_all_sps { area: G.battle }
	}
	if (!has_friendly_sp(A, G.battle) && has_friendly_leader(A, G.battle)) {
		call eliminate_leader { area: G.battle }
	}
	goto assign_losses_done
`)

P.assign_exhaust_or_eliminate = function() {
	// L.count, L.cavalry?
 	let types = L.cavalry ? [ FRESH_CAVALRY ] : FRESH_SP_TYPES
	if (L.count % 2 === 0)
		goto("exhaust_sp", { area: G.battle, types, strength: null, from: null, moving: null })
	else
		goto("eliminate_sp", { area: G.battle, types, strength: null, from: null, moving: null })
}

P.assign_losses_done = {
	prompt() {
		prompt(`Assign losses: All done.`)
		button_done()
	},
	done() {
		clear_undo()
		end()
	}
}

/* BATTLE END EVENTS */
const END_BATTLE_EVENTS = array_sort([ C_STOIC_INFANTRY, C_MURATS_CAVALRY, C_NEYS_III_CORPS ])

// Used in P.battle.
// eslint-disable-next-line no-unused-vars
function any_end_battle_events() {
	return END_BATTLE_EVENTS.some(event => does_battle_event_have_effect(event))
}

P.end_battle_events = script(`
	for L.card in END_BATTLE_EVENTS {
		if (can_apply_event(L.card)) {
			call_active (card_owner(L.card)) apply_event { card: L.card }
		}
	}
	log ""
`)

/* DETERMINE BATTLE WINNER */
function mark_battle_tied(area = G.battle) {
	battle_entry(area).tied = 1
}

function set_battle_winner(player, area = G.battle) {
	battle_entry(area).winner = player
}

function determine_battle_winner(area = G.battle) {
	var ru = battle_losses_assigned(FRANCE, area), fr = battle_losses_assigned(RUSSIA, area)
	var winner = ru > fr ? RUSSIA : FRANCE
	log(`Russia inflicted ${ru} losses.`)
	log(`France inflicted ${fr} losses.`)
	log(`${ROLES[winner]} won!`)
	return winner
}

function battle_losses_assigned(player, area = G.battle) {
	return player_battle_data(player, area)?.losses ?? 0
}

function did_all_attacking_forces_cross_rivers() {
	return friendly_sps_at_area(attacker(), G.battle)?.every(sp => is_river_crossing(sp_from(sp), G.battle)) ?? false
}

P.determine_battle_winner = function() {
	var pursuit = false

	// FR #27 Confusions and Delays: The battle is considered tied, and the French MUST retreat from battle.
	// CLARIFICATION: Supersedes an exhaustion victory (when all Russian SPs are eliminated).
	if (does_battle_event_have_effect(C_CONFUSIONS_AND_DELAYS)) {
		mark_battle_tied()
		log(`${format_card(C_CONFUSIONS_AND_DELAYS)}: France must retreat.`)
		set_battle_winner(RUSSIA)
	}
	// If one side has no SPs remaining, the other wins if they have a fresh SP.
	else if (!has_friendly_sp(RUSSIA, G.battle) && has_fresh_sp(FRANCE, G.battle)
		|| !has_friendly_sp(FRANCE, G.battle) && has_fresh_sp(RUSSIA, G.battle)) {
		const winner = has_fresh_sp(RUSSIA, G.battle) ? RUSSIA : FRANCE
		set_battle_winner(winner)
		log(`${ROLES[winner]} won.`)
	}
	// RU #8 Fighting Withdrawal: France wins.
	else if (does_battle_event_have_effect(C_FIGHTING_WITHDRAWAL)) {
		log(`${format_card(C_FIGHTING_WITHDRAWAL)}: France won.`)
		set_battle_winner(FRANCE)
	}
	// RU #37 Enveloping Moves: If Russia now has more fresh SPs than France, it wins a tied battle.
	else if (does_battle_event_have_effect(C_ENVELOPING_MOVES)
		&& count_fresh_sps(RUSSIA, G.battle) > count_fresh_sps(FRANCE, G.battle)) {
		mark_battle_tied()
		set_battle_winner(RUSSIA)
		log(`${format_card(C_ENVELOPING_MOVES)}: Russia won.`)
	}
	// Tied Battle. Some events might make it not a tie.
	else if (battle_losses_assigned(RUSSIA) === battle_losses_assigned(FRANCE)) {
		// RU #35 Fickle Habsburgs: Russia wins.
		if (does_battle_event_have_effect(C_FICKLE_HABSBURGS)) {
			set_battle_winner(RUSSIA)
			log(`${format_card(C_FICKLE_HABSBURGS)}: Russia won.`)
			pursuit = true
		}
		// Standard tied battle.
		else {
			mark_battle_tied()
			let winner
			if (is_fortress_town(G.battle) || did_all_attacking_forces_cross_rivers()) {
				winner = defender()
				if (is_fortress_town(G.battle))
					log(`Fortress Town: ${ROLES[winner]} won.`)
				else
					log(`${ROLES[winner]} won: All ${possessive(opponent(winner))} forces crossed rivers.`)
			} else {
				winner = initiative()
				log(`Initiative: ${ROLES[winner]} won.`)
			}

		}
	}
	// RU #41 Fierce Fighting: No pursuit after battle.
	else if (does_battle_event_have_effect(C_FIERCE_FIGHTING_RU)) {
		log(`${format_card(C_FIERCE_FIGHTING_RU)}: No pursuit.`)
		let winner = determine_battle_winner()
		set_battle_winner(winner)
		log(`${ROLES[winner]} won.`)
	}
	// Decisive battle with pursuit.
	else {
		let winner = determine_battle_winner()
		set_battle_winner(winner)
		pursuit = true
	}

	log()
	battle_entry().pursuit = pursuit
	end()
}

/* PURSUIT */
// Used in P.battle
// eslint-disable-next-line no-unused-vars
function is_pursuit(area = G.battle) {
	return battle_entry(area)?.pursuit ?? false
}

P.battle_pursuit = script(`
	set L.winner (battle_winner())
	// Returns winner of the pursuit in L.$, margin of pursuit victory in L.difference
	call_simul pursuit { pursuer: L.winner, area: G.battle }
	if (L.$ === L.winner) {
		log (ROLES[L.winner] + " won the pursuit.")
		log (ROLES[opponent(L.winner)] + " must take " + L.difference + " more losses.")
		goto_active (opponent(L.winner)) assign_pursuit_losses { count: L.difference }
	} else {
		log "Pursuit inconclusive!"
		log ""
	}
`)

function pursuit_cavalry(player) {
	const area = G.pursuit.area

	if (player === RUSSIA)
		return count_sps_of_type(player, FRESH_CAVALRY, area) + (2 * count_sps_of_type(player, FRESH_COSSACK, area))

	var count = count_sps_of_type(player, FRESH_CAVALRY, area)
	if (can_apply_event(C_MURATS_CAVALRY))
		count *= 2
	if (leader_location(L_MURAT) === area)
		++count

	return count
}

function pursuit_winner() {
	const pursuer = pursuit_cavalry(G.pursuit.pursuer)
	const evader = pursuit_cavalry(opponent(G.pursuit.pursuer))
	if (pursuer > evader || (phase() === EVADE && pursuer === evader))
		return G.pursuit.pursuer
	return opponent(G.pursuit.pursuer)
}

function uplevel_pursuit_info() {
	const winner = pursuit_winner()
	if (phase() === PHASE_BATTLES_PHASE)
		L.L.difference = pursuit_cavalry(winner) - pursuit_cavalry(opponent(winner))
	L.L.$ = winner
}

function log_pursuit(player) {
	log(ROLES[player])
	logi(`${L.strength} strength`)
	if (player === FRANCE && leader_location(L_MURAT) === G.pursuit.area)
		logii(`+1 ${format_leader(L_MURAT)}`)
}

P.pursuit = {
	_begin() {
		log_h5("Pursuit")
		G.pursuit = { area: L.area, pursuer: L.pursuer }
		delete L.area
		delete L.pursuer
		uplevel_pursuit_info()
	},
	_fork(L, player) {
		L.strength = pursuit_cavalry(player)
	},
	prompt() {
		prompt(`Reveal pursuit strength (1x Cavalry + 2x Cossack): ${L.strength}.`)
		button_confirm()
	},
	confirm() {
		clear_undo()
		log_pursuit(A)
		end_simul()
	},
	_end() {
		delete G.pursuit
	}
}

P.assign_pursuit_losses = script(`
	if (has_fresh_sp(A, G.battle)) {
		call pursuit_losses { count: L.count }
	} else {
		call eliminate_all_sps { area: G.battle }
	}
	goto assign_losses_done
`)


P.pursuit_losses = {
	prompt() {
		prompt(`Eliminate ${L.count} SPs at ${format_area(G.battle)}.`)
		eliminate_actions(A, G.battle, ALL_SP_TYPES, null, null, null)
	},
	sp(sp) {
		push_undo()
		eliminate_sp(sp)
		if (!has_fresh_sp(A, G.battle) && has_exhausted_sp(A, G.battle))
			goto("eliminate_all_sps", { area: G.battle })
		else if (--L.count === 0 || !has_friendly_sp(A, G.battle))
			end()
	}
}

/* VP & INITIATIVE SHIFTS */
function side_includes_king(player) {
	return player_battle_data(player)?.king ?? false
}

function battle_vp_shift(eliminated) {
	return eliminated <= 11 ? Math.floor(eliminated / 3) : 5
}

P.battle_vp_initiative_shifts = function() {
	if (is_tied_battle()) {
		end()
		return
	}

	let winner = battle_winner()
	let loser = battle_loser()
	let eliminated = player_battle_data(loser).eliminated
	let vp_shift = battle_vp_shift(eliminated)

	log_h5("VP and Initiative Shifts")
	log(`${ROLES[battle_winner()]} eliminated ${eliminated} SPs.`)

	if (vp_shift > 0)
		increase_vp(winner, vp_shift)
	else
		log(`No VP shift.`)

	if (winner !== initiative() || (eliminated > initiative_level() && initiative_level() < 4))
		shift_initiative(winner)
	else
		log(`No Initiative shift.`)

	if (side_includes_king(loser)) {
		if (winner === RUSSIA)
			log(`Losing force included ${format_leader(L_NAPOLEON)}.`)
		else
			log(`Losing force included ${format_leader(L_ALEXANDER)}.`)
		increase_vp(winner, 1)
	}

	log()
	if (!check_sudden_death())
		end()
}

/* RETREAT, LEADER ELIMINATION & DEPOT REMOVAL */
P.post_battle_resolution = script(`
	if (has_friendly_sp(A, G.battle)) {
		call retreat
	}
	if (has_friendly_leader(A, G.battle)) {
		call eliminate_leader { area: G.battle }
	}
	if (has_friendly_depot(A, G.battle)) {
		call remove_depot { area: G.battle }
		goto discard_card
	}
`)

// Retreat.
P.retreat = script(`
	eval { log_h5("Retreat") }
	while (has_friendly_sp(A, G.battle)) {
		call select_retreat_destination
		if (L.$) { // No valid retreat destination.
			call exhaust_half_sps
			if (!has_friendly_sp(A, G.battle)) {
				return
			} else {
				set G.next_battle L.destination
			}
		}
		call select_force { area: G.battle }
		if (count_moving_sps(G.battle) > 4 && !any_leader_selected_to_move()) {
			call exhaust_excess_sps
		}
		call do_movement { from: G.battle, to: L.destination }
		call clear_movement { area: L.destination }
	}
`)

P.select_retreat_destination = {
	_begin() {
		if (retreat_destinations(A, G.battle).length === 0)
			L.no_valid_destination = 1
		L.areas = retreat_destinations(A, G.battle, !!L.no_valid_destination)
	},
	prompt() {
		prompt(`Select a destination to retreat from ${format_area(G.battle)}. (${area_list_or(L.areas)})`)
		L.areas.forEach(action_area)
	},
	area(area) {
		push_undo()
		L.L.destination = area
		if (L.no_valid_destination)
			log(`No valid retreat destination.`)
		end(L.no_valid_destination)
	}
}

P.exhaust_half_sps = script(`
	eval { log_masked(A, "Exhausted", "Must exhaust half of all fresh SPs at " + format_area(G.battle) + ".") }
	set L.count (Math.ceil(count_fresh_sps(A, G.battle) / 2))
	while (L.count > 0) {
		if (!has_fresh_sp(A, G.battle) && has_fresh_sp(opponent(A), G.battle)) {
			goto eliminate_all_sps { area: G.battle }
		} else {
			call exhaust_sp { area: G.battle, strength: null, from: null, moving: null }
		}
		decr L.count
	}
	goto assign_losses_done
`)

P.exhaust_excess_sps = script(`
	set L.count (4 - count_fresh_sps(A, G.battle))
	while (L.count < 0) {
		call exhaust_sp { area: G.battle, strength: null, from: null, moving: 1 }
		incr L.count
	}
`)

/* POST-BATTLE CARD DRAWS */
// Called in P.end_battle.
// eslint-disable-next-line no-unused-vars
function any_post_battle_card_draws() {
	return num_post_battle_card_draws().some(num => num > 0)
}

function has_played_battle_card(player) {
	return battle_entry(G.battle)?.events?.some(card => card_owner(card) === player) ?? false
}

const POST_BATTLE_CARD_DRAW_EVENTS = array_sort([
	C_KONSTANTINES_CORPS, C_CAVALRY_CHARGE_RU, C_NAPOLEONS_MARSHALS
])

function num_post_battle_card_draws() {
	var num_cards = new_array_fill(ROLES.length, 0)

	for_each_player(player => {
		if (has_friendly_leader(player, G.battle) && has_played_battle_card(player))
			++num_cards[player]

		if (battle_winner() === player) {
			for (let event of POST_BATTLE_CARD_DRAW_EVENTS) {
				if (card_owner(event) === player && can_apply_event(event)) {
					log(`${format_card(event)}: ${ROLES[player]} draws an additional card.`)
					++num_cards[player]
				}
			}
		}
	})

	return num_cards
}

P.battle_draw_card_to_hand = function() {
	log_h5(`End of Battle`)
	let count = num_post_battle_card_draws()
	if (count[RUSSIA] > 0 && count[FRANCE] > 0)
		goto("draw_card_to_hand", { count, multi_active: 1 })
	else
		goto_active(count.findIndex(n => n > 0), "draw_card_to_hand", { count })
}

/* CLEANUP */
P.cleanup_battle = function() {
	if (area_vp(G.battle) > 0 && attacker() === battle_winner()) {
		log()
		log(`${ROLES[attacker()]} captured ${format_area(G.battle)}!`)
		increase_vp(attacker(), area_vp(G.battle))
	}

	for_each_player(player => G.played_cards[player].length = 0)
	if (has_battle(G.battle))
		end_battle(G.battle)
	G.battle = -1
	active(initiative())

	if (!check_sudden_death())
		end()
}

P.clear_movement_flags = function() {
	G.leaders.forEach((entry, leader) => {
		G.leaders[leader] = pack_leader_entry(leader, 0, 0, decode_leader_area(entry), FULL_STRENGTH, POOL)
	})
	map_keys(G.sps).forEach((area) => {
		var copy = map_get(G.sps, area).slice(), sp
		for (sp of copy) {
			remove_sp_entry(sp, sp_num(sp))
			add_sp(sp_player(sp), area, sp_type(sp), sp_num(sp), FULL_STRENGTH, POOL, 0)
		}
	})
	end()
}

// === RALLY ORDERS ===
P.rally_order = script(`
	call rally_sp { area: L.area }
	if (has_friendly_depot(A, L.area) || is_friendly_supply_source(A, L.area)) {
		call rally_sp { area: L.area, prefix: "Friendly depot:" }
	}
	if (A === RUSSIA && leader_location(L_KUTUZOV) === L.area) {
		goto rally_sp { area: L.area, prefix: (format_leader(L_KUTUZOV) + ":") }
	}
`)

// === COSSACK RAID ORDERS ===
P.cossack_raid_order = script(`
	call select_cossack_raid_target { area: L.area }
	goto_active FRANCE apply_cossack_raid { area: L.$ }
`)

P.select_cossack_raid_target = {
	prompt() {
		prompt(`Select a target for the Cossack Raid. (cannot be undone)`)
		get_all_adjacent(L.area)
			.filter(adj => has_order(FRANCE, adj) || has_friendly_sp(FRANCE, adj))
			.forEach(action_area)
	},
	area(area) {
		end(area)
	}
}

P.apply_cossack_raid = script(`
	log ("Targeted " + format_area(L.area) + ":")
	if (has_order_of_type(A, FORAGE, L.area)) {
		call remove_all_orders { type: FORAGE, area: L.area }
	} else {
		log "Removed"
		eval { logi("Nothing") }
	}
	call eliminate_sp { area: L.area, types: EXHAUSTED_SP_TYPES }
	goto apply_cossack_raid_done
`)

P.apply_cossack_raid_done = {
	prompt() {
		prompt(`Apply Cossack Raid: All done.`)
		button_confirm()
	},
	confirm() {
		clear_undo()
		end()
	}
}

// === PLACE DEPOT ORDERS ===
// Called in P.execute_place_depot
// eslint-disable-next-line no-unused-vars
function has_any_executable_place_depot_order(player) {
	if (executable_orders(player).length === 0)
		return false

	// Can use .find since each side has only one Place Depot order.
	const order = placed_orders(PLACE_DEPOT).find(order => order_owner(order) === player)
	const area = order_location(order)

	return has_friendly_sp(player, area)
		&& !has_friendly_depot(player, area)
		&& is_depot_town(area)
		&& has_depot_within_four_road_connections(player, area)
		&& (!is_event_active(C_LOGISTICS_COLLAPSE) || player !== FRANCE || has_any_card(FRANCE))
}

P.execute_place_depot_orders = script(`
	eval { log_h2("Place Depot") }
	call change_orders
	if (can_apply_event(C_POOR_LOGISTICS)) { // Russia may not use Place Depot orders.
		call apply_event { card: C_POOR_LOGISTICS }
	}
	if (can_apply_event(C_FREEZING_WEATHER)) {
		call apply_event { card: C_FREEZING_WEATHER }
	}
	call_active (initiative()) execute_place_depot
	goto_active (opponent(initiative())) execute_place_depot
`)

P.execute_place_depot = script(`
	if (has_any_executable_place_depot_order(A)) {
		if (can_apply_event(C_LOGISTICS_COLLAPSE)) {
			call apply_event { card: C_LOGISTICS_COLLAPSE }
		}
		if (L.$ === undefined || L.$ > -1) { // If France did not discard, they cannot place.
			call execute_next_order { orders: executable_orders(A) }
		}
	}
	goto may_remove_depots
`)

P.place_depot_order = {
	// L.area
	prompt() {
		if (has_friendly_depot(A, POOL)) {
			prompt(`Place a depot at ${format_area(L.area)}.`)
			action_area(L.area)
		} else {
			prompt(`No depots in pool. You may remove other depots to place a depot at ${format_area(L.area)}.`)
			button_pass()
		}
		if (!globalThis.RTT_FUZZER)
			all_depots_on_map(A).forEach(action_depot)
	},
	area(area) {
		push_undo()
		add_depot(A, area)
		log(`Placed depot at ${format_area(area)}.`)
		end()
	},
	depot(depot) {
		push_undo()
		log_h4(format_area(depot_area(depot)), A)
		remove_depot(depot)
	},
	pass() {
		push_undo()
		log(`No depots in pool.`)
		end()
	}
}

P.may_remove_depots = {
	prompt() {
		prompt(`Execute Place Depot orders: All done. You may remove any friendly depots from the map.`)
		button_confirm()
		if (!globalThis.RTT_FUZZER)
			all_depots_on_map(A).forEach(action_depot)
	},
	confirm() {
		clear_undo()
		end()
	},
	depot(depot) {
		push_undo()
		log_h4(format_area(depot_area(depot)), A)
		log(`Removed depot from ${format_area(depot_area(depot))}.`)
		remove_depot(depot)
	},
}

// === ATTRITION ===
// Used in P.event_attrition_losses and P.perform_attrition
// eslint-disable-next-line no-unused-vars
function init_attrition() {
	G.attrition = {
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
	for (let key in G.attrition)
		delete G.attrition[key]
}

function attrition_losses_remaining() {
	return G.attrition.losses_remaining
}

// Used in P.event_attrition_losses and P.perform_attrition
// eslint-disable-next-line no-unused-vars
function set_attrition_losses_remaining(amount = 1) {
	G.attrition.losses_remaining = amount
}

function set_attrition_cancels_remaining(amount = 1) {
	G.attrition.cancels_remaining = amount
	apply_attrition_cancels()
}

function apply_attrition_cancels() {
	while (attrition_losses_remaining() > 0 && G.attrition.cancels_remaining > 0) {
		--G.attrition.cancels_remaining
		--G.attrition.losses_remaining
	}
}

// Used in P.perform_attrition
// eslint-disable-next-line no-unused-vars
function set_attrition_devastation(amount = 1) {
	G.attrition.devastation = amount
}

// Used in P.perform_attrition
// eslint-disable-next-line no-unused-vars
function attrition_devastation() {
	return G.attrition.devastation
}

function has_assigned_cavalry_loss() {
	return G.attrition.has_assigned_cavalry_loss
}

function attrition_num_sps_affected() {
	return G.attrition.num_sps_affected
}

/* ATTRITION PHASE */
P.attrition = script(`
	eval { log_h2("Attrition") }
	call change_orders
	if (can_apply_event(C_FREEZING_WEATHER)) {
		log "France may not use Forage orders this turn."
	}
	call_active (opponent(initiative())) attrition_events
	call_active (initiative()) attrition_events
	call roll_weather_die
	call_active (opponent(initiative())) do_attrition
	call_active (initiative()) do_attrition
	eval { G.attrition_checked.length = 0 }
	if (can_play_event(C_NAPOLEON_RETURNS_TO_PARIS)) {
		call_active FRANCE may_play_napoleon_returns_to_paris
	}
`)

/* EVENTS */
const ATTRITION_EVENTS = [
	array_sort([ C_OVERSTRETCHED_LOGISTICS, C_DEVASTATED_LANDSCAPE, C_DISEASE_AND_STARVATION, C_COSSACK_PATROLS ]),
	[ C_MUCH_NEEDED_VICTUALS ]
]

P.attrition_events = new PlayEvents(ATTRITION_EVENTS)

/* ROLL WEATHER DIE */
function summer_weather_die_result(player, roll) {
	if (typeof SUMMER_WEATHER_DIE[roll] === "function")
		return SUMMER_WEATHER_DIE[roll](player)
	return SUMMER_WEATHER_DIE[roll]
}

function winter_weather_die_result(player, roll) {
	if (typeof WINTER_WEATHER_DIE[roll] === "function")
		return WINTER_WEATHER_DIE[roll](player)
	return WINTER_WEATHER_DIE[roll]
}

function weather_result(player) {
	const f = season() === SUMMER ? summer_weather_die_result : winter_weather_die_result
	return f(player, G.weather_roll)
}

function log_weather_roll() {
	log(`Weather Roll ${G.weather_roll}.`)
	var result = weather_result(NONE)
	if (G.weather_roll !== 3) {
		logi(`${result >= 0 ? "+" : ""}${result} to Modified Size`)
	} else {
		if (season() === SUMMER) {
			logi(`Russia: -1 to Modified Size`)
			logi(`France: +0 to Modified Size`)
		} else {
			logi(`Russia: +0 to Modified Size`)
			logi(`France: +1 to Modified Size`)
		}
	}
}

P.roll_weather_die = function() {
	clear_undo()
	log_h3("Roll Weather Die")
	G.weather_roll = roll_d6()
	log_weather_roll()
	end()
}

/* PERFORM ATTRITION */
function attrition_result_name(modified_size, distance_to_nearest_depot) {
	let result = lookup_attrition_table(modified_size, distance_to_nearest_depot)
	// The lookup returns an array of length 2: [<num. attrition losses>, <increase in devastation>]
	return `${result[0]}${"D".repeat(result[1])}`
}

function lookup_attrition_losses(modified_size, distance_to_nearest_depot) {
	return lookup_attrition_table(modified_size, distance_to_nearest_depot)[0]
}

function lookup_attrition_devastation(modified_size, distance_to_nearest_depot) {
	return lookup_attrition_table(modified_size, distance_to_nearest_depot)[1]
}

function modified_size(player, area) {
	var size = 0

	size += count_sps(player, area)
	size += weather_result(player)

	// Key City: -3 to modified size.
	if (is_key_city(area))
		size -= 3

	// RU #30, RU #46: Double effect of devastation, but exclusive.
	if (can_apply_event(C_DEVASTATED_LANDSCAPE) || can_apply_event(C_DEVASTATED_COUNTRYSIDE))
		size += 2 * devastation(area)
	else
		size += devastation(area)

	// Leader abilities.
	if (player === FRANCE && leader_location(L_MURAT) === area) // Applies even if not seniormost.
		++size
	if (player === RUSSIA && seniormost_leader(player, area) === L_TORMASOV)
		size -= 2

	return Math.max(0, size)
}

// Used in P.perform_attrition
// eslint-disable-next-line no-unused-vars
function log_attrition_info(player, area) {
	log_h4(`${format_area(area)}`, player)
	var size = modified_size(player, area)
	var distance_to_nearest_depot = supply_status(player, area)
	var weather_effect = weather_result(player)

	log_only(player, `Modified Size: ${size}`)
	log_only(player, format_i(`+${count_sps(player, area)} SPs`))
	log_only(player, format_i(`${weather_effect >= 0 ? "+" : ""}${weather_effect} Weather`))

	if (is_key_city(area))
		log_only(player, format_i(`-3 Key City`))

	if (can_apply_event(C_DEVASTATED_LANDSCAPE)) {
		log_only(player, format_i(format_card(C_DEVASTATED_LANDSCAPE)))
		log_only(player, format_i(`+${2 * devastation(area)} Devastation`))
	} else if (can_apply_event(C_DEVASTATED_COUNTRYSIDE)) {
		log_only(player, format_i(format_card(C_DEVASTATED_COUNTRYSIDE)))
		log_only(player, format_i(`+${2 * devastation(area)} Devastation`))
	} else if (devastation(area) > 0) {
		log_only(player, format_i(`+${devastation(area)} Devastation`))
	}

	if (player === FRANCE && leader_location(L_MURAT) === area)
		log_only(player, format_i(`+1 ${format_leader(L_MURAT)}`))

	if (player === RUSSIA && is_seniormost_leader(L_TORMASOV, area))
		log_only(player, format_i(`-2 ${format_leader(L_TORMASOV)}`))

	log(`Distance to nearest Depot: ${distance_to_nearest_depot}`)
	if (player === FRANCE && can_apply_event(C_OVERSTRETCHED_LOGISTICS))
		logi(`+1 ${format_card(C_OVERSTRETCHED_LOGISTICS)}`)

	var supply_string = distance_to_nearest_depot <= MAX_SUPPLY_DISTANCE ? distance_to_nearest_depot : "OOS"

	log_only(player, `Attrition ${size} &times; ${supply_string} : ${attrition_result_name(size, distance_to_nearest_depot)}`)
	log()
}

function areas_with_manual_attrition_resolution(player) {
	var areas = []
	areas_with_sps(player).forEach(area => {
		// FR #45 Much Needed Victuals: Attrition is not checked in the area it was executed
		if (can_apply_event(C_MUCH_NEEDED_VICTUALS, area))
			return

		var ms = modified_size(player, area)
		var dist = supply_status(player, area)

		if (lookup_attrition_losses(ms, dist) === 0 && lookup_attrition_devastation(ms, dist) === 0)
			G.attrition_checked.push(area)
		else
			set_add(areas, area)
	})
	return areas
}

P.do_attrition = {
	_begin() {
		update_supply(A)
		L.areas = areas_with_manual_attrition_resolution(A)
		reset_attrition()
	},
	prompt() {
		if (L.areas.length > 0) {
			prompt(`Select next area to check attrition. (${area_list_or(L.areas)})`)
			L.areas.forEach(action_area)
		} else {
			prompt(`Check attrition: All done.`)
			button_confirm()
		}
	},
	area(area) {
		push_undo()
		set_delete(L.areas, area)
		call("perform_attrition", { area })
	},
	confirm() {
		clear_undo()
		end()
	}
}

// Used in P.perform_attrition
// eslint-disable-next-line no-unused-vars
function find_attrition_losses_remaining(player, area) {
	var ms = modified_size(player, area)
	var dist = supply_status(player, area)
	return Math.min(count_sps(player, area), lookup_attrition_losses(ms, dist))
}

// Used in P.perform_attrition
// eslint-disable-next-line no-unused-vars
function find_attrition_devastation(player, area) {
	return lookup_attrition_devastation(modified_size(player, area), supply_status(player, area))
}

P.perform_attrition = script(`
	eval {
		init_attrition()
		set_attrition_losses_remaining(find_attrition_losses_remaining(A, L.area))
		set_attrition_devastation(find_attrition_devastation(A, L.area))
		log_attrition_info(A, L.area)
	}
	if (has_order_of_type(A, FORAGE, L.area) && (A !== FRANCE || !can_apply_event(C_FREEZING_WEATHER))) {
		call reveal_forage_order { area: L.area }
	}
	if (attrition_losses_remaining() > 0) {
		call assign_attrition_losses { areas: L.area }
	}
	if (attrition_devastation() > 0) {
		set L.cannot_increase_further (devastation(L.area) + attrition_devastation() > 3)
		call increase_devastation { area: L.area, amount: attrition_devastation() }
		eval { set_attrition_devastation(0) }
		if (L.cannot_increase_further) {
			eval {
				set_attrition_losses_remaining(1)
				apply_attrition_cancels()
			}
			if (attrition_losses_remaining() > 0 && has_friendly_sp(A, L.area)) {
				call assign_attrition_losses { areas: L.area }
			}
		}
	}
	eval {
		log_attrition_losses()
		G.attrition_checked.push(L.area)
		reset_attrition()
	}
`)

/* REVEAL FORAGE ORDER */
P.reveal_forage_order = {
	prompt() {
		prompt(`Reveal Forage order to reduce Attrition losses by 2?`)
		order_actions(order => order_type(order) === FORAGE, L.area)
		button_pass()
	},
	order(order) {
		push_undo()
		remove_order(order)
		log(`Revealed Forage order.`)
		logi(`-2 Attrition losses`)
		set_attrition_cancels_remaining(2)
		end()
	},
	pass() {
		push_undo()
		end()
	}
}

/* ASSIGN ATTRITION LOSSES */
function must_assign_cavalry_attrition_loss(player, areas) {
	return attrition_num_sps_affected() % 3 === 2
	&& !has_assigned_cavalry_loss()
	&& areas.some(area => has_cavalry(player, area) || has_cossack(player, area))
}

function could_assign_attrition_loss(player, areas, types, strength = FULL_STRENGTH, from = null, moving = 0) {
	if (typeof areas === "number") areas = [ areas ]
	return could_attrition_exhaust(player, areas, types, strength, from, moving)
	|| could_attrition_eliminate(player, areas, types, strength, from, moving)
}

function could_attrition_exhaust(player, areas, types = FRESH_SP_TYPES, strength = FULL_STRENGTH, from = null, moving = 0) {
	if (L.count > 0)
		return false
	if (must_assign_cavalry_attrition_loss(player, areas)) {
		return areas.some(area => has_sp_entry(player, area, FRESH_CAVALRY, strength, from, moving)
		|| has_sp_entry(player, area, FRESH_COSSACK, strength, from, moving))
	}
	return areas.some(area => types.some(type => is_fresh_sp_type(type) && has_sp_entry(player, area, type, strength, from, moving)))
}

function could_attrition_eliminate(player, areas, types = EXHAUSTED_SP_TYPES, strength = FULL_STRENGTH, from = null, moving = 0) {
	const is_cavalry_loss = must_assign_cavalry_attrition_loss(player, areas)
	if (is_cavalry_loss)
		types = types.filter(type => is_cavalry(type) || is_cossack(type))

	const could_exhaust = could_attrition_exhaust(player, areas, types.filter(is_fresh_sp_type), strength, from, moving)
	const num_exhausted_sps = count_sps_of_types(player, areas, types.filter(is_exhausted_sp_type), strength, from, moving)

	if (is_cavalry_loss)
		return L.count + num_exhausted_sps >= 2

	// A lone, single exhausted SP
	if (num_exhausted_sps === 1 && !could_exhaust)
		return true

	// Losses remaining to next mandatory Cavalry attrition loss.
	switch(3 - (attrition_num_sps_affected() % 3)) {
	case 3:
		return num_exhausted_sps >= 2
	case 2:
		if (num_exhausted_sps < 2)
			return false
		for (let area of areas) {
			if (has_sp_entry(player, area, EXHAUSTED_CAVALRY, strength, from, moving) || has_sp_entry(player, area, EXHAUSTED_COSSACK, strength, from, moving))
				return true
			if (!has_sp_entry(player, area, FRESH_CAVALRY, strength, from, moving) && !has_sp_entry(player, area, FRESH_COSSACK, strength, from, moving))
				return true
		}
		return false
	case 1:
		return L.count === 1 && num_exhausted_sps >= 1
	}
}

function attrition_exhaust(sp) {
	exhaust_sp(sp)
	--G.attrition.losses_remaining
	map_incr(G.attrition.previously_exhausted, sp_type(sp))
}

function attrition_eliminate(sp) {
	eliminate_sp(sp)
	if (++L.count === 2 || count_sps_of_types(A, L.areas, L.types.filter(is_exhausted_sp_type), sp_strength(sp), null, sp_moving(sp)) === 0) {
		L.count = 0
		--G.attrition.losses_remaining
	}
	map_incr(G.attrition.previously_eliminated, sp_type(sp))
}

function attrition_exhaust_actions(player, areas, types, strength, from, moving) {
	types = types.filter(is_fresh_sp_type)
	if (must_assign_cavalry_attrition_loss(player, areas))
		types = types.filter(type => is_cavalry(type) || is_cossack(type))
	return exhaust_actions(player, areas, types, strength, from, moving)
}

function attrition_eliminate_actions(player, areas, types, strength, from, moving) {
	types = types.filter(is_exhausted_sp_type)
	if (must_assign_cavalry_attrition_loss(player, areas))
		types = types.filter(type => is_cavalry(type) || is_cossack(type))
	return eliminate_actions(player, areas, types, strength, from, moving)
}

// TODO: Optimize multi-active undo.
P.assign_attrition_losses = {
	_begin() {
		// L.areas, L.types?, L.strength?, L.from?, L.moving?
		if (typeof L.areas === "number")
			L.areas = [ L.areas ]
		if (typeof L.types === "number")
			L.types = [ L.types ]
		if (L.types === undefined)
			L.types = ALL_SP_TYPES
		if (L.strength === undefined)
			L.strength = FULL_STRENGTH
		if (L.moving === undefined)
			L.moving = 0

		// Number of SPs affected by the CURRENT attrition loss
		L.count = 0

		// Local stack of all bitpacked entries affected.
		L.undo = []
	},
	inactive: "assign attrition losses",
	prompt() {
		var msg = `Assign attrition losses: `
		if (could_assign_attrition_loss(A, L.areas, L.types, L.strength, null, L.moving)) {
			msg += `${attrition_losses_remaining()} remaining.`

			if (must_assign_cavalry_attrition_loss(A, L.areas))
				msg += ` Must assign an attrition loss to a Cavalry or Cossack SP.`

			if (could_attrition_exhaust(A, L.areas, L.types, L.strength, null, L.moving))
				attrition_exhaust_actions(A, L.areas, L.types, L.strength, null, L.moving)

			if (could_attrition_eliminate(A, L.areas, L.types, L.strength, null, L.moving))
				attrition_eliminate_actions(A, L.areas, L.types, L.strength, null, L.moving)
		} else {
			msg += `All done.`
			button_confirm()
		}
		prompt(msg)
	},
	sp(sp) {
		if (is_multi_active())
			L.undo.push({ attrition: object_copy(G.attrition), sps: object_copy(G.sps), leaders: object_copy(G.leaders) })
		push_undo()

		const type = sp_type(sp)
		const area = sp_area(sp)

		if (is_fresh_sp_type(type)) {
			attrition_exhaust(sp)
		} else {
			attrition_eliminate(sp)
			if (!has_friendly_sp(A, area) && has_friendly_leader(A, area)) {
				goto("eliminate_leader", { area })
				return
			}
		}

		if (is_cavalry(type) || is_cossack(type))
			G.attrition.has_assigned_cavalry_loss = TRUE
		if (++G.attrition.num_sps_affected % 3 === 0)
			G.attrition.has_assigned_cavalry_loss = FALSE

		if (attrition_losses_remaining() === 0)
			end()
	},
	confirm() {
		if (is_multi_active())
			L.undo.push({ attrition: object_copy(G.attrition), sps: object_copy(G.sps), leaders: object_copy(G.leaders) })
		push_undo()
		end()
	},
	_undo(new_L) {
		const undo = new_L.undo.pop()
		G.attrition = undo.attrition
		G.sps = undo.sps
		G.leaders = undo.leaders
	}
}

// Used in P.event_attrition_losses and P.perform_attrition
// eslint-disable-next-line no-unused-vars
function log_attrition_losses() {
	if (G.attrition.previously_exhausted.length > 0)
		log_only(A, `Exhausted`)
	map_for_each(G.attrition.previously_exhausted, (type, num) => log_only(A, format_i(`${num} ${sp_type_name(type)}`)))
	if (G.attrition.previously_eliminated.length > 0)
		log_only(A, `Eliminated`)
	map_for_each(G.attrition.previously_eliminated, (type, num) => log_only(A, format_i(`${num} ${sp_type_name(type)}`)))
}

// === LINES OF COMMUNICATIONS ===
function update_next_cluster(player, L = G.L[player]) {
	var cluster = {}
	cluster.areas = L.clustered.shift()
	cluster.count = Math.ceil(cluster.areas.length / 2)
	return cluster
}

P.lines_of_communications = function() {
	log_h2("Lines of Communications")
	goto_simul("check_lines_of_communications")
}

P.check_lines_of_communications = {
	_fork(L, player) {
		var status = check_lines_of_communications(player)
		// Must remove all.
		L.unconnected = status.remove
		// Must remove half (rounded up) from each cluster.
		L.clustered = status.remove_half
		L.current_cluster = {}
		if (L.unconnected.length === 0 && L.clustered.length > 0)
			L.current_cluster = update_next_cluster(player, L)
	},
	prompt() {
		if (L.unconnected.length > 0) {
			prompt(`Lines of Communications: Remove depots at ${area_list_and(L.unconnected)}.`)
			L.unconnected.forEach(area => action_depot(depot_at_area(A, area)))
		} else if (L.current_cluster?.count > 0) {
			prompt(`Lines of Communications: Remove ${L.current_cluster.count} depots among ${area_list_and(L.current_cluster.areas)}.`)
			L.current_cluster.areas.forEach(area => action_depot(depot_at_area(A, area)))
		} else {
			prompt(`Lines of Communications: All done.`)
			button_confirm()
		}
	},
	depot(depot) {
		const area = depot_area(depot)
		push_undo({ area })
		remove_depot(depot)
		if (L.unconnected.length > 0) {
			set_delete(L.unconnected, area)
			if (L.unconnected.length === 0 && L.clustered.length > 0)
				L.current_cluster = update_next_cluster(A)
		} else {
			set_delete(L.current_cluster.areas, area)
			if (--L.current_cluster.count === 0 && L.clustered.length > 0)
				L.current_cluster = update_next_cluster(A)
		}
	},
	_undo(new_L) {
		add_depot(A, new_L.area)
		delete new_L.area
	},
	confirm() {
		end_simul()
	}
}

// === END OF TURN ===
P.end_turn = function() {
	log_h2("End of Turn")

	map_clear(G.battles)
	G.abilities_used = 0

	// Reset orders.
	G.orders_by_type.forEach((_, type) => { G.orders_by_type[type].length = 0 })
	for (let order = FIRST_ORDER; order <= LAST_ORDER; ++order) {
		if (order_on_map(order))
			G.orders[order] = POOL
	}
	log("Removed all orders.")

	// RU #11 Holy Mother Russia: +1 VP to the side controlling the designated area.
	if (can_apply_event(C_HOLY_MOTHER_RUSSIA_RU)) {
		const controller = is_french_controlled(event_keyword(C_HOLY_MOTHER_RUSSIA_RU, "area")) ? FRANCE : RUSSIA
		log_card(C_HOLY_MOTHER_RUSSIA_RU)
		increase_vp(controller, 1)
	}

	// Check French occupation of Moscow.
	if (G.scenario !== SC_THE_EAGLES_MARCH_ON_SMOLENSK
		&& has_friendly_sp(FRANCE, S_MOSCOW) && is_area_in_supply(FRANCE, S_MOSCOW)) {
		log(`France occupies ${format_area(S_MOSCOW)} with an in-supply SP.`)
		increase_vp(FRANCE, season() === SUMMER ? 1 : 2)
	}

	// Award VP for having Initiative level 4.
	if (initiative_level() === 4) {
		log(`Initiative is at ${ROLES[initiative()]} 4.`)
		increase_vp(initiative(), 1)
	}

	map_filter(G.events, (_, info) => info.remove > turn())

	if (!check_sudden_death())
		end()
}

// === END OF GAME ===
P.finish_game = function() {
	log_h1("Objectives Scoring")
	for (let f of END_GAME_OBJECTIVES[G.scenario]) {
		f()
		log()
	}

	log_h1("Game Over")
	if (G.vp > 0)
		finish(FRANCE, `France won with ${G.vp} VP.`)
	else if (G.vp < 0)
		finish(RUSSIA, `Russia won with ${Math.abs(G.vp)} VP.`)
	else
		finish("Draw", `Neither side has a VP advantage.`)
}

const END_GAME_OBJECTIVES = {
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
}

/* VICTORY CONDITION CHECKS */
function is_france_within_two_areas_of_moscow() {
	if (has_sp_in_range(FRANCE, S_MOSCOW, [ FRESH_INFANTRY ], 2)) {
		log(`France has a fresh Infantry SP within 2 areas of ${format_area(S_MOSCOW)}.`)
		increase_vp(FRANCE, 1)
	} else {
		log(`France does not have a fresh Infantry SP within two areas of ${format_area(S_MOSCOW)}.`)
	}
}

function count_russian_occupied_areas_adjacent_to_french_off_map_areas() {
	var areas = []
	for (let area of FRENCH_OFF_MAP_AREAS) {
		for (let adj of get_all_adjacent(area)) {
			if (has_friendly_sp(RUSSIA, adj))
				set_add(areas, adj)
		}
	}
	log(`Russia has SPs in ${areas.length} areas adjacent to a French off-map area.`)
	if (areas.length > 0) {
		for (let area of areas)
			logi(format_area(area))
		increase_vp(RUSSIA, areas.length)
	}
}

function has_france_ever_controlled_moscow() {
	if (G.has_france_occupied_moscow) {
		log(`France has controlled ${format_area(S_MOSCOW)}`)
	} else {
		log(`France never controlled ${format_area(S_MOSCOW)}.`)
		increase_vp(RUSSIA, 3)
	}
}

function count_french_casualties() {
	const count = count_sps(FRANCE, FRENCH_CASUALTIES)
	log(`${count} French Casualties.`)
	for (let sp of friendly_sps_at_area(FRANCE, FRENCH_CASUALTIES))
		logi(`${sp_num(sp)} ${sp_type_name(sp_type(sp))}`)
	increase_vp(RUSSIA, Math.floor(count / 3))
}

// === EVENTS ===
function event_state(event) {
	return data.cards[event].state_name
}

function active_event(player = A) {
	return G.event[player]
}

function reset_active_event(player = A) {
	G.event[player] = -1
}

function set_active_event(event, player = card_owner(event)) {
	G.event[player] = event
}

function add_persistent_event(event = active_event(), keywords = {}) {
	map_set(G.events, event, Object.assign({ remove: remove_when(event) }, keywords))
}

function delete_persistent_event(event = active_event()) {
	map_delete(G.events, event)
}

function remove_when(event) {
	if (event === C_LOGISTICS_COLLAPSE)
		return G.end_turn
	if (event === C_WELL_DISCIPLINED_RETREAT || event === C_EXTREME_WEATHER_FR)
		return turn() + 1
	if ((event === C_COMMAND_FRICTION || event === C_POOR_COMMUNICATIONS) && (is_resource_turn() || TURN_PHASES.indexOf(G.phase) > TURN_PHASES.indexOf(PHASE_PLACE_ORDERS)))
		return turn() + 1
	return turn()
}

function is_event_active(event) {
	return map_has(G.events, event)
}

function event_keyword(event, keyword, fallback = null) {
	return map_get(G.events, event, null)?.[keyword] ?? fallback
}

function can_play_event(event) {
	if (card_season(event) !== season() && card_season(event) !== BOTH)
		return false
	const pred = C[event_state(event)]
	if (typeof pred === "function")
		return pred()
	return true
}

function is_battle_event(event) {
	return data.cards[event].type === 2 // see tools/gendata.js
}

function can_apply_event(event, ...args) {
	if (is_battle_event(event)) {
		if (phase() !== PHASE_BATTLES_PHASE || !does_battle_event_have_effect(event))
			return false
	} else if (!is_event_active(event))
		return false
	const pred = X[event_state(event)]
	if (typeof pred === "function")
		return pred(...args)
	return true
}

function apply_event(event, ...args) {
	log_card(event)
	const out = E[event_state(event)]?.(...args)
	if (out !== undefined)
		return out
}

// Used in P.event, P.resolve_event, and P.apply_event
// eslint-disable-next-line no-unused-vars
function begin_event(event, no_log) {
	set_active_event(event, A)
	if (!no_log)
		card_box_begin()
}

// Used in P.event, P.resolve_event, and P.apply_event
// eslint-disable-next-line no-unused-vars
function end_event(event, no_log) {
	if (!no_log)
		card_box_end()
	reset_active_event(A)
	discard_or_remove_card(event)
}

/* COMMON EVENT STATES */
P.event = script(`
	// L.card
	eval { begin_event(L.card) }
	call (event_state(L.card)) { info: L.info }
	call event_done
	eval { end_event(L.card) }
`)

P.must_play_event = function() {
	// L.card, L.no_log
	if (L.card === C_HOLY_MOTHER_RUSSIA_RU)
		goto(event_state(C_HOLY_MOTHER_RUSSIA_RU))
	else
		goto("event", { card: L.card })
}

P.resolve_event = script(`
	// L.card, L.area?, L.no_log?
	eval { begin_event(L.card, L.no_log) }
	call (event_state(L.card) + "_resolve") { area: L.area }
	call event_done
	eval { end_event(L.card, L.no_log) }
`)

P.apply_event = script(`
	eval {
		begin_event(L.card)
		log_card(L.card)
	}
	call (event_state(L.card) + "_apply") { area: L.area }
	eval { end_event(L.card) }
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

P.shift_initiative = {
	// L.in_favor_of, L.amount?
	_begin() {
		L.amount ??= 1
		L.amount = initiative() === L.in_favor_of ? Math.min(4 - initiative_level(), L.amount) : L.amount
	},
	inactive: "shift Initiative",
	prompt() {
		if (L.amount > 0) {
			prompt_card(`Shift Initiative ${L.amount} spaces in favor of ${ROLES[L.in_favor_of]}.`)
			action_initiative_marker()
			button_next()
		} else {
			prompt_card(`Cannot shift Initiative further.`)
			button_pass()
		}
	},
	next() { this.initiative() },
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

P.shift_vp = {
	// L.in_favor_of, L.amount?
	_begin() {
		L.amount ??= 1
	},
	inactive: "shift VP",
	prompt() {
		prompt_card(`Shift VP ${L.amount} spaces in favor of ${ROLES[L.in_favor_of]}.`)
		action_vp_marker()
		button_next()
	},
	next() { this.vp() },
	vp() {
		push_undo()
		increase_vp(L.in_favor_of, L.amount)
		if (!check_sudden_death())
			end()
	}
}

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

P.leader_goes_home = {
	// L.leader, L.pred?
	_begin() {
		L.pred ??= TRUE
	},
	inactive() { return `send ${format_leader(L.leader)} home` },
	prompt() {
		if (!L.pred || !leader_on_map(L.leader)) {
			prompt_card(`No effect.`)
			button_confirm()
		} else {
			prompt_card(`Remove ${format_leader(L.leader)} from ${format_area(leader_location(L.leader))}.`)
			action_leader(L.leader)
		}
	},
	leader(_) {
		push_undo()
		move_leader(L.leader, POOL)
		end()
	},
	confirm() {
		push_undo()
		end()
	}
}

P.discard_card = {
	// L.return?
	prompt() {
		if (has_any_card(A) && (active_event(A) === -1 || count_non_dummy_cards_in_hand(A) > 1)) {
			prompt_card(`Discard a card from your hand.`)
			non_dummy_cards_in_hand(A).filter(card => card !== active_event(A)).forEach(action_card)
		} else {
			prompt_card(`No cards in hand to discard.`)
			button_confirm()
		}
	},
	card(card) { this.complete(card) },
	confirm() { this.complete(-1) },
	complete(card) {
		push_undo({ card })
		if (card > -1)
			discard_card(card)
		if (L.return)
			L.L.$ = card
		end()
	},
	_undo(new_L) {
		return_from_discard(new_L.card)
		delete new_L.card
	}
}

P.rally_sp = new SPOperation(
	"Rally", rally_actions, rally_sp, undo_rally_sp, EXHAUSTED_SP_TYPES
)

P.exhaust_sp = new SPOperation(
	"Exhaust", exhaust_actions, exhaust_sp, undo_exhaust_sp, FRESH_SP_TYPES
)

P.eliminate_sp = new SPOperation(
	"Eliminate", eliminate_actions, eliminate_sp, undo_eliminate_sp
)

P.increase_devastation = {
	// L.area, L.amount = 1
	_begin() {
		if (devastation(L.area) === 3)
			end()
		L.amount ??= 1
	},
	prompt() {
		prompt_card(`Increase devastation at ${format_area(L.area)} to ${devastation(L.area) + L.amount}.`)
		action_area(L.area)
		button_confirm()
	},
	confirm() { this.area() },
	area(_) {
		push_undo()
		increase_devastation(L.area, L.amount)
		log(`Devastation at ${format_area(L.area)} increased to ${devastation(L.area)}.`)
		end()
	}
}

P.increase_devastation_auto = function() {
	L.amount ??= 1
	if (devastation(L.area) < 3)
		increase_devastation(L.area, L.amount)
	log(`Devastation at ${format_area(L.area)} increased to ${devastation(L.area)}.`)
	end()
}

// Infantry reinforcements.
P.event_infantry_reinforcements = {
	// L.areas, L.count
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
		map_incr(L.placed, area)
		if (--L.count === 0)
			end()
	},
	pass() {
		push_undo()
		end()
	},
	_end() {
		map_for_each(L.placed, (area, num) => {
			logi(format_area(area))
			logii(`${num} ${sp_type_name(FRESH_INFANTRY)}`)
		})
	}
}

P.event_attrition_losses = script(`
	// L.losses, L.areas, L.types?, L.strength?, L.moving?
	eval {
		init_attrition()
		set_attrition_losses_remaining(L.losses)
	}
	// NOTE: Undefined properties will be stripped with JSON serialization.
	call assign_attrition_losses { areas: L.areas, types: L.types, strength: L.strength, moving: L.moving }
	eval {
		log_attrition_losses()
		reset_attrition()
	}
`)

// Remove all orders at an area.
P.remove_all_orders = {
	_begin() {
		// L.area, L.type
		if (L.type !== undefined)
			L.orders = orders_at_area(A, L.area).filter(order => order_type(order) === L.type)
		else
			L.orders = orders_at_area(A, L.area)
		log("Removed")
	},
	prompt() {
		if (L.type !== undefined)
			prompt_card(`Remove all ${order_type_name(L.type)} orders at ${format_area(L.area)}. (${L.orders.length} remaining)`)
		else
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

// Remove a depot.
P.remove_depot = {
	// L.return?, L.area?
	prompt() {
		if (count_depots_on_map(A) === 0) {
			prompt_card("No depots on map.")
			button_confirm()
		} else if (L.area !== undefined) {
			prompt_card(`Remove depot from ${format_area(L.area)}.`)
			action_depot(depot_at_area(A, L.area))
		} else {
			prompt_card(`Remove a depot from ${area_list_or(areas_with_depots(A))}.`)
			all_depots_on_map(A).forEach(action_depot)
		}
	},
	depot(depot) {
		push_undo({ area: depot_area(depot) })
		// log(`Removed depot from ${format_area(area)}.`)
		remove_depot(depot)
		if (L.return)
			L.L.$ = depot
		end()
	},
	_undo(new_L) {
		if (new_L.area !== undefined) {
			add_depot(A, new_L.area)
			delete new_L.area
		}
	},
	confirm() {
		push_undo()
		if (L.return)
			L.L.$ = -1
		end()
	}
}

// Eliminate all leaders at an area.
P.eliminate_leader = {
	prompt() {
		prompt(`No more friendly SPs: eliminate all leaders at ${format_area(L.area)}.`)
		leaders_at_area(A, L.area).forEach(action_leader)
	},
	leader(leader) {
		push_undo()
		log("Eliminated")
		logi(format_leader(leader))
		eliminate_leader(leader)
		if (!has_friendly_leader(A, L.area) && !check_sudden_death())
			end()
	}
}

// Relocate a leader to an area.
P.relocate_leader = {
	// L.leader, L.supply?
	prompt() {
		if (L.leader === L_ALEXANDER)
			prompt_card(`Relocate ${format_leader(L_ALEXANDER)} to any area containing another Russian leader.`)
		else
			prompt_card(`Relocate ${format_leader(L.leader)} to any${L.supply ? " in-supply" : ""} area with friendly SPs.`)
		area_actions(area => could_relocate(L.leader, L.supply, area))
	},
	area(area) {
		push_undo()
		move_leader(L.leader, area)
		logii(format_area(area))
		end()
	}
}

// Designate a connection.
P.designate_connection = {
	_begin() {
		L.from = -1
	},
	prompt() {
		if (L.from === -1) {
			prompt_card(`Designate one connection used to enter battle at ${format_area(G.battle)}. ` + L.effect)
			all_player_from(opponent(A), G.battle).forEach(from => action_connection(from, G.battle))
		} else {
			prompt_card(`Designated the connection from ${format_area(L.from)} to ${format_area(G.battle)}.`)
			button_confirm()
		}
	},
	connection(cid) {
		push_undo()
		L.from = find_connection_other(cid, G.battle)
		log(`Designated connection from ${format_area(L.from)} to ${format_area(G.battle)}.`)
	},
	confirm() {
		push_undo()
		end(L.from)
	}
}

/* EVENTS */
// RU #1: Well-Disciplined Retreat
P.well_disciplined_retreat = new ConfirmEvent(
	"For this, and the next, turn Russia suffers no exhaustion when using Evade orders.",
	true,
	"retreat in good order"
)

P.well_disciplined_retreat_apply = new ConfirmEvent(
	"No exhaustion when executing Evade orders.",
	false,
	"retreat in good order"
)

// RU #2: Confused Retreat
P.may_play_confused_retreat = new MayPlayEvent(
	C_CONFUSED_RETREAT,
	"to place Evade orders",
)

P.confused_retreat = script(`
	call shift_initiative { in_favor_of: FRANCE, amount: 1 }
	goto confused_retreat_place
`)

P.confused_retreat_place = new PlaceOrdersOfType(EVADE, 2, area => has_friendly_sp(RUSSIA, area))

// RU #3: Opolchenie
const OPOLCHENIE_AREAS = array_sort([ S_MOSCOW, S_KALUGA, S_SMOLENSK, S_PSKOV, S_KIEV ])

P.opolchenie = {
	_begin() {
		L.areas = OPOLCHENIE_AREAS.filter(is_russian_controlled)
		log(`Placed 2 ${sp_type_name(EXHAUSTED_INFANTRY)}`)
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
		logi(format_area(area))
		end()
	}
}

// RU #4: Evasive Maneuvers
P.may_play_evasive_maneuvers = new MayPlayEvent(
	C_EVASIVE_MANEUVERS,
	"to execute all Forced March orders first this turn",
)

P.evasive_maneuvers = function() {
	G.first_player = RUSSIA
	goto("evasive_maneuvers_confirm")
}

P.evasive_maneuvers_confirm = new ConfirmEvent(
	[
		"This turn, Russia executes all Forced March orders first.",
		"Russian forces using Forced March orders may not end moves in or adjacent to French-occupied areas."
	],
	true,
	"conduct a quick retreat"
)

// RU #5: Idle Reserves
C.idle_reserves = function() { return defender() === RUSSIA }

P.idle_reserves = function() {
	if (is_event_active(C_THE_IMPERIAL_GUARD))
		goto("idle_reserves_no_effect")
	else
		goto("idle_reserves_cancel")
}

P.idle_reserves_no_effect = new ConfirmEvent(
	`No effect: France played ${format_card(C_THE_IMPERIAL_GUARD)}.`,
	false,
	`see their plans thwarted`
)

P.idle_reserves_cancel = new ConfirmEvent(
	`All Imperial Guard SPs fight X0.`,
	false,
	`make the Emperor hesitate`
)

// RU #6: Bagration's Retreat
function bagrations_retreat_areas(destination) {
	const area = leader_location(L_BAGRATION)
	let areas = [ area ]
	get_all_adjacent(area)?.forEach(adj => {
		if (
			has_friendly_sp(RUSSIA, adj)
			&& has_any_sp_not_moved(RUSSIA, adj)
			&& is_move_possible(RUSSIA, adj, destination)
		) {
			set_add(areas, adj)
		}
	})
	return areas
}

function valid_bagrations_retreat_destinations(_) {
	if (!leader_on_map(L_BAGRATION))
		return null

	let area = leader_location(L_BAGRATION)
	let distance = (has_sp_of_type(RUSSIA, FRESH_CAVALRY, area) || has_sp_of_type(RUSSIA, FRESH_COSSACK, area)) ? 3 : 2

	return areas_in_radius(RUSSIA, area, distance, dest => {
		return is_russian_controlled(dest)
		&& (is_key_city(dest) || has_friendly_depot(RUSSIA, dest))
	})
}

C.bagrations_retreat = function() {
	return leader_location(L_BAGRATION) === L.area
	&& valid_bagrations_retreat_destinations(L.area)?.length > 0
}

P.may_play_bagrations_retreat = script(`
	call prompt_may_play_bagrations_retreat { info: L.area }
	if (!L.$) {
		goto forced_march { area: L.area }
	}
`)

P.prompt_may_play_bagrations_retreat = new MayPlayEvent(
	C_BAGRATIONS_RETREAT,
	"to allow SPs in adjacent areas to use this Forced March order",
	`choose to play ${format_card(C_BAGRATIONS_RETREAT)}`,
	true
)

P.bagrations_retreat = script(`
	set L.area L.info
	eval { delete L.info }
	call bagrations_retreat_designate { origin: L.area }
	eval { add_persistent_event(C_BAGRATIONS_RETREAT, { destination: L.$ }) }
	goto resolve_event { card: C_BAGRATIONS_RETREAT }
`)

P.bagrations_retreat_designate = new DesignateArea(
	"Russian forces in adjacent areas use this order if they move to {S}.",
	"decide on retreat plans",
	valid_bagrations_retreat_destinations,
	false,
	true
)

P.bagrations_retreat_resolve = {
	_begin() {
		L.destination = event_keyword(C_BAGRATIONS_RETREAT, "destination")
		L.areas = bagrations_retreat_areas(L.destination)
	},
	inactive: "retreat towards the cities",
	prompt() {
		prompt(`Select next area to move. (${area_list_or(L.areas)})`)
		L.areas.forEach(action_area)
		button_done()
	},
	area(area) {
		push_undo()
		set_delete(L.areas, area)
		call_or_goto(L.areas.length > 0, "forced_march", { area })
	},
	done() {
		push_undo()
		end()
	},
	_end() {
		delete_persistent_event(C_BAGRATIONS_RETREAT)
	}
}

// RU #7: Indecision
P.may_play_indecision = function() {
	if (L.response_to === "the_imperial_guard")
		goto("may_play_indecision_cancel_card")
	else
		goto("may_play_indecision_cancel_order_change")
}

P.may_play_indecision_cancel_card = new MayPlayEvent(
	C_INDECISION,
	`cancel the effect of ${format_card(C_THE_IMPERIAL_GUARD)}`,
)

P.may_play_indecision_cancel_order_change = new MayPlayEvent(
	C_INDECISION,
	`cancel ${format_leader(L_NAPOLEON)}'s order change`,
)

P.indecision = function() {
	if (G.napoleon_change === undefined)
		goto("indecision_cancel_the_imperial_guard")
	else
		goto("indecision_nappy_order_change")
}

P.indecision_cancel_the_imperial_guard = {
	prompt() {
		prompt_card(`Cancel the effect of ${format_card(C_THE_IMPERIAL_GUARD)} (cannot be undone).`)
		button_confirm()
	},
	confirm() {
		clear_undo()
		log(`Cancelled ${format_card(C_THE_IMPERIAL_GUARD)}.`)
		discard_or_remove_card(C_THE_IMPERIAL_GUARD)
		remove_battle_event(C_THE_IMPERIAL_GUARD)
		set_delete(G.played_cards[FRANCE], C_THE_IMPERIAL_GUARD)
		end()
	}

}

P.indecision_nappy_order_change = {
	prompt() {
		prompt_card(`Cancel the effect of ${format_leader(L_NAPOLEON)}'s order change (cannot be undone).`)
		button_confirm()
	},
	confirm() {
		clear_undo()
		log(`Cancelled ${format_leader(L_NAPOLEON)}'s order change.`)
		place_order(G.napoleon_change.removed, leader_location(L_NAPOLEON))
		remove_order(G.napoleon_change.placed)
		end()
	}
}

// RU #8: Fighting Withdrawal
C.fighting_withdrawal = function() { return defender() === RUSSIA }
E.fighting_withdrawal = function() { adjust_losses(-2, -2) }

P.fighting_withdrawal = new ConfirmEvent(
	[
		`Both sides losses are reduced by 2.`,
		`No pursuit after battle, but Russia must retreat.`
	],
	false,
	`extricate itself from the Grande Armée`
)

// RU #9: Uninspired Tactics
C.uninspired_tactics = function() { return defender() === RUSSIA && (is_fortress_town(G.battle) || has_defend_order()) }
E.uninspired_tactics = function() { adjust_losses(0, 1) }

P.uninspired_tactics = new ConfirmEvent(
	`French losses +1.`,
	false,
	`make France pay dearly for their frontal assault`
)

// RU #10: Scorched Earth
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
		area_actions((area) => {
			return !set_has(L.areas, area)
			&& devastation(area) < 3
			&& (has_friendly_sp(RUSSIA, area) || has_friendly_sp_adjacent(RUSSIA, area))
		})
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

// RU #11: Holy Mother Russia (must-play event)
function enemy_controlled_key_cities(player) {
	return all_key_cities().filter(area => is_enemy_controlled(player, area))
}

P.holy_mother_russia_ru = script(`
	eval { set_active_event(C_HOLY_MOTHER_RUSSIA_RU) }
	call holy_mother_russia_ru_confirm
	eval { reset_active_event(RUSSIA) }
`)


P.holy_mother_russia_ru_confirm = new ConfirmEvent(
	[
		"Receive two additional orders.",
		"France will designate an area after resolving their actions."
	],
	true,
	"face the dissatisfaction of the rank-and-file",
	true
)

P.holy_mother_russia_ru_resolve = script(`
	log "Russia +2 orders."
	goto holy_mother_russia_ru_designate
`)

P.holy_mother_russia_ru_designate = new DesignateArea(
	"The side controlling {S} at the end of the turn gains +1 VP.",
	"exploit Russian troops' dissatisfaction",
	enemy_controlled_key_cities,
	true,
	false
)

// RU #12, FR #6, FR #17: Outflanking
const COULD_CANCEL_OUTFLANKING = [
	array_sort([ C_DELAYED_FORCES_FR, C_THE_OLD_GUARD ]),	// Russia
	array_sort([ C_POOR_COORDINATION_RU, C_DELAYED_FORCES_RU, C_FORTIFICATIONS ]) // France
]

// Used in multiple cancelling events' scripts.
// eslint-disable-next-line no-unused-vars
function opponent_played_outflanking(player = A) {
	if (player === FRANCE)
		return is_battle_event_active(C_OUTFLANKING_RU)
	return is_battle_event_active(C_OUTFLANKING_FR_1) || is_battle_event_active(C_OUTFLANKING_FR_2)
}

function is_outflanking_cancelled(player) {
	return COULD_CANCEL_OUTFLANKING[player].some(event => is_battle_event_active(event))
}

function outflanking_strength() {
	var count = 0
	var main_force_from = attacker_data().outflanking
	friendly_sps_at_area(attacker(), G.battle)?.forEach(sp => {
		if (sp_from(sp) !== main_force_from)
			count += sp_num(sp)
	})
	return count
}

C.outflanking = function() { return attacker() === A && count_connections_used(A) > 1 }
E.outflanking = function() { L.combat_value[L.defender] -= outflanking_strength() }

P.outflanking = function() {
	if (is_outflanking_cancelled(A))
		goto("outflanking_no_effect")
	else
		goto("outflanking_confirm")
}

P.outflanking_no_effect = {
	_begin() { L.cards = COULD_CANCEL_OUTFLANKING[A].filter(event => is_battle_event_active(event)) },
	prompt() {
		prompt(`No effect: ${array_join_and(L.cards.map(format_card))} was played.`)
		button_confirm()
	},
	confirm() {
		push_undo()
		L.cards.forEach(card => log(`${format_card(card)}: No effect.`))
		end()
	}
}

P.outflanking_confirm = new ConfirmEvent(
	`Confirm: {I} will designate a connection as the main attack.`,
	false,
	`attack {I} from multiple directions`
)

P.outflanking_resolve = script(`
	active (defender())
	call designate_connection { effect: "Forces entering across other connections fight X0." }
	eval { player_battle_data(attacker()).outflanking = L.$ }
`)

P.cancel_outflanking = {
	_begin() {
		L.card = A === RUSSIA ? C_OUTFLANKING_FR_1 : C_OUTFLANKING_RU
	},
	prompt() {
		prompt_card(`Cancels the effect of ${format_card(L.card)}.`)
		button_confirm()
	},
	confirm() {
		push_undo()
		log(`Cancels the effect of ${format_card(L.card)}.`)
		end()
	}
}

// RU #13: Garrison Troops
function path_exists(player, a, b, visited = []) {
	if (a === b)
		return true
	if (is_enemy_controlled(player, a) || is_enemy_controlled(player, b))
		return false
	if (set_has(visited, a))
		return false

	set_add(visited, a)

	for (let area of get_all_adjacent(a)) {
		if (path_exists(player, area, b, visited))
			return true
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
			prompt_card(`Select an SP to move. (${5 - L.count} remaining)`)
			sp_actions(A, L.areas, ALL_SP_TYPES, null, null, null)
		} else {
			const area = sp_area(L.selected)
			prompt(`Select a destination for the ${sp_type_name(sp_type(L.selected))} SP at ${format_area(area)}.`)
			area_actions(dest => has_friendly_leader(A, dest) && path_exists(A, area, dest))
		}
		if (globalThis.RTT_FUZZER || L.selected === -1)
			button_pass()
	},
	sp(sp) {
		push_undo()
		L.selected = sp
	},
	area(area) {
		push_undo()
		const type = sp_type(L.selected)
		move_sp(A, sp_area(L.selected), area, type, 1, sp_strength(L.selected), sp_from(L.selected), sp_moving(L.selected))

		if (!map_has(L.moved, area)) map_set(L.moved, area, [])
		map_incr(map_get(L.moved, area), type)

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

// RU #14: Extreme Weather (must-play event)
P.extreme_weather_ru = script(`
	call extreme_weather_ru_confirm
	call draw_card_to_hand
`)

P.extreme_weather_ru_confirm = new ConfirmEvent(
	[
		"France -2 orders this turn.",
		"1 fresh SP in each force using Forced March or March orders is exhausted."
	],
	true,
	"retreat amid the harsh weather",
)

// RU #15: Pride and Hesitation
C.pride_and_hesitation = function() { return is_french_controlled(S_MOSCOW) }
X.pride_and_hesitation = function() { return A === FRANCE && last_moved_area() === S_MOSCOW && any_leader_selected_to_move() }
E.pride_and_hesitation = function() { decrease_vp(FRANCE, 1) }

P.pride_and_hesitation = script(`
	call shift_initiative { in_favor_of: RUSSIA }
	goto pride_and_hesitation_confirm
`)

P.pride_and_hesitation_confirm = new ConfirmEvent(
	`This turn, Russia +1 VP if any French leaders leave ${format_area(S_MOSCOW)}`,
	true,
	`exploit ${format_leader(L_NAPOLEON)}'s hubris`
)

// RU #16: Kutuzov Appointed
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

C.kutuzov_appointed = function() { return month() >= AUG }

P.kutuzov_appointed = script(`
	call place_kutuzov
	call receive_free_order { type: RALLY }
	if (is_russian_disorganization_and_confusion()) {
		call end_russian_disorganization_and_confusion
	}
`)

P.place_kutuzov = new PlaceLeader(
	L_KUTUZOV,
	areas_with_most_russian_sps,
	"appoint Mikhail Kutuzov",
	[ FRESH_INFANTRY, FRESH_COSSACK ]
)

P.end_russian_disorganization_and_confusion = {
	_begin() { L.order = G.orders.findIndex(area => area === OUT_OF_PLAY) },
	inactive: "rally the troops",
	prompt() {
		prompt(`End of Russian Disorganization & Confusion: Add the removed Rally order to your pool.`)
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

// RU #17: The Finland Corps
C.the_finland_corps = function() { return month() >= AUG }

const FINLAND_CORPS_SOURCES = array_sort([ S_RIGA, S_LIVONIA, S_PSKOV ])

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

// RU #18: Treaty of Bucharest
const TREATY_OF_BUCHAREST_AREAS = array_sort([ S_UKRAINE, S_MOLDAVIA ])

C.treaty_of_bucharest = function() { return month() >= AUG }

P.treaty_of_bucharest = {
	_begin() {
		L.count = 3
		log("Placed")
	},
	prompt() {
		if (!leader_on_map(L_CHICHAGOV)) {
			prompt_card(`Place ${format_leader(L_CHICHAGOV)} at ${area_list_or(TREATY_OF_BUCHAREST_AREAS)}.`)
			TREATY_OF_BUCHAREST_AREAS.forEach(action_area)
		} else if (!has_friendly_sp(RUSSIA, leader_location(L_CHICHAGOV))) {
			prompt_card(`Place ${L.count} Infantry at ${format_area(leader_location(L_CHICHAGOV))}.`)
			action_area(leader_location(L_CHICHAGOV))
		} else {
			prompt_card(`Place ${L.count} Infantry at ${area_list_or(TREATY_OF_BUCHAREST_AREAS)}.`)
			TREATY_OF_BUCHAREST_AREAS.forEach(action_area)
		}
	},
	area(area) {
		push_undo()
		logi(format_area(area))
		if (!leader_on_map(L_CHICHAGOV)) {
			move_leader(L_CHICHAGOV, area)
			logii(format_leader(L_CHICHAGOV))
		} else {
			add_sp(RUSSIA, area, FRESH_INFANTRY, 1)
			logii(`1 Infantry`)
			if (--L.count === 0)
				end()
		}
	}
}

// RU #19: The Czar Leaves The Army
C.the_czar_leaves_the_army = function() { return leader_on_map(L_ALEXANDER) }

P.the_czar_leaves_the_army = script(`
	call leader_goes_home { leader: L_ALEXANDER }
	goto draw_card_to_hand
`)

// RU #20: Flying Columns
P.may_play_flying_columns = new MayPlayEvent(
	C_FLYING_COLUMNS,
	"to place Cossack Raid orders",
)

P.flying_columns = script(`
	call shift_initiative { in_favor_of: RUSSIA, amount: 1 }
	goto flying_columns_place
`)

P.flying_columns_place = new PlaceOrdersOfType(COSSACK_RAID, 2, area => has_cossack(RUSSIA, area))

// RU #21: Overstretched Logistics
P.overstretched_logistics = script(`
	call overstretched_logistics_confirm
	goto_active FRANCE resolve_event { card: C_OVERSTRETCHED_LOGISTICS }
`)

P.overstretched_logistics_confirm = new ConfirmEvent(
	`Confirm event play? (cannot be undone)`,
	false,
	`confirm play of ${format_card(C_OVERSTRETCHED_LOGISTICS)}`
)

P.overstretched_logistics_resolve = {
	inactive: "contend with poor logistics",
	prompt() {
		var msg = `Add 1 to distance when checking Attrition this turn.`
		const depots = all_depots_on_map(A)
		if (depots.length > 0) {
			msg = `Remove a depot marker or ` + msg[0].toLowerCase() + msg.substring(1)
			depots.forEach(action_depot)
		}
		prompt_card(msg)
		button("add_1_to_attrition_distance")
	},
	depot(depot) {
		push_undo()
		log(`Removed a depot from ${format_area(depot_area(depot))}`)
		remove_depot(depot)
		end()
	},
	add_1_to_attrition_distance() {
		push_undo()
		add_persistent_event(C_OVERSTRETCHED_LOGISTICS)
		log(`France adds 1 to the distance to the nearest depot when checking Attrition.`)
		end()
	}
}

// RU #22: City Ablaze!
function could_play_city_ablaze(from, to) {
	if (A === RUSSIA && (phase() !== EVADE && phase() !== PHASE_BATTLES_PHASE))
		return false
	if (A === RUSSIA)
		return is_key_city(from) && (count_moving_sps(from) === count_sps(RUSSIA, from))
	return is_key_city(to) && !has_any_sp(to)
}

P.city_ablaze_warn = new ConfirmEvent(
	`Russia may play ${format_card(C_CITY_ABLAZE)}. Confirm move?`,
	false,
	`bask in false glory`
)

P.may_play_city_ablaze = new MayPlayEvent(
	C_CITY_ABLAZE,
	`to increase devastation and draw a card`,
	`burn the city`
)

P.city_ablaze = script(`
	call set_devastation { area: L.info, amount: 3 }
	call shift_vp { in_favor_of: RUSSIA, amount: 1 }
	if (initiative() === FRANCE) {
		call shift_initiative { in_favor_of: RUSSIA, amount: 1 }
	} else {
		log "France does not have the Initiative."
	}
`)

P.set_devastation = {
	prompt() {
		prompt_card(`Set devastation at ${format_area(L.area)} to ${L.amount}.`)
		action_area(L.area)
		button_confirm()
	},
	confirm() { this.area() },
	area(_) {
		push_undo()
		log(`Devastation at ${format_area(L.area)} set to ${L.amount}.`)
		set_devastation(L.area, L.amount)
		end()
	}
}

// RU #23, FR #30: Stubborn Rearguard
P.may_play_stubborn_rearguard = function() {
	if (A === RUSSIA)
		goto("may_play_stubborn_rearguard_ru")
	else
		goto("may_play_stubborn_rearguard_fr")
}

P.may_play_stubborn_rearguard_ru = new MayPlayEvent(
	C_STUBBORN_REARGUARD_RU,
	`cancel any losses from pursuit after this battle`,
	`hold the line`
)

P.may_play_stubborn_rearguard_fr = new MayPlayEvent(
	C_STUBBORN_REARGUARD_FR,
	`cancel any losses from pursuit after this battle`,
	`hold the line`
)

P.stubborn_rearguard = script(`
	call stubborn_rearguard_confirm
	eval { clear_undo() }
	goto end_battle
`)

P.stubborn_rearguard_confirm = new ConfirmEvent(
	`Cancel any losses from pursuit after this battle (cannot be undone)`,
	false,
	`hold the line`
)

// RU #24: New Posting
P.new_posting = {
	_begin() {
		L.leaders = all_leaders(RUSSIA).filter(leader_on_map)
		if (L.leaders.length > 0) {
			L.leader = -1
			log("Relocated")
		} else {
			end()
		}
	},
	inactive: "relocate generals",
	prompt() {
		if (L.leader === -1) {
			prompt_card(`Select next leader to relocate. (${array_join_or(L.leaders.map(format_leader))})`)
			L.leaders.forEach(action_leader)
		} else {
			prompt_card(`May not voluntarily leave ${format_leader(L_ALEXANDER)} alone at ${format_area(leader_location(L.leader))}.`)
		}
		button_done()
	},
	leader(leader) {
		push_undo()
		L.leader = leader
		logi(format_leader(leader))
		if (
			leader_location(leader) !== leader_location(L_ALEXANDER)
			|| leaders_at_area(RUSSIA, leader_location(L_ALEXANDER)).length > 2
		) {
			call_or_goto(L.leaders.length > 1, "relocate_leader", { leader, supply: 1 })
		}
	},
	_resume() {
		set_delete(L.leaders, L.leader)
		L.leader = -1
	},
	done() {
		push_undo()
		end()
	}
}

// RU #25, RU #26: Exhausting March
function count_moving_sps(area = last_moved_area()) {
	return map_get(G.sps, area)?.reduce((a, sp) => {
		return sp_moving(sp) ? a + sp_num(sp) : a
	}, 0) ?? 0
}

function is_track_connection(a, b) {
	return get_track_adjacent(a)?.includes(b) ?? false
}

function exhausting_march_losses() {
	let count = Math.ceil(count_moving_sps() / 5)
	for (let i = 0; i < G.move.path.length - 1; ++i) {
		if (is_track_connection(G.move.path[i], G.move.path[i + 1]))
			++count
	}
	return count
}

P.exhausting_march_warn = {
	prompt() {
		prompt(`Russia may play ${format_card(C_EXHAUSTING_MARCH_1)} to inflict attrition losses on the moving force.`)
		button_confirm()
	},
	confirm() {
		end()
	}
}

P.may_play_exhausting_march = new MayPlayEvent(
	[ C_EXHAUSTING_MARCH_1, C_EXHAUSTING_MARCH_2 ],
	"inflict attrition losses on the French force",
)

P.exhausting_march = script(`
	call exhausting_march_confirm
	goto_active FRANCE resolve_event { card: active_event(RUSSIA), no_log: 1 }
`)

P.exhausting_march_confirm = new ConfirmEvent(
	"Confirm event play? (cannot be undone)",
	false,
	"draw the French into devastated fields",
	true
)

P.exhausting_march_resolve = function() {
	let losses = exhausting_march_losses()
	log_masked(FRANCE, `France takes ${losses} attrition losses.`, `France takes attrition losses.`)
	goto("event_attrition_losses", {
		losses, areas: last_moved_area(), strength: HALF_STRENGTH, moving: 1
	})
}

// RU #27: Unexpected Retreat
function has_austrian_sp(area) {
	return has_sp_of_type(FRANCE, FRESH_AUSTRIAN_INFANTRY, area)
	|| has_sp_of_type(FRANCE, EXHAUSTED_AUSTRIAN_INFANTRY, area)
}

function unexpected_retreat_areas() {
	return map_keys(G.battles)?.filter(area => has_friendly_sp(RUSSIA, area) && has_austrian_sp(area)) ?? []
}

P.unexpected_retreat = script(`
	call unexpected_retreat_confirm
	active FRANCE
	call resolve_event { card: C_UNEXPECTED_RETREAT }
	eval { delete_persistent_event(C_UNEXPECTED_RETREAT) }
`)

P.unexpected_retreat_confirm = new ConfirmEvent(
	`Confirm event play?`,
	true,
	`make the Austrians run away`
)

P.unexpected_retreat_resolve = {
	_begin() {
		L.areas = unexpected_retreat_areas()
		if (L.areas.length === 0)
			end()
	},
	prompt() {
		prompt_card(`Select next area from where Austrian SPs will Evade. (${area_list_or(L.areas)})`)
		L.areas.forEach(action_area)
	},
	area(area) {
		push_undo()
		set_delete(L.areas, area)
		log_h4(format_area(area), A)
		call_or_goto(L.areas.length > 0, "evade", { area })
	}
}

// RU #28: Poor Coordination
function count_track_connections_used(player, area) {
	return array_count(all_player_from(player, area), from => is_track_connection(from, area))
}

E.poor_coordination_ru = function() { L.combat_value[FRANCE] -= count_track_connections_used(FRANCE, G.battle)  }

P.poor_coordination_ru = script(`
	set L.count (count_track_connections_used(FRANCE, G.battle))
	call poor_coordination_ru_confirm { reduction: 3 * L.count, count: L.count }
	if (opponent_played_outflanking()) {
		goto cancel_outflanking
	}
`)

P.poor_coordination_ru_confirm = new ConfirmEvent(
	`French combat value -{L.reduction} for {L.count} track connections used.`,
	false,
	`disrupt French communications`
)

// RU #29: Cavalry Screening
P.cavalry_screening = new PlaceOrdersOfType(EVADE, 2, area => has_cavalry(A, area) || has_cossack(A, area))

// RU #30: Devastated Landscape
P.devastated_landscape = script(`
	call devastated_landscape_confirm
	eval { add_persistent_event(C_DEVASTATED_LANDSCAPE) }
	call_simul devastated_landscape_execute
	log "The effect of all Devastation markers is doubled this turn."
`)

P.devastated_landscape_confirm = new ConfirmEvent(
	`Confirm event play? (cannot be undone)`,
	false,
	`leave behind barren lands`,
	true
)

// NOTE: event_done has to use 'call' since the script runs forked.
P.devastated_landscape_execute = script(`
	call remove_all_forage_orders
	call devastated_landscape_effect_confirm
	call event_done { card: C_DEVASTATED_LANDSCAPE }
`)

P.remove_all_forage_orders = {
	_begin() {
		L.orders = placed_orders(FORAGE).filter(order => order_owner(order) === A)
		log("Removed Forage orders")
	},
	prompt() {
		if (L.orders.length > 0) {
			prompt_card(`Remove all Forage orders from ${area_list_and(L.orders.map(order_location))}.`, C_DEVASTATED_LANDSCAPE)
			L.orders.forEach(action_order)
		} else {
			prompt_card(`No Forage orders on map to remove.`, C_DEVASTATED_LANDSCAPE)
			button_next()
		}
	},
	order(order) {
		const area = order_location(order)
		push_undo({ area })
		logi(format_area(area))
		remove_order(order)
		set_delete(L.orders, order)
		if (L.orders.length === 0)
			end()
	},
	next() {
		push_undo()
		logi("Nothing")
		end()
	},
	_undo(new_L) {
		if (new_L.area !== undefined) {
			place_order_of_type(A, FORAGE, new_L.area)
			delete new_L.area
		}
	}
}

P.devastated_landscape_effect_confirm = new ConfirmEvent(
	`The effect of all Devastation markers is doubled this turn.`,
	false,
	`suffer from scorched earth`,
	true
)

// RU #31: Stoic Infantry
// Used in P.stoic_infantry_apply
// eslint-disable-next-line no-unused-vars
function stoic_infantry_count() {
	return Math.min(2, player_battle_data(RUSSIA)?.stoic_infantry ?? 0, count_sps_of_type(RUSSIA, EXHAUSTED_INFANTRY, G.battle))
}

C.stoic_infantry = function() { return defender() === RUSSIA && has_infantry(RUSSIA, G.battle) }

P.stoic_infantry = function() {
	player_battle_data(RUSSIA).stoic_infantry = 0
	goto("stoic_infantry_confirm")
}

P.stoic_infantry_confirm = new ConfirmEvent(
	`The first 2 Russian Infantry SPs to become exhausted this battle immediately rally again`,
	false,
	`hold the line`,
)

P.stoic_infantry_apply = script(`
	set L.count (stoic_infantry_count())
	while (L.count > 0) {
		call rally_sp { area: G.battle, type: EXHAUSTED_INFANTRY, strength: null, from: null, moving: null }
		decr L.count
	}
`)

// RU #32: The Artillery Corps
C.the_artillery_corps = function() { return has_friendly_leader(RUSSIA, G.battle) }
E.the_artillery_corps = function() {
	var increase = 1
	if (does_battle_event_have_effect(C_INFANTRY_SQUARES_FR))
		increase = 2
	adjust_losses(0, increase)
}

P.the_artillery_corps = function() {
	goto("the_artillery_corps_confirm", { increase: is_battle_event_active(C_INFANTRY_SQUARES_FR) ? 2 : 1 })
}

P.the_artillery_corps_confirm = new ConfirmEvent(
	`French losses +{L.increase}.`,
	false,
	`launch a cannonade`
)

// RU #33: Fortifications
X.fortifications = function() { return is_event_active(C_FORTIFICATIONS) && event_keyword(C_FORTIFICATIONS, "double") }

P.fortifications = script(`
	set L.double (has_order_of_type(A, DEFEND, G.battle))
	eval { add_persistent_event(C_FORTIFICATIONS, { double: L.double }) }
	if (L.double) {
		call fortifications_double_defense { area: G.battle }
	} else {
		call fortifications_place_defend
	}
	if (opponent_played_outflanking()) {
		goto cancel_outflanking
	}
`)

P.fortifications_double_defense = new ConfirmEvent(
	`Doubles effect of existing Defend order at {S}.`,
	false, // handled in caller script
	`fiercely defend their field fortifications`
)

P.fortifications_place_defend = new PlaceOrdersOfType(DEFEND, 1, area => area === G.battle)

// RU #34: Platov's Cossacks
C.platovs_cossacks = function() { return leader_location(L_PLATOV) === G.battle }
E.platovs_cossacks = function() { L.combat_value[FRANCE] -= count_cossack(RUSSIA, G.battle) }

P.platovs_cossacks = new ConfirmEvent(
	[
		`Cossack SPs fight X1`,
		`French combat value is decreased by the number of Cossacks present.`
	],
	false,
	`fight with Platov's fierce Cossacks`
)

// RU #35: Fickle Habsburgs
C.fickle_habsburgs = function() { return leader_location(L_SCHWARZENBERG) === G.battle }
E.fickle_habsburgs = function() { adjust_losses(-1, -1) }

P.fickle_habsburgs = new ConfirmEvent(
	[
		`Losses on both sides -1`,
		`Russia wins a tied battle.`
	],
	false,
	`fight an indecisive battle against the fickle Austrians`
)

// RU #36, FR #16: Infantry Squares
// Called in P.assign_battle_losses
// eslint-disable-next-line no-unused-vars
function has_opponent_played_infantry_squares(player) {
	return player === RUSSIA
		? does_battle_event_have_effect(C_INFANTRY_SQUARES_FR)
		: does_battle_event_have_effect(C_INFANTRY_SQUARES_RU)
}

C.infantry_squares_ru = function() { return count_infantry(RUSSIA, G.battle) >= 4 }
C.infantry_squares_fr = function() { return count_infantry(FRANCE, G.battle) + count_guard(FRANCE.battle) >= 2 }

X.infantry_squares_ru = function(player = A) { return player === FRANCE }
X.infantry_squares_fr = function(player = A) { return player === RUSSIA }

P.infantry_squares_ru = function() { goto("infantry_squares") }
P.infantry_squares_fr = function() { goto("infantry_squares") }

P.infantry_squares = new ConfirmEvent(
	[
		`{I}'s Cavalry SPs fight at X0.`,
		`{I}'s first loss in this battle must be a Cavalry SP, if possible.`
	],
	false,
	`organize its infantry in square formation`
)

P.apply_infantry_squares = function() {
	goto("exhaust_sp", { area: G.battle, types: [ FRESH_CAVALRY ], strength: null, from: null, moving: null })
}

// RU #37: Enveloping Moves
C.enveloping_moves = function() { return attacker() === RUSSIA && has_friendly_leader(RUSSIA, G.battle) }

P.enveloping_moves = new ConfirmEvent(
	`If more Russian than French fresh SPs at the end of battle, the battle is drawn and Russia wins.`,
	false,
	`launch a massed assault on French positions`
)

// RU #38: Konstantine's Corps
C.konstantines_corps = function() { return has_friendly_leader(RUSSIA, G.battle) }

P.konstantines_corps = new ConfirmEvent(
	[
		`Up to 3 Russian Infantry fight X2.`,
		`Russia draws a card if it wins the battle.`
	],
	false,
	`commit the elite V corps`
)

// RU #39: Cavalry Charge
C.cavalry_charge_ru = function() { return has_friendly_leader(RUSSIA, G.battle) }

P.cavalry_charge_ru = new ConfirmEvent(
	[
		`Up to 2 Russian Cavalry fight X2.`,
		`Russia draws a card if it wins the battle.`
	],
	false,
	`launch a cavalry charge`
)

// RU #40, FR #32: Delayed Forces
C.delayed_forces_ru = function() { return defender() === RUSSIA }
C.delayed_forces_fr = function() { return count_connections_used(RUSSIA) > 1 }

// Zeroes all forces not entering using the designated connection.
X.delayed_forces_ru = function(player, from) { return player === FRANCE && battle_event_data(C_DELAYED_FORCES_RU) !== from }
// Zeroes the force entering across the designated connection.
X.delayed_forces_fr = function(player, from) { return player === RUSSIA && battle_event_data(C_DELAYED_FORCES_FR) === from }

P.delayed_forces_ru = function() { goto("delayed_forces") }
P.delayed_forces_fr = function() { goto("delayed_forces") }

P.delayed_forces_ru_resolve = function() { goto("delayed_forces_resolve") }
P.delayed_forces_fr_resolve = function() { goto("delayed_forces_resolve") }

P.delayed_forces = script(`
	call delayed_forces_confirm
	if (opponent_played_outflanking()) {
		goto cancel_outflanking
	}
`)

P.delayed_forces_confirm = new ConfirmEvent(
	`{I} designates one connection used to enter battle.`,
	false,
	`withdraw before {I}'s forces arrive`
)

P.delayed_forces_resolve = script(`
	if (A === RUSSIA) {
		goto_active FRANCE designate_connection { effect: "French forces entering across all other connections fight at X0." }
	} else {
		goto designate_connection { effect: "All Russian forces entering across that connection fight at X0." }
	}
`)

// RU #41: Fierce Fighting
C.fierce_fighting_ru = function() { return defender() === RUSSIA && has_friendly_leader(RUSSIA, G.battle) }
E.fierce_fighting_ru = function() { adjust_losses(2, 2) }

P.fierce_fighting_ru = new ConfirmEvent(
	[
		`Both sides's losses +2`,
		`No pursuit after battle.`
	],
	false,
	`fiercely defend its positions`
)

// RU #42: Command Friction (must-play event)
function areas_with_multiple_enemy_leaders(player) {
	return areas_with_multiple_leaders(opponent(player))
}

P.command_friction = new ConfirmEvent(
	"France designates an area before either side places orders. Russia must discard a card to place orders there.",
	true,
	"bicker amongst themselves"
)

P.command_friction_resolve = new DesignateArea(
	"Russia must discard a card to place orders at {S}.",
	"start a fight",
	areas_with_multiple_enemy_leaders,
)

P.command_friction_discard_card = script(`
	eval { set_active_event(C_COMMAND_FRICTION) }
	call discard_card
	eval { reset_active_event() }
`)

// RU #43: Exhausted Horses
// Used in P.exhausted_horses_resolve
// eslint-disable-next-line no-unused-vars
function areas_with_cavalry_sps(player) {
	let areas = []
	map_for_each(G.sps, (area) => {
		if (on_map(area) && has_cavalry(player, area))
			set_add(areas, area)
	})
	return areas
}

P.exhausted_horses = script(`
	call exhausted_horses_confirm_play
	goto_active FRANCE resolve_event { card: C_EXHAUSTED_HORSES }
`)

P.exhausted_horses_confirm_play = new ConfirmEvent(
	"Confirm play? (cannot be undone)",
	false,
	"make the French suffer horrible losses among the horses",
	true
)

P.exhausted_horses_resolve = script(`
	call event_attrition_losses { losses: 2, areas: areas_with_cavalry_sps(FRANCE), types: [ FRESH_CAVALRY, EXHAUSTED_CAVALRY ] }
	goto exhausted_horses_confirm_effect
`)

P.exhausted_horses_confirm_effect = new ConfirmEvent(
	"French forces have a maximum move of 1 this turn, regardless of type/orders.",
	true,
	"suffer horrible losses among the horses"
)

// RU #44: Disease & Starvation
function eliminate_all_exhausted_sps(player, area) {
	eliminate_all_sps_pred(player, area, sp => is_exhausted_sp_type(sp_type(sp)))
}

P.disease_and_starvation = {
	_begin() {
		L.count = 4
		L.areas = filter_areas(area => devastation(area) >= 2 && has_friendly_sp(FRANCE, area))
	},
	prompt() {
		if (L.areas.length > 0) {
			prompt_card(`Select an area with a Devastation level of 2 or more to eliminate ${L.count} exhausted SPs. (${area_list_or(L.areas)})`)
			L.areas.forEach(action_area)
		} else {
			prompt_card(`No more areas with a Devastation level of 2 or more to eliminate French SPs.`)
			button_confirm()
		}
	},
	area(area) {
		clear_undo()
		set_delete(L.areas, area)
		const count = count_exhausted_sps(FRANCE, area)
		logi(format_area(area))
		if (L.count >= count) {
			logii(`${count} Exh. SPs`)
			L.count -= count
			eliminate_all_exhausted_sps(FRANCE, area)
			if (!check_sudden_death() && L.count === 0)
				end()
		} else {
			logii(`${L.count} Exh. SPs`)
			goto_active(FRANCE, "disease_and_starvation_choose", { area, count: L.count })
		}
	},
	confirm() {
		if (L.count === 4)
			logi(`Nothing`)
		end()
	}
}

P.disease_and_starvation_choose = {
	// L.area, L.count
	prompt() {
		prompt_card(`Eliminate ${L.count} exhausted SPs at ${format_area(L.area)}.`)
		eliminate_actions(A, L.area, EXHAUSTED_SP_TYPES, null, null, null)
	},
	sp(sp) {
		push_undo()
		eliminate_sp(sp)
		if (!has_friendly_sp(A, sp_area(sp))) {
			leaders_at_area(A, L.area)?.forEach(eliminate_leader)
			if (!check_sudden_death())
				end()
			return
		}
		if (--L.count === 0)
			end()
	}
}

// RU #45: Poor Logistics (must-play event)
P.poor_logistics = new ConfirmEvent(
	"This turn, Russia may not use Place Depot orders.",
	true,
	"suffer from poor military organization"
)

P.poor_logistics_apply = function() {
	executable_orders(RUSSIA).length = 0
	logi(`Russia may not place Place Depot orders.`)
	end()
}

// RU #46: Devastated Countryside (must-play event)
P.devastated_countryside = new ConfirmEvent(
	"The effect of Devastation markers is doubled for both sides this turn.",
	true,
	"scorch the land"
)

// RU #47: Treacherous Allies
function eliminate_all_allied_sps(player = FRANCE, area = G.battle) {
	eliminate_all_sps_pred(player, area, sp => is_allied_sp(sp_type(sp)))
}

C.treacherous_allies = function() { return has_sp_in_range(RUSSIA, S_VILNA, null, 2) }

P.treacherous_allies = new ConfirmEvent(
	`France must eliminate ${format_leader(L_SCHWARZENBERG)} and all allied SPs at {S}, if present.`,
	false,
	`play ${format_card(C_TREACHEROUS_ALLIES)}`
)

P.treacherous_allies_resolve = {
	prompt() {
		let to_eliminate = `all Prussian and Austrian SPs`
		if (leader_location(L_SCHWARZENBERG) === G.battle)
			to_eliminate = format_leader(L_SCHWARZENBERG) + " and " + to_eliminate
		prompt(`Eliminate ${to_eliminate} at ${format_area(G.battle)}.`)
		button_eliminate()
	},
	eliminate() {
		push_undo()
		if (leader_location(L_SCHWARZENBERG) === G.battle)
			eliminate_leader(L_SCHWARZENBERG)
		eliminate_all_allied_sps()
		end()
	}
}

// RU #48 Disorderly March
X.disorderly_march = function() { return A === FRANCE && event_keyword(C_DISORDERLY_MARCH, "area") === L.to }
E.disorderly_march = function() { G.move.allowance = 0 }

P.disorderly_march = script(`
	call shift_initiative { in_favor_of: RUSSIA }
	call disorderly_march_designate
	if (L.$) {
		call_active FRANCE resolve_event { card: C_DISORDERLY_MARCH, area: L.$ }
	}
`)

P.disorderly_march_designate = new DesignateArea(
	"Designated {S}",
	"exploit the Grande Armée's lack of discipline",
	areas_with_enemy_orders,
	true,
	true
)

P.disorderly_march_resolve = script(`
	call remove_all_orders { area: L.area }
	goto disorderly_march_confirm_effect { area: L.area }
`)

P.disorderly_march_confirm_effect = new ConfirmEvent(
	"This turn, France must stop moving immediately after entering or exiting {S}.",
	true,
	"suffer from poor march discipline"
)

// RU #49: Cossack Patrols
function areas_with_cossack_sps() {
	var areas = []
	map_for_each(G.sps, (area) => {
		if (has_cossack(RUSSIA, area))
			set_add(areas, area)
	})
	return areas
}

// Used in P.cossack_patrols_resolve
// eslint-disable-next-line no-unused-vars
function cossack_patrols_areas() {
	var areas = []
	areas_with_cossack_sps().forEach(area => {
		get_all_adjacent(area).forEach(adj => {
			if (has_exhausted_sp(FRANCE, adj) || has_order_of_type(FRANCE, FORAGE, adj))
				set_add(areas, adj)
		})
	})
	return areas
}

P.cossack_patrols = script(`
	call cossack_patrols_confirm
	goto_active FRANCE resolve_event { card: C_COSSACK_PATROLS }
`)

P.cossack_patrols_confirm = new ConfirmEvent(
	`Confirm event play? This will reveal the location of your Cossack SPs. (cannot be undone)`,
	false,
	`play ${format_card(C_COSSACK_PATROLS)}`
)

P.cossack_patrols_resolve = script(`
	set L.areas (cossack_patrols_areas())
	while (L.areas.length > 0) {
		call cossack_patrols_select { areas: L.areas }
		set L.area L.$
		eval { delete L.$ }
		if (has_exhausted_sp(A, L.area)) {
			call eliminate_sp { area: L.area, types: EXHAUSTED_SP_TYPES }
		}
		if (has_order_of_type(A, FORAGE, L.area)) {
			call remove_all_orders { area: L.area, type: FORAGE }
		}
		eval { set_delete(L.areas, L.area) }
	}
	goto event_done { card: C_COSSACK_PATROLS }
`)

P.cossack_patrols_select = {
	// L.areas
	prompt() {
		prompt_card(`Select next area to execute event: ${area_list_or(L.areas)}.`)
		L.areas.forEach(action_area)
	},
	area(area) {
		push_undo()
		end(area)
	}
}

// RU #50: Crumbling Cohesion
C.crumbling_cohesion = function() { return attacker() === RUSSIA }

P.crumbling_cohesion = script(`
	call shift_initiative { in_favor_of: RUSSIA, amount: 1 }
	goto crumbling_cohesion_confirm
`)

P.crumbling_cohesion_confirm = {
	_begin() { L.level = initiative() === RUSSIA ? initiative_level() : 0 },
	inactive: "make France's like miserable",
	prompt() {
		prompt_card(`Cossack SPs fight at X${L.level}.`)
		button_confirm()
	},
	confirm() {
		push_undo()
		log(`Cossack SPs fight at X${L.level}.`)
		end()
	}
}

// RU #51: Unreliable Germans
C.unreliable_germans = function() { return initiative() === RUSSIA }

P.unreliable_germans = new ConfirmEvent(
	[
		`All Allied SPs fight X0.`,
		`All French Infantry and Cavalry fight X0,5.`
	],
	false,
	`reduce the morale of the Emperor's Germans`
)

// RU #52: Barclay de Tolly Resigns
P.barclay_de_tolly_resigns = function() {
	goto("leader_goes_home", { leader: L_DE_TOLLY, pred: leader_on_map(L_KUTUZOV) })
}

// RU #53: Aggressive Cossacks
C.aggressive_cossacks = function() { return initiative() === RUSSIA }

P.aggressive_cossacks = new ConfirmEvent(
	`Cossack SPs fight X2.`,
	false,
	`pursue aggressive Cossack tactics`
)

// FR #1, FR #2: Hard Marching
P.hard_marching = script(`
	call shift_initiative { in_favor_of: FRANCE }
	call receive_free_order { type: FORCED_MARCH }
	goto hard_marching_confirm
`)

P.hard_marching_confirm = new ConfirmEvent(
	[
		`1 SP in each force using Forced March orders is exhausted.`,
		`This turn, all French forces using Forced March orders fight at X1 instead of X0,5.`
	],
	false, // Already updated in receive_free_order
	"demonstrate its military prowess"
)

// FR #3: War Weariness
// Used in P.war_weariness
// eslint-disable-next-line no-unused-vars
const WAR_WEARINESS_AREAS = array_sort([ S_MOSCOW, S_TORZHOK, S_BEZHANITZY, S_OSTROV, S_VENDEN ])

// Used in P.war_weariness
// eslint-disable-next-line no-unused-vars
function eliminated_leaders(player) {
	let leaders = []
	for_each_leader(player, (leader) => {
		if (leader_location(leader) === OUT_OF_PLAY)
			set_add(leaders, leader)
	})
	return leaders
}

P.war_weariness = script(`
	set L.areas (WAR_WEARINESS_AREAS.filter(area => is_french_controlled(area)))
	set L.leaders (eliminated_leaders(RUSSIA))
	call shift_vp { in_favor_of: FRANCE, amount: L.areas.length + L.leaders.length }
	eval {
		L.areas.forEach(area => logi("+1 " + format_area(area)))
		L.leaders.forEach(leader => logi("+1 " + format_leader(leader)))
	}
`)

// FR #4: Holy Mother Russia
X.holy_mother_russia_fr = function() { return A === RUSSIA && event_keyword(C_HOLY_MOTHER_RUSSIA_FR, "area") === last_moved_area() }
E.holy_mother_russia_fr = function() { increase_vp(FRANCE, 1) }

P.holy_mother_russia_fr = new DesignateArea(
	"exploit the pressure on the Russian leadership",
	`France +1 VP for each Russian force leaving {S} using Forced March, March or Evade orders.`,
	all_key_cities,
	true
)

// FR #5: Polish Support
const POLISH_SUPPORT_AREAS = array_sort([ S_KOVNO, S_VILNA, S_VITEBSK ])

C.polish_support = function() { return set_has(POLISH_SUPPORT_AREAS, leader_location(L_NAPOLEON)) }

P.polish_support = script(`
	call event_infantry_reinforcements { count: 2, areas: [ leader_location(L_NAPOLEON) ] }
	goto draw_card_to_hand
`)

// FR #7: Unsuccessful Disengagement
E.unsuccessful_disengagement = function() { adjust_losses(-1, -1) }

P.may_play_unsuccessful_disengagement = new MayPlayEvent(
	C_UNSUCCESSFUL_DISENGAGEMENT,
	`to cancel all Evade orders at {S}`,
)

P.unsuccessful_disengagement = script(`
	set L.area L.info
	eval { delete L.info }
	call unsuccessful_disengagement_confirm { area: L.area }
	eval {
		add_persistent_event(C_UNSUCCESSFUL_DISENGAGEMENT, {
			area: L.area, cancelled: orders_at_area(RUSSIA, L.area).filter(order => order_type(order) === EVADE)
		})
	}
`)

P.unsuccessful_disengagement_confirm = new ConfirmEvent(
	`Confirm cancelling all Evade orders at {S}?`,
	false, // We set it as persistent separately as it doesn't follow the template.
	`to catch up with the evading Russians`,
	true
)

// FR #8: Infighting & Intrigue
function areas_with_enemy_leaders(player) {
	return areas_with_leaders(opponent(player))
}

C.infighting_and_intrigue = function() { return has_any_leader(RUSSIA) }

P.infighting_and_intrigue = new DesignateArea(
	"try to make the Russians give battle",
	`Russian leaders in {S} may only execute Forced March or March orders if they move to a French-occupied area.`,
	areas_with_enemy_leaders,
	true
)

// FR #9, FR #10: Fast Marching
P.may_play_fast_marching = new MayPlayEvent(
	[ C_FAST_MARCHING_1, C_FAST_MARCHING_2 ],
	"to increase this move's allowance to 2 areas",
)

P.fast_marching = new ConfirmEvent(
	[
		"The force using this March order has move 2",
		"1 fresh SP in the moving force is exhausted"
	],
	true,
	"demonstrate impressive marching speed"
)

// FR #11: Grand Battery
function grand_battery_increase() {
	return attacker() === FRANCE ? 2 : 1
}

C.grand_battery = function() { return leader_location(L_NAPOLEON) === G.battle }
E.grand_battery = function() {
	var increase = grand_battery_increase()
	if (does_battle_event_have_effect(C_INFANTRY_SQUARES_RU))
		++increase
	adjust_losses(0, increase)
}


P.grand_battery = function() {
	goto("grand_battery_confirm", { increase: grand_battery_increase() })
}

P.grand_battery_confirm = new ConfirmEvent(
	[
		`Russian losses are increased by {L.increase}.`,
		{
			pred() { return is_battle_event_active(C_INFANTRY_SQUARES_RU) },
			msg: `Russian losses are increased by an additional 1 (${format_card(C_INFANTRY_SQUARES_RU)} was played).`
		}
	],
	false,
	`launch a cannonade`
)

// FR #12: Cavalry Charge
C.cavalry_charge_fr = function() { return leader_location(L_MURAT) === G.battle }

P.cavalry_charge_fr = new ConfirmEvent(
	`Up to 2 French Cavalry SPs fight at X3.`,
	false,
	`launch a cavalry charge under ${format_leader(L_MURAT)}`
)

// FR #13: Murat's Cavalry
C.murats_cavalry = function() { return leader_location(L_MURAT) === G.battle }

// TO CHECK: is Murat's leader ability doubled as well?
P.murats_cavalry = new ConfirmEvent(
	[
		`Up to 2 French Cavalry SPs fight at X2.`,
		`1 Cavalry SP is exhausted after battle.`,
		`If France wins the battle, French Cavalry SPs count X2 for the pursuit.`
	],
	false,
	`launch an aggressive cavalry charge under ${format_leader(L_MURAT)}`
)

P.murats_cavalry_apply = function() {
	goto("exhaust_sp", { area: G.battle, type: FRESH_CAVALRY, strength: null, from: null, moving: null })
}

// FR #14: Skillfull Maneuvers
function any_force_crossed_rivers(player) {
	return friendly_sps_at_area(player, G.battle)?.some(sp => is_river_crossing(sp_from(sp), G.battle)) ?? false
}

C.skillfull_maneuvers = function() { return attacker() === FRANCE && count_connections_used(FRANCE, G.battle) > 1 }
E.skillfull_maneuvers = function(choice) { return event_keyword(C_SKILLFULL_MANEUVERS, "cancels") === choice }

P.skillfull_maneuvers = {
	prompt() {
		if (!L.selection) {
			prompt_card(`Choose an effect to play for.`)
			button("remove_defend_order", has_order_of_type(RUSSIA, DEFEND, G.battle))
			button("cancel_river_effect", any_force_crossed_rivers(FRANCE))
			button_pass()
		} else {
			let suffix = L.selection === "defend" ? "a defend order" : "a river"
			prompt_card(`You chose to cancel the effect of ${suffix}.`)
			button_confirm()
		}
	},
	remove_defend_order() {
		clear_undo()
		const order = orders_at_area(RUSSIA, G.battle).find(order => order_type(order) === DEFEND)
		remove_order(order)
		log("Removed")
		logi("Defend order")
		L.selection = "defend"
	},
	cancel_river_effect() {
		push_undo()
		L.selection = "river"
		log(`Cancelled the effect of a River.`)
	},
	_undo(_) { G.log.pop() },
	confirm() {
		push_undo()
		add_persistent_event(C_SKILLFULL_MANEUVERS, { cancels: L.selection })
		end()
	},
	pass() {
		push_undo()
		end()
	}
}

// FR #15: Peace Offer
const PEACE_OFFER_AREAS = array_sort([ S_KIEV, S_TVER, S_RIGA, S_OSTROV, S_BEZHANITZY ])

C.peace_offer = function() { return is_french_controlled(S_MOSCOW) }

P.peace_offer = script(`
	call shift_vp { in_favor_of: FRANCE }
	call shift_initiative { in_favor_of: RUSSIA }
	goto peace_offer_adjust_vp
`)

P.peace_offer_adjust_vp = function() {
	if (!L.has_shifted) {
		L.has_shifted = TRUE
		L.areas = PEACE_OFFER_AREAS.filter(is_french_controlled)
		call("shift_vp", { in_favor_of: FRANCE, amount: 2 * L.areas.length })
	} else {
		L.areas.forEach(area => logi(format_area(area)))
		end()
	}
}

// FR #16: Infantry Squares -- see RU #36: Infantry Squares

// FR #17: Davout Takes Command
function french_controlled_areas() {
	let areas = []
	for_each_area((area) => {
		if (is_french_controlled(area))
			set_add(areas, area)
	})
	return areas
}

P.davout_takes_command = new PlaceLeader(
	L_DAVOUT,
	french_controlled_areas,
	"appoint Davout as commander",
	[ FRESH_INFANTRY ]
)

// FR #19: IX Corps Arrives
// FR #20: XI Corps Arrives
C.ix_corps_arrives = function() { return month() >= AUG }
P.ix_corps_arrives = function() { goto("event_corps_arrival", { count: 4 }) }

C.xi_corps_arrives = function() { return month() >= SEPT }
P.xi_corps_arrives = function() { goto("event_corps_arrival", { count: 5 }) }

P.event_corps_arrival = {
	prompt() {
		prompt_card(`Place ${L.count} Infantry SPs at any friendly-controlled Key City or off-map area.`)
		area_actions((area) => {
			return is_friendly_controlled(A, area) && (is_key_city(area) || is_off_map(area))
		})
	},
	area(area) {
		push_undo()
		add_sp(A, area, FRESH_INFANTRY, L.count)
		log(`Placed`)
		logi(`${L.count} ${sp_type_name(FRESH_INFANTRY)}`)
		end()
	}
}

// FR #21: Confusing Orders
C.confusing_orders = function() { return leader_location(L_KUTUZOV) === G.battle }

P.confusing_orders = {
	_begin() {
		log("Cancelled")
		L.count = Math.min(2, G.played_cards[RUSSIA].length)
		if (L.count === 0)
			end()
	},
	inactive: `counter confused Russian strategies`,
	prompt() {
		prompt_card(`Select Russian battle events to cancel (${L.count} remaining).`)
		G.played_cards[RUSSIA].forEach(action_card)
		button_done()
	},
	card(card) {
		push_undo()
		set_delete(G.played_cards[RUSSIA], card)
		remove_battle_event(card)
		logi(format_card(card))
		if (--L.count === 0)
			end()
	},
	done() {
		push_undo()
		end()
	}
}

P.confusing_orders_resolve = {
	_begin() {
		L.count = Math.min(2, G.played_cards[RUSSIA].length)
		log("Cancelled")
	},
	prompt() {
		if (L.count > 0) {
			prompt_card(`Cancel the effect of up to 2 Russian battle events. ${array_join_or(G.played_cards[RUSSIA].map(format_card))}`)
			G.played_cards[RUSSIA].forEach(action_card)
		} else {
			prompt_card(`Russia has not played any battle events.`)
			button_confirm()
		}
	},
	card(card) {
		push_undo()
		set_delete(G.played_cards[RUSSIA], card)
		set_delete(battle_entry(G.battle).events, card)
		logi(format_card(card))
		if (--L.count === 0)
			end()
	},
	confirm() {
		push_undo()
		logi("Nothing")
		end()
	}
}

// FR #22: Poor Communications
P.poor_communications = new ConfirmEvent(
	"Russia designates a French order to remove at the end of the Place Orders phase.",
	true,
	"lose messages to the wind"
)

P.poor_communications_resolve = script(`
	call poor_communications_designate
	if (L.$ > -1) {
		goto poor_communications_remove { area: L.$ }
	}
`)

P.poor_communications_designate = new DesignateArea(
	"Designated a random French order from {S}.",
	"designate a placed French order to remove",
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

// FR #23: Poor Coordination
C.poor_coordination_fr = function() { return count_connections_used(RUSSIA, G.battle) > 1 }
E.poor_coordination_fr = function() { L.combat_value[RUSSIA] -= 2 * count_connections_used(RUSSIA, G.battle) }

P.poor_coordination_fr = function() {
	const count = count_connections_used(RUSSIA, G.battle)
	goto("poor_coordination_fr_confirm", { reduction: 2 * count, count })
}

P.poor_coordination_fr_confirm = new ConfirmEvent(
	`Reduced Russian combat value by {L.reduction} for {L.count} connections used.`,
	false,
	`outperform the poorly coordinated Russian forces`
)

// FR #24: Jérôme Goes Home
P.jerome_goes_home = function() {
	goto("leader_goes_home", { leader: L_JEROME })
}

// FR #25: Good Leadership
// NOTE: This event refers to FR-occupied areas: this excludes allied Prussian and Austrian SPs.
function can_change_order_with_good_leadership(order) {
	return order_on_map(order) && has_french_sp(order_location(order)) && order_type(order) !== DUMMY_ORDER
}

function can_change_any_order_with_good_leadership() {
	for (let order = first_order(FRANCE); order <= last_order(FRANCE); ++order) {
		if (can_change_order_with_good_leadership(order))
			return true
	}
	return false
}

C.good_leadership = function() { return map_keys(G.sps).some(area => on_map(area) && has_french_sp(area)) }

P.may_play_good_leadership = new MayPlayEvent(
	C_GOOD_LEADERSHIP,
	"to change an order and/or relocate a leader"
)

P.good_leadership = script(`
	call good_leadership_choose
	if (L.$ === "place") {
		call good_leadership_place_choose
	} else {
		call good_leadership_change
	}
	goto good_leadership_relocate
`)

P.good_leadership_choose = {
	prompt() {
		prompt_card(`Choose whether to place or change an order.`)
		button("place_order", has_order(A, POOL))
		button("change_order", can_change_any_order_with_good_leadership())
	},
	place_order() { this.finish("place") },
	change_order() { this.finish("change") },
	finish(choice) {
		push_undo()
		end(choice)
	}
}

P.good_leadership_place_choose = {
	prompt() {
		prompt_card(`Select a French-occupied area to place an order.`)
		area_actions(area => on_map(area) && has_french_sp(area))
	},
	area(area) {
		push_undo()
		L.area = area
		log(`Placed at ${format_area(area)}`)
		goto("good_leadership_place", { area })
	}
}

P.good_leadership_change = {
	prompt() {
		prompt_card(`Select an on-map order to change.`)
		order_actions(can_change_order_with_good_leadership)
	},
	order(order) {
		push_undo()
		const area = order_location(order)
		remove_order(order)
		log_masked(FRANCE, `Removed from ${format_area(area)}`, `Changed at ${format_area(area)}`)
		log_only(FRANCE, format_i(order_type_name(order_type(order))))
		log_only(FRANCE, `Placed`)
		goto("good_leadership_place", { area })
	}
}

P.good_leadership_place = {
	// L.area
	prompt() {
		prompt_card(`Select an order to place at ${format_area(L.area)}.`)
		order_actions(order => order_type(order) !== DUMMY_ORDER, POOL)
	},
	order(order) {
		push_undo()
		place_order(order, L.area)
		log_masked(FRANCE, format_i(order_type_name(order_type(order))), format_i(`French order`))
		end()
	}
}

P.good_leadership_relocate = {
	prompt() {
		prompt_card(`Select a French leader to relocate.`)
		all_leaders(FRANCE).filter(leader => leader_on_map(leader) && leader !== L_SCHWARZENBERG).forEach(action_leader)
		button_pass()
	},
	leader(leader) {
		push_undo()
		log("Relocated")
		logi(format_leader(leader))
		goto("relocate_leader", { leader, supply: FALSE })
	},
	pass() {
		push_undo()
		end()
	}
}

// FR #26: Combined Arms
C.combined_arms = function() { return has_friendly_leader(FRANCE, G.battle) }

P.combined_arms = new ConfirmEvent(
	[
		`Up to 1 Cavalry and 3 Infantry SPs fight X2.`,
		{
			pred() { return is_battle_event_active(C_INFANTRY_SQUARES_RU) },
			msg: `Cancels the effect of ${format_card(C_INFANTRY_SQUARES_RU)}`
		}
	],
	false,
	`organize a combined assault on Russian positions`
)

// FR #27: Confusions & Delays
C.confusions_and_delays = function() { return defender() === FRANCE }
E.confusions_and_delays = function() { adjust_losses(-1, -2) }

P.confusions_and_delays = new ConfirmEvent(
	[
		`French losses -2, and Russian losses -1.`,
		`The battle is tied.`,
		`France must retreat.`
	],
	false,
	`escape in good order`
)

// FR #28: Saint-Cyr's VI Corps
C.saint_cyrs_vi_corps = function() { return defender() === FRANCE }

P.saint_cyrs_vi_corps = script(`
	call saint_cyrs_vi_corps_place
	goto saint_cyrs_vi_corps_confirm
`)

P.saint_cyrs_vi_corps_place = new PlaceOrdersOfType(DEFEND, 1, area => area === G.battle)

P.saint_cyrs_vi_corps_confirm = new ConfirmEvent(
	`The combat value of up to 2 Infantry SPs is doubled.`,
	false,
	`mount a brave defense`
)

// FR #29: Eblé Pontoneers
C.ebles_pontoneers = function() { return has_friendly_leader(FRANCE, G.battle) }

P.ebles_pontoneers = new ConfirmEvent(
	`No penalties for attacking across a river.`,
	false,
	`use its capable Engineer Corps`
)

// FR #30: Stubborn Rearguard -- see RU #23: Stubborn Rearguard

// FR #31: The Imperial Guard
C.the_imperial_guard = function() { return leader_location(L_NAPOLEON) === G.battle }
X.the_imperial_guard = function() { return battle_loser() === FRANCE }

P.the_imperial_guard = new ConfirmEvent(
	[
		`All Imperial Guard SPs fight at X3 instead of X1,5.`,
		`If Russia wins the battle, France must discard a card and lose 2 VP.`
	],
	false,
	`commit the Imperial Guard`
)

P.the_imperial_guard_apply = script(`
	call discard_random_card
	goto shift_vp { in_favor_of: RUSSIA, amount: 2 }
`)

P.discard_random_card = {
	prompt() {
		if (has_any_card(A)) {
			prompt_card(`Discard a random card from your hand.`)
			button_discard()
		} else {
			prompt_card(`No cards in hand to discard.`)
			button_next()
		}
	},
	discard() {
		clear_undo()
		// Cannot discard dummy, which is always placed at index 0 since hands are sorted
		const discarded = random(hand(A).length - 1) + 1
		discard_card(discarded)
		log_masked(A, format_i(`Discarded`), format_i(`Discarded a card.`))
		log_only(A, format_ii(format_card(discarded)))
		end()
	},
	next() {
		push_undo()
		logi("Discarded")
		logii("Nothing")
		end()
	}
}

// FR #32: Delayed Forces -- see RU #40: Delayed Forces

// FR #33: Napoléon's Marshals
C.napoleons_marshals = function() { return has_friendly_leader(FRANCE, G.battle) }
X.napoleons_marshals = function() { return A === FRANCE }

P.napoleons_marshals = new ConfirmEvent(
	[
		`Rally 1 exhausted SP before determining losses.`,
		`Draw a card to your hand if you win the battle.`
	],
	false,
	`rely on its energetic marshals`
)

P.napoleons_marshals_apply = function() { goto("rally_sp", { area: G.battle, strength: null, from: null, moving: null }) }

// FR #34: Fierce Fighting
C.fierce_fighting_fr = function() { return has_friendly_leader(FRANCE, G.battle) }
X.fierce_fighting_fr = function() { return A === RUSSIA }
E.fierce_fighting_fr = function() { adjust_losses(2, 1) }

P.fierce_fighting_fr = function() { goto("fierce_fighting_fr_confirm", { area: G.battle }) }

P.fierce_fighting_fr_confirm = new ConfirmEvent(
	[
		`Increase French losses by 1, and Russian losses by 2.`,
		{
			pred() { return has_friendly_leader(RUSSIA, G.battle) },
			msg: `Russia must eliminate a leader at {S}.`
		}
	],
	false,
	`inflict massive casualties on the Russians`
)


P.fierce_fighting_fr_apply = {
	prompt() {
		if (has_friendly_leader(A, G.battle)) {
			const leaders = leaders_at_area(A, G.battle)
			prompt_card(`Eliminate a leader at ${format_area(G.battle)}. (${array_join_or(leaders.map(format_leader))})`)
			leaders.forEach(action_leader)
		} else {
			prompt_card(`No friendly leader at ${format_area(G.battle)}.`)
			button_next()
		}
	},
	leader(leader) {
		push_undo({ leader })
		eliminate_leader(leader)
		logi(`${format_leader(leader)} killed!`)
		if (!check_sudden_death())
			end()
	},
	next() {
		push_undo()
		logi(`No effect.`)
		end()
	},
	_undo(new_L) {
		if (new_L.leader !== undefined) {
			undo_eliminate_leader(new_L.leader)
			delete new_L.leader
		}
	}
}

// FR #35: Ney's III Corps
C.neys_iii_corps = function() { return has_friendly_leader(FRANCE, G.battle) }

P.neys_iii_corps = new ConfirmEvent(
	[
		`Up to 3 French Infantry SPs fight at X2.`,
		`Rally one exhausted SP after battle.`
	],
	false,
	`commit Ney's III Corps`
)

P.neys_iii_corps_apply = function() {
	goto("rally_sp", { area: G.battle, strength: null, from: null, moving: null })
}

// FR #36: Eugène's IV Corps
C.eugenes_iv_corps = function() { return leader_location(L_DE_BEAUHARNAIS) === G.battle }

P.eugenes_iv_corps = new ConfirmEvent(
	`Up to 3 French Infantry SPs fight at X2.`,
	false,
	`commit the Italian IV Corps`
)

// FR #37: Poniatowski's V Corps
function count_exhausted_moving_infantry() {
	let count = 0
	sps_at_area(last_moved_area())?.forEach(sp => {
		if (sp_moving(sp) && set_has(EXHAUSTED_INFANTRY_SP_TYPES, sp_type(sp)))
			count += sp_num(sp)
	})
	return count
}

C.poniatowskis_v_corps = function() { return count_exhausted_moving_infantry() > 2 }

P.may_play_poniatowskis_v_corps = new MayPlayEvent(
	C_PONIATOWSKIS_V_CORPS,
	"rally exhausted Infantry SPs in the moving force"
)

P.poniatowskis_v_corps = script(`
	set L.count (Math.min(count_exhausted_moving_infantry(), 2))
	while (L.count > 0) {
		call rally_sp { area: last_moved_area(), types: EXHAUSTED_INFANTRY_SP_TYPES, strength: null, moving: 1 }
		decr L.count
	}
`)

// FR #38: Inferior Gunpowder
C.inferior_gunpowder = function() { return defender() === FRANCE }

P.inferior_gunpowder = new ConfirmEvent(
	`Up to 8 Russian Infantry SPs fight at X0,5.`,
	false,
	`benefit from poor Russian training`
)

// FR #39: Chaos in the Rear Areas
P.chaos_in_the_rear_areas = function() {
	goto("event_attrition_losses", {
		losses: 2,
		areas: areas_with_devastation().filter(area => has_friendly_sp(FRANCE, area)),
		strength: null, moving: null
	})
}

// FR #40: Vulnerable Supply Lines
function unoccupied_depots(player) {
	let depots = []
	for (let depot = first_depot(player); depot <= last_depot(player); ++depot) {
		if (depot_on_map(depot) && !has_friendly_sp(player, depot_area(depot)))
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
			prompt(`Remove all unoccupied depots from ${area_list_and(L.depots.map(d => depot_area(d)))}.`)
			L.depots.forEach(action_depot)
			button_undo(L.removed.length > 0)
		} else {
			prompt(`No unoccupied depots on map to remove.`)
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
	undo() {
		add_depot(A, L.removed.pop())
	},
	confirm() {
		push_undo()
		end()
	}
}

P.vulnerable_supply_lines_no_effect = new ConfirmEvent(
	"No effect.",
	false,
	"face strained supply lines"
)
// FR #41: Freezing Weather
P.freezing_weather = new ConfirmEvent(
	[
		"France may not use Place Depot or Forage orders this turn.",
		"All French forces have a maximum move of 1 this turn, and fight as if under Forced March orders."
	],
	true,
	"freeze in the Russian winter",
)

P.freezing_weather_apply = function() {
	executable_orders(FRANCE).length = 0
	logi(`France may not execute Place Depot orders.`)
	end()
}

// FR #42: Extreme Weather
P.extreme_weather_fr = new ConfirmEvent(
	[
		"Both sides -2 orders.",
		"This, AND the next turn, neither side may place Forced March orders.",
		"1 SP in each force that uses March orders is exhausted."
	],
	true,
	"get bogged down in the snow",
)

// FR #43: Logistics Collapse
P.logistics_collapse = new ConfirmEvent(
	"For the rest of the game, France must discard a card to use a Place Depot order.",
	true,
	"face complete logistical collapse",
)

P.logistics_collapse_apply = function() {
	goto("discard_card", { return: 1 })
}

// FR #44: Chaotic Food Distribution
P.chaotic_food_distribution = script(`
	call remove_depot { return: 1 }
	if (L.$ > -1) {
		call rally_sp { area: L.$, strength: null, moving: null }
	}
	goto draw_card_to_hand
`)

// FR #45: Much Needed Victuals
// Used in P.much_needed_victuals
// eslint-disable-next-line no-unused-vars
function count_exhausted_infantry(player, area) {
	return count_sps_callback(player, area, sp => is_infantry(sp_type(sp)) && is_exhausted_sp_type(sp_type(sp)))
}

X.much_needed_victuals = function(area) { return event_keyword(C_MUCH_NEEDED_VICTUALS, "area") === area }

P.much_needed_victuals = script(`
	call remove_depot { return: 1 }
	set L.area L.$
	eval { delete L.$ }
	if (L.area > -1) {
		set L.count 2
		while (L.count > 2 && count_exhausted_infantry(A, L.area) > 0) {
			call rally_sp { area: L.area, types: EXHAUSTED_SP_TYPES.filter(type => is_infantry(type)) }
			decr L.count
		}
	}
`)

// FR #46: Energetic Leadership
P.may_play_energetic_leadership = new MayPlayEvent(
	C_ENERGETIC_LEADERSHIP,
	"resolve all orders first this phase"
)

P.energetic_leadership = script(`
	set G.first_player FRANCE
	call energetic_leadership_confirm { type: current_order_type() }
	goto draw_card_to_hand
`)

P.energetic_leadership_confirm = new ConfirmEvent(
	"France resolves all {O} orders first this turn.",
	false,
	"narrowly escape the Russians"
)

// FR #47: Inferior Musketry
C.inferior_musketry = function() { return defender() === FRANCE }
E.inferior_musketry = function() { adjust_losses(0, -1) }

P.inferior_musketry = new ConfirmEvent(
	`French losses -1.`,
	false,
	`escape from the poorly equipped Russians`
)

// FR #48: Napoléon Returns to Paris
P.may_play_napoleon_returns_to_paris = new MayPlayEvent(
	C_NAPOLEON_RETURNS_TO_PARIS,
	`to send ${format_leader(L_NAPOLEON)} back to France with no penalty`
)

P.napoleon_returns_to_paris = function() {
	goto("leader_goes_home", { leader: L_NAPOLEON })
}

// FR #49: Tough Rearguard
P.may_play_tough_rearguard = new MayPlayEvent(
	C_TOUGH_REARGUARD,
	`to suffer no exhaustion and inflict 1 exhaustion on Russia`,
)

P.tough_rearguard = new ConfirmEvent(
	[
		`This force suffers no exhaustion when evading.`,
		`1 exhaustion is inflicted on Russia.`
	],
	true,
	`deliver a sharp rebuff on the Russians`
)

P.tough_rearguard_resolve = function() {
	delete_persistent_event(C_TOUGH_REARGUARD)
	goto("exhaust_sp", { area: L.area, strength: null, moving: null })
}

// FR #50: Courage of Desperation
C.courage_of_desperation = function() { return initiative() === RUSSIA }
X.courage_of_desperation = function() { return L.exhausted > 0 }

P.courage_of_desperation = script(`
	call rally_sp { area: G.battle, strength: null, moving: null }
	goto courage_of_desperation_confirm
`)

P.courage_of_desperation_confirm = new ConfirmEvent(
	`Up to 4 French exhausted SPs fight at X1.`,
	false,
	`attempt a desperate defense`
)

// FR #51: The Old Guard
C.the_old_guard = function() { return has_guard(FRANCE, G.battle) }

P.the_old_guard = script(`
	call the_old_guard_confirm
	if (opponent_played_outflanking()) {
		goto cancel_outflanking
	}
`)

P.the_old_guard_confirm = new ConfirmEvent(
	[
		`Imperial Guard SPs fight at X2.`,
		`French losses -1.`
	],
	false,
	`commit the powerful Old Guard`
)

// FR #52: Ney's Escape
P.neys_escape = new ConfirmEvent(
	`Regardless of who wins, France must retreat to ANY adjacent area without Russian SPs.`,
	false,
	`find a way around the Russians`
)

// FR #53: Lethargic Pursuit
function areas_with_enemy_sps(player) {
	return areas_with_sps(opponent(player))
}

P.lethargic_pursuit = new DesignateArea(
	`This turn, Russian forces starting at {S} may not move to French-occupied areas.`,
	"exploit Kutuzov's lethargy",
	areas_with_enemy_sps,
	true
)

// === MAP TRAVERSALS ===
const MAX_SUPPLY_DISTANCE = 5
const MAX_LOC_DISTANCE = 4

/* SUPPLY */
function supply_status(player, area) {
	const status = G.supply[player][area]
	if (player === FRANCE && is_event_active(C_OVERSTRETCHED_LOGISTICS))
		return status + 1
	return status
}

function is_area_in_supply(player, area) {
	return supply_status(player, area) <= MAX_SUPPLY_DISTANCE
}

function update_supply(player) {
	if (player === undefined)
		G.supply = new_array_fill(ROLES.length, player => update_supply_status(player))
	else
		G.supply[player] = update_supply_status(player)
}

// TODO: Optimize.
function update_supply_status(player) {
	const sources = supply_sources_and_depots(player)
	var distance = new_array_fill(NUM_AREAS, 999)

	sources.forEach(source => distance[source] = 0)

	sources.forEach(source => {
		var queue = [ source ]

		while (queue.length > 0) {
			const current = queue.shift()

			if (distance[current] > MAX_SUPPLY_DISTANCE || has_enemy_sp(player, current))
				continue

			// The ROAD and TRACK constants correspond to their effective distance.
			for (let ctype = ROAD; ctype <= TRACK; ++ctype) {
				adjacent_of_type(current, ctype).forEach(area => {
					if (distance[area] > distance[current] + ctype) {
						distance[area] = distance[current] + ctype
						queue.push(area)
					}
				})
			}
		}
	})

	return distance
}

/* LINES OF COMMUNICATIONS */
function check_lines_of_communications(player, specific_depot = null) {
	var sources = supply_sources(player)
	var depots = areas_with_depots(player)
	var status = {
		connected: [],
		remove_half: [],
		remove: depots.slice(),
	}

	let queue = sources.slice()
	let distance = []
	for (let source of sources)
		map_set(distance, source, 0)

	while (queue.length > 0) {
		let current = queue.shift()

		// Cannot trace through areas with enemy SPs.
		// Maximum distance of 4 road connections to the nearest depot.
		if (has_enemy_sp(player, current) || map_get(distance, current, 999) >= MAX_LOC_DISTANCE)
			continue

		// Start with a player's supply sources, and traverse the graph using road connections.
		// Add depots to sources as they are encountered.
		for (let area of get_road_adjacent(current)) { // Can only trace through road, not track.
			if (map_get(distance, area, 999) > map_get(distance, current, 999) + 1) {
				queue.push(area)
				if (set_has(depots, area) && !set_has(sources, area)) {
					set_add(sources, area)
					if (specific_depot !== null && specific_depot === area)
						return true
					set_add(status.connected, area)
					set_delete(status.remove, area)
					map_set(distance, area, 0)
				} else {
					map_set(distance, area, map_get(distance, current, 999) + 1)
				}
			}
		}
	}

	if (specific_depot !== null)
		return false

	if (status.remove.length > 0) {
		let clustered_depots = []

		// TODO: optimize
		for (let depot of status.remove) {
			let linkable_depots = get_linkable_depots(player, depot)
			if (linkable_depots.length > 0) {
				let cluster = status.remove_half.find(cl => set_has(cl, depot) || linkable_depots.some(a => set_has(cl, a))) ?? null
				if (cluster !== null) {
					if (!set_has(cluster, depot))
						set_add(cluster, depot)
				} else {
					let nc = [ depot ]
					for (let ld of linkable_depots)
						set_add(nc, ld)
					status.remove_half.push(nc)
				}
				set_add(clustered_depots, depot)
			}
		}

		clustered_depots.forEach(depot => set_delete(status.remove, depot))
	}

	return status
}

function get_linkable_depots(player, area) {
	let queue = [ area ]
	let distance = []
	let depots = []
	map_set(distance, area, 0)

	while (queue.length > 0) {
		let current = queue.shift()

		if (has_enemy_sp(player, current) || map_get(distance, current, 999) >= MAX_LOC_DISTANCE)
			continue

		for (let adj of get_road_adjacent(current)) {
			if (map_get(distance, adj, 999) > map_get(distance, current, 999) + 1) {
				queue.push(adj)
				if (has_friendly_depot(player, adj))
					set_add(depots, adj)
				map_set(distance, adj, map_get(distance, current, 999) + 1)
			}
		}
	}

	return depots
}

/* MISC */
// Find areas within a radius from a source that meet a callback.
function areas_in_radius(player, source, radius, callback) {
	var queue = [ source ]
	var distance = []
	var areas = []

	map_set(distance, source, 0)
	function distance_to(area) { return map_get(distance, area, 999) }

	while (queue.length > 0) {
		const current = queue.shift()

		if (distance_to(current) > radius)
			return areas

		if (has_enemy_sp(player, current))
			continue

		get_all_adjacent(current).forEach(adj => {
			if (!can_enter(player, adj) || map_has(distance, adj))
				return
			if (distance_to(current) < radius && (!callback || callback(adj)))
				set_add(areas, adj)
			if (!queue.includes(adj)) {
				queue.push(adj)
				map_set(distance, adj, distance_to(current) + 1)
			}
		})
	}

	return areas
}

// Raw distance between two areas (ignoring connection weights).
function path_distance(a, b, ctype = NONE, ignore_enemy = false, player = A) {
	var queue = [ a ]
	var distance = []

	map_set(distance, a, 0)

	while (queue.length > 0) {
		const current = queue.shift()

		if (current === b)
			return map_get(distance, current, 999)

		if (!ignore_enemy && a !== current && has_enemy_sp(player, current))
			continue

		adjacent_of_type(current, ctype).forEach((adj) => {
			if (!map_has(distance, adj)) {
				queue.push(adj)
				map_set(distance, adj, map_get(distance, current, 999) + 1)
			}
		})
	}

	return map_get(distance, b, 999)
}

// Closest depots for retreat.
function closest_depots_for_retreat(player, area, ignore_enemy_sps = false) {
	var depots = areas_with_depots(player)
	var distance = []
	var queue = [ area ]
	var closest = []

	if (depots.length === 0 || (depots.length === 1 && has_friendly_depot(player, area)))
		depots = supply_sources(player)
	map_set(distance, area, 0)

	if (has_friendly_depot(player, area) && set_has(depots, area))
		set_delete(depots, area)

	while (queue.length > 0) {
		const current = queue.shift()

		if (closest.some(d => map_get(distance, current, 999) > map_get(distance, d, 999)))
			return closest

		if (!ignore_enemy_sps && current !== area && has_enemy_sp(player, current))
			continue

		if (set_has(depots, current))
			set_add(closest, current)

		for (let adj of get_all_adjacent(current)) {
			if (!map_has(distance, adj) || (map_get(distance, current, 999) + 1 < map_get(distance, adj))) {
				map_set(distance, adj, map_get(distance, current, 999) + 1)
				queue.push(adj)
			}
		}
	}

	return closest
}

// Valid retreat destinations for an area.
function retreat_destinations(player, area, ignore_enemy_sps = false, among = get_all_adjacent(area)) {
	const closest_depots = closest_depots_for_retreat(player, area, ignore_enemy_sps)
	var destinations = []
	var best = 999

	for (let depot of closest_depots) {
		let distance = []
		for (let adj of among) {
			if ((ignore_enemy_sps || !has_enemy_sp(player, adj)) && can_enter(player, adj)) {
				let dist = path_distance(adj, depot, NONE, ignore_enemy_sps, player)
				set_add(map_get_array(distance, dist), adj)
			}
		}

		// Maps are sorted in ascending order, so the smallest distance (key) is at index 0.
		if (distance?.[0] <= best) {
			if (distance[0] < best) {
				destinations = distance[1]
				best = distance[0]
			} else {
				distance[1].forEach(adj => set_add(destinations, adj))
			}
		}
	}

	return destinations.filter(dest => {
		return (ignore_enemy_sps || !has_enemy_sp(player, dest))
		&& (phase() === PHASE_BATTLES_PHASE || !has_battle(area) || !has_enemy_used_connection(player, area, dest))
	})
}

// Check if we have an SP within a certain range of a specific area.
function has_sp_in_range(player, area, types, range = 1) {
	types ??= ALL_SP_TYPES
	if (types.some(type => has_sp_of_type(player, type, area)))
		return true
	let queue = [ area ]
	let distance = []
	map_set(distance, area, 0)

	while (queue.length > 0) {
		const current = queue.shift()

		if (map_get(distance, current) > range)
			return false

		if (types.some(type => has_sp_of_type(player, type, current)))
			return true

		get_all_adjacent(area)?.forEach(adj => {
			if (!map_has(distance, adj)) {
				map_set(distance, adj, map_get(distance, current) + 1)
				queue.push(adj)
			}
		})
	}

	return false
}

// Place Depot eligibility.
function has_depot_within_four_road_connections(player, area) {
	if (get_road_adjacent(area).length === 0)
		return false

	var queue = [ area ]
	var distance = []
	map_set(distance, area, 0)

	while (queue.length > 0) {
		const current = queue.shift()

		if (map_get(distance, current) > 4)
			return false

		if (is_friendly_supply_source(player, current) || has_friendly_depot(player, current))
			return true

		for (let adj of get_road_adjacent(current)) {
			if (!map_has(distance, adj)) {
				queue.push(adj)
				map_set(distance, adj, map_get(distance, current, 999) + 1)
			}
		}
	}

	return false
}

// === FUZZER ASSERTS ===
function on_assert() {
	// assert_lone_leaders()
}

function assert_lone_leaders() {
	for (let leader of ALL_LEADERS) {
		if (leader_on_map(leader)) {
			assert(has_friendly_sp(leader_faction(leader), leader_location(leader)),
		 	`${data.leaders[leader].short_name} is alone at ${area_name(leader_location(leader))}.`)
		}
	}
}

// Convenient assertion function without having to separate tests.
function assert(condition, err_msg) {
	if (globalThis.RTT_FUZZER && !condition)
		throw new Error(err_msg)
}

// === PROMPT/LOG HELPERS ===
function prompt_card(text, card = G.event[A]) {
	if (card > -1)
		prompt(`${format_card(card, NONE)}: ${text}`)
	else
		prompt(text)
}

function prompt_leader(leader, text) {
	prompt(format_leader(leader) + ": " + text)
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
	return "C" + short_abbreviation(highlight) + card
}

function format_leader(leader) {
	return "L" + leader
}

function format_order_type(type = current_order_type(), player = A) {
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

// === 1812 FRAMEWORK ===
// Comments in this file describe why some things are done.
// MODIFICATIONS.md describes how it is used.

/* MODIFIED FRAMEWORK FOR 1812 */

function opponent(player) {
	return 1 - player
}

function roll_d6() {
	return random(6) + 1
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

// Multi-active states are implemented by forking G.L.
// G.active is automatically updated in _save()
function is_multi_active() {
	return Array.isArray(G.L)
}

// NOTE: The functions below have been modified to support a limited undo in multi-active states.
function clear_undo() {
	if (is_multi_active()) {
		if (G.undo?.[R])
			G.undo[R].length = 0
	} else {
		if (G.undo)
			G.undo.length = 0
	}
}

// NOTE: In a multi-active state, we only copy the active player's L + the player's log.
function push_undo(save) {
	var copy = {}, k, v
	if (is_multi_active()) {
		// NOTE: We copy L.L in each undo push: this is necessary to make branched scripts work.
		if (G.undo[R]) {
			copy = _copy_L()
			// NOTE: We store the entire array so as to allow greater freedom to modify the log.
			// (these arrays should be fairly small anyway)
			copy.log = G.temp_log[R].slice()
			if (save !== undefined)
				copy = Object.assign(copy, save)
			G.undo[R].push(copy)
		}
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

// NOTE: Some states will define an optional method "_undo".
// This is used to manually revert any properties on G that might have been modified.
function pop_undo() {
	if (is_multi_active()) {
		if (G.undo[R]) {
			G.L[R] = G.undo[R].pop()
			G.temp_log[R] = G.L[R].log
			delete G.L[R].log
			P[G.L[R].P]?._undo?.(G.L[R])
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

// Function is overloaded so as to reuse states in single- and multi-active states.
function log(s) {
	const log = is_multi_active() ? G.temp_log[R] : G.log
	if (s === undefined) {
		if (log.length > 0 && log[log.length - 1] !== "")
			log.push("")
	} else {
		log.push(s)
	}
}

function prompt(s) {
	V.prompt = s
}

function button(verb, enabled = true) {
	V.actions[verb] = !!enabled | 0
}

function action(verb, noun) {
	if (!(verb in V.actions))
		V.actions[verb] = []
	set_add(V.actions[verb], noun)
}

function active(new_A) {
	A = L.A = new_A
}

function finish(result, message) {
	if (result < 0)
		G.result = "Draw"
	else if (Array.isArray(result))
		G.result = result.map(r => ROLES[r] ?? result).join(", ")
	else
		G.result = ROLES[result] ?? result
	A = -1
	G.L = L = { A, message }
	log()
	log(message)
}

function _fork() {
	// So that the server creates well-named admin rewind snaps.
	G.state = L.P

	G.L = new_array_fill(ROLES.length, ix => {
		var new_L = _copy_L(ix)
		// Flag to indicate the fork root (since states can be called recursively)
		new_L.F = 1
		// Set L.A to -1 to indicate that the player on that branch has exited.
		new_L.A = ix
		// Temporary per-player undo & log
		G.undo[ix] = []
		G.temp_log[ix] = []
		// Method to define per-player properties
		P[L.P]?._fork?.(new_L, ix)
		return new_L
	})

	// Only place in the entire game where scripts are manually run branched.
	// _run() can handle script execution for a single player after a fork.
	_run_branched()

	// If both players have exited, close the fork.
	if (_can_join()) {
		_join()
		end()
	}

	// R === null at the start of the game when P.setup_hand is called.
	if (is_multi_active() && R !== null) {
		L = G.L[R]
		A = L.A
	}
}

function _can_join() {
	return is_multi_active() && G.L.every(l => l.A === -1 && l.F)
}

function _join() {
	if (G.L[0]._merge_temp_logs) {
		// Interleave the log at headers (see P.resources_phase)
		_merge_temp_logs()
	} else {
		// Stack per-player logs in ascending order of index.
		for (let player = 0; player < ROLES.length; ++player) {
			G.log.push(...G.temp_log[player])
			G.temp_log[player].length = 0
		}
	}
	G.L = L = { A: (A = null), P: G.L[0].P, L: G.L[0].L }
	G.undo.length = 0
}

function _merge_temp_logs(seq = "@") { // log_h2()
	var i, p, ixs = [], prev = [], next, start, temp

	for (p = 0; p < ROLES.length; ++p) {
		ixs[p] = []
		prev[p] = 0
		for (i = 1; i < G.temp_log[p].length; ++i) {
			if (G.temp_log[p][i].startsWith(seq))
				ixs[p].push(i)
		}
		ixs[p].push(G.temp_log[p].length)
	}

	while (ixs.some(list => list.length > 0)) {
		temp = null
		for (p = 0; p < ROLES.length; ++p) {
			if (ixs[p].length > 0) {
				next = ixs[p].shift()
				start = prev[p]
				if (G.temp_log[p][start]?.startsWith(seq)) {
					if (G.temp_log[p][start] === temp)
						start += 2
					else
						temp = G.temp_log[p][start]
				}
				G.log.push(...G.temp_log[p].slice(start, next))
				prev[p] = next
			}
		}
	}

	for (let player = 0; player < ROLES.length; ++player)
		G.temp_log[player].length = 0
}

// Make the active player inactive.
function _exit(player = R) {
	G.L[player].A = -1
	L = G.L
}

// Somewhat hacky, but works...
// TODO: Check with Tor if there is a better way to do this.
function _run_branched() {
	var save_R = R
	if (Array.isArray(P[G.state])) { // i.e. is a script
		for (let ix = 0; ix < ROLES.length; ++ix) {
			// If the player is already inactive, do nothing.
			if (G.L[ix].A === -1)
				continue
			// Setup R, L, A for each player so that _run() can handle execution.
			R = ix
			L = G.L[ix]
			A = L.A
			_run()
		}
	}
	R = save_R
}

function call(name, env) {
	call_active(A, name, env)
}

function goto(name, env) {
	goto_active(A, name, env)
}

function call_opponent(name, env) {
	call_active(opponent(A), name, env)
}

function goto_opponent(name, env) {
	goto_active(opponent(A), name, env)
}

function call_simul(name, env) {
	call_active(new_array_iota(0, ROLES.length - 1), name, env)
	_fork()
}

function goto_simul(name, env) {
	goto_active(new_array_iota(0, ROLES.length - 1), name, env)
	_fork()
}

function end_simul(result) {
	if (is_multi_active() && L.F) {
		_exit()
		if (!_can_join())
			return
		_join()
	}
	end(result)
}

function call_or_goto(pred, name, env) {
	if (pred)
		call(name, env)
	else
		goto(name, env)
}

function call_or_goto_active(new_A, pred, name, env) {
	if (pred)
		call_active(new_A, name, env)
	else
		goto_active(new_A, name, env)
}

function call_active(new_A, name, env) {
	// If we are already multi-active, only modify the active player's state.
	if (is_multi_active())
		G.L[R] = L = { ...env, A: (A = R), P: name, I: 0, L: G.L[R] }
	else
		G.L = L = { ...env, A: (A = new_A), P: name, I: 0, L: G.L }
	P[name]?._begin?.()
}

function goto_active(new_A, name, env) {
	P[L.P]?._end?.()
	if (is_multi_active())
		G.L[R] = L = { ...env, A: (A = R), P: name, I: 0, L: G.L[R].L }
	else
		G.L = L = { ...env, A: (A = new_A), P: name, I: 0, L: G.L.L }
	P[name]?._begin?.()
}

function end(result) {
	P[L.P]?._end?.()
	if (is_multi_active())
		G.L[R] = L = G.L[R].L
	else
		G.L = L = G.L.L
	if (result !== undefined)
		L.$ = result
	A = L.A
	P[L.P]?._resume?.()
}

function _copy_L(ix = 0) {
	var copy = {}, k , v
	for (k in L) {
		v = L[k]
		if (k === "L" && ix > 0)
			continue
		if (typeof v === "object" && v !== null)
			v = object_copy(v)
		copy[k] = v
	}
	return copy
}

function resume() {
	P[L.P]?._resume?.()
}

// NOTE: Mimics standard RTT goto within a multi-active state.
// Used to break down more complex multi-active states into simpler steps (for easier undos).
function goto_local_state(player, name) {
	P[L.P].states?.[L.state]?.on_end?.()
	G.L[player].state = L.state = name
	P[L.P].states?.[name]?.on_begin?.()
}

function advance_local_state(player = A) {
	const keys = Object.keys(P[L.P].states)
	for (let i = keys.indexOf(L.state) + 1; i < keys.length; ++i) {
		const state = keys[i]
		if (P[L.P]?.states[state]?._eligible?.(player)) {
			goto_local_state(player, state)
			return
		}
	}
}

function _load() {
	R = ROLES.indexOf(R)
	if (is_multi_active()) {
		L = G.L[R]
		// The server empties G.undo when using admin rewind.
		if (G.undo?.length === 0)
			G.undo = [[], []]
	} else {
		L = G.L
	}
	A = L?.A ?? -1
}

function _save() {
	if (is_multi_active())
		G.active = G.L.filter(l => l.A > -1).map(l => ROLES[l.A])
	else
		G.active = ROLES[A] ?? "None"
	// For admin rewind snaps
	if (!is_multi_active())
		G.state = L.P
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

exports.static_view = function (state) {
	var SV = null
	if (typeof on_static_view === "function") {
		G = state
		R = null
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

	_load()

	try {
		on_view()

		if (A === R) {
			V.actions = {}

			if (P[L.P])
				P[L.P].prompt()
			else
				V.prompt = "TODO: " + L.P

			if (V.actions.undo === undefined) {
				if (is_multi_active())
					button("undo", G.undo[R]?.length > 0)
				else
					button("undo", G.undo?.length > 0)
			}
		} else {
			if (!is_multi_active() && A < 0) {
				V.prompt = L.message
			} else {
				var inactive = P[L.P].inactive

				if (typeof inactive === "function")
					inactive = inactive()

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
	} catch(x) {
		console.error(x)
		V.prompt = x.toString()
	}

	_save()

	return V
}

// TODO: Visible SP modification
// TODO: Event configuration
exports.action = function (state, role, verb, noun) {
	G = state
	R = role
	V = null

	var old_active = G.active

	_load()

	var this_state = P[L.P]
	if (this_state && typeof this_state[verb] === "function") {
		this_state[verb](noun)
		_run()
		update_visible_sps()
	} else if (verb === "undo"
		&& ((is_multi_active() && G.undo[R].length > 0) || (!is_multi_active() && G.undo.length > 0))) {
		pop_undo()
	} else {
		throw new Error("Invalid action: " + verb)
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
				// Overloaded method: defaults to end() if we are not forked.
				end_simul()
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
		var i, k, start, end, array, body, p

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

		case "active":
			if (line.length !== 2)
				throw new Error("invalid active - " + line.join(" "))
			emit("A = L.A = " + line[1])
			break

		case "call_active":
		case "goto_active":
			if (line.length === 4)
				emit(line[0] + "(" + line[1] + ", " + quote(line[2]) + ", " + line[3] + ")")
			else if (line.length === 3)
				emit(line[0] + "(" + line[1] + ", " + quote(line[2]) + ")")
			else
				throw new Error("invalid call_active/goto_active - " + line.join(" "))
			break

		case "call":
		case "call_opponent":
		case "call_simul":
		case "goto":
		case "goto_opponent":
		case "goto_simul":
			if (line.length === 3)
				emit(line[0] + "(" + quote(line[1]) + ", " + line[2] + ")")
			else if (line.length === 2)
				emit(line[0] + "(" + quote(line[1]) + ")")
			else
				throw new Error("invalid call/goto - " + line.join(" "))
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
				if (i !== "A" && !i.startsWith("G.") && !i.startsWith("L."))
					throw new Error("invalid for-loop variable: " + i)
				start = line[3]
				end = line[5]
				body = line[6]
				emit(`${i} = ${start}`)
				ix_loop = prog.length
				if (i === "A") emit("L.A = A")
				block(body)
				emit(`if ((${i}) < ${end}) { ++(${i}); L.I = ${ix_loop} }`)
				return
			}
			// for i in (array) { block }
			// NOTE: array is evaluated repeatedly so should be a constant!
			else if (line.length === 5 && line[2] === "in") {
				k = line[1]
				if (k === "A") i = "L._A"
				else if (k.startsWith("G.")) i = "L.__" + k.substring(2)
				else if (k.startsWith("L.")) i = "L._" + k.substring(2)
				else throw new Error("invalid for-loop variable: " + k)
				array = line[3]
				body = line[4]
				emit(`${i} = 0`)
				ix_loop = emit(`if (${i} < ${array}.length) { ${k} = ${array}[${i}++] } else { delete ${i} ; L.I = @ }`)
				if (k === "A") emit("L.A = A")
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

	function emit_jz(exp, to = "@") {
		return emit("if (!(" + exp + ")) L.I = " + to)
	}

	function emit_jump(to = "@") {
		return emit("L.I = " + to)
	}

	function emit(s) {
		prog.push(s)
		return prog.length - 1
	}

	function label(ix) {
		prog[ix] = prog[ix].replace("@", prog.length)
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

/* LIBRARY - DO NOT EDIT */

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

// NOTE: Re-added from old framework.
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

function new_array_iota(first, last) {
	var i, n = (last - first + 1), array = Array(n)
	for (i = 0; i < n; ++i)
		array[i] = first + i
	return array
}

function new_array_fill(length, value) {
	var i, array = Array(length)
	if (typeof value === "function")
		for (i = 0; i < length; ++i)
			array[i] = value(i)
	else
		for (i = 0; i < length; ++i)
			array[i] = value
	return array
}

function array_count(array, pred) {
	var i, n = 0
	for (i of array)
		if (pred(i))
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
		array[i] = array[i-2]
		array[i+1] = array[i-1]
	}
	array[index] = key
	array[index+1] = value
}

function array_sort(array) {
	return array.sort((a, b) => a - b)
}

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
			return true
		}
	}
	array_insert(set, a, item)
	return false
}

function set_difference(a, b) {
	return a.filter(x => !set_has(b, x))
}

function set_intersect(a, b) {
	return a.filter(x => set_has(b, x))
}

function set_union(a, b) {
	var o = a.slice()
	for (var x of b)
		set_add(o, x)
	return o
}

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

function map_for_each(map, f) {
	for (var i = 0; i < map.length; i += 2)
		f(map[i], map[i+1])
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

function map_count(map, pred) {
	var i, n = 0
	for (i = 0; i < map.length; i += 2)
		if (pred(map[i], map[i+1]))
			++n
	return n
}

function map_find(map, pred, fallback) {
	for (var i = 0; i < map.length; i += 2)
		if (pred(map[i], map[i+1]))
			return map[i]
	return fallback
}

function map_some(map, pred) {
	for (var i = 0; i < map.length; i += 2)
		if (pred(map[i], map[i+1]))
			return true
	return false
}

function map_keys(map) {
	var keys = []
	for (var i = 0; i < map.length; i += 2)
		keys.push(map[i])
	return keys
}

function map_fill(map, value) {
	var i, n = map.length
	if (typeof value === "function")
		for (i = 0; i < n; i += 2)
			map[i+1] = value(map[i], map[i+1])
	else
		for (i = 0; i < n; i += 2)
			map[i+1] = value
}

function map_get_array(map, key) {
	var array = map_get(map, key, null)
	if (array === null)
		map_set(map, key, (array = []))
	return array
}

function map_incr(map, key, n=1) {
	var x = map_get(map, key, 0) + n
	map_set(map, key, x)
	return x
}

function map_decr(map, key, n=1) {
	var x = map_get(map, key, 0) - n
	map_set(map, key, x)
	return x
}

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