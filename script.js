const foods = [
{
    id:1,
    name:"Pizza",
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591",
    description:"Cheesy Veg Pizza",
    price:250,
    rating:4.5
},
{
    id:2,
    name:"Burger",
    image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    description:"Loaded Chicken Burger",
    price:180,
    rating:4.3
},
{
    id:3,
    name:"Pasta",
    image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
    description:"Creamy White Sauce Pasta",
    price:220,
    rating:4.6
},
{
    id:4,
    name:"Momos",
    image:"https://b.zmtcdn.com/data/pictures/chains/1/21515221/1730613656db57fd07-12be-4896-9eb2-7681957ea788.png?output-format=webp&fit=around|771.75:416.25&crop=771.75:416.25;*,*",
    description:"Kurkure Momos",
    price:430,
    rating:4.6
}
];

const foodContainer = document.getElementById("foodContainer");
const foodDetails = document.getElementById("foodDetails");
const cartItems = document.getElementById("cartItems");

let cart = [];

foods.forEach(food => {
    foodContainer.innerHTML += `
    <div class="card">
        <img src="${food.image}">
        <h3>${food.name}</h3>
        <p>₹${food.price}</p>
        <button onclick="showDetails(${food.id})">
            View Details
        </button>
    </div>`;
});

function showDetails(id){
    let food = foods.find(item => item.id === id);

    foodDetails.innerHTML = `
        <img src="${food.image}" width="250">
        <h3>${food.name}</h3>
        <p>${food.description}</p>
        <p>Price: ₹${food.price}</p>
        <p>Rating: ⭐ ${food.rating}</p>
        <button onclick="addToCart(${food.id})">
            Add To Cart
        </button>
    `;
}

function addToCart(id){

    let item = cart.find(p => p.id === id);

    if(item){
        item.qty++;
    }
    else{
        let food = foods.find(f => f.id === id);
        cart.push({...food, qty:1});
    }

    updateCart();
}

function updateCart(){

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        total += item.price * item.qty;

        cartItems.innerHTML += `
        <p>
            ${item.name}
            ₹${item.price}
            Qty:
            <button onclick="changeQty(${item.id},-1)">-</button>
            ${item.qty}
            <button onclick="changeQty(${item.id},1)">+</button>
        </p>
        `;
    });

    document.getElementById("total").innerText =
    `Total: ₹${total}`;
}

function changeQty(id,value){

    let item = cart.find(p => p.id === id);

    item.qty += value;

    if(item.qty <= 0){
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
}

function showSummary(){

    let total = cart.reduce(
        (sum,item)=>sum + item.price*item.qty,0
    );

    document.getElementById("summary").innerHTML = `
        <h2>Order Summary</h2>
        <h3>Total Amount: ₹${total}</h3>
        <button onclick="placeOrder()">
            Place Order
        </button>
    `;
}

function processOrder(){

    return new Promise((resolve)=>{

        document.getElementById("summary").innerHTML =
        "<h2>Processing Order...</h2>";

        setTimeout(()=>{
            resolve();
        },3000);

    });
}

async function placeOrder(){

    await processOrder();

    let orderId = Math.floor(
        Math.random()*100000
    );

    document.getElementById("summary").innerHTML = `
        <h2>Order Confirmed ✅</h2>
        <h3>Order ID: ${orderId}</h3>
    `;
}