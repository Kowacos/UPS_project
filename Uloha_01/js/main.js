// 1| PROMĚNNÉ (variables)
// 2| DATOVÉ TYPY (data types)
// --------------------------------
let locale = 'us';
let subtotal = 124.40;
let jmeno = 'Michale';
let urazka = 'Blbče';
// let cislo1 = 5;
// let cislo2 = 10;
// cislo1 = parseFloat(cislo1 || 0);
// cislo2 = parseFloat(cislo2 || 0);

subtotal = subtotal + 542.90;
subtotal = subtotal + 1299.35;

// 3| FUNKCE (functions)
// --------------------------------
subtotal = subtotal.toFixed(2); // Převede na řetězec s 2 desetinnými místy

function pozdrav(urazka) {
    if (jmeno) {
        console.log(`Ahoj ${jmeno}, ty ${urazka}!`);
    } else {
        console.log('Jméno nebylo zadáno!');
    }
}

// function plus(cislo1, cislo2) {
//     return cislo1 + cislo2;
// }

function financialVypis(cislo) {
    let formatovaneCislo = cislo.toFixed(2).replace('.', ',');
    console.log(`Cena produktu je ${formatovaneCislo} Kč`);
}

function financial(cislo, mena = 'czk') {
    if (mena === 'czk') {
        return cislo.toLocaleString('cs-CZ', { style: 'currency', currency: 'CZK' });
    } else if (mena === 'usd') {
        return cislo.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    } else if (mena === 'eur') {
        return cislo.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
    } else {
        return cislo.toLocaleString('cs-CZ', { style: 'currency', currency: 'CZK' });
    }
}

function discount(price, discountPercent) {
    let discountedPrice = price * (1 - discountPercent / 100);
    let formatovaneCislo = discountedPrice.toFixed(2).replace('.', ',');
    return `${formatovaneCislo} Kč`;
}

function createNewCard(title, content, position = 'end') {
    const cardList = document.querySelector('.card-list');
    if (!cardList) {
        console.error('Seznam s třídou "card-list" nebyl nalezen!');
        return;
    }

    const newCard = document.createElement('li');
    newCard.classList.add('sdk');

    const heading = document.createElement('h3');
    heading.textContent = title;

    const paragraph = document.createElement('p');
    paragraph.textContent = content;

    newCard.appendChild(heading);
    newCard.appendChild(paragraph);

    if (position === 'start') {
        cardList.prepend(newCard);
    } else {
        cardList.appendChild(newCard);
    }
    console.log(`Přidán nový card: ${title}`);
}

// Testovací volání funkce
createNewCard('Test', 'Je asi úspěšný.', 'start');

// Volání funkcí
pozdrav(urazka);
// if (!isNaN(cislo1) && !isNaN(cislo2)) {
//     let vysledek = plus(cislo1, cislo2);
//     console.log(`Součet: ${vysledek}`);
// } else {
//     console.log('Nebyly zadány platné hodnoty pro součet!');
// }

financialVypis(123);
let formatovanaCenaCzk = financial(123, 'czk');
let formatovanaCenaUsd = financial(123, 'usd');
let formatovanaCenaEur = financial(123, 'eur');
console.log(`Formátovaná cena (CZK): ${formatovanaCenaCzk}`);
console.log(`Formátovaná cena (USD): ${formatovanaCenaUsd}`);
console.log(`Formátovaná cena (EUR): ${formatovanaCenaEur}`);
let cenaPoSleve = discount(1245, 13);
console.log(`Cena po 13% slevě: ${cenaPoSleve}`);

// 4| PODMÍNKY (conditions)
// --------------------------------
if (locale == 'cz') {
    subtotal = subtotal + ' Kč';
    subtotal = subtotal.replace('.', ',');
} else if (locale == 'us') {
    subtotal = '$' + subtotal;
} else {
    subtotal = subtotal + '€';
}

console.log(subtotal);

// 5| OBJEKT (object)
// --------------------------------
let movie = {
    title: 'Love Lies Bleeding',
    price: 30,
    cast: ['Leonardo di Caprio', 'George Bush', 'Misa Precek']
};
console.table(movie);

let book = {
    title: 'Hoši od Bobří řeky',
    author: 'Jaroslav Foglar',
    year: 1990,
    genre: 'Dobrodružné'
};
console.table(book);

console.log(movie.price);

// 6| POLE (array)
// --------------------------------
let cart = [
    {
        title: 'Love Lies Bleeding',
        price: 30,
        year: 1992
    },
    {
        title: 'I Saw the TV Glow',
        price: 27,
        year: 1994
    },
    {
        title: 'The Witch',
        price: 40,
        year: 1996
    }
];

console.table(cart);

// 7| CYKLUS (loop)
// --------------------------------
let totalPrice = 0;
for (let item of cart) {
    console.log(`Film: ${item.title}`);
    totalPrice += item.price;
}

console.log(`Celková cena košíku: $${totalPrice}`);