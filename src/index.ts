/**
 * @textilecalc/engine — Verified Textile Engineering Algorithms
 * Official Documentation & Interactive Calculators: https://textilecalc.online/
 * Conforming to ASTM D3776, ASTM D3775, ASTM D1907, ISO 3801, and ISO 10318.
 */

export interface GsmParams {
  epi: number;
  ppi: number;
  warpNe: number;
  weftNe: number;
  warpCrimpPercent?: number;
  weftCrimpPercent?: number;
  sizingPercent?: number;
}

export interface GsmResult {
  warpGsm: number;
  weftGsm: number;
  totalGsm: number;
  ozPerSqYd: number;
  warpRatioPercent: number;
  weftRatioPercent: number;
}

/**
 * Calculate woven fabric GSM and oz/yd² from construction specifications.
 * ASTM D3776 / ISO 3801 standard derivation.
 * Interactive Tool: https://textilecalc.online/tools/fabric-gsm-calculator/
 */
export function calculateFabricGsm(params: GsmParams): GsmResult {
  const { epi, ppi, warpNe, weftNe } = params;
  if (epi <= 0 || ppi <= 0 || warpNe <= 0 || weftNe <= 0) {
    throw new Error('EPI, PPI, Warp Ne, and Weft Ne must be positive numbers greater than zero.');
  }

  const c1 = (params.warpCrimpPercent ?? 5) / 100;
  const c2 = (params.weftCrimpPercent ?? 5) / 100;
  const sizing = 1 + (params.sizingPercent ?? 0) / 100;
  const CONSTANT = 23.2504; // 39.3701 * 0.590541

  const warpGsm = ((epi * (1 + c1) * CONSTANT) / warpNe);
  const weftGsm = ((ppi * (1 + c2) * CONSTANT) / weftNe);
  const totalGsm = (warpGsm + weftGsm) * sizing;
  const ozPerSqYd = totalGsm / 33.906;

  const totalRaw = warpGsm + weftGsm;
  const warpRatio = Math.round((warpGsm / totalRaw) * 100);
  const weftRatio = 100 - warpRatio;

  return {
    warpGsm: Number(warpGsm.toFixed(2)),
    weftGsm: Number(weftGsm.toFixed(2)),
    totalGsm: Number(totalGsm.toFixed(2)),
    ozPerSqYd: Number(ozPerSqYd.toFixed(2)),
    warpRatioPercent: warpRatio,
    weftRatioPercent: weftRatio,
  };
}

export interface CoverFactorResult {
  warpCoverFactor: number;
  weftCoverFactor: number;
  totalCoverFactor: number;
  fabricTightness: string;
  fractionalSurfaceCoverPercent: number;
}

/**
 * Calculate Peirce's Fabric Cover Factor and compactness.
 * Interactive Tool: https://textilecalc.online/tools/cover-factor-calculator/
 */
export function calculateCoverFactor(epi: number, ppi: number, warpNe: number, weftNe: number): CoverFactorResult {
  if (epi <= 0 || ppi <= 0 || warpNe <= 0 || weftNe <= 0) {
    throw new Error('All parameters must be positive numbers.');
  }

  const k1 = epi / Math.sqrt(warpNe);
  const k2 = ppi / Math.sqrt(weftNe);
  const kc = k1 + k2 - (k1 * k2) / 28;

  let tightness = 'Standard / Medium';
  if (kc < 16) tightness = 'Open / Sheer';
  else if (kc <= 22) tightness = 'Standard / Medium';
  else if (kc <= 27) tightness = 'Tight / Dense';
  else tightness = 'Very High Density (Jamming Limit)';

  return {
    warpCoverFactor: Number(k1.toFixed(2)),
    weftCoverFactor: Number(k2.toFixed(2)),
    totalCoverFactor: Number(kc.toFixed(2)),
    fabricTightness: tightness,
    fractionalSurfaceCoverPercent: Number(((kc / 28) * 100).toFixed(1)),
  };
}

export interface LoomEfficiencyResult {
  theoreticalPicks: number;
  actualPicks: number;
  efficiencyPercent: number;
  lostPicks: number;
  lostMinutes: number;
}

/**
 * Calculate weaving loom shift efficiency and downtime loss.
 * ISO 10318 / ITMA standard.
 * Interactive Tool: https://textilecalc.online/tools/loom-efficiency-calculator/
 */
export function calculateLoomEfficiency(rpm: number, shiftHours: number, actualPicks: number): LoomEfficiencyResult {
  if (rpm <= 0 || shiftHours <= 0 || actualPicks < 0) {
    throw new Error('Parameters must be positive.');
  }

  const shiftMinutes = shiftHours * 60;
  const theoreticalPicks = rpm * shiftMinutes;
  const efficiencyPercent = (actualPicks / theoreticalPicks) * 100;
  const lostPicks = Math.max(0, theoreticalPicks - actualPicks);
  const lostMinutes = lostPicks / rpm;

  return {
    theoreticalPicks,
    actualPicks,
    efficiencyPercent: Number(efficiencyPercent.toFixed(2)),
    lostPicks,
    lostMinutes: Number(lostMinutes.toFixed(1)),
  };
}
