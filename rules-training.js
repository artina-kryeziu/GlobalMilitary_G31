const butonat = document.querySelectorAll(".buton-filtri");
const fazat = document.querySelectorAll(".faza");

butonat.forEach(function (buton) {
    buton.addEventListener("click", function () {
        const filtri = buton.dataset.filtri;

        butonat.forEach(function (b) {
            b.classList.remove("aktiv");
        });
        buton.classList.add("aktiv");

    
        fazat.forEach(function (faza) {
            if (filtri === "te-gjitha" || faza.dataset.faza === filtri) {
                faza.classList.remove("fshehur");
            } else {
                faza.classList.add("fshehur");
            }
        });
    });
}); 
