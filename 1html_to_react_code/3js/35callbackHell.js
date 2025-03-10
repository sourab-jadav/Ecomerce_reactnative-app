/**
 * demonstration of callbackhell
 */


console.log("My Alltime Indian ODI Cricket Team : ");
setTimeout(() => {
   onsole.log("sach cin");
    setTimeout(() => {
        console.log("sehwag");
        setTimeout(() => {
            console.log("rohit");
            setTimeout(() => {
                console.log("virat");
                console.log("end");
            }, 1000);
        }, 1000);
    }, 1000);
}, 1000);
console.log("You can have your own choice of top four : mIne are getting loaded here");

