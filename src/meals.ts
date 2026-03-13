export type Meal = {
  id: number
  name: string
  calories: number
  price: number
}

export type Order = {
  id: number
  meals: Meal[]
  total: number
}

export type MealDraft = Partial<Meal>

export type MealPreview = Omit<Meal, 'calories'>

export type MealMap = Record<string, Meal>



export async function fetchMeals(): Promise<Meal[]> {
  try {
    const response = await fetch("https://keligmartin.github.io/api/meals.json")

    if (!response.ok) {
      throw new Error('ERROR HTTP : ${response.status}')
    }


    const data: Meal[] = await response.json()
    return data

  } catch (error) {

    console.error("ERROR lors du chargement des repas")
    return []
  }
}