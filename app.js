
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
function regisztracio() {

    jatekosNev = document.getElementById("jatekosNev").value
    email = document.getElementById("email").value
    if (!/^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/.test(jatekosNev)) {
        document.getElementById("uzenet").innerHTML = "A név csak betűket tartalmazhat és 8-20 karakteres lehet!"
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("uzenet").innerHTML = "Hibás email cím!"
    }
    else {
        let letezik = false
        for (let i = 0; i < felhasznalok.length; i++) {
            if (felhasznalok[i].nev == jatekosNev || felhasznalok[i].email == email) {
                letezik = true
            }
        }
        if (letezik) {
            document.getElementById("uzenet").innerHTML = "Ez a név vagy email cím már foglalt"
        }
        else {
            felhasznalok.push({
                nev: jatekosNev,
                email: email,
                nyeresSzam: 0
            })
            document.getElementById("uzenet").innerHTML = "Sikeres a regisztráció"
        }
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
    }
    else {
        document.getElementById("uzenet").innerHTML = "Nincs ilyen felhasználó"
    }
}
function jatek(elem) {
    if (bejelentkezettFelhasznalo == null) {
        document.getElementById("uzenet").innerHTML = "Be kell jelentkezned"
        return
    }
    document.getElementById('ko').style.border = "0px solid white"
    document.getElementById('papir').style.border = "0px solid white"
    document.getElementById('ollo').style.border = "0px solid white"
    document.getElementById(elem).style.border = "3px solid red"
<<<<<<< HEAD
    let rnd = Math.floor(Math.random() * 3)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepValasztas = valasztasok[rnd]
    const gepValasztasKep = document.getElementById("gepValasztasKep")
    gepValasztasKep.src = `img/${gepValasztas}.png`
=======
    vegsoEredmeny = document.getElementById('vegsoEredmeny')
    let rnd = Math.floor(Math.random()*3)
    let valasztasok = ["ko","papir","ollo"]
    let gepValasztas = valasztasok[rnd]
    const gepValasztasKep = document.getElementById("gepValasztasKep")
    gepValasztasKep.src = `/img/${gepValasztas}.png`
>>>>>>> a6dd87b58781642334533c0c74a953acef16e883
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
<<<<<<< HEAD
    console.log(`Az eredmény: ${eredmeny}`)
    if (jatekosPont == 10) {
        document.getElementById("uzenet").innerHTML = bejelentkezettFelhasznalo.nev + " megnyerte a játékot!"
        bejelentkezettFelhasznalo.nyeresSzam++
        jatekosPont = 0
        gepPont = 0
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
    }
    else if (gepPont == 10) {
        document.getElementById("uzenet").innerHTML = "A gép nyert!"
        jatekosPont = 0
        gepPont = 0
=======
    console.log(`\nAz eredmény: ${eredmeny}, játékos pontja: ${jatekosPont}, gép pontja: ${gepPont}\n`)
    if(jatekosPont == 10){
        vegsoEredmeny.innerHTML = `Végső eredmény: ${jatekosNev} nyert, nyomj az újrakezdés gombra`
        document.getElementById("kepek").style.pointerEvents = "none"
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
    }
    else if(gepPont == 10){
        vegsoEredmeny.innerHTML = `Végső eredmény: A gép nyert, nyomj az újrakezdés gombra`
        document.getElementById("kepek").style.pointerEvents = "none"
>>>>>>> a6dd87b58781642334533c0c74a953acef16e883
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
    }
}
<<<<<<< HEAD
function ujrakezdes() {
=======
function ujrakezdes(){
>>>>>>> a6dd87b58781642334533c0c74a953acef16e883
    jatekosPont = 0
    gepPont = 0
    vegsoEredmeny.innerHTML = "Még nincs végső eredmény"
    document.getElementById("jatekosPontja").innerHTML = jatekosPont
    document.getElementById("gepPontja").innerHTML = gepPont
<<<<<<< HEAD
    document.getElementById("eredmenyH1").innerHTML = "Eredmény: "
=======
    document.getElementById("kepek").style.pointerEvents = "auto"
    document.getElementById('ko').style.border = "0px solid white"
    document.getElementById('papir').style.border = "0px solid white"
    document.getElementById('ollo').style.border = "0px solid white"
    document.getElementById('eredmenyH1').innerHTML = "Eredmény:"
>>>>>>> a6dd87b58781642334533c0c74a953acef16e883
}