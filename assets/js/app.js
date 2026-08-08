let m = document.getElementById("mouseicon")
let pbd = document.getElementById("pbd")
let pb  = document.getElementById("pb")
let pbt  = document.getElementById("pbt")

let header = document.getElementById("header")

let milk = document.getElementById("milk")

let decor = document.getElementById("pp")

let paperdiv = document.getElementById("paperdiv")

let note = document.getElementById("note")

let sb = document.getElementById("settings")
let sdiv = document.getElementById("settingsdiv")
let spaper = document.getElementById("papersettings")

let seto = false

let book = document.getElementById("book")
let bookdiv = document.getElementById("recipediv")

let booko = false

let glass = document.getElementById("glass")
let leafsyrup = document.getElementById("leafsyrup")

let nn = document.getElementById("nn")

let npc = document.getElementById("npc")

let whip = document.getElementById("whip")
let cream = document.getElementById("cream")

let leaf = document.getElementById("leaf")

let bm = document.getElementById("bm")
let hs = document.getElementById("hs")
let cs = document.getElementById("cs")
let bell = document.getElementById("bell")
let meow = document.getElementById("meow")
let shine = document.getElementById("shine")
let shineputon = document.getElementById("shineputon")
let syr = document.getElementById("syr")
let pour = document.getElementById("pour")
let coinsound = document.getElementById("coinsound")
let whipcreams = document.getElementById("whipcreams")

let servicebell = document.getElementById("servicebell")

let item = document.getElementById("item")

let coint = document.getElementById("coins")

let gate = document.getElementById("gate")

let balls = document.getElementById("balls")
let ball = document.createElement("div")
ball.style.position = "fixed"
ball.style.aspectRatio = "1/1"
ball.style.width = "2vw"
ball.style.backgroundColor = "#1b1616"
ball.style.visibility = "hidden"
document.body.appendChild(ball)

let fill

let ballfollow = false

let leafpickup

let mutemb = document.getElementById("mutebmusic")
let mutesb = document.getElementById("mutebsounds")

let mutem = localStorage.getItem("MuteMusicSave") || "false"
let mutes = localStorage.getItem("MuteSoundsSave") || "false"

console.log(mutes)
console.log(mutem)

if (mutem === "false") {
    bm.volume = 0.2
    mutemb.src = "assets/img/pixelsoundbutton.png"
} else {
    bm.volume = 0
    mutemb.src = "assets/img/pixelmutedbutton2.png"
}

if (mutes === "false") {
    cs.volume = 1
    hs.volume = 1
    meow.volume = 1
    bell.volume = 1
    shine.volume = 1
    shineputon.volume = 1
    pour.volume = 1
    syr.volume = 1
    whipcreams.volume = 1
    coinsound.volume = 1

    mutesb.src = "assets/img/pixelsoundbutton.png"
} else {
    cs.volume = 0
    hs.volume = 0
    meow.volume = 0
    bell.volume = 0
    shine.volume = 0
    shineputon.volume = 0
    pour.volume = 0
    syr.volume = 0
    whipcreams.volume = 0
    coinsound.volume = 0

    mutesb.src = "assets/img/pixelmutedbutton2.png"
}

function noteplay() {

    note.top = "70vh"


    note.animate([
    {top: "70vh"},
    {top: "60vh"},
],
{
    duration: 600,
    easing: "ease",
    fill: "forwards"
})

note.animate([
    {opacity: 0},
    {opacity: 1},
],
{
    duration: 300,
    easing: "ease",
    fill: "forwards"
})

setTimeout(function() {
    note.animate([
    {opacity: 1},
    {opacity: 0},
],
{
    duration: 600,
    easing: "ease",
    fill: "forwards"
})
}, 800);
}

bm.loop = true
bell.play()

noteplay()

let ballsprogress = 0

document.addEventListener("mousemove", mm)
pbd.addEventListener("click", pbdc)
pbd.addEventListener("mouseenter", pbdh)
pbd.addEventListener("mouseleave", pbdl)
pbd.addEventListener("mousedown", pbdd)
pbd.addEventListener("mouseup", pbdu)

