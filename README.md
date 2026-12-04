# Getting Started

## General Information

To help simplify the initial setup process of a project with all the tools and best practices that have been defined as company policy, we have created a seed project that contains the foundation of everything needed to start a project. Below is the list of tools that are already included by default in the project. Feel free to propose improvements to the seed project.

- [Prettier](https://prettier.io/): A code formatting tool that supports multiple languages and integrates with most editors.
- [ESLint](https://eslint.org/): A linting tool for JavaScript and JSX, which helps to find and fix problems in the code.
- [SonarLint](https://marketplace.visualstudio.com/items?itemName=SonarSource.sonarlint-vscode): Linter to detect & fix coding issues locally in JS/TS, Python, PHP, Java, C, C++, C#, Go, IaC. Use with SonarQube & SonarCloud for optimal team performance.
- [CommitLint](https://commitlint.js.org/): A tool to ensure commit messages follow a standard format.
- [Commitizen](https://commitizen-tools.github.io/commitizen/): Facilitates the creation of standardized commit messages, useful for collaborative projects.
- [Conventional Commits](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/git-workflow/conventional-commits): A specification for adding human and machine readable meaning to commit messages
- [Jest](https://jestjs.io/): A testing framework for JavaScript, focused on simplicity and support for large web applications.
- [Testing Library](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/frontend-testing): The Testing Library family of libraries is a very light-weight solution for testing without all the implementation details.
- [Husky](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/tools/git-hooks): Allows creating custom Git hooks to improve the quality of commits.
- [DevContainers](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/tools/dev-containers): Part of Visual Studio Code, it allows creating consistent development environments using containers.

## How to start a new project using the Seed

### Using the cli (recommended)

The "new" command of the [dbp-seed-nextjs-cli](https://github.com/dualboot-partners/dbp-seed-nextjs-cli) can be used to bootstrap a new project using the seed. It makes the process faster by downloading the latest version and cleaning up all git references to this repo so you can start developing a new app.

Just run `dbp-cli new` and follow the instructions and everything should be ready to start working.

## ![install_seed.webp](public%2Fassets%2Fimages%2Finstall_seed.webp)

### Downloading latest release (fallback method)

This is the fallback option. Just go to [releases page](https://github.com/dualboot-partners/dbp-seed-nextjs/releases) and download the latest.

Extra steps with this approach:

#### 1. Run `pnpm install` to install all needed packages

#### 2. Get a clean git history

```bash
rm -rf .git
git init
git add .
git commit -am 'initial commit'
```

---

## Running the app

### Running dev server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

# Documentation

## Tech Stack

- React over [Nextjs](https://nextjs.org/)
- State Management: [Redux](https://redux.js.org/), [Redux Toolkit](https://redux-toolkit.js.org/), [Redux Toolkit Query](https://redux-toolkit.js.org/rtk-query/overview)
- Styles: [Tailwind CSS](https://tailwindcss.com/)
- Unit testing: [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/), [Jest](https://jestjs.io/)
- Code Quality: [Prettier](https://prettier.io/), [husky](https://www.npmjs.com/package/husky), [lint-staged](https://github.com/okonet/lint-staged), [eslint](https://eslint.org/)
- Other:
  - [Next Auth](https://next-auth.js.org/)
  - [pnpm](https://pnpm.io/)

---

## Store and Services

For store management we are using [Redux Toolkit](https://redux-toolkit.js.org/) with [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) for handling api requests and caching. In this context a file inside the **services** folders should be a slice that interacts with the api using RTQ; and a file inside **slices** folder should be a more general slice that doesn't use RTQ. Both services and slices should be correctly imported to the store.ts file.

## Routes

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Code quality tools

- prettier
- eslint
- git hooks

#### Git pre-commit hook

Before every commit we run prettier to ensure correct code style and eslint to check for syntax errors or improvements. If there's an error the commit will not go through. If for any reason you need to cheat and force the commit without doing this checks, you can always pass the flag "--no-verify" to the git commit command. (This will void your warranty!)

#### Git pre-push hook

Before every commit we run the build to ensure nothing would break. This way we avoid loosing time on CI pipelines when we know the build is going to fail.

## Removing example files

There are several example files in the starter project, some components and some pages, you can run `yarn cli remove` and select the ExampleFiles option to cleanup the codebase and start working on your new awesome app, without having to manually delete every file you don't need. This command will also uninstall some unneeded npm packages.

## Command Line Tool (v1.4.2)

The command line tool accomplishes two purposes:

1. Speeding up development of common parts of the application like creating components, pages, slices, etc.
2. Stabilising a pattern to follow when extending the app by determining the location and name conventions of new files.

Please check you have an updated version of the cli by running `yarn cli up`

### Commands

`yarn cli help` Display help

`yarn cli new` Clones a new seed

`yarn cli up` Updates the cli to the latest version.

`yarn cli create` Creates a new resource [component, route, service, slice]

`yarn cli remove` Very useful to remove initial project example files like the publication-example or todos pages without the need to do it manually. At the current version the only option is to remove example.

## Nextjs Documentation

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

## Git workflow

### Branches

[In details](https://docs.dualbootpartners.com/en/latam-docs/handbook/engineering/development/git-workflow)

- `develop` branch contains the latest stable version. Consider it as the next release branch.
- `main` branch latest release version. It's the version deployed on [production](https://app.example.com/) at the moment.
- `qa` branch contains all code for testing. It's the version deployed on [qa](https://qa.example.com/) at the moment.

### Working on feature

1.  Checkout to `develop` branch:

        git checkout develop

2.  Pull the most recent changes:

        git pull --rebase

3.  Start a new feature branch. Use issue id in the branch name.

        git checkout -b feature/1_example_feature

4.  Make changes you need for the feature.

5.  Commit and push:

        git add .
        git commit -m 'feat: my example changes #1'
        git push origin HEAD

    > Do not forget task id in the commit description

6.  Create new PR to `develop`.

7.  Merge your feature to `qa` branch and move the issue to QA column on board.

        git checkout qa
        git pull --rebase
        git merge --no-ff feature/example_feature_30
        git push origin HEAD

8.  Once the feature is ready let the team know in the Slack channel.
