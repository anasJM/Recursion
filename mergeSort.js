// merge and sort arrays 
function mergeSort(array) {
    if (array.length === 0) return []
    else if (array.length === 1) return array

    if (array.length > 1) {
        let subArray1 = []
        let subArray2 = []
        let mid = Math.floor(array.length / 2)

        subArray1 = array.slice(0, mid)
        subArray2 = array.slice(mid)

        return merge(mergeSort(subArray1), mergeSort(subArray2))
    }
}

// merge function
function merge(array1, array2, result = []) {
    let i = 0
    let j = 0
    while (i < array1.length && j < array2.length) {
        if (array1[i] > array2[j]) {
            result.push(array2[j])
            j++
        } else {
            result.push(array1[i])
            i++
        }
    }

    for (; i < array1.length; i++) {
        result.push(array1[i])
    }

    for (; j < array2.length; j++) {
        result.push(array2[j])
    }
    // console.log(`this is from merge:\narray 1: ${array1} \narray 2: ${array2}`)
    // console.log(`this is from merge function: result: ${result}`)
    return result
}

module.exports = { mergeSort }