paperdiv.addEventListener("mouseenter", pdh)
paperdiv.addEventListener("mouseleave", pdl)

sb.addEventListener("click", sbc)
sb.addEventListener("mouseenter", sbe)
sb.addEventListener("mouseleave", sbl)
sb.addEventListener("mousedown", sbd)
sb.addEventListener("mouseup", sbu)

book.addEventListener("click", bookc)
book.addEventListener("mouseenter", booke)
book.addEventListener("mouseleave", bookl)
book.addEventListener("mousedown", bookd)
book.addEventListener("mouseup", booku)

mutemb.addEventListener("click", mutembc)
mutemb.addEventListener("mouseenter", mutembe)
mutemb.addEventListener("mouseleave", mutembl)
mutemb.addEventListener("mousedown", mutembd)
mutemb.addEventListener("mouseup", mutembu)

mutesb.addEventListener("click", mutesbc)
mutesb.addEventListener("mouseenter", mutesbe)
mutesb.addEventListener("mouseleave", mutesbl)
mutesb.addEventListener("mousedown", mutesbd)
mutesb.addEventListener("mouseup", mutesbu)

servicebell.addEventListener("click", servicebellc)

document.addEventListener("mousedown", down)
document.addEventListener("mouseup", up)
document.addEventListener("mousemove", move)

//leafsyrup.addEventListener("mousemove", lsm)
//leafsyrup.addEventListener("mouseup", lsu)
//leafsyrup.addEventListener("mousedown", lsd)
leafsyrup.addEventListener("click", lsc)

function touch(ele1, ele2) {
    let a = ele1.getBoundingClientRect()
    let b = ele2.getBoundingClientRect()

    return(
        a.left < b.right &&
        a.right > b.left &&
        a.bottom > b.top &&
        a.top < b.bottom
    )
}

let lsr = false

let coins = Number(localStorage.getItem("CoinsSave")) || 0
coint.innerText = coins

let menu = {
    leafboba: {
        name: "Leaf Boba",
        icon: "assets/img/pixelleafbobav2.png"
    },

    leaftea: {
        name: "Leaf tea",
        icon: "assets/img/pixelleaftea.png"
    },

    grassydelight: {
        name: "Grassy Delight",
        icon: "assets/img/pixelgrassydelight.png"
    }
}

let unlockedmenu = localStorage.getItem("UnlockedMenuSave")
unlockedmenu = JSON.parse(unlockedmenu)
if (unlockedmenu === null) {
    unlockedmenu = ["leafboba", "leafboba"]

    localStorage.setItem("UnlockedMenuSave", JSON.stringify(unlockedmenu))
}

let mk = Object.keys(menu)

let names = [
    "Miki",
    "Katzi",
    "Luna",
    "Yeti",
    "Absi",
    "Mani",
    "Nuzi",
    "Jackie"
]

let name = localStorage.getItem("NpcName")
if (name === null) {
    name = names[Math.floor(Math.random() * names.length)]
    localStorage.setItem("NpcName", name)
}

console.log(name)
nn.innerText = name.toUpperCase() + " WANTS THIS"

let npcs = [
    "assets/img/pixelcat.png",
    "assets/img/pixelcat2.png",
    "assets/img/pixelbunny.png"
]

let npcimg = localStorage.getItem("NpcImage")
if (npcimg === null) {
    npcimg = npcs[Math.floor(Math.random() * npcs.length)]
    localStorage.setItem("NpcImage", npcimg)
}

console.log(npcimg)

npc.src = npcimg

let want = localStorage.getItem("WantSave")
if (want === null) {
    //want = mk[Math.floor(Math.random() * mk.length)]
    want = unlockedmenu[Math.floor(Math.random() * unlockedmenu.length)]
    localStorage.setItem("WantSave", want)
}

console.log(want)

item.src = menu[want].icon
item.title = menu[want].name

let level = Number(localStorage.getItem("LevelSave")) || 1
let plrlevel = Number(localStorage.getItem("PlrLevelSave")) || 1

