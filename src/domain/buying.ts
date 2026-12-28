export interface EquipmentModel {
  name: string
  price: number
  url: string
  capability: string
  verdict: string
}

export interface BuyingGuide {
  advice: string
  compatibility: string
  priceNote?: string
  models: EquipmentModel[]
}
