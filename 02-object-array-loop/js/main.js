// 1| PREMENNE (variables), 2| DATOVE TYPY (data types)
// --------------------------------
let locale = 'us';
let subtotal = 124.40;
subtotal = subtotal + 542.90;
subtotal = subtotal + 1299.35;



// 3| FUNKCIE (functions), 4| PODMIENKY (conditions)
// --------------------------------
// tu sme pouzili lepsiu funkciu toLocaleString()
// na naformatovanie cisla na financie
// nasli sme ju na MDN (dokumentacia pre jazyky HTML, CSS a JAVASCRIPT)
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString

if (locale == 'cz') {
	subtotal = subtotal.toLocaleString("cs-CZ", { style: "currency", currency: "CZK" });
}
else if (locale == 'us') {
	subtotal = subtotal.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
else {
	subtotal = subtotal.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

console.log(subtotal);



// 5| OBJEKT (object)
// --------------------------------
// objekty a polia najdes blizsie vysvetlene v '01-nas-prvy-kod.zip'

let movie = {
	title: 'Love Lies Bleeding',
	price: 30,
}

// ked si takto nechas vypisat cely objekt do konzole v prehliadaci
// ona ti povie, ze sa jedna o Object 
console.log(movie);

// ked vies, ze pracujes s objektom
// tak vies, ze cez bodku (tecku) sa dostanes ku konkretnej hodnote

console.log('cena filmu: ' + movie.price); 
console.log('názov firmu: ' + movie.title); 



// 6| POLE (array)
// --------------------------------
// napriklad ked nakupujes v eshope, tak v kosiku mozes mat VIAC produktov
// ked v programovani chces ulozit VIAC veci do premennej, pouzijes POLE


// povedzme, ze teraz chceme pracovat s jednoduchym zoznamom knihknih
// ked mas viac veci, ked mas zoznam, v javascripte pouzijes POLE 
// POLE je po anglicky array
// toto pole ma v sebe nazvy 3 knih
// cize pole ma v sebe 3 hodnoty typu String 
let allBooks = [
	"Levá ruka tmy",
	"Zločin a trest",
	"Hamlet"
];

// cez .length vies zistit POCET POLOZIEK V POLI
console.log(
	allBooks.length // 3
);

// k jednej polozke sa dostanes cez tzv. INDEX 
console.log( allBooks[0] ); // Levá ruka tmy
console.log( allBooks[1] ); // Zločin a trest
console.log( allBooks[3] ); // undefined
console.log( allBooks[2] ); // Hamlet

// v tomto poli su 3 objekty: 
// 3 filmy, kde o kazdom vieme nazov a cenu
let cart = [
	{
		title: 'Love Lies Bleeding',
		price: 30,
	},
	{
		title: 'I Saw the TV Glow',
		price: 27,
	},
	{
		title: 'The Witch',
		price: 40
	}
];

// takto si do konzole prehliadaca vies vypisat cele pole
// vsimni si, ze v konzole ti svieti slovo Array
console.log( cart );

// toto je sposob, ako vies ziskat prvu hodnotu pola 
// vsimni si, ze v konzole ti svieti slovo Object
console.log( cart[0] );

// tieto console vypisy su iba taky pomocny vypis pre nas, programatorov
// v skutocnosti vo vyslednom kode nasho projektu ziaden console prikaz nezostane
// console vypisy existuju iba pre programatorov, iba pocas toho, ako pisu kod

// ty totiz casto pracujes s datami, ktore ti pridu z internetu alebo od kolegyne
// a ty nevies, co presne ti ta kolegyna poslala a v akom tvare
// ale vdaka console.log zistis, ze "aha, ok, je tam slovo Array, takze toto je pole"
// "aha ok, svieti mi tam Object, takze pracujem s objektom"

// ked vies, ze pracujes s objektom, pouzijes bodku/tecku na ziskanie hodnoty
// ked vies, ze pracujes s polom, pouzijes hranate zatvorky a v nich index [0]

// v realite ale extremne casto chces spracovat KAZDU JEDNU POLOZKU POLA
// na to sluzi... 



// 7| CYKLUS (LOOP)
// --------------------------------
// cyklus ti dovoli opakovat riadky kodu
// napriklad spustit kod PRE KAZDU JEDNU POLOZKU POLA 

// ukazem ti tu 3 sposoby, ale realne ti staci pouzivat jeden
// nemusis sa ucit vsetky z nich, ani chapat vsetky z nich
// vyber si ten, ktory ti je sympaticky

// ja budem takmer vzdy pouzivat forEach


console.info('1. spôsob: FOREACH');

// CYKLUS (loop) ti dovoli prebenut cez cele pole
// spracovat vsetky polozky pola 
// vo vnutri forEach je funkcia, ktora sa spusti pre kazdu knihu
allBooks.forEach(book => {
	// takze tento vypis sa zopakuje 3x, raz pre kazdu knihu
	// v prvej ITERACAII sa do premennej book ulozi "Levá ruka tmy"
	// v druhej "Zločin a trest"
	// a pokracujeme pre kazdu polozku pola
	console.log(book);

	// samozrejme tu mozes mat kopu dalsich riadkov kodu
});


console.info('2. spôsob: FOR..OF');

// FOR..OF cyklus je dalsi sposob, ako 
for (const book of allBooks) {
	console.log(book);
}


console.info('3. spôsob: FOR');

// tu mas skutocnu srandu
// for je akoby manualna verzia cyklu
// kde cislo index sa zdviha v kazdej iteracii 
for (let index = 0; index < allBooks.length; index++) {
	const book = allBooks[index];
	console.log(book);
}


/**
 * PRIKLAD S CISLAMI 
 * prebehneme cez pole cisel a spravime ich sucet
 */
const cisla = [20, 30, 9, 1000];

let sum = 0;

cisla.forEach(number => {
	sum = sum + number;
});

console.log('sucet cisel v poli: ', sum);


// DOMACA ULOHA:
// ja tu ten forEach pouzivam na premennu allBooks
// aby som vypisal vsetky hodnoty v premennej allBooks

// ty teraz skus forEach pouzit na premennu cart 
// v premennej cart mame 3 filmy 
// skus pomocou forEach do konzole vypisat NAZOV (title) kazdeho filmu