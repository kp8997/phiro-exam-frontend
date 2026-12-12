export type Frame = {
  index: number;
  angle: number;
  url: string;
  width: number;
  height: number;
};

export type GetFramesResponse = {
  product_id: string;
  frames: Frame[];
};

export type CreateJobResponse = {
  job_id: string;
};

export type Position = {
  x: number;
  y: number;
};
