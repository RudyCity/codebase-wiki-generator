/**
 * @rudycity/codebase-wiki-generator TypeScript Definitions
 */

export interface WikiOptions {
  cwd?: string;
  silent?: boolean;
  env?: Record<string, string>;
}

export interface ScaffoldOptions extends WikiOptions {
  target?: string;
  force?: boolean;
}

export interface SyncOptions extends WikiOptions {
  config?: string;
  wikiDir?: string;
  files?: string[];
}

export interface ApiCatalogOptions extends WikiOptions {
  config?: string;
  updateWiki?: boolean;
  output?: string;
}

export interface DbErdOptions extends WikiOptions {
  config?: string;
  updateWiki?: boolean;
}

export interface ValidationOptions extends WikiOptions {
  wikiDir?: string;
}

export interface SkillsCatalogOptions extends WikiOptions {
  skillsDir?: string;
  wikiFile?: string;
  updateWiki?: boolean;
  check?: boolean;
  json?: string;
  output?: string;
}

export interface ModuleGraphOptions extends WikiOptions {
  root?: string;
  maxDepth?: number;
  wikiFile?: string;
  updateWiki?: boolean;
  json?: string;
  output?: string;
}

export interface CoverageOptions extends WikiOptions {
  wikiDir?: string;
  skillsDir?: string;
  maxAgeDays?: number;
  strict?: boolean;
  json?: string;
}

export interface RMemoryOptions extends WikiOptions {
  config?: string;
  wikiDir?: string;
  output?: string;
}

export function scaffoldWiki(options?: ScaffoldOptions): string;
export function syncWiki(options?: SyncOptions): string;
export function extractApiCatalog(options?: ApiCatalogOptions): string;
export function extractDbErd(options?: DbErdOptions): string;
export function validateLinks(options?: ValidationOptions): string;
export function validateFreshness(options?: ValidationOptions): string;
export function extractSkillsCatalog(options?: SkillsCatalogOptions): string;
export function extractModuleGraph(options?: ModuleGraphOptions): string;
export function validateCoverage(options?: CoverageOptions): string;
export function syncRMemory(options?: RMemoryOptions): string;
