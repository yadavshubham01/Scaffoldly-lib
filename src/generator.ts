import process from "process";
import type { CLIOptions } from "./types.js";
import path from 'path';
import fs from "fs-extra";
import ejs from 'ejs';
import { execSync } from 'child_process';

export async function generateProject(options:CLIOptions) {
    if(!options.project) throw new Error('Project name is required');

    const projectPath = path.join(process.cwd(),options.project);
    await fs.ensureDir(projectPath);

    const templateFolder = path.join(__dirname,'..', 'templates', options.framework === 'nestjs' ? 'nestjs' :`${options.language}-${options.framework}`);

    if(!fs.existsSync(templateFolder)){
        console.error('Template not found for selected language/framework');
        process.exit(1);
    }

    await copyTemplate(templateFolder,projectPath,options);

    console.log(`Project ${options.project} created succesfully!`);

    try{
        console.log('📦 Installing dependencies...');
        execSync('npm install',{cwd: projectPath,stdio: 'inherit'});
        console.log('✅ Dependencies installed!')
    }catch(err){
        console.error('❌ Failed to install dependencies. Please run "npm install" manually.')
    }

    console.log(`🎉 Setup complete! Next steps:
  cd ${options.project}
  npm start
  `);
}

async function copyTemplate(srcFolder:string, destFolder:string,options: CLIOptions) {
    const files = await fs.readdir(srcFolder);

    for(const file of files){
        const srcPath = path.join(srcFolder,file);
        const destPath = path.join(destFolder,file.replace('.ejs',''));

        const stats = await fs.stat(srcPath);
        if(stats.isDirectory()){
             await fs.ensureDir(destPath);
             await copyTemplate(srcPath,destPath,options);
        }else{
            const content = await fs.readFile(srcPath, 'utf-8');
            const rendered = ejs.render(content,options);
            await fs.writeFile(destPath,rendered);
        }
    }
}