async function agendasGen(){

    if(localStorage.getItem('swcAgendas') === null) {
        localStorage.setItem('swcAgendas', JSON.stringify([
            [],
            [],
            [],
            [],
            [],
            [],
            [],
            [],
            [],
            [],
            [],
            [], // classes ^
            [] // general purpose
        ]))
    }

    let baseContent = document.getElementById('baseContent')
    baseContent.classList.add('agendasGrid')

    let headersLine = document.createElement('div')
    let contentsLine = document.createElement('div')

    headersLine.classList.add('timeSect')

    baseContent.appendChild(headersLine)
    baseContent.appendChild(contentsLine)

    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    let fitter = document.createElement('div')
    fitter.classList.add('fitCt')
    headersLine.appendChild(fitter)

    let todayHeader = document.createElement('div')
    todayHeader.classList.add('todayHeader')
    todayHeader.textContent = `Today is ${days[new Date().getDay()]}, ${months[new Date().getMonth()]} ${new Date().getDate()}, ${new Date().getFullYear()}.`
    fitter.appendChild(todayHeader)

    let timeHeader = document.createElement('div')
    timeHeader.classList.add('timeHeader')
    timeHeader.id = 'timeHeader'
    fitter.appendChild(timeHeader)

    let overview = document.createElement('div')
    overview.classList.add('agendasOverview')
    headersLine.appendChild(overview)

    let exampleText = document.createElement('div')

    // finding all total agenda items saved

    let totalAgendaItems = 0

    JSON.parse(localStorage.getItem('swcAgendas')).forEach(item => {
        item.forEach(taskOrEvent => {
            totalAgendaItems += 1
            }
        )
    })

    // now let's find how many are needed within 3 days

    let startDate = new Date();
    let endDate = new Date();
    endDate.setDate(startDate.getDate() + 3)

    let passingObjects = []

    JSON.parse(localStorage.getItem('swcAgendas')).forEach(item => {
        item.forEach(taskOrEvent => {
            let itemDate = new Date(taskOrEvent.date + "T" + taskOrEvent.time + ":00")
            if(itemDate >= startDate && itemDate <= endDate){
                if(taskOrEvent.type == 'Task') passingObjects.push(taskOrEvent)
            }
        })
    })

    exampleText.innerHTML = `<span>${totalAgendaItems} total items saved</span><br><strong>${passingObjects.length} task(s) due within 3 days</strong>`
    overview.appendChild(exampleText)

    contentsLine.classList.add('plannerSect')

    // Basic planner stuff that i'll procrastinate on

    let leftAligner = document.createElement('div')
    leftAligner.classList.add('leftAligner')
    contentsLine.appendChild(leftAligner)

    let controlBar = document.createElement('div')
    controlBar.classList.add('agendasControlBar')
    controlBar.id = 'controlBar'
    leftAligner.appendChild(controlBar)

    let leftSect = document.createElement('div')
    leftAligner.appendChild(leftSect)

    leftSect.classList.add('leftSect')

    let rightSect = document.createElement('div')
    contentsLine.appendChild(rightSect)
    rightSect.classList.add('rightSect')

    let addItemButton = document.createElement('div')
    addItemButton.classList.add('addItemButton')
    addItemButton.id = 'addItemButton'
    addItemButton.classList.add('contextMenuOpen')
    addItemButton.innerHTML = `<div style="text-align: center" " "><span style="font-size: clamp(2px, 5vw, 123px)">+</span><br><span>Add Task /<br>Event</span></div>`

    let jumper = document.createElement('div')
    jumper.classList.add('agendaJumpTool')

    let jumpText = document.createElement('div')
    jumpText.classList.add('agendaJumpText')
    jumpText.textContent = "Jump To Date: "
    jumper.appendChild(jumpText)

    let jumpInput = document.createElement('input')
    jumpInput.classList.add('agendaJumpInput')
    jumpInput.type = "date"
    jumpInput.id = "jumpInput"
    jumpText.appendChild(jumpInput)

    jumpInput.addEventListener('click', (event) => {
        event.stopPropagation()
    })

    jumpInput.addEventListener('change', () => {
        jumpText.dataset.date = jumpInput.value
    })

    jumpText.addEventListener('click', () => {
        if(jumpText.dataset.date == undefined){
            alert("Please select a date to jump to.")
            return
        }

        let dates = []

        leftSect.querySelectorAll('.todayElement').forEach((element) => {dates.push(element.id)})
        target = new Date(jumpText.dataset.date + "T00:00:00")

        let closest = dates.reduce((a, b) => Math.abs(new Date(a) - target) < Math.abs(new Date(b) - target) ? a : b);

        document.getElementById(closest).scrollIntoView({behavior: "smooth"})

    })

    addItemButton.addEventListener('click', () => {
        getResultsFromContextMenu(["name", "eventType", "subjectOfChoice", 'date', 'time'], "Create new Task or Event", ["", "", "", "", ""]).then(
            (data) => {

                let targetPeriod = 0

                if(typeof data[2] == 'number'){
                    targetPeriod = data[2]
                }
                else if(data[2] !== "General Purpose" && data[2] != null){
                    JSON.parse(localStorage.getItem('swcClasses')).forEach((item, index) => {
                        if(item.name == data[2]){
                            targetPeriod = index
                        }
                    })
                }
                else{
                    targetPeriod = 12
                }

                let jsonRead = JSON.parse(localStorage.getItem("swcAgendas"))

                jsonRead[targetPeriod].push(
                    {
                        name: data[0],
                        type: data[1],
                        date: data[3],
                        time: data[4]
                    }
                )

                localStorage.setItem("swcAgendas", JSON.stringify(jsonRead))

                updateMenus()
            }
        )
    })

    addItemButton.querySelectorAll("*").forEach((element) => {element.classList.add('contextMenuOpen')})

    let label = document.createElement('div')
    label.classList.add('agendasControlBarText')
    label.textContent = "Select a time range (includes both past and future): "
    controlBar.appendChild(label)

    rightSect.appendChild(addItemButton);

  ["1 Day", "1 Week", "2 Weeks", "30 Days", "180 Days", "All Time"].forEach(type => {
        let clickable = document.createElement('div')
        clickable.classList.add('agendasControlButton')

        clickable.id = 'clickable-' + type

        clickable.textContent = type

        controlBar.appendChild(clickable)

        clickable.addEventListener("click", (event) => {

            window.dateRange = event.currentTarget.textContent

            document.getElementById('dateRange').textContent = "Agenda Range: " + event.currentTarget.textContent + ", both before and after today."
            placeAgendaItems()

        })

    })

    controlBar.appendChild(jumper)

    // Are we excited? LKJASLDIOQWDJQWDAJSOLIDJQWIO AGENDAS OIJQAWOIDQJDJQOIDQWJ YEAHHHHHHHHHHH IOQWJDQWIOQDJQWIODI D WOOO

    let mainHead = document.createElement('div')
    mainHead.classList.add('agendasStickHeader')
    leftSect.appendChild(mainHead)

    let rangeHeader = document.createElement('span')
    rangeHeader.classList.add('agendaRange')
    rangeHeader.id = 'dateRange'

    let lineBreak = document.createElement('div')
    lineBreak.classList.add('lineBreak')
    lineBreak.style.height = '0.4vmin'

    mainHead.appendChild(rangeHeader)
    mainHead.appendChild(lineBreak)

    window.dateRange = '1 Day'

    rangeHeader.textContent = "Agenda Range: 1 Day, both before and after today"
    placeAgendaItems()

}

