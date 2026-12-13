



function saveCart(){
    const text = JSON.stringify(cartContainer)
    localStorage.setItem('ratCart', text)
}

function loadCart(){
    const savedCart = localStorage.getItem('ratCart')

    if (savedCart !== null){
        cartContainer = JSON.parse(savedCart)
    }
}

function delCart(index){
    cartContainer = cartContainer.filter(item => item.id !== index);
    saveCart()
    cartPaint()
    render()
}

function IncreaseQuantity(id){
    const item = cartContainer.find(item => item.id === id)

    if (item){
        if (item.quantity < item.amount){
            item.quantity += 1
            saveCart()
            cartPaint()
            render()
        }
    }
}

function DecreaseQuantity(id){
    const item = cartContainer.find(item => item.id === id)

    if (item){
        if (item.quantity > 1){
            item.quantity -= 1
            saveCart()
            cartPaint()
            render()
        }
    }
}





function cartPaint(){

    let sum = 0
    let discount = 10
    let total = 0


    cartList = ''

for (let i = 0; i < cartContainer.length; i++) {
    const item = cartContainer[i]
    cartList += `
    <div class="cartCard">
        <img src="${item.img}" width="10%">
        <h1>${item.name}</h1>
        <h3>${item.title}</h3>
        <h3>Цена: ${item.price}$</h3>


        <div class="quantityControls">
            <button onclick="decreaseQuantity(${item.id})">-</button>
            <span>${item.quantity} шт.</span>
            <button onclick="increaseQuantity(${item.id})">+</button>
        </div>


        <h3>За позицию: ${item.price * item.quantity}$</h3>
        <h3>Остаток: ${item.amount - item.quantity}</h3>
        <button onclick="delCart(${item.id})">x</button>
    </div>
    `
    sum += item.price * item.quantity
}

    total = sum - (sum / 100 * discount)
    window.cart = `
        <main id="main">
            <div class="cartContainer">
                ${cartList}
            </div>
            <div class="calculator">
                <h1>Всего = ${sum}$</h1>
                <h1>Скидка = ${discount}%</h1>
                <h1>Итого = ${total}$</h1>
            </div>
        </main>
    `
    mainContent = cart
}


loadCart()
cartPaint()