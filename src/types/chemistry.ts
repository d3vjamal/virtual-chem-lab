export interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  color: string;
  category: 'metal' | 'nonmetal' | 'metalloid';
}

export interface Compound {
  formula: string;
  name: string;
  description: string;
  color: string;
  state: 'solid' | 'liquid' | 'gas';
  properties: string[];
}

export interface Reaction {
  reactants: [string, string];
  product: Compound;
  type: 'synthesis' | 'decomposition' | 'single-replacement' | 'double-replacement';
}