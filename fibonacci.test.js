const { fibs } = require("./fibonacci.js")
const { fibsRec } = require("./fibonacci.js")

// fibonacci with normal loop
describe.skip(('fibonacci'), () => {
    test('fibonacci 0 should be [0]', () => {
        expect(fibs(0)).toStrictEqual([0])
    })

    test('fibonacci 1 should be [0, 1]', () => {
        expect(fibs(1)).toStrictEqual([0, 1])
    })

    test('fibonacci 2 should be [0, 1]', () => {
        expect(fibs(2)).toStrictEqual([0, 1])
    })

    test('fibonacci 3 should be [0, 1, 1]', () => {
        expect(fibs(3)).toStrictEqual([0, 1, 1])
    })

    test('fibonacci 4 should be [0, 1, 1, 2]', () => {
        expect(fibs(4)).toStrictEqual([0, 1, 1, 2])
    })

    test('fibonacci 8 should be [0, 1, 1, 2, 3, 5, 8, 13]', () => {
        expect(fibs(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13])
    })
})

// fibonacci with recursion
describe.skip(('fibonacci with recursion'), () => {
    test('fibonacci 0 should be [0]', () => {
        expect(fibsRec(0)).toStrictEqual([0])
    })

    test('fibonacci 1 should be [0, 1]', () => {
        expect(fibsRec(1)).toStrictEqual([0, 1])
    })

    test('fibonacci 2 should be [0, 1]', () => {
        expect(fibsRec(2)).toStrictEqual([0, 1])
    })

    test('fibonacci 3 should be [0, 1, 1]', () => {
        expect(fibsRec(3)).toStrictEqual([0, 1, 1])
    })

    test('fibonacci 8 should be [0, 1, 1, 2, 3, 5, 8, 13]', () => {
        expect(fibsRec(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13])
    })
})