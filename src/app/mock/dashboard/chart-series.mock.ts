/** Chuỗi thời gian 1 dataset: t = giờ kể từ epoch, v = giá trị. */
export interface TimeSeries {
  t: number[];
  v: number[];
}

/** Chuỗi thời gian nhiều dataset dùng chung trục t. */
export interface TimeSeries2 {
  t: number[];
  v: number[][];
}

export const HOUR_MS = 3_600_000;
