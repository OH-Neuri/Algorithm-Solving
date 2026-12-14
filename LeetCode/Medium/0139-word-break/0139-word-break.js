/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function(s, wordDict) {
    const set = new Set(wordDict)
    const len = s.length
    const dp = Array(len+1).fill(false)
    dp[0] = true

    for(let i = 1; i <= len; i++){
        for(let j = 0; j < i; j++){
            if(dp[j] && set.has(s.slice(j,i))){
                dp[i] = true
                break
            }
        }
    }

    return dp[len]
};

// 문자열 s와 문자열 사전 wordDict가 주어졌을 때, s를 공백으로 구분된 하나 이상의 사전 내 단어로 구성된 시퀀스로 분할할 수 있다면 true를 반환하십시오.

// 사전에 있는 동일한 단어가 분할 과정에서 여러 번 재사용될 수 있다는 점에 유의하십시오.

// 경우의 수가 너무 많네

// "aaaaaaa"
// "aaaa", "aaa"