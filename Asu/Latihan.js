let Coffe;
let Cake;


function mesenkopi(callback) {
    console.log("Order coffe 2");
    console.log("Order cake 2");

    setTimeout(() => {
        Coffe = "☕ ☕";
        callback(Coffe)
    }, 5000);
    console.log("Order Berhasil, silahkan menunggu");

    setTimeout(() => {
        Cake = "🍰 🍰";
        callback(Cake)
    }, 10000);
    console.log("Order Berhasil, silahkan menunggu");
    
}

function kopi(){
    console.log(`Ngopi ${Coffe}`);
}
function kue(){
    console.log(`Makan ${Cake}`);
}

mesenkopi(kopi);
console.log("membaca Pesan sambil menunggu");
mesenkopi(kue);
console.log("Ngopi sambil nunggu")
