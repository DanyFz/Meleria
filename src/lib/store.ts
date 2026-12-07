import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { del, get, put } from '@vercel/blob';
import { BUSINESS_CONFIG, type BusinessConfig } from '@/config/businessInfo';
import { optimizeImageToWebpBuffer } from '@/lib/security';

export const STORAGE_ROOT = path.join(process.cwd(), 'storage');
export const PROJECTS_UPLOAD_DIR = path.join(STORAGE_ROOT, 'uploads', 'projects');

const SETTINGS_FILE = path.join(STORAGE_ROOT, 'settings.json');
const PROJECTS_FILE = path.join(STORAGE_ROOT, 'projects.json');

const BLOB_SETTINGS_KEY = 'data/settings.json';
const BLOB_PROJECTS_KEY = 'data/projects.json';

function getBlobToken(): string {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (process.env.BLOB_READ_WRITE_TOKEN || metaEnv?.BLOB_READ_WRITE_TOKEN || '').trim();
}

export function isVercelBlobConfigured(): boolean {
  return Boolean(getBlobToken());
}

export function isRunningOnVercel(): boolean {
  return Boolean(process.env.VERCEL);
}

export type ThemePreset =
  | 'corporate-slate'
  | 'warm-architect'
  | 'mediterranean-navy'
  | 'industrial-amber';

export interface SiteSettings extends BusinessConfig {
  design: {
    themePreset: ThemePreset;
    roundedStyle: 'sharp' | 'modern' | 'soft';
  };
}

export interface PortfolioProject {
  id: string;
  title: string;
  categorySlug: string;
  categoryLabel: string;
  city: string;
  duration: string;
  description: string;
  servicesIncluded: string[];
  imageAfterUrl: string;
  imageBeforeUrl?: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
}

const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-demo-1',
    title: 'Reforma Integral de Vivienda y Cocina Abierta',
    categorySlug: 'reformas-construccion',
    categoryLabel: 'Reformas y Construcción',
    city: 'Eixample, Barcelona',
    duration: '6 semanas',
    description:
      'Redistribución completa de tabiquería, renovación integral de instalaciones eléctricas y fontanería, suelo laminado AC5 e iluminación LED empotrada.',
    servicesIncluded: ['Albañilería', 'Fontanería', 'Electricidad', 'Carpintería', 'Pintura'],
    imageBeforeUrl: '/demo/before-reforma.svg',
    imageAfterUrl: '/demo/after-reforma.svg',
    featured: true,
    published: true,
    createdAt: '2026-10-15T10:00:00.000Z',
  },
  {
    id: 'proj-demo-2',
    title: 'Renovación de Cuadro Eléctrico y Alumbrado Comunitario',
    categorySlug: 'electricidad',
    categoryLabel: 'Electricidad',
    city: "L'Hospitalet de Llobregat",
    duration: '3 días',
    description:
      'Adecuación a normativa REBT de centralización de contadores y sustitución de luminarias de escalera por sensores LED de bajo consumo para comunidad de propietarios.',
    servicesIncluded: ['Cuadros eléctricos', 'Sensores LED', 'Boletín eléctrico'],
    imageBeforeUrl: '/demo/before-electricidad.svg',
    imageAfterUrl: '/demo/after-electricidad.svg',
    featured: true,
    published: true,
    createdAt: '2026-10-28T14:30:00.000Z',
  },
  {
    id: 'proj-demo-3',
    title: 'Reforma Completa de Baño y Sustitución de Bajantes',
    categorySlug: 'fontaneria',
    categoryLabel: 'Fontanería',
    city: 'Badalona',
    duration: '8 días',
    description:
      'Cambio de bañera por plato de ducha de resina antideslizante, renovación de tuberías multicapa, grifería termostática empotrada y alicatado porcelánico.',
    servicesIncluded: ['Fontanería sanitaria', 'Impermeabilización', 'Alicatado'],
    imageAfterUrl: '/demo/after-fontaneria.svg',
    featured: true,
    published: true,
    createdAt: '2026-11-05T09:15:00.000Z',
  },
  {
    id: 'proj-demo-4',
    title: 'Adecuación y Climatización de Local Comercial',
    categorySlug: 'climatizacion',
    categoryLabel: 'Climatización',
    city: 'Gràcia, Barcelona',
    duration: '2 semanas',
    description:
      'Instalación de sistema Inverter por conductos de alta eficiencia energética, alisado de paredes con eliminación de gotelé y pintura plástica lavable.',
    servicesIncluded: ['Climatización conductos', 'Alisado paredes', 'Pintura profesional'],
    imageAfterUrl: '/demo/after-local.svg',
    featured: false,
    published: true,
    createdAt: '2026-11-12T11:20:00.000Z',
  },
];

