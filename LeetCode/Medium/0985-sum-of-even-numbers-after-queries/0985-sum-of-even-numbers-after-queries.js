/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var sumEvenAfterQueries = function(nums, queries) {
    const result = []
    let evenSum = sum(nums)

    for(let [vali, indexi] of queries){
        const isEvenBefore = nums[indexi] % 2 === 0
        const beforeNum = nums[indexi]

        nums[indexi] = nums[indexi] + vali
    
        const isEvenAfter = nums[indexi] % 2 === 0 

        // 짝 > 짝 (변화량)
        if(isEvenBefore && isEvenAfter){
            evenSum += vali
        }
        // 짝 > 홀 (짝수만큼)
        if(isEvenBefore && !isEvenAfter){
            evenSum -= beforeNum
        }
        // 홀 > 짝 (짝수만큼)
        if(!isEvenBefore && isEvenAfter){
            evenSum += nums[indexi] 
        }
        // 홀 > 홀 (무시)

        result.push(evenSum)

    }

    function sum(arr){
        let numSum = 0
        for(let num of arr){
            if(num%2==0) numSum+=num
        }
        return numSum
    }

    return result
};

// 정수 배열 nums와 queries 배열이 주어지며, queries[i] = [vali, indexi]를 만족합니다.

// 각 쿼리 i에 대해, 먼저 nums[indexi] = nums[indexi] + vali를 적용한 다음, nums의 짝수 값들의 합을 출력하십시오.

// 정수 배열 answer를 반환하되, answer[i]는 i번째 쿼리에 대한 답이 되도록 하십시오.

