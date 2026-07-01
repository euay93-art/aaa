// ==========================================
// js/match.js
// 경기 준비, 맵 밴픽 및 매치 시뮬레이션 진입 로직
// ==========================================

let currentOpponent = null; // 현재 상대 팀
let availableMaps = []; // 밴픽 진행 중 남은 맵들
let bannedMaps = []; // 밴 당한 맵들
let finalMap = null; // 최종 결정된 맵

// 경기 준비 시작 (대시보드에서 '경기 준비' 버튼을 눌렀을 때 실행)
function startMatchPrep() {
    // 1. 임시로 상대 팀을 리그의 2번째 팀으로 고정 (추후 스케줄 시스템 도입 시 변경)
    currentOpponent = leagueTeams[1]; 
    availableMaps = [...MAPS]; // 5개의 맵 복사
    bannedMaps = [];
    finalMap = null;

    // 2. 탭 이동 및 UI 렌더링
    switchTab('match');
    renderBanPickUI();
}

// 맵 밴픽 화면 그리기
function renderBanPickUI() {
    const matchSection = document.getElementById('section-match');
    if (!matchSection) return;

    let html = `
        <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #f8fafc; font-size: 28px;">🗺️ MAP BAN PHASE</h2>
            <p style="color: #94a3b8; font-size: 16px;">
                <span style="color: #60a5fa; font-weight: bold;">${myTeam.name}</span> 
                VS 
                <span style="color: #ef4444; font-weight: bold;">${currentOpponent.name}</span>
            </p>
            <p style="color: #fbbf24; font-weight: bold; margin-top: 10px;">감독님, 제외(BAN)할 맵을 하나 선택해 주십시오.</p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; margin-bottom: 30px;">
    `;

    // 5개의 맵을 카드 형태로 출력
    MAPS.forEach(map => {
        const isBanned = bannedMaps.includes(map.id);
        const cardStyle = isBanned 
            ? 'background: #334155; opacity: 0.4; filter: grayscale(100%); pointer-events: none;' 
            : 'background: #1e293b; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;';
        
        html += `
            <div style="${cardStyle} border: 2px solid ${isBanned ? '#475569' : '#3b82f6'}; border-radius: 12px; padding: 20px; text-align: center;" 
                 ${!isBanned ? `onclick="playerBanMap('${map.id}')" onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 0 15px rgba(59,130,246,0.5)'" onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'"` : ''}>
                
                ${isBanned ? '<div style="color:#ef4444; font-weight:900; font-size:24px; position:absolute; top:50%; left:50%; transform:translate(-50%, -50%) rotate(-15deg);">BANNED</div>' : ''}
                
                <h3 style="color: #f8fafc; margin-bottom: 10px;">${map.name}</h3>
                <div style="font-size: 12px; color: #fbbf24; font-weight: bold; margin-bottom: 5px;">${map.type}</div>
                <div style="font-size: 11px; color: #94a3b8;">${map.desc}</div>
            </div>
        `;
    });

    html += `</div>`;

    // 최종 맵이 결정되었을 경우 버튼 띄우기
    if (finalMap) {
        html += `
            <div style="text-align: center; background: rgba(16, 185, 129, 0.1); border: 2px solid #10b981; padding: 20px; border-radius: 12px; animation: fadeIn 0.5s;">
                <h3 style="color: #10b981; margin-bottom: 10px;">✅ 최종 경기 맵 결정 완료!</h3>
                <p style="color: #f8fafc; font-size: 20px; font-weight: 900; margin-bottom: 20px;">[ ${finalMap.name} ]</p>
                <button style="padding: 15px 40px; background: linear-gradient(135deg, #10b981, #059669); color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 900; cursor: pointer; box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);"
                        onclick="startRosterSelection()">
                    선발 명단 및 전술 설정 ➔
                </button>
            </div>
        `;
    }

    matchSection.innerHTML = html;
}

// 1. 플레이어 밴 진행
function playerBanMap(mapId) {
    if (bannedMaps.length >= 2) return; // 이미 밴픽이 끝났으면 무시

    alert("감독님이 맵을 제외(BAN)했습니다!");
    bannedMaps.push(mapId);
    availableMaps = availableMaps.filter(m => m.id !== mapId);
    
    renderBanPickUI(); // 화면 갱신

    // 플레이어가 밴한 직후, 1초 뒤에 상대 AI가 밴을 하도록 지연(연출)
    setTimeout(() => {
        aiBanMap();
    }, 1000);
}

// 2. AI 밴 및 최종 맵 결정
function aiBanMap() {
    // 상대 AI가 남은 맵 중 하나를 랜덤으로 밴
    const randomIndex = Math.floor(Math.random() * availableMaps.length);
    const aiBannedMap = availableMaps[randomIndex];
    
    alert(`상대 팀(${currentOpponent.name}) 감독이 '${aiBannedMap.name}' 맵을 제외(BAN)했습니다!`);
    bannedMaps.push(aiBannedMap.id);
    availableMaps = availableMaps.filter(m => m.id !== aiBannedMap.id);

    // 3. 남은 3개 맵 중 최종 맵 랜덤 픽
    const finalIndex = Math.floor(Math.random() * availableMaps.length);
    finalMap = availableMaps[finalIndex];

    renderBanPickUI(); // 결과 화면 갱신
}

// 명단 제출 단계로 넘어가기 (다음 단계에서 구현)
function startRosterSelection() {
    alert(`[${finalMap.name}] 맵에서의 경기를 준비합니다! (다음 단계에서 명단 제출 UI 구현 예정)`);
}