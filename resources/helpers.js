function convertHexValueToDecimal(hexValue) {
    return parseInt(hexValue, 16)
}

function hexCodeToRGB(...args) {
    let hexCode = args[0]
    let r = convertHexValueToDecimal(hexCode.substring(1, 3))
    let g = convertHexValueToDecimal(hexCode.substring(3, 5))
    let b = convertHexValueToDecimal(hexCode.substring(5, 7))
    if(args.length == 1) return `${r}, ${g}, ${b}`
    else
    {
        return [r, g, b]
    }
}

async function checkAspectRatio(){
    let width = window.innerWidth
    let height = window.innerHeight
    if(width/height < 0.65){
        if(document.getElementById('aspectRatioBlocker') == null) return
        document.getElementById('aspectRatioBlocker').style.display = 'flex'
        await wait(300)
        document.getElementById('aspectRatioBlocker').classList.remove('shrink')
    }else{
        if(document.getElementById('aspectRatioBlocker') == null) return
        document.getElementById('aspectRatioBlocker').classList.add('shrink')
        await wait(300)
        document.getElementById('aspectRatioBlocker').style.display = 'none'
    }
}

checkAspectRatio()

setInterval(checkAspectRatio, 500)

function extractSetting(settingName) {
    let settingsLoad = localStorage.getItem('swcsettings')
    settingsLoad = JSON.parse(settingsLoad)
    return settingsLoad[settingsLoad.indexOf(settingName) + 1]
}

async function closeMenu(event){
    window.contextMenuActive = false

    console.log("Closing menu")
    console.log(event)
    document.getElementById('contextMenu').classList.add('small')
    await wait(300)
    document.getElementById('contextMenu').remove()
}

async function closeMenuOnEsc(event){
    if(event.key == 'Escape'){
        closeMenu(event)
    }
}

async function closeMenuOnMouse(event){
    let contextMenu = document.getElementById('contextMenu')
    let openers = document.querySelectorAll('.contextMenuOpen')

    if(contextMenu == null) return
    if(contextMenu.contains(event.target)) return

    if(event.target.classList.contains('contextMenuOpen')){
        return
    }

    if(event.target.parentElement !== null && event.target.parentElement.classList.contains('contextMenuOpen')){
        return
    }

    closeMenu(event)
}


function showInfoSlides() {
    console.log(window.currentMenu)
    let sourcename = window.currentMenu
    if(window.currentMenu.includes("Settings")){
        sourcename = "Settings"
    }
    let infoSlides = new InfoSlides("resources/info/json/" + sourcename + "/slides.json")
    infoSlides.render()
}

function resetTheme(){
    if(!confirm("Are you sure you want to reset the theme? This will reset all settings to their default values.")){
        return
    }
    let settingsLoad = localStorage.getItem('swcsettings')
    settingsLoad = JSON.parse(settingsLoad)

    settingsLoad.splice([settingsLoad.indexOf("Dark Elements")], 2)

    settingsLoad.splice([settingsLoad.indexOf("Light Elements")], 2)

    settingsLoad.splice([settingsLoad.indexOf("Somewhat Bright Elements")], 2)

    console.log(settingsLoad.indexOf("Background Image/Color"))

    settingsLoad.splice([settingsLoad.indexOf("Background Image/Color")], 2)

    localStorage.setItem('swcsettings', JSON.stringify(settingsLoad))
    location.reload()
}

function resetAllFooters(){
    document.querySelectorAll('.footerButton')
        .forEach(element => {
            if(element.classList.contains('deny')){
                element.classList.remove('deny');
            }
        })
}


async function typeMenuName(...args){
    document.querySelectorAll('.footerButton').forEach(element => {
        element.classList.add('deny')
    })
    window.denySettingMovement = true
    let name = ''
    document.getElementById('topHeader').textContent = '...'
    let nameCache = window.currentMenu
    for(let i = 0;i < nameCache.length;i++){
        name += nameCache[i]
        await wait(45)
        document.getElementById('topHeader').textContent = name
    }
    window.denySettingMovement = false
    console.log(args)
        document.querySelectorAll('.footerButton').forEach(element => {
            element.classList.remove('deny')
        })
}

setInterval(() => {
    let settingsLoad = localStorage.getItem('swcsettings')
    settingsLoad = JSON.parse(settingsLoad)

    let darkElements = settingsLoad[settingsLoad.indexOf("Dark Elements") + 1]
    darkElements = hexCodeToRGB(darkElements, 1)

    let textColor = []

    darkElements.forEach((element, index) => {
        element = 255 - element
        textColor[index] = element
    })

    let avg = 0

    textColor.forEach((element, index) => {
        avg += element
    })

    avg = avg / 3

    document.getElementsByClassName('mainTextOverride')[0].style.color = `rgb(${avg}, ${avg}, ${avg})`

    // console.log(darkElements)
}, 1
)