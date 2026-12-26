const uniformat = [
    {
        id: 1,
        shteti: "Kosovë (FSK)",
        modeli: "Digital Woodland",
        terreni: "Pyll",
        viti: 2012,
        pesha: 1.85,
        imazhi: "images/fsk.webp",
        alt: "Ushtar i Forcës së Sigurisë së Kosovës me uniformën kamuflazh Digital Woodland në terren malor",
        detajet: "Uniforma standarde e Forcës së Sigurisë së Kosovës, e dizajnuar për terrenet malore dhe pyjore të Ballkanit me teknologji moderne të fshehjes."
    },
    {
        id: 2,
        shteti: "Shqipëri (FARSH)",
        modeli: "Albanian MultiCam",
        terreni: "Multicam",
        viti: 2016,
        pesha: 1.80,
        imazhi: "images/farsh.webp",
        alt: "Ushtar i Forcave të Armatosura të Shqipërisë me uniformën kamuflazh Albanian MultiCam",
        detajet: "Uniforma moderne e Forcave të Armatosura të Republikës së Shqipërisë, e përshtatur për operacione të përbashkëta me standardet e NATO-s."
    },
    {
        id: 3,
        shteti: "SHBA (US Army)",
        modeli: "OCP Scorpion W2",
        terreni: "Multicam",
        viti: 2015,
        pesha: 1.75,
        imazhi: "images/shba.jpg",
        alt: "Ushtar i ushtrisë së SHBA-së me uniformën kamuflazh OCP Scorpion W2",
        detajet: "Operational Camouflage Pattern zëvendësoi modelin UCP. Ofron përshtatje të shkëlqyer në mjedise të ndryshme gjeografike dhe rezistencë ndaj flakës."
    },
    {
        id: 4,
        shteti: "Gjermani (Bundeswehr)",
        modeli: "Flecktarn 5-Color",
        terreni: "Pyll",
        viti: 1990,
        pesha: 2.05,
        imazhi: "images/gjermani.jpg",
        alt: "Ushtar gjerman me uniformën kamuflazh Flecktarn 5-Color në terren malor",
        detajet: "Një nga modelet më efektive me pika (5 ngjyra) që thyen konturet e trupit të njeriut në pyjet e dendura evropiane."
    },
    {
        id: 5,
        shteti: "Britani e Madhe",
        modeli: "MTP (Multi-Terrain)",
        terreni: "Multicam",
        viti: 2010,
        pesha: 1.80,
        imazhi: "images/mtp.jpg",
        alt: "Ushtar britanik me uniformën kamuflazh MTP Multi-Terrain",
        detajet: "Kombinon format tradicionale britanike DPM me spektrin e ngjyrave MultiCam për operacione në terrene të përziera."
    },
    {
        id: 6,
        shteti: "SHBA (USMC)",
        modeli: "Desert MARPAT",
        terreni: "Shkretëtirë",
        viti: 2002,
        pesha: 1.70,
        imazhi: "images/usmc.jpg",
        alt: "Ushtar i marinës së SHBA-së me uniformën kamuflazh Desert MARPAT në shkretëtirë",
        detajet: "Kamuflazh dixhital i dizajnuar posaçërisht për operacione në shkretëtirë dhe zona aride me mikropikselë që imitojnë rërën."
    },
    {
        id: 7,
        shteti: "Spanjë",
        modeli: "Pixelado Árido",
        terreni: "Shkretëtirë",
        viti: 2009,
        pesha: 1.65,
        imazhi: "images/spanje.jpg",
        alt: "Ushtar spanjoll me uniformën dixhitale të shkretëtirës Pixelado Árido",
        detajet: "Versioni i shkretëtirës me dizajn digjital i ushtrisë spanjolle, i optimizuar për temperaturat e larta dhe terrenet shkëmbore."
    },
    {
        id: 8,
        shteti: "Suedi",
        modeli: "M90K Winter / Snow",
        terreni: "Dimër",
        viti: 1990,
        pesha: 2.35,
        imazhi: "images/suedi.jpg",
        alt: "Ushtar suedez me uniformën dimërore M90K Winter në terren me borë",
        detajet: "Dizajn gjeometrik me forma të mprehta bardhë e gri, i ndërtuar për fshehje optimale dhe izolim termik në kushte bore dhe akulli."
    },
    {
        id: 9,
        shteti: "Finlandë",
        modeli: "M05 Snow Camouflage",
        terreni: "Dimër",
        viti: 2007,
        pesha: 2.25,
        imazhi: "images/finlande.jpg",
        alt: "Ushtar finlandez me uniformën kamuflazh dimërore M05 Snow Camouflage",
        detajet: "Model i zhvilluar nga fotografia e pyjeve finlandeze në dimër, shumë efektiv në mjedise sub-arktike."
    },
    {
        id: 10,
        shteti: "Kanada",
        modeli: "CADPAT TW (Temperate Woodland)",
        terreni: "Pyll",
        viti: 1997,
        pesha: 1.90,
        imazhi: "images/kanada.jpg",
        alt: "Ushtar kanadez me uniformën kamuflazh dixhitale pyjore CADPAT TW",
        detajet: "Kamuflazhi i parë dixhital i prodhuar në masë në botë, i cili zvogëlon dukshmërinë përmes pajisjeve të shikimit natën."
    },
    {
        id: 11,
        shteti: "Australi",
        modeli: "AMCU (Australian MultiCam)",
        terreni: "Shkretëtirë",
        viti: 2014,
        pesha: 1.75,
        imazhi: "images/australi.jpg",
        alt: "Ushtar australian me uniformën kamuflazh AMCU në terren shkëmbor",
        detajet: "Përshtatje e veçantë e MultiCam-it për terrenet e thata, shkëmbore dhe shkurret e kontinentit australian."
    },
    {
        id: 12,
        shteti: "Njësi Speciale (NATO)",
        modeli: "Tactical Night / Urban",
        terreni: "Urban",
        viti: 2018,
        pesha: 1.95,
        imazhi: "images/nato.jpg",
        alt: "Pjesëtar i njësisë speciale me uniformë taktike të errët për operacione urbane",
        detajet: "Uniformë taktike me ngjyra të errëta dhe mbrojtje të integruar në gjunjë dhe bërryla për operacione urbane dhe ndërhyrje të shpejta."
    }
];

