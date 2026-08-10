let m = document.getElementById("mouseicon")
let pbd = document.getElementById("pbd")
let pb  = document.getElementById("pb")
let pbt  = document.getElementById("pbt")

let header = document.getElementById("header")

let milk = document.getElementById("milk")

let decor = document.getElementById("pp")

let paperdiv = document.getElementById("paperdiv")

let note = document.getElementById("note")

let cup = document.getElementById("cup")
let wb = document.getElementById("waterboiler")
let boilp = document.getElementById("boilprogress")
let bpf = document.getElementById("bpf")

let lh = document.getElementById("leafherbs")
let lhgrab = false

let wbcb = false
let boildone = false

let sb = document.getElementById("settings")
let sdiv = document.getElementById("settingsdiv")
let spaper = document.getElementById("papersettings")

let seto = false

let book = document.getElementById("book")
let bookdiv = document.getElementById("recipediv")

let booko = false

let clicklsc = false

let glass = document.getElementById("glass")
let leafsyrup = document.getElementById("leafsyrup")

let nn = document.getElementById("nn")

let npc = document.getElementById("npc")

let spoon = document.getElementById("spoon")

let spoongrab = false
let spoonprogress = 0
let spoondone = false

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
let done = document.getElementById("done")
let boiling = document.getElementById("boilingwater")
let stir = document.getElementById("stir")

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

let unlockdiv = document.getElementById("unlockdiv")
let iconunlock = document.getElementById("iconunlock")
let unlockb = document.getElementById("unlockb")
let uimg = document.getElementById("uimg")
let ut = document.getElementById("ut")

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
    done.volume = 1
    boiling.volume = 1
    stir.volume = 1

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
    done.volume = 0
    boiling.volume = 0
    stir.volume = 0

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
        icon: "assets/img/pixelleafteav2.png"
    },

    grassydelight: {
        name: "Grassy Delight",
        icon: "assets/img/pixelgrassydelight.png"
    }
}

