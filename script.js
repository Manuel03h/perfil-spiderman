// 1. Referencias a los elementos del HTML
const botonPrincipal = document.getElementById("btn-poderes");
const menuOpciones = document.getElementById("menu-opciones");
const btnIdentidad = document.getElementById("btn-identidad");
const btnPersonalidad = document.getElementById("btn-personalidad");
const btnAmigos = document.getElementById("btn-amigos");
const btnVillanos = document.getElementById("btn-villanos");
const cajaDetalle = document.getElementById("contenido-detalle");

// 2. Evento para desplegar u ocultar las 4 opciones
botonPrincipal.addEventListener("click", function() {
    menuOpciones.classList.toggle("opciones-visibles");

    if (menuOpciones.classList.contains("opciones-visibles")) {
        botonPrincipal.textContent = "Ocultar Habilidades";
    } else {
        botonPrincipal.textContent = "Ver Habilidades";
        cajaDetalle.classList.remove("detalle-visible");
    }
});

// 3. Evento para "Identidad"
btnIdentidad.addEventListener("click", function() {
    cajaDetalle.innerHTML = `
        <h3>La Identidad de Spider-Man</h3>
        <img src="peter-parker.webp" alt="Peter Parker sosteniendo la máscara de Spider-Man" class="foto-detalle">
        <p><strong>La doble vida:</strong> Detrás de la máscara se esconde <strong>Peter Parker</strong>, un joven común de Queens con problemas económicos, estudios y familia, que contrasta por completo con el héroe ágil y bromista que patrulla Nueva York.</p>
        <p><strong>¿Por qué oculta su rostro?</strong> Su identidad secreta no es por fama, sino para proteger a sus seres queridos (como la Tía May y Mary Jane) de las represalias de sus enemigos.</p>
        <p><strong>El significado del traje:</strong> Como él mismo suele representar, <em>"cualquiera puede llevar la máscara"</em>; su identidad simboliza que cualquier persona ordinaria puede elegir hacer lo correcto frente a la adversidad.</p>
    `;
    cajaDetalle.classList.add("detalle-visible");
});

// 4. Evento para "Personalidad"
btnPersonalidad.addEventListener("click", function() {
    cajaDetalle.innerHTML = `
        <h3>La Personalidad de Spider-Man</h3>
        <img src="spidey-bromista.jpg" alt="Spider-Man atrapando un objeto en el aire con su telaraña" class="foto-detalle" style="object-position: center 45%; max-height: 260px;">
        <p><strong>Humor en medio del caos:</strong> Su rasgo más icónico es su sarcasmo constante y sus bromas en plena batalla, que usa tanto para distraer a los villanos como para calmar sus propios nervios.</p>
        <p><strong>Empatía y cercanía:</strong> A diferencia de otros héroes distantes, se preocupa por los problemas cotidianos de la gente común, ganándose el título del <em>"amigable vecino"</em>.</p>
        <p><strong>Resiliencia inquebrantable:</strong> Aunque su vida personal esté llena de problemas, nunca se rinde cuando alguien necesita ayuda, guiado siempre por su sentido de la responsabilidad.</p>
    `;
    cajaDetalle.classList.add("detalle-visible");
});

// 5. Evento para "Amigos"
btnAmigos.addEventListener("click", function() {
    cajaDetalle.innerHTML = `
        <h3>Aliados y Amigos de Spider-Man</h3>
        <img src="Spidey-amigos.webp" alt="Spider-Man junto a su equipo: Iron Fist, Nova, Power Man y White Tiger" class="foto-detalle" style="object-position: center 75%; max-height: 260px;">
        <p><strong>Equipo en acción:</strong> Aunque suele patrullar solo, en su etapa juvenil lideró a jóvenes héroes entrenados por S.H.I.E.L.D. como <strong>Nova</strong>, <strong>Power Man</strong>, <strong>Iron Fist</strong> y <strong>White Tiger</strong>, aprendiendo a trabajar en equipo.</p>
        <p><strong>Apoyo en su vida civil:</strong> Fuera del traje, personas como <strong>Ned Leeds</strong>, <strong>Mary Jane Watson</strong> y <strong>Harry Osborn</strong> son su ancla emocional para mantener los pies en la tierra.</p>
        <p><strong>Mentores clave:</strong> Figuras como <strong>Tony Stark (Iron Man)</strong>, <strong>Nick Fury</strong> y el <strong>Doctor Strange</strong> han guiado su crecimiento tanto tecnológico como heroico.</p>
    `;
    cajaDetalle.classList.add("detalle-visible");
});

// 6. Evento para "Villanos"
btnVillanos.addEventListener("click", function() {
    cajaDetalle.innerHTML = `
        <h3>Los Villanos de Spider-Man</h3>
        <img src="6-siniestros.jpg" alt="Los Seis Siniestros rodeando a Spider-Man" class="foto-detalle" style="object-position: center 65%; max-height: 260px;">
        <p><strong>Los Seis Siniestros:</strong> Liderados por el brillante pero arrogante <strong>Doctor Octopus</strong>, reúnen amenazas letales como <strong>Electro</strong>, <strong>Mysterio</strong>, <strong>Sandman</strong>, el <strong>Buitre</strong> y el <strong>Duende</strong> para superar a Spider-Man en número.</p>
        <p><strong>Enemigos personales:</strong> Villanos como el <strong>Duende Verde (Norman Osborn)</strong> y <strong>Venom</strong> representan sus mayores desafíos porque conocen su identidad secreta y atacan lo que más ama.</p>
        <p><strong>Ciencia vs. Responsabilidad:</strong> Muchos de sus rivales son científicos brillantes que usaron su intelecto por ambición o venganza, reflejando en lo que Peter podría haberse convertido sin los valores del Tío Ben.</p>
    `;
    cajaDetalle.classList.add("detalle-visible");
});