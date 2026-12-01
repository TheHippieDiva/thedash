/**
 * Repost bootstrap
 * Copyright: 2013 Free Range Content Inc
 * by John Pettitt
 *
 * Add a script tag to load our main script.
 * We use this two stage approach to force the main script to the end of page loading which a) means we don't slow down
 * the page and b) means that if anybody else is loading jQuery we can use their copy and not duplicate it which is a
 * big win for most pages.
 **/

(function(d,w,undefined) {
    /* Add our real script tag */
    //Use a timeout to push ourselves out of the execution queue
    setTimeout(function() {
        var script_tag = d.createElement('script');
        script_tag.setAttribute("type", "text/javascript");
        if(document.location.protocol.match(/^https/)) {
            script_tag.setAttribute("src", "https://d2q1vna75dc892.cloudfront.net/rjs/repost_main.js");
        } else {
            script_tag.setAttribute("src", "http://static.1.rp-api.com/rjs/repost_main.js");
        }
        script_tag.setAttribute("data-cfasync", "false");   //Stop cloudflare messing with us
        //script_tag.setAttribute("defer", "defer");          //Defer so that if anybody is using jQuery it will be there by the time we run
        (d.getElementsByTagName("head")[0] || d.documentElement).appendChild(script_tag);   //... and go!
    },100);
})(document,window);