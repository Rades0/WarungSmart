alert("backend aktif");
let barang = JSON.parse(localStorage.getItem("barang")) || [];

tampilkanBarang();

function tambahBarang() {
  const nama = document.getElementById("namaBarang").value;
  const harga = document.getElementById("hargaBarang").value;

  if (nama === "" || harga === "") {
    alert("Isi dulu!");
    return;
  }

  barang.push({ nama, harga });
  localStorage.setItem("barang", JSON.stringify(barang));

  document.getElementById("namaBarang").value = "";
  document.getElementById("hargaBarang").value = "";

  tampilkanBarang();
}

function tampilkanBarang() {
  const list = document.getElementById("listBarang");
  list.innerHTML = "";

  barang.forEach((item, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${item.nama} - Rp${item.harga}`;

    const btn = document.createElement("button");
    btn.textContent = "Hapus";
    btn.className = "hapus";

    btn.onclick = function () {
      barang.splice(index, 1);
      localStorage.setItem("barang", JSON.stringify(barang));
      tampilkanBarang();
    };

    li.appendChild(text);
    li.appendChild(btn);
    list.appendChild(li);
  });
}