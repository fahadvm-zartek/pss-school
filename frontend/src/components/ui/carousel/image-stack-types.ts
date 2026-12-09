export interface ImageStackItem {
  src: string;
  desktopSrc?: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  fit?: 'contain';
  positionClass?: string;
}
