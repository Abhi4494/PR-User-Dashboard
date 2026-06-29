# pr-models

Shared **Sequelize models** for the Procurement Resource platform — every table
model in one reusable package.

## Connection-agnostic by design
This package does **not** read `.env`, pick a dialect, or call `authenticate()`.
The consuming project owns the connection and passes a Sequelize instance in:

```js
const { Sequelize } = require("sequelize");
const initModels = require("pr-models");

const sequelize = new Sequelize(/* this project's config */);
const db = initModels(sequelize);

await db.UserProfile.findByPk(1);
```

`db` contains every model (e.g. `db.UserProfile`, `db.Products`, `db.Registrations`,
…) plus `db.sequelize` and `db.Sequelize`, with all associations wired.

## peerDependency
`sequelize` is a peer dependency — the consumer installs it, so there is only one
Sequelize copy in play.

## How models are loaded
`index.js` is a factory. On `initModels(sequelize)` it:
1. **Auto-loads** every `*.js` file in this folder (except `index.js`) and registers
   it as `db[ModelName]`, where `ModelName` is the `modelName` set inside the file.
2. Then wires the explicit `db.X = require('./x.js')(...)` lines + all associations.

So **just dropping a model file in this folder registers it** — but you should NOT
edit this package by hand (see below).

---

## ⚠️ This package is GENERATED — do not hand-edit
The **source of truth is `procurementResourceApi/server/models/`**. This package is a
one-way mirror of it. Editing files here directly will be **overwritten** on the next sync.

### How to add a model / column / association
1. Make the change **in your current project** (`procurementResourceApi/server/models/`),
   exactly as you do today. Your project is never modified by this package.
2. Regenerate this mirror:
   ```bash
   cd packages/pr-models
   npm run sync          # copies model files + rebuilds index.js as a factory
   ```
   (Different source path? `SRC_MODELS=/abs/path/to/server/models npm run sync`)
3. Bump `version` in `package.json`, then **upload to git** (see below).
4. ⚠️ Schema DDL (`CREATE TABLE` / `ALTER TABLE ... ADD column`) stays in your project's
   `server/seeders/` and is run against the DB there. This package only defines the
   ORM mapping, it does **not** alter the database schema.

`npm run sync` handles new models, new columns, AND new associations automatically,
because it copies the model files and regenerates `index.js` from your source `index.js`.

---

## Upload to git (the full cycle)
`pr-models` is a git submodule of consumers (e.g. PRUserDashboard). Edit it inside
the consumer's `packages/pr-models`, then:

```bash
# 1. commit + push the package itself
cd packages/pr-models
git add -A
git commit -m "models: add MyTable"
git push origin main

# 2. point the consumer at the new package commit
cd ../..
git add packages/pr-models
git commit -m "Bump pr-models (add MyTable)"
git push origin main

# 3. install the change in the consumer
npm install
```

Other projects pick it up with `cd packages/pr-models && git pull` then repeat step 2.
