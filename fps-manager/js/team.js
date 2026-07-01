// ==========================================
// js/team.js
// 12개 구단 생성 및 선수단 배분 로직
// ==========================================

// 12개 구단 이름 리스트 (e스포츠 느낌)
const TEAM_NAMES = [
    "Nova Gaming", "Titan Esports", "Apex Predators", "Phoenix Syndicate",
    "Griffin Order", "Quantum Strikers", "Eclipse", "Neon Vanguard",
    "Royal Blood", "Cybernetic", "Mirage", "Zenith"
];

let leagueTeams = []; // 12개 구단 데이터가 담길 배열
let myTeam = null;    // 플레이어(유저)가 감독하는 팀

// 리그 초기화 (새 게임 시작)
function initializeLeague() {
    leagueTeams = [];
    
    // 1. 12개 구단 생성
    for (let i = 0; i < 12; i++) {
        let team = {
            id: 'team_' + i,
            name: TEAM_NAMES[i],
            roster: [], 
            budget: 1000000000, 
            // ▼ 순위표를 위한 승/패 기록 추가!
            wins: 0,
            losses: 0
        };
        leagueTeams.push(team);
    }

    // 2. 플레이어 팀 설정 (일단 첫 번째 팀을 내 팀으로 지정)
    myTeam = leagueTeams[0];
    myTeam.name = "My Team (감독님 구단)"; // 이름 임시 변경

    // 3. 60명의 선수를 생성하여 각 팀에 5명씩 배분
    console.log("선수 드래프트 진행 중...");
    leagueTeams.forEach(team => {
        for (let j = 0; j < 5; j++) {
            // S급은 드물게, A~C급은 골고루 섞이게 티어 확률 조정
            const rand = Math.random();
            let tier = 'C';
            if (rand > 0.95) tier = 'S';       // 5% 확률
            else if (rand > 0.75) tier = 'A';  // 20% 확률
            else if (rand > 0.40) tier = 'B';  // 35% 확률
            
            const newPlayer = generatePlayer(tier);
            team.roster.push(newPlayer);
        }
    });

    console.log("리그 초기화 완료!", leagueTeams);
}