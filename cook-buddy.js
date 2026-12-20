// Cook buddy: a little dough chef who pops up in the middle of every recipe page and does
// one short cooking or baking move, a different one each visit.
// Decorative only: no text, no background, never blocks the recipe.
// Loaded by every recipe page. Tap it to send it off early.
(function () {
    'use strict';

    if (window.__cookBuddy) return;
    window.__cookBuddy = true;

    var STORE_KEY = 'ot-buddy-last';
    var SHOW_MS = 4600;        // how long one visit lasts
    var STILL_MS = 4500;       // visit length when the phone asks for less motion (no movement, just a fade)
    var NS = 'http://www.w3.org/2000/svg';

    // Arm: a soft line from inside the body to the hand.
    function arm(x1, y1, x2, y2) {
        return '<line class="cb-limb-o" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>' +
               '<line class="cb-limb" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
    }

    var BOWL = '<path class="cb-sage" d="M100 120h52q-2 18-26 18t-26-18z"/>' +
               '<rect class="cb-sage-d" x="97" y="117" width="58" height="6" rx="3"/>';

    // Each move: back = drawn behind the body (the arm), front = in front of it.
    var SCENES = {
        stir: {
            back: '<g class="cb-m-stir">' + arm(80, 106, 100, 98) + '</g>',
            front:
                '<g class="cb-steam"><path d="M114 100q-4-6 0-12t0-12"/><path d="M127 96q-4-6 0-12t0-12"/><path d="M140 100q-4-6 0-12t0-12"/></g>' +
                '<rect class="cb-sage" x="100" y="114" width="52" height="24" rx="7"/>' +
                '<g class="cb-m-stir"><line class="cb-spoon" x1="101" y1="97" x2="128" y2="116"/></g>' +
                '<rect class="cb-sage-d" x="96" y="109" width="60" height="8" rx="4"/>' +
                '<rect class="cb-sage-d" x="154" y="118" width="7" height="5" rx="2.5"/>'
        },
        flip: {
            back: '<g class="cb-m-flip">' + arm(80, 110, 98, 122) + '</g>',
            front:
                '<g class="cb-m-flip">' +
                    '<g class="cb-pancake"><ellipse class="cb-cake" cx="127" cy="116" rx="15" ry="4.5"/></g>' +
                    '<rect class="cb-dark" x="94" y="120" width="14" height="5" rx="2.5"/>' +
                    '<path class="cb-dark" d="M104 118h46q-2 10-12 10h-22q-10 0-12-10z"/>' +
                '</g>'
        },
        chop: {
            back: '<g class="cb-m-chop">' + arm(80, 104, 104, 96) + '</g>',
            front:
                '<rect class="cb-wood" x="98" y="130" width="58" height="8" rx="3"/>' +
                '<rect class="cb-carrot" x="124" y="121" width="26" height="9" rx="4.5"/>' +
                '<ellipse class="cb-sage" cx="153" cy="120" rx="5" ry="2.5" transform="rotate(-30 153 120)"/>' +
                '<ellipse class="cb-sage" cx="154" cy="126" rx="5" ry="2.5" transform="rotate(20 154 126)"/>' +
                '<g class="cb-coins"><circle class="cb-carrot" cx="116" cy="126" r="3.6"/><circle class="cb-carrot" cx="116" cy="126" r="3.6"/><circle class="cb-carrot" cx="116" cy="126" r="3.6"/></g>' +
                '<g class="cb-m-chop">' +
                    '<rect class="cb-sage-d" x="104" y="88" width="7" height="13" rx="2.5"/>' +
                    '<path class="cb-blade" d="M103 101h12v19q0 6-6 6t-6-6z"/>' +
                '</g>'
        },
        taste: {
            happy: true,
            back: '',
            front:
                '<g class="cb-hearts"><path d="M96 72c-3-4-9-1-6 4l6 5 6-5c3-5-3-8-6-4z"/><path d="M108 86c-2-3-7-1-5 3l5 4 5-4c2-4-3-6-5-3z"/><path d="M88 60c-2-3-6-1-4 3l4 3 4-3c2-4-2-6-4-3z"/></g>' +
                '<g class="cb-m-taste">' +
                    '<line class="cb-spoon" x1="66" y1="114" x2="96" y2="132"/>' +
                    '<ellipse class="cb-spoon-b" cx="63" cy="112" rx="6" ry="4"/>' +
                    arm(91, 121, 82, 125) +
                '</g>'
        },
        sprinkle: {
            back: '<g class="cb-m-shake">' + arm(80, 102, 110, 82) + '</g>',
            front:
                BOWL +
                '<g class="cb-grains"><circle cx="114" cy="104" r="1.7"/><circle cx="118" cy="104" r="1.7"/><circle cx="122" cy="104" r="1.7"/><circle cx="116" cy="104" r="1.7"/></g>' +
                '<g class="cb-m-shake">' +
                    '<rect class="cb-white" x="110" y="76" width="15" height="20" rx="5"/>' +
                    '<rect class="cb-sage-d" x="109" y="94" width="17" height="7" rx="3"/>' +
                '</g>'
        },
        whisk: {
            back: '<g class="cb-m-whisk">' + arm(80, 104, 106, 94) + '</g>',
            front:
                '<g class="cb-drops"><circle cx="116" cy="114" r="2.4"/><circle cx="134" cy="112" r="2"/><circle cx="125" cy="110" r="2.2"/></g>' +
                '<g class="cb-m-whisk">' +
                    '<line class="cb-steel" x1="108" y1="92" x2="122" y2="112"/>' +
                    '<ellipse class="cb-whisk" cx="124" cy="117" rx="6" ry="10" transform="rotate(-35 124 117)"/>' +
                    '<ellipse class="cb-whisk" cx="124" cy="117" rx="2.5" ry="10" transform="rotate(-35 124 117)"/>' +
                '</g>' +
                BOWL
        },
        roll: {
            back: '<g class="cb-m-roll">' + arm(80, 110, 104, 122) + '</g>',
            front:
                '<g class="cb-flour"><circle cx="102" cy="128" r="3"/><circle cx="152" cy="127" r="2.6"/></g>' +
                '<g class="cb-dough"><ellipse class="cb-dough-f" cx="127" cy="133" rx="24" ry="5"/></g>' +
                '<g class="cb-m-roll">' +
                    '<rect class="cb-wood" x="97" y="121" width="9" height="5" rx="2.5"/>' +
                    '<rect class="cb-wood" x="148" y="121" width="9" height="5" rx="2.5"/>' +
                    '<rect class="cb-wood" x="104" y="118" width="46" height="11" rx="5.5"/>' +
                '</g>'
        },
        bake: {
            cheer: true,
            back: '<g class="cb-m-cheer-r">' + arm(80, 100, 100, 82) + '</g>',
            front:
                '<g class="cb-sparks"><path d="M108 84l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M150 92l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><path d="M140 70l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/></g>' +
                '<g class="cb-rise"><path class="cb-frost" d="M112 120q0-20 17-20t17 20z"/></g>' +
                '<g class="cb-cherry"><circle cx="129" cy="98" r="4"/><path class="cb-stem" d="M129 94q1-6 5-8"/></g>' +
                '<path class="cb-sage" d="M113 119h32l-4 19h-24z"/>' +
                '<path class="cb-stripe" d="M121 120l1.5 17M129 120v17M137 120l-1.5 17"/>'
        }
    };
    var NAMES = Object.keys(SCENES);

    function pickScene(avoid) {
        var last = avoid;
        if (last === undefined) {
            try { last = localStorage.getItem(STORE_KEY); } catch (e) { last = null; }
        }
        var options = NAMES.filter(function (n) { return n !== last; });
        var name = options[Math.floor(Math.random() * options.length)];
        try { localStorage.setItem(STORE_KEY, name); } catch (e) { /* private mode */ }
        return name;
    }

    function svgFor(name) {
        var s = SCENES[name];
        var eyes = s.happy
            ? '<path class="cb-line" d="M43 103q4-5 8 0M65 103q4-5 8 0"/>'
            : '<g class="cb-eyes"><circle class="cb-ink" cx="47" cy="102" r="3.6"/><circle class="cb-ink" cx="69" cy="102" r="3.6"/>' +
              '<circle class="cb-shine" cx="48.3" cy="100.7" r="1.2"/><circle class="cb-shine" cx="70.3" cy="100.7" r="1.2"/></g>';
        var leftArm = '<g class="cb-arm-l">' + (s.cheer
            ? '<g class="cb-m-cheer-l">' + arm(36, 100, 16, 82) + '</g>'
            : arm(36, 108, 20, 120)) + '</g>';
        return '<svg xmlns="' + NS + '" viewBox="0 0 170 150" focusable="false" class="cb-scene cb-s-' + name + '">' +
            '<ellipse class="cb-shadow" cx="62" cy="141" rx="32" ry="4"/>' +
            '<g class="cb-bob">' +
                leftArm + s.back +
                '<ellipse class="cb-body" cx="58" cy="106" rx="34" ry="30"/>' +
                '<g class="cb-hat"><circle cx="46" cy="66" r="11"/><circle cx="58" cy="59" r="12.5"/><circle cx="70" cy="66" r="11"/>' +
                '<rect x="42" y="68" width="32" height="12" rx="4"/></g>' +
                '<rect class="cb-band" x="42" y="74" width="32" height="5" rx="2.5"/>' +
                eyes +
                '<ellipse class="cb-cheek" cx="40" cy="111" rx="5.5" ry="3.2"/><ellipse class="cb-cheek" cx="76" cy="111" rx="5.5" ry="3.2"/>' +
                '<path class="cb-line" d="M53 111q5 5 10 0"/>' +
            '</g>' +
            s.front +
            '</svg>';
    }

    function reducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Stay out of the way while cooking mode or the shopping list is open.
    function busy() {
        var cook = document.getElementById('cook-mode');
        if (cook && !cook.hidden) return true;
        return !!document.querySelector('.shop-panel:not([hidden])');
    }

    var box = null;
    var timer = null;
    var current = null;

    function remove() {
        clearTimeout(timer);
        if (box && box.parentNode) box.parentNode.removeChild(box);
        box = null;
        document.removeEventListener('keydown', onKey);
    }

    // Goodbye: a little wave, then a hop and it shrinks away.
    function leave() {
        if (!box || box.classList.contains('cb-bye')) return;
        clearTimeout(timer);
        box.classList.add('cb-bye');
        timer = setTimeout(function () {
            if (!box) return;
            box.classList.add('cb-out');
            timer = setTimeout(remove, 700);
        }, reducedMotion() ? 0 : 750);
    }

    function onKey(event) {
        if (event.key === 'Escape') leave();
    }

    function show(name) {
        if (busy()) return;
        current = name;
        if (!box) {
            box = document.createElement('div');
            box.className = 'cb';
            box.setAttribute('aria-hidden', 'true');
            // Tap to say goodbye early (it sits over the recipe).
            box.addEventListener('click', leave);
            document.body.appendChild(box);
            document.addEventListener('keydown', onKey);
        }
        box.classList.remove('cb-out', 'cb-bye');
        box.innerHTML = svgFor(name);
        clearTimeout(timer);
        timer = setTimeout(leave, reducedMotion() ? STILL_MS : SHOW_MS);
    }

    function start() {
        var css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = '/cook-buddy.css?v=3';
        var started = false;
        function go() { if (started) return; started = true; setTimeout(function () { show(pickScene()); }, 300); }
        css.onload = go;
        setTimeout(go, 2500); // never wait forever on the stylesheet
        document.head.appendChild(css);
        // Hide at once if cooking mode opens while the buddy is out.
        document.addEventListener('click', function () {
            setTimeout(function () { if (box && busy()) remove(); }, 0);
        }, true);
    }

    // Exposed for testing: CookBuddy.show('flip')
    window.CookBuddy = { show: show, svg: svgFor, scenes: NAMES };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
