describe('Purchase', () => {
    it('Purchase checkout flow', () => {
        cy.login()
        cy.addProductToCart('test.allthethings()-t-shirt-(red)')
        cy.checkout()
        cy.informationCheckout()
        cy.overview()
        cy.resetAppState()

    })
    it('Removing items from shopping cart', () => {
        cy.login()
        cy.addProductToCart('sauce-labs-backpack')
        cy.addProductToCart('sauce-labs-bike-light')
        cy.checkShoppingCartWithItems()
        cy.removeProductToCart('sauce-labs-backpack')
        cy.removeProductToCart('sauce-labs-bike-light')
        cy.checkShoppingCartEmpty()
    })
}) 