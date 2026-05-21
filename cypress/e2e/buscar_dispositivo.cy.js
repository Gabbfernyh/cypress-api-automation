/// <reference types="cypress" />

describe('Buscar Dispositivo', () => {
    it('Buscar dispositivos', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects'
        }).then((res) => {
            expect(res.status).to.eq(200)
            // expect(res.body.id).to.eq("1")
            // expect(res.body.name).to.eq('Google Pixel 6 Pro')
        })
    })

    it('Buscar dispositivo existente', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects/1'
        }).then((res) => {
            expect(res.status).to.eq(200)
            expect(res.body.id).to.eq("1")
            expect(res.body.name).to.eq('Google Pixel 6 Pro')
        })
    })

    it('Buscar dispositivo inexistente', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.restful-api.dev/objects/xpto',
            failOnStatusCode: false
        }).then((res) => {
            expect(res.status).to.eq(404)
            expect(res.body.error).to.eq('Object with id=xpto was not found.')
        })
    })

    it('Deletar dispositivo', () => {
        cy.request({
            method: 'DELETE',
            url: 'https://api.restful-api.dev/objects/1',
            failOnStatusCode: false
        }).then((res) => {
            expect(res.status).to.eq(405)
        })
    })
})
