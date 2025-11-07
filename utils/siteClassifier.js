// utils/siteClassifier.js - Site classification helpers

import { getSettings } from './storage.js';

export async function isDistractingSite(domain) {
  const settings = await getSettings();
  const distractingSites = settings.distractingSites || [];

  return distractingSites.some(site => {
    const siteLower = site.toLowerCase();
    const domainLower = domain.toLowerCase();
    return domainLower.includes(siteLower) || siteLower.includes(domainLower);
  });
}

export async function isProductiveSite(domain) {
  const settings = await getSettings();
  const productiveSites = settings.productiveSites || [];

  return productiveSites.some(site => {
    const siteLower = site.toLowerCase();
    const domainLower = domain.toLowerCase();
    return domainLower.includes(siteLower) || siteLower.includes(domainLower);
  });
}

export async function classifySite(domain) {
  if (await isProductiveSite(domain)) {
    return 'productive';
  }
  if (await isDistractingSite(domain)) {
    return 'distracting';
  }
  return 'neutral';
}

export function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace(/^www\./, '');
  } catch (error) {
    return null;
  }
}
