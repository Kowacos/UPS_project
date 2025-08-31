// add your functions here


// -------------------------
// ---- MAIN PROGRAM
fetch('https://dummyjson.com/recipes')
    .then(res => res.json())
    .then(data => {
        console.log(data);
    });




