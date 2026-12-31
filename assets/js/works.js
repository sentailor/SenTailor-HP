/* Sen Tailor — 制作例ページ：カードを押すと、画面・動画・説明を開く */
(function () {
  var dlg = document.getElementById('wdlg');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  var WORKS = {
    '08-lash': { genre: 'まつげサロン', industry: 'まつげエクステ・まつげパーマ・眉スタイリングの一人サロン',
      pages: ['トップ', 'メニュー・料金（初めての方の流れ、衛生とパッチテスト）', '店舗情報・道順・よくある質問'] },
    '07-nail': { genre: 'ネイルサロン', industry: 'ネイリスト1名・一席だけのプライベートネイルサロン',
      pages: ['トップ', 'メニューと予約の流れ', 'よくある質問・サロンのご案内'] },
    '09-seitai': { genre: '整体院', industry: '手技による整体（一人で営む小さな整体院）',
      pages: ['トップ', '料金と初回の流れ', '場所・駐車場・よくある質問'] },
    '02-hair': { genre: '美容室', industry: '完全予約制・オーガニックカラーの美容室',
      pages: ['トップ', 'メニュー・料金', 'スタッフ紹介', 'お問い合わせ・アクセス'],
      extra: 'このサンプルはトップ＋3ページです。基本料金の範囲（トップ＋2ページ）を超えるページは、別途お見積もりになります。' },
    '01-gym': { genre: 'パーソナルジム', industry: '完全個室のパーソナルジム',
      pages: ['トップ', '料金プラン', 'ご予約・お問い合わせ'] },
    '04-restaurant': { genre: '飲食店', industry: '昼は定食・夜は会席の和食店（日本語・英語併記）',
      pages: ['トップ', 'お品書き', '店舗情報'] },
    '05-guesthouse': { genre: '一棟貸しの宿', industry: '庭つきの一棟貸しの宿（日本語・英語併記）',
      pages: ['トップ', 'お部屋・設備とご利用案内', 'アクセスとよくある質問'] },
    '06-culture': { genre: '日本文化体験', industry: '着物・書道・抹茶の体験教室（英語・日本語）',
      pages: ['トップ', 'プランと日時の選択', 'アクセス'] },
    '03-photo': { genre: 'カメラマン', industry: '映像制作・写真撮影の個人事業',
      pages: ['トップ', 'サービス・料金', '実績紹介', 'お問い合わせ'],
      extra: 'このサンプルはトップ＋3ページです。基本料金の範囲（トップ＋2ページ）を超えるページは、別途お見積もりになります。' }
  };

  function $(id) { return document.getElementById(id); }
  var video = $('wdlg-video');
  var lastBtn = null;
  var base = '../images/works/';

  function open(id, btn) {
    var w = WORKS[id]; if (!w) return;
    lastBtn = btn;
    $('wdlg-title').textContent = w.genre + 'のサイト';
    var pc = $('wdlg-pc');
    pc.src = base + id + '-pc.jpg';
    pc.alt = w.genre + 'のサイトを、パソコンで見たときの最初の画面';
    video.poster = base + id + '-poster.jpg';
    video.src = base + id + '-scroll.mp4';
    $('wdlg-industry').textContent = w.industry;
    var ul = $('wdlg-pages'); ul.textContent = '';
    w.pages.forEach(function (p) { var li = document.createElement('li'); li.textContent = p; ul.appendChild(li); });
    var ex = $('wdlg-extra'); ex.hidden = !w.extra; ex.textContent = w.extra || '';
    dlg.showModal();
    dlg.querySelector('.wdlg__in').scrollTop = 0;
    // 動きを減らす設定の方には自動再生せず、再生ボタンを出す
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
    } else {
      video.controls = false;
      var p = video.play(); if (p && p.catch) p.catch(function () {});
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-work]');
    if (b) open(b.getAttribute('data-work'), b);
  });
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });
  dlg.addEventListener('close', function () {
    video.pause(); video.removeAttribute('src'); video.load();
    if (lastBtn) lastBtn.focus();
  });
})();