async function placeAgendaItems(){

    let leftSect = document.getElementsByClassName('leftSect')[0]

    leftSect.innerHTML = ""

    let mainHead = document.createElement('div')
    mainHead.classList.add('agendasStickHeader')
    leftSect.appendChild(mainHead)

    let rangeHeader = document.createElement('span')
    rangeHeader.classList.add('agendaRange')
    rangeHeader.id = 'dateRange'

    let lineBreak = document.createElement('div')
    lineBreak.classList.add('lineBreak')
    lineBreak.style.height = '0.4vmin'

    mainHead.appendChild(rangeHeader)
    mainHead.appendChild(lineBreak)

    rangeHeader.textContent = "Agenda Range: " + window.dateRange + ", both before and after today."
    if(window.dateRange == "All Time") rangeHeader.textContent = "Agenda Range: All Time"

    // Start by creating list of all classes

    allClasses = []

    JSON.parse(localStorage.getItem('swcClasses')).forEach(item => {

        if(item.name !== undefined){

            allClasses.push(item.name)

        }

    })

    allClasses.push('General Purpose')

    let jsonRead = JSON.parse(localStorage.getItem('swcAgendas'))

    let todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0)
    let endDate = new Date();

    switch(window.dateRange){
        case "1 Day":
        {
            endDate.setDate(todayDate.getDate() + 1)
            endDate.setHours(0, 0, 0, 0)
            todayDate.setDate(todayDate.getDate() - 1)
            todayDate.setHours(0, 0, 0, 0)
            break;
        }
        case "1 Week":
        {
            endDate.setDate(todayDate.getDate() + 7)
            endDate.setHours(0, 0, 0, 0)
            todayDate.setDate(todayDate.getDate() - 7)
            todayDate.setHours(0, 0, 0, 0)
            break;
        }
        case "2 Weeks":
        {
            endDate.setDate(todayDate.getDate() + 14)
            endDate.setHours(0, 0, 0, 0)
            todayDate.setDate(todayDate.getDate() - 14)
            todayDate.setHours(0, 0, 0, 0)
            break;
        }
        case "30 Days":
        {
            endDate.setDate(todayDate.getDate() + 30)
            endDate.setHours(0, 0, 0, 0)

            todayDate.setDate(todayDate.getDate() - 30)
            todayDate.setHours(0, 0, 0, 0)
            break;
        }
        case "180 Days":
        {
            endDate.setDate(todayDate.getDate() + 180)
            endDate.setHours(0, 0, 0, 0)

            todayDate.setDate(todayDate.getDate() - 180)
            todayDate.setHours(0, 0, 0, 0)
            break;
        }
        case "All Time":
        {
            endDate.setFullYear(todayDate.getFullYear() + 1000)
            todayDate.setFullYear(1970)
            break;
        }
    }

    let passingObjects = []

    // filter application

    jsonRead.forEach((topic, index) => {

        if(topic.length !== 0) topic.forEach((item, position) => {

            // checking to see if item is in range

            let itemDate = new Date(item.date + "T" + item.time + ":00")
            let validity = itemDate >= todayDate && itemDate <= endDate

            if(validity){
                let object = item
                object.period = index
                object.position = position
                passingObjects.push(object)
            }

        })

    })

    passingObjects.sort((a, b) => {
        return new Date(a.date + "T" + a.time + ":00") - new Date(b.date + "T" + b.time + ":00")
    })

    passingObjects.forEach((item, index) => {
            let associate = new agendaVisual(item.date, item.time, item.name, item.type, item.period, item.position)
            associate.render()
    })

}

