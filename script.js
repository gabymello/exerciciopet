```javascript
// MENU MOBILE

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// DATA MÍNIMA

const campoData = document.getElementById("data");

const hoje = new Date().toISOString().split("T")[0];

campoData.min = hoje;

// MÁSCARA TELEFONE

const telefone = document.getElementById("telefone");

telefone.addEventListener("input", function(e){

    let valor = e.target.value
        .replace(/\D/g,"")
        .substring(0,11);

    valor = valor.replace(
        /^(\d{2})(\d)/g,
        "($1) $2"
    );

    valor = valor.replace(
        /(\d)(\d{4})$/,
        "$1-$2"
    );

    e.target.value = valor;

});

// FORMULÁRIO

const formulario = document.getElementById("formContato");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    mensagem.textContent =
        "✅ Agendamento enviado com sucesso!";

    formulario.reset();

});
```
