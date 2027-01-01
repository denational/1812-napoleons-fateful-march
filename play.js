"use strict"

const RUSSIA = 0
const FRANCE = 1
const PRUSSIA = 2
const AUSTRIA = 3

const ROLES = [ "Russia", "France" ]
const ABBREVIATIONS = [ "ru", "fr", "pr", "au" ]

// SP state for animation (WIP)
var S = {}

// === CONSTANTS ===
const NONE = -1

/* CARDS */
const FIRST_RUSSIAN_CARD = 0
const LAST_RUSSIAN_CARD = 53
const FIRST_FRENCH_CARD = 54
const LAST_FRENCH_CARD = 107

// Cards selectable during a Resources Phase.
const C_SCORCHED_EARTH = 10
const C_PRIDE_AND_HESITATION = 15
const C_KUTUZOV_APPOINTED = 16
const C_THE_FINLAND_CORPS = 17
const C_TREATY_OF_BUCHAREST = 18
const C_THE_CZAR_LEAVES_THE_ARMY = 19
const C_EXHAUSTING_MARCH_1 = 25
const C_EXHAUSTING_MARCH_2 = 26
const C_DISORDERLY_MARCH = 48
const C_COSSACK_PATROLS = 49
const C_HOLY_MOTHER_RUSSIA_FR = 58
const C_INFIGHTING_AND_INTRIGUE = 62
const C_PEACE_OFFER = 69
const C_DAVOUT_TAKES_COMMAND = 71
const C_IX_CORPS_ARRIVES = 73
const C_XI_CORPS_ARRIVES = 74
const C_COURAGE_OF_DESPERATION = 104
const C_NEYS_ESCAPE = 106
const C_LETHARGIC_PURSUIT = 107

// Needs special client-side handling
const C_HARD_MARCHING_1 = 55
const C_HARD_MARCHING_2 = 56 // Also selectable during a resources phase.
const C_SKILLFULL_MANEUVERS = 68
const C_EBLES_PONTONEERS = 83

const RESOURCE_PHASE_CARD_OPTIONS = {
	[RUSSIA]: [
		C_SCORCHED_EARTH, C_PRIDE_AND_HESITATION, C_KUTUZOV_APPOINTED, C_THE_FINLAND_CORPS, C_TREATY_OF_BUCHAREST,
		C_THE_CZAR_LEAVES_THE_ARMY, C_EXHAUSTING_MARCH_1, C_EXHAUSTING_MARCH_2, C_DISORDERLY_MARCH, C_COSSACK_PATROLS
	],
	[FRANCE]: [
		C_HARD_MARCHING_2, C_HOLY_MOTHER_RUSSIA_FR, C_INFIGHTING_AND_INTRIGUE, C_PEACE_OFFER, C_DAVOUT_TAKES_COMMAND,
		C_IX_CORPS_ARRIVES, C_XI_CORPS_ARRIVES, C_COURAGE_OF_DESPERATION, C_NEYS_ESCAPE, C_LETHARGIC_PURSUIT
	]
}

/* AREAS */
const NUM_AREAS = 158

const FIRST_AREA = 1
const LAST_AREA = 156

// Some useful areas
const HIDDEN = -2
const OUT_OF_PLAY = -1
const POOL = 0
const FRENCH_CASUALTIES = 157

/* LEADERS */
const FIRST_RUSSIAN_LEADER = 0
const LAST_RUSSIAN_LEADER = 7
const FIRST_FRENCH_LEADER = 8
const LAST_FRENCH_LEADER = 13
const NUM_LEADERS = 14

const ALL_LEADERS = new_array_iota(0, NUM_LEADERS - 1)
const ALL_RUSSIAN_LEADERS = new_array_iota(FIRST_RUSSIAN_LEADER, LAST_RUSSIAN_LEADER)
const ALL_FRENCH_LEADERS = new_array_iota(FIRST_FRENCH_LEADER, LAST_FRENCH_LEADER)

/* SPs */
// Standard SP types
const FRESH_INFANTRY = 0
const EXHAUSTED_INFANTRY = 1
const FRESH_CAVALRY = 2
const EXHAUSTED_CAVALRY = 3
const FRESH_COSSACK = 4
const EXHAUSTED_COSSACK = 5
const FRESH_GUARD = 6
const EXHAUSTED_GUARD = 7

// Allied SP types
const FRESH_PRUSSIAN_INFANTRY = 8
const EXHAUSTED_PRUSSIAN_INFANTRY = 9
const FRESH_AUSTRIAN_INFANTRY = 10
const EXHAUSTED_AUSTRIAN_INFANTRY = 11

const NUM_SP_TYPES = 12

// Strength flags
// Conveniently coincides with FORCED_MARCH
const HALF_STRENGTH = 0
const FULL_STRENGTH = 1

// Tracking used SP markers
const INFANTRY = 0
const CAVALRY = 1
const SPECIAL = 2

/* ORDERS */
const FIRST_RUSSIAN_ORDER = 1
const LAST_RUSSIAN_ORDER = 28
const FIRST_FRENCH_ORDER = 29
const LAST_FRENCH_ORDER = 53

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

const ORDER_TYPE_NAMES = ["Forced March", "Cavalry Patrols", "March", "Evade", "Defend", "Rally", "Cossack Raid", "Place Depot", "Forage", "Dummy"]

