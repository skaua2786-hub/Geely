javascript

const elementos = document.querySelectorAll(
    ".card, .item, .motivos-grid div, .financeiro div, .cac, .grafico-container"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});


elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(50px)";
    elemento.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(elemento);

});


// ==========================================
// GRÁFICO DE DISTRIBUIÇÃO FINANCEIRA
// ==========================================

const canvas = document.getElementById("grafico");

if (canvas) {

    new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [
                "Matéria-prima",
                "Fornecedores",
                "Montagem",
                "Logística",
                "Distribuição",
                "Lucro Líquido"
            ],

            datasets: [{

                data: [
                    47500,
                    28300,
                    19200,
                    25000,
                    17000,
                    52990
                ],

                backgroundColor: [
                    "#0d6efd",
                    "#00bfff",
                    "#00d9ff",
                    "#3dd5ff",
                    "#74e0ff",
                    "#29ff87"
                ],

                borderColor: "#05070d",

                borderWidth: 3,

                hoverOffset: 12

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            cutout: "65%",

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        color: "#ffffff",

                        padding: 18,

                        font: {
                            family: "Poppins",
                            size: 12
                        }

                    }

                },

                tooltip: {

                    callbacks: {

                        label: function (context) {

                            const valor = context.raw;

                            return ` R$ ${valor.toLocaleString(
                                "pt-BR"
                            )}`;

                        }

                    }

                }

            },

            animation: {

                animateRotate: true,

                animateScale: true,

                duration: 2500

            }

        }

    });

}


// ==========================================
// EFEITO DE BRILHO NO BOTÃO
// ==========================================

const botoes = document.querySelectorAll(".botao");

if (botoes.length > 0) {

    setInterval(() => {

        botoes.forEach((botao) => {

            botao.classList.toggle("pulse");

        });

    }, 1800);

}


// ==========================================
// EFEITO DE DIGITAÇÃO NO TÍTULO
// ==========================================

const titulo = document.querySelector(".hero h1");

if (titulo) {

    const texto = titulo.innerText;

    titulo.innerText = "";

    let i = 0;

    function escrever() {

        if (i < texto.length) {

            titulo.innerHTML += texto.charAt(i);

            i++;

            setTimeout(escrever, 90);

        }

    }

    escrever();

}


// ==========================================
// EFEITO DE NÚMEROS APARECENDO
// ==========================================

const numeros = document.querySelectorAll(
    ".financeiro strong, .cac-result strong"
);

const numeroObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.transform = "scale(1)";
            entry.target.style.opacity = "1";

            numeroObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.5
});


numeros.forEach((numero) => {

    numero.style.transform = "scale(0.8)";
    numero.style.opacity = "0";

    numero.style.transition =
        "transform 0.6s ease, opacity 0.6s ease";

    numeroObserver.observe(numero);

});


// ==========================================
// SCROLL SUAVE DOS LINKS DO MENU
// ==========================================

document.querySelectorAll(".navbar a").forEach((link) => {

    link.addEventListener("click", function (event) {

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {

            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ==========================================
// EFEITO DE DESTAQUE NA NAVBAR
// ==========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(5, 7, 13, 0.92)";

        navbar.style.borderBottomColor =
            "rgba(0, 217, 255, 0.25)";

    } else {

        navbar.style.background =
            "rgba(5, 7, 13, 0.72)";

        navbar.style.borderBottomColor =
            "rgba(0, 217, 255, 0.12)";

    }

});


// ==========================================
// EFEITO HOVER NOS CARDS
// ==========================================

const cards = document.querySelectorAll(
    ".card, .item, .financeiro > div"
);

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition =
            "transform 0.3s ease, box-shadow 0.3s ease";

    });

});


console.log(
    "GEELY EX5 — Sistema carregado com sucesso."
);