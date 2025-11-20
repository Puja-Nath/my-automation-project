// This describes a group of tests
describe('Login Tests on Sauce Demo', () => {
  // This runs before each test
  beforeEach(() => {
    // Visit the website
    cy.visit('https://www.saucedemo.com/');
  });

  // Test 1: Good login
  it('should login with correct credentials', () => {
    // Type username
    cy.get('#user-name').type('standard_user');
    // Type password
    cy.get('#password').type('secret_sauce');
    // Click login button
    cy.get('#login-button').click();
    // Check if we see the products page (look for text)
    cy.contains('Products').should('be.visible');
    // Now add an item to cart
    cy.get('.inventory_item').first().find('.btn_inventory').click();
    // Check cart has 1 item
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  // Test 2: Bad login
  it('should show error with wrong credentials', () => {
    // Type wrong username
    cy.get('#user-name').type('wrong_user');
    // Type wrong password
    cy.get('#password').type('wrong_pass');
    // Click login
    cy.get('#login-button').click();
    // Check for error message
    cy.contains('Username and password do not match').should('be.visible');
  });

  // Test 3: Logout after login

  it('should logout after successful login', () => {
    // Type username
    cy.get('#user-name').type('standard_user');
    // Type password
    cy.get('#password').type('secret_sauce');
    // Click login button
    cy.get('#login-button').click();
    // Check we're logged in (see Products text)
    cy.contains('Products').should('be.visible');
    // Open the menu (burger icon)
    cy.get('#react-burger-menu-btn').click();
    // Wait a tiny bit for menu to open (Cypress is fast, but sites sometimes need this)
    cy.wait(500); // 500 ms = half second
    // Click logout link
    cy.get('#logout_sidebar_link').click();
    // Check we're back at login page (look for Login button)
    cy.contains('Login').should('be.visible');
  });

    // Test 4: Check price of an item after login
  it('should verify the price of the first item', () => {
    // Type username
    cy.get('#user-name').type('standard_user');
    // Type password
    cy.get('#password').type('secret_sauce');
    // Click login button
    cy.get('#login-button').click();
    // Check we're on products page
    cy.contains('Products').should('be.visible');
    // Find the first item's price (it's in a div with class .inventory_item_price)
    cy.get('.inventory_item').first().find('.inventory_item_price').should('have.text', '$29.99');
  });

    // Test 5: Sort prices low to high
  it('should sort items by price low to high', () => {
    // Type username
    cy.get('#user-name').type('standard_user');
    // Type password
    cy.get('#password').type('secret_sauce');
    // Click login button
    cy.get('#login-button').click();
    // Check we're on products page
    cy.contains('Products').should('be.visible');
    // Find the sort dropdown and pick "Price (low to high)"
    cy.get('.product_sort_container').select('lohi');
    // Now get all the prices on the page
    cy.get('.inventory_item_price').then((prices) => {
      // Turn prices into numbers (like remove $ and make array)
      const priceNumbers = [...prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      // Check if they are sorted low to high (compare each to the next)
      for (let i = 0; i < priceNumbers.length - 1; i++) {
        expect(priceNumbers[i]).to.be.lte(priceNumbers[i + 1]);
      }
    });
  });
});