import { fetchMeals, Meal, Order } from "./meals.js"

const testMeal: Meal = {id: 1, name: "Pizza", calories: 800, price: 10}
const testOrder: Order = {id: 1, meals: [testMeal], total: 10}

console.log("Meal : ", testMeal)
console.log("Order : ", testOrder)

async function testFetch() {
    console.log("Chargement des repas en cours..............")
    const meals = await fetchMeals()
    console.log("Repas chargés : ", meals)
}

testFetch()

let allMeals: Meal[] = []

function displayMeals(meals: Meal[]): void {
    const list = document.getElementById("mealList") as HTMLUListElement
    list.innerHTML = ""

    meals.forEach((meal : Meal) => {

        const li = document.createElement("li")
        li.className = "liste-group-item d-flex justify-content-between align-items-center"

        li.innerHTML = `
            <span>
                <strong>${meal.name}</strong> - ${meal.price}€
                <small class="text-muted">(${meal.calories} cal)</small>
            </span>
            
        `
        const btn = document.createElement("button")

        btn.className = "btn btn-sm btn-primary"

        btn.textContent = "commander"

        btn.addEventListener("click", () => {
            console.log("Commande : ", meal.name)
        })

        li.appendChild(btn)
        list.appendChild(li)
    })
}

async function init(): Promise<void> {

    console.log("Chargement des repas en cours..............")

    allMeals = await fetchMeals()

    console.log("Repas chargés : ", allMeals)
    displayMeals(allMeals)
}
init()