pbt.innerText = "PLAY - LEVEL " + level

function leafStep() {
    leaf.style.visibility = "visible"
    leaf.style.opacity = 1
}

function whipCreamstep() {
    whip.style.visibility = "visible"
    whip.style.opacity = 1
}

function stepMilk() {
    milk.style.visibility = "visible"
    milk.style.opacity = 1
}

function ballAdd() {
    if (ballsprogress === 1) {
        let i = document.createElement("div")
        i.id = "iball1"
        i.style.position = "fixed"
        i.style.aspectRatio = "1/1"
        i.style.width = "2vw"
        i.style.backgroundColor = "#1b1616"
        i.style.top = "76vh"
        i.style.left = "45vw"
        i.style.zIndex = 100000001
        document.body.appendChild(i)
    }

    if (ballsprogress === 2) {
        let i = document.createElement("div")
        i.id = "iball2"
        i.style.position = "fixed"
        i.style.aspectRatio = "1/1"
        i.style.width = "2vw"
        i.style.backgroundColor = "#1b1616"
        i.style.top = "74vh"
        i.style.left = "53vw"
        i.style.zIndex = 100000001
        document.body.appendChild(i)
    }

    if (ballsprogress === 3) {
        let i = document.createElement("div")
        i.id = "iball3"
        i.style.position = "fixed"
        i.style.aspectRatio = "1/1"
        i.style.width = "2vw"
        i.style.backgroundColor = "#1b1616"
        i.style.top = "68vh"
        i.style.left = "47vw"
        i.style.zIndex = 100000001
        document.body.appendChild(i)
    }
}

function ballRemove() {
    document.getElementById("iball1").remove()
    document.getElementById("iball2").remove()
    document.getElementById("iball3").remove()
}

function launchLevel() {
    gate.animate([
        {top: "-101vh"},
        {top: "-1vh"}
    ], {
        duration: 600,
        easing: "ease",
        fill: "forwards"
    })
    setTimeout(function() {
        gate.animate([
        {top: "-1vh"},
        {top: "-101vh"}
    ], {
        duration: 600,
        easing: "ease",
        fill: "forwards"
    })
    }, 2000);

    setTimeout(function() {
    pbd.style.visibility = "hidden"
    npc.style.visibility = "hidden"
    header.style.visibility = "hidden"
    decor.style.visibility = "hidden"
    paperdiv.style.visibility = "hidden"
    servicebell.style.visibility = "hidden"
    note.style.visibility = "hidden"

    if (want === "leafboba") {
        glass.style.visibility = "visible"
        leafsyrup.style.visibility = "visible"
    }
    }, 1800);

    
}

function closeGame(money) {
    glass.style.visibility = "hidden"
    leaf.style.visibility = "hidden"
    leafsyrup.style.visibility = "hidden"
    whip.style.visibility = "hidden"
    balls.style.visibility = "hidden"
    milk.style.visibility = "hidden"
    pbd.style.visibility = "visible"
    cream.style.visibility = "hidden"
    paperdiv.style.visibility = "visible"
    servicebell.style.visibility = "visible"
    header.style.visibility = "visible"
    decor.style.visibility = "visible"
    npc.style.visibility = "visible"
    fill.remove()
    document.getElementById("iball1").remove()
    document.getElementById("iball2").remove()
    document.getElementById("iball3").remove()
    milk.style.opacity = 1
    balls.style.opacity = 1
    whip.style.opacity = 1
    leafsyrup.style.opacity = 1
    leaf.style.opacity = 1
    cream.style.opacity = 1

    want = unlockedmenu[Math.floor(Math.random() * unlockedmenu.length)]
    localStorage.setItem("WantSave", want)
    //

    console.log(want)
    item.src = menu[want].icon
    item.title = menu[want].name

    npcimg = npcs[Math.floor(Math.random() * npcs.length)]
    localStorage.setItem("NpcImage", npcimg)
    //
    npc.src = npcimg

    name = names[Math.floor(Math.random() * names.length)]
    localStorage.setItem("NpcName", name)
    //
    nn.innerText = name.toUpperCase() + " WANTS THIS"

    level = level + 1
    localStorage.setItem("LevelSave", level)
    pbt.innerText = "PLAY - LEVEL " + level

    setTimeout(() => {
        coins += money
        localStorage.setItem("CoinsSave", coins)

        coinsound.play()

        setTimeout(() => {
            noteplay()
        }, 200);
    }, 800);
    
}

