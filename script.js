async function carregarProdutos() {
    const resposta = await fetch('produtos.json');
    const produtos = await resposta.json();

    const container = document.getElementById('produtos');

    container.innerHTML = '';

    produtos.forEach((produto, indice) => {

        const card = document.createElement('article');
        card.className = 'produto-card';

        card.style.animationDelay = `${indice * 0.12}s`;

        card.innerHTML = `
            <div class="produto-imagem-wrap">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <div class="produto-info">
                <h2 class="produto-nome">${produto.nome}</h2>
                <p class="produto-descricao">
                    ${produto.descricao}
                </p>
                <p class="produto-preco">
                    ${produto.preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })}
                </p>
                <button class="botao-comprar">
                    Comprar
                </button>
            </div>
        `
        const botao = card.querySelector('.botao-comprar');

        botao.addEventListener('click', () => {
            alert(`Você escolheu: ${produto.nome}`);
        });
        container.appendChild(card);
    });
}
carregarProdutos();