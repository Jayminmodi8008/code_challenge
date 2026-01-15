describe('UI Tests for OpenWeatherMap Website', () => {

  const sel = {
    mapPane: '.leaflet-map-pane',
    logo: 'img[alt="logo"]',
    signIn: 'li.user-li a',
    tempHeading: '.heading',
    ullaAssistanceTitle: 'div.banner-pop-up-content h3',
    searchBox: 'input[placeholder="Search city"]',
    dropdownItem: 'ul.search-dropdown-menu li',
    currentCityTitle: '.current-container.mobile-padding div h2',
  };


//runs before each test in the block
beforeEach(() => {

    // intercept the One Call API so we can wait for it
    cy.intercept('GET', '**/data/2.5/onecall**')
      .as('onecall');

    // visit Openweathermapper website (triggers the onecall request)
    cy.visit('/');

    //Verify Page load sucessfuly by verifying last API call load successfully
    cy.wait('@onecall',{timeout:20000})
      .its('response.statusCode')
      .should('eq', 200);
    cy.title()
      .should('include','OpenWeatherMap');

});


it('Verify Key Components of OpenWeatherMap ', () => {
    
    // get the element for MAP by class .leaflet-map-pane and log its style attribute
    cy.get(sel.mapPane)
      .should('have.attr', 'style')
      .and('include', 'translate3d');

    //Verify the Logo is visible
    cy.get(sel.logo)
      .should('be.visible');
       
    //Verify Sign In button is Present
    cy.get(sel.signIn)
      .should('be.visible');

    //Verify DefaultTemperature Unit as Celsius
    cy.get(sel.tempHeading)
      .should('contain.text','°C');

    //Verify Ulla Weather assistance is visible
    cy.get(sel.ullaAssistanceTitle)
      .should('be.visible');    
        
})


it('Search box exists and accepts input', () => {
    cy.get(sel.searchBox)
      .should('be.visible')
      .and('be.enabled')
      .as('searchBox');

    // Type and verify input value
    cy.get('@searchBox')
      .clear()
      .type('Toronto{enter}')

    cy.contains(sel.dropdownItem, 'Toronto, CA', { matchCase: false})
      .should('be.visible')
      .click();

    //Verify that the city is updated to Toronto
    cy.get(sel.currentCityTitle)
      .should('have.text', 'Toronto, CA');
});


});