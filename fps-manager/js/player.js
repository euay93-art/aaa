// ==========================================
// js/player.js
// 선수 생성 및 스탯 분배 로직
// ==========================================

// 아직 뽑히지 않은 이름들을 담아둘 배열 (깊은 복사)
let availableNames = [...PLAYER_NAMES];

// 티어별(S, A, B, C, 유스) 선수 생성 함수
function generatePlayer(tier = 'B') {
    // 1. 이름 랜덤 뽑기 (중복 방지)
    if (availableNames.length === 0) {
        console.warn("모든 이름이 소진되었습니다! 이름을 초기화합니다.");
        availableNames = [...PLAYER_NAMES]; // 다 쓰면 다시 채우기
    }
    const randomIndex = Math.floor(Math.random() * availableNames.length);
    const name = availableNames.splice(randomIndex, 1)[0]; // 배열에서 이름 하나를 빼옵니다.
    
    // 2. 티어에 따른 최소/최대 스탯 설정
    let minStat = 50, maxStat = 70;
    if (tier === 'S') { minStat = 85; maxStat = 99; }
    else if (tier === 'A') { minStat = 75; maxStat = 89; }
    else if (tier === 'B') { minStat = 60; maxStat = 79; }
    else if (tier === 'C') { minStat = 40; maxStat = 65; }

    // 3. 스탯 랜덤 배분 (피지컬 & 뇌지컬)
    const aim = Math.floor(Math.random() * (maxStat - minStat + 1)) + minStat;
    const reaction = Math.floor(Math.random() * (maxStat - minStat + 1)) + minStat;
    const positioning = Math.floor(Math.random() * (maxStat - minStat + 1)) + minStat;
    const clutch = Math.floor(Math.random() * (maxStat - minStat + 1)) + minStat;

    // 4. 나이, 잠재력, 포지션, 특성 랜덤 부여
    const age = Math.floor(Math.random() * 10) + 18; // 18세 ~ 27세
    const potential = Math.floor(Math.random() * 20) + 80; // 잠재력 80 ~ 99
    const position = POSITIONS[Math.floor(Math.random() * POSITIONS.length)];
    const trait = TRAITS[Math.floor(Math.random() * TRAITS.length)];

    // 5. 완성된 선수 객체 반환
    return {
        id: 'p_' + Math.random().toString(36).substr(2, 9), // 고유 ID 부여
        name: name,
        tier: tier,
        age: age,
        position: position,
        trait: trait,
        stats: {
            aim: aim,
            reaction: reaction,
            positioning: positioning,
            clutch: clutch
        },
        potential: potential
    };
}

// 테스트용: 12개 구단 분량(60명) 연속 생성 테스트
function testGenerateLeaguePlayers() {
    console.log("--- 12개 구단 로스터(60명) 자동 생성 중... ---");
    let leaguePlayers = [];
    for(let i = 0; i < 60; i++) {
        // A~C급 섞어서 생성
        let randomTier = ['A', 'B', 'C'][Math.floor(Math.random() * 3)];
        leaguePlayers.push(generatePlayer(randomTier));
    }
    console.log("생성 완료! 중복 없는 선수 60명 목록:", leaguePlayers);
}