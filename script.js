let nameError = document.getElementById('name-error');
let phoneError = document.getElementById('phone-error');
let emailError = document.getElementById('email-error');
let messageError = document.getElementById('message-error');
let submitError = document.getElementById('submit-error');


// ✅ Name Validation
function validateName(){
    let name = document.getElementById('contact-name').value;

    if(name.length == 0){
        nameError.innerHTML = 'Name is required';
        return false;
    }

    if(!name.match(/^[A-Za-z]+\s[A-Za-z]+$/)){
        nameError.innerHTML = 'Write full name';
        return false;
    }

    nameError.innerHTML = '<i class="fa-solid fa-check" style="color:green;"></i>';
    return true;
}


// ✅ Phone Validation
function validatePhone(){
    let phone = document.getElementById('contact-phone').value;

    if(phone.length == 0){
        phoneError.innerHTML = 'Phone is required';
        return false;
    }

    if(!phone.match(/^[0-9]{10}$/)){
        phoneError.innerHTML = 'Phone must be 10 digits';
        return false;
    }

    phoneError.innerHTML = '<i class="fa-solid fa-check" style="color:green;"></i>';
    return true;
}


// ✅ Email Validation
function validateEmail(){
    let email = document.getElementById('contact-email').value;

    if(email.length == 0){
        emailError.innerHTML = 'Email is required';
        return false;
    }

    if(!email.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)){
        emailError.innerHTML = 'Invalid email';
        return false;
    }

    emailError.innerHTML = '<i class="fa-solid fa-check" style="color:green;"></i>';
    return true;
}


// ✅ Message Validation
function validateMessage(){
    let message = document.getElementById('contact-message').value;
    let required = 30;
    let left = required - message.length;

    if(left > 0){
        messageError.innerHTML = left + ' more characters required';
        return false;
    }

    messageError.innerHTML = '<i class="fa-solid fa-check" style="color:green;"></i>';
    return true;
}


// ✅ Final Submit Validation
function validateForm(){
    if(!validateName() || !validatePhone() || !validateEmail() || !validateMessage()){
        submitError.innerHTML = 'Please fix errors before submitting';
        setTimeout(function(){
            submitError.style.display = 'none';
        }, 3000);
        return false;
    }
}