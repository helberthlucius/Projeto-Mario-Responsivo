// 1. Selecionamos os elementos da tela
const botaoContato = document.querySelector(".inf-texto-botao button");
const linkFaleConosco = document.querySelector(".link-contato");
const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-formulario");

// 2. Funções de controle do Modal
function abrirModal(evento) {
    if (evento) evento.preventDefault(); // Evita o pulinho da tela no href="#"
    formulario.classList.add("mostrar-formulario");
    mascara.classList.add("mostrar-mascara");
}

function fecharModal() {
    formulario.classList.remove("mostrar-formulario");
    mascara.classList.remove("mostrar-mascara");
}

// 3. Ouvintes de eventos com verificação (Só roda se o elemento existir na página)

// O botão grande vermelho (só existe na Home)
if (botaoContato) {
    botaoContato.addEventListener("click", abrirModal);
}

// O link do cabeçalho (existe na Home e em Serviços)
if (linkFaleConosco) {
    linkFaleConosco.addEventListener("click", abrirModal);
}

// A máscara para fechar
if (mascara) {
    mascara.addEventListener("click", fecharModal);
}