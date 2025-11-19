export interface Company {
  id: number;
  name: string;
  industry: string;
  location: string;
  employees: number;
  revenue: string;
  founded: number;
  description: string;
  website: string;
}

export type SortByType = 'name' | 'employees' | 'founded';
export type SortOrderType = 'asc' | 'desc';
