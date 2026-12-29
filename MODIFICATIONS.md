# 1812: Napoleon's Fateful March - Framework Modifications

## Multiactive states

Multi-active states in 1812 are implemented by splitting the game's call stack (`G.L`) into two branches.
Multi-active states are initialized by using `call_simul` or `goto_simul` to transition to a new state.

### Polymorphism
The framework aliases `L` to `G.L` in single-active situations or `G.L[R]` in multi-active situations.
`A` points to `L.A`: therefore, it is always a number that refers to the current acting player, even in a multi-active state.

This allows us to share states between single-active and multi-active situations.

### Forking

When a state is called with `call_simul` or `goto_simul`, we fork `G.L` into an array of local states. All properties on the single-threaded `G.L` are copied to each branch, with the exception of the old `G.L.L`, which is only stored at index 0.

Forking is handled by `_fork()`, and we should never need to manually call it. In a standard state, `_fork()` is called *after* `_begin()`. A convenient trick to saving some typing is to define properties that will be mirrored on both players' `L` in `_begin()`: `_fork()` will then copy those properties to both branches.

In order to define asymmetric (per-player) properties, define a `_fork(L, player)` method on the fork root state. Properties defined on the function argument L will be accessible only to that player.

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

### Joining

When transitioning out of a fork root state, use `end_simul()`. This function is no-opped if another player is still active, to save some typing. `end_simul()` first makes the acting player inactive, and then rejoins the fork if both players are now inactive.

This function defaults to a normal `end()` if we are not in a multi-active situation, so it can be used in states which are used in both situations. We do not have to call `end_simul()` at the end of a forked script, since the framework will handle joining.

Joining is a destructive operation, and runs *before* `_end()` is called on a non-script forked state. Save any properties on L that might need to be accessed in `_end()` on `G`.

Do **NOT** use `goto` when exiting a multi-active state.

### Multi-active undo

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


### Breaking Down Multi-active States

Multi-active undo can get tricky, so actions in multi-active states mostly do only one thing at a time. Multi-active undos are simplified (to an extent) in three ways:

Some basic states, like `discard_card` or `increase_devastation` are always called when that action needs to be performed, regardless of whether we are in a single- or multi-active state, to keep undo logic centralized.

Other states can be parameterized by using classes as templates for similar states. For example, `rally_sp`, `exhaust_sp`, and `eliminate_sp` are all instantiations of a `SPOperation` class which takes function arguments to its constructor.

Some states, like `select_orders` or `additional_replacements` break down logic into smaller steps. Two functions, `goto_local_state` and `advance_local_state` handle state transitions between steps.

### Multi-active logging

// TODO

## Classes as State Templates

Many event states in 1812 follow the same template sequence of actions, but differ in ways that cannot be efficiently represented in JSON (for example, providing a callback function).

Several event states are therefore represented as instantiations of common classes, which usually take function callbacks as arguments. Another benefit of using this approach is that it prevents static data from cluttering `L`.

// string manipulation

// fuzzer compatibility