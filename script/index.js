var nameField = document.querySelector('#name'), email = document.querySelector('#email'), password = document.querySelector('#password'), mySVG = document.querySelector('.svgContainer'), armL = document.querySelector('.armL'), armR = document.querySelector('.armR'), eyeL = document.querySelector('.eyeL'), eyeR = document.querySelector('.eyeR'), mouth = document.querySelector('.mouth'), mouthBG = document.querySelector('.mouthBG'), mouthMediumBG = document.querySelector('.mouthMediumBG'), mouthLargeBG = document.querySelector('.mouthLargeBG'), eyebrow = document.querySelector('.eyebrow'), hair = document.querySelector('.hair');
var caretPos, curEmailIndex, screenCenter, svgCoords, eyeMaxHorizD = 12, eyeMaxVertD = 6, noseMaxHorizD = 23, noseMaxVertD = 10, dFromC, eyeDistH, eyeLDistV, eyeRDistV, eyeDistR, mouthStatus = "small";

var isFocused = false;

function trackCoords(x, y) {
	var rect = mySVG.getBoundingClientRect();
	svgCoords = {
		x: rect.left + window.scrollX,
		y: rect.top + window.scrollY
	};
	screenCenter = svgCoords.x + (rect.width / 2);
	
	dFromC = screenCenter - x; 
	
	var eyeLCoords = {x: svgCoords.x + (rect.width * 0.4), y: svgCoords.y + (rect.height * 0.375)};
	var eyeRCoords = {x: svgCoords.x + (rect.width * 0.6), y: svgCoords.y + (rect.height * 0.375)};
	var mouthCoords = {x: svgCoords.x + (rect.width * 0.5), y: svgCoords.y + (rect.height * 0.525)};
	
	var eyeLAngle = getAngle(eyeLCoords.x, eyeLCoords.y, x, y);
	var eyeLX = Math.cos(eyeLAngle) * eyeMaxHorizD;
	var eyeLY = Math.sin(eyeLAngle) * eyeMaxVertD;
	var eyeRAngle = getAngle(eyeRCoords.x, eyeRCoords.y, x, y);
	var eyeRX = Math.cos(eyeRAngle) * eyeMaxHorizD;
	var eyeRY = Math.sin(eyeRAngle) * eyeMaxVertD;
	var mouthAngle = getAngle(mouthCoords.x, mouthCoords.y, x, y);
	var hairX = Math.cos(mouthAngle) * 4;
	
	TweenMax.to(eyeL, 0.5, {x: -eyeLX , y: -eyeLY, ease: Power1.easeOut});
	TweenMax.to(eyeR, 0.5, {x: -eyeRX , y: -eyeRY, ease: Power1.easeOut});
	TweenMax.to(hair, 0.8, {x: hairX, ease: Power1.easeOut});
}

function getCoord(el) {
	if (!el) return;
	var 	carPos = el.selectionEnd,
		div = document.createElement('div'),
		span = document.createElement('span'),
		copyStyle = getComputedStyle(el)
	;
	[].forEach.call(copyStyle, function(prop){
		div.style[prop] = copyStyle[prop];
	});
	div.style.position = 'absolute';
	div.style.visibility = 'hidden';
	div.style.whiteSpace = 'pre-wrap';
	div.style.width = el.offsetWidth + 'px';
	
	// Posicionamiento en el div exactamente sobre el input o que este cerca para asegurar consistencia
	var inputRect = el.getBoundingClientRect();
	div.style.left = (inputRect.left + window.scrollX) + 'px';
	div.style.top = (inputRect.top + window.scrollY) + 'px';
	
	document.body.appendChild(div);
	div.textContent = el.value.substr(0, carPos);
	span.textContent = el.value.substr(carPos) || '.';
	div.appendChild(span);
	
	var caretRect = span.getBoundingClientRect();
	trackCoords(caretRect.left + window.scrollX, caretRect.top + window.scrollY + 25);
	
	document.body.removeChild(div);
};

