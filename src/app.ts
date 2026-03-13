import { Meal, Order } from "./meals.js"

const testMeal: Meal = {id: 1, name: "Pizza", calories: 800, price: 10}
const testOrder: Order = {id: 1, meals: [testMeal], total: 10}

console.log("Meal : ", testMeal)
console.log("Order : ", testOrder)