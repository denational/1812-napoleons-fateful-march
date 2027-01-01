const fs = require("fs")
const csv = require("csv-parser")

const RUSSIA = 0
const FRANCE = 1

const SUMMER = 0
const WINTER = 1
const BOTH = 2

var data = {}

main()

async function read_csv(path) {
	var rows = [], row
	for await (row of fs.createReadStream(path).pipe(csv()))
		rows.push(row)
	return rows
}

async function main() {
	gen_areas(await read_csv("csv/areas.csv"))
	gen_connections(await read_csv("csv/mapped_connections.csv"))
	gen_cards(await read_csv("csv/cards.csv"))
	gen_scenarios(await read_csv("csv/scenarios.csv"))
	gen_leaders(await read_csv("csv/leaders.csv"))
	gen_orders()
	gen_sps()
	fs.writeFileSync("data.js",
		"const data = " +
		JSON.stringify(data, null, 2) + "\n" +
		"if (typeof module !== 'undefined') module.exports = data\n"
	)
}

function gen_areas(table) {
	var row, area
	data.areas = [ { name: "Pool" } ]

	for (row of table) {
		area = {
			name: process_area_name(row.name),
			type: row.type,
			track: [],
			road: [],
			bridge: [],
			zone: row.zone
		}
		if (row.nation)
			area.nation = nation_id(row.nation)
		if (Number(row.fortress) === 1)
			area.fortress = 1
		if (row.supply !== "")
			area.supply = Number(row.supply)
		if (Number(row.depot) === 1)
			area.depot = 1
		if (Number(row.vp) > 0)
			area.vp = Number(row.vp)
		data.areas.push(area)
	}

	function nation_id(nation) {
		if (nation === "russia") return RUSSIA
		if (nation === "france") return FRANCE
		throw new Error(`Nation ${nation} not found!`)
	}

	function process_area_name(name) {
		// Excel is unreliable with the umlaut.
		if (name === "Dunaburg")
			return "Dünaburg"
		return name
	}
}

function gen_connections(table) {
	var row, s1, s2
	data.connections = [ [] ]

	for (row of table) {
		s1 = Number(row.space1)
		s2 = Number(row.space2)
		if (row.type === "road" || row.type === "track") {
			data.areas[s1][row.type].push(s2)
			data.areas[s2][row.type].push(s1)
		}
		if (Number(row.bridge) === 1) {
			data.areas[s1].bridge.push(s2)
			data.areas[s2].bridge.push(s1)
		}
		data.connections.push(s1 < s2 ? [ s1, s2 ] : [ s2, s1 ])
	}
}

function gen_cards(table) {
	const DUMMY = 0
	const EVENT = 1
	const BATTLE = 2
	const RESP = 3

	var row, card
	data.cards = []

	for (row of table) {
		card = {
			name: row.name,
			state_name: row.state_name,
			season: card_season(row.season),
			type: card_type(row.type),
			ops: Number(row.ops)
		}
		if (Number(row.permanently_remove) === 1)
			card.remove = 1
		if (Number(row.must_play) === 1)
			card.must_play = 1
		if (row.selectable !== "")
			card.selectable = Number(row.selectable)
		data.cards.push(card)
	}

	function card_season(season) {
		switch (season) {
		case "SUMMER": return SUMMER
		case "WINTER": return WINTER
		case "BOTH": return BOTH
		}
	}

	function card_type(type) {
		switch (type) {
		case "DUMMY": return DUMMY
		case "EVENT": return EVENT
		case "BATTLE": return BATTLE
		case "RESP": return RESP
		}
	}
}

