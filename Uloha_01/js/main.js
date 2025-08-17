// 1| PROMĚNNÉ (variables)
// 2| DATOVÉ TYPY (data types)
// --------------------------------
// V programování pracujeme s daty, která jsou různých typů
// a ukládáme je do proměnných
// Tady máme jednu proměnnou typu String (text) a proměnnou typu Number (číslo)

let locale = 'us';
let subtotal = 124.40;
let jmeno = 'Michal';
let urazka = 'Blbec';
let cislo1 = prompt('Zadej první číslo:');
let cislo2 = prompt('Zadej druhé číslo:');
cislo1 = parseFloat(cislo1);
cislo2 = parseFloat(cislo2);

subtotal = subtotal + 542.90;
subtotal = subtotal + 1299.35;

// 3| FUNKCE (functions)
// --------------------------------
// Funkce nám pomáhají upravit data z jednoho tvaru do druhého
// tzv. "formátovat" nebo "transformovat" data

subtotal = subtotal.toFixed(2); // Převede na řetězec s 2 desetinnými místy

function pozdrav(urazka) {
    let jmeno = prompt('Zadej svoje jméno:'); // Získá jméno od uživatele
    if (jmeno) { // Kontrola, zda uživatel zadal jméno
        console.log(`Ahoj ${jmeno}, ty ${urazka}!`);
    } else {
        console.log('Jméno nebylo zadáno!');
    }
}

function plus(cislo1, cislo2) {
    return cislo1 + cislo2; // Vrátí součet dvou čísel
}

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
        return cislo.toLocaleString('cs-CZ', { style: 'currency', currency: 'CZK' }); // Výchozí pro neplatnou měnu
    }
}

function discount(price, discountPercent) {
    let discountedPrice = price * (1 - discountPercent / 100);
    let formatovaneCislo = discountedPrice.toFixed(2).replace('.', ',');
    return `${formatovaneCislo} Kč`;
}

// Volání funkcí
pozdrav(urazka); // Spustí prompt v prohlížeči a vypíše pozdrav
if (!isNaN(cislo1) && !isNaN(cislo2)) {
    let vysledek = plus(cislo1, cislo2);
    console.log(`Součet: ${vysledek}`);
} else {
    console.log('Nebyly zadány platné hodnoty pro součet!');
}

financialVypis(123); // Vypíše: Cena produktu je 123,00 Kč
let formatovanaCenaCzk = financial(123, 'czk');
let formatovanaCenaUsd = financial(123, 'usd');
let formatovanaCenaEur = financial(123, 'eur');
console.log(`Formátovaná cena (CZK): ${formatovanaCenaCzk}`); // Vypíše: Formátovaná cena (CZK): 123,00 Kč
console.log(`Formátovaná cena (USD): ${formatovanaCenaUsd}`); // Vypíše: Formátovaná cena (USD): $123.00
console.log(`Formátovaná cena (EUR): ${formatovanaCenaEur}`); // Vypíše: Formátovaná cena (EUR): 123,00 €
let cenaPoSleve = discount(1245, 13);
console.log(`Cena po 13% slevě: ${cenaPoSleve}`); // Vypíše: Cena po 13% slevě: 1083,15 Kč

// 4| PODMÍNKY (conditions)
// --------------------------------
// Některé řádky kódu se spustí, pouze pokud platí podmínka

if (locale == 'cz') {
    // Například tady jsou 2 řádky kódu, které se spustí,
    // pouze pokud v proměnné locale je hodnota 'cz'
    subtotal = subtotal + ' Kč';
    subtotal = subtotal.replace('.', ',');
} else if (locale == 'us') {
    // Tento řádek se spustí, pouze pokud v locale je 'us'
    subtotal = '$' + subtotal;
} else {
    // Tento řádek se spustí, pokud v locale je cokoli jiného než 'us' nebo 'cz'
    subtotal = subtotal + '€';
}

console.log(subtotal); // Vypíše: $1966.65

// 5| OBJEKT (object)
// --------------------------------
// Objekt je datový typ, podobně jako String nebo Number
// Objekt nám umožňuje o jedné věci evidovat více údajů
// Představ si to jako jeden záznam, jeden řádek v Excel tabulce

let movie = {
    title: 'Love Lies Bleeding',
    price: 30,
    cast: [
        'Leonardo di Caprio',
        'George Bush',
        'Misa Precek',
    ]
};
console.table(movie);

let book = {
    title: 'Hoši od Bobří řeky',
    author: 'Jaroslav Foglar',
    year: 1990,
    genre: 'Dobrodružné',
};
console.table(book);

// Způsob, jak přistoupit ke konkrétní hodnotě objektu
console.log(movie.price); // Vypíše: 30

// 6| POLE (array)
// --------------------------------
// Pole je datový typ (podobně jako String, Number nebo Object)
// Pole je seznam věcí
// Pokud dělám e-shop, mám v něm mnoho produktů
// Pokud si je chci uložit do jedné proměnné, použiji pole

let cart = [
    {
        title: 'Love Lies Bleeding',
        price: 30,
        year: 1992,
    },
    {
        title: 'I Saw the TV Glow',
        price: 27,
        year: 1994,
    },
    {
        title: 'The Witch',
        price: 40,
        year: 1996,
    }
];

console.table(cart);

// 7| CYKLUS (loop)
// --------------------------------
// Cyklus projde pole cart a vypíše názvy filmů a sečte jejich ceny
let totalPrice = 0;
for (let item of cart) {
    console.log(`Film: ${item.title}`); // Vypíše název každého filmu
    totalPrice += item.price; // Přičte cenu k celkové sumě
}

console.log(`Celková cena košíku: $${totalPrice}`); // Vypíše: Celková cena košíku: $97