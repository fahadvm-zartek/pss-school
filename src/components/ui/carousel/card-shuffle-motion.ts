export interface CardPose {
  x: number;
  y: number;
  rotate: number;
  rotateY: number;
  scale: number;
  z: number;
}

export interface PhotoCardHandle {
  leave: (direction: number, velocity: number) => Promise<void>;
  settle: (depth: number, behind?: boolean) => Promise<void>;
  focus: () => void;
  hasFocus: () => boolean;
}

export const getCardPose = (depth: number): CardPose => ({
  x: 0,
  y: Math.min(depth, 3) * 5,
  rotate: depth === 0 ? 0 : depth % 2 ? 4 : -4,
  rotateY: 0,
  scale: 1 - Math.min(depth, 3) * 0.015,
  z: -Math.min(depth, 3) * 10,
});

export const shouldShuffleCard = (offset: number, velocity: number, width: number): boolean =>
  Math.abs(offset) >= Math.max(42, width * 0.17)
  || (Math.abs(offset) > 12 && Math.abs(velocity) > 500);
