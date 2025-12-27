describe('Tab Navigation', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/dashboard', {
      statusCode: 200,
      fixture: 'dashboard.json',
    }).as('getDashboardData')

    cy.visit('/')
    cy.wait('@getDashboardData')
  })

  it('should display all navigation tabs', () => {
    const expectedTabs = [
      'Overview',
      'Cash Flow',
      'Transactions',
      'Audits',
      'Documents',
      'Analytics',
      'AI CFO',
    ]

    expectedTabs.forEach((tab) => {
      cy.contains('button', tab).should('be.visible')
    })
  })

  it('should navigate between multiple tabs', () => {
    const tabs = ['Overview', 'Cash Flow', 'Transactions', 'Audits']

    tabs.forEach((tab) => {
      cy.contains('button', tab).click()
      cy.contains('button', tab).should(
        'have.class',
        'text-[var(--dime-title-purple)]'
      )
    })
  })
})
