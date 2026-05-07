const data = {
    produtos: [

        {
            id: 1,
            nome: "iPhone 15",
            preco: 5500,
            categoria: "Celulares",
            imagem: "imgs/iphone15.png",
            descricao: "Celular Apple",
            emEstoque: true
        },

        {
            id: 2,
            nome: "Galaxy S24",
            preco: 4200,
            categoria: "Celulares",
            imagem: "imgs/S24.png",
            descricao: "Celular Samsung",
            emEstoque: true
        },

        {
            id: 3,
            nome: "Notebook Dell",
            preco: 3900,
            categoria: "Notebooks",
            imagem: "imgs/notebookdell.png",
            descricao: "Notebook para estudos",
            emEstoque: false
        },

        {
            id: 4,
            nome: "Mouse Gamer g403",
            preco: 250,
            categoria: "Acessórios",
            imagem: "imgs/g403.png",
            descricao: "Mouse RGB",
            emEstoque: true
        },

        {
            id: 5,
            nome: "Teclado Mecânico",
            preco: 450,
            categoria: "Acessórios",
            imagem: "imgs/tecladomecanico.png",
            descricao: "Teclado gamer",
            emEstoque: true
        },

        {
            id: 6,
            nome: "PlayStation 5",
            preco: 4300,
            categoria: "Games",
            imagem: "imgs/ps5.png",
            descricao: "Console Sony",
            emEstoque: false
        },

        {
            id: 7,
            nome: "Xbox Series X",
            preco: 4100,
            categoria: "Games",
            imagem: "imgs/xbox.png",
            descricao: "Console Microsoft",
            emEstoque: true
        },

        {
            id: 8,
            nome: "MacBook Air",
            preco: 7800,
            categoria: "Notebooks",
            imagem: "imgs/macbook.png",
            descricao: "Notebook Apple",
            emEstoque: true
        }

    ]
}


const productList = document.getElementById("product-list")
const productDetails = document.getElementById("product-details")

const searchInput = document.querySelector("#search")
const categorySelect = document.querySelector("#category")

const btnRender = document.getElementById("btnRender")


function formatPrice(preco){
    return `R$ ${preco.toFixed(2)}`
}


function createProductCard(produto){

    const card = document.createElement("div")

    card.classList.add("card")

    card.setAttribute("data-id", produto.id)

    card.style.backgroundColor = "white"

    const title = document.createElement("h2")
    title.textContent = produto.nome

    const image = document.createElement("img")
    image.setAttribute("src", produto.imagem)

    const price = document.createElement("p")
    price.textContent = formatPrice(produto.preco)

    const category = document.createElement("p")
    category.textContent = produto.categoria

    const btnDetails = document.createElement("button")
    btnDetails.textContent = "Ver detalhes"

    btnDetails.addEventListener("click", () => {
        showProductDetails(produto)
    })

    const btnHighlight = document.createElement("button")
    btnHighlight.textContent = "Destacar"

    btnHighlight.addEventListener("click", () => {
        card.classList.toggle("highlight")
    })

    card.appendChild(title)
    card.appendChild(image)
    card.appendChild(price)
    card.appendChild(category)
    card.appendChild(btnDetails)
    card.appendChild(btnHighlight)

    return card
}


function renderProducts(produtos){

    productList.innerHTML = ""

    produtos.forEach(produto => {

        const card = createProductCard(produto)

        productList.appendChild(card)

    })

    const cards = document.querySelectorAll(".card")

    cards.forEach(card => {

        console.log(card.getAttribute("data-id"))

        card.style.transition = "0.3s"

    })

}


function renderCategories(){

    const categorias = []

    data.produtos.forEach(produto => {

        if(!categorias.includes(produto.categoria)){
            categorias.push(produto.categoria)
        }

    })

    categorySelect.innerHTML = '<option value="Todas">Todas</option>'

    categorias.forEach(categoria => {

        const option = document.createElement("option")

        option.value = categoria

        option.textContent = categoria

        categorySelect.appendChild(option)

    })

}


function showProductDetails(produto){

    productDetails.innerHTML = `
    
        <h2>${produto.nome}</h2>

        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>

        <p><strong>Categoria:</strong> ${produto.categoria}</p>

        <p>
            <strong>Estoque:</strong>
            ${produto.emEstoque ? "Disponível" : "Indisponível"}
        </p>

        <p>${produto.descricao}</p>
    
    `
}


function filterProducts(){

    const texto = searchInput.value.toLowerCase()

    const categoria = categorySelect.value

    return data.produtos.filter(produto => {

        const matchNome =
            produto.nome.toLowerCase().includes(texto)

        const matchCategoria =
            categoria === "Todas" ||
            produto.categoria === categoria

        return matchNome && matchCategoria

    })

}


searchInput.addEventListener("input", () => {

    renderProducts(filterProducts())

})


categorySelect.addEventListener("change", () => {

    renderProducts(filterProducts())

})


btnRender.addEventListener("click", () => {

    renderProducts(filterProducts())

})


renderCategories()

renderProducts(data.produtos)