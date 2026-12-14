/**
 * @param {number[]} pushed
 * @param {number[]} popped
 * @return {boolean}
 */
var validateStackSequences = function(pushed, popped) {
    const stack = []
    let popIdx = 0
    for(let num of pushed){
        stack.push(num)

        while(stack.length > 0 && stack.at(-1) == popped[popIdx]){
            stack.pop()
            popIdx++
        }
    }

    return stack.length > 0 || popIdx < popped.legnth-1 ? false : true
};

// 서로 다른 값을 가진 두 정수 배열이 각각 push 및 pop 연산을 거쳤을 때, 이것이 처음에 비어 있던 스택에서 push 및 pop 연산을 연속적으로 수행한 결과일 수 있다면 true를 반환하고, 그렇지 않으면 false를 반환하십시오.