async function atomicWriteLocalJson(filePath: string, data: unknown): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempFile = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tempFile, filePath);
}

async function readBlobJson<T>(blobKey: string, token: string): Promise<T | null> {
  try {
    const result = await get(blobKey, {
      access: 'public',
      useCache: false,
      token,
    });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function writeBlobJson(blobKey: string, data: unknown, token: string): Promise<void> {
  await put(blobKey, JSON.stringify(data, null, 2), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
    token,
  });
}

async function readJsonOrDefault<T>(
  localPath: string,
  blobKey: string,
  fallback: T
): Promise<T> {
  const token = getBlobToken();

  if (token) {
    const fromBlob = await readBlobJson<T>(blobKey, token);
    if (fromBlob !== null) return fromBlob;

    // Sembrar desde archivo local empaquetado o desde fallback inicial
    let seedData = fallback;
    try {
      const localRaw = await fs.readFile(localPath, 'utf-8');
      seedData = JSON.parse(localRaw) as T;
    } catch {
      seedData = fallback;
    }

    await writeBlobJson(blobKey, seedData, token).catch(() => {});
    return seedData;
  }

  try {
    const content = await fs.readFile(localPath, 'utf-8');
    return JSON.parse(content) as T;
  } catch {
    if (!isRunningOnVercel()) {
      await atomicWriteLocalJson(localPath, fallback).catch(() => {});
    }
    return fallback;
  }
}

async function writeJsonStore(localPath: string, blobKey: string, data: unknown): Promise<void> {
  const token = getBlobToken();
  if (token) {
    await writeBlobJson(blobKey, data, token);
    return;
  }
  if (isRunningOnVercel()) {
    throw new Error(
      'Conecta un almacén Vercel Blob (BLOB_READ_WRITE_TOKEN) en Vercel Storage para guardar cambios desde /admin.'
    );
  }
  await atomicWriteLocalJson(localPath, data);
}

/**
 * Optimiza cualquier fotografía de obra a WebP seguro y la guarda en Vercel Blob (producción)
 * o en storage/uploads/projects (desarrollo local).
 */
export async function saveProjectImage(file: File): Promise<string> {
  const { buffer } = await optimizeImageToWebpBuffer({
    file,
    maxBytes: 8 * 1024 * 1024,
    maxWidth: 1600,
  });

  const fileName = `${crypto.randomUUID()}.webp`;
  const token = getBlobToken();

  if (token) {
    const uploaded = await put(`projects/${fileName}`, buffer, {
      access: 'public',
      addRandomSuffix: false,
      contentType: 'image/webp',
      token,
    });
    return uploaded.url;
  }

  if (isRunningOnVercel()) {
    throw new Error(
      'Conecta un almacén Vercel Blob (BLOB_READ_WRITE_TOKEN) en Vercel Storage para subir fotografías.'
    );
  }

  await fs.mkdir(PROJECTS_UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(PROJECTS_UPLOAD_DIR, fileName), buffer);
  return `/media/projects/${fileName}`;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const defaultSettings: SiteSettings = {
    ...BUSINESS_CONFIG,
    design: {
      themePreset: 'corporate-slate',
      roundedStyle: 'modern',
    },
  };
  const stored = await readJsonOrDefault<Partial<SiteSettings>>(
    SETTINGS_FILE,
    BLOB_SETTINGS_KEY,
    defaultSettings
  );
  return {
    branding: { ...defaultSettings.branding, ...(stored.branding || {}) },
    contact: {
      ...defaultSettings.contact,
      ...(stored.contact || {}),
      operatingHours: {
        ...defaultSettings.contact.operatingHours,
        ...(stored.contact?.operatingHours || {}),
      },
    },
    trustAndLegal: { ...defaultSettings.trustAndLegal, ...(stored.trustAndLegal || {}) },
    socialLinks: { ...defaultSettings.socialLinks, ...(stored.socialLinks || {}) },
    whatsappTemplates: {
      ...defaultSettings.whatsappTemplates,
      ...(stored.whatsappTemplates || {}),
    },
    design: { ...defaultSettings.design, ...(stored.design || {}) },
  };
}

export async function updateSiteSettings(partial: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await getSiteSettings();
  const next: SiteSettings = {
    branding: { ...current.branding, ...(partial.branding || {}) },
    contact: {
      ...current.contact,
      ...(partial.contact || {}),
      operatingHours: {
        ...current.contact.operatingHours,
        ...(partial.contact?.operatingHours || {}),
      },
    },
    trustAndLegal: { ...current.trustAndLegal, ...(partial.trustAndLegal || {}) },
    socialLinks: { ...current.socialLinks, ...(partial.socialLinks || {}) },
    whatsappTemplates: {
      ...current.whatsappTemplates,
      ...(partial.whatsappTemplates || {}),
    },
    design: { ...current.design, ...(partial.design || {}) },
  };
  await writeJsonStore(SETTINGS_FILE, BLOB_SETTINGS_KEY, next);
  return next;
}

export async function getProjects(onlyPublished = true): Promise<PortfolioProject[]> {
  const projects = await readJsonOrDefault<PortfolioProject[]>(
    PROJECTS_FILE,
    BLOB_PROJECTS_KEY,
    DEFAULT_PROJECTS
  );
  const filtered = onlyPublished ? projects.filter((p) => p.published) : projects;
  return filtered.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function addProject(
  input: Omit<PortfolioProject, 'id' | 'createdAt'>
): Promise<PortfolioProject> {
  const projects = await getProjects(false);
  const created: PortfolioProject = {
    ...input,
    id: `proj-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
  };
  projects.unshift(created);
  await writeJsonStore(PROJECTS_FILE, BLOB_PROJECTS_KEY, projects);
  return created;
}

export async function toggleProjectPublished(id: string): Promise<PortfolioProject | null> {
  const projects = await getProjects(false);
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  projects[idx].published = !projects[idx].published;
  await writeJsonStore(PROJECTS_FILE, BLOB_PROJECTS_KEY, projects);
  return projects[idx];
}

export async function deleteProject(id: string): Promise<boolean> {
  const projects = await getProjects(false);
  const target = projects.find((p) => p.id === id);
  if (!target) return false;

  const token = getBlobToken();
  for (const url of [target.imageAfterUrl, target.imageBeforeUrl]) {
    if (!url) continue;
    if (token && url.startsWith('https://')) {
      await del(url, { token }).catch(() => {});
    } else if (url.startsWith('/media/projects/') && !isRunningOnVercel()) {
      const filename = url.replace('/media/projects/', '');
      const filePath = path.join(PROJECTS_UPLOAD_DIR, filename);
      await fs.unlink(filePath).catch(() => {});
    }
  }

  const remaining = projects.filter((p) => p.id !== id);
  await writeJsonStore(PROJECTS_FILE, BLOB_PROJECTS_KEY, remaining);
  return true;
}
