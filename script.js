window.addEventListener("load", function() {
    const loader = document.getElementById("loader");
    const container = document.querySelector(".container");

    if (loader && container) {
        setTimeout(() => {
            loader.style.display = "none";
            container.classList.remove("hidden");
        }, 2000);
    }
});

const resultBox = document.getElementById("result-box");

if (resultBox) {
    const params = new URLSearchParams(window.location.search);
    const nama = params.get("nama");
    const email = params.get("email");
    const password = params.get("password");

    resultBox.innerHTML = `
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${password}</p>
    `;
}