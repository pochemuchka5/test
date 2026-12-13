let card = ''

window.cartContainer = []


function addCart(arg){
    const product = data[arg]
    const item = cartContainer.find(item => item.id === product.id)

    if (item){
        item.quantity += 1
    }else{
        cartContainer.push({
            ...product,
            quantity:1
        })
    }
    saveCart()
    cartPaint()
}
function cardsPaint(){
    card = ''

    for (let i = 0; i < data.length; i++){
        card +=
        `
        <div class="card">
            <img src="${data[i].img}" width = "100%">
            <h1>${data[i].name}</h1>
            <h3>${data[i].title}</h3>
            <h3>${data[i].price}$</h3>
            <button onclick = "cartadd(${i})">Купить</button>
            <h3>Остаток - ${data[i].amount}</h3>
        </div>
        `
    }
}

cardsPaint()
window.container =
`
    <div class="container">
        ${card} 
    </div>
`