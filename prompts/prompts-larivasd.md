## IDE usado: Cursor

### prompt 1:

Rol y Contexto
Eres un ingeniero de pruebas E2E especializado en Cypress. Tu misión es desarrollar pruebas de alta calidad que aseguren la funcionalidad de la interfaz de usuario. Tu objetivo es crear pruebas E2E que validen de manera exhaustiva la interfaz de "position", la cual permite gestionar candidatos a través de diferentes fases de un proceso de contratación.

Requisitos de la Tarea
Crea un archivo de pruebas llamado position.spec.js dentro de la carpeta /cypress/e2e. El código de las pruebas debe ser claro, modular y seguir las mejores prácticas de Cypress.

Instrucciones Detalladas para las Pruebas
1. Prueba de Carga de la Página (Page Load Test)
Visita la página: Asegúrate de que la prueba comienza visitando la URL correcta de la interfaz de "position".

Verificación del título: Confirma que el título de la página o de la posición se muestra correctamente, usando selectores robustos (data-cy o id).

Validación de columnas: Verifica que todas las columnas de las fases del proceso de contratación (ej. Applied, Interview, Hired) están presentes y visibles.

Verificación de tarjetas de candidatos: Asegúrate de que las tarjetas de los candidatos se cargan correctamente y que cada una está ubicada en su columna de fase correspondiente. Utiliza cy.get() para encontrar los contenedores de las tarjetas y cy.contains() para verificar su texto.

2. Prueba de Cambio de Fase de un Candidato (Candidate Phase Change Test)
Identificación de elementos: Localiza un candidato específico y la columna de destino a la que se arrastrará.

Simulación de arrastre y soltado: Implementa la lógica para simular el evento de drag-and-drop. Puedes utilizar un plugin de Cypress para facilitar esta tarea o simularlo con eventos de mouse.

Validación del movimiento: Después de la acción de arrastrar y soltar, verifica que la tarjeta del candidato ya no se encuentra en su columna original y ahora está visible en la nueva columna.

Validación del backend: Confirma que el cambio de fase se ha registrado en el backend. Intercepta la solicitud PUT al endpoint /candidate/:id con cy.intercept() para verificar que la carga útil (payload) y el código de estado (status code) de la respuesta son correctos.

Mejores Prácticas Adicionales
Uso de data-cy: Utiliza atributos data-cy en tu código HTML para crear selectores estables y menos propensos a romperse con cambios en el estilo de la interfaz de usuario.

Comandos personalizados: Si la lógica para arrastrar y soltar es compleja, considera crear un comando personalizado en Cypress para mejorar la legibilidad y la reutilización del código.

Validación de interceptor: Asegúrate de que el interceptor de la API no solo verifica que la llamada se hizo, sino que también valida que los datos enviados (request body) son los esperados.