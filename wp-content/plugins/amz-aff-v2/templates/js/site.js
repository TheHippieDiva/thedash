/* 
    Document   :  amzStore
    Created on :  Ianuary, 2013
    Author     :  AA-Team, http://codecanyon.net/user/AA-Team
*/
(function (jQuery) {
    jQuery.fn.amzStore = function (options) {
        var defaults = {
            ajaxUrl			: '',
            nrProd			: 1,
			layoutWidth		: 810,
			ajaxScript		: '',
			page			: '',
			howManyProducts	: 8,
			loadingHeight	: 34
        };
        var option = jQuery.extend({}, defaults, options);
        return this.each(function () {
            var t 				= jQuery(this),
				ajaxResponse 	= t.find('#ajaxResponse'),
				ajaxLoading 	= t.find('.ajax-loading-container'),
				shopCart		= t.find('#shop-cart'),
				pagElm			= null,
				nrProd			= option.nrProd,
				page			= 1;
				
            var plugin = {
                init: function () {
                	//alert("width:" + jQuery(window).width() + " height:" + jQuery(window).height());
					plugin.triggers();
					
					$(document).ready(function(){
						plugin.fixHeight( $('.main-left'), $('.main-right') );
					});
                },
                
                fixHeight: function( div1, div2 )
                {
                	// fix for non sidebar layout
                	if( $(window).width() < 800 ) return true;
                	
                	var div1_height = div1.height();
                	var div2_height = div2.height();
                	
                	if( div1_height > div2_height ){
                		div2.height( div1_height );
                	}
                	if( div2_height > div1_height ){
                		div1.height( div2_height );
                	}
                	
                },
				
				ajaxLoading: function(action)
				{
					if(action == 'show'){
						ajaxLoading.animate({
							'height': option.loadingHeight + "px"
						}, 250);
					}else{
						ajaxLoading.animate({
							'height': "0px"
						}, 150);
					}
				},
				
				pagination: 
				{
					trigger: function(){
						pagElm 	= t.find('.paging'),
						bullets	= pagElm.find('.bullets').find('a'),
						next    = pagElm.find('#next'),
						prev    = pagElm.find('#prev');
					}
				},

				filterByCategs: function() 
				{
					var eml 	= jQuery('div.filter-categories ul'),
						emlH 	= eml.height(),
						defH	= 23,
						emlF 	= eml.parent('.filter-wrapper');
					
					emlF.animate({
						'height': emlH + "px"
					}, 150);
				},
				
				
				updateCartQuantity: function()
				{
					var qUpdate = jQuery(".quantity-update").find('a');
					qUpdate.live('click', function() {
						
						var $t 		= jQuery(this),
							nextQ	= 0,
							value 	= $t.attr('rel').split("#"),
							id		= value[0],
							action	= value[1],
							stsQ	= jQuery("#curr_q_" + id),
							currQ	= parseInt(jQuery("#curr_q_" + id).text());
						
						jQuery('#main-loading').show();
							
						if(action == 'minus'){
							if(currQ == 1){
								if(!confirm("Delete curent product from shopcart ?")){
									return false;
								}
							}
							nextQ =  parseInt(currQ - 1);
						}else{
							nextQ =  parseInt(currQ + 1);
						}
						
						$.ajax({
							type	: "POST",
							url		: option.ajaxUrl,
							data	: {
								'action' 	: 'amzStore_frontend',
								'subaction' : 'update-quantity',
								'q' 		: nextQ,
								'ID' 		: id
							},
							dataType	: "json",
							success		: function(dataResponse){
								if(dataResponse.status == 'valid'){
									window.location.href=window.location.href;									
								}
							}
						});
						
						return false;
					});
				},
				
				addToCart: function(btn)
				{
					var pID = btn.attr('title').split("|"),
						q = 1,
						btnContent = btn.html();
					
					jQuery('#main-loading').show();
					
					// replace current content of button with some text
					btn.html('Adding product to cart. Please wait!');
					
					// save response, call ajax method
					$.ajax({
						type		: "POST",
						url			: option.ajaxUrl,
						data		: {
							'action' 	: 'amzStore_frontend',
							'subaction' : 'add-cart',
							'q' 		: q,
							'ID' 		: pID[0],
							'localID' 	: pID[1]
						},
						dataType	: "json",
						success		: function(dataResponse) { 
							if( dataResponse.status == 'valid' ){
								// incress nr of product
								nrProd++;	
								
								jQuery('#shop-status').text( nrProd );
								
								jQuery('#main-loading').hide();
								
								jQuery('#shop-status').text( nrProd );
								jQuery('#shop-status').show().css('opacity', 1);
								
								alert( 'Product added to cart successfully!' );
							}
							else{
								alert( dataResponse.msg );
								jQuery('#main-loading').hide();
							}
							
							btn.html(btnContent);
						}
					});
				},
				
				shareButton: function()
				{
					jQuery("a.btn-share").on('click', function(e) {
						e.preventDefault();
						
						var that = $(this);
						window.open(
							that.attr('href'),
							'_blank',
							'toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=yes,width=520,height=430'
						);
					});
				},
                
				triggers: function ()
				{
					// trigger pagination
					plugin.pagination.trigger();
					
					jQuery('a.add-cart').live('click', function(){
						if(!jQuery(this).hasClass('directCheckout')){
							plugin.addToCart(jQuery(this));
							return false;
						}
						
					});
					
					plugin.updateCartQuantity();
					plugin.shareButton();
                }
            };
			
            plugin.init();
        });
    };
}(jQuery));

// Save me from console.log errors
if(typeof(console) === 'undefined') {
    var console = {}
    console.log = console.error = console.info = console.debug = console.warn = console.trace = console.dir = console.dirxml = console.group = console.groupEnd = console.time = console.timeEnd = console.assert = console.profile = function() {};
}