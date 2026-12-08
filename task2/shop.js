function sort() {
    let price = document.getElementById("price")
    let title = document.getElementById("title")
    if (price.checked) {
        document.getElementById('node_for_insert').innerHTML = '';
        getResponce()
    }

    if (title.checked) {
        document.getElementById('node_for_insert').innerHTML = '';
        getResponce1()
    }
}

function search() {
    let price = document.getElementById("price")
    let title = document.getElementById("title")
    if (price.checked) {
        document.getElementById('node_for_insert').innerHTML = '';
        getResponce()
    }

    if (title.checked) {
        document.getElementById('node_for_insert').innerHTML = '';
        getResponce1()
    }
}

async function getResponce() {
    let responce = await fetch("shop.json")
    let content = await responce.text()
    content = JSON.parse(content)
    content = content.splice(0, 11)

    let content_price = content.sort((a, b) => a.price - b.price);

    let word = document.getElementById('search').value.toLowerCase();
    let content_filter = content_price.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        );
    });

    let node_for_insert = document.getElementById("node_for_insert")
    for (let key in content_filter) {
        node_for_insert.innerHTML += `
                <li style="width: 310px" class="d-flex flex-column m-1 p-1 border bg-body">
                <img style="width: 180px" class="align-self-center" src=${content_filter[key].img}>
                <h5 class="card-title">${content_filter[key].title}</h5>
                <p class="card-text">${content_filter[key].description}. Цена ${content_filter[key].price} р.</p>
                <input type="hidden" name="vendor_code" value=${content_filter[key].vendor_code}>
                <p class="card-text">Заказать <input class="w-25" type="number" min="0" value="0" name="check" oninput="this.parentElement.nextElementSibling.querySelector('span').textContent = (this.value || 0) * ${content_filter[key].price}"></p>
                <p class="card-text">Итого: <span>0</span> р.</p>
                </li>
                `
    }
}

async function getResponce1() {
    let responce = await fetch("shop.json")
    let content = await responce.text()
    content = JSON.parse(content)
    content = content.splice(0, 11)

    let content_title = content.sort((a, b) => {
        const nameA = a.title.toUpperCase();
        const nameB = b.title.toUpperCase();
        if (nameA < nameB) {
            return -1;
        }
        if (nameA > nameB) {
            return 1;
        }
        return 0;
    });

    let word = document.getElementById('search').value.toLowerCase();
    let content_filter = content_title.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        );
    });

    let node_for_insert = document.getElementById("node_for_insert")
    for (let key in content_filter) {
        node_for_insert.innerHTML += `
                <li style="width: 310px" class="d-flex flex-column m-1 p-1 border bg-body">
                <img style="width: 180px" class="align-self-center" src=${content_filter[key].img}>
                <h5 class="card-title">${content_filter[key].title}</h5>
                <p class="card-text">${content_filter[key].description}. Цена ${content_filter[key].price} р.</p>
                <input type="hidden" name="vendor_code" value=${content_filter[key].vendor_code}>
                <p class="card-text">Заказать <input class="w-25" type="number" min="0" value="0" name="check" oninput="this.parentElement.nextElementSibling.querySelector('span').textContent = (this.value || 0) * ${content_filter[key].price}"></p>
                <p class="card-text">Итого: <span>0</span> р.</p>
                </li>
                `
    }
}

sort()