/* TIME */
const JUNE_5 = 0
const JULY_R = 1
const JULY_5 = 6
const AUG_R = 7
const AUG_5 = 12
const SEPT_R = 13
const SEPT_5 = 18
const OCT_R = 19
const OCT_5 = 24
const NOV_R = 25
const NOV_5 = 30

/* CONNECTIONS */
const FIRST_CONNECTION = 1
const LAST_CONNECTION = 261

// === FUNCTIONS ===
/* PLAYERS/NATIONS */
function nation_player(nation) {
	return nation === RUSSIA ? RUSSIA : FRANCE
}

function is_observer(role) {
	return role !== RUSSIA && role !== FRANCE
}

function abbreviation(nation) {
	return ABBREVIATIONS[nation]
}

function opponent(player) {
	return 1 - player
}

/* AREAS */
function area_name(area) {
	return data.areas[area].name
}

function public_area_name(area) {
	var name = area_name(area)
	name = name.replace(/(Grand Duchy of Warsaw|Prussia) (North|South)/, "$1")
	name = name.replace(/^Unnamed\W.*/, "Unnamed")
	name = name.replace(/^Vladimir\W.*/, "Vladimir")
	return name
}

function area_type(area) {
	return data.areas[area].type
}

function area_zone(area) {
	return data.areas[area].zone
}

function is_river_crossing(a, b) {
	return set_has(data.areas[a].bridge, b)
}

/* CARDS */
function card_ops(card) {
	return data.cards[card].ops
}

function first_card(player) {
	return player === RUSSIA ? FIRST_RUSSIAN_CARD : FIRST_FRENCH_CARD
}

function last_card(player) {
	return player === RUSSIA ? LAST_RUSSIAN_CARD : LAST_FRENCH_CARD
}

/* LEADERS */
function leader_faction(leader) {
	return leader >= FIRST_RUSSIAN_LEADER && leader <= LAST_RUSSIAN_LEADER ? RUSSIA : FRANCE
}

function leader_short_name(leader) {
	return data.leaders[leader].short_name
}

function leader_log_name(leader) {
	return data.leaders[leader].log_name
}

function first_leader(player) {
	return player === RUSSIA ? FIRST_RUSSIAN_LEADER : FIRST_FRENCH_LEADER
}

function last_leader(player) {
	return player === RUSSIA ? LAST_RUSSIAN_LEADER : LAST_FRENCH_LEADER
}

function leader_location(leader) {
	return decode_leader_area(V.leaders[leader])
}

function leader_moving(leader) {
	return decode_leader_moving(V.leaders[leader])
}

function leader_from(leader) {
	return decode_leader_from(V.leaders[leader])
}

function friendly_leaders(player) {
	return player === RUSSIA ? ALL_RUSSIAN_LEADERS : ALL_FRENCH_LEADERS
}

function has_friendly_leader(player, area) {
	return friendly_leaders(player).some(leader => leader_location(leader) === area)
}

function seniormost_leader(player, area) {
	return V.seniority[player].find(leader => leader_location(leader) === area) ?? -1
}

function is_seniormost_leader(leader, area) {
	return seniormost_leader(leader_faction(leader), area) === leader
}

