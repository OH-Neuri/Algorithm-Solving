/**
 * @param {number[]} commands
 * @param {number[][]} obstacles
 * @return {number}
 */
var robotSim = function(commands, obstacles) {
    // 현재 방향 상태
    const dir = [[0,1], [1,0], [0,-1],[-1,0]] // 시계방향
    const obSet = new Set(obstacles.map(([ox, oy])=>`${ox},${oy}`))
    let currentDir = 0
    let x = 0
    let y = 0
    let maxDist = 0

    for(let command of commands){
        // 방향 바꾸기 
        if(command == -1) currentDir = (currentDir + 1) % 4
        else if(command == -2) currentDir = (currentDir + 3) % 4
        else {
            // 이동하기 
            let move = 0
            while(move < command){
                const nx = x + dir[currentDir][0] 
                const ny = y + dir[currentDir][1]
                if(obSet.has(`${nx},${ny}`)) break
                else {
                    x = nx
                    y = ny
                    move++
                    maxDist = Math.max(maxDist, x*x + y*y)
                }
            }
        }
    }
    
    return maxDist
};

// 무한한 XY 평면 위에 있는 로봇이 (0, 0) 지점에서 북쪽을 향하고 있는 상태로 시작합니다. 로봇은 실행해야 할 일련의 동작을 나타내는 정수 명령어 배열을 받습니다. 로봇이 받을 수 있는 명령어 유형은 다음 세 가지뿐입니다:
// -2: 90도 왼쪽으로 회전합니다.
// -1: 90도 오른쪽으로 회전합니다.
// 1 <= k <= 9: 한 번에 한 단위씩 k 단위만큼 앞으로 이동합니다.
// 격자 중 일부는 장애물입니다. i번째 장애물은 격자 좌표 obstacles[i] = (xi, yi)에 위치합니다. 로봇이 장애물에 부딪히면, 현재 위치(장애물과 인접한 블록)에 머물며 다음 명령으로 넘어갑니다.

// 로봇이 경로상의 어느 지점에서든 도달하는 유클리드 거리의 제곱 중 최대값을 반환하십시오(예: 거리가 5라면 25를 반환).

// (0, 0) 위치에 장애물이 있을 수 있습니다. 이 경우, 로봇은 원점에서 벗어나기 전까지 해당 장애물을 무시합니다. 하지만 장애물 때문에 (0, 0) 위치로 다시 돌아갈 수는 없습니다.
// 북쪽은 +Y 방향을 의미합니다.
// 동쪽은 +X 방향을 의미합니다.
// 남쪽은 -Y 방향을 의미합니다.
// 서쪽은 -X 방향을 의미합니다.
