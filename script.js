

/* CONFETI */
function lanzarConfeti() {
    confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function entrar() {
    window.location.href = "carta.html";
}

/* VARIABLE QUE ESTABA FALTANDO 🚨 */
let musicaIniciada = false;

/* EFECTO MAQUINA DE ESCRIBIR */
let typewriterTimeout;

function escribirTexto(texto) {
    const contenedor = document.getElementById("textoCarta");
    contenedor.innerHTML = ""; 

    if (typewriterTimeout) clearTimeout(typewriterTimeout);

    let i = 0;

    function escribir() {
        if (i < texto.length) {
            contenedor.innerHTML += texto.charAt(i);
            i++;
            typewriterTimeout = setTimeout(escribir, 25);
        }
    }

    escribir();
}

/* TEXTOS DE LA CARTA */
function mostrarTexto(parte) {
    const caja = document.getElementById("textoCarta");

    // 🎵 Reproducir música SOLO cuando se toca Parte 1
    if (parte === 1 && !musicaIniciada) {
        const audio = document.getElementById("bgMusic");

        if (audio) {  //  evita error cuando este script se usa en otra página
            audio.muted = false;
            audio.volume = 1.0;

            audio.play().catch(err => {
                console.log("Autoplay bloqueado:", err);
            });
        }

        musicaIniciada = true; 
    }

    const textos = {
        1: "¡Feliz cumpleaños, Ciel! Aqui ando arreglando mi cagadota por mi falta de memoria. De verdad por poco no me entero, aparte de que no sabia que darte o hacerte (maldigo cada dia no tener tarjeta y poder devolverte cada regalo que me has hecho) hasta que se me ocurrió que para algo e estudiado un año entero programación JAJAJA, toda esa tortura de clases y agarrarme con los codigos y errores sirvió para algo (casi mando a la mrd a chatgpt por que no me encontraba el error en el codigo.) ",
        2: "Felicidades ciel, hoy es tu super día, espero que lo disfrutes bastante y descanses a como te lo mereces. Que cumplas muchos años más y tambien por más dias jugando juntas, por más series y peliculas que nos faltan por ver juntas al igual que siempre saturarte de edits JAJAJAJA. Por más bromas y risas juntas (que fuerte, ya casi vas para la decada de los 30 AJJAJAJA) y por cada charla que tengamos de nuestros hombres y los que vendran a futuro si es que genshin nos sigue dando de comer. También por cada chisme de la novela gay de oficina JAJAJA. Sos la primera persona en la que pienso cuando mencionan en jugar genshin o ver algo con otra persona, mi ar grande, la que me enseñó muchas cosas y también a como dijo lynn, mi sugar, mi poco de azucar JAJJS.",
        3: "Agradezco haber puesto ese comentario en ese tiktok random donde nos conocimos, y agradezco igual haberte seguido hablando por que por poco y dejamos de hablar, quien sabe que seria de mi en este momento en ese bendito juego. Gracias por acompañarme y enseñarme. Por cada regañada por que hice cosas que no tenia que hacer, por cada consuelo despues de perder un personaje, por cada vez que gastaste tu dinero solo para regalarme algo, pero sobretodo gracias por tu tiempo y por hacerme experimentar lo que es divertirme mientras juego con alguien, que me obliguen a explorar o hacer eventos, gracias por estar ahi para mi.",
        4: "De verdad, agradezco mucho tu amistad, sos una persona increible, una buena amiga que se procupa por los demás y no lamenta perder su tiempo libre solo en hacer compañia, algo que vale muchisimo. Nunca cambies ciel, te quiero muchisimo y espero que sigamos siendo amigas por mucho tiempo más aunque aun no pueda envolver a zhongli y regalartelo. Gracias por quedarte conmigo y espero que me permitas quedarme contigo, aunque sea para escucharte quejarte de tu jefa que al parecer no le dan en la casa, o simplemente que me cuentes como te va. Que siga asi por muchisimo tiempo, te quiero mucho ciel, feliz cumpleaños, disfruta. te lo mereces."
    };

    // Animación
    caja.classList.remove("fade-in");
    void caja.offsetWidth;
    caja.classList.add("fade-in");

    lanzarConfeti();
    escribirTexto(textos[parte]);
}
