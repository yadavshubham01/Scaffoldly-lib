# Scaffoldly

**Scaffoldly** is a CLI tool to quickly generate backend project structures for multiple languages and frameworks. It automates the creation of boilerplate code, folders, and configuration files, so you can focus on writing your application logic instead of setting up the project from scratch.

---

## Features

* Generate backend project structures for multiple languages:

  * **Node.js** (Express, NestJS)
  * **Python** (FastAPI, Django, Flask)
  * **Go** (Gin, standard Go structure)
  * **rust** (Actix)
* Supports different databases:

  * PostgreSQL
  * MongoDB
  * MySQL
* Customizable project name and folder structure
* Interactive CLI prompts for easy setup
* Quickly start new projects without repetitive boilerplate setup

---

## Installation

```bash
npm install -g scaffoldly
```

> Make sure you have Node.js installed before using Scaffoldly.

---

## Usage

You can use **Scaffoldly** either with CLI flags or interactively.

### Interactive Mode

Run the CLI without options, and it will guide you through selecting language, framework, database, and project name:

```bash
scaffoldly
```

Example interactive prompts:

1. Select backend language: `Node.js` / `Python` / `Go`
2. Select framework: `Express` / `NestJS` / `FastAPI` / `Django` …
3. Select database: `Postgres` / `Mongo` / `MySQL`
4. Enter project folder name: `my-backend-app`

### CLI Mode

You can also pass all options directly:

```bash
scaffoldly --language nodejs --framework express --database postgres --project my-backend-app
```

---

## Example Project Structure

**Node.js + Express + PostgreSQL**

```
my-backend-app/
├─ src/
│  ├─ controllers/
│  ├─ models/
│  ├─ routes/
│  └─ services/
├─ package.json
├─ tsconfig.json
└─ README.md
```

**Python + FastAPI + MongoDB**

```
my-backend-app/
├─ app/
│  ├─ api/
│  ├─ models/
│  └─ services/
├─ requirements.txt
├─ main.py
└─ README.md
```

---

## Contributing

Contributions are welcome! If you want to add new languages, frameworks, or features:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/new-language`
3. Commit your changes: `git commit -m "Add new language scaffolding"`
4. Push to the branch: `git push origin feature/new-language`
5. Open a Pull Request

---

## License

MIT License © 2025