// Tap any screen to see it larger (shared by every walkthrough page).
(function(){
  var d=document.createElement('dialog');
  d.innerHTML='<div class="lb"><button class="btn close" type="button">Close ✕</button><img alt=""></div>';
  document.body.appendChild(d);
  var img=d.querySelector('img');
  d.querySelector('.close').onclick=function(){d.close()};
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  document.querySelectorAll('.zoom').forEach(function(b){
    b.addEventListener('click',function(){
      var i=b.querySelector('img');img.src=i.currentSrc||i.src;img.alt=i.alt;d.showModal();
    });
  });
})();
