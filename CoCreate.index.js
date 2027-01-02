import config from "@cocreate/config";
import { dependency, lazyLoad } from "@cocreate/lazy-loader";

await config.init({
    "host": "dev.CoCreateJS.com",
    "plugins": {
        "Toastify": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/toastify-js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css"
            ]
        },
        "flatpickr": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/flatpickr",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css"
            ]
        },
        "GLightbox": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/glightbox/dist/js/glightbox.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/glightbox/dist/css/glightbox.min.css"
            ]
        },
        "FgEmojiPicker": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/fg-emoji-picker/fgEmojiPicker.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "bootstrap": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "Waves": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/node-waves/dist/waves.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/node-waves/dist/waves.min.css"
            ]
        },
        "ApexCharts": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/apexcharts",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "jsVectorMap": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/jsvectormap",
                    "crossOrigin": "anonymous"
                },
                {
                    "src": "https://cdn.jsdelivr.net/npm/jsvectormap/dist/maps/world.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/jsvectormap/dist/css/jsvectormap.min.css"
            ]
        },
        "Swiper": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
            ]
        },
        "Swal": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/sweetalert2@11",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/sweetalert2@11/dist/sweetalert2.min.css"
            ]
        },
        "FullCalendar": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/fullcalendar@6.1.15/index.global.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "Cleave": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/cleave.js/dist/cleave.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "noUiSlider": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/nouislider/dist/nouislider.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/nouislider/dist/nouislider.min.css"
            ]
        },
        "wNumb": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/wnumb/wNumb.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "FilePond": {
            "js": [
                {
                    "src": "https://unpkg.com/filepond/dist/filepond.min.js",
                    "crossOrigin": "anonymous"
                },
                {
                    "src": "https://unpkg.com/filepond-plugin-image-preview/dist/filepond-plugin-image-preview.min.js",
                    "crossOrigin": "anonymous"
                },
                {
                    "src": "https://unpkg.com/filepond-plugin-file-validate-size/dist/filepond-plugin-file-validate-size.min.js",
                    "crossOrigin": "anonymous"
                },
                {
                    "src": "https://unpkg.com/filepond-plugin-image-exif-orientation/dist/filepond-plugin-image-exif-orientation.min.js",
                    "crossOrigin": "anonymous"
                },
                {
                    "src": "https://unpkg.com/filepond-plugin-file-encode/dist/filepond-plugin-file-encode.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://unpkg.com/filepond/dist/filepond.min.css",
                "https://unpkg.com/filepond-plugin-image-preview/dist/filepond-plugin-image-preview.min.css"
            ]
        },
        "Prism": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/prismjs/prism.min.js",
                    "crossOrigin": "anonymous"
                },
                {
                    "src": "https://cdn.jsdelivr.net/npm/prismjs/plugins/autoloader/prism-autoloader.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/prismjs/themes/prism.min.css"
            ]
        },
        "Isotope": {
            "js": [
                {
                    "src": "https://unpkg.com/isotope-layout@3/dist/isotope.pkgd.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "particlesJS": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "Card": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/card/dist/card.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "Chart": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/chart.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "echarts": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/echarts/dist/echarts.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "autoComplete": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/@tarekraafat/autocomplete.js@10.2.7/dist/autoComplete.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/@tarekraafat/autocomplete.js@10.2.7/dist/css/autoComplete.01.min.css"
            ]
        },
        "Pickr": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/@simonwep/pickr/dist/pickr.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/@simonwep/pickr/dist/themes/classic.min.css"
            ]
        },
        "Shepherd": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/shepherd.js/dist/js/shepherd.min.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://cdn.jsdelivr.net/npm/shepherd.js/dist/css/shepherd.css"
            ]
        },
        "GMaps": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/gmaps/gmaps.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "L": {
            "js": [
                {
                    "src": "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
                    "crossOrigin": "anonymous"
                }
            ],
            "css": [
                "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
            ]
        },
        "Masonry": {
            "js": [
                {
                    "src": "https://unpkg.com/masonry-layout@4/dist/masonry.pkgd.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        },
        "Anime": {
            "js": [
                {
                    "src": "https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js",
                    "crossOrigin": "anonymous"
                }
            ]
        }
    }
});

