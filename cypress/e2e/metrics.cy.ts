describe('Metrics Display', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/dashboard', {
      statusCode: 200,
      fixture: 'dashboard.json',
    }).as('getDashboardData')

    cy.visit('/')
    cy.wait('@getDashboardData')
  })

  it('should display all four main metrics', () => {
    const metrics = ['ARR', 'CASH BALANCE', 'CASH BURN', 'OPEN AR']

    metrics.forEach((metric) => {
      cy.contains(metric).should('be.visible')
    })
  })

  it('should display ARR metric with correct value and trend', () => {
    cy.contains('ARR')
      .parent()
      .within(() => {
        cy.contains('$25,560,000').should('be.visible')
        cy.contains('Up 2.3% this period').should('be.visible')
        cy.contains('+$580,000').should('be.visible')
      })
  })

  it('should display Cash Balance metric with down trend', () => {
    cy.contains('CASH BALANCE')
      .parent()
      .within(() => {
        cy.contains('$15,000,670').should('be.visible')
        cy.contains('Down 6.8% this period').should('be.visible')
        cy.contains('-$1,098,330').should('be.visible')
      })
  })

  it('should display Cash Burn with time period and subtitle', () => {
    cy.contains('CASH BURN (6m Avg)').should('be.visible')
    cy.contains('CASH BURN')
      .parent()
      .within(() => {
        cy.contains('$1,100,453').should('be.visible')
        cy.contains('15-month runway').should('be.visible')
      })
  })

  it('should display Open AR with subtitle', () => {
    cy.contains('OPEN AR')
      .parent()
      .within(() => {
        cy.contains('$15,000,670').should('be.visible')
        cy.contains('$1,500 overdue').should('be.visible')
      })
  })
})
