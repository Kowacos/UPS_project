// promenne
// datove typy
let locale = "cz";
let subtotal = 30.30;
subtotal = subtotal + 126.17;
subtotal = subtotal + 531.66;


// funkce
subtotal.toFixed(2);
subtotal = subtotal
// podminky
if (locale === "cz") {
    subtotal = subtotal + " Kč";
} else if (locale === "us") {
    subtotal = "dolar " + subtotal
} else {
    subtotal = "eur " + subtotal
}
console.log(subtotal);
// objekty
let moovie = {
    title: "Wolf of wall street",
    price: 35,
    year: 2016,
    director: "nevim"
}
let songa = {
    title: "Hafanana",
    source: "Spotify",
    year: 1995,
    singer: "Daniel Nekonečný"
}
let items = [moovie, songa];
items.sort((a, b) => b.year - a.year);
console.log(moovie)
console.log(songa)
console.table(items)
// pole
let cart = [
    {
        title: "Donald Duck",
        price: 199
    },
    {
        title: "Wolf of wall street",
        price: 250
    },
    {
        title: "Milionar z chatrce",
        price: 255
    },

];
let totalPrice = 0;
for (let item of cart) {
    totalPrice += item.price;
}
cart.forEach(item =>{
    console.log(`Název: ${item.title}`);
});

// Příklad 4: Výpis názvů a let pomocí for...of
for (let item of items) {
    console.log(`Název: ${item.title}, Rok: ${item.year}`);
}


console.log(`Celková hodnota košíku: ${totalPrice} Kč`);
cart.sort((a, b) => b.price - a.price)
console.table(cart);
}
// cykly

