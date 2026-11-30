import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { BUSINESS_CONFIG, type BusinessConfig } from '@/config/businessInfo';

export const STORAGE_ROOT = path.join(process.cwd(), 'storage');
export const PROJECTS_UPLOAD_DIR = path.join(STORAGE_ROOT, 'uploads', 'projects');
export const LEADS_UPLOAD_DIR = path.join(STORAGE_ROOT, 'uploads', 'leads');

const SETTINGS_FILE = path.join(STORAGE_ROOT, 'settings.json');
const PROJECTS_FILE = path.join(STORAGE_ROOT, 'projects.json');
const LEADS_FILE = path.join(STORAGE_ROOT, 'leads.json');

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

export interface LeadAttachment {
  originalName: string;
  savedFileName: string;
  mimeType: string;
  sizeBytes: number;
}

export type LeadStatus = 'nuevo' | 'contactado' | 'presupuestado' | 'cerrado';

export interface BudgetLead {
  id: string;
  referenceCode: string;
  createdAt: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  clientType: 'particular' | 'comunidad' | 'empresa';
  locationCity: string;
  serviceCategory: string;
  isUrgent: boolean;
  projectDescription: string;
  attachments: LeadAttachment[];
  status: LeadStatus;
  adminNotes?: string;
  consentTimestamp: string;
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

async function atomicWriteJson(filePath: string, data: unknown): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempFile = `${filePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tempFile, filePath);
}

async function readJsonOrDefault<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(content) as T;
  } catch {
    await atomicWriteJson(filePath, fallback);
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const defaultSettings: SiteSettings = {
    ...BUSINESS_CONFIG,
    design: {
      themePreset: 'corporate-slate',
      roundedStyle: 'modern',
    },
  };
  const stored = await readJsonOrDefault<Partial<SiteSettings>>(SETTINGS_FILE, defaultSettings);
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
  await atomicWriteJson(SETTINGS_FILE, next);
  return next;
}

export async function getProjects(onlyPublished = true): Promise<PortfolioProject[]> {
  const projects = await readJsonOrDefault<PortfolioProject[]>(PROJECTS_FILE, DEFAULT_PROJECTS);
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
  await atomicWriteJson(PROJECTS_FILE, projects);
  return created;
}

export async function toggleProjectPublished(id: string): Promise<PortfolioProject | null> {
  const projects = await getProjects(false);
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  projects[idx].published = !projects[idx].published;
  await atomicWriteJson(PROJECTS_FILE, projects);
  return projects[idx];
}

export async function deleteProject(id: string): Promise<boolean> {
  const projects = await getProjects(false);
  const target = projects.find((p) => p.id === id);
  if (!target) return false;

  // Eliminar archivos físicos propios si estaban en /media/projects/
  for (const url of [target.imageAfterUrl, target.imageBeforeUrl]) {
    if (url && url.startsWith('/media/projects/')) {
      const filename = url.replace('/media/projects/', '');
      const filePath = path.join(PROJECTS_UPLOAD_DIR, filename);
      await fs.unlink(filePath).catch(() => {});
    }
  }

  const remaining = projects.filter((p) => p.id !== id);
  await atomicWriteJson(PROJECTS_FILE, remaining);
  return true;
}

export async function getLeads(): Promise<BudgetLead[]> {
  const leads = await readJsonOrDefault<BudgetLead[]>(LEADS_FILE, []);
  return leads.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function addLead(
  input: Omit<BudgetLead, 'id' | 'referenceCode' | 'createdAt' | 'status'>
): Promise<BudgetLead> {
  const leads = await getLeads();
  const shortCode = `MEL-${Date.now().toString(36).toUpperCase().slice(-5)}`;
  const created: BudgetLead = {
    ...input,
    id: crypto.randomUUID(),
    referenceCode: shortCode,
    createdAt: new Date().toISOString(),
    status: 'nuevo',
  };
  leads.unshift(created);
  await atomicWriteJson(LEADS_FILE, leads);
  return created;
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
  adminNotes?: string
): Promise<BudgetLead | null> {
  const leads = await getLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  leads[idx].status = status;
  if (typeof adminNotes === 'string') {
    leads[idx].adminNotes = adminNotes;
  }
  await atomicWriteJson(LEADS_FILE, leads);
  return leads[idx];
}
