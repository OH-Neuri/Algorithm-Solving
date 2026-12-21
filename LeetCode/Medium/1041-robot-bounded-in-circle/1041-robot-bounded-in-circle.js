/**
 * @param {string} instructions
 * @return {boolean}
 */
var isRobotBounded = function(instructions) {
    // 북동남서
    const dir = [[0, 1], [1, 0], [0, -1], [-1, 0]]
    let x = 0
    let y = 0
    let currentDir = 0

    for(let op of instructions){
        if(op == "G"){
            x = x + dir[currentDir][0]
            y = y + dir[currentDir][1]

        }else if(op == "L"){
            currentDir = (currentDir + 3) % 4
        }else{
            currentDir = (currentDir + 1) % 4
        }     
    }

    return (x==0&&y==0) || currentDir !== 0 ? true : false
};

