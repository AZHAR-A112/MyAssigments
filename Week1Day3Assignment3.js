function LaunchBrowser(Browser){
    if(Browser==="Chrome")
        console.log("It is a Chrome Browser")
    else
        console.log("It is not a Chrome Browser, It is a  :", Browser)

}

function TestingType(Testing){
    switch(Testing){
        case "Smoke":
            console.log("We are Executing a Smoke Testing")
            break;

        case "Regression":
            console.log("We are executing a regression Testing")
            break;

        case "Sanity":
            console.log("We are Executing a Sanity Testing")
            break;
        default:
            console.log("The default testing is Smoke Testing ")
    }

}


let Browser = "Firefox"
LaunchBrowser(Browser)

let Testing =""
TestingType(Testing)