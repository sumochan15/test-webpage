// 小さなインタラクション: モバイルメニューとフォーム送信のハンドリング
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  if(navToggle){
    navToggle.addEventListener('click', ()=>{
      const shown = navList.style.display === 'block';
      navList.style.display = shown ? '' : 'block';
    });
  }

  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data = new FormData(form);
      // ここでは送信せず、サンプルとしてメッセージを表示
      msg.textContent = '送信ありがとうございました — 実際の送信は行われません。';
      form.reset();
    });
  }
});
