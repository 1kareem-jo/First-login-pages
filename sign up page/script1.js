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

document.addEventListener('DOMContentLoaded', ()=>{
     const signIn = document.getElementById("log");
    if (signIn) {
        signIn.addEventListener("click", () => {
            window.location.href = '../log in page/log in.html';
        });
    }
})