dependency("utils", import(/* webpackChunkName: "utils" */ "@cocreate/utils"));
dependency("evaluate", import(/* webpackChunkName: "evaluate" */ "@cocreate/evaluate"));
dependency("observer", import(/* webpackChunkName: "observer" */ "@cocreate/observer"));
dependency("lazy-loader", import(/* webpackChunkName: "lazy-loader" */ "@cocreate/lazy-loader"));
dependency("db", import(/* webpackChunkName: "db" */ "@cocreate/db"));
dependency("config", import(/* webpackChunkName: "config" */ "@cocreate/config"));
dependency("coson", import(/* webpackChunkName: "coson" */ "@cocreate/coson"));
dependency("socket", import(/* webpackChunkName: "socket" */ "@cocreate/socket"));
lazyLoad("worker", "[worker]", () => import(/* webpackChunkName: "worker" */ "@cocreate/worker"));
dependency("elements", import(/* webpackChunkName: "elements" */ "@cocreate/elements"));
lazyLoad("state", "[state], [state-controls], [state-query]", () => import(/* webpackChunkName: "state" */ "@cocreate/state"));
lazyLoad("aria", "[aria-controls], [aria-selected]", () => import(/* webpackChunkName: "aria" */ "@cocreate/aria"));
lazyLoad("cache", "[cache='true']", () => import(/* webpackChunkName: "cache" */ "@cocreate/cache"));
lazyLoad("service-worker", "[service-worker]", () => import(/* webpackChunkName: "service-worker" */ "@cocreate/service-worker"));
lazyLoad("pwa", "[actions*='install']", () => import(/* webpackChunkName: "pwa" */ "@cocreate/pwa"));
lazyLoad("cssParser", "link[array][object][key], link[parse]", () => import(/* webpackChunkName: "cssParser" */ "@cocreate/css-parser"));
lazyLoad("render", "[render], [render-query], [template], template", () => import(/* webpackChunkName: "render" */ "@cocreate/render"));
lazyLoad("file", "[type='file'], [actions*='upload'], [actions*='download'], [actions*='saveLocally'], [actions*='import'], [actions*='export'], [actions*='createFile'], [actions*='deleteFile'], [actions*='createDirectory'], [actions*='deleteDirectory']", () => import(/* webpackChunkName: "file" */ "@cocreate/file"));
lazyLoad("fetch", "[src], [source]", () => import(/* webpackChunkName: "fetch" */ "@cocreate/fetch"));
lazyLoad("plugins", "[plugin]", () => import(/* webpackChunkName: "plugins" */ "@cocreate/plugins"));
lazyLoad("position", "[positionable], [moveable]", () => import(/* webpackChunkName: "position" */ "@cocreate/position"));
lazyLoad("resize", "[resize], [height='auto']", () => import(/* webpackChunkName: "resize" */ "@cocreate/resize"));
lazyLoad("users", "[session], [actions*='signUp'], [actions*='signIn'], [actions*='signOut'], [user-status]", () => import(/* webpackChunkName: "users" */ "@cocreate/users"));
lazyLoad("search", "[search_id]", () => import(/* webpackChunkName: "search" */ "@cocreate/search"));
lazyLoad("validation", "[actions*='validate'], [required]", () => import(/* webpackChunkName: "validation" */ "@cocreate/validation"));
lazyLoad("collaboration", "[collaboration='true']", () => import(/* webpackChunkName: "collaboration" */ "@cocreate/collaboration"));
lazyLoad("editor", "[editor], code[language], [contenteditable]:not([contenteditable=\"false\"]), input[collaboration=\"true\"], textarea[collaboration=\"true\"], iframe[collaboration=\"true\"]", () => import(/* webpackChunkName: "editor" */ "@cocreate/editor"));
lazyLoad("canvas", "canvas[canvas]", () => import(/* webpackChunkName: "canvas" */ "@cocreate/canvas"));
lazyLoad("clipboard", "[actions*='clipboard'], [clipboard-query]", () => import(/* webpackChunkName: "clipboard" */ "@cocreate/clipboard"));
lazyLoad("print", "[actions*='print'], [print-query]", () => import(/* webpackChunkName: "print" */ "@cocreate/print"));
lazyLoad("fullscreen", "[fullscreen]", () => import(/* webpackChunkName: "fullscreen" */ "@cocreate/fullscreen"));
lazyLoad("notification", "[actions*='notification']", () => import(/* webpackChunkName: "notification" */ "@cocreate/notification"));

export { config, dependency, lazyLoad };
