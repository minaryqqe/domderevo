const form = document.getElementById('myForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');

function togglePopup() {
    document.querySelector('.popup-bg').classList.toggle('show');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    nameError.textContent = '';
    emailError.textContent = '';
    nameInput.classList.remove('input-error');
    emailInput.classList.remove('input-error');

    let isValid = true;

    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Введите имя';
        nameInput.classList.add('input-error');
        isValid = false;
    }

    const email = emailInput.value.trim();
    if (!email.includes('@') || !email.includes('.')) {
        emailError.textContent = 'Email должен содержать @ и точку';
        emailInput.classList.add('input-error');
        isValid = false;
    }

    if (isValid) {
        togglePopup();
        form.reset();
    }
});