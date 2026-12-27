# −34° · Endless Rally

In **Endless Rally**, try to drive as far as possible through the snowy forest. In **Sprint**, choose a track and improve your time.

| Track | Length | Leaderboard |
| --- | --- | --- |
| Winter Night | 2.5 km | The previous winter sprint, with all its records |
| Forest Fire | 2.28 km | Separate leaderboard. After finishing, press C or “Keep driving” for free driving |

Open **Leaderboards → Sprint**. On a wide screen, both leaderboards are visible side by side. On a phone, tap the image of the track you want. The server verifies the control recording up to the finish. Free driving after the finish does not change the sprint time.

**[Play in the browser](https://imperatoranton.github.io/severny-les/minus-34.html)** · [itch.io page](https://imperatoranton.itch.io/minus-34) · [Report a bug](https://github.com/imperatoranton/severny-les/issues/new)

![View from the cockpit of a snowy road and a lamp post. Mobile controls in version 87](drive-v87.jpg)

## Getting started

Choose a mode and press **W** or the on-screen accelerator pedal. For local play, open `minus-34.html` in a browser with WebGL 2 support. No build step is required. A network connection is needed for shared leaderboards.

| Action | Controls |
| --- | --- |
| Accelerator / brake | W / S or ↑ / ↓ |
| Steering | A and D or ← and → |
| Handbrake | Space |
| Shift up / down | U (Г) / J (О) by default in manual mode |
| Look around | Hold the mouse button and drag |
| Wipers | E |
| Hide or restore the interface | H |
| Record a run | V |
| Return to the start | R |
| Pause and settings | Esc |

## Manual transmission on keyboard and phone

By default, gears shift automatically. To shift manually, enable **“Manual transmission”** in the main menu or while paused. You do not need a steering wheel or clutch pedal. The mode and selected keys are saved on the device and apply to Endless Rally and both sprints, including “Forest Fire.”

- **Keyboard** — U (Г) shifts up and J (О) shifts down. To change the keys, open **“Settings” → “Controls,”** select “Shift up” or “Shift down,” and press an unused key. Esc cancels the assignment. The “Default” button restores U and J.
- **Phone** — tap “+” or “−” next to the handbrake. While paused, open **“On-screen controls”** to move the buttons and change their size and opacity. The panel becomes semi-transparent during setup.

Each press changes the gear by one step. Wait for the shift to finish. If the revs would be too high after a downshift, the gear remains unchanged.

**Changing direction while moving.** In manual mode, you can shift from first to reverse through neutral (1 → N → R) by pressing J or “−” twice. To shift back (R → N → 1), press U or “+” twice. The threshold for engaging the opposite gear is 25 km/h along the car’s direction. Lateral sliding does not count toward this threshold. If you are moving faster, the transmission remains in neutral. Slow down and try again.

After shifting, the car continues rolling under inertia. Press W or “Accelerator” to make the wheels pull in the selected direction. How quickly the car changes direction depends on the accelerator and road grip. S or “Brake” always brakes.

**In automatic mode,** you still need to stop and hold the brake to reverse.

## Steering wheel on PC

Choose Endless Rally or “Winter Night,” open the pause menu, and select **Controls → Steering wheel**. You can do this before pressing the accelerator.

- **Standard.** Set the driver to 360° lock-to-lock, center the wheel, and release the pedals. Press a button on the wheel, start setup, and follow the prompts for the wheel, accelerator, and brake. Keep automatic shifting or assign two wheel buttons for shifting up and down. Press **Apply**. Standard car physics and cornering assistance are enabled. Calibration is saved; after reloading the page, you must select the wheel again. To exit, select the keyboard or gamepad.
- **Simulation.** Opens a separate version with advanced settings. Switching versions ends the current run and saves the selected track.

### Simulation settings

On a computer, open the [steering-wheel version](https://imperatoranton.github.io/severny-les/wheel-beta.html?setup=1). Press a button on the wheel, release the pedals, and complete auto-detection. Enable “Clutch” for a clutch pedal or button. In “Physics,” enter the lock-to-lock angle used by the driver. Choose “Classic” or “Simulation,” then configure the transmission and the effect of ruts. Press **Apply**, then start a new run.

- **G** opens the steering-wheel settings during a run. You can also open them while paused. The **Back to regular game** button returns to mode selection. Switching between versions ends the current run.
- Force feedback is experimental and available only for a compatible MOZA R3 on PC in Chrome or Edge. It must be enabled separately. **F8** disables force feedback immediately.
- Both game versions share the rally and winter sprint leaderboards. To publish a result, choose a name and allow publication in your profile. To verify a sprint, the server receives the control recording and physics parameters. Guest results remain on the device.
- For local play, keep both HTML files in the same folder. The shared leaderboard is available on the official game page.

## Versions

The game began under the name “Severny Les.” The name remains in the repository address and early versions.

| File | Purpose |
| --- | --- |
| [minus-34.html](minus-34.html) | Main −34° version for computer and phone |
| [wheel-beta.html](wheel-beta.html) | Steering-wheel mode on computer with a shared leaderboard |
| [index.html](index.html) | The old v42 address opens the main version |
| [iphone-44.html](iphone-44.html) | The old v44 address for iPhone opens the main version |

[Changelog](https://github.com/imperatoranton/severny-les/commits/main/) · [Game roadmap](ROADMAP.md) · [How to propose a change](CONTRIBUTING.md)

## Use of the game

The project author is [imperatoranton](https://github.com/imperatoranton). Share a link to the game. GitHub forks are governed by the platform’s terms. To host a copy of the game on another website, publish a modified build, sell it, or use original materials in another project, request written permission from the rights holder.

[Terms of use](LICENSE) · [Third-party components](THIRD_PARTY.md)
