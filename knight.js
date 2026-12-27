// A knight's tour: visit every square once. Nothing is saved or sent anywhere.
(function(){
  var box=document.getElementById('board'),out=document.getElementById('status'),t=box.dataset;
  var undo=document.getElementById('undo'),reset=document.getElementById('reset');
  var K='<svg viewBox="0 0 45 45" aria-hidden="true"><path fill="#23263a" d="M12 39h23c1-13-1-24-13-28l-2-5-4 4-3-3-1 6c-3 4-5 9-7 14l3 5 4-1 6-5c2 0 4-1 5-2 0 6-9 7-11 15z"/><circle cx="16" cy="17" r="1.7" fill="#ffc93c"/></svg>';
  var path,sq=[];
  function name(i){return 'abcdefgh'[i%8]+(8-(i>>3))}
  function moves(i){var x=i%8,y=i>>3;return sq.map(function(_,j){return j}).filter(function(j){var a=Math.abs(j%8-x),b=Math.abs((j>>3)-y);return a*b===2&&path.indexOf(j)<0})}
  function draw(focus){
    var at=path[path.length-1],m=moves(at),n=path.length;
    sq.forEach(function(b,i){
      var seen=path.indexOf(i)>=0,can=m.indexOf(i)>=0;
      b.className='sq'+((i%8+(i>>3))%2?' d':'')+(seen?' v':'')+(can?' can':'');
      b.innerHTML=i===at?K:'';b.disabled=!can;
      b.setAttribute('aria-label',name(i)+(i===at?', '+t.here:can?', '+t.can:seen?', '+t.seen:''));
    });
    out.textContent=(n===64?t.won:m.length?t.count:t.stuck).replace('{n}',n);
    undo.disabled=reset.disabled=n<2;
    if(focus){if(m.length)sq[m[0]].focus();else if(!undo.disabled)undo.focus()}
  }
  for(var i=0;i<64;i++){(function(i){var b=document.createElement('button');b.type='button';
    b.onclick=function(e){path.push(i);draw(e.detail===0)};sq.push(b);box.appendChild(b)})(i)}
  undo.onclick=function(){path.pop();draw()};
  reset.onclick=function(){path=[57];draw()};
  path=[57];draw();
})();
