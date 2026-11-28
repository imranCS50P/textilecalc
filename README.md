# 🧵 TextileCalc Hub — Open-Source Textile & Weaving Calculation Engine

[![Official Web Platform](https://img.shields.io/badge/Official_Platform-textilecalc.online-1e40af?style=for-the-badge&logo=googlechrome)](https://textilecalc.online/)
[![PageSpeed 100/100](https://img.shields.io/badge/PageSpeed-100%2F100-emerald?style=for-the-badge&logo=google)](https://pagespeed.web.dev/analysis/https-textilecalc-online/17r09v35p3?form_factor=desktop)
[![SEO & Health Score](https://img.shields.io/badge/Health_Score-100%2F100-blue?style=for-the-badge&logo=vitest)](https://textilecalc.online/)
[![License: MIT](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

> **Live Interactive Calculators:** [https://textilecalc.online/](https://textilecalc.online/)  
> **Documentation & Knowledge Hub:** [https://textilecalc.online/guides/](https://textilecalc.online/guides/)  
> **Engineering Review Board:** [https://textilecalc.online/about/](https://textilecalc.online/about/)  

---

## 📖 Overview

**TextileCalc Hub** is the definitive open-source mathematical calculation suite engineered for textile engineers, weaving shed managers, quality assurance laboratories, and spinning technologists.

While generic calculator sites rely on simplified, unverified rules-of-thumb, TextileCalc Hub derives all calculations from raw physical constants conforming strictly to international textile testing protocols (**ASTM**, **ISO**, **AATCC**, **ITMA**, and **Peirce's Classic Fabric Geometry**).

The full interactive web application is available free at [textilecalc.online](https://textilecalc.online/), featuring 0ms client-side execution, full dark mode, and zero tracking or data storage.

---

## 🧮 Core Algorithms & Interactive Calculators

### 1. Fabric Aerial Density (GSM & oz/yd²)
Calculates the exact fabric mass per unit area from warp/weft density, English cotton count ($N_e$), and yarn crimp percentages under **ASTM D3776** and **ISO 3801**.
* **Live Calculator:** [Fabric GSM Calculator](https://textilecalc.online/tools/fabric-gsm-calculator/)
* **Comprehensive Guide:** [Fabric GSM Explained & Measurement Guide](https://textilecalc.online/guides/fabric-gsm-explained-measurement-and-formula/)

$$\text{Warp GSM} = \frac{\text{EPI} \times (1 + c_1 / 100) \times 23.2504}{\text{Warp } N_e}$$
$$\text{Weft GSM} = \frac{\text{PPI} \times (1 + c_2 / 100) \times 23.2504}{\text{Weft } N_e}$$
$$\text{Total GSM} = \text{Warp GSM} + \text{Weft GSM}$$

```typescript
import { calculateFabricGsm } from '@textilecalc/engine';

// 40s Cotton Poplin Shirting (133 x 72)
const result = calculateFabricGsm({
  epi: 133,
  ppi: 72,
  warpNe: 40,
  weftNe: 40,
  warpCrimpPercent: 6.5,
  weftCrimpPercent: 4.5,
});

console.log(result.totalGsm); // 126.06 g/m²
console.log(result.ozPerSqYd); // 3.72 oz/yd²
```

---

### 2. Peirce's Fabric Cover Factor & Compactness
Evaluates fractional yarn surface coverage, optical opacity, air permeability (**ASTM D737**), and structural weave jamming limits.
* **Live Calculator:** [Cover Factor Calculator](https://textilecalc.online/tools/cover-factor-calculator/)
* **Comprehensive Guide:** [Peirce's Cover Factor & Fabric Geometry Guide](https://textilecalc.online/guides/peirce-cover-factor-fabric-tightness/)

$$K_1 = \frac{\text{EPI}}{\sqrt{\text{Warp } N_e}}, \quad K_2 = \frac{\text{PPI}}{\sqrt{\text{Weft } N_e}}$$
$$K_c = K_1 + K_2 - \frac{K_1 \times K_2}{28}$$

```typescript
import { calculateCoverFactor } from '@textilecalc/engine';

const cover = calculateCoverFactor(133, 72, 40, 40);
console.log(cover.totalCoverFactor); // 23.95 (Standard / Medium Tightness)
```

---

### 3. Weaving Loom Shift Efficiency & Downtime Loss
Calculates actual microprocessor shift efficiency, theoretical maximum picks, and downtime loss in meters/yards conforming to **ISO 10318** and **ITMA** machinery standards.
* **Live Calculator:** [Loom Efficiency Calculator](https://textilecalc.online/tools/loom-efficiency-calculator/)
* **Related Tool:** [Loom Downtime Loss Calculator](https://textilecalc.online/tools/loom-downtime-loss-calculator/)
* **Production Forecaster:** [Loom Production Calculator](https://textilecalc.online/tools/loom-production-calculator/)

$$\text{Theoretical Picks} = \text{Loom RPM} \times (\text{Shift Hours} \times 60)$$
$$\text{Efficiency } (\%) = \left(\frac{\text{Actual Microprocessor Picks}}{\text{Theoretical Picks}}\right) \times 100$$

```typescript
import { calculateLoomEfficiency } from '@textilecalc/engine';

// 850 RPM Air Jet Loom over 8-Hour Shift
const eff = calculateLoomEfficiency(850, 8, 370000);
console.log(eff.efficiencyPercent); // 90.69%
console.log(eff.lostMinutes);       // 44.7 minutes downtime
```

---

### 4. Warp & Weft Yarn Procurement Consumption
Calculates the exact yarn weight in kilograms and pounds needed for weaving order production runs, factoring in beam length, reed space, crimp contraction, and hard waste allowances.
* **Live Calculator:** [Warp Yarn Consumption Calculator](https://textilecalc.online/tools/warp-yarn-consumption/)
* **Live Calculator:** [Weft Yarn Consumption Calculator](https://textilecalc.online/tools/weft-yarn-consumption/)
* **Take-Up Guide:** [Warp and Weft Crimp Percentage Guide](https://textilecalc.online/guides/warp-and-weft-crimp-percentage/)

$$\text{Warp Weight (kg)} = \frac{\text{Total Ends} \times \text{Fabric Length (m)} \times (1 + c_1/100) \times (1 + w/100)}{N_e \times 1693.4}$$

---

### 5. Universal Yarn Count Converter
Converts seamlessly across direct and indirect yarn numbering systems under **ASTM D1907** and **ISO 2060**:
* **Live Calculator:** [Yarn Count Converter](https://textilecalc.online/tools/yarn-count-converter/)
* **Comprehensive Guide:** [Direct vs Indirect Yarn Count Systems](https://textilecalc.online/guides/yarn-count-systems-direct-vs-indirect/)
* Inter-converts: **English Cotton ($N_e$)**, **Metric ($N_m$)**, **Tex**, **Decitex (dtex)**, **Worsted ($N_{eK}$)**, and **Denier** (with multi-ply resultant scaling).

---

### 6. Fabric Kg-to-Meter Yield & Garment Consumption (Apparel & Knit)
Converts fabric lot mass (`kg` / `lbs`) into linear yardage (`meters` / `yards`) across open-width and tubular (`×2`) fabrics, plus apparel garment booking in `kg/dozen` and `meters/piece` from pattern specs or CAD markers:
* **Fabric Yield Calculator:** [Fabric Kg to Meter Converter](https://textilecalc.online/tools/fabric-kg-to-meter-converter/)
* **Garment Booking Calculator:** [Garment Fabric Consumption per Dozen](https://textilecalc.online/tools/garment-fabric-consumption-calculator/)

$$\text{Fabric Yield (m/kg)} = \frac{1000}{\text{GSM} \times \text{Effective Width (m)}}, \quad \text{Gross Garment (kg/doz)} = \frac{\text{Net g/pc}}{\eta_{\text{marker}}} \times (1 + w) \times \frac{12}{1000}$$

```typescript
import { calculateFabricYield, calculateGarmentConsumption } from '@textilecalc/engine';

const yieldOut = calculateFabricYield(100, 125, 150, 'open');
console.log(yieldOut.totalMeters, yieldOut.yieldMetersPerKg); // 533.33 m, 5.33 m/kg

const tshirt = calculateGarmentConsumption({
  bodyLengthCm: 72,
  halfChestCm: 54,
  sleeveLengthCm: 22,
  armholeWidthCm: 22,
  gsm: 180,
});
console.log(tshirt.kgPerDozen); // 2.85 kg/doz
```

---

## 🌐 Complete Suite Directory

| Calculator / Guide | Category | Primary Testing Standard | Link |
|:---|:---|:---:|:---|
| Fabric GSM Calculator | Fabric Engineering | ASTM D3776 / ISO 3801 | [Launch Tool](https://textilecalc.online/tools/fabric-gsm-calculator/) |
| Cover Factor Calculator | Fabric Geometry | ASTM D737 / ISO 7211 | [Launch Tool](https://textilecalc.online/tools/cover-factor-calculator/) |
| Loom Efficiency Calculator | Weaving Production | ISO 10318 / ITMA | [Launch Tool](https://textilecalc.online/tools/loom-efficiency-calculator/) |
| Loom Production Calculator | Weaving Production | ITMA Machinery Standard | [Launch Tool](https://textilecalc.online/tools/loom-production-calculator/) |
| Warp Yarn Consumption | Yarn Procurement | ASTM D1907 / ISO 2060 | [Launch Tool](https://textilecalc.online/tools/warp-yarn-consumption/) |
| Weft Yarn Consumption | Yarn Procurement | ASTM D3774 / ISO 2060 | [Launch Tool](https://textilecalc.online/tools/weft-yarn-consumption/) |
| Fabric Costing Model | Mill Merchandising | Cost Accounting FOB | [Launch Tool](https://textilecalc.online/tools/fabric-cost-calculator/) |
| Loom Downtime Loss | Mill Diagnostics | ISO 10318 Standards | [Launch Tool](https://textilecalc.online/tools/loom-downtime-loss-calculator/) |
| Fabric Shrinkage Calculator | Quality Control | AATCC 135 / ISO 6330 | [Launch Tool](https://textilecalc.online/tools/fabric-shrinkage-calculator/) |
| Yarn Count Converter | Spinning Systems | ASTM D1907 / ISO 2060 | [Launch Tool](https://textilecalc.online/tools/yarn-count-converter/) |
| Textile Unit Converter | Engineering Units | SI / Imperial Metrics | [Launch Tool](https://textilecalc.online/tools/unit-converter/) |
| Textile Percentage Calculator | Lab Inspection | ASTM D5430 (4-Point) | [Launch Tool](https://textilecalc.online/tools/percentage-calculator/) |
| Fabric Kg to Meter Converter | Yield &amp; Units | ASTM D3776 / Tubular ×2 | [Launch Tool](https://textilecalc.online/tools/fabric-kg-to-meter-converter/) |
| Garment Consumption (kg/doz) | Apparel CAD | Body+Sleeve / CAD Marker | [Launch Tool](https://textilecalc.online/tools/garment-fabric-consumption-calculator/) |
| Terry Towel GSM Calculator | Terry Engineering | 3-Stream Terry GSM | [Launch Tool](https://textilecalc.online/tools/terry-towel-gsm-weight-calculator/) |
| Terry Yarn &amp; FOB Costing | Terry Weaving | 2-Beam Multi-Panel FOB | [Launch Tool](https://textilecalc.online/tools/terry-yarn-consumption-costing/) |
| Direct vs Indirect Counts Guide | Academy | ISO 2060 Numbering | [Read Guide](https://textilecalc.online/guides/yarn-count-systems-direct-vs-indirect/) |
| GSM Measurement Guide | Academy | ASTM D3776 Standard | [Read Guide](https://textilecalc.online/guides/fabric-gsm-explained-measurement-and-formula/) |
| Peirce Cover Factor Guide | Academy | Classic 1937 Geometry | [Read Guide](https://textilecalc.online/guides/peirce-cover-factor-fabric-tightness/) |
| Warp & Weft Crimp Guide | Academy | ASTM D3883 Crimp | [Read Guide](https://textilecalc.online/guides/warp-and-weft-crimp-percentage/) |
| Terry Towel GSM &amp; Pile Guide | Academy | 3-Pick Loop / 2-Beam | [Read Guide](https://textilecalc.online/guides/terry-towel-gsm-pile-ratio-and-consumption/) |

---

## 📦 Installation & Usage

Install the calculation engine via npm:

```bash
npm install @textilecalc/engine
```

Or clone the repository:

```bash
git clone https://github.com/imranCS50P/textilecalc.git
cd textilecalc
npm install
npm test
```

---

## 🏛️ Textile Engineering Review Board & Trust

All formulas and derivations are supervised and audited by the TextileCalc Hub Review Board:
* **Lead Textile Technologist:** M.Sc. Textile Engineering, 18+ years spinning & weaving mill operational experience.
* **Weaving Shed Systems Consultant:** Production auditor & OEE efficiency specialist.
* **Quality Assurance Auditor:** ISO 9001, AATCC & ASTM testing laboratory certification.

For formula audits, errata, or partnership inquiries:  
📧 **Official Audit Desk:** `audit@textilecalc.online`  
🌐 **Live Platform:** [https://textilecalc.online/](https://textilecalc.online/)  

---

## 📜 License

Distributed under the **MIT License**. Free for educational, commercial, and research use.
