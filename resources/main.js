window.currentMenu = 'SwiftClass'
window.contextMenuActive = false

window.swiftClassVersion = "1.0.0-release"

document.getElementById("branding1").textContent += " " + window.swiftClassVersion

if(localStorage.getItem('swcsettings') == null) localStorage.setItem('swcsettings',
    '[]'
)

if(localStorage.getItem('swcClasses') == null) localStorage.setItem(
    'swcClasses',
    '[]'
)

window.SwiftClassPage = document.getElementById('baseContent').innerHTML
window.caSubMenu = 'Classes'

function EightBitHexToDecimal(value){
    valueList = [
        '0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'
    ]

    let convert = [
        valueList.indexOf(value.toUpperCase()[0]),
        valueList.indexOf(value.toUpperCase()[1]),
    ]

    let value1 = convert[0] * 16
    let value2 = convert[1]
    return value1 + value2
}

async function quickWrap() {

    let settingsList = await fetch('resources/settings/list.json')
    let settingsJSON = await settingsList.json()
    let allHeaders = []


    for (let setting of settingsJSON) {
        if (typeof setting.header != 'undefined' && !allHeaders.includes(setting.header)) {
            allHeaders.push(setting.header)
        }
    }

    let settingsLoad = localStorage.getItem('swcsettings')

    settingsLoad = JSON.parse(settingsLoad)

    console.log(settingsJSON)

    settingsJSON.forEach((element) => {

        if (!settingsLoad.includes(element.name)) {
            settingsLoad.push(element.name)
            settingsLoad.push(element.value)
            localStorage.setItem('swcsettings', JSON.stringify(settingsLoad))
        }
    })
}

quickWrap().then(() => {
    try{
        const root = document.documentElement;
        console.log("dark setting" + extractSetting('Dark Elements'))
        root.style.setProperty('--c1', hexCodeToRGB(extractSetting('Dark Elements')));
        root.style.setProperty('--c2', hexCodeToRGB(extractSetting('Somewhat Bright Elements')));
        root.style.setProperty('--c3', hexCodeToRGB(extractSetting('Light Elements')));
    }catch(e){
        console.warn(e)
    }

    let backgroundImageURL = extractSetting('Background Image/Color')
        if(backgroundImageURL.charAt(0) == "#"){
            document.body.style.backgroundImage = 'none'
            document.body.style.backgroundColor = backgroundImageURL
        }
        else
        {
            if(backgroundImageURL !== ""){
                document.body.style.backgroundImage = 'url("' + backgroundImageURL + '")'
            }
            else
            {
                document.body.style.backgroundImage = 'url("./resources/defaultbg.png")'
            }
        }
})

console.log(localStorage.getItem('swcsettings'))

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

if(localStorage.getItem('swcFirstTime') == null) {
    localStorage.setItem('swcFirstTime', 'true')
    let welcomeSlides = new InfoSlides("resources/info/json/SwiftClass/slides.json")
    welcomeSlides.render()
}

window.denySettingMovement = false

if(localStorage.getItem('swcsettings') == null) localStorage.setItem('swcsettings',
    '[]'
)

document.querySelector('.footerButton').classList.add('deny')

const menu = new RadialMenu({
    parent: document.getElementById('container'),
    size: 200,
    closeOnClick: true,
    menuItems: [
        { id: 'Classes', title: 'Classes' },
        {id: 'Agendas', title: 'Agendas'},
        { id: 'Links', title: 'Links' },
        { id: 'Settings', title: 'Settings' },
        { id: 'SwiftClass', title: 'Home' },
        { id: 'About this Page', title: 'About'}
    ],
    onClick: async function(item) {
        if(item.id == 'About this Page'){
            showInfoSlides()
            return
        }
    if(window.denySettingMovement) return
      window.currentMenu = item.id
        if(!window.denySettingMovement){
            window.denySettingMovement = true
            updateMenus()
            resetAllFooters()
            let prettyHeader = ''
            if(window.currentMenu == 'SwiftClass'){
                prettyHeader = 'Home'
            }else if(window.currentMenu.includes('Settings')){
                prettyHeader = 'Settings'
            }
            else{
                prettyHeader = window.currentMenu
            }
            document.querySelectorAll('.footerButton').forEach(element => {
                if(element.textContent == prettyHeader){
                    element.classList.add('deny')
                }
            })
        }
    }
  });

