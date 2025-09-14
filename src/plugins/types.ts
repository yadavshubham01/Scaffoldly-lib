export interface BackendTemplatePlugin {
  name: string;
  language: 'nodejs' | 'python' | 'rust' | 'go';
  description: string;
  generate(projectName: string, targetDir: string): Promise<void>;
}
