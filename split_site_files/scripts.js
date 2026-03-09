
            function t_onReady(func) {
                if (document.readyState != 'loading') {
                    func();
                } else {
                    document.addEventListener('DOMContentLoaded', func);
                }
            }
            function t_onFuncLoad(funcName, okFunc, time) {
                if (typeof window[funcName] === 'function') {
                    okFunc();
                } else {
                    setTimeout(function() {
                        t_onFuncLoad(funcName, okFunc, time);
                    }, (time || 100));
                }
            }
            function t396_initialScale(t) {
                var e = document.getElementById("rec" + t);
                if (e) {
                    var i = e.querySelector(".t396__artboard");
                    if (i) {
                        window.tn_scale_initial_window_width || (window.tn_scale_initial_window_width = document.documentElement.clientWidth);
                        var a = window.tn_scale_initial_window_width, r = [], n, l = i.getAttribute("data-artboard-screens");
                        if (l) {
                            l = l.split(",");
                            for (var o = 0; o < l.length; o++)
                                r[o] = parseInt(l[o], 10)
                        } else
                            r = [320, 480, 640, 960, 1200];
                        for (var o = 0; o < r.length; o++) {
                            var d = r[o];
                            a >= d && (n = d)
                        }
                        var _ = "edit" === window.allrecords.getAttribute("data-tilda-mode")
                          , c = "center" === t396_getFieldValue(i, "valign", n, r)
                          , s = "grid" === t396_getFieldValue(i, "upscale", n, r)
                          , w = t396_getFieldValue(i, "height_vh", n, r)
                          , g = t396_getFieldValue(i, "height", n, r)
                          , u = !!window.opr && !!window.opr.addons || !!window.opera || -1 !== navigator.userAgent.indexOf(" OPR/");
                        if (!_ && c && !s && !w && g && !u) {
                            var h = parseFloat((a / n).toFixed(3)), f = [i, i.querySelector(".t396__carrier"), i.querySelector(".t396__filter")], v = Math.floor(parseInt(g, 10) * h) + "px", p;
                            i.style.setProperty("--initial-scale-height", v);
                            for (var o = 0; o < f.length; o++)
                                f[o].style.setProperty("height", "var(--initial-scale-height)");
                            t396_scaleInitial__getElementsToScale(i).forEach((function(t) {
                                t.style.zoom = h
                            }
                            ))
                        }
                    }
                }
            }
            function t396_scaleInitial__getElementsToScale(t) {
                return t ? Array.prototype.slice.call(t.children).filter((function(t) {
                    return t && (t.classList.contains("t396__elem") || t.classList.contains("t396__group"))
                }
                )) : []
            }
            function t396_getFieldValue(t, e, i, a) {
                var r, n = a[a.length - 1];
                if (!(r = i === n ? t.getAttribute("data-artboard-" + e) : t.getAttribute("data-artboard-" + e + "-res-" + i)))
                    for (var l = 0; l < a.length; l++) {
                        var o = a[l];
                        if (!(o <= i) && (r = o === n ? t.getAttribute("data-artboard-" + e) : t.getAttribute("data-artboard-" + e + "-res-" + o)))
                            break
                    }
                return r
            }
            window.TN_SCALE_INITIAL_VER = "1.0",
            window.tn_scale_initial_window_width = null;
        


            (function(w, d, s, l, i) {
                w[l] = w[l] || [];
                w[l].push({
                    'gtm.start': new Date().getTime(),
                    event: 'gtm.js'
                });
                var f = d.getElementsByTagName(s)[0]
                  , j = d.createElement(s)
                  , dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true;
                j.src = 'https://gtm.maxkorzh.eu/gunkatqp.js?id=' + i + dl;
                f.parentNode.insertBefore(j, f);
            }
            )(window, document, 'script', 'dataLayer', 'GTM-5PZZPG3P');
        


            window.dataLayer = window.dataLayer || [];
        


            (function(w, d, s, l, i) {
                w[l] = w[l] || [];
                w[l].push({
                    'gtm.start': new Date().getTime(),
                    event: 'gtm.js'
                });
                var f = d.getElementsByTagName(s)[0]
                  , j = d.createElement(s)
                  , dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true;
                j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
                f.parentNode.insertBefore(j, f);
            }
            )(window, document, 'script', 'dataLayer', 'GTM-5PZZPG3P');
        


            (function() {
                if ((/bot|google|yandex|baidu|bing|msn|duckduckbot|teoma|slurp|crawler|spider|robot|crawling|facebook/i.test(navigator.userAgent)) === false && typeof (sessionStorage) != 'undefined' && sessionStorage.getItem('visited') !== 'y' && document.visibilityState) {
                    var style = document.createElement('style');
                    style.type = 'text/css';
                    style.innerHTML = '@media screen and (min-width: 980px) {.t-records {opacity: 0;}.t-records_animated {-webkit-transition: opacity ease-in-out .2s;-moz-transition: opacity ease-in-out .2s;-o-transition: opacity ease-in-out .2s;transition: opacity ease-in-out .2s;}.t-records.t-records_visible {opacity: 1;}}';
                    document.getElementsByTagName('head')[0].appendChild(style);
                    function t_setvisRecs() {
                        var alr = document.querySelectorAll('.t-records');
                        Array.prototype.forEach.call(alr, function(el) {
                            el.classList.add("t-records_animated");
                        });
                        setTimeout(function() {
                            Array.prototype.forEach.call(alr, function(el) {
                                el.classList.add("t-records_visible");
                            });
                            sessionStorage.setItem("visited", "y");
                        }, 400);
                    }
                    document.addEventListener('DOMContentLoaded', t_setvisRecs);
                }
            }
            )();
        


                                document.addEventListener("DOMContentLoaded", function() {
                                    function annexxAddStyle(numberMod, codestyle) {
                                        let styleBlock = document.querySelector('head > #annexxStyle' + numberMod);
                                        if (!styleBlock) {
                                            document.querySelector('head').insertAdjacentHTML('beforeend', '');
                                            styleBlock = document.querySelector('head > #annexxStyle' + numberMod);
                                        }
                                        let t = (function() {
                                            return !Array.from(styleBlock.childNodes).some(function(e) {
                                                if (e.textContent === codestyle) {
                                                    return true;
                                                }
                                            });
                                        }());
                                        if (t)
                                            styleBlock.insertAdjacentHTML('beforeend', codestyle);
                                    }
                                    if ('') {
                                        ''.split(/,\s|,/g).forEach(e => {
                                            annexxAddStyle('803', ` @media screen and (max-width: 480px) { ${e} div:not(.t-store__mobile-two-columns):not(.mobile-two-columns) > .t-col, ${e} .js-feed-container > .t-col { padding-left: 0 !important; padding-right: 0 !important; max-width: 360${/\%/.test('360') ? '' : 'px'} !important; margin-left: auto !important; margin-right: auto !important; } ${e} .t-container, ${e} .t776__container_mobile-grid { max-width: 360${/\%/.test('360') ? '' : 'px'} !important; } ${e} .t395__col, ${e} .t397__col { padding-left: 0 !important; padding-right: 0 !important; } ${e} .t395__select { border-width: 0px; } } `);
                                        }
                                        );
                                    } else {
                                        ('' ? document.querySelectorAll('.r:not()') : document.querySelectorAll('.r')).forEach(e => {
                                            let id = '#' + e.getAttribute('id')
                                              , type = +e.dataset.recordType;
                                            if (type !== 131 && type !== 396 && !e.querySelector('.t915__container_mobile-flex')) {
                                                annexxAddStyle('803', ` @media screen and (max-width: 480px) { ${id} div:not(.t-store__mobile-two-columns):not(.mobile-two-columns) > .t-col, ${e} .js-feed-container > .t-col { padding-left: 0 !important; padding-right: 0 !important; max-width: 360${/\%/.test('360') ? '' : 'px'} !important; margin-left: auto !important; margin-right: auto !important; } ${id} .t-container, ${id} .t776__container_mobile-grid { max-width: 360${/\%/.test('360') ? '' : 'px'} !important; } ${id} .t395__col, ${id} .t397__col { padding-left: 0 !important; padding-right: 0 !important; } ${id} .t395__select { border-width: 0px; } } `);
                                            }
                                        }
                                        );
                                    }
                                });
                            


                    t_onReady(function() {
                        t_onFuncLoad('t794_init', function() {
                            t794_init('1889299171');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1905959671');
                        });
                    });
                


                                (function() {

                                    const TEXT = {
                                        days: ["день", "дня", "дней"],
                                        hours: ["час", "часа", "часов"],
                                        minutes: ["минута", "минуты", "минут"],
                                        seconds: ["секунда", "секунды", "секунд"],
                                    };

                                    const decl = (n, w) => w[(n % 100 > 4 && n % 100 < 20) ? 2 : [2, 0, 1, 1, 1, 2][n % 10 < 5 ? n % 10 : 5]];

                                    const pad = n => n < 10 ? '0' + n : n;

                                    function initTimer(root) {

                                        const dateStr = root.dataset.date;
                                        const tz = Number(root.dataset.tz || 0);
                                        const target = new Date(dateStr.replace(/-/g, '/'));
                                        const shift = (new Date().getTimezoneOffset() / 60) - tz;

                                        const scope = root.closest('.tn-group') || root.parentElement;

                                        const q = k => scope.querySelectorAll(`[data-timer="${k}"] .tn-atom`);
                                        const qt = k => scope.querySelectorAll(`[data-timer-text="${k}"] .tn-atom`);

                                        function tick() {

                                            const now = Date.now() + shift * 3600 * 1000;
                                            let diff = Math.floor((target - now) / 1000);
                                            if (diff < 0)
                                                diff = 0;

                                            const d = Math.floor(diff / 86400);
                                            const h = Math.floor((diff % 86400) / 3600);
                                            const m = Math.floor((diff % 3600) / 60);
                                            const s = diff % 60;

                                            q('days').forEach(e => e.textContent = pad(d));
                                            q('hours').forEach(e => e.textContent = pad(h));
                                            q('minutes').forEach(e => e.textContent = pad(m));
                                            q('seconds').forEach(e => e.textContent = pad(s));

                                            qt('days').forEach(e => e.textContent = decl(d, TEXT.days));
                                            qt('hours').forEach(e => e.textContent = decl(h, TEXT.hours));
                                            qt('minutes').forEach(e => e.textContent = decl(m, TEXT.minutes));
                                            qt('seconds').forEach(e => e.textContent = decl(s, TEXT.seconds));
                                        }

                                        tick();
                                        setInterval(tick, 1000);
                                    }

                                    document.addEventListener('DOMContentLoaded', () => {
                                        setTimeout( () => {
                                            document.querySelectorAll('[data-timer-root]').forEach(initTimer);
                                        }
                                        , 500);
                                    }
                                    );

                                }
                                )();
                            


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1927932051');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1927932061');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299301');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299331');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t400_init', function() {
                            t400_init('1909675931');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299341');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299351');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299361');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299391');
                        });
                    });
                


                                    document.addEventListener("DOMContentLoaded", function() {
                                        var containers = document.querySelectorAll(".cities-index");
                                        if (!containers.length)
                                            return;
                                        containers.forEach(function(container) {
                                            var links = container.querySelectorAll("a");
                                            links.forEach(function(link) {
                                                link.setAttribute("target", "_blank");
                                                link.setAttribute("rel", "noopener noreferrer");
                                            });
                                        });
                                    });
                                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299401');
                        });
                    });
                


                                    var ACTIVE_CITY = "Dusseldorf";
                                    var northeast = L.latLng(44.4361414, 26.1027202);
                                    var southwest = L.latLng(52.5170365, 13.3888599);
                                    var bounds = L.latLngBounds(southwest, northeast);
                                    var map = L.map('map', {
                                        center: [51.2254018, 6.7763137],
                                        zoom: 4.3,
                                        minZoom: 1
                                    });
                                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                                        maxZoom: 15,
                                        zoom: 15
                                    }).addTo(map);
                                    var tgIcon = L.icon({
                                        iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg',
                                        iconSize: [30, 30],
                                        iconAnchor: [15, 15],
                                        popupAnchor: [0, -15]
                                    });
                                    var warsawIcon = L.icon({
                                        iconUrl: 'https://static.tildacdn.net/tild3962-3862-4439-b233-333639316532/telegram_icon-svg.svg',
                                        iconSize: [30, 30],
                                        iconAnchor: [15, 15],
                                        popupAnchor: [0, -15]
                                    });
                                    var capitals = [{
                                        name: "Amsterdam",
                                        coordinates: [52.370216, 4.895168],
                                        link: "https://t.me/+Cn_gjslGNrIyYjli"
                                    }, {
                                        name: "Athens",
                                        coordinates: [37.98381, 23.727539],
                                        link: "https://t.me/+bHdKY2LnrYdmZTRi"
                                    }, {
                                        name: "Baku",
                                        coordinates: [40.395428, 49.861389],
                                        link: "https://t.me/+R-YeNNqicUE1NDAy"
                                    }, {
                                        name: "Barcelona",
                                        coordinates: [41.385064, 2.173403],
                                        link: "https://t.me/+68vR_eGltS1hY2Yy"
                                    }, {
                                        name: "Berlin",
                                        coordinates: [52.520008, 13.404954],
                                        link: "https://t.me/+wiNIhIUriNhlYTU6"
                                    }, {
                                        name: "Bishkek",
                                        coordinates: [42.874861, 74.56976],
                                        link: "https://t.me/+WyL662xHjU5kNWJi"
                                    }, {
                                        name: "Bohum",
                                        coordinates: [51.455643, 7.216353],
                                        link: "https://t.me/+p3Yddag0f_Y2MTY0"
                                    }, {
                                        name: "Bratislava",
                                        coordinates: [48.148598, 17.107748],
                                        link: "https://t.me/+STekKAigMZE3NmNi"
                                    }, {
                                        name: "Brasov",
                                        coordinates: [45.640632, 24.566777],
                                        link: "https://t.me/+hdeoPei08r44NGQy"
                                    }, {
                                        name: "Bydgoszcz",
                                        coordinates: [53.123798, 18.008439],
                                        link: "https://t.me/+V4-PNsiF5rM1ZmNi"
                                    }, {
                                        name: "Belgrade",
                                        coordinates: [44.818645, 20.458523],
                                        link: "https://t.me/+cD9Zwcef9nFiZDky"
                                    }, {
                                        name: "Budapest",
                                        coordinates: [47.497912, 19.040235],
                                        link: "https://t.me/+ZqxdAxdxK-dmYjBi"
                                    }, {
                                        name: "Brussels",
                                        coordinates: [50.850346, 4.351721],
                                        link: "https://t.me/+N4mvp7x7Gg4xZGVi"
                                    }, {
                                        name: "Brno",
                                        coordinates: [49.19506, 16.606837],
                                        link: "https://t.me/+BvvhpY9STkU1NzZi"
                                    }, {
                                        name: "Bucharest",
                                        coordinates: [44.426767, 26.102538],
                                        link: "https://t.me/+bTeCuzzjMRVmMjRi"
                                    }, {
                                        name: "Bremen",
                                        coordinates: [53.074722, 8.80783],
                                        link: "https://t.me/+smReOKbnyjA1N2Uy"
                                    }, {
                                        name: "Warsaw",
                                        coordinates: [52.229676, 21.012229],
                                        link: "https://t.me/+GdA3gbXx20ZmYmE6"
                                    }, {
                                        name: "Varna",
                                        coordinates: [43.204405, 27.914771],
                                        link: "https://t.me/+49rhuRmzpPkwMzZi"
                                    }, {
                                        name: "Vilnius",
                                        coordinates: [54.687157, 25.279652],
                                        link: "https://t.me/+BKNP_NoZL6FhYWNi"
                                    }, {
                                        name: "Wroclaw",
                                        coordinates: [51.107883, 17.038538],
                                        link: "https://t.me/+eldKJyevIEpkNjdi"
                                    }, {
                                        name: "Vienna",
                                        coordinates: [48.208174, 16.373819],
                                        link: "https://t.me/+cZYO1bd706c2YWMy"
                                    }, {
                                        name: "Wuppertal",
                                        coordinates: [51.267255, 7.189375],
                                        link: "https://t.me/+mFrp0Jq5oNkwNWVk"
                                    }, {
                                        name: "Gdansk",
                                        coordinates: [54.352025, 18.646638],
                                        link: "https://t.me/+_2tWE9MZQ5QwYTNi"
                                    }, {
                                        name: "Hamburg",
                                        coordinates: [53.550341, 10.000654],
                                        link: "https://t.me/+JR5ljRh2PNFkNWIy"
                                    }, {
                                        name: "Hanover",
                                        coordinates: [52.374031, 9.738553],
                                        link: "https://t.me/+V8f5tia-6YRkODEy"
                                    }, {
                                        name: "Galati",
                                        coordinates: [45.435288, 28.632727],
                                        link: "https://t.me/+SGPhVlxbpPllOTNi"
                                    }, {
                                        name: "Duisburg",
                                        coordinates: [51.434944, 6.763195],
                                        link: "https://t.me/+zrKmWphmIzA4OGI8"
                                    }, {
                                        name: "Dusseldorf",
                                        coordinates: [51.225402, 6.776314],
                                        link: "https://t.me/+aVCmeTXreqA0Njhi"
                                    }, {
                                        name: "Dresden",
                                        coordinates: [51.050409, 13.737262],
                                        link: "https://t.me/+mm6GKYtgK-Q5NzM6"
                                    }, {
                                        name: "Dnipro",
                                        coordinates: [48.015877, 34.980072],
                                        link: "https://t.me/+RwTaDY49Orc5MzNi"
                                    }, {
                                        name: "Dortmund",
                                        coordinates: [51.513587, 7.465298],
                                        link: "https://t.me/+CMGrtEqUIJtmZTdi"
                                    }, {
                                        name: "Dublin",
                                        coordinates: [53.349805, -6.26031],
                                        link: "https://t.me/+-k8FLV2oPpU4NmUy"
                                    }, {
                                        name: "Dushanbe",
                                        coordinates: [38.559669, 68.773925],
                                        link: "https://t.me/+ovApz0qEFE1hZDMy"
                                    }, {
                                        name: "Erevan",
                                        coordinates: [40.179556, 44.499103],
                                        link: "https://t.me/+CEWvPMatV582OTEy"
                                    }, {
                                        name: "Rzeszow",
                                        coordinates: [50.041431, 21.999121],
                                        link: "https://t.me/+nuYUqWfQil80NmJi"
                                    }, {
                                        name: "Zagreb",
                                        coordinates: [45.815011, 15.982287],
                                        link: "https://t.me/+YXyHwDlQnPcxOGMy"
                                    }, {
                                        name: "Zaporizhia",
                                        coordinates: [47.842056, 35.139568],
                                        link: "https://t.me/+XATC4VeUdI80YWRi"
                                    }, {
                                        name: "Krakow",
                                        coordinates: [50.049683, 19.944544],
                                        link: "https://t.me/+WZonl3RTSiQxMDRi"
                                    }, {
                                        name: "Copenhagen",
                                        coordinates: [55.676097, 12.568337],
                                        link: "https://t.me/+zbbCDcBRRTszYjUy"
                                    }, {
                                        name: "Chisinau",
                                        coordinates: [47.160532, 28.663667],
                                        link: "https://t.me/+DmPloKdQanljYzk6"
                                    }, {
                                        name: "Kyiv",
                                        coordinates: [50.4501, 30.5234],
                                        link: "https://t.me/+FDeqc6tQ4YE3OWQy"
                                    }, {
                                        name: "Cyprus",
                                        coordinates: [35.126413, 33.429373],
                                        link: "https://t.me/+Meel59GyThBjM2My"
                                    }, {
                                        name: "Cluj-Napoca",
                                        coordinates: [46.770439, 23.591205],
                                        link: "https://t.me/+VG_Od3uZohI1YjAy"
                                    }, {
                                        name: "Katowice",
                                        coordinates: [50.259789, 19.021211],
                                        link: "https://t.me/+gfOQKugNsXIxMWIy"
                                    }, {
                                        name: "Kosice",
                                        coordinates: [48.716385, 21.260028],
                                        link: "https://t.me/+dynepzrzR4tiMDli"
                                    }, {
                                        name: "Constanta",
                                        coordinates: [44.17647, 28.640101],
                                        link: "https://t.me/+Ou_emEIJSmFmYjFi"
                                    }, {
                                        name: "Lodz",
                                        coordinates: [51.779236, 19.445975],
                                        link: "https://t.me/+rXx9lv4nnjJiNDAy"
                                    }, {
                                        name: "Ljubljana",
                                        coordinates: [46.056947, 14.505751],
                                        link: "https://t.me/+ZQ6zCTWNXvljNDky"
                                    }, {
                                        name: "London",
                                        coordinates: [51.507351, -0.127758],
                                        link: "https://t.me/+3XBGvbLgcdplNTIy"
                                    }, {
                                        name: "Lublin",
                                        coordinates: [51.246597, 22.568446],
                                        link: "https://t.me/+eD2mh6--yFo1YTli"
                                    }, {
                                        name: "Leipzig",
                                        coordinates: [51.339695, 12.373075],
                                        link: "https://t.me/+g-ZvHAeH3f9jZDMy"
                                    }, {
                                        name: "Lviv",
                                        coordinates: [49.842957, 24.03183],
                                        link: "https://t.me/+UYzqMF9DdTJlZjQy"
                                    }, {
                                        name: "Luxsemburg",
                                        coordinates: [49.611621, 6.129583],
                                        link: "https://t.me/+yiNXSDHwVFgxMGQy"
                                    }, {
                                        name: "Lisbon",
                                        coordinates: [38.722252, -9.139337],
                                        link: "https://t.me/+uarHxycqs0llMDY6"
                                    }, {
                                        name: "Lyon",
                                        coordinates: [45.764043, 4.835659],
                                        link: "https://t.me/+dlaEcJ3j9Q1iNjVk"
                                    }, {
                                        name: "Madrid",
                                        coordinates: [40.416775, -3.70379],
                                        link: "https://t.me/+bUNh6Lv9-FM4MTI6"
                                    }, {
                                        name: "Marsel",
                                        coordinates: [43.296482, 5.36978],
                                        link: "https://t.me/+0EtzJm-MyVxjMTlk"
                                    }, {
                                        name: "Munich",
                                        coordinates: [48.135125, 11.581981],
                                        link: "https://t.me/+zoSsRAuqMUYxMGNi"
                                    }, {
                                        name: "Milan",
                                        coordinates: [45.464664, 9.18854],
                                        link: "https://t.me/+KSa0iLjXHmM0MTgy"
                                    }, {
                                        name: "Nuremberg",
                                        coordinates: [49.455388, 11.076749],
                                        link: "https://t.me/+P3e1SpiCAIFkYjUy"
                                    }, {
                                        name: "Oslo",
                                        coordinates: [59.912588, 10.750566],
                                        link: "https://t.me/+pr0vMfj3cQM5ZDli"
                                    }, {
                                        name: "Paris",
                                        coordinates: [48.856613, 2.352222],
                                        link: "https://t.me/+fuvlDkWGNcZjZWQy"
                                    }, {
                                        name: "Petrosani",
                                        coordinates: [45.239746, 23.370544],
                                        link: "https://t.me/+a4NvjLstiE0wMGEy"
                                    }, {
                                        name: "Prague",
                                        coordinates: [50.075539, 14.4378],
                                        link: "https://t.me/+R1go9G8Pims4NWEy"
                                    }, {
                                        name: "Poznan",
                                        coordinates: [52.406374, 16.925167],
                                        link: "https://t.me/+yzd4fIDqwB0yZDNi"
                                    }, {
                                        name: "Plovdiv",
                                        coordinates: [42.149822, 24.748767],
                                        link: "https://t.me/+SiEUl1zPa1BhNDBi"
                                    }, {
                                        name: "Reykjavik",
                                        coordinates: [64.146822, -21.942826],
                                        link: "https://t.me/+maZdHNixcL84NWUy"
                                    }, {
                                        name: "Rotterdam",
                                        coordinates: [51.922307, 4.479249],
                                        link: "https://t.me/+kIILhBHtepY3NjA0"
                                    }, {
                                        name: "Rome",
                                        coordinates: [41.902782, 12.496366],
                                        link: "https://t.me/+S4R2GlaxxlswMDgy"
                                    }, {
                                        name: "Riga",
                                        coordinates: [56.949649, 24.105186],
                                        link: "https://t.me/+NRey9xYKwndhMTUy"
                                    }, {
                                        name: "Stockholm",
                                        coordinates: [59.329323, 18.068581],
                                        link: "https://t.me/+7H6rD484tX82YTdi"
                                    }, {
                                        name: "Istanbul",
                                        coordinates: [41.008238, 28.978359],
                                        link: "https://t.me/+X3tAmdZyBHc0YTBi"
                                    }, {
                                        name: "Sofia",
                                        coordinates: [42.697708, 23.321868],
                                        link: "https://t.me/+i7q_9hQQbORiMWVi"
                                    }, {
                                        name: "Suceava",
                                        coordinates: [47.63085, 26.263137],
                                        link: "https://t.me/+6-XXQbm7W7g1MDJi"
                                    }, {
                                        name: "Tbilisi",
                                        coordinates: [41.71604, 44.827096],
                                        link: "https://t.me/+8SJ1JDjWwQBjNDRi"
                                    }, {
                                        name: "Tashkent",
                                        coordinates: [41.299496, 69.240073],
                                        link: "https://t.me/+clwtwub_Ya80NGEy"
                                    }, {
                                        name: "Tallinn",
                                        coordinates: [59.436962, 24.753574],
                                        link: "https://t.me/+y7B0noBcLYhjYzBi"
                                    }, {
                                        name: "Tel Aviv",
                                        coordinates: [32.08758, 34.776821],
                                        link: "https://t.me/+hChm6l32HrM0ODRi"
                                    }, {
                                        name: "Timisoara",
                                        coordinates: [45.755814, 21.230176],
                                        link: "https://t.me/+CUT7pqrc8aRlMWNi"
                                    }, {
                                        name: "Frankfurt",
                                        coordinates: [50.110924, 8.682127],
                                        link: "https://t.me/+jauXD-PbQ3lmMzky"
                                    }, {
                                        name: "Kharkov",
                                        coordinates: [50.004557, 36.231202],
                                        link: "https://t.me/+Iv4hOCb_6cs5OTRi"
                                    }, {
                                        name: "Helsinki",
                                        coordinates: [60.169856, 24.938379],
                                        link: "https://t.me/+_YCJdLYXVso2ODYy"
                                    }, {
                                        name: "Zurich",
                                        coordinates: [47.36865, 8.545594],
                                        link: "https://t.me/+939NeyoqYoBlZDAy"
                                    }, {
                                        name: "Stuttgart",
                                        coordinates: [48.775556, 9.182732],
                                        link: "https://t.me/+jod21FKWnJQ3OWJi"
                                    }, {
                                        name: "Szczecin",
                                        coordinates: [53.440315, 14.551062],
                                        link: "https://t.me/+_OiwHhmTf9tjNTIy"
                                    }, {
                                        name: "Essen",
                                        coordinates: [51.455643, 7.011555],
                                        link: "https://t.me/+NBEQr4Niv9A2NzM8"
                                    }, {
                                        name: "Iasi",
                                        coordinates: [47.160532, 27.589012],
                                        link: "https://t.me/+muepMigljqYyZDIy"
                                    }, {
                                        name: "Belarus",
                                        coordinates: [53.902284, 27.561524],
                                        link: "https://t.me/+zAr-Nbr1XiI3ZTAy"
                                    }, {
                                        name: "Canada",
                                        coordinates: [56.130366, -106.346771],
                                        link: "https://t.me/+rPCR3IfplwBkNGMy"
                                    }, {
                                        name: "Russia",
                                        coordinates: [61.52401, 105.318756],
                                        link: "https://t.me/+By2SqnB-vp02YWY6"
                                    }, {
                                        name: "USA",
                                        coordinates: [37.09024, -95.712891],
                                        link: "https://t.me/+H05rwTy8hes3ODBi"
                                    }, {
                                        name: "Graz",
                                        coordinates: [47.070713, 15.439373],
                                        link: "https://t.me/+nSFM1OFHSQ8yMDI0"
                                    }, {
                                        name: "Linz",
                                        coordinates: [48.286745, 14.285839],
                                        link: "https://t.me/+jpS3tAX4V9BjZjk0"
                                    }, {
                                        name: "Ostrava",
                                        coordinates: [49.834696, 18.289230],
                                        link: "https://t.me/+jslnkZ6-u4c3NmFk"
                                    }, ];
                                    capitals.forEach(function(capital) {
                                        var isActive = capital.name === ACTIVE_CITY;
                                        var marker = L.marker(capital.coordinates, {
                                            icon: isActive ? warsawIcon : tgIcon,
                                            zIndexOffset: isActive ? 1000 : 0,
                                            riseOnHover: !isActive
                                        }).addTo(map);
                                        marker.on('click', function(e) {
                                            L.popup().setLatLng(e.latlng).setContent("<a href='" + capital.link + "' target='_blank' style='color: black;'>Chat " + capital.name + "</a>").openOn(map);
                                        });
                                    });
                                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299421');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299431');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299451');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299461');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t552_init', function() {
                            t552_init('1889299471', '0.75');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299481');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299491');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1905941141');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t668_init', function() {
                            t668_init('1889299581');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299591');
                        });
                    });
                


                    t_onReady(function() {
                        t_onFuncLoad('t396_init', function() {
                            t396_init('1889299601');
                        });
                    });
                


                    (function() {
                        var isSafariOnIOS = !!navigator.userAgent.match(/iP(hone|od|ad)/) && navigator.userAgent.match(/WebKit/i) && !navigator.userAgent.match(/CriOS/i) && !navigator.userAgent.match(/FxiOS/i);
                        if (!isSafariOnIOS)
                            return;
                        var recid = 'rec1897763251';
                        var rec = document.getElementById(recid);
                        if (!rec)
                            return;
                        rec.classList.add('safari');
                    }
                    )();
                


                        t_onReady(function() {
                            setTimeout(function() {
                                t_onFuncLoad('t972_init', function() {
                                    t972_init('1635979781');
                                });
                            }, 500);
                        });
                    


            if (!window.mainTracker) {
                window.mainTracker = 'tilda';
            }
            window.tildastatcookiegdpr = 'yes';
            window.tildastatcookie = 'no';
            window.tildastatscroll = 'yes';
            setTimeout(function() {
                (function(d, w, k, o, g) {
                    var n = d.getElementsByTagName(o)[0]
                      , s = d.createElement(o)
                      , f = function() {
                        n.parentNode.insertBefore(s, n);
                    };
                    s.type = "text/javascript";
                    s.async = true;
                    s.key = k;
                    s.id = "tildastatscript";
                    s.src = g;
                    if (w.opera == "[object Opera]") {
                        d.addEventListener("DOMContentLoaded", f, false);
                    } else {
                        f();
                    }
                }
                )(document, window, 'b41f473baf43eeac190db23cf5d9e8b2', 'script', 'https://static.tildacdn.net/js/tilda-stat-1.0.min.js');
            }, 2000);
        