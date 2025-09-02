describe('Interfaz de Position - Pruebas Funcionales', () => {
  // Configuración base para las pruebas
  const POSITION_ID = 1; // ID de posición de prueba
  const BASE_URL = 'http://localhost:3000';
  const API_BASE_URL = 'http://localhost:3010';

  beforeEach(() => {
    // Interceptar llamadas a la API para simular datos de prueba
    cy.intercept('GET', `${API_BASE_URL}/positions/${POSITION_ID}/interviewFlow`, {
      fixture: 'interviewFlow.json'
    }).as('getInterviewFlow');

    cy.intercept('GET', `${API_BASE_URL}/positions/${POSITION_ID}/candidates`, {
      fixture: 'candidates.json'
    }).as('getCandidates');

    // Interceptar la llamada PUT para actualizar candidatos
    cy.intercept('PUT', `${API_BASE_URL}/candidates/*`, {
      statusCode: 200,
      body: { success: true }
    }).as('updateCandidate');
  });

  describe('1. Prueba de Carga de la Página', () => {
    it('debe cargar correctamente la página de position', () => {
      // Visitar la página de position
      cy.visit(`${BASE_URL}/positions/${POSITION_ID}`);

      // Verificar que el título de la página se muestra correctamente
      cy.get('[data-cy="position-title"]')
        .should('be.visible')
        .and('contain.text', 'Desarrollador Full Stack');

      // Verificar que las columnas de fases están presentes
      cy.get('[data-cy="stage-column"]')
        .should('have.length.at.least', 3)
        .each(($column) => {
          cy.wrap($column).should('be.visible');
        });

      // Verificar que los headers de las columnas están presentes
      cy.get('[data-cy="stage-header"]')
        .should('have.length.at.least', 3)
        .each(($header) => {
          cy.wrap($header).should('be.visible');
        });
    });

    it('debe mostrar el botón de navegación de regreso', () => {
      cy.visit(`${BASE_URL}/positions/${POSITION_ID}`);
      
      cy.contains('Volver a Posiciones')
        .should('be.visible');
    });
  });

  describe('2. Prueba de Interacción con Candidatos', () => {
    beforeEach(() => {
      cy.visit(`${BASE_URL}/positions/${POSITION_ID}`);
      // Esperar a que la página cargue completamente
      cy.get('[data-cy="position-title"]', { timeout: 10000 }).should('be.visible');
      cy.get('[data-cy="stage-column"]', { timeout: 10000 }).should('have.length.at.least', 1);
    });

    it('debe mostrar las tarjetas de candidatos', () => {
      // Verificar que las tarjetas de candidatos se cargan correctamente
      cy.get('[data-cy="candidate-card"]')
        .should('have.length.at.least', 1)
        .each(($card) => {
          cy.wrap($card).should('be.visible');
          // Verificar que cada tarjeta tiene un nombre de candidato
          cy.wrap($card).find('[data-cy="candidate-name"]').should('be.visible');
        });
    });

    it('debe mostrar las calificaciones de los candidatos', () => {
      cy.get('[data-cy="candidate-card"]').each(($card) => {
        // Verificar que cada tarjeta tiene elementos de calificación
        cy.wrap($card).find('[role="img"][aria-label="rating"]').should('exist');
      });
    });
  });

  describe('3. Pruebas de Responsividad', () => {
    it('debe ser responsiva en diferentes tamaños de pantalla', () => {
      cy.visit(`${BASE_URL}/positions/${POSITION_ID}`);

      // Probar en pantalla móvil
      cy.viewport(375, 667);
      cy.get('[data-cy="stage-column"]').should('be.visible');

      // Probar en tablet
      cy.viewport(768, 1024);
      cy.get('[data-cy="stage-column"]').should('be.visible');

      // Probar en desktop
      cy.viewport(1280, 720);
      cy.get('[data-cy="stage-column"]').should('be.visible');
    });
  });
});