milk.addEventListener("click", function() {
    milk.style.top = "10vh"
    milk.style.rotate = "90deg"
    milk.style.left = "40vw"

    setTimeout(() => {
        pour.play()

        let i = document.createElement("div")
        i.id = "milkliquid"
        i.style.position = "fixed"
        i.style.backgroundColor = "white"
        i.style.width = "1vw"
        i.style.height = "0vh"
        i.style.left = "50vw"
        i.style.top = "26vh"
        i.style.translate = "-50%"
        i.style.zIndex = 99999999
        document.body.appendChild(i)

        i.animate([
            {height: "0vh"},
            {height: "58vh"}
        ], {
            duration: 600,
            easing: "ease",
            fill: "forwards"
        })

        setTimeout(() => {
            fill.animate([
            {height: fill.style.height, top: fill.style.top, backgroundColor: fill.backgroundColor},
            {height: "38.2vh", top: "46vh", backgroundColor: "#9bf086"}
        ], {
            duration: 800,
            easing: "ease",
            fill: "forwards"
        })

        setTimeout(() => {
            document.getElementById("milkliquid").remove()

            milk.style.top = "65vh"
            milk.style.left = "10vw"
            milk.style.rotate = "0deg"

            setTimeout(() => {
                milk.style.opacity = 0
                milk.style.visibility = "hidden"

                whipCreamstep()
            }, 400);
        }, 1000);
        }, 600);
    }, 500);
})

function mutemusic() {
    if (mutem === "false") {
        mutem = "true"
        localStorage.setItem("MuteMusicSave", mutem)
        bm.volume = 0

        mutemb.src = "assets/img/pixelmutedbutton2.png"
    } else {
        mutem = "false"
        localStorage.setItem("MuteMusicSave", mutem)
        bm.volume = 0.2

        mutemb.src = "assets/img/pixelsoundbutton.png"
    }
}

function mutesounds() {
    if (mutes === "false") {
        mutes = "true"
        localStorage.setItem("MuteSoundsSave", mutes)
        hs.volume = 0
        cs.volume = 0
        meow.volume = 0
        bell.volume = 0
        shine.volume = 0
        shineputon.volume = 0
        pour.volume = 0
        syr.volume = 0
        whipcreams.volume = 0
        coinsound.volume = 0

        mutesb.src = "assets/img/pixelmutedbutton2.png"
    } else {
        mutes = "false"
        localStorage.setItem("MuteSoundsSave", mutes)
        hs.volume = 1
        cs.volume = 1
        meow.volume = 1
        bell.volume = 1
        shine.volume = 1
        shineputon.volume = 1
        pour.volume = 1
        syr.volume = 1
        whipcreams.volume = 1
        coinsound.volume = 1

        mutesb.src = "assets/img/pixelsoundbutton.png"
    }
}

leaf.addEventListener("mousedown", function() {
    leafpickup = true
})

leaf.addEventListener("mouseup", function() {
    leafpickup = false

    if (touch(leaf, cream)) {
        leaf.style.top = "35vh"
        leaf.style.left = "46vw"
        shineputon.play()

        setTimeout(() => {
            gate.animate([
        {top: "-101vh"},
        {top: "-1vh"}
    ], {
        duration: 600,
        easing: "ease",
        fill: "forwards"
    })
    setTimeout(function() {
        closeGame(250)

        gate.animate([
        {top: "-1vh"},
        {top: "-101vh"}
    ], {
        duration: 600,
        easing: "ease",
        fill: "forwards"
    })
    }, 2000);
        }, 300);
    }
})


