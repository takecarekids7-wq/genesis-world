export type BiomeType = 
  | 'ocean' 
  | 'river' 
  | 'lake' 
  | 'forest' 
  | 'plains' 
  | 'mountain' 
  | 'desert' 
  | 'fertile';

export interface ResourceNode {
  type: 'food' | 'wood' | 'stone' | 'iron' | 'magic';
  amount: number;
  maxAmount: number;
}

export interface Tile {
  x: number;
  y: number;
  biome: BiomeType;
  elevation: number; // 0 to 1
  temperature: number; // -20 to 40 °C
  moisture: number; // 0 to 1
  fertility: number; // 0 to 1
  resources: ResourceNode[];
  communityId?: string;
  shelterLevel: number;
}

export interface Personality {
  intelligence: number; // 0 to 1
  curiosity: number; // 0 to 1
  ambition: number; // 0 to 1
  courage: number; // 0 to 1
  sociability: number; // 0 to 1
  aggressiveness: number; // 0 to 1
  creativity: number; // 0 to 1
}

export interface Biology {
  health: number; // 0 to 100
  energy: number; // 0 to 100
  hunger: number; // 0 to 100 (100 = full, 0 = starving)
  thirst: number; // 0 to 100 (100 = hydrated, 0 = dehydrated)
  sleep: number; // 0 to 100 (100 = rested, 0 = exhausted)
}

export interface InventoryItem {
  itemId: string;
  name: string;
  category: 'food' | 'material' | 'tool' | 'weapon' | 'magic';
  amount: number;
  quality: number; // 1 to 10
}

export interface Memory {
  id: string;
  type: 'encounter' | 'resource' | 'combat' | 'discovery' | 'community' | 'milestone';
  description: string;
  day: number;
  year: number;
  importance: number; // 1 to 10
  location?: { x: number; y: number };
  targetAgentId?: string;
}

export interface Relationship {
  agentId: string;
  agentName: string;
  trust: number; // -100 to 100
  friendship: number; // 0 to 100
  rivalry: number; // 0 to 100
  romance: number; // 0 to 100
  relationType: 'stranger' | 'acquaintance' | 'friend' | 'rival' | 'spouse' | 'family' | 'enemy';
}

export interface SocialStatus {
  economic: number; // 0 to 100
  political: number; // 0 to 100
  cultural: number; // 0 to 100
  intellectual: number; // 0 to 100
  military: number; // 0 to 100
  spiritual: number; // 0 to 100
  reputation: number; // -100 to 100
}

export interface Profession {
  id: string;
  title: string;
  category: 'farming' | 'gathering' | 'crafting' | 'building' | 'combat' | 'scholar' | 'merchant' | 'magic' | 'leader';
  level: number; // 1 to 10
  experience: number;
  recognizedSinceYear: number;
}

export interface Tradition {
  id: string;
  name: string;
  description: string;
  origin: string;
  founderName: string;
  utility: string;
  popularity: number; // 0 to 100 % of community following it
  foundedYear: number;
  foundedDay: number;
}

export interface Institution {
  id: string;
  name: string;
  type: 'council' | 'guild' | 'temple' | 'defense' | 'monarchy' | 'academy';
  leaderId?: string;
  rules: string[];
  establishedYear: number;
}

export interface Need {
  id: string;
  type: 'survival' | 'economy' | 'memory' | 'communication' | 'organization' | 'transmission' | 'exploration' | 'magic';
  description: string;
  urgency: number; // 0 to 100
}

export interface Innovation {
  id: string;
  name: string;
  description: string;
  category: string;
  inventorId: string;
  inventorName: string;
  successRate: number;
  adoptedBy: string[]; // agent IDs or community IDs
  year: number;
  day: number;
}

export interface SymbolItem {
  id: string;
  type: 'quantitative' | 'descriptive' | 'linguistic';
  meaning: string;
  shape: string;
  creatorId: string;
  year: number;
}

export interface Agent {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: number; // in years (decimal or int)
  birthDay: number;
  birthYear: number;
  origin: string;
  x: number;
  y: number;
  targetX?: number;
  targetY?: number;
  biology: Biology;
  personality: Personality;
  skills: {
    foraging: number; // 0 to 100
    woodcutting: number; // 0 to 100
    mining: number; // 0 to 100
    building: number; // 0 to 100
    combat: number; // 0 to 100
    crafting: number; // 0 to 100
    magic: number; // 0 to 100
    leadership: number; // 0 to 100
  };
  profession?: Profession;
  socialStatus: SocialStatus;
  countingLevel: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  needs: Need[];
  innovations: Innovation[];
  symbols: SymbolItem[];
  inventory: InventoryItem[];
  knowledge: string[]; // IDs of discovered knowledge/inventions
  memories: Memory[];
  relationships: Map<string, Relationship>;
  goals: {
    current: string;
    priority: number;
  };
  communityId?: string;
  isAlive: boolean;
  historySummary: string[];
}

export interface CommunityStorage {
  communityId: string;
  resources: {
    food: number;
    water: number;
    wood: number;
    stone: number;
    ore: number;
  };
  capacity: number;
  reserveTarget: number;
  accessPolicy: 'open' | 'members' | 'restricted';
}

export interface Community {
  id: string;
  name: string;
  leaderId?: string;
  members: string[]; // agent IDs
  territory: { x: number; y: number }[];
  treasury: InventoryItem[];
  storage: CommunityStorage;
  traditions: Tradition[];
  institutions: Institution[];
  innovations: Innovation[];
  symbols: SymbolItem[];
  foundedYear: number;
  foundedDay: number;
  allies: string[]; // community IDs
  rivals: string[]; // community IDs
  rules: string[];
  civilizationLevel: number;
}

export interface KnowledgeItem {
  id: string;
  name: string;
  description: string;
  category: 'survival' | 'crafting' | 'structure' | 'social' | 'magic';
  prerequisites: string[]; // other knowledge IDs
  inventorId: string;
  inventorName: string;
  year: number;
  day: number;
  diffusionCount: number;
}

export interface HistoryEvent {
  id: string;
  year: number;
  day: number;
  hour: number;
  type: 'birth' | 'death' | 'discovery' | 'community' | 'conflict' | 'migration' | 'milestone';
  title: string;
  description: string;
  location?: { x: number; y: number };
  agentIds?: string[];
  communityId?: string;
}

export type SimSpeed = 0 | 1 | 5 | 20 | 100 | 1000;

export interface SimulationStats {
  year: number;
  day: number;
  hour: number;
  population: number;
  birthsTotal: number;
  deathsTotal: number;
  communitiesCount: number;
  discoveriesCount: number;
  conflictsCount: number;
  foodAvailable: number;
  woodAvailable: number;
  stoneAvailable: number;
  demographics: {
    age0_5: number;
    age6_15: number;
    age16_30: number;
    age31_50: number;
    age50Plus: number;
  };
}
