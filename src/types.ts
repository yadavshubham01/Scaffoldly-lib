export interface CLIOptions {
    language?:'nodejs' | 'nestjs' | 'java' | 'py'|'go';
    framework?: 'express' | 'nestjs' | 'fastapi' | 'spring' | 'django';

    database?: 'postgres' | 'mongo' | 'mysql';
    project : string;
}