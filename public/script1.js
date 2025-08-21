const anu = new URLSearchParams(window.location.search);
const produkid = anu.get('id');
let produkDetail = null;

async function detail() {
    try {
        const response = await fetch(`https://fakestoreapi.com/products/${produkid}`);
        const produk = await response.json();
        produkDetail = produk; // simpan produk detail ke variabel global
        const detailCountainer = document.getElementById("detail-produk");
        detailCountainer.className = "w-auto h-auto sm:h-auto bg-light-gray rounded-2xl shadow-sm/50  mt-20 mx-20";
        detailCountainer.innerHTML = `
    <div class="flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-lg p-6 gap-8">
        <img src="${produk.image}" class="w-48 h-48 object-contain rounded-xl bg-gray-100" alt="${produk.title}">
        <div class="flex-1 space-y-4">
            <h1 class="font-bold text-2xl md:text-3xl">${produk.title}</h1>
            <p class="font-bold text-xl text-blue-700">$${produk.price}</p>
            <p class="text-gray-700">${produk.description}</p>
        </div>
    </div>
          `;
    }
    catch (error) {
        console.log("Terjadi kesalahan saat mengambil data : ", error)
    }
}
detail();

document.addEventListener("DOMContentLoaded", () => {
    const keranjang = document.getElementById("keranjang");
    const cartlist = document.getElementById("cart-list");

    if (keranjang) {
        keranjang.addEventListener("click", () => {
            if (produkDetail) {
                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                // Saat menambah produk ke cart
                let found = cart.find(item => item.id === produkDetail.id);
                if (found) {
                    found.jumlah = (found.jumlah || 1) + 1;
                } else {
                    produkDetail.jumlah = 1;
                    cart.push(produkDetail);
                }
                localStorage.setItem("cart", JSON.stringify(cart));
                window.location.href = "Keranjang.html";
            }
        });
    }

    if (cartlist) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let total = 0;
        cart.forEach((item, index) => {
            const li = document.createElement("li");
            li.innerHTML = `
        <div class="space-y-5 p-5 border-b border-3 border-gray-300">
            <img src="${item.image}" class="w-20 h-auto inline"> 
            ${item.title} - $${item.price}
            <button class="ml-2 px-2 py-1 bg-red-400 text-white rounded delete-btn" data-index="${index}">Delete</button>
        </div>
        `;
            cartlist.appendChild(li);
            total += item.price;
        });

        // Tambahkan tombol checkout
        const checkoutBtn = document.createElement("button");
        checkoutBtn.textContent = "Checkout";
        checkoutBtn.className = "mt-4 px-4 py-2 bg-green-500 text-white rounded m-10";
        cartlist.appendChild(checkoutBtn);

        checkoutBtn.addEventListener("click", function() {
            if (cart.length === 0) {
                alert("Keranjang kosong!");
                return;
            }
            localStorage.removeItem("cart");
            alert("Checkout berhasil! Terima kasih sudah berbelanja.");
            location.reload();
        });

        

        // Event listener untuk tombol delete
        cartlist.addEventListener("click", function(e) {
            if (e.target.classList.contains("delete-btn")) {
                const idx = e.target.getAttribute("data-index");
                cart.splice(idx, 1);
                localStorage.setItem("cart", JSON.stringify(cart));
                location.reload(); // reload halaman untuk update tampilan
            }
        });
    }
});
let cart = [
    {id: 1, title: "Produk 1", jumlah: 1},
    {id: 2, title: "Produk 2", jumlah: 2},
];

function renderCart (){
    const cartList = document.getElementById("cart-list");
    const cartTotal = document.getElementById("total-price");
    cartList.innerHTML = ""; // Bersihkan daftar keranjang

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;
    

    cart.forEach((item, index) => {
        const jumlah = item.jumlah || 1;
        const harga = item.price * jumlah;
        total += harga;

        const li = document.createElement("li");
        li.className = "flex items-center justify-between p-4 border-b border-gray-200";
        li.innerHTML = `
        <div class="flex items-center space-x-4">
            <img src="${item.image || 'https://via.placeholder.com/150'}" class="w-20 h-auto inline"> 
            <span>${item.title}</span>
            <span class="font-bold text-blue-700"> $${item.price} </span>
            <div class="flex items-center space-x-2">
                <button class="bg-blue-400 text-black px-2 rounded tambah-btn" data-index="${index}">+</button>
                <span>${item.jumlah || 1}</span>
                <button class="bg-blue-400 text-black px-2 rounded kurang-btn" data-index="${index}">-</button>
            </div>
            <button class="ml-2 px-2 py-1 bg-red-400 text-white rounded delete-btn" data-index="${index}">Delete</button>
        </div>
    `;
        cartList.appendChild(li);
    });

    cartTotal.textContent = `Total: $${total.toFixed(2)}`; // Update total harga

    // Tambahkan tombol checkout
    const checkoutBtn = document.createElement("button");
    checkoutBtn.textContent = "Checkout";
    checkoutBtn.className = "mt-4 px-4 py-2 bg-green-500 text-white rounded m-10";
    cartList.appendChild(checkoutBtn);

    checkoutBtn.addEventListener("click", function() {
        if (cart.length === 0) {
            alert("Keranjang kosong!");
            return;
        }
        localStorage.removeItem("cart");
        alert("Checkout berhasil! Terima kasih sudah berbelanja.");
        location.reload();
    });

    // Event listener untuk tambah/kurang/delete
    cartList.querySelectorAll(".tambah-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            const idx = parseInt(this.getAttribute("data-index"));
            cart[idx].jumlah = (cart[idx].jumlah || 1) + 1;
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });
    cartList.querySelectorAll(".kurang-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            const idx = parseInt(this.getAttribute("data-index"));
            if ((cart[idx].jumlah || 1) > 1) {
                cart[idx].jumlah--;
            } else {
                cart.splice(idx, 1);
            }
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });
    cartList.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            const idx = this.getAttribute("data-index");
            cart.splice(idx, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            renderCart();
        });
    });
}


// Panggil renderCart saat halaman dimuat
document.addEventListener("DOMContentLoaded", renderCart);
