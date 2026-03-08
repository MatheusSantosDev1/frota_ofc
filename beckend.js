  const searchInput = document.getElementById("searchInput");
        const cards = document.querySelectorAll(".card");

        searchInput.addEventListener("input", function () {
            const text = searchInput.value.toLowerCase();

            cards.forEach(card => {
                const content = card.textContent.toLowerCase();

                // Se o conteúdo contém o texto digitado → mostra
                if (content.includes(text)) {
                    card.style.display = "block";
                } 
                // Se não contém → esconde
                else {
                    card.style.display = "none";
                }
            });
        });
           // Tempo da splash (2500 ms = 2.5s)
        setTimeout(() => {
            const splash = document.getElementById("splash");
            splash.style.opacity = "0";

            // Espera a animação acabar antes de remover
            setTimeout(() => {
                splash.style.display = "none";
                document.getElementById("content").style.display = "block";
            }, 800);

        }, 2500);