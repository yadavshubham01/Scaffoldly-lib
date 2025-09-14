import fs from 'fs';
import path from 'path';
import type { BackendTemplatePlugin } from './types.js';


export function loadPlugins(): BackendTemplatePlugin[] {
    const builtinsDir= path.join(__dirname, "builtin");
    const externalDir = path.join(process.cwd(), ".backend-templates");

    const plugins: BackendTemplatePlugin[] = [];

    fs.readdirSync(builtinsDir).forEach(file => {
        const plugin:BackendTemplatePlugin = require(path.join(builtinsDir,file)).default;
        plugins.push(plugin);
    })

    if (fs.existsSync(externalDir)) {
    fs.readdirSync(externalDir).forEach(file => {
      const plugin: BackendTemplatePlugin = require(path.join(externalDir, file)).default;
      plugins.push(plugin);
    });
  }

  return plugins;
}