// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using CommonJS syntax (más compatible con Windows):
require('./commands')

// Alternatively you can use ES2015 syntax:
// import './commands'

// Comando personalizado para drag and drop
Cypress.Commands.add('dragAndDrop', (sourceSelector, targetSelector) => {
  cy.get(sourceSelector).trigger('mousedown', { which: 1 });
  cy.get(targetSelector).trigger('mousemove').trigger('mouseup');
});

// Comando personalizado para simular drag and drop con react-beautiful-dnd
Cypress.Commands.add('dragTo', { prevSubject: 'element' }, (subject, targetSelector) => {
  const dataTransfer = new DataTransfer();
  
  cy.wrap(subject)
    .trigger('dragstart', { dataTransfer })
    .trigger('drag', { dataTransfer });
    
  cy.get(targetSelector)
    .trigger('dragover', { dataTransfer })
    .trigger('drop', { dataTransfer });
    
  cy.wrap(subject)
    .trigger('dragend', { dataTransfer });
});
