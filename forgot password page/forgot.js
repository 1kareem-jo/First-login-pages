/*adding functionality to show and hide password*/
const button = document.querySelector('.fa-eye');
const password = document.getElementById('password1');
/*event listener to the toggle button*/
const customCursor = document.getElementById('custom-cursor');
button.addEventListener('click', () => {
    if (password.type === 'password') {
        password.type = 'text';
        button.classList.replace('fa-eye', 'fa-eye-slash');
    }
    else {
        password.type = 'password';
        button.classList.replace('fa-eye-slash', 'fa-eye');
    }
});
document.addEventListener('mousemove', (e)=>{
    customCursor.style.left = e.pageX + 'px';
    customCursor.style.top = e.pageY + 'px';
}
);