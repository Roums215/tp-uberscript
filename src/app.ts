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

console.log("MealDraft :", draft)
console.log("MealPreview :", preview)
console.log("MealMap :", mealMap)

const user = new User(1, "Bob", 30)
console.log('user créé avec succés : ', user)

try {
    user.orderMeal({id: 1, name: "Burger", calories: 720, price: 10})
    console.log("Commande passée avec succès : ", user.orders)
    console.log("Solde restant : ", user.wallet)
} catch (error) {
    console.error("ERROR :", error)
}

try {
    user.orderMeal({id: 2, name: "Pizza", calories: 850, price: 215})
} catch (error) {
    if (error instanceof TropPauvreErreur) {
        console.error("Fonds insuffisants pour la commande : ", error.message)
        console.error(`Solde actuel : ${error.solde}€, Montant de la commande : ${error.montantCommande}€`)
    }
}

let allMeals: Meal[] = []

function displayMeals(meals: Meal[]): void {
    const list = document.getElementById("mealList") as HTMLUListElement
    list.innerHTML = ""

    meals.forEach((meal: Meal) => {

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
            try {
                user.orderMeal(meal)
                console.log("Commande : ", meal.name)
                displayWallet()
                displayOrders()
                displayTotalSpent() 
                
            } catch (error) {
                if (error instanceof TropPauvreErreur) {
                    alert(`${error.message}\nSolde : ${error.solde}€ | Prix : ${error.montantCommande}€`)
                }
            }
        })

        li.appendChild(btn)
        list.appendChild(li)
    })
}

function displayWallet(): void {
    let el = document.getElementById("wallet")
    if (!el) {
        el = document.createElement("div")
        el.id = "wallet"
        el.className = "alert alert-info text-center mt-3"
        document.querySelector(".container")?.prepend(el)
    }
    el.textContent = `Solde de ${user.name} : ${user.wallet}€`
}


function displayOrders(): void {
    let container = document.getElementById("orderHistory")
    
    if (!container) {
        const section = document.createElement("div")
        section.className = "mt-4"
        section.innerHTML = `
            <h5> Historique des commandesd </h5>
            <ul id="orderHistory" class="list-group"></ul>
        `
        document.querySelector(".container")?.appendChild(section)
        container = document.getElementById("orderHistory")
    }

    if (!container) return
    container.innerHTML = ""

    if (user.orders.length === 0) {
        container.innerHTML = `<li class="list-group-item text-muted">Aucune commande</li>`
        return
    }

    user.orders.forEach(order => {
        const li = document.createElement("li")
        li.className = "list-group-item d-flex justify-content-between align-items-center"

        const mealNames = order.meals.map(m => m.name).join(", ")
        li.innerHTML = `
            <span><strong>#${order.id}</strong> — ${mealNames}</span>
            <span class="badge bg-secondary">${order.total}€</span>
        `
    const deleteBtn = document.createElement("button")

    deleteBtn.className = "btn btn-sm btn-danger ms-2"
    deleteBtn.textContent = "X Supprimer"

    deleteBtn.addEventListener("click", () => {
        user.deleteOrder(order.id)
        displayOrders()
        displayWallet()
        displayTotalSpent()
    })
    li.appendChild(deleteBtn)
    container!.appendChild(li)
    })
}


//
function displayTotalSpent(): void {
    let el = document.getElementById("totalSpent")
    if (!el) {
        el = document.createElement("div")
        el.id = "totalSpent"
        el.className = "alert alert-warning text-center mt-2"
        document.querySelector(".container")?.prepend(el)
    }
    el.textContent = `💸 Total dépensé par ${user.name} : ${user.getTotalSpent()}€`
}


async function init(): Promise<void> {

    console.log("Chargement des repas en cours..............")

    allMeals = await fetchMeals()


    console.log("Repas chargés : ", allMeals)
    displayMeals(allMeals)

    displayWallet()
    displayOrders()
    displayTotalSpent()
}

init()