let unlockedmenu = localStorage.getItem("UnlockedMenuSave")
unlockedmenu = JSON.parse(unlockedmenu)
if (unlockedmenu === null) {
    unlockedmenu = ["leafboba"]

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

if (level >= 10 && !unlockedmenu.includes("leaftea")) {
    openUnlockFor("leaftea")
}

function unlock(uitem) {
    unlockedmenu.push(uitem)
    localStorage.setItem("UnlockedMenuSave", JSON.stringify(unlockedmenu))

    setTimeout(() => {
        unlockdiv.style.visibility = "hidden"
    }, 200);
    
}

function openUnlockFor(uitem) {
    let i = menu[uitem]

    iconunlock.src = i.icon
    iconunlock.style.left = "50vw"
    iconunlock.style.top = "50vh"
    iconunlock.style.translate = "-50% -50%"

    unlockdiv.style.visibility = "visible"
}

function teaBagStep() {
    lh.style.visibility = "visible"
    lh.style.opacity = 1
}

function spoonStep() {
    spoon.style.visibility = "visible"
    spoon.style.opacity = 1
}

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
    
    if (want === "leaftea") {
        cup.style.visibility = "visible"
        wb.style.visibility = "visible"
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
    note.style.visibility = "visible"
    spoon.style.visibility = "hidden"
    lh.style.visibility = "hidden"
    cup.style.visibility = "hidden"
    let i1 = fill
    let i2 = document.getElementById("iball1")
    let i3 = document.getElementById("iball2")
    let i4 = document.getElementById("iball3")

    if (i1) {
        i1.remove()
    }

    if (i2) {
        i2.remove()
    }

    if (i3) {
        i3.remove()
    }

    if (i4) {
        i4.remove()
    }

    milk.style.opacity = 1
    balls.style.opacity = 1
    whip.style.opacity = 1
    leafsyrup.style.opacity = 1
    leaf.style.opacity = 1
    cream.style.opacity = 1
    wb.style.opacity = 1
    spoon.style.top = "60vh"
    spoon.style.left = "10vw"
    spoon.style.rotate = "-90deg"
    lh.style.top = "70vh"
    lh.style.left = "10vw"

    spoonprogress = 0

    leaf.style.top = "70vh"
    leaf.style.left = "10vw"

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

    clicklsc = false
    ballsprogress = 0

    level = level + 1
    localStorage.setItem("LevelSave", level)
    pbt.innerText = "PLAY - LEVEL " + level

    wbcb = false
    boildone = false

    setTimeout(() => {
        coins += money
        localStorage.setItem("CoinsSave", coins)

        spoondone = false

        coinsound.play()

        setTimeout(() => {
            noteplay()
            bell.play()
        }, 200);

        setTimeout(() => {
            if (level === 10 && !unlockedmenu.includes("leaftea")) {
                openUnlockFor("leaftea")
            }
        }, 400);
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
        done.volume = 0
        boiling.volume = 0
        stir.volume = 0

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
        done.volume = 1
        boiling.volume = 1
        stir.volume = 1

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
    meow.currentTime = 0
    meow.play()
})

wb.addEventListener("click", function() {
    if (wbcb === false) {
        wbcb = true
        boiling.play()
        boilp.style.visibility = "visible"
        bpf.animate([
            {top: bpf.style.top, height: bpf.style.height},
            {top: "0%", height: "100%"}
        ], {
            duration: 5000,
            easing: "ease",
            fill: "forwards"
        })

        setTimeout(() => {
            boiling.pause()
            boiling.currentTime = 0
            done.play()
            boildone = true
        }, 5000);
    }

    if (boildone === true) {
        wb.style.top = "10vh"
        wb.style.left = "57vw"
        wb.style.rotate = "-90deg"

        boilp.style.visibility = "hidden"
        bpf.style.top = "100%"
        bpf.style.height = "0%"

        setTimeout(() => {
            pour.play()
            let i = document.createElement("div")
            i.id = "boilingwaterliquid"
            i.style.position = "fixed"
            i.style.width = "2vw"
            i.style.backgroundColor = "#62a2ab"
            i.style.opacity = 0.5
            i.style.top = "48vh"
            i.style.left = "50vw"
            i.style.translate = "-50%"
            i.style.zIndex = 999999999
            document.body.appendChild(i)
            i.animate([
                {height: "0vh"},
                {height: "25vh"}
            ], {
                duration: 600,
                easing: "ease",
                fill: "forwards"
            })

            setTimeout(() => {
                fill = document.createElement("div")
                fill.style.position = "fixed"
                fill.style.backgroundColor = "#62a2ab"
                fill.style.width = "7vw"
                fill.style.height = "5vh"
                fill.style.opacity = 0
                fill.style.left = "50vw"
                fill.style.top = "67.5vh"
                fill.style.translate = "-50%"
                fill.style.zIndex = 1999999999
                document.body.appendChild(fill)

                fill.animate([
                    {opacity: 0},
                    {opacity: 0.5}
                ], {
                    duration: 600,
                    easing: "ease",
                    fill: "forwards"
                })

                setTimeout(() => {
                    document.getElementById("boilingwaterliquid").remove()
                    wb.style.top = "40vh"
                    wb.style.left = "80vw"
                    wb.style.translate = "-50% -10%"
                    wb.style.rotate = "0deg"

                    setTimeout(() => {
                        wb.style.visibility = "hidden"
                        wb.style.opacity = 0

                        teaBagStep()
                    }, 400);
                }, 700);
            }, 600);
            
        }, 400);
    }
})

spoon.addEventListener("mousedown", function() {
    spoongrab = true
    spoon.style.rotate = "0deg"
})

spoon.addEventListener("mouseup", function() {
    spoongrab = false
    spoon.style.rotate = "-90deg"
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

    if (lhgrab === true) {
        lh.style.left = e.clientX + "px"
        lh.style.top = e.clientY + "px"
        lh.style.translate = "-50% -50%"
    }

    if (spoongrab === true) {
        spoon.style.left = e.clientX + "px"
        spoon.style.top = e.clientY + "px"
        spoon.style.translate = "-50% -20%"

        if (touch(spoon, cup)) {
            spoonprogress = spoonprogress + 1
            stir.play()
        } else {
            stir.pause()
            stir.currentTime = 0
        }

        if (spoonprogress >= 500) {
            if (spoondone === false) {
                spoondone = true
                spoongrab = false

                stir.pause()
                stir.currentTime = 0
                
            gate.animate([
                {top: "-101vh"},
                {top: "-1vh"}
            ], {
                duration: 600,
                easing: "ease",
                fill: "forwards"
            })
            setTimeout(function() {
                closeGame(350)

                gate.animate([
                {top: "-1vh"},
                {top: "-101vh"}
            ], {
                duration: 600,
                easing: "ease",
                fill: "forwards"
            })
            }, 2000);

            }
            
        }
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

unlockb.addEventListener("click", function() {
    if (level >= 10) {
        if (!unlockedmenu.includes("leaftea")) {
            unlock("leaftea")

            shine.play()

            unlockdiv.style.visibility = "hidden"
        }
    }
})

unlockb.addEventListener("mouseenter", function() {
    unlockb.style.scale = 1.1
})

unlockb.addEventListener("mouseleave", function() {
    unlockb.style.scale = 1
})

unlockb.addEventListener("mousedown", function() {
    unlockb.style.scale = 0.9
})

unlockb.addEventListener("mouseup", function() {
    unlockb.style.scale = 1.1
})

lh.addEventListener("mousedown", function() {
    lhgrab = true
})

lh.addEventListener("mouseup", function() {
    lhgrab = false

    if (touch(lh, cup)) {
        lh.style.visibility = "hidden"

        fill.animate([
            {backgroundColor: fill.style.backgroundColor},
            {backgroundColor: "#389a35"}
        ], {
            duration: 400,
            easing: "ease",
            fill: "forwards"
        })

        setTimeout(() => {
            spoonStep()
        }, 600);
    }
})

setTimeout(function() {
    bm.play()
}, 100)

setInterval(function() {
    coint.innerText = coins 
    pbt.innerText = "PLAY - LEVEL " + level 

    bm.play()
}, 100);
