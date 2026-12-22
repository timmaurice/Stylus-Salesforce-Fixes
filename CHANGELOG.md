# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

<!-- toc -->

- [1.0.8 - 2026-12-22](#108---2026-12-22)
- [1.0.7 - 2026-08-19](#107---2026-08-19)
- [1.0.6 - 2025-08-11](#106---2025-08-11)
- [1.0.5 - 2025-05-19](#105---2025-05-19)
- [1.0.4 - 2025-03-03](#104---2025-03-03)
- [1.0.3 - 2025-03-03](#103---2025-03-03)
- [1.0.2 - 2025-01-23](#102---2025-01-23)
- [1.0.1 - 2024-07-08](#101---2024-07-08)
- [1.0.0 - 2024-06-28](#100---2024-06-28)
- [Initial Release - 2024-06-24](#initial-release---2024-06-24)

<!-- tocstop -->

### 1.0.8 - 2026-12-22

- Fixed doubled line breaks in validation rule formulas and descriptions.
- Fixed help text overlapping the functions column in the validation rule editor.
- The formula editor now grows with its content.
- Object Manager lists use more compact rows.
- The style now also applies to setup pages of production and developer orgs (`my.salesforce-setup.com`).
- Setup list tables no longer show empty lines inside cells.

### 1.0.7 - 2026-08-19

- Fixed the light menu color so that it follows the chosen primary color.
- Added CI checks and a workflow that syncs the version to the pushed tag.

### 1.0.6 - 2025-08-11

- Added new variables for customizing the monospace font family, size, and line-height.
- Improved code structure with comments and updated metadata for clarity.
- Replaced hardcoded color values with the `lighten()` function for better theme consistency.

### 1.0.5 - 2025-05-19

- Fix styling on deployment settings page
- Upgrade lint-staged

### 1.0.4 - 2025-03-03

- Added a static badge for Node.js + stylus version.
- Updated README.md with:
  - Installation instructions for the Chrome extension and overwrite theme.
  - Features including:
    - Copy Original Language in Translation Workbench
    - Expanded Clickable Areas in the Setup menu
    - Customizable Menu Colors
    - Monospace Font for Formulas & Text Areas
  - Customization instructions and development/build commands.
- Updated style.styl with:
  - Primary color and light variations.
  - Conditional monospace font for text areas.
  - Fixes for clickable areas and nowrap for specific pages.

### 1.0.3 - 2025-03-03

- Enhanced README.md with installation details, feature descriptions, and build commands.
- Updated package version to 1.0.3.

### 1.0.2 - 2025-01-23

- Added support for a new sandbox setup domain. _(Support for <img src="https://www.salesforce.com/c2/public/app/favicon.ico" width="15" height="15"> Spring `25)_

### 1.0.1 - 2024-07-08

- Fixed issues on the sandbox list page.

### 1.0.0 - 2024-06-28

- Styled data cells and added a stylus formatter.
- Initial setup and project description in README.md.

### Initial Release - 2024-06-24

- Basic setup and initial version.
