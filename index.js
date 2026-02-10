let buttonPlus = document.querySelector('.btn_counter');
let counterText = document.querySelector('.counter');
let counter = 0;
let buttonReset = document.querySelector('.btn_reset');

buttonPlus.addEventListener('click', function() {
    counter = counter + 1;
    counterText.innerText = counter;
});

buttonReset.addEventListener('click', function() {
    counter = 0;
    counterText.innerText = counter;
})

// DOM - Document Object Model


