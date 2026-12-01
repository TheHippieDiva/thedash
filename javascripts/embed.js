function loadYekraPlayer() {
    if (typeof(_yekra_player_domain) != 'undefined') {
        window.spork_domain = _yekra_player_domain;
    } else {
        if (document.location.href.indexOf('yekra.com') > -1) {
            window.spork_domain = '';
        } else {
            window.spork_domain = "https://www.yekra.com";
        }
    }
    window.spork_embedded_players = document.getElementsByName('YekraPlayer');
    if (window.spork_embedded_players.length > 1) {
        window.spork_multiple_embeds = true;
    }
    if (window.spork_multiple_embeds) {
        for (var x = 0; x < window.spork_embedded_players.length; x++) {
            var spork_product_slug = window.spork_embedded_players[x].getAttribute('rel');
            var number_of_players_loaded = 0;
            if (window.spork_embedded_players[x].getAttribute('data-loaded') != 'true') {
                number_of_players_loaded++;
                (function(d, script) {
                    script = d.createElement('script');
                    script.type = 'text/javascript';
                    script.async = true;
                    script.onload = function(){
                        // remote script has loaded
                    };
                    script.src = spork_domain + '/products_v2/' + spork_product_slug + '/get_player_version';
                    d.getElementsByTagName('head')[0].appendChild(script);
                }(document));
            }
        }
        if (number_of_players_loaded == 0) {
            var spork_product_slug = document.getElementsByName('YekraWatchNow')[0].getAttribute('rel');
            (function(d, script) {
                script = d.createElement('script');
                script.type = 'text/javascript';
                script.async = true;
                script.onload = function(){
                    // remote script has loaded
                };
                script.src = spork_domain + '/products_v2/' + spork_product_slug + '/get_player_version';
                d.getElementsByTagName('head')[0].appendChild(script);
            }(document));
        }
    } else {
        if (typeof(_yekra_watch_now_being_fired) != 'undefined' && _yekra_watch_now_being_fired == true) {
            window.spork_el = document.getElementsByName('YekraWatchNow')[0];
            _yekra_watch_now_being_fired = false;
        } else {
            window.spork_el = document.getElementById('yekra-player');
        }
        window.spork_product_slug = spork_el.getAttribute('rel');
        if (window.spork_el.getAttribute('data-loaded') != 'true') {
            (function(d, script) {
                script = d.createElement('script');
                script.type = 'text/javascript';
                script.async = true;
                script.onload = function(){
                    // remote script has loaded
                };
                script.src = spork_domain + '/products_v2/' + window.spork_product_slug + '/get_player_version';
                d.getElementsByTagName('head')[0].appendChild(script);
            }(document));
        }
    }
}

