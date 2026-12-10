
let jatekosPont = 0
let gepPont = 0
let jatekosNev
let email
let bejelentkezettFelhasznalo = null
let felhasznalok = [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
]
function regisztralas() {
    try{
        jatekosNev = document.getElementById("jatekosNev").value
        email = document.getElementById("email").value
        if (!/^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/.test(jatekosNev)) {
            throw new Error("A név csak betűket tartalmazhat és 8-20 karakteres lehet!")
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw new Error("Hibás email cím!")
        }
        else {
            let letezik = false
            for (let i = 0; i < felhasznalok.length; i++) {
                if (felhasznalok[i].nev == jatekosNev || felhasznalok[i].email == email) {
                    letezik = true
                }
            }
            if (letezik) {
                throw new Error("Ez a név vagy email cím már foglalt")
            }
            else {
                felhasznalok.push({
                    nev: jatekosNev,
                    email: email,
                    nyeresSzam: 0
                })
                document.getElementById("uzenet").innerHTML = "Sikeres regisztráció!"
            }
        }
    }
    catch(hiba){
        document.getElementById("uzenet").innerHTML = "Hiba van: " + hiba.message
    }
}
function belepes() {

    jatekosNev = document.getElementById("jatekosNev").value
    email = document.getElementById("email").value
    let talalat = false
    for (let i = 0; i < felhasznalok.length; i++) {
        if (felhasznalok[i].nev == jatekosNev && felhasznalok[i].email == email) {
            bejelentkezettFelhasznalo = felhasznalok[i]
            talalat = true
        }
    }
    if (talalat) {
        document.getElementById("uzenet").innerHTML = "Sikeres belépés"
        document.getElementById("kepek").style.pointerEvents = "auto"
    }
    else {
        document.getElementById("uzenet").innerHTML = "Nincs ilyen felhasználó"
        document.getElementById("kepek").style.pointerEvents = "none"
    }
}
function jatek(elem) {
    if (bejelentkezettFelhasznalo == null) {
        document.getElementById("uzenet").innerHTML = "Először jelentkezz be"
        return
    }
    document.getElementById('ko').style.border = "0px solid white"
    document.getElementById('papir').style.border = "0px solid white"
    document.getElementById('ollo').style.border = "0px solid white"
    document.getElementById(elem).style.border = "3px solid red"
    let rnd = Math.floor(Math.random() * 3)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepValasztas = valasztasok[rnd]
    const gepValasztasKep = document.getElementById("gepValasztasKep")
    gepValasztasKep.src = `img/${gepValasztas}.png`
    let eredmeny
    if (elem == "ko") {
        if (gepValasztas == "ko") {
            eredmeny = "Döntetlen"
        }
        else if (gepValasztas == "papir") {
            eredmeny = "A gép nyert"
        }
        else {
            eredmeny = `${bejelentkezettFelhasznalo.nev} nyert`
        }
    }
    else if (elem == "papir") {
        if (gepValasztas == "papir") {
            eredmeny = "Döntetlen"
        }
        else if (gepValasztas == "ollo") {
            eredmeny = "A gép nyert"
        }
        else {
            eredmeny = `${bejelentkezettFelhasznalo.nev} nyert`
        }
    }
    else if (elem == "ollo") {
        if (gepValasztas == "ollo") {
            eredmeny = "Döntetlen"
        }
        else if (gepValasztas == "ko") {
            eredmeny = "A gép nyert"
        }
        else {
            eredmeny = `${bejelentkezettFelhasznalo.nev} nyert`
        }
    }
    if (eredmeny == `${bejelentkezettFelhasznalo.nev} nyert`) {
        jatekosPont++
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
    }
    else if (eredmeny == "A gép nyert") {
        gepPont++
        document.getElementById("gepPontja").innerHTML = gepPont
    }
    document.getElementById("eredmenyH1").innerHTML = `Eredmény: ${eredmeny}`
    console.log(`Játékos választása: ${elem}, a gép választása: ${gepValasztas}`)
    console.log(`Az eredmény: ${eredmeny}`)
    if (jatekosPont >= 10) {
        bejelentkezettFelhasznalo.nyeresSzam++
        document.getElementById("uzenet").innerHTML = bejelentkezettFelhasznalo.nev + " nyert, eddigi nyerések száma: " +bejelentkezettFelhasznalo.nyeresSzam
        jatekosPont = 0
        gepPont = 0
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
        console.log(felhasznalok)
    }
    else if (gepPont == 10) {
        document.getElementById("uzenet").innerHTML = "A gép nyert!"
        jatekosPont = 0
        gepPont = 0
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
    }
}
function ujrakezdes() {
    jatekosPont = 0
    gepPont = 0
    document.getElementById("jatekosPontja").innerHTML = jatekosPont
    document.getElementById("gepPontja").innerHTML = gepPont
    document.getElementById("eredmenyH1").innerHTML = "Eredmény: "
}