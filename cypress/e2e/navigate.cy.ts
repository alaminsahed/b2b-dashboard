describe('Basic Navigation', () => {
  it('should navigate to the dashboard homepage', () => {
    cy.intercept('GET', '**/dashboard', {
      statusCode: 200,
      fixture: 'dashboard.json',
    }).as('getDashboardData')

    cy.visit('/')
    cy.wait('@getDashboardData')

    cy.contains('Failed to load dashboard data').should('not.exist')

    cy.contains('$25,560,000').should('be.visible')
    cy.contains('Items to Review').should('be.visible')
  })

  it('should handle page load and render correctly', () => {
    cy.intercept('GET', '**/dashboard', {
      statusCode: 200,
      fixture: 'dashboard.json',
    }).as('getDashboardData')

    cy.visit('/')
    cy.wait('@getDashboardData')

    cy.get('body').should('be.visible')
    cy.url().should('include', '/')

    cy.contains('Failed to load dashboard data').should('not.exist')

    cy.contains('ARR').should('be.visible')
  })
})
