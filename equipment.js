const butonat = document.querySelectorAll(".butoni-filtrues");
const kartat = document.querySelectorAll(".karta-pajisjes");

// FILTRIMI
butonat.forEach(buton => {
    buton.addEventListener("click", () => {
        butonat.forEach(b => b.classList.remove("aktiv"));
        buton.classList.add("aktiv");

        const filtri = buton.dataset.filtri;

        kartat.forEach(karta => {
            karta.classList.toggle("hide",
                filtri !== "te-gjitha" && karta.dataset.kategoria !== filtri
            );
        });
    });
});


// INFORMACIONET E PAJISJEVE
const teDhenat = {
    "Pushkët Automatike": {
        pershkrimi: "Pushkët automatike janë armë individuale që përdoren nga njësitë ushtarake.",
        informacione: ["Kategoria: Armë individuale", "Përdorimi: Ushtarak", "Kërkojnë trajnim profesional", "Kërkojnë mirëmbajtje të rregullt"]
    },
    "Pushkët Precize": {
        pershkrimi: "Pushkët precize janë pajisje të specializuara të projektuara për saktësi të lartë.",
        informacione: ["Kategoria: Armë të specializuara", "Përdoren nga personel i trajnuar", "Mund të kenë pajisje optike", "Kërkojnë mirëmbajtje profesionale"]
    },
    "Mitralezat": {
        pershkrimi: "Mitralezat janë armë automatike që përdoren nga njësi të specializuara ushtarake.",
        informacione: ["Kategoria: Armë automatike", "Përdorimi: Ushtarak", "Mund të montohen në automjete", "Kërkojnë personel të trajnuar"]
    },
    "Hedhësit": {
        pershkrimi: "Hedhësit janë pajisje ushtarake për përdorim të specializuar.",
        informacione: ["Kategoria: Pajisje ushtarake", "Përdorimi: I specializuar", "Kërkojnë trajnim profesional", "Duhet të respektohen rregullat e sigurisë"]
    },
    "Tanket": {
        pershkrimi: "Tanket janë automjete të rënda ushtarake me mbrojtje të blinduar.",
        informacione: ["Kategoria: Automjete të blinduara", "Lëvizja: Me zinxhirë", "Ekuipazhi: Personel i trajnuar", "Përdorimi: Operacione ushtarake"]
    },
    "Automjetet e Blinduar": {
        pershkrimi: "Automjetet e blinduara ofrojnë mbrojtje për personelin gjatë transportit.",
        informacione: ["Kategoria: Automjete ushtarake", "Kanë strukturë mbrojtëse", "Përdoren për transport personeli", "Përshtaten për terrene të ndryshme"]
    },
    "Kamionët Ushtarakë": {
        pershkrimi: "Kamionët ushtarakë përdoren për transportimin e pajisjeve dhe furnizimeve.",
        informacione: ["Kategoria: Transport ushtarak", "Përdorimi: Logjistikë", "Kanë kapacitet transportues", "Përdoren në terrene të ndryshme"]
    },
    "Automjetet Ushtarake": {
        pershkrimi: "Automjetet ushtarake përdoren për transport dhe mbështetje të personelit.",
        informacione: ["Kategoria: Transport ushtarak", "Përdoren në operacione të ndryshme", "Mund të kenë funksione të specializuara", "Kërkojnë mirëmbajtje"]
    },
    "Dronët": {
        pershkrimi: "Dronët janë mjete ajrore pa pilot që përdoren për vëzhgim dhe monitorim.",
        informacione: ["Kategoria: Teknologji ushtarake", "Kontrollohen në distancë", "Mund të pajisen me kamera", "Përdoren për vëzhgim"]
    },
    "Pajisjet për Shikim Natën": {
        pershkrimi: "Këto pajisje ndihmojnë në vëzhgimin e ambientit me ndriçim të ulët.",
        informacione: ["Kategoria: Pajisje optike", "Përdoren në kushte të errëta", "Përmirësojnë dukshmërinë", "Ekzistojnë në forma të ndryshme"]
    },
    "Pajisjet e Komunikimit": {
        pershkrimi: "Pajisjet e komunikimit mundësojnë shkëmbimin e informatave ndërmjet njësive ushtarake.",
        informacione: ["Kategoria: Teknologji", "Përfshijnë radio dhe pajisje të tjera", "Mundësojnë komunikim në distancë", "Ndihmojnë në koordinim"]
    },
    "Pajisjet Mjekësore": {
        pershkrimi: "Pajisjet mjekësore përdoren për ndihmën e parë dhe kujdesin shëndetësor.",
        informacione: ["Kategoria: Pajisje mjekësore", "Përdoren për ndihmën e parë", "Përfshijnë mjete shëndetësore", "Ndihmojnë në situata emergjente"]
    }
};
// Dritarja e detajeve
const dritarja = document.getElementById("dritarjaDetajeve");
const mbyllja = document.getElementById("mbyllDritaren");
const imazhi = document.getElementById("imazhiDritares");
const titulli = document.getElementById("titulliDritares");
const kategoria = document.getElementById("kategoriaDritares");
const pershkrimi = document.getElementById("pershkrimiDritares");
const lista = document.getElementById("informacionetDritares");


// HAPJA E DETAJEVE
document.querySelectorAll(".butoni-detajeve").forEach(buton => {
    buton.addEventListener("click", () => {
        const karta = buton.closest(".karta-pajisjes");
        const emri = karta.querySelector("h3").textContent.trim();
        const foto = karta.querySelector("img");
        const teDhena = teDhenat[emri];

        if (!teDhena) {
            alert("Nuk u gjetën informacione për këtë pajisje.");
            return;
        }

        imazhi.src = foto.src;
        imazhi.alt = emri;
        titulli.textContent = emri;
        kategoria.textContent = karta.querySelector(".kategoria-kartes").textContent;
        pershkrimi.textContent = teDhena.pershkrimi;

        lista.innerHTML = "";
        teDhena.informacione.forEach(info => {
            const elementi = document.createElement("li");
            elementi.textContent = info;
            lista.appendChild(elementi);
        });

        dritarja.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});


// MBYLLJA E DETAJEVE
function mbyllDritaren() {
    dritarja.classList.remove("active");
    document.body.style.overflow = "";
}

mbyllja.addEventListener("click", mbyllDritaren);

dritarja.addEventListener("click", event => {
    if (event.target === dritarja) mbyllDritaren();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") mbyllDritaren();
});
