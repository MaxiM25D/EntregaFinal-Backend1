document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", async () => {
    const pid = btn.dataset.product;
    const cid = btn.dataset.cart;

    const res = await fetch(`/api/carts/${cid}/products/${pid}`, {
      method: "POST"
    });

    if (res.ok) {
      alert("Producto agregado al carrito 🛒");
    } else {
      alert("Error al agregar producto");
    }
  });
});