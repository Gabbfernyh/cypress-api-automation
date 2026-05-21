describe("Cadastrar Dispositivo", () => {
    it('Cadastrar dispositivo com sucesso', () => {
        cy.request({
            method: 'POST',
            url: 'https://api.restful-api.dev/objects',
            body: {
                name: "Violão Yamaha C40 Folk aço",
                data: {
                    color: "Cloudy White",
                    year: 2023,
                    price: 1200,
                    "strings model": "Aço 0.52",
                    release_date: "2023-01-01",
                    manufacturer: "Yamaha"
                }
            }
        }).then((res) => {
            expect(res.status).to.eq(200)
            expect(res.body.id).not.to.empty;
            expect(res.body.name).to.eq('Violão Yamaha C40 Folk aço')
            expect(res.body.createdAt).to.greaterThan(0)
        })
    })
})