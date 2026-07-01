// ==========================================
// js/main.js
// 게임의 메인 컨트롤러 및 탭 라우팅 로직
// ==========================================

// 페이지 로드 시 가장 먼저 실행되는 함수
window.onload = function() {
    console.log("FPS 매니저 시스템 부팅 완료!");
    
    // 1. 12개 구단과 선수 생성!
    initializeLeague(); 
    
    // 2. 화면 그리기!
    renderDashboard(); // <--- 이 줄이 추가되었습니다!
    renderMyRoster(); 
};

// 탭 전환 함수
function switchTab(tabId) {
    // 1. 모든 탭 버튼의 active 클래스 제거
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));

    // 2. 클릭된 버튼에 active 클래스 추가
    const targetBtn = document.querySelector(`button[onclick="switchTab('${tabId}')"]`);
    if (targetBtn) {
        targetBtn.classList.add('active');
    }

    // 3. 모든 게임 섹션 숨기기
    const sections = document.querySelectorAll('.game-section');
    sections.forEach(section => section.classList.remove('active'));

    // 4. 클릭한 목표 섹션만 보여주기
    const targetSection = document.getElementById(`section-${tabId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}