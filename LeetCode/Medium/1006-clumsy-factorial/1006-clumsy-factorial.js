/**
 * @param {number} n
 * @return {number}
 */
var clumsy = function(n) {
    if(n==1) return 1

    let nCnt = n
    let opIdx = 0
    const sumArr = []

    let sum = 0
    while(nCnt > 1){
        if(opIdx % 4 == 0){
            sum = nCnt * (nCnt - 1)
        }else if(opIdx % 4 == 1){
            sum = Math.trunc(sum / (nCnt - 1)) 

            if(sumArr.length==0) sumArr.push(sum)
            else sumArr.push(sum*-1)
            sum = 0
        }else if(opIdx % 4 == 2){
            sumArr.push(nCnt-1)
        }
        opIdx++
        nCnt--
    }

    if(sum>0){
        if(opIdx % 4 == 2 || sumArr.length==0){
            sumArr.push(sum)
        }else {
            sumArr.push(-sum)
        }
    }

    if(opIdx % 4 == 0){
        sumArr.push(-1)
    }

    return sumArr.reduce((acc, val)=> acc + val, 0)
}

// 양정수 n의 계승은 n 이하인 모든 양정수의 곱입니다.

// 예를 들어, 계승(10) = 10 × 9 × 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1입니다.
// 우리는 곱셈 연산('*')을 고정된 순서대로 곱셈, 나눗셈('/'), 덧셈('+'), 뺄셈('-') 연산으로 교체하여 정수를 내림차순으로 배열함으로써 '서툰 계승'을 계산합니다.

// 예를 들어, clumsy(10) = 10 * 9 / 8 + 7 - 6 * 5 / 4 + 3 - 2 * 1입니다.
// 그러나 이러한 연산들은 여전히 일반적인 산술 연산 순서에 따라 적용됩니다. 즉, 덧셈이나 뺄셈 단계보다 먼저 모든 곱셈과 나눗셈 단계를 수행하며, 곱셈과 나눗셈 단계는 왼쪽에서 오른쪽으로 처리됩니다.

// 또한, 여기서 사용하는 나눗셈은 바닥 나눗셈(floor division)이므로 10 * 9 / 8 = 90 / 8 = 11이 됩니다.

// 정수 n이 주어지면, n의 'clumsy' 계승을 반환하십시오.

 