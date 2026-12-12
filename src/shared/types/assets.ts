export type AssetStatus = 'draft' | 'review' | 'approved' | 'archived';

export type Asset = {
  id: string;
  name: string;
  project: string;
  status: AssetStatus;
  created_at: string;
  width: number;
  height: number;
  url: string;
};

export type GetAssetsResponse = {
  items: Asset[];
  next_cursor: string | null;
  total: number;
};
