var clumsy = function(n) {
    const st = [n];
    let op = 0;
    for (let x = n - 1; x >= 1; x--) {
        if (op === 0) st.push(st.pop() * x);
        else if (op === 1) st.push(Math.trunc(st.pop() / x));
        else if (op === 2) st.push(x);
        else st.push(-x);
        op = (op + 1) % 4;
    }
    return st.reduce((a, b) => a + b, 0);
};