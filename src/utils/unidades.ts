import { Material } from '../types';

export const UNIDADES: { value: Material['unidade']; label: string }[] = [
  { value: 'kg', label: 'Quilogramas (kg)' },
  { value: 'g', label: 'Gramas (g)' },
  { value: 'mg', label: 'Miligramas (mg)' },
  { value: 'ton', label: 'Toneladas (ton)' },
  { value: 'l', label: 'Litros (L)' },
  { value: 'ml', label: 'Mililitros (ml)' },
  { value: 'm', label: 'Metros (m)' },
  { value: 'cm', label: 'Centímetros (cm)' },
  { value: 'mm', label: 'Milímetros (mm)' },
  { value: 'm2', label: 'Metros Quadrados (m²)' },
  { value: 'cm2', label: 'Centímetros Quadrados (cm²)' },
  { value: 'm3', label: 'Metros Cúbicos (m³)' },
  { value: 'cm3', label: 'Centímetros Cúbicos (cm³)' },
  { value: 'un', label: 'Unidades (un)' },
  { value: 'par', label: 'Pares (par)' },
  { value: 'dz', label: 'Dúzias (dz)' },
  { value: 'cx', label: 'Caixas (cx)' },
  { value: 'pc', label: 'Peças (pc)' },
];