describe('OrangeHRM - Dashboard Tests', () => {

  it('should display dashboard after login', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.contains('Dashboard').should('be.visible');
    cy.contains('Quick Launch').should('be.visible');
  });
});