import { Meal, Order, fetchMeals, MealDraft, MealPreview, MealMap } from "./meals.js"
import { User, TropPauvreErreur } from "./user.js"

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

const draft: MealDraft = { name: "Wrap", price: 9 }
const preview: MealPreview = { id: 1, name: "Burger", price: 10 }
const mealMap: MealMap = { "1": { id: 1, name: "Burger", calories: 720, price: 10 } }

console.log("✅ MealDraft :", draft)
console.log("✅ MealPreview :", preview)
console.log("✅ MealMap :", mealMap)

const user = new User(1, "Bob", 30)
console.log('user créé avec succés : ', user)

try {
    user.orderMeal({id: 1, name: "Burger", calories: 720, price: 10})

    console.log("Commande passée avec succès : ", user.orders)
    console.log("Solde restant : ", user.wallet)
    }catch (error) {
        console.error("ERROR :", error)
}


try {
    user.orderMeal({id: 2, name: "Pizza", calories: 850, price: 215})
}catch (error) {
    if (error instanceof TropPauvreErreur) {
        console.error("Fonds insuffisants pour la commande : ", error.message)
        console.error(`Solde actuel : ${error.solde}€, Montant de la commande : ${error.montantCommande}€`)
    }
}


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
