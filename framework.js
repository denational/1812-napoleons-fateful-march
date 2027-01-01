// === 1812 FRAMEWORK ===
// See MODIFICATIONS.md for a more comprehensive overview.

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
function push_undo() {
	var copy = {}, k, v
	if (is_multi_active()) {
		// NOTE: We copy L.L in each undo push: this is necessary to make branched scripts work.
		if (G.undo[R]) {
			copy = _copy_L()
			// NOTE: We store the entire array so as to allow greater freedom to modify the log.
			// (these arrays should be fairly small anyway)
			copy.log = G.temp_log[R].slice()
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
		if (k === "L" && ix !== 0)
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