window.settingHeaderType = ""

window.openedStatus = false

window.mousePosition = [window.innerWidth / 2, window.innerHeight / 2];

document.addEventListener('mousemove', (event) => {
    window.mousePosition = [event.clientX, event.clientY]
    if(!window.openedStatus){
    document.getElementById('container').style.left = String(window.mousePosition[0] - 1100) + 'px'
    document.getElementById('container').style.top = String(window.mousePosition[1] - 1100) + 'px'
    }
});

document.addEventListener('click', async (event) => {
    if(window.openedStatus && !document.getElementById('container').contains(event.target)){
        menu.close()
    }
});


window.addEventListener("keyup", async (event) => {
    if(event.keyCode === 32 && event.target == document.body){
        if(!openedStatus){
        event.preventDefault()
        // console.log("Opening menu")
        // console.log(window.mousePosition)

        window.openedStatus = true

        document.getElementById('container').style.left = String(window.mousePosition[0] - 110) + 'px'
        document.getElementById('container').style.top = String(window.mousePosition[1] - 105) + 'px'

        menu.open()

        await wait(300)

    }
    else
    {
        menu.close()
    }
}
})

window.addEventListener("mouseup", async (event) => {
    if(event.button == 2){
        if(!openedStatus){
            // event.preventDefault()
            // console.log("Opening menu")
            // console.log(window.mousePosition)

            window.openedStatus = true

            document.getElementById('container').style.left = String(window.mousePosition[0] - 110) + 'px'
            document.getElementById('container').style.top = String(window.mousePosition[1] - 105) + 'px'

            menu.open()

            await wait(300)

        }
        else
        {
            menu.close()
        }
    }
})

window.addEventListener('keydown', function(e) {
  if (e.keyCode === 32 && e.target === document.body) {
    e.preventDefault();
  }
});

let aspectRatioBlocker = document.createElement('div')
aspectRatioBlocker.classList.add('aspectRatioBlocker')
aspectRatioBlocker.classList.add('shrink')
aspectRatioBlocker.id = 'aspectRatioBlocker'
aspectRatioBlocker.style.display = 'none'
aspectRatioBlocker.style.zIndex = '99'
document.body.appendChild(aspectRatioBlocker)

let blockerText = document.createElement('span')
blockerText.textContent = 'Please make sure you are using SwiftClass on a 16:9 (widescreen) window. It won\'t properly work otherwise!'
blockerText.classList.add('blockerText')
aspectRatioBlocker.appendChild(blockerText)

