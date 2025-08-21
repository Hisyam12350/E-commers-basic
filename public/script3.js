async function ambilData(){
    try{
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const output = document.getElementById("data");

        data.forEach(element => {
            const Produk = document.createElement("div");
            Produk.className = "w-auto h-auto bg-light-gray rounded-2xl shadow-sm/50 hover:transition-all duration-300 p-5";

            Produk.innerHTML =`
            <div>
            <img src="${element.image}" class="w-auto h-50 rounded-2xl flex items-center justify-center">
            <div class="space-y-2 pt-5">
            <h1 class="text-lg font-bold truncate">${element.title}</h1>
            <h4>$${element.price}</h4>
            </div>
            </div>`;
            output.appendChild(Produk);

            Produk.addEventListener("click", () => {
              window.location.href = `index8.html?id=${element.id}`;
            });
            output.appendChild(Produk);
        });


        } catch (error) {
            console.log("Terjadi kesalahan saat mengambil data : ",error)
    }
}
ambilData();

// const anu = new URLSearchParams(window.location.search);
// const produkid = anu.get('id');
// let produkDetail = null;

// async function detail() {
//     try {
//         const response = await fetch(`https://fakestoreapi.com/products/${produkid}`);
//         const produk = await response.json();
//         produkDetail = produk; // simpan produk detail ke variabel global
//         const detailCountainer = document.getElementById("detail");
//         detailCountainer.className = "w-auto h-auto sm:h-auto bg-light-gray rounded-2xl shadow-sm/50  mt-20 mx-20";
//         detailCountainer.innerHTML = `
//     <div class="flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-lg p-6 gap-8">
//         <img src="${produk.image}" class="w-48 h-48 object-contain rounded-xl bg-gray-100" alt="${produk.title}">
//         <div class="flex-1 space-y-4">
//             <h1 class="font-bold text-2xl md:text-3xl">${produk.title}</h1>
//             <p class="font-bold text-xl text-blue-700">$${produk.price}</p>
//             <p class="text-gray-700">${produk.description}</p>
//         </div>
//     </div>
//           `;
//     }
//     catch (error) {
//         console.log("Terjadi kesalahan saat mengambil data : ", error)
//     }
// }
// detail();