/* SPs */
function is_infantry(type) {
	return (type === FRESH_INFANTRY || type === EXHAUSTED_INFANTRY || (type >= FRESH_PRUSSIAN_INFANTRY && type < NUM_SP_TYPES))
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

function is_fresh(type) {
	return !is_exhausted(type)
}

function is_exhausted(type) {
	return !!(type & 1)
}

function sp_selector(type) {
	if (is_infantry(type))
		return "infantry"
	else if (is_cavalry(type))
		return "cavalry"
	else if (is_cossack(type))
		return "cossack"
	else if (is_guard(type))
		return "guard"
	else
		throw new Error(`Unknown SP selector: ${type}`)
}

function sp_type_name(type) {
	switch(type) {
	case FRESH_INFANTRY: return "Infantry"
	case EXHAUSTED_INFANTRY: return "Exh. Infantry"
	case FRESH_CAVALRY: return "Cavalry"
	case EXHAUSTED_CAVALRY: return "Exh. Cavalry"
	case FRESH_COSSACK: return "Cossack"
	case EXHAUSTED_COSSACK: return "Exh. Cossack"
	case FRESH_GUARD: return "Guard"
	case EXHAUSTED_GUARD: return "Exh. Guard"
	case FRESH_PRUSSIAN_INFANTRY: return "Pr. Infantry"
	case EXHAUSTED_PRUSSIAN_INFANTRY: return "Exh. Pr. Infantry"
	case FRESH_AUSTRIAN_INFANTRY: return "Au. Infantry"
	case EXHAUSTED_AUSTRIAN_INFANTRY: return "Exh. Au. Infantry"
	default:
		return "unknown"
	}
}

function exhaustion_selector(type) {
	return is_exhausted(type) ? "exhausted" : "fresh"
}

function sp_bucket(type) {
	if (is_infantry(type))
		return INFANTRY
	if (is_cavalry(type))
		return CAVALRY
	if (is_cossack(type) || is_guard(type))
		return SPECIAL
}

function sp_nationality(player, type) {
	if (type < FRESH_PRUSSIAN_INFANTRY)
		return player
	else if (type === FRESH_PRUSSIAN_INFANTRY || type === EXHAUSTED_PRUSSIAN_INFANTRY)
		return PRUSSIA
	else if (type === FRESH_AUSTRIAN_INFANTRY || type === EXHAUSTED_AUSTRIAN_INFANTRY)
		return AUSTRIA
}

/* ORDERS */
function first_order(player) {
	return player === RUSSIA ? FIRST_RUSSIAN_ORDER : FIRST_FRENCH_ORDER
}

function last_order(player) {
	return player === RUSSIA ? LAST_RUSSIAN_ORDER : LAST_FRENCH_ORDER
}

function order_type(order) {
	return data.orders[order].type
}

function order_owner(order) {
	return data.orders[order].owner
}

function order_type_name(type) {
	return ORDER_TYPE_NAMES[type]
}

function order_type_selector(type) {
	if (type === DUMMY_ORDER)
		return "dummy_order"
	return order_type_name(type).toLowerCase().replace(" ", "_")
}

function order_keyword(order) {
	return order_type_selector(order_type(order)) + " " + abbreviation(order_owner(order))
}

/* DEPOTS */
function pool_depots(player) {
	return abbreviation(player) + "_pool_depots"
}

/* EVENTS */
function is_event_active(event) {
	return map_has(V.persistent_events, event)
}

function event_keyword(event, keyword, fallback) {
	return map_get(V.persistent_events, event)?.[keyword] ?? fallback
}

/* BATTLES */
function has_battle(area = V.battle) {
	return map_has(V.battles, area)
}

function battle_entry(area = V.battle) {
	return map_get(V.battles, area, null)
}

function attacker_data(area = V.battle) {
	return battle_entry(V.battles, area)?.attacker ?? null
}

function defender_data(area = V.battle) {
	return battle_entry(V.battles, area)?.defender ?? null
}

function attacker(area = V.battle) {
	return attacker_data(area)?.player ?? -1
}

function defender(area = V.battle) {
	return defender_data(area)?.player ?? -1
}

function is_attacker(player, area = V.battle) {
	return player > -1 && attacker(area) === player
}

function is_battle_event_active(event, area = V.battle) {
	return set_has(battle_entry(area).events, event)
}

/* MISC */
const PHASE_BATTLES_PHASE = "battles_phase"
const PHASE_ATTRITION = "attrition"

function phase() {
	return V.phase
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
const LEADER_IDENTITY_SHIFT = 0

const LEADER_MOVED_MASK = 1 << LEADER_MOVED_SHIFT
const LEADER_MOVING_MASK = 1 << LEADER_MOVING_SHIFT
const LEADER_AREA_MASK= 0xFF << LEADER_AREA_SHIFT
const LEADER_STRENGTH_MASK = 1 << LEADER_STRENGTH_SHIFT
const LEADER_FROM_MASK = 0xFF << LEADER_FROM_SHIFT
const LEADER_IDENTITY_MASK = 0xF

function decode_leader_moved(leader_entry) { return decode_bitmask(leader_entry, LEADER_MOVED_MASK, LEADER_MOVED_SHIFT) }
function decode_leader_moving(leader_entry) { return decode_bitmask(leader_entry, LEADER_MOVING_MASK, LEADER_MOVING_SHIFT) }
function decode_leader_area(leader_entry) {
	const area = decode_bitmask(leader_entry, LEADER_AREA_MASK, LEADER_AREA_SHIFT)
	return area > NUM_AREAS ? (area - 256) : area
}
function decode_leader_strength(leader_entry) { return decode_bitmask(leader_entry, LEADER_STRENGTH_MASK, LEADER_STRENGTH_SHIFT) }
function decode_leader_from(leader_entry) { return decode_bitmask(leader_entry, LEADER_FROM_MASK, LEADER_FROM_SHIFT) }
function decode_leader_id(leader_entry) { return decode_bitmask(leader_entry, LEADER_IDENTITY_MASK, LEADER_IDENTITY_SHIFT) }


// === SPECIAL SP HANDLING ===
// WARNING: Modifies world.js behavior.

// Thing with a modified action method supporting a bitpacked argument.
class SP extends Thing {
	constructor(element, type, action, id) {
		// We can now conveniently use all standard Thing functions excepting those which affect actions.
		super(element, action, id)

		// Flag to layout SP separately when selecting a force.
		this.am_moving = false

		// Owner (RUSSIA or FRANCE)
		this.my_player = -1

		// Type (one of the 12 SP types)
		this.my_type = type

		// Strength (Full strength or half strength)
		this.my_strength = FULL_STRENGTH

		// Area
		this.my_area = -1

		// Area the SP entered the area from (relevant to battles)
		this.my_from = -1
	}

	// Modified action method. Calls a modified callback that supports thikjuyhnm e bitpacked argument.
	action() {
		if (!this.is_action) {
			this.is_action = true
			this.element.addEventListener("mousedown", on_click_sp)
			world.action_list.push(this)
		}
		return this
	}
}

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

function find_sp(noun) {
	const moving = sp_moving(noun)
	const player = sp_player(noun)
	const type = sp_type(noun)
	const strength = sp_strength(noun)
	const area = sp_area(noun)
	const from = sp_from(noun)

	for (let i = first_counter(player, type); i <= last_counter(player, type); ++i) {
		const sp = world.things.sp[i]
		if (
			sp.my_player === player
			&& sp.my_type === type
			&& sp.am_moving === moving
			&& sp.my_strength === strength
			&& sp.my_area === area
			&& sp.my_from === from
		) {
			return sp.my_id
		}
	}

	return -1
}

// Validates SP action in end_update() in world.js
function is_sp_action(verb, noun) {
	if (!V.actions)
		return false
	if (noun === undefined)
		return V.actions[verb] === 1
	if (V.actions[verb] === undefined)
		return false
	if (!Array.isArray(V.actions[verb]))
		throw new Error("action is not a list: " + verb)
	return V.actions[verb].some(entry => find_sp(entry) === noun)
}

function on_click_sp(evt) {
	if (evt.button !== 0)
		return
	var sp = evt.currentTarget.thing
	evt.stopPropagation()
	if (_focus_stack(sp.element.parentElement.thing)) {
		if (!send_action("sp", pack_sp_id(sp.my_id)))
			_blur_stack()
	}
}

function pack_sp_id(id) {
	var sp = lookup_sp(id)
	return pack_sp_action(sp.my_player, sp.my_type, sp.my_strength, sp.my_area, sp.my_from, sp.am_moving)
}

function lookup_sp(id) {
	return lookup_thing("sp", id)
}

function define_sp(type, id) {
	return new SP(document.createElement("div"), type, "sp", id)
}

function define_sp_of_type(type, id, nationality) {
	let sp =  define_sp(type, id)
		.keyword(sp_selector(type))
		.action()
		.animate()
		.stackable()
		.keyword(abbreviation(nationality))

	define_thing("sp-text", id)
	sp.my_player = nation_player(nationality)

	return sp
}

function define_sp_type_list(player, type) {
	for (let i = first_counter(player, type); i <= last_counter(player, type); ++i)
		define_sp_of_type(type, i, sp_nationality(player, type))
}

function find_connection(from, to) {
	return data.connections.findIndex(conn => (set_has(conn, from) && set_has(conn, to)))
}

// === RENDERING STATE ===
const FIRST_RUSSIAN_INFANTRY = 0
const LAST_RUSSIAN_INFANTRY = 79
const FIRST_FRENCH_INFANTRY = 80
const LAST_FRENCH_INFANTRY = 134
const FIRST_PRUSSIAN_INFANTRY = 135
const LAST_PRUSSIAN_INFANTRY = 149
const FIRST_AUSTRIAN_INFANTRY = 150
const LAST_AUSTRIAN_INFANTRY = 164

const FIRST_RUSSIAN_CAVALRY = 165
const LAST_RUSSIAN_CAVALRY = 179
const FIRST_FRENCH_CAVALRY = 180
const LAST_FRENCH_CAVALRY = 194

const FIRST_RUSSIAN_COSSACK = 195
const LAST_RUSSIAN_COSSACK = 209
const FIRST_FRENCH_GUARD = 210
const LAST_FRENCH_GUARD = 220

const FIRST_SPS = [
	[ FIRST_RUSSIAN_INFANTRY, FIRST_FRENCH_INFANTRY, FIRST_PRUSSIAN_INFANTRY, FIRST_AUSTRIAN_INFANTRY ],
	[ FIRST_RUSSIAN_CAVALRY, FIRST_FRENCH_CAVALRY ],
	[ FIRST_RUSSIAN_COSSACK, FIRST_FRENCH_GUARD ]
]

function first_counter(player, type) {
	return FIRST_SPS[sp_bucket(type)][sp_nationality(player, type)]
}

const LAST_SPS = [
	[ LAST_RUSSIAN_INFANTRY, LAST_FRENCH_INFANTRY, LAST_PRUSSIAN_INFANTRY, LAST_AUSTRIAN_INFANTRY ],
	[ LAST_RUSSIAN_CAVALRY, LAST_FRENCH_CAVALRY ],
	[ LAST_RUSSIAN_COSSACK, LAST_FRENCH_GUARD ]
]

function last_counter(player, type) {
	return LAST_SPS[sp_bucket(type)][sp_nationality(player, type)]
}

reset_render_state()

// === INIT ===
function translate_x(rect, amount) {
	rect[0] += amount
	return rect
}

function translate_y(rect, amount) {
	rect[1] += amount
	return rect
}

function move_offset_x(area) {
	return layout[area_name(area)][0] + 15
}

function move_offset_y(area) {
	return layout[area_name(area)][1] - 15
}

function on_init() {
	define_board("#map", 2500, 2027, [0, 0, 0, 0])

	define_panel("#plan_orders", "plan_orders", 0)
	define_panel("#table", "table", 0)
	define_panel("#hand", "hand", 0)
	define_html_thing("#vp_display", "vp_display", 0)

	create_window("russian_cards_dialog", "Inspect Russian Cards", update_russian_cards_dialog, true)
	create_window("french_cards_dialog", "Inspect French Cards", update_french_cards_dialog, true)

	/* AREAS */
	for (let area = FIRST_AREA; area <= LAST_AREA; ++area) {
		define_space("area", area, layout[area_name(area)], area_type(area))
			.tooltip(`${public_area_name(area)} (${area_zone(area)})`)
		define_stack("area_stack", area, layout[area_name(area)], {
			dx: -8, dy: -8,
			major_dx: 0, major_dy: -58,
			minor_dx: 0, minor_dy: 36,
			threshold: 1, wrap: 60,
		})
		define_stack("orders_stack", area, translate_x(layout[area_name(area)], 60), {
			dx: 0, dy: -85,
			major_dx: 0, major_dy: -125
		})
	}

	define_stack("move", 0, [0, 0, 25, 25], {
		dx: -15, dy: -15,
		major_dx: 0, major_dy: -58,
		minor_dx: 0, minor_dy: 36,
		threshold: 1, wrap: 10
	})

	define_layout("ru_pool_depots", 0, layout["Russia Pool Depots"])
	define_layout("fr_pool_depots", 0, layout["France Pool Depots"])
	define_layout("ru_pool_leaders", 0, layout["Russia Pool Leaders"])
	define_layout("fr_pool_leaders", 0, layout["France Pool Leaders"])
	define_layout("fr_casualties", 0, layout["France Casualties"])

	/* CONNECTIONS */
	for (let connection = FIRST_CONNECTION; connection <= LAST_CONNECTION; ++connection) {
		define_space("connection", connection, layout[`Connection${connection}`])//.tooltip(connection)
		define_stack("connection_stack", connection, layout[`Connection${connection}`], {
			dx: -8, dy: -8,
			major_dx: 0, major_dy: -58,
			minor_dx: 0, minor_dy: 36,
			threshold: 1, wrap: 60,
		})
	}

	/* ORDERS */
	for (let order = FIRST_RUSSIAN_ORDER; order <= LAST_FRENCH_ORDER; ++order)
		define_piece("order", order, order_keyword(order))

	/* LEADERS */
	for (let player = RUSSIA; player <= FRANCE; ++player) {
		for (let leader = first_leader(player); leader <= last_leader(player); ++leader) {
			define_piece("leader", leader, `${abbreviation(player)} ${leader_short_name(leader)}`)
				.stackable()
		}
	}

	/* SPs */
	// Uses the fresh version of the SP by default (the counter might become exhausted later in on_update()).
	define_sp_type_list(RUSSIA, FRESH_INFANTRY)
	define_sp_type_list(FRANCE, FRESH_INFANTRY)
	define_sp_type_list(FRANCE, FRESH_PRUSSIAN_INFANTRY)
	define_sp_type_list(FRANCE, FRESH_AUSTRIAN_INFANTRY)

	define_sp_type_list(RUSSIA, FRESH_CAVALRY)
	define_sp_type_list(FRANCE, FRESH_CAVALRY)

	define_sp_type_list(RUSSIA, FRESH_COSSACK)
	define_sp_type_list(FRANCE, FRESH_GUARD)

	/* CARDS */
	define_card_list("card", 0, 107, "card_")

	/* DEVASTATION/DEPOTS */
	define_marker_list("devastation", 0, NUM_AREAS - 1)
	define_marker_list("depot", 0, 13, "ru")
	define_marker_list("depot", 14, 20, "fr")
	define_marker_list("attrition_checked", 0, 80)

	define_marker_list("half_strength_ru", 0, 150)
	define_marker_list("half_strength_fr", 0, 150)

	/* TRACKS */
	define_layout_track_v("track-vp", 0, 20, layout["VP Track"])
	define_marker("vp", 0)
	define_layout("track-time", JUNE_5, layout["June 5"])
	define_layout_track_h("track-time", JULY_5, JULY_R, layout["July"])
	define_layout_track_h("track-time", AUG_5, AUG_R, layout["AUG"])
	define_layout_track_h("track-time", SEPT_5, SEPT_R, layout["SEPT"])
	define_layout_track_h("track-time", OCT_5, OCT_R, layout["OCT"])
	define_layout_track_h("track-time", NOV_5, NOV_R, layout["NOV"])
	define_marker("time", 0, "current")
	define_marker("time", 1, "end")

	define_layout_track_v("track-initiative", 1, 4, layout["Initiative Track"])
	define_marker("initiative", 0)

	/* CUSTOM MARKERS/REMINDERS */
	define_marker("platov_order", 0)
	define_marker("superior_staff_officers_order", 0)
}

// === UPDATE ===
function on_update() {
	begin_update()
	update_temp_log()
	reset_render_state()
	update_info()
	update_tracks()
	update_sps()
	update_leaders()
	update_orders()
	update_depots()
	update_devastation()
	update_cards()
	update_attrition_checked()
	define_buttons()
	end_update()
}

/* LOG */
// TODO: Check on compatibility.
// TODO: Reset world state. (breaks log boxes after G.temp_log is flushed)
function update_temp_log() {
	if (is_observer(R) || V.temp_log?.length === 0)
		return
	const log = document.getElementById("log")
	V.temp_log.forEach((s, ix) => {
		log.appendChild(on_log(s, V.log.length + ix))
	})
	scroll_log_to_end()
}

// NOTE: No need for "S" now, but will be useful once we get to animating SP positions.
function reset_render_state() {
	S.used = object_copy(FIRST_SPS)
	S.used_half_strength = new_array_fill(ROLES.length, 0)
}

/* GENERAL INFORMATION */
function scroll_to_hand() {
	scroll_into_view(document.getElementById("hand"))
}

function update_info() {
	// Status
	for (let player = RUSSIA; player <= FRANCE; ++player)
		roles[player].stat.innerHTML = `${V.hand_length[player]} cards`

	if (!is_observer(R)) {
		roles[R].stat.addEventListener("click", scroll_to_hand)
		update_favicon(`icons/favicon-${abbreviation(R)}.jpg`)
	}

	// VP/Initiative display
	const display = document.getElementById("vp_display")
	if (V.vp === 0)
		display.innerHTML = `<b>VP:</b> ${V.vp}`
	else
		display.innerHTML = `<b>VP:</b> ${ROLES[V.vp > 0 ? FRANCE : RUSSIA]} ${Math.abs(V.vp)}`

	display.innerHTML += `<br>`
	display.innerHTML += `<b>Initiative:</b> ${ROLES[V.initiative > 0 ? FRANCE : RUSSIA]} ${Math.abs(V.initiative)}`
}

/* TRACKS */
function vp_advantage() {
	return V.vp < 0 ? RUSSIA : FRANCE
}

function initiative() {
	return V.initiative < 0 ? RUSSIA : FRANCE
}

function update_tracks() {
	// Turn
	populate("track-time", V.turn, "time", 0)
	populate("track-time", V.end_turn, "time", 1)

	// VP
	update_keyword("vp", 0, abbreviation(vp_advantage()))
	populate("track-vp", Math.min(20, Math.max(0, Math.abs(V.vp))), "vp", 0)

	// Initiative
	update_keyword("initiative", 0, abbreviation(initiative()))
	populate("track-initiative", Math.abs(V.initiative), "initiative", 0)
}

/* LEADERS */
function pool_leaders(player) {
	return abbreviation(player) + "_pool_leaders"
}

function update_leaders() {
	const leaders = V.seniority.flat(1).reverse()

	for (let leader of leaders) {
		const area = leader_location(leader)
		if (area === HIDDEN || area === FRENCH_CASUALTIES)
			continue

		const side = leader_faction(leader)
		if (area === OUT_OF_PLAY) {
			populate(pool_leaders(opponent(side)), 0, "leader", leader)
		} else if (area === POOL) {
			populate(pool_leaders(side), 0, "leader", leader)
		} else {
			if (R === side || leader === seniormost_leader(side, area)) {
				if (leader_moving(leader) && (phase() === EVADE || phase() === PHASE_BATTLES_PHASE || V.move?.path?.length === 1)) {
					update_position("move", 0, move_offset_x(area), move_offset_y(area))
					populate("move", 0, "leader", leader)
					continue
				}
				const from = leader_from(leader)
				if (!has_battle(area) || from === area)
					populate("area_stack", area, "leader", leader)
				else
					populate("connection_stack", find_connection(from, area), "leader", leader)
			}
		}
	}
}

/* SPs */
function get_used(player, type) {
	return S.used[sp_bucket(type)][sp_nationality(player, type)]
}

function incr_used(player, type) {
	++S.used[sp_bucket(type)][sp_nationality(player, type)]
}

function update_sp_type(id, type) {
	var sp = lookup_sp(id)
	update_keyword("sp", id, exhaustion_selector(type))
	sp.my_type = type
}

function populate_sp(entry, id, parent_action, parent_id) {
	populate(parent_action, parent_id, "sp", id)

	// Reset flag each render
	lookup_sp(id).my_strength = FULL_STRENGTH
	lookup_sp(id).am_moving = sp_moving(entry)
}

function populate_half_strength(player, parent_id, half_strength = true, count = 1) {
	let sp = lookup_sp(parent_id)

	if (player === FRANCE && (is_event_active(C_HARD_MARCHING_1) || is_event_active(C_HARD_MARCHING_2)))
		--count

	if (
		player === FRANCE
		&& map_has(V.battles, sp.my_area)
		&& (
			(is_battle_event_active(C_SKILLFULL_MANEUVERS, sp.my_area) && event_keyword(C_SKILLFULL_MANEUVERS, "cancels") !== "river")
			|| is_battle_event_active(C_EBLES_PONTONEERS, sp.my_area)
		)
	) {
		--count
	}

	if (count > 0)
		populate_generic("sp", parent_id, `half_strength_${abbreviation(player)}`, count)

	if (half_strength)
		sp.my_strength = HALF_STRENGTH
}

function all_leaders(player) {
	return player === RUSSIA ? ALL_RUSSIAN_LEADERS : ALL_FRENCH_LEADERS
}

function is_leader_moving(leader) {
	return !!decode_leader_moving(V.leaders[leader])
}

function any_leader_moving(player) {
	return all_leaders(player).some(is_leader_moving)
}

function has_leader_on_connection(player, from, area) {
	return all_leaders(player).some(leader => leader_location(leader) === area && leader_from(leader) === from)
}

function update_sps() {
	map_for_each(V.sps, (area, entries) => {
		for (let entry of entries) {
			const player = sp_player(entry)
			const type = sp_type(entry)
			const strength = sp_strength(entry)
			const from = sp_from(entry)
			const num = sp_num(entry)
			const moving = sp_moving(entry)

			const id = get_used(player, type)
			let river_crossing = false

			update_sp_type(id, type)

			if (moving && (phase() === EVADE || phase() === PHASE_BATTLES_PHASE || V.move?.path?.length === 1)) {
				update_position("move", 0, move_offset_x(area), move_offset_y(area))
				if (R === player || !any_leader_moving(player, area))
					populate_sp(entry, id, "move", 0)
			} else if (!has_battle(area) || from === area) {
				if (area === FRENCH_CASUALTIES) {
					populate_sp(entry, id, "fr_casualties", 0)
				} else {
					if (R === player || !has_friendly_leader(player, area))
						populate_sp(entry, id, "area_stack", area)
				}
			} else {
				if (R === player || !has_leader_on_connection(player, from, area))
					populate_sp(entry, id, "connection_stack", find_connection(from, area))
				if (is_attacker(player, area) && is_river_crossing(from, area))
					river_crossing = true
			}

			lookup_sp(get_used(player, type)).my_area = area
			lookup_sp(get_used(player, type)).my_from = from

			if (strength === HALF_STRENGTH && river_crossing)
				populate_half_strength(player, id, true, 2)
			else if (strength === HALF_STRENGTH || river_crossing)
				populate_half_strength(player, id, strength === HALF_STRENGTH)

			populate("sp", id, "sp-text", id)
			update_text("sp-text", id, num)

			incr_used(player, type)
		}
	})
}

/* ORDERS */
function update_orders() {
	if (!is_observer(R)) {
		for (let order = 0; order < V.orders.length; ++order) {
			switch(V.orders[order]) {
			case OUT_OF_PLAY:
				populate(pool_depots(R), 0, "order", order + first_order(R))
				break
			case POOL:
				populate("plan_orders", 0, "order", order + first_order(R))
				break
			default:
				populate("orders_stack", V.orders[order], "order", order + first_order(R))
			}
		}
	}

	for (let player = RUSSIA; player <= FRANCE; ++player) {
		if (player === R)
			continue
		if (V.enemy_orders[player].length > 0) {
			for (let order = 0; order < V.enemy_orders[player].length; ++order) {
				if (V.enemy_orders[player][order] === OUT_OF_PLAY)
					populate(pool_depots(player), 0, "order", order + first_order(player))
				else if (V.enemy_orders[player][order] !== POOL)
					populate("orders_stack", V.enemy_orders[player][order], "order", order + first_order(player))
				update_keyword("order", order + first_order(player), `hidden ${abbreviation(player)}`)
			}
		}
	}

	if (V.selected_orders) {
		for (let order of V.selected_orders) {
			update_keyword("order", order, "selected")
			if (R === RUSSIA && V.platov_order === order)
				populate("order", order, "platov_order", 0)
			if (R === FRANCE && V.superior_staff_officers_order === order)
				populate("order", order, "superior_staff_officers_order", 0)
		}
	}

}

/* DEPOTS */
function update_depots() {
	for (let depot = 0; depot < V.depots.length; ++depot) {
		if (V.depots[depot] === POOL) {
			populate(pool_depots((depot < 14 ? RUSSIA : FRANCE)), 0, "depot", depot)
		} else {
			populate("area", V.depots[depot], "depot", depot)
		}
	}
}

/* DEVASTATION */
function update_devastation() {
	map_for_each(V.devastation, (area, amount) => {
		populate("area", area, "devastation", area)
		update_keyword("devastation", area, `lvl${amount}`)
	})
}

/* CARDS */
function update_cards() {
	for (let card of V.current_hand)
		populate("hand", 0, "card", card)

	if (V.played_cards || V.committed_cards || V.num_enemy_committed_cards > 0) {
		update_panel_show("table", 0,
			(V.played_cards && V.played_cards[R] && V.played_cards[R].length > 0)
			|| (V.committed_cards && V.committed_cards.length > 0)
			|| (V.num_enemy_committed_cards > 0)
		)

		if (V.played_cards) {
			for (let card of V.played_cards.flat(1))
				populate("table", 0, "card", card)
		}

		if (V.num_enemy_committed_cards > 0)
			populate_generic("table", 0, `card card_back_${abbreviation(opponent(R))}`, V.num_enemy_committed_cards)
		if (V.committed_cards && V.committed_cards.length > 0) {
			for (let card of V.committed_cards)
				populate("table", 0, "card", card)
		}
	}
}

/* ATTRITION CHECKED */
function update_attrition_checked() {
	if (V.attrition_checked) {
		let marker = 0
		for (let area of V.attrition_checked)
			populate("area_stack", area, "attrition_checked", marker++)
	}
}

/* BUTTONS */
function define_buttons() {
	for (let leader = 0; leader <= 13; ++leader)
		action_button_with_argument(`leader_button`, leader, leader_log_name(leader))

	for (let type = 0; type < NUM_SP_TYPES; ++type) {
		action_button_with_argument("sp_button", type, sp_type_name(type))
		if (is_infantry(type))
			action_button_with_argument("sp_2x", type, `2x ${sp_type_name(type)}`)
		action_button_with_argument("add_sp", type, `+ ${sp_type_name(type)}`)
		action_button_with_argument("remove_sp", type, `+ ${sp_type_name(type)}`)
	}

	action_button("select_all", "Select All")
	action_button("shuffle", "Shuffle Deck")
	action_button("discard_and_redraw", "Discard & Redraw")
	action_button("combine", "Combine")
	action_button("add_1_to_attrition_distance", "Add 1 to Attrition Distance")

	// FR #14 Skillfull Maneuvers
	action_button("remove_defend_order", "Remove Defend Order")
	action_button("cancel_river_effect", "Cancel River Effect")

	// FR #25 Good Leadership
	action_button("place_order", "Place Order")
	action_button("change_order", "Change Order")

	action_button("roll", "Roll")
	action_button("eliminate", "Eliminate")

	action_button("play", "Play")
	action_button("done", "Done")
	action_button("move", "Move")
	action_button("evade", "Evade")
	action_button("retreat", "Retreat")
	action_button("next", "Next")
	action_button("draw", "Draw")
	action_button("discard", "Discard")
	action_button("confirm", "Confirm")

	action_button("russia", "Russia")
	action_button("france", "France")
	action_button("pass", "Pass")

	for (let player = RUSSIA; player <= FRANCE; ++player) {
		for (let card of RESOURCE_PHASE_CARD_OPTIONS[player])
			action_button_with_argument("card_button", card, `#${card >= FIRST_FRENCH_CARD ? card - 54 : card} ${data.cards[card].name}`)
	}

	confirm_action_button("end_place_orders", "Done", "You have not yet placed all orders. Confirm passing?")

	action_button("undo", "Undo")
}

// === UPDATE DIALOGS ===
function format_card(card, highlight = NONE) {
	return escape_text(`C${highlight === NONE ? "N" : ROLES[highlight][0]}${card}`)
}

function print_cards_section(arr, acc, title, list, del = true) {
	arr.push(`<dt>` + title + ` (` + list.length + `)`)
	if (list.length > 0) {
		for (let card of list) {
			arr.push(`<dd>[${card_ops(card)}] ${format_card(card)}`)
			if (del)
				set_delete(acc, card)
		}
	} else {
		arr.push(`<dd>Nothing`)
	}
}

function update_cards_dialog(player) {
	var text = []
	var cards = []
	for (let i = first_card(player); i <= last_card(player); ++i)
		cards.push(i)

	text.push(`<d1>`)
	if (V.discard)
		print_cards_section(text, cards, `Discarded Cards`, V.discard[player])
	print_cards_section(text, cards, `Removed from Play`, V.removed[player])
	print_cards_section(text, cards, `Set Aside`, V.set_aside[player])
	print_cards_section(text, cards, `In Hand or Deck`, cards, false)
	text.push(`</d1>`)

	return text.join("")
}

function update_russian_cards_dialog() {
	return update_cards_dialog(RUSSIA)
}

function update_french_cards_dialog() {
	return update_cards_dialog(FRANCE)
}

// === LOG/PROMPT ===
function escape_text(text) {
	escape_html(text)
	escape_typography(text)
	text = escape_tip_class_sub(text, /CN(\d+)/g, "card-tip", "card card_$1", data.cards.map(card => card.name))
	text = escape_tip_class_sub(text, /CR(\d+)/g, "card-tip ru", "card card_$1", data.cards.map(card => card.name))
	text = escape_tip_class_sub(text, /CF(\d+)/g, "card-tip fr", "card card_$1", data.cards.map(card => card.name))
	text = escape_tip_light(text, /S(\d+)/g, "area-tip", "area", data.areas.map((s, ix) => `${public_area_name(ix)} (${s.zone})`))
	text = escape_tip_light(text, /L(\d+)/g, "tip", "leader_$1", data.leaders.map(leader => leader.log_name))
	text = escape_tip_light(text, /OR(\d+)/g, "tip", "order ru", ORDER_TYPE_NAMES)
	text = escape_tip_light(text, /OF(\d+)/g, "tip", "order fr", ORDER_TYPE_NAMES)

	text = escape_dice(text, /\b(battle_fr|battle_ru)([0-6])\b/g)
	text = escape_dice(text, /\b([W])([0-6])\b/g)
	return text
}

// eslint-disable-next-line no-unused-vars
function on_prompt(text) {
	return escape_text(text)
}


function on_log(text, ix) {
	var p = document.createElement("div")

	if ((text === "HR ") || (text === "HF ")) { //Intentional line-breaks
		text = text.substring(2)
		p.className = "br"
		return p
	} else if (text.startsWith("HR") || text.startsWith("HF") || text.startsWith("ER") || text.startsWith("EF")) {
		text = text.substring(2)
		if (text === "") {
			p.hidden = true
			return p
		}
	}

	let is_box_header = false
	update_log_boxes(ix)

	switch(text[0]) {
	case "}":
		close_log_box(ix)
		return p
	case "{":
		open_log_box(ix, text.substring(1, 3))
		is_box_header = true
		text = text.substring(3)
		break
	case "!":
		if (text[1] === "S")
			p.className = 'h1 summer'
		else if (text[1] === "W")
			p.className = 'h1 winter'
		else
			p.className = 'h1'
		text = text.substring(2)
		break
	case "@":
		text = text.substring(1)
		p.className = 'h2'
		break
	case "#":
		text = text.substring(1)
		p.className = 'h3'
		break
	case "$":
		p.className = `h4 ${text.substring(1, 3)}`
		text = text.substring(3)
		break
	case "%":
		p.className = 'h5'
		text = text.substring(1)
		break
	case ">":
		text = text.substring(1)
		p.className = 'i'
		break
	case "^":
		text = text.substring(1)
		p.className = 'ii'
		break
	case "&":
		text = text.substring(1)
		p.className = 'italic'
		break
	}

	p.innerHTML = escape_text(text)
	if (is_box_header) {
		p.classList.add("header")
	}
	apply_log_boxes(ix, p, "group")
	return p
}

// === LIBRARY ===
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

function map_get(map, key, missing) {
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