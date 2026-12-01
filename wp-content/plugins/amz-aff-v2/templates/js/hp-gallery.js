/* 
    Document   :  homepage slider
    Created on :  December, 2012
    Author     :  Andrei Dinca, AA-Team http://codecanyon.net/user/AA-Team
    Description:  Slider javascript class here.
*/
(function ($) {
    $.fn.homeSlide = function (options) {
        var defaults = {
            animationSpeed: 300, // transition speed
			slideHeight: 300,
			autoplay: true,
			autoplaySpeed: 1500,
            easing: 'swing' // easing of animation (default. 'swing')
        };
        var option = $.extend({}, defaults, options);
        return this.each(function () {
            var $t 	= jQuery(this),
				cc	=	0,
				pictures = $t.find('#pictures'),
				bullets = $t.find('#homeSlide li'),
				step = 0,
				autoPlayInt = 0;
				
            var slider = {
                init: function () {
                	option.slideHeight = pictures.height();
                    slider.triggers();
					pictures.scrollTop(0);
                },

                slide: function() {	
					
					$t.find('li.current').removeClass('current');
					
					pictures.animate({
						scrollTop: (option.slideHeight * step)
					}, option.animationSpeed, option.easing, function() {
						
						if(option.autoplay == true){
							autoPlayInt = setInterval( function () {
								slider.showNext();
							},  option.autoplaySpeed );
						}
					});
					bullets.eq(step).addClass('current');
                },
				
				showNext: function(){
					var nextIndex = step + 1;
						
					if(step >= (bullets.size() - 1)){
						nextIndex = 0;
					}
					bullets.eq(nextIndex).click();
				},
				
                triggers: function () {
					bullets.click(function() {
						var $this = jQuery(this);
						if(!$this.hasClass('current')){
							clearInterval( autoPlayInt );
							step = $this.index();
							
							slider.slide();
						}
						return false;
					});
					
					if(option.autoplay == true){
						autoPlayInt = setInterval( function () {
							slider.showNext();
						},  option.autoplaySpeed );
					}
                }
            };
			
            slider.init();
        });
    };
}(jQuery));