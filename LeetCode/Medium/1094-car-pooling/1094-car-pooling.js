/**
 * @param {number[][]} trips
 * @param {number} capacity
 * @return {boolean}
 */
var carPooling = function(trips, capacity) {
    const sortedTrips = trips.sort((a,b)=>a[1]-b[1])
    console.log(sortedTrips)
    const removeArr = Array(1000).fill(0) // 내리는 승객
    let current = 0 // 현재 승객 수 
    let busIdx = 0 // 현재 버스 위치

    // i : 시간
    // 각 시간에 대해 승객 처리하기(탑승/하차)
    for(let time= 0; time<=1000; time++){
        // 하차
        if(removeArr[time]){
            current -= removeArr[time]
        }

        // 탑승
        while(sortedTrips[busIdx] && sortedTrips[busIdx][1] == time){
            const passenger = sortedTrips[busIdx][0]
            current += passenger

            const dropStop = sortedTrips[busIdx][2]
            removeArr[dropStop] += passenger
            busIdx++
        }


        console.log(current)
        if(current>capacity) return false
    }

    return true

};


// 빈 좌석이 있는 차량이 하나 있습니다. 이 차량은 오직 동쪽으로만 주행합니다(즉, 방향을 돌려 서쪽으로 주행할 수는 없습니다).

// 정수형 정원(capacity)과 trips 배열이 주어집니다. 여기서 trips[i] = [numPassengersi, fromi, toi]는 i번째 운행에 numPassengersi명의 승객이 탑승하며, 승차지와 하차지가 각각 fromi와 toi임을 나타냅니다. 위치 정보는 차량의 초기 위치에서 정동쪽으로 떨어진 거리(킬로미터 단위)로 주어집니다.

// 동일한 위치에서 새로운 승객을 태우기 전에 기존 승객을 하차시켜야 합니다. 경로의 모든 지점에서 차량 내 승객의 총 수는 정원을 초과해서는 안 됩니다.

// 주어진 모든 여정에 대해 모든 승객을 태우고 하차시키는 것이 가능하다면 true를, 그렇지 않다면 false를 반환하십시오.

// 입력: trips = [[2,1,5],[3,3,7]], capacity = 4
// 출력: false
// 설명:
// 1km 지점에서 승객 2명을 태우므로, 차량에 탄 승객 수는 2명이 됩니다.
// 3km 지점에서 승객 3명을 더 태우므로, 차량에 탄 승객 수는 5명이 됩니다.
// 5 > 수용 인원 = 4이므로, 모든 여정을 완료할 수 없습니다.
// 예제 2:

// 입력: trips = [[2,1,5],[3,3,7]], capacity = 5
// 출력: true
// 설명:
// 1km 지점에서 차량에는 2명의 승객이 탑승합니다.
// 3km 지점에서 차량에는 5명의 승객이 탑승합니다.
// 5km 지점에서 처음 탄 2명이 하차하므로, 차량에는 3명이 탑승하게 됩니다.
// 7km 지점에서 마지막 3명이 하차하므로, 차량에는 0명이 탑승하게 됩니다.
// 최대 탑승 인원은 5명이며, 이는 수용 인원(capacity)인 5명을 초과하지 않습니다.