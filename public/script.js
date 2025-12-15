// Pega elementos
const loginBtn = document.getElementById("loginSpotify");
const artistSection = document.getElementById("artistSection");

// Quando clicar no botão de login
loginBtn.addEventListener("click", () => {
    window.location.href = "http://[::1]:3000/login";
});

