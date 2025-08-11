// CASOS DE USO DOS ITENS

// -> criar item com o subtotal certo
async function createItem(name, price, quantity){
    return {
        name,
        price,
        quantity,
        subtotal: () => price * quantity, // Aqui está uma função para calcular o preço vezes a quantidade
    }
}

export default createItem