class agendaVisual {
    constructor(date, time, name, type, period, position) {
        this.date = date
        this.time = time
        this.name = name
        this.type = type
        this.period = period
        this.position = position
    }

    render(){

        if(this.period > Number(extractSetting('Number of Available Periods') - 1) && this.period != 12){
            return
        }

        let foundation = document.createElement('div')
        foundation.classList.add('agendaItem')

        if(this.period != 12){
            console.log(this.period)
            console.log(this.name)
            foundation.style.backgroundColor = JSON.parse(localStorage.getItem('swcClasses'))[this.period].color + "5A"
        }else{
            foundation.style.backgroundColor = "#FFFFFF5A"
        }

        let leftSect = document.getElementsByClassName('leftSect')[0]
        leftSect.appendChild(foundation)

        if(document.getElementById(this.date) == null){
            let todayElement = document.createElement('div')
            todayElement.classList.add('todayElement')
            todayElement.id = this.date
            leftSect.appendChild(todayElement)

            let dayHeader = document.createElement('div')
            dayHeader.classList.add('agendaItemDay')

            let dateObject = new Date(this.date + "T00:00:00")

            let month = dateObject.getMonth()
            let dayOfMonth = dateObject.getDate()
            let year = dateObject.getFullYear()

            month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month]

            let dayOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dateObject.getDay()]

            dayHeader.textContent = `${dayOfWeek}, ${month} ${dayOfMonth}, ${year}`
            todayElement.appendChild(dayHeader)

            let lineBreak = document.createElement('div')
            lineBreak.classList.add('lineBreak')
            lineBreak.style.height = '0.3vmin'
            lineBreak.style.width = '98%'
            lineBreak.style.marginLeft = '1%'

            todayElement.appendChild(lineBreak)

