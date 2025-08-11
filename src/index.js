import *as cartService from "./services/cart.js"
import createItem from "./services/item.js"

const myCart = []
const myWhishlist = []

console.log('Welcome to the your Shopee Cart!')

// Criando dois itens
const item1 = await createItem('hitwheels ferrari', 20.99, 1) // Await está pedindo para esperar criar o item para ir pro próximo, pois se n ele tentaria a linha 7,8 e a 10 juntas e daria erro
const item2 = await createItem('hotwheels lamborghini', 39.99, 3) // Await está pedindo para esperar criar o item para ir pro próximo, pois se n ele tentaria a linha 7,8 e a 10 juntas e daria erro

// ADICIONEI 2 ITENS AO CARRINHO
await cartService.addItem(myCart, item1) // Await está pedindo para esperar adicionar o item para depois continuar, e não rodar as linha 11, 12, 13 juntas
await cartService.addItem(myCart, item2) // Await está pedindo para esperar adicionar o item para depois continuar, e não rodar as linha 11, 12, 13 juntas

await cartService.removeItem(myCart, item2)
await cartService.removeItem(myCart, item2)
await cartService.removeItem(myCart, item2)

await cartService.removeItem(myCart, 1)

await cartService.displayCart(myCart) // Mostra o que está no carrinho

// DELETEI 2 ITENS DO CARRINHO
// await cartService.deleteItem(myCart, item2.name)
// await cartService.deleteItem(myCart, item1.name)

await cartService.calculateTotal(myCart)