const rrjeti = document.getElementById("rrjeti");
const statistikat = document.getElementById("statistikat");

function shfaqUniformat(lista) {
    rrjeti.innerHTML = "";

    if (lista.length === 0) {
        const mesazhiBosh = document.createElement("p");
        mesazhiBosh.textContent = "Nuk u gjet asnjë uniformë.";
        rrjeti.append(mesazhiBosh);

        statistikat.textContent = "Modele të shfaqura: 0";
        return;
    }

    const peshaTotale = lista.reduce(function(shuma, item) {
        return shuma + item.pesha;
    }, 0);
    const mesatarja = (peshaTotale / lista.length).toFixed(2);
    statistikat.textContent = "Modele të shfaqura: " + lista.length + " | Pesha mesatare e veshjes: " + mesatarja + " kg";


    const vitiAktual = new Date().getFullYear();

    lista.map(function(u) {
        const vitet = vitiAktual - u.viti;

        const article = document.createElement("article");
        const div = document.createElement("div");

        const img = document.createElement("img");
        img.src = u.imazhi;
        img.alt = u.alt;

        const span = document.createElement("span");
        span.classList.add("etiketa");
        span.textContent = u.terreni;

        const h3 = document.createElement("h3");
        h3.textContent = u.shteti;

        const pModeli = document.createElement("p");
        pModeli.innerHTML = "<strong>Modeli:</strong> " + u.modeli;

        const pPesha = document.createElement("p");
        pPesha.innerHTML = "<strong>Pesha e veshjes:</strong> " + u.pesha.toFixed(2) + " kg";

        const pSherbimi = document.createElement("p");
        pSherbimi.innerHTML = "<strong>Në shërbim:</strong> " + vitet + " vite (nga " + u.viti + ")";

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("detajet");
        button.setAttribute("data-id", u.id);
        button.textContent = "Shiko Detajet";

        div.append(span, h3, pModeli, pPesha, pSherbimi, button);
        article.append(img, div);
        rrjeti.append(article);
    });
}

const kerkimi = document.getElementById("kerkimi");
const butonat = document.querySelectorAll(".filter");
let terreniZgjedhur = "all";

function filtro() {
    const fjala = kerkimi.value.trim().toLowerCase();

    const rezultati = uniformat.filter(function(u) {
        const saktTerreni = (terreniZgjedhur === "all" || u.terreni === terreniZgjedhur);
        const saktFjala = u.shteti.toLowerCase().includes(fjala) || u.modeli.toLowerCase().includes(fjala);
        return saktTerreni && saktFjala;
    });

    shfaqUniformat(rezultati);
}

kerkimi.addEventListener("input", filtro);

butonat.forEach(function(butoni) {
    if (butoni.id !== "butoni-tabeles") {
        butoni.addEventListener("click", function() {
            butonat.forEach(function(b) {
                if (b.id !== "butoni-tabeles") b.classList.remove("aktive");
            });
            butoni.classList.add("aktive");
            terreniZgjedhur = butoni.getAttribute("data-terreni");
            filtro();
        });
    }
});

const modal = document.getElementById("modal");
const titulliModal = document.getElementById("titulli-modal");
const tekstiModal = document.getElementById("teksti-modal");
const mbyll = document.getElementById("mbyll");

rrjeti.addEventListener("click", function(event) {
    if (event.target.classList.contains("detajet")) {
        const id = Number(event.target.getAttribute("data-id"));
        const u = uniformat.find(function(item) {
            return item.id === id;
        });

        titulliModal.textContent = u.shteti + " - " + u.modeli;
        tekstiModal.textContent = u.detajet;
        modal.style.display = "flex";
    }
});

mbyll.addEventListener("click", function() {
    modal.style.display = "none";
});

const forma = document.getElementById("forma");
const mesazhi = document.getElementById("mesazhi");

forma.addEventListener("submit", function(event) {
    event.preventDefault();

    const shteti = document.getElementById("shteti").value.trim();
    const modeli = document.getElementById("modeli").value.trim();
    const terreni = document.getElementById("terreni").value;
    const pershkrimi = document.getElementById("pershkrimi").value.trim();

    if (shteti.length < 3 || modeli.length < 2 || terreni === "" || pershkrimi.length < 10) {
        mesazhi.style.color = "#ff6b6b";
        mesazhi.textContent = "Gabim: Plotësoni të gjitha fushat saktë (përshkrimi min. 10 shkronja).";
        return;
    }

    mesazhi.style.color = "#51cf66";
    mesazhi.textContent = "Faleminderit! Sugjerimi u dërgua me sukses.";
    forma.reset();

    setTimeout(function() {
        mesazhi.textContent = "";
    }, 4000);
});

$("#butoni-tabeles").click(function() {
    $("#tabela-kutia").slideToggle(400);
});

shfaqUniformat(uniformat);



