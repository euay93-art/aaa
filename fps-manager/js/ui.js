// ==========================================
// js/ui.js
// 데이터를 HTML 화면에 그려주는 UI 로직
// ==========================================

// 내 팀의 로스터를 화면에 그리는 함수
function renderMyRoster() {
    // 1. 화면에 그릴 영역 찾기
    const rosterSection = document.getElementById('section-roster');
    if (!rosterSection) return;

    // 2. 내 팀 데이터 가져오기
    if (!myTeam || myTeam.roster.length === 0) {
        rosterSection.innerHTML += `<p>아직 소속된 선수가 없습니다.</p>`;
        return;
    }

    // 3. 선수 카드들을 담을 HTML 구조 만들기
    let html = `
        <div style="margin-bottom: 20px;">
            <h3>🛡️ ${myTeam.name} - 현재 로스터</h3>
            <p>구단 예산: ₩${myTeam.budget.toLocaleString()}</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
    `;

    // 4. 선수 5명을 반복문으로 돌면서 카드 만들기
    myTeam.roster.forEach(player => {
        // 티어별 색상 정하기
        let tierColor = "#94a3b8"; // 기본 회색 (C급)
        if (player.tier === 'S') tierColor = "#ef4444"; // 빨강
        else if (player.tier === 'A') tierColor = "#f59e0b"; // 주황
        else if (player.tier === 'B') tierColor = "#3b82f6"; // 파랑

        html += `
            <div style="background: #1e293b; border: 2px solid ${tierColor}; border-radius: 10px; padding: 15px; text-align: center;">
                <div style="font-size: 12px; color: ${tierColor}; font-weight: bold; margin-bottom: 5px;">${player.tier} RANK</div>
                <div style="font-size: 20px; font-weight: 900; color: #f8fafc; margin-bottom: 5px;">${player.name}</div>
                <div style="font-size: 12px; color: #94a3b8; margin-bottom: 10px;">${player.age}세 | 포지션: <span style="color:#fff;">${player.position}</span></div>
                
                <div style="background: #0f172a; border-radius: 8px; padding: 10px; font-size: 12px; text-align: left;">
                    <div style="display: flex; justify-content: space-between;"><span>에임</span> <span style="color: #10b981;">${player.stats.aim}</span></div>
                    <div style="display: flex; justify-content: space-between;"><span>반사신경</span> <span style="color: #10b981;">${player.stats.reaction}</span></div>
                    <div style="display: flex; justify-content: space-between;"><span>포지셔닝</span> <span style="color: #10b981;">${player.stats.positioning}</span></div>
                    <div style="display: flex; justify-content: space-between;"><span>클러치</span> <span style="color: #10b981;">${player.stats.clutch}</span></div>
                </div>
                
                <div style="margin-top: 10px; font-size: 11px; color: #fbbf24; background: rgba(251, 191, 36, 0.1); padding: 5px; border-radius: 5px;">
                    ✨ 특성: ${player.trait}
                </div>
            </div>
        `;
    });

    html += `</div>`; // grid 닫기

    // 5. 만들어진 HTML을 화면에 덮어쓰기
    rosterSection.innerHTML = `<h2>👥 로스터 및 전술 설정</h2>` + html;
}

// 대시보드(순위표 및 다음 경기 일정)를 그리는 함수
function renderDashboard() {
    const dashboardSection = document.getElementById('section-dashboard');
    if (!dashboardSection) return;

    // 1. 팀들을 승리(wins) 순으로 내림차순 정렬
    const sortedTeams = [...leagueTeams].sort((a, b) => b.wins - a.wins);

    // 2. 화면 좌측(순위표)과 우측(다음 경기)을 나누는 레이아웃
    let html = `
        <div style="display: flex; gap: 20px; flex-wrap: wrap;">
            <div style="flex: 2; min-width: 300px; background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155;">
                <h3 style="color: #f8fafc; margin-bottom: 15px;">🏆 VCT 챔피언스 정규 리그</h3>
                <table style="width: 100%; text-align: left; border-collapse: collapse; font-size: 14px;">
                    <thead>
                        <tr style="border-bottom: 2px solid #334155; color: #94a3b8;">
                            <th style="padding: 10px;">순위</th>
                            <th style="padding: 10px;">팀명</th>
                            <th style="padding: 10px;">승</th>
                            <th style="padding: 10px;">패</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    // 3. 정렬된 팀들을 표(테이블)에 한 줄씩 넣기
    sortedTeams.forEach((team, index) => {
        const isMyTeam = (team.id === myTeam.id);
        // 내 팀이면 파란색 배경으로 강조!
        const rowStyle = isMyTeam ? 'background: rgba(59, 130, 246, 0.15); font-weight: bold; color: #60a5fa;' : 'border-bottom: 1px solid #334155;';
        
        html += `
            <tr style="${rowStyle}">
                <td style="padding: 12px 10px; color: ${index < 4 ? '#fbbf24' : ''};">${index + 1}</td>
                <td style="padding: 12px 10px;">${team.name} ${isMyTeam ? '🎮(MY)' : ''}</td>
                <td style="padding: 12px 10px; color: #10b981;">${team.wins}</td>
                <td style="padding: 12px 10px; color: #ef4444;">${team.losses}</td>
            </tr>
        `;
    });

    html += `
                    </tbody>
                </table>
            </div>

            <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; gap: 20px;">
                <div style="background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155;">
                    <h3 style="color: #f8fafc; margin-bottom: 10px;">📅 다음 경기 매치업</h3>
                    <p style="color: #94a3b8; font-size: 13px; margin-bottom: 15px;">라운드 1</p>
                    <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 15px; border-radius: 8px;">
                        <span style="color: #60a5fa; font-weight: bold;">${myTeam.name}</span>
                        <span style="color: #ef4444; font-weight: 900; font-size: 18px;">VS</span>
                        <span style="color: #f8fafc; font-weight: bold;">${leagueTeams[1].name}</span>
                    </div>
                    <button style="margin-top: 20px; width: 100%; padding: 14px; background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; border: none; border-radius: 8px; font-size: 15px; font-weight: 900; cursor: pointer; box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);" onclick="switchTab('match')">
                        경기 준비(밴픽) 하러 가기 ➔
                    </button>
                </div>
            </div>
        </div>
    `;

    dashboardSection.innerHTML = `<h2>📊 감독 대시보드</h2>` + html;
}