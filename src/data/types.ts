export type SweetCategory =
  | 'Brigadeiros'
  | 'Bolos'
  | 'Cupcakes'
  | 'Tortas'
  | 'Cookies'
  | 'Doces Fitness'
  | 'Bebidas'

export type SweetTag =
  | 'brigadeiro'
  | 'chocolate'
  | 'morango'
  | 'doce de leite'
  | 'baunilha'
  | 'coco'
  | 'café'
  | 'frutas'
  | 'castanhas'
  | 'sem glúten'
  | 'sem lactose'
  | 'vegano'
  | 'fitness'
  | 'proteico'
  | 'low carb'
  | 'caramelo'
  | 'nutella'
  | 'limão'
  | 'red velvet'

export type Sweet = {
  id: string
  name: string
  priceCents: number
  category: SweetCategory
  description: string
  rating: 1 | 2 | 3 | 4 | 5
  prepTimeMin: number
  tags: SweetTag[]
  featured: boolean
  imageUrl: string
  ingredients: string[]
}
