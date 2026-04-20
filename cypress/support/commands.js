Cypress.Commands.add('login', () => {
    cy.visit('/')

    cy.fixture('user').then((user) => {
        cy.get('[data-test="username"]').type(user.username)
        cy.get('[data-test="password"]').type(user.password)
    })

    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="shopping-cart-link"]').should('be.visible')
})

Cypress.Commands.add('addProductToCart', (product) => {
    cy.get(`[data-test="add-to-cart-${product}"]`)
        .click()

    cy.get(`[data-test="remove-${product}"]`)
        .should('exist')
})

Cypress.Commands.add('checkout', () => {
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="checkout"]').click()
})

Cypress.Commands.add('informationCheckout', () => {
    cy.fixture('information').then((information) => {
        cy.get('[data-test="firstName"]').type(information.firstName)
        cy.get('[data-test="lastName"]').type(information.lastName)
        cy.get('[data-test="postalCode"]').type(information.zip)
    })
    cy.get('[data-test="continue"]').click()
})

Cypress.Commands.add('overview', () => {
    cy.get('[data-test="total-label"]').should('be.visible')
    cy.get('[data-test="finish"]').click()
    cy.get('[data-test="pony-express"]').should('be.visible')
    cy.contains('Thank you for your order!')

})

Cypress.Commands.add('menuOptions', (option) => {
    cy.get('button[id="react-burger-menu-btn"]').click()
    cy.get(`[data-test="${option}-sidebar-link"]`)
        .should('be.visible')
        .click()
})

Cypress.Commands.add('removeProductToCart', (product) => {
    cy.get(`[data-test="remove-${product}"]`)
        .click()
    cy.get(`[data-test="add-to-cart-${product}"]`)
        .should('exist')
})

Cypress.Commands.add('checkShoppingCartWithItems', () => {
    cy.get('[data-test="shopping-cart-badge"]').should('be.visible')
})

Cypress.Commands.add('checkShoppingCartEmpty', () => {
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
})




Cypress.Commands.add('resetAppState', () => {
    cy.menuOptions('reset')
    cy.get('.bm-cross-button').click()
    cy.menuOptions('logout')
})