            todayElement.appendChild(foundation)
        }else{
            let todayElement = document.getElementById(this.date)
            todayElement.appendChild(foundation)
        }

        let nameHeader = document.createElement('div')
        nameHeader.classList.add('agendaItemHeader')
        nameHeader.textContent = this.name
        foundation.appendChild(nameHeader)

        let classHeader = document.createElement('div')
        classHeader.classList.add('agendaItemClass')
        if(this.period != 12) classHeader.textContent = JSON.parse(localStorage.getItem('swcClasses'))[this.period].name
        else classHeader.textContent = "General Purpose"
        foundation.appendChild(classHeader)

        let lineBreak = document.createElement('div')
        lineBreak.classList.add('lineBreak')
        lineBreak.style.height = '0.3vmin'
        foundation.appendChild(lineBreak)

        let dateTimeHeader = document.createElement('div')
        dateTimeHeader.classList.add('agendaItemDateTime')

        // Discerning between event and task

        let dueSubtext = document.createElement('div')
        dueSubtext.classList.add('dueSubtext')
        if(this.type == "Event"){
            dueSubtext.textContent = "Occuring on: "
        }else{
            dueSubtext.textContent = "Due on: "
        }
        foundation.appendChild(dueSubtext)

        // Making date look clean

        let dateObject = new Date(this.date + "T" + this.time + ":00")

        let month = dateObject.getMonth()
        let dayOfMonth = dateObject.getDate()
        let year = dateObject.getFullYear()

        month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month]

        let dayOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dateObject.getDay()]

        let hrs = dateObject.getHours()
        let type = 'AM'
        if(hrs > 12){
            hrs -= 12
            type = 'PM'
        }
        if(hrs == 0){
            hrs = 12
            type = 'AM'
        }

        let mins = String(dateObject.getMinutes())
        if(mins.length == 1) mins = '0' + mins

        let completeTime = `${dayOfWeek}, ${month} ${dayOfMonth}, ${year} at ${hrs}:${mins} ${type}`

        // return to spamming headers

        dateTimeHeader.textContent = completeTime
        foundation.appendChild(dateTimeHeader)

        let controlTrack = document.createElement('div')
        controlTrack.classList.add('controlTrack')
        foundation.appendChild(controlTrack)

        let editButton = document.createElement('div')
        editButton.innerHTML = `<i class="fa-solid fa-pencil contextMenuOpen"></i>`
        editButton.classList.add('removalButton')
        controlTrack.appendChild(editButton)

        editButton.classList.add('contextMenuOpen')

        let removeButton = document.createElement('div')
        removeButton.innerHTML = `<i class="fa-solid fa-square-check"></i>`
        removeButton.classList.add('removalButton')
        controlTrack.appendChild(removeButton)

        editButton.addEventListener('click', () => {
            getResultsFromContextMenu(["name", "eventType", "subjectOfChoice", 'date', 'time'], "Edit Task or Event", [this.name, this.type, this.period, this.date, this.time]).then(
                (data) => {
                    let jsonRead = JSON.parse(localStorage.getItem("swcAgendas"))

                    console.log(jsonRead[this.period][this.position])

                    let targetPeriod = 0

                    if(typeof data[2] == 'number'){
                        targetPeriod = data[2]
                    }
                    else if(data[2] !== "General Purpose" && data[2] != null){
                        JSON.parse(localStorage.getItem('swcClasses')).forEach((item, index) => {
                            if(item.name == data[2]){
                                targetPeriod = index
                            }
                        })
                    }
                    else{

                        targetPeriod = 12

                    }

                    console.warn(targetPeriod, data)

                    if(targetPeriod != this.period){
                        jsonRead[this.period].splice(this.position, 1)
                        jsonRead[targetPeriod].push({
                            name: data[0],
                            type: data[1],
                            date: data[3],
                            time: data[4]
                        })
                    }

                    console.log(jsonRead[this.period][this.position])

                    if(this.period == targetPeriod) {
                        jsonRead[this.period][this.position].name = data[0]
                        jsonRead[this.period][this.position].type = data[1]
                        jsonRead[this.period][this.position].date = data[3]
                        jsonRead[this.period][this.position].time = data[4]
                    }

                    localStorage.setItem("swcAgendas", JSON.stringify(jsonRead))
                    updateMenus()

                }
            )


        })

        removeButton.addEventListener('click', () => {
                let jsonRead = JSON.parse(localStorage.getItem("swcAgendas"))
                jsonRead[this.period].splice(this.position, 1)
                localStorage.setItem("swcAgendas", JSON.stringify(jsonRead))

                if(!confirm ("Are you sure you want to check off this item?")){return}

                updateMenus()
            }
        )

    }

}