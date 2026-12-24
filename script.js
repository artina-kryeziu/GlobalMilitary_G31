
/* Formulari i aplikimit - CONTACT.HTML */
const formulariAplikimit = document.getElementById("formulari-aplikimit");
const mesazhiKonfirmimit = document.getElementById("mesazhi-konfirmimit");

if (formulariAplikimit && mesazhiKonfirmimit) {
    formulariAplikimit.addEventListener("submit", function (event) {
        event.preventDefault();

        mesazhiKonfirmimit.textContent =
            "Formulari u plotësua me sukses! Faleminderit për interesimin.";

        formulariAplikimit.reset();
    });
}

/* Te dhenat e kontaktit - CONTACT.HTML */
const butoniKontaktit = document.getElementById("hap-kontaktin");
const teDhenatKontaktit = document.getElementById("te-dhenat-kontaktit");

if (butoniKontaktit && teDhenatKontaktit) {
    butoniKontaktit.addEventListener("click", function () {
        teDhenatKontaktit.classList.toggle("shfaqet");

        butoniKontaktit.textContent =
            teDhenatKontaktit.classList.contains("shfaqet")
                ? "MBYLLE"
                : "NA KONTAKTONI";
    });
}