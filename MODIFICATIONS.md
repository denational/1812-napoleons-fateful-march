# 1812: Napoleon's Fateful March - Framework Modifications

The primary difference in 1812 compared to other RTT modules is that multiactive states are implemented by
splitting the game's call stack (`G.L`) into two branches instead of making `A` an array.

In order to correctly initialize multi-active states,
we **MUST** use `call_simul` or `goto_simul` to transition intoto a new multi-active state,
and `end_simul` to end it.

## Polymorphism
The framework aliases `L` to `G.L` in single-active situations or `G.L[R]` in multi-active situations.
`A` points to `L.A`: therefore, it is always a number that refers to the current acting player, even in a multi-active state.

Standard framework functions, like `log()` and the three undo functions (`push_undo()`, `pop_undo()`, and `clear_undo()`) are also overloaded.

This allows us to share states between single-active and multi-active situations.

## Forking

When a state is called with `call_simul` or `goto_simul`, we fork `G.L` into an array of local states. All properties on the single-threaded `G.L` are copied to each branch, with the exception of the old `G.L.L`, which is only stored at index 0.

Forking is handled by `_fork()`, and we should never need to manually call it. In a standard state, `_fork()` is called *after* `_begin()`. A convenient trick to saving some typing is to define properties that will be mirrored on both players' `L` in `_begin()`: `_fork()` will then copy those properties to both branches.

In order to define asymmetric (per-player) properties, define a `_fork(L, player)` method on the fork root state. Properties defined on the function argument L will be accessible only to that player. Note that `G.L` is not an array yet!

Manually removing players from the forked state should be done differently depending on where it is done:
* In `_fork(L, player)`, directly set the player's `L.A` to `-1`. (`_exit()` will not work since `G.L` is not an array yet)
* In an action method, use the `_exit(player)` function.


```
	P.my_forked_state_1 = {
		_begin() {
			L.foo = 1 // Duplicated to both players' L
		},
		_fork(L, player) {
			L.bar = func(player)		// Creates "bar" on both players' L with different values
			if (player === RUSSIA) {
				L.scorched_earth = 1	// Creates a property only on Russia's branch
			}
		}
	}
```

We can also create a fork root on a script state. In this case, all state transitions in the script **MUST** be called with `call`. The framework will fork before the start of the script and join the call stack after the end of the script.

```
	P.forked_script = script(`
		// the framework calls _fork() here
		call foo
		call bar
		// the framework calls end_simul() here
	`)
```

Forking uses a reserved property "F" to track the fork root since the same state can be called recursively.

## Joining

When transitioning out of a fork root state, use `end_simul()`. This function is no-opped if another player is still active, to save some typing. `end_simul()` first makes the acting player inactive, and then rejoins the fork if both players are now inactive.

This function defaults to a normal `end()` if we are not in a multi-active situation, so it can be used in states which are used in both situations. We do not have to call `end_simul()` at the end of a forked script, since the framework will handle joining.

```
	P.join_example = {
		_begin() {
			L.count = 2 // Copied to both players' branches
		},
		prompt() { ... },
		draw() {
			...
			if (--L.count === 0)
				end_simul() // Make R inactive, then join if all players are inactive
		}
		_end() {
			// L.count is not accessible here!
		}
	}
```

Joining is a destructive operation, and runs *before* `_end()` is called on a non-script forked state. Save any properties on L that might need to be accessed in `_end()` on `G`.

Do **NOT** use `goto` when exiting a multi-active state.

## Multi-active undo

When forking, we split `G.undo` into an array of length 2, with each player having an undo stack corresponding to their index.

Calling `push_undo()` in a multi-active situation will push a copy of the acting player's `L` and their temporary log (`G.temp_log[R]`) to `G.undo[R]`. An optional method `_undo(new_L)` can be defined on multi-active state objects in order to manually revert properties on `G` that might have been modified in the last undo push.

A neat trick to make reversions easier is to pass an object as an argument to `push_undo()`. These properties will be pushed onto the undo stack, and will be accessible in the `_undo(new_L)` method.

```
	P.discard_cards = {
		_begin() {
			L.count ??= 2
		},
		prompt() { ... },
		card(card) {
			push_undo({ card })	// Save the discarded card in the undo push
			discard_card(card)	// Modifies G.discard, which is not saved automatically.
			if (--L.count === 0)	// No need to manually update this as it is stored on L
				end()
		},
		_undo(new_L) {
			return_from_discard(new_L.card) // Manually revert modifications on G
			delete new_L.card
		}
	}
```

## Breaking Down Multiactive States

