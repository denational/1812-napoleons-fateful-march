# *1812 Napoleon's Fateful March* – Framework Modifications

## Multi-active states

### Introduction
In *1812: Napoleon's Fateful March*, we handle multi-active situations differently from other RTT modules.
Instead of making `A` an array, we instead split `G.L` (the game call stack) into an array.
This allows us to reuse states between single-active and multi-active situations, and saves tedious typing to configure undo logic.

In order to allow players to be in different states at the same time, we branch the game call stack `G.L` into an array of local states prior to multi-active states.
This is handled automatically, so we should never need to directly trigger a fork or a join.
```
	fork()								// Branches G.L into an array of local states.
	join()								// Joins G.L back into a single call stack if certain conditions are met.
	advance_local_state(player? = A)				// Advances a player's 'local state' to the next local state they are eligible to perform.
```
### Polymorphism
In a multi-active state, `L` is updated to the current role's branch of `G.L` (`G.L[R]`).
`A` always points to `L.A`: This means that `A` is always a number, regardless of whether we are in a single- or multi-active situation.

The same state can be used in both single-active and multi-active situations.
Define any common properties on `_begin()`: they will only be duplicated in case we are in a multi-active situation.

*ALWAYS* use `A` to designate the active player. Using `R` might behave in unintended ways if we reuse the same state in a single-active situation.

### The Fork

`fork()` is automatically called after `_begin` when we transition states with an array `new_A` for `call_active` or `goto_active`.

Notes
* Forking adds an additional reserved property on `L`: "F", which designates the fork root. This means that we can recursively 'nest' states in a multi-active situation as well.
* Define any properties that are used for both players in `_begin`, and this will duplicate the properties to each player's branch without having to type them twice.
* To define asymmetric properties, we can define a `_fork(new_L, player)` method on the fork root state which modifies `new_L` depending on the player role.

### The Join

`join()` is automatically attempted when we transition away from the fork root with `goto` or `end`.

Notes
* The `goto` or `end` functions are no-opped in case the conditions for joining are not met: this saves us having to explicitly define these checks that end of each multi-active state.
	* When we call `goto` or `end` at the end of a multi-active state, we will first make the current active player (`A`) inactive.
	* If both sides are now inactive, and we are at the fork root, we will successfully join, then transition out of the state.
* Joining is a destructive operation, and it will delete all non-default properties on `L`.
	* Save anything that might need to be used in `_end()` to `G`.

### The Local State Table
Some states (see `select_orders` for an example) are best defined as a series of steps through which each player steps through independently.
Each local state is defined as such:
```
	{
		eligible(player) { ... }		// Returns a boolean indicating whether the player can perform this local state.
		on_prompt() { ... }			// Prompt and actions corresponding to this state.
		on_order() { ... }			// Example of an action handler.
	}
```
The main state's action handler delegates the work to the player's current state's corresponding action handler.

`advance_local_state` will transition the player to the first state after the current one that they are eligible to perform after the current one.

### The Local Undo Stack
In order to save us some typing to revert every change that occurs in a multi-active state, we split `G.undo` into a two-dimensional array of length 2 (`[[], []]`).

Notes
* Calling `push_undo()` in a multi-active situation will push a copy of the player's `L` to `G.undo[R]`.
	* This save does NOT save the `L` property (the call stack) to save some memory.
* Calling `clear_undo()` in a multi-active situation will clear out only the acting player's undo stack.
* Calling `pop_undo()` in a multi-active situation will revert `L` to the latest saved state.
	* An optional method `_undo(new_L)` may be defined in a state callable in a multi-active situation. Use this to revert any modifications on `G`.

## SP Handling
### Introduction
SPs in *1812: Napoleon's Fateful March* are disambiguated by a collection of values:
* `player`: The SP's owner (`RUSSIA` or `FRANCE`). Prussian and Austrian SPs are considered French.
* `area`: The SP's current location.
* `type`: The SP's type. There is a unique `type` id for every combination of exhaustion status, and allied status.
* `strength`: The SP's current strength (`HALF_STRENGTH` or `FULL_STRENGTH`). This is used to populate 0,5X markers in the client.
* `from`: The area from which the SP entered its current area. The default value is `POOL` when there is no battle and `area` otherwise.
* `moving`: A flag to render SPs selected to move separately in the client.

### The SP action
To effectively disambiguate SPs, we send a bitpacked collection of the aforementioned six values as the argument for the SP action.

This necessitates some modifications in the client:
```
	class SP extends Thing		// An SP is represented as a Thing with a modified action method to support the bitpacked argument.
	is_sp_action(action, id)	// Validates the SP action. Used in end_update() in world.js.
	on_click_sp(evt)			// Sends a SP action response to the server, with a bitpacked argument.
	find_sp(argument)			// Finds the id of the world element corresponding to this bitpacked entry.
```

In order to simplify the module, the same bit layout is used for the various situations where we bitpack SP information. As such, some fields are not used in some use cases.

## State Templates
Some events in *1812: Napoleon's Fateful March* follow the same template of confirming a series of effects when played (the effects usually apply for a length of a turn, and are enforced elsewhere).
To save some typing, we define these states as an instantiation of a `ConfirmEvent` class. This defines the state as static data, rather than putting a lot of information into `L`.
```
	class ConfirmEvent {}		// Standard template for sequence confirmations
	class EventFreeOrder {}		// Standard template for events that offer a free order in do_select_orders
```


## Compatibility Notes
### Fuzzing
We need to make a small modification in `fuzz.js` to make sure that we do not interpret the multi-active `G.undo` incorrectly.
Use this modified condition when evaluating a BadUndo (around line 220):
```
	if (!Array.isArray(G.active) && G.undo.length > 0) || (Array.isArray(G.active) && G.undo[roles.indexOf(R)]?.length > 0) { ... // BadUndo validation }
```

### Rewinding
When rewinding, the server sets G.undo to an empty array, which is not compatible with the multi-active undo.
Note this line in `_load()` to handle this situation:
```
	if (G.undo?.length === 0)
			G.undo = [[], []]
```