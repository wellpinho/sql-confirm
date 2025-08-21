# SQL Confirm 🛡️

[![NPM Version](https://img.shields.io/npm/v/sql-confirm?color=blue)](https://www.npmjs.com/package/sql-confirm)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Build](https://img.shields.io/github/actions/workflow/status/YOUR_GITHUB/sql-confirm/ci.yml?branch=main)](https://github.com/YOUR_GITHUB/sql-confirm)

> A lightweight SQL safety layer that prevents accidental `DELETE` or `UPDATE` queries without a `WHERE` clause, unless explicitly marked with `CONFIRM`.

---

## ✨ Why SQL Confirm?

Accidentally running a `DELETE` or `UPDATE` query without a `WHERE` clause can wipe or modify **entire tables** in production.

`SQL Confirm` works as a **safety belt** for your SQL queries:

- Blocks dangerous queries.
- Allows execution only when the developer explicitly acknowledges with `CONFIRM`.

---

## 🚀 Installation

fork this repository
clone the repository
cd sql-confirm
npm i
npm run start

You will see in the console
![output](assets/output.png)

---

Created by: Wellington Pinho - [Linkedin](https://www.linkedin.com/in/wellpinho/)
