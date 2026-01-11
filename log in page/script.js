const btn = document.querySelector(".fa-eye");
const passEl = document.querySelector("#passwordInput");

btn.addEventListener('click', ()=>{
    if(passEl.type === 'password'){
        passEl.type = 'text';
        btn.classList.replace("fa-eye", "fa-eye-slash")
    }
    else{
        passEl.type = 'password';
        btn.classList.replace("fa-eye-slash", "fa-eye")
    }
})
document.addEventListener('DOMContentLoaded', () => {
    const signClick = document.getElementById("signUp");
    if (signClick) {
        signClick.addEventListener("click", () => {
            window.location.href = '../sign up page/sign up.html';
        });
    }
});
document.addEventListener('DOMContentLoaded', ()=>{
    const forgotPassword = document.getElementById("forgotPassword");
    if (forgotPassword) {
        forgotPassword.addEventListener("click", ()=>{
            window.location.href = '../forgot password page/forgotPassword.html';
        })
    }
})     
