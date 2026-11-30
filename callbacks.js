let browser = "Chrome";

function checkBrowserVersion(a) {
    setTimeout(function() {
        a(browser);
    }, 2000);
}
    function logsBrowserVersion()
    {
        console.log("browser version");
        
    }

checkBrowserVersion(logsBrowserVersion)