async function updateMenus(...args) {

    if(args[0] !== undefined)
    {
        console.log(args[0])
    }

    window.classPeriods = extractSetting('Number of Available Periods')

    for(let i = 0; i < window.classPeriods; i++){
        let classes = JSON.parse(localStorage.getItem('swcClasses'))
        if(classes[i] == null) classes[i] = {}
        localStorage.setItem('swcClasses', JSON.stringify(classes))
    }

    try {
        let visitedMenus = JSON.parse(localStorage.getItem('visitedMenus'))

        if (visitedMenus == null) {
            visitedMenus = []
            localStorage.setItem('visitedMenus', JSON.stringify(visitedMenus))
        }

        if (!visitedMenus.includes(window.currentMenu)) {
            if (!window.currentMenu.includes('-')) {
                visitedMenus.push(window.currentMenu)
                localStorage.setItem('visitedMenus', JSON.stringify(visitedMenus))
                console.log("New menu visited: " + window.currentMenu)
                showInfoSlides("./resources/info/json/" + window.currentMenu)
            } else {
                if (!window.currentMenu.includes('Settings')) {
                    visitedMenus.push('Settings')
                    localStorage.setItem('visitedMenus', JSON.stringify(visitedMenus))
                    console.log("New menu visited: Settings")
                }
            }
        }

        if (document.querySelector('.openSlidesButton') != null) {
            document.querySelector('.openSlidesButton').remove()
        }

        if (document.getElementById('reloadButton') !== null) {
            document.getElementById('reloadButton').remove()
        }

        let prettyHeader = ''
        if (window.currentMenu == 'SwiftClass') {
            prettyHeader = 'Home'
        } else if (window.currentMenu.includes('Settings')) {
            prettyHeader = 'Settings'
        } else {
            prettyHeader = window.currentMenu
        }

        document.title = 'SwiftClass - ' + prettyHeader

        let baseContent = document.getElementById('baseContent')
        console.log("Updating menus")
        baseContent.classList.add('smallProp')
        typeMenuName(false)

        await wait(300)

        document.getElementById('baseContent').innerHTML = ''

        if (baseContent.classList.contains('classesGrid')) {
            baseContent.classList.remove('classesGrid')
        }
    }catch (e){
        console.warn(e)
    }

    if(baseContent.classList.contains('linksGrid')) baseContent.classList.remove('linksGrid')
    if(baseContent.classList.contains('agendasGrid')) baseContent.classList.remove('agendasGrid')

    console.log("Updating menus ", window.currentMenu)
    baseContent.style.overflowY = 'none'
    if(args[0] == undefined) {
        switch (window.currentMenu) {
            case 'SwiftClass':
                homeGen()
                break;
            case 'Settings':
                settingsGen()
                break;
            case 'Classes':
                classGen()
                break;
            case 'Links':
                linksGen()
                break;
            case 'Agendas':
                agendasGen()
                break;
        }
    }
    else{
       if(args[0] == 'forcelinks'){
           window.currentMenu = 'Links'
           linksGen()
           typeMenuName(true)
       }
       console.warn(args[0])
       if(typeof args[0] == 'object'){
            if(args[0].relatedMenu == 'Links'){
                window.currentMenu = 'Links'
                linksGen(args[0])
            }
            if(args[0].relatedMenu == 'Notes'){
                window.currentMenu = 'Classes'
                classGen(args[0])
            }
       }
    }

    baseContent.classList.remove('smallProp')
}

window.addEventListener('contextmenu', (event) => {
    event.preventDefault()
})

let buttons = document.querySelectorAll(".footerButton")

buttons.forEach((element) => {
    if(window.denySettingMovement) return
    element.addEventListener('click', (event) => {
        if(element.classList.contains('scriptOverride')){
            return
        }
        if(event.currentTarget.classList.contains('deny')) return
        let selfName = event.currentTarget.textContent.trim()
        if(selfName == 'Home')
        {
            window.currentMenu = 'SwiftClass'
            if(!window.denySettingMovement){
                window.denySettingMovement = true
                updateMenus()
            }
        }
        else{
            window.currentMenu = selfName
            if(!window.denySettingMovement){
                window.denySettingMovement = true
                updateMenus()
            }
        }
        resetAllFooters()
        event.currentTarget.classList.add('deny')
    })
})

setInterval(() => {
    let dateObj = new Date()
    let hrs = dateObj.getHours()
    let type = 'AM'
    if(hrs > 12){
        hrs -= 12
        type = 'PM'
    }
    if(hrs == 0){
        hrs = 12
        type = 'AM'
    }

    let mins = String(dateObj.getMinutes())
    if(mins.length == 1) mins = '0' + mins

    let secs = String(dateObj.getSeconds())
    if(secs.length == 1) secs = '0' + secs

    let completeTime = `${hrs}:${mins}:${secs} ${type}`

    document.getElementById('timeTicker').textContent = completeTime
    if(window.currentMenu == 'Agendas'){
        try {document.getElementById('timeHeader').textContent = "It's currently "  + completeTime + "."}
        catch(e) {console.warn("Time ticker err: " + e)}
    }

    // document.title = 'SwiftClass - ' + completeTime
}, 100);

updateMenus()

document.querySelectorAll('.footerAnim').forEach(async (element) => {
    element.style.opacity = '0'
})

document.querySelectorAll('.footerAnim').forEach(async (element, index) => {
    setTimeout(() => {
        element.style.opacity = '1'
    }, 100 * index + 1)
})
