
# Changelog

## v1.0.0.4

### Changed

- Updated the toggle and plugin icons.
- Requires Stream Deck 7.1 or later and macOS 13.5 or later.

### Fixed

- Closed previous HID handles before rediscovering lights to prevent device access errors on macOS (#1) by @markcsegal.
- Updated dependencies to address security vulnerabilities.

## v1.0.0.3

### Added

- Added "Light On" and "Light Off" actions (as opposed to just "Toggle" which just flips the state)

### Fixed

- Fixed compatibility with StreamDeck plugin manifest V3
- Fixed a bug where the light toggle would base its new state based on when the button was pressed, causing issues with multi-action buttons.

## v1.0.0.2

### Fixed

- Fixed a bug where default values for actions would only affect the GUI and not the logic itself, causing actions to not work until their settings were opened and saved at least once.

### Changed

- The default values for all lights is now to be selected unless de-selected manually.
- The default values for all actions is now to show their values on the icon.

## v1.0.0.1

### Fixed

- Fixed relative temperature buttons not working for low increments due to a rounding error (#2)

### Changed

- Minimum increment is now 5% since 0% is meaningless.

## v1.0.0.0

🥳 Bumped to Version 1.0.0.0 now that the plugin has all of its originally planned features!

### Added

- Added the URL of the GitHub to the plugin config.

### Changed

- Renamed the package to "Litra Glow Commander" (without the hyphen)

## v0.0.0.7

No actual changes in this one, just bumped version because of a bad upload to the market.

## v0.0.0.6

### Fixed

- Fixed "Temperature Up" and "Temperature Down" actions not working properly
- Fixed "Increase Brightness" action label having `-` instead of `+`

## v0.0.0.5

### Changed

- Improved assets and created category icons to comply with StreamDeck store guidelines.

## v0.0.0.4

### Added

- Display action value on icon
- Set static temperature and brightness actions

## v0.0.0.3

### Added

- Customize the increments for brightness and temperature adjustment actions

## v0.0.0.2

### Added

- When selecting or deselecting lights in the settings for an action, the changed light will flash twice to show you which light it is.

## v0.0.0.1

Our first release!

### Added

- Toggle lights on and off
- Adjust light temperature in 10% increments
- Adjust light brightness in 10% increments
- Select which light(s) to apply each action to
