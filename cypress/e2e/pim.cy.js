describe('OrangeHRM - PIM Tests', () => {

  it('should navigate to PIM module', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.contains('PIM').click();
    cy.contains('Employee Information').should('be.visible');
  });

  it('should add a new employee', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.contains('PIM').click();
    cy.contains('Add Employee').click();
    cy.get('input[name="firstName"]').type('Test');
    cy.get('input[name="lastName"]').type('User123');
    
    cy.get('button[type="submit"]').click();

    cy.contains('Success').should('be.visible');
  });

  it('should search for an employee', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.contains('PIM').click();

    // Search for existing employee
    cy.get('input[placeholder="Type for hints..."]').first().type('Paul');
    cy.get('button[type="submit"]').click();

    cy.contains('Paul Collings').should('be.visible');
  });

});
 