document.addEventListener("DOMContentLoaded", () => {

    // FORMULÁRIO

const form = document.getElementById("form");
const mensagem = document.getElementById("mensagem-sucesso");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        mensagem.style.display = "block";
        const botao = document.querySelector(".btn_enviar");
        botao.textContent = "Agendado ✔";
        form.reset();
        setTimeout(() => {
            mensagem.style.display = "none";
            botao.textContent = "Agendar Agora";
        }, 4000);
    });
}

    // CARROSSEL

    let index = 0;

    const slides = document.querySelector(".slides");
    const next = document.querySelector(".next");
    const prev = document.querySelector(".prev");

    if (slides && next && prev) {

        function showSlide(i) {
            const total = document.querySelectorAll(".slide").length;

            if (i >= total) index = 0;
            else if (i < 0) index = total - 1;
            else index = i;

            slides.style.transform = `translateX(-${index * 100}%)`;
        }

        next.onclick = () => showSlide(index + 1);
        prev.onclick = () => showSlide(index - 1);

        setInterval(() => {
            showSlide(index + 1);
        }, 4000);
    }

});

// FORMULÁRIO DE CONTATO

document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("form-contato");
    const mensagem = document.getElementById("mensagem-sucesso");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        mensagem.style.display = "block";

        setTimeout(() => {
            mensagem.style.display = "none";
        }, 3000);

        form.reset();
    });

});

// FORMULÁRIO DE PRÉ-AGENDAMENTO

const formPre = document.getElementById("form-pre");
const msgPre = document.getElementById("msg-pre");

if (formPre) {
    formPre.addEventListener("submit", function(e) {
        e.preventDefault();

        msgPre.style.display = "block";

        setTimeout(() => {
            window.location.href = "agendamento.html";
        }, 2000);
    });
}