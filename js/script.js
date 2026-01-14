/*스와이퍼 호출*/

const view = new Swiper("#main_view",{
  //스와이퍼 옵션설정
  wrapperClass:"slide", 
  slideClass:"view",
  effect:"fade",
  speed:800,

  autoplay:{
    //자동전환
    delay:2000, //2초마다 전환됨.
  },
  pagination:{
    el:".pager",
    bulletActiveClass:"active",
    clickable:true
  }

});