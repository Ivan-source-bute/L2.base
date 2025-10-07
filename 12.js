function longest(arr, n) {
    let sorted = [...arr].sort((a, b) => {
        if (b.length !== a.length) {
            return b.length - a.length;
        } else {
            return arr.indexOf(a) - arr.indexOf(b);
        }
    });
    return sorted[n - 1];
}