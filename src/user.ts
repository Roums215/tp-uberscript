import { Meal, Order} from "./meals.js"


export class TropPauvreErreur extends Error {
    public readonly solde: number
    public readonly montantCommande: number


    constructor(message: string,solde: number, montantCommande: number) {
        super(message)
        this.name = "TropPauvreErreur"
        this.solde = solde
        this.montantCommande = montantCommande
    }
}

export class User {
    id: number
    name: string
    wallet: number
    orders: Order[]


    constructor(id: number, name: string, wallet: number) {
        this.id = id
        this.name = name
        this.wallet = wallet
        
        this.orders = this.loadOrders()
        console.log("Orders chargées : ", this.orders)
    }


    orderMeal(meal: Meal): void {
        if (this.wallet < meal.price) {

            throw new TropPauvreErreur(`Fonds insuffisants ${this.wallet}€ < ${meal.price}€`, this.wallet, meal.price)

        }

        this.wallet -= meal.price

        const order: Order = {
            id: Date.now(),
            meals: [meal],
            total: meal.price
        }
        this.orders.push(order)


        this.saveOrders()
        console.log("sauvegarde commande localStorage")
    }

    deleteOrder(orderId: number): void {
        this.orders = this.orders.filter(order => order.id !== orderId)

        this.saveOrders()
        console.log("commande supprimer")
    }


    getTotalSpent(): number {
        
        return this.orders.reduce((sum, order) => sum + order.total, 0)
    }
    

    private saveOrders(): void {
        localStorage.setItem(`orders_user_${this.id}`, JSON.stringify(this.orders))

    }

        private loadOrders(): Order[] {
            const data = localStorage.getItem(`orders_user_${this.id}`)
            return data ? (JSON.parse(data) as Order[]) : []
        }
}
