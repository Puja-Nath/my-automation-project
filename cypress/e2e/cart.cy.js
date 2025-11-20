// This groups our cart tests
describe('Cart Tests on Sauce Demo', () => {
  
  // This runs before each test: Log in and add one item to cart
  beforeEach(() => {
    // Visit site
    cy.visit('https://www.saucedemo.com/');
    // Log in with good info
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    // Check we're on products
    cy.contains('Products').should('be.visible');
    // Add first item to cart
    cy.get('.inventory_item').first().find('.btn_inventory').click();
    // Go to cart page
    cy.get('.shopping_cart_link').click();
    // Check we're in cart
    cy.contains('Your Cart').should('be.visible');
  });

  // Test 1: Check if cart has 1 item
  it('should show 1 item in cart', () => {
    // Look for the item name (should be there)
    cy.contains('Sauce Labs Backpack').should('be.visible');
    // Check quantity is 1
    cy.get('.cart_quantity').should('have.text', '1');
  });

   // Test 2: Remove item from cart
  it('should remove item from cart', () => {
    // Click remove button (more specific to the item)
    cy.get('.cart_item .btn_secondary').click();
    // Check no items left (no cart item class)
    cy.get('.cart_item').should('not.exist');
    // Check cart badge gone
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  // Test 3: Continue shopping from cart
  it('should go back to products from cart', () => {
    // Click continue shopping button
    cy.get('#continue-shopping').click();
    // Check back on products page
    cy.contains('Products').should('be.visible');
  });
});