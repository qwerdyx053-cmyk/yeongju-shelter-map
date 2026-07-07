var map = L.map('map').setView([36.8260, 128.6258], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

// 1. 데이터
var shelterData = [
  { "name": "KT영주지사 지하주차장 1층", "lat": 36.8173, "lng": 128.6275, "address": "영주시 대학로 123" },
  { "name": "경북전문대 학생군사교육단 지하1층", "lat": 36.8076, "lng": 128.6162, "address": "영주시 대학로 121" },
  { "name": "영주시청 구내식당 지하1층", "lat": 36.8063, "lng": 128.6241, "address": "영주시 시청로 1" },
  { "name": "한국폴리텍VI대학 영주캠퍼스 대학본부 지하1층", "lat": 36.8020, "lng": 128.6019, "address": "영주시 영주로 316" },
  { "name": "시민회관 지하1층", "lat": 36.8231, "lng": 128.6177, "address": "영주시 지천로 155" },
  { "name": "풍기읍 주민자치센터 지하1층", "lat": 36.8689, "lng": 128.5342, "address": "영주시 풍기읍 동양대로" },
  { "name": "신영주교회 지하교육관1층", "lat": 36.8177, "lng": 128.6193, "address": "영주시 중앙로 152" },
  { "name": "대구은행 지하주차장 1층", "lat": 36.8245, "lng": 128.6252, "address": "영주시 중앙로 100" },
  { "name": "코오롱2차아파트 보일러실 1층", "lat": 36.8250, "lng": 128.6330, "address": "영주시 가흥동" },
  { "name": "코오롱2차아파트 지상1층 주차장", "lat": 36.8250, "lng": 128.6330, "address": "영주시 가흥동" },
  { "name": "영주시청 별관 주차장 지하1층", "lat": 36.8063, "lng": 128.6241, "address": "영주시 시청로 1" },
  { "name": "가흥동 현대아파트 지하대피소 1층", "lat": 36.8341, "lng": 128.6113, "address": "영주시 가흥동" },
  { "name": "농협은행 풍기지점 지하1층", "lat": 36.8706, "lng": 128.5257, "address": "영주시 풍기읍 인삼로" },
  { "name": "영주시종합사회복지관(가흥주공아파트 내) 지하 1층", "lat": 36.8090, "lng": 128.6113, "address": "영주시 가흥동" },
  { "name": "동양대학교 신재1관 지하1층", "lat": 36.8817, "lng": 128.5338, "address": "영주시 풍기읍 대학로" },
  { "name": "현대2차강변아파트 101동 지하주차장 1층", "lat": 36.8145, "lng": 128.6135, "address": "영주시 가흥동" },
  { "name": "벨리나웨딩홀 지하 1층", "lat": 36.8142, "lng": 128.6229, "address": "영주시 가흥동" },
  { "name": "영남동산아파트 1동 지하추자장 1층", "lat": 36.8317, "lng": 128.6334, "address": "영주시 가흥동" },
  { "name": "현대2차 아파트 203동 지하주차장 1층", "lat": 36.8052, "lng": 128.6216, "address": "영주시 가흥동" },
  { "name": "풍기호텔 지하1층", "lat": 36.8697, "lng": 128.5248, "address": "영주시 풍기읍" },
  { "name": "동진타워아파트 지하주차장 1~2층", "lat": 36.8239, "lng": 128.6172, "address": "영주시 가흥동" },
  { "name": "현대동산아파트 지하주차장 1층", "lat": 36.8183, "lng": 128.6320, "address": "영주시 가흥동" },
  { "name": "남서울예식장 지하식당 1층", "lat": 36.8271, "lng": 128.6215, "address": "영주시 가흥동" },
  { "name": "영주제일교회 봉사관 지하1층", "lat": 36.8279, "lng": 128.6225, "address": "영주시 가흥동" },
  { "name": "영주기독병원 지하1층", "lat": 36.8250, "lng": 128.6210, "address": "영주시 구성로 380" },
  { "name": "남산현대아파트 지하주차장 1~2층", "lat": 36.8058, "lng": 128.6300, "address": "영주시 가흥동" },
  { "name": "농협중앙회 지하주차장 1층", "lat": 36.8240, "lng": 128.6255, "address": "영주시 중앙로" },
  { "name": "동양대학교 현암관 지하1층", "lat": 36.8817, "lng": 128.5338, "address": "영주시 풍기읍 대학로" },
  { "name": "풍기우정교육센터 지하1층 체력단련실", "lat": 36.8872, "lng": 128.4782, "address": "영주시 풍기읍" },
  { "name": "경일미래타운아파트 지하주차장 1층", "lat": 36.8271, "lng": 128.6386, "address": "영주시 가흥동" },
  { "name": "코아루아파트 지하주차장 1층", "lat": 36.8324, "lng": 128.6364, "address": "영주시 가흥동" },
  { "name": "스카이타운 아파트 지하주차장 1층", "lat": 36.8233, "lng": 128.6271, "address": "영주시 가흥동" },
  { "name": "화성라온빌아파트 지하주차장 1층", "lat": 36.8203, "lng": 128.6354, "address": "영주시 가흥동" },
  { "name": "세영첼시빌 아파트 지하주차장 1층", "lat": 36.8188, "lng": 128.6358, "address": "영주시 가흥동" },
  { "name": "농협파머스마켓 지하주차장 1층", "lat": 36.7960, "lng": 128.6316, "address": "영주시 가흥동" },
  { "name": "경상북도영주교육지원청 지하공공업무시설 1층", "lat": 36.8123, "lng": 128.6132, "address": "영주시 가흥동" },
  { "name": "영주우체국 지하주차장 1~2층", "lat": 36.8210, "lng": 128.6217, "address": "영주시 중앙로" },
  { "name": "가흥동 3주공아파트 주민복지관 지하1층", "lat": 36.8277, "lng": 128.6111, "address": "영주시 가흥동" },
  { "name": "상망동 행정복지센터 지하주차장 1층", "lat": 36.8280, "lng": 128.6282, "address": "영주시 가흥동" },
  { "name": "세영리첼아파트 지하주차장 1~2층", "lat": 36.8150, "lng": 128.6026, "address": "영주시 가흥동" },
  { "name": "영주가흥사랑으로부영아파트 지하주차장 1~2층", "lat": 36.8153, "lng": 128.6030, "address": "영주시 가흥동" },
  { "name": "영주가흥코아루노블아파트 지하주차장 1층", "lat": 36.8187, "lng": 128.6012, "address": "영주시 가흥동" },
  { "name": "로컬푸드직매장 지하주차장 1층", "lat": 36.8208, "lng": 128.6056, "address": "영주시 가흥동" },
  { "name": "영주가흥더리브스위트엠아파트 지하주차장 2층", "lat": 36.8242, "lng": 128.6063, "address": "영주시 가흥동" }
];

// 2. 지도 초기 설정 및 마커 레이어 관리
var userMarker;
var markerLayer = L.layerGroup().addTo(map);

map.locate({setView: true, maxZoom: 16});
map.on('locationfound', function(e) {
    if (userMarker) map.removeLayer(userMarker);
    var myIcon = L.divIcon({className: 'my-location-icon', html: '<div style="font-size: 24px;">🔵</div>', iconSize: [30, 30]});
    userMarker = L.marker(e.latlng, { icon: myIcon }).addTo(map).bindPopup("내 위치");
    shelterData.forEach(s => s.distance = map.distance(e.latlng, [s.lat, s.lng]));
    shelterData.sort((a, b) => a.distance - b.distance);
    renderList();
});

// 3. 목록 및 마커 그리기 (중복 방지)
function renderList() {
    var listContainer = document.getElementById('shelter-list');
    listContainer.innerHTML = '';
    markerLayer.clearLayers(); // 기존 마커 싹 지움

    if (shelterData[0]) {
        var info = document.createElement('div');
        info.style.cssText = "padding:15px; background:#fff3cd; border:1px solid #ffeeba; margin-bottom:10px; border-radius:5px;";
        info.innerHTML = `<strong>📍 가장 가까운 곳:</strong><br>${shelterData[0].name}<br>(${Math.round(shelterData[0].distance)}m)`;
        listContainer.appendChild(info);
    }

    shelterData.forEach(function(s) {
        var navLink = `https://map.kakao.com/link/to/${s.name},${s.lat},${s.lng}`;
        var marker = L.marker([s.lat, s.lng]).addTo(markerLayer).bindPopup(`<b>${s.name}</b><br>${s.address}<br><a href="${navLink}" target="_blank">🚗 길안내</a>`);
        
        var item = document.createElement('div');
        item.className = 'shelter-item';
        item.innerHTML = `<div class="shelter-title">${s.name}</div><div style="font-size:11px;">${s.address}</div><div style="color:red; font-size:12px;">${Math.round(s.distance)}m</div><a href="${navLink}" target="_blank" style="color:blue;">🚗 길안내</a>`;
        item.onclick = function() { map.flyTo([s.lat, s.lng], 16); marker.openPopup(); };
        listContainer.appendChild(item);
    });
}

document.getElementById('search-box').addEventListener('keyup', function() {
    var searchText = this.value.toLowerCase();
    document.querySelectorAll('.shelter-item').forEach(function(item) {
        item.style.display = item.innerText.toLowerCase().includes(searchText) ? "" : "none";
    });
});