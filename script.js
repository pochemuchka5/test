// let x = Number(prompt('Введи число'));
// if (x < 18){
//     console.log('дрищ');
// }
// if (x > 18 || x == 18){
//     console.log('нифига большая шайба');
// }


// let number = 0
// while (number < 100){
//     number+=2
//     console.log(number)
// }

// for(let i=1; i < 100;i+=2){
//     console.log(i)
// }
// let x = Number(prompt('Введи число'));
// let mass = ['cat','sayo','limon','apple','english','keyboard']
// for(let i = 0;i<mass.length;i++){
//     if(mass[i].length < x){
//         console.log(mass[i])

//     }

// }
// let name = document.getElementById('name')
// let email = document.getElementById("email")
// let number = document.getElementById("number")
// let zopa = document.getElementById("zopa")


// function balda(){
//     zopa.innerHTML += `
//     <div class="card">
//         <h1>name - ${name.value}<\h1>
//         <h3>email - ${email.value}<\h3>
//         <h3>number - ${number.value}<\h3>
//     <\div>
//     ` 


// }
// let container = document.getElementById('container')
// let search = document.getElementById('search')



// let filtredData = []

// function filter(){
//     filtredData = []
    
//     for (let i = 0; i < data.length; i++){
//         if (data[i].name.includes(search.value)){
//             filtredData.push(data[i])
//         }
//     }

//     cardPaint()
// }

// function cardPaint(){
//     container.innerHTML = ``
//     for (let i = 0; i < filtredData.length; i++){
//         container.innerHTML += 
//         `
//         <div class="card">
//             <img src="${filtredData[i].img}" width='100%'>
//             <h1 class = "bordered-name">${filtredData[i].name}</h1>
//             <br>
//             <h3 class = "bordered-title">${filtredData[i].title}</h3>
//             <br>
//             <h3 class = "bordered-price">${filtredData[i].price}$</h3>
//             <br>
//             <h3>Осталось - ${filtredData[i].amount}</h3>
//         </div>
//         `
//     }
// }


// filter()



let chaCha = document.getElementById('chaCha')

let mainContent = general

function root(arg){
    mainContent = arg
    render()
}

function render(){
    chaCha.innerHTML = 
    `
    ${header}
    ${mainContent}
    ${footer}
    `
}

render()