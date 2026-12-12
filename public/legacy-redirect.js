// 기존 공유 링크 호환: /?tab=... 및 /?picks=... 리다이렉트
(function () {
  var search = window.location.search;
  if (!search) return;
  var params = new URLSearchParams(search);
  var picks = params.get('picks');
  if (picks !== null) {
    var picksUrl = new URL('/picks/', window.location.origin);
    if (picks) picksUrl.searchParams.set('picks', picks);
    window.location.replace(picksUrl.toString());
    return;
  }
  var tab = params.get('tab');
  if (!tab) return;
  var tabMap = {
    overview: '/',
    stories: '/stories/',
    december: '/december/',
    explore: '/places/',
    spots: '/places/?cat=spot',
    survival: '/survival/',
    picks: '/picks/',
  };
  if (Object.prototype.hasOwnProperty.call(tabMap, tab)) {
    window.location.replace(tabMap[tab]);
  }
})();
