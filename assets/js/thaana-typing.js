( function () {
	'use strict';

	// Phonetic map: Latin key -> Thaana character.
	var MAP = {
		// Consonants
		h: '\u0780', S: '\u0781', n: '\u0782', r: '\u0783', b: '\u0784',
		L: '\u0785', k: '\u0786', w: '\u0787', v: '\u0788', m: '\u0789',
		f: '\u078A', d: '\u078B', t: '\u078C', l: '\u078D', g: '\u078E',
		N: '\u078F', s: '\u0790', D: '\u0791', z: '\u0792', T: '\u0793',
		y: '\u0794', p: '\u0795', j: '\u0796', c: '\u0797', X: '\u0798',
		H: '\u0799', K: '\u079A', J: '\u079B', R: '\u079C', x: '\u079D',
		B: '\u079E', M: '\u079F', G: '\u07A3', Q: '\u07A4', W: '\u07A5',
		// Vowel signs (fili)
		a: '\u07A6', A: '\u07A7', i: '\u07A8', I: '\u07A9',
		u: '\u07AA', U: '\u07AB', e: '\u07AC', E: '\u07AD',
		o: '\u07AE', O: '\u07AF', q: '\u07B0',

		// lets display it correctly 
		'?': '\u061F', // ؟ question mark
		',': '\u060C', // ، comma
		';': '\u061B'  // ؛ semicolon
	};

	var field = document.getElementById( 'comment' );
	if ( ! field || field.tagName !== 'TEXTAREA' ) {
		return;
	}

	field.dir = 'rtl';

	// beforeinput works on desktop and most mobile keyboards
	field.addEventListener( 'beforeinput', function ( e ) {
		if ( e.isComposing || ! e.cancelable || e.inputType !== 'insertText' || ! e.data || e.data.length !== 1 ) {
			return;
		}
		var ch = MAP[ e.data ];
		if ( ! ch ) {
			return; // digits, punctuation, space pass through
		}
		e.preventDefault();
		field.setRangeText( ch, field.selectionStart, field.selectionEnd, 'end' );
		field.dispatchEvent( new Event( 'input', { bubbles: true } ) );
	} );
} )();