function gen_scenarios(table) {
	const JUNE_5 = 0
	const SEPT_5 = 18

	const THE_EAGLES_MARCH_ON_SMOLENSK = "The Eagles' March on Smolensk"
	const THE_EAGLES_MARCH_ON_MOSCOW = "The Eagles' March on Moscow"
	const THE_GRAND_CAMPAIGN = "The Grand Campaign"
	const HOLLOW_VICTORIES = "Hollow Victories"
	const BATTLE_OF_SMOLENSK_CAMPAIGN_START = "Battle of Smolensk Campaign Start"
	const THE_RETREAT_OF_THE_GRANDE_ARMEE = "The Retreat of the Grande Armée"

	var i, non_dummy_cards = [[], []]
	non_dummy_cards.forEach((arr, player) => {
		for (i = first_card(player); i <= last_card(player); ++i) {
			if (is_card_friendly(player, i) && !is_dummy(i))
				arr.push(i)
		}
	})

	data.scenarios = []

	table.forEach((row) => {
		const start = Number(row.start)
		const end = Number(row.end)
		data.scenarios.push({
			id: Number(row.id),
			name: row.name,
			start,
			end,
			vp: Number(row.vp),
			initiative: Number(row.initiative),
			hand_size: [ Number(row.ru_hand_size), Number(row.fr_hand_size) ],
			french_logistic_preparations: start === JUNE_5 ? 1 : 0,
			winter: end > SEPT_5 ? 1 : 0,
			hand: cards_in_hand(row.name),
			deck: cards_in_deck(row.name),
			removed: cards_in_removed(row.name),
			set_aside: cards_in_set_aside(row.name)
		})
	})

	function fr(card) { return 54 + card }
	function first_card(player) { return player === RUSSIA ? 0 : 54 }
	function last_card(player) { return player === RUSSIA ? 53 : 107 }
	function is_card_friendly(player, card) { return card >= first_card(player) && card <= last_card(player) }
	function is_dummy(card) { return card === 0 || card === 54 }
	function card_season(card) { return data.cards[card].season }

	function cards_in_hand(scenario) {
		switch (scenario) {
		case THE_EAGLES_MARCH_ON_SMOLENSK:
		case THE_EAGLES_MARCH_ON_MOSCOW:
		case THE_GRAND_CAMPAIGN:
			return [ [1, 2, 4], [fr(1), fr(9), fr(13)] ]
		case HOLLOW_VICTORIES:
			return [ [3, 8], [fr(5), fr(7)] ]
		case BATTLE_OF_SMOLENSK_CAMPAIGN_START:
			return [ [3, 9, 16, 17, 22, 40], [fr(2), fr(4), fr(11), fr(14)] ]
		case THE_RETREAT_OF_THE_GRANDE_ARMEE:
			return [ [20, 25, 37, 48, 50], [fr(27), fr(28), fr(36), fr(37)] ]
		default: throw new Error(`Scenario ${scenario} not found!`)
		}
	}

	function scenario_removed_cards(scenario) {
		switch (scenario) {
		case THE_EAGLES_MARCH_ON_SMOLENSK:
		case THE_EAGLES_MARCH_ON_MOSCOW:
		case THE_GRAND_CAMPAIGN:
			return [ [], [] ]
		case HOLLOW_VICTORIES:
			return [ [2, 6, 19, 43], [fr(1), fr(9), fr(17), fr(24)] ]
		case BATTLE_OF_SMOLENSK_CAMPAIGN_START:
			return [ [2, 6, 19, 43], [fr(1), fr(5), fr(9), fr(17), fr(24)] ]
		case THE_RETREAT_OF_THE_GRANDE_ARMEE:
			return [ [15, 16, 17, 18, 19, 40, 43, 52], [fr(15), fr(17), fr(19), fr(20), fr(24), fr(34)] ]
		default: throw new Error(`Scenario ${scenario} not found!`)
		}
	}

	function cards_in_deck(scenario) {
		const hand = cards_in_hand(scenario)
		const removed = scenario_removed_cards(scenario)
		return non_dummy_cards.map((cards, player) => {
			if (scenario === THE_RETREAT_OF_THE_GRANDE_ARMEE)
				return cards.filter(c => card_season(c) !== SUMMER && !removed[player].includes(c) && !hand[player].includes(c))
			return cards.filter(c => card_season(c) !== WINTER && !removed[player].includes(c) && !hand[player].includes(c))
		})
	}

	function cards_in_removed(scenario) {
		const removed = scenario_removed_cards(scenario)
		switch (scenario) {
		case THE_EAGLES_MARCH_ON_SMOLENSK:
		case THE_EAGLES_MARCH_ON_MOSCOW:
			return non_dummy_cards.map(cards => cards.filter(c => card_season(c) === WINTER))
		case THE_GRAND_CAMPAIGN:
			return [ [], [] ]
		case HOLLOW_VICTORIES:
			return non_dummy_cards.map((cards, player) => cards.filter(c => card_season(c) === WINTER || removed[player].includes(c)))
		case BATTLE_OF_SMOLENSK_CAMPAIGN_START:
			return non_dummy_cards.map((cards, player) => cards.filter(c => removed[player].includes(c)))
		case THE_RETREAT_OF_THE_GRANDE_ARMEE:
			return non_dummy_cards.map((cards, player) => cards.filter(c => card_season(c) === SUMMER || removed[player].includes(c)))
		default: throw new Error(`Scenario ${scenario} not found!`)
		}
	}

	function cards_in_set_aside(scenario) {
		switch (scenario) {
		case THE_GRAND_CAMPAIGN:
		case BATTLE_OF_SMOLENSK_CAMPAIGN_START:
			return non_dummy_cards.map(cards => cards.filter(c => card_season(c) === WINTER))
		default:
			return [ [], [] ]
		}
	}
}

function gen_leaders(table) {
	data.leaders = []

	table.forEach((leader) => {
		data.leaders.push({
			name: leader.name,
			seniority: Number(leader.seniority),
			vp: Number(leader.vp),
			short_name: leader.short_name,
			log_name: leader.log_name
		})
	})
}


function gen_orders() {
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

	data.orders = [ null ]

	def_order(RUSSIA, FORCED_MARCH, 4)
	def_order(RUSSIA, CAVALRY_PATROLS, 2)
	def_order(RUSSIA, MARCH, 5)
	def_order(RUSSIA, EVADE, 4)
	def_order(RUSSIA, DEFEND, 2)
	def_order(RUSSIA, RALLY, 2)
	def_order(RUSSIA, COSSACK_RAID, 2)
	def_order(RUSSIA, PLACE_DEPOT, 1)
	def_order(RUSSIA, FORAGE, 2)
	def_order(RUSSIA, DUMMY_ORDER, 4)

	def_order(FRANCE, FORCED_MARCH, 5)
	def_order(FRANCE, CAVALRY_PATROLS, 1)
	def_order(FRANCE, MARCH, 5)
	def_order(FRANCE, EVADE, 3)
	def_order(FRANCE, DEFEND, 1)
	def_order(FRANCE, RALLY, 2)
	def_order(FRANCE, PLACE_DEPOT, 1)
	def_order(FRANCE, FORAGE, 3)
	def_order(FRANCE, DUMMY_ORDER, 4)

	function def_order(player, type, count) {
		for (var i = 0; i < count; ++i)
			data.orders.push({ owner: player, type })
	}
}

function gen_sps() {
	data.max_sp_amounts = [
		{
			"Infantry": 133,
			"Cavalry": 14,
			"Cossack": 14,
		},
		{
			"Infantry": 112,
			"Cavalry": 14,
			"Guard": 4,
			"Pr. Infantry": 5,
			"Au. Infantry": 6,
		}
	]
}