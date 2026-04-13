// fibonacci.js
// fibonacci.js
function fibonacci(n) {
    if (n < 0) {
        throw new Error("Input harus bilangan bulat positif");
    }

    function fibRecursive(k) {
        if (k === 0) return 0;
        if (k === 1) return 1;
        return fibRecursive(k - 1) + fibRecursive(k - 2);
    }

    const series = [];
    for (let i = 0; i <= n; i++) {
        series.push(fibRecursive(i));
        console.log(series);
    }

    // Kembalikan elemen terakhir jika dibutuhkan
    return series;
}



// Jangan hapus kode di bawah ini!
export default fibonacci;
