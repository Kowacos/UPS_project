// -----------FUNKCE-----------
// ----------------------------
// -----------MAIN-------------
const container = document.querySelector('.card-list');
const newLi = document.createElement('li');
newLi.innerHTML = '<h3>Já jsem nový element</h3>';
newLi.innerHTML += <p>text text text</p>;

container.appendChild(newLi);
