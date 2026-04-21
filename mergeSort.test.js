const { mergeSort } = require("./mergeSort.js")

describe("mergeSort", () => {
    test("merge and sort []", () => {
        expect(mergeSort([])).toStrictEqual([])
    })

    test("merge and sort [1]", () => {
        expect(mergeSort([1])).toStrictEqual([1])
    })

    test("merge and sort [1, 2]", () => {
        expect(mergeSort([2, 1])).toStrictEqual([1, 2])
    })

    test("merge and sort [3, 2, 1, 13, 8, 5, 0, 1]", () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13])
    })

    test("merge and sort [105, 79, 100, 110]", () => {
        expect(mergeSort([105, 79, 100, 110])).toStrictEqual([79, 100, 105, 110])
    })

    test("merge and sort [8, 4, 6, 1, 7, 23]", () => {
        expect(mergeSort([8, 4, 6, 1, 7, 23])).toStrictEqual([1, 4, 6, 7, 8, 23])
    })

    test("merge and sort [1, 5, 9, 2, 6]", () => {
        expect(mergeSort([1, 5, 9, 2, 6])).toStrictEqual([1, 2, 5, 6, 9])
    })

})

describe("more mergesort testing", () => {
    // Already sorted
    test("merge and sort [1, 2, 3, 4, 5]", () => {
        expect(mergeSort([1, 2, 3, 4, 5])).toStrictEqual([1, 2, 3, 4, 5])
    })

    // Reverse sorted
    test("merge and sort [5, 4, 3, 2, 1]", () => {
        expect(mergeSort([5, 4, 3, 2, 1])).toStrictEqual([1, 2, 3, 4, 5])
    })

    // All duplicates
    test("merge and sort [3, 3, 3, 3]", () => {
        expect(mergeSort([3, 3, 3, 3])).toStrictEqual([3, 3, 3, 3])
    })

    // Negative numbers
    test("merge and sort [-3, -1, -7, -2]", () => {
        expect(mergeSort([-3, -1, -7, -2])).toStrictEqual([-7, -3, -2, -1])
    })

    // Mix of negative and positive
    test("merge and sort [-5, 3, -1, 0, 2]", () => {
        expect(mergeSort([-5, 3, -1, 0, 2])).toStrictEqual([-5, -1, 0, 2, 3])
    })

    // Large odd-length array (specifically targets your original bug)
    test("merge and sort [9, 3, 7, 1, 5, 8, 2]", () => {
        expect(mergeSort([9, 3, 7, 1, 5, 8, 2])).toStrictEqual([1, 2, 3, 5, 7, 8, 9])
    })
})