$(function(){
  // theme toggle (remembered)
  function setTheme(t){$('html').attr('data-theme',t);try{localStorage.setItem('theme',t)}catch(e){}$('#themeBtn').text(t==='dark'?'☀':'🌙');}
  setTheme($('html').attr('data-theme')||'light');
  $('#themeBtn').click(function(){setTheme($('html').attr('data-theme')==='dark'?'light':'dark');});
  $('#menuBtn').click(function(){$('nav ul').toggleClass('open');});
  // floating particles
  $('.hero').each(function(){for(var i=0;i<14;i++){var s=6+Math.random()*14;$('<span class="particle">').css({left:Math.random()*100+'%',width:s,height:s,animationDuration:(6+Math.random()*8)+'s',animationDelay:(Math.random()*6)+'s'}).appendTo(this);}});
  // typing animation
  var words=['Aspiring Software Developer','Web Development Enthusiast','Problem Solver','Lifelong Learner'],w=0,c=0,del=false;
  function type(){var t=words[w];c+=del?-1:1;$('#typing').text(t.substring(0,c));var d=del?45:90;
    if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=400}setTimeout(type,d);}
  if($('#typing').length)type();
  // counters + skills + reveal when visible
  function countUp(el){var $e=$(el),t=parseFloat($e.data('target')),dec=$e.data('dec')||0,sfx=$e.data('sfx')||'';
    $({n:0}).animate({n:t},{duration:1600,step:function(){$e.text(this.n.toFixed(dec)+sfx)},complete:function(){$e.text(t.toFixed(dec)+sfx)}});}
  function check(){var top=$(window).scrollTop()+$(window).height()-60;
    $('.reveal:not(.show)').each(function(){if($(this).offset().top<top)$(this).addClass('show');});
    $('.num:not(.done)').each(function(){if($(this).offset().top<top){$(this).addClass('done');countUp(this);}});
    $('.water:not(.done)').each(function(){if($(this).offset().top<top+60){$(this).addClass('done').animate({height:$(this).data('level')+'%'},1600);}});
    $('#topBtn').toggle($(window).scrollTop()>300);}
  $(window).on('scroll resize',check);check();
  $('#topBtn').click(function(){$('html,body').animate({scrollTop:0},500)});
  // contact form: validate, then normal submit to FormSubmit
  $('#contactForm').submit(function(e){var ok=true;$('.err').text('');
    if($('#name').val().trim().length<3){$('#eName').text('Please enter at least 3 characters');ok=false}
    if(!/^\S+@\S+\.\S+$/.test($('#email').val())){$('#eEmail').text('Please enter a valid email');ok=false}
    if($('#msg').val().trim().length<10){$('#eMsg').text('Message must be at least 10 characters');ok=false}
    if(!ok||$('#honey').val()){e.preventDefault();return;}
    $('#next').val(new URL('thanks.html',window.location.href).href);
    $('#sendBtn').text('Sending...');
  });
});
$(function(){
  $('body').append('<div id="lightbox"><img alt=""></div>');
  $(document).on('click','img.cert',function(){$('#lightbox img').attr('src',this.src);$('#lightbox').css('display','flex');});
  $('#lightbox').click(function(){$(this).hide();});
});
