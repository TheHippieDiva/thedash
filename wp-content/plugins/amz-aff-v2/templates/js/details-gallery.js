/* 
    Document   :  detailsGallery
    Created on :  December, 2011
    Author     :  Andrei Dinca, AA-Team http://codecanyon.net/user/AA-Team
    Description:  Slider javascript class here.
*/
(function ($) {
    $.fn.detailsGallery = function (options) {
        var defaults = {
            content: ".slide-content", // container where sliding contents
            children: "li", // children items (default: li)
            transition: "fade", // transition effect (defaut: fade)
            animationSpeed: 300, // transition speed
            easing: 'swing', // easing of animation (default. 'swing')
			indicatorEasing: 'linear', // easing of animation (default. 'linear')
            thumbs: true, // show thumbs (default: true)
            keyBrowse: true, // allow key browsing (default: true)
            preloadImages: true, // allow preload images browsing (default: true)
            itemSize: {
                width: 412, // item width in px
                height: 979 // item width in px
            },
            play: "play", // next btn item
            pause: "pause", // next btn item
            running: false, // static usage
			auto_running: false,
			speed: 0, // static usage in code
            animationStart: function () {},
            animationComplete: function () {}
        };
        var option = $.extend({}, defaults, options);
        return this.each(function () {
            var $t = jQuery(this),
			theUl = $t.children(option.content),
			fullImg = $t.find(".full-img"),
			theThumbs = $t.find(".container"), 
            item = theThumbs.find(option.children),
			firstItem = item.eq(0),
            item_img = item.find('a'),
            sliderContent = $t.find(option.content),
			rl = item.length,
            l = rl - 1,
            w = item.outerWidth(),
            h = item.height(),
            allImage = [],
            step = 0,
			prevBtn = $t.find("#prev"),
			nextBtn = $t.find("#next"),
            is_stop = false, front_item, front_item_img, next_item, next_item_img, thumbs, controllers, z, on, bullet, evt, cc=0;
				
            var slider = {
                init: function () {
                    if(option.preloadImages){
                        item_img.hide();
						var loaded = 0;
                        item_img.each(function(key, value){
							var $this 	= jQuery(this),
								img 	= $this.attr('href').split("##");
							
							slider.preLoadImages(img[0], function(){
								$this.show();
								loaded++;
								fullImg.css('background-image', 'none');
								if(loaded == item_img.length) {
									slider.load_slider();
								}
							});
                        });
                    }else{
                        slider.load_slider();
                    }
                },

                load_slider: function(){
				
                    slider.thumbs.create();
                    slider.triggers();
                },
                
                preLoadImages: function(imageList, callback) {    
                    var pic = [], i, total, loaded = 0;
                    if (typeof imageList !== 'undefined') {
                        if ($.isArray(imageList)) {
                            total = imageList.length; // used later
                            for (i=0; i < total; i++) {
                                pic[i] = new Image();
                                pic[i].onload = function() {
                                    loaded++; // should never hit a race condition due to JS's non-threaded nature
                                    if (loaded === total) {
                                        if ($.isFunction(callback)) {
                                            callback();
                                        }
                                    }
                                }
                                pic[i].src = imageList[i];
                            }
                        }
                        else {
                            pic[0] = new Image();
                            pic[0].onload = function() {
                                if ($.isFunction(callback)) {
                                    callback();
                                }
                            };
                            pic[0].src = imageList;
                        }
                    }
                    pic = undefined;
                },
				
                zindex: {
                    prev: function () {
                        step == l ? item.eq(0).css("z-index", l + 3) : item.css("z-index", l + 1);
                        item.eq(step).css("z-index", l + 4).next(item).css("z-index", l + 2)
                    },
                    next: function () {
                        item.css("z-index", l + 1).eq(step).css("z-index", l + 3).prev(item).css("z-index", l + 2)
                    },
                    thumbs: function () {
                        item.css("z-index", l + 1).eq(on).css("z-index", l + 2);
                        item.eq(step).css("z-index", l + 3)
                    },
                    trigger: function () {
                        if (z == 1) {
                            slider.zindex.next()
                        } else {
                            if (z == -1) {
                                slider.zindex.prev()
                            } else {
                                if (z == 0) {
                                    slider.zindex.thumbs()
                                }
                            }
                        }
                    }
                },

                slide: {
					
                    fade: function (fromStart) {
						option.animationStart.call(this);

                        next_item  = bullet.eq(step);
                        next_item_img = next_item.attr('href').split("##");
						
						fullImg.find('img').attr('src', next_item_img[0]);
						fullImg.find('a').attr('href', next_item_img[1]);
						
						option.animationComplete.call(this);
							
						// release running
						option.running = false;
						
						// update thumbs
						slider.thumbs.update();
                    }
                },

                animation: {
                    previous: function (fromStart) {
                        if(step === 0){
                            step = l;
                        } else {
                            step--;
                        }
                        z = -1;
                        switch (option.transition) {
                            case "fade":
                                slider.slide.fade(fromStart);
                                break;
                        }
                    },
                    next_item: function (fromStart) {
                        if(step >= l){
                            step = 0;
                        }else{
                            step++;
                        }
                        z = 1;
                        switch (option.transition) {
                            case "fade":
                                slider.slide.fade(fromStart);
                                break;
                        }
                    }
                },
				
                thumbs: {
                    create: function () {
                        thumbs = $t.find(".container").find('li');
						
						var slideThumbsH	= theThumbs.height();
						thumbs.each(function(key, value) {
							var $this 			= jQuery(this),
								tHeight 		= $this.height(),
								mTop 			= Math.floor((slideThumbsH - (tHeight * rl)) / rl);
							if(key == 0) {
									$this.css('margin-top', Math.floor(mTop / 2) + "px");
							}else{
							
								$this.css('margin-top', mTop + "px");
							}
						});
                    },
					
                    trigger: function () {
                        bullet = thumbs.find("a");
						// update current thumb position
                        slider.thumbs.update(true);
						
                        bullet.hover(function () {
                            var b = jQuery(this),
                            rel = b.attr("rel");
                            on = bullet.filter(".on").attr("rel");
                            step = b.parent('li').index();
                            sign = rel > on ? "+" : "-";
							 
							option.auto_running = false;
                            z = 0;
                            if (!b.hasClass("on")) {
                                switch (option.transition) {
                                    case "fade":
                                        slider.slide.fade(true);
                                        break;
                                }
                            }
                            
                            bullet.removeClass("on");
                            b.addClass("on");
                            return false;
                        });
                        
                        bullet.on('click', function(e) {
                        	e.preventDefault();
                        	jQuery('.lightbox').click();
                        })
                    },
					
                    update: function (is_start) {
						var currentOn 	= thumbs.eq(step),
							lastSelect	= theThumbs.find('.on'),
							marginLeft	= parseInt(currentOn.css('margin-left'));
						
						// remove last selected
                        thumbs.removeClass("on");
						
						// add on to current
						currentOn.addClass("on");
                    }
                },
						
                controllers: {
                    trigger: function () {
						nextBtn.click(function () {
                            // exit if animations still running
                            if(option.running){
                                return false;
                            }

                            // set up true running script
                            option.running = true;
                            option.auto_running = false;
							
							// go to item
							slider.animation.next_item(true);
							
                            return false;
                        });
						
						prevBtn.click(function () {
                            // exit if animations still running
                            if(option.running){
                                return false;
                            }

                            // set up true running script
                            option.running = true;
                            option.auto_running = false;
							
							// go to item
							slider.animation.previous(true);
							
                            return false;
                        });
                    }
                },
				
                triggers: function () {
                    slider.controllers.trigger();
					
                    slider.thumbs.trigger();
					
					jQuery('.lightbox').fancybox();
                }
            };
			
            slider.init();
        });
    };
}(jQuery));

// Save me from console.log errors
if(typeof(console) === 'undefined') {
    var console = {}
    console.log = console.error = console.info = console.debug = console.warn = console.trace = console.dir = console.dirxml = console.group = console.groupEnd = console.time = console.timeEnd = console.assert = console.profile = function() {};
}