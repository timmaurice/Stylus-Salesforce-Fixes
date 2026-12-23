![Static Badge](https://img.shields.io/badge/v20.18.0-nodedotjs?style=flat&logo=nodedotjs&label=Node&color=%23339933)
![Static Badge](https://img.shields.io/badge/v.0.64.0-stylus?style=flat&logo=stylus&label=Stylus&color=%23333333)

# Stylus-Salesforce-Fixes

A **Stylus** CSS extension that improves the Salesforce UI by fixing various usability issues.

![Before and after: the validation rule formula keeps its indentation in a monospace font, and the whole row in the Setup menu is clickable](assets/preview.png)

<!-- toc -->

- [Installation](#installation)
- [Features](#features)
- [Customization](#customization)
- [Development & Build](#development--build)
- [Changelog](#changelog)

<!-- tocstop -->

## Installation

- Add the chrome extension [Stylus](https://chromewebstore.google.com/detail/stylus/clngdbkpkpeebahjckkjfobafhncgmne) to your browser
- Install the overwrite theme via [UserStyles.world](https://userstyles.world/style/16934/stylus-salesforce-overwrite).

## Features

- **Copy Original Language in Translation Workbench** – Enables copying of the original text in the translation workbench.
- **Expanded Clickable Areas** – Makes the entire link area in the **Setup** menu clickable for easier navigation.
- **Customizable Menu Colors** – Change the Salesforce menu colors. _(Default: [DIA](https://dia.cx) green)_
- **Monospace Font for Formulas & Text Areas** – Enhances readability by displaying formulas and text fields in a monospace font. _(Default: true)_
- **Growing Formula Editor** – The formula field grows with its content, so long formulas are fully visible while editing.
- **Compact Object Manager Lists** – Smaller rows show more fields and rules at once.

## Customization

- To configure menu colors and disable monospace font for formulas and text areas, click the ⚙ icon in Stylus settings.

## Development & Build

| Command            | Description                                      |
| ------------------ | ------------------------------------------------ |
| `npm run format`   | Formats the `.styl` file                         |
| `npm run build`    | Compiles the CSS and formats the `.styl` file    |
| `npm run watch`    | Watches for changes and auto-builds the CSS file |
| `npm run verify`   | Checks the built CSS compiles inside Stylus      |
| `npm run lint`     | Checks the formatting (runs on commit and in CI) |
| `npm run lint:fix` | Fixes the formatting                             |
| `npm run toc`      | Updates the tables of contents (runs on commit)  |

Pushing an annotated tag (e.g. `1.0.7`) triggers the `Sync versions to tag` workflow, which
rewrites the version in `package.json`, `package-lock.json`, `style.styl`, and `style.user.css`
to match the tag, commits that to `main`, and moves the tag onto the new commit.
The tag has to point at the latest commit on `main`, otherwise the workflow stops.

---

## Changelog

All notable changes to this project are documented in the `CHANGELOG.md` file.
