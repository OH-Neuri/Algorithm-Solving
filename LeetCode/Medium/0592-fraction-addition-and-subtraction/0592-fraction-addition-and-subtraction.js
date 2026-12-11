/**
 * @param {string} expression
 * @return {string}
 */
var fractionAddition = function(expression) {
    const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
    // 1. 분수 단위로 자르고 [분자, 분모]로 바꾸기
    // "-1/2+1/3" → "+-1/2+1/3" → ["", "-1/2", "1/3"] → [[-1, 2], [1, 3]]
    const fractions = expression
        .replaceAll('-', '+-')
        .split('+')
        .filter(Boolean)  
        .map(f=>f.split('/').map(Number))

    // 2. 분모의 최소 공배수
    const lcmDen = fractions.reduce((acc, [, d]) => acc / gcd(acc, d) * d, 1);

    // 3. 통분해서 분자 더하기
    const sum = fractions.reduce((acc, [n, d]) => acc + n * (lcmDen / d), 0);

    // 4. 약분
    const g = gcd(sum,lcmDen)
    return `${sum/g}/${lcmDen/g}`
};

// 분수의 덧셈과 뺄셈 연산을 나타내는 문자열 표현식이 주어지면, 계산 결과를 문자열 형식으로 반환하십시오.

// 최종 결과는 약분할 수 없는 분수여야 합니다. 최종 결과가 정수인 경우, 분모가 1인 분수 형식으로 변환하십시오. 따라서 이 경우, 2는 2/1로 변환되어야 합니다.