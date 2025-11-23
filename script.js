// El evento DOMContentLoaded se dispara cuando el documento HTML ha sido completamente cargado y parseado.
document.addEventListener('DOMContentLoaded', () => {

    // Objeto que contiene toda la información de las rutas, estructurada por categorías.
    // Esta estructura de datos simula una base de datos o una respuesta de una API.
    // Se han añadido detalles ficticios como horarios, recorridos e imágenes de mapa.
    const routesData = {
        urbanas: [{
            name: 'Teresita-La palma',
            schedule: 'Lunes a Domingo: 7:00 AM - 8:00 PM. Frecuencia: cada 15 minutos.',
            journey: 'Punto de partida: Barrio Teresita. Punto de llegada: Barrio La Palma.',
            map: '<iframe src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d7956.703928049032!2d-74.36893148155646!3d4.344880655021986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e2!4m5!1s0x8e3f05e41d1c6f1d%3A0xf032ef7ba8b92b60!2sTerminal%20de%20Transportes%20de%20Fusagasug%C3%A1%20-%20EICE!3m2!1d4.345886699999999!2d-74.37786!4m5!1s0x8e3f05fe4266e7e5%3A0xac1aaf1594ba59f!2sMonumento%20Jorge%20Eliecer%20Gait%C3%A1n%2C%20Cl.%202%20%2311-30%2C%20Sabaneta%2C%20Fusagasug%C3%A1%2C%20Cundinamarca!3m2!1d4.3465948!2d-74.3656886!5e0!3m2!1ses!2sco!4v1763428073947!5m2!1ses!2sco" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
        }, {
            name: 'Terminal-Centro Gaitán',
            schedule: 'Lunes a Domingo: 6:00 AM - 10:00 PM. Frecuencia: cada 10 minutos.',
            journey: 'Punto de partida: Terminal de Transportes. Punto de llegada: Parque Gaitán.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Terminal-Gaitán'
        },
     {
            name: 'Terminal-Centro Gaitán',
            schedule: 'Lunes a Domingo: 6:00 AM - 10:00 PM. Frecuencia: cada 10 minutos.',
            journey: 'Punto de partida: Terminal de Transportes. Punto de llegada: Parque Gaitán.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Terminal-Gaitán'
        }, ],
        rurales: [{
            name: 'Centro-Novillero Club El Bosque',
            schedule: 'Fines de semana y festivos: 8:00 AM - 6:00 PM. Frecuencia: cada hora.',
            journey: 'Punto de partida: Parque Principal. Punto de llegada: Club El Bosque.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Centro-Novillero'
        }, {
            name: 'Centro - Sardinas',
            schedule: 'Sábados y Domingos: 7:00 AM - 5:00 PM. Frecuencia: cada 2 horas.',
            journey: 'Punto de partida: Plaza de mercado. Punto de llegada: Vereda Sardinas.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Centro-Sardinas'
        },
    {
            name: 'Centro-Novillero Club El Bosque',
            schedule: 'Fines de semana y festivos: 8:00 AM - 6:00 PM. Frecuencia: cada hora.',
            journey: 'Punto de partida: Parque Principal. Punto de llegada: Club El Bosque.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Centro-Novillero'
        } ],
        corregimientos: [{
            name: 'Centro – La Aguadita',
            schedule: 'Lunes a Viernes: 6:00 AM, 12:00 PM, 5:00 PM.',
            journey: 'Punto de partida: Parque Principal. Punto de llegada: Parque La Aguadita.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Centro-La+Aguadita'
        }, {
            name: 'Centro - Chinauta',
            schedule: 'Todos los días: 5:30 AM - 8:00 PM. Frecuencia: cada 30 minutos.',
            journey: 'Punto de partida: Terminal de Transportes. Punto de llegada: Chinauta.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Centro-Chinauta'
        }, 
    {
            name: 'Centro - Chinauta',
            schedule: 'Todos los días: 5:30 AM - 8:00 PM. Frecuencia: cada 30 minutos.',
            journey: 'Punto de partida: Terminal de Transportes. Punto de llegada: Chinauta.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Centro-Chinauta'
        },],
        intermunicipales: [{
            name: 'Fusa – Arbeláez',
            schedule: 'Todos los días: 5:00 AM - 7:00 PM. Frecuencia: cada 20 minutos.',
            journey: 'Punto de partida: Terminal de Transportes Fusa. Punto de llegada: Parque Arbeláez.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Fusa-Arbeláez'
        }, {
            name: 'Fusa - Silvania',
            schedule: 'Todos los días: 4:30 AM - 10:00 PM. Frecuencia: cada 15 minutos.',
            journey: 'Punto de partida: Terminal de Transportes Fusa. Punto de llegada: Parque Silvania.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Fusa-Silvania'
        }, 
    {
            name: 'Fusa - Silvania',
            schedule: 'Todos los días: 4:30 AM - 10:00 PM. Frecuencia: cada 15 minutos.',
            journey: 'Punto de partida: Terminal de Transportes Fusa. Punto de llegada: Parque Silvania.',
            map: 'https://via.placeholder.com/600x400.png?text=Mapa+Fusa-Silvania'
        },],
    };

    // Selección de los elementos del DOM con los que vamos a interactuar.
    const contentCards = document.getElementById('content-cards'); // Contenedor para las tarjetas de ruta.
    const navLinks = document.querySelectorAll('.navigation-menu a'); // Todos los enlaces del menú de navegación.
    const searchBar = document.getElementById('search-bar'); // Barra de búsqueda.
    const modal = document.getElementById('route-modal'); // La ventana modal.
    const modalRouteName = document.getElementById('modal-route-name'); // Título dentro de la modal.
    const modalSchedule = document.getElementById('modal-schedule'); // Párrafo para el horario en la modal.
    const modalJourney = document.getElementById('modal-journey'); // Párrafo para el recorrido en la modal.
    const showMapButton = document.getElementById('show-map-button'); // Botón para ver el mapa en la modal.
    const modalMapImage = document.getElementById('modal-map-image'); // Imagen del mapa en la modal.
    const closeButton = document.querySelector('.close-button'); // Botón para cerrar la modal.
    const recentSearchesList = document.getElementById('recent-searches-list'); // Lista para búsquedas recientes.
    const searchText = document.getElementById('search-text'); // Texto placeholder de la barra de búsqueda.

    // Carga las búsquedas recientes desde el localStorage del navegador.
    let recentSearches = JSON.parse(localStorage.getItem('recentRoutes')) || [];

    // Evento para ocultar el texto "Planea tu viaje" al hacer clic en él.
    searchText.addEventListener('click', () => {
        searchText.style.display = 'none';
        searchBar.focus(); // Pone el foco en la barra de búsqueda.
    });

    // Oculta el texto "Planea tu viaje" si hay texto en la barra de búsqueda.
    searchBar.addEventListener('input', () => {
        if (searchBar.value) {
            searchText.style.display = 'none';
        } else {
            searchText.style.display = 'block';
        }
    });

    // Función para guardar una nueva búsqueda reciente.
    function addRecentSearch(routeName) {
        // Si la ruta ya está en la lista, la elimina para volver a añadirla al principio.
        if (recentSearches.includes(routeName)) {
            recentSearches = recentSearches.filter(item => item !== routeName);
        }
        // Añade la nueva ruta al principio del array.
        recentSearches.unshift(routeName);
        // Limita el historial a las 5 búsquedas más recientes.
        if (recentSearches.length > 5) {
            recentSearches = recentSearches.slice(0, 5); // Mantiene solo los primeros 5 elementos.
        }
        // Guarda el array actualizado en el localStorage.
        localStorage.setItem('recentRoutes', JSON.stringify(recentSearches));
        // Vuelve a mostrar las búsquedas recientes.
        displayRecentSearches();
    }

    // Función para mostrar las búsquedas recientes en la página.
    function displayRecentSearches() {
        // Limpia la lista actual.
        recentSearchesList.innerHTML = '';
        // Crea un elemento de lista (li) por cada búsqueda reciente y lo añade al DOM.
        recentSearches.forEach(search => {
            const li = document.createElement('li');
            li.textContent = search;
            recentSearchesList.appendChild(li);
        });
    }

    // Función para mostrar las tarjetas de ruta en la página.
    function displayRoutes(routes) {
        // Limpia el contenedor de tarjetas antes de añadir nuevas.
        contentCards.innerHTML = '';
        // Itera sobre el array de rutas proporcionado.
        routes.forEach(route => {
            // Crea un nuevo div para la tarjeta.
            const card = document.createElement('div');
            // Añade la clase CSS para darle estilo.
            card.className = 'route-card';
            // Establece el contenido HTML de la tarjeta.
            card.innerHTML = `<h3>${route.name}</h3>`;
            // Añade un evento de click a la tarjeta para abrir la modal con sus detalles.
            card.addEventListener('click', () => openModal(route));
            // Añade la tarjeta al contenedor en el DOM.
            contentCards.appendChild(card);
        });
    }

    // Función para abrir y poblar la ventana modal con los detalles de una ruta.
    function openModal(route) {
        // Rellena los elementos de la modal con la información de la ruta seleccionada.
        modalRouteName.textContent = route.name;
        modalSchedule.textContent = route.schedule;
        modalJourney.textContent = route.journey;
        modalMapImage.src = route.map; // Asigna la URL de la imagen del mapa.
        modalMapImage.style.display = 'none'; // Oculta la imagen del mapa inicialmente.
        // Muestra la ventana modal.
        modal.style.display = 'block';
        // Añade la ruta al historial de búsquedas recientes.
        addRecentSearch(route.name);
    }

    // Añade un evento de click al botón de cerrar la modal.
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none'; // Oculta la modal.
    });

    // Añade un evento de click para cerrar la modal si se hace click fuera de su contenido.
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none'; // Oculta la modal.
        }
    });

    // Añade un evento de click al botón "Ver ruta en mapa".
    showMapButton.addEventListener('click', () => {
        // Cambia la visibilidad de la imagen del mapa.
        const isHidden = modalMapImage.style.display === 'none';
        modalMapImage.style.display = isHidden ? 'block' : 'none';
    });

    // Añade eventos de click a los enlaces del menú de navegación.
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Previene el comportamiento por defecto del enlace (navegar a '#').

            // Quita la clase 'active' de todos los enlaces.
            navLinks.forEach(l => l.classList.remove('active'));
            // Añade la clase 'active' solo al enlace clickeado.
            link.classList.add('active');

            // Obtiene la categoría del atributo 'data-category' del enlace.
            const category = link.dataset.category;
            // Obtiene las rutas de esa categoría desde el objeto de datos.
            const routesToShow = routesData[category];
            // Muestra las rutas de la categoría seleccionada.
            displayRoutes(routesToShow);
        });
    });

    // Añade un evento 'input' a la barra de búsqueda para filtrar en tiempo real.
    searchBar.addEventListener('input', (event) => {
        // Obtiene el texto de búsqueda y lo convierte a minúsculas para una búsqueda insensible a mayúsculas.
        const searchTerm = event.target.value.toLowerCase();
        // Crea un array vacío para todas las rutas.
        const allRoutes = [];
        // Llena el array con todas las rutas de todas las categorías.
        for (const category in routesData) {
            allRoutes.push(...routesData[category]);
        }
        // Filtra las rutas cuyo nombre incluye el término de búsqueda.
        const filteredRoutes = allRoutes.filter(route => route.name.toLowerCase().includes(searchTerm));
        // Muestra las rutas filtradas.
        displayRoutes(filteredRoutes);

        // Si se borra la búsqueda, muestra la primera categoría por defecto.
        if (searchTerm === '') {
            navLinks[0].click();
        } else {
            // Si hay una búsqueda, desactiva cualquier categoría activa en el menú.
            navLinks.forEach(l => l.classList.remove('active'));
        }
    });

    // Al cargar la página, muestra las búsquedas recientes.
    displayRecentSearches();
    // Simula un click en el primer enlace del menú para mostrar la primera categoría por defecto.
    navLinks[0].click();
});