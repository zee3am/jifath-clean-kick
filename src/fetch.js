// Fetch data dari DummyJSON API (produk sepatu)
async function loadSneakers() {
  try {
    const res = await fetch("https://dummyjson.com/products/category/mens-shoes");
    if (!res.ok) throw new Error("Gagal mengambil data!");
    const data = await res.json();

    const container = document.getElementById("api-container");
    container.innerHTML = "";

    data.products.slice(0, 6).forEach((item) => {
      const card = document.createElement("div");
      card.className =
        "bg-white p-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-transform";
      card.innerHTML = `
        <img src="${item.thumbnail}" alt="${item.title}" class="mx-auto h-40 object-cover rounded mb-4">
        <h4 class="font-semibold text-lg mb-2">${item.title}</h4>
        <p class="text-gray-600 text-sm mb-2 truncate">${item.description}</p>
        <p class="font-bold text-yellow-500">$${item.price}</p>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    document.getElementById("api-container").innerHTML =
      "<p class='text-red-500'>Gagal memuat data API.</p>";
  }
}

document.addEventListener("DOMContentLoaded", loadSneakers);