function buildYekraPlayer(version, target_player_element) {
    var _spork_el, _spork_product_slug;
    if (window.spork_multiple_embeds) {
        for (var x = 0; x < window.spork_embedded_players.length; x++) {
            var player_container = window.spork_embedded_players[x];
            if (player_container.getAttribute('rel') == target_player_element) {
                if (player_container.getAttribute('data-loaded') == 'true') {
                    _spork_el = document.getElementsByName('YekraWatchNow')[0];
                } else {
                    _spork_el = player_container;
                }
                _spork_product_slug = target_player_element;
            }
        }
    } else {
        _spork_el = window.spork_el;
        _spork_product_slug = target_player_element;
    }
    if (typeof(_spork_el) == 'undefined' || _spork_el.getAttribute('rel') != target_player_element.toString()) {
        _spork_el = document.getElementsByName('YekraWatchNow')[0];
        _spork_product_slug = target_player_element;
    }
    _spork_el.setAttribute('data-loaded', 'true');
    var _yekra_player_version = version;
    var _affiliate_tracker = _spork_el.getAttribute('affiliate');
    var _deployment_code = _spork_el.getAttribute('deployment');
    var _gift_code = (document.location.href.indexOf('giftCode') > 0) ? document.location.href.split('giftCode=')[1].split('&')[0] : _spork_el.getAttribute('gift');
    var _spork_params = '';
    var _panel = _spork_el.getAttribute('panel') || '';
    var _variety = _spork_el.getAttribute('variety') || '';
    var _spork_domain = window.spork_domain;

    if (_variety != '')
        _panel = _panel + "|" + _variety

    if (window.yekra_language) {
        lang_addenum = "?lang="+yekra_language;
    }
    else {
        lang_addenum = '';
    }

    // iframe options
    if(_yekra_player_version == 2) {
        var _yekra_player_sizing = _spork_el.getAttribute('sizing');
        if (_yekra_player_sizing != null) {
            if (_yekra_player_sizing.split('x').length == 2) {
                var iframe_opts = { width: ' width="' + _yekra_player_sizing.split('x')[0] + '" ', height: ' height="' + _yekra_player_sizing.split('x')[1] + '" ' };
            } else if (_yekra_player_sizing.indexOf('w') > -1) {
                var iframe_opts = { width: ' width="' + _yekra_player_sizing.split('w')[0] + '" ' }
            } else {
                var iframe_opts = {width: ' width="100%" '};
            }
        }
        else {
            var iframe_opts = {height: ' height="450" ', width: ' width="800" '};
        }
    } else {
        var iframe_opts = {height: ' height="730" ', width: ' width="745" '};
    }
    var _iframe_height  = _spork_el.getAttribute('iHeight');
    var _iframe_width   = _spork_el.getAttribute('iWidth');

    if (_iframe_height && _iframe_height.length > 0)
        iframe_opts['height'] = ' height="' + _iframe_height + '" ';

    if (_iframe_width && _iframe_width.length > 0)
        iframe_opts['width'] = ' width="' + _iframe_width + '" ';
    // end iframe options

    if (_affiliate_tracker && _affiliate_tracker.length > 0)
        _spork_params = _spork_params + 'affiliate_tracker=' + _affiliate_tracker + '&';

    if (document.location.href.indexOf('deployment_code') > 0) {
        _spork_params = _spork_params + 'deployment_code=' + document.location.href.split('deployment_code=')[1].split('&')[0] + '&';
    } else if (_deployment_code && _deployment_code.length > 0) {
        _spork_params = _spork_params + 'deployment_code=' + _deployment_code + '&';
    }

    if(_gift_code && _gift_code.length > 0) {
        _spork_params = _spork_params + 'share_token_name=' + _gift_code + '&';
    }

    if(document.location.href.indexOf('email=') > 0) {
        _spork_params = _spork_params + 'email=' + document.location.href.split('email=')[1].split('&')[0] + '&';
    }

    if(document.location.href.indexOf('resetToken') > 0) {
        _spork_params = _spork_params + 'reset_password_token=' + document.location.href.split('resetToken=')[1].split('&')[0] + '&';
    }

    if(document.location.href.indexOf('userToken') > 0) {
        _spork_params = _spork_params + 'user_token=' + document.location.href.split('userToken=')[1].split('&')[0] + '&';
    }

    _spork_params = _spork_params + 'embed_context=native&';

    if(_yekra_player_version == 2) {
        _spork_el.innerHTML = '<iframe id="yekra-player-embed" src="'+_spork_domain+'/products_v2/' + _spork_product_slug +lang_addenum + '#!/' + _spork_params + '#' + _panel.replace("#",'') + '" style="border:none; background: none; overflow: hidden; box-shadow: 0px 0px 10px 7px rgba(128,128,128,0.4);" ' + iframe_opts['height'] + iframe_opts['width'] + ' border="0" frameborder="0" scrolling="no" allowTransparency="true"></iframe>';
               if (_yekra_player_version == 2 && iframe_opts['height'] === undefined) {
            var yekra_width = _spork_el.offsetWidth;
            var yekra_height = '';
            if (_spork_el.getAttribute('sizing') == 'auto') {
              yekra_height = yekra_width * 0.5625;
            } else {
              yekra_height = _spork_el.getAttribute('sizing').split('w')[0] * 0.5625;
            }
            _spork_el.getElementsByTagName("iframe")[0].style.height = yekra_height + 'px';
        }
    }
    else {
        _spork_el.innerHTML = '<iframe id="yekra-player-embed" src="'+_spork_domain+'/products/' + _spork_product_slug +lang_addenum + '#!/' + _spork_params + '#' + _panel.replace("#",'') + '" style="border:none; background: none; overflow: hidden;" ' + iframe_opts['height'] + iframe_opts['width'] + ' border="0" frameborder="0" scrolling="no" allowTransparency="true"></iframe>';
    }
}

try {
    loadYekraPlayer();
} catch(err) {
    setTimeout(function(){
        try {
            loadYekraPlayer();
        } catch(err) {
            setTimeout(function(){
                loadYekraPlayer();
            }, 1000);
        }
    }, 5000);
}