Multi-active undo can get tricky, so actions in multi-active states mostly do only one thing at a time.
While simple operations, like discarding a card or rallying an SP can be done by calling other states, some states,
like `additional_replacements` and `select_orders` can become very complex to handle.

To make these states more readable and to make undo easier, they use some custom syntax.
Each unique operation in the state is enumerated as a separate object in a custom `states` table in the multi-active state.
These states broadly mimic normal RTT states, but are prefixed with `on_` to indicate their difference.

These states use `L.state` as a reserved property to track the current local state of each player.

Two functions are used to transition between 'local states'.
* `goto_local_state(player, name)`, sets the player's `L.state` to the new name.
* `advance_local_state(player)` advances the player to the next local state they are eligible to perform, in JavaScript's [object key order](https://tc39.es/ecma262/#sec-ordinaryownpropertykeys).
	* To determine eligibility the function checks an `_eligible(player)` method on each local state, which MUST return a boolean.

```
	P.local_states_example = {
		_begin() {
			L.state = "foo"
		}
		_fork(L, player) { ... },
		states: {
			"foo": {
				// Predicate to enter this state.
				_eligible(player) { return true },
				on_prompt() { ... },
				on_action() {
					...
					advance_local_state() // Go to the next eligible state.
				},
			},
			"bar": {
				_eligible(player) { return player === FRANCE },
				on_begin() { L.count = 2 }, // Initialize local scope.
				...
			},
			"all_done": {
				_eligible(player) { return true },
				...
			}
		}
	}
```

See `P.select_orders` for a more illustrative example.

## Multi-active logging

Logging cannot be handled in the normal way in multi-active states because of the [restrictions on the game log](https://rally-the-troops.com/docs/module/runtime.md#:~:text=The%20game%20log,to%20optimize%20storage.).

In order to get around this, log texts are pushed to a per-player buffer (`G.temp_log`) in multi-active states.
The standard `log()` function is overloaded to push to the player's buffer (`G.temp_log[A]`) instead of `G.log` in a multiactive state.

The framework handles undo for the log buffers, so we do not need to manually revert modifications to the log buffer.
The text within the player's buffer is rendered only for that player after `V.log` in the client.

When the fork is closed, the logs are flushed to 'G.log`. Two methods of flushing are present in the current framework:
* By default, each temporary log buffer is flushed one after the other in role index order (`RUSSIA`'s log is flushed before `FRANCE`).
* An optional `_merge_temp_logs(seq)` function will interleave player logs between text that starts with the provided `seq`.
	* For example, `P.perform_resources_phase` merges logs on the `log_h2` escape sequences, `"@"`.
	* To perform this type of flushing, set the `_merge_temp_logs` flag to a true value when calling the forked state.

**NOTE:** Still needs some tweaking to work with `world.log_boxes` in the client. A reload should temporarily fix issues.

## Classes as State Templates

Many event states in 1812 follow the same template sequence of actions, but differ in ways that cannot be represented in JSON (for example, needing different callback functions).

Several event states are therefore represented as instantiations of common classes, which usually take function callbacks as arguments.
The primary benefit of using this approach is that it prevents static data from cluttering `L`.

See `ConfirmEvent` or `DesignateArea` for examples on how these are used.

### String manipulation

Some prompt and log texts are essentially static, but need to display some aspect of the current state.
In order to handle this, some escape sequences are replaced by aspects of the current state when rendering the prompt or pushing to the log.

* `{A}`: The active player
* `{I}`: The inactive player
* `{S}`: `format_area(L.area)`
* `{L}`: `format_leader(L.leader)`
* `{O}`: `order_type_name(L.type)`
* `{L.*}`: the value of that property on `L`
* `{G.*}`: the value of that property on `G`

## Compatibility Notes

### Fuzzing

`fuzz.js` checks  `G.undo.length > 0` when evaluating a `BadUndo` error, and this will crash the fuzzer in multiactive states since `G.undo` is an array of length 2.

Use this modified condition when evaluating a BadUndo (around line 220 of `fuzz.js`):
```
	if (
		(!Array.isArray(G.active) && G.undo.length > 0)
		|| (Array.isArray(G.active) && G.undo[roles.indexOf(R)]?.length > 0)
	) {
		// BadUndo validation
	}
```

### Rewinding

When rewinding, the server sets G.undo to an empty array, which is not compatible with the multi-active undo.
Note this line in `_load()` to handle this situation:
```
	if (G.undo?.length === 0)
			G.undo = [[], []]
```

### Snaps

Since multi-active states are handled by forking, the server will not create well named undo snaps by default (since it looks for `G.L.P`).

To handle this, the module sets `G.state` in `_fork()` and in `_save()`.