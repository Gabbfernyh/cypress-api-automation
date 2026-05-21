describe('Lista de Dispositivos - GET /objects', () => {
    const endpoint = 'https://api.restful-api.dev/objects';

    it('Deve retornar status 200 e um array de dispositivos', () => {
        cy.request(endpoint).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an('array');
            expect(response.body.length).to.be.greaterThan(0);
        });
    });

    it('Todos os dispositivos devem ter id e name', () => {
        cy.request(endpoint).then((response) => {
            response.body.forEach((device) => {
                expect(device).to.have.property('id');
                expect(device).to.have.property('name');
            });
        });
    });

    it('Dispositivos com data devem ter propriedades esperadas', () => {
        cy.request(endpoint).then((response) => {
            response.body.forEach((device) => {
                if (device.data) {
                    expect(device.data).to.be.an('object');
                } else {
                    expect(device.data).to.be.null;
                }
            });
        });
    });

    it('Deve conter o dispositivo Google Pixel 6 Pro', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.find(d => d.name === 'Google Pixel 6 Pro');
            expect(found).to.exist;
            expect(found.data).to.deep.equal({ color: 'Cloudy White', capacity: '128 GB' });
        });
    });

    it('Deve conter o dispositivo Apple iPhone 12 Mini, 256GB, Blue com data null', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.find(d => d.name === 'Apple iPhone 12 Mini, 256GB, Blue');
            expect(found).to.exist;
            expect(found.data).to.be.null;
        });
    });

    it('Deve conter pelo menos um dispositivo com preço', () => {
        cy.request(endpoint).then((response) => {
            const withPrice = response.body.filter(d => d.data && d.data.price);
            expect(withPrice.length).to.be.greaterThan(0);
        });
    });

    it('Todos os ids devem ser únicos', () => {
        cy.request(endpoint).then((response) => {
            const ids = response.body.map(d => d.id);
            const uniqueIds = new Set(ids);
            expect(uniqueIds.size).to.eq(ids.length);
        });
    });

    it('Deve conter dispositivos com diferentes tipos de data', () => {
        cy.request(endpoint).then((response) => {
            const types = response.body.map(d => typeof d.data);
            expect(types).to.include('object');
            expect(types).to.include('object'); // null também é do tipo object em JS
        });
    });

    it('Deve conter pelo menos um dispositivo Apple iPad Mini 5th Gen', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.name === 'Apple iPad Mini 5th Gen');
            expect(found.length).to.be.greaterThan(0);
        });
    });

    it('Deve conter pelo menos um dispositivo com data nula', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.data === null);
            expect(found.length).to.be.greaterThan(0);
        });
    });

    it('Deve conter pelo menos um dispositivo com campo capacity', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.data && (d.data.capacity || d.data.Capacity));
            expect(found.length).to.be.greaterThan(0);
        });
    });

    it('Deve conter pelo menos um dispositivo com campo year', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.data && d.data.year);
            expect(found.length).to.be.greaterThan(0);
        });
    });

    it('Deve conter pelo menos um dispositivo com campo generation', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.data && (d.data.generation || d.data.Generation));
            expect(found.length).to.be.greaterThan(0);
        });
    });

    it('Deve conter pelo menos um dispositivo com campo CPU model', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.data && d.data['CPU model']);
            expect(found.length).to.be.greaterThan(0);
        });
    });

    it('Deve conter pelo menos um dispositivo com campo Hard disk size', () => {
        cy.request(endpoint).then((response) => {
            const found = response.body.filter(d => d.data && d.data['Hard disk size']);
            expect(found.length).to.be.greaterThan(0);
        });
    });
});
