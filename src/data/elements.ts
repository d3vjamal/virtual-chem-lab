import { Element, Compound, Reaction } from '../types/chemistry';

export const elements: Element[] = [
  {
    symbol: 'H',
    name: 'Hydrogen',
    atomicNumber: 1,
    color: '#FF6B6B',
    category: 'nonmetal'
  },
  {
    symbol: 'He',
    name: 'Helium',
    atomicNumber: 2,
    color: '#4ECDC4',
    category: 'nonmetal'
  },
  {
    symbol: 'Li',
    name: 'Lithium',
    atomicNumber: 3,
    color: '#45B7D1',
    category: 'metal'
  },
  {
    symbol: 'C',
    name: 'Carbon',
    atomicNumber: 6,
    color: '#2D3748',
    category: 'nonmetal'
  },
  {
    symbol: 'N',
    name: 'Nitrogen',
    atomicNumber: 7,
    color: '#9F7AEA',
    category: 'nonmetal'
  },
  {
    symbol: 'O',
    name: 'Oxygen',
    atomicNumber: 8,
    color: '#F56565',
    category: 'nonmetal'
  },
  {
    symbol: 'F',
    name: 'Fluorine',
    atomicNumber: 9,
    color: '#48BB78',
    category: 'nonmetal'
  },
  {
    symbol: 'Na',
    name: 'Sodium',
    atomicNumber: 11,
    color: '#ED8936',
    category: 'metal'
  },
  {
    symbol: 'Mg',
    name: 'Magnesium',
    atomicNumber: 12,
    color: '#38B2AC',
    category: 'metal'
  },
  {
    symbol: 'Al',
    name: 'Aluminum',
    atomicNumber: 13,
    color: '#A0AEC0',
    category: 'metal'
  },
  {
    symbol: 'Si',
    name: 'Silicon',
    atomicNumber: 14,
    color: '#805AD5',
    category: 'metalloid'
  },
  {
    symbol: 'P',
    name: 'Phosphorus',
    atomicNumber: 15,
    color: '#D69E2E',
    category: 'nonmetal'
  },
  {
    symbol: 'S',
    name: 'Sulfur',
    atomicNumber: 16,
    color: '#ECC94B',
    category: 'nonmetal'
  },
  {
    symbol: 'Cl',
    name: 'Chlorine',
    atomicNumber: 17,
    color: '#48BB78',
    category: 'nonmetal'
  },
  {
    symbol: 'K',
    name: 'Potassium',
    atomicNumber: 19,
    color: '#9F7AEA',
    category: 'metal'
  },
  {
    symbol: 'Ca',
    name: 'Calcium',
    atomicNumber: 20,
    color: '#4FD1C7',
    category: 'metal'
  }
];

export const compounds: { [key: string]: Compound } = {
  'H-O': {
    formula: 'H₂O',
    name: 'Water',
    description: 'The most essential compound for life',
    color: '#3182CE',
    state: 'liquid',
    properties: ['Polar', 'Universal solvent', 'Hydrogen bonding']
  },
  'Na-Cl': {
    formula: 'NaCl',
    name: 'Sodium Chloride',
    description: 'Common table salt',
    color: '#E2E8F0',
    state: 'solid',
    properties: ['Ionic', 'High melting point', 'Soluble in water']
  },
  'C-O': {
    formula: 'CO₂',
    name: 'Carbon Dioxide',
    description: 'A colorless gas essential for photosynthesis',
    color: '#718096',
    state: 'gas',
    properties: ['Linear molecule', 'Greenhouse gas', 'Acidic in water']
  },
  'Ca-O': {
    formula: 'CaO',
    name: 'Calcium Oxide',
    description: 'Quicklime, used in construction',
    color: '#F7FAFC',
    state: 'solid',
    properties: ['Basic oxide', 'High melting point', 'Reacts with water']
  },
  'Mg-O': {
    formula: 'MgO',
    name: 'Magnesium Oxide',
    description: 'A white solid with high melting point',
    color: '#EDF2F7',
    state: 'solid',
    properties: ['Ionic', 'Refractory material', 'Basic oxide']
  },
  'Al-O': {
    formula: 'Al₂O₃',
    name: 'Aluminum Oxide',
    description: 'Sapphire and ruby in crystalline form',
    color: '#E2E8F0',
    state: 'solid',
    properties: ['Very hard', 'High melting point', 'Amphoteric']
  },
  'Li-F': {
    formula: 'LiF',
    name: 'Lithium Fluoride',
    description: 'Used in specialized glasses and ceramics',
    color: '#EBF8FF',
    state: 'solid',
    properties: ['Ionic', 'High lattice energy', 'Low solubility']
  },
  'K-Cl': {
    formula: 'KCl',
    name: 'Potassium Chloride',
    description: 'Used as fertilizer and salt substitute',
    color: '#F7FAFC',
    state: 'solid',
    properties: ['Ionic', 'Soluble in water', 'Used in medicine']
  }
};

export const reactions: Reaction[] = [
  {
    reactants: ['H', 'O'],
    product: compounds['H-O'],
    type: 'synthesis'
  },
  {
    reactants: ['Na', 'Cl'],
    product: compounds['Na-Cl'],
    type: 'synthesis'
  },
  {
    reactants: ['C', 'O'],
    product: compounds['C-O'],
    type: 'synthesis'
  },
  {
    reactants: ['Ca', 'O'],
    product: compounds['Ca-O'],
    type: 'synthesis'
  },
  {
    reactants: ['Mg', 'O'],
    product: compounds['Mg-O'],
    type: 'synthesis'
  },
  {
    reactants: ['Al', 'O'],
    product: compounds['Al-O'],
    type: 'synthesis'
  },
  {
    reactants: ['Li', 'F'],
    product: compounds['Li-F'],
    type: 'synthesis'
  },
  {
    reactants: ['K', 'Cl'],
    product: compounds['K-Cl'],
    type: 'synthesis'
  }
];