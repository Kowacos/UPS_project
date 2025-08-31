// add function here
function financial(number) {
    number = number.toFixed(2);
    number = number.replaceAll('.', '.');
    number = number + ' Kč';

    console.log(number);
}

function pozdrav() {
    alert('Ahoj');

}

function sum(a, b) {
    let sum = (a + b);
    console.log('Výsledek je: ' +sum);
}

// ------------------------


// ----- MAIN PROGRAM ----
let prvyProdukt = 123.456789;
let druhyProdukt = 456.789123;
let tretiProdukt = 789.000123;

financial(prvyProdukt);
financial(druhyProdukt);
financial(tretiProdukt);
pozdrav();