function onInputUpdate(e) {
	getCoord(e.target);
	var value = e.target.value;
	var curIndex = value.length;
	
	if(curIndex > 0) {
		if(mouthStatus == "small") {
			mouthStatus = "medium";
			TweenMax.to(mouthBG, 0.5, {opacity: 0, ease: Power1.easeOut});
			TweenMax.to(mouthMediumBG, 0.5, {display: 'block', opacity: 1, ease: Power1.easeOut});
			TweenMax.to([eyeL, eyeR], 0.5, {scale: 1.1, ease: Power1.easeOut});
		}
		if(value.includes("@")) {
			mouthStatus = "large";
			TweenMax.to(mouthMediumBG, 0.3, {display: 'none', opacity: 0});
			TweenMax.to(mouthLargeBG, 0.5, {display: 'block', opacity: 1, ease: Power1.easeOut});
			TweenMax.to([eyeL, eyeR], 0.5, {scale: 1.3, ease: Power1.easeOut});
		} else if (mouthStatus == "large") {
			mouthStatus = "medium";
			TweenMax.to(mouthLargeBG, 0.3, {display: 'none', opacity: 0});
			TweenMax.to(mouthMediumBG, 0.5, {display: 'block', opacity: 1, ease: Power1.easeOut});
			TweenMax.to([eyeL, eyeR], 0.5, {scale: 1.1, ease: Power1.easeOut});
		}
	} else {
		mouthStatus = "small";
		TweenMax.to([mouthMediumBG, mouthLargeBG], 0.3, {display: 'none', opacity: 0});
		TweenMax.to(mouthBG, 0.5, {opacity: 1, ease: Power1.easeOut});
		TweenMax.to([eyeL, eyeR], 0.5, {scale: 1, ease: Power1.easeOut});
	}
}

function onInputFocus(e) {
	isFocused = true;
	e.target.parentElement.classList.add("focusWithText");
	getCoord(e.target);
}

function onInputBlur(e) {
	isFocused = false;
	if(e.target.value == "") {
		e.target.parentElement.classList.remove("focusWithText");
	}
	resetFace();
}

function onPasswordFocus(e) {
	isFocused = true;
	coverEyes();
}

function onPasswordBlur(e) {
	isFocused = false;
	uncoverEyes();
}

function onMouseMove(e) {
	if (!isFocused) {
		trackCoords(e.pageX, e.pageY);
	}
}

function coverEyes() {
	TweenMax.to(armL, 0.45, {x: 40, y: -50, rotation: 0, ease: Power1.easeOut});
	TweenMax.to(armR, 0.45, {x: -37, y: -50, rotation: 0, ease: Power1.easeOut, delay: 0.1});
}

function uncoverEyes() {
	TweenMax.to(armL, 0.6, {x: 0, y: 0, ease: Power1.easeOut});
	TweenMax.to(armR, 0.6, {x: 0, y: 0, ease: Power1.easeOut, delay: 0.1});
}

function resetFace() {
	TweenMax.to([eyeL, eyeR], 1, {x: 0, y: 0, scale: 1, ease: Power1.easeOut});
	TweenMax.to(hair, 1, {x: 0, ease: Power1.easeOut});
}

function getAngle(x1, y1, x2, y2) {
	var angle = Math.atan2(y1 - y2, x1 - x2);
	return angle;
}

function getPosition(el) {
	var rect = el.getBoundingClientRect();
	return {
		x: rect.left + window.scrollX,
		y: rect.top + window.scrollY
	};
}

document.querySelectorAll('form input[type="text"],form input[type="date"],form input[type="email"]').forEach(function(el) {
	el.addEventListener('focus', onInputFocus);
	el.addEventListener('blur', onInputBlur);
	el.addEventListener('input', onInputUpdate);
});

password.addEventListener('focus', onPasswordFocus);
password.addEventListener('blur', onPasswordBlur);
document.addEventListener('mousemove', onMouseMove);

TweenMax.set(armL, {x: -93, y: 220, rotation: 105, transformOrigin: "top left"});
TweenMax.set(armR, {x: -93, y: 220, rotation: -105, transformOrigin: "top right"});