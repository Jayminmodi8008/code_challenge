describe("API Tests for Current Weather Data API", () => {

    const apibaseurl = Cypress.config('apibaseurl');
    const APIkey = Cypress.env('APIkey');
    const lat = '60.45';
    const lon = '-38.67';

    //if API key is missing, throw error
    before(() => {
    if (!APIkey) {
      throw new Error(
        "OpenWeather API key not set. Provide it with `--env APIkey=YOUR_KEY` or in cypress.env.json."
      );
    }
    });


    //Validate repose from GET request with valid parameters
    it("Validates the response for given coordinates", () => {
        
        cy.request({
            method: "GET",
            url: `${apibaseurl}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIkey}`,
        }).then((r) => {
            const body = r.body;
            expect(r.status).to.eq(200);
            expect(r.duration).to.be.lessThan(2000);
            expect(r.headers).to.have.property('content-type').and.include('application/json');

            expect(body).to.include.keys(
                    'coord',
                    'weather',
                    'base',
                    'main',
                    'visibility',
                    'wind',
                    'sys',
                    'timezone'
                );
            expect(body.coord).to.have.property('lon', parseFloat(lon));
            expect(body.coord).to.have.property('lat', parseFloat(lat));

            body.weather.forEach((w) => {
                expect(w).to.have.all.keys('id', 'main', 'description', 'icon'); 
            });

            expect(body).to.have.property('main');
                expect(body.main).to.have.all.keys(
                    'temp',
                    'feels_like',
                    'temp_min',
                    'temp_max',
                    'pressure',
                    'humidity',
                    'sea_level',
                    'grnd_level'
                );
            expect(body.main.temp).to.be.a("number");
            expect(body.main.humidity).to.be.within(0, 100);
            expect(body.sys).to.have.all.keys( 'sunrise', 'sunset');
        })
    })


    //Validate response for invalid API key
    it("Validates Error on invalid API key", () => {

        cy.request({
            method: "GET",
            url: `${apibaseurl}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=INVALID_KEY`,
            failOnStatusCode: false,
        }).then((r) => {
            const body = r.body;
            expect(r.status).to.eq(401);
            expect(body.message).to.include("Invalid API key");
        })    
    })


    //Validate response for missing parameters
    const testCases = [
        { testName: "Validates Error on missing lat",lat:'', lon: '-38.67'  },
        { testName: "Validates Error on missing lon", lat: '60.45', lon:'' },
        ];

        testCases.forEach((data) => {
            it(data.testName, () => {
   
         cy.request({
            method: "GET",
            url: `${apibaseurl}/data/2.5/weather?lat=${data.lat}&lon=${data.lon}&appid=${APIkey}`,
            failOnStatusCode: false,
        }).then((r) => {
            const body = r.body;
            expect(r.status).to.eq(400);
            expect(body).to.have.property('message',"Nothing to geocode");
        })

        })
    })

});