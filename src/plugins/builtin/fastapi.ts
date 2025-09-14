
import fs from "fs";
import path from "path";
import type { BackendTemplatePlugin } from "../types.js";

const FastAPIPlugin: BackendTemplatePlugin = {
  name: "fastapi",
  language:"python",
  description: "Python FastAPI backend with uvicorn.",
  async generate(projectName, targetDir) {
    const projectPath = path.join(targetDir, projectName);
    fs.mkdirSync(projectPath, { recursive: true });

    fs.writeFileSync(
      path.join(projectPath, "main.py"),
      `from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "World"}`
    );

    fs.writeFileSync(
      path.join(projectPath, "requirements.txt"),
      `fastapi\nuvicorn`
    );
  },
};

export default FastAPIPlugin;
