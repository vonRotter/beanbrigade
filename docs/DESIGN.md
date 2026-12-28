# Bean Brigade: how it plays

Written while the game was part of Couch, and moved here with it. File names may be from before the move.

**Bean Brigade** (solo island; an Into the Breach-style tactics game, the mech garage on the east hill).
Three toy bean mechs keep island villages safe from big goofy bug-grumbles on an 8x8 board. The bugs
move first and show exactly what they will hit next turn (red marks and arrows); your turn comes
before their attacks, so push them off their mark, into water (they sink), into each other (bonk!),
block a spitter's goo, smoke them, or stand on a dirt mound to stop a new bug from coming up. Every
weapon shows a full preview first: damage, push arrows, what pops and where the bugs will attack
afterwards. Houses that get hit cost grid power, shared over the whole campaign. Pick Easy (every
bug plan shown, unlimited move undo, one rewind per battle, +2 grid power for every battle won, a lost
battle is just tried again) or Hard (one undo per turn, no rewind, +1 grid power for every battle won,
an empty grid restarts the campaign); on both, clearing an island gives +2 grid power and a battery
kept safe gives +1. Then pick a squad: the Bonk Squad (punch, cannon, mortar), the Twisty
Squad (hook, swap, laser; the Grabby Mech has 4 hearts and the Switcheroo Mech's first upgrade swaps
3 tiles away), the Bubble Squad (bubble shields, smoke dash, boulders) or, once a whole campaign has been
won, the Weather Squad (a wind that blows a whole line away, a snow lob that freezes a bug so it skips its
attack and turns water to ice, and lightning that jumps along everyone standing side by side). Clover Isle, Sandy Isle, Frosty Isle and
Toy Works have 3 or 4 battles each (sand makes smoke, ice cracks into water, forests burn, and conveyor
belts carry whoever stands on them one tile along after the bugs' attacks), then the Grumble Queen waits at the
Grumble Hive. Eight bug types: beetles, goo spitters, diggers, fire flies, boom bugs, shell snails (every
hit does 1 less, but bonks, water, and fire count in full), knitting spiders (a mech next to one is tied up and
can not walk, only act) and the queen. Every island has its own big things standing around the board
(`breach/decor.js`). `tests/games/breach.test.mjs` lets the helper bean win every battle with every squad.
Stars from battles and bonus objectives buy upgrades between islands (+hearts, +steps, better
weapons). Before every battle except the first (First Day keeps fixed tiles) comes a deploy step:
the bugs already show their first attacks and the spawn mounds are out, and you land each mech on a
glowing tile of the map's landing zone (6-8 tiles; stick moves the cursor, A lands the next mech or
picks a landed one up again, B takes the last one back, then A on Start! or hold C). The suggested
tiles are the old fixed ones (a retry suggests last time's), so A three times and Start! always
works. Stick moves the cursor, A picks, walks, aims and confirms, B goes back or undoes a move,
tap C for the battle menu (rewind, a helper-bean hint, tips), hold C to end the turn. The first
battle has a short read-aloud tutorial ([C] on its first tip: "I know how to play"), and the first deploy
step is explained aloud once. Progress
is saved per profile between battles: leaving in the middle of a battle (pause menu, End game)
starts that same battle again next time, with the grid power you had before it.
