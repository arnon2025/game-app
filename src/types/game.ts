export type CropType = 'carrot' | 'corn' | 'pumpkin';

export interface Crop {
  type: CropType;
  name: string;
  growthTime: number; // in milliseconds for easier calc
  sellPrice: number;
  cost: number;
  color: string;
  icon: string;
}

export type PlotStatus = 'empty' | 'planted' | 'ready'; // Simplification: no watering needed yet for MVP? Or adding watering? User said "Farm game", usually watering is key. Let's stick to simple planting->waiting->harvesting first or add water if simple. Let's add 'needs_water' later if we have time, stick to simple timeout for now to ensure we finish.
// Actually, let's make it interactive. 
export type PlotState = 'empty' | 'planted' | 'ready';

export interface PlotData {
  id: number;
  state: PlotState;
  cropType: CropType | null;
  plantedAt: number | null;
}

export type Tool = 'scythe' | 'water_can' | CropType; // Water can might just double speed? Or keep it simple: Plant -> Wait -> Harvest. 
// Let's keep it very simple for the first pass:
// Select Seed -> Click Plot -> Planted.
// Wait X seconds -> Ready.
// Select Scythe -> Click Plot -> Harvest (Get Money).

export interface GameState {
  money: number;
  plots: PlotData[];
  selectedTool: Tool | null;
}
