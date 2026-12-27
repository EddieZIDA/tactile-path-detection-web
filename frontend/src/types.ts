export type AnalysisResult = {
  filename: string; width: number; height: number
  images: { original: string; preprocessed: string; mask: string; overlay: string }
  features: Record<string, number>
  regions: Array<{ x: number; y: number; width: number; height: number; area_pixels: number; centroid: number[] }>
  continuity: { band_occupancy: number[]; low_occupancy_bands: number[]; interpretation: string }
  method_notes: string[]
}
