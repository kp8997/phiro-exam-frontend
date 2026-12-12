import type { BadgeTone } from '../components/Badge';
import type { AssetStatus } from '../types/assets';

export const ASSET_STATUSES: Record<
  AssetStatus,
  { text: string; tone: BadgeTone }
> = {
  approved: { text: 'Approved', tone: 'success' },
  review: { text: 'In review', tone: 'accent' },
  draft: { text: 'Draft', tone: 'neutral' },
  archived: { text: 'Archived', tone: 'muted' },
};
