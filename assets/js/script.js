window.onload = function() {
    const menuMobileIcon = document.querySelector(".menuMobile");
    const navMenuContainer = document.querySelector(".menu_bar");

    menuMobileIcon.addEventListener("click", function() {
        if (navMenuContainer.style.display === 'block') {
            navMenuContainer.style.display = 'none';
        } else {
            navMenuContainer.style.display = 'block';
        }
    });

    const menuItems = document.querySelectorAll(".menu nav ul li a");

    menuItems.forEach(function(item) {
        item.addEventListener("click", function() {
            if (window.innerWidth <= 768) {
                navMenuContainer.style.display = 'none';
            }
        });
    });
};

//TOP BUTTON
const btnTopo = document.getElementById("btnTopo");

// Quando o usuário rolar 200px para baixo, mostra o botão
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }
});

// Ao clicar, sobe suavemente ao topo
btnTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});