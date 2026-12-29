// 공유, URL 복사, QR코드. 개인정보 수집·추적 기능은 없습니다.
(function () {
  'use strict';
  var url = location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
  var $ = function (id) { return document.getElementById(id); };
  var timer;

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }

  function copy() {
    var fail = function () { window.prompt('아래 주소를 복사하세요', url); };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(url).then(function () { toast('주소를 복사했습니다'); }, fail);
  }

  $('copy').addEventListener('click', copy);
  $('share').addEventListener('click', function () {
    if (!navigator.share) return copy();
    navigator.share({ title: document.title, url: url }).catch(function (e) {
      if (e.name !== 'AbortError') copy();
    });
  });

  function drawQR() {
    var qr, type;
    // 주소가 들어가는 가장 작은 크기를 찾는다 (오류 복원 M)
    for (type = 1; type <= 20; type++) {
      try {
        qr = new QRLib.QRCode(type, QRLib.Level.M);
        qr.addData(encodeURI(decodeURI(url)));
        qr.make();
        break;
      } catch (e) { qr = null; }
    }
    if (!qr) return false;
    var n = qr.getModuleCount(), cell = Math.floor(1024 / (n + 8)), size = cell * (n + 8);
    var c = $('qrCanvas'), g = c.getContext('2d');
    c.width = c.height = size;
    g.fillStyle = '#fff'; g.fillRect(0, 0, size, size);
    g.fillStyle = '#000';
    for (var r = 0; r < n; r++)
      for (var k = 0; k < n; k++)
        if (qr.isDark(r, k)) g.fillRect((k + 4) * cell, (r + 4) * cell, cell, cell);
    return true;
  }

  $('qr').addEventListener('click', function () {
    if (!drawQR()) return toast('QR코드를 만들 수 없습니다');
    $('qrUrl').textContent = url;
    $('qrDialog').showModal();
  });
  $('qrClose').addEventListener('click', function () { $('qrDialog').close(); });
  $('qrSave').addEventListener('click', function () {
    var a = document.createElement('a');
    a.download = 'jung-jeki-qr.png';
    a.href = $('qrCanvas').toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove();
  });
})();
