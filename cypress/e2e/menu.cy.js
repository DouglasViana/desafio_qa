describe('Menu', () => {
    it('Menu navigation', () => {
        cy.login()
        cy.menuOptions('about')
        cy.get('.MuiTypography-body2').should('contain', 'Chuan Au')
    })
})
