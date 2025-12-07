'use strict'

const firstNameField = document.querySelector('#firstName');
const lastNameField = document.querySelector('#lastName');
const emailField = document.querySelector('#email');
const passwordField = document.querySelector('#password');
const confirmPasswordField = document.querySelector('#confirmPassword');
const form = document.querySelector('form');
// const btn = document.querySelector('button');

// btn.addEventListener('click',()=>{
//     console.log('button has been clicked')
// })


form.addEventListener('submit',function(event){
    event.preventDefault();

    console.log(firstNameField.value);
    console.log(lastNameField.value);
    console.log(emailField.value);
    console.log(passwordField.value);
    console.log(confirmPasswordField.value);

    // alert('password not matched');
    if(passwordField.value===confirmPasswordField.value){
        console.log('password matched')
    }
    else{
        console.log('password not matched')
    }
})

