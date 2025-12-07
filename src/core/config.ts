// src/core/config.ts
import env from './env';

export interface AppConfig {
  appName: string;
  version: string;
  env: typeof env.NODE_ENV;
  port: number;
  logLevel: string;
  configEnv: string;
}

const DEFAULT_CONFIG: AppConfig = {
  appName: 'swagger-ai-agent',
  version: '0.1.0',
  env: env.NODE_ENV,
  port: env.PORT,
  logLevel: env.LOG_LEVEL,
  configEnv: env.CONFIG_ENV,
};

/**
 * Merge runtime overrides into the base config. Kept simple and predictable so
 * consumers can call `getConfig()` or `mergeConfig()` in tests.
 */
export function mergeConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return Object.freeze({ ...DEFAULT_CONFIG, ...overrides });
}

export const config: AppConfig = mergeConfig();

export default config;