whip.addEventListener("click", function() {
    whip.style.top = "10vh"
    whip.style.left = "50vw"
    whip.style.translate = "-50%"
    whip.style.rotate = "180deg"

    setTimeout(() => {
        whipcreams.play()
        setTimeout(() => {
            whipcreams.pause()
            whipcreams.currentTime = 0
        }, 500);

        cream.style.visibility = "visible"
        cream.style.opacity = 1

        setTimeout(() => {
            whip.style.top = "50vh"
            whip.style.left = "10vw"
            whip.style.rotate = "0deg"

            setTimeout(() => {
                whip.style.visibility = "visible"
                whip.style.opacity = 0

                leafStep()
            }, 400);
        }, 500);
    }, 600);
})

npc.addEventListener("click", function() {
    meow.play()
})

function servicebellc() {
    noteplay()
    bell.currentTime = 0
    bell.play()
}

function sbc() {
    cs.currentTime = 0
    cs.play()

    if (seto === false) {
        seto = true
        sdiv.style.visibility = "visible"
    } else {
        seto = false
        sdiv.style.visibility = "hidden"
    }
    
}

function sbd() {
    sb.style.scale = 0.9
}

function sbu() {
    sb.style.scale = 1.1
}

function sbe() {
    sb.style.scale = 1.1
    hs.currentTime = 0
    hs.play()

    //m.src = "assets/img/pixelpointer.png"
}

function sbl() {
    sb.style.scale = 1
    //m.src = "assets/img/pixelmouseDETAILED.png"
}

function bookc() {
    cs.currentTime = 0
    cs.play()

    if (booko === false) {
        booko = true
        bookdiv.style.visibility = "visible"
    } else {
        booko = false
        bookdiv.style.visibility = "hidden"
    }
    
}

function bookd() {
    book.style.scale = 0.9
}

function booku() {
    book.style.scale = 1.1
}

function booke() {
    book.style.scale = 1.1
    hs.currentTime = 0
    hs.play()
}

function bookl() {
    book.style.scale = 1
}

function mm(e) {
    m.style.left = e.clientX + "px"
    m.style.top = e.clientY + "px"
}

function pbdc() {
    launchLevel()
    cs.currentTime = 0
    cs.play()
}

function pbdh() {
    pbd.style.transform = "scale(1.1)"
    hs.currentTime = 0
    hs.play()
    //m.src = "../img/"
}

function pbdl() {
    pbd.style.transform = "scale(1)"
}

function pbdd() {
    pbd.style.transform = "scale(0.9)"
}

function pbdu() {
    pbd.style.transform = "scale(1.1)"
}

function pdh() {
    paperdiv.style.rotate = "-8deg"
}

function pdl() {
    paperdiv.style.rotate = "-4deg"
}

function mutembc() {
    mutemusic()
    cs.currentTime = 0
    cs.play()
}

function mutembd() {
    mutemb.style.scale = 0.9
}
function mutembu() {
    mutemb.style.scale = 1.1
}

function mutembe() {
    mutemb.style.scale = 1.1
    hs.currentTime = 0
    hs.play()
}

function mutembl() {
    mutemb.style.scale = 1
}

function mutesbc() {
    mutesounds()
    cs.currentTime = 0
    cs.play()
}

function mutesbd() {
    mutesb.style.scale = 0.9
}
function mutesbu() {
    mutesb.style.scale = 1.1
}

function mutesbe() {
    mutesb.style.scale = 1.1
    hs.currentTime = 0
    hs.play()
}

function mutesbl() {
    mutesb.style.scale = 1
}

function move(e) {
    if (ballfollow === true) {
        ball.style.left = e.clientX + "px"
        ball.style.top = e.clientY + "px"
        ball.style.translate = "-50% -50%"
    }

    if (leafpickup === true) {
        leaf.style.left = e.clientX + "px"
        leaf.style.top = e.clientY + "px"
        leaf.style.translate = "-50% -50%"
    }
}

function down() {
    if (touch(m, balls) && balls.style.visibility === "visible") {
        ballfollow = true

        ball.style.visibility = "visible"
    }
}

