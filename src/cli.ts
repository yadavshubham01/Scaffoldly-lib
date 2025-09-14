#!/usr/bin/env node


import { Command } from 'commander';
import inquirer from 'inquirer';
import process from 'process';
import { generateProject } from './generator.js';
import type { CLIOptions } from './types.js';
import { loadPlugins } from './plugins/loader.js';


const program = new Command();

program
    .name('backend-scaffolder')
    .description('CLI to generate backend projects in multiple languages')
    .version('1.0.0')

program
     .option('-l ,--language<type>', 'Backend Language (Backend language (nodejs, python, go,rust)')
     .option('-f , --framework<type>' ,'Framework (express,nestjs,fastapi,django,flask,gin,actix)')
     .option('-d, --database<type>','database(postgres,mongo,mysql)')
     .option('-p, --project <name>', 'Project folder name');

program.parse(process.argv);

const options = program.opts<CLIOptions>();

async function run() {
    const plugin = loadPlugins();
    
    const answer = await inquirer.prompt([
       {
        type:'list',
        name:'language',
        message:'Select backend language:',
        choices:['nodejs','python','rust','go'],
        when: () => !options.language,
       },
       {
        type:'list',
        name:'framework',
        message:'Select Framework libary :',
        choices: (answer: any) => {
            if(answer.language === 'nodejs')return ['express','nestjs'];
            if(answer.language === 'python')return ['fastapi','django'];
            if(answer.language === 'rust')return ['actix'];
            if(answer.language === 'go')return ['gin'];
        },
        when: ()=> !options.framework,
       },
       {
        type:'input',
        name: 'project',
        message:'Project folder name:',
        when: ()=> !options.project,
       },
       {
        type:'list',
        name:'database',
        message:'Select database',
        choices: ['postgres','mongo','mysql'],
        when: () => !options.database,
       },
    ]);

    const finalOptions:CLIOptions = {...options,...answer};
    await generateProject(finalOptions);
}

run();