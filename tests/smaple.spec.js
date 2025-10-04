const {test, expect} = require('@playwright/test')

test("my first test", async function({page}){
    expoect(100).toBe(100)

})

test("my second test", async function({page}){
    expect(100).toBe(101)
 
})

test.only("my third test", async function({page}){
    expect(2.0).toBe(2.0)
})