function up() {
    if (ballfollow === true) {
        if (touch(ball, glass)) {
            ballsprogress += 1

            ballAdd()
            if (ballsprogress === 3) {
                balls.style.opacity = 0
                balls.style.visibility = "hidden"
                ball.style.visibility = "hidden"

                stepMilk()
            }
        }

        ballfollow = false

        ball.style.visibility = "hidden"
    }
}


//function lsm(e) {
//    leafsyrup.style.transition = ""
//
//    if (lsr === true) {
//        leafsyrup.style.left =  e.clientX + "px"
//        leafsyrup.style.top =  e.clientY + "px"
//        leafsyrup.style.translate = "-50% -50%"
//    }

//}

//function lsd() {
//    lsr = true
//
//    leafsyrup.animate([
//        {rotate: "0deg"},
 //       {rotate: "180deg"}
 //   ], {
 //       duration: 300,
 //       easing: "ease",
 //       fill: "forwards"
 //   })
//}

//function lsu() {
    //lsr = false

    //leafsyrup.animate([ m
    //    {top: leafsyrup.style.top, left: leafsyrup.style.left}, m
    //    {top: "50vh", left: "10vw"} m
    //], {
    //    duration: 300, m
    //    easing: "ease", m
   //     fill: "forwards" m
    //}) m

    //leafsyrup.animate([
    //    {rotate: "180deg"},
    //    {rotate: "0deg"}
    //], {
    //    duration: 300,
    //    easing: "ease",
    //    fill: "forwards"
    //})

    //leafsyrup.style.transition = "all 0.3s ease"

    //leafsyrup.style.top = "70vh"
    //leafsyrup.style.left = "10vw"
//}

let clicklsc = false

function lsc() {
    if (clicklsc === true) {return}
    clicklsc = true

    leafsyrup.style.top = "10vh"
    leafsyrup.style.left = "50vw"
    leafsyrup.style.translate = "-50%"
    leafsyrup.style.rotate = "180deg"



    setTimeout(function() {

        function drop() {
            let ele = document.createElement("div")
            ele.style.position = "fixed"
            ele.style.top = "20vh"
            ele.style.left = "50vw"
            ele.style.translate = "-50%"
            ele.style.backgroundColor = "#119f49"
            ele.style.width = "2vw"
            ele.style.height = "5vh"
            ele.style.zIndex = 100000000

            syr.currentTime = 0
            syr.play()

        document.body.appendChild(ele)

            ele.animate([
            {top: "20vh"},
            {top: "70vh"}
        ], {
            duration: 200,
            easing: "ease",
            fill: "forwards"
        })

        ele.animate([
            {height: "5vh"},
            {height: "13vh"}
        ], {
            duration: 100,
            easing: "ease",
            fill: "forwards"
        })

        setTimeout(() => {
            ele.animate([
            {height: "13vh", opacity: 1},
            {height: "1vh", opacity: 0}
        ], {
            duration: 200,
            easing: "ease",
            fill: "forwards"
        })
        }, 200);

        setTimeout(() => {
            ele.remove()
        }, 200);
        }

        drop()

        setTimeout(() => {
            drop()
        }, 100);

        fill = document.createElement("div")
        fill.style.position = "fixed"
        fill.style.backgroundColor = "#119f49"
        fill.style.width = "17vw"
        fill.style.top = "82.2vh"
        fill.style.left = "50vw"
        fill.style.height = "2vh"
        fill.style.translate = "-50%"
        fill.style.zIndex = 100000000
        document.body.appendChild(fill)

        setTimeout(() => {
            leafsyrup.style.top = "50vh"
            leafsyrup.style.left = "10vw"
            leafsyrup.style.rotate = "0deg"

            setTimeout(() => {
                leafsyrup.style.opacity = 0
                leafsyrup.style.visibility = "hidden"
            }, 400);

            setTimeout(() => {
                balls.style.visibility = "visible"
            }, 1000);
        }, 300);

    }, 400);
}

setTimeout(function() {
    bm.play()
}, 100)

setInterval(function() {
    coint.innerText = coins 
    pbt.innerText = "PLAY - LEVEL " + level 
}, 100);
