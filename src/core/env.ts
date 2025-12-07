// src/core/env.ts
// Lightweight environment loader and validator.
// Keeps external deps optional so this file can be used before installing packages.

// Try to load .env if dotenv is available (non-fatal if missing)
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  require('dotenv').config();
} catch (_) {
  // ignore - dotenv is optional at this stage
}

type NodeEnv = 'development' | 'production' | 'test' | 'local';

export interface Env {
  NODE_ENV: NodeEnv;
  PORT: number;
  LOG_LEVEL: string;
  CONFIG_ENV: string;
}

function readRaw(name: string, fallback?: string): string | undefined {
  const v = process.env[name];
  if (v === undefined || v === '') return fallback;
  return v;
}

function parsePort(raw?: string | undefined, fallback = 3000): number {
  if (!raw) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n)) {
    throw new Error(`Invalid PORT value: "${raw}"`);
  }
  return n;
}

function validateNodeEnv(value: string): NodeEnv {
  const normalized = (value || 'development').toLowerCase();
  if (normalized === 'production' || normalized === 'development' || normalized === 'test' || normalized === 'local') {
    return normalized as NodeEnv;
  }
  throw new Error(`Invalid NODE_ENV: "${value}"`);
}

function loadEnv(): Env {
  const rawNodeEnv = readRaw('NODE_ENV', 'development')!;
  const NODE_ENV = validateNodeEnv(rawNodeEnv);

  const PORT = parsePort(readRaw('PORT'), NODE_ENV === 'production' ? 8080 : 3000);

  const LOG_LEVEL = readRaw('LOG_LEVEL', NODE_ENV === 'production' ? 'info' : 'debug')!;

  const CONFIG_ENV = readRaw('CONFIG_ENV', 'default')!;

  return {
    NODE_ENV,
    PORT,
    LOG_LEVEL,
    CONFIG_ENV,
  };
}

export const env: Env = loadEnv();

export const isProd = env.NODE_ENV === 'production';
export const isTest = env.NODE_ENV === 'test';

export default env;
