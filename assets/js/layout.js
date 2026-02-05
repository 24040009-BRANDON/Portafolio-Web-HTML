function renderLayout(pathPrefix, activePage) {
    // Renderizar Navbar
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
        // Lógica para clase activa
        const isActive = (page) => activePage === page ? 'active' : '';
        const isDropdownActive = activePage.includes('unidad') ? 'active' : '';

        navbarContainer.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark-green sticky-top shadow-sm">
            <div class="container">
                <a class="navbar-brand d-flex align-items-center" href="${pathPrefix}index.html">
                    <i class="bi bi-folder-check me-2 fs-4"></i>
                    <div class="d-flex flex-column">
                        <span class="fw-bold">Portafolio de Evidencias</span>
                    </div>
                </a>
                
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link ${isActive('inicio')}" href="${pathPrefix}index.html">
                                <i class="bi bi-house-door me-1"></i> Inicio
                            </a>
                        </li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle ${isDropdownActive}" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                <i class="bi bi-collection me-1"></i> Unidades
                            </a>
                            <ul class="dropdown-menu border-0 shadow-lg" aria-labelledby="navbarDropdown">
                                <li><a class="dropdown-item" href="${pathPrefix}unidades/unidad1.html">Unidad 1: Introducción</a></li>
                                <li><a class="dropdown-item" href="${pathPrefix}unidades/unidad2.html">Unidad 2: Implementación API</a></li>
                                <li><a class="dropdown-item" href="${pathPrefix}unidades/unidad3.html">Unidad 3: Desarrollo API</a></li>
                                <li><a class="dropdown-item" href="${pathPrefix}unidades/unidad4.html">Unidad 4: Implementación Final</a></li>
                            </ul>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link ${isActive('nosotros')}" href="${pathPrefix}nosotros.html">
                                <i class="bi bi-people me-1"></i> Nosotros
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        `;
    }

    // Renderizar Footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = `
        <footer class="footer">
            <div class="container">
                <div class="row">
                    <div class="col-lg-4 mb-4 mb-lg-0">
                        <h5 class="fw-bold mb-3">
                            <i class="bi bi-folder-check me-2"></i>
                            Portafolio de Evidencias
                        </h5>
                        <p class="text-white small">
                            Documentación completa del curso Desarrollo Web Orientado a Servicios.
                            Implementación de arquitecturas SOA y APIs modernas.
                        </p>
                    </div>
                    
                    <div class="col-lg-4 mb-4 mb-lg-0">
                        <h6 class="fw-bold mb-3">Información Académica</h6>
                        <ul class="list-unstyled small">
                            <li class="mb-2">
                                <i class="bi bi-person-circle me-2 text-teal-light"></i>
                                <strong>Alumnos:</strong> Cristian Avendaño del Solar y Brandon Arreola Cortés
                            </li>
                            <li class="mb-2">
                                <i class="bi bi-building me-2 text-teal-light"></i>
                                <strong>Universidad:</strong> Universidad Tecnológica de Coahuila
                            </li>
                            <li class="mb-2">
                                <i class="bi bi-calendar-event me-2 text-teal-light"></i>
                                <strong>Periodo:</strong> Enero - Abril 2026
                            </li>
                        </ul>
                    </div>
                    
                    <div class="col-lg-4">
                        <h6 class="fw-bold mb-3">Enlaces Rápidos</h6>
                        <div class="d-flex gap-3 mb-3">
                            <a href="https://github.com/cristianavendano-code" target="_blank" class="social-link">
                                <i class="bi bi-github"></i>
                            </a>
                            <a href="mailto:24040011@alumno.utc.edu.mx" class="social-link">
                                <i class="bi bi-envelope"></i>
                            </a>
                        </div>
                        <p class="text-white small mb-0">
                            © 2026 Portafolio de Evidencias.<br>
                            Desarrollo Web Orientado a Servicios.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
        `;
    }
}