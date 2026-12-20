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
               '<path class="cb-gleam" d="M106 124q3 8 10 11"/>' +
               '<rect class="cb-sage-d" x="97" y="117" width="58" height="6" rx="3"/>';

    // Each move: back = drawn behind the body (the arm), front = in front of it.
    var SCENES = {
        stir: {
            back: '<g class="cb-m-stir">' + arm(80, 106, 100, 98) + '</g>',
            front:
                '<g class="cb-steam"><path d="M114 100q-4-6 0-12t0-12"/><path d="M127 96q-4-6 0-12t0-12"/><path d="M140 100q-4-6 0-12t0-12"/></g>' +
                '<rect class="cb-sage" x="100" y="114" width="52" height="24" rx="7"/>' +
              '<rect class="cb-gleam-r" x="108" y="118" width="4" height="16" rx="2"/>' +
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
    // ---- More moves (9-25). Particles sit in plain <g> wrappers so CSS can move them.
    function star(x, y, s) {
        var a = s * 0.3, b = s * 0.7;
        return '<g><path class="cb-star" d="M' + x + ' ' + (y - s) + 'l' + a + ' ' + b + ' ' + b + ' ' + a + ' ' + (-b) + ' ' + a + ' ' + (-a) + ' ' + b + ' ' + (-a) + ' ' + (-b) + ' ' + (-b) + ' ' + (-a) + ' ' + b + ' ' + (-a) + 'z"/></g>';
    }
    function heart(x, y) {
        return '<g><path class="cb-heart" d="M' + x + ' ' + y + 'c-2.5-3.5-8-1-5.5 3.5l5.5 4.5 5.5-4.5c2.5-4.5-3-7-5.5-3.5z"/></g>';
    }
    function wisp(x, y) {
        return '<g><path class="cb-wisp" d="M' + x + ' ' + y + 'q-4-6 0-12t0-12"/></g>';
    }
    // A piece that pops up and drops back: dx = sideways, h = height (px), d = delay (s)
    function pop(inner, dx, h, d) {
        return '<g style="--x:' + dx + 'px;--h:' + (-h) + 'px;animation-delay:' + d + 's">' + inner + '</g>';
    }
    var POT = '<rect class="cb-sage" x="100" y="114" width="52" height="24" rx="7"/>' +
              '<rect class="cb-gleam-r" x="108" y="118" width="4" height="16" rx="2"/>' +
              '<rect class="cb-sage-d" x="96" y="109" width="60" height="8" rx="4"/>' +
              '<rect class="cb-sage-d" x="154" y="118" width="7" height="5" rx="2.5"/>';
    var PAN = '<rect class="cb-dark" x="148" y="121" width="16" height="5" rx="2.5"/>' +
              '<path class="cb-dark" d="M100 118h52q-2 11-13 11h-26q-11 0-13-11z"/>';
    var MORE = {
        toss: {
            back: '<g class="cb-m-flip">' + arm(80, 110, 98, 122) + '</g>',
            front:
                '<g class="cb-m-flip"><g class="cb-toss">' +
                    '<g><ellipse class="cb-pea" cx="118" cy="114" rx="4.5" ry="3.5"/></g>' +
                    '<g><rect class="cb-carrot" x="125" y="110" width="8" height="5" rx="2"/></g>' +
                    '<g><circle class="cb-tomato" cx="139" cy="113" r="3.8"/></g>' +
                '</g>' +
                '<rect class="cb-dark" x="94" y="120" width="14" height="5" rx="2.5"/>' +
                '<path class="cb-dark" d="M104 116h48q-4 14-24 14t-24-14z"/></g>'
        },
        pizza: {
            back: '<g class="cb-m-cheer-r">' + arm(80, 100, 100, 76) + '</g>',
            front:
                '<g class="cb-pizza"><ellipse class="cb-dough-f" cx="108" cy="64" rx="22" ry="6"/>' +
                '<ellipse class="cb-sauce" cx="108" cy="63" rx="16" ry="3.8"/>' +
                '<circle class="cb-cheese" cx="102" cy="63" r="1.8"/><circle class="cb-cheese" cx="113" cy="62" r="1.8"/><circle class="cb-pea" cx="108" cy="64.5" r="1.6"/></g>' +
                '<g class="cb-tw">' + star(140, 58, 6) + star(76, 46, 4) + '</g>'
        },
        egg: {
            back: '<g class="cb-m-tilt">' + arm(80, 102, 108, 90) + '</g>',
            front:
                BOWL +
                '<g class="cb-fall cb-slow"><g><circle class="cb-yolk" cx="121" cy="100" r="3.6"/></g></g>' +
                '<g class="cb-m-tilt"><ellipse class="cb-white" cx="116" cy="88" rx="7" ry="9"/>' +
                '<path class="cb-crack" d="M109 88l3-2 3 3 3-3 3 2 2-1"/></g>'
        },
        coffee: {
            happy: true,
            back: '',
            front:
                '<g class="cb-up">' + wisp(80, 98) + wisp(88, 96) + '</g>' +
                '<g class="cb-m-taste">' +
                    '<path class="cb-handle" d="M92 112q7 0 7 6t-7 6"/>' +
                    '<rect class="cb-white" x="74" y="108" width="19" height="20" rx="4"/>' +
                    '<rect class="cb-sage" x="74" y="114" width="19" height="4"/>' +
                    arm(102, 128, 92, 124) +
                '</g>'
        },
        cookies: {
            back: '<g class="cb-m-lift">' + arm(80, 110, 100, 120) + '</g>',
            front:
                '<g class="cb-up">' + wisp(112, 104) + wisp(128, 100) + wisp(144, 104) + '</g>' +
                '<g class="cb-tw">' + star(102, 92, 5) + star(156, 96, 4) + '</g>' +
                '<g class="cb-m-lift">' +
                    '<rect class="cb-dark" x="96" y="119" width="62" height="5" rx="2.5"/>' +
                    '<circle class="cb-cookie" cx="111" cy="114" r="6.5"/><circle class="cb-cookie" cx="127" cy="114" r="6.5"/><circle class="cb-cookie" cx="143" cy="114" r="6.5"/>' +
                    '<circle class="cb-chip" cx="109" cy="112" r="1.3"/><circle class="cb-chip" cx="113" cy="116" r="1.3"/><circle class="cb-chip" cx="126" cy="112" r="1.3"/><circle class="cb-chip" cx="129" cy="116" r="1.3"/><circle class="cb-chip" cx="141" cy="113" r="1.3"/><circle class="cb-chip" cx="145" cy="116" r="1.3"/>' +
                    '<rect class="cb-mitt" x="95" y="114" width="9" height="12" rx="4.5"/>' +
                '</g>'
        },
        knead: {
            back: '<g class="cb-m-press">' + arm(80, 100, 114, 104) + '</g>',
            front:
                '<rect class="cb-wood" x="98" y="134" width="58" height="6" rx="3"/>' +
                '<g class="cb-flour"><circle cx="102" cy="130" r="3"/><circle cx="152" cy="129" r="2.6"/></g>' +
                '<g class="cb-squash"><ellipse class="cb-dough-f" cx="126" cy="123" rx="18" ry="11"/></g>'
        },
        kiss: {
            happy: true,
            back: '',
            front:
                '<g class="cb-up">' + heart(84, 96) + heart(96, 88) + heart(90, 80) + '</g>' +
                '<g class="cb-tw">' + star(108, 100, 5) + '</g>' +
                '<g class="cb-m-kiss">' + arm(94, 124, 72, 116) + '</g>'
        },
        timer: {
            back: arm(80, 110, 98, 118),
            front:
                '<g class="cb-tw">' +
                    '<g><path class="cb-ring" d="M108 100q-4 6 0 12"/></g>' +
                    '<g><path class="cb-ring" d="M150 100q4 6 0 12"/></g>' +
                    '<g><path class="cb-ring" d="M112 94q-6 8-1 20"/></g>' +
                    '<g><path class="cb-ring" d="M146 94q6 8 1 20"/></g>' +
                '</g>' +
                '<g class="cb-buzz">' +
                    '<rect class="cb-sage-d" x="126" y="88" width="6" height="7" rx="2"/>' +
                    '<circle class="cb-tomato" cx="129" cy="110" r="17"/>' +
                    '<circle class="cb-white" cx="129" cy="111" r="10"/>' +
                    '<line class="cb-hand" x1="129" y1="111" x2="129" y2="104"/>' +
                    '<line class="cb-hand" x1="129" y1="111" x2="134" y2="113"/>' +
                '</g>'
        },
        grill: {
            back: '<g class="cb-m-turn">' + arm(80, 104, 100, 106) + '</g>',
            front:
                '<g class="cb-up">' + wisp(116, 96) + wisp(136, 94) + '</g>' +
                '<g class="cb-flames"><g><path class="cb-flame" d="M112 132q-6-8 0-16 2 6 5 8 2-4 1-10 7 8 2 18z"/></g>' +
                '<g><path class="cb-flame" d="M128 132q-6-9 1-18 2 7 5 9 2-5 1-11 7 9 1 20z"/></g>' +
                '<g><path class="cb-flame" d="M144 132q-6-8 0-16 2 6 5 8 2-4 1-10 7 8 2 18z"/></g></g>' +
                '<rect class="cb-dark" x="100" y="130" width="58" height="9" rx="3"/>' +
                '<g class="cb-m-turn"><line class="cb-spoon" x1="100" y1="106" x2="156" y2="114"/>' +
                    '<rect class="cb-meat" x="111" y="102" width="9" height="9" rx="2"/>' +
                    '<rect class="cb-pea" x="123" y="104" width="7" height="8" rx="2"/>' +
                    '<rect class="cb-meat" x="133" y="105" width="9" height="9" rx="2"/>' +
                    '<rect class="cb-tomato" x="145" y="107" width="7" height="8" rx="2"/></g>'
        },
        noodles: {
            happy: true,
            back: '',
            front:
                '<path class="cb-sage" d="M100 122h48q-2 16-24 16t-24-16z"/>' +
                '<rect class="cb-sage-d" x="97" y="119" width="54" height="6" rx="3"/>' +
                '<g class="cb-slurp"><path class="cb-noodle" d="M64 114q8 6 16 0t16 0 16 2 10 6"/>' +
                '<path class="cb-noodle" d="M64 116q8 6 16 0t16 0 16 3 12 5"/></g>' +
                '<g class="cb-m-taste"><line class="cb-stick" x1="70" y1="112" x2="104" y2="96"/><line class="cb-stick" x1="72" y1="116" x2="106" y2="102"/>' +
                arm(104, 108, 98, 102) + '</g>'
        },
        pepper: {
            back: '<g class="cb-m-grind">' + arm(80, 100, 110, 76) + '</g>',
            front:
                PAN +
                '<g class="cb-fall"><g><circle class="cb-grain" cx="120" cy="104" r="1.5"/></g><g><circle class="cb-grain" cx="124" cy="104" r="1.5"/></g><g><circle class="cb-grain" cx="118" cy="104" r="1.5"/></g><g><circle class="cb-grain" cx="122" cy="104" r="1.5"/></g></g>' +
                '<g class="cb-m-grind"><circle class="cb-sage-d" cx="121" cy="68" r="4"/>' +
                '<path class="cb-wood" d="M114 72h14l-2 10 2 10q0 6-7 6t-7-6l2-10z"/></g>'
        },
        juggle: {
            back: arm(80, 102, 100, 96),
            front:
                '<g class="cb-orbit"><g><circle class="cb-tomato" cx="116" cy="54" r="6"/><path class="cb-leaf" d="M113 48q3-3 6 0"/></g></g>' +
                '<g class="cb-orbit cb-o2"><g><circle class="cb-orange" cx="116" cy="54" r="6"/></g></g>' +
                '<g class="cb-orbit cb-o3"><g><circle class="cb-lemon" cx="116" cy="54" r="5.5"/></g></g>'
        },
        pour: {
            back: '<g class="cb-m-pour">' + arm(80, 100, 104, 84) + '</g>',
            front:
                '<rect class="cb-sage" x="100" y="114" width="52" height="24" rx="7"/>' +
              '<rect class="cb-gleam-r" x="108" y="118" width="4" height="16" rx="2"/>' +
                '<line class="cb-stream" x1="121" y1="87" x2="123" y2="114"/>' +
                '<rect class="cb-sage-d" x="96" y="109" width="60" height="8" rx="4"/>' +
                '<g class="cb-m-pour"><path class="cb-jug" d="M102 74h16l2 4-2 2v12q0 4-4 4h-8q-4 0-4-4z"/>' +
                '<path class="cb-jug-t" d="M104 76h12"/></g>'
        },
        bread: {
            happy: true,
            back: arm(80, 110, 98, 124),
            front:
                '<g class="cb-up">' + wisp(112, 108) + wisp(124, 104) + wisp(136, 108) + '</g>' +
                '<rect class="cb-wood" x="98" y="130" width="60" height="8" rx="3"/>' +
                '<g class="cb-squash"><path class="cb-loaf" d="M102 130q0-20 26-20t26 20z"/>' +
                '<path class="cb-score" d="M116 118l5 5M126 115l5 5M136 117l5 5"/></g>'
        },
        popcorn: {
            back: arm(80, 108, 98, 118),
            front:
                '<g class="cb-pop">' +
                    pop('<circle class="cb-corn" cx="118" cy="110" r="4"/>', -8, 30, 0) +
                    pop('<circle class="cb-corn" cx="128" cy="110" r="4.5"/>', 4, 38, 0.35) +
                    pop('<circle class="cb-corn" cx="136" cy="110" r="4"/>', 10, 28, 0.7) +
                    pop('<circle class="cb-corn" cx="124" cy="110" r="3.5"/>', -2, 34, 1.05) +
                '</g>' + POT
        },
        salad: {
            back: '<g class="cb-m-whisk">' + arm(80, 104, 106, 94) + '</g>',
            front:
                '<g class="cb-pop">' +
                    pop('<ellipse class="cb-pea" cx="118" cy="114" rx="6" ry="3.5"/>', -6, 22, 0) +
                    pop('<circle class="cb-tomato" cx="128" cy="113" r="3.5"/>', 2, 28, 0.3) +
                    pop('<ellipse class="cb-leafy" cx="136" cy="114" rx="6" ry="3.5"/>', 8, 20, 0.6) +
                    pop('<rect class="cb-carrot" x="122" y="111" width="7" height="4" rx="2"/>', -3, 26, 0.9) +
                '</g>' +
                '<g class="cb-m-whisk"><line class="cb-spoon" x1="108" y1="92" x2="124" y2="116"/></g>' +
                BOWL
        },
        tada: {
            back: '<g class="cb-lid">' + arm(80, 104, 104, 96) + '</g>',
            front:
                '<g class="cb-tw cb-late">' + star(108, 98, 6) + star(150, 100, 5) + star(140, 84, 4) + '</g>' +
                '<ellipse class="cb-white" cx="128" cy="132" rx="28" ry="5"/>' +
                '<path class="cb-cake" d="M114 130v-9l14-6 14 6v9z"/>' +
                '<path class="cb-frost" d="M114 121l14-6 14 6-14 3z"/>' +
                '<circle class="cb-cherry-c" cx="128" cy="114" r="3"/>' +
                '<g class="cb-lid"><path class="cb-dome" d="M102 130q0-26 26-26t26 26z"/>' +
                '<circle class="cb-dome" cx="128" cy="102" r="3.5"/></g>'
        },
        sushi: {
            back: '<g class="cb-m-roll">' + arm(80, 110, 104, 124) + '</g>',
            front:
                '<rect class="cb-mat" x="98" y="130" width="60" height="7" rx="2"/>' +
                '<g class="cb-tw">' + star(150, 104, 4) + '</g>' +
                '<g class="cb-m-roll"><circle class="cb-nori" cx="126" cy="121" r="9"/>' +
                '<circle class="cb-rice" cx="126" cy="121" r="6.5"/><circle class="cb-carrot" cx="126" cy="121" r="2.6"/></g>'
        }
    };
    for (var key in MORE) SCENES[key] = MORE[key];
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
            '<defs>' +
                '<radialGradient id="cbg-body" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fffdf7"/><stop offset=".35" stop-color="#fbebd0"/><stop offset=".72" stop-color="#efcf9f"/><stop offset="1" stop-color="#cf9f62"/></radialGradient>' +
                '<radialGradient id="cbg-rim" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#a8743a" stop-opacity="0"/><stop offset="1" stop-color="#a8743a" stop-opacity=".35"/></radialGradient>' +
                '<radialGradient id="cbg-hat" cx=".32" cy=".28" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f3f7f5"/><stop offset="1" stop-color="#bccdc5"/></radialGradient>' +
                '<linearGradient id="cbg-sage" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5f8b78"/><stop offset=".25" stop-color="#b3d4c5"/><stop offset=".5" stop-color="#7fab97"/><stop offset="1" stop-color="#3f6555"/></linearGradient>' +
                '<linearGradient id="cbg-sage-d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4d7363"/><stop offset=".25" stop-color="#8fb5a4"/><stop offset=".55" stop-color="#5e8676"/><stop offset="1" stop-color="#36594b"/></linearGradient>' +
                '<linearGradient id="cbg-dark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b4541"/><stop offset=".3" stop-color="#8a9792"/><stop offset=".55" stop-color="#55625d"/><stop offset="1" stop-color="#262e2b"/></linearGradient>' +
                '<linearGradient id="cbg-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe8c6"/><stop offset=".45" stop-color="#ebc993"/><stop offset="1" stop-color="#c49558"/></linearGradient>' +
                '<radialGradient id="cbg-red" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a92"/><stop offset=".5" stop-color="#e2585c"/><stop offset="1" stop-color="#b23b41"/></radialGradient>' +
                '<radialGradient id="cbg-orange" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffc48a"/><stop offset=".5" stop-color="#f29b4e"/><stop offset="1" stop-color="#cf7428"/></radialGradient>' +
                '<radialGradient id="cbg-gold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f9dca2"/><stop offset=".6" stop-color="#e5b46a"/><stop offset="1" stop-color="#c38a3e"/></radialGradient>' +
                '<radialGradient id="cbg-white" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f3f6f5"/><stop offset="1" stop-color="#cfdad5"/></radialGradient>' +
                '<radialGradient id="cbg-green" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b6e08f"/><stop offset="1" stop-color="#5f9e45"/></radialGradient>' +
                '<radialGradient id="cbg-lemon" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3a6"/><stop offset="1" stop-color="#e9be27"/></radialGradient>' +
            '</defs>' +
            '<ellipse class="cb-shadow" cx="62" cy="141" rx="32" ry="4"/>' +
            '<g class="cb-bob">' +
                leftArm + s.back +
                '<ellipse class="cb-body" cx="58" cy="106" rx="34" ry="30"/>' +
                '<ellipse class="cb-rim" cx="58" cy="106" rx="34" ry="30"/>' +
                '<ellipse class="cb-occl" cx="58" cy="81" rx="19" ry="3.5"/>' +
                '<ellipse class="cb-gloss" cx="43" cy="92" rx="10" ry="5.5" transform="rotate(-28 43 92)"/>' +
                '<circle class="cb-gloss2" cx="52" cy="88" r="2.2"/>' +
                '<g class="cb-hat"><circle cx="46" cy="66" r="11"/><circle cx="58" cy="59" r="12.5"/><circle cx="70" cy="66" r="11"/>' +
                '<rect x="42" y="68" width="32" height="12" rx="4"/></g>' +
                '<rect class="cb-band" x="42" y="74" width="32" height="5" rx="2.5"/>' +
                eyes +
                '<ellipse class="cb-cheek" cx="40" cy="111" rx="5.5" ry="3.2"/><ellipse class="cb-cheek" cx="76" cy="111" rx="5.5" ry="3.2"/>' +
                '<path class="cb-line" d="M53 111q5 5 10 0"/>' +
            '</g>' +
            '<g class="cb-front">' + s.front + '</g>' +
            '</svg>';
    }

    // For checking one move by hand: add ?buddy=<move> to a recipe address.
    function forced() {
        var m = /[?&]buddy=([a-z]+)/.exec(location.search);
        return m && SCENES[m[1]] ? m[1] : null;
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
        css.href = '/cook-buddy.css?v=5';
        var started = false;
        function go() { if (started) return; started = true; setTimeout(function () { show(forced() || pickScene()); }, 300); }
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
