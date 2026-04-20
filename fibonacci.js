// fibonacci using loop
function fibs(n, array = []) {
    for (let i = 0; i <= n; i++) {
        if (i <= 1) {
            array.push(i)
        } else if (i < n) {
            array.push(array[i - 1] + array[i - 2])
        }
    }
    return array
}

// fibonacci using recursive
function fibsRec(n) {
    if (n === 0) return [0];
    if (n <= 2) return [0, 1];

    const prev = fibsRec(n - 1);

    prev.push(prev[prev.length - 1] + prev[prev.length - 2]);
    console.log(prev)
    return prev;
}

module.exports = { fibs, fibsRec }