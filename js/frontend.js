const taxInput = document.getElementById('taxRate');

taxInput.addEventListener('input', () => {
    taxInput.value = Math.max(0, Math.min(100, taxInput.value));
});



async function calculateOrders() {
    const taxRate = taxInput.value;
    const response = await fetch(`http://localhost:3000/api/orders?taxRate=${taxRate}`);
    const orders = await response.json();

    const container = document.getElementById("results");
    container.innerHTML = "";

    const orderTemplate = document.getElementById("order-template");
    const itemTemplate = document.getElementById("item-template");

    orders.forEach(order => {
        const orderNode = orderTemplate.content.cloneNode(true);
        orderNode.querySelector("h2").textContent = `Zamówienie #${order.id}`;
        orderNode.querySelector(".net").textContent = `Netto: ${order.net_total.toFixed(2)} zł`;
        orderNode.querySelector(".tax").textContent = `Podatek: ${order.tax.toFixed(2)} zł`;
        orderNode.querySelector(".total").textContent = `Brutto: ${order.total.toFixed(2)} zł`;

        const ul = orderNode.querySelector(".items");

        order.items.forEach(item => {
            const itemNode = itemTemplate.content.cloneNode(true);
            itemNode.querySelector(".id").textContent = `ID: ${item.id}`;
            itemNode.querySelector(".price").textContent = `Cena netto: ${item.net_price} zł`;
            itemNode.querySelector(".qty").textContent = `Ilość: ${item.quantity}`;
            itemNode.querySelector(".net-total").textContent = `Wartość netto: ${item.net_total.toFixed(2)} zł`;
            itemNode.querySelector(".gross-total").textContent = `Wartość brutto: ${item.total.toFixed(2)} zł`;
            ul.appendChild(itemNode);
        });

        container.appendChild(orderNode);
    });
}

