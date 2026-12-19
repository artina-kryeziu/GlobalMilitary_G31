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